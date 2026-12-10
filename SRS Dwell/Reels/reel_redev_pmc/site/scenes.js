const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// PMC / architect (redev series #4) - DA vs PAAA look (user 7 Dec 2026: "DA vs PAAA ahe to theme ghe"): white bg + dot grid, champagne chrome.
// C.tc = navy (society / PMC side), C.sl = slate (documents), builder = grey suit + yellow helmet, green = rule followed, red = warning / wrong, yellow = highlight.
// Champagne #A8977F only for chrome (logo chip, section chip, progress). Paper cards, no border frames.
const C={tc:'#1E3A8A',tcD:'#172554',tcL:'#E0E7FF',sl:'#475569',slD:'#27272A',slL:'#DDE3EC',sand:'#F1F4F8',sandD:'#C9B79C',or:'#FACC15',orD:'#CA8A04',txt:'#27272A',
  th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',ok:'#16A34A',okL:'#DCFCE7',bad:'#DC2626',badL:'#FEE2E2',yel:'#FACC15',yelD:'#CA8A04',skin:'#E8B98F',coat:'#22262B'};
const T=s=>`<span style="color:${C.tc}">${s}</span>`,SL=s=>`<span style="color:${C.sl}">${s}</span>`,R=s=>`<span style="color:${C.bad}">${s}</span>`,G=s=>`<span style="color:${C.ok}">${s}</span>`;

// ---------- ambient (as DA vs PAAA): lamp light breathing from the top-left, soft vignette ----------
let END_=114;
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

function buildScenes(){
const L=t=>t-.12;
// sections: hook, promise, 1 appointment, open loop 2, 2 work, open loop 3 (exam), 3 four questions, 4 fee, red flag, CTA
const S=[0,Q('PMC हा society'),Q('पहिलं नेमणूक'),Q('मग निवड झाल्यावर'),Q('आधी building'),Q('आता खरा'),Q('पहिला प्रश्न'),Q('आणि fee चं'),Q('आणि एक धोक्याची'),Q('हा video')];
const END=Q('करा',S[9])+2.8;window.END=END;END_=END;S.push(END);
// whip-pan (camera blur sweep) at some cuts, sliding society gate at others
const WH=[S[1],S[4],S[7],S[9]];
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
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const hud=()=>document.getElementById('hud');
// society gate: two barred halves slide shut, then open again
function GATE(t){[0,1].forEach(k=>{const sgn=k?1:-1;
  A({parent:hud(),t0:t-.42,t1:t+.5,x:k?810:270,y:960,w:540,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   html:`<div style="height:1920px;background:linear-gradient(180deg,#FFFFFF,#F3F5FA);border-${k?'left':'right'}:10px solid ${C.th};box-shadow:0 0 40px rgba(39,39,42,.15)"></div>`,
   fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42))/.36)):1-E.inout(clamp((tt-(t+.08))/.38));return {dx:sgn*(1-a)*560}}})});
  sfx(t-.4,'swoosh',.6);sfx(t,'thud',.35);punch(t,.03)}
for(const s of [S[2],S[5],S[6],S[8]])GATE(s);
{const st=document.createElement('style');st.textContent=`.p-tc{background:${C.tc};color:#fff;box-shadow:0 12px 26px rgba(200,85,61,.25)}.p-sl{background:${C.sl};color:#fff;box-shadow:0 12px 26px rgba(47,72,88,.25)}.p-ok{background:${C.ok};color:#fff;box-shadow:0 12px 26px rgba(22,163,74,.25)}.p-yel{background:${C.yel};color:${C.txt};box-shadow:0 12px 26px rgba(202,138,4,.25)}`;document.head.appendChild(st)}

// ---------- HUD: logo chip, section chip, champagne progress ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(47,72,88,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'PMC · भाग 4'],[S[2],'1 · नेमणूक'],[S[3],'2 · काम'],[S[5],'3 · परीक्षा'],[S[7],'4 · Fee'],[S[8],'सावधान']];
A({parent:hud(),t0:.6,t1:S[9],x:790,y:300,w:420,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});

// ============ HOOK (0 - S1): is your PMC really yours? one wrong man, whole redevelopment wrong ============
{const tK=Q('खरंच'),tE=Q('एक माणूस'),tC=Q('चुकला'),tP=Q('पूर्ण redevelopment'),tCh=Q('चुकते'),e=S[1]-.05;
 TITLE(0,e,470,[[0,`तुमच्या society चा ${T('PMC')}`],[L(tK),`खरंच ${T('तुमचा')} आहे का?`],[L(tE),`एक माणूस ${R('चुकला')} तर...`],[L(tP),`पूर्ण redevelopment ${R('चुकते')}`]],{din:.3,fs:62});
 ICON(.05,e,380,1080,550,oldBldg,{enter:'rise',din:.6,sfx:'whoosh',z:30,float:.1});
 ICON(L(Q('PMC')),e,820,1200,320,pmcSVG,{enter:'right',din:.5,sfx:'whoosh',z:36,float:.2,
   fn:(t)=>{if(t>L(tC)){const d=t-L(tC);return {r:Math.sin(d*9)*6*Math.exp(-d*1.5),filter:d<1.2?'saturate(.6)':''}}return null}});
 ICON(L(tK),L(tE),950,930,120,qTag,{enter:'down',din:.45,z:38,float:0,fn:(t,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
 // spotlight on the one man
 A({t0:L(tE),t1:e,x:820,y:1200,w:480,cls:'noshadow',z:34,enter:'fade',din:.3,float:0,html:`<div style="width:420px;height:420px;border-radius:50%;background:radial-gradient(closest-side,rgba(250,204,21,.38),rgba(250,204,21,0))"></div>`});
 ICON(L(tCh),e,380,1080,550,crackSVG,{enter:'fade',din:.25,sfx:'',z:32,float:0});
 sfx(L(tCh),'impact',.6);shake(L(tCh)+.05,14);
 PILL2(L(tP),e,540,1640,'✗ पूर्ण project धोक्यात','p-red',{w:700,st:'font-size:40px'});
}

// ============ PROMISE (S1 - S2): PMC = society's guard; area, rent, contract; today: appoint, work, test ============
{const t0=S[1],tA=Q('area',t0),tB=Q('भाडं',t0),tK=Q('करार',t0),tT=Q('तोच तपासतो'),tM=Q('म्हणून आज'),tN=Q('नेमायचं'),tW=Q('तो करतो'),tX=Q('परीक्षा',t0),e=S[2]-.05;
 TITLE(L(t0),e,470,[[L(t0),`PMC = society चा ${T('पहारेकरी')}`],[L(tT),`सगळं ${T('तोच')} तपासतो`],[L(tM),`आज ${T('3')} गोष्टी`]]);
 ICON(L(t0)+.05,L(tM),540,1060,380,pmcSVG,{enter:'rise',din:.5,sfx:'whoosh',z:36,float:.15,exit:'pop',dout:.3});
 [[tA,'plan','Area',C.tc,230],[tB,'rent','भाडं',C.sl,540],[tK,'deal','करार',C.tcD,850]].forEach(([tt,k,l,c,x],i)=>{
   ICON(L(tt),L(tM),x,i===1?1460:1400,220,ikChip(k,l,c),{enter:'pop',din:Math.min(.4,tt-L(tt)+.25),z:40,float:.2,exit:'pop',dout:.25});
   ICON(L(tT)+i*.16,L(tM),x+60,i===1?1400:1340,70,tick(),{enter:'pop',din:.3,sfx:i?'':'ding',sfxv:.4,z:44,float:0,exit:'pop',dout:.25})});
 ICON(L(tT),L(tM),540,1420,170,magSVG,{enter:'zoom',din:.3,sfx:'swoosh',z:46,float:0,exit:'fade',dout:.2,fn:(t,lt)=>({dx:lerp(-330,330,E.inout(clamp(lt/.55)))})});
 GCARD(L(tM)+.05,e,540,1080,820,[[tN,'1','नेमणूक: कोण, कसा?'],[tW,'2','काम: काय करतो?'],[tX,'3','परीक्षा: कशी घ्यायची?']].map(([tt,n,l],i)=>
   `<div class="rw" data-t="${L(tt)}" style="display:flex;align-items:center;gap:22px;margin:${i?22:0}px 0 0;opacity:0"><div style="flex:0 0 76px;height:76px;border-radius:50%;background:${C.tc};color:#fff;font:900 40px/76px P;text-align:center">${n}</div><div style="font:800 44px/1.2 P;color:${C.txt};text-align:left;white-space:nowrap">${l}</div></div>`).join(''),
   {pad:'40px 46px',z:40,draw:(t,lt,oo)=>{if(!oo.rw)oo.rw=[...oo.el.querySelectorAll('.rw')];oo.rw.forEach(r=>{const p=clamp((t-+r.dataset.t)/.3);r.style.opacity=p;r.style.transform=`translateX(${(1-E.out(p))*60}px)`})}});
 [tN,tW,tX].forEach(tt=>sfx(L(tt),'pop',.35));
}

// ============ 1 · APPOINTMENT (S2 - S3): not in the committee room; min 3 quotations; general body chooses; letter in society's name ============
{const t0=S[2],tH=Q('हा निर्णय'),tNa=Q('नाही',tH),tKi=Q('किमान तीन'),tTi=Q('तीन',t0),tG=Q('general body'),tSa=Q('सभासद मिळून'),tNi=Q('निवड करतात'),tAp=Q('Appointment'),tNv=Q('नावाने'),e=S[3]-.05;
 TITLE(L(t0),e,470,[[L(t0),`1 · ${T('नेमणूक')}`],[L(tH),`Committee च्या खोलीत? ${R('नाही')}`],[L(tKi),`किमान ${T('3')} quotations`],[L(tG),`${T('General body')} समोर`],[L(tSa),`सभासद ${G('निवडतात')}`],[L(tAp),`Letter: ${T('society')} च्या नावाने`]]);
 ICON(L(tH),L(tKi),540,1080,400,roomSVG,{enter:'rise',din:.45,sfx:'whoosh',z:34,float:.1,exit:'fade',dout:.2});
 ICON(L(tNa),L(tKi),540,1060,380,strike,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,z:38,float:0,exit:'fade',dout:.2});
 // three quotations on "तीन" (word gap 0.4 s -> 0.12 s apart)
 [230,540,850].forEach((x,i)=>ICON(L(tTi)+i*.12,L(tG)+.3,x,1080,240,quoteSVG(i+1),{enter:'up',din:.35,sfx:i?'':'paper',sfxv:.5,z:40,float:.2,
   moves:[{t:L(tG),dur:.5,y:i===1?900:960,s:.72,x:x===540?540:(x<540?320:760)}],exit:i===1?'fade':'pop',dout:.25}));
 PILL2(L(tTi),L(tG),540,1460,'किमान 3','p-tc',{w:400,st:'font-size:44px'});
 // general body hall: members raise hands on "निवड"
 const COLS=[C.tc,C.sl,C.yelD,C.ok,C.tcD,C.sl,C.tc,C.slD,C.yelD,C.ok];
 COLS.forEach((c,i)=>{const r=i<5?0:1,k=i%5;const x=150+k*195+(r?90:0)-(r&&k===4?60:0);
   ICON(L(tG)+.1+i*.05,L(tAp),x,1330+r*200,140,`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible">${fig(60,120,c,1.05)}</svg>`,{enter:'up',din:.4,sfx:i===0?'swoosh':'',z:36,float:0,
    draw:(t,lt,oo)=>{const up=t>L(tNi)+i*.03;if(oo.up!==up){oo.up=up;oo.inner.innerHTML=`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible">${fig(60,120,c,1.05,up?'up':'down')}</svg>`}}})});
 ICON(L(tNi)+.15,L(tAp),540,880,90,tick(),{enter:'pop',din:.3,sfx:'ding',sfxv:.5,z:46,float:0});
 sfx(L(tNi),'cheer',.25);
 // appointment letter + society seal
 ICON(L(tAp),e,540,1090,340,letterSVG,{enter:'flip',din:.45,sfx:'paper',z:40,float:.15});
 ICON(L(tNv),e,660,1240,190,sealSVG,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.7,z:44,float:0,rot:-12});
}

// ============ OPEN LOOP 2 (S3 - S4): then what is his work? ============
{const t0=S[3],e=S[4]-.05;
 TITLE(L(t0),e,470,[[L(t0),`मग त्याचं ${T('काम')} काय?`]],{fs:64});
 ICON(L(t0)+.05,e,540,1080,420,pmcSVG,{enter:'zoom',din:.4,sfx:'pop',z:38,float:.2});
 ICON(L(t0)+.3,e,770,820,130,qTag,{enter:'down',din:.4,z:40,float:0,fn:(t,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
}

// ============ 2 · WORK (S4 - S5): measure -> project report (FSI, area, rent) -> tender -> side by side -> contract, approvals, OC, quality ============
{const t0=S[4],tM=Q('मोजमाप'),tPr=Q('project report'),tF=Q('FSI'),tAr=Q('area',tF),tBh=Q('भाडं',tF),tT=Q('tender तयार'),tO=Q('offers ची'),tSh=Q('शेजारी'),tTu=Q('तुलना'),tK=Q('करार तपासणं'),tPa=Q('परवानग्या'),tOC=Q('OC'),tBd=Q('बांधकामाच्या'),tNa=Q('नजर'),e=S[5]-.05;
 TITLE(L(t0),e,470,[[L(t0),`2 · ${T('काम')}`],[L(tM),`आधी ${T('मोजमाप')}`],[L(tPr),`${T('Project report')}`],[L(tT),`${SL('Tender')} तयार`],[L(tO),`Offers ची ${T('तुलना')}`],[L(tK),`करार · परवानग्या · OC`],[L(tBd),`बांधकामाच्या ${T('दर्जावर')} नजर`]],{fs:58});
 // measuring the old building
 ICON(L(t0)+.05,L(tPr),540,1080,420,oldBldg,{enter:'rise',din:.45,sfx:'whoosh',z:32,float:.05,exit:'left',dout:.35});
 ICON(L(tM),L(tPr),800,1080,70,tapeSVG,{enter:'fade',din:.05,sfx:'ticks',sfxv:.4,z:36,float:0,exit:'left',dout:.35,
   fn:(t,lt)=>{const p=E.out(clamp(lt/.5));return {dy:(1-p)*-230,s:1,o:1}},mask:'linear-gradient(180deg,#000 0,#000 100%)'});
 ICON(L(tM)+.1,L(tPr),900,830,150,pmcSVG,{enter:'right',din:.4,z:37,float:.2,exit:'right',dout:.3});
 // report with 3 slots
 ICON(L(tPr),L(tT),540,1080,380,reportSVG,{enter:'right',din:.45,sfx:'paper',z:40,float:.15,exit:'up',dout:.3,
   draw:(t,lt,oo)=>{if(!oo.rs)oo.rs=[0,1,2].map(i=>oo.el.querySelector('.r'+i));[tF,tAr,tBh].forEach((tt,i)=>oo.rs[i].setAttribute('opacity',t>L(tt)?1:.25))}});
 [tF,tAr,tBh].forEach((tt,i)=>{sfx(L(tt),'pop',.35);ICON(L(tt),L(tT),810,950+i*168,80,tick(),{enter:'pop',din:.25,sfx:'',z:44,float:0,exit:'fade',dout:.2})});
 // tender folder, then 3 offers side by side
 ICON(L(tT),L(tO),540,1080,400,folderSVG,{enter:'drop',din:.55,sfx:'thud',sfxv:.4,z:40,float:.15,exit:'fade',dout:.2});
 ['A','B','C'].forEach((l,i)=>{const x0=[200,540,880][i];
   ICON(L(tO)+i*.12,L(tK),x0,1080,260,docSVG('Builder '+l,i===1?C.tc:C.sl),{enter:'up',din:.35,sfx:i?'':'paper',sfxv:.4,z:40,float:.1,
     moves:[{t:L(tSh),dur:.5,x:[300,540,780][i],s:.92}],fn:bump(L(tTu)+i*.06,.08),exit:'fade',dout:.2})});
 A({t0:L(tTu),t1:L(tK),x:540,y:1080,w:860,cls:'noshadow',z:46,enter:'fade',din:.2,float:0,exit:'fade',dout:.2,html:`<div style="height:6px;background:${C.tc};border-radius:3px;margin-top:40px"></div><div style="height:6px;background:${C.tc};border-radius:3px;margin-top:70px"></div><div style="height:6px;background:${C.tc};border-radius:3px;margin-top:70px"></div>`});
 PILL2(L(tSh),L(tK),540,1460,'शेजारी शेजारी तुलना','p-tc',{w:700,st:'font-size:40px'});
 // contract, approvals, OC in a row
 [[tK,docSVG('करार'),230],[tPa,docSVG('परवानगी',C.tc),540],[tOC,docSVG('OC',C.ok),850]].forEach(([tt,svg,x],i)=>{
   ICON(L(tt),L(tBd),x,1080,230,svg,{enter:'flip',din:Math.min(.4,(i<2?[tPa,tOC][i]:tBd)-tt),sfx:'paper',sfxv:.35,z:40,float:.15,exit:'up',dout:.3});
   ICON(L(tt)+.25,L(tBd),x+70,960,72,tick(),{enter:'pop',din:.25,sfx:'',z:44,float:0,exit:'up',dout:.3})});
 ICON(L(tK)+.05,L(tPa),300,1240,110,magSVG,{enter:'zoom',din:.3,sfx:'',z:46,float:0,exit:'fade',dout:.15,fn:(t,lt)=>({dx:Math.sin(lt*4)*30,dy:Math.cos(lt*4)*18})});
 // quality: building under construction, eye on it until OC
 ICON(L(tBd),e,540,1100,440,siteSVG,{enter:'rise',din:.45,sfx:'whoosh',z:36,float:.1});
 ICON(L(tNa)-.1,e,540,800,200,eyeSVG,{enter:'zoom',din:.3,sfx:'reveal',sfxv:.4,z:44,float:0,pulse:1});
}

// ============ OPEN LOOP 3 (S5 - S6): how to spot a good PMC? test him before choosing ============
{const t0=S[5],tC=Q('चांगला PMC'),tN=Q('निवडण्याआधी'),tP=Q('परीक्षा घ्या'),e=S[6]-.05;
 TITLE(L(t0),e,470,[[L(t0),`आता ${T('खरा')} प्रश्न`],[L(tC),`${G('चांगला')} PMC ओळखायचा कसा?`],[L(tN),`निवडण्याआधी ${T('परीक्षा')}!`]],{fs:58});
 ICON(L(tC),e,310,1110,320,pmcSVG,{enter:'left',din:.45,sfx:'whoosh',z:36,float:.2});
 ICON(L(tN),e,740,1080,390,examSVG,{enter:'flip',din:.45,sfx:'paper',z:40,float:.15,fn:bump(L(tP),.08)});
 PILL2(L(tP),e,540,1520,'4 प्रश्न','p-tc',{w:400,st:'font-size:44px'});
}

// ============ 3 · FOUR QUESTIONS (S6 - S7) ============
{const t0=S[6],e=S[7]-.05;
 const q2=Q('दुसरा'),q3=Q('तिसरा'),q4=Q('चौथा');
 const NUMP=(t,t1,n)=>A({t0:t,t1,x:540,y:640,w:140,cls:'noshadow',z:52,enter:'stamp',din:.3,sfx:'stamp',sfxv:.45,float:0,exit:'fade',dout:.2,
   html:`<div style="width:120px;height:120px;border-radius:50%;background:${C.tc};color:#fff;font:900 64px/124px P;text-align:center;box-shadow:0 14px 26px rgba(200,85,61,.3)">${n}</div>`});
 // Q1: show a finished redevelopment, a building not a presentation
 {const tPu=Q('पूर्ण केलेली'),tPra=Q('प्रत्यक्ष'),tPre=Q('Presentation'),tNa=Q('नाही',tPre),tBu=Q('building',tPre),e1=q2-.05;
  TITLE(L(t0),e1,470,[[L(t0),`प्रश्न 1: ${T('पूर्ण केलेलं')} काम`],[L(tPra),`${T('प्रत्यक्ष')} दाखवा`],[L(tPre),`Presentation ${R('नाही')}, ${G('building')}`]],{fs:58});
  NUMP(L(t0),e1,'1');
  ICON(L(tPu),e1,540,1120,300,towerSVG,{enter:'rise',din:.5,sfx:'whoosh',z:36,float:.1,moves:[{t:L(tPre),dur:.45,x:790}],
    draw:(tt,lt,oo)=>{if(!oo.ws)oo.ws=[...oo.el.querySelectorAll('.w')];oo.ws.forEach((w,i)=>w.setAttribute('fill',lt>.4+i*.03?'#FDE68A':C.slL))}});
  ICON(L(tPra),e1,540,820,90,pinSVG,{enter:'drop',din:.45,sfx:'pop',z:44,float:0,moves:[{t:L(tPre),dur:.45,x:790}]});
  ICON(L(tPre),e1,280,1150,380,laptopSVG,{enter:'left',din:.4,z:38,float:.15});
  ICON(L(tNa),e1,280,1110,140,cross,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.5,z:44,float:0});
  ICON(L(tBu),e1,900,960,110,tick(),{enter:'pop',din:.3,sfx:'ding',sfxv:.5,z:46,float:0});
 }
 // Q2: meet its members yourself; their experience is truer than his talk
 {const tTi=Q('तिथल्या'),tSv=Q('स्वतः भेटा'),tAn=Q('अनुभव'),tPm=Q('PMC च्या बोलण्यापेक्षा'),tJk=Q('जास्त खरा'),e2=q3-.05;
  TITLE(L(q2),e2,470,[[L(q2),`प्रश्न 2: ${T('सभासदांना')} भेटा`],[L(tSv),`${T('स्वतः')} जाऊन`],[L(tAn),`त्यांचा ${G('अनुभव')}`],[L(tJk),`PMC पेक्षा ${G('जास्त खरा')}`]],{fs:58});
  NUMP(L(q2),e2,'2');
  [C.tc,C.sl,C.yelD].forEach((c,i)=>ICON(L(tTi)+i*.1,e2,600+i*170,1200,190,`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible">${fig(60,120,c,1.1)}</svg>`,{enter:'up',din:.35,sfx:i?'':'pop',z:36,float:.3}));
  ICON(L(tSv),e2,170,1190,190,`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible">${fig(60,120,C.ok,1.1)}<text x="60" y="150" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="${C.ok}">तुम्ही</text></svg>`,
    {enter:'left',din:.35,sfx:'swoosh',z:38,float:0,moves:[{t:L(tSv)+.35,dur:.5,x:390}],fn:(t,lt)=>lt<.9?{dy:-Math.abs(Math.sin(lt*14))*12}:null});
  A({t0:L(tAn),t1:e2,x:770,y:960,w:520,cls:'chipw',z:46,enter:'pop',din:.3,sfx:'pop',sfxv:.4,float:.2,html:bubble('खरा अनुभव ✓',C.ok,40),fn:(t)=>t>L(tJk)?{s:1+.15*E.out(clamp((t-L(tJk))/.3))}:null});
  A({t0:L(tPm),t1:e2,x:300,y:1460,w:420,cls:'chipw',z:46,enter:'pop',din:.3,sfx:'pop',sfxv:.3,float:.2,html:bubble('PMC चं बोलणं',C.sl,30),fn:(t)=>t>L(tJk)?{s:1-.25*E.out(clamp((t-L(tJk))/.3)),o:.6}:null});
 }
 // Q3: fee, stages, scope, exit - all in the contract; lawyer reads before you sign
 {const tF=Q('Fee किती'),tTp=Q('कोणत्या टप्प्यावर'),tKm=Q('कोणतं काम'),tKa=Q('काढायचं'),tKr=Q('करारात'),tSa=Q('सही करण्याआधी'),tVa=Q('वकिलाकडून'),e3=q4-.05;
  TITLE(L(q3),e3,470,[[L(q3),`प्रश्न 3: सगळं ${T('करारात')}`],[L(tSa),`${R('सही')} करण्याआधी`],[L(tVa),`${T('वकिलाकडून')} वाचून घ्या`]],{fs:58});
  NUMP(L(q3),e3,'3');
  GCARD(L(q3)+.05,L(tSa),540,1110,760,`<div style="font:800 40px/1 P;color:${C.sl};margin-bottom:22px">करार · PMC</div>`+[[tF,'Fee किती'],[tTp,'कोणत्या टप्प्यावर'],[tKm,'कोणतं काम'],[tKa,'काढायचं कसं (exit)']].map(([tt,l])=>
    `<div class="rw" data-t="${L(tt)}" style="display:flex;align-items:center;gap:20px;margin:16px 0;opacity:.15"><div style="flex:0 0 54px;height:54px;border-radius:12px;background:${C.ok};color:#fff;font:900 34px/56px P;text-align:center">✓</div><div style="font:700 40px/1.2 P;color:${C.txt};text-align:left;white-space:nowrap">${l}</div></div>`).join(''),
    {pad:'34px 42px',z:40,exit:'left',dout:.3,draw:(t,lt,oo)=>{if(!oo.rw)oo.rw=[...oo.el.querySelectorAll('.rw')];oo.rw.forEach(r=>{const p=clamp((t-+r.dataset.t)/.25);r.style.opacity=.15+.85*p})}});
  [tF,tTp,tKm,tKa].forEach(tt=>sfx(L(tt),'pop',.35));
  ICON(L(tKr),L(tSa),830,880,130,tick(),{enter:'stamp',din:.25,sfx:'stamp',sfxv:.45,z:46,float:0,exit:'fade',dout:.2});
  ICON(L(tSa),e3,700,1110,300,docSVG('करार'),{enter:'right',din:.35,sfx:'paper',z:40,float:.15});
  ICON(L(tSa)+.1,e3,830,1250,120,`<svg viewBox="0 0 100 100" width="100%" style="overflow:visible"><path d="M14 86 l12 -30 l52 -52 l18 18 l-52 52z" fill="${C.sl}"/><path d="M14 86 l12 -30 l18 18z" fill="${C.yel}"/></svg>`,{enter:'pop',din:.3,z:44,float:0,
    fn:(t)=>t<L(tVa)?{dx:Math.sin(t*12)*8}:{r:-30,o:.5}});
  ICON(L(tVa),e3,300,1140,260,lawyerSVG,{enter:'left',din:.4,sfx:'whoosh',z:38,float:.15});
  ICON(L(tVa)+.3,e3,560,1040,110,magSVG,{enter:'zoom',din:.3,sfx:'',z:46,float:0,fn:(t,lt)=>({dx:lerp(0,200,E.inout(clamp(lt/1.2))),dy:Math.sin(lt*5)*14})});
 }
 // Q4: "no link with any builder" in writing
 {const tKo=Q('कोणत्याही builder'),tMa=Q('माझा संबंध'),tLi=Q('लिहून घ्या',q4),e4=S[7]-.05;
  TITLE(L(q4),e4,470,[[L(q4),`प्रश्न 4: ${SL('Builder')} शी संबंध?`],[L(tLi),`${T('लिहून')} घ्या`]],{fs:58});
  NUMP(L(q4),e4,'4');
  GCARD(L(tKo),e4,540,1110,800,`<div style="font:800 34px/1 P;color:${C.sl};margin-bottom:24px">लेखी हमी</div><div style="font:800 46px/1.3 P;color:${C.txt}">"कोणत्याही ${SL('builder')} शी</div><div class="l2" style="font:800 46px/1.3 P;color:${C.txt};opacity:0">माझा ${R('संबंध नाही')}"</div><svg viewBox="0 0 400 70" width="420" style="margin-top:26px"><path class="sg" d="M20 50 q40 -50 70 -10 t60 -10 t60 10 t70 -20 t60 10" fill="none" stroke="${C.tc}" stroke-width="7" stroke-linecap="round" stroke-dasharray="420" stroke-dashoffset="420"/></svg><div style="font:600 26px/1 P;color:${C.sl}">PMC ची सही</div>`,
    {pad:'36px 40px',z:40,draw:(t,lt,oo)=>{if(!oo.l2){oo.l2=oo.el.querySelector('.l2');oo.sg=oo.el.querySelector('.sg')}oo.l2.style.opacity=clamp((t-L(tMa))/.3);oo.sg.setAttribute('stroke-dashoffset',420*(1-E.inout(clamp((t-L(tLi))/.6))))}});
  sfx(L(tMa),'pop',.35);sfx(L(tLi),'pen',.5);
  ICON(L(tLi)+.55,e4,860,1300,120,tick(),{enter:'stamp',din:.25,sfx:'ding',sfxv:.5,z:46,float:0});
 }
}

// ============ 4 · FEE (S7 - S8): society appoints; often a tender condition: selected builder pays; builder-brought PMC = no ============
{const t0=S[7],tPm=Q('PMC ला नेमते'),tBa=Q('बऱ्याचदा'),tAt=Q('अट घालतात'),tFe=Q('fee निवडलेला'),tBh=Q('भरेल'),tFa=Q('फक्त एक'),tBu=Q('Builder ने'),tNk=Q('नकोच'),e=S[8]-.05;
 TITLE(L(t0),e,470,[[L(t0),`आणि ${T('fee')} चं काय?`],[L(tPm),`नेमणूक: ${T('society')}`],[L(tAt),`Tender ची ${SL('अट')}`],[L(tFe),`Fee: निवडलेला ${SL('builder')}`],[L(tFa),`पण ${R('लक्षात')} ठेवा`],[L(tBu),`Builder ने आणलेला PMC`],[L(tNk),`${R('नकोच!')}`]],{fs:60});
 ICON(L(t0)+.05,L(tPm),540,1080,200,coinSVG,{enter:'spin',din:.45,sfx:'coin',sfxv:.5,z:40,float:0,coin:1,exit:'fade',dout:.15});
 // society appoints the PMC
 ICON(L(tPm),L(tFa),250,1080,330,oldBldg,{enter:'left',din:.4,sfx:'whoosh',z:34,float:.1,exit:'fade',dout:.2});
 ICON(L(tPm)+.1,L(tFa),830,1110,230,pmcSVG,{enter:'right',din:.4,z:36,float:.2,exit:'fade',dout:.2});
 ARROW({t0:L(tPm)+.3,t1:L(tAt),d:'M430 1000 Q540 920 690 1000',color:C.tc,sw:10,head:true,z:44,sfxv:.3});
 PILL2(L(tBa),L(tFa),540,1460,'बऱ्याचदा','p-yel',{w:400,st:'font-size:42px'});
 // tender condition: the selected builder pays the fee
 GCARD(L(tAt),L(tFa),540,780,620,`<div style="font:800 34px/1.3 P;color:${C.sl}">Tender अट</div><div style="font:700 32px/1.3 P;color:${C.txt}">PMC fee = निवडलेला builder</div>`,{pad:'20px 28px',z:46});
 ICON(L(tFe),L(tFa),540,1110,200,builderSVG,{enter:'up',din:.35,sfx:'pop',z:38,float:.2,exit:'fade',dout:.2});
 [0,1,2].forEach(i=>ICON(L(tBh)+i*.08,L(tFa),560,1020,80,coinSVG,{enter:'pop',din:.2,sfx:i?'':'coins',sfxv:.5,z:45,float:0,coin:1,exit:'fade',dout:.15,
   moves:[{t:L(tBh)+i*.08+.1,dur:.4,x:780+i*20,y:1010-i*24}]}));
 // builder-brought PMC: no
 ICON(L(tBu),e,400,1110,250,builderSVG,{enter:'left',din:.35,sfx:'whoosh',z:36,float:.15});
 ICON(L(tBu)+.15,e,660,1110,250,pmcSVG,{enter:'right',din:.35,z:37,float:.15});
 ARROW({t0:L(tBu)+.25,t1:e,d:'M460 960 Q530 900 600 960',color:C.sl,sw:8,head:true,z:40,sfxv:.2});
 ICON(L(tNk),e,540,1100,520,strike,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.8,z:48,float:0});
 shake(L(tNk)+.05,12);
}

// ============ RED FLAG (S8 - S9): "this much area, guaranteed" before approval = he is selling, not checking ============
{const t0=S[8],tGh=Q('घंटा'),tKo=Q('कोणी आधीच'),tTa=Q('तर समजा'),tTp=Q('तपासत'),tVi=Q('विकतोय'),tPa=Q('परवानगी आल्याशिवाय'),tAk=Q('आकडा'),tKc=Q('कोणीच पक्का'),e=S[9]-.05;
 TITLE(L(t0),e,470,[[L(t0),`एक ${R('धोक्याची घंटा')}`],[L(tKo),`"इतका ${T('area')} नक्की!"`],[L(tTa),`तो ${R('तपासत नाहीये')}`],[L(tVi),`तो ${R('विकतोय')}`],[L(tPa),`परवानगी ${SL('आधी')}?`],[L(tKc),`आकडा ${R('कोणीच')} पक्का सांगत नाही`]],{fs:58});
 ICON(L(t0)+.05,L(tKo),540,1080,300,bellSVG,{enter:'down',din:.4,sfx:'alert',sfxv:.45,z:40,float:0,exit:'fade',dout:.2,fn:(t,lt)=>({r:Math.sin(lt*18)*14*Math.exp(-lt*.8)})});
 PART({type:'dust',t0:L(tGh),t1:L(tKo),n:1,life:1,color:'#fff'});
 ICON(L(tKo),L(tPa),310,1160,330,pmcSVG,{enter:'left',din:.4,sfx:'whoosh',z:36,float:.15,exit:'fade',dout:.2});
 A({t0:L(Q('तुम्हाला',tKo)),t1:L(tPa),x:700,y:900,w:500,cls:'chipw',z:46,enter:'pop',din:.3,sfx:'pop',sfxv:.4,float:.2,html:bubble('+ area पक्का!',C.tc,44),exit:'fade',dout:.2});
 ICON(L(tVi),L(tPa),720,1180,280,tagSVG,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,z:44,float:.1,rot:-10,exit:'fade',dout:.2});
 ICON(L(tTp),L(tPa),310,960,130,cross,{enter:'pop',din:.25,sfx:'',z:46,float:0,exit:'fade',dout:.2});
 ICON(L(tPa),e,540,1100,320,fileLock,{enter:'flip',din:.4,sfx:'paper',z:40,float:.15});
 A({t0:L(tAk),t1:e,x:740,y:860,w:340,cls:'chipw',z:46,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.2,html:`<span class="pill p-yel" style="font-size:44px">+??? sq.ft.</span>`});
 PILL2(L(tKc),e,540,1500,'✗ पक्का आकडा नाही','p-red',{w:640,st:'font-size:42px'});
 shake(L(tKc)+.05,8);
}

// ============ CTA (S9 - END): send to your committee; follow for next parts ============
{const t=S[9],tCo=Q('committee पर्यंत'),tPo=Q('पोहोचवा'),tPu=Q('पुढच्या'),tAm=Q('आमच्या',t);
 TITLE(L(t),END+1,470,[[L(t),`हा video ${T('committee')} पर्यंत`],[L(tPo),`नक्की ${G('पोहोचवा')}`],[L(tPu),`पुढच्या ${T('भागांसाठी')}`]],{fs:58});
 ICON(L(t)+.05,L(tPu),300,1100,220,phoneSVG,{enter:'left',din:.4,sfx:'whoosh',z:38,float:.2,exit:'fade',dout:.2});
 ICON(L(tCo),L(tPu),770,1110,340,tableSVG,{enter:'right',din:.4,sfx:'whoosh',z:36,float:.15,exit:'fade',dout:.2});
 ARROW({t0:L(tPo),t1:L(tPu),d:'M420 1040 Q540 930 640 1020',color:C.ok,sw:10,head:true,z:44,sfxv:.3});
 ICON(L(tPo)+.3,L(tPu),890,900,90,tick(),{enter:'pop',din:.25,sfx:'ding',sfxv:.45,z:46,float:0,exit:'fade',dout:.2});
 A({t0:L(tPu),t1:END+1,x:540,y:900,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(47,72,88,.18)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 ICON(L(tPu)+.1,END+1,540,1270,200,towerSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30,float:.1,
   draw:(tt,lt,oo)=>{if(!oo.ws)oo.ws=[...oo.el.querySelectorAll('.w')];oo.ws.forEach((w,i)=>w.setAttribute('fill',lt>.4+i*.03?'#FDE68A':C.slL))}});
 FOLLOW_FLIP(L(tAm),END+1,Q('फॉलो',t),{y:1530,col:C.tc});
 A({t0:L(tAm)+.2,t1:END+1,x:540,y:1690,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#F7F1E8;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">MCS Act कलम 79A · सहकार विभाग GR, 30 Sep 2026<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2,clock:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
