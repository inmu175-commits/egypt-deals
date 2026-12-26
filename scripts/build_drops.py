"""Biggest price drops since yesterday -> data/drops.json + data/drops.xml (RSS).

Free replacement for the OneSignal push lane: no key, no account, nothing to ask
Hussein for. The app reads drops.json on open and shows a banner; the RSS feed is
for anyone who wants to follow it in a reader or a Telegram auto-post.

Only stores that actually carry prices are used (see PRICED). Amazon and
AliExpress are browse-only: they have no price, so they can never appear here.

Run from the app directory, after the feed refresh has written history.json:
    python3 scripts/build_drops.py
    python3 scripts/build_drops.py --min-pct 5 --max 20
"""
import glob
import re
import json
import os
import sys
from datetime import datetime, timezone
from email.utils import format_datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
SITE = "https://inmu175-commits.github.io/egypt-deals/"
PRICED = ("jumia", "noon", "2b", "defacto", "raya", "dream2000")
MIN_PCT = 5.0
MAX_ITEMS = 20
PAYING_ONLY_MIN = 3


def load(path, default):
    try:
        with open(path, encoding="utf-8") as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return default


def esc(s):
    return (str(s or "").replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


def pays(store, link):
    """Same rule the app uses for its 'Affiliate link' badge."""
    link = str(link or "")
    if store == "jumia":
        return bool(re.match(r"^https://jmia\.io/", link))
    if store == "amazon":
        return "tag=egyptdeals0be-21" in link
    return False


def _num(v):
    try:
        f = float(v)
    except (TypeError, ValueError):
        return str(v)
    return str(int(f)) if f == int(f) else ("%.2f" % f).rstrip("0").rstrip(".")


def main():
    min_pct = MIN_PCT
    max_items = MAX_ITEMS
    force_paying = False
    explicit_min = False
    args = sys.argv[1:]
    for i, a in enumerate(args):
        if a == "--min-pct" and i + 1 < len(args):
            min_pct = float(args[i + 1])
            explicit_min = True
        if a == "--max" and i + 1 < len(args):
            max_items = int(args[i + 1])
        if a == "--paying-only":
            force_paying = True

    checked_at = datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M")
    hist = load(os.path.join(DATA, "history.json"), {})
    series = hist.get("h") or {}
    today = hist.get("updated") or datetime.now(timezone.utc).date().isoformat()

    flags = load(os.path.join(ROOT, "scripts", "feed", "link-flags.json"), {})
    flagged = {f.get("key") for f in (flags.get("flags") or []) if f.get("key")}

    items = {}
    for path in glob.glob(os.path.join(DATA, "*.json")):
        base = os.path.basename(path)
        if base in ("index.json", "history.json", "drops.json", "programs.json",
                    "recommendations.json"):
            continue
        doc = load(path, None)
        if not isinstance(doc, dict) or "items" not in doc:
            continue
        store = doc.get("store") or base[:-5]
        if store not in PRICED:
            continue
        for it in doc["items"]:
            key = it.get("key")
            if key and key in flagged:
                continue
            if key and it.get("price") is not None:
                items[key] = (store, it)

    # main, 2026-12-26: 5% is the rule. Only when it leaves fewer than three cards does the floor
    # drop to 3% for that day, so the banner never shows a single card. A fallback, not a new floor.
    if not explicit_min and min_pct == MIN_PCT:
        rough = 0
        for _k in items:
            _s = series.get(_k) or []
            if len(_s) < 2 or _s[-1][0] != today:
                continue
            _cur = _s[-1][1]
            _prev = _s[-2][1]
            if _prev and _cur and _cur < _prev and round((_prev - _cur) / _prev * 100, 1) >= MIN_PCT:
                rough += 1
        if rough < 3:
            min_pct = 3.0
            print("floor lowered to 3%%: fewer than 3 cards at %s%%" % _num(MIN_PCT))

    drops = []
    for key, (store, it) in items.items():
        s = series.get(key) or []
        if len(s) < 2:
            continue
        # Only a price verified today can headline a "today" banner: a store that was not
        # re-read keeps its older points, and comparing those would present an old drop as
        # today's (main, 2026-12-20).
        if s[-1][0] != today:
            continue
        cur = s[-1][1]
        prev = None
        for d, p in reversed(s[:-1]):
            prev = p
            break
        if not prev or not cur or cur >= prev:
            continue
        pct = round((prev - cur) / prev * 100, 1)
        if pct < min_pct:
            continue
        drops.append({
            "key": key,
            "store": store,
            "id": it.get("id"),
            "title": it.get("title"),
            "price": cur,
            "was": prev,
            "pct": pct,
            "cur": it.get("cur") or "ج.م",
            "img": it.get("img"),
            "link": it.get("link"),
            "cat": it.get("cat"),
            "pays": pays(store, it.get("link")),
            "checked_at": checked_at,
        })

    # A listing whose own title says the design is discontinued reads as junk
    # on a live banner, even when the drop itself is real.
    drops = [d for d in drops
             if not re.match(r"\s*outdated\b", str(d.get("title") or ""), re.I)]
    # One card per product: two feed keys can point at the same listing.
    uniq = {}
    for d in drops:
        k = re.sub(r"\s+", " ", str(d.get("title") or "")).strip().lower()
        if k and (k not in uniq or d["pct"] > uniq[k]["pct"]):
            uniq[k] = d
    drops = list(uniq.values())

    # Best price first, but anything that actually pays us goes to the front.
    # Paying-only is only allowed once a day's data can fill a banner with it;
    # below that the banner keeps every real drop, because an empty banner on a
    # live page reads as broken.
    paying = sum(1 for d in drops if d["pays"])
    paying_only = force_paying or paying >= PAYING_ONLY_MIN
    if paying_only:
        drops = [d for d in drops if d["pays"]]
    drops.sort(key=lambda d: (not d["pays"], -d["pct"]))
    drops = drops[:max_items]

    payload = {"updated": today, "checked_at": checked_at, "count": len(drops),
               "paying": sum(1 for d in drops if d["pays"]),
               "paying_only": paying_only, "min_pct": min_pct, "drops": drops}
    with open(os.path.join(DATA, "drops.json"), "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=1)
        fh.write("\n")

    now = format_datetime(datetime.now(timezone.utc))
    rows = []
    for d in drops:
        title = "%s: %s%% off (%s %s, was %s)" % (
            d["title"][:90] if d["title"] else d["id"], _num(d["pct"]), _num(d["price"]), d["cur"], _num(d["was"]))
        rows.append(
            "  <item>\n"
            "    <title>%s</title>\n"
            "    <link>%s</link>\n"
            "    <guid isPermaLink=\"false\">%s-%s</guid>\n"
            "    <pubDate>%s</pubDate>\n"
            "    <description>%s</description>\n"
            "  </item>" % (esc(title), esc(d["link"]), esc(d["key"]), esc(today), now,
                            esc("%s ج.م بدل %s ج.م" % (_num(d["price"]), _num(d["was"])))))
    xml = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<rss version="2.0"><channel>\n'
           '  <title>Egypt Deals Guide - biggest price drops</title>\n'
           '  <link>%s</link>\n'
           '  <description>أكبر انخفاضات الأسعار في المتاجر المتابعة، من Egypt Deals Guide</description>\n'
           '  <language>ar</language>\n'
           '  <lastBuildDate>%s</lastBuildDate>\n'
           '%s\n'
           '</channel></rss>\n') % (SITE, now, "\n".join(rows))
    with open(os.path.join(DATA, "drops.xml"), "w", encoding="utf-8") as fh:
        fh.write(xml)

    print("drops=%d paying=%d paying_only=%s min_pct=%s updated=%s stores=%s" % (
        len(drops), sum(1 for d in drops if d["pays"]), paying_only, min_pct, today,
        ",".join(PRICED)))
    for d in drops[:5]:
        print("  ", d["store"], d["pct"], "%", d["price"], "was", d["was"], (d["title"] or "")[:40])


if __name__ == "__main__":
    main()
