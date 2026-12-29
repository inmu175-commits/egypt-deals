"""Card for the Qalyubia outlet post (29 Dec 2026).

Every figure is from the Qalyubia supply directorate's published list, read on 29 Dec 2026:
Youm7 7671288 (28 Dec, prices and the 18 addresses), ElBalad 7233874 (27 Dec, 16 complexes +
2 Carry-On outlets, 20-25%, six months to end of March 2027). Nothing computed, nothing added.
"""
from PIL import Image, ImageDraw, ImageFont

OUT = '/tmp/qalyubia-2026-12-29.png'
W, H = 1080, 1320
BAND = (17, 24, 39)
INK = (24, 24, 32)
ACC = (11, 92, 173)
MUT = (110, 110, 120)
R = '/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B = '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t = ImageFont.truetype(B, 54)
f_s = ImageFont.truetype(R, 31)
f_sec = ImageFont.truetype(B, 32)
f_row = ImageFont.truetype(B, 30)
f_val = ImageFont.truetype(B, 32)
f_foot = ImageFont.truetype(R, 23)

groups = [
    ('أساسيات', [('سكر معبأ 1 كجم', '25'), ('أرز معبأ 1 كجم', '25'), ('دقيق معبأ 1 كجم', '20'), ('زيت خليط 700 مل', '50')]),
    ('بقالة وألبان', [('مكرونة 350 جم', '9'), ('صلصة 300 جم', '14'), ('شاي ناعم 40 جم', '5'), ('جبنة بيضاء 250 جم', '14')]),
    ('بقوليات ومنظفات', [('عدس أصفر 500 جم', '22.5'), ('فول 500 جم', '16.5'), ('مسحوق أوتوماتيك 800 جم', '45'), ('صابون تواليت 125 جم', '14')]),
]

img = Image.new('RGB', (W, H), (255, 255, 255))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, 312], fill=BAND)
d.text((W - 48, 34), 'مبادرة تخفيض الأسعار في القليوبية', font=f_t, fill=(255, 255, 255), anchor='ra')
d.text((W - 48, 112), '18 منفذًا، وتخفيض من 20 لـ 25٪ على نحو 30 سلعة', font=f_s, fill=(214, 226, 240), anchor='ra')
d.text((W - 48, 164), '16 مجمع استهلاكي وشركة مشاركة، ومنفذين كاري أون', font=f_s, fill=(214, 226, 240), anchor='ra')
d.text((W - 48, 214), 'مستمرة 6 شهور لحد نهاية مارس 2027، يعني جواها رمضان', font=f_s, fill=(214, 226, 240), anchor='ra')
d.text((W - 48, 262), 'وعلى مستوى الجمهورية: 400 منفذ مفتوح، والمستهدف 600', font=f_s, fill=(255, 255, 255), anchor='ra')

d.text((W - 50, 330), 'الأسعار بالجنيه المصري', font=f_s, fill=MUT, anchor='ra')
y = 396
for name, items in groups:
    d.text((W - 50, y), name, font=f_sec, fill=ACC, anchor='ra')
    y += 46
    for j in range(0, len(items), 2):
        pair = items[j:j + 2]
        for k, (item, price) in enumerate(pair):
            x0 = 36 if k == 0 else W // 2 + 4
            x1 = W // 2 - 8 if k == 0 else W - 36
            d.rounded_rectangle([x0, y, x1, y + 84], radius=14, outline=(230, 230, 236), width=2)
            d.text((x1 - 18, y + 24), item, font=f_row, fill=INK, anchor='ra')
            d.text((x0 + 22, y + 24), price, font=f_val, fill=ACC, anchor='la')
        y += 96
    y += 14

d.text((W - 48, H - 158), 'الأسعار من مديرية التموين والتجارة الداخلية بالقليوبية بتاريخ ٢٨ ديسمبر ٢٠٢٦، وممكن تتغير', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 126), 'القائمة الكاملة بـ٣٠ سلعة وعناوين الـ١٨ منفذ في الكابشن والمقال', font=f_foot, fill=INK, anchor='ra')
d.text((W - 48, H - 74), 'دليل العروض', font=f_s, fill=INK, anchor='ra')
img.save(OUT)
print('saved', OUT, img.size)
