const V='10.14.1',B='https://www.gstatic.com/firebasejs/'+V+'/',$=i=>document.getElementById(i);
let M=null,U=null;
const T=k=>window.APP.t(k);
async function load(){if(M)return M;const cfg=await fetch('fbcfg.json').then(r=>r.json());
 const [a,au,fs]=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]);
 const app=a.initializeApp(cfg),auth=au.getAuth(app),db=fs.getFirestore(app);M={a,au,fs,auth,db};
 au.onAuthStateChanged(auth,async u=>{U=u;localStorage.setItem('wasin',u?'1':'0');
  if(u){const nm=u.displayName||(u.email||'').split('@')[0];window.APP.setUser({name:nm,photo:u.photoURL||'',email:u.email||'',uid:u.uid});
   try{const ref=fs.doc(db,'users',u.uid),sn=await fs.getDoc(ref);const d=sn.exists()?sn.data():{};window.APP.mergeFav(d.favs,d.favrm);
    const all=window.APP.getFav();await fs.setDoc(ref,{name:(d.name||nm).slice(0,60),photo:(u.photoURL||d.photo||'').slice(0,400),favs:all.slice(0,300),favrm:(window.APP.getRm?window.APP.getRm():[]).slice(0,300),lang:window.APP.lang},{merge:true});
    if(d.name&&!u.displayName)window.APP.setUser({name:d.name,photo:u.photoURL||'',email:u.email||'',uid:u.uid})}catch(e){}}
  else window.APP.setUser(null);authUI()});
 return M}
window.FBX={load,user:()=>U};
function authUI(){const el=$('mAuth');if(!el)return;
 if(U){el.innerHTML='<button class="mi" id="mOut">⎋ '+T('signout')+'</button>';$('mOut').onclick=async()=>{const m=await load();await m.au.signOut(m.auth)};
  const av=$('av'),p=U.photoURL;if(p&&/^https:\/\//.test(p)){av.innerHTML='';const i=document.createElement('img');i.src=p;i.alt='';av.appendChild(i)}else av.innerHTML=(window.IC&&window.IC.user)||'';$('pe').textContent=U.email||''}
 else{el.innerHTML='<button class="mi" id="mIn">'+window.IC.lock+' '+T('signin')+'</button>';$('mIn').onclick=()=>{$('am').classList.add('show');labels()};$('av').innerHTML=window.IC.user;$('pe').textContent=''}}
function labels(){$('amt').textContent=T('guest');$('aG').textContent=T('gg');$('aE').placeholder=T('email');$('aP').placeholder=T('pass');$('aSi').textContent=T('si');$('aSu').textContent=T('su');$('aRs').textContent=T('reset');$('aX').textContent=T('cancel')}
window.authUI=authUI;
window.favSync=async f=>{if(!U||!M)return;try{await M.fs.setDoc(M.fs.doc(M.db,'users',U.uid),{favs:f.slice(0,300),favrm:(window.APP.getRm?window.APP.getRm():[]).slice(0,300)},{merge:true})}catch(e){}};
window.nameSync=async n=>{if(!U||!M)return;try{await M.fs.setDoc(M.fs.doc(M.db,'users',U.uid),{name:n.slice(0,60)},{merge:true});window.APP.setUser({name:n,photo:U.photoURL||'',email:U.email||'',uid:U.uid})}catch(e){}};
const msg=t=>{$('aR').textContent=t};
$('aX').onclick=()=>$('aXX').click();
$('aG').onclick=async()=>{try{const m=await load();await m.au.signInWithPopup(m.auth,new m.au.GoogleAuthProvider());$('am').classList.remove('show')}catch(e){msg(T('err'))}};
const em=()=>({e:$('aE').value.trim(),p:$('aP').value});
$('aSi').onclick=async()=>{const{e,p}=em();try{const m=await load();await m.au.signInWithEmailAndPassword(m.auth,e,p);$('am').classList.remove('show')}catch(x){msg(T('err'))}};
$('aSu').onclick=async()=>{const{e,p}=em();try{const m=await load();await m.au.createUserWithEmailAndPassword(m.auth,e,p);$('am').classList.remove('show')}catch(x){msg(T('err'))}};
$('aRs').onclick=async()=>{const{e}=em();if(!e){msg(T('email'));return}try{const m=await load();await m.au.sendPasswordResetEmail(m.auth,e);msg(T('rsent'))}catch(x){msg(T('err'))}};
authUI();if(localStorage.getItem('wasin')==='1')load().catch(()=>{});

(function(){const am=$('am');if(!am)return;
 const close=()=>{am.classList.remove('show')};
 new MutationObserver(()=>{if(am.classList.contains('show')){labels();if(!am._h){am._h=1;history.pushState({am:1},'')}}else if(am._h){am._h=0}}).observe(am,{attributes:true,attributeFilter:['class']});
 $('aXX').onclick=()=>{if(am._h&&history.state&&history.state.am){history.back()}else close()};
 am.addEventListener('click',e=>{if(e.target===am)$('aXX').onclick()});
 addEventListener('popstate',()=>{if(am.classList.contains('show')){am._h=0;close()}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&am.classList.contains('show'))$('aXX').onclick()});
})();
