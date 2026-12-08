import json,re,hashlib,collections
raw=json.load(open('/tmp/defacto_raw3.json'))
def num(s):
    if not s: return None
    s=s.strip()
    if re.fullmatch(r'\d{1,3}([.,]\d{3})+',s): s=re.sub(r'[.,]','',s)
    else: s=s.replace(',','.')
    try: return float(s)
    except: return None
items=[];seen=set()
for r in raw:
    link=('https://www.defacto.com.eg'+r['h']).split('?')[0]
    if link in seen: continue
    p=num(r['p']); w=num(r['w'])
    if not p or p<=0: continue
    t=re.sub(r'\s+',' ',r['t']).strip()
    if len(t)<5: continue
    key=hashlib.sha1(link.encode()).hexdigest()[:10]
    it={'id':'defacto-'+key,'title':t,'cat':r['cat'],'price':p}
    if w and w>p: it['was']=w; it['disc']=round((1-p/w)*100)
    else: it['was']=None; it['disc']=None
    it['img']=r['i']; it['link']=link; it['key']=key
    items.append(it); seen.add(link)
print('items',len(items),collections.Counter(i['cat'] for i in items))
print('with was',sum(1 for i in items if i['was']),'no img',sum(1 for i in items if not i['img']))
print('price range',min(i['price'] for i in items),max(i['price'] for i in items))
print('dupkeys',sum(1 for v in collections.Counter(i['key'] for i in items).values() if v>1))
for i in items[:5]: print(' ',i['cat'],i['price'],i['was'],i['disc'],i['title'][:45],'|',i['link'][-30:])
json.dump({'store':'defacto','updated':'2026-12-07','items':items},open('/tmp/defacto.json','w'),ensure_ascii=False)
