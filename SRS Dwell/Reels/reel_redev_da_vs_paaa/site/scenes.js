const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// DA vs PAAA - "Don file, ek table" look, white bg + logo-theme chrome (champagne #A8977F); colourful decent objects: DA blue, PAAA orange, green = ok/registered, red = stop/penalty, yellow = highlight, user 5 Dec 2026: no maroon, no green, no border design (look.md): top-down maroon desk, gold ribbon split, DA ledger (left) vs PAAA envelope (right). Code-drawn; scenes on voice cues (cues.js Q()).
const C={bg:'#27272A',bgD:'#27272A',th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',gold:'#1E3A8A',goldD:'#172554',goldT:'#1E3A8A',goldL:'#E0E7FF',cream:'#E03131',paD:'#B91C1C',env:'#FEE2E2',envS:'#FCA5A5',ok:'#16A34A',bad:'#DC2626',yel:'#FACC15',yelD:'#CA8A04',paper:'#FFFFFF',txt:'#27272A',ink:'#27272A',mut:'#6b7280'};
const ICOL=['#2F6FEB','#F97316','#16A34A','#EAB308','#0EA5E9','#22C55E','#DC2626','#EF7D57'];
const G=s=>`<span style="color:${C.goldT}">${s}</span>`,Cr=s=>`<span style="color:${C.cream}">${s}</span>`;

// ---------- ambient: lamp cone breathing, gold border with a travelling spark, corner flourishes ----------
let END_=70;
function drawAmb(c,t){
  c.save();
  const br=.8+.2*Math.sin(t*.9);
  const g=c.createRadialGradient(170,-80,0,170,-80,1500);g.addColorStop(0,`rgba(168,151,127,${.06*br})`);g.addColorStop(1,'rgba(168,151,127,0)');
  c.fillStyle=g;c.fillRect(0,0,1080,1920);
  // vignette
  const v=c.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(11,26,51,.06)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
  c.restore()}

// ---------- drawn objects ----------
const towerG=(x,y,w,h,col,win)=>{let r=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${col}" stroke-width="6"/>`;
  for(let f=0;f<Math.floor((h-30)/44);f++)for(let k=0;k<3;k++)r+=`<rect x="${x+w*.14+k*w*.27}" y="${y+18+f*44}" width="${w*.17}" height="24" rx="3" fill="${win}"/>`;return r};
// agreement documents: stacked pages, paper clip, coloured title band, body lines, two signature lines (DA = navy, PAAA = sky)
const docSVG=(kind)=>{const da=kind==='DA',col=da?C.gold:C.cream,dk=da?C.goldD:C.paD,
 sub=da?['DEVELOPMENT','AGREEMENT']:['PERMANENT ALTERNATE','ACCOMMODATION AGREEMENT'],who=da?['Society','Builder']:['सदस्य','Builder'];
 const ico=da?`<rect x="36" y="46" width="34" height="46" rx="3" fill="#fff"/>${[0,1,2].map(r=>`<rect x="42" y="${52+r*13}" width="8" height="8" fill="${col}"/><rect x="56" y="${52+r*13}" width="8" height="8" fill="${col}"/>`).join('')}`
  :`<rect x="40" y="44" width="28" height="48" rx="3" fill="#fff"/><circle cx="62" cy="70" r="3" fill="${col}"/>`;
 return `<svg viewBox="0 0 300 380" width="100%" style="overflow:visible;filter:drop-shadow(0 18px 18px rgba(11,26,51,.18))">
 <rect x="22" y="18" width="270" height="356" rx="10" fill="#E5E9F0"/><rect x="11" y="9" width="270" height="356" rx="10" fill="#F1F4F8"/>
 <rect x="0" y="0" width="270" height="356" rx="10" fill="#fff" stroke="#D7DDE6" stroke-width="3"/>
 <path d="M0 10 a10 10 0 0 1 10 -10 h250 a10 10 0 0 1 10 10 v96 h-270z" fill="${col}"/>${ico}
 <text x="88" y="68" font-family="P" font-weight="900" font-size="${da?44:38}" fill="#fff">${kind}</text>
 <text x="88" y="86" font-family="P" font-weight="700" font-size="${da?13:9.5}" letter-spacing=".5" fill="#fff" opacity=".9">${sub[0]}</text><text x="88" y="99" font-family="P" font-weight="700" font-size="${da?13:9.5}" letter-spacing=".5" fill="#fff" opacity=".9">${sub[1]}</text>
 ${[0,1,2,3,4,5].map(i=>`<rect x="26" y="${128+i*24}" width="${[218,190,206,170,214,150][i]}" height="9" rx="4.5" fill="#DDE3EC"/>`).join('')}
 <path d="M30 312 q10 -18 20 -4 t20 -2 t18 -6" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/><path d="M160 310 q12 -16 22 -2 t18 -8 t22 2" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/>
 <line x1="26" y1="320" x2="116" y2="320" stroke="#94A3B8" stroke-width="2"/><line x1="152" y1="320" x2="244" y2="320" stroke="#94A3B8" stroke-width="2"/>
 <text x="71" y="340" font-family="P" font-weight="600" font-size="15" text-anchor="middle" fill="#64748B">${who[0]}</text><text x="198" y="340" font-family="P" font-weight="600" font-size="15" text-anchor="middle" fill="#64748B">${who[1]}</text>
 <path d="M200 -16 v40 a12 12 0 0 0 24 0 v-46 a8 8 0 0 0 -16 0 v40" fill="none" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></svg>`};
const docMini=`<svg viewBox="0 0 70 90" width="100%" style="filter:drop-shadow(0 6px 6px rgba(11,26,51,.2))"><rect x="0" y="0" width="70" height="90" rx="6" fill="#fff" stroke="#D7DDE6" stroke-width="2"/><path d="M0 6 a6 6 0 0 1 6 -6 h58 a6 6 0 0 1 6 6 v16 h-70z" fill="${C.cream}"/><text x="35" y="17" font-family="P" font-weight="900" font-size="13" text-anchor="middle" fill="#fff">PAAA</text>${[0,1,2,3].map(i=>`<rect x="9" y="${32+i*11}" width="${[52,44,50,36][i]}" height="5" rx="2.5" fill="#DDE3EC"/>`).join('')}<path d="M10 80 q6 -8 12 -2 t12 -3" fill="none" stroke="${C.paD}" stroke-width="2"/></svg>`;
const ledgerSVG=`<svg viewBox="0 0 300 380" width="100%" style="overflow:visible;filter:drop-shadow(0 22px 20px rgba(11,26,51,.22))">
 <rect x="10" y="14" width="280" height="356" rx="16" fill="#e4ddd2"/><rect x="0" y="0" width="282" height="360" rx="16" fill="${C.gold}" stroke="${C.goldD}" stroke-width="8"/>
 <rect x="0" y="0" width="40" height="360" rx="12" fill="${C.goldD}"/><rect x="58" y="22" width="204" height="316" rx="8" fill="none" stroke="${C.yel}" stroke-width="3"/>
 ${towerG(116,60,92,150,'#fff','rgba(250,204,21,.85)')}<path d="M104 60 h116 l-14 -18 h-88z" fill="${C.yel}"/>
 <text x="162" y="292" font-family="P" font-weight="900" font-size="70" text-anchor="middle" fill="#fff">DA</text><text x="162" y="324" font-family="P" font-weight="700" font-size="15" letter-spacing="1" text-anchor="middle" fill="#dbe7ff">DEVELOPMENT AGREEMENT</text>
 <path d="M58 22 l26 0 l-26 26z M262 22 l-26 0 l26 26z M58 338 l26 0 l-26 -26z M262 338 l-26 0 l26 -26z" fill="${C.yel}"/></svg>`;
const doorG=(x,y,s,col=C.cream)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="60" height="96" rx="4" fill="${col}" stroke="${C.goldD}" stroke-width="4"/><circle cx="48" cy="52" r="5" fill="${C.gold}"/><rect x="16" y="14" width="28" height="12" rx="3" fill="${C.goldL}"/></g>`;
const envSVG=`<svg viewBox="0 0 320 240" width="100%" style="overflow:visible;filter:drop-shadow(0 18px 18px rgba(11,26,51,.2))">
 <rect x="0" y="0" width="320" height="230" rx="12" fill="${C.env}" stroke="${C.envS}" stroke-width="5"/><path d="M4 8 L160 120 L316 8" fill="#FECACA" stroke="${C.envS}" stroke-width="5"/>
 ${doorG(30,110,.9)}<text x="200" y="200" font-family="P" font-weight="900" font-size="50" text-anchor="middle" fill="${C.paD}">PAAA</text>
 <circle cx="160" cy="120" r="30" fill="${C.bad}" stroke="#991B1B" stroke-width="4"/><text x="160" y="132" font-family="P" font-weight="900" font-size="32" text-anchor="middle" fill="#fff">P</text></svg>`;
const envMini=`<svg viewBox="0 0 100 70" width="100%" style="filter:drop-shadow(0 6px 6px rgba(11,26,51,.18))"><rect x="0" y="0" width="100" height="68" rx="6" fill="${C.env}" stroke="${C.envS}" stroke-width="3"/><path d="M2 4 L50 38 L98 4" fill="none" stroke="${C.envS}" stroke-width="3"/><circle cx="50" cy="38" r="10" fill="${C.gold}"/></svg>`;
const nibSVG=`<svg viewBox="0 0 120 210" width="100%" style="overflow:visible;filter:drop-shadow(0 14px 12px rgba(11,26,51,.2))"><path d="M60 206 L16 86 Q22 40 60 6 Q98 40 104 86 Z" fill="${C.yel}" stroke="${C.yelD}" stroke-width="5"/>
 <path d="M60 206 V96" stroke="${C.bgD}" stroke-width="5"/><circle cx="60" cy="92" r="11" fill="${C.bgD}"/><path d="M30 70 Q60 52 90 70" fill="none" stroke="${C.goldD}" stroke-width="4"/></svg>`;
const builderSVG=`<svg viewBox="0 0 200 220" width="100%" style="overflow:visible;filter:drop-shadow(0 12px 12px rgba(11,26,51,.2))">
 <path d="M26 220 v-46 a74 62 0 0 1 148 0 v46 z" fill="#475569"/><path d="M70 120 l30 34 l30 -34 l12 100 h-84z" fill="${C.yel}"/><path d="M76 176 h48 M72 200 h56" stroke="#fff" stroke-width="7"/>
 <path d="M100 124 l-10 22 l10 30 l10 -30z" fill="#fff"/><circle cx="100" cy="74" r="40" fill="#f2c8a0"/><circle cx="86" cy="76" r="4" fill="#27272A"/><circle cx="114" cy="76" r="4" fill="#27272A"/><path d="M88 94 q12 9 24 0" stroke="#9a5b3a" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M56 66 a44 42 0 0 1 88 0 z" fill="${C.yel}" stroke="${C.yelD}" stroke-width="4"/><rect x="48" y="60" width="104" height="12" rx="6" fill="${C.yelD}"/><rect x="94" y="26" width="12" height="36" rx="5" fill="${C.yelD}"/>
 <g transform="rotate(-18 160 170)"><rect x="132" y="150" width="70" height="26" rx="13" fill="#BFDBFE" stroke="#3A6BD1" stroke-width="4"/><path d="M144 158 h40 M144 168 h28" stroke="#3A6BD1" stroke-width="3"/></g></svg>`;
const bldgSVG=`<svg viewBox="0 0 260 330" width="100%" style="overflow:visible;filter:drop-shadow(0 16px 16px rgba(11,26,51,.18))"><rect x="30" y="40" width="200" height="286" rx="8" fill="${C.paper}" stroke="${C.gold}" stroke-width="6"/>
 ${[0,1,2,3,4].map(r=>[0,1,2].map(k=>`<rect x="${54+k*58}" y="${62+r*46}" width="38" height="28" rx="4" fill="${(r*3+k)%4===1?C.yel:'#BFDBFE'}"/>`).join('')).join('')}
 <rect x="106" y="282" width="48" height="44" rx="4" fill="${C.bg}"/><rect x="18" y="28" width="224" height="18" rx="6" fill="${C.cream}"/></svg>`;
const doorSVG=(no,dc=C.cream)=>`<svg viewBox="0 0 120 180" width="100%" style="overflow:visible;filter:drop-shadow(0 10px 10px rgba(11,26,51,.18))"><rect x="0" y="0" width="120" height="180" rx="8" fill="${C.paper}"/><rect x="12" y="12" width="96" height="168" rx="6" fill="${dc}" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
 <rect x="34" y="30" width="52" height="26" rx="5" fill="${C.goldL}"/><text x="60" y="51" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.ink}">${no}</text><circle cx="90" cy="104" r="7" fill="${C.yel}"/></svg>`;
const SEAL=`<svg viewBox="0 0 200 200" width="100%" style="filter:drop-shadow(0 10px 10px rgba(11,26,51,.2))"><polygon points="${(()=>{let p='';for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%2?92:100;p+=`${100+Math.cos(a)*r},${100+Math.sin(a)*r} `}return p})()}" fill="${C.ok}"/>
 <circle cx="100" cy="100" r="74" fill="none" stroke="#BBF7D0" stroke-width="5"/><text x="100" y="98" font-family="P" font-weight="900" font-size="23" text-anchor="middle" fill="#fff">REGISTERED</text><text x="100" y="128" font-family="P" font-weight="700" font-size="18" text-anchor="middle" fill="#DCFCE7">✓ Act 1908</text></svg>`;
const shieldSVG=(fill,stroke,txt)=>`<svg viewBox="0 0 200 230" width="100%" style="overflow:visible;filter:drop-shadow(0 16px 16px rgba(11,26,51,.18))"><path d="M100 6 L190 38 V110 C190 170 148 206 100 224 C52 206 10 170 10 110 V38 Z" fill="${fill}" stroke="${stroke}" stroke-width="8" opacity=".92"/><path d="M62 116 l26 26 l52 -56" fill="none" stroke="${stroke}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>${txt||''}</svg>`;
const craneSVG=`<svg viewBox="0 0 600 640" width="100%" style="overflow:visible;filter:drop-shadow(0 18px 18px rgba(11,26,51,.18))">
 <rect x="170" y="330" width="230" height="300" fill="${C.paper}" stroke="${C.yel}" stroke-width="6"/>${[0,1,2,3,4].map(r=>[0,1,2].map(k=>`<rect x="${192+k*72}" y="${350+r*56}" width="44" height="30" rx="3" fill="#EDE6DA"/>`).join('')).join('')}
 ${[0,1,2,3].map(i=>`<rect x="${170+i*76}" y="150" width="8" height="180" fill="#94A3B8" opacity=".8"/>`).join('')}<path d="M170 150 h236 M170 210 h236 M170 270 h236" stroke="#94A3B8" stroke-width="6" stroke-dasharray="14 10"/>
 <rect x="460" y="70" width="22" height="560" fill="${C.yel}"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M460 ${90+i*66} l22 33 l-22 33" fill="none" stroke="${C.yelD}" stroke-width="4"/>`).join('')}
 <rect x="80" y="60" width="500" height="20" fill="${C.yel}"/><path d="M80 70 L471 20 L580 70" fill="none" stroke="${C.yel}" stroke-width="5"/><rect x="540" y="80" width="40" height="40" fill="${C.yelD}"/>
 <line x1="210" y1="80" x2="210" y2="230" stroke="#475569" stroke-width="4"/><rect x="186" y="230" width="48" height="30" rx="4" fill="${C.yelD}"/></svg>`;
const magSVG=`<svg viewBox="0 0 200 200" width="100%" style="overflow:visible;filter:drop-shadow(0 14px 14px rgba(11,26,51,.2))"><circle cx="82" cy="82" r="62" fill="rgba(255,248,220,.25)" stroke="${C.gold}" stroke-width="14"/><path d="M128 128 L186 186" stroke="${C.goldD}" stroke-width="24" stroke-linecap="round"/><path d="M50 60 q20 -20 46 -10" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/></svg>`;
// strip icons (64x64, cream on maroon circle)
const ic=b=>`<svg viewBox="0 0 64 64" width="46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const SIC={
 plus:ic(`<rect x="16" y="16" width="32" height="32"/><path d="M6 6 l8 8 M58 6 l-8 8 M6 58 l8 -8 M58 58 l-8 -8"/>`),
 rent:ic(`<path d="M8 30 L32 10 L56 30 V56 H8 Z"/><text x="32" y="50" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.gold}" stroke="none">₹</text>`),
 bag:ic(`<path d="M22 10 h20 l-6 10 h-8z M14 30 q0 -10 18 -10 q18 0 18 10 v22 q0 6 -6 6 h-24 q-6 0 -6 -6z"/><text x="32" y="51" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.gold}" stroke="none">₹</text>`),
 glass:ic(`<path d="M16 6 h32 M16 58 h32 M20 6 q0 18 12 26 q-12 8 -12 26 M44 6 q0 18 -12 26 q12 8 12 26"/>`),
 bank:ic(`<path d="M6 24 L32 8 L58 24 Z M10 54 h44 M14 28 v22 M26 28 v22 M38 28 v22 M50 28 v22"/>`),
 tree:ic(`<circle cx="32" cy="24" r="16"/><path d="M32 40 v18 M20 58 h24"/>`),
 clock:ic(`<circle cx="32" cy="34" r="22"/><path d="M32 22 v13 l9 6 M24 6 h16"/>`),
 plate:ic(`<rect x="6" y="18" width="52" height="28" rx="6"/><text x="32" y="40" font-family="P" font-weight="800" font-size="18" text-anchor="middle" fill="${C.gold}" stroke="none">402</text>`),
 stairs:ic(`<path d="M8 56 h12 v-12 h12 v-12 h12 v-12 h12"/><path d="M40 8 h14 v14"/>`),
 ruler:ic(`<rect x="8" y="8" width="48" height="48"/><path d="M8 20 h8 M8 32 h12 M8 44 h8 M20 56 v-8 M32 56 v-12 M44 56 v-8"/>`),
 park:ic(`<rect x="10" y="8" width="44" height="48" rx="8"/><path d="M26 46 V18 h10 a8 8 0 0 1 0 16 h-10"/>`),
 truck:ic(`<path d="M4 18 h34 v26 H4z M38 26 h12 l8 10 v8 H38"/><circle cx="16" cy="48" r="6"/><circle cx="48" cy="48" r="6"/>`),
 cal:ic(`<rect x="8" y="12" width="48" height="44" rx="6"/><path d="M8 24 h48 M20 6 v10 M44 6 v10 M22 40 l7 7 l14 -14"/>`),
};

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पुढच्या एका'),Q('हे समजलं'),Q('पण आधी'),Q('DA society आणि builder'),Q('मग कोणत्या करारात'),Q('DA मध्ये सगळ्यांसाठी'),Q('म्हणून दोन्ही'),Q('पण DA झाल्यावर'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;END_=END;S.push(END);
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.025*p})`});
PART({type:'dust',t0:0,t1:END,n:40,life:8,color:'#cbbda7'});

// ---------- helpers ----------
const XL=280,XR=800;
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||58}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:.3,exit:'fade',dout:.25},o));
const LAB=(t0,t1,x,y,txt,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||480,cls:'chipw',z:52,enter:'up',din:.35,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.25,html:`<div style="font:700 ${o.fs||34}px/1.25 P;color:${o.col||C.cream};text-shadow:none">${txt}</div>`},o));
const STRIP=(t0,t1,x,y,icon,txt,val,o={})=>A(Object.assign({t0,t1,x,y,w:480,cls:'noshadow',z:45,enter:o.right?'right':'left',din:.45,sfx:'paper',sfxv:.35,float:.12,exit:'fade',dout:.25,
  html:`<div class="strip ${o.right?'pa':''}"><div class="ic" style="background:${o.col||C.gold}">${SIC[icon]}</div><div>${txt}</div>${val?`<div class="v">${val}</div>`:''}</div>`},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const hud=()=>document.getElementById('hud');
const sealAt=(t0,t1,x,y,w,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:SEAL,enter:'stamp',din:.3,sfx:'stamp',sfxv:.7,z:60,float:0,rot:-12,exit:'fade',dout:.2},o));

// page turn: a cream ledger page sweeps right -> left across the screen
function PAGE(t){A({parent:hud(),t0:t-.45,t1:t+.4,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:linear-gradient(90deg,#d9c49a 0%,#EEF2FA 12%,#EEF2FA 88%,#e3e9f2 100%);box-shadow:-40px 0 80px rgba(0,0,0,.5);position:relative">${[...Array(22)].map((_,i)=>`<div style="position:absolute;left:120px;right:120px;top:${180+i*74}px;height:3px;background:rgba(148,163,184,.25)"></div>`).join('')}<div style="position:absolute;left:150px;top:0;bottom:0;width:3px;background:rgba(63,63,70,.25)"></div></div>`,
  fn:tt=>{const p=clamp((tt-(t-.45))/.85);return {dx:lerp(1150,-1150,E.inout(p)),ry:lerp(-35,35,p)}}});
 sfx(t-.4,'paper',.6);sfx(t-.1,'swoosh',.45)}
// split curtain: two dark maroon halves with gold edges close on the centre ribbon, then open
function CURTAIN(t){for(const side of [-1,1])A({parent:hud(),t0:t-.4,t1:t+.5,x:540+side*270,y:960,w:540,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:#F3F5FA;border-${side<0?'right':'left'}:10px solid ${C.th};box-shadow:0 0 60px rgba(11,26,51,.25)"></div>`,
  fn:tt=>{const p=(tt-(t-.4));const c=p<.4?E.out(clamp(p/.4)):1-E.inout(clamp((p-.45)/.45));return {dx:side*560*(1-c)}}});
 sfx(t-.35,'whoosh',.5);sfx(t,'thud',.4)}

// ---------- HUD: light logo on a white chip, section chip, gold progress bar ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(11,26,51,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'DA vs PAAA'],[S[3],'कोण, कोणाशी'],[S[5],'काय लिहिलेलं'],[S[7],'दोन्ही का'],[S[8],'भाग 4']];
A({parent:hud(),t0:.6,t1:S[9],x:800,y:300,w:400,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});
// curtain transition removed (user 5 Dec 2026: do not use this kind of animation anywhere)
for(const s of [S[3],S[5],S[8]])PAGE(s);

// horizontal split (user 5 Dec 2026): DA band on top, PAAA band below, logo-theme ribbon between (S1 - S8)
const YT=760,YB=1340,YR=1050;
A({t0:S[1],t1:S[8]-.05,x:540,y:YR,w:960,cls:'noshadow',z:8,enter:'fade',din:.4,float:0,exit:'fade',dout:.2,
  html:`<div style="height:14px;border-radius:7px;background:linear-gradient(180deg,${C.thD},${C.th} 45%,${C.thL} 55%,${C.thD});box-shadow:0 0 20px rgba(168,151,127,.3)"></div>`,
  draw:(t,lt,oo)=>{oo.el.style.clipPath=`inset(0 ${(1-E.out(clamp(lt/.6)))*100}% 0 0)`}});
PILL2(S[1]+.15,S[8]-.05,160,515,'DA','p-gold',{w:260,st:'font-size:40px;padding:14px 0 10px;width:200px;text-align:center',float:0});
PILL2(S[1]+.3,S[8]-.05,160,1110,'PAAA','p-cream',{w:260,st:'font-size:40px;padding:14px 0 10px;width:200px;text-align:center',float:0});

// ============ HOOK (0 - S1): both agreements, both with the builder; one society's, one only yours ============
{const tB=Q('दोन्ही builder'),tS=Q('पण एक society'),tY=Q('आणि एक फक्त'),tF=Q('फरक माहिती');
 TITLE(0,S[1]-.05,430,[[0,`दोन्ही ${G('करार')}`],[L(tB),`दोन्ही ${G('builder')} सोबत`],[L(tS),`पण एक ${G('society')} चा`],[L(tY),`आणि एक ${Cr('फक्त तुमचा')}`],[L(tF),`${G('फरक')} माहिती आहे?`]],{din:.3});
 ICON(L(tS)-.1,S[1]-.05,300,1080,400,bldgSVG,{enter:'rise',din:.55,sfx:'whoosh',z:30,float:.15});
 ICON(.05,S[1]-.05,300,1040,300,docSVG('DA'),{enter:'left',din:.55,sfx:'whoosh',z:40,float:.25,moves:[{t:L(tS),dur:.6,y:1280,s:.62}]});
 ICON(L(tY)-.1,S[1]-.05,790,1090,210,doorSVG('402'),{enter:'rise',din:.5,sfx:'whoosh',z:30,float:.15});
 ICON(.3,S[1]-.05,790,1040,300,docSVG('PAAA'),{enter:'right',din:.55,sfx:'whoosh',z:40,float:.25,moves:[{t:L(tY),dur:.6,y:1280,s:.62}]});
 ICON(L(tB),S[1]-.05,540,680,170,builderSVG,{enter:'pop',din:.45,sfx:'thud',z:45,float:.2});
 PILL2(L(tB)+.25,S[1]-.05,540,830,'builder','p-out',{w:300,st:'font-size:30px;padding:12px 24px 9px',float:0});
 ARROW({t0:L(tB)+.3,t1:S[1]-.05,d:'M450 715 Q350 715 310 785',color:C.gold,sw:8,head:true,z:44,sfxv:.3});
 ARROW({t0:L(tB)+.45,t1:S[1]-.05,d:'M630 715 Q740 715 785 805',color:C.cream,sw:8,head:true,z:44,sfx:''});
 PILL2(L(tS)+.4,S[1]-.05,300,1500,'पूर्ण society','p-gold',{w:480,st:'font-size:34px'});
 PILL2(L(tY)+.4,S[1]-.05,790,1500,'फक्त तुमचा flat','p-cream',{w:480,st:'font-size:34px'});
 A({t0:L(tF),t1:S[1]-.05,x:540,y:1580,w:400,cls:'chipw',z:60,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,float:0,rot:-8,
   html:`<div style="display:inline-block;border:7px solid ${C.cream};border-radius:16px;padding:10px 30px 6px;color:${C.paD};font:900 64px P;background:#fff">फरक?</div>`});
}

// ============ PROMISE (S1 - S2): DA vs PAAA difference, in simple words ============
{const t=S[1],tD=Q('DA आणि पी ट्रिपल ए मधला'),tSo=Q('सोप्या भाषेत');
 TITLE(L(t),S[2]-.05,400,[[L(t),`पुढच्या ${G('1 मिनिटात')}`],[L(tD),`DA आणि PAAA मधला ${G('फरक')}`],[L(tSo),`${G('सोप्या')} भाषेत`]]);
 ICON(L(t)+.2,S[2]-.05,400,YT,240,docSVG('DA'),{enter:'left',din:.45,z:40});
 ICON(L(t)+.35,S[2]-.05,400,YB,240,docSVG('PAAA'),{enter:'left',din:.45,z:40});
 PILL2(L(tD)+.3,S[2]-.05,770,YT,'society ⇄ builder','p-out',{w:440,st:'font-size:32px;padding:14px 24px 10px'});
 PILL2(L(tD)+.45,S[2]-.05,770,YB,'builder ⇄ तुम्ही','p-out',{w:440,st:'font-size:32px;padding:14px 24px 10px'});
 A({t0:L(tD),t1:S[2]-.05,x:920,y:590,w:140,cls:'noshadow',z:46,enter:'pop',din:.4,sfx:'clock',sfxv:.4,float:.2,
   html:`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="128" fill="#fff" stroke="rgba(168,151,127,.3)" stroke-width="18"/><circle class="ar" cx="150" cy="150" r="128" fill="none" stroke="${C.gold}" stroke-width="18" stroke-dasharray="804" stroke-linecap="round" transform="rotate(-90 150 150)"/><text x="150" y="176" font-family="P" font-weight="900" font-size="84" text-anchor="middle" fill="${C.txt}">60s</text></svg>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.ar').style.strokeDashoffset=804*(1-clamp(lt/2.5))}});
}

// ============ RESULT (S2 - S3): which paper, what to look for ============
{const t=S[2],tK=Q('नेमकं काय'),tN=Q('नक्की कळेल');
 TITLE(L(t),S[3]-.05,400,[[L(t),`कोणत्या ${G('कागदावर')}`],[L(tK),`नेमकं ${G('काय शोधायचं')}`]]);
 const pg=(rows,col)=>`<div style="background:${col};color:#fff;font:800 36px/1 P;text-align:center;padding:16px 0 12px;letter-spacing:1px">${rows}</div><div style="padding:4px 28px 24px">${[88,72,82,64,78].map((w,i)=>`<div class="ln ln${i}" style="height:14px;width:${w}%;background:#E2E8F0;border-radius:7px;margin:16px auto 0"></div>`).join('')}</div>`;
 const hl=k=>(tt,lt,oo)=>{for(let i=0;i<5;i++)oo.el.querySelector('.ln'+i).style.background=(i%2===k&&tt>L(tK)+.2)?C.yel+'99':'#E2E8F0'};
 A({t0:L(t),t1:S[3]-.05,x:600,y:YT+20,w:560,cls:'card',html:pg('DA',C.gold),enter:'right',din:.45,sfx:'paper',sfxv:.4,z:40,float:.2,exit:'fade',dout:.2,draw:hl(0)});
 A({t0:L(t)+.15,t1:S[3]-.05,x:600,y:YB+10,w:560,cls:'card',html:pg('PAAA',C.cream),enter:'right',din:.45,sfx:'',z:40,float:.2,exit:'fade',dout:.2,draw:hl(1)});
 ICON(L(t)+.4,S[3]-.05,720,YT,180,magSVG,{enter:'pop',z:50,float:0,moves:[{t:L(tK),dur:.8,x:520,y:YT+60},{t:L(tK)+1,dur:.9,x:720,y:YB},{t:L(tN),dur:.6,x:520,y:YB+50}]});
 for(const [tt,y] of [[L(tK)+.5,YT+40],[L(tN),YB+40]])A({t0:tt,t1:S[3]-.05,x:200,y,w:110,cls:'chipw',z:55,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:.2,html:`<div style="width:96px;height:96px;margin:auto;border-radius:50%;background:${C.ok};color:#fff;font:900 60px/100px P">✓</div>`});
}

// ============ OPEN LOOP 1 (S3 - S4): who, with whom? ============
{const t=S[3],tK=Q('कोण कोणाशी'),tW=Q('कोणाशी करार');
 TITLE(L(t),S[4]-.05,400,[[L(t),`पण ${G('आधी')}...`]]);
 const card=q=>`<div style="padding:60px 20px 54px;text-align:center;font:900 76px/1 P;color:${C.bg}">${q}</div>`;
 A({t0:L(tK),t1:S[4]-.05,x:580,y:YT,w:460,cls:'card',html:card('कोण?'),enter:'flip',din:.5,sfx:'whoosh',sfxv:.5,z:40,float:.25,exit:'flip',dout:.25});
 A({t0:L(tW),t1:S[4]-.05,x:580,y:YB,w:460,cls:'card',html:card('कोणाशी?'),enter:'flip',din:.5,sfx:'whoosh',sfxv:.5,z:40,float:.25,exit:'flip',dout:.25});
}

// ============ VALUE 1 (S4 - S5): parties, how many, registered, order ============
{const t=S[4],tB=Q('पूर्ण building'),t1=Q('एकच'),tP=Q('पी ट्रिपल ए builder'),tM=Q('प्रत्येक सदस्य'),tJ=Q('जितके flat'),tT=Q('तितके'),tR=Q('दोन्ही करार registered'),tK=Q('आणि क्रमही'),tA=Q('आधी DA'),tG=Q('मग पी ट्रिपल');
 const tO=L(tK);
 TITLE(L(t),S[5]-.05,400,[[L(t),`${G('DA')}: society ⇄ builder`],[L(tP),`${Cr('PAAA')}: builder ⇄ प्रत्येक सदस्य`],[L(tR),`दोन्ही ${G('registered')}`],[tO,`${G('क्रम')} ठरलेला`]],{fs:52});
 // top band: one society building <-> builder, ONE agreement
 ICON(L(t),tO,230,YT+20,190,bldgSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30,fn:bump(L(tB),.1)});
 ICON(L(t)+.5,tO,560,YT,140,builderSVG,{enter:'pop',din:.45,sfx:'thud',z:32});
 LAB(L(t)+.6,tO,560,YT+118,'builder',{fs:28,col:C.goldT,w:200});
 ARROW({t0:L(t)+.7,t1:tO,d:`M350 ${YT-20} H470`,color:C.gold,sw:9,z:31,sfxv:.3});
 ARROW({t0:L(t)+.9,t1:tO,d:`M470 ${YT+30} H350`,color:C.gold,sw:9,z:31,sfx:''});
 A({t0:L(t1),t1:tO,x:850,y:YT+30,w:320,cls:'chipw',z:55,enter:'stamp',din:.3,sfx:'stamp',sfxv:.55,float:0,
   html:`<div style="display:inline-flex;align-items:center;gap:14px"><div style="width:100px;height:100px;border-radius:50%;background:${C.gold};color:#fff;font:900 68px/106px P">1</div><div style="font:800 36px/1.1 P;color:${C.txt};text-align:left">पूर्ण<br>building</div></div>`});
 // bottom band: builder -> each member's door, one PAAA per flat
 ICON(L(tP),tO,540,YB-150,120,builderSVG,{enter:'pop',din:.45,sfx:'thud',z:32});
 const DOORS=[];for(let k=0;k<6;k++)DOORS.push([245+k*118,YB+95,`${40+k+1}`.replace(/^4/,'40')]);
 DOORS.forEach(([x,y,n],i)=>{n=['401','402','403','404','405','406'][i];ICON(L(tP)+.3+i*.1,tO,x,y,88,doorSVG(n,C.cream),{enter:'pop',din:.35,sfx:i?'':'pop',z:30,float:.1});
   ARROW({t0:L(tM)+i*.08,t1:tO,d:`M540 ${YB-85} Q${(540+x)/2} ${YB-40} ${x} ${y-70}`,color:C.cream,sw:4,head:false,z:29,drawT:.45,sfx:i?'':'swoosh',sfxv:.3});
   ICON(L(tJ)+i*.12,tO,x+30,y+45,48,docMini,{enter:'spin',din:.35,sfx:'pop',sfxv:.25,z:34,float:.2})});
 A({t0:L(tJ),t1:tO,x:540,y:YB+245,w:500,cls:'chipw',z:55,enter:'up',din:.35,sfx:'pop',sfxv:.3,float:0,html:'',
   texts:[[L(tJ),`<span class="pill p-cream" style="font-size:32px;padding:14px 22px 10px">जितके flat...</span>`],[L(tT),`<span class="pill p-cream" style="font-size:32px;padding:14px 22px 10px">तितके PAAA = 6</span>`]]});
 sealAt(L(tR)+.05,tO,930,YT-150,140,{rot:-12});
 sealAt(L(tR)+.4,tO,930,YB-150,140,{rot:-12});
 // order: first DA, then PAAA
 ICON(tO+.1,S[5]-.05,360,YT+10,240,docSVG('DA'),{enter:'left',din:.45,z:40,fn:bump(L(tA),.12)});
 ICON(tO+.25,S[5]-.05,360,YB,240,docSVG('PAAA'),{enter:'left',din:.45,z:40,sfx:'',fn:bump(L(tG),.12)});
 const badge=(n,bc=C.gold)=>`<div style="width:96px;height:96px;margin:auto;border-radius:50%;background:${bc};color:#fff;font:900 58px/102px P;box-shadow:0 8px 18px rgba(0,0,0,.25)">${n}</div>`;
 A({t0:L(tA),t1:S[5]-.05,x:140,y:YT+10,w:110,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,html:badge('1')});
 A({t0:L(tG),t1:S[5]-.05,x:140,y:YB,w:110,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,html:badge('2',C.cream)});
 ARROW({t0:L(tA)+.3,t1:S[5]-.05,d:`M760 ${YT+70} Q840 ${YR} 760 ${YB-70}`,color:C.gold,sw:10,z:44,drawT:.6,sfxv:.35});
 LAB(L(tA),S[5]-.05,760,YT,`आधी ${G('DA')}`,{fs:50,w:360,col:C.txt});
 LAB(L(tG),S[5]-.05,760,YB,`मग ${Cr('PAAA')}`,{fs:50,w:360,col:C.txt});
}

// ============ OPEN LOOP 2 (S5 - S6): what is written in which? ============
{const t=S[5];
 TITLE(L(t),S[7]-.05,400,[[L(t),`कोणत्या करारात ${G('काय')}?`],[Q('DA मध्ये सगळ्यांसाठी')-.12,`DA: ${G('सगळ्यांसाठी समान')}`],[Q('पी ट्रिपल ए मध्ये फक्त')-.12,`PAAA: ${Cr('फक्त तुमचं')}`]],{fs:54});
 for(const [y,d] of [[YT+30,0],[YB+30,.15]])A({t0:L(t)+d,t1:S[6]+.2,x:600,y,w:620,cls:'card',enter:'flipx',din:.5,sfx:d?'':'paper',sfxv:.45,z:40,float:.2,exit:'fade',dout:.25,
   html:`<div style="padding:10px 30px 30px">${[80,66,74,58,70].map(w=>`<div style="height:16px;width:${w}%;border-bottom:4px dotted #94A3B8;margin:24px 0 0"></div>`).join('')}</div>`,
   draw:(tt,lt,oo)=>{oo.el.style.boxShadow=`0 22px 44px rgba(30,41,59,.14), 0 0 0 ${Math.sin(lt*6)>0?6:0}px rgba(168,151,127,.5)`}});
}

// ============ VALUE 2 (S6 - S7): DA = common terms for all · PAAA = only yours ============
{const t=S[6],tP=Q('पी ट्रिपल ए मध्ये फक्त');
 const GX=[290,790],dim=(tt)=>({o:tt>L(tP)?lerp(1,.55,clamp((tt-L(tP))/.5)):1,s:tt>L(tP)?lerp(1,.96,clamp((tt-L(tP))/.5)):1});
 const LS=[['Extra carpet','plus','Extra carpet'],['भाडं corpus','rent','भाडं'],['corpus','bag','corpus'],['कामाची मुदत','glass','कामाची मुदत'],['वीस टक्के','bank','20% bank guarantee'],['amenities','tree','amenities'],['उशीर झाला','clock','उशीर = दंड']];
 LS.forEach(([q,icn,txt],i)=>STRIP(L(Q(q,t)),S[7]-.05,GX[i%2],600+Math.floor(i/2)*116,icn,txt,'',{w:430,col:i===6?C.bad:C.gold,fn:dim}));
 PILL2(L(Q('वीस टक्के',t))+.2,S[7]-.05,GX[1],600+3*116,'MCS Act 79A','p-out',{w:430,st:'font-size:24px;padding:10px 18px 8px',sfx:'',fn:dim});
 const RS=[['तुमचा flat नंबर','plate','flat नंबर','402'],['मजला','stairs','मजला','4था'],['carpet area','ruler','carpet area','sq ft'],['parking','park','parking','P-12'],['तुमचं भाडं','truck','भाडं + shifting','₹'],['ताबा कधी','cal','ताबा तारीख','दिनांक']];
 RS.forEach(([q,icn,txt,val],i)=>STRIP(L(Q(q,tP)),S[7]-.05,GX[i%2],1190+Math.floor(i/2)*120,icn,txt,val,{right:1,w:430,col:C.cream}));
 PILL2(L(Q('तुमचा flat नंबर',tP))+.3,S[7]-.05,540,1190+3*120-6,'उदा. = फक्त उदाहरण','p-out',{w:480,st:'font-size:24px;padding:10px 18px 8px',sfx:''});
}

// ============ WHY BOTH (S7 - S8): DA guards the society, PAAA guards your flat ============
{const t=S[7],tD=Q('DA पूर्ण society'),tP=Q('पी ट्रिपल ए तुमच्या flat');
 TITLE(L(t),S[8]-.05,400,[[L(t),`म्हणून ${G('दोन्ही')} हवेत`]]);
 ICON(L(t)+.1,S[8]-.05,400,YT+15,160,bldgSVG,{enter:'rise',din:.5,sfx:'whoosh',z:32});
 ICON(L(tD),S[8]-.05,400,YT+10,300,shieldSVG('rgba(30,58,138,.10)',C.gold),{enter:'zoom',din:.45,sfx:'reveal',sfxv:.5,z:30,float:.1,pulse:.6});
 LAB(L(tD)+.3,S[8]-.05,780,YT,`पूर्ण ${G('society')} चं<br>रक्षण`,{fs:44,w:420,col:C.txt});
 ICON(L(t)+.3,S[8]-.05,400,YB+5,135,doorSVG('402'),{enter:'rise',din:.5,sfx:'',z:32});
 ICON(L(tP),S[8]-.05,400,YB,300,shieldSVG('rgba(224,49,49,.10)',C.cream),{enter:'zoom',din:.45,sfx:'reveal',sfxv:.5,z:30,float:.1,pulse:.6});
 LAB(L(tP)+.3,S[8]-.05,780,YB,`${Cr('तुमच्या flat')} चं<br>रक्षण`,{fs:44,w:420,col:C.txt});
}

// ============ TEASE PART 4 (S8 - S9): builder stops work after the DA? ============
{const t=S[8],tW=Q('काम करत नसेल'),tN=Q('पुढच्या भागात');
 TITLE(L(t),S[9]-.05,420,[[L(t),`${G('DA')} झाल्यावर...`],[L(tW),`builder ${G('काम')} करत नसेल तर?`]],{fs:56});
 ICON(L(t)+.1,S[9]-.05,540,1010,640,craneSVG,{enter:'rise',din:.6,sfx:'whoosh',z:35,float:.1,fn:(tt,lt)=>({r:lt<1.2?Math.sin(lt*9)*1.2*Math.exp(-lt*2):0})});
 A({t0:L(tW)+.3,t1:S[9]-.05,x:900,y:590,w:160,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.45,float:.4,pulse:1,html:`<div style="font:900 140px/1 P;color:${C.bad}">?</div>`});
 PILL2(L(tW)+.5,S[9]-.05,540,1420,'⏸ काम बंद','p-red',{w:360,st:'font-size:34px',sfx:'alert'});
 PILL2(L(tN),S[9]-.05,540,1545,'भाग 4 लवकरच →','p-gold',{sfx:'reveal',st:'font-size:40px'});
}

// ============ OUTRO (S9 - END) ============
{const t=S[9];
 TITLE(L(t),END+1,520,[[L(t),`अशाच ${G('अपडेटसाठी')}`]],{fs:56});
 A({t0:L(t)+.1,t1:END+1,x:540,y:860,w:560,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh',sfxv:.3,float:.15,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:34px;padding:50px 56px;box-shadow:0 30px 60px rgba(0,0,0,.4)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(t)+.3,END+1,Q('फॉलो'),{y:1200,col:C.gold});
 A({t0:L(t)+.3,t1:END+1,x:540,y:1420,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#F3F5FA;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.bg}">MCS Act कलम 79A, निर्देश 4 जुलै 2019 · Registration Act, 1908<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
