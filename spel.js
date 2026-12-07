(function(){
const st=document.createElement('style');
st.textContent=`
.sc-wrap{position:relative;width:244px;height:244px;margin:10px auto;border-radius:22px;background:var(--soft);border:3px solid var(--acc);overflow:hidden;touch-action:none;user-select:none}
.sc-secret{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--ink)}
.sc-grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:2px;padding:3px}
.sc-cell{background:linear-gradient(135deg,#ffd166,#f4a261);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:18px;color:#7a4e00;cursor:pointer;transition:transform .2s,opacity .22s;box-shadow:inset 0 2px 3px rgba(255,255,255,.65)}
.sc-cell.open{opacity:0;transform:scale(.55);pointer-events:none}
.mem-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.mem-card{aspect-ratio:1/1;border-radius:16px;font-size:21px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:4px;text-align:center;background:var(--acc);color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.15);transition:transform .2s,background .2s}
.mem-card.open{background:var(--soft);color:var(--ink);border:2.5px solid var(--acc);transform:scale(1.02)}
.mem-card.ok{background:var(--ok);color:#fff;border:2.5px solid var(--ok)}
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
})();

GAMES.push(
 {k:'dots',t:'⭐ Prickar',fn:'startDots()'},
 {k:'trace',t:'✏️ Rita bokstäver',fn:'startTrace()'},
 {k:'sub',t:'👀 Snabb-öga',fn:'startSub()'},
 {k:'bal',t:'⚖️ Balansvågen',fn:'startBal()'},
 {k:'scratch',t:'🎟️ Skrapkortet',fn:'startScratch()'},
 {k:'mem',t:'🃏 Memory',fn:'startMem()'},
 {k:'pop',t:'🎈 Panga ballonger',fn:'startPop()'},
 {k:'word',t:'🧩 Ordpussel',fn:'startWord()'},
 {k:'tongue',t:'🏍️ Tunggympa',fn:'startTongue()'}
);

let D=null,T=null,Z=null,B=null,SC=null,ME=null,PO=null,WO=null,TG=null;
let ZT,MT,WT,TA,CV,cx,pen=false,fp=null,tgAudio=null,tgCtx=null;
const TS=320;

function stopTgAudio(){
 try{if(tgAudio){tgAudio.pause();tgAudio.currentTime=0}}catch(e){}
 try{if(tgCtx){tgCtx.close();tgCtx=null}}catch(e){}
}

CLEANUPS.push(()=>{clearTimeout(ZT);clearTimeout(MT);clearTimeout(WT);cancelAnimationFrame(TA);stopTgAudio()});

/* --- 1. PRICK-TILL-PRICK --- */
const DOT_SHAPES=[
 {id:'star',n:'⭐ Stjärna',bg:'sky',fill:'#ffd166',hi:'#fff3b0',sh:'#c98a00',anim:'dot-pop',pts:Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?48:106;return[Math.round(150+r*Math.cos(a)),Math.round(155+r*Math.sin(a))]}),
  art:`<circle cx='137' cy='148' r='4.2' fill='#2b1d12'/><circle cx='138.5' cy='146.5' r='1.5' fill='#fff'/><circle cx='163' cy='148' r='4.2' fill='#2b1d12'/><circle cx='164.5' cy='146.5' r='1.5' fill='#fff'/><path d='M141 163 Q150 173 159 163' stroke='#2b1d12' stroke-width='2.6' fill='none' stroke-linecap='round'/><ellipse cx='130' cy='158' rx='5.5' ry='3.5' fill='#f4a6a0' opacity='.8'/><ellipse cx='170' cy='158' rx='5.5' ry='3.5' fill='#f4a6a0' opacity='.8'/>`},
 {id:'santa',n:'🎅 Tomte',bg:'snow',fill:'#e63946',hi:'#ff7580',sh:'#9e1924',anim:'dot-pop',pts:[[150,36],[114,78],[88,108],[82,142],[92,194],[122,238],[150,254],[178,238],[208,194],[218,142],[212,108],[186,78]],
  art:`<path d='M86 146 Q150 162 214 146 L208 194 L178 238 L150 254 L122 238 L92 194 Z' fill='#fff'/><ellipse cx='150' cy='132' rx='46' ry='24' fill='#f8dec4'/><rect x='84' y='100' width='132' height='15' rx='7' fill='#fff'/><circle cx='150' cy='34' r='10.5' fill='#fff'/><circle cx='135' cy='128' r='3.5' fill='#2b1d12'/><circle cx='165' cy='128' r='3.5' fill='#2b1d12'/><circle cx='150' cy='139' r='6.5' fill='#ef5b5b'/><circle cx='148' cy='137' r='2' fill='#ffb8b8'/>`},
 {id:'horse',n:'🐴 Häst',bg:'meadow',fill:'#d99b66',hi:'#f5cc9e',sh:'#9e6534',anim:'dot-pop',pts:[[64,116],[124,116],[144,62],[154,36],[172,56],[212,78],[208,100],[172,106],[168,144],[174,234],[154,234],[144,166],[96,166],[88,234],[68,234],[54,154]],
  art:`<path d='M60 118 Q28 106 34 148 Q40 166 56 160 Z' fill='#6d3b7c'/><path d='M144 58 Q122 76 130 110 L142 108 Z' fill='#6d3b7c'/><circle cx='172' cy='72' r='4' fill='#2b1d12'/><circle cx='173.5' cy='70.5' r='1.4' fill='#fff'/><circle cx='203' cy='87' r='2.5' fill='#6b4428'/><rect x='68' y='226' width='20' height='8' fill='#4a2c18'/><rect x='154' y='226' width='20' height='8' fill='#4a2c18'/>`},
 {id:'elephant',n:'🐘 Elefant',bg:'meadow',fill:'#9db4c0',hi:'#c9dce6',sh:'#627a87',anim:'dot-pop',pts:[[58,112],[124,96],[174,94],[210,116],[226,164],[246,188],[234,204],[202,174],[184,152],[180,236],[156,236],[148,182],[104,182],[96,236],[72,236],[52,156]],
  art:`<ellipse cx='162' cy='132' rx='22' ry='28' fill='#7c98a6'/><circle cx='192' cy='120' r='4' fill='#2b1d12'/><circle cx='193.5' cy='118.5' r='1.4' fill='#fff'/><path d='M202 152 Q222 158 226 146' stroke='#fff' stroke-width='4.5' fill='none' stroke-linecap='round'/><path d='M54 128 Q38 134 42 152' stroke='#627a87' stroke-width='3' fill='none' stroke-linecap='round'/>`},
 {id:'ship',n:'🏴‍☠️ Piratskepp',bg:'sea',fill:'#9e6534',hi:'#c99359',sh:'#5e3818',anim:'dot-rock',pts:[[46,170],[74,224],[220,224],[254,170],[186,170],[164,154],[164,70],[146,42],[114,54],[138,68],[100,112],[118,154],[138,170],[76,170]],
  art:`<polygon points='138,68 164,70 164,154 118,154 100,112' fill='#fff'/><polygon points='146,42 138,68 114,54' fill='#2b2d42'/><circle cx='138' cy='112' r='10' fill='#2b2d42'/><path d='M130 124 L146 102 M130 102 L146 124' stroke='#2b2d42' stroke-width='2.5'/><circle cx='106' cy='196' r='6' fill='#ffd166'/><circle cx='148' cy='196' r='6' fill='#ffd166'/><circle cx='190' cy='196' r='6' fill='#ffd166'/>`},
 {id:'capy',n:'🦫 Capybara',bg:'meadow',fill:'#c69359',hi:'#e3b57e',sh:'#8c5d32',anim:'dot-pop',pts:[[56,146],[96,116],[144,106],[160,76],[192,76],[232,94],[230,126],[196,136],[192,216],[168,216],[158,178],[98,178],[88,216],[64,216]],
  art:`<circle cx='178' cy='66' r='9.5' fill='#ff9f1c' stroke='#d96b00' stroke-width='1.2'/><circle cx='175' cy='63' r='3.5' fill='#ffd166' opacity='.8'/><ellipse cx='183' cy='56' rx='5.5' ry='2.5' transform='rotate(-25 183 56)' fill='#2ec4b6'/><ellipse cx='216' cy='110' rx='16' ry='14' fill='#8c5d32'/><line x1='184' y1='96' x2='196' y2='96' stroke='#2b1d12' stroke-width='3.2' stroke-linecap='round'/><circle cx='222' cy='104' r='2.5' fill='#2b1d12'/>`},
 {id:'crown',n:'👑 Krona',bg:'sky',fill:'#ffd166',hi:'#fff3b0',sh:'#c98a00',anim:'dot-pop',pts:[[56,196],[44,96],[92,140],[118,74],[150,132],[182,74],[208,140],[256,96],[244,196],[150,206]],
  art:`<circle cx='96' cy='172' r='7.5' fill='#e63946' stroke='#fff' stroke-width='1.5'/><circle cx='150' cy='168' r='9.5' fill='#4a90e2' stroke='#fff' stroke-width='1.5'/><circle cx='204' cy='172' r='7.5' fill='#2e9e5b' stroke='#fff' stroke-width='1.5'/>`},
 {id:'rocket',n:'🚀 Raket',bg:'sky',fill:'#f8fafc',hi:'#ffffff',sh:'#94a3b8',anim:'dot-pop',pts:[[150,36],[182,88],[186,168],[222,208],[182,204],[170,224],[150,252],[130,224],[118,204],[78,208],[114,168],[118,88]],
  art:`<polygon points='150,36 182,88 118,88' fill='#ef5b5b'/><polygon points='78,208 114,168 118,204' fill='#ef5b5b'/><polygon points='222,208 186,168 182,204' fill='#ef5b5b'/><polygon class='dot-flame' points='170,224 150,262 130,224' fill='#ff9f1c'/><polygon class='dot-flame' points='161,224 150,248 139,224' fill='#ffd166'/><circle cx='150' cy='134' r='19' fill='#4a90e2' stroke='#2b2d42' stroke-width='3'/><circle cx='144' cy='128' r='5' fill='#fff' opacity='.6'/>`},
 {id:'heart',n:'❤️ Hjärta',bg:'sky',fill:'#ef6f9a',hi:'#ff9ebb',sh:'#b83b66',anim:'dot-pop',pts:[[150,94],[188,60],[232,78],[242,124],[210,176],[150,236],[90,176],[58,124],[68,78],[112,60]],
  art:`<ellipse cx='106' cy='96' rx='14' ry='8' transform='rotate(-32 106 96)' fill='#fff' opacity='.45'/><circle cx='126' cy='134' r='4.5' fill='#2b1d12'/><circle cx='174' cy='134' r='4.5' fill='#2b1d12'/><path d='M138 152 Q150 164 162 152' stroke='#2b1d12' stroke-width='3' fill='none' stroke-linecap='round'/>`},
 {id:'castle',n:'🏰 Slott',bg:'meadow',fill:'#f2c94c',hi:'#fff099',sh:'#c99a1e',anim:'dot-pop',pts:[[64,230],[64,116],[84,116],[84,138],[116,138],[116,86],[150,44],[184,86],[184,138],[216,138],[216,116],[236,116],[236,230],[172,230],[150,192],[128,230]],
  art:`<polygon points='116,86 150,44 184,86' fill='#ef6f9a'/><rect x='143' y='108' width='14' height='22' rx='7' fill='#4a90e2'/><rect x='70' y='148' width='10' height='16' rx='5' fill='#4a90e2'/><rect x='220' y='148' width='10' height='16' rx='5' fill='#4a90e2'/>`},
 {id:'butterfly',n:'🦋 Fjäril',bg:'meadow',fill:'#ff9f1c',hi:'#ffd166',sh:'#c96b00',anim:'dot-pop',pts:[[150,92],[196,54],[242,88],[220,140],[232,192],[178,216],[150,194],[122,216],[68,192],[80,140],[58,88],[104,54]],
  art:`<rect x='145' y='88' width='10' height='106' rx='5' fill='#6b4428'/><path d='M147 88 Q136 66 128 68 M153 88 Q164 66 172 68' stroke='#6b4428' stroke-width='2.5' fill='none' stroke-linecap='round'/><circle cx='104' cy='96' r='13' fill='#ef6f9a'/><circle cx='196' cy='96' r='13' fill='#ef6f9a'/><circle cx='102' cy='174' r='9.5' fill='#4ecdc4'/><circle cx='198' cy='174' r='9.5' fill='#4ecdc4'/>`},
 {id:'dino',n:'🦖 Dinosaurie',bg:'meadow',fill:'#4caf7a',hi:'#82e0ad',sh:'#2b7a50',anim:'dot-pop',pts:[[44,188],[92,152],[128,112],[162,56],[196,46],[224,64],[214,86],[184,88],[176,148],[180,226],[156,226],[148,184],[112,184],[104,226],[80,226],[74,182]],
  art:`<polygon points='102,140 112,118 122,120' fill='#ffd166'/><polygon points='128,112 134,90 144,94' fill='#ffd166'/><polygon points='146,84 150,64 160,68' fill='#ffd166'/><circle cx='194' cy='62' r='4' fill='#2b1d12'/><circle cx='195.5' cy='60.5' r='1.4' fill='#fff'/><path d='M202 76 Q210 81 218 75' stroke='#2b1d12' stroke-width='2.2' fill='none' stroke-linecap='round'/>`}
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
 if(bg==='sky')return`<rect width='300' height='300' rx='18' fill='#1b2a4a'/><circle cx='42' cy='46' r='16' fill='#ffd166' opacity='.9'/><circle cx='49' cy='41' r='14' fill='#1b2a4a'/>${[[95,38],[242,48],[265,112],[34,142],[258,236],[46,252]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='2' fill='#fff' opacity='.75'/>`).join('')}`;
 if(bg==='sea')return`<rect width='300' height='300' rx='18' fill='#dff4fb'/><circle cx='252' cy='46' r='18' fill='#ffd166' opacity='.85'/><path d='M0 226 Q75 212 150 226 T300 226 V300 H0 Z' fill='#74c0fc' opacity='.5'/><path d='M0 246 Q75 234 150 246 T300 246 V300 H0 Z' fill='#4a90e2' opacity='.55'/>`;
 if(bg==='snow')return`<rect width='300' height='300' rx='18' fill='#e3f2fd'/><path d='M0 242 Q90 222 180 242 T300 236 V300 H0 Z' fill='#fff'/>${[[44,44],[252,52],[38,148],[262,158],[62,210],[244,212]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3.5' fill='#fff' opacity='.9'/>`).join('')}`;
 return`<rect width='300' height='300' rx='18' fill='#eaf8f5'/><path d='M0 224 Q90 202 180 224 T300 218 V300 H0 Z' fill='#b7e4c7' opacity='.65'/>`;
}
function dotLabels(pts){const n=pts.length,area=pts.reduce((s,p,i)=>{const q=pts[(i+1)%n];return s+(q[0]-p[0])*(q[1]+p[1])},0),sgn=area<0?1:-1;
 const L=pts.map((p,i)=>{const a=pts[(i-1+n)%n],b=pts[(i+1)%n];
  let nx1=sgn*(p[1]-a[1]),ny1=-sgn*(p[0]-a[0]),l1=Math.hypot(nx1,ny1)||1;nx1/=l1;ny1/=l1;
  let nx2=sgn*(b[1]-p[1]),ny2=-sgn*(b[0]-p[0]),l2=Math.hypot(nx2,ny2)||1;nx2/=l2;ny2/=l2;
  let bx=nx1+nx2,by=ny1+ny2,bl=Math.hypot(bx,by);
  if(bl<.15){bx=nx1;by=ny1;bl=1}
  return[Math.max(18,Math.min(282,p[0]+bx/bl*20)),Math.max(20,Math.min(286,p[1]+by/bl*20+4))]});
 for(let pass=0;pass<2;pass++)for(let i=0;i<n;i++){
  for(let j=0;j<n;j++){const d=Math.hypot(L[i][0]-pts[j][0],L[i][1]-pts[j][1]);
   if(d<18){const a=Math.atan2(L[i][1]-pts[j][1],L[i][0]-pts[j][0]);L[i][0]=Math.max(18,Math.min(282,pts[j][0]+Math.cos(a)*21));L[i][1]=Math.max(20,Math.min(286,pts[j][1]+Math.sin(a)*21))}}
  for(let j=0;j<i;j++){const d=Math.hypot(L[i][0]-L[j][0],L[i][1]-L[j][1]);
   if(d<16){const a=Math.atan2(L[i][1]-L[j][1],L[i][0]-L[j][0])||.5;L[i][0]=Math.max(18,Math.min(282,L[i][0]+Math.cos(a)*10));L[i][1]=Math.max(20,Math.min(286,L[i][1]+Math.sin(a)*10))}}}
 return L;
}
function startDots(si,mi){
 if(si===undefined)si=S.dotSi!==undefined?S.dotSi:0;
 if(mi===undefined)mi=S.dotMi!==undefined?S.dotMi:0;
 S.dotSi=si;S.dotMi=mi;save();
 const sh=DOT_SHAPES[si],md=DOT_MODES[mi],lbls=sh.pts.map((_,i)=>md.lbl(i,sh.pts.length)),lpos=dotLabels(sh.pts);
 D={si,mi,sh,md,P:sh.pts,lbls,lpos,k:-1,done:0,drag:null,dragging:false,sparks:[],bad:-1,msg:`Börja på ${lbls[0]}!`};view='dots';render();
}
function randDots(){let si=rnd(DOT_SHAPES.length);if(si===D.si)si=(si+1)%DOT_SHAPES.length;startDots(si,D.mi)}
function dot(i){if(!D||D.done)return false;const nx=D.k+1,N=D.P.length;
 if(nx<N&&i===nx){D.k=nx;D.bad=-1;D.sparks=D.P[i];beep(1);
  D.msg=nx<N-1?`Bra! Dra eller tryck till ${D.lbls[nx+1]}!`:`Nästan klart! Dra till ${D.lbls[0]} för att stänga bilden!`;
  render();return true}
 if(nx===N&&i===0){D.done=1;D.drag=null;D.dragging=false;D.bad=-1;D.sparks=D.P[0];beep(1);
  const nm=D.sh.n.replace(/^[^\p{L}]+/u,'').toLowerCase();D.msg=`Du ritade en ${nm}! +2 ⭐`;S.stars+=2;D.sum=dayInc()+weekInc('dots');
  render();return true}
 D.bad=i;beep(0);D.msg=nx<N?`Leta efter ${D.lbls[nx]}!`:`Dra eller tryck på ${D.lbls[0]} igen!`;render();return false;
}
function svgPt(e,id,w,h){const svg=$(id);if(!svg)return null;const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]}
function initDots(){const svg=$('#dsvg');if(!svg||!D||D.done)return;
 svg.onpointerdown=e=>{e.preventDefault();const p=svgPt(e,'#dsvg',300,300);if(!p)return;
  const N=D.P.length,nx=(D.k+1)%N;
  if(Math.hypot(p[0]-D.P[nx][0],p[1]-D.P[nx][1])<=26){D.dragging=true;D.drag=p;dot(nx);return}
  if(D.k>=0&&Math.hypot(p[0]-D.P[D.k][0],p[1]-D.P[D.k][1])<=26){D.dragging=true;D.drag=p;render();return}
  let nearI=-1,bd=26;D.P.forEach((pt,idx)=>{const d=Math.hypot(p[0]-pt[0],p[1]-pt[1]);if(d<bd){bd=d;nearI=idx}});
  if(nearI>=0)dot(nearI)};
}
document.addEventListener('pointermove',e=>{
 if(view==='dots'&&D&&D.dragging&&!D.done){const p=svgPt(e,'#dsvg',300,300);if(!p)return;
  D.drag=p;const N=D.P.length,nx=(D.k+1)%N;
  if(Math.hypot(p[0]-D.P[nx][0],p[1]-D.P[nx][1])<=22){dot(nx);return}
  const ln=$('#dprev');if(ln){ln.setAttribute('x2',p[0]);ln.setAttribute('y2',p[1])}}
 if(view==='tongue'&&TG&&TG.dragging&&!TG.trackDone){const p=svgPt(e,'#tgsvg',300,170);if(!p)return;
  const veh=$('#tg-veh');if(veh)veh.setAttribute('transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);
  const tr=TG_TRACKS[TG.ti],nx=TG.prog+1;
  if(nx<tr.pts.length&&Math.hypot(p[0]-tr.pts[nx][0],p[1]-tr.pts[nx][1])<=28){
   TG.prog=nx;
   if(TG.prog>=tr.pts.length-1){TG.trackDone=true;TG.dragging=false;beep(1)}
   render();
  }}
});
document.addEventListener('pointerup',()=>{
 if(view==='dots'&&D&&D.dragging){D.dragging=false;D.drag=null;render()}
 if(view==='tongue'&&TG&&TG.dragging){TG.dragging=false;render()}
});
function dotsView(){const{P,k,done,sh,lbls,lpos,si,mi,drag,sparks,bad}=D,pts=P.slice(0,k+1).map(p=>p[0]+','+p[1]).join(' '),dark=sh.bg==='sky';
 const so=DOT_SHAPES.map((x,i)=>`<option value='${i}' ${i===si?'selected':''}>${x.n}</option>`).join('');
 const mo=DOT_MODES.map((x,i)=>`<option value='${i}' ${i===mi?'selected':''}>${x.n}</option>`).join('');
 let s=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div><div class='card' style='text-align:center'><div class='row' style='margin-bottom:6px'><select aria-label='Välj figur' onchange='startDots(+this.value,${mi})'>${so}</select><select aria-label='Välj följd' onchange='startDots(${si},+this.value)'>${mo}</select></div><div class='row' style='margin-bottom:6px'><button onclick='randDots()'>🎲 Slumpa figur</button><button onclick='startDots(${si},${mi})'>🔄 Börja om</button></div><div class='sketch'><svg id='dsvg' viewBox='0 0 300 300' width='100%' style='display:block;touch-action:none;user-select:none'>${dotBgSvg(sh.bg)}`;
 s+=`<defs><linearGradient id='dfill' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='${sh.hi}'/><stop offset='55%' stop-color='${sh.fill}'/><stop offset='100%' stop-color='${sh.sh}'/></linearGradient></defs>`;
 if(done){s+=`<g class='${sh.anim}'><polygon points='${P.map(p=>p[0]+','+p[1]).join(' ')}' fill='url(#dfill)' stroke='${sh.sh}' stroke-width='4' stroke-linejoin='round'/>${sh.art||''}</g>`;
  if(sh.bg==='sea')s+=`<path d='M0 226 Q75 212 150 226 T300 226 V300 H0 Z' fill='#4a90e2' opacity='.65'/>`}
 else{
  if(k>0)s+=`<polyline points='${pts}' fill='none' stroke='rgba(239,111,154,.3)' stroke-width='11' stroke-linecap='round' stroke-linejoin='round'/><polyline points='${pts}' fill='none' stroke='#ef6f9a' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round'/>`;
  if(drag&&k>=0)s+=`<line id='dprev' x1='${P[k][0]}' y1='${P[k][1]}' x2='${drag[0]}' y2='${drag[1]}' stroke='#2f8f83' stroke-width='4' stroke-dasharray='6 5' stroke-linecap='round'/>`;
  P.forEach((p,i)=>{const[lx,ly]=lpos[i],cur=i===k,startHint=k===-1&&i===0;
   s+=`<g class='${bad===i?'dot-bad':''}'>`;
   if(cur||startHint)s+=`<circle class='dot-pulse' cx='${p[0]}' cy='${p[1]}' r='13' fill='${cur?'#ef6f9a':'#2e9e5b'}'/>`;
   s+=`<circle cx='${p[0]}' cy='${p[1]+2}' r='8.5' fill='rgba(0,0,0,.22)'/><circle cx='${p[0]}' cy='${p[1]}' r='8.5' fill='${i<=k?'#2e9e5b':'#ffd166'}' stroke='#fff' stroke-width='2'/><circle cx='${p[0]-2.5}' cy='${p[1]-2.5}' r='2.5' fill='#fff' opacity='.75'/>`;
   s+=`<text x='${lx}' y='${ly}' font-size='14.5' font-weight='600' text-anchor='middle' fill='${dark?'#fff':'#23403b'}' stroke='${dark?'#1b2a4a':'#fff'}' stroke-width='3' paint-order='stroke'>${lbls[i]}</text></g>`});
 }
 if(sparks&&sparks.length){const[sx,sy]=sparks;s+=`<g class='dot-spark'>${[[-16,-14],[16,-12],[-14,14],[15,13]].map(([dx,dy])=>`<text x='${sx+dx}' y='${sy+dy}' font-size='13' text-anchor='middle'>✨</text>`).join('')}</g>`}
 s+=`</svg></div><p class='q' aria-live='polite'>${D.msg}</p>${done?`<div class='stage'>${avStage(130,'ok')}</div>${D.sum||''}<button class='big' onclick='startDots(${(si+1)%DOT_SHAPES.length},${mi})'>Nästa figur →</button>`:'<p class="small">Dra med fingret mellan prickarna eller tryck på nästa i ordning</p>'}</div>`;return s;
}
CUSTOM_VIEWS.dots={render:dotsView,init:initDots};

/* --- 2. RITA BOKSTÄVER --- */
const STROKES={
 A:[[[50,22],[26,74]],[[50,22],[74,74]],[[35,55],[65,55]]],
 B:[[[30,22],[30,74]],[[30,22],[54,22],[64,34],[54,47],[30,47],[57,47],[68,60],[56,74],[30,74]]],
 C:[[[68,32],[52,22],[32,32],[28,48],[32,64],[52,74],[68,64]]],
 D:[[[30,22],[30,74]],[[30,22],[54,22],[70,36],[70,60],[54,74],[30,74]]],
 E:[[[32,22],[32,74]],[[32,22],[68,22]],[[32,47],[62,47]],[[32,74],[68,74]]],
 F:[[[32,22],[32,74]],[[32,22],[68,22]],[[32,47],[62,47]]],
 G:[[[68,32],[52,22],[32,32],[28,48],[32,64],[52,74],[68,64],[68,50],[52,50]]],
 H:[[[30,22],[30,74]],[[70,22],[70,74]],[[30,47],[70,47]]],
 I:[[[50,22],[50,74]]],
 J:[[[60,22],[60,60],[54,72],[42,74],[32,66]]],
 K:[[[32,22],[32,74]],[[68,22],[34,49]],[[42,44],[68,74]]],
 L:[[[32,22],[32,74],[68,74]]],
 M:[[[24,22],[24,74]],[[24,22],[50,56]],[[76,22],[50,56]],[[76,22],[76,74]]],
 N:[[[28,22],[28,74]],[[28,22],[72,74]],[[72,22],[72,74]]],
 O:[[[50,22],[32,30],[26,48],[32,66],[50,74],[68,66],[74,48],[68,30],[50,22]]],
 P:[[[32,22],[32,74]],[[32,22],[56,22],[68,34],[56,48],[32,48]]],
 Q:[[[50,22],[32,30],[26,48],[32,66],[50,74],[68,66],[74,48],[68,30],[50,22]],[[56,60],[74,76]]],
 R:[[[32,22],[32,74]],[[32,22],[56,22],[68,34],[56,48],[32,48]],[[48,48],[68,74]]],
 S:[[[66,30],[50,22],[34,30],[38,44],[62,52],[66,66],[50,74],[32,66]]],
 T:[[[50,22],[50,74]],[[26,22],[74,22]]],
 U:[[[30,22],[30,58],[38,72],[50,74],[62,72],[70,58],[70,22]]],
 V:[[[28,22],[50,74],[72,22]]],
 W:[[[20,22],[35,74],[50,40],[65,74],[80,22]]],
 X:[[[28,22],[72,74]],[[72,22],[28,74]]],
 Y:[[[28,22],[50,48]],[[72,22],[50,48]],[[50,48],[50,74]]],
 Z:[[[28,22],[72,22],[28,74],[72,74]]],
 Å:[[[50,26],[26,74]],[[50,26],[74,74]],[[35,57],[65,57]],[[50,11],[45,15],[50,20],[55,15],[50,11]]],
 Ä:[[[50,26],[26,74]],[[50,26],[74,74]],[[35,57],[65,57]],[[40,15]],[[60,15]]],
 Ö:[[[50,26],[32,33],[26,50],[32,67],[50,74],[68,67],[74,50],[68,33],[50,26]],[[40,15]],[[60,15]]],
 a:[[[64,53],[50,46],[36,52],[34,61],[38,70],[50,74],[64,67]],[[64,46],[64,74]]],
 b:[[[36,22],[36,74]],[[36,52],[50,46],[64,52],[66,61],[62,70],[50,74],[36,68]]],
 c:[[[64,52],[50,46],[36,52],[34,61],[38,70],[50,74],[64,68]]],
 d:[[[64,53],[50,46],[36,52],[34,61],[38,70],[50,74],[64,67]],[[64,22],[64,74]]],
 e:[[[35,60],[65,60],[63,51],[50,46],[37,51],[34,61],[38,70],[50,74],[63,69]]],
 f:[[[60,26],[52,22],[45,27],[45,74]],[[34,46],[58,46]]],
 g:[[[64,53],[50,46],[36,52],[34,61],[38,70],[50,74],[64,67]],[[64,46],[64,83],[58,91],[46,92],[38,87]]],
 h:[[[36,22],[36,74]],[[36,54],[48,46],[60,48],[64,57],[64,74]]],
 i:[[[50,46],[50,74]],[[50,35]]],
 j:[[[54,46],[54,83],[48,91],[38,92],[32,87]],[[54,35]]],
 k:[[[36,22],[36,74]],[[62,46],[38,60]],[[45,56],[64,74]]],
 l:[[[50,22],[50,74]]],
 m:[[[26,46],[26,74]],[[26,53],[36,46],[47,48],[50,57],[50,74]],[[50,53],[60,46],[71,48],[74,57],[74,74]]],
 n:[[[36,46],[36,74]],[[36,54],[48,46],[60,48],[64,57],[64,74]]],
 o:[[[50,46],[37,51],[34,60],[37,69],[50,74],[63,69],[66,60],[63,51],[50,46]]],
 p:[[[36,46],[36,92]],[[36,52],[50,46],[64,52],[66,61],[62,70],[50,74],[36,68]]],
 q:[[[64,53],[50,46],[36,52],[34,61],[38,70],[50,74],[64,67]],[[64,46],[64,92]]],
 r:[[[40,46],[40,74]],[[40,55],[49,46],[60,47],[64,52]]],
 s:[[[61,51],[50,46],[38,51],[41,59],[59,63],[62,70],[50,74],[37,69]]],
 t:[[[48,30],[48,74]],[[35,46],[63,46]]],
 u:[[[36,46],[36,64],[41,72],[50,74],[59,71],[64,63]],[[64,46],[64,74]]],
 v:[[[34,46],[50,74],[66,46]]],
 w:[[[24,46],[37,74],[50,52],[63,74],[76,46]]],
 x:[[[35,46],[65,74]],[[65,46],[35,74]]],
 y:[[[35,46],[50,72]],[[65,46],[40,92]]],
 z:[[[35,46],[65,46],[35,74],[65,74]]],
 å:[[[64,53],[50,46],[36,52],[34,61],[38,70],[50,74],[64,67]],[[64,46],[64,74]],[[50,29],[45,34],[50,39],[55,34],[50,29]]],
 ä:[[[64,53],[50,46],[36,52],[34,61],[38,70],[50,74],[64,67]],[[64,46],[64,74]],[[42,35]],[[58,35]]],
 ö:[[[50,46],[37,51],[34,60],[37,69],[50,74],[63,69],[66,60],[63,51],[50,46]],[[42,35]],[[58,35]]]
};
function sampleStroke(pts){if(pts.length===1)return[[pts[0][0],pts[0][1]]];const out=[[pts[0][0],pts[0][1]]];
 for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/3.5));
  for(let k=1;k<=n;k++)out.push([x0+(x1-x0)*k/n,y0+(y1-y0)*k/n])}
 return out;
}
function prepLetter(l){return(STROKES[l]||STROKES.A).map(sampleStroke)}
function startTrace(){cancelAnimationFrame(TA);const w=(S.al&&S.al.cur&&S.al.cur.wrong)||[],pool=w.length?w:AL;
 T={qs:Array.from({length:5},()=>{const l=pool[rnd(pool.length)],ch=rnd(2)?l:l.toLowerCase();return{l:ch,st:prepLetter(ch)}}),k:0,ok:0,si:0,pi:-1,done:0,demo:null};view='trace';render();
}
function traceView(){const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(T.k>=T.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>${T.ok} av ${T.qs.length} bokstäver godkända!</h2>${T.sum||''}<button class='big' onclick='startTrace()'>Rita fler</button></div>`;
 const L=T.qs[T.k].l,tot=T.qs[T.k].st.length;return b+`<div class='card' style='text-align:center'><div class='q'>Skriv den ${L===L.toLowerCase()?'lilla':'stora'} bokstaven <span style='color:var(--acc)'>${L}</span></div><p class='small'>Bokstav ${T.k+1} av ${T.qs.length} &nbsp;•&nbsp; Penndrag ${Math.min(T.si+1,tot)} av ${tot}</p><div class='qtools' style='margin-bottom:6px'><button onclick='demoT()'>💡 Visa hur</button></div><canvas id='cv' style='touch-action:none;width:100%;max-width:320px;background:var(--card);border-radius:20px;border:2px solid var(--soft)'></canvas><p class='q' id='tm' aria-live='polite'>Börja på den gröna pricken 1</p><div class='row'><button onclick='clearT()'>Rensa</button>${T.done?`<button class='big' onclick='nextT()'>Nästa bokstav →</button>`:''}</div></div>`;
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
 const step=ts=>{if(!T||view!=='trace')return;if(ts-last>32){last=ts;T.demo={si,pi};drawTrace();pi++;
  if(pi>=st[si].length){pi=0;si++;if(si>=st.length){setTimeout(()=>{if(T){T.demo=null;drawTrace()}},450);return}}}
  TA=requestAnimationFrame(step)};TA=requestAnimationFrame(step);
}
function finishStroke(){const st=T.qs[T.k].st;T.si++;T.pi=-1;pen=false;fp=null;
 if(T.si>=st.length){T.done=1;T.ok++;S.stars++;save();const msg='✅ '+PR[rnd(PR.length)]+' +1 ⭐';if(!cvoice(clean(msg)))beep(1);render();$('#tm').textContent=msg}
 else{beep(1);render();$('#tm').textContent=`Bra! Gör nu drag ${T.si+1} vid den gröna pricken`}
}
function stepTrace(p){if(!T||T.done)return;const st=T.qs[T.k].st,pts=st[T.si];if(!pts)return;
 if(pts.length===1){if(Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])<=17)finishStroke();return}
 if(T.pi<0){if(Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])<=16){T.pi=0;drawTrace()}else $('#tm').textContent=`Börja på den gröna pricken ${T.si+1}!`;return}
 let best=-1,bd=999;const lim=Math.min(pts.length-1,T.pi+7);
 for(let k=T.pi+1;k<=lim;k++){const d=Math.hypot(p[0]-pts[k][0],p[1]-pts[k][1]);if(d<bd){bd=d;best=k}}
 if(best>T.pi&&bd<=16){T.pi=best;if(T.pi>=pts.length-2&&Math.hypot(p[0]-pts[pts.length-1][0],p[1]-pts[pts.length-1][1])<=16){finishStroke();return}}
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

/* --- GEMENSAM ORDBANK MED BILDSTÖD --- */
const WORD_BANK=[
 {w:'SOL',cat:'🌿 Natur & NO',hint:'Lyser och värmer jorden på dagen.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><circle cx='100' cy='46' r='22' fill='#ffd166' stroke='#f59e0b' stroke-width='2.5'/>${[0,45,90,135,180,225,270,315].map(d=>{const r=d*Math.PI/180;return`<line x1='${100+28*Math.cos(r)}' y1='${46+28*Math.sin(r)}' x2='${100+38*Math.cos(r)}' y2='${46+38*Math.sin(r)}' stroke='#f59e0b' stroke-width='3.5' stroke-linecap='round'/>`}).join('')}</svg>`},
 {w:'MÅNE',cat:'🌿 Natur & NO',hint:'Lyser på natthimlen tillsammans med stjärnorna.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#1b2a4a'/><circle cx='104' cy='46' r='24' fill='#ffd166'/><circle cx='116' cy='40' r='21' fill='#1b2a4a'/><circle cx='56' cy='26' r='2.5' fill='#fff'/><circle cx='152' cy='24' r='2' fill='#fff'/><circle cx='146' cy='68' r='2.5' fill='#fff'/></svg>`},
 {w:'RÄV',cat:'🌿 Natur & NO',hint:'Ett orange skogsdjur med spetsiga öron och yvig svans.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><polygon points='72,44 76,16 94,34' fill='#e66c2c'/><polygon points='128,44 124,16 106,34' fill='#e66c2c'/><polygon points='68,46 100,80 132,46 116,30 84,30' fill='#e66c2c'/><polygon points='68,46 100,80 86,52' fill='#fff'/><polygon points='132,46 100,80 114,52' fill='#fff'/><circle cx='88' cy='46' r='3' fill='#222'/><circle cx='112' cy='46' r='3' fill='#222'/><circle cx='100' cy='77' r='4.5' fill='#222'/></svg>`},
 {w:'FISK',cat:'🐾 Djur',hint:'Simmar i vattnet och viftar på fenorna.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><polygon points='132,46 164,26 164,66' fill='#ff9f1c'/><ellipse cx='96' cy='46' rx='42' ry='22' fill='#ff9f1c' stroke='#c96b00' stroke-width='2'/><circle cx='72' cy='41' r='4' fill='#222'/><circle cx='73.5' cy='39.5' r='1.5' fill='#fff'/><path d='M96 34 Q106 46 96 58' stroke='#fff' stroke-width='2.5' fill='none'/><circle cx='42' cy='32' r='4' fill='none' stroke='#3b82f6' stroke-width='2'/><circle cx='34' cy='20' r='3' fill='none' stroke='#3b82f6' stroke-width='2'/></svg>`},
 {w:'BÅT',cat:'🌍 Samhälle & SO',hint:'Seglar fram på sjön och havet.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><polygon points='100,14 100,56 64,56' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><polygon points='104,20 104,56 132,56' fill='#ffd166'/><path d='M54 60 H146 L134 76 H66 Z' fill='#dc2626'/><path d='M0 76 Q50 68 100 76 T200 76 V92 H0 Z' fill='#3b82f6'/></svg>`},
 {w:'ÄPPLE',cat:'🌿 Natur & NO',hint:'En rund, krispig frukt som växer på träd.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><path d='M100 28 V16' stroke='#6b4428' stroke-width='4' stroke-linecap='round'/><ellipse cx='112' cy='18' rx='11' ry='5' transform='rotate(-20 112 18)' fill='#2e9e5b'/><circle cx='90' cy='52' r='24' fill='#ef4444'/><circle cx='110' cy='52' r='24' fill='#ef4444'/><ellipse cx='82' cy='43' rx='5' ry='9' transform='rotate(-20 82 43)' fill='#fca5a5' opacity='.7'/></svg>`},
 {w:'KATT',cat:'🐾 Djur',hint:'Säger mjau, har morrhår och gillar att jaga garnnystan.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='72,38 74,14 92,30' fill='#64748b'/><polygon points='128,38 126,14 108,30' fill='#64748b'/><circle cx='100' cy='52' r='28' fill='#64748b'/><circle cx='90' cy='47' r='3.5' fill='#222'/><circle cx='110' cy='47' r='3.5' fill='#222'/><polygon points='96,55 104,55 100,60' fill='#f4a6a0'/><path d='M60 52 H80 M60 58 H80 M120 52 H140 M120 58 H140' stroke='#fff' stroke-width='2' stroke-linecap='round'/></svg>`},
 {w:'HUND',cat:'🐾 Djur',hint:'Viftar på svansen och säger vov.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><ellipse cx='70' cy='48' rx='11' ry='22' transform='rotate(15 70 48)' fill='#784b22'/><ellipse cx='130' cy='48' rx='11' ry='22' transform='rotate(-15 130 48)' fill='#784b22'/><circle cx='100' cy='48' r='27' fill='#c69359'/><ellipse cx='100' cy='58' rx='15' ry='11' fill='#f7dfc2'/><circle cx='90' cy='42' r='3.5' fill='#222'/><circle cx='110' cy='42' r='3.5' fill='#222'/><ellipse cx='100' cy='54' rx='5' ry='3.5' fill='#222'/></svg>`},
 {w:'GRODA',cat:'🌿 Natur & NO',hint:'Grön hoppare vid dammen som börjar livet som grodyngel.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dcfce7'/><circle cx='82' cy='30' r='11' fill='#2e9e5b'/><circle cx='118' cy='30' r='11' fill='#2e9e5b'/><circle cx='82' cy='30' r='5' fill='#fff'/><circle cx='118' cy='30' r='5' fill='#fff'/><circle cx='82' cy='30' r='2.5' fill='#222'/><circle cx='118' cy='30' r='2.5' fill='#222'/><ellipse cx='100' cy='54' rx='34' ry='22' fill='#2e9e5b'/><path d='M82 58 Q100 70 118 58' stroke='#14302c' stroke-width='2.5' fill='none' stroke-linecap='round'/></svg>`},
 {w:'MOLN',cat:'🌿 Natur & NO',hint:'Svävar vitt på himlen och kan ge regn.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#bae6fd'/><circle cx='78' cy='52' r='18' fill='#fff'/><circle cx='100' cy='42' r='22' fill='#fff'/><circle cx='124' cy='52' r='18' fill='#fff'/><rect x='76' y='50' width='50' height='20' fill='#fff'/></svg>`},
 {w:'BUSS',cat:'🌍 Samhälle & SO',hint:'Ett stort fordon där många passagerare kan åka tillsammans.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><rect x='42' y='24' width='116' height='44' rx='10' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><rect x='52' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='80' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='108' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='136' y='32' width='14' height='24' rx='3' fill='#bae6fd'/><circle cx='68' cy='70' r='10' fill='#1e293b'/><circle cx='132' cy='70' r='10' fill='#1e293b'/></svg>`},
 {w:'TRÄD',cat:'🌿 Natur & NO',hint:'Har rötter i jorden, stam och gröna löv i kronan.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><rect x='92' y='52' width='16' height='30' fill='#784b22'/><circle cx='82' cy='44' r='18' fill='#2e9e5b'/><circle cx='118' cy='44' r='18' fill='#2e9e5b'/><circle cx='100' cy='30' r='22' fill='#4caf7a'/></svg>`},
 {w:'DRAKE',cat:'📖 Sagor & Ord',hint:'Sprutar eld och flyger med stora gröna vingar.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='84,42 52,18 64,52' fill='#2e9e5b'/><ellipse cx='104' cy='54' rx='28' ry='18' fill='#4caf7a' stroke='#1b5e36' stroke-width='2'/><circle cx='132' cy='40' r='15' fill='#4caf7a' stroke='#1b5e36' stroke-width='2'/><circle cx='136' cy='36' r='3' fill='#222'/><polygon points='148,40 174,32 164,42 176,48 148,46' fill='#ff9f1c'/><polygon points='148,41 164,38 160,44' fill='#ffd166'/></svg>`},
 {w:'BRÖD',cat:'📖 Vardag',hint:'Nybakat i ugnen som man brer smör och ost på.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><path d='M52 54 A48 28 0 0 1 148 54 V70 H52 Z' fill='#d97706' stroke='#78350f' stroke-width='2'/><path d='M78 36 L86 46 M100 33 L106 44 M120 36 L126 46' stroke='#fef3c7' stroke-width='3' stroke-linecap='round'/></svg>`},
 {w:'SVAMP',cat:'🌿 Natur & NO',hint:'Växer i skogen på hösten, den röda med vita prickar är giftig.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><rect x='90' y='46' width='20' height='32' rx='6' fill='#f8fafc' stroke='#cbd5e1' stroke-width='2'/><path d='M62 48 A38 32 0 0 1 138 48 Z' fill='#dc2626'/><circle cx='84' cy='34' r='4.5' fill='#fff'/><circle cx='104' cy='26' r='5' fill='#fff'/><circle cx='118' cy='38' r='4' fill='#fff'/></svg>`},
 {w:'BOK',cat:'📖 Vardag',hint:'Man läser i den för att upptäcka sagor och fakta.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><path d='M54 24 Q77 20 100 28 V72 Q77 64 54 68 Z' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><path d='M146 24 Q123 20 100 28 V72 Q123 64 146 68 Z' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><line x1='64' y1='38' x2='90' y2='40' stroke='#94a3b8' stroke-width='2.5'/><line x1='64' y1='48' x2='90' y2='50' stroke='#94a3b8' stroke-width='2.5'/><line x1='110' y1='40' x2='136' y2='38' stroke='#94a3b8' stroke-width='2.5'/><line x1='110' y1='50' x2='136' y2='48' stroke='#94a3b8' stroke-width='2.5'/></svg>`},
 {w:'HJUL',cat:'🌍 Samhälle & SO',hint:'Runt och snurrar på cyklar, bilar och vagnar.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><circle cx='100' cy='46' r='30' fill='none' stroke='#1e293b' stroke-width='7'/><circle cx='100' cy='46' r='6' fill='#ef6f9a'/>${[0,45,90,135].map(d=>{const r=d*Math.PI/180;return`<line x1='${100-26*Math.cos(r)}' y1='${46-26*Math.sin(r)}' x2='${100+26*Math.cos(r)}' y2='${46+26*Math.sin(r)}' stroke='#64748b' stroke-width='2'/>`}).join('')}</svg>`},
 {w:'POLIS',cat:'🌍 Samhälle & SO',hint:'Hjälper till i samhället och ser till att lagar och trafikregler följs.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><path d='M100 14 L128 26 V48 C128 66 100 78 100 78 C100 78 72 66 72 48 V26 Z' fill='#1d4ed8' stroke='#ffd166' stroke-width='3'/><polygon points='100,30 104,41 116,41 106,48 110,59 100,52 90,59 94,48 84,41 96,41' fill='#ffd166'/></svg>`}
];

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

/* --- 7. PANGA BALLONGER --- */
function balloonsSvg(left){
 const cols=['#ef6f9a','#ffd166','#4caf7a','#4a90e2','#a066d3','#ff9f1c'];
 let s=`<svg viewBox='0 0 260 76' width='250' role='img' aria-label='${left} ballonger kvar'>`;
 for(let i=0;i<6;i++){
  const x=26+i*41,ok=i<left;
  if(ok){
   s+=`<path d='M${x} 44 Q${x+(i%2?4:-4)} 58 ${x} 72' stroke='#64748b' stroke-width='1.5' fill='none'/>`;
   s+=`<ellipse cx='${x}' cy='26' rx='15' ry='19' fill='${cols[i]}' stroke='rgba(0,0,0,.15)' stroke-width='1.5'/>`;
   s+=`<ellipse cx='${x-5}' cy='19' rx='3.5' ry='6' transform='rotate(-20 ${x-5} 19)' fill='#fff' opacity='.55'/>`;
   s+=`<polygon points='${x-3},45 ${x+3},45 ${x},49' fill='${cols[i]}'/>`;
  }else{
   s+=`<text x='${x}' y='34' font-size='22' text-anchor='middle'>💥</text>`;
  }
 }
 return s+'</svg>';
}

function startPop(){
 PO={qs:shuf(WORD_BANK).slice(0,5),k:0,ok:0,guessed:[],left:6,done:0,fb:null,showPic:true};
 view='pop';render();
}

function guessPop(ch){
 if(!PO||PO.done||PO.guessed.includes(ch))return;
 PO.guessed.push(ch);
 const q=PO.qs[PO.k],hit=q.w.includes(ch);
 if(hit){
  beep(1);
  if([...q.w].every(c=>PO.guessed.includes(c))){
   PO.done=1;PO.ok++;
   const pts=PO.left>=4?2:1;
   S.stars+=pts;save();
   PO.fb=`✅ ${PR[rnd(PR.length)]} Ordet var ${q.w}! +${pts} ⭐`;
   if(!cvoice(clean(PO.fb)))beep(1);
  }
 }else{
  PO.left=Math.max(0,PO.left-1);
  beep(0);
  if(PO.left===0){
   PO.done=-1;
   PO.fb=`🎈 Hoppsan, alla ballonger flög iväg! Ordet var ${q.w}.`;
   if(!cvoice(clean(PO.fb)))beep(0);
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
 const q=PO.qs[PO.k],letters=[...q.w];
 return b+`<div class='bar'><i style='width:${PO.k/PO.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>${q.cat}</div>
  <div class='q'>Gissa ordet innan ballongerna smäller!</div>
  <div class='qtools'><button onclick="say('${q.hint.replace(/'/g,'')}')">🔊 Ledtråd</button><button onclick='PO.showPic=!PO.showPic;render()'>🖼️ ${PO.showPic?'Dölj bild':'Visa bild'}</button></div>
  <div style='margin:6px 0'>${balloonsSvg(PO.left)}</div>
  ${PO.showPic||PO.done?`<div style='margin:4px 0'>${q.v}</div>`:''}
  <div class='wslots'>${letters.map(c=>{const rev=PO.done||PO.guessed.includes(c);return`<div class='wslot ${rev?(PO.done===-1&&!PO.guessed.includes(c)?'filled':'right'):''}'>${rev?c:''}</div>`}).join('')}</div>
  ${!PO.done?`<div class='kb'>${AL.map(ch=>{const used=PO.guessed.includes(ch),cls=used?(q.w.includes(ch)?'hit':'miss'):'';return`<button class='${cls}' ${used?'disabled':''} onclick='guessPop("${ch}")'>${ch}</button>`}).join('')}</div>`:''}
  ${PO.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,PO.done===1?'ok':'bad')}<p class='q' style='margin:0'>${PO.fb}</p></div>`:''}
  ${PO.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextPop()'>Nästa ord →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.pop={render:popView};

/* --- 8. ORDPUUSSEL MED BILDSTÖD --- */
function mkWordItem(item){
 let scr=shuf([...item.w]);
 if(scr.join('')===item.w&&item.w.length>1)scr.push(scr.shift());
 return{...item,tiles:scr,slots:Array(item.w.length).fill(null),tries:0,done:0,fb:null,showHow:false};
}

function startWord(){
 clearTimeout(WT);
 WO={qs:shuf(WORD_BANK).slice(0,5).map(mkWordItem),k:0,firstTry:0};
 view='word';render();
 setTimeout(()=>{if(view==='word'&&WO&&WO.qs[0])speak(WO.qs[0].w.toLowerCase(),1.05,.9)},250);
}

function pickWordTile(tIdx){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done||q.slots.includes(tIdx))return;
 const empty=q.slots.indexOf(null);
 if(empty===-1)return;
 q.slots[empty]=tIdx;
 q.fb=null;
 beep(1);
 if(!q.slots.includes(null)){
  const built=q.slots.map(i=>q.tiles[i]).join('');
  if(built===q.w){
   q.done=1;
   if(q.tries===0)WO.firstTry++;
   S.stars++;save();
   q.fb=`✅ ${PR[rnd(PR.length)]} ${q.w}! +1 ⭐`;
   if(!cvoice(clean(q.fb)))beep(1);
  }else{
   q.tries++;
   beep(0);
   const rightCnt=[...q.w].filter((c,i)=>q.tiles[q.slots[i]]===c).length;
   q.fb=rightCnt>0?`💛 Nästan! ${rightCnt} av ${q.w.length} bokstäver sitter rätt (grön kant). Tryck på de andra för att flytta dem!`:`💛 Inte riktigt! Lyssna på ordet och börja med ljudet "${q.w[0]}".`;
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
  setTimeout(()=>{if(view==='word'&&WO)speak(nx.w.toLowerCase(),1.05,.9)},250);
 }
 render();
}

function wordView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(WO.k>=WO.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla ${WO.qs.length} ordpussel lösta!</h2>${WO.sum||''}${WO.bonus?'<p>🎉 Alla på första försöket! +2 extra ⭐</p>':''}<button class='big' onclick='startWord()'>Spela igen</button></div>`;
 const q=WO.qs[WO.k];
 return b+`<div class='bar'><i style='width:${WO.k/WO.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>${q.cat}</div>
  <div class='q'>Bygg ordet som bilden visar!</div>
  <div class='qtools'><button onclick="speak('${q.w.toLowerCase()}',1.05,.88)">🔊 Lyssna på ordet</button><button onclick='WO.qs[WO.k].showHow=!WO.qs[WO.k].showHow;render()'>💡 ${q.showHow?'Dölj ledtråd':'Ledtråd'}</button></div>
  <div style='margin:8px 0'>${q.v}</div>
  <div class='wslots'>${q.slots.map((tIdx,sIdx)=>{
   const ch=tIdx!==null?q.tiles[tIdx]:'';
   const hintOk=q.tries>0&&ch===q.w[sIdx];
   const cls=q.done?'right':ch?(hintOk?'hintok':'filled'):'';
   return`<button class='wslot ${cls}' onclick='unpickWordSlot(${sIdx})'>${ch}</button>`;
  }).join('')}</div>
  ${!q.done?`<div class='wtiles'>${q.tiles.map((ch,tIdx)=>{
   const used=q.slots.includes(tIdx);
   return`<button class='wtile ${used?'used':''}' onclick='pickWordTile(${tIdx})'>${ch}</button>`;
  }).join('')}</div><div style='margin-top:6px'><button class='small' style='padding:6px 12px;min-height:38px' onclick='clearWord()'>🔄 Rensa rutorna</button></div>`:''}
  ${q.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,q.done?'ok':'bad')}<p class='q' style='margin:0;font-size:19px'>${q.fb}</p></div>`:''}
  ${q.showHow?`<div class='how'><p>🔎 <b>Ledtråd:</b> ${q.hint} Ordet har <b>${q.w.length}</b> bokstäver och börjar på <b>${q.w[0]}</b>.</p></div>`:''}
  ${q.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextWord()'>Nästa ord →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.word={render:wordView};

/* --- 9. CAPYS TUNGGYMPA & MOTORBANA (Talpedagogik för rullande R) --- */
const TG_TRACKS=[
 {id:'moto',n:'🏍️ Motorcykel',icon:'🏍️',bg:'#eaf8f5',road:'#64748b',pts:[[32,130],[64,76],[104,132],[146,56],[186,128],[226,64],[268,118]]},
 {id:'rocket',n:'🚀 Raketbana',icon:'🚀',bg:'#1b2a4a',road:'#94a3b8',pts:[[34,142],[56,82],[108,42],[166,54],[144,108],[196,136],[252,82],[268,36]]},
 {id:'car',n:'🏎️ Racerbil',icon:'🏎️',bg:'#fef3c7',road:'#475569',pts:[[32,48],[88,48],[124,116],[176,116],[208,52],[268,52]]}
];

const TG_PAIRS=[
 {q:'Vilket ord börjar på R?',a:'RÄV',w:'VÄV',hint:'Räven har yvig orange svans och bor i skogen.',
  va:`<svg viewBox='0 0 110 68' width='96'><polygon points='34,32 38,10 50,24' fill='#e66c2c'/><polygon points='76,32 72,10 60,24' fill='#e66c2c'/><polygon points='30,34 55,60 80,34 68,22 42,22' fill='#e66c2c'/><polygon points='30,34 55,60 44,38' fill='#fff'/><polygon points='80,34 55,60 66,38' fill='#fff'/><circle cx='46' cy='34' r='2.5' fill='#222'/><circle cx='64' cy='34' r='2.5' fill='#222'/></svg>`,
  vw:`<svg viewBox='0 0 110 68' width='96'><rect x='26' y='12' width='58' height='44' rx='6' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><path d='M26 24 H84 M26 36 H84 M26 48 H84' stroke='#ef6f9a' stroke-width='4'/><path d='M40 12 V56 M55 12 V56 M70 12 V56' stroke='#ffd166' stroke-width='3' opacity='.8'/></svg>`},
 {q:'Vilket ord börjar på R?',a:'ROS',w:'LÅS',hint:'En röd blomma med gröna blad.',
  va:`<svg viewBox='0 0 110 68' width='96'><line x1='55' y1='34' x2='55' y2='62' stroke='#2e9e5b' stroke-width='4' stroke-linecap='round'/><ellipse cx='65' cy='48' rx='9' ry='4.5' transform='rotate(-25 65 48)' fill='#2e9e5b'/><circle cx='55' cy='24' r='15' fill='#e11d48'/><path d='M47 22 Q55 14 63 22 Q58 30 50 26' stroke='#fda4af' stroke-width='2.2' fill='none' stroke-linecap='round'/></svg>`,
  vw:`<svg viewBox='0 0 110 68' width='96'><path d='M43 30 V20 A12 12 0 0 1 67 20 V30' fill='none' stroke='#64748b' stroke-width='5'/><rect x='37' y='28' width='36' height='28' rx='6' fill='#ffd166' stroke='#c98a00' stroke-width='2'/><circle cx='55' cy='40' r='3.5' fill='#4a3600'/><rect x='53.5' y='41' width='3' height='7' fill='#4a3600'/></svg>`},
 {q:'Vilket ord börjar på R?',a:'RIS',w:'VIS',hint:'Små vita gryn som man kokar i en kastrull.',
  va:`<svg viewBox='0 0 110 68' width='96'><path d='M30 34 H80 A25 22 0 0 1 30 34 Z' fill='#2f8f83'/><path d='M34 34 Q55 18 76 34 Z' fill='#fff'/><ellipse cx='48' cy='28' rx='3' ry='1.5' fill='#cbd5e1'/><ellipse cx='58' cy='26' rx='3' ry='1.5' fill='#cbd5e1'/><ellipse cx='64' cy='30' rx='3' ry='1.5' fill='#cbd5e1'/></svg>`,
  vw:`<svg viewBox='0 0 110 68' width='96'><circle cx='55' cy='36' r='22' fill='#ffd166' stroke='#c98a00' stroke-width='2'/><circle cx='48' cy='32' r='2.5' fill='#222'/><circle cx='62' cy='32' r='2.5' fill='#222'/><path d='M47 42 Q55 49 63 42' stroke='#222' stroke-width='2.5' fill='none' stroke-linecap='round'/></svg>`}
];

const TG_SPRING=[
 {w:'TRÄD',say:'t-d-räd, träd',tip:'Säg ett snabbt D precis före R: t-d-räd!'},
 {w:'DRAKE',say:'d-d-rake, drake',tip:'Studsa lätt på D:et: d-d-rake!'},
 {w:'GRODA',say:'g-d-roda, groda',tip:'Låt tungan studsa uppe bakom framtänderna: g-d-roda!'},
 {w:'BRÖD',say:'b-d-röd, bröd',tip:'Mjukt B och ett snabbt D: b-d-röd!'}
];

function playSynthTrill(dur=1.45){
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  const now=ctx.currentTime;
  const carrier=ctx.createOscillator(),lfo=ctx.createOscillator(),lfoGain=ctx.createGain(),flt=ctx.createBiquadFilter(),env=ctx.createGain();
  carrier.type='sawtooth';carrier.frequency.setValueAtTime(145,now);
  lfo.type='sine';lfo.frequency.setValueAtTime(28,now);
  lfoGain.gain.setValueAtTime(38,now);
  flt.type='bandpass';flt.frequency.setValueAtTime(520,now);flt.Q.setValueAtTime(2.4,now);
  env.gain.setValueAtTime(0.001,now);
  env.gain.exponentialRampToValueAtTime(0.14,now+0.08);
  env.gain.setValueAtTime(0.14,now+dur-0.14);
  env.gain.exponentialRampToValueAtTime(0.001,now+dur);
  lfo.connect(lfoGain);lfoGain.connect(carrier.frequency);
  carrier.connect(flt);flt.connect(env);env.connect(ctx.destination);
  carrier.start(now);lfo.start(now);
  carrier.stop(now+dur+0.02);lfo.stop(now+dur+0.02);
 }catch(e){}
}

function playTongueClick(){
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  [0,0.28,0.56].forEach(off=>{
   const t=ctx.currentTime+off,osc=ctx.createOscillator(),g=ctx.createGain();
   osc.type='triangle';osc.frequency.setValueAtTime(1150,t);osc.frequency.exponentialRampToValueAtTime(420,t+0.055);
   g.gain.setValueAtTime(0.18,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.06);
   osc.connect(g);g.connect(ctx.destination);
   osc.start(t);osc.stop(t+0.065);
  });
 }catch(e){}
}

function playWikiTrill(){
 stopTgAudio();
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 try{
  const a=new Audio('https://commons.wikimedia.org/wiki/Special:FilePath/Alveolar_trill.ogg');
  tgAudio=a;
  a.onerror=()=>playSynthTrill(1.5);
  const p=a.play();
  if(p&&typeof p.catch==='function')p.catch(()=>playSynthTrill(1.5));
 }catch(e){playSynthTrill(1.5)}
}

function startTongue(ti){
 stopTgAudio();
 ti=ti!==undefined?ti:(S.tgTi||0);
 S.tgTi=ti;save();
 TG={step:0,ti,pads:[0,0,0],prog:0,trackDone:false,dragging:false,pair:TG_PAIRS[rnd(TG_PAIRS.length)],pairPick:null,spring:TG_SPRING[rnd(TG_SPRING.length)],done:0};
 view='tongue';render();
}

function mouthGuideSvg(){
 return`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 124' width='220' role='img' aria-label='Tungans plats bakom framtänderna'>
  <rect width='240' height='124' rx='18' fill='#eaf8f5'/>
  <path d='M48 60 Q48 22 120 22 Q192 22 192 60 Q192 100 120 100 Q48 100 48 60 Z' fill='#f47280' stroke='#be123c' stroke-width='3'/>
  <path d='M62 58 Q120 36 178 58 Q172 92 120 92 Q68 92 62 58 Z' fill='#881337'/>
  <rect x='96' y='30' width='22' height='18' rx='4' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/>
  <rect x='122' y='30' width='22' height='18' rx='4' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/>
  <circle cx='120' cy='52' r='8' fill='#ffd166' stroke='#c98a00' stroke-width='2'/>
  <path d='M86 88 Q120 64 154 88' fill='#fb7185' stroke='#e11d48' stroke-width='2.5'/>
  <path d='M120 76 V58' stroke='#ffd166' stroke-width='3.5' stroke-linecap='round'/>
  <polygon points='120,53 115,61 125,61' fill='#ffd166'/>
 </svg>`;
}

function mouthGuideHtml(){
 const fb=encodeURIComponent(mouthGuideSvg());
 return`<div style='width:100%;max-width:256px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:#fff;padding:6px;box-sizing:border-box;box-shadow:0 4px 12px rgba(0,0,0,.07)'>
  <img src='https://commons.wikimedia.org/wiki/Special:FilePath/Voiced_alveolar_trill_articulation.svg?width=480' alt='Genomskärning som visar hur tungspetsen vibrerar mot tandvallen bakom övre framtänderna' style='width:100%;max-height:156px;object-fit:contain;display:block;margin:0 auto' onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${fb}'">
 </div>`;
}

function initTongue(){
 const svg=$('#tgsvg');if(!svg||!TG||TG.step!==2||TG.trackDone)return;
 svg.onpointerdown=e=>{e.preventDefault();const p=svgPt(e,'#tgsvg',300,170);if(!p)return;
  const tr=TG_TRACKS[TG.ti],cur=tr.pts[TG.prog];
  if(Math.hypot(p[0]-cur[0],p[1]-cur[1])<=36){TG.dragging=true;return}
  const nx=TG.prog+1;
  if(nx<tr.pts.length&&Math.hypot(p[0]-tr.pts[nx][0],p[1]-tr.pts[nx][1])<=32){
   TG.dragging=true;TG.prog=nx;
   if(TG.prog>=tr.pts.length-1){TG.trackDone=true;TG.dragging=false;beep(1)}
   render();
  }
 };
}

function tongueView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(TG.done)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(190,'ok')}</div><h2>Grymt bra tunggympa! +2 ⭐</h2>${TG.sum||''}<p class='small'>Varje gång du leker med tungspetsen blir den starkare och smidigare!</p><button class='big' onclick='startTongue(${(TG.ti+1)%TG_TRACKS.length})'>Kör en runda till</button></div>`;
 const pct=(TG.step/4)*100;
 if(TG.step===0){
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 1 av 4 • Tungans plats</div>
   <div class='q'>🐴 Hästsmack &amp; R-punkten</div>
   <div class='qtools'>
    <button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button>
    <button onclick='playTongueClick()'>🐴 Hästsmack-ljud</button>
   </div>
   ${mouthGuideHtml()}
   <p style='font-size:17px;margin:6px 0'>Titta på genomskärningen: den <b>röda tungspetsen</b> lyfts upp mot lilla åsen (tandvallen) precis bakom övre framtänderna.<br>Gör hästsmack: <b>smack, smack, smack!</b></p>
   <button class='big' style='width:100%;margin-top:8px' onclick='stopTgAudio();TG.step=1;beep(1);render()'>✅ Vi hittade punkten! →</button>
  </div>`;
 }
 if(TG.step===1){
  const labels=['tda – tda – tda','bda – bda – bda','pda – pda – pda'];
  const allTried=TG.pads.every(Boolean);
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 2 av 4 • Startmotorn</div>
   <div class='q'>🥁 Studsa igång tungspetsen!</div>
   <div class='qtools'><button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button></div>
   <p class='small' style='margin:6px 0'>Tryck på knapparna och säg ljudet snabbt 3 gånger med mjuk tunga. Ett snabbt D hjälper tungan att börja vibrera!</p>
   ${labels.map((lbl,i)=>`<button class='tg-pad ${TG.pads[i]?'done':''}' onclick='TG.pads[${i}]=1;playSynthTrill(.55);render()'>${TG.pads[i]?'✅':'🥁'} ${lbl}</button>`).join('')}
   <button class='big' style='width:100%;margin-top:10px;${allTried?'':'opacity:.85'}' onclick='stopTgAudio();TG.step=2;beep(1);render()'>${allTried?'🏍️ Motorn är varm! Till banan →':'Hoppa vidare till motorbanan →'}</button>
  </div>`;
 }
 if(TG.step===2){
  const tr=TG_TRACKS[TG.ti],pts=tr.pts,donePts=pts.slice(0,TG.prog+1).map(p=>p[0]+','+p[1]).join(' '),allPts=pts.map(p=>p[0]+','+p[1]).join(' ');
  const cur=pts[Math.min(TG.prog,pts.length-1)];
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 3 av 4 • Motorbanan</div>
   <div class='q'>Brumma ”rrrrr” hela vägen i mål!</div>
   <div class='qtools'><button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button></div>
   <div class='row' style='margin:6px 0'>${TG_TRACKS.map((x,i)=>`<button style='padding:6px 4px;min-height:38px;font-size:15px;${TG.ti===i?'background:var(--acc);color:#fff':''}' onclick='TG.ti=${i};TG.prog=0;TG.trackDone=false;render()'>${x.n}</button>`).join('')}</div>
   <div class='sketch' style='max-width:330px'><svg id='tgsvg' viewBox='0 0 300 170' width='100%' style='display:block;touch-action:none;user-select:none'>
    <rect width='300' height='170' rx='16' fill='${tr.bg}'/>
    <polyline points='${allPts}' fill='none' stroke='${tr.road}' stroke-width='18' stroke-linecap='round' stroke-linejoin='round' opacity='.35'/>
    <polyline points='${allPts}' fill='none' stroke='#fff' stroke-width='2.5' stroke-dasharray='7 6' stroke-linecap='round' stroke-linejoin='round'/>
    ${TG.prog>0?`<polyline points='${donePts}' fill='none' stroke='#ef6f9a' stroke-width='10' stroke-linecap='round' stroke-linejoin='round'/>`:''}
    ${pts.map((p,i)=>i===pts.length-1?`<text x='${p[0]}' y='${p[1]+7}' font-size='22' text-anchor='middle'>🏁</text>`:`<circle cx='${p[0]}' cy='${p[1]}' r='6' fill='${i<=TG.prog?'#2e9e5b':'#ffd166'}' stroke='#fff' stroke-width='1.5'/>`).join('')}
    <g id='tg-veh' transform='translate(${cur[0]},${cur[1]})'>
     <circle r='18' fill='#ffd166' stroke='#fff' stroke-width='2.5'/>
     <text y='7' font-size='21' text-anchor='middle'>${tr.icon}</text>
    </g>
   </svg></div>
   <p class='small' style='margin:4px 0'>${TG.trackDone?'🎉 I mål! Vilket härligt motorljud!':'Sätt fingret på '+tr.icon+' och dra längs banan medan du låter som en motor!'}</p>
   <div class='row' style='margin-top:8px'>
    <button onclick='TG.prog=0;TG.trackDone=false;render()'>🔄 Kör igen</button>
    <button class='big' onclick='stopTgAudio();TG.step=3;beep(1);render()'>Sista steget →</button>
   </div>
  </div>`;
 }
 const p=TG.pair,sp=TG.spring,opts=shuf([{w:p.a,v:p.va},{w:p.w,v:p.vw}]);
 if(!TG.pairOpts)TG.pairOpts=opts;
 return b+`<div class='bar'><i style='width:75%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Steg 4 av 4 • Ljud-detektiven</div>
  <div class='q'>${p.q}</div>
  <div class='qtools'>
   <button onclick="say('${p.a.toLowerCase()} , eller , ${p.w.toLowerCase()} . ${p.q}')">🔊 Lyssna på orden</button>
   <button onclick='playWikiTrill()'>🔊 Rullande R</button>
  </div>
  <div class='opts' style='margin-top:8px'>${TG.pairOpts.map(o=>{
   const cls=TG.pairPick?(o.w===p.a?'r':TG.pairPick===o.w?'w':''):'';
   return`<button class='tg-pair ${cls}' onclick='TG.pairPick="${o.w}";beep(${o.w===p.a?1:0});render()'>${o.v}<span>${o.w}</span></button>`;
  }).join('')}</div>
  <div class='how' style='margin-top:12px'>
   <p style='margin:2px 0'><b>🗣️ Språngbräde-ordet:</b> Prova att säga</p>
   <div style='font-size:30px;font-weight:600;color:var(--acc);margin:4px 0'>${sp.w}</div>
   <p class='small' style='margin:4px 0'>${sp.tip}</p>
   <button class='small' style='padding:6px 12px;min-height:38px;background:var(--card)' onclick="speak('${sp.say}',1.05,.85)">🔊 Lyssna på studsen</button>
  </div>
  <button class='big' style='width:100%;margin-top:10px' onclick='stopTgAudio();TG.done=1;S.stars+=2;TG.sum=dayInc()+weekInc("tongue");save();if(typeof burst==="function")burst();beep(1);render()'>⭐ Klart! Vi övade tillsammans!</button>
 </div>`;
}
CUSTOM_VIEWS.tongue={render:tongueView,init:initTongue};