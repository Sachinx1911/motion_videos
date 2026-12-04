const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - नवी मुंबई वाहतूक अपडेट: Night Street Race / Formula 4, Palm Beach Road (3 Dec 6 PM → 7 Dec 7 AM)
// Light clean map (user 4 Dec 2026: "map ekdam clean, white theme", like a street map). The REAL map of Seawoods / Nerul / Palm Beach Road from OpenStreetMap (tools/osm_nightmap.py,
// map.png 2160x3840 + mapdata.js routes on real roads), a camera that glides to each junction, closed roads drawn red,
// alternatives green, the race loop orange; a news frame (lower-third, ticker) on top. Every item lands on its spoken word (Q()).
const N={red:'#ff3b30',green:'#22c55e',amber:'#ffb020',ink:'#0b1630',navy:'#070f22',card:'rgba(255,255,255,.96)'};
function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पाम बीच रोड आणि'),Q('हे बदल'),Q('पाम बीच रोडवर'),Q('नेरुळ रेल्वे'),Q('नेरुळ सेक्टर अठरा'),Q('सीवूड्स मॉलकडून'),Q('पोलीस'),Q('ही स्पर्धा'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;S.push(END);BOKEH_ON=()=>0;
for(const i of [1,3,4,5,6,7,8])sfx(S[i]-.12,'whoosh',.25);
const P=MAP.pins;

// ---------------- the map layer: real map image + SVG routes + pins, moved by a camera ----------------
const off=(pts,dx)=>pts.map(([x,y])=>[x+dx,y]);
const pd=pts=>'M'+pts.map(p=>p.join(' ')).join(' L');
const ROUTES=[ // [id, points, colour, width, dashed, draw-start time, draw duration]
 ['pbC',off(MAP.routes.pb_closed,-15),N.red,16,true,L(Q('जाणारी वाहतूक बंद')),.8],
 ['pbO',off(MAP.routes.pb_open,15),N.green,16,false,L(Q('दोन्ही बाजूंची')),.8],
 ['nmC',MAP.routes.nerul_mall_closed,N.red,14,true,L(Q('रस्ता बंद असेल')),.8],
 ['nmA',MAP.routes.nerul_mall_alt,N.green,14,false,L(Q('राजीव गांधी पुलाचा')),1.4],
 ['lkA',MAP.routes.lake_alt,N.green,14,false,L(Q('बालाजी')),1.6],
 ['mlA',MAP.routes.mall_alt,N.green,14,false,L(Q('डी मार्ट')),2.2],
 ['race',MAP.routes.race,N.amber,18,false,L(Q('स्ट्रीट सर्किटवर')),1.6],
 ['pbF',MAP.routes.pb_full,N.amber,30,false,L(Q('पाम बीच रोड आणि')),1.2],
];
const routeSvg=ROUTES.map(([id,pts,c,w,dash])=>`<path id="r_${id}" d="${pd(pts)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash?'data-dash="1"':''} style="filter:drop-shadow(0 0 10px ${c})" opacity="0"/>`).join('');
// pins: [key, label, show-from, hide-at, colour, label side]
const PINS=[
 ['chanakya','टी एस चाणक्य सिग्नल',L(Q('टी एस चाणक्य')),S[4],'#fff','r','signal'],
 ['vajrani','वजराणी सिग्नल',L(Q('वजराणी सिग्नल')),S[4],'#fff','r','signal'],
 ['nerulW','नेरुळ स्टेशन (प.)',L(Q('नेरुळ रेल्वे')),S[6],'#fff','l','train'],
 ['mall','सीवूड्स मॉल',L(Q('सीवूड्स मॉल हा')),S[7],'#fff','l','mall'],
 ['fly','राजीव गांधी पूल',L(Q('राजीव गांधी पुलाचा')),S[6],N.green,'r','bridge'],
 ['lake18','सेक्टर 18 तलाव',L(Q('नेरुळ सेक्टर अठरा')),S[6],'#fff','l','lake'],
 ['balaji','बालाजी मंदिर',L(Q('बालाजी')),S[6],N.green,'l','temple'],
 ['terna','तेरणा हॉस्पिटल',L(Q('तेरणा')),S[6],N.green,'r','hospital'],
 ['dmart','डी मार्ट',L(Q('डी मार्ट')),S[7],N.green,'l','cart'],
 ['savla','सावला चौक',L(Q('सावला चौक')),S[7],N.green,'r','signal'],
 ['akshar','अक्षर सिग्नल · सेक्टर 50',L(Q('अक्षर सिग्नल')),S[7],N.green,'r','signal'],
 ['jewel','ज्वेल ऑफ नवी मुंबई',L(S[8]),END+1,'#fff','l','lake'],
];
// place icons (user notes 4 Dec 2026: station, mall and every other place gets its own element) - plain drawn symbols, no brand logos
const ICN={
 signal:`<svg class="sg" viewBox="0 0 40 80" width="34" style="overflow:visible"><rect x="6" y="2" width="28" height="70" rx="10" fill="#1d2433" stroke="#fff" stroke-width="3"/><circle class="l0" cx="20" cy="17" r="8" fill="#ff3b30"/><circle class="l1" cx="20" cy="37" r="8" fill="#ffb020"/><circle class="l2" cx="20" cy="57" r="8" fill="#22c55e"/></svg>`,
 train:`<svg viewBox="0 0 80 80" width="58"><rect x="12" y="6" width="56" height="56" rx="14" fill="#e8eefc" stroke="#0b1630" stroke-width="4"/><rect x="20" y="16" width="40" height="20" rx="4" fill="#3b6fd8"/><circle cx="26" cy="48" r="5" fill="#ffb020"/><circle cx="54" cy="48" r="5" fill="#ffb020"/><path d="M22 64 L14 76 M58 64 L66 76" stroke="#0b1630" stroke-width="5" stroke-linecap="round"/></svg>`,
 mall:`<svg viewBox="0 0 80 80" width="58"><path d="M14 26 H66 L62 74 H18 Z" fill="#ff5fa2" stroke="#0b1630" stroke-width="4"/><path d="M28 30 V20 a12 12 0 0 1 24 0 V30" fill="none" stroke="#0b1630" stroke-width="5"/><rect x="26" y="44" width="28" height="6" rx="3" fill="#fff"/></svg>`,
 bridge:`<svg viewBox="0 0 90 60" width="62"><path d="M4 40 Q45 4 86 40" fill="none" stroke="#22c55e" stroke-width="7"/><rect x="2" y="38" width="86" height="8" fill="#e8eefc"/>${[18,32,45,58,72].map(x=>`<path d="M${x} ${x<45?40-(x-4)*.75:40-(86-x)*.75} V38" stroke="#22c55e" stroke-width="3"/>`).join('')}<path d="M10 46 V58 M80 46 V58" stroke="#e8eefc" stroke-width="6"/></svg>`,
 lake:`<svg viewBox="0 0 80 60" width="56"><ellipse cx="40" cy="30" rx="36" ry="24" fill="#2f7fd1" stroke="#fff" stroke-width="3"/><path d="M18 26 q6 -6 12 0 t12 0 t12 0 M22 38 q6 -6 12 0 t12 0" fill="none" stroke="#bfe0ff" stroke-width="4" stroke-linecap="round"/></svg>`,
 temple:`<svg viewBox="0 0 80 80" width="56"><path d="M40 4 L52 30 H28 Z" fill="#ffb020" stroke="#0b1630" stroke-width="3"/><rect x="22" y="30" width="36" height="34" fill="#ffd27a" stroke="#0b1630" stroke-width="3"/><path d="M34 64 V48 a6 6 0 0 1 12 0 V64" fill="#b8741a"/><rect x="14" y="64" width="52" height="10" fill="#ffb020" stroke="#0b1630" stroke-width="3"/><path d="M40 4 V0" stroke="#ff3b30" stroke-width="4"/></svg>`,
 hospital:`<svg viewBox="0 0 80 80" width="56"><rect x="8" y="8" width="64" height="64" rx="14" fill="#fff" stroke="#0b1630" stroke-width="4"/><path d="M32 20 H48 V32 H60 V48 H48 V60 H32 V48 H20 V32 H32 Z" fill="#ff3b30"/></svg>`,
 cart:`<svg viewBox="0 0 80 70" width="56"><path d="M6 10 H18 L28 46 H62 L70 20 H22" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="32" cy="58" r="6" fill="#22c55e"/><circle cx="58" cy="58" r="6" fill="#22c55e"/></svg>`,
};
const pinHtml=PINS.map(([k,t,,,c,side,ic])=>{const [x,y]=P[k];return `<div class="pin p_${k}" style="position:absolute;left:${x}px;top:${y}px;opacity:0">
  <div style="position:absolute;left:-17px;top:-17px;width:34px;height:34px;border-radius:50%;background:${c};border:7px solid ${N.ink};box-shadow:0 0 0 4px ${c},0 0 26px ${c}"></div>
  <div class="lb" style="position:absolute;${side==='l'?'right:30px':'left:30px'};top:-38px;display:flex;align-items:center;gap:12px;white-space:nowrap;background:${N.card};color:${N.ink};font:800 38px/1 P;padding:8px 16px 6px 10px;border-radius:14px;box-shadow:0 8px 20px rgba(0,0,0,.45)"><span style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:12px;background:${N.ink}">${ICN[ic]||''}</span><span style="padding-top:6px">${t}</span></div></div>`}).join('');
// camera keyframes (map px centre, scale: 1 = one map px per screen px)
const CK=[[-1,1080,1960,.5],[S[1]+.3,1000,1900,.55],
 [L(Q('टी एस चाणक्य'))+.6,755,2280,1.55],[L(Q('वजराणी सिग्नल'))+.6,728,1650,1.55],[L(Q('वाशीहून'))+.6,745,1960,1.2],
 [L(Q('नेरुळ रेल्वे'))+.6,1320,1470,1.65],[L(Q('सीवूड्स मॉल हा'))+.6,1310,2170,1.6],[L(Q('रस्ता बंद असेल'))+.7,1290,1820,1.15],[L(Q('राजीव गांधी पुलाचा'))+.9,1310,1490,.95],
 [L(Q('नेरुळ सेक्टर अठरा'))+.6,1050,1470,1.65],[L(Q('तेरणा'))+.6,1190,1530,1.5],[L(Q('पूल मार्गे'))+.6,1250,1230,1.0],
 [L(Q('सीवूड्स मॉलकडून'))+.6,1270,2200,1.65],[L(Q('डी मार्ट'))+.6,1190,2420,1.55],[L(Q('सावला चौक'))+.6,1250,2530,1.45],[L(Q('अक्षर सिग्नल'))+.6,1110,2660,1.2],
 [S[7]+.6,745,1960,1.2],[S[8]+.6,880,2000,1.2],[L(Q('स्ट्रीट सर्किटवर'))+.7,860,1990,1.35],[S[9]+.5,950,1980,.85]];
const CAM=[];for(const k of CK){const l=CAM[CAM.length-1];if(l&&k[0]<l[0]+.95)k[0]=l[0]+.95;CAM.push(k)}
const camAtT=t=>{let i=0;while(i<CAM.length-1&&t>=CAM[i+1][0])i++;const a=CAM[i],b=CAM[Math.min(i+1,CAM.length-1)];
  if(a===b)return a.slice(1);const p=E.inout(clamp((t-b[0]+.9)/.9));return [lerp(a[1],b[1],p),lerp(a[2],b[2],p),lerp(a[3],b[3],p)]};
A({t0:-.2,t1:END+1,x:540,y:960,w:1080,cls:'noshadow',z:5,enter:'fade',din:.01,float:0,
  html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden;background:#f2efe9"><div class="mp" style="position:absolute;left:0;top:0;width:2160px;height:3840px;transform-origin:0 0">
    <img src="a/map.png" style="position:absolute;left:0;top:0;width:2160px;height:3840px"><div class="rdim" style="position:absolute;left:0;top:0;width:2160px;height:3840px;background:#1a2233;opacity:0"></div>
    <svg viewBox="0 0 2160 3840" width="2160" height="3840" style="position:absolute;left:0;top:0;overflow:visible">${routeSvg}<g class="cars"></g><g class="rail"><path id="railp" d="${pd(MAP.rail)}" fill="none" stroke="none"/></g></svg>
    <div class="bld st" style="position:absolute;left:${MAP.pins.station[0]+60}px;top:${MAP.pins.station[1]-190}px;width:260px;opacity:0">
      <svg viewBox="0 0 260 200" width="260" style="filter:drop-shadow(0 10px 12px rgba(0,0,0,.3))">
       <rect x="8" y="150" width="244" height="14" rx="4" fill="#bfb6a6"/>
       <path d="M4 104 L130 70 L256 104 Z" fill="#8a1c2b" stroke="#5a0f1a" stroke-width="3"/>
       <rect x="24" y="104" width="212" height="48" fill="#f4ead8" stroke="#8a6d4a" stroke-width="3"/>
       ${[0,1,2,3,4].map(i=>`<path d="M${38+i*40} 152 V124 a12 12 0 0 1 24 0 V152 Z" fill="#6b4a2b"/>`).join('')}
       <rect x="70" y="20" width="120" height="44" rx="6" fill="#ffd400" stroke="#111" stroke-width="4"/>
       <text x="130" y="52" text-anchor="middle" font-family="P" font-weight="900" font-size="30" fill="#111">नेरुळ</text>
       <rect x="92" y="64" width="6" height="12" fill="#333"/><rect x="162" y="64" width="6" height="12" fill="#333"/></svg></div>
    <div class="bld ml" style="position:absolute;left:${MAP.pins.mall[0]+50}px;top:${MAP.pins.mall[1]-250}px;width:300px;opacity:0">
      <svg viewBox="0 0 300 230" width="300" style="filter:drop-shadow(0 12px 14px rgba(0,0,0,.3))">
       <defs><linearGradient id="gls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset=".5" stop-color="#5aa7e6"/><stop offset="1" stop-color="#2d6fb3"/></linearGradient></defs>
       <rect x="10" y="196" width="280" height="14" rx="5" fill="#c9c2b5"/>
       <path d="M24 196 V70 Q24 52 44 52 H256 Q276 52 276 70 V196 Z" fill="#f2f2f4" stroke="#9aa3ad" stroke-width="3"/>
       <path d="M40 186 V82 H260 V186 Z" fill="url(#gls)"/>
       ${[0,1,2,3,4,5,6].map(i=>`<path d="M${70+i*30} 82 V186" stroke="#e8f4ff" stroke-width="3" opacity=".8"/>`).join('')}<path d="M40 118 H260 M40 152 H260" stroke="#e8f4ff" stroke-width="3" opacity=".8"/>
       <path d="M110 196 V160 H190 V196" fill="#1d2b3f"/><path d="M96 160 H204 L196 148 H104 Z" fill="#e0457b"/>
       <rect x="96" y="18" width="108" height="36" rx="10" fill="#e0457b"/><text x="150" y="44" text-anchor="middle" font-family="P" font-weight="900" font-size="24" fill="#fff">MALL</text>
       <circle cx="20" cy="190" r="14" fill="#5cb85c"/><circle cx="282" cy="190" r="14" fill="#5cb85c"/></svg></div>
    ${[0,1,2,3].map(i=>`<div class="cch cch${i}" style="position:absolute;left:0;top:0;width:96px;height:34px;opacity:0"><svg viewBox="0 0 96 34" width="96"><rect x="1" y="2" width="94" height="30" rx="${i===0?14:6}" fill="#eeeeee" stroke="#2b2b2b" stroke-width="2.5"/><rect x="1" y="20" width="94" height="6" fill="#7a1f5c"/>${[0,1,2,3,4].map(j=>`<rect x="${10+j*16}" y="8" width="10" height="9" rx="2" fill="#2f4f7a"/>`).join('')}</svg></div>`).join('')}<div class="ar_s" style="position:absolute;left:${P.area_seawoods[0]-300}px;top:${P.area_seawoods[1]-300}px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(255,176,32,.35),rgba(255,176,32,.12) 60%,rgba(255,176,32,0) 70%);border:8px solid rgba(255,176,32,.7);opacity:0"></div><div class="ar_n" style="position:absolute;left:${P.area_nerul[0]-300}px;top:${P.area_nerul[1]-300}px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(34,197,94,.3),rgba(34,197,94,.1) 60%,rgba(34,197,94,0) 70%);border:8px solid rgba(34,197,94,.7);opacity:0"></div><div class="flag" style="position:absolute;left:${MAP.pins.chanakya[0]-130}px;top:${MAP.pins.chanakya[1]-130}px;width:110px;height:80px;opacity:0;background:conic-gradient(#111 25%,#fff 0 50%,#111 0 75%,#fff 0) 0 0/26px 26px;border:5px solid #fff;border-radius:8px;box-shadow:0 8px 20px rgba(0,0,0,.5)"></div>${pinHtml}</div>
    <div class="dim" style="position:absolute;inset:0;background:#f7f4ee;opacity:0"></div></div>`,
  draw:(t,lt,oo)=>{const [cx,cy,s]=camAtT(t);const m=oo.el.querySelector('.mp');m.style.transform=`translate(${540-cx*s}px,${960-cy*s}px) scale(${s})`;
    for(const [id,,,,dash,t0,dur] of ROUTES){const p=oo.el.querySelector('#r_'+id);if(!p._L)p._L=p.getTotalLength();const k=clamp((t-t0)/dur);
      p.setAttribute('opacity',k>0?1:0);if(dash&&k>=1){p.style.strokeDasharray='34 22';p.style.strokeDashoffset=-t*60}else{p.style.strokeDasharray=p._L;p.style.strokeDashoffset=p._L*(1-E.out(k))}}
    for(const [k,,t0,t1] of PINS){const e=oo.el.querySelector('.p_'+k);const a=Math.min(clamp((t-t0)/.3),1-clamp((t-t1+.3)/.3));e.style.opacity=a;
      e.style.transform=`scale(${(1/Math.max(.55,s))*(a<1&&t<t1-.3?.6+.4*E.back(a):1)})`;e.style.transformOrigin='0 0'}
    // the two Palm Beach carriageways: moving arrows on the green one, a ✗ on the red one (drawn into the svg once)
    const g=oo.el.querySelector('.cars');if(!g._made){g._made=1;g.innerHTML=[0,1,2,3].map(i=>`<path class="ar ar${i}" d="M-26 -18 L22 0 L-26 18 Z" fill="#fff" opacity="0"/>`).join('')+`<text class="xx" font-family="P" font-weight="900" font-size="120" fill="${N.red}" opacity="0" text-anchor="middle">✗</text>`}
    const pO=oo.el.querySelector('#r_pbO'),tO=L(Q('दोन्ही बाजूंची'))+.8,show=t>tO&&t<S[4];
    for(let i=0;i<4;i++){const a=g.querySelector('.ar'+i);if(!show){a.setAttribute('opacity',0);continue}
      const L0=pO._L||pO.getTotalLength(),dir=i%2?1:-1,u=((t-tO)*.12+i*.25)%1,d=dir>0?u*L0:(1-u)*L0;const q=pO.getPointAtLength(d),q2=pO.getPointAtLength(Math.min(L0,Math.max(0,d+dir*6)));
      a.setAttribute('transform',`translate(${q.x} ${q.y}) rotate(${Math.atan2(q2.y-q.y,q2.x-q.x)*180/Math.PI})`);a.setAttribute('opacity',1)}
    const xx=g.querySelector('.xx'),tx=L(Q('जाणारी वाहतूक बंद'))+.8;const pc=oo.el.querySelector('#r_pbC');if(t>tx&&t<S[4]){const q=pc.getPointAtLength((pc._L||pc.getTotalLength())*.5);xx.setAttribute('x',q.x-60);xx.setAttribute('y',q.y+40);xx.setAttribute('opacity',Math.min(1,(t-tx)/.2))}else xx.setAttribute('opacity',0);
    {const on=t>S[4]-.3&&t<S[7];const a=on?Math.min(clamp((t-S[4]+.3)/.4),clamp((S[7]-t)/.3)):0;
     for(const c of ['.st','.ml']){const b=oo.el.querySelector(c);b.style.opacity=a;b.style.transform=`scale(${(.6+.4*E.back(clamp((t-S[4]+.3)/.5)))/Math.max(.6,s)})`;b.style.transformOrigin='50% 100%'}
     const rp=oo.el.querySelector('#railp');if(!rp._L)rp._L=rp.getTotalLength();
     for(let i=0;i<4;i++){const c=oo.el.querySelector('.cch'+i);if(a<=0){c.style.opacity=0;continue}
       const d=((t-S[4])*150+rp._L*.15)%(rp._L+500)-i*100;if(d<0||d>rp._L){c.style.opacity=0;continue}
       const q=rp.getPointAtLength(d),q2=rp.getPointAtLength(Math.min(rp._L,d+5));c.style.opacity=a;
       c.style.transform=`translate(${q.x-48}px,${q.y-17}px) rotate(${Math.atan2(q2.y-q.y,q2.x-q.x)*180/Math.PI}deg)`}}
    {const f=oo.el.querySelector('.flag'),tf=L(Q('स्ट्रीट सर्किटवर'))+1.2;f.style.opacity=t>tf&&t<S[9]?clamp((t-tf)/.3):0;f.style.transform=`skewY(${Math.sin(t*6)*6}deg)`}
    // opening: Palm Beach Road glows, Seawoods / Nerul pulse on their words, all fade before the time card; the full-road glow hides after it
    {const pf=oo.el.querySelector('#r_pbF');if(t>S[2]-.1)pf.setAttribute('opacity',Math.max(0,1-(t-S[2]+.1)/.4));
     for(const [c,w] of [['.ar_s',Q('सीवूड्स नेरुळ')],['.ar_n',Q('नेरुळ परिसरात')]]){const e=oo.el.querySelector(c),k=Math.min(clamp((t-L(w))/.4),clamp((S[2]-t)/.3));e.style.opacity=k;e.style.transform=`scale(${.6+.4*E.back(clamp((t-L(w))/.5))+.05*Math.sin(t*5)})`}}
    // signal lights cycle red → amber → green
    oo.el.querySelectorAll('.sg').forEach((g,i)=>{const ph=Math.floor(t/.7+i*.9)%3;for(let j=0;j<3;j++){const c=g.querySelector('.l'+j);c.setAttribute('opacity',j===ph?1:.22);c.style.filter=j===ph?'drop-shadow(0 0 6px '+['#ff3b30','#ffb020','#22c55e'][j]+')':'none'}});
    // race: dim the rest of the map, fade other routes, make the track glow
    {const k=t>S[8]-.2&&t<S[9]?Math.min(clamp((t-S[8]+.2)/.5),clamp((S[9]-t)/.4)):0;oo.el.querySelector('.rdim').style.opacity=k*.5;
     for(const [id] of ROUTES){const p=oo.el.querySelector('#r_'+id);if(id==='race'){p.setAttribute('stroke-width',18+12*k)}else if(k>0&&+p.getAttribute('opacity')>0)p.setAttribute('opacity',1-.8*k)}}
    // dim the map under the time card and the outro
    const dm=oo.el.querySelector('.dim');let o=0;if(t>S[2]-.2&&t<S[3])o=.55*Math.min(clamp((t-S[2]+.2)/.4),clamp((S[3]-t)/.3));if(t>S[9]-.2)o=.55*clamp((t-S[9]+.2)/.4);dm.style.opacity=o}});
sfx(L(Q('जाणारी वाहतूक बंद'))+.8,'impact_bass',.4);sfx(L(Q('दोन्ही बाजूंची')),'pop',.45);sfx(L(Q('रस्ता बंद असेल')),'pop_ui',.45);sfx(L(Q('राजीव गांधी पुलाचा')),'swoosh',.4);
sfx(L(Q('बालाजी')),'pop_ui',.4);sfx(L(Q('डी मार्ट')),'pop_ui',.4);sfx(L(Q('स्ट्रीट सर्किटवर')),'whoosh_deep',.35);

// ---------------- hook: Flow night-race photo with a chequered-flag wipe, then it dissolves into the map ----------------
// hook = Flow (Omni 1.2 Flash, 6 s, 720p→1080p, 18 credits) video of Palm Beach Road at night, as a 30 fps frame sequence (user note #10),
// cropped to hide Flow's corner mark; frames swap on seek so the render stays frame-exact
const HOOKN=156;
A({t0:-.2,t1:S[1]+.6,x:540,y:960,w:1080,cls:'noshadow',z:8,enter:'fade',din:.01,exit:'fade',dout:.6,float:0,
  html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden">${[...Array(HOOKN)].map((_,i)=>`<img class="hf hf${i}" src="a/hook/f_${String(i+1).padStart(3,'0')}.jpg" style="position:absolute;inset:0;width:1080px;height:1920px;display:none">`).join('')}</div>`,
  draw:(t,lt,oo)=>{const f=Math.max(0,Math.min(HOOKN-1,Math.floor(Math.max(0,t)*30)));if(oo._f!==f){if(oo._f!==undefined)oo.el.querySelector('.hf'+oo._f).style.display='none';oo.el.querySelector('.hf'+f).style.display='block';oo._f=f}}});
A({t0:-.2,t1:.55,x:540,y:960,w:1080,cls:'noshadow',z:720,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div class="cf" style="width:1080px;height:1920px;background:conic-gradient(#000 25%,#fff 0 50%,#000 0 75%,#fff 0) 0 0/120px 120px"></div>`,
  fn:(t)=>({dx:lerp(0,1200,E.in3(clamp((t+.05)/.5)))})});
sfx(0,'whoosh',.5);sfx(.05,'impact_bass',.3);

// ---------------- news frame: logo, lower-third, ticker, OSM credit ----------------
A({t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,html:`<div style="background:rgba(255,255,255,.95);border:3px solid #d9c7a3;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(0,0,0,.18)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const LT=(t0,t1,txt)=>A({t0,t1:t1-.1,x:540,y:1462,w:1000,cls:'chipw noshadow',z:60,enter:'left',din:.4,exit:'fade',dout:.2,float:0,sfx:'pop_ui',sfxv:.35,
  html:`<div style="display:inline-flex;align-items:stretch;border-radius:14px;overflow:hidden;box-shadow:0 12px 30px rgba(0,0,0,.5)"><span style="background:${N.red};color:#fff;font:800 36px/1 P;padding:18px 20px 12px">वाहतूक अपडेट</span><span style="background:${N.card};color:${N.ink};font:800 40px/1 P;padding:16px 24px 12px;white-space:nowrap">${txt}</span></div>`});
LT(.1,S[1],'नवी मुंबई · Night Street Race');LT(S[1],S[2],'पाम बीच रोड · सीवूड्स · नेरुळ');LT(S[3],S[4],'पाम बीच रोड');LT(S[4],S[5],'नेरुळ स्टेशन → सीवूड्स मॉल');
LT(S[5],S[6],'सेक्टर 18 → सीवूड्स मॉल');LT(S[6],S[7],'सीवूड्स मॉल → नेरुळ / वाशी');LT(S[7],S[8],'आपत्कालीन वाहनं');LT(S[8],S[9],'Formula 4 · Night Street Race');
const TK='3 डिसें संध्या 6 → 7 डिसें सकाळी 7   ·   लाल = बंद   ·   हिरवा = पर्यायी मार्ग   ·   आपत्कालीन वाहनांना सूट   ·   ';
A({t0:S[1],t1:S[9],x:540,y:1572,w:1080,cls:'noshadow',z:58,enter:'up',din:.4,exit:'fade',dout:.2,float:0,
  html:`<div style="height:50px;background:${N.amber};overflow:hidden;white-space:nowrap;box-shadow:0 -6px 20px rgba(0,0,0,.35)"><span class="tk" style="display:inline-block;font:800 28px/50px P;color:${N.ink};padding-left:20px">${TK.repeat(4)}</span></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.tk').style.transform=`translateX(${-(lt*110)%1400}px)`}});
A({t0:.2,t1:END+1,x:540,y:1522,w:1000,cls:'chipw noshadow',z:58,enter:'fade',din:.3,float:0,html:`<div style="display:inline-block;background:rgba(255,255,255,.85);border-radius:8px;padding:6px 10px 3px;font:600 20px/1 P;color:#4b5563">Map data © OpenStreetMap contributors · नकाशा: OpenStreetMap</div>`});

// ---------------- scene cards ----------------
const CHIP=(t0,t1,y,html,o={})=>A(Object.assign({t0,t1:t1-.12,x:540,y,w:1000,cls:'chipw noshadow',z:62,enter:'pop',din:.35,exit:'fade',dout:.2,float:.12,sfx:'pop_ui',sfxv:.4,
  html:`<span style="display:inline-block;background:${o.bg||N.card};color:${o.col||N.ink};border:${o.bd||'none'};font:800 ${o.fs||40}px/1.25 P;padding:16px 26px 12px;border-radius:16px;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45);text-align:center">${html}</span>`},o));
// time card
A({t0:L(S[2]),t1:S[3]-.12,x:540,y:960,w:800,cls:'noshadow',z:62,enter:'zoom',din:.4,exit:'fade',dout:.25,float:.1,sfx:'whoosh_deep',sfxv:.3,
  html:`<div style="background:${N.card};border-radius:28px;padding:34px 30px;text-align:center;color:${N.ink};box-shadow:0 24px 60px rgba(0,0,0,.55)">
   <div style="font:700 32px/1 P;color:#5a6378;letter-spacing:2px">कालावधी</div>
   <div class="a" style="font:900 62px/1.25 P;margin-top:18px;opacity:0">3 डिसें · संध्या 6:00</div>
   <div class="ar" style="font:900 56px/1 P;color:${N.amber};margin:6px 0;opacity:0">↓</div>
   <div class="b" style="font:900 62px/1.25 P;color:${N.red};opacity:0">7 डिसें · सकाळी 7:00</div></div>`,
  draw:(t,lt,oo)=>{const ta=L(Q('तीन डिसेंबर')),tb=L(Q('सात डिसेंबर'));oo.el.querySelector('.a').style.opacity=clamp((t-ta)/.25);oo.el.querySelector('.ar').style.opacity=clamp((t-tb+.3)/.25);oo.el.querySelector('.b').style.opacity=clamp((t-tb)/.25)}});
sfx(L(Q('तीन डिसेंबर')),'pop',.45);sfx(L(Q('सात डिसेंबर')),'pop',.45);
// Palm Beach
CHIP(L(Q('जाणारी वाहतूक बंद'))+.6,S[4],930,`वाशी → बेलापूर <span style="color:${N.red}">बंद ✗</span>`,{x:660,w:400,fs:32});
CHIP(L(Q('दोन्ही बाजूंची')),S[4],1030,`बेलापूर-वाशी मार्गिका<br><span style="color:${N.green}">दोन्ही दिशा ⇅</span>`,{x:660,w:400,fs:30});
// Nerul station → mall
CHIP(L(Q('रस्ता बंद असेल')),S[5],1250,`नेरुळ स्टेशन → सीवूड्स मॉल <span style="color:${N.red}">बंद</span>`,{fs:36});
CHIP(L(Q('राजीव गांधी पुलाचा')),S[5],1360,`<span style="color:${N.green}">पर्याय: राजीव गांधी पूल ✓</span>`,{fs:36});
// sector 18 / mall routes
CHIP(L(Q('बालाजी')),S[6],1360,`<span style="color:${N.green}">बालाजी मंदिर → तेरणा → राजीव गांधी पूल</span>`,{fs:32});
// (D-Mart → Savla → Akshar chip removed: the pins already name each stop)
// exempt
{const t0=L(S[7]);
 A({t0,t1:S[8]-.12,x:540,y:1150,w:900,cls:'chipw noshadow',z:62,enter:'up',din:.4,exit:'fade',dout:.2,float:.1,sfx:'pop',sfxv:.45,
   html:`<div style="display:flex;justify-content:center;gap:22px">${[['🚓','पोलीस'],['🚒','अग्निशमन'],['🚑','रुग्णवाहिका']].map(([e,n],i)=>`<div class="v v${i}" style="background:${N.card};border-radius:20px;padding:16px 20px 12px;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.45);opacity:0"><div style="font:400 64px/1 sans-serif">${e}</div><div style="font:800 30px/1.3 P;color:${N.ink}">${n}</div></div>`).join('')}</div>`,
   draw:(t)=>{for(const [i,w] of [[0,'पोलीस'],[1,'अग्निशमन'],[2,'रुग्णवाहिका']]){const e=document.querySelector('.v'+i);if(!e)continue;const k=clamp((t-L(Q(w)))/.3);e.style.opacity=k;e.style.transform=`translateY(${(1-E.back(k))*40}px)`}}});
 CHIP(L(Q('सूट देण्यात')),S[8],1340,'आपत्कालीन वाहनांना सूट ✓',{bg:N.green,col:'#fff',fs:42});}
// race
// (chequered flag now sits on the map at the start line, inside the map layer)
CHIP(L(Q('चार ते सहा')),S[9],1250,`Formula 4 · <span style="color:${N.amber}">4-6 डिसें</span>`,{fs:42});
CHIP(L(Q('पावणे चार')),S[9],1360,`स्ट्रीट सर्किट · <span style="color:${N.amber}">~3.7 km</span>`,{fs:38});
CHIP(L(Q('प्रवासापूर्वी')),S[9],560,'प्रवासापूर्वी वाहतूक पोलिसांच्या सूचना तपासा',{fs:32,bg:N.amber});

// ---------------- outro ----------------
A({t0:L(S[9]),t1:END+1,x:540,y:820,w:600,cls:'noshadow',z:70,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.15,
  html:`<div style="background:#fff;border:5px solid #d9c7a3;border-radius:30px;padding:50px 56px;box-shadow:0 20px 50px rgba(0,0,0,.25)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(Q('आमच्या पेजला')),END+1,Q('फॉलो'),{y:1180,col:N.red});
A({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1380,w:960,cls:'chipw noshadow',z:70,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:rgba(255,255,255,.94);border:2px solid #d9c7a3;border-radius:16px;padding:12px 20px;font:600 21px/1.5 P;color:#4b5563">* स्रोत: नवी मुंबई वाहतूक पोलीस अधिसूचना (बातम्यांनुसार), दि. 3 डिसें 2026 · नकाशा © OpenStreetMap contributors<br>मार्ग OpenStreetMap रस्त्यांवरून काढलेले · प्रवासापूर्वी वाहतूक पोलिसांच्या सूचना तपासा</div>`});

{const PRI={impact_bass:3,stamp:3,thud:2,click:2,ticks:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
