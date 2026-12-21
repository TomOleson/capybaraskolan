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

let db=null,unsub=null,unsubChild=null;
let syncTimer=null,applyingRemote=false,syncStatus='idle',syncMsg='',lastJson='';
let cloudBackups=[],autoBkChecked=false,setupRole='child',gamesTotalMigrated=false;
let childDocData=null,childCodeActive='';
let remoteReady=false,lastSeenRemoteTs=0,pullInFlight=false,lastPullAt=0;

const CS_KEY='cs';
const CODE_KEY='capy_sync_code';
const ROLE_KEY='capy_sync_role';
const NAME_KEY='capy_sync_name';
const CHILD_KEY='capy_active_child';
const TS_KEY='capy_sync_ts';
const CMD_KEY='capy_seen_cmd';
const CHAT_SEEN_KEY='capy_seen_chat';
const PARENT_STATS_KEY='capy_parent_stats';
const GRADE_KEY='capy_grade_chosen';
const BUSY_VIEWS=new Set(['quiz','catch','snake','pirate','run','maze','paint','dots','scratch','mem','find','balloon','band','hurdle','bubbles','pause']);

const freshState=()=>({stars:0,kp:0,owned:[],worn:{},av:'capy',scene:'winter',custom:[],mstrat:'all',tab:2,unlockedGames:[]});
const safeEsc=typeof esc==='function'?esc:(s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])));
const cleanCode=raw=>String(raw||'').trim().toLowerCase().replace(/[^a-z0-9åäö_-]/g,'');
const getCode=()=>cleanCode(localStorage.getItem(CODE_KEY)||'');
const getRole=()=>localStorage.getItem(ROLE_KEY)==='parent'?'parent':'child';
const getActiveChildCode=()=>getRole()==='child'?getCode():cleanCode(localStorage.getItem(CHILD_KEY)||childCodeActive||'');
const snapshotS=()=>{try{return typeof S!=='undefined'?JSON.stringify(S):'';}catch(e){return'';}};
const curDate=()=>typeof today==='function'?today():new Date().toLocaleDateString('sv-SE');
const isBusyView=()=>typeof view!=='undefined'&&BUSY_VIEWS.has(view);

function resetLocalChildState(){
 clearTimeout(syncTimer);syncTimer=null;
 try{localStorage.removeItem(CS_KEY);}catch(e){}
 try{localStorage.removeItem(GRADE_KEY);}catch(e){}
 if(typeof S!=='undefined'){
  applyingRemote=true;
  Object.keys(S).forEach(k=>{delete S[k];});
  Object.assign(S,freshState());
  applyingRemote=false;
 }
 lastJson=snapshotS();
}

function getDisplayName(){
 const stored=(localStorage.getItem(NAME_KEY)||'').trim();
 if(stored)return stored;
 if(getRole()==='parent')return'Förälder';
 if(typeof S!=='undefined'&&S.profileName)return String(S.profileName).trim();
 return'Capy';
}
function curWeek(dt){
 if(!dt&&typeof weekKey==='function')return weekKey();
 const d=dt||new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
 t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));
 const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));
 return t.getUTCFullYear()+'-W'+Math.ceil((((t-y)/86400000)+1)/7);
}
function calcWeekStars(stObj){
 const src=stObj||(typeof S!=='undefined'?S:null);
 if(!src||!src.stats||!src.stats.days)return 0;
 const wk=curWeek();let sum=0;
 for(const [dStr,row] of Object.entries(src.stats.days)){
  const p=dStr.split('-').map(Number);
  if(p.length===3&&curWeek(new Date(p[0],p[1]-1,p[2]))===wk)sum+=(row&&row.stars)||0;
 }
 return sum;
}
function calcGamesTotal(stObj){
 const s=stObj||(typeof S!=='undefined'?S:{});
 const runFruit=Number(s.runHiFruit)||0;
 const runMath=Number(s.runHiMath)||0;
 const runScore=Math.max(runFruit+runMath,Number(s.runHi)||0);
 return (Number(s.catchHiFruit)||0)+(Number(s.catchHiMath)||0)+(Number(s.snakeHi)||0)+(Number(s.pirateHi)||0)+runScore+Math.max(0,((Number(s.mazeLvl)||1)-1)*25)+(Number(s.findHi)||0)*25+(Number(s.balloonHi)||0)+(Number(s.bandHi)||0)*15+(Number(s.hurdleHi)||0)+(Number(s.hurdleHiMath)||0)+(Number(s.bubblesHi)||0);
}
function miniAvSvg(av,worn,size=46){
 if(typeof avSvg!=='function'||typeof S==='undefined')return'<span style="font-size:28px">🦫</span>';
 const origAv=S.av,origWorn=S.worn;
 try{S.av=av||'capy';S.worn=(worn&&typeof worn==='object')?worn:{};return avSvg(size,'');}
 catch(e){return'<span style="font-size:28px">🦫</span>';}
 finally{S.av=origAv;S.worn=origWorn;}
}
function initDb(){
 if(db)return db;
 if(typeof firebase==='undefined'||!firebase.firestore)return null;
 if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
 db=firebase.firestore();
 return db;
}
function handleIncomingCmd(cmd){
 if(!cmd||!cmd.id)return;
 if(cmd.id===(localStorage.getItem(CMD_KEY)||''))return;
 localStorage.setItem(CMD_KEY,cmd.id);
 if(Date.now()-Number(cmd.at||0)>3600000)return;
 if(typeof window.handleRemoteCmd==='function')window.handleRemoteCmd(cmd);
}
function maybeAutoBackup(code){
 if(autoBkChecked||!code||typeof S==='undefined'||getRole()!=='child')return;
 autoBkChecked=true;
 const wk=curWeek();
 if(cloudBackups.some(b=>b&&b.week===wk))return;
 if(!(S.stars>0)&&!(S.owned&&S.owned.length))return;
 window.createCloudBackup(true);
}

/* --- ATOMISKA ADMIN- & VÄN-UPPDATERINGAR --- */
function applyAdminActionToObj(targetS,act){
 if(!targetS||!act||!act.type)return false;
 if(act.type==='grant'){
  const st=Number(act.stars)||0,kp=Number(act.kp)||0;
  if(st>0){targetS.stars=(targetS.stars||0)+st;if(typeof S!=='undefined'&&targetS===S&&typeof logBonusStars==='function')logBonusStars(st);}
  if(kp>0)targetS.kp=(targetS.kp||0)+kp;
  const parts=[st>0?`+${st} ⭐`:'',kp>0?`+${kp} 🍬`:''].filter(Boolean);
  if(parts.length)(targetS.cl=targetS.cl||[]).push({n:`Bonus från ${act.by||'vuxen'} (${parts.join(', ')})`,d:curDate()});
  return true;
 }
 if(act.type==='add_custom'&&Array.isArray(act.items)){
  targetS.custom=targetS.custom||[];
  act.items.forEach(it=>{if(it&&it.q&&it.a&&!targetS.custom.some(c=>c.q===it.q&&c.a===it.a))targetS.custom.push(it);});
  return true;
 }
 if(act.type==='del_custom'&&Array.isArray(targetS.custom)){
  const idx=targetS.custom.findIndex(c=>c.q===act.q&&c.a===act.a);
  if(idx>=0)targetS.custom.splice(idx,1);
  return true;
 }
 if(act.type==='clear_custom'){targetS.custom=[];return true;}
 if(act.type==='add_rw'&&act.item){(targetS.rw=targetS.rw||[]).push(act.item);return true;}
 if(act.type==='grant_rw'&&Array.isArray(targetS.rw)){
  const idx=targetS.rw.findIndex(r=>r.n===act.name);
  if(idx>=0){
   const r=targetS.rw[idx];
   if(r.stars>0){targetS.stars=(targetS.stars||0)+r.stars;if(typeof S!=='undefined'&&targetS===S&&typeof logBonusStars==='function')logBonusStars(r.stars);}
   if(r.kp>0)targetS.kp=(targetS.kp||0)+r.kp;
   (targetS.cl=targetS.cl||[]).push({n:r.n,d:curDate()});
   targetS.rw.splice(idx,1);
  }
  return true;
 }
 if(act.type==='del_rw'&&Array.isArray(targetS.rw)){
  const idx=targetS.rw.findIndex(r=>r.n===act.name);
  if(idx>=0)targetS.rw.splice(idx,1);
  return true;
 }
 if(act.type==='add_gift'&&act.gift){(targetS.gifts=targetS.gifts||[]).push(act.gift);return true;}
 if(act.type==='del_gift'&&Array.isArray(targetS.gifts)){targetS.gifts=targetS.gifts.filter(g=>g.id!==act.giftId);return true;}
 if(act.type==='approve_outgoing_friend'){
  const fc=cleanCode(act.friendCode);if(!fc)return false;
  const old=(targetS.outgoingApprovals||[]).find(f=>f.code===fc);
  targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==fc);
  targetS.outgoingFriends=targetS.outgoingFriends||[];
  if(!targetS.outgoingFriends.some(f=>f.code===fc)&&!(targetS.friends||[]).some(f=>f.code===fc)){
   targetS.outgoingFriends.push({code:fc,name:act.friendName||(old&&old.name)||fc,group:act.group||(old&&old.group)||'friend',at:act.at||Date.now()});
  }
  return true;
 }
 if(act.type==='reject_outgoing_friend'){targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==cleanCode(act.friendCode));return true;}
 if(act.type==='approve_friend'){
  const fc=cleanCode(act.friendCode);if(!fc)return false;
  const old=(targetS.pendingFriends||[]).find(f=>f.code===fc);
  targetS.pendingFriends=(targetS.pendingFriends||[]).filter(f=>f.code!==fc);
  targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==fc);
  targetS.outgoingFriends=(targetS.outgoingFriends||[]).filter(f=>f.code!==fc);
  targetS.friends=targetS.friends||[];
  if(!targetS.friends.some(f=>f.code===fc))targetS.friends.push({code:fc,name:act.friendName||(old&&old.name)||fc,group:act.group||(old&&old.group)||'friend',addedAt:act.at||Date.now()});
  return true;
 }
 if(act.type==='direct_add_friend'){
  const fc=cleanCode(act.friendCode);if(!fc)return false;
  const grp=act.group==='family'?'family':'friend';
  targetS.pendingFriends=(targetS.pendingFriends||[]).filter(f=>f.code!==fc);
  targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==fc);
  targetS.outgoingFriends=(targetS.outgoingFriends||[]).filter(f=>f.code!==fc);
  targetS.friends=targetS.friends||[];
  const ex=targetS.friends.find(f=>f.code===fc);
  if(ex){ex.group=grp;if(act.friendName)ex.name=act.friendName;}
  else targetS.friends.push({code:fc,name:act.friendName||fc,group:grp,addedAt:act.at||Date.now()});
  return true;
 }
 if(act.type==='toggle_friend_group'){const f=(targetS.friends||[]).find(x=>x.code===cleanCode(act.friendCode));if(f)f.group=f.group==='family'?'friend':'family';return true;}
 if(act.type==='reject_friend'){targetS.pendingFriends=(targetS.pendingFriends||[]).filter(f=>f.code!==cleanCode(act.friendCode));return true;}
 if(act.type==='remove_friend'){targetS.friends=(targetS.friends||[]).filter(f=>f.code!==cleanCode(act.friendCode));return true;}
 if(act.type==='toggle_lb'){targetS.hideLeaderboard=!!act.hide;return true;}
 return false;
}

function processChildInboxes(code,d){
 if(getRole()!=='child'||typeof S==='undefined')return;
 let changed=false,celebrate=false;
 S.processedIds=Array.isArray(S.processedIds)?S.processedIds.slice(-60):[];
 if(Array.isArray(d.adminInbox)){
  for(const act of d.adminInbox){
   if(!act||!act.id||S.processedIds.includes(act.id))continue;
   S.processedIds.push(act.id);
   if(applyAdminActionToObj(S,act)){changed=true;if(act.type==='grant'||act.type==='grant_rw')celebrate=true;}
  }
 }
 if(Array.isArray(d.inboxRequests)){
  for(const req of d.inboxRequests){
   if(!req||!req.id||S.processedIds.includes(req.id))continue;
   S.processedIds.push(req.id);
   const fc=cleanCode(req.fromCode),grp=req.group==='family'?'family':'friend';
   if(req.type==='friend_req'&&fc&&fc!==code){
    S.friends=S.friends||[];S.pendingFriends=S.pendingFriends||[];
    if(!S.friends.some(f=>f.code===fc)&&!S.pendingFriends.some(f=>f.code===fc)){S.pendingFriends.push({code:fc,name:req.fromName||fc,group:grp,at:req.at||Date.now()});changed=true;}
   }else if(req.type==='friend_acc'&&fc&&fc!==code){
    S.friends=S.friends||[];
    const outItem=(S.outgoingFriends||[]).find(f=>f.code===fc)||(S.outgoingApprovals||[]).find(f=>f.code===fc);
    S.outgoingFriends=(S.outgoingFriends||[]).filter(f=>f.code!==fc);
    S.outgoingApprovals=(S.outgoingApprovals||[]).filter(f=>f.code!==fc);
    if(!S.friends.some(f=>f.code===fc)){S.friends.push({code:fc,name:req.fromName||fc,group:(outItem&&outItem.group)||grp,addedAt:req.at||Date.now()});changed=true;celebrate=true;}
   }else if(req.type==='cheer'&&Date.now()-Number(req.at||0)<3600000&&typeof window.handleRemoteCmd==='function'){
    window.handleRemoteCmd({type:'cheer',text:`👯 ${req.fromName||fc}: ${req.text||'Heja dig! 🌟'}`});
   }
  }
 }
 if(changed){
  if(typeof save==='function')save();
  if(celebrate){if(typeof burst==='function')burst();if(typeof fanfare==='function')fanfare(1);}
  pushNow(code,true);
  if(!isBusyView()&&typeof render==='function')render();
 }
}

function getEffectiveChildState(){
 if(getRole()==='child'&&typeof S!=='undefined')return S;
 if(!childDocData||!childDocData.state)return null;
 try{
  const obj=JSON.parse(childDocData.state);
  const doneIds=Array.isArray(obj.processedIds)?obj.processedIds:[];
  if(Array.isArray(childDocData.adminInbox)){
   childDocData.adminInbox.forEach(act=>{if(act&&act.id&&!doneIds.includes(act.id))applyAdminActionToObj(obj,act);});
  }
  return obj;
 }catch(e){return null;}
}

function applyRemoteState(remoteStr,remoteTs){
 if(getRole()!=='child')return;
 try{
  const parsed=JSON.parse(remoteStr);
  if(!parsed||typeof parsed!=='object'||typeof S==='undefined')return;
  const ts=Number(remoteTs)||Date.now();
  lastSeenRemoteTs=Math.max(lastSeenRemoteTs,ts);
  applyingRemote=true;
  Object.keys(S).forEach(k=>{delete S[k];});
  Object.assign(S,parsed);
  if(parsed.grade==='f'||parsed.grade==='2'){
   try{localStorage.setItem(GRADE_KEY,parsed.grade);}catch(e){}
  }
  localStorage.setItem(TS_KEY,String(ts));
  if(typeof save==='function')save();
  lastJson=snapshotS();
  syncStatus='ok';syncMsg='Hämtade senaste från molnet!';
  if(!isBusyView()&&typeof render==='function')render();
  lastJson=snapshotS();
  applyingRemote=false;
  ensureSyncBar();
 }catch(e){applyingRemote=false;}
}

function pushNow(code,force=false){
 const store=initDb();
 if(!store||!code||typeof S==='undefined'||getRole()!=='child')return Promise.resolve();
 if(!force&&!remoteReady)return Promise.resolve();
 const now=Math.max(Date.now(),lastSeenRemoteTs+1);
 lastSeenRemoteTs=now;
 S.profileName=getDisplayName();
 const json=snapshotS();
 lastJson=json;localStorage.setItem(TS_KEY,String(now));syncStatus='syncing';updateBadge();
 if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onChildPush)window.CSYNC_HOOKS.onChildPush(code,getDisplayName(),S);
 return store.collection('profiles').doc(code).set({
  role:'child',name:getDisplayName(),state:json,stars:S.stars||0,
  weekStars:calcWeekStars(S),gamesTotal:calcGamesTotal(S),
  runHiFruit:Number(S.runHiFruit)||0,runHiMath:Number(S.runHiMath)||0,
  findHi:Number(S.findHi)||0,balloonHi:Number(S.balloonHi)||0,bandHi:Number(S.bandHi)||0,
  hurdleHi:Number(S.hurdleHi)||0,hurdleHiMath:Number(S.hurdleHiMath)||0,bubblesHi:Number(S.bubblesHi)||0,
  av:S.av||'capy',worn:S.worn||{},updatedAt:now
 },{merge:true}).then(()=>{if(getCode()===code){syncStatus='ok';syncMsg='Sparat i molnet';updateBadge();}})
 .catch(err=>{if(getCode()===code){syncStatus='err';syncMsg='Kunde inte synka: '+err.message;updateBadge();}});
}
function queuePush(){
 const c=getCode();
 if(!c||applyingRemote||!remoteReady||getRole()!=='child')return;
 clearTimeout(syncTimer);syncTimer=setTimeout(()=>pushNow(c,false),700);
}
function checkLocalChange(){
 const c=getCode();
 if(!c||applyingRemote||!remoteReady||getRole()!=='child')return;
 const cur=snapshotS();
 if(cur&&cur!==lastJson){lastJson=cur;queuePush();}
}
function flushPendingPush(){
 const c=getCode();
 if(!c||applyingRemote||!remoteReady||getRole()!=='child')return;
 const cur=snapshotS();
 if(syncTimer||(cur&&cur!==lastJson)){
  clearTimeout(syncTimer);syncTimer=null;
  lastJson=cur;
  pushNow(c,false);
 }
}

function pullLatestChild(code,isInitial){
 const store=initDb();
 if(!store||!code||getRole()!=='child'||pullInFlight)return;
 if(!isInitial&&Date.now()-lastPullAt<3000)return;
 if(!isInitial&&remoteReady){
  const cur=snapshotS();
  if(syncTimer||(cur&&cur!==lastJson)){flushPendingPush();return;}
 }
 pullInFlight=true;lastPullAt=Date.now();
 if(isInitial){syncStatus='syncing';updateBadge();}
 store.collection('profiles').doc(code).get({source:'server'}).then(snap=>{
  pullInFlight=false;
  if(getCode()!==code||getRole()!=='child')return;
  if(!snap.exists){
   lastJson=snapshotS();remoteReady=true;syncStatus='ok';updateBadge();return;
  }
  const d=snap.data()||{};
  if(Array.isArray(d.backups))cloudBackups=d.backups;
  const remoteTs=Number(d.updatedAt||0);
  if(remoteTs)lastSeenRemoteTs=Math.max(lastSeenRemoteTs,remoteTs);
  const localTs=Number(localStorage.getItem(TS_KEY)||0);
  if(d.state&&(remoteTs>localTs+500||(isInitial&&remoteTs>0&&localTs===0))){
   applyRemoteState(d.state,remoteTs);
  }else if(!remoteReady){
   lastJson=snapshotS();
  }
  remoteReady=true;
  syncStatus='ok';updateBadge();
  maybeAutoBackup(code);
  if(d.remoteCmd)handleIncomingCmd(d.remoteCmd);
  if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onChildSnapshot)window.CSYNC_HOOKS.onChildSnapshot(code,d);
  processChildInboxes(code,d);
 }).catch(()=>{
  pullInFlight=false;
  if(getCode()!==code||getRole()!=='child')return;
  syncStatus='err';syncMsg='Offline – väntar på nätverk för att hämta senaste.';updateBadge();
 });
}

function listenChildForParent(childCode){
 if(unsubChild){unsubChild();unsubChild=null;}
 childCodeActive=cleanCode(childCode);
 const store=initDb();if(!store||!childCodeActive)return;
 unsubChild=store.collection('profiles').doc(childCodeActive).onSnapshot(doc=>{
  if(!doc.exists){childDocData=null;syncStatus='err';syncMsg='Hittade ingen barnprofil med koden ”'+childCodeActive+'”.';if(!isBusyView()&&typeof render==='function')render();return;}
  childDocData=doc.data()||{};
  if(Array.isArray(childDocData.backups))cloudBackups=childDocData.backups;
  if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onChildForParent)window.CSYNC_HOOKS.onChildForParent(childCodeActive,childDocData);
  syncStatus='ok';updateBadge();
  if(!isBusyView()&&typeof render==='function')render();
 },err=>{syncStatus='err';syncMsg='Anslutningsfel: '+err.message;updateBadge();});
 if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onChildForParent)window.CSYNC_HOOKS.onChildForParent(childCodeActive,childDocData||{});
}

function listenProfile(code,alreadySynced=false){
 if(unsub){unsub();unsub=null;}
 const store=initDb();if(!store||!code)return;
 if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onListenStart)window.CSYNC_HOOKS.onListenStart(code);
 if(getRole()==='parent'){
  unsub=store.collection('profiles').doc(code).onSnapshot(doc=>{
   if(!doc.exists)return;
   const kids=Array.isArray(doc.data().linkedChildren)?doc.data().linkedChildren:[];
   const active=getActiveChildCode()||kids[0]||'';
   if(active&&active!==childCodeActive)listenChildForParent(active);
   syncStatus='ok';updateBadge();
  },err=>{syncStatus='err';syncMsg='Anslutningsfel: '+err.message;updateBadge();});
  if(getActiveChildCode())listenChildForParent(getActiveChildCode());
  return;
 }
 if(!alreadySynced){
  remoteReady=false;
  pullLatestChild(code,true);
 }
 unsub=store.collection('profiles').doc(code).onSnapshot(doc=>{
  const fromCache=!!(doc.metadata&&doc.metadata.fromCache);
  if(!doc.exists){
   if(!fromCache){lastJson=snapshotS();remoteReady=true;syncStatus='ok';updateBadge();}
   return;
  }
  const d=doc.data()||{};
  if(Array.isArray(d.backups))cloudBackups=d.backups;
  const remoteTs=Number(d.updatedAt||0);
  if(!fromCache&&remoteTs)lastSeenRemoteTs=Math.max(lastSeenRemoteTs,remoteTs);
  if(d.remoteCmd)handleIncomingCmd(d.remoteCmd);
  const localTs=Number(localStorage.getItem(TS_KEY)||0);
  if(!fromCache&&d.state&&remoteTs>localTs+500){
   applyRemoteState(d.state,remoteTs);
  }else if(!fromCache){
   if(!remoteReady){lastJson=snapshotS();remoteReady=true;}
   syncStatus='ok';updateBadge();
   if(remoteReady&&!gamesTotalMigrated&&typeof S!=='undefined'){
    const hasScores=(S.runHiFruit||0)>0||(S.runHiMath||0)>0||(S.findHi||0)>0||(S.balloonHi||0)>0||(S.bandHi||0)>0||(S.hurdleHi||0)>0||(S.hurdleHiMath||0)>0||(S.bubblesHi||0)>0;
    if(hasScores&&Number(d.gamesTotal||0)!==calcGamesTotal(S)){
     gamesTotalMigrated=true;
     pushNow(code,false);
    }
   }
   if(!isBusyView()&&typeof view!=='undefined'&&view==='parent'&&typeof render==='function')render();
  }
  if(!fromCache){
   maybeAutoBackup(code);
   if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onChildSnapshot)window.CSYNC_HOOKS.onChildSnapshot(code,d);
   processChildInboxes(code,d);
  }
 },err=>{syncStatus='err';syncMsg='Anslutningsfel: '+err.message;updateBadge();});
}

window.CSYNC_HOOKS=window.CSYNC_HOOKS||{};
window.CSYNC={
 safeEsc,cleanCode,getCode,getRole,getDisplayName,getActiveChildCode,
 curWeek,curDate,calcWeekStars,calcGamesTotal,miniAvSvg,initDb,
 getChildDocData:()=>childDocData,getEffectiveChildState,applyAdminActionToObj,pushNow,CHAT_SEEN_KEY,isBusyView
};
window.getSyncCode=getCode;
window.getCloudBackups=()=>cloudBackups;

window.sendRemoteCmd=async function(type,text){
 const target=getActiveChildCode(),store=initDb();
 if(!target||!store)return false;
 const id='cmd_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
 if(getRole()==='child')localStorage.setItem(CMD_KEY,id);
 try{
  await store.collection('profiles').doc(target).set({remoteCmd:{id,type,text:String(text||''),at:Date.now()}},{merge:true});
  if(type==='cheer'&&text&&window.CSYNC_HOOKS.onSendCheer)await window.CSYNC_HOOKS.onSendCheer(target,text);
  return true;
 }catch(e){return false;}
};

window.createCloudBackup=async function(isAuto=false){
 const code=getActiveChildCode(),store=initDb(),stObj=getEffectiveChildState();
 if(!code||!store||!stObj)return false;
 const wk=curWeek();
 const item={id:'bk_'+Date.now(),type:isAuto?'auto':'manual',label:isAuto?`Automatisk (${wk})`:'Manuell backup',week:wk,date:curDate(),stars:stObj.stars||0,kp:stObj.kp||0,owned:(stObj.owned||[]).length,state:JSON.stringify(stObj)};
 let list=cloudBackups.filter(b=>b&&b.state);
 if(isAuto)list=list.filter(b=>!(b.type==='auto'&&b.week===wk));
 cloudBackups=[item,...list].slice(0,4);
 try{await store.collection('profiles').doc(code).set({backups:cloudBackups},{merge:true});return true;}catch(e){return false;}
};

window.restoreCloudBackup=async function(id){
 const bk=cloudBackups.find(b=>b&&b.id===id);if(!bk||!bk.state)return false;
 const code=getActiveChildCode(),store=initDb();
 if(getRole()==='child'){applyRemoteState(bk.state,Math.max(Date.now(),lastSeenRemoteTs+1));if(code)await pushNow(code,true);return true;}
 if(!code||!store)return false;
 try{await store.collection('profiles').doc(code).set({state:bk.state,adminInbox:[],updatedAt:Date.now()},{merge:true});return true;}catch(e){return false;}
};

window.setSyncSetupRole=r=>{setupRole=r==='parent'?'parent':'child';syncMsg='';if(typeof render==='function')render();};

window.connectSyncCode=async function(inputVal,nameVal,childVal){
 const code=cleanCode(inputVal),rawName=String(nameVal||'').trim(),childCode=cleanCode(childVal);
 if(code.length<4){syncStatus='err';syncMsg='Skriv minst 4 bokstäver eller siffror i koden.';if(typeof render==='function')render();return;}
 if(setupRole==='parent'&&childCode.length<4){syncStatus='err';syncMsg='Skriv in barnets profilkod (t.ex. capy2026).';if(typeof render==='function')render();return;}
 const store=initDb();
 if(!store){syncStatus='err';syncMsg='Molntjänsten laddar fortfarande, prova igen om en sekund.';if(typeof render==='function')render();return;}
 const prevCode=getCode(),prevRole=getRole();
 syncStatus='syncing';syncMsg='Hämtar från molnet...';autoBkChecked=false;gamesTotalMigrated=false;if(typeof render==='function')render();
 try{
  const ref=store.collection('profiles').doc(code);
  const snap=await ref.get({source:'server'}).catch(()=>ref.get());
  const d=snap.exists?(snap.data()||{}):{};
  if(prevCode&&prevCode!==code){
   [TS_KEY,CMD_KEY,CHAT_SEEN_KEY,PARENT_STATS_KEY].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});
   resetLocalChildState();
  }
  if(setupRole==='parent'){
   const finalName=rawName||String(d.name||'').trim()||'Förälder';
   remoteReady=false;lastSeenRemoteTs=0;
   resetLocalChildState();
   [TS_KEY,CMD_KEY,CHAT_SEEN_KEY].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});
   if(d.playerStats&&typeof d.playerStats==='object'){
    try{localStorage.setItem(PARENT_STATS_KEY,JSON.stringify(d.playerStats));}catch(e){}
   }else{
    try{localStorage.removeItem(PARENT_STATS_KEY);}catch(e){}
   }
   localStorage.setItem(CODE_KEY,code);localStorage.setItem(ROLE_KEY,'parent');localStorage.setItem(NAME_KEY,finalName);localStorage.setItem(CHILD_KEY,childCode);
   const kids=Array.isArray(d.linkedChildren)?d.linkedChildren:[];
   await ref.set({role:'parent',name:finalName,linkedChildren:[...new Set([childCode,...kids])],updatedAt:Date.now()},{merge:true});
   syncStatus='ok';syncMsg=`Kopplad som ${finalName} (Förälder till ${childCode})!`;listenProfile(code,true);if(typeof render==='function')render();return;
  }
  if(prevRole==='parent'){
   try{localStorage.removeItem(PARENT_STATS_KEY);}catch(e){}
   resetLocalChildState();
  }
  localStorage.setItem(CODE_KEY,code);localStorage.setItem(ROLE_KEY,'child');
  if(snap.exists&&d.state){
   const finalName=rawName||String(d.name||'').trim()||'Capy';
   localStorage.setItem(NAME_KEY,finalName);
   if(Array.isArray(d.backups))cloudBackups=d.backups;
   applyRemoteState(d.state,d.updatedAt);
   remoteReady=true;
   if(typeof S!=='undefined'&&S.profileName!==finalName){
    S.profileName=finalName;if(typeof save==='function')save();
    lastJson=snapshotS();await pushNow(code,true);
   }else if(rawName&&d.name!==rawName){
    await pushNow(code,true);
   }
   syncMsg='Hämtade profilen ”'+code+'” från molnet!';
  }else{
   const finalName=rawName||'Capy';
   localStorage.setItem(NAME_KEY,finalName);
   remoteReady=true;
   if(typeof S!=='undefined'){S.profileName=finalName;if(typeof save==='function')save();}
   await pushNow(code,true);syncMsg='Skapade molnprofil ”'+code+'” och sparade dina framsteg!';
  }
  listenProfile(code,true);if(typeof render==='function')render();
 }catch(err){syncStatus='err';syncMsg='Fel vid koppling: '+err.message;if(typeof render==='function')render();}
};

window.updateProfileDisplayName=function(newName){
 const n=String(newName||'').trim();if(!n)return;
 localStorage.setItem(NAME_KEY,n);
 if(getRole()==='child'&&typeof S!=='undefined'){S.profileName=n;if(typeof save==='function')save();pushNow(getCode(),true);}
 else if(getRole()==='parent'&&initDb()&&getCode())initDb().collection('profiles').doc(getCode()).set({name:n},{merge:true}).catch(()=>{});
 syncMsg=`✅ Sparade namnet ”${n}”!`;if(typeof render==='function')render();
};

window.forcePushSync=async function(){
 const c=getCode();if(!c||getRole()!=='child')return;
 syncMsg='Skickar till molnet...';if(typeof render==='function')render();
 await pushNow(c,true);syncMsg='Klart! Denna enhets framsteg är nu sparade i molnet.';if(typeof render==='function')render();
};

window.forcePullSync=async function(){
 const c=getActiveChildCode(),store=initDb();if(!c||!store)return;
 syncMsg='Hämtar från molnet...';if(typeof render==='function')render();
 try{
  const ref=store.collection('profiles').doc(c);
  const snap=await ref.get({source:'server'}).catch(()=>ref.get());
  if(snap.exists&&snap.data()){
   const d=snap.data();if(Array.isArray(d.backups))cloudBackups=d.backups;
   if(getRole()==='child'&&d.state){applyRemoteState(d.state,d.updatedAt);remoteReady=true;}
   else childDocData=d;
   syncMsg='Hämtade senaste från molnet!';
  }else syncMsg='Hittade ingen sparning för den här koden ännu.';
 }catch(err){syncStatus='err';syncMsg='Fel: '+err.message;}
 if(typeof render==='function')render();
};

window.disconnectSync=function(){
 const oldCode=getCode(),oldRole=getRole(),cur=snapshotS();
 if(oldRole==='child'&&oldCode&&remoteReady&&!applyingRemote&&(syncTimer||(cur&&cur!==lastJson))){
  clearTimeout(syncTimer);syncTimer=null;
  pushNow(oldCode,false);
 }else{
  clearTimeout(syncTimer);syncTimer=null;
 }
 if(unsub){unsub();unsub=null;}
 if(unsubChild){unsubChild();unsubChild=null;}
 if(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.onDisconnect)window.CSYNC_HOOKS.onDisconnect();
 [CODE_KEY,ROLE_KEY,NAME_KEY,CHILD_KEY,TS_KEY,CMD_KEY,CHAT_SEEN_KEY,PARENT_STATS_KEY,GRADE_KEY].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});
 resetLocalChildState();
 cloudBackups=[];childDocData=null;childCodeActive='';autoBkChecked=false;gamesTotalMigrated=false;
 remoteReady=false;lastSeenRemoteTs=0;pullInFlight=false;lastPullAt=0;
 syncStatus='idle';syncMsg='Bortkopplad från molnet – lokala poäng rensade på den här enheten.';
 if(typeof render==='function')render();
};

function updateBadge(){
 const el=document.getElementById('sync-pill');if(!el)return;
 const code=getCode(),role=getRole();
 el.innerHTML=code?`☁️ ${role==='parent'?'Förälder':'Synkad'}: <b>${safeEsc(getDisplayName())}</b> (${safeEsc(code)}) ${syncStatus==='syncing'?'⏳':(syncStatus==='err'?'⚠️':'✅')}`:`☁️ Molnsynk: <b>Av</b> (tryck för att koppla)`;
 const chatBtn=document.getElementById('pill-chat');
 if(chatBtn){
  const hasNew=!!(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.hasUnreadChat&&window.CSYNC_HOOKS.hasUnreadChat());
  chatBtn.style.background=hasNew?'var(--pink)':'var(--card)';
  chatBtn.style.color=hasNew?'#fff':'inherit';
  chatBtn.innerHTML=hasNew?'💬 Chat (Nytt!)':'💬 Chat';
 }
 const frBtn=document.getElementById('pill-friends');
 if(frBtn&&typeof S!=='undefined'){const n=(S.friends||[]).length;frBtn.innerHTML=n?`👯 Vänner (${n})`:'👯 Vänner';}
}
window.CSYNC.updateBadge=updateBadge;

function ensureSyncBar(){
 const app=document.getElementById('app');if(!app)return;
 const isHome=(typeof view==='undefined')||(view==='home');
 if(!isHome){const old=document.getElementById('sync-bar');if(old)old.remove();return;}
 if(getRole()==='parent'&&getCode()){
  const navEl=app.querySelector('.nav');
  let pBox=document.getElementById('parent-home-root');
  if(!pBox){pBox=document.createElement('div');pBox.id='parent-home-root';if(navEl&&navEl.nextSibling)app.insertBefore(pBox,navEl.nextSibling);else app.appendChild(pBox);}
  while(pBox.nextSibling)pBox.nextSibling.remove();
  if(window.CSYNC_HOOKS&&typeof window.CSYNC_HOOKS.renderParentHome==='function'){
   pBox.innerHTML=window.CSYNC_HOOKS.renderParentHome();
  }else{
   pBox.innerHTML=`<div class="card" style="text-align:center"><h2>⏳ Laddar föräldrapanelen...</h2><button class="big" style="width:100%;margin-top:8px" onclick="location.reload()">🔄 Ladda om sidan</button></div>`;
  }
  return;
 }
 if(document.getElementById('sync-bar')){updateBadge();return;}
 const code=getCode(),bar=document.createElement('div');
 bar.id='sync-bar';bar.style.cssText='display:flex;flex-direction:column;align-items:center;gap:6px;margin:4px 0 8px';
 bar.innerHTML=`<button id="sync-pill" onclick="go('sync')" style="background:var(--card);font-size:14px;padding:7px 14px;min-height:36px;border-radius:999px"></button>
  ${code?`<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
   <button id="pill-chat" onclick="openFamilyChat()" style="background:var(--card);font-size:14px;font-weight:600;padding:7px 13px;min-height:38px;border-radius:999px">💬 Chat</button>
   <button id="pill-friends" onclick="go('friends')" style="background:var(--card);font-size:14px;font-weight:600;padding:7px 13px;min-height:38px;border-radius:999px">👯 Vänner</button>
   <button onclick="go('leaderboard')" style="background:var(--card);font-size:14px;font-weight:600;padding:7px 13px;min-height:38px;border-radius:999px">🏆 Topplista</button>
  </div>`:''}`;
 const stage=app.querySelector('.stage');
 if(stage)app.insertBefore(bar,stage);else app.prepend(bar);
 updateBadge();
}

const _origRender=window.render;
if(typeof _origRender==='function'){window.render=function(){_origRender();ensureSyncBar();checkLocalChange();};}

document.addEventListener('visibilitychange',()=>{
 if(document.hidden)flushPendingPush();
 else if(getRole()==='child'&&getCode())pullLatestChild(getCode(),false);
});
window.addEventListener('pagehide',()=>flushPendingPush());
window.addEventListener('online',()=>{
 if(getRole()==='child'&&getCode())pullLatestChild(getCode(),false);
});

if(typeof CUSTOM_VIEWS!=='undefined'){
 CUSTOM_VIEWS['sync']={
  render(){
   const code=getCode(),role=getRole();
   const statusBox=syncMsg?`<div style="margin-top:10px;padding:10px;border-radius:12px;background:${syncStatus==='err'?'rgba(239,68,68,.18)':'rgba(46,196,182,.18)'};font-size:15px">${safeEsc(syncMsg)}</div>`:'';
   if(!code){
    return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
    <div class="card" style="text-align:center">
     <h2 style="margin:2px 0">☁️ Koppla profil</h2>
     <div class="row" style="margin:8px 0">
      <button style="${setupRole==='child'?'background:var(--acc);color:#fff':''};padding:8px;min-height:42px;font-size:15px" onclick="setSyncSetupRole('child')">🦫 Barnprofil</button>
      <button style="${setupRole==='parent'?'background:var(--acc);color:#fff':''};padding:8px;min-height:42px;font-size:15px" onclick="setSyncSetupRole('parent')">👨‍👩‍👧 Förälder (Admin)</button>
     </div>
     <input id="sync-name" type="text" placeholder="${setupRole==='parent'?'Ditt namn (t.ex. Pappa eller Mamma)':'Smeknamn i appen (t.ex. Capy)'}" style="max-width:300px;text-align:center">
     <input id="sync-inp" type="text" placeholder="${setupRole==='parent'?'Din egen kod (t.ex. pappa2026)':'Barnets profilkod (t.ex. capy2026)'}" autocapitalize="none" autocorrect="off" style="max-width:300px;text-align:center">
     ${setupRole==='parent'?`<input id="sync-child" type="text" placeholder="Barnets profilkod att koppla till" autocapitalize="none" autocorrect="off" style="max-width:300px;text-align:center">`:''}
     <div style="margin-top:6px"><button class="big" style="width:100%;max-width:300px;font-size:18px" onclick="connectSyncCode(document.getElementById('sync-inp').value,document.getElementById('sync-name').value,(document.getElementById('sync-child')||{}).value)">🚀 Koppla profil</button></div>
     ${statusBox}
    </div>`;
   }
   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card" style="text-align:center">
    <h2 style="margin:2px 0">☁️ ${role==='parent'?'Föräldraprofil aktiv':'Molnsynk är aktiv'}</h2>
    <p style="font-size:17px;margin:6px 0">Kod: <b>${safeEsc(code)}</b> • Roll: <b>${role==='parent'?'Förälder (Admin)':'Barn'}</b> ✅</p>
    ${role==='parent'?`<p class="small">Kopplad till barnprofil: <b>${safeEsc(getActiveChildCode())}</b></p>`:''}
    <div style="display:flex;gap:8px;max-width:300px;margin:8px auto">
     <input id="edit-name" value="${safeEsc(getDisplayName())}" placeholder="Visningsnamn" style="margin:0">
     <button style="background:var(--soft);font-weight:600;padding:8px 12px" onclick="updateProfileDisplayName(document.getElementById('edit-name').value)">Spara</button>
    </div>
    ${statusBox}
    <div class="row" style="margin-top:12px">
     ${role==='child'?`<button style="background:var(--soft);font-size:14px;padding:10px 8px" onclick="forcePushSync()">⬆️ Spara till molnet</button>`:''}
     <button style="background:var(--soft);font-size:14px;padding:10px 8px" onclick="forcePullSync()">⬇️ Hämta senaste</button>
    </div>
    <div style="margin-top:12px"><button style="background:transparent;border:1px solid rgba(128,128,128,.35);font-size:13px;min-height:36px;padding:6px 12px" onclick="disconnectSync()">Koppla bort den här enheten</button></div>
   </div>`;
  }
 };
}

ensureSyncBar();
lastJson=snapshotS();setInterval(checkLocalChange,1200);
if(getCode())setTimeout(()=>listenProfile(getCode(),false),250);
})();
