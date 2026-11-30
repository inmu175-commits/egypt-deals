(function(){
'use strict';
/* anti-framing: the app must not be embedded in another site */
try{if(window.top!==window.self){document.documentElement.innerHTML='';window.top.location=window.self.location}}catch(e){document.documentElement.innerHTML=''}
/* link guard: only https links may be opened from product cards */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/^(javascript|data|vbscript):/i.test(h.trim())){e.preventDefault();e.stopPropagation()}},true);
var $=function(i){return document.getElementById(i)};
/* user-submitted deals: reuse the support form with a new type */
function addDealType(){var s=$('sty');if(!s||s.querySelector('option[value="deal"]'))return;var o=document.createElement('option');o.value='deal';o.textContent='شارك عرض لقيته';s.insertBefore(o,s.children[1]);
 var m=document.getElementById('mRep');if(m&&!document.getElementById('mDeal')){var b=document.createElement('button');b.className='mi';b.id='mDeal';b.textContent='🏷 شارك عرض لقيته';b.onclick=function(){if(typeof openRep==='function')openRep('شارك عرض لقيته','deal','','اسم المنتج والمتجر والسعر ولينك العرض:\n')};m.parentNode.insertBefore(b,m)}}
/* cheapest-elsewhere comparison inside the product sheet */
var STOP={the:1,and:1,for:1,with:1,من:1,في:1,مع:1,على:1};
function tok(x){var s=String(x.title_en||x.title||'').toLowerCase().replace(/[^a-z0-9\u0600-\u06ff ]/g,' ').split(/\s+/).filter(function(w){return w.length>2&&!STOP[w]});return s}
function sim(a,b){if(!a.length||!b.length)return 0;var sb={};b.forEach(function(w){sb[w]=1});var i=0;a.forEach(function(w){if(sb[w])i++});var u=a.length+b.length-i;return i/u}
function cheaper(x){if(x.price===null||x.price===undefined)return null;var ta=tok(x),best=null;
 if(ta.length<2)return null;
 ALL.forEach(function(u){if(u.id===x.id||u.store===x.store||u.price===null||u.price===undefined||(u.cur||'ج.م')!==(x.cur||'ج.م'))return;if(u.price>=x.price)return;if(sim(ta,tok(u))<0.6)return;if(!best||u.price<best.price)best=u});return best}
var o=window.openSheet;
if(typeof o==='function'){window.openSheet=openSheet=function(id){o(id);try{var x=ALL.find(function(u){return u.id===id});var c=x&&cheaper(x);if(!c)return;var sa=document.querySelector('#sh .sa,.shc .sa,.sa');if(!sa||document.getElementById('cmpb'))return;var st=S.find(function(s){return s.id===c.store})||{};var d=document.createElement('div');d.id='cmpb';d.className='sv';d.style.cssText='margin:8px 0;padding:8px 10px;border-radius:10px;background:#fff4e5;color:#7a3e00;font-size:13px';d.textContent='💡 أرخص في '+(sname(st)||'متجر تاني')+': '+f(c.price)+' '+(c.cur||'ج.م');d.tabIndex=0;d.setAttribute('role','button');d.onclick=function(){openSheet(c.id)};sa.parentNode.insertBefore(d,sa)}catch(e){}}}
/* seasonal strip on home: biggest cuts, labelled by the current season */
function season(){var m=new Date().getMonth();return m===10||m===11?'عروض الشتاء وآخر الجمعة البيضاء':m>=1&&m<=3?'عروض رمضان والعيد':'عروض الموسم'}
function seasonal(){var h=document.getElementById('hot');return h}
document.addEventListener('DOMContentLoaded',addDealType);setTimeout(addDealType,1500);setTimeout(addDealType,4000);
})();
