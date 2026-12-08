(function(){
const st=document.createElement('style');
st.textContent=`
@keyframes dotPulse{0%,100%{transform:scale(1);opacity:.75}50%{transform:scale(1.42);opacity:.2}}
@keyframes dotShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes dotPop{0%{transform:scale(.85);opacity:0}70%{transform:scale(1.04);opacity:1}100%{transform:scale(1);opacity:1}}
.dot-next-ring{transform-box:fill-box;transform-origin:center;animation:dotPulse 1.35s ease-in-out infinite}
.dot-reveal{transform-box:fill-box;transform-origin:center;animation:dotPop .45s cubic-bezier(.2,1.3,.4,1) forwards}
.dot-shake{animation:dotShake .32s ease-in-out}
.tr-pad{touch-action:none;user-select:none;background:var(--soft);border-radius:20px;border:2.5px solid rgba(47,143,131,.28);overflow:hidden;margin:6px auto;max-width:320px}
.sc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-width:320px;margin:8px auto}
.sc-cell{position:relative;aspect-ratio:1;border-radius:14px;background:var(--card);border:2px solid rgba(47,143,131,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;user-select:none;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.06)}
.sc-cell.treasure{background:#fef3c7;border-color:#f59e0b}
.sc-foil{position:absolute;inset:0;background:linear-gradient(135deg,#94a3b8,#cbd5e1 45%,#64748b);display:flex;align-items:center;justify-content:center;font-size:20px;color:#fff;font-weight:700;transition:opacity .22s ease,transform .22s ease;cursor:pointer}
.sc-foil.gone{opacity:0;transform:scale(1.15);pointer-events:none}
.mem-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:330px;margin:8px auto}
.mem-card{aspect-ratio:1.05;border-radius:16px;border:2.5px solid var(--acc);background:var(--acc);color:#fff;font-size:26px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;min-height:76px;box-shadow:0 3px 0 rgba(35,64,59,.25)}
.mem-card.open{background:var(--card);color:var(--ink,#23403b)}
.mem-card.matched{background:var(--ok);color:#fff;border-color:#1f6e3f;box-shadow:0 3px 0 #1f6e3f}
`;
document.head.appendChild(st);

GAMES.push(
 {k:'dots',t:'🔢 Prickar',fn:'startDots()'},
 {k:'trace',t:'✍️ Rita bokstäver',fn:'startTrace()'},
 {k:'subi',t:'👀 Snabb-öga',fn:'startSubi()'},
 {k:'scale',t:'⚖️ Balansvågen',fn:'startScale()'},
 {k:'scratch',t:'🪙 Skrapkortet',fn:'startScratch()'},
 {k:'mem',t:'🧠 Memory',fn:'startMem()'}
);

let DT=null,TR=null,SB=null,SC=null,SR=null,MM=null,sbT=null,mmT=null;
CLEANUPS.push(()=>{clearTimeout(sbT);clearTimeout(mmT);if(DT)DT.drag=false;if(TR)TR.drag=false;if(SR)SR.drag=false});

/* --- 1. PRICKAR (FLYTANDE DRAG & NY DESIGN) --- */
const DOT_FIGS=[
 {n:'Stjärna',em:'⭐',close:true,stroke:'#f59e0b',fill:'#fde047',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#1e1b4b'/><stop offset='100%' stop-color='#312e81'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>
      <circle cx='42' cy='38' r='2' fill='#fff' opacity='.7'/><circle cx='258' cy='44' r='2.5' fill='#fde047' opacity='.8'/>
      <circle cx='36' cy='168' r='2' fill='#fff' opacity='.6'/><circle cx='262' cy='176' r='2' fill='#fff' opacity='.75'/>
      <circle cx='244' cy='106' r='1.8' fill='#fff' opacity='.6'/><circle cx='54' cy='102' r='1.8' fill='#fde047' opacity='.65'/>`,
  pts:[[150,32],[171,84],[228,88],[184,123],[198,178],[150,146],[102,178],[116,123],[72,88],[129,84]],
  rev:`<circle cx='139' cy='106' r='3.5' fill='#422006'/><circle cx='161' cy='106' r='3.5' fill='#422006'/>
       <path d='M141 118 Q150 127 159 118' stroke='#422006' stroke-width='3' fill='none' stroke-linecap='round'/>
       <circle cx='131' cy='114' r='4.5' fill='#fb7185' opacity='.6'/><circle cx='169' cy='114' r='4.5' fill='#fb7185' opacity='.6'/>`},

 {n:'Hus',em:'🏠',close:true,stroke:'#dc2626',fill:'#fca5a5',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#e0f2fe'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>
      <circle cx='252' cy='40' r='18' fill='#fbbf24'/>
      <path d='M0 176 Q150 164 300 176 V220 H0 Z' fill='#4ade80'/>`,
  pts:[[86,182],[86,110],[54,110],[150,38],[246,110],[214,110],[214,182],[150,182]],
  rev:`<polygon points='54,110 150,38 246,110' fill='#dc2626'/>
       <rect x='136' y='136' width='28' height='46' rx='4' fill='#78350f'/>
       <circle cx='158' cy='160' r='2.5' fill='#fde047'/>
       <rect x='100' y='124' width='24' height='24' rx='4' fill='#e0f2fe' stroke='#78350f' stroke-width='2.5'/>
       <rect x='176' y='124' width='24' height='24' rx='4' fill='#e0f2fe' stroke='#78350f' stroke-width='2.5'/>
       <circle cx='150' cy='80' r='11' fill='#fef08a' stroke='#78350f' stroke-width='2'/>`},

 {n:'Segelbåt',em:'⛵',close:true,stroke:'#0284c7',fill:'#ffffff',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='66%' stop-color='#bae6fd'/><stop offset='66%' stop-color='#38bdf8'/><stop offset='100%' stop-color='#0284c7'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>
      <circle cx='46' cy='40' r='16' fill='#fbbf24'/>
      <path d='M0 158 Q38 150 76 158 T152 158 T228 158 T300 158' stroke='#fff' stroke-width='2.5' fill='none' opacity='.6'/>`,
  pts:[[148,30],[214,124],[148,124],[236,136],[204,176],[96,176],[64,136],[136,124],[136,52]],
  rev:`<path d='M64 136 H236 L204 176 H96 Z' fill='#ef4444'/>
       <polygon points='148,30 214,124 148,124' fill='#fef08a'/>
       <polygon points='136,52 136,124 84,124' fill='#fff'/>
       <circle cx='124' cy='155' r='5' fill='#bae6fd'/><circle cx='150' cy='155' r='5' fill='#bae6fd'/><circle cx='176' cy='155' r='5' fill='#bae6fd'/>`},

 {n:'Hjärta',em:'❤️',close:true,stroke:'#e11d48',fill:'#fb7185',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#fff1f2'/><stop offset='100%' stop-color='#ffe4e6'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>
      <circle cx='48' cy='46' r='6' fill='#fda4af' opacity='.45'/><circle cx='252' cy='52' r='8' fill='#fda4af' opacity='.45'/>
      <circle cx='56' cy='174' r='7' fill='#fda4af' opacity='.45'/><circle cx='244' cy='170' r='5' fill='#fda4af' opacity='.45'/>`,
  pts:[[150,68],[184,38],[226,62],[224,108],[190,150],[150,186],[110,150],[76,108],[74,62],[116,38]],
  rev:`<path d='M104 66 Q116 52 132 58' stroke='#fff' stroke-width='4' fill='none' stroke-linecap='round' opacity='.75'/>
       <circle cx='136' cy='106' r='3.5' fill='#881337'/><circle cx='164' cy='106' r='3.5' fill='#881337'/>
       <path d='M140 120 Q150 130 160 120' stroke='#881337' stroke-width='3' fill='none' stroke-linecap='round'/>`},

 {n:'Glass',em:'🍦',close:true,stroke:'#d97706',fill:'#f9a8d4',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fef3c7'/><stop offset='100%' stop-color='#fde68a'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>`,
  pts:[[106,104],[150,192],[194,104],[204,70],[182,42],[150,32],[118,42],[96,70]],
  rev:`<polygon points='106,104 194,104 150,192' fill='#f59e0b'/>
       <line x1='124' y1='104' x2='162' y2='168' stroke='#b45309' stroke-width='2' opacity='.5'/>
       <line x1='176' y1='104' x2='138' y2='168' stroke='#b45309' stroke-width='2' opacity='.5'/>
       <circle cx='150' cy='24' r='9' fill='#ef4444'/>
       <rect x='132' y='64' width='8' height='3.5' rx='2' transform='rotate(-20 132 64)' fill='#38bdf8'/>
       <rect x='162' y='58' width='8' height='3.5' rx='2' transform='rotate(25 162 58)' fill='#fde047'/>
       <rect x='146' y='80' width='8' height='3.5' rx='2' transform='rotate(10 146 80)' fill='#4ade80'/>`},

 {n:'Raket',em:'🚀',close:true,stroke:'#ef4444',fill:'#f8fafc',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#0f172a'/><stop offset='100%' stop-color='#1e293b'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>
      <circle cx='44' cy='42' r='2' fill='#fff'/><circle cx='252' cy='38' r='2.5' fill='#fde047'/>
      <circle cx='52' cy='150' r='2' fill='#fff'/><circle cx='248' cy='144' r='2' fill='#fff'/>`,
  pts:[[150,24],[184,68],[184,126],[218,166],[176,156],[124,156],[82,166],[116,126],[116,68]],
  rev:`<polygon points='150,24 184,68 116,68' fill='#ef4444'/>
       <polygon points='116,126 82,166 124,156' fill='#ef4444'/>
       <polygon points='184,126 218,166 176,156' fill='#ef4444'/>
       <circle cx='150' cy='102' r='16' fill='#38bdf8' stroke='#1e293b' stroke-width='3'/>
       <polygon points='132,158 168,158 150,198' fill='#f97316'/>
       <polygon points='139,158 161,158 150,184' fill='#fde047'/>`},

 {n:'Krona',em:'👑',close:true,stroke:'#d97706',fill:'#facc15',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#f3e8ff'/><stop offset='100%' stop-color='#e9d5ff'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>`,
  pts:[[68,166],[56,74],[104,114],[150,48],[196,114],[244,74],[232,166],[150,166]],
  rev:`<circle cx='150' cy='134' r='10' fill='#ef4444' stroke='#fff' stroke-width='2'/>
       <circle cx='104' cy='140' r='7.5' fill='#38bdf8' stroke='#fff' stroke-width='1.5'/>
       <circle cx='196' cy='140' r='7.5' fill='#22c55e' stroke='#fff' stroke-width='1.5'/>
       <circle cx='150' cy='44' r='6' fill='#fde047'/><circle cx='56' cy='70' r='5' fill='#fde047'/><circle cx='244' cy='70' r='5' fill='#fde047'/>`},

 {n:'Fisk',em:'🐟',close:true,stroke:'#ea580c',fill:'#fb923c',
  bg:`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='100%' stop-color='#38bdf8'/></linearGradient></defs>
      <rect width='300' height='220' rx='18' fill='url(#dbg)'/>
      <circle cx='44' cy='78' r='5' fill='none' stroke='#fff' stroke-width='2'/>
      <circle cx='34' cy='54' r='3.5' fill='none' stroke='#fff' stroke-width='2'/>`,
  pts:[[60,110],[102,68],[156,64],[198,94],[244,60],[228,110],[244,160],[198,126],[156,156],[102,152]],
  rev:`<circle cx='96' cy='98' r='6' fill='#fff'/><circle cx='94' cy='98' r='3' fill='#1e293b'/>
       <path d='M132 88 Q148 110 132 132' stroke='#fff' stroke-width='3' fill='none' stroke-linecap='round' opacity='.75'/>
       <path d='M156 92 Q170 110 156 128' stroke='#fff' stroke-width='3' fill='none' stroke-linecap='round' opacity='.75'/>`}
];

function startDots(){
 DT={qs:shuf(DOT_FIGS).slice(0,5),k:0,cur:1,done:0,drag:false,fb:null};
 view='dots';render();
}

function advanceDot(idx){
 if(!DT||DT.done)return;
 const fig=DT.qs[DT.k];
 if(idx!==DT.cur){
  const svg=$('#dotsvg');
  if(svg){svg.classList.remove('dot-shake');void svg.offsetWidth;svg.classList.add('dot-shake')}
  beep(0);
  DT.fb=`💛 Börja på nummer ${DT.cur} och dra till ${DT.cur+1}!`;
  render();
  return;
 }
 DT.cur++;
 DT.fb=null;
 beep(1);
 if(DT.cur>=fig.pts.length){
  DT.done=1;
  DT.drag=false;
  S.stars++;save();
  DT.fb=`✅ ${PR[rnd(PR.length)]} Det blev en ${fig.n.toLowerCase()}! +1 ⭐`;
  cvoice(clean(DT.fb),1);
 }
 render();
}

function nextDotFig(){
 DT.k++;DT.cur=1;DT.done=0;DT.drag=false;DT.fb=null;
 if(DT.k>=DT.qs.length){
  DT.sum=dayInc()+weekInc('dots');
  S.stars+=2;save();DT.bonus=1;burst();fanfare(1);
 }
 render();
}

function initDots(){
 const svg=$('#dotsvg');
 if(!svg||!DT||DT.done)return;
 const fig=DT.qs[DT.k];
 svg.onpointerdown=e=>{
  e.preventDefault();
  const p=svgPt(e,'#dotsvg',300,220);
  if(!p)return;
  const prev=fig.pts[DT.cur-1],nxt=fig.pts[DT.cur];
  if(Math.hypot(p[0]-nxt[0],p[1]-nxt[1])<=26){
   DT.drag=true;
   advanceDot(DT.cur);
   return;
  }
  if(Math.hypot(p[0]-prev[0],p[1]-prev[1])<=32){
   DT.drag=true;
   const live=$('#dot-live');
   if(live){live.setAttribute('x2',p[0].toFixed(1));live.setAttribute('y2',p[1].toFixed(1));live.style.opacity='1'}
   return;
  }
  for(let i=0;i<fig.pts.length;i++){
   if(Math.hypot(p[0]-fig.pts[i][0],p[1]-fig.pts[i][1])<=22){
    advanceDot(i);
    return;
   }
  }
 };
}

document.addEventListener('pointermove',e=>{
 if(view==='dots'&&DT&&DT.drag&&!DT.done){
  const p=svgPt(e,'#dotsvg',300,220);
  if(!p)return;
  const fig=DT.qs[DT.k],prev=fig.pts[DT.cur-1],nxt=fig.pts[DT.cur];
  const live=$('#dot-live');
  if(live){
   live.setAttribute('x1',prev[0]);live.setAttribute('y1',prev[1]);
   live.setAttribute('x2',p[0].toFixed(1));live.setAttribute('y2',p[1].toFixed(1));
   live.style.opacity='1';
  }
  if(nxt&&Math.hypot(p[0]-nxt[0],p[1]-nxt[1])<=24){
   advanceDot(DT.cur);
  }
 }
 if(view==='trace'&&TR&&TR.drag){
  const p=svgPt(e,'#trsvg',260,220);
  if(!p)return;
  TR.curPts.push([Math.round(p[0]),Math.round(p[1])]);
  const pl=$('#tr-cur');
  if(pl)pl.setAttribute('points',TR.curPts.map(x=>x[0]+','+x[1]).join(' '));
 }
 if(view==='scratch'&&SR&&SR.drag){
  const el=document.elementFromPoint(e.clientX,e.clientY);
  if(el&&el.dataset&&el.dataset.sc!==undefined)scratchCell(Number(el.dataset.sc));
 }
});

document.addEventListener('pointerup',()=>{
 if(view==='dots'&&DT&&DT.drag){
  DT.drag=false;
  const live=$('#dot-live');
  if(live)live.style.opacity='0';
 }
 if(view==='trace'&&TR&&TR.drag){
  TR.drag=false;
  if(TR.curPts.length>1)TR.strokes.push(TR.curPts);
  TR.curPts=[];
  render();
 }
 if(view==='scratch'&&SR&&SR.drag)SR.drag=false;
});

function dotsView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(DT.k>=DT.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla ${DT.qs.length} prickbilder klara!</h2>${DT.sum||''}${DT.bonus?'<p>🎉 Alla figurer avtäckta! +2 extra ⭐</p>':''}<button class='big' onclick='startDots()'>Rita fler prickbilder</button></div>`;
 const fig=DT.qs[DT.k],pts=fig.pts;
 const allPoly=pts.map(p=>p[0]+','+p[1]).join(' ');
 const donePts=pts.slice(0,DT.cur).map(p=>p[0]+','+p[1]).join(' ');
 const lastPt=pts[DT.cur-1];
 const shapeLayer=DT.done
  ?`<g class='dot-reveal'><polygon points='${allPoly}' fill='${fig.fill}' stroke='${fig.stroke}' stroke-width='6' stroke-linejoin='round'/>${fig.rev||''}</g>`
  :`<polygon points='${allPoly}' fill='none' stroke='rgba(100,116,139,.25)' stroke-width='3' stroke-dasharray='6 6' stroke-linejoin='round'/>
    ${DT.cur>1?`<polyline points='${donePts}' fill='none' stroke='${fig.stroke}' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>`:''}
    <line id='dot-live' x1='${lastPt[0]}' y1='${lastPt[1]}' x2='${lastPt[0]}' y2='${lastPt[1]}' stroke='#fbbf24' stroke-width='6' stroke-linecap='round' style='opacity:0;pointer-events:none'/>`;
 const dotsSvg=pts.map((p,i)=>{
  const done=DT.done||i<DT.cur,isNext=!DT.done&&i===DT.cur;
  const r=DT.done?7:isNext?15:12;
  const fill=done?'#22c55e':isNext?'#ffd166':'#ffffff';
  const stroke=done?'#15803d':isNext?'#d97706':'#475569';
  return`<g style='cursor:pointer'>
   ${isNext?`<circle class='dot-next-ring' cx='${p[0]}' cy='${p[1]}' r='20' fill='none' stroke='#fbbf24' stroke-width='3'/>`:''}
   <circle cx='${p[0]}' cy='${p[1]}' r='${r}' fill='${fill}' stroke='${stroke}' stroke-width='2.5'/>
   ${DT.done?'':`<text x='${p[0]}' y='${p[1]+4.5}' font-size='${isNext?13:11}' font-weight='700' text-anchor='middle' fill='${done?'#fff':'#1e293b'}'>${i+1}</text>`}
  </g>`;
 }).join('');
 return b+`<div class='bar'><i style='width:${DT.k/DT.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Figur ${DT.k+1} av ${DT.qs.length} • ${DT.done?fig.em+' '+fig.n:'Hemlig figur'}</div>
  <div class='q'>${DT.done?`Tadaa! En ${fig.n.toLowerCase()}!`:`Dra från ${DT.cur} till ${DT.cur+1} (upp till ${pts.length})`}</div>
  <div style='max-width:330px;margin:6px auto;border-radius:20px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.1)'>
   <svg id='dotsvg' viewBox='0 0 300 220' width='100%' style='display:block;touch-action:none;user-select:none'>
    ${fig.bg}
    ${shapeLayer}
    ${dotsSvg}
   </svg>
  </div>
  ${DT.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:6px'>${avStage(70,DT.done?'ok':'bad')}<p class='q' style='margin:0;font-size:18px'>${DT.fb}</p></div>`:`<p class='small' style='margin:4px 0'>Håll fingret på <b>${DT.cur}</b> och dra hela vägen längs siffrorna!</p>`}
  ${DT.done?`<button class='big' style='width:100%;margin-top:8px' onclick='nextDotFig()'>Nästa figur →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.dots={render:dotsView,init:initDots};

/* --- 2. RITA BOKSTÄVER --- */
function startTrace(){
 TR={qs:shuf(AL).slice(0,5),k:0,strokes:[],curPts:[],drag:false,done:0};
 view='trace';render();
}
function clearTrace(){
 if(!TR)return;
 TR.strokes=[];TR.curPts=[];render();
}
function finishTraceLetter(){
 if(!TR||TR.done)return;
 TR.done=1;S.stars++;save();beep(1);render();
}
function nextTrace(){
 TR.k++;TR.strokes=[];TR.curPts=[];TR.done=0;
 if(TR.k>=TR.qs.length){
  TR.sum=dayInc()+weekInc('trace');
  S.stars+=2;save();TR.bonus=1;burst();fanfare(1);
 }
 render();
}
function initTrace(){
 const svg=$('#trsvg');
 if(!svg||!TR)return;
 svg.onpointerdown=e=>{
  e.preventDefault();
  const p=svgPt(e,'#trsvg',260,220);
  if(!p)return;
  TR.drag=true;
  TR.curPts=[[Math.round(p[0]),Math.round(p[1])]];
 };
}
function traceView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(TR.k>=TR.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla ${TR.qs.length} bokstäver ritade!</h2>${TR.sum||''}${TR.bonus?'<p>🎉 Snyggt skrivet! +2 extra ⭐</p>':''}<button class='big' onclick='startTrace()'>Rita fler bokstäver</button></div>`;
 const ch=TR.qs[TR.k],pair=ch+ch.toLowerCase();
 const lines=TR.strokes.map(st=>`<polyline points='${st.map(p=>p[0]+','+p[1]).join(' ')}' fill='none' stroke='var(--acc)' stroke-width='11' stroke-linecap='round' stroke-linejoin='round'/>`).join('');
 return b+`<div class='bar'><i style='width:${TR.k/TR.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Bokstav ${TR.k+1} av ${TR.qs.length}</div>
  <div class='q'>Följ bokstäverna med fingret: <b>${pair}</b></div>
  <div class='qtools'><button onclick='say("${ch.toLowerCase()}")'>🔊 Lyssna på ljudet</button><button onclick='clearTrace()'>🔄 Sudda</button></div>
  <div class='tr-pad'><svg id='trsvg' viewBox='0 0 260 220' width='100%' style='display:block'>
   <line x1='16' y1='52' x2='244' y2='52' stroke='#cbd5e1' stroke-width='2'/>
   <line x1='16' y1='110' x2='244' y2='110' stroke='#94a3b8' stroke-width='2' stroke-dasharray='6 6'/>
   <line x1='16' y1='168' x2='244' y2='168' stroke='#cbd5e1' stroke-width='2'/>
   <text x='130' y='162' font-size='134' font-weight='700' text-anchor='middle' fill='none' stroke='#94a3b8' stroke-width='2.5' stroke-dasharray='6 5'>${pair}</text>
   ${lines}
   <polyline id='tr-cur' points='' fill='none' stroke='var(--pink)' stroke-width='11' stroke-linecap='round' stroke-linejoin='round'/>
  </svg></div>
  ${!TR.done?`<button class='big' style='width:100%;margin-top:8px;${TR.strokes.length?'':'opacity:.6'}' onclick='finishTraceLetter()'>⭐ Klar med ${pair}! (+1 ⭐)</button>`:`<p class='q'>✅ Snyggt ritat! +1 ⭐</p><button class='big' style='width:100%' onclick='nextTrace()'>Nästa bokstav →</button>`}
 </div>`;
}
CUSTOM_VIEWS.trace={render:traceView,init:initTrace};

/* --- 3. SNABB-ÖGA (SUBITISERING) --- */
function subiPattern(n){
 const P={
  1:[[130,65]],
  2:[[95,65],[165,65]],
  3:[[85,85],[130,45],[175,85]],
  4:[[95,42],[165,42],[95,88],[165,88]],
  5:[[90,40],[170,40],[130,65],[90,90],[170,90]],
  6:[[85,42],[130,42],[175,42],[85,88],[130,88],[175,88]],
  7:[[85,42],[130,42],[175,42],[85,88],[130,88],[175,88],[130,18]],
  8:[[75,42],[112,42],[148,42],[185,42],[75,88],[112,88],[148,88],[185,88]],
  9:[[70,42],[100,42],[130,42],[160,42],[190,42],[70,88],[100,88],[130,88],[160,88]],
  10:[[70,42],[100,42],[130,42],[160,42],[190,42],[70,88],[100,88],[130,88],[160,88],[190,88]]
 }[n]||[];
 const cols=['#ef4444','#3b82f6','#22c55e','#f59e0b','#a855f7'];
 const c=cols[n%cols.length];
 return`<svg viewBox='0 0 260 130' width='250' style='display:block;margin:6px auto;background:var(--soft);border-radius:18px;border:2.5px solid var(--acc)' role='img' aria-label='${n} prickar'>
  ${n>=6?`<rect x='50' y='24' width='160' height='36' rx='10' fill='none' stroke='rgba(47,143,131,.25)' stroke-width='2' stroke-dasharray='4 4'/>`:''}
  ${P.map(([x,y])=>`<circle cx='${x}' cy='${y}' r='12' fill='${c}' stroke='#fff' stroke-width='2'/>`).join('')}
 </svg>`;
}
function startSubi(){
 clearTimeout(sbT);
 const qs=Array.from({length:5},()=>{
  const n=2+rnd(9);
  const o=new Set([n]);
  for(const d of shuf([1,-1,2,-2,3]))if(o.size<4&&n+d>=1&&n+d<=12)o.add(n+d);
  return{n,o:shuf([...o]),show:true,pick:null,done:0,tries:0,showHow:false};
 });
 SB={qs,k:0,firstTry:0};
 view='subi';render();
 sbT=setTimeout(()=>{if(view==='subi'&&SB&&SB.qs[0]){SB.qs[0].show=false;render()}},1250);
}
function flashSubi(){
 if(!SB||!SB.qs[SB.k])return;
 clearTimeout(sbT);
 SB.qs[SB.k].show=true;render();
 sbT=setTimeout(()=>{if(view==='subi'&&SB&&SB.qs[SB.k]){SB.qs[SB.k].show=false;render()}},1150);
}
function pickSubi(val){
 if(!SB)return;
 const q=SB.qs[SB.k];
 if(!q||q.done)return;
 q.pick=val;
 if(val===q.n){
  q.done=1;q.show=true;
  if(q.tries===0)SB.firstTry++;
  S.stars++;save();
  q.fb=`✅ ${PR[rnd(PR.length)]} Det var ${q.n}! +1 ⭐`;
  cvoice(clean(q.fb),1);
 }else{
  q.tries++;beep(0);
  q.fb='💛 Inte riktigt! Tryck på ”Visa blinket igen” och leta efter grupper om 2, 3 eller 5.';
 }
 render();
}
function nextSubi(){
 clearTimeout(sbT);
 SB.k++;
 if(SB.k>=SB.qs.length){
  SB.sum=dayInc()+weekInc('subi');
  if(SB.firstTry===SB.qs.length){S.stars+=2;save();SB.bonus=1;burst();fanfare(1)}
 }else{
  sbT=setTimeout(()=>{if(view==='subi'&&SB&&SB.qs[SB.k]){SB.qs[SB.k].show=false;render()}},1250);
 }
 render();
}
function subiView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(SB.k>=SB.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Snabb-öga klart!</h2>${SB.sum||''}${SB.bonus?'<p>🎉 Alla på första försöket! +2 extra ⭐</p>':''}<button class='big' onclick='startSubi()'>Spela igen</button></div>`;
 const q=SB.qs[SB.k];
 const hintTx=q.n<=5?`Se tärningsmönstret direkt utan att peka och räkna en och en!`:`Översta raden har <b>5</b> prickar, och under ligger <b>${q.n-5}</b> till → 5 + ${q.n-5} = <b>${q.n}</b>.`;
 return b+`<div class='bar'><i style='width:${SB.k/SB.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Snabb-öga • ${SB.k+1} av ${SB.qs.length}</div>
  <div class='q'>Hur många prickar såg du?</div>
  <div class='qtools'><button onclick='flashSubi()'>👁️ Visa blinket igen</button><button onclick='SB.qs[SB.k].showHow=!SB.qs[SB.k].showHow;render()'>💡 Visa hur</button></div>
  ${q.show?subiPattern(q.n):`<div style='width:250px;height:130px;margin:6px auto;border-radius:18px;background:var(--soft);border:2.5px dashed var(--acc);display:flex;align-items:center;justify-content:center;font-size:42px'>👀</div>`}
  <div class='opts'>${q.o.map(v=>`<button class='${q.done&&v===q.n?'r':(q.pick===v&&v!==q.n?'w':'')}' onclick='pickSubi(${v})'>${v}</button>`).join('')}</div>
  ${q.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(72,q.done?'ok':'bad')}<p class='q' style='margin:0;font-size:18px'>${q.fb}</p></div>`:''}
  ${q.showHow?`<div class='how'>${subiPattern(q.n)}<p>${hintTx}</p></div>`:''}
  ${q.done?`<button class='big' style='width:100%;margin-top:8px' onclick='nextSubi()'>Nästa →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.subi={render:subiView};

/* --- 4. BALANSVÅGEN (LIKHETSTECKNET) --- */
function scaleSvg(lTxt,rTxt,balanced){
 const tilt=balanced?0:-7;
 return`<svg viewBox='0 0 280 124' width='270' style='display:block;margin:4px auto' role='img' aria-label='Balansvåg ${lTxt} lika med ${rTxt}'>
  <polygon points='140,36 116,112 164,112' fill='var(--acc)'/>
  <rect x='96' y='108' width='88' height='10' rx='5' fill='#1e293b'/>
  <g transform='rotate(${tilt} 140 42)'>
   <line x1='46' y1='42' x2='234' y2='42' stroke='#475569' stroke-width='5' stroke-linecap='round'/>
   <rect x='14' y='52' width='76' height='34' rx='10' fill='var(--card)' stroke='var(--acc)' stroke-width='2.5'/>
   <text x='52' y='74' font-size='16' font-weight='700' text-anchor='middle' fill='currentColor'>${lTxt}</text>
   <rect x='190' y='52' width='76' height='34' rx='10' fill='${balanced?'var(--ok)':'var(--sun)'}' stroke='${balanced?'#15803d':'#c98a00'}' stroke-width='2.5'/>
   <text x='228' y='74' font-size='16' font-weight='700' text-anchor='middle' fill='${balanced?'#fff':'#4a3600'}'>${rTxt}</text>
  </g>
  <circle cx='140' cy='42' r='8' fill='var(--sun)' stroke='#475569' stroke-width='2'/>
 </svg>`;
}
function startScale(){
 const qs=Array.from({length:5},()=>{
  const a=2+rnd(6),b=2+rnd(6),tot=a+b;
  let c=1+rnd(tot-2);if(c===a)c=Math.max(1,c-1);
  const ans=tot-c;
  const o=new Set([ans]);
  for(const d of shuf([1,-1,2,-2,3]))if(o.size<4&&ans+d>=1)o.add(ans+d);
  return{a,b,c,tot,ans,o:shuf([...o]),pick:null,done:0,tries:0,showHow:false};
 });
 SC={qs,k:0,firstTry:0};
 view='scale';render();
}
function pickScale(v){
 if(!SC)return;
 const q=SC.qs[SC.k];
 if(!q||q.done)return;
 q.pick=v;
 if(v===q.ans){
  q.done=1;
  if(q.tries===0)SC.firstTry++;
  S.stars++;save();
  q.fb=`✅ ${PR[rnd(PR.length)]} ${q.a} + ${q.b} = ${q.c} + ${q.ans} (båda blir ${q.tot})! +1 ⭐`;
  cvoice(clean(q.fb),1);
 }else{
  q.tries++;beep(0);
  q.fb=`💛 Vågen väger inte jämnt än! Vänstra sidan blir ${q.tot}.`;
 }
 render();
}
function nextScale(){
 SC.k++;
 if(SC.k>=SC.qs.length){
  SC.sum=dayInc()+weekInc('scale');
  if(SC.firstTry===SC.qs.length){S.stars+=2;save();SC.bonus=1;burst();fanfare(1)}
 }
 render();
}
function scaleView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(SC.k>=SC.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Balansvågen klarad!</h2>${SC.sum||''}${SC.bonus?'<p>🎉 Alla på första försöket! +2 extra ⭐</p>':''}<button class='big' onclick='startScale()'>Spela igen</button></div>`;
 const q=SC.qs[SC.k];
 return b+`<div class='bar'><i style='width:${SC.k/SC.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Balansvågen • ${SC.k+1} av ${SC.qs.length}</div>
  <div class='q'>Gör vågen helt rak! Vilket tal saknas?</div>
  <div class='qtools'><button onclick='SC.qs[SC.k].showHow=!SC.qs[SC.k].showHow;render()'>💡 Visa hur</button></div>
  ${scaleSvg(`${q.a} + ${q.b}`,`${q.c} + ${q.done?q.ans:'?'}`,!!q.done)}
  <div style='font-size:24px;font-weight:700;margin:4px 0'>${q.a} + ${q.b} = ${q.c} + ${q.done?q.ans:'?'}</div>
  <div class='opts'>${q.o.map(v=>`<button class='${q.done&&v===q.ans?'r':(q.pick===v&&v!==q.ans?'w':'')}' onclick='pickScale(${v})'>${v}</button>`).join('')}</div>
  ${q.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(72,q.done?'ok':'bad')}<p class='q' style='margin:0;font-size:18px'>${q.fb}</p></div>`:''}
  ${q.showHow?`<div class='how'><p>Likhetstecknet (<b>=</b>) betyder att båda sidor väger lika mycket.<br>Vänster sida är <b>${q.a} + ${q.b} = ${q.tot}</b>. Då måste höger sida också bli <b>${q.tot}</b>: ${q.c} + <b>${q.done?q.ans:'?'}</b> = ${q.tot}.</p></div>`:''}
  ${q.done?`<button class='big' style='width:100%;margin-top:8px' onclick='nextScale()'>Nästa →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.scale={render:scaleView};

/* --- 5. SKRAPKORTET (4x4 MED UTSPRIDDA SKATTER) --- */
const SCRATCH_ITEMS=[
 ['SOL','☀️'],['MÅNE','🌙'],['RÄV','🦊'],['FISK','🐟'],['BÅT','⛵'],['ÄPPLE','🍎'],
 ['KATT','🐱'],['HUND','🐶'],['GRODA','🐸'],['MOLN','☁️'],['BUSS','🚌'],['TRÄD','🌳'],
 ['DRAKE','🐉'],['BRÖD','🍞'],['ROS','🌹'],['GRIS','🐷'],['RAKET','🚀'],['BOK','📖']
];
function startScratch(){
 const picks=shuf(SCRATCH_ITEMS).slice(0,13).map(([w,em])=>({w,em,tr:0}));
 const treasures=[0,1,2].map(()=>({w:'SKATT!',em:'💎',tr:1}));
 SR={cells:shuf([...picks,...treasures]).map(x=>({...x,rev:0})),found:0,drag:false,done:0};
 view='scratch';render();
}
function scratchCell(idx){
 if(!SR||!SR.cells[idx]||SR.cells[idx].rev)return;
 const c=SR.cells[idx];
 c.rev=1;
 if(c.tr){
  SR.found++;S.stars++;save();beep(1);
  say('Skatt! Plus en stjärna!');
  if(SR.found>=3&&!SR.done){
   SR.done=1;
   SR.sum=dayInc()+weekInc('scratch');
   save();burst();fanfare(1);
  }
 }else{
  beep(1);
  say(c.w.toLowerCase());
 }
 render();
}
function initScratch(){
 const g=$('#scgrid');
 if(!g||!SR)return;
 g.onpointerdown=e=>{
  SR.drag=true;
  const el=document.elementFromPoint(e.clientX,e.clientY);
  if(el&&el.dataset&&el.dataset.sc!==undefined)scratchCell(Number(el.dataset.sc));
 };
}
function scratchView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 return b+`<div class='card' style='text-align:center'>
  <div class='tag'>Skrapkortet • ${SR.found} av 3 skatter hittade</div>
  <div class='q'>Skrapa med fingret och hitta de 3 diamanterna!</div>
  <div id='scgrid' class='sc-grid'>${SR.cells.map((c,i)=>`<div class='sc-cell ${c.tr?'treasure':''}'><div style='font-size:28px;line-height:1'>${c.em}</div><div style='font-size:12px;font-weight:700;margin-top:3px'>${c.w}</div><div class='sc-foil ${c.rev?'gone':''}' data-sc='${i}'>?</div></div>`).join('')}</div>
  ${SR.done?`<div style='margin-top:8px'>${avStage(120,'ok')}<h3>🎉 Alla 3 diamanter hittade!</h3>${SR.sum||''}<button class='big' onclick='startScratch()'>Nytt skrapkort</button></div>`:`<p class='small'>Dra fingret över rutorna för att skrapa bort folien och läsa orden!</p>`}
 </div>`;
}
CUSTOM_VIEWS.scratch={render:scratchView,init:initScratch};

/* --- 6. MEMORY --- */
function startMem(){
 const pairs=shuf(SCRATCH_ITEMS).slice(0,6);
 const deck=[];
 pairs.forEach(([w,em],id)=>{
  deck.push({id,kind:'em',txt:em,say:w.toLowerCase(),open:0,ok:0});
  deck.push({id,kind:'w',txt:w,say:w.toLowerCase(),open:0,ok:0});
 });
 MM={cards:shuf(deck),open:[],lock:false,pairs:0,moves:0};
 view='mem';render();
}
function flipMem(idx){
 if(!MM||MM.lock)return;
 const c=MM.cards[idx];
 if(!c||c.open||c.ok)return;
 c.open=1;MM.open.push(idx);
 say(c.say);
 if(MM.open.length===2){
  MM.moves++;MM.lock=true;
  const[i1,i2]=MM.open,c1=MM.cards[i1],c2=MM.cards[i2];
  if(c1.id===c2.id){
   c1.ok=c2.ok=1;MM.open=[];MM.lock=false;MM.pairs++;
   S.stars++;save();beep(1);
   if(MM.pairs===6){
    MM.sum=dayInc()+weekInc('mem');
    S.stars+=2;save();burst();fanfare(1);
   }
  }else{
   beep(0);
   mmT=setTimeout(()=>{c1.open=c2.open=0;MM.open=[];MM.lock=false;render()},950);
  }
 }
 render();
}
function memView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(MM.pairs===6)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla 6 par hittade på ${MM.moves} drag!</h2>${MM.sum||''}<p>🎉 +2 extra ⭐ för full omgång!</p><button class='big' onclick='startMem()'>Spela Memory igen</button></div>`;
 return b+`<div class='card' style='text-align:center'>
  <div class='tag'>Memory • ${MM.pairs} av 6 par</div>
  <div class='q'>Para ihop bild och ord!</div>
  <div class='mem-grid'>${MM.cards.map((c,i)=>{
   const show=c.open||c.ok;
   return`<button class='mem-card ${c.ok?'matched':c.open?'open':''}' onclick='flipMem(${i})'>${show?`<span style='font-size:${c.kind==='em'?'34px':'17px'}'>${c.txt}</span>`:'🐾'}</button>`;
  }).join('')}</div>
 </div>`;
}
CUSTOM_VIEWS.mem={render:memView};

window.startDots=startDots;
window.nextDotFig=nextDotFig;
window.startTrace=startTrace;
window.clearTrace=clearTrace;
window.finishTraceLetter=finishTraceLetter;
window.nextTrace=nextTrace;
window.startSubi=startSubi;
window.flashSubi=flashSubi;
window.pickSubi=pickSubi;
window.nextSubi=nextSubi;
window.startScale=startScale;
window.pickScale=pickScale;
window.nextScale=nextScale;
window.startScratch=startScratch;
window.startMem=startMem;
window.flipMem=flipMem;
})();
