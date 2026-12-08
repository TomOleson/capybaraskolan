SUBJ.push(['money','🪙 Pengar & växel']);

const OBJ={coin:{n:'guldmynt',sg:'guldmynt'},apple:{n:'äpplen',sg:'äpple'},banana:{n:'bananer',sg:'banan'},cherry:{n:'körsbär',sg:'körsbär'},capy:{n:'capybaror',sg:'capybara'}};
const OBJK=Object.keys(OBJ);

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

function groupRowSvg(t,g,per){const cols=Math.min(g,5),rows=Math.ceil(g/5),bw=56,bh=per>4?58:44,W=cols*60+4,H=rows*(bh+6)+4;
 let s=`<svg viewBox='0 0 ${W} ${H}' width='100%' style='max-width:${Math.min(330,W*1.1)}px' role='img' aria-label='${g} grupper med ${per} ${OBJ[t].n}'>`;
 for(let i=0;i<g;i++){const gx=3+(i%5)*60,gy=3+Math.floor(i/5)*(bh+6);
  s+=`<rect x='${gx}' y='${gy}' width='${bw}' height='${bh}' rx='10' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
  if(per<=2){for(let j=0;j<per;j++)s+=itemIcon(t,gx+(per===1?28:18+j*20),gy+bh/2,8.5)}
  else{const dc=2,dr=Math.ceil(per/2),r=per>6?5.5:6.8;
   for(let j=0;j<per;j++)s+=itemIcon(t,gx+18+(j%dc)*20,gy+bh/2+(Math.floor(j/dc)-(dr-1)/2)*(r*2.2),r)}}
 return s+'</svg>';
}

function tunnelSvg(tot,vis,t,rev){const hid=tot-vis;
 let s=`<svg viewBox='0 0 300 84' width='100%' style='max-width:310px' role='img' aria-label='Skattkista med ${tot} ${OBJ[t].n} totalt'>`;
 if(!rev){
  s+=`<rect x='12' y='38' width='90' height='38' rx='6' fill='#8a5a2e' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<path d='M12 38 Q12 18 57 18 Q102 18 102 38 Z' fill='#a66e38' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<rect x='24' y='19' width='8' height='57' fill='#ffd166' opacity='.85'/><rect x='82' y='19' width='8' height='57' fill='#ffd166' opacity='.85'/>`;
  s+=`<rect x='43' y='32' width='28' height='28' rx='7' fill='#ffd166' stroke='#b45309' stroke-width='2'/>`;
  s+=`<text x='57' y='52' font-size='20' font-weight='700' text-anchor='middle' fill='#4a3600'>?</text>`;
 }else{
  s+=`<path d='M14 26 Q14 10 57 10 Q100 10 100 26 Z' fill='#a66e38' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<rect x='14' y='24' width='86' height='36' rx='5' fill='#2b180a' stroke='#4a2c18' stroke-width='2'/>`;
  for(let i=0;i<hid;i++)s+=itemIcon(t,28+(i%4)*19,35+Math.floor(i/4)*15,7.2);
  s+=`<rect x='12' y='54' width='90' height='22' rx='5' fill='#8a5a2e' stroke='#4a2c18' stroke-width='2'/>`;
  s+=`<rect x='24' y='54' width='8' height='22' fill='#ffd166' opacity='.85'/><rect x='82' y='54' width='8' height='22' fill='#ffd166' opacity='.85'/>`;
 }
 s+=`<rect x='116' y='4' width='178' height='22' rx='8' fill='var(--soft)'/><text x='205' y='19' font-size='13' font-weight='600' text-anchor='middle' fill='currentColor'>Totalt: ${tot} ${OBJ[t].n}</text>`;
 for(let i=0;i<vis;i++)s+=itemIcon(t,134+(i%5)*34,42+Math.floor(i/5)*24,10);
 return s+'</svg>';
}

function nearDblSvg(m){const box=(ox)=>{let s=`<rect x='${ox}' y='4' width='104' height='54' rx='12' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
 for(let i=0;i<m;i++)s+=`<circle cx='${ox+17+(i%5)*17}' cy='${20+Math.floor(i/5)*22}' r='6' fill='var(--pink)'/>`;return s};
 return`<svg viewBox='0 0 264 62' width='254' role='img' aria-label='Nära dubblor'>${box(4)}${box(116)}<circle cx='242' cy='31' r='13' fill='var(--sun)' stroke='currentColor' stroke-width='1.5'/><text x='242' y='36' font-size='13' font-weight='600' text-anchor='middle' fill='#4a3600'>+1</text></svg>`;
}

function clockSvg(h24,m){
 const h=h24%12||12,day=h24>=6&&h24<18;
 const L=(d,l,w)=>`<line x1="52" y1="52" x2="${52+l*Math.sin(d*Math.PI/180)}" y2="${52-l*Math.cos(d*Math.PI/180)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
 let t='';
 for(let i=1;i<=12;i++){const d=i*30*Math.PI/180;t+=`<text x="${52+36*Math.sin(d)}" y="${55.5-36*Math.cos(d)}" font-size="9" font-weight="600" text-anchor="middle" fill="currentColor">${i}</text>`}
 const sky=day
  ?`<rect x="108" y="10" width="72" height="84" rx="16" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/>
    <circle cx="144" cy="42" r="14" fill="#fbbf24"/>
    ${[0,45,90,135,180,225,270,315].map(deg=>{const r=deg*Math.PI/180;return`<line x1="${144+18*Math.cos(r)}" y1="${42+18*Math.sin(r)}" x2="${144+23*Math.cos(r)}" y2="${42+23*Math.sin(r)}" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>`}).join('')}
    <text x="144" y="81" font-size="13" font-weight="600" text-anchor="middle" fill="#0369a1">Dag</text>`
  :`<rect x="108" y="10" width="72" height="84" rx="16" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/>
    <circle cx="142" cy="42" r="14" fill="#fde047"/>
    <circle cx="149" cy="37" r="12" fill="#1e293b"/>
    <circle cx="163" cy="27" r="1.8" fill="#fff"/><circle cx="123" cy="30" r="1.5" fill="#fff"/><circle cx="161" cy="54" r="1.5" fill="#fff"/>
    <text x="144" y="81" font-size="13" font-weight="600" text-anchor="middle" fill="#fde047">Natt</text>`;
 return`<svg viewBox="0 0 188 104" width="276" role="img" aria-label="Analog klocka, ${day?'dag':'natt'}"><circle cx="52" cy="52" r="46" fill="var(--card)" stroke="currentColor" stroke-width="3"/>${t}${L((h%12+m/60)*30,21,4)}${L(m*6,33,2.5)}<circle cx="52" cy="52" r="3" fill="currentColor"/>${sky}</svg>`;
}

/* --- PENGAR & VÄXEL (SVENSKA MYNT) --- */
const KIOSK_ITEMS=[
 {n:'ett äpple',em:'🍎',p:4},
 {n:'en banan',em:'🍌',p:5},
 {n:'en klubba',em:'🍭',p:6},
 {n:'en bulle',em:'🥐',p:7},
 {n:'en festis',em:'🧃',p:8},
 {n:'en glass',em:'🍦',p:12},
 {n:'en munk',em:'🍩',p:14},
 {n:'en tårtbit',em:'🍰',p:15}
];

function coinSvg(v,cx,cy){
 const cfg={
  1:{r:15,bg:'#d97706',bd:'#92400e',tx:'#fff',fs:13},
  2:{r:17,bg:'#c26d1f',bd:'#78350f',tx:'#fff',fs:14},
  5:{r:19,bg:'#facc15',bd:'#a16207',tx:'#422006',fs:15},
  10:{r:20,bg:'#fde047',bd:'#ca8a04',tx:'#422006',fs:14}
 }[v]||{r:16,bg:'#facc15',bd:'#a16207',tx:'#422006',fs:13};
 return`<circle cx='${cx}' cy='${cy+2}' r='${cfg.r}' fill='rgba(0,0,0,.15)'/>
  <circle cx='${cx}' cy='${cy}' r='${cfg.r}' fill='${cfg.bg}' stroke='${cfg.bd}' stroke-width='2.2'/>
  <circle cx='${cx}' cy='${cy}' r='${cfg.r-3.5}' fill='none' stroke='${cfg.bd}' stroke-width='1' opacity='.45'/>
  <text x='${cx}' y='${cy+cfg.fs*0.36}' font-size='${cfg.fs}' font-weight='700' text-anchor='middle' fill='${cfg.tx}'>${v}</text>`;
}

function coinsRowSvg(coins,lbl=''){
 const step=46,W=Math.max(150,coins.length*step+24),H=lbl?76:56;
 let s=`<svg viewBox='0 0 ${W} ${H}' width='${Math.min(310,W*1.15)}' style='display:block;margin:4px auto;background:var(--soft);border-radius:16px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${coins.join(' kr, ')} kr'>`;
 if(lbl)s+=`<text x='${W/2}' y='16' font-size='12' font-weight='600' text-anchor='middle' fill='currentColor'>${lbl}</text>`;
 const cy=lbl?46:28,ox=(W-(coins.length-1)*step)/2;
 coins.forEach((v,i)=>s+=coinSvg(v,ox+i*step,cy));
 return s+'</svg>';
}

function priceCardSvg(item,coins){
 const hasCoins=coins&&coins.length>0;
 const W=hasCoins?290:180;
 let s=`<svg viewBox='0 0 ${W} 86' width='${hasCoins?286:176}' style='display:block;margin:4px auto;background:var(--soft);border-radius:18px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${item.n} ${item.p} kr'>`;
 s+=`<rect x='10' y='10' width='112' height='66' rx='14' fill='var(--card)' stroke='var(--acc)' stroke-width='2'/>`;
 s+=`<text x='38' y='54' font-size='34' text-anchor='middle'>${item.em}</text>`;
 s+=`<rect x='62' y='24' width='50' height='36' rx='10' fill='var(--sun)' stroke='#c98a00' stroke-width='1.8'/>`;
 s+=`<text x='87' y='47' font-size='16' font-weight='700' text-anchor='middle' fill='#4a3600'>${item.p} kr</text>`;
 if(hasCoins){
  s+=`<text x='206' y='21' font-size='12' font-weight='600' text-anchor='middle' fill='currentColor'>Dina mynt:</text>`;
  const step=Math.min(44,148/Math.max(1,coins.length)),ox=206-(coins.length-1)*step/2;
  coins.forEach((v,i)=>s+=coinSvg(v,ox+i*step,52));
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

function makeCoins(sum){
 const res=[];let r=sum;
 for(const c of [10,5,2,1])while(r>=c){res.push(c);r-=c}
 return res;
}

const nearKr=ans=>{
 const o=new Set([ans]);
 for(const d of shuf([1,-1,2,-2,3,5,-5]))if(o.size<4&&ans+d>=1)o.add(a+d);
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
 else if(w.t==='sub'){const{x,y}=w,ans=x-y,res=done?ans:'?';v=nlSvg(x,y,ans,done);
  if(x>10&&ans<10){const t1=x-10,t2=y-t1;tx=`<b>Mellanlanda på 10!</b> Hoppa först bakåt <b>${t1}</b> steg från ${x} till 10. Hoppa sedan <b>${t2}</b> steg till → <b>${res}</b>.`;tip=`Dela upp hoppet vid 10: "Hur många steg är det från ${x} ner till 10?"`}
  else if(x===10){tx=`<b>Tiokompisar!</b> 10 minus <b>${y}</b> ger tiokompisen <b>${res}</b> (eftersom ${y} + ${ans} = 10).`;tip=`Koppla ihop plus och minus: "Vilken tiokompis har ${y}?"`}
  else{tx=`Börja på <b>${x}</b> på tallinjen och hoppa <b>${y}</b> steg bakåt → <b>${res}</b>.`;tip=`Peka på ${x} på tallinjen och räkna hoppen bakåt tillsammans.`}}
 else if(w.t==='tun'){v=tunnelSvg(w.tot,w.vis,w.obj,done);tx=`Det finns <b>${w.tot}</b> ${OBJ[w.obj].n} totalt och <b>${w.vis}</b> syns utanför. Inne i skattkistan gömmer sig <b>${done?w.tot-w.vis:'?'}</b> stycken.`;tip=`Fråga: "Hur många fattas från ${w.vis} upp till ${w.tot}?" (Subtraktion som del–helhet).`}
 else if(w.t==='mul'){const{g,per,miss,obj='coin',pirate}=w,tot=g*per,res=done?(miss?g:tot):'?';v=groupRowSvg(obj,g,per);
  tx=miss?`Räkna hur många grupper med <b>${per}</b> ${OBJ[obj].n} som blir <b>${tot}</b> tillsammans → <b>${res}</b> grupper.`:`<b>${g} grupper</b> med <b>${per}</b> ${OBJ[obj].n} i varje: ${Array(g).fill(per).join(' + ')} = <b>${res}</b>.`;
  tip=pirate?`Talen du multiplicerar (${g} och ${per}) kallas för <b>faktorer</b>, och svaret (${tot}) kallas <b>produkt</b>.`:`Använd ordet "grupper": "${g} grupper med ${per} i varje" så kopplas gånger ihop med plus.`}
 else if(w.t==='place'){v=rodsSvg(w.tens,w.ones);tx=`Talet <b>${w.n}</b> består av <b>${w.tens}</b> tiostav${w.tens>1?'ar':''} (tiotal) och <b>${w.ones}</b> lös${w.ones!==1?'a':''} prick${w.ones!==1?'ar':''} (ental).`;tip=`Peka på siffrorna i ${w.n}: första siffran visar tiostavarna, andra visar entalen.`}
 else if(w.t==='hd'){v=pilesSvg(w.h);tx=w.mode==='dbl'?`<b>Dubbelt</b> så mycket som ${w.h} är två lika stora högar med ${w.h} i varje: ${w.h} + ${w.h} = <b>${done?w.h*2:'?'}</b>.`:`Dela <b>${w.h*2}</b> i två lika stora högar. I varje hög hamnar <b>${done?w.h:'?'}</b>.`;tip=`Jämför med att dela rättvist i två lika stora högar.`}
 else if(w.t==='frac'){tx=`Cirkeln är delad i <b>${w.p}</b> lika stora delar och <b>${w.s}</b> av dem är färgade → <b>${done?w.a:'?'}</b>.`;tip=`Räkna först hur många delar hela cirkeln är delad i, och sedan hur många som är färgade.`}
 else if(w.t==='seq'){tx=`Varje steg ${w.dn?'minskar':'ökar'} med <b>${w.d}</b>. ${w.f2} ${w.dn?'−':'+'} ${w.d} = <b>${done?w.f3:'?'}</b>.`;tip=`Fråga: "Hur mycket hoppar vi mellan ${w.f0} och ${w.f1}?"`}
 else if(w.t==='open'){const kn=w.w===0?w.b:w.a,ans=w.w===0?w.a:w.b;tx=`Helheten är <b>${w.c}</b> och den ena delen är <b>${kn}</b>. Det som fattas upp till ${w.c} är <b>${done?ans:'?'}</b>.`;tip=`Tänk delar och helhet: vad fattas för att nå upp till ${w.c}?`}
 else if(w.t==='clock'){
  const h12=w.h%12||12,res=done?w.a:'?',hh=String(w.h).padStart(2,'0');
  let rule='';
  if(w.h>=13&&w.h<=17)rule=`<b>Solen (☀️ Dag)</b> visar att det är eftermiddag. Då lägger vi till 12: <b>12 + ${h12} = ${hh}</b>`;
  else if(w.h>=6&&w.h<=12)rule=`<b>Solen (☀️ Dag)</b> visar att det är förmiddag eller mitt på dagen, så timmen heter <b>${hh}</b>`;
  else if(w.h>=18&&w.h<=23)rule=`<b>Månen (🌙 Natt)</b> visar att det är kväll. Då lägger vi till 12: <b>12 + ${h12} = ${hh}</b>`;
  else if(w.h===0)rule=`<b>Månen (🌙 Natt)</b> visar att det är midnatt, då börjar dygnet om på <b>00</b>`;
  else rule=`<b>Månen (🌙 Natt)</b> visar att det är mitt i natten, så vi skriver <b>${hh}</b>`;
  tx=`Korta visaren pekar på <b>${h12}</b> och långa visaren pekar rakt ${w.m===0?'upp på <b>12</b> (hel timme, :00)':'ner på <b>6</b> (halv, :30)'}. ${rule} → <b>${res}</b>.`;
  tip=`Använd knepet "+ 12" när visaren passerat lunch (13–17 på dagen) och på kvällen (18–23 med måne)!`;
 }
 else if(w.t==='money'){v=w.vis||'';tx=w.tx;tip=w.tip}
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
  return`<div class='how'><p>${tx}</p><div class='row' style='margin-top:6px'><button class='small' style='padding:6px 10px;min-height:38px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakEn('${w.en.replace(/'/g,'')}')">🇬🇧 Lyssna: "${esc(w.en)}"</button><button class='small' style='padding:6px 10px;min-height:38px;background:var(--card)' onclick="say('${plain.replace(/'/g,'')}')">🔊 Förklaring</button></div><div class='tip'>💬 <b>Tips till vuxen:</b> ${tip}</div></div>`;
 }
 else if(w.t==='fr'){
  tx=`<b>${esc(w.sv)}</b> heter <b>${esc(w.fr)}</b> på franska. ${w.tip}`;
  tip=`Säg det franska ordet "${w.fr}" högt tillsammans – kanske vill hon visa Papi och Mami nästa gång ni pratar!`;
  const plain=tx.replace(/<[^>]+>/g,'');
  return`<div class='how'><p>${tx}</p><div class='row' style='margin-top:6px'><button class='small' style='padding:6px 10px;min-height:38px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakFr('${w.fr.replace(/'/g,'')}')">🇫🇷 Lyssna: "${esc(w.fr)}"</button><button class='small' style='padding:6px 10px;min-height:38px;background:var(--card)' onclick="say('${plain.replace(/'/g,'')}')">🔊 Förklaring</button></div><div class='tip'>💬 <b>Tips till vuxen:</b> ${tip}</div></div>`;
 }
 else if(w.t==='subi'){v=w.vis;tx=w.tx;tip=`Uppmuntra henne att se grupperna (t.ex. en hel rad med 5, eller par om 2) i stället för att räkna ett föremål i taget.`}
 else if(w.t==='fact'){tx=done?`💡 <b>Visste du att:</b> ${w.tx}`:`🔎 <b>Ledtråd:</b> ${w.hint}`;tip=w.tip}
 const plain=tx.replace(/<[^>]+>/g,'').replace(/\?/g,'vad');
 return`<div class='how'>${v}<p>${tx}</p><button class='small' style='padding:6px 12px;min-height:38px;background:var(--card)' onclick="say('${plain.replace(/'/g,'')}')">🔊 Läs förklaringen</button><div class='tip'>💬 <b>Tips till vuxen:</b> ${tip}</div></div>`;
}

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
 return{q:x.q,v:x.v,o:shuf([x.a,...x.w]),a:x.a,how:{t:'fact',tx:x.tx,hint:x.hint,tip:x.tip}};
}
const near=(a)=>{const o=new Set([a]);for(const d of shuf([1,-1,2,-2,3,10,-10]))if(o.size<4&&a+d>=0)o.add(a+d);return shuf([...o])};
const GEN={
 klockan(){
  const f=(h,m)=>String(h).padStart(2,'0')+':'+(m?'30':'00'),h=rnd(24),m=[0,30][rnd(2)],a=f(h,m);
  const o=new Set([a,f((h+12)%24,m)]);
  while(o.size<4)o.add(f(rnd(24),[0,30][rnd(2)]));
  return{q:'Vad är klockan? (24-timmarsklocka)',v:clockSvg(h,m),o:shuf([...o]),a,how:{t:'clock',h,m,a}};
 },
 money(){
  const k=rnd(4);
  if(k===0){
   const n=3+rnd(3),coins=Array.from({length:n},()=>[1,2,5,10][rnd(4)]);
   const sum=coins.reduce((s,x)=>s+x,0),sorted=[...coins].sort((a,b)=>b-a);
   return{q:'Hur mycket pengar ligger på bordet?',v:coinsRowSvg(coins),o:nearKr(sum),a:sum+' kr',
    how:{t:'money',vis:coinsRowSvg(sorted,'Från störst till minst:'),tx:`Börja med de största mynten först: <b>${sorted.join(' + ')} = ${sum} kr</b>.`,tip:'Lär henne att alltid räkna de största mynten (10 kr och 5 kr) först!'}};
  }
  if(k===1){
   const item=KIOSK_ITEMS[rnd(KIOSK_ITEMS.length)];
   const have=Math.max(1,item.p-(1+rnd(Math.min(6,item.p-1))));
   const diff=item.p-have,coins=makeCoins(have);
   return{q:`Du vill köpa ${item.n} för ${item.p} kr. Hur många kronor fattas?`,v:priceCardSvg(item,coins),o:nearKr(diff),a:diff+' kr',
    how:{t:'money',vis:coinsRowSvg(makeCoins(diff),'Mynten som fattas:'),tx:`Du har <b>${have} kr</b> i handen och varan kostar <b>${item.p} kr</b>. ${item.p} − ${have} = <b>${diff} kr</b> fattas.`,tip:`Räkna uppåt tillsammans från ${have} kr upp till ${item.p} kr!`}};
  }
  if(k===2){
   const item=KIOSK_ITEMS[rnd(KIOSK_ITEMS.length)];
   const pay=item.p<10?10:20,back=pay-item.p,payCoins=pay===10?[10]:[10,10];
   return{q:`Du köper ${item.n} (${item.p} kr) och betalar med ${pay} kr. Hur mycket får du tillbaka i växel?`,v:priceCardSvg(item,payCoins),o:nearKr(back),a:back+' kr',
    how:{t:'money',vis:coinsRowSvg(makeCoins(back),'Växel tillbaka:'),tx:`Du betalar <b>${pay} kr</b> och varan kostar <b>${item.p} kr</b>. Växeln blir ${pay} − ${item.p} = <b>${back} kr</b>.`,tip:`Tänk tiokompisar: vad fattas från ${item.p} kr upp till ${pay} kr?`}};
  }
  const pool=shuf(KIOSK_ITEMS.slice(0,6));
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
  if(k===0){const tot=10,vis=2+rnd(7),ans=tot-vis;return{q:`Det finns ${tot} ${OBJ[obj].n} totalt. ${vis} syns utanför skattkistan. Hur många är gömda inuti?`,v:tunnelSvg(tot,vis,obj,0),o:near(ans).map(String),a:String(ans),how:{t:'tun',tot,vis,obj}}}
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
  const toSv=rnd(3)===0;
  if(toSv){
   const o=shuf([w[0],...shuf(pool).slice(0,3).map(x=>x[0])]);
   const vis=langCardSvg(w)+`<button type='button' class='small' style='margin-top:4px;padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakEn('${w[1].replace(/'/g,'')}')">🇬🇧 Lyssna på “${esc(w[1])}”</button>`;
   return{q:`Vad betyder det engelska ordet “${w[1]}”?`,v:vis,o,a:w[0],how:{t:'en',sv:w[0],en:w[1],tip:w[4]}};
  }
  const o=shuf([w[1],...shuf(pool).slice(0,3).map(x=>x[1])]);
  return{q:`Hur säger man “${w[0]}” på engelska?`,v:langCardSvg(w),o,a:w[1],how:{t:'en',sv:w[0],en:w[1],tip:w[4]}};
 },
 franska(){
  if(!DECK.fr||!DECK.fr.length)DECK.fr=shuf(FR.slice());
  const w=DECK.fr.pop();
  const sameCat=FR.filter(x=>x!==w&&x[2]===w[2]);
  const pool=sameCat.length>=3?sameCat:FR.filter(x=>x!==w);
  const toSv=rnd(3)===0;
  if(toSv){
   const o=shuf([w[0],...shuf(pool).slice(0,3).map(x=>x[0])]);
   const vis=langCardSvg(w)+`<button type='button' class='small' style='margin-top:4px;padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600' onclick="speakFr('${w[1].replace(/'/g,'')}')">🇫🇷 Lyssna på “${esc(w[1])}”</button>`;
   return{q:`Vad betyder det franska ordet “${w[1]}”?`,v:vis,o,a:w[0],how:{t:'fr',sv:w[0],fr:w[1],tip:w[4]}};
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
  if(k===2)return{badge:'🏴‍☠️ Piraten har stulit produkten!',q:`Fyll i det som fattas: ${n} · ${t} = ?`,o:near(n*t).map(String),a:String(n*t),how:{t:'mul',g:n,per:t,miss:0,obj,pirate:1}};
  const left=rnd(2);return{badge:'🏴‍☠️ Piraten har stulit en faktor!',q:left?`Vilken faktor saknas? ? · ${t} = ${n*t}`:`Vilken faktor saknas? ${n} · ? = ${n*t}`,o:near(left?n:t).map(String),a:String(left?n:t),how:{t:'mul',g:n,per:t,miss:1,obj,pirate:1}}},
 plan(){const k=rnd(5),N=x=>near(x).map(String);
  if(k===0){const t=1+rnd(9),e=rnd(10),n=t*10+e,how={t:'place',n,tens:t,ones:e};return rnd(2)?{q:`Hur många tiotal är det i ${n}?`,o:N(t),a:String(t),how}:{q:`Hur många ental är det i ${n}?`,o:N(e),a:String(e),how}}
  if(k===1){const h=1+rnd(10);return rnd(2)?{q:`Vad är dubbelt så mycket som ${h}?`,o:N(h*2),a:String(h*2),how:{t:'hd',h,mode:'dbl'}}:{q:`Vad är hälften av ${h*2}?`,o:N(h),a:String(h),how:{t:'hd',h,mode:'hlf'}}}
  if(k===2){const W={'1/2':'en halv','1/3':'en tredjedel','2/3':'två tredjedelar','1/4':'en fjärdedel','3/4':'tre fjärdedelar'},p=[2,3,4][rnd(3)];let s=1+rnd(p-1);if(p===4&&s===2)s=3;const a=W[s+'/'+p],o=shuf([a,...shuf(Object.values(W).filter(x=>x!==a)).slice(0,3)]);
   let v=`<svg viewBox='0 0 120 120' width='140' role='img' aria-label='Cirkel i delar'>`;for(let i=0;i<p;i++){const A=-Math.PI/2+i*2*Math.PI/p,B=-Math.PI/2+(i+1)*2*Math.PI/p,P=(g)=>(60+52*Math.cos(g)).toFixed(1)+' '+(60+52*Math.sin(g)).toFixed(1);v+=`<path d='M60 60 L${P(A)} A52 52 0 0 1 ${P(B)} Z' fill='${i<s?'#ef6f9a':'#fff'}' stroke='currentColor' stroke-width='3' stroke-linejoin='round'/>`}
   return{q:'Hur stor del är färgad?',v:v+'</svg>',o,a,how:{t:'frac',s,p,a}}}
  if(k===3){const d=[1,2,3,5,10][rnd(5)],dn=rnd(2),s=dn?45+rnd(10):rnd(10),f=i=>s+(dn?-1:1)*d*i;return{q:`Vilket tal saknas? ${f(0)}, ${f(1)}, ${f(2)}, __, ${f(4)}`,o:N(f(3)),a:String(f(3)),how:{t:'seq',f0:f(0),f1:f(1),f2:f(2),f3:f(3),d,dn}}}
  const a=1+rnd(9),b=1+rnd(9),c=a+b,w=rnd(3),how={t:'open',a,b,c,w};return w===0?{q:`? + ${b} = ${c}`,o:N(a),a:String(a),how}:w===1?{q:`${a} + ? = ${c}`,o:N(b),a:String(b),how}:{q:`${c} − ? = ${a}`,o:N(b),a:String(b),how}}
};
