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
{id:'round_glasses',slot:'acc',n:'Runda glasögon',c:16,col:'#92400e',hi:'#e0f2fe',sh:'#451a03'},
{id:'mustache',slot:'acc',n:'Fransk mustasch',c:16,col:'#3b2314',hi:'#7c4d2b',sh:'#1f1209'},
{id:'beard',slot:'acc',n:'Tomteskägg',c:18,col:'#ffffff',hi:'#f8fafc',sh:'#cbd5e1'},
{id:'blue_scarf',slot:'acc',n:'Vinterhalsduk',c:18,col:'#38bdf8',hi:'#e0f2fe',sh:'#0284c7'},
{id:'flower_lei',slot:'acc',n:'Blomsterkrans',c:20,col:'#ff6b9d',hi:'#ffd166',sh:'#be185d'},
{id:'shades',slot:'acc',n:'Stjärnglasögon',c:22,col:'#ff5e9c',hi:'#ff9ec4',sh:'#bd2b64'},
{id:'neck',slot:'acc',n:'Pärlhalsband',c:28,col:'#fff5e4',hi:'#ffffff',sh:'#d6bfa3'},
{id:'rainbow_scarf',slot:'acc',n:'Regnbågshalsduk',c:48,col:'#ff7b54',hi:'#ffd166',sh:'#6d28d9'},
{id:'wing',slot:'acc',n:'Älvavingar',c:50,col:'#a8edea',hi:'#e8ffff',sh:'#5cc8b9'},
{id:'heart_glasses',slot:'acc',n:'Hjärtglasögon',c:55,col:'#e11d48',hi:'#fda4af',sh:'#881337'},
{id:'heart_necklace',slot:'acc',n:'Hjärthalsband',c:65,col:'#ec4899',hi:'#fbcfe8',sh:'#9d174d'},
{id:'aviator_glasses',slot:'acc',n:'Pilotglasögon',c:95,col:'#f59e0b',hi:'#38bdf8',sh:'#b45309'},
{id:'royal_boa',slot:'acc',n:'Glitterboa',c:180,col:'#f472b6',hi:'#f5d0fe',sh:'#be185d'},
{id:'star_collar',slot:'acc',n:'Diamanthalsband',c:240,col:'#22d3ee',hi:'#e0f2fe',sh:'#0e7490'},
{id:'cyber_visor',slot:'acc',n:'K-pop Visir',c:290,col:'#7e22ce',hi:'#22d3ee',sh:'#3b0764'},

{id:'snail',slot:'pet',n:'Lilla snigeln',c:30,col:'#b5651d',hi:'#f5d0a9',sh:'#6e380a'},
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

const PET_IDS=['snail','hamsters','labubu','pony','spirit_tiger','gold_capy'];
function migratePetSlot(){
 if(typeof S!=='undefined'&&S.worn&&S.worn.acc&&PET_IDS.includes(S.worn.acc)){
  if(!S.worn.pet)S.worn.pet=S.worn.acc;
  S.worn.acc=null;
  if(typeof save==='function')save();
 }
}
migratePetSlot();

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

/* --- ACCESSOARER (VINGAR, HALSDUKAR, HALSBAND, GLASÖGON, SKÄGG) --- */
function drawMustache(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) scale(${sc})'><path d='M0 0 C-5 -6 -15 -6 -20 -1 C-24 3 -22 9 -17 8 C-14 7 -15 3 -17 3 C-14 1 -7 4 0 3 C7 4 14 1 17 3 C15 3 14 7 17 8 C22 9 24 3 20 -1 C15 -6 5 -6 0 0 Z' fill='#3b2314' stroke='#1f1209' stroke-width='1.2' stroke-linejoin='round'/><path d='M-13 -2 Q-7 -4 -2 -1 M2 -1 Q7 -4 13 -2' stroke='#7c4d2b' stroke-width='1.3' fill='none' stroke-linecap='round'/></g>`}

function drawBackAcc(ac,mode){
 if(!ac||ac.id!=='wing')return'';
 if(mode==='H')return`<g class='av-wing'><path d='M94 108 Q50 58 64 106 Q48 130 90 122 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.92'/><path d='M110 106 Q74 50 88 98 Q76 122 106 116 Z' fill='${ac.hi}' stroke='${ac.sh}' stroke-width='1.6' opacity='.85'/></g>`;
 if(mode==='P')return`<g class='av-wing'><path d='M118 112 Q166 72 152 118 Q166 142 122 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M96 112 Q54 78 66 118 Q56 140 94 132 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.82'/></g>`;
 return`<g class='av-wing'><path d='M82 110 Q32 70 46 118 Q32 142 78 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M158 110 Q208 70 194 118 Q208 142 162 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.85'/></g>`;
}

function drawScarfShape(ac,x1,y1,cx,cy,x2,y2,sw,dx,dy,dw,dh){
 if(ac.id==='scarf'){
  return`<path d='M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}' stroke='${ac.col}' stroke-width='${sw}' fill='none' stroke-linecap='round'/><rect x='${dx}' y='${dy}' width='${dw}' height='${dh}' rx='4' fill='${ac.col}'/><line x1='${dx}' y1='${dy+8}' x2='${dx+dw}' y2='${dy+8}' stroke='#ffd166' stroke-width='2.8'/><line x1='${dx}' y1='${dy+16}' x2='${dx+dw}' y2='${dy+16}' stroke='#ffd166' stroke-width='2.8'/>`;
 }
 if(ac.id==='blue_scarf'){
  return`<path d='M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}' stroke='${ac.col}' stroke-width='${sw}' fill='none' stroke-linecap='round'/><path d='M${x1+4} ${y1} Q${cx} ${cy} ${x2-4} ${y2}' stroke='#fff' stroke-width='2' stroke-dasharray='3 6' fill='none' stroke-linecap='round'/><rect x='${dx}' y='${dy}' width='${dw}' height='${dh}' rx='3.5' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1'/><circle cx='${dx+dw*.5}' cy='${dy+8}' r='2' fill='#fff'/><circle cx='${dx+dw*.5}' cy='${dy+16}' r='2' fill='#fff'/><path d='M${dx+2} ${dy+dh} V${dy+dh+4} M${dx+dw*.5} ${dy+dh} V${dy+dh+4} M${dx+dw-2} ${dy+dh} V${dy+dh+4}' stroke='#e0f2fe' stroke-width='1.8' stroke-linecap='round'/>`;
 }
 if(ac.id==='rainbow_scarf'){
  const rb=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#a855f7'];
  const sh=dh/rb.length;
  return`<path d='M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}' stroke='#3b82f6' stroke-width='${sw}' fill='none' stroke-linecap='round'/><path d='M${x1+2} ${y1-1.5} Q${cx} ${cy-1.5} ${x2-2} ${y2-1.5}' stroke='#facc15' stroke-width='${sw*.55}' fill='none' stroke-linecap='round'/><path d='M${x1+4} ${y1-2.5} Q${cx} ${cy-2.5} ${x2-4} ${y2-2.5}' stroke='#ef4444' stroke-width='${sw*.3}' fill='none' stroke-linecap='round'/>${rb.map((c,i)=>`<rect x='${dx}' y='${dy+i*sh}' width='${dw}' height='${sh+0.6}' rx='1' fill='${c}'/>`).join('')}`;
 }
 if(ac.id==='royal_boa'){
  let s='';
  for(let t=0;t<=1;t+=0.125){
   const px=(1-t)*(1-t)*x1+2*(1-t)*t*cx+t*t*x2;
   const py=(1-t)*(1-t)*y1+2*(1-t)*t*cy+t*t*y2;
   s+=`<circle cx='${px}' cy='${py}' r='${sw*.58}' fill='${t*8%2<1?ac.col:ac.hi}'/>`;
  }
  for(let yy=dy+3;yy<=dy+dh;yy+=6){
   s+=`<circle cx='${dx+dw*.45}' cy='${yy}' r='${dw*.58}' fill='${yy%12<6?ac.col:ac.hi}'/>`;
  }
  s+=`<polygon class='av-spark' points='${cx},${cy-3} ${cx+1.3},${cy-.8} ${cx+3.8},${cy} ${cx+1.3},${cy+.8} ${cx},${cy+3} ${cx-1.3},${cy+.8} ${cx-3.8},${cy} ${cx-1.3},${cy-.8}' fill='#fef08a'/>`;
  s+=`<circle cx='${dx+dw*.5}' cy='${dy+12}' r='1.8' fill='#fef08a'/>`;
  return s;
 }
 return'';
}

function drawNeckAcc(ac,mode){
 if(!ac)return'';
 const H=mode==='H',P=mode==='P';
 if(ac.id==='scarf'||ac.id==='blue_scarf'||ac.id==='rainbow_scarf'||ac.id==='royal_boa'){
  if(P)return drawScarfShape(ac,84,104,104,113,125,104,10.5,110,107,11,22);
  if(H)return drawScarfShape(ac,100,103,118,111,136,103,10,118,106,11,23);
  return drawScarfShape(ac,84,97,120,107,156,97,11,132,101,12,25);
 }
 const xs=P?[88,95,103,111,119]:H?[104,111,119,127,134]:[92,101,110,120,130,139,148];
 const baseY=P?106:H?106:100,sag=P?6:H?5:7,px=P?103:H?120:120,py=P?116:H?115:112;
 const n=xs.length-1;
 if(ac.id==='neck'){
  return xs.map((x,i)=>`<circle cx='${x}' cy='${baseY+Math.sin(i/n*Math.PI)*sag}' r='3.2' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='${px}' cy='${py}' r='4.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.1'/>`;
 }
 if(ac.id==='flower_lei'){
  const fc=['#ff6b9d','#ffd166','#38bdf8','#a855f7','#4ade80'];
  return xs.map((x,i)=>{
   const yy=baseY+Math.sin(i/n*Math.PI)*sag,col=fc[i%fc.length];
   return`<g transform='translate(${x},${yy})'><circle cx='-2' cy='-1.5' r='2.4' fill='${col}'/><circle cx='2' cy='-1.5' r='2.4' fill='${col}'/><circle cx='-2' cy='1.8' r='2.4' fill='${col}'/><circle cx='2' cy='1.8' r='2.4' fill='${col}'/><circle cx='0' cy='0' r='1.7' fill='#fff'/></g>`;
  }).join('');
 }
 if(ac.id==='heart_necklace'){
  return`<path d='M${xs[0]} ${baseY} Q${px} ${py+3} ${xs[n]} ${baseY}' fill='none' stroke='#f59e0b' stroke-width='2' stroke-linecap='round'/><path d='M${px} ${py-2} C${px-3} ${py-6} ${px-8} ${py-3.5} ${px-8} ${py+.5} C${px-8} ${py+4.5} ${px} ${py+8.5} ${px} ${py+8.5} C${px} ${py+8.5} ${px+8} ${py+4.5} ${px+8} ${py+.5} C${px+8} ${py-3.5} ${px+3} ${py-6} ${px} ${py-2} Z' fill='#ec4899' stroke='#9d174d' stroke-width='1.1'/><circle cx='${px-3}' cy='${py-.5}' r='1.3' fill='#fbcfe8'/>`;
 }
 if(ac.id==='star_collar'){
  return`<path d='M${xs[0]} ${baseY} Q${px} ${py+2} ${xs[n]} ${baseY}' fill='none' stroke='#cbd5e1' stroke-width='2.2' stroke-linecap='round'/>`+xs.map((x,i)=>{
   const yy=baseY+Math.sin(i/n*Math.PI)*sag;
   return`<polygon points='${x},${yy-3.2} ${x+2.6},${yy} ${x},${yy+3.2} ${x-2.6},${yy}' fill='#e0f2fe' stroke='#0284c7' stroke-width='.9'/>`;
  }).join('')+`<polygon points='${px},${py-5} ${px+5.5},${py+1} ${px},${py+7} ${px-5.5},${py+1}' fill='#22d3ee' stroke='#ffd166' stroke-width='1.4'/><circle cx='${px-1.2}' cy='${py-.5}' r='1.3' fill='#fff'/>`;
 }
 return'';
}

function drawGlassesShape(ac,lx,ly,lw,lh,rx,ry,rw,rh,bx1,by1,bx2,by2,temple){
 const lcx=lx+lw/2,lcy=ly+lh/2,rcx=rx+rw/2,rcy=ry+rh/2;
 let s=temple?`<path d='M${lx} ${ly+6} L${lx-8} ${ly+1}' stroke='${ac.col}' stroke-width='2.5' stroke-linecap='round'/>`:'';
 if(ac.id==='shades'){
  s+=`<rect x='${lx}' y='${ly}' width='${lw}' height='${lh}' rx='6.5' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.4'/><rect x='${rx}' y='${ry}' width='${rw}' height='${rh}' rx='6.5' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.4'/><line x1='${bx1}' y1='${by1}' x2='${bx2}' y2='${by2}' stroke='${ac.col}' stroke-width='2.8'/><line x1='${lx+4}' y1='${ly+4}' x2='${lx+8}' y2='${ly+12}' stroke='#fff' stroke-width='1.8' opacity='.55'/><line x1='${rx+4}' y1='${ry+4}' x2='${rx+8}' y2='${ry+12}' stroke='#fff' stroke-width='1.8' opacity='.55'/><circle cx='${lx+2}' cy='${ly+2}' r='2.3' fill='#ffd166'/><circle cx='${rx+rw-2}' cy='${ry+2}' r='2.3' fill='#ffd166'/>`;
 }else if(ac.id==='round_glasses'){
  const lr=Math.min(lw,lh)*0.55,rr=Math.min(rw,rh)*0.55;
  s+=`<circle cx='${lcx}' cy='${lcy}' r='${lr}' fill='rgba(224,242,254,.42)' stroke='${ac.col}' stroke-width='2.4'/><circle cx='${rcx}' cy='${rcy}' r='${rr}' fill='rgba(224,242,254,.42)' stroke='${ac.col}' stroke-width='2.4'/><path d='M${lcx+lr} ${lcy-1} Q${(bx1+bx2)/2} ${by1-4} ${rcx-rr} ${rcy-1}' fill='none' stroke='${ac.col}' stroke-width='2.4'/><path d='M${lcx-4} ${lcy-4} A5 5 0 0 1 ${lcx+1} ${lcy-6}' fill='none' stroke='#fff' stroke-width='1.7' stroke-linecap='round'/><path d='M${rcx-4} ${rcy-4} A5 5 0 0 1 ${rcx+1} ${rcy-6}' fill='none' stroke='#fff' stroke-width='1.7' stroke-linecap='round'/>`;
 }else if(ac.id==='heart_glasses'){
  const heart=(cx,cy,sx,sy)=>`M${cx} ${cy-3*sy} C${cx-4*sx} ${cy-9.5*sy} ${cx-12.5*sx} ${cy-7*sy} ${cx-12.5*sx} ${cy-1*sy} C${cx-12.5*sx} ${cy+5*sy} ${cx} ${cy+10.5*sy} ${cx} ${cy+10.5*sy} C${cx} ${cy+10.5*sy} ${cx+12.5*sx} ${cy+5*sy} ${cx+12.5*sx} ${cy-1*sy} C${cx+12.5*sx} ${cy-7*sy} ${cx+4*sx} ${cy-9.5*sy} ${cx} ${cy-3*sy} Z`;
  s+=`<path d='${heart(lcx,lcy,lw/24,lh/18)}' fill='rgba(253,164,175,.72)' stroke='${ac.col}' stroke-width='2.2'/><path d='${heart(rcx,rcy,rw/24,rh/18)}' fill='rgba(253,164,175,.72)' stroke='${ac.col}' stroke-width='2.2'/><line x1='${bx1}' y1='${by1-1}' x2='${bx2}' y2='${by2-1}' stroke='${ac.col}' stroke-width='2.6'/><circle cx='${lcx-4}' cy='${lcy-3}' r='1.7' fill='#fff' opacity='.75'/><circle cx='${rcx-4}' cy='${rcy-3}' r='1.7' fill='#fff' opacity='.75'/>`;
 }else if(ac.id==='aviator_glasses'){
  const av=(x,y,w,h)=>`M${x+2} ${y+1} H${x+w-2} Q${x+w+1} ${y+h*.65} ${x+w*.65} ${y+h+1} Q${x+w*.25} ${y+h+1} ${x} ${y+h*.55} Z`;
  s+=`<path d='${av(lx,ly,lw,lh)}' fill='rgba(2,132,199,.78)' stroke='${ac.col}' stroke-width='2.2' stroke-linejoin='round'/><path d='${av(rx,ry,rw,rh)}' fill='rgba(2,132,199,.78)' stroke='${ac.col}' stroke-width='2.2' stroke-linejoin='round'/><line x1='${bx1-1}' y1='${ly+2}' x2='${bx2+1}' y2='${ry+2}' stroke='${ac.col}' stroke-width='2.2'/><line x1='${bx1}' y1='${by1}' x2='${bx2}' y2='${by2}' stroke='${ac.col}' stroke-width='1.8'/><line x1='${lx+4}' y1='${ly+4}' x2='${lx+9}' y2='${ly+12}' stroke='#e0f2fe' stroke-width='1.8' opacity='.7'/>`;
 }else if(ac.id==='cyber_visor'){
  const xL=lx-2,xR=rx+rw+2,yT=Math.min(ly,ry)-1,yB=Math.max(ly+lh,ry+rh)+1,mid=(xL+xR)/2;
  s+=`<path d='M${xL} ${yT+3} Q${mid} ${yT-2} ${xR} ${yT+3} L${xR-2} ${yB-2} Q${mid+8} ${yB+2} ${mid} ${yB-3} Q${mid-8} ${yB+2} ${xL+2} ${yB-2} Z' fill='rgba(126,34,206,.82)' stroke='#22d3ee' stroke-width='2.3' stroke-linejoin='round'/><path d='M${xL+3} ${yT+3} Q${mid} ${yT} ${xR-3} ${yT+3}' fill='none' stroke='#fef08a' stroke-width='1.6' stroke-linecap='round'/><line x1='${lx+5}' y1='${yT+4}' x2='${lx+13}' y2='${yB-4}' stroke='#a5f3fc' stroke-width='2.2' opacity='.75'/>`;
 }
 return s;
}

function drawHeadAcc(ac,mode){
 if(!ac)return'';
 const H=mode==='H',P=mode==='P';
 if(ac.id==='mustache')return drawMustache(P?98:H?151:120,P?87.5:H?79.5:81,P?0.82:H?0.72:0.92);
 if(ac.id==='beard'){
  if(P)return`<path d='M78 88 Q98 124 120 89 Q110 97 98 94 Q86 97 78 88 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M84 87 Q91 82 98 88 Q106 82 113 87 Q106 93 98 90 Q91 93 84 87 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
  if(H)return`<path d='M132 85 Q147 112 162 85 Q151 90 132 85 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/><path d='M137 80 Q147 77 157 81 Q151 86 137 80 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1'/>`;
  return`<path d='M98 83 Q120 120 142 83 Q131 92 120 88 Q109 92 98 83 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M104 82 Q112 76 120 82 Q128 76 136 82 Q128 88 120 85 Q112 88 104 82 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
 }
 if(P)return drawGlassesShape(ac,74,63,22,16,106,64,24,17,96,70,106,70,0);
 if(H)return drawGlassesShape(ac,110,57,22,17,136,56,18,16,132,63,136,63,1);
 return drawGlassesShape(ac,82,58,24,17,134,58,24,17,106,66,134,66,0);
}

/* --- HANDHÅLLNA PRYLAR --- */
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
 if(ac.id==='snail'){
  inner=`<ellipse cx='0' cy='21' rx='20' ry='4.2' fill='rgba(15,23,42,.2)'/>
   <path d='M-19 18 Q-12 12 2 12 Q8 2 14 2 Q20 2 20 9 Q20 16 12 18 Q-4 20 -19 18 Z' fill='#f3d5b5' stroke='#9c6644' stroke-width='1.4' stroke-linejoin='round'/>
   <path d='M-18 18 Q-12 20 -6 18 Q0 20 6 18 Q12 20 17 18' fill='none' stroke='#d4a373' stroke-width='1.3' stroke-linecap='round'/>
   <path d='M11 3 Q9 -6 8 -9' fill='none' stroke='#9c6644' stroke-width='1.8' stroke-linecap='round'/>
   <path d='M16 3 Q18 -6 19 -9' fill='none' stroke='#9c6644' stroke-width='1.8' stroke-linecap='round'/>
   <circle cx='8' cy='-10' r='2.8' fill='#fff' stroke='#9c6644' stroke-width='1.1'/><circle cx='8.4' cy='-10' r='1.4' fill='#1e1b4b'/>
   <circle cx='19' cy='-10' r='2.8' fill='#fff' stroke='#9c6644' stroke-width='1.1'/><circle cx='19.4' cy='-10' r='1.4' fill='#1e1b4b'/>
   <ellipse cx='15' cy='9' rx='2.4' ry='1.4' fill='#f7968b' opacity='.85'/>
   <path d='M12 11 Q14.5 13 17 11' fill='none' stroke='#6e380a' stroke-width='1.3' stroke-linecap='round'/>
   <circle cx='-3' cy='4' r='13.5' fill='#b5651d' stroke='#6e380a' stroke-width='1.5'/>
   <path d='M-11 -3 A10 10 0 0 1 4 -5' fill='none' stroke='#f5d0a9' stroke-width='2.2' stroke-linecap='round' opacity='.7'/>
   <path d='M-3 4 C-3 1.5 0 1 1 3.5 C2 6.5 -2 9 -5.5 7 C-9.5 4.5 -9 -2 -4 -5 C1.5 -8 8 -4 8 3' fill='none' stroke='#6e380a' stroke-width='1.6' stroke-linecap='round'/>
   <text x='-14' y='-13' font-size='8.5' font-weight='700' fill='#6e380a' opacity='.8'>zZz</text>`;
 }else if(ac.id==='hamsters'){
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
   <ellipse cx='2.2' cy='7.5' rx='3.8' ry='2.6' transform='rotate(12 2.2 7.5)' fill='#fbcfe8' stroke='#9c562c' stroke-width='1.1'/>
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
  else if(i.id==='scarf'||i.id==='blue_scarf'||i.id==='rainbow_scarf'||i.id==='royal_boa')s+=drawScarfShape(i,12,15,32,17,52,15,10,34,16,12,24);
  else if(i.id==='shades'||i.id==='round_glasses'||i.id==='heart_glasses'||i.id==='aviator_glasses'||i.id==='cyber_visor')s+=drawGlassesShape(i,8,15,20,16,36,15,20,16,28,21,36,21,0);
  else if(i.id==='neck')s+=[14,20,26,32,38,44,50].map((x,k)=>`<circle cx='${x}' cy='${14+Math.sin(k/6*Math.PI)*12}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1.1'/>`).join('')+`<circle cx='32' cy='31' r='5.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.2'/>`;
  else if(i.id==='flower_lei'){
   const fc=['#ff6b9d','#ffd166','#38bdf8','#a855f7','#4ade80'];
   s+=[14,23,32,41,50].map((x,k)=>{
    const y=15+Math.sin(k/4*Math.PI)*12,col=fc[k%fc.length];
    return`<g transform='translate(${x},${y})'><circle cx='-2.4' cy='-2' r='2.8' fill='${col}'/><circle cx='2.4' cy='-2' r='2.8' fill='${col}'/><circle cx='-2.4' cy='2.2' r='2.8' fill='${col}'/><circle cx='2.4' cy='2.2' r='2.8' fill='${col}'/><circle cx='0' cy='0' r='2' fill='#fff'/></g>`;
   }).join('');
  }else if(i.id==='heart_necklace'){
   s+=`<path d='M12 13 Q32 32 52 13' fill='none' stroke='#f59e0b' stroke-width='2.4' stroke-linecap='round'/><path d='M32 23 C28.5 18 22 21 22 26 C22 31 32 37 32 37 C32 37 42 31 42 26 C42 21 35.5 18 32 23 Z' fill='#ec4899' stroke='#9d174d' stroke-width='1.3'/><circle cx='28.5' cy='24.5' r='1.6' fill='#fbcfe8'/>`;
  }else if(i.id==='star_collar'){
   s+=`<path d='M12 13 Q32 30 52 13' fill='none' stroke='#cbd5e1' stroke-width='2.4' stroke-linecap='round'/>`+[16,24,32,40,48].map((x,k)=>{
    const y=15+Math.sin(k/4*Math.PI)*10;
    return`<polygon points='${x},${y-3.6} ${x+3},${y} ${x},${y+3.6} ${x-3},${y}' fill='#e0f2fe' stroke='#0284c7' stroke-width='1'/>`;
   }).join('')+`<polygon points='32,22 39,29 32,36 25,29' fill='#22d3ee' stroke='#ffd166' stroke-width='1.6'/>`;
  }else s+=`<path d='M30 24 Q10 6 14 26 Q10 40 28 34 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><path d='M34 24 Q54 6 50 26 Q54 40 36 34 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/>`;
 }
 return s+'</svg>'}
