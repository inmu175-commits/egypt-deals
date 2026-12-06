# How each store's prices get refreshed

Method that actually works, checked 2026-12-03. Prices are the page price as shown; never estimated.

| store | method | notes |
|---|---|---|
| jumia | browser, per-category list pages | `article.prd` on list pages; product pages clear Cloudflare only after a real tab navigate |
| noon | browser, per-category list pages | `a[href*="/p/"]`; filter laptops by title, most "laptops" results are monitors/chargers/SSDs |
| raya | plain HTTP (curl) with a browser user agent | price from the product JSON-LD `offers.price`, compare-at from the `line-through` span, availability from JSON-LD `InStock`; 26/26 on 2026-12-06 |
| 2b | same-origin fetch loop inside a 2b tab | plain HTTP answers 403 even with full browser headers. Navigate the tab to any 2b.com.eg page, then `fetch()` each `items[].link` from there (same origin, and the public feed JSON is fetchable cross-origin); parse `data-price-amount` (first = compare-at, second = current) and JSON-LD `"price"` = current; availability from `itemprop="availability" href=".../InStock"` |
| dream2000 | plain HTTP (curl) on `/products/<handle>.js` with a browser user agent | no browser needed on 2026-12-06 (plain UA-less curl still 403); the `.js` endpoint returns JSON: `price`/`compare_at_price` in piasters (divide by 100), `available` boolean |
| amazon / aliexpress / alibaba / temu | no price refresh | links only, per the price rule |

Browser trick that avoids a login and a token: open the public feed JSON in the browser
(`https://inmu175-commits.github.io/egypt-deals/data/<store>.json`), then run a
`fetch()` loop over `items[].link` from that page and return one JSON array of
`{id, st, p, w, av}`. That array is exactly `res_<store>.json` after
`map({key:.id, value:{p,w,av,st}}) | from_entries`.

Timing: execute-js is capped at 30s synchronously, so run the loop with
`--background` and poll `--collect-handle`. ~25 products per job with a
350-500ms delay between fetches (avoid 429).

# Keys

`jbuild.py` and `put2.py` never re-derive a key an item already carries. Once affiliate links are
swapped, a shared JForce category link would give several different products the same derived key,
and put2 aborts the whole push on duplicate keys. Only new items get a key, from their plain store link.

# Merge

`merge.py` needs `TODAY` set to the run date and a store list, and it appends
today's price to `history.json`. Pull the LIVE `data/history.json` before merging:
the 06:00 run already stamps today's date on every feed item, including stores
that were not refreshed, so a later store refresh must overwrite that day's
history entry rather than append a second one. Verify with: for every item in the
new feed, the last history entry must be `[today, item.price]`.
