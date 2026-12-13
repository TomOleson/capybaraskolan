(function(){
const M=window.MS||{};
const safeSave=M.safeSave||(()=>{if(typeof save==='function')save()});
const safeBurst=M.safeBurst||(()=>{if(typeof burst==='function')burst()});
const safeFanfare=M.safeFanfare||(b=>{if(typeof fanfare==='function')fanfare(b)});
const safeBeep=M.safeBeep||(ok=>{if(typeof beep==='function')beep(ok)});
const safeWeek=M.safeWeek||(k=>typeof weekInc==='function'?weekInc(k):'');
const rrect=M.rrect||((ctx,x,y,w,h,r)=>{ctx.beginPath();ctx.rect(x,y,w,h)});

if(!GAMES.some(g=>g.k==='snake')){
 GAMES.push({k:'snake',t:'🐍 Capy-Snake',fn:"go('snake')"});
}

const SN_COLS=13,SN_ROWS=13;
let sn={running:false,over:false,mode:'fruit',wrap:true,score:0,lives:3,starsWon:0,body:[],prevBody:[],dir:{x:1,y:0},q:[],foods:[],sparks:[],raf:0,lastT:0,accT:0,stepSec:0.24,mathQ:null,endMsg:''};

function getSnakeHi(mode){
 if(typeof S==='undefined')return 0;
 return mode==='math'?(S.snakeHiMath||0):(S.snakeHiFruit||0);
}
function setSnakeHi(mode,val){
 if(typeof S==='undefined')return;
 if(mode==='math')S.snakeHiMath=val;
 else S.snakeHiFruit=val;
}

function newSnakeMath(){
 const kind=rnd(3);
 let a=1+rnd(9),b=1+rnd(9),ans=0,q='';
 if(kind===0){ans=a+b;q=`${a} + ${b} = ?`}
 else if(kind===1){if(a<b)[a,b]=[b,a];ans=a-b;q=`${a} − ${b} = ?`}
 else{a=1+rnd(5);b=2+rnd(5);ans=a*b;q=`${a} · ${b} = ?`}
 const d1=ans+(rnd(2)?1:-1)*(1+rnd(3));
 let d2=ans+(rnd(2)?2:-2)*(1+rnd(2));
 if(d2===d1||d2===ans||d2<0)d2=ans+4;
 sn.mathQ={q,a:ans,opts:shuf([ans,Math.max(0,d1),d2])};
}

function freeSnakeCells(){
 const occ=new Set();
 sn.body.forEach(p=>occ.add(p.x+','+p.y));
 sn.foods.forEach(f=>occ.add(f.x+','+f.y));
 const free=[];
 for(let y=0;y<SN_ROWS;y++){
  for(let x=0;x<SN_COLS;x++){
   if(!occ.has(x+','+y))free.push({x,y});
  }
 }
 return free;
}

function spawnSnakeFoods(){
 sn.foods=[];
 const free=shuf(freeSnakeCells());
 if(!free.length)return;
 if(sn.mode==='math'&&sn.mathQ){
  sn.mathQ.opts.forEach((val,idx)=>{
   const c=free[idx];
   if(c)sn.foods.push({x:c.x,y:c.y,kind:'num',val,ok:val===sn.mathQ.a});
  });
  return;
 }
 const c0=free[0];
 const roll=Math.random();
 const mainKind=roll<0.2?'star':roll<0.45?'berry':'mandarin';
 const mainPts=mainKind==='star'?25:mainKind==='berry'?15:10;
 sn.foods.push({x:c0.x,y:c0.y,kind:mainKind,pts:mainPts});
 if(free.length>3&&Math.random()<0.45){
  const c1=free[1];
  sn.foods.push({x:c1.x,y:c1.y,kind:'mandarin',pts:10});
 }
}

function resetSnake(){
 cancelAnimationFrame(sn.raf);
 sn.running=true;sn.over=false;sn.score=0;sn.lives=3;sn.starsWon=0;
 sn.body=[{x:5,y:6,seg:'mandarin'},{x:4,y:6,seg:'berry'},{x:3,y:6,seg:'mandarin'}];
 sn.prevBody=sn.body.map(p=>({x:p.x,y:p.y}));
 sn.dir={x:1,y:0};sn.q=[];sn.foods=[];sn.sparks=[];sn.lastT=0;sn.accT=0;sn.stepSec=0.24;sn.endMsg='';
 if(sn.mode==='math')newSnakeMath();
 spawnSnakeFoods();
}

function addSnakeSpark(gx,gy,txt,col){
 const cw=312/SN_COLS;
 sn.sparks.push({x:(gx+0.5)*cw,y:(gy+0.3)*cw,txt,col,life:1});
}

function drawSnakeHead(ctx,cx,cy,r,dir){
 ctx.save();
 ctx.translate(cx,cy);
 const av=typeof S!=='undefined'?S.av:'capy';
 const lx=dir.x*1.6,ly=dir.y*1.6;

 ctx.strokeStyle='#fb7185';ctx.lineWidth=2.2;ctx.lineCap='round';
 ctx.beginPath();
 ctx.moveTo(dir.x*r*0.75,dir.y*r*0.75);
 ctx.lineTo(dir.x*r*1.28,dir.y*r*1.28);
 ctx.stroke();

 if(av==='paquito'){
  [-1,1].forEach(s=>{
   ctx.fillStyle='#c97a32';ctx.strokeStyle='#783f12';ctx.lineWidth=1.4;
   ctx.beginPath();ctx.moveTo(s*0.4*r,-0.4*r);ctx.lineTo(s*0.95*r,-1.05*r);ctx.lineTo(s*0.85*r,-0.2*r);ctx.closePath();ctx.fill();ctx.stroke();
  });
  ctx.fillStyle='#f3ba7a';ctx.strokeStyle='#783f12';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.arc(0,0,r*0.88,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff7ed';
  ctx.beginPath();ctx.ellipse(lx,0.22*r+ly,0.42*r,0.32*r,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#231810';
  ctx.beginPath();ctx.arc(lx,0.12*r+ly,0.16*r,0,Math.PI*2);ctx.fill();
 }else if(av==='horse'){
  [-1,1].forEach(s=>{
   ctx.fillStyle='#7c3f1b';ctx.strokeStyle='#4a2511';ctx.lineWidth=1.4;
   ctx.beginPath();ctx.moveTo(s*0.35*r,-0.45*r);ctx.lineTo(s*0.62*r,-1.0*r);ctx.lineTo(s*0.78*r,-0.35*r);ctx.closePath();ctx.fill();ctx.stroke();
  });
  ctx.fillStyle='#a85d32';ctx.strokeStyle='#4a2511';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.arc(0,0,r*0.88,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#4a2511';
  ctx.beginPath();ctx.arc(0,-0.55*r,0.42*r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#ffd166';
  ctx.beginPath();ctx.arc(0.25*r,-0.6*r,0.16*r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#eab686';
  ctx.beginPath();ctx.ellipse(lx,0.25*r+ly,0.46*r,0.32*r,0,0,Math.PI*2);ctx.fill();
 }else{
  [-0.58,0.58].forEach(ex=>{
   ctx.fillStyle='#6e411d';ctx.strokeStyle='#4a280e';ctx.lineWidth=1.4;
   ctx.beginPath();ctx.arc(ex*r,-0.66*r,0.26*r,0,Math.PI*2);ctx.fill();ctx.stroke();
  });
  ctx.fillStyle='#d9a066';ctx.strokeStyle='#5e3616';ctx.lineWidth=1.6;
  rrect(ctx,-0.88*r,-0.82*r,1.76*r,1.64*r,0.68*r);ctx.fill();ctx.stroke();
  ctx.fillStyle='#7c4a21';
  rrect(ctx,-0.46*r+lx,-0.12*r+ly,0.92*r,0.62*r,0.3*r);ctx.fill();
  ctx.fillStyle='#ff9f1c';ctx.strokeStyle='#c2410c';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.arc(0,-0.92*r,0.3*r,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2e9e5b';
  ctx.beginPath();ctx.ellipse(0.22*r,-1.18*r,0.24*r,0.11*r,-0.35,0,Math.PI*2);ctx.fill();
 }

 [-0.36,0.36].forEach(ex=>{
  ctx.fillStyle='#1e140c';
  ctx.beginPath();ctx.arc(ex*r+lx,-0.22*r+ly,0.16*r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath();ctx.arc((ex-0.05)*r+lx,-0.28*r+ly,0.065*r,0,Math.PI*2);ctx.fill();
 });

 ctx.restore();
}

function drawSnakeSegAt(ctx,gx,gy,cw,ch,ratio,segType){
 const cx=(gx+0.5)*cw,cy=(gy+0.5)*ch;
 ctx.save();
 ctx.translate(cx,cy);
 ctx.scale(ratio,ratio);
 if(segType==='star'){
  ctx.fillStyle='#ffd166';ctx.strokeStyle='#d97706';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.arc(0,0,cw*0.41,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fffbeb';ctx.beginPath();ctx.arc(-2,-2,3,0,Math.PI*2);ctx.fill();
 }else if(segType==='berry'){
  ctx.fillStyle='#fb7185';ctx.strokeStyle='#be123c';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.arc(0,0,cw*0.41,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fecdd3';ctx.beginPath();ctx.arc(-2,-2,2.5,0,Math.PI*2);ctx.fill();
 }else{
  ctx.fillStyle='#ff9f1c';ctx.strokeStyle='#c2410c';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.arc(0,0,cw*0.42,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fed7aa';ctx.beginPath();ctx.arc(-2,-2,2.8,0,Math.PI*2);ctx.fill();
 }
 ctx.restore();
}

function drawSnakeCanvas(ts,interp){
 const cv=$('#sn-cv');if(!cv)return;
 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 const cw=W/SN_COLS,ch=H/SN_ROWS;
 const sc=typeof S!=='undefined'?S.scene:'winter';
 const t=sn.over?1:Math.max(0,Math.min(1,interp===undefined?1:interp));

 for(let y=0;y<SN_ROWS;y++){
  for(let x=0;x<SN_COLS;x++){
   const even=(x+y)%2===0;
   if(sc==='space')ctx.fillStyle=even?'#1e1b4b':'#252159';
   else if(sc==='beach')ctx.fillStyle=even?'#fef3c7':'#fde68a';
   else if(sc==='meadow')ctx.fillStyle=even?'#bbf7d0':'#a7f3d0';
   else ctx.fillStyle=even?'#e0f2fe':'#f0f9ff';
   ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
  }
 }

 if(sc==='space'){
  ctx.fillStyle='rgba(254,240,138,0.55)';
  [[1,1],[11,2],[2,10],[10,11],[6,1]].forEach(([gx,gy],i)=>{
   const r=1.5+Math.sin((ts||0)*0.004+i)*0.7;
   ctx.beginPath();ctx.arc((gx+0.5)*cw,(gy+0.5)*ch,Math.max(0.8,r),0,Math.PI*2);ctx.fill();
  });
 }else if(sc==='meadow'){
  [[1,1,'#ff85ad'],[11,2,'#ffd166'],[2,11,'#ff85ad'],[10,10,'#ffffff']].forEach(([gx,gy,col])=>{
   ctx.fillStyle=col;ctx.beginPath();ctx.arc((gx+0.5)*cw,(gy+0.5)*ch,3,0,Math.PI*2);ctx.fill();
  });
 }

 // Portal-markering längs kanterna när "Genom väggar" är aktivt
 if(sn.wrap){
  ctx.save();
  ctx.strokeStyle=sc==='space'?'rgba(129,140,248,0.55)':'rgba(47,143,131,0.45)';
  ctx.lineWidth=3;
  ctx.setLineDash([8,8]);
  ctx.strokeRect(1.5,1.5,W-3,H-3);
  ctx.restore();
 }

 sn.foods.forEach(f=>{
  ctx.save();
  ctx.translate((f.x+0.5)*cw,(f.y+0.5)*ch);
  ctx.scale(0.62,0.62);
  if(M.drawItemArt)M.drawItemArt(ctx,{x:0,y:0,kind:f.kind,val:f.val});
  ctx.restore();
 });

 // Svanssegment med mjuk 60fps-interpolering (inkl. genom väggar)
 for(let i=sn.body.length-1;i>=1;i--){
  const cur=sn.body[i];
  const prev=sn.prevBody[i]||cur;
  const ratio=1-(i/(sn.body.length+2))*0.36;
  const dx=cur.x-prev.x,dy=cur.y-prev.y;
  if(Math.abs(dx)>1||Math.abs(dy)>1){
   const sx=dx>1?-1:dx<-1?1:dx;
   const sy=dy>1?-1:dy<-1?1:dy;
   drawSnakeSegAt(ctx,prev.x+sx*t,prev.y+sy*t,cw,ch,ratio,cur.seg);
   drawSnakeSegAt(ctx,cur.x-sx*(1-t),cur.y-sy*(1-t),cw,ch,ratio,cur.seg);
  }else{
   drawSnakeSegAt(ctx,prev.x+dx*t,prev.y+dy*t,cw,ch,ratio,cur.seg);
  }
 }

 // Huvudet med mjuk 60fps-interpolering
 if(sn.body.length){
  const cur=sn.body[0];
  const prev=sn.prevBody[0]||cur;
  const dx=cur.x-prev.x,dy=cur.y-prev.y;
  if(Math.abs(dx)>1||Math.abs(dy)>1){
   const sx=dx>1?-1:dx<-1?1:dx;
   const sy=dy>1?-1:dy<-1?1:dy;
   drawSnakeHead(ctx,(prev.x+sx*t+0.5)*cw,(prev.y+sy*t+0.5)*ch,cw*0.5,sn.dir);
   drawSnakeHead(ctx,(cur.x-sx*(1-t)+0.5)*cw,(cur.y-sy*(1-t)+0.5)*ch,cw*0.5,sn.dir);
  }else{
   drawSnakeHead(ctx,(prev.x+dx*t+0.5)*cw,(prev.y+dy*t+0.5)*ch,cw*0.5,sn.dir);
  }
 }

 sn.sparks.forEach(sp=>{
  ctx.save();
  ctx.globalAlpha=Math.max(0,sp.life);
  ctx.fillStyle=sp.col;ctx.font='600 16px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText(sp.txt,sp.x,sp.y);
  ctx.restore();
 });
}

function stepSnake(){
 sn.prevBody=sn.body.map(p=>({x:p.x,y:p.y}));
 if(sn.q.length){
  const nxt=sn.q.shift();
  if(nxt.x!==-sn.dir.x||nxt.y!==-sn.dir.y)sn.dir=nxt;
 }
 const head=sn.body[0];
 let nx=head.x+sn.dir.x,ny=head.y+sn.dir.y;

 if(sn.wrap){
  nx=(nx+SN_COLS)%SN_COLS;
  ny=(ny+SN_ROWS)%SN_ROWS;
 }else if(nx<0||ny<0||nx>=SN_COLS||ny>=SN_ROWS){
  finishSnake();
  return;
 }

 const foodIdx=sn.foods.findIndex(f=>f.x===nx&&f.y===ny);
 const food=foodIdx>=0?sn.foods[foodIdx]:null;
 const willGrow=food&&(food.kind!=='num'||food.ok);

 const checkLen=willGrow?sn.body.length:sn.body.length-1;
 for(let i=0;i<checkLen;i++){
  if(sn.body[i].x===nx&&sn.body[i].y===ny){
   finishSnake();
   return;
  }
 }

 const segType=food?(food.kind==='star'?'star':food.kind==='berry'?'berry':'mandarin'):'mandarin';
 sn.body.unshift({x:nx,y:ny,seg:segType});
 if(!willGrow)sn.body.pop();

 if(food){
  if(food.kind==='num'){
   if(food.ok){
    sn.score+=15;
    safeBeep(1);
    addSnakeSpark(nx,ny,'+15 🌟','#2e9e5b');
    newSnakeMath();
    spawnSnakeFoods();
   }else{
    sn.lives--;
    safeBeep(0);
    addSnakeSpark(nx,ny,`Inte ${food.val}`,'#ef4444');
    sn.foods.splice(foodIdx,1);
    if(sn.lives<=0){finishSnake();return}
   }
  }else{
   sn.score+=food.pts;
   if(food.kind==='star'&&sn.starsWon<2){
    sn.starsWon++;
    S.stars=(S.stars||0)+1;
    safeSave();
    addSnakeSpark(nx,ny,'+1 ⭐!','#f59e0b');
   }else{
    addSnakeSpark(nx,ny,`+${food.pts}`,'#2e9e5b');
   }
   safeBeep(1);
   sn.foods.splice(foodIdx,1);
   if(!sn.foods.length)spawnSnakeFoods();
  }
 }
}

function snakeLoop(ts){
 if(!sn.running)return;
 const cv=$('#sn-cv');
 if(!cv){sn.running=false;return}
 const dt=sn.lastT?Math.min(0.08,(ts-sn.lastT)/1000):0.016;
 sn.lastT=ts;
 sn.accT+=dt;

 sn.stepSec=Math.max(0.135,0.24-sn.score*0.0005);
 while(sn.accT>=sn.stepSec&&sn.running){
  sn.accT-=sn.stepSec;
  stepSnake();
 }

 for(let i=sn.sparks.length-1;i>=0;i--){
  sn.sparks[i].y-=28*dt;
  sn.sparks[i].life-=dt*1.4;
  if(sn.sparks[i].life<=0)sn.sparks.splice(i,1);
 }

 if(sn.running){
  drawSnakeCanvas(ts,sn.accT/sn.stepSec);
  sn.raf=requestAnimationFrame(snakeLoop);
 }
}

function finishSnake(){
 sn.running=false;sn.over=true;
 cancelAnimationFrame(sn.raf);
 drawSnakeCanvas(0,1);
 const prevHi=getSnakeHi(sn.mode);
 const isNew=sn.score>prevHi;
 if(isNew)setSnakeHi(sn.mode,sn.score);
 const modeName=sn.mode==='math'?'Matte-Snake':'Frukt-Snake';
 const wm=sn.score>=30?safeWeek('snake'):'';
 sn.endMsg=(isNew&&sn.score>0?`🏆 Nytt rekord i ${modeName}! `:'Bra slingrat! ')+`Du fick ${sn.score} poäng`+(sn.starsWon?` och ${sn.starsWon} ⭐`:'')+'!'+(wm?` ${wm}`:'');
 safeSave();
 if(sn.score>=50){safeBurst();safeFanfare(1)}
 render();
}

window.msSnakeDir=function(dx,dy){
 if(!sn.running)return;
 const last=sn.q.length?sn.q[sn.q.length-1]:sn.dir;
 if((dx===last.x&&dy===last.y)||(dx===-last.x&&dy===-last.y))return;
 if(sn.q.length<2)sn.q.push({x:dx,y:dy});
};
window.msSnakeBtn=function(e,dx,dy){
 if(e&&e.cancelable)e.preventDefault();
 window.msSnakeDir(dx,dy);
};
window.msSnakeWrap=function(){
 sn.wrap=!sn.wrap;
 if(sn.over){resetSnake()}
 render();
};
window.msSnakeMode=function(m){sn.mode=m;resetSnake();render()};
window.msSnakeStart=function(){resetSnake();render()};

CUSTOM_VIEWS['snake']={
 render(){
  if(!sn.running&&!sn.over)resetSnake();
  const hiFruit=getSnakeHi('fruit'),hiMath=getSnakeHi('math');
  const curHi=Math.max(getSnakeHi(sn.mode),sn.score);
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🐍 Capy-Snake</h2>
   <div class="row" style="margin:6px 0 6px">
    <button style="${sn.mode==='fruit'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msSnakeMode('fruit')">🍊 Frukt-Snake<br><span style="font-size:12px;opacity:.9">🏆 ${hiFruit} p</span></button>
    <button style="${sn.mode==='math'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msSnakeMode('math')">🔢 Matte-Snake<br><span style="font-size:12px;opacity:.9">🏆 ${hiMath} p</span></button>
   </div>
   <div style="margin-bottom:8px">
    <button style="width:100%;padding:6px 10px;min-height:38px;font-size:14px;font-weight:600;${sn.wrap?'background:var(--pink);color:#fff':'background:var(--soft)'}" onclick="msSnakeWrap()">${sn.wrap?'🌀 Genom väggar (Snake 2-läge): PÅ':'🧱 Klassiska väggar: PÅ (tryck för att gå igenom)'}</button>
   </div>
   <div style="display:flex;justify-content:space-between;align-items:center;max-width:318px;margin:0 auto 6px;font-weight:600;font-size:16px">
    <span>Poäng: ${sn.score}</span>
    <span>🏆 ${curHi} p</span>
    <span>${sn.mode==='math'?'❤️'.repeat(Math.max(0,sn.lives)):'🐍 '+(sn.body.length)}</span>
   </div>
   ${sn.mode==='math'&&sn.mathQ?`<div style="background:var(--sun);color:#4a3600;font-weight:600;font-size:20px;border-radius:14px;padding:5px 12px;max-width:240px;margin:0 auto 8px;box-shadow:0 3px 0 #d4a024">${sn.mathQ.q}</div>`:''}
   <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.1)">
    <canvas id="sn-cv" width="312" height="312" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   ${sn.over?`<div style="margin-top:10px;font-size:18px;font-weight:600">${sn.endMsg}</div><button class="big" style="width:100%;margin-top:8px" onclick="msSnakeStart()">Spela igen 🔄</button>`:`
   <div style="display:grid;grid-template-columns:repeat(3,68px);gap:6px;justify-content:center;margin-top:8px;user-select:none">
    <div></div>
    <button aria-label="Upp" style="background:var(--soft);font-size:22px;padding:6px;min-height:52px" ontouchstart="msSnakeBtn(event,0,-1)" onmousedown="msSnakeBtn(event,0,-1)">⬆️</button>
    <div></div>
    <button aria-label="Vänster" style="background:var(--soft);font-size:22px;padding:6px;min-height:52px" ontouchstart="msSnakeBtn(event,-1,0)" onmousedown="msSnakeBtn(event,-1,0)">⬅️</button>
    <button aria-label="Ner" style="background:var(--soft);font-size:22px;padding:6px;min-height:52px" ontouchstart="msSnakeBtn(event,0,1)" onmousedown="msSnakeBtn(event,0,1)">⬇️</button>
    <button aria-label="Höger" style="background:var(--soft);font-size:22px;padding:6px;min-height:52px" ontouchstart="msSnakeBtn(event,1,0)" onmousedown="msSnakeBtn(event,1,0)">➡️</button>
   </div>
   <p class="small" style="margin:6px 0 0">Svep på rutan eller använd pilarna!</p>`}
  </div>`;
 },
 init(){
  drawSnakeCanvas(0,sn.accT/sn.stepSec);
  const cv=$('#sn-cv');if(!cv)return;
  let sx=0,sy=0,swiped=false;
  const onTouchStart=e=>{
   if(e.cancelable)e.preventDefault();
   const t=e.touches&&e.touches[0];
   if(t){sx=t.clientX;sy=t.clientY;swiped=false}
  };
  const onTouchMove=e=>{
   if(e.cancelable)e.preventDefault();
   if(swiped)return;
   const t=e.touches&&e.touches[0];
   if(!t)return;
   const dx=t.clientX-sx,dy=t.clientY-sy;
   if(Math.abs(dx)>18||Math.abs(dy)>18){
    swiped=true;
    if(Math.abs(dx)>Math.abs(dy))window.msSnakeDir(dx>0?1:-1,0);
    else window.msSnakeDir(0,dy>0?1:-1);
   }
  };
  const onKey=e=>{
   if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();window.msSnakeDir(0,-1)}
   else if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();window.msSnakeDir(0,1)}
   else if(e.key==='ArrowLeft'||e.key==='a'){e.preventDefault();window.msSnakeDir(-1,0)}
   else if(e.key==='ArrowRight'||e.key==='d'){e.preventDefault();window.msSnakeDir(1,0)}
  };
  cv.addEventListener('touchstart',onTouchStart,{passive:false});
  cv.addEventListener('touchmove',onTouchMove,{passive:false});
  window.addEventListener('keydown',onKey);
  if(sn.running){
   sn.lastT=0;
   sn.raf=requestAnimationFrame(snakeLoop);
  }
  CLEANUPS.push(()=>{sn.running=false;cancelAnimationFrame(sn.raf);window.removeEventListener('keydown',onKey)});
 }
};
})();