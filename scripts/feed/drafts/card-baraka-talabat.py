"""Card for the Al Baraka / Talabat offer post. Numbers come only from the bank's own offer page."""
from PIL import Image, ImageDraw, ImageFont

OUT = '/tmp/baraka-talabat.png'
W, H = 1080, 1350
BAND = (17, 24, 39)
INK = (24, 24, 32)
ACC = (11, 122, 92)
MUT = (110, 110, 120)
R = '/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B = '/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t = ImageFont.truetype(B, 60)
f_s = ImageFont.truetype(R, 30)
f_big = ImageFont.truetype(B, 150)
f_mid = ImageFont.truetype(B, 46)
f_row = ImageFont.truetype(B, 38)
f_val = ImageFont.truetype(R, 36)
f_foot = ImageFont.truetype(R, 26)
L = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f_lat = ImageFont.truetype(L, 120)
f_lat_s = ImageFont.truetype(L, 44)

img = Image.new('RGB', (W, H), (255, 255, 255))
d = ImageDraw.Draw(img)
d.rectangle([0, 0, W, 205], fill=BAND)
d.text((W - 48, 44), 'عرض البركة على طلبات', font=f_t, fill=(255, 255, 255), anchor='ra')
d.text((W - 48, 130), 'خصم على الأكل والبقالة من تطبيق طلبات', font=f_s, fill=(210, 215, 225), anchor='ra')

d.text((W / 2, 275), '20%', font=f_lat, fill=ACC, anchor='ma')
d.text((W / 2, 440), 'خصم ببطاقات ماستركارد من بنك البركة', font=f_mid, fill=INK, anchor='ma')

rows = [
    ('كود الخصم', 'MASTERCARD'),
    ('أقصى خصم', '٦٠ جنيه'),
    ('مرة واحدة في الشهر لكل كارت', ''),
    ('من غير حد أدنى للشراء', ''),
    ('صالح لحد', '٣١ ديسمبر ٢٠٢٦'),
]
y = 545
for name, val in rows:
    d.rounded_rectangle([40, y, W - 40, y + 110], radius=18, outline=(230, 230, 236), width=2)
    if val:
        d.text((W - 70, y + 32), name, font=f_row, fill=INK, anchor='ra')
        d.text((W - 430, y + 32), val, font=(f_lat_s if val == 'MASTERCARD' else f_val), fill=ACC, anchor='ra')
    else:
        d.text((W - 70, y + 32), name, font=f_row, fill=INK, anchor='ra')
    y += 128

d.text((W - 48, H - 132), 'البطاقات: بلاتينيوم وورلد وتيتانيوم ائتمان، وورلد وتيتانيوم خصم', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 98), 'الدفع من محافظ الموبايل زي أبل باي وسامسونج باي مش داخل العرض', font=f_foot, fill=MUT, anchor='ra')
d.text((W - 48, H - 62), 'عرض البنك، والشروط الكاملة على صفحة البنك، دليل العروض', font=f_foot, fill=INK, anchor='ra')
img.save(OUT)
print('saved', OUT, img.size)
