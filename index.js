<!DOCTYPE html>
<html lang="sv"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Capybaraskolan">
<meta name="theme-color" content="#2f8f83">
<link rel="apple-touch-icon" id="app-icon" sizes="180x180" href="">
<link rel="manifest" id="app-manifest" href="">
<title>Capybaraskolan</title>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#d9f1ec;--card:#fff;--ink:#23403b;--acc:#2f8f83;--acc2:#226e64;--sun:#ffd166;--pink:#ef6f9a;--ok:#2e9e5b;--bad:#d8574f;--soft:#eaf8f5;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#14302c;--card:#1f4540;--ink:#e6f6f2;--acc:#5cc8b9;--acc2:#3a998c;--soft:#27524c}}
:root[data-theme="dark"]{--bg:#14302c;--card:#1f4540;--ink:#e6f6f2;--acc:#5cc8b9;--acc2:#3a998c;--soft:#27524c}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font:19px/1.4 Fredoka,"Trebuchet MS",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
#app{max-width:520px;margin:0 auto;padding:12px 14px 44px}
.top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:2px 0}
.stars{background:linear-gradient(180deg,#ffe08a 0%,var(--sun) 100%);color:#4a3600;border-radius:20px;padding:5px 14px;font-weight:600;box-shadow:0 3px 0 #d4a024}
.nav{display:flex;gap:8px;margin:10px 0}
button{font:inherit;color:inherit;border:0;border-radius:16px;padding:12px 14px;background:var(--card);cursor:pointer;min-height:48px;box-shadow:0 3px 0 rgba(35,64,59,.14);transition:transform .1s ease,box-shadow .1s ease,background .15s}
button:active:not(:disabled){transform:translateY(2px);box-shadow:0 1px 0 rgba(35,64,59,.14)}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--pink);outline-offset:2px}
.nav button{flex:1;padding:8px;font-weight:600}
.nav .on{background:linear-gradient(180deg,#39a396 0%,var(--acc) 100%);color:#fff;box-shadow:0 3px 0 var(--acc2)}
.stage{background:var(--soft);border:3px solid rgba(47,143,131,.24);border-radius:26px;text-align:center;padding:8px;margin:8px 0;position:relative;overflow:hidden;box-shadow:0 6px 16px rgba(20,48,44,.08),inset 0 2px 8px rgba(255,255,255,.55)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.big{background:linear-gradient(180deg,#39a396 0%,var(--acc) 100%);color:#fff;font-weight:600;border-radius:20px;padding:15px 10px;box-shadow:0 4px 0 var(--acc2)}
.big:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 var(--acc2)}
.cat-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:16px 10px;min-height:92px;text-align:center;line-height:1.2}
.cat-ico{font-size:30px;line-height:1}
.cat-lbl{font-size:18px;font-weight:600}
.cat-sub{font-size:13px;font-weight:600;background:rgba(0,0,0,.16);padding:2px 9px;border-radius:10px;margin-top:2px}
.cat-sub.done{background:var(--sun);color:#4a3600}
.card{background:var(--card);border-radius:22px;padding:14px;margin:10px 0;box-shadow:0 5px 16px rgba(20,48,44,.07)}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}
.opts button{background:var(--soft);font-size:20px;font-weight:600;box-shadow:0 3px 0 rgba(47,143,131,.25)}
.opts .r{background:var(--ok);color:#fff;box-shadow:0 3px 0 #1f6e3f}
.opts .w{background:var(--bad);color:#fff;box-shadow:0 3px 0 #9c3832}
.q{font-size:24px;text-align:center;font-weight:600}
.item{display:flex;align-items:center;gap:10px;margin:10px 0}
.item span{flex:1}
input,select,textarea{font:inherit;color:inherit;background:var(--soft);border:2px solid var(--acc);border-radius:14px;padding:10px;width:100%;box-sizing:border-box;margin:4px 0}
textarea{font-size:15px;line-height:1.35;resize:vertical}
.row{display:flex;gap:8px;flex-wrap:wrap}
.row>*{flex:1;min-width:60px}
.tab-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.tab-grid button{padding:7px 2px;min-height:38px;font-size:15px;font-weight:600;border-radius:12px;background:var(--soft)}
.tab-grid button.on,.strat-grid button.on{background:var(--acc);color:#fff;box-shadow:0 3px 0 var(--acc2)}
.strat-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.strat-grid button{padding:8px 6px;min-height:40px;font-size:15px;font-weight:600;border-radius:12px;background:var(--soft)}
.sc-bar{display:flex;gap:6px;margin:6px 0 8px}
.sc-pill{flex:1;padding:6px 4px;min-height:38px;font-size:14px;font-weight:600;border-radius:13px;background:var(--card)}
.sc-pill.on{background:var(--pink);color:#fff;box-shadow:0 3px 0 #b83b66}
.bar{height:12px;background:var(--soft);border-radius:8px;overflow:hidden}
.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--pink),#ff9ebb);transition:width .3s}
h2{margin:6px 0;font-size:22px}
.small{font-size:15px;opacity:.85}
.how{background:var(--soft);border:2px dashed var(--acc);border-radius:18px;padding:12px;margin-top:12px;text-align:center}
.how p{margin:6px 0;font-size:17px}
.tip{background:var(--card);border-radius:12px;padding:8px 10px;margin-top:8px;font-size:15px;text-align:left}
.qtools{display:flex;justify-content:center;gap:8px;margin-top:6px;flex-wrap:wrap}
.qtools button{padding:6px 12px;min-height:40px;font-size:16px;background:var(--soft)}
.pirate{display:inline-block;background:var(--sun);color:#4a3600;border-radius:14px;padding:4px 12px;font-size:16px;font-weight:600;margin-bottom:6px}
.curtain{background:var(--soft);border:3px dashed var(--acc);border-radius:20px;padding:24px 12px;text-align:center;margin:8px 0}
.pin{text-align:center;font-size:26px;letter-spacing:8px;font-weight:600}
.wgrid{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.wchip{padding:5px 9px;min-height:34px;border-radius:12px;font-size:14px;background:var(--soft);border:1.5px dashed var(--acc);opacity:.85;box-shadow:none}
.wchip.ok{background:var(--ok);color:#fff;border:1.5px solid var(--ok);opacity:1;font-weight:600}
.wbtn{background:var(--sun);color:#4a3600;font-weight:600;font-size:20px;border-radius:16px;box-shadow:0 3px 0 #c98a00}
.eqbox{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;background:var(--soft);border-radius:16px;padding:10px;margin:8px 0;font-size:21px;font-weight:600}
.eqsign{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:var(--sun);color:#4a3600;font-size:22px}
.eqsign.ok{background:var(--ok);color:#fff}
.av-box{display:inline-block;cursor:pointer;position:relative;user-select:none;-webkit-tap-highlight-color:transparent;max-width:100%}
.av-box svg{max-width:100%;height:auto;display:block;border-radius:18px}
.av-body{transform-box:fill-box;transform-origin:50% 85%;animation:avBreathe 3.2s ease-in-out infinite}
.av-head{transform-box:fill-box;transform-origin:50% 80%;animation:avHead 4.2s ease-in-out infinite}
.av-tail{transform-box:fill-box;transform-origin:85% 25%;animation:avTail 2.4s ease-in-out infinite}
.av-wing{transform-box:fill-box;transform-origin:50% 50%;animation:avWing 2.1s ease-in-out infinite}
.av-eye{transform-box:fill-box;transform-origin:50% 50%;animation:avBlink 4.6s infinite}
.av-jump .av-box{animation:avJump .68s cubic-bezier(.3,1.5,.5,1)}
.av-jump .av-tail{animation-duration:.35s}
.av-nod .av-head{animation:avNod .65s ease-in-out}
.av-pet .av-box{animation:avPet .55s ease-out}
.hearts{position:absolute;top:12px;left:50%;transform:translateX(-50%);pointer-events:none;font-size:24px;animation:floatUp .9s ease-out forwards;z-index:4}
.sketch{background:var(--card);border:3px solid var(--acc);border-radius:22px;padding:6px;box-shadow:0 6px 16px rgba(0,0,0,.08);margin:8px auto;max-width:348px}
.dot-pulse{transform-box:fill-box;transform-origin:50% 50%;animation:dotPulse 1.4s ease-in-out infinite}
.dot-bad{transform-box:fill-box;transform-origin:50% 50%;animation:dotShake .35s ease-in-out}
.dot-spark{transform-box:fill-box;transform-origin:50% 50%;animation:sparkPop .65s ease-out forwards}
.dot-rock{transform-box:fill-box;transform-origin:50% 75%;animation:shipRock 2.6s ease-in-out infinite}
.dot-flame{transform-box:fill-box;transform-origin:50% 0%;animation:flameFlicker .3s ease-in-out infinite}
.dot-pop{transform-box:fill-box;transform-origin:50% 50%;animation:avPet .55s ease-out}
#confetti{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:999}
.cf-p{position:absolute;top:-24px;font-size:20px;animation:cfFall var(--d,1.8s) cubic-bezier(.25,.6,.45,1) forwards}
@keyframes cfFall{0%{transform:translateY(0) rotate(0deg) scale(.7);opacity:1}80%{opacity:1}100%{transform:translateY(105vh) rotate(540deg) scale(1.15);opacity:0}}
@keyframes avBreathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.03) translateY(-1px)}}
@keyframes avHead{0%,100%{transform:rotate(0deg)}50%{transform:rotate(1.6deg) translateY(-1px)}}
@keyframes avTail{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(8deg)}}
@keyframes avWing{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.88)}}
@keyframes avBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
@keyframes avJump{0%{transform:translateY(0) scale(1)}35%{transform:translateY(-16px) scale(1.05,.96)}70%{transform:translateY(2px) scale(.97,1.03)}100%{transform:translateY(0) scale(1)}}
@keyframes avNod{0%,100%{transform:rotate(0deg)}30%{transform:rotate(7deg) translateY(2px)}70%{transform:rotate(-3deg)}}
@keyframes avPet{0%{transform:scale(1)}30%{transform:scale(1.08,.93)}65%{transform:scale(.96,1.05)}100%{transform:scale(1)}}
@keyframes floatUp{0%{opacity:1;transform:translate(-50%,0) scale(.8)}100%{opacity:0;transform:translate(-50%,-28px) scale(1.25)}}
@keyframes dotPulse{0%,100%{transform:scale(1);opacity:.65}50%{transform:scale(1.55);opacity:.12}}
@keyframes dotShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes sparkPop{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.45) translateY(-12px);opacity:0}}
@keyframes shipRock{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}
@keyframes flameFlicker{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.22)}}
html,body{max-width:100%;overflow-x:hidden}
.card{max-width:100%;box-sizing:border-box}
.opts{grid-template-columns:repeat(2,minmax(0,1fr))}
.opts.wide{grid-template-columns:1fr}
.opts button{min-width:0;max-width:100%;padding:12px 10px;font-size:clamp(15px,4.3vw,20px);line-height:1.25;overflow-wrap:break-word;hyphens:auto}</style></head><body><div id="app"></div>
<script>
const $=s=>document.querySelector(s),PIN='70283';
let S={stars:0,owned:[],worn:{},av:'capy',scene:'winter',custom:[],mstrat:'all',tab:2};
try{Object.assign(S,JSON.parse(localStorage.getItem('cs')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('cs',JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const AL='ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ'.split(''),CF={b:'d',d:'b',p:'q',q:'p',m:'n',n:'m',g:'q',i:'j',j:'i'};
const PR=['Rätt!','Snyggt!','Wow, vad bra!','Du är grym!','Fantastiskt!','Så duktig du är när du övar!'];
function svgPt(e,id,w,h){const svg=$(id);if(!svg)return null;const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]}

(function initPwa(){
 const applyIcon=src=>{
  const ic=$('#app-icon');if(ic)ic.href=src;
  const mf={name:'Capybaraskolan',short_name:'Capybaraskolan',start_url:location.href,display:'standalone',background_color:'#d9f1ec',theme_color:'#2f8f83',icons:[{src,sizes:'180x180',type:'image/png'}]};
  const mEl=$('#app-manifest');if(mEl)mEl.href='data:application/manifest+json;charset=utf-8,'+encodeURIComponent(JSON.stringify(mf));
 };
 try{
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180' width='180' height='180'>
   <defs>
    <linearGradient id='bg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#39a396'/><stop offset='100%' stop-color='#226e64'/></linearGradient>
    <linearGradient id='fur' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#d9a66c'/><stop offset='100%' stop-color='#ad743c'/></linearGradient>
    <linearGradient id='snout' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#824f24'/><stop offset='100%' stop-color='#5e3616'/></linearGradient>
   </defs>
   <rect width='180' height='180' fill='url(#bg)'/>
   <circle cx='90' cy='96' r='72' fill='#eaf8f5'/>
   <circle cx='34' cy='42' r='3' fill='#ffd166'/><circle cx='148' cy='46' r='3.5' fill='#ffd166'/><circle cx='142' cy='136' r='2.5' fill='#ffd166'/>
   <ellipse cx='90' cy='154' rx='46' ry='24' fill='#b67d44'/>
   <ellipse cx='52' cy='66' rx='13' ry='16' transform='rotate(-22 52 66)' fill='#6e411d'/>
   <ellipse cx='53' cy='67' rx='7' ry='10' transform='rotate(-22 53 67)' fill='#965d30'/>
   <ellipse cx='128' cy='66' rx='13' ry='16' transform='rotate(22 128 66)' fill='#6e411d'/>
   <ellipse cx='127' cy='67' rx='7' ry='10' transform='rotate(22 127 67)' fill='#965d30'/>
   <path d='M44 98 C44 68 62 58 90 58 C118 58 136 68 136 98 C136 128 118 140 90 140 C62 140 44 128 44 98 Z' fill='url(#fur)'/>
   <ellipse cx='57' cy='107' rx='10' ry='6' fill='#ef6f9a' opacity='.35'/>
   <ellipse cx='123' cy='107' rx='10' ry='6' fill='#ef6f9a' opacity='.35'/>
   <ellipse cx='67' cy='91' rx='6.5' ry='5.5' fill='#231810'/>
   <ellipse cx='113' cy='91' rx='6.5' ry='5.5' fill='#231810'/>
   <circle cx='69' cy='89' r='2.2' fill='#fff'/>
   <circle cx='115' cy='89' r='2.2' fill='#fff'/>
   <path d='M60 82 Q67 79 73 82' stroke='#5e3616' stroke-width='2.5' stroke-linecap='round' fill='none'/>
   <path d='M107 82 Q113 79 120 82' stroke='#5e3616' stroke-width='2.5' stroke-linecap='round' fill='none'/>
   <rect x='64' y='96' width='52' height='36' rx='18' fill='url(#snout)'/>
   <ellipse cx='79' cy='109' rx='3.2' ry='4.5' transform='rotate(-15 79 109)' fill='#2b1608'/>
   <ellipse cx='101' cy='109' rx='3.2' ry='4.5' transform='rotate(15 101 109)' fill='#2b1608'/>
   <path d='M81 121 Q86 126 90 121 Q94 126 99 121' stroke='#2b1608' stroke-width='2.5' stroke-linecap='round' fill='none'/>
   <circle cx='90' cy='46' r='16' fill='#ff9f1c' stroke='#d97706' stroke-width='1.5'/>
   <circle cx='85' cy='41' r='4' fill='#ffd166' opacity='.75'/>
   <path d='M90 30 V24' stroke='#5e3616' stroke-width='3' stroke-linecap='round'/>
   <ellipse cx='100' cy='25' rx='10' ry='4.5' transform='rotate(-22 100 25)' fill='#2e9e5b'/>
   <ellipse cx='81' cy='26' rx='8' ry='3.8' transform='rotate(20 81 26)' fill='#4caf7a'/>
  </svg>`;
  const img=new Image();
  img.onload=()=>{
   const c=document.createElement('canvas');c.width=180;c.height=180;
   const g=c.getContext('2d');
   if(g){g.drawImage(img,0,0,180,180);applyIcon(c.toDataURL('image/png'))}
   const custom=new Image();
   custom.onload=()=>applyIcon('ikon.png');
   custom.src='ikon.png';
  };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 }catch(e){}
})();

let PT,PX='',jsErr='';
window.addEventListener('error',e=>{
 const f=(e.filename||'').split('/').pop().split('?')[0];
 jsErr=`${f?f+': ':''}${e.message} (rad ${e.lineno})`;
});

function burst(){
 let box=$('#confetti');
 if(!box){box=document.createElement('div');box.id='confetti';document.body.appendChild(box)}
 const icons=['⭐','✨','💖','🎉','🌟','🎈'];
 for(let i=0;i<24;i++){
  const el=document.createElement('div');
  el.className='cf-p';
  el.textContent=icons[rnd(icons.length)];
  el.style.left=(4+rnd(92))+'%';
  el.style.animationDelay=(rnd(35)*10)+'ms';
  el.style.setProperty('--d',(1.4+rnd(9)*0.12)+'s');
  box.appendChild(el);
  setTimeout(()=>el.remove(),2600);
 }
}

const today=()=>new Date().toLocaleDateString('sv-SE');
function dayInc(){
 const t=today();
 if(!S.day||S.day.d!==t)S.day={d:t,n:0,b:0};
 S.day.n++;
 let m='';
 if(S.day.n>=3&&!S.day.b){S.day.b=1;S.stars+=3;burst();m='<p>🎯 Dagens mål klart! +3 ⭐</p>'}
 save();
 return m;
}
function dayBar(){
 const n=(S.day&&S.day.d===today())?S.day.n:0;
 return`<div class="card"><b>🎯 Dagens mål:</b> ${Math.min(n,3)} av 3 omgångar<div class="bar"><i style="width:${Math.min(100,n/3*100)}%"></i></div>${n>=3?'<p>🦫 Wow, du klarade dagens mål!</p>':''}</div>`;
}

const SUBJ=[
 ['klockan','🕒 Klockan'],
 ['matte','➕ Matte'],
 ['svenska','📖 Svenska'],
 ['engelska','🇬🇧 Engelska'],
 ['franska','🇫🇷 Franska'],
 ['mult','✖️ Gångertabellen'],
 ['alpha','🔤 Alfabetet'],
 ['no','🌿 NO'],
 ['so','🌍 SO'],
 ['mix','🎲 Blandat'],
 ['plan','📚 Skolplan åk 1–3']
];
const GAMES=[],CUSTOM_VIEWS={},CLEANUPS=[];
const CATS=[
 {id:'math',ico:'🔢',t:'Matte & Klockan',desc:'Siffror, klockan, pengar & gångertabellen',keys:['matte','mult','klockan','money','sub','bal']},
 {id:'sv',ico:'📖',t:'Svenska & Ord',desc:'Bokstäver, läsförståelse, ordpussel & tunggympa',keys:['svenska','alpha','trace','read','word','pop','tongue']},
 {id:'lang',ico:'🌍',t:'Franska & Engelska',desc:'Glosor med uttal och bildstöd',keys:['franska','engelska']},
 {id:'world',ico:'🌿',t:'Upptäck världen',desc:'Natur, djur, trafik & samhälle',keys:['no','so','plan']},
 {id:'play',ico:'🎮',t:'Lek & Pyssel',desc:'Prickar, skrapkort & memory',keys:['dots','scratch','mem']},
 {id:'mix',ico:'🎲',t:'Blandat',desc:'En mix av alla ämnen',keys:['mix'],direct:'mix'}
];
const allWList=()=>[...SUBJ,...GAMES.map(g=>[g.k,g.t])];
const itemMeta=k=>{
 const s=SUBJ.find(x=>x[0]===k);
 if(s)return{t:s[1],fn:`start('${k}')`};
 const g=GAMES.find(x=>x.k===k);
 return g?{t:g.t,fn:g.fn}:null;
};

const NUM_SV=['noll','en','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva','tolv','tretton','fjorton','femton','sexton','sjutton','arton','nitton','tjugo'];
function weekKey(){
 const d=new Date(),t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
 t.setUTCDate(t.getUTCDate()+4-(t.getUTCDay()||7));
 const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));
 return t.getUTCFullYear()+'-W'+Math.ceil((((t-y)/86400000)+1)/7);
}
function weekData(){
 const w=weekKey();
 if(!S.wk||S.wk.w!==w)S.wk={w,done:{},b:0};
 return S.wk;
}
function weekInc(k){
 const wl=allWList(),wk=weekData();
 if(!wl.some(x=>x[0]===k)||wk.done[k])return'';
 wk.done[k]=1;
 const rem=wl.length-Object.keys(wk.done).length;
 let m='';
 if(rem===0&&!wk.b){wk.b=1;S.kp=(S.kp||0)+5;burst();m='<p style="font-size:22px">🏆 Veckouppdraget klart! +5 🍬</p>'}
 else if(rem>0)m=`<p>🗓️ Veckouppdraget: <b>bara ${NUM_SV[rem]||rem} kvar!</b></p>`;
 save();
 return m;
}
function weekBar(){
 const wl=allWList(),wk=weekData(),done=Object.keys(wk.done).length,tot=wl.length,rem=tot-done;
 const lbl=rem===0?'Alla klara! +5 🍬':done===0?`${NUM_SV[tot]||tot} övningar i veckan`:`Bara ${NUM_SV[rem]||rem} kvar!`;
 const chips=wl.map(([k,t])=>{
  const ok=!!wk.done[k],g=GAMES.find(x=>x.k===k),fn=g?g.fn:`start('${k}')`;
  return`<button class="wchip ${ok?'ok':''}" onclick="${fn}">${ok?'✅':t.split(' ')[0]} ${esc(t.split(' ').slice(1).join(' '))}</button>`;
 }).join('');
 return`<div class="card"><b>🏆 Veckouppdraget (+5 🍬):</b> <span style="color:var(--acc);font-weight:600">${lbl}</span><div class="bar" style="margin:6px 0"><i style="width:${done/tot*100}%"></i></div><div class="wgrid">${chips}</div>${rem===0?'<p style="margin:6px 0 0">🎉 Grymt jobbat! Du klarade alla övningar den här veckan!</p>':''}</div>`;
}

let actx=null,svVoice=null,spTimer=null,praiseAudio=null,badPraise={};
function stopPraise(){try{if(praiseAudio){praiseAudio.pause();praiseAudio.currentTime=0;praiseAudio=null}}catch(e){}}
function getAC(){try{if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(C)actx=new C()}if(actx&&actx.state==='suspended')actx.resume();return actx}catch(e){return null}}
function fanfare(big=0){
 if(S.mute)return;
 const c=getAC();if(!c)return;
 try{
  const now=c.currentTime,notes=big?[523.25,659.25,783.99,987.77,1046.5]:[523.25,659.25,783.99,1046.5];
  notes.forEach((f,i)=>{
   const t=now+i*0.072,dur=i===notes.length-1?(big?0.42:0.28):0.16;
   const o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain();
   o.type='triangle';o2.type='sine';o.frequency.setValueAtTime(f,t);o2.frequency.setValueAtTime(f*2,t);
   g.gain.setValueAtTime(0.001,t);g.gain.linearRampToValueAtTime(0.09,t+0.015);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
   const g2=c.createGain();g2.gain.value=0.3;
   o.connect(g);o2.connect(g2);g2.connect(g);g.connect(c.destination);
   o.start(t);o2.start(t);o.stop(t+dur+0.02);o2.stop(t+dur+0.02);
  });
 }catch(e){}
}
function beep(ok){
 if(S.mute)return;
 if(ok){fanfare(0);return}
 const c=getAC();if(!c)return;
 try{
  const now=c.currentTime;
  [330,261.63].forEach((f,i)=>{
   const t=now+i*0.09,o=c.createOscillator(),g=c.createGain();
   o.type='triangle';o.frequency.setValueAtTime(f,t);
   g.gain.setValueAtTime(0.001,t);g.gain.linearRampToValueAtTime(0.07,t+0.015);g.gain.exponentialRampToValueAtTime(0.001,t+0.16);
   o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+0.18);
  });
 }catch(e){}
}
function pickVoice(){
 try{
  const vs=speechSynthesis.getVoices().filter(v=>/^sv/i.test(v.lang));
  if(!vs.length)return;
  svVoice=vs.find(v=>/klara/i.test(v.name)&&/enhanced|förbättrad|premium/i.test(v.name))
   ||vs.find(v=>/klara/i.test(v.name))
   ||vs.find(v=>/enhanced|förbättrad|premium|natural|neural/i.test(v.name))
   ||vs.find(v=>!v.localService)||vs[0];
 }catch(e){}
}
try{if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}}catch(e){}

const stripEmoji=s=>String(s).replace(/[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D]/gu,'').replace(/\s+/g,' ').trim();
const clean=s=>stripEmoji(String(s).split('+')[0]).replace(/[^\p{L}\p{N}\s,!.?]/gu,'').trim();
function speak(txt,pitch=1.18,rate=.95,delay=0){
 clearTimeout(spTimer);stopPraise();
 try{
  if(!window.speechSynthesis)return false;
  const t=stripEmoji(txt);if(!t)return true;
  speechSynthesis.cancel();
  const run=()=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='sv-SE';u.pitch=pitch;u.rate=rate;if(!svVoice)pickVoice();if(svVoice)u.voice=svVoice;speechSynthesis.speak(u)}catch(e){}};
  if(delay>0)spTimer=setTimeout(run,delay);else run();
  return true;
 }catch(e){return false}
}
function playPraise(idx){
 const base=`berom${idx+1}`;
 if(badPraise[base])return;
 clearTimeout(spTimer);stopPraise();
 spTimer=setTimeout(()=>{
  const tryExt=exts=>{
   if(!exts.length){badPraise[base]=1;return}
   const a=new Audio(`${base}.${exts[0]}`);
   praiseAudio=a;
   a.onerror=()=>tryExt(exts.slice(1));
   const p=a.play();
   if(p&&p.catch)p.catch(()=>tryExt(exts.slice(1)));
  };
  tryExt(['m4a','mp3']);
 },220);
}
function cvoice(t,ok){
 if(S.mute||!t)return true;
 const good=ok!==undefined?!!ok:!/^(nästan|hoppsan|höger sida)/i.test(t);
 if(good){
  fanfare(0);
  const idx=PR.findIndex(p=>t.toLowerCase().startsWith(p.toLowerCase()));
  if(idx>=0)playPraise(idx);
  return true;
 }
 beep(0);return true;
}
function say(t){
 const s=String(t).replace(/__/g,' vilket tal ').replace(/\+/g,' plus ').replace(/−/g,' minus ').replace(/·/g,' gånger ').replace(/=/g,' är lika med ').replace(/\?/g,' vad? ');
 speak(s,1.18,.94);
}

function pause(){
 PX=['Hoppa 10 hopp','Gör 5 kycklingvingar','Sträck dig högt mot taket','Spring på stället i 20 sekunder'][rnd(4)];
 view='pause';let t=120;clearInterval(PT);
 const d=()=>{const e=$('#pt');if(e)e.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 render();d();
 PT=setInterval(()=>{t--;d();if(t<=0){clearInterval(PT);home()}},1000);
}
function pauseView(){
 return`<div class="card" style="text-align:center"><h2>🤸 Rörelsepaus</h2><div class="stage">${avStage(180)}</div><p class="q">${PX}</p><div class="q" id="pt" style="font-size:48px"></div><button onclick="home()">Klar</button></div>`;
}
function home(){go(curCat?'cat':'home')}
function openCat(id){curCat=id;go('cat')}

function sumG(){
 if(R.rep){
  const c=S.h[R.k].cur;
  let m='<p>Bra jobbat! Tryck Kör igen och se hur mycket du har blivit bättre.</p>';
  if(!c.rd){c.rd=1;S.kp=(S.kp||0)+1;m+='<p>+1 🍬 för att du övade extra!</p>';save()}
  R.sum=m;return;
 }
 const H=S.h=S.h||{},o=H[R.k]&&H[R.k].cur,n=R.qs.length,wq=R.wq||[];
 H[R.k]={prev:o&&{r:o.r,n:o.n},cur:{r:R.right,n,miss:wq}};
 let m='';
 if(o&&o.n===n){
  const d=R.right-o.r;
  m+=`<p>Förra gången: ${o.r} av ${o.n} rätt. Nu: ${R.right} av ${n}.</p>`;
  if(d>0){S.stars+=d;S.kp=(S.kp||0)+d;m+=`<p style="font-size:24px">🎉 Du blev ${d} bättre! +${d} ⭐ +${d} 🍬</p>`}
 }
 if(wq.length)m+=`<button class="big" onclick="startRep()">Öva på de du missade</button>`;
 R.sum=m;save();
}
function startRep(k){
 k=k||R.k;
 const m=(S.h&&S.h[k]&&S.h[k].cur&&S.h[k].cur.miss)||[];
 R={k,qs:shuf(m),i:0,right:0,rep:1};
 view='quiz';lock=false;render();
}
function sug(){
 const H=S.h||{},x=[];
 for(const [k,t] of SUBJ.concat([['custom','📝 Mina läxor']])){
  const e=H[k];
  if(e&&e.cur&&e.cur.miss&&e.cur.miss.length&&!e.cur.rd)x.push({s:e.cur.r/e.cur.n,t:`${t}: ${e.cur.miss.length} att öva på`,a:`startRep('${k}')`});
 }
 const w=(S.al&&S.al.cur&&!S.al.cur.rd&&S.al.cur.wrong)||[];
 if(w.length)x.push({s:(29-w.length)/29,t:`🔤 Alfabetet: ${w.join(' ')}`,a:`start('alphap')`});
 x.sort((a,b)=>a.s-b.s);
 return x.length?`<div class="card"><h2>Det här kan du öva på</h2>${x.slice(0,3).map(r=>`<div class="item"><span>${r.t}</span><button onclick="${r.a}">Öva</button></div>`).join('')}<p class="small">Övar du extra och blir bättre får du kioskpoäng 🍬</p></div>`:'';
}
function rwd(){
 const L=S.rw||[];if(!L.length)return'';
 const k=S.kp||0;
 return`<div class="card"><h2>🍬 Kiosken</h2><p class="small">Du har ${k} kioskpoäng.</p>${L.map((r,i)=>`<div class="item"><span>${esc(r.n)}<div class="bar"><i style="width:${Math.min(100,k/r.c*100)}%"></i></div></span><button ${k<r.c?'disabled style="opacity:.5"':''} onclick="claim(${i})">🍬 ${r.c}</button></div>`).join('')}${(S.cl||[]).length?`<p class="small">Inlöst senast: ${esc(S.cl[S.cl.length-1].n)}</p>`:''}</div>`;
}
function claim(i){
 const r=S.rw[i];if((S.kp||0)<r.c)return;
 S.kp-=r.c;(S.cl=S.cl||[]).push({n:r.n,d:new Date().toLocaleDateString('sv-SE')});
 save();burst();fanfare(1);render();
}
function rwForm(){
 return`<div class="card"><h2>Kiosk-belöningar</h2><p class="small">Kioskpoäng får hon när hon övar extra på det hon missat och när hon blir bättre än förra gången.</p><input id="rn" placeholder="Belöning, t.ex. Lördagsgodis"><input id="rc" type="number" min="1" placeholder="Kostar så många kioskpoäng"><button class="big" style="width:100%" onclick="addR()">Lägg till belöning</button>${(S.rw||[]).map((r,i)=>`<div class="item"><span>${esc(r.n)} (${r.c} 🍬)</span><button onclick="delR(${i})" aria-label="Ta bort">✕</button></div>`).join('')}${(S.cl||[]).length?'<h2>Inlösta</h2>'+S.cl.slice(-8).map(c=>`<div class="small">${c.d}: ${esc(c.n)}</div>`).join(''):''}</div>`;
}
function addR(){
 const n=$('#rn').value.trim(),c=parseInt($('#rc').value);
 if(!n||!(c>0))return;
 (S.rw=S.rw||[]).push({n,c});save();render();
}
function delR(i){S.rw.splice(i,1);save();render()}
function prog(){
 const H=S.h||{},r=[];
 for(const [k,t] of SUBJ.concat([['custom','📝 Mina läxor']])){
  const e=H[k];
  if(e&&e.prev&&e.cur&&e.prev.n===e.cur.n)r.push(`<div>${t}: ${e.prev.r} → <b>${e.cur.r}</b> av ${e.cur.n} ${e.cur.r>e.prev.r?'📈':''}</div>`);
 }
 if(S.al&&S.al.prev&&S.al.cur)r.push(`<div>🔤 Alfabetet: ${S.al.prev.wrong.length} fel → <b>${S.al.cur.wrong.length}</b> fel ${S.al.cur.wrong.length<S.al.prev.wrong.length?'📈':''}</div>`);
 return r.length?`<div class="card"><h2>Din utveckling</h2>${r.join('')}</div>`:'';
}

let view='home',curCat=null,R=null,lock=false,unlocked=false,pinErr='',impMsg='',readMsg='',bkMsg='',confirmClear=false;
function nav(){
 return`<div class="nav">${[['home','Hem'],['shop','Affär'],['parent','🔒 Läxor']].map(([v,t])=>`<button class="${view===v||(v==='home'&&view==='cat')?'on':''}" onclick="go('${v}')">${t}</button>`).join('')}</div>`;
}
function go(v){
 clearInterval(PT);clearTimeout(spTimer);stopPraise();
 CLEANUPS.forEach(fn=>{try{fn()}catch(e){}});
 if(v==='home')curCat=null;
 if(v!=='parent'){unlocked=false;impMsg='';readMsg='';bkMsg='';confirmClear=false}
 pinErr='';avAnim='';view=v;R=null;render();
}
function checkPin(){
 const p=($('#epin').value||'').trim();
 if(p===PIN){unlocked=true;pinErr='';render()}else{pinErr='Fel kod, försök igen.';render()}
}
function start(k){
 if(k.startsWith('alpha'))return startA(k);
 if(k==='custom'){const qs=shuf(S.custom).slice(0,8);R={k,qs,i:0,right:0}}
 else if(k==='mix'){const ks=shuf(['klockan','matte','svenska','engelska','franska','mult','no','so']).slice(0,6);R={k,qs:ks.map(x=>GEN[x]()),i:0,right:0}}
 else R={k,qs:Array.from({length:5},()=>GEN[k]()),i:0,right:0};
 view='quiz';lock=false;render();
}
function nextQ(){
 R.i++;R.fb=null;R.pick=null;R.ok=false;R.showHow=false;lock=false;
 if(R.i>=R.qs.length){
  R.k.startsWith('alpha')?sumA():sumG();
  R.sum=(R.sum||'')+dayInc()+weekInc(R.k==='alphap'?'alpha':R.k)+(S.day.n%2===0?'<p><button onclick="pause()">🤸 Ta en 2 minuters paus</button></p>':'');
  if(R.right===R.qs.length&&!R.rep&&R.k!=='alphap'){S.stars+=2;save();R.bonus=1;burst();fanfare(1)}
 }
 render();
}
function ans(v){
 if(lock)return;
 if(!String(v).trim())return;
 lock=true;
 const q=R.qs[R.i],ok=String(v).trim().toLowerCase()===String(q.a).trim().toLowerCase();
 if(ok){R.right++;if(!R.k.startsWith('alpha')&&!R.rep){S.stars++;save()}}
 else if(R.k.startsWith('alpha'))(R.wrong=R.wrong||[]).push(q.l);
 else(R.wq=R.wq||[]).push(q);
 R.fb=ok?'✅ '+PR[rnd(PR.length)]:`💛 Nästan! Svaret är ${q.a}`;
 R.pick=v;R.ok=ok;
 if(!ok&&q.how)R.showHow=true;
 cvoice(clean(R.fb),ok);
 render();
 if(ok||!q.how)setTimeout(nextQ,ok?950:1800);
}

function buy(id){const i=ITEMS.find(x=>x.id===id);if(S.stars<i.c)return;S.stars-=i.c;S.owned.push(id);S.worn[i.slot]=id;save();setAvAnim('jump',750);burst();fanfare(1);render()}
function wear(id){const i=ITEMS.find(x=>x.id===id);S.worn[i.slot]=S.worn[i.slot]===id?null:id;save();if(S.worn[i.slot])setAvAnim('pet',600);render()}
function setAv(a){S.av=a;save();setAvAnim('jump',700);render()}
function setScene(sc){S.scene=sc;save();render()}

function addQ(){
 const s=$('#ps').value,q=$('#pq').value.trim(),a=$('#pa').value.trim();
 if(!q||!a)return;
 const item={s,q:`${s}: ${q}`,a,t:1};
 if(s==='Franska'){
  const fr=a.replace(/'/g,'');
  item.v=`<button type="button" class="small" style="padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600" onclick="speakFr('${fr}')">🇫🇷 Lyssna på uttalet</button>`;
 }
 S.custom.push(item);confirmClear=false;save();render();
}
function importQ(){
 const raw=($('#pbulk').value||'').trim();
 if(!raw){impMsg='Klistra in frågorna i rutan först.';render();return}
 let added=0;
 if(raw.startsWith('[')){
  try{
   const arr=JSON.parse(raw);
   if(Array.isArray(arr))arr.forEach(x=>{
    if(x&&x.q&&x.a){
     const item={s:x.s||'Läxa',q:String(x.q),a:String(x.a)};
     if(Array.isArray(x.o)&&x.o.length>=2)item.o=x.o.map(String);else item.t=1;
     if(x.how)item.how=x.how;
     if(x.v)item.v=x.v;
     S.custom.push(item);added++;
    }
   });
  }catch(e){impMsg='Kunde inte läsa texten. Kontrollera formatet.';render();return}
 }else{
  raw.split(/\r?\n/).forEach(line=>{
   const cleanLine=line.replace(/^[-*•]\s*/,'').trim();
   if(!cleanLine)return;
   const p=cleanLine.split('|').map(x=>x.trim());
   if(p.length<2)return;
   let s='Läxa',q='',a='',opts='',hint='',fr='';
   if(p.length===2){[q,a]=p}
   else{[s,q,a,opts='',hint='',fr='']=p}
   if(!q||!a)return;
   const fullQ=q.includes(':')?q:`${s}: ${q}`;
   const item={s,q:fullQ,a};
   if(opts){
    const arr=opts.split(',').map(x=>x.trim()).filter(Boolean);
    if(!arr.some(x=>x.toLowerCase()===a.toLowerCase()))arr.push(a);
    if(arr.length>=2)item.o=shuf([...new Set(arr)]);else item.t=1;
   }else item.t=1;
   const frTxt=fr||(/^franska$/i.test(s)?((q.match(/“([^”]+)”/)||[])[1]||a):'');
   if(frTxt){
    const safeFr=frTxt.replace(/'/g,'');
    item.v=`<button type="button" class="small" style="padding:6px 14px;min-height:40px;background:var(--sun);color:#4a3600;font-weight:600" onclick="speakFr('${safeFr}')">🇫🇷 Lyssna på “${esc(frTxt)}”</button>`;
   }
   if(hint)item.how={t:'fact',hint,tx:hint,tip:'Prata tillsammans om hur ni tänkte!'};
   S.custom.push(item);added++;
  });
 }
 if(!added){impMsg='Hittade inga giltiga rader. Klistra in blocket från chatten och försök igen.';render();return}
 confirmClear=false;impMsg=`✅ Lade till ${added} frågor i Mina läxor!`;save();render();
}
function clearCustom(){
 if(!confirmClear){confirmClear=true;render();return}
 S.custom=[];confirmClear=false;impMsg='🗑️ Alla sparade läxor är rensade.';save();render();
}
function readDone(){
 S.stars+=3;S.kp=(S.kp||0)+2;S.readCnt=(S.readCnt||0)+1;
 readMsg=`🎉 Härligt! +3 ⭐ och +2 🍬 utdelade (totalt ${S.readCnt} lästa kapitel).`;
 save();burst();fanfare(1);render();
}
function delQ(i){S.custom.splice(i,1);confirmClear=false;save();render()}

const makeBackupCode=()=>'CAPY1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function copyBackup(){
 const el=$('#bkout');
 const code=el?el.value:makeBackupCode();
 if(el){el.focus();el.select();try{el.setSelectionRange(0,code.length)}catch(e){}}
 const okMsg='✅ Sparningskoden är kopierad! Klistra in den i Anteckningar eller skicka den till dig själv.';
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(code).then(()=>{bkMsg=okMsg;render()}).catch(()=>{
   try{document.execCommand('copy');bkMsg=okMsg}catch(e){bkMsg='Markera koden i rutan nedan och tryck Kopiera.'}
   render();
  });
 }else{
  try{document.execCommand('copy');bkMsg=okMsg}catch(e){bkMsg='Markera koden i rutan nedan och tryck Kopiera.'}
  render();
 }
}
function restoreBackup(){
 const raw=($('#bkin').value||'').trim().replace(/\s+/g,'');
 if(!raw){bkMsg='Klistra in en sparningskod i rutan först.';render();return}
 try{
  const b64=raw.replace(/^CAPY1:/i,'');
  const data=JSON.parse(decodeURIComponent(escape(atob(b64))));
  if(!data||typeof data!=='object'||typeof data.stars!=='number')throw new Error('Ogiltig kod');
  S=Object.assign({stars:0,owned:[],worn:{},av:'capy',scene:'winter',custom:[],mstrat:'all',tab:2},data);
  save();
  bkMsg=`✅ Återställde ${S.stars} ⭐, ${S.kp||0} 🍬 och ${(S.owned||[]).length} köpta kläder!`;
  burst();fanfare(1);render();
 }catch(e){
  bkMsg='⚠️ Kunde inte läsa koden. Kontrollera att hela koden från CAPY1: kom med.';
  render();
 }
}

function render(){
 let h=`<div class="top"><h2>🦫 Capybaraskolan</h2><div class="stars" aria-label="Poäng">⭐ ${S.stars} &nbsp; 🍬 ${S.kp||0}</div></div>`;
 if(jsErr)h+=`<div class="card" style="background:var(--bad);color:#fff;font-size:15px">⚠️ ${esc(jsErr)}</div>`;
 if(view==='home'){
  const wk=weekData().done,sc=S.scene||'winter';
  const catBtns=CATS.map(c=>{
   const valid=c.keys.filter(k=>itemMeta(k)),tot=valid.length,done=valid.filter(k=>wk[k]).length,allOk=tot>0&&done===tot;
   const act=c.direct?`start('${c.direct}')`:`openCat('${c.id}')`;
   const sub=tot>1?(allOk?'✅ Klar!':`${done}/${tot} ✓`):(allOk?'✅ Klar!':'Snabbstart');
   return`<button class="big cat-btn" onclick="${act}"><span class="cat-ico">${c.ico}</span><span class="cat-lbl">${c.t}</span><span class="cat-sub ${allOk?'done':''}">${sub}</span></button>`;
  }).join('');
  h+=nav()+`<div class="stage">${avStage(300,'',1)}</div>
  <div class="sc-bar">${[['winter','❄️ Vinter'],['meadow','🌲 Glänta'],['beach','🏝️ Strand'],['space','🌌 Natt']].map(([k,t])=>`<button class="sc-pill ${sc===k?'on':''}" onclick="setScene('${k}')">${t}</button>`).join('')}</div>
  <div class="row"><button style="${S.av==='capy'?'background:var(--acc);color:#fff':''}" onclick="setAv('capy')">🦫 Capy</button><button style="${S.av==='paquito'?'background:var(--acc);color:#fff':''}" onclick="setAv('paquito')">🐶 Paquito</button><button style="${S.av==='horse'?'background:var(--acc);color:#fff':''}" onclick="setAv('horse')">🐴 Häst</button><button onclick="S.mute=!S.mute;save();render()" aria-label="Ljud">${S.mute?'🔇':'🔊'}</button></div>
  <h2>Vad vill du öva på?</h2>
  ${S.custom.length?`<button class="big" style="width:100%;margin-bottom:10px;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="start('custom')">📝 Mina läxor (${S.custom.length})</button>`:''}
  <div class="grid">${catBtns}</div>
  ${dayBar()}${weekBar()}${sug()}${prog()}${rwd()}
  <p class="small">Rätt svar ger 1 ⭐. Alla rätt i en omgång ger 2 extra!</p>`;
 }
 else if(view==='cat'){
  const wk=weekData().done,cat=CATS.find(x=>x.id===curCat)||CATS[0];
  const items=cat.keys.map(k=>({k,...itemMeta(k)})).filter(x=>x.t);
  h+=`<div class="nav"><button onclick="go('home')">← Tillbaka</button></div>
  <div class="card" style="text-align:center;padding:12px 14px"><h2 style="margin:2px 0">${cat.ico} ${cat.t}</h2><p class="small" style="margin:2px 0 0">${cat.desc}</p></div>
  <div class="grid">${items.map(x=>`<button class="big" ${items.length===1?'style="grid-column:1/-1"':''} onclick="${x.fn}">${x.t}${wk[x.k]?' ✓':''}</button>`).join('')}</div>`;
 }
 else if(view==='quiz'){
  const q=R.qs[R.i];
  h+=`<div class="nav"><button onclick="home()">← Tillbaka</button></div>`;
  if(R.k==='mult')h+=`<div class="card" style="padding:10px 12px"><p class="small" style="margin:0 0 6px;font-weight:600">Välj gångertabell (1–10):</p><div class="tab-grid">${[1,2,3,4,5,6,7,8,9,10].map(t=>`<button class="${(S.tab||2)===t?'on':''}" onclick="S.tab=${t};save();start('mult')">${t}:an</button>`).join('')}</div></div>`;
  if(R.k==='matte'&&!R.rep)h+=`<div class="card" style="padding:10px 12px"><p class="small" style="margin:0 0 6px;font-weight:600">Välj räknestrategi:</p><div class="strat-grid">${[['all','🎲 Blandat'],['ten','🔟 Tiokompisar'],['dbl','👯 Dubblor'],['over','🚀 Över 10']].map(([k,t])=>`<button class="${(S.mstrat||'all')===k?'on':''}" onclick="S.mstrat='${k}';save();start('matte')">${t}</button>`).join('')}</div></div>`;
  if(!q)h+=`<div class="card" style="text-align:center"><div class="stage">${avStage(240,'ok')}</div><h2>${R.right} av ${R.qs.length} rätt!</h2>${R.sum||''}${R.bonus?'<p>🎉 Alla rätt! +2 extra ⭐</p>':''}<button class="big" onclick="start('${R.k}')">Kör igen</button> <button class="big" onclick="go('shop')">Till affären</button></div>`;
  else{
   h+=`<div class="bar" aria-hidden="true"><i style="width:${R.i/R.qs.length*100}%"></i></div><div class="card" style="text-align:center">${q.badge?`<div class="pirate">${q.badge}</div>`:''}<div class="q">${esc(q.q)}</div><div class="qtools"><button aria-label="Läs upp" onclick="say(R.qs[R.i].q+' . '+(R.qs[R.i].o||[]).join(' , '))">🔊 Läs upp</button>${q.how?`<button onclick="R.showHow=!R.showHow;render()">💡 ${R.showHow?'Dölj hur':'Visa hur'}</button>`:''}</div>${q.v?`<div style="text-align:center;margin-top:8px">${q.v}</div>`:''}`;
   if(q.t)h+=`<input id="ans" placeholder="Skriv ditt svar" autocomplete="off" onkeydown="if(event.key==='Enter')ans(this.value)"><button class="big" style="width:100%" onclick="ans($('#ans').value)">Svara</button>`;
   else h+=`<div class="opts">${q.o.map(o=>`<button class="${R.fb&&o===q.a?'r':R.pick===o&&R.fb?'w':''}" onclick="ans(this.textContent)">${esc(o)}</button>`).join('')}</div>`;
   h+=`${R.fb?`<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px">${avStage(82,R.ok?'ok':'bad')}<p class="q" aria-live="polite" style="margin:0">${R.fb}</p></div>`:'<p class="q" aria-live="polite"></p>'}${R.showHow&&q.how?howBox(q,!!R.fb):''}${R.fb&&!R.ok&&q.how?`<button class="big" style="width:100%;margin-top:10px" onclick="nextQ()">Nästa fråga →</button>`:''}</div>`;
  }
 }
 else if(view==='pause')h+=pauseView();
 else if(CUSTOM_VIEWS[view])h+=CUSTOM_VIEWS[view].render();
 else if(view==='shop'){
  h+=nav()+`<div class="stage">${avStage(280,'',1)}<p class="small" style="margin:6px 0 2px">Samla stjärnor i övningarna för att köpa kläder och accessoarer!</p></div>`;
  for(const [sl,t] of [['hat','🎩 Hattar & Kronor'],['skirt','👗 Kläder & Mantlar'],['shoes','👟 Skor'],['acc','✨ Accessoarer']]){
   h+=`<div class="card"><h2>${t}</h2>`+ITEMS.filter(i=>i.slot===sl).map(i=>{
    const own=S.owned.includes(i.id),pct=Math.min(100,S.stars/i.c*100);
    return`<div class="item">${itemThumbSvg(i)}<span><b>${i.n}</b>${!own?`<div class="bar" style="margin-top:4px"><i style="width:${pct}%"></i></div>`:''}</span>${own?`<button style="${S.worn[sl]===i.id?'background:var(--acc);color:#fff':''}" onclick="wear('${i.id}')">${S.worn[sl]===i.id?'Ta av':'Ta på'}</button>`:`<button ${S.stars<i.c?'disabled style="opacity:.55"':''} onclick="buy('${i.id}')">⭐ ${i.c} Köp</button>`}</div>`;
   }).join('')+`</div>`;
  }
 }
 else{
  h+=nav();
  if(!unlocked)h+=`<div class="card" style="text-align:center"><h2>🔒 Låst för vuxna</h2><p class="small">Skriv in föräldrakoden för att öppna Läxor och Kiosken.</p><input id="epin" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="5" placeholder="•••••" oninput="if(this.value.length===5)checkPin()" onkeydown="if(event.key==='Enter')checkPin()">${pinErr?`<p class="small" style="color:var(--bad)">${pinErr}</p>`:''}<button class="big" style="width:100%" onclick="checkPin()">Lås upp</button></div>`;
  else h+=`<div class="card"><h2>📖 Läsläxa</h2><p class="small">Har hon läst sitt kapitel i läsläxan? Ge henne stjärnor och kioskpoäng direkt!</p><button class="big" style="width:100%;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="readDone()">📖 Läsläxa läst! Ge +3 ⭐ &amp; +2 🍬</button>${readMsg?`<p class="small" style="color:var(--ok);font-weight:600;margin:8px 0 0">${readMsg}</p>`:''}</div>
   <div class="card"><h2>📋 Snabb-import av veckans läxa</h2><p class="small">Fota matteläxan eller Mamis franskaläxa i chatten, kopiera listan och klistra in den här:</p><textarea id="pbulk" rows="5" placeholder="Franska | Vad betyder “le papillon”? | fjärilen | fjärilen, hunden, katten, fågeln | Uttalas ”pa-pi-jång”! | le papillon"></textarea><button class="big" style="width:100%" onclick="importQ()">Importera frågor</button>${impMsg?`<p class="small" style="font-weight:600;margin:8px 0 0">${impMsg}</p>`:''}</div>
   <div class="card"><h2>Lägg in en enstaka läxa</h2><p class="small">Skriv en fråga och rätt svar.</p>
   <select id="ps">${['Matte','Svenska','Engelska','Franska','NO','SO','Teknik'].map(s=>`<option>${s}</option>`).join('')}</select>
   <input id="pq" placeholder="Fråga, t.ex. Vad heter fjäril på franska?"><input id="pa" placeholder="Rätt svar, t.ex. papillon"><button class="big" style="width:100%" onclick="addQ()">Lägg till</button></div>
   <div class="card"><h2>Sparade läxor (${S.custom.length})</h2>${S.custom.length?S.custom.map((c,i)=>`<div class="item"><span>${esc(c.q)} → <b>${esc(c.a)}</b></span><button onclick="delQ(${i})" aria-label="Ta bort">✕</button></div>`).join('')+`<button style="width:100%;margin-top:8px;background:var(--soft);color:var(--bad);font-weight:600" onclick="clearCustom()">${confirmClear?`⚠️ Tryck igen för att radera alla ${S.custom.length}`:`🗑️ Rensa veckans läxa (${S.custom.length})`}</button>`:'<p class="small">Inga läxor ännu.</p>'}</div>${rwForm()}
   <div class="card"><h2>💾 Säkerhetskopiera &amp; flytta</h2><p class="small">Spara en kod i Anteckningar eller skicka den till en annan iPad/mobil så att stjärnor, godis och kläder aldrig försvinner:</p><button class="big" style="width:100%" onclick="copyBackup()">📋 Kopiera sparningskod</button><textarea id="bkout" rows="2" readonly onclick="this.select()">${esc(makeBackupCode())}</textarea><p class="small" style="margin-top:10px"><b>Återställ från sparad kod:</b></p><textarea id="bkin" rows="2" placeholder="Klistra in sparningskoden (CAPY1:...) här"></textarea><button style="width:100%;background:var(--soft);font-weight:600" onclick="restoreBackup()">♻️ Återställ poäng &amp; läxor</button>${bkMsg?`<p class="small" style="font-weight:600;margin:8px 0 0">${bkMsg}</p>`:''}</div>`;
 }
 $('#app').innerHTML=h;
 if(CUSTOM_VIEWS[view]&&CUSTOM_VIEWS[view].init)CUSTOM_VIEWS[view].init();
}
</script>
if(view==='quiz'&&typeof R!=='undefined'&&R&&R.qs&&R.qs[R.i]){
  const sub=SUBJ.find(x=>x[0]===R.k);
  const badge=sub?`<div style='text-align:center;margin-bottom:4px'><span class='tag'>${sub[1]}</span></div>`:'';
  const wide=(R.qs[R.i].o||[]).some(x=>String(x).length>13);
  h=h.replace(/<div class=['"]card['"]>/,`<div class='card'>${badge}`);
  if(wide)h=h.replace(/class=['"]opts['"]/,`class='opts wide'`);
 }
 $('#app').innerHTML=h;
 if(CUSTOM_VIEWS[view]&&CUSTOM_VIEWS[view].init)CUSTOM_VIEWS[view].init();
}
</script>
<script src="avatar.js?v=7"></script>
<script src="fakta.js?v=4"></script>
<script src="amnen.js?v=11"></script>
<script src="spel.js?v=11"></script>
<script src="ordspel.js?v=18"></script>
<script>render();</script>
</body></html>
</body></html>
