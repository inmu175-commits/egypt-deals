# How each store's prices get refreshed

Method that actually works, checked 2026-12-03. Prices are the page price as shown; never estimated.

| store | method | notes |
|---|---|---|
| jumia | browser, per-category list pages | `article.prd` on list pages; product pages clear Cloudflare only after a real tab navigate |
| noon | browser, per-category list pages | `a[href*="/p/"]`; filter laptops by title, most "laptops" results are monitors/chargers/SSDs |
| raya | plain HTTP (curl) | works, 29/29 with prices; parser in scripts/feed |
| 2b | browser fetch of the product page | plain HTTP is fine for the page but parse from the browser: `data-price-amount` (first = compare-at, second = current) and JSON-LD `"price"` = current; availability from `itemprop="availability" href=".../InStock"` |
| dream2000 | browser fetch of `/products/<handle>.js` | plain HTTP returns 403; the `.js` endpoint returns JSON: `price`/`compare_at_price` in piasters (divide by 100), `available` boolean |
| amazon / aliexpress / alibaba / temu | no price refresh | links only, per the price rule |

Browser trick that avoids a login and a token: open the public feed JSON in the browser
(`https://inmu175-commits.github.io/egypt-deals/data/<store>.json`), then run a
`fetch()` loop over `items[].link` from that page and return one JSON array of
`{id, st, p, w, av}`. That array is exactly `res_<store>.json` after
`map({key:.id, value:{p,w,av,st}}) | from_entries`.

Timing: execute-js is capped at 30s synchronously, so run the loop with
`--background` and poll `--collect-handle`. ~25 products per job with a
350-500ms delay between fetches (avoid 429).

# Merge

`merge.py` needs `TODAY` set to the run date and a store list, and it appends
today's price to `history.json`. Pull the LIVE `data/history.json` before merging:
the 06:00 run already stamps today's date on every feed item, including stores
that were not refreshed, so a later store refresh must overwrite that day's
history entry rather than append a second one. Verify with: for every item in the
new feed, the last history entry must be `[today, item.price]`.
