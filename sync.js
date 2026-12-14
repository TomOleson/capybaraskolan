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

let db=null,unsub=null,unsubChild=null,unsubChat=null,unsubLb=null;
let syncTimer=null,applyingRemote=false,syncStatus='idle',syncMsg='',lastJson='';
let cloudBackups=[],autoBkChecked=false;
let setupRole='child';
let childDocData=null,childCodeActive='';
let chatRoomId='',chatMsgs=[],chatTitle='',chatTargetCode='';
let lbEntries={},lbScope='global',lbCat='stars';
let friendMsg='',friendReqGroup='friend';
let pAdminTab='home',pMsg='';

const CODE_KEY='capy_sync_code';
const ROLE_KEY='capy_sync_role';
const NAME_KEY='capy_sync_name';
const CHILD_KEY='capy_active_child';
const TS_KEY='capy_sync_ts';
const CMD_KEY='capy_seen_cmd';
const CHAT_SEEN_KEY='capy_seen_chat';

const safeEsc=typeof esc==='function'?esc:(s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])));

function cleanCode(raw){
 return String(raw||'').trim().toLowerCase().replace(/[^a-z0-9åäö_-]/g,'');
}
function getCode(){
 return cleanCode(localStorage.getItem(CODE_KEY)||'');
}
function getRole(){
 return localStorage.getItem(ROLE_KEY)==='parent'?'parent':'child';
}
function getDisplayName(){
 const stored=(localStorage.getItem(NAME_KEY)||'').trim();
 if(stored)return stored;
 if(getRole()==='parent')return'Förälder';
 if(typeof S!=='undefined'&&S.profileName)return String(S.profileName).trim();
 return'Capy';
}
function getActiveChildCode(){
 if(getRole()==='child')return getCode();
 return cleanCode(localStorage.getItem(CHILD_KEY)||childCodeActive||'');
}
function snapshotS(){
 try{return typeof S!=='undefined'?JSON.stringify(S):'';}catch(e){return'';}
}
function curWeek(dt){
 if(!dt&&typeof weekKey==='function')return weekKey();
 const d=dt||new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
 t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));
 const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));
 return t.getUTCFullYear()+'-W'+Math.ceil((((t-y)/86400000)+1)/7);
}
function curDate(){
 return typeof today==='function'?today():new Date().toLocaleDateString('sv-SE');
}
function calcWeekStars(stObj){
 const src=stObj||(typeof S!=='undefined'?S:null);
 if(!src||!src.stats||!src.stats.days)return 0;
 const wk=curWeek();
 let sum=0;
 for(const [dStr,row] of Object.entries(src.stats.days)){
  const parts=dStr.split('-').map(Number);
  if(parts.length===3){
   const dt=new Date(parts[0],parts[1]-1,parts[2]);
   if(curWeek(dt)===wk)sum+=(row&&row.stars)||0;
  }
 }
 return sum;
}
function calcGamesTotal(stObj){
 const src=stObj||(typeof S!=='undefined'?S:{});
 return (src.catchHiFruit||0)+(src.catchHiMath||0)+(src.snakeHi||0)+(src.pirateHi||0)+(src.runHi||0)+Math.max(0,((src.mazeLvl||1)-1)*25);
}

function miniAvSvg(av,worn,size=46){
 if(typeof avSvg!=='function'||typeof S==='undefined')return'<span style="font-size:28px">🦫</span>';
 const origAv=S.av,origWorn=S.worn;
 let out='';
 try{
  S.av=av||'capy';
  S.worn=(worn&&typeof worn==='object')?worn:{};
  out=avSvg(size,'');
 }catch(e){
  out='<span style="font-size:28px">🦫</span>';
 }finally{
  S.av=origAv;
  S.worn=origWorn;
 }
 return out;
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
 const seen=localStorage.getItem(CMD_KEY)||'';
 if(cmd.id===seen)return;
 localStorage.setItem(CMD_KEY,cmd.id);
 if(Date.now()-Number(cmd.at||0)>3600000)return;
 if(typeof window.handleRemoteCmd==='function'){
  window.handleRemoteCmd(cmd);
 }
}

function maybeAutoBackup(code){
 if(autoBkChecked||!code||typeof S==='undefined'||getRole()!=='child')return;
 autoBkChecked=true;
 const wk=curWeek();
 if(cloudBackups.some(b=>b&&b.week===wk))return;
 if(!(S.stars>0)&&!(S.owned&&S.owned.length))return;
 window.createCloudBackup(true);
}

/* --- ATOMISK HANTERING AV FÖRÄLDRA-ÅTGÄRDER & VÄNINBOX --- */
function applyAdminActionToObj(targetS,act){
 if(!targetS||!act||!act.type)return false;
 if(act.type==='grant'){
  const st=Number(act.stars)||0,kp=Number(act.kp)||0;
  if(st>0){
   targetS.stars=(targetS.stars||0)+st;
   if(targetS===S&&typeof logBonusStars==='function')logBonusStars(st);
  }
  if(kp>0)targetS.kp=(targetS.kp||0)+kp;
  const parts=[];
  if(st>0)parts.push(`+${st} ⭐`);
  if(kp>0)parts.push(`+${kp} 🍬`);
  if(parts.length)(targetS.cl=targetS.cl||[]).push({n:`Bonus från ${act.by||'vuxen'} (${parts.join(', ')})`,d:curDate()});
  return true;
 }
 if(act.type==='add_custom'&&Array.isArray(act.items)){
  targetS.custom=targetS.custom||[];
  act.items.forEach(it=>{
   if(it&&it.q&&it.a&&!targetS.custom.some(c=>c.q===it.q&&c.a===it.a))targetS.custom.push(it);
  });
  return true;
 }
 if(act.type==='del_custom'){
  if(Array.isArray(targetS.custom)){
   const idx=targetS.custom.findIndex(c=>c.q===act.q&&c.a===act.a);
   if(idx>=0)targetS.custom.splice(idx,1);
  }
  return true;
 }
 if(act.type==='clear_custom'){
  targetS.custom=[];
  return true;
 }
 if(act.type==='add_rw'&&act.item){
  (targetS.rw=targetS.rw||[]).push(act.item);
  return true;
 }
 if(act.type==='grant_rw'&&Array.isArray(targetS.rw)){
  const idx=targetS.rw.findIndex(r=>r.n===act.name);
  if(idx>=0){
   const r=targetS.rw[idx];
   if(r.stars>0){
    targetS.stars=(targetS.stars||0)+r.stars;
    if(targetS===S&&typeof logBonusStars==='function')logBonusStars(r.stars);
   }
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
 if(act.type==='add_gift'&&act.gift){
  (targetS.gifts=targetS.gifts||[]).push(act.gift);
  return true;
 }
 if(act.type==='del_gift'&&Array.isArray(targetS.gifts)){
  targetS.gifts=targetS.gifts.filter(g=>g.id!==act.giftId);
  return true;
 }
 if(act.type==='approve_outgoing_friend'){
  const fc=cleanCode(act.friendCode);
  if(!fc)return false;
  const old=(targetS.outgoingApprovals||[]).find(f=>f.code===fc);
  const grp=act.group||(old&&old.group)||'friend';
  const nm=act.friendName||(old&&old.name)||fc;
  targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==fc);
  targetS.outgoingFriends=targetS.outgoingFriends||[];
  if(!targetS.outgoingFriends.some(f=>f.code===fc)&&!(targetS.friends||[]).some(f=>f.code===fc)){
   targetS.outgoingFriends.push({code:fc,name:nm,group:grp,at:act.at||Date.now()});
  }
  return true;
 }
 if(act.type==='reject_outgoing_friend'){
  const fc=cleanCode(act.friendCode);
  targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==fc);
  return true;
 }
 if(act.type==='approve_friend'){
  const fc=cleanCode(act.friendCode);
  if(!fc)return false;
  const old=(targetS.pendingFriends||[]).find(f=>f.code===fc);
  const grp=act.group||(old&&old.group)||'friend';
  targetS.pendingFriends=(targetS.pendingFriends||[]).filter(f=>f.code!==fc);
  targetS.outgoingApprovals=(targetS.outgoingApprovals||[]).filter(f=>f.code!==fc);
  targetS.outgoingFriends=(targetS.outgoingFriends||[]).filter(f=>f.code!==fc);
  targetS.friends=targetS.friends||[];
  if(!targetS.friends.some(f=>f.code===fc)){
   targetS.friends.push({code:fc,name:act.friendName||(old&&old.name)||fc,group:grp,addedAt:act.at||Date.now()});
  }
  return true;
 }
 if(act.type==='direct_add_friend'){
  const fc=cleanCode(act.friendCode);
  if(!fc)return false;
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
 if(act.type==='toggle_friend_group'){
  const fc=cleanCode(act.friendCode);
  const f=(targetS.friends||[]).find(x=>x.code===fc);
  if(f)f.group=f.group==='family'?'friend':'family';
  return true;
 }
 if(act.type==='reject_friend'){
  const fc=cleanCode(act.friendCode);
  targetS.pendingFriends=(targetS.pendingFriends||[]).filter(f=>f.code!==fc);
  return true;
 }
 if(act.type==='remove_friend'){
  const fc=cleanCode(act.friendCode);
  targetS.friends=(targetS.friends||[]).filter(f=>f.code!==fc);
  return true;
 }
 if(act.type==='toggle_lb'){
  targetS.hideLeaderboard=!!act.hide;
  return true;
 }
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
   if(applyAdminActionToObj(S,act)){
    changed=true;
    if(act.type==='grant'||act.type==='grant_rw')celebrate=true;
   }
  }
 }

 if(Array.isArray(d.inboxRequests)){
  for(const req of d.inboxRequests){
   if(!req||!req.id||S.processedIds.includes(req.id))continue;
   S.processedIds.push(req.id);
   const fc=cleanCode(req.fromCode);
   const grp=req.group==='family'?'family':'friend';
   if(req.type==='friend_req'&&fc&&fc!==code){
    S.friends=S.friends||[];
    S.pendingFriends=S.pendingFriends||[];
    if(!S.friends.some(f=>f.code===fc)&&!S.pendingFriends.some(f=>f.code===fc)){
     S.pendingFriends.push({code:fc,name:req.fromName||fc,group:grp,at:req.at||Date.now()});
     changed=true;
    }
   }else if(req.type==='friend_acc'&&fc&&fc!==code){
    S.friends=S.friends||[];
    const outItem=(S.outgoingFriends||[]).find(f=>f.code===fc)||(S.outgoingApprovals||[]).find(f=>f.code===fc);
    S.outgoingFriends=(S.outgoingFriends||[]).filter(f=>f.code!==fc);
    S.outgoingApprovals=(S.outgoingApprovals||[]).filter(f=>f.code!==fc);
    if(!S.friends.some(f=>f.code===fc)){
     S.friends.push({code:fc,name:req.fromName||fc,group:(outItem&&outItem.group)||grp,addedAt:req.at||Date.now()});
     changed=true;
     celebrate=true;
    }
   }else if(req.type==='cheer'&&Date.now()-Number(req.at||0)<3600000){
    if(typeof window.handleRemoteCmd==='function'){
     window.handleRemoteCmd({type:'cheer',text:`👯 ${req.fromName||fc}: ${req.text||'Heja dig! 🌟'}`});
    }
   }
  }
 }

 if(changed){
  if(typeof save==='function')save();
  if(celebrate){
   if(typeof burst==='function')burst();
   if(typeof fanfare==='function')fanfare(1);
  }
  pushNow(code);
  if(typeof render==='function')render();
 }
}

function getEffectiveChildState(){
 if(getRole()==='child'&&typeof S!=='undefined')return S;
 if(!childDocData||!childDocData.state)return null;
 try{
  const obj=JSON.parse(childDocData.state);
  const doneIds=Array.isArray(obj.processedIds)?obj.processedIds:[];
  if(Array.isArray(childDocData.adminInbox)){
   childDocData.adminInbox.forEach(act=>{
    if(act&&act.id&&!doneIds.includes(act.id))applyAdminActionToObj(obj,act);
   });
  }
  return obj;
 }catch(e){return null;}
}

function applyRemoteState(remoteStr,remoteTs){
 if(getRole()!=='child')return;
 try{
  const parsed=JSON.parse(remoteStr);
  if(!parsed||typeof parsed!=='object'||typeof S==='undefined')return;
  applyingRemote=true;
  Object.keys(S).forEach(k=>{delete S[k]});
  Object.assign(S,parsed);
  lastJson=snapshotS();
  localStorage.setItem(TS_KEY,String(remoteTs||Date.now()));
  if(typeof save==='function')save();
  applyingRemote=false;
  syncStatus='ok';
  syncMsg='Synkad från molnet!';
  if(typeof render==='function')render();
  ensureSyncBar();
 }catch(e){
  applyingRemote=false;
 }
}

function updateLeaderboardEntry(code,name,stObj){
 const store=initDb();
 if(!store||!code||!stObj)return;
 if(stObj.hideLeaderboard)return;
 const entry={
  code,
  name:name||code,
  av:stObj.av||'capy',
  worn:stObj.worn||{},
  stars:stObj.stars||0,
  weekStars:calcWeekStars(stObj),
  gamesTotal:calcGamesTotal(stObj),
  updatedAt:Date.now()
 };
 store.collection('profiles').doc('_leaderboard').set({
  updatedAt:Date.now(),
  [`entries.${code}`]:entry
 },{merge:true}).catch(()=>{});
}

function pushNow(code){
 const store=initDb();
 if(!store||!code||typeof S==='undefined'||getRole()!=='child')return Promise.resolve();
 const now=Date.now();
 S.profileName=getDisplayName();
 const json=snapshotS();
 lastJson=json;
 localStorage.setItem(TS_KEY,String(now));
 syncStatus='syncing';
 updateBadge();
 updateLeaderboardEntry(code,getDisplayName(),S);
 return store.collection('profiles').doc(code).set({
  role:'child',
  name:getDisplayName(),
  state:json,
  stars:S.stars||0,
  weekStars:calcWeekStars(S),
  gamesTotal:calcGamesTotal(S),
  av:S.av||'capy',
  worn:S.worn||{},
  updatedAt:now
 },{merge:true}).then(()=>{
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
 if(!code||applyingRemote||getRole()!=='child')return;
 clearTimeout(syncTimer);
 syncTimer=setTimeout(()=>pushNow(code),700);
}

function checkLocalChange(){
 const code=getCode();
 if(!code||applyingRemote||getRole()!=='child')return;
 const cur=snapshotS();
 if(cur&&cur!==lastJson){
  lastJson=cur;
  queuePush();
 }
}

/* --- LYSSNARE FÖR CHAT & TOPPLISTA --- */
function listenChatRoom(roomId,title,targetCode){
 if(chatRoomId===roomId&&unsubChat){
  if(title)chatTitle=title;
  return;
 }
 if(unsubChat){unsubChat();unsubChat=null;}
 chatRoomId=roomId;
 chatTitle=title||'Familjechat';
 chatTargetCode=targetCode||'';
 chatMsgs=[];
 const store=initDb();
 if(!store||!roomId)return;
 unsubChat=store.collection('profiles').doc(roomId).onSnapshot(doc=>{
  if(!doc.exists){chatMsgs=[];if(typeof render==='function')render();return;}
  const d=doc.data()||{};
  const list=Array.isArray(d.messages)?d.messages:[];
  const prevLen=chatMsgs.length;
  chatMsgs=list;
  const last=list[list.length-1];
  const myCode=getCode();
  const seenId=localStorage.getItem(CHAT_SEEN_KEY)||'';
  if(last&&last.id!==seenId&&last.fromCode!==myCode){
   const isFamilyRoom=roomId===getActiveChildCode()+'_chat';
   if(typeof view!=='undefined'&&view==='chat'){
    localStorage.setItem(CHAT_SEEN_KEY,last.id);
   }else if(isFamilyRoom&&getRole()==='child'&&prevLen>0&&Date.now()-Number(last.at||0)<300000){
    localStorage.setItem(CHAT_SEEN_KEY,last.id);
    if(typeof window.handleRemoteCmd==='function'){
     window.handleRemoteCmd({type:'cheer',text:`💬 ${last.fromName||'Vuxen'}: ${last.text}`});
    }
   }
  }
  updateBadge();
  if(typeof render==='function')render();
 },()=>{});
}

function listenLeaderboard(){
 if(unsubLb)return;
 const store=initDb();
 if(!store)return;
 unsubLb=store.collection('profiles').doc('_leaderboard').onSnapshot(doc=>{
  if(doc.exists){
   const d=doc.data()||{};
   lbEntries=(d.entries&&typeof d.entries==='object')?d.entries:{};
  }else{
   lbEntries={};
  }
  const cCode=getActiveChildCode();
  const stObj=getEffectiveChildState();
  if(cCode&&stObj&&!stObj.hideLeaderboard&&!lbEntries[cCode]){
   const cName=getRole()==='child'?getDisplayName():((childDocData&&childDocData.name)||cCode);
   updateLeaderboardEntry(cCode,cName,stObj);
  }
  if(typeof view!=='undefined'&&(view==='leaderboard'||view==='friends')&&typeof render==='function')render();
 },()=>{});
}

function listenChildForParent(childCode){
 if(unsubChild){unsubChild();unsubChild=null;}
 childCodeActive=cleanCode(childCode);
 const store=initDb();
 if(!store||!childCodeActive)return;
 unsubChild=store.collection('profiles').doc(childCodeActive).onSnapshot(doc=>{
  if(!doc.exists){
   childDocData=null;
   syncStatus='err';
   syncMsg='Hittade ingen barnprofil med koden ”'+childCodeActive+'”.';
   if(typeof render==='function')render();
   return;
  }
  childDocData=doc.data()||{};
  if(Array.isArray(childDocData.backups))cloudBackups=childDocData.backups;
  if(chatRoomId===childCodeActive+'_chat'&&childDocData.name){
   chatTitle=`💬 Chat med ${childDocData.name}`;
  }
  const eff=getEffectiveChildState();
  if(eff&&!eff.hideLeaderboard&&!lbEntries[childCodeActive]){
   updateLeaderboardEntry(childCodeActive,childDocData.name||childCodeActive,eff);
  }
  syncStatus='ok';
  updateBadge();
  if(typeof render==='function')render();
 },err=>{
  syncStatus='err';
  syncMsg='Anslutningsfel: '+err.message;
  updateBadge();
 });
 listenChatRoom(childCodeActive+'_chat',`💬 Chat med ${childDocData&&childDocData.name?childDocData.name:childCodeActive}`,childCodeActive);
}

function listenProfile(code){
 if(unsub){unsub();unsub=null;}
 const store=initDb();
 if(!store||!code)return;
 listenLeaderboard();
 if(getRole()==='parent'){
  unsub=store.collection('profiles').doc(code).onSnapshot(doc=>{
   if(!doc.exists)return;
   const d=doc.data()||{};
   const kids=Array.isArray(d.linkedChildren)?d.linkedChildren:[];
   const active=getActiveChildCode()||kids[0]||'';
   if(active&&active!==childCodeActive)listenChildForParent(active);
   syncStatus='ok';
   updateBadge();
  },err=>{
   syncStatus='err';
   syncMsg='Anslutningsfel: '+err.message;
   updateBadge();
  });
  const initChild=getActiveChildCode();
  if(initChild)listenChildForParent(initChild);
  return;
 }

 unsub=store.collection('profiles').doc(code).onSnapshot(doc=>{
  if(!doc.exists)return;
  const d=doc.data()||{};
  if(Array.isArray(d.backups))cloudBackups=d.backups;
  maybeAutoBackup(code);
  if(d.remoteCmd)handleIncomingCmd(d.remoteCmd);
  const localTs=Number(localStorage.getItem(TS_KEY)||0);
  if(d.state&&Number(d.updatedAt||0)>localTs+500){
   applyRemoteState(d.state,d.updatedAt);
  }else{
   syncStatus='ok';
   updateBadge();
   if(typeof view!=='undefined'&&view==='parent'&&typeof render==='function')render();
  }
  if(typeof S!=='undefined'&&!S.hideLeaderboard&&!lbEntries[code]){
   updateLeaderboardEntry(code,getDisplayName(),S);
  }
  processChildInboxes(code,d);
 },err=>{
  syncStatus='err';
  syncMsg='Anslutningsfel: '+err.message;
  updateBadge();
 });
 listenChatRoom(code+'_chat','💬 Familjechat',code);
}

window.getSyncCode=getCode;
window.getCloudBackups=()=>cloudBackups;

window.sendRemoteCmd=async function(type,text){
 const target=getActiveChildCode();
 const store=initDb();
 if(!target||!store)return false;
 const id='cmd_'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
 if(getRole()==='child')localStorage.setItem(CMD_KEY,id);
 try{
  await store.collection('profiles').doc(target).set({
   remoteCmd:{id,type,text:String(text||''),at:Date.now()}
  },{merge:true});
  if(type==='cheer'&&text){
   await sendChatMessage(text,target+'_chat');
  }
  return true;
 }catch(e){
  return false;
 }
};

window.queueParentAdminAction=async function(act){
 const target=getActiveChildCode();
 const store=initDb();
 if(!target||!store)return false;
 const fullAct={
  ...act,
  id:'adm_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),
  by:getDisplayName(),
  at:Date.now()
 };
 if(getRole()==='child'&&typeof S!=='undefined'){
  applyAdminActionToObj(S,fullAct);
  if(typeof save==='function')save();
  await pushNow(target);
  return true;
 }
 const list=Array.isArray(childDocData&&childDocData.adminInbox)?childDocData.adminInbox.slice(-29):[];
 list.push(fullAct);
 if(childDocData)childDocData.adminInbox=list;
 try{
  await store.collection('profiles').doc(target).set({adminInbox:list},{merge:true});
  return true;
 }catch(e){
  return false;
 }
};

window.toggleParentTab=function(){
 pAdminTab=pAdminTab==='admin'?'home':'admin';
 if(typeof render==='function')render();
};

window.setParentTab=function(t){
 pAdminTab=pAdminTab===t?'home':t;
 if(typeof render==='function')render();
};

window.setLbScope=function(s){
 lbScope=s;
 if(typeof render==='function')render();
};

window.setLbCat=function(c){
 lbCat=c;
 if(typeof render==='function')render();
};

window.setFriendReqGroup=function(g){
 friendReqGroup=g==='family'?'family':'friend';
 if(typeof render==='function')render();
};

window.sendParentQuickCmd=async function(type,text,msg){
 const ok=await window.sendRemoteCmd(type,text);
 pMsg=ok?msg:'⚠️ Kunde inte skicka just nu.';
 if(typeof render==='function')render();
};

window.pAdminDelGift=async function(idx){
 const stObj=getEffectiveChildState();
 const g=(stObj&&Array.isArray(stObj.gifts))?stObj.gifts[idx]:null;
 if(!g)return;
 const ok=await window.queueParentAdminAction({type:'del_gift',giftId:g.id});
 pMsg=ok?'🗑️ Tog bort paketet.':'⚠️ Något gick fel.';
 if(typeof render==='function')render();
};

window.pAdminDelCustom=async function(idx){
 const stObj=getEffectiveChildState();
 const c=(stObj&&Array.isArray(stObj.custom))?stObj.custom[idx]:null;
 if(!c)return;
 const ok=await window.queueParentAdminAction({type:'del_custom',q:c.q,a:c.a});
 pMsg=ok?'🗑️ Tog bort läxfrågan.':'⚠️ Något gick fel.';
 if(typeof render==='function')render();
};

window.pAdminGrantRw=async function(idx){
 const stObj=getEffectiveChildState();
 const r=(stObj&&Array.isArray(stObj.rw))?stObj.rw[idx]:null;
 if(!r)return;
 const ok=await window.queueParentAdminAction({type:'grant_rw',name:r.n});
 pMsg=ok?'🎉 Delade ut belöningen!':'⚠️ Något gick fel.';
 if(ok){
  if(typeof burst==='function')burst();
  if(typeof fanfare==='function')fanfare(1);
 }
 if(typeof render==='function')render();
};

window.pAdminDelRw=async function(idx){
 const stObj=getEffectiveChildState();
 const r=(stObj&&Array.isArray(stObj.rw))?stObj.rw[idx]:null;
 if(!r)return;
 const ok=await window.queueParentAdminAction({type:'del_rw',name:r.n});
 pMsg=ok?'🗑️ Tog bort belöningen.':'⚠️ Något gick fel.';
 if(typeof render==='function')render();
};

async function sendChatMessage(rawText,overrideRoom){
 const txt=String(rawText||'').trim().slice(0,220);
 const myCode=getCode();
 const store=initDb();
 const room=overrideRoom||chatRoomId||(getActiveChildCode()?getActiveChildCode()+'_chat':'');
 if(!txt||!myCode||!store||!room)return false;
 const msg={
  id:'m_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
  fromCode:myCode,
  fromName:getDisplayName(),
  fromRole:getRole(),
  text:txt,
  at:Date.now()
 };
 localStorage.setItem(CHAT_SEEN_KEY,msg.id);
 const nextList=[...chatMsgs.slice(-29),msg];
 chatMsgs=nextList;
 if(typeof render==='function')render();
 try{
  await store.collection('profiles').doc(room).set({
   messages:nextList,
   updatedAt:Date.now()
  },{merge:true});
  return true;
 }catch(e){
  return false;
 }
}

window.sendChatFromInput=async function(){
 const inp=document.getElementById('chat-inp');
 if(!inp)return;
 const val=inp.value;
 inp.value='';
 await sendChatMessage(val);
};
window.sendQuickChat=async function(txt){
 await sendChatMessage(txt);
};
window.openFamilyChat=function(){
 const c=getActiveChildCode();
 if(!c){go('sync');return;}
 const cName=(childDocData&&childDocData.name)||getDisplayName();
 listenChatRoom(c+'_chat',getRole()==='parent'?`💬 Chat med ${cName}`:'💬 Familjechat',c);
 if(chatMsgs.length)localStorage.setItem(CHAT_SEEN_KEY,chatMsgs[chatMsgs.length-1].id);
 go('chat');
};
window.openFriendChat=function(fCode,fName){
 const myCode=getCode();
 const fc=cleanCode(fCode);
 if(!myCode||!fc)return;
 const pair=[myCode,fc].sort().join('__')+'_chat';
 listenChatRoom(pair,`💬 Chat med ${fName||fc}`,fc);
 if(chatMsgs.length)localStorage.setItem(CHAT_SEEN_KEY,chatMsgs[chatMsgs.length-1].id);
 go('chat');
};

/* --- VÄNNER & FAMILJ (DUBBELT FÖRÄLDRAGODKÄNNANDE) --- */
window.sendFriendRequest=async function(rawCode,overrideGroup){
 const myCode=getCode();
 const fc=cleanCode(rawCode);
 const grp=(overrideGroup||friendReqGroup)==='family'?'family':'friend';
 const store=initDb();
 if(!myCode||!store)return;
 if(!fc||fc.length<4){friendMsg='Skriv profilkoden (minst 4 tecken).';render();return;}
 if(fc===myCode){friendMsg='Du kan inte lägga till dig själv.';render();return;}
 if(typeof S!=='undefined'){
  if((S.friends||[]).some(f=>f.code===fc)){friendMsg='Ni är redan kopplade i listan! 👯';render();return;}
  if((S.outgoingApprovals||[]).some(f=>f.code===fc)){friendMsg='Förfrågan väntar redan på din förälder!';render();return;}
  if((S.outgoingFriends||[]).some(f=>f.code===fc)){friendMsg='Förfrågan är redan skickad!';render();return;}
  if((S.pendingFriends||[]).some(f=>f.code===fc)){friendMsg='Den här personen har redan skickat en förfrågan till dig!';render();return;}
 }
 friendMsg='Kollar profilkod...';render();
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(!snap.exists||snap.data().role==='parent'){
   friendMsg='Hittade ingen barnprofil med den koden.';render();return;
  }
  const fd=snap.data()||{};
  if(typeof S!=='undefined'){
   S.outgoingApprovals=S.outgoingApprovals||[];
   S.outgoingApprovals.push({code:fc,name:fd.name||fc,group:grp,at:Date.now()});
   if(typeof save==='function')save();
   await pushNow(myCode);
  }
  const lbl=grp==='family'?'❤️ familj':'👯 kompis';
  friendMsg=`🔒 Sparad! Be en vuxen godkänna att skicka (${lbl}) till ${safeEsc(fd.name||fc)}.`;
 }catch(e){
  friendMsg='Kunde inte kolla koden just nu.';
 }
 render();
};

window.approveOutgoingFriendAdmin=async function(fCode){
 const childCode=getActiveChildCode();
 const fc=cleanCode(fCode);
 const store=initDb();
 const stObj=getEffectiveChildState();
 if(!childCode||!fc||!store||!stObj)return;
 const item=(stObj.outgoingApprovals||[]).find(f=>f.code===fc);
 const grp=(item&&item.group)==='family'?'family':'friend';
 const fName=(item&&item.name)||fc;
 await window.queueParentAdminAction({type:'approve_outgoing_friend',friendCode:fc,friendName:fName,group:grp});
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(snap.exists){
   const fd=snap.data()||{};
   const inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[];
   const childName=(childDocData&&childDocData.name)||getDisplayName();
   inbox.push({
    id:'req_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
    type:'friend_req',
    fromCode:childCode,
    fromName:childName,
    group:grp,
    at:Date.now()
   });
   await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  }
 }catch(e){}
 pMsg=`✅ Godkände och skickade förfrågan till ${fName}!`;
 if(typeof render==='function')render();
};

window.rejectOutgoingFriendAdmin=async function(fCode){
 await window.queueParentAdminAction({type:'reject_outgoing_friend',friendCode:cleanCode(fCode)});
 pMsg='Tog bort förfrågan.';
 if(typeof render==='function')render();
};

window.pAdminDirectAddFriend=async function(){
 const rawCode=(($('#pa_fc')||{}).value||'');
 const grp=(($('#pa_fg')||{}).value||'friend')==='family'?'family':'friend';
 const childCode=getActiveChildCode();
 const fc=cleanCode(rawCode);
 const store=initDb();
 if(!childCode||!store)return;
 if(!fc||fc.length<4){pMsg='Skriv en giltig profilkod (minst 4 tecken).';render();return;}
 if(fc===childCode){pMsg='Det där är barnets egen kod.';render();return;}
 pMsg='Kopplar profil...';render();
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(!snap.exists||snap.data().role==='parent'){
   pMsg='Hittade ingen barnprofil med koden ”'+fc+'”.';render();return;
  }
  const fd=snap.data()||{};
  const fName=fd.name||fc;
  await window.queueParentAdminAction({type:'direct_add_friend',friendCode:fc,friendName:fName,group:grp});
  const inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[];
  const childName=(childDocData&&childDocData.name)||getDisplayName();
  inbox.push({
   id:'req_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
   type:'friend_req',
   fromCode:childCode,
   fromName:childName,
   group:grp,
   at:Date.now()
  });
  await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  pMsg=`✅ Lade till ${fName} (${grp==='family'?'❤️ Familj':'👯 Kompis'}) och skickade koppling till deras profil!`;
  if(typeof burst==='function')burst();
 }catch(e){
  pMsg='Kunde inte lägga till just nu.';
 }
 render();
};

window.sendFriendCheer=async function(fCode,fName,txt){
 const myCode=getCode();
 const fc=cleanCode(fCode);
 const store=initDb();
 if(!myCode||!fc||!store)return;
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(!snap.exists)return;
  const fd=snap.data()||{};
  const inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[];
  inbox.push({
   id:'chr_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
   type:'cheer',
   fromCode:myCode,
   fromName:getDisplayName(),
   text:txt,
   at:Date.now()
  });
  await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  friendMsg=`💌 Skickade ”${txt}” till ${fName||fc}!`;
  if(typeof beep==='function')beep(1);
 }catch(e){
  friendMsg='Kunde inte skicka hejarop.';
 }
 render();
};

window.approveFriendAdmin=async function(fCode,fName,group){
 const childCode=getActiveChildCode();
 const fc=cleanCode(fCode);
 const grp=group==='family'?'family':'friend';
 const store=initDb();
 if(!childCode||!fc||!store)return;
 await window.queueParentAdminAction({type:'approve_friend',friendCode:fc,friendName:fName||fc,group:grp});
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(snap.exists){
   const fd=snap.data()||{};
   const inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[];
   const childName=(childDocData&&childDocData.name)||getDisplayName();
   inbox.push({
    id:'acc_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),
    type:'friend_acc',
    fromCode:childCode,
    fromName:childName,
    group:grp,
    at:Date.now()
   });
   await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  }
 }catch(e){}
 pMsg=`✅ Godkände ${fName||fc} som ${grp==='family'?'familj':'vän'}!`;
 if(typeof burst==='function')burst();
 if(typeof render==='function')render();
};

window.rejectFriendAdmin=async function(fCode){
 await window.queueParentAdminAction({type:'reject_friend',friendCode:cleanCode(fCode)});
 pMsg='Tog bort vänförfrågan.';
 if(typeof render==='function')render();
};

window.toggleFriendGroupAdmin=async function(fCode){
 await window.queueParentAdminAction({type:'toggle_friend_group',friendCode:cleanCode(fCode)});
 pMsg='Uppdaterade etiketten (Familj / Kompis).';
 if(typeof render==='function')render();
};

window.removeFriendAdmin=async function(fCode){
 await window.queueParentAdminAction({type:'remove_friend',friendCode:cleanCode(fCode)});
 pMsg='Tog bort från listan.';
 if(typeof render==='function')render();
};

window.toggleLeaderboardOpt=async function(hide){
 await window.queueParentAdminAction({type:'toggle_lb',hide:!!hide});
 pMsg=hide?'🙈 Dold från globala topplistan.':'🌍 Synlig i globala topplistan!';
 if(typeof render==='function')render();
};

window.createCloudBackup=async function(isAuto=false){
 const code=getActiveChildCode();
 const store=initDb();
 const stObj=getEffectiveChildState();
 if(!code||!store||!stObj)return false;
 const wk=curWeek();
 const item={
  id:'bk_'+Date.now(),
  type:isAuto?'auto':'manual',
  label:isAuto?`Automatisk (${wk})`:'Manuell backup',
  week:wk,
  date:curDate(),
  stars:stObj.stars||0,
  kp:stObj.kp||0,
  owned:(stObj.owned||[]).length,
  state:JSON.stringify(stObj)
 };
 let list=cloudBackups.filter(b=>b&&b.state);
 if(isAuto)list=list.filter(b=>!(b.type==='auto'&&b.week===wk));
 list=[item,...list].slice(0,4);
 cloudBackups=list;
 try{
  await store.collection('profiles').doc(code).set({backups:list},{merge:true});
  return true;
 }catch(e){
  return false;
 }
};

window.restoreCloudBackup=async function(id){
 const bk=cloudBackups.find(b=>b&&b.id===id);
 if(!bk||!bk.state)return false;
 const code=getActiveChildCode();
 const store=initDb();
 if(getRole()==='child'){
  applyRemoteState(bk.state,Date.now());
  if(code)await pushNow(code);
  return true;
 }
 if(!code||!store)return false;
 try{
  await store.collection('profiles').doc(code).set({
   state:bk.state,
   adminInbox:[],
   updatedAt:Date.now()
  },{merge:true});
  return true;
 }catch(e){return false;}
};

window.setSyncSetupRole=function(r){
 setupRole=r==='parent'?'parent':'child';
 syncMsg='';
 if(typeof render==='function')render();
};

window.connectSyncCode=async function(inputVal,nameVal,childVal){
 const code=cleanCode(inputVal);
 const name=String(nameVal||'').trim()||(setupRole==='parent'?'Förälder':'Capy');
 const childCode=cleanCode(childVal);
 if(code.length<4){
  syncStatus='err';
  syncMsg='Skriv minst 4 bokstäver eller siffror i koden.';
  if(typeof render==='function')render();
  return;
 }
 if(setupRole==='parent'&&childCode.length<4){
  syncStatus='err';
  syncMsg='Skriv in barnets profilkod (t.ex. capy2026).';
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
 autoBkChecked=false;
 if(typeof render==='function')render();
 try{
  localStorage.setItem(CODE_KEY,code);
  localStorage.setItem(ROLE_KEY,setupRole);
  localStorage.setItem(NAME_KEY,name);

  if(setupRole==='parent'){
   localStorage.setItem(CHILD_KEY,childCode);
   const ref=store.collection('profiles').doc(code);
   const snap=await ref.get();
   const existingKids=(snap.exists&&Array.isArray(snap.data().linkedChildren))?snap.data().linkedChildren:[];
   const mergedKids=[...new Set([childCode,...existingKids])];
   await ref.set({
    role:'parent',
    name,
    linkedChildren:mergedKids,
    updatedAt:Date.now()
   },{merge:true});
   syncStatus='ok';
   syncMsg=`Kopplad som ${name} (Förälder till ${childCode})!`;
   listenProfile(code);
   if(typeof render==='function')render();
   return;
  }

  const ref=store.collection('profiles').doc(code);
  const snap=await ref.get();
  if(snap.exists&&snap.data()&&snap.data().state){
   const d=snap.data();
   if(Array.isArray(d.backups))cloudBackups=d.backups;
   applyRemoteState(d.state,d.updatedAt);
   if(typeof S!=='undefined'){S.profileName=name;if(typeof save==='function')save();}
   syncMsg='Hämtade profilen ”'+code+'” från molnet!';
  }else{
   if(typeof S!=='undefined'){S.profileName=name;if(typeof save==='function')save();}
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

window.updateProfileDisplayName=function(newName){
 const n=String(newName||'').trim();
 if(!n)return;
 localStorage.setItem(NAME_KEY,n);
 if(getRole()==='child'&&typeof S!=='undefined'){
  S.profileName=n;
  if(typeof save==='function')save();
  pushNow(getCode());
 }else if(getRole()==='parent'&&initDb()&&getCode()){
  initDb().collection('profiles').doc(getCode()).set({name:n},{merge:true}).catch(()=>{});
 }
 syncMsg=`✅ Sparade namnet ”${n}”!`;
 if(typeof render==='function')render();
};

window.forcePushSync=async function(){
 const code=getCode();
 if(!code||getRole()!=='child')return;
 syncMsg='Skickar till molnet...';
 if(typeof render==='function')render();
 await pushNow(code);
 syncMsg='Klart! Denna enhets framsteg är nu sparade i molnet.';
 if(typeof render==='function')render();
};

window.forcePullSync=async function(){
 const code=getActiveChildCode();
 const store=initDb();
 if(!code||!store)return;
 syncMsg='Hämtar från molnet...';
 if(typeof render==='function')render();
 try{
  const snap=await store.collection('profiles').doc(code).get();
  if(snap.exists&&snap.data()){
   const d=snap.data();
   if(Array.isArray(d.backups))cloudBackups=d.backups;
   if(getRole()==='child'&&d.state)applyRemoteState(d.state,d.updatedAt);
   else childDocData=d;
   syncMsg='Hämtade senaste från molnet!';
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
 if(unsubChild){unsubChild();unsubChild=null;}
 if(unsubChat){unsubChat();unsubChat=null;}
 localStorage.removeItem(CODE_KEY);
 localStorage.removeItem(ROLE_KEY);
 localStorage.removeItem(NAME_KEY);
 localStorage.removeItem(CHILD_KEY);
 localStorage.removeItem(TS_KEY);
 cloudBackups=[];
 childDocData=null;
 chatMsgs=[];
 autoBkChecked=false;
 syncStatus='idle';
 syncMsg='Bortkopplad från molnet på den här enheten.';
 if(typeof render==='function')render();
};

/* --- FÖRÄLDRA-ADMIN KORT: VÄNNER, FAMILJ & TOPPLISTA --- */
window.parentSocialCard=function(){
 const stObj=getEffectiveChildState();
 if(!stObj)return'';
 const outApprovals=Array.isArray(stObj.outgoingApprovals)?stObj.outgoingApprovals:[];
 const pending=Array.isArray(stObj.pendingFriends)?stObj.pendingFriends:[];
 const friends=Array.isArray(stObj.friends)?stObj.friends:[];
 const hidden=!!stObj.hideLeaderboard;
 const totWait=outApprovals.length+pending.length;

 return`<div class="card">
  <h2>👯 Vänner &amp; Familj (Föräldrakontroll)</h2>
  ${totWait?`<div style="background:rgba(239,111,154,.16);border:2px solid var(--pink);border-radius:16px;padding:10px;margin:6px 0">
   <b>🔔 Väntar på ditt godkännande (${totWait}):</b>
   ${outApprovals.map(f=>`<div class="item" style="margin:6px 0"><span>📤 Vill skicka till <b>${safeEsc(f.name||f.code)}</b> <span class="small">(${f.group==='family'?'❤️ Familj':'👯 Kompis'} • ${safeEsc(f.code)})</span></span><button style="background:var(--ok);color:#fff;font-weight:600;padding:8px 12px" onclick="approveOutgoingFriendAdmin('${safeEsc(f.code)}')">✅ Skicka</button><button style="background:var(--soft);padding:8px 10px" onclick="rejectOutgoingFriendAdmin('${safeEsc(f.code)}')">✕</button></div>`).join('')}
   ${pending.map(f=>`<div class="item" style="margin:6px 0"><span>📥 Förfrågan från <b>${safeEsc(f.name||f.code)}</b> <span class="small">(${f.group==='family'?'❤️ Familj':'👯 Kompis'} • ${safeEsc(f.code)})</span></span><button style="background:var(--ok);color:#fff;font-weight:600;padding:8px 12px" onclick="approveFriendAdmin('${safeEsc(f.code)}','${safeEsc(f.name||f.code).replace(/'/g,'')}','${f.group==='family'?'family':'friend'}')">✅ Godkänn</button><button style="background:var(--soft);padding:8px 10px" onclick="rejectFriendAdmin('${safeEsc(f.code)}')">✕</button></div>`).join('')}
  </div>`:'<p class="small">Inga väntande vän- eller familjeförfrågningar just nu.</p>'}
  <div style="background:var(--soft);border-radius:16px;padding:10px;margin:8px 0">
   <b>➕ Lägg till familj eller kompis direkt</b>
   <div class="row" style="margin-top:4px">
    <input id="pa_fc" placeholder="Barnets profilkod" autocapitalize="none" autocorrect="off" style="margin:0;flex:2">
    <select id="pa_fg" style="margin:0;flex:1"><option value="family">❤️ Familj</option><option value="friend">👯 Kompis</option></select>
   </div>
   <button class="big" style="width:100%;margin-top:6px" onclick="pAdminDirectAddFriend()">➕ Lägg till i listan</button>
  </div>
  ${friends.length?`<div style="margin-top:8px"><b>Godkända vänner &amp; familj (${friends.length}):</b>${friends.map(f=>`<div class="item"><span>${f.group==='family'?'❤️':'👯'} <b>${safeEsc(f.name||f.code)}</b> <span class="small">(${safeEsc(f.code)})</span></span><button style="background:var(--soft);font-size:13px;padding:6px 10px;min-height:36px" onclick="toggleFriendGroupAdmin('${safeEsc(f.code)}')">${f.group==='family'?'❤️ Familj':'👯 Kompis'}</button><button onclick="removeFriendAdmin('${safeEsc(f.code)}')" aria-label="Ta bort">✕</button></div>`).join('')}</div>`:''}
  <div class="item" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--acc)">
   <span><b>🌍 Global topplista</b><div class="small">${hidden?'Dold just nu (bara smeknamn & avatar visas när den är på)':'Visar smeknamn, avatar & poäng i topplistan'}</div></span>
   <button style="background:var(--soft);font-weight:600" onclick="toggleLeaderboardOpt(${!hidden})">${hidden?'👁️ Visa':'🙈 Dölj'}</button>
  </div>
  ${pMsg?`<p class="small" style="color:var(--ok);font-weight:600;margin:6px 0 0">${safeEsc(pMsg)}</p>`:''}
 </div>`;
};

window.pAdminGrant=async function(){
 const st=parseInt(($('#pa_s')||{}).value)||0;
 const kp=parseInt(($('#pa_k')||{}).value)||0;
 if(!(st>0)&&!(kp>0)){pMsg='Fyll i antal stjärnor eller karameller.';render();return;}
 await window.queueParentAdminAction({type:'grant',stars:st,kp});
 pMsg=`🎉 Skickade +${st} ⭐ och +${kp} 🍬!`;
 render();
};
window.pAdminAddQ=async function(){
 const s=($('#pa_sub')||{}).value||'Läxa';
 const q=(($('#pa_q')||{}).value||'').trim();
 const a=(($('#pa_a')||{}).value||'').trim();
 if(!q||!a)return;
 await window.queueParentAdminAction({type:'add_custom',items:[{s,q:`${s}: ${q}`,a,t:1}]});
 pMsg=`✅ Lade till läxfrågan ”${q}”!`;
 render();
};
window.pAdminAddMiss=async function(idx){
 const stObj=getEffectiveChildState();
 const missObj=(stObj&&stObj.stats&&stObj.stats.miss)?stObj.stats.miss:{};
 const hardest=Object.values(missObj).filter(x=>x&&x.q&&x.a).sort((a,b)=>(b.n||0)-(a.n||0)).slice(0,5);
 const m=hardest[idx];
 if(!m)return;
 const item={s:m.s||'Läxa',q:m.q,a:m.a};
 if(Array.isArray(m.o)&&m.o.length>=2)item.o=[...m.o];else item.t=1;
 if(m.how)item.how=m.how;
 if(m.v)item.v=m.v;
 await window.queueParentAdminAction({type:'add_custom',items:[item]});
 pMsg=`✅ Lade in ”${m.q}” i läxorna!`;
 render();
};
window.pAdminAddGift=async function(){
 const title=(($('#pa_gt')||{}).value||'').trim()||'En hemlig överraskning!';
 const date=(($('#pa_gd')||{}).value||'').trim()||curDate();
 const stars=parseInt(($('#pa_gs')||{}).value)||0;
 const kp=parseInt(($('#pa_gk')||{}).value)||0;
 if(!(stars>0)&&!(kp>0)){pMsg='Fyll i stjärnor eller karameller i paketet.';render();return;}
 await window.queueParentAdminAction({type:'add_gift',gift:{id:'g'+Date.now(),title,date,stars,kp,opened:false}});
 pMsg=`🎁 Paketet ”${title}” är skickat till ${date}!`;
 render();
};
window.pAdminAddRw=async function(){
 const n=(($('#pa_rn')||{}).value||'').trim();
 const c=parseInt(($('#pa_rc')||{}).value)||0;
 const stars=parseInt(($('#pa_rs')||{}).value)||0;
 if(!n)return;
 const item={n,c};
 if(stars>0)item.stars=stars;
 if(c===0)item.lock=1;
 await window.queueParentAdminAction({type:'add_rw',item});
 pMsg=`🎯 Lade till ”${n}” i kiosken!`;
 render();
};

function renderParentDashboard(){
 const stObj=getEffectiveChildState();
 const childCode=getActiveChildCode();
 const childName=(childDocData&&childDocData.name)||childCode||'Barn';
 const lastChat=chatMsgs[chatMsgs.length-1];
 const unreadChat=lastChat&&lastChat.fromCode!==getCode()&&lastChat.id!==(localStorage.getItem(CHAT_SEEN_KEY)||'');
 const waitCount=stObj
  ?((Array.isArray(stObj.pendingFriends)?stObj.pendingFriends.length:0)+(Array.isArray(stObj.outgoingApprovals)?stObj.outgoingApprovals.length:0))
  :0;

 if(!stObj){
  return`<div class="card" style="text-align:center">
   <h2>👨‍👩‍👧 Föräldraläge (${safeEsc(getDisplayName())})</h2>
   <p class="small">Väntar på kontakt med barnprofilen <b>${safeEsc(childCode)}</b>...</p>
   <button class="big" style="width:100%" onclick="forcePullSync()">🔄 Hämta barnprofilen nu</button>
  </div>`;
 }

 const tDate=curDate();
 const dayCnt=(stObj.day&&stObj.day.d===tDate&&Array.isArray(stObj.day.done))?stObj.day.done.length:0;
 const totDays=stObj.stats&&stObj.stats.days?Object.values(stObj.stats.days):[];
 const totQ=totDays.reduce((a,x)=>a+(x.q||0),0);
 const totOk=totDays.reduce((a,x)=>a+(x.ok||0),0);
 const acc=totQ?Math.round(totOk/totQ*100):0;
 const giftsList=Array.isArray(stObj.gifts)?stObj.gifts:[];
 const missObj=(stObj.stats&&stObj.stats.miss&&typeof stObj.stats.miss==='object')?stObj.stats.miss:{};
 const hardest=Object.values(missObj).filter(x=>x&&x.q&&x.a).sort((a,b)=>(b.n||0)-(a.n||0)).slice(0,5);

 return`<div class="card" style="text-align:center">
  <div style="display:flex;align-items:center;gap:12px;text-align:left">
   <div style="background:var(--soft);border-radius:18px;padding:6px;border:2px solid var(--acc)">${miniAvSvg(stObj.av,stObj.worn,74)}</div>
   <div style="flex:1">
    <div class="small" style="font-weight:600;color:var(--acc)">👨‍👩‍👧 Föräldrakontroll • ${safeEsc(getDisplayName())}</div>
    <h2 style="margin:2px 0">${safeEsc(childName)} <span class="small">(${safeEsc(childCode)})</span></h2>
    <div style="font-weight:600">⭐ ${stObj.stars||0} &nbsp; 🍬 ${stObj.kp||0} &nbsp; 🎯 Idag: ${Math.min(dayCnt,3)}/3</div>
   </div>
  </div>
  <div class="grid" style="margin-top:12px">
   <button class="big" style="background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="openFamilyChat()">💬 Chat${unreadChat?' (Nytt!)':''}</button>
   <button class="big" onclick="go('leaderboard')">🏆 Topplista</button>
   <button class="big" style="background:linear-gradient(180deg,#ffe08a 0%,var(--sun) 100%);color:#4a3600;box-shadow:0 4px 0 #c98a00" onclick="setParentTab('admin')">🛠️ Läxor &amp; Paket</button>
   <button class="big" onclick="setParentTab('social')">👯 Vänner${waitCount?` (${waitCount})`:''}</button>
  </div>
  <button style="width:100%;margin-top:8px;background:var(--soft);font-size:14px;min-height:38px" onclick="go('sync')">☁️ Profil &amp; Kod (${safeEsc(getCode())})</button>
 </div>
 ${waitCount||pAdminTab==='social'?window.parentSocialCard():''}
 <div class="card">
  <h2>💌 Snabb-pepp &amp; Fjärrstyr iPaden</h2>
  <div class="row" style="margin:6px 0">
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('cheer','Heja dig! Du är superduktig! 🌟','💌 Skickade hälsning!')">🌟 Heja dig!</button>
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('cheer','Kram! Fortsätt så! ❤️','💌 Skickade kram!')">❤️ Kram!</button>
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('pause','Dags för en liten rörelsepaus! 🤸','🤸 Skickade paus!')">🤸 Paus</button>
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('sleep','Nu är det dags att runda av för idag. Bra jobbat! 🌙','🌙 Skickade godnatt!')">🌙 Runda av</button>
  </div>
  ${pMsg?`<p class="small" style="color:var(--ok);font-weight:600;margin:6px 0 0">${safeEsc(pMsg)}</p>`:''}
 </div>
 <div class="card">
  <h2>📊 ${safeEsc(childName)}s översikt</h2>
  <div class="kpi-grid">
   <div class="kpi-box"><div class="kpi-val">${totQ} st</div><div class="kpi-lbl">Svarade frågor (30 d)</div></div>
   <div class="kpi-box"><div class="kpi-val">${totQ?acc+'%':'–'}</div><div class="kpi-lbl">Träffsäkerhet</div></div>
   <div class="kpi-box"><div class="kpi-val">+${calcWeekStars(stObj)} ⭐</div><div class="kpi-lbl">Veckans stjärnor</div></div>
   <div class="kpi-box"><div class="kpi-val">${(stObj.custom||[]).length} st</div><div class="kpi-lbl">Aktiva läxfrågor</div></div>
  </div>
 </div>
 ${pAdminTab==='admin'?`
  <div class="card">
   <h2>🎁 Schemalagda paket (${giftsList.length})</h2>
   ${giftsList.length?giftsList.map((g,gIdx)=>{
    const pts=[];
    if(g.stars>0)pts.push(`+${g.stars} ⭐`);
    if(g.kp>0)pts.push(`+${g.kp} 🍬`);
    const bt=pts.length?` (${pts.join(', ')})`:'';
    const st=g.opened?`✅ Öppnad (${g.openedAt||g.date})`:tDate>=g.date?`🎁 Redo att öppnas nu!`:`⏳ Öppnas ${g.date}`;
    return`<div class="item"><span><b>${safeEsc(g.title)}</b>${bt?` <b style="color:var(--acc)">${bt}</b>`:''}<div class="small">${st}</div></span><button onclick="pAdminDelGift(${gIdx})" aria-label="Ta bort">✕</button></div>`;
   }).join(''):'<p class="small">Inga schemalagda paket ännu.</p>'}
   <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--acc)">
    <b>➕ Schemalägg nytt paket</b>
    <input id="pa_gt" placeholder="Hälsning, t.ex. God Jul önskar tomten! 🎅">
    <div class="row">
     <input id="pa_gd" type="date" value="${tDate}">
     <input id="pa_gs" type="number" min="0" placeholder="⭐">
     <input id="pa_gk" type="number" min="0" placeholder="🍬">
    </div>
    <button class="big" style="width:100%;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="pAdminAddGift()">🎁 Skicka paket</button>
   </div>
   <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--acc)">
    <b>🎉 Ge stjärnor &amp; karameller direkt</b>
    <div class="row">
     <input id="pa_s" type="number" min="0" placeholder="Stjärnor ⭐ (t.ex. 10)">
     <input id="pa_k" type="number" min="0" placeholder="Karameller 🍬 (t.ex. 3)">
    </div>
    <button class="big" style="width:100%" onclick="pAdminGrant()">🎉 Ge bonus direkt</button>
   </div>
  </div>
  ${hardest.length?`<div class="card">
   <h2>🎯 Svårast just nu för ${safeEsc(childName)}</h2>
   ${hardest.map((m,idx)=>`<div class="item"><span><b>${safeEsc(m.q)}</b><div class="small">${safeEsc(m.s||'Övning')} • Rätt: ${safeEsc(m.a)} • Missad ${m.n}×</div></span><button style="background:var(--soft);font-weight:600;padding:8px 10px" onclick="pAdminAddMiss(${idx})">➕ Läxa</button></div>`).join('')}
  </div>`:''}
  <div class="card">
   <h2>📝 Läxor (${(stObj.custom||[]).length})</h2>
   <select id="pa_sub">${['Matte','Svenska','Engelska','Franska','NO','SO','Teknik'].map(s=>`<option>${s}</option>`).join('')}</select>
   <input id="pa_q" placeholder="Fråga, t.ex. Vad heter hund på franska?">
   <input id="pa_a" placeholder="Rätt svar, t.ex. chien">
   <button class="big" style="width:100%" onclick="pAdminAddQ()">➕ Lägg till i barnets läxor</button>
   ${(stObj.custom||[]).length?`<div style="margin-top:8px">${stObj.custom.map((c,cIdx)=>`<div class="item"><span class="small">${safeEsc(c.q)} → <b>${safeEsc(c.a)}</b></span><button onclick="pAdminDelCustom(${cIdx})">✕</button></div>`).join('')}</div>`:''}
  </div>
  <div class="card">
   <h2>🍬 Kiosk &amp; Uppdrag (${(stObj.rw||[]).length})</h2>
   <input id="pa_rn" placeholder="Uppdrag / belöning, t.ex. Läst ett kapitel">
   <div class="row">
    <input id="pa_rc" type="number" min="0" placeholder="Kostar 🍬 (0 = vuxen)">
    <input id="pa_rs" type="number" min="0" placeholder="Ger ⭐">
   </div>
   <button class="big" style="width:100%" onclick="pAdminAddRw()">Lägg till</button>
   ${(stObj.rw||[]).map((r,rIdx)=>`<div class="item"><span><b>${safeEsc(r.n)}</b> <span class="small">${r.lock||!(r.c>0)?'(vuxen)':`(${r.c} 🍬)`}</span></span>${r.lock||!(r.c>0)?`<button style="background:var(--ok);color:#fff;padding:6px 10px" onclick="pAdminGrantRw(${rIdx})">✅ Dela ut</button>`:''}<button onclick="pAdminDelRw(${rIdx})">✕</button></div>`).join('')}
  </div>
 `:`<button style="width:100%;background:var(--soft);font-weight:600" onclick="setParentTab('admin')">🛠️ Visa alla adminverktyg (Julklapp, Läxor &amp; Kiosk)</button>`}`;
}

/* --- STATUS-RAD PÅ STARTSIDAN --- */
function updateBadge(){
 const el=document.getElementById('sync-pill');
 if(!el)return;
 const code=getCode();
 const role=getRole();
 el.innerHTML=code
  ?`☁️ ${role==='parent'?'Förälder':'Synkad'}: <b>${safeEsc(getDisplayName())}</b> (${safeEsc(code)}) ${syncStatus==='syncing'?'⏳':(syncStatus==='err'?'⚠️':'✅')}`
  :`☁️ Molnsynk: <b>Av</b> (tryck för att koppla)`;

 const chatBtn=document.getElementById('pill-chat');
 if(chatBtn){
  const last=chatMsgs[chatMsgs.length-1];
  const seenId=localStorage.getItem(CHAT_SEEN_KEY)||'';
  const hasNew=last&&last.fromCode!==code&&last.id!==seenId;
  chatBtn.style.background=hasNew?'var(--pink)':'var(--card)';
  chatBtn.style.color=hasNew?'#fff':'inherit';
  chatBtn.innerHTML=hasNew?'💬 Chat (Nytt!)':'💬 Chat';
 }
 const frBtn=document.getElementById('pill-friends');
 if(frBtn&&typeof S!=='undefined'){
  const fCnt=(S.friends||[]).length;
  frBtn.innerHTML=fCnt?`👯 Vänner (${fCnt})`:'👯 Vänner';
 }
}

function ensureSyncBar(){
 const app=document.getElementById('app');
 if(!app)return;
 const isHome=(typeof view==='undefined')||(view==='home');
 if(!isHome){
  const old=document.getElementById('sync-bar');
  if(old)old.remove();
  return;
 }
 if(getRole()==='parent'&&getCode()){
  const navEl=app.querySelector('.nav');
  let pBox=document.getElementById('parent-home-root');
  if(!pBox){
   pBox=document.createElement('div');
   pBox.id='parent-home-root';
   if(navEl&&navEl.nextSibling)app.insertBefore(pBox,navEl.nextSibling);
   else app.appendChild(pBox);
  }
  while(pBox.nextSibling)pBox.nextSibling.remove();
  pBox.innerHTML=renderParentDashboard();
  return;
 }
 if(document.getElementById('sync-bar')){
  updateBadge();
  return;
 }
 const code=getCode();
 const bar=document.createElement('div');
 bar.id='sync-bar';
 bar.style.cssText='display:flex;flex-direction:column;align-items:center;gap:6px;margin:4px 0 8px';
 bar.innerHTML=`<button id="sync-pill" onclick="go('sync')" style="background:var(--card);font-size:14px;padding:7px 14px;min-height:36px;border-radius:999px"></button>
  ${code?`<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">
   <button id="pill-chat" onclick="openFamilyChat()" style="background:var(--card);font-size:14px;font-weight:600;padding:7px 13px;min-height:38px;border-radius:999px">💬 Chat</button>
   <button id="pill-friends" onclick="go('friends')" style="background:var(--card);font-size:14px;font-weight:600;padding:7px 13px;min-height:38px;border-radius:999px">👯 Vänner</button>
   <button onclick="go('leaderboard')" style="background:var(--card);font-size:14px;font-weight:600;padding:7px 13px;min-height:38px;border-radius:999px">🏆 Topplista</button>
  </div>`:''}`;
 const stage=app.querySelector('.stage');
 if(stage)app.insertBefore(bar,stage);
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

/* --- CUSTOM VIEWS: CHAT, VÄNNER, TOPPLISTA & MOLNSYNK --- */
if(typeof CUSTOM_VIEWS!=='undefined'){
 CUSTOM_VIEWS['chat']={
  render(){
   const myCode=getCode();
   if(!myCode){
    return`<div class="nav"><button onclick="home()">← Tillbaka</button></div><div class="card" style="text-align:center"><h2>💬 Chat</h2><p class="small">Koppla en molnprofil på startsidan först för att kunna chatta.</p><button class="big" onclick="go('sync')">☁️ Koppla molnsynk</button></div>`;
   }
   if(chatMsgs.length)localStorage.setItem(CHAT_SEEN_KEY,chatMsgs[chatMsgs.length-1].id);
   const quickChips=getRole()==='parent'
    ?['Heja dig! 🌟','Kram! ❤️','Så stolt över dig! 🎉','Hur går det med läxan? 📚']
    :['Tack! 💖','Kram! 🤗','Kolla mina stjärnor! ⭐','Jag är klar! 🎉','Heja dig! 🌟'];
   const bubbles=chatMsgs.length?chatMsgs.map(m=>{
    const mine=m.fromCode===myCode;
    const tm=m.at?new Date(m.at).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'}):'';
    return`<div style="display:flex;flex-direction:column;align-items:${mine?'flex-end':'flex-start'};margin:8px 0">
     <div style="font-size:12px;opacity:.75;margin:0 6px 2px">${safeEsc(mine?'Du':(m.fromName||m.fromCode))} ${tm}</div>
     <div style="max-width:82%;padding:10px 14px;border-radius:18px;font-size:18px;line-height:1.35;background:${mine?'var(--acc)':'var(--soft)'};color:${mine?'#fff':'var(--ink)'};box-shadow:0 2px 6px rgba(0,0,0,.08)">
      ${safeEsc(m.text)}
      ${!mine&&typeof say==='function'?`<button style="margin-left:8px;padding:2px 8px;min-height:28px;font-size:13px;border-radius:10px;background:var(--card)" onclick="say('${safeEsc(m.text).replace(/'/g,"\\'")}')">🔊</button>`:''}
     </div>
    </div>`;
   }).join(''):'<p class="small" style="text-align:center;padding:18px 0">Inga meddelanden ännu – skicka första hälsningen nedan! 💌</p>';

   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card">
    <h2 style="text-align:center;margin:2px 0 8px">${safeEsc(chatTitle||'💬 Chat')}</h2>
    <div id="chat-scroll" style="max-height:300px;overflow-y:auto;padding:4px 2px">${bubbles}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 6px">
     ${quickChips.map(t=>`<button style="background:var(--sun);color:#4a3600;font-size:14px;font-weight:600;padding:6px 10px;min-height:36px;border-radius:999px" onclick="sendQuickChat('${safeEsc(t)}')">${safeEsc(t)}</button>`).join('')}
    </div>
    <div style="display:flex;gap:8px;margin-top:6px">
     <input id="chat-inp" placeholder="Skriv ett meddelande..." maxlength="200" onkeydown="if(event.key==='Enter')sendChatFromInput()" style="margin:0">
     <button class="big" style="padding:10px 16px;min-width:84px" onclick="sendChatFromInput()">Skicka</button>
    </div>
   </div>`;
  },
  init(){
   const box=document.getElementById('chat-scroll');
   if(box)box.scrollTop=box.scrollHeight;
  }
 };

 CUSTOM_VIEWS['friends']={
  render(){
   const myCode=getCode();
   if(!myCode){
    return`<div class="nav"><button onclick="home()">← Tillbaka</button></div><div class="card" style="text-align:center"><h2>👯 Vänner &amp; Familj</h2><p class="small">Koppla din molnprofil först för att lägga till vänner.</p><button class="big" onclick="go('sync')">☁️ Koppla molnsynk</button></div>`;
   }
   const friends=(typeof S!=='undefined'&&Array.isArray(S.friends))?S.friends:[];
   const outApprovals=(typeof S!=='undefined'&&Array.isArray(S.outgoingApprovals))?S.outgoingApprovals:[];
   const pending=(typeof S!=='undefined'&&Array.isArray(S.pendingFriends))?S.pendingFriends:[];
   const outgoing=(typeof S!=='undefined'&&Array.isArray(S.outgoingFriends))?S.outgoingFriends:[];
   const familyList=friends.filter(f=>f.group==='family');
   const compList=friends.filter(f=>f.group!=='family');

   const renderPersonCard=f=>{
    const info=lbEntries[f.code]||{};
    const fLabel=safeEsc(info.name||f.name||f.code).replace(/'/g,'');
    const isFam=f.group==='family';
    const avHtml=miniAvSvg(info.av,info.worn,52);
    const cheers=isFam?['Ses snart! ❤️','Ska vi köra en utmaning? 🏆','Heja dig! 🌟']:['Heja dig! 🌟','Snygg outfit! 👗','Grymt jobbat! 🔥'];
    return`<div style="background:var(--soft);border-radius:18px;padding:10px;margin:8px 0;border:${isFam?'2px solid var(--pink)':'1px solid transparent'}">
     <div style="display:flex;align-items:center;gap:10px">
      <div>${avHtml}</div>
      <div style="flex:1">
       <b>${safeEsc(info.name||f.name||f.code)}</b> <span style="font-size:12px;background:var(--card);padding:2px 8px;border-radius:999px">${isFam?'❤️ Familj':'👯 Kompis'}</span>
       <div class="small">⭐ ${info.stars||0} &nbsp; 🗓️ Veckan: +${info.weekStars||0} ⭐</div>
      </div>
      <button class="big" style="padding:8px 12px;min-height:42px;font-size:16px" onclick="openFriendChat('${safeEsc(f.code)}','${fLabel}')">💬 Chatta</button>
     </div>
     <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
      ${cheers.map(ch=>`<button style="background:var(--card);font-size:13px;padding:5px 9px;min-height:32px;border-radius:999px" onclick="sendFriendCheer('${safeEsc(f.code)}','${fLabel}','${ch}')">${ch}</button>`).join('')}
     </div>
    </div>`;
   };

   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card" style="text-align:center">
    <h2 style="margin:2px 0">👯 Vänner &amp; Familj</h2>
    <p class="small">Din profilkod är <b>${safeEsc(myCode)}</b>. Välj om det är familj eller en kompis och skicka en förfrågan (en vuxen måste godkänna)!</p>
    <div class="row" style="margin:8px 0 6px">
     <button style="${friendReqGroup==='family'?'background:var(--pink);color:#fff':''};padding:7px;min-height:38px;font-size:15px" onclick="setFriendReqGroup('family')">❤️ Familj</button>
     <button style="${friendReqGroup==='friend'?'background:var(--acc);color:#fff':''};padding:7px;min-height:38px;font-size:15px" onclick="setFriendReqGroup('friend')">👯 Kompis</button>
    </div>
    <div style="display:flex;gap:8px">
     <input id="fr-inp" placeholder="Skriv profilkoden här" autocapitalize="none" autocorrect="off" style="margin:0">
     <button class="big" style="padding:10px 14px;min-width:110px" onclick="sendFriendRequest(document.getElementById('fr-inp').value)">➕ Lägg till</button>
    </div>
    ${friendMsg?`<p class="small" style="font-weight:600;color:var(--acc);margin:8px 0 0">${friendMsg}</p>`:''}
   </div>
   ${(outApprovals.length||pending.length)?`<div class="card" style="border:2px dashed var(--pink)">
    <h2>🔒 Väntar på din vuxen</h2>
    ${outApprovals.map(f=>`<div class="item"><span>Du vill lägga till <b>${safeEsc(f.name||f.code)}</b> (${f.group==='family'?'❤️ Familj':'👯 Kompis'})</span><span class="small">Fråga en vuxen</span></div>`).join('')}
    ${pending.map(f=>`<div class="item"><span><b>${safeEsc(f.name||f.code)}</b> vill bli ${f.group==='family'?'❤️ familj':'👯 vän'}!</span><span class="small">Fråga en vuxen</span></div>`).join('')}
   </div>`:''}
   ${outgoing.length?`<div class="card"><h2>📨 Skickade förfrågningar</h2>${outgoing.map(f=>`<div class="item"><span><b>${safeEsc(f.name||f.code)}</b> (${f.group==='family'?'❤️ Familj':'👯 Kompis'})</span><span class="small">Väntar på deras vuxen...</span></div>`).join('')}</div>`:''}
   ${familyList.length?`<div class="card"><h2>❤️ Familj (${familyList.length})</h2>${familyList.map(renderPersonCard).join('')}</div>`:''}
   <div class="card">
    <h2>👯 Kompisar (${compList.length})</h2>
    ${compList.length?compList.map(renderPersonCard).join(''):'<p class="small">Inga kompisar tillagda ännu. Skriv in en profilkod ovan!</p>'}
   </div>`;
  }
 };

 CUSTOM_VIEWS['leaderboard']={
  render(){
   const myCode=getActiveChildCode()||getCode();
   const friendCodes=new Set(((typeof S!=='undefined'&&Array.isArray(S.friends))?S.friends:[]).map(f=>f.code));
   friendCodes.add(myCode);

   let list=Object.values(lbEntries||{}).filter(x=>x&&x.code);
   if(lbScope==='friends')list=list.filter(x=>friendCodes.has(x.code));
   const sortKey=lbCat==='week'?'weekStars':lbCat==='games'?'gamesTotal':'stars';
   list.sort((a,b)=>(b[sortKey]||0)-(a[sortKey]||0));

   const rows=list.slice(0,20).map((e,idx)=>{
    const medal=idx===0?'🥇':idx===1?'🥈':idx===2?'🥉':`${idx+1}.`;
    const isMe=e.code===myCode;
    const val=lbCat==='week'?`+${e.weekStars||0} ⭐`:lbCat==='games'?`${e.gamesTotal||0} p`:`${e.stars||0} ⭐`;
    return`<div class="item" style="background:${isMe?'rgba(255,209,102,.32)':'var(--soft)'};padding:8px 10px;border-radius:16px;border:${isMe?'2px solid #f59e0b':'1px solid transparent'}">
     <div style="font-size:20px;font-weight:600;min-width:30px;text-align:center">${medal}</div>
     <div>${miniAvSvg(e.av,e.worn,44)}</div>
     <span style="flex:1"><b>${safeEsc(e.name||e.code)}</b>${isMe?' <span class="small">(Du)</span>':''}<div class="small">⭐ ${e.stars||0} totalt</div></span>
     <div style="font-weight:600;font-size:18px;color:var(--acc)">${val}</div>
    </div>`;
   }).join('');

   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card" style="text-align:center">
    <h2 style="margin:2px 0 8px">🏆 Topplistan</h2>
    <div class="row" style="margin-bottom:8px">
     <button style="${lbScope==='global'?'background:var(--acc);color:#fff':''};padding:8px;min-height:40px;font-size:15px" onclick="setLbScope('global')">🌍 Hela skolan</button>
     <button style="${lbScope==='friends'?'background:var(--acc);color:#fff':''};padding:8px;min-height:40px;font-size:15px" onclick="setLbScope('friends')">👯 Vänner &amp; Familj</button>
    </div>
    <div style="display:flex;gap:5px;margin-bottom:10px">
     <button style="flex:1;padding:6px 2px;min-height:38px;font-size:13px;font-weight:600;${lbCat==='stars'?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="setLbCat('stars')">⭐ Stjärnor</button>
     <button style="flex:1;padding:6px 2px;min-height:38px;font-size:13px;font-weight:600;${lbCat==='week'?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="setLbCat('week')">🗓️ Veckan</button>
     <button style="flex:1;padding:6px 2px;min-height:38px;font-size:13px;font-weight:600;${lbCat==='games'?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="setLbCat('games')">🎮 Spelpoäng</button>
    </div>
    ${rows||'<p class="small">Inga spelare i den här listan ännu. Spela och samla stjärnor så dyker ni upp!</p>'}
   </div>`;
  }
 };

 CUSTOM_VIEWS['sync']={
  render(){
   const code=getCode();
   const role=getRole();
   const statusBox=syncMsg
    ?`<div style="margin-top:10px;padding:10px;border-radius:12px;background:${syncStatus==='err'?'rgba(239,68,68,.18)':'rgba(46,196,182,.18)'};font-size:15px">${safeEsc(syncMsg)}</div>`
    :'';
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
    <div style="margin-top:12px">
     <button style="background:transparent;border:1px solid rgba(128,128,128,.35);font-size:13px;min-height:36px;padding:6px 12px" onclick="disconnectSync()">Koppla bort den här enheten</button>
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
setInterval(checkLocalChange,900);
if(document.readyState==='loading'){
 document.addEventListener('DOMContentLoaded',startObserver);
}else{
 startObserver();
}

if(getCode()){
 setTimeout(()=>listenProfile(getCode()),250);
}
})();