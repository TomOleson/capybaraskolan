(function(){
const st=document.createElement('style');
st.textContent=`
.av-ear-l{transform-box:fill-box;transform-origin:85% 85%;animation:avEarL 3.8s ease-in-out infinite}
.av-ear-r{transform-box:fill-box;transform-origin:15% 85%;animation:avEarR 3.8s ease-in-out infinite}
.sc-cloud{animation:avCloud 12s ease-in-out infinite}
.sc-snow{animation:avSnow 4.8s linear infinite}
.sc-twinkle{transform-box:fill-box;transform-origin:50% 50%;animation:avTwinkle 2.6s ease-in-out infinite}
.sc-wave{animation:avWave 3.4s ease-in-out infinite}
@keyframes avEarL{0%,100%{transform:rotate(0deg)}45%{transform:rotate(-4deg)}55%{transform:rotate(2deg)}}
@keyframes avEarR{0%,100%{transform:rotate(0deg)}45%{transform:rotate(4deg)}55%{transform:rotate(-2deg)}}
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
{id:'gingerbread',slot:'acc',n:'Pepparkaka',c:15,col:'#b5651d',hi:'#d98a3c',sh:'#6e380a'},
{id:'mustache',slot:'acc',n:'Fransk mustasch',c:16,col:'#3b2314',hi:'#7c4d2b',sh:'#1f1209'},
{id:'beard',slot:'acc',n:'Tomteskägg',c:18,col:'#ffffff',hi:'#f8fafc',sh:'#cbd5e1'},
{id:'baguette',slot:'acc',n:'Baguette',c:20,col:'#e09f3e',hi:'#f7d08a',sh:'#9e5a14'},
{id:'candycane',slot:'acc',n:'Polkagris',c:22,col:'#ef4444',hi:'#ffffff',sh:'#991b1b'},
{id:'shades',slot:'acc',n:'Stjärnglasögon',c:22,col:'#ff5e9c',hi:'#ff9ec4',sh:'#bd2b64'},
{id:'neck',slot:'acc',n:'Pärlhalsband',c:28,col:'#fff5e4',hi:'#ffffff',sh:'#d6bfa3'},
{id:'wand',slot:'acc',n:'Trollspö',c:38,col:'#ffd166',hi:'#fff2b2',sh:'#c98a00'},
{id:'wing',slot:'acc',n:'Älvavingar',c:50,col:'#a8edea',hi:'#e8ffff',sh:'#5cc8b9'}];

let UID=0,avAnim='',avHeart=0;
function petAv(){avAnim='pet';avHeart++;render();setTimeout(()=>{if(avAnim==='pet'){avAnim='';render()}},700)}
function setAvAnim(a,ms=900){avAnim=a;setTimeout(()=>{if(avAnim===a){avAnim='';render()}},ms)}

function drawHat(h,hx,hy,H,th=0){if(!h)return'';const c=h.col,hi=h.hi,sh=h.sh;
 if(h.id==='beret'){const rw=th?23:H?24:31,dx=th?4:H?-5:6;
  return`<g transform='rotate(${H?-10:9} ${hx} ${hy-6})'><ellipse cx='${hx}' cy='${hy-2}' rx='${rw-6}' ry='4' fill='${sh}'/><ellipse cx='${hx+dx}' cy='${hy-8}' rx='${rw}' ry='11' fill='${c}' stroke='${sh}' stroke-width='1.5'/><path d='M${hx+dx-rw+6} ${hy-11} Q${hx+dx} ${hy-18} ${hx+dx+rw-8} ${hy-11}' stroke='${hi}' stroke-width='3' fill='none' opacity='.55' stroke-linecap='round'/><path d='M${hx+dx} ${hy-19} Q${hx+dx+2} ${hy-24} ${hx+dx+5} ${hy-23}' stroke='${sh}' stroke-width='2.4' fill='none' stroke-linecap='round'/></g>`}
 if(h.id==='santa_hat'){const bw=th?22:H?24:30,dx=H?-28:32;
  return`<g><path d='M${hx-bw+2} ${hy-2} Q${hx} ${hy-30} ${hx+dx} ${hy-14} Q${hx+dx*.55} ${hy-2} ${hx+bw-2} ${hy-2} Z' fill='${c}' stroke='${sh}' stroke-width='1.5'/><path d='M${hx-bw+8} ${hy-6} Q${hx} ${hy-24} ${hx+dx*.65} ${hy-14}' stroke='${hi}' stroke-width='3' fill='none' opacity='.55' stroke-linecap='round'/><rect x='${hx-bw}' y='${hy-6}' width='${bw*2}' height='9' rx='4.5' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/><circle cx='${hx+dx}' cy='${hy-13}' r='6.5' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/></g>`}
 if(h.id==='lucia'){const rw=th?22:H?23:29,xs=th?[-14,-5,5,14]:H?[-15,-5,5,15]:[-20,-7,7,20];
  let s=`<g><ellipse cx='${hx}' cy='${hy-1}' rx='${rw}' ry='5.5' fill='${c}' stroke='${sh}' stroke-width='1.5'/><ellipse cx='${hx}' cy='${hy-2}' rx='${rw-4}' ry='3' fill='${hi}' opacity='.45'/>`;
  xs.forEach(dx=>{const cx=hx+dx;s+=`<circle cx='${cx-3}' cy='${hy+1}' r='2' fill='#e63946'/><rect x='${cx-2.2}' y='${hy-17}' width='4.4' height='15' rx='1.5' fill='#fff' stroke='#cbd5e1' stroke-width='.9'/><ellipse class='dot-flame' cx='${cx}' cy='${hy-21}' rx='2.4' ry='4.2' fill='#ff9f1c'/><ellipse cx='${cx}' cy='${hy-20.5}' rx='1.2' ry='2.4' fill='#fff3b0'/>`});
  return s+'</g>'}
 if(h.id==='mandarin')return`<g><ellipse cx='${hx}' cy='${hy}' rx='9' ry='2.5' fill='rgba(0,0,0,.22)'/><circle cx='${hx}' cy='${hy-9}' r='10.5' fill='${c}' stroke='${sh}' stroke-width='1.2'/><circle cx='${hx-3}' cy='${hy-12}' r='4.2' fill='${hi}' opacity='.75'/><circle cx='${hx+3}' cy='${hy-6}' r='.8' fill='${sh}'/><circle cx='${hx-4}' cy='${hy-5}' r='.8' fill='${sh}'/><circle cx='${hx+4}' cy='${hy-11}' r='.8' fill='${sh}'/><path d='M${hx} ${hy-19} Q${hx+2} ${hy-24} ${hx+5} ${hy-23}' stroke='#4a7c2c' stroke-width='2' fill='none' stroke-linecap='round'/><ellipse cx='${hx+6}' cy='${hy-20}' rx='6.5' ry='3' transform='rotate(-22 ${hx+6} ${hy-20})' fill='#2ec4b6' stroke='#1b8a7e' stroke-width='1'/></g>`;
 if(h.id==='bow'){const bx=hx+(th?0:H?10:22),by=hy-(th?6:2);return`<g transform='translate(${bx},${by})'><path d='M0 0 L-16-10 Q-20 0 -16 10 Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/><path d='M0 0 L16-10 Q20 0 16 10 Z' fill='${c}' stroke='${sh}' stroke-width='1.2'/><path d='M-4 -2 L-13 -5 M-4 2 L-13 5 M4 -2 L13 -5 M4 2 L13 5' stroke='${sh}' stroke-width='1.2' opacity='.65'/><rect x='-4.5' y='-5' width='9' height='10' rx='4' fill='${hi}' stroke='${sh}' stroke-width='1.2'/></g>`}
 if(h.id==='straw'){const rw=th?28:40;return`<g><ellipse cx='${hx}' cy='${hy+2}' rx='${rw}' ry='6.5' fill='rgba(0,0,0,.18)'/><ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='7.5' fill='${c}' stroke='${sh}' stroke-width='1.3'/><path d='M${hx-20} ${hy} Q${hx} ${hy-28} ${hx+20} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.3'/><path d='M${hx-15} ${hy-4} Q${hx} ${hy-22} ${hx+15} ${hy-4}' fill='none' stroke='${hi}' stroke-width='3' opacity='.7'/><path d='M${hx-19} ${hy-5} Q${hx} ${hy-2} ${hx+19} ${hy-5}' stroke='#ef6f9a' stroke-width='4.5' fill='none'/><circle cx='${hx+13}' cy='${hy-4}' r='3.5' fill='#ff9ebb'/></g>`}
 if(h.id==='wizard'){const rw=th?28:39;return`<g><ellipse cx='${hx}' cy='${hy}' rx='${rw}' ry='7' fill='${c}' stroke='${sh}' stroke-width='1.4'/><path d='M${hx-21} ${hy} L${hx+6} ${hy-33} Q${hx+12} ${hy-25} ${hx+21} ${hy} Z' fill='${c}' stroke='${sh}' stroke-width='1.4'/><path d='M${hx-12} ${hy-2} L${hx+3} ${hy-25}' stroke='${hi}' stroke-width='3' opacity='.5' stroke-linecap='round'/><path d='M${hx-18} ${hy-3} Q${hx} ${hy} ${hx+18} ${hy-3}' stroke='#ffd166' stroke-width='3.5' fill='none'/><polygon points='${hx-3},${hy-15} ${hx-1},${hy-11} ${hx+3},${hy-11} ${hx},${hy-8} ${hx+1},${hy-4} ${hx-3},${hy-7} ${hx-7},${hy-4} ${hx-6},${hy-8} ${hx-9},${hy-11} ${hx-5},${hy-11}' fill='#ffd166'/><circle cx='${hx+7}' cy='${hy-17}' r='2' fill='#ffd166'/></g>`}
 if(h.id==='unicorn')return`<g><polygon points='${hx-8},${hy} ${hx+8},${hy} ${hx},${hy-32}' fill='${c}' stroke='${sh}' stroke-width='1.4'/><polygon points='${hx-5},${hy-2} ${hx},${hy-2} ${hx},${hy-28}' fill='${hi}' opacity='.75'/><path d='M${hx-6} ${hy-8} L${hx+6} ${hy-11} M${hx-4} ${hy-17} L${hx+4} ${hy-20} M${hx-2} ${hy-24} L${hx+2} ${hy-26}' stroke='#ef6f9a' stroke-width='2.2' stroke-linecap='round'/><circle cx='${hx-13}' cy='${hy}' r='5' fill='#ef6f9a' stroke='#b83b66' stroke-width='1'/><circle cx='${hx}' cy='${hy+1.5}' r='5.2' fill='#ffd166' stroke='#c98a00' stroke-width='1'/><circle cx='${hx+13}' cy='${hy}' r='5' fill='#a066d3' stroke='#6d399c' stroke-width='1'/><circle cx='${hx}' cy='${hy+1.5}' r='2' fill='#fff'/></g>`;
 if(h.id==='crown')return`<g><polygon points='${hx-20},${hy} ${hx-16},${hy-15} ${hx-8},${hy-8} ${hx},${hy-20} ${hx+8},${hy-8} ${hx+16},${hy-15} ${hx+20},${hy}' fill='${sh}'/><polygon points='${hx-23},${hy} ${hx-24},${hy-18} ${hx-12},${hy-7} ${hx},${hy-23} ${hx+12},${hy-7} ${hx+24},${hy-18} ${hx+23},${hy}' fill='${c}' stroke='${sh}' stroke-width='1.5' stroke-linejoin='round'/><polygon points='${hx-20},${hy-2} ${hx-21},${hy-14} ${hx-12},${hy-5} ${hx},${hy-19} ${hx},${hy-2}' fill='${hi}' opacity='.55'/><circle cx='${hx-24}' cy='${hy-19}' r='2.5' fill='${hi}'/><circle cx='${hx}' cy='${hy-24}' r='3' fill='${hi}'/><circle cx='${hx+24}' cy='${hy-19}' r='2.5' fill='${hi}'/><circle cx='${hx-11}' cy='${hy-5}' r='2.8' fill='#e63946' stroke='#fff' stroke-width='.8'/><circle cx='${hx}' cy='${hy-7}' r='3.4' fill='#4a90e2' stroke='#fff' stroke-width='.8'/><circle cx='${hx+11}' cy='${hy-5}' r='2.8' fill='#2e9e5b' stroke='#fff' stroke-width='.8'/></g>`;
 return`<g><rect x='${hx-15}' y='${hy-28}' width='30' height='28' rx='3' fill='${c}' stroke='${sh}' stroke-width='1.4'/><rect x='${hx-11}' y='${hy-26}' width='7' height='24' rx='2' fill='${hi}' opacity='.45'/><ellipse cx='${hx}' cy='${hy-28}' rx='15' ry='3.5' fill='${hi}' stroke='${sh}' stroke-width='1.2'/><ellipse cx='${hx}' cy='${hy-1}' rx='25' ry='5.5' fill='${c}' stroke='${sh}' stroke-width='1.4'/><rect x='${hx-15}' y='${hy-7}' width='30' height='4.5' fill='#ffd166'/></g>`}

function drawShoeFront(sh,x,y){if(!sh)return'';const c=sh.col,hi=sh.hi,shc=sh.sh;
 if(sh.id==='boot')return`<g><rect x='${x-11}' y='${y-16}' width='22' height='19' rx='5' fill='${c}' stroke='${shc}' stroke-width='1.4'/><rect x='${x-12}' y='${y-18}' width='24' height='5' rx='2.5' fill='${hi}' stroke='${shc}' stroke-width='1.2'/><rect x='${x-7}' y='${y-12}' width='4' height='11' rx='2' fill='#fff' opacity='.55'/><rect x='${x-12}' y='${y+1}' width='24' height='5' rx='2.5' fill='#ffd166' stroke='${shc}' stroke-width='1.2'/></g>`;
 if(sh.id==='skate')return`<g><rect x='${x-11}' y='${y-14}' width='22' height='15' rx='5' fill='${c}' stroke='${shc}' stroke-width='1.4'/><path d='M${x-5} ${y-10} H${x+5} M${x-5} ${y-6} H${x+5}' stroke='#fff' stroke-width='2' stroke-linecap='round'/><rect x='${x-13}' y='${y+1}' width='26' height='3.5' rx='1.5' fill='#cbd5e1' stroke='#475569' stroke-width='1'/><circle cx='${x-7}' cy='${y+7.5}' r='4.2' fill='#ef6f9a' stroke='#222' stroke-width='1.3'/><circle cx='${x-7}' cy='${y+7.5}' r='1.5' fill='#fff'/><circle cx='${x+7}' cy='${y+7.5}' r='4.2' fill='#ef6f9a' stroke='#222' stroke-width='1.3'/><circle cx='${x+7}' cy='${y+7.5}' r='1.5' fill='#fff'/></g>`;
 if(sh.id==='glitter')return`<g><ellipse cx='${x}' cy='${y-1}' rx='14' ry='8.5' fill='${c}' stroke='${shc}' stroke-width='1.4'/><ellipse cx='${x}' cy='${y-2}' rx='9' ry='5' fill='${hi}' opacity='.6'/><path d='M${x-11} ${y-4} Q${x} ${y-8} ${x+11} ${y-4}' stroke='${shc}' stroke-width='2.2' fill='none'/><path d='M${x-4} ${y-2} L${x-3} ${y-5} L${x-2} ${y-2} L${x+1} ${y-1} L${x-2} ${y} L${x-3} ${y+3} L${x-4} ${y} L${x-7} ${y-1} Z' fill='#fff'/></g>`;
 return`<g><ellipse cx='${x}' cy='${y}' rx='14.5' ry='8.5' fill='${c}' stroke='${shc}' stroke-width='1.4'/><path d='M${x-13} ${y+2} Q${x} ${y+8} ${x+13} ${y+2} L${x+12} ${y+5} Q${x} ${y+10} ${x-12} ${y+5} Z' fill='#fff' stroke='${shc}' stroke-width='1'/><ellipse cx='${x}' cy='${y+2}' rx='9' ry='4.5' fill='#fff' opacity='.9'/><path d='M${x-4} ${y-5} L${x+4} ${y-2} M${x+4} ${y-5} L${x-4} ${y-2}' stroke='#fff' stroke-width='2' stroke-linecap='round'/></g>`}

function drawShoeSide(sh,x,y,ang=0){if(!sh)return'';const c=sh.col,hi=sh.hi,shc=sh.sh;
 let s=`<g transform='translate(${x},${y}) rotate(${ang})'>`;
 if(sh.id==='boot')s+=`<path d='M-7 -15 H6 V-2 Q14 -1 15 5 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3'/><rect x='-8' y='-17' width='15' height='4' rx='2' fill='${hi}'/><rect x='-8' y='4' width='24' height='3.5' rx='1.5' fill='#ffd166' stroke='${shc}' stroke-width='1'/>`;
 else if(sh.id==='skate')s+=`<path d='M-7 -13 H5 V-2 Q13 -1 14 4 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3'/><rect x='-9' y='4' width='24' height='3' rx='1' fill='#cbd5e1'/><circle cx='-4' cy='9.5' r='3.5' fill='#ef6f9a' stroke='#222' stroke-width='1.2'/><circle cx='9' cy='9.5' r='3.5' fill='#ef6f9a' stroke='#222' stroke-width='1.2'/><circle cx='14' cy='6.5' r='2.2' fill='#ffd166'/>`;
 else if(sh.id==='glitter')s+=`<path d='M-8 -4 H5 Q15 -3 16 4 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3'/><line x1='-2' y1='-5' x2='1' y2='3' stroke='${hi}' stroke-width='2'/><circle cx='8' cy='0' r='1.8' fill='#fff'/>`;
 else s+=`<path d='M-8 -5 H5 Q15 -4 16 3 H-8 Z' fill='${c}' stroke='${shc}' stroke-width='1.3'/><path d='M10 -2 Q15 -1 16 3 H10 Z' fill='#fff'/><rect x='-8' y='3' width='24' height='3.2' rx='1.5' fill='#fff' stroke='${shc}' stroke-width='1'/><line x1='1' y1='-4' x2='5' y2='-2' stroke='#fff' stroke-width='1.8' stroke-linecap='round'/>`;
 return s+'</g>'}

function drawGingerbread(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) scale(${sc})'><path d='M-11 -4 H11 M-6 14 L-3 4 H3 L6 14' stroke='#b5651d' stroke-width='6.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/><path d='M-11 -4 H11 M-6 14 L-3 4 H3 L6 14' stroke='#6e380a' stroke-width='1.2' stroke-linecap='round' fill='none' opacity='.35'/><rect x='-4.5' y='-6' width='9' height='12' rx='4' fill='#b5651d'/><circle cx='0' cy='-12' r='7.5' fill='#b5651d' stroke='#6e380a' stroke-width='1.2'/><circle cx='-2.5' cy='-13.5' r='1.2' fill='#fff'/><circle cx='2.5' cy='-13.5' r='1.2' fill='#fff'/><path d='M-2.8 -10 Q0 -7.5 2.8 -10' stroke='#fff' stroke-width='1.3' fill='none' stroke-linecap='round'/><path d='M-3 -5 L3 -3 M3 -5 L-3 -3' stroke='#ef4444' stroke-width='1.8' stroke-linecap='round'/><circle cx='0' cy='0' r='1.3' fill='#2e9e5b'/><circle cx='0' cy='3.5' r='1.3' fill='#ffd166'/></g>`}
function drawCandyCane(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) scale(${sc})'><path d='M-4 18 V-6 A9 9 0 0 1 14 -6 V-2' fill='none' stroke='#fff' stroke-width='6.5' stroke-linecap='round'/><path d='M-4 18 V-6 A9 9 0 0 1 14 -6 V-2' fill='none' stroke='#ef4444' stroke-width='6.5' stroke-dasharray='4.5 4.5' stroke-linecap='round'/><path d='M-4 18 V-6 A9 9 0 0 1 14 -6 V-2' fill='none' stroke='#991b1b' stroke-width='1.1' opacity='.4'/></g>`}
function drawBaguette(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) rotate(-28) scale(${sc})'><rect x='-8' y='-26' width='16' height='52' rx='8' fill='#e09f3e' stroke='#8a4b08' stroke-width='1.5'/><rect x='-5' y='-23' width='6' height='46' rx='3' fill='#f7d08a' opacity='.65'/><path d='M-4 -15 L4 -11 M-4 -4 L4 0 M-4 7 L4 11 M-4 17 L3 20' stroke='#9e5a14' stroke-width='2.2' stroke-linecap='round'/></g>`}
function drawMustache(cx,cy,sc=1){return`<g transform='translate(${cx},${cy}) scale(${sc})'><path d='M0 0 C-5 -6 -15 -6 -20 -1 C-24 3 -22 9 -17 8 C-14 7 -15 3 -17 3 C-14 1 -7 4 0 3 C7 4 14 1 17 3 C15 3 14 7 17 8 C22 9 24 3 20 -1 C15 -6 5 -6 0 0 Z' fill='#3b2314' stroke='#1f1209' stroke-width='1.2' stroke-linejoin='round'/><path d='M-13 -2 Q-7 -4 -2 -1 M2 -1 Q7 -4 13 -2' stroke='#7c4d2b' stroke-width='1.3' fill='none' stroke-linecap='round'/></g>`}

function itemThumbSvg(i){
 let s=`<svg viewBox='0 0 64 48' width='56' height='42' role='img' aria-hidden='true'>`;
 if(i.slot==='hat')s+=drawHat(i,32,38,0,1);
 else if(i.slot==='shoes')s+=drawShoeFront(i,32,27);
 else if(i.slot==='skirt'){
  if(i.id==='mariniere')s+=`<path d='M16 10 H48 L53 38 H11 Z' fill='#fff' stroke='${i.sh}' stroke-width='1.5'/><rect x='15' y='15' width='34' height='3.5' fill='${i.sh}'/><rect x='14' y='22' width='36' height='3.5' fill='${i.sh}'/><rect x='12.5' y='29' width='39' height='3.5' fill='${i.sh}'/><path d='M25 10 Q32 16 39 10' fill='none' stroke='#ef4444' stroke-width='2.5' stroke-linecap='round'/>`;
  else if(i.id==='santa_suit')s+=`<path d='M18 10 H46 L52 38 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='29' y='10' width='6' height='28' fill='#fff'/><rect x='12' y='34' width='40' height='5' rx='2' fill='#fff'/><rect x='15' y='22' width='34' height='4.5' fill='#1e293b'/><rect x='28' y='20.5' width='8' height='7.5' rx='1.5' fill='none' stroke='#ffd166' stroke-width='2'/>`;
  else if(i.id==='cape'||i.id==='royal')s+=`<path d='M20 8 Q32 5 44 8 L52 40 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/>${i.id==='royal'?`<rect x='12' y='35' width='40' height='5' fill='#fff'/><circle cx='20' cy='37.5' r='1.3' fill='#222'/><circle cx='32' cy='37.5' r='1.3' fill='#222'/><circle cx='44' cy='37.5' r='1.3' fill='#222'/>`:`<circle cx='32' cy='10' r='3.5' fill='#ffd166'/>`}`;
  else if(i.id==='rbow')['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,k)=>{s+=`<rect x='${18-k}' y='${8+k*5.2}' width='${28+k*2}' height='5.5' rx='2' fill='${c}'/>`});
  else{s+=`<path d='M18 10 H46 L52 38 H12 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><rect x='18' y='8' width='28' height='4.5' rx='2' fill='${i.hi}'/><path d='M25 13 L23 37 M32 13 V37 M39 13 L41 37' stroke='${i.sh}' stroke-width='1.3' opacity='.55'/>`;
   if(i.id==='sskirt')s+=`<circle cx='22' cy='27' r='2.5' fill='#ffd166'/><circle cx='34' cy='21' r='2.2' fill='#ffd166'/><circle cx='42' cy='30' r='2.5' fill='#ffd166'/>`}}
 else{
  if(i.id==='mustache')s+=drawMustache(32,24,1.15);
  else if(i.id==='baguette')s+=drawBaguette(32,24,0.85);
  else if(i.id==='beard')s+=`<path d='M14 14 Q32 46 50 14 Q41 23 32 19 Q23 23 14 14 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><path d='M21 15 Q26 11 32 16 Q38 11 43 15 Q38 20 32 17 Q26 20 21 15 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.2'/>`;
  else if(i.id==='gingerbread')s+=drawGingerbread(32,27,1.05);
  else if(i.id==='candycane')s+=drawCandyCane(28,25,1.05);
  else if(i.id==='scarf')s+=`<rect x='12' y='10' width='40' height='10' rx='5' fill='${i.col}' stroke='${i.sh}' stroke-width='1.4'/><rect x='34' y='16' width='12' height='24' rx='4' fill='${i.col}' stroke='${i.sh}' stroke-width='1.4'/><line x1='34' y1='24' x2='46' y2='24' stroke='#ffd166' stroke-width='3'/><line x1='34' y1='32' x2='46' y2='32' stroke='#ffd166' stroke-width='3'/>`;
  else if(i.id==='shades')s+=`<rect x='8' y='15' width='20' height='16' rx='6' fill='#2b2d42' stroke='${i.col}' stroke-width='2.5'/><rect x='36' y='15' width='20' height='16' rx='6' fill='#2b2d42' stroke='${i.col}' stroke-width='2.5'/><line x1='28' y1='21' x2='36' y2='21' stroke='${i.col}' stroke-width='3'/><line x1='12' y1='19' x2='17' y2='26' stroke='#fff' stroke-width='2' opacity='.6'/><line x1='40' y1='19' x2='45' y2='26' stroke='#fff' stroke-width='2' opacity='.6'/>`;
  else if(i.id==='neck')s+=[14,20,26,32,38,44,50].map((x,k)=>`<circle cx='${x}' cy='${14+Math.sin(k/6*Math.PI)*12}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1.1'/>`).join('')+`<circle cx='32' cy='31' r='5.5' fill='#ffd166' stroke='#c98a00' stroke-width='1.2'/>`;
  else if(i.id==='wand')s+=`<line x1='16' y1='40' x2='44' y2='14' stroke='#8a5a2e' stroke-width='4.5' stroke-linecap='round'/><polygon points='45,5 48,12 56,12 50,17 52,24 45,20 38,24 40,17 34,12 42,12' fill='#ffd166' stroke='#c98a00' stroke-width='1.2'/>`;
  else s+=`<path d='M30 24 Q10 6 14 26 Q10 40 28 34 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/><path d='M34 24 Q54 6 50 26 Q54 40 36 34 Z' fill='${i.col}' stroke='${i.sh}' stroke-width='1.5'/>`;
 }
 return s+'</svg>'}

function drawChibiOutfit(sk,id,yTop=124){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 if(sk.id==='mariniere'){
  let s=`<path d='M76 ${yTop-2} H164 L174 155 H66 Z' fill='#fff' stroke='${sk.sh}' stroke-width='1.8' stroke-linejoin='round'/>`;
  [127,134,141,148].forEach(y=>{const f=(y-122)/33,x=+(76-f*10).toFixed(1),w=+(88+f*20).toFixed(1);s+=`<rect x='${x}' y='${y}' width='${w}' height='3.6' fill='${sk.sh}'/>`});
  s+=`<path d='M104 ${yTop-2} Q120 ${yTop+7} 136 ${yTop-2}' fill='none' stroke='#ef4444' stroke-width='3' stroke-linecap='round'/>`;
  return s;
 }
 if(sk.id==='rbow')return['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].map((c,i)=>`<rect x='${74-i*1.5}' y='${yTop+i*5.2}' width='${92+i*3}' height='5.6' rx='2.5' fill='${c}'/>`).join('');
 if(sk.id==='santa_suit')return`<path d='M74 ${yTop-2} H166 L174 155 H66 Z' fill='${sk.col}' stroke='${sk.sh}' stroke-width='1.8' stroke-linejoin='round'/><rect x='116' y='${yTop-2}' width='8' height='33' fill='#fff'/><rect x='66' y='150' width='108' height='6.5' rx='3' fill='#fff'/><rect x='70' y='${yTop+10}' width='100' height='6' fill='#1e293b'/><rect x='113' y='${yTop+8}' width='14' height='10' rx='2' fill='none' stroke='#ffd166' stroke-width='2.3'/>`;
 let s=`<path d='M76 ${yTop+2} H164 L174 155 H66 Z' fill='${sk.col}' stroke='${sk.sh}' stroke-width='1.8' stroke-linejoin='round'/><rect x='76' y='${yTop}' width='88' height='4.5' rx='2' fill='${sk.hi}'/><path d='M98 ${yTop+5} L95 154 M120 ${yTop+5} V154 M142 ${yTop+5} L145 154' stroke='${sk.sh}' stroke-width='1.4' opacity='.5'/>`;
 if(sk.id==='sskirt')s+=[[88,142],[114,134],[140,144],[158,138]].map(p=>`<circle cx='${p[0]}' cy='${p[1]}' r='3.2' fill='#ffd166'/>`).join('');
 return s;
}

function drawChibiAccFront(ac,eyeY=74){
 let s='';
 if(ac&&ac.id==='scarf')s+=`<rect x='84' y='103' width='72' height='12' rx='6' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.5'/><rect x='134' y='111' width='14' height='26' rx='4' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.5'/><line x1='134' y1='119' x2='148' y2='119' stroke='#ffd166' stroke-width='3'/><line x1='134' y1='128' x2='148' y2='128' stroke='#ffd166' stroke-width='3'/>`;
 if(ac&&ac.id==='neck')s+=[94,102,111,120,129,138,146].map((x,i)=>`<circle cx='${x}' cy='${107+Math.sin(i/6*Math.PI)*8}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1.1'/>`).join('')+`<circle cx='120' cy='120' r='5' fill='#ffd166' stroke='#c98a00' stroke-width='1.2'/>`;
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
 const id=++UID,it=k=>ITEMS.find(i=>i.id===S.worn[k]),sk=it('skirt'),sh=it('shoes'),ha=it('hat'),ac=it('acc');
 const H=S.av==='horse',P=S.av==='paquito',happy=mood==='ok'||avAnim==='jump'||avAnim==='pet';
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192',OUT='#5c3a21';
 let s=`<svg viewBox='${vb}' width='${w}' role='img' aria-label='${P?'Chihuahuan Paquito':H?'Häst':'Capy'}'>`;
 s+=`<defs>
  <radialGradient id='cb${id}' cx='42%' cy='30%' r='68%'><stop offset='0%' stop-color='#ecc28d'/><stop offset='60%' stop-color='#c99358'/><stop offset='100%' stop-color='#94602c'/></radialGradient>
  <radialGradient id='cl${id}' cx='45%' cy='35%' r='65%'><stop offset='0%' stop-color='#fae5c8'/><stop offset='100%' stop-color='#d8b080'/></radialGradient>
  <radialGradient id='cm${id}' cx='42%' cy='30%' r='65%'><stop offset='0%' stop-color='#b58048'/><stop offset='100%' stop-color='#73451d'/></radialGradient>
  <radialGradient id='pb${id}' cx='42%' cy='28%' r='70%'><stop offset='0%' stop-color='#f9e0be'/><stop offset='58%' stop-color='#e5b884'/><stop offset='100%' stop-color='#c28e58'/></radialGradient>
  <radialGradient id='pw${id}' cx='45%' cy='30%' r='70%'><stop offset='0%' stop-color='#ffffff'/><stop offset='75%' stop-color='#fdf6ec'/><stop offset='100%' stop-color='#ebd9c1'/></radialGradient>
  <radialGradient id='hb${id}' cx='40%' cy='30%' r='68%'><stop offset='0%' stop-color='#f5cc9e'/><stop offset='65%' stop-color='#d99b66'/><stop offset='100%' stop-color='#a66b38'/></radialGradient>
  <linearGradient id='hm${id}' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='#9b5bb0'/><stop offset='100%' stop-color='#542963'/></linearGradient>
 </defs>`;
 if(bg)s+=drawScene(S.scene||'winter',id);
 s+=`<ellipse cx='${H?110:120}' cy='177' rx='${H?62:54}' ry='8.5' fill='${bg?'rgba(15,23,42,.22)':'rgba(35,64,59,.16)'}'/>`;
 if(ac&&ac.id==='wing')s+=H
  ?`<g class='av-wing'><path d='M96 106 Q44 54 60 108 Q42 136 90 126 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M114 106 Q166 54 150 108 Q168 136 120 126 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M88 110 L62 84 M86 116 L60 116 M122 110 L148 84 M124 116 L150 116' stroke='#fff' stroke-width='1.5' opacity='.7'/></g>`
  :`<g class='av-wing'><path d='M80 112 Q28 70 44 120 Q28 146 76 138 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M160 112 Q212 70 196 120 Q212 146 164 138 Z' fill='${ac.col}' stroke='${ac.sh}' stroke-width='2' opacity='.92'/><path d='M74 118 L46 96 M72 126 L44 124 M166 118 L194 96 M168 126 L196 124' stroke='#fff' stroke-width='1.5' opacity='.7'/></g>`;
 if(sk&&(sk.id==='cape'||sk.id==='royal')){const cx=H?104:120,ty=H?102:108,by=H?158:165;
  s+=`<path d='M${cx-44} ${ty} Q${cx} ${ty-8} ${cx+44} ${ty} L${cx+56} ${by} H${cx-56} Z' fill='${sk.col}' stroke='${sk.sh}' stroke-width='1.6'/>`;
  if(sk.id==='royal')s+=`<path d='M${cx-56} ${by-8} H${cx+56} V${by} H${cx-56} Z' fill='#fff'/><circle cx='${cx-36}' cy='${by-4}' r='2' fill='#222'/><circle cx='${cx}' cy='${by-4}' r='2' fill='#222'/><circle cx='${cx+36}' cy='${by-4}' r='2' fill='#222'/>`}

 if(P){
  s+=`<g class='av-tail'><path d='M78 136 Q38 118 44 86 Q50 70 64 82 Q55 96 67 110 Q77 120 84 130 Z' fill='url(#pw${id})' stroke='${OUT}' stroke-width='2' stroke-linejoin='round'/><path d='M48 92 Q54 82 61 88 M52 104 Q59 95 66 101' stroke='#d9b48a' stroke-width='1.6' fill='none' stroke-linecap='round'/></g>`;
  s+=[94,146].map(x=>`<g><ellipse cx='${x}' cy='166' rx='13' ry='8.5' fill='url(#pw${id})' stroke='${OUT}' stroke-width='2'/><path d='M${x-4} 162 V171 M${x+4} 162 V171' stroke='${OUT}' stroke-width='1.4' stroke-linecap='round' opacity='.6'/></g>`).join('');
  s+=`<g class='av-body'>`;
  s+=`<path d='M84 114 Q74 134 80 156 Q120 166 160 156 Q166 134 156 114 Z' fill='url(#pb${id})' stroke='${OUT}' stroke-width='2.2' stroke-linejoin='round'/>`;
  s+=`<path d='M94 114 Q120 154 146 114 Q142 152 120 156 Q98 152 94 114 Z' fill='url(#pw${id})'/>`;
  s+=drawChibiOutfit(sk,id,124);
  if(!sk||sk.id==='cape'||sk.id==='royal'){
   s+=`<path d='M86 108 Q94 126 104 117 Q112 132 120 121 Q128 132 136 117 Q146 126 154 108 Q144 102 120 105 Q96 102 86 108 Z' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.8' stroke-linejoin='round'/>`;
   s+=`<ellipse cx='96' cy='138' rx='8' ry='11' transform='rotate(12 96 138)' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.8'/>`;
   s+=`<ellipse cx='144' cy='138' rx='8' ry='11' transform='rotate(-12 144 138)' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.8'/>`;
  }
  s+=`</g>`;
  if(sh)s+=drawShoeFront(sh,94,166)+drawShoeFront(sh,146,166);
  s+=`<g class='av-head'>`;
  s+=`<g class='av-ear-l'>
   <path d='M86 64 L44 30 Q36 46 48 68 Q58 84 80 82 Z' fill='url(#pb${id})' stroke='${OUT}' stroke-width='2.2' stroke-linejoin='round'/>
   <path d='M80 65 L51 41 Q47 52 56 67 Q64 76 77 75 Z' fill='#f6b4b0'/>
   <path d='M48 68 Q38 80 46 92 Q52 84 56 94 Q62 84 68 92 Q72 82 78 82' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.8' stroke-linejoin='round'/>
  </g>`;
  s+=`<g class='av-ear-r'>
   <path d='M154 64 L196 30 Q204 46 192 68 Q182 84 160 82 Z' fill='url(#pb${id})' stroke='${OUT}' stroke-width='2.2' stroke-linejoin='round'/>
   <path d='M160 65 L189 41 Q193 52 184 67 Q176 76 163 75 Z' fill='#f6b4b0'/>
   <path d='M192 68 Q202 80 194 92 Q188 84 184 94 Q178 84 172 92 Q168 82 162 82' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.8' stroke-linejoin='round'/>
  </g>`;
  s+=`<path d='M78 74 Q76 42 120 41 Q164 42 162 74 Q165 98 144 106 Q120 112 96 106 Q75 98 78 74 Z' fill='url(#pb${id})' stroke='${OUT}' stroke-width='2.2' stroke-linejoin='round'/>`;
  s+=`<path d='M114 43 Q118 40 122 43' stroke='#fff' stroke-width='2.5' fill='none' stroke-linecap='round' opacity='.7'/>`;
  s+=`<path d='M114 68 Q120 49 126 68 Q138 74 140 90 Q132 104 120 105 Q108 104 100 90 Q102 74 114 68 Z' fill='url(#pw${id})'/>`;
  s+=`<path d='M78 80 Q68 86 74 94 Q78 90 82 96' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.7' stroke-linejoin='round'/>`;
  s+=`<path d='M162 80 Q172 86 166 94 Q162 90 158 96' fill='url(#pw${id})' stroke='${OUT}' stroke-width='1.7' stroke-linejoin='round'/>`;
  s+=happy?[95,145].map(x=>`<path d='M${x-7} 75 Q${x} 66 ${x+7} 75' stroke='#2b180c' stroke-width='3' fill='none' stroke-linecap='round'/>`).join(''):`<g class='av-eye'>`+[95,145].map(x=>`<ellipse cx='${x}' cy='74' rx='7.5' ry='8.8' fill='#241409'/><path d='M${x-5} 78 Q${x} 83 ${x+5} 78' stroke='#7c4822' stroke-width='2.2' fill='none' stroke-linecap='round'/><circle cx='${x+2.6}' cy='70.5' r='3' fill='#fff'/><circle cx='${x-2.2}' cy='76.5' r='1.3' fill='#fff'/>`).join('')+`</g>`;
  s+=[82,158].map(x=>`<ellipse cx='${x}' cy='86' rx='7.5' ry='4.5' fill='#f49c96' opacity='.75'/>`).join('');
  s+=`<path d='M115 84 Q120 82 125 84 Q124 90 120 91 Q116 90 115 84 Z' fill='#2b180c'/><ellipse cx='118.5' cy='85' rx='2' ry='1.1' fill='#fff' opacity='.65'/>`;
  s+=`<path d='M120 91 V95 M112 95 Q116 99 120 95 Q124 99 128 95' stroke='${OUT}' stroke-width='2.1' fill='none' stroke-linecap='round'/>`;
  if(happy)s+=`<path d='M117 97 Q120 104 123 97 Z' fill='#f47280' stroke='${OUT}' stroke-width='1.2'/>`;
  if(ac&&ac.id==='mustache')s+=drawMustache(120,93,0.95);
  if(ac&&ac.id==='beard')s+=`<path d='M93 94 Q120 136 147 94 Q135 104 120 100 Q105 104 93 94 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.4'/><path d='M102 92 Q111 86 120 93 Q129 86 138 92 Q129 99 120 95 Q111 99 102 92 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.2'/>`;
  s+=drawChibiAccFront(ac,74)+drawHat(ha,120,42,0)+`</g>`;
 }else if(H){
  const HV='#4a2c18';
  s+=`<g class='av-tail'><path d='M62 114 Q20 94 25 138 Q29 160 48 164 Q38 140 62 128 Z' fill='url(#hm${id})' stroke='#431f50' stroke-width='1.5'/></g>`;
  s+=`<rect x='64' y='136' width='12' height='36' rx='5' fill='#b87b48'/><rect x='63' y='166' width='14' height='8' rx='3' fill='${HV}'/>`;
  s+=`<rect x='134' y='134' width='12' height='32' rx='5' transform='rotate(-14 134 134)' fill='#b87b48'/><rect x='140' y='162' width='14' height='8' rx='3' transform='rotate(-14 140 162)' fill='${HV}'/>`;
  s+=`<g class='av-body'><ellipse cx='104' cy='122' rx='47' ry='28' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.6'/><ellipse cx='104' cy='132' rx='32' ry='15' fill='#f7e1c6' opacity='.85'/>`;
  if(sk&&sk.id!=='cape'&&sk.id!=='royal'){
   if(sk.id==='mariniere'){s+=`<path d='M64 114 H144 L150 145 H58 Z' fill='#fff' stroke='${sk.sh}' stroke-width='1.4'/>`;[119,126,133,140].forEach(y=>{const f=(y-114)/31,x=+(64-f*6).toFixed(1),w=+(80+f*12).toFixed(1);s+=`<rect x='${x}' y='${y}' width='${w}' height='3.2' fill='${sk.sh}'/>`});s+=`<path d='M92 114 Q104 121 116 114' fill='none' stroke='#ef4444' stroke-width='2.5' stroke-linecap='round'/>`}
   else if(sk.id==='rbow'){['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'].forEach((c,i)=>{s+=`<rect x='${64-i}' y='${116+i*4.5}' width='${80+i*2}' height='4.8' rx='2' fill='${c}'/>`})}
   else if(sk.id==='santa_suit'){s+=`<path d='M64 114 H144 L150 145 H58 Z' fill='${sk.col}' stroke='${sk.sh}' stroke-width='1.4'/><rect x='58' y='140' width='92' height='6' rx='3' fill='#fff'/><rect x='62' y='126' width='84' height='5.5' fill='#1e293b'/><rect x='98' y='124' width='12' height='9.5' rx='2' fill='none' stroke='#ffd166' stroke-width='2.2'/>`}
   else{s+=`<path d='M66 116 H142 L150 145 H58 Z' fill='${sk.col}' stroke='${sk.sh}' stroke-width='1.4'/><rect x='66' y='114' width='76' height='4.5' rx='2' fill='${sk.hi}'/><path d='M86 119 L82 144 M104 119 V144 M122 119 L126 144' stroke='${sk.sh}' stroke-width='1.3' opacity='.5'/>`;if(sk.id==='sskirt')s+=[[76,133],[104,125],[132,135]].map(p=>`<circle cx='${p[0]}' cy='${p[1]}' r='3' fill='#ffd166'/>`).join('')}}
  s+=`</g><rect x='78' y='138' width='13' height='36' rx='5' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.4'/><rect x='77' y='168' width='15' height='8' rx='3' fill='${HV}'/>`;
  s+=`<rect x='122' y='138' width='13' height='36' rx='5' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.4'/><rect x='121' y='168' width='15' height='8' rx='3' fill='${HV}'/>`;
  if(sh)s+=drawShoeSide(sh,70,171,0)+drawShoeSide(sh,147,167,-14)+drawShoeSide(sh,84,173,0)+drawShoeSide(sh,128,173,0);
  s+=`<g class='av-head'><path d='M122 114 L126 54 Q142 46 154 56 L146 118 Z' fill='url(#hb${id})'/>`;
  s+=`<path d='M124 44 Q102 64 114 96 Q106 82 122 72 Q108 92 120 112 L127 56 Z' fill='url(#hm${id})'/>`;
  if(ac&&ac.id==='scarf')s+=`<rect x='115' y='92' width='38' height='11' rx='5.5' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.2'/><rect x='115' y='100' width='12' height='26' rx='4' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.2'/><line x1='115' y1='109' x2='127' y2='109' stroke='#ffd166' stroke-width='3'/><line x1='115' y1='118' x2='127' y2='118' stroke='#ffd166' stroke-width='3'/>`;
  if(ac&&ac.id==='neck')s+=[119,127,135,143].map((x,i)=>`<circle cx='${x}' cy='${98+Math.sin(i/3*Math.PI)*6}' r='3.5' fill='#fff8e7' stroke='#cbb08e' stroke-width='1'/>`).join('')+`<circle cx='131' cy='108' r='4.5' fill='#ffd166' stroke='#c98a00' stroke-width='1'/>`;
  s+=`<polygon points='128,42 126,14 142,34' fill='#d99b66' stroke='#9e6534' stroke-width='1.2'/><polygon points='146,42 154,14 158,36' fill='#d99b66' stroke='#9e6534' stroke-width='1.2'/><polygon points='131,38 130,21 139,34' fill='#f4a6a0'/><polygon points='148,38 153,21 155,35' fill='#f4a6a0'/>`;
  s+=`<path d='M124 54 Q124 34 146 34 Q164 36 172 62 L182 74 Q184 90 166 92 L142 86 Q124 80 124 54 Z' fill='url(#hb${id})' stroke='#9e6534' stroke-width='1.4'/>`;
  s+=`<ellipse cx='169' cy='78' rx='16' ry='13' fill='#f7e1c6' stroke='#cfa278' stroke-width='1.2'/>`;
  s+=`<path d='M145 38 L149 62 L156 67 L153 42 Z' fill='#fff' opacity='.9'/>`;
  s+=`<path d='M134 34 Q148 54 164 40 Q152 26 134 34 Z' fill='url(#hm${id})'/>`;
  s+=happy?`<path d='M140 57 Q146 49 152 57' stroke='#2b1d12' stroke-width='2.8' fill='none' stroke-linecap='round'/>`:`<g class='av-eye'><ellipse cx='146' cy='56' rx='5.8' ry='7.2' fill='#2b1d12'/><circle cx='148' cy='53' r='2.4' fill='#fff'/><circle cx='144' cy='58' r='1.1' fill='#fff'/><path d='M140 51 L136 48 M142 49 L139 45' stroke='#2b1d12' stroke-width='1.8' stroke-linecap='round'/></g>`;
  s+=`<ellipse cx='152' cy='68' rx='6.5' ry='4.2' fill='#f4a6a0' opacity='.78'/>`;
  s+=`<circle cx='175' cy='74' r='2.5' fill='#6b4428'/><path d='M160 83 Q168 90 176 83' stroke='#6b4428' stroke-width='2.4' fill='none' stroke-linecap='round'/>`;
  if(ac&&ac.id==='mustache')s+=drawMustache(169,80,0.78);
  if(ac&&ac.id==='beard')s+=`<path d='M154 85 Q168 114 182 86 Q173 91 154 85 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.3'/><path d='M160 80 Q168 77 178 81 Q172 86 160 80 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.1'/>`;
  if(ac&&ac.id==='shades')s+=`<rect x='134' y='47' width='25' height='17' rx='7' fill='#2b2d42' stroke='${ac.col}' stroke-width='2.5'/><line x1='124' y1='53' x2='134' y2='54' stroke='${ac.col}' stroke-width='3'/><line x1='138' y1='51' x2='143' y2='59' stroke='#fff' stroke-width='2' opacity='.55'/>`;
  s+=drawHat(ha,142,35,1)+`</g>`;
 }else{
  s+=[92,148].map(x=>`<g><ellipse cx='${x}' cy='166' rx='13.5' ry='8.5' fill='#94602c' stroke='${OUT}' stroke-width='2'/><path d='M${x-4} 162 V171 M${x+4} 162 V171' stroke='${OUT}' stroke-width='1.4' stroke-linecap='round' opacity='.6'/></g>`).join('');
  s+=`<g class='av-body'><ellipse cx='120' cy='125' rx='53' ry='41' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2.2'/><ellipse cx='120' cy='135' rx='33' ry='24' fill='url(#cl${id})'/>`;
  s+=drawChibiOutfit(sk,id,124);
  if(!sk||sk.id==='cape'||sk.id==='royal'){
   s+=`<path d='M78 126 Q86 142 96 138' stroke='${OUT}' stroke-width='2' fill='none' stroke-linecap='round' opacity='.45'/>`;
   s+=`<path d='M162 126 Q154 142 144 138' stroke='${OUT}' stroke-width='2' fill='none' stroke-linecap='round' opacity='.45'/>`;
  }
  s+=`</g>`;
  if(sh)s+=drawShoeFront(sh,92,166)+drawShoeFront(sh,148,166);
  s+=`<g class='av-head'>`;
  s+=`<g class='av-ear-l'><ellipse cx='82' cy='50' rx='11' ry='10' fill='#73451d' stroke='${OUT}' stroke-width='2'/><circle cx='83' cy='51' r='5.2' fill='#c99358'/></g>`;
  s+=`<g class='av-ear-r'><ellipse cx='158' cy='50' rx='11' ry='10' fill='#73451d' stroke='${OUT}' stroke-width='2'/><circle cx='157' cy='51' r='5.2' fill='#c99358'/></g>`;
  s+=`<rect x='72' y='44' width='96' height='72' rx='38' fill='url(#cb${id})' stroke='${OUT}' stroke-width='2.2'/><path d='M92 49 Q120 45 148 49' stroke='#fae5c8' stroke-width='3' fill='none' opacity='.6' stroke-linecap='round'/>`;
  s+=`<path d='M116 44 Q120 38 124 44' stroke='${OUT}' stroke-width='1.8' fill='none' stroke-linecap='round'/>`;
  s+=`<ellipse cx='120' cy='93' rx='29' ry='18.5' fill='url(#cm${id})' stroke='${OUT}' stroke-width='1.8'/><ellipse cx='110' cy='86' rx='3.3' ry='2.4' fill='#2b1708'/><ellipse cx='130' cy='86' rx='3.3' ry='2.4' fill='#2b1708'/><path d='M120 91 V99.5 M110 98.5 Q115 105.5 120 99.5 Q125 105.5 130 98.5' stroke='#2b1708' stroke-width='2.5' fill='none' stroke-linecap='round'/>`;
  if(ac&&ac.id==='mustache')s+=drawMustache(120,94,1.05);
  if(ac&&ac.id==='beard')s+=`<path d='M91 96 Q120 138 149 96 Q136 106 120 102 Q104 106 91 96 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.4'/><path d='M100 94 Q110 88 120 95 Q130 88 140 94 Q130 101 120 97 Q110 101 100 94 Z' fill='#f8fafc' stroke='#cbd5e1' stroke-width='1.2'/>`;
  s+=happy?[94,146].map(x=>`<path d='M${x-6} 75 Q${x} 67 ${x+6} 75' stroke='#2b1d12' stroke-width='2.8' fill='none' stroke-linecap='round'/>`).join(''):`<g class='av-eye'>`+[94,146].map(x=>`<ellipse cx='${x}' cy='74' rx='6.6' ry='8' fill='#241409'/><path d='M${x-4} 78 Q${x} 82 ${x+4} 78' stroke='#7c4822' stroke-width='1.8' fill='none' stroke-linecap='round'/><circle cx='${x+2.2}' cy='70.5' r='2.7' fill='#fff'/><circle cx='${x-1.8}' cy='76' r='1.2' fill='#fff'/>`).join('')+`</g>`;
  s+=[78,162].map(x=>`<ellipse cx='${x}' cy='88' rx='8.5' ry='5.2' fill='#f49c96' opacity='.8'/>`).join('');
  s+=drawChibiAccFront(ac,74)+drawHat(ha,120,44,0)+`</g>`;
 }
 if(ac&&ac.id==='wand')s+=`<g><line x1='186' y1='150' x2='208' y2='90' stroke='#8a5a2e' stroke-width='5.5' stroke-linecap='round'/><polygon points='208,74 212,86 224,86 214,93 217,105 208,98 199,105 202,93 192,86 204,86' fill='${ac.col}' stroke='${ac.sh}' stroke-width='1.5'/><circle cx='193' cy='73' r='2.2' fill='#ffd166'/><circle cx='223' cy='76' r='1.8' fill='#ef6f9a'/></g>`;
 if(ac&&ac.id==='gingerbread')s+=drawGingerbread(204,122,1.25);
 if(ac&&ac.id==='candycane')s+=drawCandyCane(198,118,1.3);
 if(ac&&ac.id==='baguette')s+=drawBaguette(202,118,1.18);
 return s+'</svg>'}

function avStage(w=240,mood='',tap=0){const cls=mood==='ok'?'av-jump':mood==='bad'?'av-nod':avAnim?'av-'+avAnim:'';
 return`<div class='${cls}' style='position:relative;display:inline-block'><div class='av-box' ${tap?'onclick="petAv()"':''}>${avSvg(w,mood)}</div>${avAnim==='pet'?`<div class='hearts' key='${avHeart}'>💖 ✨ 💖</div>`:''}</div>`}