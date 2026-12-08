(function(){
const st=document.createElement('style');
st.textContent=`
.av-ear-l{transform-box:fill-box;transform-origin:85% 85%;animation:avEarL 3.8s ease-in-out infinite}
.av-ear-r{transform-box:fill-box;transform-origin:15% 85%;animation:avEarR 3.8s ease-in-out infinite}
.av-tail-p{transform-box:fill-box;transform-origin:16% 88%;animation:avTailP 3.1s ease-in-out infinite}
.av-tail-p-ok{transform-box:fill-box;transform-origin:16% 88%;animation:avTailPOk .26s ease-in-out infinite}
.av-tail-ok{transform-box:fill-box;transform-origin:85% 25%;animation:avTailOk .28s ease-in-out infinite}
.av-hold{transform-box:fill-box;transform-origin:50% 78%;animation:avHold 3.2s ease-in-out infinite}
.av-hold-h{transform-box:fill-box;transform-origin:18% 85%;animation:avHold 3.2s ease-in-out infinite}
.av-hold-ok{transform-box:fill-box;transform-origin:50% 82%;animation:avHoldOk .38s ease-in-out infinite}
.av-hold-h-ok{transform-box:fill-box;transform-origin:18% 85%;animation:avHoldHOk .38s ease-in-out infinite}
.av-head-think{transform-box:fill-box;transform-origin:50% 85%;animation:avHeadThink .85s ease-in-out}
.av-spark{transform-box:fill-box;transform-origin:50% 50%;animation:avSpark .75s ease-in-out infinite}
.sc-cloud{animation:avCloud 12s ease-in-out infinite}
.sc-snow{animation:avSnow 4.8s linear infinite}
.sc-twinkle{transform-box:fill-box;transform-origin:50% 50%;animation:avTwinkle 2.6s ease-in-out infinite}
.sc-wave{animation:avWave 3.4s ease-in-out infinite}
@keyframes avEarL{0%,100%{transform:rotate(0deg)}42%{transform:rotate(-4deg)}52%{transform:rotate(2deg)}88%{transform:rotate(-2deg)}}
@keyframes avEarR{0%,100%{transform:rotate(0deg)}42%{transform:rotate(4deg)}52%{transform:rotate(-2deg)}88%{transform:rotate(2deg)}}
@keyframes avTailP{0%,100%{transform:rotate(0deg)}50%{transform:rotate(8deg)}}
@keyframes avTailPOk{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(15deg)}}
@keyframes avTailOk{0%,100%{transform:rotate(-11deg)}50%{transform:rotate(11deg)}}
@keyframes avHold{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
@keyframes avHoldOk{0%,100%{transform:rotate(-13deg) translateY(0)}50%{transform:rotate(15deg) translateY(-4px)}}
@keyframes avHoldHOk{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(12deg)}}
@keyframes avHeadThink{0%,100%{transform:rotate(0deg)}35%{transform:rotate(-7deg)}70%{transform:rotate(4deg)}}
@keyframes avSpark{0%,100%{transform:scale(.55) rotate(0deg);opacity:.35}50%{transform:scale(1.2) rotate(25deg);opacity:1}}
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
{id:'wizard',slot:'hat',n:'Trollkarlshatt',c:25,col:'#6c4ab6',hi:'#9d7ce6',sh:'#3f2578'},
{id:'top',slot:'hat',n:'Hög hatt',c:30,col:'#2b2d42',hi:'#55597d',sh:'#141521'},
{id:'lucia',slot:'hat',n:'Luciakrona',c:32,col:'#2e9e5b',hi:'#82e0ad',sh:'#1b5e36'},
{id:'unicorn',slot:'hat',n:'Enhörningshorn',c:40,col:'#ffd166',hi:'#fff5cc',sh:'#d99b1e'},
{id:'crown',slot:'hat',n:'Guldkrona',c:55,col:'#f4b400',hi:'#ffe680',sh:'#b37b00'},
{id:'pskirt',slot:'skirt',n:'Lila kjol',c:15,col:'#a066d3',hi:'#c99bf2',sh:'#6d399c'},
{id:'gskirt',slot:'skirt',n:'Grön kjol',c:15,col:'#4caf7a',hi:'#82e0ad',sh:'#2b7a50'},
{id:'mariniere',slot:'skirt',n:'Randig fransk tröja',c:24,col:'#ffffff',hi:'#60a5fa',sh:'#1e3a8a'},
{id:'santa_suit',slot:'skirt',n:'Tomtedräkt',c:26,col:'#dc2626',hi:'#f87171',sh:'#991b1b'},
{id:'cape',slot:'skirt',n:'Superhjältemantel',c:28,col:'#e63946',hi:'#ff7580',sh:'#9e1924'},
{id:'sskirt',slot:'skirt',n:'Stjärnkjol',c:35,col:'#2b3a8c',hi:'#5568cf',sh:'#182154'},
{id:'rbow',slot:'skirt',n:'Regnbågsklänning',c:45,col:'#ff7b54',hi:'#ffd166',sh:'#a066d3'},
{id:'royal',slot:'skirt',n:'Kunglig mantel',c:60,col:'#9b1d48',hi:'#d64575',sh:'#5e0d29'},
{id:'pshoe',slot:'shoes',n:'Rosa skor',c:12,col:'#ff7eb3',hi:'#ffb8d6',sh:'#c7467b'},
{id:'bshoe',slot:'shoes',n:'Blå skor',c:12,col:'#4a90e2',hi:'#8cc2ff',sh:'#275c9c'},
{id:'boot',slot:'shoes',n:'Gummistövlar',c:20,col:'#e5645a',hi:'#ff9b94',sh:'#a6352d'},
{id:'glitter',slot:'shoes',n:'Glitterskor',c:30,col:'#e056fd',hi:'#f8a5ff',sh:'#9c27b0'},
{id:'skate',slot:'shoes',n:'Rullskridskor',c:42,col:'#38ada9',hi:'#82e8e4',sh:'#1e6e6b'},
{id:'scarf',slot:'acc',n:'Randig halsduk',c:14,col:'#ef6f9a',hi:'#ffa3c2',sh:'#b53b64'},
{id:'mustache',slot:'acc',n:'Fransk mustasch',c:16,col:'#3b2314',hi:'#7c4d2b',sh:'#1f1209'},
{id:'beard',slot:'acc',n:'Tomteskägg',c:18,col:'#ffffff',hi:'#f8fafc',sh:'#cbd5e1'},
{id:'shades',slot:'acc',n:'Stjärnglasögon',c:22,col:'#ff5e9c',hi:'#ff9ec4',sh:'#bd2b64'},
{id:'neck',slot:'acc',n:'Pärlhalsband',c:28,col:'#fff5e4',hi:'#ffffff',sh:'#d6bfa3'},
{id:'wing',slot:'acc',n:'Älvavingar',c:50,col:'#a8edea',hi:'#e8ffff',sh:'#5cc8b9'},
{id:'gingerbread',slot:'hand',n:'Pepparkaka',c:15,col:'#b5651d',hi:'#d98a3c',sh:'#6e380a'},
{id:'apple',slot:'hand',n:'Rött äpple',c:15,col:'#ef4444',hi:'#fca5a5',sh:'#991b1b'},
{id:'pencil',slot:'hand',n:'Blyertspenna',c:18,col:'#facc15',hi:'#fef08a',sh:'#ca8a04'},
{id:'baguette',slot:'hand',n:'Baguette',c:20,col:'#e09f3e',hi:'#f7d08a',sh:'#9e5a14'},
{id:'candycane',slot:'hand',n:'Polkagris',c:22,col:'#ef4444',hi:'#ffffff',sh:'#991b1b'},
{id:'brush',slot:'hand',n:'Målarpensel',c:22,col:'#2ec4b6',hi:'#a8f5ee',sh:'#1b5e36'},
{id:'book',slot:'hand',n:'Stjärnbok',c:26,col:'#2f8f83',hi:'#82e0ad',sh:'#1b5e36'},
{id:'magnifier',slot:'hand',n:'Förstoringsglas',c:32,col:'#d97706',hi:'#e0f2fe',sh:'#78350f'},
{id:'wand',slot:'hand',n:'Trollspö',c:38,col:'#ffd166',hi:'#fff2b2',sh:'#c98a00'}];

let UID=0,avAnim='',avHeart=0;
function petAv(){avAnim='pet';avHeart++;render();setTimeout(()=>{if(avAnim==='pet'){avAnim='';render()}},700)}
function setAvAnim(a,ms=900){avAnim=a;setTimeout(()=>{if(avAnim===a){avAnim='';render()}},ms)}

/* --- HATTAR --- */
function drawHat(h,hx,hy,H,th=0){if(!h)return'';const c=h.col,hi=h.hi,sh=h.sh;
 if(h.id==='beret'){const rw=th?23:H?22:28,dx=th?4:H?-4:4;
  return`<g transform='rotate(${H?-12:7} ${hx} ${hy-4})'><ellipse cx='${hx}' cy='${hy-1.5}' rx='${rw-6}' ry='3.8' fill='${sh}'/><ellipse cx='${hx+dx}' cy='${hy-7.5}' rx='${rw}' ry='10.5' fill='${c}' stroke='${sh}' stroke-width='1.5'/><path d='M${hx+dx-rw+6} ${hy-10.5} Q${hx+dx} ${hy-17} ${hx+dx+rw-8} ${hy-10.5}' stroke='${hi}' stroke-width='2.8' fill='none' opacity='.55' stroke-linecap='round'/><path d='M${hx+dx} ${hy-18} Q${hx+dx+2} ${hy-23} ${hx+dx+5} ${hy-22}' stroke='${sh}' stroke-width='2.4' fill='none' stroke-linecap='round'/></g>`}
 if(h.id==='santa_hat'){const bw=th?22:H?21:27,dx=H?-26:27;
  return`<g><path d='M${hx-bw+2} ${hy-2} Q${hx} ${hy-28} ${hx+dx} ${hy-13} Q${hx+dx*.55} ${hy-2} ${hx+bw-2} ${hy-2} Z' fill='${c}' stroke='${sh}' stroke-width='1.5'/><path d='M${hx-bw+8} ${hy-6} Q${hx} ${hy-23} ${hx+dx*.65} ${hy-13}' stroke='${hi}' stroke-width='3' fill='none' opacity='.55' stroke-linecap='round'/><rect x='${hx-bw}' y='${hy-6}' width='${bw*2}' height='8.5' rx='4.2' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/><circle cx='${hx+dx}' cy='${hy-12}' r='6.2' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/></g>`}
 if(h.id==='lucia'){const rw=th?22:H?20:26,xs=th?[-14,-5,5,14]:H?[-13,-4,4,13]:[-18,-6,6,18];
  let s=`<g><ellipse cx='${hx}' cy='${hy-1}' rx='${rw}' ry='5.2' fill='${c}' stroke='${sh}' stroke-width='1.5'/><ellipse cx='${hx}' cy='${hy-2}' rx='${rw-4}' ry='2.8' fill='${hi}' opacity='.45'/>`;
  xs.forEach(dx=>{const cx=hx+dx;s+=`<circle cx='${cx-3}' cy='${hy+1}' r='2' fill='#e63946'/><rect x='${cx-2.1}' y='${hy-16}' width='4.2' height='14' rx='1.5' fill='#fff' stroke='#cbd5e1' stroke-width='.9'/><ellipse class='dot-flame' cx='${cx}' cy='${hy-20}' rx='2.3' ry='4' fill='#ff9f1c'/><ellipse cx='${cx}' cy='${hy-19.5}' rx='1.1' ry='2.2' fill='#fff3b0'/>`});
  return s+'</g>'}
 if(h.id==='mandarin')return`<g><ellipse cx='${hx}' cy='${hy}' rx='9' ry='2.5' fill='rgba(0,0,0,.22)'/><circle cx='${hx}' cy='${hy-9}' r='10' fill='${c}' stroke='${sh}' stroke-width='1.2'/><circle cx='${hx-3}' cy='${hy-12}' r='4' fill='${hi}' opacity='.75'/><circle cx='${hx+3}' cy='${hy-6}' r='.8' fill='${sh}'/><circle cx='${hx-4}' cy='${hy-5}' r='.8' fill='${sh}'/><path d='M${hx} ${hy-18.5} Q${hx+2} ${hy-23.5} ${hx+5} ${hy-22.5}' stroke='#4a7c2c' stroke-width='2' fill='none' stroke-linecap='round'/><ellipse cx='${hx+6}' cy='${hy-19.5}' rx='6.2' ry='2.8' transform='rotate(-22 ${hx+6} ${hy-19.5})' fill='#2ec4b6' stroke='#1b8a7e' stroke-width='1'/></g>`;
 if(h.id==='bow'){const bx=hx+(th?0:H?8:16),by=hy-(th?6:1);return`<g transform='translate(${bx},${by})'><path d='M0 0 L-14-8 Q-18 0 -14 8 Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/><path d='M0 0 L14-8 Q18 0 14 8 Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/><path d='M-4 -2 L-11 -4 M-4 2 L-11 4 M4 -2 L11 -4 M4 2 L11 4' stroke='${sh}' stroke-width='1.2' opacity='.65'/><rect x='-4.2' y='-4.8' width='8.4' height='9.6' rx='3.8' fill='${hi}' stroke='${sh}' stroke-width='1.2'/></g>`}
 if(h.id==='straw'){const rw=th?28:H?31:36;return`<g><ellipse cx='${hx}' cy='${hy+2}' rx='${rw}' ry='6' fill='rgba(0,0,0,.18)'/><ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='7' fill='${c}' stroke='${sh}' stroke-width='1.3'/><path d='M${hx-17} ${hy} Q${hx} ${hy-25} ${hx+17} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.3'/><path d='M${hx-13} ${hy-4} Q${hx} ${hy-19} ${hx+13} ${hy-4}' fill='none' stroke='${hi}' stroke-width='2.8' opacity='.7'/><path d='M${hx-16} ${hy-4.5} Q${hx} ${hy-1.5} ${hx+16} ${hy-4.5}' stroke='#ef6f9a' stroke-width='4.2' fill='none'/><circle cx='${hx+11}' cy='${hy-3.5}' r='3.3' fill='#ff9ebb'/></g>`}
 if(h.id==='wizard'){const rw=th?28:H?30:35;return`<g><ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='6.5' fill='${c}' stroke='${sh}' stroke-width='1.4'/><path d='M${hx-18} ${hy} L${hx+4} ${hy-30} Q${hx+10} ${hy-22} ${hx+18} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.4'/><path d='M${hx-10} ${hy-2} L${hx+2} ${hy-22}' stroke='${hi}' stroke-width='2.8' opacity='.5' stroke-linecap='round'/><path d='M${hx-15} ${hy-3} Q${hx} ${hy} ${hx+15} ${hy-3}' stroke='#ffd166' stroke-width='3.2' fill='none'/><polygon points='${hx-3},${hy-14} ${hx-1},${hy-10} ${hx+3},${hy-10} ${hx},${hy-7} ${hx+1},${hy-3} ${hx-3},${hy-6} ${hx-7},${hy-3} ${hx-6},${hy-7} ${hx-9},${hy-10} ${hx-5},${hy-10}' fill='#ffd166'/><circle cx='${hx+6}' cy='${hy-16}' r='1.8' fill='#ffd166'/></g>`}
 if(h.id==='unicorn')return`<g><polygon points='${hx-7},${hy} ${hx+7},${hy} ${hx},${hy-28}' fill='${c}' stroke='${sh}' stroke-width='1.4'/><polygon points='${hx-4},${hy-2} ${hx},${hy-2} ${hx},${hy-24}' fill='${hi}' opacity='.75'/><path d='M${hx-5} ${hy-8} L${hx+5} ${hy-11} M${hx-4} ${hy-15} L${hx+4} ${hy-18} M${hx-2} ${hy-21} L${hx+2} ${hy-23}' stroke='#ef6f9a' stroke-width='2' stroke-linecap='round'/><circle cx='${hx-11}' cy='${hy}' r='4.5' fill='#ef6f9a' stroke='#b83b66' stroke-width='1'/><circle cx='${hx}' cy='${hy+1}' r='4.6' fill='#ffd166' stroke='#c98a00' stroke-width='1'/><circle cx='${hx+11}' cy='${hy}' r='4.5' fill='#a066d3' stroke='#6d399c' stroke-width='1'/><circle cx='${hx}' cy='${hy+1}' r='1.8' fill='#fff'/></g>`;
 if(h.id==='crown')return`<g><polygon points='${hx-18},${hy} ${hx-14},${hy-14} ${hx-7},${hy-7} ${hx},${hy-18} ${hx+7},${hy-7} ${hx+14},${hy-14} ${hx+18},${hy}' fill='${sh}'/><polygon points='${hx-20},${hy} ${hx-21},${hy-16} ${hx-10},${hy-6.5} ${hx},${hy-21} ${hx+10},${hy-6.5} ${hx+21},${hy-16} ${hx+20},${hy}' fill='${c}' stroke='${sh}' stroke-width='1.5' stroke-linejoin='round'/><polygon points='${hx-17},${hy-2} ${hx-18},${hy-13} ${hx-10},${hy-5} ${hx},${hy-17} ${hx},${hy-2}' fill='${hi}' opacity='.55'/><circle cx='${hx-21}' cy='${hy-17}' r='2.2' fill='${hi}'/><circle cx='${hx}' cy='${hy-22}' r='2.6' fill='${hi}'/><circle cx='${hx+21}' cy='${hy-17}' r='2.2' fill='${hi}'/><circle cx='${hx-10}' cy='${hy-4.5}' r='2.5' fill='#e63946' stroke='#fff' stroke-width='.8'/><circle cx='${hx}' cy='${hy-6}' r='3' fill='#4a90e2' stroke='#fff' stroke-width='.8'/><circle cx='${hx+10}' cy='${hy-4.5}' r='2.5' fill='#2e9e5b' stroke='#fff' stroke-width='.8'/></g>`;
 return`<g><rect x='${hx-13}' y='${hy-25}' width='26' height='25' rx='3' fill='${c}' stroke='${sh}' stroke-width='1.4'/><rect x='${hx-9}' y='${hy-23}' width='6' height='21' rx='2' fill='${hi}' opacity='.45'/><ellipse cx='${hx}' cy='${hy-25}' rx='13' ry='3.1' fill='${hi}' stroke='${sh}' stroke-width='1.2'/><ellipse cx='${hx}' cy='${hy-1}' rx='21' ry='4.8' fill='${c}' stroke='${sh}' stroke-width='1.4'/><rect x='${hx-13}' y='${hy-6}' width='26' height='4' fill='#ffd166'/></g>`}

/* --- SIDOSTÄLLDA SKOR --- */
function drawShoeSide(sh,x,y,ang=0,dir=1){if(!sh)return'';const c=sh.col,hi=sh.hi,shc=sh.sh;
 let s=`<g transform='translate(${x},${y}) scale(${dir},1) rotate(${ang})'>`;
 if(sh.id==='boot'){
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
function drawPencil(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-4.5' y='-14' width='9' height='26' rx='1.5' fill='#facc15' stroke='#a16207' stroke-width='1.4'/><line x1='-1.5' y1='-13' x2='-1.5' y2='11' stroke='#fef08a' stroke-width='1.6'/><polygon points='-4.5,-14 4.5,-14 0,-24' fill='#fde68a' stroke='#a16207' stroke-width='1.3' stroke-linejoin='round'/><polygon points='-1.8,-20 1.8,-20 0,-24' fill='#1e293b'/><rect x='-4.5' y='12' width='9' height='4' fill='#cbd5e1' stroke='#475569' stroke-width='1.2'/><path d='M-4.5 16 H4.5 V20 A3 3 0 0 1 -4.5 20 Z' fill='#f472b6' stroke='#be185d' stroke-width='1.3'/></g>`}
function drawBrush(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><path d='M-2.2 22 L-3.8 -4 H3.8 L2.2 22 Z' fill='#b5651d' stroke='#6e380a' stroke-width='1.3'/><rect x='-4.2' y='-10' width='8.4' height='6' rx='1' fill='#cbd5e1' stroke='#475569' stroke-width='1.2'/><path d='M-4.2 -10 Q-5 -18 0 -24 Q5 -18 4.2 -10 Z' fill='#2ec4b6' stroke='#1b5e36' stroke-width='1.3'/><path d='M-2 -12 Q-1 -17 0 -20' stroke='#a8f5ee' stroke-width='1.6' fill='none' stroke-linecap='round'/></g>`}
function drawBook(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-13' y='-15' width='26' height='30' rx='3.5' fill='#2f8f83' stroke='#14302c' stroke-width='1.5'/><rect x='-13' y='-15' width='5.5' height='30' rx='2' fill='#1b5e36'/><rect x='-5' y='-12' width='15' height='24' rx='1.5' fill='#fffbeb'/><rect x='-6' y='-13' width='15' height='24' rx='1.5' fill='#2ec4b6' stroke='#14302c' stroke-width='1.2'/><polygon points='1.5,-7 3,-3 7,-3 4,-0.5 5,3.5 1.5,1 -2,3.5 -1,-0.5 -4,-3 0,-3' fill='#ffd166' stroke='#b45309' stroke-width='.9'/></g>`}
function drawMagnifier(cx,cy,sc=1,rot=0){return`<g transform='translate(${cx},${cy}) rotate(${rot}) scale(${sc})'><rect x='-3' y='3' width='6' height='18' rx='3' fill='#9a5b25' stroke='#5c3a21' stroke-width='1.4'/><circle cx='0' cy='-7' r='11.5' fill='#e0f2fe' stroke='#d97706' stroke-width='3.2'/><circle cx='0' cy='-7' r='11.5' fill='none' stroke='#78350f' stroke-width='1.2'/><path d='M-5 -11 A6 6 0 0 1 2 -14' stroke='#fff' stroke-width='2.4' fill='none' stroke-linecap='round'/></g>`}
function drawMustache(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) scale(${sc})'><path d='M0 0 C-5 -6 -15 -6 -20 -1 C-24 3 -22 9 -17 8 C-14 7 -15 3 -17 3 C-14 1 -7 4 0 3 C7 4 14 1 17 3 C15 3 14 7 17 8 C22 9 24 3 20 -1 C15 -6 5 -6 0 0 Z' fill='#3b2314' stroke='#1f1209' stroke-width='1.2' stroke-linejoin='round'/><path d='M-13 -2 Q-7 -4 -2 -1 M2 -1 Q7 -4 13 -2' stroke='#7c4d2b' stroke-width='1.3' fill='none' stroke-linecap='round'/></g>`}

function drawHoldSparkles(cx,cy){
 const sx=cx+8,sy=cy-24;
 return`<g><polygon class='av-spark' points='${sx},${sy-5} ${sx+1.6},${sy-1.6} ${sx+5},${sy} ${sx+1.6},${sy+1.6} ${sx},${sy+5} ${sx-1.6},${sy+1.6} ${sx-5},${sy} ${sx-1.6},${sy-1.6}' fill='#ffd166' stroke='#c98a00' stroke-width='.7'/><circle class='av-spark' style='animation-delay:180ms' cx='${cx+17}' cy='${cy-11}' r='2.5' fill='#ef6f9a'/><circle class='av-spark' style='animation-delay:340ms' cx='${cx-7}' cy='${cy-26}' r='2.3' fill='#2ec4b6'/></g>`;
}

function drawHeldItem(hd,cx,cy,sc=1,rot=-22,horse=0,happy=0){
 if(!hd)return'';
 let inner='';
 if(hd.id==='baguette')inner=drawBaguette(cx,cy,sc,horse?46:rot);
 else if(hd.id==='candycane')inner=drawCandyCane(cx,cy,sc,horse?38:rot+12);
 else if(hd.id==='gingerbread')inner=drawGingerbread(cx,cy,sc,horse?22:rot+16);
 else if(hd.id==='wand')inner=drawWand(cx,cy,sc,horse?44:rot+24);
 else if(hd.id==='apple')inner=drawApple(cx,cy,sc,horse?16:rot+18);
 else if(hd.id==='pencil')inner=drawPencil(cx,cy,sc,horse?44:rot+12);
 else if(hd.id==='brush')inner=drawBrush(cx,cy,sc,horse?44:rot+12);
 else if(hd.id==='book')inner=drawBook(cx,cy,sc,horse?18:rot+18);
 else if(hd.id==='magnifier')inner=drawMagnifier(cx,cy,sc,horse?40:rot+14);
 if(!inner)return'';
 const cls=horse?(happy?'av-hold-h-ok':'av-hold-h'):(happy?'av-hold-ok':'av-hold');
 return`<g class='${cls}'>${inner}${happy?drawHoldSparkles(cx,cy):''}</g>`;
}

function itemThumbSvg(i){
 let s=`<svg viewBox='0 0 64 48' width='56' height='42' role='img' aria-hidden='true'>`;
 if(i.slot==='hat')s+=drawHat(i,32,38,0,1);
 else if(i.slot==='shoes')s+=drawShoeSide(i,28,28,0,1);
 else if(i.slot==='skirt'){
  if(i.id==='mariniere')s+=`<path d='M16 10 H48 L53 38 H11 Z' fill='#fff' stroke='${i.sh}' stroke-width='1.5'/><rect x='15' y='15' width='34' height='3.5' fill='${i.sh}'/><rect x='14' y='22' width='36' height='3.5' fill='${i.sh}'/><rect x='12.5' y='29' width='39' height='3.5' fill='${i.sh}'/><path d='M25 10 Q32 16 39 10' fill='none' stroke='#ef4444' stroke-width='2.5' stroke-linecap='round'/>`;
  else if(i.id==='santa_suit')s+=`<path d='M18 10 H46 L52 38 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='29' y='10' width='6' height='28' fill='#fff'/><rect x='12' y='34' width='40' height='5' rx='2' fill='#fff'/><rect x='15' y='22' width='34' height='4.5' fill='#1e293b'/><rect x='28' y='20.5' width='8' height='7.5' rx='1.5' fill='none' stroke='#ffd166' stroke-width='2'/>`;
  else if(i.id==='cape'||i.id==='royal')s+=`<path d='M20 8 Q32 5 44 8 L52 40 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/>${i.id==='royal'?`<rect x='12' y='35' width='40' height='5' fill='#fff'/><circle cx='20' cy='37.5' r='1.3' fill='#222'/><circle cx='32' cy='37.5' r='1.3' fill='#222'/><circle cx='44' cy='37.5' r='1.3' fill='#222'/>`:`<circle cx='32' cy='10' r='3.5' fill='#ffd166'/>`}`;
  else if(i.id==='rbow')['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,k)=>{s+=`<rect x='${18-k}' y='${8+k*5.2}' width='${28+k*2}' height='5.5' rx='2' fill='${c}'/>`});
  else{s+=`<path d='M18 10 H46 L52 38 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='18' y='8' width='28' height='4.5' rx='2' fill='${i.hi}'/><path d='M25 13 L23 37 M32 13 V37 M39 13 L41 37' stroke='${i.sh}' stroke-width='1.3' opacity='.55'/>`;
   if(i.id==='sskirt')s+=`<circle cx='22' cy='27' r='2.5' fill='#ffd166'/><circle cx='34' cy='21' r='2.2' fill='#ffd166'/><circle cx='42' cy='30' r='2.5' fill='#ffd166'/>`}}
 else if(i.slot==='hand'){
  if(i.id==='baguette')s+=drawBaguette(32,24,0.85,-28);
  else if(i.id==='gingerbread')s+=drawGingerbread(32,27,1.05,0);
  else if(i.id==='apple')s+=drawApple(32,26,1.15,0);
  else if(i.id==='pencil')s+=drawPencil(32,25,0.95,24);
  else if(i.id==='brush')s+=drawBrush(32,25,0.95,24);
  else if(i.id==='book')s+=drawBook(32,24,1.05,-8);
  else if(i.id==='magnifier')s+=drawMagnifier(32,26,1.05,24);
  else if(i.id==='candycane')s+=drawCandyCane(28,25,1.05,0);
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

/* --- KLÄDER FÖR SITTANDE TREKVARTS-PAQUITO --- */
function drawPaquitoOutfit(sk,clipId){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 let s=`<g clip-path='url(#${clipId})'>`;
 if(sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt'){
  s+=`<path d='M78 134 Q108 140 144 130 L154 166 H74 Z' fill='${sk.col}'/>`;
  s+=`<path d='M78 134 Q108 140 144 130' stroke='${sk.hi}' stroke-width='4.5' fill='none'/>`;
  s+=`<path d='M96 138 L92 164 M114 138 L114 164 M132 134 L138 164' stroke='${sk.sh}' stroke-width='1.5' opacity='.45'/>`;
  if(sk.id==='sskirt')s+=[[92,150],[112,147],[132,150]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3' fill='#ffd166'/>`).join('');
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
 }else if(sk.id==='rbow'){
  ['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,i)=>{s+=`<rect x='74' y='${106+i*7.2}' width='78' height='8' fill='${c}'/>`});
 }
 return s+'</g>';
}

/* --- KROPPSMASKADE KLÄDER FÖR CAPY --- */
function drawCapyOutfit(sk,clipId){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 const yTop=105,yBot=156,isSkirt=sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt';
 let s=`<g clip-path='url(#${clipId})'>`;
 if(isSkirt){
  s+=`<path d='M62 126 Q120 132 178 126 L184 168 H56 Z' fill='${sk.col}'/>`;
  s+=`<path d='M64 126 Q120 132 176 126' stroke='${sk.hi}' stroke-width='5' fill='none'/>`;
  s+=`<path d='M64 129 Q120 135 176 129' stroke='${sk.sh}' stroke-width='1.5' fill='none' opacity='.5'/>`;
  s+=`<path d='M96 131 L92 166 M120 132 V166 M144 131 L148 166' stroke='${sk.sh}' stroke-width='1.5' opacity='.45'/>`;
  if(sk.id==='sskirt')s+=[[92,143],[120,138],[148,144],[106,152],[136,152]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3.2' fill='#ffd166'/>`).join('');
 }else if(sk.id==='mariniere'){
  s+=`<rect x='60' y='${yTop}' width='120' height='${yBot-yTop}' fill='#fff'/>`;
  for(let y=yTop+5;y<yBot;y+=8)s+=`<rect x='60' y='${y}' width='120' height='3.6' fill='${sk.sh}'/>`;
  s+=`<path d='M104 ${yTop} Q120 ${yTop+10} 136 ${yTop}' fill='none' stroke='#ef4444' stroke-width='3.2' stroke-linecap='round'/>`;
  s+=`<path d='M60 ${yBot} Q120 ${yBot+5} 180 ${yBot}' stroke='${sk.sh}' stroke-width='2' fill='none'/>`;
 }else if(sk.id==='santa_suit'){
  s+=`<rect x='60' y='${yTop}' width='120' height='${yBot-yTop+2}' fill='${sk.col}'/>`;
  s+=`<rect x='115.5' y='${yTop}' width='9' height='${yBot-yTop}' fill='#fff'/>`;
  s+=`<rect x='60' y='${yBot-5}' width='120' height='7' fill='#fff'/>`;
  s+=`<path d='M64 132 Q120 137 176 132' stroke='#1e293b' stroke-width='6.5' fill='none'/>`;
  s+=`<rect x='112.5' y='127.5' width='15' height='11' rx='2.5' fill='none' stroke='#ffd166' stroke-width='2.4'/>`;
 }else if(sk.id==='rbow'){
  const cols=['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'],step=(yBot-yTop+4)/6;
  cols.forEach((c,i)=>{s+=`<rect x='60' y='${yTop+i*step}' width='120' height='${step+1}' fill='${c}'/>`});
 }
 s+=`<ellipse cx='120' cy='136' rx='54' ry='36' fill='none' stroke='#000' stroke-width='8' opacity='.08'/>`;
 return s+'</g>';
}

/* --- HÄSTTÄCKE & MANTEL --- */
function drawHorseBlanket(sk,clipId){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 let s=`<g clip-path='url(#${clipId})'>`;
 if(sk.id==='mariniere'){
  s+=`<path d='M54 92 H124 Q134 118 122 152 H54 Z' fill='#fff'/>`;
  [101,109,117,125,133,141].forEach(y=>{s+=`<rect x='54' y='${y}' width='76' height='3.8' fill='${sk.sh}'/>`});
  s+=`<path d='M124 92 Q134 118 122 152' fill='none' stroke='#ef4444' stroke-width='3.5'/>`;
 }else if(sk.id==='santa_suit'){
  s+=`<path d='M54 92 H124 Q134 118 122 152 H54 Z' fill='${sk.col}'/>`;
  s+=`<path d='M121 92 Q131 118 119 152' fill='none' stroke='#fff' stroke-width='7'/>`;
  s+=`<rect x='54' y='142' width='74' height='7' fill='#fff'/>`;
  s+=`<rect x='94' y='92' width='6.5' height='58' fill='#1e293b'/>`;
  s+=`<rect x='92' y='118' width='10.5' height='12' rx='2' fill='none' stroke='#ffd166' stroke-width='2.3'/>`;
 }else if(sk.id==='rbow'){
  const cols=['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'];
  cols.forEach((c,i)=>{s+=`<rect x='54' y='${94+i*9.2}' width='74' height='9.8' fill='${c}'/>`});
  s+=`<path d='M124 92 Q134 118 122 152' fill='none' stroke='#fff' stroke-width='3'/>`;
 }else{
  s+=`<path d='M54 92 H124 Q134 118 122 152 H54 Z' fill='${sk.col}'/>`;
  s+=`<path d='M122 92 Q132 118 120 152' fill='none' stroke='${sk.hi}' stroke-width='4.5'/>`;
  s+=`<path d='M74 96 V148 M94 96 V148 M112 96 V148' stroke='${sk.sh}' stroke-width='1.4' opacity='.4'/>`;
  if(sk.id==='sskirt')s+=[[74,118],[96,112],[110,128],[84,134]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='3.2' fill='#ffd166'/>`).join('');
 }
 s+=`<path d='M124 114 Q142 118 152 113' stroke='#6b4428' stroke-width='4' fill='none' stroke-linecap='round'/>`;
 s+=`<rect x='135' y='111' width='7' height='8' rx='2' fill='#ffd166' stroke='#8a5a2e' stroke-width='1.2'/>`;
 return s+'</g>';
}

function drawHorseMantle(sk,id){
 if(!sk||(sk.id!=='cape'&&sk.id!=='royal'))return'';
 const mp='M127 97 Q94 91 62 107 Q42 122 36 153 Q68 151 98 144 Q120 139 133 130 Q137 112 127 97 Z';
 let s=`<g><defs><clipPath id='clm${id}'><path d='${mp}'/></clipPath></defs>`;
 s+=`<path d='${mp}' fill='${sk.col}'/>`;
 s+=`<g clip-path='url(#clm${id})'>`;
 s+=`<path d='M118 100 Q88 112 52 146' stroke='${sk.hi}' stroke-width='9' fill='none' opacity='.32' stroke-linecap='round'/>`;
 s+=`<path d='M98 102 Q74 116 42 148' stroke='${sk.sh}' stroke-width='5' fill='none' opacity='.25' stroke-linecap='round'/>`;
 if(sk.id==='royal'){
  s+=`<path d='M42 122 Q38 138 36 153 Q68 151 98 144 Q120 139 133 130' stroke='#fff' stroke-width='13' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M44 121 Q40 136 39 148 Q69 146 97 139 Q118 134 131 125' stroke='#ffd166' stroke-width='2.2' fill='none'/>`;
  s+=[[45,147],[58,147],[72,145],[86,143],[100,140],[114,136],[126,131]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='1.7' fill='#1e293b'/>`).join('');
 }else{
  s+=`<path d='M36 153 Q68 151 98 144 Q120 139 133 130' stroke='#ffd166' stroke-width='4.5' fill='none'/>`;
 }
 s+=`</g><path d='${mp}' fill='none' stroke='${sk.sh}' stroke-width='1.6' stroke-linejoin='round'/></g>`;
 return s;
}

function drawCapyAccFront(ac,eyeY=74){
 let s='';
 if(ac&&ac.id==='scarf')s+=`<path d='M84 105 Q120 113 156 105' stroke='${ac.col}' stroke-width='12' fill='none' stroke-linecap='round'/><path d='M84 105 Q120 113 156 105' stroke='${ac.sh}' stroke-width='1.5' fill='none' opacity='.35'/><rect x='132' y='109' width='13' height='26' rx='4' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.5'/><line x1='132' y1='117' x2='145' y2='117' stroke='#ffd166' stroke-width='3'/><line x1='132' y1='126' x2='145' y2='126' stroke='#ffd166' stroke-width='3'/>`;
 if(ac&&ac.id==='neck')s+=[94,102,111,120,129,138,146].map((x,i)=>`<circle cx='${x}' cy='${108+Math.sin(i/6*Math.PI)*8}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1.1'/>`).join('')+`<circle cx='120' cy='121' r='5' fill='#ffd166' stroke='#c98a00' stroke-width='1.2'/>`;
 if(ac&&ac.id==='shades')s+=`<rect x='81' y='${eyeY-9}' width='26' height='18' rx='7' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.5'/><rect x='133' y='${eyeY-9}' width='26' height='18' rx='7' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.5'/><line x1='107' y1='${eyeY-2}' x2='133' y2='${eyeY-2}' stroke='${ac.col}' stroke-width='3'/><line x1='85' y1='${eyeY-5}' x2='90' y2='${eyeY+4}' stroke='#fff' stroke-width='2' opacity='.55'/><line x1='137' y1='${eyeY-5}' x2='142' y2='${eyeY+4}' stroke='#fff' stroke-width='2' opacity='.55'/>`;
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
 const id=++UID,it=k=>ITEMS.find(i=>i.id===S.worn[k]),sk=it('skirt'),sh=it('shoes'),ha=it('hat');
 const rawAcc=it('acc'),hd=it('hand')||(rawAcc&&rawAcc.slot==='hand'?rawAcc:null),ac=rawAcc&&rawAcc.slot==='acc'?rawAcc:null;
 const H=S.av==='horse',P=S.av==='paquito',happy=mood==='ok'||avAnim==='jump'||avAnim==='pet',think=mood==='bad';
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192',OUT='#5c3a21';
 const pBodyPath='M88 106 Q78 134 86 164 H136 Q150 156 146 136 Q142 116 122 105 Z';
 const cBodyPath='M67 125 C67 98 92 86 120 86 C148 86 173 98 173 125 C173 153 150 166 120 166 C90 166 67 153 67 125 Z';

 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='${P?'Chihuahuan Paquito':H?'Häst':'Capy'}'>`;
 s+=`<defs>
  <radialGradient id='cb${id}' cx='42%' cy='30%' r='68%'><stop offset='0%' stop-color='#ecc28d'/><stop offset='60%' stop-color='#c99358'/><stop offset='100%' stop-color='#94602c'/></radialGradient>
  <radialGradient id='cl${id}' cx='45%' cy='35%' r='65%'><stop offset='0%' stop-color='#fae5c8'/><stop offset='100%' stop-color='#d8b080'/></radialGradient>
  <radialGradient id='cm${id}' cx='42%' cy='30%' r='65%'><stop offset='0%' stop-color='#b58048'/><stop offset='100%' stop-color='#73451d'/></radialGradient>
  <radialGradient id='hb${id}' cx='40%' cy='30%' r='68%'><stop offset='0%' stop-color='#f5cc9e'/><stop offset='65%' stop-color='#d99b66'/><stop offset='100%' stop-color='#a66b38'/></radialGradient>
  <linearGradient id='hm${id}' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='#9b5bb0'/><stop offset='100%' stop-color='#542963'/></linearGradient>
  <clipPath id='clp${id}'><path d='${pBodyPath}'/></clipPath>
  <clipPath id='clc${id}'><path d='${cBodyPath}'/></clipPath>
  <clipPath id='clh${id}'><ellipse cx='104' cy='122' rx='47' ry='28'/></clipPath>
 </defs>`;
 if(bg)s+=drawScene(S.scene||'winter',id);
 s+=`<ellipse cx='${H?110:120}' cy='176' rx='${H?62:52}' ry='8' fill='${bg?'rgba(15,23,42,.22)':'rgba(35,64,59,.16)'}'/>`;

 /* --- ÄLVAVINGAR & MANTLAR BAKOM KROPPEN --- */
 if(ac&&ac.id==='wing')s+=H
  ?`<g class='av-wing'><path d='M92 102 Q46 52 62 104 Q46 130 88 122 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M108 100 Q72 44 86 96 Q74 122 104 116 Z' fill='${ac.hi}' stroke='${ac.sh}' stroke-width='1.8' opacity='.85'/><path d='M86 106 L64 82 M84 112 L62 112' stroke='#fff' stroke-width='1.5' opacity='.7'/></g>`
  :P?`<g class='av-wing'><path d='M118 112 Q166 72 152 118 Q166 142 122 134 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.9'/><path d='M96 112 Q54 78 66 118 Q56 140 94 132 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.8' opacity='.82'/></g>`
  :`<g class='av-wing'><path d='M80 112 Q28 70 44 120 Q28 146 76 138 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M160 112 Q212 70 196 120 Q212 146 164 138 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M74 118 L46 96 M72 126 L44 124 M166 118 L194 96 M168 126 L196 124' stroke='#fff' stroke-width='1.5' opacity='.7'/></g>`;

 if(!H&&sk&&(sk.id==='cape'||sk.id==='royal')){
  if(P){
   s+=`<path d='M92 106 Q128 106 148 122 L166 164 Q122 167 84 162 Z' fill='${sk.col}'/>`;
   if(sk.id==='royal')s+=`<path d='M84 156 Q124 161 164 158 L166 164 Q122 167 84 162 Z' fill='#fff'/><circle cx='104' cy='161' r='1.8' fill='#222'/><circle cx='126' cy='162' r='1.8' fill='#222'/><circle cx='148' cy='161' r='1.8' fill='#222'/>`;
  }else{
   s+=`<path d='M78 108 Q120 102 162 108 L176 164 H64 Z' fill='${sk.col}' stroke='${sk.sh}' stroke-width='1.6'/>`;
   if(sk.id==='royal')s+=`<path d='M64 156 H176 V164 H64 Z' fill='#fff'/><circle cx='84' cy='160' r='2' fill='#222'/><circle cx='120' cy='160' r='2' fill='#222'/><circle cx='156' cy='160' r='2' fill='#222'/>`;
  }
 }

 if(P){
  /* --- PAQUITO (LÅNGHÅRIG CHIHUAHUA I PLATT VEKTORSTIL, TREKVARTSVY) --- */
  const FUR='#f3ba7a',SH1='#dc9650',SH2='#c7813e',CRM='#fdf4e3',CRMS='#f2dfc1',PNK='#f6a599',EYE='#2c1810';

  /* Plymsvans fast förankrad i ländryggen (roterar kring 16% 88% = nedre vänstra fästet) */
  s+=`<g class='${happy?'av-tail-p-ok':'av-tail-p'}'>`;
  s+=`<path d='M132 146 Q154 148 166 132 Q176 116 166 98 Q156 108 152 118 Q148 128 134 134 Z' fill='${FUR}'/>`;
  s+=`<path d='M134 146 Q154 148 164 134 Q152 138 136 138 Z' fill='${SH1}'/>`;
  s+=`<path d='M148 120 Q152 94 170 92 Q184 96 180 116 Q176 130 162 132 Q166 120 158 114 Q158 124 148 124 Z' fill='${CRM}'/>`;
  s+=`</g>`;

  /* Bakre baktass (tittar fram under magen) */
  s+=`<path d='M86 158 Q86 152 96 152 H104 V163 H90 Q86 163 86 158 Z' fill='${SH1}'/>`;

  /* Kropp i trekvartsvy (inga svarta konturer, skarpa skuggformer) */
  s+=`<g class='av-body'>`;
  s+=`<path d='${pBodyPath}' fill='${FUR}'/>`;
  /* Skugga under haka/hals & längs magen */
  s+=`<path d='M86 106 Q104 116 124 106 L122 116 Q102 124 85 114 Z' fill='${SH1}'/>`;
  s+=`<path d='M84 142 Q94 156 112 158 L112 164 H88 Z' fill='${SH1}'/>`;
  /* Sittande lår/höftkurva med skarp skugglinje */
  s+=`<path d='M134 128 Q116 134 118 152 Q120 162 136 162' fill='none' stroke='${SH1}' stroke-width='2.6' stroke-linecap='round'/>`;
  /* Främre baktass (sittande på marken) */
  s+=`<path d='M116 160 Q116 153 128 153 H142 Q146 158 142 165 H120 Q116 165 116 160 Z' fill='${FUR}'/>`;
  s+=`<path d='M122 158 V164 M128 158 V164' stroke='${SH2}' stroke-width='1.8' stroke-linecap='round'/>`;

  /* Fluffigt gräddvitt bröstkrås (3 mjuka tofsar) */
  s+=`<path d='M86 106 Q74 114 80 120 Q72 128 82 134 Q82 144 94 148 Q102 140 106 146 Q116 136 114 124 Q122 122 118 110 Q104 114 86 106 Z' fill='${CRM}'/>`;
  s+=`<path d='M82 134 Q90 144 104 144 Q112 138 114 126 Q108 138 96 140 Q88 140 82 134 Z' fill='${CRMS}'/>`;

  /* Kläder maskade mot 3/4-kroppen */
  s+=drawPaquitoOutfit(sk,`clp${id}`);

  /* Vänster framben (längre bort) — lyfts upp om han håller i en pryl! */
  if(hd){
   s+=drawHeldItem(hd,66,120,0.92,-22,0,happy);
   s+=`<g ${happy?`transform='translate(0,-3) rotate(-6 82 128)'`:''}>`;
   s+=`<path d='M88 122 L74 124 Q68 125 69 131 Q70 136 77 136 L90 134 Z' fill='${FUR}'/>`;
   s+=`<path d='M73 127 V133 M77 127 V133' stroke='${SH2}' stroke-width='1.6' stroke-linecap='round'/>`;
   s+=`</g>`;
  }else{
   s+=`<g ${happy?`transform='translate(0,-4) rotate(8 86 136)'`:''}>`;
   s+=`<path d='M84 126 L81 156 Q77 158 77 163 Q77 167 84 167 H95 Q98 164 96 158 L95 130 Z' fill='${FUR}'/>`;
   s+=`<path d='M91 132 L93 158 H96 L95 130 Z' fill='${SH1}'/>`;
   s+=`<path d='M81 161 V166 M86 161 V166' stroke='${SH2}' stroke-width='1.7' stroke-linecap='round'/>`;
   s+=`</g>`;
  }

  /* Höger framben (närmast kameran, med långhårig pälsfrans baktill) */
  s+=`<path d='M100 128 L99 158 Q94 160 94 165 Q94 169 102 169 H115 Q119 166 117 159 L121 153 L117 148 L121 142 L115 128 Z' fill='${FUR}'/>`;
  s+=`<path d='M100 130 L102 158 H99 L98 130 Z' fill='${SH1}'/>`;
  s+=`<path d='M99 163 V168 M105 163 V168' stroke='${SH2}' stroke-width='1.7' stroke-linecap='round'/>`;
  s+=`</g>`;

  /* Skor på tassarna */
  if(sh)s+=(hd?'':drawShoeSide(sh,86,165,0,-1))+drawShoeSide(sh,105,167,0,-1);

  /* Halsband / halsduk i trekvartsvy */
  if(ac&&ac.id==='scarf')s+=`<path d='M84 104 Q104 113 125 104' stroke='${ac.col}' stroke-width='10.5' fill='none' stroke-linecap='round'/><rect x='110' y='107' width='11' height='22' rx='3.5' fill='${ac.col}'/><line x1='110' y1='114' x2='121' y2='114' stroke='#ffd166' stroke-width='2.6'/><line x1='110' y1='122' x2='121' y2='122' stroke='#ffd166' stroke-width='2.6'/>`;
  if(ac&&ac.id==='neck')s+=[88,95,103,111,119].map((x,i)=>`<circle cx='${x}' cy='${106+Math.sin(i/4*Math.PI)*6}' r='3.2' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='103' cy='116' r='4.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.1'/>`;

  /* --- HUVUD I TREKVARTSVY --- */
  s+=`<g class='av-head${think?' av-head-think':''}'>`;

  /* Vänster öra (längre bort/vänster) + mjuka flufftofsar */
  s+=`<g class='av-ear-l'>`;
  s+=`<path d='M86 62 L56 26 Q46 34 52 52 Q42 54 46 62 Q40 66 48 72 Q56 80 76 78 Z' fill='${FUR}'/>`;
  s+=`<path d='M81 62 L58 34 Q52 44 58 62 Q64 72 75 72 Z' fill='${PNK}'/>`;
  s+=`<path d='M72 52 Q62 50 60 56 Q68 56 72 62 Z' fill='${FUR}'/>`;
  s+=`</g>`;

  /* Höger öra (närmast kameran/höger) + mjuka flufftofsar */
  s+=`<g class='av-ear-r'>`;
  s+=`<path d='M124 62 L158 28 Q168 38 160 56 Q172 60 166 68 Q174 74 162 80 Q152 86 134 82 Z' fill='${FUR}'/>`;
  s+=`<path d='M129 63 L154 37 Q160 48 152 66 Q146 75 135 74 Z' fill='${PNK}'/>`;
  s+=`<path d='M138 54 Q148 52 150 58 Q142 58 138 64 Z' fill='${FUR}'/>`;
  s+=`</g>`;

  /* Äppelhuvud med mjuka kindtofsar */
  s+=`<path d='M72 66 Q62 70 68 78 Q60 84 70 90 Q76 102 104 106 Q132 106 142 92 Q152 86 144 78 Q150 70 140 64 Q134 42 106 42 Q78 42 72 66 Z' fill='${FUR}'/>`;
  /* Subtil skugga på bortre kinden/käken */
  s+=`<path d='M126 98 Q138 92 142 80 Q144 92 130 102 Q116 107 104 106 Q116 105 126 98 Z' fill='${SH1}'/>`;
  /* Ljusare kindpäls nedtill */
  s+=`<path d='M70 84 Q78 100 104 104 Q126 104 138 92 Q132 82 120 84 Q104 98 84 82 Q74 80 70 84 Z' fill='${CRMS}' opacity='.65'/>`;
  /* Gräddvit bläs i pannan */
  s+=`<path d='M101 42 Q107 42 113 42 L105 64 Q103 64 101 42 Z' fill='${CRM}'/>`;

  /* Ljus nosparti-oval (3/4 förskjuten åt vänster) */
  s+=`<ellipse cx='99' cy='87' rx='17' ry='12.5' fill='${CRM}'/>`;

  /* Ögon & uttrycksfulla ögonbryn */
  s+=happy
   ?`<path d='M79 72 Q85 64 91 72' stroke='${EYE}' stroke-width='2.6' fill='none' stroke-linecap='round'/><path d='M111 73 Q117 65 123 73' stroke='${EYE}' stroke-width='2.6' fill='none' stroke-linecap='round'/>`
   :`<g class='av-eye'><ellipse cx='85' cy='71' rx='6.4' ry='7.8' fill='${EYE}'/><circle cx='87' cy='68' r='2.5' fill='#fff'/><circle cx='83.5' cy='73.5' r='1.1' fill='#fff'/><ellipse cx='117' cy='72' rx='7.2' ry='8.4' fill='${EYE}'/><circle cx='119.5' cy='68.5' r='2.8' fill='#fff'/><circle cx='115' cy='74.5' r='1.2' fill='#fff'/></g>`;
  s+=`<path d='M79 60 Q85 56 91 60' stroke='#b56e32' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M111 60 Q118 56 124 61' stroke='#b56e32' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;

  /* Rosiga kinder */
  s+=`<ellipse cx='77' cy='83' rx='6' ry='3.8' fill='#f7968b' opacity='.78'/>`;
  s+=`<ellipse cx='124' cy='85' rx='6.8' ry='4.2' fill='#f7968b' opacity='.78'/>`;

  /* Nos & leende */
  s+=`<path d='M94 80 Q98 78.5 102 80 Q101.5 84.5 98 85.5 Q94.5 84.5 94 80 Z' fill='${EYE}'/><circle cx='96.8' cy='80.8' r='1.2' fill='#fff' opacity='.7'/>`;
  s+=`<path d='M98 85.5 V89.5 M90 88.5 Q94 93 98 89.5 Q103 93 108 88.5' stroke='${EYE}' stroke-width='2' fill='none' stroke-linecap='round'/>`;
  if(happy)s+=`<path d='M95 91.5 Q98 98 101 91.5 Z' fill='#f47280'/>`;

  /* Ansiktsaccessoarer & hatt på 3/4-huvudet */
  if(ac&&ac.id==='mustache')s+=drawMustache(98,87.5,0.82);
  if(ac&&ac.id==='beard')s+=`<path d='M78 88 Q98 124 120 89 Q110 97 98 94 Q86 97 78 88 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M84 87 Q91 82 98 88 Q106 82 113 87 Q106 93 98 90 Q91 93 84 87 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
  if(ac&&ac.id==='shades')s+=`<rect x='74' y='63' width='22' height='16' rx='6' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.3'/><rect x='106' y='64' width='24' height='17' rx='6' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.3'/><line x1='96' y1='70' x2='106' y2='70' stroke='${ac.col}' stroke-width='2.8'/><line x1='78' y1='67' x2='82' y2='75' stroke='#fff' stroke-width='1.8' opacity='.55'/><line x1='110' y1='68' x2='114' y2='76' stroke='#fff' stroke-width='1.8' opacity='.55'/>`;
  s+=drawHat(ha,107,43,0);
  s+=`</g>`;

 }else if(H){
  /* --- HÄST (PROFIL) --- */
  const HV='#4a2c18';
  s+=`<g class='${happy?'av-tail-ok':'av-tail'}'><path d='M62 114 Q20 94 25 138 Q29 160 48 164 Q38 140 62 128 Z' fill='url(#hm${id})' stroke='#431f50' stroke-width='1.5'/></g>`;
  s+=`<rect x='64' y='136' width='12' height='36' rx='5' fill='#b87b48'/><rect x='63' y='166' width='14' height='8' rx='3' fill='${HV}'/>`;
  s+=`<rect x='134' y='134' width='12' height='32' rx='5' transform='rotate(-14 134 134)' fill='#b87b48'/><rect x='140' y='162' width='14' height='8' rx='3' transform='rotate(-14 140 162)' fill='${HV}'/>`;

  s+=`<g class='av-body'>`;
  s+=`<ellipse cx='104' cy='122' rx='47' ry='28' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.6'/>`;
  s+=`<ellipse cx='104' cy='132' rx='32' ry='15' fill='#f7e1c6' opacity='.85'/>`;
  s+=drawHorseBlanket(sk,`clh${id}`);
  s+=`<ellipse cx='104' cy='122' rx='47' ry='28' fill='none' stroke='#9e6534' stroke-width='1.6'/>`;
  s+=drawHorseMantle(sk,id);
  s+=`</g>`;

  s+=`<rect x='78' y='138' width='13' height='36' rx='5' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.4'/><rect x='77' y='168' width='15' height='8' rx='3' fill='${HV}'/>`;
  s+=`<g ${happy?`transform='rotate(-16 128 138)'`:''}><rect x='122' y='138' width='13' height='36' rx='5' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.4'/><rect x='121' y='168' width='15' height='8' rx='3' fill='${HV}'/>${sh?drawShoeSide(sh,128,173,0,1):''}</g>`;
  if(sh)s+=drawShoeSide(sh,70,171,0,1)+drawShoeSide(sh,147,167,-14,1)+drawShoeSide(sh,84,173,0,1);

  s+=`<g class='av-head${think?' av-head-think':''}'><path d='M122 114 L126 54 Q142 46 154 56 L146 118 Z' fill='url(#hb${id})'/>`;
  s+=`<path d='M124 44 Q102 64 114 96 Q106 82 122 72 Q108 92 120 112 L127 56 Z' fill='url(#hm${id})'/>`;
  if(sk&&(sk.id==='cape'||sk.id==='royal')&&(!ac||ac.id!=='scarf')){
   s+=`<path d='M118 96 Q134 103 149 95' stroke='${sk.col}' stroke-width='7' fill='none' stroke-linecap='round'/>`;
   if(sk.id==='royal')s+=`<path d='M119 94 Q134 101 148 93' stroke='#fff' stroke-width='2.5' fill='none' stroke-linecap='round'/>`;
   s+=`<circle cx='143' cy='100' r='4.2' fill='#ffd166' stroke='#8a5a2e' stroke-width='1.2'/>`;
  }
  if(ac&&ac.id==='scarf')s+=`<path d='M116 95 Q134 102 152 93' stroke='${ac.col}' stroke-width='11' fill='none' stroke-linecap='round'/><rect x='115' y='98' width='12' height='26' rx='4' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.2'/><line x1='115' y1='107' x2='127' y2='107' stroke='#ffd166' stroke-width='3'/><line x1='115' y1='116' x2='127' y2='116' stroke='#ffd166' stroke-width='3'/>`;
  if(ac&&ac.id==='neck')s+=[119,127,135,143].map((x,i)=>`<circle cx='${x}' cy='${98+Math.sin(i/3*Math.PI)*6}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='131' cy='108' r='4.5' fill='#ffd166' stroke='#c98a00' stroke-width='1'/>`;
  s+=`<polygon points='128,42 126,14 142,34' fill='#d99b66' stroke='#9e6534' stroke-width='1.2'/><polygon points='146,42 154,14 158,36' fill='#d99b66' stroke='#9e6534' stroke-width='1.2'/><polygon points='131,38 130,21 139,34' fill='#f4a6a0'/><polygon points='148,38 153,21 155,35' fill='#f4a6a0'/>`;
  s+=`<path d='M124 54 Q124 34 146 34 Q164 36 172 62 L182 74 Q184 90 166 92 L142 86 Q124 80 124 54 Z' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.4'/>`;
  s+=`<ellipse cx='169' cy='78' rx='16' ry='13' fill='#f7e1c6' stroke='#cfa278' stroke-width='1.2'/>`;
  s+=`<path d='M145 38 L149 62 L156 67 L153 42 Z' fill='#fff' opacity='.9'/>`;
  s+=`<path d='M134 34 Q148 54 164 40 Q152 26 134 34 Z' fill='url(#hm${id})'/>`;
  s+=happy?`<path d='M140 57 Q146 49 152 57' stroke='#2b1d12' stroke-width='2.8' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='146' cy='56' rx='5.8' ry='7.2' fill='#2b1d12'/><circle cx='148' cy='53' r='2.4' fill='#fff'/><circle cx='144' cy='58' r='1.1' fill='#fff'/><path d='M140 51 L136 48 M142 49 L139 45' stroke='#2b1d12' stroke-width='1.8' stroke-linecap='round'/></g>`;
  s+=`<ellipse cx='152' cy='68' rx='6.5' ry='4.2' fill='#f4a6a0' opacity='.78'/>`;
  s+=`<circle cx='175' cy='74' r='2.5' fill='#6b4428'/>`;

  if(hd){
   const hp=hd.id==='baguette'?[186,71,0.82]:hd.id==='candycane'?[184,73,0.82]:(hd.id==='wand'||hd.id==='pencil'||hd.id==='brush'||hd.id==='magnifier')?[185,73,0.82]:[181,82,0.80];
   s+=drawHeldItem(hd,hp[0],hp[1],hp[2],46,1,happy);
   s+=`<path d='M160 83 Q168 90 177 82' stroke='#6b4428' stroke-width='2.6' fill='none' stroke-linecap='round'/>`;
  }else{
   s+=`<path d='M160 83 Q168 90 176 83' stroke='#6b4428' stroke-width='2.4' fill='none' stroke-linecap='round'/>`;
  }
  if(ac&&ac.id==='mustache')s+=drawMustache(171,79.5,0.74);
  if(ac&&ac.id==='beard')s+=`<path d='M155 85 Q168 112 181 86 Q173 91 155 85 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M160 80 Q168 77 177 81 Q172 86 160 80 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
  if(ac&&ac.id==='shades')s+=`<rect x='134' y='47' width='25' height='17' rx='7' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.5'/><line x1='124' y1='53' x2='134' y2='54' stroke='${ac.col}' stroke-width='3'/><line x1='138' y1='51' x2='143' y2='59' stroke='#fff' stroke-width='2' opacity='.55'/>`;
  s+=drawHat(ha,142,35,1)+`</g>`;

 }else{
  /* --- CAPYBARA --- */
  if(sh)s+=drawShoeSide(sh,92,167,0,-1)+drawShoeSide(sh,148,167,0,1);
  else s+=[92,148].map((x,idx)=>`<g transform='translate(${x},166) scale(${idx?1:-1},1)'><ellipse cx='3' cy='0' rx='14' ry='8' fill='#94602c' stroke='${OUT}' stroke-width='2'/><path d='M7 -4 V4 M11 -3 V3' stroke='${OUT}' stroke-width='1.4' stroke-linecap='round' opacity='.6'/></g>`).join('');

  s+=`<g class='av-body'>`;
  s+=`<path d='${cBodyPath}' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2.2'/>`;
  s+=`<ellipse cx='120' cy='135' rx='33' ry='24' fill='url(#cl${id})'/>`;
  s+=drawCapyOutfit(sk,`clc${id}`);
  s+=`<path d='${cBodyPath}' fill='none' stroke='${OUT}' stroke-width='2.2'/>`;

  s+=`<g ${happy?`transform='translate(0,-5) rotate(-14 91 134)'`:''}><ellipse cx='91' cy='134' rx='10.5' ry='8.5' transform='rotate(18 91 134)' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2'/><path d='M85 130 L82 132 M84 134 L81 136' stroke='${OUT}' stroke-width='1.4' stroke-linecap='round' opacity='.65'/></g>`;
  if(sk&&(sk.id==='mariniere'||sk.id==='santa_suit'||sk.id==='rbow')){
   const sc=sk.id==='mariniere'?'#fff':sk.id==='santa_suit'?sk.col:'#4caf7a';
   s+=`<path d='M81 115 Q89 112 97 117 L95 126 Q88 123 80 125 Z' fill='${sc}' stroke='${OUT}' stroke-width='1.5'/>`;
  }

  if(hd){
   s+=drawHeldItem(hd,163,121,1.04,-20,0,happy);
   s+=`<g ${happy?`transform='translate(0,-3) rotate(10 149 131)'`:''}><ellipse cx='149' cy='131' rx='10.5' ry='8.5' transform='rotate(-22 149 131)' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2'/><path d='M154 127 L157 129 M155 131 L158 133' stroke='${OUT}' stroke-width='1.4' stroke-linecap='round' opacity='.65'/></g>`;
  }else{
   s+=`<g ${happy?`transform='translate(0,-5) rotate(14 149 134)'`:''}><ellipse cx='149' cy='134' rx='10.5' ry='8.5' transform='rotate(-18 149 134)' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2'/><path d='M155 130 L158 132 M156 134 L159 136' stroke='${OUT}' stroke-width='1.4' stroke-linecap='round' opacity='.65'/></g>`;
  }
  if(sk&&(sk.id==='mariniere'||sk.id==='santa_suit'||sk.id==='rbow')){
   const sc=sk.id==='mariniere'?'#fff':sk.id==='santa_suit'?sk.col:'#4caf7a';
   s+=`<path d='M143 117 Q151 112 159 115 L160 125 Q152 123 145 126 Z' fill='${sc}' stroke='${OUT}' stroke-width='1.5'/>`;
  }
  s+=`</g>`;

  s+=`<g class='av-head${think?' av-head-think':''}'>`;
  s+=`<g class='av-ear-l'><ellipse cx='82' cy='50' rx='11' ry='10' fill='#73451d' stroke='${OUT}' stroke-width='2'/><circle cx='83' cy='51' r='5.2' fill='#c99358'/></g>`;
  s+=`<g class='av-ear-r'><ellipse cx='158' cy='50' rx='11' ry='10' fill='#73451d' stroke='${OUT}' stroke-width='2'/><circle cx='157' cy='51' r='5.2' fill='#c99358'/></g>`;
  s+=`<rect x='72' y='44' width='96' height='72' rx='38' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2.2'/><path d='M92 49 Q120 45 148 49' stroke='#fae5c8' stroke-width='3' fill='none' opacity='.6' stroke-linecap='round'/>`;
  s+=`<path d='M73 82 Q65 86 71 93' stroke='${OUT}' stroke-width='1.8' fill='none' stroke-linecap='round'/><path d='M167 82 Q175 86 169 93' stroke='${OUT}' stroke-width='1.8' fill='none' stroke-linecap='round'/>`;
  s+=`<path d='M116 44 Q120 38 124 44' stroke='${OUT}' stroke-width='1.8' fill='none' stroke-linecap='round'/>`;
  s+=`<ellipse cx='120' cy='93' rx='29' ry='18.5' fill='url(#cm${id})' stroke='${OUT}' stroke-width='1.8'/><ellipse cx='110' cy='86' rx='3.3' ry='2.4' fill='#2b1708'/><ellipse cx='130' cy='86' rx='3.3' ry='2.4' fill='#2b1708'/><path d='M120 91 V99.5 M110 98.5 Q115 105.5 120 99.5 Q125 105.5 130 98.5' stroke='#2b1708' stroke-width='2.5' fill='none' stroke-linecap='round'/>`;
  if(ac&&ac.id==='mustache')s+=drawMustache(120,94,1.08);
  if(ac&&ac.id==='beard')s+=`<path d='M91 96 Q120 138 149 96 Q136 106 120 102 Q104 106 91 96 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.4'/><path d='M100 94 Q110 88 120 95 Q130 88 140 94 Q130 101 120 97 Q110 101 100 94 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.2'/>`;
  s+=happy?[94,146].map(x=>`<path d='M${x-6} 75 Q${x} 67 ${x+6} 75' stroke='#2b1d12' stroke-width='2.8' fill='none' stroke-linecap='round'/>`).join(''):`<g class='av-eye'>`+[94,146].map(x=>`<ellipse cx='${x}' cy='74' rx='6.6' ry='8' fill='#241409'/><path d='M${x-4} 78 Q${x} 82 ${x+4} 78' stroke='#7c4822' stroke-width='1.8' fill='none' stroke-linecap='round'/><circle cx='${x+2.2}' cy='70.5' r='2.7' fill='#fff'/><circle cx='${x-1.8}' cy='76' r='1.2' fill='#fff'/>`).join('')+`</g>`;
  s+=[78,162].map(x=>`<ellipse cx='${x}' cy='88' rx='8.5' ry='5.2' fill='#f49c96' opacity='.8'/>`).join('');
  s+=drawCapyAccFront(ac,74)+drawHat(ha,120,44,0)+`</g>`;
 }
 return s+'</svg>'}

function avStage(w=240,mood='',tap=0){const cls=mood==='ok'?'av-jump':mood==='bad'?'av-nod':avAnim?'av-'+avAnim:'';
 return`<div class='${cls}' style='position:relative;display:inline-block'><div class='av-box' ${tap?'onclick="petAv()"':''}>${avSvg(w,mood)}</div>${avAnim==='pet'?`<div class='hearts' key='${avHeart}'>💖 ✨ 💖</div>`:''}</div>`}