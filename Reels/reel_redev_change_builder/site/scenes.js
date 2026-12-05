const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// Builder बदलणं (redev 4/4) - same look as DA vs PAAA (user 5 Dec 2026: "theme tu DA VS PAAA video sarkhi thev"): white bg, champagne chrome, DA navy, red = काम बंद / रद्द / धोका, green = ok. Helpers + drawings copied from reel_redev_da_vs_paaa; scenes on voice cues (cues.js Q()), every element at its word - 0.12 s, every action spans its phrase.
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
const POAcol='#3B5BDB';
const docSVG=(kind)=>{const da=kind!=='PAAA',col=kind==='DA'?C.gold:kind==='POA'?POAcol:C.cream,dk=kind==='DA'?C.goldD:kind==='POA'?'#2B3FA0':C.paD,
 sub=kind==='DA'?['DEVELOPMENT','AGREEMENT']:kind==='POA'?['POWER OF','ATTORNEY']:['PERMANENT ALTERNATE','ACCOMMODATION AGREEMENT'],who=da?['Society','Builder']:['सदस्य','Builder'];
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


// ---------- part 4 drawings ----------
SIC.scale=ic(`<path d="M32 8 v48 M18 56 h28 M10 18 h44"/><path d="M10 18 l-6 16 h12z M54 18 l-6 16 h12z"/>`);
SIC.stop=ic(`<path d="M22 6 h20 l14 14 v20 l-14 14 h-20 l-14 -14 v-20z"/><path d="M22 32 h20"/>`);
SIC.warn=ic(`<path d="M32 8 L58 54 H6z"/><path d="M32 24 v14 M32 46 v1"/>`);
SIC.when=ic(`<rect x="8" y="12" width="48" height="44" rx="6"/><path d="M8 24 h48 M20 6 v10 M44 6 v10"/><text x="32" y="50" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="#fff" stroke="none">?</text>`);
const R=s=>`<span style="color:${C.bad}">${s}</span>`,OK=s=>`<span style="color:${C.ok}">${s}</span>`;
const courtSVG=`<svg viewBox="0 0 300 262" width="100%" style="overflow:visible;filter:drop-shadow(0 16px 16px rgba(11,26,51,.18))"><path d="M14 84 L150 12 L286 84z" fill="${C.gold}"/><text x="150" y="74" font-family="P" font-weight="800" font-size="19" letter-spacing="1" text-anchor="middle" fill="#fff">HIGH COURT</text><rect x="26" y="84" width="248" height="18" fill="${C.goldD}"/>${[0,1,2,3,4].map(i=>`<rect x="${44+i*48}" y="106" width="24" height="108" rx="4" fill="#CBD5E1"/>`).join('')}<rect x="18" y="214" width="264" height="20" fill="${C.goldD}"/><rect x="4" y="234" width="292" height="22" rx="5" fill="${C.gold}"/></svg>`;
const brickSVG=`<svg viewBox="0 0 200 120" width="100%" style="overflow:visible;filter:drop-shadow(0 12px 10px rgba(11,26,51,.2))"><path d="M20 40 l30 -25 h130 l-30 25z" fill="#E07A5F"/><path d="M150 40 l30 -25 v60 l-30 25z" fill="#9C3D2A"/><rect x="20" y="40" width="130" height="60" fill="#C2553A"/></svg>`;
const stopSVG=txt=>{let p='';for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p+=`${100+92*Math.cos(a)},${100+92*Math.sin(a)} `}
 return `<svg viewBox="0 0 200 200" width="100%" style="filter:drop-shadow(0 12px 12px rgba(11,26,51,.22))"><polygon points="${p}" fill="${C.bad}" stroke="#fff" stroke-width="9"/><text x="100" y="122" font-family="P" font-weight="900" font-size="60" text-anchor="middle" fill="#fff">${txt}</text></svg>`};
const warnSVG=`<svg viewBox="0 0 200 184" width="100%" style="overflow:visible;filter:drop-shadow(0 12px 12px rgba(11,26,51,.2))"><path d="M100 12 L190 172 H10z" fill="${C.bad}" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><text x="100" y="156" font-family="P" font-weight="900" font-size="112" text-anchor="middle" fill="#fff">!</text></svg>`;
const hourSVG=`<svg viewBox="0 0 120 180" width="100%" style="overflow:visible;filter:drop-shadow(0 10px 10px rgba(11,26,51,.18))"><defs><clipPath id="hgT"><path d="M30 18 q0 48 30 72 q30 -24 30 -72z"/></clipPath><clipPath id="hgB"><path d="M30 162 q0 -48 30 -72 q30 24 30 72z"/></clipPath></defs><path d="M28 16 q0 50 30 74 q-30 24 -30 74 h64 q0 -50 -30 -74 q30 -24 30 -74z" fill="#EEF2FA"/><rect class="st" clip-path="url(#hgT)" x="20" y="18" width="80" height="72" fill="${C.yel}"/><rect class="sb" clip-path="url(#hgB)" x="20" y="162" width="80" height="0" fill="${C.yel}"/><path d="M28 16 q0 50 30 74 q-30 24 -30 74 h64 q0 -50 -30 -74 q30 -24 30 -74z" fill="none" stroke="${C.gold}" stroke-width="5"/><path d="M16 10 h88 M16 170 h88" stroke="${C.goldD}" stroke-width="10" stroke-linecap="round"/></svg>`;
const sand=(a,b)=>(t,lt,oo)=>{const p=clamp((t-a)/(b-a));const st=oo.el.querySelector('.st'),sb=oo.el.querySelector('.sb');st.setAttribute('y',18+72*p);st.setAttribute('height',72*(1-p));sb.setAttribute('y',162-72*p);sb.setAttribute('height',72*p)};
const coinsSVG=`<svg viewBox="0 0 160 200" width="100%" style="overflow:visible;filter:drop-shadow(0 10px 10px rgba(11,26,51,.18))">${[0,1,2,3,4].map(i=>`<g class="c${i}"><ellipse cx="80" cy="${170-i*26}" rx="62" ry="20" fill="${C.yelD}"/><ellipse cx="80" cy="${164-i*26}" rx="62" ry="20" fill="${C.yel}"/><text x="80" y="${172-i*26}" font-family="P" font-weight="900" font-size="22" text-anchor="middle" fill="${C.yelD}">₹</text></g>`).join('')}</svg>`;
const coinsGo=(a,b)=>(t,lt,oo)=>{const n=Math.floor(clamp((t-a)/(b-a))*5+1e-6);for(let i=0;i<5;i++){const g=oo.el.querySelector('.c'+i);g.style.opacity=i>=5-n?0:1}};
const handsSVG=`<svg viewBox="0 0 300 160" width="100%" style="overflow:visible;filter:drop-shadow(0 10px 10px rgba(11,26,51,.16))">${[0,1,2,3,4].map(i=>{const cx=34+i*58,c=ICOL[i];return `<line class="h${i}" x1="${cx+12}" y1="100" x2="${cx+24}" y2="42" stroke="${c}" stroke-width="10" stroke-linecap="round" opacity="0"/><circle cx="${cx}" cy="74" r="15" fill="${c}"/><path d="M${cx-22} 150 v-34 a22 22 0 0 1 44 0 v34z" fill="${c}"/>`}).join('')}<rect x="0" y="148" width="300" height="10" rx="5" fill="${C.th}"/></svg>`;
const handsUp=(a,b)=>(t,lt,oo)=>{for(let i=0;i<5;i++)oo.el.querySelector('.h'+i).setAttribute('opacity',t>a+(b-a)*i/5?1:0)};
const peopleSVG=`<svg viewBox="0 0 300 300" width="100%" style="overflow:visible">${[...Array(9)].map((_,i)=>{const cx=50+(i%3)*100,cy=56+Math.floor(i/3)*96;return `<g class="p${i}" fill="#CBD5E1"><circle cx="${cx}" cy="${cy-16}" r="16"/><path d="M${cx-26} ${cy+38} v-18 a26 26 0 0 1 52 0 v18z"/></g>`}).join('')}</svg>`;
const peopleGreen=(a,b)=>(t,lt,oo)=>{for(let i=0;i<9;i++)oo.el.querySelector('.p'+i).setAttribute('fill',i<6&&t>a+(b-a)*i/6?C.ok:'#CBD5E1')};
const tile=(n,col)=>`<div style="width:120px;height:196px;margin:auto;border-radius:16px;background:${col};color:#fff;font:900 76px/196px P;text-align:center;box-shadow:0 14px 26px rgba(11,26,51,.22)">${n}</div>`;
const badge=(n,bc=C.gold)=>`<div style="width:92px;height:92px;margin:auto;border-radius:50%;background:${bc};color:#fff;font:900 54px/98px P;box-shadow:0 8px 18px rgba(0,0,0,.2)">${n}</div>`;
const xMark=`<div style="width:96px;height:96px;margin:auto;border-radius:50%;background:${C.bad};color:#fff;font:900 60px/100px P">✗</div>`;
const tick=`<div style="width:96px;height:96px;margin:auto;border-radius:50%;background:${C.ok};color:#fff;font:900 60px/100px P">✓</div>`;

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पुढच्या मिनिटात'),Q('बिल्डरनं अटी'),Q('पण फक्त एक'),Q('आधी बिल्डरला'),Q('पण जुना'),Q('बहुतेक डीए'),Q('म्हणून डीए'),Q('तुमच्या सोसायटीचं'),Q('चारही भाग')];
const END=WT[WT.length-1]+2.6;window.END=END;END_=END;S.push(END);
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.02*p})`});

// ---------- helpers (same as part 3) ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||58}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:0,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:0,exit:'fade',dout:.25},o));
const LAB=(t0,t1,x,y,txt,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||480,cls:'chipw',z:52,enter:'up',din:.35,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.25,html:`<div style="font:700 ${o.fs||34}px/1.25 P;color:${o.col||C.txt};text-shadow:none">${txt}</div>`},o));
const STRIP=(t0,t1,x,y,icon,txt,val,o={})=>A(Object.assign({t0,t1,x,y,w:480,cls:'noshadow',z:45,enter:o.right?'right':'left',din:.45,sfx:'paper',sfxv:.35,float:0,exit:'fade',dout:.25,
  html:`<div class="strip ${o.right?'pa':''}" style="${o.st||''}"><div class="ic" style="background:${o.col||C.gold}">${SIC[icon]}</div><div>${txt}</div>${val?`<div class="v">${val}</div>`:''}</div>`},o));
const STAMPT=(t0,t1,x,y,txt,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||380,cls:'chipw',z:70,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,float:0,rot:-10,exit:'fade',dout:.2,
  html:`<div style="display:inline-block;border:7px solid ${o.col||C.bad};border-radius:16px;padding:10px 26px 6px;color:${o.col||C.bad};font:900 ${o.fs||60}px P;background:rgba(255,255,255,.94)">${txt}</div>`},o));
const DOT=(t0,t1,x,y,html,o={})=>A(Object.assign({t0,t1,x,y,w:110,cls:'chipw',z:60,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,exit:'fade',dout:.2,html},o));
const SRC=(t0,t1,y,txt)=>A({t0,t1,x:540,y,w:960,cls:'chipw',z:40,enter:'fade',din:.4,float:0,exit:'fade',dout:.2,html:`<div style="font:600 22px/1.4 P;color:${C.mut}">${txt}</div>`});
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const dimAfter=tt=>t=>t>tt?{o:lerp(1,.45,clamp((t-tt)/.4))}:null;
const hud=()=>document.getElementById('hud');
function PAGE(t){A({parent:hud(),t0:t-.45,t1:t+.4,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:linear-gradient(90deg,#d9c49a 0%,#EEF2FA 12%,#EEF2FA 88%,#e3e9f2 100%);box-shadow:-40px 0 80px rgba(0,0,0,.5);position:relative">${[...Array(22)].map((_,i)=>`<div style="position:absolute;left:120px;right:120px;top:${180+i*74}px;height:3px;background:rgba(148,163,184,.25)"></div>`).join('')}<div style="position:absolute;left:150px;top:0;bottom:0;width:3px;background:rgba(63,63,70,.25)"></div></div>`,
  fn:tt=>{const p=clamp((tt-(t-.45))/.85);return {dx:lerp(1150,-1150,E.inout(p)),ry:lerp(-35,35,p)}}});
 sfx(t-.4,'paper',.6);sfx(t-.1,'swoosh',.45)}

// ---------- HUD: logo chip + section chip (no progress bar) ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(11,26,51,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[0,'भाग 4/4'],[L(S[2]),'कधी?'],[L(S[4]),'कसा?'],[L(S[6]),'धोका'],[L(S[7]),'भाग 4/4']];
A({parent:hud(),t0:.4,t1:S[9],x:800,y:300,w:400,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
for(const s of [S[3],S[5],S[7]])PAGE(s);

// ============ PROMISE + CALLBACK HOOK (0 - S1): part 3 asked it; yes, the builder can be changed ============
{const e=S[1]-.05,tD=Q('डीए झाला'),tK=Q('काम करत नसेल'),tQ=Q('नसेल तर'),tU=Q('उत्तर हो'),tH=Q('हो बिल्डर'),tB=Q('बिल्डर बदलता'),tY=Q('बदलता येतो'),cut=L(tB)-.05;
 TITLE(0,e,430,[[0,`मागच्या ${G('भागात')}...`],[L(tD),`${G('DA')} झाला, पण`],[L(tK),`builder ${R('काम')} करत नसेल तर?`],[L(tU),`उत्तर...`],[L(tB),`builder ${G('बदलता येतो')}`]],{din:.3});
 PILL2(0,e,540,560,'भाग 3 चा प्रश्न','p-out',{w:500,st:'font-size:30px;padding:12px 26px 9px',sfx:''});
 ICON(0,cut,540,980,520,craneSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30});
 ICON(L(tD),cut,200,1420,190,docSVG('DA'),{enter:'left',din:.45,sfx:'paper',z:40});
 PILL2(L(tK),cut,720,1420,'⏸ काम बंद','p-red',{w:360,st:'font-size:36px',sfx:'alert',sfxv:.5});
 A({t0:L(tQ),t1:L(tH)-.05,x:860,y:720,w:170,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,exit:'pop',dout:.15,html:`<div style="font:900 150px/1 P;color:${C.bad}">?</div>`});
 STAMPT(L(tH),e,540,960,'हो ✓',{col:C.ok,fs:110,w:420,rot:-6,sfxv:.7});
 // old builder walks out, new builder walks in, over "बिल्डर बदलता येतो"
 A({t0:L(tB),t1:e,x:330,y:1360,w:200,cls:'noshadow',html:builderSVG,enter:'fade',din:.15,sfx:'',z:40,float:0,exit:'fade',dout:.1,filter:'grayscale(1) opacity(.75)',
   fn:t=>{const p=E.inout(clamp((t-L(tB))/(tY+.5-L(tB))));return {dx:-560*p,o:1-p*.9}}});
 ICON(L(tY),e,700,1360,200,builderSVG,{enter:'right',din:.7,sfx:'whoosh',z:41});
}

// ============ PROMISE (S1 - S2): when, how, what risk ============
{const e=S[2]-.05,tW=Q('कधी कसा'),tH=Q('कसा आणि'),tR=Q('धोका काय');
 TITLE(L(S[1]),e,430,[[L(S[1]),`पुढच्या ${G('मिनिटात')}`]]);
 STRIP(L(tW),e,540,720,'when','कधी?','',{w:620,st:'font-size:54px'});
 STRIP(L(tH),e,540,960,'stairs','कसा?','',{w:620,right:1,col:C.gold,st:'font-size:54px'});
 STRIP(L(tR),e,540,1200,'warn','धोका?','',{w:620,col:C.bad,st:'font-size:54px;color:'+C.bad,sfx:'alert',sfxv:.4});
}

// ============ VALUE 1 (S2 - S3): when - builder breaks the terms; HC 2026: 13 years, stay refused ============
{const e=S[3]-.05,t=S[2],tM=Q('मोडल्या'),tV=Q('वर्षानुवर्षं'),tBh=Q('भाडं थांबलं'),tS=Q('सोसायटी डीए रद्द'),tR=Q('रद्द करू'),tYr=Q('याच वर्षी'),tMu=Q('मुंबई'),tT=Q('तेरा'),tE=Q('एकही'),tVi=Q('वीट'),tN=Q('न हलवणाऱ्या'),tSt=Q('स्टे नाकारला'),tNk=Q('नाकारला'),cut=L(tYr)-.05;
 TITLE(L(t),e,430,[[L(t),`builder ने ${R('अटी मोडल्या')}`],[L(tS),`society ${G('DA रद्द')} करू शकते`],[L(tYr),`याच वर्षी, ${G('मुंबई हायकोर्ट')}`]],{fs:54});
 // part A: broken terms -> society can cancel the DA
 ICON(L(t),cut,290,880,300,docSVG('DA'),{enter:'left',din:.45,sfx:'paper',z:40,fn:bump(L(tM),.06)});
 ARROW({t0:L(tM),t1:cut,d:'M170 760 L250 840 L210 880 L320 960 L280 1000 L400 1080',color:C.bad,sw:9,head:false,z:44,drawT:.5,sfx:'error',sfxv:.35});
 STRIP(L(tV),cut,770,760,'clock','वर्षानुवर्षं काम नाही','✗',{right:1,w:500,col:C.bad});
 STRIP(L(tBh),cut,770,900,'rent','भाडं थांबलं','✗',{right:1,w:500,col:C.bad});
 ICON(L(tS),cut,770,1170,230,bldgSVG,{enter:'rise',din:.5,sfx:'whoosh',z:32});
 LAB(L(tS),cut,770,1340,'society',{fs:34,col:C.goldT,w:300});
 STAMPT(L(tR),cut,290,900,'रद्द',{fs:84,w:300});
 // part B: Bombay HC, April 2026
 PILL2(L(tYr),e,540,560,'2026','p-gold',{w:260,st:'font-size:36px;padding:12px 30px 9px'});
 ICON(L(tMu),e,290,800,290,courtSVG,{enter:'rise',din:.5,sfx:'whoosh',z:32});
 A({t0:L(tT),t1:e,x:770,y:730,w:420,cls:'chipw',z:55,enter:'stamp',din:.3,sfx:'stamp',sfxv:.55,float:0,html:`<div style="font:900 110px/1 P;color:${C.bad}">13 <span style="font-size:60px;color:${C.txt}">वर्षं</span></div>`});
 A({t0:L(tT),t1:e,x:770,y:860,w:420,cls:'noshadow',z:50,enter:'fade',din:.2,float:0,exit:'fade',dout:.2,
   html:`<div style="font:700 26px/1 P;color:${C.mut};display:flex;justify-content:space-between"><span>2013</span><span>2026</span></div><div style="height:18px;border-radius:9px;background:#E2E8F0;overflow:hidden;margin-top:10px"><div class="f" style="height:100%;width:0;background:${C.bad}"></div></div>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.f').style.width=clamp((tt-L(tT))/(tE-L(tT)))*100+'%'}});
 A({t0:L(tE),t1:e,x:770,y:1070,w:180,cls:'noshadow',html:brickSVG,enter:'down',din:.45,sfx:'thud',sfxv:.5,z:44,float:0,exit:'fade',dout:.2});
 LAB(L(tE),e,770,1190,'एकही वीट...',{fs:36,w:520,texts:[[L(tE),`<div style="font:700 36px/1.25 P;color:${C.txt}">एकही ${R('वीट')}...</div>`],[L(tN),`<div style="font:700 36px/1.25 P;color:${C.txt}">एकही ${R('वीट')} न हलवणारा builder</div>`]]});
 ICON(L(tSt),e,290,1210,240,stopSVG('स्टे'),{enter:'pop',din:.4,sfx:'alert',sfxv:.45,z:45});
 STAMPT(L(tNk),e,290,1380,'नाकारला',{fs:56,w:360,rot:-8});
 SRC(L(tMu)+.3,e,1600,'Bombay HC · Pioneer Constructions v. Sahakarnagar CHS · 24 एप्रिल 2026');
}

// ============ OPEN LOOP 1 (S3 - S4): one resolution is not enough; wrong order and it all falls ============
{const e=S[4]-.05,t=S[3],tE=Q('एक ठराव'),tP=Q('पुरेसा'),tNa=Q('नाही क्रम'),tK=Q('क्रम चुकला'),tC=Q('चुकला'),tSg=Q('सगळं');
 TITLE(L(t),e,430,[[L(t),`फक्त ${G('एक ठराव')}?`],[L(tP),`${R('पुरेसा नाही')}`],[L(tK),`${G('क्रम')} चुकला तर...`]]);
 A({t0:L(tE),t1:L(tK)-.05,x:540,y:880,w:440,cls:'card',enter:'flipx',din:.45,sfx:'paper',sfxv:.45,z:40,float:0,exit:'fade',dout:.2,
   html:`<div style="background:${C.gold};color:#fff;font:800 44px/1 P;text-align:center;padding:20px 0 14px">ठराव</div><div style="padding:6px 34px 30px">${[86,70,80,62].map(w=>`<div style="height:14px;width:${w}%;background:#E2E8F0;border-radius:7px;margin:20px auto 0"></div>`).join('')}</div>`});
 DOT(L(tNa),L(tK)-.05,720,780,xMark,{sfx:'error'});
 const X=[270,450,630,810],COL=[C.gold,ICOL[0],ICOL[4],C.th];
 for(let i=0;i<4;i++){const sw=i===1?X[2]:i===2?X[1]:null,tf=L(tSg)+i*.24;
  A({t0:L(tK)+i*.08,t1:e,x:X[i],y:1080,w:130,cls:'noshadow',html:tile(i+1,COL[i]),enter:'up',din:.35,sfx:i?'':'pop',sfxv:.35,z:40+i,float:0,exit:'fade',dout:.2,
    moves:sw?[{t:L(tC),dur:.35,x:sw}]:undefined,
    fn:tt=>{const q=clamp((tt-tf)/.3),p=q*q;return p>0?{r:84*p,dy:60*p,dx:40*p}:null}});
  if(i)sfx(tf+.28,'thud',.3)}
}

// ============ VALUE 2 (S4 - S5): how - notice, SGM, cancel DA + POA, new builder with 51% ============
{const e=S[5]-.05,t=S[4],tL=Q('लेखी'),tSu=Q('सुधारायला'),tM2=Q('मग एसजीएम'),tSg=Q('एसजीएम'),tRk=Q('रद्द करण्याचा'),tM3=Q('मग डीए आणि पॉवर'),tDa=Q('डीए आणि पॉवर'),tPw=Q('पॉवर'),tRd=Q('रद्द आणि नवीन'),tA4=Q('आणि नवीन'),tNv=Q('नवीन'),tPn=Q('पुन्हा'),tEk=Q('एकूण'),tFf=Q('एक्कावन्न'),tMj=Q('मंजुरीनं');
 const RY=[600,830,1060,1290];
 const H=(m,s)=>`<div style="padding:22px 30px 18px;text-align:left"><div style="font:800 44px/1.2 P;color:${C.txt}">${m}</div>${s?`<div style="font:700 32px/1.3 P;color:${C.mut};margin-top:6px">${s}</div>`:''}</div>`;
 const ROW=(i,tb,tStart,texts,next)=>{const f=next?dimAfter(L(next)):null;
  DOT(L(tStart),e,110,RY[i],badge(i+1,i===2?C.bad:C.gold),{sfx:'pop',fn:f});
  A({t0:L(texts[0][0]),t1:e,x:690,y:RY[i],w:660,cls:'card',enter:'right',din:.4,sfx:'paper',sfxv:.35,z:40,float:0,exit:'fade',dout:.2,html:'',texts:texts.map(([tt,m,s])=>[L(tt),H(m,s)]),fn:f})};
 ROW(0,0,t,[[tL,'लेखी नोटीस'],[tSu,'लेखी नोटीस','सुधारायला मुदत']],tM2);
 ICON(L(tL),e,250,RY[0],120,envMini,{enter:'left',din:.45,sfx:'whoosh',fn:dimAfter(L(tM2))});
 A({t0:L(tSu),t1:e,x:960,y:RY[0]+10,w:70,cls:'noshadow',html:hourSVG,enter:'pop',din:.3,sfx:'clock',sfxv:.3,z:50,float:0,exit:'fade',dout:.2,draw:sand(L(tSu),tM2),fn:dimAfter(L(tM2))});
 ROW(1,0,tM2,[[tSg,'SGM'],[tRk,'SGM मध्ये','रद्द करण्याचा ठराव']],tM3);
 A({t0:L(tSg),t1:e,x:250,y:RY[1],w:170,cls:'noshadow',html:handsSVG,enter:'pop',din:.4,sfx:'pop',sfxv:.3,z:42,float:0,exit:'fade',dout:.2,draw:handsUp(L(tSg),tM3-.2),fn:dimAfter(L(tM3))});
 ROW(2,0,tM3,[[tDa,'DA'],[tPw,'DA + Power of Attorney'],[tRd,'DA + Power of Attorney','दोन्ही रद्द']],tA4);
 ICON(L(tDa),e,225,RY[2],95,docSVG('DA'),{enter:'left',din:.4,sfx:'paper',z:42,fn:dimAfter(L(tA4))});
 ICON(L(tPw),e,300,RY[2]+10,95,docSVG('POA'),{enter:'left',din:.4,sfx:'paper',z:43,fn:dimAfter(L(tA4))});
 STAMPT(L(tRd),e,262,RY[2],'रद्द',{fs:44,w:190,z:60,fn:dimAfter(L(tA4))});
 ROW(3,0,tA4,[[tNv,'नवीन builder'],[tPn,'नवीन builder','पुन्हा पूर्ण प्रक्रिया']]);
 ICON(L(tNv),e,250,RY[3],130,builderSVG,{enter:'right',din:.45,sfx:'whoosh',z:42});
 // 51% of total members: bar fills across "एकूण सदस्यांच्या एक्कावन्न"
 A({t0:L(tEk),t1:e,x:540,y:1490,w:880,cls:'noshadow',z:45,enter:'up',din:.35,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,
   html:`<div style="font:700 30px/1 P;color:${C.txt};text-align:left;margin-bottom:12px">एकूण सदस्य</div><div style="position:relative;height:40px;border-radius:20px;background:#E2E8F0;overflow:hidden"><div class="f" style="height:100%;width:0;background:${C.ok}"></div><div style="position:absolute;left:51%;top:0;bottom:0;width:5px;margin-left:-2px;background:${C.txt}"></div></div>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.f').style.width=(tt<tFf?clamp((tt-L(tEk))/(tFf-L(tEk)))*51:51+clamp((tt-tFf)/(tMj+.25-tFf))*9)+'%'}});
 A({t0:L(tFf),t1:e,x:549,y:1580,w:300,cls:'chipw',z:60,enter:'stamp',din:.3,sfx:'stamp',sfxv:.55,float:0,html:`<div style="font:900 64px/1 P;color:${C.ok}">51%</div>`});
 PILL2(L(tMj),e,860,1580,'मंजुरी ✓','p-gold',{w:260,st:`font-size:30px;padding:12px 22px 9px;background:${C.ok};border-color:${C.ok};color:#fff`,sfx:'ding',sfxv:.4});
}

// ============ OPEN LOOP 2 (S5 - S6): will the old builder stay quiet? the risk is here ============
{const e=S[6]-.05,t=S[5],tJ=Q('जुना'),tG=Q('गप्प'),tD=Q('धोका इथे');
 TITLE(L(t),e,430,[[L(t),`पण ${G('जुना builder')}`],[L(tG),`${G('गप्प')} बसेल?`],[L(tD),`${R('धोका')} इथे आहे`]]);
 ICON(L(tJ),e,540,900,300,builderSVG,{enter:'rise',din:.5,sfx:'whoosh',z:40,filter:'grayscale(1)',fn:t=>t>L(tD)?{filter:'grayscale(1) sepia(1) hue-rotate(-50deg) saturate(3)'}:null});
 A({t0:L(tG),t1:e,x:760,y:720,w:140,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,html:`<div style="font:900 130px/1 P;color:${C.bad}">?</div>`});
 ICON(L(tD),e,540,1290,250,warnSVG,{enter:'zoom',din:.4,sfx:'alert',sfxv:.55,z:45,pulse:.8});
}

// ============ VALUE 3a (S6 - tA): arbitration, stay, time + money, compensation ============
{const t=S[6],tA=Q('आणि बिल्डरनं स्वतःच'),e=tA-.1,tDa=Q('डीए मध्ये आर्बिट्रेशनचा'),tAr=Q('आर्बिट्रेशनचा'),tB=Q('बिल्डर स्टे'),tSt=Q('स्टे मागू'),tT=Q('त्यात'),tV=Q('वर्षं आणि पैसा'),tP=Q('पैसा'),tSo=Q('सोसायटीची'),tC=Q('चूक'),tN=Q('नुकसानभरपाई');
 const SY=[600,725,850,975];
 STRIP(L(tAr),e,540,SY[0],'scale','Arbitration clause','',{w:860,col:C.bad});
 STRIP(L(tB),e,540,SY[1],'stop','builder स्टे मागू शकतो','',{w:860,col:C.bad,right:1});
 STRIP(L(tV),e,540,SY[2],'glass','वर्षं + पैसा जातो','',{w:860,col:C.bad});
 STRIP(L(tSo),e,540,SY[3],'bag','society ची चूक ठरली तर नुकसानभरपाई','',{w:860,col:C.bad,right:1});
 // big picture below, one per phrase
 ICON(L(tDa),L(tB)-.05,540,1340,260,docSVG('DA'),{enter:'up',din:.4,sfx:'paper',z:40});
 A({t0:L(tAr),t1:L(tB)-.05,x:540,y:1400,w:420,cls:'chipw',z:46,enter:'fade',din:.2,float:0,exit:'fade',dout:.15,
   html:`<div style="display:inline-block;position:relative;font:800 36px/1 P;color:${C.txt};padding:12px 18px 8px"><div class="hl" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${C.yel}cc;border-radius:8px;z-index:-1"></div>Arbitration clause</div>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.hl').style.width=clamp((tt-L(tAr))/.9)*100+'%'}});
 ICON(L(tB),L(tT)-.05,370,1340,190,builderSVG,{enter:'left',din:.4,sfx:'whoosh',z:40});
 ICON(L(tSt),L(tT)-.05,700,1340,230,stopSVG('स्टे'),{enter:'pop',din:.35,sfx:'alert',sfxv:.45,z:42});
 A({t0:L(tV),t1:L(tSo)-.05,x:400,y:1360,w:130,cls:'noshadow',html:hourSVG,enter:'pop',din:.35,sfx:'clock',sfxv:.35,z:42,float:0,exit:'fade',dout:.2,draw:sand(L(tV),tSo-.1)});
 A({t0:L(tV)+.15,t1:L(tSo)-.05,x:680,y:1370,w:170,cls:'noshadow',html:coinsSVG,enter:'pop',din:.35,sfx:'',z:42,float:0,exit:'fade',dout:.2,draw:coinsGo(L(tP),tSo-.15)});
 sfx(L(tP)+.1,'coin',.4);
 ICON(L(tSo),e,300,1360,200,bldgSVG,{enter:'rise',din:.45,sfx:'whoosh',z:40});
 PILL2(L(tC),e,300,1520,'चूक','p-red',{w:180,st:'font-size:32px;padding:10px 24px 8px',sfx:'error',sfxv:.35});
 ARROW({t0:L(tN),t1:e,d:'M430 1340 H640',color:C.bad,sw:10,head:true,z:44,drawT:.5,sfxv:.3});
 ICON(L(tN),e,780,1340,150,builderSVG,{enter:'right',din:.4,sfx:'',z:40});
 PILL2(L(tN)+.2,e,740,1520,'₹ नुकसानभरपाई','p-red',{w:380,st:'font-size:30px;padding:10px 22px 8px',sfx:'coin',sfxv:.35});
}

// ============ VALUE 3b (tA - S7): builder hands the project over himself -> RERA 15: 2/3 allottees + MahaRERA ============
{const e=S[7]-.05,tA=Q('आणि बिल्डरनं स्वतःच'),tB=Q('बिल्डरनं स्वतःच'),tPr=Q('प्रोजेक्ट'),tDu=Q('दुसऱ्या'),tDi=Q('दिला'),tRe=Q('रेरा'),tDo=Q('दोन तृतीयांश'),tTr=Q('तृतीयांश'),tAl=Q('ॲलॉटीज'),tMr=Q('महारेराची'),tPv=Q('परवानगी');
 TITLE(L(tB),e,430,[[L(tB),`builder ने ${G('स्वतःच')} project दिला तर?`],[L(tRe),`${G('RERA कलम 15')}`],[L(tPv),`RERA कलम 15: ${OK('परवानगी')} लागते`]],{fs:50});
 ICON(L(tB),e,200,700,170,builderSVG,{enter:'left',din:.45,sfx:'whoosh',z:40});
 LAB(L(tB),e,200,820,'builder 1',{fs:28,w:220,col:C.goldT});
 ICON(L(tDu),e,880,700,170,builderSVG,{enter:'right',din:.45,sfx:'whoosh',z:40});
 LAB(L(tDu),e,880,820,'builder 2',{fs:28,w:220,col:C.goldT});
 // the project moves toward builder 2, stops at the RERA gate, crosses after "परवानगी"
 ICON(L(tPr),e,200,1010,170,bldgSVG,{enter:'pop',din:.4,sfx:'pop',z:42,moves:[{t:L(tDi),dur:.5,x:470},{t:L(tPv)+.15,dur:.6,x:880}]});
 A({t0:L(tRe),t1:e,x:670,y:1010,w:240,cls:'noshadow',z:46,enter:'pop',din:.3,sfx:'thud',sfxv:.45,float:0,exit:'fade',dout:.2,
   html:`<div class="bar" style="height:30px;border-radius:15px;transform-origin:8% 50%;background:repeating-linear-gradient(45deg,${C.bad} 0 24px,#fff 24px 44px);box-shadow:0 6px 14px rgba(0,0,0,.2)"></div>`,
   draw:(tt,lt,oo)=>{const p=E.out(clamp((tt-L(tPv))/.35));const b=oo.el.querySelector('.bar');b.style.transform=`rotate(${-80*p}deg)`;if(tt>L(tPv))b.style.background=`repeating-linear-gradient(45deg,${C.ok} 0 24px,#fff 24px 44px)`}});
 PILL2(L(tRe)+.05,e,540,1170,'RERA कलम 15','p-gold',{w:340,st:'font-size:32px;padding:12px 24px 9px'});
 A({t0:L(tDo),t1:e,x:300,y:1430,w:280,cls:'noshadow',html:peopleSVG,enter:'up',din:.35,sfx:'pop',sfxv:.3,z:42,float:0,exit:'fade',dout:.2,draw:peopleGreen(L(tDo),tAl+.2)});
 A({t0:L(tDo),t1:e,x:300,y:1610,w:360,cls:'chipw',z:50,enter:'up',din:.3,sfx:'',float:0,exit:'fade',dout:.2,html:'',
   texts:[[L(tDo),`<div style="font:900 44px/1 P;color:${C.ok}">2/3</div>`],[L(tAl),`<div style="font:900 40px/1 P;color:${C.ok}">2/3 <span style="color:${C.txt};font-size:32px">allottees</span></div>`]]});
 A({t0:L(tMr),t1:e,x:780,y:1430,w:250,cls:'noshadow',html:`<div style="background:#fff;border-radius:50%;padding:8px;box-shadow:0 12px 22px rgba(11,26,51,.2)"><img src="a/logo_maharera.png" style="width:100%;display:block"></div>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,z:50,float:0,exit:'fade',dout:.2});
 PILL2(L(tPv),e,780,1610,'परवानगी ✓','p-gold',{w:300,st:`font-size:32px;padding:12px 22px 9px;background:${C.ok};border-color:${C.ok};color:#fff`,sfx:'ding',sfxv:.45});
 SRC(L(tRe)+.3,e,1690,'RERA Act 2016, कलम 15(1): 2/3 allottees + Authority ची आधी लेखी मंजुरी');
}

// ============ TAKEAWAY (S7 - S8): write the termination clause clearly while making the DA ============
{const e=S[8]-.05,t=S[7],tD=Q('डीए करतानाच'),tTm=Q('टर्मिनेशन'),tK=Q('क्लॉज स्पष्ट'),tSp=Q('स्पष्ट'),tLi=Q('लिहून');
 TITLE(L(t),e,430,[[L(t),`म्हणून...`],[L(tD),`${G('DA')} करतानाच`],[L(tTm),`${G('Termination clause')}`],[L(tSp),`${G('स्पष्ट')} लिहून घ्या`]]);
 ICON(L(tD),e,540,950,380,docSVG('DA'),{enter:'up',din:.45,sfx:'paper',z:40});
 A({t0:L(tTm),t1:e,x:540,y:1290,w:640,cls:'card',z:46,enter:'up',din:.35,sfx:'paper',sfxv:.35,float:0,exit:'fade',dout:.2,
   html:`<div style="padding:26px 30px 22px"><div style="display:inline-block;position:relative;font:800 46px/1 P;color:${C.txt};padding:12px 18px 8px"><div class="hl" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${C.yel}cc;border-radius:8px;z-index:-1"></div>Termination clause</div></div>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.hl').style.width=clamp((tt-L(tTm))/(tK+.45-L(tTm)))*100+'%'}});
 DOT(L(tLi),e,900,1290,tick,{sfx:'ding'});
}

// ============ CTA (S8 - S9): how many years is yours stuck? comment the number ============
{const t=S[8],e=S[9]+.3,tR=Q('रिडेव्हलपमेंट'),tK=Q('किती वर्षं'),tC=Q('कमेंटमध्ये'),tA=Q('आकडा'),tLh=Q('लिहा');
 TITLE(L(t),S[9]-.05,430,[[L(t),`तुमच्या ${G('society')} चं`],[L(tR),`तुमचं ${G('redevelopment')}`],[L(tK),`${G('किती वर्षं')} अडकलंय?`]],{fs:54});
 ICON(L(tR),S[9]-.05,540,880,440,craneSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30});
 A({t0:L(tK),t1:S[9]-.05,x:850,y:640,w:160,cls:'noshadow',html:hourSVG,enter:'pop',din:.35,sfx:'clock',sfxv:.35,z:44,float:0,exit:'fade',dout:.2,draw:sand(L(tK),tC)});
 COMMENT_BOX(L(tC),e,L(tA),tLh+.15,'8 वर्षं',{y:1345});
}

// ============ OUTRO (S9 - END): all four parts on the page, follow ============
{const t=S[9],tBh=Q('भाग पेजवर'),tPj=Q('पेजवर'),tF=Q('फॉलो');
 TITLE(L(t),END+1,430,[[L(t),`${G('चारही')} भाग पेजवर`]],{fs:56});
 const P=[['1','DA'],['2','PAAA'],['3','DA vs PAAA'],['4','builder बदलणं']];
 P.forEach(([n,s],i)=>A({t0:L(t)+i*.32,t1:END+1,x:165+i*250,y:690,w:230,cls:'card',z:45,enter:'up',din:.35,sfx:'pop',sfxv:.3,float:0,
   html:`<div style="padding:18px 8px 16px;text-align:center;${i===3?`box-shadow:inset 0 0 0 5px ${C.gold};border-radius:inherit`:''}">${badge(n,i===3?C.bad:C.gold)}<div style="font:800 26px/1.2 P;color:${C.txt};margin-top:12px;white-space:nowrap">${s}</div></div>`}));
 A({t0:L(tPj),t1:END+1,x:540,y:1000,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh',sfxv:.3,float:0,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:34px;padding:40px 46px;box-shadow:0 30px 60px rgba(0,0,0,.25)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(tF),END+1,tF+.5,{y:1260,col:C.gold,label:'Follow करा →'});
 A({t0:L(tF),t1:END+1,x:540,y:1450,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#F3F5FA;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">MCS Act कलम 79A (4 जुलै 2019) · RERA कलम 15 · Bombay HC 2026<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
