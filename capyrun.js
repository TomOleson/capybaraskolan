(function(){
const M=window.MS||{};
const safeSave=M.safeSave||(()=>{if(typeof save==='function')save()});
const safeBurst=M.safeBurst||(()=>{if(typeof burst==='function')burst()});
const safeFanfare=M.safeFanfare||(b=>{if(typeof fanfare==='function')fanfare(b)});
const safeBeep=M.safeBeep||(ok=>{if(typeof beep==='function')beep(ok)});
const safeWeek=M.safeWeek||(k=>typeof weekInc==='function'?weekInc(k):'');
const rrect=M.rrect||((ctx,x,y,w,h,r)=>{
 const rr=Math.min(r,w/2,h/2);
 ctx.beginPath();ctx.moveTo(x+rr,y);ctx.lineTo(x+w-rr,y);ctx.quadraticCurveTo(x+w,y,x+w,y+rr);
 ctx.lineTo(x+w,y+h-rr);ctx.quadraticCurveTo(x+w,y+h,x+w-rr,y+h);ctx.lineTo(x+rr,y+h);
 ctx.quadraticCurveTo(x,y+h,x,y+h-rr);ctx.lineTo(x,y+rr);ctx.quadraticCurveTo(x,y,x+rr,y);ctx.closePath();
});

if(!GAMES.some(g=>g.k==='run')){
 GAMES.push({k:'run',t:'🪽 Flappy Capy',fn:"go('run')"});
}
if(typeof CATS!=='undefined'){
 const pc=CATS.find(c=>c.id==='play');
 if(pc&&!pc.keys.includes('run'))pc.keys.splice(4,0,'run');
}

const GROUND_Y=316,PLAYER_X=74;
let rn={
 running:false,started:false,over:false,mode:'fruit',speed:'slow',
 score:0,lives:3,starsWon:0,dist:0,
 py:158,vy:0,flapT:0,
 pipes:[],items:[],sparks:[],
 spawnT:0,raf:0,lastT:0,mathQ:null,endMsg:''
};

function getRunHi(mode){
 if(typeof S==='undefined')return 0;
 return mode==='math'?(S.runHiMath||0):(S.runHiFruit||0);
}
function setRunHi(mode,val){
 if(typeof S==='undefined')return;
 if(mode==='math')S.runHiMath=val;
 else S.runHiFruit=val;
}

function newRunMath(){
 const kind=rnd(3);
 let a=1+rnd(9),b=1+rnd(9),ans=0,q='';
 if(kind===0){ans=a+b;q=`${a} + ${b} = ?`}
 else if(kind===1){if(a<b)[a,b]=[b,a];ans=a-b;q=`${a} − ${b} = ?`}
 else{a=1+rnd(5);b=2+rnd(5);ans=a*b;q=`${a} · ${b} = ?`}
 let wrong=ans+(rnd(2)?1:-1)*(1+rnd(4));
 if(wrong<0||wrong===ans)wrong=ans+2;
 rn.mathQ={q,a:ans,wrong};
 const qe=$('#rn-q');
 if(qe)qe.textContent=q;
}

function resetRun(){
 cancelAnimationFrame(rn.raf);
 rn.running=true;rn.started=false;rn.over=false;
 rn.score=0;rn.lives=3;rn.starsWon=0;rn.dist=0;
 rn.py=158;rn.vy=0;rn.flapT=0;
 rn.pipes=[];rn.items=[];rn.sparks=[];
 rn.spawnT=0.4;rn.lastT=0;rn.endMsg='';
 if(rn.mode==='math')newRunMath();
}

function addRunSpark(x,y,txt,col){
 rn.sparks.push({x,y,txt,col,life:1});
}

function spawnFlappyPipe(){
 if(rn.mode==='math'){
  if(!rn.mathQ)newRunMath();
  const topOk=Math.random()<0.5;
  rn.pipes.push({
   kind:'gate',
   x:356,
   w:46,
   passed:false,
   topVal:topOk?rn.mathQ.a:rn.mathQ.wrong,
   botVal:topOk?rn.mathQ.wrong:rn.mathQ.a,
   topOk
  });
  return;
 }
 const gapH=rn.speed==='slow'?122:106;
 const minY=82,maxY=GROUND_Y-82;
 const gapY=minY+rnd(maxY-minY);
 rn.pipes.push({
  kind:'pipe',
  x:356,
  w:46,
  gapY,
  gapH,
  passed:false
 });

 // Lägg ut mandarin eller bonusstjärna i eller mellan pelarna
 if(Math.random()<0.65){
  const isStar=Math.random()<0.22;
  const inGap=Math.random()<0.5;
  rn.items.push({
   x:inGap?356:356+95,
   y:inGap?gapY:(90+rnd(GROUND_Y-160)),
   kind:isStar?'star':'mandarin',
   pts:isStar?25:10
  });
 }
}

function drawFlappyBg(ctx,W,H,sc,ts){
 const grad=ctx.createLinearGradient(0,0,0,GROUND_Y);
 if(sc==='space'){
  grad.addColorStop(0,'#090d16');grad.addColorStop(0.6,'#1e1b4b');grad.addColorStop(1,'#312e81');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,GROUND_Y);
  [[28,44,2],[84,82,1.5],[145,38,2.2],[210,74,1.6],[278,46,2.4],[54,146,1.6],[244,152,1.8],[120,210,1.5]].forEach(([sx,sy,sr],i)=>{
   const a=0.5+0.5*Math.sin((ts||0)*0.004+i);
   ctx.fillStyle=`rgba(254,240,138,${a.toFixed(2)})`;
   ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
  });
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.arc(274,54,16,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#141738';
  ctx.beginPath();ctx.arc(281,49,13,0,Math.PI*2);ctx.fill();
 }else if(sc==='beach'){
  grad.addColorStop(0,'#38bdf8');grad.addColorStop(0.75,'#bae6fd');grad.addColorStop(1,'#fef9c3');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,GROUND_Y);
  ctx.fillStyle='rgba(253,224,71,0.35)';
  ctx.beginPath();ctx.arc(272,54,26,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#facc15';
  ctx.beginPath();ctx.arc(272,54,17,0,Math.PI*2);ctx.fill();
 }else if(sc==='meadow'){
  grad.addColorStop(0,'#7dd3fc');grad.addColorStop(0.75,'#e0f2fe');grad.addColorStop(1,'#dcfce7');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,GROUND_Y);
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.arc(272,54,17,0,Math.PI*2);ctx.fill();
 }else{
  grad.addColorStop(0,'#bae6fd');grad.addColorStop(0.75,'#e0f2fe');grad.addColorStop(1,'#f8fafc');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,GROUND_Y);
  ctx.fillStyle='rgba(255,255,255,0.9)';
  [[42,52,2.5],[118,98,2],[196,48,2.6],[268,82,2.2],[90,180,2.2]].forEach(([sx,sy,sr])=>{
   ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
  });
 }

 // Moln
 if(sc!=='space'){
  ctx.fillStyle='rgba(255,255,255,0.82)';
  for(let i=0;i<3;i++){
   const cx=360-((rn.dist*0.18+i*135)%410);
   const cy=52+(i%2)*34;
   ctx.beginPath();ctx.arc(cx,cy,14,0,Math.PI*2);ctx.arc(cx+15,cy-4,17,0,Math.PI*2);ctx.arc(cx+30,cy,13,0,Math.PI*2);ctx.fill();
  }
 }

 // Kullar i bakgrunden
 const hillCol=sc==='space'?'#272363':sc==='beach'?'#06b6d4':sc==='meadow'?'#86efac':'#dbeafe';
 ctx.fillStyle=hillCol;
 for(let i=0;i<4;i++){
  const hx=380-((rn.dist*0.35+i*115)%460);
  ctx.beginPath();ctx.arc(hx,GROUND_Y+14,58,Math.PI,0);ctx.fill();
 }

 // Marken
 const groundTop=sc==='space'?'#4338ca':sc==='beach'?'#fde047':sc==='meadow'?'#4ade80':'#ffffff';
 const groundSub=sc==='space'?'#312e81':sc==='beach'?'#facc15':sc==='meadow'?'#22c55e':'#cbd5e1';
 ctx.fillStyle=groundTop;
 ctx.fillRect(0,GROUND_Y,W,H-GROUND_Y);
 ctx.fillStyle=groundSub;
 ctx.fillRect(0,GROUND_Y,W,5);

 for(let i=0;i<8;i++){
  const px=340-((rn.dist+i*46)%360);
  const py=GROUND_Y+14;
  ctx.fillStyle=sc==='space'?'#818cf8':sc==='beach'?'#fb7185':sc==='meadow'?'#fde047':'#94a3b8';
  ctx.beginPath();ctx.arc(px,py,2.5,0,Math.PI*2);ctx.fill();
 }
}

function drawPillarSegment(ctx,x,y,w,h,capTop,capBot,sc){
 if(h<=0)return;
 let bodyCol='#22c55e',hiCol='#4ade80',rimCol='#16a34a',strokeCol='#14532d';
 if(sc==='winter'){bodyCol='#38bdf8';hiCol='#bae6fd';rimCol='#0284c7';strokeCol='#0369a1'}
 else if(sc==='beach'){bodyCol='#eab308';hiCol='#fef08a';rimCol='#ca8a04';strokeCol='#854d0e'}
 else if(sc==='space'){bodyCol='#6366f1';hiCol='#a5b4fc';rimCol='#4f46e5';strokeCol='#312e81'}

 const left=x-w/2;
 ctx.fillStyle=bodyCol;
 ctx.strokeStyle=strokeCol;
 ctx.lineWidth=2;
 ctx.fillRect(left,y,w,h);
 ctx.fillStyle=hiCol;
 ctx.fillRect(left+5,y,6,h);
 ctx.strokeRect(left,y,w,h);

 const capH=13;
 if(capTop&&h>=capH){
  ctx.fillStyle=rimCol;
  rrect(ctx,left-4,y,w+8,capH,4);ctx.fill();ctx.stroke();
 }
 if(capBot&&h>=capH){
  ctx.fillStyle=rimCol;
  rrect(ctx,left-4,y+h-capH,w+8,capH,4);ctx.fill();ctx.stroke();
 }
}

function drawFlappyPipes(ctx,p,sc){
 if(p.kind==='gate'){
  // Topp-tak (0..24), mittblock (134..182), botten-sockel (292..GROUND_Y)
  drawPillarSegment(ctx,p.x,0,p.w,24,false,true,sc);
  drawPillarSegment(ctx,p.x,134,p.w,48,true,true,sc);
  drawPillarSegment(ctx,p.x,292,p.w,GROUND_Y-292,true,false,sc);

  // Svarsbrickor i övre och undre luckan
  [{y:79,val:p.topVal},{y:237,val:p.botVal}].forEach(slot=>{
   ctx.save();
   ctx.translate(p.x,slot.y);
   ctx.fillStyle='#ffd166';
   ctx.strokeStyle='#b45309';
   ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(0,0,18,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#4a3600';
   ctx.font='600 17px Fredoka, sans-serif';
   ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(String(slot.val),0,1);
   ctx.restore();
  });
  return;
 }

 const topH=p.gapY-p.gapH/2;
 const botY=p.gapY+p.gapH/2;
 drawPillarSegment(ctx,p.x,0,p.w,topH,false,true,sc);
 drawPillarSegment(ctx,p.x,botY,p.w,GROUND_Y-botY,true,false,sc);
}

function drawFlappyPlayer(ctx,x,y,vy,ts){
 ctx.save();
 ctx.translate(x,y);
 const av=typeof S!=='undefined'?S.av:'capy';
 const angle=rn.started?Math.max(-0.45,Math.min(0.65,vy*0.0015)):0;
 ctx.rotate(angle);

 const flapSpeed=rn.flapT>0?0.045:0.015;
 const wingAng=Math.sin((ts||0)*flapSpeed)*0.65-0.25;

 if(av==='paquito'){
  // Öra
  ctx.fillStyle='#b86e28';ctx.strokeStyle='#783f12';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.ellipse(-6,-9,6,11,-0.3,0,Math.PI*2);ctx.fill();ctx.stroke();
  // Huvud/kropp
  ctx.fillStyle='#f3ba7a';
  ctx.beginPath();ctx.ellipse(0,0,16,14,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff7ed';
  ctx.beginPath();ctx.ellipse(10,3,7,5.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#231810';
  ctx.beginPath();ctx.arc(15,1,3,0,Math.PI*2);ctx.fill();
 }else if(av==='horse'){
  ctx.fillStyle='#4a2511';ctx.strokeStyle='#4a2511';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.ellipse(-5,-11,4.5,9,-0.2,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#a85d32';
  ctx.beginPath();ctx.ellipse(0,0,17,13,0.1,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#eab686';
  ctx.beginPath();ctx.arc(12,2,6.5,0,Math.PI*2);ctx.fill();
 }else{
  // Capy-öra
  ctx.fillStyle='#6e411d';ctx.strokeStyle='#4a280e';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.arc(-6,-11,4.8,0,Math.PI*2);ctx.fill();ctx.stroke();
  // Kropp/huvud
  ctx.fillStyle='#d9a066';ctx.strokeStyle='#5e3616';ctx.lineWidth=1.8;
  rrect(ctx,-16,-12,32,24,11);ctx.fill();ctx.stroke();
  // Nos
  ctx.fillStyle='#7c4a21';
  rrect(ctx,4,-4,13,13,6);ctx.fill();
  // Mandarin på huvudet
  ctx.fillStyle='#ff9f1c';ctx.strokeStyle='#c2410c';ctx.lineWidth=1.3;
  ctx.beginPath();ctx.arc(-1,-16,5.2,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(2.5,-20.5,4,1.8,-0.35,0,Math.PI*2);ctx.fill();
 }

 // Öga & kind
 ctx.fillStyle='#1e140c';ctx.beginPath();ctx.arc(5,-4,2.6,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(5.8,-4.9,1,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(239,111,154,0.55)';ctx.beginPath();ctx.arc(2,3,3.2,0,Math.PI*2);ctx.fill();

 // Flaxande liten änglavinge på sidan
 ctx.save();
 ctx.translate(-3,1);
 ctx.rotate(wingAng);
 ctx.fillStyle='#ffffff';
 ctx.strokeStyle='#cbd5e1';
 ctx.lineWidth=1.5;
 ctx.beginPath();
 ctx.ellipse(-5,3,9,5.2,-0.35,0,Math.PI*2);
 ctx.fill();ctx.stroke();
 ctx.restore();

 ctx.restore();
}

function runLoop(ts){
 if(!rn.running)return;
 const cv=$('#rn-cv');
 if(!cv){rn.running=false;return}
 const dt=rn.lastT?Math.min(0.05,(ts-rn.lastT)/1000):0.016;
 rn.lastT=ts;

 if(rn.flapT>0)rn.flapT=Math.max(0,rn.flapT-dt);

 const baseSpd=rn.speed==='slow'?118:162;
 const spd=rn.started?(baseSpd+Math.min(75,rn.score*0.35)):45;
 const grav=rn.speed==='slow'?740:920;

 rn.dist+=spd*dt;

 if(!rn.started){
  rn.py=158+Math.sin((ts||0)*0.006)*8;
 }else{
  rn.vy+=grav*dt;
  rn.py+=rn.vy*dt;

  // Mjukt tak så man inte dör av att trycka för högt
  if(rn.py<15){rn.py=15;rn.vy=0}

  // Marken
  if(rn.py>=GROUND_Y-12){
   rn.py=GROUND_Y-12;
   safeBeep(0);
   finishRun();
   return;
  }

  // Skapa nya pelare
  rn.spawnT-=dt;
  if(rn.spawnT<=0){
   spawnFlappyPipe();
   rn.spawnT=rn.speed==='slow'?2.15:1.68;
  }

  // Uppdatera pelare & kolla krock/poäng
  const rHit=11;
  for(let i=rn.pipes.length-1;i>=0;i--){
   const p=rn.pipes[i];
   p.x-=spd*dt;

   if(Math.abs(p.x-PLAYER_X)<(p.w*0.5+rHit)){
    if(p.kind==='gate'){
     const hitSolid=(rn.py-rHit<24)||(rn.py+rHit>134&&rn.py-rHit<182)||(rn.py+rHit>292);
     if(hitSolid){
      safeBeep(0);
      finishRun();
      return;
     }
    }else{
     const topH=p.gapY-p.gapH/2;
     const botY=p.gapY+p.gapH/2;
     if(rn.py-rHit<topH||rn.py+rHit>botY){
      safeBeep(0);
      finishRun();
      return;
     }
    }
   }

   if(!p.passed&&p.x<PLAYER_X){
    p.passed=true;
    if(p.kind==='gate'){
     const choseTop=rn.py<158;
     const ok=(choseTop&&p.topOk)||(!choseTop&&!p.topOk);
     const pickedVal=choseTop?p.topVal:p.botVal;
     if(ok){
      rn.score+=20;
      safeBeep(1);
      addRunSpark(PLAYER_X+12,rn.py-16,'+20 🌟','#2e9e5b');
      newRunMath();
     }else{
      rn.lives--;
      safeBeep(0);
      addRunSpark(PLAYER_X+12,rn.py-16,`Inte ${pickedVal}`,'#ef4444');
      if(rn.lives<=0){finishRun();return}
      newRunMath();
     }
    }else{
     rn.score+=10;
     safeBeep(1);
     addRunSpark(PLAYER_X,rn.py-18,'+10','#2e9e5b');
    }
   }

   if(p.x<-50)rn.pipes.splice(i,1);
  }

  // Uppdatera mandariner & stjärnor
  for(let i=rn.items.length-1;i>=0;i--){
   const it=rn.items[i];
   it.x-=spd*dt;
   if(Math.hypot(it.x-PLAYER_X,it.y-rn.py)<24){
    rn.score+=it.pts;
    if(it.kind==='star'&&rn.starsWon<2){
     rn.starsWon++;
     S.stars=(S.stars||0)+1;
     safeSave();
     addRunSpark(it.x,it.y-10,'+1 ⭐!','#f59e0b');
    }else{
     addRunSpark(it.x,it.y-10,`+${it.pts}`,'#2e9e5b');
    }
    safeBeep(1);
    rn.items.splice(i,1);
    continue;
   }
   if(it.x<-35)rn.items.splice(i,1);
  }
 }

 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 const sc=typeof S!=='undefined'?S.scene:'winter';
 drawFlappyBg(ctx,W,H,sc,ts);

 rn.pipes.forEach(p=>drawFlappyPipes(ctx,p,sc));
 rn.items.forEach(it=>{
  ctx.save();
  ctx.translate(it.x,it.y);
  ctx.scale(0.64,0.64);
  if(M.drawItemArt)M.drawItemArt(ctx,{x:0,y:0,kind:it.kind});
  ctx.restore();
 });

 drawFlappyPlayer(ctx,PLAYER_X,rn.py,rn.vy,ts);

 // Poäng & liv överst
 const curHi=Math.max(getRunHi(rn.mode),rn.score);
 ctx.fillStyle=sc==='space'?'#fff':'#23403b';
 ctx.font='600 17px Fredoka, sans-serif';
 ctx.textAlign='left';ctx.fillText(`Poäng: ${rn.score}`,12,24);
 ctx.font='600 14px Fredoka, sans-serif';
 ctx.textAlign='center';ctx.fillText(`🏆 ${curHi} p`,166,23);
 if(rn.mode==='math'){
  ctx.textAlign='right';ctx.fillText('❤️'.repeat(Math.max(0,rn.lives)),W-12,24);
 }

 if(!rn.started){
  ctx.fillStyle='rgba(255,209,102,0.95)';
  rrect(ctx,58,214,204,36,14);ctx.fill();
  ctx.strokeStyle='#d97706';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#4a3600';ctx.font='600 17px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText('Tryck för att flyga! 🪽',160,237);
 }

 for(let i=rn.sparks.length-1;i>=0;i--){
  const sp=rn.sparks[i];
  sp.y-=30*dt;sp.life-=dt*1.5;
  if(sp.life<=0){rn.sparks.splice(i,1);continue}
  ctx.save();
  ctx.globalAlpha=Math.max(0,sp.life);
  ctx.fillStyle=sp.col;ctx.font='600 16px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText(sp.txt,sp.x,sp.y);
  ctx.restore();
 }

 rn.raf=requestAnimationFrame(runLoop);
}

function finishRun(){
 rn.running=false;rn.over=true;
 cancelAnimationFrame(rn.raf);
 const prevHi=getRunHi(rn.mode);
 const isNew=rn.score>prevHi;
 if(isNew)setRunHi(rn.mode,rn.score);
 const modeName=rn.mode==='math'?'Matte-flygning':'Klassisk flygning';
 const wm=rn.score>=40?safeWeek('run'):'';
 rn.endMsg=(isNew&&rn.score>0?`🏆 Nytt rekord i ${modeName}! `:'Bra fluget! ')+`Du fick ${rn.score} poäng`+(rn.starsWon?` och ${rn.starsWon} ⭐`:'')+'!'+(wm?` ${wm}`:'');
 safeSave();
 if(rn.score>=60){safeBurst();safeFanfare(1)}
 render();
}

window.msFlap=function(e){
 if(e&&e.cancelable)e.preventDefault();
 if(!rn.running)return;
 rn.started=true;
 rn.flapT=0.25;
 rn.vy=rn.speed==='slow'?-295:-335;
 safeBeep(1);
};
window.msRunSpeed=function(sp){
 rn.speed=sp;
 if(rn.over)resetRun();
 render();
};
window.msRunMode=function(m){rn.mode=m;resetRun();render()};
window.msRunStart=function(){resetRun();render()};

CUSTOM_VIEWS['run']={
 render(){
  if(!rn.running&&!rn.over)resetRun();
  const hiFruit=getRunHi('fruit'),hiMath=getRunHi('math');
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🪽 Flappy Capy</h2>
   <div class="row" style="margin:6px 0 6px">
    <button style="${rn.mode==='fruit'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msRunMode('fruit')">🪽 Klassisk<br><span style="font-size:12px;opacity:.9">🏆 ${hiFruit} p</span></button>
    <button style="${rn.mode==='math'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msRunMode('math')">🔢 Matte-flygning<br><span style="font-size:12px;opacity:.9">🏆 ${hiMath} p</span></button>
   </div>
   <div class="row" style="margin:0 0 8px">
    <button style="${rn.speed==='slow'?'background:var(--pink);color:#fff':'background:var(--soft)'};padding:6px;min-height:36px;font-size:14px;font-weight:600" onclick="msRunSpeed('slow')">🐢 Lugn</button>
    <button style="${rn.speed==='fast'?'background:var(--pink);color:#fff':'background:var(--soft)'};padding:6px;min-height:36px;font-size:14px;font-weight:600" onclick="msRunSpeed('fast')">🐇 Snabb</button>
   </div>
   ${rn.mode==='math'&&rn.mathQ?`<div id="rn-q" style="background:var(--sun);color:#4a3600;font-weight:600;font-size:20px;border-radius:14px;padding:5px 12px;max-width:240px;margin:0 auto 8px;box-shadow:0 3px 0 #d4a024">${rn.mathQ.q}</div>`:''}
   <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.12)">
    <canvas id="rn-cv" width="320" height="340" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   ${rn.over?`<div style="margin-top:10px;font-size:18px;font-weight:600">${rn.endMsg}</div><button class="big" style="width:100%;margin-top:8px" onclick="msRunStart()">Flyg igen 🔄</button>`:`
   <button class="big" style="width:100%;margin-top:10px;font-size:20px;min-height:58px;user-select:none" ontouchstart="msFlap(event)" onmousedown="msFlap(event)">🪽 Flaxa uppåt!</button>
   <p class="small" style="margin:6px 0 0">Tryck var som helst på rutan eller på knappen för att flaxa!</p>`}
  </div>`;
 },
 init(){
  const cv=$('#rn-cv');if(!cv)return;
  const onTap=e=>window.msFlap(e);
  const onKey=e=>{
   if(e.key===' '||e.key==='ArrowUp'||e.key==='w'){e.preventDefault();window.msFlap()}
  };
  cv.addEventListener('touchstart',onTap,{passive:false});
  cv.addEventListener('mousedown',onTap);
  window.addEventListener('keydown',onKey);
  if(rn.running){
   rn.lastT=0;
   rn.raf=requestAnimationFrame(runLoop);
  }
  CLEANUPS.push(()=>{
   rn.running=false;
   cancelAnimationFrame(rn.raf);
   window.removeEventListener('keydown',onKey);
  });
 }
};
})();
