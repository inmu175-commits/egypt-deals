import json,re,sys,urllib.request
UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36','Accept-Language':'ar,en'}
def get(u):
    r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=25)
    return r.read().decode('utf-8','ignore')
def raya(u):
    h=get(u)
    m=re.search(r'"price"\s*:\s*"?([0-9.]+)',h)
    p=float(m.group(1)) if m else None
    w=None
    m2=re.search(r'<span[^>]*class="[^"]*(?:old|through|line)[^"]*"[^>]*>\s*([0-9,\.]+)',h,re.I)
    if m2: w=float(m2.group(1).replace(',',''))
    return p,w
def d2k(u):
    j=json.loads(get(u.split('?')[0]+'.js'))
    p=j.get('price')/100 if j.get('price') is not None else None
    c=j.get('compare_at_price')
    w=c/100 if c else None
    return p,w
mode=sys.argv[1]
if mode=='test':
    print('raya',raya(json.load(open('data/raya.json'))['items'][0]['link']))
    print('d2k',d2k(json.load(open('data/dream2000.json'))['items'][0]['link']))
