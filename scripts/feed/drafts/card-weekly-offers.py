from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1350
INK = (24, 24, 32)
ACC = (11, 92, 173)
MUT = (110, 110, 120)
BAND = (17, 24, 39)
GOLD = (184, 132, 26)
R = '/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B = '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t = ImageFont.truetype(B, 62)
f_s = ImageFont.truetype(R, 30)
f_row = ImageFont.truetype(R, 34)
f_price = ImageFont.truetype(B, 38)
f_disc = ImageFont.truetype(B, 34)
f_foot = ImageFont.truetype(R, 25)

items = [
    ("بنطلون حريمي قطن، كولينز", "269", "2,299", "88"),
    ("بنطلون رجالي قطن، كولينز", "334.99", "2,599", "87"),
    ("توب قطني كت، ديفاكتو", "99", "699", "86"),
    ("جاكيت فليس شتوي رجالي", "629", "3,999", "84"),
    ("وسادة شد الرقبة قطنية", "234", "1,000", "77"),
    ("طاولة قابلة للطي", "990", "4,000", "75"),
]

img = Image.new('RGB', (W, H), (255, 255, 255))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, 200], fill=BAND)
d.text((W - 48, 44), "أقوى عروض الأسبوع", font=f_t, fill=(255, 255, 255), anchor="ra")
d.text((W - 48, 128), "أسعار جوميا وقت تجهيز الكارت، وممكن تتغير", font=f_s, fill=(210, 215, 225), anchor="ra")

y = 250
for name, price, was, disc in items:
    d.rounded_rectangle([40, y, W - 40, y + 142], radius=20, outline=(226, 226, 232), width=2)
    d.text((W - 68, y + 24), name, font=f_row, fill=INK, anchor="ra")
    d.text((W - 68, y + 80), price + " جنيه", font=f_price, fill=ACC, anchor="ra")
    wtxt = was
    d.text((190, y + 84), wtxt, font=f_row, fill=MUT, anchor="la")
    wb = d.textbbox((190, y + 84), wtxt, font=f_row, anchor="la")
    d.line([(wb[0], (wb[1] + wb[3]) // 2), (wb[2], (wb[1] + wb[3]) // 2)], fill=MUT, width=2)
    d.text((72, y + 30), "خصم " + disc, font=f_disc, fill=GOLD, anchor="la")
    y += 158

d.text((W - 48, H - 92), "الأسعار وقت إعداد الكارت وممكن تتغير، اتأكد من السعر على صفحة المنتج", font=f_foot, fill=MUT, anchor="ra")
d.text((W - 48, H - 54), "دليل العروض", font=f_s, fill=INK, anchor="ra")
img.save('/tmp/weekly-offers.png')
print("saved", img.size)
