from PIL import Image, ImageDraw, ImageFont
W,H=1080,1350
BG=(255,255,255); INK=(24,24,32); ACC=(11,92,173); MUT=(110,110,120); BAND=(11,92,173)
R='/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B='/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_title=ImageFont.truetype(B,58); f_sub=ImageFont.truetype(R,34)
f_row=ImageFont.truetype(R,33); f_val=ImageFont.truetype(B,33)
f_foot=ImageFont.truetype(R,27)
img=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(img)
d.rectangle([0,0,W,250],fill=BAND)
d.text((W-50,60),"مبادرة خفض الأسعار",font=f_title,fill=(255,255,255),anchor="ra")
d.text((W-50,150),"السقف السعري مثبت حتى نهاية رمضان",font=f_sub,fill=(224,236,250),anchor="ra")
d.text((W-50,196),"أسعار رسمية لمبادرة وزارة التموين، وليست مسحًا لأسعار السوق",font=f_sub,fill=(224,236,250),anchor="ra")
rows=[("سكر معبأ 1 كجم","25 جنيها"),("أرز معبأ 1 كجم","25 جنيها"),("دقيق 1 كجم","20 جنيها"),
("زيت خليط 700 مل","50 جنيها"),("مكرونة 350 جم","9 جنيهات"),("صلصة 300 جم","14 جنيها"),
("شاي ناعم 40 جم","5 جنيهات"),("جبنة مثلثات 80 جم","5 جنيهات"),("جبنة مثلثات 125 جم","7 جنيهات"),
("جبنة مثلثات 250 جم","14 جنيها"),("حلاوة سادة 40 جم","4 جنيهات"),("مربى 300 جم","20 جنيها"),
("لبن كامل الدسم 1 لتر","44 جنيها"),("لبن بودرة 100 جم","25 جنيها"),("سمن صناعي 350 جم","40 جنيها"),
("سمن صناعي برطمان 700 جم","70 جنيها"),("ملح طعام 300 جم","1.5 جنيه"),("تونة مفتتة 140 جم","24 جنيها")]
y0=300; rowh=92; colw=W//2
for i,(name,val) in enumerate(rows):
    col=i//9; row=i%9
    xr=W-40-col*colw; y=y0+row*rowh
    d.text((xr,y),name,font=f_row,fill=INK,anchor="ra")
    d.text((xr,y+40),val,font=f_val,fill=ACC,anchor="ra")
    d.line([(xr-colw+40,y+rowh-14),(xr,y+rowh-14)],fill=(232,232,238),width=2)
d.line([(W//2,300),(W//2,y0+9*rowh-20)],fill=(220,220,228),width=3)
d.text((W-40,y0+9*rowh+40),"المصدر: بيان وزارة التموين والتجارة الداخلية وقائمة أسعار المبادرة بتاريخ 14 ديسمبر 2026",font=f_foot,fill=MUT,anchor="ra")
d.text((W-40,y0+9*rowh+80),"الأسعار سقف للمبادرة وممكن تتغير، فاتأكد من السعر على الرف.",font=f_foot,fill=MUT,anchor="ra")
d.text((W-40,y0+9*rowh+114),"مفيش بيانات عن التوفر في كل منفذ.",font=f_foot,fill=MUT,anchor="ra")
d.text((W-40,y0+9*rowh+136),"دليل العروض، 17 ديسمبر 2026",font=f_val,fill=INK,anchor="ra")
img.save('/tmp/ministry-2026-12-17.png')
print("saved", img.size)
