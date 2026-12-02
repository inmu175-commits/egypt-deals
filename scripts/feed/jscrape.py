import json,subprocess,time
L=open('/tmp/fr_l').read().split()[0]
S=open('/tmp/jx.js').read()
plan=[("electronics","mobile-phones"),("electronics","laptops"),("electronics","televisions"),("home","home-kitchen"),("beauty","health-beauty"),("fashion","womens-fashion"),("fashion","mens-fashion"),("grocery","groceries"),("kids","baby-products"),("sports","sporting-goods")]
def run(a):
    return subprocess.run(["tools"]+a,capture_output=True,text=True,timeout=60).stdout
for cat,s in plan:
    run(["cloud_browser","navigate","--lease-id",L,"--url",f"https://www.jumia.com.eg/{s}/?sort=highest-discount"])
    time.sleep(2)
    o=run(["cloud_browser","execute-js","--lease-id",L,"--script",S,"--json"])
    try:
        j=json.loads(o); t=j.get("content") or j.get("result")
        d=json.loads(t) if isinstance(t,str) else t
        if isinstance(d,str): d=json.loads(d)
        json.dump(d,open(f"/tmp/jum_{cat}_{s}.json","w"),ensure_ascii=False); print(s,len(d))
    except Exception as e:
        print(s,"FAIL",o[:120])
