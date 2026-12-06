import os,json,re,urllib.request,datetime,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else '/tmp')
from keyfn import ikey
cur=json.load(urllib.request.urlopen("https://inmu175-commits.github.io/egypt-deals/data/jumia.json"))["items"]
keep=[i for i in cur if "jmia.io" in i["link"]]
def num(s):
    m=re.search(r"[\d,]+(?:\.\d+)?",s or ""); return float(m.group().replace(",","")) if m else None
# Commission-led weighting (JForce grid, 2026-12-03): clothes/shoes/sports/school/books 7%,
# accessories/computers/kids clothing 4%, home appliances/furniture/cameras 2%,
# screens & audio 1.33%, phones 1%. Lead with 7% and 4%; phones and TVs are no longer scraped.
plan=[("fashion","womens-fashion",14),("fashion","mens-fashion",14),("sports","sporting-goods",12),("kids","baby-products",10),("books","books",8),("office","school-supplies",8),("computing","laptops",8),("accessories","mobile-accessories",10),("accessories","mobile-phones-car-accessories",8),("accessories","tablet-accessories",8),("home","home-kitchen",8)]
TIER={"fashion":0,"sports":0,"books":0,"office":0,"kids":1,"computing":1,"accessories":1,"home":2,"beauty":3,"electronics":4,"grocery":5}
out=list(keep);seen={(i.get("product_url") or i["link"]).split("?")[0].rstrip("/") for i in keep};n=len(keep)
for cat,s,k in plan:
    c=0
    fp=f"jum_{cat}_{s}.json"
    if not os.path.exists(fp):
        print("skip missing",fp); continue
    for x in json.load(open(fp)):
        p=num(x.get("p"));w=num(x.get("w"));d=num(x.get("d"))
        link=x["l"].split("?")[0].rstrip("/") if x.get("l") else None
        if not (p and link and x.get("i")) or link in seen: continue
        n+=1;c+=1;seen.add(link)
        it={"id":f"jumia-{n}","title":x["t"].strip(),"cat":cat,"price":p,"was":w,"disc":int(d) if d else None,"img":x["i"].replace("300x300","680x680"),"link":link}
        if x.get("s"): it["stars"]=x["s"].split()[0]
        it["key"]=ikey(it,"jumia"); it["id"]="jumia-"+it["key"]
        it["product_url"]=link
        _m=re.search(r"-((?:mpg)?\d{6,})\.html",link)
        if _m: it["sku"]=_m.group(1)
        out.append(it)
        if c>=k: break
out.sort(key=lambda i: TIER.get(i.get("cat"),3))
# FEED.md contract: cat must be one of the nine categories index.json defines.
# Scrape-only cats are mapped after sorting, so the commission order is kept.
CATMAP={"books":"digital","office":"other","computing":"electronics","accessories":"electronics"}
for i in out: i["cat"]=CATMAP.get(i.get("cat"),i.get("cat"))
for i in out:
    # keep the identity a kept item already carries: its link may now be a shared JForce
    # category link, so re-deriving the key from it would collapse different products
    if not i.get("key"): i["key"]=ikey(i,"jumia")
    i["id"]="jumia-"+i["key"]
json.dump({"store":"jumia","updated":datetime.date.today().isoformat(),"items":out},open("jumia_new.json","w"),ensure_ascii=False)
print(len(out),sum(i["cat"]=="electronics" for i in out)); print(out[20])
