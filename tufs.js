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
 const happy=mood==='ok'||an==='jump'||an==='pet',think=mood==='bad',avo=ha&&ha.id==='avocado';
 const bg=w>=120,vb=bg?'-35 0 310 192':'0 0 240 192';
 const hasScarf=ac&&['scarf','blue_scarf','rainbow_scarf','royal_boa'].includes(ac.id);
 const fullRuff=!sk||sk.id==='pskirt'||sk.id==='gskirt'||sk.id==='sskirt';
 const bp='M94 88 C74 100 68 124 73 148 C77 165 96 170 120 170 C144 170 163 165 167 148 C172 124 166 100 146 88 Z';
 const hp='M120 40 C143 40 161 50 164 68 C167 85 153 98 120 99 C87 98 73 85 76 68 C79 50 97 40 120 40 Z';
 const hRim='M93 96 C80 91 74 80 76 68 C79 50 97 40 120 40 C143 40 161 50 164 68 C166 80 160 91 147 96';
 const tp='M140 134 C156 132 169 124 179 109 C188 94 198 79 212 78 C227 77 235 91 230 107 C225 123 214 140 198 148 C181 157 159 158 139 149 Z';
 const sBack=typeof drawBackAcc==='function'?drawBackAcc(ac,'C'):'';
 const sSleeve=(x,y,sw,shh,ang)=>typeof drawSleevePatch==='function'?drawSleevePatch(sk,x,y,sw,shh,ang):'';
 const ED='#b8491e',CR='#fff8ee',CRS='#ebd0b3',EYE='#28140b';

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
  +'</defs>';

 if(bg&&typeof drawScene==='function')s+=drawScene((typeof S!=='undefined'&&S.scene)||'winter',id);
 s+='<ellipse cx="120" cy="175" rx="56" ry="8.5" fill="'+(bg?'rgba(15,23,42,.21)':'rgba(35,64,59,.15)')+'"/>'
  +'<ellipse cx="182" cy="169" rx="24" ry="5" fill="'+(bg?'rgba(15,23,42,.12)':'rgba(35,64,59,.09)')+'"/>'+sBack
  +'<g class="'+(happy?'tf-tail-ok':'tf-tail')+'"><path d="'+tp+'" fill="url(#tfta'+id+')"/><g clip-path="url(#tfct'+id+')">'
  +'<path d="M149 126 Q156 143 153 161" stroke="#fff2de" stroke-width="8.5" fill="none" stroke-linecap="round"/>'
  +'<path d="M162 114 Q173 136 178 160" stroke="#fff2de" stroke-width="9.5" fill="none" stroke-linecap="round"/>'
  +'<path d="M177 100 Q194 118 208 145" stroke="#fff2de" stroke-width="10" fill="none" stroke-linecap="round"/>'
  +'<path d="M189 90 Q209 103 228 122" stroke="#fff2de" stroke-width="9.5" fill="none" stroke-linecap="round"/>'
  +'<ellipse cx="222" cy="78" rx="20" ry="13" transform="rotate(36 222 78)" fill="url(#tftip'+id+')"/>'
  +'<path d="M170 120 Q188 91 210 83" stroke="#ffc499" stroke-width="3.6" fill="none" opacity=".38" stroke-linecap="round"/></g>'
  +'<path d="'+tp+'" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/></g>';

 if(sk&&(sk.id==='cape'||sk.id==='royal')){
  s+='<path d="M82 104 Q120 98 158 104 L172 164 Q120 170 68 164 Z" fill="'+sk.col+'"/>';
  if(sk.id==='royal')s+='<path d="M68 156 Q120 162 172 156 L172 164 Q120 170 68 164 Z" fill="#fff"/><circle cx="90" cy="161" r="1.8" fill="#222"/><circle cx="120" cy="162" r="1.8" fill="#222"/><circle cx="150" cy="161" r="1.8" fill="#222"/>';
 }

 s+='<g class="tf-body"><path d="'+bp+'" fill="url(#tfbg'+id+')" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/>'
  +'<ellipse cx="120" cy="144" rx="31" ry="23" fill="url(#tfbl'+id+')"/><ellipse cx="120" cy="135" rx="18" ry="8.5" fill="#9b5f43" opacity=".22"/>';
 if(fullRuff){
  s+='<path d="M92 90 C88 99 89 109 96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114 C151 109 152 99 148 90 Z" fill="'+CR+'"/>'
   +'<path d="M96 114 Q99 121 108 119 Q113 126 120 124 Q127 126 132 119 Q141 121 144 114" fill="none" stroke="'+CRS+'" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>';
 }else s+='<path d="M96 90 Q105 104 120 105 Q135 104 144 90 Z" fill="'+CR+'"/>';
 s+='<ellipse cx="120" cy="99" rx="22" ry="6.2" fill="#d6a882" opacity=".32"/>';
 if(typeof drawCapyOutfit==='function')s+=drawCapyOutfit(sk,'tfcb'+id);

 if(sh&&typeof drawShoeSide==='function')s+=drawShoeSide(sh,91,165,10,-1,1.02)+drawShoeSide(sh,149,165,10,1,1.02);
 else{
  s+='<ellipse cx="90" cy="163" rx="14.5" ry="8.5" fill="url(#tfbl'+id+')"/><ellipse cx="88" cy="160" rx="8.5" ry="3" fill="#8a5239" opacity=".28"/><circle cx="82.5" cy="165" r="3.6" fill="#4b2618"/><circle cx="90" cy="166.5" r="3.8" fill="#4b2618"/><circle cx="97.5" cy="165" r="3.5" fill="#4b2618"/>'
   +'<ellipse cx="150" cy="163" rx="14.5" ry="8.5" fill="url(#tfbl'+id+')"/><ellipse cx="152" cy="160" rx="8.5" ry="3" fill="#8a5239" opacity=".28"/><circle cx="142.5" cy="165" r="3.5" fill="#4b2618"/><circle cx="150" cy="166.5" r="3.8" fill="#4b2618"/><circle cx="157.5" cy="165" r="3.6" fill="#4b2618"/>';
 }
 s+='<g '+(happy?'transform="translate(0,-3) rotate(20 86 116)"':'')+'><path d="M88 106 C71 111 63 125 69 137 C74 146 88 144 95 134 C99 127 98 117 94 111 Z" fill="url(#tfbg'+id+')"/><path d="M86 107 C71 112 63 125 69 137 C74 145 87 143 94 134" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linecap="round"/>'+sSleeve(84,112,13,16,32)+'<ellipse cx="78" cy="133" rx="9.5" ry="8.2" transform="rotate(-22 78 133)" fill="url(#tfbl'+id+')"/><ellipse cx="76" cy="130" rx="4.5" ry="2.4" transform="rotate(-22 76 130)" fill="#8f563c" opacity=".32"/></g>';
 if(hd&&typeof drawHeldItem==='function'){
  s+=drawHeldItem(hd,164,120,.98,-20,0,happy)+'<g '+(happy?'transform="translate(0,-3) rotate(-14 150 116)"':'')+'><path d="M148 114 L161 119 Q168 122 165 130 Q162 136 153 135 L142 128 Z" fill="url(#tfbg'+id+')" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/>'+sSleeve(150,115,12,13,-68)+'<ellipse cx="159" cy="128" rx="7.8" ry="7.2" fill="url(#tfbl'+id+')"/></g>';
 }else{
  s+='<g '+(happy?'transform="translate(0,-3) rotate(-20 154 116)"':'')+'><path d="M152 106 C169 111 177 125 171 137 C166 146 152 144 145 134 C141 127 142 117 146 111 Z" fill="url(#tfbg'+id+')"/><path d="M154 107 C169 112 177 125 171 137 C166 145 153 143 146 134" fill="none" stroke="'+ED+'" stroke-width="1.7" stroke-linecap="round"/>'+sSleeve(156,112,13,16,-32)+'<ellipse cx="162" cy="133" rx="9.5" ry="8.2" transform="rotate(22 162 133)" fill="url(#tfbl'+id+')"/><ellipse cx="164" cy="130" rx="4.5" ry="2.4" transform="rotate(22 164 130)" fill="#8f563c" opacity=".32"/></g>';
 }
 s+='</g>';

 if(sk&&(sk.id==='cape'||sk.id==='royal')&&!hasScarf){
  s+='<path d="M86 100 Q120 109 154 100" stroke="'+sk.col+'" stroke-width="7" fill="none" stroke-linecap="round"/>';
  if(sk.id==='royal')s+='<path d="M87 98 Q120 107 153 98" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  s+='<circle cx="120" cy="105" r="4.2" fill="#ffd166"/>';
 }
 if(typeof drawNeckAcc==='function')s+=drawNeckAcc(ac,'C');

 s+='<g class="'+(think?'av-head av-head-think':'tf-head')+'">';
 if(avo&&typeof drawAvocadoHoodBack==='function')s+=drawAvocadoHoodBack('C');
 s+='<g class="tf-ear-l"><path d="M74 60 C63 52 59 35 67 26 C75 18 90 22 103 42 L106 46 L81 66 Z" fill="'+CR+'" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><path d="M76 57 C68 50 65 37 71 30 C77 24 88 28 97 44 Z" fill="url(#tfear'+id+')"/><ellipse cx="82" cy="46" rx="7.5" ry="8.5" transform="rotate(-26 82 46)" fill="#f7a598" opacity=".58"/><path d="M72 44 Q82 42 86 49 Q78 49 74 52 Z" fill="'+CR+'" opacity=".92"/></g>'
  +'<g class="tf-ear-r"><path d="M166 60 C177 52 181 35 173 26 C165 18 150 22 137 42 L134 46 L159 66 Z" fill="'+CR+'" stroke="'+ED+'" stroke-width="1.7" stroke-linejoin="round"/><path d="M164 57 C172 50 175 37 169 30 C163 24 152 28 143 44 Z" fill="url(#tfear'+id+')"/><ellipse cx="158" cy="46" rx="7.5" ry="8.5" transform="rotate(26 158 46)" fill="#f7a598" opacity=".58"/><path d="M168 44 Q158 42 154 49 Q162 49 166 52 Z" fill="'+CR+'" opacity=".92"/></g>'
  +'<ellipse cx="77" cy="81" rx="7" ry="5.5" fill="'+CR+'"/><ellipse cx="163" cy="81" rx="7" ry="5.5" fill="'+CR+'"/>'
  +'<path d="M110 42 Q114 34 119 40 Q123 32 128 40 Q131 36 133 42 Z" fill="#fb9c61" stroke="'+ED+'" stroke-width="1.4" stroke-linejoin="round"/>'
  +'<g clip-path="url(#tfch'+id+')"><path d="'+hp+'" fill="url(#tfhg'+id+')"/><ellipse cx="120" cy="49" rx="26" ry="9" fill="#ffd1a1" opacity=".32"/>'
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
 if(avo&&typeof drawAvocadoHoodFront==='function')s+=drawAvocadoHoodFront('C');
 if(typeof drawHeadAcc==='function')s+=drawHeadAcc(ac,'C');
 if(typeof drawHat==='function')s+=drawHat(ha,120,42,'C');
 s+='</g>';
 if(pet&&typeof drawCompanion==='function')s+=drawCompanion(pet,36,152,1,happy);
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