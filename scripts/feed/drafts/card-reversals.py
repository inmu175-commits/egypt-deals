from PIL import Image, ImageDraw, ImageFont
W,H=1080,1350
INK=(24,24,32); ACC=(200,60,20); MUT=(110,110,120); BAND=(17,24,39); GREEN=(22,120,70)
R='/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf'
B='/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
f_t=ImageFont.truetype(B,60); f_s=ImageFont.truetype(R,30); f_h=ImageFont.truetype(B,32)
f_row=ImageFont.truetype(B,38); f_sm=ImageFont.truetype(R,30); f_val=ImageFont.truetype(B,40); f_foot=ImageFont.truetype(R,25)

img=Image.new('RGB',(W,H),(255,255,255)); d=ImageDraw.Draw(img)
d.rectangle([0,0,W,235],fill=BAND)
d.text((W-48,52),'عروض خلصت، مش أسعار غليت',font=f_t,fill=(255,255,255),anchor='ra')
d.text((W-48,140),'أسعارنا المقروءة من جوميا يوم بيوم، والتواريخ جنب كل رقم',font=f_s,fill=(205,212,225),anchor='ra')

y=300
d.text((W-48,y),'العرض اللي خلص ورجع لسعره',font=f_h,fill=MUT,anchor='ra'); y+=64
d.line([(60,y),(W-60,y)],fill=(226,226,232),width=2); y+=26

items=[
 ('أريون ماكس برو — مدفأة كوارتز ١٦٠٠ واط','٩٣٥ جنيه','قبل ٢٥ ديسمبر، ورجع ٩٣٥ في ١ يناير'),
 ('','٨٤٩ جنيه','كان عرض من ٢٥ لحد ٣١ ديسمبر'),
]
# card 1
d.rounded_rectangle([40,y,W-40,y+230],radius=18,outline=(230,230,236),width=2)
d.text((W-70,y+30),'أريون ماكس برو ١٦٠٠ واط',font=f_row,fill=INK,anchor='ra')
d.text((W-70,y+92),'٩٣٥ جنيه',font=f_val,fill=GREEN,anchor='ra')
d.text((W-330,y+96),'قبل ٢٥ ديسمبر، ورجع ٩٣٥ في ١ يناير',font=f_sm,fill=MUT,anchor='ra')
d.text((W-70,y+158),'٨٤٩ جنيه',font=f_val,fill=ACC,anchor='ra')
d.text((W-330,y+162),'كان عرض من ٢٥ لحد ٣١ ديسمبر',font=f_sm,fill=MUT,anchor='ra')
y+=262

d.rounded_rectangle([40,y,W-40,y+230],radius=18,outline=(230,230,236),width=2)
d.text((W-70,y+30),'هوهو - غلاية ١.٥ لتر',font=f_row,fill=INK,anchor='ra')
d.text((W-70,y+92),'٣٥٠ جنيه',font=f_val,fill=ACC,anchor='ra')
d.text((W-330,y+96),'من ١ يناير',font=f_sm,fill=MUT,anchor='ra')
d.text((W-70,y+158),'٢٤٩ جنيه',font=f_val,fill=INK,anchor='ra')
d.text((W-330,y+162),'كانت من ٧ لحد ٣١ ديسمبر',font=f_sm,fill=MUT,anchor='ra')
y+=262

d.text((W-48,y+6),'لسه على عرض',font=f_h,fill=MUT,anchor='ra'); y+=58
d.text((W-70,y),'أريون صانعة وافل: ٨٩٩ جنيه بدل ١٬٥٠٠ جنيه',font=f_sm,fill=INK,anchor='ra'); y+=52
d.text((W-70,y),'أوليمبيك هيرو سخان ٥٠ لتر: ٤٬٧٩٩ جنيه بدل ٥٬٠٠٠ جنيه',font=f_sm,fill=INK,anchor='ra')

d.text((W-48,H-104),'المصدر: صفحات المنتجات على جوميا، مقروءة كل يوم؛ الأسعار بتتغير',font=f_foot,fill=MUT,anchor='ra')
d.text((W-48,H-64),'دليل العروض',font=f_s,fill=INK,anchor='ra')
img.save('/tmp/rev.png'); print('saved',img.size)
