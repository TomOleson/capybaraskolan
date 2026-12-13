(function(){
const M=window.MS||{};
const safeSave=M.safeSave||(()=>{if(typeof save==='function')save()});
const safeBurst=M.safeBurst||(()=>{if(typeof burst==='function')burst()});
const safeFanfare=M.safeFanfare||(b=>{if(typeof fanfare==='function')fanfare(b)});
const safeBeep=M.safeBeep||(ok=>{if(typeof beep==='function')beep(ok)});
const safeWeek=M.safeWeek||(k=>typeof weekInc==='function'?weekInc(k):'');
const rrect=M.rrect||((ctx,x,y,w,h,r)=>{ctx.beginPath();ctx.rect(x,y,w,h)});

if(!GAMES.some(g=>g.k==='pirate')){
 GAMES.push({k:'pirate',t:'🏴‍☠️ Piratjakten',fn:"go('pirate')"});
}
if(typeof CATS!=='undefined'){
 const pc=CATS.find(c=>c.id==='play');
 if(pc&&!pc.keys.includes('pirate'))pc.keys.splice(3,0,'pirate');
}

const PJ_COLS=13,PJ_ROWS=13;
const PJ_MAP=[
 [1,1,1,1,1,1,1,1,1,1,1,1,1],
 [1,2,0,0,0,0,1,0,0,0,0,2,1],
 [1,0,1,1,0,0,1,0,0,1,1,0,1],
 [1,0,1,0,0,0,0,0,0,0,1,0,1],
 [1,0,0,0,1,1,0,1,1,0,0,0,1],
 [1,0,1,0,0,0,0,0,0,0,1,0,1],
 [0,0,1,0,1,3,3,3,1,0,1,0,0],
 [1,0,1,0,1,1,1,1,1,0,1,0,1],
 [1,0,0,0,0,0,0,0,0,0,0,0,1],
 [1,0,1,1,0,1,1,1,0,1,1,0,1],
 [1,0,0,1,0,0,0,0,0,1,0,0,1],
 [1,2,0,0,0,1,1,1,0,0,0,2,1],
 [1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const PIRATE_DEFS=[
 {name:'Kapten Krok',col:'#ef4444',hat:'#1e293b',num:'7',tx:5,ty:6},
 {name:'Pirat-Plus',col:'#8b5cf6',hat:'#7c2d12',num:'4',tx:6,ty:6},
 {name:'Bus-Minus',col:'#0ea5e9',hat:'#1e293b',num:'9',tx:7,ty:6}
];

let pj={
 running:false,over:false,mode:'fruit',speed:'slow',lvl:1,score:0,lives:3,starsWon:0,
 px:6,py:8,prevX:6,prevY:8,dir:{x:0,y:0},nextDir:{x:0,y:0},
 grid:[],dotsLeft:0,pirates:[],nums:[],sparks:[],
 scaredT:0,invulnT:0,pirateWait:0,raf:0,lastT:0,accP:0,accG:0,stepP:0.34,stepG:0.45,
 mathQ:null,endMsg:''
};

function getPirateHi(mode){
 if(typeof S==='undefined')return 0;
 return mode==='math'?(S.pirateHiMath||0):(S.pirateHiFruit||0);
}
function setPirateHi(mode,val){
 if(typeof S==='undefined')return;
 if(mode==='math')S.pirateHiMath=val;
 else S.pirateHiFruit=val;
}

function canWalk(x,y,isPirate){
 if(y===6&&(x<0||x>=PJ_COLS))return true;
 if(x<0||y<0||x>=PJ_COLS||y>=PJ_ROWS)return false;
 const v=pj.grid[y][x];
 if(v===1)return false;
 if(v===3&&!isPirate)return false;
 return true;
}

function spawnPirateActors(){
 pj.px=6;pj.py=8;pj.prevX=6;pj.prevY=8;
 pj.dir={x:0,y:0};pj.nextDir={x:0,y:0};
 pj.accP=0;pj.accG=0;
 pj.invulnT=1.6;
 pj.pirateWait=pj.speed==='slow'?1.3:0.3;
 pj.pirates=PIRATE_DEFS.map((d,i)=>({
  x:d.tx,y:d.ty,px:d.tx,py:d.ty,
  dir:{x:0,y:-1},col:d.col,hat:d.hat,num:d.num,
  scared:false,idx:i
 }));
}

function newPirateMath(){
 const kind=rnd(3);
 let a=1+rnd(9),b=1+rnd(9),ans=0,q='';
 if(kind===0){ans=a+b;q=`${a} + ${b} = ?`}
 else if(kind===1){if(a<b)[a,b]=[b,a];ans=a-b;q=`${a} − ${b} = ?`}
 else{a=1+rnd(5);b=2+rnd(5);ans=a*b;q=`${a} · ${b} = ?`}
 const d1=ans+(rnd(2)?1:-1)*(1+rnd(3));
 let d2=ans+(rnd(2)?2:-2)*(1+rnd(2));
 let d3=ans+3;
 const opts=shuf([...new Set([ans,Math.max(0,d1),d2>=0&&d2!==ans&&d2!==d1?d2:d3,ans+5])]).slice(0,4);
 if(!opts.includes(ans))opts[0]=ans;
 pj.mathQ={q,a:ans,opts:shuf(opts)};

 const spots=shuf([
  {x:3,y:1},{x:9,y:1},{x:1,y:5},{x:11,y:5},
  {x:3,y:8},{x:9,y:8},{x:2,y:11},{x:10,y:11}
 ]).filter(s=>!(s.x===pj.px&&s.y===pj.py));
 pj.nums=pj.mathQ.opts.map((val,i)=>({
  x:spots[i].x,y:spots[i].y,val,ok:val===ans
 }));
}

function buildPirateBoard(){
 pj.grid=PJ_MAP.map(row=>[...row]);
 pj.dotsLeft=0;
 pj.nums=[];
 for(let y=0;y<PJ_ROWS;y++){
  for(let x=0;x<PJ_COLS;x++){
   if(pj.grid[y][x]===0){
    if(pj.mode==='fruit')pj.dotsLeft++;
    else pj.grid[y][x]=4;
   }
  }
 }
 if(pj.grid[8][6]===0){pj.grid[8][6]=4;pj.dotsLeft--}
 spawnPirateActors();
 if(pj.mode==='math')newPirateMath();
}

function resetPirate(){
 cancelAnimationFrame(pj.raf);
 pj.running=true;pj.over=false;pj.lvl=1;pj.score=0;pj.lives=3;pj.starsWon=0;
 pj.scaredT=0;pj.sparks=[];pj.lastT=0;pj.accP=0;pj.accG=0;pj.endMsg='';
 buildPirateBoard();
}

function addPirateSpark(gx,gy,txt,col){
 const cw=312/PJ_COLS;
 pj.sparks.push({x:(gx+0.5)*cw,y:(gy+0.3)*cw,txt,col,life:1});
}

function drawPirateEnemy(ctx,cx,cy,r,g,ts){
 ctx.save();
 ctx.translate(cx,cy);
 const bob=Math.sin((ts||0)*0.012+g.idx)*1.4;
 ctx.translate(0,bob);

 ctx.fillStyle='rgba(15,23,42,0.22)';
 ctx.beginPath();ctx.ellipse(0,r*0.86,r*0.65,r*0.2,0,0,Math.PI*2);ctx.fill();

 const scared=g.scared;
 const blink=scared&&pj.scaredT<2.2&&Math.floor((ts||0)/180)%2===0;
 const coatCol=scared?(blink?'#f8fafc':'#3b82f6'):g.col;

 ctx.fillStyle=coatCol;
 ctx.strokeStyle='#1e293b';ctx.lineWidth=1.6;
 ctx.beginPath();
 ctx.moveTo(-r*0.68,r*0.75);
 ctx.lineTo(-r*0.58,r*0.05);
 ctx.quadraticCurveTo(0,-r*0.1,r*0.58,r*0.05);
 ctx.lineTo(r*0.68,r*0.75);
 ctx.quadraticCurveTo(r*0.34,r*0.62,0,r*0.75);
 ctx.quadraticCurveTo(-r*0.34,r*0.62,-r*0.68,r*0.75);
 ctx.fill();ctx.stroke();

 ctx.fillStyle=scared?'#dbeafe':'#fef08a';
 ctx.font='600 '+Math.floor(r*0.62)+'px Fredoka, sans-serif';
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(g.num,0,r*0.44);

 ctx.fillStyle=scared?(blink?'#e2e8f0':'#93c5fd'):'#fed7aa';
 ctx.beginPath();ctx.arc(0,-r*0.22,r*0.54,0,Math.PI*2);ctx.fill();ctx.stroke();

 ctx.fillStyle=scared?'#1d4ed8':g.hat;
 ctx.beginPath();
 ctx.moveTo(-r*0.68,-r*0.38);
 ctx.quadraticCurveTo(0,-r*0.92,r*0.68,-r*0.38);
 ctx.quadraticCurveTo(0,-r*0.26,-r*0.68,-r*0.38);
 ctx.fill();ctx.stroke();
 ctx.fillStyle='#ffd166';
 ctx.beginPath();ctx.arc(0,-r*0.52,r*0.12,0,Math.PI*2);ctx.fill();

 if(scared){
  ctx.strokeStyle='#1e293b';ctx.lineWidth=1.5;
  [-r*0.2,r*0.2].forEach(ex=>{
   ctx.beginPath();ctx.arc(ex,-r*0.2,r*0.11,0,Math.PI*2);ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(-r*0.24,r*0.02);ctx.lineTo(-r*0.12,-r*0.04);ctx.lineTo(0,r*0.02);ctx.lineTo(r*0.12,-r*0.04);ctx.lineTo(r*0.24,r*0.02);
  ctx.stroke();
 }else{
  ctx.strokeStyle='#1e293b';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(-r*0.48,-r*0.34);ctx.lineTo(r*0.44,-r*0.18);ctx.stroke();
  ctx.fillStyle='#0f172a';
  ctx.beginPath();ctx.arc(-r*0.2,-r*0.22,r*0.15,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath();ctx.arc(r*0.2,-r*0.2,r*0.13,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#0f172a';
  ctx.beginPath();ctx.arc(r*0.22,-r*0.2,r*0.07,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(0,-r*0.04,r*0.2,0.15*Math.PI,0.85*Math.PI);ctx.stroke();
 }

 ctx.restore();
}

function drawPiratePlayer(ctx,cx,cy,r,dir,ts){
 ctx.save();
 ctx.translate(cx,cy);
 if(pj.invulnT>0&&Math.floor((ts||0)/110)%2===0)ctx.globalAlpha=0.45;
 const av=typeof S!=='undefined'?S.av:'capy';
 const lx=(dir.x||0)*1.6,ly=(dir.y||0)*1.6;
 const chomp=Math.abs(Math.sin((ts||0)*0.015))*0.28;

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
  ctx.fillStyle='#fb7185';
  ctx.beginPath();ctx.ellipse(lx,0.34*r+ly,0.2*r,chomp*0.55*r,0,0,Math.PI*2);ctx.fill();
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

function getVisualPlayerTile(){
 const t=pj.over?1:Math.max(0,Math.min(1,pj.accP/pj.stepP));
 const pdx=pj.px-pj.prevX,pdy=pj.py-pj.prevY;
 const vx=Math.abs(pdx)>1?pj.px:pj.prevX+pdx*t;
 const vy=Math.abs(pdy)>1?pj.py:pj.prevY+pdy*t;
 return{x:vx,y:vy,t};
}

function drawPirateCanvas(ts,tp,tg){
 const cv=$('#pj-cv');if(!cv)return;
 const ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
 const cw=W/PJ_COLS,ch=H/PJ_ROWS;
 const sc=typeof S!=='undefined'?S.scene:'winter';

 const floorBg=sc==='space'?'#191740':sc==='beach'?'#fef9c3':sc==='meadow'?'#dcfce7':'#f0f9ff';
 const wallBase=sc==='space'?'#4338ca':sc==='beach'?'#0d9488':sc==='winter'?'#0284c7':'#2f8f83';
 const wallTop=sc==='space'?'#6366f1':sc==='beach'?'#14b8a6':sc==='winter'?'#38bdf8':'#39a396';

 ctx.fillStyle=floorBg;
 ctx.fillRect(0,0,W,H);

 for(let y=0;y<PJ_ROWS;y++){
  for(let x=0;x<PJ_COLS;x++){
   const cell=pj.grid[y][x];
   if(cell===1){
    ctx.fillStyle=wallBase;
    ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
    ctx.fillStyle=wallTop;
    rrect(ctx,x*cw+1.5,y*ch+1.5,cw-3,ch-4.5,6);ctx.fill();
   }else if(cell===3){
    ctx.fillStyle='rgba(245,158,11,0.18)';
    ctx.fillRect(x*cw,y*ch,cw,ch);
   }else if(cell===0){
    const mx=(x+0.5)*cw,my=(y+0.5)*ch;
    ctx.fillStyle='#ff9f1c';
    ctx.beginPath();ctx.arc(mx,my+1,4.3,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#2e9e5b';
    ctx.beginPath();ctx.ellipse(mx+2,my-3.5,2.6,1.3,-0.3,0,Math.PI*2);ctx.fill();
   }else if(cell===2){
    ctx.save();
    ctx.translate((x+0.5)*cw,(y+0.5)*ch);
    const s=0.46+0.06*Math.sin((ts||0)*0.008);
    ctx.scale(s,s);
    if(M.drawItemArt)M.drawItemArt(ctx,{x:0,y:0,kind:'star'});
    ctx.restore();
   }
  }
 }

 if((pj.nextDir.x||pj.nextDir.y)&&(pj.nextDir.x!==pj.dir.x||pj.nextDir.y!==pj.dir.y)){
  const hx=(pj.px+pj.nextDir.x*0.75+0.5)*cw,hy=(pj.py+pj.nextDir.y*0.75+0.5)*ch;
  ctx.fillStyle='rgba(239,111,154,0.8)';
  ctx.beginPath();ctx.arc(hx,hy,4,0,Math.PI*2);ctx.fill();
 }

 ctx.fillStyle='rgba(245,158,11,0.55)';
 ctx.font='600 12px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText('⇄',cw*0.35,6.5*ch);
 ctx.fillText('⇄',W-cw*0.35,6.5*ch);

 pj.nums.forEach(n=>{
  ctx.save();
  ctx.translate((n.x+0.5)*cw,(n.y+0.5)*ch);
  ctx.scale(0.56,0.56);
  if(M.drawItemArt)M.drawItemArt(ctx,{x:0,y:0,kind:'num',val:n.val});
  ctx.restore();
 });

 const pInterp=pj.over?1:Math.max(0,Math.min(1,tp===undefined?1:tp));
 const pdx=pj.px-pj.prevX,pdy=pj.py-pj.prevY;
 if(Math.abs(pdx)>1){
  const sx=pdx>1?-1:1;
  drawPiratePlayer(ctx,(pj.prevX+sx*pInterp+0.5)*cw,(pj.py+0.5)*ch,cw*0.52,pj.dir,ts);
  drawPiratePlayer(ctx,(pj.px-sx*(1-pInterp)+0.5)*cw,(pj.py+0.5)*ch,cw*0.52,pj.dir,ts);
 }else{
  drawPiratePlayer(ctx,(pj.prevX+pdx*pInterp+0.5)*cw,(pj.prevY+pdy*pInterp+0.5)*ch,cw*0.52,pj.dir,ts);
 }

 const gInterp=pj.over?1:Math.max(0,Math.min(1,tg===undefined?1:tg));
 pj.pirates.forEach(g=>{
  const gdx=g.x-g.px,gdy=g.y-g.py;
  if(Math.abs(gdx)>1){
   const sx=gdx>1?-1:1;
   drawPirateEnemy(ctx,(g.px+sx*gInterp+0.5)*cw,(g.y+0.5)*ch,cw*0.52,g,ts);
   drawPirateEnemy(ctx,(g.x-sx*(1-gInterp)+0.5)*cw,(g.y+0.5)*ch,cw*0.52,g,ts);
  }else{
   drawPirateEnemy(ctx,(g.px+gdx*gInterp+0.5)*cw,(g.py+gdy*gInterp+0.5)*ch,cw*0.52,g,ts);
  }
 });

 pj.sparks.forEach(sp=>{
  ctx.save();
  ctx.globalAlpha=Math.max(0,sp.life);
  ctx.fillStyle=sp.col;ctx.font='600 16px Fredoka, sans-serif';ctx.textAlign='center';
  ctx.fillText(sp.txt,sp.x,sp.y);
  ctx.restore();
 });
}

function checkPirateCollisions(){
 pj.pirates.forEach(g=>{
  const dist=Math.hypot(g.x-pj.px,g.y-pj.py);
  if(dist<0.72){
   if(g.scared){
    pj.score+=30;
    safeBeep(1);
    addPirateSpark(g.x,g.y,'+30 🏴‍☠️!','#2e9e5b');
    const def=PIRATE_DEFS[g.idx];
    g.x=def.tx;g.y=def.ty;g.px=def.tx;g.py=def.ty;g.scared=false;
   }else if(pj.invulnT<=0){
    pj.lives--;
    safeBeep(0);
    addPirateSpark(pj.px,pj.py,'Aj! 🏴‍☠️','#ef4444');
    if(pj.lives<=0){
     finishPirate();
    }else{
     spawnPirateActors();
    }
   }
  }
 });
}

function stepPiratePlayer(){
 pj.prevX=pj.px;pj.prevY=pj.py;
 if((pj.nextDir.x||pj.nextDir.y)&&canWalk(pj.px+pj.nextDir.x,pj.py+pj.nextDir.y,false)){
  pj.dir={x:pj.nextDir.x,y:pj.nextDir.y};
 }
 if(!pj.dir.x&&!pj.dir.y)return;
 let nx=pj.px+pj.dir.x,ny=pj.py+pj.dir.y;
 if(!canWalk(nx,ny,false))return;
 if(ny===6){
  if(nx<0)nx=PJ_COLS-1;
  else if(nx>=PJ_COLS)nx=0;
 }
 pj.px=nx;pj.py=ny;

 const cell=pj.grid[ny][nx];
 if(cell===0){
  pj.grid[ny][nx]=4;
  pj.score+=5;
  pj.dotsLeft--;
  safeBeep(1);
  if(pj.dotsLeft<=0){
   pj.lvl++;
   pj.score+=25;
   if(pj.starsWon<2){pj.starsWon++;S.stars=(S.stars||0)+1;safeSave()}
   safeBurst();safeFanfare(1);
   addPirateSpark(nx,ny,`Bana ${pj.lvl}! +25`,'#f59e0b');
   buildPirateBoard();
   return;
  }
 }else if(cell===2){
  pj.grid[ny][nx]=4;
  pj.score+=15;
  pj.scaredT=pj.speed==='slow'?9.0:7.5;
  pj.pirates.forEach(g=>g.scared=true);
  safeFanfare(0);
  addPirateSpark(nx,ny,'Jaga piraterna! ⭐','#f59e0b');
 }

 if(pj.mode==='math'){
  const hitIdx=pj.nums.findIndex(n=>n.x===nx&&n.y===ny);
  if(hitIdx>=0){
   const hit=pj.nums[hitIdx];
   if(hit.ok){
    pj.score+=20;
    safeBeep(1);
    addPirateSpark(nx,ny,'+20 🌟','#2e9e5b');
    newPirateMath();
   }else{
    pj.lives--;
    safeBeep(0);
    addPirateSpark(nx,ny,`Inte ${hit.val}`,'#ef4444');
    pj.nums.splice(hitIdx,1);
    if(pj.lives<=0){finishPirate();return}
   }
  }
 }
 checkPirateCollisions();
}

function stepPirateEnemies(){
 const dirs=[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}];
 pj.pirates.forEach(g=>{
  g.px=g.x;g.py=g.y;
  if(pj.pirateWait>0)return;
  if(g.y===6&&g.x>=5&&g.x<=7){
   if(g.x<6)g.x++;
   else if(g.x>6)g.x--;
   else g.y=5;
   g.dir={x:0,y:-1};
   return;
  }
  let valid=dirs.filter(d=>canWalk(g.x+d.x,g.y+d.y,true)&&!(g.y+d.y===6&&g.x+d.x>=5&&g.x+d.x<=7));
  const noRev=valid.filter(d=>d.x!==-g.dir.x||d.y!==-g.dir.y);
  if(noRev.length)valid=noRev;
  if(!valid.length)return;

  let tx=pj.px,ty=pj.py;
  if(g.idx===1){tx=pj.px+pj.dir.x*3;ty=pj.py+pj.dir.y*3}
  else if(g.idx===2){tx=PJ_COLS-1-pj.px;ty=PJ_ROWS-1-pj.py}

  const chaseChance=pj.speed==='slow'?0.52:0.72;
  let pick=valid[rnd(valid.length)];
  if(Math.random()<chaseChance){
   valid.sort((a,b)=>{
    const da=Math.hypot((g.x+a.x)-tx,(g.y+a.y)-ty);
    const db=Math.hypot((g.x+b.x)-tx,(g.y+b.y)-ty);
    return g.scared?db-da:da-db;
   });
   pick=valid[0];
  }
  let nx=g.x+pick.x,ny=g.y+pick.y;
  if(ny===6){
   if(nx<0)nx=PJ_COLS-1;
   else if(nx>=PJ_COLS)nx=0;
  }
  g.x=nx;g.y=ny;g.dir=pick;
 });
 checkPirateCollisions();
}

function pirateLoop(ts){
 if(!pj.running)return;
 const cv=$('#pj-cv');
 if(!cv){pj.running=false;return}
 const dt=pj.lastT?Math.min(0.08,(ts-pj.lastT)/1000):0.016;
 pj.lastT=ts;

 if(pj.invulnT>0)pj.invulnT=Math.max(0,pj.invulnT-dt);
 if(pj.pirateWait>0)pj.pirateWait=Math.max(0,pj.pirateWait-dt);
 if(pj.scaredT>0){
  pj.scaredT=Math.max(0,pj.scaredT-dt);
  if(pj.scaredT===0)pj.pirates.forEach(g=>g.scared=false);
 }

 if(pj.speed==='slow'){
  pj.stepP=Math.max(0.25,0.34-(pj.lvl-1)*0.012);
  pj.stepG=pj.scaredT>0?0.56:Math.max(0.33,0.46-(pj.lvl-1)*0.012);
 }else{
  pj.stepP=Math.max(0.15,0.21-(pj.lvl-1)*0.012);
  pj.stepG=pj.scaredT>0?0.36:Math.max(0.19,0.27-(pj.lvl-1)*0.012);
 }

 pj.accP+=dt;
 while(pj.accP>=pj.stepP&&pj.running){
  pj.accP-=pj.stepP;
  stepPiratePlayer();
 }

 pj.accG+=dt;
 while(pj.accG>=pj.stepG&&pj.running){
  pj.accG-=pj.stepG;
  stepPirateEnemies();
 }

 for(let i=pj.sparks.length-1;i>=0;i--){
  pj.sparks[i].y-=26*dt;
  pj.sparks[i].life-=dt*1.35;
  if(pj.sparks[i].life<=0)pj.sparks.splice(i,1);
 }

 if(pj.running){
  drawPirateCanvas(ts,pj.accP/pj.stepP,pj.pirateWait>0?0:pj.accG/pj.stepG);
  pj.raf=requestAnimationFrame(pirateLoop);
 }
}

function finishPirate(){
 pj.running=false;pj.over=true;
 cancelAnimationFrame(pj.raf);
 drawPirateCanvas(0,1,1);
 const prevHi=getPirateHi(pj.mode);
 const isNew=pj.score>prevHi;
 if(isNew)setPirateHi(pj.mode,pj.score);
 const modeName=pj.mode==='math'?'Sifferjakt':'Fruktlabyrint';
 const wm=pj.score>=40?safeWeek('pirate'):'';
 pj.endMsg=(isNew&&pj.score>0?`🏆 Nytt rekord i ${modeName}! `:'Bra kämpat mot piraterna! ')+`Du fick ${pj.score} poäng`+(pj.starsWon?` och ${pj.starsWon} ⭐`:'')+'!'+(wm?` ${wm}`:'');
 safeSave();
 if(pj.score>=60){safeBurst();safeFanfare(1)}
 render();
}

window.msPirateDir=function(dx,dy){
 if(!pj.running)return;
 pj.nextDir={x:dx,y:dy};
 const atTileCenter=pj.prevX===pj.px&&pj.prevY===pj.py;
 if(atTileCenter){
  if(canWalk(pj.px+dx,pj.py+dy,false)){
   pj.dir={x:dx,y:dy};
   pj.accP=0;
   stepPiratePlayer();
  }
  return;
 }
 // Direkt 180°-vändning mitt i gången utan att hoppa bakåt
 if(dx===-pj.dir.x&&dy===-pj.dir.y&&Math.abs(pj.px-pj.prevX)<=1&&canWalk(pj.prevX,pj.prevY,false)){
  const t=Math.max(0,Math.min(1,pj.accP/pj.stepP));
  const ox=pj.px,oy=pj.py;
  pj.px=pj.prevX;pj.py=pj.prevY;
  pj.prevX=ox;pj.prevY=oy;
  pj.dir={x:dx,y:dy};
  pj.accP=(1-t)*pj.stepP;
 }
};
window.msPirateBtn=function(e,dx,dy){
 if(e&&e.cancelable)e.preventDefault();
 window.msPirateDir(dx,dy);
};
window.msPirateSpeed=function(sp){
 pj.speed=sp;
 if(pj.over)resetPirate();
 render();
};
window.msPirateMode=function(m){pj.mode=m;resetPirate();render()};
window.msPirateStart=function(){resetPirate();render()};

CUSTOM_VIEWS['pirate']={
 render(){
  if(!pj.running&&!pj.over)resetPirate();
  const hiFruit=getPirateHi('fruit'),hiMath=getPirateHi('math');
  const curHi=Math.max(getPirateHi(pj.mode),pj.score);
  return`<div class="nav"><button onclick="home()">← Tillbaka</button></div>
  <div class="card" style="text-align:center">
   <h2 style="margin:2px 0">🏴‍☠️ Piratjakten</h2>
   <div class="row" style="margin:6px 0 6px">
    <button style="${pj.mode==='fruit'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msPirateMode('fruit')">🍊 Fruktlabyrint<br><span style="font-size:12px;opacity:.9">🏆 ${hiFruit} p</span></button>
    <button style="${pj.mode==='math'?'background:var(--acc);color:#fff':''};padding:8px 6px;min-height:46px;font-size:15px;line-height:1.2" onclick="msPirateMode('math')">🔢 Sifferjakt<br><span style="font-size:12px;opacity:.9">🏆 ${hiMath} p</span></button>
   </div>
   <div class="row" style="margin:0 0 8px">
    <button style="${pj.speed==='slow'?'background:var(--pink);color:#fff':'background:var(--soft)'};padding:6px;min-height:36px;font-size:14px;font-weight:600" onclick="msPirateSpeed('slow')">🐢 Lugn</button>
    <button style="${pj.speed==='fast'?'background:var(--pink);color:#fff':'background:var(--soft)'};padding:6px;min-height:36px;font-size:14px;font-weight:600" onclick="msPirateSpeed('fast')">🐇 Snabb</button>
   </div>
   <div style="display:flex;justify-content:space-between;align-items:center;max-width:318px;margin:0 auto 6px;font-weight:600;font-size:16px">
    <span>Poäng: ${pj.score}</span>
    <span>🏆 ${curHi} p</span>
    <span>${'❤️'.repeat(Math.max(0,pj.lives))}</span>
   </div>
   ${pj.mode==='math'&&pj.mathQ?`<div style="background:var(--sun);color:#4a3600;font-weight:600;font-size:20px;border-radius:14px;padding:5px 12px;max-width:240px;margin:0 auto 8px;box-shadow:0 3px 0 #d4a024">🏴‍☠️ Hitta: ${pj.mathQ.q}</div>`:''}
   <div style="display:inline-block;border:4px solid var(--acc);border-radius:18px;overflow:hidden;box-shadow:0 6px 16px rgba(0,0,0,.12)">
    <canvas id="pj-cv" width="312" height="312" style="display:block;max-width:100%;height:auto;touch-action:none"></canvas>
   </div>
   ${pj.over?`<div style="margin-top:10px;font-size:18px;font-weight:600">${pj.endMsg}</div><button class="big" style="width:100%;margin-top:8px" onclick="msPirateStart()">Spela igen 🔄</button>`:`
   <div style="display:grid;grid-template-columns:repeat(3,84px);gap:8px;justify-content:center;margin-top:10px;user-select:none">
    <div></div>
    <button aria-label="Upp" style="background:var(--soft);font-size:24px;padding:6px;min-height:56px" ontouchstart="msPirateBtn(event,0,-1)" onmousedown="msPirateBtn(event,0,-1)">⬆️</button>
    <div></div>
    <button aria-label="Vänster" style="background:var(--soft);font-size:24px;padding:6px;min-height:56px" ontouchstart="msPirateBtn(event,-1,0)" onmousedown="msPirateBtn(event,-1,0)">⬅️</button>
    <button aria-label="Ner" style="background:var(--soft);font-size:24px;padding:6px;min-height:56px" ontouchstart="msPirateBtn(event,0,1)" onmousedown="msPirateBtn(event,0,1)">⬇️</button>
    <button aria-label="Höger" style="background:var(--soft);font-size:24px;padding:6px;min-height:56px" ontouchstart="msPirateBtn(event,1,0)" onmousedown="msPirateBtn(event,1,0)">➡️</button>
   </div>
   <p class="small" style="margin:6px 0 0">Peka dit du vill gå, dra med fingret eller tryck på pilarna!</p>`}
  </div>`;
 },
 init(){
  drawPirateCanvas(0,0,0);
  const cv=$('#pj-cv');if(!cv)return;
  let sx=0,sy=0,moved=false;
  const steerToward=(clientX,clientY)=>{
   const r=cv.getBoundingClientRect();
   const vp=getVisualPlayerTile();
   const cx=r.left+((vp.x+0.5)/PJ_COLS)*r.width;
   const cy=r.top+((vp.y+0.5)/PJ_ROWS)*r.height;
   const dx=clientX-cx,dy=clientY-cy;
   if(Math.abs(dx)<6&&Math.abs(dy)<6)return;
   if(Math.abs(dx)>Math.abs(dy))window.msPirateDir(dx>0?1:-1,0);
   else window.msPirateDir(0,dy>0?1:-1);
  };
  const onTouchStart=e=>{
   if(e.cancelable)e.preventDefault();
   const t=e.touches&&e.touches[0];
   if(t){sx=t.clientX;sy=t.clientY;moved=false}
  };
  const onTouchMove=e=>{
   if(e.cancelable)e.preventDefault();
   const t=e.touches&&e.touches[0];
   if(!t)return;
   const dx=t.clientX-sx,dy=t.clientY-sy;
   if(Math.abs(dx)>16||Math.abs(dy)>16){
    moved=true;
    if(Math.abs(dx)>Math.abs(dy))window.msPirateDir(dx>0?1:-1,0);
    else window.msPirateDir(0,dy>0?1:-1);
    sx=t.clientX;sy=t.clientY;
   }
  };
  const onTouchEnd=e=>{
   if(e.cancelable)e.preventDefault();
   if(!moved)steerToward(sx,sy);
  };
  const onMouseDown=e=>steerToward(e.clientX,e.clientY);
  const onKey=e=>{
   if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();window.msPirateDir(0,-1)}
   else if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();window.msPirateDir(0,1)}
   else if(e.key==='ArrowLeft'||e.key==='a'){e.preventDefault();window.msPirateDir(-1,0)}
   else if(e.key==='ArrowRight'||e.key==='d'){e.preventDefault();window.msPirateDir(1,0)}
  };
  cv.addEventListener('touchstart',onTouchStart,{passive:false});
  cv.addEventListener('touchmove',onTouchMove,{passive:false});
  cv.addEventListener('touchend',onTouchEnd,{passive:false});
  cv.addEventListener('mousedown',onMouseDown);
  window.addEventListener('keydown',onKey);
  if(pj.running){
   pj.lastT=0;
   pj.raf=requestAnimationFrame(pirateLoop);
  }
  CLEANUPS.push(()=>{pj.running=false;cancelAnimationFrame(pj.raf);window.removeEventListener('keydown',onKey)});
 }
};
})();