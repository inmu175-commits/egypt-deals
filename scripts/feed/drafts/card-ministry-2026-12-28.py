"""Card for the ministry price-initiative post (28 Dec), v2.

v2 per main 2026-12-27 07:46: 600 is the TARGET, not the working number. The Qalyubia supply
directorate's director said on DMC (Al Masry Al Youm and Youm7, 24 Dec 2026) that the initiative
started with 284 outlets nationwide, stands at 400 today, and is aiming for 600 before Ramadan.
So the card says 400 open today and 600 targeted, and leads with what a reader can act on: the
«أهلًا رمضان» exhibitions (up to 30% off) and the single-day markets (third phase nationwide).

Two price sections, per main 2026-12-26 09:21: what we can compare (the three per-kg staples,
ministry price against the published retail average and the gap) and the rest of the list at the
ministry price only, with no market column at all.

Ministry prices: the 30-item list published 14 Dec 2026 (ministry statement of 13 Dec).
Market prices: the retail averages published for 26 Dec 2026. The gap is simple subtraction of two
published figures, nothing else.
"""
from PIL import Image, ImageDraw, ImageFont

OUT = '/tmp/ministry-2026-12-28.png'
W, H = 1080, 1470
BAND = (17, 24, 39)
INK = (24, 24, 32)
ACC = (11, 92, 173)
MUT = (110, 110, 120)
RED = (176, 42, 55)
R = '/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B = '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t = ImageFont.truetype(B, 58)
f_s = ImageFont.truetype(R, 30)
f_sec = ImageFont.truetype(B, 34)
f_h = ImageFont.truetype(B, 27)
f_row = ImageFont.truetype(B, 34)
f_val = ImageFont.truetype(R, 32)
f_foot = ImageFont.truetype(R, 23)

compare = [('سكر معبأ ١ كجم', '٢٥', '٣٤.٢٦', '٩.٢٦'),
           ('أرز معبأ ١ كجم', '٢٥', '٣٥.١٢', '١٠.١٢'),
           ('دقيق معبأ ١ كجم', '٢٠', '٢٨.٤٥', '٨.٤٥')]
rest = [('زيت خليط ٧٠٠ مل', '٥٠'), ('مكرونة ٣٥٠ جم', '٩'), ('صلصة ٣٠٠ جم', '١٤'),
        ('شاي ٤٠ جم', '٥'), ('جبنة ٢٥٠ جم', '١٤'), ('مربى ٣٠٠ جم', '٢٠'),
        ('لبن كامل الدسم ١ لتر', '٤٤')]

img = Image.new('RGB', (W, H), (255, 255, 255))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, 372], fill=BAND)
d.text((W - 48, 34), 'مبادرة خفض الأسعار', font=f_t, fill=(255, 255, 255), anchor='ra')
d.text((W - 48, 112), '٤٠٠ منفذ فاتح، و٦٠٠ مستهدف قبل رمضان', font=f_s, fill=(255, 255, 255), anchor='ra')
d.text((W - 48, 174), '٣٠ سلعة بخصم بين ٢٠٪ و٢٥٪، والأسعار مثبتة لآخر رمضان', font=f_s, fill=(210, 215, 225), anchor='ra')
d.text((W - 48, 232), 'معارض «أهلًا رمضان» بخصم لحد ٣٠٪', font=f_s, fill=(210, 215, 225), anchor='ra')
d.text((W - 48, 292), 'وأسواق اليوم الواحد بتتوسع على مستوى الجمهورية', font=f_s, fill=(210, 215, 225), anchor='ra')

# section 1: comparable
y = 412
d.text((W - 50, y), 'اللي نقدر نقارنه', font=f_sec, fill=ACC, anchor='ra')
y += 58
d.text((W - 70, y), 'السلعة', font=f_h, fill=MUT, anchor='ra')
d.text((W - 400, y), 'المبادرة', font=f_h, fill=MUT, anchor='ra')
d.text((W - 640, y), 'السوق', font=f_h, fill=MUT, anchor='ra')
d.text((W - 880, y), 'الفرق', font=f_h, fill=MUT, anchor='ra')
y += 42
d.line([(40, y), (W - 40, y)], fill=(226, 226, 232), width=2)
y += 16
for name, mp, mk, gap in compare:
    d.rounded_rectangle([36, y, W - 36, y + 92], radius=16, outline=(232, 232, 238), width=2)
    d.text((W - 66, y + 26), name, font=f_row, fill=INK, anchor='ra')
    d.text((W - 400, y + 26), mp, font=f_val, fill=ACC, anchor='ra')
    d.text((W - 640, y + 26), mk, font=f_val, fill=INK, anchor='ra')
    d.text((W - 880, y + 26), gap, font=f_val, fill=RED, anchor='ra')
    y += 104

# section 2: the rest, ministry price only
y += 26
d.text((W - 50, y), 'باقي السلع بأسعار المبادرة', font=f_sec, fill=ACC, anchor='ra')
y += 56
d.line([(40, y), (W - 40, y)], fill=(226, 226, 232), width=2)
y += 14
for i in range(0, len(rest), 2):
    pair = rest[i:i + 2]
    for j, (name, mp) in enumerate(pair):
        x0 = 36 if j == 0 else W // 2 + 4
        x1 = W // 2 - 8 if j == 0 else W - 36
        d.rounded_rectangle([x0, y, x1, y + 78], radius=14, outline=(232, 232, 238), width=2)
        d.text((x1 - 20, y + 22), name, font=f_row, fill=INK, anchor='ra')
        d.text((x0 + 22, y + 22), mp, font=f_val, fill=ACC, anchor='la')
    y += 90

d.text((W - 48, H - 168), 'سعر المبادرة: قائمة وزارة التموين المنشورة ١٤ ديسمبر ٢٠٢٦، ٣٠ سلعة', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 136), 'سعر السوق: متوسط تجزئة منشور ليوم ٢٦ ديسمبر ٢٠٢٦، والفرق بين الرقمين', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 104), 'عدد المنافذ: تصريح مديرية تموين القليوبية ٢٤ ديسمبر ٢٠٢٦', font=f_foot, fill=INK, anchor='ra')
d.text((W - 48, H - 66), 'دليل العروض، والمصادر في أول كومنت', font=f_s, fill=INK, anchor='ra')
img.save(OUT)
print('saved', OUT, img.size, 'compare', len(compare), 'rest', len(rest))
