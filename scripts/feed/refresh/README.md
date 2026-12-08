# Store refresh scripts (2B, Raya, Dream2000, DeFacto)

These are the pieces that keep the stores outside the Jumia/Noon pipeline fresh. They ran from `/tmp` for weeks and were lost on every sandbox restart, so they live here now.

Run them in the workspace clone, from the repo root. The GitHub token comes from the vault item `github-egypt-deals-feed-token-*` and is never printed.

## The shape every refresh follows

1. **Scrape the store's listing** with the cloud browser and write `/tmp/feed_<store>.json`. Every item needs `key` and `link`; the key is `<store>-<first 10 hex of sha1(link with query stripped)>`. Stored keys are never re-derived.
2. **Fetch the current price per product** into `/tmp/res_<store>.json`, one entry per key:
   `{"<key>": {"p": 1234.0, "w": 1500.0, "av": true, "st": "<key>"}}`
   `p` is the price now, `w` the was price (null when there is none), `av` false when the product reads out of stock.
3. **Merge and push** with `merge_store.py <store> ...`. It rounds prices, keeps `was` only when it is above the price, flags any jump over 2x, sets `updated`, commits `data/<store>.json` and rewrites today's point in `data/history.json`.

## Scripts

| Script | What it does | Reads | Writes |
| --- | --- | --- | --- |
| `probe_prices.py` | Sanity check of the Raya and Dream2000 readers against the first item of each feed. Run with `test`. | `data/raya.json`, `data/dream2000.json` | stdout only |
| `fetch_dream2000.py` | Dream2000 is Shopify: appends `.js` to each product URL and reads `price` / `compare_at_price`, which are in piasters, so divides by 100. | `/tmp/feed_dream2000.json` | `/tmp/res_dream2000.json` |
| `fetch_raya.py` | Raya: fetches each product page and reads the `ld+json` Product offers for the price and availability, plus a `line-through` span for the was price. | `/tmp/feed_raya.json` | `/tmp/res_raya.json` |
| `merge_store.py` | The merge and push step above. Takes store names as arguments. | `/tmp/res_<store>.json`, live `data/<store>.json` and `data/history.json` | `data/<store>.json`, `data/history.json` |
| `build_defacto.py` | Builds the DeFacto feed from listing rows captured as `{h, p, w, t, cat}`. Drops rows with no price, fixes the thousands separator, key = sha1 of the link. | `/tmp/defacto_raw3.json` | `/tmp/defacto.json` |
| `push_defacto.py` | Pushes `data/defacto.json` and registers the store in `index.json`. | `/tmp/defacto.json` | `data/defacto.json`, `data/index.json` |

## Rate limits are the real constraint

- **Raya and Dream2000** answer plain HTTP normally, then start returning 429 after a burst of product-page requests. When that happens, stop the curl loop and do the same fetch loop inside the cloud browser with `execute-js`, same-origin from the store's own page, writing the same `/tmp/res_<store>.json` shape. That is what worked on 2026-12-08 after the curl path was throttled.
- **2B** refuses plain HTTP with 403 and has no script here yet. Follow the same three-step shape: browser scrape into `/tmp/feed_2b.json`, price fetch into `/tmp/res_2b.json`, then `merge_store.py 2b`.

## Rules

- These four stores' feed files belong to the refresh lane. Never run `put2.py` on 2b, raya, dream2000, amazon or aliexpress: it re-derives keys and rewrites records this lane owns.
- Publish the price the product page shows. Never carry a number over from another lane or from a plain `web_fetch`.
- A jump over 2x is reported, not swallowed: it is usually a different product behind the same URL, or a coupon expiring.
