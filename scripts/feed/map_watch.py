"""Does a JForce map exist for today?

main, 2026-12-26: a map that arrives at main has to reach this lane the same hour, and a day that
ends without one is a fact to report, never an assumption that there was nothing to link. Run this
at the end of every daily run and put its one line in the report.

    python3 scripts/feed/map_watch.py            # today in Cairo
    python3 scripts/feed/map_watch.py 2026-12-26 # a specific date
"""
import glob
import os
import re
import sys
from datetime import datetime, timedelta, timezone

DIR = "/downloads"
today = sys.argv[1] if len(sys.argv) > 1 else (
    datetime.now(timezone.utc) + timedelta(hours=2)).strftime("%Y-%m-%d")

found = {}
for path in glob.glob(os.path.join(DIR, "jforce-map-*.json")):
    m = re.search(r"jforce-map-(\d{4}-\d{2}-\d{2})-", os.path.basename(path))
    if m:
        found.setdefault(m.group(1), []).append(os.path.basename(path))

dates = sorted(found)
if today in found:
    print("map %s: %d file(s) received: %s" % (today, len(found[today]), ", ".join(found[today])))
else:
    last = dates[-1] if dates else "none"
    print("map %s: NONE received; newest on disk is %s" % (today, last))
    print("  tell main: a day without a map is reported, not assumed empty.")
