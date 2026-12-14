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

 if(sc!=='space'){
  ctx.fillStyle='rgba(255,255,255,0.82)';
  for(let i=0;i<3;i++){
   const cx=360-((rn.dist*0.18+i*135)%410);
   const cy=52+(i%2)*34;
   ctx.beginPath();ctx.arc(cx,cy,14,0,Math.PI*2);ctx.arc(cx+15,cy-4,17,0,Math.PI*2);ctx.arc(cx+30,cy,13,0,Math.PI*2);ctx.fill();
  }
 }

 const hillCol=sc==='space'?'#272363':sc==='beach'?'#06b6d4':sc==='meadow'?'#86efac':'#dbeafe';
 ctx.fillStyle=hillCol;
 for(let i=0;i<4;i++){
  const hx=380-((rn.dist*0.35+i*115)%460);
  ctx.beginPath();ctx.arc(hx,GROUND_Y+14,58,Math.PI,0);ctx.fill();
 }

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
  drawPillarSegment(ctx,p.x,0,p.w,24,false,true,sc);
  drawPillarSegment(ctx,p.x,134,p.w,48,true,true,sc);
  drawPillarSegment(ctx,p.x,292,p.w,GROUND_Y-292,true,false,sc);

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
  ctx.fillStyle='#b86e28';ctx.strokeStyle='#783f12';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.ellipse(-6,-9,6,11,-0.3,0,Math.PI*2);ctx.fill();ctx.stroke();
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
  ctx.fillStyle='#6e411d';ctx.strokeStyle='#4a280e';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.arc(-6,-11,4.8,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#d9a066';ctx.strokeStyle='#5e3616';ctx.lineWidth=1.8;
  rrect(ctx,-16,-12,32,24,11);ctx.fill();ctx.stroke();
  ctx.fillStyle='#7c4a21';
  rrect(ctx,4,-4,13,13,6);ctx.fill();
  ctx.fillStyle='#ff9f1c';ctx.strokeStyle='#c2410c';ctx.lineWidth=1.3;
  ctx.beginPath();ctx.arc(-1,-16,5.2,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(2.5,-20.5,4,1.8,-0.35,0,Math.PI*2);ctx.fill();
 }

 ctx.fillStyle='#1e140c';ctx.beginPath();ctx.arc(5,-4,2.6,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(5.8,-4.9,1,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='rgba(239,111,154,0.55)';ctx.beginPath();ctx.arc(2,3,3.2,0,Math.PI*2);ctx.fill();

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

function drawOrbitStar(ctx,x,y,sc){
 ctx.save();
 ctx.translate(x,y);
 ctx.scale(sc,sc);
 ctx.beginPath();
 for(let i=0;i<10;i++){
  const r=i%2===0?11:4.8;
  const a=-Math.PI/2+i*Math.PI/5;
  const px=Math.cos(a)*r,py=Math.sin(a)*r;
  if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
 }
 ctx.closePath();
 ctx.fillStyle='#ffd166';
 ctx.fill();
 ctx.lineWidth=1.5;
 ctx.strokeStyle='#d97706';
 ctx.stroke();
 ctx.fillStyle='#fffbeb';
 ctx.beginPath();ctx.arc(-2,-2.5,2,0,Math.PI*2);ctx.fill();
 ctx.restore();
}

function drawBandaid(ctx,x,y,ang){
 ctx.save();
 ctx.translate(x,y);
 ctx.rotate(ang);
 ctx.fillStyle='#f8c687';
 ctx.strokeStyle='#9a3412';
 ctx.lineWidth=1.6;
 rrect(ctx,-17,-6.5,34,13,6.5);ctx.fill();ctx.stroke();
 ctx.fillStyle='#fef3c7';
 rrect(ctx,-6,-5.5,12,11,2);ctx.fill();
 ctx.fillStyle='#b45309';
 [[-11,-2.2],[-11,2.2],[11,-2.2],[11,2.2]].forEach(([dx,dy])=>{
  ctx.beginPath();ctx.arc(dx,dy,1.1,0,Math.PI*2);ctx.fill();
 });
 ctx.restore();
}

function drawDizzyAvatar(ctx,cx,cy,ts){
 const av=typeof S!=='undefined'?S.av:'capy';
 const t=(ts||0)*0.0032;

 // Mjuk rund medaljong i mitten
 ctx.save();
 ctx.fillStyle='rgba(255,255,255,0.9)';
 ctx.strokeStyle='rgba(47,143,131,0.4)';
 ctx.lineWidth=4;
 ctx.beginPath();ctx.arc(cx,cy+6,92,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.restore();

 // Räkna ut 4 snurrande stjärnor runt huvudet
 const orbitY=cy-58,rx=56,ry=14;
 const stars=[];
 for(let i=0;i<4;i++){
  const a=t+i*(Math.PI/2);
  stars.push({
   x:cx+Math.cos(a)*rx,
   y:orbitY+Math.sin(a)*ry,
   front:Math.sin(a)>=0,
   sc:0.75+0.35*((Math.sin(a)+1)/2)
  });
 }

 // Stjärnor som passerar bakom huvudet
 stars.filter(s=>!s.front).forEach(s=>drawOrbitStar(ctx,s.x,s.y,s.sc));

 ctx.save();
 ctx.translate(cx,cy+10);
 const wobble=Math.sin((ts||0)*0.005)*0.04;
 ctx.rotate(wobble);

 if(av==='paquito'){
  const fur=ctx.createLinearGradient(0,-42,0,36);
  fur.addColorStop(0,'#fae0b8');fur.addColorStop(1,'#d99348');
  // Axlar & halsband
  ctx.fillStyle='#d99348';ctx.strokeStyle='#783f12';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(0,48,38,22,0,Math.PI,0);ctx.fill();ctx.stroke();
  ctx.fillStyle='#38bdf8';
  rrect(ctx,-24,32,48,9,4);ctx.fill();
  ctx.fillStyle='#ffd166';
  ctx.beginPath();ctx.arc(0,42,5,0,Math.PI*2);ctx.fill();

  // Hängande öron
  [-1,1].forEach(s=>{
   ctx.fillStyle='#b86e28';ctx.strokeStyle='#783f12';ctx.lineWidth=2;
   ctx.beginPath();
   ctx.moveTo(s*18,-26);ctx.quadraticCurveTo(s*52,-44,s*46,12);ctx.quadraticCurveTo(s*30,20,s*22,-6);
   ctx.fill();ctx.stroke();
   ctx.fillStyle='#fbcfe8';
   ctx.beginPath();
   ctx.moveTo(s*22,-20);ctx.quadraticCurveTo(s*42,-32,s*38,6);ctx.closePath();
   ctx.fill();
  });

  // Huvud
  ctx.fillStyle=fur;ctx.strokeStyle='#783f12';ctx.lineWidth=2.2;
  ctx.beginPath();ctx.arc(0,-4,40,0,Math.PI*2);ctx.fill();ctx.stroke();

  // Nos & liten tunga
  ctx.fillStyle='#fff7ed';
  ctx.beginPath();ctx.ellipse(0,11,17,13,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#231810';
  ctx.beginPath();ctx.ellipse(0,5,7,5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fb7185';
  ctx.beginPath();ctx.ellipse(5,19,5,6.5,0.2,0,Math.PI);ctx.fill();
  ctx.strokeStyle='#231810';ctx.lineWidth=2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-10,14);ctx.quadraticCurveTo(0,19,10,14);ctx.stroke();

  // Rosiga kinder
  ctx.fillStyle='rgba(239,111,154,0.45)';
  ctx.beginPath();ctx.ellipse(-24,4,7.5,4.5,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(24,4,7.5,4.5,0,0,Math.PI*2);ctx.fill();

  // Vimsiga ögon
  [-16,16].forEach((ex,idx)=>{
   ctx.fillStyle='#fff';ctx.strokeStyle='#783f12';ctx.lineWidth=1.8;
   ctx.beginPath();ctx.arc(ex,-10,8.5,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#1e140c';
   ctx.beginPath();ctx.arc(ex+(idx===0?2.5:-2.5),-10+(idx===0?-2.2:2.2),4.2,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';
   ctx.beginPath();ctx.arc(ex+(idx===0?1:-4),-12,1.6,0,Math.PI*2);ctx.fill();
  });

  // Plåster i pannan
  drawBandaid(ctx,0,-31,-0.16);
 }else if(av==='horse'){
  const fur=ctx.createLinearGradient(0,-42,0,36);
  fur.addColorStop(0,'#b86b3a');fur.addColorStop(1,'#7c3f1b');
  ctx.fillStyle='#7c3f1b';ctx.strokeStyle='#4a2511';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(0,48,38,22,0,Math.PI,0);ctx.fill();ctx.stroke();

  [-1,1].forEach(s=>{
   ctx.fillStyle='#7c3f1b';ctx.strokeStyle='#4a2511';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(s*14,-32);ctx.quadraticCurveTo(s*26,-58,s*33,-28);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle='#fbcfe8';
   ctx.beginPath();ctx.moveTo(s*18,-32);ctx.quadraticCurveTo(s*24,-48,s*28,-30);ctx.closePath();ctx.fill();
  });

  ctx.fillStyle=fur;ctx.strokeStyle='#4a2511';ctx.lineWidth=2.2;
  ctx.beginPath();ctx.ellipse(0,-4,36,40,0,0,Math.PI*2);ctx.fill();ctx.stroke();

  // Luggen + stjärnklämma
  ctx.fillStyle='#4a2511';
  ctx.beginPath();ctx.moveTo(-18,-38);ctx.quadraticCurveTo(0,-52,22,-36);ctx.quadraticCurveTo(10,-24,0,-32);ctx.quadraticCurveTo(-10,-22,-18,-38);ctx.fill();
  ctx.fillStyle='#ffd166';
  ctx.beginPath();ctx.arc(14,-36,5.5,0,Math.PI*2);ctx.fill();

  // Mule
  ctx.fillStyle='#eab686';
  ctx.beginPath();ctx.ellipse(0,14,21,15,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4a2511';
  ctx.beginPath();ctx.arc(-7,12,2.8,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(7,12,2.8,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#4a2511';ctx.lineWidth=2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-9,21);ctx.quadraticCurveTo(0,16,9,21);ctx.stroke();

  ctx.fillStyle='rgba(239,111,154,0.45)';
  ctx.beginPath();ctx.ellipse(-22,2,7,4.2,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(22,2,7,4.2,0,0,Math.PI*2);ctx.fill();

  [-15,15].forEach((ex,idx)=>{
   ctx.fillStyle='#fff';ctx.strokeStyle='#4a2511';ctx.lineWidth=1.8;
   ctx.beginPath();ctx.arc(ex,-10,8,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#1e140c';
   ctx.beginPath();ctx.arc(ex+(idx===0?2.4:-2.4),-10+(idx===0?-2:2),4,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';
   ctx.beginPath();ctx.arc(ex+(idx===0?1:-3.8),-12,1.5,0,Math.PI*2);ctx.fill();
  });

  drawBandaid(ctx,-12,-27,-0.25);
 }else{
  const fur=ctx.createLinearGradient(0,-42,0,36);
  fur.addColorStop(0,'#dfa96e');fur.addColorStop(1,'#ad733b');
  const snout=ctx.createLinearGradient(0,-6,0,24);
  snout.addColorStop(0,'#824f24');snout.addColorStop(1,'#5c3414');

  ctx.fillStyle='#b67d44';ctx.strokeStyle='#5e3616';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(0,48,40,22,0,Math.PI,0);ctx.fill();ctx.stroke();

  [-30,30].forEach(ex=>{
   ctx.fillStyle='#6e411d';ctx.strokeStyle='#4a280e';ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(ex,-32,10,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#9c6334';
   ctx.beginPath();ctx.arc(ex,-32,5.2,0,Math.PI*2);ctx.fill();
  });

  ctx.fillStyle=fur;ctx.strokeStyle='#5e3616';ctx.lineWidth=2.2;
  rrect(ctx,-42,-38,84,68,32);ctx.fill();ctx.stroke();

  // Sned mandarin på huvudet
  ctx.save();
  ctx.translate(18,-43);
  ctx.rotate(0.28);
  ctx.fillStyle='#ff9f1c';ctx.strokeStyle='#c2410c';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.arc(0,0,11.5,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(6,-11,8,3.6,-0.35,0,Math.PI*2);ctx.fill();
  ctx.restore();

  ctx.fillStyle='rgba(239,111,154,0.45)';
  ctx.beginPath();ctx.ellipse(-28,2,8,4.8,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(28,2,8,4.8,0,0,Math.PI*2);ctx.fill();

  // Nos
  ctx.fillStyle=snout;
  rrect(ctx,-21,-4,42,27,13);ctx.fill();
  ctx.fillStyle='#2b1608';
  ctx.beginPath();ctx.ellipse(-8,5,2.6,3.8,-0.2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(8,5,2.6,3.8,0.2,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#2b1608';ctx.lineWidth=2.2;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-9,16);ctx.quadraticCurveTo(-4,12,0,16);ctx.quadraticCurveTo(4,20,9,16);ctx.stroke();

  // Vimsiga ögon + bekymrade ögonbryn
  ctx.strokeStyle='#5e3616';ctx.lineWidth=2.2;
  ctx.beginPath();ctx.moveTo(-26,-22);ctx.lineTo(-13,-19);ctx.stroke();
  ctx.beginPath();ctx.moveTo(26,-22);ctx.lineTo(13,-19);ctx.stroke();
  [-19,19].forEach((ex,idx)=>{
   ctx.fillStyle='#fff';ctx.strokeStyle='#5e3616';ctx.lineWidth=1.8;
   ctx.beginPath();ctx.arc(ex,-11,8,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#1e140c';
   ctx.beginPath();ctx.arc(ex+(idx===0?2.5:-2.5),-11+(idx===0?-2:2),4,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';
   ctx.beginPath();ctx.arc(ex+(idx===0?1:-3.8),-13,1.5,0,Math.PI*2);ctx.fill();
  });

  // Plåster i pannan
  drawBandaid(ctx,-13,-28,-0.24);
 }

 ctx.restore();

 // Stjärnor som passerar framför huvudet
 stars.filter(s=>s.front).forEach(s=>drawOrbitStar(ctx,s.x,s.y,s.sc));
}

function drawGameOverScene(ts){
 const cv=$('#rn-cv');if(!cv)return;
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

 // Mjuk slöja över bakgrunden så avataren med plåster hamnar i fokus
 ctx.fillStyle='rgba(20,48,44,0.28)';
 ctx.fillRect(0,0,W,H);

 const curHi=Math.max(getRunHi(rn.mode),rn.score);
 ctx.fillStyle='#ffffff';
 ctx.font='600 17px Fredoka, sans-serif';
 ctx.textAlign='left';ctx.fillText(`Poäng: ${rn.score}`,12,24);
 ctx.font='600 14px Fredoka, sans-serif';
 ctx.textAlign='right';ctx.fillText(`🏆 ${curHi} p`,W-12,23);

 drawDizzyAvatar(ctx,160,178,ts);
}

function overLoop(ts){
 if(!rn.over)return;
 const cv=$('#rn-cv');
 if(!cv)return;
 drawGameOverScene(ts);
 rn.raf=requestAnimationFrame(overLoop);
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

  if(rn.py<15){rn.py=15;rn.vy=0}

  if(rn.py>=GROUND_Y-12){
   rn.py=GROUND_Y-12;
   safeBeep(0);
   finishRun();
   return;
  }

  rn.spawnT-=dt;
  if(rn.spawnT<=0){
   spawnFlappyPipe();
   rn.spawnT=rn.speed==='slow'?2.15:1.68;
  }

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
 rn.endMsg=(isNew&&rn.score>0?`🏆 Nytt rekord i ${modeName}! `:'Aj aj, vilken krasch! ')+`Du fick ${rn.score} poäng`+(rn.starsWon?` och ${rn.starsWon} ⭐`:'')+'!'+(wm?` ${wm}`:'');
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
  cancelAnimationFrame(rn.raf);
  if(rn.running){
   rn.lastT=0;
   rn.raf=requestAnimationFrame(runLoop);
  }else if(rn.over){
   drawGameOverScene(0);
   rn.raf=requestAnimationFrame(overLoop);
  }
  CLEANUPS.push(()=>{
   rn.running=false;
   rn.over=false;
   cancelAnimationFrame(rn.raf);
   window.removeEventListener('keydown',onKey);
  });
 }
};
})();
