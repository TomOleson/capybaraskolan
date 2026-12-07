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

function clockSvg(h,m){const L=(d,l,w)=>`<line x1="50" y1="50" x2="${50+l*Math.sin(d*Math.PI/180)}" y2="${50-l*Math.cos(d*Math.PI/180)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;let t='';
 for(let i=1;i<=12;i++){const d=i*30*Math.PI/180;t+=`<text x="${50+37*Math.sin(d)}" y="${54-37*Math.cos(d)}" font-size="9" text-anchor="middle" fill="currentColor">${i}</text>`}
 return`<svg viewBox="0 0 100 100" width="170" role="img" aria-label="Analog klocka"><circle cx="50" cy="50" r="47" fill="var(--card)" stroke="currentColor" stroke-width="3"/>${t}${L((h%12+m/60)*30,22,4)}${L(m*6,34,2.5)}</svg>`;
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
 else if(w.t==='clock'){tx=`Korta visaren pekar på <b>${w.h}</b> och långa visaren pekar rakt ${w.m===0?'upp på <b>12</b> (hel timme)':'ner på <b>6</b> (halv, 30 minuter)'} → <b>${done?w.a:'?'}</b>.`;tip=`Titta på den korta timvisaren först, och kolla sedan om långa visaren står på hel (12) eller halv (6).`}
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
const EN=[['häst','horse'],['katt','cat'],['hund','dog'],['äpple','apple'],['bok','book'],['röd','red'],['blå','blue'],['skola','school'],['vatten','water'],['vän','friend']];
const NO_BANK=[
 {q:'Vad gör igelkotten på vintern när det blir kallt och snö?',a:'Sover vintersömn (dvala)',w:['Flyger till Afrika','Simmar under isen','Bygger bo i trädtoppen'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#e3f2fd'/><path d='M0 76 Q60 66 120 76 T220 72 V96 H0 Z' fill='#fff'/><ellipse cx='110' cy='62' rx='36' ry='22' fill='#7a4e2d'/><path d='M82 54 L88 42 L94 52 L100 40 L106 52 L112 40 L118 52 L124 42 L130 54' stroke='#4a2c18' stroke-width='3' fill='none'/><circle cx='138' cy='64' r='13' fill='#d6b082'/><circle cx='149' cy='64' r='3' fill='#222'/><path d='M133 61 Q137 64 141 61' stroke='#222' stroke-width='2' fill='none'/><text x='158' y='44' font-size='14' font-weight='600' fill='#2f8f83'>z Z z</text></svg>`,
  hint:'Det är svårt att hitta maskar och insekter under snön, så igelkotten sparar energi.',tx:'Igelkotten äter upp sig på hösten och sover vintersömn (dvala) under löv och ris hela vintern.',tip:'Prata om vilka andra svenska djur som sover på vintern, t.ex. björn, groda och fladdermus.'},
 {q:'Vilket av de här djuren är vaket och letar mat i snön på vintern?',a:'Räven',w:['Grodan','Igelkotten','Björnen'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#e3f2fd'/><path d='M0 72 Q70 62 140 72 T220 68 V96 H0 Z' fill='#fff'/><ellipse cx='106' cy='58' rx='26' ry='14' fill='#e66c2c'/><polygon points='124,46 128,28 136,42' fill='#e66c2c'/><polygon points='136,46 144,28 146,44' fill='#e66c2c'/><circle cx='136' cy='48' r='14' fill='#e66c2c'/><path d='M136 48 L150 52 L136 58 Z' fill='#fff'/><circle cx='150' cy='52' r='2.5' fill='#222'/><circle cx='134' cy='45' r='2.2' fill='#222'/><path d='M80 58 Q54 46 58 66 Q64 74 82 66 Z' fill='#e66c2c'/></svg>`,
  hint:'Det här djuret har tjock röd päls och hör möss som piper under snön.',tx:'Räven sover inte vintersömn utan har tjock vinterpäls och jagar sorkar och möss i snön.',tip:'Titta efter djurspår i snön nästa gång ni är ute – räv, hare och fåglar lämnar tydliga spår.'},
 {q:'Du släpper en tung sten och en träpinne i vatten. Vad händer?',a:'Stenen sjunker och pinnen flyter',w:['Båda flyter','Båda sjunker','Stenen flyter och pinnen sjunker'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#eaf8f5'/><rect x='24' y='38' width='172' height='50' rx='8' fill='#74c0fc' opacity='.65' stroke='#2f8f83' stroke-width='2'/><rect x='54' y='33' width='52' height='9' rx='4' fill='#9e6534'/><ellipse cx='152' cy='78' rx='16' ry='10' fill='#6c757d'/></svg>`,
  hint:'Tänk på vad båtar och stockar i älven är gjorda av.',tx:'Trä är lättare än vatten och flyter på ytan, medan en kompakt sten är tyngre och sjunker till botten.',tip:'Testa gärna i diskhon eller badkaret med en sked, en kork, en legobit och en sten.'},
 {q:'Vilket föremål fastnar på magneten?',a:'Järnspiken',w:['Suddgummit','Träklossen','Legobiten i plast'],
  v:`<svg viewBox='0 0 220 96' width='210'><path d='M48 24 H76 A24 24 0 0 1 76 72 H48 V58 H74 A10 10 0 0 0 74 38 H48 Z' fill='#e63946'/><rect x='42' y='24' width='12' height='14' fill='#cbd5e1'/><rect x='42' y='58' width='12' height='14' fill='#cbd5e1'/><line x1='126' y1='30' x2='176' y2='30' stroke='#64748b' stroke-width='4'/><polygon points='122,30 128,26 128,34' fill='#64748b'/><rect x='130' y='56' width='36' height='18' rx='4' fill='#f4a6a0'/></svg>`,
  hint:'Magneter drar bara till sig vissa metaller.',tx:'Magneter drar till sig föremål av järn och stål (som spikar och gem), men inte trä, plast eller gummi.',tip:'Gå på magnetjakt med en kylskåpsmagnet i köket och se vad den fastnar på!'},
 {q:'Vad händer med en isbit när den blir varm i solen?',a:'Den smälter till vatten',w:['Den blir till sten','Den fryser till mer is','Den blir till jord'],
  v:`<svg viewBox='0 0 220 96' width='210'><circle cx='44' cy='32' r='16' fill='#ffd166'/><rect x='84' y='34' width='32' height='32' rx='6' fill='#a5f3fc' stroke='#0891b2' stroke-width='2'/><text x='134' y='56' font-size='22' font-weight='600' fill='currentColor'>→</text><path d='M176 34 Q190 54 190 62 A14 14 0 0 1 162 62 Q162 54 176 34 Z' fill='#38bdf8'/></svg>`,
  hint:'Is är fruset vatten.',tx:'När is värms upp över 0 grader smälter den och blir flytande vatten igen.',tip:'Prata om vattnets tre former: fast (is), flytande (vatten) och gas (vattenånga).'},
 {q:'Vilket sinne använder du för att känna om mjölken luktar surt?',a:'Luktsinnet',w:['Hörseln','Känseln','Synen'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='64' y='26' width='34' height='52' rx='4' fill='#fff' stroke='#4a90e2' stroke-width='2'/><polygon points='64,26 81,14 98,26' fill='#4a90e2'/><path d='M110 42 Q122 36 128 46 M112 54 Q124 48 130 58' stroke='#2f8f83' stroke-width='2.5' fill='none' stroke-linecap='round'/><path d='M154 24 Q144 52 158 60 Q168 62 166 52' stroke='#d99b66' stroke-width='4' fill='none' stroke-linecap='round'/></svg>`,
  hint:'Det sinne som sitter i näsan.',tx:'Med näsan och luktsinnet kan vi känna både goda dofter och varningslukter som gammal mat eller rök.',tip:'Räkna upp kroppens fem sinnen tillsammans: syn, hörsel, lukt, smak och känsel.'},
 {q:'Vilket träd kommer det här bladet och ekollonet ifrån?',a:'Eken',w:['Granen','Björken','Tallen'],
  v:`<svg viewBox='0 0 220 96' width='210'><path d='M86 76 V56 Q64 56 66 44 Q58 36 70 28 Q72 16 86 22 Q100 16 102 28 Q114 36 106 44 Q108 56 86 56' fill='#4caf7a' stroke='#2b7a50' stroke-width='2'/><ellipse cx='152' cy='54' rx='13' ry='17' fill='#c69359'/><path d='M138 44 Q152 34 166 44 L164 50 H140 Z' fill='#6b4428'/></svg>`,
  hint:'Trädet har ett kort namn på två bokstäver och frukten heter ekollon.',tx:'Eken har vågiga, flikiga blad och frukter som kallas ekollon. Ekar kan bli över 500 år gamla!',tip:'Jämför ekens blad med björkens små sågtandade löv och granens barr.'},
 {q:'Varför är granen grön även mitt i vintern?',a:'Den tappar inte sina barr',w:['Den målas grön','Den har inga rötter','Den växer bara inomhus'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#e3f2fd'/><rect x='103' y='68' width='14' height='18' fill='#6b4428'/><polygon points='110,14 82,42 138,42' fill='#2e9e5b'/><polygon points='110,28 74,60 146,60' fill='#2b7a50'/><polygon points='110,44 68,74 152,74' fill='#2e9e5b'/></svg>`,
  hint:'Titta på vad granen har i stället för tunna löv.',tx:'Gran och tall är barrträd. Barren har ett vaxlager som tål kyla, så trädet behöver inte fälla dem på hösten.',tip:'Lärken är ett spännande undantag – ett barrträd som faktiskt tappar sina barr på vintern!'},
 {q:'Vad snurrar jorden runt på ett helt år?',a:'Solen',w:['Månen','Mars','Polstjärnan'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#1b2a4a'/><circle cx='78' cy='48' r='22' fill='#ffd166'/><ellipse cx='110' cy='48' rx='76' ry='28' fill='none' stroke='#fff' stroke-dasharray='4 4' opacity='.5'/><circle cx='168' cy='48' r='11' fill='#4a90e2'/><path d='M164 43 Q170 46 167 52' stroke='#4caf7a' stroke-width='4' fill='none'/></svg>`,
  hint:'Den lyser och värmer oss på dagen.',tx:'Det tar ett helt år (365 dagar) för planeten jorden att åka ett varv runt solen.',tip:'Passa på att koppla till födelsedagar: varje gång hon fyller år har jorden åkt ett varv till runt solen!'},
 {q:'Varför blir det dag och natt på jorden?',a:'Jorden snurrar runt sig själv',w:['Solen släcks på kvällen','Månen täcker hela solen','Molnen stänger av ljuset'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#1b2a4a'/><circle cx='34' cy='48' r='20' fill='#ffd166'/><circle cx='134' cy='48' r='24' fill='#1e3a8a'/><path d='M134 24 A24 24 0 0 0 134 72 Z' fill='#60a5fa'/><circle cx='188' cy='26' r='2' fill='#fff'/><circle cx='196' cy='62' r='2' fill='#fff'/></svg>`,
  hint:'Solen lyser hela tiden, men bara på halva jordklotet åt gången.',tx:'Jorden snurrar ett varv runt sig själv på 24 timmar (ett dygn). När vår sida är vänd mot solen är det dag.',tip:'Lys med en ficklampa på en boll i ett mörkt rum för att visa hur dag och natt fungerar.'},
 {q:'Var ska en gammal dagstidning slängas?',a:'I pappersåtervinningen',w:['I glasinsamlingen','I matavfallet','I naturen'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='46' y='22' width='58' height='52' rx='4' fill='#f8fafc' stroke='#64748b' stroke-width='2'/><line x1='54' y1='34' x2='96' y2='34' stroke='#64748b' stroke-width='3'/><line x1='54' y1='44' x2='96' y2='44' stroke='#94a3b8' stroke-width='2'/><line x1='54' y1='52' x2='84' y2='52' stroke='#94a3b8' stroke-width='2'/><circle cx='154' cy='48' r='24' fill='#2e9e5b'/><text x='154' y='56' font-size='24' text-anchor='middle' fill='#fff'>♻</text></svg>`,
  hint:'Tidningen är gjord av papper.',tx:'Gamla tidningar läggs i pappersåtervinningen och kan bli nytt papper upp till sju gånger!',tip:'Låt henne hjälpa till att sortera en förpackning eller tidning hemma i dag.'},
 {q:'Vad blir en fjärilslarv efter att den har legat i sin puppa?',a:'En fjäril',w:['En groda','En nyckelpiga','En daggmask'],
  v:`<svg viewBox='0 0 220 96' width='210'><circle cx='34' cy='52' r='7' fill='#4caf7a'/><circle cx='46' cy='52' r='7' fill='#82e0ad'/><circle cx='58' cy='52' r='7' fill='#4caf7a'/><text x='78' y='58' font-size='18' font-weight='600' fill='currentColor'>→</text><ellipse cx='112' cy='50' rx='10' ry='18' fill='#c69359'/><text x='134' y='58' font-size='18' font-weight='600' fill='currentColor'>→</text><ellipse cx='168' cy='42' rx='10' ry='12' fill='#ff9f1c'/><ellipse cx='192' cy='42' rx='10' ry='12' fill='#ff9f1c'/><ellipse cx='170' cy='58' rx='8' ry='10' fill='#ef6f9a'/><ellipse cx='190' cy='58' rx='8' ry='10' fill='#ef6f9a'/><rect x='178' y='34' width='4' height='34' rx='2' fill='#4a2c18'/></svg>`,
  hint:'Titta på den färgglada figuren längst till höger.',tx:'Fjärilen har fyra stadier: ägg, larv, puppa och färdig fjäril. Inne i puppan förvandlas hela kroppen.',tip:'Jämför med grodan som också byter skepnad – från grodyngel i vattnet till groda på land.'}
];
const SO_BANK=[
 {q:'Vad betyder det här blå vägmärket?',a:'Övergångsställe',w:['Cykelbana','Stopplikt','Lekplats'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='76' y='12' width='68' height='68' rx='8' fill='#1d4ed8' stroke='#fff' stroke-width='3'/><polygon points='110,20 84,72 136,72' fill='#fff'/><circle cx='110' cy='38' r='4.5' fill='#1e293b'/><path d='M110 44 V56 L103 68 M110 56 L117 68 M102 49 L118 49' stroke='#1e293b' stroke-width='3.5' stroke-linecap='round' fill='none'/></svg>`,
  hint:'Här får gående gå över gatan på vita ränder.',tx:'Skylten visar ett övergångsställe (ofta kallad Herr Gårman). Bilar ska sakta ner och släppa förbi gående.',tip:'Påminn om att alltid titta åt båda hållen och ha ögonkontakt med bilföraren innan man går över.'},
 {q:'Vad måste alla bilar och cyklar göra vid den här röda skylten?',a:'Stanna helt',w:['Köra extra fort','Tuta tre gånger','Svänga vänster'],
  v:`<svg viewBox='0 0 220 96' width='210'><polygon points='94,14 126,14 146,34 146,66 126,86 94,86 74,66 74,34' fill='#dc2626' stroke='#fff' stroke-width='3'/><text x='110' y='56' font-size='20' font-weight='600' text-anchor='middle' fill='#fff'>STOP</text></svg>`,
  hint:'Det står ett tydligt ord mitt på skylten.',tx:'Stoppskylten betyder stopplikt – alla fordon måste stanna helt innan de kör vidare, även om vägen ser tom ut.',tip:'Skylten har åtta kanter så att man ska känna igen den även om den är täckt av snö!'},
 {q:'Vad varnar det här trekantiga vägmärket för?',a:'Varning för barn',w:['Varning för älg','Gång- och cykelbana','Skidbacke'],
  v:`<svg viewBox='0 0 220 96' width='210'><polygon points='110,12 66,82 154,82' fill='#facc15' stroke='#dc2626' stroke-width='6' stroke-linejoin='round'/><circle cx='103' cy='46' r='4' fill='#1e293b'/><path d='M103 51 V64 L97 74 M103 64 L109 74 M96 56 L111 55' stroke='#1e293b' stroke-width='3' stroke-linecap='round' fill='none'/><circle cx='119' cy='51' r='3.5' fill='#1e293b'/><path d='M119 55 V66 L115 74 M119 66 L123 74' stroke='#1e293b' stroke-width='2.8' stroke-linecap='round' fill='none'/></svg>`,
  hint:'Skylten sitter ofta nära skolor och lekplatser.',tx:'Trekantiga skyltar med röd kant är varningsmärken. Den här varnar bilister för att barn kan springa ut i vägen.',tip:'Titta efter vilka varningsskyltar ni ser på vägen till skolan.'},
 {q:'Vem är den här runda blå skylten till för?',a:'Cyklar',w:['Lastbilar','Bussar','Tåg'],
  v:`<svg viewBox='0 0 220 96' width='210'><circle cx='110' cy='48' r='36' fill='#1d4ed8' stroke='#fff' stroke-width='3'/><circle cx='96' cy='56' r='9' fill='none' stroke='#fff' stroke-width='2.5'/><circle cx='124' cy='56' r='9' fill='none' stroke='#fff' stroke-width='2.5'/><path d='M96 56 L108 42 H118 L124 56 M108 42 L112 56 H96' stroke='#fff' stroke-width='2.5' fill='none'/></svg>`,
  hint:'Titta på symbolen med två hjul mitt i skylten.',tx:'Runda blå skyltar är påbudsmärken som visar vad man ska göra – den här betyder cykelbana.',tip:'Prata om vikten av cykelhjälm och att cykla på rätt sida av cykelbanan.'},
 {q:'Vilket nummer ringer man om det har hänt en allvarlig olycka eller om det brinner?',a:'112',w:['999','114','100'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='64' y='18' width='92' height='60' rx='14' fill='#dc2626'/><text x='110' y='58' font-size='32' font-weight='600' text-anchor='middle' fill='#fff'>112</text></svg>`,
  hint:'Ett kort nummer med tre siffror som börjar på 1.',tx:'112 är nödnumret i hela Sverige och Europa. Man kan ringa 112 gratis även från en låst mobiltelefon.',tip:'Öva gärna på vad man ska berätta när man ringer 112: vad som hänt, var man är och vad man heter.'},
 {q:'Varför är det så viktigt att ha reflex när det är mörkt ute?',a:'Bilförare ser dig mycket tidigare',w:['Man springer snabbare','Reflexen värmer jackan','Den lyser som en ficklampa'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#1e293b'/><polygon points='46,56 156,28 156,78' fill='#fef08a' opacity='.35'/><circle cx='158' cy='52' r='13' fill='#facc15' stroke='#fff' stroke-width='2'/><text x='158' y='57' font-size='14' text-anchor='middle'>✨</text></svg>`,
  hint:'Bilens strålkastare studsar tillbaka mot reflexen.',tx:'Utan reflex ser en bilförare dig först på 25 meters håll, men med reflex syns du redan på 125 meters håll!',tip:'Reflexen syns bäst när den hänger långt ner och rör sig när man går.'},
 {q:'På kompassen pekar N mot norr uppåt. Vilket väderstreck ligger rakt neråt?',a:'Söder',w:['Öster','Väster','Nordost'],
  v:`<svg viewBox='0 0 220 96' width='210'><circle cx='110' cy='48' r='38' fill='var(--soft)' stroke='var(--acc)' stroke-width='2.5'/><polygon points='110,16 104,48 116,48' fill='#dc2626'/><polygon points='110,80 104,48 116,48' fill='#64748b'/><text x='110' y='13' font-size='11' font-weight='600' text-anchor='middle' fill='currentColor'>N</text><text x='156' y='52' font-size='11' font-weight='600' text-anchor='middle' fill='currentColor'>Ö</text><text x='64' y='52' font-size='11' font-weight='600' text-anchor='middle' fill='currentColor'>V</text><text x='110' y='94' font-size='12' font-weight='600' text-anchor='middle' fill='var(--pink)'>?</text></svg>`,
  hint:'Motsatsen till norr.',tx:'De fyra väderstrecken är norr (upp), söder (ner), öster (höger) och väster (vänster).',tip:'Minnesramsa: "Never Eat Soggy Waffles" på engelska, eller på svenska: Norr, Öster, Söder, Väster medsols.'},
 {q:'Vilket grannland ligger väster om Sverige, åt vänster på kartan?',a:'Norge',w:['Finland','Danmark','Tyskland'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect width='220' height='96' rx='14' fill='#dbeafe'/><path d='M74 78 L80 42 L106 16 L112 24 L92 50 L88 76 Z' fill='#fde68a' stroke='#64748b' stroke-width='1.5'/><path d='M92 50 L112 24 L126 32 L114 82 L94 84 Z' fill='#4caf7a' stroke='#2b7a50' stroke-width='1.5'/><text x='82' y='64' font-size='13' font-weight='600' text-anchor='middle' fill='#1e293b'>?</text><text x='110' y='62' font-size='11' font-weight='600' text-anchor='middle' fill='#fff'>SE</text></svg>`,
  hint:'Sverige och det här landet har en väldigt lång gemensam fjällkedja.',tx:'Norge ligger väster om Sverige, Finland ligger i nordost och Danmark ligger i sydväst.',tip:'Prata om vilka nordiska länder ni kanske har besökt eller hört talas om.'},
 {q:'Vem rycker ut med stegbil och vattenslang om det börjar brinna?',a:'Brandkåren',w:['Brevbäraren','Tandläkaren','Bibliotekarien'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='54' y='34' width='112' height='36' rx='8' fill='#dc2626'/><rect x='134' y='24' width='32' height='22' rx='5' fill='#dc2626'/><rect x='140' y='28' width='18' height='12' rx='2' fill='#bae6fd'/><rect x='64' y='26' width='64' height='6' fill='#cbd5e1'/><circle cx='78' cy='72' r='10' fill='#1e293b'/><circle cx='144' cy='72' r='10' fill='#1e293b'/><circle cx='148' cy='19' r='4' fill='#38bdf8'/></svg>`,
  hint:'De åker i en röd bil med blåljus.',tx:'Brandmän släcker bränder, men hjälper också till vid trafikolyckor, översvämningar och djur som fastnat.',tip:'Kolla att brandvarnaren hemma fungerar och prata om var ni återsamlas om den tjuter.'},
 {q:'Hur såg telefoner ut förr i tiden när farfar och mormor var små?',a:'De satt fast i väggen med sladd',w:['Man kunde spela spel på dem','De flög i luften','De hade pekskärm i färg'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='76' y='38' width='68' height='36' rx='10' fill='#1e293b'/><path d='M68 32 Q110 18 152 32 L148 42 H72 Z' fill='#1e293b'/><circle cx='110' cy='56' r='12' fill='#fff'/><circle cx='110' cy='56' r='5' fill='#1e293b'/></svg>`,
  hint:'Man kunde inte ta med dem ut i skogen eller i bilen.',tx:'Förr satt telefonen fast med en sladd i väggen hemma, och man snurrade på en nummerskiva för att slå numret.',tip:'Berätta gärna om hur det var att ringa kompisar på hemtelefon förr i tiden!'},
 {q:'Hur bestämmer man tillsammans i en demokrati, till exempel i klassrådet?',a:'Alla får säga sitt och rösta',w:['Den som skriker högst bestämmer','Bara den äldsta får välja','Man singlar slant varje gång'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='74' y='40' width='72' height='44' rx='6' fill='#2f8f83'/><rect x='92' y='46' width='36' height='5' rx='2' fill='#14302c'/><rect x='98' y='20' width='24' height='26' rx='2' fill='#fff' stroke='#64748b' stroke-width='1.5'/><path d='M104 33 L109 38 L117 28' stroke='#2e9e5b' stroke-width='2.5' fill='none'/></svg>`,
  hint:'Varje person har en röst.',tx:'Demokrati betyder folkstyre – alla är lika mycket värda, får vara med och tycka till och rösta.',tip:'Koppla till hur ni röstar om fredagsfilm eller middag hemma.'},
 {q:'Vilken svensk högtid firar vi i juni med blomsterkransar och dans runt en lövad stång?',a:'Midsommar',w:['Lucia','Påsk','Nyår'],
  v:`<svg viewBox='0 0 220 96' width='210'><rect x='106' y='16' width='8' height='68' fill='#2e9e5b'/><rect x='76' y='34' width='68' height='7' fill='#2e9e5b'/><circle cx='82' cy='46' r='9' fill='none' stroke='#2e9e5b' stroke-width='4'/><circle cx='138' cy='46' r='9' fill='none' stroke='#2e9e5b' stroke-width='4'/><circle cx='110' cy='26' r='4' fill='#ffd166'/><circle cx='92' cy='37' r='3.5' fill='#ef6f9a'/><circle cx='128' cy='37' r='3.5' fill='#60a5fa'/></svg>`,
  hint:'Det är mitt i sommaren när nätterna är som ljusast.',tx:'Midsommar firas i juni nära årets längsta dag. Många dansar Små grodorna och äter jordgubbar.',tip:'Prata om årstidernas högtider: Lucia i december, påsk på våren och midsommar på sommaren.'}
];
const DECK={};
function pickFact(k,bank){if(!DECK[k]||!DECK[k].length)DECK[k]=shuf(bank.slice());const x=DECK[k].pop();
 return{q:x.q,v:x.v,o:shuf([x.a,...x.w]),a:x.a,how:{t:'fact',tx:x.tx,hint:x.hint,tip:x.tip}};
}
const near=(a)=>{const o=new Set([a]);for(const d of shuf([1,-1,2,-2,3,10,-10]))if(o.size<4&&a+d>=0)o.add(a+d);return shuf([...o])};
const GEN={
 klockan(){const f=(h,m)=>h+':'+(m?'30':'00'),h=1+rnd(12),m=[0,30][rnd(2)],a=f(h,m),o=new Set([a]);while(o.size<4)o.add(f(1+rnd(12),[0,30][rnd(2)]));return{q:'Vad är klockan?',v:clockSvg(h,m),o:shuf([...o]),a,how:{t:'clock',h,m,a}}},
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
 engelska(){const w=EN[rnd(EN.length)],o=shuf([w[1],...shuf(EN.filter(x=>x!==w)).slice(0,3).map(x=>x[1])]);return{q:`Hur säger man “${w[0]}” på engelska?`,o,a:w[1]}},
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