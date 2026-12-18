# Draft: أقوى عروض الأسبوع (weekly strongest offers)

Prepared 2026-12-18 06:19 EET for the Thursday 24 December slot. Main's decision (18 Dec 06:18):
defer to next Thursday, do not open a session for it, publish in the first slot where the original
Sam session is already open. The ministry-initiative post from 17 Dec stays ready too and goes out
ahead of this one in that first real session.

## The selection (6 offers, all Jumia with a tracked jmia.io link)

| # | Item | Now | Was | Disc | Commission band | Link |
|---|------|-----|-----|------|-----------------|------|
| 1 | بنطلون حريمي قطن، كولينز | 269 | 2,299 | 88% | fashion 7% | https://jmia.io/KR8QRR0 |
| 2 | بنطلون رجالي قطن، كولينز | 334.99 | 2,599 | 87% | fashion 7% | https://jmia.io/gWAVydk |
| 3 | توب قطني كت، ديفاكتو | 99 | 699 | 86% | fashion 7% | https://jmia.io/dUQN0oe |
| 4 | جاكيت فليس شتوي رجالي | 629 | 3,999 | 84% | fashion 7% | https://jmia.io/BQlh7pw |
| 5 | وسادة شد الرقبة قطنية | 234 | 1,000 | 77% | home 2% | https://jmia.io/hjHGdAI |
| 6 | طاولة قابلة للطي | 990 | 4,000 | 75% | home 2% | https://jmia.io/1NdjKs0 |

Why these: the four fashion items sit in the 7% commission band and three of them are winter or
back-to-school wear people actually buy now; the two home items break the run of clothing and are
the strongest non-fashion discounts with a real price (nothing under 200 EGP, no single-use junk).
Excluded on purpose: every OUTDATED title, anything without a tracked link, and the LG air
conditioner that is hidden as verified-unavailable.

## Card

scripts/feed/drafts/card-weekly-offers.py renders /tmp/weekly-offers.png (1080x1350, Noto Sans
Arabic, two-tone, one row per offer, strikethrough on the old price). Rendered and inspected on
18 Dec: no missing glyphs, no clipping, the strikethrough sits on the numbers.

## Caption (no prices in the caption, prices live on the card)

🛍️ أقوى عروض الأسبوع

جمعتلكم ٦ عروض من جوميا بخصومات كبيرة على حاجات بتتفعلاً بجد:
بنطلون حريمي وبنطلون رجالي من كولينز، توب قطني كت من ديفاكتو، جاكيت فليس شتوي، وسادة شد رقبة قطنية، وطاولة قابلة للطي.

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

1. Open each product page and re-read the price and the was price. Any item whose price moved
   comes off the card and out of the comment, or the card is rebuilt with the new number.
2. Any item whose page no longer opens on the product (a category redirect) comes off.
3. Rebuild the card after any change, look at it again, then post.
4. Publish only from config-h with the original Sam session already open. AI label ON, links in the
   first comment, one attempt, stop at the first checkpoint, switch back to Sam Carter after.
