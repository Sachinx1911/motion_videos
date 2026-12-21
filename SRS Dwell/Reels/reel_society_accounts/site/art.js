// reel_society_accounts art: set, characters, props (shared by sb/storyboard and site/scenes.js)
// Design size 1080x1920. Look: look.md ("Monsoon afternoon"). LOGO is set by the page that loads this file.
const C={navy:'#2B2340',red:'#D7263D',blue:'#1F5FBF',green:'#1E8E4E',orange:'#F2A33A',frame:'#5B4E6E',sage:'#E4EBDD',cream:'#F6EBD9',
  office:'#FFF4DC',steel:'#9AA8B5',steelD:'#6E7C8A',gold:'#F2B33D',teak:'#B7773E',teakD:'#8A5A3B',maroon:'#8C2F39',slab:'#8E8CA8',
  tree:'#6FA77A',puddle:'#C9D3E3',road:'#75707C',plum:'#26193F',ivory:'#FBF6EA',skyT:'#D9D4E7',skyB:'#F3E9DC',dgreen:'#1E7A4C',
  card:'#FAFAF0',glass:'#C9DCEA'};
const OL=C.navy;
const FONT=(w,s)=>`font-family:M,sans-serif;font-weight:${w};font-size:${s}px`;
// floor bands [top, bottom]; slab under each band. Ground floor = the office (stage).
const FL={2:[452,628],1:[642,818],0:[832,1440]};
const G0=FL[0][0],G1=FL[0][1];

function WIN(x,y,w=130,h=110,rain=true){
  let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.glass}" stroke="${OL}" stroke-width="5"/>`;
  if(rain)s+=[[.25,.3],[.7,.22],[.45,.6],[.8,.7],[.2,.78]].map(([a,b])=>`<path d="M${x+a*w} ${y+b*h} q-4 9 0 13 q4 -4 0 -13Z" fill="#fff" opacity=".85"/>`).join('');
  s+=`<path d="M${x+w/2} ${y+4} V${y+h-4} M${x+4} ${y+h/2} H${x+w-4}" stroke="${OL}" stroke-width="4" opacity=".5"/>`;
  return s;
}

// o: {glow:true}  (cupboard, desk, calendar are separate layers so they can animate)
function SET_SVG(o={}){
  let s=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;overflow:visible">
  <defs><linearGradient id="sasky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.skyT}"/><stop offset=".75" stop-color="${C.skyB}"/></linearGradient></defs>
  <rect x="-400" width="1880" height="1920" fill="url(#sasky)"/>
  <g fill="#fff" opacity=".9"><ellipse cx="200" cy="250" rx="150" ry="44"/><ellipse cx="300" cy="222" rx="90" ry="50"/><ellipse cx="860" cy="200" rx="170" ry="48"/><ellipse cx="760" cy="176" rx="96" ry="54"/><ellipse cx="560" cy="300" rx="110" ry="30"/></g>
  <g fill="#B9B2CC" opacity=".55"><ellipse cx="120" cy="290" rx="120" ry="26"/><ellipse cx="940" cy="236" rx="140" ry="24"/></g>
  <g stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7">${Array.from({length:26},(_,i)=>{const x=(i*97)%1180-40,y=330+((i*53)%120);return `<path d="M${x} ${y} l-10 30"/>`}).join('')}</g>
  <rect x="-400" y="1456" width="1880" height="36" fill="${C.tree}"/>
  <rect x="-400" y="1492" width="1880" height="28" fill="#B9B4BE"/>
  <rect x="-400" y="1520" width="1880" height="400" fill="${C.road}"/>
  ${Array.from({length:12},(_,i)=>`<rect x="${i*130-300}" y="1704" width="74" height="12" rx="6" fill="#fff"/>`).join('')}
  <ellipse cx="300" cy="1610" rx="120" ry="16" fill="${C.puddle}" opacity=".8"/><ellipse cx="700" cy="1800" rx="150" ry="18" fill="${C.puddle}" opacity=".7"/><ellipse cx="940" cy="1590" rx="70" ry="10" fill="${C.puddle}" opacity=".7"/>
  <!-- trees left/right of the building -->
  <rect x="18" y="1300" width="16" height="160" fill="${C.teakD}"/><circle cx="26" cy="1280" r="56" fill="${C.tree}" stroke="${OL}" stroke-width="5"/>
  <rect x="1046" y="1300" width="16" height="160" fill="${C.teakD}"/><circle cx="1054" cy="1280" r="56" fill="${C.tree}" stroke="${OL}" stroke-width="5"/>
  <!-- roof: tank left, sign right -->
  <rect x="130" y="368" width="130" height="58" rx="10" fill="#A9B8C9" stroke="${OL}" stroke-width="5"/><rect x="142" y="356" width="106" height="16" rx="6" fill="#8C9DB0" stroke="${OL}" stroke-width="4"/>
  <rect x="770" y="364" width="230" height="62" rx="14" fill="${C.ivory}" stroke="${OL}" stroke-width="5"/>
  ${typeof LOGO!=='undefined'&&LOGO?`<image href="${LOGO}" x="780" y="370" width="50" height="50"/>`:''}
  <text x="915" y="408" text-anchor="middle" style="${FONT(800,34)}" fill="${OL}">E विंग</text>
  <rect x="50" y="426" width="980" height="1030" rx="24" fill="${C.frame}" stroke="${OL}" stroke-width="6"/>`;
  const wall={2:C.sage,1:C.cream};
  for(const f of [2,1]){const [a,b]=FL[f];
    s+=`<rect x="68" y="${a}" width="944" height="${b-a}" fill="${wall[f]}"/>`;
    s+=Array.from({length:23},(_,i)=>`<rect x="${80+i*41}" y="${a}" width="2" height="${b-a}" fill="#000" opacity=".035"/>`).join('');
    s+=WIN(120,a+30)+WIN(475,a+30)+WIN(830,a+30);
    s+=`<rect x="68" y="${b}" width="944" height="14" fill="${C.slab}"/>`;
  }
  // umbrella hung on floor 1 between windows
  s+=`<path d="M330 ${FL[1][0]+60} q50 -46 100 0 z" fill="${C.red}" stroke="${OL}" stroke-width="4"/><path d="M380 ${FL[1][0]+60} v62 q0 12 -12 12" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // office
  s+=`<rect x="68" y="${G0}" width="944" height="${G1-G0}" fill="${C.office}"/>`;
  if(o.glow)s+=`<rect x="68" y="${G0}" width="944" height="${G1-G0}" fill="#FFD98A" opacity=".35"/>`;
  s+=`<rect x="68" y="${G1-60}" width="944" height="60" fill="#E9DCC0"/>${Array.from({length:12},(_,i)=>`<rect x="${68+i*80}" y="${G1-60}" width="3" height="60" fill="${OL}" opacity=".08"/>`).join('')}
  <rect x="360" y="${G0+22}" width="260" height="16" rx="8" fill="#fff" stroke="${OL}" stroke-width="4"/><rect x="340" y="${G0+38}" width="300" height="60" fill="#FFF3B0" opacity=".45"/>
  <!-- notice board -->
  <rect x="380" y="${G0+110}" width="180" height="120" rx="6" fill="#D9A86C" stroke="${OL}" stroke-width="5"/>
  <rect x="394" y="${G0+124}" width="50" height="40" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="454" y="${G0+122}" width="46" height="52" fill="#FFF3B0" stroke="${OL}" stroke-width="2.5"/><rect x="510" y="${G0+128}" width="36" height="36" fill="#fff" stroke="${OL}" stroke-width="2.5"/><rect x="404" y="${G0+178}" width="78" height="38" fill="#DDEBF7" stroke="${OL}" stroke-width="2.5"/>
  <text x="470" y="${G0+102}" text-anchor="middle" style="${FONT(800,24)}" fill="${OL}" opacity=".7">सूचना</text>
  <!-- window right (decor, rain) -->
  ${WIN(860,G0+90,130,170)}
  <rect x="852" y="${G0+258}" width="146" height="14" rx="4" fill="${C.teak}" stroke="${OL}" stroke-width="4"/>`;
  s+=`<rect x="68" y="${G1}" width="944" height="16" fill="${C.slab}"/></svg>`;
  return s;
}

// wall clock (glow = "ऑफिस वेळ")
const CLOCK=(glow)=>`<div style="position:relative;width:110px;height:110px">${glow?`<div style="position:absolute;inset:-26px;border-radius:50%;background:radial-gradient(#FFF3B0,transparent 70%)"></div>`:''}<svg viewBox="0 0 110 110" width="110" style="position:relative"><circle cx="55" cy="55" r="48" fill="#fff" stroke="${OL}" stroke-width="6"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return `<circle cx="${55+38*Math.sin(a)}" cy="${55-38*Math.cos(a)}" r="${i%3?2.5:4}" fill="${OL}"/>`}).join('')}<path d="M55 55 L55 26 M55 55 L76 64" stroke="${OL}" stroke-width="6" stroke-linecap="round"/></svg></div>`;
// wall calendar: day number shown big
const CALENDAR=(txt='1',sub='डिसेंबर')=>`<div style="width:120px;background:#fff;border:5px solid ${OL};border-radius:10px;overflow:hidden;text-align:center"><div style="background:${C.red};color:#fff;${FONT(800,22)};padding:2px 0 5px;border-bottom:4px solid ${OL}">${sub}</div><div style="${FONT(800,58)};color:${OL};line-height:1.15;padding-bottom:4px">${txt}</div></div>`;

// steel cupboard (x 90-330). state: 'locked' | 'open' | 'shut' (closed, no lock)
const CUP_W=240,CUP_H=470;
function CUPBOARD(state='shut',glow=false){
  const open=state==='open';
  const files=(x,y)=>[[C.red,0],[C.blue,26],[C.green,52],[C.orange,78],[C.maroon,104],[C.blue,130]].map(([c,dx],i)=>`<rect x="${x+dx}" y="${y+(i%2)*8}" width="22" height="${92-(i%2)*8}" rx="3" fill="${c}" stroke="${OL}" stroke-width="3"/>`).join('');
  let s=`<svg viewBox="-60 -40 360 540" width="360" style="overflow:visible;margin:-40px 0 0 -60px">`;
  if(glow)s+=`<ellipse cx="120" cy="230" rx="190" ry="250" fill="#FFF3B0" opacity=".6"/>`;
  s+=`<rect x="0" y="0" width="${CUP_W}" height="${CUP_H}" rx="10" fill="${C.steel}" stroke="${OL}" stroke-width="6"/>
  <rect x="10" y="10" width="${CUP_W-20}" height="40" rx="6" fill="#fff" stroke="${OL}" stroke-width="3"/><text x="${CUP_W/2}" y="40" text-anchor="middle" style="${FONT(800,24)}" fill="${OL}">हिशोब · फाइल्स</text>`;
  if(open){
    s+=`<rect x="12" y="58" width="${CUP_W-24}" height="${CUP_H-70}" fill="#3C3A52" stroke="${OL}" stroke-width="4"/>
    ${[150,260,370].map(y=>`<rect x="12" y="${y}" width="${CUP_W-24}" height="8" fill="${C.steelD}"/>`).join('')}
    ${files(30,58)}${files(30,168)}${files(30,278)}
    <path d="M12 58 L-48 78 L-48 ${CUP_H-12} L12 ${CUP_H-12}Z" fill="${C.steel}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M${CUP_W-12} 58 L${CUP_W+48} 78 L${CUP_W+48} ${CUP_H-12} L${CUP_W-12} ${CUP_H-12}Z" fill="${C.steel}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  }else{
    s+=`<path d="M${CUP_W/2} 58 V${CUP_H-12}" stroke="${OL}" stroke-width="5"/>
    <rect x="${CUP_W/2-26}" y="190" width="14" height="70" rx="6" fill="${C.steelD}" stroke="${OL}" stroke-width="3"/><rect x="${CUP_W/2+12}" y="190" width="14" height="70" rx="6" fill="${C.steelD}" stroke="${OL}" stroke-width="3"/>
    ${[90,330].map(y=>`<path d="M30 ${y} h60 M150 ${y} h60" stroke="${C.steelD}" stroke-width="5" stroke-linecap="round"/>`).join('')}`;
    if(state==='locked')s+=PADLOCK_SVG(CUP_W/2,236);
  }
  return s+`</svg>`;
}
const PADLOCK_SVG=(cx,cy,sc=1)=>`<g transform="translate(${cx} ${cy}) scale(${sc})"><path d="M-26 -10 V-36 Q-26 -66 0 -66 Q26 -66 26 -36 V-10" fill="none" stroke="${OL}" stroke-width="16"/><path d="M-26 -10 V-36 Q-26 -66 0 -66 Q26 -66 26 -36 V-10" fill="none" stroke="#C9CED6" stroke-width="8"/><rect x="-44" y="-14" width="88" height="74" rx="12" fill="${C.gold}" stroke="${OL}" stroke-width="6"/><circle cx="0" cy="16" r="9" fill="${OL}"/><rect x="-4" y="18" width="8" height="22" rx="3" fill="${OL}"/></g>`;
const PADLOCK=(s=120)=>`<svg viewBox="-50 -72 100 140" width="${s}">${PADLOCK_SVG(0,0)}</svg>`;

// desk in front of More (drawn after him)
const DESK=()=>`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;pointer-events:none">
  <rect x="380" y="${G1-170}" width="350" height="26" rx="6" fill="#C48B5C" stroke="${OL}" stroke-width="5"/><rect x="394" y="${G1-144}" width="322" height="144" fill="${C.teak}" stroke="${OL}" stroke-width="5"/>
  <rect x="414" y="${G1-122}" width="130" height="16" rx="4" fill="${C.teakD}"/><rect x="566" y="${G1-122}" width="130" height="16" rx="4" fill="${C.teakD}"/>
  <rect x="402" y="${G1-210}" width="90" height="40" rx="4" fill="#DDEBF7" stroke="${OL}" stroke-width="3"/><rect x="396" y="${G1-196}" width="102" height="26" rx="4" fill="${C.maroon}" stroke="${OL}" stroke-width="3"/>
  <path d="M640 ${G1-170} a16 10 0 0 1 32 0z" fill="${C.gold}" stroke="${OL}" stroke-width="3"/><circle cx="656" cy="${G1-184}" r="4" fill="${OL}"/></svg>`;

// ---------- characters (viewBox 220x340, feet at y ~334) ----------
const AR=(d,col,w1=26,w2=17)=>`<path d="${d}" fill="none" stroke="${OL}" stroke-width="${w1}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HAND=(x,y,S)=>`<circle cx="${x}" cy="${y}" r="12" fill="${S}" stroke="${OL}" stroke-width="4"/>`;
const MINIPAPER=(x,y,hl)=>`<rect x="${x-28}" y="${y-38}" width="56" height="72" rx="4" fill="#fff" stroke="${OL}" stroke-width="3.5"/><path d="M${x-18} ${y-22} h36 M${x-18} ${y-10} h36 M${x-18} ${y+2} h24" stroke="#B9B6BE" stroke-width="4" stroke-linecap="round"/>${hl?`<rect x="${x-21}" y="${y+10}" width="42" height="12" rx="3" fill="#FFF3B0" stroke="${C.blue}" stroke-width="2"/>`:''}`;
const FOLDER=(x,y)=>`<rect x="${x-34}" y="${y-44}" width="68" height="84" rx="5" fill="${C.blue}" stroke="${OL}" stroke-width="4"/><rect x="${x-22}" y="${y-28}" width="44" height="12" rx="3" fill="#fff" opacity=".85"/>`;
const FSTACK=(x,y)=>[[C.red,0],[C.green,12],[C.orange,24],[C.blue,36]].map(([c,d])=>`<rect x="${x-40}" y="${y-d}" width="80" height="14" rx="3" fill="${c}" stroke="${OL}" stroke-width="3"/>`).join('');

// गोखले काका: retired member, kurta + sleeveless jacket, glasses on a cord, blue folder
function GOKHALE(ex='n',arm='down'){
  const S='#D9A27E',K='#F4EBD6',J='#8A5A3B',H='#ECEAF0',HD='#B9B6C2',P='#5B5470';
  const sl=d=>AR(d,K);
  const ARMS={down:sl('M74 132 L62 206')+HAND(60,214,S)+sl('M146 132 L158 206')+HAND(160,214,S),
    folder:sl('M74 132 L62 206')+HAND(60,214,S)+sl('M146 132 L168 182 L140 178')+FOLDER(132,170)+HAND(140,178,S),
    give:sl('M146 132 L158 206')+HAND(160,214,S)+sl('M74 132 L46 170 L18 160')+MINIPAPER(4,150,true)+HAND(18,160,S),
    paper:sl('M74 132 L62 206')+HAND(60,214,S)+sl('M146 132 L168 182 L140 178')+MINIPAPER(130,168,true)+HAND(140,178,S),
    files:sl('M74 132 L76 176 L96 186')+sl('M146 132 L144 176 L124 186')+FSTACK(110,184)+HAND(96,190,S)+HAND(124,190,S),
    up:sl('M74 132 L62 206')+HAND(60,214,S)+sl('M146 132 L170 90 L176 54')+HAND(177,44,S)};
  const F={
    n:`<path d="M88 66 L104 66 M116 66 L132 66" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="82" r="4.5" fill="${OL}"/><circle cx="124" cy="82" r="4.5" fill="${OL}"/><path d="M101 112 Q110 116 119 112" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    sad:`<path d="M86 64 L104 70 M134 64 L116 70" stroke="${OL}" stroke-width="5" stroke-linecap="round" transform="scale(1 1)"/><circle cx="96" cy="84" r="4.5" fill="${OL}"/><circle cx="124" cy="84" r="4.5" fill="${OL}"/><path d="M100 116 Q110 108 120 116" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    s:`<path d="M87 66 Q96 62 104 66 M116 66 Q124 62 133 66" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 84 h12 M118 84 h12" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M100 111 Q111 118 122 110" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    h:`<path d="M87 64 Q96 59 104 63 M116 63 Q124 59 133 64" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M90 85 q6 -8 12 0 M118 85 q6 -8 12 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="84" cy="100" r="7" fill="#F29C9C" opacity=".7"/><circle cx="136" cy="100" r="7" fill="#F29C9C" opacity=".7"/><path d="M98 107 Q110 123 122 107 Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`};
  return `<svg viewBox="0 0 220 340" width="100%" style="overflow:visible">
  <rect x="82" y="240" width="24" height="84" rx="6" fill="#F7F3EA" stroke="${OL}" stroke-width="4"/><rect x="114" y="240" width="24" height="84" rx="6" fill="#F7F3EA" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="92" cy="328" rx="21" ry="8" fill="#6B4A2E" stroke="${OL}" stroke-width="4"/><ellipse cx="128" cy="328" rx="21" ry="8" fill="#6B4A2E" stroke="${OL}" stroke-width="4"/>
  <path d="M70 126 Q110 112 150 126 L160 262 Q110 272 60 262 Z" fill="${K}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M74 128 L98 120 L104 250 L66 246 Z M146 128 L122 120 L116 250 L154 246 Z" fill="${J}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="110" cy="150" r="3" fill="${OL}"/><circle cx="110" cy="174" r="3" fill="${OL}"/>
  <rect x="100" y="104" width="20" height="18" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <path d="M84 94 Q86 130 110 132 Q134 130 136 94" stroke="${P}" stroke-width="2.5" fill="none"/>
  <circle cx="70" cy="84" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/><circle cx="150" cy="84" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <circle cx="110" cy="82" r="40" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M70 84 Q66 58 80 46 Q84 62 76 86Z M150 84 Q154 58 140 46 Q136 62 144 86Z" fill="${H}" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M84 46 Q110 36 136 46" stroke="${HD}" stroke-width="3" fill="none" opacity=".7"/>
  ${F[ex]||F.n}
  <circle cx="96" cy="83" r="12.5" fill="#fff" fill-opacity=".18" stroke="${OL}" stroke-width="3.5"/><circle cx="124" cy="83" r="12.5" fill="#fff" fill-opacity=".18" stroke="${OL}" stroke-width="3.5"/><path d="M108.5 83 h3" stroke="${OL}" stroke-width="3.5"/>
  <path d="M110 90 q6 6 0 10" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M96 104 Q110 99 124 104" stroke="${H}" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${ARMS[arm]||ARMS.down}</svg>`;
}

// मोरे साहेब: secretary, maroon check shirt, thick moustache, keys
function MORE(ex='n',arm='down'){
  const S='#B97E55',SH=C.maroon,HR='#1E1B2E';
  const ar=(sleeve,fore)=>AR(sleeve,SH,32,23)+AR(fore,S,22,13);
  const hd=(x,y)=>HAND(x,y,S);
  const keys=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#C9CED6" stroke-width="5"/><path d="M${x-4} ${y+10} l-6 26 M${x+4} ${y+10} l8 24 M${x} ${y+11} v28" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>`;
  const ARMS={down:ar('M74 134 L70 160','M70 160 L62 212')+hd(60,218)+ar('M146 134 L150 160','M150 160 L158 212')+hd(160,218)+keys(166,236),
    stop:ar('M74 134 L70 160','M70 160 L62 212')+hd(60,218)+ar('M146 134 L162 152','M162 152 L184 112 L188 88')+`<ellipse cx="189" cy="76" rx="15" ry="18" fill="${S}" stroke="${OL}" stroke-width="4"/><path d="M180 62 v-8 M189 60 v-10 M198 62 v-8" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`,
    read:ar('M74 134 L70 162','M70 162 L84 192')+ar('M146 134 L150 162','M150 162 L136 192')+`<rect x="74" y="150" width="72" height="92" rx="5" fill="#fff" stroke="${OL}" stroke-width="4"/><path d="M84 168 h52 M84 182 h52 M84 196 h40" stroke="#B9B6BE" stroke-width="4" stroke-linecap="round"/><rect x="80" y="208" width="60" height="16" rx="3" fill="#FFF3B0" stroke="${C.blue}" stroke-width="2.5"/>`+hd(84,196)+hd(136,196),
    keys:ar('M74 134 L70 160','M70 160 L62 212')+hd(60,218)+ar('M146 134 L162 152','M162 152 L182 120')+hd(184,114)+keys(186,128),
    files:ar('M74 134 L76 168','M76 168 L96 186')+ar('M146 134 L144 168','M144 168 L124 186')+FSTACK(110,184)+hd(96,190)+hd(124,190)};
  const F={
    n:`<path d="M88 62 L104 62 M116 62 L132 62" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="76" r="4.5" fill="${OL}"/><circle cx="124" cy="76" r="4.5" fill="${OL}"/><path d="M102 116 Q110 119 118 116" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    d:`<path d="M87 58 Q96 52 104 58 M116 64 L133 62" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M89 77 h14 M117 77 h14" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M102 117 Q112 120 122 112" stroke="${OL}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    e:`<path d="M87 58 Q96 52 104 56 M116 56 Q124 52 133 58" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="76" r="7" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="124" cy="76" r="7" fill="#fff" stroke="${OL}" stroke-width="3"/><circle cx="96" cy="77" r="3.2" fill="${OL}"/><circle cx="124" cy="77" r="3.2" fill="${OL}"/><ellipse cx="110" cy="118" rx="7" ry="5" fill="#8E2A35" stroke="${OL}" stroke-width="3"/><path d="M156 44 q9 15 0 19 q-9 -4 0 -19Z" fill="#7CC4F0" stroke="${OL}" stroke-width="2.5"/>`,
    h:`<path d="M87 60 Q96 55 104 59 M116 59 Q124 55 133 60" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M89 78 q7 -9 14 0 M117 78 q7 -9 14 0" stroke="${OL}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M99 114 Q110 126 121 114 Z" fill="#8E2A35" stroke="${OL}" stroke-width="3"/>`};
  return `<svg viewBox="0 0 220 340" width="100%" style="overflow:visible">
  <rect x="80" y="236" width="27" height="86" rx="6" fill="#3B3A55" stroke="${OL}" stroke-width="4"/><rect x="113" y="236" width="27" height="86" rx="6" fill="#3B3A55" stroke="${OL}" stroke-width="4"/>
  <ellipse cx="91" cy="328" rx="22" ry="9" fill="#1E1B2E" stroke="${OL}" stroke-width="4"/><ellipse cx="129" cy="328" rx="22" ry="9" fill="#1E1B2E" stroke="${OL}" stroke-width="4"/>
  <path d="M72 128 Q110 112 148 128 L156 246 Q110 256 64 246 Z" fill="${SH}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <g stroke="#C25A64" stroke-width="3" opacity=".8">${[84,104,124,144].map(x=>`<path d="M${x} 126 V246"/>`).join('')}${[150,180,210,238].map(y=>`<path d="M68 ${y} H152"/>`).join('')}</g>
  <path d="M96 118 L110 140 L124 118" fill="#E9D7D9" stroke="${OL}" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="122" y="148" width="22" height="22" rx="3" fill="#B84652" stroke="${OL}" stroke-width="3"/><path d="M130 140 V158" stroke="${C.blue}" stroke-width="4" stroke-linecap="round"/>
  <path d="M64 246 Q110 256 156 246" stroke="#2B2340" stroke-width="8" fill="none"/>
  <rect x="100" y="104" width="20" height="18" fill="${S}" stroke="${OL}" stroke-width="3"/>
  <circle cx="70" cy="78" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/><circle cx="150" cy="78" r="9" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <circle cx="110" cy="76" r="40" fill="${S}" stroke="${OL}" stroke-width="4"/>
  <path d="M70 70 Q68 32 110 30 Q152 32 150 70 Q146 50 126 46 L100 44 Q80 46 74 58 Q72 64 70 70Z" fill="${HR}" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M100 44 Q90 54 78 58" stroke="#3D3852" stroke-width="3" fill="none"/>
  ${F[ex]||F.n}
  <path d="M110 82 q6 7 0 12" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M88 104 Q110 90 132 104 Q122 112 110 105 Q98 112 88 104Z" fill="${HR}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>
  ${ARMS[arm]||ARMS.down}</svg>`;
}

// ---------- props (HTML strings) ----------
const SHADOW=`box-shadow:7px 7px 0 ${OL}`;
const TAG=(txt,bg,fg='#fff',size=40)=>`<div style="display:inline-block;background:${bg};color:${fg};border:5px solid ${OL};border-radius:999px;padding:6px 26px 10px;${FONT(800,size)};white-space:nowrap;${SHADOW}">${txt}</div>`;
const XMARK=(s=96)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}"><circle cx="50" cy="50" r="44" fill="${C.red}" stroke="${OL}" stroke-width="6"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="12" stroke-linecap="round"/></svg>`;
const TICK=(s=96)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}"><circle cx="50" cy="50" r="44" fill="${C.green}" stroke="${OL}" stroke-width="6"/><path d="M28 52 L44 68 L72 34" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const QTILE=()=>`<div style="width:190px;height:190px;border-radius:34px;background:${C.gold};border:7px solid ${OL};${SHADOW};display:flex;align-items:center;justify-content:center;${FONT(800,150)};color:${OL};line-height:1">?</div>`;
const CHIP=(txt,col)=>`<div style="display:inline-block;background:#fff;color:${col};border:5px solid ${col};border-radius:16px;padding:4px 18px 8px;${FONT(800,36)};white-space:nowrap;${SHADOW}">${txt}</div>`;
const LINES=(n,w=[90,80,60])=>Array.from({length:n},(_,i)=>`<div style="height:12px;border-radius:6px;background:#D9D5E3;margin:12px 0;width:${w[i%w.length]}%"></div>`).join('');
const PAPER=(title,col,body,w=330)=>`<div style="width:${w}px;background:#fff;border:6px solid ${OL};border-radius:14px;${SHADOW};overflow:hidden"><div style="background:${col};color:#fff;${FONT(800,34)};padding:8px 18px 12px;border-bottom:5px solid ${OL};white-space:nowrap">${title}</div><div style="padding:12px 20px 18px">${body}</div></div>`;
// the member's written application; hl = the section line is highlighted
const ARJ=(hl,w=360)=>PAPER('लेखी अर्ज',C.blue,`<div style="${FONT(600,26)};color:${OL};opacity:.8">प्रति, सेक्रेटरी</div>`+LINES(2)+`<div style="${FONT(800,30)};color:${C.blue};padding:4px 10px;margin:6px -10px;border-radius:8px;${hl?`background:#FFF3B0;border:4px dashed ${C.blue}`:''}">कलम 154B-8</div>`+LINES(1,[70]),w);
const PHONE=()=>`<div style="width:250px;background:#2B2340;border-radius:34px;padding:14px;${SHADOW}"><div style="background:#ECE5DD;border-radius:22px;padding:12px 12px 16px;height:330px;box-sizing:border-box">
  <div style="background:#1E7A4C;color:#fff;${FONT(800,22)};border-radius:10px;padding:4px 10px 7px;margin:-2px -2px 10px">सोसायटी Group</div>
  ${[['#fff','70%','left'],['#DCF8C6','78%','right'],['#fff','60%','left'],['#DCF8C6','84%','right'],['#fff','66%','left']].map(([b,w,a])=>`<div style="background:${b};height:34px;border-radius:10px;margin:8px 0;width:${w};margin-${a==='right'?'left':'right'}:auto;border:2px solid #C9C2B6"></div>`).join('')}</div></div>`;
const BILL=()=>PAPER('मेंटेनन्स',C.dgreen,`<div style="display:flex;justify-content:space-between;${FONT(800,30)};color:${OL}"><span>दरमहा</span><span>₹ ---</span></div>`+LINES(2),300);
// dark board with the 4 files (n = how many are shown)
const FILES4=[['Balance sheet',C.blue],['नफा-तोटा',C.green],['इतिवृत्तं',C.orange],['रजिस्टर',C.red]];
const FILECARD=(t,col,s=1)=>`<div style="width:${190*s}px;background:#fff;border:${5*s}px solid ${OL};border-radius:${12*s}px;overflow:hidden;text-align:center"><div style="height:${18*s}px;background:${col};border-bottom:${4*s}px solid ${OL}"></div><div style="padding:${10*s}px 0 ${4*s}px">${LINES(2,[80,60])}</div><div style="${FONT(800,30*s)};color:${OL};padding:0 4px ${10*s}px;white-space:nowrap">${t}</div></div>`;
const BOARD=(n=4,stamp=false,title='मोफत तपासणी')=>`<div style="position:relative;width:900px;box-sizing:border-box;background:#2E2A44;border:7px solid ${C.orange};border-radius:28px;padding:22px 30px 30px;${SHADOW}">
  <div style="text-align:center;${FONT(800,46)};color:${C.gold};margin-bottom:16px">${title}</div>
  <div style="display:flex;gap:20px;justify-content:center">${FILES4.map(([t,c],i)=>`<div style="opacity:${i<n?1:.12}">${FILECARD(t,c)}</div>`).join('')}</div>
  ${stamp?`<div style="position:absolute;right:40px;bottom:-40px;transform:rotate(-8deg)">${STAMP('मोफत',C.green)}</div>`:''}</div>`;
const STAMP=(t,col)=>`<div style="display:inline-block;border:7px solid ${col};color:${col};background:#fff;border-radius:16px;padding:4px 30px 10px;${FONT(800,64)};${SHADOW}">${t}</div>`;
const RECEIPT=()=>`<div style="width:280px;background:#fff;border:6px solid ${OL};border-radius:12px;${SHADOW};padding:14px 20px 20px;text-align:center"><div style="${FONT(800,34)};color:${OL}">पावती</div>${LINES(2,[80,60])}<div style="display:flex;align-items:center;justify-content:center;gap:10px;${FONT(800,36)};color:${C.green}">${TICK(52)} फी भरली</div></div>`;
// 45-day ring; f = fill 0-1
const RING45=(f=1)=>{const r=92,L=2*Math.PI*r;return `<div style="width:240px;height:240px;position:relative;background:#fff;border:6px solid ${OL};border-radius:50%;${SHADOW}"><svg viewBox="0 0 240 240" width="228" style="position:absolute;left:0;top:0"><circle cx="114" cy="114" r="${r}" fill="none" stroke="#E4E1EA" stroke-width="22"/><circle cx="114" cy="114" r="${r}" fill="none" stroke="${C.green}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${L*f} ${L}" transform="rotate(-90 114 114)"/></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;${FONT(800,86)};color:${C.green};line-height:.95">45<span style="${FONT(800,36)};color:${OL}">दिवस</span></div></div>`;};
const REGOFFICE=()=>`<div style="width:330px;background:#fff;border:6px solid ${OL};border-radius:22px;${SHADOW};padding:14px 16px 16px;text-align:center"><svg viewBox="0 0 200 130" width="210"><path d="M100 8 L190 44 H10Z" fill="${C.gold}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>${[30,70,110,150].map(x=>`<rect x="${x}" y="50" width="20" height="62" fill="#E9E4F2" stroke="${OL}" stroke-width="4"/>`).join('')}<rect x="6" y="112" width="188" height="14" rx="3" fill="${C.frame}" stroke="${OL}" stroke-width="4"/></svg><div style="${FONT(800,32)};color:${OL};white-space:nowrap">उपनिबंधक कार्यालय</div></div>`;
const ENVELOPE=(t='तक्रार')=>`<div style="position:relative;width:200px;height:130px;background:#fff;border:6px solid ${OL};border-radius:12px;${SHADOW}"><svg viewBox="0 0 200 130" width="188" style="position:absolute;left:0;top:0"><path d="M4 6 L94 70 L184 6" fill="none" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></svg><div style="position:absolute;left:50%;bottom:-24px;transform:translateX(-50%)">${TAG(t,C.red,'#fff',30)}</div></div>`;
const CHAIR=(t='समिती सदस्य',out=false)=>`<div style="text-align:center;opacity:${out?.95:1}"><svg viewBox="0 0 160 190" width="170"><rect x="30" y="10" width="100" height="90" rx="14" fill="${out?'#B9B6C2':C.maroon}" stroke="${OL}" stroke-width="6"/><rect x="18" y="96" width="124" height="26" rx="8" fill="${out?'#9C99A6':'#6E2430'}" stroke="${OL}" stroke-width="6"/><path d="M34 122 V180 M126 122 V180" stroke="${OL}" stroke-width="8" stroke-linecap="round"/></svg><div style="margin-top:-6px">${TAG(t,out?'#8E8CA8':C.navy,'#fff',30)}</div></div>`;
// ledger: other members' pages grey + lock, own page bright
const LEDGER=(own=false)=>`<div style="display:flex;background:#fff;border:6px solid ${OL};border-radius:16px;${SHADOW};overflow:hidden">
  <div style="width:360px;padding:16px 22px 20px;background:#E9E7EE;text-align:center"><div style="${FONT(800,32)};color:#7D7A8C">इतर सभासद</div><div style="display:flex;align-items:center;gap:14px"><div style="flex:1">${LINES(4)}</div>${PADLOCK(80)}</div>${TAG('खाजगी','#8E8CA8','#fff',30)}</div>
  <div style="width:360px;padding:16px 22px 20px;border-left:5px solid ${OL};text-align:center;${own?'background:#FFF9E0':'opacity:.3'}"><div style="${FONT(800,32)};color:${C.green}">तुमचे व्यवहार</div><div style="display:flex;align-items:center;gap:14px"><div style="flex:1">${LINES(4)}</div>${TICK(70)}</div></div></div>`;
// the moral: two cupboards
const SPLIT=(n=2)=>`<div style="display:flex;gap:26px">
  <div style="width:400px;background:#4A4560;border:6px solid ${OL};border-radius:24px;${SHADOW};padding:16px;text-align:center"><div style="height:300px;display:flex;justify-content:center;transform:scale(.52);transform-origin:50% 0;margin-top:22px">${CUPBOARD('locked')}</div><div style="${FONT(800,32)};color:#CFC6E6;margin-top:-10px">हिशोब लपवला</div>${TAG('संशय',C.red,'#fff',44)}</div>
  <div style="width:400px;background:#FFF4DC;border:6px solid ${OL};border-radius:24px;${SHADOW};padding:16px;text-align:center;opacity:${n>1?1:.15}"><div style="height:300px;display:flex;justify-content:center;transform:scale(.52);transform-origin:50% 0;margin-top:22px">${CUPBOARD('open',true)}</div><div style="${FONT(800,32)};color:${OL};margin-top:-10px">हिशोब दाखवला</div>${TAG('विश्वास',C.green,'#fff',44)}</div></div>`;
const BUBBLE=(txt,w=520,tail=60)=>`<div style="position:relative;width:${w}px;background:#fff;border:6px solid ${OL};border-radius:30px;padding:16px 26px 22px;${FONT(800,44)};color:${OL};line-height:1.3;${SHADOW}">${txt}<svg viewBox="0 0 60 50" width="60" style="position:absolute;left:${tail}px;bottom:-46px"><path d="M4 0 L56 0 L24 46Z" fill="#fff" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><rect x="6" y="-6" width="48" height="10" fill="#fff"/></svg></div>`;
const NAMETAG=(name,role,col)=>`<div style="display:inline-block;background:#fff;border:5px solid ${OL};border-radius:18px;padding:6px 20px 10px;${SHADOW};text-align:center;white-space:nowrap"><div style="${FONT(800,36)};color:${col}">${name}</div><div style="${FONT(600,24)};color:${OL};opacity:.8">${role}</div></div>`;
const CMTBOX=(w=900)=>`<div style="width:${w}px;box-sizing:border-box;background:#fff;border:7px solid ${OL};border-radius:30px;padding:22px 30px 28px;${SHADOW}"><div style="display:flex;align-items:center;gap:16px"><div style="width:64px;height:64px;border-radius:50%;background:${C.frame};border:4px solid ${OL}"></div><div style="${FONT(800,40)};color:${OL}">Comment करा 👇</div></div><div style="${FONT(800,44)};color:${OL};margin:14px 0 18px">तुमच्या सोसायटीत हिशोब मिळतो का?</div><div style="display:flex;gap:22px"><div class="opt" style="flex:1;text-align:center;background:#DDF2E3;border:5px solid ${OL};border-radius:18px;padding:10px 0 14px;${FONT(800,44)};color:${C.green}">हो</div><div class="opt" style="flex:1;text-align:center;background:#FDE3E6;border:5px solid ${OL};border-radius:18px;padding:10px 0 14px;${FONT(800,44)};color:${C.red}">नाही</div></div></div>`;

const KW={r:C.red,b:C.blue,g:C.green};
const CAPHTML=t=>t.replace(/\[([rbg]):([^\]]+)\]/g,(_,k,w)=>`<span style="color:${KW[k]}">${w}</span>`);
const CAPCARD=(t,center,badge)=>`<div style="background:${C.card};border:6px solid ${OL};border-radius:28px;${SHADOW};padding:20px 34px 26px ${badge?82:34}px;${FONT(800,54)};line-height:1.4;color:${OL};text-align:${center?'center':'left'}">${CAPHTML(t)}</div>`;
const BADGE=n=>`<div style="width:84px;height:84px;border-radius:50%;background:${C.orange};border:6px solid ${OL};display:flex;align-items:center;justify-content:center;${FONT(800,52)};color:${OL};line-height:1">${n}</div>`;
const REFPILL=t=>`<div style="display:inline-block;background:${OL};border:5px solid ${C.orange};border-radius:999px;padding:6px 26px 10px;${FONT(800,34)};white-space:nowrap"><span style="color:${C.orange}">संदर्भ: </span><span style="color:#fff">${t}</span></div>`;
const ROOMPILL=(t,bg)=>`<div style="display:inline-block;background:${bg};color:#fff;border:4px solid ${OL};border-radius:999px;padding:4px 20px 7px;${FONT(800,28)};white-space:nowrap">${t}</div>`;
