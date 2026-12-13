(function(){
const safeSave=()=>{if(typeof save==='function')save()};
const safeBurst=()=>{if(typeof burst==='function')burst()};
const safeFanfare=b=>{if(typeof fanfare==='function')fanfare(b)};
const safeBeep=ok=>{if(typeof beep==='function')beep(ok)};
const safeWeek=k=>typeof weekInc==='function'?weekInc(k):'';

GAMES.push(
 {k:'maze',t:'🐹 Hamsterlabyrint',fn:"go('maze')"},
 {k:'catch',t:'🍊 Mandarinfångaren',fn:"go('catch')"},
 {k:'paint',t:'🎨 Målarbok',fn:"go('paint')"}
);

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

/* =========================================================
   1. HAMSTERLABYRINTEN
   ========================================================= */
let mz={cols:7,rows:7,grid:[],path:[],goal:{x:5,y:5},won:false,msg:'',drag:false};

function buildMaze(lvl){
 const size=lvl<=2?7:lvl<=5?9:11;
 mz.cols=size;mz.rows=size;mz.won=false;mz.msg='';mz.drag=false;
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
 mz.grid=g;
 mz.path=[{x:1,y:1}];
 mz.goal={x:size-2,y:size-2};
}

function drawMiniHamster(ctx,cx,cy,r,variant){
 ctx.save();
 ctx.translate(cx,cy);
 const furTop=variant===1?'#f7b267':'#fffdf7';
 const furBot=variant===1?'#e08538':'#f3e5d0';
 const earOut=variant===1?'#d97724':'#c98a55';
 const stroke=variant===1?'#7c3f14':'#7c4d2b';

 ctx.fillStyle='rgba(80,50,20,0.16)';
 ctx.beginPath();ctx.ellipse(0,0.74*r,0.72*r,0.22*r,0,0,Math.PI*2);ctx.fill();

 [-0.56,0.56].forEach(ox=>{
  ctx.beginPath();ctx.arc(ox*r,-0.62*r,0.34*r,0,Math.PI*2);
  ctx.fillStyle=earOut;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=stroke;ctx.stroke();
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
 ctx.fillStyle=grad;ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle=stroke;ctx.stroke();

 if(variant===2){
  ctx.beginPath();ctx.arc(0.34*r,-0.22*r,0.34*r,0,Math.PI*2);
  ctx.fillStyle='#c98a55';ctx.fill();
  ctx.beginPath();ctx.arc(-0.42*r,0.28*r,0.24*r,0,Math.PI*2);
  ctx.fillStyle='#d9a06c';ctx.fill();
 }

 ctx.fillStyle='rgba(255,255,255,0.65)';
 ctx.beginPath();ctx.ellipse(0,0.36*r,0.42*r,0.28*r,0,0,Math.PI*2);ctx.fill();

 ctx.fillStyle='rgba(239,111,154,0.65)';
 ctx.beginPath();ctx.ellipse(-0.52*r,0.12*r,0.21*r,0.13*r,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.ellipse(0.52*r,0.12*r,0.21*r,0.13*r,0,0,Math.PI*2);ctx.fill();

 [-0.3,0.3].forEach(ex=>{
  ctx.fillStyle='#1e1610';
  ctx.beginPath();ctx.arc(ex*r,-0.12*r,0.15*r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath();ctx.arc((ex-0.04)*r,-0.17*r,0.06*r,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc((ex+0.05)*r,-0.08*r,0.03*r,0,Math.PI*2);ctx.fill();
 });

 ctx.fillStyle='#ec4899';
 ctx.beginPath();ctx.ellipse(0,0.06*r,0.12*r,0.08*r,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();
 ctx.moveTo(-0.18*r,0.2*r);ctx.quadraticCurveTo(-0.08*r,0.31*r,0,0.2*r);
 ctx.quadraticCurveTo(0.08*r,0.31*r,0.18*r,0.2*r);
 ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.lineCap='round';ctx.stroke();

 ctx.strokeStyle='rgba(124,63,20,0.5)';ctx.lineWidth=1;
 [-1,1].forEach(s=>{
  ctx.beginPath();ctx.moveTo(s*0.58*r,0.04*r);ctx.lineTo(s*0.92*r,-0.02*r);ctx.stroke();
  ctx.beginPath();ctx.moveTo(s*0.58*r,0.14*r);ctx.lineTo(s*0.92*r,0.18*r);ctx.stroke();
 });

 ctx.fillStyle='#fbcfe8';ctx.strokeStyle=stroke;ctx.lineWidth=1.2;
 [-0.34,0.34].forEach(px=>{
  ctx.beginPath();ctx.ellipse(px*r,0.66*r,0.16*r,0.1*r,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 });
 ctx.restore();
}

function drawMazeCanvas(){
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

 for(let y=0;y<mz.rows;y++){
  for(let x=0;x<mz.cols;x++){
   if(mz.grid[y][x]===1){
    ctx.fillStyle=wallBase;
    ctx.fillRect(x*cw,y*ch,cw+0.6,ch+0.6);
    ctx.fillStyle=wallTop;
    rrect(ctx,x*cw+1.5,y*ch+1.5,cw-3,ch-5,6);ctx.fill();
    ctx.fillStyle=wallHi;
    ctx.beginPath();ctx.arc(x*cw+cw*0.32,y*ch+ch*0.32,cw*0.14,0,Math.PI*2);ctx.fill();
    if((x*7+y*13)%5===0){
     ctx.fillStyle=sc==='space'?'#fde047':'#ff85ad';
     ctx.beginPath();ctx.arc(x*cw+cw*0.68,y*ch+ch*0.55,cw*0.1,0,Math.PI*2);ctx.fill();
     ctx.fillStyle=sc==='space'?'#fff':'#ffd166';
     ctx.beginPath();ctx.arc(x*cw+cw*0.68,y*ch+ch*0.55,cw*0.04,0,Math.PI*2);ctx.fill();
    }
   }else{
    ctx.fillStyle='rgba(148,163,184,0.2)';
    ctx.beginPath();ctx.arc((x+0.5)*cw,(y+0.5)*ch,2.2,0,Math.PI*2);ctx.fill();
   }
  }
 }

 const seedCell=mz.path.length<3?{x:Math.floor(mz.cols/2),y:Math.floor(mz.rows/2)}:null;
 if(seedCell&&mz.grid[seedCell.y]&&mz.grid[seedCell.y][seedCell.x]===0){
  ctx.font=Math.floor(cw*0.52)+'px sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(sc==='space'?'⭐':sc==='beach'?'🐚':sc==='winter'?'❄️':'🌻',(seedCell.x+0.5)*cw,(seedCell.y+0.5)*ch);
 }

 if(mz.path.length>0){
  ctx.save();
  ctx.beginPath();
  mz.path.forEach((p,idx)=>{
   const px=(p.x+0.5)*cw,py=(p.y+0.5)*ch;
   if(idx===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  });
  ctx.strokeStyle='#ff85ad';
  ctx.lineWidth=Math.max(9,cw*0.38);
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.stroke();
  ctx.strokeStyle='#fff0f6';
  ctx.lineWidth=Math.max(3,cw*0.13);
  ctx.stroke();
  ctx.restore();
 }

 const gx=(mz.goal.x+0.5)*cw,gy=(mz.goal.y+0.5)*ch;
 drawMiniHamster(ctx,gx,gy,cw*0.44,2);
 ctx.save();
 ctx.translate(gx,gy-cw*0.44);
 ctx.fillStyle='#ef4444';
 ctx.beginPath();
 ctx.moveTo(0,3);ctx.bezierCurveTo(-7,-3,-12,3,0,10);ctx.bezierCurveTo(12,3,7,-3,0,3);
 ctx.fill();
 ctx.restore();

 const cur=mz.path[mz.path.length-1]||{x:1,y:1};
 drawMiniHamster(ctx,(cur.x+0.5)*cw,(cur.y+0.5)*ch,cw*0.46,1);
}

function stepMazeTo(tx,ty){
 if(mz.won)return;
 let safety=0;
 while(safety++<12){
  const cur=mz.path[mz.path.length-1];
  if(!cur||(cur.x===tx&&cur.y===ty))break;
  const dx=tx-cur.x,dy=ty-cur.y;
  let nx=cur.x,ny=cur.y;
  if(Math.abs(dx)>=Math.abs(dy)&&dx!==0)nx+=dx>0?1:-1;
  else if(dy!==0)ny+=dy>0?1:-1;
  else break;
  if(nx<0||ny<0||nx>=mz.cols||ny>=mz.rows)break;
  if(mz.path.length>=2){
   const prev=mz.path[mz.path.length-2];
   if(prev.x===nx&&prev.y===ny){
    mz.path.pop();
    continue;
   }
  }
  if(mz.grid[ny][nx]===0&&!mz.path.some(p=>p.x===nx&&p.y===ny)){
   mz.path.push({x:nx,y:ny});
   if(nx===mz.goal.x&&ny===mz.goal.y){
    mz.won=true;
    S.mazeLvl=(S.mazeLvl||1)+1;
    S.stars=(S.stars||0)+1;
    const wm=safeWeek('maze');
    mz.msg='🎉 Hamstrarna hittade varandra! +1 ⭐'+(wm?` ${wm}`:'');
    safeSave();safeBurst();safeFanfare(1);
    render();
    return;
   }
  }else break;
 }
 drawMazeCanvas();
}

window.msMazeNext=function(){buildMaze(S.mazeLvl||1);render()};

CUSTOM_VIEWS['maze']={
 render(){
  if(!mz.grid.length)buildMaze(S.mazeLvl||1);
  const lvl=S.mazeLvl||1;
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🐹 Hamsterlabyrinten • Bana ${lvl}</h2>
   <p class="small" style="margin:2px 0 8px">Dra med fingret längs gångarna så att hamstern hittar fram till sin kompis!</p>
   <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.12)">
    <canvas id="mz-cv" width="324" height="324" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   ${mz.won?`<div style="margin-top:10px;font-size:19px;font-weight:600;color:var(--ok)">${mz.msg}</div><button class="big" style="width:100%;margin-top:8px" onclick="msMazeNext()">Nästa bana →</button>`:`<div style="margin-top:8px"><button style="background:var(--soft);font-size:15px;min-height:40px" onclick="msMazeNext()">🔄 Ny bana</button></div>`}
  </div>`;
 },
 init(){
  drawMazeCanvas();
  const cv=$('#mz-cv');if(!cv)return;
  const cellFromEvt=e=>{
   const pt=e.touches&&e.touches[0]?e.touches[0]:e;
   const r=cv.getBoundingClientRect();
   const x=Math.floor((pt.clientX-r.left)/r.width*mz.cols);
   const y=Math.floor((pt.clientY-r.top)/r.height*mz.rows);
   return{x:Math.max(0,Math.min(mz.cols-1,x)),y:Math.max(0,Math.min(mz.rows-1,y))};
  };
  const onDown=e=>{if(e.cancelable)e.preventDefault();mz.drag=true;const c=cellFromEvt(e);stepMazeTo(c.x,c.y)};
  const onMove=e=>{if(!mz.drag)return;if(e.cancelable)e.preventDefault();const c=cellFromEvt(e);stepMazeTo(c.x,c.y)};
  const onUp=()=>{mz.drag=false};
  cv.addEventListener('touchstart',onDown,{passive:false});
  cv.addEventListener('touchmove',onMove,{passive:false});
  cv.addEventListener('touchend',onUp);
  cv.addEventListener('mousedown',onDown);
  cv.addEventListener('mousemove',onMove);
  window.addEventListener('mouseup',onUp);
  CLEANUPS.push(()=>{window.removeEventListener('mouseup',onUp)});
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
  // Stjärnor
  const stars=[[26,54,2],[68,118,1.5],[118,46,2.2],[196,62,1.6],[244,44,2.4],[294,88,1.8],[44,174,1.7],[142,144,2],[214,168,1.5],[282,192,2.2],[88,236,1.6],[252,248,1.8]];
  stars.forEach(([sx,sy,sr],idx)=>{
   const pulse=0.55+0.45*Math.sin((ts||0)*0.003+idx);
   ctx.fillStyle=`rgba(254,240,138,${pulse.toFixed(2)})`;
   ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
  });
  // Lysande månskära
  ctx.save();
  ctx.fillStyle='rgba(253,224,71,0.16)';
  ctx.beginPath();ctx.arc(54,82,30,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.arc(54,82,19,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#191842';
  ctx.beginPath();ctx.arc(62,77,16,0,Math.PI*2);ctx.fill();
  ctx.restore();
  // Planet med ringar
  ctx.save();
  ctx.translate(266,112);
  ctx.fillStyle='#f472b6';
  ctx.beginPath();ctx.arc(0,0,15,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fde68a';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(0,2,25,6,-0.32,0,Math.PI*2);ctx.stroke();
  ctx.restore();
  // Månkullar & kratrar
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
  // Sol & moln
  ctx.fillStyle='rgba(253,224,71,0.35)';
  ctx.beginPath();ctx.arc(272,68,30,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#facc15';
  ctx.beginPath();ctx.arc(272,68,20,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.8)';
  [[58,82,18],[76,78,22],[94,84,16]].forEach(([cx,cy,cr])=>{ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.fill()});
  // Hav & vågor
  ctx.fillStyle='#06b6d4';
  ctx.fillRect(0,266,W,46);
  ctx.strokeStyle='rgba(255,255,255,0.65)';ctx.lineWidth=2;
  for(let wx=14;wx<W;wx+=44){
   ctx.beginPath();ctx.arc(wx,282,10,0,Math.PI);ctx.stroke();
   ctx.beginPath();ctx.arc(wx+22,298,10,0,Math.PI);ctx.stroke();
  }
  // Sandstrand
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.ellipse(160,362,220,56,0,0,Math.PI*2);ctx.fill();
  // Palm till höger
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
  // Liten rosa sjöstjärna i sanden
  ctx.fillStyle='#fb7185';
  ctx.beginPath();ctx.arc(44,344,5,0,Math.PI*2);ctx.fill();
 }else if(sc==='meadow'){
  grad.addColorStop(0,'#7dd3fc');grad.addColorStop(0.62,'#e0f2fe');grad.addColorStop(1,'#bbf7d0');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  // Sol & moln
  ctx.fillStyle='#fde047';
  ctx.beginPath();ctx.arc(274,64,20,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.82)';
  [[58,84,18],[76,80,22],[94,86,16],[185,112,15],[200,108,18]].forEach(([cx,cy,cr])=>{ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.fill()});
  // Gröna kullar
  ctx.fillStyle='#86efac';
  ctx.beginPath();ctx.ellipse(95,356,160,56,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#4ade80';
  ctx.beginPath();ctx.ellipse(235,362,175,54,0,0,Math.PI*2);ctx.fill();
  // Granar & blommor
  drawPineTree(ctx,38,322,0.95,false);
  drawPineTree(ctx,284,326,0.85,false);
  [[78,342,'#ff85ad'],[118,352,'#ffd166'],[242,344,'#ff85ad']].forEach(([fx,fy,fc])=>{
   ctx.fillStyle=fc;ctx.beginPath();ctx.arc(fx,fy,4,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(fx,fy,1.6,0,Math.PI*2);ctx.fill();
  });
 }else{
  // Vinter (standard)
  grad.addColorStop(0,'#bae6fd');grad.addColorStop(0.65,'#e0f2fe');grad.addColorStop(1,'#ffffff');
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  // Snöflingor
  ctx.fillStyle='rgba(255,255,255,0.85)';
  [[34,68,3],[92,112,2.5],[148,74,3],[212,96,2.8],[276,64,3.2],[62,186,2.5],[254,178,3],[124,224,2.5]].forEach(([sx,sy,sr])=>{
   ctx.beginPath();ctx.arc(sx,sy,sr,0,Math.PI*2);ctx.fill();
  });
  // Snökullar
  ctx.fillStyle='#e2e8f0';
  ctx.beginPath();ctx.ellipse(90,356,160,52,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();ctx.ellipse(230,362,175,50,0,0,Math.PI*2);ctx.fill();
  // Snötäckta granar
  drawPineTree(ctx,36,320,1.0,true);
  drawPineTree(ctx,64,328,0.72,true);
  // Liten snögubbe till höger
  ctx.save();
  ctx.translate(278,324);
  ctx.fillStyle='#fff';ctx.strokeStyle='#cbd5e1';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(0,-6,13,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,-24,9.5,0,Math.PI*2);ctx.fill();ctx.stroke();
  // Halsduk & morotsnäsa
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

function drawCatchItemArt(ctx,it){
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

 ct.items.forEach(it=>drawCatchItemArt(ctx,it));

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

/* =========================================================
   3. MÅLARBOK
   ========================================================= */
const PT_COLS=['#ef6f9a','#ff9f1c','#ffd166','#2ec4b6','#38bdf8','#a855f7','#ef4444','#4caf7a','#b5651d','#fbcfe8','#334155','#ffffff'];
const PT_MOTIVS=[
 {id:'capy',t:'🦫 Capy'},
 {id:'paquito',t:'🐶 Paquito'},
 {id:'unicorn',t:'🦄 Enhörning'},
 {id:'hamsters',t:'🐹 Hamstrar'},
 {id:'castle',t:'🏰 Sagoslott'}
];
let pt={motiv:'capy',tool:'fill',col:'#ff9f1c',stamp:'⭐',undo:[],drawing:false,lx:0,ly:0,msg:''};

function drawStarPath(ctx,cx,cy,rOuter,rInner){
 ctx.beginPath();
 for(let i=0;i<10;i++){
  const r=i%2===0?rOuter:rInner;
  const a=-Math.PI/2+i*Math.PI/5;
  const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
  if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
 }
 ctx.closePath();
}

function drawCloudPath(ctx,cx,cy,s){
 ctx.beginPath();
 ctx.moveTo(cx-26*s,cy+10*s);
 ctx.arc(cx-16*s,cy+2*s,12*s,Math.PI*0.75,Math.PI*1.85);
 ctx.arc(cx,cy-4*s,15*s,Math.PI*1.1,Math.PI*1.9);
 ctx.arc(cx+17*s,cy+2*s,11*s,Math.PI*1.3,Math.PI*0.35);
 ctx.closePath();
}

function drawLineArt(ctx,id){
 ctx.fillStyle='#ffffff';
 ctx.fillRect(0,0,320,320);
 ctx.strokeStyle='#1e293b';
 ctx.lineWidth=3.6;
 ctx.lineCap='round';
 ctx.lineJoin='round';
 const c=(fn)=>{ctx.beginPath();fn();ctx.stroke()};

 if(id==='capy'){
  drawCloudPath(ctx,64,54,0.95);ctx.stroke();
  c(()=>{ctx.moveTo(0,268);ctx.quadraticCurveTo(160,256,320,268)});
  c(()=>{ctx.ellipse(160,224,66,52,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,228,38,34,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(116,272,20,12,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(204,272,20,12,0,0,Math.PI*2)});
  c(()=>{ctx.arc(110,94,16,0,Math.PI*2)});
  c(()=>{ctx.arc(110,95,8,0,Math.PI*2)});
  c(()=>{ctx.arc(210,94,16,0,Math.PI*2)});
  c(()=>{ctx.arc(210,95,8,0,Math.PI*2)});
  rrect(ctx,102,90,116,86,42);ctx.stroke();
  rrect(ctx,131,126,58,44,20);ctx.stroke();
  c(()=>{ctx.arc(117,145,10,0,Math.PI*2)});
  c(()=>{ctx.arc(203,145,10,0,Math.PI*2)});
  c(()=>{ctx.arc(160,68,21,0,Math.PI*2)});
  c(()=>{ctx.moveTo(160,47);ctx.lineTo(160,39)});
  c(()=>{ctx.ellipse(176,43,14,6,-0.38,0,Math.PI*2)});
  c(()=>{ctx.ellipse(146,45,11,5,0.35,0,Math.PI*2)});
  c(()=>{ctx.moveTo(118,112);ctx.quadraticCurveTo(125,108,132,112)});
  c(()=>{ctx.moveTo(188,112);ctx.quadraticCurveTo(195,108,202,112)});
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(125,123,5.5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(195,123,5.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();ctx.arc(123.5,121,2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(193.5,121,2,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.ellipse(149,140,3,4.2,-0.2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(171,140,3,4.2,0.2,0,Math.PI*2);ctx.fill();
  c(()=>{ctx.moveTo(148,154);ctx.quadraticCurveTo(154,162,160,154);ctx.quadraticCurveTo(166,162,172,154)});
  c(()=>{ctx.moveTo(266,266);ctx.lineTo(266,238)});
  c(()=>{ctx.arc(266,230,7,0,Math.PI*2)});
  [[266,217],[279,230],[266,243],[253,230]].forEach(([px,py])=>{c(()=>{ctx.arc(px,py,6,0,Math.PI*2)})});
 }else if(id==='paquito'){
  drawStarPath(ctx,58,58,18,8);ctx.stroke();
  drawStarPath(ctx,266,64,15,7);ctx.stroke();
  c(()=>{ctx.moveTo(0,272);ctx.lineTo(320,272)});
  c(()=>{ctx.ellipse(226,216,22,34,0.45,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,228,54,46,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,232,28,32,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(126,272,18,11,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(194,272,18,11,0,0,Math.PI*2)});
  rrect(ctx,124,180,72,12,6);ctx.stroke();
  c(()=>{ctx.arc(160,200,9,0,Math.PI*2)});
  c(()=>{ctx.moveTo(116,112);ctx.lineTo(64,60);ctx.lineTo(94,142);ctx.closePath()});
  c(()=>{ctx.moveTo(110,113);ctx.lineTo(78,80);ctx.lineTo(96,131);ctx.closePath()});
  c(()=>{ctx.moveTo(204,112);ctx.lineTo(256,60);ctx.lineTo(226,142);ctx.closePath()});
  c(()=>{ctx.moveTo(210,113);ctx.lineTo(242,80);ctx.lineTo(224,131);ctx.closePath()});
  c(()=>{ctx.arc(160,136,52,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,155,24,17,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(130,86);ctx.lineTo(130,54);ctx.lineTo(145,70);ctx.lineTo(160,48);ctx.lineTo(175,70);ctx.lineTo(190,54);ctx.lineTo(190,86);ctx.closePath()});
  [138,160,182].forEach(jx=>{c(()=>{ctx.arc(jx,77,4.5,0,Math.PI*2)})});
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(138,131,6.5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(182,131,6.5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();ctx.arc(136,129,2.2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(180,129,2.2,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.ellipse(160,146,6,4.5,0,0,Math.PI*2);ctx.fill();
  c(()=>{ctx.moveTo(148,158);ctx.quadraticCurveTo(160,167,172,158)});
 }else if(id==='unicorn'){
  drawCloudPath(ctx,68,56,0.9);ctx.stroke();
  drawStarPath(ctx,268,58,18,8);ctx.stroke();
  c(()=>{ctx.moveTo(0,276);ctx.lineTo(320,276)});
  [[112,226],[178,226]].forEach(([bx,by])=>{
   c(()=>{ctx.rect(bx,by,18,36)});
   c(()=>{ctx.rect(bx,by+36,18,14)});
  });
  c(()=>{ctx.ellipse(154,198,56,36,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(148,192);ctx.bezierCurveTo(142,184,132,190,132,198);ctx.bezierCurveTo(132,206,148,214,148,214);ctx.bezierCurveTo(148,214,164,206,164,198);ctx.bezierCurveTo(164,190,154,184,148,192)});
  c(()=>{ctx.moveTo(98,184);ctx.quadraticCurveTo(46,174,56,226);ctx.quadraticCurveTo(78,222,98,198);ctx.closePath()});
  c(()=>{ctx.moveTo(98,198);ctx.quadraticCurveTo(54,218,72,248);ctx.quadraticCurveTo(94,238,102,208);ctx.closePath()});
  c(()=>{ctx.ellipse(202,134,34,42,-0.22,0,Math.PI*2)});
  c(()=>{ctx.ellipse(226,144,20,16,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(182,96);ctx.lineTo(176,72);ctx.lineTo(192,90);ctx.closePath()});
  c(()=>{ctx.moveTo(194,90);ctx.lineTo(208,38);ctx.lineTo(214,90);ctx.closePath()});
  c(()=>{ctx.moveTo(198,74);ctx.lineTo(212,70)});
  c(()=>{ctx.moveTo(202,58);ctx.lineTo(210,55)});
  c(()=>{ctx.moveTo(182,92);ctx.quadraticCurveTo(148,96,154,122);ctx.quadraticCurveTo(174,118,184,104);ctx.closePath()});
  c(()=>{ctx.moveTo(178,114);ctx.quadraticCurveTo(142,122,150,148);ctx.quadraticCurveTo(172,142,182,126);ctx.closePath()});
  c(()=>{ctx.moveTo(176,136);ctx.quadraticCurveTo(144,146,156,170);ctx.quadraticCurveTo(176,162,182,148);ctx.closePath()});
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(206,125,5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();ctx.arc(204.5,123.5,1.8,0,Math.PI*2);ctx.fill();
  c(()=>{ctx.moveTo(200,120);ctx.lineTo(195,116);ctx.moveTo(204,118);ctx.lineTo(201,113)});
 }else if(id==='hamsters'){
  drawStarPath(ctx,54,56,16,7);ctx.stroke();
  drawStarPath(ctx,266,56,16,7);ctx.stroke();
  c(()=>{ctx.moveTo(0,274);ctx.lineTo(320,274)});
  c(()=>{ctx.moveTo(160,56);ctx.bezierCurveTo(140,28,104,44,104,74);ctx.bezierCurveTo(104,102,160,130,160,130);ctx.bezierCurveTo(160,130,216,102,216,74);ctx.bezierCurveTo(216,44,180,28,160,56)});
  c(()=>{ctx.moveTo(160,72);ctx.bezierCurveTo(150,58,132,66,132,80);ctx.bezierCurveTo(132,94,160,108,160,108);ctx.bezierCurveTo(160,108,188,94,188,80);ctx.bezierCurveTo(188,66,170,58,160,72)});
  [102,218].forEach((hx,idx)=>{
   [-24,24].forEach(ox=>{
    c(()=>{ctx.arc(hx+ox,152,14,0,Math.PI*2)});
    c(()=>{ctx.arc(hx+ox,152,7,0,Math.PI*2)});
   });
   c(()=>{ctx.ellipse(hx,232,38,40,0,0,Math.PI*2)});
   c(()=>{ctx.ellipse(hx,236,22,26,0,0,Math.PI*2)});
   c(()=>{ctx.ellipse(hx-16,271,12,7,0,0,Math.PI*2)});
   c(()=>{ctx.ellipse(hx+16,271,12,7,0,0,Math.PI*2)});
   c(()=>{ctx.ellipse(hx,180,38,32,0,0,Math.PI*2)});
   c(()=>{ctx.arc(hx-21,188,7,0,Math.PI*2)});
   c(()=>{ctx.arc(hx+21,188,7,0,Math.PI*2)});
   if(idx===1){
    c(()=>{ctx.moveTo(hx+14,148);ctx.lineTo(hx+4,141);ctx.lineTo(hx+4,155);ctx.closePath()});
    c(()=>{ctx.moveTo(hx+14,148);ctx.lineTo(hx+24,141);ctx.lineTo(hx+24,155);ctx.closePath()});
    c(()=>{ctx.arc(hx+14,148,4,0,Math.PI*2)});
   }
   ctx.fillStyle='#1e293b';
   ctx.beginPath();ctx.arc(hx-13,176,4.5,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.arc(hx+13,176,4.5,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#ffffff';
   ctx.beginPath();ctx.arc(hx-14.2,174.5,1.6,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.arc(hx+11.8,174.5,1.6,0,Math.PI*2);ctx.fill();
   c(()=>{ctx.arc(hx,184,3.5,0,Math.PI*2)});
   c(()=>{ctx.moveTo(hx-7,192);ctx.quadraticCurveTo(hx,198,hx+7,192)});
  });
 }else{
  drawCloudPath(ctx,54,48,0.85);ctx.stroke();
  drawCloudPath(ctx,266,48,0.85);ctx.stroke();
  c(()=>{ctx.moveTo(0,276);ctx.lineTo(320,276)});
  [146,130,114,98].forEach(rad=>{
   c(()=>{ctx.arc(160,206,rad,Math.PI,0)});
  });
  c(()=>{ctx.rect(122,148,76,128)});
  c(()=>{ctx.moveTo(114,148);ctx.lineTo(160,92);ctx.lineTo(206,148);ctx.closePath()});
  c(()=>{ctx.moveTo(160,92);ctx.lineTo(160,64)});
  c(()=>{ctx.moveTo(160,64);ctx.lineTo(186,72);ctx.lineTo(160,80);ctx.closePath()});
  c(()=>{ctx.arc(160,178,13,0,Math.PI*2)});
  [[74,184,98,140],[198,184,222,140]].forEach(([tx,ty,px,py])=>{
   c(()=>{ctx.rect(tx,ty,48,92)});
   c(()=>{ctx.moveTo(tx-6,ty);ctx.lineTo(px,py);ctx.lineTo(tx+54,ty);ctx.closePath()});
   c(()=>{ctx.moveTo(px,py);ctx.lineTo(px,py-20)});
   c(()=>{ctx.moveTo(px,py-20);ctx.lineTo(px+18,py-14);ctx.lineTo(px,py-8);ctx.closePath()});
   rrect(ctx,tx+16,ty+22,16,24,8);ctx.stroke();
  });
  c(()=>{ctx.arc(160,276,24,Math.PI,0);ctx.closePath()});
  c(()=>{ctx.moveTo(160,252);ctx.lineTo(160,276)});
 }
}

function pushPaintUndo(ctx){
 try{
  pt.undo.push(ctx.getImageData(0,0,320,320));
  if(pt.undo.length>6)pt.undo.shift();
 }catch(e){}
}

function hexToRgb(hex){
 const n=parseInt(hex.slice(1),16);
 return[(n>>16)&255,(n>>8)&255,n&255];
}

function floodFillAt(ctx,sx,sy,hex){
 const W=320,H=320;
 const img=ctx.getImageData(0,0,W,H);
 const d=img.data;
 const idx=(sy*W+sx)*4;
 const sr=d[idx],sg=d[idx+1],sb=d[idx+2];
 if(sr<65&&sg<65&&sb<65)return;
 const [fr,fg,fb]=hexToRgb(hex);
 if(Math.abs(sr-fr)<8&&Math.abs(sg-fg)<8&&Math.abs(sb-fb)<8)return;
 pushPaintUndo(ctx);
 const vis=new Uint8Array(W*H);
 const stack=[sx+sy*W];
 vis[sx+sy*W]=1;
 while(stack.length){
  const p=stack.pop();
  const pi=p*4;
  d[pi]=fr;d[pi+1]=fg;d[pi+2]=fb;d[pi+3]=255;
  const x=p%W,y=(p/W)|0;
  const nbs=[];
  if(x>0)nbs.push(p-1);
  if(x<W-1)nbs.push(p+1);
  if(y>0)nbs.push(p-W);
  if(y<H-1)nbs.push(p+W);
  for(let i=0;i<nbs.length;i++){
   const np=nbs[i];
   if(vis[np])continue;
   const ni=np*4;
   const r=d[ni],g=d[ni+1],b=d[ni+2];
   if(r<75&&g<75&&b<75)continue;
   if(Math.abs(r-sr)+Math.abs(g-sg)+Math.abs(b-sb)<85){
    vis[np]=1;
    stack.push(np);
   }
  }
 }
 ctx.putImageData(img,0,0);
}

function initPaintCanvas(reset){
 const cv=$('#pt-cv');if(!cv)return;
 const ctx=cv.getContext('2d');
 if(reset||!pt.undo.length){
  pt.undo=[];
  drawLineArt(ctx,pt.motiv);
 }else{
  ctx.putImageData(pt.undo[pt.undo.length-1],0,0);
 }
}

window.msPaintMotiv=function(m){pt.motiv=m;pt.undo=[];pt.msg='';render();initPaintCanvas(true)};
window.msPaintTool=function(t){pt.tool=t;render()};
window.msPaintCol=function(c){pt.col=c;if(pt.tool==='stamp')pt.tool='fill';render()};
window.msPaintStamp=function(s){pt.stamp=s;pt.tool='stamp';render()};
window.msPaintUndo=function(){
 const cv=$('#pt-cv');if(!cv||!pt.undo.length)return;
 const img=pt.undo.pop();
 cv.getContext('2d').putImageData(img,0,0);
};
window.msPaintClear=function(){pt.undo=[];pt.msg='';initPaintCanvas(true)};
window.msPaintDone=function(){
 const wm=safeWeek('paint');
 pt.msg='🎨 Vilket mästerverk!'+(wm?` ${wm}`:'');
 safeBurst();safeFanfare(1);render();
};

CUSTOM_VIEWS['paint']={
 render(){
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🎨 Capys Målarbok</h2>
   <div style="display:flex;gap:5px;overflow-x:auto;padding:4px 0 6px">
    ${PT_MOTIVS.map(m=>`<button style="padding:6px 10px;min-height:38px;font-size:14px;white-space:nowrap;${pt.motiv===m.id?'background:var(--acc);color:#fff':''}" onclick="msPaintMotiv('${m.id}')">${m.t}</button>`).join('')}
   </div>
   <div class="row" style="margin:4px 0 6px">
    <button style="${pt.tool==='fill'?'background:var(--pink);color:#fff':''};padding:7px;min-height:40px;font-size:15px" onclick="msPaintTool('fill')">🪣 Fyll fält</button>
    <button style="${pt.tool==='brush'?'background:var(--pink);color:#fff':''};padding:7px;min-height:40px;font-size:15px" onclick="msPaintTool('brush')">🖌️ Pensel</button>
    <button style="${pt.tool==='stamp'?'background:var(--pink);color:#fff':''};padding:7px;min-height:40px;font-size:15px" onclick="msPaintTool('stamp')">✨ Stämpel</button>
   </div>
   ${pt.tool==='stamp'?`<div class="row" style="margin:4px 0 6px">${['⭐','💖','🌸','✨','🌈','🦋'].map(st=>`<button style="padding:4px;min-height:38px;font-size:20px;${pt.stamp===st?'background:var(--sun)':''}" onclick="msPaintStamp('${st}')">${st}</button>`).join('')}</div>`:`<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:4px 0 8px">${PT_COLS.map(c=>`<button aria-label="Färg" onclick="msPaintCol('${c}')" style="background:${c};min-height:34px;padding:0;border-radius:10px;border:${pt.col===c?'3px solid #1e293b':'1.5px solid rgba(0,0,0,.18)'};transform:${pt.col===c?'scale(1.08)':'none'}"></button>`).join('')}</div>`}
   <div style="display:inline-block;border:3px solid var(--acc);border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.1)">
    <canvas id="pt-cv" width="320" height="320" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   <div class="row" style="margin-top:8px">
    <button style="background:var(--soft);font-size:15px;min-height:42px" onclick="msPaintUndo()">↩️ Ångra</button>
    <button style="background:var(--soft);font-size:15px;min-height:42px" onclick="msPaintClear()">🗑️ Nytt blad</button>
    <button class="big" style="font-size:15px;min-height:42px;padding:8px" onclick="msPaintDone()">✅ Klar!</button>
   </div>
   ${pt.msg?`<p style="color:var(--ok);font-weight:600;margin:8px 0 0">${pt.msg}</p>`:''}
  </div>`;
 },
 init(){
  initPaintCanvas(false);
  const cv=$('#pt-cv');if(!cv)return;
  const ctx=cv.getContext('2d');
  const pos=e=>{
   const t=e.touches&&e.touches[0]?e.touches[0]:e;
   const r=cv.getBoundingClientRect();
   return{
    x:Math.max(0,Math.min(319,Math.floor((t.clientX-r.left)/r.width*320))),
    y:Math.max(0,Math.min(319,Math.floor((t.clientY-r.top)/r.height*320)))
   };
  };
  const onDown=e=>{
   if(e.cancelable)e.preventDefault();
   const p=pos(e);
   if(pt.tool==='fill'){
    floodFillAt(ctx,p.x,p.y,pt.col);
    safeBeep(1);
   }else if(pt.tool==='stamp'){
    pushPaintUndo(ctx);
    ctx.font='26px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(pt.stamp,p.x,p.y);
    safeBeep(1);
   }else{
    pushPaintUndo(ctx);
    pt.drawing=true;pt.lx=p.x;pt.ly=p.y;
    ctx.fillStyle=pt.col;
    ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fill();
   }
  };
  const onMove=e=>{
   if(!pt.drawing||pt.tool!=='brush')return;
   if(e.cancelable)e.preventDefault();
   const p=pos(e);
   ctx.strokeStyle=pt.col;ctx.lineWidth=10;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(pt.lx,pt.ly);ctx.lineTo(p.x,p.y);ctx.stroke();
   pt.lx=p.x;pt.ly=p.y;
  };
  const onUp=()=>{pt.drawing=false};
  cv.addEventListener('touchstart',onDown,{passive:false});
  cv.addEventListener('touchmove',onMove,{passive:false});
  cv.addEventListener('touchend',onUp);
  cv.addEventListener('mousedown',onDown);
  cv.addEventListener('mousemove',onMove);
  window.addEventListener('mouseup',onUp);
  CLEANUPS.push(()=>{pt.drawing=false;window.removeEventListener('mouseup',onUp)});
 }
};
})();