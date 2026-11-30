(function(){
const L2={ar:{home:'الرئيسية',cats:'الأقسام',coup:'كوبونات',favs:'المفضلة',acc:'حسابي',top:'أقوى العروض',stores:'المتاجر',catT:'الأقسام',all:'كل العروض',back:'رجوع',sim:'عروض مشابهة',save:'وفّرت ',err:'مقدرناش نحمّل العروض. اتأكد من النت وجرّب تاني.',retry:'جرّب تاني',empty:'مفيش نتيجة لبحثك. جرّب كلمة تانية.',all2:'الكل'},
en:{home:'Home',cats:'Categories',coup:'Coupons',favs:'Favorites',acc:'Account',top:'Top deals',stores:'Stores',catT:'Categories',all:'All deals',back:'Back',sim:'Similar deals',save:'You save ',err:'Could not load deals. Check your connection and retry.',retry:'Retry',empty:'No results. Try another word.',all2:'All'}};
const l=k=>(L2[LG]||L2.ar)[k];
const CI={electronics:'📱',home:'🏠',fashion:'👕',beauty:'💄',kids:'🧸',sports:'⚽',grocery:'🛒',other:'✨'};
const SC={jumia:'#f68b1e',amazon:'#ff9900',noon:'#f2c700',temu:'#fb7701',aliexpress:'#e43225',alibaba:'#ff6a00'};
const q=s=>document.querySelector(s);
// structure
const hdr=q('header'),inp=$('q');
const h1=q('header h1');if(h1&&!h1.querySelector('img'))h1.insertAdjacentHTML('afterbegin','<img src="icons/icon-192.png" alt="">');
const w=document.createElement('div');w.id='sw';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);w.insertAdjacentHTML('beforeend','<div id="sg"></div>');
const home=document.createElement('div');home.id='home';$('lab').after(home);
$('g').innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div>';
document.body.insertAdjacentHTML('beforeend','<nav id="tabs"></nav><div id="sh"><div id="shc"></div></div><div id="err" hidden></div>');
$('g').after($('err'));
const tabs=$('tabs'),sh=$('sh'),shc=$('shc');
function tabsHtml(a){return [['home','🏠'],['cats','🗂️'],['coup','🎟️'],['favs','❤️'],['acc','👤']].map(([k,i])=>`<button data-k="${k}" class="${a===k?'on':''}"><i>${i}</i>${l(k)}</button>`).join('')}
function isHome(){return store==='all'&&cat==='all'&&!qs&&!favOnly&&!coupView}
function heroHtml(){const H=ALL.filter(x=>x.price!==null&&x.disc&&x.img).sort((a,b)=>b.disc-a.disc).slice(0,7);
 return `<div class="hero" id="hero">${H.map(x=>`<div class="hb" data-id="${esc(x.id)}" style="animation-delay:${H.indexOf(x)*60}ms"><img src="${esc(x.img)}" alt=""><div><span>${esc(sname(S.find(s=>s.id===x.store)||{})||'')}</span><b>${esc(title(x))}</b><em>-${x.disc}%</em><span>${f(x.price)} ${esc(x.cur||'ج.م')}</span></div></div>`).join('')}</div><div class="dots" id="dots">${H.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`}
function catsHtml(){const cs=C.filter(c=>ALL.some(x=>x.cat===c.id));return `<div class="cats">${cs.map(c=>`<button class="cg ${cat===c.id?'on':''}" data-c="${c.id}"><i>${CI[c.id]||'🏷️'}</i>${esc(cname(c))}</button>`).join('')}</div>`}
function storesHtml(){return `<div class="stores">${S.map(s=>`<button class="stl ${store===s.id?'on':''}" data-s="${s.id}"><i style="background:${SC[s.id]||'#555'};${s.id==='noon'?'color:#222':''}">${esc((SE[s.id]||s.name||'?')[0])}</i>${esc(sname(s))}</button>`).join('')}</div>`}
function render(){
 const act=coupView?'coup':favOnly?'favs':isHome()?'home':'';tabs.innerHTML=tabsHtml(act);
 if(isHome()){const hh=`${heroHtml()}<div class="sec">${l('stores')}</div>${storesHtml()}<div class="sec">${l('catT')}</div>${catsHtml()}<div class="sec">${l('all')}</div>`;if(window.__hh!==hh||!home.children.length){window.__hh=hh;home.innerHTML=hh;startHero()}}
 else{window.__hh=null;const cs=C.find(c=>c.id===cat),ss=S.find(s=>s.id===store);const ttl=coupView?'🎟 '+l('coup'):favOnly?'❤ '+l('favs'):qs?'🔎 '+qs:[ss?sname(ss):'',cs?cname(cs):''].filter(Boolean).join(' · ')||l('all');
  home.innerHTML=`<div class="fbar"><button id="bk">${LG==='ar'?'→':'←'}</button><span>${esc(ttl)}</span></div>${store!=='all'||cat!=='all'?'':''}${(store!=='all')?catsHtml():''}`}
 $('ctl').style.display=coupView?'none':'';
 $('empty').textContent=qs?l('empty'):t('empty');
}
let HT=null;function startHero(){clearInterval(HT);const h=$('hero');if(!h||!h.children.length)return;let i=0;const d=[...$('dots').children];
 h.onscroll=()=>{const k=Math.round(Math.abs(h.scrollLeft)/(h.children[0].offsetWidth+12));d.forEach((e,j)=>e.classList.toggle('on',j===k));i=k};
 HT=setInterval(()=>{if(!document.contains(h)||document.hidden)return;i=(i+1)%h.children.length;const c=h.children[i],hr=h.getBoundingClientRect(),cr=c.getBoundingClientRect();h.scrollTo({left:h.scrollLeft+(cr.left-hr.left)-(hr.width-cr.width)/2,behavior:'smooth'})},4200)}
const od=draw;draw=function(){od();render();$('g').classList.remove('fx');void $('g').offsetWidth;ER(false)};
function ER(on){const e=$('err');e.hidden=!on;if(on)e.innerHTML='<div>'+l('err')+'</div><button id="rt">'+l('retry')+'</button>'}
setTimeout(()=>{if(!ALL.length){$('g').innerHTML='';ER(true);const r=$('rt');if(r)r.onclick=()=>{$('g').innerHTML='<div class="sk"></div><div class="sk"></div>';ER(false);load(true)}}},9000);
// navigation
function go(fn){fn();n=BATCH;draw();scrollTo({top:0,behavior:'smooth'})}
home.addEventListener('click',e=>{const s=e.target.closest('[data-s]'),c=e.target.closest('[data-c]'),h=e.target.closest('.hb'),b=e.target.closest('#bk');
 if(s)go(()=>{store=store===s.dataset.s?'all':s.dataset.s});else if(c)go(()=>{cat=cat===c.dataset.c?'all':c.dataset.c});else if(h)openSheet(h.dataset.id);else if(b)go(()=>{store='all';cat='all';qs='';inp.value='';favOnly=false;coupView=false})});
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
 if(k==='home')go(()=>{store='all';cat='all';qs='';inp.value='';favOnly=false;coupView=false});
 if(k==='cats'){go(()=>{store='all';cat='all';qs='';favOnly=false;coupView=false});setTimeout(()=>{const c=q('.cats');if(c)c.scrollIntoView({behavior:'smooth',block:'center'})},150)}
 if(k==='coup')go(()=>{coupView=true;favOnly=false});
 if(k==='favs')go(()=>{favOnly=true;coupView=false;store='all'});
 if(k==='acc')openMenu()});
// search suggestions
inp.addEventListener('input',()=>{const v=inp.value.trim().toLowerCase(),g=$('sg');if(v.length<2){g.classList.remove('show');return}
 const M=ALL.filter(x=>(x.title+' '+x.tar+' '+x.ten).toLowerCase().includes(v)).slice(0,5);
 g.innerHTML=M.map(x=>`<button data-id="${esc(x.id)}"><img src="${esc(x.img)}" alt=""><span>${esc(title(x)).slice(0,70)}</span></button>`).join('');g.classList.toggle('show',M.length>0)});
$('sg').addEventListener('click',e=>{const b=e.target.closest('button');if(b){$('sg').classList.remove('show');openSheet(b.dataset.id)}});
document.addEventListener('click',e=>{if(!e.target.closest('#sw'))$('sg').classList.remove('show')});
// sheet
let CUR=null;
function openSheet(id){const x=ALL.find(u=>u.id===id);if(!x)return;CUR=id;const s=S.find(u=>u.id===x.store)||{},aff=x.aff;
 const sv=x.was&&x.price!==null&&x.was>x.price?f(x.was-x.price)+' '+(x.cur||'ج.م'):'';
 const sim=ALL.filter(u=>u.cat===x.cat&&u.id!==x.id&&u.img).slice(0,8);
 shc.innerHTML=`<div class="grab"></div><div class="sim"><img src="${esc(x.img)}" alt="">${x.disc?`<span class="rib">-${x.disc}%</span>`:''}<button class="hrt" data-a="fav" data-id="${esc(x.id)}">${FAV.has(x.id)?'❤':'♡'}</button></div>
 <div class="sb"><div class="cc">${esc(sname(s)||'')} · ${esc(x.country||(s.group==='global'?t('cGl'):t('cEg')))}</div><h2>${esc(title(x))}</h2>
 <div class="pr">${x.price===null?`<span>${t('see')}</span>`:`<span class="big">${f(x.price)} ${esc(x.cur||'ج.م')}</span>`}${x.was?`<s>${f(x.was)}</s>`:''}</div>${sv?`<div class="sv">${l('save')}${sv}</div>`:''}${x.exp?`<div class="exp">${t('ends')}${left(x.exp)}</div>`:''}
 <a class="btn ${aff?'':'plain'}" href="${esc(x.link)}" target="_blank" rel="noopener sponsored">${t('open')}${esc(sname(s)||'')}</a><div class="nt">${aff?t('aff'):t('plain')}</div>
 <div class="sa"><button data-a="shr" data-id="${esc(x.id)}">↗</button><button data-a="tr" data-id="${esc(x.id)}">${TR[x.id]?t('trOn'):t('tr')}</button><button data-a="rep" data-id="${esc(x.id)}">🚩</button></div></div>
 ${sim.length?`<div class="sec">${l('sim')}</div><div class="simr">${sim.map(u=>`<div data-sim="${esc(u.id)}"><img src="${esc(u.img)}" alt=""><b>${u.price!==null?f(u.price):''}</b></div>`).join('')}</div>`:''}`;
 sh.classList.add('show');requestAnimationFrame(()=>sh.classList.add('in'));document.body.style.overflow='hidden';if(history.pushState)history.pushState({sh:1},'')}
function closeSheet(pop){sh.classList.remove('in');document.body.style.overflow='';setTimeout(()=>sh.classList.remove('show'),250)}
sh.addEventListener('click',e=>{if(e.target===sh){closeSheet();return}const m=e.target.closest('[data-sim]');if(m){openSheet(m.dataset.sim);shc.scrollTop=0;return}
 const b=e.target.closest('button[data-a]');if(b){const a=b.dataset.a;$('g').onclick({target:b});if(a==='fav'){b.textContent=FAV.has(b.dataset.id)?'❤':'♡'}if(a==='rep')closeSheet()}});
$('g').addEventListener('click',e=>{if(e.target.closest('button[data-a],button[data-cp],a'))return;const c=e.target.closest('.card');if(c&&c.dataset.id)openSheet(c.dataset.id)},true);
addEventListener('popstate',()=>{if(sh.classList.contains('show'))closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
// the old grid handler would also see card clicks: it ignores non-button targets
if(ALL.length)draw();else render();
})();
(function(){
const vib=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
document.addEventListener('click',e=>{if(e.target.closest('button,.card,.hb,.cg,.stl'))vib()},true);
// scroll reveal
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.style.transitionDelay=(en.target.style.getPropertyValue('--i')||0)*40+'ms';en.target.classList.add('rv');io.unobserve(en.target)}}),{rootMargin:'0px 0px -6% 0px'}):null;
function reveal(){document.querySelectorAll('.card:not(.rv)').forEach(c=>io?io.observe(c):c.classList.add('rv'))}
function decorate(){reveal();document.querySelectorAll('.hb').forEach((h,i)=>{const im=h.querySelector('img');if(im&&!h.style.getPropertyValue('--bgi')){h.style.setProperty('--bgi','url("'+im.getAttribute('src')+'")');h.style.setProperty('--rt',(i%2?3:-3)+'deg')}});
 document.querySelectorAll('.rib').forEach(r=>{if(parseInt(r.textContent.replace(/\D/g,''))>=85)r.classList.add('hi')})}
const od2=draw;draw=function(){od2();decorate()};
new MutationObserver(decorate).observe(document.getElementById('g'),{childList:true});
decorate();
// header shrink + hero parallax
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;const y=scrollY;document.querySelector('header').classList.toggle('sm',y>40);const h=document.getElementById('hero');if(h)h.style.transform='translateY('+Math.min(y*.12,30)+'px)'})},{passive:true});
// 3D tilt on pointer
const g=document.getElementById('g'),hm=document.getElementById('home');
function tilt(e){const c=e.target.closest('.card,.hb');if(!c||e.pointerType==='touch')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(600px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateZ(6px)'}
function untilt(e){const c=e.target.closest&&e.target.closest('.card,.hb');if(c)c.style.transform=''}
[g,hm].forEach(el=>{el.addEventListener('pointermove',tilt);el.addEventListener('pointerleave',untilt,true);el.addEventListener('pointerout',untilt)});
// heart burst
document.addEventListener('click',e=>{const b=e.target.closest('.hrt');if(!b)return;const r=b.getBoundingClientRect();for(let i=0;i<10;i++){const p=document.createElement('i');p.className='bst';const a=i/10*6.283,d=26+Math.random()*18;p.style.cssText='left:'+(r.left+r.width/2)+'px;top:'+(r.top+r.height/2)+'px;background:hsl('+(Math.random()*40+330)+',90%,60%);--dx:'+Math.cos(a)*d+'px;--dy:'+Math.sin(a)*d+'px;position:fixed';document.body.appendChild(p);setTimeout(()=>p.remove(),750)}},true);
// sheet swipe down to close
const shc=document.getElementById('shc'),sh=document.getElementById('sh');let sy=null;
shc.addEventListener('touchstart',e=>{sy=shc.scrollTop<=0?e.touches[0].clientY:null},{passive:true});
shc.addEventListener('touchmove',e=>{if(sy===null)return;const d=e.touches[0].clientY-sy;if(d>0){shc.style.transition='none';shc.style.transform='translate(-50%,'+d+'px)'}},{passive:true});
shc.addEventListener('touchend',e=>{if(sy===null)return;const d=e.changedTouches[0].clientY-sy;sy=null;shc.style.transition='';shc.style.transform='';if(d>120)closeSheet()});
})();
(function(){
// local price history: one point per day per item, max 30 points
const KEY='phh';let H={};try{H=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const day=()=>new Date().toISOString().slice(0,10);
function record(){if(!ALL.length)return;const d=day();let ch=false;ALL.forEach(x=>{if(x.price===null)return;const a=H[x.id]||(H[x.id]=[]);const last=a[a.length-1];if(!last||last[0]!==d){a.push([d,x.price]);if(a.length>30)a.shift();ch=true}else if(last[1]!==x.price){last[1]=x.price;ch=true}});
 if(ch){const ks=Object.keys(H);if(ks.length>600)ks.slice(0,ks.length-600).forEach(k=>delete H[k]);try{localStorage.setItem(KEY,JSON.stringify(H))}catch(e){}}}
const od3=draw;draw=function(){od3();record()};record();
let RH={};try{fetch('data/history.json?v='+Math.floor(Date.now()/3600000)).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.h)RH=j.h}).catch(()=>{})}catch(e){}
function merged(id){const m={};(H[id]||[]).forEach(p=>m[p[0]]=p[1]);(RH[id]||[]).forEach(p=>m[p[0]]=p[1]);return Object.keys(m).sort().slice(-30).map(k=>[k,m[k]])}
function spark(id){const a=merged(id);const tx=LG==='en'?{t:'Price history',s:'Tracking started. A chart appears after the price is seen on 2 different days.',lo:'Lowest seen ',now:'Now '}:{t:'تاريخ السعر',s:'بدأنا نتابع السعر. الرسم هيظهر بعد ما نشوفه في يومين مختلفين.',lo:'أقل سعر شفناه ',now:'دلوقتي '};
 if(a.length<2)return `<div class="spk"><b>${tx.t}</b><br><small>${tx.s}</small></div>`;
 const ps=a.map(p=>p[1]),mn=Math.min(...ps),mx=Math.max(...ps),r=mx-mn||1,W=300,Hh=44;
 const pts=ps.map((p,i)=>[(i/(ps.length-1))*W,Hh-4-((p-mn)/r)*(Hh-10)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const last=pts[pts.length-1];
 return `<div class="spk"><b>${tx.t}</b><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none"><defs><linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a00" stop-opacity=".35"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></linearGradient></defs><path d="${d} L${W} ${Hh} L0 ${Hh}Z" fill="url(#sg1)"/><path d="${d}" fill="none" stroke="#ff6a00" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${last[0]}" cy="${last[1]}" r="3.5" fill="#ff6a00"/></svg><small>${tx.lo}${f(mn)} · ${tx.now}${f(ps[ps.length-1])}</small></div>`}
new MutationObserver(()=>{const sb=document.querySelector('#shc .sb');if(!sb||sb.querySelector('.spk'))return;const id=(document.querySelector('#shc [data-a=fav]')||{dataset:{}}).dataset.id;if(!id)return;const x=ALL.find(u=>u.id===id);if(!x||x.price===null)return;sb.querySelector('a.btn').insertAdjacentHTML('beforebegin',spark(id))}).observe(document.getElementById('shc'),{childList:true,subtree:true});
})();
(function(){const dr=document.getElementById('dr');if(!dr||dr.querySelector('.hsig'))return;dr.insertAdjacentHTML('beforeend','<div class="hsig" aria-label="HS"><svg viewBox="0 0 120 56" width="96" height="45" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M14 8C12 20 9 36 6 49M8 30C18 24 28 22 33 21M36 6C34 20 31 36 28 50"/><path pathLength="1" d="M92 14C84 6 70 9 70 18C70 28 94 26 92 38C90 50 74 52 62 42C74 52 100 46 112 30"/></svg></div>')})();
if('serviceWorker'in navigator){document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})})}

(function(){
const ar=()=>LG!=='en';
function discChips(){const c=document.getElementById('ctl');if(!c)return;let w=document.getElementById('dch');if(!w){w=document.createElement('div');w.id='dch';c.after(w);w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;MIND=+b.dataset.m;n=BATCH;draw()})}
 const L=[0,20,30,50,70];const h=L.map(m=>`<button data-m="${m}" class="${MIND===m?'on':''}">${m?(ar()?'خصم '+m+'%+':m+'%+ off'):(ar()?'كل الخصومات':'All discounts')}</button>`).join('');if(w.dataset.h!==h+LG){w.dataset.h=h+LG;w.innerHTML=h}}
function alerts(){if(!ALL.length)return;const ids=[...DROPS].filter(i=>FAV.has(i));let b=document.getElementById('dab');
 const can='Notification'in window;const perm=can?Notification.permission:'denied';
 if(!ids.length&&perm!=='default'){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='dab';const g=document.getElementById('hot')||document.getElementById('g');document.getElementById('g').before(b);b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.a==='en'){Notification.requestPermission().then(()=>alerts())}else if(t.dataset.a==='fv'){favOnly=true;store='all';n=BATCH;draw()}})}
 let h='';if(ids.length)h+=`<div class="dr1"><span>🔔 ${ar()?ids.length+' من مفضلتك نزل سعرها':ids.length+' favorite(s) dropped in price'}</span><button data-a="fv">${ar()?'اعرضها':'View'}</button></div>`;
 if(can&&perm==='default')h+=`<div class="dr2"><span>${ar()?'فعّل تنبيهات انخفاض الأسعار للمفضلة':'Get price-drop alerts for favorites'}</span><button data-a="en">${ar()?'تفعيل':'Enable'}</button></div>`;
 if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}
 if(ids.length&&perm==='granted'&&!sessionStorage.getItem('dn')){sessionStorage.setItem('dn','1');const x=ALL.find(u=>u.id===ids[0]);const body=ar()?ids.length+' من مفضلتك نزل سعرها'+(x?': '+x.title:''):ids.length+' favorite(s) dropped'+(x?': '+x.title:'');navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification('Egypt Deals Guide',{body,icon:'icons/icon-192.png',tag:'drops'}):new Notification('Egypt Deals Guide',{body})).catch(()=>{})}}
const od5=draw;draw=function(){od5();discChips();alerts()};discChips();alerts();
})();
