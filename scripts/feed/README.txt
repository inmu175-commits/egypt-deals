Feed scripts handoff. Run order (Jumia/Noon):
1. Scrape (tools box, needs a browser lease, lease id in /tmp/fr_l): jscrape.py + jx.js (Jumia), nscrape.py + nx2.js (Noon). Output /tmp/jum_<cat>_<slug>.json and /tmp/noon_{mobiles,laptops,tvs}.json. Copy them to the workspace with tools workspace put.
2. jbuild.py -> jumia_new.json ; nbuild.py -> noon_new.json. Both read the live site feed for current items. Ids are now "<store>-<sha1 key>", not sequential (key from keyfn.py: first 10 hex of sha1 of link without query, fragment, trailing slash, /ar or /en prefix).
3. Noon laptops category mixes printers, monitors and SSDs: keep real laptops only before building.
4. put2.py <store> <src.json> <name> <group> pushes data/<store>.json to the repo (main) and normalises disc (only when was>price, else null) and adds key. NEW: any item whose price changes more than 2x vs the current file keeps its old record and is listed in data/review-<store>.json.
5. history.py then rebuilds data/history.json (432 keyed items last run).
Token: GitHub token is in the vault item github-egypt-deals-feed-token-* (read from the sandbox vault dir, never print it). Repo inmu175-commits/egypt-deals.
Amazon, AliExpress, Temu, 2B, Raya, Dream2000, Alibaba, scriptdollar were not rebuilt by these scripts.
6. The other stores have their own pieces in refresh/ (2B, Raya, Dream2000, DeFacto): see refresh/README.md for the scrape -> fetch prices -> merge_store.py shape and the 429/403 limits.

AFFILIATE LINKS ARE NEVER LOST (main, 2026-12-09)
put2.py now refuses to push (exit 3) when the new build would carry fewer jmia.io affiliate links than the
live feed, and prints the lost keys and titles. That is the guard against a rebuild silently replacing a
working affiliate link with a raw product link. Only set ALLOW_AFFILIATE_DROP=1 when main has approved the
drop for that run. New items enter the feed on their plain product link and stay plain until the affiliate
lane generates one; when a link is generated the old raw link is recorded, not deleted.
