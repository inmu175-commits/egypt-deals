# Daily feed contract
App reads `data/index.json` (stores + categories), then each store's `data/<store>.json`. Edit only the store files; the app updates on next open, no reinstall.

Store file: `{"store":"jumia","updated":"YYYY-MM-DD","items":[ ... ]}`

Item fields: `id` (unique), `title` (Arabic), `cat` (one of: electronics, home, fashion, beauty, kids, sports, grocery, other), `price` (number), `was` (old price or null), `disc` (percent or null), `cur` (optional, default "ج.م"; use "$" for global stores), `stars` (optional), `img` (https image URL), `link`.

Affiliate rules (enforced by the app): the "affiliate link" label shows only for Jumia links on jmia.io and Amazon links containing tag=egyptdeals0be-21. Noon, Temu, AliExpress links are plain (no commission claimed) until the program is joined; then set `"affiliate": true` for that store in index.json.
Aim for 30+ items per store, 5+ per category.

## Product keys and price history (verified live 4 Dec 2026)

Every item carries a `key`: a 10-character hex hash derived from the product link, and the
item's `id` is `<store>-<key>` (for example `jumia-e4a2799968`). The positional ids the feed
used in late November are gone. History and the "lowest seen" badge only work for items that
have a `key`, so any new item must get one from its link before it ships.

`data/history.json` holds one point per key per day, 30 points per key:

```json
{"updated": "2026-12-04", "keyed_by": "key", "h": {"e4a2799968": [["2026-11-30", 332], ["2026-12-01", 345]]}}
```

Live on 4 Dec 2026: 531 series, days 2026-11-30 through 2026-12-04, jumia and noon refreshed
that day, amazon and aliexpress last at 2026-12-02, temu empty. The writer that produces the
keys and appends the daily points is not in this folder; it runs in the feed refresh lane, so
do not add a second writer here. `scripts/price_drop_push.py` reads this file for push
notifications and assumes `h` is keyed by `key`.

Do not hand-edit `data/history.json`, and never overwrite it with a locally generated file:
a one-day local rebuild replaces the real series. The local `data/` folder is a mirror of
https://inmu175-commits.github.io/egypt-deals/data/ - refresh it by downloading, not by
recomputing.

## Amazon and AliExpress: no prices, browse-only (verified live 4 Dec 2026)

Amazon is unavailable inside Instinct while the team works with Amazon on a solution: do not retry,
do not try another Amazon site, do not reach Amazon another way. AliExpress product pages load a
skeleton with the price behind a sign-in wall (every product URL redirects to ar.aliexpress.com with
gatewayAdapt; 284 KB page, zero price tokens, zero ld+json).

So `amazon.json`, `aliexpress.json`, `alibaba.json` and `temu.json` ship items with `price: null`, and
`index.json` marks those stores `"browse_only": true`. The app then renders no price, no price history
and no discount badge for them, while their affiliate links stay live. Never invent a placeholder
price, and never include these stores in the drops feed: `scripts/build_drops.py` reads only jumia,
noon, 2b, raya and dream2000.

The Amazon PA-API and AliExpress affiliate API key plans are dropped. There is nothing to request
and no key will arrive.

## Biggest drops feed (free route, no OneSignal)

`scripts/build_drops.py` compares yesterday's and today's points in `data/history.json` for the priced
stores and writes `data/drops.json` (used by the in-app banner) plus `data/drops.xml` (RSS 2.0), with
a 5% minimum drop and at most 20 items. Refreshing it means running the script and committing both
files. No push key, no third-party service.
