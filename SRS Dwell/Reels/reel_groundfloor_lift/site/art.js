// reel_groundfloor_lift art: set, characters, props (shared by sb/storyboard and site/scenes.js)
// Design size 1080x1920. Look: look.md ("Society morning"). LOGO is set by the page that loads this file.
const C={navy:'#2B2340',red:'#D7263D',blue:'#1F5FBF',green:'#1E8E4E',orange:'#F2A33A',teal:'#2F6F73',cream:'#F6EBD9',peach:'#F8DCC8',
  butter:'#FFF1C9',mint:'#E2ECD8',glass:'#DDE6EE',rail:'#7D8B99',gold:'#F2B33D',slab:'#8E8CA8',grass:'#8CC084',pot:'#C2703D',
  road:'#6F6A73',plum:'#26193F',ivory:'#FBF6EA',skyT:'#CFE7F3',skyB:'#FBEFD9',purple:'#4B3B8F',dgreen:'#1E7A4C',card:'#FAFAF0'};
const OL=C.navy;
const FONT=(w,s)=>`font-family:M,sans-serif;font-weight:${w};font-size:${s}px`;
// floor bands [top, bottom] of the wall; slab sits under each band
const FL={3:[466,606],2:[620,760],1:[774,914],0:[928,1586]};
const G0=FL[0][0],G1=FL[0][1];
const CAR_Y=f=>FL[f][1]-6-128;

function WIN(x,y,lit,who){
  let s=`<rect x="${x}" y="${y}" width="120" height="100" rx="8" fill="${lit?'#FFE9A8':'#BFE0EE'}" stroke="${OL}" stroke-width="5"/>`;
  if(who){const cx=x+60,hy=y+48;
    s+=`<path d="M${cx-28} ${y+100} Q${cx-28} ${y+64} ${cx} ${y+64} Q${cx+28} ${y+64} ${cx+28} ${y+100}Z" fill="#5B5470"/><circle cx="${cx}" cy="${y+44}" r="16" fill="#5B5470"/>`;
    if(who==='up')s+=`<path d="M${cx+20} ${y+78} L${cx+40} ${y+26}" stroke="#5B5470" stroke-width="13" stroke-linecap="round"/><circle cx="${cx+41}" cy="${y+20}" r="9" fill="#5B5470"/>`;}
  s+=`<path d="M${x+60} ${y+4} V${y+96} M${x+4} ${y+50} H${x+116}" stroke="${OL}" stroke-width="4" opacity=".55"/>`;
  return s;
}

// o: {car:0-3, glow:[floors], hands:true, carNew:true}
function SET_SVG(o={}){
  const car=o.car===null?null:(o.car??0), glow=o.glow||[];
  let s=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;overflow:visible">
  <defs><linearGradient id="gfsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.skyT}"/><stop offset=".7" stop-color="${C.skyB}"/></linearGradient></defs>
  <rect x="-400" width="2300" height="1920" fill="url(#gfsky)"/>
  <circle cx="560" cy="300" r="120" fill="#FFF7E2" opacity=".85"/>
  <g fill="#FFFFFF" opacity=".8"><ellipse cx="900" cy="250" rx="90" ry="26"/><ellipse cx="860" cy="232" rx="50" ry="26"/><ellipse cx="170" cy="330" rx="80" ry="22"/><ellipse cx="205" cy="314" rx="44" ry="22"/></g>
  <rect x="-400" y="1600" width="2300" height="40" fill="${C.grass}"/>
  <rect x="-400" y="1640" width="2300" height="32" fill="#B9B4BE"/>
  <rect x="-400" y="1672" width="2300" height="248" fill="${C.road}"/>
  ${Array.from({length:17},(_,i)=>`<rect x="${i*130-370}" y="1860" width="74" height="12" rx="6" fill="#fff"/>`).join('')}
  <!-- roof: tank left, sign right -->
  <rect x="120" y="372" width="130" height="58" rx="10" fill="#9FC3D6" stroke="${OL}" stroke-width="5"/><rect x="132" y="360" width="106" height="16" rx="6" fill="#7FA9BF" stroke="${OL}" stroke-width="4"/>
  <rect x="150" y="430" width="10" height="6" fill="${OL}"/><rect x="210" y="430" width="10" height="6" fill="${OL}"/>
  <rect x="770" y="368" width="230" height="62" rx="14" fill="${C.ivory}" stroke="${OL}" stroke-width="5"/>
  ${typeof LOGO!=='undefined'&&LOGO?`<image href="${LOGO}" x="780" y="374" width="50" height="50"/>`:''}
  <text x="915" y="412" text-anchor="middle" style="${FONT(800,34)}" fill="${OL}">C विंग</text>
  <!-- frame -->
  <rect x="70" y="430" width="940" height="1170" rx="24" fill="${C.teal}" stroke="${OL}" stroke-width="6"/>`;
  const wall={3:C.cream,2:C.peach,1:C.cream};
  for(const f of [3,2,1]){const [a,b]=FL[f];
    s+=`<rect x="88" y="${a}" width="904" height="${b-a}" fill="${wall[f]}"/>`;
    s+=Array.from({length:22},(_,i)=>`<rect x="${100+i*41}" y="${a}" width="2" height="${b-a}" fill="#000" opacity=".035"/>`).join('');
    if(glow.includes(f))s+=`<rect x="88" y="${a}" width="904" height="${b-a}" fill="#FFD98A" opacity=".5"/>`;
    const who=o.hands?'up':(o.people?'n':null);
    s+=WIN(130,a+20,glow.includes(f))+WIN(300,a+20,glow.includes(f),f!==2?who:null)+WIN(660,a+20,glow.includes(f),f!==1?who:null)+WIN(830,a+20,glow.includes(f));
    s+=`<rect x="88" y="${b}" width="904" height="14" fill="${C.slab}"/><text x="452" y="${a+34}" text-anchor="end" style="${FONT(800,26)}" fill="${OL}" opacity=".45">${f}</text>`;
  }
  // ground floor rooms
  const [g0,g1]=FL[0];
  s+=`<rect x="88" y="${g0}" width="382" height="${g1-g0}" fill="${C.butter}"/><rect x="610" y="${g0}" width="382" height="${g1-g0}" fill="${C.mint}"/>`;
  if(glow.includes(0))s+=`<rect x="88" y="${g0}" width="904" height="${g1-g0}" fill="#FFD98A" opacity=".45"/>`;
  s+=`<rect x="88" y="${g1}" width="904" height="14" fill="${C.slab}"/>`;
  // kaku's home: window + tulsi, calendar, armchair, tea stool
  s+=`<rect x="112" y="${G0+80}" width="170" height="150" rx="8" fill="#BFE0EE" stroke="${OL}" stroke-width="5"/><path d="M197 ${G0+84} V${G0+226} M116 ${G0+155} H278" stroke="${OL}" stroke-width="4" opacity=".55"/>
  <rect x="102" y="${G0+230}" width="190" height="14" rx="4" fill="#B07A4F" stroke="${OL}" stroke-width="4"/>
  <g transform="translate(14 ${G0-1014})"><path d="M164 1244 L170 1214 L198 1214 L204 1244Z" fill="${C.pot}" stroke="${OL}" stroke-width="4"/>
  <path d="M184 1214 C170 1190 172 1176 184 1166 C196 1176 198 1190 184 1214Z M184 1214 C160 1206 156 1194 160 1184 C174 1188 182 1198 184 1214Z M184 1214 C208 1206 212 1194 208 1184 C194 1188 186 1198 184 1214Z" fill="${C.green}" stroke="${OL}" stroke-width="3"/></g>
  <g transform="translate(0 ${G0+70-1104})"><rect x="352" y="1104" width="96" height="104" rx="6" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="352" y="1104" width="96" height="26" rx="6" fill="${C.red}" stroke="${OL}" stroke-width="4"/>
  ${Array.from({length:12},(_,i)=>`<rect x="${362+(i%3)*28}" y="${1140+Math.floor(i/3)*16}" width="18" height="10" rx="2" fill="#D9D5E3"/>`).join('')}</g>
  <path d="M96 ${G1} V${G1-128} Q96 ${G1-156} 126 ${G1-156} H206 Q236 ${G1-156} 236 ${G1-128} V${G1}" fill="#C2703D" stroke="${OL}" stroke-width="5"/><rect x="86" y="${G1-92}" width="160" height="48" rx="14" fill="#D98A55" stroke="${OL}" stroke-width="5"/>
  <rect x="396" y="${G1-56}" width="64" height="12" rx="3" fill="#B07A4F" stroke="${OL}" stroke-width="4"/><path d="M406 ${G1-44} V${G1} M450 ${G1-44} V${G1}" stroke="${OL}" stroke-width="5"/>
  <path d="M416 ${G1-84} h26 v16 q0 10 -13 10 q-13 0 -13 -10z" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M423 ${G1-92} q-4 -8 2 -14 M434 ${G1-92} q-4 -8 2 -14" stroke="${C.rail}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  // office: notice board, shelf (decor); desk is drawn over Rane by DESK()
  s+=`<g transform="translate(0 ${G0+70-1110})"><rect x="636" y="1110" width="170" height="110" rx="6" fill="#D9A86C" stroke="${OL}" stroke-width="5"/>
  <rect x="650" y="1124" width="48" height="38" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="708" y="1122" width="44" height="50" fill="#FFF3B0" stroke="${OL}" stroke-width="2.5"/><rect x="762" y="1128" width="30" height="34" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="660" y="1176" width="70" height="32" fill="#DDEBF7" stroke="${OL}" stroke-width="2.5"/></g>
  <rect x="880" y="${G0+60}" width="96" height="${G1-G0-60}" rx="6" fill="#B07A4F" stroke="${OL}" stroke-width="5"/>
  ${[0,1,2,3,4].map(k=>{const y=G0+150+k*100;return `<rect x="886" y="${y}" width="84" height="8" fill="${OL}"/>`+[[892,'#D7263D'],[912,'#1F5FBF'],[932,'#1E8E4E']].map(([x,c],j)=>`<rect x="${x}" y="${y-44+(j%2)*6}" width="16" height="${44-(j%2)*6}" fill="${(k+j)%2?c:'#F2A33A'}" stroke="${OL}" stroke-width="2.5"/>`).join('')}).join('')}`;
  // lift shaft + car
  s+=`<rect x="470" y="466" width="140" height="1120" fill="${C.glass}" stroke="${OL}" stroke-width="5"/>
  <path d="M488 466 V1586 M592 466 V1586" stroke="${C.rail}" stroke-width="6"/>
  ${[3,2,1,0].map(f=>`<rect x="470" y="${FL[f][1]}" width="140" height="14" fill="${C.slab}" opacity=".6"/>`).join('')}
  ${car===null?'':`<path d="M540 466 V${CAR_Y(car)}" stroke="${OL}" stroke-width="3"/><g transform="translate(478 ${CAR_Y(car)})">${CAR_INNER(o.carNew)}</g>`}`;
  s+=`</svg>`;
  return s;
}
const CAR_INNER=(nw)=>`<rect width="124" height="128" rx="10" fill="${C.gold}" stroke="${OL}" stroke-width="5"/>
  <rect x="14" y="30" width="96" height="88" rx="4" fill="#F7CF73" stroke="${OL}" stroke-width="4"/><path d="M62 30 V118" stroke="${OL}" stroke-width="4"/>
  <rect x="30" y="7" width="64" height="18" rx="5" fill="${OL}"/><text x="62" y="23" text-anchor="middle" style="${FONT(800,15)}" fill="${C.gold}">LIFT</text>
  ${nw?`<path d="M-16 20 l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6z M130 96 l5 -11 l5 11 l11 5 l-11 5 l-5 11 l-5 -11 l-11 -5z" fill="#fff" stroke="${OL}" stroke-width="2.5"/>`:''}`;
// desk in front of Rane (drawn after him)
const DESK=()=>`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;pointer-events:none">
  <rect x="612" y="${G1-124}" width="250" height="24" rx="6" fill="#C48B5C" stroke="${OL}" stroke-width="5"/><rect x="624" y="${G1-100}" width="226" height="100" fill="#B07A4F" stroke="${OL}" stroke-width="5"/>
  <rect x="644" y="${G1-80}" width="86" height="14" rx="4" fill="#8A5A3B"/><rect x="746" y="${G1-80}" width="86" height="14" rx="4" fill="#8A5A3B"/>
  <rect x="790" y="${G1-160}" width="56" height="36" fill="#DDEBF7" stroke="${OL}" stroke-width="3"/><rect x="784" y="${G1-146}" width="64" height="22" fill="#FFF3B0" stroke="${OL}" stroke-width="3"/></svg>`;

// ---------- characters (viewBox 220x340, feet at y ~334) ----------
function KAKU(ex='n',arm='down'){
  const S='#D9A27E',K='#8E2A35',SA='#3E9B6A',SD='#2E7D55',H='#C9C6CF',HD='#9C99A6',G=C.gold;
  const sl=d=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${K}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/>`;
  const bill=(x,y)=>`<rect x="${x-26}" y="${y-36}" width="52" height="66" rx="4" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M${x-16} ${y-20} h32 M${x-16} ${y-8} h32 M${x-16} ${y+4} h20" stroke="#B9B6BE" stroke-width="4" stroke-linecap="round"/>`;
  const coin=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="${G}" stroke="${OL}" stroke-width="4"/><text x="${x}" y="${y+7}" style="${FONT(800,20)}" text-anchor="middle" fill="${OL}">₹</text>`;
  const ARMS={down:sl('M74 135 L62 210')+hd(60,218)+sl('M146 135 L158 210')+hd(160,218),
    bill:sl('M74 135 L62 210')+hd(60,218)+sl('M146 135 L176 178 L196 160')+bill(204,150)+hd(198,162),
    pointR:sl('M74 135 L62 210')+hd(60,218)+sl('M146 135 L186 124 L216 112')+hd(220,110),
    up:sl('M74 135 L62 210')+hd(60,218)+sl('M146 135 L170 92 L176 56')+hd(177,46),
    give:sl('M74 135 L62 210')+hd(60,218)+sl('M146 135 L172 186 L204 182')+hd(208,180)+coin(208,156),
    cross:sl('M74 135 L66 182 L140 184')+sl('M146 135 L154 178 L82 180')+hd(140,184)+hd(82,180),
    cheek:sl('M74 135 L62 210')+hd(60,218)+sl('M146 135 L164 160 L140 104')+hd(138,100)};
  const F={
    a:`<path d="M84 64 L104 72 M136 64 L116 72" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="84" r="4.5" fill="${OL}"/><circle cx="124" cy="84" r="4.5" fill="${OL}"/><path d="M98 114 Q110 103 122 114 Q110 120 98 114Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    s:`<path d="M86 70 L104 67 M116 64 L134 69" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M90 84 h12 M118 84 h12" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M101 112 Q114 116 124 106" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    w:`<path d="M86 72 L104 64 M134 72 L116 64" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="85" r="6" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="124" cy="85" r="6" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="97" cy="86" r="3" fill="${OL}"/><circle cx="125" cy="86" r="3" fill="${OL}"/><path d="M100 115 q5 -5 10 0 q5 5 10 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M158 50 q9 15 0 19 q-9 -4 0 -19Z" fill="#7CC4F0" stroke="${OL}" stroke-width="2.5"/>`,
    h:`<path d="M86 68 Q95 63 104 67 M116 67 Q125 63 134 68" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 86 q6 -8 12 0 M118 86 q6 -8 12 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="84" cy="100" r="7" fill="#F29C9C" opacity=".7"/><circle cx="136" cy="100" r="7" fill="#F29C9C" opacity=".7"/><path d="M98 108 Q110 124 122 108 Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    n:`<path d="M87 69 L104 69 M116 69 L133 69" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="84" r="4.5" fill="${OL}"/><circle cx="124" cy="84" r="4.5" fill="${OL}"/><path d="M101 112 Q110 116 119 112" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`};
  return `<svg viewBox="0 0 220 340" width="100%" style="overflow:visible">
  <ellipse cx="88" cy="330" rx="20" ry="8" fill="#7A4A2A" stroke="${OL}" stroke-width="4"/><ellipse cx="132" cy="330" rx="20" ry="8" fill="#7A4A2A" stroke="${OL}" stroke-width="4"/>
  <path d="M64 196 L156 196 L172 322 Q110 334 48 322 Z" fill="${SA}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M52 310 Q110 322 168 310" stroke="${G}" stroke-width="8" fill="none"/>
  <path d="M72 128 Q110 112 148 128 L156 212 Q110 222 64 212 Z" fill="${K}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M86 122 L106 118 L152 252 L128 262 Z" fill="${SD}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M92 124 L136 258" stroke="${G}" stroke-width="4"/>
  <rect x="100" y="106" width="20" height="18" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <circle cx="110" cy="80" r="43" fill="${H}" stroke="${OL}" stroke-width="4"/>
  <circle cx="110" cy="32" r="17" fill="${H}" stroke="${OL}" stroke-width="4"/><path d="M98 30 q12 -8 24 0" stroke="${HD}" stroke-width="3" fill="none"/>
  <circle cx="110" cy="84" r="37" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M73 78 Q76 46 110 44 Q144 46 147 78 Q134 60 110 60 Q86 60 73 78Z" fill="${H}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M110 46 V60" stroke="${HD}" stroke-width="3"/>
  <circle cx="110" cy="66" r="3.5" fill="${C.red}"/>
  ${F[ex]||F.n}
  <circle cx="96" cy="84" r="12.5" fill="#fff" fill-opacity=".18" stroke="${OL}" stroke-width="3.5"/><circle cx="124" cy="84" r="12.5" fill="#fff" fill-opacity=".18" stroke="${OL}" stroke-width="3.5"/><path d="M108.5 84 h3" stroke="${OL}" stroke-width="3.5"/>
  <path d="M110 92 q6 6 0 10" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${ARMS[arm]||ARMS.down}</svg>`;
}

function RANE(ex='n',arm='down'){
  const S='#C98B62',SH='#A9CBEA',TR='#3B3A55',HR='#2B2340',GR='#9C9AA3';
  const ar=(sleeve,fore)=>`<path d="${sleeve}" fill="none" stroke="${OL}" stroke-width="32" stroke-linecap="round"/><path d="${sleeve}" fill="none" stroke="${SH}" stroke-width="23" stroke-linecap="round"/><path d="${fore}" fill="none" stroke="${OL}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="${fore}" fill="none" stroke="${S}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/>`;
  const book=`<g transform="translate(58 150)"><path d="M0 8 Q26 0 52 8 V78 Q26 70 0 78Z" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M52 8 Q78 0 104 8 V78 Q78 70 52 78Z" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M10 24 h32 M10 36 h32 M10 48 h24 M62 24 h32 M62 36 h32 M62 48 h28" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/></g>`;
  const ARMS={down:ar('M74 134 L70 160','M70 160 L62 212')+hd(60,218)+ar('M146 134 L150 160','M150 160 L158 212')+hd(160,218),
    explain:ar('M74 134 L70 160','M70 160 L62 212')+hd(60,218)+ar('M146 134 L162 152','M162 152 L184 112 L188 90')+`<ellipse cx="189" cy="80" rx="13" ry="16" fill="${S}" stroke="${OL}" stroke-width="4"/>`,
    book:ar('M74 134 L68 158','M68 158 L64 196')+ar('M146 134 L152 158','M152 158 L156 196')+book+hd(62,206)+hd(158,206),
    point:ar('M74 134 L70 160','M70 160 L62 212')+hd(60,218)+ar('M146 134 L168 126','M168 126 L200 100 L214 78')+hd(216,72),
    clap:ar('M74 134 L72 160','M72 160 L104 182')+ar('M146 134 L148 160','M148 160 L116 182')+hd(104,184)+hd(116,184)};
  const F={
    n:`<path d="M88 64 L104 64 M116 64 L132 64" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="78" r="4.5" fill="${OL}"/><circle cx="124" cy="78" r="4.5" fill="${OL}"/><path d="M102 114 Q110 117 118 114" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    h:`<path d="M87 63 Q96 58 104 62 M116 62 Q124 58 133 63" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M89 80 q7 -9 14 0 M117 80 q7 -9 14 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M98 110 Q110 126 122 110 Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    e:`<path d="M87 60 Q96 54 104 58 M116 58 Q124 54 133 60" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="78" r="4.5" fill="${OL}"/><circle cx="124" cy="78" r="4.5" fill="${OL}"/><ellipse cx="110" cy="114" rx="8" ry="6" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`,
    w:`<path d="M87 66 L104 60 M133 66 L116 60" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="78" r="4.5" fill="${OL}"/><circle cx="124" cy="78" r="4.5" fill="${OL}"/><path d="M101 116 q4.5 -4 9 0 q4.5 4 9 0" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`};
  return `<svg viewBox="0 0 220 340" width="100%" style="overflow:visible">
  <rect x="80" y="236" width="27" height="86" rx="6" fill="${TR}" stroke="${OL}" stroke-width="4"/><rect x="113" y="236" width="27" height="86" rx="6" fill="${TR}" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="91" cy="328" rx="22" ry="9" fill="#1E1B2E" stroke="${OL}" stroke-width="4"/><ellipse cx="129" cy="328" rx="22" ry="9" fill="#1E1B2E" stroke="${OL}" stroke-width="4"/>
  <path d="M72 128 Q110 112 148 128 L156 246 Q110 256 64 246 Z" fill="${SH}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M96 118 L110 142 L124 118" fill="#DDEBF7" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="110" cy="166" r="3.5" fill="${OL}"/><circle cx="110" cy="192" r="3.5" fill="${OL}"/><circle cx="110" cy="218" r="3.5" fill="${OL}"/>
  <rect x="122" y="150" width="22" height="22" rx="3" fill="#97BCE0" stroke="${OL}" stroke-width="3"/><path d="M130 142 V160" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>
  <path d="M64 246 Q110 256 156 246" stroke="#5B5470" stroke-width="8" fill="none"/>
  <rect x="100" y="104" width="20" height="18" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <circle cx="70" cy="80" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/><circle cx="150" cy="80" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <circle cx="110" cy="78" r="40" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M71 70 Q70 36 110 34 Q150 36 149 70 Q140 52 120 50 Q96 48 84 56 Q76 62 71 70Z" fill="${HR}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M73 64 q-3 10 1 18 M147 64 q3 10 -1 18" stroke="${GR}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${F[ex]||F.n}
  <rect x="83" y="68" width="26" height="20" rx="5" fill="#fff" fill-opacity=".18" stroke="${OL}" stroke-width="3.5"/><rect x="111" y="68" width="26" height="20" rx="5" fill="#fff" fill-opacity=".18" stroke="${OL}" stroke-width="3.5"/>
  <path d="M110 84 q6 7 0 12" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M92 104 Q110 94 128 104 Q119 110 110 105 Q101 110 92 104Z" fill="${HR}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  ${ARMS[arm]||ARMS.down}</svg>`;
}

// ---------- props (HTML strings) ----------
const SHADOW=`box-shadow:7px 7px 0 ${OL}`;
const TAG=(txt,bg,fg='#fff',size=40)=>`<div style="display:inline-block;background:${bg};color:${fg};border:5px solid ${OL};border-radius:999px;padding:6px 26px 10px;${FONT(800,size)};white-space:nowrap;${SHADOW}">${txt}</div>`;
const XMARK=(s=96)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}"><circle cx="50" cy="50" r="44" fill="${C.red}" stroke="${OL}" stroke-width="6"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>`;
const TICK=(s=96)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}"><circle cx="50" cy="50" r="44" fill="${C.green}" stroke="${OL}" stroke-width="6"/><path d="M28 52 L44 68 L72 34" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const COIN=(s=56)=>`<svg viewBox="0 0 60 60" width="${s}" height="${s}"><circle cx="30" cy="30" r="25" fill="${C.gold}" stroke="${OL}" stroke-width="5"/><text x="30" y="40" text-anchor="middle" style="${FONT(800,28)}" fill="${OL}">₹</text></svg>`;
const STACK=(n=3,w=84)=>`<svg viewBox="0 0 84 ${20+n*16}" width="${w}">${Array.from({length:n},(_,i)=>{const y=(n-1-i)*16+4;return `<ellipse cx="42" cy="${y+16}" rx="36" ry="11" fill="#D99A1F" stroke="${OL}" stroke-width="4"/><ellipse cx="42" cy="${y+10}" rx="36" ry="11" fill="${C.gold}" stroke="${OL}" stroke-width="4"/>`}).join('')}</svg>`;
const QTILE=()=>`<div style="width:190px;height:190px;border-radius:34px;background:${C.gold};border:7px solid ${OL};${SHADOW};display:flex;align-items:center;justify-content:center;${FONT(800,150)};color:${OL};line-height:1">?</div>`;
const CHIP=(txt,col)=>`<div style="display:inline-block;background:#fff;color:${col};border:5px solid ${col};border-radius:16px;padding:4px 18px 8px;${FONT(800,36)};white-space:nowrap;${SHADOW}">${txt}</div>`;
const LINES=(n,w=[90,80,60])=>Array.from({length:n},(_,i)=>`<div style="height:12px;border-radius:6px;background:#D9D5E3;margin:12px 0;width:${w[i%w.length]}%"></div>`).join('');
const PAPER=(title,col,body,w=330)=>`<div style="width:${w}px;background:#fff;border:6px solid ${OL};border-radius:14px;${SHADOW};overflow:hidden"><div style="background:${col};color:#fff;${FONT(800,34)};padding:8px 18px 12px;border-bottom:5px solid ${OL};white-space:nowrap">${title}</div><div style="padding:12px 20px 18px">${body}</div></div>`;
const ROW=(a,b,hl)=>`<div style="display:flex;justify-content:space-between;${FONT(800,30)};color:${OL};padding:8px 10px;margin:4px -10px;border-radius:8px;${hl?`background:#FDE3E6;border:4px dashed ${C.red}`:''}"><span>${a}</span><span>${b}</span></div>`;
const BILL=(cut)=>PAPER('मेंटेनन्स bill',C.teal,ROW('सेवा शुल्क','₹ ---')+(cut?`<div style="height:62px"></div>`:ROW('Lift खर्च','₹ ---',true))+ROW('दुरुस्ती निधी','₹ ---')+`<div style="border-top:4px solid ${OL};margin-top:8px"></div>`+ROW('एकूण','₹ ---'),360);
const STRIP=()=>`<div style="width:340px;background:#FDE3E6;border:4px dashed ${C.red};border-radius:8px;${FONT(800,30)};color:${OL};padding:8px 14px;display:flex;justify-content:space-between"><span>Lift खर्च</span><span>₹ ---</span></div>`;
const SCISSORS=(s=120)=>`<svg viewBox="0 0 120 120" width="${s}" height="${s}"><path d="M60 60 L112 26 M60 60 L112 94" stroke="#B9C2CC" stroke-width="12" stroke-linecap="round"/><path d="M60 60 L112 26 M60 60 L112 94" stroke="${OL}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6"/><circle cx="34" cy="38" r="20" fill="none" stroke="${C.red}" stroke-width="10"/><circle cx="34" cy="82" r="20" fill="none" stroke="${C.red}" stroke-width="10"/><path d="M48 50 L60 60 L48 70" stroke="${OL}" stroke-width="6" fill="none"/></svg>`;
const BOOK=(open)=>open?`<div style="position:relative;width:300px"><div style="position:absolute;inset:-30px;border-radius:50%;background:radial-gradient(#FFF3B0,transparent 70%)"></div><svg viewBox="0 0 300 200" width="300" style="position:relative"><path d="M10 20 Q80 0 150 20 V190 Q80 170 10 190Z" fill="#fff" stroke="${OL}" stroke-width="6"/><path d="M150 20 Q220 0 290 20 V190 Q220 170 150 190Z" fill="#fff" stroke="${OL}" stroke-width="6"/><text x="80" y="64" text-anchor="middle" style="${FONT(800,30)}" fill="${C.blue}">सहकार</text><text x="80" y="100" text-anchor="middle" style="${FONT(800,30)}" fill="${C.blue}">नियम</text><path d="M180 50 h90 M180 76 h90 M180 102 h70 M180 128 h90 M40 136 h80 M40 160 h60" stroke="#B9B6BE" stroke-width="7" stroke-linecap="round"/><rect x="176" y="96" width="98" height="40" rx="8" fill="#FFF3B0" opacity=".9"/><text x="225" y="124" text-anchor="middle" style="${FONT(800,26)}" fill="${OL}">106C-12</text></svg></div>`
  :`<div style="width:200px;height:56px;background:${C.blue};border:5px solid ${OL};border-radius:8px;color:#fff;${FONT(800,30)};text-align:center;line-height:48px">सहकार नियम</div>`;
const CARD3=()=>`<div style="background:#fff;border:6px solid ${OL};border-radius:22px;padding:14px 26px 18px;${SHADOW};text-align:center"><div style="${FONT(800,46)};color:${OL};margin-bottom:10px">3 महिने</div><div style="display:flex;gap:16px;justify-content:center">${[1,2,3].map(()=>`<div style="width:78px;height:78px;border:5px solid ${OL};border-radius:12px;background:#FDE3E6;display:flex;align-items:center;justify-content:center">${XMARK(56)}</div>`).join('')}</div></div>`;
const GBICON=()=>`<div style="background:#fff;border:6px solid ${OL};border-radius:22px;padding:14px 22px;${SHADOW};text-align:center;width:330px"><svg viewBox="0 0 280 120" width="280">${[30,100,170,240].map((x,i)=>`<circle cx="${x}" cy="40" r="16" fill="${['#5B5470','#8E2A35','#2F6F73','#5B5470'][i]}"/><path d="M${x-24} 100 Q${x-24} 62 ${x} 62 Q${x+24} 62 ${x+24} 100Z" fill="${['#5B5470','#8E2A35','#2F6F73','#5B5470'][i]}"/>`).join('')}<path d="M118 70 L132 16" stroke="#8E2A35" stroke-width="12" stroke-linecap="round"/><circle cx="133" cy="12" r="9" fill="#8E2A35"/><rect x="0" y="100" width="280" height="14" rx="5" fill="#B07A4F"/></svg><div style="${FONT(800,36)};color:${OL}">जनरल बॉडी</div></div>`;
const BUBBLE=(txt,w=520)=>`<div style="position:relative;width:${w}px;background:#fff;border:6px solid ${OL};border-radius:30px;padding:16px 26px 22px;${FONT(800,44)};color:${OL};line-height:1.25;${SHADOW}">${txt}<svg viewBox="0 0 60 50" width="60" style="position:absolute;left:60px;bottom:-46px"><path d="M4 0 L56 0 L10 46Z" fill="#fff" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><rect x="6" y="-6" width="48" height="10" fill="#fff"/></svg></div>`;
const DWING=()=>`<svg viewBox="0 0 300 560" width="100%"><rect x="10" y="40" width="280" height="510" rx="18" fill="#5E9A9D" stroke="${OL}" stroke-width="6"/><rect x="26" y="70" width="248" height="210" fill="${C.cream}"/><rect x="26" y="294" width="248" height="240" fill="${C.peach}"/><rect x="26" y="280" width="248" height="14" fill="${C.slab}"/>${[[50,110],[170,110],[50,340],[170,340]].map(([x,y])=>`<rect x="${x}" y="${y}" width="80" height="90" rx="6" fill="#BFE0EE" stroke="${OL}" stroke-width="5"/>`).join('')}<rect x="80" y="0" width="140" height="48" rx="12" fill="${C.ivory}" stroke="${OL}" stroke-width="5"/><text x="150" y="34" text-anchor="middle" style="${FONT(800,30)}" fill="${OL}">D विंग</text></svg>`;
const PRICE4=()=>`<div style="background:#fff;border:6px solid ${OL};border-radius:18px;padding:10px 16px 14px;${SHADOW};text-align:center"><div style="${FONT(800,34)};color:${OL};white-space:nowrap">नवीन lift चा खर्च</div><div style="display:flex;gap:8px;margin-top:8px">${[1,2,3,4].map(()=>`<div style="flex:1;height:44px;border-radius:8px;background:${C.gold};border:4px solid ${OL};${FONT(800,26)};color:${OL};line-height:36px">¼</div>`).join('')}</div></div>`;
const EQUSE=()=>`<div style="display:flex;align-items:center;gap:18px;background:#fff;border:6px solid ${OL};border-radius:22px;padding:12px 24px;${SHADOW}"><div style="text-align:center;${FONT(800,32)};color:${OL}">${TICK(70)}<br>वापरा</div><div style="${FONT(800,80)};color:${C.green}">=</div><div style="text-align:center;${FONT(800,32)};color:${OL}">${XMARK(70)}<br>नका</div></div>`;
const CMTBOX=(w=900)=>`<div style="width:${w}px;box-sizing:border-box;background:#fff;border:7px solid ${OL};border-radius:30px;padding:22px 30px 28px;${SHADOW}"><div style="display:flex;align-items:center;gap:16px"><div style="width:64px;height:64px;border-radius:50%;background:${C.teal};border:4px solid ${OL}"></div><div style="${FONT(800,40)};color:${OL}">Comment करा 👇</div></div><div style="${FONT(800,44)};color:${OL};margin:14px 0 18px">lift चा खर्च कोणी भरावा?</div><div style="display:flex;gap:22px"><div class="opt" style="flex:1;text-align:center;background:${C.butter};border:5px solid ${OL};border-radius:18px;padding:10px 0 14px;${FONT(800,40)};color:${OL}">ग्राउंड फ्लोअर</div><div class="opt" style="flex:1;text-align:center;background:#CFE7F3;border:5px solid ${OL};border-radius:18px;padding:10px 0 14px;${FONT(800,40)};color:${OL}">वरचा मजला</div></div></div>`;
// caption card: text with [r:word] [b:word] [g:word] keywords
const KW={r:C.red,b:C.blue,g:C.green};
const CAPHTML=t=>t.replace(/\[([rbg]):([^\]]+)\]/g,(_,k,w)=>`<span style="color:${KW[k]}">${w}</span>`);
const CAPCARD=(t,center,badge)=>`<div style="background:${C.card};border:6px solid ${OL};border-radius:28px;${SHADOW};padding:20px 34px 26px ${badge?82:34}px;${FONT(800,54)};line-height:1.3;color:${OL};text-align:${center?'center':'left'}">${CAPHTML(t)}</div>`;
const BADGE=n=>`<div style="width:84px;height:84px;border-radius:50%;background:${C.orange};border:6px solid ${OL};display:flex;align-items:center;justify-content:center;${FONT(800,52)};color:${OL};line-height:1">${n}</div>`;
const REFPILL=t=>`<div style="display:inline-block;background:${OL};border:5px solid ${C.orange};border-radius:999px;padding:6px 26px 10px;${FONT(800,34)};white-space:nowrap"><span style="color:${C.orange}">संदर्भ: </span><span style="color:#fff">${t}</span></div>`;
const ROOMPILL=(t,bg)=>`<div style="display:inline-block;background:${bg};color:#fff;border:4px solid ${OL};border-radius:999px;padding:4px 20px 7px;${FONT(800,28)};white-space:nowrap">${t}</div>`;
