const OBJ={coin:{n:'guldmynt',sg:'guldmynt'},apple:{n:'äpplen',sg:'äpple'},banana:{n:'bananer',sg:'banan'},cherry:{n:'körsbär',sg:'körsbär'},capy:{n:'capybaror',sg:'capybara'}};
const OBJK=Object.keys(OBJ);

function itemIcon(t,cx,cy,r){
 if(t==='coin')return`<circle cx='${cx}' cy='${cy}' r='${r}' fill='#ffd166' stroke='#c98a00' stroke-width='1.5'/><circle cx='${cx}' cy='${cy}' r='${r*.6}' fill='none' stroke='#d49b00' stroke-width='1'/>`;
 if(t==='apple')return`<circle cx='${cx}' cy='${cy+1}' r='${r*.9}' fill='#ef5b5b'/><ellipse cx='${cx+r*.25}' cy='${cy-r*.85}' rx='${r*.45}' ry='${r*.22}' transform='rotate(-25 ${cx+r*.25} ${cy-r*.85})' fill='#4caf7a'/>`;
 if(t==='banana')return`<path d='M${cx-r*.7} ${cy-r*.6} Q${cx+r*.95} ${cy-r*.15} ${cx-r*.45} ${cy+r*.85} Q${cx+r*.2} ${cy} ${cx-r*.7} ${cy-r*.6}Z' fill='#ffe066' stroke='#c99a00' stroke-width='1.2'/>`;
 if(t==='cherry')return`<circle cx='${cx-r*.38}' cy='${cy+r*.25}' r='${r*.45}' fill='#d8315b'/><circle cx='${cx+r*.38}' cy='${cy+r*.35}' r='${r*.45}' fill='#b51d44'/><path d='M${cx-r*.35} ${cy-r*.15} Q${cx} ${cy-r*.95} ${cx+r*.35} ${cy-r*.05}' fill='none' stroke='#4caf7a' stroke-width='1.6'/>`;
 return`<ellipse cx='${cx}' cy='${cy+r*.1}' rx='${r*.95}' ry='${r*.8}' fill='#c99a62'/><circle cx='${cx-r*.55}' cy='${cy-r*.6}' r='${r*.26}' fill='#8a5a2e'/><circle cx='${cx+r*.55}' cy='${cy-r*.6}' r='${r*.26}' fill='#8a5a2e'/><ellipse cx='${cx}' cy='${cy+r*.3}' rx='${r*.5}' ry='${r*.34}' fill='#8a5a2e'/><circle cx='${cx-r*.38}' cy='${cy-r*.05}' r='${r*.14}' fill='#222'/><circle cx='${cx+r*.38}' cy='${cy-r*.05}' r='${r*.14}' fill='#222'/>`;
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
 s+=`<path d='M12 76 V36 A46 30 0 0 1 104 36 V76 Z' fill='var(--acc)'/><path d='M20 76 V40 A38 24 0 0 1 96 40 V76 Z' fill='#14302c'/>`;
 if(!rev)s+=`<text x='58' y='60' font-size='28' font-weight='600' text-anchor='middle' fill='#ffd166'>?</text>`;
 else for(let i=0;i<hid;i++)s+=itemIcon(t,33+(i%3)*25,44+Math.floor(i/3)*20,8);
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

const SV=[['häst','hest','hesst'],['skola','skåla','skolla'],['vänner','venner','vänerr'],['kanin','kannin','kaniin'],['fågel','fogel','fågell'],['sjö','schö','sjöo'],['tjej','kjej','tjeg'],['glass','glas','glasss'],['stjärna','sjärna','stjärnna'],['lekplats','lekplatz','leckplats']];

/* --- ENGELSKA: 48 GLOSOR MED BILDSTÖD & ENGELSKT UTTAL --- */
const EN=[
 ['röd','red','🎨 Färger','col:#ef4444','Börjar på R precis som svenska ”röd”!'],
 ['blå','blue','🎨 Färger','col:#3b82f6','Uttalas nästan som ”blo” på engelska.'],
 ['grön','green','🎨 Färger','col:#22c55e','Börjar på gr- precis som ”grön” (uttalas ”griin”).'],
 ['gul','yellow','🎨 Färger','col:#facc15','Tänk på en lysande gul sol – yellow!'],
 ['orange','orange','🎨 Färger','col:#fb923c','Stavas likadant som på svenska!'],
 ['rosa','pink','🎨 Färger','col:#f472b6','Kort och snärtigt ord: pink!'],
 ['svart','black','🎨 Färger','col:#1e293b','Tänk på en svart katt – black cat.'],
 ['vit','white','🎨 Färger','col:#ffffff','Börjar med wh- men uttalas ”wajt”.'],
 ['ett','one','🔢 Siffror','num:1','Stavas o-n-e men uttalas ”wann”.'],
 ['två','two','🔢 Siffror','num:2','Uttalas ”too” – två stycken!'],
 ['tre','three','🔢 Siffror','num:3','Börjar med th-ljudet: three.'],
 ['fyra','four','🔢 Siffror','num:4','Uttalas ”får” – fyra!'],
 ['fem','five','🔢 Siffror','num:5','High five! Fem fingrar på handen.'],
 ['sex','six','🔢 Siffror','num:6','Slutar på x: six!'],
 ['sju','seven','🔢 Siffror','num:7','Två stavelser: se-ven.'],
 ['tio','ten','🔢 Siffror','num:10','Tio fingrar och tio tår – ten!'],
 ['häst','horse','🐾 Djur','em:🐴','Börjar på h- precis som ”häst” – horse!'],
 ['katt','cat','🐾 Djur','em:🐱','Låter nästan precis som svenska ”katt”!'],
 ['hund','dog','🐾 Djur','em:🐶','Kort ord med tre bokstäver: d-o-g.'],
 ['fågel','bird','🐾 Djur','em:🐦','Tänk på Angry Birds – bird betyder fågel!'],
 ['fisk','fish','🐾 Djur','em:🐟','Börjar på fi- precis som ”fisk”.'],
 ['kanin','rabbit','🐾 Djur','em:🐰','Långa öron och hoppar fram – rabbit!'],
 ['gris','pig','🐾 Djur','em:🐷','Tänk på Peppa Pig (Greta Gris)!'],
 ['ko','cow','🐾 Djur','em:🐮','Säger mu – cow!'],
 ['groda','frog','🐾 Djur','em:🐸','Hoppar vid dammen – frog!'],
 ['björn','bear','🐾 Djur','em:🐻','Tänk på en nallebjörn – teddy bear!'],
 ['äpple','apple','🍎 Mat & dryck','em:🍎','Låter nästan som ”äpple” – apple!'],
 ['banan','banana','🍎 Mat & dryck','em:🍌','Samma ord som svenska, fast med ett extra -na på slutet: ba-na-na!'],
 ['vatten','water','🍎 Mat & dryck','em:💧','Börjar på w- och låter lite som ”vatten”.'],
 ['mjölk','milk','🍎 Mat & dryck','em:🥛','Låter nästan precis som ”mjölk” – milk!'],
 ['bröd','bread','🍎 Mat & dryck','em:🍞','Börjar på br- precis som ”bröd”.'],
 ['ost','cheese','🍎 Mat & dryck','em:🧀','”Say cheese!” säger man när man fotas!'],
 ['glass','ice cream','🍎 Mat & dryck','em:🍦','Betyder bokstavligen ”is-grädde” – ice cream!'],
 ['kaka','cake','🍎 Mat & dryck','em:🎂','Tänk på cupcake – cake betyder kaka eller tårta!'],
 ['öga','eye','👕 Kropp & kläder','em:👁️','Uttalas precis som bokstaven I (”aj”).'],
 ['näsa','nose','👕 Kropp & kläder','em:👃','Börjar på n- precis som ”näsa” – nose!'],
 ['mun','mouth','👕 Kropp & kläder','em:👄','Börjar på m- precis som ”mun” – mouth!'],
 ['hand','hand','👕 Kropp & kläder','em:✋','Stavas och låter nästan likadant som på svenska!'],
 ['sko','shoe','👕 Kropp & kläder','em:👟','Uttalas ”sjo” – en sko på foten!'],
 ['hatt','hat','👕 Kropp & kläder','em:🎩','Stavas nästan som svenska ”hatt”, bara ett t!'],
 ['tröja','sweater','👕 Kropp & kläder','em:🧥','En varm och skön tröja – sweater!'],
 ['bok','book','🏠 Vardag & fraser','em:📘','Två o i mitten: b-o-o-k.'],
 ['skola','school','🏠 Vardag & fraser','em:🏫','Börjar på sk-ljudet: school!'],
 ['vän','friend','🏠 Vardag & fraser','em:🤝','Best friends = bästa vänner!'],
 ['hus','house','🏠 Vardag & fraser','em:🏠','Stavas h-o-u-s-e och uttalas ”haus”.'],
 ['bil','car','🏠 Vardag & fraser','em:🚗','Kort ord med tre bokstäver: c-a-r.'],
 ['tack','thank you','🏠 Vardag & fraser','em:💛','Två ord tillsammans: thank you!'],
 ['hej','hello','🏠 Vardag & fraser','em:👋','Börjar på he- precis som ”hej” – hello!']
];

/* --- FRANSKA: 48 GLOSOR MED BILDSTÖD & FRANSKT UTTAL --- */
const FR=[
 ['röd','rouge','🎨 Färger','col:#ef4444','Uttalas ”rosj” – precis som sminket rouge!'],
 ['blå','bleu','🎨 Färger','col:#3b82f6','Uttalas ungefär som ”blö”.'],
 ['grön','vert','🎨 Färger','col:#22c55e','T-et på slutet är tyst, så det uttalas ”vär”.'],
 ['gul','jaune','🎨 Färger','col:#facc15','Uttalas ”sjån” – tänk på en gul sol!'],
 ['orange','orange','🎨 Färger','col:#fb923c','Stavas likadant som på svenska, uttalas ”årangsj”.'],
 ['rosa','rose','🎨 Färger','col:#f472b6','Uttalas ”rås” – som en rosa ros!'],
 ['svart','noir','🎨 Färger','col:#1e293b','Uttalas ”noar”.'],
 ['vit','blanc','🎨 Färger','col:#ffffff','Uttalas ”blang” – c-et på slutet hörs inte.'],
 ['ett','un','🔢 Siffror','num:1','Kort ord med två bokstäver: u-n!'],
 ['två','deux','🔢 Siffror','num:2','Uttalas ”dö” – x-et på slutet hörs inte.'],
 ['tre','trois','🔢 Siffror','num:3','Uttalas ”troa”.'],
 ['fyra','quatre','🔢 Siffror','num:4','Uttalas ”kattr”.'],
 ['fem','cinq','🔢 Siffror','num:5','Uttalas ”sänk” – fem fingrar!'],
 ['sex','six','🔢 Siffror','num:6','Stavas likadant som på svenska, uttalas ”sis”.'],
 ['sju','sept','🔢 Siffror','num:7','P-et är tyst, så det uttalas ”sätt”.'],
 ['tio','dix','🔢 Siffror','num:10','Uttalas ”dis” – tio tår!'],
 ['häst','cheval','🐾 Djur','em:🐴','Uttalas ”sjövall”.'],
 ['katt','chat','🐾 Djur','em:🐱','T-et på slutet är tyst, uttalas ”sja”!'],
 ['hund','chien','🐾 Djur','em:🐶','Uttalas ”sjiäng”.'],
 ['fågel','oiseau','🐾 Djur','em:🐦','Uttalas ”oaso” – alla vokaler på rad!'],
 ['fisk','poisson','🐾 Djur','em:🐟','Uttalas ”poassång”.'],
 ['kanin','lapin','🐾 Djur','em:🐰','Uttalas ”lapäng” – en söt kanin!'],
 ['gris','cochon','🐾 Djur','em:🐷','Uttalas ”kåsjång”.'],
 ['ko','vache','🐾 Djur','em:🐮','Uttalas ”vasj” – säger mu!'],
 ['groda','grenouille','🐾 Djur','em:🐸','Uttalas ”grönuj” – hoppar vid dammen!'],
 ['fjäril','papillon','🐾 Djur','em:🦋','Uttalas ”papijång”.'],
 ['äpple','pomme','🍎 Mat & dryck','em:🍎','Uttalas ”påmm”.'],
 ['banan','banane','🍎 Mat & dryck','em:🍌','Stavas nästan likadant som på svenska: ba-na-ne!'],
 ['vatten','eau','🍎 Mat & dryck','em:💧','Tre bokstäver e-a-u som uttalas bara ”å”!'],
 ['mjölk','lait','🍎 Mat & dryck','em:🥛','Uttalas ”lä”.'],
 ['bröd','pain','🍎 Mat & dryck','em:🍞','Uttalas ”päng” – som en nybakad baguette!'],
 ['ost','fromage','🍎 Mat & dryck','em:🧀','Uttalas ”fråmasj”.'],
 ['glass','glace','🍎 Mat & dryck','em:🍦','Låter nästan precis som svenska ”glass”!'],
 ['kaka','gâteau','🍎 Mat & dryck','em:🎂','Uttalas ”gatå” – kaka eller tårta!'],
 ['morfar / farfar','papi','👨‍👩‍👧 Familj & hälsningar','em:👴','Papi! Det vet du ju redan vad det betyder!'],
 ['mormor / farmor','mami','👨‍👩‍👧 Familj & hälsningar','em:👵','Mami! Världens bästa mormor!'],
 ['mamma','maman','👨‍👩‍👧 Familj & hälsningar','em:👩','Uttalas ”mamang”.'],
 ['pappa','papa','👨‍👩‍👧 Familj & hälsningar','em:👨','Stavas p-a-p-a och uttalas ”papa”!'],
 ['hej / god dag','bonjour','👨‍👩‍👧 Familj & hälsningar','em:👋','Uttalas ”bångsjor” – betyder god dag!'],
 ['tack','merci','👨‍👩‍👧 Familj & hälsningar','em:💛','Uttalas ”märsi”.'],
 ['hejdå','au revoir','👨‍👩‍👧 Familj & hälsningar','em:✨','Uttalas ”å rövoar” – på återseende!'],
 ['bok','livre','🏠 Vardag & skola','em:📘','Uttalas ”livr”.'],
 ['skola','école','🏠 Vardag & skola','em:🏫','Uttalas ”ekåll”.'],
 ['vän','ami','🏠 Vardag & skola','em:🤝','Uttalas ”ami” – en kompis!'],
 ['hus','maison','🏠 Vardag & skola','em:🏠','Uttalas ”mäsång”.'],
 ['bil','voiture','🏠 Vardag & skola','em:🚗','Uttalas ”voatyr”.'],
 ['sol','soleil','🏠 Vardag & skola','em:☀️','Uttalas ”såläj”.'],
 ['ja / nej','oui / non','🏠 Vardag & skola','em:👍','Uttalas ”oi” (ja) och ”nång” (nej)!']
];

function speakEn(txt){
 try{
  if(!window.speechSynthesis)return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(String(txt));
  u.lang='en-GB';u.rate=0.86;u.pitch=1.05;
  const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  const best=vs.find(v=>/enhanced|premium|natural|neural|daniel|serena|samantha|kate/i.test(v.name))||vs[0];
  if(best)u.voice=best;
  speechSynthesis.speak(u);
 }catch(e){}
}

function speakFr(txt){
 try{
  if(!window.speechSynthesis)return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(String(txt));
  u.lang='fr-FR';u.rate=0.86;u.pitch=1.05;
  const vs=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));
  const best=vs.find(v=>/enhanced|premium|natural|neural|thomas|amelie|audrey|aurelie/i.test(v.name))||vs[0];
  if(best)u.voice=best;
  speechSynthesis.speak(u);
 }catch(e){}
}

function langCardSvg(w){
 const cat=w[2],tag=w[3]||'';
 let art='';
 if(tag.startsWith('col:')){
  const c=tag.slice(4),stroke=c==='#ffffff'?'#94a3b8':'rgba(0,0,0,.18)';
  art=`<circle cx='120' cy='58' r='34' fill='${c}' stroke='${stroke}' stroke-width='3'/>
   <circle cx='108' cy='46' r='8' fill='#fff' opacity='${c==='#ffffff'?0:.45}'/>
   <circle cx='80' cy='76' r='10' fill='${c}' stroke='${stroke}' stroke-width='2'/>
   <circle cx='162' cy='40' r='8' fill='${c}' stroke='${stroke}' stroke-width='2'/>`;
 }else if(tag.startsWith('num:')){
  const n=parseInt(tag.slice(4),10);
  let dots='';
  for(let i=0;i<n;i++){const col=i%5,row=Math.floor(i/5);dots+=`<circle cx='${138+col*22}' cy='${46+row*24}' r='7.5' fill='#ef6f9a'/>`}
  art=`<rect x='34' y='24' width='76' height='68' rx='16' fill='#ffd166' stroke='#c98a00' stroke-width='2.5'/>
   <text x='72' y='71' font-size='40' font-weight='600' text-anchor='middle' fill='#4a3600'>${n}</text>${dots}`;
 }else{
  const em=tag.startsWith('em:')?tag.slice(3):'⭐';
  art=`<circle cx='130' cy='58' r='38' fill='#fff' stroke='var(--acc)' stroke-width='2.5'/>
   <text x='130' y='74' font-size='46' text-anchor='middle'>${em}</text>`;
 }
 return`<div style='margin:4px 0'><span style='display:inline-block;background:var(--soft);color:var(--acc);border-radius:12px;padding:3px 10px;font-size:14px;font-weight:600;margin-bottom:6px'>${cat}</span>
  <svg viewBox='0 0 260 112' width='240' style='display:block;margin:0 auto;background:var(--soft);border-radius:18px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${esc(w[0])}'>${art}</svg></div>`;
}

/* --- ILLUSTRERADE RESERVBILDER TILL NATURFOTONA --- */
const FB_SVG={
 hedgehog:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bce3ff'/><stop offset='100%' stop-color='#ffffff'/></linearGradient></defs><rect width='280' height='140' fill='url(#g1)'/><path d='M0 84 Q80 68 160 84 T280 78 V140 H0 Z' fill='#ffffff'/><path d='M78 134 C78 96 198 96 198 134 Z' fill='#6b4428'/><ellipse cx='134' cy='114' rx='38' ry='22' fill='#7a4e2d'/><path d='M104 106 L111 92 L118 104 L125 90 L132 104 L139 90 L146 104 L153 92 L160 106' stroke='#3d2312' stroke-width='3.5' fill='none' stroke-linecap='round'/><circle cx='164' cy='117' r='14' fill='#e3b888'/><circle cx='176' cy='117' r='3.5' fill='#222'/><path d='M158 113 Q163 117 168 113' stroke='#222' stroke-width='2.2' fill='none'/><text x='194' y='92' font-family='sans-serif' font-size='16' font-weight='bold' fill='#2f8f83'>z Z z</text></svg>`,
 fox:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><defs><linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#cce7ff'/><stop offset='100%' stop-color='#f8fafc'/></linearGradient></defs><rect width='280' height='140' fill='url(#g2)'/><path d='M0 98 Q90 86 180 98 T280 92 V140 H0 Z' fill='#ffffff'/><path d='M96 96 Q62 78 66 106 Q74 118 100 108 Z' fill='#e66c2c'/><path d='M66 100 Q62 110 74 113 L78 103 Z' fill='#ffffff'/><ellipse cx='134' cy='94' rx='32' ry='18' fill='#e66c2c'/><polygon points='156,74 162,48 172,70' fill='#e66c2c'/><polygon points='172,74 182,48 184,72' fill='#e66c2c'/><circle cx='172' cy='78' r='18' fill='#e66c2c'/><path d='M172 78 L192 84 L172 92 Z' fill='#ffffff'/><circle cx='192' cy='84' r='3.5' fill='#222'/><circle cx='169' cy='74' r='3' fill='#222'/></svg>`,
 oak:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><rect width='280' height='140' fill='#eaf8f5'/><path d='M108 116 V86 Q76 86 80 68 Q68 56 86 44 Q90 26 108 36 Q126 26 130 44 Q148 56 136 68 Q140 86 108 86' fill='#4caf7a' stroke='#2b7a50' stroke-width='2.5'/><ellipse cx='188' cy='82' rx='17' ry='22' fill='#d49b5a' stroke='#784b22' stroke-width='2'/><path d='M170 68 Q188 54 206 68 L203 76 H173 Z' fill='#6b4428'/></svg>`,
 spruce:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><rect width='280' height='140' fill='#dff1ff'/><path d='M0 112 Q140 100 280 112 V140 H0 Z' fill='#ffffff'/><rect x='131' y='100' width='18' height='24' fill='#6b4428'/><polygon points='140,18 102,58 178,58' fill='#2e9e5b'/><polygon points='140,40 92,84 188,84' fill='#2b7a50'/><polygon points='140,64 82,108 198,108' fill='#2e9e5b'/></svg>`,
 butterfly:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><rect width='280' height='140' fill='#fef9e7'/><circle cx='48' cy='76' r='9' fill='#4caf7a'/><circle cx='64' cy='76' r='9' fill='#82e0ad'/><circle cx='80' cy='76' r='9' fill='#4caf7a'/><text x='104' y='82' font-family='sans-serif' font-size='22' font-weight='bold' fill='#23403b'>→</text><ellipse cx='144' cy='74' rx='13' ry='22' fill='#c69359'/><text x='172' y='82' font-family='sans-serif' font-size='22' font-weight='bold' fill='#23403b'>→</text><ellipse cx='214' cy='60' rx='14' ry='16' fill='#ff9f1c'/><ellipse cx='244' cy='60' rx='14' ry='16' fill='#ff9f1c'/><ellipse cx='216' cy='82' rx='11' ry='13' fill='#ef6f9a'/><ellipse cx='242' cy='82' rx='11' ry='13' fill='#ef6f9a'/><rect x='227' y='50' width='5' height='44' rx='2.5' fill='#4a2c18'/></svg>`
};

function factImg(url,alt,fbKey){
 return`<div style="width:100%;max-width:290px;height:146px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:var(--soft);box-shadow:0 4px 12px rgba(0,0,0,.08)"><img src="${url}" alt="${alt}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,'+encodeURIComponent(FB_SVG.${fbKey})"></div>`;
}
function factSvg(inner,bg='#eaf8f5'){
 return`<div style="width:100%;max-width:290px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:${bg};box-shadow:0 4px 12px rgba(0,0,0,.08)"><svg viewBox="0 0 280 136" width="100%" style="display:block">${inner}</svg></div>`;
}

const NO_BANK=[
 {q:'Vad gör igelkotten på vintern när det blir kallt och snö?',a:'Sover vintersömn (dvala)',w:['Flyger till Afrika','Simmar under isen','Bygger bo i trädtoppen'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Erinaceus_europaeus_LC0119.jpg?width=480','Igelkott i naturen','hedgehog'),
  hint:'Det är svårt att hitta maskar och insekter under snön, så igelkotten sparar energi.',tx:'Igelkotten äter upp sig på hösten och sover vintersömn (dvala) under löv och ris hela vintern.',tip:'Prata om vilka andra svenska djur som sover på vintern, t.ex. björn, groda och fladdermus.'},
 {q:'Vilket av de här djuren är vaket och letar mat i snön på vintern?',a:'Räven',w:['Grodan','Igelkotten','Björnen'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Vulpes_vulpes_laying_in_snow.jpg?width=480','Räv i snön','fox'),
  hint:'Det här djuret har tjock röd päls och hör möss som piper under snön.',tx:'Räven sover inte vintersömn utan har tjock vinterpäls och jagar sorkar och möss i snön.',tip:'Titta efter djurspår i snön nästa gång ni är ute – räv, hare och fåglar lämnar tydliga spår.'},
 {q:'Du släpper en tung sten och en träpinne i vatten. Vad händer?',a:'Stenen sjunker och pinnen flyter',w:['Båda flyter','Båda sjunker','Stenen flyter och pinnen sjunker'],
  v:factSvg(`<defs><linearGradient id='wt' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#7dd3fc' stop-opacity='.75'/><stop offset='100%' stop-color='#0284c7' stop-opacity='.85'/></linearGradient></defs><rect x='24' y='44' width='232' height='78' rx='12' fill='url(#wt)' stroke='#0369a1' stroke-width='2'/><path d='M26 46 Q65 40 105 46 T185 46 T254 46' stroke='#fff' stroke-width='2.5' fill='none'/><rect x='58' y='37' width='74' height='14' rx='7' fill='#9e6534' stroke='#5c3a21' stroke-width='1.8'/><path d='M68 42 H118 M76 47 H106' stroke='#c99359' stroke-width='1.5' stroke-linecap='round'/><ellipse cx='192' cy='106' rx='24' ry='13' fill='#64748b' stroke='#334155' stroke-width='2'/><ellipse cx='186' cy='102' rx='8' ry='4' fill='#94a3b8'/><circle cx='198' cy='84' r='3' fill='none' stroke='#fff' stroke-width='1.5'/><circle cx='206' cy='68' r='4' fill='none' stroke='#fff' stroke-width='1.5'/>`),
  hint:'Tänk på vad båtar och stockar i älven är gjorda av.',tx:'Trä är lättare än vatten och flyter på ytan, medan en kompakt sten är tyngre och sjunker till botten.',tip:'Testa gärna i diskhon eller badkaret med en sked, en kork, en legobit och en sten.'},
 {q:'Vilket föremål fastnar på magneten?',a:'Järnspiken',w:['Suddgummit','Träklossen','Legobiten i plast'],
  v:factSvg(`<path d='M48 34 H88 A34 34 0 0 1 88 102 H48 V82 H85 A14 14 0 0 0 85 54 H48 Z' fill='#dc2626' stroke='#991b1b' stroke-width='2'/><rect x='38' y='34' width='16' height='20' rx='2' fill='#e2e8f0' stroke='#64748b' stroke-width='1.5'/><rect x='38' y='82' width='16' height='20' rx='2' fill='#e2e8f0' stroke='#64748b' stroke-width='1.5'/><path d='M132 34 Q142 44 132 54 M144 30 Q156 44 144 58' stroke='#2f8f83' stroke-width='2.2' fill='none' stroke-linecap='round'/><line x1='164' y1='44' x2='228' y2='44' stroke='#64748b' stroke-width='6' stroke-linecap='round'/><polygon points='156,44 166,37 166,51' fill='#475569'/><rect x='226' y='37' width='6' height='14' rx='2' fill='#475569'/><rect x='166' y='78' width='54' height='24' rx='6' fill='#f4a6a0' stroke='#be185d' stroke-width='1.5'/><rect x='194' y='78' width='26' height='24' rx='4' fill='#60a5fa'/>`),
  hint:'Magneter drar bara till sig vissa metaller.',tx:'Magneter drar till sig föremål av järn och stål (som spikar och gem), men inte trä, plast eller gummi.',tip:'Gå på magnetjakt med en kylskåpsmagnet i köket och se vad den fastnar på!'},
 {q:'Vad händer med en isbit när den blir varm i solen?',a:'Den smälter till vatten',w:['Den blir till sten','Den fryser till mer is','Den blir till jord'],
  v:factSvg(`<circle cx='48' cy='40' r='22' fill='#ffd166' opacity='.4'/><circle cx='48' cy='40' r='15' fill='#fbbf24'/><path d='M48 16 V8 M48 72 V64 M24 40 H16 M80 40 H72 M31 23 L25 17 M65 57 L71 63 M65 23 L71 17 M31 57 L25 63' stroke='#f59e0b' stroke-width='3' stroke-linecap='round'/><rect x='98' y='44' width='44' height='44' rx='10' fill='#a5f3fc' stroke='#0891b2' stroke-width='2.5'/><path d='M108 54 L118 64 M108 66 L114 72' stroke='#fff' stroke-width='3' stroke-linecap='round'/><ellipse cx='120' cy='92' rx='28' ry='6' fill='#38bdf8' opacity='.5'/><text x='166' y='74' font-size='28' font-weight='600' fill='#23403b'>→</text><path d='M224 40 Q244 68 244 82 A20 20 0 0 1 204 82 Q204 68 224 40 Z' fill='#38bdf8' stroke='#0284c7' stroke-width='2'/><ellipse cx='217' cy='76' rx='4' ry='8' transform='rotate(-15 217 76)' fill='#fff' opacity='.7'/>`),
  hint:'Is är fruset vatten.',tx:'När is värms upp över 0 grader smälter den och blir flytande vatten igen.',tip:'Prata om vattnets tre former: fast (is), flytande (vatten) och gas (vattenånga).'},
 {q:'Vilket sinne använder du för att känna om mjölken luktar surt?',a:'Luktsinnet',w:['Hörseln','Känseln','Synen'],
  v:factSvg(`<rect x='72' y='38' width='44' height='74' rx='6' fill='#fff' stroke='#3b82f6' stroke-width='2.5'/><polygon points='72,38 94,20 116,38' fill='#3b82f6'/><rect x='80' y='56' width='28' height='22' rx='4' fill='#dbeafe'/><path d='M128 54 Q144 44 154 58 Q162 68 174 58' stroke='#4caf7a' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M128 72 Q144 62 154 76 Q162 86 174 76' stroke='#84cc16' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M206 32 Q190 74 212 86 Q226 88 222 74' stroke='#d99b66' stroke-width='5' fill='none' stroke-linecap='round'/>`),
  hint:'Det sinne som sitter i näsan.',tx:'Med näsan och luktsinnet kan vi känna både goda dofter och varningslukter som gammal mat eller rök.',tip:'Räkna upp kroppens fem sinnen tillsammans: syn, hörsel, lukt, smak och känsel.'},
 {q:'Vilket träd kommer det här bladet och ekollonet ifrån?',a:'Eken',w:['Granen','Björken','Tallen'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Quercus_robur_acorns.jpg?width=480','Ekblad och ekollon','oak'),
  hint:'Trädet har ett kort namn på två bokstäver och frukten heter ekollon.',tx:'Eken har vågiga, flikiga blad och frukter som kallas ekollon. Ekar kan bli över 500 år gamla!',tip:'Jämför ekens blad med björkens små sågtandade löv och granens barr.'},
 {q:'Varför är granen grön även mitt i vintern?',a:'Den tappar inte sina barr',w:['Den målas grön','Den har inga rötter','Den växer bara inomhus'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Picea_abies_shoot.jpg?width=480','Grangren med gröna barr','spruce'),
  hint:'Titta på vad granen har i stället för tunna löv.',tx:'Gran och tall är barrträd. Barren har ett vaxlager som tål kyla, så trädet behöver inte fälla dem på hösten.',tip:'Lärken är ett spännande undantag – ett barrträd som faktiskt tappar sina barr på vintern!'},
 {q:'Vad snurrar jorden runt på ett helt år?',a:'Solen',w:['Månen','Mars','Polstjärnan'],
  v:factSvg(`<circle cx='104' cy='68' r='30' fill='#ffd166' opacity='.28'/><circle cx='104' cy='68' r='22' fill='#fbbf24'/><ellipse cx='140' cy='68' rx='106' ry='40' fill='none' stroke='#94a3b8' stroke-width='2' stroke-dasharray='5 5'/><circle cx='226' cy='68' r='15' fill='#3b82f6'/><path d='M218 60 Q228 63 224 73 Q232 76 235 67' stroke='#4caf7a' stroke-width='5' fill='none' stroke-linecap='round'/><circle cx='34' cy='24' r='2' fill='#fff'/><circle cx='248' cy='26' r='2.5' fill='#fff'/><circle cx='254' cy='112' r='2' fill='#fff'/>`,'#0f172a'),
  hint:'Den lyser och värmer oss på dagen.',tx:'Det tar ett helt år (365 dagar) för planeten jorden att åka ett varv runt solen.',tip:'Passa på att koppla till födelsedagar: varje gång hon fyller år har jorden åkt ett varv till runt solen!'},
 {q:'Varför blir det dag och natt på jorden?',a:'Jorden snurrar runt sig själv',w:['Solen släcks på kvällen','Månen täcker hela solen','Molnen stänger av ljuset'],
  v:factSvg(`<circle cx='42' cy='68' r='26' fill='#ffd166' opacity='.35'/><circle cx='42' cy='68' r='19' fill='#fbbf24'/><path d='M72 48 H96 M72 68 H100 M72 88 H96' stroke='#fde047' stroke-width='2.5' stroke-linecap='round'/><circle cx='168' cy='68' r='34' fill='#1e3a8a'/><path d='M168 34 A34 34 0 0 0 168 102 Z' fill='#60a5fa'/><path d='M148 56 Q158 60 154 74' stroke='#4caf7a' stroke-width='7' fill='none' stroke-linecap='round'/><path d='M146 24 Q168 16 190 24' stroke='#fff' stroke-width='2.2' fill='none' stroke-linecap='round'/><polygon points='193,25 186,20 187,28' fill='#fff'/><circle cx='236' cy='34' r='2' fill='#fff'/><circle cx='248' cy='94' r='2.5' fill='#fff'/>`,'#0f172a'),
  hint:'Solen lyser hela tiden, men bara på halva jordklotet åt gången.',tx:'Jorden snurrar ett varv runt sig själv på 24 timmar (ett dygn). När vår sida är vänd mot solen är det dag.',tip:'Lys med en ficklampa på en boll i ett mörkt rum för att visa hur dag och natt fungerar.'},
 {q:'Var ska en gammal dagstidning slängas?',a:'I pappersåtervinningen',w:['I glasinsamlingen','I matavfallet','I naturen'],
  v:factSvg(`<rect x='52' y='30' width='80' height='76' rx='6' fill='#fff' stroke='#64748b' stroke-width='2.5'/><rect x='62' y='40' width='60' height='12' rx='2' fill='#cbd5e1'/><line x1='62' y1='62' x2='122' y2='62' stroke='#64748b' stroke-width='3'/><line x1='62' y1='74' x2='122' y2='74' stroke='#94a3b8' stroke-width='2.5'/><line x1='62' y1='86' x2='104' y2='86' stroke='#94a3b8' stroke-width='2.5'/><circle cx='194' cy='68' r='32' fill='#2e9e5b' stroke='#1b5e36' stroke-width='2.5'/><text x='194' y='79' font-size='34' text-anchor='middle' fill='#fff'>♻</text>`),
  hint:'Tidningen är gjord av papper.',tx:'Gamla tidningar läggs i pappersåtervinningen och kan bli nytt papper upp till sju gånger!',tip:'Låt henne hjälpa till att sortera en förpackning eller tidning hemma i dag.'},
 {q:'Vad blir en fjärilslarv efter att den har legat i sin puppa?',a:'En fjäril',w:['En groda','En nyckelpiga','En daggmask'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Papilio_machaon_01.jpg?width=480','Färdig fjäril på blomma','butterfly'),
  hint:'Den får stora färgglada vingar och kan flyga mellan blommorna.',tx:'Fjärilen har fyra stadier: ägg, larv, puppa och färdig fjäril. Inne i puppan förvandlas hela kroppen.',tip:'Jämför med grodan som också byter skepnad – från grodyngel i vattnet till groda på land.'},
 {q:'Vilken del av blomman suger upp vatten och näring ur jorden?',a:'Rötterna',w:['Kronbladen','Fröet','Barkbiten'],
  v:factSvg(`<rect width='280' height='82' fill='#e0f2fe'/><rect y='82' width='280' height='54' fill='#7c4d2b'/><line x1='140' y1='34' x2='140' y2='84' stroke='#2e9e5b' stroke-width='5' stroke-linecap='round'/><ellipse cx='126' cy='62' rx='12' ry='6' transform='rotate(-25 126 62)' fill='#4caf7a'/><ellipse cx='154' cy='56' rx='12' ry='6' transform='rotate(25 154 56)' fill='#4caf7a'/><circle cx='140' cy='28' r='14' fill='#ef6f9a'/><circle cx='140' cy='28' r='6' fill='#ffd166'/><path d='M140 84 Q124 102 108 118 M140 84 V124 M140 84 Q156 102 172 118 M132 96 L118 102 M148 98 L162 106' stroke='#f5deb3' stroke-width='3' fill='none' stroke-linecap='round'/><circle cx='116' cy='112' r='3' fill='#38bdf8'/><circle cx='164' cy='114' r='3' fill='#38bdf8'/>`),
  hint:'De växer nere i mörkret under marken och håller också fast växten.',tx:'Rötterna fungerar som sugrör nere i jorden och dricker upp vatten och näring till hela växten.',tip:'Kolla på rötterna nästa gång ni rensar ogräs eller planterar om en krukväxt.'},
 {q:'Vad består molnen på himlen av?',a:'Små vattendroppar och iskristaller',w:['Sockervadd och rök','Vit ull från får','Bara damm från vägarna'],
  v:factSvg(`<rect width='280' height='108' fill='#bae6fd'/><rect y='108' width='280' height='28' fill='#0284c7'/><circle cx='106' cy='54' r='22' fill='#fff'/><circle cx='134' cy='42' r='28' fill='#fff'/><circle cx='166' cy='52' r='24' fill='#fff'/><rect x='102' y='52' width='68' height='24' fill='#fff'/><path d='M116 84 L112 96 M136 86 L132 98 M156 84 L152 96' stroke='#0284c7' stroke-width='2.5' stroke-linecap='round'/>`),
  hint:'När vattnet i molnen blir för tungt faller det ner som regn eller snö.',tx:'Solen värmer hav och sjöar så att vatten avdunstar upp i luften. Högt uppe kyls det ner och bildar moln av pyttesmå vattendroppar.',tip:'Titta på ångan från en kastrull med kokande vatten – det är precis samma sak i miniformat!'}
];

const SO_BANK=[
 {q:'Vad betyder det här blå vägmärket?',a:'Övergångsställe',w:['Cykelbana','Stopplikt','Lekplats'],
  v:factSvg(`<rect x='94' y='14' width='92' height='108' rx='10' fill='#1d4ed8' stroke='#fff' stroke-width='4'/><polygon points='140,24 104,110 176,110' fill='#fff'/><rect x='114' y='102' width='10' height='6' fill='#1e293b'/><rect x='135' y='102' width='10' height='6' fill='#1e293b'/><rect x='156' y='102' width='10' height='6' fill='#1e293b'/><circle cx='140' cy='52' r='6.5' fill='#1e293b'/><path d='M140 60 V78 L130 96 M140 78 L150 96 M128 67 L152 67' stroke='#1e293b' stroke-width='5' stroke-linecap='round' fill='none'/>`),
  hint:'Här får gående gå över gatan på vita ränder.',tx:'Skylten visar ett övergångsställe (ofta kallad Herr Gårman). Bilar ska sakta ner och släppa förbi gående.',tip:'Påminn om att alltid titta åt båda hållen och ha ögonkontakt med bilföraren innan man går över.'},
 {q:'Vad måste alla bilar och cyklar göra vid den här röda skylten?',a:'Stanna helt',w:['Köra extra fort','Tuta tre gånger','Svänga vänster'],
  v:factSvg(`<polygon points='118,16 162,16 192,46 192,90 162,120 118,120 88,90 88,46' fill='#dc2626' stroke='#fff' stroke-width='4.5'/><text x='140' y='78' font-size='28' font-weight='600' text-anchor='middle' fill='#fff'>STOP</text>`),
  hint:'Det står ett tydligt ord mitt på skylten.',tx:'Stoppskylten betyder stopplikt – alla fordon måste stanna helt innan de kör vidare, även om vägen ser tom ut.',tip:'Skylten har åtta kanter så att man ska känna igen den även om den är täckt av snö!'},
 {q:'Vad varnar det här trekantiga vägmärket för?',a:'Varning för barn',w:['Varning för älg','Gång- och cykelbana','Skidbacke'],
  v:factSvg(`<polygon points='140,14 82,118 198,118' fill='#facc15' stroke='#dc2626' stroke-width='8' stroke-linejoin='round'/><circle cx='130' cy='66' r='5.5' fill='#1e293b'/><path d='M130 73 V92 L121 108 M130 92 L139 108 M120 80 L141 79' stroke='#1e293b' stroke-width='4.5' stroke-linecap='round' fill='none'/><circle cx='153' cy='73' r='4.8' fill='#1e293b'/><path d='M153 79 V95 L147 108 M153 95 L159 108' stroke='#1e293b' stroke-width='4' stroke-linecap='round' fill='none'/>`),
  hint:'Skylten sitter ofta nära skolor och lekplatser.',tx:'Trekantiga skyltar med röd kant är varningsmärken. Den här varnar bilister för att barn kan springa ut i vägen.',tip:'Titta efter vilka varningsskyltar ni ser på vägen till skolan.'},
 {q:'Vem är den här runda blå skylten till för?',a:'Cyklar',w:['Lastbilar','Bussar','Tåg'],
  v:factSvg(`<circle cx='140' cy='68' r='52' fill='#1d4ed8' stroke='#fff' stroke-width='4.5'/><circle cx='118' cy='80' r='14' fill='none' stroke='#fff' stroke-width='3.5'/><circle cx='162' cy='80' r='14' fill='none' stroke='#fff' stroke-width='3.5'/><path d='M118 80 L136 58 H152 L162 80 M136 58 L142 80 H118 M150 52 H158 M132 52 H140' stroke='#fff' stroke-width='3.5' stroke-linecap='round' fill='none'/>`),
  hint:'Titta på symbolen med två hjul mitt i skylten.',tx:'Runda blå skyltar är påbudsmärken som visar vad man ska göra – den här betyder cykelbana.',tip:'Prata om vikten av cykelhjälm och att cykla på rätt sida av cykelbanan.'},
 {q:'Vilket nummer ringer man om det har hänt en allvarlig olycka eller om det brinner?',a:'112',w:['999','114','100'],
  v:factSvg(`<rect x='74' y='22' width='132' height='92' rx='20' fill='#dc2626' stroke='#991b1b' stroke-width='3'/><circle cx='140' cy='16' r='8' fill='#38bdf8'/><text x='140' y='82' font-size='46' font-weight='600' text-anchor='middle' fill='#fff'>112</text>`),
  hint:'Ett kort nummer med tre siffror som börjar på 1.',tx:'112 är nödnumret i hela Sverige och Europa. Man kan ringa 112 gratis även från en låst mobiltelefon.',tip:'Öva gärna på vad man ska berätta när man ringer 112: vad som hänt, var man är och vad man heter.'},
 {q:'Varför är det så viktigt att ha reflex när det är mörkt ute?',a:'Bilförare ser dig mycket tidigare',w:['Man springer snabbare','Reflexen värmer jackan','Den lyser som en ficklampa'],
  v:factSvg(`<polygon points='34,76 208,34 208,110' fill='#fef08a' opacity='.32'/><rect x='24' y='64' width='22' height='24' rx='6' fill='#ef4444'/><circle cx='46' cy='70' r='4' fill='#fef08a'/><circle cx='46' cy='82' r='4' fill='#fef08a'/><polygon points='208,42 214,58 232,58 218,68 223,84 208,74 193,84 198,68 184,58 202,58' fill='#facc15' stroke='#fff' stroke-width='2.5'/>`,'#0f172a'),
  hint:'Bilens strålkastare studsar tillbaka mot reflexen.',tx:'Utan reflex ser en bilförare dig först på 25 meters håll, men med reflex syns du redan på 125 meters håll!',tip:'Reflexen syns bäst när den hänger långt ner och rör sig när man går.'},
 {q:'På kompassen pekar N mot norr uppåt. Vilket väderstreck ligger rakt neråt?',a:'Söder',w:['Öster','Väster','Nordost'],
  v:factSvg(`<circle cx='140' cy='68' r='50' fill='#fff' stroke='#2f8f83' stroke-width='4'/><polygon points='140,26 131,68 149,68' fill='#dc2626'/><polygon points='140,110 131,68 149,68' fill='#64748b'/><circle cx='140' cy='68' r='6' fill='#ffd166' stroke='#23403b' stroke-width='2'/><text x='140' y='15' font-size='14' font-weight='600' text-anchor='middle' fill='#23403b'>N</text><text x='204' y='73' font-size='14' font-weight='600' text-anchor='middle' fill='#23403b'>Ö</text><text x='76' y='73' font-size='14' font-weight='600' text-anchor='middle' fill='#23403b'>V</text><text x='140' y='133' font-size='16' font-weight='600' text-anchor='middle' fill='#ef6f9a'>?</text>`),
  hint:'Motsatsen till norr.',tx:'De fyra väderstrecken är norr (upp), söder (ner), öster (höger) och väster (vänster).',tip:'Minnesramsa: "Never Eat Soggy Waffles" på engelska, eller på svenska: Norr, Öster, Söder, Väster medsols.'},
 {q:'Vilket grannland ligger väster om Sverige, åt vänster på kartan?',a:'Norge',w:['Finland','Danmark','Tyskland'],
  v:factSvg(`<path d='M86 112 L94 60 L134 18 L144 30 L114 68 L108 108 Z' fill='#fde68a' stroke='#64748b' stroke-width='2'/><path d='M114 68 L144 30 L164 42 L146 118 L116 120 Z' fill='#4caf7a' stroke='#2b7a50' stroke-width='2'/><path d='M164 42 L192 48 L196 96 L166 102 Z' fill='#e9d5ff' stroke='#7e22ce' stroke-width='1.5'/><text x='98' y='92' font-size='18' font-weight='600' text-anchor='middle' fill='#1e293b'>?</text><text x='138' y='88' font-size='14' font-weight='600' text-anchor='middle' fill='#fff'>SE</text>`,'#dbeafe'),
  hint:'Sverige och det här landet har en väldigt lång gemensam fjällkedja.',tx:'Norge ligger väster om Sverige, Finland ligger i nordost och Danmark ligger i sydväst.',tip:'Prata om vilka nordiska länder ni kanske har besökt eller hört talas om.'},
 {q:'Vem rycker ut med stegbil och vattenslang om det börjar brinna?',a:'Brandkåren',w:['Brevbäraren','Tandläkaren','Bibliotekarien'],
  v:factSvg(`<rect x='62' y='46' width='156' height='52' rx='10' fill='#dc2626' stroke='#991b1b' stroke-width='2'/><rect x='172' y='32' width='46' height='32' rx='8' fill='#dc2626'/><rect x='180' y='38' width='28' height='18' rx='3' fill='#bae6fd'/><rect x='62' y='74' width='156' height='7' fill='#facc15'/><rect x='74' y='34' width='92' height='9' rx='2' fill='#e2e8f0' stroke='#64748b' stroke-width='1.5'/><circle cx='96' cy='102' r='14' fill='#1e293b'/><circle cx='96' cy='102' r='6' fill='#cbd5e1'/><circle cx='192' cy='102' r='14' fill='#1e293b'/><circle cx='192' cy='102' r='6' fill='#cbd5e1'/><circle cx='196' cy='25' r='6' fill='#38bdf8'/>`),
  hint:'De åker i en röd bil med blåljus.',tx:'Brandmän släcker bränder, men hjälper också till vid trafikolyckor, översvämningar och djur som fastnat.',tip:'Kolla att brandvarnaren hemma fungerar och prata om var ni återsamlas om den tjuter.'},
 {q:'Hur såg telefoner ut förr i tiden när farfar och mormor var små?',a:'De satt fast i väggen med sladd',w:['Man kunde spela spel på dem','De flög i luften','De hade pekskärm i färg'],
  v:factSvg(`<rect x='94' y='54' width='92' height='52' rx='14' fill='#1e293b'/><path d='M82 46 Q140 24 198 46 L192 60 H88 Z' fill='#1e293b'/><circle cx='140' cy='80' r='17' fill='#fff'/><circle cx='140' cy='80' r='7' fill='#1e293b'/><path d='M94 84 Q66 94 78 112 Q90 126 66 128' stroke='#1e293b' stroke-width='4' fill='none' stroke-linecap='round'/>`),
  hint:'Man kunde inte ta med dem ut i skogen eller i bilen.',tx:'Förr satt telefonen fast med en sladd i väggen hemma, och man snurrade på en nummerskiva för att slå numret.',tip:'Berätta gärna om hur det var att ringa kompisar på hemtelefon förr i tiden!'},
 {q:'Hur bestämmer man tillsammans i en demokrati, till exempel i klassrådet?',a:'Alla får säga sitt och rösta',w:['Den som skriker högst bestämmer','Bara den äldsta får välja','Man singlar slant varje gång'],
  v:factSvg(`<rect x='92' y='56' width='96' height='62' rx='10' fill='#2f8f83' stroke='#14302c' stroke-width='2.5'/><rect x='116' y='64' width='48' height='7' rx='3' fill='#14302c'/><rect x='124' y='26' width='32' height='36' rx='3' fill='#fff' stroke='#64748b' stroke-width='2'/><path d='M132 45 L138 51 L150 37' stroke='#2e9e5b' stroke-width='3.5' fill='none' stroke-linecap='round'/>`),
  hint:'Varje person har en röst.',tx:'Demokrati betyder folkstyre – alla är lika mycket värda, får vara med och tycka till och rösta.',tip:'Koppla till hur ni röstar om fredagsfilm eller middag hemma.'},
 {q:'Vilken svensk högtid firar vi i juni med blomsterkransar och dans runt en lövad stång?',a:'Midsommar',w:['Lucia','Påsk','Nyår'],
  v:factSvg(`<rect width='280' height='104' fill='#e0f2fe'/><rect y='104' width='280' height='32' fill='#4caf7a'/><rect x='135' y='18' width='10' height='94' fill='#2e9e5b'/><rect x='96' y='44' width='88' height='9' fill='#2e9e5b'/><circle cx='104' cy='60' r='13' fill='none' stroke='#2e9e5b' stroke-width='5'/><circle cx='176' cy='60' r='13' fill='none' stroke='#2e9e5b' stroke-width='5'/><circle cx='140' cy='32' r='5' fill='#ffd166'/><circle cx='116' cy='48' r='4.5' fill='#ef6f9a'/><circle cx='164' cy='48' r='4.5' fill='#60a5fa'/>`),
  hint:'Det är mitt i sommaren när nätterna är som ljusast.',tx:'Midsommar firas i juni nära årets längsta dag. Många dansar Små grodorna och äter jordgubbar.',tip:'Prata om årstidernas högtider: Lucia i december, påsk på våren och midsommar på sommaren.'},
 {q:'Vad får man göra i naturen enligt allemansrätten i Sverige?',a:'Plocka bär och svamp utan att skräpa ner',w:['Bryta grenar av levande träd','Lämna kvar skräp och burkar','Gå rakt över någons gräsmatta'],
  v:factSvg(`<rect width='280' height='104' fill='#dcfce7'/><rect y='104' width='280' height='32' fill='#4caf7a'/><rect x='66' y='62' width='12' height='44' fill='#7c4d2b'/><circle cx='72' cy='46' r='26' fill='#2e9e5b'/><circle cx='176' cy='96' r='6' fill='#1d4ed8'/><circle cx='190' cy='92' r='6' fill='#1d4ed8'/><circle cx='184' cy='102' r='6' fill='#1d4ed8'/><path d='M168 106 Q184 86 200 106' stroke='#2e9e5b' stroke-width='3' fill='none'/>`),
  hint:'Regeln i naturen är: inte störa och inte förstöra.',tx:'Allemansrätten ger oss rätt att promenera i skogen och plocka vilda bär, blommor och svamp – så länge vi tar med oss allt skräp hem och visar hänsyn.',tip:'Prata om vad man inte får göra, till exempel elda när det är torrt eller gå nära någons hus.'},
 {q:'Vad heter Sveriges huvudstad?',a:'Stockholm',w:['Göteborg','Malmö','Uppsala'],
  v:factSvg(`<rect width='280' height='104' fill='#bae6fd'/><rect y='104' width='280' height='32' fill='#2563eb'/><rect x='76' y='64' width='128' height='40' rx='4' fill='#b45309'/><rect x='184' y='24' width='22' height='80' fill='#92400e'/><polygon points='184,24 195,10 206,24' fill='#2e9e5b'/><circle cx='195' cy='8' r='4' fill='#ffd166'/><rect x='92' y='74' width='10' height='18' rx='5' fill='#fef3c7'/><rect x='114' y='74' width='10' height='18' rx='5' fill='#fef3c7'/><rect x='136' y='74' width='10' height='18' rx='5' fill='#fef3c7'/><rect x='158' y='74' width='10' height='18' rx='5' fill='#fef3c7'/>`),
  hint:'Staden ligger vid vattnet på östkusten och har ett stort kungligt slott.',tx:'Stockholm är Sveriges huvudstad. Där bor kungen och drottningen och där bestämmer riksdagen och regeringen.',tip:'Har ni besökt Stockholm någon gång, eller sett bilder på slottet, Skansen eller Gröna Lund?'}
];

const DECK={};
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
 svenska(){const w=SV[rnd(SV.length)];return{q:'Vilket ord är rätt stavat?',o:shuf(w.slice(0,3)),a:w[0]}},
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