(function(){
const recentPool=[];

function handSvg(kind){
 const skin='#f4c29f',stroke='#6e411d',nail='#fde6d8';
 const finger=(x,y,w,h,rot=0)=>`<g transform="rotate(${rot} ${x+w/2} ${y+h})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}" fill="${skin}" stroke="${stroke}" stroke-width="2.2"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${Math.min(9,h*0.28)}" rx="3" fill="${nail}" opacity=".75"/></g>`;
 const curled=(x,y,w=15,h=22)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${skin}" stroke="${stroke}" stroke-width="2.2"/>`;
 const palm=(cx=110,cy=118,rx=34,ry=30)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${skin}" stroke="${stroke}" stroke-width="2.4"/><rect x="${cx-20}" y="${cy+22}" width="40" height="22" rx="8" fill="${skin}" stroke="${stroke}" stroke-width="2.2"/>`;
 const thumbOut=(x=62,y=106,rot=-38)=>`<g transform="rotate(${rot} ${x+14} ${y+8})"><rect x="${x}" y="${y}" width="32" height="15" rx="7.5" fill="${skin}" stroke="${stroke}" stroke-width="2.2"/></g>`;
 const thumbIn=(x=84,y=108)=>`<rect x="${x}" y="${y}" width="34" height="14" rx="7" fill="${skin}" stroke="${stroke}" stroke-width="2.2"/>`;

 const shapes={
  num1:()=>palm()+finger(83,44,15,56)+curled(100,84)+curled(116,86)+curled(131,90)+thumbIn(88,104),
  num2:()=>palm()+finger(81,44,15,56,-7)+finger(103,44,15,56,8)+curled(119,86)+curled(133,90)+thumbIn(94,106),
  num3:()=>palm()+thumbOut(56,96,-35)+finger(83,44,15,56,-5)+finger(104,44,15,56,7)+curled(120,86)+curled(134,90),
  num4:()=>palm()+finger(78,46,14,54,-8)+finger(95,42,14,58,-2)+finger(112,43,14,57,3)+finger(128,50,13,50,9)+thumbIn(86,108),
  num5:()=>palm()+thumbOut(55,98,-40)+finger(78,46,14,54,-10)+finger(95,42,14,58,-3)+finger(112,43,14,57,4)+finger(129,50,13,50,12),
  num6:()=>`<g transform="translate(-44,8) scale(0.76)">${palm()+thumbOut(55,98,-40)+finger(78,46,14,54,-10)+finger(95,42,14,58,-3)+finger(112,43,14,57,4)+finger(129,50,13,50,12)}</g>
   <g transform="translate(56,12) scale(0.76)">${palm()+finger(68,62,15,38,-22)+curled(84,84)+curled(100,84)+curled(116,86)+curled(131,90)}</g>
   <text x="110" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#23403b">5 + 1</text>`,
  num7:()=>`<g transform="translate(-44,8) scale(0.76)">${palm()+thumbOut(55,98,-40)+finger(78,46,14,54,-10)+finger(95,42,14,58,-3)+finger(112,43,14,57,4)+finger(129,50,13,50,12)}</g>
   <g transform="translate(56,12) scale(0.76)">${palm()+finger(81,44,15,56,-7)+finger(103,44,15,56,8)+curled(119,86)+curled(133,90)+thumbIn(94,106)}</g>
   <text x="110" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#23403b">5 + 2</text>`,
  num10:()=>`<g transform="translate(-44,10) scale(0.74)">${palm()+thumbOut(55,98,-40)+finger(78,46,14,54,-10)+finger(95,42,14,58,-3)+finger(112,43,14,57,4)+finger(129,50,13,50,12)}</g>
   <g transform="translate(54,10) scale(0.74)">${palm()+thumbOut(55,98,-40)+finger(78,46,14,54,-10)+finger(95,42,14,58,-3)+finger(112,43,14,57,4)+finger(129,50,13,50,12)}</g>
   <text x="110" y="22" text-anchor="middle" font-size="13" font-weight="600" fill="#23403b">5 + 5</text>`,
  letB:()=>palm()+finger(80,44,14,56,0)+finger(95,41,14,59,0)+finger(110,42,14,58,0)+finger(125,48,13,52,0)+thumbIn(86,108),
  letC:()=>`<path d="M138 56 C112 36 74 48 74 90 C74 132 112 144 138 124" fill="none" stroke="${skin}" stroke-width="22" stroke-linecap="round"/>
   <path d="M138 56 C112 36 74 48 74 90 C74 132 112 144 138 124" fill="none" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>`,
  letI:()=>palm()+curled(80,86)+curled(96,84)+curled(112,86)+finger(128,46,14,54,4)+thumbIn(84,106),
  letL:()=>palm()+thumbOut(48,104,-5)+finger(83,40,15,60,0)+curled(100,84)+curled(116,86)+curled(131,90),
  letO:()=>`<ellipse cx="110" cy="88" rx="30" ry="36" fill="none" stroke="${skin}" stroke-width="18"/>
   <ellipse cx="110" cy="88" rx="30" ry="36" fill="none" stroke="${stroke}" stroke-width="2.4"/>
   <rect x="92" y="122" width="36" height="24" rx="8" fill="${skin}" stroke="${stroke}" stroke-width="2.2"/>`,
  letU:()=>palm()+finger(90,42,15,58,0)+finger(106,42,15,58,0)+curled(122,86)+curled(135,90)+thumbIn(88,106),
  letV:()=>palm()+finger(80,44,15,56,-11)+finger(106,44,15,56,11)+curled(121,86)+curled(135,90)+thumbIn(92,106),
  letW:()=>palm()+finger(78,46,14,54,-11)+finger(98,42,14,58,0)+finger(118,46,14,54,11)+curled(133,88)+thumbIn(88,108),
  letY:()=>palm()+thumbOut(50,94,-32)+curled(82,86)+curled(98,84)+curled(114,86)+finger(130,52,14,50,18)
 };

 return`<div class="sketch" style="max-width:250px;background:var(--soft)">
  <svg viewBox="0 0 220 165" width="220" height="165" role="img" aria-label="Teckenspråksbild" style="display:block;margin:0 auto">
   ${(shapes[kind]||shapes.num5)()}
  </svg>
 </div>`;
}

function capySignSvg(id){
 const paw=(x,y,rot=0)=>`<g transform="rotate(${rot} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="#d9a66c" stroke="#5e3616" stroke-width="2.2"/><circle cx="${x-6}" cy="${y-6}" r="3" fill="#824f24"/><circle cx="${x}" cy="${y-8}" r="3" fill="#824f24"/><circle cx="${x+6}" cy="${y-6}" r="3" fill="#824f24"/></g>`;
 const arrow=(d)=>`<path d="${d}" fill="none" stroke="#ef6f9a" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="5 4"/>`;

 let faceMood=`<circle cx="114" cy="74" r="4.5" fill="#231810"/><circle cx="146" cy="74" r="4.5" fill="#231810"/><path d="M122 99 Q130 106 138 99" stroke="#2b1608" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 if(id==='glad'||id==='hej'||id==='tack'){
  faceMood=`<path d="M109 74 Q114 68 119 74" stroke="#231810" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M141 74 Q146 68 151 74" stroke="#231810" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M120 98 Q130 109 140 98" stroke="#2b1608" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 }else if(id==='ledsen'){
  faceMood=`<path d="M109 76 Q114 80 119 76" stroke="#231810" stroke-width="2.6" fill="none"/><path d="M141 76 Q146 80 151 76" stroke="#231810" stroke-width="2.6" fill="none"/><path d="M121 104 Q130 96 139 104" stroke="#2b1608" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="107" cy="86" rx="3" ry="5" fill="#38bdf8"/>`;
 }else if(id==='sova'){
  faceMood=`<path d="M109 75 Q114 79 119 75" stroke="#231810" stroke-width="2.5" fill="none"/><path d="M141 75 Q146 79 151 75" stroke="#231810" stroke-width="2.5" fill="none"/><circle cx="130" cy="101" r="3.5" fill="#2b1608"/><text x="172" y="54" font-size="18" font-weight="600" fill="#2f8f83">Zzz</text>`;
 }

 const overlays={
  hej:()=>paw(168,62,22)+arrow('M176 58 Q194 46 204 62')+`<polygon points="206,66 198,61 205,56" fill="#ef6f9a"/>`,
  tack:()=>paw(130,114,0)+arrow('M130 120 Q132 138 148 146')+`<polygon points="152,148 143,148 147,140" fill="#ef6f9a"/>`,
  ja:()=>paw(168,128,0)+arrow('M188 114 V142')+`<polygon points="188,146 183,138 193,138" fill="#ef6f9a"/><polygon points="188,110 183,118 193,118" fill="#ef6f9a"/>`,
  nej:()=>`<rect x="166" y="96" width="11" height="32" rx="5.5" fill="#d9a66c" stroke="#5e3616" stroke-width="2"/>`+paw(171,132,0)+arrow('M152 92 H192')+`<polygon points="148,92 156,87 156,97" fill="#ef6f9a"/><polygon points="196,92 188,87 188,97" fill="#ef6f9a"/>`,
  glad:()=>paw(108,144,-12)+paw(152,144,12)+arrow('M92 154 V124')+arrow('M168 154 V124')+`<polygon points="92,120 87,128 97,128" fill="#ef6f9a"/><polygon points="168,120 163,128 173,128" fill="#ef6f9a"/>`,
  ledsen:()=>paw(96,94,-15)+paw(164,94,15)+arrow('M96 102 V126')+arrow('M164 102 V126')+`<polygon points="96,130 91,122 101,122" fill="#ef6f9a"/><polygon points="164,130 159,122 169,122" fill="#ef6f9a"/>`,
  sova:()=>paw(164,86,18)+paw(173,92,24),
  ata:()=>paw(146,104,-25)+arrow('M164 114 L148 103')+`<polygon points="145,101 154,101 149,109" fill="#ef6f9a"/>`,
  dricka:()=>`<path d="M158 92 C146 92 146 112 158 112" fill="none" stroke="#d9a66c" stroke-width="10" stroke-linecap="round"/><path d="M158 92 C146 92 146 112 158 112" fill="none" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round"/>`+arrow('M166 116 Q160 100 148 96'),
  katt:()=>paw(96,92,-20)+paw(164,92,20)+arrow('M92 92 H66')+arrow('M168 92 H194')+`<polygon points="62,92 70,87 70,97" fill="#ef6f9a"/><polygon points="198,92 190,87 190,97" fill="#ef6f9a"/>`,
  hast:()=>`<rect x="163" y="34" width="9" height="26" rx="4.5" fill="#d9a66c" stroke="#5e3616" stroke-width="2"/><rect x="174" y="36" width="9" height="25" rx="4.5" fill="#d9a66c" stroke="#5e3616" stroke-width="2"/>`+paw(173,64,10)+arrow('M162 28 Q174 20 186 28'),
  hjarta:()=>`<path d="M130 156 C104 138 98 120 114 114 C123 111 128 118 130 123 C132 118 137 111 146 114 C162 120 156 138 130 156 Z" fill="#ef6f9a" opacity=".88"/>`+paw(112,136,-25)+paw(148,136,25),
  bok:()=>`<path d="M88 124 L130 132 L172 124 L172 158 L130 166 L88 158 Z" fill="#fff" stroke="#2f8f83" stroke-width="2.5"/><line x1="130" y1="132" x2="130" y2="166" stroke="#2f8f83" stroke-width="2.5"/>`+paw(92,146,-10)+paw(168,146,10),
  hus:()=>`<polyline points="82,144 130,112 178,144" fill="none" stroke="#ffd166" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`+paw(114,122,-32)+paw(146,122,32),
  sol:()=>`<circle cx="192" cy="44" r="16" fill="#ffd166" stroke="#d97706" stroke-width="2"/>`+arrow('M172 44 A20 20 0 1 1 212 44')+paw(186,66,0),
  regn:()=>paw(86,96,0)+paw(174,96,0)+arrow('M86 110 V146')+arrow('M174 110 V146')+`<circle cx="76" cy="132" r="3.5" fill="#38bdf8"/><circle cx="184" cy="132" r="3.5" fill="#38bdf8"/>`
 };

 return`<div class="sketch" style="max-width:270px;background:var(--soft)">
  <svg viewBox="0 0 260 176" width="250" height="169" role="img" aria-label="Capy visar tecken" style="display:block;margin:0 auto">
   <ellipse cx="130" cy="154" rx="44" ry="26" fill="#b67d44"/>
   <ellipse cx="98" cy="54" rx="11" ry="14" transform="rotate(-20 98 54)" fill="#6e411d"/>
   <ellipse cx="162" cy="54" rx="11" ry="14" transform="rotate(20 162 54)" fill="#6e411d"/>
   <path d="M90 80 C90 54 106 46 130 46 C154 46 170 54 170 80 C170 106 154 116 130 116 C106 116 90 106 90 80 Z" fill="#d9a66c"/>
   <rect x="108" y="80" width="44" height="30" rx="15" fill="#824f24"/>
   <ellipse cx="121" cy="90" rx="2.6" ry="3.6" fill="#2b1608"/>
   <ellipse cx="139" cy="90" rx="2.6" ry="3.6" fill="#2b1608"/>
   ${faceMood}
   ${(overlays[id]||overlays.hej)()}
  </svg>
 </div>`;
}

const STS_BANK=[
 {q:'Vilket tecken gör Capy här?',a:'Hej',o:['Hej','Sova','Katt','Regn'],v:()=>capySignSvg('hej'),
  how:{t:'fact',tx:'Handform & plats: Öppen hand vid pannan/tinningen som vinkar utåt. Mimik: Ett glatt leende!',tip:'Kom ihåg ögonkontakt och ett leende när du tecknar HEJ.'}},
 {q:'Vilket artighetsord tecknar Capy?',a:'Tack',o:['Tack','Nej','Häst','Bok'],v:()=>capySignSvg('tack'),
  how:{t:'fact',tx:'Handform & plats: Platt hand (handflatan inåt) vid hakan som förs mjukt framåt och nedåt.',tip:'Nicka lätt med huvudet samtidigt som du för handen från hakan.'}},
 {q:'Vad svarar Capy med det här tecknet?',a:'Ja',o:['Ja','Nej','Tack','Ledset'],v:()=>capySignSvg('ja'),
  how:{t:'fact',tx:'Handform & rörelse: Knuten hand vid axeln som nickar upp och ner – precis som när huvudet nickar ja!',tip:'Nicka med huvudet samtidigt som handen nickar.'}},
 {q:'Vad betyder det här tecknet?',a:'Nej',o:['Nej','Ja','Glad','Sol'],v:()=>capySignSvg('nej'),
  how:{t:'fact',tx:'Handform & rörelse: Pekfingret rakt upp och vickar från sida till sida.',tip:'Skaka lätt på huvudet samtidigt – ansiktet och kroppen hjälper till i teckenspråk!'}},
 {q:'Vilken känsla visar Capy?',a:'Glad',o:['Glad','Ledsen','Sova','Dricka'],v:()=>capySignSvg('glad'),
  how:{t:'fact',tx:'Handform & rörelse: Båda flata händerna förs uppåt över bröstet med ett stort leende.',tip:'I teckenspråk visar ansiktsuttrycket (mimiken) känslan lika mycket som händerna.'}},
 {q:'Vilken känsla visar Capy här?',a:'Ledsen',o:['Ledsen','Glad','Hej','Hus'],v:()=>capySignSvg('ledsen'),
  how:{t:'fact',tx:'Plats & rörelse: Fingertopparna förs nedåt längs kinderna som tårar.',tip:'Låt ansiktsuttrycket visa att man är ledsen – mimiken är superviktig!'}},
 {q:'Vad betyder det här tecknet?',a:'Sova',o:['Sova','Äta','Katt','Bok'],v:()=>capySignSvg('sova'),
  how:{t:'fact',tx:'Plats & rörelse: Lägg ihop båda händerna mot kinden och luta huvudet lite åt sidan.',tip:'Blunda gärna en sekund så syns det direkt att det betyder sova!'}},
 {q:'Vilket vardagsord tecknar Capy?',a:'Äta',o:['Äta','Dricka','Sova','Regn'],v:()=>capySignSvg('ata'),
  how:{t:'fact',tx:'Handform & plats: Samlade fingertoppar som förs mot munnen ett par gånger.',tip:'Tänk på att du för en liten bit mat till munnen.'}},
 {q:'Vad tecknar Capy här?',a:'Dricka',o:['Dricka','Äta','Häst','Sol'],v:()=>capySignSvg('dricka'),
  how:{t:'fact',tx:'Handform & rörelse: Forma handen som runt ett glas (C-hand) och luta den mot munnen.',tip:'Tänk på hur handen ser ut när du håller i ett vattenglas.'}},
 {q:'Vilket djur tecknar Capy?',a:'Katt',o:['Katt','Häst','Hund','Sol'],v:()=>capySignSvg('katt'),
  how:{t:'fact',tx:'Plats & rörelse: Händerna drar morrhår utåt åt sidorna från kinderna.',tip:'Tänk på kattens långa morrhår!'}},
 {q:'Vilket djur tecknar Capy här?',a:'Häst',o:['Häst','Katt','Hus','Bok'],v:()=>capySignSvg('hast'),
  how:{t:'fact',tx:'Handform & plats: Pek- och långfinger vid tinningen/örat som vickar som hästöron.',tip:'Sätt handen vid sidan av huvudet precis där hästens öron sitter.'}},
 {q:'Vad betyder det här tecknet?',a:'Hjärta / Älskar',o:['Hjärta / Älskar','Bok','Hus','Regn'],v:()=>capySignSvg('hjarta'),
  how:{t:'fact',tx:'Plats & rörelse: Händerna ritar eller formar ett hjärta över bröstet.',tip:'Ett fint tecken att visa för familjen!'}},
 {q:'Vilket skolord tecknar Capy?',a:'Bok',o:['Bok','Hus','Sol','Tack'],v:()=>capySignSvg('bok'),
  how:{t:'fact',tx:'Handform & rörelse: Lägg ihop handflatorna och öppna händerna som en bok.',tip:'Precis som när du slår upp en sagobok!'}},
 {q:'Vad tecknar Capy här?',a:'Hus',o:['Hus','Bok','Sol','Hej'],v:()=>capySignSvg('hus'),
  how:{t:'fact',tx:'Handform & plats: Fingertopparna möts i en spets som ett hustak.',tip:'Forma takets spets med båda händerna framför dig.'}},
 {q:'Vilket väderord tecknar Capy?',a:'Sol',o:['Sol','Regn','Hus','Sova'],v:()=>capySignSvg('sol'),
  how:{t:'fact',tx:'Plats & rörelse: Rita en rund sol uppe i luften och spreta med fingrarna som solstrålar.',tip:'Titta lite upp mot solen när du gör tecknet.'}},
 {q:'Vilket väderord visar Capy?',a:'Regn',o:['Regn','Sol','Katt','Glad'],v:()=>capySignSvg('regn'),
  how:{t:'fact',tx:'Handform & rörelse: Båda händerna med spretande fingrar förs nedåt som regndroppar.',tip:'Låt fingrarna vicka lite lätt på vägen ner som fallande droppar.'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'B',o:['B','L','V','Y'],v:()=>handSvg('letB'),
  how:{t:'fact',tx:'Handform: Håll alla fyra fingrar tätt ihop rakt upp och vik in tummen över handflatan.',tip:'En helt platt hand med handflatan framåt blir bokstaven B.'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'C',o:['C','O','L','U'],v:()=>handSvg('letC'),
  how:{t:'fact',tx:'Handform: Böj fingrarna och tummen så att handen ser ut precis som ett C.',tip:'Titta på handen från sidan så ser du bokstaven C!'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'I',o:['I','L','Y','W'],v:()=>handSvg('letI'),
  how:{t:'fact',tx:'Handform: Sträck bara upp lillfingret rakt upp och håll ner de andra fingrarna med tummen.',tip:'I är litet och smalt – precis som lillfingret!'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'L',o:['L','B','V','I'],v:()=>handSvg('letL'),
  how:{t:'fact',tx:'Handform: Pekfingret rakt upp och tummen rakt ut åt sidan.',tip:'Handen bildar ett tydligt L!'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'O',o:['O','C','B','W'],v:()=>handSvg('letO'),
  how:{t:'fact',tx:'Handform: Låt fingertopparna möta tummen så att det blir en rund ring.',tip:'En rund cirkel med fingrarna blir bokstaven O.'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'U',o:['U','V','W','L'],v:()=>handSvg('letU'),
  how:{t:'fact',tx:'Handform: Pek- och långfinger rakt upp tätt ihop.',tip:'U sitter ihop – till skillnad från V där fingrarna spretar!'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'V',o:['V','U','W','Y'],v:()=>handSvg('letV'),
  how:{t:'fact',tx:'Handform: Pek- och långfinger rakt upp isär som ett V.',tip:'Precis som ett seger-V med två fingrar!'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'W',o:['W','V','U','B'],v:()=>handSvg('letW'),
  how:{t:'fact',tx:'Handform: Pek-, lång- och ringfinger spretar uppåt med tre toppar som ett W.',tip:'Räkna de tre spetsarna upptill: W!'}},
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'Y',o:['Y','I','L','V'],v:()=>handSvg('letY'),
  how:{t:'fact',tx:'Handform: Sträck ut tummen åt ena hållet och lillfingret åt andra hållet.',tip:'Tummen och lillfingret bildar klykan i bokstaven Y.'}},
 {q:'Vilken siffra visas på svenskt teckenspråk?',a:'1',o:['1','2','4','5'],v:()=>handSvg('num1'),
  how:{t:'fact',tx:'Räkneord 1: Pekfingret rakt upp, tummen håller fast övriga fingrar.',tip:'Enkelt: ett finger upp = 1!'}},
 {q:'Vilken siffra visas på svenskt teckenspråk?',a:'2',o:['2','1','3','5'],v:()=>handSvg('num2'),
  how:{t:'fact',tx:'Räkneord 2: Pek- och långfinger uppåt.',tip:'Två fingrar uppe = 2!'}},
 {q:'Vilken siffra visas på svenskt teckenspråk?',a:'3',o:['3','2','4','6'],v:()=>handSvg('num3'),
  how:{t:'fact',tx:'Räkneord 3: Tumme, pekfinger och långfinger utsträckta.',tip:'Tre fingrar uppe = 3!'}},
 {q:'Vilken siffra visas på svenskt teckenspråk?',a:'4',o:['4','3','5','7'],v:()=>handSvg('num4'),
  how:{t:'fact',tx:'Räkneord 4: Fyra fingrar rakt upp och tummen invikt över handflatan.',tip:'Alla fingrar utom tummen = 4!'}},
 {q:'Vilken siffra visas på svenskt teckenspråk?',a:'5',o:['5','4','6','10'],v:()=>handSvg('num5'),
  how:{t:'fact',tx:'Räkneord 5: Alla fem fingrar spretar på en öppen hand.',tip:'Hela handen öppen = 5!'}},
 {q:'Vilken siffra visas här (5 + 1)?',a:'6',o:['6','5','7','10'],v:()=>handSvg('num6'),
  how:{t:'fact',tx:'Tvåhandssiffra 6: I svenskt teckenspråk visar man 5 med ena handen och lägger till 1 (tummen) på den andra.',tip:'5 + 1 = 6!'}},
 {q:'Vilken siffra visas här (5 + 2)?',a:'7',o:['7','6','8','10'],v:()=>handSvg('num7'),
  how:{t:'fact',tx:'Tvåhandssiffra 7: Ena handen visar 5 och den andra visar 2.',tip:'5 + 2 = 7!'}},
 {q:'Vilken siffra visas här (5 + 5)?',a:'10',o:['10','5','7','8'],v:()=>handSvg('num10'),
  how:{t:'fact',tx:'Tvåhandssiffra 10: Båda händerna öppna med alla tio fingrar!',tip:'5 + 5 = 10!'}}
];

function genTeckensprak(){
 let idx=Math.floor(Math.random()*STS_BANK.length);
 for(let tries=0;tries<10;tries++){
  if(!recentPool.includes(idx))break;
  idx=Math.floor(Math.random()*STS_BANK.length);
 }
 recentPool.push(idx);
 if(recentPool.length>12)recentPool.shift();
 const item=STS_BANK[idx];
 const shufFn=typeof shuf==='function'?shuf:(a=>a.slice().sort(()=>Math.random()-0.5));
 return{
  badge:'🤟 Svenskt teckenspråk',
  q:item.q,
  a:item.a,
  o:shufFn([...item.o]),
  v:item.v(),
  how:item.how
 };
}

if(typeof GEN!=='undefined')GEN['teckensprak']=genTeckensprak;
if(typeof SUBJ!=='undefined'&&!SUBJ.some(x=>x[0]==='teckensprak')){
 SUBJ.push(['teckensprak','🤟 Teckenspråk']);
}
if(typeof CATS!=='undefined'){
 const langCat=CATS.find(c=>c.id==='lang');
 if(langCat){
  langCat.t='Språk';
  langCat.desc='Teckenspråk, engelska och franska med bildstöd';
  if(!langCat.keys.includes('teckensprak'))langCat.keys.unshift('teckensprak');
 }
}
})();