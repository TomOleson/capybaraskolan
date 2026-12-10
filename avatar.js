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

const ITEMS=[
{id:'bow',slot:'hat',n:'Rosett',c:12,col:'#ef6f9a',hi:'#ff9ebb',sh:'#b83b66'},
{id:'mandarin',slot:'hat',n:'Mandarin',c:15,col:'#ff9f1c',hi:'#ffd166',sh:'#d96b00'},
{id:'straw',slot:'hat',n:'Solhatt',c:18,col:'#f2c94c',hi:'#fff099',sh:'#c99a1e'},
{id:'santa_hat',slot:'hat',n:'Tomteluva',c:20,col:'#dc2626',hi:'#f87171',sh:'#991b1b'},
{id:'beret',slot:'hat',n:'Basker',c:22,col:'#be123c',hi:'#fb7185',sh:'#881337'},
{id:'gingerbread_hat',slot:'hat',n:'Pepparkakshatt',c:25,col:'#b5651d',hi:'#d98a3c',sh:'#6e380a'},
{id:'wizard',slot:'hat',n:'Trollkarlshatt',c:25,col:'#6c4ab6',hi:'#9d7ce6',sh:'#3f2578'},
{id:'top',slot:'hat',n:'Hög hatt',c:30,col:'#2b2d42',hi:'#55597d',sh:'#141521'},
{id:'lucia',slot:'hat',n:'Luciakrona',c:32,col:'#2e9e5b',hi:'#82e0ad',sh:'#1b5e36'},
{id:'unicorn',slot:'hat',n:'Enhörningshorn',c:40,col:'#ffd166',hi:'#fff5cc',sh:'#d99b1e'},
{id:'crown',slot:'hat',n:'Guldkrona',c:55,col:'#f4b400',hi:'#ffe680',sh:'#b37b00'},
{id:'avocado',slot:'hat',n:'Avokado-plush',c:120,col:'#56a832',hi:'#d2ec9e',sh:'#3b7a20'},
{id:'witch_hat',slot:'hat',n:'Häxhatt',c:325,col:'#3b0764',hi:'#9333ea',sh:'#1e1b4b'},
{id:'riding_helmet',slot:'hat',n:'Ridhjälm',c:380,col:'#1e293b',hi:'#64748b',sh:'#090d16'},
{id:'cat_headphones',slot:'hat',n:'Kattöron-hörlurar',c:440,col:'#1f2937',hi:'#ff4d94',sh:'#0f172a'},
{id:'huntrix_hair',slot:'hat',n:'Lila Idol-fläta',c:550,col:'#7e22ce',hi:'#c084fc',sh:'#4c1d95'},

{id:'pskirt',slot:'skirt',n:'Lila kjol',c:15,col:'#a066d3',hi:'#c99bf2',sh:'#6d399c'},
{id:'gskirt',slot:'skirt',n:'Grön kjol',c:15,col:'#4caf7a',hi:'#82e0ad',sh:'#2b7a50'},
{id:'mariniere',slot:'skirt',n:'Randig fransk tröja',c:24,col:'#ffffff',hi:'#60a5fa',sh:'#1e3a8a'},
{id:'santa_suit',slot:'skirt',n:'Tomtedräkt',c:26,col:'#dc2626',hi:'#f87171',sh:'#991b1b'},
{id:'lucia_gown',slot:'skirt',n:'Luciadräkt',c:28,col:'#ffffff',hi:'#f1f5f9',sh:'#dc2626'},
{id:'cape',slot:'skirt',n:'Superhjältemantel',c:28,col:'#e63946',hi:'#ff7580',sh:'#9e1924'},
{id:'sskirt',slot:'skirt',n:'Stjärnkjol',c:35,col:'#2b3a8c',hi:'#5568cf',sh:'#182154'},
{id:'rbow',slot:'skirt',n:'Regnbågsklänning',c:45,col:'#ff7b54',hi:'#ffd166',sh:'#a066d3'},
{id:'royal',slot:'skirt',n:'Kunglig mantel',c:60,col:'#9b1d48',hi:'#d64575',sh:'#5e0d29'},
{id:'witch_outfit',slot:'skirt',n:'Häxklänning',c:480,col:'#4c1d95',hi:'#f97316',sh:'#1e1b4b'},
{id:'princess_gown',slot:'skirt',n:'Prinsessklänning',c:1150,col:'#f472b6',hi:'#fbcfe8',sh:'#be185d'},
{id:'huntrix_outfit',slot:'skirt',n:'HUNTR/X Scen-outfit',c:1250,col:'#18181b',hi:'#a855f7',sh:'#09090b'},

{id:'pshoe',slot:'shoes',n:'Rosa skor',c:12,col:'#ff7eb3',hi:'#ffb8d6',sh:'#c7467b'},
{id:'bshoe',slot:'shoes',n:'Blå skor',c:12,col:'#4a90e2',hi:'#8cc2ff',sh:'#275c9c'},
{id:'flipflop',slot:'shoes',n:'Flip-flops',c:16,col:'#2ec4b6',hi:'#ff6b6b',sh:'#0f766e'},
{id:'patent',slot:'shoes',n:'Svarta lackskor',c:18,col:'#18181b',hi:'#ffffff',sh:'#09090b'},
{id:'boot',slot:'shoes',n:'Gummistövlar',c:20,col:'#e5645a',hi:'#ff9b94',sh:'#a6352d'},
{id:'ballet',slot:'shoes',n:'Dansskor',c:24,col:'#f9a8d4',hi:'#fbcfe8',sh:'#db2777'},
{id:'glitter',slot:'shoes',n:'Glitterskor',c:30,col:'#e056fd',hi:'#f8a5ff',sh:'#9c27b0'},
{id:'skate',slot:'shoes',n:'Rullskridskor',c:42,col:'#38ada9',hi:'#82e8e4',sh:'#1e6e6b'},
{id:'riding_boots',slot:'shoes',n:'Ridstövlar',c:500,col:'#1c1917',hi:'#b45309',sh:'#09090b'},

{id:'scarf',slot:'acc',n:'Randig halsduk',c:14,col:'#ef6f9a',hi:'#ffa3c2',sh:'#b53b64'},
{id:'mustache',slot:'acc',n:'Fransk mustasch',c:16,col:'#3b2314',hi:'#7c4d2b',sh:'#1f1209'},
{id:'beard',slot:'acc',n:'Tomteskägg',c:18,col:'#ffffff',hi:'#f8fafc',sh:'#cbd5e1'},
{id:'shades',slot:'acc',n:'Stjärnglasögon',c:22,col:'#ff5e9c',hi:'#ff9ec4',sh:'#bd2b64'},
{id:'neck',slot:'acc',n:'Pärlhalsband',c:28,col:'#fff5e4',hi:'#ffffff',sh:'#d6bfa3'},
{id:'wing',slot:'acc',n:'Älvavingar',c:50,col:'#a8edea',hi:'#e8ffff',sh:'#5cc8b9'},

{id:'hamsters',slot:'pet',n:'Två hamstrar',c:750,col:'#f4a261',hi:'#fff8eb',sh:'#b5651d'},
{id:'labubu',slot:'pet',n:'Labubu-figur',c:1300,col:'#f9a8d4',hi:'#fce7f3',sh:'#9d174d'},
{id:'pony',slot:'pet',n:'Vit enhörning',c:1400,col:'#ffffff',hi:'#f472b6',sh:'#cbd5e1'},
{id:'spirit_tiger',slot:'pet',n:'Blå Andetiger',c:1900,col:'#0ea5e9',hi:'#7dd3fc',sh:'#0369a1'},
{id:'gold_capy',slot:'pet',n:'Guld-Capybara',c:2500,col:'#f59e0b',hi:'#fde68a',sh:'#b45309'},

{id:'gingerbread',slot:'hand',n:'Pepparkaka',c:15,col:'#b5651d',hi:'#d98a3c',sh:'#6e380a'},
{id:'apple',slot:'hand',n:'Rött äpple',c:15,col:'#ef4444',hi:'#fca5a5',sh:'#991b1b'},
{id:'candle',slot:'hand',n:'Lucialjus',c:18,col:'#ffffff',hi:'#ffd166',sh:'#b45309'},
{id:'pencil',slot:'hand',n:'Blyertspenna',c:18,col:'#facc15',hi:'#fef08a',sh:'#ca8a04'},
{id:'baguette',slot:'hand',n:'Baguette',c:20,col:'#e09f3e',hi:'#f7d08a',sh:'#9e5a14'},
{id:'candycane',slot:'hand',n:'Polkagris',c:22,col:'#ef4444',hi:'#ffffff',sh:'#991b1b'},
{id:'brush',slot:'hand',n:'Målarpensel',c:22,col:'#2ec4b6',hi:'#a8f5ee',sh:'#1b5e36'},
{id:'book',slot:'hand',n:'Stjärnbok',c:26,col:'#2f8f83',hi:'#82e0ad',sh:'#1b5e36'},
{id:'gift_sack',slot:'hand',n:'Tomtesäck',c:30,col:'#dc2626',hi:'#ffd166',sh:'#7f1d1d'},
{id:'magnifier',slot:'hand',n:'Förstoringsglas',c:32,col:'#d97706',hi:'#e0f2fe',sh:'#78350f'},
{id:'wand',slot:'hand',n:'Trollspö',c:38,col:'#ffd166',hi:'#fff2b2',sh:'#c98a00'},
{id:'boba',slot:'hand',n:'Bubbelte',c:130,col:'#e0a96d',hi:'#f7d9b4',sh:'#78350f'},
{id:'pumpkin_lantern',slot:'hand',n:'Pumpalykta',c:150,col:'#f97316',hi:'#fef08a',sh:'#9a3412'},
{id:'riding_crop',slot:'hand',n:'Ridspö & rosett',c:170,col:'#78350f',hi:'#ef6f9a',sh:'#451a03'},
{id:'star_wand',slot:'hand',n:'Stjärntrollspö',c:200,col:'#ff85ad',hi:'#ffd166',sh:'#be185d'},
{id:'demon_sword',slot:'hand',n:'Demonjägar-svärd',c:1000,col:'#22d3ee',hi:'#c084fc',sh:'#0e7490'}];

const PET_IDS=['hamsters','labubu','pony','spirit_tiger','gold_capy'];
function migratePetSlot(){
 if(typeof S!=='undefined'&&S.worn&&S.worn.acc&&PET_IDS.includes(S.worn.acc)){
  if(!S.worn.pet)S.worn.pet=S.worn.acc;
  S.worn.acc=null;
  if(typeof save==='function')save();
 }
}
migratePetSlot();

let UID=0,avAnim='',avHeart=0;
function petAv(){avAnim='pet';avHeart++;render();setTimeout(()=>{if(avAnim==='pet'){avAnim='';render()}},700)}
function setAvAnim(a,ms=900){avAnim=a;setTimeout(()=>{if(avAnim===a){avAnim='';render()}},ms)}

/* --- AVOKADO-PLUSH HUVA (SKRÄDDARSYDD PER AVATAR) --- */
function drawAvocadoHoodBack(mode){
 const [hx,hy,sx,sy]=mode==='H'?[132,38,0.94,0.88]:mode==='P'?[106,42,1.06,1.0]:[120,42,1.04,1.0];
 return`<g transform='translate(${hx},${hy}) scale(${sx},${sy})'>
  <path d='M0 -30 C-22 -30 -34 -14 -38 4 C-48 14 -52 34 -44 50 C-34 64 -16 68 0 68 C16 68 34 64 44 50 C52 34 48 14 38 4 C34 -14 22 -30 0 -30 Z' fill='#56a832' stroke='#3b7a20' stroke-width='1.8'/>
  <path d='M0 -25 C-19 -25 -30 -11 -33 5 C-42 14 -46 32 -39 46 C-30 58 -15 62 0 62 C15 62 30 58 39 46 C46 32 42 14 33 5 C30 -11 19 -25 0 -25 Z' fill='#d2ec9e'/>
  <path d='M-1 -30 Q-6 -41 -16 -38 Q-12 -28 -1 -30 Z' fill='#56a832' stroke='#3b7a20' stroke-width='1.5' stroke-linejoin='round'/>
  <path d='M1 -30 Q8 -43 17 -37 Q11 -27 1 -30 Z' fill='#3b8228' stroke='#2b611c' stroke-width='1.5' stroke-linejoin='round'/>
  <circle cx='-7' cy='-14' r='1.7' fill='#1e293b'/><circle cx='7' cy='-14' r='1.7' fill='#1e293b'/>
  <path d='M-2.5 -12 Q0 -9 2.5 -12' stroke='#1e293b' stroke-width='1.4' fill='none' stroke-linecap='round'/>
  <ellipse cx='-12' cy='-11.5' rx='3' ry='1.7' fill='#f7968b' opacity='.85'/>
  <ellipse cx='12' cy='-11.5' rx='3' ry='1.7' fill='#f7968b' opacity='.85'/>
 </g>`;
}
function drawAvocadoHoodFront(mode){
 const [hx,hy,sx,sy]=mode==='H'?[132,38,0.94,0.88]:mode==='P'?[106,42,1.06,1.0]:[120,42,1.04,1.0];
 return`<g transform='translate(${hx},${hy}) scale(${sx},${sy})'>
  <path d='M-39 44 Q0 66 39 44 Q33 62 0 64 Q-33 62 -39 44 Z' fill='#d2ec9e'/>
  <path d='M-42 46 Q0 70 42 46' stroke='#56a832' stroke-width='4.5' fill='none' stroke-linecap='round'/>
  <path d='M-43 48 Q0 72 43 48' stroke='#3b7a20' stroke-width='1.5' fill='none' stroke-linecap='round'/>
 </g>`;
}

/* --- HATTAR & HÅR --- */
function drawHat(h,hx,hy,mode,th=0){
 if(!h)return'';
 const c=h.col,hi=h.hi,sh=h.sh,H=mode==='H',P=mode==='P';
 const tilt=th?0:H?6:P?-4:0;
 const rot=tilt?`transform='rotate(${tilt} ${hx} ${hy})'`:'';

 if(h.id==='avocado'){
  if(!th)return'';
  return`<g transform='translate(32,21) scale(.56)'>
   <path d='M0 -30 C-22 -30 -34 -14 -38 4 C-48 14 -52 34 -44 50 C-34 64 -16 68 0 68 C16 68 34 64 44 50 C52 34 48 14 38 4 C34 -14 22 -30 0 -30 Z' fill='#56a832' stroke='#3b7a20' stroke-width='2.4'/>
   <path d='M0 -24 C-18 -24 -29 -10 -32 5 C-41 14 -44 31 -37 45 C-28 57 -14 60 0 60 C14 60 28 57 37 45 C44 31 41 14 32 5 C29 -10 18 -24 0 -24 Z' fill='#d2ec9e'/>
   <circle cx='0' cy='28' r='22' fill='#ab7138' opacity='.32'/>
   <path d='M-1 -30 Q-7 -43 -18 -39 Q-13 -28 -1 -30 Z' fill='#56a832' stroke='#3b7a20' stroke-width='2'/>
   <path d='M1 -30 Q9 -45 19 -38 Q12 -27 1 -30 Z' fill='#3b8228' stroke='#2b611c' stroke-width='2'/>
   <circle cx='-7' cy='-13' r='2.1' fill='#1e293b'/><circle cx='7' cy='-13' r='2.1' fill='#1e293b'/>
   <path d='M-3 -10.5 Q0 -7 3 -10.5' stroke='#1e293b' stroke-width='1.8' fill='none' stroke-linecap='round'/>
   <ellipse cx='-13' cy='-10' rx='3.6' ry='2' fill='#f7968b'/>
   <ellipse cx='13' cy='-10' rx='3.6' ry='2' fill='#f7968b'/>
  </g>`;
 }

 if(h.id==='witch_hat'){
  const rw=th?29:H?26:P?29:34,tipX=H?hx-8:hx+6;
  return`<g ${rot}>
   <ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='6.5' fill='${c}' stroke='${sh}' stroke-width='1.5'/>
   <path d='M${hx-17} ${hy} Q${hx-10} ${hy-16} ${tipX} ${hy-32} Q${tipX+(H?-7:8)} ${hy-21} ${hx+17} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.5' stroke-linejoin='round'/>
   <path d='M${hx-15} ${hy-3.5} Q${hx} ${hy} ${hx+15} ${hy-3.5}' stroke='${hi}' stroke-width='4' fill='none'/>
   <rect x='${hx-4}' y='${hy-6.5}' width='8' height='6.5' rx='1.5' fill='none' stroke='#ffd166' stroke-width='2'/>
   <polygon points='${hx-3},${hy-17} ${hx-1},${hy-13} ${hx+3},${hy-13} ${hx},${hy-10} ${hx+1},${hy-6} ${hx-3},${hy-9} ${hx-7},${hy-6} ${hx-6},${hy-10} ${hx-9},${hy-13} ${hx-5},${hy-13}' fill='#ffd166'/>
   <circle cx='${hx+6}' cy='${hy-20}' r='1.8' fill='#fde047'/>
  </g>`;
 }

 if(h.id==='riding_helmet'){
  const bw=th?22:H?19:P?21:25,dir=H?1:-1;
  return`<g ${rot}>
   <path d='M${hx-bw} ${hy-1} Q${hx-bw} ${hy-24} ${hx} ${hy-24} Q${hx+bw} ${hy-24} ${hx+bw} ${hy-1} Z' fill='${c}' stroke='${sh}' stroke-width='1.5'/>
   <path d='M${hx-bw+6} ${hy-14} Q${hx} ${hy-21} ${hx+bw-6} ${hy-14}' stroke='${hi}' stroke-width='2.6' fill='none' opacity='.55' stroke-linecap='round'/>
   <path d='M${hx-bw} ${hy-2} H${hx+bw}' stroke='#ffd166' stroke-width='2.4'/>
   <path d='M${hx+dir*(bw-4)} ${hy-2} Q${hx+dir*(bw+12)} ${hy} ${hx+dir*(bw+10)} ${hy+4} Q${hx+dir*(bw-2)} ${hy+2} ${hx+dir*(bw-6)} ${hy}' fill='${c}' stroke='${sh}' stroke-width='1.3'/>
   <g transform='translate(${hx-dir*(bw-3)},${hy-3})'>
    <polygon points='0,0 -7,-4 -7,4' fill='#ef6f9a'/><polygon points='0,0 7,-4 7,4' fill='#ef6f9a'/><circle cx='0' cy='0' r='2.3' fill='#ffd166'/>
   </g>
  </g>`;
 }

 if(h.id==='cat_headphones'){
  if(th){
   return`<g>
    <path d='M11 36 Q11 11 32 11 Q53 11 53 36' fill='none' stroke='${c}' stroke-width='5' stroke-linecap='round'/>
    <path d='M16 19 Q32 12 48 19' fill='none' stroke='${hi}' stroke-width='2' stroke-linecap='round'/>
    <polygon points='13,20 9,5 24,14' fill='${c}' stroke='${sh}' stroke-width='1.4' stroke-linejoin='round'/>
    <polygon points='15,18 12,9 21,14' fill='${hi}'/>
    <polygon points='51,20 55,5 40,14' fill='${c}' stroke='${sh}' stroke-width='1.4' stroke-linejoin='round'/>
    <polygon points='49,18 52,9 43,14' fill='${hi}'/>
    <rect x='6' y='28' width='9' height='15' rx='4.5' fill='${c}' stroke='${hi}' stroke-width='1.6'/>
    <rect x='49' y='28' width='9' height='15' rx='4.5' fill='${c}' stroke='${hi}' stroke-width='1.6'/>
   </g>`;
  }
  const bw=H?27:P?35:38;
  const topY=hy-(H?8:P?8:9);
  const cupY=hy+(H?13:P?16:15);
  const cupH=H?15:P?16:17;
  return`<g ${rot}>
   <path d='M${hx-bw} ${cupY+4} Q${hx-bw} ${topY} ${hx} ${topY} Q${hx+bw} ${topY} ${hx+bw} ${cupY+4}' fill='none' stroke='${c}' stroke-width='5.2' stroke-linecap='round'/>
   <path d='M${hx-bw+6} ${topY+7} Q${hx} ${topY+1} ${hx+bw-6} ${topY+7}' fill='none' stroke='${hi}' stroke-width='2.1' stroke-linecap='round'/>
   <polygon points='${hx-bw+3},${topY+11} ${hx-bw+2},${topY-9} ${hx-bw+17},${topY+3}' fill='${c}' stroke='${sh}' stroke-width='1.4' stroke-linejoin='round'/>
   <polygon points='${hx-bw+5},${topY+9} ${hx-bw+4},${topY-4} ${hx-bw+14},${topY+4}' fill='${hi}'/>
   <polygon points='${hx+bw-3},${topY+11} ${hx+bw-2},${topY-9} ${hx+bw-17},${topY+3}' fill='${c}' stroke='${sh}' stroke-width='1.4' stroke-linejoin='round'/>
   <polygon points='${hx+bw-5},${topY+9} ${hx+bw-4},${topY-4} ${hx+bw-14},${topY+4}' fill='${hi}'/>
   <rect x='${hx-bw-4}' y='${cupY}' width='8.5' height='${cupH}' rx='4.2' fill='${c}' stroke='${hi}' stroke-width='1.6'/>
   <line x1='${hx-bw-1}' y1='${cupY+4}' x2='${hx-bw-1}' y2='${cupY+cupH-4}' stroke='${hi}' stroke-width='1.6' stroke-linecap='round'/>
   <rect x='${hx+bw-4.5}' y='${cupY}' width='8.5' height='${cupH}' rx='4.2' fill='${c}' stroke='${hi}' stroke-width='1.6'/>
   <line x1='${hx+bw+1}' y1='${cupY+4}' x2='${hx+bw+1}' y2='${cupY+cupH-4}' stroke='${hi}' stroke-width='1.6' stroke-linecap='round'/>
  </g>`;
 }

 if(h.id==='huntrix_hair'){
  if(th){
   return`<g transform='translate(32,22)'>
    <path d='M-14 -4 Q0 -18 14 -4 Q10 4 0 2 Q-10 4 -14 -4 Z' fill='${c}' stroke='${sh}' stroke-width='1.4'/>
    <ellipse cx='0' cy='3' rx='7' ry='5.5' fill='${c}' stroke='${sh}' stroke-width='1.3'/>
    <ellipse cx='0' cy='10' rx='6.5' ry='5.5' fill='${hi}' stroke='${sh}' stroke-width='1.3'/>
    <ellipse cx='0' cy='17' rx='5.5' ry='5' fill='${c}' stroke='${sh}' stroke-width='1.3'/>
    <polygon points='0,21 -4,26 4,26' fill='#ffd166'/>
    <circle cx='-5' cy='4' r='2' fill='#22d3ee'/><circle cx='5' cy='11' r='2' fill='#ffd166'/>
   </g>`;
  }
  const bx=H?hx-18:P?hx+22:hx+28;
  return`<g ${rot}>
   <path d='M${hx-22} ${hy+4} Q${hx-18} ${hy-17} ${hx} ${hy-15} Q${hx+18} ${hy-17} ${hx+22} ${hy+4} Q${hx+8} ${hy-4} ${hx} ${hy-2} Q${hx-8} ${hy-4} ${hx-22} ${hy+4} Z' fill='${c}' stroke='${sh}' stroke-width='1.5'/>
   <path d='M${hx-10} ${hy-12} Q${hx} ${hy-6} ${hx+10} ${hy-12}' stroke='${hi}' stroke-width='2.4' fill='none' stroke-linecap='round'/>
   <circle cx='${bx}' cy='${hy-3}' r='5.5' fill='#ffd166' stroke='#b45309' stroke-width='1.2'/>
   <ellipse cx='${bx}' cy='${hy+7}' rx='7.5' ry='6.5' fill='${c}' stroke='${sh}' stroke-width='1.4'/>
   <ellipse cx='${bx+1}' cy='${hy+16}' rx='7' ry='6.5' fill='${hi}' stroke='${sh}' stroke-width='1.4'/>
   <ellipse cx='${bx}' cy='${hy+25}' rx='6.5' ry='6' fill='${c}' stroke='${sh}' stroke-width='1.4'/>
   <ellipse cx='${bx+1}' cy='${hy+33}' rx='5.5' ry='5.5' fill='${hi}' stroke='${sh}' stroke-width='1.4'/>
   <path d='M${bx-4} ${hy+38} L${bx} ${hy+47} L${bx+4} ${hy+38} Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/>
   <circle cx='${bx-3}' cy='${hy+12}' r='2' fill='#22d3ee'/><circle cx='${bx+3}' cy='${hy+21}' r='2' fill='#ffd166'/><circle cx='${bx-2}' cy='${hy+30}' r='2' fill='#22d3ee'/>
  </g>`;
 }

 if(h.id==='santa_hat'){
  const bw=th?22:H?18.5:P?21:25;
  if(H){
   return`<g ${rot}>
    <path d='M${hx-10} ${hy-14} Q${hx-24} ${hy-17} ${hx-26} ${hy-4} Q${hx-16} ${hy-3} ${hx-7} ${hy-9} Z' fill='${c}' stroke='${sh}' stroke-width='1.4' stroke-linejoin='round'/>
    <path d='M${hx-bw+1.5} ${hy-2} Q${hx} ${hy-26} ${hx+bw-1.5} ${hy-2} Z' fill='${c}' stroke='${sh}' stroke-width='1.5' stroke-linejoin='round'/>
    <path d='M${hx-bw+6} ${hy-6} Q${hx} ${hy-21} ${hx+bw-7} ${hy-7}' stroke='${hi}' stroke-width='2.6' fill='none' opacity='.5' stroke-linecap='round'/>
    <rect x='${hx-bw}' y='${hy-5.5}' width='${bw*2}' height='7.8' rx='3.9' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/>
    <circle cx='${hx-26}' cy='${hy-4}' r='5.4' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/>
   </g>`;
  }
  return`<g ${rot}>
   <path d='M${hx+10} ${hy-15} Q${hx+26} ${hy-18} ${hx+28} ${hy-5} Q${hx+17} ${hy-3} ${hx+8} ${hy-10} Z' fill='${c}' stroke='${sh}' stroke-width='1.4' stroke-linejoin='round'/>
   <path d='M${hx-bw+2} ${hy-2} Q${hx} ${hy-28} ${hx+bw-2} ${hy-2} Z' fill='${c}' stroke='${sh}' stroke-width='1.5' stroke-linejoin='round'/>
   <path d='M${hx-bw+7} ${hy-6} Q${hx} ${hy-22} ${hx+bw-8} ${hy-7}' stroke='${hi}' stroke-width='2.8' fill='none' opacity='.5' stroke-linecap='round'/>
   <rect x='${hx-bw}' y='${hy-6}' width='${bw*2}' height='8.2' rx='4.1' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/>
   <circle cx='${hx+28}' cy='${hy-5}' r='5.8' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/>
  </g>`;
 }

 if(h.id==='bow'){
  const [bx,by,ang]=th?[32,30,0]:H?[111,45,-20]:P?[123,46,16]:[138,44,14];
  return`<g transform='translate(${bx},${by}) rotate(${ang})'><path d='M0 0 L-13-7.5 Q-17 0 -13 7.5 Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/><path d='M0 0 L13-7.5 Q17 0 13 7.5 Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/><path d='M-4 -2 L-10 -3.5 M-4 2 L-10 3.5 M4 -2 L10 -3.5 M4 2 L10 3.5' stroke='${sh}' stroke-width='1.2' opacity='.65'/><rect x='-4' y='-4.5' width='8' height='9' rx='3.5' fill='${hi}' stroke='${sh}' stroke-width='1.2'/></g>`;
 }

 if(h.id==='gingerbread_hat'){
  const bw=th?20:H?18:P?20:23;
  return`<g ${rot}>
   <path d='M${hx-bw+2} ${hy} Q${hx-bw} ${hy-23} ${hx} ${hy-24} Q${hx+bw} ${hy-23} ${hx+bw-2} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.5'/>
   <path d='M${hx-bw+2} ${hy-2} Q${hx-bw*.5} ${hy-5.5} ${hx} ${hy-2} Q${hx+bw*.5} ${hy-5.5} ${hx+bw-2} ${hy-2}' stroke='#fff' stroke-width='3.4' fill='none' stroke-linecap='round'/>
   <circle cx='${hx-5.5}' cy='${hy-13.5}' r='1.9' fill='#fff'/>
   <circle cx='${hx+5.5}' cy='${hy-13.5}' r='1.9' fill='#fff'/>
   <path d='M${hx-4.5} ${hy-9} Q${hx} ${hy-5.5} ${hx+4.5} ${hy-9}' stroke='#fff' stroke-width='1.7' fill='none' stroke-linecap='round'/>
   <polygon points='${hx},${hy-1.5} ${hx-5.5},${hy-4.2} ${hx-5.5},${hy+1.5}' fill='#ef4444'/>
   <polygon points='${hx},${hy-1.5} ${hx+5.5},${hy-4.2} ${hx+5.5},${hy+1.5}' fill='#ef4444'/>
   <circle cx='${hx}' cy='${hy-1.5}' r='1.6' fill='#ffd166'/>
  </g>`;
 }

 if(h.id==='beret'){
  const rw=th?23:H?20:P?22:26,dx=th?4:H?-3:3,ang=H?-8:P?5:7;
  return`<g transform='rotate(${ang} ${hx} ${hy-4})'><ellipse cx='${hx}' cy='${hy-1.5}' rx='${rw-5}' ry='3.6' fill='${sh}'/><ellipse cx='${hx+dx}' cy='${hy-7.5}' rx='${rw}' ry='10' fill='${c}' stroke='${sh}' stroke-width='1.5'/><path d='M${hx+dx-rw+6} ${hy-10} Q${hx+dx} ${hy-16} ${hx+dx+rw-8} ${hy-10}' stroke='${hi}' stroke-width='2.6' fill='none' opacity='.55' stroke-linecap='round'/><path d='M${hx+dx} ${hy-17.5} Q${hx+dx+2} ${hy-22} ${hx+dx+5} ${hy-21}' stroke='${sh}' stroke-width='2.3' fill='none' stroke-linecap='round'/></g>`;
 }

 if(h.id==='lucia'){
  const rw=th?22:H?18.5:P?21:25,xs=th?[-14,-5,5,14]:H?[-12,-4,4,12]:P?[-13,-4,4,13]:[-17,-6,6,17];
  let s=`<g ${rot}><ellipse cx='${hx}' cy='${hy-1}' rx='${rw}' ry='5' fill='${c}' stroke='${sh}' stroke-width='1.5'/><ellipse cx='${hx}' cy='${hy-2}' rx='${rw-4}' ry='2.6' fill='${hi}' opacity='.45'/>`;
  xs.forEach(dx=>{const cx=hx+dx;s+=`<circle cx='${cx-3}' cy='${hy+1}' r='1.9' fill='#e63946'/><rect x='${cx-2}' y='${hy-15}' width='4' height='13' rx='1.5' fill='#fff' stroke='#cbd5e1' stroke-width='.9'/><ellipse class='dot-flame' cx='${cx}' cy='${hy-19}' rx='2.2' ry='3.8' fill='#ff9f1c'/><ellipse cx='${cx}' cy='${hy-18.5}' rx='1' ry='2' fill='#fff3b0'/>`});
  return s+'</g>';
 }

 if(h.id==='mandarin'){
  const sc=H?0.86:P?0.95:1;
  return`<g transform='translate(${hx},${hy}) scale(${sc})'><ellipse cx='0' cy='0' rx='8.5' ry='2.3' fill='rgba(0,0,0,.22)'/><circle cx='0' cy='-8.5' r='9.5' fill='${c}' stroke='${sh}' stroke-width='1.2'/><circle cx='-2.8' cy='-11.5' r='3.8' fill='${hi}' opacity='.75'/><circle cx='2.8' cy='-5.8' r='.8' fill='${sh}'/><circle cx='-3.8' cy='-4.8' r='.8' fill='${sh}'/><path d='M0 -17.5 Q2 -22.5 5 -21.5' stroke='#4a7c2c' stroke-width='2' fill='none' stroke-linecap='round'/><ellipse cx='5.8' cy='-18.5' rx='6' ry='2.7' transform='rotate(-22 5.8 -18.5)' fill='#2ec4b6' stroke='#1b8a7e' stroke-width='1'/></g>`;
 }

 if(h.id==='straw'){
  const rw=th?28:H?26:P?29:34,cw=H?14:16;
  return`<g ${rot}><ellipse cx='${hx}' cy='${hy+2}' rx='${rw}' ry='5.5' fill='rgba(0,0,0,.18)'/><ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='6.5' fill='${c}' stroke='${sh}' stroke-width='1.3'/><path d='M${hx-cw} ${hy} Q${hx} ${hy-24} ${hx+cw} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.3'/><path d='M${hx-cw+4} ${hy-4} Q${hx} ${hy-18} ${hx+cw-4} ${hy-4}' fill='none' stroke='${hi}' stroke-width='2.6' opacity='.7'/><path d='M${hx-cw+1} ${hy-4.2} Q${hx} ${hy-1.5} ${hx+cw-1} ${hy-4.2}' stroke='#ef6f9a' stroke-width='4' fill='none'/><circle cx='${hx+cw-5}' cy='${hy-3.3}' r='3.1' fill='#ff9ebb'/></g>`;
 }

 if(h.id==='wizard'){
  const rw=th?28:H?25:P?28:33,tipX=H?hx-6:hx+4;
  return`<g ${rot}><ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='6' fill='${c}' stroke='${sh}' stroke-width='1.4'/><path d='M${hx-16} ${hy} L${tipX} ${hy-29} Q${tipX+(H?-5:6)} ${hy-21} ${hx+16} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.4'/><path d='M${hx-8} ${hy-2} L${tipX} ${hy-21}' stroke='${hi}' stroke-width='2.6' opacity='.5' stroke-linecap='round'/><path d='M${hx-14} ${hy-3} Q${hx} ${hy} ${hx+14} ${hy-3}' stroke='#ffd166' stroke-width='3' fill='none'/><polygon points='${hx-2},${hy-14} ${hx},${hy-10} ${hx+4},${hy-10} ${hx+1},${hy-7} ${hx+2},${hy-3} ${hx-2},${hy-6} ${hx-6},${hy-3} ${hx-5},${hy-7} ${hx-8},${hy-10} ${hx-4},${hy-10}' fill='#ffd166'/><circle cx='${hx+5}' cy='${hy-16}' r='1.7' fill='#ffd166'/></g>`;
 }

 if(h.id==='unicorn'){
  const [ux,uy,ang]=th?[32,38,0]:H?[133,39,18]:P?[105,43,-7]:[120,42,0];
  return`<g transform='translate(${ux},${uy}) rotate(${ang})'><polygon points='-6.5,0 6.5,0 0,-27' fill='${c}' stroke='${sh}' stroke-width='1.4'/><polygon points='-3.5,-2 0,-2 0,-23' fill='${hi}' opacity='.75'/><path d='M-4.5 -8 L4.5 -11 M-3.5 -14.5 L3.5 -17.5 M-2 -20.5 L2 -22.5' stroke='#ef6f9a' stroke-width='2' stroke-linecap='round'/><circle cx='-10' cy='0' r='4.2' fill='#ef6f9a' stroke='#b83b66' stroke-width='1'/><circle cx='0' cy='1' r='4.4' fill='#ffd166' stroke='#c98a00' stroke-width='1'/><circle cx='10' cy='0' r='4.2' fill='#a066d3' stroke='#6d399c' stroke-width='1'/><circle cx='0' cy='1' r='1.7' fill='#fff'/></g>`;
 }

 if(h.id==='crown'){
  const sc=th?1:H?0.82:P?0.9:1;
  return`<g transform='translate(${hx},${hy}) rotate(${tilt}) scale(${sc})'><polygon points='-18,0 -14,-14 -7,-7 0,-18 7,-7 14,-14 18,0' fill='${sh}'/><polygon points='-20,0 -21,-16 -10,-6.5 0,-21 10,-6.5 21,-16 20,0' fill='${c}' stroke='${sh}' stroke-width='1.5' stroke-linejoin='round'/><polygon points='-17,-2 -18,-13 -10,-5 0,-17 0,-2' fill='${hi}' opacity='.55'/><circle cx='-21' cy='-17' r='2.2' fill='${hi}'/><circle cx='0' cy='-22' r='2.6' fill='${hi}'/><circle cx='21' cy='-17' r='2.2' fill='${hi}'/><circle cx='-10' cy='-4.5' r='2.5' fill='#e63946' stroke='#fff' stroke-width='.8'/><circle cx='0' cy='-6' r='3' fill='#4a90e2' stroke='#fff' stroke-width='.8'/><circle cx='10' cy='-4.5' r='2.5' fill='#2e9e5b' stroke='#fff' stroke-width='.8'/></g>`;
 }

 const sc=th?1:H?0.84:P?0.92:1;
 return`<g transform='translate(${hx},${hy}) rotate(${tilt}) scale(${sc})'><rect x='-13' y='-25' width='26' height='25' rx='3' fill='${c}' stroke='${sh}' stroke-width='1.4'/><rect x='-9' y='-23' width='6' height='21' rx='2' fill='${hi}' opacity='.45'/><ellipse cx='0' cy='-25' rx='13' ry='3.1' fill='${hi}' stroke='${sh}' stroke-width='1.2'/><ellipse cx='0' cy='-1' rx='21' ry='4.8' fill='${c}' stroke='${sh}' stroke-width='1.4'/><rect x='-13' y='-6' width='26' height='4' fill='#ffd166'/></g>`;
}

/* --- SIDOSTÄLLDA SKOR --- */
function drawShoeSide(sh,x,y,ang=0,dir=1,sc=1){if(!sh)return'';const c=sh.col,hi=sh.hi,shc=sh.sh;
 let s=`<g transform='translate(${x},${y}) scale(${dir*sc},${sc}) rotate(${ang})'>`;
 if(sh.id==='riding_boots'){
  s+=`<path d='M-7 -18 H5 V-3 Q14 -2 15 3.5 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<rect x='-7.5' y='-18' width='13' height='4.5' rx='1.5' fill='${hi}'/>`;
  s+=`<path d='M-3 -12 V-2' stroke='#57534e' stroke-width='2' stroke-linecap='round'/>`;
  s+=`<path d='M-8.5 3.5 H15.5 V6 H-2 V7.5 H-8.5 Z' fill='#292524'/>`;
 }else if(sh.id==='boot'){
  s+=`<path d='M-7 -15 H5 V-3 Q13 -2 14 4 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<rect x='-8.5' y='-17' width='15' height='4' rx='2' fill='${hi}' stroke='${shc}' stroke-width='1'/>`;
  s+=`<rect x='-3.5' y='-11' width='3' height='8' rx='1.2' fill='#fff' opacity='.55'/>`;
  s+=`<rect x='-8.5' y='3.5' width='23' height='3.5' rx='1.6' fill='#ffd166' stroke='${shc}' stroke-width='1'/>`;
 }else if(sh.id==='skate'){
  s+=`<path d='M-7 -13 H4 V-2 Q12 -1 13 3.5 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<path d='M-3.5 -8 H2.5 M-3.5 -4 H3.5' stroke='#fff' stroke-width='1.6' stroke-linecap='round'/>`;
  s+=`<rect x='-9' y='3.5' width='22' height='2.8' rx='1.1' fill='#cbd5e1' stroke='#475569' stroke-width='.8'/>`;
  s+=`<circle cx='-4' cy='8.5' r='3.4' fill='#ef6f9a' stroke='#222' stroke-width='1.1'/><circle cx='-4' cy='8.5' r='1.2' fill='#fff'/>`;
  s+=`<circle cx='8.5' cy='8.5' r='3.4' fill='#ef6f9a' stroke='#222' stroke-width='1.1'/><circle cx='8.5' cy='8.5' r='1.2' fill='#fff'/>`;
  s+=`<rect x='12' y='5.5' width='3.5' height='3.5' rx='1' fill='#ffd166' stroke='#222' stroke-width='.9'/>`;
 }else if(sh.id==='glitter'){
  s+=`<path d='M-8 -6 H4 Q14 -5 15 3 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<path d='M-3.5 -6 Q1.5 -1 6 -5' stroke='${hi}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;
  s+=`<rect x='-8' y='3' width='23.5' height='2.8' rx='1.3' fill='${hi}' stroke='${shc}' stroke-width='1'/>`;
  s+=`<path d='M6 -1 L7 -3 L8 -1 L10 0 L8 1 L7 3 L6 1 L4 0 Z' fill='#fff'/>`;
 }else if(sh.id==='patent'){
  s+=`<path d='M-8 -6 H4 Q14 -5 15 3 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<path d='M-3 -3.5 Q5 -3.5 11 0.5' stroke='${hi}' stroke-width='2.1' fill='none' stroke-linecap='round' opacity='.85'/>`;
  s+=`<rect x='-8.5' y='2.8' width='24' height='3' rx='1.4' fill='#3f3f46' stroke='${shc}' stroke-width='1'/>`;
 }else if(sh.id==='ballet'){
  s+=`<path d='M-8 -4 Q-2 -2 4 -4 Q14 -3 15 3.5 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<path d='M-4 -4 L3 -10 M3 -4 L-4 -10' stroke='${shc}' stroke-width='1.5' stroke-linecap='round'/>`;
  s+=`<circle cx='8' cy='-2.5' r='1.7' fill='${shc}'/>`;
  s+=`<rect x='-8' y='3.2' width='23' height='2.2' rx='1.1' fill='${hi}'/>`;
 }else if(sh.id==='flipflop'){
  s+=`<path d='M-6 -4 H5 Q13 -3 14 2.5 H-6 Z' fill='#f3c69f'/>`;
  s+=`<rect x='-8.5' y='2.5' width='24.5' height='3.5' rx='1.7' fill='${c}' stroke='${shc}' stroke-width='1.1'/>`;
  s+=`<path d='M-2 2.5 Q2 -3 8 2.5' stroke='${hi}' stroke-width='2.6' fill='none' stroke-linecap='round'/>`;
 }else{
  s+=`<path d='M-8 -6 H4 Q14 -5 15 3 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3' stroke-linejoin='round'/>`;
  s+=`<path d='M9 -2 Q14 -1 15 3 H9 Z' fill='#fff'/>`;
  s+=`<rect x='-8.5' y='2.8' width='24' height='3.2' rx='1.6' fill='#fff' stroke='${shc}' stroke-width='1'/>`;
  s+=`<path d='M1 -5 L4 -2.5 M3 -3 L6 -1' stroke='#fff' stroke-width='1.7' stroke-linecap='round'/>`;
 }
 return s+'</g>'}

/* --- ACCESSOARER & HANDHÅLLNA PRYLAR --- */
function drawGingerbread(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M-11 -4 H11 M-6 14 L-3 4 H3 L6 14' stroke='#b5651d' stroke-width='6.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M-11 -4 H11 M-6 14 L-3 4 H3 L6 14' stroke='#6e380a' stroke-width='1.2' stroke-linecap='round' fill='none' opacity='.35'/><rect x='-4.5' y='-6' width='9' height='12' rx='4' fill='#b5651d'/><circle cx='0' cy='-12' r='7.5' fill='#b5651d' stroke='#6e380a' stroke-width='1.2'/><circle cx='-2.5' cy='-13.5' r='1.2' fill='#fff'/><circle cx='2.5' cy='-13.5' r='1.2' fill='#fff'/><path d='M-2.8 -10 Q0 -7.5 2.8 -10' stroke='#fff' stroke-width='1.3' fill='none' stroke-linecap='round'/><path d='M-3 -5 L3 -3 M3 -5 L-3 -3' stroke='#ef4444' stroke-width='1.8' stroke-linecap='round'/><circle cx='0' cy='0' r='1.3' fill='#2e9e5b'/><circle cx='0' cy='3.5' r='1.3' fill='#ffd166'/></g>`}
function drawCandyCane(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M-4 18 V-6 A9 9 0 0 1 14 -6 V-2' fill='none' stroke='#fff' stroke-width='6.5' stroke-linecap='round'/><path d='M-4 18 V-6 A9 9 0 0 1 14 -6 V-2' fill='none' stroke='#ef4444' stroke-width='6.5' stroke-dasharray='4.5 4.5' stroke-linecap='round'/><path d='M-4 18 V-6 A9 9 0 0 1 14 -6 V-2' fill='none' stroke='#991b1b' stroke-width='1.1' opacity='.4'/></g>`}
function drawBaguette(cx,cy,sc=1,rot=-26){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-8' y='-26' width='16' height='52' rx='8' fill='#e09f3e' stroke='#8a4b08' stroke-width='1.5'/><rect x='-5' y='-23' width='6' height='46' rx='3' fill='#f7d08a' opacity='.65'/><path d='M-4 -15 L4 -11 M-4 -4 L4 0 M-4 7 L4 11 M-4 17 L3 20' stroke='#9e5a14' stroke-width='2.2' stroke-linecap='round'/></g>`}
function drawWand(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><line x1='0' y1='22' x2='0' y2='-16' stroke='#8a5a2e' stroke-width='5' stroke-linecap='round'/><polygon points='0,-30 3.5,-20 14,-20 5.5,-14 8.5,-4 0,-10 -8.5,-4 -5.5,-14 -14,-20 -3.5,-20' fill='#ffd166' stroke='#c98a00' stroke-width='1.4'/><circle cx='-11' cy='-28' r='2' fill='#ffd166'/><circle cx='12' cy='-26' r='1.7' fill='#ef6f9a'/></g>`}
function drawApple(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M0 -9 C-7 -13 -14 -7 -12 3 C-10 11 -4 14 0 12 C4 14 10 11 12 3 C14 -7 7 -13 0 -9 Z' fill='#ef4444' stroke='#991b1b' stroke-width='1.5'/><ellipse cx='-4.5' cy='-2' rx='2.5' ry='4.5' transform='rotate(-15 -4.5 -2)' fill='#fca5a5' opacity='.7'/><path d='M0 -9 Q1 -15 4 -16' stroke='#78350f' stroke-width='2.2' fill='none' stroke-linecap='round'/><ellipse cx='5.5' cy='-13.5' rx='5' ry='2.4' transform='rotate(-22 5.5 -13.5)' fill='#2e9e5b' stroke='#1b5e36' stroke-width='1'/></g>`}
function drawCandle(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-3.8' y='-11' width='7.6' height='21' rx='2' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M-9 10 H9 L7 14.5 H-7 Z' fill='#f4b400' stroke='#9a6700' stroke-width='1.3' stroke-linejoin='round'/><path d='M9 10 Q14 10 14 13 Q14 15 8 14' fill='none' stroke='#f4b400' stroke-width='2.3' stroke-linecap='round'/><ellipse class='dot-flame' cx='0' cy='-16.5' rx='3.4' ry='5.8' fill='#ff9f1c'/><ellipse cx='0' cy='-15.5' rx='1.6' ry='3.2' fill='#fff3b0'/></g>`}
function drawGiftSack(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-9' y='-20' width='9' height='9' rx='1.5' fill='#3b82f6' stroke='#1d4ed8' stroke-width='1.1'/><line x1='-4.5' y1='-20' x2='-4.5' y2='-11' stroke='#ffd166' stroke-width='1.8'/><rect x='1' y='-19' width='8' height='8' rx='1.5' fill='#22c55e' stroke='#15803d' stroke-width='1.1'/><line x1='5' y1='-19' x2='5' y2='-11' stroke='#ef4444' stroke-width='1.8'/><path d='M-7 -11 Q-16 -2 -14 11 Q-12 19 0 19 Q12 19 14 11 Q16 -2 7 -11 Z' fill='#dc2626' stroke='#7f1d1d' stroke-width='1.5'/><path d='M-8 -11 H8' stroke='#ffd166' stroke-width='3.5' stroke-linecap='round'/><path d='M0 -11 L-5 -5 M0 -11 L5 -5' stroke='#ffd166' stroke-width='2' stroke-linecap='round'/></g>`}
function drawPencil(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-4.5' y='-14' width='9' height='26' rx='1.5' fill='#facc15' stroke='#a16207' stroke-width='1.4'/><line x1='-1.5' y1='-13' x2='-1.5' y2='11' stroke='#fef08a' stroke-width='1.6'/><polygon points='-4.5,-14 4.5,-14 0,-24' fill='#fde68a' stroke='#a16207' stroke-width='1.3' stroke-linejoin='round'/><polygon points='-1.8,-20 1.8,-20 0,-24' fill='#1e293b'/><rect x='-4.5' y='12' width='9' height='4' fill='#cbd5e1' stroke='#475569' stroke-width='1.2'/><path d='M-4.5 16 H4.5 V20 A3 3 0 0 1 -4.5 20 Z' fill='#f472b6' stroke='#be185d' stroke-width='1.3'/></g>`}
function drawBrush(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M-2.2 22 L-3.8 -4 H3.8 L2.2 22 Z' fill='#b5651d' stroke='#6e380a' stroke-width='1.3'/><rect x='-4.2' y='-10' width='8.4' height='6' rx='1' fill='#cbd5e1' stroke='#475569' stroke-width='1.2'/><path d='M-4.2 -10 Q-5 -18 0 -24 Q5 -18 4.2 -10 Z' fill='#2ec4b6' stroke='#1b5e36' stroke-width='1.3'/><path d='M-2 -12 Q-1 -17 0 -20' stroke='#a8f5ee' stroke-width='1.6' fill='none' stroke-linecap='round'/></g>`}
function drawBook(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-13' y='-15' width='26' height='30' rx='3.5' fill='#2f8f83' stroke='#14302c' stroke-width='1.5'/><rect x='-13' y='-15' width='5.5' height='30' rx='2' fill='#1b5e36'/><rect x='-5' y='-12' width='15' height='24' rx='1.5' fill='#fffbeb'/><rect x='-6' y='-13' width='15' height='24' rx='1.5' fill='#2ec4b6' stroke='#14302c' stroke-width='1.2'/><polygon points='1.5,-7 3,-3 7,-3 4,-0.5 5,3.5 1.5,1 -2,3.5 -1,-0.5 -4,-3 0,-3' fill='#ffd166' stroke='#b45309' stroke-width='.9'/></g>`}
function drawMagnifier(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-3' y='3' width='6' height='18' rx='3' fill='#9a5b25' stroke='#5c3a21' stroke-width='1.4'/><circle cx='0' cy='-7' r='11.5' fill='#e0f2fe' stroke='#d97706' stroke-width='3.2'/><circle cx='0' cy='-7' r='11.5' fill='none' stroke='#78350f' stroke-width='1.2'/><path d='M-5 -11 A6 6 0 0 1 2 -14' stroke='#fff' stroke-width='2.4' fill='none' stroke-linecap='round'/></g>`}
function drawBoba(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M-3 -24 L4 -4' stroke='#f472b6' stroke-width='4.5' stroke-linecap='round'/><polygon points='-11,-9 11,-9 8,16 -8,16' fill='#e0a96d' stroke='#78350f' stroke-width='1.4' stroke-linejoin='round'/><polygon points='-10,-2 10,-2 8,16 -8,16' fill='#c68642' opacity='.55'/><path d='M-11 -9 A11 7 0 0 1 11 -9 Z' fill='#f8fafc' stroke='#94a3b8' stroke-width='1.3'/><rect x='-12' y='-10.5' width='24' height='3' rx='1.5' fill='#f472b6'/><circle cx='-4' cy='12' r='2.2' fill='#1e1b4b'/><circle cx='1' cy='13' r='2.2' fill='#1e1b4b'/><circle cx='5' cy='11.5' r='2.2' fill='#1e1b4b'/><circle cx='-1.5' cy='8.5' r='2.1' fill='#1e1b4b'/><circle cx='3.5' cy='7.5' r='2.1' fill='#1e1b4b'/></g>`}
function drawPumpkinLantern(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M-8 -8 Q0 -21 8 -8' fill='none' stroke='#1e293b' stroke-width='2.2'/><path d='M-2 -10 Q0 -16 4 -15' fill='none' stroke='#15803d' stroke-width='3' stroke-linecap='round'/><ellipse cx='-7' cy='3' rx='7' ry='11' fill='#ea580c' stroke='#9a3412' stroke-width='1.2'/><ellipse cx='7' cy='3' rx='7' ry='11' fill='#ea580c' stroke='#9a3412' stroke-width='1.2'/><ellipse cx='0' cy='3' rx='7.5' ry='11.5' fill='#f97316' stroke='#9a3412' stroke-width='1.3'/><polygon points='-5,-1 -2,-4 -1,0' fill='#fef08a'/><polygon points='5,-1 2,-4 1,0' fill='#fef08a'/><path d='M-6 5 Q0 11 6 5 L4 8 L1 6 L-1 8 L-4 6 Z' fill='#fef08a'/></g>`}
function drawRidingCrop(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><line x1='0' y1='20' x2='0' y2='-22' stroke='#78350f' stroke-width='3.6' stroke-linecap='round'/><rect x='-2.6' y='10' width='5.2' height='12' rx='2.5' fill='#1c1917'/><path d='M0 -22 L-4 -29 L3 -26 Z' fill='#451a03'/><g transform='translate(0,-4)'><polygon points='0,0 -8,-5 -8,5' fill='#ef6f9a'/><polygon points='0,0 8,-5 8,5' fill='#ef6f9a'/><circle cx='0' cy='0' r='2.8' fill='#ffd166'/></g></g>`}
function drawStarWand(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><line x1='0' y1='22' x2='0' y2='-13' stroke='#f472b6' stroke-width='4.5' stroke-linecap='round'/><path d='M-3 -12 Q-14 -19 -12 -8 Q-6 -6 -2 -9 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.1'/><path d='M3 -12 Q14 -19 12 -8 Q6 -6 2 -9 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.1'/><polygon points='0,-28 3.6,-18.5 14,-18.5 5.6,-12.5 8.8,-3 0,-9 -8.8,-3 -5.6,-12.5 -14,-18.5 -3.6,-18.5' fill='#ffd166' stroke='#d97706' stroke-width='1.3'/><circle cx='0' cy='-14' r='3.2' fill='#ec4899'/></g>`}
function drawDemonSword(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-2.6' y='8' width='5.2' height='13' rx='2' fill='#1e1b4b' stroke='#ffd166' stroke-width='1.1'/><path d='M-11 8 Q0 4 11 8 L8 11 Q0 8 -8 11 Z' fill='#ffd166' stroke='#b45309' stroke-width='1.1'/><polygon points='-4.5,7 4.5,7 3.2,-20 0,-29 -3.2,-20' fill='#22d3ee' stroke='#0e7490' stroke-width='1.3' stroke-linejoin='round'/><polygon points='-1.5,6 1.5,6 0,-25' fill='#e0f2fe'/><circle cx='0' cy='8' r='2.6' fill='#a855f7' stroke='#fff' stroke-width='.8'/><circle cx='-9' cy='-14' r='1.8' fill='#c084fc'/><circle cx='9' cy='-21' r='1.6' fill='#22d3ee'/></g>`}
function drawMustache(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) scale(${sc})'><path d='M0 0 C-5 -6 -15 -6 -20 -1 C-24 3 -22 9 -17 8 C-14 7 -15 3 -17 3 C-14 1 -7 4 0 3 C7 4 14 1 17 3 C15 3 14 7 17 8 C22 9 24 3 20 -1 C15 -6 5 -6 0 0 Z' fill='#3b2314' stroke='#1f1209' stroke-width='1.2' stroke-linejoin='round'/><path d='M-13 -2 Q-7 -4 -2 -1 M2 -1 Q7 -4 13 -2' stroke='#7c4d2b' stroke-width='1.3' fill='none' stroke-linecap='round'/></g>`}

function drawHoldSparkles(cx,cy){
 const sx=cx+8,sy=cy-24;
 return`<g><polygon class='av-spark' points='${sx},${sy-5} ${sx+1.6},${sy-1.6} ${sx+5},${sy} ${sx+1.6},${sy+1.6} ${sx},${sy+5} ${sx-1.6},${sy+1.6} ${sx-5},${sy} ${sx-1.6},${sy-1.6}' fill='#ffd166' stroke='#c98a00' stroke-width='.7'/><circle class='av-spark' style='animation-delay:180ms' cx='${cx+17}' cy='${cy-11}' r='2.5' fill='#ef6f9a'/><circle class='av-spark' style='animation-delay:340ms' cx='${cx-7}' cy='${cy-26}' r='2.3' fill='#2ec4b6'/></g>`;
}

function drawHeldItem(hd,cx,cy,sc=1,rot=-22,horse=0,happy=0){
 if(!hd)return'';
 let inner='';
 if(hd.id==='baguette')inner=drawBaguette(cx,cy,sc,horse?42:rot);
 else if(hd.id==='candycane')inner=drawCandyCane(cx,cy,sc,horse?36:rot+12);
 else if(hd.id==='gingerbread')inner=drawGingerbread(cx,cy,sc,horse?16:rot+16);
 else if(hd.id==='candle')inner=drawCandle(cx,cy,sc,horse?12:rot+20);
 else if(hd.id==='gift_sack')inner=drawGiftSack(cx,cy,sc,horse?14:rot+16);
 else if(hd.id==='wand')inner=drawWand(cx,cy,sc,horse?42:rot+24);
 else if(hd.id==='apple')inner=drawApple(cx,cy,sc,horse?12:rot+18);
 else if(hd.id==='pencil')inner=drawPencil(cx,cy,sc,horse?42:rot+12);
 else if(hd.id==='brush')inner=drawBrush(cx,cy,sc,horse?42:rot+12);
 else if(hd.id==='book')inner=drawBook(cx,cy,sc,horse?14:rot+18);
 else if(hd.id==='magnifier')inner=drawMagnifier(cx,cy,sc,horse?38:rot+14);
 else if(hd.id==='boba')inner=drawBoba(cx,cy,sc,horse?12:rot+20);
 else if(hd.id==='pumpkin_lantern')inner=drawPumpkinLantern(cx,cy+2,sc,horse?10:rot+22);
 else if(hd.id==='riding_crop')inner=drawRidingCrop(cx,cy,sc,horse?42:rot+12);
 else if(hd.id==='star_wand')inner=drawStarWand(cx,cy,sc,horse?42:rot+22);
 else if(hd.id==='demon_sword')inner=drawDemonSword(cx,cy-2,sc,horse?42:rot+16);
 if(!inner)return'';
 const cls=horse?(happy?'av-hold-h-ok':'av-hold-h'):(happy?'av-hold-ok':'av-hold');
 return`<g class='${cls}'>${inner}${happy?drawHoldSparkles(cx,cy):''}</g>`;
}

/* --- MINIKOMPISAR VID SIDAN AV AVATAREN --- */
function drawCompanion(ac,cx,cy,sc=1,happy=0){
 if(!ac)return'';
 const cls=happy?'av-pet-ok':'av-pet-bob';
 let inner='';
 if(ac.id==='hamsters'){
  inner=`<ellipse cx='0' cy='21' rx='24' ry='4.5' fill='rgba(15,23,42,.2)'/>
   <g transform='translate(-11.5,2)'>
    <circle cx='-7' cy='-15' r='4.3' fill='#e08e45' stroke='#9c562c' stroke-width='1.2'/>
    <circle cx='-7' cy='-15' r='2.2' fill='#fbcfe8'/>
    <circle cx='6' cy='-15' r='4.3' fill='#e08e45' stroke='#9c562c' stroke-width='1.2'/>
    <circle cx='6' cy='-15' r='2.2' fill='#fbcfe8'/>
    <ellipse cx='-5' cy='16' rx='3.6' ry='2.4' fill='#fbcfe8' stroke='#9c562c' stroke-width='1'/>
    <ellipse cx='4' cy='16' rx='3.6' ry='2.4' fill='#fbcfe8' stroke='#9c562c' stroke-width='1'/>
    <ellipse cx='0' cy='5' rx='11.5' ry='11.5' fill='#f4a261' stroke='#9c562c' stroke-width='1.3'/>
    <ellipse cx='1' cy='6' rx='7' ry='8' fill='#fff8eb'/>
    <ellipse cx='0' cy='-7' rx='11.5' ry='9.8' fill='#f4a261' stroke='#9c562c' stroke-width='1.3'/>
    <ellipse cx='0' cy='-5' rx='8.5' ry='6.2' fill='#fff8eb'/>
    <circle cx='-4.5' cy='-8' r='2.1' fill='#1e1b4b'/><circle cx='-3.9' cy='-8.7' r='.8' fill='#fff'/>
    <circle cx='4.5' cy='-8' r='2.1' fill='#1e1b4b'/><circle cx='5.1' cy='-8.7' r='.8' fill='#fff'/>
    <ellipse cx='-7.2' cy='-5.2' rx='2.6' ry='1.6' fill='#f7968b' opacity='.85'/>
    <ellipse cx='7.2' cy='-5.2' rx='2.6' ry='1.6' fill='#f7968b' opacity='.85'/>
    <ellipse cx='0' cy='-5.2' rx='1.7' ry='1.2' fill='#ec4899'/>
    <path d='M-2.8 -3.2 Q0 -1.2 2.8 -3.2' fill='none' stroke='#1e1b4b' stroke-width='1.3' stroke-linecap='round'/>
    <ellipse cx='-9.5' cy='4' rx='2.6' ry='3.6' transform='rotate(18 -9.5 4)' fill='#f4a261' stroke='#9c562c' stroke-width='1.1'/>
   </g>
   <g transform='translate(11.5,2)'>
    <circle cx='-6' cy='-15' r='4.3' fill='#d49a6a' stroke='#8c5830' stroke-width='1.2'/>
    <circle cx='-6' cy='-15' r='2.2' fill='#fbcfe8'/>
    <circle cx='7' cy='-15' r='4.3' fill='#d49a6a' stroke='#8c5830' stroke-width='1.2'/>
    <circle cx='7' cy='-15' r='2.2' fill='#fbcfe8'/>
    <ellipse cx='-4' cy='16' rx='3.6' ry='2.4' fill='#fbcfe8' stroke='#8c5830' stroke-width='1'/>
    <ellipse cx='5' cy='16' rx='3.6' ry='2.4' fill='#fbcfe8' stroke='#8c5830' stroke-width='1'/>
    <ellipse cx='0' cy='5' rx='11.5' ry='11.5' fill='#fff8eb' stroke='#8c5830' stroke-width='1.3'/>
    <path d='M4 -4 Q11 2 9 11 Q4 8 3 1 Z' fill='#d49a6a'/>
    <ellipse cx='0' cy='-7' rx='11.5' ry='9.8' fill='#fff8eb' stroke='#8c5830' stroke-width='1.3'/>
    <path d='M2 -16.5 Q11 -15 11 -6 Q5 -7 2 -12 Z' fill='#d49a6a'/>
    <circle cx='-4.5' cy='-8' r='2.1' fill='#1e1b4b'/><circle cx='-3.9' cy='-8.7' r='.8' fill='#fff'/>
    <circle cx='4.5' cy='-8' r='2.1' fill='#1e1b4b'/><circle cx='5.1' cy='-8.7' r='.8' fill='#fff'/>
    <ellipse cx='-7.2' cy='-5.2' rx='2.6' ry='1.6' fill='#f7968b' opacity='.85'/>
    <ellipse cx='7.2' cy='-5.2' rx='2.6' ry='1.6' fill='#f7968b' opacity='.85'/>
    <ellipse cx='0' cy='-5.2' rx='1.7' ry='1.2' fill='#ec4899'/>
    <path d='M-2.8 -3.2 Q0 -1.2 2.8 -3.2' fill='none' stroke='#1e1b4b' stroke-width='1.3' stroke-linecap='round'/>
    <ellipse cx='9.5' cy='4' rx='2.6' ry='3.6' transform='rotate(-18 9.5 4)' fill='#fff8eb' stroke='#8c5830' stroke-width='1.1'/>
   </g>
   <ellipse cx='-2.2' cy='7.5' rx='3.8' ry='2.6' transform='rotate(-12 -2.2 7.5)' fill='#fbcfe8' stroke='#9c562c' stroke-width='1.1'/>
   <ellipse cx='2.2' cy='7.5' rx='3.8' ry='2.6' transform='rotate(12 2.2 7.5)' fill='#fbcfe8' stroke='#8c562c' stroke-width='1.1'/>
   <path class='av-spark' d='M0 -18 C-2.5 -21.5 -7 -19.5 -7 -16 C-7 -13 0 -9.5 0 -9.5 C0 -9.5 7 -13 7 -16 C7 -19.5 2.5 -21.5 0 -18 Z' fill='#ef6f9a'/>`;
 }else if(ac.id==='labubu'){
  inner=`<ellipse cx='0' cy='21' rx='16' ry='4' fill='rgba(15,23,42,.2)'/>
   <path d='M-11 -16 L-14 -36 Q-7 -39 -4 -18 Z' fill='#f9a8d4' stroke='#9d174d' stroke-width='1.5'/>
   <path d='M-10 -18 L-12 -32 Q-8 -33 -6 -19 Z' fill='#fde68a'/>
   <path d='M11 -16 L14 -36 Q7 -39 4 -18 Z' fill='#f9a8d4' stroke='#9d174d' stroke-width='1.5'/>
   <path d='M10 -18 L12 -32 Q8 -33 6 -19 Z' fill='#fde68a'/>
   <ellipse cx='0' cy='8' rx='13' ry='12' fill='#f9a8d4' stroke='#9d174d' stroke-width='1.5'/>
   <ellipse cx='0' cy='9' rx='7' ry='7' fill='#fce7f3'/>
   <circle cx='0' cy='-7' rx='15' ry='13' fill='#f9a8d4' stroke='#9d174d' stroke-width='1.5'/>
   <ellipse cx='0' cy='-5' rx='12' ry='9.5' fill='#ffedd5'/>
   <circle cx='-5' cy='-7' r='2.5' fill='#1e1b4b'/><circle cx='-4.3' cy='-7.8' r='.9' fill='#fff'/>
   <circle cx='5' cy='-7' r='2.5' fill='#1e1b4b'/><circle cx='5.7' cy='-7.8' r='.9' fill='#fff'/>
   <polygon points='0,-4 -1.8,-2 1.8,-2' fill='#ec4899'/>
   <path d='M-8 0 Q0 6 8 0' fill='none' stroke='#1e1b4b' stroke-width='1.6' stroke-linecap='round'/>
   <path d='M-6 1 L-4 4 L-2 1.5 L0 4.5 L2 1.5 L4 4 L6 1' fill='none' stroke='#fff' stroke-width='1.4' stroke-linejoin='round'/>`;
 }else if(ac.id==='pony'){
  inner=`<ellipse cx='0' cy='21' rx='19' ry='4.5' fill='rgba(15,23,42,.2)'/>
   <path d='M-14 4 Q-23 2 -21 15 Q-17 18 -13 13 Z' fill='#f472b6'/>
   <path d='M-14 7 Q-20 8 -18 16 Q-15 17 -13 13 Z' fill='#38bdf8'/>
   <rect x='-11' y='8' width='4.5' height='12' rx='2' fill='#fff' stroke='#cbd5e1' stroke-width='1.1'/>
   <rect x='5' y='8' width='4.5' height='12' rx='2' fill='#fff' stroke='#cbd5e1' stroke-width='1.1'/>
   <rect x='-11' y='17' width='4.5' height='3' rx='1' fill='#f472b6'/>
   <rect x='5' y='17' width='4.5' height='3' rx='1' fill='#f472b6'/>
   <ellipse cx='-1' cy='4' rx='13' ry='9' fill='#fff' stroke='#cbd5e1' stroke-width='1.4'/>
   <path d='M4 2 L7 -14 Q14 -14 15 -5 L11 4 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/>
   <polygon points='9,-14 13,-13 12,-25' fill='#ffd166' stroke='#d97706' stroke-width='1.1'/>
   <path d='M4 -13 Q-3 -10 -2 -2 Q2 -5 5 -10 Z' fill='#a855f7'/>
   <ellipse cx='12' cy='-8' rx='8.5' ry='7' fill='#fff' stroke='#cbd5e1' stroke-width='1.4'/>
   <circle cx='12' cy='-9' r='2.1' fill='#1e293b'/><circle cx='12.7' cy='-9.7' r='.8' fill='#fff'/>
   <ellipse cx='17' cy='-6' rx='4' ry='3' fill='#fbcfe8'/>`;
 }else if(ac.id==='spirit_tiger'){
  inner=`<ellipse cx='0' cy='21' rx='19' ry='4.5' fill='rgba(14,165,233,.28)'/>
   <path d='M-13 9 Q-24 4 -21 -4 Q-17 -6 -14 2' fill='none' stroke='#0284c7' stroke-width='4.5' stroke-linecap='round'/>
   <rect x='-11' y='9' width='5.5' height='11' rx='2.5' fill='#38bdf8' stroke='#0369a1' stroke-width='1.2'/>
   <rect x='5.5' y='9' width='5.5' height='11' rx='2.5' fill='#38bdf8' stroke='#0369a1' stroke-width='1.2'/>
   <ellipse cx='0' cy='5' rx='14' ry='10' fill='#38bdf8' stroke='#0369a1' stroke-width='1.4'/>
   <ellipse cx='0' cy='7' rx='8' ry='6' fill='#e0f2fe'/>
   <circle cx='-7' cy='-17' r='4.5' fill='#0284c7' stroke='#0369a1' stroke-width='1.2'/>
   <circle cx='7' cy='-17' r='4.5' fill='#0284c7' stroke='#0369a1' stroke-width='1.2'/>
   <ellipse cx='0' cy='-7' rx='14.5' ry='11.5' fill='#38bdf8' stroke='#0369a1' stroke-width='1.4'/>
   <path d='M-3 -17 V-12 M0 -18 V-11 M3 -17 V-12 M-13 -8 H-9 M9 -8 H13' stroke='#1e3a8a' stroke-width='2' stroke-linecap='round'/>
   <circle cx='-5.5' cy='-7' r='3.2' fill='#fde047'/><circle cx='-5.5' cy='-7' r='1.6' fill='#0f172a'/>
   <circle cx='5.5' cy='-7' r='3.2' fill='#fde047'/><circle cx='5.5' cy='-7' r='1.6' fill='#0f172a'/>
   <polygon points='0,-3.5 -2.5,-1 2.5,-1' fill='#1e3a8a'/>
   <path d='M-4 1 Q0 4 4 1' fill='none' stroke='#0f172a' stroke-width='1.5' stroke-linecap='round'/>`;
 }else if(ac.id==='gold_capy'){
  inner=`<ellipse cx='0' cy='21' rx='18' ry='4.2' fill='rgba(245,158,11,.3)'/>
   <rect x='-10' y='10' width='5' height='10' rx='2.5' fill='#b45309'/>
   <rect x='5' y='10' width='5' height='10' rx='2.5' fill='#b45309'/>
   <ellipse cx='0' cy='5' rx='14' ry='10.5' fill='#f59e0b' stroke='#b45309' stroke-width='1.4'/>
   <ellipse cx='0' cy='7' rx='8' ry='6' fill='#fde68a' opacity='.7'/>
   <ellipse cx='-8' cy='-16' rx='3.2' ry='3.5' fill='#b45309'/>
   <ellipse cx='8' cy='-16' rx='3.2' ry='3.5' fill='#b45309'/>
   <rect x='-12' y='-15' width='24' height='16' rx='8' fill='#fbbf24' stroke='#b45309' stroke-width='1.4'/>
   <rect x='-5' y='-9' width='10' height='8' rx='4' fill='#b45309'/>
   <circle cx='-7' cy='-9' r='1.7' fill='#1e1b4b'/><circle cx='7' cy='-9' r='1.7' fill='#1e1b4b'/>
   <polygon points='-6,-15 -6,-21 -2,-18 0,-22 2,-18 6,-21 6,-15' fill='#fef08a' stroke='#b45309' stroke-width='1'/>
   <polygon class='av-spark' points='15,-14 16.5,-11 19.5,-11 17,-9 18,-6 15,-8 12,-6 13,-9 10.5,-11 13.5,-11' fill='#fef08a'/>`;
 }
 if(!inner)return'';
 return`<g class='${cls}'><g transform='translate(${cx},${cy}) scale(${sc})'>${inner}</g></g>`;
}

function itemThumbSvg(i){
 let s=`<svg viewBox='0 0 64 48' width='56' height='42' role='img' aria-hidden='true'>`;
 if(i.slot==='hat')s+=drawHat(i,32,38,'C',1);
 else if(i.slot==='shoes')s+=drawShoeSide(i,28,28,0,1);
 else if(i.slot==='pet')s+=drawCompanion(i,32,29,0.74,0);
 else if(i.slot==='skirt'){
  if(i.id==='witch_outfit')s+=`<path d='M16 10 H48 L54 39 H10 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='15' y='20' width='34' height='4.5' fill='${i.hi}'/><rect x='29' y='19' width='6' height='6.5' rx='1' fill='none' stroke='#ffd166' stroke-width='1.8'/><circle cx='21' cy='31' r='2.2' fill='#ffd166'/><circle cx='33' cy='33' r='2.2' fill='#ffd166'/><circle cx='43' cy='30' r='2.2' fill='#ffd166'/>`;
  else if(i.id==='princess_gown')s+=`<path d='M20 9 H44 L55 39 H9 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><path d='M20 9 H44 L42 20 H22 Z' fill='${i.hi}'/><path d='M13 32 Q22 36 32 32 Q42 36 51 32' fill='none' stroke='#ffd166' stroke-width='2.4'/><circle cx='32' cy='20' r='3.2' fill='#38bdf8' stroke='#ffd166' stroke-width='1.3'/>`;
  else if(i.id==='huntrix_outfit')s+=`<path d='M18 9 H46 L52 39 H12 Z' fill='${i.hi}' stroke='${i.sh}' stroke-width='1.5'/><path d='M18 9 H46 L44 22 H20 Z' fill='${i.col}'/><rect x='28' y='9' width='8' height='13' fill='#fff'/><rect x='17' y='21' width='30' height='4' fill='#ffd166'/><path d='M22 25 Q28 31 35 25' fill='none' stroke='#22d3ee' stroke-width='2'/>`;
  else if(i.id==='mariniere')s+=`<path d='M16 10 H48 L53 38 H11 Z' fill='#fff' stroke='${i.sh}' stroke-width='1.5'/><rect x='15' y='15' width='34' height='3.5' fill='${i.sh}'/><rect x='14' y='22' width='36' height='3.5' fill='${i.sh}'/><rect x='12.5' y='29' width='39' height='3.5' fill='${i.sh}'/><path d='M25 10 Q32 16 39 10' fill='none' stroke='#ef4444' stroke-width='2.5' stroke-linecap='round'/>`;
  else if(i.id==='santa_suit')s+=`<path d='M18 10 H46 L52 38 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='29' y='10' width='6' height='28' fill='#fff'/><rect x='12' y='34' width='40' height='5' rx='2' fill='#fff'/><rect x='15' y='22' width='34' height='4.5' fill='#1e293b'/><rect x='28' y='20.5' width='8' height='7.5' rx='1.5' fill='none' stroke='#ffd166' stroke-width='2'/>`;
  else if(i.id==='lucia_gown')s+=`<path d='M18 9 H46 L53 39 H11 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><rect x='15' y='21' width='34' height='4.5' fill='#dc2626'/><polygon points='32,23 26,20 26,26' fill='#dc2626'/><polygon points='32,23 38,20 38,26' fill='#dc2626'/><circle cx='32' cy='23' r='2' fill='#b91c1c'/>`;
  else if(i.id==='cape'||i.id==='royal')s+=`<path d='M20 8 Q32 5 44 8 L52 40 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/>${i.id==='royal'?`<rect x='12' y='35' width='40' height='5' fill='#fff'/><circle cx='20' cy='37.5' r='1.3' fill='#222'/><circle cx='32' cy='37.5' r='1.3' fill='#222'/><circle cx='44' cy='37.5' r='1.3' fill='#222'/>`:`<circle cx='32' cy='10' r='3.5' fill='#ffd166'/>`}`;
  else if(i.id==='rbow')['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,k)=>{s+=`<rect x='${18-k}' y='${8+k*5.2}' width='${28+k*2}' height='5.5' rx='2' fill='${c}'/>`});
  else{s+=`<path d='M18 10 H46 L52 38 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='18' y='8' width='28' height='4.5' rx='2' fill='${i.hi}'/><path d='M25 13 L23 37 M32 13 V37 M39 13 L41 37' stroke='${i.sh}' stroke-width='1.3' opacity='.55'/>`;
   if(i.id==='sskirt')s+=`<circle cx='22' cy='27' r='2.5' fill='#ffd166'/><circle cx='34' cy='21' r='2.2' fill='#ffd166'/><circle cx='42' cy='30' r='2.5' fill='#ffd166'/>`}}
 else if(i.slot==='hand'){
  if(i.id==='baguette')s+=drawBaguette(32,24,0.85,-28);
  else if(i.id==='gingerbread')s+=drawGingerbread(32,27,1.05,0);
  else if(i.id==='candle')s+=drawCandle(30,27,1.1,0);
  else if(i.id==='gift_sack')s+=drawGiftSack(32,26,1.02,0);
  else if(i.id==='apple')s+=drawApple(32,26,1.15,0);
  else if(i.id==='pencil')s+=drawPencil(32,25,0.95,24);
  else if(i.id==='brush')s+=drawBrush(32,25,0.95,24);
  else if(i.id==='book')s+=drawBook(32,24,1.05,-8);
  else if(i.id==='magnifier')s+=drawMagnifier(32,26,1.05,24);
  else if(i.id==='candycane')s+=drawCandyCane(28,25,1.05,0);
  else if(i.id==='boba')s+=drawBoba(32,27,1.05,0);
  else if(i.id==='pumpkin_lantern')s+=drawPumpkinLantern(32,28,1.15,0);
  else if(i.id==='riding_crop')s+=drawRidingCrop(32,26,0.92,28);
  else if(i.id==='star_wand')s+=drawStarWand(32,27,0.88,22);
  else if(i.id==='demon_sword')s+=drawDemonSword(32,27,0.86,28);
  else s+=drawWand(32,28,0.85,22);
 }else{
  if(i.id==='mustache')s+=drawMustache(32,24,1.15);
  else if(i.id==='beard')s+=`<path d='M14 14 Q32 46 50 14 Q41 23 32 19 Q23 23 14 14 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><path d='M21 15 Q26 11 32 16 Q38 11 43 15 Q38 20 32 17 Q26 20 21 15 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.2'/>`;
  else if(i.id==='scarf')s+=`<rect x='12' y='10' width='40' height='10' rx='5' fill='${i.col}' stroke='${i.sh}' stroke-width='1.4'/><rect x='34' y='16' width='12' height='24' rx='4' fill='${i.col}' stroke='${i.sh}' stroke-width='1.4'/><line x1='34' y1='24' x2='46' y2='24' stroke='#ffd166' stroke-width='3'/><line x1='34' y1='32' x2='46' y2='32' stroke='#ffd166' stroke-width='3'/>`;
  else if(i.id==='shades')s+=`<rect x='8' y='15' width='20' height='16' rx='6' fill='#2b2d42' stroke='${i.col}' stroke-width='2.5'/><rect x='36' y='15' width='20' height='16' rx='6' fill='#2b2d42' stroke='${i.col}' stroke-width='2.5'/><line x1='28' y1='21' x2='36' y2='21' stroke='${i.col}' stroke-width='3'/><line x1='12' y1='19' x2='17' y2='26' stroke='#fff' stroke-width='2' opacity='.6'/><line x1='40' y1='19' x2='45' y2='26' stroke='#fff' stroke-width='2' opacity='.6'/>`;
  else if(i.id==='neck')s+=[14,20,26,32,38,44,50].map((x,k)=>`<circle cx='${x}' cy='${14+Math.sin(k/6*Math.PI)*12}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1.1'/>`).join('')+`<circle cx='32' cy='31' r='5.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.2'/>`;
  else s+=`<path d='M30 24 Q10 6 14 26 Q10 40 28 34 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><path d='M34 24 Q54 6 50 26 Q54 40 36 34 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/>`;
 }
 return s+'</svg>'}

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
 migratePetSlot();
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
