(function(){
const recentPool=[];

function handSvg(kind){
 const uid='h'+Math.random().toString(36).slice(2,6);
 const stroke='#7c4620';

 const finger=(x,y,w,h,rot=0)=>{
  const cx=x+w/2,cy=y+h;
  const nw=Math.max(6,w-6),nh=Math.min(10,h*0.24);
  return`<g transform="rotate(${rot} ${cx} ${cy})">
   <path d="M ${x+1.5} ${y+h} L ${x+0.5} ${y+w*0.55} Q ${x+0.5} ${y} ${cx} ${y} Q ${x+w-0.5} ${y} ${x+w-0.5} ${y+w*0.55} L ${x+w-1.5} ${y+h} Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
   <path d="M ${x+3.2} ${y+w*0.5} L ${x+3.5} ${y+h-6}" stroke="#fff4ea" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
   <path d="M ${x+3.5} ${y+h*0.38} Q ${cx} ${y+h*0.41} ${x+w-3.5} ${y+h*0.38}" fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>
   <path d="M ${x+3.5} ${y+h*0.68} Q ${cx} ${y+h*0.71} ${x+w-3.5} ${y+h*0.68}" fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>
   <rect x="${cx-nw/2}" y="${y+2.5}" width="${nw}" height="${nh}" rx="${nw/2}" fill="url(#${uid}nl)" stroke="#c6865c" stroke-width="1" opacity=".85"/>
  </g>`;
 };

 const curled=(x,y,w=15.5,h=23)=>`<g>
  <rect x="${x}" y="${y+3}" width="${w}" height="${h}" rx="${w/2}" fill="rgba(92,48,18,.18)"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
  <path d="M ${x+3} ${y+h*0.48} Q ${x+w/2} ${y+h*0.52} ${x+w-3} ${y+h*0.48}" fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
 </g>`;

 const thumbOut=(x=46,y=96,rot=-34)=>`<g transform="rotate(${rot} ${x+32} ${y+8})">
  <path d="M ${x+36} ${y} L ${x+9} ${y+1} Q ${x} ${y+1} ${x} ${y+8} Q ${x} ${y+15} ${x+9} ${y+15} L ${x+36} ${y+16} Z" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${x+18} ${y+3} Q ${x+16} ${y+8} ${x+18} ${y+13}" fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>
  <rect x="${x+2.5}" y="${y+4}" width="8" height="8" rx="4" fill="url(#${uid}nl)" stroke="#c6865c" stroke-width="1" opacity=".85"/>
 </g>`;

 const thumbAcross=(x=84,y=103,rot=-5)=>`<g transform="rotate(${rot} ${x} ${y+7})">
  <rect x="${x}" y="${y+2.5}" width="40" height="14.5" rx="7.2" fill="rgba(92,48,18,.18)"/>
  <rect x="${x}" y="${y}" width="40" height="14.5" rx="7.2" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/>
  <path d="M ${x+22} ${y+3} Q ${x+24} ${y+7.2} ${x+22} ${y+11.5}" fill="none" stroke="#b9774b" stroke-width="1.3" stroke-linecap="round" opacity=".65"/>
 </g>`;

 const palmBase=()=>`<g>
  <ellipse cx="110" cy="176" rx="34" ry="5" fill="rgba(35,64,59,.16)"/>
  <path d="M 85 150 Q 110 157 135 150 L 138 172 Q 110 179 82 172 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="2" stroke-linejoin="round"/>
  <path d="M 87 154 Q 110 160 133 154" fill="none" stroke="#7ce0d3" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  <path d="M 78 130 C 73 112 75 90 84 80 C 95 75 125 75 136 80 C 145 90 147 112 142 130 L 135 153 C 122 159 98 159 85 153 Z" fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M 85 103 Q 103 110 105 137" fill="none" stroke="#be7b4e" stroke-width="1.5" stroke-linecap="round" opacity=".65"/>
  <path d="M 94 98 Q 112 103 129 96" fill="none" stroke="#be7b4e" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
  <path d="M 98 113 Q 113 118 126 113" fill="none" stroke="#be7b4e" stroke-width="1.3" stroke-linecap="round" opacity=".45"/>
 </g>`;

 const shapes={
  num1:()=>palmBase()+finger(82,30,16,60,-2)+curled(99,78)+curled(114,80)+curled(128,84,14.5,21)+thumbAcross(85,101,-4),
  num2:()=>palmBase()+finger(80,32,16,58,-8)+finger(103,30,16,60,6)+curled(117,80)+curled(130,84,14.5,21)+thumbAcross(90,103,-2),
  num3:()=>palmBase()+thumbOut(46,95,-34)+finger(82,32,16,58,-5)+finger(104,31,16,59,6)+curled(118,80)+curled(131,84,14.5,21),
  num4:()=>palmBase()+finger(77,34,14.5,56,-9)+finger(94,29,14.5,61,-2)+finger(111,30,14.5,60,3)+finger(127,37,13.5,53,9)+thumbAcross(86,105,-3),
  num5:()=>palmBase()+thumbOut(45,96,-38)+finger(77,34,14.5,56,-11)+finger(94,29,14.5,61,-3)+finger(111,30,14.5,60,4)+finger(128,38,13.5,52,12),
  num6:()=>`<g transform="translate(-46,12) scale(0.75)">${palmBase()+thumbOut(45,96,-38)+finger(77,34,14.5,56,-11)+finger(94,29,14.5,61,-3)+finger(111,30,14.5,60,4)+finger(128,38,13.5,52,12)}</g>
   <g transform="translate(62,14) scale(0.75)">${palmBase()+thumbOut(48,96,-32)+curled(81,78)+curled(97,77)+curled(113,79)+curled(128,83,14.5,21)}</g>
   <rect x="86" y="6" width="68" height="22" rx="11" fill="#2f8f83"/><text x="120" y="21" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">5 + 1</text>`,
  num7:()=>`<g transform="translate(-46,12) scale(0.75)">${palmBase()+thumbOut(45,96,-38)+finger(77,34,14.5,56,-11)+finger(94,29,14.5,61,-3)+finger(111,30,14.5,60,4)+finger(128,38,13.5,52,12)}</g>
   <g transform="translate(62,14) scale(0.75)">${palmBase()+finger(80,32,16,58,-8)+finger(103,30,16,60,6)+curled(117,80)+curled(130,84,14.5,21)+thumbAcross(90,103,-2)}</g>
   <rect x="86" y="6" width="68" height="22" rx="11" fill="#2f8f83"/><text x="120" y="21" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">5 + 2</text>`,
  num8:()=>`<g transform="translate(-46,12) scale(0.75)">${palmBase()+thumbOut(45,96,-38)+finger(77,34,14.5,56,-11)+finger(94,29,14.5,61,-3)+finger(111,30,14.5,60,4)+finger(128,38,13.5,52,12)}</g>
   <g transform="translate(62,14) scale(0.75)">${palmBase()+thumbOut(46,95,-34)+finger(82,32,16,58,-5)+finger(104,31,16,59,6)+curled(118,80)+curled(131,84,14.5,21)}</g>
   <rect x="86" y="6" width="68" height="22" rx="11" fill="#2f8f83"/><text x="120" y="21" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">5 + 3</text>`,
  num10:()=>`<g transform="translate(-46,12) scale(0.75)">${palmBase()+thumbOut(45,96,-38)+finger(77,34,14.5,56,-11)+finger(94,29,14.5,61,-3)+finger(111,30,14.5,60,4)+finger(128,38,13.5,52,12)}</g>
   <g transform="translate(62,12) scale(0.75)">${palmBase()+thumbOut(45,96,-38)+finger(77,34,14.5,56,-11)+finger(94,29,14.5,61,-3)+finger(111,30,14.5,60,4)+finger(128,38,13.5,52,12)}</g>
   <rect x="86" y="6" width="68" height="22" rx="11" fill="#2f8f83"/><text x="120" y="21" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">5 + 5</text>`,
  letA:()=>palmBase()+curled(81,78)+curled(97,77)+curled(113,79)+curled(128,83,14.5,21)+`<g transform="rotate(-6 74 106)"><rect x="66" y="68" width="15" height="40" rx="7.5" fill="url(#${uid}fg)" stroke="${stroke}" stroke-width="2"/><rect x="69.5" y="71" width="8" height="8" rx="4" fill="url(#${uid}nl)" opacity=".85"/></g>`,
  letB:()=>palmBase()+finger(80,32,14.5,58,0)+finger(94.5,29,14.5,61,0)+finger(109,30,14.5,60,0)+finger(123.5,36,14,54,0)+thumbAcross(86,104,-4),
  letC:()=>`<g>
   <ellipse cx="116" cy="175" rx="32" ry="5" fill="rgba(35,64,59,.16)"/>
   <path d="M 94 146 Q 118 152 140 144 L 143 169 Q 118 176 91 169 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="2"/>
   <path d="M 148 44 C 110 24 68 44 68 90 C 68 136 110 154 148 134 C 156 129 152 116 142 120 C 114 134 90 120 90 90 C 90 60 114 46 142 60 C 152 64 156 50 148 44 Z" fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2" stroke-linejoin="round"/>
   <path d="M 80 72 Q 86 90 80 108" fill="none" stroke="#be7b4e" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>
   <rect x="137" y="45" width="9" height="7" rx="3.5" fill="url(#${uid}nl)" stroke="#c6865c" stroke-width="1" opacity=".85"/>
   <rect x="137" y="124" width="9" height="7" rx="3.5" fill="url(#${uid}nl)" stroke="#c6865c" stroke-width="1" opacity=".85"/>
  </g>`,
  letI:()=>palmBase()+curled(80,79)+curled(96,77)+curled(112,79)+finger(127,36,14.5,54,5)+thumbAcross(84,102,-4),
  letL:()=>palmBase()+thumbOut(44,102,0)+finger(82,28,16,62,0)+curled(99,78)+curled(114,80)+curled(128,84,14.5,21),
  letO:()=>`<g>
   <ellipse cx="110" cy="175" rx="32" ry="5" fill="rgba(35,64,59,.16)"/>
   <path d="M 86 145 Q 110 152 134 145 L 137 169 Q 110 176 83 169 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="2"/>
   <path d="M 86 122 L 134 122 L 132 147 Q 110 153 88 147 Z" fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2"/>
   <ellipse cx="110" cy="82" rx="35" ry="42" fill="url(#${uid}plm)" stroke="${stroke}" stroke-width="2.2"/>
   <ellipse cx="110" cy="82" rx="18" ry="23" fill="#e6f6f2" stroke="${stroke}" stroke-width="2"/>
   <path d="M 102 41 L 118 41" stroke="#b9774b" stroke-width="1.6" stroke-linecap="round"/>
  </g>`,
  letU:()=>palmBase()+finger(90,30,15.5,60,0)+finger(106.5,30,15.5,60,0)+curled(122,80)+curled(134,84,14,21)+thumbAcross(86,102,-4),
  letV:()=>palmBase()+finger(80,32,16,58,-12)+finger(106,32,16,58,12)+curled(120,80)+curled(133,84,14,21)+thumbAcross(90,103,-2),
  letW:()=>palmBase()+finger(76,34,15,56,-13)+finger(97.5,29,15,61,0)+finger(119,34,15,56,13)+curled(133,83,14,21)+thumbAcross(86,104,-3),
  letY:()=>palmBase()+thumbOut(46,94,-32)+curled(81,79)+curled(97,77)+curled(113,79)+finger(128,40,14.5,50,18)
 };

 return`<div class="sketch" style="max-width:276px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
  <svg viewBox="0 0 240 185" width="240" height="185" role="img" aria-label="Teckenspråksbild" style="display:block;margin:0 auto">
   <defs>
    <radialGradient id="${uid}plm" cx="42%" cy="35%" r="65%">
     <stop offset="0%" stop-color="#fbe0ca"/>
     <stop offset="65%" stop-color="#f0be96"/>
     <stop offset="100%" stop-color="#d79668"/>
    </radialGradient>
    <linearGradient id="${uid}fg" x1="0" y1="0" x2="1" y2="0">
     <stop offset="0%" stop-color="#fae0cb"/>
     <stop offset="60%" stop-color="#f0be96"/>
     <stop offset="100%" stop-color="#d59466"/>
    </linearGradient>
    <linearGradient id="${uid}nl" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0%" stop-color="#fff8f3"/>
     <stop offset="100%" stop-color="#f3cbb0"/>
    </linearGradient>
   </defs>
   ${(shapes[kind]||shapes.num5)()}
  </svg>
 </div>`;
}

function capySignSvg(id){
 const uid='c'+Math.random().toString(36).slice(2,6);
 const arm=(x1,y1,cx,cy,x2,y2)=>`<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#c78e52" stroke-width="15" stroke-linecap="round"/><path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#6e411d" stroke-width="2" stroke-linecap="round" opacity=".35"/>`;
 const paw=(x,y,rot=0)=>`<g transform="rotate(${rot} ${x} ${y})">
  <ellipse cx="${x}" cy="${y}" rx="14" ry="10.5" fill="#e2b278" stroke="#5e3616" stroke-width="2.1"/>
  <circle cx="${x-6}" cy="${y-6}" r="3.2" fill="#8c5427"/><circle cx="${x}" cy="${y-8}" r="3.2" fill="#8c5427"/><circle cx="${x+6}" cy="${y-6}" r="3.2" fill="#8c5427"/>
 </g>`;
 const arrow=(d)=>`<path class="dot-pulse" d="${d}" fill="none" stroke="#ef6f9a" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="5 4"/>`;

 let faceMood=`<circle cx="113" cy="73" r="4.8" fill="#231810"/><circle cx="147" cy="73" r="4.8" fill="#231810"/><circle cx="114.6" cy="71.4" r="1.7" fill="#fff"/><circle cx="148.6" cy="71.4" r="1.7" fill="#fff"/><path d="M122 99 Q130 106 138 99" stroke="#2b1608" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
 if(id==='glad'||id==='hej'||id==='tack'||id==='hjarta'){
  faceMood=`<path d="M107 73 Q113 66 119 73" stroke="#231810" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M141 73 Q147 66 153 73" stroke="#231810" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M119 98 Q130 110 141 98" stroke="#2b1608" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 }else if(id==='ledsen'){
  faceMood=`<path d="M107 75 Q113 80 119 75" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M141 75 Q147 80 153 75" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M120 105 Q130 96 140 105" stroke="#2b1608" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M104 83 Q101 90 104 93 Q107 90 104 83 Z" fill="#38bdf8"/>`;
 }else if(id==='sova'){
  faceMood=`<path d="M107 74 Q113 79 119 74" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M141 74 Q147 79 153 74" stroke="#231810" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="130" cy="101" r="3.5" fill="#2b1608"/><text x="176" y="48" font-size="18" font-weight="600" fill="#2f8f83">Zzz</text>`;
 }

 const overlays={
  hej:()=>arm(164,132,178,98,172,62)+paw(172,60,22)+arrow('M182 54 Q200 42 210 58')+`<polygon points="212,62 204,57 211,52" fill="#ef6f9a"/>`,
  tack:()=>arm(160,136,154,122,132,115)+paw(130,115,0)+arrow('M130 123 Q134 142 152 150')+`<polygon points="156,152 147,152 151,144" fill="#ef6f9a"/>`,
  ja:()=>arm(164,138,174,132,172,122)+paw(172,120,0)+arrow('M194 106 V136')+`<polygon points="194,140 189,132 199,132" fill="#ef6f9a"/><polygon points="194,102 189,110 199,110" fill="#ef6f9a"/>`,
  nej:()=>arm(164,136,174,124,173,116)+`<rect x="167" y="84" width="11" height="32" rx="5.5" fill="#e2b278" stroke="#5e3616" stroke-width="2"/>`+paw(172,120,0)+arrow('M152 80 H194')+`<polygon points="148,80 156,75 156,85" fill="#ef6f9a"/><polygon points="198,80 190,75 190,85" fill="#ef6f9a"/>`,
  glad:()=>arm(94,140,96,136,108,136)+arm(166,140,164,136,152,136)+paw(108,136,-12)+paw(152,136,12)+arrow('M88 152 V120')+arrow('M172 152 V120')+`<polygon points="88,116 83,124 93,124" fill="#ef6f9a"/><polygon points="172,116 167,124 177,124" fill="#ef6f9a"/>`,
  ledsen:()=>arm(92,138,84,114,96,94)+arm(168,138,176,114,164,94)+paw(96,94,-15)+paw(164,94,15)+arrow('M80 98 V126')+arrow('M180 98 V126')+`<polygon points="80,130 75,122 85,122" fill="#ef6f9a"/><polygon points="180,130 175,122 185,122" fill="#ef6f9a"/>`,
  sova:()=>arm(164,134,178,108,166,88)+paw(164,86,18)+paw(173,92,24),
  ata:()=>arm(164,136,164,116,148,104)+paw(146,104,-25)+arrow('M170 116 L152 104')+`<polygon points="149,102 158,102 153,110" fill="#ef6f9a"/>`,
  dricka:()=>arm(164,136,174,116,162,102)+`<path d="M160 88 C146 88 146 110 160 110" fill="none" stroke="#e2b278" stroke-width="11" stroke-linecap="round"/><path d="M160 88 C146 88 146 110 160 110" fill="none" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round"/>`+arrow('M172 114 Q165 96 150 92'),
  katt:()=>arm(92,138,82,112,96,92)+arm(168,138,178,112,164,92)+paw(96,92,-20)+paw(164,92,20)+arrow('M88 88 H60')+arrow('M172 88 H200')+`<polygon points="56,88 64,83 64,93" fill="#ef6f9a"/><polygon points="204,88 196,83 196,93" fill="#ef6f9a"/>`,
  hast:()=>arm(164,134,182,96,174,64)+`<rect x="163" y="32" width="9.5" height="27" rx="4.7" fill="#e2b278" stroke="#5e3616" stroke-width="2"/><rect x="174.5" y="34" width="9.5" height="26" rx="4.7" fill="#e2b278" stroke="#5e3616" stroke-width="2"/>`+paw(173,63,10)+arrow('M162 26 Q174 18 186 26'),
  hjarta:()=>arm(94,142,98,136,112,136)+arm(166,142,162,136,148,136)+`<path d="M130 160 C102 140 96 121 113 114 C122 111 128 118 130 124 C132 118 138 111 147 114 C164 121 158 140 130 160 Z" fill="#ef6f9a" stroke="#be185d" stroke-width="1.8" opacity=".92"/>`+paw(112,136,-25)+paw(148,136,25),
  bok:()=>arm(92,144,88,144,92,144)+arm(168,144,172,144,168,144)+`<path d="M88 124 L130 132 L172 124 L172 160 L130 168 L88 160 Z" fill="#fff" stroke="#2f8f83" stroke-width="2.5"/><line x1="130" y1="132" x2="130" y2="168" stroke="#2f8f83" stroke-width="2.5"/>`+paw(92,146,-10)+paw(168,146,10),
  hus:()=>arm(94,140,98,128,114,122)+arm(166,140,162,128,146,122)+`<polyline points="82,146 130,111 178,146" fill="none" stroke="#ffd166" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="82,146 130,111 178,146" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`+paw(114,122,-32)+paw(146,122,32),
  sol:()=>arm(164,132,184,100,186,68)+`<circle cx="194" cy="42" r="16" fill="#ffd166" stroke="#d97706" stroke-width="2"/>`+arrow('M173 42 A21 21 0 1 1 215 42')+paw(186,66,0),
  regn:()=>arm(92,138,82,114,86,96)+arm(168,138,178,114,174,96)+paw(86,96,0)+paw(174,96,0)+arrow('M86 112 V148')+arrow('M174 112 V148')+`<path d="M74 128 Q71 134 74 137 Q77 134 74 128 Z" fill="#38bdf8"/><path d="M186 128 Q183 134 186 137 Q189 134 186 128 Z" fill="#38bdf8"/>`
 };

 return`<div class="sketch" style="max-width:288px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
  <svg viewBox="0 0 260 184" width="260" height="184" role="img" aria-label="Capy visar tecken" style="display:block;margin:0 auto">
   <defs>
    <linearGradient id="${uid}fur" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0%" stop-color="#e4b67c"/>
     <stop offset="100%" stop-color="#b57a3e"/>
    </linearGradient>
    <linearGradient id="${uid}sn" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0%" stop-color="#8b5528"/>
     <stop offset="100%" stop-color="#613716"/>
    </linearGradient>
   </defs>
   <ellipse cx="130" cy="175" rx="56" ry="6" fill="rgba(35,64,59,.15)"/>
   <ellipse cx="130" cy="152" rx="46" ry="27" fill="url(#${uid}fur)" stroke="#6e411d" stroke-width="2"/>
   <path d="M 96 124 Q 130 135 164 124 L 160 136 Q 130 146 100 136 Z" fill="#2f8f83" stroke="#1e5e56" stroke-width="1.8"/>
   <ellipse cx="97" cy="53" rx="11.5" ry="14.5" transform="rotate(-22 97 53)" fill="#6e411d"/>
   <ellipse cx="98" cy="54" rx="6" ry="9" transform="rotate(-22 98 54)" fill="#9d6334"/>
   <ellipse cx="163" cy="53" rx="11.5" ry="14.5" transform="rotate(22 163 53)" fill="#6e411d"/>
   <ellipse cx="162" cy="54" rx="6" ry="9" transform="rotate(22 162 54)" fill="#9d6334"/>
   <path d="M89 80 C89 53 105 45 130 45 C155 45 171 53 171 80 C171 107 155 117 130 117 C105 117 89 107 89 80 Z" fill="url(#${uid}fur)" stroke="#6e411d" stroke-width="2"/>
   <ellipse cx="102" cy="88" rx="8.5" ry="5" fill="#ef6f9a" opacity=".32"/>
   <ellipse cx="158" cy="88" rx="8.5" ry="5" fill="#ef6f9a" opacity=".32"/>
   <path d="M107 64 Q113 61 119 64" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round" fill="none"/>
   <path d="M141 64 Q147 61 153 64" stroke="#5e3616" stroke-width="2.2" stroke-linecap="round" fill="none"/>
   <rect x="107" y="79" width="46" height="32" rx="16" fill="url(#${uid}sn)"/>
   <ellipse cx="120" cy="90" rx="2.8" ry="3.8" transform="rotate(-14 120 90)" fill="#2b1608"/>
   <ellipse cx="140" cy="90" rx="2.8" ry="3.8" transform="rotate(14 140 90)" fill="#2b1608"/>
   ${faceMood}
   ${(overlays[id]||overlays.hej)()}
  </svg>
 </div>`;
}

function renderVisual(item){
 const svgHtml=item.v();
 if(!item.img)return svgHtml;
 const safeSrc=String(item.img).replace(/"/g,'&quot;');
 return`<div class="sketch" style="max-width:288px;background:linear-gradient(180deg,#f5fcfa 0%,#e2f3ee 100%);border:3px solid var(--acc);padding:8px">
  <img src="${safeSrc}" alt="Teckenspråksbild" style="width:100%;max-height:190px;object-fit:contain;border-radius:14px;display:block;margin:0 auto" onerror="this.parentElement.outerHTML=this.nextElementSibling.innerHTML">
  <template>${svgHtml}</template>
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
 {q:'Vilken bokstav i svenska handalfabetet är detta?',a:'A',o:['A','B','I','Y'],v:()=>handSvg('letA'),
  how:{t:'fact',tx:'Handform: Knyt fingrarna och lägg tummen rakt upp utmed pekfingrets sida.',tip:'Tummen står rakt upp bredvid knogen – till skillnad från JA där tummen ligger över fingrarna.'}},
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
 {q:'Vilken siffra visas här (5 + 3)?',a:'8',o:['8','6','7','10'],v:()=>handSvg('num8'),
  how:{t:'fact',tx:'Tvåhandssiffra 8: Ena handen visar 5 och den andra visar 3.',tip:'5 + 3 = 8!'}},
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
  v:renderVisual(item),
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