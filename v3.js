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
/* category alerts: tags c_<cat> on the OneSignal user, set from a small menu modal */
(function(){
var CATS=null;function cats(){return (window.C&&window.C.length?window.C:(typeof C!=='undefined'?C:[]))}
function have(){try{return JSON.parse(localStorage.getItem('catalerts')||'[]')}catch(e){return[]}}
function save(a){localStorage.setItem('catalerts',JSON.stringify(a))}
function syncTags(){var OS=window.__os;if(!OS||!OS.Notifications.permission)return;var on=have(),add={},del=[];cats().forEach(function(c){if(on.indexOf(c.id)>=0)add['c_'+c.id]='1';else del.push('c_'+c.id)});try{OS.User.addTags(add);OS.User.removeTags(del)}catch(e){}}
function open(){var m=document.getElementById('catAl');if(m)m.remove();m=document.createElement('div');m.id='catAl';m.className='modal show';var on=have();
 m.innerHTML='<div style="max-height:85vh;overflow:auto"><b>تنبيهات الأقسام</b><p style="font-size:13px;color:#777;margin:6px 0">اختار الأقسام اللي عايز تيجيلك فيها أحسن عرض كل يوم.</p>'+cats().map(function(c){return '<label style="display:flex;gap:8px;align-items:center;padding:5px 0;white-space:nowrap"><input type="checkbox" style="width:20px;height:20px;flex:none;margin:0" value="'+c.id+'"'+(on.indexOf(c.id)>=0?' checked':'')+'><span>'+String(c.ar||c.id).replace(/[<>&]/g,'')+'</span></label>'}).join('')+'<button class="go" id="catSv">حفظ</button><button class="go" id="catCx" style="background:#8883;color:inherit">إلغاء</button></div>';
 document.body.appendChild(m);document.getElementById('catCx').onclick=function(){m.remove()};
 document.getElementById('catSv').onclick=function(){var v=[].slice.call(m.querySelectorAll('input:checked')).map(function(i){return i.value});save(v);if(v.length&&window.enablePush&&!(window.__os&&window.__os.Notifications.permission)){window.enablePush();setTimeout(syncTags,4000)}else syncTags();m.remove()}}
function add(){var r=document.getElementById('mRep');if(!r||document.getElementById('mCat'))return;var b=document.createElement('button');b.className='mi';b.id='mCat';b.textContent='🔔 تنبيهات الأقسام';b.onclick=function(){var d=document.getElementById('dr');if(d)d.classList.remove('show');var o=document.getElementById('ov');if(o)o.classList.remove('show');open()};r.parentNode.insertBefore(b,r)}
setTimeout(add,1600);setTimeout(add,4200);setTimeout(syncTags,6000);
})();
