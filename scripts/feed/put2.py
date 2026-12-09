import os,json,glob,base64,urllib.request,urllib.error,sys,os,datetime
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '/tmp')
from keyfn import ikey
store,src,name,group=sys.argv[1:5]
DRY=os.environ.get('DRY')=='1'
TODAY=(datetime.datetime.utcnow()+datetime.timedelta(hours=2)).strftime('%Y-%m-%d')
p=open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H={"Authorization":"Bearer "+p,"User-Agent":"x","Accept":"application/vnd.github+json"}
def req(u,data=None,m=None): return json.load(urllib.request.urlopen(urllib.request.Request(u,data=data,headers=H,method=m)))
B="https://api.github.com/repos/inmu175-commits/egypt-deals/contents/data/"
def put(path,raw,msg):
    if DRY:
        open('/tmp/dry_'+path.replace('/','_'),'wb').write(raw)
        print('DRY put',path,len(raw),msg); return 'dry'
    try: sha=req(B+path)['sha']
    except urllib.error.HTTPError: sha=None
    b={"message":msg,"content":base64.b64encode(raw).decode(),"branch":"main"}
    if sha: b["sha"]=sha
    return req(B+path,json.dumps(b).encode(),'PUT')['commit']['sha'][:7]

_j=json.load(open(src))

# 1. ids and keys: id = <store>-<key>, key from the link. Never positional.
for _i in _j['items']:
    # never re-derive a key an item already has: a swapped affiliate link is not the identity
    if not _i.get('key'): _i['key']=ikey(_i,store)
    _i['id']=f"{store}-{_i['key']}"
    _p,_w=_i.get('price'),_i.get('was')
    if _p and _w and _w>_p:
        _i['disc']=round((1-_p/_w)*100)
    else:
        _i['was']=None; _i['disc']=None

# 2. a duplicate derived key means the identity rule collapsed different products: refuse to push
seen={};dups=[]
for _i in _j['items']:
    k=_i['key']
    if k in seen: dups.append((k,seen[k].get('title','')[:40],_i.get('title','')[:40]))
    seen[k]=_i
if dups:
    print('ABORT duplicate keys',len(dups),dups[:5]); sys.exit(2)

# 3. current feed, for the price-jump review
try: _cur=json.loads(base64.b64decode(req(B+store+'.json')['content']))['items']
except Exception: _cur=[]
_old={i.get('key') or ikey(i,store):i for i in _cur}
try: _rev=json.loads(base64.b64decode(req(B+'review-'+store+'.json')['content']))
except Exception: _rev=[]
_revk={r['key']:r for r in _rev if r.get('key')}

# An item whose page price jumps above 2x its last recorded price is not shown as a deal until the
# same pack/size is confirmed. It stays out (sticky) even when the build no longer includes it.
# When its price comes back within 2x of the recorded price it is released to the feed again.
_keep=[];_newrev=[]
for _i in _j['items']:
    _k=_i['key']; _r=_revk.pop(_k,None); _o=_old.get(_k)
    _base=_r['old'] if _r else (_o.get('price') if _o else None)
    _pr=_i.get('price')
    if _base and _pr and _pr>2*_base:
        _newrev.append({"store":store,"key":_k,"title":_i.get('title'),"old":_base,"new":_pr,
                        "link":_i.get('link'),"since":(_r or {}).get('since') or TODAY})
        continue
    _keep.append(_i)
for _k,_r in _revk.items(): _newrev.append(_r)   # still unconfirmed, still out of the feed
_j['items']=_keep

_revs=json.dumps(_newrev,ensure_ascii=False,indent=1).encode()
try: _oldrevs=json.dumps(_rev,ensure_ascii=False,indent=1).encode()
except Exception: _oldrevs=b''
if _newrev and _revs!=_oldrevs:
    print('REVIEW',len(_newrev),put('review-'+store+'.json',_revs,f"{store} price-jump review: {len(_newrev)} items"))
elif not _newrev and _rev:
    print('REVIEW cleared')

# 3b. Affiliate links are never lost (main, 2026-12-09): a working jmia.io link must survive a rebuild.
# If the new build carries fewer affiliate links than the live feed, stop before pushing and name them.
_aff_old=[i for i in _cur if 'jmia.io' in (i.get('link') or '')]
_aff_new={i['key'] for i in _j['items'] if 'jmia.io' in (i.get('link') or '')}
_lost=[i for i in _aff_old if (i.get('key') or ikey(i,store)) not in _aff_new]
if _lost and os.environ.get('ALLOW_AFFILIATE_DROP')!='1':
    print('ABORT affiliate links would drop:',len(_lost))
    for _i in _lost[:40]:
        print('  lost',_i.get('key'),(_i.get('title') or '')[:50],_i.get('link'))
    sys.exit(3)
print('affiliate',len(_aff_old),'->',len(_aff_new),'lost',len(_lost))

d=json.dumps(_j,ensure_ascii=False).encode(); n=len(_j['items'])
print(store,n,'kept',len(_keep),'reviewed',len(_newrev),put(store+'.json',d,f"{store} feed: {n} items"))

if not DRY:
    ix=req(B+'index.json'); idx=json.loads(base64.b64decode(ix['content']))
    if not any(s['id']==store for s in idx['stores']):
        idx['stores'].append({"id":store,"name":name,"group":group,"affiliate":False,"note":"رابط عادي، بدون عمولة","file":f"data/{store}.json"})
        print('index',put('index.json',json.dumps(idx,ensure_ascii=False,indent=1).encode(),f"add store {store}"))
