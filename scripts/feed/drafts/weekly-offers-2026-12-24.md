# Draft: عروض الأسبوع (weekly offers)

Prepared 2026-12-18 for the Thursday 24 December slot. Main's decisions: defer to next Thursday,
never open a session for it, publish in the first slot where the original Sam session is already
open; the ministry-initiative post from 17 Dec goes out ahead of it in that same first session.

## DISCOUNT CLAIM RULE (main, 2026-12-18 06:19)

A discount percentage on a card needs OUR OWN price history behind it, not the listing's "was"
figure. Check the SKU's series in data/history.json: if the old price really was the price in
recent days, the percentage and the struck-through figure may stay. If it did not, show the current
price and the product only, with no percentage and no strikethrough.

### What the check found on 18 Dec for the six offers below

Every one of them has been sitting at its current price for the whole period we hold, and the
listing's "was" price never appears in our history:

| Item | Price now | Listing "was" | Our history |
|------|-----------|---------------|-------------|
| بنطلون حريمي قطن، كولينز | 269 | 2,299 | 269 flat, 5 points since 14 Dec |
| بنطلون رجالي قطن، كولينز | 334.99 | 2,599 | 334.99 flat, 5 points since 14 Dec |
| توب قطني كت، ديفاكتو | 99 | 699 | 99 flat, 13 points since 6 Dec |
| جاكيت فليس شتوي رجالي | 629 | 3,999 | 629 flat, 9 points since 10 Dec |
| وسادة شد الرقبة قطنية | 234 | 1,000 | 234 flat, 19 points since 30 Nov |
| طاولة قابلة للطي | 990 | 4,000 | 990 flat, 19 points since 30 Nov |

So the card carries no percentages and no struck-through prices. If a future card shows a
percentage, the series has to back it first.

## The selection (6 offers, all Jumia with a tracked jmia.io link)

| # | Item | Now | Commission band | Link |
|---|------|-----|-----------------|------|
| 1 | بنطلون حريمي قطن، كولينز | 269 | fashion 7% | https://jmia.io/KR8QRR0 |
| 2 | بنطلون رجالي قطن، كولينز | 334.99 | fashion 7% | https://jmia.io/gWAVydk |
| 3 | توب قطني كت، ديفاكتو | 99 | fashion 7% | https://jmia.io/dUQN0oe |
| 4 | جاكيت فليس شتوي رجالي | 629 | fashion 7% | https://jmia.io/BQlh7pw |
| 5 | وسادة شد الرقبة قطنية | 234 | home 2% | https://jmia.io/hjHGdAI |
| 6 | طاولة قابلة للطي | 990 | home 2% | https://jmia.io/1NdjKs0 |

Excluded on purpose: every OUTDATED title, anything without a tracked link, and the LG air
conditioner hidden as verified-unavailable.

## Card

scripts/feed/drafts/card-weekly-offers.py renders /tmp/weekly-offers.png (1080x1350, Noto Sans
Arabic, one row per offer with the name and the price, no discount column). Rendered and inspected
on 18 Dec: no missing glyphs, no clipping.

## Caption (no prices, no discount claims)

🛍️ عروض الأسبوع

مجموعة عروض من جوميا اخترتها لكم: بنطلون حريمي وبنطلون رجالي من كولينز، توب قطني كت من ديفاكتو، جاكيت فليس شتوي، وسادة شد رقبة قطنية، وطاولة قابلة للطي.

الأسعار على الكارت، وهي أسعار جوميا وقت تجهيز البوست وممكن تتغير، فاتأكد من السعر على صفحة المنتج قبل ما تشتري.

اللينكات في أول كومنت. اللينكات أفلييت وبناخد عمولة صغيرة من غير أي تكلفة عليك، والسعر مش بيتغير عليك.

## First comment

لينك كل عرض:
1. https://jmia.io/KR8QRR0
2. https://jmia.io/gWAVydk
3. https://jmia.io/dUQN0oe
4. https://jmia.io/BQlh7pw
5. https://jmia.io/hjHGdAI
6. https://jmia.io/1NdjKs0

اللينكات أفلييت وبناخد عمولة صغيرة من غير أي تكلفة عليك.

## Before it publishes (every item, no exceptions)

1. Open each product page and re-read the price. Any item whose price moved is updated on the card
   or dropped.
2. Any item whose page no longer opens on the product (a category redirect) comes off.
3. Re-run the discount check for the day of publishing; if a percentage is still not backed by our
   own history, it does not go on the card.
4. Rebuild the card after any change, look at it again, then post.
5. Publish only from config-h with the original Sam session already open. AI label ON, links in the
   first comment, one attempt, stop at the first checkpoint, switch back to Sam Carter after.

## Scheduling (main, 2026-12-25 06:22)

Postponed to next week. A weekly round-up published on Sunday would describe a week that has already
ended, which makes it worthless as a post. No slot is booked for it yet; main will set one.
