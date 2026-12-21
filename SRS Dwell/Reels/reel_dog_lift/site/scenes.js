// reel_dog_lift: same flat "dollhouse cutaway" look as reel_maintenance_kaka (user approved 21 Dec 2026), our own set:
// one building, glass lift on the left (both floors), top floor = Sneha's flat (8th floor), ground floor = society lobby.
// Caption card + step badge + "संदर्भ" pill stay outside the camera (#hud). Safe area: nothing that matters right of x 860 in y 880-1700.
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const C={navy:'#2B2340',red:'#D7263D',blue:'#1F5FBF',green:'#1E8E4E',orange:'#F2A33A',brick:'#A9483D',cream:'#F3E6D3',mint:'#E2ECD8',slab:'#8E8CA8',road:'#8A6E64',plum:'#26193F',ivory:'#FBF6EA'};
const OL=C.navy, T=i=>WT[i];
const HUDP=()=>document.getElementById('hud');
function P(o){return A(Object.assign({float:0,enter:'pop',din:.35,exit:'fade',dout:.3,z:20},o))}
function HU(o){return P(Object.assign({parent:HUDP(),z:60},o))}
function SWAPS(o,list){o.draw=(t)=>{let h=list[0][1];for(const [tt,hh] of list)if(t>=tt)h=hh;if(h!==o.lastHtml){o.inner.innerHTML=h;o.lastHtml=h}};return o}
const FONT=(w,s)=>`font-family:M,P,sans-serif;font-weight:${w};font-size:${s}px`;

// ---------- characters (our own design) ----------
// society secretary: specs, moustache, half-sleeve blue shirt, grey trousers
function SEC(ex='n',arm='down'){
  const S='#D9A07A',SH='#9CC3E6',TR='#4A4F63';
  const sl=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${SH}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sk=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${S}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/>`;
  const file=`<rect x="50" y="150" width="70" height="86" rx="6" fill="#C98A4E" stroke="${OL}" stroke-width="4"/><rect x="58" y="164" width="54" height="10" rx="3" fill="#fff" opacity=".8"/>`;
  const ARMS={down:sl('M74 135 L66 168')+sk('M66 168 L60 210')+hd(58,220)+sl('M146 135 L154 168')+sk('M154 168 L160 210')+hd(162,220),
    point:sl('M74 135 L66 168')+sk('M66 168 L60 210')+hd(58,220)+sl('M146 135 L176 142')+sk('M176 142 L222 140')+`<circle cx="230" cy="140" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/><path d="M238 137 L256 135" stroke="${OL}" stroke-width="11" stroke-linecap="round"/><path d="M238 137 L255 135" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
    file:sl('M146 135 L154 168')+sk('M154 168 L160 210')+hd(162,220)+file+sl('M74 135 L70 168')+sk('M70 168 L96 196')+hd(100,198),
    welcome:sl('M74 135 L66 168')+sk('M66 168 L60 210')+hd(58,220)+sl('M146 135 L168 160')+sk('M168 160 L204 174')+`<ellipse cx="214" cy="172" rx="14" ry="10" fill="${S}" stroke="${OL}" stroke-width="4"/>`,
    up2:sl('M74 135 L58 108')+sk('M58 108 L46 62')+hd(44,52)+sl('M146 135 L162 108')+sk('M162 108 L174 62')+hd(176,52)};
  const F={
    a:`<path d="M86 64 L104 72 M134 64 L116 72" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="81" r="4" fill="${OL}"/><circle cx="124" cy="81" r="4" fill="${OL}"/><path d="M99 112 Q110 102 121 112 Q110 120 99 112Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    s:`<path d="M86 70 L104 68 M116 64 L134 70" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="81" r="4" fill="${OL}"/><circle cx="124" cy="81" r="4" fill="${OL}"/><path d="M101 113 L119 111" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>`,
    n:`<path d="M87 68 L104 68 M116 68 L133 68" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="81" r="4" fill="${OL}"/><circle cx="124" cy="81" r="4" fill="${OL}"/><path d="M102 112 Q110 115 118 112" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    w:`<path d="M87 72 L104 65 M133 72 L116 65" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="82" r="4" fill="${OL}"/><circle cx="124" cy="82" r="4" fill="${OL}"/><path d="M101 114 q4.5 -4 9 0 q4.5 4 9 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    h:`<path d="M87 66 Q96 61 104 65 M116 65 Q124 61 133 66" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 83 q6 -8 12 0 M118 83 q6 -8 12 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M99 108 Q110 122 121 108 Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`};
  return `<svg viewBox="0 0 220 340" width="100%" style="overflow:visible">
  <rect x="80" y="240" width="27" height="82" rx="6" fill="${TR}" stroke="${OL}" stroke-width="4"/><rect x="113" y="240" width="27" height="82" rx="6" fill="${TR}" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="91" cy="326" rx="22" ry="9" fill="#2A2530" stroke="${OL}" stroke-width="4"/><ellipse cx="129" cy="326" rx="22" ry="9" fill="#2A2530" stroke="${OL}" stroke-width="4"/>
  <path d="M70 128 Q110 112 150 128 L158 246 Q110 256 62 246 Z" fill="${SH}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="66" y="236" width="88" height="12" rx="3" fill="#6B4A2E" stroke="${OL}" stroke-width="3"/>
  <path d="M110 126 V236" stroke="${OL}" stroke-width="3"/><circle cx="110" cy="152" r="3" fill="${OL}"/><circle cx="110" cy="180" r="3" fill="${OL}"/><circle cx="110" cy="208" r="3" fill="${OL}"/>
  <rect x="124" y="146" width="22" height="20" rx="3" fill="none" stroke="${OL}" stroke-width="3"/><rect x="130" y="138" width="5" height="18" rx="2" fill="${C.blue}" stroke="${OL}" stroke-width="2"/>
  <path d="M96 118 L110 132 L124 118" fill="#fff" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="70" cy="84" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/><circle cx="150" cy="84" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <circle cx="110" cy="80" r="40" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M70 76 Q70 38 110 36 Q150 38 150 76 Q144 54 120 52 Q98 58 82 54 Q74 62 70 76Z" fill="#3B3B48" stroke="${OL}" stroke-width="3"/><path d="M72 70 q-2 8 0 14 M148 70 q2 8 0 14" stroke="#9A98A6" stroke-width="6" stroke-linecap="round"/>
  ${F[ex]||F.n}
  <rect x="84" y="72" width="24" height="18" rx="6" fill="rgba(255,255,255,.25)" stroke="${OL}" stroke-width="3"/><rect x="112" y="72" width="24" height="18" rx="6" fill="rgba(255,255,255,.25)" stroke="${OL}" stroke-width="3"/><path d="M108 79 h4" stroke="${OL}" stroke-width="3"/>
  <path d="M110 86 q6 7 0 12" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M94 101 Q110 92 126 101 Q118 107 110 103 Q102 107 94 101Z" fill="#2B2B33" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  ${ARMS[arm]||ARMS.down}</svg>`;
}
// Sneha (young woman, coral kurti, ponytail) + her dog Moti (tan indie dog, red collar) in one svg so the leash stays joined.
// pose 'side' = dog in front-left on a leash (lobby); 'close' = dog sitting at her feet (inside the lift).
function DOG(ex='n',tag=0){
  const B='#D9A05B',W='#FBF1DF';
  const ear=ex==='s'?`<path d="M44 16 Q58 22 52 44 Q42 34 44 16Z" fill="#B97F3E" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`:`<path d="M40 20 L50 -6 L60 22 Z" fill="#B97F3E" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const tail=ex==='s'?`<path d="M132 56 Q148 76 140 96" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M132 56 Q148 76 140 96" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round"/>`:`<path d="M132 52 Q160 40 146 14 Q136 30 128 40" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M132 52 Q160 40 146 14 Q136 30 128 40" stroke="${B}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const eye=ex==='h'?`<path d="M26 30 q5 -6 10 0" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:ex==='s'?`<circle cx="31" cy="32" r="4" fill="${OL}"/><path d="M24 24 L37 27" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="31" cy="30" r="4.5" fill="${OL}"/><circle cx="32.5" cy="28.5" r="1.4" fill="#fff"/>`;
  const mouth=ex==='h'?`<path d="M8 50 Q18 58 28 52" stroke="${OL}" stroke-width="3" fill="none"/><path d="M14 54 q2 14 10 10 q4 -2 2 -10" fill="#E86A7A" stroke="${OL}" stroke-width="2.5"/>`:`<path d="M8 50 Q16 54 26 51" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return `${tail}
  <rect x="58" y="66" width="16" height="40" rx="7" fill="${B}" stroke="${OL}" stroke-width="3.5"/><rect x="112" y="66" width="16" height="40" rx="7" fill="${B}" stroke="${OL}" stroke-width="3.5"/>
  <ellipse cx="92" cy="58" rx="50" ry="26" fill="${B}" stroke="${OL}" stroke-width="4"/>
  <rect x="74" y="68" width="16" height="40" rx="7" fill="${B}" stroke="${OL}" stroke-width="3.5"/><rect x="124" y="68" width="16" height="38" rx="7" fill="${B}" stroke="${OL}" stroke-width="3.5"/>
  <path d="M46 44 Q58 76 76 70 Q62 54 60 40Z" fill="${W}"/>
  ${ear}
  <circle cx="34" cy="34" r="24" fill="${B}" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="14" cy="44" rx="16" ry="11" fill="${W}" stroke="${OL}" stroke-width="3.5"/><ellipse cx="2" cy="40" rx="5" ry="4" fill="${OL}"/>
  ${eye}${mouth}
  <path d="M46 52 Q56 62 66 54" stroke="${C.red}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${tag?`<circle cx="58" cy="66" r="7" fill="#F2B33D" stroke="${OL}" stroke-width="2.5"/>`:''}`;
}
function SNEHA(ex='n',arm='leash'){
  const S='#D69A6F',K='#E46F5A',L='#3B3F73',H='#2E1E1A';
  const sl=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`;
  const sk=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${S}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="${S}" stroke="${OL}" stroke-width="4"/>`;
  const ARMS={leash:sl('M82 136 L72 172')+sk('M72 172 L58 206')+hd(56,214)+sl('M138 136 L148 172')+sk('M148 172 L158 206')+hd(160,214),
    hip:sl('M82 136 L72 172')+sk('M72 172 L58 206')+hd(56,214)+sl('M138 136 L162 170')+sk('M162 170 L142 196')+hd(138,200),
    up2:sl('M82 136 L66 108')+sk('M66 108 L56 64')+hd(54,54)+sl('M138 136 L154 108')+sk('M154 108 L164 64')+hd(166,54)};
  const F={
    n:`<path d="M90 72 L104 71 M116 71 L130 72" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="84" r="4.5" fill="${OL}"/><circle cx="122" cy="84" r="4.5" fill="${OL}"/><path d="M103 106 Q110 110 117 106" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    w:`<path d="M90 75 L104 69 M130 75 L116 69" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="85" r="4.5" fill="${OL}"/><circle cx="122" cy="85" r="4.5" fill="${OL}"/><ellipse cx="110" cy="108" rx="5" ry="6" fill="#7A2230" stroke="${OL}" stroke-width="3"/>`,
    c:`<path d="M90 70 Q97 66 104 69 M116 69 Q123 66 130 70" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="98" cy="84" r="4.5" fill="${OL}"/><circle cx="122" cy="84" r="4.5" fill="${OL}"/><path d="M100 104 Q110 113 121 103" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    h:`<path d="M90 70 Q97 65 104 69 M116 69 Q123 65 130 70" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M92 86 q6 -8 12 0 M116 86 q6 -8 12 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="90" cy="96" r="6" fill="#F08C8C" opacity=".7"/><circle cx="130" cy="96" r="6" fill="#F08C8C" opacity=".7"/><path d="M99 101 Q110 118 121 101 Z" fill="#7A2230" stroke="${OL}" stroke-width="3"/>`};
  return `<path d="M136 60 Q172 86 156 150 Q148 120 132 98 Z" fill="${H}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="92" y="250" width="17" height="72" rx="7" fill="${L}" stroke="${OL}" stroke-width="4"/><rect x="111" y="250" width="17" height="72" rx="7" fill="${L}" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="98" cy="326" rx="17" ry="7" fill="#B5353F" stroke="${OL}" stroke-width="3.5"/><ellipse cx="122" cy="326" rx="17" ry="7" fill="#B5353F" stroke="${OL}" stroke-width="3.5"/>
  <path d="M80 128 Q110 116 140 128 L160 264 Q110 274 60 264 Z" fill="${K}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M64 250 Q110 260 156 250" stroke="#F6C945" stroke-width="7" fill="none"/><path d="M98 124 Q110 140 122 124" fill="none" stroke="#F6C945" stroke-width="5"/>
  <rect x="101" y="108" width="18" height="18" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <circle cx="110" cy="84" r="37" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M72 88 Q68 44 110 42 Q152 44 148 88 Q142 62 118 58 Q96 64 82 62 Q76 72 72 88Z" fill="${H}" stroke="${OL}" stroke-width="3.5"/>
  <circle cx="148" cy="64" r="7" fill="${C.orange}" stroke="${OL}" stroke-width="2.5"/>
  <circle cx="74" cy="100" r="4" fill="#F2B33D"/><circle cx="146" cy="100" r="4" fill="#F2B33D"/><circle cx="110" cy="70" r="3" fill="${C.red}"/>
  ${F[ex]||F.n}
  ${ARMS[arm]||ARMS.leash}`;
}
function PAIR(es='n',arm='leash',dx='n',pose='side',tag=0){
  if(pose==='close')return `<svg viewBox="0 0 380 340" width="100%" style="overflow:visible"><g transform="translate(100,0)">${SNEHA(es,arm==='leash'?'leash':arm)}</g>
    <g transform="translate(130,232)">${DOG(dx,tag)}</g><path d="M156 214 Q146 252 176 284" stroke="#C8343F" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 380 340" width="100%" style="overflow:visible"><g transform="translate(160,0)">${SNEHA(es,arm)}</g>
    <g transform="translate(0,228)">${DOG(dx,tag)}</g>${arm==='up2'?'':`<path d="M216 214 Q140 286 58 282" stroke="#C8343F" stroke-width="5" fill="none" stroke-linecap="round"/>`}</svg>`;
}

// ---------- the set ----------
function SET_SVG(){
  let st='';for(let i=0;i<17;i++)st+=`<rect x="${352+i*40}" y="476" width="18" height="422" fill="#ECDAC1"/>`;
  let city='';[[0,1180],[40,1090],[1025,1120],[1050,1060],[150,370],[230,330],[330,390],[470,345],[560,385],[650,330],[720,375]].forEach(([x,y])=>city+=`<rect x="${x}" y="${y}" width="${x>1000||x<60?60:70}" height="${1400-y}" fill="#EFC27F" opacity=".55"/>`);
  let dash='';for(let x=-20;x<1100;x+=130)dash+=`<rect x="${x}" y="1640" width="80" height="14" rx="7" fill="#F4EEE8"/>`;
  const stairs=(y0)=>{let s='';for(let i=0;i<7;i++)s+=`<rect x="${880+i*17}" y="${y0+360-i*50}" width="${118-i*17}" height="50" fill="${i%2?'#CBB89E':'#D8C7AE'}" stroke="${OL}" stroke-width="2.5"/>`;return s+`<path d="M880 ${y0+410} L998 ${y0+60}" stroke="#7A5A43" stroke-width="7" stroke-linecap="round"/>`};
  let boxes='';for(let j=0;j<2;j++)for(let i=0;i<4;i++)boxes+=`<rect x="${388+i*36}" y="${962+j*34}" width="30" height="28" rx="3" fill="#C9B07A" stroke="${OL}" stroke-width="2.5"/><rect x="${394+i*36}" y="${970+j*34}" width="18" height="4" rx="2" fill="${OL}"/>`;
  const shaft=(y)=>`<rect x="96" y="${y}" width="240" height="422" fill="#6E6A86"/><rect x="110" y="${y}" width="10" height="422" fill="#5C5874"/><rect x="312" y="${y}" width="10" height="422" fill="#5C5874"/>`;
  return `<svg viewBox="0 0 1080 1920" width="1080" height="1920">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7CD81"/><stop offset=".5" stop-color="#F6DEA6"/><stop offset="1" stop-color="#F3C98C"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  <circle cx="860" cy="250" r="125" fill="#FCEDC4" opacity=".9"/>
  <ellipse cx="190" cy="250" rx="90" ry="26" fill="#FFF4DA" opacity=".8"/><ellipse cx="250" cy="232" rx="60" ry="22" fill="#FFF4DA" opacity=".8"/>
  ${city}
  <rect x="842" y="374" width="118" height="64" rx="8" fill="#6F86A8" stroke="${OL}" stroke-width="4"/><rect x="836" y="366" width="130" height="14" rx="6" fill="#5B7193" stroke="${OL}" stroke-width="4"/>
  <rect x="104" y="418" width="10" height="24" fill="${OL}"/><rect x="276" y="418" width="10" height="24" fill="${OL}"/>
  <rect x="80" y="366" width="230" height="58" rx="12" fill="${C.ivory}" stroke="${OL}" stroke-width="4"/><image href="a/logo_gold.png" x="92" y="370" width="72" height="50"/><text x="172" y="408" style="${FONT(800,30)}" fill="${OL}">C विंग</text>
  <rect x="50" y="436" width="980" height="40" rx="10" fill="#8F3A31" stroke="${OL}" stroke-width="5"/>
  <rect x="60" y="460" width="960" height="914" rx="16" fill="${C.brick}" stroke="${OL}" stroke-width="5"/>
  <rect x="82" y="476" width="916" height="422" fill="${C.cream}"/>${st}
  <rect x="82" y="868" width="916" height="30" fill="#D8C2A4"/>
  <rect x="82" y="926" width="916" height="422" fill="${C.mint}"/><rect x="82" y="1318" width="916" height="30" fill="#C9D9BE"/>
  <!-- lift shaft, both floors -->
  ${shaft(476)}${shaft(926)}
  <rect x="88" y="476" width="10" height="872" fill="#4E4A66" stroke="${OL}" stroke-width="3"/><rect x="334" y="476" width="10" height="872" fill="#4E4A66" stroke="${OL}" stroke-width="3"/>
  <!-- top floor: Sneha's flat (window, photo, sofa, dog bed + bowl) -->
  <rect x="780" y="520" width="170" height="190" rx="6" fill="#FBE3A4" stroke="${OL}" stroke-width="5"/><path d="M865 520 V710 M780 615 H950" stroke="${OL}" stroke-width="5"/><rect x="768" y="708" width="194" height="16" rx="5" fill="#D8C2A4" stroke="${OL}" stroke-width="4"/>
  <rect x="400" y="530" width="120" height="100" rx="8" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="412" y="542" width="96" height="76" rx="4" fill="#BFE3D2"/><circle cx="446" cy="578" r="14" fill="#D69A6F" stroke="${OL}" stroke-width="2.5"/><circle cx="478" cy="592" r="12" fill="#D9A05B" stroke="${OL}" stroke-width="2.5"/>
  <circle cx="640" cy="570" r="30" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M640 570 V550 M640 570 L654 578" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
  <rect x="392" y="768" width="270" height="74" rx="22" fill="#3E6FA8" stroke="${OL}" stroke-width="5"/><rect x="392" y="822" width="270" height="52" rx="14" fill="#335F94" stroke="${OL}" stroke-width="5"/><rect x="372" y="790" width="44" height="90" rx="18" fill="#3E6FA8" stroke="${OL}" stroke-width="5"/><rect x="638" y="790" width="44" height="90" rx="18" fill="#3E6FA8" stroke="${OL}" stroke-width="5"/><ellipse cx="470" cy="810" rx="40" ry="19" fill="#F6C945" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="770" cy="872" rx="80" ry="22" fill="#C8414B" stroke="${OL}" stroke-width="4"/><ellipse cx="770" cy="866" rx="58" ry="13" fill="#F3B6A2"/><text x="770" y="874" text-anchor="middle" style="${FONT(800,20)}" fill="${OL}">मोती</text>
  <path d="M700 884 L708 868 H736 L744 884Z" fill="${C.blue}" stroke="${OL}" stroke-width="3"/>
  <!-- slab + floor label -->
  <rect x="70" y="898" width="940" height="28" rx="6" fill="${C.slab}" stroke="${OL}" stroke-width="4"/>
  <rect x="400" y="891" width="330" height="42" rx="21" fill="#4B3B8F" stroke="${OL}" stroke-width="3.5"/><text x="565" y="922" text-anchor="middle" style="${FONT(800,27)}" fill="#fff">स्नेहाचं घर · 8वा मजला</text>
  <!-- ground floor: lobby (letter boxes, notice board, clock, stairs) -->
  ${boxes}
  <rect x="560" y="952" width="170" height="90" rx="6" fill="#B88A5A" stroke="${OL}" stroke-width="4"/><rect x="572" y="962" width="146" height="70" rx="3" fill="#E9D7B4"/><rect x="584" y="972" width="50" height="22" fill="#fff" stroke="${OL}" stroke-width="2"/><rect x="644" y="978" width="62" height="40" fill="#fff" stroke="${OL}" stroke-width="2"/>
  <circle cx="790" cy="990" r="28" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M790 990 V972 M790 990 L804 997" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
  ${stairs(476)}${stairs(926)}
  <rect x="70" y="1348" width="940" height="26" rx="6" fill="${C.slab}" stroke="${OL}" stroke-width="4"/>
  <!-- road -->
  <rect x="0" y="1372" width="1080" height="548" fill="${C.road}"/><rect x="0" y="1372" width="1080" height="40" fill="#A88A7C"/>${dash}
  </svg>`;
}
// lift car (moves) and the glass front of the shaft (in front of the car and the people)
const CAR=()=>`<svg viewBox="0 0 240 330" width="100%"><rect x="6" y="4" width="228" height="322" rx="8" fill="#E4E0EE" stroke="${OL}" stroke-width="5"/><rect x="20" y="16" width="200" height="14" rx="5" fill="#FFF6D2" stroke="${OL}" stroke-width="3"/><rect x="200" y="120" width="18" height="70" rx="4" fill="#B9BCC9" stroke="${OL}" stroke-width="3"/><circle cx="209" cy="140" r="4" fill="${C.orange}"/><circle cx="209" cy="158" r="4" fill="${C.orange}"/><rect x="6" y="300" width="228" height="26" rx="6" fill="#9C98B0" stroke="${OL}" stroke-width="4"/></svg>`;
const GLASS=(lab)=>`<svg viewBox="0 0 248 422" width="100%"><rect x="4" y="2" width="240" height="418" fill="rgba(190,225,245,.22)" stroke="${OL}" stroke-width="4"/><path d="M40 60 L90 10 M60 90 L130 20 M170 400 L230 340" stroke="#fff" stroke-width="8" opacity=".45" stroke-linecap="round"/><rect x="94" y="8" width="60" height="34" rx="6" fill="${OL}"/><text x="124" y="34" text-anchor="middle" style="${FONT(800,24)}" fill="#7CF2A8">${lab}</text></svg>`;

function buildScenes(){
const END=82.7;window.END=END;
const VOEND=76.2;

const set=P({t0:0,t1:END+1,x:540,y:960,w:1080,html:SET_SVG(),enter:'fade',din:.01,z:1});
P({t0:0,t1:END+1,x:600,y:1361,w:260,z:9,enter:'fade',din:.01,html:`<div style="background:${C.green};border:3.5px solid ${OL};border-radius:22px;padding:5px 0 3px;text-align:center;color:#fff;${FONT(800,27)}">सोसायटी लॉबी</div>`});

// ---------- payoff timing: notice off, into the lift, up to the 8th floor ----------
const tOff=T(138), tIn=T(140)+.1, tUp=tIn+1.1, tTop=tUp+1.5;
const car=P({t0:0,t1:END+1,x:216,y:1180,w:240,z:3,enter:'fade',din:.01,html:CAR(),moves:[{t:tUp,dur:1.5,x:216,y:730,ease:'inout'}]});
sfx(tUp,'chime_rise',.35);
// people
const sec=P({t0:0,t1:END+1,x:440,y:1209,w:180,z:8,enter:'fade',din:.01,html:SEC('a','point'),fn:t=>({s:1+Math.sin(t*2)*.005})});
SWAPS(sec,[[0,SEC('a','point')],[T(7),SEC('s','file')],[T(22),SEC('w','file')],[T(34),SEC('s','file')],[T(64),SEC('w','file')],[T(82),SEC('s','down')],[T(114),SEC('n','file')],[T(137),SEC('h','welcome')],[T(141),SEC('n','down')],[T(161),SEC('h','down')]]);
const pair=P({t0:0,t1:END+1,x:690,y:1213,w:300,z:9,enter:'fade',din:.01,html:PAIR('w','leash','s'),fn:t=>({s:1+Math.sin(t*1.8+1)*.005}),
  moves:[{t:tIn,dur:1,x:200,y:1213,ease:'inout'},{t:tUp,dur:1.5,x:200,y:763,ease:'inout'}]});
SWAPS(pair,[[0,PAIR('w','leash','s')],[T(22),PAIR('c','leash','n')],[T(114),PAIR('c','hip','n')],[T(121),PAIR('c','hip','n','side',1)],[T(137),PAIR('h','leash','h','side',1)],[tIn+.5,PAIR('h','leash','h','close',1)],[tTop,PAIR('h','up2','h','close',1)],[tTop+1.6,PAIR('c','leash','h','close',1)]]);
// glass fronts + floor displays (in front of car and people)
P({t0:0,t1:END+1,x:216,y:687,w:248,z:12,enter:'fade',din:.01,html:GLASS('8')});
P({t0:0,t1:END+1,x:216,y:1137,w:248,z:12,enter:'fade',din:.01,html:GLASS('G')});

// notice on the lift glass + "no pets" sign; off at the twist (flash-forward), back for the steps, off for good at the payoff
const NOTICE=(t0,t1,o={})=>P(Object.assign({t0,t1,x:216,y:1100,w:200,z:14,enter:'stamp',din:.35,sfx:'stamp',sfxv:.3,html:`<div style="background:#fff;border:4px solid ${OL};border-radius:10px;box-shadow:5px 5px 0 rgba(43,35,64,.3);overflow:hidden;text-align:center"><div style="background:${C.red};color:#fff;${FONT(800,26)};padding:7px 0 2px">नोटीस</div><div style="padding:8px 8px 6px;color:${OL};${FONT(800,23)};line-height:1.25">पाळीव प्राण्यांना<br>लिफ्ट बंद</div><div style="margin:0 auto 10px;width:70px;height:70px;border-radius:50%;border:7px solid ${C.red};position:relative;box-sizing:border-box"><svg viewBox="0 0 150 110" style="position:absolute;left:6px;top:12px;width:46px">${DOG('n')}</svg><div style="position:absolute;left:24px;top:-6px;width:8px;height:70px;background:${C.red};transform:rotate(45deg)"></div></div></div>`},o));
NOTICE(T(16),T(27),{exit:'fade',moves:[{t:T(27)-.35,dur:.45,x:300,y:1300,s:.6,r:-25,ease:'inout'}]});sfx(T(27)-.3,'swoosh',.3);
NOTICE(T(48),tOff+.5,{moves:[{t:tOff,dur:.5,x:330,y:1320,s:.6,r:-25,ease:'inout'}]});sfx(tOff,'paper_rustle',.45);
const fine=P({t0:T(6),t1:T(22),x:216,y:1268,w:190,z:15,sfx:'pop_ui',sfxv:.45,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.red};border:3.5px solid ${OL};border-radius:999px;padding:7px 22px 3px;${FONT(800,30)};color:#fff;white-space:nowrap">दंड ₹ !</span></div>`});

// ---------- caption card (outside the camera) ----------
const CAPS=[
 [0,6,'तुमचा कुत्रा r:लिफ्टमध्ये आणायचा नाही! / नाहीतर r:दंड!'],
 [7,13,'b:सेक्रेटरी b:साहेबांनी, आठव्या मजल्यावरच्या b:स्नेहाला असं सुनावलं.'],
 [14,21,'आणि लिफ्टबाहेर नोटीस लावली: / r:पाळीव r:प्राण्यांना r:लिफ्ट r:बंद.'],
 [22,29,'पण आठवड्याभरात, सेक्रेटरींनी / g:स्वतःच g:ती g:नोटीस g:काढून टाकली.'],
 [30,33,'b:स्नेहाने असं काय केलं?'],
 [34,42,'r:भांडण केलं? नाही. / मोतीला कुठे r:सोडून दिलं? अजिबात नाही.'],
 [43,47,'तिने फक्त g:नियम g:समोर ठेवले!'],
 [48,49,'b:पहिलं पाऊल',{title:1}],
 [50,59,'सेक्रेटरींना g:लेखी g:पत्र, आणि सोबत / केंद्र सरकारच्या b:ॲनिमल b:वेल्फेअर b:बोर्डच्या'],
 [60,63,'b:2015च्या@60 b:गाईडलाईन्स@63'],
 [64,73,'त्यात स्पष्ट लिहिलंय: सोसायटी / पाळीव कुत्र्यांवर r:बंदी r:घालू शकत नाही.'],
 [74,78,'r:बहुमताने ठराव केला, तरीही g:नाही.'],
 [79,81,'b:दुसरं पाऊल: b:लिफ्ट',{title:1}],
 [82,87,'सोसायटी कुत्र्याला r:लिफ्ट r:नाकारू शकत नाही,'],
 [88,95,'आणि त्यासाठी r:दंड किंवा r:चार्जही / लावू शकत नाही.'],
 [96,101,'b:मुंबई b:महापालिकेच्या पेट गाईडलाईन्समध्येही / हेच आहे.'],
 [102,111,'फक्त, g:दुसरी g:लिफ्ट चालू असेल, / तर ती वापरायला सांगू शकते.'],
 [112,113,'b:तिसरं पाऊल',{title:1}],
 [114,118,'स्नेहाने स्वतःची बाजू g:पक्की केली.'],
 [119,124,'महापालिकेचं g:डॉग g:लायसन्स, / दरवर्षीचं g:रेबीज g:व्हॅक्सिनेशन,'],
 [125,133,'कॉमन एरियात b:पट्टा, / आणि घाण झाली तर b:स्वतः b:साफ.'],
 [134,140,'हे सगळं पाहून, सेक्रेटरींनी / g:नोटीस g:मागे g:घेतली!'],
 [141,144,'तुम्हाला कुत्र्यांची r:भीती वाटते?'],
 [145,151,'सोसायटी b:पट्टा आणि b:स्वच्छतेचा / आग्रह धरू शकते,'],
 [152,157,'सगळ्यांच्या संमतीने b:फिरवायच्या b:वेळा ठरवू शकते.'],
 [158,160,'पण r:बंदी नाही.'],
 [161,163,'नियम g:दोघांसाठी आहेत.'],
 [164,168,'तुमच्या सोसायटीत b:पेटवरून b:वाद झालाय?'],
 [169,178,'कमेंटमध्ये फक्त g:हो लिहा. / आणि हा व्हिडिओ तुमच्या b:कमिटीला पाठवा.'],
];
const COL={r:[C.red,'#F3A9B2'],b:[C.blue,'#A9C3EE'],g:[C.green,'#A7DDBC']};
const caps=CAPS.map((c,ci)=>{const [i0,i1,s,o]=c;const toks=s.split(' ');const words=toks.filter(x=>x!=='/');const n=words.length;let k=0;
  const W=toks.map(tok=>{if(tok==='/')return {br:1};let m=tok.match(/^([rbg]):/),col=m?m[1]:null;let w=m?tok.slice(2):tok;let ix=null;const a=w.match(/@(\d+)$/);if(a){ix=+a[1];w=w.slice(0,a.index)}
    if(ix===null)ix=n>1?Math.round(i0+k*(i1-i0)/(n-1)):i0;k++;return {w,col,t:T(ix)}});
  const tEnd=ci<CAPS.length-1?T(CAPS[ci+1][0])-.04:VOEND;return {W,t0:T(i0)-.05,t1:tEnd,title:o&&o.title}});
caps[0].t0=0;
const cap=HU({t0:0,t1:VOEND,x:540,y:245,w:1000,enter:'fade',din:.2,z:62,html:'<div class="cw" style="position:relative;height:250px"></div>'});
cap.draw=t=>{const c=caps.find(c=>t>=c.t0&&t<c.t1);const box=cap.el.querySelector('.cw');
  if(cap.cur!==c){cap.cur=c;if(!c){box.innerHTML='';return}
    const st=c.title?`left:50%;transform:translateX(-50%);text-align:center;${FONT(800,66)};padding:18px 46px 10px;white-space:nowrap`:`left:0;right:0;${FONT(800,52)};line-height:1.32;padding:22px 32px 16px`;
    box.innerHTML=`<div style="position:absolute;top:0;${st};background:#FAFAF0;border:4px solid ${OL};border-radius:22px;box-shadow:7px 7px 0 ${OL};color:${OL}">`+c.W.map(x=>x.br?'<br>':`<span style="display:inline-block;margin-right:.26em">${x.w}</span>`).join('')+'</div>';
    cap.sp=[...box.querySelectorAll('span')];}
  if(!c)return;const ws=c.W.filter(x=>!x.br);
  ws.forEach((x,i)=>{const s=cap.sp[i];const p=clamp((t-x.t+.06)/.14);s.style.opacity=p;s.style.transform=`translateY(${(1-E.out(p))*14}px)`;
    if(x.col){s.style.color=t<x.t+.3?COL[x.col][1]:COL[x.col][0]}});};

// step badges, "संदर्भ" pill, example tag
const BADGE=(n,t0,t1)=>HU({t0,t1,x:66,y:118,w:84,z:64,sfx:'pop_ui',sfxv:.5,html:`<div style="width:76px;height:76px;border-radius:50%;background:${C.orange};border:4px solid ${OL};box-shadow:4px 4px 0 ${OL};display:flex;align-items:center;justify-content:center;color:${OL};${FONT(800,44)};padding-top:6px;box-sizing:border-box">${n}</div>`});
BADGE(1,T(48)-.05,T(79)-.05);BADGE(2,T(79)-.05,T(112)-.05);BADGE(3,T(112)-.05,T(134)-.05);
const REF=(txt,t0,t1)=>HU({t0,t1,x:540,y:352,w:900,z:61,sfx:'pop_ui',sfxv:.35,html:`<div style="text-align:center"><span style="display:inline-block;background:${OL};border:3.5px solid ${C.orange};border-radius:999px;padding:9px 30px 5px;white-space:nowrap;${FONT(800,32)};color:#fff"><span style="color:${C.orange}">संदर्भ:</span>&nbsp;&nbsp;${txt}</span></div>`});
REF('AWBI guidelines · 26.02.2015',T(64),T(79)-.05);REF('AWBI 2015 · BMC pet guidelines 2025',T(96),T(112)-.05);REF('BMC pet guidelines 2025',T(119),T(134)-.05);
HU({t0:.3,t1:T(14)-.05,x:190,y:352,w:320,z:61,html:`<span style="display:inline-block;background:#FFF3DC;border:3px solid ${C.orange};border-radius:999px;padding:6px 22px 3px;${FONT(800,28)};color:${OL}">उदाहरण कथा</span>`});

// ---------- props (top floor, x 380-840) ----------
const PAPER=(title,col,body,o)=>P(Object.assign({w:320,z:30,sfx:'paper_rustle',sfxv:.5,html:`<div style="background:#fff;border:4px solid ${OL};border-radius:12px;box-shadow:7px 7px 0 rgba(43,35,64,.35);overflow:hidden"><div style="background:${col};color:#fff;${FONT(800,30)};padding:10px 16px 4px;white-space:nowrap">${title}</div><div style="padding:16px 18px">${body}</div></div>`},o));
const LINES=(n,extra='')=>Array.from({length:n},(_,i)=>`<div style="height:12px;border-radius:6px;background:#D9D5E3;margin:10px 0;width:${[92,78,86,64,88,70][i%6]}%"></div>`).join('')+extra;
const TAG=(txt,t0,t1,x,y,tX,o={})=>{const g=P(Object.assign({t0,t1,x,y,w:380,z:32,sfx:'pop_ui',sfxv:.45,html:`<div style="text-align:left"><span style="display:inline-flex;align-items:center;gap:14px;background:${OL};border-radius:16px;padding:10px 24px 6px 12px;box-shadow:5px 5px 0 rgba(43,35,64,.3);color:#fff;${FONT(800,36)};white-space:nowrap"><span class="ix" style="width:44px;height:44px;border-radius:50%;background:${C.red};border:3px solid #fff;display:inline-flex;align-items:center;justify-content:center;${FONT(800,30)};margin-top:-4px">✕</span>${txt}</span></div>`},o));
  g.draw=t=>{const p=clamp((t-tX)/.25);const ix=g.el.querySelector('.ix');ix.style.transform=`scale(${t<tX?0:E.back2(p)})`};if(tX<t1)sfx(tX,'pop_ui',.4);return g};
const OK=(txt,t0,t1,x,y,o={})=>P(Object.assign({t0,t1,x,y,w:380,z:32,sfx:'pop_ui',sfxv:.45,html:`<div style="text-align:left"><span style="display:inline-flex;align-items:center;gap:14px;background:${C.green};border:3.5px solid ${OL};border-radius:16px;padding:10px 24px 6px 12px;box-shadow:5px 5px 0 rgba(43,35,64,.3);color:#fff;${FONT(800,34)};white-space:nowrap"><span style="width:44px;height:44px;border-radius:50%;background:#fff;color:${C.green};display:inline-flex;align-items:center;justify-content:center;${FONT(800,30)};margin-top:-4px">✓</span>${txt}</span></div>`},o));

// hook: speech bubble from the secretary
const bub=P({t0:.15,t1:T(7)-.05,x:620,y:990,w:330,z:34,sfx:'pop_ui',sfxv:.45,html:`<div style="position:relative"><div class="bt" style="background:#fff;border:4px solid ${OL};border-radius:24px;padding:14px 18px 8px;text-align:center;color:${C.red};${FONT(800,34)};line-height:1.25">कुत्रा लिफ्टमध्ये<br>नाही!</div><svg width="60" height="44" style="position:absolute;left:-40px;bottom:6px"><path d="M60 4 L2 40 L60 30" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="54" y="6" width="10" height="22" fill="#fff"/></svg></div>`});
bub.draw=t=>{const h=t<T(5)?'कुत्रा लिफ्टमध्ये<br>नाही!':'नाहीतर<br>दंड!';if(bub.h!==h){bub.h=h;bub.el.querySelector('.bt').innerHTML=h}};
sfx(T(5),'pop_ui',.35);
// "8th floor": the floor label pulses, an arrow from the lobby lift to the flat
P({t0:T(9),t1:T(14),x:420,y:700,w:220,z:30,sfx:'pop_ui',sfxv:.4,html:`<svg viewBox="0 0 220 200" width="100%"><path d="M110 190 V60" stroke="${OL}" stroke-width="26" stroke-linecap="round"/><path d="M110 190 V60" stroke="${C.orange}" stroke-width="15" stroke-linecap="round"/><path d="M60 80 L110 22 L160 80 Z" fill="${C.orange}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></svg><div style="text-align:center;margin-top:-10px"><span style="display:inline-block;background:#4B3B8F;border:3.5px solid ${OL};border-radius:999px;padding:6px 22px 2px;color:#fff;${FONT(800,34)}">8वा मजला</span></div>`});

// twist: question tile
P({t0:T(30),t1:T(34)-.05,x:600,y:700,w:190,z:33,sfx:'chime_magic',sfxv:.45,html:`<div style="width:180px;height:180px;border-radius:30px;background:${OL};border:5px solid ${C.orange};box-shadow:7px 7px 0 rgba(43,35,64,.35);display:flex;align-items:center;justify-content:center;color:${C.orange};${FONT(800,130)};padding-top:18px;box-sizing:border-box">?</div>`});
// rejected ways: fight, abandoning the dog
TAG('भांडण',T(34),T(43)-.05,600,610,T(36));
TAG('मोतीला सोडणे',T(37),T(43)-.05,600,710,T(41)+.05);
// the right road
P({t0:T(43),t1:T(48)-.05,x:600,y:690,w:380,z:33,sfx:'pop_ui',sfxv:.45,html:`<svg viewBox="0 0 380 300" width="100%"><rect x="176" y="40" width="22" height="258" rx="6" fill="#8A5A3B" stroke="${OL}" stroke-width="4"/>
  <rect x="20" y="40" width="200" height="66" rx="10" fill="#E9E4F2" stroke="${OL}" stroke-width="4"/><text x="120" y="86" text-anchor="middle" style="${FONT(800,34)}" fill="#8A8496">भांडण</text><path d="M40 52 L200 96 M200 52 L40 96" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>
  <path d="M150 140 H330 L370 177 L330 214 H150 Z" fill="${C.green}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><text x="250" y="190" text-anchor="middle" style="${FONT(800,40)}" fill="#fff">नियम</text></svg>`});

// step 1: written letter + AWBI 2015 guidelines; no ban; not even by majority
PAPER('लेखी पत्र',C.green,`<div style="${FONT(800,24)};color:${OL}">प्रति, सेक्रेटरी</div>`+LINES(3),{t0:T(50),t1:T(55),x:600,y:690,w:280,enter:'left',din:.5,dout:.25,moves:[{t:T(54)-.1,dur:.7,x:480,y:1130,s:.4,ease:'inout'}]});sfx(T(54),'swoosh',.3);
PAPER('Animal Welfare Board of India',C.blue,`<div style="display:flex;justify-content:space-between;align-items:center;${FONT(800,26)};color:${OL}"><span>Pet dogs · RWA</span><span class="yr" style="display:inline-block;background:${C.orange};border:3px solid ${OL};border-radius:999px;padding:3px 14px 0;transform:scale(0)">26.02.2015</span></div>`+LINES(3),{t0:T(55),t1:T(68)-.05,x:600,y:690,w:440,enter:'up',din:.45});
{const yrT=T(60);sfx(yrT,'pop_ui',.4);HOOKS.push(t=>{document.querySelectorAll('.yr').forEach(e=>e.style.transform=`scale(${t<yrT?0:E.back2(clamp((t-yrT)/.3))})`)})}
TAG('पाळीव कुत्र्यांवर बंदी',T(68),T(79)-.05,600,620,T(70));
P({t0:T(74),t1:T(79)-.05,x:600,y:760,w:360,z:31,sfx:'pop_ui',sfxv:.45,html:`<div style="background:#fff;border:4px solid ${OL};border-radius:14px;box-shadow:7px 7px 0 rgba(43,35,64,.35);overflow:hidden;position:relative"><div style="background:${OL};color:#fff;text-align:center;${FONT(800,30)};padding:8px 0 3px">बहुमताचा ठराव</div><div style="display:flex;justify-content:center;gap:12px;padding:14px 0 12px">${[0,1,2,3,4].map(()=>`<svg viewBox="0 0 40 60" width="40"><rect x="10" y="4" width="20" height="44" rx="9" fill="#D69A6F" stroke="${OL}" stroke-width="3.5"/><rect x="6" y="40" width="28" height="18" rx="4" fill="${C.blue}" stroke="${OL}" stroke-width="3"/></svg>`).join('')}</div><div class="mx" style="position:absolute;left:50%;top:50%;width:96px;height:96px;margin:-40px 0 0 -48px;border-radius:50%;background:${C.red};border:4px solid #fff;color:#fff;display:flex;align-items:center;justify-content:center;${FONT(800,60)};padding-top:6px;box-sizing:border-box;transform:scale(0)">✕</div></div>`});
{const mT=T(78);sfx(mT,'stamp',.3);HOOKS.push(t=>{document.querySelectorAll('.mx').forEach(e=>e.style.transform=`scale(${t<mT?0:lerp(1.8,1,E.out(clamp((t-mT)/.3)))})`)})}

// step 2: lift cannot be refused; no fine / charge; BMC says the same; other lift may be asked
TAG('कुत्र्याला लिफ्ट नकार',T(82),T(88)-.05,600,640,T(85));
TAG('दंड ₹',T(89),T(96)-.05,600,620,T(90));
TAG('चार्ज ₹',T(91),T(96)-.05,600,720,T(92)+.05);
PAPER('BMC pet guidelines 2025',C.green,`<div style="${FONT(800,26)};color:${OL}">लिफ्ट ✓ · दंड / चार्ज ✕</div>`+LINES(2),{t0:T(96),t1:T(102)-.05,x:600,y:690,w:420,enter:'up',din:.45});
P({t0:T(102),t1:T(112)-.05,x:600,y:690,w:440,z:31,sfx:'pop_ui',sfxv:.45,html:`<div style="background:#fff;border:4px solid ${OL};border-radius:14px;box-shadow:7px 7px 0 rgba(43,35,64,.35);padding:16px 18px 12px;display:flex;justify-content:center;gap:28px">
  <div style="text-align:center"><div style="width:120px;height:150px;border:4px solid ${OL};border-radius:8px;background:#E4E0EE;display:flex"><div style="flex:1;border-right:3px solid ${OL}"></div><div style="flex:1"></div></div><div style="${FONT(800,26)};color:${OL};margin-top:8px">लिफ्ट 1</div></div>
  <div class="l2" style="text-align:center;transform:scale(0)"><div style="width:120px;height:150px;border:4px solid ${OL};border-radius:8px;background:#BFE8CF;display:flex;position:relative"><div style="flex:1;border-right:3px solid ${OL}"></div><div style="flex:1"></div><div style="position:absolute;right:-16px;top:-16px;width:44px;height:44px;border-radius:50%;background:${C.green};border:3px solid #fff;color:#fff;display:flex;align-items:center;justify-content:center;${FONT(800,28)};padding-top:4px;box-sizing:border-box">✓</div></div><div style="${FONT(800,26)};color:${C.green};margin-top:8px">दुसरी लिफ्ट</div></div></div>`});
{const lT=T(103);sfx(lT,'pop_ui',.4);HOOKS.push(t=>{document.querySelectorAll('.l2').forEach(e=>e.style.transform=`scale(${t<lT?0:E.back2(clamp((t-lT)/.3))})`)})}

// step 3: her own side, a checklist that ticks on the spoken words
const CHK=[['डॉग लायसन्स',T(120)],['रेबीज लस · दरवर्षी',T(123)],['कॉमन एरियात पट्टा',T(127)],['घाण स्वतः साफ',T(132)]];
P({t0:T(114),t1:T(134)-.05,x:600,y:700,w:440,z:31,sfx:'paper_rustle',sfxv:.45,enter:'up',html:`<div style="background:#fff;border:4px solid ${OL};border-radius:14px;box-shadow:7px 7px 0 rgba(43,35,64,.35);overflow:hidden"><div style="background:${C.green};color:#fff;${FONT(800,30)};padding:10px 18px 4px">स्नेहाची बाजू</div><div style="padding:12px 18px 8px">${CHK.map(([s],i)=>`<div style="display:flex;align-items:center;gap:14px;margin:8px 0;${FONT(800,32)};color:${OL}"><span style="width:40px;height:40px;border:3.5px solid ${OL};border-radius:8px;display:inline-flex;align-items:center;justify-content:center;flex:none"><span class="ck${i}" style="color:${C.green};${FONT(800,32)};padding-top:4px;transform:scale(0)">✓</span></span>${s}</div>`).join('')}</div></div>`});
CHK.forEach(([,tt],i)=>sfx(tt,'pop_ui',.35));
HOOKS.push(t=>{CHK.forEach(([,tt],i)=>{const e=document.querySelector('.ck'+i);if(e)e.style.transform=`scale(${t<tt?0:E.back2(clamp((t-tt)/.25))})`})});

// payoff: notice off, secretary welcomes, into the lift, up; confetti at the 8th floor
PART({type:'confetti',t0:tTop,t1:tTop+.35,n:70,x:300,y:640,spread:620,burst:1,life:2.4,colors:[C.orange,C.red,C.green,C.blue,'#fff']});sfx(tTop,'chime_magic',.5);

// the other side: neighbours' worry; what a society can ask for, but no ban
P({t0:T(141),t1:T(158)-.05,x:620,y:560,w:420,z:31,sfx:'pop_ui',sfxv:.4,html:`<div style="text-align:center"><span style="display:inline-block;background:#fff;border:3.5px solid ${OL};border-radius:999px;padding:7px 24px 3px;${FONT(800,32)};color:${OL};white-space:nowrap">शेजाऱ्यांना भीती?</span></div>`});
OK('पट्टा',T(146),T(158)-.05,620,650);
OK('स्वच्छता',T(148),T(158)-.05,620,735);
OK('फिरवायच्या वेळा',T(154),T(158)-.05,620,820);
TAG('बंदी',T(158),T(161)-.05,620,700,T(159));
// moral: balance (society / pet owner)
P({t0:T(161),t1:T(164)-.05,x:620,y:700,w:420,z:31,sfx:'pop_ui',sfxv:.45,html:`<svg viewBox="0 0 420 300" width="100%"><path d="M210 40 V270" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M150 272 H270" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M60 70 H360" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><circle cx="210" cy="40" r="16" fill="${C.orange}" stroke="${OL}" stroke-width="5"/>
  <path d="M60 70 L20 160 M60 70 L100 160 M360 70 L320 160 M360 70 L400 160" stroke="${OL}" stroke-width="4"/><path d="M10 160 H110 Q60 200 10 160Z" fill="${C.blue}" stroke="${OL}" stroke-width="4"/><path d="M310 160 H410 Q360 200 310 160Z" fill="${C.green}" stroke="${OL}" stroke-width="4"/>
  <text x="60" y="230" text-anchor="middle" style="${FONT(800,30)}" fill="${OL}">सोसायटी</text><text x="360" y="230" text-anchor="middle" style="${FONT(800,30)}" fill="${OL}">पेट ओनर</text></svg>`});

// CTA: comment "हो" on the road
COMMENT_BOX(T(164),VOEND+.2,T(170),T(171),'हो',{x:470,y:1505,w:760});

// ---------- camera: calm push-ins ----------
const CK=[[0,1,540,900],[.4,1,540,900],[1.1,1.12,520,1150],[T(14)-.2,1.12,520,1150],[T(14)+.5,1,540,900],
 [T(22)-.1,1,540,900],[T(22)+.6,1.08,420,1100],[T(30)-.2,1.08,420,1100],[T(30)+.4,1,540,900],
 [T(114)-.1,1,540,900],[T(114)+.6,1.08,620,820],[T(134)-.3,1.08,620,820],[T(134)+.3,1,540,900],
 [tIn-.2,1,540,900],[tIn+.5,1.08,300,980],[tTop+.6,1.08,300,780],[tTop+1.4,1,540,900],[END,1,540,900]];
HOOKS.push(t=>{let a=CK[0],b=CK[CK.length-1];for(let i=1;i<CK.length;i++){if(t<=CK[i][0]){a=CK[i-1];b=CK[i];break}}
  const p=b[0]>a[0]?E.inout(clamp((t-a[0])/(b[0]-a[0]))):1;const s=lerp(a[1],b[1],p),fx=lerp(a[2],b[2],p),fy=lerp(a[3],b[3],p);
  const cam=document.getElementById('cam');cam.style.transformOrigin=`${fx}px ${fy}px`;cam.style.transform=`scale(${s})`;
  const bg=document.getElementById('bgs');bg.style.transform='none'});

// ---------- end card (same rhythm as reel_maintenance_kaka, SRS Dwell brand) ----------
const E0=VOEND;
HU({t0:E0,t1:END+1,x:540,y:960,w:1080,z:80,enter:'fade',din:.25,html:`<div style="width:1080px;height:1920px;background:${C.plum};position:relative"><div style="position:absolute;left:210px;top:920px;width:660px;height:660px;border-radius:50%;background:#493475"></div><div style="position:absolute;left:290px;top:1000px;width:500px;height:500px;border-radius:50%;background:#55407F"></div></div>`});
HU({t0:E0+.15,t1:END+1,x:540,y:330,w:900,z:82,enter:'up',din:.4,html:`<div style="text-align:center;color:#fff;${FONT(800,58)}">अशा माहितीसाठी</div>`});
HU({t0:E0+.35,t1:END+1,x:540,y:540,w:500,z:82,sfx:'pop_ui',sfxv:.5,html:`<div style="background:${C.ivory};border-radius:30px;padding:34px 44px;box-shadow:0 24px 50px rgba(0,0,0,.3)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
const PIL=(txt,col,x,t0)=>HU({t0,t1:END+1,x,y:790,w:240,z:83,sfx:'pop_ui',sfxv:.5,html:`<div style="text-align:center"><span class="pt" style="display:inline-block;background:${col};border:3.5px solid #fff;border-radius:999px;padding:10px 24px 5px;color:#fff;${FONT(800,34)};white-space:nowrap">${txt}</span></div>`});
const fol=PIL('Follow करा',C.red,290,E0+.9);PIL('Save करा',C.green,535,E0+1.3);PIL('Share करा','#2D6CD8',780,E0+1.7);
const tClick=E0+2.6;fol.fn=t=>({s:t>tClick-.05&&t<tClick+.15?.92:1,ry:t>tClick&&t<tClick+.3?Math.sin((t-tClick)/.3*Math.PI)*70:0});
fol.draw=t=>{const f=t>=tClick+.15;if(fol.f===f)return;fol.f=f;const s=fol.el.querySelector('.pt');s.innerHTML=f?'Following ✓':'Follow करा';s.style.background=f?'#efefef':C.red;s.style.color=f?OL:'#fff'};
HU({t0:tClick-.45,t1:END+1,x:350,y:860,w:80,z:85,html:CURSOR,enter:'up',din:.3,fn:t=>({s:t>tClick-.05&&t<tClick+.15?.85:1})});sfx(tClick,'click',.8);
HU({t0:E0+.5,t1:END+1,x:440,y:1250,w:330,z:83,enter:'up',din:.45,html:PAIR('h','up2','h','side',1)});
HU({t0:E0+.6,t1:END+1,x:690,y:1250,w:200,z:83,enter:'up',din:.45,html:SEC('h','up2')});
HU({t0:E0+1,t1:END+1,x:480,y:1650,w:760,z:83,enter:'fade',din:.4,html:`<div style="text-align:center;color:rgba(255,255,255,.72);${FONT(600,26)};line-height:1.35">उदाहरण कथा · माहितीसाठी, कायदेशीर सल्ला नाही<br>AWBI guidelines 26.02.2015 · BMC pet guidelines 2025</div>`});
}
