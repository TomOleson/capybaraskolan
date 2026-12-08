const SV=[['häst','hest','hesst'],['skola','skåla','skolla'],['vänner','venner','vänerr'],['kanin','kannin','kaniin'],['fågel','fogel','fågell'],['sjö','schö','sjöo'],['tjej','kjej','tjeg'],['glass','glas','glasss'],['stjärna','sjärna','stjärnna'],['lekplats','lekplatz','leckplats']];

/* --- ENGELSKA: 48 GLOSOR MED BILDSTÖD & ENGELSKT UTTAL --- */
const EN=[
 ['röd','red','🎨 Färger','col:#ef4444','Börjar på R precis som svenska ”röd”!'],
 ['blå','blue','🎨 Färger','col:#3b82f6','Uttalas nästan som ”blo” på engelska.'],
 ['grön','green','🎨 Färger','col:#22c55e','Börjar på gr- precis som ”grön” (uttalas ”griin”).'],
 ['gul','yellow','🎨 Färger','col:#facc15','Tänk på en lysande gul sol – yellow!'],
 ['orange','orange','🎨 Färger','col:#fb923c','Stavas likadant som på svenska!'],
 ['rosa','pink','🎨 Färger','col:#f472b6','Kort och snärtigt ord: pink!'],
 ['svart','black','🎨 Färger','col:#1e293b','Tänk på en svart katt – black cat.'],
 ['vit','white','🎨 Färger','col:#ffffff','Börjar med wh- men uttalas ”wajt”.'],
 ['ett','one','🔢 Siffror','num:1','Stavas o-n-e men uttalas ”wann”.'],
 ['två','two','🔢 Siffror','num:2','Uttalas ”too” – två stycken!'],
 ['tre','three','🔢 Siffror','num:3','Börjar med th-ljudet: three.'],
 ['fyra','four','🔢 Siffror','num:4','Uttalas ”får” – fyra!'],
 ['fem','five','🔢 Siffror','num:5','High five! Fem fingrar på handen.'],
 ['sex','six','🔢 Siffror','num:6','Slutar på x: six!'],
 ['sju','seven','🔢 Siffror','num:7','Två stavelser: se-ven.'],
 ['tio','ten','🔢 Siffror','num:10','Tio fingrar och tio tår – ten!'],
 ['häst','horse','🐾 Djur','em:🐴','Börjar på h- precis som ”häst” – horse!'],
 ['katt','cat','🐾 Djur','em:🐱','Låter nästan precis som svenska ”katt”!'],
 ['hund','dog','🐾 Djur','em:🐶','Kort ord med tre bokstäver: d-o-g.'],
 ['fågel','bird','🐾 Djur','em:🐦','Tänk på Angry Birds – bird betyder fågel!'],
 ['fisk','fish','🐾 Djur','em:🐟','Börjar på fi- precis som ”fisk”.'],
 ['kanin','rabbit','🐾 Djur','em:🐰','Långa öron och hoppar fram – rabbit!'],
 ['gris','pig','🐾 Djur','em:🐷','Tänk på Peppa Pig (Greta Gris)!'],
 ['ko','cow','🐾 Djur','em:🐮','Säger mu – cow!'],
 ['groda','frog','🐾 Djur','em:🐸','Hoppar vid dammen – frog!'],
 ['björn','bear','🐾 Djur','em:🐻','Tänk på en nallebjörn – teddy bear!'],
 ['äpple','apple','🍎 Mat & dryck','em:🍎','Låter nästan som ”äpple” – apple!'],
 ['banan','banana','🍎 Mat & dryck','em:🍌','Samma ord som svenska, fast med ett extra -na på slutet: ba-na-na!'],
 ['vatten','water','🍎 Mat & dryck','em:💧','Börjar på w- och låter lite som ”vatten”.'],
 ['mjölk','milk','🍎 Mat & dryck','em:🥛','Låter nästan precis som ”mjölk” – milk!'],
 ['bröd','bread','🍎 Mat & dryck','em:🍞','Börjar på br- precis som ”bröd”.'],
 ['ost','cheese','🍎 Mat & dryck','em:🧀','”Say cheese!” säger man när man fotas!'],
 ['glass','ice cream','🍎 Mat & dryck','em:🍦','Betyder bokstavligen ”is-grädde” – ice cream!'],
 ['kaka','cake','🍎 Mat & dryck','em:🎂','Tänk på cupcake – cake betyder kaka eller tårta!'],
 ['öga','eye','👕 Kropp & kläder','em:👁️','Uttalas precis som bokstaven I (”aj”).'],
 ['näsa','nose','👕 Kropp & kläder','em:👃','Börjar på n- precis som ”näsa” – nose!'],
 ['mun','mouth','👕 Kropp & kläder','em:👄','Börjar på m- precis som ”mun” – mouth!'],
 ['hand','hand','👕 Kropp & kläder','em:✋','Stavas och låter nästan likadant som på svenska!'],
 ['sko','shoe','👕 Kropp & kläder','em:👟','Uttalas ”sjo” – en sko på foten!'],
 ['hatt','hat','👕 Kropp & kläder','em:🎩','Stavas nästan som svenska ”hatt”, bara ett t!'],
 ['tröja','sweater','👕 Kropp & kläder','em:🧥','En varm och skön tröja – sweater!'],
 ['bok','book','🏠 Vardag & fraser','em:📘','Två o i mitten: b-o-o-k.'],
 ['skola','school','🏠 Vardag & fraser','em:🏫','Börjar på sk-ljudet: school!'],
 ['vän','friend','🏠 Vardag & fraser','em:🤝','Best friends = bästa vänner!'],
 ['hus','house','🏠 Vardag & fraser','em:🏠','Stavas h-o-u-s-e och uttalas ”haus”.'],
 ['bil','car','🏠 Vardag & fraser','em:🚗','Kort ord med tre bokstäver: c-a-r.'],
 ['tack','thank you','🏠 Vardag & fraser','em:💛','Två ord tillsammans: thank you!'],
 ['hej','hello','🏠 Vardag & fraser','em:👋','Börjar på he- precis som ”hej” – hello!']
];

/* --- FRANSKA: 48 GLOSOR MED BILDSTÖD & FRANSKT UTTAL --- */
const FR=[
 ['röd','rouge','🎨 Färger','col:#ef4444','Uttalas ”rosj” – precis som sminket rouge!'],
 ['blå','bleu','🎨 Färger','col:#3b82f6','Uttalas ungefär som ”blö”.'],
 ['grön','vert','🎨 Färger','col:#22c55e','T-et på slutet är tyst, så det uttalas ”vär”.'],
 ['gul','jaune','🎨 Färger','col:#facc15','Uttalas ”sjån” – tänk på en gul sol!'],
 ['orange','orange','🎨 Färger','col:#fb923c','Stavas likadant som på svenska, uttalas ”årangsj”.'],
 ['rosa','rose','🎨 Färger','col:#f472b6','Uttalas ”rås” – som en rosa ros!'],
 ['svart','noir','🎨 Färger','col:#1e293b','Uttalas ”noar”.'],
 ['vit','blanc','🎨 Färger','col:#ffffff','Uttalas ”blang” – c-et på slutet hörs inte.'],
 ['ett','un','🔢 Siffror','num:1','Kort ord med två bokstäver: u-n!'],
 ['två','deux','🔢 Siffror','num:2','Uttalas ”dö” – x-et på slutet hörs inte.'],
 ['tre','trois','🔢 Siffror','num:3','Uttalas ”troa”.'],
 ['fyra','quatre','🔢 Siffror','num:4','Uttalas ”kattr”.'],
 ['fem','cinq','🔢 Siffror','num:5','Uttalas ”sänk” – fem fingrar!'],
 ['sex','six','🔢 Siffror','num:6','Stavas likadant som på svenska, uttalas ”sis”.'],
 ['sju','sept','🔢 Siffror','num:7','P-et är tyst, så det uttalas ”sätt”.'],
 ['tio','dix','🔢 Siffror','num:10','Uttalas ”dis” – tio tår!'],
 ['häst','cheval','🐾 Djur','em:🐴','Uttalas ”sjövall”.'],
 ['katt','chat','🐾 Djur','em:🐱','T-et på slutet är tyst, uttalas ”sja”!'],
 ['hund','chien','🐾 Djur','em:🐶','Uttalas ”sjiäng”.'],
 ['fågel','oiseau','🐾 Djur','em:🐦','Uttalas ”oaso” – alla vokaler på rad!'],
 ['fisk','poisson','🐾 Djur','em:🐟','Uttalas ”poassång”.'],
 ['kanin','lapin','🐾 Djur','em:🐰','Uttalas ”lapäng” – en söt kanin!'],
 ['gris','cochon','🐾 Djur','em:🐷','Uttalas ”kåsjång”.'],
 ['ko','vache','🐾 Djur','em:🐮','Uttalas ”vasj” – säger mu!'],
 ['groda','grenouille','🐾 Djur','em:🐸','Uttalas ”grönuj” – hoppar vid dammen!'],
 ['fjäril','papillon','🐾 Djur','em:🦋','Uttalas ”papijång”.'],
 ['äpple','pomme','🍎 Mat & dryck','em:🍎','Uttalas ”påmm”.'],
 ['banan','banane','🍎 Mat & dryck','em:🍌','Stavas nästan likadant som på svenska: ba-na-ne!'],
 ['vatten','eau','🍎 Mat & dryck','em:💧','Tre bokstäver e-a-u som uttalas bara ”å”!'],
 ['mjölk','lait','🍎 Mat & dryck','em:🥛','Uttalas ”lä”.'],
 ['bröd','pain','🍎 Mat & dryck','em:🍞','Uttalas ”päng” – som en nybakad baguette!'],
 ['ost','fromage','🍎 Mat & dryck','em:🧀','Uttalas ”fråmasj”.'],
 ['glass','glace','🍎 Mat & dryck','em:🍦','Låter nästan precis som svenska ”glass”!'],
 ['kaka','gâteau','🍎 Mat & dryck','em:🎂','Uttalas ”gatå” – kaka eller tårta!'],
 ['morfar / farfar','papi','👨‍👩‍👧 Familj & hälsningar','em:👴','Papi! Det vet du ju redan vad det betyder!'],
 ['mormor / farmor','mami','👨‍👩‍👧 Familj & hälsningar','em:👵','Mami! Världens bästa mormor!'],
 ['mamma','maman','👨‍👩‍👧 Familj & hälsningar','em:👩','Uttalas ”mamang”.'],
 ['pappa','papa','👨‍👩‍👧 Familj & hälsningar','em:👨','Stavas p-a-p-a och uttalas ”papa”!'],
 ['hej / god dag','bonjour','👨‍👩‍👧 Familj & hälsningar','em:👋','Uttalas ”bångsjor” – betyder god dag!'],
 ['tack','merci','👨‍👩‍👧 Familj & hälsningar','em:💛','Uttalas ”märsi”.'],
 ['hejdå','au revoir','👨‍👩‍👧 Familj & hälsningar','em:✨','Uttalas ”å rövoar” – på återseende!'],
 ['bok','livre','🏠 Vardag & skola','em:📘','Uttalas ”livr”.'],
 ['skola','école','🏠 Vardag & skola','em:🏫','Uttalas ”ekåll”.'],
 ['vän','ami','🏠 Vardag & skola','em:🤝','Uttalas ”ami” – en kompis!'],
 ['hus','maison','🏠 Vardag & skola','em:🏠','Uttalas ”mäsång”.'],
 ['bil','voiture','🏠 Vardag & skola','em:🚗','Uttalas ”voatyr”.'],
 ['sol','soleil','🏠 Vardag & skola','em:☀️','Uttalas ”såläj”.'],
 ['ja / nej','oui / non','🏠 Vardag & skola','em:👍','Uttalas ”oi” (ja) och ”nång” (nej)!']
];

function speakEn(txt){
 try{
  if(!window.speechSynthesis)return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(String(txt));
  u.lang='en-GB';u.rate=0.86;u.pitch=1.05;
  const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));
  const best=vs.find(v=>/enhanced|premium|natural|neural|daniel|serena|samantha|kate/i.test(v.name))||vs[0];
  if(best)u.voice=best;
  speechSynthesis.speak(u);
 }catch(e){}
}

function speakFr(txt){
 try{
  if(!window.speechSynthesis)return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(String(txt));
  u.lang='fr-FR';u.rate=0.86;u.pitch=1.05;
  const vs=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));
  const best=vs.find(v=>/enhanced|premium|natural|neural|thomas|amelie|audrey|aurelie/i.test(v.name))||vs[0];
  if(best)u.voice=best;
  speechSynthesis.speak(u);
 }catch(e){}
}

function langCardSvg(w){
 const cat=w[2],tag=w[3]||'';
 let art='';
 if(tag.startsWith('col:')){
  const c=tag.slice(4),stroke=c==='#ffffff'?'#94a3b8':'rgba(0,0,0,.18)';
  art=`<circle cx='120' cy='58' r='34' fill='${c}' stroke='${stroke}' stroke-width='3'/>
   <circle cx='108' cy='46' r='8' fill='#fff' opacity='${c==='#ffffff'?0:.45}'/>
   <circle cx='80' cy='76' r='10' fill='${c}' stroke='${stroke}' stroke-width='2'/>
   <circle cx='162' cy='40' r='8' fill='${c}' stroke='${stroke}' stroke-width='2'/>`;
 }else if(tag.startsWith('num:')){
  const n=parseInt(tag.slice(4),10);
  let dots='';
  for(let i=0;i<n;i++){const col=i%5,row=Math.floor(i/5);dots+=`<circle cx='${138+col*22}' cy='${46+row*24}' r='7.5' fill='#ef6f9a'/>`}
  art=`<rect x='34' y='24' width='76' height='68' rx='16' fill='#ffd166' stroke='#c98a00' stroke-width='2.5'/>
   <text x='72' y='71' font-size='40' font-weight='600' text-anchor='middle' fill='#4a3600'>${n}</text>${dots}`;
 }else{
  const em=tag.startsWith('em:')?tag.slice(3):'⭐';
  art=`<circle cx='130' cy='58' r='38' fill='#fff' stroke='var(--acc)' stroke-width='2.5'/>
   <text x='130' y='74' font-size='46' text-anchor='middle'>${em}</text>`;
 }
 return`<div style='margin:4px 0'><span style='display:inline-block;background:var(--soft);color:var(--acc);border-radius:12px;padding:3px 10px;font-size:14px;font-weight:600;margin-bottom:6px'>${cat}</span>
  <svg viewBox='0 0 260 112' width='240' style='display:block;margin:0 auto;background:var(--soft);border-radius:18px;border:2px solid rgba(47,143,131,.25)' role='img' aria-label='${esc(w[0])}'>${art}</svg></div>`;
}

/* --- GEMENSAM ORDBANK MED BILDSTÖD (SKRAPKORT, BALLONGER, ORDPUUSSEL) --- */
const WORD_BANK=[
 {w:'SOL',cat:'🌿 Natur & NO',hint:'Lyser och värmer jorden på dagen.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><circle cx='100' cy='46' r='22' fill='#ffd166' stroke='#f59e0b' stroke-width='2.5'/>${[0,45,90,135,180,225,270,315].map(d=>{const r=d*Math.PI/180;return`<line x1='${100+28*Math.cos(r)}' y1='${46+28*Math.sin(r)}' x2='${100+38*Math.cos(r)}' y2='${46+38*Math.sin(r)}' stroke='#f59e0b' stroke-width='3.5' stroke-linecap='round'/>`}).join('')}</svg>`},
 {w:'MÅNE',cat:'🌿 Natur & NO',hint:'Lyser på natthimlen tillsammans med stjärnorna.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#1b2a4a'/><circle cx='104' cy='46' r='24' fill='#ffd166'/><circle cx='116' cy='40' r='21' fill='#1b2a4a'/><circle cx='56' cy='26' r='2.5' fill='#fff'/><circle cx='152' cy='24' r='2' fill='#fff'/><circle cx='146' cy='68' r='2.5' fill='#fff'/></svg>`},
 {w:'RÄV',cat:'🌿 Natur & NO',hint:'Ett orange skogsdjur med spetsiga öron och yvig svans.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><polygon points='72,44 76,16 94,34' fill='#e66c2c'/><polygon points='128,44 124,16 106,34' fill='#e66c2c'/><polygon points='68,46 100,80 132,46 116,30 84,30' fill='#e66c2c'/><polygon points='68,46 100,80 86,52' fill='#fff'/><polygon points='132,46 100,80 114,52' fill='#fff'/><circle cx='88' cy='46' r='3' fill='#222'/><circle cx='112' cy='46' r='3' fill='#222'/><circle cx='100' cy='77' r='4.5' fill='#222'/></svg>`},
 {w:'FISK',cat:'🐾 Djur',hint:'Simmar i vattnet och viftar på fenorna.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><polygon points='132,46 164,26 164,66' fill='#ff9f1c'/><ellipse cx='96' cy='46' rx='42' ry='22' fill='#ff9f1c' stroke='#c96b00' stroke-width='2'/><circle cx='72' cy='41' r='4' fill='#222'/><circle cx='73.5' cy='39.5' r='1.5' fill='#fff'/><path d='M96 34 Q106 46 96 58' stroke='#fff' stroke-width='2.5' fill='none'/><circle cx='42' cy='32' r='4' fill='none' stroke='#3b82f6' stroke-width='2'/><circle cx='34' cy='20' r='3' fill='none' stroke='#3b82f6' stroke-width='2'/></svg>`},
 {w:'BÅT',cat:'🌍 Samhälle & SO',hint:'Seglar fram på sjön och havet.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><polygon points='100,14 100,56 64,56' fill='#fff' stroke='#cbd5e1' stroke-width='1.5'/><polygon points='104,20 104,56 132,56' fill='#ffd166'/><path d='M54 60 H146 L134 76 H66 Z' fill='#dc2626'/><path d='M0 76 Q50 68 100 76 T200 76 V92 H0 Z' fill='#3b82f6'/></svg>`},
 {w:'ÄPPLE',cat:'🌿 Natur & NO',hint:'En rund, krispig frukt som växer på träd.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><path d='M100 28 V16' stroke='#6b4428' stroke-width='4' stroke-linecap='round'/><ellipse cx='112' cy='18' rx='11' ry='5' transform='rotate(-20 112 18)' fill='#2e9e5b'/><circle cx='90' cy='52' r='24' fill='#ef4444'/><circle cx='110' cy='52' r='24' fill='#ef4444'/><ellipse cx='82' cy='43' rx='5' ry='9' transform='rotate(-20 82 43)' fill='#fca5a5' opacity='.7'/></svg>`},
 {w:'KATT',cat:'🐾 Djur',hint:'Säger mjau, har morrhår och gillar att jaga garnnystan.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='72,38 74,14 92,30' fill='#64748b'/><polygon points='128,38 126,14 108,30' fill='#64748b'/><circle cx='100' cy='52' r='28' fill='#64748b'/><circle cx='90' cy='47' r='3.5' fill='#222'/><circle cx='110' cy='47' r='3.5' fill='#222'/><polygon points='96,55 104,55 100,60' fill='#f4a6a0'/><path d='M60 52 H80 M60 58 H80 M120 52 H140 M120 58 H140' stroke='#fff' stroke-width='2' stroke-linecap='round'/></svg>`},
 {w:'HUND',cat:'🐾 Djur',hint:'Viftar på svansen och säger vov.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><ellipse cx='70' cy='48' rx='11' ry='22' transform='rotate(15 70 48)' fill='#784b22'/><ellipse cx='130' cy='48' rx='11' ry='22' transform='rotate(-15 130 48)' fill='#784b22'/><circle cx='100' cy='48' r='27' fill='#c69359'/><ellipse cx='100' cy='58' rx='15' ry='11' fill='#f7dfc2'/><circle cx='90' cy='42' r='3.5' fill='#222'/><circle cx='110' cy='42' r='3.5' fill='#222'/><ellipse cx='100' cy='54' rx='5' ry='3.5' fill='#222'/></svg>`},
 {w:'GRODA',cat:'🌿 Natur & NO',hint:'Grön hoppare vid dammen som börjar livet som grodyngel.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dcfce7'/><circle cx='82' cy='30' r='11' fill='#2e9e5b'/><circle cx='118' cy='30' r='11' fill='#2e9e5b'/><circle cx='82' cy='30' r='5' fill='#fff'/><circle cx='118' cy='30' r='5' fill='#fff'/><circle cx='82' cy='30' r='2.5' fill='#222'/><circle cx='118' cy='30' r='2.5' fill='#222'/><ellipse cx='100' cy='54' rx='34' ry='22' fill='#2e9e5b'/><path d='M82 58 Q100 70 118 58' stroke='#14302c' stroke-width='2.5' fill='none' stroke-linecap='round'/></svg>`},
 {w:'MOLN',cat:'🌿 Natur & NO',hint:'Svävar vitt på himlen och kan ge regn.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#bae6fd'/><circle cx='78' cy='52' r='18' fill='#fff'/><circle cx='100' cy='42' r='22' fill='#fff'/><circle cx='124' cy='52' r='18' fill='#fff'/><rect x='76' y='50' width='50' height='20' fill='#fff'/></svg>`},
 {w:'BUSS',cat:'🌍 Samhälle & SO',hint:'Ett stort fordon där många passagerare kan åka tillsammans.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><rect x='42' y='24' width='116' height='44' rx='10' fill='#facc15' stroke='#ca8a04' stroke-width='2'/><rect x='52' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='80' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='108' y='32' width='22' height='16' rx='3' fill='#bae6fd'/><rect x='136' y='32' width='14' height='24' rx='3' fill='#bae6fd'/><circle cx='68' cy='70' r='10' fill='#1e293b'/><circle cx='132' cy='70' r='10' fill='#1e293b'/></svg>`},
 {w:'TRÄD',cat:'🌿 Natur & NO',hint:'Har rötter i jorden, stam och gröna löv i kronan.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#e0f2fe'/><rect x='92' y='52' width='16' height='30' fill='#784b22'/><circle cx='82' cy='44' r='18' fill='#2e9e5b'/><circle cx='118' cy='44' r='18' fill='#2e9e5b'/><circle cx='100' cy='30' r='22' fill='#4caf7a'/></svg>`},
 {w:'DRAKE',cat:'📖 Sagor & Ord',hint:'Sprutar eld och flyger med stora gröna vingar.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><polygon points='84,42 52,18 64,52' fill='#2e9e5b'/><ellipse cx='104' cy='54' rx='28' ry='18' fill='#4caf7a' stroke='#1b5e36' stroke-width='2'/><circle cx='132' cy='40' r='15' fill='#4caf7a' stroke='#1b5e36' stroke-width='2'/><circle cx='136' cy='36' r='3' fill='#222'/><polygon points='148,40 174,32 164,42 176,48 148,46' fill='#ff9f1c'/><polygon points='148,41 164,38 160,44' fill='#ffd166'/></svg>`},
 {w:'BRÖD',cat:'📖 Vardag',hint:'Nybakat i ugnen som man brer smör och ost på.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef9c3'/><path d='M52 54 A48 28 0 0 1 148 54 V70 H52 Z' fill='#d97706' stroke='#78350f' stroke-width='2'/><path d='M78 36 L86 46 M100 33 L106 44 M120 36 L126 46' stroke='#fef3c7' stroke-width='3' stroke-linecap='round'/></svg>`},
 {w:'SVAMP',cat:'🌿 Natur & NO',hint:'Växer i skogen på hösten, den röda med vita prickar är giftig.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><rect x='90' y='46' width='20' height='32' rx='6' fill='#f8fafc' stroke='#cbd5e1' stroke-width='2'/><path d='M62 48 A38 32 0 0 1 138 48 Z' fill='#dc2626'/><circle cx='84' cy='34' r='4.5' fill='#fff'/><circle cx='104' cy='26' r='5' fill='#fff'/><circle cx='118' cy='38' r='4' fill='#fff'/></svg>`},
 {w:'BOK',cat:'📖 Vardag',hint:'Man läser i den för att upptäcka sagor och fakta.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#fef3c7'/><path d='M54 24 Q77 20 100 28 V72 Q77 64 54 68 Z' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><path d='M146 24 Q123 20 100 28 V72 Q123 64 146 68 Z' fill='#fff' stroke='#2f8f83' stroke-width='2.5'/><line x1='64' y1='38' x2='90' y2='40' stroke='#94a3b8' stroke-width='2.5'/><line x1='64' y1='48' x2='90' y2='50' stroke='#94a3b8' stroke-width='2.5'/><line x1='110' y1='40' x2='136' y2='38' stroke='#94a3b8' stroke-width='2.5'/><line x1='110' y1='50' x2='136' y2='48' stroke='#94a3b8' stroke-width='2.5'/></svg>`},
 {w:'HJUL',cat:'🌍 Samhälle & SO',hint:'Runt och snurrar på cyklar, bilar och vagnar.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#eaf8f5'/><circle cx='100' cy='46' r='30' fill='none' stroke='#1e293b' stroke-width='7'/><circle cx='100' cy='46' r='6' fill='#ef6f9a'/>${[0,45,90,135].map(d=>{const r=d*Math.PI/180;return`<line x1='${100-26*Math.cos(r)}' y1='${46-26*Math.sin(r)}' x2='${100+26*Math.cos(r)}' y2='${46+26*Math.sin(r)}' stroke='#64748b' stroke-width='2'/>`}).join('')}</svg>`},
 {w:'POLIS',cat:'🌍 Samhälle & SO',hint:'Hjälper till i samhället och ser till att lagar och trafikregler följs.',
  v:`<svg viewBox='0 0 200 92' width='190'><rect width='200' height='92' rx='14' fill='#dbeafe'/><path d='M100 14 L128 26 V48 C128 66 100 78 100 78 C100 78 72 66 72 48 V26 Z' fill='#1d4ed8' stroke='#ffd166' stroke-width='3'/><polygon points='100,30 104,41 116,41 106,48 110,59 100,52 90,59 94,48 84,41 96,41' fill='#ffd166'/></svg>`}
];

/* --- ILLUSTRERADE RESERVBILDER TILL NATURFOTONA --- */
const FB_SVG={
 hedgehog:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><defs><linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#bce3ff'/><stop offset='100%' stop-color='#ffffff'/></linearGradient></defs><rect width='280' height='140' fill='url(#g1)'/><path d='M0 84 Q80 68 160 84 T280 78 V140 H0 Z' fill='#ffffff'/><path d='M78 134 C78 96 198 96 198 134 Z' fill='#6b4428'/><ellipse cx='134' cy='114' rx='38' ry='22' fill='#7a4e2d'/><path d='M104 106 L111 92 L118 104 L125 90 L132 104 L139 90 L146 104 L153 92 L160 106' stroke='#3d2312' stroke-width='3.5' fill='none' stroke-linecap='round'/><circle cx='164' cy='117' r='14' fill='#e3b888'/><circle cx='176' cy='117' r='3.5' fill='#222'/><path d='M158 113 Q163 117 168 113' stroke='#222' stroke-width='2.2' fill='none'/><text x='194' y='92' font-family='sans-serif' font-size='16' font-weight='bold' fill='#2f8f83'>z Z z</text></svg>`,
 fox:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><defs><linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#cce7ff'/><stop offset='100%' stop-color='#f8fafc'/></linearGradient></defs><rect width='280' height='140' fill='url(#g2)'/><path d='M0 98 Q90 86 180 98 T280 92 V140 H0 Z' fill='#ffffff'/><path d='M96 96 Q62 78 66 106 Q74 118 100 108 Z' fill='#e66c2c'/><path d='M66 100 Q62 110 74 113 L78 103 Z' fill='#ffffff'/><ellipse cx='134' cy='94' rx='32' ry='18' fill='#e66c2c'/><polygon points='156,74 162,48 172,70' fill='#e66c2c'/><polygon points='172,74 182,48 184,72' fill='#e66c2c'/><circle cx='172' cy='78' r='18' fill='#e66c2c'/><path d='M172 78 L192 84 L172 92 Z' fill='#ffffff'/><circle cx='192' cy='84' r='3.5' fill='#222'/><circle cx='169' cy='74' r='3' fill='#222'/></svg>`,
 oak:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><rect width='280' height='140' fill='#eaf8f5'/><path d='M108 116 V86 Q76 86 80 68 Q68 56 86 44 Q90 26 108 36 Q126 26 130 44 Q148 56 136 68 Q140 86 108 86' fill='#4caf7a' stroke='#2b7a50' stroke-width='2.5'/><ellipse cx='188' cy='82' rx='17' ry='22' fill='#d49b5a' stroke='#784b22' stroke-width='2'/><path d='M170 68 Q188 54 206 68 L203 76 H173 Z' fill='#6b4428'/></svg>`,
 spruce:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><rect width='280' height='140' fill='#dff1ff'/><path d='M0 112 Q140 100 280 112 V140 H0 Z' fill='#ffffff'/><rect x='131' y='100' width='18' height='24' fill='#6b4428'/><polygon points='140,18 102,58 178,58' fill='#2e9e5b'/><polygon points='140,40 92,84 188,84' fill='#2b7a50'/><polygon points='140,64 82,108 198,108' fill='#2e9e5b'/></svg>`,
 butterfly:`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 280 140'><rect width='280' height='140' fill='#fef9e7'/><circle cx='48' cy='76' r='9' fill='#4caf7a'/><circle cx='64' cy='76' r='9' fill='#82e0ad'/><circle cx='80' cy='76' r='9' fill='#4caf7a'/><text x='104' y='82' font-family='sans-serif' font-size='22' font-weight='bold' fill='#23403b'>→</text><ellipse cx='144' cy='74' rx='13' ry='22' fill='#c69359'/><text x='172' y='82' font-family='sans-serif' font-size='22' font-weight='bold' fill='#23403b'>→</text><ellipse cx='214' cy='60' rx='14' ry='16' fill='#ff9f1c'/><ellipse cx='244' cy='60' rx='14' ry='16' fill='#ff9f1c'/><ellipse cx='216' cy='82' rx='11' ry='13' fill='#ef6f9a'/><ellipse cx='242' cy='82' rx='11' ry='13' fill='#ef6f9a'/><rect x='227' y='50' width='5' height='44' rx='2.5' fill='#4a2c18'/></svg>`
};

function factImg(url,alt,fbKey){
 return`<div style="width:100%;max-width:290px;height:146px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:var(--soft);box-shadow:0 4px 12px rgba(0,0,0,.08)"><img src="${url}" alt="${alt}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,'+encodeURIComponent(FB_SVG.${fbKey})"></div>`;
}
function factSvg(inner,bg='#eaf8f5'){
 return`<div style="width:100%;max-width:290px;margin:6px auto;border-radius:18px;overflow:hidden;border:2.5px solid var(--acc);background:${bg};box-shadow:0 4px 12px rgba(0,0,0,.08)"><svg viewBox="0 0 280 136" width="100%" style="display:block">${inner}</svg></div>`;
}

const NO_BANK=[
 {q:'Vad gör igelkotten på vintern när det blir kallt och snö?',a:'Sover vintersömn (dvala)',w:['Flyger till Afrika','Simmar under isen','Bygger bo i trädtoppen'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Erinaceus_europaeus_LC0119.jpg?width=480','Igelkott i naturen','hedgehog'),
  hint:'Det är svårt att hitta maskar och insekter under snön, så igelkotten sparar energi.',tx:'Igelkotten äter upp sig på hösten och sover vintersömn (dvala) under löv och ris hela vintern.',tip:'Prata om vilka andra svenska djur som sover på vintern, t.ex. björn, groda och fladdermus.'},
 {q:'Vilket av de här djuren är vaket och letar mat i snön på vintern?',a:'Räven',w:['Grodan','Igelkotten','Björnen'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Vulpes_vulpes_laying_in_snow.jpg?width=480','Räv i snön','fox'),
  hint:'Det här djuret har tjock röd päls och hör möss som piper under snön.',tx:'Räven sover inte vintersömn utan har tjock vinterpäls och jagar sorkar och möss i snön.',tip:'Titta efter djurspår i snön nästa gång ni är ute – räv, hare och fåglar lämnar tydliga spår.'},
 {q:'Du släpper en tung sten och en träpinne i vatten. Vad händer?',a:'Stenen sjunker och pinnen flyter',w:['Båda flyter','Båda sjunker','Stenen flyter och pinnen sjunker'],
  v:factSvg(`<defs><linearGradient id='wt' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#7dd3fc' stop-opacity='.75'/><stop offset='100%' stop-color='#0284c7' stop-opacity='.85'/></linearGradient></defs><rect x='24' y='44' width='232' height='78' rx='12' fill='url(#wt)' stroke='#0369a1' stroke-width='2'/><path d='M26 46 Q65 40 105 46 T185 46 T254 46' stroke='#fff' stroke-width='2.5' fill='none'/><rect x='58' y='37' width='74' height='14' rx='7' fill='#9e6534' stroke='#5c3a21' stroke-width='1.8'/><path d='M68 42 H118 M76 47 H106' stroke='#c99359' stroke-width='1.5' stroke-linecap='round'/><ellipse cx='192' cy='106' rx='24' ry='13' fill='#64748b' stroke='#334155' stroke-width='2'/><ellipse cx='186' cy='102' rx='8' ry='4' fill='#94a3b8'/><circle cx='198' cy='84' r='3' fill='none' stroke='#fff' stroke-width='1.5'/><circle cx='206' cy='68' r='4' fill='none' stroke='#fff' stroke-width='1.5'/>`),
  hint:'Tänk på vad båtar och stockar i älven är gjorda av.',tx:'Trä är lättare än vatten och flyter på ytan, medan en kompakt sten är tyngre och sjunker till botten.',tip:'Testa gärna i diskhon eller badkaret med en sked, en kork, en legobit och en sten.'},
 {q:'Vilket föremål fastnar på magneten?',a:'Järnspiken',w:['Suddgummit','Träklossen','Legobiten i plast'],
  v:factSvg(`<path d='M48 34 H88 A34 34 0 0 1 88 102 H48 V82 H85 A14 14 0 0 0 85 54 H48 Z' fill='#dc2626' stroke='#991b1b' stroke-width='2'/><rect x='38' y='34' width='16' height='20' rx='2' fill='#e2e8f0' stroke='#64748b' stroke-width='1.5'/><rect x='38' y='82' width='16' height='20' rx='2' fill='#e2e8f0' stroke='#64748b' stroke-width='1.5'/><path d='M132 34 Q142 44 132 54 M144 30 Q156 44 144 58' stroke='#2f8f83' stroke-width='2.2' fill='none' stroke-linecap='round'/><line x1='164' y1='44' x2='228' y2='44' stroke='#64748b' stroke-width='6' stroke-linecap='round'/><polygon points='156,44 166,37 166,51' fill='#475569'/><rect x='226' y='37' width='6' height='14' rx='2' fill='#475569'/><rect x='166' y='78' width='54' height='24' rx='6' fill='#f4a6a0' stroke='#be185d' stroke-width='1.5'/><rect x='194' y='78' width='26' height='24' rx='4' fill='#60a5fa'/>`),
  hint:'Magneter drar bara till sig vissa metaller.',tx:'Magneter drar till sig föremål av järn och stål (som spikar och gem), men inte trä, plast eller gummi.',tip:'Gå på magnetjakt med en kylskåpsmagnet i köket och se vad den fastnar på!'},
 {q:'Vad händer med en isbit när den blir varm i solen?',a:'Den smälter till vatten',w:['Den blir till sten','Den fryser till mer is','Den blir till jord'],
  v:factSvg(`<circle cx='48' cy='40' r='22' fill='#ffd166' opacity='.4'/><circle cx='48' cy='40' r='15' fill='#fbbf24'/><path d='M48 16 V8 M48 72 V64 M24 40 H16 M80 40 H72 M31 23 L25 17 M65 57 L71 63 M65 23 L71 17 M31 57 L25 63' stroke='#f59e0b' stroke-width='3' stroke-linecap='round'/><rect x='98' y='44' width='44' height='44' rx='10' fill='#a5f3fc' stroke='#0891b2' stroke-width='2.5'/><path d='M108 54 L118 64 M108 66 L114 72' stroke='#fff' stroke-width='3' stroke-linecap='round'/><ellipse cx='120' cy='92' rx='28' ry='6' fill='#38bdf8' opacity='.5'/><text x='166' y='74' font-size='28' font-weight='600' fill='#23403b'>→</text><path d='M224 40 Q244 68 244 82 A20 20 0 0 1 204 82 Q204 68 224 40 Z' fill='#38bdf8' stroke='#0284c7' stroke-width='2'/><ellipse cx='217' cy='76' rx='4' ry='8' transform='rotate(-15 217 76)' fill='#fff' opacity='.7'/>`),
  hint:'Is är fruset vatten.',tx:'När is värms upp över 0 grader smälter den och blir flytande vatten igen.',tip:'Prata om vattnets tre former: fast (is), flytande (vatten) och gas (vattenånga).'},
 {q:'Vilket sinne använder du för att känna om mjölken luktar surt?',a:'Luktsinnet',w:['Hörseln','Känseln','Synen'],
  v:factSvg(`<rect x='72' y='38' width='44' height='74' rx='6' fill='#fff' stroke='#3b82f6' stroke-width='2.5'/><polygon points='72,38 94,20 116,38' fill='#3b82f6'/><rect x='80' y='56' width='28' height='22' rx='4' fill='#dbeafe'/><path d='M128 54 Q144 44 154 58 Q162 68 174 58' stroke='#4caf7a' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M128 72 Q144 62 154 76 Q162 86 174 76' stroke='#84cc16' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M206 32 Q190 74 212 86 Q226 88 222 74' stroke='#d99b66' stroke-width='5' fill='none' stroke-linecap='round'/>`),
  hint:'Det sinne som sitter i näsan.',tx:'Med näsan och luktsinnet kan vi känna både goda dofter och varningslukter som gammal mat eller rök.',tip:'Räkna upp kroppens fem sinnen tillsammans: syn, hörsel, lukt, smak och känsel.'},
 {q:'Vilket träd kommer det här bladet och ekollonet ifrån?',a:'Eken',w:['Granen','Björken','Tallen'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Quercus_robur_acorns.jpg?width=480','Ekblad och ekollon','oak'),
  hint:'Trädet har ett kort namn på två bokstäver och frukten heter ekollon.',tx:'Eken har vågiga, flikiga blad och frukter som kallas ekollon. Ekar kan bli över 500 år gamla!',tip:'Jämför ekens blad med björkens små sågtandade löv och granens barr.'},
 {q:'Varför är granen grön även mitt i vintern?',a:'Den tappar inte sina barr',w:['Den målas grön','Den har inga rötter','Den växer bara inomhus'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Picea_abies_shoot.jpg?width=480','Grangren med gröna barr','spruce'),
  hint:'Titta på vad granen har i stället för tunna löv.',tx:'Gran och tall är barrträd. Barren har ett vaxlager som tål kyla, så trädet behöver inte fälla dem på hösten.',tip:'Lärken är ett spännande undantag – ett barrträd som faktiskt tappar sina barr på vintern!'},
 {q:'Vad snurrar jorden runt på ett helt år?',a:'Solen',w:['Månen','Mars','Polstjärnan'],
  v:factSvg(`<circle cx='104' cy='68' r='30' fill='#ffd166' opacity='.28'/><circle cx='104' cy='68' r='22' fill='#fbbf24'/><ellipse cx='140' cy='68' rx='106' ry='40' fill='none' stroke='#94a3b8' stroke-width='2' stroke-dasharray='5 5'/><circle cx='226' cy='68' r='15' fill='#3b82f6'/><path d='M218 60 Q228 63 224 73 Q232 76 235 67' stroke='#4caf7a' stroke-width='5' fill='none' stroke-linecap='round'/><circle cx='34' cy='24' r='2' fill='#fff'/><circle cx='248' cy='26' r='2.5' fill='#fff'/><circle cx='254' cy='112' r='2' fill='#fff'/>`,'#0f172a'),
  hint:'Den lyser och värmer oss på dagen.',tx:'Det tar ett helt år (365 dagar) för planeten jorden att åka ett varv runt solen.',tip:'Passa på att koppla till födelsedagar: varje gång hon fyller år har jorden åkt ett varv till runt solen!'},
 {q:'Varför blir det dag och natt på jorden?',a:'Jorden snurrar runt sig själv',w:['Solen släcks på kvällen','Månen täcker hela solen','Molnen stänger av ljuset'],
  v:factSvg(`<circle cx='42' cy='68' r='26' fill='#ffd166' opacity='.35'/><circle cx='42' cy='68' r='19' fill='#fbbf24'/><path d='M72 48 H96 M72 68 H100 M72 88 H96' stroke='#fde047' stroke-width='2.5' stroke-linecap='round'/><circle cx='168' cy='68' r='34' fill='#1e3a8a'/><path d='M168 34 A34 34 0 0 0 168 102 Z' fill='#60a5fa'/><path d='M148 56 Q158 60 154 74' stroke='#4caf7a' stroke-width='7' fill='none' stroke-linecap='round'/><path d='M146 24 Q168 16 190 24' stroke='#fff' stroke-width='2.2' fill='none' stroke-linecap='round'/><polygon points='193,25 186,20 187,28' fill='#fff'/><circle cx='236' cy='34' r='2' fill='#fff'/><circle cx='248' cy='94' r='2.5' fill='#fff'/>`,'#0f172a'),
  hint:'Solen lyser hela tiden, men bara på halva jordklotet åt gången.',tx:'Jorden snurrar ett varv runt sig själv på 24 timmar (ett dygn). När vår sida är vänd mot solen är det dag.',tip:'Lys med en ficklampa på en boll i ett mörkt rum för att visa hur dag och natt fungerar.'},
 {q:'Var ska en gammal dagstidning slängas?',a:'I pappersåtervinningen',w:['I glasinsamlingen','I matavfallet','I naturen'],
  v:factSvg(`<rect x='52' y='30' width='80' height='76' rx='6' fill='#fff' stroke='#64748b' stroke-width='2.5'/><rect x='62' y='40' width='60' height='12' rx='2' fill='#cbd5e1'/><line x1='62' y1='62' x2='122' y2='62' stroke='#64748b' stroke-width='3'/><line x1='62' y1='74' x2='122' y2='74' stroke='#94a3b8' stroke-width='2.5'/><line x1='62' y1='86' x2='104' y2='86' stroke='#94a3b8' stroke-width='2.5'/><circle cx='194' cy='68' r='32' fill='#2e9e5b' stroke='#1b5e36' stroke-width='2.5'/><text x='194' y='79' font-size='34' text-anchor='middle' fill='#fff'>♻</text>`),
  hint:'Tidningen är gjord av papper.',tx:'Gamla tidningar läggs i pappersåtervinningen och kan bli nytt papper upp till sju gånger!',tip:'Låt henne hjälpa till att sortera en förpackning eller tidning hemma i dag.'},
 {q:'Vad blir en fjärilslarv efter att den har legat i sin puppa?',a:'En fjäril',w:['En groda','En nyckelpiga','En daggmask'],
  v:factImg('https://commons.wikimedia.org/wiki/Special:FilePath/Papilio_machaon_01.jpg?width=480','Färdig fjäril på blomma','butterfly'),
  hint:'Den får stora färgglada vingar och kan flyga mellan blommorna.',tx:'Fjärilen har fyra stadier: ägg, larv, puppa och färdig fjäril. Inne i puppan förvandlas hela kroppen.',tip:'Jämför med grodan som också byter skepnad – från grodyngel i vattnet till groda på land.'},
 {q:'Vilken del av blomman suger upp vatten och näring ur jorden?',a:'Rötterna',w:['Kronbladen','Fröet','Barkbiten'],
  v:factSvg(`<rect width='280' height='82' fill='#e0f2fe'/><rect y='82' width='280' height='54' fill='#7c4d2b'/><line x1='140' y1='34' x2='140' y2='84' stroke='#2e9e5b' stroke-width='5' stroke-linecap='round'/><ellipse cx='126' cy='62' rx='12' ry='6' transform='rotate(-25 126 62)' fill='#4caf7a'/><ellipse cx='154' cy='56' rx='12' ry='6' transform='rotate(25 154 56)' fill='#4caf7a'/><circle cx='140' cy='28' r='14' fill='#ef6f9a'/><circle cx='140' cy='28' r='6' fill='#ffd166'/><path d='M140 84 Q124 102 108 118 M140 84 V124 M140 84 Q156 102 172 118 M132 96 L118 102 M148 98 L162 106' stroke='#f5deb3' stroke-width='3' fill='none' stroke-linecap='round'/><circle cx='116' cy='112' r='3' fill='#38bdf8'/><circle cx='164' cy='114' r='3' fill='#38bdf8'/>`),
  hint:'De växer nere i mörkret under marken och håller också fast växten.',tx:'Rötterna fungerar som sugrör nere i jorden och dricker upp vatten och näring till hela växten.',tip:'Kolla på rötterna nästa gång ni rensar ogräs eller planterar om en krukväxt.'},
 {q:'Vad består molnen på himlen av?',a:'Små vattendroppar och iskristaller',w:['Sockervadd och rök','Vit ull från får','Bara damm från vägarna'],
  v:factSvg(`<rect width='280' height='108' fill='#bae6fd'/><rect y='108' width='280' height='28' fill='#0284c7'/><circle cx='106' cy='54' r='22' fill='#fff'/><circle cx='134' cy='42' r='28' fill='#fff'/><circle cx='166' cy='52' r='24' fill='#fff'/><rect x='102' y='52' width='68' height='24' fill='#fff'/><path d='M116 84 L112 96 M136 86 L132 98 M156 84 L152 96' stroke='#0284c7' stroke-width='2.5' stroke-linecap='round'/>`),
  hint:'När vattnet i molnen blir för tungt faller det ner som regn eller snö.',tx:'Solen värmer hav och sjöar så att vatten avdunstar upp i luften. Högt uppe kyls det ner och bildar moln av pyttesmå vattendroppar.',tip:'Titta på ångan från en kastrull med kokande vatten – det är precis samma sak i miniformat!'}
];

const SO_BANK=[
 {q:'Vad betyder det här blå vägmärket?',a:'Övergångsställe',w:['Cykelbana','Stopplikt','Lekplats'],
  v:factSvg(`<rect x='94' y='14' width='92' height='108' rx='10' fill='#1d4ed8' stroke='#fff' stroke-width='4'/><polygon points='140,24 104,110 176,110' fill='#fff'/><rect x='114' y='102' width='10' height='6' fill='#1e293b'/><rect x='135' y='102' width='10' height='6' fill='#1e293b'/><rect x='156' y='102' width='10' height='6' fill='#1e293b'/><circle cx='140' cy='52' r='6.5' fill='#1e293b'/><path d='M140 60 V78 L130 96 M140 78 L150 96 M128 67 L152 67' stroke='#1e293b' stroke-width='5' stroke-linecap='round' fill='none'/>`),
  hint:'Här får gående gå över gatan på vita ränder.',tx:'Skylten visar ett övergångsställe (ofta kallad Herr Gårman). Bilar ska sakta ner och släppa förbi gående.',tip:'Påminn om att alltid titta åt båda hållen och ha ögonkontakt med bilföraren innan man går över.'},
 {q:'Vad måste alla bilar och cyklar göra vid den här röda skylten?',a:'Stanna helt',w:['Köra extra fort','Tuta tre gånger','Svänga vänster'],
  v:factSvg(`<polygon points='118,16 162,16 192,46 192,90 162,120 118,120 88,90 88,46' fill='#dc2626' stroke='#fff' stroke-width='4.5'/><text x='140' y='78' font-size='28' font-weight='600' text-anchor='middle' fill='#fff'>STOP</text>`),
  hint:'Det står ett tydligt ord mitt på skylten.',tx:'Stoppskylten betyder stopplikt – alla fordon måste stanna helt innan de kör vidare, även om vägen ser tom ut.',tip:'Skylten har åtta kanter så att man ska känna igen den även om den är täckt av snö!'},
 {q:'Vad varnar det här trekantiga vägmärket för?',a:'Varning för barn',w:['Varning för älg','Gång- och cykelbana','Skidbacke'],
  v:factSvg(`<polygon points='140,14 82,118 198,118' fill='#facc15' stroke='#dc2626' stroke-width='8' stroke-linejoin='round'/><circle cx='130' cy='66' r='5.5' fill='#1e293b'/><path d='M130 73 V92 L121 108 M130 92 L139 108 M120 80 L141 79' stroke='#1e293b' stroke-width='4.5' stroke-linecap='round' fill='none'/><circle cx='153' cy='73' r='4.8' fill='#1e293b'/><path d='M153 79 V95 L147 108 M153 95 L159 108' stroke='#1e293b' stroke-width='4' stroke-linecap='round' fill='none'/>`),
  hint:'Skylten sitter ofta nära skolor och lekplatser.',tx:'Trekantiga skyltar med röd kant är varningsmärken. Den här varnar bilister för att barn kan springa ut i vägen.',tip:'Titta efter vilka varningsskyltar ni ser på vägen till skolan.'},
 {q:'Vem är den här runda blå skylten till för?',a:'Cyklar',w:['Lastbilar','Bussar','Tåg'],
  v:factSvg(`<circle cx='140' cy='68' r='52' fill='#1d4ed8' stroke='#fff' stroke-width='4.5'/><circle cx='118' cy='80' r='14' fill='none' stroke='#fff' stroke-width='3.5'/><circle cx='162' cy='80' r='14' fill='none' stroke='#fff' stroke-width='3.5'/><path d='M118 80 L136 58 H152 L162 80 M136 58 L142 80 H118 M150 52 H158 M132 52 H140' stroke='#fff' stroke-width='3.5' stroke-linecap='round' fill='none'/>`),
  hint:'Titta på symbolen med två hjul mitt i skylten.',tx:'Runda blå skyltar är påbudsmärken som visar vad man ska göra – den här betyder cykelbana.',tip:'Prata om vikten av cykelhjälm och att cykla på rätt sida av cykelbanan.'},
 {q:'Vilket nummer ringer man om det har hänt en allvarlig olycka eller om det brinner?',a:'112',w:['999','114','100'],
  v:factSvg(`<rect x='74' y='22' width='132' height='92' rx='20' fill='#dc2626' stroke='#991b1b' stroke-width='3'/><circle cx='140' cy='16' r='8' fill='#38bdf8'/><text x='140' y='82' font-size='46' font-weight='600' text-anchor='middle' fill='#fff'>112</text>`),
  hint:'Ett kort nummer med tre siffror som börjar på 1.',tx:'112 är nödnumret i hela Sverige och Europa. Man kan ringa 112 gratis även från en låst mobiltelefon.',tip:'Öva gärna på vad man ska berätta när man ringer 112: vad som hänt, var man är och vad man heter.'},
 {q:'Varför är det så viktigt att ha reflex när det är mörkt ute?',a:'Bilförare ser dig mycket tidigare',w:['Man springer snabbare','Reflexen värmer jackan','Den lyser som en ficklampa'],
  v:factSvg(`<polygon points='34,76 208,34 208,110' fill='#fef08a' opacity='.32'/><rect x='24' y='64' width='22' height='24' rx='6' fill='#ef4444'/><circle cx='46' cy='70' r='4' fill='#fef08a'/><circle cx='46' cy='82' r='4' fill='#fef08a'/><polygon points='208,42 214,58 232,58 218,68 223,84 208,74 193,84 198,68 184,58 202,58' fill='#facc15' stroke='#fff' stroke-width='2.5'/>`,'#0f172a'),
  hint:'Bilens strålkastare studsar tillbaka mot reflexen.',tx:'Utan reflex ser en bilförare dig först på 25 meters håll, men med reflex syns du redan på 125 meters håll!',tip:'Reflexen syns bäst när den hänger långt ner och rör sig när man går.'},
 {q:'På kompassen pekar N mot norr uppåt. Vilket väderstreck ligger rakt neråt?',a:'Söder',w:['Öster','Väster','Nordost'],
  v:factSvg(`<circle cx='140' cy='68' r='50' fill='#fff' stroke='#2f8f83' stroke-width='4'/><polygon points='140,26 131,68 149,68' fill='#dc2626'/><polygon points='140,110 131,68 149,68' fill='#64748b'/><circle cx='140' cy='68' r='6' fill='#ffd166' stroke='#23403b' stroke-width='2'/><text x='140' y='15' font-size='14' font-weight='600' text-anchor='middle' fill='#23403b'>N</text><text x='204' y='73' font-size='14' font-weight='600' text-anchor='middle' fill='#23403b'>Ö</text><text x='76' y='73' font-size='14' font-weight='600' text-anchor='middle' fill='#23403b'>V</text><text x='140' y='133' font-size='16' font-weight='600' text-anchor='middle' fill='#ef6f9a'>?</text>`),
  hint:'Motsatsen till norr.',tx:'De fyra väderstrecken är norr (upp), söder (ner), öster (höger) och väster (vänster).',tip:'Minnesramsa: "Never Eat Soggy Waffles" på engelska, eller på svenska: Norr, Öster, Söder, Väster medsols.'},
 {q:'Vilket grannland ligger väster om Sverige, åt vänster på kartan?',a:'Norge',w:['Finland','Danmark','Tyskland'],
  v:factSvg(`<path d='M86 112 L94 60 L134 18 L144 30 L114 68 L108 108 Z' fill='#fde68a' stroke='#64748b' stroke-width='2'/><path d='M114 68 L144 30 L164 42 L146 118 L116 120 Z' fill='#4caf7a' stroke='#2b7a50' stroke-width='2'/><path d='M164 42 L192 48 L196 96 L166 102 Z' fill='#e9d5ff' stroke='#7e22ce' stroke-width='1.5'/><text x='98' y='92' font-size='18' font-weight='600' text-anchor='middle' fill='#1e293b'>?</text><text x='138' y='88' font-size='14' font-weight='600' text-anchor='middle' fill='#fff'>SE</text>`,'#dbeafe'),
  hint:'Sverige och det här landet har en väldigt lång gemensam fjällkedja.',tx:'Norge ligger väster om Sverige, Finland ligger i nordost och Danmark ligger i sydväst.',tip:'Prata om vilka nordiska länder ni kanske har besökt eller hört talas om.'},
 {q:'Vem rycker ut med stegbil och vattenslang om det börjar brinna?',a:'Brandkåren',w:['Brevbäraren','Tandläkaren','Bibliotekarien'],
  v:factSvg(`<rect x='62' y='46' width='156' height='52' rx='10' fill='#dc2626' stroke='#991b1b' stroke-width='2'/><rect x='172' y='32' width='46' height='32' rx='8' fill='#dc2626'/><rect x='180' y='38' width='28' height='18' rx='3' fill='#bae6fd'/><rect x='62' y='74' width='156' height='7' fill='#facc15'/><rect x='74' y='34' width='92' height='9' rx='2' fill='#e2e8f0' stroke='#64748b' stroke-width='1.5'/><circle cx='96' cy='102' r='14' fill='#1e293b'/><circle cx='96' cy='102' r='6' fill='#cbd5e1'/><circle cx='192' cy='102' r='14' fill='#1e293b'/><circle cx='192' cy='102' r='6' fill='#cbd5e1'/><circle cx='196' cy='25' r='6' fill='#38bdf8'/>`),
  hint:'De åker i en röd bil med blåljus.',tx:'Brandmän släcker bränder, men hjälper också till vid trafikolyckor, översvämningar och djur som fastnat.',tip:'Kolla att brandvarnaren hemma fungerar och prata om var ni återsamlas om den tjuter.'},
 {q:'Hur såg telefoner ut förr i tiden när farfar och mormor var små?',a:'De satt fast i väggen med sladd',w:['Man kunde spela spel på dem','De flög i luften','De hade pekskärm i färg'],
  v:factSvg(`<rect x='94' y='54' width='92' height='52' rx='14' fill='#1e293b'/><path d='M82 46 Q140 24 198 46 L192 60 H88 Z' fill='#1e293b'/><circle cx='140' cy='80' r='17' fill='#fff'/><circle cx='140' cy='80' r='7' fill='#1e293b'/><path d='M94 84 Q66 94 78 112 Q90 126 66 128' stroke='#1e293b' stroke-width='4' fill='none' stroke-linecap='round'/>`),
  hint:'Man kunde inte ta med dem ut i skogen eller i bilen.',tx:'Förr satt telefonen fast med en sladd i väggen hemma, och man snurrade på en nummerskiva för att slå numret.',tip:'Berätta gärna om hur det var att ringa kompisar på hemtelefon förr i tiden!'},
 {q:'Hur bestämmer man tillsammans i en demokrati, till exempel i klassrådet?',a:'Alla får säga sitt och rösta',w:['Den som skriker högst bestämmer','Bara den äldsta får välja','Man singlar slant varje gång'],
  v:factSvg(`<rect x='92' y='56' width='96' height='62' rx='10' fill='#2f8f83' stroke='#14302c' stroke-width='2.5'/><rect x='116' y='64' width='48' height='7' rx='3' fill='#14302c'/><rect x='124' y='26' width='32' height='36' rx='3' fill='#fff' stroke='#64748b' stroke-width='2'/><path d='M132 45 L138 51 L150 37' stroke='#2e9e5b' stroke-width='3.5' fill='none' stroke-linecap='round'/>`),
  hint:'Varje person har en röst.',tx:'Demokrati betyder folkstyre – alla är lika mycket värda, får vara med och tycka till och rösta.',tip:'Koppla till hur ni röstar om fredagsfilm eller middag hemma.'},
 {q:'Vilken svensk högtid firar vi i juni med blomsterkransar och dans runt en lövad stång?',a:'Midsommar',w:['Lucia','Påsk','Nyår'],
  v:factSvg(`<rect width='280' height='104' fill='#e0f2fe'/><rect y='104' width='280' height='32' fill='#4caf7a'/><rect x='135' y='18' width='10' height='94' fill='#2e9e5b'/><rect x='96' y='44' width='88' height='9' fill='#2e9e5b'/><circle cx='104' cy='60' r='13' fill='none' stroke='#2e9e5b' stroke-width='5'/><circle cx='176' cy='60' r='13' fill='none' stroke='#2e9e5b' stroke-width='5'/><circle cx='140' cy='32' r='5' fill='#ffd166'/><circle cx='116' cy='48' r='4.5' fill='#ef6f9a'/><circle cx='164' cy='48' r='4.5' fill='#60a5fa'/>`),
  hint:'Det är mitt i sommaren när nätterna är som ljusast.',tx:'Midsommar firas i juni nära årets längsta dag. Många dansar Små grodorna och äter jordgubbar.',tip:'Prata om årstidernas högtider: Lucia i december, påsk på våren och midsommar på sommaren.'},
 {q:'Vad får man göra i naturen enligt allemansrätten i Sverige?',a:'Plocka bär och svamp utan att skräpa ner',w:['Bryta grenar av levande träd','Lämna kvar skräp och burkar','Gå rakt över någons gräsmatta'],
  v:factSvg(`<rect width='280' height='104' fill='#dcfce7'/><rect y='104' width='280' height='32' fill='#4caf7a'/><rect x='66' y='62' width='12' height='44' fill='#7c4d2b'/><circle cx='72' cy='46' r='26' fill='#2e9e5b'/><circle cx='176' cy='96' r='6' fill='#1d4ed8'/><circle cx='190' cy='92' r='6' fill='#1d4ed8'/><circle cx='184' cy='102' r='6' fill='#1d4ed8'/><path d='M168 106 Q184 86 200 106' stroke='#2e9e5b' stroke-width='3' fill='none'/>`),
  hint:'Regeln i naturen är: inte störa och inte förstöra.',tx:'Allemansrätten ger oss rätt att promenera i skogen och plocka vilda bär, blommor och svamp – så länge vi tar med oss allt skräp hem och visar hänsyn.',tip:'Prata om vad man inte får göra, till exempel elda när det är torrt eller gå nära någons hus.'},
 {q:'Vad heter Sveriges huvudstad?',a:'Stockholm',w:['Göteborg','Malmö','Uppsala'],
  v:factSvg(`<rect width='280' height='104' fill='#bae6fd'/><rect y='104' width='280' height='32' fill='#2563eb'/><rect x='76' y='64' width='128' height='40' rx='4' fill='#b45309'/><rect x='184' y='24' width='22' height='80' fill='#92400e'/><polygon points='184,24 195,10 206,24' fill='#2e9e5b'/><circle cx='195' cy='8' r='4' fill='#ffd166'/><rect x='92' y='74' width='10' height='18' rx='5' fill='#fef3c7'/><rect x='114' y='74' width='10' height='18' rx='5' fill='#fef3c7'/><rect x='136' y='74' width='10' height='18' rx='5' fill='#fef3c7'/><rect x='158' y='74' width='10' height='18' rx='5' fill='#fef3c7'/>`),
  hint:'Staden ligger vid vattnet på östkusten och har ett stort kungligt slott.',tx:'Stockholm är Sveriges huvudstad. Där bor kungen och drottningen och där bestämmer riksdagen och regeringen.',tip:'Har ni besökt Stockholm någon gång, eller sett bilder på slottet, Skansen eller Gröna Lund?'}
];