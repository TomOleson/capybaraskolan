SUBJ.push(['money','🪙 Pengar & växel']);

const OBJ={coin:{n:'guldmynt',sg:'guldmynt'},apple:{n:'äpplen',sg:'äpple'},banana:{n:'bananer',sg:'banan'},cherry:{n:'körsbär',sg:'körsbär'},capy:{n:'capybaror',sg:'capybara'}};
const OBJK=Object.keys(OBJ);
const jsStr=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");

function itemIcon(t,cx,cy,r){
 if(t==='coin')return`<circle cx='${cx}' cy='${cy}' r='${r}' fill='#ffd166' stroke='#c98a00' stroke-width='1.5'/><circle cx='${cx}' cy='${cy}' r='${r*.6}' fill='none' stroke='#d49b00' stroke-width='1'/><circle cx='${cx-r*.28}' cy='${cy-r*.28}' r='${r*.16}' fill='#fff' opacity='.75'/>`;
 if(t==='apple')return`<circle cx='${cx}' cy='${cy+1}' r='${r*.9}' fill='#ef5b5b'/><ellipse cx='${cx-r*.3}' cy='${cy-r*.18}' rx='${r*.16}' ry='${r*.3}' transform='rotate(-20 ${cx-r*.3} ${cy-r*.18})' fill='#fca5a5' opacity='.7'/><ellipse cx='${cx+r*.25}' cy='${cy-r*.85}' rx='${r*.45}' ry='${r*.22}' transform='rotate(-25 ${cx+r*.25} ${cy-r*.85})' fill='#4caf7a'/>`;
 if(t==='banana')return`<path d='M${cx-r*.7} ${cy-r*.6} Q${cx+r*.95} ${cy-r*.15} ${cx-r*.45} ${cy+r*.85} Q${cx+r*.2} ${cy} ${cx-r*.7} ${cy-r*.6}Z' fill='#ffe066' stroke='#c99a00' stroke-width='1.2'/>`;
 if(t==='cherry')return`<circle cx='${cx-r*.38}' cy='${cy+r*.25}' r='${r*.45}' fill='#d8315b'/><circle cx='${cx-r*.5}' cy='${cy+r*.12}' r='${r*.13}' fill='#fda4af' opacity='.75'/><circle cx='${cx+r*.38}' cy='${cy+r*.35}' r='${r*.45}' fill='#b51d44'/><circle cx='${cx+r*.26}' cy='${cy+r*.22}' r='${r*.13}' fill='#fda4af' opacity='.7'/><path d='M${cx-r*.35} ${cy-r*.15} Q${cx} ${cy-r*.95} ${cx+r*.35} ${cy-r*.05}' fill='none' stroke='#4caf7a' stroke-width='1.6'/>`;
 return`<ellipse cx='${cx}' cy='${cy+r*.1}' rx='${r*.95}' ry='${r*.8}' fill='#c99a62'/><circle cx='${cx-r*.55}' cy='${cy-r*.58}' r='${r*.26}' fill='#8a5a2e'/><circle cx='${cx+r*.55}' cy='${cy-r*.58}' r='${r*.26}' fill='#8a5a2e'/><circle cx='${cx}' cy='${cy-r*.82}' r='${r*.25}' fill='#ff9f1c'/><ellipse cx='${cx}' cy='${cy+r*.3}' rx='${r*.5}' ry='${r*.34}' fill='#8a5a2e'/><circle cx='${cx-r*.38}' cy='${cy-r*.05}' r='${r*.14}' fill='#222'/><circle cx='${cx+r*.38}' cy='${cy-r*.05}' r='${r*.14}' fill='#222'/>`;
}

function objGridSvg(t,n){const cols=Math.min(n,5),rows=Math.ceil(n/5),W=cols*36+12,H=rows*36+10;
 let s=`<svg viewBox='0 0 ${W} ${H}' width='${Math.min(260,W*1.25)}' role='img' aria-label='${n} ${OBJ[t].n}'>`;
 for(let i=0;i<n;i++)s+=itemIcon(t,24+(i%5)*36,23+Math.floor(i/5)*36,12);
 return s+'</svg>';
}

function groupRowSvg(t,g,per,hlFirst=false){const cols=Math.min(g,5),rows=Math.ceil(g/5),bw=56,bh=per>4?58:44,W=cols*60+4,H=rows*(bh+6)+4;
 let s=`<svg viewBox='0 0 ${W} ${H}' width='100%' style='max-width:${Math.min(330,W*1.1)}px' role='img' aria-label='${g} grupper med ${per} ${OBJ[t].n}'>`;
 for(let i=0;i<g;i++){const gx=3+(i%5)*60,gy=3+Math.floor(i/5)*(bh+6),hl=hlFirst&&i===0;
  s+=`<rect x='${gx}' y='${gy}' width='${bw}' height='${bh}' rx='10' fill='${hl?'#fef3c7':'var(--card)'}' stroke='${hl?'#f59e0b':'var(--acc)'}' stroke-width='${hl?3:2}'/>`;
  if(per<=2){for(let j=0;j<per;j++)s+=itemIcon(t,gx+(per===1?28:18+j*20),gy+bh/2,8.5)}
  else{const dc=2,dr=Math.ceil(per/2),r=per>6?5.5:6.8;
   for(let j=0;j<per;j++)s+=itemIcon(t,gx+18+(j%dc)*20,gy+bh/2+(Math.floor(j/dc)-(dr-1)/2)*(r*2.2),r)}}
 return s+'</svg>';
}

function arraySvg(g,per,flip=false){
 const rows=flip?per:g,cols=flip?g:per;
 const step=cols>8?22:cols>6?25:28,r=cols>8?7.5:9;
 const W=Math.max(170,cols*step+34),H=rows*step+36;
 let s=`<svg viewBox='0 0 ${W} ${H}' width='${Math.min(310,W*1.1)}' style='display:block;margin:6px auto' role='img' aria-label='Rutnät ${rows} gånger ${cols}'>`;
 s+=`<text x='${W/2}' y='15' font-size='12' font-weight='700' text-anchor='middle' fill='currentColor'>${rows} rader × ${cols} i varje rad</text>`;
 const ox=(W-(cols-1)*step)/2;
 for(let rr=0;rr<rows;rr++){
  const cy=32+rr*step;
  s+=`<rect x='${ox-r-5}' y='${cy-r-3}' width='${(cols-1)*step+r*2+10}' height='${r*2+6}' rx='9' fill='var(--card)' stroke='var(--acc)' stroke-width='1.5' opacity='.85'/>`;
  for(let cc=0;cc<cols;cc++){
   s+=`<circle cx='${ox+cc*step}' cy='${cy}' r='${r}' fill='${flip?'var(--pink)':'var(--acc)'}'/>`;
  }
 }
 return s+'</svg>';
}

function bondSvg(whole,p1,p2,hideIdx,done){
 const wTxt=(hideIdx===0&&!done)?'?':whole;
 const p1Txt=(hideIdx===1&&!done)?'?':p1;
 const p2Txt=(hideIdx===2&&!done)?'?':p2;
 const box=(cx,cy,r,txt,hi)=>`<circle cx='${cx}' cy='${cy}' r='${r}' fill='${hi?'var(--sun)':'var(--card)'}' stroke='${hi?'#c98a00':'var(--acc)'}' stroke-width='2.5'/><text x='${cx}' y='${cy+6}' font-size='17' font-weight='700' text-anchor='middle' fill='${hi?'#4a3600':'currentColor'}'>${txt}</text>`;
 return`<svg viewBox='0 0 220 96' width='205' style='display:block;margin:4px auto' role='img' aria-label='Del och helhet'>
  <line x1='110' y1='26' x2='62' y2='70' stroke='var(--acc)' stroke-width='3'/>
  <line x1='110' y1='26' x2='158' y2='70' stroke='var(--acc)' stroke-width='3'/>
  ${box(110,24,20,wTxt,hideIdx===0)}
  ${box(62,72,18,p1Txt,hideIdx===1)}
  ${box(158,72,18,p2Txt,hideIdx===2)}
  <text x='110' y='92' font-size='11' font-weight='600' text-anchor='middle' fill='currentColor' opacity='.8'>Helhet (överst) = Del + Del</text>
 </svg>`;
}

function tunnelSvg(tot,vis,t,rev){const hid=tot-vis;
 let s=`<svg viewBox='0 0 300 94' width='100%' style='max-width:310px' role='img' aria-label='Skattkista med ${tot} ${OBJ[t].n} totalt'>`;
 if(!rev){
  s+=`<rect x='12' y='42' width='90' height='42' rx='6' fill='#8a5a2e' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<path d='M12 42 Q12 20 57 20 Q102 20 102 42 Z' fill='#a66e38' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<rect x='24' y='21' width='8' height='63' fill='#ffd166' opacity='.85'/><rect x='82' y='21' width='8' height='63' fill='#ffd166' opacity='.85'/>`;
  s+=`<rect x='43' y='36' width='28' height='28' rx='7' fill='#ffd166' stroke='#b45309' stroke-width='2'/>`;
  s+=`<text x='57' y='56' font-size='20' font-weight='700' text-anchor='middle' fill='#4a3600'>?</text>`;
 }else{
  s+=`<path d='M14 24 Q14 8 57 8 Q100 8 100 24 Z' fill='#a66e38' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<rect x='14' y='22' width='86' height='44' rx='5' fill='#2b180a' stroke='#4a2c18' stroke-width='2'/>`;
  const dc=hid>8?5:4,dx=hid>8?15:19,dy=hid>8?11:14,dr=hid>8?5.2:6.8;
  for(let i=0;i<hid;i++)s+=itemIcon(t,26+(i%dc)*dx,31+Math.floor(i/dc)*dy,dr);
  s+=`<rect x='12' y='62' width='90' height='22' rx='5' fill='#8a5a2e' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<rect x='24' y='62' width='8' height='22' fill='#ffd166' opacity='.85'/><rect x='82' y='62' width='8' height='22' fill='#ffd166' opacity='.85'/>`;
 }
 s+=`<rect x='116' y='4' width='178' height='22' rx='8' fill='var(--soft)'/><text x='205' y='19' font-size='13' font-weight='600' text-anchor='middle' fill='currentColor'>Totalt: ${tot} ${OBJ[t].n}</text>`;
 const vc=vis>10?6:5,vdx=vis>10?28:34,vdy=vis>10?18:21,vr=vis>10?8:9.5;
 for(let i=0;i<vis;i++)s+=itemIcon(t,130+(i%vc)*vdx,39+Math.floor(i/vc)*vdy,vr);
 return s+'</svg>';
}

function nearDblSvg(m){const box=(ox)=>{let s=`<rect x='${ox}' y='4' width='104' height='54' rx='12' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
 for(let i=0;i<m;i++)s+=`<circle cx='${ox+17+(i%5)*17}' cy='${20+Math.floor(i/5)*22}' r='6' fill='var(--pink)'/>`;return s};
 return`<svg viewBox='0 0 264 62' width='254' role='img' aria-label='Nära dubblor'>${box(4)}${box(116)}<circle cx='242' cy='31' r='13' fill='var(--sun)' stroke='currentColor' stroke-width='1.5'/><text x='242' y='36' font-size='13' font-weight='600' text-anchor='middle' fill='#4a3600'>+1</text></svg>`;
}

function clockSvg(h24,m,showSlice=false){
 const h=h24%12||12;
 const tod=h24<6?'natt':h24<12?'morgon':h24<18?'dag':'kvall';
 const L=(d,l,w)=>`<line x1="52" y1="52" x2="${52+l*Math.sin(d*Math.PI/180)}" y2="${52-l*Math.cos(d*Math.PI/180)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
 let slice='';
 if(showSlice){
  if(m===15)slice=`<path d="M52 52 L52 6 A46 46 0 0 1 98 52 Z" fill="rgba(255,209,102,.55)"/>`;
  else if(m===30)slice=`<path d="M52 52 L52 6 A46 46 0 0 1 52 98 Z" fill="rgba(47,143,131,.25)"/>`;
  else if(m===45)slice=`<path d="M52 52 L6 52 A46 46 0 0 1 52 6 Z" fill="rgba(239,111,154,.42)"/>`;
 }
 let t='';
 for(let i=1;i<=12;i++){const d=i*30*Math.PI/180;t+=`<text x="${52+36*Math.sin(d)}" y="${55.5-36*Math.cos(d)}" font-size="9" font-weight="600" text-anchor="middle" fill="currentColor">${i}</text>`}
 let sky='';
 if(tod==='natt'){
  sky=`<rect x="108" y="10" width="72" height="84" rx="16" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/>
   <circle cx="142" cy="40" r="13" fill="#fde047"/>
   <circle cx="149" cy="35" r="11" fill="#1e293b"/>
   <circle cx="163" cy="26" r="1.8" fill="#fff"/><circle cx="123" cy="29" r="1.5" fill="#fff"/><circle cx="161" cy="52" r="1.5" fill="#fff"/>
   <text x="144" y="81" font-size="13" font-weight="700" text-anchor="middle" fill="#fde047">Natt</text>`;
 }else if(tod==='morgon'){
  sky=`<rect x="108" y="10" width="72" height="84" rx="16" fill="#ffedd5" stroke="#fb923c" stroke-width="2.5"/>
   <path d="M130 56 A14 14 0 0 1 158 56 Z" fill="#facc15" stroke="#f97316" stroke-width="1.5"/>
   <line x1="144" y1="33" x2="144" y2="38" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
   <line x1="127" y1="40" x2="131" y2="43" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
   <line x1="161" y1="40" x2="157" y2="43" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
   <path d="M109.5 56 Q144 51 178.5 56 V63 H109.5 Z" fill="#86efac"/>
   <text x="144" y="81" font-size="13" font-weight="700" text-anchor="middle" fill="#c2410c">Morgon</text>`;
 }else if(tod==='dag'){
  sky=`<rect x="108" y="10" width="72" height="84" rx="16" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>
   <circle cx="144" cy="41" r="13" fill="#fbbf24"/>
   ${[0,45,90,135,180,225,270,315].map(deg=>{const r=deg*Math.PI/180;return`<line x1="${144+17*Math.cos(r)}" y1="${41+17*Math.sin(r)}" x2="${144+22*Math.cos(r)}" y2="${41+22*Math.sin(r)}" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>`}).join('')}
   <text x="144" y="81" font-size="13" font-weight="700" text-anchor="middle" fill="#0369a1">Dag</text>`;
 }else{
  sky=`<rect x="108" y="10" width="72" height="84" rx="16" fill="#312e81" stroke="#a855f7" stroke-width="2.5"/>
   <circle cx="163" cy="24" r="1.8" fill="#fde047"/><circle cx="124" cy="28" r="1.4" fill="#fff"/>
   <path d="M131 56 A13 13 0 0 1 157 56 Z" fill="#fb7185"/>
   <rect x="109.5" y="56" width="69" height="6" rx="2" fill="#f97316" opacity=".85"/>
   <text x="144" y="81" font-size="13" font-weight="700" text-anchor="middle" fill="#f5d0fe">Kväll</text>`;
 }
 const todLbl=tod==='kvall'?'kväll':tod;
 return`<svg viewBox="0 0 188 104" width="276" role="img" aria-label="Analog klocka, ${todLbl}"><circle cx="52" cy="52" r="46" fill="var(--card)" stroke="currentColor" stroke-width="3"/>${slice}${t}${L((h%12+m/60)*30,21,4)}${L(m*6,33,2.5)}<circle cx="52" cy="52" r="3" fill="currentColor"/>${sky}</svg>`;
}

function pirateBoatSvg(){
 return`<svg viewBox='0 0 280 104' width='272' style='display:block;margin:4px auto' role='img' aria-label='Pirat i båt som seglar iväg med siffror'>
  <defs>
   <linearGradient id='psky' x1='0' y1='0' x2='0' y2='1'>
    <stop offset='0%' stop-color='#bae6fd'/>
    <stop offset='100%' stop-color='#e0f2fe'/>
   </linearGradient>
  </defs>
  <rect width='280' height='104' rx='16' fill='url(#psky)'/>
  <circle cx='38' cy='23' r='12' fill='#fde047'/>
  <path d='M74 22 Q79 17 84 22 Q89 17 94 22' fill='none' stroke='#64748b' stroke-width='1.8' stroke-linecap='round'/>
  <path d='M224 18 Q228 14 232 18 Q236 14 240 18' fill='none' stroke='#64748b' stroke-width='1.6' stroke-linecap='round'/>
  <g>
   <animateTransform attributeName='transform' type='translate' values='0 0; 3 -3; 0 0' dur='2.3s' repeatCount='indefinite'/>
   <rect x='152' y='13' width='3.5' height='55' rx='1.5' fill='#78350f'/>
   <path d='M152 15 L116 23 L152 33 Z' fill='#1e293b'/>
   <circle cx='139' cy='24' r='3.2' fill='#fff'/>
   <path d='M134 28 L144 20 M134 20 L144 28' stroke='#fff' stroke-width='1.4' stroke-linecap='round'/>
   <path d='M155.5 18 Q186 36 184 62 L155.5 62 Z' fill='#fff' stroke='#cbd5e1' stroke-width='1.5' stroke-linejoin='round'/>
   <text x='98' y='44' font-size='11' font-weight='700' fill='#d97706' transform='rotate(-18 98 44)'>7</text>
   <text x='115' y='42' font-size='11' font-weight='700' fill='#ef4444' transform='rotate(15 115 42)'>4</text>
   <path d='M93 66 Q89 47 103 45 L115 45 Q129 47 125 66 Z' fill='#f59e0b' stroke='#b45309' stroke-width='1.8'/>
   <path d='M100 45 L97 40 L121 40 L118 45 Z' fill='#d97706'/>
   <text x='109' y='61' font-size='13' font-weight='700' text-anchor='middle' fill='#fff'>?</text>
   <rect x='131' y='54' width='18' height='14' rx='5' fill='#ef4444'/>
   <line x1='132' y1='60' x2='148' y2='60' stroke='#fff' stroke-width='2.5'/>
   <circle cx='140' cy='45' r='11' fill='#fbd3b6' stroke='#d49b76' stroke-width='1.5'/>
   <path d='M129 42 Q140 32 151 42 Z' fill='#dc2626'/>
   <path d='M129 42 L122 39 L124 46 Z' fill='#dc2626'/>
   <circle cx='136' cy='38' r='1.3' fill='#fff'/><circle cx='143' cy='38' r='1.3' fill='#fff'/>
   <line x1='130' y1='42' x2='150' y2='45' stroke='#1e293b' stroke-width='1.5'/>
   <circle cx='136' cy='44' r='2.6' fill='#1e293b'/>
   <circle cx='144' cy='44' r='2.4' fill='#fff'/><circle cx='143.3' cy='44' r='1.4' fill='#1e293b'/>
   <path d='M136 50 Q140 53 145 49' stroke='#78350f' stroke-width='1.8' fill='none' stroke-linecap='round'/>
   <path d='M84 65 H198 L184 84 H98 Z' fill='#9a5b25' stroke='#5c3416' stroke-width='2' stroke-linejoin='round'/>
   <line x1='90' y1='72' x2='192' y2='72' stroke='#fde047' stroke-width='2'/>
   <path d='M52 74 Q66 71 78 75' stroke='#fff' stroke-width='2.2' fill='none' stroke-linecap='round'/>
   <path d='M42 80 Q58 77 72 81' stroke='#fff' stroke-width='1.8' fill='none' stroke-linecap='round' opacity='.8'/>
  </g>
  <path d='M0 80 Q35 74 70 80 T140 80 T210 80 T280 80 V104 H0 Z' fill='#38bdf8'/>
  <path d='M0 88 Q45 82 90 88 T180 88 T280 88 V104 H0 Z' fill='#0284c7' opacity='.75'/>
 </svg>`;
}

/* --- PENGAR & VÄXEL (SVENSKA MYNT & SEDLAR) --- */
const KIOSK_ITEMS=[
 {n:'ett äpple',em:'🍎',p:4},
 {n:'en banan',em:'🍌',p:5},
 {n:'en klubba',em:'🍭',p:6},
 {n:'en bulle',em:'🥐',p:7},
 {n:'en festis',em:'🧃',p:8},
 {n:'en glass',em:'🍦',p:12},
 {n:'en munk',em:'🍩',p:14},
 {n:'en tårtbit',em:'🍰',p:15},
 {n:'en målarbok',em:'📘',p:24},
 {n:'en liten nalle',em:'🧸',p:35}
];

function moneyPieceSvg(v,cx,cy){
 if(v>=20){
  const is50=v===50,bg=is50?'#fed7aa':'#e9d5ff',bd=is50?'#c2410c':'#7e22ce',tx=is50?'#7c2d12':'#4c1d95';
  return`<rect x='${cx-22}' y='${cy-13}' width='44' height='28' rx='5' fill='rgba(0,0,0,.12)'/>
   <rect x='${cx-22}' y='${cy-15}' width='44' height='28' rx='5' fill='${bg}' stroke='${bd}' stroke-width='2'/>
   <rect x='${cx-18}' y='${cy-11}' width='36' height='20' rx='3' fill='none' stroke='${bd}' stroke-width='1' opacity='.45'/>
   <text x='${cx}' y='${cy+4}' font-size='13' font-weight='700' text-anchor='middle' fill='${tx}'>${v}</text>`;
 }
 const cfg={
  1:{r:14,bg:'#d97706',bd:'#92400e',tx:'#fff',fs:12},
  2:{r:16,bg:'#c26d1f',bd:'#78350f',tx:'#fff',fs:13},
  5:{r:18,bg:'#facc15',bd:'#a16207',tx:'#422006',fs:14},
  10:{r:19,bg:'#fde047',bd:'#ca8a04',tx:'#422006',fs:13}
 }[v]||{r:16,bg:'#facc15',bd:'#a16207',tx:'#422006',fs:13};
 return`<circle cx='${cx}' cy='${cy+2}' r='${cfg.r}' fill='rgba(0,0,0,.15)'/>
  <circle cx='${cx}' cy='${cy}' r='${cfg.r}' fill='${cfg.bg}' stroke='${cfg.bd}' stroke-width='2.2'/>
  <circle cx='${cx}' cy='${cy}' r='${cfg.r-3.5}' fill='none' stroke='${cfg.bd}' stroke-width='1' opacity='.45'/>
  <text x='${cx}' y='${cy+cfg.fs*0.36}' font-size='${cfg.fs}' font-weight='700' text-anchor='middle' fill='${cfg.tx}'>${v}</text>`;
}

function coinsRowSvg(coins,lbl=''){
 const step=coins.some(v=>v>=20)?52:45,W=Math.max(160,coins.length*step+24),H=lbl?76:56;
 let s=`<svg viewBox='0 0 ${W} ${H}' width='${Math.min(310,W*1.12)}' style='display:block;margin:4px auto;background:var(--soft);border-radius:16px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${coins.join(' kr, ')} kr'>`;
 if(lbl)s+=`<text x='${W/2}' y='16' font-size='12' font-weight='600' text-anchor='middle' fill='currentColor'>${lbl}</text>`;
 const cy=lbl?46:28,ox=(W-(coins.length-1)*step)/2;
 coins.forEach((v,i)=>s+=moneyPieceSvg(v,ox+i*step,cy));
 return s+'</svg>';
}

function priceCardSvg(item,coins){
 const hasCoins=coins&&coins.length>0;
 const W=hasCoins?296:180;
 let s=`<svg viewBox='0 0 ${W} 86' width='${hasCoins?290:176}' style='display:block;margin:4px auto;background:var(--soft);border-radius:18px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${item.n} ${item.p} kr'>`;
 s+=`<rect x='10' y='10' width='112' height='66' rx='14' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
 s+=`<text x='38' y='54' font-size='34' text-anchor='middle'>${item.em}</text>`;
 s+=`<rect x='62' y='24' width='50' height='36' rx='10' fill='var(--sun)' stroke='#c98a00' stroke-width='1.8'/>`;
 s+=`<text x='87' y='47' font-size='16' font-weight='700' text-anchor='middle' fill='#4a3600'>${item.p} kr</text>`;
 if(hasCoins){
  s+=`<text x='209' y='21' font-size='12' font-weight='600' text-anchor='middle' fill='currentColor'>Dina pengar:</text>`;
  const step=Math.min(48,150/Math.max(1,coins.length)),ox=209-(coins.length-1)*step/2;
  coins.forEach((v,i)=>s+=moneyPieceSvg(v,ox+i*step,52));
 }
 return s+'</svg>';
}

function twoItemsSvg(a,b){
 return`<svg viewBox='0 0 280 82' width='272' style='display:block;margin:4px auto;background:var(--soft);border-radius:18px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${a.p} kr och ${b.p} kr'>
  <rect x='10' y='10' width='112' height='62' rx='14' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>
  <text x='38' y='52' font-size='32' text-anchor='middle'>${a.em}</text>
  <rect x='62' y='23' width='48' height='34' rx='9' fill='var(--sun)'/><text x='86' y='45' font-size='15' font-weight='700' text-anchor='middle' fill='#4a3600'>${a.p} kr</text>
  <text x='140' y='49' font-size='24' font-weight='700' text-anchor='middle' fill='currentColor'>+</text>
  <rect x='158' y='10' width='112' height='62' rx='14' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>
  <text x='186' y='52' font-size='32' text-anchor='middle'>${b.em}</text>
  <rect x='210' y='23' width='48' height='34' rx='9' fill='var(--sun)'/><text x='234' y='45' font-size='15' font-weight='700' text-anchor='middle' fill='#4a3600'>${b.p} kr</text>
 </svg>`;
}

function changeLineSvg(from,to,done){
 const diff=to-from,mid=(from<10&&to>10)?10:(from<20&&to>20)?20:null;
 let s=`<svg viewBox='0 0 300 78' width='290' style='display:block;margin:4px auto;background:var(--soft);border-radius:14px' role='img' aria-label='Växeltallinje från ${from} till ${to}'>`;
 s+=`<line x1='34' y1='52' x2='266' y2='52' stroke='currentColor' stroke-width='2.5'/>`;
 const dot=(x,lbl,col)=>`<circle cx='${x}' cy='52' r='6' fill='${col}'/><text x='${x}' y='70' font-size='12' font-weight='700' text-anchor='middle' fill='currentColor'>${lbl} kr</text>`;
 const arc=(x1,x2,lbl,col)=>{const xm=(x1+x2)/2;return`<path d='M${x1} 49 Q${xm} 14 ${x2} 49' fill='none' stroke='${col}' stroke-width='2.5'/><polygon points='${x2},49 ${x2-6},43 ${x2-5},50' fill='${col}'/><text x='${xm}' y='22' font-size='12' font-weight='700' text-anchor='middle' fill='${col}'>${lbl}</text>`};
 if(mid){
  const mx=150;
  s+=arc(34,mx,'+'+(mid-from)+' kr','var(--acc)')+arc(mx,266,'+'+(to-mid)+' kr','var(--pink)');
  s+=dot(34,from,'var(--acc)')+dot(mx,mid,'var(--sun)')+dot(266,to,'var(--ok)');
 }else{
  s+=arc(34,266,done?`+${diff} kr`:'+? kr','var(--pink)');
  s+=dot(34,from,'var(--acc)')+dot(266,to,'var(--ok)');
 }
 return s+'</svg>';
}

function makeCoins(sum){
 const res=[];let r=sum;
 for(const c of [50,20,10,5,2,1])while(r>=c){res.push(c);r-=c}
 return res;
}

const nearKr=ans=>{
 const o=new Set([ans]);
 for(const d of shuf([1,-1,2,-2,3,5,-5,10,-10]))if(o.size<4&&ans+d>=1)o.add(ans+d);
 return shuf([...o]).map(x=>x+' kr');
};

function tfSvg(a,b,mv){const frame=(ox,n1,n2,dash)=>{let s=`<rect x='${ox}' y='4' width='132' height='54' rx='8' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
 for(let i=0;i<10;i++){const c=i%5,r=Math.floor(i/5),cx=ox+15+c*25,cy=18+r*26;
  s+=`<circle cx='${cx}' cy='${cy}' r='9' fill='${i<n1?'var(--acc)':i<n1+n2?'var(--pink)':'none'}' stroke='${i<n1?'var(--acc)':i<n1+n2?'var(--pink)':'currentColor'}' stroke-width='1.5' ${i>=n1&&i<n1+n2&&dash?"stroke-dasharray='3 2'":i>=n1+n2?"opacity='.25'":''}/>`}
 return s};
 if(mv>0)return`<svg viewBox='0 0 310 64' width='100%' style='max-width:310px' role='img' aria-label='Tiobräda'>${frame(2,a,mv,1)}<text x='155' y='38' font-size='20' text-anchor='middle' fill='currentColor'>→</text>${frame(176,0,b-mv,0)}</svg>`;
 return`<svg viewBox='0 0 140 64' width='150' role='img' aria-label='Tiobräda'>${frame(4,a,b,0)}</svg>`;
}

function nlSvg(x,y,a,done){const lo=Math.max(0,a-1),hi=Math.min(20,x+1),sp=Math.max(1,hi-lo),px=v=>18+(v-lo)/sp*274;
 const arc=(p,q,lbl,col)=>{const x1=px(p),x2=px(q),xm=(x1+x2)/2,h=Math.min(34,Math.max(16,Math.abs(x1-x2)*.42));
  return`<path d='M${x1} 54 Q${xm} ${54-h*2} ${x2} 54' fill='none' stroke='${col}' stroke-width='2.5'/><polygon points='${x2},54 ${x2+5},48 ${x2+6},55' fill='${col}'/>${lbl?`<text x='${xm}' y='${Math.max(12,50-h)}' font-size='12' font-weight='600' text-anchor='middle' fill='${col}'>${lbl}</text>`:''}`};
 let s=`<svg viewBox='0 0 310 82' width='100%' style='max-width:310px' role='img' aria-label='Tallinje'><line x1='14' y1='56' x2='296' y2='56' stroke='currentColor' stroke-width='2'/>`;
 for(let v=lo;v<=hi;v++){const xx=px(v),key=v===x||v===10||(done&&v===a);
  s+=`<line x1='${xx}' y1='51' x2='${xx}' y2='61' stroke='currentColor' stroke-width='${key?2.5:1.5}'/>`;
  if(sp<=12||v%2===0||key)s+=`<text x='${xx}' y='75' font-size='12' font-weight='${key?600:400}' text-anchor='middle' fill='currentColor'>${v===a&&!done?'?':v}</text>`}
 if(x>10&&a<10){s+=arc(x,10,'−'+(x-10),'var(--acc)')+arc(10,a,'−'+(10-a),'var(--pink)')+`<circle cx='${px(10)}' cy='56' r='4.5' fill='var(--sun)' stroke='currentColor' stroke-width='1.5'/>`}
 else if(y<=6){for(let i=0;i<y;i++)s+=arc(x-i,x-i-1,i===0?'−1':'','var(--pink)')}
 else s+=arc(x,a,'−'+y,'var(--pink)');
 s+=`<circle cx='${px(x)}' cy='56' r='5' fill='var(--acc)'/>`;
 if(done)s+=`<circle cx='${px(a)}' cy='56' r='5.5' fill='var(--pink)'/>`;
 return s+'</svg>';
}

function pilesSvg(h){const box=(ox)=>{let s=`<rect x='${ox}' y='4' width='112' height='54' rx='12' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
 for(let i=0;i<h;i++)s+=`<circle cx='${ox+18+(i%5)*19}' cy='${20+Math.floor(i/5)*22}' r='6.5' fill='var(--pink)'/>`;return s};
 return`<svg viewBox='0 0 250 62' width='240' role='img' aria-label='Två lika stora högar'>${box(4)}${box(134)}</svg>`;
}

function rodsSvg(t,e){const W=Math.max(140,t*22+Math.ceil(e/2)*20+30);
 let s=`<svg viewBox='0 0 ${W} 76' width='${Math.min(280,W*1.2)}' role='img' aria-label='Tiostavar och ental'>`;
 for(let i=0;i<t;i++){const x=10+i*22;s+=`<rect x='${x}' y='6' width='14' height='62' rx='3' fill='var(--acc)'/>`;for(let k=1;k<10;k++)s+=`<line x1='${x}' y1='${6+k*6.2}' x2='${x+14}' y2='${6+k*6.2}' stroke='var(--card)' stroke-width='1'/>`}
 const ox=16+t*22;for(let j=0;j<e;j++)s+=`<circle cx='${ox+Math.floor(j/2)*18}' cy='${24+(j%2)*24}' r='6.5' fill='var(--pink)'/>`;
 return s+'</svg>';
}

function howBox(q,done){const w=q.how;if(!w)return'';let v='',tx='',tip='';
 if(w.t==='add'){const{x,y}=w,ans=x+y,res=done?ans:'?';
  if(Math.abs(x-y)===1&&Math.min(x,y)>=3){const m=Math.min(x,y);v=nearDblSvg(m);tx=`<b>Nära dubblor!</b> Du kan dubbeln ${m} + ${m} = ${m*2}. Lägg bara till <b>1</b> extra → <b>${res}</b>.`;tip=`Fråga: "Vad är dubbelt så mycket som ${m}? Lägg sedan till 1 till!"`}
  else if(x<10&&y<10&&ans>10){const mv=10-x,rem=y-mv;v=tfSvg(x,y,mv);tx=`<b>Tiokompisar!</b> Flytta <b>${mv}</b> från ${y} till ${x} så fylls en hel tiobräda (10). Kvar blir <b>${rem}</b>. Då ser du att 10 + ${rem} = <b>${res}</b>.`;tip=`Fråga: "Vilken tiokompis behöver ${x} för att bli 10? Hur många blir då kvar av ${y}?"`}
  else if(ans===10){v=tfSvg(x,y,0);tx=`<b>Tiokompisar!</b> ${x} och ${y} fyller tillsammans precis en hel tiobräda = <b>${res}</b>.`;tip=`Öva på att se att ${x} + ${y} alltid blir 10 direkt utan att räkna ett steg i taget.`}
  else if(x===y&&x<=9){v=pilesSvg(x);tx=`<b>Dubblor!</b> Två lika stora högar med ${x} i varje: ${x} + ${x} = <b>${res}</b>.`;tip=`Dubblor är superbra hållpunkter att lära sig utantill.`}
  else if(x>=10&&ans<=20){const o1=x-10;v=tfSvg(o1,y,0);tx=`<b>Tänk tiotalet för sig:</b> 10 + (${o1} + ${y}) = 10 + ${o1+y} = <b>${res}</b>.`;tip=`Visa att tiotalet (10) ligger kvar medan ni lägger ihop entalen ${o1} och ${y}.`}
  else{const bg=Math.max(x,y),sm=Math.min(x,y);v=tfSvg(bg,sm,0);tx=`Börja på det största talet (<b>${bg}</b>) och lägg till <b>${sm}</b> prickar i tiobrädan → <b>${res}</b>.`;tip=`Uppmuntra henne att börja från ${bg} i stället för att räkna om från 1.`}}
 else if(w.t==='sub'){const{x,y}=w,ans=x-y,res=done?ans:'?';v=nlSvg(x,y,ans,done)+bondSvg(x,y,ans,2,done);
  if(x>10&&ans<10){const t1=x-10,t2=y-t1;tx=`<b>Mellanlanda på 10!</b> Hoppa först bakåt <b>${t1}</b> steg från ${x} till 10. Hoppa sedan <b>${t2}</b> steg till → <b>${res}</b>.`;tip=`Dela upp hoppet vid 10: "Hur många steg är det från ${x} ner till 10?"`}
  else if(x===10){tx=`<b>Tiokompisar!</b> 10 minus <b>${y}</b> ger tiokompisen <b>${res}</b> (eftersom ${y} + ${ans} = 10).`;tip=`Koppla ihop plus och minus: "Vilken tiokompis har ${y}?"`}
  else{tx=`Börja på <b>${x}</b> på tallinjen och hoppa <b>${y}</b> steg bakåt → <b>${res}</b>.`;tip=`Peka på ${x} på tallinjen och räkna hoppen bakåt tillsammans.`}}
 else if(w.t==='tun'){v=tunnelSvg(w.tot,w.vis,w.obj,done)+bondSvg(w.tot,w.vis,w.tot-w.vis,2,done);tx=`Helheten är <b>${w.tot}</b> ${OBJ[w.obj].n} och <b>${w.vis}</b> syns utanför. Inne i skattkistan gömmer sig <b>${done?w.tot-w.vis:'?'}</b> stycken.`;tip=`Fråga: "Hur många fattas från ${w.vis} upp till ${w.tot}?" (Subtraktion som del–helhet).`}
 else if(w.t==='mul'){const{g,per,miss,obj='coin',pirate,flip}=w,tot=g*per,res=done?(miss?g:tot):'?';
  const r=flip?per:g,c=flip?g:per;
  v=arraySvg(g,per,!!flip)+`<button type='button' class='small' style='margin:2px 0 6px;padding:6px 12px;min-height:38px;background:var(--sun);color:#4a3600;font-weight:600' onclick='R.qs[R.i].how.flip=!R.qs[R.i].how.flip;render()'>🔄 Vänd rutnätet (${r}·${c} ↔ ${c}·${r})</button>`;
  tx=miss
   ?`Räkna hur många rader med <b>${per}</b> i varje som blir <b>${tot}</b> rutor tillsammans → <b>${res}</b>.`
   :(flip?`<b>Vänt rutnät (kommutativa lagen)!</b> ${per} rader med ${g} i varje ger exakt lika många som ${g} · ${per} = <b>${res}</b>.`:`<b>${g} rader</b> med <b>${per}</b> i varje: ${Array(g).fill(per).join(' + ')} = <b>${res}</b>.`);
  tip=pirate?`Talen du multiplicerar (${g} och ${per}) kallas för <b>faktorer</b>, och svaret (${tot}) kallas <b>produkt</b>. Tryck på ”Vänd rutnätet” för att se att ordningen inte ändrar svaret!`:`Tryck på ”Vänd rutnätet” tillsammans – att se att 3·4 och 4·3 har lika många prickar halverar antalet tabeller att lära sig!`}
 else if(w.t==='place'){v=rodsSvg(w.tens,w.ones);tx=`Talet <b>${w.n}</b> består av <b>${w.tens}</b> tiostav${w.tens>1?'ar':''} (tiotal) och <b>${w.ones}</b> lös${w.ones!==1?'a':''} prick${w.ones!==1?'ar':''} (ental).`;tip=`Peka på siffrorna i ${w.n}: första siffran visar tiostavarna, andra visar entalen.`}
 else if(w.t==='hd'){v=pilesSvg(w.h);tx=w.mode==='dbl'?`<b>Dubbelt</b> så mycket som ${w.h} är två lika stora högar med ${w.h} i varje: ${w.h} + ${w.h} = <b>${done?w.h*2:'?'}</b>.`:`Dela <b>${w.h*2}</b> i två lika stora högar. I varje hög hamnar <b>${done?w.h:'?'}</b>.`;tip=`Jämför med att dela rättvist i två lika stora högar.`}
 else if(w.t==='frac'){tx=`Cirkeln är delad i <b>${w.p}</b> lika stora delar och <b>${w.s}</b> av dem är färgade → <b>${done?w.a:'?'}</b>.`;tip=`Räkna först hur många delar hela cirkeln är delad i, och sedan hur många som är färgade.`}
 else if(w.t==='fracset'){v=groupRowSvg(w.obj,w.den,w.per,true);tx=`Dela upp alla <b>${w.tot}</b> ${OBJ[w.obj].n} i <b>${w.den} lika stora högar</b>. I den gula högen (en ${w.den===2?'halv':w.den===3?'tredjedel':'fjärdedel'}) ligger <b>${done?w.per:'?'}</b> stycken.`;tip=`Tänk rättvis delning: "Om ${w.den} kompisar delar lika på ${w.tot} ${OBJ[w.obj].n}, hur många får var och en?"`}
 else if(w.t==='seq'){tx=`Varje steg ${w.dn?'minskar':'ökar'} med <b>${w.d}</b>. ${w.f2} ${w.dn?'−':'+'} ${w.d} = <b>${done?w.f3:'?'}</b>.`;tip=`Fråga: "Hur mycket hoppar vi mellan ${w.f0} och ${w.f1}?"`}
 else if(w.t==='open'){const kn=w.w===0?w.b:w.a,ans=w.w===0?w.a:w.b;v=bondSvg(w.c,w.a,w.b,w.w===0?1:2,done);tx=`Helheten är <b>${w.c}</b> och den ena delen är <b>${kn}</b>. Det som fattas upp till ${w.c} är <b>${done?ans:'?'}</b>.`;tip=`Tänk delar och helhet: vad fattas för att nå upp till ${w.c}?`}
 else if(w.t==='geo'){v=w.vis||'';tx=w.tx;tip=w.tip}
 else if(w.t==='sym'){v=w.vis||'';tx=w.tx;tip=w.tip}
 else if(w.t==='clock'){
  const h12=w.h%12||12,nx12=(w.h+1)%12||12,res=done?w.a:'?',hh=String(w.h).padStart(2,'0');
  v=clockSvg(w.h,w.m,true);
  let mRule='';
  if(w.m===0)mRule=`långa visaren pekar rakt upp på <b>12</b> (hel timme, <b>:00</b>)`;
  else if(w.m===15)mRule=`långa visaren pekar på <b>3</b> – den gula tårtbiten är en fjärdedels timme (<b>15 min = kvart över</b>, <b>:15</b>)`;
  else if(w.m===30)mRule=`långa visaren pekar rakt ner på <b>6</b> – ett halvt varv (<b>30 min = halv</b>, <b>:30</b>)`;
  else mRule=`långa visaren pekar på <b>9</b> – det är en fjärdedel kvar till nästa hela timme (<b>45 min = kvart i ${nx12}</b>, <b>:45</b>). Timvisaren är nästan framme vid ${nx12}, men klockan är fortfarande på timme <b>${hh}</b>`;
  let rule='';
  if(w.h===0)rule=`<b>🌙 Natt</b> är dygnets början (första varvet), då heter midnattstimmen <b>00</b>`;
  else if(w.h>=1&&w.h<=5)rule=`<b>🌙 Natt</b> är på dygnets första varv, så vi skriver timmen direkt: <b>${hh}</b>`;
  else if(w.h>=6&&w.h<=11)rule=`<b>🌅 Morgon</b> är på dygnets första varv (före lunch), så vi skriver timmen direkt: <b>${hh}</b>`;
  else if(w.h===12)rule=`<b>☀️ Dag</b> klockan 12 är mitt på dagen, då skriver vi <b>12</b>`;
  else if(w.h>=13&&w.h<=17)rule=`<b>☀️ Dag</b> efter lunch är på dygnets andra varv (+12): <b>12 + ${h12} = ${hh}</b>`;
  else rule=`<b>🌆 Kväll</b> är på dygnets andra varv (+12): <b>12 + ${h12} = ${hh}</b>`;
  tx=`Korta visaren visar timmen (<b>${h12}</b>) och ${mRule}. ${rule} → <b>${res}</b>.`;
  tip=w.m===45
   ?`Vid kvart i (:45) brukar många vilja skriva nästa timme – peka på den rosa tårtbiten som visar att det fortfarande fattas 15 minuter till ${String((w.h+1)%24).padStart(2,'0')}:00!`
   :`Kom-ihåg-knepet: Under 🌙 Natt och 🌅 Morgon (första varvet) skriver vi siffran direkt, men under ☀️ Dag (efter 12) och 🌆 Kväll (andra varvet) lägger vi till +12!`;
 }
 else if(w.t==='money'){v=w.visFn?w.visFn(done):(w.vis||'');tx=w.tx;tip=w.tip}
 else if(w.t==='sv'){
  const boxHtml=w.boxes.map(b=>{
   const multi=b.length>1,show=done?b:(multi?'?':b);
   return`<span style="display:inline-flex;align-items:center;justify-content:center;min-width:36px;height:42px;padding:0 8px;margin:2px;border-radius:10px;font-size:20px;font-weight:700;background:${multi?'var(--sun)':'var(--card)'};color:${multi?'#4a3600':'currentColor'};border:2.5px solid ${multi?'#c98a00':'var(--acc)'}">${esc(show)}</span>`;
  }).join('');
  v=`<div style="margin:6px 0"><div class="small" style="margin-bottom:4px"><b>Ljudrutor (${w.boxes.length} språkljud):</b></div><div style="display:flex;justify-content:center;flex-wrap:wrap">${boxHtml}</div></div>`;
  tx=`<b>${esc(w.cat)}:</b> ${done?w.rule:`Ordet har <b>${w.boxes.length}</b> språkljud. Den gula rutan visar var stavningsregeln sitter!`}`;
  tip=`Peka på en ljudruta i taget medan ni säger ordet långsamt – då hör och ser hon hur bokstäverna i den gula rutan samarbetar om ett enda ljud!`;
 }
 else if(w.t==='en'){
  tx=`<b>${esc(w.sv)}</b> heter <b>${esc(w.en)}</b> på engelska. ${w.tip}`;
  tip=`Säg det engelska ordet "${w.en}" högt tillsammans några gånger och peka på bilden!`;
  const plain=tx.replace(/<[^>]+>/g,'');
  return`<div class='how'><p>${tx}</p><div class='row' style='margin-top:6px'><button class='small' style='padding:6px 10px;min-height:38px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakEn('${jsStr(w.en)}')">🇬🇧 Lyssna: "${esc(w.en)}"</button><button class='small' style='padding:6px 10px;min-height:38px;background:var(--card)' onclick="say('${jsStr(plain)}')">🔊 Förklaring</button></div><div class='tip'>💬 <b>Tips till vuxen:</b> ${tip}</div></div>`;
 }
 else if(w.t==='fr'){
  tx=`<b>${esc(w.sv)}</b> heter <b>${esc(w.fr)}</b> på franska. ${w.tip}`;
  tip=`Säg det franska ordet "${w.fr}" högt tillsammans – kanske vill hon visa Papi och Mami nästa gång ni pratar!`;
  const plain=tx.replace(/<[^>]+>/g,'');
  return`<div class='how'><p>${tx}</p><div class='row' style='margin-top:6px'><button class='small' style='padding:6px 10px;min-height:38px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakFr('${jsStr(w.fr)}')">🇫🇷 Lyssna: "${esc(w.fr)}"</button><button class='small' style='padding:6px 10px;min-height:38px;background:var(--card)' onclick="say('${jsStr(plain)}')">🔊 Förklaring</button></div><div class='tip'>💬 <b>Tips till vuxen:</b> ${tip}</div></div>`;
 }
 else if(w.t==='subi'){v=w.vis;tx=w.tx;tip=`Uppmuntra henne att se grupperna (t.ex. en hel rad med 5, eller par om 2) i stället för att räkna ett föremål i taget.`}
 else if(w.t==='fact'){v=w.vis||'';tx=done?`💡 <b>Visste du att:</b> ${w.tx}`:`🔎 <b>Ledtråd:</b> ${w.hint}`;tip=w.tip}
 const plain=tx.replace(/<[^>]+>/g,'').replace(/\?/g,'vad');
 return`<div class='how'>${v}<p>${tx}</p><button class='small' style='padding:6px 12px;min-height:38px;background:var(--card)' onclick="say('${jsStr(plain)}')">🔊 Läs förklaringen</button><div class='tip'>💬 <b>Tips till vuxen:</b> ${tip}</div></div>`;
}

/* --- GEOMETRI & SYMMETRI (LGR22 ÅK 1-3) --- */
const GEO_SHAPES=[
 {n:'en triangel',corners:3,sides:3,
  svg:`<svg viewBox='0 0 140 110' width='136'><polygon points='70,14 122,94 18,94' fill='#ffd166' stroke='#23403b' stroke-width='3' stroke-linejoin='round'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><polygon points='70,14 122,94 18,94' fill='#ffd166' stroke='#23403b' stroke-width='3' stroke-linejoin='round'/><circle cx='70' cy='14' r='6' fill='#ef6f9a'/><circle cx='122' cy='94' r='6' fill='#ef6f9a'/><circle cx='18' cy='94' r='6' fill='#ef6f9a'/></svg>`,
  tx:'En <b>triangel</b> har <b>3 hörn</b> (markerade i rosa) och <b>3 raka sidor</b>.'},
 {n:'en kvadrat',corners:4,sides:4,
  svg:`<svg viewBox='0 0 140 110' width='136'><rect x='34' y='19' width='72' height='72' fill='#5cc8b9' stroke='#23403b' stroke-width='3'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><rect x='34' y='19' width='72' height='72' fill='#5cc8b9' stroke='#23403b' stroke-width='3'/><circle cx='34' cy='19' r='6' fill='#ef6f9a'/><circle cx='106' cy='19' r='6' fill='#ef6f9a'/><circle cx='34' cy='91' r='6' fill='#ef6f9a'/><circle cx='106' cy='91' r='6' fill='#ef6f9a'/></svg>`,
  tx:'En <b>kvadrat</b> har <b>4 hörn</b> och <b>4 lika långa sidor</b>.'},
 {n:'en rektangel',corners:4,sides:4,
  svg:`<svg viewBox='0 0 140 110' width='136'><rect x='16' y='28' width='108' height='54' fill='#ef6f9a' stroke='#23403b' stroke-width='3'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><rect x='16' y='28' width='108' height='54' fill='#ef6f9a' stroke='#23403b' stroke-width='3'/><circle cx='16' cy='28' r='6' fill='#ffd166'/><circle cx='124' cy='28' r='6' fill='#ffd166'/><circle cx='16' cy='82' r='6' fill='#ffd166'/><circle cx='124' cy='82' r='6' fill='#ffd166'/></svg>`,
  tx:'En <b>rektangel</b> har <b>4 hörn</b> och <b>4 sidor</b> där motstående sidor är lika långa.'},
 {n:'en cirkel',corners:0,sides:0,
  svg:`<svg viewBox='0 0 140 110' width='136'><circle cx='70' cy='55' r='38' fill='#a78bfa' stroke='#23403b' stroke-width='3'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><circle cx='70' cy='55' r='38' fill='#a78bfa' stroke='#23403b' stroke-width='3'/><circle cx='70' cy='55' r='4' fill='#fff'/></svg>`,
  tx:'En <b>cirkel</b> är helt rund och har <b>0 hörn</b>.'},
 {n:'ett klot',corners:0,sides:0,
  svg:`<svg viewBox='0 0 140 110' width='136'><circle cx='70' cy='55' r='38' fill='#38bdf8' stroke='#23403b' stroke-width='3'/><ellipse cx='70' cy='55' rx='38' ry='13' fill='none' stroke='#fff' stroke-width='2' stroke-dasharray='5 4'/><circle cx='57' cy='40' r='7' fill='#fff' opacity='.55'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><circle cx='70' cy='55' r='38' fill='#38bdf8' stroke='#23403b' stroke-width='3'/><ellipse cx='70' cy='55' rx='38' ry='13' fill='none' stroke='#fff' stroke-width='2' stroke-dasharray='5 4'/></svg>`,
  tx:'Ett <b>klot</b> är ett tredimensionellt (3D) föremål som är runt åt alla håll – precis som en fotboll eller jordglob!'},
 {n:'en kub',corners:8,sides:6,
  svg:`<svg viewBox='0 0 140 110' width='136'><polygon points='42,36 86,36 86,80 42,80' fill='#fbbf24' stroke='#23403b' stroke-width='2.5'/><polygon points='42,36 62,20 106,20 86,36' fill='#fde68a' stroke='#23403b' stroke-width='2.5'/><polygon points='86,36 106,20 106,64 86,80' fill='#f59e0b' stroke='#23403b' stroke-width='2.5'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><polygon points='42,36 86,36 86,80 42,80' fill='#fbbf24' stroke='#23403b' stroke-width='2.5'/><polygon points='42,36 62,20 106,20 86,36' fill='#fde68a' stroke='#23403b' stroke-width='2.5'/><polygon points='86,36 106,20 106,64 86,80' fill='#f59e0b' stroke='#23403b' stroke-width='2.5'/></svg>`,
  tx:'En <b>kub</b> är en 3D-kropp med 6 lika stora kvadratiska sidor och 8 hörn – precis som en tärning!'},
 {n:'en cylinder',corners:0,sides:2,
  svg:`<svg viewBox='0 0 140 110' width='136'><rect x='42' y='28' width='56' height='54' fill='#4caf7a' stroke='#23403b' stroke-width='2.5'/><ellipse cx='70' cy='82' rx='28' ry='10' fill='#4caf7a' stroke='#23403b' stroke-width='2.5'/><ellipse cx='70' cy='28' rx='28' ry='10' fill='#86efac' stroke='#23403b' stroke-width='2.5'/></svg>`,
  vSvg:`<svg viewBox='0 0 140 110' width='136'><rect x='42' y='28' width='56' height='54' fill='#4caf7a' stroke='#23403b' stroke-width='2.5'/><ellipse cx='70' cy='82' rx='28' ry='10' fill='#4caf7a' stroke='#23403b' stroke-width='2.5'/><ellipse cx='70' cy='28' rx='28' ry='10' fill='#86efac' stroke='#23403b' stroke-width='2.5'/></svg>`,
  tx:'En <b>cylinder</b> är en 3D-kropp med två platta runda ändar och en rund mantelyta – som en konservburk eller hushållsrulle!'}
];

const SYM_CASES=[
 {ok:true,
  svg:`<svg viewBox='0 0 160 110' width='154'><ellipse cx='58' cy='42' rx='24' ry='16' fill='#ef6f9a'/><ellipse cx='102' cy='42' rx='24' ry='16' fill='#ef6f9a'/><ellipse cx='62' cy='68' rx='18' ry='13' fill='#ffd166'/><ellipse cx='98' cy='68' rx='18' ry='13' fill='#ffd166'/><rect x='77' y='26' width='6' height='56' rx='3' fill='#23403b'/><line x1='80' y1='8' x2='80' y2='102' stroke='#2f8f83' stroke-width='3' stroke-dasharray='6 4'/></svg>`,
  tx:'<b>Ja!</b> Fjärilens vänstra och högra vingar är exakta spegelbilder av varandra längs symmetrilinjen.'},
 {ok:true,
  svg:`<svg viewBox='0 0 160 110' width='154'><path d='M80 90 C30 60 30 22 60 22 C72 22 80 32 80 32 C80 32 88 22 100 22 C130 22 130 60 80 90 Z' fill='#ef4444'/><line x1='80' y1='8' x2='80' y2='102' stroke='#2f8f83' stroke-width='3' stroke-dasharray='6 4'/></svg>`,
  tx:'<b>Ja!</b> Om du viker hjärtat längs den streckade linjen hamnar halvorna exakt ovanpå varandra.'},
 {ok:false,
  svg:`<svg viewBox='0 0 160 110' width='154'><rect x='46' y='24' width='34' height='62' fill='#38bdf8'/><polygon points='80,24 126,86 80,86' fill='#fbbf24'/><line x1='80' y1='8' x2='80' y2='102' stroke='#2f8f83' stroke-width='3' stroke-dasharray='6 4'/></svg>`,
  tx:'<b>Nej!</b> Vänstra sidan är en rektangel och högra sidan är en triangel – de är inte spegelbilder.'},
 {ok:false,
  svg:`<svg viewBox='0 0 160 110' width='154'><circle cx='58' cy='42' rx='20' r='20' fill='#4caf7a'/><rect x='80' y='52' width='36' height='32' rx='6' fill='#4caf7a'/><line x1='80' y1='8' x2='80' y2='102' stroke='#2f8f83' stroke-width='3' stroke-dasharray='6 4'/></svg>`,
  tx:'<b>Nej!</b> Halvorna sitter på olika höjd och har olika form, så linjen är inte en symmetrilinje.'}
];

function aq(l){const up=rnd(2),a=up?l:l.toLowerCase(),c=up?l.toLowerCase():l,lo=c===c.toLowerCase(),o=new Set([c]),cf=CF[c.toLowerCase()];if(cf)o.add(lo?cf:cf.toUpperCase());for(const x of shuf(AL.filter(z=>z!==l)))if(o.size<4)o.add(lo?x.toLowerCase():x);
 return{q:up?'Vilken liten bokstav hör ihop med den stora?':'Vilken stor bokstav hör ihop med den lilla?',v:`<div style='font-size:90px;font-weight:600;text-align:center'>${a}</div>`,o:shuf([...o]),a:c,l};
}
function startA(k){let L=AL;if(k==='alphap'){const w=(S.al&&S.al.cur&&S.al.cur.wrong)||[];L=[...w,...w]}
 if(!L.length){go('home');return}
 R={k,qs:shuf(L).map(aq),i:0,right:0};view='quiz';lock=false;render();
}
function sumA(){if(R.k==='alphap'){const c=S.al.cur;let x='';if(c&&!c.rd){c.rd=1;S.kp=(S.kp||0)+1;x='<p>+1 🍬 för att du övade extra!</p>';save()}R.sum=x+`<p>Bra jobbat! Gör hela testet igen och se hur mycket bättre du har blivit.</p><button class="big" onclick="start('alpha')">Gör testet igen</button>`;return}
 const w=R.wrong||[],p=S.al&&S.al.cur;S.al={prev:p,cur:{wrong:w}};
 let m=w.length?`<p>Öva extra på: <b>${w.join(' ')}</b></p>`:'<p>Inga fel alls! 🌟</p>';
 if(p){const d=p.wrong.length-w.length;m+=`<p>Förra gången: ${p.wrong.length} fel. Nu: ${w.length} fel.</p>`;if(d>0){S.stars+=d;S.kp=(S.kp||0)+d;m+=`<p style="font-size:24px">🎉 Du blev ${d} bättre! +${d} ⭐ +${d} 🍬</p>`}}
 if(w.length)m+=`<button class="big" onclick="start('alphap')">Öva på de svåra</button>`;
 R.sum=m;save();
}

const DECK={};
const SV_PIC={häst:'🐴',skola:'🏫',vänner:'🤝',kanin:'🐰',fågel:'🐦',sjö:'🏞️',tjej:'👧',glass:'🍦',stjärna:'⭐',lekplats:'🛝'};
function pickFact(k,bank){if(!DECK[k]||!DECK[k].length)DECK[k]=shuf(bank.slice());const x=DECK[k].pop();
 return{q:x.q,v:x.v,o:shuf([x.a,...x.w]),a:x.a,how:{t:'fact',vis:x.howVis||'',tx:x.tx,hint:x.hint,tip:x.tip}};
}
const near=(a)=>{const o=new Set([a]);for(const d of shuf([1,-1,2,-2,3,10,-10]))if(o.size<4&&a+d>=0)o.add(a+d);return shuf([...o])};
const GEN={
 klockan(){
  const mins=[0,15,30,45];
  const f=(h,m)=>String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'),h=rnd(24),m=mins[rnd(4)],a=f(h,m);
  const o=new Set([a,f((h+12)%24,m)]);
  if(m===45)o.add(f((h+1)%24,45));
  if(m===15)o.add(f(h,45));
  while(o.size<4)o.add(f(rnd(24),mins[rnd(4)]));
  return{q:'Vad är klockan? (24-timmarsklocka)',v:clockSvg(h,m,false),o:shuf([...o]),a,how:{t:'clock',h,m,a}};
 },
 money(){
  const k=rnd(4);
  if(k===0){
   const useBill=rnd(2),coins=useBill
    ?[[20,5,2],[20,10,5],[50,10,5],[20,20,5,1],[50,20,2]][rnd(5)]
    :Array.from({length:3+rnd(3)},()=>[1,2,5,10][rnd(4)]);
   const sum=coins.reduce((s,x)=>s+x,0),sorted=[...coins].sort((a,b)=>b-a);
   return{q:'Hur mycket pengar ligger på bordet?',v:coinsRowSvg(coins),o:nearKr(sum),a:sum+' kr',
    how:{t:'money',vis:coinsRowSvg(sorted,'Från störst till minst:'),tx:`Börja med de största sedlarna och mynten först: <b>${sorted.join(' + ')} = ${sum} kr</b>.`,tip:'Lär henne att alltid räkna de största valörerna (50 kr, 20 kr, 10 kr) först!'}};
  }
  if(k===1){
   const item=KIOSK_ITEMS[rnd(KIOSK_ITEMS.length)];
   const have=Math.max(1,item.p-(1+rnd(Math.min(8,item.p-1))));
   const diff=item.p-have,coins=makeCoins(have);
   return{q:`Du vill köpa ${item.n} för ${item.p} kr. Hur många kronor fattas?`,v:priceCardSvg(item,coins),o:nearKr(diff),a:diff+' kr',
    how:{t:'money',visFn:done=>changeLineSvg(have,item.p,done)+coinsRowSvg(makeCoins(diff),'Pengar som fattas:'),tx:`Du har <b>${have} kr</b> och varan kostar <b>${item.p} kr</b>. Räkna uppåt från ${have} till ${item.p}: <b>${diff} kr</b> fattas.`,tip:`Använd växeltallinjen och räkna uppåt tillsammans från ${have} kr upp till ${item.p} kr!`}};
  }
  if(k===2){
   const item=KIOSK_ITEMS[rnd(KIOSK_ITEMS.length)];
   const pay=item.p<10?10:item.p<20?20:50,back=pay-item.p,payCoins=[pay];
   return{q:`Du köper ${item.n} (${item.p} kr) och betalar med ${pay} kr. Hur mycket får du tillbaka i växel?`,v:priceCardSvg(item,payCoins),o:nearKr(back),a:back+' kr',
    how:{t:'money',visFn:done=>changeLineSvg(item.p,pay,done)+coinsRowSvg(makeCoins(back),'Växel tillbaka:'),tx:`Räkna uppåt från priset <b>${item.p} kr</b> till <b>${pay} kr</b> på tallinjen → <b>${back} kr</b> tillbaka i växel.`,tip:`Att räkna uppåt från priset till betalningen (och mellanlanda på 10 eller 20) är det säkraste sättet att räkna växel!`}};
  }
  const pool=shuf(KIOSK_ITEMS.slice(0,8));
  const a=pool[0],b=pool[1],tot=a.p+b.p;
  return{q:`Hur mycket kostar ${a.n} (${a.p} kr) och ${b.n} (${b.p} kr) tillsammans?`,v:twoItemsSvg(a,b),o:nearKr(tot),a:tot+' kr',
   how:{t:'money',vis:coinsRowSvg(makeCoins(tot),'Du kan betala med:'),tx:`Lägg ihop priserna: <b>${a.p} kr + ${b.p} kr = ${tot} kr</b>.`,tip:'Börja på det dyraste priset och lägg till det andra!'}};
 },
 matte(){const st=S.mstrat||'all',obj=OBJK[rnd(OBJK.length)],story=rnd(2);
  if(st==='ten'){if(rnd(2)){const x=1+rnd(9),y=10-x;return{q:story?`Du har ${x} ${OBJ[obj].n}. Hur många fler behövs för att få 10?`:`${x} + ? = 10`,v:story?objGridSvg(obj,x):'',o:near(y).map(String),a:String(y),how:{t:'add',x,y}}}
   const y=1+rnd(9),a=10-y;return{q:`10 − ${y} = ?`,o:near(a).map(String),a:String(a),how:{t:'sub',x:10,y}}}
  if(st==='dbl'){const m=2+rnd(8);if(rnd(2))return{q:story?`Två kompisar har ${m} ${OBJ[obj].n} var. Hur många har de tillsammans?`:`${m} + ${m} = ?`,v:story?groupRowSvg(obj,2,m):'',o:near(m*2).map(String),a:String(m*2),how:{t:'add',x:m,y:m}};
   const x=m,y=m+1;return{q:`${x} + ${y} = ?`,o:near(x+y).map(String),a:String(x+y),how:{t:'add',x,y}}}
  if(st==='over'){if(rnd(2)){const x=6+rnd(4),y=11-x+rnd(x-1);return{q:story?`Piraten har ${x} ${OBJ[obj].n} och hittar ${y} till. Hur många har piraten nu?`:`${x} + ${y} = ?`,o:near(x+y).map(String),a:String(x+y),how:{t:'add',x,y}}}
   const x=11+rnd(7),y=(x-10)+1+rnd(8-(x-10));return{q:`${x} − ${y} = ?`,o:near(x-y).map(String),a:String(x-y),how:{t:'sub',x,y}}}
  const k=rnd(3);
  if(k===0){const tot=[10,12,15,20][rnd(4)],vis=2+rnd(tot-3),ans=tot-vis;return{q:`Det finns ${tot} ${OBJ[obj].n} totalt. ${vis} syns utanför skattkistan. Hur många är gömda inuti?`,v:tunnelSvg(tot,vis,obj,0),o:near(ans).map(String),a:String(ans),how:{t:'tun',tot,vis,obj}}}
  if(k===1){const x=2+rnd(8),y=2+rnd(9);return{q:story?`Du har ${x} ${OBJ[obj].n} och får ${y} till. Hur många ${OBJ[obj].n} har du nu?`:`${x} + ${y} = ?`,o:near(x+y).map(String),a:String(x+y),how:{t:'add',x,y}}}
  const x=6+rnd(13),y=1+rnd(x-2);return{q:story?`Det låg ${x} ${OBJ[obj].n} i korgen, men capybaran åt upp ${y}. Hur många är kvar?`:`${x} − ${y} = ?`,o:near(x-y).map(String),a:String(x-y),how:{t:'sub',x,y}}},
 svenska(){
  if(!DECK.sv||!DECK.sv.length)DECK.sv=shuf(SV.slice());
  const w=DECK.sv.pop();
  const em=w[4]||SV_PIC[w[0]]||'📖';
  const cat=w[3]||'Stavning';
  const boxes=w[5]||[...w[0]];
  const rule=w[6]||`Lyssna noga på hur ordet ${w[0]} låter.`;
  const v=`<div class='tag' style='margin-bottom:6px'>${esc(cat)}</div><div style='width:84px;height:84px;margin:4px auto;border-radius:20px;background:var(--soft);border:2.5px solid rgba(47,143,131,.25);display:flex;align-items:center;justify-content:center;font-size:48px'>${em}</div>`;
  return{q:'Vilket ord är rätt stavat?',v,o:shuf(w.slice(0,3)),a:w[0],how:{t:'sv',word:w[0],boxes,rule,cat}};
 },
 engelska(){
  if(!DECK.en||!DECK.en.length)DECK.en=shuf(EN.slice());
  const w=DECK.en.pop();
  const sameCat=EN.filter(x=>x!==w&&x[2]===w[2]);
  const pool=sameCat.length>=3?sameCat:EN.filter(x=>x!==w);
  const mode=rnd(3);
  if(mode===0){
   const o=shuf([w[0],...shuf(pool).slice(0,3).map(x=>x[0])]);
   const vis=`<div class='tag' style='margin-bottom:6px'>🎧 Hörförståelse • ${esc(w[2])}</div><button type='button' class='big' style='background:var(--sun);color:#4a3600;margin:4px auto;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 0 #c98a00' onclick="speakEn('${jsStr(w[1])}')">🇬🇧 Lyssna på engelska</button>`;
   return{q:'Lyssna noga! Vad betyder det du hör?',v:vis,o,a:w[0],how:{t:'en',sv:w[0],en:w[1],tip:w[4]}};
  }
  if(mode===1){
   const o=shuf([w[0],...shuf(pool).slice(0,3).map(x=>x[0])]);
   const vis=langCardSvg(w)+`<button type='button' class='small' style='margin-top:4px;padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakEn('${jsStr(w[1])}')">🇬🇧 Lyssna på “${esc(w[1])}”</button>`;
   return{q:`Vad betyder “${w[1]}” på engelska?`,v:vis,o,a:w[0],how:{t:'en',sv:w[0],en:w[1],tip:w[4]}};
  }
  const o=shuf([w[1],...shuf(pool).slice(0,3).map(x=>x[1])]);
  return{q:`Hur säger man “${w[0]}” på engelska?`,v:langCardSvg(w),o,a:w[1],how:{t:'en',sv:w[0],en:w[1],tip:w[4]}};
 },
 franska(){
  if(!DECK.fr||!DECK.fr.length)DECK.fr=shuf(FR.slice());
  const w=DECK.fr.pop();
  const sameCat=FR.filter(x=>x!==w&&x[2]===w[2]);
  const pool=sameCat.length>=3?sameCat:FR.filter(x=>x!==w);
  const mode=rnd(3);
  if(mode===0){
   const o=shuf([w[0],...shuf(pool).slice(0,3).map(x=>x[0])]);
   const vis=`<div class='tag' style='margin-bottom:6px'>🎧 Hörförståelse • ${esc(w[2])}</div><button type='button' class='big' style='background:var(--sun);color:#4a3600;margin:4px auto;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 0 #c98a00' onclick="speakFr('${jsStr(w[1])}')">🇫🇷 Lyssna på franska</button>`;
   return{q:'Lyssna noga! Vad betyder det du hör?',v:vis,o,a:w[0],how:{t:'fr',sv:w[0],fr:w[1],tip:w[4]}};
  }
  if(mode===1){
   const o=shuf([w[0],...shuf(pool).slice(0,3).map(x=>x[0])]);
   const vis=langCardSvg(w)+`<button type='button' class='small' style='margin-top:4px;padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakFr('${jsStr(w[1])}')">🇫🇷 Lyssna på “${esc(w[1])}”</button>`;
   return{q:`Vad betyder “${w[1]}” på franska?`,v:vis,o,a:w[0],how:{t:'fr',sv:w[0],fr:w[1],tip:w[4]}};
  }
  const o=shuf([w[1],...shuf(pool).slice(0,3).map(x=>x[1])]);
  return{q:`Hur säger man “${w[0]}” på franska?`,v:langCardSvg(w),o,a:w[1],how:{t:'fr',sv:w[0],fr:w[1],tip:w[4]}};
 },
 no(){return pickFact('no',NO_BANK)},
 so(){return pickFact('so',SO_BANK)},
 mult(){const t=S.tab||2,k=rnd(4),n=1+rnd(10),obj=OBJK[rnd(OBJK.length)];
  if(k===0){const m=2+rnd(6),tot=m*t,addStr=Array(m).fill(t).join(' + ')+' = '+tot,a=`${m} · ${t}`;
   const o=new Set([a]);while(o.size<4){const g=1+rnd(9);o.add(`${g} · ${t}`)}
   return{q:`I tabell ${t} tar du ${t} i taget. Vilket gångertal passar till bilden?`,v:`${groupRowSvg(obj,m,t)}<div style='font-size:21px;font-weight:600;margin-top:4px'>${addStr}</div>`,o:shuf([...o]),a,how:{t:'mul',g:m,per:t,miss:1,obj}}}
  if(k===1){const m=1+rnd(8);return{q:`Räkna grupperna! Hur många ${OBJ[obj].n} blir ${m} · ${t}?`,v:groupRowSvg(obj,m,t),o:near(m*t).map(String),a:String(m*t),how:{t:'mul',g:m,per:t,miss:0,obj}}}
  if(k===2)return{badge:'🏴‍☠️ Piraten har stulit produkten!',q:`Fyll i det som fattas: ${n} · ${t} = ?`,v:pirateBoatSvg(),o:near(n*t).map(String),a:String(n*t),how:{t:'mul',g:n,per:t,miss:0,obj,pirate:1}};
  const left=rnd(2);return{badge:'🏴‍☠️ Piraten har stulit en faktor!',q:left?`Vilken faktor saknas? ? · ${t} = ${n*t}`:`Vilken faktor saknas? ${n} · ? = ${n*t}`,v:pirateBoatSvg(),o:near(left?n:t).map(String),a:String(left?n:t),how:{t:'mul',g:n,per:t,miss:1,obj,pirate:1}}},
 plan(){const k=rnd(8),N=x=>near(x).map(String);
  if(k===0){const t=1+rnd(9),e=rnd(10),n=t*10+e,how={t:'place',n,tens:t,ones:e};return rnd(2)?{q:`Hur många tiotal är det i ${n}?`,o:N(t),a:String(t),how}:{q:`Hur många ental är det i ${n}?`,o:N(e),a:String(e),how}}
  if(k===1){const h=1+rnd(10);return rnd(2)?{q:`Vad är dubbelt så mycket som ${h}?`,o:N(h*2),a:String(h*2),how:{t:'hd',h,mode:'dbl'}}:{q:`Vad är hälften av ${h*2}?`,o:N(h),a:String(h),how:{t:'hd',h,mode:'hlf'}}}
  if(k===2){const W={'1/2':'en halv','1/3':'en tredjedel','2/3':'två tredjedelar','1/4':'en fjärdedel','3/4':'tre fjärdedelar'},p=[2,3,4][rnd(3)];let s=1+rnd(p-1);if(p===4&&s===2)s=3;const a=W[s+'/'+p],o=shuf([a,...shuf(Object.values(W).filter(x=>x!==a)).slice(0,3)]);
   let v=`<svg viewBox='0 0 120 120' width='140' role='img' aria-label='Cirkel i delar'>`;for(let i=0;i<p;i++){const A=-Math.PI/2+i*2*Math.PI/p,B=-Math.PI/2+(i+1)*2*Math.PI/p,P=(g)=>(60+52*Math.cos(g)).toFixed(1)+' '+(60+52*Math.sin(g)).toFixed(1);v+=`<path d='M60 60 L${P(A)} A52 52 0 0 1 ${P(B)} Z' fill='${i<s?'#ef6f9a':'#fff'}' stroke='currentColor' stroke-width='3' stroke-linejoin='round'/>`}
   return{q:'Hur stor del av cirkeln är färgad?',v:v+'</svg>',o,a,how:{t:'frac',s,p,a}}}
  if(k===3){const d=[1,2,3,5,10][rnd(5)],dn=rnd(2),s=dn?45+rnd(10):rnd(10),f=i=>s+(dn?-1:1)*d*i;return{q:`Vilket tal saknas? ${f(0)}, ${f(1)}, ${f(2)}, __, ${f(4)}`,o:N(f(3)),a:String(f(3)),how:{t:'seq',f0:f(0),f1:f(1),f2:f(2),f3:f(3),d,dn}}}
  if(k===4){const a=1+rnd(9),b=1+rnd(9),c=a+b,w=rnd(3),how={t:'open',a,b,c,w};return w===0?{q:`? + ${b} = ${c}`,o:N(a),a:String(a),how}:w===1?{q:`${a} + ? = ${c}`,o:N(b),a:String(b),how}:{q:`${c} − ? = ${a}`,o:N(b),a:String(b),how}}
  if(k===5){
   const sh=GEO_SHAPES[rnd(GEO_SHAPES.length)];
   if(rnd(2)===0||sh.corners===0){
    const o=shuf([sh.n,...shuf(GEO_SHAPES.filter(x=>x!==sh)).slice(0,3).map(x=>x.n)]);
    return{q:'Vilken geometrisk figur visas på bilden?',v:sh.svg,o,a:sh.n,how:{t:'geo',vis:sh.vSvg,tx:sh.tx,tip:'Titta på om figuren är platt (2D) eller har djup som går att hålla i (3D), och räkna hörnen!'}};
   }
   return{q:`Hur många hörn har ${sh.n}?`,v:sh.svg,o:shuf(['0','3','4','6','8'].filter(x=>x!==String(sh.corners)).slice(0,3).concat([String(sh.corners)])),a:String(sh.corners),how:{t:'geo',vis:sh.vSvg,tx:sh.tx,tip:'Peka på varje spetsigt hörn på figuren och räkna tillsammans!'}};
  }
  if(k===6){
   const sc=SYM_CASES[rnd(SYM_CASES.length)];
   const yes='Ja, halvorna är spegelbilder',no='Nej, halvorna är olika';
   return{q:'Är figuren symmetrisk längs den streckade linjen?',v:sc.svg,o:[yes,no],a:sc.ok?yes:no,how:{t:'sym',vis:sc.svg,tx:sc.tx,tip:'Tänk att den streckade linjen är en spegel – eller att ni viker pappret längs linjen!'}};
  }
  const den=[2,3,4][rnd(3)],per=2+rnd(4),tot=den*per,obj=OBJK[rnd(OBJK.length)];
  const name=den===2?'hälften (1/2)':den===3?'en tredjedel (1/3)':'en fjärdedel (1/4)';
  return{q:`Hur mycket är ${name} av ${tot} ${OBJ[obj].n}?`,v:objGridSvg(obj,tot),o:N(per),a:String(per),how:{t:'fracset',den,per,tot,obj}};
 }
};
