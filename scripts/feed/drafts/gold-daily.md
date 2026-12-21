# Draft: الذهب النهاردة (daily gold post)

Approved by main 2026-12-19 09:51. Runs daily from 20 December while the agriprice portal publishes
nothing. One post a day, and the portal's price guide takes the slot back the moment a fresh row
appears.

## Source and rules

- Source: https://market.isagha.com/prices (آي صاغة). The page carries its own last-update line; quote
  it verbatim, date and time, inside the post.
- Only the page's current buy/sell figures. No "was" price, no percentage change, no comparison of
  our own, no advice.
- Fuel appears in the same post only on the day the pricing committee changes it, quoting the new
  prices and naming the committee decision as the source.
- No dollar line until an official source can actually be read (the central bank site is not
  readable from here and the portal's currency table is stale at 16 December).
- Publish only from config-h with the original Sam session already open; AI label ON; one attempt;
  stop at the first checkpoint; switch back to Sam Carter after.

## Same-day rule and the three-day stop (main, 2026-12-20 09:55)

- Publish only on a day whose date is the page's own last-update date. A card headed "الذهب النهاردة"
  whose header quotes yesterday's timestamp is a claim that is not true, however honest the card is
  about the date. On any other day: leave the card ready, skip the slot, tell main.
- The first comment carries no affiliate line. A post with no product links that discloses a
  commission is a claim that is not true (main, 2026-12-20).
- Streak: every skipped day is appended to `scripts/feed/drafts/gold-streak.json`. On the third
  consecutive day without a same-day update, stop waiting: report to main and let him choose between
  changing the source and dropping the daily slot. Do not keep skipping quietly, and do not let this
  become a page that goes dark without anyone deciding it should.

## The session is not our problem to solve (main, 2026-12-21 09:46)

- One slot wake a day at 09:45. If `cloud_browser_scheduler status` shows no open lease, skip and
  report. **Never poll the browser through the day to look for the session** — opening it repeatedly
  strains Sam's account and usually finds nothing.
- The session is an authorisation question between Hussein and main, not an operations problem for
  this lane. When it is open, the slot publishes that same day; until then the card stays ready in
  `scripts/feed/drafts/`.

## Build the card

    tools web_fetch --url 'https://market.isagha.com/prices' --json | jq -r '.[0].text' > /tmp/isagha.txt
    tools workspace put --path /tmp/isagha.txt
    python3 scripts/feed/drafts/card-gold.py        # -> /tmp/gold-today.png

The script refuses to build if it cannot find the last-update line or fewer than five karat rows.

## Caption template

🪙 الذهب النهاردة

أسعار الجرام في مصر، وآخر تحديث على الصفحة: {التاريخ والوقت كما هما مكتوبين}

عيار 24: بيع {..} جنيه / شراء {..} جنيه
عيار 22: بيع {..} جنيه / شراء {..} جنيه
عيار 21: بيع {..} جنيه / شراء {..} جنيه
عيار 18: بيع {..} جنيه / شراء {..} جنيه
عيار 14: بيع {..} جنيه / شراء {..} جنيه
جنيه الذهب: بيع {..} جنيه / شراء {..} جنيه

الأسعار دي لحظة آخر تحديث وممكن تتغير، والسعر النهائي عند التاجر.

المصدر: آي صاغة (https://market.isagha.com/prices)

{سطر البنزين: في اليوم اللي لجنة التسعير تغيّره بس، بالأسعار الجديدة ومصدرها بيان اللجنة}

## First comment

مصدر أسعار الذهب: https://market.isagha.com/prices
الأسعار بتتحدث على مدار اليوم، فاتأكد من السعر قبل الشراء.
اللينكات في الصفحة أفلييت وبناخد عمولة صغيرة من غير أي تكلفة عليك.
