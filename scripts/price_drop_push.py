import json,os,sys,urllib.request,glob
KEY=os.environ.get('OS_KEY','')
APP='a881d099-0cf9-4a67-8e13-0a0497efd9e8'
h=json.load(open('data/history.json'))
today=h.get('updated')
titles={}
ids={}
for f in glob.glob('data/*.json'):
    if f.endswith(('index.json','history.json')) or f.split('/')[-1].startswith('review-'):continue
    try:
        for it in json.load(open(f)).get('items',[]):
            k=it.get('key') or it['id'];titles[k]=it.get('title','');ids[k]=it['id']
    except Exception:pass
drops=[]
for i,s in h.get('h',{}).items():
    if len(s)<2:continue
    (d1,p1),(d0,p0)=s[-1],s[-2]
    if d1!=today or p1>=p0:continue
    if (p0-p1)/p0<0.05:continue
    if i not in ids or max(p0,p1)/max(1,min(p0,p1))>3:continue
    drops.append((p0-p1)/p0,) if False else drops.append(((p0-p1)/p0,i,p0,p1))
drops.sort(reverse=True)
print('drops',len(drops))
sent=0
for pct,i,p0,p1 in drops[:20]:
    body={'app_id':APP,'target_channel':'push',
      'filters':[{'field':'tag','key':'f_'+ids[i],'relation':'=','value':'1'}],
      'headings':{'en':'Price drop','ar':'نزل السعر'},
      'contents':{'en':'%s: %s EGP (was %s)'%(titles.get(i,i)[:60],p1,p0),'ar':'%s: دلوقتي %s ج.م (كان %s)'%(titles.get(i,i)[:60],p1,p0)},
      'url':'https://inmu175-commits.github.io/egypt-deals/'}
    if not KEY:
        print('dry',i,round(pct*100));continue
    r=urllib.request.Request('https://api.onesignal.com/notifications',data=json.dumps(body).encode(),headers={'Content-Type':'application/json','Authorization':'Key '+KEY})
    try:
        print(i,urllib.request.urlopen(r,timeout=30).status);sent+=1
    except Exception as e:print(i,'err',e)
print('sent',sent)

# ---- daily category alert: best deal per category, to subscribers of tag c_<cat> ----
cats={}
for f in glob.glob('data/*.json'):
    if f.endswith(('index.json','history.json','coupons.json','recommendations.json')) or f.split('/')[-1].startswith('review-'):continue
    try:
        for it in json.load(open(f)).get('items',[]):
            p,w=it.get('price'),it.get('was')
            if not p or not w or p<10 or w>5*p or w<=p:continue
            if not str(it.get('img','')).startswith('https') or 'placeholder' in str(it.get('img','')):continue
            if it.get('cur','ج.م') not in ('ج.م','EGP'):continue
            d=round((w-p)*100/w)
            if d<30 or d>90:continue
            c=it.get('cat') or 'other'
            if c not in cats or d>cats[c][0]:cats[c]=(d,it)
    except Exception:pass
names={}
try:
    for c in json.load(open('data/index.json')).get('categories',[]):names[c['id']]=c.get('ar',c['id'])
except Exception:pass
csent=0
for c,(d,it) in cats.items():
    t=(it.get('title_ar') or it.get('title',''))[:70]
    body={'app_id':APP,'target_channel':'push',
      'filters':[{'field':'tag','key':'c_'+c,'relation':'=','value':'1'}],
      'headings':{'en':'Deal in '+c,'ar':'عرض جديد في '+names.get(c,c)},
      'contents':{'en':'-%d%%: %s'%(d,t),'ar':'خصم %d%%: %s'%(d,t)},
      'url':'https://inmu175-commits.github.io/egypt-deals/?d='+it['id']}
    if not KEY:
        print('dry cat',c,d,it['id']);continue
    r=urllib.request.Request('https://api.onesignal.com/notifications',data=json.dumps(body).encode(),headers={'Content-Type':'application/json','Authorization':'Key '+KEY})
    try:
        print('cat',c,urllib.request.urlopen(r,timeout=30).status);csent+=1
    except Exception as e:print('cat',c,'err',e)
print('category sent',csent)
