"""Apply one or more JForce map files to the live Jumia feed in a single push.

Every check from the daily lane, applied per entry:
  * only items whose link is still a plain jumia link are touched (an existing tracked link is
    never overwritten);
  * the map's SKU must match the SKU in the feed item (from product_url, the stored sku, or the
    image path), otherwise the entry is skipped;
  * the map link must not already belong to another item in the feed (no shared links);
  * the map link must not be one of the map's own category links;
  * the map link is resolved once (jmia.io -> JForce -> the store URL) and must land on a URL that
    carries the same SKU, otherwise it is skipped as unverified.

Ids, keys and history are never touched. Items with no map entry keep their plain link.

Usage (workspace box, repo root):
    python3 scripts/feed/apply_maps.py dry /downloads/map-a.json [/downloads/map-b.json ...]
    python3 scripts/feed/apply_maps.py /downloads/map-a.json [...]
"""
import json, os, re, sys, glob, base64, subprocess, urllib.request

API = "https://api.github.com/repos/inmu175-commits/egypt-deals/contents/data/"
DRY = len(sys.argv) > 1 and sys.argv[1] == 'dry'
files = [a for a in sys.argv[1:] if a != 'dry']
if not files:
    print(__doc__)
    sys.exit(2)

tok = open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H = {"Authorization": "Bearer " + tok, "User-Agent": "x", "Accept": "application/vnd.github+json"}

def req(u, data=None, m=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, data=data, headers=H, method=m)))

def sku_from_url(u):
    m = re.search(r'-((?:mpg)?\d{6,})\.html', (u or '').split('?')[0])
    return m.group(1) if m else None

def sku_from_img(img):
    m = re.search(r'/product/(\d+)/(\d+)/', img or '')
    return (m.group(1) + m.group(2))[::-1] if m else None

CACHE_PATH = '/tmp/linkcheck.json'
try:
    CACHE = json.load(open(CACHE_PATH, encoding='utf-8'))
except Exception:
    CACHE = {}

def resolve(link):
    """Follow the tracked link once and return the final store URL, or None."""
    if link in CACHE:
        return CACHE[link]
    try:
        out = subprocess.run(['curl', '-s', '-o', '/dev/null', '-w', '%{redirect_url}',
                              '--max-time', '20', link], capture_output=True, text=True, timeout=25).stdout.strip()
        CACHE[link] = out or None
        return CACHE[link]
    except Exception:
        CACHE[link] = None
        return None

# merge every map's product_links; later files win
pl, catlinks, pending = {}, set(), set()
for f in files:
    m = json.load(open(f, encoding='utf-8'))
    pl.update(m.get('product_links') or {})
    catlinks |= set((m.get('category_links') or {}).values())
    for k in (m.get('pending_generation') or {}):
        pending.add(k.split('-', 1)[-1])

r = req(API + 'jumia.json')
feed = json.loads(base64.b64decode(r['content']))
items = feed['items']
before_raw = sum(1 for i in items if 'jmia.io' not in i.get('link', ''))

idx = {}
for k, v in pl.items():
    for cand in {k, k.split('-', 1)[-1], 'jumia-' + k.split('-', 1)[-1]}:
        idx.setdefault(cand, v)

used = {i['link'] for i in items if 'jmia.io' in i.get('link', '')}
applied, skips = [], {'tagged': 0, 'no_entry': 0, 'pending': 0, 'sku': 0, 'dup': 0, 'cat': 0, 'bad': 0, 'unverified': 0}
for it in items:
    cur = it.get('link', '')
    if 'jmia.io' in cur:
        skips['tagged'] += 1
        continue
    e = None
    for cand in (it.get('id'), it.get('key'), 'jumia-' + str(it.get('key'))):
        if cand and cand in idx:
            e = idx[cand]
            break
    if not e:
        skips['no_entry' if it.get('key') not in pending else 'pending'] += 1
        continue
    if False:
        pass
    lk = e.get('link', '')
    if not lk.startswith('https://jmia.io/'):
        skips['bad'] += 1
        continue
    if lk in catlinks:
        skips['cat'] += 1
        continue
    item_sku = it.get('sku') or sku_from_url(it.get('product_url') or cur) or sku_from_img(it.get('img'))
    map_sku = str(e.get('sku') or '')
    if item_sku and map_sku and item_sku != map_sku:
        skips['sku'] += 1
        continue
    if lk in used:
        skips['dup'] += 1
        holder = next((x.get('id') for x in items if x.get('link') == lk), '?')
        print('  dup:', it['key'], lk, 'already carried by', holder)
        continue
    final = resolve(lk)
    want = item_sku or map_sku
    if not final or (want and want not in final):
        skips['unverified'] += 1
        print('  unverified:', it['key'], lk, '->', (final or 'no redirect')[:90])
        continue
    used.add(lk)
    it['product_url'] = cur.split('?')[0]
    if item_sku:
        it['sku'] = item_sku
    it['link'] = lk
    it['affiliate_source'] = 'map-' + os.path.basename(files[-1]).split('-')[2]
    applied.append((it['key'], item_sku, lk))

# main, 2026-12-28: three tablet links sat idle for 16 days because their items had dropped out of the
# feed on 12 Dec and came back only on 28 Dec. The apply step could only ever act on items present that
# day, and nothing said so. Report every map entry whose item is not in the feed, with its sku and link,
# so a link waiting on an absent item is visible the same day instead of being re-carried in silence.
feedkeys = {i.get('key') for i in items}
not_in_feed = [(k, (v or {}).get('sku'), (v or {}).get('link')) for k, v in pl.items()
               if k.split('-', 1)[-1] not in feedkeys]
for k, s, lk in not_in_feed:
    print('  item not in feed:', k, s, lk)

after_raw = sum(1 for i in items if 'jmia.io' not in i.get('link', ''))
ids = [i['id'] for i in items]; keys = [i['key'] for i in items]; links = [i['link'] for i in items]
assert len(ids) == len(set(ids)), 'dup ids'
assert len(keys) == len(set(keys)), 'dup keys'
assert len(links) == len(set(links)), 'dup links'
json.dump(CACHE, open(CACHE_PATH, 'w', encoding='utf-8'))
print('maps:', ', '.join(os.path.basename(f) for f in files))
print('applied', len(applied), '| skips', skips, '| map entries whose item is absent:', len(not_in_feed))
print('raw before', before_raw, '-> after', after_raw, '| items', len(items),
      '| tagged', len(items) - after_raw)
if applied[:3]:
    print('sample', applied[:3])
if DRY:
    print('DRY, nothing pushed')
    sys.exit(0)
if not applied:
    print('nothing to push')
    sys.exit(0)
raw = json.dumps(feed, ensure_ascii=False, separators=(',', ':')).encode()
out = req(API + 'jumia.json', json.dumps({
    "message": f"jumia: apply JForce links to {len(applied)} raw items (maps {', '.join(os.path.basename(f) for f in files)})",
    "content": base64.b64encode(raw).decode(), "branch": "main", "sha": r['sha']}).encode(), 'PUT')
print('pushed', out['commit']['sha'][:7])
