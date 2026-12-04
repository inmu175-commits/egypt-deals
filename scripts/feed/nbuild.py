import os,json,re,urllib.request,datetime,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '/tmp')
from keyfn import ikey
cur=json.load(urllib.request.urlopen("https://inmu175-commits.github.io/egypt-deals/data/noon.json"))["items"]
print(json.dumps(cur[0],ensure_ascii=False)[-200:])
out=[i for i in cur if i["cat"] not in ("electronics",)]  # phones, laptops and TVs leave the feed; their series stay in history
num=lambda s:float(s.replace(",","")) if re.fullmatch(r"[\d,]+(\.\d+)?",s or "") else None
CAT={"women":"fashion","men":"fashion","home":"home","baby":"kids"}
n=0
for f,k in (("women",6),("men",6),("home",6),("baby",6)):
    c=0
    for x in json.load(open(f"noon_{f}.json")):
        if "placeholder" in (x["i"] or "") or not x["i"]: continue
        p=[s.strip() for s in x["t"].split("|")]
        if "EGP" not in p: continue
        i=p.index("EGP"); price=num(p[i+1]); was=num(p[i+2]) if i+2<len(p) else None
        if not price: continue
        title=max(p[:i],key=len)
        if len(title)<12: continue
        m=re.search(r"(\d+)\s*%",x["t"]); disc=int(m.group(1)) if m else (round((1-price/was)*100) if was else None)
        n+=1;c+=1
        out.append({"id":f"noon-e{n}","title":title,"cat":CAT[f],"price":price,"was":was,"disc":disc,"img":x["i"],"link":x["l"]})
        if c>=k:break
for i in out: i["key"]=ikey(i,"noon"); i["id"]="noon-"+i["key"]
_seen=set(); _ded=[]
for i in out:
    if i["key"] in _seen: continue
    _seen.add(i["key"]); _ded.append(i)
out=_ded
json.dump({"store":"noon","updated":datetime.date.today().isoformat(),"items":out},open("noon_new.json","w"),ensure_ascii=False)
print(len(out),n,json.dumps(out[-1],ensure_ascii=False))
