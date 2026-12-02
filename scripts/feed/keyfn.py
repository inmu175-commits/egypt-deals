import hashlib,re
# Stores whose item identity lives in the path only: the query string is tracking noise.
STRIP_Q={'jumia','noon','2b','raya','dream2000'}
def ikey(it,store=None):
    l=it.get('link')
    if not l:
        l=it.get('title','')
    else:
        l=l.split('#')[0]
        st=store or it.get('store')
        if st in STRIP_Q: l=l.split('?')[0]
        l=l.rstrip('/')
    return hashlib.sha1(l.encode()).hexdigest()[:10]
