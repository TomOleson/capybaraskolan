(function(){
const PREFS_KEY='capy_dance_prefs';
const esc=s=>String(s||'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const midi=n=>440*Math.pow(2,(n-69)/12);
const lerp=(a,b,t)=>a+(b-a)*t;

let prefs={theme:'meadow',dur:300,mode:'beat',ownBpm:128,turbo:0};
try{const s=JSON.parse(localStorage.getItem(PREFS_KEY)||'{}');if(s&&typeof s==='object')Object.assign(prefs,s);}catch(e){}
if(!['winter','meadow','beach','space','random'].includes(prefs.theme))prefs.theme='meadow';
if(![120,300].includes(prefs.dur))prefs.dur=300;
if(!['beat','own'].includes(prefs.mode))prefs.mode='beat';
prefs.ownBpm=Math.max(75,Math.min(170,Number(prefs.ownBpm)||128));
prefs.turbo=prefs.turbo?1:0;
const savePrefs=()=>{try{localStorage.setItem(PREFS_KEY,JSON.stringify(prefs));}catch(e){}};

const MOVES={
 stretch:{ico:'🙌',lbl:'STRÄCK UPP!',hint:'Räck händerna högt mot taket',cue:['⬆️','✨'],beats:16},
 shoulders:{ico:'🤷',lbl:'AXELRULL!',hint:'Rulla axlarna i stora cirklar',cue:['↻','↺'],beats:16},
 clap:{ico:'👏',lbl:'KLAPPA!',hint:'Klappa händerna i takt',cue:['✨','👏'],beats:16},
 shake:{ico:'🫨',lbl:'SKAKA LOSS!',hint:'Skaka armar, händer & ben',cue:['〰️','〰️'],beats:16},
 sidestep:{ico:'↔️',lbl:'SIDOSTEG!',hint:'Kliv glatt höger och vänster',cue:['⬅️','➡️'],beats:16},
 jump:{ico:'🦘',lbl:'SMÅ HOPP!',hint:'Hoppa rakt upp på din plats',cue:['⬆️','⬆️'],beats:16},
 spin:{ico:'🔄',lbl:'SNURRA!',hint:'Ett lugnt varv på stället',cue:['🔄','🔄'],beats:8},
 run:{ico:'🏃',lbl:'SPRING!',hint:'Snabba fötter på stället',cue:['💨','💨'],beats:16},
 wiggle:{ico:'💃',lbl:'RUMPVICK!',hint:'Vicka glatt i sidled',cue:['〰️','🎵'],beats:16},
 squat:{ico:'🐸',lbl:'GRODHOPP!',hint:'Huka dig ner och poppa upp',cue:['⬇️','⬆️'],beats:16},
 flamingo:{ico:'🦩',lbl:'FLAMINGO!',hint:'Balansera på ett ben',cue:['⚖️','✨'],beats:16},
 swim:{ico:'🏊',lbl:'CAPY-SIM!',hint:'Stora simtag med armarna',cue:['🌊','🌊'],beats:16},
 wave:{ico:'🌊',lbl:'VÅGOR!',hint:'Mjuka vågor med armarna',cue:['〰️','🌊'],beats:16},
 mandarin:{ico:'🍊',lbl:'BALANSERA!',hint:'Mandarin på huvudet – gå fint!',cue:['⚖️','🍊'],beats:16,head:'🍊'},
 penguin:{ico:'🐧',lbl:'PINGVIN!',hint:'Vagga från sida till sida',cue:['⬅️','➡️'],beats:16},
 snowball:{ico:'⛄',lbl:'SNÖBOLL!',hint:'Kasta låtsas-snöbollar åt sidan',cue:['❄️','❄️'],beats:16},
 skate:{ico:'⛸️',lbl:'SKRIDSKO!',hint:'Glid långt åt höger & vänster',cue:['↙️','↘️'],beats:16},
 robot:{ico:'🤖',lbl:'ROBOT!',hint:'Stela, hackiga & coola rörelser',cue:['⚡','⚡'],beats:16},
 rocket:{ico:'🚀',lbl:'RAKET!',hint:'Huka dig & skjut rakt upp!',cue:['🔥','🚀'],beats:16},
 stars:{ico:'✨',lbl:'PLOCKA!',hint:'Fånga stjärnor uppe i taket',cue:['⭐','🌟'],beats:16},
 flap:{ico:'🐦',lbl:'FLAXA!',hint:'Stora glada fågelvingar',cue:['🪶','🪶'],beats:16},
 sneak:{ico:'🦊',lbl:'SMYG!',hint:'Tyst på tå som en räv',cue:['🤫','🐾'],beats:16},
 duck:{ico:'🦆',lbl:'DUCKA!',hint:'Ducka ner under grenen!',cue:['⬇️','⬇️'],beats:16},
 cooldown:{ico:'🌙',lbl:'ANDAS LUGNT',hint:'Följ cirkeln – andas in & ut',cue:['🫧','✨'],beats:16}
};

const THEMES={
 winter:{id:'winter',ico:'❄️',name:'Vinter',sub:'Pingvinparad & snödisco',bpm:132,beatTag:'Snabba bjällror & pop',
  bg:'linear-gradient(180deg,#1e3a5f 0%,#3b82b6 54%,#cbe9f8 82%,#f4fbff 100%)',decos:['❄️','✨','⛄','❄️','🌨️','⭐'],
  warmup:['stretch','shoulders','shake'],main:['penguin','snowball','skate','clap','jump','wiggle','spin','squat','run','flamingo'],
  poses:['Stå som en pingvin!','Superhjälte!','I knäböj!','Som en isstaty!','På ett ben!','Som en liten snöboll!','Vinka glatt!'],
  song:{chords:[[67,71,74],[64,67,71],[60,64,67],[62,66,69]],bass:[55,52,48,50],lead:'bell',freezeChord:[79,83,86,91],
   mel:[{0:79,2:83,4:86,6:83,8:81,10:79,12:83,14:81},{0:76,2:79,4:83,6:81,8:79,10:76,12:79,14:81},{0:84,2:83,4:79,6:76,8:79,10:84,12:86,14:83},{0:86,2:84,4:81,6:78,8:81,10:83,12:81,14:78}]}},
 meadow:{id:'meadow',ico:'🌲',name:'Glänta',sub:'Gläntans djurparty',bpm:136,beatTag:'Upptempo marimba-pop',
  bg:'linear-gradient(180deg,#56c2f5 0%,#9be7ff 46%,#79c956 76%,#3f8f3d 100%)',decos:['🌼','🦋','🍀','🌸','🍃','☁️'],
  warmup:['stretch','clap','shake'],main:['squat','flap','sneak','wiggle','sidestep','duck','run','spin','jump','flamingo'],
  poses:['Smyg som en räv!','På ett ben som en fågel!','Stora vingar!','Superhjälte!','Som en liten sten!','Tokig grimas!','Vinka som en kändis!'],
  song:{chords:[[60,64,67],[65,69,72],[57,60,64],[55,59,62]],bass:[48,53,45,43],lead:'marimba',freezeChord:[72,76,79,84],
   mel:[{0:76,2:79,4:76,6:72,8:74,10:76,12:79,14:76},{0:81,2:77,4:84,6:81,8:79,10:77,12:76,14:77},{0:76,2:72,4:69,6:72,8:76,10:81,12:79,14:76},{0:74,2:79,4:83,6:81,8:79,10:77,12:74,14:76}]}},
 beach:{id:'beach',ico:'🏝️',name:'Strand',sub:'Mandarinfest vid havet',bpm:140,beatTag:'Partysteel & calypso',
  bg:'linear-gradient(180deg,#26b3e8 0%,#6ee2f5 48%,#1aa6c7 68%,#fbd38d 82%,#f6ad55 100%)',decos:['🍊','🌴','🐚','☀️','🌊','🌺'],
  warmup:['stretch','wave','shake'],main:['swim','mandarin','wave','sidestep','wiggle','jump','clap','spin','stars','flamingo'],
  poses:['Balansera mandarinen!','Surfar-pose!','På ett ben!','Osynlig high-five!','Händerna i luften!','Som en sjöstjärna!','Solbrille-pose!'],
  song:{chords:[[65,69,72],[62,65,69],[58,62,65],[60,64,67]],bass:[53,50,46,48],lead:'steel',freezeChord:[77,81,84,89],
   mel:[{0:81,3:84,6:81,8:79,10:77,12:81,14:79},{0:77,3:81,6:86,8:84,10:81,12:79,14:77},{0:74,3:77,6:82,8:81,10:77,12:74,14:77},{0:79,3:76,6:84,8:82,10:81,12:79,14:76}]}},
 space:{id:'space',ico:'🌌',name:'Natt',sub:'Rymddisco bland stjärnor',bpm:144,beatTag:'Snabb rymddisco',
  bg:'linear-gradient(180deg,#0f102e 0%,#261a59 48%,#4b2278 78%,#1e1b4b 100%)',decos:['⭐','🪐','✨','🚀','🌟','💫'],
  warmup:['shoulders','stretch','clap'],main:['robot','rocket','stars','sidestep','spin','wiggle','run','jump','duck','flamingo'],
  poses:['Stel som en robot!','Astronaut på månen!','Fånga en stjärna!','Superhjälte!','Som en raket!','Tokig rymdgrimas!','Helt viktlös!'],
  song:{chords:[[57,60,64],[53,57,60],[60,64,67],[55,59,62]],bass:[45,41,48,43],lead:'synth',freezeChord:[69,72,76,81],
   mel:[{0:81,4:84,6:83,8:81,10:79,12:76,14:79},{0:77,4:81,6:84,8:83,10:81,12:79,14:76},{0:79,4:88,6:86,8:84,10:83,12:79,14:81},{0:86,4:83,6:79,8:81,10:83,12:84,14:83}]}}
};

if(!document.getElementById('dans-styles')){
 const st=document.createElement('style');st.id='dans-styles';
 st.textContent=`
#dance-entry-card{background:linear-gradient(135deg,#fff0f6 0%,#e0f7fa 100%);color:#1e3a36;border:2.5px solid var(--acc);border-radius:20px;padding:10px 12px;margin:8px 0;display:flex;align-items:center;gap:10px;cursor:pointer;box-shadow:0 4px 12px rgba(47,143,131,.16);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#dance-entry-card:active{transform:translateY(2px)}
.dn-theme-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}
.dn-theme-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:11px 8px;border-radius:16px;background:var(--soft);min-height:76px;box-shadow:0 3px 0 rgba(35,64,59,.14)}
.dn-theme-btn.on{background:linear-gradient(180deg,#39a396 0%,var(--acc) 100%);color:#fff;box-shadow:0 3px 0 var(--acc2)}
.dn-theme-btn.rnd{grid-column:1/-1;min-height:52px;flex-direction:row;gap:8px}
.dn-theme-btn.rnd.on{background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);color:#fff;box-shadow:0 3px 0 #b83b66}
.dn-tap-dot{display:inline-block;width:16px;height:16px;border-radius:50%;background:var(--pink);vertical-align:middle;margin-left:6px;transition:transform .08s,opacity .08s;opacity:.35}
.dn-tap-dot.lit{transform:scale(1.45);opacity:1}
#dance-overlay{position:fixed;inset:0;z-index:900;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;color:#fff;font-family:Fredoka,"Trebuchet MS",system-ui,sans-serif;height:100vh;height:100dvh;padding:max(8px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;--beat-s:.44s}
#dance-overlay.dn-freeze-frame{box-shadow:inset 0 0 0 12px #bae6fd,inset 0 0 55px rgba(56,189,248,.6)}
#dance-overlay.dn-melt-frame{box-shadow:inset 0 0 0 12px #f5d0fe,inset 0 0 55px rgba(217,70,239,.5)}
#dance-overlay.dn-beat-pulse .dn-floor-ring{transform:scale(1.1);opacity:.95}
#dance-overlay.dn-beat-pulse .dn-spot{opacity:.34}
#dance-overlay.dn-cooldown::after{content:'';position:absolute;inset:0;background:rgba(15,23,42,.38);pointer-events:none;z-index:1}
.dn-deco{position:absolute;pointer-events:none;opacity:.52;font-size:clamp(22px,3.6vw,40px);animation:dnFloat 6s ease-in-out infinite;z-index:0}
.dn-spot{position:absolute;top:-15%;width:38%;height:125%;pointer-events:none;background:radial-gradient(ellipse at top,rgba(255,255,255,.4) 0%,rgba(255,255,255,0) 70%);opacity:.16;transition:opacity .12s;z-index:0}
.dn-spot-l{left:2%;transform:rotate(-16deg);transform-origin:50% 0%}.dn-spot-r{right:2%;transform:rotate(16deg);transform-origin:50% 0%}
@keyframes dnFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.dn-top{position:relative;z-index:4;display:flex;align-items:center;gap:10px;padding:2px 2px 4px}
.dn-energy-wrap{flex:1;min-width:0}
.dn-energy-track{position:relative;height:18px;background:rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.55);border-radius:999px;overflow:hidden}
.dn-energy-fill{height:100%;width:0%;background:linear-gradient(90deg,#ffd166 0%,#ff85ad 42%,#5cc8b9 74%,#818cf8 100%);border-radius:999px;transition:width .25s linear}
.dn-marks{display:flex;justify-content:space-between;align-items:center;padding:2px 4px 0;font-size:13px;line-height:1;text-shadow:0 1px 4px rgba(0,0,0,.45)}
.dn-marks span{opacity:.55;transition:transform .2s,opacity .2s}.dn-marks span.on{opacity:1;transform:scale(1.28)}
.dn-pill{background:rgba(0,0,0,.38);border:1.5px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 11px;font-size:clamp(12px,2vw,16px);font-weight:600;white-space:nowrap}
.dn-min-pause{width:42px;height:42px;min-height:42px;padding:0;border-radius:50%;background:rgba(0,0,0,.32);color:#fff;font-size:18px;box-shadow:none;opacity:.62;flex:0 0 auto}
.dn-center{position:relative;z-index:3;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(4px,1.2vh,10px);text-align:center}
.dn-move-head{text-shadow:0 3px 10px rgba(0,0,0,.4);max-width:96%}
.dn-move-title{font-size:clamp(26px,5.8vh,54px);font-weight:600;line-height:1.05;letter-spacing:.5px}
.dn-move-hint{font-size:clamp(14px,2.6vh,24px);opacity:.95;margin-top:2px}
.dn-stage-row{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(4px,1.8vw,28px);width:100%;max-width:1160px;padding:4px 2px 0}
.dn-cue{font-size:clamp(24px,5.5vh,52px);line-height:1;animation:dnCuePop var(--beat-s) ease-in-out infinite;flex:0 0 auto}
@keyframes dnCuePop{0%,100%{transform:scale(1) translateY(0)}50%{transform:scale(1.18) translateY(-6px)}}
.dn-trio{display:flex;align-items:flex-end;justify-content:center;gap:clamp(0px,1vw,18px);position:relative}
.dn-char{position:relative;display:flex;flex-direction:column;align-items:center;width:clamp(88px,21vw,230px)}
.dn-rig-svg{width:100%;height:auto;max-height:42vh;display:block;overflow:hidden}
.dn-floor-ring{width:68%;height:clamp(10px,1.8vh,16px);border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.52) 0%,rgba(255,255,255,.1) 70%);border:2px solid rgba(255,255,255,.55);margin-top:-18px;transition:transform .12s,opacity .12s}
.dn-breath{position:absolute;left:50%;top:50%;width:min(52vh,52vw);height:min(52vh,52vw);margin-left:calc(min(52vh,52vw)/-2);margin-top:calc(min(52vh,52vw)/-2);border-radius:50%;background:radial-gradient(circle,rgba(196,181,253,.4) 0%,rgba(129,140,248,.14) 55%,rgba(129,140,248,0) 75%);pointer-events:none;z-index:-1;animation:dnBreath 8s ease-in-out infinite}
@keyframes dnBreath{0%,100%{transform:scale(.64);opacity:.48}50%{transform:scale(1.14);opacity:.92}}
.dn-bottom{position:relative;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:10px;background:rgba(15,23,42,.56);border:2px solid rgba(255,255,255,.28);border-radius:20px;padding:8px 12px}
.dn-slot{display:flex;align-items:center;gap:8px;min-width:0;flex:1}
.dn-slot-cur{background:rgba(255,209,102,.24);border:2.5px solid #ffd166;border-radius:14px;padding:5px 10px}
.dn-slot-next{justify-content:flex-end;text-align:right;opacity:.94;padding:5px 8px}
.dn-slot-ico{font-size:clamp(22px,4.2vh,36px);line-height:1;flex:0 0 auto}
.dn-slot-txt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dn-slot-kicker{font-size:clamp(10px,1.5vh,12px);text-transform:uppercase;letter-spacing:.6px;opacity:.82;font-weight:600}
.dn-slot-lbl{font-size:clamp(13px,2.4vh,21px);font-weight:600}
.dn-beat-center{display:flex;flex-direction:column;align-items:center;gap:3px;flex:0 0 auto;min-width:86px}
.dn-dots{display:flex;gap:7px}
.dn-dot{width:clamp(12px,2vh,18px);height:clamp(12px,2vh,18px);border-radius:50%;background:rgba(255,255,255,.28);transition:transform .09s,background .09s}
.dn-dot.lit{background:#ffd166;transform:scale(1.28)}.dn-dot.alert{background:#ff85ad;transform:scale(1.38)}
.dn-cd-mini{font-size:clamp(11px,1.8vh,15px);font-weight:600;min-height:16px;color:#ffd166;letter-spacing:.5px}
.dn-banner{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center;padding:16px}
.dn-banner-box{background:rgba(15,23,42,.74);border:4px solid #fff;border-radius:28px;padding:16px 28px;box-shadow:0 12px 30px rgba(0,0,0,.38);max-width:90%}
.dn-banner-big{font-size:clamp(42px,10vh,90px);font-weight:600;line-height:1.05}
.dn-banner-sub{font-size:clamp(18px,3.6vh,30px);font-weight:600;margin-top:6px;color:#ffd166}
.dn-hud{position:fixed;left:50%;bottom:clamp(74px,13vh,112px);transform:translateX(-50%);z-index:10;display:none;gap:8px;flex-wrap:wrap;justify-content:center;background:rgba(15,23,42,.92);border:2px solid rgba(255,255,255,.35);border-radius:20px;padding:10px 12px;max-width:94vw}
#dance-overlay.dn-hud-open .dn-hud{display:flex}
.dn-hud button{min-height:44px;padding:8px 13px;font-size:15px;font-weight:600;border-radius:14px;background:rgba(255,255,255,.18);color:#fff;box-shadow:none;white-space:nowrap}
.dn-hud button.dn-ice{background:#0ea5e9}.dn-hud button.dn-quit{background:#ef4444}
.dn-done-wrap{position:absolute;inset:0;z-index:11;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.58);padding:16px}
.dn-done-card{background:var(--card,#fff);color:var(--ink,#23403b);border-radius:28px;padding:22px 26px;text-align:center;max-width:440px;width:100%;box-shadow:0 16px 40px rgba(0,0,0,.35)}
.dn-cf{position:absolute;top:-28px;font-size:24px;pointer-events:none;z-index:9;animation:dnCf 2.2s linear forwards}
@keyframes dnCf{0%{transform:translateY(0) rotate(0);opacity:1}85%{opacity:1}100%{transform:translateY(110vh) rotate(540deg);opacity:0}}
@media (orientation:portrait){
 .dn-trio{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 6px;justify-items:center}
 .dn-char{width:clamp(112px,39vw,160px)}
 .dn-rig-svg{max-height:21vh}
 .dn-floor-ring{margin-top:-12px}
 .dn-cue{display:none}
 .dn-bottom{flex-wrap:wrap;gap:6px}
 .dn-beat-center{order:-1;width:100%;flex-direction:row;justify-content:center;gap:12px}
}
`;
 document.head.appendChild(st);
}

const RIG={
 capy:{cx:120,tx:120,ty:152,nx:120,ny:99,alx:80,aly:114,arx:160,ary:114,llx:92,lly:151,lrx:148,lry:151,elx:89,ely:54,erx:151,ery:54,tlx:120,tly:150},
 paquito:{cx:112,tx:112,ty:150,nx:106,ny:102,alx:82,aly:118,arx:130,ary:118,llx:92,lly:154,lrx:129,lry:153,elx:82,ely:64,erx:128,ery:64,tlx:138,tly:140},
 horse:{cx:108,tx:106,ty:132,nx:118,ny:108,alx:127,aly:134,arx:114,ary:130,llx:87,lly:134,lrx:93,lry:130,elx:114,ely:45,erx:142,ery:46,tlx:71,tly:125},
 tufs:{cx:120,tx:120,ty:152,nx:120,ny:94,alx:86,aly:112,arx:154,ary:112,llx:91,lly:152,lrx:149,lry:152,elx:86,ely:54,erx:154,ery:54,tlx:144,tly:142}
};
const CAST=['capy','paquito','horse','tufs'];
function getActiveWorn(){
 try{if(window.CSYNC&&window.CSYNC.getRole&&window.CSYNC.getRole()==='parent'){const eff=window.CSYNC.getEffectiveChildState&&window.CSYNC.getEffectiveChildState();if(eff&&eff.worn&&typeof eff.worn==='object')return eff.worn;}}catch(e){}
 return (typeof S!=='undefined'&&S.worn&&typeof S.worn==='object')?S.worn:{};
}
function showErr(e){
 const box=document.getElementById('dn-err');
 if(box){box.style.display='block';box.textContent='⚠️ '+((e&&e.message)||String(e));}
}
function buildDancerSvg(avId,p){
 const fb='<div style="font-size:clamp(44px,11vh,98px);line-height:1">'+(avId==='paquito'?'🐶':avId==='horse'?'🐴':avId==='tufs'?'🧡':'🦫')+'</div>';
 try{
  if(typeof ITEMS==='undefined'||typeof drawHat!=='function')return fb;
  if(typeof migratePetSlot==='function')migratePetSlot();
  const worn=getActiveWorn(),it=k=>ITEMS.find(i=>i.id===worn[k]);
  const sk=it('skirt'),sh=it('shoes'),ha=it('hat'),rawAcc=it('acc');
  const hd=it('hand')||(rawAcc&&rawAcc.slot==='hand'?rawAcc:null);
  const ac=rawAcc&&rawAcc.slot==='acc'?rawAcc:null;
  const pet=it('pet')||(rawAcc&&rawAcc.slot==='pet'?rawAcc:null);
  const avo=ha&&ha.id==='avocado',hasScarf=ac&&['scarf','blue_scarf','rainbow_scarf','royal_boa'].includes(ac.id);
  const id='d'+p,g=(part,inner)=>'<g class="dp-'+part+'">'+inner+'</g>';
  const vb='viewBox="-56 -64 352 280"';
  const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,avId==='paquito'?'P':avId==='horse'?'H':'C'):'';
  const sSlv=(x,y,sw,shh,ang)=>typeof drawSleevePatch==='function'?drawSleevePatch(sk,x,y,sw,shh,ang):'';

  if(avId==='tufs'){
   const ED='#b8491e',CR='#fff8ee',CRS='#ebd0b3',EYE='#28140b';
   const fullRuff=!sk||sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt';
   const bp='M94 88 C74 100 68 124 73 148 C77 165 96 170 120 170 C144 170 163 165 167 148 C172 124 166 100 146 88 Z';
   const hp='M120 40 C143 40 161 50 164 68 C167 85 153 98 120 99 C87 98 73 85 76 68 C79 50 97 40 120 40 Z';
   const hRim='M93 96 C80 91 74 80 76 68 C79 50 97 40 120 40 C143 40 161 50 164 68 C166 80 160 91 147 96';
   const tp='M140 134 C156 132 169 124 179 109 C188 94 198 79 212 78 C227 77 235 91 230 107 C225 123 214 140 198 148 C181 157 159 158 139 149 Z';
   return '<svg class="dn-rig-svg" data-av="tufs" '+vb+'>'
    +'<defs>'
    +'<linearGradient id="trphg'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fb9c61"/><stop offset="58%" stop-color="#ec6f39"/><stop offset="100%" stop-color="#d35425"/></linearGradient>'
    +'<linearGradient id="trpbg'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f27d43"/><stop offset="65%" stop-color="#df612d"/><stop offset="100%" stop-color="#c84f21"/></linearGradient>'
    +'<linearGradient id="trpbl'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#73402a"/><stop offset="100%" stop-color="#4d2618"/></linearGradient>'
    +'<linearGradient id="trpta'+id+'" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#c95021"/><stop offset="55%" stop-color="#ee743c"/><stop offset="100%" stop-color="#f9965b"/></linearGradient>'
    +'<linearGradient id="trptip'+id+'" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#6e3824"/><stop offset="100%" stop-color="#4a2316"/></linearGradient>'
    +'<clipPath id="tclb'+id+'"><path d="'+bp+'"/></clipPath><clipPath id="tclh'+id+'"><path d="'+hp+'"/></clipPath><clipPath id="tcta'+id+'"><path d="'+tp+'"/></clipPath>'
    +'</defs>'
    +g('shadow','<ellipse cx="120" cy="175" rx="56" ry="8.5" fill="rgba(15,23,42,.22)"/><ellipse cx="182" cy="169" rx="22" ry="4.8" fill="rgba(15,23,42,.12)"/>')
    +g('rig',g('torso',
     sBack
     +g('tail','<path d="'+tp+'" fill="url(#trpta'+id+')"/><g clip-path="url(#tcta'+id+')"><path d="M149 126 Q156 143 153 161" stroke="#fff2de" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="M162 114 Q173 136 178 160" stroke="#fff2de" stroke-width="9.5" fill="none" stroke-linecap="round"/><path d="M177 100 Q194 118 208 145" stroke="#fff2de" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M189 90 Q209 103 228 122" stroke="#fff2de" stroke-width="9.5" fill="none" stroke-linecap="round"/><ellipse cx="222" cy="78" rx="20" ry="13" transform="rotate(36 222 78)" fill="url(#trptip'+id+')"/></g><path d="'+tp+'" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/>')
     +(sk&&(sk.id==='cape'||sk.id==='royal')?'<path d="M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z" fill="'+sk.col+'"/>'+(sk.id==='royal'?'<path d="M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z" fill="#fff"/>':''):'')
     +'<path d="'+bp+'" fill="url(#trpbg'+id+')" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><ellipse cx="120" cy="144" rx="31" ry="23" fill="url(#trpbl'+id+')"/>'
     +(fullRuff?'<path d="M92 90 C88 99 89 109 96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114 C151 109 152 99 148 90 Z" fill="'+CR+'"/><path d="M96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114" fill="none" stroke="'+CRS+'" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>':'<path d="M96 90 Q105 104 120 105 Q135 104 144 90 Z" fill="'+CR+'"/>')
     +(typeof drawCapyOutfit==='function'?drawCapyOutfit(sk,'tclb'+id):'')
     +g('leg-l','<ellipse cx="90" cy="162" rx="14" ry="8.5" fill="url(#trpbl'+id+')"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,91,165,10,-1,1.02):'<circle cx="82.5" cy="165" r="3.4" fill="#4b2618"/><circle cx="90" cy="166.5" r="3.6" fill="#4b2618"/><circle cx="97.5" cy="165" r="3.3" fill="#4b2618"/>'))
     +g('leg-r','<ellipse cx="150" cy="162" rx="14" ry="8.5" fill="url(#trpbl'+id+')"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,149,165,10,1,1.02):'<circle cx="142.5" cy="165" r="3.3" fill="#4b2618"/><circle cx="150" cy="166.5" r="3.6" fill="#4b2618"/><circle cx="157.5" cy="165" r="3.4" fill="#4b2618"/>'))
     +g('arm-l','<path d="M88 106 C71 111 63 125 69 137 C74 146 88 144 95 134 C99 127 98 117 94 111 Z" fill="url(#trpbg'+id+')"/><path d="M86 107 C71 112 63 125 69 137 C74 145 87 143 94 134" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linecap="round"/>'+sSlv(84,112,13,16,32)+'<ellipse cx="78" cy="133" rx="9.5" ry="8.2" transform="rotate(-22 78 133)" fill="url(#trpbl'+id+')"/>')
     +g('arm-r','<path d="M152 106 C169 111 177 125 171 137 C166 146 152 144 145 134 C141 127 142 117 146 111 Z" fill="url(#trpbg'+id+')"/><path d="M154 107 C169 112 177 125 171 137 C166 145 153 143 146 134" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linecap="round"/>'+sSlv(156,112,13,16,-32)+'<ellipse cx="162" cy="133" rx="9.5" ry="8.2" transform="rotate(22 162 133)" fill="url(#trpbl'+id+')"/>'+(hd&&typeof drawHeldItem==='function'?drawHeldItem(hd,166,122,.86,-20,0,0):''))
     +(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf?'<path d="M86 100 Q120 109 154 100" stroke="'+sk.col+'" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="120" cy="105" r="4.2" fill="#ffd166"/>':'')
     +(typeof drawNeckAcc==='function'?drawNeckAcc(ac,'C'):'')
     +g('head',(avo&&typeof drawAvocadoHoodBack==='function'?drawAvocadoHoodBack('C'):'')
      +g('ear-l','<path d="M74 60 C63 52 59 35 67 26 C75 18 90 22 103 42 L106 46 L81 66 Z" fill="'+CR+'" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><path d="M76 57 C68 50 65 37 71 30 C77 24 88 28 97 44 Z" fill="#ec6f39"/><path d="M72 44 Q82 42 86 49 Q78 49 74 52 Z" fill="'+CR+'" opacity=".92"/>')
      +g('ear-r','<path d="M166 60 C177 52 181 35 173 26 C165 18 150 22 137 42 L134 46 L159 66 Z" fill="'+CR+'" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><path d="M164 57 C172 50 175 37 169 30 C163 24 152 28 143 44 Z" fill="#ec6f39"/><path d="M168 44 Q158 42 154 49 Q162 49 166 52 Z" fill="'+CR+'" opacity=".92"/>')
      +'<ellipse cx="77" cy="81" rx="7" ry="5.5" fill="'+CR+'"/><ellipse cx="163" cy="81" rx="7" ry="5.5" fill="'+CR+'"/>'
      +'<path d="M110 42 Q114 34 119 40 Q123 32 128 40 Q131 36 133 42 Z" fill="#fb9c61" stroke="'+ED+'" stroke-width="1.4" stroke-linejoin="round"/>'
      +'<g clip-path="url(#tclh'+id+')"><path d="'+hp+'" fill="url(#trphg'+id+')"/><ellipse cx="94" cy="83" rx="19" ry="14" fill="'+CR+'"/><ellipse cx="146" cy="83" rx="19" ry="14" fill="'+CR+'"/><ellipse cx="120" cy="85" rx="23" ry="15" fill="'+CR+'"/><ellipse cx="96" cy="51.5" rx="7.6" ry="4.3" transform="rotate(-14 96 51.5)" fill="'+CR+'"/><ellipse cx="144" cy="51.5" rx="7.6" ry="4.3" transform="rotate(14 144 51.5)" fill="'+CR+'"/><path d="M86 94 Q120 101 154 94" fill="none" stroke="'+CRS+'" stroke-width="4" opacity=".42"/></g>'
      +'<path d="'+hRim+'" fill="none" stroke="'+ED+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
      +'<ellipse cx="84" cy="78.5" rx="6.2" ry="3.5" fill="#ff8e8f" opacity=".52"/><ellipse cx="156" cy="78.5" rx="6.2" ry="3.5" fill="#ff8e8f" opacity=".52"/>'
      +'<path d="M87.5 68 Q95.5 57.5 103.5 68" stroke="'+EYE+'" stroke-width="3.1" fill="none" stroke-linecap="round"/><path d="M136.5 68 Q144.5 57.5 152.5 68" stroke="'+EYE+'" stroke-width="3.1" fill="none" stroke-linecap="round"/>'
      +'<path d="M115.6 73.2 Q120 71 124.4 73.2 Q124 77.6 120 78.6 Q116 77.6 115.6 73.2 Z" fill="'+EYE+'"/>'
      +'<path d="M120 78.6 V81.2 M113.5 81.2 Q116.8 84.8 120 81.2 Q123.2 84.8 126.5 81.2" stroke="'+EYE+'" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M116.5 82.8 Q120 88.6 123.5 82.8 Z" fill="#ff8298"/>'
      +(avo&&typeof drawAvocadoHoodFront==='function'?drawAvocadoHoodFront('C'):'')+(typeof drawHeadAcc==='function'?drawHeadAcc(ac,'C'):'')+drawHat(ha,120,42,'C')
      +'<text class="dp-prop" x="120" y="14" font-size="28" text-anchor="middle" visibility="hidden">🍊</text>')
    ))+'</svg>';
  }

  if(avId==='paquito'){
   const FUR='#f3ba7a',SH1='#dc9650',SH2='#c7813e',CRM='#fdf4e3',CRMS='#f2dfc1',PNK='#f6a599',EYE='#2c1810';
   const bp='M88 106 Q78 134 86 164 H136 Q150 156 146 136 Q142 116 122 105 Z';
   return '<svg class="dn-rig-svg" data-av="paquito" '+vb+'>'
    +'<defs><clipPath id="clp'+id+'"><path d="'+bp+'"/></clipPath></defs>'
    +g('shadow','<ellipse cx="112" cy="175" rx="48" ry="8" fill="rgba(15,23,42,.22)"/>')
    +g('rig',g('torso',sBack
     +(sk&&(sk.id==='cape'||sk.id==='royal')?'<path d="M92 106 Q128 106 148 122 L166 164 Q122 167 84 162 Z" fill="'+sk.col+'"/>'+(sk.id==='royal'?'<path d="M84 156 Q124 161 164 158 L166 164 Q122 167 84 162 Z" fill="#fff"/>':''):'')
     +g('tail','<path d="M132 146 Q154 148 166 132 Q176 116 166 98 Q156 108 152 118 Q148 128 134 134 Z" fill="'+FUR+'"/><path d="M148 120 Q152 94 170 92 Q184 96 180 116 Q176 130 162 132 Q166 120 158 114 Q158 124 148 124 Z" fill="'+CRM+'"/>')
     +'<path d="'+bp+'" fill="'+FUR+'"/><path d="M86 106 Q104 116 124 106 L122 116 Q102 124 85 114 Z" fill="'+SH1+'"/>'
     +'<path d="M86 106 Q74 114 80 120 Q72 128 82 134 Q82 144 94 148 Q102 140 106 146 Q116 136 114 124 Q122 122 118 110 Q104 114 86 106 Z" fill="'+CRM+'"/>'
     +(typeof drawPaquitoOutfit==='function'?drawPaquitoOutfit(sk,'clp'+id):'')
     +g('leg-l','<rect x="84" y="150" width="16" height="16" rx="7" fill="'+SH1+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,90,164,0,-1,.96):'<ellipse cx="89" cy="164" rx="11" ry="7" fill="'+FUR+'"/>'))
     +g('leg-r','<rect x="121" y="149" width="16" height="16" rx="7" fill="'+SH1+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,132,163,0,-1,.96):'<ellipse cx="131" cy="163" rx="12" ry="7" fill="'+FUR+'"/>'))
     +g('arm-l','<g transform="translate(82,118)"><path d="M3 -6 C-11 -4 -25 10 -21 22 C-18 30 -7 29 -2 19 C4 10 9 1 7 -5 Z" fill="'+FUR+'" stroke="'+SH1+'" stroke-width="1.9"/>'+sSlv(-2,-3,12,17,38)+'<path d="M-19 20 Q-16 26 -10 23" stroke="'+SH2+'" stroke-width="1.5" fill="none" stroke-linecap="round"/>'+(hd&&typeof drawHeldItem==='function'?drawHeldItem(hd,-22,19,.84,-22,0,0):'')+'</g>')
     +g('arm-r','<g transform="translate(130,118)"><path d="M-3 -6 C11 -4 25 10 21 22 C18 30 7 29 2 19 C-4 10 -9 1 -7 -5 Z" fill="'+FUR+'" stroke="'+SH1+'" stroke-width="1.9"/>'+sSlv(2,-3,12,17,-38)+'<path d="M19 20 Q16 26 10 23" stroke="'+SH2+'" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>')
     +(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf?'<path d="M86 105 Q104 113 122 105" stroke="'+sk.col+'" stroke-width="6.5" fill="none" stroke-linecap="round"/><circle cx="100" cy="109" r="3.8" fill="#ffd166"/>':'')
     +(typeof drawNeckAcc==='function'?drawNeckAcc(ac,'P'):'')
     +g('head',(avo&&typeof drawAvocadoHoodBack==='function'?drawAvocadoHoodBack('P'):'')
      +g('ear-l','<path d="M86 62 L56 26 Q46 34 52 52 Q42 54 46 62 Q40 66 48 72 Q56 80 76 78 Z" fill="'+FUR+'"/><path d="M81 62 L58 34 Q52 44 58 62 Q64 72 75 72 Z" fill="'+PNK+'"/>')
      +g('ear-r','<path d="M124 62 L158 28 Q168 38 160 56 Q172 60 166 68 Q174 74 162 80 Q152 86 134 82 Z" fill="'+FUR+'"/><path d="M129 63 L154 37 Q160 48 152 66 Q146 75 135 74 Z" fill="'+PNK+'"/>')
      +'<path d="M72 66 Q62 70 68 78 Q60 84 70 90 Q76 102 104 106 Q132 106 142 92 Q152 86 144 78 Q150 70 140 64 Q134 42 106 42 Q78 42 72 66 Z" fill="'+FUR+'"/>'
      +'<path d="M70 84 Q78 100 104 104 Q126 104 138 92 Q132 82 120 84 Q104 98 84 82 Q74 80 70 84 Z" fill="'+CRMS+'" opacity=".65"/>'
      +'<path d="M101 42 Q107 42 113 42 L105 64 Q103 64 101 42 Z" fill="'+CRM+'"/><ellipse cx="99" cy="87" rx="17" ry="12.5" fill="'+CRM+'"/>'
      +'<path d="M79 72 Q85 64 91 72" stroke="'+EYE+'" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M111 73 Q117 65 123 73" stroke="'+EYE+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
      +'<path d="M79 60 Q85 56 91 60" stroke="#b56e32" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M111 60 Q118 56 124 61" stroke="#b56e32" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
      +'<ellipse cx="77" cy="83" rx="6" ry="3.8" fill="#f7968b" opacity=".78"/><ellipse cx="124" cy="85" rx="6.8" ry="4.2" fill="#f7968b" opacity=".78"/>'
      +'<path d="M94 80 Q98 78.5 102 80 Q101.5 84.5 98 85.5 Q94.5 84.5 94 80 Z" fill="'+EYE+'"/>'
      +'<path d="M98 85.5 V89.5 M90 88.5 Q94 93 98 89.5 Q103 93 108 88.5" stroke="'+EYE+'" stroke-width="2" fill="none" stroke-linecap="round"/>'
      +'<path d="M95 91.5 Q98 98 101 91.5 Z" fill="#f47280"/>'
      +(avo&&typeof drawAvocadoHoodFront==='function'?drawAvocadoHoodFront('P'):'')+(typeof drawHeadAcc==='function'?drawHeadAcc(ac,'P'):'')+drawHat(ha,107,43,'P')
      +'<text class="dp-prop" x="107" y="16" font-size="28" text-anchor="middle" visibility="hidden">🍊</text>')
    ))+'</svg>';
  }

  if(avId==='horse'){
   const HF='#9c562c',HS1='#7c3f1d',HS2='#5e2c11',HC='#f9ebd7',HCS='#e8d1b5',HM='#3a2013',HMH='#593421',HV='#332018',EYE='#22120a';
   const bp='M68 124 C68 106 86 102 108 104 C128 105 140 112 138 128 C136 144 118 148 96 147 C76 146 68 138 68 124 Z';
   return '<svg class="dn-rig-svg" data-av="horse" '+vb+'>'
    +'<defs><clipPath id="clh'+id+'"><path d="'+bp+'"/></clipPath></defs>'
    +g('shadow','<ellipse cx="108" cy="175" rx="56" ry="8" fill="rgba(15,23,42,.22)"/>')
    +g('rig',g('torso',sBack
     +g('tail','<path d="M72 122 Q54 114 44 126 Q34 140 44 156 Q52 164 62 162 Q54 152 60 142 Q66 134 74 132 Z" fill="'+HM+'"/><path d="M68 125 Q54 120 48 132 Q42 144 48 156 Q46 144 54 134 Q60 128 70 128 Z" fill="'+HMH+'"/>')
     +g('leg-l','<path d="M81 132 Q81 124 87 124 Q92 124 92 132 L93 166 H82 Z" fill="'+HS1+'"/><path d="M80 156 L84 152 L87 156 L90 152 L94 156 L93 163 H81 Z" fill="'+HCS+'"/><path d="M81 163 H93 L94 169 H80 Z" fill="'+HV+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,87,166,0,1,.9):''))
     +g('arm-l','<path d="M122 132 Q122 124 128 124 Q133 124 133 132 L134 168 H123 Z" fill="'+HS1+'"/><path d="M121 158 L125 154 L128 158 L131 154 L135 158 L134 165 H122 Z" fill="'+HCS+'"/><path d="M122 165 H134 L135 171 H121 Z" fill="'+HV+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,128,168,0,1,.9):''))
     +'<path d="'+bp+'" fill="'+HF+'"/><path d="M72 134 Q96 144 132 138 Q124 148 96 147 Q78 146 72 134 Z" fill="'+HS1+'"/>'
     +'<path d="M114 104 Q134 108 137 124 Q136 138 122 143 Q114 132 114 104 Z" fill="'+HC+'"/>'
     +(typeof drawHorseOutfit==='function'?drawHorseOutfit(sk,'clh'+id):'')+(typeof drawHorseMantle==='function'?drawHorseMantle(sk,id):'')
     +g('leg-r','<path d="M84 124 Q78 136 86 148 L88 168 H101 L100 144 Q104 132 96 124 Z" fill="'+HF+'"/><path d="M87 157 L91 153 L94 157 L97 153 L101 157 L101 164 H88 Z" fill="'+HC+'"/><path d="M88 164 H101 L102 170 H87 Z" fill="'+HV+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,95,167,0,1,.92):''))
     +g('arm-r','<path d="M108 130 Q108 120 114 120 Q120 120 120 130 L121 170 H109 Z" fill="'+HF+'"/><path d="M108 159 L112 155 L115 159 L118 155 L122 159 L121 166 H109 Z" fill="'+HC+'"/><path d="M109 166 H121 L122 172 H108 Z" fill="'+HV+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,115,169,0,1,.92):''))
     +g('head',(avo&&typeof drawAvocadoHoodBack==='function'?drawAvocadoHoodBack('H'):'')
      +'<path d="M102 112 L106 66 Q122 62 134 68 L132 114 Q116 116 102 112 Z" fill="'+HF+'"/><path d="M106 52 Q88 64 90 80 Q82 86 88 96 Q82 104 92 112 L105 112 L107 64 Z" fill="'+HM+'"/>'
      +(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf?'<path d="M102 104 Q118 111 134 104" stroke="'+sk.col+'" stroke-width="6.5" fill="none" stroke-linecap="round"/><circle cx="127" cy="107" r="4" fill="#ffd166"/>':'')
      +(typeof drawNeckAcc==='function'?drawNeckAcc(ac,'H'):'')
      +g('ear-r','<path d="M138 44 L148 24 Q154 32 148 48 Z" fill="'+HS1+'"/>')
      +g('ear-l','<path d="M110 46 L102 22 Q114 24 122 42 Z" fill="'+HF+'"/><path d="M111 43 L106 28 Q113 30 118 41 Z" fill="#f49c8e"/>')
      +'<path d="M100 64 Q98 40 126 39 Q150 40 154 62 Q158 84 138 90 Q114 94 102 82 Q98 74 100 64 Z" fill="'+HF+'"/>'
      +'<path d="M112 42 Q128 31 150 38 Q144 41 156 46 Q142 48 152 53 Q134 52 118 48 Q114 54 108 56 Q108 46 112 42 Z" fill="'+HM+'"/>'
      +'<path d="M113 67 Q121 57 129 67" stroke="'+EYE+'" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M139 65 Q145 56 151 65" stroke="'+EYE+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
      +'<ellipse cx="109" cy="77" rx="5.5" ry="3.5" fill="#f48c7f" opacity=".78"/>'
      +(avo&&typeof drawAvocadoHoodFront==='function'?drawAvocadoHoodFront('H'):'')
      +'<ellipse cx="147" cy="78" rx="16.5" ry="13" fill="'+HC+'"/><ellipse cx="149" cy="74.5" rx="2.1" ry="2.8" fill="'+HS2+'"/><ellipse cx="158.5" cy="73.5" rx="1.8" ry="2.5" fill="'+HS2+'"/>'
      +(hd&&typeof drawHeldItem==='function'?drawHeldItem(hd,162,76,.78,42,1,0):'')
      +'<path d="M138 82 Q147 90 156 82" stroke="'+HS2+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
      +(typeof drawHeadAcc==='function'?drawHeadAcc(ac,'H'):'')+drawHat(ha,127,39,'H')
      +'<text class="dp-prop" x="128" y="13" font-size="28" text-anchor="middle" visibility="hidden">🍊</text>')
    ))+'</svg>';
  }

  const CF='#c98e52',CS1='#ab7138',CS2='#875223',CL='#d69d63',CM='#784820',CMH='#945c2e',EYE='#241409';
  const bp='M85 96 C70 112 66 138 74 155 C82 166 102 168 120 168 C138 168 158 166 166 155 C174 138 170 112 155 96 Z';
  return '<svg class="dn-rig-svg" data-av="capy" '+vb+'>'
   +'<defs><clipPath id="clc'+id+'"><path d="'+bp+'"/></clipPath></defs>'
   +g('shadow','<ellipse cx="120" cy="175" rx="52" ry="8" fill="rgba(15,23,42,.22)"/>')
   +(pet&&typeof drawCompanion==='function'?drawCompanion(pet,18,154,.78,1):'')
   +g('rig',g('torso',sBack
    +(sk&&(sk.id==='cape'||sk.id==='royal')?'<path d="M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z" fill="'+sk.col+'"/>'+(sk.id==='royal'?'<path d="M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z" fill="#fff"/>':''):'')
    +'<path d="'+bp+'" fill="'+CF+'"/><ellipse cx="120" cy="139" rx="29" ry="20" fill="'+CL+'" opacity=".65"/>'
    +(typeof drawCapyOutfit==='function'?drawCapyOutfit(sk,'clc'+id):'')
    +g('leg-l','<rect x="83" y="149" width="17" height="15" rx="7" fill="'+CM+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,91,165,10,-1,1.02):'<ellipse cx="88" cy="161" rx="13" ry="9.5" fill="'+CM+'"/>'))
    +g('leg-r','<rect x="140" y="149" width="17" height="15" rx="7" fill="'+CM+'"/>'+(sh&&typeof drawShoeSide==='function'?drawShoeSide(sh,149,165,10,1,1.02):'<ellipse cx="152" cy="161" rx="13" ry="9.5" fill="'+CM+'"/>'))
    +g('arm-l','<g transform="translate(80,114)"><path d="M4 -7 C-10 -6 -25 10 -22 23 C-19 32 -7 31 -1 21 C5 12 10 2 8 -5 Z" fill="'+CF+'" stroke="'+CS1+'" stroke-width="2"/>'+sSlv(-2,-3,14,18,38)+'<ellipse cx="-16" cy="23" rx="9" ry="7.5" transform="rotate(-25 -16 23)" fill="'+CM+'"/></g>')
    +g('arm-r','<g transform="translate(160,114)"><path d="M-4 -7 C10 -6 25 10 22 23 C19 32 7 31 1 21 C-5 12 -10 2 -8 -5 Z" fill="'+CF+'" stroke="'+CS1+'" stroke-width="2"/>'+sSlv(2,-3,14,18,-38)+'<ellipse cx="16" cy="23" rx="9" ry="7.5" transform="rotate(25 16 23)" fill="'+CM+'"/>'+(hd&&typeof drawHeldItem==='function'?drawHeldItem(hd,21,17,.88,-20,0,0):'')+'</g>')
    +(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf?'<path d="M86 100 Q120 109 154 100" stroke="'+sk.col+'" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="120" cy="105" r="4.2" fill="#ffd166"/>':'')
    +(typeof drawNeckAcc==='function'?drawNeckAcc(ac,'C'):'')
    +g('head',(avo&&typeof drawAvocadoHoodBack==='function'?drawAvocadoHoodBack('C'):'')
     +g('ear-l','<ellipse cx="89" cy="48" rx="9.5" ry="10" fill="'+CM+'"/><ellipse cx="90" cy="49" rx="5" ry="5.5" fill="'+CS1+'"/>')
     +g('ear-r','<ellipse cx="151" cy="48" rx="9.5" ry="10" fill="'+CM+'"/><ellipse cx="150" cy="49" rx="5" ry="5.5" fill="'+CS1+'"/>')
     +'<path d="M86 58 C86 45 101 42 120 42 C139 42 154 45 154 58 C156 68 163 75 161 86 C158 96 140 100 120 100 C100 100 82 96 79 86 C77 75 84 68 86 58 Z" fill="'+CF+'"/>'
     +'<path d="M116 42 L118 37 L121 41 L124 37 L125 42" fill="'+CF+'"/>'
     +'<rect x="103" y="63" width="34" height="30" rx="15" fill="'+CM+'"/><ellipse cx="120" cy="69" rx="11" ry="4.5" fill="'+CMH+'" opacity=".55"/>'
     +'<ellipse cx="113" cy="71" rx="2.5" ry="1.9" fill="'+EYE+'"/><ellipse cx="127" cy="71" rx="2.5" ry="1.9" fill="'+EYE+'"/>'
     +'<path d="M120 75 V83 M112 83 Q116 88 120 83 Q124 88 128 83" stroke="'+EYE+'" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M116.5 86 Q120 92 123.5 86 Z" fill="#f47280"/>'
     +'<path d="M88 68 Q94 60 100 68" stroke="'+EYE+'" stroke-width="2.7" fill="none" stroke-linecap="round"/><path d="M140 68 Q146 60 152 68" stroke="'+EYE+'" stroke-width="2.7" fill="none" stroke-linecap="round"/>'
     +'<path d="M88 56 Q94 52.5 100 56" stroke="'+CS2+'" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M140 56 Q146 52.5 152 56" stroke="'+CS2+'" stroke-width="2.1" fill="none" stroke-linecap="round"/>'
     +'<ellipse cx="90" cy="77" rx="6.8" ry="4" fill="#f59288" opacity=".78"/><ellipse cx="150" cy="77" rx="6.8" ry="4" fill="#f59288" opacity=".78"/>'
     +(avo&&typeof drawAvocadoHoodFront==='function'?drawAvocadoHoodFront('C'):'')+(typeof drawHeadAcc==='function'?drawHeadAcc(ac,'C'):'')+drawHat(ha,120,42,'C')
     +'<text class="dp-prop" x="120" y="14" font-size="28" text-anchor="middle" visibility="hidden">🍊</text>')
   ))+'</svg>';
 }catch(e){showErr(e);return fb;}
}

const ZERO={rx:0,ry:0,sx:1,sy:1,tr:0,hr:0,hy:0,al:0,ar:0,ll:0,lr:0,tl:0,er:0,sp:0};
const PKEYS=Object.keys(ZERO);
const FREEZE_POSES=[
 {al:68,ar:-68,tr:-10,hr:8,ll:12,lr:-12},{ry:24,sy:.8,sx:1.12,al:112,ar:-112,hr:6},
 {ry:-10,al:146,ar:-146,hr:-10,ll:10,lr:-10},{lr:-58,al:96,ar:-96,tr:-10,ry:-6},
 {al:138,ar:-22,tr:12,hr:-12,ll:16},{ry:26,sy:.78,sx:1.14,al:-34,ar:34,hr:18},{al:136,ar:-70,tr:-6,hr:-8}
];

function calcPose(mv,ph,isH){
 const b=ph*Math.PI*2,b2=ph*Math.PI,s1=Math.sin(b),c1=Math.cos(b),s2=Math.sin(b2),bnc=Math.abs(s2);
 const p=Object.assign({},ZERO);p.tl=16*s1;p.er=6*s1;
 if(isH){
  if(mv==='stretch'){p.tr=-14+4*s2;p.al=-96+12*s2;p.ar=-78-12*s2;p.hr=-10+4*s2;p.ll=10;p.lr=-6;p.tl=20*s2;}
  else if(mv==='shoulders'){p.hr=14*s2;p.hy=-4*bnc;p.al=-20+22*s1;p.ar=-20-22*s1;p.tr=4*s2;}
  else if(mv==='clap'){p.al=-60+30*s1;p.ar=-38-24*s1;p.ry=-10*bnc;p.hr=8*s1;p.tr=-7*bnc;}
  else if(mv==='shake'){const f=Math.sin(b*2);p.tr=8*f;p.hr=-10*f;p.al=-38*f;p.ar=38*f;p.ll=16*f;p.lr=-16*f;p.tl=30*f;}
  else if(mv==='sidestep'){p.rx=24*s2;p.ry=-14*Math.abs(s1);p.al=-42*s2;p.ar=42*s2;p.ll=26*s2;p.lr=-26*s2;p.tr=8*s2;}
  else if(mv==='jump'||mv==='celebrate'){p.ry=-34*bnc;p.sy=bnc<.16?.88:1.06;p.sx=bnc<.16?1.08:.96;p.tr=-14*bnc;p.al=-76*bnc;p.ar=-58*bnc;p.ll=28*bnc;p.lr=18*bnc;p.hr=-10*bnc;p.tl=28*bnc;}
  else if(mv==='spin'){const u=ph%4;if(u<2){p.sp=u/2*360;p.ry=-14*Math.sin(u/2*Math.PI);}p.al=-62;p.ar=-42;p.tr=-8;}
  else if(mv==='run'||mv==='snowball'||mv==='skate'){p.al=-50*s1;p.ar=46*s1;p.ll=34*s1;p.lr=-30*s1;p.ry=-13*Math.abs(s1);p.tr=6*s2;p.hr=-6*s1;p.tl=24*s1;}
  else if(mv==='wiggle'||mv==='penguin'){p.rx=12*s1;p.tr=12*s1;p.hr=-10*s1;p.al=-24*s1;p.ar=24*s1;p.tl=34*s1;}
  else if(mv==='squat'){if((ph%2)<1){p.ry=20;p.sy=.82;p.sx=1.1;p.tr=8;p.al=18;p.ar=-24;p.ll=-24;p.lr=24;}else{p.ry=-30;p.sy=1.08;p.sx=.94;p.tr=-18;p.al=-92;p.ar=-76;p.ll=24;p.lr=16;}}
  else if(mv==='flamingo'){p.al=-68+6*s2;p.ar=-24;p.lr=24;p.tr=-5;p.hr=4*s2;}
  else if(mv==='swim'||mv==='wave'){p.al=-42+42*s2;p.ar=-42-42*s2;p.ll=22*s1;p.lr=-22*s1;p.tr=8*s2;p.hr=6*s2;}
  else if(mv==='mandarin'){p.rx=12*s2;p.al=-22*s1;p.ar=22*s1;p.ll=20*s1;p.lr=-20*s1;}
  else if(mv==='robot'){const q=Math.floor(ph*2)%4;p.al=[-84,-18,-96,-28][q];p.ar=[-18,-84,-28,-96][q];p.hr=[10,-10,12,-8][q];p.tr=[5,-5,0,0][q];}
  else if(mv==='rocket'){const u=ph%4;if(u<2){p.ry=18;p.sy=.84;p.sx=1.1;p.rx=3*Math.sin(b*5);p.tr=8;}else{p.ry=-38*Math.sin((u-2)/2*Math.PI);p.al=-100;p.ar=-86;p.tr=-18;p.sy=1.08;p.sx=.94;}}
  else if(mv==='stars'||mv==='flap'){p.al=-86+28*s2;p.ar=-58-28*s2;p.ry=-14*bnc;p.tr=-12*bnc;p.hr=-10;}
  else if(mv==='sneak'||mv==='duck'){const d=(s2+1)/2;p.ry=22*d;p.sy=1-.2*d;p.sx=1+.1*d;p.tr=6*d;p.hr=10*d;p.al=-28*s1;p.ar=28*s1;p.ll=18*s1;p.lr=-18*s1;}
  else if(mv==='cooldown'){const w=Math.sin(ph*.4);p.tr=4*w;p.hr=8*w;p.al=-10*w;p.tl=10*w;}
  else if(mv==='intro'){p.al=-68-20*s1;p.ar=-22;p.hr=-6*s2;p.ry=-6*bnc;p.tl=24*s1;}
  return p;
 }
 if(mv==='stretch'){p.al=132+14*s2;p.ar=-132+14*s2;p.tr=8*s2;p.hr=-6*s2;p.sy=1.04;}
 else if(mv==='shoulders'){p.hy=-5*bnc;p.hr=10*s2;p.al=24+28*s1;p.ar=-24+28*s1;p.tr=7*s2;}
 else if(mv==='clap'){const o=(s1+1)/2;p.al=lerp(-40,56,o);p.ar=lerp(40,-56,o);p.ry=-12*bnc;p.tr=4*s2;p.hr=7*s1;}
 else if(mv==='shake'){const f=Math.sin(b*2);p.tr=9*f;p.hr=-10*f;p.al=48+36*f;p.ar=-48+36*f;p.ll=12*s1;p.lr=-12*s1;p.tl=28*f;}
 else if(mv==='sidestep'){p.rx=26*s2;p.ry=-14*Math.abs(s1);p.tr=11*s2;p.al=34+28*s2;p.ar=-34+28*s2;p.ll=18*s2;p.lr=18*s2;}
 else if(mv==='jump'){p.ry=-34*bnc;p.sy=bnc<.16?.88:1.06;p.sx=bnc<.16?1.08:.96;p.al=42+92*bnc;p.ar=-42-92*bnc;p.ll=14*bnc;p.lr=-14*bnc;p.hr=-8*bnc;}
 else if(mv==='celebrate'){p.ry=-30*bnc;p.al=122+24*s1;p.ar=-122+24*s1;p.ll=18*bnc;p.lr=-18*bnc;p.tl=32*s1;p.er=14*s1;}
 else if(mv==='spin'){const u=ph%4;if(u<2){p.sp=u/2*360;p.ry=-14*Math.sin(u/2*Math.PI);}p.al=84;p.ar=-84;}
 else if(mv==='run'){p.ry=-14*Math.abs(Math.sin(b*1.5));p.tr=5*s1;p.al=68*s1;p.ar=68*s1;p.ll=26*s1;p.lr=-26*s1;p.hr=-6*s1;}
 else if(mv==='wiggle'){p.tr=-14*s1;p.rx=14*s1;p.hr=14*s1;p.al=55+22*s1;p.ar=-55+22*s1;p.ll=-8*s1;p.lr=-8*s1;p.tl=34*s1;}
 else if(mv==='squat'){if((ph%2)<1){p.ry=24;p.sy=.78;p.sx=1.15;p.al=-18;p.ar=18;p.ll=28;p.lr=-28;}else{p.ry=-34;p.sy=1.1;p.sx=.94;p.al=138;p.ar=-138;p.ll=12;p.lr=-12;}}
 else if(mv==='flamingo'){p.lr=-56+6*s2;p.al=86+8*s2;p.ar=-86+8*s2;p.tr=-8+4*s2;}
 else if(mv==='swim'){p.al=72+64*s2;p.ar=-72-64*c1;p.tr=12*s2;p.ry=-8*bnc;p.ll=16*s1;p.lr=-16*s1;}
 else if(mv==='wave'){p.al=92+38*s2;p.ar=-92+38*Math.sin(b2+1.2);p.tr=12*Math.sin(b2+.6);p.hr=10*Math.sin(b2+1);p.rx=14*s2;}
 else if(mv==='mandarin'){p.al=88;p.ar=-88;p.rx=12*s2;p.ll=14*s1;p.lr=-14*s1;p.tr=2*s2;}
 else if(mv==='penguin'){p.al=34;p.ar=-34;p.tr=16*s1;p.rx=14*s1;p.hr=10*s1;p.ll=10*s1;p.lr=10*s1;}
 else if(mv==='snowball'){p.al=62+58*s2;p.ar=-62-58*Math.sin(b2+.5);p.tr=16*s2;p.rx=12*s2;p.hr=10*s2;}
 else if(mv==='skate'){p.rx=30*s2;p.tr=16*s2;p.al=75+28*s2;p.ar=-75+28*s2;p.ll=26*Math.max(0,-s2);p.lr=-26*Math.max(0,s2);}
 else if(mv==='robot'){const q=Math.floor(ph*2)%4;p.al=[92,16,120,92][q];p.ar=[-16,-92,-92,-120][q];p.hr=[8,-8,10,-10][q];p.tr=[6,-6,0,0][q];p.ll=[10,-10,0,0][q];}
 else if(mv==='rocket'){const u=ph%4;if(u<2){p.ry=20;p.sy=.82;p.sx=1.12;p.al=-10;p.ar=10;p.rx=3*Math.sin(b*6);}else{p.ry=-40*Math.sin((u-2)/2*Math.PI);p.al=148;p.ar=-148;p.sy=1.1;p.sx=.92;}}
 else if(mv==='stars'){p.al=118+30*s2;p.ar=-118+30*s2;p.ry=-12*bnc;p.tr=10*s2;p.hr=-10;}
 else if(mv==='flap'){p.al=46+66*bnc;p.ar=-46-66*bnc;p.ry=-18*bnc;p.ll=10*bnc;p.lr=-10*bnc;p.hr=-4*bnc;}
 else if(mv==='sneak'){p.ry=16;p.sy=.88;p.rx=18*s2;p.tr=10*s2;p.al=48;p.ar=-48;p.ll=16*s1;p.lr=-16*s1;p.hr=-6*s2;}
 else if(mv==='duck'){const d=(s2+1)/2;p.ry=26*d;p.sy=1-.22*d;p.sx=1+.12*d;p.al=25+45*d;p.ar=-25-45*d;p.hr=10*d;}
 else if(mv==='cooldown'){const w=Math.sin(ph*.4);p.tr=4*w;p.al=18+18*w;p.ar=-18-18*w;p.hr=4*w;}
 else if(mv==='intro'){p.al=120+22*s1;p.ar=-24;p.ry=-6*bnc;p.hr=-6*s2;p.er=10*s1;}
 return p;
}

const rotStr=(px,py,deg)=>'translate('+px+','+py+') rotate('+deg.toFixed(1)+') translate('+(-px)+','+(-py)+')';
function setTr(d,k,el,val){if(el&&d.tr[k]!==val){d.tr[k]=val;el.setAttribute('transform',val);}}
function applyDancersPose(){
 if(!state||!state.dancers)return;
 try{
  const mvId=state.done?'celebrate':state.intro>0?'intro':state.paused?'cooldown':state.curMoveId;
  const showProp=!!(!state.done&&!state.eventActive&&MOVES[state.curMoveId]&&MOVES[state.curMoveId].head);
  const bl=Math.min(1,state.moveBlend/.25);
  state.dancers.forEach((d,i)=>{
   if(!d.rig)return;
   const r=RIG[d.av],isH=d.av==='horse';
   let t=calcPose(mvId,state.dancePhase,isH);
   if(state.eventActive==='freeze'||state.eventActive==='fake'){
    t=Object.assign({},ZERO,FREEZE_POSES[state.eventActive==='fake'?2:((state.freezePoseIdx+i)%7)]);
    if(isH){t.al=-Math.abs(t.al)*.72;t.ar=-Math.abs(t.ar)*.58;t.lr=t.lr?24:0;t.ll=t.ll?12:0;t.tr=t.ry>15?6:-10;}
   }else if(state.eventActive==='melt'){
    const mt=Math.min(1,Math.max(0,1-state.eventLeft/4));
    t=Object.assign({},ZERO,{ry:32*mt,sy:1-.44*mt,sx:1+.28*mt,al:(isH?-45:92)*mt,ar:(isH?-20:-92)*mt,hr:24*mt});
   }
   const cur=d.pose,k=state.eventActive==='freeze'||state.eventActive==='fake'?1:(state.eventActive==='melt'?.32:(bl<1?.35:.72));
   PKEYS.forEach(key=>{if(key==='sp')cur.sp=t.sp;else cur[key]=lerp(cur[key],t[key],k);});
   let spC=Math.cos(cur.sp*Math.PI/180);if(Math.abs(spC)<.1)spC=spC<0?-.1:.1;
   setTr(d,'rg',d.rig,'translate('+(r.cx+cur.rx).toFixed(1)+','+(172+cur.ry).toFixed(1)+') scale('+(spC*cur.sx).toFixed(3)+','+cur.sy.toFixed(3)+') translate('+(-r.cx)+',-172)');
   const shS=Math.max(.55,Math.min(1.2,1+cur.ry*.01));
   setTr(d,'sh',d.shadow,'translate('+(r.cx+cur.rx*.85).toFixed(1)+',175) scale('+(shS*Math.max(.6,cur.sx*.95)).toFixed(2)+','+shS.toFixed(2)+') translate('+(-r.cx)+',-175)');
   setTr(d,'to',d.torso,rotStr(r.tx,r.ty,cur.tr));
   setTr(d,'hd',d.head,'translate('+r.nx+','+(r.ny+cur.hy).toFixed(1)+') rotate('+cur.hr.toFixed(1)+') translate('+(-r.nx)+','+(-r.ny)+')');
   setTr(d,'al',d.al,rotStr(r.alx,r.aly,cur.al));setTr(d,'ar',d.ar,rotStr(r.arx,r.ary,cur.ar));
   setTr(d,'ll',d.ll,rotStr(r.llx,r.lly,cur.ll));setTr(d,'lr',d.lr,rotStr(r.lrx,r.lry,cur.lr));
   setTr(d,'el',d.el,rotStr(r.elx,r.ely,cur.er));setTr(d,'er',d.er,rotStr(r.erx,r.ery,-cur.er));
   setTr(d,'tl',d.tl,rotStr(r.tlx,r.tly,cur.tl));
   if(d.prop&&d.tr.pr!==showProp){d.tr.pr=showProp;d.prop.setAttribute('visibility',showProp?'visible':'hidden');}
  });
 }catch(e){showErr(e);}
}

let audioCtx=null,musicGain=null,sfxGain=null,noiseBuf=null,schedTimer=null,nextNoteTime=0,stepIdx=0;
const disc=(src,...xs)=>{src.onended=()=>{try{src.disconnect();xs.forEach(x=>x&&x.disconnect());}catch(e){}};};
function ensureAudio(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  if(!audioCtx){
   audioCtx=new AC();musicGain=audioCtx.createGain();sfxGain=audioCtx.createGain();
   musicGain.gain.value=.92;sfxGain.gain.value=.9;
   if(audioCtx.createDynamicsCompressor){
    const cp=audioCtx.createDynamicsCompressor();
    cp.threshold.value=-16;cp.knee.value=18;cp.ratio.value=6;cp.attack.value=.005;cp.release.value=.12;
    musicGain.connect(cp);cp.connect(audioCtx.destination);
   }else musicGain.connect(audioCtx.destination);
   sfxGain.connect(audioCtx.destination);
   const len=Math.floor(audioCtx.sampleRate*.28);noiseBuf=audioCtx.createBuffer(1,len,audioCtx.sampleRate);
   const ch=noiseBuf.getChannelData(0);for(let i=0;i<len;i++)ch[i]=Math.random()*2-1;
  }
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
  return audioCtx;
 }catch(e){return null;}
}
function kick(t,vol=.48){
 const o=audioCtx.createOscillator(),g=audioCtx.createGain();
 o.type='sine';o.frequency.setValueAtTime(155,t);o.frequency.exponentialRampToValueAtTime(44,t+.11);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);
 o.connect(g);g.connect(musicGain);disc(o,g);o.start(t);o.stop(t+.16);
}
function noiseHit(t,ft,freq,q,dur,vol,dest){
 const s=audioCtx.createBufferSource();s.buffer=noiseBuf;
 const f=audioCtx.createBiquadFilter();f.type=ft;f.frequency.setValueAtTime(freq,t);if(q)f.Q.value=q;
 const g=audioCtx.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 s.connect(f);f.connect(g);g.connect(dest||musicGain);disc(s,f,g);s.start(t);s.stop(t+dur+.02);
}
function clap(t,vol=.19){noiseHit(t,'bandpass',1650,1.3,.05,vol*.72);noiseHit(t+.012,'bandpass',1900,1.2,.095,vol);}
function sleigh(t,vol=.068){noiseHit(t,'highpass',6500,.7,.075,vol);}
function tone(t,freq,dur,vol,type,cut,harm,dest){
 const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(freq,t);
 let f=null;if(cut&&type==='sawtooth'){f=audioCtx.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(cut,t);o.connect(f);f.connect(g);}else o.connect(g);
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 g.connect(dest||musicGain);disc(o,f,g);o.start(t);o.stop(t+dur+.02);
 if(harm){
  const o2=audioCtx.createOscillator(),g2=audioCtx.createGain();o2.type='sine';o2.frequency.setValueAtTime(freq*harm,t);
  g2.gain.setValueAtTime(.001,t);g2.gain.linearRampToValueAtTime(vol*.32,t+.008);g2.gain.exponentialRampToValueAtTime(.001,t+dur*.68);
  o2.connect(g2);g2.connect(dest||musicGain);disc(o2,g2);o2.start(t);o2.stop(t+dur+.02);
 }
}
function scheduleSongStep(t,step){
 if(!state||!state.theme||!audioCtx)return;
 const th=state.theme,sg=th.song,bar=Math.floor(step/16)%4,s=step%16,spb=60/state.bpm,sec=state.section;
 if(sec==='cooldown'){
  if(s===0)sg.chords[bar].forEach(m=>tone(t,midi(m),spb*3.6,.065,'sine',0,0));
  if(s===0||s===8)tone(t,midi(sg.chords[bar][s===0?2:0]+12),spb*1.6,.06,'sine',0,2);
  return;
 }
 const warm=sec==='warmup',high=sec==='freeze';
 if(s%4===0||(high&&s===14))kick(t,warm?.32:(high?.54:.46));
 if(!warm&&(s===4||s===12))clap(t,high?.22:.16);
 if(th.id==='winter'){
  if(s%2===0)sleigh(t,warm?.035:(high?.085:.06));
  if(!warm&&s%4===2)noiseHit(t,'highpass',7200,.7,.09,.06);
 }else if(th.id==='meadow'){
  if(!warm&&s%2===1)noiseHit(t,'bandpass',4600,1.2,.04,high?.07:.05);
  if(s%4===2)noiseHit(t,'highpass',6200,.8,.075,warm?.03:.055);
 }else if(th.id==='beach'){
  if(!warm&&(s===3||s===6||s===11||s===14))noiseHit(t,'bandpass',2200,2,.065,.11);
  if(s%4===2)noiseHit(t,'highpass',6000,.8,.07,warm?.028:.06);
 }else{
  if(!warm&&s%4===2)noiseHit(t,'highpass',6600,.6,.11,high?.095:.075);
  if(warm&&s%4===2)noiseHit(t,'highpass',6200,.6,.07,.035);
 }
 if(s===0)sg.chords[bar].forEach(m=>tone(t,midi(m),spb*3.2,warm?.055:.045,'triangle',0,0));
 else if(!warm&&(th.id==='beach'?(s===2||s===6||s===10||s===14):(s===6||s===14)))sg.chords[bar].forEach(m=>tone(t,midi(m),spb*.28,.048,'triangle',0,0));
 const bM=sg.bass[bar];
 if(th.id==='space'&&!warm){if(s%2===0)tone(t,midi(s%4===2?bM+12:bM),spb*.38,.18,'sawtooth',760,0);}
 else if(th.id==='beach'&&!warm){if(s===0||s===3||s===6||s===8||s===11||s===14)tone(t,midi(bM+(s===6||s===14?12:0)),spb*.4,.2,'triangle',0,0);}
 else if(warm?(s===0||s===8):(s%2===0))tone(t,midi(s%4===2?bM+12:bM),spb*(warm?.85:.36),warm?.16:.2,'triangle',0,0);
 if(th.id==='space'&&!warm&&s%2===0){const ch=sg.chords[bar];tone(t,midi(ch[(s/2)%ch.length]+12),spb*.3,.055,'triangle',0,0);}
 const mn=sg.mel[bar][s];
 if(mn&&(!warm||s%4===0)){
  const f=midi(mn),d=spb*(warm?.7:.46),v=warm?.09:(high?.13:.11);
  if(sg.lead==='bell')tone(t,f,d*1.3,v,'sine',0,2);
  else if(sg.lead==='marimba')tone(t,f,d*.8,v*1.15,'triangle',0,3);
  else if(sg.lead==='steel')tone(t,f,d*1.05,v,'sine',0,2);
  else tone(t,f,d*.9,v*.72,'sawtooth',1900,0);
 }
}
function playSfx(k){
 if(!state||state.mode!=='beat'||state.muted||!audioCtx)return;
 try{
  const t=audioCtx.currentTime+.01;
  if(k==='tick')tone(t,midi(76),.1,.18,'triangle',0,0,sfxGain);
  else if(k==='go')[72,76,79,84].forEach((m,i)=>tone(t+i*.05,midi(m),.22,.16,'triangle',0,2,sfxGain));
  else if(k==='cue')tone(t,midi(88),.08,.12,'sine',0,0,sfxGain);
  else if(k==='freeze')((state.theme&&state.theme.song.freezeChord)||[79,83,86,91]).forEach((m,i)=>tone(t+i*.02,midi(m),.6,.13,'sine',0,2,sfxGain));
  else if(k==='melt'){const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.setValueAtTime(720,t);o.frequency.exponentialRampToValueAtTime(160,t+.85);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);g.connect(sfxGain);disc(o,g);o.start(t);o.stop(t+.95);}
  else if(k==='fake')[64,71,76].forEach((m,i)=>tone(t+i*.05,midi(m),.15,.16,'triangle',0,0,sfxGain));
  else if(k==='resume')[72,79].forEach((m,i)=>tone(t+i*.055,midi(m),.18,.14,'triangle',0,0,sfxGain));
  else if(k==='done')[60,64,67,72,76,79,84].forEach((m,i)=>tone(t+i*.07,midi(m),.45,.15,'triangle',0,2,sfxGain));
 }catch(e){}
}
function setMusicActive(on){
 if(!audioCtx||!musicGain)return;const t=audioCtx.currentTime;
 musicGain.gain.cancelScheduledValues(t);
 musicGain.gain.setTargetAtTime((on&&state&&!state.muted)?.92:.0001,t,on?.03:.015);
 if(on)nextNoteTime=Math.max(nextNoteTime,t+.04);
}
function stopScheduler(){if(schedTimer){clearInterval(schedTimer);schedTimer=null;}}
function startScheduler(){
 stopScheduler();if(!audioCtx||!state||state.mode!=='beat')return;
 nextNoteTime=audioCtx.currentTime+.06;
 schedTimer=setInterval(()=>{
  if(!state||!state.running||state.paused||state.mode!=='beat')return;
  if(state.eventActive){nextNoteTime=audioCtx.currentTime+.08;return;}
  const now=audioCtx.currentTime;
  if(nextNoteTime<now-.08)nextNoteTime=now+.02;
  const stepDur=(60/state.bpm)/4;let guard=0;
  while(nextNoteTime<now+.16&&guard++<4){
   try{
    if(stepIdx%4===0&&nextNoteTime>=now-.05)state.beatPulseAt=performance.now();
    scheduleSongStep(nextNoteTime,stepIdx);
   }catch(e){showErr(e);}
   nextNoteTime+=stepDur;stepIdx++;
  }
 },40);
}

let localAudioEl=null,localFileUrl='',localFileName='',wakeLock=null,tapTimes=[],tapDotTimer=null,pulseTimer=null;
function clearLocalFile(){if(localAudioEl){try{localAudioEl.pause();}catch(e){}localAudioEl=null;}if(localFileUrl){try{URL.revokeObjectURL(localFileUrl);}catch(e){}localFileUrl='';}localFileName='';}
async function reqWakeLock(){try{if('wakeLock' in navigator&&navigator.wakeLock&&navigator.wakeLock.request)wakeLock=await navigator.wakeLock.request('screen');}catch(e){}}
function relWakeLock(){try{if(wakeLock){wakeLock.release();wakeLock=null;}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state&&state.running&&!state.done)reqWakeLock();});
function registerTap(){
 const now=performance.now();if(tapTimes.length&&now-tapTimes[tapTimes.length-1]>2000)tapTimes=[];
 tapTimes.push(now);if(tapTimes.length>6)tapTimes.shift();
 if(tapTimes.length>=2){
  let sum=0;for(let i=1;i<tapTimes.length;i++)sum+=tapTimes[i]-tapTimes[i-1];
  const bpm=Math.max(75,Math.min(170,Math.round(60000/(sum/(tapTimes.length-1)))));
  prefs.ownBpm=bpm;savePrefs();
  if(state&&state.mode==='own'){
   state.bpm=bpm;state.beatPhase=0;state.dancePhase=Math.round(state.dancePhase);
   const ov=document.getElementById('dance-overlay');if(ov)ov.style.setProperty('--beat-s',(60/bpm).toFixed(3)+'s');
   const btn=document.getElementById('dn-hud-tap');if(btn)btn.textContent='🎵 Takt: '+bpm;
  }
 }
 const lbl=document.getElementById('dn-bpm-lbl');if(lbl)lbl.textContent=prefs.ownBpm+' BPM';
 const dot=document.getElementById('dn-tap-dot');if(dot){dot.classList.add('lit');clearTimeout(tapDotTimer);tapDotTimer=setTimeout(()=>dot.classList.remove('lit'),140);}
}

const SEC_LBL={warmup:'🔥 Uppvärmning',dance:'💃 Dansparty',freeze:'🧊 Frysdans',cooldown:'🌙 Nedvarvning'};
const sectionAt=(el,dur)=>{const p=dur===120?{w:18,d:68,f:102}:{w:45,d:165,f:255};return el<p.w?'warmup':el<p.d?'dance':el<p.f?'freeze':'cooldown';};
const buildPool=list=>{const out=[];shuf(list).forEach(k=>{if(k==='spin'&&out[out.length-1]==='spin')return;out.push(k);});return out;};
let state=null,rafId=0,lastFrame=0,hudTimer=null,cfTimer=null;

function pickNextMove(sec,prev){
 if(sec==='cooldown')return 'cooldown';
 if(!state.pools[sec]||!state.pools[sec].length)state.pools[sec]=buildPool(sec==='warmup'?state.theme.warmup:state.theme.main);
 let id=state.pools[sec].shift();
 if(id===prev&&state.pools[sec].length){state.pools[sec].push(id);id=state.pools[sec].shift();}
 return (id==='spin'&&prev==='spin')?'sidestep':(id||'sidestep');
}
function triggerEvent(kind,durSec){
 if(!state||state.eventActive||state.section==='cooldown')return;
 state.eventActive=kind;state.eventLeft=durSec;
 if(kind==='freeze'){
  let p=pick(state.theme.poses);if(p===state.lastPose)p=pick(state.theme.poses);
  state.lastPose=p;state.freezePose=p;state.freezePoseIdx=rnd(7);
  if(state.mode==='beat'){setMusicActive(false);playSfx('freeze');}
 }else if(kind==='melt'){if(state.mode==='beat'){setMusicActive(false);playSfx('melt');}}
 else if(kind==='fake'&&state.mode==='beat')setMusicActive(false);
 if(state.mode==='own'&&localAudioEl)try{localAudioEl.pause();}catch(e){}
 updateOverlayDom();applyDancersPose();
}
function endEvent(){
 if(!state||!state.eventActive)return;const was=state.eventActive;state.eventActive=null;state.eventLeft=0;
 state.flashBanner=was==='fake'?{big:'😜 LURAD!',sub:'Kör vidare!',left:1.3}:{big:'🎶 KÖR!',sub:'Bra fryst!',left:.85};
 if(state.mode==='beat'){setMusicActive(true);playSfx(was==='fake'?'fake':'resume');}
 if(state.mode==='own'&&localAudioEl&&!state.paused)localAudioEl.play().catch(()=>{});
 state.nextAutoEvent=9+rnd(7);updateOverlayDom();
}
function advanceMove(){
 state.curMoveId=state.nextMoveId;state.nextMoveId=pickNextMove(state.section,state.curMoveId);
 state.moveBeatIdx=0;state.moveBlend=0;state.curMoveTotalBeats=(MOVES[state.curMoveId]||MOVES.sidestep).beats;updateOverlayDom();
}
function spawnConfetti(){
 const ov=document.getElementById('dance-overlay');if(!ov)return;const ic=['🎉','⭐','✨','💖','🌟','🎈','🎊'];
 for(let i=0;i<22;i++){
  const el=document.createElement('div');el.className='dn-cf';el.textContent=pick(ic);
  el.style.left=(2+rnd(96))+'%';el.style.animationDelay=(rnd(45)*15)+'ms';el.style.animationDuration=(1.7+rnd(8)*.15)+'s';
  ov.appendChild(el);setTimeout(()=>el.remove(),3200);
 }
}
function finishDance(){
 state.done=true;state.running=false;state.eventActive=null;stopScheduler();
 if(state.mode==='beat'){setMusicActive(false);playSfx('done');}
 if(localAudioEl)try{localAudioEl.pause();}catch(e){}
 if(typeof burst==='function')burst();spawnConfetti();cfTimer=setInterval(spawnConfetti,2400);updateOverlayDom();applyDancersPose();
}
function updateOverlayDom(){
 const ov=document.getElementById('dance-overlay');if(!ov||!state)return;
 ov.classList.toggle('dn-freeze-frame',state.eventActive==='freeze');
 ov.classList.toggle('dn-melt-frame',state.eventActive==='melt');
 ov.classList.toggle('dn-cooldown',state.section==='cooldown'&&!state.done);
 const fill=document.getElementById('dn-energy-fill');if(fill)fill.style.width=Math.min(100,state.elapsed/state.dur*100).toFixed(1)+'%';
 const pill=document.getElementById('dn-sec-pill');if(pill)pill.textContent=state.done?'🎉 Klar!':(SEC_LBL[state.section]||'');
 const mk=state.done?'done':state.section;
 ['warmup','dance','freeze','cooldown','done'].forEach(k=>{const el=document.getElementById('dn-mk-'+k);if(el)el.classList.toggle('on',k===mk);});
 const mv=MOVES[state.curMoveId]||MOVES.sidestep,nx=MOVES[state.nextMoveId]||MOVES.clap;
 const ti=document.getElementById('dn-mv-title'),hi=document.getElementById('dn-mv-hint');
 if(ti&&hi){
  if(state.section==='cooldown'&&!state.done){const inh=(state.elapsed%8)<4;ti.textContent=inh?'🫧 ANDAS IN…':'💨 BLÅS UT…';hi.textContent=inh?'Stort som en ballong!':'Långsamt och mjukt';}
  else if(state.done){ti.textContent='🎉 GRYMT DANSAT!';hi.textContent='Alla klarade hela lektionen tillsammans!';}
  else{ti.textContent=mv.ico+' '+mv.lbl;hi.textContent=mv.hint;}
 }
 const cL=document.getElementById('dn-cue-l'),cR=document.getElementById('dn-cue-r');
 if(cL&&cR){cL.textContent=state.eventActive?'🧊':mv.cue[0];cR.textContent=state.eventActive?'🧊':mv.cue[1];}
 const br=document.getElementById('dn-breath-ring');if(br)br.style.display=(state.section==='cooldown'&&!state.done)?'block':'none';
 const cI=document.getElementById('dn-cur-ico'),cl=document.getElementById('dn-cur-lbl'),nI=document.getElementById('dn-nxt-ico'),nl=document.getElementById('dn-nxt-lbl');
 if(cI&&cl){cI.textContent=mv.ico;cl.textContent=mv.lbl;}
 if(nI&&nl){const sn=state.section!=='cooldown'&&!state.done;nI.textContent=sn?nx.ico:'🎉';nl.textContent=sn?nx.lbl:'Snart mål!';}
 const ban=document.getElementById('dn-banner');
 if(ban){
  let html='';
  if(state.intro>0){const n=Math.ceil(state.intro);html='<div class="dn-banner-box"><div class="dn-banner-big">'+(n>0?n:'KÖR!')+'</div><div class="dn-banner-sub">Sträck ut armarna – hitta din egen plats!</div></div>';}
  else if(state.eventActive==='freeze')html='<div class="dn-banner-box" style="border-color:#7dd3fc"><div class="dn-banner-big">🧊 FRYS!</div><div class="dn-banner-sub">'+esc(state.freezePose)+'</div></div>';
  else if(state.eventActive==='melt')html='<div class="dn-banner-box" style="border-color:#f0abfc"><div class="dn-banner-big">🫠 SMÄLT!</div><div class="dn-banner-sub">Sakta ner mot golvet…</div></div>';
  else if(state.eventActive==='fake')html='<div class="dn-banner-box" style="border-color:#7dd3fc"><div class="dn-banner-big">🧊 FRYS!</div></div>';
  else if(state.flashBanner)html='<div class="dn-banner-box" style="border-color:#ffd166"><div class="dn-banner-big">'+esc(state.flashBanner.big)+'</div><div class="dn-banner-sub">'+esc(state.flashBanner.sub)+'</div></div>';
  else if(state.paused)html='<div class="dn-banner-box"><div class="dn-banner-big">⏸ PAUS</div><div class="dn-banner-sub">Ta lite vatten – fortsätt när ni är redo!</div></div>';
  ban.innerHTML=html;
 }
 const db=document.getElementById('dn-done-wrap');if(db)db.style.display=state.done?'flex':'none';
 const pb=document.getElementById('dn-hud-pause');if(pb)pb.textContent=state.paused?'▶ Fortsätt':'⏸ Pausa';
 const mb=document.getElementById('dn-hud-mute');if(mb)mb.textContent=state.muted?'🔇 Ljud av':'🔊 Ljud på';
}
function updateBeatDots(){
 if(!state)return;const ab=state.beatIdx%4,rem=state.curMoveTotalBeats-state.moveBeatIdx,al=!state.eventActive&&state.section!=='cooldown'&&!state.done&&rem<=4&&rem>0;
 for(let i=0;i<4;i++){const d=document.getElementById('dn-dot-'+i);if(d)d.className='dn-dot'+(i===ab?(al?' alert':' lit'):'');}
 const cd=document.getElementById('dn-cd-mini');if(cd)cd.textContent=al?(rem===1?'BYT!':String(rem-1)):(state.eventActive?'FRYS!':'');
}
function onBeatTick(){
 if(!state||state.paused||state.done)return;
 const ov=document.getElementById('dance-overlay');
 if(ov){ov.classList.add('dn-beat-pulse');clearTimeout(pulseTimer);pulseTimer=setTimeout(()=>{const cur=document.getElementById('dance-overlay');if(cur)cur.classList.remove('dn-beat-pulse');},105);}
 state.beatIdx++;
 if(!state.eventActive&&state.intro<=0&&state.section!=='cooldown'){
  state.moveBeatIdx++;const rem=state.curMoveTotalBeats-state.moveBeatIdx;
  if(state.mode==='beat'&&rem<=3&&rem>0)playSfx('cue');
  if(state.moveBeatIdx>=state.curMoveTotalBeats)advanceMove();
 }
 updateBeatDots();
}
function loop(ts){
 if(!state||(!state.running&&!state.done))return;
 try{
  const dt=Math.min(.1,Math.max(0,(ts-lastFrame)/1000));lastFrame=ts;
  if(!state.paused&&!state.done){
   if(!state.eventActive){state.dancePhase+=dt*(state.bpm/60);state.moveBlend+=dt;}
   if(state.intro>0){
    const pn=Math.ceil(state.intro);state.intro-=dt;const cn=Math.ceil(state.intro);
    if(state.intro<=0){
     state.intro=0;state.dancePhase=0;state.moveBlend=0;
     if(state.mode==='beat'){playSfx('go');setMusicActive(true);startScheduler();}
     if(state.mode==='own'&&localAudioEl){localAudioEl.muted=false;localAudioEl.currentTime=0;localAudioEl.volume=1;localAudioEl.play().catch(()=>{});}
     updateOverlayDom();
    }else if(cn!==pn&&cn>=1){if(state.mode==='beat')playSfx('tick');updateOverlayDom();}
   }else{
    state.elapsed+=dt;if(state.elapsed>=state.dur){state.elapsed=state.dur;finishDance();rafId=requestAnimationFrame(loop);return;}
    const ns=sectionAt(state.elapsed,state.dur);
    if(ns!==state.section){
     const ps=state.section;state.section=ns;state.lastInhale=null;
     if(ns==='freeze'){state.nextAutoEvent=6+rnd(4);state.usedMelt=false;state.usedFake=false;}
     else if(ns==='cooldown'){
      state.eventActive=null;if(ps!=='cooldown')advanceMove();
      if(state.mode==='beat')setMusicActive(true);
      if(state.mode==='own'&&localAudioEl)try{localAudioEl.volume=.35;localAudioEl.play().catch(()=>{});}catch(e){}
     }
     updateOverlayDom();
    }
    if(ts-state.lastBarAt>240){
     state.lastBarAt=ts;
     const f=document.getElementById('dn-energy-fill');if(f)f.style.width=Math.min(100,state.elapsed/state.dur*100).toFixed(1)+'%';
    }
    if(state.section==='cooldown'){
     const inh=(state.elapsed%8)<4;
     if(inh!==state.lastInhale){state.lastInhale=inh;updateOverlayDom();}
    }
    if(state.flashBanner){state.flashBanner.left-=dt;if(state.flashBanner.left<=0){state.flashBanner=null;updateOverlayDom();}}
    if(state.eventActive){state.eventLeft-=dt;if(state.eventLeft<=0)endEvent();}
    else if(state.section==='freeze'){
     const pLeft=(state.dur===120?102:255)-state.elapsed;
     if(pLeft>6){
      state.nextAutoEvent-=dt;
      if(state.nextAutoEvent<=0){
       if(!state.usedFake&&state.freezeCount>=1){state.usedFake=true;triggerEvent('fake',.72);}
       else if(!state.usedMelt&&state.freezeCount>=2){state.usedMelt=true;triggerEvent('melt',4);}
       else{state.freezeCount++;triggerEvent('freeze',2.6+rnd(24)/10);}
      }
     }
    }
    if(!state.eventActive){
     if(state.mode==='beat'){if(state.beatPulseAt>state.lastVisualPulse){state.lastVisualPulse=state.beatPulseAt;onBeatTick();}}
     else{state.beatPhase+=dt*(state.bpm/60);if(state.beatPhase>=1){state.beatPhase-=1;onBeatTick();}}
    }
   }
  }else if(state.done){state.dancePhase+=dt*2.2;}
  if(ts-state.lastPoseAt>=32){state.lastPoseAt=ts;applyDancersPose();}
 }catch(e){showErr(e);}
 rafId=requestAnimationFrame(loop);
}
function showHud(){
 const ov=document.getElementById('dance-overlay');if(!ov)return;ov.classList.add('dn-hud-open');clearTimeout(hudTimer);
 if(state&&!state.paused&&!state.done)hudTimer=setTimeout(()=>{const cur=document.getElementById('dance-overlay');if(cur&&state&&!state.paused)cur.classList.remove('dn-hud-open');},5000);
}
function buildOverlay(){
 const old=document.getElementById('dance-overlay');if(old)old.remove();
 const th=state.theme;
 const decos=th.decos.map((ic,i)=>'<div class="dn-deco" style="left:'+[4,18,36,62,82,92][i%6]+'%;top:'+[14,28,12,18,32,14][i%6]+'%;animation-delay:'+(i*.7)+'s">'+ic+'</div>').join('');
 const trio=CAST.map((av,i)=>'<div class="dn-char" data-idx="'+i+'">'+buildDancerSvg(av,i)+'<div class="dn-floor-ring"></div></div>').join('');
 const extraBtn=state.mode==='own'?'<button id="dn-hud-tap" type="button" onclick="dnTapBpm()">🎵 Takt: '+state.bpm+'</button>':'<button id="dn-hud-mute" type="button" onclick="dnToggleMute()">🔊 Ljud på</button>';
 const ov=document.createElement('div');ov.id='dance-overlay';ov.style.background=th.bg;ov.style.setProperty('--beat-s',(60/state.bpm).toFixed(3)+'s');
 ov.onclick=()=>{if(state&&state.done)return;if(ov.classList.contains('dn-hud-open')&&state&&!state.paused)ov.classList.remove('dn-hud-open');else showHud();};
 ov.innerHTML='<div class="dn-spot dn-spot-l"></div><div class="dn-spot dn-spot-r"></div>'+decos
  +'<div id="dn-err" style="display:none;position:relative;z-index:20;background:#dc2626;color:#fff;font-size:13px;padding:6px 10px;border-radius:10px;margin-bottom:4px"></div>'
  +'<div class="dn-top"><div class="dn-energy-wrap"><div class="dn-energy-track"><div id="dn-energy-fill" class="dn-energy-fill"></div></div>'
  +'<div class="dn-marks"><span id="dn-mk-warmup">🔥</span><span id="dn-mk-dance">💃</span><span id="dn-mk-freeze">🧊</span><span id="dn-mk-cooldown">🌙</span><span id="dn-mk-done">🎉</span></div></div>'
  +'<div id="dn-sec-pill" class="dn-pill">🔥 Uppvärmning</div><button type="button" class="dn-min-pause" aria-label="Meny & paus" onclick="event.stopPropagation();dnTogglePause()">⏸</button></div>'
  +'<div class="dn-center"><div class="dn-move-head"><div id="dn-mv-title" class="dn-move-title">🙌 GÖR ER REDO!</div><div id="dn-mv-hint" class="dn-move-hint">'+esc(th.ico+' '+th.name+' – '+th.sub)+'</div></div>'
  +'<div class="dn-stage-row"><div id="dn-cue-l" class="dn-cue">✨</div><div class="dn-trio"><div id="dn-breath-ring" class="dn-breath" style="display:none"></div>'+trio+'</div><div id="dn-cue-r" class="dn-cue">✨</div></div></div>'
  +'<div class="dn-bottom"><div class="dn-slot dn-slot-cur"><div id="dn-cur-ico" class="dn-slot-ico">🙌</div><div class="dn-slot-txt"><div class="dn-slot-kicker">Nu</div><div id="dn-cur-lbl" class="dn-slot-lbl">STRÄCK UPP!</div></div></div>'
  +'<div class="dn-beat-center"><div class="dn-dots"><div id="dn-dot-0" class="dn-dot"></div><div id="dn-dot-1" class="dn-dot"></div><div id="dn-dot-2" class="dn-dot"></div><div id="dn-dot-3" class="dn-dot"></div></div><div id="dn-cd-mini" class="dn-cd-mini"></div></div>'
  +'<div class="dn-slot dn-slot-next"><div class="dn-slot-txt"><div class="dn-slot-kicker">Snart</div><div id="dn-nxt-lbl" class="dn-slot-lbl">AXELRULL!</div></div><div id="dn-nxt-ico" class="dn-slot-ico">🤷</div></div></div>'
  +'<div id="dn-banner" class="dn-banner"></div>'
  +'<div class="dn-hud" onclick="event.stopPropagation()"><button id="dn-hud-pause" type="button" onclick="dnTogglePause()">⏸ Pausa</button><button type="button" class="dn-ice" onclick="dnManualFreeze()">🧊 Frys nu!</button><button type="button" onclick="dnSkipMove()">⏭ Byt steg</button>'+extraBtn+'<button type="button" class="dn-quit" onclick="dnExit()">✕ Avsluta</button></div>'
  +'<div id="dn-done-wrap" class="dn-done-wrap" style="display:none" onclick="event.stopPropagation()"><div class="dn-done-card"><div style="font-size:48px;line-height:1.1">🎉🦫🐶🐴</div><h2 style="margin:6px 0">Grymt dansat gänget!</h2><p class="small" style="margin:4px 0 14px"><b>Capy, Paquito, Blomman &amp; Tufs</b> klarade hela <b>'+esc(th.ico+' '+th.name)+'</b> tillsammans!</p><div class="row"><button type="button" class="big" onclick="dnStart()">🔄 Kör igen!</button><button type="button" style="background:var(--soft);font-weight:600" onclick="dnExit()">← Tillbaka</button></div></div></div>';
 document.body.appendChild(ov);
 state.dancers=CAST.map((av,i)=>{
  const c=ov.querySelector('.dn-char[data-idx="'+i+'"]');
  return {av,pose:Object.assign({},ZERO),tr:{},shadow:c.querySelector('.dp-shadow'),rig:c.querySelector('.dp-rig'),torso:c.querySelector('.dp-torso'),head:c.querySelector('.dp-head'),al:c.querySelector('.dp-arm-l'),ar:c.querySelector('.dp-arm-r'),ll:c.querySelector('.dp-leg-l'),lr:c.querySelector('.dp-leg-r'),el:c.querySelector('.dp-ear-l'),er:c.querySelector('.dp-ear-r'),tl:c.querySelector('.dp-tail'),prop:c.querySelector('.dp-prop')};
 });
 updateOverlayDom();applyDancersPose();
}
function stopDance(removeOv=true){
 if(rafId){cancelAnimationFrame(rafId);rafId=0;}stopScheduler();clearTimeout(hudTimer);clearTimeout(pulseTimer);clearInterval(cfTimer);
 if(audioCtx&&musicGain)try{musicGain.gain.cancelScheduledValues(audioCtx.currentTime);musicGain.gain.setTargetAtTime(.0001,audioCtx.currentTime,.015);}catch(e){}
 if(localAudioEl)try{localAudioEl.pause();}catch(e){}
 relWakeLock();state=null;if(removeOv){const ov=document.getElementById('dance-overlay');if(ov)ov.remove();}
}

window.dnSetTheme=t=>{prefs.theme=t;savePrefs();if(typeof render==='function')render();};
window.dnSetDur=d=>{prefs.dur=d;savePrefs();if(typeof render==='function')render();};
window.dnSetMode=m=>{prefs.mode=m;savePrefs();if(typeof render==='function')render();};
window.dnSetTurbo=v=>{prefs.turbo=v?1:0;savePrefs();if(typeof render==='function')render();};
window.dnSetBpm=b=>{prefs.ownBpm=b;tapTimes=[];savePrefs();if(typeof render==='function')render();};
window.dnTapBpm=()=>{registerTap();showHud();};
window.dnPickFile=inp=>{const f=inp&&inp.files&&inp.files[0];if(!f)return;clearLocalFile();localFileUrl=URL.createObjectURL(f);localFileName=f.name||'Vald låt';localAudioEl=new Audio(localFileUrl);localAudioEl.loop=true;localAudioEl.preload='auto';if(typeof render==='function')render();};
window.dnClearFile=()=>{clearLocalFile();if(typeof render==='function')render();};
window.dnStart=()=>{
 try{
  stopDance(true);if(prefs.mode==='beat')ensureAudio();
  const tk=prefs.theme==='random'?pick(['winter','meadow','beach','space']):prefs.theme,th=THEMES[tk]||THEMES.meadow;
  const bpm=prefs.mode==='beat'?(th.bpm+(prefs.turbo?10:0)):prefs.ownBpm;stepIdx=0;
  state={theme:th,dur:prefs.dur,mode:prefs.mode,bpm,running:true,paused:false,done:false,muted:false,intro:3,elapsed:0,section:'warmup',pools:{},curMoveId:'stretch',nextMoveId:'clap',curMoveTotalBeats:16,moveBeatIdx:0,moveBlend:0,dancePhase:0,beatIdx:0,beatPhase:0,beatPulseAt:0,lastVisualPulse:0,lastPoseAt:0,lastBarAt:0,lastInhale:null,eventActive:null,eventLeft:0,freezePose:'',freezePoseIdx:0,lastPose:'',freezeCount:0,usedMelt:false,usedFake:false,nextAutoEvent:8,flashBanner:null,dancers:[]};
  state.curMoveId=pickNextMove('warmup','');state.nextMoveId=pickNextMove('warmup',state.curMoveId);state.curMoveTotalBeats=(MOVES[state.curMoveId]||MOVES.stretch).beats;
  buildOverlay();
  if(state.mode==='beat'){setMusicActive(false);playSfx('tick');}
  else if(localAudioEl){const el=localAudioEl;try{el.muted=true;el.play().then(()=>{el.pause();el.currentTime=0;el.muted=false;}).catch(()=>{el.muted=false;});}catch(e){}}
  reqWakeLock();lastFrame=performance.now();rafId=requestAnimationFrame(loop);
 }catch(e){showErr(e);}
};
window.dnTogglePause=()=>{
 if(!state||state.done)return;state.paused=!state.paused;
 if(state.paused){if(state.mode==='beat')setMusicActive(false);if(state.mode==='own'&&localAudioEl)try{localAudioEl.pause();}catch(e){}}
 else{lastFrame=performance.now();if(state.mode==='beat'&&!state.eventActive&&state.intro<=0)setMusicActive(true);if(state.mode==='own'&&localAudioEl&&!state.eventActive&&state.intro<=0)localAudioEl.play().catch(()=>{});}
 showHud();updateOverlayDom();
};
window.dnManualFreeze=()=>{if(!state||state.done||state.paused||state.intro>0)return;if(state.eventActive)endEvent();else triggerEvent('freeze',3.5);showHud();};
window.dnSkipMove=()=>{if(!state||state.done)return;if(state.eventActive)endEvent();advanceMove();showHud();};
window.dnToggleMute=()=>{if(!state||state.mode!=='beat')return;state.muted=!state.muted;setMusicActive(!state.muted&&!state.paused&&!state.eventActive&&state.intro<=0);updateOverlayDom();showHud();};
window.dnExit=()=>{stopDance(true);if(typeof go==='function')go('home');};

if(typeof CUSTOM_VIEWS!=='undefined'){
 CUSTOM_VIEWS['dance']={
  render(){
   const tBtns=['winter','meadow','beach','space'].map(k=>{
    const t=THEMES[k],on=prefs.theme===k;
    return '<button type="button" class="dn-theme-btn '+(on?'on':'')+'" onclick="dnSetTheme(\''+k+'\')"><span style="font-size:28px;line-height:1">'+t.ico+'</span><b style="font-size:16px">'+esc(t.name)+'</b><span class="small" style="font-size:12px;opacity:.88">'+esc(t.beatTag)+'</span></button>';
   }).join('');
   const fileBox=localFileName
    ?'<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🎧 <b>'+esc(localFileName)+'</b></span><button type="button" style="min-height:34px;padding:4px 10px;font-size:13px;background:var(--card);flex:0 0 auto" onclick="dnClearFile()">Ta bort</button></div><div class="small" style="font-size:12px;margin-top:3px">Äkta automatisk paus aktiverad vid FRYS!</div>'
    :'<label style="display:block;text-align:center;background:var(--card);border-radius:12px;padding:8px;font-size:14px;font-weight:600;cursor:pointer">📂 Välj ljudfil från mobilen (valfritt)<input type="file" accept="audio/*" style="display:none" onchange="dnPickFile(this)"></label><div class="small" style="font-size:12px;margin-top:5px;text-align:center">Utan ljudfil kör Capy <b>helt tyst</b> så Spotify inte pausas!</div>';
   const musicBox=prefs.mode==='own'
    ?'<div style="background:var(--soft);border-radius:16px;padding:10px;margin:8px 0;text-align:left"><div class="row" style="margin-bottom:6px">'
     +[112,128,142].map((b,i)=>'<button type="button" style="'+(prefs.ownBpm===b?'background:var(--acc);color:#fff':'background:var(--card)')+';font-size:14px;padding:8px;min-height:40px" onclick="dnSetBpm('+b+')">'+['Lugn (112)','Lagom (128)','Ös (142)'][i]+'</button>').join('')
     +'</div><button type="button" style="width:100%;background:var(--card);font-weight:600;font-size:15px;min-height:44px" onclick="dnTapBpm()">👆 Tappa i takt: <span id="dn-bpm-lbl">'+prefs.ownBpm+' BPM</span><span id="dn-tap-dot" class="dn-tap-dot"></span></button>'
     +'<div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(47,143,131,.3)">'+fileBox+'</div></div>'
    :'<div class="row" style="margin:6px 0"><button type="button" style="'+(prefs.turbo?'background:var(--soft)':'background:var(--acc);color:#fff')+';font-size:14px;padding:8px;min-height:40px;font-weight:600" onclick="dnSetTurbo(0)">🎶 Piggt (132–144)</button><button type="button" style="'+(prefs.turbo?'background:var(--pink);color:#fff':'background:var(--soft)')+';font-size:14px;padding:8px;min-height:40px;font-weight:600" onclick="dnSetTurbo(1)">🚀 Turbo (+10 BPM)</button></div>';
   return '<div class="nav"><button type="button" onclick="dnExit()">← Tillbaka</button></div>'
    +'<div class="card" style="text-align:center"><h2 style="margin:2px 0">🕺 Idrottslektion &amp; Dans</h2>'
    +'<p class="small" style="margin:2px 0 8px">Följ efter <b>Capy, Paquito, Blomman &amp; Tufs</b> i era egna kläder – inga poäng eller vinnare, bara rörelseglädje tillsammans!</p>'
    +'<div style="text-align:left;font-weight:600;font-size:15px;margin-top:8px">1. Välj bana &amp; tema</div>'
    +'<div class="dn-theme-grid">'+tBtns+'<button type="button" class="dn-theme-btn rnd '+(prefs.theme==='random'?'on':'')+'" onclick="dnSetTheme(\'random\')"><span style="font-size:22px">🎲</span><b>Överraska oss!</b></button></div>'
    +'<div style="text-align:left;font-weight:600;font-size:15px;margin-top:10px">2. Välj längd</div>'
    +'<div class="row" style="margin:4px 0"><button type="button" style="'+(prefs.dur===120?'background:var(--acc);color:#fff;box-shadow:0 3px 0 var(--acc2)':'background:var(--soft)')+';font-weight:600;font-size:16px" onclick="dnSetDur(120)">⚡ Snabbpaus (2 min)</button><button type="button" style="'+(prefs.dur===300?'background:var(--acc);color:#fff;box-shadow:0 3px 0 var(--acc2)':'background:var(--soft)')+';font-weight:600;font-size:16px" onclick="dnSetDur(300)">🤸 Idrott (5 min)</button></div>'
    +'<div style="text-align:left;font-weight:600;font-size:15px;margin-top:10px">3. Välj musik</div>'
    +'<div class="row" style="margin:4px 0"><button type="button" style="'+(prefs.mode==='beat'?'background:var(--acc);color:#fff;box-shadow:0 3px 0 var(--acc2)':'background:var(--soft)')+';font-weight:600;font-size:15px" onclick="dnSetMode(\'beat\')">🥁 Inbyggd beat</button><button type="button" style="'+(prefs.mode==='own'?'background:var(--pink);color:#fff;box-shadow:0 3px 0 #b83b66':'background:var(--soft)')+';font-weight:600;font-size:15px" onclick="dnSetMode(\'own\')">🎵 Egen musik</button></div>'
    +musicBox+'<button type="button" class="big" style="width:100%;font-size:21px;padding:15px;margin-top:8px;background:linear-gradient(180deg,#ff85ad 0%,var(--pink) 100%);box-shadow:0 4px 0 #b83b66" onclick="dnStart()">▶ Starta dansen!</button>'
    +'<p class="small" style="margin:8px 0 0;font-size:13px">📺 Tips: Vänd mobilen på liggande och slå på <b>Skärmdubbling</b> i Kontrollcenter för full TV-känsla.</p></div>';
  }
 };
}
if(typeof CLEANUPS!=='undefined'&&Array.isArray(CLEANUPS))CLEANUPS.push(()=>{if(state)stopDance(true);if(typeof view!=='undefined'&&view!=='dance')clearLocalFile();});

function injectEntryButton(){
 const isHome=typeof view==='undefined'||view==='home';
 if(!isHome){const old=document.getElementById('dance-entry-card');if(old)old.remove();if(state)stopDance(true);return;}
 const app=document.getElementById('app');if(!app||document.getElementById('dance-entry-card'))return;
 const btn=document.createElement('div');btn.id='dance-entry-card';btn.setAttribute('role','button');btn.setAttribute('tabindex','0');
 btn.onclick=()=>{if(typeof go==='function')go('dance');};
 btn.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(typeof go==='function')go('dance');}};
 btn.innerHTML='<span style="font-size:32px;line-height:1">🕺</span><div style="flex:1;min-width:0;text-align:left"><div style="font-size:17px;font-weight:600;line-height:1.15">Idrottslektion &amp; Dans (TV)</div><div style="font-size:13px;opacity:.82">Vinter · Glänta · Strand · Natt • Ingen tävling</div></div><span style="font-size:20px;font-weight:600;color:var(--acc)">▶</span>';
 const pBox=document.getElementById('parent-home-root');if(pBox&&pBox.parentElement===app){app.insertBefore(btn,pBox);return;}
 const h2=Array.from(app.querySelectorAll('h2')).find(el=>/Vad vill du öva på/i.test(el.textContent));
 if(h2&&h2.parentElement===app)app.insertBefore(btn,h2);else app.appendChild(btn);
}
const _origRender=window.render;
if(typeof _origRender==='function')window.render=function(){_origRender();if(typeof view!=='undefined'&&view!=='dance'&&state)stopDance(true);injectEntryButton();};
})();