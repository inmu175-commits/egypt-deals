import json,subprocess
d=json.load(open('/tmp/feed_dream2000.json'))
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
out={}
for it in d['items']:
    u=it['link'].split('?')[0].rstrip('/')+'.js'
    r=subprocess.run(['curl','-s','--compressed','-H','User-Agent: '+UA,'--max-time','20',u],capture_output=True,text=True)
    p=w=av=None
    try:
        o=json.loads(r.stdout)
        if o.get('price') is not None: p=o['price']/100
        if o.get('compare_at_price'): w=o['compare_at_price']/100
        av=bool(o.get('available'))
    except Exception: pass
    out[it['key']]={'p':p,'w':w,'av':av,'st':it['key']}
json.dump(out,open('/tmp/res_dream2000.json','w'),ensure_ascii=False)
print('dream2000',len(out),'with price',sum(1 for v in out.values() if v['p']))
