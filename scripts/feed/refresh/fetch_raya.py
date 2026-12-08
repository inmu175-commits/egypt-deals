import json,re,subprocess
d=json.load(open('/tmp/feed_raya.json'))
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
out={}
for it in d['items']:
    u=it['link']; p=w=av=None
    html=subprocess.run(['curl','-s','-A',UA,'--max-time','25','-L',u],capture_output=True,text=True).stdout
    for t in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>',html,re.S):
        if '"@type":"Product"' in t:
            try:
                j=json.loads(t.strip()); o=j.get('offers') or {}
                if isinstance(o,list): o=o[0]
                p=o.get('price'); av='InStock' in str(o.get('availability',''))
            except Exception: pass
    m=re.search(r'line-through[^>]*>\s*([\d,]+)',html)
    if m: w=float(m.group(1).replace(',',''))
    out[it['key']]={'p':float(p) if p else None,'w':w,'av':av,'st':it['key']}
json.dump(out,open('/tmp/res_raya.json','w'),ensure_ascii=False)
print('raya',len(out),'with price',sum(1 for v in out.values() if v['p']))
