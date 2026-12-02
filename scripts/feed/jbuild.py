import os,json,re,urllib.request,datetime,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '/tmp')
from keyfn import ikey
cur=json.load(urllib.request.urlopen("https://inmu175-commits.github.io/egypt-deals/data/jumia.json"))["items"]
keep=[i for i in cur if "jmia.io" in i["link"]]
def num(s):
    m=re.search(r"[\d,]+(?:\.\d+)?",s or ""); return float(m.group().replace(",","")) if m else None
plan=[("electronics","mobile-phones",8),("electronics","laptops",8),("electronics","televisions",8),("home","home-kitchen",12),("beauty","health-beauty",12),("fashion","womens-fashion",6),("fashion","mens-fashion",6),("grocery","groceries",12),("kids","baby-products",12),("sports","sporting-goods",12)]
out=list(keep);seen={i["link"] for i in keep};n=len(keep)
for cat,s,k in plan:
    c=0
    for x in json.load(open(f"jum_{cat}_{s}.json")):
        p=num(x.get("p"));w=num(x.get("w"));d=num(x.get("d"))
        if not (p and x.get("l") and x.get("i")) or x["l"] in seen: continue
        link=x["l"].split("?")[0]
        n+=1;c+=1;seen.add(x["l"])
        it={"id":f"jumia-{n}","title":x["t"].strip(),"cat":cat,"price":p,"was":w,"disc":int(d) if d else None,"img":x["i"].replace("300x300","680x680"),"link":link}
        if x.get("s"): it["stars"]=x["s"].split()[0]
        it["key"]=ikey(it,"jumia"); it["id"]="jumia-"+it["key"]
        out.append(it)
        if c>=k: break
for i in out:
    i["key"]=ikey(i,"jumia"); i["id"]="jumia-"+i["key"]
json.dump({"store":"jumia","updated":datetime.date.today().isoformat(),"items":out},open("jumia_new.json","w"),ensure_ascii=False)
print(len(out),sum(i["cat"]=="electronics" for i in out)); print(out[20])
