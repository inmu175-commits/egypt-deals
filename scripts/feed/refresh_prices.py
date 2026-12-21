"""Refresh the price of items that are already in the Jumia feed.

Why this exists: `jbuild.py` keeps every item that already carries a jmia.io link and never looks at
the scrape row for it again, so a tagged item's price stays at whatever it was the day it was tagged.
Raw items are rebuilt from the scrape every day and do get fresh prices, which is why the drops
banner only ever saw raw items. This script closes that gap without touching ids, keys or links.

Match is by `product_url` (query stripped), which the scrape row carries as `l`.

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

tok = open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H = {'Authorization': 'Bearer ' + tok, 'User-Agent': 'x', 'Accept': 'application/vnd.github+json'}


def req(path, data=None, method=None):
    u = API + path
    r = urllib.request.Request(u, data, H, method=method)
    out = json.load(urllib.request.urlopen(r))
    return out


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
    feed, fsha = get('data/jumia.json')
    changed, jumps, missing = [], [], 0
    for it in feed['items']:
        s = scrape.get(norm(it.get('product_url')))
        if not s:
            missing += 1
            continue
        old, new = it.get('price'), s['p']
        if old and new > 2 * old:
            jumps.append((it['key'], old, new, (it.get('title') or '')[:40]))
            continue
        if old is None or abs(old - new) >= 0.01:
            it['price'] = new
            if s['w'] and s['w'] > new:
                it['was'] = s['w']
                it['disc'] = round((1 - new / s['w']) * 100)
            else:
                it['was'] = None
                it['disc'] = None
            changed.append((it['key'], old, new, (it.get('title') or '')[:40]))
    print('scrape rows %d | feed items %d | changed %d | held as jumps %d | not in scrape %d'
          % (len(scrape), len(feed['items']), len(changed), len(jumps), missing))
    for c in changed[:12]:
        print('  %s %s -> %s  %s' % c)
    for j in jumps[:6]:
        print('  JUMP %s %s -> %s  %s' % j)
    if DRY:
        print('DRY, nothing pushed')
        return
    if not changed:
        print('nothing to push')
        return
    print('jumia commit', put('data/jumia.json', feed, 'jumia: refresh prices of tracked items from today\'s scrape (%d items)' % len(changed), fsha))
    hist, hsha = get('data/history.json')
    for k, old, new, _ in changed:
        pts = [x for x in hist['h'].get(k, []) if x[0] != TODAY]
        pts.append([TODAY, new])
        pts.sort()
        hist['h'][k] = pts
    print('history commit', put('data/history.json', hist, 'history: today\'s points follow the refreshed jumia prices (%d keys)' % len(changed), hsha))


if __name__ == '__main__':
    main()
