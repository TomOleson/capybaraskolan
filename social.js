(function(){
let unsubChat=null,unsubLb=null;
let chatRoomId='',chatMsgs=[],chatTitle='',chatTargetCode='';
let lbEntries={},lbScope='global',lbCat='stars',lbGame='all';
let friendMsg='',friendReqGroup='friend';

const C=()=>window.CSYNC||{};
const esc=s=>C().safeEsc?C().safeEsc(s):String(s||'');
const isBusy=()=>C().isBusyView?C().isBusyView():false;
const pNotify=msg=>{if(typeof window.setParentMsg==='function')window.setParentMsg(msg);else if(typeof render==='function')render();};

function extractGameFields(stObj){
 const s=stObj||{};
 const runFruit=s.runHiFruit||0;
 const runMath=s.runHiMath||0;
 return{
  catchHiFruit:s.catchHiFruit||0,
  catchHiMath:s.catchHiMath||0,
  snakeHi:s.snakeHi||0,
  pirateHi:s.pirateHi||0,
  runHiFruit:runFruit,
  runHiMath:runMath,
  runHi:Math.max(s.runHi||0,runFruit,runMath),
  mazeLvl:s.mazeLvl||1,
  findHi:s.findHi||0,
  balloonHi:s.balloonHi||0,
  bandHi:s.bandHi||0,
  hurdleHi:s.hurdleHi||0,
  hurdleHiMath:s.hurdleHiMath||0,
  bubblesHi:s.bubblesHi||0
 };
}

function needsLbRefresh(cur){
 return !cur||cur.snakeHi===undefined||cur.runHiFruit===undefined||cur.runHiMath===undefined
  ||cur.findHi===undefined||cur.balloonHi===undefined||cur.bandHi===undefined
  ||cur.hurdleHi===undefined||cur.hurdleHiMath===undefined||cur.bubblesHi===undefined;
}

function updateLeaderboardEntry(code,name,stObj){
 const store=C().initDb();if(!store||!code||!stObj||stObj.hideLeaderboard)return;
 const entry={
  code,
  name:name||code,
  role:'child',
  av:stObj.av||'capy',
  worn:stObj.worn||{},
  stars:stObj.stars||0,
  weekStars:C().calcWeekStars(stObj),
  gamesTotal:C().calcGamesTotal(stObj),
  ...extractGameFields(stObj),
  updatedAt:Date.now()
 };
 store.collection('profiles').doc('_leaderboard').set({updatedAt:Date.now(),entries:{[code]:entry}},{merge:true}).catch(()=>{});
}

window.updateParentLeaderboard=function(ps){
 const code=C().getCode(),store=C().initDb();
 if(!code||!store||C().getRole()!=='parent'||!ps)return;
 const entry={
  code,
  name:C().getDisplayName(),
  role:'parent',
  linkedChild:C().getActiveChildCode()||'',
  av:ps.av||'capy',
  worn:ps.worn||{},
  stars:ps.stars||0,
  weekStars:C().calcWeekStars(ps),
  gamesTotal:C().calcGamesTotal(ps),
  ...extractGameFields(ps),
  updatedAt:Date.now()
 };
 store.collection('profiles').doc('_leaderboard').set({updatedAt:Date.now(),entries:{[code]:entry}},{merge:true}).catch(()=>{});
};

function listenLeaderboard(){
 if(unsubLb)return;
 const store=C().initDb();if(!store)return;
 unsubLb=store.collection('profiles').doc('_leaderboard').onSnapshot(doc=>{
  const d=doc.exists?(doc.data()||{}):{};
  const merged=(d.entries&&typeof d.entries==='object')?Object.assign({},d.entries):{};
  for(const [k,v] of Object.entries(d)){
   if(k.startsWith('entries.')&&v&&v.code&&!merged[v.code])merged[v.code]=v;
  }
  lbEntries=merged;
  const cCode=C().getActiveChildCode(),stObj=C().getEffectiveChildState();
  if(cCode&&stObj&&!stObj.hideLeaderboard){
   const cur=lbEntries[cCode];
   if(needsLbRefresh(cur)){
    const docData=C().getChildDocData();
    const cName=C().getRole()==='child'?C().getDisplayName():((docData&&docData.name)||cCode);
    updateLeaderboardEntry(cCode,cName,stObj);
   }
  }
  if(C().getRole()==='parent'&&typeof window.getParentPlayerStats==='function'){
   const myPCode=C().getCode(),ps=window.getParentPlayerStats();
   if(myPCode&&ps&&needsLbRefresh(lbEntries[myPCode]))window.updateParentLeaderboard(ps);
  }
  if(typeof view!=='undefined'&&(view==='leaderboard'||view==='friends')&&typeof render==='function')render();
 },()=>{});
}

function listenChatRoom(roomId,title,targetCode){
 if(chatRoomId===roomId&&unsubChat){if(title)chatTitle=title;return;}
 if(unsubChat){unsubChat();unsubChat=null;}
 chatRoomId=roomId;chatTitle=title||'Familjechat';chatTargetCode=targetCode||'';chatMsgs=[];
 const store=C().initDb();if(!store||!roomId)return;
 unsubChat=store.collection('profiles').doc(roomId).onSnapshot(doc=>{
  if(!doc.exists){chatMsgs=[];if(!isBusy()&&typeof render==='function')render();return;}
  const list=Array.isArray(doc.data().messages)?doc.data().messages:[];
  const prevLen=chatMsgs.length;chatMsgs=list;
  const last=list[list.length-1],myCode=C().getCode(),seenId=localStorage.getItem(C().CHAT_SEEN_KEY)||'';
  if(last&&last.id!==seenId&&last.fromCode!==myCode){
   const isFamilyRoom=roomId===C().getActiveChildCode()+'_chat';
   if(typeof view!=='undefined'&&view==='chat')localStorage.setItem(C().CHAT_SEEN_KEY,last.id);
   else if(isFamilyRoom&&C().getRole()==='child'&&prevLen>0&&Date.now()-Number(last.at||0)<300000){
    localStorage.setItem(C().CHAT_SEEN_KEY,last.id);
    if(!isBusy()&&typeof window.handleRemoteCmd==='function')window.handleRemoteCmd({type:'cheer',text:`💬 ${last.fromName||'Vuxen'}: ${last.text}`});
   }
  }
  if(C().updateBadge)C().updateBadge();
  if(!isBusy()&&typeof render==='function')render();
 },()=>{});
}

async function sendChatMessage(rawText,overrideRoom){
 const txt=String(rawText||'').trim().slice(0,220),myCode=C().getCode(),store=C().initDb();
 const room=overrideRoom||chatRoomId||(C().getActiveChildCode()?C().getActiveChildCode()+'_chat':'');
 if(!txt||!myCode||!store||!room)return false;
 const msg={id:'m_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),fromCode:myCode,fromName:C().getDisplayName(),fromRole:C().getRole(),text:txt,at:Date.now()};
 localStorage.setItem(C().CHAT_SEEN_KEY,msg.id);
 const nextList=[...chatMsgs.slice(-29),msg];chatMsgs=nextList;
 if(typeof render==='function')render();
 try{await store.collection('profiles').doc(room).set({messages:nextList,updatedAt:Date.now()},{merge:true});return true;}catch(e){return false;}
}

window.sendChatFromInput=async function(){const inp=document.getElementById('chat-inp');if(!inp)return;const v=inp.value;inp.value='';await sendChatMessage(v);};
window.sendQuickChat=async function(txt){await sendChatMessage(txt);};
window.openFamilyChat=function(){
 const c=C().getActiveChildCode();if(!c){go('sync');return;}
 const docData=C().getChildDocData(),cName=(docData&&docData.name)||C().getDisplayName();
 listenChatRoom(c+'_chat',C().getRole()==='parent'?`💬 Chat med ${cName}`:'💬 Familjechat',c);
 if(chatMsgs.length)localStorage.setItem(C().CHAT_SEEN_KEY,chatMsgs[chatMsgs.length-1].id);
 go('chat');
};
window.openFriendChat=function(fCode,fName){
 const myCode=C().getCode(),fc=C().cleanCode(fCode);if(!myCode||!fc)return;
 listenChatRoom([myCode,fc].sort().join('__')+'_chat',`💬 Chat med ${fName||fc}`,fc);
 if(chatMsgs.length)localStorage.setItem(C().CHAT_SEEN_KEY,chatMsgs[chatMsgs.length-1].id);
 go('chat');
};

window.setLbScope=s=>{lbScope=s;if(typeof render==='function')render();};
window.setLbCat=c=>{lbCat=c;if(typeof render==='function')render();};
window.setLbGame=g=>{lbGame=g;if(typeof render==='function')render();};
window.setFriendReqGroup=g=>{friendReqGroup=g==='family'?'family':'friend';if(typeof render==='function')render();};

/* --- VÄNNER & FAMILJ (DUBBELT FÖRÄLDRAGODKÄNNANDE) --- */
window.sendFriendRequest=async function(rawCode,overrideGroup){
 const myCode=C().getCode(),fc=C().cleanCode(rawCode),grp=(overrideGroup||friendReqGroup)==='family'?'family':'friend',store=C().initDb();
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
  if(!snap.exists||snap.data().role==='parent'){friendMsg='Hittade ingen barnprofil med den koden.';render();return;}
  const fd=snap.data()||{};
  if(typeof S!=='undefined'){
   S.outgoingApprovals=S.outgoingApprovals||[];
   S.outgoingApprovals.push({code:fc,name:fd.name||fc,group:grp,at:Date.now()});
   if(typeof save==='function')save();
   await C().pushNow(myCode);
  }
  friendMsg=`🔒 Sparad! Be en vuxen godkänna att skicka (${grp==='family'?'❤️ familj':'👯 kompis'}) till ${esc(fd.name||fc)}.`;
 }catch(e){friendMsg='Kunde inte kolla koden just nu.';}
 render();
};

window.approveOutgoingFriendAdmin=async function(fCode){
 const childCode=C().getActiveChildCode(),fc=C().cleanCode(fCode),store=C().initDb(),stObj=C().getEffectiveChildState();
 if(!childCode||!fc||!store||!stObj)return;
 const item=(stObj.outgoingApprovals||[]).find(f=>f.code===fc),grp=(item&&item.group)==='family'?'family':'friend',fName=(item&&item.name)||fc;
 await window.queueParentAdminAction({type:'approve_outgoing_friend',friendCode:fc,friendName:fName,group:grp});
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(snap.exists){
   const fd=snap.data()||{},inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[],docData=C().getChildDocData();
   inbox.push({id:'req_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),type:'friend_req',fromCode:childCode,fromName:(docData&&docData.name)||C().getDisplayName(),group:grp,at:Date.now()});
   await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  }
 }catch(e){}
 pNotify(`✅ Godkände och skickade förfrågan till ${fName}!`);
};

window.rejectOutgoingFriendAdmin=async function(fCode){
 await window.queueParentAdminAction({type:'reject_outgoing_friend',friendCode:C().cleanCode(fCode)});
 pNotify('Tog bort förfrågan.');
};

window.pAdminDirectAddFriend=async function(){
 const fc=C().cleanCode((($('#pa_fc')||{}).value||'')),grp=(($('#pa_fg')||{}).value||'friend')==='family'?'family':'friend';
 const childCode=C().getActiveChildCode(),store=C().initDb();
 if(!childCode||!store)return;
 if(!fc||fc.length<4){pNotify('Skriv en giltig profilkod (minst 4 tecken).');return;}
 if(fc===childCode){pNotify('Det där är barnets egen kod.');return;}
 pNotify('Kopplar profil...');
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(!snap.exists||snap.data().role==='parent'){pNotify('Hittade ingen barnprofil med koden ”'+fc+'”.');return;}
  const fd=snap.data()||{},fName=fd.name||fc;
  await window.queueParentAdminAction({type:'direct_add_friend',friendCode:fc,friendName:fName,group:grp});
  const inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[],docData=C().getChildDocData();
  inbox.push({id:'req_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),type:'friend_req',fromCode:childCode,fromName:(docData&&docData.name)||C().getDisplayName(),group:grp,at:Date.now()});
  await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  if(typeof burst==='function')burst();
  pNotify(`✅ Lade till ${fName} (${grp==='family'?'❤️ Familj':'👯 Kompis'}) och skickade koppling till deras profil!`);
 }catch(e){pNotify('Kunde inte lägga till just nu.');}
};

window.sendFriendCheer=async function(fCode,fName,txt){
 const myCode=C().getCode(),fc=C().cleanCode(fCode),store=C().initDb();if(!myCode||!fc||!store)return;
 try{
  const snap=await store.collection('profiles').doc(fc).get();if(!snap.exists)return;
  const fd=snap.data()||{},inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[];
  inbox.push({id:'chr_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),type:'cheer',fromCode:myCode,fromName:C().getDisplayName(),text:txt,at:Date.now()});
  await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  friendMsg=`💌 Skickade ”${txt}” till ${fName||fc}!`;if(typeof beep==='function')beep(1);
 }catch(e){friendMsg='Kunde inte skicka hejarop.';}
 render();
};

window.approveFriendAdmin=async function(fCode,fName,group){
 const childCode=C().getActiveChildCode(),fc=C().cleanCode(fCode),grp=group==='family'?'family':'friend',store=C().initDb();
 if(!childCode||!fc||!store)return;
 await window.queueParentAdminAction({type:'approve_friend',friendCode:fc,friendName:fName||fc,group:grp});
 try{
  const snap=await store.collection('profiles').doc(fc).get();
  if(snap.exists){
   const fd=snap.data()||{},inbox=Array.isArray(fd.inboxRequests)?fd.inboxRequests.slice(-19):[],docData=C().getChildDocData();
   inbox.push({id:'acc_'+Date.now()+'_'+Math.random().toString(36).slice(2,5),type:'friend_acc',fromCode:childCode,fromName:(docData&&docData.name)||C().getDisplayName(),group:grp,at:Date.now()});
   await store.collection('profiles').doc(fc).set({inboxRequests:inbox},{merge:true});
  }
 }catch(e){}
 if(typeof burst==='function')burst();
 pNotify(`✅ Godkände ${fName||fc} som ${grp==='family'?'familj':'vän'}!`);
};

window.rejectFriendAdmin=async function(fCode){await window.queueParentAdminAction({type:'reject_friend',friendCode:C().cleanCode(fCode)});pNotify('Tog bort vänförfrågan.');};
window.toggleFriendGroupAdmin=async function(fCode){await window.queueParentAdminAction({type:'toggle_friend_group',friendCode:C().cleanCode(fCode)});pNotify('Uppdaterade etiketten (Familj / Kompis).');};
window.removeFriendAdmin=async function(fCode){await window.queueParentAdminAction({type:'remove_friend',friendCode:C().cleanCode(fCode)});pNotify('Tog bort från listan.');};
window.toggleLeaderboardOpt=async function(hide){await window.queueParentAdminAction({type:'toggle_lb',hide:!!hide});pNotify(hide?'🙈 Dold från globala topplistan.':'🌍 Synlig i globala topplistan!');};

/* --- KOPPLA HOOKS TILL SYNC.JS --- */
window.CSYNC_HOOKS=window.CSYNC_HOOKS||{};
window.CSYNC_HOOKS.onListenStart=function(code){
 listenLeaderboard();
 if(C().getRole()==='child')listenChatRoom(code+'_chat','💬 Familjechat',code);
 else if(typeof window.getParentPlayerStats==='function')window.updateParentLeaderboard(window.getParentPlayerStats());
};
window.CSYNC_HOOKS.onChildForParent=function(childCode,docData){
 const nm=(docData&&docData.name)||childCode;
 listenChatRoom(childCode+'_chat',`💬 Chat med ${nm}`,childCode);
 const eff=C().getEffectiveChildState();
 if(eff&&!eff.hideLeaderboard&&needsLbRefresh(lbEntries[childCode]))updateLeaderboardEntry(childCode,nm,eff);
};
window.CSYNC_HOOKS.onChildSnapshot=function(code){
 if(typeof S!=='undefined'&&!S.hideLeaderboard&&needsLbRefresh(lbEntries[code]))updateLeaderboardEntry(code,C().getDisplayName(),S);
};
window.CSYNC_HOOKS.onChildPush=updateLeaderboardEntry;
window.CSYNC_HOOKS.onSendCheer=(target,text)=>sendChatMessage(text,target+'_chat');
window.CSYNC_HOOKS.hasUnreadChat=function(){
 const last=chatMsgs[chatMsgs.length-1],code=C().getCode(),seenId=localStorage.getItem(C().CHAT_SEEN_KEY)||'';
 return !!(last&&last.fromCode!==code&&last.id!==seenId);
};
const _oldDisc=window.CSYNC_HOOKS.onDisconnect;
window.CSYNC_HOOKS.onDisconnect=function(){if(unsubChat){unsubChat();unsubChat=null;}chatMsgs=[];if(_oldDisc)_oldDisc();};

/* --- VYER: CHAT, VÄNNER & TOPPLISTA --- */
if(typeof CUSTOM_VIEWS!=='undefined'){
 CUSTOM_VIEWS['chat']={
  render(){
   const myCode=C().getCode();
   if(!myCode)return`<div class="nav"><button onclick="home()">← Tillbaka</button></div><div class="card" style="text-align:center"><h2>💬 Chat</h2><p class="small">Koppla en molnprofil på startsidan först för att kunna chatta.</p><button class="big" onclick="go('sync')">☁️ Koppla molnsynk</button></div>`;
   if(chatMsgs.length)localStorage.setItem(C().CHAT_SEEN_KEY,chatMsgs[chatMsgs.length-1].id);
   const quickChips=C().getRole()==='parent'?['Heja dig! 🌟','Kram! ❤️','Så stolt över dig! 🎉','Hur går det med läxan? 📚']:['Tack! 💖','Kram! 🤗','Kolla mina stjärnor! ⭐','Jag är klar! 🎉','Heja dig! 🌟'];
   const bubbles=chatMsgs.length?chatMsgs.map(m=>{
    const mine=m.fromCode===myCode,tm=m.at?new Date(m.at).toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'}):'';
    return`<div style="display:flex;flex-direction:column;align-items:${mine?'flex-end':'flex-start'};margin:8px 0">
     <div style="font-size:12px;opacity:.75;margin:0 6px 2px">${esc(mine?'Du':(m.fromName||m.fromCode))} ${tm}</div>
     <div style="max-width:82%;padding:10px 14px;border-radius:18px;font-size:18px;line-height:1.35;background:${mine?'var(--acc)':'var(--soft)'};color:${mine?'#fff':'var(--ink)'};box-shadow:0 2px 6px rgba(0,0,0,.08)">
      ${esc(m.text)}${!mine&&typeof say==='function'?`<button style="margin-left:8px;padding:2px 8px;min-height:28px;font-size:13px;border-radius:10px;background:var(--card)" onclick="say('${esc(m.text).replace(/'/g,"\\'")}')">🔊</button>`:''}
     </div></div>`;
   }).join(''):'<p class="small" style="text-align:center;padding:18px 0">Inga meddelanden ännu – skicka första hälsningen nedan! 💌</p>';

   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card">
    <h2 style="text-align:center;margin:2px 0 8px">${esc(chatTitle||'💬 Chat')}</h2>
    <div id="chat-scroll" style="max-height:300px;overflow-y:auto;padding:4px 2px">${bubbles}</div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 6px">${quickChips.map(t=>`<button style="background:var(--sun);color:#4a3600;font-size:14px;font-weight:600;padding:6px 10px;min-height:36px;border-radius:999px" onclick="sendQuickChat('${esc(t)}')">${esc(t)}</button>`).join('')}</div>
    <div style="display:flex;gap:8px;margin-top:6px"><input id="chat-inp" placeholder="Skriv ett meddelande..." maxlength="200" onkeydown="if(event.key==='Enter')sendChatFromInput()" style="margin:0"><button class="big" style="padding:10px 16px;min-width:84px" onclick="sendChatFromInput()">Skicka</button></div>
   </div>`;
  },
  init(){const box=document.getElementById('chat-scroll');if(box)box.scrollTop=box.scrollHeight;}
 };

 CUSTOM_VIEWS['friends']={
  render(){
   const myCode=C().getCode();
   if(!myCode)return`<div class="nav"><button onclick="home()">← Tillbaka</button></div><div class="card" style="text-align:center"><h2>👯 Vänner &amp; Familj</h2><p class="small">Koppla din molnprofil först för att lägga till vänner.</p><button class="big" onclick="go('sync')">☁️ Koppla molnsynk</button></div>`;
   const friends=(typeof S!=='undefined'&&Array.isArray(S.friends))?S.friends:[];
   const outApprovals=(typeof S!=='undefined'&&Array.isArray(S.outgoingApprovals))?S.outgoingApprovals:[];
   const pending=(typeof S!=='undefined'&&Array.isArray(S.pendingFriends))?S.pendingFriends:[];
   const outgoing=(typeof S!=='undefined'&&Array.isArray(S.outgoingFriends))?S.outgoingFriends:[];
   const familyList=friends.filter(f=>f.group==='family'),compList=friends.filter(f=>f.group!=='family');

   const renderPerson=f=>{
    const info=lbEntries[f.code]||{},fLabel=esc(info.name||f.name||f.code).replace(/'/g,''),isFam=f.group==='family';
    const cheers=isFam?['Ses snart! ❤️','Ska vi köra en utmaning? 🏆','Heja dig! 🌟']:['Heja dig! 🌟','Snygg outfit! 👗','Grymt jobbat! 🔥'];
    return`<div style="background:var(--soft);border-radius:18px;padding:10px;margin:8px 0;border:${isFam?'2px solid var(--pink)':'1px solid transparent'}">
     <div style="display:flex;align-items:center;gap:10px">
      <div>${C().miniAvSvg(info.av,info.worn,52)}</div>
      <div style="flex:1"><b>${esc(info.name||f.name||f.code)}</b> <span style="font-size:12px;background:var(--card);padding:2px 8px;border-radius:999px">${isFam?'❤️ Familj':'👯 Kompis'}</span><div class="small">⭐ ${info.stars||0} &nbsp; 🗓️ Veckan: +${info.weekStars||0} ⭐</div></div>
      <button class="big" style="padding:8px 12px;min-height:42px;font-size:16px" onclick="openFriendChat('${esc(f.code)}','${fLabel}')">💬 Chatta</button>
     </div>
     <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${cheers.map(ch=>`<button style="background:var(--card);font-size:13px;padding:5px 9px;min-height:32px;border-radius:999px" onclick="sendFriendCheer('${esc(f.code)}','${fLabel}','${ch}')">${ch}</button>`).join('')}</div>
    </div>`;
   };

   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card" style="text-align:center">
    <h2 style="margin:2px 0">👯 Vänner &amp; Familj</h2>
    <p class="small">Din profilkod är <b>${esc(myCode)}</b>. Välj familj eller kompis och skicka en förfrågan (en vuxen måste godkänna)!</p>
    <div class="row" style="margin:8px 0 6px">
     <button style="${friendReqGroup==='family'?'background:var(--pink);color:#fff':''};padding:7px;min-height:38px;font-size:15px" onclick="setFriendReqGroup('family')">❤️ Familj</button>
     <button style="${friendReqGroup==='friend'?'background:var(--acc);color:#fff':''};padding:7px;min-height:38px;font-size:15px" onclick="setFriendReqGroup('friend')">👯 Kompis</button>
    </div>
    <div style="display:flex;gap:8px"><input id="fr-inp" placeholder="Skriv profilkoden här" autocapitalize="none" autocorrect="off" style="margin:0"><button class="big" style="padding:10px 14px;min-width:110px" onclick="sendFriendRequest(document.getElementById('fr-inp').value)">➕ Lägg till</button></div>
    ${friendMsg?`<p class="small" style="font-weight:600;color:var(--acc);margin:8px 0 0">${friendMsg}</p>`:''}
   </div>
   ${(outApprovals.length||pending.length)?`<div class="card" style="border:2px dashed var(--pink)"><h2>🔒 Väntar på din vuxen</h2>
    ${outApprovals.map(f=>`<div class="item"><span>Du vill lägga till <b>${esc(f.name||f.code)}</b> (${f.group==='family'?'❤️ Familj':'👯 Kompis'})</span><span class="small">Fråga en vuxen</span></div>`).join('')}
    ${pending.map(f=>`<div class="item"><span><b>${esc(f.name||f.code)}</b> vill bli ${f.group==='family'?'❤️ familj':'👯 vän'}!</span><span class="small">Fråga en vuxen</span></div>`).join('')}
   </div>`:''}
   ${outgoing.length?`<div class="card"><h2>📨 Skickade förfrågningar</h2>${outgoing.map(f=>`<div class="item"><span><b>${esc(f.name||f.code)}</b> (${f.group==='family'?'❤️ Familj':'👯 Kompis'})</span><span class="small">Väntar på deras vuxen...</span></div>`).join('')}</div>`:''}
   ${familyList.length?`<div class="card"><h2>❤️ Familj (${familyList.length})</h2>${familyList.map(renderPerson).join('')}</div>`:''}
   <div class="card"><h2>👯 Kompisar (${compList.length})</h2>${compList.length?compList.map(renderPerson).join(''):'<p class="small">Inga kompisar tillagda ännu. Skriv in en profilkod ovan!</p>'}</div>`;
  }
 };

 CUSTOM_VIEWS['leaderboard']={
  render(){
   const selfCode=C().getCode();
   const childCode=C().getActiveChildCode()||selfCode;
   const effChild=C().getEffectiveChildState();
   const childFriends=(effChild&&Array.isArray(effChild.friends))?effChild.friends:[];
   const friendCodes=new Set(childFriends.map(f=>f.code));
   friendCodes.add(childCode);
   if(selfCode)friendCodes.add(selfCode);

   const mergedMap=Object.assign({},lbEntries||{});
   if(childCode&&effChild&&!effChild.hideLeaderboard){
    const docData=C().getChildDocData();
    const cName=C().getRole()==='child'?C().getDisplayName():((docData&&docData.name)||childCode);
    mergedMap[childCode]=Object.assign({
     code:childCode,name:cName,role:'child',av:effChild.av||'capy',worn:effChild.worn||{}
    },mergedMap[childCode]||{},extractGameFields(effChild),{
     stars:effChild.stars||0,
     weekStars:C().calcWeekStars(effChild),
     gamesTotal:C().calcGamesTotal(effChild)
    });
   }
   if(C().getRole()==='parent'&&selfCode&&typeof window.getParentPlayerStats==='function'){
    const ps=window.getParentPlayerStats();
    mergedMap[selfCode]=Object.assign({
     code:selfCode,name:C().getDisplayName(),role:'parent',linkedChild:childCode,
     av:ps.av||'capy',worn:ps.worn||{}
    },mergedMap[selfCode]||{},extractGameFields(ps),{
     stars:ps.stars||0,
     weekStars:C().calcWeekStars(ps),
     gamesTotal:C().calcGamesTotal(ps)
    });
   }

   let list=Object.values(mergedMap).filter(x=>x&&x.code);
   list.forEach(e=>{
    if(e.role==='parent'&&e.linkedChild===childCode)friendCodes.add(e.code);
   });
   if(lbScope==='friends')list=list.filter(x=>friendCodes.has(x.code));

   const gameOpts=[
    ['all','🎮 Totalt'],
    ['catchHiFruit','🍊 Fruktregn'],
    ['catchHiMath','🔢 Räknefångst'],
    ['snakeHi','🐍 Capy-Snake'],
    ['pirateHi','🏴‍☠️ Piratjakten'],
    ['runHiFruit','🪽 Flappy Klassisk'],
    ['runHiMath','🪽 Flappy Matte'],
    ['mazeLvl','🐹 Hamsterlabyrint'],
    ['findHi','🔍 Var är saken?'],
    ['balloonHi','🎈 Ballongsmäll'],
    ['bandHi','🎵 Capys Band'],
    ['hurdleHi','🐎 Blomman Klassisk'],
    ['hurdleHiMath','🐎 Blomman Matte'],
    ['bubblesHi','🫧 Tiokompis-bubblor']
   ];

   const getVal=e=>{
    if(lbCat==='stars')return e.stars||0;
    if(lbCat==='week')return e.weekStars||0;
    if(lbGame==='all')return e.gamesTotal||0;
    return e[lbGame]||0;
   };
   const formatVal=e=>{
    if(lbCat==='stars')return`${e.stars||0} ⭐`;
    if(lbCat==='week')return`+${e.weekStars||0} ⭐`;
    if(lbGame==='mazeLvl')return`Nivå ${e.mazeLvl||1}`;
    if(lbGame==='findHi')return`${e.findHi||0} rum`;
    if(lbGame==='bandHi')return`${e.bandHi||0} i rad`;
    return`${getVal(e)} p`;
   };

   if(lbCat==='games'&&lbGame!=='all'&&lbScope==='global'){
    list=list.filter(e=>lbGame==='mazeLvl'?(e.mazeLvl||1)>1:getVal(e)>0);
   }
   list.sort((a,b)=>getVal(b)-getVal(a));

   const rows=list.slice(0,20).map((e,idx)=>{
    const medal=idx===0?'🥇':idx===1?'🥈':idx===2?'🥉':`${idx+1}.`,isMe=e.code===selfCode;
    const roleBadge=e.role==='parent'?' <span style="font-size:11px;background:var(--card);padding:2px 6px;border-radius:999px">👨‍👩‍👧 Förälder</span>':'';
    return`<div class="item" style="background:${isMe?'rgba(255,209,102,.32)':'var(--soft)'};padding:8px 10px;border-radius:16px;border:${isMe?'2px solid #f59e0b':'1px solid transparent'}">
     <div style="font-size:20px;font-weight:600;min-width:30px;text-align:center">${medal}</div>
     <div>${C().miniAvSvg(e.av,e.worn,44)}</div>
     <span style="flex:1"><b>${esc(e.name||e.code)}</b>${isMe?' <span class="small">(Du)</span>':''}${roleBadge}<div class="small">⭐ ${e.stars||0} totalt</div></span>
     <div style="font-weight:600;font-size:18px;color:var(--acc)">${formatVal(e)}</div>
    </div>`;
   }).join('');

   return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
   <div class="card" style="text-align:center">
    <h2 style="margin:2px 0 8px">🏆 Topplistan</h2>
    <div class="row" style="margin-bottom:8px">
     <button style="${lbScope==='global'?'background:var(--acc);color:#fff':''};padding:8px;min-height:40px;font-size:15px" onclick="setLbScope('global')">🌍 Hela skolan</button>
     <button style="${lbScope==='friends'?'background:var(--acc);color:#fff':''};padding:8px;min-height:40px;font-size:15px" onclick="setLbScope('friends')">👯 Vänner &amp; Familj</button>
    </div>
    <div style="display:flex;gap:5px;margin-bottom:8px">
     <button style="flex:1;padding:6px 2px;min-height:38px;font-size:13px;font-weight:600;${lbCat==='stars'?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="setLbCat('stars')">⭐ Stjärnor</button>
     <button style="flex:1;padding:6px 2px;min-height:38px;font-size:13px;font-weight:600;${lbCat==='week'?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="setLbCat('week')">🗓️ Veckan</button>
     <button style="flex:1;padding:6px 2px;min-height:38px;font-size:13px;font-weight:600;${lbCat==='games'?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="setLbCat('games')">🎮 Spel</button>
    </div>
    ${lbCat==='games'?`<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:10px;padding:6px;background:var(--soft);border-radius:14px">
     ${gameOpts.map(([gk,gl])=>`<button style="padding:5px 9px;min-height:32px;font-size:13px;font-weight:600;border-radius:999px;${lbGame===gk?'background:var(--acc);color:#fff':'background:var(--card)'}" onclick="setLbGame('${gk}')">${gl}</button>`).join('')}
    </div>`:''}
    ${rows||'<p class="small">Inga rekord i det här spelet ännu – bli först!</p>'}
   </div>`;
  }
 };
}

/* --- FIRANDE AVATAR MED POKAL VID AVSLUTAT MINISPEL --- */
let lastCelebSig='',celebCooldown=0;
const GAME_VIEWS=new Set(['catch','snake','pirate','run','maze','balloon','bubbles']);

function trophySvg(isRecord){
 return`<svg viewBox="0 0 120 130" width="94" height="102" style="display:block;overflow:visible">
  <defs>
   <linearGradient id="trGold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#fff3b0"/>
    <stop offset="45%" stop-color="#ffd166"/>
    <stop offset="100%" stop-color="#d97706"/>
   </linearGradient>
  </defs>
  <ellipse cx="60" cy="120" rx="34" ry="6" fill="rgba(0,0,0,.22)"/>
  <path d="M34 34 C14 34 14 62 36 64" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
  <path d="M86 34 C106 34 106 62 84 64" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
  <path d="M32 24 H88 L81 66 C79 80 69 86 60 86 C51 86 41 80 39 66 Z" fill="url(#trGold)" stroke="#b45309" stroke-width="2.5"/>
  <rect x="53" y="85" width="14" height="16" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <rect x="38" y="100" width="44" height="10" rx="4" fill="#78350f"/>
  <rect x="33" y="109" width="54" height="9" rx="4" fill="#451a03"/>
  <polygon points="60,38 64,48 75,48 66,54 69,64 60,58 51,64 54,54 45,48 56,48" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  ${isRecord?`<circle class="dot-pulse" cx="22" cy="20" r="4" fill="#ffd166"/><circle class="dot-pulse" style="animation-delay:.35s" cx="98" cy="22" r="4" fill="#ff85ad"/><polygon class="dot-pulse" style="animation-delay:.18s" points="60,4 62,10 68,10 63,14 65,20 60,16 55,20 57,14 52,10 58,10" fill="#ffd166"/>`:''}
 </svg>`;
}

function clearGameCelebration(){
 const old=document.getElementById('game-celeb-overlay');
 if(old)old.remove();
}

function syncGameCelebration(){
 const v=typeof view!=='undefined'?view:'';
 if(!GAME_VIEWS.has(v)||Date.now()<celebCooldown){
  if(lastCelebSig){clearGameCelebration();lastCelebSig='';}
  return;
 }
 const card=document.querySelector('#app .card');
 if(!card)return;
 const btns=card.querySelectorAll('button');
 let replayBtn=null;
 for(let i=0;i<btns.length;i++){
  const b=btns[i];
  if(b.offsetParent!==null&&!b.disabled&&/spela igen|kör igen|nästa nivå/i.test(b.textContent||'')){
   replayBtn=b;break;
  }
 }
 if(!replayBtn){
  if(lastCelebSig){clearGameCelebration();lastCelebSig='';}
  return;
 }
 const cv=card.querySelector('canvas');
 if(!cv||cv.offsetWidth<80||cv.offsetHeight<80)return;
 const cardTxt=card.textContent||'';
 const isRecord=/nytt rekord/i.test(cardTxt);
 const sig=v+'|'+replayBtn.textContent.trim()+'|'+(isRecord?'rec':'end');
 if(sig===lastCelebSig&&document.getElementById('game-celeb-overlay'))return;

 const parent=cv.parentElement;
 if(!parent)return;
 if(!parent.style.position)parent.style.position='relative';

 let ov=document.getElementById('game-celeb-overlay');
 if(!ov){
  ov=document.createElement('div');
  ov.id='game-celeb-overlay';
  parent.appendChild(ov);
 }
 lastCelebSig=sig;
 ov.style.cssText=`position:absolute;left:${cv.offsetLeft}px;top:${cv.offsetTop}px;width:${cv.offsetWidth}px;height:${cv.offsetHeight}px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;pointer-events:none;z-index:5;background:radial-gradient(circle at 50% 44%,rgba(57,163,150,.34) 0%,rgba(20,48,44,.92) 86%);animation:giftPopIn .45s ease-out both`;
 const avHtml=typeof avStage==='function'?avStage(150,'ok'):C().miniAvSvg(typeof S!=='undefined'?S.av:'capy',typeof S!=='undefined'?S.worn:{},135);
 ov.innerHTML=`
  ${isRecord?`<div style="background:linear-gradient(180deg,#ffe08a 0%,var(--sun) 100%);color:#4a3600;font-size:14px;font-weight:600;padding:4px 14px;border-radius:999px;box-shadow:0 3px 0 #c98a00">👑 NYTT REKORD!</div>`:''}
  <div style="display:flex;align-items:center;justify-content:center;gap:4px;max-width:96%">
   <div class="av-jump">${avHtml}</div>
   <div class="gift-wiggle">${trophySvg(isRecord)}</div>
  </div>
  <div style="font-size:18px;font-weight:600;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.35)">${isRecord?'🎉 Vilken stjärna!':'🌟 Grymt spelat!'}</div>
 `;
 if(typeof window.syncParentPlayNow==='function')window.syncParentPlayNow();
 if(isRecord&&typeof burst==='function')burst();
}

document.addEventListener('click',e=>{
 const btn=e.target&&e.target.closest&&e.target.closest('#app .card button');
 if(!btn)return;
 if(/spela igen|kör igen|nästa nivå|fruktregn|räknefångst|starta/i.test(btn.textContent||'')){
  celebCooldown=Date.now()+700;
  lastCelebSig='';
  clearGameCelebration();
 }
},true);

setInterval(syncGameCelebration,500);
})();