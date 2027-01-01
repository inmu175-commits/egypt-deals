import json,sys,glob,base64,urllib.request,datetime
tok=open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H={"Authorization":"Bearer "+tok,"User-Agent":"x","Accept":"application/vnd.github+json"}
B="https://api.github.com/repos/inmu175-commits/egypt-deals/contents/"
def req(u,data=None,m=None): return json.load(urllib.request.urlopen(urllib.request.Request(u,data=data,headers=H,method=m)))
def get(path):
    r=req(B+path); return json.loads(base64.b64decode(r['content'])),r['sha']
def put(path,obj,msg,sha=None):
    raw=json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode()
    body={"message":msg,"content":base64.b64encode(raw).decode(),"branch":"main"}
    if sha: body["sha"]=sha
    r=req(B+path,json.dumps(body).encode(),'PUT')
    return r['commit']['sha'][:7]
today=(datetime.datetime.utcnow()+datetime.timedelta(hours=2)).strftime('%Y-%m-%d')
stores=sys.argv[1:]
updated={}
for s in stores:
    res=json.load(open(f'/tmp/res_{s}.json'))
    feed,sha=get(f'data/{s}.json')
    chg=0;miss=0;oob=0;jumps=[]
    for it in feed['items']:
        r=res.get(it.get('key'))
        if not r or not r.get('p'): miss+=1; continue
        p=round(r['p']); old=it.get('price')
        if old and p>2*old: jumps.append((it.get('title','')[:40],old,p))
        it['price']=p
        it['seen']=today
        w=r.get('w')
        if w and w>p: it['was']=round(w); it['disc']=round((1-p/w)*100)
        else: it['was']=None; it['disc']=None
        if r.get('av') is False: oob+=1
        chg+=1
        updated[it['key']]=p
    feed['updated']=today
    c=put(f'data/{s}.json',feed,f"feeds: {s} prices {today}",sha)
    print(s,'items',len(feed['items']),'updated',chg,'miss',miss,'outofstock',oob,'jumps',len(jumps),'commit',c)
    for j in jumps[:5]: print('  JUMP',j)
# history: overwrite today's entry for refreshed keys
h,sha=get('data/history.json')
hh=h.get('h',{})
n=0
for k,p in updated.items():
    pts=[x for x in hh.get(k,[]) if x[0]!=today]
    pts.append([today,p]); pts.sort()
    hh[k]=pts; n+=1
h['updated']=today
print('history commit',put('data/history.json',h,f"history {today}: refresh {len(stores)} stores",sha),'keys touched',n)
