import json,subprocess,time
L=open('/tmp/fr_l').read().split()[0]
S=open('/tmp/jx.js').read()
plan=[("fashion","womens-fashion"),("fashion","mens-fashion"),("sports","sporting-goods"),("kids","baby-products"),("books","books"),("office","school-supplies"),("computing","laptops"),("accessories","mobile-accessories"),("accessories","mobile-phones-car-accessories"),("accessories","tablet-accessories"),("home","home-kitchen")]
def run(a):
    return subprocess.run(["tools"]+a,capture_output=True,text=True,timeout=60).stdout
for cat,s in plan:
    run(["cloud_browser","navigate","--lease-id",L,"--url",f"https://www.jumia.com.eg/ar/{s}/?sort=highest-discount"])
    time.sleep(4)
    o=run(["cloud_browser","execute-js","--lease-id",L,"--script",S,"--json"])
    try:
        j=json.loads(o); t=j.get("content") or j.get("result")
        d=json.loads(t) if isinstance(t,str) else t
        if isinstance(d,str): d=json.loads(d)
        json.dump(d,open(f"/tmp/jum_{cat}_{s}.json","w"),ensure_ascii=False); print(s,len(d))
    except Exception as e:
        print(s,"FAIL",o[:120])
