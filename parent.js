(function(){
let pAdminTab='home',pMsg='',parentPlayActive=false,savedSandboxBackup='';
const PARENT_STATS_KEY='capy_parent_stats';
const C=()=>window.CSYNC||{};
const esc=s=>C().safeEsc?C().safeEsc(s):String(s||'');

const tufsIco=s=>'<svg viewBox="0 0 32 32" width="'+s+'" height="'+s+'" style="flex:0 0 auto;display:block" aria-hidden="true">'
 +'<circle cx="8" cy="10" r="5.5" fill="#fff8ee" stroke="#b8491e" stroke-width="1.3"/><circle cx="8.5" cy="10.5" r="3.6" fill="#ec6f39"/>'
 +'<circle cx="24" cy="10" r="5.5" fill="#fff8ee" stroke="#b8491e" stroke-width="1.3"/><circle cx="23.5" cy="10.5" r="3.6" fill="#ec6f39"/>'
 +'<ellipse cx="16" cy="18" rx="11.5" ry="9.5" fill="#ec6f39" stroke="#b8491e" stroke-width="1.3"/>'
 +'<ellipse cx="11.5" cy="21" rx="4.5" ry="3.2" fill="#fff8ee"/><ellipse cx="20.5" cy="21" rx="4.5" ry="3.2" fill="#fff8ee"/><ellipse cx="16" cy="21.5" rx="5.2" ry="3.6" fill="#fff8ee"/>'
 +'<ellipse cx="11.5" cy="14" rx="2.2" ry="1.2" transform="rotate(-14 11.5 14)" fill="#fff8ee"/><ellipse cx="20.5" cy="14" rx="2.2" ry="1.2" transform="rotate(14 20.5 14)" fill="#fff8ee"/>'
 +'<circle cx="11.5" cy="17.5" r="2.1" fill="#28140b"/><circle cx="12.2" cy="16.8" r=".8" fill="#fff"/>'
 +'<circle cx="20.5" cy="17.5" r="2.1" fill="#28140b"/><circle cx="21.2" cy="16.8" r=".8" fill="#fff"/>'
 +'<ellipse cx="16" cy="19.5" rx="1.6" ry="1.1" fill="#28140b"/></svg>';

function miniParentAv(av,worn,size){
 if(av==='tufs'&&typeof avSvg==='function'&&typeof S!=='undefined'){
  const oAv=S.av,oW=S.worn;
  try{
   S.av='tufs';
   S.worn=(worn&&typeof worn==='object')?worn:{};
   return avSvg(size,'');
  }catch(e){}
  finally{S.av=oAv;S.worn=oW;}
 }
 return C().miniAvSvg?C().miniAvSvg(av,worn,size):'';
}

function applyCustomNames(){
 if(typeof ITEMS!=='undefined'&&Array.isArray(ITEMS)){
  ITEMS.forEach(it=>{
   if(it&&it.slot==='pet'&&/hamster/i.test(it.n||''))it.n='Sally & Betty';
  });
 }
 const appEl=document.getElementById('app');
 if(appEl){
  appEl.querySelectorAll('button, b').forEach(el=>{
   if(el.textContent.includes('🐴 Häst'))el.innerHTML=el.innerHTML.replace('🐴 Häst','🐴 Blomman');
   if(el.textContent.includes('Två hamstrar'))el.innerHTML=el.innerHTML.replace('Två hamstrar','Sally & Betty');
   if(el.tagName==='BUTTON'&&el.textContent.includes('🐴 Blomman')){
    const row=el.parentElement;
    if(row&&!row.classList.contains('grid')&&!row.classList.contains('tf-av-grid')&&!row.classList.contains('p-av-grid')){
     row.querySelectorAll('button').forEach(btn=>{
      const txt=(btn.textContent||'').trim();
      if(/Capy|Paquito|Blomman|Tufs/.test(txt)){
       btn.style.flex='1 1 0';
       btn.style.minWidth='0';
       btn.style.paddingLeft='4px';
       btn.style.paddingRight='4px';
       btn.style.fontSize='14px';
       btn.style.whiteSpace='nowrap';
      }else if(!/[a-zåäö]/i.test(txt)){
       btn.style.flex='0 0 54px';
       btn.style.minWidth='54px';
       btn.style.paddingLeft='4px';
       btn.style.paddingRight='4px';
      }
     });
    }
   }
  });
 }
}
applyCustomNames();
setInterval(applyCustomNames,600);

function defaultParentStats(){
 return{
  stars:0,catchHiFruit:0,catchHiMath:0,snakeHi:0,pirateHi:0,
  runHi:0,runHiFruit:0,runHiMath:0,mazeLvl:1,
  findHi:0,balloonHi:0,bandHi:0,hurdleHi:0,hurdleHiMath:0,bubblesHi:0,
  av:'capy',worn:{},scene:'winter',mute:false,stats:{days:{}}
 };
}

function getParentStats(){
 try{
  const raw=JSON.parse(localStorage.getItem(PARENT_STATS_KEY)||'null');
  if(raw&&typeof raw==='object')return Object.assign(defaultParentStats(),raw);
 }catch(e){}
 return defaultParentStats();
}

function saveParentStats(ps){
 try{localStorage.setItem(PARENT_STATS_KEY,JSON.stringify(ps));}catch(e){}
 const code=C().getCode(),store=C().initDb();
 if(code&&store&&C().getRole()==='parent'){
  store.collection('profiles').doc(code).set({playerStats:ps,updatedAt:Date.now()},{merge:true}).catch(()=>{});
 }
 if(typeof window.updateParentLeaderboard==='function')window.updateParentLeaderboard(ps);
}

window.toggleParentMute=function(stayInGame){
 const ps=getParentStats();
 ps.mute=!ps.mute;
 saveParentStats(ps);
 if(typeof S!=='undefined')S.mute=!!ps.mute;
 if(!ps.mute){
  try{if(typeof getAC==='function')getAC();}catch(e){}
  if(typeof fanfare==='function')fanfare(0);
 }
 const btn=document.getElementById('parent-mute-btn');
 if(btn)btn.textContent=ps.mute?'🔇':'🔊';
 if(stayInGame)return;
 if(typeof render==='function')render();
};

function renderParentStage(ps,size=260){
 if(typeof avStage==='function'&&typeof S!=='undefined'){
  const oAv=S.av,oWorn=S.worn,oSc=S.scene;
  try{
   S.av=ps.av||'capy';
   S.worn=(ps.worn&&typeof ps.worn==='object')?ps.worn:{};
   S.scene=ps.scene||'winter';
   return avStage(size,'',1);
  }catch(e){}
  finally{S.av=oAv;S.worn=oWorn;S.scene=oSc;}
 }
 return miniParentAv(ps.av,ps.worn,Math.round(size*0.5));
}

window.setParentAvatar=function(av){
 const ps=getParentStats();
 ps.av=av;
 saveParentStats(ps);
 if(typeof setAvAnim==='function')setAvAnim('jump',700);
 if(typeof render==='function')render();
};

window.setParentScene=function(sc){
 const ps=getParentStats();
 ps.scene=sc;
 saveParentStats(ps);
 if(typeof render==='function')render();
};

window.toggleParentWear=function(id){
 const items=typeof ITEMS!=='undefined'?ITEMS:[];
 const it=items.find(x=>x.id===id);
 if(!it)return;
 const ps=getParentStats();
 ps.worn=(ps.worn&&typeof ps.worn==='object')?ps.worn:{};
 if(it.slot==='hand'&&ps.worn.acc===id)ps.worn.acc=null;
 ps.worn[it.slot]=ps.worn[it.slot]===id?null:id;
 saveParentStats(ps);
 if(ps.worn[it.slot]&&typeof setAvAnim==='function')setAvAnim('pet',600);
 if(typeof render==='function')render();
};

window.clearParentWorn=function(){
 const ps=getParentStats();
 ps.worn={};
 saveParentStats(ps);
 if(typeof render==='function')render();
};

window.randomParentOutfit=function(){
 const items=typeof ITEMS!=='undefined'?ITEMS:[];
 const ps=getParentStats();
 const worn={};
 ['hat','skirt','shoes','hand','acc','pet'].forEach(sl=>{
  const pool=items.filter(x=>x.slot===sl);
  if(pool.length&&Math.random()>0.2)worn[sl]=pool[Math.floor(Math.random()*pool.length)].id;
 });
 ps.worn=worn;
 saveParentStats(ps);
 if(typeof setAvAnim==='function')setAvAnim('jump',700);
 if(typeof render==='function')render();
};

window.resetParentStats=function(){
 const cur=getParentStats();
 const fresh=defaultParentStats();
 fresh.av=cur.av||'capy';
 fresh.worn=cur.worn||{};
 fresh.scene=cur.scene||'winter';
 fresh.mute=!!cur.mute;
 saveParentStats(fresh);
 pMsg='🔄 Dina tävlingspoäng är nollställda – redo för ny match!';
 if(typeof render==='function')render();
};

function syncPlayFromS(forceStats){
 if(!parentPlayActive||typeof S==='undefined')return;
 const ps=getParentStats();
 let changed=false;
 const starDiff=Number(S.stars||0)-Number(ps.stars||0);
 if(starDiff!==0){ps.stars=Number(S.stars||0);changed=true;}
 ['catchHiFruit','catchHiMath','snakeHi','pirateHi','runHi','runHiFruit','runHiMath','findHi','balloonHi','bandHi','hurdleHi','hurdleHiMath','bubblesHi'].forEach(k=>{
  if((S[k]||0)>(ps[k]||0)){ps[k]=S[k];changed=true;}
 });
 const bestRun=Math.max(ps.runHi||0,ps.runHiFruit||0,ps.runHiMath||0);
 if(bestRun>(ps.runHi||0)){ps.runHi=bestRun;changed=true;}
 if((S.mazeLvl||1)>(ps.mazeLvl||1)){ps.mazeLvl=S.mazeLvl;changed=true;}
 if(changed||forceStats){
  const dKey=C().curDate();
  const prevDayStars=(ps.stats&&ps.stats.days&&ps.stats.days[dKey]&&ps.stats.days[dKey].stars)||0;
  if(S.stats&&S.stats.days)ps.stats={days:JSON.parse(JSON.stringify(S.stats.days))};
  else ps.stats=ps.stats||{days:{}};
  ps.stats.days=ps.stats.days||{};
  const curDay=ps.stats.days[dKey]||(ps.stats.days[dKey]={q:0,ok:0,stars:0});
  if(starDiff>0&&(curDay.stars||0)<=prevDayStars)curDay.stars=prevDayStars+starDiff;
  saveParentStats(ps);
 }
}
window.syncParentPlayNow=()=>syncPlayFromS(true);

function restoreSandbox(){
 if(!parentPlayActive)return;
 syncPlayFromS(true);
 parentPlayActive=false;
 if(savedSandboxBackup&&typeof S!=='undefined'){
  try{
   const orig=JSON.parse(savedSandboxBackup);
   Object.keys(S).forEach(k=>{delete S[k]});
   Object.assign(S,orig);
   if(typeof save==='function')save();
  }catch(e){}
 }
 savedSandboxBackup='';
 const old=document.getElementById('parent-test-banner');
 if(old)old.remove();
}

window.startParentPlay=function(k){
 if(typeof S==='undefined')return;
 if(!parentPlayActive){
  try{savedSandboxBackup=JSON.stringify(S);}catch(e){savedSandboxBackup='';}
  parentPlayActive=true;
 }
 const ps=getParentStats();
 const childS=C().getEffectiveChildState();
 S.av=ps.av||'capy';
 S.worn=ps.worn?JSON.parse(JSON.stringify(ps.worn)):{};
 S.scene=ps.scene||(childS&&childS.scene)||'winter';
 S.mute=!!ps.mute;
 S.custom=(childS&&Array.isArray(childS.custom))?JSON.parse(JSON.stringify(childS.custom)):[];
 S.stars=ps.stars||0;
 S.kp=99;
 S.stats=ps.stats?JSON.parse(JSON.stringify(ps.stats)):{days:{}};
 S.catchHiFruit=ps.catchHiFruit||0;
 S.catchHiMath=ps.catchHiMath||0;
 S.snakeHi=ps.snakeHi||0;
 S.pirateHi=ps.pirateHi||0;
 S.runHi=ps.runHi||0;
 S.runHiFruit=ps.runHiFruit||0;
 S.runHiMath=ps.runHiMath||0;
 S.mazeLvl=ps.mazeLvl||1;
 S.findHi=ps.findHi||0;
 S.balloonHi=ps.balloonHi||0;
 S.bandHi=ps.bandHi||0;
 S.hurdleHi=ps.hurdleHi||0;
 S.hurdleHiMath=ps.hurdleHiMath||0;
 S.bubblesHi=ps.bubblesHi||0;
 S.day={d:C().curDate(),n:3,done:['matte','svenska','no'],b:1};
 S.unlockedGames=['maze','catch','snake','pirate','run','paint'];
 curCat=null;
 if(k==='custom'||(typeof SUBJ!=='undefined'&&SUBJ.some(x=>x[0]===k))){
  if(typeof start==='function')start(k);
  return;
 }
 const meta=typeof itemMeta==='function'?itemMeta(k):null;
 if(meta&&meta.fn){
  if(meta.fn.startsWith('go(')&&typeof go==='function')go(k);
  else if(meta.fn.startsWith('start(')&&typeof start==='function')start(k);
  else new Function(meta.fn)();
 }else if(typeof go==='function'){
  go(k);
 }
};

window.exitParentPlay=function(){
 restoreSandbox();
 pAdminTab='play';
 if(typeof go==='function')go('home');
};

function renderParentWardrobe(){
 const ps=getParentStats();
 const sc=ps.scene||'winter';
 const items=typeof ITEMS!=='undefined'?ITEMS:[];
 const slots=[['hat','🎩 Hattar & Kronor'],['skirt','👗 Kläder & Mantlar'],['shoes','👟 Skor'],['hand','🪄 I handen'],['acc','✨ Accessoarer'],['pet','🐾 Minikompisar']];

 const cards=slots.map(([sl,title])=>{
  const list=items.filter(i=>i.slot===sl);
  if(!list.length)return'';
  return`<div class="card"><h2>${title}</h2>${list.map(i=>{
   const on=ps.worn&&ps.worn[sl]===i.id;
   const thumb=typeof itemThumbSvg==='function'?itemThumbSvg(i):'';
   return`<div class="item">${thumb}<span><b>${esc(i.n)}</b> <span class="small">(⭐ ${i.c})</span></span><button style="${on?'background:var(--acc);color:#fff;font-weight:600;box-shadow:0 3px 0 var(--acc2)':'background:var(--soft);font-weight:600'}" onclick="toggleParentWear('${esc(i.id)}')">${on?'Ta av':'Ta på'}</button></div>`;
  }).join('')}</div>`;
 }).join('');

 const avCur=ps.av||'capy';
 return`<div class="stage">${renderParentStage(ps,280)}<p class="small" style="margin:6px 0 2px">Föräldragarderob – byt figur och prova alla accessoarer fritt!</p></div>
 <div class="sc-bar">${[['winter','❄️ Vinter'],['meadow','🌲 Glänta'],['beach','🏝️ Strand'],['space','🌌 Natt']].map(([k,t])=>`<button class="sc-pill ${sc===k?'on':''}" onclick="setParentScene('${k}')">${t}</button>`).join('')}</div>
 <div class="p-av-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
  <button style="display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;${avCur==='capy'?'background:var(--acc);color:#fff':''}" onclick="setParentAvatar('capy')">🦫 Capy</button>
  <button style="display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;${avCur==='paquito'?'background:var(--acc);color:#fff':''}" onclick="setParentAvatar('paquito')">🐶 Paquito</button>
  <button style="display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;${avCur==='horse'?'background:var(--acc);color:#fff':''}" onclick="setParentAvatar('horse')">🐴 Blomman</button>
  <button data-tufs="1" style="display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;${avCur==='tufs'?'background:var(--acc);color:#fff':''}" onclick="setParentAvatar('tufs')">${tufsIco(22)}<span>Tufs</span></button>
 </div>
 <div class="row" style="margin-top:8px">
  <button style="background:var(--soft);font-size:15px;font-weight:600" onclick="randomParentOutfit()">🎲 Slumpa outfit</button>
  <button style="background:var(--soft);font-size:15px;font-weight:600" onclick="clearParentWorn()">🧹 Ta av allt</button>
 </div>
 ${cards}`;
}

function syncPlayBanner(){
 const isHome=(typeof view==='undefined')||(view==='home');
 if(isHome){
  if(parentPlayActive)restoreSandbox();
  return;
 }
 if(!parentPlayActive)return;
 syncPlayFromS(false);
 const app=document.getElementById('app');
 if(!app)return;
 let bar=document.getElementById('parent-test-banner');
 if(!bar){
  bar=document.createElement('div');
  bar.id='parent-test-banner';
  bar.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;background:linear-gradient(135deg,#4f46e5 0%,#7c3aed 100%);color:#fff;padding:8px 12px;border-radius:16px;margin:6px 0;font-size:14px;font-weight:600;box-shadow:0 4px 12px rgba(79,70,229,.25)';
  const topEl=app.querySelector('.top');
  if(topEl&&topEl.nextSibling)app.insertBefore(bar,topEl.nextSibling);
  else app.prepend(bar);
 }
 const curStars=(typeof S!=='undefined'?S.stars:0)||0;
 const muted=typeof S!=='undefined'?!!S.mute:!!getParentStats().mute;
 bar.innerHTML=`<span style="flex:1;min-width:0">🏆 Tävlingsläge • Dina ⭐: <b>${curStars}</b></span><div style="display:flex;gap:6px;align-items:center"><button id="parent-mute-btn" aria-label="Ljud" style="background:rgba(255,255,255,.22);color:#fff;font-size:16px;padding:6px 10px;min-height:34px;min-width:42px;border-radius:12px;box-shadow:none" onclick="toggleParentMute(true)">${muted?'🔇':'🔊'}</button><button style="background:#fff;color:#312e81;font-weight:600;padding:6px 10px;min-height:34px;font-size:13px;border-radius:12px" onclick="exitParentPlay()">Klar</button></div>`;
}

function syncParentShopView(){
 if(C().getRole()!=='parent'||!C().getCode())return;
 if(typeof view==='undefined'||view!=='shop')return;
 if(parentPlayActive)return;
 const app=document.getElementById('app');
 if(!app)return;
 const navEl=app.querySelector('.nav');
 let box=document.getElementById('parent-shop-root');
 if(!box){
  box=document.createElement('div');
  box.id='parent-shop-root';
  if(navEl&&navEl.nextSibling)app.insertBefore(box,navEl.nextSibling);
  else app.appendChild(box);
 }
 while(box.nextSibling)box.nextSibling.remove();
 box.innerHTML=renderParentWardrobe();
}

const _pOrigRender=window.render;
if(typeof _pOrigRender==='function'){
 window.render=function(){
  _pOrigRender();
  applyCustomNames();
  syncParentShopView();
  syncPlayBanner();
 };
}

function renderDuelCatalog(stObj){
 const ps=getParentStats();
 const childDoc=C().getChildDocData();
 const childName=(childDoc&&childDoc.name)||C().getActiveChildCode()||'Barn';
 const customList=(stObj&&Array.isArray(stObj.custom))?stObj.custom:[];
 const cats=typeof CATS!=='undefined'?CATS:[];
 const used=new Set();

 const duelRows=[
  ['⭐ Stjärnor',ps.stars||0,stObj.stars||0],
  ['🎮 Spelpoäng totalt',C().calcGamesTotal(ps),C().calcGamesTotal(stObj)],
  ['🐹 Hamsterlabyrint',`Nivå ${ps.mazeLvl||1}`,`Nivå ${stObj.mazeLvl||1}`],
  ['🍊 Mandarinfångaren',Math.max(ps.catchHiFruit||0,ps.catchHiMath||0),Math.max(stObj.catchHiFruit||0,stObj.catchHiMath||0)],
  ['🐍 Capy-Snake',ps.snakeHi||0,stObj.snakeHi||0],
  ['🏴‍☠️ Piratjakten',ps.pirateHi||0,stObj.pirateHi||0],
  ['🪽 Flappy Capy (Klassisk)',ps.runHiFruit||0,stObj.runHiFruit||0],
  ['🪽 Flappy Capy (Matte)',ps.runHiMath||0,stObj.runHiMath||0],
  ['🔍 Var är saken?',`${ps.findHi||0} rum`,`${stObj.findHi||0} rum`],
  ['🎈 Ballongsmäll',ps.balloonHi||0,stObj.balloonHi||0],
  ['🎵 Capys Band',`${ps.bandHi||0} i rad`,`${stObj.bandHi||0} i rad`],
  ['🐎 Blomman (Klassisk)',ps.hurdleHi||0,stObj.hurdleHi||0],
  ['🐎 Blomman (Matte)',ps.hurdleHiMath||0,stObj.hurdleHiMath||0],
  ['🫧 Tiokompis-bubblor',ps.bubblesHi||0,stObj.bubblesHi||0]
 ];

 const sections=cats.map(c=>{
  const items=(c.keys||[]).map(k=>{
   used.add(k);
   const m=typeof itemMeta==='function'?itemMeta(k):null;
   return m?{k,t:m.t}:null;
  }).filter(Boolean);
  if(!items.length)return'';
  return`<div style="margin-top:12px;text-align:left">
   <div style="font-weight:600;font-size:16px;margin-bottom:6px;color:var(--acc)">${c.ico} ${esc(c.t)}</div>
   <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${items.map(it=>`<button class="big" style="padding:12px 6px;font-size:15px;min-width:0;overflow-wrap:break-word;line-height:1.2" onclick="startParentPlay('${esc(it.k)}')">${esc(it.t)}</button>`).join('')}</div>
  </div>`;
 }).join('');

 const extras=[];
 if(typeof SUBJ!=='undefined')SUBJ.forEach(([k,t])=>{if(!used.has(k))extras.push({k,t});});
 if(typeof GAMES!=='undefined')GAMES.forEach(g=>{if(!used.has(g.k))extras.push({k:g.k,t:g.t});});

 const avCur=ps.av||'capy';
 return`<div class="card" style="text-align:center;border:2px solid #818cf8">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
   <h2 style="margin:0">🏆 Spela &amp; tävla</h2>
   <button style="background:var(--soft);padding:6px 12px;min-height:38px;font-size:14px;font-weight:600" onclick="setParentTab('home')">✕ Stäng</button>
  </div>
  <p class="small" style="margin:6px 0">Dina stjärnor och spelrekord sparas på din profil och syns på <b>🏆 Topplista</b>!</p>
  <div style="display:flex;align-items:center;gap:10px;background:var(--soft);border-radius:16px;padding:8px 10px;margin:6px 0 10px">
   <div>${miniParentAv(ps.av,ps.worn,58)}</div>
   <div style="flex:1;min-width:0">
    <div class="p-av-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:5px">
     ${[['capy','🦫 Capy'],['paquito','🐶 Paquito'],['horse','🐴 Blomman']].map(([k,t])=>`<button style="${avCur===k?'background:var(--acc);color:#fff':'background:var(--card)'};padding:6px 6px;min-height:34px;font-size:13px;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:4px" onclick="setParentAvatar('${k}')">${t}</button>`).join('')}
     <button data-tufs="1" style="${avCur==='tufs'?'background:var(--acc);color:#fff':'background:var(--card)'};padding:6px 6px;min-height:34px;font-size:13px;white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:4px" onclick="setParentAvatar('tufs')">${tufsIco(16)}<span>Tufs</span></button>
    </div>
    <button style="background:var(--sun);color:#4a3600;font-weight:600;padding:6px 10px;min-height:34px;font-size:13px;width:100%" onclick="go('shop')">👗 Prova accessoarer i garderoben</button>
   </div>
  </div>
  <div style="background:var(--soft);border-radius:16px;padding:10px;margin-bottom:10px;text-align:left">
   <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;opacity:.8;margin-bottom:4px">
    <span>Gren</span><span>Du (${esc(C().getDisplayName())}) vs ${esc(childName)}</span>
   </div>
   ${duelRows.map(([lbl,me,kid])=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-top:1px solid rgba(128,128,128,.15);font-size:14px"><span>${lbl}</span><span style="white-space:nowrap"><b>${me}</b> vs <b>${kid}</b></span></div>`).join('')}
  </div>
  ${customList.length?`<button class="big" style="width:100%;margin-bottom:6px;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="startParentPlay('custom')">📝 Spela barnets läxor (${customList.length} frågor)</button>`:''}
  ${sections}
  ${extras.length?`<div style="margin-top:12px;text-align:left"><div style="font-weight:600;font-size:16px;margin-bottom:6px;color:var(--acc)">✨ Övrigt innehåll</div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${extras.map(it=>`<button class="big" style="padding:12px 6px;font-size:15px;min-width:0;overflow-wrap:break-word;line-height:1.2" onclick="startParentPlay('${esc(it.k)}')">${esc(it.t)}</button>`).join('')}</div></div>`:''}
  <button style="width:100%;margin-top:12px;background:var(--soft);font-size:13px;min-height:36px" onclick="resetParentStats()">🔄 Nollställ mina poäng</button>
 </div>`;
}

window.setParentMsg=function(msg){pMsg=msg||'';if(typeof render==='function')render();};
window.toggleParentTab=function(){pAdminTab=pAdminTab==='admin'?'home':'admin';if(typeof render==='function')render();};
window.setParentTab=function(t){pAdminTab=pAdminTab===t?'home':t;if(typeof render==='function')render();};

window.queueParentAdminAction=async function(act){
 const target=C().getActiveChildCode(),store=C().initDb();
 if(!target||!store)return false;
 const fullAct={...act,id:'adm_'+Date.now()+'_'+Math.random().toString(36).slice(2,6),by:C().getDisplayName(),at:Date.now()};
 if(C().getRole()==='child'&&typeof S!=='undefined'){
  C().applyAdminActionToObj(S,fullAct);
  if(typeof save==='function')save();
  await C().pushNow(target);
  return true;
 }
 const childDoc=C().getChildDocData();
 const list=Array.isArray(childDoc&&childDoc.adminInbox)?childDoc.adminInbox.slice(-29):[];
 list.push(fullAct);
 if(childDoc)childDoc.adminInbox=list;
 try{await store.collection('profiles').doc(target).set({adminInbox:list},{merge:true});return true;}catch(e){return false;}
};

window.sendParentQuickCmd=async function(type,text,msg){
 const ok=typeof window.sendRemoteCmd==='function'?await window.sendRemoteCmd(type,text):false;
 pMsg=ok?msg:'⚠️ Kunde inte skicka just nu.';
 if(typeof render==='function')render();
};

window.pAdminGrant=async function(){
 const st=parseInt(($('#pa_s')||{}).value)||0,kp=parseInt(($('#pa_k')||{}).value)||0;
 if(!(st>0)&&!(kp>0)){pMsg='Fyll i antal stjärnor eller karameller.';render();return;}
 await window.queueParentAdminAction({type:'grant',stars:st,kp});
 pMsg=`🎉 Skickade +${st} ⭐ och +${kp} 🍬!`;render();
};

window.pAdminAddQ=async function(){
 const s=($('#pa_sub')||{}).value||'Läxa';
 const q=(($('#pa_q')||{}).value||'').trim(),a=(($('#pa_a')||{}).value||'').trim();
 if(!q||!a)return;
 await window.queueParentAdminAction({type:'add_custom',items:[{s,q:`${s}: ${q}`,a,t:1}]});
 pMsg=`✅ Lade till läxfrågan ”${q}”!`;render();
};

window.pAdminAddMiss=async function(idx){
 const stObj=C().getEffectiveChildState();
 const missObj=(stObj&&stObj.stats&&stObj.stats.miss)?stObj.stats.miss:{};
 const m=Object.values(missObj).filter(x=>x&&x.q&&x.a).sort((a,b)=>(b.n||0)-(a.n||0)).slice(0,5)[idx];
 if(!m)return;
 const item={s:m.s||'Läxa',q:m.q,a:m.a};
 if(Array.isArray(m.o)&&m.o.length>=2)item.o=[...m.o];else item.t=1;
 if(m.how)item.how=m.how;if(m.v)item.v=m.v;
 await window.queueParentAdminAction({type:'add_custom',items:[item]});
 pMsg=`✅ Lade in ”${m.q}” i läxorna!`;render();
};

window.pAdminAddGift=async function(){
 const title=(($('#pa_gt')||{}).value||'').trim()||'En hemlig överraskning!';
 const date=(($('#pa_gd')||{}).value||'').trim()||C().curDate();
 const stars=parseInt(($('#pa_gs')||{}).value)||0,kp=parseInt(($('#pa_gk')||{}).value)||0;
 if(!(stars>0)&&!(kp>0)){pMsg='Fyll i stjärnor eller karameller i paketet.';render();return;}
 await window.queueParentAdminAction({type:'add_gift',gift:{id:'g'+Date.now(),title,date,stars,kp,opened:false}});
 pMsg=`🎁 Paketet ”${title}” är skickat till ${date}!`;render();
};

window.pAdminAddRw=async function(){
 const n=(($('#pa_rn')||{}).value||'').trim();
 const c=parseInt(($('#pa_rc')||{}).value)||0,stars=parseInt(($('#pa_rs')||{}).value)||0;
 if(!n)return;
 const item={n,c};if(stars>0)item.stars=stars;if(c===0)item.lock=1;
 await window.queueParentAdminAction({type:'add_rw',item});
 pMsg=`🎯 Lade till ”${n}” i kiosken!`;render();
};

window.pAdminDelGift=async function(idx){
 const stObj=C().getEffectiveChildState(),g=(stObj&&Array.isArray(stObj.gifts))?stObj.gifts[idx]:null;
 if(!g)return;
 const ok=await window.queueParentAdminAction({type:'del_gift',giftId:g.id});
 pMsg=ok?'🗑️ Tog bort paketet.':'⚠️ Något gick fel.';render();
};

window.pAdminDelCustom=async function(idx){
 const stObj=C().getEffectiveChildState(),c=(stObj&&Array.isArray(stObj.custom))?stObj.custom[idx]:null;
 if(!c)return;
 const ok=await window.queueParentAdminAction({type:'del_custom',q:c.q,a:c.a});
 pMsg=ok?'🗑️ Tog bort läxfrågan.':'⚠️ Något gick fel.';render();
};

window.pAdminGrantRw=async function(idx){
 const stObj=C().getEffectiveChildState(),r=(stObj&&Array.isArray(stObj.rw))?stObj.rw[idx]:null;
 if(!r)return;
 const ok=await window.queueParentAdminAction({type:'grant_rw',name:r.n});
 pMsg=ok?'🎉 Delade ut belöningen!':'⚠️ Något gick fel.';
 if(ok){if(typeof burst==='function')burst();if(typeof fanfare==='function')fanfare(1);}
 render();
};

window.pAdminDelRw=async function(idx){
 const stObj=C().getEffectiveChildState(),r=(stObj&&Array.isArray(stObj.rw))?stObj.rw[idx]:null;
 if(!r)return;
 const ok=await window.queueParentAdminAction({type:'del_rw',name:r.n});
 pMsg=ok?'🗑️ Tog bort belöningen.':'⚠️ Något gick fel.';render();
};

window.parentSocialCard=function(){
 const stObj=C().getEffectiveChildState();if(!stObj)return'';
 const outApprovals=Array.isArray(stObj.outgoingApprovals)?stObj.outgoingApprovals:[];
 const pending=Array.isArray(stObj.pendingFriends)?stObj.pendingFriends:[];
 const friends=Array.isArray(stObj.friends)?stObj.friends:[];
 const hidden=!!stObj.hideLeaderboard,totWait=outApprovals.length+pending.length;

 return`<div class="card">
  <h2>👯 Vänner &amp; Familj (Föräldrakontroll)</h2>
  ${totWait?`<div style="background:rgba(239,111,154,.16);border:2px solid var(--pink);border-radius:16px;padding:10px;margin:6px 0">
   <b>🔔 Väntar på ditt godkännande (${totWait}):</b>
   ${outApprovals.map(f=>`<div class="item" style="margin:6px 0"><span>📤 Vill skicka till <b>${esc(f.name||f.code)}</b> <span class="small">(${f.group==='family'?'❤️ Familj':'👯 Kompis'} • ${esc(f.code)})</span></span><button style="background:var(--ok);color:#fff;font-weight:600;padding:8px 12px" onclick="approveOutgoingFriendAdmin('${esc(f.code)}')">✅ Skicka</button><button style="background:var(--soft);padding:8px 10px" onclick="rejectOutgoingFriendAdmin('${esc(f.code)}')">✕</button></div>`).join('')}
   ${pending.map(f=>`<div class="item" style="margin:6px 0"><span>📥 Förfrågan från <b>${esc(f.name||f.code)}</b> <span class="small">(${f.group==='family'?'❤️ Familj':'👯 Kompis'} • ${esc(f.code)})</span></span><button style="background:var(--ok);color:#fff;font-weight:600;padding:8px 12px" onclick="approveFriendAdmin('${esc(f.code)}','${esc(f.name||f.code).replace(/'/g,'')}','${f.group==='family'?'family':'friend'}')">✅ Godkänn</button><button style="background:var(--soft);padding:8px 10px" onclick="rejectFriendAdmin('${esc(f.code)}')">✕</button></div>`).join('')}
  </div>`:'<p class="small">Inga väntande vän- eller familjeförfrågningar just nu.</p>'}
  <div style="background:var(--soft);border-radius:16px;padding:10px;margin:8px 0">
   <b>➕ Lägg till familj eller kompis direkt</b>
   <div class="row" style="margin-top:4px">
    <input id="pa_fc" placeholder="Barnets profilkod" autocapitalize="none" autocorrect="off" style="margin:0;flex:2">
    <select id="pa_fg" style="margin:0;flex:1"><option value="family">❤️ Familj</option><option value="friend">👯 Kompis</option></select>
   </div>
   <button class="big" style="width:100%;margin-top:6px" onclick="pAdminDirectAddFriend()">➕ Lägg till i listan</button>
  </div>
  ${friends.length?`<div style="margin-top:8px"><b>Godkända vänner &amp; familj (${friends.length}):</b>${friends.map(f=>`<div class="item"><span>${f.group==='family'?'❤️':'👯'} <b>${esc(f.name||f.code)}</b> <span class="small">(${esc(f.code)})</span></span><button style="background:var(--soft);font-size:13px;padding:6px 10px;min-height:36px" onclick="toggleFriendGroupAdmin('${esc(f.code)}')">${f.group==='family'?'❤️ Familj':'👯 Kompis'}</button><button onclick="removeFriendAdmin('${esc(f.code)}')" aria-label="Ta bort">✕</button></div>`).join('')}</div>`:''}
  <div class="item" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--acc)">
   <span><b>🌍 Global topplista</b><div class="small">${hidden?'Dold just nu (bara smeknamn & avatar visas när den är på)':'Visar smeknamn, avatar & poäng i topplistan'}</div></span>
   <button style="background:var(--soft);font-weight:600" onclick="toggleLeaderboardOpt(${!hidden})">${hidden?'👁️ Visa':'🙈 Dölj'}</button>
  </div>
  ${pMsg?`<p class="small" style="color:var(--ok);font-weight:600;margin:6px 0 0">${esc(pMsg)}</p>`:''}
 </div>`;
};

function renderParentDashboard(){
 const stObj=C().getEffectiveChildState(),childCode=C().getActiveChildCode(),childDoc=C().getChildDocData();
 const childName=(childDoc&&childDoc.name)||childCode||'Barn';
 const unreadChat=!!(window.CSYNC_HOOKS&&window.CSYNC_HOOKS.hasUnreadChat&&window.CSYNC_HOOKS.hasUnreadChat());
 const waitCount=stObj?((Array.isArray(stObj.pendingFriends)?stObj.pendingFriends.length:0)+(Array.isArray(stObj.outgoingApprovals)?stObj.outgoingApprovals.length:0)):0;

 if(!stObj){
  return`<div class="card" style="text-align:center"><h2>👨‍👩‍👧 Föräldraläge (${esc(C().getDisplayName())})</h2><p class="small">Väntar på kontakt med barnprofilen <b>${esc(childCode)}</b>...</p><button class="big" style="width:100%" onclick="forcePullSync()">🔄 Hämta barnprofilen nu</button></div>`;
 }

 const tDate=C().curDate(),ps=getParentStats();
 const dayCnt=(stObj.day&&stObj.day.d===tDate&&Array.isArray(stObj.day.done))?stObj.day.done.length:0;
 const totDays=stObj.stats&&stObj.stats.days?Object.values(stObj.stats.days):[];
 const totQ=totDays.reduce((a,x)=>a+(x.q||0),0),totOk=totDays.reduce((a,x)=>a+(x.ok||0),0),acc=totQ?Math.round(totOk/totQ*100):0;
 const giftsList=Array.isArray(stObj.gifts)?stObj.gifts:[];
 const missObj=(stObj.stats&&stObj.stats.miss&&typeof stObj.stats.miss==='object')?stObj.stats.miss:{};
 const hardest=Object.values(missObj).filter(x=>x&&x.q&&x.a).sort((a,b)=>(b.n||0)-(a.n||0)).slice(0,5);

 return`<div class="card" style="text-align:center">
  <div style="display:flex;align-items:center;gap:12px;text-align:left">
   <div style="background:var(--soft);border-radius:18px;padding:6px;border:2px solid var(--acc)">${miniParentAv(stObj.av,stObj.worn,74)}</div>
   <div style="flex:1">
    <div class="small" style="font-weight:600;color:var(--acc)">👨‍👩‍👧 Föräldrakontroll • ${esc(C().getDisplayName())}</div>
    <h2 style="margin:2px 0">${esc(childName)} <span class="small">(${esc(childCode)})</span></h2>
    <div style="font-weight:600">⭐ ${stObj.stars||0} &nbsp; 🍬 ${stObj.kp||0} &nbsp; 🎯 Idag: ${Math.min(dayCnt,3)}/3</div>
   </div>
  </div>
  <div class="grid" style="margin-top:12px">
   <button class="big" style="background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="openFamilyChat()">💬 Chat${unreadChat?' (Nytt!)':''}</button>
   <button class="big" onclick="go('leaderboard')">🏆 Topplista</button>
   <button class="big" style="background:linear-gradient(180deg,#ffe08a 0%,var(--sun) 100%);color:#4a3600;box-shadow:0 4px 0 #c98a00" onclick="toggleParentTab()">🛠️ Läxor &amp; Paket</button>
   <button class="big" style="background:linear-gradient(180deg,#64748b 0%,#475569 100%);box-shadow:0 4px 0 #334155" onclick="setParentTab('social')">👯 Vänner${waitCount?` (${waitCount})`:''}</button>
  </div>
  <div class="row" style="margin-top:8px">
   <button style="background:linear-gradient(180deg,#818cf8 0%,#6366f1 100%);color:#fff;font-size:14px;font-weight:600;min-height:40px;box-shadow:0 3px 0 #4338ca" onclick="setParentTab('play')">🏆 Spela &amp; tävla (⭐ ${ps.stars||0})</button>
   <button style="background:var(--soft);font-size:14px;font-weight:600;min-height:40px" onclick="go('shop')">👗 Garderob &amp; Avatar</button>
  </div>
  <div class="row" style="margin-top:6px">
   <button style="flex:1;background:var(--soft);font-size:13px;min-height:36px" onclick="go('sync')">☁️ Profil &amp; Kod (${esc(C().getCode())})</button>
   <button style="flex:0 0 auto;min-width:96px;background:${ps.mute?'var(--soft)':'var(--acc)'};color:${ps.mute?'inherit':'#fff'};font-size:13px;font-weight:600;min-height:36px;padding:6px 12px" onclick="toggleParentMute()">${ps.mute?'🔇 Ljud av':'🔊 Ljud på'}</button>
  </div>
 </div>
 ${pAdminTab==='play'?renderDuelCatalog(stObj):''}
 ${waitCount||pAdminTab==='social'?window.parentSocialCard():''}
 <div class="card">
  <h2>💌 Snabb-pepp &amp; Fjärrstyr iPaden</h2>
  <div class="row" style="margin:6px 0">
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('cheer','Heja dig! Du är superduktig! 🌟','💌 Skickade hälsning!')">🌟 Heja dig!</button>
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('cheer','Kram! Fortsätt så! ❤️','💌 Skickade kram!')">❤️ Kram!</button>
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('pause','Dags för en liten rörelsepaus! 🤸','🤸 Skickade paus!')">🤸 Paus</button>
   <button style="background:var(--soft);font-size:15px;padding:8px" onclick="sendParentQuickCmd('sleep','Nu är det dags att runda av för idag. Bra jobbat! 🌙','🌙 Skickade godnatt!')">🌙 Runda av</button>
  </div>
  ${pMsg?`<p class="small" style="color:var(--ok);font-weight:600;margin:6px 0 0">${esc(pMsg)}</p>`:''}
 </div>
 <div class="card">
  <h2>📊 ${esc(childName)}s översikt</h2>
  <div class="kpi-grid">
   <div class="kpi-box"><div class="kpi-val">${totQ} st</div><div class="kpi-lbl">Svarade frågor (30 d)</div></div>
   <div class="kpi-box"><div class="kpi-val">${totQ?acc+'%':'–'}</div><div class="kpi-lbl">Träffsäkerhet</div></div>
   <div class="kpi-box"><div class="kpi-val">+${C().calcWeekStars(stObj)} ⭐</div><div class="kpi-lbl">Veckans stjärnor</div></div>
   <div class="kpi-box"><div class="kpi-val">${(stObj.custom||[]).length} st</div><div class="kpi-lbl">Aktiva läxfrågor</div></div>
  </div>
 </div>
 ${pAdminTab==='admin'?`
  <div class="card">
   <h2>🎁 Schemalagda paket (${giftsList.length})</h2>
   ${giftsList.length?giftsList.map((g,gIdx)=>{
    const pts=[g.stars>0?`+${g.stars} ⭐`:'',g.kp>0?`+${g.kp} 🍬`:''].filter(Boolean);
    const bt=pts.length?` (${pts.join(', ')})`:'';
    const st=g.opened?`✅ Öppnad (${g.openedAt||g.date})`:tDate>=g.date?`🎁 Redo att öppnas nu!`:`⏳ Öppnas ${g.date}`;
    return`<div class="item"><span><b>${esc(g.title)}</b>${bt?` <b style="color:var(--acc)">${bt}</b>`:''}<div class="small">${st}</div></span><button onclick="pAdminDelGift(${gIdx})" aria-label="Ta bort">✕</button></div>`;
   }).join(''):'<p class="small">Inga schemalagda paket ännu.</p>'}
   <div style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--acc)">
    <b>➕ Schemalägg nytt paket</b>
    <input id="pa_gt" placeholder="Hälsning, t.ex. God Jul önskar tomten! 🎅">
    <div class="row"><input id="pa_gd" type="date" value="${tDate}"><input id="pa_gs" type="number" min="0" placeholder="⭐"><input id="pa_gk" type="number" min="0" placeholder="🍬"></div>
    <button class="big" style="width:100%;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="pAdminAddGift()">🎁 Skicka paket</button>
   </div>
   <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--acc)">
    <b>🎉 Ge stjärnor &amp; karameller direkt</b>
    <div class="row"><input id="pa_s" type="number" min="0" placeholder="Stjärnor ⭐ (t.ex. 10)"><input id="pa_k" type="number" min="0" placeholder="Karameller 🍬 (t.ex. 3)"></div>
    <button class="big" style="width:100%" onclick="pAdminGrant()">🎉 Ge bonus direkt</button>
   </div>
  </div>
  ${hardest.length?`<div class="card"><h2>🎯 Svårast just nu för ${esc(childName)}</h2>${hardest.map((m,idx)=>`<div class="item"><span><b>${esc(m.q)}</b><div class="small">${esc(m.s||'Övning')} • Rätt: ${esc(m.a)} • Missad ${m.n}×</div></span><button style="background:var(--soft);font-weight:600;padding:8px 10px" onclick="pAdminAddMiss(${idx})">➕ Läxa</button></div>`).join('')}</div>`:''}
  <div class="card">
   <h2>📝 Läxor (${(stObj.custom||[]).length})</h2>
   <select id="pa_sub">${['Matte','Svenska','Engelska','Franska','NO','SO','Teknik'].map(s=>`<option>${s}</option>`).join('')}</select>
   <input id="pa_q" placeholder="Fråga, t.ex. Vad heter hund på franska?">
   <input id="pa_a" placeholder="Rätt svar, t.ex. chien">
   <button class="big" style="width:100%" onclick="pAdminAddQ()">➕ Lägg till i barnets läxor</button>
   ${(stObj.custom||[]).length?`<div style="margin-top:8px">${stObj.custom.map((c,cIdx)=>`<div class="item"><span class="small">${esc(c.q)} → <b>${esc(c.a)}</b></span><button onclick="pAdminDelCustom(${cIdx})">✕</button></div>`).join('')}</div>`:''}
  </div>
  <div class="card">
   <h2>🍬 Kiosk &amp; Uppdrag (${(stObj.rw||[]).length})</h2>
   <input id="pa_rn" placeholder="Uppdrag / belöning, t.ex. Läst ett kapitel">
   <div class="row"><input id="pa_rc" type="number" min="0" placeholder="Kostar 🍬 (0 = vuxen)"><input id="pa_rs" type="number" min="0" placeholder="Ger ⭐"></div>
   <button class="big" style="width:100%" onclick="pAdminAddRw()">Lägg till</button>
   ${(stObj.rw||[]).map((r,rIdx)=>`<div class="item"><span><b>${esc(r.n)}</b> <span class="small">${r.lock||!(r.c>0)?'(vuxen)':`(${r.c} 🍬)`}</span></span>${r.lock||!(r.c>0)?`<button style="background:var(--ok);color:#fff;padding:6px 10px" onclick="pAdminGrantRw(${rIdx})">✅ Dela ut</button>`:''}<button onclick="pAdminDelRw(${rIdx})">✕</button></div>`).join('')}
  </div>
 `:`<button style="width:100%;background:var(--soft);font-weight:600" onclick="setParentTab('admin')">🛠️ Visa alla adminverktyg (Julklapp, Läxor &amp; Kiosk)</button>`}`;
}

window.getParentPlayerStats=getParentStats;
window.CSYNC_HOOKS=window.CSYNC_HOOKS||{};
window.CSYNC_HOOKS.renderParentHome=renderParentDashboard;
const _oldDisc=window.CSYNC_HOOKS.onDisconnect;
window.CSYNC_HOOKS.onDisconnect=function(){restoreSandbox();pAdminTab='home';pMsg='';if(_oldDisc)_oldDisc();};
})();