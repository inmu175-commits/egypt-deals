import json,subprocess,time
L=open('/tmp/fr_l').read().split()[0]
S=open('/tmp/nx2.js').read()
plan=[("women","fashion/eg-fashion-women-cat"),("men","fashion/eg-fashion-men-cat"),("home","home-and-kitchen"),("baby","baby")]
def run(a): return subprocess.run(["tools"]+a,capture_output=True,text=True,timeout=80).stdout
for f,s in plan:
    run(["cloud_browser","navigate","--lease-id",L,"--url",f"https://www.noon.com/egypt-en/{s}/?sort%5Bby%5D=discount&sort%5Bdir%5D=desc"])
    time.sleep(3)
    o=run(["cloud_browser","execute-js","--lease-id",L,"--script",S,"--json"])
    try:
        j=json.loads(o); t=j.get("content") or j.get("result")
        d=json.loads(t) if isinstance(t,str) else t
        if isinstance(d,str): d=json.loads(d)
        json.dump(d,open(f"/tmp/noon_{f}.json","w"),ensure_ascii=False); print(f,len(d),d[0]["t"][:80] if d else "")
    except Exception as e: print(f,"FAIL",o[:150])
