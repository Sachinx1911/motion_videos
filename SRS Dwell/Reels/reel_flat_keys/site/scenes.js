const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// Flat keys reel ("5 किल्ल्या") - DA vs PAAA white look copied from reel_redev_pmc (7 Dec 2026). navy = owner / society, slate = documents, brass yellow = keys, green = ok, red = warning.
// Champagne #A8977F only for chrome (logo chip, section chip, progress). Paper cards, no border frames.
const C={tc:'#1E3A8A',tcD:'#172554',tcL:'#E0E7FF',sl:'#475569',slD:'#27272A',slL:'#DDE3EC',sand:'#F1F4F8',sandD:'#C9B79C',or:'#FACC15',orD:'#CA8A04',txt:'#27272A',
  th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',ok:'#16A34A',okL:'#DCFCE7',bad:'#DC2626',badL:'#FEE2E2',yel:'#FACC15',yelD:'#CA8A04',skin:'#E8B98F',coat:'#22262B'};
const T=s=>`<span style="color:${C.tc}">${s}</span>`,SL=s=>`<span style="color:${C.sl}">${s}</span>`,R=s=>`<span style="color:${C.bad}">${s}</span>`,G=s=>`<span style="color:${C.ok}">${s}</span>`;

// ---------- ambient (as DA vs PAAA): lamp light breathing from the top-left, soft vignette ----------
let END_=93;
function drawAmb(c,t){
  c.save();
  const br=.8+.2*Math.sin(t*.9);
  const g=c.createRadialGradient(170,-80,0,170,-80,1500);g.addColorStop(0,`rgba(168,151,127,${.06*br})`);g.addColorStop(1,'rgba(168,151,127,0)');
  c.fillStyle=g;c.fillRect(0,0,1080,1920);
  const v=c.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(11,26,51,.06)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
  c.restore()}

// ---------- drawn objects ----------
const SH='filter:drop-shadow(0 16px 18px rgba(47,72,88,.18))';
const fig=(x,y,col,s=1,arms='down')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="20" fill="${col}"/><path d="M-30 30 v-40 a30 30 0 0 1 60 0 v40z" fill="${col}"/>${arms==='up'?`<path d="M-26 -18 l-22 -48 M26 -18 l22 -48" stroke="${col}" stroke-width="12" stroke-linecap="round"/>`:''}</g>`;
// PMC: yellow helmet, terracotta vest, clipboard
const pmcSVG=`<svg viewBox="0 0 200 330" width="100%" style="overflow:visible;${SH}">
 <rect x="62" y="230" width="28" height="90" rx="12" fill="${C.sl}"/><rect x="110" y="230" width="28" height="90" rx="12" fill="${C.sl}"/>
 <path d="M40 240 v-90 a60 60 0 0 1 120 0 v90z" fill="#fff"/><path d="M52 240 v-100 a48 48 0 0 1 30 -40 v140z M148 240 v-100 a48 48 0 0 0 -30 -40 v140z" fill="${C.tc}"/>
 <path d="M58 200 h84" stroke="${C.yel}" stroke-width="8"/>
 <circle cx="100" cy="66" r="36" fill="${C.skin}"/><path d="M60 62 a40 40 0 0 1 80 0z" fill="${C.yel}"/><rect x="52" y="58" width="96" height="12" rx="6" fill="${C.yelD}"/>
 <circle cx="88" cy="74" r="4" fill="${C.txt}"/><circle cx="112" cy="74" r="4" fill="${C.txt}"/><path d="M90 88 q10 7 20 0" fill="none" stroke="${C.txt}" stroke-width="4" stroke-linecap="round"/>
 <g transform="rotate(-8 150 190)"><rect x="128" y="146" width="62" height="84" rx="8" fill="${C.sandD}"/><rect x="134" y="156" width="50" height="68" rx="4" fill="#fff"/><rect x="146" y="140" width="26" height="14" rx="4" fill="${C.sl}"/>
 ${[0,1,2].map(i=>`<rect x="140" y="${168+i*16}" width="${[38,30,34][i]}" height="6" rx="3" fill="${C.slL}"/>`).join('')}</g>
 <rect x="66" y="168" width="44" height="22" rx="6" fill="#fff"/><text x="88" y="185" font-family="P" font-weight="800" font-size="16" text-anchor="middle" fill="${C.tc}">PMC</text></svg>`;
// builder: slate suit, tie, white helmet
const builderSVG=`<svg viewBox="0 0 200 330" width="100%" style="overflow:visible;${SH}">
 <rect x="62" y="230" width="28" height="90" rx="12" fill="${C.slD}"/><rect x="110" y="230" width="28" height="90" rx="12" fill="${C.slD}"/>
 <path d="M40 240 v-90 a60 60 0 0 1 120 0 v90z" fill="${C.sl}"/><path d="M84 102 l16 18 l16 -18z" fill="#fff"/><path d="M100 118 l-8 50 l8 12 l8 -12z" fill="${C.or}"/>
 <circle cx="100" cy="66" r="36" fill="${C.skin}"/><path d="M60 62 a40 40 0 0 1 80 0z" fill="${C.yel}"/><rect x="52" y="58" width="96" height="12" rx="6" fill="${C.yelD}"/>
 <circle cx="88" cy="74" r="4" fill="${C.txt}"/><circle cx="112" cy="74" r="4" fill="${C.txt}"/><path d="M88 88 q12 9 24 0" fill="none" stroke="${C.txt}" stroke-width="4" stroke-linecap="round"/>
 <rect x="60" y="190" width="80" height="22" rx="6" fill="#fff"/><text x="100" y="207" font-family="P" font-weight="800" font-size="16" text-anchor="middle" fill="${C.orD}">BUILDER</text></svg>`;
// lawyer: black coat, white bands
const lawyerSVG=`<svg viewBox="0 0 200 330" width="100%" style="overflow:visible;${SH}">
 <rect x="62" y="230" width="28" height="90" rx="12" fill="${C.coat}"/><rect x="110" y="230" width="28" height="90" rx="12" fill="${C.coat}"/>
 <path d="M40 240 v-90 a60 60 0 0 1 120 0 v90z" fill="${C.coat}"/><path d="M90 104 h20 l-4 40 h-12z" fill="#fff"/><path d="M84 102 l16 16 l16 -16" fill="none" stroke="#fff" stroke-width="6"/>
 <circle cx="100" cy="66" r="36" fill="${C.skin}"/><path d="M64 56 a36 30 0 0 1 72 0 v-6 a36 36 0 0 0 -72 0z" fill="${C.coat}"/>
 <circle cx="88" cy="72" r="4" fill="${C.txt}"/><circle cx="112" cy="72" r="4" fill="${C.txt}"/><rect x="80" y="64" width="40" height="14" rx="7" fill="none" stroke="${C.txt}" stroke-width="3"/>
 <path d="M90 90 q10 5 20 0" fill="none" stroke="${C.txt}" stroke-width="4" stroke-linecap="round"/></svg>`;
// old society building with a nameboard
const oldBldg=`<svg viewBox="0 0 320 470" width="100%" style="overflow:visible;${SH}"><rect x="30" y="70" width="260" height="390" rx="6" fill="#FBF3E6" stroke="${C.sl}" stroke-width="6"/><path d="M18 70 h284" stroke="${C.sl}" stroke-width="9" stroke-linecap="round"/>
 <rect x="80" y="20" width="160" height="44" rx="10" fill="${C.tc}"/><text x="160" y="51" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="#fff">SOCIETY</text>
 ${[0,1,2,3,4,5].map(f=>[0,1,2].map(k=>`<rect class="w" x="${60+k*76}" y="${96+f*56}" width="48" height="36" rx="3" fill="#fff" stroke="${C.sl}" stroke-width="4"/>`).join('')).join('')}
 <rect x="130" y="400" width="60" height="60" fill="${C.sandD}" stroke="${C.sl}" stroke-width="5"/>
 <path class="ck" d="M232 98 l-14 40 l16 26 l-18 44" fill="none" stroke="${C.sl}" stroke-width="4" opacity=".55"/></svg>`;
const crackSVG=`<svg viewBox="0 0 320 470" width="100%" style="overflow:visible"><path d="M160 70 l-22 80 l34 40 l-30 70 l28 50 l-24 80" fill="none" stroke="${C.bad}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// finished new tower
const towerSVG=`<svg viewBox="0 0 260 520" width="100%" style="overflow:visible;${SH}"><rect x="40" y="40" width="180" height="470" rx="10" fill="#fff" stroke="${C.tc}" stroke-width="7"/><path d="M30 40 h200" stroke="${C.tc}" stroke-width="9" stroke-linecap="round"/>
 ${[...Array(9)].map((_,f)=>[0,1,2].map(k=>`<rect class="w" x="${62+k*50}" y="${62+f*48}" width="36" height="30" rx="4" fill="${C.slL}"/>`).join('')).join('')}<rect x="110" y="470" width="40" height="40" fill="${C.sl}"/></svg>`;
const strike=`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="130" fill="none" stroke="${C.bad}" stroke-width="22"/><path d="M58 242 L242 58" stroke="${C.bad}" stroke-width="22" stroke-linecap="round"/></svg>`;
const tick=(col=C.ok)=>`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${col}"/><path d="M28 52 l15 15 l30 -32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross=`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${C.bad}"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const qTag=`<svg viewBox="0 0 120 160" width="100%" style="overflow:visible;${SH}"><path d="M60 0 v30" stroke="${C.sl}" stroke-width="4"/><rect x="10" y="30" width="100" height="120" rx="16" fill="${C.tc}"/><text x="60" y="122" font-family="P" font-weight="900" font-size="92" text-anchor="middle" fill="#fff">?</text></svg>`;
// committee room door (closed) with 3 figures behind frosted glass
const roomSVG=`<svg viewBox="0 0 360 440" width="100%" style="overflow:visible;${SH}"><defs><filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs>
 <rect x="0" y="0" width="360" height="440" rx="12" fill="${C.sl}"/><rect x="22" y="22" width="316" height="418" rx="8" fill="#B98A5E"/>
 <rect x="50" y="56" width="260" height="190" rx="8" fill="#F4EFE6"/><g filter="url(#bl)" opacity=".6">${fig(110,200,C.sl,.9)}${fig(180,196,C.tcD,.95)}${fig(250,200,C.sl,.9)}</g>
 <rect x="50" y="56" width="260" height="190" rx="8" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="4"/>
 <rect x="110" y="270" width="140" height="44" rx="10" fill="#fff"/><text x="180" y="301" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="${C.sl}">COMMITTEE</text>
 <circle cx="300" cy="360" r="13" fill="${C.yel}" stroke="${C.yelD}" stroke-width="4"/></svg>`;
const quoteSVG=n=>`<svg viewBox="0 0 220 280" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="220" height="280" rx="18" fill="#fff" stroke="${C.tcL}" stroke-width="5"/><rect x="0" y="0" width="220" height="64" rx="18" fill="${C.tc}"/><rect x="0" y="40" width="220" height="24" fill="${C.tc}"/>
 <text x="110" y="44" font-family="P" font-weight="800" font-size="28" text-anchor="middle" fill="#fff">Quotation</text>
 ${[0,1,2,3].map(i=>`<rect x="26" y="${92+i*30}" width="${[168,120,150,100][i]}" height="12" rx="6" fill="${C.slL}"/>`).join('')}
 <circle cx="110" cy="230" r="30" fill="${C.sand}"/><text x="110" y="242" font-family="P" font-weight="900" font-size="34" text-anchor="middle" fill="${C.tcD}">${n}</text></svg>`;
const letterSVG=`<svg viewBox="0 0 300 380" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="300" height="380" rx="16" fill="#fff" stroke="${C.slL}" stroke-width="5"/>
 <text x="150" y="58" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="${C.sl}">Appointment</text><text x="150" y="92" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="${C.sl}">Letter</text>
 ${[0,1,2,3,4].map(i=>`<rect x="32" y="${122+i*28}" width="${[236,200,220,160,190][i]}" height="11" rx="5" fill="${C.slL}"/>`).join('')}
 <path d="M40 330 q30 -26 60 0 t60 0" fill="none" stroke="${C.sl}" stroke-width="4"/></svg>`;
const sealSVG=`<svg viewBox="0 0 200 200" width="100%" style="overflow:visible"><circle cx="100" cy="100" r="88" fill="none" stroke="${C.tc}" stroke-width="10"/><circle cx="100" cy="100" r="70" fill="none" stroke="${C.tc}" stroke-width="4"/>
 <text x="100" y="94" font-family="P" font-weight="900" font-size="30" text-anchor="middle" fill="${C.tc}">SOCIETY</text><text x="100" y="128" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.tc}">✓ मंजूर</text></svg>`;
// report booklet with 3 icon slots (FSI / area / rent) that light up
const reportSVG=`<svg viewBox="0 0 300 390" width="100%" style="overflow:visible;filter:drop-shadow(0 22px 20px rgba(47,72,88,.2))"><rect x="16" y="16" width="280" height="370" rx="16" fill="${C.tcL}"/>
 <rect x="0" y="0" width="280" height="370" rx="16" fill="#fff" stroke="${C.tc}" stroke-width="6"/><rect x="0" y="0" width="280" height="86" rx="16" fill="${C.tc}"/><rect x="0" y="60" width="280" height="26" fill="${C.tc}"/>
 <text x="140" y="40" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="#fff">PROJECT</text><text x="140" y="70" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="#fff">REPORT</text>
 ${['FSI','Area','भाडं'].map((l,i)=>`<g class="r${i}" opacity=".25"><rect x="30" y="${110+i*84}" width="220" height="68" rx="14" fill="${C.sand}"/><text x="140" y="${154+i*84}" font-family="P" font-weight="800" font-size="30" text-anchor="middle" fill="${C.tcD}">${l}</text></g>`).join('')}</svg>`;
const tapeSVG=`<svg viewBox="0 0 80 470" width="100%" style="overflow:visible"><rect x="26" y="0" width="28" height="470" rx="6" fill="${C.yel}" stroke="${C.yelD}" stroke-width="3"/>${[...Array(23)].map((_,i)=>`<rect x="26" y="${10+i*20}" width="${i%5===0?20:11}" height="3" fill="${C.txt}"/>`).join('')}</svg>`;
const folderSVG=`<svg viewBox="0 0 300 240" width="100%" style="overflow:visible;${SH}"><path d="M0 30 a14 14 0 0 1 14 -14 h90 l20 22 h162 a14 14 0 0 1 14 14 v174 a14 14 0 0 1 -14 14 h-272 a14 14 0 0 1 -14 -14z" fill="${C.sl}"/>
 <rect x="20" y="50" width="260" height="170" rx="10" fill="#fff"/>${[0,1,2,3].map(i=>`<rect x="40" y="${74+i*32}" width="${[210,170,190,140][i]}" height="12" rx="6" fill="${C.slL}"/>`).join('')}
 <rect x="80" y="170" width="140" height="40" rx="10" fill="${C.tc}"/><text x="150" y="198" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="#fff">TENDER</text></svg>`;
const docSVG=(title,col=C.sl)=>`<svg viewBox="0 0 220 280" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="220" height="280" rx="16" fill="#fff" stroke="${C.slL}" stroke-width="5"/>
 <rect x="0" y="0" width="220" height="62" rx="16" fill="${col}"/><rect x="0" y="40" width="220" height="22" fill="${col}"/><text x="110" y="42" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="#fff">${title}</text>
 ${[0,1,2,3,4].map(i=>`<rect x="26" y="${86+i*30}" width="${[168,130,150,110,140][i]}" height="12" rx="6" fill="${C.slL}"/>`).join('')}</svg>`;
const magSVG=`<svg viewBox="0 0 160 160" width="100%" style="overflow:visible;${SH}"><circle cx="64" cy="64" r="48" fill="rgba(255,255,255,.55)" stroke="${C.tc}" stroke-width="12"/><path d="M100 100 l44 44" stroke="${C.tcD}" stroke-width="18" stroke-linecap="round"/><path d="M40 46 a30 30 0 0 1 22 -14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
// building under construction: scaffold + crane
const siteSVG=`<svg viewBox="0 0 360 460" width="100%" style="overflow:visible;${SH}"><path d="M300 20 v420" stroke="${C.yelD}" stroke-width="12"/><path d="M120 30 h240" stroke="${C.yelD}" stroke-width="12"/><path d="M200 30 v60" stroke="${C.sl}" stroke-width="4"/><rect x="186" y="90" width="28" height="22" fill="${C.sl}"/>
 <rect x="40" y="150" width="220" height="290" fill="#FBF3E6" stroke="${C.sl}" stroke-width="6"/>${[0,1,2,3].map(f=>[0,1,2].map(k=>`<rect x="${64+k*66}" y="${176+f*64}" width="40" height="34" fill="#fff" stroke="${C.sl}" stroke-width="4"/>`).join('')).join('')}
 ${[0,1,2,3,4].map(i=>`<path d="M30 ${150+i*72} h240" stroke="${C.tc}" stroke-width="5" opacity=".7"/>`).join('')}<path d="M30 150 v290 M270 150 v290" stroke="${C.tc}" stroke-width="6"/></svg>`;
const eyeSVG=`<svg viewBox="0 0 200 120" width="100%" style="overflow:visible;${SH}"><path d="M10 60 q90 -70 180 0 q-90 70 -180 0z" fill="#fff" stroke="${C.tc}" stroke-width="8"/><circle cx="100" cy="60" r="30" fill="${C.tc}"/><circle cx="100" cy="60" r="13" fill="${C.txt}"/><circle cx="110" cy="50" r="6" fill="#fff"/></svg>`;
// exam sheet with 4 numbered lines
const examSVG=`<svg viewBox="0 0 320 420" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="320" height="420" rx="18" fill="#fff" stroke="${C.tcL}" stroke-width="6"/>
 <text x="160" y="62" font-family="P" font-weight="900" font-size="40" text-anchor="middle" fill="${C.tcD}">परीक्षा</text><path d="M60 80 h200" stroke="${C.tc}" stroke-width="5"/>
 ${[0,1,2,3].map(i=>`<circle cx="52" cy="${132+i*72}" r="22" fill="${C.tc}"/><text x="52" y="${142+i*72}" font-family="P" font-weight="900" font-size="26" text-anchor="middle" fill="#fff">${i+1}</text><rect x="90" y="${124+i*72}" width="${[190,160,200,150][i]}" height="16" rx="8" fill="${C.slL}"/>`).join('')}</svg>`;
const laptopSVG=`<svg viewBox="0 0 300 220" width="100%" style="overflow:visible;${SH}"><rect x="30" y="0" width="240" height="160" rx="12" fill="${C.sl}"/><rect x="42" y="12" width="216" height="136" rx="6" fill="#fff"/>
 <rect x="60" y="30" width="180" height="70" rx="6" fill="${C.tcL}"/><path d="M80 90 l40 -40 l30 26 l20 -16 l50 30z" fill="${C.tc}" opacity=".7"/><rect x="60" y="112" width="120" height="10" rx="5" fill="${C.slL}"/><rect x="60" y="130" width="90" height="10" rx="5" fill="${C.slL}"/>
 <path d="M0 168 h300 l-20 26 h-260z" fill="${C.slD}"/><text x="150" y="214" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="${C.sl}">Presentation</text></svg>`;
const pinSVG=`<svg viewBox="0 0 100 140" width="100%" style="overflow:visible;${SH}"><path d="M50 136 C20 90 6 70 6 48 a44 44 0 0 1 88 0 c0 22 -14 42 -44 88z" fill="${C.tc}"/><circle cx="50" cy="48" r="18" fill="#fff"/></svg>`;
const bubble=(txt,col,fs=30,w=360)=>`<div style="position:relative;display:inline-block;background:#fff;border:5px solid ${col};border-radius:28px;padding:18px 26px 14px;font:800 ${fs}px/1.25 P;color:${col};box-shadow:0 14px 28px rgba(47,72,88,.14);white-space:nowrap">${txt}<div style="position:absolute;left:40px;bottom:-26px;width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:24px solid ${col}"></div></div>`;
const bellSVG=`<svg viewBox="0 0 200 220" width="100%" style="overflow:visible;${SH}"><rect x="88" y="0" width="24" height="26" rx="8" fill="${C.yelD}"/><path d="M40 160 c0 -70 10 -134 60 -134 s60 64 60 134z" fill="${C.yel}" stroke="${C.yelD}" stroke-width="6"/><rect x="24" y="156" width="152" height="22" rx="11" fill="${C.yelD}"/><circle cx="100" cy="196" r="18" fill="${C.yelD}"/>
 <path d="M66 70 q-6 30 -4 60" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/></svg>`;
const tagSVG=`<svg viewBox="0 0 260 150" width="100%" style="overflow:visible;${SH}"><path d="M60 0 h184 a16 16 0 0 1 16 16 v118 a16 16 0 0 1 -16 16 h-184 l-60 -75z" fill="${C.bad}"/><circle cx="42" cy="75" r="14" fill="#fff"/>
 <text x="160" y="96" font-family="P" font-weight="900" font-size="52" text-anchor="middle" fill="#fff">SALE</text></svg>`;
const fileLock=`<svg viewBox="0 0 260 330" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="260" height="330" rx="18" fill="#fff" stroke="${C.slL}" stroke-width="5"/><rect x="0" y="0" width="260" height="64" rx="18" fill="${C.sl}"/><rect x="0" y="40" width="260" height="24" fill="${C.sl}"/>
 <text x="130" y="44" font-family="P" font-weight="800" font-size="28" text-anchor="middle" fill="#fff">परवानगी</text>
 <g transform="translate(0 50)"><rect x="80" y="160" width="100" height="90" rx="14" fill="${C.yel}" stroke="${C.yelD}" stroke-width="5"/><path d="M98 160 v-28 a32 32 0 0 1 64 0 v28" fill="none" stroke="${C.yelD}" stroke-width="12"/><circle cx="130" cy="200" r="11" fill="${C.yelD}"/></g>
 <text x="130" y="118" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="${C.bad}">अजून नाही</text></svg>`;
const phoneSVG=`<svg viewBox="0 0 160 290" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="160" height="290" rx="26" fill="${C.sl}"/><rect x="10" y="24" width="140" height="244" rx="12" fill="#fff"/><rect x="62" y="10" width="36" height="6" rx="3" fill="#516b7c"/>
 <rect x="22" y="40" width="116" height="140" rx="10" fill="${C.tcL}"/><path d="M66 82 l34 28 l-34 28z" fill="${C.tc}"/><rect x="22" y="196" width="116" height="48" rx="24" fill="${C.ok}"/><text x="80" y="228" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="#fff">Share ➤</text></svg>`;
const tableSVG=`<svg viewBox="0 0 340 260" width="100%" style="overflow:visible;${SH}"><path d="M10 130 h320 l-22 32 h-276z" fill="#B98A5E"/><rect x="44" y="162" width="14" height="90" fill="#8B5E3C"/><rect x="282" y="162" width="14" height="90" fill="#8B5E3C"/>
 ${fig(90,120,C.sl,.9)}${fig(170,114,C.tcD,.95)}${fig(250,120,C.sl,.9)}<rect x="110" y="20" width="120" height="40" rx="10" fill="#fff" stroke="${C.th}" stroke-width="3"/><text x="170" y="48" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.sl}">COMMITTEE</text></svg>`;
const coinSVG=`<svg viewBox="0 0 100 100" width="100%" style="overflow:visible"><circle cx="50" cy="50" r="44" fill="${C.yel}" stroke="${C.yelD}" stroke-width="7"/><text x="50" y="66" font-family="P" font-weight="900" font-size="46" text-anchor="middle" fill="${C.yelD}">₹</text></svg>`;
const handSVG=`<svg viewBox="0 0 120 120" width="100%" style="overflow:visible"><path d="M60 110 c-26 0 -40 -16 -40 -40 v-24 a8 8 0 0 1 16 0 v18 v-40 a8 8 0 0 1 16 0 v34 v-42 a8 8 0 0 1 16 0 v42 v-34 a8 8 0 0 1 16 0 v40 v-14 a8 8 0 0 1 16 0 v26 c0 26 -14 34 -40 34z" fill="${C.skin}" stroke="#c9946a" stroke-width="3"/></svg>`;
const IK={
 plan:`<svg viewBox="0 0 64 64" width="100%"><rect x="6" y="6" width="52" height="52" rx="4" fill="none" stroke="#fff" stroke-width="5"/><path d="M6 30 h26 v28 M32 6 v14" stroke="#fff" stroke-width="5" fill="none"/></svg>`,
 rent:`<svg viewBox="0 0 64 64" width="100%"><path d="M6 30 L32 8 L58 30 v28 h-52z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><text x="32" y="52" font-family="P" font-weight="900" font-size="24" text-anchor="middle" fill="#fff">₹</text></svg>`,
 deal:`<svg viewBox="0 0 64 64" width="100%"><rect x="12" y="4" width="40" height="56" rx="4" fill="none" stroke="#fff" stroke-width="5"/><path d="M20 18 h24 M20 30 h24 M20 42 h14" stroke="#fff" stroke-width="5"/></svg>`};
const ikChip=(k,label,col)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:130px;height:130px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;box-shadow:0 14px 26px rgba(47,72,88,.2)"><div style="width:64px">${IK[k]}</div></div><div style="font:800 34px/1 P;color:${C.txt}">${label}</div></div>`;


// ---------- objects for this reel ----------
// brass key with its number on the bow (n=0: no number)
const keyG=(n,col=C.yel,dk=C.yelD)=>`<circle cx="80" cy="80" r="68" fill="${col}" stroke="${dk}" stroke-width="8"/><circle cx="80" cy="80" r="40" fill="#fff"/>
 ${n?`<text x="80" y="100" font-family="P" font-weight="900" font-size="56" text-anchor="middle" fill="${C.tc}">${n}</text>`:''}
 <rect x="140" y="64" width="240" height="32" rx="10" fill="${col}" stroke="${dk}" stroke-width="6"/><rect x="300" y="92" width="26" height="40" rx="4" fill="${col}" stroke="${dk}" stroke-width="6"/><rect x="344" y="92" width="26" height="54" rx="4" fill="${col}" stroke="${dk}" stroke-width="6"/>
 <path d="M160 74 h150" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>`;
const keySVG=(n,col,dk)=>`<svg viewBox="0 0 400 160" width="100%" style="overflow:visible;${SH}">${keyG(n,col,dk)}</svg>`;
// key ring with 5 numbered keys; each key is <g class="k1..k5">
const RINGA=[-90,-18,54,126,198];
const ringSVG=`<svg viewBox="0 0 600 600" width="100%" style="overflow:visible;${SH}"><circle cx="300" cy="300" r="62" fill="none" stroke="${C.sl}" stroke-width="14"/>
 ${RINGA.map((a,i)=>`<g class="k${i+1}" transform="rotate(${a} 300 300)"><g transform="translate(356 256) scale(.55)">${keyG(0)}<text x="80" y="100" transform="rotate(${-a} 80 80)" font-family="P" font-weight="900" font-size="56" text-anchor="middle" fill="${C.tc}">${i+1}</text></g></g>`).join('')}</svg>`;
const houseSVG=`<svg viewBox="0 0 320 300" width="100%" style="overflow:visible;${SH}"><path d="M20 140 L160 20 L300 140z" fill="${C.tc}"/><rect x="50" y="130" width="220" height="160" rx="6" fill="#fff" stroke="${C.tc}" stroke-width="8"/>
 <rect x="135" y="200" width="50" height="90" rx="4" fill="${C.sl}"/><circle cx="174" cy="248" r="5" fill="${C.yel}"/><rect x="72" y="160" width="46" height="40" rx="4" fill="${C.tcL}"/><rect x="202" y="160" width="46" height="40" rx="4" fill="${C.tcL}"/></svg>`;
const receiptSVG=`<svg viewBox="0 0 200 250" width="100%" style="overflow:visible;${SH}"><path d="M0 0 h200 v230 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14 l-20 -14 l-20 14z" fill="#fff" stroke="${C.slL}" stroke-width="5"/>
 <text x="100" y="56" font-family="P" font-weight="800" font-size="34" text-anchor="middle" fill="${C.sl}">पावती</text>${[0,1].map(i=>`<rect x="30" y="${84+i*28}" width="${[140,100][i]}" height="11" rx="5" fill="${C.slL}"/>`).join('')}
 <text x="100" y="188" font-family="P" font-weight="900" font-size="44" text-anchor="middle" fill="${C.txt}">₹</text></svg>`;
const stopSVG=`<svg viewBox="0 0 240 240" width="100%" style="overflow:visible;${SH}"><path d="M70 6 h100 l64 64 v100 l-64 64 h-100 l-64 -64 v-100z" fill="${C.bad}" stroke="#fff" stroke-width="10"/><text x="120" y="140" font-family="P" font-weight="900" font-size="58" text-anchor="middle" fill="#fff">थांबा</text></svg>`;
const ocSVG=`<svg viewBox="0 0 420 300" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="420" height="300" rx="16" fill="#fff" stroke="${C.tc}" stroke-width="6"/><rect x="14" y="14" width="392" height="272" rx="10" fill="none" stroke="${C.tcL}" stroke-width="4"/>
 <text x="210" y="62" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.sl}">OCCUPANCY</text><text x="210" y="94" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.sl}">CERTIFICATE</text>
 ${[0,1,2].map(i=>`<rect x="40" y="${124+i*28}" width="${[220,180,200][i]}" height="11" rx="5" fill="${C.slL}"/>`).join('')}
 <g class="seal"><circle cx="330" cy="200" r="54" fill="none" stroke="${C.tc}" stroke-width="8"/><text x="330" y="216" font-family="P" font-weight="900" font-size="44" text-anchor="middle" fill="${C.tc}">OC</text></g>
 <path d="M44 250 q24 -22 48 0 t48 0" fill="none" stroke="${C.sl}" stroke-width="4"/></svg>`;
const govSVG=`<svg viewBox="0 0 220 200" width="100%" style="overflow:visible;${SH}"><path d="M10 60 L110 8 L210 60z" fill="${C.sl}"/><rect x="20" y="60" width="180" height="16" fill="${C.slD}"/>${[0,1,2,3].map(i=>`<rect x="${36+i*44}" y="84" width="20" height="88" fill="#fff" stroke="${C.sl}" stroke-width="5"/>`).join('')}<rect x="10" y="172" width="200" height="20" rx="4" fill="${C.sl}"/></svg>`;
Object.assign(IK,{
 water:`<svg viewBox="0 0 64 64" width="100%"><path d="M32 6 C20 24 12 34 12 42 a20 20 0 0 0 40 0 c0 -8 -8 -18 -20 -36z" fill="#fff"/></svg>`,
 power:`<svg viewBox="0 0 64 64" width="100%"><path d="M36 4 L12 36 h18 l-4 24 l26 -34 h-18z" fill="#fff"/></svg>`,
 loan:`<svg viewBox="0 0 64 64" width="100%"><path d="M6 24 L32 8 L58 24z" fill="#fff"/><path d="M12 28 v22 M24 28 v22 M40 28 v22 M52 28 v22" stroke="#fff" stroke-width="6"/><rect x="6" y="52" width="52" height="7" fill="#fff"/></svg>`,
 sale:`<svg viewBox="0 0 64 64" width="100%"><path d="M30 6 h26 v26 l-28 28 l-26 -26z" fill="#fff"/><circle cx="46" cy="16" r="5" fill="${C.sl}"/></svg>`,
 share:`<svg viewBox="0 0 64 64" width="100%"><rect x="8" y="6" width="48" height="52" rx="6" fill="none" stroke="#fff" stroke-width="5"/><circle cx="32" cy="38" r="9" fill="#fff"/><path d="M18 18 h28" stroke="#fff" stroke-width="5"/></svg>`,
 tax:`<svg viewBox="0 0 64 64" width="100%"><path d="M6 30 L32 8 L58 30 v28 h-52z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><text x="32" y="52" font-family="P" font-weight="900" font-size="22" text-anchor="middle" fill="#fff">%</text></svg>`});
const calSVG=`<svg viewBox="0 0 100 100" width="100%" style="overflow:visible;${SH}"><rect x="6" y="14" width="88" height="80" rx="12" fill="#fff" stroke="${C.tc}" stroke-width="5"/><rect x="6" y="14" width="88" height="26" rx="12" fill="${C.tc}"/><rect x="6" y="28" width="88" height="12" fill="${C.tc}"/>
 <rect x="24" y="4" width="8" height="20" rx="4" fill="${C.sl}"/><rect x="68" y="4" width="8" height="20" rx="4" fill="${C.sl}"/><text x="50" y="80" font-family="P" font-weight="900" font-size="36" text-anchor="middle" fill="${C.txt}">15</text></svg>`;
const wallSVG=`<svg viewBox="0 0 300 220" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="300" height="220" rx="10" fill="#FBF3E6" stroke="${C.sl}" stroke-width="6"/>
 ${[0,1,2,3].map(r=>[0,1,2].map(k=>`<rect x="${(r%2?-40:10)+k*110}" y="${14+r*52}" width="100" height="42" rx="3" fill="none" stroke="${C.sandD}" stroke-width="3"/>`).join('')).join('')}
 <path class="ck" d="M150 0 l-18 50 l26 34 l-24 50 l20 40 l-12 46" fill="none" stroke="${C.bad}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// land plot with the tower; dashed marking only around the land (area marking)
const landSVG=`<svg viewBox="0 0 520 420" width="100%" style="overflow:visible;${SH}"><path d="M60 250 L300 200 L500 290 L250 380z" fill="#E7E2D3"/>
 <path class="pl" d="M60 250 L300 200 L500 290 L250 380z" fill="none" stroke="#F97316" stroke-width="7" stroke-dasharray="20 12" stroke-linejoin="round"/>
 <g transform="translate(220 10)"><rect x="0" y="20" width="120" height="290" rx="6" fill="#fff" stroke="${C.tc}" stroke-width="6"/>${[...Array(6)].map((_,f)=>[0,1].map(k=>`<rect x="${18+k*50}" y="${40+f*42}" width="34" height="26" rx="3" fill="${C.slL}"/>`).join('')).join('')}</g></svg>`;
const doorSVG=`<svg viewBox="0 0 300 440" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="300" height="440" rx="8" fill="${C.sl}"/><rect x="22" y="22" width="256" height="418" fill="#2B3A4F"/>
 <g class="lf" style="transform-origin:22px 0;transform-box:view-box"><rect x="22" y="22" width="256" height="418" fill="#B98A5E"/><rect x="50" y="56" width="200" height="150" rx="6" fill="none" stroke="#9A6E45" stroke-width="6"/><rect x="50" y="240" width="200" height="160" rx="6" fill="none" stroke="#9A6E45" stroke-width="6"/><circle cx="240" cy="230" r="13" fill="${C.yel}" stroke="${C.yelD}" stroke-width="4"/></g></svg>`;
const sealFix=`<svg viewBox="0 0 200 200" width="100%" style="overflow:visible"><circle cx="100" cy="100" r="88" fill="none" stroke="${C.ok}" stroke-width="10"/><text x="100" y="92" font-family="P" font-weight="900" font-size="28" text-anchor="middle" fill="${C.ok}">REGISTERED</text><text x="100" y="128" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="${C.ok}">✓ नोंदणी</text></svg>`;

const ikChipS=(k,col)=>`<div style="width:76px;height:76px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center"><div style="width:40px">${IK[k]}</div></div>`;

function buildScenes(){
const L=t=>t-.12;
// sections: hook, promise, key1..key2, open loop, key3, key4, key5, recap, CTA
const S=[0,Q('म्हणून नवीन'),Q('पहिली किल्ली'),Q('दुसरी'),Q('आता building'),Q('थांबा'),Q('चौथी'),Q('आणि शेवटची'),Q('म्हणजे पाच'),Q('तुमच्याकडे')];
const END=Q('करा',S[9])+2.8;window.END=END;END_=END;S.push(END);
const WH=[S[1],S[4],S[8],S[9]];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));let dx=0,bl=0;
  for(const w of WH){const d=t-w;if(d>-.25&&d<0){const q=E.inout((d+.25)/.25);dx=-700*q;bl=26*q}else if(d>=0&&d<.25){const q=1-E.out(d/.25);dx=700*q;bl=26*q}}
  const st=document.getElementById('stage');st.style.transform=`translateX(${dx}px) scale(${1+.025*p})`;st.style.filter=bl>.3?`blur(${bl}px)`:''});
for(const w of WH){sfx(w-.22,'whoosh',.5)}
PART({type:'dust',t0:0,t1:END,n:34,life:8,color:'#ead8b8'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||60}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-tc',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.4,z:55,float:.15,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.35,z:42,float:.3,exit:'fade',dout:.25},o));
const GCARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div class="glass" style="padding:${o.pad||'22px 28px'}">${inner}</div>`,enter:'up',din:.45,sfx:'swoosh',sfxv:.3,z:40,float:.15,exit:'fade',dout:.25},o));
// card whose rows slide in on their words: rows = [[t, leftHtml, rightHtml]]
const ROWS=(t0,t1,x,y,w,head,rows,o={})=>GCARD(t0,t1,x,y,w,(head?`<div style="font:800 40px/1.2 P;color:${C.tc};margin-bottom:18px;text-align:left">${head}</div>`:'')+rows.map(([tt,l,r],i)=>
  `<div class="rw" data-t="${L(tt)}" style="display:flex;align-items:center;gap:20px;margin:${i?16:0}px 0 0;opacity:0;background:${C.sand};border-radius:16px;padding:14px 18px">${l}<div style="margin-left:auto">${r||''}</div></div>`).join(''),
  Object.assign({pad:'32px 36px',draw:(t,lt,oo)=>{if(!oo.rw)oo.rw=[...oo.el.querySelectorAll('.rw')];oo.rw.forEach(r=>{const p=clamp((t-+r.dataset.t)/.25);r.style.opacity=p;r.style.transform=`translateX(${(1-E.out(p))*60}px)`});tickDraw(t,lt,oo)}},o));
const rowTxt=(s,fs=40)=>`<div style="font:800 ${fs}px/1.2 P;color:${C.txt};white-space:nowrap">${s}</div>`;
const smallTick=(tt)=>`<div class="tk" data-t="${L(tt)}" style="width:58px;opacity:0">${tick()}</div>`;
const tickDraw=(t,lt,oo)=>{if(!oo.tk)oo.tk=[...oo.el.querySelectorAll('.tk')];oo.tk.forEach(k=>{const p=clamp((t-+k.dataset.t)/.25);k.style.opacity=p;k.style.transform=`scale(${E.back2(p)})`})};
const withTicks=o=>o;
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const hud=()=>document.getElementById('hud');
function GATE(t){[0,1].forEach(k=>{const sgn=k?1:-1;
  A({parent:hud(),t0:t-.42,t1:t+.5,x:k?810:270,y:960,w:540,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   html:`<div style="height:1920px;background:linear-gradient(180deg,#FFFFFF,#F3F5FA);border-${k?'left':'right'}:10px solid ${C.th};box-shadow:0 0 40px rgba(39,39,42,.15)"></div>`,
   fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42))/.36)):1-E.inout(clamp((tt-(t+.08))/.38));return {dx:sgn*(1-a)*560}}})});
  sfx(t-.4,'swoosh',.6);sfx(t,'thud',.35);punch(t,.03)}
for(const s of [S[2],S[3],S[5],S[6],S[7]])GATE(s);
{const st=document.createElement('style');st.textContent=`.p-tc{background:${C.tc};color:#fff;box-shadow:0 12px 26px rgba(30,58,138,.25)}.p-sl{background:${C.sl};color:#fff;box-shadow:0 12px 26px rgba(47,72,88,.25)}.p-ok{background:${C.ok};color:#fff;box-shadow:0 12px 26px rgba(22,163,74,.25)}.p-yel{background:${C.yel};color:${C.txt};box-shadow:0 12px 26px rgba(202,138,4,.25)}`;document.head.appendChild(st)}
// big numbered key that opens each key section, then flies away
const BIGKEY=(t0,t1,n)=>ICON(t0,t1,540,1060,520,keySVG(n),{enter:'spin',din:.5,sfx:'ding',sfxv:.45,z:44,float:.2,exit:'pop',dout:.3,fn:(t,lt)=>({r:Math.sin(lt*2.4)*5})});

// ---------- HUD: logo chip, section chip, champagne progress ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(47,72,88,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'घराच्या 5 किल्ल्या'],[S[2],'किल्ली 1'],[S[3],'किल्ली 2'],[S[5],'किल्ली 3'],[S[6],'किल्ली 4'],[S[7],'किल्ली 5'],[S[8],'5 किल्ल्या']];
A({parent:hud(),t0:.6,t1:S[9],x:790,y:300,w:420,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});

// ============ HOOK (0 - S1): a key can be copied for a few rupees; ownership can't, it lives in papers ============
{const tKa=Q('काही'),tD=Q('डुप्लिकेट'),tP=Q('पण घराची'),tM=Q('मालकी'),tD2=Q('डुप्लिकेट होत'),tH=Q('होत नाही'),tT=Q('ती असते'),tK=Q('कागदांमध्ये'),e=S[1]-.05;
 TITLE(0,e,470,[[0,`${T('किल्ली')}?`],[L(tD),`${T('डुप्लिकेट')}? काही रुपयांत!`],[L(tP),`पण घराची ${T('मालकी')}?`],[L(tH),`डुप्लिकेट ${R('होत नाही')}`],[L(tT),`ती असते ${T('कागदांमध्ये')}`]],{din:.3,fs:64});
 ICON(0,L(tP),540,1020,520,keySVG(0),{enter:'zoom',din:.4,sfx:'ding',sfxv:.4,z:40,float:.2,exit:'left',dout:.3,moves:[{t:L(tD),dur:.3,y:930}]});
 ICON(L(tD),L(tP),540,930,520,keySVG(0,'#FDE68A',C.yel),{enter:'fade',din:.05,sfx:'swoosh',z:39,float:0,exit:'right',dout:.3,moves:[{t:L(tD),dur:.35,y:1230}],fn:(t,lt)=>({o:clamp(lt/.15)*.85})});
 PILL2(L(tKa),L(tP),540,1560,'₹ काही रुपये','p-yel',{w:500,st:'font-size:44px'});
 ICON(L(tP),e,540,1060,420,houseSVG,{enter:'rise',din:.4,sfx:'whoosh',z:38,float:.15,moves:[{t:L(tD2),dur:.35,x:330,s:.85},{t:L(tT),dur:.35,x:540,y:1150,s:.6}]});
 PILL2(L(tM),L(tT),540,1560,'मालकी','p-tc',{w:400,st:'font-size:44px'});
 ICON(L(tD2),L(tT),760,1080,360,houseSVG,{enter:'right',din:.3,sfx:'',z:37,float:0,fn:(t,lt)=>({o:.45})});
 ICON(L(tH),L(tT),760,1080,330,strike,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,z:45,float:0});
 shake(L(tH)+.05,10);
 [[-170,-10],[0,-30],[170,-10]].forEach(([dx,r],i)=>ICON(L(tK)+i*.06,e,540+dx,900,230,docSVG(['करार','OC','नाव'][i],i===1?C.tc:C.sl),{enter:'up',din:.3,sfx:i?'':'paper',z:36+i,float:.15,rot:r/3}));
}

// ============ PROMISE (S1 - S2): not one real key but five; one by one ============
{const t0=S[1],tKh=Q('खरी'),tEk=Q('एक',tKh),tNa=Q('नाही',tEk),tPa=Q('पाच',tEk),tAj=Q('आज'),tEke=Q('एकेक'),e=S[2]-.05;
 TITLE(L(t0),e,470,[[L(t0),`नवीन ${T('flat')} घेताना`],[L(tKh),`खरी किल्ली ${T('एक')}?`],[L(tNa),`${R('नाही')}, किल्ल्या ${T('पाच')}!`],[L(tAj),`आज ${T('एकेक')} करून बघूया`]],{fs:62});
 ICON(L(t0)+.05,L(tPa),540,1060,300,towerSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30,float:.1,exit:'fade',dout:.3,
   draw:(tt,lt,oo)=>{if(!oo.ws)oo.ws=[...oo.el.querySelectorAll('.w')];oo.ws.forEach((w,i)=>w.setAttribute('fill',lt>.4+i*.03?'#FDE68A':C.slL))}});
 ICON(L(tKh),L(tPa)+.1,540,1500,300,keySVG(0),{enter:'pop',din:.3,z:40,float:.2,exit:'pop',dout:.25,fn:bump(L(tEk),.12)});
 ICON(L(tPa),e,540,1080,600,ringSVG,{enter:'spin',din:.55,sfx:'ding',sfxv:.5,z:44,float:.1,fn:(t,lt)=>({r:Math.sin(lt*.9)*8}),
   draw:(t,lt,oo)=>{if(!oo.ks)oo.ks=[1,2,3,4,5].map(i=>oo.el.querySelector('.k'+i));const gap=(Q('बघूया')-tEke)/5;
     oo.ks.forEach((k,i)=>{const d=t-(L(tEke)+i*gap);k.style.opacity=t<L(tEke)?1:(d>=0&&d<gap*1.6?1:.55)})}});
 PILL2(L(tPa)+.2,e,540,1600,'5 कागद = 5 किल्ल्या','p-tc',{w:700});
}

// ============ KEY 1 (S2 - S3): allotment letter: flat, floor, carpet area, total price in writing; a receipt is not enough ============
{const t0=S[2],tAl=Q('Allotment'),tF=Q('कोणता flat'),tMa=Q('कोणता मजला'),tCa=Q('carpet'),tEk=Q('एकूण'),tB=Q('builder ने'),tLe=Q('लेखी'),tPh=Q('फक्त पावती'),tTh=Q('थांबू'),e=S[3]-.05;
 TITLE(L(t0),e,470,[[L(t0),`${T('1')} · booking झाल्यावर`],[L(tAl),`${T('Allotment letter')}`],[L(tB),`builder कडून ${G('लेखी')}`],[L(tPh),`फक्त ${R('पावती')}? पुरेसं नाही`]]);
 BIGKEY(L(t0),L(tAl),1);
 ROWS(L(tAl),e,540,1060,760,'Allotment letter',[[tF,rowTxt('Flat नंबर'),smallTick(tF+.2)],[tMa,rowTxt('मजला'),smallTick(tMa+.2)],[tCa,rowTxt('Carpet area'),smallTick(tCa+.2)],[tEk,rowTxt('एकूण किंमत ₹'),smallTick(tEk+.2)]],
   withTicks({moves:[{t:L(tPh),dur:.4,x:330,s:.62}]}));
 ICON(L(tLe),e,740,1340,170,sealSVG.replace('SOCIETY','BUILDER').replace('✓ मंजूर','✓ सही'),{enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,z:48,float:0,rot:-12,moves:[{t:L(tPh),dur:.4,x:450,y:1240,s:.62}]});
 ICON(L(tPh),e,800,1080,260,receiptSVG,{enter:'right',din:.35,sfx:'paper',z:44,float:.2});
 ICON(L(tTh),e,800,1080,250,strike,{enter:'stamp',din:.22,sfx:'stamp',sfxv:.5,z:46,float:0});
}

// ============ KEY 2 (S3 - S4): registered agreement for sale; no more than 10% before registering (RERA s.13) ============
{const t0=S[3],tMh=Q('महत्त्वाची'),tN=Q('नोंदणीकृत करार'),tAg=Q('Agreement'),tSt=Q('stamp'),tRe=Q('registrar'),tNv=Q('नोंदवलेला'),tLa=Q('लक्षात'),tKn=Q('करार नोंदवल्याशिवाय'),tKi=Q('किमतीच्या'),tDa=Q('दहा'),tJa=Q('जास्त'),tNh=Q('नाही',tJa),e=S[4]-.05;
 TITLE(L(t0),e,470,[[L(t0),`${T('2')} · सगळ्यात महत्त्वाची`],[L(tN),`${T('नोंदणीकृत')} करार`],[L(tLa),`लक्षात ठेवा`],[L(tKn),`करार ${R('नोंदवल्याशिवाय')}`],[L(tDa),`${T('10%')} पेक्षा जास्त ${R('नाही')}`]]);
 BIGKEY(L(t0),L(tN),2);
 PILL2(L(tMh),L(tN),540,1600,'★ सगळ्यात महत्त्वाची','p-yel',{w:700});
 ICON(L(tN),L(tLa),540,1000,330,docSVG('करार',C.tc),{enter:'flip',din:.4,sfx:'paper',z:40,float:.15});
 [[tAg,'Agreement for sale','p-tc',1330],[tSt,'Stamp duty ₹','p-sl',1450],[tRe,'Registrar कडे नोंद','p-ok',1570]].forEach(([tt,l,k,y])=>PILL2(L(tt),L(tLa),540,y,l,k,{w:800,st:'font-size:38px;padding:16px 30px 12px',din:.3}));
 ICON(L(tNv),L(tLa),680,1110,180,sealFix,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,z:46,float:0,rot:-12});
 // price bar: 10% allowed (green), the rest locked until the agreement is registered
 GCARD(L(tKn),e,540,1060,860,`<div style="font:800 38px/1.2 P;color:${C.txt};text-align:left;margin-bottom:16px">Flat ची किंमत</div>
   <div style="position:relative;height:86px;border-radius:16px;background:${C.badL};overflow:hidden"><div class="f" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${C.ok}"></div>
   <div class="lk" style="position:absolute;left:10%;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:14px;font:800 34px/1 P;color:${C.bad};opacity:0">🔒 नोंदणीनंतरच</div></div>
   <div style="display:flex;justify-content:space-between;margin-top:14px;font:700 30px/1 P;color:${C.sl}"><span class="pc" style="color:${C.ok};font-weight:900;font-size:46px">0%</span><span>100%</span></div>`,
   {pad:'34px 40px',draw:(t,lt,oo)=>{const p=E.out(clamp((t-L(tDa))/Math.max(.3,tJa-tDa)));oo.el.querySelector('.f').style.width=p*10+'%';oo.el.querySelector('.pc').textContent=Math.round(p*10)+'%';
     oo.el.querySelector('.lk').style.opacity=clamp((t-L(tJa))/.25)}});
 ICON(L(tKi),e,820,1400,190,builderSVG,{enter:'right',din:.4,sfx:'whoosh',z:42,float:.2,fn:(t)=>t>L(tNh)?{r:Math.sin((t-L(tNh))*9)*5*Math.exp(-(t-L(tNh))*1.5)}:null});
 PILL2(L(tNh),e,420,1560,'RERA कलम 13','p-sl',{w:600,st:'font-size:38px'});
}

// ============ OPEN LOOP (S4 - S5): building done; move in right away? ============
{const t0=S[4],tMa=Q('मग लगेच'),tRa=Q('राहायला'),e=S[5]-.05;
 TITLE(L(t0),e,470,[[L(t0),`building ${G('पूर्ण')} झाली`],[L(tMa),`लगेच ${T('राहायला')} जायचं?`]],{fs:62});
 ICON(L(t0)+.05,e,620,1080,320,towerSVG,{enter:'rise',din:.45,sfx:'whoosh',z:30,float:.1,
   draw:(tt,lt,oo)=>{if(!oo.ws)oo.ws=[...oo.el.querySelectorAll('.w')];oo.ws.forEach((w,i)=>w.setAttribute('fill',lt>.3+i*.02?'#FDE68A':C.slL))}});
 ICON(L(tMa),e,220,1300,150,`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible">${fig(40,120,C.tc,.9)}${fig(84,124,C.sl,.75)}</svg>`,{enter:'left',din:.35,sfx:'swoosh',z:40,float:0,fn:(t,lt)=>({dx:lerp(0,160,E.out(clamp(lt/1.2))),dy:-Math.abs(Math.sin(lt*9))*8})});
 ICON(L(tRa),e,880,860,110,qTag,{enter:'down',din:.35,z:44,float:0,fn:(t,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
}

// ============ KEY 3 (S5 - S6): stop! OC from the municipal / planning authority; without it water, power, loan, resale may get stuck ============
{const t0=S[5],tTi=Q('तिसरी'),tMp=Q('महापालिका'),tOc=Q('occupancy'),tOc2=Q('OC',tOc),tNs=Q('नसेल'),tPa=Q('पाणी'),tVi=Q('वीज',tPa),tLo=Q('loan'),tVk=Q('विक्री'),tAd=Q('अडचण'),e=S[6]-.05;
 TITLE(L(t0),e,470,[[L(t0),`${R('थांबा!')}`],[L(tTi),`${T('3')} · OC`],[L(tMp),`महापालिका / नियोजन प्राधिकरण`],[L(tOc),`${T('Occupancy Certificate')}`],[L(tOc2),`OC ${R('नसेल')} तर...`]],{fs:58});
 ICON(L(t0),L(tTi),540,1060,320,stopSVG,{enter:'stamp',din:.3,sfx:'impact',sfxv:.5,z:46,float:0,exit:'pop',dout:.2});
 BIGKEY(L(tTi),L(tMp),3);
 ICON(L(tMp),L(tOc),540,1080,330,govSVG,{enter:'rise',din:.4,sfx:'whoosh',z:38,float:.1,exit:'up',dout:.3});
 ICON(L(tOc),L(tPa),540,1060,640,ocSVG,{enter:'flip',din:.4,sfx:'paper',z:40,float:.15,exit:'fade',dout:.25,
   fn:(t)=>t>L(tNs)?{filter:'grayscale(1)',o:.5}:null});
 ICON(L(tNs),L(tPa),540,1060,360,strike,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.55,z:46,float:0,exit:'fade',dout:.2});
 [[tPa,'water','पाणी',C.tc,330,940],[tVi,'power','वीज',C.yelD,750,940],[tLo,'loan','loan',C.sl,330,1290],[tVk,'sale','विक्री',C.tcD,750,1290]].forEach(([tt,k,l,c,x,y],i)=>{
   ICON(L(tt),e,x,y,240,ikChip(k,l,c),{enter:'pop',din:Math.min(.35,Math.max(.2,tt-L(tt)+.2)),sfx:i?'':'pop',z:40,float:.2});
   ICON(L(tAd)+i*.05,e,x+70,y-50,80,cross,{enter:'pop',din:.25,sfx:i?'':'alert',sfxv:.4,z:44,float:0})});
 PILL2(L(tAd),e,540,1620,'अडचण येऊ शकते','p-red',{w:600});
}

// ============ KEY 4 (S6 - S7): possession letter with date; 5 years of defect repair at the builder's cost (RERA s.14(3)) ============
{const t0=S[6],tPo=Q('possession'),tTa=Q('तारखेसह'),tHi=Q('ही तारीख'),tTb=Q('ताब्यापासून'),tPv=Q('पाच वर्षं'),tBa=Q('बांधकामातले'),tDo=Q('दोष'),tBu=Q('builder ने स्वखर्चाने'),tDu=Q('दुरुस्त'),e=S[7]-.05;
 TITLE(L(t0),e,470,[[L(t0),`${T('4')} · Possession letter`],[L(tHi),`${T('तारीख')} जपून ठेवा`],[L(tTb),`ताब्यापासून ${T('5 वर्षं')}`],[L(tBu),`दुरुस्ती: builder च्या ${G('खर्चाने')}`]],{fs:58});
 BIGKEY(L(t0),L(tPo)+.25,4);
 ICON(L(tPo)+.25,L(tTb),480,1080,340,docSVG('Possession',C.tc),{enter:'flip',din:.35,sfx:'paper',z:40,float:.15});
 ICON(L(tTa),L(tTb),720,1230,170,calSVG,{enter:'pop',din:.3,sfx:'pop',z:44,float:.2,fn:bump(L(tHi),.15)});
 // 5-year strip
 GCARD(L(tTb),e,540,860,880,`<div style="display:flex;gap:10px">${[1,2,3,4,5].map(i=>`<div class="yr" style="flex:1;height:74px;border-radius:14px;background:${C.slL};display:flex;align-items:center;justify-content:center;font:800 30px/1 P;color:${C.sl}">वर्ष ${i}</div>`).join('')}</div>`,
   {pad:'24px 26px',draw:(t,lt,oo)=>{if(!oo.ys)oo.ys=[...oo.el.querySelectorAll('.yr')];const g=Math.max(.08,(tBa-tPv)/5);oo.ys.forEach((y,i)=>{const on=t>L(tPv)+i*g;y.style.background=on?C.tc:C.slL;y.style.color=on?'#fff':C.sl})}});
 ICON(L(tBa),e,340,1260,380,wallSVG,{enter:'up',din:.4,sfx:'whoosh',z:38,float:.1,
   draw:(t,lt,oo)=>{const ck=oo.el.querySelector('.ck');ck.style.opacity=t<L(tDo)?0:(t>L(tDu)+.4?.15:1)}});
 ICON(L(tDo),L(tDu)+.3,340,1260,300,`<div style="font:900 64px/1 P;color:${C.bad};text-align:center;text-shadow:0 0 12px #fff">दोष!</div>`,{enter:'pop',din:.25,sfx:'impact',sfxv:.45,z:46,float:0,exit:'pop',dout:.2});
 ICON(L(tBu),e,780,1270,210,builderSVG,{enter:'right',din:.35,sfx:'whoosh',z:40,float:.2});
 ICON(L(tDu)+.3,e,430,1150,100,tick(),{enter:'pop',din:.25,sfx:'ding',sfxv:.45,z:48,float:0});
 PILL2(L(tDu),e,540,1620,'RERA कलम 14(3)','p-sl',{w:600,st:'font-size:38px'});
}

// ============ KEY 5 (S7 - S8): your name in the records: share certificate, property tax, power bill; land in society's name = conveyance (RERA s.17) ============
{const t0=S[7],tSh=Q('शेवटची'),tBa=Q('बरेच'),tRe=Q('Record'),tSo=Q('Society'),tNv1=Q('नावावर',tSo),tPr=Q('Property'),tVi=Q('वीज',tPr),tNv2=Q('नावावर',tVi),tBu=Q('building',tNv2),tJa=Q('जमीन'),tSc=Q('society',tJa),tCo=Q('conveyance'),e=S[8]-.05;
 TITLE(L(t0),e,470,[[L(tSh),`${T('5')} · शेवटची किल्ली`],[L(tBa),`बरेच जण ${R('विसरतात')}`],[L(tRe),`Record मध्ये ${T('तुमचं नाव')}`],[L(tBu),`जमीन ${T('society')} च्या नावावर`],[L(tCo),`= ${T('Conveyance')}`]],{fs:58});
 ICON(L(tSh),L(tRe),540,1060,520,keySVG(5),{enter:'spin',din:.45,sfx:'ding',sfxv:.45,z:44,float:.2,exit:'pop',dout:.3,
   fn:(t,lt)=>t>L(tBa)?{filter:`grayscale(${clamp((t-L(tBa))/.4)})`,o:1-.45*clamp((t-L(tBa))/.4),r:Math.sin(lt*3)*6}:null});
 ROWS(L(tRe)+.2,L(tBu),540,1080,800,`तुमचं नाव ✓`,[[tSo,`<div style="width:76px">${ikChipS('share',C.tc)}</div>`+rowTxt('Society share certificate',36),smallTick(tNv1)],[tPr,`<div style="width:76px">${ikChipS('tax',C.sl)}</div>`+rowTxt('Property tax',38),smallTick(tNv2-.3)],[tVi,`<div style="width:76px">${ikChipS('power',C.yelD)}</div>`+rowTxt('वीज बिल',38),smallTick(tNv2)]],withTicks({}));
 ICON(L(tBu),e,540,1100,640,landSVG,{enter:'rise',din:.4,sfx:'whoosh',z:36,float:.1,
   draw:(t,lt,oo)=>{const pl=oo.el.querySelector('.pl');pl.style.opacity=t>L(tJa)?1:0;pl.style.strokeDashoffset=-lt*40}});
 ICON(L(tSc),e,330,1260,170,sealSVG,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,z:46,float:0,rot:-10});
 ICON(L(tCo),e,800,1300,210,docSVG('Conveyance',C.tc).replace('font-size="26"','font-size="22"'),{enter:'flip',din:.35,sfx:'paper',z:48,float:.15});
 PILL2(L(tCo),e,540,1620,'RERA कलम 17','p-sl',{w:600,st:'font-size:38px'});
}

// ============ RECAP (S8 - S9): the five keys; one missing = door opens, home not fully yours ============
{const t0=S[8],tA=Q('Allotment',t0),tN=Q('नोंदणीकृत',t0),tO=Q('OC',t0),tP=Q('possession',t0),tR=Q('record',t0),tYa=Q('यातली'),tKa=Q('कमी'),tDa=Q('दार'),tUg=Q('उघडेल'),tPn=Q('पण घर'),tPu=Q('पूर्ण',tPn),e=S[9]-.05;
 TITLE(L(t0),e,470,[[L(t0),`म्हणजे ${T('5')} किल्ल्या`],[L(tYa),`एक जरी ${R('कमी')} असेल तर...`],[L(tDa),`दार ${G('उघडेल')},`],[L(tPn),`पण घर ${R('पूर्ण तुमचं नाही')}`]],{fs:60});
 const kRow=n=>`<div style="width:120px;flex:none">${keySVG(n)}</div>`;
 ROWS(L(t0)+.1,L(tYa),540,1080,760,'',[[tA,kRow(1)+rowTxt('Allotment letter',36),smallTick(tA+.3)],[tN,kRow(2)+rowTxt('नोंदणीकृत करार',36),smallTick(tN+.3)],[tO,kRow(3)+rowTxt('OC',36),smallTick(tO+.25)],[tP,kRow(4)+rowTxt('Possession letter',36),smallTick(tP+.25)],[tR,kRow(5)+rowTxt('Record मध्ये नाव',36),smallTick(tR+.3)]],withTicks({pad:'26px 30px'}));
 ICON(L(tYa),e,540,1080,560,ringSVG,{enter:'zoom',din:.35,sfx:'whoosh',z:40,float:.1,moves:[{t:L(tDa),dur:.35,x:300,y:1100,s:.6}],
   draw:(t,lt,oo)=>{const k=oo.el.querySelector('.k3');const p=clamp((t-L(tKa))/.4);k.style.opacity=1-p;k.style.transform=`translate(${p*40}px,${p*260}px)`}});
 ICON(L(tKa),L(tDa),700,1300,90,cross,{enter:'pop',din:.25,sfx:'alert',sfxv:.45,z:46,float:0});
 ICON(L(tDa),e,760,1090,330,doorSVG,{enter:'right',din:.35,sfx:'whoosh',z:38,float:.1,
   draw:(t,lt,oo)=>{const lf=oo.el.querySelector('.lf');const a=E.out(clamp((t-L(tUg))/.5))*55;lf.style.transform=`perspective(600px) rotateY(${-a}deg)`}});
 PILL2(L(tPu),e,540,1620,'4 / 5 = घर अपूर्ण','p-red',{w:600});
 sfx(L(tPn),'impact',.4);
}

// ============ CTA (S9 - END): which key is missing? write the number; follow ============
{const t=S[9],tKo=Q('कोणती'),tCm=Q('Comment'),tNm=Q('नंबर'),tAs=Q('अशाच'),tAm=Q('आमच्या',t);
 TITLE(L(t),END+1,470,[[L(t),`तुमच्याकडे कोणती ${R('नाही')}?`],[L(tCm),`Comment मध्ये ${T('नंबर')} लिहा`],[L(tAs),`अशाच ${T('अपडेटसाठी')}`]],{fs:58});
 ICON(L(t)+.05,L(tAs),540,960,520,ringSVG,{enter:'spin',din:.5,sfx:'whoosh',z:38,float:.1,fn:(tt,lt)=>({r:Math.sin(lt*1.2)*10}),
   draw:(tt,lt,oo)=>{if(!oo.ks)oo.ks=[1,2,3,4,5].map(i=>oo.el.querySelector('.k'+i));oo.ks.forEach((k,i)=>{k.style.opacity=tt>L(tKo)&&Math.floor((tt-L(tKo))*4)%5===i?.35:1})}});
 COMMENT_BOX(L(tCm),L(tAs),tNm,tNm+.8,'माझ्याकडे किल्ली 3 नाही',{y:1400});
 A({t0:L(tAs),t1:END+1,x:540,y:960,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(47,72,88,.18)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(tAm),END+1,Q('फॉलो',t),{y:1340,col:C.tc});
 A({t0:L(tAs)+.2,t1:END+1,x:540,y:1640,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#F7F1E8;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">RERA 2016 कलम 13, 14(3), 17<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2,clock:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
