// reel_maintenance_kaka: flat cartoon "dollhouse cutaway" in the style of References/ref_maintenance_insta (our own drawing).
// One fixed set for the whole reel, caption card + step badge + "संदर्भ" pill stay outside the camera (#hud).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const C={navy:'#0B2545',red:'#E03131',blue:'#0077B6',green:'#12927F',orange:'#2EC4B6',brick:'#0077B6',cream:'#F4F8FC',mint:'#DDF4EF',slab:'#9FB3C8',road:'#5E6B7A',plum:'#0B2545',ivory:'#FBF6EA'};
const OL=C.navy, T=i=>WT[i];
const HUDP=()=>document.getElementById('hud');
function P(o){return A(Object.assign({float:0,enter:'pop',din:.35,exit:'fade',dout:.3,z:20},o))}
function HU(o){return P(Object.assign({parent:HUDP(),z:60},o))}
function SWAPS(o,list){o.draw=(t)=>{let h=list[0][1];for(const [tt,hh] of list)if(t>=tt)h=hh;if(h!==o.lastHtml){o.inner.innerHTML=h;o.lastHtml=h}};return o}
const FONT=(w,s)=>`font-family:M,P,sans-serif;font-weight:${w};font-size:${s}px`;

// ---------- characters (our own design: Gandhi-cap uncle in kurta + vest; treasurer in teal saree with glasses) ----------
function KAKA(ex='n',arm='down'){
  const S='#E9B48A',K='#F2E3B3',J='#8A5A3B',PJ='#F7F4EC';
  const sl=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${K}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/>`;
  const coin=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#F2B33D" stroke="${OL}" stroke-width="4"/><text x="${x}" y="${y+7}" style="${FONT(800,20)}" text-anchor="middle" fill="${OL}">₹</text>`;
  const ARMS={down:sl('M74 135 L60 212')+hd(58,220)+sl('M146 135 L160 212')+hd(162,220),
    fist:sl('M74 135 L60 212')+hd(58,220)+sl('M146 135 L178 92 L186 56')+hd(187,46),
    cross:sl('M74 135 L66 182 L140 184')+sl('M146 135 L154 178 L82 180')+hd(140,184)+hd(82,180),
    give:sl('M74 135 L60 212')+hd(58,220)+sl('M146 135 L172 186 L204 182')+hd(208,180)+coin(208,156),
    up2:sl('M74 135 L50 92 L44 58')+hd(43,48)+sl('M146 135 L170 92 L176 58')+hd(177,48)};
  const F={
    a:`<path d="M86 62 L104 71 M134 62 L116 71" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="79" r="4.5" fill="${OL}"/><circle cx="124" cy="79" r="4.5" fill="${OL}"/><path d="M97 113 Q110 101 123 113 Q110 119 97 113Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    s:`<path d="M87 67 L104 64 M116 61 L133 66" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M89 79 h14 M117 79 h14" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M101 111 Q114 115 125 105" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    w:`<path d="M87 69 L104 62 M133 69 L116 62" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="80" r="7.5" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="124" cy="80" r="7.5" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="97" cy="81" r="3.5" fill="${OL}"/><circle cx="125" cy="81" r="3.5" fill="${OL}"/><path d="M99 113 q5.5 -5 11 0 q5.5 5 11 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M158 46 q9 15 0 19 q-9 -4 0 -19Z" fill="#7CC4F0" stroke="${OL}" stroke-width="2.5"/>`,
    h:`<path d="M87 65 Q96 60 104 64 M116 64 Q124 60 133 65" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M89 81 q7 -9 14 0 M117 81 q7 -9 14 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="86" cy="94" r="7" fill="#F29C9C" opacity=".7"/><circle cx="134" cy="94" r="7" fill="#F29C9C" opacity=".7"/><path d="M97 106 Q110 124 123 106 Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    n:`<path d="M88 66 L104 66 M116 66 L132 66" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="79" r="4.5" fill="${OL}"/><circle cx="124" cy="79" r="4.5" fill="${OL}"/><path d="M101 110 Q110 114 119 110" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`};
  return `<svg viewBox="0 0 220 340" width="100%" style="overflow:visible">
  <rect x="80" y="236" width="26" height="84" rx="8" fill="${PJ}" stroke="${OL}" stroke-width="4"/><rect x="114" y="236" width="26" height="84" rx="8" fill="${PJ}" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="91" cy="326" rx="21" ry="9" fill="#7A4A2A" stroke="${OL}" stroke-width="4"/><ellipse cx="129" cy="326" rx="21" ry="9" fill="#7A4A2A" stroke="${OL}" stroke-width="4"/>
  <path d="M72 128 Q110 112 148 128 L161 250 Q110 262 59 250 Z" fill="${K}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M74 130 L101 122 L99 240 L65 241 Z" fill="${J}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M146 130 L119 122 L121 240 L155 241 Z" fill="${J}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="110" cy="150" r="3.5" fill="${OL}"/><circle cx="110" cy="176" r="3.5" fill="${OL}"/><circle cx="110" cy="202" r="3.5" fill="${OL}"/>
  <rect x="100" y="106" width="20" height="20" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <circle cx="70" cy="83" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/><circle cx="150" cy="83" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <circle cx="110" cy="80" r="40" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M73 68 q-5 11 1 22 M147 68 q5 11 -1 22" stroke="#B9B6BE" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M69 62 L151 62 L143 33 Q110 23 77 33 Z" fill="#FBFBF6" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M110 28 L110 60" stroke="#D5D1C6" stroke-width="3"/>
  ${F[ex]||F.n}
  <path d="M110 82 q7 8 0 13" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M92 100 Q110 89 128 100 Q119 106 110 101 Q101 106 92 100Z" fill="#9C9AA3" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
  ${ARMS[arm]||ARMS.down}</svg>`;
}
function TAI(ex='n'){
  const S='#C98B62',SA='#2F5DA8',PA='#FF7F6B',G='#F2B33D';
  const sl=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${SA}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  const F={
    w:`<path d="M95 80 L110 74 M145 80 L130 74" stroke="${OL}" stroke-width="4.5" stroke-linecap="round"/><circle cx="104" cy="96" r="4" fill="${OL}"/><circle cx="136" cy="96" r="4" fill="${OL}"/><ellipse cx="120" cy="120" rx="6" ry="7" fill="#7A2230" stroke="${OL}" stroke-width="3"/>`,
    n:`<path d="M95 78 L111 77 M129 77 L145 78" stroke="${OL}" stroke-width="4.5" stroke-linecap="round"/><circle cx="104" cy="96" r="4" fill="${OL}"/><circle cx="136" cy="96" r="4" fill="${OL}"/><path d="M110 118 Q120 124 130 118" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    c:`<path d="M95 77 Q103 73 111 76 M129 76 Q137 73 145 77" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="104" cy="96" r="4" fill="${OL}"/><circle cx="136" cy="96" r="4" fill="${OL}"/><path d="M107 115 Q120 127 133 115" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    h:`<path d="M95 76 Q103 71 111 75 M129 75 Q137 71 145 76" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M97 98 q7 -8 14 0 M129 98 q7 -8 14 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="96" cy="110" r="6" fill="#E88787" opacity=".7"/><circle cx="144" cy="110" r="6" fill="#E88787" opacity=".7"/><path d="M106 113 Q120 131 134 113 Z" fill="#7A2230" stroke="${OL}" stroke-width="3"/>`};
  return `<svg viewBox="0 0 240 260" width="100%" style="overflow:visible">
  <circle cx="120" cy="30" r="22" fill="${OL}"/><circle cx="108" cy="22" r="4" fill="#fff"/><circle cx="120" cy="16" r="4" fill="#fff"/><circle cx="132" cy="22" r="4" fill="#fff"/>
  <circle cx="120" cy="90" r="54" fill="${OL}"/>
  <path d="M50 262 Q52 162 120 150 Q188 162 190 262 Z" fill="${SA}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M72 164 Q112 150 152 160 L190 262 L138 262 Z" fill="${PA}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M80 170 Q114 158 148 166" stroke="${G}" stroke-width="7" fill="none"/>
  <rect x="108" y="128" width="24" height="26" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <path d="M100 150 Q120 170 140 150" stroke="${OL}" stroke-width="3" fill="none" stroke-dasharray="3 4"/>
  <circle cx="77" cy="98" r="9" fill="${S}" stroke="${OL}" stroke-width="3.5"/><circle cx="163" cy="98" r="9" fill="${S}" stroke="${OL}" stroke-width="3.5"/><circle cx="77" cy="111" r="4" fill="${G}"/><circle cx="163" cy="111" r="4" fill="${G}"/>
  <circle cx="120" cy="96" r="42" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M79 88 Q86 50 120 50 Q154 50 161 88 Q150 66 120 64 Q92 66 79 88Z" fill="${OL}"/>
  <circle cx="120" cy="76" r="4.5" fill="#D7263D"/>
  ${F[ex]||F.n}
  <circle cx="104" cy="96" r="13" fill="none" stroke="${OL}" stroke-width="3"/><circle cx="136" cy="96" r="13" fill="none" stroke="${OL}" stroke-width="3"/><path d="M117 96 h6" stroke="${OL}" stroke-width="3"/>
  ${sl('M70 175 L66 214 L92 222')}${sl('M170 175 L174 214 L148 222')}
  <circle cx="96" cy="222" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/><circle cx="144" cy="222" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/></svg>`;
}

// ---------- the set ----------
function SET_SVG(){
  let st='';for(let i=0;i<23;i++)st+=`<rect x="${92+i*40}" y="476" width="18" height="422" fill="#E6EEF6"/>`;
  let city='';[[0,1180],[40,1090],[1025,1120],[1050,1060],[150,370],[230,330],[330,390],[470,345],[560,385],[650,330],[720,375]].forEach(([x,y])=>city+=`<rect x="${x}" y="${y}" width="${x>1000||x<60?60:70}" height="${1400-y}" fill="#A9CFE8" opacity=".55"/>`);
  let cal='';for(let j=0;j<3;j++)for(let i=0;i<4;i++)cal+=`<rect id="cal${j*4+i}" x="${139+i*38}" y="${567+j*36}" width="30" height="28" rx="4" fill="#E8EEF4" stroke="${OL}" stroke-width="2.5"/>`;
  let dash='';for(let x=-20;x<1100;x+=130)dash+=`<rect x="${x}" y="1640" width="80" height="14" rx="7" fill="#FFFFFF"/>`;
  return `<svg viewBox="0 0 1080 1920" width="1080" height="1920">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE3F7"/><stop offset=".5" stop-color="#E6F4FD"/><stop offset="1" stop-color="#D3ECF6"/></linearGradient></defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  <circle cx="860" cy="250" r="125" fill="#FFFFFF" opacity=".55"/>
  <ellipse cx="190" cy="250" rx="90" ry="26" fill="#FFFFFF" opacity=".8"/><ellipse cx="250" cy="232" rx="60" ry="22" fill="#FFFFFF" opacity=".8"/>
  ${city}
  <rect x="842" y="374" width="118" height="64" rx="8" fill="#7FA7C9" stroke="${OL}" stroke-width="4"/><rect x="836" y="366" width="130" height="14" rx="6" fill="#5E88AE" stroke="${OL}" stroke-width="4"/>
  <rect x="104" y="418" width="10" height="24" fill="${OL}"/><rect x="276" y="418" width="10" height="24" fill="${OL}"/>
  <rect x="80" y="366" width="230" height="58" rx="12" fill="${C.ivory}" stroke="${OL}" stroke-width="4"/><image href="a/logo_gold.png" x="92" y="370" width="72" height="50"/><text x="172" y="408" style="${FONT(800,30)}" fill="${OL}">B विंग</text>
  <rect x="50" y="436" width="980" height="40" rx="10" fill="#005F92" stroke="${OL}" stroke-width="5"/>
  <rect x="60" y="460" width="960" height="914" rx="16" fill="${C.brick}" stroke="${OL}" stroke-width="5"/>
  <rect x="82" y="476" width="916" height="422" fill="${C.cream}"/>${st}
  <rect x="82" y="868" width="916" height="30" fill="#C9D6E3"/>
  <rect x="82" y="926" width="916" height="422" fill="${C.mint}"/><rect x="82" y="1318" width="916" height="30" fill="#BFE6DE"/>
  <!-- top floor: window, calendar, TV, sofa, table -->
  <rect x="800" y="520" width="160" height="190" rx="6" fill="#FFF3C4" stroke="${OL}" stroke-width="5"/><path d="M880 520 V710 M800 615 H960" stroke="${OL}" stroke-width="5"/><rect x="788" y="708" width="184" height="16" rx="5" fill="#C9D6E3" stroke="${OL}" stroke-width="4"/>
  <rect x="125" y="515" width="170" height="170" rx="10" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="125" y="515" width="170" height="42" rx="10" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text x="210" y="547" text-anchor="middle" style="${FONT(800,28)}" fill="#fff">2026</text>${cal}
  <rect x="330" y="545" width="150" height="96" rx="8" fill="#3E6FA8" stroke="${OL}" stroke-width="5"/><path d="M345 625 L385 585 L410 608 L430 590 L465 625 Z" fill="#9DD0F2"/><circle cx="445" cy="570" r="9" fill="#FCE9A6"/><rect x="398" y="641" width="14" height="18" fill="${OL}"/><rect x="378" y="657" width="54" height="8" rx="4" fill="${OL}"/>
  <rect x="112" y="768" width="290" height="74" rx="22" fill="#FF7F6B" stroke="${OL}" stroke-width="5"/><rect x="112" y="822" width="290" height="52" rx="14" fill="#F2665A" stroke="${OL}" stroke-width="5"/><rect x="92" y="790" width="44" height="90" rx="18" fill="#FF7F6B" stroke="${OL}" stroke-width="5"/><rect x="378" y="790" width="44" height="90" rx="18" fill="#FF7F6B" stroke="${OL}" stroke-width="5"/><ellipse cx="200" cy="810" rx="42" ry="20" fill="#F6C945" stroke="${OL}" stroke-width="4"/>
  <rect x="438" y="840" width="72" height="58" rx="6" fill="#8A5A3B" stroke="${OL}" stroke-width="4"/><rect x="458" y="816" width="28" height="26" rx="4" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M486 824 q10 2 0 12" stroke="${OL}" stroke-width="3.5" fill="none"/><path d="M466 806 q-6 -8 0 -16 M478 806 q-6 -8 0 -16" stroke="#9C8F86" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- slab + labels -->
  <rect x="70" y="898" width="940" height="28" rx="6" fill="${C.slab}" stroke="${OL}" stroke-width="4"/>
  <rect x="535" y="891" width="230" height="42" rx="21" fill="#0077B6" stroke="${OL}" stroke-width="3.5"/><text x="650" y="922" text-anchor="middle" style="${FONT(800,27)}" fill="#fff">काकांचं घर</text>
  <!-- ground floor: office -->
  <rect x="104" y="958" width="200" height="54" rx="10" fill="${C.green}" stroke="${OL}" stroke-width="4"/><text x="204" y="994" text-anchor="middle" style="${FONT(800,28)}" fill="#fff">कार्यालय</text>
  <rect x="104" y="1050" width="170" height="14" rx="4" fill="#8A5A3B" stroke="${OL}" stroke-width="3"/>
  <rect x="112" y="1018" width="20" height="32" fill="${C.red}" stroke="${OL}" stroke-width="2.5"/><rect x="134" y="1022" width="20" height="28" fill="${C.blue}" stroke="${OL}" stroke-width="2.5"/><rect x="156" y="1016" width="20" height="34" fill="${C.orange}" stroke="${OL}" stroke-width="2.5"/><rect x="178" y="1022" width="20" height="28" fill="${C.green}" stroke="${OL}" stroke-width="2.5"/>
  <rect x="104" y="1110" width="124" height="238" rx="6" fill="#B9BCC9" stroke="${OL}" stroke-width="4"/><path d="M104 1189 H228 M104 1268 H228" stroke="${OL}" stroke-width="4"/><rect x="146" y="1140" width="40" height="10" rx="5" fill="${OL}"/><rect x="146" y="1219" width="40" height="10" rx="5" fill="${OL}"/><rect x="146" y="1298" width="40" height="10" rx="5" fill="${OL}"/>
  <circle cx="700" cy="1000" r="32" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M700 1000 V978 M700 1000 L716 1008" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
  <rect x="800" y="960" width="160" height="170" rx="6" fill="#FFF3C4" stroke="${OL}" stroke-width="5"/><path d="M880 960 V1130 M800 1045 H960" stroke="${OL}" stroke-width="5"/>
  <path d="M905 1348 L915 1290 H965 L975 1348Z" fill="#C0643D" stroke="${OL}" stroke-width="4"/><path d="M940 1290 q-30 -40 -10 -70 M940 1290 q25 -45 15 -75 M940 1290 q-5 -50 0 -80" stroke="#2E8B57" stroke-width="10" fill="none" stroke-linecap="round"/>
  <rect x="70" y="1348" width="940" height="26" rx="6" fill="${C.slab}" stroke="${OL}" stroke-width="4"/>
  <!-- road -->
  <rect x="0" y="1372" width="1080" height="548" fill="${C.road}"/><rect x="0" y="1372" width="1080" height="40" fill="#8796A5"/>${dash}
  </svg>`;
}

function buildScenes(){
const END=68.6;window.END=END;
const VOEND=62.1;

// set (calendar months fill red while the bills pile up, green once he pays)
const set=P({t0:0,t1:END+1,x:540,y:960,w:1080,html:SET_SVG(),enter:'fade',din:.01,z:1});
set.draw=t=>{const n=t<T(18)?0:t<T(24)?Math.ceil(12*clamp((t-T(18))/(T(24)-T(18)))):12;const paid=t>=T(123);
  const k=paid?12:n;if(set.k===k+(paid?100:0))return;set.k=k+(paid?100:0);
  for(let i=0;i<12;i++){const r=set.el.querySelector('#cal'+i);r.setAttribute('fill',i<k?(paid?'#2EC4B6':'#E03131'):'#E8EEF4')}};
// office label on the base slab (in front of the desk)
P({t0:0,t1:END+1,x:520,y:1361,w:260,z:9,enter:'fade',din:.01,html:`<div style="background:${C.green};border:3.5px solid ${OL};border-radius:22px;padding:5px 0 3px;text-align:center;color:#fff;${FONT(800,27)}">सोसायटी ऑफिस</div>`});

// characters
const kaka=P({t0:0,t1:END+1,x:650,y:728,w:220,z:8,enter:'fade',din:.01,html:KAKA('a','fist'),fn:t=>({s:1+Math.sin(t*2.1)*.005})});
SWAPS(kaka,[[0,KAKA('a','fist')],[T(10),KAKA('s','cross')],[T(25),KAKA('w','give')],[T(35),KAKA('s','cross')],[T(102),KAKA('w','down')],[T(119),KAKA('w','give')],[T(122),KAKA('h','give')],[T(125),KAKA('n','down')],[T(137),KAKA('h','down')]]);
const tai=P({t0:0,t1:END+1,x:520,y:1108,w:240,z:6,enter:'fade',din:.01,html:TAI('w'),fn:t=>({s:1+Math.sin(t*1.8+1)*.005})});
SWAPS(tai,[[0,TAI('w')],[T(29),TAI('h')],[T(35),TAI('n')],[T(55),TAI('c')],[T(122),TAI('h')],[T(125),TAI('c')],[T(137),TAI('h')]]);
P({t0:0,t1:END+1,x:520,y:1262,w:460,z:7,enter:'fade',din:.01,html:`<svg viewBox="0 -30 460 180" width="100%">
  <rect x="26" y="-22" width="80" height="22" rx="3" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="34" y="-30" width="64" height="10" rx="3" fill="${C.blue}" stroke="${OL}" stroke-width="2.5"/>
  <rect x="356" y="-16" width="56" height="16" rx="4" fill="#6B6E7E" stroke="${OL}" stroke-width="3"/>
  <rect x="0" y="0" width="460" height="24" rx="6" fill="#A86A3C" stroke="${OL}" stroke-width="4"/><rect x="20" y="24" width="420" height="124" fill="#C98A4E" stroke="${OL}" stroke-width="4"/>
  <path d="M230 24 V148" stroke="${OL}" stroke-width="4"/><rect x="140" y="44" width="180" height="42" rx="7" fill="${OL}"/><text x="230" y="74" text-anchor="middle" style="${FONT(800,26)}" fill="#fff">खजिनदार</text></svg>`});

// ---------- caption card (outside the camera) ----------
const CAPS=[
 [0,9,'मेंटेनन्सचा एक r:रुपयाही देणार नाही! / जा, काय करायचं ते r:करा!'],
 [10,16,'b:बी b:विंगमधले b:काका committee ला असं म्हणाले.'],
 [17,24,'आणि पुढचे r:12 r:महिने एकही bill r:भरलं r:नाही.'],
 [25,34,'पण नंतर काही महिन्यांत, काकांनी g:स्वतःहून g:सगळी g:थकबाकी भरून टाकली.'],
 [35,39,'b:खजिनदार b:मेघाताईंनी / असं काय केलं?'],
 [40,49,'काकांचं r:पाणी r:तोडलं? नाही. / तो कायद्याने दिलेला वसुलीचा मार्ग नाही.'],
 [50,54,'मग r:भांडण केलं? तेही नाही.'],
 [55,59,'ताईंनी फक्त g:कायद्याचा g:रस्ता पकडला!'],
 [60,61,'b:पहिलं पाऊल',{title:1}],
 [62,67,'थकबाकीचा b:पूर्ण b:हिशोब, / आणि g:लेखी g:bill'],
 [68,78,'Bill मिळाल्यानंतर r:3 r:महिने पैसे भरले नाहीत, / तर सभासद r:थकबाकीदार ठरतो.'],
 [79,80,'b:दुसरं पाऊल',{title:1}],
 [81,97,'b:कलम@81 b:154B-29@82 / Registrar@86 कडे@87 g:फॉर्म@88 g:Y-6@89 मध्ये@91 अर्ज,@92 / आणि@93 r:₹100@94 कोर्ट@96 फी@97'],
 [98,99,'b:तिसरं पाऊल',{title:1}],
 [100,106,'Registrar काकांना r:notice पाठवून, / त्यांची b:बाजू b:ऐकतो.'],
 [107,118,'मग मिळतं g:वसुली g:प्रमाणपत्र, आणि ही थकबाकी / r:जमीन r:महसुलासारखी वसूल होऊ शकते.'],
 [119,124,'हे समजताच, काकांनी / g:सगळे g:पैसे g:भरले!'],
 [125,131,'तुम्हाला bill r:चुकीचं वाटतंय? / पैसे b:थांबवू b:नका.'],
 [132,136,'Committee ला g:लेखी g:हरकत द्या.'],
 [137,142,'वसुली r:पाणी r:तोडून नाही, / g:कायद्याने होते.'],
 [143,148,'तुमच्या society त b:असे b:काका आहेत?'],
 [149,160,'Comment मध्ये फक्त g:हो लिहा. / आणि हा video तुमच्या b:committee ला पाठवा.'],
];
const COL={r:[C.red,'#F5B0B0'],b:[C.blue,'#9CCDEA'],g:[C.green,'#9EDDD3']};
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
BADGE(1,T(60)-.05,T(79)-.05);BADGE(2,T(79)-.05,T(98)-.05);BADGE(3,T(98)-.05,T(119)-.05);
const REF=(txt,t0,t1)=>HU({t0,t1,x:540,y:352,w:900,z:61,sfx:'pop_ui',sfxv:.35,html:`<div style="text-align:center"><span style="display:inline-block;background:${OL};border:3.5px solid ${C.orange};border-radius:999px;padding:9px 30px 5px;white-space:nowrap;${FONT(800,32)};color:#fff"><span style="color:${C.orange}">संदर्भ:</span>&nbsp;&nbsp;${txt}</span></div>`});
REF('कलम 154B-1(11)',T(70),T(79)-.05);REF('कलम 154B-29 · Rule 106C-14',T(82),T(98)-.05);REF('कलम 154B-29(3)',T(114),T(119)-.05);
HU({t0:.3,t1:T(10)-.05,x:190,y:352,w:320,z:61,html:`<span style="display:inline-block;background:#E6FAF7;border:3px solid ${C.orange};border-radius:999px;padding:6px 22px 3px;${FONT(800,28)};color:${OL}">उदाहरण कथा</span>`});

// ---------- props on the set ----------
const PAPER=(title,col,body,o)=>P(Object.assign({w:300,z:30,sfx:'paper_rustle',sfxv:.5,html:`<div style="background:#fff;border:4px solid ${OL};border-radius:12px;box-shadow:7px 7px 0 rgba(11,37,69,.35);overflow:hidden"><div style="background:${col};color:#fff;${FONT(800,30)};padding:10px 16px 4px;white-space:nowrap">${title}</div><div style="padding:16px 18px">${body}</div></div>`},o));
const LINES=(n,extra='')=>Array.from({length:n},(_,i)=>`<div style="height:12px;border-radius:6px;background:#D9D5E3;margin:10px 0;width:${[92,78,86,64,88,70][i%6]}%"></div>`).join('')+extra;
const TAG=(txt,t0,t1,x,y,tX,o={})=>{const g=P(Object.assign({t0,t1,x,y,w:340,z:32,sfx:'pop_ui',sfxv:.45,html:`<div style="text-align:left"><span style="display:inline-flex;align-items:center;gap:14px;background:${OL};border-radius:16px;padding:10px 24px 6px 12px;box-shadow:5px 5px 0 rgba(11,37,69,.3);color:#fff;${FONT(800,36)};white-space:nowrap"><span class="ix" style="width:44px;height:44px;border-radius:50%;background:${C.red};border:3px solid #fff;display:inline-flex;align-items:center;justify-content:center;${FONT(800,30)};margin-top:-4px">✕</span>${txt}</span></div>`},o));
  g.draw=t=>{const p=clamp((t-tX)/.25);const ix=g.el.querySelector('.ix');ix.style.transform=`scale(${t<tX?0:E.back2(p)})`};if(tX<t1)sfx(tX,'pop_ui',.4);return g};

// hook: speech bubble
const bub=P({t0:.15,t1:T(10)-.05,x:405,y:600,w:330,z:34,sfx:'pop_ui',sfxv:.45,html:`<div style="position:relative"><div class="bt" style="background:#fff;border:4px solid ${OL};border-radius:24px;padding:16px 18px 10px;text-align:center;color:${C.red};${FONT(800,36)};line-height:1.25">एक रुपयाही<br>देणार नाही!</div><svg width="60" height="40" style="position:absolute;right:-44px;top:40px"><path d="M0 4 L58 18 L0 34" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><rect x="-4" y="8" width="8" height="22" fill="#fff"/></svg></div>`});
bub.draw=t=>{const h=t<T(5)?'एक रुपयाही<br>देणार नाही!':'जा, काय करायचं<br>ते करा!';if(bub.h!==h){bub.h=h;bub.el.querySelector('.bt').innerHTML=h}};
sfx(T(5),'pop_ui',.35);

// unpaid bills pile next to him + red counter under the house
const pile=P({t0:T(18),t1:T(123)+.4,x:525,y:858,w:84,z:9,enter:'fade',din:.2,html:`<svg viewBox="0 0 84 90" width="100%">${Array.from({length:12},(_,i)=>`<rect class="pb" x="${6+(i%2)*4}" y="${80-i*6.5}" width="70" height="9" rx="2" fill="#fff" stroke="${OL}" stroke-width="2.5"/>`).join('')}</svg>`});
pile.draw=t=>{const n=t<T(24)?Math.ceil(12*clamp((t-T(18))/(T(24)-T(18)))):12;if(pile.n===n)return;pile.n=n;pile.el.querySelectorAll('.pb').forEach((r,i)=>r.style.display=i<n?'':'none')};
const ctr=P({t0:T(18),t1:T(35)-.05,x:300,y:1428,w:420,z:12,sfx:'pop_ui',sfxv:.4,html:'<div class="ct" style="text-align:center"></div>'});
ctr.draw=t=>{const paid=t>=T(33);const n=Math.max(1,Math.ceil(12*clamp((t-T(18))/(T(24)-T(18)))));const h=paid?`थकबाकी: ₹0 ✓`:`थकबाकी: ${n} महिने`;
  if(ctr.h!==h){ctr.h=h;ctr.el.querySelector('.ct').innerHTML=`<span style="display:inline-block;background:${paid?C.green:C.red};border:3.5px solid ${OL};border-radius:999px;padding:8px 26px 4px;color:#fff;${FONT(800,34)};white-space:nowrap">${h}</span>`}};
sfx(T(19),'ticks',.25);
const ctr2=P({t0:T(123),t1:T(143),x:300,y:1428,w:420,z:12,sfx:'pop_ui',sfxv:.4,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.green};border:3.5px solid ${OL};border-radius:999px;padding:8px 26px 4px;color:#fff;${FONT(800,34)};white-space:nowrap">थकबाकी: ₹0 ✓</span></div>`});

// coins from his hand to the treasurer
const COINS=(t0,n=5)=>{for(let i=0;i<n;i++){const s=t0+i*.14;P({t0:s,t1:s+.95,x:740,y:740,w:44,z:36,din:.2,dout:.2,html:`<svg viewBox="0 0 40 40" width="100%"><circle cx="20" cy="20" r="17" fill="#F2B33D" stroke="${OL}" stroke-width="3.5"/><text x="20" y="28" text-anchor="middle" style="${FONT(800,22)}" fill="${OL}">₹</text></svg>`,
  moves:[{t:s+.1,dur:.7,x:470+i*22,y:1170,ease:'inout'}]})}sfx(t0+.1,'coins',.45)};
COINS(T(31));

// question tile
P({t0:T(36),t1:T(40)-.05,x:300,y:700,w:190,z:33,sfx:'chime_magic',sfxv:.45,html:`<div style="width:180px;height:180px;border-radius:30px;background:${OL};border:5px solid ${C.orange};box-shadow:7px 7px 0 rgba(11,37,69,.35);display:flex;align-items:center;justify-content:center;color:${C.orange};${FONT(800,130)};padding-top:18px;box-sizing:border-box">?</div>`});

// rejected ways: water cut, fight
TAG('पाणी बंद',T(41),T(55)-.05,300,590,T(43));
TAG('भांडण',T(51),T(55)-.05,300,680,T(53)+.05);
// the right road
P({t0:T(55),t1:T(60)-.05,x:300,y:690,w:380,z:33,sfx:'pop_ui',sfxv:.45,html:`<svg viewBox="0 0 380 300" width="100%"><rect x="176" y="40" width="22" height="258" rx="6" fill="#8A5A3B" stroke="${OL}" stroke-width="4"/>
  <rect x="20" y="40" width="200" height="66" rx="10" fill="#EEF3F8" stroke="${OL}" stroke-width="4"/><text x="120" y="86" text-anchor="middle" style="${FONT(800,34)}" fill="#8A8496">भांडण</text><path d="M40 52 L200 96 M200 52 L40 96" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/>
  <path d="M150 140 H330 L370 177 L330 214 H150 Z" fill="${C.green}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><text x="250" y="190" text-anchor="middle" style="${FONT(800,40)}" fill="#fff">कायदा</text></svg>`});

// step 1: full account + written bill; 3 months; defaulter tag
PAPER('थकबाकी bill',C.red,`<div style="display:flex;justify-content:space-between;${FONT(800,24)};color:${OL}"><span>महिने</span><span>12</span></div>`+LINES(4),{t0:T(62),t1:T(68)+.6,x:330,y:700,enter:'left',din:.55});
const m3=P({t0:T(69)+.1,t1:T(79)-.05,x:330,y:700,w:330,z:31,sfx:'pop_ui',sfxv:.45,html:`<div style="background:#fff;border:4px solid ${OL};border-radius:14px;box-shadow:7px 7px 0 rgba(11,37,69,.35);overflow:hidden"><div style="background:${C.red};color:#fff;text-align:center;${FONT(800,36)};padding:10px 0 4px">3 महिने</div><div style="display:flex;justify-content:center;gap:16px;padding:20px 0 22px">${[0,1,2].map(i=>`<div style="width:74px;height:74px;border:4px solid ${OL};border-radius:10px;background:#F2F7FB;display:flex;align-items:center;justify-content:center;color:${C.red};${FONT(800,58)};padding-top:8px;box-sizing:border-box"><span class="mx">✕</span></div>`).join('')}</div></div>`});
const mxT=[T(71),T(72),T(74)];m3.draw=t=>{m3.el.querySelectorAll('.mx').forEach((s,i)=>{s.style.transform=`scale(${t<mxT[i]?0:E.back2(clamp((t-mxT[i])/.25))})`})};mxT.forEach(x=>sfx(x,'pop_ui',.35));
P({t0:29.75,t1:T(122)+.3,x:440,y:507,w:300,z:30,enter:'stamp',din:.35,sfx:'stamp',sfxv:.3,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.red};border:4px solid ${OL};border-radius:14px;padding:7px 24px 3px;color:#fff;${FONT(800,36)};box-shadow:5px 5px 0 rgba(11,37,69,.3)">थकबाकीदार</span></div>`});

// step 2: Registrar office appears; Form Y-6 with ₹100 goes from the office desk to it
const REG=P({t0:T(86),t1:T(119)-.05,x:850,y:630,w:250,z:28,sfx:'pop_ui',sfxv:.45,html:`<svg viewBox="0 0 250 250" width="100%"><path d="M14 78 L125 14 L236 78 Z" fill="#9CC9E6" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><rect x="24" y="78" width="202" height="16" fill="#CFE6F4" stroke="${OL}" stroke-width="4"/>
  ${[44,88,132,176].map(x=>`<rect x="${x}" y="94" width="28" height="104" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('')}<rect x="14" y="198" width="222" height="18" fill="#CFE6F4" stroke="${OL}" stroke-width="4"/>
  <rect x="35" y="214" width="180" height="34" rx="17" fill="${OL}"/><text x="125" y="240" text-anchor="middle" style="${FONT(800,24)}" fill="#fff">Registrar</text></svg>`});
const y6=PAPER('फॉर्म Y-6',C.green,LINES(3,`<div class="fee" style="margin-top:6px;display:inline-block;background:${C.orange};border:3px solid ${OL};border-radius:999px;padding:4px 16px 0;${FONT(800,28)};color:${OL};transform:scale(0)">₹100 कोर्ट फी</div>`),{t0:T(88),t1:T(98)-.2,x:400,y:1080,w:280,dout:.25,moves:[{t:T(97)-.05,dur:.75,x:840,y:640,s:.35,ease:'inout'}]});
y6.draw=t=>{const f=y6.el.querySelector('.fee');f.style.transform=`scale(${t<T(94)?0:E.back2(clamp((t-T(94))/.3))})`};sfx(T(94),'pop_ui',.4);sfx(T(97),'swoosh',.3);

// step 3: notice to him, hearing, certificate, land revenue
PAPER('Registrar notice',C.blue,LINES(3),{t0:T(102)-.1,t1:T(107),x:850,y:640,w:280,moves:[{t:T(102),dur:.7,x:470,y:690,ease:'inout'}]});sfx(T(102),'swoosh',.3);
P({t0:T(105),t1:T(108)+.3,x:858,y:808,w:200,z:30,sfx:'pop_ui',sfxv:.4,html:`<div style="text-align:center"><span style="display:inline-block;background:#fff;border:3.5px solid ${OL};border-radius:999px;padding:6px 18px 2px;${FONT(800,28)};color:${OL};white-space:nowrap">⚖ सुनावणी</span></div>`});
const cert=PAPER('वसुली प्रमाणपत्र',C.green,LINES(3,`<div class="seal" style="position:absolute;right:16px;bottom:14px;width:86px;height:86px;border-radius:50%;border:5px solid ${C.red};color:${C.red};display:flex;align-items:center;justify-content:center;${FONT(800,46)};background:rgba(255,255,255,.85);transform:scale(0)">✓</div>`),{t0:T(109),t1:T(119)-.05,x:330,y:690,w:340,enter:'up'});
cert.el.firstChild.style.position='relative';
cert.draw=t=>{const s=cert.el.querySelector('.seal');s.style.transform=`scale(${t<T(110)+.2?0:lerp(2.2,1,E.out(clamp((t-T(110)-.2)/.3)))})`;s.style.opacity=t<T(110)+.2?0:1};sfx(T(110)+.2,'stamp',.3);
P({t0:T(114),t1:T(119)-.05,x:330,y:880,w:420,z:33,sfx:'pop_ui',sfxv:.4,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.red};border:3.5px solid ${OL};border-radius:999px;padding:7px 22px 3px;${FONT(800,30)};color:#fff;white-space:nowrap">= जमीन महसुलासारखी वसुली</span></div>`});

// payoff
COINS(T(122)-.1,6);
PART({type:'confetti',t0:T(123),t1:T(123)+.35,n:70,x:560,y:640,spread:760,burst:1,life:2.4,colors:[C.orange,C.red,C.green,C.blue,'#fff']});sfx(T(123),'chime_magic',.5);

// member's side: bill doubt, written objection to the committee
PAPER('bill',C.navy,LINES(3,`<div style="position:absolute;right:20px;top:58px;color:${C.red};${FONT(800,110)}">?</div>`),{t0:T(126),t1:T(132)-.05,x:330,y:700,w:280}).el.firstChild.style.position='relative';
PAPER('लेखी हरकत',C.green,LINES(3),{t0:T(134)-.1,t1:T(137)+.5,x:330,y:700,w:280,dout:.2,moves:[{t:T(136),dur:.7,x:470,y:1150,s:.45,ease:'inout'}]});sfx(T(136),'swoosh',.3);

// moral recap
TAG('पाणी बंद',T(138),T(143)-.05,300,600,T(139));
P({t0:T(141),t1:T(143)-.05,x:300,y:690,w:340,z:32,sfx:'pop_ui',sfxv:.45,html:`<div style="text-align:left"><span style="display:inline-flex;align-items:center;gap:14px;background:${C.green};border:3.5px solid ${OL};border-radius:16px;padding:10px 24px 6px 12px;color:#fff;${FONT(800,36)};white-space:nowrap"><span style="width:44px;height:44px;border-radius:50%;background:#fff;color:${C.green};display:inline-flex;align-items:center;justify-content:center;${FONT(800,30)};margin-top:-4px">✓</span>कायदा</span></div>`});

// CTA: comment "हो" on the road
COMMENT_BOX(T(143),VOEND+.2,T(151),T(153),'हो',{x:470,y:1505,w:760});

// ---------- camera: calm push-ins on the floor being talked about ----------
const CK=[[0,1,540,900],[.4,1,540,900],[1.1,1.12,650,700],[T(10)-.2,1.12,650,700],[T(10)+.5,1,540,900],[T(18)-.1,1,540,900],[T(18)+.6,1.08,320,700],[T(25)-.2,1.08,320,700],[T(25)+.4,1,540,900],
 [T(35)-.1,1,540,900],[T(35)+.6,1.12,520,1130],[T(40)-.2,1.12,520,1130],[T(40)+.4,1,540,900],[T(55)-.1,1,540,900],[T(55)+.6,1.1,520,1130],[T(60)-.3,1.1,520,1130],[T(60)+.3,1,540,900],
 [T(101)-.1,1,540,900],[T(101)+.6,1.1,620,720],[T(108)-.3,1.1,620,720],[T(108)+.3,1,540,900],[T(119)-.1,1,540,900],[T(119)+.6,1.1,600,800],[T(124)+.2,1.1,600,800],[T(124)+.8,1,540,900],[END,1,540,900]];
HOOKS.push(t=>{let a=CK[0],b=CK[CK.length-1];for(let i=1;i<CK.length;i++){if(t<=CK[i][0]){a=CK[i-1];b=CK[i];break}}
  const p=b[0]>a[0]?E.inout(clamp((t-a[0])/(b[0]-a[0]))):1;const s=lerp(a[1],b[1],p),fx=lerp(a[2],b[2],p),fy=lerp(a[3],b[3],p);
  const cam=document.getElementById('cam');cam.style.transformOrigin=`${fx}px ${fy}px`;cam.style.transform=`scale(${s})`;
  const bg=document.getElementById('bgs');bg.style.transform='none'});

// ---------- end card (reference rhythm, SRS Dwell brand) ----------
const E0=VOEND;
HU({t0:E0,t1:END+1,x:540,y:960,w:1080,z:80,enter:'fade',din:.25,html:`<div style="width:1080px;height:1920px;background:${C.plum};position:relative"><div style="position:absolute;left:210px;top:920px;width:660px;height:660px;border-radius:50%;background:#13375E"></div><div style="position:absolute;left:290px;top:1000px;width:500px;height:500px;border-radius:50%;background:#1B4A7A"></div></div>`});
HU({t0:E0+.15,t1:END+1,x:540,y:330,w:900,z:82,enter:'up',din:.4,html:`<div style="text-align:center;color:#fff;${FONT(800,58)}">अशा माहितीसाठी</div>`});
HU({t0:E0+.35,t1:END+1,x:540,y:540,w:500,z:82,sfx:'pop_ui',sfxv:.5,html:`<div style="background:${C.ivory};border-radius:30px;padding:34px 44px;box-shadow:0 24px 50px rgba(0,0,0,.3)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
const PIL=(txt,col,x,t0)=>HU({t0,t1:END+1,x,y:790,w:240,z:83,sfx:'pop_ui',sfxv:.5,html:`<div style="text-align:center"><span class="pt" style="display:inline-block;background:${col};border:3.5px solid #fff;border-radius:999px;padding:10px 24px 5px;color:#fff;${FONT(800,34)};white-space:nowrap">${txt}</span></div>`});
const fol=PIL('Follow करा',C.red,290,E0+.9);PIL('Save करा',C.green,535,E0+1.3);PIL('Share करा','#0077B6',780,E0+1.7);
const tClick=E0+2.6;fol.fn=t=>({s:t>tClick-.05&&t<tClick+.15?.92:1,ry:t>tClick&&t<tClick+.3?Math.sin((t-tClick)/.3*Math.PI)*70:0});
fol.draw=t=>{const f=t>=tClick+.15;if(fol.f===f)return;fol.f=f;const s=fol.el.querySelector('.pt');s.innerHTML=f?'Following ✓':'Follow करा';s.style.background=f?'#efefef':C.red;s.style.color=f?OL:'#fff'};
HU({t0:tClick-.45,t1:END+1,x:350,y:860,w:80,z:85,html:CURSOR,enter:'up',din:.3,fn:t=>({s:t>tClick-.05&&t<tClick+.15?.85:1})});sfx(tClick,'click',.8);
HU({t0:E0+.5,t1:END+1,x:430,y:1240,w:270,z:83,enter:'up',din:.45,html:TAI('h')});
HU({t0:E0+.6,t1:END+1,x:665,y:1260,w:230,z:83,enter:'up',din:.45,html:KAKA('h','up2')});
HU({t0:E0+1,t1:END+1,x:480,y:1650,w:760,z:83,enter:'fade',din:.4,html:`<div style="text-align:center;color:rgba(255,255,255,.72);${FONT(600,26)};line-height:1.35">उदाहरण कथा · माहितीसाठी, कायदेशीर सल्ला नाही<br>MCS Act 154B-1(11), 154B-29 · Rule 106C-14 (2026)</div>`});
}
