(function(){
const firebaseConfig = {
  apiKey: "AIzaSyBS7OljrZyDsM0Mn6jeBuNBwxII0p9bsf8",
  authDomain: "capybaraskolan.firebaseapp.com",
  projectId: "capybaraskolan",
  storageBucket: "capybaraskolan.firebasestorage.app",
  messagingSenderId: "731450376189",
  appId: "1:731450376189:web:6c835db575a7004cba6394",
  measurementId: "G-6RBZW0CF8J"
};

let db=null,unsub=null,syncTimer=null,applyingRemote=false,syncStatus='idle',syncMsg='',lastJson='';
const CODE_KEY='capy_sync_code';
const TS_KEY='capy_sync_ts';
const safeEsc=typeof esc==='function'?esc:(s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])));

function cleanCode(raw){
 return String(raw||'').trim().toLowerCase().replace(/[^a-z0-9åäö_-]/g,'');
}
function getCode(){
 return cleanCode(localStorage.getItem(CODE_KEY)||'');
}
function snapshotS(){
 try{return typeof S!=='undefined'?JSON.stringify(S):'';}catch(e){return'';}
}

function initDb(){
 if(db)return db;
 if(typeof firebase==='undefined'||!firebase.firestore)return null;
 if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
 db=firebase.firestore();
 return db;
}

function applyRemoteState(remoteStr,remoteTs){
 try{
  const parsed=JSON.parse(remoteStr);
  if(!parsed||typeof parsed!=='object'||typeof S==='undefined')return;
  applyingRemote=true;
  Object.keys(S).forEach(k=>{delete S[k]});
  Object.assign(S,parsed);
  lastJson=snapshotS();
  localStorage.setItem(TS_KEY,String(remoteTs||Date.now()));
  if(typeof _origSave==='function')_origSave();
  applyingRemote=false;
  syncStatus='ok';
  syncMsg='Synkad från molnet!';
  if(typeof render==='function')render();
  ensureSyncBar();
 }catch(e){
  applyingRemote=false;
 }
}

function pushNow(code){
 const store=initDb();
 if(!store||!code||typeof S==='undefined')return Promise.resolve();
 const now=Date.now();
 const json=snapshotS();
 lastJson=json;
 localStorage.setItem(TS_KEY,String(now));
 syncStatus='syncing';
 updateBadge();
 return store.collection('profiles').doc(code).set({
  state:json,
  stars:S.stars||0,
  updatedAt:now
 }).then(()=>{
  syncStatus='ok';
  syncMsg='Sparat i molnet';
  updateBadge();
 }).catch(err=>{
  syncStatus='err';
  syncMsg='Kunde inte synka: '+err.message;
  updateBadge();
 });
}

function queuePush(){
 const code=getCode();
 if(!code||applyingRemote)return;
 clearTimeout(syncTimer);
 syncTimer=setTimeout(()=>pushNow(code),700);
}

function checkLocalChange(){
 const code=getCode();
 if(!code||applyingRemote)return;
 const cur=snapshotS();
 if(cur&&cur!==lastJson){
  lastJson=cur;
  queuePush();
 }
}

function listenProfile(code){
 if(unsub){unsub();unsub=null;}
 const store=initDb();
 if(!store||!code)return;
 unsub=store.collection('profiles').doc(code).onSnapshot(doc=>{
  if(!doc.exists)return;
  const d=doc.data()||{};
  const localTs=Number(localStorage.getItem(TS_KEY)||0);
  if(d.state&&Number(d.updatedAt||0)>localTs+500){
   applyRemoteState(d.state,d.updatedAt);
  }else{
   syncStatus='ok';
   updateBadge();
  }
 },err=>{
  syncStatus='err';
  syncMsg='Anslutningsfel: '+err.message;
  updateBadge();
 });
}

window.connectSyncCode=async function(inputVal){
 const code=cleanCode(inputVal);
 if(code.length<4){
  syncStatus='err';
  syncMsg='Skriv minst 4 bokstäver eller siffror i koden.';
  if(typeof render==='function')render();
  return;
 }
 const store=initDb();
 if(!store){
  syncStatus='err';
  syncMsg='Molntjänsten laddar fortfarande, prova igen om en sekund.';
  if(typeof render==='function')render();
  return;
 }
 syncStatus='syncing';
 syncMsg='Kopplar upp...';
 if(typeof render==='function')render();
 try{
  const ref=store.collection('profiles').doc(code);
  const snap=await ref.get();
  localStorage.setItem(CODE_KEY,code);
  if(snap.exists&&snap.data()&&snap.data().state){
   applyRemoteState(snap.data().state,snap.data().updatedAt);
   syncMsg='Hämtade profilen ”'+code+'” från molnet!';
  }else{
   await pushNow(code);
   syncMsg='Skapade molnprofil ”'+code+'” och sparade dina framsteg!';
  }
  listenProfile(code);
  if(typeof render==='function')render();
 }catch(err){
  syncStatus='err';
  syncMsg='Fel vid koppling: '+err.message;
  if(typeof render==='function')render();
 }
};

window.forcePushSync=async function(){
 const code=getCode();
 if(!code)return;
 syncMsg='Skickar till molnet...';
 if(typeof render==='function')render();
 await pushNow(code);
 syncMsg='Klart! Denna enhets framsteg är nu sparade i molnet.';
 if(typeof render==='function')render();
};

window.forcePullSync=async function(){
 const code=getCode();
 const store=initDb();
 if(!code||!store)return;
 syncMsg='Hämtar från molnet...';
 if(typeof render==='function')render();
 try{
  const snap=await store.collection('profiles').doc(code).get();
  if(snap.exists&&snap.data()&&snap.data().state){
   applyRemoteState(snap.data().state,snap.data().updatedAt);
   syncMsg='Hämtade senaste sparningen från molnet!';
  }else{
   syncMsg='Hittade ingen sparning för den här koden ännu.';
  }
 }catch(err){
  syncStatus='err';
  syncMsg='Fel: '+err.message;
 }
 if(typeof render==='function')render();
};

window.disconnectSync=function(){
 if(unsub){unsub();unsub=null;}
 localStorage.removeItem(CODE_KEY);
 localStorage.removeItem(TS_KEY);
 syncStatus='idle';
 syncMsg='Bortkopplad från molnet på den här enheten.';
 if(typeof render==='function')render();
};

const _origSave=window.save;
if(typeof _origSave==='function'){
 window.save=function(){
  _origSave();
  lastJson=snapshotS();
  queuePush();
 };
}

function updateBadge(){
 const el=document.getElementById('sync-pill');
 if(!el)return;
 const code=getCode();
 el.innerHTML=code
  ?`☁️ Synkad: <b>${safeEsc(code)}</b> ${syncStatus==='syncing'?'⏳':(syncStatus==='err'?'⚠️':'✅')}`
  :`☁️ Molnsynk: <b>Av</b> (tryck för att koppla)`;
}

function ensureSyncBar(){
 const app=document.getElementById('app');
 if(!app)return;
 if(app.querySelector('.nav')){
  const old=document.getElementById('sync-bar');
  if(old)old.remove();
  return;
 }
 if(document.getElementById('sync-bar')){
  updateBadge();
  return;
 }
 const bar=document.createElement('div');
 bar.id='sync-bar';
 bar.style.cssText='display:flex;justify-content:center;margin:0 0 10px';
 bar.innerHTML=`<button id="sync-pill" onclick="go('sync')" style="background:var(--soft);font-size:14px;padding:7px 14px;min-height:36px;border-radius:999px"></button>`;
 const firstCard=app.querySelector('.card');
 if(firstCard)app.insertBefore(bar,firstCard);
 else app.prepend(bar);
 updateBadge();
}

const _origRender=window.render;
if(typeof _origRender==='function'){
 window.render=function(){
  _origRender();
  ensureSyncBar();
  checkLocalChange();
 };
}

if(typeof CUSTOM_VIEWS!=='undefined'){
 CUSTOM_VIEWS['sync']={
  render(){
   const code=getCode();
   const statusBox=syncMsg
    ?`<div style="margin-top:10px;padding:10px;border-radius:12px;background:${syncStatus==='err'?'rgba(239,68,68,.18)':'rgba(46,196,182,.18)'};font-size:15px">${safeEsc(syncMsg)}</div>`
    :'';
   if(!code){
    return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
    <div class="card" style="text-align:center">
     <h2 style="margin:2px 0">☁️ Molnsynk mellan enheter</h2>
     <p class="small">Skriv in en hemlig profilkod (minst 4 tecken) för att spara dina stjärnor, kläder och läskapitel i molnet.</p>
     <input id="sync-inp" type="text" placeholder="T.ex. capy2026" autocapitalize="none" autocorrect="off" style="width:100%;max-width:280px;padding:12px;font-size:18px;border-radius:12px;border:2px solid var(--acc);text-align:center;margin:10px 0">
     <div><button class="big" style="width:100%;max-width:280px;font-size:18px" onclick="connectSyncCode(document.getElementById('sync-inp').value)">🚀 Koppla profilkod</button></div>
     ${statusBox}
     <p class="small" style="margin-top:12px;opacity:.8"><b>Tips:</b> Börja på iPaden där ni redan har alla stjärnor så sparas de upp till molnet först. Skriv sedan in samma kod på telefonen eller datorn!</p>
    </div>`;
   }
   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card" style="text-align:center">
    <h2 style="margin:2px 0">☁️ Molnsynk är aktiv</h2>
    <p style="font-size:18px;margin:8px 0">Profilkod: <b>${safeEsc(code)}</b> ✅</p>
    <p class="small">Alla nya stjärnor, köpta prylar och avklarade kapitel sparas automatiskt så att du kan spela på både iPad, mobil och dator.</p>
    ${statusBox}
    <div class="row" style="margin-top:12px">
     <button style="background:var(--soft);font-size:14px;padding:10px 8px" onclick="forcePushSync()">⬆️ Spara denna enhet till molnet</button>
     <button style="background:var(--soft);font-size:14px;padding:10px 8px" onclick="forcePullSync()">⬇️ Hämta senaste från molnet</button>
    </div>
    <div style="margin-top:12px">
     <button style="background:transparent;border:1px solid rgba(255,255,255,.25);font-size:13px;min-height:36px;padding:6px 12px" onclick="disconnectSync()">Koppla bort den här enheten</button>
    </div>
   </div>`;
  }
 };
}

function startObserver(){
 const appEl=document.getElementById('app');
 if(appEl&&typeof MutationObserver!=='undefined'){
  new MutationObserver(()=>{ensureSyncBar();checkLocalChange();}).observe(appEl,{childList:true});
 }
 ensureSyncBar();
}

lastJson=snapshotS();
if(document.readyState==='loading'){
 document.addEventListener('DOMContentLoaded',startObserver);
}else{
 startObserver();
}

if(getCode()){
 setTimeout(()=>listenProfile(getCode()),250);
}
})();