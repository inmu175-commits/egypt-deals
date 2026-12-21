import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '/tmp')
from keyfn import ikey
import hashlib,json,glob,base64,urllib.request,datetime
p=open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H={"Authorization":"Bearer "+p,"User-Agent":"x","Accept":"application/vnd.github+json"}
B="https://api.github.com/repos/inmu175-commits/egypt-deals/contents/"
def req(u,data=None,m=None): return json.load(urllib.request.urlopen(urllib.request.Request(u,data=data,headers=H,method=m)))
def get(path):
    r=req(B+path); return json.loads(base64.b64decode(r['content'])),r['sha']
today=(datetime.datetime.utcnow()+datetime.timedelta(hours=2)).strftime('%Y-%m-%d')
idx,_=get('data/index.json')
stores=[s['id'] if isinstance(s,dict) and 'id' in s else s for s in (idx.get('stores',idx) if isinstance(idx,dict) else idx)]
# A price may only be stamped with today's date if that store's feed was actually
# re-read today (its own "updated" is today). A store that could not be reached keeps
# its items at their last-verified date: an old price shown as older is honest, an old
# price stamped today is a claim we cannot support (main, 2026-12-20).
cur={}
stale=[]
for s in stores:
    try: d,_=get(f'data/{s}.json')
    except Exception as e: print('skip',s,e); continue
    if str(d.get('updated') or '')!=today:
        stale.append((s,d.get('updated')))
        continue
    for it in d.get('items',[]):
        pr=it.get('price')
        k=it.get('key') or ikey(it,s)
        # an item is stamped today only if its price was actually read today (see `seen`)
        if it.get('seen') != today: continue
        if isinstance(pr,(int,float)) and k: cur[k]=pr
if stale: print('not re-read today, dates left as they were:',stale)
try: old,sha=get('data/history.json')
except Exception: old,sha={"h":{}},None
cut=(datetime.date.fromisoformat(today)-datetime.timedelta(days=30)).isoformat()
h={}
for i,pr in cur.items():
    pts=[x for x in (old.get('h',{}).get(i,[]) if old.get('keyed_by')=='key' else []) if x[0]>=cut]
    if not pts or pts[-1][0]!=today:
        pts=[x for x in pts if x[0]!=today]+[[today,pr]]
    h[i]=sorted(pts)
for k,pts in old.get('h',{}).items():
    if k not in h and old.get('keyed_by')=='key':
        pts=[x for x in pts if x[0]>=cut]
        if pts: h[k]=pts
out=json.dumps({"updated":today,"keyed_by":"key","h":h},ensure_ascii=False,separators=(',',':')).encode()
print(stores,len(cur),len(h),len(out))
body={"message":f"history {today}: {len(h)} items","content":base64.b64encode(out).decode(),"branch":"main"}
if sha: body["sha"]=sha
r=req(B+'data/history.json',json.dumps(body).encode(),'PUT')
print(r['commit']['sha'][:7],r['content']['html_url'])
