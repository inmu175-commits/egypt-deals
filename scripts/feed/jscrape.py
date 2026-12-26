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

# main, 2026-12-26: jumia serves school-supplies at the office URL, so the first pass returns 0 and
# the second returns rows. Retry it automatically here and say so in the log: if several categories
# ever start needing a fallback, that line is how a site change gets noticed instead of passing as normal.
_p = "/tmp/jum_office_school-supplies.json"
try:
    _n = len(json.load(open(_p)))
except Exception:
    _n = 0
if _n == 0:
    print("school-supplies retry: first pass returned 0, using /ar/office-school-supplies/")
    run(["cloud_browser", "navigate", "--lease-id", L,
         "--url", "https://www.jumia.com.eg/ar/office-school-supplies/?sort=highest-discount"])
    time.sleep(5)
    o = run(["cloud_browser", "execute-js", "--lease-id", L, "--script", S, "--json"])
    try:
        j = json.loads(o); t = j.get("content") or j.get("result")
        d = json.loads(t) if isinstance(t, str) else t
        if isinstance(d, str):
            d = json.loads(d)
        json.dump(d, open(_p, "w"), ensure_ascii=False)
        print("school-supplies retry", len(d))
    except Exception:
        print("school-supplies retry FAIL", o[:120])
