// reel_buyer_terms art: house page, 12-slot board, meaning cards, props (shared by sb/storyboard and site/scenes.js)
// Design size 1080x1920. Look: look.md ("Cheat sheet board", COLOR_COMBOS #18 Three Lanes). LOGO and ART_IMG are set by the page that loads this file.
const C={page:'#F6F5F1',dot:'#D9D4C7',ink:'#14213D',r1:'#2B59C3',r2:'#1F9D55',r3:'#B7791F',sun:'#FFD43B',red:'#DC2626',
  champ:'#A8977F',grey:'#9AA3AE',lgrey:'#E4E7EB',r1l:'#DCE6FA',r2l:'#DDF3E6',r3l:'#F6EBD3',paper:'#FFFDF6',gold:'#C9A227'};
const ROWC=[C.r1,C.r2,C.r3],ROWL=[C.r1l,C.r2l,C.r3l],ROWN=['बुकिंगआधी','पैसे','चावी'];
const F=(w,s)=>`font-family:M,P,sans-serif;font-weight:${w};font-size:${s}px`;
const FP=(w,s)=>`font-family:P,sans-serif;font-weight:${w};font-size:${s}px`;
const ab=(x,y,w,h,html,z=10,st='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z};${st}">${html}</div>`;

// 12 terms: name on the board (short), name on the card, meaning = spoken words, link = older reel number
const TERMS=[
 {name:'महारेरा नंबर',mean:'प्रोजेक्ट नोंदलेला आहे, याचा पुरावा.',link:0},
 {name:'कार्पेट एरिया',mean:'भिंतींच्या आतली, तुम्ही खरी वापरता ती जागा.',link:1},
 {name:'सुपर बिल्ट-अप',mean:'त्यात जिना, लिफ्ट, लॉबीचा वाटा. किंमत कार्पेटवर विचारा.',link:0},
 {name:'CC',mean:'बांधकाम सुरू करायची परवानगी.',link:58,lat:1},
 {name:'ॲग्रीमेंट फॉर सेल',mean:'रजिस्टर्ड कराराशिवाय बिल्डर 10% पेक्षा जास्त पैसे घेऊ शकत नाही.',link:0},
 {name:'स्टॅम्प ड्युटी',mean:'कराराच्या किमतीवर सरकारचा कर.',link:0},
 {name:'रेडी रेकनर',mean:'सरकारी दर. करार कमी दाखवला, तरी ड्युटी याच दरावर.',link:22},
 {name:'TDS',mean:'₹50 लाख किंवा जास्तच्या घरावर 1%. तो कापायचा खरेदीदारानेच.',link:41,lat:1},
 {name:'इंडेक्स II',mean:'नोंदणीचा एका पानाचा सारांश. मालकीचा पुरावा नाही.',link:23},
 {name:'OC',mean:'इमारत राहायला योग्य, याचा दाखला. OC शिवाय चावी घेऊ नका.',link:63,lat:1},
 {name:'पझेशन लेटर',mean:'ताबा दिल्याचं पत्र.',link:78},
 {name:'कन्व्हेयन्स',mean:'जमीन आणि इमारत सोसायटीच्या नावावर.',link:0},
];

function PAGE(){
  return `<svg width="1080" height="1920" style="position:absolute;left:0;top:0"><defs><pattern id="bdots" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="18" cy="18" r="2.6" fill="${C.dot}"/></pattern></defs>
  <rect width="1080" height="1920" fill="${C.page}"/><rect width="1080" height="1920" fill="url(#bdots)"/></svg>`;
}
// logo plate + section chip. sec: 0..2 or -1 (none)
function HEADER(sec=-1){
  let h=ab(36,62,250,92,`<div style="width:100%;height:100%;background:#fff;border:2px solid ${C.champ};border-radius:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(20,33,61,.08)"><img src="${LOGO}" style="height:66px"></div>`,40);
  if(sec>=0)h+=ab(640,74,404,68,`<div style="height:100%;border-radius:34px;background:${ROWC[sec]};color:#fff;display:flex;align-items:center;justify-content:center;gap:14px;${F(800,36)}">${ROWN[sec]}<span style="${FP(700,30)};opacity:.9">· ${sec*4+1}-${sec*4+4}</span></div>`,40);
  return h;
}
// board. o={fill:n filled (0..12), cur:index or -1, q:index with "?", rows:rows outlined (0..3), y:top, s:scale}
const BX=30,BY=200,TW=214,TH=140,TG=12,RG=22;
function SLOT(i,o){
  const r=Math.floor(i/4),c=i%4,x=BX+90+TG+c*(TW+TG),y=BY+r*(TH+RG),t=TERMS[i];
  const filled=i<o.fill,cur=i===o.cur,q=i===o.q,on=r<o.rows;
  let bg='rgba(255,255,255,.55)',bd=`3px dashed ${on?ROWC[r]:C.grey}`,col=C.grey,inner=`<span style="${FP(700,34)};color:${on?ROWC[r]:C.grey};opacity:.8">${i+1}</span>`;
  if(filled){bg=cur?C.sun:ROWC[r];bd=`3px solid ${cur?C.ink:ROWC[r]}`;col=cur?C.ink:'#fff';
    const fs=t.lat?54:(t.name.length>12?30:36);
    inner=`<span style="position:absolute;left:10px;top:8px;${FP(800,24)};color:${col};opacity:.85">${i+1}</span><span style="${t.lat?FP(800,fs):F(800,fs)};line-height:1.2;color:${col};text-align:center;padding:0 10px">${t.name}</span>`}
  if(q){bg='#fff';bd=`4px solid ${C.red}`;inner=`<span style="position:absolute;left:10px;top:8px;${FP(800,24)};color:${C.red}">${i+1}</span><span style="${FP(900,80)};color:${C.red}">?</span>`}
  const lift=cur?'transform:translateY(-6px);box-shadow:0 12px 22px rgba(20,33,61,.22);':'';
  return ab(x,y,TW,TH,`<div style="position:relative;width:100%;height:100%;box-sizing:border-box;border-radius:20px;background:${bg};border:${bd};display:flex;align-items:center;justify-content:center;${lift}">${inner}</div>`,20+(cur?2:0));
}
function BOARD(o={}){
  o=Object.assign({fill:0,cur:-1,q:-1,rows:0,y:0,s:1},o);
  let h='';
  for(let r=0;r<3;r++){const y=BY+r*(TH+RG),on=r<o.rows;
    h+=ab(BX,y,90,TH,`<div style="width:100%;height:100%;border-radius:18px;background:${on?ROWC[r]:C.lgrey};color:${on?'#fff':C.grey};display:flex;align-items:center;justify-content:center;text-align:center;${F(800,26)};line-height:1.3">${['बुकिंग<br>आधी','पैसे','चावी'][r]}</div>`,20)}
  for(let i=0;i<12;i++)h+=SLOT(i,o);
  return `<div style="position:absolute;left:0;top:${o.y}px;width:1080px;height:${BY+3*TH+2*RG+30}px;transform:scale(${o.s});transform-origin:540px 0">${h}</div>`;
}
// meaning card. i = term index, o={hi: number of meaning words already lit (-1 = all), prop: prop svg override}
function CARD(i,o={}){
  const t=TERMS[i],r=Math.floor(i/4),words=(o.mean||t.mean).split(' '),hi=o.hi==null?-1:o.hi;
  const mean=words.map((w,k)=>`<span style="color:${hi<0||k<hi?C.ink:'#B8BEC6'}">${w}</span>`).join(' ');
  let h=`<div style="position:absolute;inset:0;background:#fff;border:3px solid ${C.champ};border-radius:34px;box-shadow:0 14px 34px rgba(20,33,61,.12)"></div>`;
  h+=ab(36,30,96,96,`<div style="width:100%;height:100%;border-radius:50%;background:${ROWC[r]};color:#fff;display:flex;align-items:center;justify-content:center;${FP(800,50)}">${i+1}</div>`,3);
  h+=ab(150,24,620,110,`<div style="${t.lat?FP(800,84):F(800,t.name.length>12?62:72)};line-height:1.45;color:${ROWC[r]};white-space:nowrap">${t.name}</div>`,3);
  h+=ab(10,150,760,330,`<div style="transform:translateY(34px) scale(.97);transform-origin:50% 0">${o.prop||PROP[i](o)}</div>`,3);
  h+=ab(40,560,700,150,`<div style="${F(800,(o.mean||t.mean).length>40?46:52)};line-height:1.45">${mean}</div>`,3);
  if(t.link&&o.link!==0)h+=ab(450,724,310,52,`<div style="height:100%;border-radius:26px;background:${C.lgrey};color:#4B5563;display:flex;align-items:center;justify-content:center;${F(800,26)}">पेजवर पूर्ण reel ▶</div>`,3);
  return ab(60,790,780,800,h,30);
}
// caption at y ~1610: words, number lit
function CAP(txt,hi=-1,col=C.ink){
  const w=txt.split(' ').map((x,k)=>`<span style="color:${hi<0||k<hi?col:'#B8BEC6'}">${x}</span>`).join(' ');
  return ab(60,1560,780,120,`<div style="text-align:center;${F(800,54)};line-height:1.45;background:#fff;border:3px solid ${C.champ};border-radius:28px;padding:10px 20px">${w}</div>`,50);
}
const SVG=(inner,w=760,h=330)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="overflow:visible">${inner}</svg>`;
const T=(x,y,s,txt,fill=C.ink,w=800,anchor='middle',fam='M')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${fam},P,sans-serif" font-weight="${w}" font-size="${s}" fill="${fill}">${txt}</text>`;
const OK=(x,y,r=30)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.r2}" stroke="#fff" stroke-width="5"/><path d="M${x-r*.45} ${y} l${r*.32} ${r*.32} l${r*.6} -${r*.62}" stroke="#fff" stroke-width="${r*.22}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const NO=(x,y,r=30)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.red}" stroke="#fff" stroke-width="5"/><path d="M${x-r*.38} ${y-r*.38} l${r*.76} ${r*.76} M${x+r*.38} ${y-r*.38} l-${r*.76} ${r*.76}" stroke="#fff" stroke-width="${r*.22}" stroke-linecap="round"/>`;
const SO='stroke="'+C.ink+'" stroke-width="5" stroke-linejoin="round"';
function BLD(x,y,w,h,floors,o={}){ // simple tower, ground at y+h
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${o.fill||'#E9EEF6'}" ${SO}/>`;
  const fh=h/floors;for(let f=0;f<floors;f++)for(let k=0;k<3;k++){const wx=x+w*.14+k*w*.27,wy=y+f*fh+fh*.22;s+=`<rect x="${wx}" y="${wy}" width="${w*.18}" height="${fh*.5}" rx="3" fill="${o.win||'#9EC1E8'}" stroke="${C.ink}" stroke-width="3"/>`}
  return s;
}
function KEY(x,y,s=1,col=C.r3){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="34" fill="${col}" ${SO}/><circle cx="0" cy="0" r="12" fill="#fff" ${SO}/><rect x="30" y="-10" width="110" height="20" rx="6" fill="${col}" ${SO}/><rect x="110" y="8" width="14" height="22" fill="${col}" ${SO}/><rect x="84" y="8" width="14" height="16" fill="${col}" ${SO}/></g>`}
function PAPER(x,y,w,h,title,col,rows=4,o={}){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.paper}" ${SO}/><rect x="${x}" y="${y}" width="${w}" height="${Math.min(64,h*.2)}" rx="10" fill="${col}" ${SO}/>`+T(x+w/2,y+Math.min(64,h*.2)*.7,Math.min(36,h*.12),title,'#fff');
  for(let k=0;k<rows;k++)s+=`<rect x="${x+24}" y="${y+h*.32+k*h*.14}" width="${w*(k%2?.55:.78)}" height="10" rx="5" fill="#CBD2DB"/>`;
  return s;
}
const PROP=[
 // 1 MahaRERA number: phone search -> registered
 o=>SVG(`<rect x="150" y="8" width="200" height="318" rx="30" fill="${C.ink}"/><rect x="164" y="34" width="172" height="270" rx="14" fill="#fff"/>
   <rect x="176" y="52" width="148" height="40" rx="20" fill="${C.lgrey}"/><circle cx="196" cy="72" r="9" fill="none" stroke="${C.ink}" stroke-width="4"/><path d="M203 79 l8 8" stroke="${C.ink}" stroke-width="4"/>
   <rect x="176" y="112" width="148" height="120" rx="12" fill="${C.r1l}" stroke="${C.r1}" stroke-width="3"/>${T(250,150,22,'PROJECT',C.r1,800,'middle','P')}<rect x="192" y="166" width="116" height="10" rx="5" fill="#9DB3E0"/><rect x="192" y="186" width="80" height="10" rx="5" fill="#9DB3E0"/>
   ${OK(318,118,26)}<image href="${ART_IMG.mr}" x="430" y="40" width="250" height="243"/>`),
 // 2 carpet area: plan, inner floor lit, walls + balcony grey
 o=>SVG(`<rect x="150" y="20" width="400" height="290" rx="6" fill="${C.grey}" ${SO}/><rect x="176" y="46" width="348" height="238" fill="${C.r1l}" stroke="${C.r1}" stroke-width="5"/>
   <path d="M350 46 V170 M176 170 H290" stroke="${C.r1}" stroke-width="6"/>${T(350,250,46,'कार्पेट',C.r1)}
   <rect x="550" y="90" width="120" height="160" fill="#EEF0F3" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/>${T(610,180,28,'बाल्कनी',C.grey)}
   <path d="M130 20 v290" stroke="${C.ink}" stroke-width="3"/>${T(96,175,26,'भिंत',C.grey,800)}`),
 // 3 super built-up: plan + stairs/lift/lobby share, price tag on carpet
 o=>SVG(`<g transform="translate(48 8) scale(.92)"><rect x="40" y="60" width="250" height="200" rx="6" fill="${C.grey}" ${SO}/><rect x="58" y="78" width="214" height="164" fill="${C.r1l}" stroke="${C.r1}" stroke-width="4"/>${T(165,172,34,'कार्पेट',C.r1)}
   <path d="M310 160 h40" stroke="${C.ink}" stroke-width="5"/>${T(330,140,40,'+',C.ink,800)}
   <rect x="370" y="20" width="170" height="90" rx="10" fill="#EEF0F3" ${SO}/>${T(455,78,32,'जिना')}<rect x="560" y="20" width="170" height="90" rx="10" fill="#EEF0F3" ${SO}/>${T(645,78,32,'लिफ्ट')}
   <rect x="370" y="126" width="360" height="90" rx="10" fill="#EEF0F3" ${SO}/>${T(550,184,32,'लॉबी')}
   <path d="M370 236 q180 40 360 0" fill="none" stroke="${C.r1}" stroke-width="5" stroke-dasharray="12 8"/>${T(550,300,34,'वाटा',C.r1)}
   <g transform="translate(120 248) rotate(-8)"><path d="M0 0 h130 l30 30 l-30 30 h-130z" fill="${C.sun}" ${SO}/>${T(70,42,30,'₹ कार्पेट')}</g></g>`),
 // 4 CC: building with crane + permission paper
 o=>SVG(`${BLD(120,150,200,170,3)}<rect x="120" y="70" width="200" height="80" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/>
   <path d="M360 320 V30 H560 M360 30 L300 70 M520 30 V110" stroke="${C.r3}" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="505" y="110" width="30" height="26" fill="${C.r3}" ${SO}/>
   ${PAPER(470,140,230,180,'CC',C.r1,3)}${OK(690,150,30)}${T(585,300,30,'सुरू',C.r2)}`),
 // 5 agreement for sale: 10% bar stops at registered line
 o=>SVG(`${T(40,60,34,'0',C.grey,800,'start','P')}${T(720,60,34,'100%',C.grey,800,'end','P')}<rect x="40" y="90" width="680" height="70" rx="35" fill="${C.lgrey}" ${SO}/>
   <rect x="40" y="90" width="68" height="70" rx="35" fill="${C.r2}" ${SO}/>${T(74,210,40,'10%',C.r2,800,'middle','P')}
   <path d="M116 70 V180" stroke="${C.red}" stroke-width="8"/>
   ${PAPER(300,190,260,135,'रजिस्टर्ड करार',C.r2,2)}<path d="M150 230 H290" stroke="${C.red}" stroke-width="5" stroke-dasharray="10 8"/>${NO(640,125,32)}`),
 // 6 stamp duty: stamp paper + coin to government
 o=>SVG(`${PAPER(60,30,300,280,'करार',C.r2,4)}<circle cx="300" cy="250" r="46" fill="none" stroke="${C.r2}" stroke-width="6"/>${T(300,262,30,'₹',C.r2,800,'middle','P')}
   <path d="M380 170 H520" stroke="${C.ink}" stroke-width="6" marker-end=""/><path d="M505 152 l22 18 l-22 18" fill="none" stroke="${C.ink}" stroke-width="6"/>
   <circle cx="450" cy="120" r="40" fill="${C.sun}" ${SO}/>${T(450,134,40,'₹',C.ink,800,'middle','P')}
   <path d="M560 120 h170 l-85 -60z" fill="${C.lgrey}" ${SO}/><rect x="575" y="120" width="140" height="150" fill="#fff" ${SO}/>${[0,1,2].map(k=>`<rect x="${590+k*42}" y="140" width="22" height="110" fill="${C.lgrey}" stroke="${C.ink}" stroke-width="3"/>`).join('')}${T(645,310,34,'सरकार')}`),
 // 7 ready reckoner: agreement lower vs RR higher, duty on higher
 o=>SVG(`<path d="M80 310 H700" stroke="${C.ink}" stroke-width="5"/><rect x="170" y="170" width="150" height="140" rx="10" fill="${C.r2l}" ${SO}/>${T(245,160,34,'करार')}
   <rect x="440" y="60" width="150" height="250" rx="10" fill="${C.r2}" ${SO}/>${T(515,50,34,'रेडी रेकनर',C.r2)}
   <g transform="translate(610 80)"><path d="M0 40 l40 -36 h100 v72 h-100z" fill="${C.sun}" ${SO}/>${T(90,52,30,'ड्युटी')}</g>`),
 // 8 TDS: 50 lakh tag, 1% chip cut by the buyer
 o=>SVG(`<g transform="translate(60 60)"><path d="M0 0 h280 l50 60 l-50 60 h-280z" fill="${C.r2}" ${SO}/><circle cx="300" cy="60" r="12" fill="#fff" ${SO}/>${T(140,80,50,'₹50 लाख+','#fff',800,'middle','P')}</g>
   <rect x="470" y="70" width="110" height="100" rx="14" fill="${C.sun}" ${SO}/>${T(525,136,46,'1%',C.ink,800,'middle','P')}
   <g transform="translate(420 210)"><circle cx="0" cy="0" r="22" fill="none" ${SO}/><circle cx="0" cy="60" r="22" fill="none" ${SO}/><path d="M18 12 L120 -60 M18 48 L120 -10" stroke="${C.ink}" stroke-width="7"/></g>
   <rect x="560" y="230" width="170" height="70" rx="35" fill="${C.ink}"/>${T(645,278,30,'खरेदीदार','#fff')}`),
 // 9 Index II: one-page summary, not ownership
 o=>SVG(`${PAPER(220,10,300,300,'सूची II',C.r3,6)}${T(370,40+250,0,'')}
   <rect x="430" y="240" width="320" height="64" rx="32" fill="${C.red}"/>${T(590,284,30,'मालकीचा पुरावा नाही','#fff')}
   <rect x="110" y="60" width="90" height="56" rx="12" fill="${C.r3l}" ${SO}/>${T(155,98,30,'1 पान',C.r3)}`),
 // 10 OC: finished building + gold seal, key waits for it
 o=>SVG(`${BLD(110,40,220,280,5)}<circle cx="430" cy="120" r="74" fill="${C.gold}" ${SO}/><circle cx="430" cy="120" r="54" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 6"/>${T(430,136,48,'OC',C.ink,800,'middle','P')}
   ${KEY(560,230,1)}${OK(520,70,28)}`),
 // 11 possession letter: letter + key handed
 o=>SVG(`${PAPER(90,20,280,300,'ताबा पत्र',C.r3,5)}<path d="M120 270 q40 -30 80 0 t80 0" stroke="${C.r1}" stroke-width="4" fill="none"/>
   <path d="M420 240 q60 -30 130 -20" stroke="${C.ink}" stroke-width="5" fill="none" stroke-dasharray="10 8"/>${KEY(520,150,1)}`),
 // 12 conveyance: land + building tag flips builder -> society; deemed path
 o=>SVG(`<path d="M60 300 H500 l-40 30 H100z" fill="#C9B48A" ${SO}/>${BLD(170,80,200,220,4)}
   <g transform="translate(330 40) rotate(6)"><rect x="0" y="0" width="200" height="64" rx="14" fill="${o.soc?C.r3:C.lgrey}" ${SO}/>${T(100,44,32,o.soc?'सोसायटी':'बिल्डर',o.soc?'#fff':C.ink)}</g>
   ${o.deemed?`<path d="M520 300 C620 300 600 160 700 150" stroke="${C.r3}" stroke-width="6" fill="none" stroke-dasharray="14 10"/><rect x="560" y="200" width="200" height="90" rx="16" fill="#fff" ${SO}/>${T(660,240,28,'डीम्ड',C.r3)}${T(660,276,28,'कन्व्हेयन्स',C.r3)}`:''}`),
];
// special panels (same card frame, no number)
function PANEL(inner,o={}){
  let h=`<div style="position:absolute;inset:0;background:#fff;border:3px solid ${o.bd||C.champ};border-radius:34px;box-shadow:0 14px 34px rgba(20,33,61,.12)"></div>`+inner;
  return ab(60,o.y||860,780,o.h||640,h,30);
}
const HOOK_SIGN=()=>PANEL(ab(20,30,740,580,SVG(`${PAPER(150,10,460,520,'करार',C.ink,4)}<path d="M200 470 H560" stroke="${C.ink}" stroke-width="4"/>${T(200,505,30,'सही',C.grey,800,'start')}
  <g transform="translate(470 360) rotate(35)"><rect x="0" y="0" width="34" height="200" rx="10" fill="${C.r1}" ${SO}/><path d="M0 200 l17 40 l17 -40z" fill="${C.sun}" ${SO}/></g>`,740,580)),{y:360,h:1080});
const HOOK_12=()=>ab(60,520,780,700,`<div style="text-align:center;${FP(900,420)};line-height:1;color:${C.ink}">12</div><div style="text-align:center;${F(800,96)};line-height:1.45;color:${C.r1}">शब्द</div>`,30);
function HOOK_PEOPLE(){
  const P=(x,col,lab)=>`<g transform="translate(${x} 0)"><circle cx="110" cy="210" r="54" fill="${col}" ${SO}/><path d="M30 390 q80 -140 160 0z" fill="${col}" ${SO}/>${T(110,440,40,lab)}
    <path d="M60 30 h120 a30 30 0 0 1 30 30 v40 a30 30 0 0 1 -30 30 h-60 l-24 26 v-26 h-36 a30 30 0 0 1 -30 -30 v-40 a30 30 0 0 1 30 -30z" fill="#fff" ${SO}/>${T(120,104,60,'?',C.red,900,'middle','P')}</g>`;
  return PANEL(ab(10,90,760,480,SVG(P(0,C.r1l,'बिल्डर')+P(250,C.r2l,'बँक')+P(500,C.r3l,'एजंट'),760,480)),{y:860,h:640});
}
function LOOP1(){
  return PANEL(ab(20,40,740,560,SVG(`<rect x="120" y="60" width="500" height="320" rx="16" fill="${C.paper}" ${SO}/><path d="M120 76 L370 240 L620 76" fill="none" ${SO}/>
   <rect x="430" y="270" width="170" height="70" rx="12" fill="${C.red}"/>${T(515,318,34,'नोटीस','#fff')}${T(250,340,32,'खरेदीदार',C.ink,800)}
   <rect x="80" y="420" width="250" height="70" rx="35" fill="${C.lgrey}"/>${T(205,466,32,'बिल्डर',C.grey)}<rect x="410" y="420" width="250" height="70" rx="35" fill="${C.red}"/>${T(535,466,32,'तुम्हाला','#fff')}`,740,560)));
}
function LOOP2(){
  return PANEL(ab(20,40,740,560,SVG(`<path d="M80 420 H600 l-50 40 H130z" fill="#C9B48A" ${SO}/>${BLD(200,120,230,300,5)}
   <g transform="translate(130 470) rotate(-4)"><rect x="0" y="0" width="220" height="66" rx="14" fill="${C.lgrey}" ${SO}/>${T(110,46,34,'बिल्डर')}</g>${T(330,520,0,'')}
   <path d="M520 220 q40 -40 110 -30 l30 60 q-60 30 -120 10z" fill="#F2C9A0" ${SO}/>${KEY(560,140,.9)}`,740,560)));
}
function PDF(o={}){
  let cells='';for(let k=0;k<30;k++){const x=40+(k%5)*120,y=120+Math.floor(k/5)*62,f=k<12;cells+=`<rect x="${x}" y="${y}" width="108" height="50" rx="10" fill="${f?ROWC[Math.floor(k/4)]:'#fff'}" stroke="${f?'none':C.r3}" stroke-width="3" ${f?'':'stroke-dasharray="8 6"'}/>`}
  return PANEL(ab(60,30,660,560,SVG(`<rect x="10" y="10" width="640" height="540" rx="18" fill="#fff" ${SO}/><rect x="10" y="10" width="640" height="90" rx="18" fill="${C.ink}"/>${T(330,70,44,'PDF · अर्थासकट','#fff')}${cells}
   <circle cx="560" cy="470" r="70" fill="${C.sun}" ${SO}/>${T(560,490,52,'+18',C.ink,900,'middle','P')}`,660,560)));
}
function END_CARD(){return ab(140,700,800,420,`<div style="width:100%;height:100%;background:#FBF6EA;border:3px solid ${C.champ};border-radius:40px;display:flex;align-items:center;justify-content:center"><img src="${LOGO}" style="height:230px"></div>`,60)}
