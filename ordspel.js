(function(){
const st=document.createElement('style');
st.textContent=`
.wslots{display:flex;justify-content:center;gap:6px;margin:10px 0;flex-wrap:wrap}
.wslot{width:44px;height:52px;border-radius:14px;border:2.5px dashed var(--acc);background:var(--soft);display:inline-flex;align-items:center;justify-content:center;font-size:26px;font-weight:600;padding:0;min-height:52px}
.wslot.filled{border-style:solid;background:var(--card)}
.wslot.right{background:var(--ok);color:#fff;border-color:var(--ok);border-style:solid}
.wslot.hintok{border-color:var(--ok);border-style:solid;box-shadow:0 0 0 2px rgba(46,158,91,.3)}
.wtiles{display:flex;justify-content:center;gap:8px;margin:12px 0 4px;flex-wrap:wrap}
.wtile{width:48px;height:52px;border-radius:14px;background:var(--sun);color:#4a3600;font-size:25px;font-weight:600;padding:0;min-height:52px;box-shadow:0 3px 0 #c98a00}
.wtile:active{transform:translateY(2px);box-shadow:none}
.wtile.used{opacity:.25;pointer-events:none;box-shadow:none}
.kb{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:10px}
.kb button{width:38px;height:44px;min-height:44px;padding:0;border-radius:11px;background:var(--soft);font-size:18px;font-weight:600}
.kb button.hit{background:var(--ok);color:#fff;opacity:.9}
.kb button.miss{background:var(--bad);color:#fff;opacity:.45}
.tag{display:inline-block;background:var(--soft);color:var(--acc);border-radius:12px;padding:3px 10px;font-size:14px;font-weight:600;margin-bottom:4px}
.tg-pad{background:var(--sun);color:#4a3600;font-size:20px;font-weight:600;border-radius:18px;padding:14px 10px;box-shadow:0 4px 0 #c98a00;width:100%;margin:5px 0}
.tg-pad.done{background:var(--ok);color:#fff;box-shadow:0 4px 0 #1f6e3f}
.tg-pair{background:var(--soft);border:2.5px solid var(--acc);border-radius:18px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:21px;font-weight:600}
.tg-pair.r{background:var(--ok);color:#fff;border-color:var(--ok)}
.tg-pair.w{background:var(--bad);color:#fff;border-color:var(--bad)}
`;
document.head.appendChild(st);

GAMES.push(
 {k:'pop',t:'🎈 Panga ballonger',fn:'startPop()'},
 {k:'word',t:'🧩 Ordpussel',fn:'startWord()'},
 {k:'tongue',t:'🏍️ Tunggympa',fn:'startTongue()'}
);

let PO=null,WO=null,TG=null,WT=null,tgAudio=null,tgCtx=null;
const badTgAudio={};

function stopTgAudio(){
 try{if(tgAudio){tgAudio.pause();tgAudio.currentTime=0;tgAudio=null}}catch(e){}
 try{if(tgCtx){tgCtx.close();tgCtx=null}}catch(e){}
}

function playCustomTg(base,fb){
 stopTgAudio();
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 if(badTgAudio[base]){if(fb)fb();return}
 const tryExt=exts=>{
  if(!exts.length){badTgAudio[base]=1;if(fb)fb();return}
  const a=new Audio(base+'.'+exts[0]);
  tgAudio=a;
  a.onerror=()=>tryExt(exts.slice(1));
  const p=a.play();
  if(p&&p.catch)p.catch(()=>tryExt(exts.slice(1)));
 };
 tryExt(['mp3','m4a']);
}

CLEANUPS.push(()=>{clearTimeout(WT);stopTgAudio()});

const wbSvg=(bg,em)=>`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='${bg}'/><circle cx='100' cy='46' r='34' fill='#fff' opacity='.75'/><text x='100' y='63' font-size='48' text-anchor='middle'>${em}</text></svg>`;

const WORD_BANK=[
 {w:'SOL',cat:'🌿 Natur & NO',hint:'Lyser och värmer jorden på dagen.',v:wbSvg('#e0f2fe','☀️')},
 {w:'MÅNE',cat:'🌿 Natur & NO',hint:'Lyser på natthimlen tillsammans med stjärnorna.',v:wbSvg('#1b2a4a','🌙')},
 {w:'RÄV',cat:'🌿 Natur & NO',hint:'Ett orange skogsdjur med spetsiga öron och yvig svans.',v:wbSvg('#eaf8f5','🦊')},
 {w:'FISK',cat:'🐾 Djur',hint:'Simmar i vattnet och viftar på fenorna.',v:wbSvg('#dbeafe','🐟')},
 {w:'BÅT',cat:'🌍 Samhälle & SO',hint:'Seglar fram på sjön och havet.',v:wbSvg('#e0f2fe','⛵')},
 {w:'ÄPPLE',cat:'🌿 Natur & NO',hint:'En rund, krispig frukt som växer på träd.',v:wbSvg('#eaf8f5','🍎')},
 {w:'KATT',cat:'🐾 Djur',hint:'Säger mjau och har morrhår.',v:wbSvg('#fef3c7','🐱')},
 {w:'HUND',cat:'🐾 Djur',hint:'Viftar på svansen och säger vov.',v:wbSvg('#eaf8f5','🐶')},
 {w:'GRODA',cat:'🌿 Natur & NO',hint:'Grön hoppare vid dammen.',v:wbSvg('#dcfce7','🐸')},
 {w:'MOLN',cat:'🌿 Natur & NO',hint:'Svävar vitt på himlen och kan ge regn.',v:wbSvg('#bae6fd','☁️')},
 {w:'BUSS',cat:'🌍 Samhälle & SO',hint:'Ett stort fordon där många kan åka tillsammans.',v:wbSvg('#eaf8f5','🚌')},
 {w:'TRÄD',cat:'🌿 Natur & NO',hint:'Har rötter i jorden, stam och gröna löv.',v:wbSvg('#e0f2fe','🌳')},
 {w:'DRAKE',cat:'📖 Sagor & Ord',hint:'Sprutar eld och flyger med stora vingar.',v:wbSvg('#fef3c7','🐉')},
 {w:'BRÖD',cat:'📖 Vardag',hint:'Nybakat i ugnen som man brer smör på.',v:wbSvg('#fef9c3','🍞')},
 {w:'SVAMP',cat:'🌿 Natur & NO',hint:'Växer i skogen på hösten.',v:wbSvg('#eaf8f5','🍄')},
 {w:'BOK',cat:'📖 Vardag',hint:'Man läser i den för att upptäcka sagor.',v:wbSvg('#fef3c7','📘')},
 {w:'POLIS',cat:'🌍 Samhälle & SO',hint:'Hjälper till i samhället och trafiken.',v:wbSvg('#dbeafe','🚓')}
];
window.WORD_BANK=WORD_BANK;

/* --- 1. PANGA BALLONGER --- */
function balloonsSvg(left){
 const cols=['#ef6f9a','#ffd166','#4caf7a','#4a90e2','#a066d3','#ff9f1c'];
 let s=`<svg viewBox='0 0 260 76' width='250'>`;
 for(let i=0;i<6;i++){
  const x=26+i*41;
  s+=i<left
   ?`<path d='M${x} 44 Q${x+(i%2?4:-4)} 58 ${x} 72' stroke='#64748b' stroke-width='1.5' fill='none'/><ellipse cx='${x}' cy='26' rx='15' ry='19' fill='${cols[i]}'/><polygon points='${x-3},45 ${x+3},45 ${x},49' fill='${cols[i]}'/>`
   :`<text x='${x}' y='34' font-size='22' text-anchor='middle'>💥</text>`;
 }
 return s+'</svg>';
}

function startPop(){
 PO={qs:shuf(WORD_BANK).slice(0,5),k:0,ok:0,guessed:[],left:6,done:0,fb:null,showPic:true};
 view='pop';render();
}

function sayPopHint(){
 if(PO&&PO.qs[PO.k])say(PO.qs[PO.k].hint);
}

function togglePopPic(){
 if(!PO)return;
 PO.showPic=!PO.showPic;render();
}

function guessPop(ch){
 if(!PO||PO.done||PO.guessed.includes(ch))return;
 PO.guessed.push(ch);
 const q=PO.qs[PO.k];
 if(q.w.includes(ch)){
  beep(1);
  if([...q.w].every(c=>PO.guessed.includes(c))){
   PO.done=1;PO.ok++;
   const pts=PO.left>=4?2:1;
   S.stars+=pts;save();
   PO.fb=`✅ ${PR[rnd(PR.length)]} Ordet var ${q.w}! +${pts} ⭐`;
   cvoice(clean(PO.fb),1);
  }
 }else{
  PO.left=Math.max(0,PO.left-1);
  beep(0);
  if(PO.left===0){
   PO.done=-1;
   PO.fb=`🎈 Hoppsan! Ordet var ${q.w}.`;
   cvoice(clean(PO.fb),0);
  }
 }
 render();
}

function nextPop(){
 PO.k++;PO.guessed=[];PO.left=6;PO.done=0;PO.fb=null;
 if(PO.k>=PO.qs.length){
  PO.sum=dayInc()+weekInc('pop');
  if(PO.ok===PO.qs.length){S.stars+=2;save();PO.bonus=1}
 }
 render();
}

function popView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(PO.k>=PO.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Du räddade ${PO.ok} av ${PO.qs.length} ord!</h2>${PO.sum||''}${PO.bonus?'<p>🎉 Alla ord klarade! +2 extra ⭐</p>':''}<button class='big' onclick='startPop()'>Spela igen</button></div>`;
 const q=PO.qs[PO.k];
 const slots=[...q.w].map(c=>{const rev=PO.done||PO.guessed.includes(c);return`<div class='wslot ${rev?(PO.done===-1&&!PO.guessed.includes(c)?'filled':'right'):''}'>${rev?c:''}</div>`}).join('');
 const keys=AL.map(ch=>{const u=PO.guessed.includes(ch);return`<button class='${u?(q.w.includes(ch)?'hit':'miss'):''}' ${u?'disabled':''} onclick='guessPop("${ch}")'>${ch}</button>`}).join('');
 return b+`<div class='bar'><i style='width:${PO.k/PO.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>${q.cat}</div>
  <div class='q'>Gissa ordet innan ballongerna smäller!</div>
  <div class='qtools'><button onclick='sayPopHint()'>🔊 Ledtråd</button><button onclick='togglePopPic()'>🖼️ ${PO.showPic?'Dölj bild':'Visa bild'}</button></div>
  <div style='margin:6px 0'>${balloonsSvg(PO.left)}</div>
  ${PO.showPic||PO.done?`<div style='margin:4px 0'>${q.v}</div>`:''}
  <div class='wslots'>${slots}</div>
  ${!PO.done?`<div class='kb'>${keys}</div>`:''}
  ${PO.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,PO.done===1?'ok':'bad')}<p class='q' style='margin:0'>${PO.fb}</p></div>`:''}
  ${PO.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextPop()'>Nästa ord →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.pop={render:popView};

/* --- 2. ORDPUSSEL --- */
function mkWordItem(item){
 let scr=shuf([...item.w]);
 if(scr.join('')===item.w&&item.w.length>1)scr.push(scr.shift());
 return{...item,tiles:scr,slots:Array(item.w.length).fill(null),tries:0,done:0,fb:null,showHow:false};
}

function startWord(){
 clearTimeout(WT);
 WO={qs:shuf(WORD_BANK).slice(0,5).map(mkWordItem),k:0,firstTry:0};
 view='word';render();
 WT=setTimeout(()=>{if(view==='word'&&WO&&WO.qs[0])speak(WO.qs[0].w.toLowerCase(),1.05,.9)},250);
}

function sayWordCur(){
 if(WO&&WO.qs[WO.k])speak(WO.qs[WO.k].w.toLowerCase(),1.05,.88);
}

function toggleWordHow(){
 if(!WO||!WO.qs[WO.k])return;
 WO.qs[WO.k].showHow=!WO.qs[WO.k].showHow;render();
}

function pickWordTile(tIdx){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done||q.slots.includes(tIdx))return;
 const empty=q.slots.indexOf(null);
 if(empty===-1)return;
 q.slots[empty]=tIdx;q.fb=null;beep(1);
 if(!q.slots.includes(null)){
  if(q.slots.map(i=>q.tiles[i]).join('')===q.w){
   q.done=1;
   if(q.tries===0)WO.firstTry++;
   S.stars++;save();
   q.fb=`✅ ${PR[rnd(PR.length)]} ${q.w}! +1 ⭐`;
   cvoice(clean(q.fb),1);
  }else{
   q.tries++;beep(0);
   const rc=[...q.w].filter((c,i)=>q.tiles[q.slots[i]]===c).length;
   q.fb=rc>0
    ?`💛 Nästan! ${rc} av ${q.w.length} sitter rätt (grön kant). Tryck på de andra för att flytta dem!`
    :`💛 Inte riktigt! Lyssna på ordet och börja med "${q.w[0]}".`;
  }
 }
 render();
}

function unpickWordSlot(sIdx){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done||q.slots[sIdx]===null)return;
 q.slots[sIdx]=null;q.fb=null;render();
}

function clearWord(){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done)return;
 q.slots=Array(q.w.length).fill(null);q.fb=null;render();
}

function nextWord(){
 WO.k++;
 if(WO.k>=WO.qs.length){
  WO.sum=dayInc()+weekInc('word');
  if(WO.firstTry===WO.qs.length){S.stars+=2;save();WO.bonus=1}
 }else{
  const nx=WO.qs[WO.k];
  WT=setTimeout(()=>{if(view==='word'&&WO)speak(nx.w.toLowerCase(),1.05,.9)},250);
 }
 render();
}

function wordView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(WO.k>=WO.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla ${WO.qs.length} ordpussel lösta!</h2>${WO.sum||''}${WO.bonus?'<p>🎉 Alla på första försöket! +2 extra ⭐</p>':''}<button class='big' onclick='startWord()'>Spela igen</button></div>`;
 const q=WO.qs[WO.k];
 const slots=q.slots.map((tIdx,sIdx)=>{const ch=tIdx!==null?q.tiles[tIdx]:'',ok=q.tries>0&&ch===q.w[sIdx],cls=q.done?'right':ch?(ok?'hintok':'filled'):'';return`<button class='wslot ${cls}' onclick='unpickWordSlot(${sIdx})'>${ch}</button>`}).join('');
 const tiles=q.tiles.map((ch,tIdx)=>`<button class='wtile ${q.slots.includes(tIdx)?'used':''}' onclick='pickWordTile(${tIdx})'>${ch}</button>`).join('');
 return b+`<div class='bar'><i style='width:${WO.k/WO.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>${q.cat}</div>
  <div class='q'>Bygg ordet som bilden visar!</div>
  <div class='qtools'><button onclick='sayWordCur()'>🔊 Lyssna på ordet</button><button onclick='toggleWordHow()'>💡 ${q.showHow?'Dölj ledtråd':'Ledtråd'}</button></div>
  <div style='margin:8px 0'>${q.v}</div>
  <div class='wslots'>${slots}</div>
  ${!q.done?`<div class='wtiles'>${tiles}</div><div style='margin-top:6px'><button class='small' style='padding:6px 12px;min-height:38px' onclick='clearWord()'>🔄 Rensa rutorna</button></div>`:''}
  ${q.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,q.done?'ok':'bad')}<p class='q' style='margin:0;font-size:19px'>${q.fb}</p></div>`:''}
  ${q.showHow?`<div class='how'><p>🔎 <b>Ledtråd:</b> ${q.hint} Ordet har <b>${q.w.length}</b> bokstäver och börjar på <b>${q.w[0]}</b>.</p></div>`:''}
  ${q.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextWord()'>Nästa ord →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.word={render:wordView};

/* --- 3. TUNGGYMPA (R-LJUDET) --- */
const TG_TRACKS=[
 {id:'moto',n:'🏍️ Motorcykel',icon:'🏍️',bg:'#eaf8f5',road:'#64748b',pts:[[32,130],[64,76],[104,132],[146,56],[186,128],[226,64],[268,118]]},
 {id:'rocket',n:'🚀 Raketbana',icon:'🚀',bg:'#1b2a4a',road:'#94a3b8',pts:[[34,142],[56,82],[108,42],[166,54],[144,108],[196,136],[252,82],[268,36]]},
 {id:'car',n:'🏎️ Racerbil',icon:'🏎️',bg:'#fef3c7',road:'#475569',pts:[[32,48],[88,48],[124,116],[176,116],[208,52],[268,52]]}
];

const TG_PAIRS=[
 {q:'Vilket ord börjar på R?',a:'RÄV',w:'VÄV',va:wbSvg('#eaf8f5','🦊'),vw:wbSvg('#fef3c7','🧶')},
 {q:'Vilket ord börjar på R?',a:'ROS',w:'LÅS',va:wbSvg('#ffe4e6','🌹'),vw:wbSvg('#fef9c3','🔒')},
 {q:'Vilket ord börjar på R?',a:'RIS',w:'VIS',va:wbSvg('#eaf8f5','🍚'),vw:wbSvg('#fef3c7','🦉')}
];

const TG_SPRING=[
 {id:'trad',w:'TRÄD',say:'t-d-räd, träd',tip:'Säg ett snabbt D precis före R: t-d-räd!'},
 {id:'drake',w:'DRAKE',say:'d-d-rake, drake',tip:'Studsa lätt på D:et: d-d-rake!'},
 {id:'groda',w:'GRODA',say:'g-d-roda, groda',tip:'Låt tungan studsa bakom framtänderna: g-d-roda!'},
 {id:'brod',w:'BRÖD',say:'b-d-röd, bröd',tip:'Mjukt B och ett snabbt D: b-d-röd!'}
];

const TG_PADS=[
 {id:'tda',lbl:'tda – tda – tda'},
 {id:'bda',lbl:'bda – bda – bda'},
 {id:'pda',lbl:'pda – pda – pda'}
];

function playSynthTrill(dur=1.45){
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  const now=ctx.currentTime,car=ctx.createOscillator(),lfo=ctx.createOscillator(),lg=ctx.createGain(),flt=ctx.createBiquadFilter(),env=ctx.createGain();
  car.type='sawtooth';car.frequency.setValueAtTime(145,now);
  lfo.type='sine';lfo.frequency.setValueAtTime(28,now);
  lg.gain.setValueAtTime(38,now);
  flt.type='bandpass';flt.frequency.setValueAtTime(520,now);flt.Q.setValueAtTime(2.4,now);
  env.gain.setValueAtTime(0.001,now);
  env.gain.exponentialRampToValueAtTime(0.14,now+0.08);
  env.gain.setValueAtTime(0.14,now+dur-0.14);
  env.gain.exponentialRampToValueAtTime(0.001,now+dur);
  lfo.connect(lg);lg.connect(car.frequency);
  car.connect(flt);flt.connect(env);env.connect(ctx.destination);
  car.start(now);lfo.start(now);
  car.stop(now+dur+0.02);lfo.stop(now+dur+0.02);
 }catch(e){}
}

function playTongueClick(){
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  [0,0.28,0.56].forEach(off=>{
   const t=ctx.currentTime+off,o=ctx.createOscillator(),g=ctx.createGain();
   o.type='triangle';o.frequency.setValueAtTime(1150,t);o.frequency.exponentialRampToValueAtTime(420,t+0.055);
   g.gain.setValueAtTime(0.18,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.06);
   o.connect(g);g.connect(ctx.destination);
   o.start(t);o.stop(t+0.065);
  });
 }catch(e){}
}

function playWikiTrill(){
 playCustomTg('rullande_r',()=>playSynthTrill(1.5));
}

function playSmackSound(){
 playCustomTg('hastsmack',playTongueClick);
}

function playMotorSound(){
 playCustomTg('motor',()=>playCustomTg('rullande_r',()=>playSynthTrill(1.8)));
}

function hitTgPad(i){
 if(!TG)return;
 TG.pads[i]=1;
 playCustomTg(TG_PADS[i].id,()=>playSynthTrill(.55));
 render();
}

function goTgStep(st){
 if(!TG)return;
 stopTgAudio();
 TG.step=st;
 beep(1);
 render();
}

function setTgTrack(i){
 if(!TG)return;
 TG.ti=i;TG.prog=0;TG.trackDone=false;render();
}

function sayPairCur(){
 if(!TG)return;
 const p=TG.pair;
 say(`${p.a.toLowerCase()} , eller , ${p.w.toLowerCase()} . ${p.q}`);
}

function pickTgPair(idx){
 if(!TG||!TG.pairOpts)return;
 const o=TG.pairOpts[idx];
 if(!o)return;
 TG.pairPick=o.w;
 beep(o.w===TG.pair.a?1:0);
 render();
}

function playSpringCur(){
 if(!TG)return;
 const sp=TG.spring;
 playCustomTg(sp.id,()=>speak(sp.say,1.05,.85));
}

function finishTongue(){
 stopTgAudio();
 TG.done=1;
 S.stars+=2;
 TG.sum=dayInc()+weekInc('tongue');
 save();
 burst();
 beep(1);
 render();
}

function startTongue(ti){
 stopTgAudio();
 ti=ti!==undefined?ti:(S.tgTi||0);
 S.tgTi=ti;save();
 TG={step:0,ti,pads:[0,0,0],prog:0,trackDone:false,dragging:false,pair:TG_PAIRS[rnd(TG_PAIRS.length)],pairPick:null,spring:TG_SPRING[rnd(TG_SPRING.length)],done:0};
 view='tongue';render();
}

function mouthGuideSvg(){
 return`<div style='width:100%;max-width:256px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:#eaf8f5;padding:6px;box-sizing:border-box'>
  <svg viewBox='0 0 240 124' width='220' style='display:block;margin:0 auto' role='img' aria-label='Tungspetsens plats bakom framtänderna'>
   <path d='M48 60 Q48 22 120 22 Q192 22 192 60 Q192 100 120 100 Q48 100 48 60 Z' fill='#f47280' stroke='#be123c' stroke-width='3'/>
   <path d='M62 58 Q120 36 178 58 Q172 92 120 92 Q68 92 62 58 Z' fill='#881337'/>
   <rect x='96' y='30' width='22' height='18' rx='4' fill='#fff'/>
   <rect x='122' y='30' width='22' height='18' rx='4' fill='#fff'/>
   <circle cx='120' cy='52' r='8' fill='#ffd166'/>
   <path d='M86 88 Q120 64 154 88' fill='#fb7185'/>
   <path d='M120 76 V58' stroke='#ffd166' stroke-width='3.5' stroke-linecap='round'/>
   <polygon points='120,53 115,61 125,61' fill='#ffd166'/>
  </svg>
 </div>`;
}

function initTongue(){
 const svg=$('#tgsvg');
 if(!svg||!TG||TG.step!==2||TG.trackDone)return;
 svg.onpointerdown=e=>{
  e.preventDefault();
  const p=svgPt(e,'#tgsvg',300,170);
  if(!p)return;
  const tr=TG_TRACKS[TG.ti],cur=tr.pts[TG.prog];
  if(Math.hypot(p[0]-cur[0],p[1]-cur[1])<=36){TG.dragging=true;if(!S.mute)playMotorSound();return}
  const nx=TG.prog+1;
  if(nx<tr.pts.length&&Math.hypot(p[0]-tr.pts[nx][0],p[1]-tr.pts[nx][1])<=32){
   TG.dragging=true;if(!S.mute)playMotorSound();TG.prog=nx;
   if(TG.prog>=tr.pts.length-1){TG.trackDone=true;TG.dragging=false;beep(1)}
   render();
  }
 };
}

document.addEventListener('pointermove',e=>{
 if(view==='tongue'&&TG&&TG.dragging&&!TG.trackDone){
  const p=svgPt(e,'#tgsvg',300,170);
  if(!p)return;
  const veh=$('#tg-veh');
  if(veh)veh.setAttribute('transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);
  const tr=TG_TRACKS[TG.ti],nx=TG.prog+1;
  if(nx<tr.pts.length&&Math.hypot(p[0]-tr.pts[nx][0],p[1]-tr.pts[nx][1])<=28){
   TG.prog=nx;
   if(TG.prog>=tr.pts.length-1){TG.trackDone=true;TG.dragging=false;beep(1)}
   render();
  }
 }
});

document.addEventListener('pointerup',()=>{
 if(view==='tongue'&&TG&&TG.dragging){TG.dragging=false;render()}
});

function tongueView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(TG.done)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(190,'ok')}</div><h2>Grymt bra tunggympa! +2 ⭐</h2>${TG.sum||''}<p class='small'>Varje gång du leker med tungspetsen blir den starkare!</p><button class='big' onclick='startTongue(${(TG.ti+1)%TG_TRACKS.length})'>Kör en runda till</button></div>`;
 const pct=(TG.step/4)*100;
 if(TG.step===0){
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 1 av 4 • Tungans plats</div>
   <div class='q'>🐴 Hästsmack &amp; R-punkten</div>
   <div class='qtools'><button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button><button onclick='playSmackSound()'>🐴 Hästsmack-ljud</button></div>
   ${mouthGuideSvg()}
   <p style='font-size:17px;margin:6px 0'>Titta på den gula pricken: lyft <b>tungspetsen</b> upp mot lilla åsen precis bakom övre framtänderna. Gör hästsmack: <b>smack, smack!</b></p>
   <button class='big' style='width:100%;margin-top:8px' onclick='goTgStep(1)'>✅ Vi hittade punkten! →</button>
  </div>`;
 }
 if(TG.step===1){
  const allTried=TG.pads.every(Boolean);
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 2 av 4 • Startmotorn</div>
   <div class='q'>🥁 Studsa igång tungspetsen!</div>
   <div class='qtools'><button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button></div>
   <p class='small' style='margin:6px 0'>Tryck på knapparna och säg ljudet snabbt 3 gånger med mjuk tunga!</p>
   ${TG_PADS.map((p,i)=>`<button class='tg-pad ${TG.pads[i]?'done':''}' onclick='hitTgPad(${i})'>${TG.pads[i]?'✅':'🥁'} ${p.lbl}</button>`).join('')}
   <button class='big' style='width:100%;margin-top:10px;${allTried?'':'opacity:.85'}' onclick='goTgStep(2)'>${allTried?'🏍️ Motorn är varm! Till banan →':'Hoppa vidare till motorbanan →'}</button>
  </div>`;
 }
 if(TG.step===2){
  const tr=TG_TRACKS[TG.ti],pts=tr.pts;
  const donePts=pts.slice(0,TG.prog+1).map(p=>p[0]+','+p[1]).join(' ');
  const allPts=pts.map(p=>p[0]+','+p[1]).join(' ');
  const cur=pts[Math.min(TG.prog,pts.length-1)];
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 3 av 4 • Motorbanan</div>
   <div class='q'>Brumma ”rrrrr” hela vägen i mål!</div>
   <div class='qtools'><button onclick='playMotorSound()'>🔊 Motorbrum</button><button onclick='playWikiTrill()'>🔊 Rullande R</button></div>
   <div class='row' style='margin:6px 0'>${TG_TRACKS.map((x,i)=>`<button style='padding:6px 4px;min-height:38px;font-size:15px;${TG.ti===i?'background:var(--acc);color:#fff':''}' onclick='setTgTrack(${i})'>${x.n}</button>`).join('')}</div>
   <div class='sketch' style='max-width:330px'><svg id='tgsvg' viewBox='0 0 300 170' width='100%' style='display:block;touch-action:none;user-select:none'>
    <rect width='300' height='170' rx='16' fill='${tr.bg}'/>
    <polyline points='${allPts}' fill='none' stroke='${tr.road}' stroke-width='18' stroke-linecap='round' stroke-linejoin='round' opacity='.35'/>
    <polyline points='${allPts}' fill='none' stroke='#fff' stroke-width='2.5' stroke-dasharray='7 6' stroke-linecap='round' stroke-linejoin='round'/>
    ${TG.prog>0?`<polyline points='${donePts}' fill='none' stroke='#ef6f9a' stroke-width='10' stroke-linecap='round' stroke-linejoin='round'/>`:''}
    ${pts.map((p,i)=>i===pts.length-1?`<text x='${p[0]}' y='${p[1]+7}' font-size='22' text-anchor='middle'>🏁</text>`:`<circle cx='${p[0]}' cy='${p[1]}' r='6' fill='${i<=TG.prog?'#2e9e5b':'#ffd166'}' stroke='#fff' stroke-width='1.5'/>`).join('')}
    <g id='tg-veh' transform='translate(${cur[0]},${cur[1]})'><circle r='18' fill='#ffd166' stroke='#fff' stroke-width='2.5'/><text y='7' font-size='21' text-anchor='middle'>${tr.icon}</text></g>
   </svg></div>
   <p class='small' style='margin:4px 0'>${TG.trackDone?'🎉 I mål! Vilket härligt motorljud!':'Sätt fingret på '+tr.icon+' och dra längs banan medan du låter som en motor!'}</p>
   <div class='row' style='margin-top:8px'>
    <button onclick='setTgTrack(${TG.ti})'>🔄 Kör igen</button>
    <button class='big' onclick='goTgStep(3)'>Sista steget →</button>
   </div>
  </div>`;
 }
 const p=TG.pair,sp=TG.spring;
 if(!TG.pairOpts)TG.pairOpts=shuf([{w:p.a,v:p.va},{w:p.w,v:p.vw}]);
 return b+`<div class='bar'><i style='width:75%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Steg 4 av 4 • Ljud-detektiven</div>
  <div class='q'>${p.q}</div>
  <div class='qtools'><button onclick='sayPairCur()'>🔊 Lyssna på orden</button><button onclick='playWikiTrill()'>🔊 Rullande R</button></div>
  <div class='opts' style='margin-top:8px'>${TG.pairOpts.map((o,idx)=>{
   const cls=TG.pairPick?(o.w===p.a?'r':TG.pairPick===o.w?'w':''):'';
   return`<button class='tg-pair ${cls}' onclick='pickTgPair(${idx})'>${o.v}<span>${o.w}</span></button>`;
  }).join('')}</div>
  <div class='how' style='margin-top:12px'>
   <p style='margin:2px 0'><b>🗣️ Språngbräde-ordet:</b> Prova att säga</p>
   <div style='font-size:30px;font-weight:600;color:var(--acc);margin:4px 0'>${sp.w}</div>
   <p class='small' style='margin:4px 0'>${sp.tip}</p>
   <button class='small' style='padding:6px 12px;min-height:38px;background:var(--card)' onclick='playSpringCur()'>🔊 Lyssna på studsen</button>
  </div>
  <button class='big' style='width:100%;margin-top:10px' onclick='finishTongue()'>⭐ Klart! Vi övade tillsammans!</button>
 </div>`;
}
CUSTOM_VIEWS.tongue={render:tongueView,init:initTongue};

window.startPop=startPop;
window.sayPopHint=sayPopHint;
window.togglePopPic=togglePopPic;
window.guessPop=guessPop;
window.nextPop=nextPop;
window.startWord=startWord;
window.sayWordCur=sayWordCur;
window.toggleWordHow=toggleWordHow;
window.pickWordTile=pickWordTile;
window.unpickWordSlot=unpickWordSlot;
window.clearWord=clearWord;
window.nextWord=nextWord;
window.startTongue=startTongue;
window.playWikiTrill=playWikiTrill;
window.playSmackSound=playSmackSound;
window.goTgStep=goTgStep;
window.hitTgPad=hitTgPad;
window.setTgTrack=setTgTrack;
window.sayPairCur=sayPairCur;
window.pickTgPair=pickTgPair;
window.playSpringCur=playSpringCur;
window.finishTongue=finishTongue;
})();