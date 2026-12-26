"""Card for the ministry price-initiative post (28 Dec).

Ministry prices: the 30-item list published 14 Dec 2026 (msit.gov.eg statement of 13 Dec raising the
outlets to 600). Market prices: the retail averages published for 26 Dec 2026. Nothing here is a shelf
reading and nothing is invented: a row shows a market figure only where the same unit is published.
"""
from PIL import Image, ImageDraw, ImageFont

OUT = '/tmp/ministry-2026-12-28.png'
W, H = 1080, 1640
BAND = (17, 24, 39)
INK = (24, 24, 32)
ACC = (11, 92, 173)
MUT = (110, 110, 120)
RED = (176, 42, 55)
R = '/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B = '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t = ImageFont.truetype(B, 58)
f_s = ImageFont.truetype(R, 30)
f_h = ImageFont.truetype(B, 30)
f_row = ImageFont.truetype(B, 36)
f_val = ImageFont.truetype(R, 34)
f_foot = ImageFont.truetype(R, 23)

rows = [
    ('سكر معبأ ١ كجم', '٢٥', '٣٤.٢٦'),
    ('أرز معبأ ١ كجم', '٢٥', '٣٥.١٢'),
    ('دقيق معبأ ١ كجم', '٢٠', '٢٨.٤٥'),
    ('زيت خليط ٧٠٠ مل', '٥٠', 'مفيش'),
    ('مكرونة ٣٥٠ جم', '٩', 'مفيش'),
    ('صلصة ٣٠٠ جم', '١٤', 'مفيش'),
    ('شاي ٤٠ جم', '٥', 'مفيش'),
    ('جبنة ٢٥٠ جم', '١٤', 'مفيش'),
    ('مربى ٣٠٠ جم', '٢٠', 'مفيش'),
    ('لبن كامل الدسم ١ لتر', '٤٤', 'مفيش'),
]

img = Image.new('RGB', (W, H), (255, 255, 255))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, 215], fill=BAND)
d.text((W - 48, 40), 'مبادرة خفض الأسعار', font=f_t, fill=(255, 255, 255), anchor='ra')
d.text((W - 48, 118), '٦٠٠ منفذ، ٣٠ سلعة، أسعار مثبتة', font=f_s, fill=(210, 215, 225), anchor='ra')

y = 268
d.text((W - 70, y), 'السلعة', font=f_h, fill=MUT, anchor='ra')
d.text((W - 430, y), 'سعر المبادرة', font=f_h, fill=MUT, anchor='ra')
d.text((W - 760, y), 'سعر السوق', font=f_h, fill=MUT, anchor='ra')
y += 54
d.line([(50, y), (W - 50, y)], fill=(226, 226, 232), width=2)
y += 18
for name, mp, mk in rows:
    d.rounded_rectangle([36, y, W - 36, y + 86], radius=16, outline=(232, 232, 238), width=2)
    d.text((W - 70, y + 21), name, font=f_row, fill=INK, anchor='ra')
    d.text((W - 430, y + 21), mp, font=f_val, fill=ACC, anchor='ra')
    d.text((W - 760, y + 24), mk, font=f_val, fill=(RED if mk != 'مفيش' else MUT), anchor='ra')
    y += 100

d.text((W - 48, H - 168), 'سعر المبادرة: قائمة وزارة التموين المنشورة ١٤ ديسمبر ٢٠٢٦، ٣٠ سلعة', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 134), 'سعر السوق: متوسط تجزئة منشور ليوم ٢٦ ديسمبر ٢٠٢٦، و«مفيش» معناها مفيش متوسط لنفس العبوة', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 96), 'أسعار معلنة، مش قراءة من رف، والسعر النهائي عند المنفذ', font=f_foot, fill=INK, anchor='ra')
d.text((W - 48, H - 58), 'دليل العروض', font=f_s, fill=INK, anchor='ra')
img.save(OUT)
print('saved', OUT, img.size, 'rows', len(rows))
