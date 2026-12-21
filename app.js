
try{if(window.top!==window.self){window.top.location.replace(location.href)}}catch(e){try{document.documentElement.style.visibility='hidden'}catch(_){}}
const OKH=/^(jmia\.io|amzn\.to|(.+\.)?(jumia\.com\.eg|amazon\.eg|noon\.com|temu\.com|aliexpress\.com|alibaba\.com|2b\.com\.eg|btech\.com|b\.tech|carrefouregypt\.com|shein\.com|gumroad\.com|payhip\.com|rayashop\.com|dream2000\.com|rzekl\.com|defacto\.com\.eg))$/i;
const OKI=/^https:\/\//i;
const NOIMG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#f1f1f4"/><path d="M30 38h40l-4 30H34z" fill="none" stroke="#c4c4cc" stroke-width="4" stroke-linejoin="round"/><path d="M40 38c0-12 20-12 20 0" fill="none" stroke="#c4c4cc" stroke-width="4"/></svg>');
function NZ(s){return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}
function okLink(u){try{const x=new URL(u);return x.protocol==='https:'&&OKH.test(x.hostname)}catch(e){return false}}
function clean(x){if(!x||typeof x!=='object')return null;let p=(x.price===null||x.price===undefined||x.price==='')?null:Number(x.price);if(p!==null&&(!isFinite(p)||p<=0||p>1e7))p=null;
 if(!okLink(x.link)||!OKI.test(String(x.img||'')))return null;
 const w=p===null?0:Number(x.was),d=Number(x.disc);
 return {id:String(x.id||'').slice(0,60),key:(p!==null&&/^[0-9a-f]{10}$/.test(String(x.key||'')))?String(x.key):'',title:String(x.title||'').slice(0,200),tar:String(x.title_ar||'').slice(0,200),ten:String(x.title_en||'').slice(0,200),country:String(x.country||'').slice(0,30),cat:String(x.cat||'other').slice(0,20),price:p,was:isFinite(w)&&w>0?w:null,disc:(p!==null&&isFinite(Number(x.drop))&&Number(x.drop)>=1&&Number(x.drop)<100)?Math.round(Number(x.drop)):null,cur:['ج.م','$','EGP','USD','EGP'].includes(x.cur)?x.cur:'ج.م',stars:x.stars?String(x.stars).slice(0,4):'',img:String(x.img),link:String(x.link),exp:(x.exp&&isFinite(Date.parse(x.exp)))?String(x.exp):'',seen:/^\d{4}-\d{2}-\d{2}$/.test(String(x.seen||''))?String(x.seen):''}}
const VER='2.1.0',BATCH=24,f=n=>Number(n).toLocaleString('en-US'),$=i=>document.getElementById(i);
const T={ar:{search:'دوّر على منتج...',hi:'أهلاً بك',hiN:'أهلاً ',all:'كل المتاجر',allc:'الكل',fav:'المفضلة',more:'عرض المزيد',empty:'مفيش منتجات هنا لسه، هتتضاف قريب.',see:'السعر على الموقع',open:'افتح في ',aff:'رابط أفلييت',plain:'رابط عادي',ends:'ينتهي: ',off:'خصم ',day:' يوم ',h:' س',m:' د',glob:'متجر عالمي (شحن دولي). ',signin:'تسجيل الدخول / حساب جديد',signout:'تسجيل الخروج',myname:'غيّر اسمك',askname:'اكتب اسمك',favs:'المفضلة',refresh:'تحديث العروض',dark:'الوضع الليلي',size:'حجم الخط',lang:'اللغة',notif:'التنبيهات (قناة تيليجرام)',pages:'صفحاتنا',about:'عن التطبيق',aboutT:'Egypt Deals Guide بيجمع عروض من جوميا وأمازون مصر ونون ومتاجر عالمية. الأسعار بتتحدث يوميا وممكن تتغير في المتجر. بعض الروابط أفلييت (عمولة بدون تكلفة عليك).',rep:'ابعتلنا مشكلة أو اقتراح',share:'شارك التطبيق',priv:'سياسة الخصوصية',disc:'إفصاح الأفلييت',ver:'الإصدار ',upd:'آخر تحديث للعروض: ',foot:'الأسعار وقت آخر تحديث وممكن تتغير في المتجر. الروابط المكتوب عليها "رابط أفلييت" ممكن نحصل منها على عمولة بدون أي تكلفة إضافية عليك. باقي الروابط عادية بدون عمولة. متاجر "عالمي" بتشحن من برّه مصر.',soch:'تابع صفحاتنا للعروض اليومية',nc:'العروض دي لمصر: الأسعار بالجنيه المصري. المتاجر العالمية (تيمو، علي إكسبرس، علي بابا) بتشحن من برّه، اتأكد من الشحن لمصر قبل الشراء.',cEg:'مصر',cGl:'شحن دولي لمصر',tr:'ترجمة',trOn:'الأصلي',smt:'ابعتلنا مشكلة أو اقتراح',sent:'وصلتنا رسالتك، شكرا!',updating:'جاري التحديث...',done:'اتحدّث ✓',coup:'كوبونات',coupT:'كوبونات وأكواد خصم',coupE:'مفيش كوبونات حاليا، هتتضاف أول ما تتوفر.',copy:'نسخ الكود',copied:'اتنسخ ✓',sort:'ترتيب',sD:'أعلى خصم',sL:'الأقل سعرا',sH:'الأعلى سعرا',sN:'الأحدث',maxp:'أقصى سعر',hot:'أقوى خصومات اليوم',newb:'جديد',drop:'⬇ السعر نزل',inst:'ثبّت التطبيق',ob1:'عروض مصر في مكان واحد: جوميا، أمازون، نون ومتاجر عالمية.',ob2:'احفظ المفضلة وتابع نزول الأسعار والعروض الجديدة.',ob3:'اشترك في قناة تيليجرام للتنبيهات اليومية.',go:'يلا نبدأ',guest:'سجّل دخول عشان مفضلتك تتحفظ على كل أجهزتك',email:'الإيميل',pass:'كلمة السر (٦ حروف على الأقل)',si:'دخول',su:'حساب جديد',gg:'دخول بجوجل',reset:'نسيت كلمة السر',em:'إيميل وكلمة سر',cancel:'إغلاق',err:'حصلت مشكلة، راجع البيانات',rsent:'بعتنا لينك تغيير كلمة السر على إيميلك',rBug:'مشكلة في التطبيق',rSug:'اقتراح',rLink:'لينك مش شغال',rOther:'أخرى',rName:'الاسم',rContact:'رقم موبايل أو إيميل للتواصل',rMsg:'اكتب رسالتك',send:'إرسال',close:'إغلاق'},
en:{search:'Search products...',hi:'Welcome',hiN:'Hello, ',all:'All stores',allc:'All',fav:'Favorites',more:'Show more',empty:'No products here yet, coming soon.',see:'Price on the store site',open:'Open in ',aff:'Affiliate link',plain:'Regular link',ends:'Ends: ',off:'',day:'d ',h:'h',m:'m',glob:'Global store (international shipping). ',signin:'Sign in / Create account',signout:'Sign out',myname:'Change your name',askname:'Enter your name',favs:'Favorites',refresh:'Refresh deals',dark:'Dark mode',size:'Text size',lang:'Language',notif:'Alerts (Telegram channel)',pages:'Our pages',about:'About the app',aboutT:'Egypt Deals Guide collects deals from Jumia, Amazon Egypt, Noon and global stores. Prices refresh daily and may change in the store. Some links are affiliate links (commission at no extra cost to you).',rep:'Report a problem or suggest',share:'Share the app',priv:'Privacy policy',disc:'Affiliate disclosure',ver:'Version ',upd:'Deals last updated: ',foot:'Prices are as of the last update and may change in the store. Links marked "Affiliate link" may earn us a commission at no extra cost to you. Other links are regular. "Global" stores ship from outside Egypt.',soch:'Follow our pages for daily deals',nc:'These deals are for Egypt: prices in EGP. Global stores (Temu, AliExpress, Alibaba) ship from abroad, check shipping to Egypt before buying.',cEg:'Egypt',cGl:'Ships to Egypt (intl.)',tr:'Translate',trOn:'Original',smt:'Report a problem or suggest',sent:'Message received, thanks!',updating:'Updating...',done:'Updated ✓',coup:'Coupons',coupT:'Coupons & promo codes',coupE:'No coupons right now, they will appear when available.',copy:'Copy code',copied:'Copied ✓',sort:'Sort',sD:'Top discount',sL:'Lowest price',sH:'Highest price',sN:'Newest',maxp:'Max price',hot:'Hottest discounts today',newb:'New',drop:'⬇ Price dropped',inst:'Install the app',ob1:'Egypt deals in one place: Jumia, Amazon, Noon and global stores.',ob2:'Save favorites and follow price drops and new deals.',ob3:'Join our Telegram channel for daily alerts.',go:'Get started',guest:'Sign in so your favorites sync across devices',email:'Email',pass:'Password (min 6 characters)',si:'Sign in',su:'Create account',gg:'Sign in with Google',reset:'Forgot password',em:'Email & password',cancel:'Close',err:'Something went wrong, check your details',rsent:'We sent a password reset link to your email',rBug:'App problem',rSug:'Suggestion',rLink:'Broken link',rOther:'Other',rName:'Name',rContact:'Phone or email to reach you',rMsg:'Write your message',send:'Send',close:'Close'}};
const CE={electronics:'Electronics',home:'Home & Kitchen',fashion:'Fashion',beauty:'Beauty & Care',kids:'Kids & Toys',sports:'Sports',grocery:'Grocery',other:'Other'},SE={jumia:'Jumia Egypt',amazon:'Amazon Egypt',noon:'Noon',temu:'Temu',aliexpress:'AliExpress',alibaba:'Alibaba'};
let LG=localStorage.getItem('lg')||'ar';const t=k=>(T[LG]||T.ar)[k];
Object.assign(T.ar,{favL:'رابط المفضلة',favLc:'اتعمل نسخ للرابط ✓ افتحه على أي جهاز',favLn:'مفيش مفضلة لسه، دوس على القلب في أي عرض',favLi:'اتضاف {n} عرض للمفضلة'});
Object.assign(T.ar,{down:'خدمة الرسائل مش شغالة دلوقتي. ابعتلنا على تيليجرام @egyptdealsg وهنرد عليك.'});
Object.assign(T.en,{down:'The message service is down right now. Ping us on Telegram @egyptdealsg and we will reply.'});
Object.assign(T.ar,{low:'أقل سعر في آخر 30 يوم',lowWas:'آخر مرة أرخص: ',lowRec:'أقل سعر مسجّل'});
Object.assign(T.en,{low:'Lowest in 30 days',lowWas:'Last cheaper: ',lowRec:'Lowest recorded'});
Object.assign(T.en,{favL:'Favorites link',favLc:'Link copied ✓ open it on any device',favLn:'No favorites yet, tap the heart on any deal',favLi:'{n} deals added to favorites'});
const FLG='<svg class="ic fl" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.4" fill="#ce1126"/><rect y="5.4" width="24" height="5.3" fill="#fff"/><rect y="10.7" width="24" height="5.3" fill="#000"/></svg>';
const GLB='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4.2" ry="9"/><path d="M3.5 12h17"/></svg>';
const IC={
 ticket:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9.5V7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17v-2.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14.5 5.5v13" stroke-dasharray="2.5 3"/></svg>',
 heart:'<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5S4 15.8 4 10.6A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 8 3.2c0 5.2-8 9.9-8 9.9Z"/></svg>',
 heartO:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20.5S4 15.8 4 10.6A4.6 4.6 0 0 1 12 7.4a4.6 4.6 0 0 1 8 3.2c0 5.2-8 9.9-8 9.9Z"/></svg>',
 flame:'<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2c.4 3.3-1.4 4.7-2.7 6C8.6 9.6 7 11 7 14a5 5 0 0 0 10 0c0-2-1-3.3-2-4.4-.6 1-1.2 1.4-2 1.4.9-3.3.4-6.5 0-9Z"/></svg>',
 book:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5A1.5 1.5 0 0 0 20 18.5Z"/></svg>',
 dl:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 4v10"/><path d="m7.5 10 4.5 4.5L16.5 10"/><path d="M5 19h14"/></svg>',
 bag:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 8h12l-1 12H7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 bell:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5h-15S6 13 6 9Z"/><path d="M10 18.5a2 2 0 0 0 4 0"/></svg>',
 flag:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3v18"/><path d="M6 4.5h11l-2 4 2 4H6"/></svg>',
 pen:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16Z"/></svg>',
 info:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/></svg>'};
IC.lock='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
IC.refresh='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4.5V10h-5.5"/></svg>';
IC.out='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14 5h5v5"/><path d="M19 5 10.5 13.5"/><path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>';
IC.link='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/></svg>';
IC.user='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 3.9-5.2 7-5.2s5.8 1.6 7 5.2"/></svg>';
window.IC=IC;
let COUP=[],coupView=false,SORT='d',MAXP=0,MIND=0,SEEN=JSON.parse(localStorage.getItem('seen')||'null'),PH=JSON.parse(localStorage.getItem('ph')||'{}'),NEWIDS=new Set(),DROPS=new Set(),S=[],C=[],ALL=[],store='all',cat='all',n=BATCH,qs='',CFG={},UPD='',FAV=new Set(JSON.parse(localStorage.getItem('fav')||'[]')),FAVRM=new Set(JSON.parse(localStorage.getItem('favrm')||'[]')),favOnly=false,TR={},USERNAME=localStorage.getItem('uname')||'',USER=null;
const PF=(()=>{try{return JSON.parse(localStorage.getItem('pf')||'{}')}catch(e){return{}}})();
try{SORT=PF.s||'d';MAXP=PF.p||0;MIND=PF.d||0;store=PF.st||'all';cat=PF.ct||'all'}catch(e){}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bdi=s=>{let out='',last=0;const re=/[A-Za-z][A-Za-z0-9&'\u2019.,:+()\/ -]*[A-Za-z0-9]/g;let m;while((m=re.exec(s))){out+=esc(s.slice(last,m.index))+'<bdi dir="ltr">'+esc(m[0])+'</bdi>';last=m.index+m[0].length}return out+esc(s.slice(last))};
let CMP=new Set();try{CMP=new Set(JSON.parse(localStorage.getItem('cmp')||'[]'))}catch(e){}
function saveCmp(){try{localStorage.setItem('cmp',JSON.stringify([...CMP].slice(0,3)))}catch(e){}}
function cmpToggle(id){if(!id)return false;if(CMP.has(id))CMP.delete(id);else{if(CMP.size>=3){if(window.cmpFull)window.cmpFull();return false}CMP.add(id)}saveCmp();if(window.cmpBar)window.cmpBar();return CMP.has(id)}
function saveFav(){try{localStorage.setItem('fav',JSON.stringify([...FAV]));localStorage.setItem('favrm',JSON.stringify([...FAVRM].slice(-300)))}catch(e){}}
function tst(msg){let e=document.getElementById('tst');if(!e){e=document.createElement('div');e.id='tst';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;bottom:86px;transform:translateX(-50%);background:#141414;color:#fff;padding:10px 16px;border-radius:999px;font:600 13px/1.4 system-ui,-apple-system,sans-serif;z-index:9999;max-width:86vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.28);opacity:0;transition:opacity .25s';document.body.appendChild(e)}
 e.textContent=msg;requestAnimationFrame(()=>{e.style.opacity='1'});clearTimeout(tst._t);tst._t=setTimeout(()=>{e.style.opacity='0'},2100)}
function favLink(){return location.origin+location.pathname+'#f='+[...FAV].slice(0,300).join('.')}
const HPEND=(()=>{const m=String(location.hash||'').match(/[#&]f=([^&]+)/);return m?decodeURIComponent(m[1]).split('.').filter(Boolean).slice(0,300):null})();
const sname=s=>LG==='en'?(SE[s.id]||s.name):s.name,cname=c=>LG==='en'?(CE[c.id]||c.ar):c.ar;
function title(x){if(TR[x.id])return TR[x.id];if(LG==='en'&&x.ten)return x.ten;if(LG==='ar'&&x.tar)return x.tar;return x.title}
function chips(el,arr,cur,fn){el.innerHTML=arr.map(a=>`<button class="chip ${a.g?'g':''} ${cur===a.id?'on':''}" data-id="${a.id}">${a.ic||''}${esc(a.name)}</button>`).join('');
el.onclick=e=>{const b=e.target.closest('button');if(b){fn(b.dataset.id)}}}
function name(){return (USER&&USER.name)||USERNAME}
function ui(){$('tSort').textContent=t('sort');$('tMax').textContent=t('maxp');const o=$('so').options;o[0].text=t('sD');o[1].text=t('sL');o[2].text=t('sH');o[3].text=t('sN');$('mAboutP').innerHTML=IC.info+' '+(LG==='ar'?'عن الموقع':'About the site');$('mGuides').innerHTML=IC.book+' '+(LG==='ar'?'أدلة الشراء':'Buying guides');$('mInst').innerHTML=IC.dl+' '+t('inst');$('ob1').innerHTML=IC.bag+' '+t('ob1');$('ob2').innerHTML=IC.heart+' '+t('ob2');$('ob3').innerHTML=IC.bell+' '+t('ob3');$('obg').textContent=t('go');document.documentElement.lang=LG;document.documentElement.dir=LG==='ar'?'rtl':'ltr';const _sk=document.querySelector('.skip');if(_sk)_sk.textContent=LG==='ar'?'تخطي إلى العروض':'Skip to offers';
 $('q').placeholder=t('search');$('gr').textContent=name()?t('hiN')+name():t('hi');
 $('more').textContent=t('more');$('empty').textContent=t('empty');$('foot').textContent=t('foot');document.querySelector('.soch').textContent=t('soch');
$('sup').textContent=t('rep');$('fPriv').textContent=t('priv');$('fDisc').textContent=t('disc');if($('fAbout'))$('fAbout').textContent=LG==='ar'?'عن الموقع':'About';if($('fGui'))$('fGui').textContent=LG==='ar'?'أدلة الشراء':'Guides';
 $('mName').innerHTML=IC.pen+' '+t('myname');$('mFav').innerHTML=IC.heart+' '+t('favs')+' ('+FAV.size+')';$('mFavLink').innerHTML=IC.link+' '+t('favL');$('mRef').innerHTML=IC.refresh+' '+t('refresh');
 $('tDark').textContent=t('dark');$('tSize').textContent=t('size');$('tLang').textContent=t('lang');$('mNot').innerHTML=IC.bell+' '+t('notif');$('mNot').href='https://t.me/egyptdealsg';
 $('tPages').textContent=t('pages');$('mAbout').innerHTML=IC.info+' '+t('about');$('abt').textContent=t('aboutT');$('mRep').innerHTML=IC.flag+' '+t('rep');$('mShare').innerHTML=IC.out+' '+t('share');
 $('mPriv').textContent=t('priv');$('mDisc').textContent=t('disc');$('ver').textContent=t('ver')+VER+(UPD?' · '+t('upd')+UPD:'');
 $('pn').textContent=name()||t('hi');$('swDk').classList.toggle('on',document.body.classList.contains('dk'));$('smt').textContent=t('smt');{const o=$('sty').options;o[0].text=t('rBug');o[1].text=t('rSug');o[2].text=t('rLink');o[3].text=t('rOther');$('snm').placeholder=t('rName');$('sct').placeholder=t('rContact');$('smg').placeholder=t('rMsg');$('ssend').textContent=t('send');$('sclose').textContent=t('close')}
 $('lAr').style.fontWeight=LG==='ar'?'800':'400';$('lEn').style.fontWeight=LG==='en'?'800':'400';
 if(window.authUI)window.authUI();else $('mAuth').innerHTML='';}
function hot(L){const el=$('hot');if(!el)return;const H=(store==='all'&&cat==='all'&&!qs&&!MAXP&&!favOnly)?ALL.filter(x=>!x.ph&&x.price!==null&&x.disc&&!(x.exp&&Date.parse(x.exp)<Date.now())).sort((a,b)=>b.disc-a.disc).slice(0,8):[];el.hidden=!H.length;el.innerHTML=H.length?'<div class="hh">'+IC.flame+' '+t('hot')+'</div><div class="hs">'+H.map(x=>`<a href="${esc(x.link)}" target="_blank" rel="noopener sponsored" class="hc"><img src="${esc(x.img)}" alt="" loading="lazy"><b>${x.disc}%</b><span>${f(x.price)}</span></a>`).join('')+'</div>':''}
function liveCoupons(){return COUP.filter(function(c){if(!c.expires)return true;var s=String(c.expires),m=s.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);var ts=NaN;if(m){var y=+m[3];if(y<100)y+=2000;ts=new Date(y,+m[2]-1,+m[1]).getTime()}else ts=Date.parse(s);return isNaN(ts)||ts>=Date.now()-864e5})}
function drawCoupons(){const g=$('g');$('more').hidden=true;$('hot').hidden=true;$('empty').hidden=true;$('ct').innerHTML='';$('lab').textContent=t('coupT');
 const LC=liveCoupons();g.innerHTML=LC.length?LC.map((c,i)=>{const s=S.find(u=>u.id===c.store)||{};return `<div class="card cp"><div class="b"><div class="t">${bdi(c.title||'')}</div><div class="cc">${esc(s.name?sname(s):c.store||'')}</div><div class="cpc">${esc(c.code)}</div><div class="nt">${bdi(c.desc||'')}</div>${c.expires?`<div class="exp">${t('ends')}${esc(c.expires)}</div>`:''}<button class="btn" data-cp="${i}" style="border:0;font:inherit">${t('copy')}</button>${c.link?`<a class="lnk" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.link.replace('https://',''))}</a>`:''}</div></div>`}).join(''):`<div id="empty" style="grid-column:1/-1">${t('coupE')}</div>`}
function fmtDay(d){try{const x=new Date(d+'T12:00:00');const ar=LG==='ar';return x.toLocaleDateString(ar?'ar-EG-u-nu-latn':'en-GB',{day:'numeric',month:'long'})}catch(e){return d}}
function lowBadge(x){try{const r=window.low30&&window.low30(x.id);if(!r)return '';if(r.atLow){const d=(r.when&&r.when!==r.last)?' · '+fmtDay(r.when):'';return '<div class="lbrow"><span class="nb lw">'+((r.days||0)>=30?t('low'):t('lowRec'))+d+'</span></div>'}if(r.when)return '<div class="lbrow"><span class="lw2">'+t('lowWas')+fmtDay(r.when)+'</span></div>';return ''}catch(e){return ''}}
function draw(){
try{localStorage.setItem('pf',JSON.stringify({s:SORT,p:MAXP,d:MIND,st:store,ct:cat}))}catch(e){}
if(coupView){chips($('st'),[{id:'cp',name:t('coup')},{id:'back',name:t('all')}],'cp',id=>{coupView=false;draw()});drawCoupons();ui();return}
 const inS=ALL.filter(x=>(store==='all'||x.store===store)&&(!favOnly||FAV.has(x.id))&&!(x.exp&&Date.parse(x.exp)<Date.now()));
 chips($('st'),[{id:'fav',name:t('fav')+' ('+FAV.size+')',ic:IC.heart},{id:'cp',name:t('coup')},{id:'all',name:t('all')}].concat(S.filter(s=>!s.hidden).map(s=>({id:s.id,name:sname(s),g:s.group==='global',ic:s.group==='global'?GLB:''}))),store,id=>{if(id==='cp'){coupView=true;draw();return}if(id==='fav'){favOnly=!favOnly;store='all'}else{favOnly=false;store=id}n=BATCH;draw()});
 const cs=C.filter(c=>inS.some(x=>x.cat===c.id));
 chips($('ct'),[{id:'all',name:t('allc')}].concat(cs.map(c=>({id:c.id,name:cname(c)}))),cat,id=>{cat=id;n=BATCH;draw()});
 const cur=S.find(s=>s.id===store);
 let L=inS.filter(x=>(cat==='all'||x.cat===cat)&&(!qs||NZ(x.title+' '+x.tar+' '+x.ten).includes(NZ(qs)))&&(!MAXP||x.price===null||x.price<=MAXP)&&(!MIND||(x.disc||0)>=MIND));
 L.sort((a,b)=>(a.price===null)-(b.price===null)||(SORT==='l'?a.price-b.price:SORT==='h'?b.price-a.price:SORT==='n'?(a.i-b.i):((b._b||0)-(a._b||0))||((a._r||0)-(b._r||0))));
 const _c=(LG==='ar'?L.length+' عرض':L.length+' offers');
 $('lab').textContent=t('nc')+' · '+_c+(cur&&LG==='ar'?' · '+cur.note:'');
 hot(L);window.__LC=L.length;
 $('empty').hidden=L.length>0;$('more').hidden=L.length<=n;
 let i0=0;$('g').innerHTML=L.slice(0,n).map(x=>{const s=S.find(u=>u.id===x.store)||{};const aff=x.aff;const gl=s.group==='global';
 const ctry=x.country?esc(x.country):(gl?GLB+esc(t('cGl')):FLG+esc(t('cEg')));
 return `<div class="card" tabindex="0" role="button" data-id="${esc(x.id)}" style="--i:${Math.min(i0++,12)}"><div class="im"><img src="${esc(x.img)}" alt="${esc(title(x))}" loading="lazy" decoding="async">${x.disc?`<span class="rib">-${x.disc}%</span>`:''}<span class="s ${gl?'g':''}">${esc(sname(s)||x.store)}</span><button class="hrt" data-a="fav" data-id="${esc(x.id)}" aria-label="${esc(t('fav'))}">${FAV.has(x.id)?IC.heart:IC.heartO}</button></div><div class="b"><div class="t">${esc(title(x))}</div><div class="pr">${x.price===null?`<span style="font-size:13px">${t('see')}</span>`:`<b>${f(x.price)} ${esc(x.cur||'ج.م')}</b>`}${x.was?`<s>${f(x.was)}</s>`:''}</div><div class="cc">${ctry}${NEWIDS.has(x.id)?' · <span class="nb">'+t('newb')+'</span>':''}${DROPS.has(x.id)?' · <span class="nb">'+t('drop')+'</span>':''}</div>${lowBadge(x)}<div class="nt">${aff?t('aff'):t('plain')}</div></div></div>`}).join('');ui()}
function left(e){let m=Math.max(0,Date.parse(e)-Date.now());const d=Math.floor(m/864e5),hh=Math.floor(m%864e5/36e5),mm=Math.floor(m%36e5/6e4);return d?d+t('day')+hh+t('h'):hh+t('h')+' '+mm+t('m')}
function track(ev,id){if(!CFG.endpoint)return;try{navigator.sendBeacon(CFG.endpoint,JSON.stringify({kind:'event',event:ev,id:id||'',t:Date.now()}))}catch(e){}}
function post(o){return fetch(CFG.endpoint,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(o)})}
async function alive(){try{const c=new AbortController(),to=setTimeout(()=>c.abort(),4500);const r=await fetch(CFG.endpoint,{mode:'cors',cache:'no-store',signal:c.signal});clearTimeout(to);const x=await r.text();return !!r.ok&&/^\s*ok/i.test(x)}catch(e){return false}}
async function translate(x){if(TR[x.id]){delete TR[x.id];draw();return}
 const to=LG==='en'?'en':'ar',from=to==='en'?'ar':'en',src=x.title;
 if(LG==='en'&&x.ten){TR[x.id]=x.ten;draw();return}if(LG==='ar'&&x.tar){TR[x.id]=x.tar;draw();return}
 try{const r=await fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(src.slice(0,300))+'&langpair='+(/[\u0600-\u06FF]/.test(src)?'ar':'en')+'|'+to);const j=await r.json();const o=j&&j.responseData&&j.responseData.translatedText;if(o&&typeof o==='string'&&!/MYMEMORY|QUERY LENGTH/i.test(o)){TR[x.id]=o.slice(0,250);draw()}}catch(e){}}
$('g').onclick=e=>{const cb=e.target.closest('button[data-cp]');if(cb){const c=COUP[+cb.dataset.cp];try{navigator.clipboard.writeText(c.code)}catch(_){}cb.textContent=t('copied');track('coupon',c.id);return}
 const b=e.target.closest('button[data-a]');if(!b)return;const id=b.dataset.id,x=ALL.find(u=>u.id===id);
 if(b.dataset.a==='fav'){if(FAV.has(id)){FAV.delete(id);FAVRM.add(id)}else{FAV.add(id);FAVRM.delete(id)}saveFav();track('fav',id);if(window.favSync)window.favSync([...FAV]);draw()}
 if(b.dataset.a==='tr')translate(x);
 if(b.dataset.a==='shr'){const u='https://inmu175-commits.github.io/egypt-deals/?d='+encodeURIComponent(x.id),tx=title(x)+(x.price!==null?' - '+x.price+' '+(x.cur||'ج.م'):'')+'\n'+u;track('share',id);if(navigator.share)navigator.share({title:x.title,text:tx});else window.open('https://wa.me/?text='+encodeURIComponent(tx))}
 if(b.dataset.a==='rep')openRep(t('rep'),'broken_link',id+' | '+x.link,'اللينك ده مش شغال: '+x.title)};
function openRep(tt,ty,ref,msg){closeMenu();$('smt').textContent=tt;$('sty').value=ty;$('spr').value=ref;$('smg').value=msg;$('sm').classList.add('show')}
document.addEventListener('click',e=>{const a=e.target.closest('a.btn');if(a)track('click',(ALL.find(u=>u.link===a.getAttribute('href'))||{}).id)});
function setDark(v){document.body.classList.toggle('dk',v);localStorage.setItem('dk',v?1:0);$('swDk').classList.toggle('on',v)}
$('dm').onclick=()=>setDark(!document.body.classList.contains('dk'));$('swDk').onclick=$('dm').onclick;
if(localStorage.getItem('dk')==='1'||(localStorage.getItem('dk')===null&&matchMedia('(prefers-color-scheme:dark)').matches))document.body.classList.add('dk');
let SZ=Number(localStorage.getItem('sz')||16);function setSz(v){SZ=Math.max(13,Math.min(22,v));localStorage.setItem('sz',SZ);document.documentElement.style.fontSize=SZ+'px';document.body.style.zoom=SZ/16}setSz(SZ);
$('sz1').onclick=()=>setSz(SZ-1);$('sz2').onclick=()=>setSz(SZ+1);
$('lAr').onclick=()=>{LG='ar';localStorage.setItem('lg','ar');TR={};draw()};$('lEn').onclick=()=>{LG='en';localStorage.setItem('lg','en');TR={};draw()};
function openMenu(){$('dr').classList.add('show');$('ov').classList.add('show')}function closeMenu(){$('dr').classList.remove('show');$('ov').classList.remove('show')}
$('mb').onclick=openMenu;$('ov').onclick=closeMenu;
$('mName').onclick=()=>{const v=prompt(t('askname'),USERNAME);if(v!==null){USERNAME=v.trim().slice(0,40);localStorage.setItem('uname',USERNAME);if(window.nameSync)window.nameSync(USERNAME);ui()}};
$('mFav').onclick=()=>{favOnly=true;store='all';n=BATCH;closeMenu();draw();scrollTo(0,0)};
$('mFavLink').onclick=async()=>{closeMenu();if(!FAV.size){tst(t('favLn'));return}const u=favLink();track('fav_link');try{await navigator.clipboard.writeText(u);tst(t('favLc'))}catch(_){prompt(t('favL'),u)}};
$('mAbout').onclick=()=>{$('abt').hidden=!$('abt').hidden};
$('mRep').onclick=()=>openRep(t('smt'),'bug','','');
$('mShare').onclick=()=>{const u='https://inmu175-commits.github.io/egypt-deals/';track('share_app');if(navigator.share)navigator.share({title:'Egypt Deals Guide',url:u});else window.open('https://wa.me/?text='+encodeURIComponent(u))};
$('mRef').onclick=()=>{closeMenu();refresh()};$('rf').onclick=()=>refresh();
$('sup').onclick=()=>openRep(t('smt'),'bug','','');
$('sclose').onclick=()=>$('sm').classList.remove('show');
$('ssend').onclick=async()=>{const m=$('smg').value.trim();if(m.length<3){$('sres').textContent='...';return}
 if($('shp').value)return;if(!CFG.endpoint){$('sres').textContent='خدمة الرسائل لسه بتتجهز. جرب كمان شوية أو كلمنا على تيليجرام.';return}
 $('sres').textContent='...';if(!(await alive())){$('sres').textContent=t('down');return}
 try{await post({kind:'report',type:$('sty').value,name:$('snm').value.slice(0,80)||name(),contact:$('sct').value.slice(0,120),message:m.slice(0,1500),ref:$('spr').value.slice(0,300),ua:navigator.userAgent.slice(0,120)});$('sres').textContent=t('sent');$('smg').value=''}catch(e){$('sres').textContent='Error'}};
setInterval(()=>{if(ALL.some(x=>x.exp))draw()},60000);
$('more').onclick=()=>{n+=BATCH;draw()};
$('q').oninput=e=>{qs=e.target.value.trim().toLowerCase();n=BATCH;draw()};
let SPLT=0;function hideSpl(){const s=$('spl');if(!s||s.dataset.h)return;s.dataset.h=1;setTimeout(()=>{s.style.animation='splo .28s ease forwards';setTimeout(()=>s.remove(),320)},Math.max(0,420-performance.now()))}
async function getData(bust){const q=bust?'?v='+Date.now():'',o=bust?{cache:'no-store'}:{};
 const ix=await fetch('data/index.json'+q,o).then(r=>r.json());
 const S0=ix.stores||[];
 const [res,cj]=await Promise.all([Promise.all(S0.map(s=>fetch(s.file+q,o).then(r=>r.json()).catch(()=>({items:[]})))),fetch('data/coupons.json'+q,o).then(r=>r.json()).catch(()=>null)]);
 return {ix,res,cj}}
async function load(bust){const d=await getData(bust);try{localStorage.setItem('fc',JSON.stringify(d))}catch(e){}build(d)}
function build(d){const q='';const ix=d.ix,res=d.res;
 C=ix.categories;S=ix.stores;UPD=ix.updated||'';CFG=ix.support||{};if(!/^https:\/\/script\.google\.com\/macros\/s\//.test(CFG.endpoint||''))CFG={};
 $('soc').innerHTML=(ix.social||[]).filter(s=>/^https:\/\//.test(s.url)).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener" style="background:${esc(s.color||'#555')}"><i>${esc(s.icon||'')}</i>${esc(s.name)}</a>`).join('');
 const out=[],seen=new Set();
 res.forEach((r,i)=>{const s=S[i];(Array.isArray(r.items)?r.items:[]).slice(0,500).forEach(x0=>{const x=clean(x0);if(!x||!x.id||seen.has(x.id))return;seen.add(x.id);if(s&&s.browse_only){x.price=null;x.was=null;x.disc=null;x.key=''}
  if(x.price!==null&&(!x.cur||x.cur==='ج.م'||x.cur==='EGP')&&(x.price<10||(x.was&&x.was>5*x.price)))return;
  const link=x.link||'';
  const ok=s.affiliate&&(s.id==='jumia'?/^https:\/\/jmia\.io\//.test(link):s.id==='amazon'?/[?&]tag=egyptdeals0be-21/.test(link):true);
  if(!C.some(c=>c.id===x.cat))x.cat='other';
  const ph=/media-placeholder/.test(x.img);out.push(Object.assign({},x,{store:s.id,aff:ok,ph:ph,img:ph?NOIMG:x.img}))})});
 for(let i=out.length-1;i>=0;i--){if(out[i].price===null)out.splice(i,1)}
 out.forEach((x,i)=>{x.i=i});out.forEach(x=>{x._r=Math.random();x._b=Math.floor((x.disc||0)/10)});
 if(SEEN){out.forEach(x=>{if(!SEEN.includes(x.id))NEWIDS.add(x.id);const h=PH[x.id];if(x.price!==null&&h&&h<x.price===false&&h>x.price)DROPS.add(x.id)})}
 if(NEWIDS.size>out.length*0.6)NEWIDS.clear();
 out.forEach(x=>{if(x.price!==null)PH[x.id]=x.price});localStorage.setItem('ph',JSON.stringify(PH));localStorage.setItem('seen',JSON.stringify(out.map(x=>x.id)));
 try{const cj=d.cj;COUP=(Array.isArray(cj.coupons)?cj.coupons:[]).filter(c=>c&&c.id!=='temu-ref-1').slice(0,100).map(c=>({id:String(c.id||'').slice(0,40),store:String(c.store||'').slice(0,20),code:String(c.code||'').slice(0,40),title:String(c.title||'').slice(0,100),desc:String(c.desc||'').slice(0,300),expires:c.expires?String(c.expires).slice(0,30):'',link:/^https:\/\/(t\.me\/|www\.facebook\.com\/|egyptdealsguide\.blogspot\.com)/.test(c.link||'')||okLink(c.link)?String(c.link):''})).filter(c=>c.code);COUP=COUP.map(c=>/ScriptDollar/i.test(c.title)&&/Animals & Nature/i.test(c.desc)?Object.assign({},c,{desc:'كود LAUNCH15 بيدّي 4 دولار خصم على كل باك من باقات جومرود (مش على الباندل). اكتبه في صفحة الدفع.'}):c)}catch(e){COUP=[]}
 ALL=out;if(HPEND&&!HPEND.done){HPEND.done=1;const ids=new Set(out.map(x=>x.id));const add=HPEND.filter(i=>ids.has(i)&&!FAV.has(i));add.forEach(i=>{FAV.add(i);FAVRM.delete(i)});saveFav();try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash=''}if(add.length)tst(t('favLi').replace('{n}',add.length))}
 if(store!=='all'&&!S.some(s=>s.id===store))store='all';draw();hideSpl()}
let busy=false;async function refresh(){if(busy)return;busy=true;const p=$('ptr');p.style.top='12px';p.classList.add('spin');$('rf').classList.add('ld');
 try{if(window.caches){const k=await caches.keys();await Promise.all(k.map(x=>caches.delete(x)))}await load(true)}catch(e){}
 p.classList.remove('spin');p.style.top='-50px';$('rf').classList.remove('ld');busy=false}
let y0=null;addEventListener('touchstart',e=>{y0=(scrollY<=0&&!$('dr').classList.contains('show'))?e.touches[0].clientY:null},{passive:true});
addEventListener('touchmove',e=>{if(y0===null)return;const d=e.touches[0].clientY-y0;if(d>0)$('ptr').style.top=Math.min(d/2,60)-40+'px'},{passive:true});
addEventListener('touchend',e=>{if(y0===null)return;const d=e.changedTouches[0].clientY-y0;y0=null;if(d>110)refresh();else $('ptr').style.top='-50px'});
try{$('so').value=SORT;if(MAXP)$('mp').value=MAXP;const _l=$('lab');if(_l)_l.setAttribute('aria-live','polite')}catch(e){}
ui();(function(){let c=null,cs='';try{cs=localStorage.getItem('fc')||'';c=cs?JSON.parse(cs):null}catch(e){c=null}
 if(c&&c.ix&&c.res){try{build(c)}catch(e){c=null}}
 getData(false).then(d=>{const ns=JSON.stringify(d);if(!c||ns!==cs){try{localStorage.setItem('fc',ns)}catch(e){}build(d)}}).catch(()=>{if(!c)hideSpl()})})();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js',{scope:'./'});
setTimeout(()=>{const s=document.getElementById('spl');if(s)s.remove()},4500);

$('so').onchange=e=>{SORT=e.target.value;n=BATCH;draw()};$('mp').oninput=e=>{MAXP=Number(e.target.value)||0;n=BATCH;draw()};
if(!localStorage.getItem('ob')){$('ob').classList.add('show');$('obg').onclick=()=>{localStorage.setItem('ob','1');$('ob').classList.remove('show')}}
let DIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();DIP=e;$('mInst').hidden=false});$('mInst').onclick=async()=>{if(DIP){DIP.prompt();DIP=null;$('mInst').hidden=true}};
window.APP={setUser(u){USER=u;ui()},getFav:()=>[...FAV],mergeFav(a,rm){(rm||[]).slice(0,300).forEach(i=>FAVRM.add(String(i)));(a||[]).slice(0,300).forEach(i=>{i=String(i);if(!FAVRM.has(i))FAV.add(i)});FAVRM.forEach(i=>FAV.delete(i));saveFav();draw()},getRm:()=>[...FAVRM],favLink,t,get lang(){return LG},ui,track};
/* biggest drops banner (data/drops.json, written by scripts/build_drops.py) */
(function(){
 const el=document.createElement('div'); el.id='dropB'; el.hidden=true;
 const hot=document.getElementById('hot');
 if(hot&&hot.parentNode) hot.parentNode.insertBefore(el,hot); else document.body.appendChild(el);
 const st=document.createElement('style');
 st.textContent='#dropB{margin:10px 0;padding:10px 12px;border-radius:14px;background:linear-gradient(135deg,#e8fff1,#f3fff8);border:1px solid #bfe8d0;font-family:inherit}'+
  '#dropB .dbh{font-weight:700;font-size:15px;margin-bottom:6px;color:#0b6b3a}'+
  '#dropB .dbl{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px}'+
  '#dropB .db{flex:0 0 auto;width:132px;text-decoration:none;color:inherit;background:#fff;border:1px solid #e6e6ee;border-radius:10px;padding:6px;display:block}'+
  '#dropB .db img{width:100%;height:76px;object-fit:contain;background:#fff;border-radius:6px}'+
  '#dropB .db b{display:block;color:#0b6b3a;font-size:13px;margin-top:4px}'+
  '#dropB .db span{display:block;font-size:12px;color:#333}'+
  '#dropB .db small{display:block;font-size:11px;color:#777;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
 document.head.appendChild(st);
 const T=window.APP&&window.APP.t?window.APP.t:null;
 fetch('data/drops.json?v='+Math.floor(Date.now()/3600000)).then(r=>r.ok?r.json():null).then(function(j){
   if(!j||!j.drops||!j.drops.length) return;
   const ar=(localStorage.getItem('lg')||'ar')==='ar';
   /* paying drops first, then the rest; never empty the banner just because
      a drop pays nothing - the builder decides when paying-only is safe */
   const ds=j.drops.slice().sort(function(a,b){return (a.pays===true?0:1)-(b.pays===true?0:1)||b.pct-a.pct;});
   const when=j.checked_at?(ar?' · آخر فحص ':' · checked ')+j.checked_at:'';
   const head=(ar?('⬇ نزل السعر النهاردة · '+ds.length+' عرض'):('⬇ Price drops today · '+ds.length+' deals'))+when;
   el.innerHTML='<div class="dbh">'+head+'</div><div class="dbl">'+ds.slice(0,8).map(function(d){
     const t=(d.title||'').slice(0,60);
     const price=Number(d.price).toLocaleString('en-US')+' '+(d.cur||'ج.م');
     return '<a class="db" href="'+String(d.link||'').replace(/"/g,'&quot;')+'" target="_blank" rel="noopener sponsored">'+
       '<img src="'+String(d.img||'').replace(/"/g,'&quot;')+'" alt="" loading="lazy">'+
       '<b><bdi dir="ltr">-'+d.pct+'%</bdi></b><span>'+price+'</span>'+(d.was?'<span style="color:#888">'+Number(d.was).toLocaleString('en-US')+'</span>':'')+'<small>'+t.replace(/</g,'&lt;')+'</small>'+(j.checked_at?'<small style="color:#0b6b3a">'+(ar?'آخر فحص ':'checked ')+j.checked_at.slice(11)+'</small>':'')+'</a>';
   }).join('')+'</div>';
   el.hidden=false;
 }).catch(function(){});
})();
