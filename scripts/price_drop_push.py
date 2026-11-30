import json,os,sys,urllib.request,glob
KEY=os.environ.get('OS_KEY','')
APP='a881d099-0cf9-4a67-8e13-0a0497efd9e8'
h=json.load(open('data/history.json'))
today=h.get('updated')
titles={}
for f in glob.glob('data/*.json'):
    if f.endswith(('index.json','history.json')):continue
    try:
        for it in json.load(open(f)).get('items',[]):titles[it['id']]=it.get('title','')
    except Exception:pass
drops=[]
for i,s in h.get('h',{}).items():
    if len(s)<2:continue
    (d1,p1),(d0,p0)=s[-1],s[-2]
    if d1!=today or p1>=p0:continue
    if (p0-p1)/p0<0.05:continue
    drops.append((p0-p1)/p0,) if False else drops.append(((p0-p1)/p0,i,p0,p1))
drops.sort(reverse=True)
print('drops',len(drops))
sent=0
for pct,i,p0,p1 in drops[:20]:
    body={'app_id':APP,'target_channel':'push',
      'filters':[{'field':'tag','key':'f_'+i.replace('_','_'),'relation':'=','value':'1'}],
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
