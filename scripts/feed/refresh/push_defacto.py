import json,glob,base64,urllib.request
tok=open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H={"Authorization":"Bearer "+tok,"User-Agent":"x","Accept":"application/vnd.github+json"}
B="https://api.github.com/repos/inmu175-commits/egypt-deals/contents/data/"
def req(u,data=None,m=None): return json.load(urllib.request.urlopen(urllib.request.Request(u,data=data,headers=H,method=m)))
def put(path,raw,msg,sha=None):
    b={"message":msg,"content":base64.b64encode(raw).decode(),"branch":"main"}
    if sha: b["sha"]=sha
    return req(B+path,json.dumps(b).encode(),'PUT')['commit']['sha'][:7]
feed=json.load(open('/tmp/defacto.json'))
raw=json.dumps(feed,ensure_ascii=False,separators=(',',':')).encode()
try: sha=req(B+'defacto.json')['sha']
except Exception: sha=None
print('defacto',len(feed['items']),put('defacto.json',raw,f"feeds: add defacto ({len(feed['items'])} items)",sha))
ix=req(B+'index.json'); idx=json.loads(base64.b64decode(ix['content']))
if not any((s.get('id') if isinstance(s,dict) else s)=='defacto' for s in idx['stores']):
    idx['stores'].append({"id":"defacto","name":"DeFacto","group":"shopping","affiliate":False,"note":"رابط عادي، بدون عمولة","file":"data/defacto.json"})
    print('index',put('index.json',json.dumps(idx,ensure_ascii=False,indent=1).encode(),"index: add defacto store",ix['sha']))
else: print('index already has defacto')
