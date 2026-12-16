"""Duplicate-SKU REPORT for the Jumia build. Report-only by design (main, 2026-12-16 07:09).

The guard never excludes anything automatically. It lists a CANDIDATE with its evidence and
leaves the decision to main. Title similarity plus matching price and image is a flag, not
proof. A future exclusion would need verified equivalent product destinations and no seller or
variant difference, must keep the known id and tracked link, and must say whether an existing
deep link depends on the alternate id.

An evidence-complete candidate needs every one of:
  * identical sku
  * identical price and identical was price
  * identical image URL
  * identical category
  * near-identical title (token-set Jaccard >= TITLE_JACCARD)
Anything short of that is reported as FLAG (needs a human), never removed.

Records without a sku are never touched and never judged. The guard never rewrites an id, a key
or a link, and never touches history; it only reads and prints.

Usage (workspace box, repo root):
    python3 scripts/feed/dup_sku_guard.py dry [feed.json]
        reads the live data/jumia.json when no file is given; writes nothing
    python3 scripts/feed/dup_sku_guard.py report
        same check against the live feed, compact one-line-per-group output
"""
import json, re, sys, base64, glob, urllib.request

TITLE_JACCARD = 0.85
VARIANT_MARK = re.compile(r'(مقاس|لون|عدد|قطعة|قطع|حزمة|باكو|size|color|colour|pack|pcs|xl|xxl|\bkg\b)')
API = "https://api.github.com/repos/inmu175-commits/egypt-deals/contents/data/"

def load_live():
    tok = open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
    H = {"Authorization": "Bearer " + tok, "User-Agent": "x", "Accept": "application/vnd.github+json"}
    r = json.load(urllib.request.urlopen(urllib.request.Request(API + 'jumia.json', headers=H)))
    return json.loads(base64.b64decode(r['content']))

def load_history():
    tok = open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
    H = {"Authorization": "Bearer " + tok, "User-Agent": "x", "Accept": "application/vnd.github+json"}
    r = json.load(urllib.request.urlopen(urllib.request.Request(API + 'history.json', headers=H)))
    return json.loads(base64.b64decode(r['content']))

def norm_title(t):
    t = re.sub(r'[\u064B-\u0652]', '', (t or ''))
    t = re.sub(r'[\u060C\u061B\u061F\u066A-\u066D\u0640]', ' ', t)
    t = re.sub(r'[^\w\s\u0600-\u06FF]', ' ', t)
    return [w for w in t.lower().split() if w]

def jaccard(a, b):
    A, B = set(a), set(b)
    if not A or not B:
        return 0.0
    return len(A & B) / len(A | B)

def hist_points(h, key):
    return len(h.get('h', {}).get(key, []))

def hist_start(h, key):
    pts = h.get('h', {}).get(key, [])
    return pts[0][0] if pts else '9999-99-99'

def analyse(feed, history):
    groups = {}
    for it in feed.get('items', []):
        sku = it.get('sku')
        if sku:
            groups.setdefault(str(sku), []).append(it)
    candidates, flags, clean = [], [], 0
    for sku, items in groups.items():
        if len(items) < 2:
            clean += 1
            continue
        base = items[0]
        same = all(
            it.get('price') == base.get('price')
            and it.get('was') == base.get('was')
            and it.get('img') == base.get('img')
            and it.get('cat') == base.get('cat')
            and jaccard(norm_title(it.get('title')), norm_title(base.get('title'))) >= TITLE_JACCARD
            for it in items[1:]
        )
        ranked = sorted(items, key=lambda it: (
            -hist_points(history, it['key']),
            0 if 'jmia.io' in it.get('link', '') else 1,
            hist_start(history, it['key']),
        ))
        keep = ranked[0]
        row = {
            "sku": sku,
            "title": keep.get('title'),
            "keep": {"id": keep['id'], "key": keep['key'], "price": keep.get('price'),
                     "link": keep.get('link'), "history_points": hist_points(history, keep['key'])},
            "others": [{"id": it['id'], "key": it['key'], "price": it.get('price'),
                        "was": it.get('was'), "link": it.get('link'),
                        "history_points": hist_points(history, it['key']),
                        "jaccard": round(jaccard(norm_title(it.get('title')), norm_title(keep.get('title'))), 3),
                        "same_image": it.get('img') == keep.get('img'),
                        "same_price": it.get('price') == keep.get('price') and it.get('was') == keep.get('was')}
                       for it in items if it is not keep],
        }
        variant = any(VARIANT_MARK.search((it.get('title') or '').lower()) for it in items)
        dests = {re.search(r'-((?:mpg)?\d{6,})\.html', (it.get('product_url') or it.get('link') or '')).group(1)
                 for it in items if re.search(r'-((?:mpg)?\d{6,})\.html', (it.get('product_url') or it.get('link') or ''))}
        same_dest = len(dests) == 1
        row['same_destination'] = same_dest
        row['variant_marker_in_title'] = variant
        row['tracked_links'] = [it['id'] for it in items if 'jmia.io' in it.get('link', '')]
        _others_items = [it for it in items if it is not keep]
        row['title_diff'] = {
            'only_in_keep': sorted(set(norm_title(keep.get('title'))) - set(norm_title(_others_items[0].get('title')))),
            'only_in_other': sorted(set(norm_title(_others_items[0].get('title'))) - set(norm_title(keep.get('title')))),
        }
        (candidates if (same and same_dest and not variant) else flags).append(row)
    return {"items": len(feed.get('items', [])), "unique_skus": len(groups), "clean": clean,
            "candidates": candidates, "flag": flags}

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'dry'
    if len(sys.argv) > 2:
        feed = json.load(open(sys.argv[2], encoding='utf-8'))
    else:
        feed = load_live()
    res = analyse(feed, load_history())
    print(f"items {res['items']} | unique skus {res['unique_skus']} | groups with one record {res['clean']}")
    print(f"candidates for a human decision {len(res['candidates'])}; flagged as different offers {len(res['flag'])}")
    for g in res['candidates']:
        k = g['keep']
        print(f"CANDIDATE sku {g['sku']} (needs main's approval, nothing is removed):")
        print(f"        known id {k['id']} ({k['history_points']} history pts, tracked link {k['link'][:40] if 'jmia.io' in k['link'] else 'none'})")
        print(f"        same destination {g['same_destination']} | variant marker in a title {g['variant_marker_in_title']} | records carrying a tracked link: {g['tracked_links']}")
        print(f"        title tokens only in keep {g['title_diff']['only_in_keep']} / only in other {g['title_diff']['only_in_other']}")
        for o in g['others']:
            print(f"        alternate {o['id']} ({o['history_points']} pts, jaccard {o['jaccard']}, same_image {o['same_image']}, same_price {o['same_price']}, link {o['link'][:48]})")
    for g in res['flag']:
        print(f"FLAG sku {g['sku']}: {len(g['others'])+1} records differ beyond the safe test - left alone")
        for o in g['others']:
            print(f"        {o['id']} price {o['price']} was {o['was']} jaccard {o['jaccard']} same_image {o['same_image']}")
    if mode == 'report':
        return
    out = '/tmp/dup_sku_report.json'
    json.dump(res, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('report written to', out)

if __name__ == '__main__':
    main()
