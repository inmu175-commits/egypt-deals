
const OKH=/^(jmia\.io|(www\.)?jumia\.com\.eg|(www\.)?amazon\.eg|amzn\.to|(www\.)?noon\.com|(www\.)?temu\.com|(www\.)?aliexpress\.com|s\.click\.aliexpress\.com|a\.aliexpress\.com)$/i;
const OKI=/^https:\/\//i;
function okLink(u){try{const x=new URL(u);return x.protocol==='https:'&&OKH.test(x.hostname)}catch(e){return false}}
function clean(x){if(!x||typeof x!=='object')return null;const p=Number(x.price);if(!isFinite(p)||p<=0||p>1e7)return null;
 if(!okLink(x.link)||!OKI.test(String(x.img||'')))return null;
 const w=Number(x.was),d=Number(x.disc);
 return {id:String(x.id||'').slice(0,60),title:String(x.title||'').slice(0,200),cat:String(x.cat||'other').slice(0,20),price:p,was:isFinite(w)&&w>0?w:null,disc:isFinite(d)&&d>0&&d<100?Math.round(d):null,cur:['ج.م','$','EGP','USD'].includes(x.cur)?x.cur:'ج.م',stars:x.stars?String(x.stars).slice(0,4):'',img:String(x.img),link:String(x.link),exp:(x.exp&&isFinite(Date.parse(x.exp)))?String(x.exp):''}}
const BATCH=24,f=n=>Number(n).toLocaleString('en-US'),$=i=>document.getElementById(i);
let S=[],C=[],ALL=[],store='all',cat='all',n=BATCH,qs='',CFG={},FAV=new Set(JSON.parse(localStorage.getItem('fav')||'[]')),favOnly=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function chips(el,arr,cur,fn,cls){el.innerHTML=arr.map(a=>`<button class="chip ${a.g?'g':''} ${cur===a.id?'on':''}" data-id="${a.id}">${esc(a.name)}</button>`).join('');
el.onclick=e=>{const b=e.target.closest('button');if(b){fn(b.dataset.id)}}}
function draw(){
 const cnt=(fn)=>ALL.filter(fn).length;
 chips($('st'),[{id:'fav',name:'❤ المفضلة ('+FAV.size+')'},{id:'all',name:'كل المتاجر'}].concat(S.map(s=>({id:s.id,name:s.name+(s.group==='global'?' 🌍':''),g:s.group==='global'}))),store,id=>{if(id==='fav'){favOnly=!favOnly;store='all'}else{favOnly=false;store=id}n=BATCH;draw()});
 const inS=ALL.filter(x=>(store==='all'||x.store===store)&&(!favOnly||FAV.has(x.id))&&!(x.exp&&Date.parse(x.exp)<Date.now()));
 const cs=C.filter(c=>inS.some(x=>x.cat===c.id));
 chips($('ct'),[{id:'all',name:'الكل'}].concat(cs.map(c=>({id:c.id,name:c.ar}))),cat,id=>{cat=id;n=BATCH;draw()});
 const cur=S.find(s=>s.id===store);
 $('lab').textContent=cur?(cur.group==='global'?'متجر عالمي (شحن دولي). ':'')+cur.note:'';
 let L=inS.filter(x=>(cat==='all'||x.cat===cat)&&(!qs||x.title.toLowerCase().includes(qs)));
 L.sort((a,b)=>(b.disc||0)-(a.disc||0));
 $('empty').hidden=L.length>0;$('more').hidden=L.length<=n;
 $('g').innerHTML=L.slice(0,n).map(x=>{const s=S.find(t=>t.id===x.store)||{};const aff=x.aff;
 return `<div class="card"><span class="s ${s.group==='global'?'g':''}">${esc(s.name||x.store)}</span><img src="${esc(x.img)}" alt="${esc(x.title)}" loading="lazy"><div class="b"><div class="t">${esc(x.title)}</div><div class="p">${f(x.price)} ${esc(x.cur||'ج.م')}${x.was?`<span class="w">${f(x.was)}</span>`:''}</div>${x.disc?`<div class="d">خصم ${x.disc}%</div>`:''}<a class="btn ${aff?'':'plain'}" href="${esc(x.link)}" target="_blank" rel="noopener sponsored">افتح في ${esc(s.name||'المتجر')}</a>${x.exp?`<div class="exp">ينتهي: ${left(x.exp)}</div>`:''}<div class="nt">${aff?'رابط أفلييت':'رابط عادي'}</div><div class="act"><button data-a="fav" data-id="${esc(x.id)}" class="${FAV.has(x.id)?'on':''}">${FAV.has(x.id)?'❤':'♡'}</button><button data-a="shr" data-id="${esc(x.id)}">↗</button><button data-a="rep" data-id="${esc(x.id)}">🚩</button></div></div></div>`}).join('')}
function left(e){let m=Math.max(0,Date.parse(e)-Date.now());const d=Math.floor(m/864e5),hh=Math.floor(m%864e5/36e5),mm=Math.floor(m%36e5/6e4);return d?d+' يوم '+hh+' س':hh+' س '+mm+' د'}
function track(ev,id){if(!CFG.endpoint)return;try{navigator.sendBeacon(CFG.endpoint,JSON.stringify({kind:'event',event:ev,id:id||'',t:Date.now()}))}catch(e){}}
function post(o){return fetch(CFG.endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)})}
$('g').onclick=e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=b.dataset.id,x=ALL.find(t=>t.id===id);
 if(b.dataset.a==='fav'){FAV.has(id)?FAV.delete(id):FAV.add(id);localStorage.setItem('fav',JSON.stringify([...FAV]));track('fav',id);draw()}
 if(b.dataset.a==='shr'){const u=x.link,t=x.title+' - '+x.price+' ج.م\n'+u;track('share',id);if(navigator.share)navigator.share({title:x.title,text:t});else window.open('https://wa.me/?text='+encodeURIComponent(t))}
 if(b.dataset.a==='rep'){$('smt').textContent='بلّغ عن لينك مش شغال';$('sty').value='broken_link';$('spr').value=id+' | '+x.link;$('smg').value='اللينك ده مش شغال: '+x.title;$('sm').classList.add('show')}};
document.addEventListener('click',e=>{const a=e.target.closest('a.btn');if(a)track('click',(ALL.find(t=>t.link===a.getAttribute('href'))||{}).id)});
$('dm').onclick=()=>{document.body.classList.toggle('dk');localStorage.setItem('dk',document.body.classList.contains('dk')?1:0)};
if(localStorage.getItem('dk')==='1'||(localStorage.getItem('dk')===null&&matchMedia('(prefers-color-scheme:dark)').matches))document.body.classList.add('dk');
$('sup').onclick=()=>{$('smt').textContent='ابعتلنا مشكلة أو اقتراح';$('sty').value='bug';$('spr').value='';$('sm').classList.add('show')};
$('sclose').onclick=()=>$('sm').classList.remove('show');
$('ssend').onclick=async()=>{const m=$('smg').value.trim();if(m.length<3){$('sres').textContent='اكتب رسالتك الأول';return}
 if($('shp').value)return;if(!CFG.endpoint){$('sres').textContent='خدمة الرسائل لسه بتتجهز. جرب كمان شوية أو كلمنا على تيليجرام.';return}
 $('sres').textContent='جاري الإرسال...';try{await post({kind:'report',type:$('sty').value,name:$('snm').value.slice(0,80),contact:$('sct').value.slice(0,120),message:m.slice(0,1500),ref:$('spr').value.slice(0,300),ua:navigator.userAgent.slice(0,120)});$('sres').textContent='وصلتنا رسالتك، شكرا!';$('smg').value=''}catch(e){$('sres').textContent='حصلت مشكلة، حاول تاني'}};
setInterval(()=>{if(ALL.some(x=>x.exp))draw()},60000);
$('more').onclick=()=>{n+=BATCH;draw()};
$('q').oninput=e=>{qs=e.target.value.trim().toLowerCase();n=BATCH;draw()};
fetch('data/index.json',{cache:'no-cache'}).then(r=>r.json()).then(async ix=>{
 C=ix.categories;S=ix.stores;CFG=ix.support||{};if(!/^https:\/\/script\.google\.com\/macros\/s\//.test(CFG.endpoint||''))CFG={};
 $('soc').innerHTML=(ix.social||[]).filter(s=>/^https:\/\//.test(s.url)).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener" style="background:${esc(s.color||'#555')}"><i>${esc(s.icon||'')}</i>${esc(s.name)}</a>`).join('');
 const res=await Promise.all(S.map(s=>fetch(s.file,{cache:'no-cache'}).then(r=>r.json()).catch(()=>({items:[]}))));
 res.forEach((r,i)=>{const s=S[i];(Array.isArray(r.items)?r.items:[]).slice(0,500).forEach(x0=>{const x=clean(x0);if(!x||!x.id)return;
  const link=x.link||'';
  // affiliate only if the store is joined AND the link is a real tagged/short link
  const ok=s.affiliate&&(s.id==='jumia'?/^https:\/\/jmia\.io\//.test(link):s.id==='amazon'?/[?&]tag=egyptdeals0be-21/.test(link):true);
  ALL.push(Object.assign({},x,{store:s.id,cat:x.cat||'other',aff:ok}))})});
 draw()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
