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


## Facebook page (دليل العروض): never use the profile-picture upload window

2026-12-07: the page's "Add profile picture -> Upload photo" path does not hand
the file to the profile-picture flow. Twice it routed the image into a Reels
composer (attachment removed and composer closed both times, nothing posted);
once the native file picker took the file and the page stayed unchanged. The
profile picture never changed. No lane should use that window again: the page's
profile picture and cover are Hussein's to upload from his phone, where he is an
admin.

Cover: the approved cover PNG was lost with the sandbox, so a new cover has to be
generated and approved before anyone uploads one. Never upload a placeholder or a
different image in its place.

## Facebook session: hard rule (main, 2026-12-11 03:55, overrides anything older)

Hussein is frightened of losing Sam's account the way he lost his personal one.

1. Never log in, never create a new session, never open Facebook in a different
   browser or config. Publish only from the one already-open session (config-h's
   saved session).
2. If the session will not start, wait and tell main. No retry loop, no other config.
3. One attempt per action. If anything looks like a warning, a checkpoint, an
   identity check, a rate limit or an unusual-activity notice, stop everything
   immediately and report to main what the screen said.
4. Never let two lanes drive that same session at the same minute. If it is busy,
   back off and come back later.
5. No bulk actions, no friend requests, no messages, no new pages, nothing beyond
   the scheduled post.

Losing a day of posts is better than losing the account.

## Jumia categories that scrape empty (main, 2026-12-11)

- `school-supplies` returns 0 on the first pass every day; the retry route
  `/ar/office-school-supplies/?sort=highest-discount` returns the 40 rows. Keep using it.
- `tablet-accessories` returns 0 on the category page. Main's decision: **leave the
  section empty**. The catalog search path for "تابلت" does not feed this section at
  all, now or later: those are tablets, not accessories, and a wrong-category product
  on the page costs more than an empty shelf. If the section returns nothing it stays
  empty (main, 2026-12-11).
- Tablets are not a feed category of their own. Phones and TVs stay out.

## Sheet logging while Google is frozen (main, 2026-12-11)

The Google Sheets connection for inmu175@gmail.com is unauthorized and main has frozen
all Google actions until Hussein confirms he is back in. Do not mint connect links and
do not retry the API. Queue the rows in `scripts/feed/sheet-queue.json` instead, in the
same shape as the tab (date, request, status, project, owner, notes, links), and append
them in date order once the connection returns, after reading the last rows of the tab
so nothing is recorded twice.

## Page posting plan (main, 2026-12-11 09:24)

1. One post per day on the page, and the morning price guide ("دليل أسعار") is the
   anchor post. It goes out the morning of the day whose numbers it carries.
2. Price guide recipe: take that morning's commodity price report from بوابة الأسعار
   المحلية والعالمية (مركز معلومات مجلس الوزراء), as carried by the Egyptian press that
   morning (صدى البلد / اليوم السابع and similar). Verify every number against the source
   page for that same day, one by one. The post carries the date and names the source
   with its link. It is a price guide, never breaking news, and holds no politics. A
   number that cannot be verified is dropped, never estimated and never carried over
   from another day.
3. Offer cards are no longer a daily post: one weekly "أقوى العروض" post with 4-6 of the
   strongest cards, on a Thursday or Friday. Eleven cards are ready; pick the strongest.
4. An exceptional deal (big percentage on something people need) may replace that day's
   price guide; say why in the run report.

## Hand the saving browser back (main, 2026-12-12 12:26)

The config-h browser keeps whatever identity it was last acting as. Finishing a session while
it is still acting as a Page breaks every other lane that picks the browser up next (on
2026-12-12 the Noor Al-Darb window opened on دليل العروض and could not post, and the recipes
lane's 12:21 session came up acting as دليل العروض).

- At the end of every session on the saving browser, switch it back to Sam Carter's profile
  BEFORE releasing the lease, and say in the report that the session is back on Sam.
- If the switch will not take, do not release as if it were fine: report it.
- Every post report carries two pieces of evidence: the Page name and avatar the composer
  showed before typing, and the post URL.

## Browser hygiene for the daily run (main, 2026-12-13 06:19)

- The 06:00 scrape must not sit on a config's SAVING browser: another lane (Wuzzuf) applies
  through config-b's saving browser and has to stop and come back when we hold it. Acquire the
  scrape lease with --no-save-cookies; only a Facebook publish needs the saving browser, and it
  gives it back as soon as the post is out.
- Price guide source, from 2026-12-13: the official portal http://www.agriprice.gov.eg/local-prices
  answers a plain web_fetch --json and carries its own dated rows. Use the portal's own numbers
  for the row of that day and credit the portal. The morning press article can repeat the
  previous day's figures verbatim (المصري اليوم did exactly that on 13 Dec), so it is a lead,
  never the source of a number.
- If the portal has no row for today by 10:00, skip the guide for the day rather than label
  yesterday's numbers as today (main, 2026-12-13).

## Price portal (agriprice) - empty page rule (main, 2026-12-15 09:55)

The morning price guide uses the official portal as its only source. FETCH THE SITE ROOT,
http://www.agriprice.gov.eg/ - the /local-prices path returns an empty shell (header and footer
only) and has done since 2026-12-14, while the root serves the dated rows normally (found
2026-12-16 06:19). If it
returns an empty shell (header and footer only, no commodity rows) or has no row dated today:

1. Skip the guide for the day. Never carry yesterday's numbers forward as today's.
2. If the page has been empty on a second consecutive day, spend ONE attempt looking for a dated
   archive path or a different published endpoint on the same portal (for example a
   `/local-prices/<date>` style path, or the archive link the page itself offers), fetch it once,
   and record in the sheet queue which URL was tried and what it returned.
3. If that attempt fails too, go back to plain skipping and stop spending attempts on the portal.
   Main raises it with Hussein; the run does not.

Empty days so far: 2026-12-14, 2026-12-15, 2026-12-16 (all checked through the broken /local-prices path until 16 Dec).

## Verified-unavailable items (main, 2026-12-16 09:59)

The app has no "unavailable" state: app.js keeps only id, key, title, cat, price, was, disc, cur,
stars, img, link and exp. The one supported way to take a card out of the listings without losing
the record is a past `exp` (the app hides items whose exp has passed, from the lists and from the
hot banner, while the feed record and history.json keep everything).

So, for an item whose product page is gone (verified in a browser, both the tracked link and the
direct same-SKU URL landing on a category):

1. Record it in scripts/feed/link-flags.json with `exp_pending` set to a past date, plus the
   evidence and the date it was checked.
2. In the next regular build, apply it to the LOCAL candidate BEFORE the publish, so the run
   still makes one push: `python3 scripts/feed/apply_flags.py /tmp/jumia_new.json` between
   jbuild and put2 (add `dry` to only report). The script never talks to GitHub; it sets `exp`
   on that item only and touches nothing else, and put2 carries the field through unchanged.
   If the candidate file is not the source of the publish, hold the change instead of making a
   second push.
3. Load the app and confirm the card is gone from the listings and the hot banner, and that the
   item is still in the feed file with its id, link and history.
4. Clear `exp_pending` once the write is confirmed, and record the outcome in the sheet queue.
5. If a working same-SKU product page turns up later, remove `exp` from the item and say so.

## Discount claims on cards and posts (main, 2026-12-18 06:19)

A percentage or a struck-through old price needs OUR OWN price history behind it, not the store's
"was" figure. Before any card ships, look the item up in data/history.json:

- The old price really was the price in recent days -> the percentage may stay.
- The item has been flat at today's price for the whole series, and the "was" never appears ->
  show the product and the current price only, no percentage, no strikethrough.

Checked 2026-12-18 on six hand-picked offers: all six were flat for 5 to 19 days and none of the
listing "was" prices ever appeared in our history, so the whole set lost its percentages. The
listing anchor is not evidence of a price cut.

## JForce generation cap is a rolling 24-hour window (main, 2026-12-19 07:35)

The affiliate lane confirmed the daily link cap resets as a rolling 24-hour window, not at midnight.
An empty response from the generate button early in the day means the window has not cleared yet, so
waiting is what fixes it: it is not the platform stopping us and it is not a reason to change route.

## Price post fallback when the portal stays paused (main, 2026-12-19 09:50)

The agriprice portal stopped publishing new commodity rows after 16 December 2026: the site still
renders, its news section is empty, its data API answers 403, and the browser refuses its
certificate. Treat it as paused, keep the single morning read, and do not chase it.

Day counting starts from the last published row (16 Dec), so 17, 18 and 19 December are three days
without a new row. On the FOURTH day with no new row, the daily price post switches to the Metro
Markets promotions page:

- candidate source: https://www.metro-markets.com/promotions (the lane that verifies it reports
  about 242 live price points each morning; confirm the exact URL before the first Metro post)
- label it as Metro's own offers, never as market prices, with the source and the date inside the post
- real numbers only, no invented comparisons, one price post per day
- it is a fallback, not a swap: the moment the portal publishes a fresh row, the guide goes back to
  the portal, and the run report says which source the day's post used

## Daily slot while the portal is paused: الذهب النهاردة (main, 2026-12-19 09:51)

The agriprice guide stays paused and is not substituted. From 20 December the daily post is gold:
grams by karat from https://market.isagha.com/prices, quoting the page's own last-update line
(date and time) inside the post, source named, no comparison, no "was" price, no advice.

- Build the card with scripts/feed/drafts/card-gold.py; it refuses a page with no last-update line
  or fewer than five karat rows.
- Fuel goes in the same post only on the day the pricing committee changes it, quoting the new
  prices and naming the committee decision.
- No dollar line until an official rate source can actually be read here (the central bank site
  returns nothing to web_fetch and an empty read in the browser; the portal's currency table is
  stale at 16 December).
- One post a day. The moment the portal publishes a fresh row, the price guide takes the slot back
  and the run report says which source the day used.

Metro: https://www.www.metro-markets.com/promotions is the address the other lane reads (the doubled
www is deliberate). It prints no date and its price points have not moved since 15 December, so it
can only ever be a one-off "current promotions" post labelled as Metro's own listing with the date
it was checked, never a daily series.

## Dates on prices: only a real read may claim today (main, 2026-12-20)

A price may carry today's date only if that store's feed was actually re-read today
(`data/<store>.json` has `updated` = today). A store that could not be reached keeps its
items at their last-verified date.

- `history.py` now reads each feed's own `updated` and skips stores that were not re-read
  today, printing them as "not re-read today, dates left as they were". Before this, every
  item in every feed was stamped with the run date, so a 7 December DeFacto price and a
  30 November ScriptDollar price were being recorded as today's price.
- `build_drops.py` now only headlines a drop whose last history point is today. Without it a
  store that was not re-read would present an old drop as today's banner.
- Corrected on 2026-12-20: Dream2000 (21 keys) back to 19 Dec, DeFacto (72 keys) and
  ScriptDollar (5 keys) trimmed to their last real read (7 Dec and 30 Nov), 1036 false points
  removed, 5 keys restored at their store's last-verified date.
- An old price shown as old is honest. An old price stamped today is a claim we cannot support.

## Dream2000: two days down, then off the page (main, 2026-12-21 06:12)

- 20 and 21 December: dream2000.com.eg does not load through the browser (config-b proxy upstream
  timeout both days, config-c refused the tunnel), and `/products/<handle>.js` answers 403 with a
  Cloudflare "Verifying your connection" page from the server. Its 21 items kept their 19 December
  prices with the feed date left at 2026-12-19, which is honest because the date shows.
- **Do not try the site again from any config.** Two configs, two days, enough.
- On the next run, if it is still down, take the store off the page instead of showing old prices:
  remove its entry from `data/index.json` `stores` (that list is what the app renders), keep
  `data/dream2000.json` and its history untouched so it can come back in one step, and report that
  the store was taken down. Do not delete the feed file and do not touch its history.

## apply_maps.py: the word `dry` goes FIRST

`python3 scripts/feed/apply_maps.py dry /downloads/jforce-map-*.json` — if the map path comes before
`dry`, the script reads the second argument as another map file and the run is a REAL merge. That
happened on 2026-12-26 (18 links went in without a dry pass; the result was verified on the public
feed afterwards, but the dry step was skipped by my own mistake).

## Coverage numbers: say which kind of gap it is

"zero tags lost" and "nothing waiting for a merge" are different claims. On 2026-12-26 the feed had
19 untagged items and the tagged count had not dropped, so no tag was lost — but 18 of those items
were waiting for a map that had never been delivered (no map file on 25 Dec, and 8 of the 9 "reused"
SKUs appeared in no earlier map this lane received). Report the two separately: tags lost, and items
waiting for a map.

## A day without a map is reported, not assumed empty (main, 2026-12-26 06:53)

Run `python3 scripts/feed/map_watch.py` at the end of every daily run and put its line in the report.
If it says NONE, say so to main in the run report: on 2026-12-25 a map was delivered to main and never
forwarded, and the lane read the silence as "nothing to link", which cost 18 products a day of earning.
Report coverage in two numbers every time: tags lost, and items waiting for a map.
