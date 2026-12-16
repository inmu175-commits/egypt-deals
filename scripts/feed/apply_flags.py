"""Apply link flags to the LOCAL build candidate, before the one normal publish.

Main's rule (2026-12-16 09:59): the verified flag is applied to the local candidate before the
regular publish, so the run still makes a single push. This script therefore never talks to
GitHub - it edits the candidate file in place and prints what it changed.

The app has no "unavailable" state, so a verified-dead product is taken out of the listings with
a past `exp` (the app hides items whose exp has passed, while the record, id, affiliate link and
history stay as they are).

Usage (workspace box, repo root, between jbuild and put2):
    python3 scripts/feed/apply_flags.py /tmp/jumia_new.json          # edit the candidate
    python3 scripts/feed/apply_flags.py /tmp/jumia_new.json dry      # only report
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FLAGS = os.path.join(ROOT, "scripts", "feed", "link-flags.json")

if len(sys.argv) < 2:
    print(__doc__)
    sys.exit(2)
target = sys.argv[1]
DRY = len(sys.argv) > 2 and sys.argv[2] == 'dry'

flags = json.load(open(FLAGS, encoding='utf-8')).get('flags') or []
pending = {f['id']: f for f in flags if f.get('exp_pending')}
if not pending:
    print('no flag carries exp_pending; nothing to apply')
    sys.exit(0)

feed = json.load(open(target, encoding='utf-8'))
changed, missing = [], []
for it in feed.get('items', []):
    f = pending.get(it.get('id'))
    if not f:
        continue
    if it.get('exp') == f['exp_pending']:
        print(f"{it['id']} already carries exp {f['exp_pending']}")
        continue
    before = it.get('exp')
    it['exp'] = f['exp_pending']
    changed.append((it['id'], before, it['exp'], it.get('key'), it.get('link')))

seen = {it.get('id') for it in feed.get('items', [])}
missing = [i for i in pending if i not in seen]
for c in changed:
    print('set exp', c)
for m in missing:
    print('flag id not in this candidate:', m)

if not changed:
    print('nothing to write')
    sys.exit(0)
if DRY:
    print(f"DRY: would set exp on {len(changed)} item(s) in {target}")
    sys.exit(0)
json.dump(feed, open(target, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f"wrote {target}: exp set on {len(changed)} item(s), {len(feed['items'])} items total")
