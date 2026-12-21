(function(){
if(!document.getElementById('tufs-styles')){
 const st=document.createElement('style');st.id='tufs-styles';
 st.textContent=`
.tf-tail{transform-box:fill-box;transform-origin:6% 76%;animation:tfTail 2.8s ease-in-out infinite}
.tf-tail-ok{transform-box:fill-box;transform-origin:6% 76%;animation:tfTailOk .3s ease-in-out infinite}
.tf-body{transform-box:fill-box;transform-origin:50% 94%;animation:tfBreathe 3.2s ease-in-out infinite}
.tf-head{transform-box:fill-box;transform-origin:50% 91%;animation:tfHead 4s ease-in-out infinite}
.tf-ear-l{transform-box:fill-box;transform-origin:82% 84%;animation:tfEarL 3.8s ease-in-out infinite}
.tf-ear-r{transform-box:fill-box;transform-origin:18% 84%;animation:tfEarR 3.8s ease-in-out infinite}
@keyframes tfTail{0%,100%{transform:rotate(-4.5deg)}50%{transform:rotate(5.5deg)}}
@keyframes tfTailOk{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(12deg)}}
@keyframes tfBreathe{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.026) translateY(-1px)}}
@keyframes tfHead{0%,100%{transform:rotate(-1deg) translateY(0)}50%{transform:rotate(1.6deg) translateY(-1px)}}
@keyframes tfEarL{0%,100%{transform:rotate(0deg)}42%{transform:rotate(-4deg)}52%{transform:rotate(2deg)}88%{transform:rotate(-2deg)}}
@keyframes tfEarR{0%,100%{transform:rotate(0deg)}42%{transform:rotate(4deg)}52%{transform:rotate(-2deg)}88%{transform:rotate(2deg)}}
.tf-av-grid{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;align-items:stretch}
.tf-av-grid.has-mute{grid-template-columns:1fr 1fr auto;grid-template-rows:auto auto}
.tf-av-grid>*{min-width:0!important;flex:none!important}
.tf-av-grid button.tf-av-btn{display:flex;align-items:center;justify-content:center;gap:6px;padding:10px 8px;min-height:48px;font-size:17px;font-weight:600;white-space:nowrap}
.tf-av-grid button.tf-mute{grid-column:3;grid-row:1/span 2;width:52px;padding:0;font-size:22px;display:flex;align-items:center;justify-content:center}
`;
 document.head.appendChild(st);
}

const TUFS_ICON='<svg viewBox="0 0 32 32" width="22" height="22" style="flex:0 0 auto;display:block" aria-hidden="true">'
 +'<circle cx="8" cy="10" r="5.5" fill="#fff8ee" stroke="#b8491e" stroke-width="1.3"/><circle cx="8.5" cy="10.5" r="3.6" fill="#ec6f39"/>'
 +'<circle cx="24" cy="10" r="5.5" fill="#fff8ee" stroke="#b8491e" stroke-width="1.3"/><circle cx="23.5" cy="10.5" r="3.6" fill="#ec6f39"/>'
 +'<ellipse cx="16" cy="18" rx="11.5" ry="9.5" fill="#ec6f39" stroke="#b8491e" stroke-width="1.3"/>'
 +'<ellipse cx="11.5" cy="21" rx="4.5" ry="3.2" fill="#fff8ee"/><ellipse cx="20.5" cy="21" rx="4.5" ry="3.2" fill="#fff8ee"/><ellipse cx="16" cy="21.5" rx="5.2" ry="3.6" fill="#fff8ee"/>'
 +'<ellipse cx="11.5" cy="14" rx="2.2" ry="1.2" transform="rotate(-14 11.5 14)" fill="#fff8ee"/><ellipse cx="20.5" cy="14" rx="2.2" ry="1.2" transform="rotate(14 20.5 14)" fill="#fff8ee"/>'
 +'<circle cx="11.5" cy="17.5" r="2.1" fill="#28140b"/><circle cx="12.2" cy="16.8" r=".8" fill="#fff"/>'
 +'<circle cx="20.5" cy="17.5" r="2.1" fill="#28140b"/><circle cx="21.2" cy="16.8" r=".8" fill="#fff"/>'
 +'<ellipse cx="16" cy="19.5" rx="1.6" ry="1.1" fill="#28140b"/></svg>';

const FULL_TOP=['mariniere','santa_suit','lucia_gown','witch_outfit','princess_gown','huntrix_outfit','rbow'];
const EDGE_COL={mariniere:'#1e3a8a',santa_suit:'#991b1b',lucia_gown:'#94a3b8',witch_outfit:'#1e1b4b',princess_gown:'#be185d',huntrix_outfit:'#18181b',rbow:'#6d28d9'};
const GLASS_IDS=['shades','round_glasses','heart_glasses','aviator_glasses','cyber_visor'];
const SCARF_IDS=['scarf','blue_scarf','rainbow_scarf','royal_boa'];
const HAT_TX={
 bow:'translate(3,-3)',
 mandarin:'translate(120,40) scale(1.02) translate(-120,-42)',
 unicorn:'translate(120,40) scale(1.02) translate(-120,-42)',
 straw:'translate(120,41) scale(1.1,1.02) translate(-120,-42)',
 santa_hat:'translate(120,41) scale(1.08,1.02) translate(-120,-42)',
 beret:'translate(120,41) scale(1.06,1.02) translate(-120,-42)',
 gingerbread_hat:'translate(120,41) scale(1.06,1.02) translate(-120,-42)',
 wizard:'translate(120,41) scale(1.08,1.02) translate(-120,-42)',
 top:'translate(120,41) scale(1.06,1.02) translate(-120,-42)',
 lucia:'translate(120,41) scale(1.08,1.02) translate(-120,-42)',
 crown:'translate(120,41) scale(1.07,1.04) translate(-120,-42)',
 witch_hat:'translate(120,41) scale(1.08,1.02) translate(-120,-42)',
 riding_helmet:'translate(120,41) scale(1.12,1.05) translate(-120,-42)',
 cat_headphones:'translate(120,41) scale(1.17,1.06) translate(-120,-42)',
 huntrix_hair:'translate(120,41) scale(1.14,1.04) translate(-120,-42)'
};
const HD_POS={
 baguette:[174,118,.88,22],candycane:[172,118,.9,2],gingerbread:[173,121,.92,-8],
 candle:[173,118,.92,-20],gift_sack:[175,119,.88,-10],wand:[174,114,.9,0],
 apple:[171,122,.92,-18],pencil:[174,115,.88,12],brush:[174,116,.88,12],
 book:[174,120,.88,-10],magnifier:[174,119,.9,6],boba:[173,119,.9,-20],
 pumpkin_lantern:[174,120,.9,-22],riding_crop:[175,115,.88,14],
 star_wand:[175,113,.88,2],demon_sword:[176,114,.86,10]
};
const RB_COLS=['#ef5b5b','#ff9f1c','#ffd166','#4caf7a','#4a90e2','#a066d3'];

function drawTufsOutfit(sk,bp,clipId,id){
 if(!sk||sk.id==='cape'||sk.id==='royal')return'';
 const eCol=EDGE_COL[sk.id]||sk.sh||'#b8491e';
 let s='<g clip-path="url(#'+clipId+')">';
 if(sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt'){
  const skP='M62 127 Q120 136 178 127 L180 174 H60 Z';
  s+='<path d="'+skP+'" fill="'+sk.col+'"/>'
   +'<path d="M62 127 Q120 136 178 127" stroke="'+sk.hi+'" stroke-width="5.2" fill="none"/>'
   +'<path d="M93 132 L89 172 M120 135 V172 M147 132 L151 172" stroke="'+sk.sh+'" stroke-width="1.6" opacity=".45"/>';
  if(sk.id==='sskirt')s+=[[91,148],[120,144],[149,148],[105,159],[135,159]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.1" fill="#ffd166"/>').join('');
  s+='<path d="'+bp+'" fill="none" stroke="'+sk.sh+'" stroke-width="3.2" clip-path="url(#tfsk'+id+')"/>';
  s+='</g><defs><clipPath id="tfsk'+id+'"><path d="'+skP+'"/></clipPath></defs>';
  return s;
 }
 if(sk.id==='mariniere'){
  const tP='M60 88 H180 V145 Q120 153 60 145 Z';
  s+='<clipPath id="tfhem'+id+'"><path d="'+tP+'"/></clipPath><g clip-path="url(#tfhem'+id+')">'
   +'<rect x="60" y="88" width="120" height="66" fill="#fff"/>';
  [96,105,114,123,132,141].forEach(y=>{s+='<rect x="60" y="'+y+'" width="120" height="3.8" fill="'+sk.sh+'"/>';});
  s+='<path d="M96 96 Q120 109 144 96" fill="none" stroke="#ef4444" stroke-width="3.4" stroke-linecap="round"/>'
   +'<path d="M62 144 Q120 152 178 144" fill="none" stroke="'+sk.sh+'" stroke-width="2.4"/>'
   +'<path d="'+bp+'" fill="none" stroke="'+eCol+'" stroke-width="3.4"/></g>';
  return s+'</g>';
 }
 if(sk.id==='santa_suit'){
  const tP='M60 88 H180 V146 Q120 153 60 146 Z';
  s+='<clipPath id="tfhem'+id+'"><path d="'+tP+'"/></clipPath><g clip-path="url(#tfhem'+id+')">'
   +'<rect x="60" y="88" width="120" height="66" fill="'+sk.col+'"/>'
   +'<rect x="115.5" y="88" width="9" height="66" fill="#fff"/>'
   +'<path d="M62 143 Q120 150 178 143" fill="none" stroke="#fff" stroke-width="7.5"/>'
   +'<path d="M62 126 Q120 133 178 126" stroke="#1e293b" stroke-width="6.2" fill="none"/>'
   +'<rect x="112.5" y="124" width="15" height="11" rx="2" fill="none" stroke="#ffd166" stroke-width="2.3"/>'
   +'<path d="'+bp+'" fill="none" stroke="'+eCol+'" stroke-width="3.4"/></g>';
  return s+'</g>';
 }
 if(sk.id==='lucia_gown'){
  s+='<rect x="60" y="88" width="120" height="86" fill="#fff"/>'
   +'<path d="M60 160 Q120 166 180 160 V174 H60 Z" fill="#f1f5f9"/>'
   +'<path d="M62 125 Q120 133 178 125" stroke="#dc2626" stroke-width="5.8" fill="none"/>'
   +'<polygon points="120,129 112.5,124.5 112.5,133.5" fill="#dc2626"/>'
   +'<polygon points="120,129 127.5,124.5 127.5,133.5" fill="#dc2626"/>'
   +'<circle cx="120" cy="129" r="2.4" fill="#b91c1c"/>';
 }else if(sk.id==='witch_outfit'){
  s+='<rect x="60" y="88" width="120" height="86" fill="'+sk.col+'"/>'
   +'<path d="M62 125 Q120 133 178 125" stroke="'+sk.hi+'" stroke-width="5.8" fill="none"/>'
   +'<rect x="113" y="123" width="14" height="11" rx="2" fill="none" stroke="#ffd166" stroke-width="2.2"/>'
   +[[91,146],[120,143],[149,146],[105,158],[135,158]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="#ffd166"/>').join('');
 }else if(sk.id==='princess_gown'){
  s+='<path d="M60 88 H180 V128 Q120 135 60 128 Z" fill="'+sk.hi+'"/>'
   +'<path d="M60 127 Q120 135 180 127 V174 H60 Z" fill="'+sk.col+'"/>'
   +'<path d="M64 154 Q92 163 120 154 Q148 163 176 154" fill="none" stroke="#ffd166" stroke-width="3.2"/>'
   +'<circle cx="120" cy="130" r="4.2" fill="#38bdf8" stroke="#ffd166" stroke-width="1.5"/>';
 }else if(sk.id==='huntrix_outfit'){
  s+='<path d="M60 88 H180 V128 Q120 135 60 128 Z" fill="'+sk.col+'"/>'
   +'<rect x="112" y="88" width="16" height="46" fill="#fff"/>'
   +'<path d="M60 127 Q120 135 180 127 V174 H60 Z" fill="'+sk.hi+'"/>'
   +'<path d="M62 128 Q120 135 178 128" stroke="#ffd166" stroke-width="4.8" fill="none"/>'
   +'<path d="M92 132 Q108 145 124 132" fill="none" stroke="#22d3ee" stroke-width="2.5"/>';
 }else if(sk.id==='rbow'){
  RB_COLS.forEach((c,i)=>{
   const yy=88+i*13.8;
   s+='<path d="M60 '+yy+' Q120 '+(yy+5)+' 180 '+yy+' V'+(yy+15)+' Q120 '+(yy+20)+' 60 '+(yy+15)+' Z" fill="'+c+'"/>';
  });
 }
 s+='<path d="'+bp+'" fill="none" stroke="'+eCol+'" stroke-width="3.4"/>';
 return s+'</g>';
}

function drawTufsSleeveFill(sk,side){
 if(!sk||!FULL_TOP.includes(sk.id))return'';
 if(side==='hold'){
  let s='<g transform="translate(154,119) rotate(-22)">';
  if(sk.id==='mariniere'){
   s+='<rect x="-24" y="-20" width="34" height="44" fill="#fff"/>';
   [-14,-6,2,10,18].forEach(y=>{s+='<rect x="-24" y="'+y+'" width="34" height="3.2" fill="'+sk.sh+'"/>';});
   s+='<rect x="7" y="-20" width="3" height="44" fill="'+sk.sh+'"/>';
  }else if(sk.id==='santa_suit'){
   s+='<rect x="-24" y="-20" width="34" height="44" fill="'+sk.col+'"/><rect x="4" y="-20" width="6.5" height="44" fill="#fff"/>';
  }else if(sk.id==='lucia_gown'){
   s+='<rect x="-24" y="-20" width="34" height="44" fill="#fff"/><rect x="6" y="-20" width="3.5" height="44" fill="#e2e8f0"/>';
  }else if(sk.id==='witch_outfit'){
   s+='<rect x="-24" y="-20" width="34" height="44" fill="'+sk.col+'"/><rect x="5" y="-20" width="4.5" height="44" fill="'+sk.hi+'"/>';
  }else if(sk.id==='princess_gown'){
   s+='<rect x="-24" y="-20" width="26" height="44" fill="'+sk.hi+'"/><rect x="0" y="-20" width="3.2" height="44" fill="#ffd166"/>';
  }else if(sk.id==='huntrix_outfit'){
   s+='<rect x="-24" y="-20" width="34" height="44" fill="'+sk.col+'"/><rect x="5" y="-20" width="4.5" height="44" fill="#ffd166"/>';
  }else if(sk.id==='rbow'){
   RB_COLS.forEach((c,i)=>{s+='<rect x="'+(-22+i*5.2)+'" y="-20" width="6" height="44" fill="'+c+'"/>';});
  }
  return s+'</g>';
 }
 const cx=side==='l'?82:158,ang=side==='l'?28:-28;
 let s='<g transform="translate('+cx+',116) rotate('+ang+')">';
 if(sk.id==='mariniere'){
  s+='<rect x="-22" y="-18" width="44" height="30" fill="#fff"/>';
  [-12,-5,2,9].forEach(y=>{s+='<rect x="-22" y="'+y+'" width="44" height="3.2" fill="'+sk.sh+'"/>';});
  s+='<rect x="-22" y="10" width="44" height="2.4" fill="'+sk.sh+'"/>';
 }else if(sk.id==='santa_suit'){
  s+='<rect x="-22" y="-18" width="44" height="30" fill="'+sk.col+'"/><rect x="-22" y="7" width="44" height="6" fill="#fff"/>';
 }else if(sk.id==='lucia_gown'){
  s+='<rect x="-22" y="-18" width="44" height="30" fill="#fff"/><rect x="-22" y="9" width="44" height="3.5" fill="#e2e8f0"/>';
 }else if(sk.id==='witch_outfit'){
  s+='<rect x="-22" y="-18" width="44" height="30" fill="'+sk.col+'"/><rect x="-22" y="7.5" width="44" height="4.5" fill="'+sk.hi+'"/>';
 }else if(sk.id==='princess_gown'){
  s+='<rect x="-22" y="-18" width="44" height="21" fill="'+sk.hi+'"/><rect x="-22" y="2" width="44" height="3" fill="#ffd166"/>';
 }else if(sk.id==='huntrix_outfit'){
  s+='<rect x="-22" y="-18" width="44" height="30" fill="'+sk.col+'"/><rect x="-22" y="7.5" width="44" height="4.5" fill="#ffd166"/>';
 }else if(sk.id==='rbow'){
  RB_COLS.forEach((c,i)=>{s+='<rect x="-22" y="'+(-18+i*5)+'" width="44" height="5.8" fill="'+c+'"/>';});
 }
 return s+'</g>';
}

let tfUid=0;
function drawTufs(w=240,mood=''){
 const id=++tfUid;
 const list=typeof ITEMS!=='undefined'&&Array.isArray(ITEMS)?ITEMS:[];
 const worn=(typeof S!=='undefined'&&S.worn&&typeof S.worn==='object')?S.worn:{};
 const it=k=>list.find(i=>i.id===worn[k]);
 const sk=it('skirt'),sh=it('shoes'),ha=it('hat'),rawAcc=it('acc');
 const hd=it('hand')||(rawAcc&&rawAcc.slot==='hand'?rawAcc:null);
 const ac=rawAcc&&rawAcc.slot==='acc'?rawAcc:null;
 const pet=it('pet')||(rawAcc&&rawAcc.slot==='pet'?rawAcc:null);
 const an=typeof avAnim!=='undefined'?avAnim:'';
 const happy=mood==='ok'||an==='jump'||an==='pet',think=mood==='bad',avo=!!(ha&&ha.id==='avocado');
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192';
 const hasFullTop=!!(sk&&FULL_TOP.includes(sk.id));
 const hasScarf=!!(ac&&SCARF_IDS.includes(ac.id));
 const bp='M94 88 C74 100 68 124 73 148 C77 165 96 170 120 170 C144 170 163 165 167 148 C172 124 166 100 146 88 Z';
 const hp='M120 40 C143 40 161 50 164 68 C167 85 153 98 120 99 C87 98 73 85 76 68 C79 50 97 40 120 40 Z';
 const hRim='M93 96 C80 91 74 80 76 68 C79 50 97 40 120 40 C143 40 161 50 164 68 C166 80 160 91 147 96';
 const tp='M140 134 C156 132 169 124 179 109 C188 94 198 79 212 78 C227 77 235 91 230 107 C225 123 214 140 198 148 C181 157 159 158 139 149 Z';
 const lArmP='M92 103 C74 107 62 123 68 137 C73 146 88 144 96 133 C101 126 100 112 95 104 Z';
 const rArmP='M148 103 C166 107 178 123 172 137 C167 146 152 144 144 133 C139 126 140 112 145 104 Z';
 const rHoldP='M147 104 C159 107 171 114 174 124 C176 132 169 138 159 136 C152 134 145 129 142 123 Z';
 const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,'C'):'';
 const ED='#b8491e',armEdge=hasFullTop?(EDGE_COL[sk.id]||ED):ED,CR='#fff8ee',CRS='#ebd0b3',EYE='#28140b';

 let s='<svg viewBox="'+vb+'" width="'+w+'" role="img" aria-label="Tufs">'
  +'<defs>'
  +'<linearGradient id="tfhg'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fb9c61"/><stop offset="58%" stop-color="#ec6f39"/><stop offset="100%" stop-color="#d35425"/></linearGradient>'
  +'<linearGradient id="tfbg'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f27d43"/><stop offset="65%" stop-color="#df612d"/><stop offset="100%" stop-color="#c84f21"/></linearGradient>'
  +'<linearGradient id="tfbl'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#73402a"/><stop offset="100%" stop-color="#4d2618"/></linearGradient>'
  +'<linearGradient id="tfta'+id+'" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#c95021"/><stop offset="55%" stop-color="#ee743c"/><stop offset="100%" stop-color="#f9965b"/></linearGradient>'
  +'<linearGradient id="tftip'+id+'" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#6e3824"/><stop offset="100%" stop-color="#4a2316"/></linearGradient>'
  +'<linearGradient id="tfear'+id+'" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#f4874b"/><stop offset="100%" stop-color="#d15324"/></linearGradient>'
  +'<clipPath id="tfcb'+id+'"><path d="'+bp+'"/></clipPath>'
  +'<clipPath id="tfch'+id+'"><path d="'+hp+'"/></clipPath>'
  +'<clipPath id="tfct'+id+'"><path d="'+tp+'"/></clipPath>'
  +'<clipPath id="tfal'+id+'"><path d="'+lArmP+'"/></clipPath>'
  +'<clipPath id="tfar'+id+'"><path d="'+rArmP+'"/></clipPath>'
  +'<clipPath id="tfah'+id+'"><path d="'+rHoldP+'"/></clipPath>'
  +'</defs>';

 if(bg&&typeof drawScene==='function')s+=drawScene((typeof S!=='undefined'&&S.scene)||'winter',id);
 s+='<ellipse cx="120" cy="175" rx="56" ry="8.5" fill="'+(bg?'rgba(15,23,42,.21)':'rgba(35,64,59,.15)')+'"/>'
  +'<ellipse cx="182" cy="169" rx="24" ry="5" fill="'+(bg?'rgba(15,23,42,.12)':'rgba(35,64,59,.09)')+'"/>'
  +(sBack?'<g transform="translate(0,-6)">'+sBack+'</g>':'')
  +'<g class="'+(happy?'tf-tail-ok':'tf-tail')+'"><path d="'+tp+'" fill="url(#tfta'+id+')"/><g clip-path="url(#tfct'+id+')">'
  +'<path d="M149 126 Q156 143 153 161" stroke="#fff2de" stroke-width="8.5" fill="none" stroke-linecap="round"/>'
  +'<path d="M162 114 Q173 136 178 160" stroke="#fff2de" stroke-width="9.5" fill="none" stroke-linecap="round"/>'
  +'<path d="M177 100 Q194 118 208 145" stroke="#fff2de" stroke-width="10" fill="none" stroke-linecap="round"/>'
  +'<path d="M189 90 Q209 103 228 122" stroke="#fff2de" stroke-width="9.5" fill="none" stroke-linecap="round"/>'
  +'<ellipse cx="222" cy="78" rx="20" ry="13" transform="rotate(36 222 78)" fill="url(#tftip'+id+')"/>'
  +'<path d="M170 120 Q188 91 210 83" stroke="#ffc499" stroke-width="3.6" fill="none" opacity=".38" stroke-linecap="round"/></g>'
  +'<path d="'+tp+'" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/></g>';

 if(sk&&(sk.id==='cape'||sk.id==='royal')){
  s+='<path d="M88 94 Q120 90 152 94 L176 164 Q120 172 64 164 Z" fill="'+sk.col+'"/>';
  if(sk.id==='royal')s+='<path d="M64 156 Q120 163 176 156 L176 164 Q120 172 64 164 Z" fill="#fff"/><circle cx="88" cy="161" r="1.8" fill="#222"/><circle cx="120" cy="163" r="1.8" fill="#222"/><circle cx="152" cy="161" r="1.8" fill="#222"/>';
 }

 s+='<g class="tf-body"><path d="'+bp+'" fill="url(#tfbg'+id+')" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/>'
  +'<ellipse cx="120" cy="144" rx="31" ry="23" fill="url(#tfbl'+id+')"/><ellipse cx="120" cy="135" rx="18" ry="8.5" fill="#9b5f43" opacity=".22"/>';
 if(!hasFullTop){
  s+='<path d="M92 90 C88 99 89 109 96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114 C151 109 152 99 148 90 Z" fill="'+CR+'"/>'
   +'<path d="M96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114" fill="none" stroke="'+CRS+'" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>';
 }
 s+=drawTufsOutfit(sk,bp,'tfcb'+id,id);
 s+='<ellipse cx="120" cy="99" rx="22" ry="5.6" fill="#28140b" opacity=".1"/>';

 if(sh&&typeof drawShoeSide==='function'){
  const sy=sh.id==='skate'?163.5:(sh.id==='boot'||sh.id==='riding_boots')?167:168.5;
  const ss=sh.id==='skate'?0.93:0.95;
  s+='<rect x="85" y="152" width="15" height="16" rx="6" fill="url(#tfbl'+id+')"/>'
   +'<rect x="140" y="152" width="15" height="16" rx="6" fill="url(#tfbl'+id+')"/>'
   +drawShoeSide(sh,93,sy,0,-1,ss)+drawShoeSide(sh,147,sy,0,1,ss);
 }else{
  s+='<ellipse cx="90" cy="163" rx="14.5" ry="8.5" fill="url(#tfbl'+id+')"/><ellipse cx="88" cy="160" rx="8.5" ry="3" fill="#8a5239" opacity=".28"/><circle cx="82.5" cy="165" r="3.6" fill="#4b2618"/><circle cx="90" cy="166.5" r="3.8" fill="#4b2618"/><circle cx="97.5" cy="165" r="3.5" fill="#4b2618"/>'
   +'<ellipse cx="150" cy="163" rx="14.5" ry="8.5" fill="url(#tfbl'+id+')"/><ellipse cx="152" cy="160" rx="8.5" ry="3" fill="#8a5239" opacity=".28"/><circle cx="142.5" cy="165" r="3.5" fill="#4b2618"/><circle cx="150" cy="166.5" r="3.8" fill="#4b2618"/><circle cx="157.5" cy="165" r="3.6" fill="#4b2618"/>';
 }

 // Vänster arm med formklippt ärm
 s+='<g '+(happy?'transform="translate(0,-3) rotate(18 88 112)"':'')+'>'
  +'<g clip-path="url(#tfal'+id+')"><path d="'+lArmP+'" fill="url(#tfbg'+id+')"/>'+drawTufsSleeveFill(sk,'l')+'</g>'
  +'<path d="'+lArmP+'" fill="none" stroke="'+armEdge+'" stroke-width="1.7" stroke-linejoin="round"/>'
  +'<ellipse cx="78" cy="133" rx="9.5" ry="8.2" transform="rotate(-22 78 133)" fill="url(#tfbl'+id+')" stroke="#3d1e12" stroke-width="1.1"/>'
  +'<ellipse cx="76" cy="130" rx="4.2" ry="2.2" transform="rotate(-22 76 130)" fill="#8f563c" opacity=".32"/></g>';

 // Höger arm (håller pryl eller vilar)
 if(hd&&typeof drawHeldItem==='function'){
  const hp=HD_POS[hd.id]||[174,118,.9,-10];
  s+='<g '+(happy?'transform="translate(0,-3) rotate(-8 150 112)"':'')+'>'
   +'<g clip-path="url(#tfah'+id+')"><path d="'+rHoldP+'" fill="url(#tfbg'+id+')"/>'+drawTufsSleeveFill(sk,'hold')+'</g>'
   +'<path d="'+rHoldP+'" fill="none" stroke="'+armEdge+'" stroke-width="1.7" stroke-linejoin="round"/>'
   +drawHeldItem(hd,hp[0],hp[1],hp[2],hp[3],0,happy)
   +'<ellipse cx="168" cy="128" rx="8.2" ry="7.2" fill="url(#tfbl'+id+')" stroke="#3d1e12" stroke-width="1.2"/>'
   +'<ellipse cx="166.5" cy="125.5" rx="3.4" ry="1.9" fill="#8f563c" opacity=".34"/></g>';
 }else{
  s+='<g '+(happy?'transform="translate(0,-3) rotate(-18 152 112)"':'')+'>'
   +'<g clip-path="url(#tfar'+id+')"><path d="'+rArmP+'" fill="url(#tfbg'+id+')"/>'+drawTufsSleeveFill(sk,'r')+'</g>'
   +'<path d="'+rArmP+'" fill="none" stroke="'+armEdge+'" stroke-width="1.7" stroke-linejoin="round"/>'
   +'<ellipse cx="162" cy="133" rx="9.5" ry="8.2" transform="rotate(22 162 133)" fill="url(#tfbl'+id+')" stroke="#3d1e12" stroke-width="1.1"/>'
   +'<ellipse cx="164" cy="130" rx="4.2" ry="2.2" transform="rotate(22 164 130)" fill="#8f563c" opacity=".32"/></g>';
 }
 s+='</g>';

 if(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf){
  s+='<path d="M90 96 Q120 105 150 96" stroke="'+sk.col+'" stroke-width="7" fill="none" stroke-linecap="round"/>';
  if(sk.id==='royal')s+='<path d="M91 94 Q120 103 149 94" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  s+='<circle cx="120" cy="102" r="4.2" fill="#ffd166"/>';
 }
 if(ac){
  if(hasScarf&&typeof drawScarfShape==='function')s+=drawScarfShape(ac,88,95,120,105,152,95,11.5,131,99,12,26);
  else if(typeof drawNeckAcc==='function')s+='<g transform="translate(120,96) scale(0.92,0.96) translate(-120,-100)">'+drawNeckAcc(ac,'C')+'</g>';
 }

 s+='<g class="'+(think?'av-head av-head-think':'tf-head')+'">';
 if(avo&&typeof drawAvocadoHoodBack==='function')s+='<g transform="translate(120,39) scale(1.16,0.99) translate(-120,-42)">'+drawAvocadoHoodBack('C')+'</g>';
 if(!avo){
  s+='<g class="tf-ear-l"><path d="M74 60 C63 52 59 35 67 26 C75 18 90 22 103 42 L106 46 L81 66 Z" fill="'+CR+'" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><path d="M76 57 C68 50 65 37 71 30 C77 24 88 28 97 44 Z" fill="url(#tfear'+id+')"/><ellipse cx="82" cy="46" rx="7.5" ry="8.5" transform="rotate(-26 82 46)" fill="#f7a598" opacity=".58"/><path d="M72 44 Q82 42 86 49 Q78 49 74 52 Z" fill="'+CR+'" opacity=".92"/></g>'
   +'<g class="tf-ear-r"><path d="M166 60 C177 52 181 35 173 26 C165 18 150 22 137 42 L134 46 L159 66 Z" fill="'+CR+'" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><path d="M164 57 C172 50 175 37 169 30 C163 24 152 28 143 44 Z" fill="url(#tfear'+id+')"/><ellipse cx="158" cy="46" rx="7.5" ry="8.5" transform="rotate(26 158 46)" fill="#f7a598" opacity=".58"/><path d="M168 44 Q158 42 154 49 Q162 49 166 52 Z" fill="'+CR+'" opacity=".92"/></g>';
 }
 s+='<ellipse cx="77" cy="81" rx="7" ry="5.5" fill="'+CR+'"/><ellipse cx="163" cy="81" rx="7" ry="5.5" fill="'+CR+'"/>';
 if(!ha||ha.id==='bow')s+='<path d="M110 42 Q114 34 119 40 Q123 32 128 40 Q131 36 133 42 Z" fill="#fb9c61" stroke="'+ED+'" stroke-width="1.4" stroke-linejoin="round"/>';
 s+='<g clip-path="url(#tfch'+id+')"><path d="'+hp+'" fill="url(#tfhg'+id+')"/><ellipse cx="120" cy="49" rx="26" ry="9" fill="#ffd1a1" opacity=".32"/>'
  +'<ellipse cx="94" cy="83" rx="19" ry="14" fill="'+CR+'"/><ellipse cx="146" cy="83" rx="19" ry="14" fill="'+CR+'"/><ellipse cx="120" cy="85" rx="23" ry="15" fill="'+CR+'"/>'
  +'<ellipse cx="96" cy="51.5" rx="7.6" ry="4.3" transform="rotate(-14 96 51.5)" fill="'+CR+'"/><ellipse cx="144" cy="51.5" rx="7.6" ry="4.3" transform="rotate(14 144 51.5)" fill="'+CR+'"/>'
  +'<path d="M86 94 Q120 101 154 94" fill="none" stroke="'+CRS+'" stroke-width="4" opacity=".42"/></g>'
  +'<path d="'+hRim+'" fill="none" stroke="'+ED+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<path d="M95 96.5 Q120 102 145 96.5" fill="none" stroke="#d8b899" stroke-width="1.5" stroke-linecap="round" opacity=".52"/>'
  +'<ellipse cx="84" cy="78.5" rx="9" ry="5" fill="#ff8e8f" opacity=".26"/><ellipse cx="84" cy="78.5" rx="5.6" ry="3.2" fill="#ff8e8f" opacity=".44"/>'
  +'<ellipse cx="156" cy="78.5" rx="9" ry="5" fill="#ff8e8f" opacity=".26"/><ellipse cx="156" cy="78.5" rx="5.6" ry="3.2" fill="#ff8e8f" opacity=".44"/>';

 if(happy){
  s+='<path d="M87.5 68 Q95.5 57.5 103.5 68" stroke="'+EYE+'" stroke-width="3.1" fill="none" stroke-linecap="round"/>'
   +'<path d="M136.5 68 Q144.5 57.5 152.5 68" stroke="'+EYE+'" stroke-width="3.1" fill="none" stroke-linecap="round"/>'
   +'<polygon class="av-spark" points="62,62 63.8,66 68,67.5 63.8,69 62,73 60.2,69 56,67.5 60.2,66" fill="#ffd166"/>'
   +'<polygon class="av-spark" style="animation-delay:200ms" points="178,56 179.4,59 182.6,60 179.4,61 178,64 176.6,61 173.4,60 176.6,59" fill="#ff85ad"/>';
 }else{
  s+='<g class="av-eye">'
   +'<ellipse cx="95.5" cy="66.5" rx="7.8" ry="8.6" fill="'+EYE+'"/><path d="M89.8 70.5 Q95.5 75.5 101.2 70.5 Q95.5 71.8 89.8 70.5 Z" fill="#a4552d" opacity=".8"/><ellipse cx="95.5" cy="65" rx="4.4" ry="5" fill="#1a0b05"/><circle cx="98.2" cy="63" r="3" fill="#fff"/><circle cx="93.6" cy="69.2" r="1.4" fill="#fff"/><circle cx="92.8" cy="62.8" r=".8" fill="#fff" opacity=".8"/>'
   +'<ellipse cx="144.5" cy="66.5" rx="7.8" ry="8.6" fill="'+EYE+'"/><path d="M138.8 70.5 Q144.5 75.5 150.2 70.5 Q144.5 71.8 138.8 70.5 Z" fill="#a4552d" opacity=".8"/><ellipse cx="144.5" cy="65" rx="4.4" ry="5" fill="#1a0b05"/><circle cx="147.2" cy="63" r="3" fill="#fff"/><circle cx="142.6" cy="69.2" r="1.4" fill="#fff"/><circle cx="141.8" cy="62.8" r=".8" fill="#fff" opacity=".8"/>'
   +'</g>';
 }
 s+='<path d="M115.6 73.2 Q120 71 124.4 73.2 Q124 77.6 120 78.6 Q116 77.6 115.6 73.2 Z" fill="'+EYE+'"/><ellipse cx="118.4" cy="73.6" rx="1.6" ry=".9" fill="#fff" opacity=".72"/>'
  +'<path d="M120 78.6 V81.2 M113.5 81.2 Q116.8 84.8 120 81.2 Q123.2 84.8 126.5 81.2" stroke="'+EYE+'" stroke-width="2" fill="none" stroke-linecap="round"/>';
 if(happy)s+='<path d="M116.5 82.8 Q120 88.6 123.5 82.8 Z" fill="#ff8298"/>';
 if(avo&&typeof drawAvocadoHoodFront==='function')s+='<g transform="translate(120,39) scale(1.16,0.99) translate(-120,-42)">'+drawAvocadoHoodFront('C')+'</g>';
 if(ac){
  if(GLASS_IDS.includes(ac.id)&&typeof drawGlassesShape==='function')s+=drawGlassesShape(ac,82.5,55.5,26.5,22,131,55.5,26.5,22,109,65,131,65,0);
  else if(ac.id==='mustache'&&typeof drawMustache==='function')s+=drawMustache(120,79,.88);
  else if(ac.id==='beard'&&typeof drawHeadAcc==='function')s+='<g transform="translate(0,-2)">'+drawHeadAcc(ac,'C')+'</g>';
 }
 if(ha&&!avo&&typeof drawHat==='function'){
  const tx=HAT_TX[ha.id]||'translate(120,41) scale(1.06,1.02) translate(-120,-42)';
  s+='<g transform="'+tx+'">'+drawHat(ha,120,42,'C')+'</g>';
 }
 s+='</g>';
 if(pet&&typeof drawCompanion==='function')s+=drawCompanion(pet,30,154,.95,happy);
 return s+'</svg>';
}

const _origAvSvg=window.avSvg;
if(typeof _origAvSvg==='function'){
 window.avSvg=function(w=240,mood=''){
  if(typeof migratePetSlot==='function')migratePetSlot();
  if(typeof S!=='undefined'&&S.av==='tufs')return drawTufs(w,mood);
  return _origAvSvg(w,mood);
 };
}

function matchAvBtn(el,re){
 if(!el||el.tagName!=='BUTTON')return false;
 const t=(el.textContent||'').trim();
 return t.length>0&&t.length<=16&&re.test(t);
}
function injectTufsBtn(){
 if(typeof view!=='undefined'&&view!=='home'&&view!=='shop')return;
 const app=document.getElementById('app')||document;
 const rows=Array.from(app.querySelectorAll('div')).filter(d=>{
  const kids=Array.from(d.children);
  if(kids.length<3||kids.length>6)return false;
  return kids.some(k=>matchAvBtn(k,/\bcapy\b/i))
   &&kids.some(k=>matchAvBtn(k,/\bpaquito\b/i))
   &&kids.some(k=>matchAvBtn(k,/\b(blomman|häst)\b/i));
 });
 rows.forEach(row=>{
  if(row.querySelector('[data-tufs="1"],button[onclick*="tufs"]'))return;
  const kids=Array.from(row.children);
  const capyBtn=kids.find(k=>matchAvBtn(k,/\bcapy\b/i));
  const avBtns=kids.filter(k=>matchAvBtn(k,/\b(capy|paquito|blomman|häst)\b/i));
  row.classList.add('tf-av-grid');
  avBtns.forEach(b=>b.classList.add('tf-av-btn'));
  const muteBtn=kids.find(k=>k.tagName==='BUTTON'&&(k.getAttribute('aria-label')==='Ljud'||/mute/i.test(k.getAttribute('onclick')||'')||/^[🔊🔇]\s*$/.test((k.textContent||'').trim())));
  if(muteBtn){row.classList.add('has-mute');muteBtn.classList.add('tf-mute');}
  const oc=(capyBtn&&capyBtn.getAttribute('onclick'))||'';
  const tufsOc=/(['"])capy\1/i.test(oc)?oc.replace(/(['"])capy\1/i,'$1tufs$1'):"setAv('tufs')";
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='tf-av-btn';
  btn.setAttribute('data-tufs','1');
  btn.setAttribute('onclick',tufsOc);
  const stageTufs=!!document.querySelector('.stage svg[aria-label="Tufs"]');
  const homeTufs=(typeof view==='undefined'||view==='home')&&typeof S!=='undefined'&&S.av==='tufs';
  if(stageTufs||homeTufs){btn.style.background='var(--acc)';btn.style.color='#fff';}
  btn.innerHTML=TUFS_ICON+'<span>Tufs</span>';
  if(muteBtn)row.insertBefore(btn,muteBtn);else row.appendChild(btn);
 });
}

const _origRender=window.render;
if(typeof _origRender==='function'){
 window.render=function(){_origRender();injectTufsBtn();};
}
})();