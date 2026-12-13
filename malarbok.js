(function(){
const M=window.MS||{};
const safeBurst=M.safeBurst||(()=>{if(typeof burst==='function')burst()});
const safeFanfare=M.safeFanfare||(b=>{if(typeof fanfare==='function')fanfare(b)});
const safeBeep=M.safeBeep||(ok=>{if(typeof beep==='function')beep(ok)});
const safeWeek=M.safeWeek||(k=>typeof weekInc==='function'?weekInc(k):'');
const rrect=M.rrect||((ctx,x,y,w,h,r)=>{ctx.beginPath();ctx.rect(x,y,w,h)});

if(!GAMES.some(g=>g.k==='paint')){
 GAMES.push({k:'paint',t:'🎨 Målarbok',fn:"go('paint')"});
}

const PT_COLS=['#ef6f9a','#ff9f1c','#ffd166','#2ec4b6','#38bdf8','#a855f7','#ef4444','#4caf7a','#b5651d','#fbcfe8','#334155','#ffffff'];
const PT_MOTIVS=[
 {id:'capy',t:'🦫 Capy'},
 {id:'paquito',t:'🐶 Paquito'},
 {id:'unicorn',t:'🦄 Enhörning'},
 {id:'hamsters',t:'🐹 Hamstrar'},
 {id:'castle',t:'🏰 Sagoslott'}
];
let pt={motiv:'capy',tool:'fill',col:'#ff9f1c',stamp:'⭐',undo:[],snap:null,drawing:false,lx:0,ly:0,msg:''};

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
  if(pt.undo.length>10)pt.undo.shift();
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
 pt.snap=img;
}

function initPaintCanvas(reset){
 const cv=$('#pt-cv');if(!cv)return;
 const ctx=cv.getContext('2d');
 if(reset||!pt.snap){
  pt.undo=[];
  drawLineArt(ctx,pt.motiv);
  try{pt.snap=ctx.getImageData(0,0,320,320)}catch(e){}
 }else{
  ctx.putImageData(pt.snap,0,0);
 }
}

window.msPaintMotiv=function(m){pt.motiv=m;pt.undo=[];pt.snap=null;pt.msg='';render()};
window.msPaintTool=function(t){pt.tool=t;render()};
window.msPaintCol=function(c){pt.col=c;if(pt.tool==='stamp')pt.tool='fill';render()};
window.msPaintStamp=function(s){pt.stamp=s;pt.tool='stamp';render()};
window.msPaintUndo=function(){
 const cv=$('#pt-cv');if(!cv||!pt.undo.length)return;
 const img=pt.undo.pop();
 pt.snap=img;
 cv.getContext('2d').putImageData(img,0,0);
};
window.msPaintClear=function(){pt.undo=[];pt.snap=null;pt.msg='';initPaintCanvas(true)};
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
  const syncSnap=()=>{try{pt.snap=ctx.getImageData(0,0,320,320)}catch(e){}};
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
    syncSnap();
    safeBeep(1);
   }else{
    pushPaintUndo(ctx);
    pt.drawing=true;pt.lx=p.x;pt.ly=p.y;
    ctx.fillStyle=pt.col;
    ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fill();
    syncSnap();
   }
  };
  const onMove=e=>{
   if(!pt.drawing||pt.tool!=='brush')return;
   if(e.cancelable)e.preventDefault();
   const p=pos(e);
   ctx.strokeStyle=pt.col;ctx.lineWidth=10;ctx.lineCap='round';
   ctx.beginPath();ctx.moveTo(pt.lx,pt.ly);ctx.lineTo(p.x,p.y);ctx.stroke();
   pt.lx=p.x;pt.ly=p.y;
   syncSnap();
  };
  const onUp=()=>{if(pt.drawing){pt.drawing=false;syncSnap()}};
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