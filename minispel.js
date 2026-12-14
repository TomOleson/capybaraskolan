(function(){
const safeSave=()=>{if(typeof save==='function')save()};
const safeBurst=()=>{if(typeof burst==='function')burst()};
const safeFanfare=b=>{if(typeof fanfare==='function')fanfare(b)};
const safeBeep=ok=>{if(typeof beep==='function')beep(ok)};
const safeWeek=k=>typeof weekInc==='function'?weekInc(k):'';

function rrect(ctx,x,y,w,h,r){
 const rr=Math.min(r,w/2,h/2);
 ctx.beginPath();
 ctx.moveTo(x+rr,y);
 ctx.lineTo(x+w-rr,y);
 ctx.quadraticCurveTo(x+w,y,x+w,y+rr);
 ctx.lineTo(x+w,y+h-rr);
 ctx.quadraticCurveTo(x+w,y+h,x+w-rr,y+h);
 ctx.lineTo(x+rr,y+h);
 ctx.quadraticCurveTo(x,y+h,x,y+h-rr);
 ctx.lineTo(x,y+rr);
 ctx.quadraticCurveTo(x,y,x+rr,y);
 ctx.closePath();
}

function drawItemArt(ctx,it){
 ctx.save();
 ctx.translate(it.x,it.y);
 if(it.kind==='num'){
  const g=ctx.createRadialGradient(-5,-6,3,0,0,23);
  g.addColorStop(0,'#ffd166');g.addColorStop(1,'#f97316');
  ctx.beginPath();ctx.arc(0,0,22,0,Math.PI*2);
  ctx.fillStyle=g;ctx.fill();
  ctx.lineWidth=2.5;ctx.strokeStyle='#c2410c';ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(5,-22,7,3.5,-0.35,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';ctx.font='600 19px Fredoka, sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(String(it.val),0,1);
 }else if(it.kind==='mandarin'){
  const g=ctx.createRadialGradient(-5,-6,3,0,0,18);
  g.addColorStop(0,'#ffd166');g.addColorStop(0.55,'#ff9f1c');g.addColorStop(1,'#ea580c');
  ctx.beginPath();ctx.ellipse(0,1,17,15.5,0,0,Math.PI*2);
  ctx.fillStyle=g;ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle='#9a3412';ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,0.45)';
  ctx.beginPath();ctx.ellipse(-6,-5,5,3,-0.4,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#5e3616';ctx.lineWidth=2.4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(0,-19);ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(7,-18,8,3.6,-0.35,0,Math.PI*2);ctx.fill();
 }else if(it.kind==='berry'){
  const g=ctx.createLinearGradient(0,-14,0,17);
  g.addColorStop(0,'#ff4d6d');g.addColorStop(1,'#c9184a');
  ctx.beginPath();
  ctx.moveTo(0,17);
  ctx.bezierCurveTo(-17,6,-17,-12,0,-10);
  ctx.bezierCurveTo(17,-12,17,6,0,17);
  ctx.fillStyle=g;ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle='#800f2f';ctx.stroke();
  ctx.fillStyle='#fde047';
  [[-5,-2],[5,-2],[0,4],[-4,9],[4,9]].forEach(([sx,sy])=>{
   ctx.beginPath();ctx.ellipse(sx,sy,1.4,2,0,0,Math.PI*2);ctx.fill();
  });
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();
  ctx.moveTo(-11,-10);ctx.lineTo(-4,-15);ctx.lineTo(0,-10);ctx.lineTo(4,-15);ctx.lineTo(11,-10);
  ctx.lineTo(4,-7);ctx.lineTo(0,-11);ctx.lineTo(-4,-7);ctx.closePath();ctx.fill();
 }else if(it.kind==='star'){
  ctx.fillStyle='rgba(255,209,102,0.32)';
  ctx.beginPath();ctx.arc(0,0,22,0,Math.PI*2);ctx.fill();
  ctx.beginPath();
  for(let i=0;i<10;i++){
   const rad=i%2===0?18:8;
   const ang=-Math.PI/2+i*Math.PI/5;
   const px=Math.cos(ang)*rad,py=Math.sin(ang)*rad;
   if(i===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.closePath();
  ctx.fillStyle='#ffd166';ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle='#d97706';ctx.stroke();
  ctx.fillStyle='#fffbeb';
  ctx.beginPath();ctx.arc(-3,-4,3,0,Math.PI*2);ctx.fill();
 }else if(it.kind==='crab'){
  ctx.strokeStyle='#dc2626';ctx.lineWidth=2.5;ctx.lineCap='round';
  [-1,1].forEach(s=>{
   ctx.beginPath();ctx.moveTo(s*11,4);ctx.lineTo(s*19,9);ctx.stroke();
   ctx.beginPath();ctx.moveTo(s*10,8);ctx.lineTo(s*17,14);ctx.stroke();
   ctx.beginPath();ctx.moveTo(s*11,-4);ctx.lineTo(s*17,-12);ctx.stroke();
   ctx.fillStyle='#ef4444';
   ctx.beginPath();ctx.arc(s*18,-14,5.5,0.3,Math.PI*1.7);ctx.fill();
  });
  ctx.fillStyle='#ef4444';ctx.strokeStyle='#991b1b';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.ellipse(0,2,14,10,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  [-5,5].forEach(ex=>{
   ctx.strokeStyle='#991b1b';ctx.lineWidth=2;
   ctx.beginPath();ctx.moveTo(ex,-7);ctx.lineTo(ex,-13);ctx.stroke();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,-14,3.5,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#1e1b4b';ctx.beginPath();ctx.arc(ex,-14,1.8,0,Math.PI*2);ctx.fill();
  });
 }
 ctx.restore();
}

window.MS={safeSave,safeBurst,safeFanfare,safeBeep,safeWeek,rrect,drawItemArt};

GAMES.push(
 {k:'maze',t:'🐹 Hamsterlabyrint',fn:"go('maze')"},
 {k:'catch',t:'🍊 Mandarinfångaren',fn:"go('catch')"}
);

/* =========================================================
1. HAMSTERLABYRINTEN
   ========================================================= */
const MZ_DIFFS=[
 {id:'easy',t:'🌱 Lätt',size:9},
 {id:'med',t:'🌿 Medel',size:13},
 {id:'hard',t:'🌳 Svår',size:17},
 {id:'pro',t:'🔥 Expert',size:21}
];
let mz={
 diff:'med',cols:13,rows:13,grid:[],path:[],queue:[],seeds:[],seedsTot:0,
 goal:{x:11,y:11},fromX:1,fromY:1,vx:1,vy:1,faceX:1,faceY:0,
 moving:false,accT:0,stepSec:0.16,
 won:false,msg:'',drag:false,raf:0,lastT:0
};

function buildMaze(){
 const cfg=MZ_DIFFS.find(d=>d.id===mz.diff)||MZ_DIFFS[1];
 const size=cfg.size;
 mz.cols=size;mz.rows=size;mz.won=false;mz.msg='';mz.drag=false;
 mz.queue=[];mz.moving=false;mz.accT=0;
 const g=Array.from({length:size},()=>Array(size).fill(1));
 function carve(x,y){
  g[y][x]=0;
  const dirs=shuf([[0,-2],[2,0],[0,2],[-2,0]]);
  for(const [dx,dy] of dirs){
   const nx=x+dx,ny=y+dy;
   if(nx>0&&ny>0&&nx<size-1&&ny<size-1&&g[ny][nx]===1){
    g[y+dy/2][x+dx/2]=0;
    carve(nx,ny);
   }
  }
 }
 carve(1,1);

 const dist=Array.from({length:size},()=>Array(size).fill(-1));
 const q=[{x:1,y:1}];
 dist[1][1]=0;
 let far={x:size-2,y:size-2,d:0};
 const deadEnds=[];
 while(q.length){
  const cur=q.shift();
  const d=dist[cur.y][cur.x];
  if(d>far.d)far={x:cur.x,y:cur.y,d};
  let openNbs=0;
  for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){
   const nx=cur.x+dx,ny=cur.y+dy;
   if(nx>0&&ny>0&&nx<size-1&&ny<size-1&&g[ny][nx]===0){
    openNbs++;
    if(dist[ny][nx]===-1){
     dist[ny][nx]=d+1;
     q.push({x:nx,y:ny});
    }
   }
  }
  if(openNbs===1&&!(cur.x===1&&cur.y===1))deadEnds.push({x:cur.x,y:cur.y,d});
 }

 mz.grid=g;
 mz.path=[{x:1,y:1}];
 mz.fromX=1;mz.fromY=1;mz.vx=1;mz.vy=1;mz.faceX=1;mz.faceY=0;
 mz.goal={x:far.x,y:far.y};

 const picks=shuf(deadEnds.filter(c=>!(c.x===far.x&&c.y===far.y))).slice(0,3);
 mz.seeds=picks.map(c=>({x:c.x,y:c.y,got:false}));
 mz.seedsTot=mz.seeds.length;
}

function drawMiniHamster(ctx,cx,cy,r,variant,lookX,lookY){
 ctx.save();
 ctx.translate(cx,cy);
 const lx=(lookX||0)*0.08*r,ly=(lookY||0)*0.08*r;
 const furTop=variant===1?'#f7b267':'#fffdf7';
 const furBot=variant===1?'#e08538':'#f3e5d0';
 const earOut=variant===1?'#d97724':'#c98a55';
 const stroke=variant===1?'#7c3f14':'#7c4d2b';

 if(variant===1){
  ctx.fillStyle='rgba(255,209,102,0.45)';
  ctx.beginPath();ctx.arc(0,0,r*1.18,0,Math.PI*2);ctx.fill();
 }

 ctx.fillStyle='rgba(80,50,20,0.18)';
 ctx.beginPath();ctx.ellipse(0,0.74*r,0.72*r,0.22*r,0,0,Math.PI*2);ctx.fill();

 [-0.56,0.56].forEach(ox=>{
  ctx.beginPath();ctx.arc(ox*r,-0.62*r,0.34*r,0,Math.PI*2);
  ctx.fillStyle=earOut;ctx.fill();ctx.lineWidth=1.4;ctx.strokeStyle=stroke;ctx.stroke();
  ctx.beginPath();ctx.arc(ox*r,-0.62*r,0.18*r,0,Math.PI*2);
  ctx.fillStyle='#f9a8d4';ctx.fill();
 });

 const grad=ctx.createLinearGradient(0,-0.75*r,0,0.75*r);
 grad.addColorStop(0,furTop);grad.addColorStop(1,furBot);
 ctx.beginPath();
 ctx.moveTo(-0.74*r,-0.1*r);
 ctx.bezierCurveTo(-0.78*r,-0.68*r,0.78*r,-0.68*r,0.74*r,-0.1*r);
 ctx.bezierCurveTo(0.92*r,0.22*r,0.76*r,0.72*r,0,0.72*r);
 ctx.bezierCurveTo(-0.76*r,0.72*r,-0.92*r,0.22*r,-0.74*r,-0.1*r);
 ctx.fillStyle=grad;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=stroke;ctx.stroke();

 if(variant===2){
  ctx.beginPath();ctx.arc(0.34*r,-0.22*r,0.34*r,0,Math.PI*2);
  ctx.fillStyle='#c98a55';ctx.fill();
  ctx.beginPath();ctx.arc(-0.42*r,0.28*r,0.24*r,0,Math.PI*2);
  ctx.fillStyle='#d9a06c';ctx.fill();
 }

 ctx.fillStyle='rgba(255,255,255,0.65)';
 ctx.beginPath();ctx.ellipse(0,0.36*r,0.42*r,0.28*r,0,0,Math.PI*2);ctx.fill();

 ctx.fillStyle='rgba(239,111,154,0.65)';
 ctx.beginPath();ctx.ellipse(-0.52*r+lx,0.12*r+ly,0.21*r,0.13*r,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.ellipse(0.52*r+lx,0.12*r+ly,0.21*r,0.13*r,0,0,Math.PI*2);ctx.fill();

 [-0.3,0.3].forEach(ex=>{
  ctx.fillStyle='#1e1610';
  ctx.beginPath();ctx.arc(ex*r+lx,-0.12*r+ly,0.15*r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath();ctx.arc((ex-0.04)*r+lx,-0.17*r+ly,0.06*r,0,Math.PI*2);ctx.fill();
 });

 ctx.fillStyle='#ec4899';
 ctx.beginPath();ctx.ellipse(lx,0.06*r+ly,0.12*r,0.08*r,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-0.18*r+lx,0.2*r+ly);ctx.quadraticCurveTo(-0.08*r+lx,0.31*r+ly,lx,0.2*r+ly);
 ctx.quadraticCurveTo(0.08*r+lx,0.31*r+ly,0.18*r+lx,0.2*r+ly);
 ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.lineCap='round';ctx.stroke();

 ctx.fillStyle='#fbcfe8';ctx.strokeStyle=stroke;ctx.lineWidth=1.1;
 [-0.34,0.34].forEach(px=>{
  ctx.beginPath();ctx.ellipse(px*r,0.66*r,0.16*r,0.1*r,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 });
 ctx.restore();
}

function drawSunflowerSeed(ctx,cx,cy,r,ts){
 ctx.save();
 ctx.translate(cx,cy);
 const pulse=1+0.08*Math.sin((ts||0)*0.008);
 ctx.scale(pulse,pulse);
 ctx.fillStyle='#facc15';
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  ctx.beginPath();
  ctx.ellipse(Math.cos(a)*r*0.55,Math.sin(a)*r*0.55,r*0.36,r*0.18,a,0,Math.PI*2);
  ctx.fill();
 }
 ctx.fillStyle='#78350f';
 ctx.beginPath();ctx.arc(0,0,r*0.36,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#fef08a';
 ctx.beginPath();ctx.arc(-r*0.1,-r*0.1,r*0.12,0,Math.PI*2);ctx.fill();
 ctx.restore();
}

function drawMazeCanvas(ts){
 const cv=$('#mz-cv');if(!cv)return;
 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 const cw=W/mz.cols,ch=H/mz.rows;
 const sc=typeof S!=='undefined'?S.scene:'winter';
 ctx.clearRect(0,0,W,H);
 ctx.fillStyle=sc==='space'?'#eef2ff':sc==='beach'?'#fef9c3':sc==='winter'?'#f0f9ff':'#fefae0';
 ctx.fillRect(0,0,W,H);

 const wallBase=sc==='space'?'#4338ca':sc==='beach'?'#0d9488':sc==='winter'?'#0284c7':'#40916c';
 const wallTop=sc==='space'?'#6366f1':sc==='beach'?'#14b8a6':sc==='winter'?'#38bdf8':'#52b788';
 const wallHi=sc==='space'?'#818cf8':sc==='beach'?'#5eead4':sc==='winter'?'#bae6fd':'#74c69d';
 const rad=Math.max(3,Math.min(6,cw*0.24));

 for(let y=0;y<mz.rows;y++){
  for(let x=0;x<mz.cols;x++){
   if(mz.grid[y][x]===1){
    ctx.fillStyle=wallBase;
    ctx.fillRect(x*cw,y*ch,cw+0.6,ch+0.6);
    ctx.fillStyle=wallTop;
    rrect(ctx,x*cw+1,y*ch+1,cw-2,ch-3.5,rad);ctx.fill();
    if(cw>=18){
     ctx.fillStyle=wallHi;
     ctx.beginPath();ctx.arc(x*cw+cw*0.32,y*ch+ch*0.32,cw*0.13,0,Math.PI*2);ctx.fill();
    }
    if((x*7+y*13)%6===0&&cw>=17){
     ctx.fillStyle=sc==='space'?'#fde047':'#ff85ad';
     ctx.beginPath();ctx.arc(x*cw+cw*0.68,y*ch+ch*0.55,cw*0.1,0,Math.PI*2);ctx.fill();
    }
   }else{
    ctx.fillStyle='rgba(148,163,184,0.18)';
    ctx.beginPath();ctx.arc((x+0.5)*cw,(y+0.5)*ch,Math.max(1.3,cw*0.07),0,Math.PI*2);ctx.fill();
   }
  }
 }

 mz.seeds.forEach(s=>{
  if(!s.got)drawSunflowerSeed(ctx,(s.x+0.5)*cw,(s.y+0.5)*ch,cw*0.44,ts);
 });

 // Spåret bakom hamstern: rita alla besökta rutor fram till näst sista, och dra spetsen mjukt till mz.vx, mz.vy
 if(mz.path.length>0){
  ctx.save();
  ctx.beginPath();
  const limit=mz.moving&&mz.path.length>1?mz.path.length-1:mz.path.length;
  for(let idx=0;idx<limit;idx++){
   const p=mz.path[idx];
   const px=(p.x+0.5)*cw,py=(p.y+0.5)*ch;
   if(idx===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  }
  ctx.lineTo((mz.vx+0.5)*cw,(mz.vy+0.5)*ch);
  ctx.strokeStyle='#ff85ad';
  ctx.lineWidth=Math.max(5,cw*0.36);
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.stroke();
  ctx.strokeStyle='#fff0f6';
  ctx.lineWidth=Math.max(2,cw*0.13);
  ctx.stroke();
  ctx.restore();
 }

 const gx=(mz.goal.x+0.5)*cw,gy=(mz.goal.y+0.5)*ch;
 drawMiniHamster(ctx,gx,gy,cw*0.48,2,0,0);
 const hb=Math.sin((ts||0)*0.008)*2;
 ctx.save();
 ctx.translate(gx,gy-cw*0.48+hb);
 ctx.fillStyle='#ef4444';
 const hs=Math.max(0.55,cw/26);
 ctx.scale(hs,hs);
 ctx.beginPath();
 ctx.moveTo(0,3);ctx.bezierCurveTo(-7,-3,-12,3,0,10);ctx.bezierCurveTo(12,3,7,-3,0,3);
 ctx.fill();
 ctx.restore();

 drawMiniHamster(ctx,(mz.vx+0.5)*cw,(mz.vy+0.5)*ch,cw*0.5,1,mz.faceX,mz.faceY);
}

function advanceOneCell(nx,ny){
 const cur=mz.path[mz.path.length-1];
 if(!cur)return;
 mz.fromX=cur.x;mz.fromY=cur.y;
 mz.faceX=nx-cur.x;mz.faceY=ny-cur.y;
 if(mz.path.length>=2){
  const prev=mz.path[mz.path.length-2];
  if(prev.x===nx&&prev.y===ny){
   mz.path.pop();
   return;
  }
 }
 mz.path.push({x:nx,y:ny});

 const seed=mz.seeds.find(s=>!s.got&&s.x===nx&&s.y===ny);
 if(seed){
  seed.got=true;
  safeBeep(1);
  const el=$('#mz-seeds');
  if(el)el.textContent=`🌻 Guldfrön: ${mz.seeds.filter(s=>s.got).length}/${mz.seedsTot}`;
 }

 if(nx===mz.goal.x&&ny===mz.goal.y){
  mz.won=true;mz.drag=false;mz.queue=[];
  const gotAll=mz.seeds.every(s=>s.got);
  const reward=gotAll?2:1;
  S.mazeLvl=(S.mazeLvl||1)+1;
  S.stars=(S.stars||0)+reward;
  const wm=safeWeek('maze');
  mz.msg=(gotAll?'🌻 Alla guldfrön + kompis! +2 ⭐':'🎉 Hamstrarna hittade varandra! +1 ⭐')+(wm?` ${wm}`:'');
  safeSave();safeBurst();safeFanfare(1);
  render();
 }
}

function startNextMazeStep(){
 if(!mz.queue.length||mz.won){mz.moving=false;mz.accT=0;return}
 const nxt=mz.queue.shift();
 advanceOneCell(nxt.x,nxt.y);
 mz.moving=true;
}

function steerMazeToPoint(fx,fy){
 if(mz.won)return;
 const cur=mz.path[mz.path.length-1];
 if(!cur)return;

 // Fingret måste vara inom 5.5 rutor från hamstern så man leder den genom banan i stället för att klicka på målet tvärs över planen
 if(Math.hypot(fx-(cur.x+0.5),fy-(cur.y+0.5))>5.5)return;

 let gx=Math.max(0,Math.min(mz.cols-1,Math.floor(fx)));
 let gy=Math.max(0,Math.min(mz.rows-1,Math.floor(fy)));

 if(mz.grid[gy][gx]===1){
  let best=null,bestD=99;
  for(let dy=-1;dy<=1;dy++){
   for(let dx=-1;dx<=1;dx++){
    const nx=gx+dx,ny=gy+dy;
    if(nx>=0&&ny>=0&&nx<mz.cols&&ny<mz.rows&&mz.grid[ny][nx]===0){
     const d=Math.hypot((nx+0.5)-fx,(ny+0.5)-fy);
     if(d<bestD){bestD=d;best={x:nx,y:ny}}
    }
   }
  }
  if(!best)return;
  gx=best.x;gy=best.y;
 }

 if(cur.x===gx&&cur.y===gy){mz.queue=[];return}

 // Hitta kortaste gångvägen (max 5 rutor) runt hörn till fingrets position
 const vis=new Set([cur.x+','+cur.y]);
 const q=[{x:cur.x,y:cur.y,steps:[]}];
 while(q.length){
  const node=q.shift();
  if(node.x===gx&&node.y===gy){
   mz.queue=node.steps;
   if(!mz.moving){
    mz.accT=0;
    startNextMazeStep();
   }
   return;
  }
  if(node.steps.length>=5)continue;
  for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){
   const nx=node.x+dx,ny=node.y+dy,key=nx+','+ny;
   if(nx>=0&&ny>=0&&nx<mz.cols&&ny<mz.rows&&mz.grid[ny][nx]===0&&!vis.has(key)){
    vis.add(key);
    q.push({x:nx,y:ny,steps:[...node.steps,{x:nx,y:ny}]});
   }
  }
 }
}

function mazeLoop(ts){
 const cv=$('#mz-cv');
 if(!cv)return;
 const dt=mz.lastT?Math.min(0.06,(ts-mz.lastT)/1000):0.016;
 mz.lastT=ts;

 mz.stepSec=mz.queue.length>=3?0.13:0.165;
 if(mz.moving){
  mz.accT+=dt;
  while(mz.moving&&mz.accT>=mz.stepSec){
   mz.accT-=mz.stepSec;
   if(mz.queue.length&&!mz.won)startNextMazeStep();
   else{mz.moving=false;mz.accT=0}
  }
 }

 const cur=mz.path[mz.path.length-1]||{x:1,y:1};
 if(mz.moving){
  const t=Math.max(0,Math.min(1,mz.accT/mz.stepSec));
  mz.vx=mz.fromX+(cur.x-mz.fromX)*t;
  mz.vy=mz.fromY+(cur.y-mz.fromY)*t;
 }else{
  mz.vx=cur.x;
  mz.vy=cur.y;
 }

 drawMazeCanvas(ts);
 mz.raf=requestAnimationFrame(mazeLoop);
}

window.msMazeDiff=function(d){mz.diff=d;buildMaze();render()};
window.msMazeNext=function(){buildMaze();render()};

CUSTOM_VIEWS['maze']={
 render(){
  if(!mz.grid.length)buildMaze();
  const lvl=S.mazeLvl||1;
  const gotCnt=mz.seeds.filter(s=>s.got).length;
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🐹 Hamsterlabyrinten • Bana ${lvl}</h2>
   <div style="display:flex;gap:5px;margin:6px 0 8px">
    ${MZ_DIFFS.map(d=>`<button style="flex:1;padding:6px 2px;min-height:36px;font-size:13px;font-weight:600;${mz.diff===d.id?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="msMazeDiff('${d.id}')">${d.t}</button>`).join('')}
   </div>
   <div style="display:flex;justify-content:space-between;align-items:center;max-width:324px;margin:0 auto 6px;font-size:14px;font-weight:600">
    <span id="mz-seeds">🌻 Guldfrön: ${gotCnt}/${mz.seedsTot}</span>
    <span class="small">Alla frön = +2 ⭐</span>
   </div>
   <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.12)">
    <canvas id="mz-cv" width="324" height="324" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   ${mz.won?`<div style="margin-top:10px;font-size:19px;font-weight:600;color:var(--ok)">${mz.msg}</div><button class="big" style="width:100%;margin-top:8px" onclick="msMazeNext()">Nästa bana →</button>`:`<div style="margin-top:8px;display:flex;gap:8px"><button style="flex:1;background:var(--soft);font-size:15px;min-height:40px" onclick="msMazeNext()">🔄 Ny bana</button></div><p class="small" style="margin:6px 0 0">Håll fingret nära hamstern och led den genom gångarna!</p>`}
  </div>`;
 },
 init(){
  const cv=$('#mz-cv');if(!cv)return;
  const ptFromEvt=e=>{
   const pt=e.touches&&e.touches[0]?e.touches[0]:e;
   const r=cv.getBoundingClientRect();
   return{
    fx:(pt.clientX-r.left)/r.width*mz.cols,
    fy:(pt.clientY-r.top)/r.height*mz.rows
   };
  };
  const onDown=e=>{if(e.cancelable)e.preventDefault();mz.drag=true;const p=ptFromEvt(e);steerMazeToPoint(p.fx,p.fy)};
  const onMove=e=>{if(!mz.drag)return;if(e.cancelable)e.preventDefault();const p=ptFromEvt(e);steerMazeToPoint(p.fx,p.fy)};
  const onUp=()=>{mz.drag=false};
  cv.addEventListener('touchstart',onDown,{passive:false});
  cv.addEventListener('touchmove',onMove,{passive:false});
  cv.addEventListener('touchend',onUp);
  cv.addEventListener('mousedown',onDown);
  cv.addEventListener('mousemove',onMove);
  window.addEventListener('mouseup',onUp);
  cancelAnimationFrame(mz.raf);
  mz.lastT=0;
  mz.raf=requestAnimationFrame(mazeLoop);
  CLEANUPS.push(()=>{cancelAnimationFrame(mz.raf);window.removeEventListener('mouseup',onUp)});
 }
};

/* =========================================================
2. MANDARINFÅNGAREN
   ========================================================= */
let ct={running:false,over:false,mode:'fruit',score:0,lives:3,starsWon:0,px:160,tx:160,items:[],sparks:[],raf:0,lastT:0,spawnT:0,mathQ:null,endMsg:''};

function getCatchHi(mode){
 if(typeof S==='undefined')return 0;
 if(S.catchHiFruit===undefined&&S.catchHi>0)S.catchHiFruit=S.catchHi;
 return mode==='math'?(S.catchHiMath||0):(S.catchHiFruit||0);
}
function setCatchHi(mode,val){
 if(typeof S==='undefined')return;
 if(S.catchHiFruit===undefined&&S.catchHi>0)S.catchHiFruit=S.catchHi;
 if(mode==='math')S.catchHiMath=val;
 else S.catchHiFruit=val;
 S.catchHi=Math.max(S.catchHiFruit||0,S.catchHiMath||0);
}

function newCatchMath(){
 const a=1+rnd(9),b=1+rnd(9),ans=a+b;
 const d1=ans+(rnd(2)?1:-1)*(1+rnd(3));
 let d2=ans+(rnd(2)?2:-2)*(1+rnd(2));
 if(d2===d1||d2===ans||d2<0)d2=ans+4;
 ct.mathQ={q:`${a} + ${b} = ?`,a:ans,opts:shuf([ans,Math.max(0,d1),d2])};
}

function resetCatch(){
 cancelAnimationFrame(ct.raf);
 ct.running=true;ct.over=false;ct.score=0;ct.lives=3;ct.starsWon=0;
 ct.px=160;ct.tx=160;ct.items=[];ct.sparks=[];ct.lastT=0;ct.spawnT=0;ct.endMsg='';
 if(ct.mode==='math')newCatchMath();
}

function spawnCatchItem(){
 if(ct.mode==='math'&&ct.mathQ){
  const xs=shuf([58,160,262]);
  ct.mathQ.opts.forEach((val,idx)=>{
   ct.items.push({x:xs[idx],y:-24-idx*38,vy:105+Math.min(70,ct.score*0.6),kind:'num',val,ok:val===ct.mathQ.a,r:23});
  });
  return;
 }
 const roll=Math.random();
 let kind='mandarin',pts=10;
 if(roll<0.16){kind='crab';pts=0}
 else if(roll<0.25){kind='star';pts=25}
 else if(roll<0.48){kind='berry';pts=15}
 ct.items.push({x:30+rnd(260),y:-24,vy:125+Math.min(115,ct.score*0.45)+rnd(35),kind,pts,r:20});
}

function addCatchSpark(x,y,txt,col){
 ct.sparks.push({x,y,txt,col,life:1});
}

function drawPineTree(ctx,x,y,s,snow){
 ctx.save();
 ctx.translate(x,y);
 ctx.scale(s,s);
 ctx.fillStyle='#5e3616';
 ctx.fillRect(-4,-12,8,14);
 const cols=snow?['#1b4332','#2d6a4f','#40916c']:['#15803d','#16a34a','#22c55e'];
 [[-24,-10,24,-10,0,-34],[-20,-24,20,-24,0,-48],[-15,-38,15,-38,0,-60]].forEach(([x1,y1,x2,y2,x3,y3],i)=>{
  ctx.fillStyle=cols[i];
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineTo(x3,y3);ctx.closePath();ctx.fill();
  if(snow){
   ctx.fillStyle='#ffffff';
   ctx.beginPath();
   ctx.moveTo(x3,y3);
   ctx.lineTo(x3+(x1-x3)*0.45,y3+(y1-y3)*0.45);
   ctx.quadraticCurveTo(x3,y3+(y1-y3)*0.32,x3+(x2-x3)*0.45,y3+(y2-y3)*0.45);
   ctx.closePath();ctx.fill();
  }
 });
 ctx.restore();
}

function drawCatchSceneBg(ctx,W,H,sc,ts){
 const grad=ctx.createLinearGradient(0,0,0,H);
 if(sc==='space'){
  grad.addColorStop(0,'#090d16');grad.addColorStop(0.55,'#1e1b4b');grad.addColorStop(1,'#312e81');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  const stars=[[26,54,2],[68,118,1.5],[118,46,2.2],[196,62,1.6],[244,44,2.4],[294,88,1.8],[44,174,1.7],[142,144,2],[214,168,1.5],[282,192,2.2],[88,236,1.6],[252,248,1.8]];
  stars.forEach(([sx,sy,sr],idx)=>{
   const pulse=0.55+0.45*Math.sin((ts||0)*0.003+idx);
   ctx.fillStyle=`rgba(254,240,138,${pulse.toFixed(2)})`;
   ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
  });
  ctx.save();
  ctx.fillStyle='rgba(253,224,71,0.16)';
  ctx.beginPath();ctx.arc(54,82,30,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.arc(54,82,19,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#191842';
  ctx.beginPath();ctx.arc(62,77,16,0,Math.PI*2);ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(266,112);
  ctx.fillStyle='#f472b6';
  ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fde68a';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(0,2,25,6,-0.32,0,Math.PI*2);ctx.stroke();
  ctx.restore();
  ctx.fillStyle='#3730a3';
  ctx.beginPath();ctx.ellipse(90,356,150,46,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4338ca';
  ctx.beginPath();ctx.ellipse(240,362,160,44,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#312e81';
  [[62,334,12,4],[136,344,9,3],[258,336,14,4.5]].forEach(([cx,cy,rx,ry])=>{
   ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.fill();
  });
 }else if(sc==='beach'){
  grad.addColorStop(0,'#38bdf8');grad.addColorStop(0.58,'#bae6fd');grad.addColorStop(0.76,'#fef9c3');grad.addColorStop(1,'#fde047');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(253,224,71,0.35)';
  ctx.beginPath();ctx.arc(272,68,30,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#facc15';
  ctx.beginPath();ctx.arc(272,68,20,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.8)';
  [[58,82,18],[76,78,22],[94,84,16]].forEach(([cx,cy,cr])=>{ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.fill()});
  ctx.fillStyle='#06b6d4';
  ctx.fillRect(0,266,W,46);
  ctx.strokeStyle='rgba(255,255,255,0.65)';ctx.lineWidth=2;
  for(let wx=14;wx<W;wx+=44){
   ctx.beginPath();ctx.arc(wx,282,10,0,Math.PI);ctx.stroke();
   ctx.beginPath();ctx.arc(wx+22,298,10,0,Math.PI);ctx.stroke();
  }
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.ellipse(160,362,220,56,0,0,Math.PI*2);ctx.fill();
  ctx.save();
  ctx.strokeStyle='#92400e';ctx.lineWidth=7;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(294,328);ctx.quadraticCurveTo(280,278,290,236);ctx.stroke();
  ctx.fillStyle='#16a34a';
  [[-26,-6,-0.35],[22,-4,0.35],[-20,10,-0.8],[18,12,0.8]].forEach(([dx,dy,ang])=>{
   ctx.beginPath();ctx.ellipse(290+dx,236+dy,20,6,ang,0,Math.PI*2);ctx.fill();
  });
  ctx.fillStyle='#78350f';
  ctx.beginPath();ctx.arc(286,242,4,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(294,243,4,0,Math.PI*2);ctx.fill();
  ctx.restore();
  ctx.fillStyle='#fb7185';
  ctx.beginPath();ctx.arc(44,344,5,0,Math.PI*2);ctx.fill();
 }else if(sc==='meadow'){
  grad.addColorStop(0,'#7dd3fc');grad.addColorStop(0.62,'#e0f2fe');grad.addColorStop(1,'#bbf7d0');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.arc(274,64,20,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.82)';
  [[58,84,18],[76,80,22],[94,86,16],[185,112,15],[200,108,18]].forEach(([cx,cy,cr])=>{ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.fill()});
  ctx.fillStyle='#86efac';
  ctx.beginPath();ctx.ellipse(95,356,160,56,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4ade80';
  ctx.beginPath();ctx.ellipse(235,362,175,54,0,0,Math.PI*2);ctx.fill();
  drawPineTree(ctx,38,322,0.95,false);
  drawPineTree(ctx,284,326,0.85,false);
  [[78,342,'#ff85ad'],[118,352,'#ffd166'],[242,344,'#ff85ad']].forEach(([fx,fy,fc])=>{
   ctx.fillStyle=fc;ctx.beginPath();ctx.arc(fx,fy,4,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(fx,fy,1.6,0,Math.PI*2);ctx.fill();
  });
 }else{
  grad.addColorStop(0,'#bae6fd');grad.addColorStop(0.65,'#e0f2fe');grad.addColorStop(1,'#ffffff');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,0.85)';
  [[34,68,3],[92,112,2.5],[148,74,3],[212,96,2.8],[276,64,3.2],[62,186,2.5],[254,178,3],[124,224,2.5]].forEach(([sx,sy,sr])=>{
   ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
  });
  ctx.fillStyle='#e2e8f0';
  ctx.beginPath();ctx.ellipse(90,356,160,52,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();ctx.ellipse(230,362,175,50,0,0,Math.PI*2);ctx.fill();
  drawPineTree(ctx,36,320,1.0,true);
  drawPineTree(ctx,64,328,0.72,true);
  ctx.save();
  ctx.translate(278,324);
  ctx.fillStyle='#fff';ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(0,-6,13,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,-24,9.5,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ef6f9a';
  rrect(ctx,-8,-16,16,4,2);ctx.fill();
  ctx.fillStyle='#f97316';
  ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(-9,-22);ctx.lineTo(0,-20);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(-3.5,-26,1.4,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(3.5,-26,1.4,0,Math.PI*2);ctx.fill();
  ctx.restore();
 }
}

function drawCatchPlayer(ctx,x,y){
 ctx.save();
 ctx.translate(x,y);
 const av=typeof S!=='undefined'?S.av:'capy';
 const tilt=Math.max(-0.18,Math.min(0.18,(ct.tx-ct.px)*0.008));
 ctx.rotate(tilt);

 ctx.fillStyle='rgba(20,48,44,0.22)';
 ctx.beginPath();ctx.ellipse(0,27,32,7,0,0,Math.PI*2);ctx.fill();

 if(av==='paquito'){
  const fur=ctx.createLinearGradient(0,-34,0,18);
  fur.addColorStop(0,'#fae0b8');fur.addColorStop(1,'#d99348');
  const ear=ctx.createLinearGradient(0,-42,0,-14);
  ear.addColorStop(0,'#b86e28');ear.addColorStop(1,'#e6a15c');

  [-1,1].forEach(s=>{
   ctx.beginPath();
   ctx.moveTo(s*11,-22);ctx.quadraticCurveTo(s*27,-45,s*26,-16);ctx.quadraticCurveTo(s*19,-10,s*11,-15);
   ctx.fillStyle=ear;ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle='#783f12';ctx.stroke();
   ctx.beginPath();
   ctx.moveTo(s*13,-21);ctx.quadraticCurveTo(s*22,-36,s*21,-18);ctx.closePath();
   ctx.fillStyle='#fbcfe8';ctx.fill();
  });

  ctx.fillStyle=fur;ctx.strokeStyle='#783f12';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.ellipse(0,8,23,17,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#38bdf8';
  rrect(ctx,-16,-3,32,6,3);ctx.fill();
  ctx.fillStyle='#ffd166';
  ctx.beginPath();ctx.arc(0,4,3.5,0,Math.PI*2);ctx.fill();

  ctx.fillStyle=fur;
  ctx.beginPath();
  ctx.moveTo(0,-32);
  ctx.bezierCurveTo(22,-32,26,-14,21,-6);
  ctx.lineTo(25,-3);ctx.lineTo(18,1);
  ctx.quadraticCurveTo(0,7,-18,1);
  ctx.lineTo(-25,-3);ctx.lineTo(-21,-6);
  ctx.bezierCurveTo(-26,-14,-22,-32,0,-32);
  ctx.fill();ctx.stroke();

  ctx.fillStyle='#fff7ed';
  ctx.beginPath();ctx.ellipse(0,-8,10,8,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#231810';
  ctx.beginPath();ctx.ellipse(0,-11,4.2,3,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fb7185';
  ctx.beginPath();ctx.ellipse(0,-4,3.2,4,0,0,Math.PI);ctx.fill();
  ctx.strokeStyle='#231810';ctx.lineWidth=1.6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-6,-6);ctx.quadraticCurveTo(0,-2,6,-6);ctx.stroke();

  ctx.fillStyle='rgba(239,111,154,0.45)';
  ctx.beginPath();ctx.ellipse(-14,-11,4.5,2.8,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(14,-11,4.5,2.8,0,0,Math.PI*2);ctx.fill();
  [-9,9].forEach(ex=>{
   ctx.fillStyle='#1e140c';ctx.beginPath();ctx.arc(ex,-18,3.6,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-1,-19.2,1.4,0,Math.PI*2);ctx.fill();
  });
 }else if(av==='horse'){
  const fur=ctx.createLinearGradient(0,-34,0,18);
  fur.addColorStop(0,'#b86b3a');fur.addColorStop(1,'#7c3f1b');

  [-1,1].forEach(s=>{
   ctx.beginPath();
   ctx.moveTo(s*9,-24);ctx.quadraticCurveTo(s*15,-40,s*19,-22);ctx.closePath();
   ctx.fillStyle='#7c3f1b';ctx.fill();ctx.lineWidth=1.8;ctx.strokeStyle='#4a2511';ctx.stroke();
   ctx.beginPath();
   ctx.moveTo(s*11,-24);ctx.quadraticCurveTo(s*14,-34,s*16,-23);ctx.closePath();
   ctx.fillStyle='#fbcfe8';ctx.fill();
  });

  ctx.fillStyle=fur;ctx.strokeStyle='#4a2511';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.ellipse(0,8,23,17,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-15,19,17,0,0,Math.PI*2);ctx.fill();ctx.stroke();

  ctx.fillStyle='#4a2511';
  ctx.beginPath();
  ctx.moveTo(-12,-28);ctx.quadraticCurveTo(0,-38,12,-28);
  ctx.quadraticCurveTo(8,-20,2,-24);ctx.quadraticCurveTo(-4,-18,-12,-28);
  ctx.fill();
  ctx.fillStyle='#ffd166';
  ctx.beginPath();ctx.arc(7,-27,3.6,0,Math.PI*2);ctx.fill();

  ctx.fillStyle='#eab686';
  ctx.beginPath();ctx.ellipse(0,-7,12,8.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4a2511';
  ctx.beginPath();ctx.arc(-4.5,-8,1.8,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(4.5,-8,1.8,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#4a2511';ctx.lineWidth=1.6;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-5,-3);ctx.quadraticCurveTo(0,1,5,-3);ctx.stroke();

  ctx.fillStyle='rgba(239,111,154,0.45)';
  ctx.beginPath();ctx.ellipse(-13,-12,4.2,2.6,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(13,-12,4.2,2.6,0,0,Math.PI*2);ctx.fill();
  [-9,9].forEach(ex=>{
   ctx.fillStyle='#1e140c';ctx.beginPath();ctx.arc(ex,-17,3.5,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-1,-18.2,1.4,0,Math.PI*2);ctx.fill();
  });
 }else{
  const fur=ctx.createLinearGradient(0,-32,0,18);
  fur.addColorStop(0,'#dfa96e');fur.addColorStop(1,'#ad733b');
  const snout=ctx.createLinearGradient(0,-18,0,-2);
  snout.addColorStop(0,'#824f24');snout.addColorStop(1,'#5c3414');

  [-15,15].forEach(ex=>{
   ctx.fillStyle='#6e411d';ctx.strokeStyle='#4a280e';ctx.lineWidth=1.6;
   ctx.beginPath();ctx.arc(ex,-26,5.8,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.fillStyle='#9c6334';
   ctx.beginPath();ctx.arc(ex,-26,3,0,Math.PI*2);ctx.fill();
  });

  ctx.fillStyle=fur;ctx.strokeStyle='#5e3616';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.ellipse(0,8,24,17,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  rrect(ctx,-21,-30,42,32,16);ctx.fill();ctx.stroke();

  ctx.fillStyle='rgba(239,111,154,0.45)';
  ctx.beginPath();ctx.ellipse(-15,-12,4.5,2.8,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(15,-12,4.5,2.8,0,0,Math.PI*2);ctx.fill();

  [-10,10].forEach(ex=>{
   ctx.fillStyle='#1e140c';ctx.beginPath();ctx.arc(ex,-19,3.3,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-1,-20.2,1.3,0,Math.PI*2);ctx.fill();
  });

  ctx.fillStyle=snout;
  rrect(ctx,-11,-17,22,14,7);ctx.fill();
  ctx.fillStyle='#2b1608';
  ctx.beginPath();ctx.ellipse(-4.5,-12,1.5,2.2,-0.2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(4.5,-12,1.5,2.2,0.2,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#2b1608';ctx.lineWidth=1.5;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-4,-7);ctx.quadraticCurveTo(-2,-4.5,0,-7);ctx.quadraticCurveTo(2,-4.5,4,-7);ctx.stroke();

  ctx.fillStyle='#ff9f1c';ctx.strokeStyle='#c2410c';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.arc(0,-35,7,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(4,-42,5,2.3,-0.35,0,Math.PI*2);ctx.fill();
 }

 ctx.fillStyle='#e9a84a';
 ctx.strokeStyle='#78350f';ctx.lineWidth=2;
 ctx.beginPath();
 ctx.moveTo(-27,5);ctx.lineTo(27,5);ctx.lineTo(21,24);ctx.lineTo(-21,24);ctx.closePath();
 ctx.fill();ctx.stroke();
 ctx.fillStyle='#f6c46e';
 rrect(ctx,-29,2,58,5.5,2.5);ctx.fill();ctx.stroke();
 ctx.strokeStyle='rgba(120,53,15,0.45)';ctx.lineWidth=1.4;
 [-12,0,12].forEach(bx=>{
  ctx.beginPath();ctx.moveTo(bx,7.5);ctx.lineTo(bx*0.82,23);ctx.stroke();
 });
 ctx.beginPath();ctx.moveTo(-24,15);ctx.lineTo(24,15);ctx.stroke();

 ctx.fillStyle=av==='horse'?'#4a2511':av==='paquito'?'#fae0b8':'#c98e52';
 ctx.strokeStyle='#5e3616';ctx.lineWidth=1.5;
 [-22,22].forEach(px=>{
  ctx.beginPath();ctx.ellipse(px,5,4.8,3.6,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 });

 ctx.restore();
}

function catchLoop(ts){
 if(!ct.running)return;
 const cv=$('#ct-cv');
 if(!cv){ct.running=false;return}
 const dt=ct.lastT?Math.min(0.05,(ts-ct.lastT)/1000):0.016;
 ct.lastT=ts;
 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;

 ct.px+=(ct.tx-ct.px)*Math.min(1,dt*18);

 ct.spawnT-=dt;
 if(ct.spawnT<=0){
  if(ct.mode==='math'){
   if(ct.items.length===0){spawnCatchItem();ct.spawnT=1.2}
  }else{
   spawnCatchItem();
   ct.spawnT=Math.max(0.45,0.95-ct.score*0.0012);
  }
 }

 for(let i=ct.items.length-1;i>=0;i--){
  const it=ct.items[i];
  it.y+=it.vy*dt;
  if(Math.abs(it.x-ct.px)<34&&Math.abs(it.y-326)<26){
   if(it.kind==='crab'){
    ct.lives--;
    safeBeep(0);
    addCatchSpark(it.x,306,'Aj! 🦀','#ef4444');
    ct.items.splice(i,1);
    if(ct.lives<=0){finishCatch();return}
    continue;
   }
   if(it.kind==='num'){
    if(it.ok){
     ct.score+=15;
     safeBeep(1);
     addCatchSpark(it.x,306,'+15 🌟','#2e9e5b');
     ct.items=[];
     newCatchMath();
     break;
    }else{
     ct.lives--;
     safeBeep(0);
     addCatchSpark(it.x,306,`Inte ${it.val}`,'#ef4444');
     ct.items.splice(i,1);
     if(ct.lives<=0){finishCatch();return}
     continue;
    }
   }
   ct.score+=it.pts;
   if(it.kind==='star'&&ct.starsWon<2){
    ct.starsWon++;
    S.stars=(S.stars||0)+1;
    safeSave();
    addCatchSpark(it.x,302,'+1 ⭐!','#f59e0b');
   }else{
    addCatchSpark(it.x,306,`+${it.pts}`,'#2e9e5b');
   }
   safeBeep(1);
   ct.items.splice(i,1);
   continue;
  }
  if(it.y>H+30){
   ct.items.splice(i,1);
  }
 }

 const sc=typeof S!=='undefined'?S.scene:'winter';
 drawCatchSceneBg(ctx,W,H,sc,ts);

 const curHi=Math.max(getCatchHi(ct.mode),ct.score);
 ctx.fillStyle=sc==='space'?'#fff':'#23403b';
 ctx.font='600 17px Fredoka, sans-serif';
 ctx.textAlign='left';ctx.fillText(`Poäng: ${ct.score}`,12,26);
 ctx.font='600 14px Fredoka, sans-serif';
 ctx.textAlign='center';ctx.fillText(`🏆 ${curHi} p`,168,25);
 ctx.font='600 17px Fredoka, sans-serif';
 ctx.textAlign='right';ctx.fillText('❤️'.repeat(Math.max(0,ct.lives)),W-12,26);
 if(ct.mode==='math'&&ct.mathQ){
  ctx.fillStyle='#ffd166';
  rrect(ctx,75,38,170,34,12);ctx.fill();
  ctx.strokeStyle='#d97706';ctx.lineWidth=1.8;ctx.stroke();
  ctx.fillStyle='#4a3600';ctx.font='600 19px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText(ct.mathQ.q,160,61);
 }

 ct.items.forEach(it=>drawItemArt(ctx,it));

 drawCatchPlayer(ctx,ct.px,326);
 for(let i=ct.sparks.length-1;i>=0;i--){
  const sp=ct.sparks[i];
  sp.y-=35*dt;sp.life-=dt*1.5;
  if(sp.life<=0){ct.sparks.splice(i,1);continue}
  ctx.globalAlpha=Math.max(0,sp.life);
  ctx.fillStyle=sp.col;ctx.font='600 17px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText(sp.txt,sp.x,sp.y);
  ctx.globalAlpha=1;
 }

 ct.raf=requestAnimationFrame(catchLoop);
}

function finishCatch(){
 ct.running=false;ct.over=true;
 cancelAnimationFrame(ct.raf);
 const prevHi=getCatchHi(ct.mode);
 const isNew=ct.score>prevHi;
 if(isNew)setCatchHi(ct.mode,ct.score);
 const modeName=ct.mode==='math'?'Räknefångst':'Fruktregn';
 const wm=ct.score>=30?safeWeek('catch'):'';
 ct.endMsg=(isNew&&ct.score>0?`🏆 Nytt rekord i ${modeName}! `:'Bra fångat! ')+`Du fick ${ct.score} poäng`+(ct.starsWon?` och ${ct.starsWon} ⭐`:'')+'!'+(wm?` ${wm}`:'');
 safeSave();
 if(ct.score>=50){safeBurst();safeFanfare(1)}
 render();
}

window.msCatchMode=function(m){ct.mode=m;resetCatch();render()};
window.msCatchStart=function(){resetCatch();render()};

CUSTOM_VIEWS['catch']={
 render(){
  if(!ct.running&&!ct.over)resetCatch();
  const hiFruit=getCatchHi('fruit'),hiMath=getCatchHi('math');
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🍊 Mandarinfångaren</h2>
   <div class="row" style="margin:6px 0 8px">
    <button style="${ct.mode==='fruit'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msCatchMode('fruit')">🍊 Fruktregn<br><span style="font-size:12px;opacity:.9">🏆 ${hiFruit} p</span></button>
    <button style="${ct.mode==='math'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msCatchMode('math')">🔢 Räknefångst<br><span style="font-size:12px;opacity:.9">🏆 ${hiMath} p</span></button>
   </div>
   <div style="display:inline-block;border:3px solid var(--acc);border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.1)">
    <canvas id="ct-cv" width="320" height="370" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   ${ct.over?`<div style="margin-top:10px;font-size:18px;font-weight:600">${ct.endMsg}</div><button class="big" style="width:100%;margin-top:8px" onclick="msCatchStart()">Spela igen 🔄</button>`:`<p class="small" style="margin:6px 0 0">Dra fingret åt vänster och höger!</p>`}
   <p class="small" style="margin:6px 0 0">🏆 Rekord: <b>🍊 ${hiFruit} p</b> &nbsp;|&nbsp; <b>🔢 ${hiMath} p</b></p>
  </div>`;
 },
 init(){
  const cv=$('#ct-cv');if(!cv)return;
  const moveTo=e=>{
   const pt=e.touches&&e.touches[0]?e.touches[0]:e;
   const r=cv.getBoundingClientRect();
   const x=(pt.clientX-r.left)/r.width*cv.width;
   ct.tx=Math.max(30,Math.min(cv.width-30,x));
  };
  const onTouch=e=>{if(e.cancelable)e.preventDefault();moveTo(e)};
  cv.addEventListener('touchstart',onTouch,{passive:false});
  cv.addEventListener('touchmove',onTouch,{passive:false});
  cv.addEventListener('mousemove',moveTo);
  cv.addEventListener('mousedown',moveTo);
  if(ct.running){
   ct.lastT=0;
   ct.raf=requestAnimationFrame(catchLoop);
  }
  CLEANUPS.push(()=>{ct.running=false;cancelAnimationFrame(ct.raf)});
 }
};
})();
