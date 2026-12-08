(function(){
const st=document.createElement('style');
st.textContent=`
@keyframes dotPulse{0%,100%{transform:scale(1);opacity:.78}50%{transform:scale(1.42);opacity:.18}}
@keyframes dotPop{0%{transform:scale(.84);opacity:0}68%{transform:scale(1.04);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes dotRock{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes dotShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.dot-pulse{transform-box:fill-box;transform-origin:center;animation:dotPulse 1.3s ease-in-out infinite}
.dot-pop{transform-box:fill-box;transform-origin:center;animation:dotPop .48s cubic-bezier(.2,1.35,.4,1) forwards}
.dot-rock{transform-box:fill-box;transform-origin:center;animation:dotRock 2.4s ease-in-out infinite}
.dot-bad{transform-box:fill-box;transform-origin:center;animation:dotShake .32s ease-in-out}
.sc-wrap{position:relative;width:244px;height:244px;margin:10px auto;border-radius:22px;background:var(--soft);border:3px solid var(--acc);overflow:hidden;touch-action:none;user-select:none}
.sc-secret{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--ink)}
.sc-grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:2px;padding:3px}
.sc-cell{background:linear-gradient(135deg,#ffd166,#f4a261);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:18px;color:#7a4e00;cursor:pointer;transition:transform .2s,opacity .22s;box-shadow:inset 0 2px 3px rgba(255,255,255,.65)}
.sc-cell.open{opacity:0;transform:scale(.55);pointer-events:none}
.mem-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.mem-card{aspect-ratio:1/1;border-radius:16px;font-size:21px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:4px;text-align:center;background:var(--acc);color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.15);transition:transform .2s,background .2s}
.mem-card.open{background:var(--soft);color:var(--ink);border:2.5px solid var(--acc);transform:scale(1.02)}
.mem-card.ok{background:var(--ok);color:#fff;border:2.5px solid var(--ok)}
`;
document.head.appendChild(st);
})();

GAMES.push(
 {k:'dots',t:'⭐ Prickar',fn:'startDots()'},
 {k:'trace',t:'✏️ Rita bokstäver',fn:'startTrace()'},
 {k:'sub',t:'👀 Snabb-öga',fn:'startSub()'},
 {k:'bal',t:'⚖️ Balansvågen',fn:'startBal()'},
 {k:'scratch',t:'🎟️ Skrapkortet',fn:'startScratch()'},
 {k:'mem',t:'🃏 Memory',fn:'startMem()'}
);

let D=null,T=null,Z=null,B=null,SC=null,ME=null;
let ZT,MT,TA,CV,cx,pen=false,fp=null;
const TS=320;

CLEANUPS.push(()=>{clearTimeout(ZT);clearTimeout(MT);cancelAnimationFrame(TA);if(D)D.dragging=false});

function playDotNote(step){
 if(S.mute)return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return beep(1);
  const ctx=new C(),now=ctx.currentTime,osc=ctx.createOscillator(),g=ctx.createGain();
  const freqs=[523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];
  osc.type='triangle';
  osc.frequency.setValueAtTime(freqs[step%freqs.length],now);
  g.gain.setValueAtTime(0.001,now);
  g.gain.exponentialRampToValueAtTime(0.18,now+0.02);
  g.gain.exponentialRampToValueAtTime(0.001,now+0.22);
  osc.connect(g);g.connect(ctx.destination);
  osc.start(now);osc.stop(now+0.24);
  setTimeout(()=>{try{ctx.close()}catch(e){}},300);
 }catch(e){beep(1)}
}

/* --- 1. PRICK-TILL-PRICK (FLYTANDE RITNING & NY ILLUSTRATION) --- */
const DOT_SHAPES=[
 {id:'santa',n:'🎅 Tomte',bg:'snow',anim:'dot-pop',
  pts:[[156,42],[112,76],[88,112],[80,148],[92,194],[120,232],[150,248],[180,232],[208,194],[220,148],[212,112],[188,76]],
  fullSvg:`
   <ellipse cx='150' cy='256' rx='66' ry='12' fill='rgba(30,58,95,.14)'/>
   <path d='M92 120 Q96 58 154 44 Q188 38 206 66 Q186 72 184 96 L212 118 Z' fill='#e63946' stroke='#9e1924' stroke-width='3.5' stroke-linejoin='round'/>
   <path d='M104 106 Q116 68 156 54' stroke='#ff7580' stroke-width='5' fill='none' stroke-linecap='round' opacity='.65'/>
   <circle cx='208' cy='68' r='14' fill='#ffffff' stroke='#cbd5e1' stroke-width='2.5'/>
   <path d='M82 142 Q72 178 96 212 Q122 246 150 250 Q178 246 204 212 Q228 178 218 142 Z' fill='#ffffff' stroke='#cbd5e1' stroke-width='3.5' stroke-linejoin='round'/>
   <path d='M102 186 Q126 204 150 188 Q174 204 198 186' stroke='#e2e8f0' stroke-width='3' fill='none' stroke-linecap='round'/>
   <path d='M114 214 Q150 232 186 214' stroke='#e2e8f0' stroke-width='3' fill='none' stroke-linecap='round'/>
   <ellipse cx='150' cy='140' rx='48' ry='32' fill='#fbd3b6' stroke='#d49b76' stroke-width='2.5'/>
   <g fill='#ffffff' stroke='#cbd5e1' stroke-width='2.5'>
    <circle cx='92' cy='112' r='13'/><circle cx='114' cy='108' r='14'/><circle cx='138' cy='106' r='15'/>
    <circle cx='162' cy='106' r='15'/><circle cx='186' cy='108' r='14'/><circle cx='208' cy='112' r='13'/>
   </g>
   <rect x='92' y='100' width='116' height='18' rx='9' fill='#ffffff'/>
   <path d='M124 123 Q133 118 141 123' stroke='#78350f' stroke-width='2.5' fill='none' stroke-linecap='round'/>
   <path d='M159 123 Q167 118 176 123' stroke='#78350f' stroke-width='2.5' fill='none' stroke-linecap='round'/>
   <circle cx='133' cy='133' r='4.5' fill='#2b1d12'/><circle cx='134.5' cy='131.5' r='1.6' fill='#fff'/>
   <circle cx='167' cy='133' r='4.5' fill='#2b1d12'/><circle cx='168.5' cy='131.5' r='1.6' fill='#fff'/>
   <ellipse cx='118' cy='145' rx='8' ry='5' fill='#fb7185' opacity='.55'/>
   <ellipse cx='182' cy='145' rx='8' ry='5' fill='#fb7185' opacity='.55'/>
   <path d='M150 150 Q126 144 106 160 Q124 176 150 162 Q176 176 194 160 Q174 144 150 150 Z' fill='#ffffff' stroke='#cbd5e1' stroke-width='2.5' stroke-linejoin='round'/>
   <ellipse cx='150' cy='146' rx='8.5' ry='6.5' fill='#ef4444' stroke='#b91c1c' stroke-width='1.5'/>
   <circle cx='147' cy='144' r='2.2' fill='#fca5a5'/>`},

 {id:'star',n:'⭐ Stjärna',bg:'sky',anim:'dot-pop',
  pts:Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?50:108;return[Math.round(150+r*Math.cos(a)),Math.round(155+r*Math.sin(a))]}),
  fullSvg:`
   <defs><radialGradient id='starg' cx='40%' cy='35%' r='65%'><stop offset='0%' stop-color='#fef08a'/><stop offset='60%' stop-color='#facc15'/><stop offset='100%' stop-color='#eab308'/></radialGradient></defs>
   <polygon points='${Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?50:108;return`${Math.round(150+r*Math.cos(a))},${Math.round(155+r*Math.sin(a))}`}).join(' ')}' fill='url(#starg)' stroke='#ca8a04' stroke-width='4' stroke-linejoin='round'/>
   <circle cx='137' cy='148' r='4.8' fill='#2b1d12'/><circle cx='138.8' cy='146.2' r='1.7' fill='#fff'/>
   <circle cx='163' cy='148' r='4.8' fill='#2b1d12'/><circle cx='164.8' cy='146.2' r='1.7' fill='#fff'/>
   <path d='M140 163 Q150 175 160 163' stroke='#2b1d12' stroke-width='3' fill='none' stroke-linecap='round'/>
   <ellipse cx='128' cy='158' rx='6.5' ry='4' fill='#fb7185' opacity='.75'/>
   <ellipse cx='172' cy='158' rx='6.5' ry='4' fill='#fb7185' opacity='.75'/>`},

 {id:'capy',n:'🦫 Capybara',bg:'meadow',anim:'dot-pop',
  pts:[[56,146],[96,116],[144,106],[160,76],[192,76],[232,94],[230,126],[196,136],[192,216],[168,216],[158,178],[98,178],[88,216],[64,216]],
  fullSvg:`
   <ellipse cx='144' cy='220' rx='82' ry='10' fill='rgba(20,83,45,.16)'/>
   <path d='M64 216 L60 150 Q62 114 142 106 L158 76 Q194 72 232 94 Q238 118 224 132 L196 138 L192 216 H168 L158 178 H98 L88 216 Z' fill='#c69359' stroke='#784b22' stroke-width='3.5' stroke-linejoin='round'/>
   <circle cx='158' cy='82' r='9' fill='#8c5d32' stroke='#784b22' stroke-width='2'/>
   <ellipse cx='216' cy='112' rx='18' ry='15' fill='#9c6b3b'/>
   <circle cx='178' cy='62' r='11' fill='#ff9f1c' stroke='#d96b00' stroke-width='2'/>
   <circle cx='174' cy='58' r='3.5' fill='#fde047' opacity='.85'/>
   <ellipse cx='185' cy='51' rx='6.5' ry='3' transform='rotate(-25 185 51)' fill='#2ec4b6'/>
   <path d='M183 97 Q190 93 197 97' stroke='#2b1d12' stroke-width='3.2' fill='none' stroke-linecap='round'/>
   <circle cx='223' cy='105' r='3' fill='#2b1d12'/>
   <path d='M214 120 Q222 125 229 119' stroke='#2b1d12' stroke-width='2.5' fill='none' stroke-linecap='round'/>`},

 {id:'horse',n:'🐴 Häst',bg:'meadow',anim:'dot-pop',
  pts:[[64,116],[124,116],[144,62],[154,36],[172,56],[212,78],[208,100],[172,106],[168,144],[174,234],[154,234],[144,166],[96,166],[88,234],[68,234],[54,154]],
  fullSvg:`
   <ellipse cx='124' cy='238' rx='72' ry='9' fill='rgba(20,83,45,.16)'/>
   <path d='M60 118 Q26 106 32 152 Q38 172 58 162 Z' fill='#582f0e'/>
   <path d='M64 116 H124 L144 62 L154 34 L172 56 L212 78 Q214 96 206 102 L172 106 L168 144 L174 234 H154 L144 166 H96 L88 234 H68 L54 154 Z' fill='#d99b66' stroke='#8c5327' stroke-width='3.5' stroke-linejoin='round'/>
   <path d='M144 58 Q118 76 128 114 L142 110 Z' fill='#582f0e'/>
   <circle cx='173' cy='72' r='4.5' fill='#2b1d12'/><circle cx='174.5' cy='70.5' r='1.6' fill='#fff'/>
   <circle cx='203' cy='88' r='2.8' fill='#6b4428'/>
   <rect x='68' y='224' width='20' height='10' rx='2' fill='#3f230d'/>
   <rect x='154' y='224' width='20' height='10' rx='2' fill='#3f230d'/>`},

 {id:'elephant',n:'🐘 Elefant',bg:'meadow',anim:'dot-pop',
  pts:[[58,112],[124,96],[174,94],[210,116],[226,164],[246,188],[234,204],[202,174],[184,152],[180,236],[156,236],[148,182],[104,182],[96,236],[72,236],[52,156]],
  fullSvg:`
   <ellipse cx='134' cy='240' rx='76' ry='9' fill='rgba(20,83,45,.16)'/>
   <path d='M58 112 Q124 92 174 94 Q212 104 224 156 Q232 178 246 188 Q246 204 232 204 Q210 190 196 164 L184 152 L180 236 H156 L148 182 H104 L96 236 H72 L52 156 Z' fill='#9db4c0' stroke='#526b78' stroke-width='3.5' stroke-linejoin='round'/>
   <ellipse cx='158' cy='134' rx='24' ry='30' fill='#7c98a6' stroke='#526b78' stroke-width='2'/>
   <circle cx='193' cy='120' r='4.5' fill='#2b1d12'/><circle cx='194.5' cy='118.5' r='1.6' fill='#fff'/>
   <path d='M202 152 Q224 160 228 145' stroke='#ffffff' stroke-width='5' fill='none' stroke-linecap='round'/>
   <path d='M54 128 Q36 136 42 156' stroke='#526b78' stroke-width='3.5' fill='none' stroke-linecap='round'/>`},

 {id:'ship',n:'🏴‍☠️ Piratskepp',bg:'sea',anim:'dot-rock',
  pts:[[46,170],[74,224],[220,224],[254,170],[186,170],[164,154],[164,70],[146,42],[114,54],[138,68],[100,112],[118,154],[138,170],[76,170]],
  fullSvg:`
   <path d='M46 170 H254 L220 224 H74 Z' fill='#8c5327' stroke='#4a2c18' stroke-width='3.5' stroke-linejoin='round'/>
   <rect x='144' y='52' width='8' height='118' fill='#5c3416'/>
   <path d='M148 68 Q192 108 148 154 Q112 134 102 112 Q118 86 148 68 Z' fill='#ffffff' stroke='#cbd5e1' stroke-width='2.5'/>
   <polygon points='148,40 148,66 114,53' fill='#1e293b'/>
   <circle cx='144' cy='112' r='11' fill='#1e293b'/>
   <path d='M135 125 L153 101 M135 101 L153 125' stroke='#1e293b' stroke-width='2.8' stroke-linecap='round'/>
   <circle cx='106' cy='196' r='6.5' fill='#ffd166' stroke='#b45309' stroke-width='1.5'/>
   <circle cx='150' cy='196' r='6.5' fill='#ffd166' stroke='#b45309' stroke-width='1.5'/>
   <circle cx='194' cy='196' r='6.5' fill='#ffd166' stroke='#b45309' stroke-width='1.5'/>`},

 {id:'crown',n:'👑 Krona',bg:'sky',anim:'dot-pop',
  pts:[[56,196],[44,96],[92,140],[118,74],[150,132],[182,74],[208,140],[256,96],[244,196],[150,206]],
  fullSvg:`
   <defs><linearGradient id='crg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#fef08a'/><stop offset='100%' stop-color='#f59e0b'/></linearGradient></defs>
   <polygon points='56,196 44,96 92,140 118,74 150,132 182,74 208,140 256,96 244,196 150,206' fill='url(#crg)' stroke='#b45309' stroke-width='4' stroke-linejoin='round'/>
   <circle cx='44' cy='92' r='7' fill='#fde047'/><circle cx='118' cy='70' r='7' fill='#fde047'/>
   <circle cx='182' cy='70' r='7' fill='#fde047'/><circle cx='256' cy='92' r='7' fill='#fde047'/>
   <circle cx='96' cy='172' r='8.5' fill='#ef4444' stroke='#fff' stroke-width='2'/>
   <circle cx='150' cy='168' r='11' fill='#3b82f6' stroke='#fff' stroke-width='2'/>
   <circle cx='204' cy='172' r='8.5' fill='#22c55e' stroke='#fff' stroke-width='2'/>`},

 {id:'rocket',n:'🚀 Raket',bg:'sky',anim:'dot-pop',
  pts:[[150,36],[182,88],[186,168],[222,208],[182,204],[170,224],[150,252],[130,224],[118,204],[78,208],[114,168],[118,88]],
  fullSvg:`
   <polygon points='172,222 150,268 128,222' fill='#f97316'/>
   <polygon points='162,222 150,252 138,222' fill='#fde047'/>
   <polygon points='114,164 76,208 118,204' fill='#ef4444' stroke='#991b1b' stroke-width='2.5' stroke-linejoin='round'/>
   <polygon points='186,164 224,208 182,204' fill='#ef4444' stroke='#991b1b' stroke-width='2.5' stroke-linejoin='round'/>
   <path d='M118 88 Q114 148 118 204 H182 Q186 148 182 88 Z' fill='#f8fafc' stroke='#64748b' stroke-width='3'/>
   <path d='M150 34 Q174 62 182 88 H118 Q126 62 150 34 Z' fill='#ef4444' stroke='#991b1b' stroke-width='3' stroke-linejoin='round'/>
   <circle cx='150' cy='136' r='20' fill='#38bdf8' stroke='#1e293b' stroke-width='3.5'/>
   <circle cx='143' cy='129' r='5.5' fill='#fff' opacity='.75'/>`},

 {id:'heart',n:'❤️ Hjärta',bg:'sky',anim:'dot-pop',
  pts:[[150,94],[188,60],[232,78],[242,124],[210,176],[150,236],[90,176],[58,124],[68,78],[112,60]],
  fullSvg:`
   <path d='M150 236 C76 184 52 126 68 82 C82 52 124 54 150 94 C176 54 218 52 232 82 C248 126 224 184 150 236 Z' fill='#f43f5e' stroke='#be123c' stroke-width='4' stroke-linejoin='round'/>
   <path d='M88 94 Q102 74 122 82' stroke='#fff' stroke-width='5' fill='none' stroke-linecap='round' opacity='.6'/>
   <circle cx='126' cy='134' r='5' fill='#2b1d12'/><circle cx='128' cy='132' r='1.8' fill='#fff'/>
   <circle cx='174' cy='134' r='5' fill='#2b1d12'/><circle cx='176' cy='132' r='1.8' fill='#fff'/>
   <path d='M138 152 Q150 165 162 152' stroke='#2b1d12' stroke-width='3.2' fill='none' stroke-linecap='round'/>`},

 {id:'castle',n:'🏰 Slott',bg:'meadow',anim:'dot-pop',
  pts:[[64,230],[64,116],[84,116],[84,138],[116,138],[116,86],[150,44],[184,86],[184,138],[216,138],[216,116],[236,116],[236,230],[172,230],[150,192],[128,230]],
  fullSvg:`
   <polygon points='64,230 64,116 84,116 84,138 116,138 116,86 150,44 184,86 184,138 216,138 216,116 236,116 236,230' fill='#fde047' stroke='#ca8a04' stroke-width='3.5' stroke-linejoin='round'/>
   <polygon points='114,86 150,42 186,86' fill='#ef4444' stroke='#b91c1c' stroke-width='2.5' stroke-linejoin='round'/>
   <path d='M128 230 V204 A22 22 0 0 1 172 204 V230 Z' fill='#78350f'/>
   <rect x='142' y='108' width='16' height='24' rx='8' fill='#38bdf8' stroke='#0369a1' stroke-width='2'/>
   <rect x='70' y='150' width='12' height='18' rx='6' fill='#38bdf8'/>
   <rect x='218' y='150' width='12' height='18' rx='6' fill='#38bdf8'/>`},

 {id:'butterfly',n:'🦋 Fjäril',bg:'meadow',anim:'dot-pop',
  pts:[[150,92],[196,54],[242,88],[220,140],[232,192],[178,216],[150,194],[122,216],[68,192],[80,140],[58,88],[104,54]],
  fullSvg:`
   <path d='M150 92 Q198 46 242 88 Q244 126 220 140 Q242 174 230 194 Q186 222 150 194 Q114 222 70 194 Q58 174 80 140 Q56 126 58 88 Q102 46 150 92 Z' fill='#fb923c' stroke='#c2410c' stroke-width='3.5' stroke-linejoin='round'/>
   <circle cx='104' cy='96' r='15' fill='#f43f5e' stroke='#fff' stroke-width='2'/>
   <circle cx='196' cy='96' r='15' fill='#f43f5e' stroke='#fff' stroke-width='2'/>
   <circle cx='102' cy='172' r='11' fill='#38bdf8' stroke='#fff' stroke-width='2'/>
   <circle cx='198' cy='172' r='11' fill='#38bdf8' stroke='#fff' stroke-width='2'/>
   <rect x='144' y='86' width='12' height='110' rx='6' fill='#451a03'/>
   <path d='M147 86 Q134 62 124 64 M153 86 Q166 62 176 64' stroke='#451a03' stroke-width='3' fill='none' stroke-linecap='round'/>`},

 {id:'dino',n:'🦖 Dinosaurie',bg:'meadow',anim:'dot-pop',
  pts:[[44,188],[92,152],[128,112],[162,56],[196,46],[224,64],[214,86],[184,88],[176,148],[180,226],[156,226],[148,184],[112,184],[104,226],[80,226],[74,182]],
  fullSvg:`
   <polygon points='100,142 110,118 122,120' fill='#facc15'/>
   <polygon points='126,112 134,88 146,92' fill='#facc15'/>
   <polygon points='146,84 152,62 162,66' fill='#facc15'/>
   <path d='M44 188 Q84 156 128 112 L162 56 Q198 42 224 64 Q224 84 212 86 L184 88 L176 148 L180 226 H156 L148 184 H112 L104 226 H80 L74 182 Z' fill='#4ade80' stroke='#15803d' stroke-width='3.5' stroke-linejoin='round'/>
   <circle cx='194' cy='62' r='4.5' fill='#2b1d12'/><circle cx='195.5' cy='60.5' r='1.6' fill='#fff'/>
   <path d='M202 76 Q210 82 218 76' stroke='#15803d' stroke-width='2.5' fill='none' stroke-linecap='round'/>`}
];
const DOT_MODES=[
 {id:'1',n:'1, 2, 3...',lbl:i=>String(i+1)},
 {id:'2',n:'2:an (2, 4...)',lbl:i=>String((i+1)*2)},
 {id:'3',n:'3:an (3, 6...)',lbl:i=>String((i+1)*3)},
 {id:'4',n:'4:an (4, 8...)',lbl:i=>String((i+1)*4)},
 {id:'5',n:'5:an (5, 10...)',lbl:i=>String((i+1)*5)},
 {id:'10',n:'10:an (10, 20...)',lbl:i=>String((i+1)*10)},
 {id:'rev',n:'Baklänges',lbl:(i,n)=>String(n-i)},
 {id:'ABC',n:'A, B, C...',lbl:i=>AL[i%AL.length]},
 {id:'abc',n:'a, b, c...',lbl:i=>AL[i%AL.length].toLowerCase()}
];
function dotBgSvg(bg){
 if(bg==='sky')return`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#172554'/><stop offset='100%' stop-color='#1e3a8a'/></linearGradient></defs><rect width='300' height='300' rx='18' fill='url(#dbg)'/><circle cx='44' cy='46' r='16' fill='#fde047' opacity='.95'/><circle cx='51' cy='41' r='14' fill='#172554'/>${[[95,38],[242,48],[265,112],[34,142],[258,236],[46,252],[196,34]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='2' fill='#fff' opacity='.8'/>`).join('')}`;
 if(bg==='sea')return`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='100%' stop-color='#bae6fd'/></linearGradient></defs><rect width='300' height='300' rx='18' fill='url(#dbg)'/><circle cx='252' cy='46' r='18' fill='#fbbf24' opacity='.9'/><path d='M0 226 Q75 212 150 226 T300 226 V300 H0 Z' fill='#38bdf8' opacity='.55'/><path d='M0 246 Q75 234 150 246 T300 246 V300 H0 Z' fill='#0284c7' opacity='.6'/>`;
 if(bg==='snow')return`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#dbeafe'/><stop offset='100%' stop-color='#eff6ff'/></linearGradient></defs><rect width='300' height='300' rx='18' fill='url(#dbg)'/><path d='M0 242 Q90 222 180 242 T300 236 V300 H0 Z' fill='#ffffff'/>${[[44,44],[252,52],[38,148],[262,158],[62,210],[244,212],[112,32]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3.5' fill='#fff' opacity='.95'/>`).join('')}`;
 return`<defs><linearGradient id='dbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='75%' stop-color='#ecfdf5'/><stop offset='100%' stop-color='#dcfce7'/></linearGradient></defs><rect width='300' height='300' rx='18' fill='url(#dbg)'/><circle cx='254' cy='42' r='16' fill='#fbbf24' opacity='.85'/><path d='M0 226 Q90 206 180 226 T300 220 V300 H0 Z' fill='#86efac' opacity='.65'/>`;
}
function dotLabels(pts){const n=pts.length,area=pts.reduce((s,p,i)=>{const q=pts[(i+1)%n];return s+(q[0]-p[0])*(q[1]+p[1])},0),sgn=area<0?1:-1;
 const L=pts.map((p,i)=>{const a=pts[(i-1+n)%n],b=pts[(i+1)%n];
  let nx1=sgn*(p[1]-a[1]),ny1=-sgn*(p[0]-a[0]),l1=Math.hypot(nx1,ny1)||1;nx1/=l1;ny1/=l1;
  let nx2=sgn*(b[1]-p[1]),ny2=-sgn*(b[0]-p[0]),l2=Math.hypot(nx2,ny2)||1;nx2/=l2;ny2/=l2;
  let bx=nx1+nx2,by=ny1+ny2,bl=Math.hypot(bx,by);
  if(bl<.15){bx=nx1;by=ny1;bl=1}
  return[Math.max(18,Math.min(282,p[0]+bx/bl*21)),Math.max(20,Math.min(286,p[1]+by/bl*21+4))]});
 for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){
  for(let j=0;j<n;j++){const d=Math.hypot(L[i][0]-pts[j][0],L[i][1]-pts[j][1]);
   if(d<18){const a=Math.atan2(L[i][1]-pts[j][1],L[i][0]-pts[j][0]);L[i][0]=Math.max(18,Math.min(282,pts[j][0]+Math.cos(a)*22));L[i][1]=Math.max(20,Math.min(286,pts[j][1]+Math.sin(a)*22))}}
  for(let j=0;j<i;j++){const d=Math.hypot(L[i][0]-L[j][0],L[i][1]-L[j][1]);
   if(d<16){const a=Math.atan2(L[i][1]-L[j][1],L[i][0]-L[j][0])||.5;L[i][0]=Math.max(18,Math.min(282,L[i][0]+Math.cos(a)*10));L[i][1]=Math.max(20,Math.min(286,L[i][1]+Math.sin(a)*10))}}}
 return L;
}
function startDots(si,mi){
 if(si===undefined)si=S.dotSi!==undefined?S.dotSi:0;
 if(mi===undefined)mi=S.dotMi!==undefined?S.dotMi:0;
 S.dotSi=si;S.dotMi=mi;save();
 const sh=DOT_SHAPES[si],md=DOT_MODES[mi],lbls=sh.pts.map((_,i)=>md.lbl(i,sh.pts.length)),lpos=dotLabels(sh.pts);
 D={si,mi,sh,md,P:sh.pts,lbls,lpos,k:-1,done:0,drag:null,dragging:false,sparks:[],bad:-1,msg:`Håll fingret på ${lbls[0]} och dra runt!`};view='dots';render();
}
function randDots(){let si=rnd(DOT_SHAPES.length);if(si===D.si)si=(si+1)%DOT_SHAPES.length;startDots(si,D.mi)}
function buildDotsLayerHtml(){
 const{P,k,sh,lbls,lpos,bad}=D,dark=sh.bg==='sky',N=P.length,nx=(k+1)%N;
 return P.map((p,i)=>{
  const[lx,ly]=lpos[i],isNext=i===nx,isDone=i<=k;
  let g=`<g class='${bad===i?'dot-bad':''}'>`;
  if(isNext)g+=`<circle class='dot-pulse' cx='${p[0]}' cy='${p[1]}' r='15' fill='${k===-1?'#2e9e5b':'#ef6f9a'}'/>`;
  g+=`<circle cx='${p[0]}' cy='${p[1]+2}' r='${isNext?10:8.5}' fill='rgba(0,0,0,.2)'/>`;
  g+=`<circle cx='${p[0]}' cy='${p[1]}' r='${isNext?10:8.5}' fill='${isDone?'#22c55e':isNext?'#ffd166':'#ffffff'}' stroke='${isDone?'#15803d':isNext?'#d97706':'#475569'}' stroke-width='2.2'/>`;
  g+=`<circle cx='${p[0]-2.5}' cy='${p[1]-2.5}' r='2.5' fill='#fff' opacity='.8'/>`;
  g+=`<text x='${lx}' y='${ly}' font-size='${isNext?15.5:14}' font-weight='700' text-anchor='middle' fill='${dark?'#fff':'#1e293b'}' stroke='${dark?'#172554':'#fff'}' stroke-width='3.2' paint-order='stroke'>${lbls[i]}</text></g>`;
  return g;
 }).join('');
}
function updateDotDom(){
 if(!D||D.done)return;
 const{P,k,drag,sparks}=D,N=P.length,nx=(k+1)%N;
 const tr=$('#d-trail');
 if(tr){
  if(k>0){
   const pts=P.slice(0,k+1).map(p=>p[0]+','+p[1]).join(' ');
   tr.innerHTML=`<polyline points='${pts}' fill='none' stroke='rgba(239,111,154,.28)' stroke-width='13' stroke-linecap='round' stroke-linejoin='round'/><polyline points='${pts}' fill='none' stroke='#ef6f9a' stroke-width='5.5' stroke-linecap='round' stroke-linejoin='round'/>`;
  }else tr.innerHTML='';
 }
 const gh=$('#d-hint');
 if(gh&&k>=0){
  gh.setAttribute('x1',P[k][0]);gh.setAttribute('y1',P[k][1]);
  gh.setAttribute('x2',P[nx][0]);gh.setAttribute('y2',P[nx][1]);
  gh.style.opacity='0.5';
 }
 const ln=$('#dprev'),cur=$('#d-cursor');
 if(ln&&cur){
  if(drag&&k>=0){
   ln.setAttribute('x1',P[k][0]);ln.setAttribute('y1',P[k][1]);
   ln.setAttribute('x2',drag[0].toFixed(1));ln.setAttribute('y2',drag[1].toFixed(1));
   ln.style.opacity='1';
   cur.setAttribute('cx',drag[0].toFixed(1));cur.setAttribute('cy',drag[1].toFixed(1));
   cur.style.opacity='1';
  }else{
   ln.style.opacity='0';
   cur.style.opacity='0';
  }
 }
 const dl=$('#d-dots');
 if(dl)dl.innerHTML=buildDotsLayerHtml();
 const sp=$('#d-sparks');
 if(sp){
  if(sparks&&sparks.length){
   const[sx,sy]=sparks;
   sp.innerHTML=[[-17,-15],[17,-13],[-15,15],[16,14]].map(([dx,dy])=>`<text x='${sx+dx}' y='${sy+dy}' font-size='14' text-anchor='middle'>✨</text>`).join('');
  }else sp.innerHTML='';
 }
 const msgEl=$('#d-msg');
 if(msgEl)msgEl.textContent=D.msg;
}
function dot(i){if(!D||D.done)return false;const nx=D.k+1,N=D.P.length;
 if(nx<N&&i===nx){D.k=nx;D.bad=-1;D.sparks=D.P[i];playDotNote(nx);
  D.msg=nx<N-1?`Fortsätt dra till ${D.lbls[nx+1]}!`:`Sista biten! Dra in i ${D.lbls[0]}!`;
  if(D.dragging)updateDotDom();else render();
  return true}
 if(nx===N&&i===0){D.done=1;D.drag=null;D.dragging=false;D.bad=-1;D.sparks=D.P[0];playDotNote(N);
  const nm=D.sh.n.replace(/^[^\p{L}]+/u,'').toLowerCase();D.msg=`Du ritade en ${nm}! +2 ⭐`;S.stars+=2;D.sum=dayInc()+weekInc('dots');
  render();return true}
 D.bad=i;beep(0);D.msg=nx<N?`Dra mot ${D.lbls[nx]}!`:`Dra mot ${D.lbls[0]} för att stänga!`;
 if(D.dragging)updateDotDom();else render();
 return false;
}
function svgPt(e,id,w,h){const svg=$(id);if(!svg)return null;const r=svg.getBoundingClientRect();
 const t=(e.touches&&e.touches[0])||(e.changedTouches&&e.changedTouches[0])||e;
 return[(t.clientX-r.left)*w/r.width,(t.clientY-r.top)*h/r.height];
}
function handleDotMove(e){
 if(view!=='dots'||!D||!D.dragging||D.done)return;
 e.preventDefault();
 const p=svgPt(e,'#dsvg',300,300);if(!p)return;
 D.drag=p;
 const N=D.P.length,nx=(D.k+1)%N;
 if(Math.hypot(p[0]-D.P[nx][0],p[1]-D.P[nx][1])<=26){dot(nx);return}
 const ln=$('#dprev'),cur=$('#d-cursor');
 if(ln&&D.k>=0){
  ln.setAttribute('x1',D.P[D.k][0]);ln.setAttribute('y1',D.P[D.k][1]);
  ln.setAttribute('x2',p[0].toFixed(1));ln.setAttribute('y2',p[1].toFixed(1));
  ln.style.opacity='1';
 }
 if(cur){cur.setAttribute('cx',p[0].toFixed(1));cur.setAttribute('cy',p[1].toFixed(1));cur.style.opacity='1'}
}
function initDots(){const svg=$('#dsvg');if(!svg||!D||D.done)return;
 svg.onpointerdown=e=>{e.preventDefault();const p=svgPt(e,'#dsvg',300,300);if(!p)return;
  const N=D.P.length,nx=(D.k+1)%N;
  if(Math.hypot(p[0]-D.P[nx][0],p[1]-D.P[nx][1])<=30){D.dragging=true;D.drag=p;dot(nx);return}
  if(D.k>=0&&Math.hypot(p[0]-D.P[D.k][0],p[1]-D.P[D.k][1])<=34){D.dragging=true;D.drag=p;updateDotDom();return}
  let nearI=-1,bd=28;D.P.forEach((pt,idx)=>{const d=Math.hypot(p[0]-pt[0],p[1]-pt[1]);if(d<bd){bd=d;nearI=idx}});
  if(nearI>=0)dot(nearI)};
 svg.ontouchmove=handleDotMove;
}
document.addEventListener('pointermove',handleDotMove);
document.addEventListener('pointerup',()=>{
 if(view==='dots'&&D&&D.dragging){D.dragging=false;D.drag=null;updateDotDom()}
});
document.addEventListener('touchend',()=>{
 if(view==='dots'&&D&&D.dragging){D.dragging=false;D.drag=null;updateDotDom()}
});
function dotsView(){const{P,k,done,sh,lbls,si,mi,sparks}=D,pts=P.slice(0,k+1).map(p=>p[0]+','+p[1]).join(' '),allPoly=P.map(p=>p[0]+','+p[1]).join(' '),N=P.length,nx=(k+1)%N;
 const so=DOT_SHAPES.map((x,i)=>`<option value='${i}' ${i===si?'selected':''}>${x.n}</option>`).join('');
 const mo=DOT_MODES.map((x,i)=>`<option value='${i}' ${i===mi?'selected':''}>${x.n}</option>`).join('');
 let s=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div><div class='card' style='text-align:center'><div class='row' style='margin-bottom:6px'><select aria-label='Välj figur' onchange='startDots(+this.value,${mi})'>${so}</select><select aria-label='Välj följd' onchange='startDots(${si},+this.value)'>${mo}</select></div><div class='row' style='margin-bottom:6px'><button onclick='randDots()'>🎲 Slumpa figur</button><button onclick='startDots(${si},${mi})'>🔄 Börja om</button></div><div class='sketch'><svg id='dsvg' viewBox='0 0 300 300' width='100%' style='display:block;touch-action:none;user-select:none'>${dotBgSvg(sh.bg)}`;
 if(done){
  s+=`<g class='${sh.anim}'>${sh.fullSvg}</g>`;
  if(sh.bg==='sea')s+=`<path d='M0 226 Q75 212 150 226 T300 226 V300 H0 Z' fill='#0284c7' opacity='.65'/>`;
 }else{
  s+=`<polygon points='${allPoly}' fill='none' stroke='rgba(100,116,139,.22)' stroke-width='3' stroke-dasharray='5 6' stroke-linejoin='round'/>`;
  s+=`<line id='d-hint' x1='${k>=0?P[k][0]:P[0][0]}' y1='${k>=0?P[k][1]:P[0][1]}' x2='${P[nx][0]}' y2='${P[nx][1]}' stroke='#2f8f83' stroke-width='3' stroke-dasharray='5 5' stroke-linecap='round' style='opacity:${k>=0?0.5:0};pointer-events:none'/>`;
  s+=`<g id='d-trail'>${k>0?`<polyline points='${pts}' fill='none' stroke='rgba(239,111,154,.28)' stroke-width='13' stroke-linecap='round' stroke-linejoin='round'/><polyline points='${pts}' fill='none' stroke='#ef6f9a' stroke-width='5.5' stroke-linecap='round' stroke-linejoin='round'/>`:''}</g>`;
  s+=`<line id='dprev' x1='0' y1='0' x2='0' y2='0' stroke='#2f8f83' stroke-width='5' stroke-dasharray='7 5' stroke-linecap='round' style='opacity:0;pointer-events:none'/>`;
  s+=`<circle id='d-cursor' cx='0' cy='0' r='11' fill='rgba(239,111,154,.35)' stroke='#ef6f9a' stroke-width='2.5' style='opacity:0;pointer-events:none'/>`;
  s+=`<g id='d-dots'>${buildDotsLayerHtml()}</g>`;
 }
 s+=`<g id='d-sparks'>${sparks&&sparks.length?[[-17,-15],[17,-13],[-15,15],[16,14]].map(([dx,dy])=>`<text x='${sparks[0]+dx}' y='${sparks[1]+dy}' font-size='14' text-anchor='middle'>✨</text>`).join(''):''}</g>`;
 s+=`</svg></div><p class='q' id='d-msg' aria-live='polite'>${D.msg}</p>${done?`<div class='stage'>${avStage(130,'ok')}</div>${D.sum||''}<button class='big' onclick='startDots(${(si+1)%DOT_SHAPES.length},${mi})'>Nästa figur →</button>`:'<p class="small">Håll fingret på pricken och dra hela vägen från siffra till siffra!</p>'}</div>`;return s;
}
CUSTOM_VIEWS.dots={render:dotsView,init:initDots};

/* --- 2. RITA BOKSTÄVER (Rundade vändningar & mjuk spårning) --- */
const STROKES={
 A:[[[26,74],[50,22],[74,74]],[[35,55],[65,55]]],
 B:[[[30,74],[30,24],[34,22],[54,22],[64,34],[54,46],[35,47],[57,48],[68,60],[56,74],[33,74]]],
 C:[[[68,32],[52,22],[32,32],[28,48],[32,64],[52,74],[68,64]]],
 D:[[[30,74],[30,24],[34,22],[54,22],[70,36],[70,60],[54,74],[33,74]]],
 E:[[[68,22],[34,22],[32,25],[32,71],[34,74],[68,74]],[[32,47],[62,47]]],
 F:[[[68,22],[34,22],[32,25],[32,74]],[[32,47],[62,47]]],
 G:[[[68,32],[52,22],[32,32],[28,48],[32,64],[52,74],[68,64],[68,50],[52,50]]],
 H:[[[30,22],[30,74]],[[70,22],[70,74]],[[30,47],[70,47]]],
 I:[[[50,22],[50,74]]],
 J:[[[60,22],[60,60],[54,72],[42,74],[32,66]]],
 K:[[[32,22],[32,74]],[[68,22],[36,48],[68,74]]],
 L:[[[32,22],[32,71],[35,74],[68,74]]],
 M:[[[24,74],[24,25],[27,24],[50,56],[73,24],[76,25],[76,74]]],
 N:[[[28,74],[28,25],[31,24],[69,72],[72,71],[72,22]]],
 O:[[[50,22],[32,30],[26,48],[32,66],[50,74],[68,66],[74,48],[68,30],[50,22]]],
 P:[[[32,74],[32,25],[36,22],[56,22],[68,34],[56,48],[35,48]]],
 Q:[[[50,22],[32,30],[26,48],[32,66],[50,74],[68,66],[74,48],[68,30],[50,22]],[[56,60],[74,76]]],
 R:[[[32,74],[32,25],[36,22],[56,22],[68,34],[56,48],[35,48],[48,50],[68,74]]],
 S:[[[66,30],[50,22],[34,30],[38,44],[62,52],[66,66],[50,74],[32,66]]],
 T:[[[50,22],[50,74]],[[26,22],[74,22]]],
 U:[[[30,22],[30,58],[38,72],[50,74],[62,72],[70,58],[70,22]]],
 V:[[[28,22],[50,74],[72,22]]],
 W:[[[20,22],[35,74],[50,40],[65,74],[80,22]]],
 X:[[[28,22],[72,74]],[[72,22],[28,74]]],
 Y:[[[28,22],[50,48],[72,22]],[[50,48],[50,74]]],
 Z:[[[28,22],[72,22],[28,74],[72,74]]],
 Å:[[[26,74],[50,26],[74,74]],[[35,57],[65,57]],[[50,11],[45,15],[50,20],[55,15],[50,11]]],
 Ä:[[[26,74],[50,26],[74,74]],[[35,57],[65,57]],[[40,15]],[[60,15]]],
 Ö:[[[50,26],[32,33],[26,50],[32,67],[50,74],[68,67],[74,50],[68,33],[50,26]],[[40,15]],[[60,15]]],
 a:[[[62,51],[50,46],[36,52],[34,61],[38,70],[50,74],[61,68],[64,48],[65,74]]],
 b:[[[36,22],[36,72],[39,55],[50,46],[64,52],[66,61],[62,70],[50,74],[39,69]]],
 c:[[[64,52],[50,46],[36,52],[34,61],[38,70],[50,74],[64,68]]],
 d:[[[62,51],[50,46],[36,52],[34,61],[38,70],[50,74],[61,68],[64,22],[65,74]]],
 e:[[[35,60],[65,60],[63,51],[50,46],[37,51],[34,61],[38,70],[50,74],[63,69]]],
 f:[[[60,26],[52,22],[45,27],[45,74]],[[34,46],[58,46]]],
 g:[[[62,51],[50,46],[36,52],[34,61],[38,70],[50,74],[61,68],[64,48],[64,83],[58,91],[46,92],[38,87]]],
 h:[[[36,22],[36,72],[39,55],[49,46],[60,48],[64,57],[64,74]]],
 i:[[[50,46],[50,74]],[[50,35]]],
 j:[[[54,46],[54,83],[48,91],[38,92],[32,87]],[[54,35]]],
 k:[[[36,22],[36,74]],[[62,46],[38,60],[64,74]]],
 l:[[[50,22],[50,74]]],
 m:[[[26,46],[26,72],[29,55],[37,46],[47,48],[50,57],[50,72],[53,55],[61,46],[71,48],[74,57],[74,74]]],
 n:[[[36,46],[36,72],[39,55],[49,46],[60,48],[64,57],[64,74]]],
 o:[[[50,46],[37,51],[34,60],[37,69],[50,74],[63,69],[66,60],[63,51],[50,46]]],
 p:[[[36,46],[36,92],[39,55],[50,46],[64,52],[66,61],[62,70],[50,74],[39,69]]],
 q:[[[62,51],[50,46],[36,52],[34,61],[38,70],[50,74],[61,68],[64,48],[64,92]]],
 r:[[[40,46],[40,72],[43,55],[50,46],[60,47],[64,52]]],
 s:[[[61,51],[50,46],[38,51],[41,59],[59,63],[62,70],[50,74],[37,69]]],
 t:[[[48,30],[48,74]],[[35,46],[63,46]]],
 u:[[[36,46],[36,64],[41,72],[50,74],[59,71],[63,62],[64,48],[65,74]]],
 v:[[[34,46],[50,74],[66,46]]],
 w:[[[24,46],[37,74],[50,52],[63,74],[76,46]]],
 x:[[[35,46],[65,74]],[[65,46],[35,74]]],
 y:[[[35,46],[50,72],[65,46],[40,92]]],
 z:[[[35,46],[65,46],[35,74],[65,74]]],
 å:[[[62,51],[50,46],[36,52],[34,61],[38,70],[50,74],[61,68],[64,48],[65,74]],[[50,29],[45,34],[50,39],[55,34],[50,29]]],
 ä:[[[62,51],[50,46],[36,52],[34,61],[38,70],[50,74],[61,68],[64,48],[65,74]],[[42,35]],[[58,35]]],
 ö:[[[50,46],[37,51],[34,60],[37,69],[50,74],[63,69],[66,60],[63,51],[50,46]],[[42,35]],[[58,35]]]
};
function sampleStroke(pts){if(pts.length===1)return[[pts[0][0],pts[0][1]]];const out=[[pts[0][0],pts[0][1]]];
 for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/2.5));
  for(let k=1;k<=n;k++)out.push([x0+(x1-x0)*k/n,y0+(y1-y0)*k/n])}
 return out;
}
function prepLetter(l){return(STROKES[l]||STROKES.A).map(sampleStroke)}
function startTrace(){cancelAnimationFrame(TA);const w=(S.al&&S.al.cur&&S.al.cur.wrong)||[],pool=w.length?w:AL;
 T={qs:Array.from({length:5},()=>{const l=pool[rnd(pool.length)],ch=rnd(2)?l:l.toLowerCase();return{l:ch,st:prepLetter(ch)}}),k:0,ok:0,si:0,pi:-1,done:0,demo:null};view='trace';render();
}
function traceView(){const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(T.k>=T.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>${T.ok} av ${T.qs.length} bokstäver godkända!</h2>${T.sum||''}<button class='big' onclick='startTrace()'>Rita fler</button></div>`;
 const L=T.qs[T.k].l,tot=T.qs[T.k].st.length;return b+`<div class='card' style='text-align:center'><div class='q'>Skriv den ${L===L.toLowerCase()?'lilla':'stora'} bokstaven <span style='color:var(--acc)'>${L}</span></div><p class='small'>Bokstav ${T.k+1} av ${T.qs.length} &nbsp;•&nbsp; ${tot===1?'Hela bokstaven i ett svep!':'Drag '+Math.min(T.si+1,tot)+' av '+tot}</p><div class='qtools' style='margin-bottom:6px'><button onclick='demoT()'>💡 Visa hur</button></div><canvas id='cv' style='touch-action:none;width:100%;max-width:320px;background:var(--card);border-radius:20px;border:2px solid var(--soft)'></canvas><p class='q' id='tm' aria-live='polite'>Börja på den gröna pricken 1</p><div class='row'><button onclick='clearT()'>Rensa</button>${T.done?`<button class='big' onclick='nextT()'>Nästa bokstav →</button>`:''}</div></div>`;
}
function drawStar(c,x,y,r){c.save();c.fillStyle='#ffd166';c.strokeStyle='#c98a00';c.lineWidth=2;c.beginPath();
 for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c[i?'lineTo':'moveTo'](x+rr*Math.cos(a),y+rr*Math.sin(a))}
 c.closePath();c.fill();c.stroke();c.restore();
}
function drawTrace(){if(!cx||!T||T.k>=T.qs.length)return;const S100=TS/100,px=v=>v*S100,st=T.qs[T.k].st;
 cx.clearRect(0,0,TS,TS);
 [[22,'Tak',1],[46,'Midja',1],[74,'Golv',0],[92,'Källare',1]].forEach(([y,lbl,dash])=>{
  cx.save();cx.strokeStyle=dash?'rgba(122,169,163,.38)':'rgba(47,143,131,.55)';cx.lineWidth=dash?1.5:2.2;
  if(dash)cx.setLineDash([6,5]);cx.beginPath();cx.moveTo(14,px(y));cx.lineTo(TS-14,px(y));cx.stroke();
  cx.setLineDash([]);cx.fillStyle='rgba(122,169,163,.75)';cx.font='600 10px Fredoka,sans-serif';cx.fillText(lbl,16,px(y)-3);cx.restore()});
 st.forEach((pts,i)=>{
  cx.save();cx.lineCap='round';cx.lineJoin='round';
  if(pts.length===1){cx.fillStyle=i<T.si?'#ef6f9a':'rgba(122,169,163,.45)';cx.beginPath();cx.arc(px(pts[0][0]),px(pts[0][1]),15,0,Math.PI*2);cx.fill()}
  else{cx.strokeStyle=i<T.si?'#ef6f9a':'rgba(122,169,163,.35)';cx.lineWidth=30;cx.beginPath();
   pts.forEach(([x,y],k)=>cx[k?'lineTo':'moveTo'](px(x),px(y)));cx.stroke();
   cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=2;cx.setLineDash([4,6]);cx.stroke()}
  cx.restore()});
 if(!T.done&&st[T.si]){const pts=st[T.si];
  if(T.pi>=0&&pts.length>1){cx.save();cx.strokeStyle='#ef6f9a';cx.lineWidth=26;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();
   for(let k=0;k<=T.pi;k++)cx[k?'lineTo':'moveTo'](px(pts[k][0]),px(pts[k][1]));
   if(pen&&fp)cx.lineTo(px(fp[0]),px(fp[1]));cx.stroke();cx.restore()}
  if(pts.length>1){const s0=Math.max(0,T.pi),s1=Math.min(pts.length-1,s0+7);
   if(s1>s0){cx.save();cx.strokeStyle='#2f8f83';cx.lineWidth=3;cx.setLineDash([4,4]);cx.beginPath();
    for(let k=s0;k<=s1;k++)cx[k===s0?'moveTo':'lineTo'](px(pts[k][0]),px(pts[k][1]));cx.stroke();
    const[ax,ay]=pts[s1],[bx,by]=pts[s1-1],ang=Math.atan2(ay-by,ax-bx);cx.setLineDash([]);cx.fillStyle='#2f8f83';cx.beginPath();
    cx.moveTo(px(ax)+6*Math.cos(ang),px(ay)+6*Math.sin(ang));cx.lineTo(px(ax)-7*Math.cos(ang-.5),px(ay)-7*Math.sin(ang-.5));cx.lineTo(px(ax)-7*Math.cos(ang+.5),px(ay)-7*Math.sin(ang+.5));cx.closePath();cx.fill();cx.restore()}
   const[ex,ey]=pts[pts.length-1];drawStar(cx,px(ex),px(ey),11)}
  if(T.pi<0){const[sx,sy]=pts[0];cx.save();cx.fillStyle='#2e9e5b';cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(px(sx),px(sy),16,0,Math.PI*2);cx.fill();cx.stroke();
   cx.fillStyle='#fff';cx.font='600 15px Fredoka,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(String(T.si+1),px(sx),px(sy)+1);cx.restore()}}
 if(T.demo){const{si,pi}=T.demo;cx.save();cx.strokeStyle='#ffd166';cx.lineWidth=14;cx.lineCap='round';cx.lineJoin='round';
  for(let s=0;s<=si&&s<st.length;s++){const pts=st[s],lim=s<si?pts.length-1:Math.min(pts.length-1,pi);
   if(pts.length===1){cx.fillStyle='#ffd166';cx.beginPath();cx.arc(px(pts[0][0]),px(pts[0][1]),12,0,Math.PI*2);cx.fill()}
   else{cx.beginPath();for(let k=0;k<=lim;k++)cx[k?'lineTo':'moveTo'](px(pts[k][0]),px(pts[k][1]));cx.stroke()}}
  const cur=st[Math.min(si,st.length-1)],pt=cur[Math.min(pi,cur.length-1)];
  cx.fillStyle='#ef6f9a';cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(px(pt[0]),px(pt[1]),11,0,Math.PI*2);cx.fill();cx.stroke();cx.restore()}
}
function demoT(){if(!T||T.k>=T.qs.length)return;cancelAnimationFrame(TA);const st=T.qs[T.k].st;let si=0,pi=0,last=0;
 const step=ts=>{if(!T||view!=='trace')return;if(ts-last>24){last=ts;T.demo={si,pi};drawTrace();pi++;
  if(pi>=st[si].length){pi=0;si++;if(si>=st.length){setTimeout(()=>{if(T){T.demo=null;drawTrace()}},450);return}}}
  TA=requestAnimationFrame(step)};TA=requestAnimationFrame(step);
}
function finishStroke(){const st=T.qs[T.k].st;T.si++;T.pi=-1;
 if(T.si>=st.length){pen=false;fp=null;T.done=1;T.ok++;S.stars++;save();const msg='✅ '+PR[rnd(PR.length)]+' +1 ⭐';if(!cvoice(clean(msg)))beep(1);render();$('#tm').textContent=msg}
 else{beep(1);render();$('#tm').textContent=`Bra! Dra vidare till den gröna pricken ${T.si+1}`}
}
function stepTrace(p){if(!T||T.done)return;const st=T.qs[T.k].st,pts=st[T.si];if(!pts)return;
 if(pts.length===1){if(Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])<=17)finishStroke();return}
 if(T.pi<0){if(Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])<=17){T.pi=0;drawTrace()}else $('#tm').textContent=`Börja på den gröna pricken ${T.si+1}!`;return}
 let best=-1,bd=999;const lim=Math.min(pts.length-1,T.pi+6);
 for(let k=T.pi+1;k<=lim;k++){const d=Math.hypot(p[0]-pts[k][0],p[1]-pts[k][1]);if(d<bd){bd=d;best=k}}
 if(best>T.pi&&bd<=16){T.pi=best;if(T.pi>=pts.length-3&&Math.hypot(p[0]-pts[pts.length-1][0],p[1]-pts[pts.length-1][1])<=16){finishStroke();return}}
 drawTrace();
}
function initTrace(){CV=$('#cv');if(!CV||!T||T.k>=T.qs.length)return;CV.width=CV.height=TS;cx=CV.getContext('2d');drawTrace();
 const pos=e=>{const r=CV.getBoundingClientRect();return[(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]};
 CV.onpointerdown=e=>{e.preventDefault();cancelAnimationFrame(TA);T.demo=null;try{CV.setPointerCapture(e.pointerId)}catch(x){}pen=true;fp=pos(e);stepTrace(fp)};
 CV.onpointermove=e=>{if(!pen)return;fp=pos(e);stepTrace(fp)};
 CV.onpointerup=CV.onpointercancel=()=>{pen=false;fp=null;drawTrace()};
}
function clearT(){if(!T)return;cancelAnimationFrame(TA);T.si=0;T.pi=-1;T.done=0;T.demo=null;pen=false;fp=null;render()}
function nextT(){cancelAnimationFrame(TA);T.k++;T.si=0;T.pi=-1;T.done=0;T.demo=null;if(T.k>=T.qs.length)T.sum=dayInc()+weekInc('trace');render()}
CUSTOM_VIEWS.trace={render:traceView,init:initTrace};

/* --- 3. SNABB-ÖGA --- */
function mkSubQ(i){
 if(i%2===0){const t=OBJK[rnd(OBJK.length)],n=i===0?3+rnd(3):5+rnd(5),vis=objGridSvg(t,n),
  tx=n<=5?`Du ser <b>${n}</b> ${OBJ[t].n} i en blink utan att behöva räkna ett i taget!`:`En hel rad med <b>5</b> ${OBJ[t].n} + <b>${n-5}</b> under = <b>${n}</b>!`;
  return{q:`Hur många ${OBJ[t].n} såg du?`,vis,a:String(n),o:near(n).map(String),how:{t:'subi',vis,tx}}}
 const t=rnd(2)?'cherry':'coin',g=2+rnd(4),tot=g*2,vis=groupRowSvg(t,g,2),
  tx=`<b>${g} par</b> med 2 ${OBJ[t].n} i varje: ${Array(g).fill(2).join(' + ')} = <b>${tot}</b>!`;
 return{q:`Hur många ${OBJ[t].n} såg du?`,vis,a:String(tot),o:near(tot).map(String),how:{t:'subi',vis,tx}};
}
function flashSub(ms=1800){clearTimeout(ZT);Z.shown=true;render();ZT=setTimeout(()=>{Z.shown=false;render()},ms)}
function startSub(){Z={qs:Array.from({length:6},(_,i)=>mkSubQ(i)),k:0,ok:0,shown:true,fb:null,pick:null,showHow:false};view='sub';lock=false;flashSub(1800)}
function nextSub(){clearTimeout(ZT);Z.k++;Z.fb=null;Z.pick=null;Z.showHow=false;lock=false;
 if(Z.k>=Z.qs.length){Z.sum=dayInc()+weekInc('sub');if(Z.ok===Z.qs.length){S.stars+=2;save();Z.bonus=1}render()}else flashSub(1800);
}
function ansSub(v){if(lock)return;lock=true;clearTimeout(ZT);Z.shown=true;const q=Z.qs[Z.k],ok=v===q.a;
 if(ok){Z.ok++;S.stars++;save()}else Z.showHow=true;
 Z.fb=ok?'✅ '+PR[rnd(PR.length)]:`💛 Nästan! Det var ${q.a}`;Z.pick=v;if(!cvoice(clean(Z.fb)))beep(ok);render();
 if(ok)setTimeout(nextSub,900);
}
function subView(){const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(Z.k>=Z.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>${Z.ok} av ${Z.qs.length} rätt!</h2>${Z.sum||''}${Z.bonus?'<p>🎉 Alla rätt! +2 extra ⭐</p>':''}<button class='big' onclick='startSub()'>Kör igen</button></div>`;
 const q=Z.qs[Z.k];return b+`<div class='bar'><i style='width:${Z.k/Z.qs.length*100}%'></i></div><div class='card'><div class='q'>${q.q}</div><div class='qtools'><button onclick='flashSub(1500)'>👀 Titta snabbt igen</button><button onclick='Z.showHow=!Z.showHow;render()'>💡 ${Z.showHow?'Dölj hur':'Visa hur'}</button></div>${Z.shown||Z.showHow?`<div style='text-align:center;margin:10px 0'>${q.vis}</div>`:`<div class='curtain'>🦫<br><b>Hur många var det?</b><br><span class='small'>Tryck på svaret eller titta snabbt igen</span></div>`}<div class='opts'>${q.o.map(o=>`<button class='${Z.fb&&o===q.a?'r':Z.pick===o&&Z.fb?'w':''}' onclick='ansSub(this.textContent)'>${o}</button>`).join('')}</div>${Z.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,Z.pick===q.a?'ok':'bad')}<p class='q' style='margin:0'>${Z.fb}</p></div>`:''}${Z.showHow?howBox(q,!!Z.fb):''}${Z.fb&&Z.pick!==q.a?`<button class='big' style='width:100%;margin-top:10px' onclick='nextSub()'>Nästa fråga →</button>`:''}</div>`;
}
CUSTOM_VIEWS.sub={render:subView};

/* --- 4. BALANSVÅGEN --- */
function mkBalQ(i){const a=2+rnd(5),b=1+rnd(5),tot=a+b,rf=i===0?0:1+rnd(Math.min(5,tot-2));return{l:[a,b],rf,tot}}
function startBal(){B={qs:Array.from({length:5},(_,i)=>mkBalQ(i)),k:0,ok:0,add:[],done:0,fb:null,showHow:false};view='bal';render()}
function addBal(w){if(!B||B.done)return;if(B.add.length>=4){B.fb='Max 4 vikter i skålen – tryck på en vikt för att ta bort den.';render();return}
 B.add.push(w);B.fb=null;beep(1);render();
}
function remBal(idx){if(!B||B.done)return;B.add.splice(idx,1);B.fb=null;render()}
function checkBal(){if(!B||B.done)return;const q=B.qs[B.k],rSum=q.rf+B.add.reduce((s,x)=>s+x,0);
 if(rSum===q.tot){B.done=1;B.ok++;S.stars++;save();B.fb='✅ '+PR[rnd(PR.length)]+' Vågen väger jämnt! +1 ⭐';if(!cvoice(clean(B.fb)))beep(1)}
 else{B.showHow=true;B.fb=rSum<q.tot?`💛 Höger sida är lite för lätt (${rSum}). Lägg på mer!`:`💛 Höger sida är lite för tung (${rSum}). Ta bort en vikt!`;if(!cvoice(clean(B.fb)))beep(0)}
 render();
}
function nextBal(){B.k++;B.add=[];B.done=0;B.fb=null;B.showHow=false;
 if(B.k>=B.qs.length){B.sum=dayInc()+weekInc('bal');if(B.ok===B.qs.length){S.stars+=2;save();B.bonus=1}}
 render();
}
function balSvg(q,add){const lSum=q.l[0]+q.l[1],rSum=q.rf+add.reduce((s,x)=>s+x,0),diff=rSum-lSum,ang=Math.max(-16,Math.min(16,diff*3.2)),eq=diff===0;
 const wBlock=(cx,by,val,col,txCol,idx)=>{const w=26+val*3,h=22;
  return`<g ${idx>=0?`onclick="remBal(${idx})" style="cursor:pointer"`:''}><rect x='${cx-w/2}' y='${by-h}' width='${w}' height='${h}' rx='6' fill='${col}' stroke='#23403b' stroke-width='1.5'/><text x='${cx}' y='${by-6}' font-size='13' font-weight='600' text-anchor='middle' fill='${txCol}'>${val}</text></g>`};
 let lW='',ly=116;q.l.forEach((v,i)=>{lW+=wBlock(64,ly,v,i?'#ef6f9a':'#2f8f83','#fff',-1);ly-=24});
 let rW='',ry=116;if(q.rf){rW+=wBlock(256,ry,q.rf,'#2f8f83','#fff',-1);ry-=24}
 add.forEach((v,idx)=>{rW+=wBlock(256,ry,v,'#ffd166','#4a3600',idx);ry-=24});
 return`<svg viewBox='0 0 320 174' width='100%' style='max-width:330px' role='img' aria-label='Balansvåg'>
  <rect x='106' y='156' width='108' height='12' rx='6' fill='#8a5a2e'/>
  <path d='M148 156 L155 72 H165 L172 156 Z' fill='#b87b48' stroke='#6b4428' stroke-width='1.5'/>
  <g style='transform:rotate(${ang}deg);transform-origin:160px 72px;transition:transform .45s cubic-bezier(.34,1.56,.64,1)'>
   <rect x='50' y='68' width='220' height='8' rx='4' fill='${eq?'#2e9e5b':'#2f8f83'}'/>
   <g style='transform:rotate(${-ang}deg);transform-origin:64px 72px;transition:transform .45s cubic-bezier(.34,1.56,.64,1)'>
    <line x1='64' y1='72' x2='44' y2='116' stroke='#64748b' stroke-width='2'/><line x1='64' y1='72' x2='84' y2='116' stroke='#64748b' stroke-width='2'/>
    <path d='M32 116 H96 L88 126 H40 Z' fill='#ffd166' stroke='#c98a00' stroke-width='1.5'/>${lW}
   </g>
   <g style='transform:rotate(${-ang}deg);transform-origin:256px 72px;transition:transform .45s cubic-bezier(.34,1.56,.64,1)'>
    <line x1='256' y1='72' x2='236' y2='116' stroke='#64748b' stroke-width='2'/><line x1='256' y1='72' x2='276' y2='116' stroke='#64748b' stroke-width='2'/>
    <path d='M224 116 H288 L280 126 H232 Z' fill='#ffd166' stroke='#c98a00' stroke-width='1.5'/>${rW}
   </g>
  </g>
  <circle cx='160' cy='72' r='9' fill='${eq?'#2e9e5b':'#ffd166'}' stroke='#23403b' stroke-width='2'/>
 </svg>`;
}
function balView(){const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(B.k>=B.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>${B.ok} av ${B.qs.length} vågar i balans!</h2>${B.sum||''}${B.bonus?'<p>🎉 Alla rätt! +2 extra ⭐</p>':''}<button class='big' onclick='startBal()'>Spela igen</button></div>`;
 const q=B.qs[B.k],lSum=q.l[0]+q.l[1],rSum=q.rf+B.add.reduce((s,x)=>s+x,0),eq=lSum===rSum,sign=eq?'=':lSum<rSum?'<':'>';
 const rParts=[...(q.rf?[q.rf]:[]),...B.add];
 const eqTxt=`${q.l[0]} plus ${q.l[1]} ska väga lika mycket som ${q.rf?q.rf+' plus vad?':'vad?'}`;
 const hintTx=`Vänster vågskål väger <b>${q.l[0]} + ${q.l[1]} = ${lSum}</b>. Höger skål har just nu <b>${rSum}</b>, så du behöver lägga till <b>${Math.max(0,lSum-q.rf)}</b> totalt i gula vikter.`;
 return b+`<div class='bar'><i style='width:${B.k/B.qs.length*100}%'></i></div><div class='card' style='text-align:center'><div class='q'>Få vågen att väga jämnt!</div><div class='qtools'><button onclick="say('${eqTxt}')">🔊 Läs upp</button><button onclick='B.showHow=!B.showHow;render()'>💡 ${B.showHow?'Dölj hur':'Visa hur'}</button></div>${balSvg(q,B.add)}<div class='eqbox'><span>${q.l[0]} + ${q.l[1]}</span><span class='eqsign ${eq?'ok':''}'>${sign}</span><span>${rParts.length?rParts.join(' + '):'?'}</span></div>${!B.done?`<p class='small' style='margin:4px 0'>Tryck på vikterna för att lägga i höger skål:</p><div class='row'>${[1,2,3,4,5].map(w=>`<button class='wbtn' onclick='addBal(${w})'>+${w}</button>`).join('')}</div><div class='row' style='margin-top:8px'><button onclick='B.add=[];B.fb=null;render()'>Töm skålen</button><button class='big' onclick='checkBal()'>⚖️ Kontrollera!</button></div>`:''}${B.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,B.done?'ok':'bad')}<p class='q' style='margin:0'>${B.fb}</p></div>`:''}${B.showHow?`<div class='how'><p>${hintTx}</p><div class='tip'>💬 <b>Tips till vuxen:</b> Likhetstecknet (=) betyder "väger lika mycket som" – inte bara "nu kommer svaret".</div></div>`:''}${B.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextBal()'>Nästa våg →</button>`:''}</div>`;
}
CUSTOM_VIEWS.bal={render:balView};

/* --- 5. SKRAPKORTET (Bild & Ord + Utspridda Skatter i 4x4) --- */
function mkScratchQ(type){
 if(type==='word'){
  const item=WORD_BANK[rnd(WORD_BANK.length)];
  const wrong=shuf(WORD_BANK.filter(x=>x.w!==item.w)).slice(0,3).map(x=>x.w);
  const vis=`<div style='width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box'>${item.v.replace("width='190'","width='222'")}</div>`;
  return{q:'Vilket ord gömmer sig på bilden?',vis,a:item.w,o:shuf([item.w,...wrong]),hint:`${item.hint} Ordet har ${item.w.length} bokstäver och börjar på ${item.w[0]}.`,kind:'ordet'};
 }
 const t=OBJK[rnd(OBJK.length)],target=5+rnd(7),pts=[];
 let guard=0;
 while(pts.length<target&&guard<400){
  guard++;
  const x=30+rnd(180),y=30+rnd(180);
  if(pts.every(([px,py])=>Math.hypot(x-px,y-py)>=38))pts.push([x,y]);
 }
 const cnt=pts.length;
 let svg=`<svg viewBox='0 0 240 240' width='236' height='236' role='img' aria-label='Skrapkort med ${cnt} ${OBJ[t].n}'><rect width='240' height='240' rx='18' fill='var(--soft)'/>`;
 pts.forEach(([x,y])=>{svg+=itemIcon(t,x,y,15)});
 svg+='</svg>';
 return{q:`Hur många ${OBJ[t].n} gömmer sig under kortet?`,vis:svg,a:String(cnt),o:near(cnt).map(String),hint:`Skrapa alla hörn noga! Det är mellan ${Math.max(1,cnt-2)} och ${cnt+2} ${OBJ[t].n} utspridda över kortet.`,kind:'svaret'};
}
function startScratch(){
 const types=shuf(['word','word','count','count',rnd(2)?'word':'count']);
 SC={qs:types.map(mkScratchQ),k:0,stars:0,open:Array(16).fill(false),done:0,pick:null,fb:null,showHow:false};
 view='scratch';render();
}
function scratchCell(idx){
 if(!SC||SC.done||SC.open[idx])return;
 SC.open[idx]=true;beep(1);
 const el=document.querySelector(`.sc-cell[data-sc="${idx}"]`);
 if(el)el.classList.add('open');
 const cnt=SC.open.filter(Boolean).length,pot=cnt<=4?3:cnt<=9?2:1;
 const m=$('#sc-meter');
 if(m)m.innerHTML=`Skrapade rutor: <b>${cnt} av 16</b> &nbsp;•&nbsp; Vinst just nu: <b>${pot} ⭐</b>`;
}
function ansScratch(v){
 if(!SC||SC.done)return;
 const q=SC.qs[SC.k],cnt=SC.open.filter(Boolean).length,pot=cnt<=4?3:cnt<=9?2:1,ok=v===q.a;
 SC.done=1;SC.pick=v;SC.open=Array(16).fill(true);
 if(ok){SC.stars+=pot;S.stars+=pot;save();SC.fb=`✅ ${PR[rnd(PR.length)]} +${pot} ⭐`}
 else{SC.fb=`💛 Nästan! Rätt svar var ${q.a}`}
 if(!cvoice(clean(SC.fb)))beep(ok);
 render();
}
function nextScratch(){
 SC.k++;SC.open=Array(16).fill(false);SC.done=0;SC.pick=null;SC.fb=null;SC.showHow=false;
 if(SC.k>=SC.qs.length)SC.sum=dayInc()+weekInc('scratch');
 render();
}
function initScratch(){
 const box=$('#sc-box');if(!box||!SC||SC.done)return;
 let down=false;
 const hit=(x,y)=>{const el=document.elementFromPoint(x,y);if(el&&el.dataset&&el.dataset.sc!==undefined)scratchCell(+el.dataset.sc)};
 box.onpointerdown=e=>{e.preventDefault();down=true;hit(e.clientX,e.clientY)};
 box.onpointermove=e=>{if(down){e.preventDefault();hit(e.clientX,e.clientY)}};
 box.onpointerup=box.onpointercancel=()=>{down=false};
 box.ontouchmove=e=>{if(e.touches&&e.touches[0]){e.preventDefault();hit(e.touches[0].clientX,e.touches[0].clientY)}};
}
function scratchView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(SC.k>=SC.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Klart! Du samlade ${SC.stars} ⭐</h2>${SC.sum||''}<button class='big' onclick='startScratch()'>Skrapa fler</button></div>`;
 const q=SC.qs[SC.k],cnt=SC.open.filter(Boolean).length,pot=cnt<=4?3:cnt<=9?2:1;
 return b+`<div class='bar'><i style='width:${SC.k/SC.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='q'>${q.q}</div>
  <div class='qtools'><button onclick='SC.showHow=!SC.showHow;render()'>💡 ${SC.showHow?'Dölj ledtråd':'Ledtråd'}</button></div>
  <p id='sc-meter' class='small' style='margin:6px 0'>Skrapade rutor: <b>${cnt} av 16</b> &nbsp;•&nbsp; Vinst just nu: <b>${pot} ⭐</b></p>
  <div class='sc-wrap' id='sc-box'>
   <div class='sc-secret'>${q.vis}</div>
   <div class='sc-grid'>${SC.open.map((o,i)=>`<div class='sc-cell ${o?'open':''}' data-sc='${i}' onclick='scratchCell(${i})'>✨</div>`).join('')}</div>
  </div>
  <div class='opts'>${q.o.map(o=>`<button class='${SC.done&&o===q.a?'r':SC.pick===o&&SC.done?'w':''}' onclick='ansScratch(this.textContent)'>${esc(o)}</button>`).join('')}</div>
  ${SC.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,SC.pick===q.a?'ok':'bad')}<p class='q' style='margin:0'>${SC.fb}</p></div>`:''}
  ${SC.showHow?`<div class='how'><p>🔎 <b>Ledtråd:</b> ${q.hint}</p></div>`:''}
  ${SC.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextScratch()'>Nästa kort →</button>`:'<p class="small">Dra med fingret över guldrutorna för att skrapa fram bilden!</p>'}
 </div>`;
}
CUSTOM_VIEWS.scratch={render:scratchView,init:initScratch};

/* --- 6. MEMORY --- */
const MEM_EMOJI={häst:'🐴',katt:'🐱',hund:'🐶',äpple:'🍎',bok:'📘',röd:'🔴',blå:'🔵',skola:'🏫',vatten:'💧',vän:'🤝'};
function mkMemDeck(mode){
 let pairs=[];
 if(mode==='alpha'){
  shuf(AL).slice(0,6).forEach((l,i)=>pairs.push({id:i,t:l},{id:i,t:l.toLowerCase()}));
 }else if(mode==='math'){
  const used=new Set();
  while(pairs.length<12){
   const a=2+rnd(8),b=1+rnd(9),sum=a+b;
   if(!used.has(sum)){used.add(sum);const id=pairs.length/2;pairs.push({id,t:`${a} + ${b}`},{id,t:String(sum)})}
  }
 }else{
  shuf(EN).slice(0,6).forEach(([sv,en],i)=>pairs.push({id:i,t:`${MEM_EMOJI[sv]||'⭐'} ${sv}`},{id:i,t:en}));
 }
 return shuf(pairs).map((c,idx)=>({...c,idx,open:false,ok:false}));
}
function startMem(mode){
 mode=mode||(ME&&ME.mode)||'alpha';
 clearTimeout(MT);
 ME={mode,cards:mkMemDeck(mode),sel:[],moves:0,lock:false,sum:null};
 view='mem';render();
}
function flipMem(idx){
 if(!ME||ME.lock)return;
 const c=ME.cards[idx];
 if(!c||c.open||c.ok)return;
 c.open=true;ME.sel.push(c);beep(1);render();
 if(ME.sel.length===2){
  ME.moves++;ME.lock=true;
  const[a,b]=ME.sel;
  if(a.id===b.id){
   a.ok=b.ok=true;ME.sel=[];ME.lock=false;
   if(ME.cards.every(x=>x.ok)){
    const bonus=ME.moves<=10?4:3;
    S.stars+=bonus;save();
    ME.bonus=bonus;
    ME.sum=dayInc()+weekInc('mem');
    if(!cvoice('Grattis, du hittade alla par!'))beep(1);
   }
   render();
  }else{
   MT=setTimeout(()=>{a.open=b.open=false;ME.sel=[];ME.lock=false;render()},950);
  }
 }
}
function memView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 const done=ME.cards.every(x=>x.ok);
 const modes=[['alpha','🔤 A – a'],['math','➕ Matte'],['en','🇬🇧 Engelska']];
 return b+`<div class='card' style='text-align:center'>
  <div class='row' style='margin-bottom:8px'>${modes.map(([m,lbl])=>`<button style='padding:8px 6px;font-size:16px;${ME.mode===m?'background:var(--acc);color:#fff':''}' onclick='startMem("${m}")'>${lbl}</button>`).join('')}</div>
  <p class='small' style='margin:4px 0'>Hitta alla 6 par! &nbsp;•&nbsp; Försök: <b>${ME.moves}</b></p>
  <div class='mem-grid'>${ME.cards.map(c=>`<button class='mem-card ${c.ok?'ok':c.open?'open':''}' onclick='flipMem(${c.idx})'>${c.open||c.ok?esc(c.t):'🦫'}</button>`).join('')}</div>
  ${done?`<div class='stage'>${avStage(150,'ok')}</div><h2>Alla par hittade på ${ME.moves} försök! +${ME.bonus} ⭐</h2>${ME.sum||''}<button class='big' onclick='startMem("${ME.mode}")'>Spela igen</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.mem={render:memView};
