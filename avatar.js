(function(){
const st=document.createElement('style');
st.textContent=`
.av-ear-l{transform-box:fill-box;transform-origin:85% 85%;animation:avEarL 3.8s ease-in-out infinite}
.av-ear-r{transform-box:fill-box;transform-origin:15% 85%;animation:avEarR 3.8s ease-in-out infinite}
.av-tail-p{transform-box:fill-box;transform-origin:16% 88%;animation:avTailP 3.1s ease-in-out infinite}
.av-tail-p-ok{transform-box:fill-box;transform-origin:16% 88%;animation:avTailPOk .26s ease-in-out infinite}
.av-tail-h{transform-box:fill-box;transform-origin:88% 16%;animation:avTailH 2.9s ease-in-out infinite}
.av-tail-h-ok{transform-box:fill-box;transform-origin:88% 16%;animation:avTailHOk .28s ease-in-out infinite}
.av-hold{transform-box:fill-box;transform-origin:50% 78%;animation:avHold 3.2s ease-in-out infinite}
.av-hold-h{transform-box:fill-box;transform-origin:18% 85%;animation:avHold 3.2s ease-in-out infinite}
.av-hold-ok{transform-box:fill-box;transform-origin:50% 82%;animation:avHoldOk .38s ease-in-out infinite}
.av-hold-h-ok{transform-box:fill-box;transform-origin:18% 85%;animation:avHoldHOk .38s ease-in-out infinite}
.av-head-think{transform-box:fill-box;transform-origin:50% 85%;animation:avHeadThink .85s ease-in-out}
.av-spark{transform-box:fill-box;transform-origin:50% 50%;animation:avSpark .75s ease-in-out infinite}
.av-pet-bob{transform-box:fill-box;transform-origin:50% 90%;animation:avPetBob 2.6s ease-in-out infinite}
.av-pet-ok{transform-box:fill-box;transform-origin:50% 90%;animation:avPetOk .34s ease-in-out infinite}
.sc-cloud{animation:avCloud 12s ease-in-out infinite}
.sc-snow{animation:avSnow 4.8s linear infinite}
.sc-twinkle{transform-box:fill-box;transform-origin:50% 50%;animation:avTwinkle 2.6s ease-in-out infinite}
.sc-wave{animation:avWave 3.4s ease-in-out infinite}
@keyframes avEarL{0%,100%{transform:rotate(0deg)}42%{transform:rotate(-4deg)}52%{transform:rotate(2deg)}88%{transform:rotate(-2deg)}}
@keyframes avEarR{0%,100%{transform:rotate(0deg)}42%{transform:rotate(4deg)}52%{transform:rotate(-2deg)}88%{transform:rotate(2deg)}}
@keyframes avTailP{0%,100%{transform:rotate(0deg)}50%{transform:rotate(8deg)}}
@keyframes avTailPOk{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(15deg)}}
@keyframes avTailH{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(7deg)}}
@keyframes avTailHOk{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}
@keyframes avHold{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
@keyframes avHoldOk{0%,100%{transform:rotate(-13deg) translateY(0)}50%{transform:rotate(15deg) translateY(-4px)}}
@keyframes avHoldHOk{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(12deg)}}
@keyframes avHeadThink{0%,100%{transform:rotate(0deg)}35%{transform:rotate(-7deg)}70%{transform:rotate(4deg)}}
@keyframes avSpark{0%,100%{transform:scale(.55) rotate(0deg);opacity:.35}50%{transform:scale(1.2) rotate(25deg);opacity:1}}
@keyframes avPetBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes avPetOk{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-7px) scale(1.04)}}
@keyframes avCloud{0%,100%{transform:translateX(-6px)}50%{transform:translateX(8px)}}
@keyframes avSnow{0%{transform:translateY(-14px);opacity:0}15%{opacity:.95}85%{opacity:.9}100%{transform:translateY(165px);opacity:0}}
@keyframes avTwinkle{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(.55);opacity:.3}}
@keyframes avWave{0%,100%{transform:translateX(-4px)}50%{transform:translateX(4px)}}
`;
document.head.appendChild(st);
})();

let UID=0,avAnim='',avHeart=0;
function petAv(){avAnim='pet';avHeart++;render();setTimeout(()=>{if(avAnim==='pet'){avAnim='';render()}},700)}
function setAvAnim(a,ms=900){avAnim=a;setTimeout(()=>{if(avAnim===a){avAnim='';render()}},ms)}

/* --- ÄRMAR FÖR TOPPAR/DRÄKTER --- */
function drawSleevePatch(sk,x,y,w,h,ang=0){
 if(!sk||sk.id==='cape'||sk.id==='royal'||sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt')return'';
 let s=`<g transform='translate(${x},${y}) rotate(${ang})'>`;
 if(sk.id==='mariniere'){
  s+=`<rect x='${-w/2}' y='0' width='${w}' height='${h}' rx='4' fill='#fff'/>`;
  for(let yy=4;yy<h-2;yy+=6)s+=`<rect x='${-w/2}' y='${yy}' width='${w}' height='2.6' fill='${sk.sh}'/>`;
 }else if(sk.id==='santa_suit'){
  s+=`<rect x='${-w/2}' y='0' width='${w}' height='${h}' rx='4' fill='${sk.col}'/>`;
  s+=`<rect x='${-w/2-1}' y='${h-4}' width='${w+2}' height='4.5' rx='2' fill='#fff'/>`;
 }else if(sk.id==='lucia_gown'){
  s+=`<rect x='${-w/2}' y='0' width='${w}' height='${h}' rx='4' fill='#fff'/>`;
 }else if(sk.id==='witch_outfit'){
  s+=`<rect x='${-w/2}' y='0' width='${w}' height='${h}' rx='4' fill='${sk.col}'/>`;
  s+=`<rect x='${-w/2}' y='${h-4}' width='${w}' height='3.5' fill='${sk.hi}'/>`;
 }else if(sk.id==='princess_gown'){
  s+=`<rect x='${-w/2-1}' y='0' width='${w+2}' height='${h*0.75}' rx='5' fill='${sk.hi}'/>`;
 }else if(sk.id==='huntrix_outfit'){
  s+=`<rect x='${-w/2}' y='0' width='${w}' height='${h}' rx='4' fill='${sk.col}'/>`;
  s+=`<rect x='${-w/2}' y='${h-4}' width='${w}' height='3.5' fill='#ffd166'/>`;
 }else if(sk.id==='rbow'){
  ['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,i)=>{
   const sh=h/6;
   s+=`<rect x='${-w/2}' y='${i*sh}' width='${w}' height='${sh+0.6}' fill='${c}'/>`;
  });
 }
 return s+'</g>';
}

/* --- KLÄDER FÖR SITTANDE TREKVARTS-PAQUITO --- */
function drawPaquitoOutfit(sk,clipId){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 let s=`<g clip-path='url(#${clipId})'>`;
 if(sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt'){
  s+=`<path d='M78 134 Q108 140 144 130 L154 166 H74 Z' fill='${sk.col}'/>`;
  s+=`<path d='M78 134 Q108 140 144 130' stroke='${sk.hi}' stroke-width='4.5' fill='none'/>`;
  s+=`<path d='M96 138 L92 164 M114 138 L114 164 M132 134 L138 164' stroke='${sk.sh}' stroke-width='1.5' opacity='.45'/>`;
  if(sk.id==='sskirt')s+=[[92,150],[112,147],[132,150]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3' fill='#ffd166'/>`).join('');
 }else if(sk.id==='witch_outfit'){
  s+=`<rect x='74' y='105' width='78' height='60' fill='${sk.col}'/>`;
  s+=`<path d='M76 131 Q106 137 146 129' stroke='${sk.hi}' stroke-width='5.5' fill='none'/>`;
  s+=`<rect x='99' y='128' width='11' height='9' rx='2' fill='none' stroke='#ffd166' stroke-width='2'/>`;
  s+=[[92,149],[114,146],[133,149]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='2.8' fill='#ffd166'/>`).join('');
 }else if(sk.id==='princess_gown'){
  s+=`<rect x='74' y='105' width='78' height='26' fill='${sk.hi}'/>`;
  s+=`<path d='M74 130 Q106 136 148 128 L156 166 H72 Z' fill='${sk.col}'/>`;
  s+=`<path d='M75 154 Q95 160 115 154 Q134 160 152 154' fill='none' stroke='#ffd166' stroke-width='3'/>`;
  s+=`<circle cx='104' cy='130' r='3.5' fill='#38bdf8' stroke='#ffd166' stroke-width='1.4'/>`;
 }else if(sk.id==='huntrix_outfit'){
  s+=`<rect x='74' y='105' width='78' height='26' fill='${sk.col}'/>`;
  s+=`<rect x='98' y='105' width='12' height='26' fill='#fff'/>`;
  s+=`<path d='M74 131 Q106 137 148 129 L154 166 H74 Z' fill='${sk.hi}'/>`;
  s+=`<path d='M76 131 Q106 137 146 129' stroke='#ffd166' stroke-width='4.5' fill='none'/>`;
  s+=`<path d='M88 135 Q102 145 116 134' fill='none' stroke='#22d3ee' stroke-width='2.4'/>`;
 }else if(sk.id==='mariniere'){
  s+=`<rect x='74' y='105' width='78' height='44' fill='#fff'/>`;
  [112,120,128,136,144].forEach(y=>{s+=`<rect x='74' y='${y}' width='78' height='3.6' fill='${sk.sh}'/>`});
  s+=`<path d='M92 105 Q106 115 120 105' fill='none' stroke='#ef4444' stroke-width='3' stroke-linecap='round'/>`;
 }else if(sk.id==='santa_suit'){
  s+=`<rect x='74' y='105' width='78' height='46' fill='${sk.col}'/>`;
  s+=`<rect x='101' y='105' width='7.5' height='46' fill='#fff'/>`;
  s+=`<rect x='74' y='145' width='78' height='6' fill='#fff'/>`;
  s+=`<path d='M76 132 Q106 138 146 130' stroke='#1e293b' stroke-width='6' fill='none'/>`;
  s+=`<rect x='98' y='128' width='13' height='10' rx='2' fill='none' stroke='#ffd166' stroke-width='2.2'/>`;
 }else if(sk.id==='lucia_gown'){
  s+=`<rect x='74' y='105' width='78' height='58' fill='#fff'/>`;
  s+=`<rect x='74' y='154' width='78' height='8' fill='#f1f5f9'/>`;
  s+=`<path d='M76 131 Q106 137 146 129' stroke='#dc2626' stroke-width='5.5' fill='none'/>`;
  s+=`<polygon points='103,134 97,130.5 97,137.5' fill='#dc2626'/><polygon points='103,134 109,130.5 109,137.5' fill='#dc2626'/>`;
 }else if(sk.id==='rbow'){
  ['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,i)=>{s+=`<rect x='74' y='${106+i*7.2}' width='78' height='8' fill='${c}'/>`});
 }
 return s+'</g>';
}

/* --- KLÄDER FÖR FRAMÅTVÄNDA CAPY --- */
function drawCapyOutfit(sk,clipId){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 let s=`<g clip-path='url(#${clipId})'>`;
 if(sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt'){
  s+=`<path d='M68 127 Q120 134 172 127 L178 169 H62 Z' fill='${sk.col}'/>`;
  s+=`<path d='M68 127 Q120 134 172 127' stroke='${sk.hi}' stroke-width='4.8' fill='none'/>`;
  s+=`<path d='M94 131 L90 167 M120 133 V167 M146 131 L150 167' stroke='${sk.sh}' stroke-width='1.5' opacity='.45'/>`;
  if(sk.id==='sskirt')s+=[[92,146],[120,142],[148,146],[106,155],[134,155]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3.1' fill='#ffd166'/>`).join('');
 }else if(sk.id==='witch_outfit'){
  s+=`<rect x='64' y='98' width='112' height='70' fill='${sk.col}'/>`;
  s+=`<path d='M66 127 Q120 133 174 127' stroke='${sk.hi}' stroke-width='5.8' fill='none'/>`;
  s+=`<rect x='114' y='123' width='12' height='10' rx='2' fill='none' stroke='#ffd166' stroke-width='2.1'/>`;
  s+=[[92,146],[120,142],[148,146],[106,156],[134,156]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='2.9' fill='#ffd166'/>`).join('');
 }else if(sk.id==='princess_gown'){
  s+=`<rect x='64' y='98' width='112' height='30' fill='${sk.hi}'/>`;
  s+=`<path d='M64 127 Q120 134 176 127 L180 169 H60 Z' fill='${sk.col}'/>`;
  s+=`<path d='M68 156 Q94 163 120 156 Q146 163 172 156' fill='none' stroke='#ffd166' stroke-width='3.2'/>`;
  s+=`<circle cx='120' cy='128' r='4' fill='#38bdf8' stroke='#ffd166' stroke-width='1.5'/>`;
 }else if(sk.id==='huntrix_outfit'){
  s+=`<rect x='64' y='98' width='112' height='30' fill='${sk.col}'/>`;
  s+=`<rect x='112' y='98' width='16' height='30' fill='#fff'/>`;
  s+=`<path d='M64 128 Q120 134 176 128 L178 169 H62 Z' fill='${sk.hi}'/>`;
  s+=`<path d='M66 128 Q120 134 174 128' stroke='#ffd166' stroke-width='4.8' fill='none'/>`;
  s+=`<path d='M92 132 Q108 144 124 132' fill='none' stroke='#22d3ee' stroke-width='2.5'/>`;
 }else if(sk.id==='mariniere'){
  s+=`<rect x='64' y='98' width='112' height='50' fill='#fff'/>`;
  [106,114,122,130,138].forEach(y=>{s+=`<rect x='64' y='${y}' width='112' height='3.6' fill='${sk.sh}'/>`});
  s+=`<path d='M104 98 Q120 108 136 98' fill='none' stroke='#ef4444' stroke-width='3' stroke-linecap='round'/>`;
 }else if(sk.id==='santa_suit'){
  s+=`<rect x='64' y='98' width='112' height='52' fill='${sk.col}'/>`;
  s+=`<rect x='116' y='98' width='8' height='52' fill='#fff'/>`;
  s+=`<rect x='64' y='144' width='112' height='6.5' fill='#fff'/>`;
  s+=`<path d='M66 128 Q120 134 174 128' stroke='#1e293b' stroke-width='6' fill='none'/>`;
  s+=`<rect x='113' y='124' width='14' height='10' rx='2' fill='none' stroke='#ffd166' stroke-width='2.2'/>`;
 }else if(sk.id==='lucia_gown'){
  s+=`<rect x='64' y='98' width='112' height='68' fill='#fff'/>`;
  s+=`<rect x='64' y='156' width='112' height='10' fill='#f1f5f9'/>`;
  s+=`<path d='M66 127 Q120 133 174 127' stroke='#dc2626' stroke-width='5.8' fill='none'/>`;
  s+=`<polygon points='120,130 113,126 113,134' fill='#dc2626'/><polygon points='120,130 127,126 127,134' fill='#dc2626'/><circle cx='120' cy='130' r='2.3' fill='#b91c1c'/>`;
 }else if(sk.id==='rbow'){
  ['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,i)=>{s+=`<rect x='64' y='${99+i*8}' width='112' height='8.6' fill='${c}'/>`});
 }
 return s+'</g>';
}

/* --- HÄSTTÄCKE & MANTEL (TREKVARTSVY) --- */
function drawHorseOutfit(sk,clipId){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 let s=`<g clip-path='url(#${clipId})'>`;
 if(sk.id==='witch_outfit'){
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='${sk.col}'/>`;
  s+=`<path d='M120 104 Q128 124 118 146' fill='none' stroke='${sk.hi}' stroke-width='4.5'/>`;
  s+=[[84,118],[102,114],[94,132]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='2.8' fill='#ffd166'/>`).join('');
 }else if(sk.id==='princess_gown'){
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='${sk.col}'/>`;
  s+=`<path d='M120 104 Q128 124 118 146' fill='none' stroke='${sk.hi}' stroke-width='5'/>`;
  s+=`<circle cx='98' cy='125' r='3.5' fill='#38bdf8' stroke='#ffd166' stroke-width='1.3'/>`;
 }else if(sk.id==='huntrix_outfit'){
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='${sk.col}'/>`;
  s+=`<path d='M120 104 Q128 124 118 146' fill='none' stroke='${sk.hi}' stroke-width='5'/>`;
  s+=`<path d='M80 112 Q98 126 114 112' fill='none' stroke='#22d3ee' stroke-width='2.5'/>`;
 }else if(sk.id==='mariniere'){
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='#fff'/>`;
  [110,117,124,131,138].forEach(y=>{s+=`<rect x='66' y='${y}' width='62' height='3.4' fill='${sk.sh}'/>`});
  s+=`<path d='M122 104 Q130 124 120 146' fill='none' stroke='#ef4444' stroke-width='3.2'/>`;
 }else if(sk.id==='santa_suit'){
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='${sk.col}'/>`;
  s+=`<path d='M119 104 Q127 124 117 146' fill='none' stroke='#fff' stroke-width='6'/>`;
  s+=`<rect x='66' y='138' width='60' height='6' fill='#fff'/>`;
  s+=`<rect x='96' y='104' width='5.5' height='42' fill='#1e293b'/>`;
  s+=`<rect x='94' y='121' width='9.5' height='10' rx='2' fill='none' stroke='#ffd166' stroke-width='2'/>`;
 }else if(sk.id==='lucia_gown'){
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='#fff'/>`;
  s+=`<path d='M120 104 Q128 124 118 146' fill='none' stroke='#e2e8f0' stroke-width='4'/>`;
  s+=`<rect x='95' y='104' width='6' height='42' fill='#dc2626'/>`;
  s+=`<polygon points='98,125 93,121 103,121' fill='#dc2626'/><polygon points='98,125 93,129 103,129' fill='#dc2626'/>`;
 }else if(sk.id==='rbow'){
  const cols=['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'];
  cols.forEach((c,i)=>{s+=`<rect x='66' y='${105+i*6.8}' width='62' height='7.4' fill='${c}'/>`});
  s+=`<path d='M122 104 Q130 124 120 146' fill='none' stroke='#fff' stroke-width='2.6'/>`;
 }else{
  s+=`<path d='M66 104 H122 Q130 124 120 146 H66 Z' fill='${sk.col}'/>`;
  s+=`<path d='M120 104 Q128 124 118 146' fill='none' stroke='${sk.hi}' stroke-width='4'/>`;
  s+=`<path d='M82 108 V142 M98 108 V142 M112 108 V142' stroke='${sk.sh}' stroke-width='1.3' opacity='.4'/>`;
  if(sk.id==='sskirt')s+=[[82,122],[98,116],[110,129],[88,134]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='2.8' fill='#ffd166'/>`).join('');
 }
 s+=`<path d='M122 119 Q135 122 142 118' stroke='#4e2710' stroke-width='3.6' fill='none' stroke-linecap='round'/>`;
 s+=`<rect x='130' y='116' width='6' height='7' rx='1.8' fill='#ffd166'/>`;
 return s+'</g>';
}

function drawHorseMantle(sk,id){
 if(!sk||(sk.id!=='cape'&&sk.id!=='royal'))return'';
 const mp='M122 104 Q94 98 68 112 Q52 125 48 149 Q76 147 102 141 Q120 137 129 129 Q132 115 122 104 Z';
 let s=`<g><defs><clipPath id='clm${id}'><path d='${mp}'/></clipPath></defs>`;
 s+=`<path d='${mp}' fill='${sk.col}'/>`;
 s+=`<g clip-path='url(#clm${id})'>`;
 s+=`<path d='M114 106 Q88 116 58 144' stroke='${sk.hi}' stroke-width='8' fill='none' opacity='.32' stroke-linecap='round'/>`;
 s+=`<path d='M96 108 Q74 120 50 145' stroke='${sk.sh}' stroke-width='4.5' fill='none' opacity='.25' stroke-linecap='round'/>`;
 if(sk.id==='royal'){
  s+=`<path d='M52 125 Q49 138 48 149 Q76 147 102 141 Q120 137 129 129' stroke='#fff' stroke-width='11' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M54 124 Q51 136 50 145 Q77 143 101 137 Q118 133 127 125' stroke='#ffd166' stroke-width='2' fill='none'/>`;
  s+=[[55,144],[67,144],[79,142],[91,140],[103,137],[115,134],[124,129]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='1.5' fill='#1e293b'/>`).join('');
 }else{
  s+=`<path d='M48 149 Q76 147 102 141 Q120 137 129 129' stroke='#ffd166' stroke-width='4' fill='none'/>`;
 }
 s+=`</g></g>`;
 return s;
}

function drawCapyAccFront(ac){
 let s='';
 if(ac&&ac.id==='scarf')s+=`<path d='M84 97 Q120 107 156 97' stroke='${ac.col}' stroke-width='11' fill='none' stroke-linecap='round'/><rect x='132' y='101' width='12' height='25' rx='4' fill='${ac.col}'/><line x1='132' y1='109' x2='144' y2='109' stroke='#ffd166' stroke-width='2.8'/><line x1='132' y1='117' x2='144' y2='117' stroke='#ffd166' stroke-width='2.8'/>`;
 if(ac&&ac.id==='neck')s+=[92,101,110,120,130,139,148].map((x,i)=>`<circle cx='${x}' cy='${100+Math.sin(i/6*Math.PI)*7}' r='3.2' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='120' cy='112' r='4.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.1'/>`;
 if(ac&&ac.id==='shades')s+=`<rect x='82' y='58' width='24' height='17' rx='6.5' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.4'/><rect x='134' y='58' width='24' height='17' rx='6.5' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.4'/><line x1='106' y1='66' x2='134' y2='66' stroke='${ac.col}' stroke-width='2.8'/><line x1='86' y1='62' x2='90' y2='70' stroke='#fff' stroke-width='1.8' opacity='.55'/><line x1='138' y1='62' x2='142' y2='70' stroke='#fff' stroke-width='1.8' opacity='.55'/>`;
 return s;
}

function drawScene(sc,id){
 if(sc==='meadow'){
  return`<g>
   <defs>
    <linearGradient id='sm${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#9ee4ff'/><stop offset='68%' stop-color='#e6f9f0'/><stop offset='100%' stop-color='#d2f4df'/></linearGradient>
    <linearGradient id='mg${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#7fd685'/><stop offset='100%' stop-color='#4ca662'/></linearGradient>
   </defs>
   <rect x='-35' y='0' width='310' height='192' fill='url(#sm${id})'/>
   <circle cx='236' cy='34' r='22' fill='#ffd166' opacity='.35'/>
   <circle cx='236' cy='34' r='15' fill='#ffd166'/>
   <g class='sc-cloud' opacity='.92'>
    <ellipse cx='16' cy='36' rx='18' ry='10' fill='#fff'/><ellipse cx='32' cy='34' rx='15' ry='9' fill='#fff'/><ellipse cx='4' cy='38' rx='12' ry='8' fill='#fff'/>
    <ellipse cx='182' cy='46' rx='16' ry='9' fill='#fff'/><ellipse cx='196' cy='44' rx='13' ry='8' fill='#fff'/>
   </g>
   <path d='M-35 144 Q45 116 125 138 Q205 112 275 138 V192 H-35 Z' fill='#96e0a3'/>
   <path d='M-35 154 Q80 140 165 152 Q225 144 275 152 V192 H-35 Z' fill='url(#mg${id})'/>
   <g>
    <rect x='-15' y='118' width='8' height='26' rx='3' fill='#7c4d2b'/>
    <polygon points='-11,76 -30,108 8,108' fill='#2b7a50'/><polygon points='-11,92 -33,124 11,124' fill='#389462'/>
   </g>
   <g>
    <rect x='244' y='114' width='8' height='28' rx='3' fill='#7c4d2b'/>
    <circle cx='248' cy='96' r='20' fill='#389462'/><circle cx='237' cy='106' r='14' fill='#2b7a50'/><circle cx='258' cy='106' r='14' fill='#4caf7a'/>
   </g>
   <circle cx='24' cy='168' r='3.5' fill='#fff'/><circle cx='24' cy='168' r='1.5' fill='#ffd166'/>
   <circle cx='216' cy='166' r='3.5' fill='#ff9ebb'/><circle cx='216' cy='166' r='1.5' fill='#ffd166'/>
   <circle cx='44' cy='178' r='3' fill='#ffd166'/>
  </g>`;
 }
 if(sc==='beach'){
  return`<g>
   <defs>
    <linearGradient id='sb${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#8ce0ff'/><stop offset='62%' stop-color='#dff7ff'/><stop offset='100%' stop-color='#fff4d2'/></linearGradient>
    <linearGradient id='bs${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#ffe89e'/><stop offset='100%' stop-color='#f4c668'/></linearGradient>
   </defs>
   <rect x='-35' y='0' width='310' height='192' fill='url(#sb${id})'/>
   <circle cx='234' cy='34' r='22' fill='#ffd166' opacity='.35'/>
   <circle cx='234' cy='34' r='15' fill='#ffbe3b'/>
   <g class='sc-cloud' opacity='.88'><ellipse cx='165' cy='38' rx='18' ry='9' fill='#fff'/><ellipse cx='180' cy='36' rx='14' ry='8' fill='#fff'/></g>
   <rect x='-35' y='114' width='310' height='42' fill='#2ec4b6'/>
   <path class='sc-wave' d='M-35 124 Q10 118 55 124 T145 124 T235 124 T325 124' stroke='#a8f5ee' stroke-width='2.5' fill='none' stroke-linecap='round'/>
   <path class='sc-wave' d='M-35 138 Q20 132 75 138 T185 138 T295 138' stroke='#ffffff' stroke-width='2.5' fill='none' opacity='.65' stroke-linecap='round'/>
   <path d='M-35 148 Q75 138 165 148 Q225 142 275 148 V192 H-35 Z' fill='url(#bs${id})'/>
   <path d='M-35 150 Q75 141 165 150 Q225 145 275 150' stroke='#fff' stroke-width='3' fill='none' opacity='.75'/>
   <g>
    <path d='M-22 152 Q-12 104 2 74' stroke='#8a5a2e' stroke-width='9' fill='none' stroke-linecap='round'/>
    <path d='M2 74 Q-26 64 -34 84 Q-16 80 2 74 Z' fill='#2e9e5b'/>
    <path d='M2 74 Q-16 48 -32 56 Q-14 64 2 74 Z' fill='#4caf7a'/>
    <path d='M2 74 Q26 52 38 68 Q18 70 2 74 Z' fill='#2e9e5b'/>
    <path d='M2 74 Q24 72 32 90 Q14 82 2 74 Z' fill='#4caf7a'/>
    <circle cx='-2' cy='79' r='3.5' fill='#5c3a21'/><circle cx='5' cy='80' r='3.5' fill='#5c3a21'/>
   </g>
   <polygon points='228,164 230,170 236,170 231,174 233,180 228,176 223,180 225,174 220,170 226,170' fill='#ef6f9a'/>
  </g>`;
 }
 if(sc==='space'){
  const stars=[[-18,24,2.2],[12,48,1.6],[44,18,2.5],[82,26,1.5],[162,20,2.2],[196,42,1.7],[248,24,2.4],[256,74,1.6],[-22,82,1.8],[218,96,1.5]];
  return`<g>
   <defs>
    <linearGradient id='sn${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#0f172a'/><stop offset='55%' stop-color='#1e1b4b'/><stop offset='100%' stop-color='#312e81'/></linearGradient>
    <linearGradient id='mn${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#64748b'/><stop offset='100%' stop-color='#334155'/></linearGradient>
   </defs>
   <rect x='-35' y='0' width='310' height='192' fill='url(#sn${id})'/>
   ${stars.map(([x,y,r],idx)=>`<circle class='sc-twinkle' style='animation-delay:${idx*240}ms' cx='${x}' cy='${y}' r='${r}' fill='#fff'/>`).join('')}
   <circle cx='226' cy='36' r='22' fill='#ffd166' opacity='.22'/>
   <circle cx='226' cy='36' r='15' fill='#ffe082'/>
   <circle cx='233' cy='31' r='13' fill='#17193b'/>
   <g transform='translate(14,48) rotate(-18)'>
    <circle cx='0' cy='0' r='13' fill='#f4a261'/>
    <ellipse cx='0' cy='1' rx='24' ry='5.5' fill='none' stroke='#ffd166' stroke-width='2.5'/>
   </g>
   <path d='M-35 154 Q120 132 275 154 V192 H-35 Z' fill='url(#mn${id})'/>
   <ellipse cx='16' cy='168' rx='14' ry='5' fill='#1e293b' opacity='.45'/>
   <ellipse cx='222' cy='166' rx='18' ry='6' fill='#1e293b' opacity='.45'/>
   <ellipse cx='188' cy='178' rx='9' ry='3.5' fill='#1e293b' opacity='.35'/>
  </g>`;
 }
 const flakes=[[-18,18,0],[18,44,900],[54,12,1800],[184,22,500],[218,52,1400],[252,16,2300],[-8,72,2700],[242,80,1100]];
 return`<g>
  <defs>
   <linearGradient id='sw${id}' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='#bce3ff'/><stop offset='65%' stop-color='#e6f4ff'/><stop offset='100%' stop-color='#ffffff'/></linearGradient>
  </defs>
  <rect x='-35' y='0' width='310' height='192' fill='url(#sw${id})'/>
  <path d='M-35 144 Q55 114 140 138 Q210 112 275 136 V192 H-35 Z' fill='#d7ecfa'/>
  <path d='M-35 154 Q90 142 175 152 Q230 144 275 152 V192 H-35 Z' fill='#ffffff'/>
  <g>
   <rect x='236' y='118' width='8' height='26' rx='3' fill='#7c4d2b'/>
   <polygon points='240,72 218,108 262,108' fill='#2b7a50'/><polygon points='240,88 214,124 266,124' fill='#389462'/>
   <polygon points='240,72 230,89 236,87 240,91 244,87 250,89' fill='#fff'/>
  </g>
  <g>
   <rect x='-24' y='124' width='6' height='22' rx='2' fill='#7c4d2b'/>
   <polygon points='-21,88 -37,114 -5,114' fill='#2b7a50'/><polygon points='-21,100 -40,128 -2,128' fill='#389462'/>
   <polygon points='-21,88 -28,100 -21,102 -14,100' fill='#fff'/>
  </g>
  <g transform='translate(14,142)'>
   <circle cx='0' cy='0' r='12' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/>
   <circle cx='0' cy='-16' r='8.5' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/>
   <circle cx='-3' cy='-18' r='1.3' fill='#1e293b'/><circle cx='3' cy='-18' r='1.3' fill='#1e293b'/>
   <polygon points='0,-16 7,-14.5 0,-13.5' fill='#ff9f1c'/>
   <rect x='-9' y='-10' width='18' height='3.5' rx='1.5' fill='#ef4444'/>
  </g>
  ${flakes.map(([x,y,d])=>`<circle class='sc-snow' style='animation-delay:${d}ms' cx='${x}' cy='${y}' r='3.2' fill='#fff' opacity='.9'/>`).join('')}
 </g>`;
}

function avSvg(w=240,mood=''){
 if(typeof migratePetSlot==='function')migratePetSlot();
 const id=++UID,it=k=>ITEMS.find(i=>i.id===S.worn[k]),sk=it('skirt'),sh=it('shoes'),ha=it('hat');
 const rawAcc=it('acc'),hd=it('hand')||(rawAcc&&rawAcc.slot==='hand'?rawAcc:null),ac=rawAcc&&rawAcc.slot==='acc'?rawAcc:null;
 const pet=it('pet')||(rawAcc&&rawAcc.slot==='pet'?rawAcc:null);
 const H=S.av==='horse',P=S.av==='paquito',happy=mood==='ok'||avAnim==='jump'||avAnim==='pet',think=mood==='bad',avo=ha&&ha.id==='avocado';
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192';
 const pBodyPath='M88 106 Q78 134 86 164 H136 Q150 156 146 136 Q142 116 122 105 Z';
 const cBodyPath='M85 96 C70 112 66 138 74 155 C82 166 102 168 120 168 C138 168 158 166 166 155 C174 138 170 112 155 96 Z';
 const hBodyPath='M68 124 C68 106 86 102 108 104 C128 105 140 112 138 128 C136 144 118 148 96 147 C76 146 68 138 68 124 Z';

 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='${P?'Chihuahuan Paquito':H?'Häst':'Capy'}'>`;
 s+=`<defs>
  <clipPath id='clp${id}'><path d='${pBodyPath}'/></clipPath>
  <clipPath id='clc${id}'><path d='${cBodyPath}'/></clipPath>
  <clipPath id='clh${id}'><path d='${hBodyPath}'/></clipPath>
 </defs>`;
 if(bg)s+=drawScene(S.scene||'winter',id);
 s+=`<ellipse cx='${H?108:P?114:120}' cy='175' rx='${H?58:P?50:52}' ry='8' fill='${bg?'rgba(15,23,42,.22)':'rgba(35,64,59,.16)'}'/>`;

 /* --- ÄLVAVINGAR & MANTLAR BAKOM KROPPEN --- */
 if(ac&&ac.id==='wing')s+=H
  ?`<g class='av-wing'><path d='M94 108 Q50 58 64 106 Q48 130 90 122 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.92'/><path d='M110 106 Q74 50 88 98 Q76 122 106 116 Z' fill='${ac.hi}' stroke='${ac.sh}' stroke-width='1.6' opacity='.85'/></g>`
  :P?`<g class='av-wing'><path d='M118 112 Q166 72 152 118 Q166 142 122 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M96 112 Q54 78 66 118 Q56 140 94 132 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.82'/></g>`
  :`<g class='av-wing'><path d='M82 110 Q32 70 46 118 Q32 142 78 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M158 110 Q208 70 194 118 Q208 142 162 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.85'/></g>`;

 if(!H&&sk&&(sk.id==='cape'||sk.id==='royal')){
  if(P){
   s+=`<path d='M92 106 Q128 106 148 122 L166 164 Q122 167 84 162 Z' fill='${sk.col}'/>`;
   if(sk.id==='royal')s+=`<path d='M84 156 Q124 161 164 158 L166 164 Q122 167 84 162 Z' fill='#fff'/><circle cx='104' cy='161' r='1.8' fill='#222'/><circle cx='126' cy='162' r='1.8' fill='#222'/><circle cx='148' cy='161' r='1.8' fill='#222'/>`;
  }else{
   s+=`<path d='M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z' fill='${sk.col}'/>`;
   if(sk.id==='royal')s+=`<path d='M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z' fill='#fff'/><circle cx='90' cy='161' r='1.8' fill='#222'/><circle cx='120' cy='162' r='1.8' fill='#222'/><circle cx='150' cy='161' r='1.8' fill='#222'/>`;
  }
 }

 if(P){
  /* --- PAQUITO --- */
  const FUR='#f3ba7a',SH1='#dc9650',SH2='#c7813e',CRM='#fdf4e3',CRMS='#f2dfc1',PNK='#f6a599',EYE='#2c1810';

  s+=`<g class='${happy?'av-tail-p-ok':'av-tail-p'}'>`;
  s+=`<path d='M132 146 Q154 148 166 132 Q176 116 166 98 Q156 108 152 118 Q148 128 134 134 Z' fill='${FUR}'/>`;
  s+=`<path d='M134 146 Q154 148 164 134 Q152 138 136 138 Z' fill='${SH1}'/>`;
  s+=`<path d='M148 120 Q152 94 170 92 Q184 96 180 116 Q176 130 162 132 Q166 120 158 114 Q158 124 148 124 Z' fill='${CRM}'/>`;
  s+=`</g>`;

  s+=`<path d='M86 158 Q86 152 96 152 H104 V163 H90 Q86 163 86 158 Z' fill='${SH1}'/>`;

  s+=`<g class='av-body'>`;
  s+=`<path d='${pBodyPath}' fill='${FUR}'/>`;
  s+=`<path d='M86 106 Q104 116 124 106 L122 116 Q102 124 85 114 Z' fill='${SH1}'/>`;
  s+=`<path d='M84 142 Q94 156 112 158 L112 164 H88 Z' fill='${SH1}'/>`;
  s+=`<path d='M134 128 Q116 134 118 152 Q120 162 136 162' fill='none' stroke='${SH1}' stroke-width='2.6' stroke-linecap='round'/>`;

  s+=`<path d='M116 160 Q116 153 128 153 H142 Q146 158 142 165 H120 Q116 165 116 160 Z' fill='${FUR}'/>`;
  s+=`<path d='M122 158 V164 M128 158 V164' stroke='${SH2}' stroke-width='1.8' stroke-linecap='round'/>`;
  if(sh)s+=drawShoeSide(sh,134,160,0,-1);

  s+=`<path d='M86 106 Q74 114 80 120 Q72 128 82 134 Q82 144 94 148 Q102 140 106 146 Q116 136 114 124 Q122 122 118 110 Q104 114 86 106 Z' fill='${CRM}'/>`;
  s+=`<path d='M82 134 Q90 144 104 144 Q112 138 114 126 Q108 138 96 140 Q88 140 82 134 Z' fill='${CRMS}'/>`;

  s+=drawPaquitoOutfit(sk,`clp${id}`);

  if(hd){
   s+=drawHeldItem(hd,66,120,0.92,-22,0,happy);
   s+=`<g ${happy?`transform='translate(0,-3) rotate(-6 82 128)'`:''}>`;
   s+=`<path d='M88 122 L74 124 Q68 125 69 131 Q70 136 77 136 L90 134 Z' fill='${FUR}'/>`;
   s+=`<path d='M73 127 V133 M77 127 V133' stroke='${SH2}' stroke-width='1.6' stroke-linecap='round'/>`;
   s+=drawSleevePatch(sk,85,123,12,13,82);
   s+=`</g>`;
  }else{
   s+=`<g ${happy?`transform='translate(0,-4) rotate(8 86 136)'`:''}>`;
   s+=`<path d='M84 126 L81 156 Q77 158 77 163 Q77 167 84 167 H95 Q98 164 96 158 L95 130 Z' fill='${FUR}'/>`;
   s+=`<path d='M91 132 L93 158 H96 L95 130 Z' fill='${SH1}'/>`;
   s+=drawSleevePatch(sk,89,125,13,20,3);
   s+=`<path d='M81 161 V166 M86 161 V166' stroke='${SH2}' stroke-width='1.7' stroke-linecap='round'/>`;
   if(sh)s+=drawShoeSide(sh,88,162,0,-1);
   s+=`</g>`;
  }

  s+=`<path d='M100 128 L99 158 Q94 160 94 165 Q94 169 102 169 H115 Q119 166 117 159 L116 149 L120 144 L116 139 L115 128 Z' fill='${FUR}'/>`;
  s+=`<path d='M100 130 L102 158 H99 L98 130 Z' fill='${SH1}'/>`;
  s+=drawSleevePatch(sk,107,127,16,21,0);
  s+=`<path d='M99 163 V168 M105 163 V168' stroke='${SH2}' stroke-width='1.7' stroke-linecap='round'/>`;
  if(sh)s+=drawShoeSide(sh,108,164,0,-1);
  s+=`</g>`;

  if(sk&&(sk.id==='cape'||sk.id==='royal')&&(!ac||ac.id!=='scarf')){
   s+=`<path d='M86 105 Q104 113 122 105' stroke='${sk.col}' stroke-width='6.5' fill='none' stroke-linecap='round'/>`;
   if(sk.id==='royal')s+=`<path d='M87 103 Q104 111 121 103' stroke='#fff' stroke-width='2.4' fill='none' stroke-linecap='round'/>`;
   s+=`<circle cx='100' cy='109' r='3.8' fill='#ffd166'/>`;
  }
  if(ac&&ac.id==='scarf')s+=`<path d='M84 104 Q104 113 125 104' stroke='${ac.col}' stroke-width='10.5' fill='none' stroke-linecap='round'/><rect x='110' y='107' width='11' height='22' rx='3.5' fill='${ac.col}'/><line x1='110' y1='114' x2='121' y2='114' stroke='#ffd166' stroke-width='2.6'/><line x1='110' y1='122' x2='121' y2='122' stroke='#ffd166' stroke-width='2.6'/>`;
  if(ac&&ac.id==='neck')s+=[88,95,103,111,119].map((x,i)=>`<circle cx='${x}' cy='${106+Math.sin(i/4*Math.PI)*6}' r='3.2' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='103' cy='116' r='4.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.1'/>`;

  s+=`<g class='av-head${think?' av-head-think':''}'>`;
  if(avo)s+=drawAvocadoHoodBack('P');
  s+=`<g class='av-ear-l'>`;
  s+=`<path d='M86 62 L56 26 Q46 34 52 52 Q42 54 46 62 Q40 66 48 72 Q56 80 76 78 Z' fill='${FUR}'/>`;
  s+=`<path d='M81 62 L58 34 Q52 44 58 62 Q64 72 75 72 Z' fill='${PNK}'/>`;
  s+=`<path d='M72 52 Q62 50 60 56 Q68 56 72 62 Z' fill='${FUR}'/>`;
  s+=`</g>`;

  s+=`<g class='av-ear-r'>`;
  s+=`<path d='M124 62 L158 28 Q168 38 160 56 Q172 60 166 68 Q174 74 162 80 Q152 86 134 82 Z' fill='${FUR}'/>`;
  s+=`<path d='M129 63 L154 37 Q160 48 152 66 Q146 75 135 74 Z' fill='${PNK}'/>`;
  s+=`<path d='M138 54 Q148 52 150 58 Q142 58 138 64 Z' fill='${FUR}'/>`;
  s+=`</g>`;

  s+=`<path d='M72 66 Q62 70 68 78 Q60 84 70 90 Q76 102 104 106 Q132 106 142 92 Q152 86 144 78 Q150 70 140 64 Q134 42 106 42 Q78 42 72 66 Z' fill='${FUR}'/>`;
  s+=`<path d='M126 98 Q138 92 142 80 Q144 92 130 102 Q116 107 104 106 Q116 105 126 98 Z' fill='${SH1}'/>`;
  s+=`<path d='M70 84 Q78 100 104 104 Q126 104 138 92 Q132 82 120 84 Q104 98 84 82 Q74 80 70 84 Z' fill='${CRMS}' opacity='.65'/>`;
  s+=`<path d='M101 42 Q107 42 113 42 L105 64 Q103 64 101 42 Z' fill='${CRM}'/>`;
  s+=`<ellipse cx='99' cy='87' rx='17' ry='12.5' fill='${CRM}'/>`;

  s+=happy
   ?`<path d='M79 72 Q85 64 91 72' stroke='${EYE}' stroke-width='2.6' fill='none' stroke-linecap='round'/><path d='M111 73 Q117 65 123 73' stroke='${EYE}' stroke-width='2.6' fill='none' stroke-linecap='round'/>`
   :`<g class='av-eye'><ellipse cx='85' cy='71' rx='6.4' ry='7.8' fill='${EYE}'/><circle cx='87' cy='68' r='2.5' fill='#fff'/><circle cx='83.5' cy='73.5' r='1.1' fill='#fff'/><ellipse cx='117' cy='72' rx='7.2' ry='8.4' fill='${EYE}'/><circle cx='119.5' cy='68.5' r='2.8' fill='#fff'/><circle cx='115' cy='74.5' r='1.2' fill='#fff'/></g>`;
  s+=`<path d='M79 60 Q85 56 91 60' stroke='#b56e32' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M111 60 Q118 56 124 61' stroke='#b56e32' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;

  s+=`<ellipse cx='77' cy='83' rx='6' ry='3.8' fill='#f7968b' opacity='.78'/>`;
  s+=`<ellipse cx='124' cy='85' rx='6.8' ry='4.2' fill='#f7968b' opacity='.78'/>`;

  s+=`<path d='M94 80 Q98 78.5 102 80 Q101.5 84.5 98 85.5 Q94.5 84.5 94 80 Z' fill='${EYE}'/><circle cx='96.8' cy='80.8' r='1.2' fill='#fff' opacity='.7'/>`;
  s+=`<path d='M98 85.5 V89.5 M90 88.5 Q94 93 98 89.5 Q103 93 108 88.5' stroke='${EYE}' stroke-width='2' fill='none' stroke-linecap='round'/>`;
  if(happy)s+=`<path d='M95 91.5 Q98 98 101 91.5 Z' fill='#f47280'/>`;

  if(avo)s+=drawAvocadoHoodFront('P');
  if(ac&&ac.id==='mustache')s+=drawMustache(98,87.5,0.82);
  if(ac&&ac.id==='beard')s+=`<path d='M78 88 Q98 124 120 89 Q110 97 98 94 Q86 97 78 88 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M84 87 Q91 82 98 88 Q106 82 113 87 Q106 93 98 90 Q91 93 84 87 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
  if(ac&&ac.id==='shades')s+=`<rect x='74' y='63' width='22' height='16' rx='6' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.3'/><rect x='106' y='64' width='24' height='17' rx='6' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.3'/><line x1='96' y1='70' x2='106' y2='70' stroke='${ac.col}' stroke-width='2.8'/><line x1='78' y1='67' x2='82' y2='75' stroke='#fff' stroke-width='1.8' opacity='.55'/><line x1='110' y1='68' x2='114' y2='76' stroke='#fff' stroke-width='1.8' opacity='.55'/>`;
  s+=drawHat(ha,107,43,'P');
  s+=`</g>`;

 }else if(H){
  /* --- HÄST --- */
  const HF='#9c562c',HS1='#7c3f1d',HS2='#5e2c11',HC='#f9ebd7',HCS='#e8d1b5',HM='#3a2013',HMH='#593421',HV='#332018',EYE='#22120a';

  s+=`<g class='${happy?'av-tail-h-ok':'av-tail-h'}'>`;
  s+=`<path d='M72 122 Q54 114 44 126 Q34 140 44 156 Q52 164 62 162 Q54 152 60 142 Q66 134 74 132 Z' fill='${HM}'/>`;
  s+=`<path d='M68 125 Q54 120 48 132 Q42 144 48 156 Q46 144 54 134 Q60 128 70 128 Z' fill='${HMH}'/>`;
  s+=`</g>`;

  s+=`<path d='M81 134 L82 166 H93 L92 134 Z' fill='${HS1}'/>`;
  s+=`<path d='M80 156 L84 152 L87 156 L90 152 L94 156 L93 163 H81 Z' fill='${HCS}'/>`;
  s+=`<path d='M81 163 H93 L94 169 H80 Z' fill='${HV}'/>`;

  s+=`<path d='M122 136 L123 168 H134 L133 136 Z' fill='${HS1}'/>`;
  s+=`<path d='M121 158 L125 154 L128 158 L131 154 L135 158 L134 165 H122 Z' fill='${HCS}'/>`;
  s+=`<path d='M122 165 H134 L135 171 H121 Z' fill='${HV}'/>`;

  s+=`<g class='av-body'>`;
  s+=`<path d='${hBodyPath}' fill='${HF}'/>`;
  s+=`<path d='M72 134 Q96 144 132 138 Q124 148 96 147 Q78 146 72 134 Z' fill='${HS1}'/>`;
  s+=`<path d='M114 104 Q134 108 137 124 Q136 138 122 143 Q114 132 114 104 Z' fill='${HC}'/>`;
  s+=`<path d='M114 130 Q122 140 132 138 Q126 143 121 143 Z' fill='${HCS}'/>`;
  s+=drawHorseOutfit(sk,`clh${id}`);
  s+=drawHorseMantle(sk,id);
  s+=`</g>`;

  s+=`<path d='M84 124 Q78 136 86 148 L88 168 H101 L100 144 Q104 132 96 124 Z' fill='${HF}'/>`;
  s+=`<path d='M85 125 Q80 136 88 147' fill='none' stroke='${HS1}' stroke-width='2.4' stroke-linecap='round'/>`;
  s+=`<path d='M87 157 L91 153 L94 157 L97 153 L101 157 L101 164 H88 Z' fill='${HC}'/>`;
  s+=`<path d='M88 164 H101 L102 170 H87 Z' fill='${HV}'/>`;

  s+=`<g ${happy?`transform='rotate(-15 113 130)'`:''}>`;
  s+=`<path d='M108 126 L109 170 H121 L120 126 Z' fill='${HF}'/>`;
  s+=`<path d='M108 128 L109 162 H112 L111 128 Z' fill='${HS1}'/>`;
  s+=`<path d='M108 159 L112 155 L115 159 L118 155 L122 159 L121 166 H109 Z' fill='${HC}'/>`;
  s+=`<path d='M109 166 H121 L122 172 H108 Z' fill='${HV}'/>`;
  if(sh)s+=drawShoeSide(sh,115,169,0,1,0.92);
  s+=`</g>`;
  if(sh)s+=drawShoeSide(sh,87,166,0,1,0.9)+drawShoeSide(sh,95,167,0,1,0.92)+drawShoeSide(sh,128,168,0,1,0.9);

  s+=`<g class='av-head${think?' av-head-think':''}'>`;
  if(avo)s+=drawAvocadoHoodBack('H');
  s+=`<path d='M102 112 L106 66 Q122 62 134 68 L132 114 Q116 116 102 112 Z' fill='${HF}'/>`;
  s+=`<path d='M116 84 Q124 92 133 86 L132 95 Q122 98 114 91 Z' fill='${HS1}'/>`;
  s+=`<path d='M106 52 Q88 64 90 80 Q82 86 88 96 Q82 104 92 112 L105 112 L107 64 Z' fill='${HM}'/>`;
  s+=`<path d='M104 60 Q93 68 94 78 Q98 72 105 68 Z' fill='${HMH}'/>`;

  if(sk&&(sk.id==='cape'||sk.id==='royal')&&(!ac||ac.id!=='scarf')){
   s+=`<path d='M102 104 Q118 111 134 104' stroke='${sk.col}' stroke-width='6.5' fill='none' stroke-linecap='round'/>`;
   if(sk.id==='royal')s+=`<path d='M103 102 Q118 109 133 102' stroke='#fff' stroke-width='2.4' fill='none' stroke-linecap='round'/>`;
   s+=`<circle cx='127' cy='107' r='4' fill='#ffd166'/>`;
  }
  if(ac&&ac.id==='scarf')s+=`<path d='M100 103 Q118 111 136 103' stroke='${ac.col}' stroke-width='10' fill='none' stroke-linecap='round'/><rect x='118' y='106' width='11' height='23' rx='3.5' fill='${ac.col}'/><line x1='118' y1='114' x2='129' y2='114' stroke='#ffd166' stroke-width='2.6'/><line x1='118' y1='122' x2='129' y2='122' stroke='#ffd166' stroke-width='2.6'/>`;
  if(ac&&ac.id==='neck')s+=[104,111,119,127,134].map((x,i)=>`<circle cx='${x}' cy='${106+Math.sin(i/4*Math.PI)*5}' r='3.2' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='120' cy='115' r='4.2' fill='#ffd166' stroke='#c98a00' stroke-width='1'/>`;

  s+=`<g class='av-ear-r'><path d='M138 44 L148 24 Q154 32 148 48 Z' fill='${HS1}'/></g>`;
  s+=`<g class='av-ear-l'><path d='M110 46 L102 22 Q114 24 122 42 Z' fill='${HF}'/><path d='M111 43 L106 28 Q113 30 118 41 Z' fill='#f49c8e'/></g>`;

  s+=`<path d='M100 64 Q98 40 126 39 Q150 40 154 62 Q158 84 138 90 Q114 94 102 82 Q98 74 100 64 Z' fill='${HF}'/>`;
  s+=`<path d='M103 78 Q116 90 138 88 Q128 93 114 91 Q105 88 103 78 Z' fill='${HS1}'/>`;

  s+=`<path d='M112 42 Q128 31 150 38 Q144 41 156 46 Q142 48 152 53 Q134 52 118 48 Q114 54 108 56 Q108 46 112 42 Z' fill='${HM}'/>`;
  s+=`<path d='M118 41 Q132 36 144 41 Q134 43 122 44 Z' fill='${HMH}'/>`;

  if(happy){
   s+=`<path d='M113 67 Q121 57 129 67' stroke='${EYE}' stroke-width='2.8' fill='none' stroke-linecap='round'/>`;
   s+=`<path d='M139 65 Q145 56 151 65' stroke='${EYE}' stroke-width='2.6' fill='none' stroke-linecap='round'/>`;
  }else{
   s+=`<g class='av-eye'>`;
   s+=`<ellipse cx='121' cy='66' rx='8.6' ry='9.8' fill='#fff'/>`;
   s+=`<ellipse cx='122' cy='66' rx='7.2' ry='8.4' fill='${EYE}'/>`;
   s+=`<circle cx='119.5' cy='62.5' r='3' fill='#fff'/>`;
   s+=`<circle cx='124.5' cy='69' r='1.3' fill='#fff'/>`;
   s+=`<ellipse cx='145' cy='64' rx='6.8' ry='8.4' fill='#fff'/>`;
   s+=`<ellipse cx='144.5' cy='64' rx='5.6' ry='7.2' fill='${EYE}'/>`;
   s+=`<circle cx='142.8' cy='61' r='2.4' fill='#fff'/>`;
   s+=`</g>`;
  }
  s+=`<path d='M113 53 Q121 49 129 53' stroke='${HM}' stroke-width='2.4' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M140 52 Q146 49 151 52' stroke='${HM}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;

  s+=`<ellipse cx='109' cy='77' rx='5.5' ry='3.5' fill='#f48c7f' opacity='.78'/>`;
  if(avo)s+=drawAvocadoHoodFront('H');

  s+=`<ellipse cx='147' cy='78' rx='16.5' ry='13' fill='${HC}'/>`;
  s+=`<path d='M132 82 Q144 92 162 82 Q156 91 146 91 Q136 91 132 82 Z' fill='${HCS}'/>`;
  s+=`<ellipse cx='149' cy='74.5' rx='2.1' ry='2.8' fill='${HS2}'/>`;
  s+=`<ellipse cx='158.5' cy='73.5' rx='1.8' ry='2.5' fill='${HS2}'/>`;

  if(hd){
   const hp=hd.id==='baguette'?[164,73,0.8]:hd.id==='candycane'?[162,75,0.8]:hd.id==='candle'||hd.id==='boba'||hd.id==='pumpkin_lantern'?[162,80,0.82]:(hd.id==='wand'||hd.id==='star_wand'||hd.id==='demon_sword'||hd.id==='riding_crop'||hd.id==='pencil'||hd.id==='brush'||hd.id==='magnifier')?[163,74,0.8]:[160,82,0.78];
   s+=drawHeldItem(hd,hp[0],hp[1],hp[2],42,1,happy);
  }
  s+=`<path d='M138 82 Q147 90 156 82' stroke='${HS2}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M136 80 Q138 82 137 84' stroke='${HS2}' stroke-width='1.6' fill='none' stroke-linecap='round'/>`;

  if(ac&&ac.id==='mustache')s+=drawMustache(151,79.5,0.72);
  if(ac&&ac.id==='beard')s+=`<path d='M132 85 Q147 112 162 85 Q151 90 132 85 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/><path d='M137 80 Q147 77 157 81 Q151 86 137 80 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1'/>`;
  if(ac&&ac.id==='shades')s+=`<path d='M110 63 L102 58' stroke='${ac.col}' stroke-width='2.5' stroke-linecap='round'/><rect x='110' y='57' width='22' height='17' rx='6' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.3'/><rect x='136' y='56' width='18' height='16' rx='6' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.3'/><line x1='132' y1='63' x2='136' y2='63' stroke='${ac.col}' stroke-width='2.8'/><line x1='114' y1='61' x2='118' y2='69' stroke='#fff' stroke-width='1.8' opacity='.55'/><line x1='140' y1='60' x2='143' y2='67' stroke='#fff' stroke-width='1.8' opacity='.55'/>`;
  s+=drawHat(ha,127,39,'H');
  s+=`</g>`;

 }else{
  /* --- CAPYBARA --- */
  const CF='#c98e52',CS1='#ab7138',CS2='#875223',CL='#d69d63',CM='#784820',CMH='#945c2e',EYE='#241409';

  s+=`<g class='av-body'>`;
  s+=`<path d='${cBodyPath}' fill='${CF}'/>`;
  s+=`<path d='M68 128 C70 156 88 168 120 168 C152 168 170 156 172 128 C166 150 146 160 120 160 C94 160 74 150 68 128 Z' fill='${CS1}' opacity='.6'/>`;
  s+=`<ellipse cx='120' cy='139' rx='29' ry='20' fill='${CL}' opacity='.65'/>`;

  s+=drawCapyOutfit(sk,`clc${id}`);

  if(sh){
   s+=drawShoeSide(sh,91,165,10,-1,1.02)+drawShoeSide(sh,149,165,10,1,1.02);
  }else{
   s+=`<ellipse cx='88' cy='161' rx='13' ry='9.5' fill='${CM}'/>`;
   s+=`<path d='M84 156 V163 M88 155 V163 M92 156 V163' stroke='${EYE}' stroke-width='1.5' stroke-linecap='round' opacity='.55'/>`;
   s+=`<ellipse cx='152' cy='161' rx='13' ry='9.5' fill='${CM}'/>`;
   s+=`<path d='M148 156 V163 M152 155 V163 M156 156 V163' stroke='${EYE}' stroke-width='1.5' stroke-linecap='round' opacity='.55'/>`;
  }

  s+=`<g ${happy?`transform='translate(0,-4) rotate(-10 88 124)'`:''}>`;
  s+=`<path d='M82 114 Q74 128 84 139 Q94 146 104 141 Q109 136 105 129 Q98 123 92 114 Z' fill='${CF}'/>`;
  s+=`<path d='M82 114 Q74 128 84 139 Q93 145 103 141' fill='none' stroke='${CS1}' stroke-width='2.1' stroke-linecap='round'/>`;
  s+=drawSleevePatch(sk,87,114,14,18,-28);
  s+=`<path d='M95 130 Q105 128 107 135 Q107 142 98 143 Q92 142 93 135 Z' fill='${CM}'/>`;
  s+=`</g>`;

  if(hd){
   s+=drawHeldItem(hd,164,120,0.98,-20,0,happy);
   s+=`<g ${happy?`transform='translate(0,-3) rotate(8 148 124)'`:''}>`;
   s+=`<path d='M146 116 L160 120 Q166 122 164 129 Q162 135 154 134 L141 130 Z' fill='${CF}'/>`;
   s+=drawSleevePatch(sk,144,117,12,13,-78);
   s+=`<path d='M155 120 Q165 121 164 128 Q163 134 154 134 Q151 127 155 120 Z' fill='${CM}'/>`;
   s+=`</g>`;
  }else{
   s+=`<g ${happy?`transform='translate(0,-4) rotate(10 152 124)'`:''}>`;
   s+=`<path d='M158 114 Q166 128 156 139 Q146 146 136 141 Q131 136 135 129 Q142 123 148 114 Z' fill='${CF}'/>`;
   s+=`<path d='M158 114 Q166 128 156 139 Q147 145 137 141' fill='none' stroke='${CS1}' stroke-width='2.1' stroke-linecap='round'/>`;
   s+=drawSleevePatch(sk,153,114,14,18,28);
   s+=`<path d='M145 130 Q135 128 133 135 Q133 142 142 143 Q148 142 147 135 Z' fill='${CM}'/>`;
   s+=`</g>`;
  }
  s+=`</g>`;

  if(sk&&(sk.id==='cape'||sk.id==='royal')&&(!ac||ac.id!=='scarf')){
   s+=`<path d='M86 100 Q120 109 154 100' stroke='${sk.col}' stroke-width='7' fill='none' stroke-linecap='round'/>`;
   if(sk.id==='royal')s+=`<path d='M87 98 Q120 107 153 98' stroke='#fff' stroke-width='2.5' fill='none' stroke-linecap='round'/>`;
   s+=`<circle cx='120' cy='105' r='4.2' fill='#ffd166'/>`;
  }
  s+=drawCapyAccFront(ac);

  s+=`<g class='av-head${think?' av-head-think':''}'>`;
  if(avo)s+=drawAvocadoHoodBack('C');
  s+=`<g class='av-ear-l'><ellipse cx='89' cy='48' rx='9.5' ry='10' fill='${CM}'/><ellipse cx='90' cy='49' rx='5' ry='5.5' fill='${CS1}'/></g>`;
  s+=`<g class='av-ear-r'><ellipse cx='151' cy='48' rx='9.5' ry='10' fill='${CM}'/><ellipse cx='150' cy='49' rx='5' ry='5.5' fill='${CS1}'/></g>`;

  s+=`<path d='M86 58 C86 45 101 42 120 42 C139 42 154 45 154 58 C156 68 163 75 161 86 C158 96 140 100 120 100 C100 100 82 96 79 86 C77 75 84 68 86 58 Z' fill='${CF}'/>`;
  s+=`<path d='M94 98 Q120 105 146 98' stroke='${CS1}' stroke-width='2.5' fill='none' stroke-linecap='round' opacity='.7'/>`;
  s+=`<path d='M116 42 L118 37 L121 41 L124 37 L125 42' fill='${CF}'/>`;

  s+=`<rect x='103' y='63' width='34' height='30' rx='15' fill='${CM}'/>`;
  s+=`<ellipse cx='120' cy='69' rx='11' ry='4.5' fill='${CMH}' opacity='.55'/>`;
  s+=`<ellipse cx='113' cy='71' rx='2.5' ry='1.9' fill='${EYE}'/>`;
  s+=`<ellipse cx='127' cy='71' rx='2.5' ry='1.9' fill='${EYE}'/>`;
  s+=`<path d='M120 75 V83 M112 83 Q116 88 120 83 Q124 88 128 83' stroke='${EYE}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;
  if(happy)s+=`<path d='M116.5 86 Q120 92 123.5 86 Z' fill='#f47280'/>`;

  s+=happy
   ?`<path d='M88 68 Q94 60 100 68' stroke='${EYE}' stroke-width='2.7' fill='none' stroke-linecap='round'/><path d='M140 68 Q146 60 152 68' stroke='${EYE}' stroke-width='2.7' fill='none' stroke-linecap='round'/>`
   :`<g class='av-eye'><ellipse cx='94' cy='67' rx='5.8' ry='6.8' fill='${EYE}'/><circle cx='95.8' cy='64.5' r='2.2' fill='#fff'/><ellipse cx='146' cy='67' rx='5.8' ry='6.8' fill='${EYE}'/><circle cx='147.8' cy='64.5' r='2.2' fill='#fff'/></g>`;
  s+=`<path d='M88 56 Q94 52.5 100 56' stroke='${CS2}' stroke-width='2.1' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M140 56 Q146 52.5 152 56' stroke='${CS2}' stroke-width='2.1' fill='none' stroke-linecap='round'/>`;

  s+=`<ellipse cx='90' cy='77' rx='6.8' ry='4' fill='#f59288' opacity='.78'/>`;
  s+=`<ellipse cx='150' cy='77' rx='6.8' ry='4' fill='#f59288' opacity='.78'/>`;

  if(avo)s+=drawAvocadoHoodFront('C');
  if(ac&&ac.id==='mustache')s+=drawMustache(120,81,0.92);
  if(ac&&ac.id==='beard')s+=`<path d='M98 83 Q120 120 142 83 Q131 92 120 88 Q109 92 98 83 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M104 82 Q112 76 120 82 Q128 76 136 82 Q128 88 120 85 Q112 88 104 82 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
  s+=drawCapyAccFront(ac&&ac.id==='shades'?ac:null)+drawHat(ha,120,42,'C');
  s+=`</g>`;
 }

 /* --- MINIKOMPIS VID SIDAN AV AVATAREN --- */
 if(pet){
  s+=drawCompanion(pet,(P||H)?196:36,152,1,happy);
 }

 return s+'</svg>'}

function avStage(w=240,mood='',tap=0){const cls=mood==='ok'?'av-jump':mood==='bad'?'av-nod':avAnim?'av-'+avAnim:'';
 return`<div class='${cls}' style='position:relative;display:inline-block'><div class='av-box' ${tap?'onclick="petAv()"':''}>${avSvg(w,mood)}</div>${avAnim==='pet'?`<div class='hearts' key='${avHeart}'>💖 ✨ 💖</div>`:''}</div>`}
