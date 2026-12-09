(function(){
const st=document.createElement('style');
st.textContent=`
.wslots{display:flex;justify-content:center;gap:6px;margin:10px 0;flex-wrap:wrap}
.wslot{width:44px;height:52px;border-radius:14px;border:2.5px dashed var(--acc);background:var(--soft);display:inline-flex;align-items:center;justify-content:center;font-size:26px;font-weight:600;padding:0;min-height:52px}
.wslot.filled{border-style:solid;background:var(--card)}
.wslot.filled.vow{background:#fff1f2;color:#be123c;border-color:#fb7185}
.wslot.filled.con{background:#eff6ff;color:#1d4ed8;border-color:#60a5fa}
.wslot.right{background:var(--ok)!important;color:#fff!important;border-color:var(--ok)!important;border-style:solid}
.wslot.hintok{border-color:var(--ok)!important;border-style:solid;box-shadow:0 0 0 2px rgba(46,158,91,.35)}
.wtiles{display:flex;justify-content:center;gap:8px;margin:12px 0 4px;flex-wrap:wrap}
.wtile{width:48px;height:52px;border-radius:14px;background:var(--sun);color:#4a3600;font-size:25px;font-weight:600;padding:0;min-height:52px;box-shadow:0 3px 0 #c98a00}
.wtile.vow{background:#ffe4e6;color:#9f1239;box-shadow:0 3px 0 #f43f5e}
.wtile.con{background:#dbeafe;color:#1e3a8a;box-shadow:0 3px 0 #3b82f6}
.wtile:active{transform:translateY(2px);box-shadow:none}
.wtile.used{opacity:.25;pointer-events:none;box-shadow:none}
.kb{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:10px}
.kb button{width:38px;height:44px;min-height:44px;padding:0;border-radius:11px;background:var(--soft);font-size:18px;font-weight:600}
.kb button.vow{background:#ffe4e6;color:#9f1239}
.kb button.con{background:#dbeafe;color:#1e3a8a}
.kb button.hit{background:var(--ok)!important;color:#fff!important;opacity:.9}
.kb button.miss{background:var(--bad)!important;color:#fff!important;opacity:.45}
.tag{display:inline-block;background:var(--soft);color:var(--acc);border-radius:12px;padding:3px 10px;font-size:14px;font-weight:600;margin-bottom:4px}
.tg-pad{background:var(--sun);color:#4a3600;font-size:20px;font-weight:600;border-radius:18px;padding:14px 10px;box-shadow:0 4px 0 #c98a00;width:100%;margin:5px 0}
.tg-pad.done{background:var(--ok);color:#fff;box-shadow:0 4px 0 #1f6e3f}
.tg-pair{background:var(--soft);border:2.5px solid var(--acc);border-radius:18px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:21px;font-weight:600}
.tg-pair.r{background:var(--ok);color:#fff;border-color:var(--ok)}
.tg-pair.w{background:var(--bad);color:#fff;border-color:var(--bad)}
.rd-card{width:100%;display:flex;align-items:center;justify-content:center;padding:5px;margin:8px 0;background:var(--soft);border:3px solid rgba(47,143,131,.28);border-radius:20px;box-shadow:0 3px 0 rgba(35,64,59,.14)}
.rd-card.r{background:var(--ok);border-color:#1f6e3f;box-shadow:0 3px 0 #1f6e3f}
.rd-card.w{background:var(--bad);border-color:#9c3832;animation:dotShake .35s ease-in-out}
`;
document.head.appendChild(st);

const VOWELS='AEIOUYÅÄÖ';
const isVowel=ch=>VOWELS.includes(String(ch).toUpperCase());
const PHONEME_MAP={R:'rrr',S:'sss',F:'fff',M:'mmm',N:'nnn',L:'lll',V:'vvv',H:'hhh',J:'jjj',K:'k',P:'p',T:'t',B:'b',D:'d',G:'g',C:'s',Z:'sss',X:'ks',W:'v',Q:'k'};

/* Lägg till filnamn utan ändelse här när du laddar upp egna bilder i mappen bilder/ (t.ex. bilder/drake.webp) */
const CUSTOM_IMG=[
 // 'drake',
 // 'rav',
];

function openArt(hex,alt,fb='🎨',size=76){
 const url=`https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@15.1.0/color/svg/${String(hex).toUpperCase()}.svg`;
 return`<span style='display:inline-flex;align-items:center;justify-content:center;min-height:${size}px'><img src='${url}' alt='${esc(alt)}' style='width:${size}px;height:${size}px;object-fit:contain;display:block' onerror="this.style.display='none';this.nextElementSibling.style.display='inline-block'"><span style='display:none;font-size:${Math.round(size*.72)}px;line-height:1'>${fb}</span></span>`;
}
window.openArt=openArt;

function wordArt(key,hex,bg,fbSvg,w=190,h=92){
 const imgSize=Math.round(h*.82);
 const src=CUSTOM_IMG.includes(key)
  ?`bilder/${key}.webp`
  :`https://cdn.jsdelivr.net/gh/hfg-gmuend/openmoji@15.1.0/color/svg/${String(hex).toUpperCase()}.svg`;
 return`<div style='width:${w}px;height:${h}px;margin:0 auto;border-radius:14px;background:${bg};display:flex;align-items:center;justify-content:center;overflow:hidden'><img src='${src}' alt='${esc(key)}' style='width:${imgSize}px;height:${imgSize}px;object-fit:contain;display:block' onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><div style='display:none;line-height:0'>${fbSvg}</div></div>`;
}

GAMES.push(
 {k:'read',t:'📖 Läs & matcha',fn:'startRead()'},
 {k:'pop',t:'🎈 Panga ballonger',fn:'startPop()'},
 {k:'word',t:'🧩 Ordpussel',fn:'startWord()'},
 {k:'tongue',t:'🏍️ Tunggympa',fn:'startTongue()'}
);

let PO=null,WO=null,TG=null,RD=null,WT=null,tgAudio=null,tgCtx=null,tgPlayId=0;
const badTgAudio={};
const PITCH_UP={trad:1,drake:1,groda:1,brod:1};

function stopTgAudio(){
 tgPlayId++;
 try{if(tgAudio){tgAudio.pause();tgAudio.currentTime=0;tgAudio=null}}catch(e){}
 try{if(tgCtx){tgCtx.close();tgCtx=null}}catch(e){}
}

function playCustomTg(base,fb,exts=['m4a','mp3','mp4']){
 stopTgAudio();
 const pid=tgPlayId;
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}
 if(badTgAudio[base]){if(fb)fb();return}
 const tryExt=list=>{
  if(pid!==tgPlayId)return;
  if(!list.length){badTgAudio[base]=1;if(fb)fb();return}
  let failed=false;
  const next=()=>{if(failed||pid!==tgPlayId)return;failed=true;tryExt(list.slice(1))};
  const a=new Audio('ljud/'+base+'.'+list[0]);
  if(PITCH_UP[base]){
   a.preservesPitch=false;
   a.webkitPreservesPitch=false;
   a.playbackRate=1.09;
  }
  tgAudio=a;
  a.onerror=next;
  const p=a.play();
  if(p&&p.catch)p.catch(next);
 };
 tryExt(exts);
}

function playSynthPop(){
 if(S.mute)return;
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  const now=ctx.currentTime,len=Math.floor(ctx.sampleRate*0.14);
  const buf=ctx.createBuffer(1,len,ctx.sampleRate),ch=buf.getChannelData(0);
  for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
  const src=ctx.createBufferSource();src.buffer=buf;
  const flt=ctx.createBiquadFilter();flt.type='bandpass';
  flt.frequency.setValueAtTime(1400,now);flt.frequency.exponentialRampToValueAtTime(220,now+0.12);
  flt.Q.value=0.9;
  const ng=ctx.createGain();ng.gain.setValueAtTime(0.45,now);ng.gain.exponentialRampToValueAtTime(0.001,now+0.13);
  src.connect(flt);flt.connect(ng);ng.connect(ctx.destination);
  const osc=ctx.createOscillator(),og=ctx.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(175,now);osc.frequency.exponentialRampToValueAtTime(38,now+0.08);
  og.gain.setValueAtTime(0.4,now);og.gain.exponentialRampToValueAtTime(0.001,now+0.09);
  osc.connect(og);og.connect(ctx.destination);
  src.start(now);osc.start(now);osc.stop(now+0.1);
 }catch(e){}
}

function playPopSound(){
 if(S.mute)return;
 playCustomTg('ballong',playSynthPop,['mp3','m4a','mp4']);
}

const wordSlug=w=>String(w).toLowerCase().replace(/å/g,'a').replace(/ä/g,'a').replace(/ö/g,'o').replace(/[^a-z0-9]/g,'');

function playWordVoice(w,rate=0.9){
 playCustomTg('ord_'+wordSlug(w),()=>speak(String(w).toLowerCase(),1.18,rate));
}

function soundOutCurWord(){
 if(!WO||!WO.qs[WO.k])return;
 clearTimeout(WT);
 stopTgAudio();
 const w=WO.qs[WO.k].w;
 const parts=[...String(w).toUpperCase()].map(ch=>PHONEME_MAP[ch]||ch.toLowerCase());
 speak(parts.join(' , ')+' ... '+String(w).toLowerCase(),1.18,0.78);
}

CLEANUPS.push(()=>{clearTimeout(WT);stopTgAudio()});

const WORD_BANK=[
 {w:'SOL',cat:'🌿 Natur & NO',hint:'Lyser och värmer jorden på dagen.',
  v:wordArt('sol','2600','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><circle cx='100' cy='46' r='22' fill='#ffd166' stroke='#f59e0b' stroke-width='2.5'/>${[0,45,90,135,180,225,270,315].map(d=>{const r=d*Math.PI/180;return`<line x1='${100+28*Math.cos(r)}' y1='${46+28*Math.sin(r)}' x2='${100+38*Math.cos(r)}' y2='${46+38*Math.sin(r)}' stroke='#f59e0b' stroke-width='3.5' stroke-linecap='round'/>`}).join('')}</svg>`)},
 {w:'MÅNE',cat:'🌿 Natur & NO',hint:'Lyser på natthimlen tillsammans med stjärnorna.',
  v:wordArt('mane','1F319','#1b2a4a',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#1b2a4a'/><circle cx='104' cy='46' r='24' fill='#ffd166'/><circle cx='116' cy='40' r='21' fill='#1b2a4a'/><circle cx='56' cy='26' r='2.5' fill='#fff'/><circle cx='152' cy='24' r='2' fill='#fff'/><circle cx='146' cy='68' r='2.5' fill='#fff'/></svg>`)},
 {w:'RÄV',cat:'🌿 Natur & NO',hint:'Ett orange skogsdjur med spetsiga öron och yvig svans.',
  v:wordArt('rav','1F98A','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><polygon points='72,44 76,16 94,34' fill='#e66c2c'/><polygon points='128,44 124,16 106,34' fill='#e66c2c'/><polygon points='68,46 100,80 132,46 116,30 84,30' fill='#e66c2c'/><polygon points='68,46 100,80 86,52' fill='#fff'/><polygon points='132,46 100,80 114,52' fill='#fff'/><circle cx='88' cy='46' r='3' fill='#222'/><circle cx='112' cy='46' r='3' fill='#222'/><circle cx='100' cy='77' r='4.5' fill='#222'/></svg>`)},
 {w:'FISK',cat:'🐾 Djur',hint:'Simmar i vattnet och viftar på fenorna.',
  v:wordArt('fisk','1F41F','#dbeafe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><polygon points='132,46 164,26 164,66' fill='#ff9f1c'/><ellipse cx='96' cy='46' rx='42' ry='22' fill='#ff9f1c' stroke='#c96b00' stroke-width='2'/><circle cx='72' cy='41' r='4' fill='#222'/><circle cx='73.5' cy='39.5' r='1.5' fill='#fff'/><path d='M96 34 Q106 46 96 58' stroke='#fff' stroke-width='2.5' fill='none'/><circle cx='42' cy='32' r='4' fill='none' stroke='#3b82f6' stroke-width='2'/><circle cx='34' cy='20' r='3' fill='none' stroke='#3b82f6' stroke-width='2'/></svg>`)},
 {w:'BÅT',cat:'🌍 Samhälle & SO',hint:'Seglar fram på sjön och havet.',
  v:wordArt('bat','26F5','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><polygon points='100,14 100,56 64,56' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><polygon points='104,20 104,56 132,56' fill='#ffd166'/><path d='M54 60 H146 L134 76 H66 Z' fill='#dc2626'/><path d='M0 76 Q50 68 100 76 T200 76 V92 H0 Z' fill='#3b82f6'/></svg>`)},
 {w:'ÄPPLE',cat:'🌿 Natur & NO',hint:'En rund, krispig frukt som växer på träd.',
  v:wordArt('apple','1F34E','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><path d='M100 28 V16' stroke='#6b4428' stroke-width='4' stroke-linecap='round'/><ellipse cx='112' cy='18' rx='11' ry='5' transform='rotate(-20 112 18)' fill='#2e9e5b'/><circle cx='90' cy='52' r='24' fill='#ef4444'/><circle cx='110' cy='52' r='24' fill='#ef4444'/><ellipse cx='82' cy='43' rx='5' ry='9' transform='rotate(-20 82 43)' fill='#fca5a5' opacity='.7'/></svg>`)},
 {w:'KATT',cat:'🐾 Djur',hint:'Säger mjau, har morrhår och gillar att jaga garnnystan.',
  v:wordArt('katt','1F431','#fef3c7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='72,38 74,14 92,30' fill='#64748b'/><polygon points='128,38 126,14 108,30' fill='#64748b'/><circle cx='100' cy='52' r='28' fill='#64748b'/><circle cx='90' cy='47' r='3.5' fill='#222'/><circle cx='110' cy='47' r='3.5' fill='#222'/><polygon points='96,55 104,55 100,60' fill='#f4a6a0'/><path d='M60 52 H80 M60 58 H80 M120 52 H140 M120 58 H140' stroke='#fff' stroke-width='2' stroke-linecap='round'/></svg>`)},
 {w:'HUND',cat:'🐾 Djur',hint:'Viftar på svansen och säger vov.',
  v:wordArt('hund','1F436','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><ellipse cx='70' cy='48' rx='11' ry='22' transform='rotate(15 70 48)' fill='#784b22'/><ellipse cx='130' cy='48' rx='11' ry='22' transform='rotate(-15 130 48)' fill='#784b22'/><circle cx='100' cy='48' r='27' fill='#c69359'/><ellipse cx='100' cy='58' rx='15' ry='11' fill='#f7dfc2'/><circle cx='90' cy='42' r='3.5' fill='#222'/><circle cx='110' cy='42' r='3.5' fill='#222'/><ellipse cx='100' cy='54' rx='5' ry='3.5' fill='#222'/></svg>`)},
 {w:'GRODA',cat:'🌿 Natur & NO',hint:'Grön hoppare vid dammen som börjar livet som grodyngel.',
  v:wordArt('groda','1F438','#dcfce7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dcfce7'/><circle cx='82' cy='30' r='11' fill='#2e9e5b'/><circle cx='118' cy='30' r='11' fill='#2e9e5b'/><circle cx='82' cy='30' r='5' fill='#fff'/><circle cx='118' cy='30' r='5' fill='#fff'/><circle cx='82' cy='30' r='2.5' fill='#222'/><circle cx='118' cy='30' r='2.5' fill='#222'/><ellipse cx='100' cy='54' rx='34' ry='22' fill='#2e9e5b'/><path d='M82 58 Q100 70 118 58' stroke='#14302c' stroke-width='2.5' fill='none' stroke-linecap='round'/></svg>`)},
 {w:'MOLN',cat:'🌿 Natur & NO',hint:'Svävar vitt på himlen och kan ge regn.',
  v:wordArt('moln','2601','#bae6fd',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#bae6fd'/><circle cx='78' cy='52' r='18' fill='#fff'/><circle cx='100' cy='42' r='22' fill='#fff'/><circle cx='124' cy='52' r='18' fill='#fff'/><rect x='76' y='50' width='50' height='20' fill='#fff'/></svg>`)},
 {w:'BUSS',cat:'🌍 Samhälle & SO',hint:'Ett stort fordon där många passagerare kan åka tillsammans.',
  v:wordArt('buss','1F68C','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><rect x='42' y='24' width='116' height='44' rx='10' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><rect x='52' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='80' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='108' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='136' y='32' width='14' height='24' rx='3' fill='#bae6fd'/><circle cx='68' cy='70' r='10' fill='#1e293b'/><circle cx='132' cy='70' r='10' fill='#1e293b'/></svg>`)},
 {w:'TRÄD',cat:'🌿 Natur & NO',hint:'Har rötter i jorden, stam och gröna löv i kronan.',
  v:wordArt('trad','1F333','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><rect x='92' y='52' width='16' height='30' fill='#784b22'/><circle cx='82' cy='44' r='18' fill='#2e9e5b'/><circle cx='118' cy='44' r='18' fill='#2e9e5b'/><circle cx='100' cy='30' r='22' fill='#4caf7a'/></svg>`)},
 {w:'DRAKE',cat:'📖 Sagor & Ord',hint:'Sprutar eld och flyger med stora gröna vingar.',
  v:wordArt('drake','1F409','#fef3c7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='84,42 52,18 64,52' fill='#2e9e5b'/><ellipse cx='104' cy='54' rx='28' ry='18' fill='#4caf7a' stroke='#1b5e36' stroke-width='2'/><circle cx='132' cy='40' r='15' fill='#4caf7a' stroke='#1b5e36' stroke-width='2'/><circle cx='136' cy='36' r='3' fill='#222'/><polygon points='148,40 174,32 164,42 176,48 148,46' fill='#ff9f1c'/><polygon points='148,41 164,38 160,44' fill='#ffd166'/></svg>`)},
 {w:'BRÖD',cat:'📖 Vardag',hint:'Nybakat i ugnen som man brer smör och ost på.',
  v:wordArt('brod','1F35E','#fef9c3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><path d='M52 54 A48 28 0 0 1 148 54 V70 H52 Z' fill='#d97706' stroke='#78350f' stroke-width='2'/><path d='M78 36 L86 46 M100 33 L106 44 M120 36 L126 46' stroke='#fef3c7' stroke-width='3' stroke-linecap='round'/></svg>`)},
 {w:'ROS',cat:'🌿 Natur & NO',hint:'En röd blomma med gröna blad och taggar på stjälken.',
  v:wordArt('ros','1F339','#ffe4e6',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#ffe4e6'/><line x1='100' y1='42' x2='100' y2='82' stroke='#2e9e5b' stroke-width='4.5' stroke-linecap='round'/><ellipse cx='114' cy='62' rx='12' ry='6' transform='rotate(-25 114 62)' fill='#2e9e5b'/><ellipse cx='86' cy='68' rx='11' ry='5.5' transform='rotate(25 86 68)' fill='#4caf7a'/><circle cx='100' cy='32' r='19' fill='#e11d48'/><path d='M89 30 Q100 18 111 30 Q105 42 93 36' stroke='#fda4af' stroke-width='2.5' fill='none' stroke-linecap='round'/></svg>`)},
 {w:'RIS',cat:'📖 Vardag',hint:'Små vita gryn i en skål som man kokar till middag.',
  v:wordArt('ris','1F35A','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><path d='M62 46 H138 A38 32 0 0 1 62 46 Z' fill='#2f8f83'/><path d='M68 46 Q100 22 132 46 Z' fill='#fff'/><ellipse cx='90' cy='38' rx='4' ry='2' fill='#cbd5e1'/><ellipse cx='104' cy='35' rx='4' ry='2' fill='#cbd5e1'/><ellipse cx='114' cy='41' rx='4' ry='2' fill='#cbd5e1'/></svg>`)},
 {w:'GRIS',cat:'🐾 Djur',hint:'Ett rosa bondgårdsdjur med knorr på svansen.',
  v:wordArt('gris','1F437','#fce7f3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fce7f3'/><polygon points='74,38 76,16 92,30' fill='#f472b6'/><polygon points='126,38 124,16 108,30' fill='#f472b6'/><circle cx='100' cy='50' r='28' fill='#f9a8d4'/><ellipse cx='100' cy='56' rx='13' ry='9' fill='#f472b6'/><circle cx='95' cy='56' r='2.5' fill='#831843'/><circle cx='105' cy='56' r='2.5' fill='#831843'/><circle cx='89' cy='42' r='3.5' fill='#222'/><circle cx='111' cy='42' r='3.5' fill='#222'/></svg>`)},
 {w:'ORM',cat:'🌿 Natur & NO',hint:'Ringlar fram i gräset utan ben och väser sss.',
  v:wordArt('orm','1F40D','#dcfce7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dcfce7'/><path d='M44 64 Q64 36 86 58 T128 54 Q146 38 158 44' fill='none' stroke='#2e9e5b' stroke-width='12' stroke-linecap='round'/><circle cx='158' cy='44' r='9' fill='#2e9e5b'/><circle cx='160' cy='41' r='2.5' fill='#fff'/><circle cx='161' cy='41' r='1.3' fill='#222'/><path d='M167 45 L178 42 M167 45 L178 49' stroke='#ef4444' stroke-width='2' stroke-linecap='round'/></svg>`)},
 {w:'RAKET',cat:'🌍 Samhälle & SO',hint:'Flyger med eld och rök rakt upp mot rymden.',
  v:wordArt('raket','1F680','#1b2a4a',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#1b2a4a'/><polygon points='100,12 84,36 116,36' fill='#ef4444'/><rect x='84' y='36' width='32' height='30' fill='#f8fafc'/><polygon points='84,52 70,68 84,66' fill='#ef4444'/><polygon points='116,52 130,68 116,66' fill='#ef4444'/><circle cx='100' cy='48' r='7' fill='#38bdf8' stroke='#1e293b' stroke-width='2'/><polygon points='90,66 110,66 100,84' fill='#ff9f1c'/><polygon points='94,66 106,66 100,77' fill='#ffd166'/></svg>`)},
 {w:'SVAMP',cat:'🌿 Natur & NO',hint:'Växer i skogen på hösten, den röda med vita prickar är giftig.',
  v:wordArt('svamp','1F344','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><rect x='90' y='46' width='20' height='32' rx='6' fill='#f8fafc' stroke='#cbd5e1' stroke-width='2'/><path d='M62 48 A38 32 0 0 1 138 48 Z' fill='#dc2626'/><circle cx='84' cy='34' r='4.5' fill='#fff'/><circle cx='104' cy='26' r='5' fill='#fff'/><circle cx='118' cy='38' r='4' fill='#fff'/></svg>`)},
 {w:'BOK',cat:'📖 Vardag',hint:'Man läser i den för att upptäcka sagor och fakta.',
  v:wordArt('bok','1F4D6','#fef3c7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><path d='M54 24 Q77 20 100 28 V72 Q77 64 54 68 Z' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><path d='M146 24 Q123 20 100 28 V72 Q123 64 146 68 Z' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><line x1='64' y1='38' x2='90' y2='40' stroke='#94a3b8' stroke-width='2.5'/><line x1='64' y1='48' x2='90' y2='50' stroke='#94a3b8' stroke-width='2.5'/><line x1='110' y1='40' x2='136' y2='38' stroke='#94a3b8' stroke-width='2.5'/><line x1='110' y1='50' x2='136' y2='48' stroke='#94a3b8' stroke-width='2.5'/></svg>`)},
 {w:'HJUL',cat:'🌍 Samhälle & SO',hint:'Runt och snurrar på cyklar, bilar och vagnar.',
  v:wordArt('hjul','1F6DE','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><circle cx='100' cy='46' r='30' fill='none' stroke='#1e293b' stroke-width='7'/><circle cx='100' cy='46' r='6' fill='#ef6f9a'/>${[0,45,90,135].map(d=>{const r=d*Math.PI/180;return`<line x1='${100-26*Math.cos(r)}' y1='${46-26*Math.sin(r)}' x2='${100+26*Math.cos(r)}' y2='${46+26*Math.sin(r)}' stroke='#64748b' stroke-width='2'/>`}).join('')}</svg>`)},
 {w:'POLIS',cat:'🌍 Samhälle & SO',hint:'Hjälper till i samhället och ser till att lagar och trafikregler följs.',
  v:wordArt('polis','1F46E','#dbeafe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><path d='M100 14 L128 26 V48 C128 66 100 78 100 78 C100 78 72 66 72 48 V26 Z' fill='#1d4ed8' stroke='#ffd166' stroke-width='3'/><polygon points='100,30 104,41 116,41 106,48 110,59 100,52 90,59 94,48 84,41 96,41' fill='#ffd166'/></svg>`)},
 {w:'HÄST',cat:'🐾 Djur',hint:'Gnäggar, galopperar och gillar havre och morötter.',
  v:wordArt('hast','1F434','#fef3c7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='80,34 84,12 96,28' fill='#784b22'/><polygon points='120,34 116,12 104,28' fill='#784b22'/><ellipse cx='100' cy='48' rx='22' ry='28' fill='#a16207'/><ellipse cx='100' cy='62' rx='16' ry='13' fill='#fde68a'/><circle cx='91' cy='40' r='3' fill='#222'/><circle cx='109' cy='40' r='3' fill='#222'/><circle cx='95' cy='62' r='2.2' fill='#451a03'/><circle cx='105' cy='62' r='2.2' fill='#451a03'/></svg>`)},
 {w:'KO',cat:'🐾 Djur',hint:'Säger mu i hagen och ger mjölk.',
  v:wordArt('ko','1F42E','#dcfce7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dcfce7'/><path d='M76 26 Q66 16 74 12' stroke='#fde68a' stroke-width='4' fill='none' stroke-linecap='round'/><path d='M124 26 Q134 16 126 12' stroke='#fde68a' stroke-width='4' fill='none' stroke-linecap='round'/><circle cx='100' cy='48' r='27' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><circle cx='86' cy='38' r='8' fill='#1e293b'/><ellipse cx='100' cy='58' rx='18' ry='12' fill='#fbcfe8'/><circle cx='91' cy='42' r='3' fill='#222'/><circle cx='109' cy='42' r='3' fill='#222'/><circle cx='94' cy='58' r='2.5' fill='#831843'/><circle cx='106' cy='58' r='2.5' fill='#831843'/></svg>`)},
 {w:'FÅR',cat:'🐾 Djur',hint:'Har krullig ull på kroppen och säger bä.',
  v:wordArt('far','1F411','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><circle cx='82' cy='34' r='13' fill='#fff'/><circle cx='100' cy='28' r='14' fill='#fff'/><circle cx='118' cy='34' r='13' fill='#fff'/><circle cx='78' cy='52' r='13' fill='#fff'/><circle cx='122' cy='52' r='13' fill='#fff'/><ellipse cx='100' cy='50' rx='17' ry='21' fill='#334155'/><circle cx='93' cy='46' r='2.8' fill='#fff'/><circle cx='107' cy='46' r='2.8' fill='#fff'/></svg>`)},
 {w:'LEJON',cat:'🐾 Djur',hint:'Kallas djurens kung och har en stor man runt huvudet.',
  v:wordArt('lejon','1F981','#fef3c7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><circle cx='100' cy='48' r='34' fill='#b45309'/><circle cx='100' cy='48' r='22' fill='#fbbf24'/><circle cx='92' cy='44' r='3' fill='#222'/><circle cx='108' cy='44' r='3' fill='#222'/><polygon points='96,52 104,52 100,56' fill='#78350f'/></svg>`)},
 {w:'BJÖRN',cat:'🌿 Natur & NO',hint:'Ett stort lurvigt skogsdjur som sover i ide på vintern.',
  v:wordArt('bjorn','1F43B','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><circle cx='76' cy='28' r='10' fill='#78350f'/><circle cx='124' cy='28' r='10' fill='#78350f'/><circle cx='100' cy='50' r='27' fill='#78350f'/><ellipse cx='100' cy='57' rx='13' ry='10' fill='#fde68a'/><circle cx='90' cy='43' r='3' fill='#222'/><circle cx='110' cy='43' r='3' fill='#222'/><circle cx='100' cy='54' r='4' fill='#222'/></svg>`)},
 {w:'ANKA',cat:'🐾 Djur',hint:'Simmar i dammen, har simfötter och säger kvack.',
  v:wordArt('anka','1F986','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><ellipse cx='102' cy='56' rx='26' ry='16' fill='#facc15'/><circle cx='86' cy='36' r='14' fill='#2e9e5b'/><polygon points='62,38 74,34 74,42' fill='#f97316'/><circle cx='83' cy='33' r='2.5' fill='#222'/></svg>`)},
 {w:'BI',cat:'🌿 Natur & NO',hint:'Gulsvart insekt som surrar mellan blommor och gör honung.',
  v:wordArt('bi','1F41D','#fef9c3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><ellipse cx='96' cy='30' rx='10' ry='14' fill='#fff' opacity='.85'/><ellipse cx='110' cy='30' rx='10' ry='14' fill='#fff' opacity='.85'/><ellipse cx='100' cy='50' rx='24' ry='16' fill='#facc15' stroke='#1e293b' stroke-width='2'/><rect x='92' y='35' width='5' height='30' fill='#1e293b'/><rect x='104' y='35' width='5' height='30' fill='#1e293b'/><circle cx='83' cy='47' r='2.5' fill='#1e293b'/></svg>`)},
 {w:'VAL',cat:'🌿 Natur & NO',hint:'Världens största djur som simmar i havet och sprutar vatten.',
  v:wordArt('val','1F433','#dbeafe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><path d='M54 54 Q54 30 96 30 Q128 30 134 50 L152 38 L148 56 L156 64 L132 60 Q116 70 84 70 Q54 70 54 54 Z' fill='#3b82f6'/><path d='M96 30 Q90 16 82 20 M96 30 Q102 16 110 20' stroke='#38bdf8' stroke-width='2.5' fill='none' stroke-linecap='round'/><circle cx='72' cy='50' r='3' fill='#fff'/></svg>`)},
 {w:'SNÖ',cat:'🌿 Natur & NO',hint:'Vita flingor som faller från himlen på vintern.',
  v:wordArt('sno','2744','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><line x1='100' y1='16' x2='100' y2='76' stroke='#0284c7' stroke-width='4' stroke-linecap='round'/><line x1='74' y1='31' x2='126' y2='61' stroke='#0284c7' stroke-width='4' stroke-linecap='round'/><line x1='126' y1='31' x2='74' y2='61' stroke='#0284c7' stroke-width='4' stroke-linecap='round'/><circle cx='100' cy='46' r='7' fill='#fff' stroke='#0284c7' stroke-width='3'/></svg>`)},
 {w:'REGN',cat:'🌿 Natur & NO',hint:'Vattendroppar som faller från mörka moln.',
  v:wordArt('regn','1F327','#dbeafe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><circle cx='80' cy='38' r='16' fill='#94a3b8'/><circle cx='100' cy='30' r='20' fill='#94a3b8'/><circle cx='122' cy='38' r='16' fill='#94a3b8'/><rect x='78' y='36' width='46' height='18' fill='#94a3b8'/><line x1='82' y1='60' x2='76' y2='74' stroke='#2563eb' stroke-width='3' stroke-linecap='round'/><line x1='100' y1='60' x2='94' y2='74' stroke='#2563eb' stroke-width='3' stroke-linecap='round'/><line x1='118' y1='60' x2='112' y2='74' stroke='#2563eb' stroke-width='3' stroke-linecap='round'/></svg>`)},
 {w:'SKOG',cat:'🌿 Natur & NO',hint:'En plats full av granar, tallar, mossa och bär.',
  v:wordArt('skog','1F332','#dcfce7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dcfce7'/><rect x='72' y='64' width='8' height='16' fill='#78350f'/><polygon points='76,20 54,66 98,66' fill='#15803d'/><rect x='118' y='64' width='8' height='16' fill='#78350f'/><polygon points='122,26 102,66 142,66' fill='#22c55e'/></svg>`)},
 {w:'BLOMMA',cat:'🌿 Natur & NO',hint:'Växer i rabatten och på ängen i många fina färger.',
  v:wordArt('blomma','1F33B','#fef9c3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><line x1='100' y1='42' x2='100' y2='82' stroke='#22c55e' stroke-width='4' stroke-linecap='round'/><circle cx='100' cy='24' r='9' fill='#f43f5e'/><circle cx='115' cy='35' r='9' fill='#f43f5e'/><circle cx='109' cy='51' r='9' fill='#f43f5e'/><circle cx='91' cy='51' r='9' fill='#f43f5e'/><circle cx='85' cy='35' r='9' fill='#f43f5e'/><circle cx='100' cy='39' r='9' fill='#facc15'/></svg>`)},
 {w:'TÅRTA',cat:'📖 Vardag',hint:'Har glasyr, bär och ljus när någon fyller år.',
  v:wordArt('tarta','1F382','#fce7f3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fce7f3'/><rect x='64' y='44' width='72' height='30' rx='6' fill='#f472b6'/><rect x='64' y='40' width='72' height='10' rx='4' fill='#fff'/><line x1='100' y1='24' x2='100' y2='40' stroke='#38bdf8' stroke-width='4' stroke-linecap='round'/><ellipse cx='100' cy='18' rx='4' ry='6' fill='#fb923c'/></svg>`)},
 {w:'GLASS',cat:'📖 Vardag',hint:'Kall och god i strut eller bägare på sommaren.',
  v:wordArt('glass','1F366','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><polygon points='84,46 116,46 100,82' fill='#d97706'/><circle cx='100' cy='38' r='18' fill='#f472b6'/><circle cx='100' cy='22' r='12' fill='#fff'/></svg>`)},
 {w:'CYKEL',cat:'🌍 Samhälle & SO',hint:'Har två hjul, styre, sadel och ringklocka.',
  v:wordArt('cykel','1F6B2','#eaf8f5',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><circle cx='68' cy='60' r='16' fill='none' stroke='#1e293b' stroke-width='4'/><circle cx='132' cy='60' r='16' fill='none' stroke='#1e293b' stroke-width='4'/><polyline points='68,60 94,38 122,38 132,60 98,60 94,38' fill='none' stroke='#ef4444' stroke-width='4' stroke-linejoin='round'/></svg>`)},
 {w:'KRONA',cat:'📖 Sagor & Ord',hint:'Guldsmycke med ädelstenar som kungar och drottningar bär.',
  v:wordArt('krona','1F451','#fef3c7',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='62,66 58,28 84,46 100,22 116,46 142,28 138,66' fill='#facc15' stroke='#b45309' stroke-width='2.5' stroke-linejoin='round'/><circle cx='100' cy='54' r='5' fill='#ef4444'/></svg>`)},
 {w:'STOL',cat:'📖 Vardag',hint:'Möbel med fyra ben och ryggstöd som man sitter på.',
  v:wordArt('stol','1FA91','#fef9c3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><rect x='76' y='18' width='8' height='60' rx='3' fill='#9a5b25'/><rect x='76' y='46' width='48' height='8' rx='3' fill='#b45309'/><rect x='116' y='46' width='8' height='32' rx='3' fill='#9a5b25'/></svg>`)},
 {w:'LAMPA',cat:'📖 Vardag',hint:'Lyser upp rummet när det blir mörkt ute.',
  v:wordArt('lampa','1F4A1','#fef9c3',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><circle cx='100' cy='38' r='20' fill='#fde047' stroke='#eab308' stroke-width='2.5'/><rect x='90' y='56' width='20' height='14' rx='4' fill='#64748b'/></svg>`)},
 {w:'SKATT',cat:'📖 Sagor & Ord',hint:'Guld och glittrande ädelstenar som pirater letar efter.',
  v:wordArt('skatt','1F48E','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><polygon points='82,24 118,24 134,42 100,74 66,42' fill='#38bdf8' stroke='#0284c7' stroke-width='2.5' stroke-linejoin='round'/><polygon points='82,24 118,24 100,42' fill='#bae6fd'/></svg>`)},
 {w:'TÅG',cat:'🌍 Samhälle & SO',hint:'Rullar på räls med lok och många vagnar.',
  v:wordArt('tag','1F686','#e0f2fe',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><rect x='54' y='24' width='92' height='42' rx='10' fill='#ef4444'/><rect x='66' y='32' width='28' height='16' rx='3' fill='#bae6fd'/><rect x='106' y='32' width='28' height='16' rx='3' fill='#bae6fd'/><circle cx='74' cy='70' r='8' fill='#1e293b'/><circle cx='126' cy='70' r='8' fill='#1e293b'/></svg>`)},
 {w:'STJÄRNA',cat:'🌿 Natur & NO',hint:'Blinkar högt uppe på natthimlen.',
  v:wordArt('stjarna','2B50','#1b2a4a',`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#1b2a4a'/><polygon points='100,14 110,36 134,38 116,54 122,78 100,64 78,78 84,54 66,38 90,36' fill='#facc15' stroke='#eab308' stroke-width='2' stroke-linejoin='round'/></svg>`)}
];
window.WORD_BANK=WORD_BANK;

const ORD_DECK={};
function drawDeck(key,list,count){
 if(!ORD_DECK[key]||ORD_DECK[key].length<count)ORD_DECK[key]=shuf(list.slice());
 return ORD_DECK[key].splice(0,count);
}

function getWordPool(){
 const rList=WORD_BANK.filter(x=>x.w.includes('R'));
 return(S.wmode==='r'&&rList.length>=5)?rList:WORD_BANK;
}

function wordModeBar(game){
 const m=S.wmode||'all',fn=game==='pop'?'startPop':'startWord';
 return`<div class='strat-grid' style='margin-bottom:8px'>
  <button class='${m==='all'?'on':''}' onclick='${fn}("all")'>🎲 Alla ord (${WORD_BANK.length})</button>
  <button class='${m==='r'?'on':''}' onclick='${fn}("r")'>🏍️ R-ord (${WORD_BANK.filter(x=>x.w.includes('R')).length})</button>
 </div>`;
}

/* --- 0. LÄS & MATCHA (BARNBOKS-DESIGNMOTOR) --- */
function sceneCardSvg(o){
 const env=o.env||'meadow';
 let bg='',fg='';
 if(env==='night'){
  bg=`<defs><linearGradient id='rbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#0f172a'/><stop offset='75%' stop-color='#1e293b'/><stop offset='100%' stop-color='#14532d'/></linearGradient></defs>
   <rect width='240' height='100' rx='14' fill='url(#rbg)'/>
   <path d='M0 76 Q80 68 160 76 T240 73 V100 H0 Z' fill='#15803d'/>
   <circle cx='206' cy='23' r='13' fill='#fde047'/>
   <circle cx='213' cy='19' r='11' fill='#0f172a'/>
   <circle cx='28' cy='18' r='2' fill='#fff' opacity='.9'/><circle cx='164' cy='16' r='2.2' fill='#fef08a'/>
   <circle cx='54' cy='28' r='1.5' fill='#fff' opacity='.7'/><circle cx='138' cy='24' r='1.6' fill='#fff' opacity='.8'/>`;
 }else if(env==='snow'){
  bg=`<defs><linearGradient id='rbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='72%' stop-color='#e0f2fe'/><stop offset='100%' stop-color='#ffffff'/></linearGradient></defs>
   <rect width='240' height='100' rx='14' fill='url(#rbg)'/>
   <polygon points='28,72 37,46 46,72' fill='#64748b' opacity='.35'/>
   <polygon points='212,72 220,50 228,72' fill='#64748b' opacity='.35'/>
   <path d='M0 73 Q70 64 140 74 T240 70 V100 H0 Z' fill='#f1f5f9'/>
   <path d='M0 78 Q90 71 180 79 T240 76 V100 H0 Z' fill='#ffffff'/>
   <circle cx='206' cy='20' r='3' fill='#fff' opacity='.9'/><circle cx='34' cy='22' r='2.8' fill='#fff' opacity='.9'/>
   <circle cx='158' cy='17' r='2.5' fill='#fff' opacity='.85'/><circle cx='116' cy='26' r='2.2' fill='#fff' opacity='.8'/>`;
 }else if(env==='beach'){
  bg=`<defs><linearGradient id='rbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='56%' stop-color='#e0f2fe'/><stop offset='56%' stop-color='#38bdf8'/><stop offset='74%' stop-color='#0284c7'/><stop offset='74%' stop-color='#fde68a'/><stop offset='100%' stop-color='#fcd34d'/></linearGradient></defs>
   <rect width='240' height='100' rx='14' fill='url(#rbg)'/>
   <circle cx='212' cy='20' r='12' fill='#fbbf24'/>
   <path d='M0 74 Q40 70 80 74 T160 74 T240 74' stroke='#fff' stroke-width='2.2' fill='none' opacity='.8'/>
   <circle cx='198' cy='86' r='3' fill='#f472b6' opacity='.65'/><circle cx='42' cy='88' r='2.5' fill='#fb923c' opacity='.65'/>`;
 }else if(env==='sea'){
  bg=`<defs><linearGradient id='rbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#e0f2fe'/><stop offset='36%' stop-color='#bae6fd'/><stop offset='36%' stop-color='#38bdf8'/><stop offset='100%' stop-color='#0284c7'/></linearGradient></defs>
   <rect width='240' height='100' rx='14' fill='url(#rbg)'/>
   <circle cx='34' cy='18' r='10' fill='#fbbf24' opacity='.9'/>
   <path d='M0 36 Q30 31 60 36 T120 36 T180 36 T240 36' stroke='#fff' stroke-width='2.5' fill='none'/>
   <path d='M16 58 Q46 53 76 58' stroke='#bae6fd' stroke-width='2' fill='none' opacity='.5'/>
   <path d='M164 82 Q194 77 224 82' stroke='#bae6fd' stroke-width='2' fill='none' opacity='.5'/>`;
 }else{
  bg=`<defs><linearGradient id='rbg' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bae6fd'/><stop offset='72%' stop-color='#e0f2fe'/><stop offset='72%' stop-color='#4ade80'/><stop offset='100%' stop-color='#22c55e'/></linearGradient></defs>
   <rect width='240' height='100' rx='14' fill='url(#rbg)'/>
   <circle cx='212' cy='21' r='12' fill='#fbbf24'/>
   <circle cx='46' cy='22' r='8' fill='#fff' opacity='.85'/><circle cx='56' cy='20' r='10' fill='#fff' opacity='.85'/><circle cx='66' cy='23' r='7' fill='#fff' opacity='.85'/>
   <path d='M0 73 Q80 65 160 73 T240 70 V100 H0 Z' fill='#4ade80'/>
   <circle cx='34' cy='84' r='2.5' fill='#fff'/><circle cx='34' cy='84' r='1' fill='#facc15'/>
   <circle cx='202' cy='86' r='2.5' fill='#fef08a'/>`;
 }

 const c=o.c||'#ef4444',ax=o.ax||72,ay=o.ay||58;
 const shadow=(x,y,rx)=>`<ellipse cx='${x}' cy='${y}' rx='${rx}' ry='4.5' fill='rgba(15,23,42,.18)'/>`;
 let actor='';
 if(o.a==='cat'){
  const darkCat=c==='#1e293b';
  const stroke=darkCat?'#64748b':'rgba(0,0,0,.15)';
  actor+=shadow(ax,ay+24,20);
  actor+=`<path d='M${ax+16} ${ay+16} Q${ax+32} ${ay+6} ${ax+26} ${ay-6}' stroke='${c}' stroke-width='5.5' fill='none' stroke-linecap='round'/>`;
  actor+=`<polygon points='${ax-19},${ay-8} ${ax-16},${ay-31} ${ax-2},${ay-15}' fill='${c}' stroke='${stroke}' stroke-width='1.5' stroke-linejoin='round'/>`;
  actor+=`<polygon points='${ax+19},${ay-8} ${ax+16},${ay-31} ${ax+2},${ay-15}' fill='${c}' stroke='${stroke}' stroke-width='1.5' stroke-linejoin='round'/>`;
  actor+=`<polygon points='${ax-16},${ay-11} ${ax-14},${ay-25} ${ax-6},${ay-15}' fill='#fda4af'/>`;
  actor+=`<polygon points='${ax+16},${ay-11} ${ax+14},${ay-25} ${ax+6},${ay-15}' fill='#fda4af'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+16}' rx='14' ry='10' fill='${c}' stroke='${stroke}' stroke-width='1.5'/>`;
  actor+=`<circle cx='${ax}' cy='${ay}' r='21' fill='${c}' stroke='${stroke}' stroke-width='1.5'/>`;
  actor+=`<ellipse cx='${ax-12}' cy='${ay+4}' rx='4.5' ry='2.8' fill='#fb7185' opacity='.45'/>`;
  actor+=`<ellipse cx='${ax+12}' cy='${ay+4}' rx='4.5' ry='2.8' fill='#fb7185' opacity='.45'/>`;
  actor+=o.sleep
   ?`<path d='M${ax-11} ${ay-3} Q${ax-7} ${ay+1} ${ax-3} ${ay-3}' stroke='${darkCat?'#fff':'#1e293b'}' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M${ax+3} ${ay-3} Q${ax+7} ${ay+1} ${ax+11} ${ay-3}' stroke='${darkCat?'#fff':'#1e293b'}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`
   :`<circle cx='${ax-7}' cy='${ay-4}' r='3.6' fill='#fff'/><circle cx='${ax+7}' cy='${ay-4}' r='3.6' fill='#fff'/><circle cx='${ax-7}' cy='${ay-4}' r='2' fill='#1e293b'/><circle cx='${ax+7}' cy='${ay-4}' r='2' fill='#1e293b'/><circle cx='${ax-6}' cy='${ay-5}' r='.9' fill='#fff'/><circle cx='${ax+8}' cy='${ay-5}' r='.9' fill='#fff'/>`;
  actor+=`<polygon points='${ax-3.5},${ay+3} ${ax+3.5},${ay+3} ${ax},${ay+7}' fill='#fb7185'/>`;
  actor+=`<path d='M${ax-5} ${ay+9} Q${ax} ${ay+13} ${ax} ${ay+7} Q${ax} ${ay+13} ${ax+5} ${ay+9}' stroke='${darkCat?'#cbd5e1':'#334155'}' stroke-width='1.8' fill='none' stroke-linecap='round'/>`;
  actor+=`<path d='M${ax-25} ${ay+2} L${ax-11} ${ay+4} M${ax-25} ${ay+8} L${ax-11} ${ay+7} M${ax+25} ${ay+2} L${ax+11} ${ay+4} M${ax+25} ${ay+8} L${ax+11} ${ay+7}' stroke='${darkCat?'#cbd5e1':'#475569'}' stroke-width='1.5' stroke-linecap='round'/>`;
 }else if(o.a==='dog'){
  const darkDog=c==='#1e293b';
  const stroke=darkDog?'#64748b':'rgba(0,0,0,.16)';
  const earCol=darkDog?'#0f172a':'#5c3416';
  actor+=shadow(ax,ay+24,21);
  actor+=`<ellipse cx='${ax-21}' cy='${ay+2}' rx='8.5' ry='17' transform='rotate(16 ${ax-21} ${ay+2})' fill='${earCol}' stroke='${stroke}' stroke-width='1.5'/>`;
  actor+=`<ellipse cx='${ax+21}' cy='${ay+2}' rx='8.5' ry='17' transform='rotate(-16 ${ax+21} ${ay+2})' fill='${earCol}' stroke='${stroke}' stroke-width='1.5'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+16}' rx='15' ry='10' fill='${c}' stroke='${stroke}' stroke-width='1.5'/>`;
  actor+=`<rect x='${ax-11}' y='${ay+13}' width='22' height='4.5' rx='2' fill='#ef4444'/>`;
  actor+=`<circle cx='${ax}' cy='${ay}' r='21' fill='${c}' stroke='${stroke}' stroke-width='1.5'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+7}' rx='12' ry='9' fill='#fef3c7'/>`;
  actor+=o.sleep
   ?`<path d='M${ax-11} ${ay-4} Q${ax-7} ${ay} ${ax-3} ${ay-4}' stroke='${darkDog?'#fff':'#1e293b'}' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M${ax+3} ${ay-4} Q${ax+7} ${ay} ${ax+11} ${ay-4}' stroke='${darkDog?'#fff':'#1e293b'}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`
   :`<circle cx='${ax-7}' cy='${ay-5}' r='3.5' fill='#fff'/><circle cx='${ax+7}' cy='${ay-5}' r='3.5' fill='#fff'/><circle cx='${ax-7}' cy='${ay-5}' r='2' fill='#1e293b'/><circle cx='${ax+7}' cy='${ay-5}' r='2' fill='#1e293b'/><circle cx='${ax-6}' cy='${ay-6}' r='.9' fill='#fff'/><circle cx='${ax+8}' cy='${ay-6}' r='.9' fill='#fff'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+4}' rx='4.5' ry='3.2' fill='#1e293b'/>`;
  actor+=`<path d='M${ax-5} ${ay+9} Q${ax} ${ay+14} ${ax+5} ${ay+9}' stroke='#451a03' stroke-width='1.8' fill='none' stroke-linecap='round'/>`;
 }else if(o.a==='fox'){
  actor+=shadow(ax,ay+24,22);
  actor+=`<path d='M${ax-16} ${ay+16} Q${ax-38} ${ay+4} ${ax-30} ${ay-10} Q${ax-20} ${ay-10} ${ax-14} ${ay+8}' fill='${c}'/>`;
  actor+=`<path d='M${ax-32} ${ay-2} Q${ax-30} ${ay-10} ${ax-23} ${ay-9} Q${ax-25} ${ay-1} ${ax-32} ${ay-2}' fill='#fff'/>`;
  actor+=`<polygon points='${ax-18},${ay-7} ${ax-16},${ay-31} ${ax-2},${ay-15}' fill='${c}'/>`;
  actor+=`<polygon points='${ax+18},${ay-7} ${ax+16},${ay-31} ${ax+2},${ay-15}' fill='${c}'/>`;
  actor+=`<polygon points='${ax-16},${ay-22} ${ax-16},${ay-31} ${ax-10},${ay-24}' fill='#1e293b'/>`;
  actor+=`<polygon points='${ax+16},${ay-22} ${ax+16},${ay-31} ${ax+10},${ay-24}' fill='#1e293b'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+16}' rx='14' ry='10' fill='${c}'/>`;
  actor+=`<polygon points='${ax-23},${ay-2} ${ax},${ay+22} ${ax+23},${ay-2} ${ax+11},${ay-16} ${ax-11},${ay-16}' fill='${c}'/>`;
  actor+=`<polygon points='${ax-23},${ay-2} ${ax},${ay+22} ${ax-8},${ay+2}' fill='#fff'/>`;
  actor+=`<polygon points='${ax+23},${ay-2} ${ax},${ay+22} ${ax+8},${ay+2}' fill='#fff'/>`;
  actor+=o.sleep
   ?`<path d='M${ax-11} ${ay-3} Q${ax-7} ${ay+1} ${ax-3} ${ay-3}' stroke='#1e293b' stroke-width='2.2' fill='none' stroke-linecap='round'/><path d='M${ax+3} ${ay-3} Q${ax+7} ${ay+1} ${ax+11} ${ay-3}' stroke='#1e293b' stroke-width='2.2' fill='none' stroke-linecap='round'/>`
   :`<circle cx='${ax-7}' cy='${ay-4}' r='3.2' fill='#1e293b'/><circle cx='${ax+7}' cy='${ay-4}' r='3.2' fill='#1e293b'/><circle cx='${ax-6}' cy='${ay-5}' r='1.1' fill='#fff'/><circle cx='${ax+8}' cy='${ay-5}' r='1.1' fill='#fff'/>`;
  actor+=`<circle cx='${ax}' cy='${ay+19}' r='3.8' fill='#1e293b'/>`;
 }else if(o.a==='frog'){
  actor+=shadow(ax,ay+19,22);
  actor+=`<ellipse cx='${ax-14}' cy='${ay+14}' rx='8' ry='4.5' fill='#15803d'/>`;
  actor+=`<ellipse cx='${ax+14}' cy='${ay+14}' rx='8' ry='4.5' fill='#15803d'/>`;
  actor+=`<circle cx='${ax-12}' cy='${ay-15}' r='8.5' fill='${c}'/>`;
  actor+=`<circle cx='${ax+12}' cy='${ay-15}' r='8.5' fill='${c}'/>`;
  actor+=`<circle cx='${ax-12}' cy='${ay-15}' r='4.5' fill='#fff'/>`;
  actor+=`<circle cx='${ax+12}' cy='${ay-15}' r='4.5' fill='#fff'/>`;
  actor+=o.sleep
   ?`<line x1='${ax-15}' y1='${ay-15}' x2='${ax-9}' y2='${ay-15}' stroke='#1e293b' stroke-width='2.2' stroke-linecap='round'/><line x1='${ax+9}' y1='${ay-15}' x2='${ax+15}' y2='${ay-15}' stroke='#1e293b' stroke-width='2.2' stroke-linecap='round'/>`
   :`<circle cx='${ax-12}' cy='${ay-15}' r='2.3' fill='#1e293b'/><circle cx='${ax+12}' cy='${ay-15}' r='2.3' fill='#1e293b'/><circle cx='${ax-11}' cy='${ay-16}' r='.9' fill='#fff'/><circle cx='${ax+13}' cy='${ay-16}' r='.9' fill='#fff'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+2}' rx='25' ry='16' fill='${c}'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+6}' rx='17' ry='9' fill='#bbf7d0' opacity='.65'/>`;
  actor+=`<circle cx='${ax-15}' cy='${ay+2}' r='3.5' fill='#fb7185' opacity='.55'/>`;
  actor+=`<circle cx='${ax+15}' cy='${ay+2}' r='3.5' fill='#fb7185' opacity='.55'/>`;
  actor+=`<path d='M${ax-12} ${ay+4} Q${ax} ${ay+14} ${ax+12} ${ay+4}' stroke='#14532d' stroke-width='2.3' fill='none' stroke-linecap='round'/>`;
 }else if(o.a==='capy'){
  actor+=shadow(ax,ay+23,24);
  actor+=`<ellipse cx='${ax-16}' cy='${ay-15}' rx='6.5' ry='8' transform='rotate(-20 ${ax-16} ${ay-15})' fill='#6e411d'/>`;
  actor+=`<ellipse cx='${ax+16}' cy='${ay-15}' rx='6.5' ry='8' transform='rotate(20 ${ax+16} ${ay-15})' fill='#6e411d'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay+15}' rx='18' ry='10' fill='#b67d44'/>`;
  actor+=`<path d='M${ax-23} ${ay+2} C${ax-23} ${ay-15} ${ax-14} ${ay-20} ${ax} ${ay-20} C${ax+14} ${ay-20} ${ax+23} ${ay-15} ${ax+23} ${ay+2} C${ax+23} ${ay+17} ${ax+14} ${ay+22} ${ax} ${ay+22} C${ax-14} ${ay+22} ${ax-23} ${ay+17} ${ax-23} ${ay+2} Z' fill='#d9a66c' stroke='#8a5a2e' stroke-width='1.5'/>`;
  actor+=`<ellipse cx='${ax-15}' cy='${ay+5}' rx='4.5' ry='2.8' fill='#fb7185' opacity='.42'/>`;
  actor+=`<ellipse cx='${ax+15}' cy='${ay+5}' rx='4.5' ry='2.8' fill='#fb7185' opacity='.42'/>`;
  actor+=o.sleep
   ?`<path d='M${ax-14} ${ay-7} Q${ax-10} ${ay-3} ${ax-6} ${ay-7}' stroke='#231810' stroke-width='2.3' fill='none' stroke-linecap='round'/><path d='M${ax+6} ${ay-7} Q${ax+10} ${ay-3} ${ax+14} ${ay-7}' stroke='#231810' stroke-width='2.3' fill='none' stroke-linecap='round'/>`
   :`<path d='M${ax-14} ${ay-5} Q${ax-10} ${ay-9} ${ax-6} ${ay-5}' stroke='#231810' stroke-width='2.3' fill='none' stroke-linecap='round'/><path d='M${ax+6} ${ay-5} Q${ax+10} ${ay-9} ${ax+14} ${ay-5}' stroke='#231810' stroke-width='2.3' fill='none' stroke-linecap='round'/>`;
  actor+=`<rect x='${ax-13}' y='${ay-1}' width='26' height='18' rx='9' fill='#784b22'/>`;
  actor+=`<circle cx='${ax-5}' cy='${ay+5}' r='1.8' fill='#2b1608'/><circle cx='${ax+5}' cy='${ay+5}' r='1.8' fill='#2b1608'/>`;
  actor+=`<path d='M${ax-4} ${ay+11} Q${ax} ${ay+14} ${ax} ${ay+10} Q${ax} ${ay+14} ${ax+4} ${ay+11}' stroke='#2b1608' stroke-width='1.8' fill='none' stroke-linecap='round'/>`;
  if(!o.hat&&!o.crown){
   actor+=`<circle cx='${ax}' cy='${ay-25}' r='7' fill='#ff9f1c' stroke='#d97706' stroke-width='1.2'/>`;
   actor+=`<ellipse cx='${ax+5}' cy='${ay-32}' rx='5' ry='2.3' transform='rotate(-22 ${ax+5} ${ay-32})' fill='#2e9e5b'/>`;
  }
 }else if(o.a==='bird'){
  if(ay>40)actor+=shadow(ax,ay+18,16);
  actor+=`<polygon points='${ax-15},${ay-2} ${ax-28},${ay-9} ${ax-25},${ay} ${ax-28},${ay+8} ${ax-15},${ay+4}' fill='${c}'/>`;
  actor+=`<ellipse cx='${ax}' cy='${ay}' rx='19' ry='15' fill='${c}'/>`;
  actor+=`<path d='M${ax-6} ${ay-2} Q${ax+2} ${ay-10} ${ax+8} ${ay} Q${ax+2} ${ay+9} ${ax-8} ${ay+4} Z' fill='rgba(255,255,255,.32)'/>`;
  actor+=`<polygon points='${ax+18},${ay-3} ${ax+28},${ay+1} ${ax+18},${ay+5}' fill='#f59e0b'/>`;
  actor+=`<circle cx='${ax+8}' cy='${ay-4}' r='3.2' fill='#fff'/><circle cx='${ax+9}' cy='${ay-4}' r='1.8' fill='#1e293b'/>`;
  actor+=`<path d='M${ax-4} ${ay+14} V${ay+19} M${ax+4} ${ay+14} V${ay+19}' stroke='#d97706' stroke-width='2' stroke-linecap='round'/>`;
 }else if(o.a==='fish'){
  const cnt=o.cnt||1;
  for(let i=0;i<cnt;i++){
   const fx=ax+(i-(cnt-1)/2)*54,fy=ay+(i%2?5:-4);
   actor+=`<polygon points='${fx+15},${fy} ${fx+29},${fy-10} ${fx+26},${fy} ${fx+29},${fy+10}' fill='${c}'/>`;
   actor+=`<polygon points='${fx-4},${fy-9} ${fx+5},${fy-16} ${fx+8},${fy-8}' fill='${c}' opacity='.85'/>`;
   actor+=`<ellipse cx='${fx}' cy='${fy}' rx='18' ry='10.5' fill='${c}' stroke='rgba(0,0,0,.15)' stroke-width='1.2'/>`;
   actor+=`<path d='M${fx-4} ${fy-7} Q${fx+1} ${fy} ${fx-4} ${fy+7}' stroke='rgba(255,255,255,.55)' stroke-width='2' fill='none'/>`;
   actor+=`<circle cx='${fx-9}' cy='${fy-2}' r='3' fill='#fff'/><circle cx='${fx-9.5}' cy='${fy-2}' r='1.7' fill='#1e293b'/>`;
   actor+=`<circle cx='${fx-22}' cy='${fy-8}' r='2' fill='none' stroke='#fff' stroke-width='1.3' opacity='.8'/>`;
  }
 }

 if(o.hat){
  const hy=o.a==='capy'?ay-20:ay-21;
  actor+=`<ellipse cx='${ax}' cy='${hy+2}' rx='21' ry='4.5' fill='${o.hat}' stroke='rgba(0,0,0,.18)' stroke-width='1.2'/>`;
  actor+=`<path d='M${ax-13} ${hy+2} L${ax-11} ${hy-13} Q${ax} ${hy-16} ${ax+11} ${hy-13} L${ax+13} ${hy+2} Z' fill='${o.hat}' stroke='rgba(0,0,0,.18)' stroke-width='1.2'/>`;
  actor+=`<rect x='${ax-12}' y='${hy-3}' width='24' height='3.5' rx='1.5' fill='rgba(255,255,255,.55)'/>`;
 }
 if(o.crown){
  const cy=o.a==='capy'?ay-19:ay-20;
  actor+=`<polygon points='${ax-15},${cy} ${ax-16},${cy-15} ${ax-6},${cy-7} ${ax},${cy-18} ${ax+6},${cy-7} ${ax+16},${cy-15} ${ax+15},${cy}' fill='#facc15' stroke='#b45309' stroke-width='1.5' stroke-linejoin='round'/>`;
  actor+=`<circle cx='${ax}' cy='${cy-4}' r='2.5' fill='#ef4444'/><circle cx='${ax-9}' cy='${cy-3.5}' r='1.8' fill='#38bdf8'/><circle cx='${ax+9}' cy='${cy-3.5}' r='1.8' fill='#22c55e'/>`;
 }
 if(o.sleep){
  actor+=`<text x='${ax+23}' y='${ay-14}' font-size='13' font-weight='700' fill='${env==='night'?'#fde047':'#0f766e'}'>zZz</text>`;
 }

 const px=o.px||154,py=o.py||62,pc=o.pc||'#ef4444';
 if(o.prop==='apple'){
  fg=shadow(px,py+15,12)+`<circle cx='${px-3}' cy='${py+1}' r='12.5' fill='${pc}'/><circle cx='${px+3}' cy='${py+1}' r='12.5' fill='${pc}'/><ellipse cx='${px-6}' cy='${py-3}' rx='2.5' ry='5' transform='rotate(-20 ${px-6} ${py-3})' fill='#fff' opacity='.45'/><path d='M${px} ${py-11} V${py-19}' stroke='#78350f' stroke-width='2.8' stroke-linecap='round'/><ellipse cx='${px+6}' cy='${py-17}' rx='6.5' ry='3.2' transform='rotate(-22 ${px+6} ${py-17})' fill='#22c55e'/>`;
 }else if(o.prop==='ball'){
  fg=shadow(px,py+16,13)+`<circle cx='${px}' cy='${py}' r='15.5' fill='${pc}' stroke='#fff' stroke-width='2'/><path d='M${px-12} ${py-9} Q${px} ${py} ${px+12} ${py+9}' stroke='#fff' stroke-width='2.3' fill='none'/><path d='M${px-12} ${py+9} Q${px} ${py} ${px+12} ${py-9}' stroke='rgba(255,255,255,.65)' stroke-width='2' fill='none'/>`;
 }else if(o.prop==='book'){
  fg=shadow(px,py+16,18)+`<rect x='${px-20}' y='${py-12}' width='40' height='27' rx='4.5' fill='${pc}' stroke='#fff' stroke-width='2'/><rect x='${px-16}' y='${py-9}' width='32' height='20' rx='2' fill='#fefce8'/><line x1='${px}' y1='${py-12}' x2='${px}' y2='${py+15}' stroke='${pc}' stroke-width='2.5'/><path d='M${px+7} ${py+11} V${py+19} L${px+10} ${py+17} L${px+13} ${py+19} V${py+11}' fill='#facc15'/>`;
 }else if(o.prop==='cake'){
  fg=shadow(px,py+16,19)+`<rect x='${px-20}' y='${py-3}' width='40' height='18' rx='5' fill='#f472b6' stroke='#db2777' stroke-width='1.5'/><rect x='${px-20}' y='${py+4}' width='40' height='4' fill='#fde047'/><path d='M${px-20} ${py-3} Q${px-13} ${py+3} ${px-7} ${py-2} Q${px} ${py+3} ${px+7} ${py-2} Q${px+13} ${py+3} ${px+20} ${py-3} V${py-8} H${px-20} Z' fill='#fff'/><line x1='${px}' y1='${py-8}' x2='${px}' y2='${py-18}' stroke='#38bdf8' stroke-width='3.2' stroke-linecap='round'/><ellipse cx='${px}' cy='${py-22}' rx='3' ry='4.5' fill='#fb923c'/><circle cx='${px}' cy='${py-21}' r='1.5' fill='#fef08a'/>`;
 }else if(o.prop==='boat'){
  fg=`<rect x='${px-1}' y='${py-27}' width='2.5' height='29' fill='#78350f'/><polygon points='${px+1},${py-26} ${px+22},${py-2} ${px+1},${py-2}' fill='#fff' stroke='#cbd5e1' stroke-width='1.2'/><polygon points='${px-1},${py-21} ${px-18},${py-2} ${px-1},${py-2}' fill='#fef08a'/><polygon points='${px+1},${py-27} ${px+10},${py-24} ${px+1},${py-21}' fill='#ef4444'/><path d='M${px-26} ${py} H${px+26} L${px+19} ${py+14} H${px-19} Z' fill='${pc}' stroke='rgba(0,0,0,.2)' stroke-width='1.2'/><line x1='${px-22}' y1='${py+5}' x2='${px+22}' y2='${py+5}' stroke='#fff' stroke-width='1.8'/>`;
 }else if(o.prop==='tree'){
  fg=shadow(px,py+22,22)+`<rect x='${px-7}' y='${py-10}' width='14' height='32' rx='3' fill='#78350f'/><circle cx='${px}' cy='${py-25}' r='23' fill='#22c55e'/><circle cx='${px-15}' cy='${py-16}' r='16' fill='#16a34a'/><circle cx='${px+15}' cy='${py-16}' r='16' fill='#16a34a'/><circle cx='${px}' cy='${py-18}' r='17' fill='#4ade80'/><circle cx='${px-8}' cy='${py-22}' r='3' fill='#ef4444'/><circle cx='${px+10}' cy='${py-14}' r='3' fill='#ef4444'/>`;
 }else if(o.prop==='flower'){
  fg=shadow(px,py+20,10)+`<line x1='${px}' y1='${py-6}' x2='${px}' y2='${py+20}' stroke='#15803d' stroke-width='3.5' stroke-linecap='round'/><ellipse cx='${px+7}' cy='${py+8}' rx='6' ry='3' transform='rotate(-25 ${px+7} ${py+8})' fill='#22c55e'/><circle cx='${px}' cy='${py-18}' r='6.5' fill='${pc}'/><circle cx='${px+10}' cy='${py-10}' r='6.5' fill='${pc}'/><circle cx='${px+6}' cy='${py+1}' r='6.5' fill='${pc}'/><circle cx='${px-6}' cy='${py+1}' r='6.5' fill='${pc}'/><circle cx='${px-10}' cy='${py-10}' r='6.5' fill='${pc}'/><circle cx='${px}' cy='${py-8}' r='6' fill='#facc15'/>`;
 }else if(o.prop==='icecream'){
  fg=shadow(px,py+21,10)+`<polygon points='${px-11},${py-2} ${px+11},${py-2} ${px},${py+21}' fill='#d97706' stroke='#92400e' stroke-width='1.2'/><circle cx='${px}' cy='${py-7}' r='12' fill='#f472b6'/><circle cx='${px}' cy='${py-17}' r='8.5' fill='#fff'/>`;
 }
 return`<svg viewBox='0 0 240 100' width='100%' style='max-width:292px;display:block;border-radius:14px'>${bg}${fg}${actor}</svg>`;
}

const READ_BANK=[
 {s:'En röd katt har en gul hatt.',kw:['röd','katt','gul','hatt'],tip:'Titta noga på kattens färg och vad den har på huvudet!',
  opts:[{a:'cat',c:'#ef4444',hat:'#facc15',ax:120,ay:62},{a:'cat',c:'#3b82f6',hat:'#facc15',ax:120,ay:62},{a:'cat',c:'#ef4444',crown:1,ax:120,ay:62}]},
 {s:'En blå fågel flyger över en grön båt.',kw:['blå','fågel','över','grön','båt'],tip:'Kolla både fågelns och båtens färg!',
  opts:[{a:'bird',c:'#3b82f6',ax:120,ay:24,prop:'boat',pc:'#2e9e5b',px:120,py:66},{a:'bird',c:'#ef4444',ax:120,ay:24,prop:'boat',pc:'#2e9e5b',px:120,py:66},{a:'bird',c:'#3b82f6',ax:120,ay:24,prop:'boat',pc:'#facc15',px:120,py:66}]},
 {s:'Capybaran äter ett rött äpple i snön.',kw:['Capybaran','rött','äpple','snön'],tip:'Se efter var Capybaran är (i snön!) och vad hon äter.',
  opts:[{a:'capy',env:'snow',ax:76,ay:58,prop:'apple',pc:'#ef4444',px:158,py:64},{a:'capy',env:'snow',ax:76,ay:58,prop:'cake',px:158,py:64},{a:'capy',env:'meadow',ax:76,ay:58,prop:'apple',pc:'#ef4444',px:158,py:64}]},
 {s:'En svart hund sover under månen.',kw:['svart','hund','sover','månen'],tip:'Titta på hundens färg och om det är natt med måne.',
  opts:[{a:'dog',c:'#1e293b',env:'night',sleep:1,ax:116,ay:62},{a:'dog',c:'#d97706',env:'night',sleep:1,ax:116,ay:62},{a:'dog',c:'#1e293b',env:'meadow',sleep:1,ax:116,ay:62}]},
 {s:'En grön groda sitter på en gul boll.',kw:['grön','groda','gul','boll'],tip:'Leta efter rätt färg på både grodan och bollen.',
  opts:[{a:'frog',c:'#2e9e5b',ax:120,ay:34,prop:'ball',pc:'#facc15',px:120,py:66},{a:'frog',c:'#2e9e5b',ax:120,ay:34,prop:'apple',pc:'#ef4444',px:120,py:66},{a:'frog',c:'#3b82f6',ax:120,ay:34,prop:'ball',pc:'#facc15',px:120,py:66}]},
 {s:'Räven läser en blå bok på stranden.',kw:['Räven','blå','bok','stranden'],tip:'Vem är på stranden, och vad har djuret bredvid sig?',
  opts:[{a:'fox',c:'#e66c2c',env:'beach',ax:74,ay:56,prop:'book',pc:'#3b82f6',px:158,py:62},{a:'fox',c:'#e66c2c',env:'beach',ax:74,ay:56,prop:'cake',px:158,py:62},{a:'cat',c:'#1e293b',env:'beach',ax:74,ay:56,prop:'book',pc:'#3b82f6',px:158,py:62}]},
 {s:'Två gula fiskar simmar under en grön båt.',kw:['Två','gula','fiskar','grön','båt'],tip:'Räkna hur många fiskar som simmar under båten!',
  opts:[{a:'fish',c:'#facc15',cnt:2,env:'sea',ax:120,ay:66,prop:'boat',pc:'#2e9e5b',px:120,py:28},{a:'fish',c:'#facc15',cnt:1,env:'sea',ax:120,ay:66,prop:'boat',pc:'#2e9e5b',px:120,py:28},{a:'fish',c:'#ef4444',cnt:2,env:'sea',ax:120,ay:66,prop:'boat',pc:'#2e9e5b',px:120,py:28}]},
 {s:'En rosa katt har en gul krona.',kw:['rosa','katt','gul','krona'],tip:'Skillnad på hatt och krona – och kolla kattens färg!',
  opts:[{a:'cat',c:'#f472b6',crown:1,ax:120,ay:62},{a:'cat',c:'#f472b6',hat:'#3b82f6',ax:120,ay:62},{a:'cat',c:'#facc15',crown:1,ax:120,ay:62}]},
 {s:'Hunden har en blå hatt och en röd boll.',kw:['Hunden','blå','hatt','röd','boll'],tip:'Kolla att det är en hund, att hatten är blå och bollen röd.',
  opts:[{a:'dog',c:'#c69359',hat:'#3b82f6',ax:76,ay:60,prop:'ball',pc:'#ef4444',px:162,py:64},{a:'dog',c:'#c69359',hat:'#ef4444',ax:76,ay:60,prop:'ball',pc:'#ef4444',px:162,py:64},{a:'cat',c:'#c69359',hat:'#3b82f6',ax:76,ay:60,prop:'ball',pc:'#ef4444',px:162,py:64}]},
 {s:'En grön groda sover under ett träd.',kw:['grön','groda','sover','träd'],tip:'Leta efter grodan som har zZz bredvid ett träd.',
  opts:[{a:'frog',c:'#2e9e5b',sleep:1,ax:72,ay:62,prop:'tree',px:166,py:58},{a:'frog',c:'#2e9e5b',sleep:1,ax:72,ay:62,prop:'boat',pc:'#3b82f6',px:166,py:62},{a:'fox',c:'#e66c2c',sleep:1,ax:72,ay:62,prop:'tree',px:166,py:58}]},
 {s:'Capybaran har en gul krona och äter tårta.',kw:['Capybaran','gul','krona','tårta'],tip:'Titta både på huvudet (krona) och maten (tårta)!',
  opts:[{a:'capy',crown:1,ax:76,ay:60,prop:'cake',px:160,py:62},{a:'capy',hat:'#3b82f6',ax:76,ay:60,prop:'cake',px:160,py:62},{a:'capy',crown:1,ax:76,ay:60,prop:'apple',pc:'#ef4444',px:160,py:62}]},
 {s:'Tre blå fiskar simmar i havet.',kw:['Tre','blå','fiskar'],tip:'Räkna fiskarna noga: 1, 2, 3 blå fiskar!',
  opts:[{a:'fish',c:'#3b82f6',cnt:3,env:'sea',ax:120,ay:64},{a:'fish',c:'#3b82f6',cnt:2,env:'sea',ax:120,ay:64},{a:'fish',c:'#facc15',cnt:3,env:'sea',ax:120,ay:64}]},
 {s:'En gul hund äter tårta i natten.',kw:['gul','hund','tårta','natten'],tip:'Kolla att himlen är mörk (natt) och att det är en tårta.',
  opts:[{a:'dog',c:'#facc15',env:'night',ax:76,ay:58,prop:'cake',px:160,py:62},{a:'dog',c:'#facc15',env:'night',ax:76,ay:58,prop:'apple',pc:'#ef4444',px:160,py:62},{a:'dog',c:'#facc15',env:'meadow',ax:76,ay:58,prop:'cake',px:160,py:62}]},
 {s:'Räven har en grön hatt och läser en bok.',kw:['Räven','grön','hatt','bok'],tip:'Se efter räven med grön hatt och bok!',
  opts:[{a:'fox',c:'#e66c2c',hat:'#2e9e5b',ax:76,ay:60,prop:'book',pc:'#ef4444',px:162,py:62},{a:'fox',c:'#e66c2c',hat:'#ef4444',ax:76,ay:60,prop:'book',pc:'#ef4444',px:162,py:62},{a:'capy',hat:'#2e9e5b',ax:76,ay:60,prop:'book',pc:'#ef4444',px:162,py:62}]},
 {s:'En blå groda äter tårta i snön.',kw:['blå','groda','tårta','snön'],tip:'Kolla grodans färg (blå!) och att den är i snön.',
  opts:[{a:'frog',c:'#3b82f6',env:'snow',ax:76,ay:62,prop:'cake',px:160,py:62},{a:'frog',c:'#2e9e5b',env:'snow',ax:76,ay:62,prop:'cake',px:160,py:62},{a:'frog',c:'#3b82f6',env:'meadow',ax:76,ay:62,prop:'cake',px:160,py:62}]},
 {s:'En gul fågel flyger i natten.',kw:['gul','fågel','natten'],tip:'Titta på fågelns färg och om det är mörk natt med måne.',
  opts:[{a:'bird',c:'#facc15',env:'night',ax:120,ay:34},{a:'bird',c:'#ef4444',env:'night',ax:120,ay:34},{a:'bird',c:'#facc15',env:'meadow',ax:120,ay:34}]},
 {s:'Capybaran har en röd hatt på stranden.',kw:['Capybaran','röd','hatt','stranden'],tip:'Kolla hattens färg och att Capybaran står på sandstranden.',
  opts:[{a:'capy',hat:'#ef4444',env:'beach',ax:120,ay:60},{a:'capy',hat:'#3b82f6',env:'beach',ax:120,ay:60},{a:'capy',hat:'#ef4444',env:'snow',ax:120,ay:60}]},
 {s:'En orange räv sover i snön.',kw:['orange','räv','sover','snön'],tip:'Leta efter räven som har zZz och ligger i snön.',
  opts:[{a:'fox',c:'#e66c2c',sleep:1,env:'snow',ax:120,ay:60},{a:'fox',c:'#e66c2c',env:'snow',ax:120,ay:60},{a:'dog',c:'#e66c2c',sleep:1,env:'snow',ax:120,ay:60}]},
 {s:'Tre röda fiskar simmar under en gul båt.',kw:['Tre','röda','fiskar','gul','båt'],tip:'Räkna fiskarna (1, 2, 3) och kolla båtens färg!',
  opts:[{a:'fish',c:'#ef4444',cnt:3,env:'sea',ax:120,ay:66,prop:'boat',pc:'#facc15',px:120,py:28},{a:'fish',c:'#ef4444',cnt:2,env:'sea',ax:120,ay:66,prop:'boat',pc:'#facc15',px:120,py:28},{a:'fish',c:'#ef4444',cnt:3,env:'sea',ax:120,ay:66,prop:'boat',pc:'#3b82f6',px:120,py:28}]},
 {s:'En svart katt läser en gul bok.',kw:['svart','katt','gul','bok'],tip:'Titta på kattens färg och bokens färg!',
  opts:[{a:'cat',c:'#1e293b',ax:76,ay:60,prop:'book',pc:'#facc15',px:160,py:62},{a:'cat',c:'#1e293b',ax:76,ay:60,prop:'book',pc:'#3b82f6',px:160,py:62},{a:'dog',c:'#1e293b',ax:76,ay:60,prop:'book',pc:'#facc15',px:160,py:62}]},
 {s:'Hunden har en gul krona på stranden.',kw:['Hunden','gul','krona','stranden'],tip:'Skillnad på krona och hatt – och kolla att det är på stranden!',
  opts:[{a:'dog',c:'#c69359',crown:1,env:'beach',ax:120,ay:60},{a:'dog',c:'#c69359',hat:'#facc15',env:'beach',ax:120,ay:60},{a:'dog',c:'#c69359',crown:1,env:'meadow',ax:120,ay:60}]},
 {s:'En lila katt leker med en grön boll.',kw:['lila','katt','grön','boll'],tip:'Kolla att katten är lila och att bollen är grön.',
  opts:[{a:'cat',c:'#a855f7',ax:76,ay:60,prop:'ball',pc:'#22c55e',px:160,py:64},{a:'cat',c:'#a855f7',ax:76,ay:60,prop:'ball',pc:'#ef4444',px:160,py:64},{a:'cat',c:'#3b82f6',ax:76,ay:60,prop:'ball',pc:'#22c55e',px:160,py:64}]},
 {s:'Capybaran sover under ett träd i natten.',kw:['Capybaran','sover','träd','natten'],tip:'Se efter zZz över Capybaran, ett träd och stjärnhimmel.',
  opts:[{a:'capy',sleep:1,env:'night',ax:74,ay:60,prop:'tree',px:166,py:58},{a:'capy',sleep:1,env:'meadow',ax:74,ay:60,prop:'tree',px:166,py:58},{a:'capy',env:'night',ax:74,ay:60,prop:'tree',px:166,py:58}]},
 {s:'En grön fågel flyger över ett träd.',kw:['grön','fågel','träd'],tip:'Kolla att fågeln är grön och flyger över ett träd (inte en båt).',
  opts:[{a:'bird',c:'#22c55e',ax:120,ay:22,prop:'tree',px:120,py:66},{a:'bird',c:'#3b82f6',ax:120,ay:22,prop:'tree',px:120,py:66},{a:'bird',c:'#22c55e',ax:120,ay:22,prop:'boat',pc:'#ef4444',px:120,py:66}]},
 {s:'Räven har en gul krona och ett grönt äpple.',kw:['Räven','gul','krona','grönt','äpple'],tip:'Titta på äpplets färg – det ska vara grönt!',
  opts:[{a:'fox',c:'#e66c2c',crown:1,ax:76,ay:60,prop:'apple',pc:'#22c55e',px:160,py:64},{a:'fox',c:'#e66c2c',crown:1,ax:76,ay:60,prop:'apple',pc:'#ef4444',px:160,py:64},{a:'fox',c:'#e66c2c',hat:'#facc15',ax:76,ay:60,prop:'apple',pc:'#22c55e',px:160,py:64}]},
 {s:'En brun hund har en röd blomma på ängen.',kw:['brun','hund','röd','blomma'],tip:'Kolla blommans färg (röd) och att djuret är en hund.',
  opts:[{a:'dog',c:'#c69359',ax:76,ay:60,prop:'flower',pc:'#ef4444',px:160,py:62},{a:'dog',c:'#c69359',ax:76,ay:60,prop:'flower',pc:'#facc15',px:160,py:62},{a:'cat',c:'#c69359',ax:76,ay:60,prop:'flower',pc:'#ef4444',px:160,py:62}]},
 {s:'En grön groda har en lila hatt.',kw:['grön','groda','lila','hatt'],tip:'Se efter grodan med lila hatt på huvudet!',
  opts:[{a:'frog',c:'#2e9e5b',hat:'#a855f7',ax:120,ay:64},{a:'frog',c:'#2e9e5b',hat:'#facc15',ax:120,ay:64},{a:'frog',c:'#2e9e5b',crown:1,ax:120,ay:64}]},
 {s:'Två röda fiskar simmar i havet.',kw:['Två','röda','fiskar'],tip:'Räkna hur många fiskar det är: bara två röda!',
  opts:[{a:'fish',c:'#ef4444',cnt:2,env:'sea',ax:120,ay:64},{a:'fish',c:'#ef4444',cnt:3,env:'sea',ax:120,ay:64},{a:'fish',c:'#3b82f6',cnt:2,env:'sea',ax:120,ay:64}]},
 {s:'Capybaran äter en glass på stranden.',kw:['Capybaran','glass','stranden'],tip:'Kolla att Capybaran är på stranden och har en glass.',
  opts:[{a:'capy',env:'beach',ax:76,ay:60,prop:'icecream',px:160,py:62},{a:'capy',env:'beach',ax:76,ay:60,prop:'cake',px:160,py:62},{a:'capy',env:'snow',ax:76,ay:60,prop:'icecream',px:160,py:62}]},
 {s:'En rosa katt sover i natten.',kw:['rosa','katt','sover','natten'],tip:'Titta på kattens färg, att den sover (zZz) och att det är natt.',
  opts:[{a:'cat',c:'#f472b6',sleep:1,env:'night',ax:120,ay:60},{a:'cat',c:'#f472b6',env:'night',ax:120,ay:60},{a:'cat',c:'#1e293b',sleep:1,env:'night',ax:120,ay:60}]}
];

function highlightSentence(s,kw){
 if(!kw||!kw.length)return esc(s);
 const re=new RegExp('('+kw.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi');
 return esc(s).replace(re,m=>`<mark style='background:var(--sun);color:#4a3600;padding:1px 6px;border-radius:7px'>${m}</mark>`);
}

function startRead(){
 const qs=drawDeck('read',READ_BANK,5).map(item=>{
  const tagged=item.opts.map((o,i)=>({...o,ok:i===0}));
  return{s:item.s,kw:item.kw||[],tip:item.tip||'',opts:shuf(tagged),tries:0,done:0,pick:null,fb:null,showHelp:false};
 });
 RD={qs,k:0,firstTry:0};
 view='read';render();
}

function sayReadCur(){
 if(RD&&RD.qs[RD.k])say(RD.qs[RD.k].s);
}

function toggleReadHelp(){
 if(!RD||!RD.qs[RD.k])return;
 RD.qs[RD.k].showHelp=!RD.qs[RD.k].showHelp;render();
}

function pickReadOpt(idx){
 if(!RD)return;
 const q=RD.qs[RD.k];
 if(!q||q.done)return;
 const opt=q.opts[idx];
 if(!opt)return;
 q.pick=idx;
 if(opt.ok){
  q.done=1;
  if(q.tries===0)RD.firstTry++;
  S.stars++;save();
  q.fb=`✅ ${PR[rnd(PR.length)]} +1 ⭐`;
  cvoice(clean(q.fb),1);
 }else{
  q.tries++;q.showHelp=true;beep(0);
  q.fb='💛 Nästan! Titta på de markerade nyckelorden i meningen och prova igen.';
 }
 render();
}

function nextRead(){
 RD.k++;
 if(RD.k>=RD.qs.length){
  RD.sum=dayInc()+weekInc('read');
  if(RD.firstTry===RD.qs.length){S.stars+=2;save();RD.bonus=1;burst();fanfare(1)}
 }
 render();
}

function readView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(RD.k>=RD.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla ${RD.qs.length} meningar klarade!</h2>${RD.sum||''}${RD.bonus?'<p>🎉 Alla på första försöket! +2 extra ⭐</p>':''}<button class='big' onclick='startRead()'>Läs fler meningar</button></div>`;
 const q=RD.qs[RD.k];
 const sentHtml=q.showHelp?highlightSentence(q.s,q.kw):esc(q.s);
 const cards=q.opts.map((o,i)=>{
  const cls=q.done&&o.ok?'r':(q.pick===i&&!o.ok?'w':'');
  return`<button class='rd-card ${cls}' onclick='pickReadOpt(${i})'>${sceneCardSvg(o)}</button>`;
 }).join('');
 return b+`<div class='bar'><i style='width:${RD.k/RD.qs.length*100}%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Läs meningen &amp; välj rätt bild</div>
  <div class='q' style='font-size:23px;line-height:1.45;margin:6px 0'>${sentHtml}</div>
  <div class='qtools'><button onclick='sayReadCur()'>🔊 Hjälp mig läsa</button><button onclick='toggleReadHelp()'>💡 ${q.showHelp?'Dölj nyckelord':'Läs-hjälp'}</button></div>
  ${q.showHelp&&q.tip?`<div class='how' style='margin-top:8px;padding:8px 10px'><p style='margin:0;font-size:16px'>🔎 ${esc(q.tip)}</p></div>`:''}
  <div style='margin-top:6px'>${cards}</div>
  ${q.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,q.done?'ok':'bad')}<p class='q' style='margin:0;font-size:19px'>${q.fb}</p></div>`:''}
  ${q.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextRead()'>Nästa mening →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.read={render:readView};

/* --- 1. PANGA BALLONGER --- */
function balloonsSvg(left){
 const cols=['#ef6f9a','#ffd166','#4caf7a','#4a90e2','#a066d3','#ff9f1c'];
 let s=`<svg viewBox='0 0 260 76' width='250' role='img' aria-label='${left} ballonger kvar'>`;
 for(let i=0;i<6;i++){
  const x=26+i*41;
  if(i<left){
   s+=`<path d='M${x} 44 Q${x+(i%2?4:-4)} 58 ${x} 72' stroke='#64748b' stroke-width='1.5' fill='none'/>`;
   s+=`<ellipse cx='${x}' cy='26' rx='15' ry='19' fill='${cols[i]}' stroke='rgba(0,0,0,.15)' stroke-width='1.5'/>`;
   s+=`<ellipse cx='${x-5}' cy='19' rx='3.5' ry='6' transform='rotate(-20 ${x-5} 19)' fill='#fff' opacity='.55'/>`;
   s+=`<polygon points='${x-3},45 ${x+3},45 ${x},49' fill='${cols[i]}'/>`;
  }else{
   s+=`<text x='${x}' y='34' font-size='22' text-anchor='middle'>💥</text>`;
  }
 }
 return s+'</svg>';
}

function startPop(mode){
 if(mode!==undefined){S.wmode=mode;save()}
 const dk='pop_'+(S.wmode||'all');
 PO={qs:drawDeck(dk,getWordPool(),5),k:0,ok:0,guessed:[],left:6,done:0,fb:null,showPic:true};
 view='pop';render();
}

function sayPopHint(){
 if(PO&&PO.qs[PO.k])say(PO.qs[PO.k].hint);
}

function togglePopPic(){
 if(!PO)return;
 PO.showPic=!PO.showPic;render();
}

function guessPop(ch){
 if(!PO||PO.done||PO.guessed.includes(ch))return;
 PO.guessed.push(ch);
 const q=PO.qs[PO.k];
 if(q.w.includes(ch)){
  beep(1);
  if([...q.w].every(c=>PO.guessed.includes(c))){
   PO.done=1;PO.ok++;
   const pts=PO.left>=4?2:1;
   S.stars+=pts;save();
   PO.fb=`✅ ${PR[rnd(PR.length)]} Ordet var ${q.w}! +${pts} ⭐`;
   cvoice(clean(PO.fb),1);
  }
 }else{
  PO.left=Math.max(0,PO.left-1);
  playPopSound();
  if(PO.left===0){
   PO.done=-1;
   PO.fb=`🎈 Hoppsan, alla ballonger flög iväg! Ordet var ${q.w}.`;
  }
 }
 render();
}

function nextPop(){
 PO.k++;PO.guessed=[];PO.left=6;PO.done=0;PO.fb=null;
 if(PO.k>=PO.qs.length){
  PO.sum=dayInc()+weekInc('pop');
  if(PO.ok===PO.qs.length){S.stars+=2;save();PO.bonus=1;burst();fanfare(1)}
 }
 render();
}

function popView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(PO.k>=PO.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Du räddade ${PO.ok} av ${PO.qs.length} ord!</h2>${PO.sum||''}${PO.bonus?'<p>🎉 Alla ord klarade! +2 extra ⭐</p>':''}<button class='big' onclick='startPop()'>Spela igen</button></div>`;
 const q=PO.qs[PO.k];
 const slots=[...q.w].map(c=>{const rev=PO.done||PO.guessed.includes(c);return`<div class='wslot ${rev?(PO.done===-1&&!PO.guessed.includes(c)?'filled':'right'):''}'>${rev?c:''}</div>`}).join('');
 const keys=AL.map(ch=>{const u=PO.guessed.includes(ch),vc=isVowel(ch)?'vow':'con';return`<button class='${vc} ${u?(q.w.includes(ch)?'hit':'miss'):''}' ${u?'disabled':''} onclick='guessPop("${ch}")'>${ch}</button>`}).join('');
 return b+`<div class='card' style='padding:10px 12px'>${wordModeBar('pop')}<div class='bar'><i style='width:${PO.k/PO.qs.length*100}%'></i></div></div><div class='card' style='text-align:center'>
  <div class='tag'>${q.cat}</div>
  <div class='q'>Gissa ordet innan ballongerna smäller!</div>
  <div class='qtools'><button onclick='sayPopHint()'>🔊 Ledtråd</button><button onclick='togglePopPic()'>🖼️ ${PO.showPic?'Dölj bild':'Visa bild'}</button></div>
  <div style='margin:6px 0'>${balloonsSvg(PO.left)}</div>
  ${PO.showPic||PO.done?`<div style='margin:4px 0'>${q.v}</div>`:''}
  <div class='wslots'>${slots}</div>
  ${!PO.done?`<div class='kb'>${keys}</div><div class='small' style='margin-top:6px'><span style='color:#be123c;font-weight:600'>● Röd = vokal</span> &nbsp; <span style='color:#1d4ed8;font-weight:600'>● Blå = konsonant</span></div>`:''}
  ${PO.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,PO.done===1?'ok':'bad')}<p class='q' style='margin:0'>${PO.fb}</p></div>`:''}
  ${PO.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextPop()'>Nästa ord →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.pop={render:popView};

/* --- 2. ORDPUSSEL --- */
function mkWordItem(item){
 let scr=shuf([...item.w]);
 if(scr.join('')===item.w&&item.w.length>1)scr.push(scr.shift());
 return{...item,tiles:scr,slots:Array(item.w.length).fill(null),tries:0,done:0,fb:null,showHow:false};
}

function startWord(mode){
 if(mode!==undefined){S.wmode=mode;save()}
 clearTimeout(WT);
 stopTgAudio();
 const dk='word_'+(S.wmode||'all');
 WO={qs:drawDeck(dk,getWordPool(),5).map(mkWordItem),k:0,firstTry:0};
 view='word';render();
 WT=setTimeout(()=>{if(view==='word'&&WO&&WO.qs[0]&&!S.mute)playWordVoice(WO.qs[0].w,.9)},250);
}

function sayWordCur(){
 clearTimeout(WT);
 if(WO&&WO.qs[WO.k])playWordVoice(WO.qs[WO.k].w,.88);
}

function toggleWordHow(){
 if(!WO||!WO.qs[WO.k])return;
 WO.qs[WO.k].showHow=!WO.qs[WO.k].showHow;render();
}

function pickWordTile(tIdx){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done||q.slots.includes(tIdx))return;
 const empty=q.slots.indexOf(null);
 if(empty===-1)return;
 q.slots[empty]=tIdx;q.fb=null;beep(1);
 if(!q.slots.includes(null)){
  if(q.slots.map(i=>q.tiles[i]).join('')===q.w){
   q.done=1;
   if(q.tries===0)WO.firstTry++;
   S.stars++;save();
   q.fb=`✅ ${PR[rnd(PR.length)]} ${q.w}! +1 ⭐`;
   cvoice(clean(q.fb),1);
  }else{
   q.tries++;beep(0);
   const rc=[...q.w].filter((c,i)=>q.tiles[q.slots[i]]===c).length;
   q.fb=rc>0
    ?`💛 Nästan! ${rc} av ${q.w.length} sitter rätt (grön kant). Tryck på de andra för att flytta dem!`
    :`💛 Inte riktigt! Tryck på “Ljuda ordet” och börja med "${q.w[0]}".`;
  }
 }
 render();
}

function unpickWordSlot(sIdx){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done||q.slots[sIdx]===null)return;
 q.slots[sIdx]=null;q.fb=null;render();
}

function clearWord(){
 if(!WO)return;
 const q=WO.qs[WO.k];
 if(!q||q.done)return;
 q.slots=Array(q.w.length).fill(null);q.fb=null;render();
}

function nextWord(){
 clearTimeout(WT);
 stopTgAudio();
 WO.k++;
 if(WO.k>=WO.qs.length){
  WO.sum=dayInc()+weekInc('word');
  if(WO.firstTry===WO.qs.length){S.stars+=2;save();WO.bonus=1;burst();fanfare(1)}
 }else{
  const nx=WO.qs[WO.k];
  WT=setTimeout(()=>{if(view==='word'&&WO&&!S.mute)playWordVoice(nx.w,.9)},250);
 }
 render();
}

function wordView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(WO.k>=WO.qs.length)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(180,'ok')}</div><h2>Alla ${WO.qs.length} ordpussel lösta!</h2>${WO.sum||''}${WO.bonus?'<p>🎉 Alla på första försöket! +2 extra ⭐</p>':''}<button class='big' onclick='startWord()'>Spela igen</button></div>`;
 const q=WO.qs[WO.k];
 const slots=q.slots.map((tIdx,sIdx)=>{const ch=tIdx!==null?q.tiles[tIdx]:'',vc=ch?(isVowel(ch)?'vow':'con'):'',ok=q.tries>0&&ch===q.w[sIdx],cls=q.done?'right':ch?(ok?`filled ${vc} hintok`:`filled ${vc}`):'';return`<button class='wslot ${cls}' onclick='unpickWordSlot(${sIdx})'>${ch}</button>`}).join('');
 const tiles=q.tiles.map((ch,tIdx)=>`<button class='wtile ${isVowel(ch)?'vow':'con'} ${q.slots.includes(tIdx)?'used':''}' onclick='pickWordTile(${tIdx})'>${ch}</button>`).join('');
 return b+`<div class='card' style='padding:10px 12px'>${wordModeBar('word')}<div class='bar'><i style='width:${WO.k/WO.qs.length*100}%'></i></div></div><div class='card' style='text-align:center'>
  <div class='tag'>${q.cat}</div>
  <div class='q'>Bygg ordet som bilden visar!</div>
  <div class='qtools'><button onclick='sayWordCur()'>🔊 Lyssna på ordet</button><button onclick='soundOutCurWord()'>🗣️ Ljuda ordet</button><button onclick='toggleWordHow()'>💡 ${q.showHow?'Dölj ledtråd':'Ledtråd'}</button></div>
  <div style='margin:8px 0'>${q.v}</div>
  <div class='wslots'>${slots}</div>
  ${!q.done?`<div class='wtiles'>${tiles}</div><div class='small' style='margin-top:6px'><span style='color:#be123c;font-weight:600'>● Röd = vokal</span> &nbsp; <span style='color:#1d4ed8;font-weight:600'>● Blå = konsonant</span></div><div style='margin-top:6px'><button class='small' style='padding:6px 12px;min-height:38px' onclick='clearWord()'>🔄 Rensa rutorna</button></div>`:''}
  ${q.fb?`<div style='display:flex;align-items:center;gap:8px;justify-content:center;margin-top:8px'>${avStage(76,q.done?'ok':'bad')}<p class='q' style='margin:0;font-size:19px'>${q.fb}</p></div>`:''}
  ${q.showHow?`<div class='how'><p>🔎 <b>Ledtråd:</b> ${q.hint} Ordet har <b>${q.w.length}</b> bokstäver och börjar på <b>${q.w[0]}</b> (${isVowel(q.w[0])?'vokal':'konsonant'}).</p></div>`:''}
  ${q.done?`<button class='big' style='width:100%;margin-top:10px' onclick='nextWord()'>Nästa ord →</button>`:''}
 </div>`;
}
CUSTOM_VIEWS.word={render:wordView};

/* --- 3. TUNGGYMPA (R-LJUDET) --- */
const TG_TRACKS=[
 {id:'moto',n:'🏍️ Motorcykel',icon:'🏍️',bg:'#eaf8f5',road:'#64748b',pts:[[32,130],[64,76],[104,132],[146,56],[186,128],[226,64],[268,118]]},
 {id:'rocket',n:'🚀 Raketbana',icon:'🚀',bg:'#1b2a4a',road:'#94a3b8',pts:[[34,142],[56,82],[108,42],[166,54],[144,108],[196,136],[252,82],[268,36]]},
 {id:'car',n:'🏎️ Racerbil',icon:'🏎️',bg:'#fef3c7',road:'#475569',pts:[[32,48],[88,48],[124,116],[176,116],[208,52],[268,52]]}
];

const TG_PAIRS=[
 {q:'Vilket ord börjar på R?',a:'RÄV',w:'VÄV',
  va:wordArt('rav','1F98A','transparent',`<svg viewBox='0 0 110 68' width='96'><polygon points='34,32 38,10 50,24' fill='#e66c2c'/><polygon points='76,32 72,10 60,24' fill='#e66c2c'/><polygon points='30,34 55,60 80,34 68,22 42,22' fill='#e66c2c'/><polygon points='30,34 55,60 44,38' fill='#fff'/><polygon points='80,34 55,60 66,38' fill='#fff'/><circle cx='46' cy='34' r='2.5' fill='#222'/><circle cx='64' cy='34' r='2.5' fill='#222'/></svg>`,96,68),
  vw:wordArt('vav','1F9F6','transparent',`<svg viewBox='0 0 110 68' width='96'><rect x='26' y='12' width='58' height='44' rx='6' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><path d='M26 24 H84 M26 36 H84 M26 48 H84' stroke='#ef6f9a' stroke-width='4'/><path d='M40 12 V56 M55 12 V56 M70 12 V56' stroke='#ffd166' stroke-width='3' opacity='.8'/></svg>`,96,68)},
 {q:'Vilket ord börjar på R?',a:'ROS',w:'LÅS',
  va:wordArt('ros','1F339','transparent',`<svg viewBox='0 0 110 68' width='96'><line x1='55' y1='34' x2='55' y2='62' stroke='#2e9e5b' stroke-width='4' stroke-linecap='round'/><ellipse cx='65' cy='48' rx='9' ry='4.5' transform='rotate(-25 65 48)' fill='#2e9e5b'/><circle cx='55' cy='24' r='15' fill='#e11d48'/><path d='M47 22 Q55 14 63 22 Q58 30 50 26' stroke='#fda4af' stroke-width='2.2' fill='none' stroke-linecap='round'/></svg>`,96,68),
  vw:wordArt('las','1F512','transparent',`<svg viewBox='0 0 110 68' width='96'><path d='M43 30 V20 A12 12 0 0 1 67 20 V30' fill='none' stroke='#64748b' stroke-width='5'/><rect x='37' y='28' width='36' height='28' rx='6' fill='#ffd166' stroke='#c98a00' stroke-width='2'/><circle cx='55' cy='40' r='3.5' fill='#4a3600'/><rect x='53.5' y='41' width='3' height='7' fill='#4a3600'/></svg>`,96,68)},
 {q:'Vilket ord börjar på R?',a:'RIS',w:'VIS',
  va:wordArt('ris','1F35A','transparent',`<svg viewBox='0 0 110 68' width='96'><path d='M30 34 H80 A25 22 0 0 1 30 34 Z' fill='#2f8f83'/><path d='M34 34 Q55 18 76 34 Z' fill='#fff'/><ellipse cx='48' cy='28' rx='3' ry='1.5' fill='#cbd5e1'/><ellipse cx='58' cy='26' rx='3' ry='1.5' fill='#cbd5e1'/><ellipse cx='64' cy='30' rx='3' ry='1.5' fill='#cbd5e1'/></svg>`,96,68),
  vw:wordArt('vis','1F989','transparent',`<svg viewBox='0 0 110 68' width='96'><circle cx='55' cy='36' r='22' fill='#ffd166' stroke='#c98a00' stroke-width='2'/><circle cx='48' cy='32' r='2.5' fill='#222'/><circle cx='62' cy='32' r='2.5' fill='#222'/><path d='M47 42 Q55 49 63 42' stroke='#222' stroke-width='2.5' fill='none' stroke-linecap='round'/></svg>`,96,68)}
];

const TG_SPRING=[
 {id:'trad',w:'TRÄD',say:'t-d-räd, träd',tip:'Säg ett snabbt D precis före R: t-d-räd!'},
 {id:'drake',w:'DRAKE',say:'d-d-rake, drake',tip:'Studsa lätt på D:et: d-d-rake!'},
 {id:'groda',w:'GRODA',say:'g-d-roda, groda',tip:'Låt tungan studsa bakom framtänderna: g-d-roda!'},
 {id:'brod',w:'BRÖD',say:'b-d-röd, bröd',tip:'Mjukt B och ett snabbt D: b-d-röd!'}
];

const TG_PADS=[
 {id:'tda',lbl:'tda – tda – tda'},
 {id:'bda',lbl:'bda – bda – bda'},
 {id:'pda',lbl:'pda – pda – pda'}
];

function playSynthTrill(dur=1.45){
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  const now=ctx.currentTime,car=ctx.createOscillator(),lfo=ctx.createOscillator(),lg=ctx.createGain(),flt=ctx.createBiquadFilter(),env=ctx.createGain();
  car.type='sawtooth';car.frequency.setValueAtTime(145,now);
  lfo.type='sine';lfo.frequency.setValueAtTime(28,now);
  lg.gain.setValueAtTime(38,now);
  flt.type='bandpass';flt.frequency.setValueAtTime(520,now);flt.Q.setValueAtTime(2.4,now);
  env.gain.setValueAtTime(0.001,now);
  env.gain.exponentialRampToValueAtTime(0.14,now+0.08);
  env.gain.setValueAtTime(0.14,now+dur-0.14);
  env.gain.exponentialRampToValueAtTime(0.001,now+dur);
  lfo.connect(lg);lg.connect(car.frequency);
  car.connect(flt);flt.connect(env);env.connect(ctx.destination);
  car.start(now);lfo.start(now);
  car.stop(now+dur+0.02);lfo.stop(now+dur+0.02);
 }catch(e){}
}

function playTongueClick(){
 stopTgAudio();
 try{
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  const ctx=new C();tgCtx=ctx;
  [0,0.28,0.56].forEach(off=>{
   const t=ctx.currentTime+off,o=ctx.createOscillator(),g=ctx.createGain();
   o.type='triangle';o.frequency.setValueAtTime(1150,t);o.frequency.exponentialRampToValueAtTime(420,t+0.055);
   g.gain.setValueAtTime(0.18,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.06);
   o.connect(g);g.connect(ctx.destination);
   o.start(t);o.stop(t+0.065);
  });
 }catch(e){}
}

function playWikiTrill(){
 playCustomTg('rullande_r',()=>{
  try{
   const a=new Audio('https://commons.wikimedia.org/wiki/Special:FilePath/Alveolar_trill.ogg');
   tgAudio=a;
   a.onerror=()=>playSynthTrill(1.5);
   const p=a.play();
   if(p&&p.catch)p.catch(()=>playSynthTrill(1.5));
  }catch(e){playSynthTrill(1.5)}
 });
}

function playSmackSound(){
 playCustomTg('hastsmack',playTongueClick);
}

function playMotorSound(){
 playCustomTg('motor',()=>playCustomTg('rullande_r',()=>playSynthTrill(1.8)));
}

function hitTgPad(i){
 if(!TG)return;
 TG.pads[i]=1;
 playCustomTg(TG_PADS[i].id,()=>playSynthTrill(.55));
 render();
}

function goTgStep(st){
 if(!TG)return;
 stopTgAudio();
 TG.step=st;
 beep(1);
 render();
}

function setTgTrack(i){
 if(!TG)return;
 TG.ti=i;TG.prog=0;TG.trackDone=false;render();
}

function sayPairCur(){
 if(!TG)return;
 const p=TG.pair;
 say(`${p.a.toLowerCase()} , eller , ${p.w.toLowerCase()} . ${p.q}`);
}

function pickTgPair(idx){
 if(!TG||!TG.pairOpts)return;
 const o=TG.pairOpts[idx];
 if(!o)return;
 TG.pairPick=o.w;
 beep(o.w===TG.pair.a?1:0);
 render();
}

function playSpringCur(){
 if(!TG)return;
 const sp=TG.spring;
 playCustomTg(sp.id,()=>speak(sp.say,1.18,.85));
}

function finishTongue(){
 stopTgAudio();
 TG.done=1;
 S.stars+=2;
 TG.sum=dayInc()+weekInc('tongue');
 save();
 burst();
 beep(1);
 render();
}

function startTongue(ti){
 stopTgAudio();
 ti=ti!==undefined?ti:(S.tgTi||0);
 S.tgTi=ti;save();
 TG={step:0,ti,pads:[0,0,0],prog:0,trackDone:false,dragging:false,pair:TG_PAIRS[rnd(TG_PAIRS.length)],pairPick:null,spring:TG_SPRING[rnd(TG_SPRING.length)],done:0};
 view='tongue';render();
}

function mouthGuideHtml(){
 const svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 124' width='220'><rect width='240' height='124' rx='18' fill='#eaf8f5'/><path d='M48 60 Q48 22 120 22 Q192 22 192 60 Q192 100 120 100 Q48 100 48 60 Z' fill='#f47280' stroke='#be123c' stroke-width='3'/><path d='M62 58 Q120 36 178 58 Q172 92 120 92 Q68 92 62 58 Z' fill='#881337'/><rect x='96' y='30' width='22' height='18' rx='4' fill='#fff'/><rect x='122' y='30' width='22' height='18' rx='4' fill='#fff'/><circle cx='120' cy='52' r='8' fill='#ffd166'/><path d='M86 88 Q120 64 154 88' fill='#fb7185'/><path d='M120 76 V58' stroke='#ffd166' stroke-width='3.5' stroke-linecap='round'/><polygon points='120,53 115,61 125,61' fill='#ffd166'/></svg>";
 const fb='data:image/svg+xml;utf8,'+encodeURIComponent(svg).replace(/'/g,'%27');
 return`<div style='width:100%;max-width:256px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:#fff;padding:6px;box-sizing:border-box;box-shadow:0 4px 12px rgba(0,0,0,.07)'><img src='https://commons.wikimedia.org/wiki/Special:FilePath/Voiced_alveolar_trill_articulation.svg?width=480' alt='Genomskärning som visar hur tungspetsen vibrerar mot tandvallen bakom övre framtänderna' style='width:100%;max-height:156px;object-fit:contain;display:block;margin:0 auto' onerror="this.onerror=null;this.src='${fb}'"></div>`;
}

function initTongue(){
 const svg=$('#tgsvg');
 if(!svg||!TG||TG.step!==2||TG.trackDone)return;
 svg.onpointerdown=e=>{
  e.preventDefault();
  const p=svgPt(e,'#tgsvg',300,170);
  if(!p)return;
  const tr=TG_TRACKS[TG.ti],cur=tr.pts[TG.prog];
  if(Math.hypot(p[0]-cur[0],p[1]-cur[1])<=36){TG.dragging=true;if(!S.mute)playMotorSound();return}
  const nx=TG.prog+1;
  if(nx<tr.pts.length&&Math.hypot(p[0]-tr.pts[nx][0],p[1]-tr.pts[nx][1])<=32){
   TG.dragging=true;if(!S.mute)playMotorSound();TG.prog=nx;
   if(TG.prog>=tr.pts.length-1){TG.trackDone=true;TG.dragging=false;beep(1)}
   render();
  }
 };
}

document.addEventListener('pointermove',e=>{
 if(view==='tongue'&&TG&&TG.dragging&&!TG.trackDone){
  const p=svgPt(e,'#tgsvg',300,170);
  if(!p)return;
  const veh=$('#tg-veh');
  if(veh)veh.setAttribute('transform',`translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`);
  const tr=TG_TRACKS[TG.ti],nx=TG.prog+1;
  if(nx<tr.pts.length&&Math.hypot(p[0]-tr.pts[nx][0],p[1]-tr.pts[nx][1])<=28){
   TG.prog=nx;
   if(TG.prog>=tr.pts.length-1){TG.trackDone=true;TG.dragging=false;beep(1)}
   render();
  }
 }
});

document.addEventListener('pointerup',()=>{
 if(view==='tongue'&&TG&&TG.dragging){TG.dragging=false;render()}
});

function tongueView(){
 const b=`<div class='nav'><button onclick='home()'>← Tillbaka</button></div>`;
 if(TG.done)return b+`<div class='card' style='text-align:center'><div class='stage'>${avStage(190,'ok')}</div><h2>Grymt bra tunggympa! +2 ⭐</h2>${TG.sum||''}<p class='small'>Fortsätt öva R-orden i spelen eller kör en runda till:</p>
  <div class='row' style='margin-top:8px'>
   <button class='big' onclick='startWord("r")'>🧩 Ordpussel med R</button>
   <button class='big' onclick='startPop("r")'>🎈 Panga R-ballonger</button>
  </div>
  <button style='width:100%;margin-top:8px' onclick='startTongue(${(TG.ti+1)%TG_TRACKS.length})'>🏍️ Kör tunggympa igen</button>
 </div>`;
 const pct=(TG.step/4)*100;
 if(TG.step===0){
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 1 av 4 • Tungans plats</div>
   <div class='q'>🐴 Hästsmack &amp; R-punkten</div>
   <div class='qtools'><button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button><button onclick='playSmackSound()'>🐴 Hästsmack-ljud</button></div>
   ${mouthGuideHtml()}
   <p style='font-size:17px;margin:6px 0'>Titta på genomskärningen: den <b>röda tungspetsen</b> lyfts upp mot lilla åsen (tandvallen) precis bakom övre framtänderna.<br>Gör hästsmack: <b>smack, smack, smack!</b></p>
   <button class='big' style='width:100%;margin-top:8px' onclick='goTgStep(1)'>✅ Vi hittade punkten! →</button>
  </div>`;
 }
 if(TG.step===1){
  const allTried=TG.pads.every(Boolean);
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 2 av 4 • Startmotorn</div>
   <div class='q'>🥁 Studsa igång tungspetsen!</div>
   <div class='qtools'><button onclick='playWikiTrill()'>🔊 Lyssna på rullande R</button></div>
   <p class='small' style='margin:6px 0'>Tryck på knapparna och säg ljudet snabbt 3 gånger med mjuk tunga. Ett snabbt D hjälper tungan att börja vibrera!</p>
   ${TG_PADS.map((p,i)=>`<button class='tg-pad ${TG.pads[i]?'done':''}' onclick='hitTgPad(${i})'>${TG.pads[i]?'✅':'🥁'} ${p.lbl}</button>`).join('')}
   <button class='big' style='width:100%;margin-top:10px;${allTried?'':'opacity:.85'}' onclick='goTgStep(2)'>${allTried?'🏍️ Motorn är varm! Till banan →':'Hoppa vidare till motorbanan →'}</button>
  </div>`;
 }
 if(TG.step===2){
  const tr=TG_TRACKS[TG.ti],pts=tr.pts;
  const donePts=pts.slice(0,TG.prog+1).map(p=>p[0]+','+p[1]).join(' ');
  const allPts=pts.map(p=>p[0]+','+p[1]).join(' ');
  const cur=pts[Math.min(TG.prog,pts.length-1)];
  return b+`<div class='bar'><i style='width:${pct}%'></i></div><div class='card' style='text-align:center'>
   <div class='tag'>Steg 3 av 4 • Motorbanan</div>
   <div class='q'>Brumma ”rrrrr” hela vägen i mål!</div>
   <div class='qtools'><button onclick='playMotorSound()'>🔊 Motorbrum</button><button onclick='playWikiTrill()'>🔊 Rullande R</button></div>
   <div class='row' style='margin:6px 0'>${TG_TRACKS.map((x,i)=>`<button style='padding:6px 4px;min-height:38px;font-size:15px;${TG.ti===i?'background:var(--acc);color:#fff':''}' onclick='setTgTrack(${i})'>${x.n}</button>`).join('')}</div>
   <div class='sketch' style='max-width:330px'><svg id='tgsvg' viewBox='0 0 300 170' width='100%' style='display:block;touch-action:none;user-select:none'>
    <rect width='300' height='170' rx='16' fill='${tr.bg}'/>
    <polyline points='${allPts}' fill='none' stroke='${tr.road}' stroke-width='18' stroke-linecap='round' stroke-linejoin='round' opacity='.35'/>
    <polyline points='${allPts}' fill='none' stroke='#fff' stroke-width='2.5' stroke-dasharray='7 6' stroke-linecap='round' stroke-linejoin='round'/>
    ${TG.prog>0?`<polyline points='${donePts}' fill='none' stroke='#ef6f9a' stroke-width='10' stroke-linecap='round' stroke-linejoin='round'/>`:''}
    ${pts.map((p,i)=>i===pts.length-1?`<text x='${p[0]}' y='${p[1]+7}' font-size='22' text-anchor='middle'>🏁</text>`:`<circle cx='${p[0]}' cy='${p[1]}' r='6' fill='${i<=TG.prog?'#2e9e5b':'#ffd166'}' stroke='#fff' stroke-width='1.5'/>`).join('')}
    <g id='tg-veh' transform='translate(${cur[0]},${cur[1]})'><circle r='18' fill='#ffd166' stroke='#fff' stroke-width='2.5'/><text y='7' font-size='21' text-anchor='middle'>${tr.icon}</text></g>
   </svg></div>
   <p class='small' style='margin:4px 0'>${TG.trackDone?'🎉 I mål! Vilket härligt motorljud!':'Sätt fingret på '+tr.icon+' och dra längs banan medan du låter som en motor!'}</p>
   <div class='row' style='margin-top:8px'>
    <button onclick='setTgTrack(${TG.ti})'>🔄 Kör igen</button>
    <button class='big' onclick='goTgStep(3)'>Sista steget →</button>
   </div>
  </div>`;
 }
 const p=TG.pair,sp=TG.spring;
 if(!TG.pairOpts)TG.pairOpts=shuf([{w:p.a,v:p.va},{w:p.w,v:p.vw}]);
 return b+`<div class='bar'><i style='width:75%'></i></div><div class='card' style='text-align:center'>
  <div class='tag'>Steg 4 av 4 • Ljud-detektiven</div>
  <div class='q'>${p.q}</div>
  <div class='qtools'><button onclick='sayPairCur()'>🔊 Lyssna på orden</button><button onclick='playWikiTrill()'>🔊 Rullande R</button></div>
  <div class='opts' style='margin-top:8px'>${TG.pairOpts.map((o,idx)=>{
   const cls=TG.pairPick?(o.w===p.a?'r':TG.pairPick===o.w?'w':''):'';
   return`<button class='tg-pair ${cls}' onclick='pickTgPair(${idx})'>${o.v}<span>${o.w}</span></button>`;
  }).join('')}</div>
  <div class='how' style='margin-top:12px'>
   <p style='margin:2px 0'><b>🗣️ Språngbräde-ordet:</b> Prova att säga</p>
   <div style='font-size:30px;font-weight:600;color:var(--acc);margin:4px 0'>${sp.w}</div>
   <p class='small' style='margin:4px 0'>${sp.tip}</p>
   <button class='small' style='padding:6px 12px;min-height:38px;background:var(--card)' onclick='playSpringCur()'>🔊 Lyssna på studsen</button>
  </div>
  <button class='big' style='width:100%;margin-top:10px' onclick='finishTongue()'>⭐ Klart! Vi övade tillsammans!</button>
 </div>`;
}
CUSTOM_VIEWS.tongue={render:tongueView,init:initTongue};

window.startRead=startRead;
window.sayReadCur=sayReadCur;
window.toggleReadHelp=toggleReadHelp;
window.pickReadOpt=pickReadOpt;
window.nextRead=nextRead;
window.startPop=startPop;
window.sayPopHint=sayPopHint;
window.togglePopPic=togglePopPic;
window.guessPop=guessPop;
window.nextPop=nextPop;
window.startWord=startWord;
window.sayWordCur=sayWordCur;
window.soundOutCurWord=soundOutCurWord;
window.toggleWordHow=toggleWordHow;
window.pickWordTile=pickWordTile;
window.unpickWordSlot=unpickWordSlot;
window.clearWord=clearWord;
window.nextWord=nextWord;
window.startTongue=startTongue;
window.playWikiTrill=playWikiTrill;
window.playSmackSound=playSmackSound;
window.goTgStep=goTgStep;
window.hitTgPad=hitTgPad;
window.setTgTrack=setTgTrack;
window.sayPairCur=sayPairCur;
window.pickTgPair=pickTgPair;
window.playSpringCur=playSpringCur;
window.finishTongue=finishTongue;
})();