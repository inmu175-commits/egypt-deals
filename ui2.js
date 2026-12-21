(function(){
const L2={ar:{home:'الرئيسية',cats:'الأقسام',coup:'كوبونات',favs:'المفضلة',acc:'حسابي',top:'أقوى العروض',stores:'المتاجر',catT:'الأقسام',all:'كل العروض',back:'رجوع',sim:'عروض مشابهة',save:'وفّرت ',err:'مقدرناش نحمّل العروض. اتأكد من النت وجرّب تاني.',retry:'جرّب تاني',empty:'مفيش نتيجة لبحثك. جرّب كلمة تانية.',all2:'الكل',reco:'ترشيحات أخرى',recoSub:'مواقع وخدمات مفيدة خارج العروض',visit:'زيارة',recent:'بحث سابق',clr:'امسح السجل',seeAll:'عرض كل النتائج',clrq:'امسح البحث',off:'مفيش نت، بنعرض آخر العروض المحفوظة',favE:'مفيش حاجة في المفضلة لسه. اضغط على القلب في أي عرض يعجبك.',favGo:'اتفرج على العروض'},
en:{home:'Home',cats:'Categories',coup:'Coupons',favs:'Favorites',acc:'Account',top:'Top deals',stores:'Stores',catT:'Categories',all:'All deals',back:'Back',sim:'Similar deals',save:'You save ',err:'Could not load deals. Check your connection and retry.',retry:'Retry',empty:'No results. Try another word.',all2:'All',reco:'Other recommendations',recoSub:'Useful sites and services beyond the deals',visit:'Visit',recent:'Recent searches',clr:'Clear history',seeAll:'See all results',clrq:'Clear search',off:'Offline: showing last saved deals',favE:'Nothing saved yet. Tap the heart on any deal you like.',favGo:'Browse the deals'}};
const l=k=>(L2[LG]||L2.ar)[k];
const IC={home:'M12 3l9 8h-3v9h-4v-6h-4v6H6v-9H3z',cats:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',coup:'M21.41 11.58l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .59 1.42l9 9a2 2 0 0 0 2.82 0l7-7a2 2 0 0 0 0-2.84zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z',favs:'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',acc:'M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-3.34 0-10 1.67-10 5v3h20v-3c0-3.33-6.66-5-10-5z',share:'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 1 0 15 5c0 .24.04.47.09.7L8.04 9.81A3 3 0 1 0 8.04 14.19l7.12 4.16c-.05.21-.08.43-.08.65a2.92 2.92 0 1 0 2.92-2.92z',rep:'M14.4 6L14 4H5v17h2v-7h5.6l.4 2h7V6z',card:'M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 6.5A1.5 1.5 0 1 1 7 8a1.5 1.5 0 0 1 1.5-1.5zM5 18l4.5-6 3.5 4.5L17 11l4 7z',phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm2 16.5h4V20h-4z',shirt:'M12 3c1.4 0 2.6.4 3.6 1.1L21 7l-3 4-2-1.2V21H8V9.8L6 11l-3-4 5.4-2.9C9.4 3.4 10.6 3 12 3z',drop:'M12 2s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z',star:'M12 2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17l-6 3.4 1.3-6.7-5-4.7 6.8-.8z',ball:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 4.5a10 10 0 0 1 0 15M18.5 4.5a10 10 0 0 0 0 15" fill="none" stroke="currentColor" stroke-width="1.8"/>',cart:'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC[k][0]==='<'?IC[k]:`<path d="${IC[k]}"/>`}</svg>`;
const CI={electronics:ic('phone'),home:ic('home'),fashion:ic('shirt'),beauty:ic('drop'),kids:ic('star'),sports:ic('ball'),grocery:ic('cart'),other:ic('coup')};
let RECO=[];
try{fetch('data/recommendations.json?v='+Math.floor(Date.now()/3600000)).then(r=>r.ok?r.json():null).then(j=>{if(Array.isArray(j)){RECO=j.filter(x=>x&&x.name&&x.url);if(RECO.length&&isHome())render()}}).catch(()=>{})}catch(e){}
const SC={jumia:'#f68b1e',amazon:'#ff9900',noon:'#f2c700',temu:'#fb7701',aliexpress:'#e43225',alibaba:'#ff6a00'};
const q=s=>document.querySelector(s);
// structure
const hdr=q('header'),inp=$('q');
const h1=q('header h1');if(h1&&!h1.querySelector('img'))h1.insertAdjacentHTML('afterbegin','<img src="icons/icon-192.png" alt="">');
const w=document.createElement('div');w.id='sw';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
// suggestions live outside the header: header has overflow:hidden, which used to clip the panel
const sgd=document.createElement('div');sgd.id='sg';document.body.appendChild(sgd);
const home=document.createElement('div');home.id='home';$('lab').after(home);
$('g').innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div>';
document.body.insertAdjacentHTML('beforeend','<nav id="tabs"></nav><div id="sh"><div id="shc"></div></div><div id="err" hidden></div>');
$('g').after($('err'));
const tabs=$('tabs'),sh=$('sh'),shc=$('shc');
const TIC={
home:'<path d="M12 2.8 2.6 11.2a1 1 0 0 0 .7 1.8H5v7a1.4 1.4 0 0 0 1.4 1.4h11.2A1.4 1.4 0 0 0 19 20v-7h1.7a1 1 0 0 0 .7-1.8z" fill="#FFC53D"/><path d="M12 2.8 2.6 11.2a1 1 0 0 0 .7 1.8h17.4a1 1 0 0 0 .7-1.8z" fill="#FF6A00"/><rect x="9.6" y="14.2" width="4.8" height="8" rx="1.2" fill="#fff"/>',
cats:'<rect x="3" y="3" width="8.6" height="8.6" rx="2.4" fill="#FF6A00"/><rect x="12.4" y="3" width="8.6" height="8.6" rx="2.4" fill="#2DB67D"/><rect x="3" y="12.4" width="8.6" height="8.6" rx="2.4" fill="#3B82F6"/><rect x="12.4" y="12.4" width="8.6" height="8.6" rx="2.4" fill="#F5B301"/>',
coup:'<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5V10a2 2 0 0 0 0 4v2.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5V14a2 2 0 0 0 0-4z" fill="#FF6A00"/><path d="M14.5 6v12" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2" fill="none"/><path d="M7 14.5l4-5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="7.3" cy="10" r="1.2" fill="#fff"/><circle cx="10.7" cy="14" r="1.2" fill="#fff"/>',
favs:'<path d="M12 21.2C6 16.6 2.6 13.4 2.6 9.3A5 5 0 0 1 7.6 4.3c1.7 0 3.4.9 4.4 2.4 1-1.5 2.7-2.4 4.4-2.4a5 5 0 0 1 5 5c0 4.1-3.4 7.3-9.4 11.9z" fill="#F43F5E"/><path d="M6.4 8.2a2.6 2.6 0 0 1 2.2-1.6" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
acc:'<circle cx="12" cy="8" r="4.4" fill="#3B82F6"/><path d="M3.8 21c.4-4.4 3.9-6.8 8.2-6.8s7.8 2.4 8.2 6.8a1 1 0 0 1-1 1.1H4.8a1 1 0 0 1-1-1.1z" fill="#60A5FA"/>'};
function tabsHtml(a){return [['home'],['cats'],['coup'],['favs'],['acc']].map(([k])=>`<button data-k="${k}" class="${a===k?'on':''}" aria-current="${a===k?'page':'false'}"><i><svg class="ic tic" viewBox="0 0 24 24" aria-hidden="true">${TIC[k]}</svg></i><em>${l(k)}</em></button>`).join('')}
function isHome(){return store==='all'&&cat==='all'&&!qs&&!favOnly&&!coupView}
function dotd(){const now=new Date(Date.now()+72e5),day=Math.floor(now.getTime()/864e5);
 const E=ALL.filter(x=>!x.ph&&x.price!==null&&x.disc>=25&&x.disc<=90&&x.img&&parseFloat(x.stars||0)>=4&&!(x.exp&&Date.parse(x.exp)<Date.now())).sort((a,b)=>(b.disc*(1+(parseFloat(b.stars)||3.5)/10))-(a.disc*(1+(parseFloat(a.stars)||3.5)/10))||(a.id<b.id?-1:1)).slice(0,30);
 if(!E.length)return '';const x=E[day%E.length],ar=LG==='ar';
 return `<div class="dd hb" tabindex="0" role="button" data-id="${esc(x.id)}" style="--bgi:url('${esc(x.img)}')"><img src="${esc(x.img)}" alt=""><div><span class="ddt">${ar?'صفقة النهارده':'Deal of the day'}</span><b>${esc(title(x))}</b><em>-${x.disc}%</em><span>${f(x.price)} ${esc(x.cur||'ج.م')}${x.was?` <s>${f(x.was)}</s>`:''}</span><small>${ar?'بتتغير كل يوم':'Changes daily'}</small></div></div>`}
function picksHtml(){const day=Math.floor((Date.now()+72e5)/864e5),dd=dotd().match(/data-id="([^"]*)"/),skip=dd?dd[1]:'';
 const E=ALL.filter(x=>x.id!==skip&&!x.ph&&x.price!==null&&x.price>=30&&x.img&&x.disc>=30&&x.disc<=85&&x.was>x.price&&(!x.stars||parseFloat(x.stars)>=4)&&!(x.exp&&Date.parse(x.exp)<Date.now())).sort((a,b)=>(b.disc*(1+(parseFloat(b.stars)||3.5)/10))-(a.disc*(1+(parseFloat(a.stars)||3.5)/10))||(a.id<b.id?-1:1)).slice(0,40);
 if(E.length<4)return '';const cnt={},P=[];for(let k=0;k<E.length&&P.length<8;k++){const x=E[(k+day*3)%E.length];if(P.includes(x)||(cnt[x.store]||0)>=2)continue;cnt[x.store]=(cnt[x.store]||0)+1;P.push(x)}
 const ar=LG!=='en';
 return `<div class="sec sec2"><span>${ar?'ترشيحاتنا':'Our picks'}</span><small class="recoSub">${ar?'أقوى خصومات مقارنة بالسعر السابق':'Biggest drops vs the previous price'}</small></div><div class="picks">${P.map(x=>`<div class="pk" tabindex="0" role="button" data-id="${esc(x.id)}"><div class="pi"><img src="${esc(x.img)}" alt="" loading="lazy"><em>-${x.disc}%</em></div><b>${esc(title(x))}</b><span>${f(x.price)} ${esc(x.cur||'ج.م')}${x.stars?' · ★ '+esc(x.stars):''}</span></div>`).join('')}</div>`}
function inviteHtml(){const ar=LG!=='en';return `<div class="inv"><b>${ar?'عجبك التطبيق؟ ابعته لصحابك':'Like the app? Share it'}</b><span>${ar?'عروض مصر في مكان واحد: جوميا ونون وأمازون وعلي إكسبريس':'Egypt deals in one place: Jumia, Noon, Amazon, AliExpress'}</span><div class="ivr"><button class="invb" data-k="wa">WhatsApp</button><button class="invb" data-k="fb">Facebook</button><button class="invb" data-k="cp">${ar?'نسخ الرابط':'Copy link'}</button></div></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('.invb');if(!b)return;const u='https://inmu175-commits.github.io/egypt-deals/',ar=LG!=='en',tx=ar?'لقيت تطبيق بيجمّع عروض وخصومات جوميا ونون وأمازون في مكان واحد، جربه: ':'Found an app collecting Egypt deals in one place: ';
 try{if(typeof track==='function')track('share_app_'+b.dataset.k)}catch(_){}
 if(b.dataset.k==='wa')window.open('https://wa.me/?text='+encodeURIComponent(tx+u),'_blank','noopener');
 else if(b.dataset.k==='fb')window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u),'_blank','noopener');
 else{try{await navigator.clipboard.writeText(u);b.textContent=ar?'تم النسخ ✓':'Copied ✓'}catch(_){prompt('',u)}}});
function heroHtml(){const H=ALL.filter(x=>!x.ph&&x.price!==null&&x.disc&&x.img).sort((a,b)=>b.disc-a.disc).slice(0,7);
 return `<div class="hero" id="hero">${H.map(x=>`<div class="hb" tabindex="0" role="button" data-id="${esc(x.id)}" style="animation-delay:${H.indexOf(x)*60}ms"><img src="${esc(x.img)}" alt=""><div><span>${esc(sname(S.find(s=>s.id===x.store)||{})||'')}</span><b>${esc(title(x))}</b><em>-${x.disc}%</em><span>${f(x.price)} ${esc(x.cur||'ج.م')}</span></div></div>`).join('')}</div><div class="dots" id="dots">${H.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`}
function catsHtml(){const cs=C.filter(c=>ALL.some(x=>x.cat===c.id));return `<div class="cats">${cs.map(c=>`<button class="cg ${cat===c.id?'on':''}" aria-pressed="${cat===c.id}" data-c="${c.id}"><i>${CI[c.id]||ic('coup')}</i>${esc(cname(c))}</button>`).join('')}</div>`}
function storesHtml(){return `<div class="stores">${S.map(s=>`<button class="stl ${store===s.id?'on':''}" aria-pressed="${store===s.id}" data-s="${s.id}"><i style="background:${SC[s.id]||'#555'};${s.id==='noon'?'color:#222':''}">${esc((SE[s.id]||s.name||'?')[0])}</i>${esc(sname(s))}</button>`).join('')}</div>`}
function recoHtml(){return `<div class="reco">${RECO.map(r=>`<div class="rc"><img src="${esc(r.logo||'icons/icon-192.png')}" alt="" loading="lazy"><b>${esc(r.name)}</b><p>${esc(r.description||'')}</p>${r.reward?`<span class="rw">${esc(r.reward)}</span>`:''}<a href="${esc(r.url)}" target="_blank" rel="sponsored noopener">${l('visit')}</a></div>`).join('')}</div>`}
function render(){
 const act=coupView?'coup':favOnly?'favs':isHome()?'home':'';tabs.innerHTML=tabsHtml(act);
 if(isHome()){const hh=`${dotd()?'<div class="ddw">'+dotd()+'</div>':''}${heroHtml()}${picksHtml()}<div class="sec">${l('stores')}</div>${storesHtml()}${RECO.length?`<div class="recoWrap"><div class="sec recoH"><span>${l('reco')}<small class="recoSub">${l('recoSub')}</small></span></div>${recoHtml()}</div>`:''}<div class="sec">${l('catT')}</div>${catsHtml()}${inviteHtml()}<div class="sec">${l('all')}</div>`;if(window.__hh!==hh||!home.children.length){window.__hh=hh;home.innerHTML=hh;startHero()}}
 else{window.__hh=null;const cs=C.find(c=>c.id===cat),ss=S.find(s=>s.id===store);const ttl=coupView?l('coup'):favOnly?l('favs'):qs?qs:[ss?sname(ss):'',cs?cname(cs):''].filter(Boolean).join(' · ')||l('all');
  home.innerHTML=`<div class="fbar"><button id="bk">${LG==='ar'?'→':'←'}</button><span>${esc(ttl)}</span></div>${store!=='all'||cat!=='all'?'':''}${(store!=='all')?catsHtml():''}`}
 $('ctl').style.display=coupView?'none':'';
 if(qs){$('empty').innerHTML='<div>'+esc(l('empty'))+'</div><button class="lnk" id="clrq" style="margin-top:10px">'+esc(l('clrq'))+'</button>'}
 else if(favOnly&&!coupView){$('empty').innerHTML='<div>'+esc(l('favE'))+'</div><button class="lnk" id="clrf" style="margin-top:10px">'+esc(l('favGo'))+'</button>'}
 else $('empty').textContent=t('empty');
}
let HT=null;function startHero(){clearInterval(HT);const h=$('hero');if(!h||!h.children.length)return;let i=0;const d=[...$('dots').children];
 h.onscroll=()=>{const k=Math.round(Math.abs(h.scrollLeft)/(h.children[0].offsetWidth+12));d.forEach((e,j)=>e.classList.toggle('on',j===k));i=k};
 HT=setInterval(()=>{if(!document.contains(h)||document.hidden)return;i=(i+1)%h.children.length;const c=h.children[i],hr=h.getBoundingClientRect(),cr=c.getBoundingClientRect();h.scrollTo({left:h.scrollLeft+(cr.left-hr.left)-(hr.width-cr.width)/2,behavior:'smooth'})},4200)}
const od=draw;draw=function(){od();render();try{netbar()}catch(e){}$('g').classList.remove('fx');void $('g').offsetWidth;ER(false);if(!window.__dl&&ALL.length){window.__dl=1;const dp=new URLSearchParams(location.search).get('d');if(dp&&ALL.some(u=>u.id===dp))openSheet(dp)}};
function ER(on){const e=$('err');e.hidden=!on;if(on)e.innerHTML='<div>'+l('err')+'</div><button id="rt">'+l('retry')+'</button>'}
setTimeout(()=>{if(!ALL.length){$('g').innerHTML='';ER(true);const r=$('rt');if(r)r.onclick=()=>{$('g').innerHTML='<div class="sk"></div><div class="sk"></div>';ER(false);load(true)}}},9000);
// navigation
function go(fn){fn();n=BATCH;draw();scrollTo({top:0,behavior:'smooth'})}
home.addEventListener('click',e=>{const s=e.target.closest('[data-s]'),c=e.target.closest('[data-c]'),h=e.target.closest('.hb,.pk'),b=e.target.closest('#bk');
 if(s)go(()=>{store=store===s.dataset.s?'all':s.dataset.s});else if(c)go(()=>{cat=cat===c.dataset.c?'all':c.dataset.c});else if(h)openSheet(h.dataset.id);else if(b)go(()=>{store='all';cat='all';qs='';inp.value='';favOnly=false;coupView=false})});
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
 if(k==='home')go(()=>{store='all';cat='all';qs='';inp.value='';favOnly=false;coupView=false});
 if(k==='cats'){go(()=>{store='all';cat='all';qs='';favOnly=false;coupView=false});setTimeout(()=>{const c=q('.cats');if(c)c.scrollIntoView({behavior:'smooth',block:'center'})},150)}
 if(k==='coup')go(()=>{coupView=true;favOnly=false});
 if(k==='favs')go(()=>{favOnly=true;coupView=false;store='all'});
 if(k==='acc')openMenu()});
// search suggestions: normalized matching + recent searches
const NZ2=s=>typeof NZ==='function'?NZ(s):String(s).toLowerCase();
const RKEY='rs';
const recents=()=>{try{const a=JSON.parse(localStorage.getItem(RKEY)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.trim()).slice(0,5):[]}catch(e){return[]}};
function saveRecent(v){v=String(v||'').trim();if(v.length<2)return;const a=recents().filter(x=>NZ2(x)!==NZ2(v));a.unshift(v.slice(0,60));try{localStorage.setItem(RKEY,JSON.stringify(a.slice(0,5)))}catch(e){}}
const CLK='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>';
function sgHtml(v){
 if(!v){const r=recents();if(!r.length)return '';
  return `<div class="sgh">${esc(l('recent'))}</div>`+r.map(q2=>`<button data-q="${esc(q2)}">${CLK}<span>${esc(q2)}</span></button>`).join('')+`<button class="sgc" data-clr="1">${esc(l('clr'))}</button>`}
 const n=NZ2(v),M=n?ALL.filter(x=>NZ2(x.title+' '+x.tar+' '+x.ten).includes(n)):[];
 const rows=M.slice(0,5).map(x=>`<button data-id="${esc(x.id)}"><img src="${esc(x.img)}" alt=""><span>${esc(title(x)).slice(0,70)}</span></button>`);
 const more=M.length>5?`<button class="sga" data-all="1">${esc(l('seeAll'))} (${M.length})</button>`:(M.length?`<button class="sga" data-all="1">${esc(l('seeAll'))}</button>`:'');
 return rows.join('')+more;
}
function sgPos(){const g=$('sg');if(!g.classList.contains('show'))return;const r=inp.getBoundingClientRect();g.style.top=(r.bottom+6)+'px';g.style.left=r.left+'px';g.style.width=r.width+'px'}
function sgDraw(){const g=$('sg'),h=sgHtml(inp.value.trim());g.innerHTML=h;const on=!!h;g.classList.toggle('show',on);inp.setAttribute('aria-expanded',on?'true':'false');if(on)sgPos()}
addEventListener('scroll',sgPos,{passive:true});addEventListener('resize',sgPos);
inp.addEventListener('input',sgDraw);
inp.addEventListener('focus',()=>{if(!inp.value.trim())sgDraw()});
inp.addEventListener('keydown',e=>{if(e.key==='Enter'){saveRecent(inp.value);$('sg').classList.remove('show');inp.setAttribute('aria-expanded','false')}});
$('sg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=$('sg');
 if(b.dataset.id){g.classList.remove('show');saveRecent(inp.value);openSheet(b.dataset.id);return}
 if(b.dataset.q!==undefined){inp.value=b.dataset.q;g.classList.remove('show');inp.dispatchEvent(new Event('input'));inp.blur();return}
 if(b.dataset.all){saveRecent(inp.value);g.classList.remove('show');inp.blur();return}
 if(b.dataset.clr){try{localStorage.removeItem(RKEY)}catch(e){}sgDraw();return}});
document.addEventListener('click',e=>{if(!e.target.closest('#sw')&&!e.target.closest('#sg')){$('sg').classList.remove('show');inp.setAttribute('aria-expanded','false')}});
// offline banner
function netbar(){const off=!navigator.onLine;let b=$('nbar');
 if(!b){if(!off)return;b=document.createElement('div');b.id='nbar';b.setAttribute('role','status');b.setAttribute('aria-live','polite');document.body.appendChild(b)}
 b.textContent=off?l('off'):'';b.classList.toggle('show',off)}
addEventListener('online',()=>{netbar();try{if(!ALL.length&&typeof load==='function')load(true)}catch(e){}});
addEventListener('offline',netbar);
netbar();
document.addEventListener('click',e=>{if(e.target.closest('#clrq')){inp.value='';inp.dispatchEvent(new Event('input'));inp.focus();return}
 if(e.target.closest('#clrf')){favOnly=false;coupView=false;store='all';cat='all';qs='';inp.value='';n=BATCH;draw()}});
// sheet
let CUR=null;
// the date a price was last actually read, shown next to the price so a stale price reads as stale
function seenTxt(d){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d||''));if(!m)return '';
 const arM=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
 const enM=['January','February','March','April','May','June','July','August','September','October','November','December'];
 const i=parseInt(m[2],10)-1, y=m[1], day=parseInt(m[3],10);
 return LG==='en'?('Price last checked: '+day+' '+enM[i]+' '+y):('آخر تأكيد للسعر: '+day+' '+arM[i]+' '+y)}
function openSheet(id){const x=ALL.find(u=>u.id===id);if(!x)return;CUR=id;const s=S.find(u=>u.id===x.store)||{},aff=x.aff;
 const sv=x.disc&&x.was&&x.price!==null&&x.was>x.price?f(x.was-x.price)+' '+(x.cur||'ج.م'):'';
 const sim=ALL.filter(u=>u.cat===x.cat&&u.id!==x.id&&u.img).slice(0,8);
 shc.innerHTML=`<div class="grab"></div><div class="sim"><img src="${esc(x.img)}" alt="">${x.disc?`<span class="rib">-${x.disc}%</span>`:''}<button class="hrt" data-a="fav" data-id="${esc(x.id)}" aria-label="fav">${FAV.has(x.id)?(window.IC?IC.heart:'♥'):(window.IC?IC.heartO:'♡')}</button></div>
 <div class="sb"><div class="cc">${esc(sname(s)||'')} · ${x.country?esc(x.country):(s.group==='global'?GLB+esc(t('cGl')):FLG+esc(t('cEg')))}</div><h2>${esc(title(x))}</h2>
 <div class="pr">${x.price===null?`<span>${t('see')}</span>`:`<span class="big">${f(x.price)} ${esc(x.cur||'ج.م')}</span>`}${x.was?`<s>${f(x.was)}</s>`:''}</div>${x.seen&&x.price!==null?`<div style="font-size:12px;color:#777;margin:-2px 0 6px">${seenTxt(x.seen)}</div>`:''}${sv?`<div class="sv">${l('save')}${sv}</div>`:''}${x.exp?`<div class="exp">${t('ends')}${left(x.exp)}</div>`:''}
 <a class="btn ${aff?'':'plain'}" href="${esc(x.link)}" target="_blank" rel="noopener sponsored">${t('open')}${esc(sname(s)||'')}</a><div class="nt">${aff?t('aff'):t('plain')}</div>
 <div class="sa"><button data-a="cmp" data-id="${esc(x.id)}" class="${CMP.has(x.id)?'on':''}">${CMP.has(x.id)?(LG==='en'?'In compare':'في المقارنة'):(LG==='en'?'Compare':'قارن')}</button><button data-a="shr" data-id="${esc(x.id)}" aria-label="share">${ic('share')}</button><button data-a="crd" data-id="${esc(x.id)}" aria-label="share card">${ic('card')}</button><button data-a="tr" data-id="${esc(x.id)}">${TR[x.id]?t('trOn'):t('tr')}</button><button data-a="rep" data-id="${esc(x.id)}" aria-label="report">${ic('rep')}</button></div></div>
 ${sim.length?`<div class="sec">${l('sim')}</div><div class="simr">${sim.map(u=>`<div data-sim="${esc(u.id)}"><img src="${esc(u.img)}" alt=""><b>${u.price!==null?f(u.price):''}</b></div>`).join('')}</div>`:''}`;
 sh.classList.add('show');requestAnimationFrame(()=>sh.classList.add('in'));document.body.style.overflow='hidden';if(history.pushState)history.pushState({sh:1},'')}
function closeSheet(pop){sh.classList.remove('in');document.body.style.overflow='';setTimeout(()=>sh.classList.remove('show'),250)}
function rrp(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function wrapT(g,txt,cx,y,mw,lh){const lines=[];let line='';txt.split(/\s+/).forEach(w=>{const t2=line?line+' '+w:w;if(g.measureText(t2).width>mw&&line){lines.push(line);line=w}else line=t2});if(line)lines.push(line);lines.slice(0,2).forEach((l2,i)=>g.fillText(l2,cx,y+i*lh));return y+Math.min(lines.length,2)*lh}
async function shareCard(id){const x=ALL.find(u=>u.id===id);if(!x)return;const s=S.find(u=>u.id===x.store)||{};track('share_card',id);
 const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.textAlign='center';g.direction='rtl';
 g.fillStyle='#f8f1e3';g.fillRect(0,0,W,H);
 g.fillStyle='#FF6A00';g.fillRect(0,0,W,130);
 g.fillStyle='#fff';g.font='bold 46px Cairo,Arial';g.fillText('Egypt Deals Guide · دليل عروض مصر',W/2,84);
 g.fillStyle='#fff';rrp(g,90,170,900,620,28);g.fill();
 const loadIm=u=>new Promise((res,rej)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=rej;i.src=u});
 let im=null;try{im=await loadIm(x.img)}catch(e){try{im=await loadIm('https://images.weserv.nl/?url='+encodeURIComponent(String(x.img||'').replace(/^https?:\/\//,''))+'&w=800&h=800&fit=inside')}catch(e2){}}
 if(im){const sc=Math.min(820/im.width,560/im.height),dw=im.width*sc,dh=im.height*sc;g.drawImage(im,90+(900-dw)/2,170+(620-dh)/2,dw,dh)}
 else{g.fillStyle='#FF6A00';g.font='bold 200px Arial';g.direction='ltr';g.fillText('%',W/2,600)}
 let lg=null;try{lg=await loadIm('icons/icon-512.png')}catch(e){}
 if(x.disc){g.fillStyle='#e11d48';rrp(g,W-320,200,190,80,20);g.fill();g.fillStyle='#fff';g.font='bold 44px Cairo,Arial';g.direction='ltr';g.fillText('-'+x.disc+'%',W-225,255);g.direction='rtl'}
 let y=880;g.fillStyle='#1b1b1b';g.font='bold 44px Cairo,Arial';y=wrapT(g,title(x),W/2,y,920,56)+24;
 if(x.price!==null){g.font='bold 72px Cairo,Arial';g.fillStyle='#d84f00';g.fillText(f(x.price)+' '+(x.cur||'ج.م'),W/2,y+30);y+=70;
  if(x.was&&x.was>x.price){g.font='38px Cairo,Arial';g.fillStyle='#999';const t2=f(x.was)+' '+(x.cur||'ج.م'),w2=g.measureText(t2).width;g.fillText(t2,W/2,y+30);g.strokeStyle='#999';g.lineWidth=3;g.beginPath();g.moveTo(W/2-w2/2,y+18);g.lineTo(W/2+w2/2,y+18);g.stroke();y+=60}}
 y=Math.max(y+30,1060);
 g.fillStyle='#555';g.font='36px Cairo,Arial';g.fillText(sname(s)||'',W/2,y);
 if(lg)g.drawImage(lg,W/2-52,H-150,104,104);else{g.fillStyle='#FF6A00';rrp(g,W/2-52,H-150,104,104,26);g.fill();g.fillStyle='#fff';g.font='bold 64px Arial';g.fillText('%',W/2,H-76)}
 g.fillStyle='#8a6d3b';g.font='30px Cairo,Arial';g.fillText('inmu175-commits.github.io/egypt-deals',W/2,H-14);
 cv.toBlob(async bl=>{if(!bl)return;const fl=new File([bl],'deal-'+x.id+'.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[fl]})){try{await navigator.share({files:[fl],title:title(x)})}catch(e){}}
  else{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fl.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}},'image/png')}
sh.addEventListener('click',e=>{if(e.target===sh){closeSheet();return}const m=e.target.closest('[data-sim]');if(m){openSheet(m.dataset.sim);shc.scrollTop=0;return}
 const b=e.target.closest('button[data-a]');if(b){const a=b.dataset.a;if(a==='crd'){shareCard(b.dataset.id);return}if(a==='cmp'){const on=cmpToggle(b.dataset.id);b.className=on?'on':'';b.textContent=on?(LG==='en'?'In compare':'في المقارنة'):(LG==='en'?'Compare':'قارن');return}$('g').onclick({target:b});if(a==='fav'){b.innerHTML=FAV.has(b.dataset.id)?(window.IC?IC.heart:'♥'):(window.IC?IC.heartO:'♡')}if(a==='rep')closeSheet()}});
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
const KEY='phk';let H={};try{H=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const day=()=>new Date().toISOString().slice(0,10);
function record(){if(!ALL.length)return;const d=day();let ch=false;ALL.forEach(x=>{if(x.price===null||!x.key)return;const a=H[x.key]||(H[x.key]=[]);const last=a[a.length-1];if(!last||last[0]!==d){a.push([d,x.price]);if(a.length>30)a.shift();ch=true}else if(last[1]!==x.price){last[1]=x.price;ch=true}});
 if(ch){const ks=Object.keys(H);if(ks.length>600)ks.slice(0,ks.length-600).forEach(k=>delete H[k]);try{localStorage.setItem(KEY,JSON.stringify(H))}catch(e){}}}
const od3=draw;draw=function(){od3();record()};record();
let RH={};try{fetch('data/history.json?v='+Math.floor(Date.now()/3600000)).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.h&&j.keyed_by==='key')RH=j.h;try{if(window.lowestFor)draw()}catch(e){}}).catch(()=>{})}catch(e){}
function merged(id){const m={};(H[id]||[]).forEach(p=>m[p[0]]=p[1]);(RH[id]||[]).forEach(p=>m[p[0]]=p[1]);return Object.keys(m).sort().slice(-30).map(k=>[k,m[k]])}
window.low30=function(id){try{const it=ALL.find(u=>u.id===id);if(!it||it.price===null||!it.key)return null;const a=merged(it.key);if(a.length<3)return null;let mn=Infinity,when=null;a.forEach(p=>{if(p[1]<mn){mn=p[1];when=p[0]}});const last=a[a.length-1][0];return {atLow:it.price<=mn+0.01,when:when,last:last,min:mn,days:a.length}}catch(e){return null}};
window.lowestFor=function(id){try{const it=ALL.find(u=>u.id===id);if(!it||it.price===null||!it.key)return false;const a=merged(it.key);if(a.length<3)return false;let mn=Infinity;a.forEach(p=>{if(p[1]<mn)mn=p[1]});return it.price<=mn+0.01}catch(e){return false}};
function spark(id){const it=ALL.find(u=>u.id===id);const a=it&&it.key?merged(it.key):[];const tx=LG==='en'?{t:'Price history',s:'Tracking started. A chart appears after the price is seen on 2 different days.',lo:'Lowest seen ',now:'Now '}:{t:'تاريخ السعر',s:'بدأنا نتابع السعر. الرسم هيظهر بعد ما نشوفه في يومين مختلفين.',lo:'أقل سعر شفناه ',now:'دلوقتي '};
 if(a.length<2)return `<div class="spk"><b>${tx.t}</b><br><small>${tx.s}</small></div>`;
 const ps=a.map(p=>p[1]),mn=Math.min(...ps),mx=Math.max(...ps),r=mx-mn||1,W=300,Hh=44;
 if(mx===mn&&mn>0){const n=a.length;return `<div class="spk"><b>${tx.t}</b><br><small>${LG==='en'?'Price unchanged for '+n+' days of tracking: '+f(mn):'السعر ثابت طول '+n+' يوم متابعة: '+f(mn)}</small></div>`}
 if(mn<=0||mx/mn>3)return `<div class="spk"><b>${tx.t}</b><br><small>${LG==='en'?'Price history is being verified for this item.':'بنراجع تاريخ السعر للمنتج ده.'}</small></div>`;
 const pts=ps.map((p,i)=>[(i/(ps.length-1))*W,Hh-4-((p-mn)/r)*(Hh-10)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const last=pts[pts.length-1];
 return `<div class="spk"><b>${tx.t}</b><svg viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none"><defs><linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a00" stop-opacity=".35"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></linearGradient></defs><path d="${d} L${W} ${Hh} L0 ${Hh}Z" fill="url(#sg1)"/><path d="${d}" fill="none" stroke="#ff6a00" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${last[0]}" cy="${last[1]}" r="3.5" fill="#ff6a00"/></svg><small>${tx.lo}${f(mn)} · ${tx.now}${f(ps[ps.length-1])}</small></div>`}
new MutationObserver(()=>{const sb=document.querySelector('#shc .sb');if(!sb||sb.querySelector('.spk'))return;const id=(document.querySelector('#shc [data-a=fav]')||{dataset:{}}).dataset.id;if(!id)return;const x=ALL.find(u=>u.id===id);if(!x||x.price===null)return;sb.querySelector('a.btn').insertAdjacentHTML('beforebegin',spark(id))}).observe(document.getElementById('shc'),{childList:true,subtree:true});
})();
(function(){const dr=document.getElementById('dr');if(!dr||dr.querySelector('.hsig'))return;dr.insertAdjacentHTML('beforeend','<div class="hsig" aria-label="HS"><svg viewBox="-10 -34 104 52" width="132" height="66"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#c8923a" stop-opacity="0"/><stop offset=".25" stop-color="#d9a441"/><stop offset=".8" stop-color="#b9792a"/><stop offset="1" stop-color="#b9792a" stop-opacity="0"/></linearGradient></defs><g fill="#c8923a" class="hsg"><path d="M-0.15000000000000002 6.7Q-1.7000000000000002 6.7 -2.9250000000000003 5.925000000000001Q-4.15 5.15 -4.55 3.6Q-4.6000000000000005 3.5 -4.6000000000000005 3.35Q-4.6000000000000005 3.2 -4.6000000000000005 3.1Q-4.6000000000000005 2.35 -4.25 2.35Q-3.95 2.35 -3.7 3.3000000000000003Q-3.25 4.55 -2.225 4.925000000000001Q-1.2000000000000002 5.300000000000001 -0.05 5.300000000000001Q2.1 5.300000000000001 4.1000000000000005 3.9250000000000007Q6.1000000000000005 2.5500000000000003 7.825000000000001 0.32500000000000007Q9.55 -1.9000000000000001 10.975000000000001 -4.45Q12.4 -7.0 13.45 -9.375Q14.5 -11.75 15.15 -13.4Q14.5 -13.5 13.850000000000001 -13.525Q13.200000000000001 -13.55 12.55 -13.600000000000001Q12.200000000000001 -13.600000000000001 11.900000000000002 -13.625Q11.600000000000001 -13.65 11.25 -13.65Q9.65 -13.65 8.075 -13.325Q6.5 -13.0 5.275 -12.125Q4.05 -11.25 3.45 -9.55Q3.2 -8.950000000000001 3.2 -8.5Q3.2 -8.1 3.45 -7.6000000000000005Q3.6 -7.4 3.6 -7.2Q3.6 -6.800000000000001 3.1 -6.800000000000001Q2.75 -6.800000000000001 2.5500000000000003 -7.15Q2.3000000000000003 -7.7 2.1500000000000004 -8.525Q2.0 -9.35 2.0500000000000003 -10.25Q2.25 -12.55 3.275 -13.775Q4.3 -15.0 5.875 -15.45Q7.45 -15.9 9.25 -15.9Q10.9 -15.9 12.55 -15.7Q14.200000000000001 -15.5 15.850000000000001 -15.25Q16.7 -17.5 17.4 -19.725Q18.1 -21.950000000000003 18.7 -23.85Q17.3 -22.55 15.525 -21.9Q13.75 -21.25 12.200000000000001 -21.05H12.15Q11.700000000000001 -21.05 11.700000000000001 -21.400000000000002Q11.700000000000001 -21.85 12.3 -21.900000000000002Q13.75 -22.05 15.25 -23.025Q16.75 -24.0 18.075000000000003 -25.525Q19.400000000000002 -27.05 20.150000000000002 -28.85Q20.25 -29.1 20.85 -29.275000000000002Q21.450000000000003 -29.450000000000003 22.05 -29.450000000000003Q22.6 -29.450000000000003 23.0 -29.300000000000004Q23.400000000000002 -29.150000000000002 23.3 -28.85Q22.35 -26.450000000000003 20.950000000000003 -22.725Q19.55 -19.0 17.8 -14.850000000000001Q20.85 -14.25 23.900000000000002 -13.55Q26.950000000000003 -12.850000000000001 29.8 -12.5Q30.8 -14.65 31.85 -16.8Q32.9 -18.95 33.75 -21.200000000000003Q34.0 -21.700000000000003 34.05 -22.050000000000004Q34.1 -22.400000000000002 34.1 -22.6Q34.1 -22.85 34.075 -22.975Q34.050000000000004 -23.1 34.0 -23.200000000000003Q34.050000000000004 -23.8 34.6 -24.8Q35.15 -25.8 36.05 -26.8Q36.95 -27.8 38.0 -28.475Q39.050000000000004 -29.150000000000002 40.0 -29.150000000000002Q40.300000000000004 -29.150000000000002 41.050000000000004 -28.925000000000004Q41.800000000000004 -28.700000000000003 42.45 -28.225Q43.1 -27.75 43.050000000000004 -26.950000000000003Q42.900000000000006 -27.0 42.72500000000001 -27.1Q42.550000000000004 -27.200000000000003 42.45 -27.200000000000003Q41.35 -27.200000000000003 40.1 -26.0Q38.85 -24.8 37.6 -22.9Q36.35 -21.0 35.225 -18.925Q34.1 -16.85 33.25 -15.075000000000001Q32.4 -13.3 31.950000000000003 -12.3Q32.800000000000004 -12.3 33.95 -12.450000000000001Q35.1 -12.600000000000001 36.150000000000006 -12.975000000000001Q37.2 -13.350000000000001 37.7 -14.100000000000001Q37.85 -14.3 38.0 -14.3Q38.2 -14.3 38.300000000000004 -14.075000000000001Q38.400000000000006 -13.850000000000001 38.2 -13.55Q37.6 -12.600000000000001 36.400000000000006 -12.125Q35.2 -11.65 33.900000000000006 -11.525Q32.6 -11.4 31.55 -11.4Q31.05 -10.200000000000001 30.5 -8.600000000000001Q29.950000000000003 -7.0 29.575000000000003 -5.4Q29.200000000000003 -3.8000000000000003 29.200000000000003 -2.5500000000000003Q29.200000000000003 -1.6 29.525000000000002 -0.9750000000000001Q29.85 -0.35000000000000003 30.650000000000002 -0.35000000000000003Q31.700000000000003 -0.35000000000000003 33.1 -1.225Q34.5 -2.1 35.875 -3.4000000000000004Q37.25 -4.7 38.425 -5.975Q39.6 -7.25 40.2 -8.05Q40.300000000000004 -8.15 40.5 -8.15Q40.650000000000006 -8.15 40.775000000000006 -8.025Q40.900000000000006 -7.9 40.800000000000004 -7.6000000000000005Q40.7 -7.4 39.85 -6.25Q39.0 -5.1000000000000005 37.5 -3.5Q36.1 -1.9000000000000001 34.175 -0.65Q32.25 0.6000000000000001 30.05 0.6000000000000001Q28.35 0.6000000000000001 27.700000000000003 -0.44999999999999996Q27.05 -1.5 27.05 -2.95Q27.05 -4.55 27.55 -6.300000000000001Q28.05 -8.05 28.400000000000002 -9.0Q28.650000000000002 -9.65 28.925000000000004 -10.275Q29.200000000000003 -10.9 29.450000000000003 -11.55Q26.3 -11.8 23.25 -12.3Q20.200000000000003 -12.8 17.1 -13.15Q16.25 -11.3 15.025 -8.725000000000001Q13.8 -6.15 12.200000000000001 -3.475Q10.600000000000001 -0.8 8.675 1.525Q6.75 3.85 4.525 5.275Q2.3000000000000003 6.7 -0.15000000000000002 6.7Z"/><path d="M51.65 1.7000000000000002Q48.15 1.7000000000000002 46.15 0.5250000000000001Q44.15 -0.65 44.15 -2.8000000000000003Q44.15 -5.0 45.45 -6.875Q46.75 -8.75 48.825 -10.125Q50.9 -11.5 53.175 -12.275Q55.45 -13.05 57.4 -13.05Q58.4 -13.05 58.4 -12.75Q58.4 -12.3 57.35 -12.3Q55.5 -12.3 53.325 -11.4Q51.15 -10.5 49.45 -8.9Q48.1 -7.7 47.425 -6.475Q46.75 -5.25 46.75 -4.2Q46.75 -2.6500000000000004 48.2 -1.6250000000000002Q49.65 -0.6000000000000001 52.55 -0.6000000000000001Q54.25 -0.6000000000000001 56.0 -0.8750000000000001Q57.75 -1.1500000000000001 59.175 -1.5Q60.6 -1.85 61.35 -2.0500000000000003Q63.2 -2.6500000000000004 65.075 -3.5000000000000004Q66.95 -4.3500000000000005 68.45 -5.425000000000001Q69.95 -6.5 70.65 -7.6000000000000005Q71.05 -8.200000000000001 71.225 -8.75Q71.4 -9.3 71.4 -9.8Q71.4 -11.200000000000001 70.15 -12.175Q68.9 -13.15 66.95 -13.95Q65.0 -14.75 62.8 -15.475Q60.6 -16.2 58.650000000000006 -17.0Q56.7 -17.8 55.45 -18.825000000000003Q54.2 -19.85 54.2 -21.3Q54.2 -22.950000000000003 55.425 -24.275000000000002Q56.65 -25.6 58.575 -26.625Q60.5 -27.650000000000002 62.7 -28.325000000000003Q64.9 -29.0 66.9 -29.35Q68.9 -29.700000000000003 70.2 -29.700000000000003Q75.7 -29.700000000000003 75.7 -26.950000000000003Q75.7 -25.85 74.8 -24.400000000000002Q74.4 -23.650000000000002 73.65 -22.975Q72.9 -22.3 72.5 -22.3Q72.2 -22.3 72.2 -22.650000000000002Q72.2 -22.8 72.75 -23.275Q73.3 -23.75 73.85 -24.450000000000003Q74.4 -25.150000000000002 74.4 -25.85Q74.4 -26.900000000000002 73.225 -27.450000000000003Q72.05 -28.0 70.15 -28.0Q69.25 -28.0 67.55 -27.725Q65.85 -27.450000000000003 63.849999999999994 -26.85Q61.85 -26.25 60.0 -25.25Q56.55 -23.35 56.55 -22.0Q56.55 -21.0 58.5 -20.1Q59.95 -19.450000000000003 61.85 -18.75Q63.75 -18.05 65.7 -17.25Q67.65 -16.45 69.325 -15.45Q71.0 -14.450000000000001 72.025 -13.225000000000001Q73.05 -12.0 73.05 -10.450000000000001Q73.05 -8.35 70.75 -6.15Q68.95 -4.45 66.575 -3.0Q64.2 -1.55 61.575 -0.5Q58.95 0.55 56.400000000000006 1.125Q53.85 1.7000000000000002 51.65 1.7000000000000002Z"/></g><path class="hsl" d="M-6 9.5C20 6 52 5 90 9.5C60 7.6 28 9.5 4 13.5" fill="none" stroke="url(#hg)" stroke-width="1.1" stroke-linecap="round"/></svg></div>')})();
if('serviceWorker'in navigator){document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})})}

(function(){
const ar=()=>LG!=='en';
function discChips(){const c=document.getElementById('ctl');if(!c)return;let w=document.getElementById('dch');
 if(!w){w=document.createElement('div');w.id='dch';c.after(w);w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.p!==undefined){MAXP=+b.dataset.p;const mp=document.getElementById('mp');if(mp)mp.value=MAXP||'';n=BATCH;draw();return}
  MIND=+b.dataset.m;n=BATCH;draw()})}
 const L=[0,20,30,50,70];const h=L.map(m=>`<button data-m="${m}" class="${MIND===m?'on':''}" aria-pressed="${MIND===m}">${m?(ar()?'نزل سعره \u2066'+m+'%+\u2069':m+'%+ off'):(ar()?'كل الخصومات':'All discounts')}</button>`).join('');
 const P=[0,250,500,1000,2000];const ph=P.map(p2=>`<button data-p="${p2}" class="${(MAXP||0)===p2?'on':''}" aria-pressed="${(MAXP||0)===p2}">${p2?(ar()?'تحت '+p2+' ج.م':'Under '+p2):(ar()?'أي سعر':'Any price')}</button>`).join('');
 const key=h+ph+LG;if(w.dataset.h!==key){w.dataset.h=key;w.innerHTML='<div class="drow">'+h+'</div><div class="drow">'+ph+'</div>'}}
function alerts(){if(!ALL.length)return;const ids=[...DROPS].filter(i=>FAV.has(i));let b=document.getElementById('dab');
 const can='Notification'in window;const perm=can?Notification.permission:'denied';
 if(!ids.length&&perm!=='default'){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='dab';const g=document.getElementById('hot')||document.getElementById('g');document.getElementById('g').before(b);b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.a==='en'){if(window.enablePush){enablePush();document.addEventListener('pushchange',()=>alerts(),{once:true})}else Notification.requestPermission().then(()=>alerts())}else if(t.dataset.a==='fv'){favOnly=true;store='all';n=BATCH;draw()}})}
 let h='';if(ids.length)h+=`<div class="dr1"><span>${ar()?ids.length+' من مفضلتك سعرها أقل من آخر مرة شفتها':ids.length+' favorite(s) cheaper than when you last opened the app'}</span><button data-a="fv">${ar()?'اعرضها':'View'}</button></div>`;
 if(can&&perm==='default')h+=`<div class="dr2"><span>${ar()?'فعّل تنبيهات انخفاض الأسعار للمفضلة':'Get price-drop alerts for favorites'}</span><button data-a="en">${ar()?'تفعيل':'Enable'}</button></div>`;
 if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}
 if(ids.length&&perm==='granted'&&!sessionStorage.getItem('dn')){sessionStorage.setItem('dn','1');const x=ALL.find(u=>u.id===ids[0]);const body=ar()?ids.length+' من مفضلتك نزل سعرها'+(x?': '+x.title:''):ids.length+' favorite(s) dropped'+(x?': '+x.title:'');navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r?r.showNotification('Egypt Deals Guide',{body,icon:'icons/icon-192.png',tag:'drops'}):new Notification('Egypt Deals Guide',{body})).catch(()=>{})}}
function rcount(){const d=document.getElementById('dch');if(!d)return;let r=document.getElementById('rcnt');if(!r){r=document.createElement('div');r.id='rcnt';r.setAttribute('role','status');d.after(r)}
 const act=qs||MIND||MAXP||favOnly||cat!=='all'||store!=='all';const k=window.__LC||0;r.textContent=act&&!coupView?(ar()?k+' عرض':k+(k===1?' deal':' deals')):''}
const od5=draw;draw=function(){od5();discChips();rcount();alerts()};discChips();alerts();
})();

document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.card,.hb,.pk')){e.preventDefault();e.target.click()}});

document.addEventListener('error',e=>{const i=e.target;if(i&&i.tagName==='IMG'&&!i.dataset.fb&&i.closest('.card,.pk,.hb,#sh')){i.dataset.fb=1;i.src='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#f1f1f4"/><path d="M30 38h40l-4 30H34z" fill="none" stroke="#c4c4cc" stroke-width="4" stroke-linejoin="round"/><path d="M40 38c0-12 20-12 20 0" fill="none" stroke="#c4c4cc" stroke-width="4"/></svg>')}},true);
/* ---- compare deals + share card link (v51) ---- */
(function(){
const ar=()=>LG!=='en';
function bar(){let b=document.getElementById('cmpb');const n=CMP.size;
 if(n<2){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='cmpb';document.body.appendChild(b);
  b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
   if(t.id==='cmpgo')open2();
   else if(t.id==='cmpclr'){CMP.clear();saveCmp();bar()}})}
 b.innerHTML='<button id="cmpgo">'+(ar()?'قارن العروض ('+n+')':'Compare deals ('+n+')')+'</button><button id="cmpclr" aria-label="'+(ar()?'مسح المقارنة':'Clear compare')+'">×</button>'}
window.cmpBar=bar;
window.cmpFull=()=>{if(typeof tst==='function')tst(ar()?'المقارنة بتاخد 3 عروض بس':'Compare holds 3 deals at most')};
function open2(){const xs=[...CMP].map(id=>ALL.find(u=>u.id===id)).filter(Boolean);
 if(xs.length<2){bar();return}
 const priced=xs.filter(x=>x.price!==null);
 const minP=priced.length?Math.min.apply(null,priced.map(x=>x.price)):null;
 const maxD=Math.max.apply(null,xs.map(x=>x.disc||0));
 let ov=document.getElementById('cmpv');
 if(!ov){ov=document.createElement('div');ov.id='cmpv';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  ov.addEventListener('click',e=>{if(e.target===ov){ov.classList.remove('show');return}
   const r=e.target.closest('[data-cx]');if(r){CMP.delete(r.dataset.cx);saveCmp();bar();if(CMP.size<2){ov.classList.remove('show')}else{open2()}return}
   if(e.target.closest('#cmpx')){ov.classList.remove('show');return}
   const o=e.target.closest('[data-co]');if(o){ov.classList.remove('show');openSheet(o.dataset.co)}});
  document.body.appendChild(ov)}
 const img=x=>'<div class="ci"><img src="'+esc(x.img)+'" alt="" loading="lazy"><button class="cx" data-cx="'+esc(x.id)+'" aria-label="'+(ar()?'شيل من المقارنة':'Remove')+'">×</button></div>';
 const row=(label,fn)=>'<div class="cl">'+label+'</div>'+xs.map(fn).join('');
 const price=x=>x.price===null?'<span class="mut">'+(ar()?'في المتجر':'On store')+'</span>':'<span class="pv'+(minP!==null&&x.price===minP?' best':'')+'">'+f(x.price)+' '+esc(x.cur||'ج.م')+'</span>';
 const disc=x=>x.disc?'<span class="ch'+(x.disc===maxD?' best':'')+'">-'+x.disc+'%</span>':'<span class="mut">—</span>';
 const was=x=>x.was&&x.price!==null&&x.was>x.price?'<span class="mut"><s>'+f(x.was)+'</s> '+esc(x.cur||'ج.م')+'</span>':'<span class="mut">—</span>';
 const save=x=>x.was&&x.price!==null&&x.was>x.price?'<span>'+f(x.was-x.price)+' '+esc(x.cur||'ج.م')+'</span>':'<span class="mut">—</span>';
 const store=x=>'<span>'+esc(sname(S.find(s=>s.id===x.store)||{})||'')+'</span>';
 ov.innerHTML='<div class="cmpin"><div class="cmph"><b>'+(ar()?'مقارنة العروض':'Compare deals')+'</b><button id="cmpx" aria-label="'+(ar()?'إغلاق':'Close')+'">×</button></div>'
 +'<div class="cmpt" style="--n:'+xs.length+'">'
 +row('',img)
 +row(ar()?'المنتج':'Item',x=>'<b class="t2">'+esc(title(x))+'</b>')
 +row(ar()?'السعر':'Price',price)
 +row(ar()?'الخصم':'Discount',disc)
 +row(ar()?'كان':'Was',was)
 +row(ar()?'بتوفر':'You save',save)
 +row(ar()?'المتجر':'Store',store)
 +row(ar()?'الشحن':'Shipping',()=>'<span class="mut">'+(ar()?'مش معروف':'Not listed')+'</span>')
 +row('',x=>'<button class="cmpo" data-co="'+esc(x.id)+'">'+(ar()?'افتح':'Open')+'</button>')
 +'</div><div class="cmpn">'+(ar()?'الشحن مش موجود في بيانات العروض، فالمقارنة على السعر والخصم والمتجر. الأخضر هو الأفضل في صفه.':'Shipping is not in the deal data, so this compares price, discount and store. Green marks the best in its row.')+'</div></div>';
 ov.classList.add('show')}
bar();
})();

/* ---- earning programs page (v60): reads data/programs.json ---- */
(function(){
const ar=()=>LG!=='en';
const ICO='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="7.5" width="18" height="12" rx="2.6"/><path d="M3 11h18"/><circle cx="16.8" cy="15.2" r="1.25" fill="currentColor" stroke="none"/></svg>';
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
let DATA=null,BUSY=false,ERR=false;

function label(){const b=document.getElementById('mProg');if(b)b.innerHTML=ICO+' '+(ar()?'برامج الربح':'Earning programs')}

function stMap(s){const k=String(s||'').toLowerCase().trim();
 if(k==='active'||k==='live')return{c:'ok',t:ar()?'شغّال':'Active'};
 if(k==='approved')return{c:'ok',t:ar()?'مقبول':'Approved'};
 if(/^(pending|under review|in review|review|applied)/.test(k))return{c:'wait',t:ar()?'قيد المراجعة':'In review'};
 if(/reject|closed|denied|ended|stopped|paused/.test(k))return{c:'off',t:ar()?'موقوف':'Closed'};
 return{c:'wait',t:s||'—'}}

function dt(d){try{const p=String(d||'').split('-');if(p.length<3)return String(d||'');
 const D=new Date(+p[0],+p[1]-1,+p[2]);if(isNaN(D))return String(d);
 return ar()?D.getDate()+' '+MONTHS[D.getMonth()]+' '+D.getFullYear():D.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][D.getMonth()]+' '+D.getFullYear()}catch(e){return String(d||'')}}

function okU(u){return typeof u==='string'&&/^https:\/\/[^\s]+$/i.test(u)}

function card(p){
 const s=stMap(p.status);
 return '<div class="pgc"><div class="pgtop"><b>'+esc(p.name||p.id||'')+'</b><span class="pgst '+s.c+'">'+esc(s.t)+'</span></div>'
  +(()=>{const f=[];
   if(p.code)f.push('<button class="pgcode" data-cp="'+esc(p.code)+'" aria-label="'+(ar()?'انسخ الكود':'Copy code')+'">'+esc(p.code)+'</button>');
   if(okU(p.link))f.push('<a class="pgopen" href="'+esc(p.link)+'" target="_blank" rel="noopener sponsored">'+(ar()?'افتح':'Open')+'</a>');
   if(okU(p.source))f.push('<a class="pgopen alt" href="'+esc(p.source)+'" target="_blank" rel="noopener">'+(ar()?'المصدر':'Source')+'</a>');
   return f.length?'<div class="pgfoot">'+f.join('')+'</div>':''})()
  +'</div>'}

function body(){
 if(ERR)return '<div class="pgerr">'+(ar()?'مقدرناش نحمّل قائمة البرامج. اتأكد من النت وجرّب تاني.':'Could not load the programs list. Check your connection and retry.')+' <button class="pgopen" id="pgrty">'+(ar()?'جرّب تاني':'Retry')+'</button></div>';
 if(!DATA)return '<div class="pgload">'+(ar()?'بنجهّز القائمة…':'Loading…')+'</div>';
 const ps=Array.isArray(DATA.programs)?DATA.programs.filter(p=>p&&(p.name||p.id)):[];
 if(!ps.length)return '<div class="pgerr">'+(ar()?'مفيش برامج مسجلة لسه.':'No programs recorded yet.')+'</div>';
 const eg=ps.filter(p=>p.group==='egypt'),gl=ps.filter(p=>p.group!=='egypt');
 let h='';
 if(eg.length)h+='<div class="pgsec">'+(ar()?'مصر':'Egypt')+'</div>'+eg.map(card).join('');
 if(gl.length)h+='<div class="pgsec">'+(ar()?'عالمي':'Global')+'</div>'+gl.map(card).join('');
 return h}

function sub(){
 const c=DATA&&Array.isArray(DATA.programs)?DATA.programs.length:0;
 const n=c?(ar()?(c===1?'برنامج واحد':c===2?'برنامجين':c+' برامج'):(c+' program'+(c===1?'':'s'))):'';
 const u=DATA&&DATA.updated?(ar()?'آخر تحديث: '+dt(DATA.updated):'Last updated '+dt(DATA.updated)):'';
 const intro=ar()?'البرامج اللي بناخد منها عمولة، وحالتها آخر مرة اتشيكت.':'Programs we earn from, with the status as last checked.';
 const meta=[n,u].filter(Boolean).join(' · ');
 return esc(intro)+(meta?'<span class="pgsep">'+esc(meta)+'</span>':'')}

function repaint(){const b=document.getElementById('pgb');if(b)b.innerHTML=body();const s=document.querySelector('#pgv .pgsub');if(s)s.innerHTML=sub()}

function load(){if(BUSY)return;BUSY=true;ERR=false;repaint();
 fetch('data/programs.json?v='+Math.floor(Date.now()/3600000),{cache:'no-store'})
  .then(r=>r.ok?r.json():null)
  .then(j=>{BUSY=false;if(j&&Array.isArray(j.programs)){DATA=j;ERR=false}else{ERR=true}repaint()})
  .catch(()=>{BUSY=false;ERR=true;repaint()})}

function close(){const v=document.getElementById('pgv');if(!v)return;v.classList.remove('show');document.body.style.overflow=''}

function open(){
 let v=document.getElementById('pgv');
 if(!v){v=document.createElement('div');v.id='pgv';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');
  v.addEventListener('click',e=>{
   if(e.target===v){close();return}
   if(e.target.closest('#pgx')){close();return}
   if(e.target.closest('#pgrty')){DATA=null;load();return}
   const c=e.target.closest('[data-cp]');
   if(c){const code=c.dataset.cp;
    try{navigator.clipboard.writeText(code).then(()=>{if(typeof tst==='function')tst(ar()?'اتنسخ الكود: '+code:'Code copied: '+code)},()=>{prompt('',code)})}catch(_){prompt('',code)}}
   return});
  document.body.appendChild(v)}
 v.setAttribute('aria-label',ar()?'برامج الربح':'Earning programs');
 v.innerHTML='<div class="pgin"><div class="pgh"><b>'+(ar()?'برامج الربح':'Earning programs')+'</b><button id="pgx" aria-label="'+(ar()?'إغلاق':'Close')+'">×</button></div>'
  +'<div class="pgsub">'+sub()+'</div><div id="pgb">'+body()+'</div>'
  +'<div class="pgn">'+(ar()?'بعض اللينكات هنا روابط إحالة بتاعتنا، وممكن نجيب منها عمولة من غير أي تكلفة إضافية عليك.':'Some links here are our referral links; we may earn a commission at no extra cost to you.')+'</div></div>';
 v.classList.add('show');document.body.style.overflow='hidden';
 if(!DATA&&!BUSY)load()}

document.addEventListener('click',e=>{const b=e.target.closest('#mProg');if(!b)return;e.preventDefault();try{closeMenu()}catch(_){}open()});
document.addEventListener('keydown',e=>{const v=document.getElementById('pgv');if(v&&v.classList.contains('show')&&e.key==='Escape')close()});
try{const _ui=window.ui;if(typeof _ui==='function')window.ui=function(){_ui.apply(this,arguments);label();const v=document.getElementById('pgv');if(v&&v.classList.contains('show')){v.setAttribute('aria-label',ar()?'برامج الربح':'Earning programs');const t=v.querySelector('.pgh b');if(t)t.textContent=ar()?'برامج الربح':'Earning programs';repaint()}}}catch(e){}
label();
})();
