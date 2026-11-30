(function(){
var APPID='a881d099-0cf9-4a67-8e13-0a0497efd9e8';
if(!('serviceWorker'in navigator)||!('PushManager'in window))return;
setTimeout(function(){var s=document.createElement('script');s.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';s.defer=true;document.head.appendChild(s)},3500);
window.OneSignalDeferred=window.OneSignalDeferred||[];
function favs(){try{return JSON.parse(localStorage.getItem('fav')||'[]')}catch(e){return[]}}
var last={};
function syncTags(OS){var cur={};favs().slice(0,60).forEach(function(i){cur['f_'+String(i).replace(/[^a-z0-9_-]/gi,'').slice(0,40)]='1'});
 var add={},del=[];Object.keys(cur).forEach(function(k){if(!last[k])add[k]='1'});Object.keys(last).forEach(function(k){if(!cur[k])del.push(k)});
 if(Object.keys(add).length)OS.User.addTags(add);if(del.length)OS.User.removeTags(del);last=cur}
OneSignalDeferred.push(async function(OS){
 window.__os=OS;
 try{await OS.init({appId:APPID,serviceWorkerPath:'push/OneSignalSDKWorker.js',serviceWorkerParam:{scope:'/egypt-deals/push/'},allowLocalhostAsSecureOrigin:false,notifyButton:{enable:false},promptOptions:{}})}catch(e){}
 if(OS.Notifications.permission){syncTags(OS)}
 OS.Notifications.addEventListener('permissionChange',function(g){if(g)syncTags(OS)});
 var si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){si.apply(this,arguments);if(k==='fav'&&window.__os&&window.__os.Notifications.permission)try{syncTags(window.__os)}catch(e){}};
});
window.enablePush=function(){OneSignalDeferred.push(function(OS){OS.Notifications.requestPermission().then(function(){document.dispatchEvent(new Event('pushchange'))})})};
})();
