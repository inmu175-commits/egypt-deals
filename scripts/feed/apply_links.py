import json,sys,base64,urllib.request,glob,datetime
tok=open(glob.glob('/home/sandbox/.vault/github-egypt-deals-feed-token-*/password')[0]).read().strip()
H={"Authorization":"Bearer "+tok,"User-Agent":"x","Accept":"application/vnd.github+json"}
B="https://api.github.com/repos/inmu175-commits/egypt-deals/contents/data/"
def req(u,data=None,m=None): return json.load(urllib.request.urlopen(urllib.request.Request(u,data=data,headers=H,method=m)))
mapf=sys.argv[1]; DRY=len(sys.argv)>2 and sys.argv[2]=='dry'
m=json.load(open(mapf))['links']
feed=json.loads(base64.b64decode(req(B+'jumia.json')['content']))
items=feed['items']
n=0
import re as _re
for it in items:
    lk=m.get(it.get('key'))
    if lk and it.get('link')!=lk:
        cur=it.get('link','')
        if 'jumia.com.eg' in cur and not it.get('product_url'):
            it['product_url']=cur.split('?')[0]
            _m=_re.search(r'-((?:mpg)?\d{6,})\.html',it['product_url'])
            if _m: it['sku']=_m.group(1)
        it['link']=lk; n+=1
ids=[i['id'] for i in items]; keys=[i['key'] for i in items]
assert len(ids)==len(set(ids)), 'duplicate ids'
assert len(keys)==len(set(keys)), 'duplicate keys'
assert all(i['link'].startswith('https://') for i in items), 'bad link'
feed['updated']=datetime.date.today().isoformat()
raw=json.dumps(feed,ensure_ascii=False,separators=(',',':')).encode()
print('applied',n,'links; items',len(items),'linked now',sum(1 for i in items if 'jmia.io' in i['link']))
if DRY: sys.exit(0)
sha=req(B+'jumia.json')['sha']
r=req(B+'jumia.json',json.dumps({"message":f"jumia: apply JForce affiliate links to {n} items","content":base64.b64encode(raw).decode(),"branch":"main","sha":sha}).encode(),'PUT')
print('pushed',r['commit']['sha'][:7])
