(function(){
const $=i=>document.getElementById(i),ar=()=>(window.APP&&window.APP.lang)!=='en';
const L={ar:{h:'الناس جربوه؟',ok:'نفع',no:'مانفعش',used:n=>n+' جربوا العرض ده',none:'كن أول من يقيّم',login:'سجل دخول الأول عشان تقيّم أو تعلّق',cm:'التعليقات',ph:'اكتب تعليقك (٢٠٠ حرف، من غير روابط)',send:'نشر',rep:'إبلاغ',reped:'تم الإبلاغ، شكرا',empty:'مفيش تعليقات لسه',err:'حصل خطأ، جرب تاني',mine:'صوتك: ',fail:'تعذر تحميل التقييمات',nolink:'ممنوع الروابط في التعليقات'},
en:{h:'Did it work for people?',ok:'Worked',no:"Didn't work",used:n=>n+' tried this deal',none:'Be the first to rate',login:'Sign in first to vote or comment',cm:'Comments',ph:'Write a comment (200 chars, no links)',send:'Post',rep:'Report',reped:'Reported, thanks',empty:'No comments yet',err:'Something went wrong, try again',mine:'Your vote: ',fail:'Could not load ratings',nolink:'Links are not allowed in comments'}};
const t=k=>L[ar()?'ar':'en'][k];
const san=s=>String(s||'').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,60);
const BAD=/https?:|www\.|\.com\b|\.net\b|\.me\//i;
let M=null,cache={};
async function fb(){if(M)return M;for(let i=0;i<60&&!window.FBX;i++)await new Promise(r=>setTimeout(r,100));const m=await window.FBX.load();try{await m.auth.authStateReady()}catch(e){}M=m;return m}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function openLogin(){const a=$('am');if(a)a.classList.add('show');if(window.authUI)try{document.getElementById('amt')&&0}catch(e){}}
async function counts(m,id){const {fs,db}=m,c=fs.collection(db,'votes');
 const q=v=>fs.getCountFromServer(fs.query(c,fs.where('deal','==',id),fs.where('v','==',v))).then(r=>r.data().count);
 const [a,b]=await Promise.all([q(1),q(0)]);return {ok:a,no:b}}
async function build(box,id){
 box.textContent='';const sid=san(id);
 const h=el('div','s2h',t('h'));const row=el('div','s2r');
 const bOk=el('button','s2b g'),bNo=el('button','s2b r'),info=el('div','s2i','…');
 bOk.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M1 21h4V9H1zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3a1.5 1.5 0 0 0-.44-1.06L14.17 1 7.58 7.59A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.8-1.1l3-7A2 2 0 0 0 23 12z"/></svg>';
 bNo.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="transform:scaleY(-1)"><path d="M1 21h4V9H1zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3a1.5 1.5 0 0 0-.44-1.06L14.17 1 7.58 7.59A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.8-1.1l3-7A2 2 0 0 0 23 12z"/></svg>';
 const sOk=el('span','',t('ok')),sNo=el('span','',t('no'));bOk.append(sOk);bNo.append(sNo);
 row.append(bOk,bNo);
 const cm=el('div','s2h',t('cm')),list=el('div','s2l'),form=el('div','s2f'),inp=el('textarea');inp.maxLength=200;inp.rows=2;inp.placeholder=t('ph');
 const send=el('button','s2s',t('send')),msg=el('div','s2m');form.append(inp,send);
 box.append(h,row,info,cm,list,form,msg);
 let mine=null,cn={ok:0,no:0};
 const paint=()=>{const n=cn.ok+cn.no;info.textContent=n?t('used')(n):t('none');bOk.classList.toggle('on',mine===1);bNo.classList.toggle('on',mine===0);sOk.textContent=t('ok')+' ('+cn.ok+')';sNo.textContent=t('no')+' ('+cn.no+')'};
 paint();
 let m;try{m=await fb()}catch(e){info.textContent=t('fail');return}
 const {fs,db}=m;
 const uid=()=>m.auth.currentUser&&m.auth.currentUser.uid;
 const load=async()=>{try{cn=await counts(m,sid);if(uid()){const s=await fs.getDoc(fs.doc(db,'votes',sid+'_'+uid()));mine=s.exists()?s.data().v:null}paint()}catch(e){info.textContent=t('fail');info.title=String(e.code||e.message)}};
 const loadC=async()=>{try{const s=await fs.getDocs(fs.query(fs.collection(db,'comments'),fs.where('deal','==',sid),fs.limit(40)));
  const rows=s.docs.map(d=>Object.assign({id:d.id},d.data())).filter(c=>(c.rc||0)<3).sort((a,b)=>((b.ts&&b.ts.seconds)||0)-((a.ts&&a.ts.seconds)||0)).slice(0,20);
  list.textContent='';if(!rows.length){list.append(el('div','s2e',t('empty')));return}
  rows.forEach(c=>{const r=el('div','s2c'),top=el('div','s2t'),nm=el('b','',String(c.name||'').slice(0,40)),rp=el('button','s2x',t('rep'));
   rp.onclick=async()=>{if(!uid()){msg.textContent=t('login');openLogin();return}
    try{const b=fs.writeBatch(db);b.set(fs.doc(db,'reports',c.id+'_'+uid()),{comment:c.id,uid:uid(),ts:fs.serverTimestamp()});b.update(fs.doc(db,'comments',c.id),{rc:fs.increment(1)});await b.commit();rp.disabled=true;rp.textContent=t('reped')}catch(e){rp.disabled=true;rp.textContent=t('reped')}};
   top.append(nm,rp);r.append(top,el('div','s2p',String(c.text||'').slice(0,200)));list.append(r)})}catch(e){list.textContent='';list.append(el('div','s2e',t('fail')))}};
 const vote=async v=>{if(!uid()){msg.textContent=t('login');openLogin();return}msg.textContent='';
  try{await fs.setDoc(fs.doc(db,'votes',sid+'_'+uid()),{deal:sid,uid:uid(),v,ts:fs.serverTimestamp()});await load()}catch(e){msg.textContent=t('err')}};
 bOk.onclick=()=>vote(1);bNo.onclick=()=>vote(0);
 send.onclick=async()=>{if(!uid()){msg.textContent=t('login');openLogin();return}const tx=inp.value.trim();if(tx.length<2)return;if(BAD.test(tx)){msg.textContent=t('nolink');return}
  const u=m.auth.currentUser;let nm=u.displayName||'';if(!nm){try{const d=await fs.getDoc(fs.doc(db,'users',u.uid));nm=(d.exists()&&d.data().name)||''}catch(e){}}nm=(nm||(ar()?'مستخدم ':'User ')+u.uid.slice(0,4)).slice(0,40);send.disabled=true;msg.textContent='';
  try{await fs.addDoc(fs.collection(db,'comments'),{deal:sid,uid:u.uid,name:nm,text:tx.slice(0,200),ts:fs.serverTimestamp(),rc:0});inp.value='';await loadC()}catch(e){msg.textContent=t('err')}send.disabled=false};
 load();loadC()}
function attach(){const sb=document.querySelector('#shc .sb');if(!sb||sb.querySelector('.s2'))return;
 const b=sb.querySelector('[data-a="shr"]');const id=b&&b.dataset.id;if(!id)return;
 const box=el('div','s2');sb.append(box);build(box,id)}
const shc=$('shc');if(shc&&shc.querySelector('.sb'))setTimeout(attach,0);if(shc)new MutationObserver(()=>{if(shc.querySelector('.sb')&&!shc.querySelector('.s2'))attach()}).observe(shc,{childList:true});
})();
