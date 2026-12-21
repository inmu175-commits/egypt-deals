"""Refresh prices for items already in the feed, and give every item the date its price was last
actually confirmed.

Two jobs, both needed for the app to stop claiming a date it cannot support:

1. `jbuild.py` keeps every item that already carries a jmia.io link and never re-reads its scrape
   row, so a tagged item's price froze on the day it was tagged. This re-reads today's scrape for
   those items (matched by `product_url`, query stripped) and updates price/was/disc.

2. Every item carries `seen`: the date its price was last actually read. It is today only for an
   item that was in today's scrape (or whose store feed was re-read today); otherwise it keeps the
   date of its last real read. `history.py` and `build_drops.py` trust `seen`, so a price can never
   be stamped with a date nobody verified.

Guards (main, 2026-12-21):
  * a change larger than 50% either way is NOT applied: it goes to a review list, because a jump
    that size usually means the scrape matched a different product, not a price move;
  * a new price that is zero, negative or missing is NOT applied: it goes to the same list.

Usage (repo root, workspace box, after jscrape has written /tmp/jum_*.json):
    python3 scripts/feed/refresh_prices.py dry
    python3 scripts/feed/refresh_prices.py apply
"""
import base64
import glob
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timedelta, timezone

API = 'https://api.github.com/repos/inmu175-commits/egypt-deals/contents/'
DRY = 'apply' not in sys.argv
TODAY = (datetime.now(timezone.utc) + timedelta(hours=2)).strftime('%Y-%m-%d')
BIG = 0.50

tok = open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H = {'Authorization': 'Bearer ' + tok, 'User-Agent': 'x', 'Accept': 'application/vnd.github+json'}


def req(path, data=None, method=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(API + path, data, H, method=method)))


def get(path):
    r = req(path)
    return json.loads(base64.b64decode(r['content'])), r['sha']


def put(path, obj, msg, sha):
    raw = json.dumps(obj, ensure_ascii=False, separators=(',', ':')).encode()
    body = {'message': msg, 'content': base64.b64encode(raw).decode(), 'branch': 'main', 'sha': sha}
    return req(path, json.dumps(body).encode(), 'PUT')['commit']['sha'][:7]


def num(s):
    m = re.search(r'[\d,]+(?:\.\d+)?', s or '')
    return float(m.group().replace(',', '')) if m else None


def norm(u):
    return (u or '').split('?')[0].rstrip('/')


def main():
    scrape = {}
    for f in sorted(glob.glob('/tmp/jum_*.json')):
        for x in json.load(open(f, encoding='utf-8')):
            l = norm(x.get('l'))
            if l and num(x.get('p')):
                scrape[l] = {'p': num(x.get('p')), 'w': num(x.get('w'))}

    idx, isha = get('data/index.json')
    stores = [s['id'] if isinstance(s, dict) else s for s in idx['stores']]
    hist, hsha = get('data/history.json')
    series = hist.get('h') or {}

    changed, review, seen_set, seen_kept = [], [], 0, 0
    for store in stores:
        try:
            feed, fsha = get('data/%s.json' % store)
        except Exception:
            continue
        fresh_store = str(feed.get('updated') or '') == TODAY
        touched = False
        for it in feed.get('items', []):
            k = it.get('key')
            old = it.get('price')
            new = None
            if store == 'jumia':
                s = scrape.get(norm(it.get('product_url')))
                if s:
                    new = s['p']
                    if old and new and abs(new - old) > BIG * old:
                        review.append({'store': store, 'key': k, 'id': it.get('id'), 'reason': 'move>50%',
                                       'old': old, 'new': new, 'title': it.get('title'), 'link': it.get('link')})
                        continue
                    if new is None or new <= 0:
                        review.append({'store': store, 'key': k, 'id': it.get('id'), 'reason': 'bad price',
                                       'old': old, 'new': new, 'title': it.get('title'), 'link': it.get('link')})
                        continue
            if new is not None and (old is None or abs(old - new) >= 0.01):
                it['price'] = new
                w = scrape[norm(it['product_url'])]['w']
                if w and w > new:
                    it['was'] = w
                    it['disc'] = round((1 - new / w) * 100)
                else:
                    it['was'] = None
                    it['disc'] = None
                changed.append({'store': store, 'key': k, 'id': it.get('id'), 'old': old, 'new': new,
                                'title': it.get('title')})
                touched = True
            confirmed = (store == 'jumia' and norm(it.get('product_url')) in scrape) or (store != 'jumia' and fresh_store)
            if confirmed and it.get('price') is not None:
                it['seen'] = TODAY
                seen_set += 1
            elif it.get('seen') is None:
                pts = series.get(k) or []
                if pts:
                    it['seen'] = pts[-1][0]
                    seen_kept += 1
                elif it.get('price') is None:
                    it.pop('seen', None)
            if touched or confirmed:
                touched = False
        if not DRY:
            feed['_rev'] = None
            feed.pop('_rev', None)
            put('data/%s.json' % store, feed, 'feeds: %s prices/seen for %s' % (store, TODAY), fsha)

    if not DRY:
        for c in changed:
            pts = [x for x in series.get(c['key'], []) if x[0] != TODAY]
            pts.append([TODAY, c['new']])
            pts.sort()
            series[c['key']] = pts
        hist['h'] = series
        print('history commit', put('data/history.json', hist, 'history: %s points follow the prices actually read today' % TODAY, hsha))

    changed.sort(key=lambda c: abs(c['new'] - c['old']) / max(c['old'], 1), reverse=True)
    print('changed %d | held for review %d | seen=%s %d | seen from history %d | scrape rows %d'
          % (len(changed), len(review), TODAY, seen_set, seen_kept, len(scrape)))
    print('--- biggest 10 moves ---')
    for c in changed[:10]:
        pct = (c['new'] - c['old']) / c['old'] * 100 if c['old'] else 0
        print('  %+5.1f%%  %8.2f -> %8.2f  %s  %s' % (pct, c['old'] or 0, c['new'], c['store'], (c['title'] or '')[:45]))
    if review:
        print('--- held for review ---')
        for r in review:
            print('  %s %s %s -> %s  %s' % (r['reason'], r['key'], r['old'], r['new'], (r['title'] or '')[:40]))
        json.dump(review, open('scripts/feed/price-review-%s.json' % TODAY, 'w'), ensure_ascii=False, indent=1)
    if DRY:
        print('DRY, nothing pushed')
    else:
        print('pushed')


if __name__ == '__main__':
    main()
