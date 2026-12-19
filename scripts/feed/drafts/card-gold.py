"""Card for the daily gold post: grams by karat from iSagha, plus the gold pound.

Reads the page text saved from https://market.isagha.com/prices and renders /tmp/gold-today.png.
No comparison, no "was" price, no percentage of our own: only the page's current buy/sell figures
and its own last-update line, quoted verbatim.

Usage (workspace box):
    tools web_fetch --url 'https://market.isagha.com/prices' --json | jq -r '.[0].text' > /tmp/isagha.txt
    python3 scripts/feed/drafts/card-gold.py
"""
import re
from PIL import Image, ImageDraw, ImageFont

SRC = '/tmp/isagha.txt'
OUT = '/tmp/gold-today.png'

text = open(SRC, encoding='utf-8').read()

m = re.search(r'آخر تحديث:\s*\n*\s*([0-9٠-٩]{1,2}\s+\S+\s+[0-9٠-٩]{4}\s*-\s*[0-9٠-٩:]{3,5}\s*[صم]?)', text)
updated = m.group(1).strip() if m else None
if not updated:
    raise SystemExit('no last-update line found on the page; do not build a card without it')

rows = []
for karat in ('14', '18', '21', '22', '24'):
    mm = re.search(r'\| عيار ' + karat + r' \| ([0-9.,]+) ج\.م \|[^|]*\| ([0-9.,]+) ج\.م', text)
    if mm:
        rows.append(('عيار ' + karat, mm.group(1), mm.group(2)))
mm = re.search(r'\| جنيه ذهب \| ([0-9.,]+) ج\.م \|[^|]*\| ([0-9.,]+) ج\.م', text)
if mm:
    rows.append(('جنيه ذهب', mm.group(1), mm.group(2)))
if len(rows) < 5:
    raise SystemExit(f'only {len(rows)} rows parsed; refusing to build a partial card')

W, H = 1080, 1350
INK = (24, 24, 32)
ACC = (11, 92, 173)
MUT = (110, 110, 120)
BAND = (17, 24, 39)
R = '/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B = '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t = ImageFont.truetype(B, 64)
f_s = ImageFont.truetype(R, 30)
f_h = ImageFont.truetype(B, 30)
f_row = ImageFont.truetype(B, 40)
f_val = ImageFont.truetype(R, 38)
f_foot = ImageFont.truetype(R, 26)

img = Image.new('RGB', (W, H), (255, 255, 255))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, 215], fill=BAND)
d.text((W - 48, 46), 'الذهب النهاردة', font=f_t, fill=(255, 255, 255), anchor='ra')
d.text((W - 48, 132), 'آخر تحديث: ' + updated, font=f_s, fill=(210, 215, 225), anchor='ra')

y = 275
d.text((W - 70, y), 'العيار', font=f_h, fill=MUT, anchor='ra')
d.text((W - 430, y), 'بيع', font=f_h, fill=MUT, anchor='ra')
d.text((W - 720, y), 'شراء', font=f_h, fill=MUT, anchor='ra')
y += 60
d.line([(60, y), (W - 60, y)], fill=(226, 226, 232), width=2)
y += 24
for name, sell, buy in rows:
    d.rounded_rectangle([40, y, W - 40, y + 120], radius=18, outline=(230, 230, 236), width=2)
    d.text((W - 70, y + 36), name, font=f_row, fill=INK, anchor='ra')
    d.text((W - 430, y + 36), sell, font=f_val, fill=ACC, anchor='ra')
    d.text((W - 720, y + 36), buy, font=f_val, fill=INK, anchor='ra')
    y += 138

d.text((W - 48, H - 100), 'المصدر: آي صاغة، والأسعار لحظة آخر تحديث مكتوب فوق وممكن تتغير', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 62), 'دليل العروض', font=f_s, fill=INK, anchor='ra')
img.save(OUT)
print('saved', OUT, img.size, '| updated:', updated, '| rows:', len(rows))
