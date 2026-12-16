"""Apply the link flags to a live store file - the one supported way to hide an item.

Main approved (2026-12-16 09:59) using the app's existing expiration behaviour for a verified
unavailable SKU: set the item's exp to a past date so the card leaves the listings and the hot
banner while its record, id, affiliate link and history stay exactly as they are. No schema
change, no deletion.

The flag entry carries the value to write:
    "exp_pending": "2026-12-15T00:00:00"
Clear that field once the write is confirmed; the flag then only documents the state.

Usage (workspace box, repo root):
    python3 scripts/feed/apply_flags.py dry     # prints what would change, writes nothing
    python3 scripts/feed/apply_flags.py         # writes and pushes
"""
import json, os, sys, glob, base64, datetime, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FLAGS = os.path.join(ROOT, "scripts", "feed", "link-flags.json")
API = "https://api.github.com/repos/inmu175-commits/egypt-deals/contents/data/"
DRY = len(sys.argv) > 1 and sys.argv[1] == 'dry'

tok = open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H = {"Authorization": "Bearer " + tok, "User-Agent": "x", "Accept": "application/vnd.github+json"}

def req(u, data=None, m=None):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, data=data, headers=H, method=m)))

flags = json.load(open(FLAGS, encoding='utf-8')).get('flags') or []
pending = [f for f in flags if f.get('exp_pending')]
if not pending:
    print('no flag carries exp_pending; nothing to do')
    sys.exit(0)

by_store = {}
for f in pending:
    store = (f.get('id') or '').split('-')[0] or 'jumia'
    by_store.setdefault(store, []).append(f)

for store, entries in by_store.items():
    path = f'data/{store}.json'
    r = req(API + f'{store}.json')
    feed = json.loads(base64.b64decode(r['content']))
    changed = []
    for f in entries:
        for it in feed['items']:
            if it.get('id') == f['id']:
                if it.get('exp') == f['exp_pending']:
                    print(f"{f['id']} already carries exp {f['exp_pending']}")
                    continue
                before = it.get('exp')
                it['exp'] = f['exp_pending']
                changed.append((f['id'], before, it['exp'], it.get('link'), it.get('key')))
    for c in changed:
        print('set exp', c)
    if not changed:
        continue
    raw = json.dumps(feed, ensure_ascii=False, separators=(',', ':')).encode()
    print(f"{store}: {len(feed['items'])} items, {len(raw)} bytes")
    if DRY:
        print('DRY, not pushed')
        continue
    out = req(API + f'{store}.json', json.dumps({
        "message": f"{store}: hide {len(changed)} verified-unavailable item(s) via exp",
        "content": base64.b64encode(raw).decode(), "branch": "main", "sha": r['sha']}).encode(), 'PUT')
    print('pushed', out['commit']['sha'][:7])
