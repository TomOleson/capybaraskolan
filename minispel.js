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
 const fur=variant===1?'#f4a261':'#fff8eb';
 const ear=variant===1?'#e08e45':'#d49a6a';
 const stroke=variant===1?'#9c562c':'#8c5830';
 [-0.58,0.58].forEach(ox=>{
  ctx.beginPath();ctx.arc(ox*r,-0.68*r,0.34*r,0,Math.PI*2);
  ctx.fillStyle=ear;ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=stroke;ctx.stroke();
  ctx.beginPath();ctx.arc(ox*r,-0.68*r,0.17*r,0,Math.PI*2);
  ctx.fillStyle='#fbcfe8';ctx.fill();
 });
 ctx.beginPath();ctx.ellipse(0,0,0.85*r,0.74*r,0,0,Math.PI*2);
 ctx.fillStyle=fur;ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle=stroke;ctx.stroke();
 if(variant===2){
  ctx.beginPath();ctx.arc(0.32*r,-0.22*r,0.36*r,0,Math.PI*2);
  ctx.fillStyle='#d49a6a';ctx.fill();
 }
 ctx.fillStyle='rgba(247,150,139,0.75)';
 ctx.beginPath();ctx.ellipse(-0.5*r,0.14*r,0.2*r,0.12*r,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.ellipse(0.5*r,0.14*r,0.2*r,0.12*r,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#1e1b4b';
 ctx.beginPath();ctx.arc(-0.32*r,-0.1*r,0.14*r,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(0.32*r,-0.1*r,0.14*r,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#fff';
 ctx.beginPath();ctx.arc(-0.28*r,-0.15*r,0.05*r,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(0.36*r,-0.15*r,0.05*r,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#ec4899';
 ctx.beginPath();ctx.ellipse(0,0.08*r,0.12*r,0.08*r,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.moveTo(-0.18*r,0.24*r);ctx.quadraticCurveTo(0,0.38*r,0.18*r,0.24*r);
 ctx.strokeStyle='#1e1b4b';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.stroke();
 ctx.restore();
}

function drawMazeCanvas(){
 const cv=$('#mz-cv');if(!cv)return;
 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 const cw=W/mz.cols,ch=H/mz.rows;
 ctx.clearRect(0,0,W,H);
 ctx.fillStyle='#fefae0';
 ctx.fillRect(0,0,W,H);
 for(let y=0;y<mz.rows;y++){
  for(let x=0;x<mz.cols;x++){
   if(mz.grid[y][x]===1){
    ctx.fillStyle='#52b788';
    ctx.fillRect(x*cw,y*ch,cw+0.6,ch+0.6);
    ctx.fillStyle='#40916c';
    ctx.fillRect(x*cw+2,y*ch+ch-5,cw-4,4);
   }else{
    ctx.strokeStyle='rgba(212,163,115,0.22)';
    ctx.lineWidth=1;
    ctx.strokeRect(x*cw,y*ch,cw,ch);
   }
  }
 }
 const seedCell=mz.path.length<3?{x:Math.floor(mz.cols/2),y:Math.floor(mz.rows/2)}:null;
 if(seedCell&&mz.grid[seedCell.y]&&mz.grid[seedCell.y][seedCell.x]===0){
  ctx.font=Math.floor(cw*0.5)+'px sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('🌻',(seedCell.x+0.5)*cw,(seedCell.y+0.5)*ch);
 }
 if(mz.path.length>0){
  ctx.save();
  ctx.beginPath();
  mz.path.forEach((p,idx)=>{
   const px=(p.x+0.5)*cw,py=(p.y+0.5)*ch;
   if(idx===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
  });
  ctx.strokeStyle='#ff85ad';
  ctx.lineWidth=Math.max(8,cw*0.36);
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.stroke();
  ctx.strokeStyle='#fff0f6';
  ctx.lineWidth=Math.max(3,cw*0.12);
  ctx.stroke();
  ctx.restore();
 }
 const gx=(mz.goal.x+0.5)*cw,gy=(mz.goal.y+0.5)*ch;
 drawMiniHamster(ctx,gx,gy,cw*0.42,2);
 ctx.font=Math.floor(cw*0.38)+'px sans-serif';
 ctx.textAlign='center';
 ctx.fillText('💖',gx,gy-cw*0.42);
 const cur=mz.path[mz.path.length-1]||{x:1,y:1};
 drawMiniHamster(ctx,(cur.x+0.5)*cw,(cur.y+0.5)*ch,cw*0.44,1);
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
   <div style="display:inline-block;border:4px solid #40916c;border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.12)">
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
 let kind='mandarin',ico='🍊',pts=10;
 if(roll<0.16){kind='crab';ico='🦀';pts=0}
 else if(roll<0.24){kind='star';ico='⭐';pts=25}
 else if(roll<0.46){kind='berry';ico='🍓';pts=15}
 ct.items.push({x:28+rnd(264),y:-24,vy:125+Math.min(115,ct.score*0.45)+rnd(35),kind,ico,pts,r:20});
}

function addCatchSpark(x,y,txt,col){
 ct.sparks.push({x,y,txt,col,life:1});
}

function drawCatchPlayer(ctx,x,y){
 ctx.save();
 ctx.translate(x,y);
 const av=typeof S!=='undefined'?S.av:'capy';
 ctx.fillStyle=av==='horse'?'#9c562c':av==='paquito'?'#f3ba7a':'#c98e52';
 ctx.beginPath();ctx.ellipse(0,8,24,18,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(0,-12,18,0,Math.PI*2);ctx.fill();
 if(av==='paquito'){
  ctx.beginPath();ctx.moveTo(-14,-22);ctx.lineTo(-24,-38);ctx.lineTo(-4,-28);ctx.fill();
  ctx.beginPath();ctx.moveTo(14,-22);ctx.lineTo(24,-38);ctx.lineTo(4,-28);ctx.fill();
 }else{
  ctx.fillStyle='#784820';
  ctx.beginPath();ctx.arc(-13,-26,5.5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(13,-26,5.5,0,Math.PI*2);ctx.fill();
 }
 ctx.fillStyle='#231810';
 ctx.beginPath();ctx.arc(-7,-14,2.6,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(7,-14,2.6,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#784820';
 ctx.beginPath();ctx.ellipse(0,-7,7,5,0,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#e09f3e';
 ctx.strokeStyle='#78350f';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(-26,4);ctx.lineTo(26,4);ctx.lineTo(20,22);ctx.lineTo(-20,22);ctx.closePath();
 ctx.fill();ctx.stroke();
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
  if(Math.abs(it.x-ct.px)<34&&Math.abs(it.y-330)<26){
   if(it.kind==='crab'){
    ct.lives--;
    safeBeep(0);
    addCatchSpark(it.x,310,'Aj! 🦀','#ef4444');
    ct.items.splice(i,1);
    if(ct.lives<=0){finishCatch();return}
    continue;
   }
   if(it.kind==='num'){
    if(it.ok){
     ct.score+=15;
     safeBeep(1);
     addCatchSpark(it.x,310,'+15 🌟','#2e9e5b');
     ct.items=[];
     newCatchMath();
     break;
    }else{
     ct.lives--;
     safeBeep(0);
     addCatchSpark(it.x,310,`Inte ${it.val}`,'#ef4444');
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
    addCatchSpark(it.x,305,'+1 ⭐!','#f59e0b');
   }else{
    addCatchSpark(it.x,310,`+${it.pts}`,'#2e9e5b');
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
 const grad=ctx.createLinearGradient(0,0,0,H);
 if(sc==='space'){grad.addColorStop(0,'#0f172a');grad.addColorStop(1,'#312e81')}
 else if(sc==='beach'){grad.addColorStop(0,'#8ce0ff');grad.addColorStop(1,'#ffe89e')}
 else if(sc==='meadow'){grad.addColorStop(0,'#9ee4ff');grad.addColorStop(1,'#7fd685')}
 else{grad.addColorStop(0,'#bce3ff');grad.addColorStop(1,'#ffffff')}
 ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);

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
  ctx.beginPath();ctx.roundRect?ctx.roundRect(75,38,170,34,12):ctx.fillRect(75,38,170,34);ctx.fill();
  ctx.fillStyle='#4a3600';ctx.font='600 19px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText(ct.mathQ.q,160,61);
 }

 ct.items.forEach(it=>{
  if(it.kind==='num'){
   ctx.beginPath();ctx.arc(it.x,it.y,22,0,Math.PI*2);
   ctx.fillStyle='#ff9f1c';ctx.fill();
   ctx.lineWidth=2.5;ctx.strokeStyle='#d97706';ctx.stroke();
   ctx.fillStyle='#fff';ctx.font='600 19px Fredoka, sans-serif';
   ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(String(it.val),it.x,it.y+1);
  }else{
   ctx.font='30px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(it.ico,it.x,it.y);
  }
 });

 drawCatchPlayer(ctx,ct.px,332);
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

function drawLineArt(ctx,id){
 ctx.fillStyle='#ffffff';
 ctx.fillRect(0,0,320,320);
 ctx.strokeStyle='#1e293b';
 ctx.lineWidth=3.5;
 ctx.lineCap='round';
 ctx.lineJoin='round';
 const c=(fn)=>{ctx.beginPath();fn();ctx.stroke()};

 if(id==='capy'){
  c(()=>{ctx.moveTo(0,265);ctx.quadraticCurveTo(160,252,320,265)});
  c(()=>{ctx.ellipse(160,225,68,54,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(115,274,20,12,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(205,274,20,12,0,0,Math.PI*2)});
  c(()=>{ctx.arc(112,96,15,0,Math.PI*2)});
  c(()=>{ctx.arc(208,96,15,0,Math.PI*2)});
  c(()=>{ctx.roundRect?ctx.roundRect(104,92,112,86,40):ctx.rect(104,92,112,86)});
  c(()=>{ctx.roundRect?ctx.roundRect(132,126,56,44,20):ctx.rect(132,126,56,44)});
  c(()=>{ctx.arc(118,144,10,0,Math.PI*2)});
  c(()=>{ctx.arc(202,144,10,0,Math.PI*2)});
  c(()=>{ctx.arc(160,72,22,0,Math.PI*2)});
  c(()=>{ctx.ellipse(176,50,14,6,-0.4,0,Math.PI*2)});
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(124,124,5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(196,124,5,0,Math.PI*2);ctx.fill();
  c(()=>{ctx.moveTo(160,144);ctx.lineTo(160,154);ctx.moveTo(148,154);ctx.quadraticCurveTo(154,162,160,154);ctx.quadraticCurveTo(166,162,172,154)});
 }else if(id==='paquito'){
  c(()=>{ctx.moveTo(0,270);ctx.lineTo(320,270)});
  c(()=>{ctx.ellipse(226,216,22,34,0.5,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,228,54,48,0,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,224,28,34,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(116,112);ctx.lineTo(66,64);ctx.lineTo(94,142);ctx.closePath()});
  c(()=>{ctx.moveTo(204,112);ctx.lineTo(254,64);ctx.lineTo(226,142);ctx.closePath()});
  c(()=>{ctx.arc(160,136,52,0,Math.PI*2)});
  c(()=>{ctx.ellipse(160,154,24,17,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(132,86);ctx.lineTo(132,58);ctx.lineTo(146,72);ctx.lineTo(160,52);ctx.lineTo(174,72);ctx.lineTo(188,58);ctx.lineTo(188,86);ctx.closePath()});
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(138,132,6,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(182,132,6,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(160,146,5,0,Math.PI*2);ctx.fill();
 }else if(id==='unicorn'){
  c(()=>{ctx.moveTo(0,276);ctx.lineTo(320,276)});
  c(()=>{ctx.rect(112,226,18,50)});
  c(()=>{ctx.rect(176,226,18,50)});
  c(()=>{ctx.ellipse(154,198,56,36,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(98,186);ctx.quadraticCurveTo(52,180,64,236);ctx.quadraticCurveTo(88,236,98,204)});
  c(()=>{ctx.ellipse(202,132,34,42,-0.25,0,Math.PI*2)});
  c(()=>{ctx.ellipse(224,142,20,16,0,0,Math.PI*2)});
  c(()=>{ctx.moveTo(192,92);ctx.lineTo(206,42);ctx.lineTo(212,92);ctx.closePath()});
  c(()=>{ctx.moveTo(180,96);ctx.quadraticCurveTo(146,116,162,164);ctx.quadraticCurveTo(182,154,182,126)});
  c(()=>{ctx.moveTo(74,56);ctx.lineTo(80,72);ctx.lineTo(96,72);ctx.lineTo(83,82);ctx.lineTo(88,98);ctx.lineTo(74,88);ctx.lineTo(60,98);ctx.lineTo(65,82);ctx.lineTo(52,72);ctx.lineTo(68,72);ctx.closePath()});
  ctx.fillStyle='#1e293b';
  ctx.beginPath();ctx.arc(204,124,4.5,0,Math.PI*2);ctx.fill();
 }else if(id==='hamsters'){
  c(()=>{ctx.moveTo(0,274);ctx.lineTo(320,274)});
  c(()=>{ctx.moveTo(160,64);ctx.bezierCurveTo(142,38,108,52,108,80);ctx.bezierCurveTo(108,106,160,132,160,132);ctx.bezierCurveTo(160,132,212,106,212,80);ctx.bezierCurveTo(212,52,178,38,160,64)});
  [104,216].forEach(hx=>{
   c(()=>{ctx.arc(hx-24,154,13,0,Math.PI*2)});
   c(()=>{ctx.arc(hx+24,154,13,0,Math.PI*2)});
   c(()=>{ctx.ellipse(hx,232,38,42,0,0,Math.PI*2)});
   c(()=>{ctx.ellipse(hx,180,38,32,0,0,Math.PI*2)});
   ctx.fillStyle='#1e293b';
   ctx.beginPath();ctx.arc(hx-13,176,4,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.arc(hx+13,176,4,0,Math.PI*2);ctx.fill();
  });
 }else{
  c(()=>{ctx.moveTo(0,276);ctx.lineTo(320,276)});
  [145,128,111,94].forEach(rad=>{
   c(()=>{ctx.arc(160,210,rad,Math.PI,0)});
  });
  c(()=>{ctx.rect(122,150,76,126)});
  c(()=>{ctx.moveTo(114,150);ctx.lineTo(160,96);ctx.lineTo(206,150);ctx.closePath()});
  c(()=>{ctx.rect(74,184,48,92)});
  c(()=>{ctx.moveTo(68,184);ctx.lineTo(98,142);ctx.lineTo(128,184);ctx.closePath()});
  c(()=>{ctx.rect(198,184,48,92)});
  c(()=>{ctx.moveTo(192,184);ctx.lineTo(222,142);ctx.lineTo(252,184);ctx.closePath()});
  c(()=>{ctx.arc(160,276,22,Math.PI,0);ctx.closePath()});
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