// मेट्रो नदीखालून कशी धावते (13 Dec 2026). Look "Cut-section" on the house page (look.md, option A).
// White page + dot grid, logo plate + section chip, white cards. Colours by meaning: aqua = water, concrete grey = rings,
// safety yellow = TBM + number pills, red = water pushing in, navy = inside pressure / headings, green = sealed / dry.
// Every element at its spoken word minus 0.12 s (L). Times come from site/cues.js through Q('script words').
// Calm motion: soft fade-rise, no punch / shake / float, no progress bar. Scene change = small dive (old card grows + fades, new one settles).
const C={ink:'#27272A',nv:'#1E3A8A',nvL:'#E0E7FF',red:'#DC2626',redL:'#FEE2E2',grn:'#16A34A',grnL:'#DCFCE7',th:'#A8977F',sl:'#52525B',ln:'#E4E4E7',
 aq:'#39B8D8',aqL:'#D6F1F8',aqD:'#1E8FAE',rock:'#E9E4DA',rockL:'#CFC7B8',mud:'#B7A48A',mudD:'#8A6B4F',con:'#9AA3AD',conD:'#6B7480',yl:'#FFD84D',air:'#F4F4F5',dk:'#1F2937'};
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
{const st=document.createElement('style');st.textContent=`
#root{background:#F6F5F1!important;color:${C.ink}}
#grid{display:block!important;position:absolute;inset:-120px;opacity:.7!important;background-image:radial-gradient(rgba(168,151,127,.38) 2.5px,transparent 3px)!important;background-size:54px 54px!important;-webkit-mask-image:none!important}
#spot,#tint,#vig{display:none!important}#grain{opacity:.02!important}
.cd{background:#fff;border:3px solid ${C.th};border-radius:26px;box-shadow:0 22px 44px rgba(39,39,42,.12),0 3px 10px rgba(39,39,42,.06);color:${C.ink};text-align:center}
.cs{overflow:hidden;line-height:0}.cs svg{display:block}
.pl{display:inline-block;border-radius:999px;padding:16px 34px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 12px 26px rgba(39,39,42,.15)}
.pl.k{background:${C.ink};color:#fff}.pl.r{background:${C.red};color:#fff}.pl.g{background:${C.grn};color:#fff}.pl.n{background:${C.nv};color:#fff}.pl.y{background:${C.yl};color:${C.ink}}.pl.w{background:#fff;color:${C.ink};border:3px solid ${C.th}}
.hd{font:900 60px/1.5 P;color:${C.ink};text-align:center}
.nb{display:inline-flex;width:88px;height:88px;border-radius:50%;background:${C.nv};color:#fff;font:900 56px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:20px}
.rv{display:inline-block}.rvb{display:block}
.pen{fill:none;stroke:${C.red};stroke-width:14;stroke-linecap:round}
svg text{font-family:P}
`;document.head.appendChild(st)}

// ---------- drawings ----------
const CHK=(w=64)=>`<svg viewBox="0 0 100 100" width="${w}" style="vertical-align:middle"><circle cx="50" cy="50" r="46" fill="${C.grn}"/><path d="M28 52 l15 15 30 -32" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const TX=(x,y,s,fs=38,fill=C.ink,ex='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${fill}" ${ex}>${s}</text>`;
const AR=(x1,y1,x2,y2,col,sw=12,ex='')=>{const a=Math.atan2(y2-y1,x2-x1),h=sw*2.4,bx=x2-Math.cos(a)*h,by=y2-Math.sin(a)*h,px=Math.sin(a)*h*.75,py=-Math.cos(a)*h*.75;
  return `<g ${ex}><path d="M${x1} ${y1} L${bx} ${by}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${x2} ${y2} L${bx+px} ${by+py} L${bx-px} ${by-py} Z" fill="${col}"/></g>`};
const ROCKL=(w,h,seed=3)=>{const R=rnd(seed);let s='';for(let i=0;i<Math.round(w*h/26000);i++){const x=R()*w,y=R()*h,l=40+R()*90;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} h${l.toFixed(0)}" stroke="${C.rockL}" stroke-width="5" stroke-linecap="round"/>`}return s};
const TRAIN=(cx,cy,r)=>`<g><rect x="${cx-r*.62}" y="${cy-r*.62}" width="${r*1.24}" height="${r*1.3}" rx="${r*.2}" fill="${C.aq}" stroke="${C.ink}" stroke-width="5"/><rect x="${cx-r*.46}" y="${cy-r*.46}" width="${r*.92}" height="${r*.5}" rx="${r*.08}" fill="#EAF8FC"/><rect x="${cx-r*.62}" y="${cy+r*.14}" width="${r*1.24}" height="${r*.12}" fill="#fff"/><circle cx="${cx-r*.36}" cy="${cy+r*.46}" r="${r*.09}" fill="${C.yl}"/><circle cx="${cx+r*.36}" cy="${cy+r*.46}" r="${r*.09}" fill="${C.yl}"/></g>`;
const DROP=(cls,x,y,r=20)=>`<path class="${cls}" d="M0 ${-r*1.6} C${r*.9} ${-r*.3} ${r} ${r*.3} 0 ${r} C${-r} ${r*.3} ${-r*.9} ${-r*.3} 0 ${-r*1.6}Z" fill="${C.aq}" stroke="${C.aqD}" stroke-width="3" transform="translate(${x} ${y})" opacity="0"/>`;
// annular sector (ring segment) centred cx,cy between r0 and r1, angles in degrees
const SEG=(cx,cy,r0,r1,a0,a1,fill)=>{const p=(r,a)=>`${(cx+r*Math.cos(a*Math.PI/180)).toFixed(1)} ${(cy+r*Math.sin(a*Math.PI/180)).toFixed(1)}`;
  return `<path d="M${p(r1,a0)} A${r1} ${r1} 0 0 1 ${p(r1,a1)} L${p(r0,a1)} A${r0} ${r0} 0 0 0 ${p(r0,a0)} Z" fill="${fill}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`};
const RINGICON=(w=120)=>`<svg viewBox="0 0 120 120" width="${w}">${[0,1,2,3,4,5].map(i=>SEG(60,60,34,54,i*60-88,i*60-32,C.con)).join('')}</svg>`;
// TBM cut-away, side view, 960 x 560. Machine parts sit in <g class="mach"> so the ring scene can slide it forward.
const TBM=(o={})=>`<svg viewBox="0 0 960 560" width="100%">
 <rect width="960" height="560" fill="${C.rock}"/>${ROCKL(960,560,o.seed||5)}
 <rect x="700" y="0" width="260" height="560" fill="#DCEFF5"/>${(()=>{const R=rnd(9);let s='';for(let i=0;i<46;i++){const x=716+R()*236,y=10+R()*540;s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(4+R()*7).toFixed(0)}" fill="${R()<.5?C.mud:C.aq}" opacity=".75"/>`}return s})()}
 <rect x="0" y="160" width="${o.bore||722}" height="240" fill="${C.air}"/>
 ${[0,1,2,3,4].map(i=>`<rect x="${i*60}" y="160" width="60" height="24" fill="${C.con}" stroke="${C.ink}" stroke-width="3"/><rect x="${i*60}" y="376" width="60" height="24" fill="${C.con}" stroke="${C.ink}" stroke-width="3"/>`).join('')}
 <g class="newring" opacity="0"><rect x="300" y="160" width="60" height="24" fill="${C.yl}" stroke="${C.ink}" stroke-width="4"/><rect x="300" y="376" width="60" height="24" fill="${C.yl}" stroke="${C.ink}" stroke-width="4"/></g>
 <g class="mach" ${o.t?`data-t="${o.t}"`:''}>
  <rect x="300" y="168" width="300" height="224" rx="10" fill="${C.yl}" stroke="${C.ink}" stroke-width="6"/>
  <path d="M606 372 L380 262" stroke="${C.conD}" stroke-width="22" stroke-linecap="round"/><path d="M606 372 L380 262" stroke="#fff" stroke-width="6" stroke-dasharray="10 16" stroke-linecap="round"/>
  <rect x="330" y="196" width="70" height="46" rx="8" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
  <rect x="600" y="168" width="92" height="224" fill="#fff" stroke="${C.ink}" stroke-width="6"/>
  <clipPath id="ch${o.id||''}"><rect x="603" y="171" width="86" height="218"/></clipPath>
  <g clip-path="url(#ch${o.id||''})"><rect class="mk" x="600" y="${o.full?168:392}" width="92" height="${o.full?224:0}" fill="${C.mudD}"/>${(()=>{const R=rnd(4);let s='';for(let i=0;i<26;i++)s+=`<circle class="mkd" cx="${(608+R()*76).toFixed(0)}" cy="${(178+R()*204).toFixed(0)}" r="${(4+R()*5).toFixed(0)}" fill="${C.mud}" opacity="${o.full?1:0}"/>`;return s})()}</g>
  <rect x="692" y="150" width="30" height="260" rx="6" fill="${C.conD}" stroke="${C.ink}" stroke-width="6"/>
  <g class="teeth">${[0,1,2,3,4,5].map(i=>`<path d="M722 ${166+i*42} l18 12 -18 12z" fill="${C.ink}"/>`).join('')}</g>
 </g>${o.extra||''}</svg>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const q=(ph,af=-1)=>{try{return Q(ph,af)}catch(e){console.error(e.message);return Math.max(af,0)}};
const tV=83.35,END=86.4;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
const dive=(t,lt,o)=>({s:lerp(.9,1,E.out(clamp(lt/.5)))*(1+.12*E.in3(clamp((t-(o.t1-o.dout))/o.dout)))});
// children with data-t fade-rise in, data-d paths draw (all absolute voice-minus-L times); o.anim(t,el) = extra per-frame drawing
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);o.dw=[...o.el.querySelectorAll('[data-d]')].map(e=>[e,+e.dataset.d]);
    for(const [e] of o.dw){e.style.strokeDasharray='1'}}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px)`}
  for(const [e,dt] of o.dw){e.style.strokeDashoffset=1-E.inout(clamp((t-dt)/.55))}
  if(o.anim)o.anim(t,o.el)};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.55,exit:'fade',dout:.3,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||900,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45},o));
// scene card with an svg stage: small dive in, grows + fades out
const SC=(t0,t1,y,w,svg,o={})=>X(t0,t1+.18,540,y,w,`<div class="cd cs">${svg}</div>`,Object.assign({fn:dive,exit:'fade',dout:.32,z:30,sfx:'whoosh_deep',sfxv:.16},o));
const BIG='font-size:54px;padding:20px 44px 14px';
const HEAD=(tN,tT,t1,n,title)=>X(tN,t1,540,455,1000,`<div class="hd"><span class="nb">${n}</span><span class="rv" data-t="${L(tT)}" style="font-size:76px;color:${C.nv}">${title}</span></div>`,{dy:-30,z:44,sfx:'pop_ui',sfxv:.22});
const $=(el,s)=>el.querySelector(s),$$=(el,s)=>[...el.querySelectorAll(s)];
const sub=(a,b,t)=>E.inout(clamp((t-a)/(b-a)));

// ---------- cue times ----------
const tWhy=q('मग पाणी'),tTw=q('तुम्हाला वाटेल'),tAct=q('पण ॲक्च्युअली'),tSet=q('BKC ते धारावी'),t1s=q('नंबर एक'),t2s=q('नंबर दोन'),tL2=q('पण थांबा'),t3s=q('नंबर तीन'),
 tRec=q('दाब',57),tLine=q('आज याच'),tHome=q('म्हणून घर'),tC=q('आता तुम्ही'),tF=q('आणि अशा');

// ---------- HUD: logo chip, source note, section chip ----------
A({parent:hud(),t0:-.5,t1:L(tF),x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid ${C.th};border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(39,39,42,.10)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:L(tF),x:520,y:300,w:400,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.sl};text-align:left">मुंबई Metro 3 · BKC ते धारावी<br>आकडे 13 डिसें 2026 पर्यंत</div>`});
{const pc=(n,tx)=>`<div style="background:${C.nv};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 38px/1.2 P">${n}<span style="color:#C7D2FE"> · ${tx}</span></div>`;
 A({parent:hud(),t0:L(t1s),t1:L(tRec),x:880,y:300,w:250,cls:'noshadow',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:pc(1,'दाब'),
  texts:[[0,pc(1,'दाब')],[L(t2s),pc(2,'रिंग')],[L(t3s),pc(3,'गॅस्केट')]]});}

// ================= 1 · HOOK 0 - 8.7 : river cut-section, 10 m, "पाणी आत का येत नाही?" =================
{const t1=L(tTw),tR=L(q('मिठी')),tTide=q('भरती'),tMud=q('चिखल');
 X(0,t1,540,470,1000,`<div class="hd" style="font-size:78px;line-height:1.3;color:${C.nv}">मुंबईची मेट्रो<span class="rvb" data-t="${tR}" style="font-size:60px;color:${C.ink}">मिठी नदीच्या <span class="rv" data-t="${L(q('तळाखाली'))}" style="color:${C.aqD}">तळाखाली</span></span></div>`,{dy:0,din:.2});
 SC(0,t1,1050,940,`<svg viewBox="0 0 940 800" width="100%">
  <rect width="940" height="800" fill="#fff"/>
  <g fill="#D4D8DE"><rect x="40" y="96" width="50" height="104"/><rect x="100" y="56" width="62" height="144"/><rect x="778" y="76" width="56" height="124"/><rect x="844" y="120" width="60" height="80"/></g>
  <rect y="200" width="940" height="600" fill="${C.rock}"/>${ROCKL(940,600,7).replace(/M(\d+) (\d+)/g,(m,a,b)=>`M${a} ${+b+200}`)}
  <g data-t="${tR}">
   <rect class="tide" x="200" y="200" width="540" height="0" fill="${C.aq}"/>
   <path d="M200 200 H740 L704 326 H236 Z" fill="${C.aq}"/>
   <path d="M236 232 q22 -9 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0" stroke="#A9E4F3" stroke-width="5" fill="none"/>
   <path class="mud" d="M236 326 H704 L696 352 H244 Z" fill="${C.mud}"/>
   <rect x="182" y="168" width="18" height="34" fill="${C.conD}"/><rect x="740" y="168" width="18" height="34" fill="${C.conD}"/>
  </g>
  <g data-t="${L(q('वर नदी'))}">${TX(470,292,'नदी',50,'#fff')}</g>
  <g data-t="${L(tTide)}">${AR(120,262,120,222,C.aqD,10)}${TX(120,304,'भरती',40,C.aqD)}</g>
  <g data-t="${L(tMud)}"><path d="M790 340 H712" stroke="${C.mudD}" stroke-width="5"/>${TX(846,354,'चिखल',40,C.mudD)}</g>
  <g data-t="${L(q('मेट्रो'))}"><circle cx="470" cy="580" r="128" fill="${C.con}" stroke="${C.ink}" stroke-width="6"/><circle cx="470" cy="580" r="102" fill="${C.dk}"/>
   ${[0,1,2,3,4,5].map(i=>{const a=(i*60-60)*Math.PI/180;return `<path d="M${470+102*Math.cos(a)} ${580+102*Math.sin(a)} L${470+128*Math.cos(a)} ${580+128*Math.sin(a)}" stroke="${C.ink}" stroke-width="5"/>`}).join('')}${TRAIN(470,584,88)}</g>
  <g data-t="${L(q('साधारण'))}"><path d="M650 352 V452 M632 352 H668 M632 452 H668" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/></g>
  <g data-t="${L(q('दहा'))}"><rect x="684" y="366" width="216" height="74" rx="37" fill="${C.yl}" stroke="${C.ink}" stroke-width="4"/>${TX(792,420,'≈ 10 मीटर',40)}</g>
  <g class="push" data-t="${L(tWhy)}">${[380,470,560].map(x=>AR(x,362,x,434,C.red,13)).join('')}</g>
 </svg>`,{dy:0,din:.25,sfx:null,anim:(t,el)=>{const p=sub(L(tTide),L(tTide)+.6,t),h=26*p,r=$(el,'.tide');r.setAttribute('y',200-h);r.setAttribute('height',h);
   $(el,'.mud').setAttribute('fill',t>=L(tMud)&&t<L(tMud)+.7?C.mudD:C.mud);
   const k=clamp((t-L(tWhy))/.3)*Math.max(0,Math.sin((t-tWhy)*7))*10;$(el,'.push').style.transform=`translateY(${k}px)`}});
 sfx(L(q('दहा')),'pop_ui',.3);sfx(L(tTide),'water_drop',.3);
 P(tWhy,t1,540,1555,`पाणी <span class="rv" data-t="${L(q('आत का'))}">आत का येत नाही?</span>`,'r',{st:'font-size:60px;padding:22px 48px 14px',sfx:'impact_bass',sfxv:.25});
}

// ================= 2 · TWIST 8.7 - 15.9 : not the thick wall; three things, the third is the cleverest =================
{const t0=tTw,t1=L(tSet),tWall=q('भिंत खूप'),t3=q('तीन गोष्टींचा'),tTh=q('आणि तिसरी');
 X(t0,L(tAct),540,470,900,`<div class="hd" style="color:${C.sl}">तुम्हाला वाटेल…</div>`,{dy:-24});
 P(tAct,t1,540,470,'पण ॲक्च्युअली','k',{st:BIG,sfx:'pop_ui',sfxv:.3});
 SC(t0,t1,850,560,`<svg viewBox="0 0 560 500" width="100%"><rect width="560" height="500" fill="${C.rock}"/>${ROCKL(560,500,2)}
   <g data-t="${L(tWall)}"><circle cx="280" cy="236" r="190" fill="${C.con}" stroke="${C.ink}" stroke-width="6"/><circle cx="280" cy="236" r="92" fill="${C.dk}"/>${TRAIN(280,240,74)}
    <path d="M94 236 H184 M376 236 H466" stroke="${C.ink}" stroke-width="6" stroke-dasharray="4 10"/></g>
   <g data-t="${L(q('जाड असेल'))}"><rect x="130" y="424" width="300" height="62" rx="31" fill="#fff" stroke="${C.ink}" stroke-width="4"/>${TX(280,470,'खूप जाड भिंत?',36)}</g>
   <path class="pen" data-d="${L(tAct)}" pathLength="1" d="M70 40 L490 430"/><path class="pen" data-d="${L(tAct)+.18}" pathLength="1" d="M490 40 L70 430"/></svg>`,{w:560});
 X(q('खरा खेळ'),t1,540,1235,900,`<div class="hd" style="font-size:58px">खरा खेळ <span class="rv" data-t="${L(t3)}" style="color:${C.nv}">तीन गोष्टींचा</span></div>`,{dy:20});
 X(t3,t1,540,1420,900,`<div style="display:flex;gap:26px;justify-content:center">${[1,2,3].map(n=>`<span class="sl${n}" style="display:inline-flex;flex-direction:column;width:230px;height:200px;border-radius:24px;background:#fff;border:5px dashed ${C.th};align-items:center;justify-content:center"><b style="font:900 76px/1.1 P;color:${C.nv}">${n}</b><span style="font:800 52px/1.1 P;color:${C.th}">?</span></span>`).join('')}</div>`,
   {dy:24,sfx:'pop_ui',sfxv:.22,anim:(t,el)=>{const p=sub(L(tTh),L(tTh)+.35,t),s=$(el,'.sl3');s.style.background=p>0?C.yl:'#fff';s.style.borderColor=p>0?C.ink:C.th;s.style.transform=`scale(${1+.08*p})`}});
 P(q('सगळ्यात'),t1,540,1610,'तिसरी सगळ्यात हुशार','n',{st:'font-size:46px',sfx:'pop_ui',sfxv:.22});
}

// ================= 3 · SETUP 15.9 - 22 : BKC → धारावी long section, 1.5 km x 2, 484 m under the flowing river =================
{const t0=tSet,t1=L(t1s),tD=q('धारावी'),t15=q('दीड दीड'),tTwo=q('दोन बोगदे'),t4=q('चारशे'),tFl=q('थेट वाहत्या');
 X(t0,t1,540,470,1000,`<div class="hd" style="font-size:78px;color:${C.nv}">BKC <span class="rv" data-t="${L(tD)}">→ धारावी</span></div>`,{dy:-24});
 SC(t0,t1,960,960,`<svg viewBox="0 0 960 640" width="100%"><rect width="960" height="640" fill="#fff"/>
   <rect y="170" width="960" height="470" fill="${C.rock}"/>${ROCKL(960,470,8).replace(/M(\d+) (\d+)/g,(m,a,b)=>`M${a} ${+b+170}`)}
   <path d="M330 170 H690 L668 250 H352 Z" fill="${C.aq}"/><path class="wv" d="M360 196 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#A9E4F3" stroke-width="5" fill="none"/>${TX(510,236,'मिठी नदी',34,'#fff')}
   <g><rect x="40" y="330" width="150" height="190" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="92" y="170" width="46" height="160" fill="#fff" stroke="${C.ink}" stroke-width="6"/>${TX(115,440,'BKC',46,C.nv)}</g>
   <g data-t="${L(tD)}"><rect x="770" y="330" width="150" height="190" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="822" y="170" width="46" height="160" fill="#fff" stroke="${C.ink}" stroke-width="6"/>${TX(845,440,'धारावी',40,C.nv)}</g>
   <path data-d="${L(t15)}" pathLength="1" d="M190 392 H770" stroke="${C.conD}" stroke-width="30" fill="none"/><path data-d="${L(t15)+.25}" pathLength="1" d="M190 458 H770" stroke="${C.conD}" stroke-width="30" fill="none"/>
   <g data-t="${L(tTwo)}">${TX(262,402,'1',30,'#fff')}${TX(262,468,'2',30,'#fff')}</g>
   <g data-t="${L(t4)}"><path class="hot" d="M352 392 H668 M352 458 H668" stroke="${C.yl}" stroke-width="30"/><path d="M352 300 V352 M668 300 V352 M352 312 H668" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" fill="none"/></g>
   <g data-t="${L(tFl)}">${AR(430,262,430,296,C.aqD,9)}${AR(510,262,510,296,C.aqD,9)}${AR(590,262,590,296,C.aqD,9)}</g>
  </svg>`,{anim:(t,el)=>{const k=t>=L(tFl)?(t-L(tFl))*40%40:0;$(el,'.wv').style.transform=`translateX(${k-20}px)`}});
 P(t15,t1,300,1370,`1.5 किमी <span class="rv" data-t="${L(tTwo)}">× 2</span>`,'w',{w:460,st:'font-size:52px',sfx:'pop_ui',sfxv:.22});
 P(t4,t1,720,1370,'484 मीटर','y',{w:440,st:'font-size:52px',sfx:'pop_ui',sfxv:.3});
 X(tFl,t1,540,1520,900,`<div style="font:800 50px/1.4 P;color:${C.aqD}">थेट वाहत्या नदीखाली</div>`,{dy:16});
}

// ================= 4 · V1 दाब 22 - 35.3 : TBM keeps the dug soil pressed in the front chamber; push = push =================
{const t0=t1s,t1=L(t2s),tM=q('इथे खोदणारं'),tMk=q('खोदलेली माती'),tCh=q('समोरच्या'),tPr=q('दाबून'),tHold=q('ठेवतं'),tOut=q('बाहेरून'),tJor=q('जोर लावतात'),tIn=q('तेवढाच'),tSo=q('म्हणून खोदतानाच'),tNo=q('वाट मिळत');
 HEAD(t0,q('दाब',t0),t1,1,'दाब');
 SC(tM,t1,900,960,TBM({id:'a',t:L(tM),extra:`
   <g data-t="${L(q('TBM'))}"><rect x="340" y="76" width="250" height="66" rx="33" fill="${C.yl}" stroke="${C.ink}" stroke-width="4"/>${TX(465,124,'TBM मशीन',38)}</g>
   <g data-t="${L(tCh)}"><path d="M646 402 V452" stroke="${C.ink}" stroke-width="5"/>${TX(600,496,'समोरचा कप्पा',36)}</g>
   <g data-t="${L(tPr)}">${TX(600,540,'माती दाबून भरलेली',30,C.mudD)}</g>
   <g class="out" data-t="${L(tOut)}">${[216,280,344].map(y=>AR(900,y,744,y,C.red,13)).join('')}</g>
   <g data-t="${L(q('पाणी',tOut))}">${TX(832,112,'पाणी',40,C.red)}<g data-t="${L(q('खडक'))}">${TX(832,158,'+ खडक',34,C.red)}</g></g>
   <g class="inn" data-t="${L(tIn)}">${[216,280,344].map(y=>AR(520,y,668,y,C.nv,13)).join('')}</g>`}),
   {anim:(t,el)=>{const p=sub(L(tMk),L(tHold),t),h=224*p,m=$(el,'.mk');m.setAttribute('y',392-h);m.setAttribute('height',h);
     $$(el,'.mkd').forEach(d=>{d.style.opacity=(392-+d.getAttribute('cy'))<h?1:0});
     const dig=t>=L(tM)&&t<L(tHold)+.2?Math.sin(t*22)*5:0;$(el,'.teeth').style.transform=`translateY(${dig}px)`;
     const ko=t>=L(tOut)&&t<L(tSo)?Math.max(0,Math.sin((t-tOut)*6))*12:0;$(el,'.out').style.transform=`translateX(${-ko}px)`;
     const ki=t>=L(tIn)&&t<L(tSo)?Math.max(0,Math.sin((t-tOut)*6))*12:0;$(el,'.inn').style.transform=`translateX(${ki}px)`}});
 sfx(L(tOut),'whoosh_deep',.2);sfx(L(tIn),'whoosh_deep',.2);
 X(tJor,t1,540,1290,960,`<div style="display:flex;gap:18px;justify-content:center;align-items:center"><span class="pl r" style="font-size:42px">बाहेरचा जोर</span><span class="rv" data-t="${L(tIn)}" style="font:900 70px/1 P">=</span><span class="rv" data-t="${L(tIn)}"><span class="pl n" style="font-size:42px">आतला जोर</span></span></div>`,{dy:24,sfx:'pop_ui',sfxv:.22});
 P(tSo,t1,540,1470,`खोदतानाच <span class="rv" data-t="${L(tNo)}">पाण्याला वाट नाही ${CHK(56)}</span>`,'g',{st:'font-size:46px',sfx:'pop_ui',sfxv:.25});
}

// ================= 5 · V2 रिंग 35.3 - 44.8 : machine moves, ring goes in behind; 6 pieces; 1,043 rings =================
{const t0=t2s,t1=L(tL2),tMv=q('मशीन पुढे'),tBk=q('लगेच मागे'),tRg=q('रिंग',tBk),tOne=q('एक रिंग'),tSix=q('सहा'),tPc=q('तुकड्यांची'),tAll=q('एका बोगद्यात'),tK=q('एक हजार'),tRj=q('रिंग्ज');
 HEAD(t0,q('रिंग',t0),t1,2,'रिंग');
 SC(tMv,t1,780,900,TBM({id:'b',full:1,bore:790,seed:6,extra:`<g data-t="${L(tRg)}">${AR(330,112,330,150,C.ink,9)}${TX(330,96,'काँक्रीटची रिंग',36)}</g>`}),
   {anim:(t,el)=>{const p=sub(L(tMv),L(tBk),t);$(el,'.mach').style.transform=`translateX(${60*p}px)`;$(el,'.newring').setAttribute('opacity',E.out(clamp((t-L(tRg))/.3)))}});
 sfx(L(tRg),'impact_bass',.2);
 X(tOne,t1,300,1330,400,`<svg viewBox="0 0 420 420" width="100%">${[[-88,-22],[-22,44],[44,110],[110,176],[176,242],[242,272]].map(([a,b],i)=>`<g class="sg" data-a="${(a+b)/2}">${SEG(210,210,128,186,a+1.2,b-1.2,i==5?C.yl:C.con)}</g>`).join('')}${TX(210,232,'6',120,C.nv,'class="six" opacity="0"')}</svg>`,
   {dy:0,din:.1,anim:(t,el)=>{$$(el,'.sg').forEach((g,i)=>{const ts=lerp(L(tOne),L(tPc)-.25,i/5),p=E.out(clamp((t-ts)/.3)),a=+g.dataset.a*Math.PI/180;g.style.opacity=p;g.style.transform=`translate(${Math.cos(a)*90*(1-p)}px,${Math.sin(a)*90*(1-p)}px)`});
     $(el,'.six').setAttribute('opacity',E.out(clamp((t-L(tSix))/.3)))}});
 for(let i=0;i<6;i++)sfx(lerp(L(tOne),L(tPc)-.25,i/5)+.2,'pop_ui',.12);
 P(tSix,t1,740,1230,`6 <span class="rv" data-t="${L(tPc)}">तुकडे</span>`,'w',{w:400,st:'font-size:50px'});
 A({t0:L(tK),t1,x:740,y:1400,w:440,cls:'chipw noshadow',z:45,enter:'fade',din:.3,exit:'fade',dout:.3,float:0,fn:soft(24),html:'',sfx:'pop_ui',sfxv:.25,
   count:{t0:L(tK),t1:L(tRj),from:0,to:1043,fmt:v=>`<div class="cd" style="padding:18px 10px 6px;border-color:${C.ink};background:${C.yl}"><div style="font:900 104px/1.1 P;color:${C.ink}">${v.toLocaleString('en-IN')}</div><div style="font:800 40px/1.4 P">रिंग्ज</div></div>`}});
 X(tAll,t1,740,1560,440,`<div style="font:700 32px/1.4 P;color:${C.sl}">एका बोगद्यात</div>`,{dy:10});
}

// ================= 6 + 7 · LOOP 2 + V3 गॅस्केट 44.8 - 58 : the joint between two pieces; rubber strip; layer that swells =================
{const t0=tL2,t1=L(tRec),tGap=q('फटीतून'),tW1=q('पाणी',tGap),tQ=q('नाही का'),tRub=q('रबरी'),tLay=q('एक थर'),tW2=q('पाणी',tLay),tTouch=q('लागलं'),tSw=q('फुगतो'),tW3=q('म्हणजे पाणी'),tShut=q('घट्ट बंद');
 P(t0,L(t3s),540,455,'पण थांबा','k',{st:BIG,sfx:'pop_ui',sfxv:.3});
 HEAD(t3s,q('गॅस्केट'),t1,3,'गॅस्केट');
 SC(q('तुकड्यांच्या'),t1,960,900,`<svg viewBox="0 0 900 740" width="100%"><rect width="900" height="740" fill="${C.air}"/>
   <rect width="900" height="170" fill="#CDEBF4"/>${(()=>{const R=rnd(12);let s='';for(let i=0;i<26;i++)s+=`<circle cx="${(R()*900).toFixed(0)}" cy="${(12+R()*146).toFixed(0)}" r="${(5+R()*7).toFixed(0)}" fill="${R()<.4?C.mud:C.aq}" opacity=".7"/>`;return s})()}
   ${TX(150,64,'बाहेर: पाणी',34,C.aqD)}
   <rect x="30" y="170" width="366" height="480" fill="${C.con}" stroke="${C.ink}" stroke-width="6"/><rect x="504" y="170" width="366" height="480" fill="${C.con}" stroke="${C.ink}" stroke-width="6"/>
   ${TX(213,580,'तुकडा',46,'#fff')}${TX(687,580,'तुकडा',46,'#fff')}${TX(450,712,'आत: बोगदा',34,C.sl)}
   <g class="gapl" opacity="0">${AR(640,330,520,330,C.red,10)}${TX(704,346,'फट',48,C.red)}</g>
   <g data-t="${L(tRub)}"><rect x="408" y="290" width="84" height="170" rx="10" fill="${C.dk}"/></g>
   <g data-t="${L(q('पट्टी',tRub))}"><path d="M330 420 H400" stroke="#fff" stroke-width="5"/>${TX(200,434,'रबरी पट्टी',40,'#fff')}</g>
   <rect class="lay" x="408" y="262" width="84" height="28" rx="8" fill="${C.yl}" stroke="${C.ink}" stroke-width="3" opacity="0"/>
   <g class="layl" opacity="0"><path d="M560 276 H500" stroke="#fff" stroke-width="5"/>${TX(700,290,'फुगणारा थर',40,'#fff')}</g>
   ${DROP('d1',450,60,30)}${DROP('d2',450,60,30)}${DROP('d3',450,60,30)}
   ${TX(450,560,'?',170,C.red,`class="qm" opacity="0"`)}
   <g class="ok" opacity="0"><circle cx="450" cy="250" r="56" fill="${C.grn}" stroke="#fff" stroke-width="6"/><path d="M424 252 l18 18 34 -38" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`,{anim:(t,el)=>{
     const drop=(c,ta,tb,y1,fade)=>{const d=$(el,c),p=clamp((t-ta)/(tb-ta)),y=lerp(60,y1,p*p);d.setAttribute('transform',`translate(450 ${y})`);d.setAttribute('opacity',t<ta?0:fade?clamp(1-(t-tb)/.3):1)};
     drop('.d1',L(tW1),L(tW1)+.75,700,1);                     // S6: the drop falls straight through the open joint
     $(el,'.qm').setAttribute('opacity',t>=L(tQ)&&t<L(t3s)?E.out(clamp((t-L(tQ))/.3)):0);
     const pl=E.out(clamp((t-L(tLay))/.35));$(el,'.layl').setAttribute('opacity',t<L(tShut)?pl:1-clamp((t-L(tShut))/.3));
     const sw=sub(L(tSw),L(tSw)+.5,t),l=$(el,'.lay');l.setAttribute('opacity',pl);l.setAttribute('x',lerp(408,394,sw));l.setAttribute('width',lerp(84,112,sw));l.setAttribute('y',lerp(262,222,sw));l.setAttribute('height',lerp(28,68,sw));l.setAttribute('fill',sw>.5?C.grn:C.yl);
     drop('.d2',L(tW2),L(tTouch),236,1);                      // water touches the layer
     drop('.d3',L(tW3),L(tW3)+.55,196,1);$(el,'.gapl').setAttribute('opacity',t<L(t3s)?E.out(clamp((t-L(tGap))/.3)):1-clamp((t-L(t3s))/.3));                     // more water: stopped at the swollen layer
     $(el,'.ok').setAttribute('opacity',E.out(clamp((t-L(tShut))/.3)))}});
 sfx(L(tW1)+.5,'water_drop',.4);sfx(L(tTouch),'water_drop',.4);sfx(L(tW3)+.4,'water_drop',.35);sfx(L(tSw),'pop_bubbles',.3);
 P(tGap,L(t3s),540,1470,`फटीतून <span class="rv" data-t="${L(tW1)}">पाणी <span class="rv" data-t="${L(tQ)}">नाही का येणार?</span></span>`,'r',{st:'font-size:46px',sfx:'pop_ui',sfxv:.22});
 P(tTouch,L(tW3),540,1470,`पाणी लागलं <span class="rv" data-t="${L(tSw)}">की थर फुगतो</span>`,'y',{st:'font-size:48px',sfx:'pop_ui',sfxv:.22});
 P(tW3,t1,540,1470,`पाणी आलं <span class="rv" data-t="${L(tShut)}">→ फट घट्ट बंद ${CHK(56)}</span>`,'g',{st:'font-size:48px',sfx:'pop_ui',sfxv:.25});
}

// ================= 8 · RECAP 58 - 64.2 : दाब, रिंग, फुगणारी पट्टी; not the thick wall; the tunnel stays dry =================
{const t0=tRec,t1=L(tLine),tR=q('रिंग',t0),tG=q('फुगणारी'),tNot=q('जाड भिंतीमुळे'),tNo=q('नाही',tNot),tAll=q('या तिघांमुळे'),tDry=q('कोरडा');
 const ic=[`<svg viewBox="0 0 120 120" width="120">${AR(112,60,70,60,C.red,12)}${AR(8,60,50,60,C.nv,12)}</svg>`,RINGICON(120),`<svg viewBox="0 0 120 120" width="120"><rect x="10" y="20" width="34" height="80" fill="${C.con}" stroke="${C.ink}" stroke-width="4"/><rect x="76" y="20" width="34" height="80" fill="${C.con}" stroke="${C.ink}" stroke-width="4"/><rect x="44" y="34" width="32" height="52" rx="8" fill="${C.grn}" stroke="${C.ink}" stroke-width="4"/></svg>`];
 [[t0,'दाब',220],[tR,'रिंग',540],[tG,'फुगणारी पट्टी',860]].forEach(([tt,tx,x],i)=>X(tt,t1,x,760,300,`<div class="cd tile" style="padding:26px 6px 14px"><div class="nb" style="margin:0 0 10px">${i+1}</div><div>${ic[i]}</div><div style="font:800 ${i==2?36:46}px/1.5 P">${tx}</div></div>`,
   {dy:24,sfx:'pop_ui',sfxv:.25,anim:(t,el)=>{const p=sub(L(tAll),L(tAll)+.3,t),c=$(el,'.tile');c.style.borderColor=p>0?C.grn:C.th;c.style.background=p>0?C.grnL:'#fff'}}));
 X(tNot,L(tAll)+.1,540,1180,820,`<div style="display:flex;align-items:center;justify-content:center;gap:26px"><svg viewBox="0 0 120 120" width="130"><circle cx="60" cy="60" r="54" fill="${C.con}" stroke="${C.ink}" stroke-width="5"/><circle cx="60" cy="60" r="24" fill="${C.dk}"/><path class="pen" data-d="${L(tNo)}" pathLength="1" d="M14 14 L106 106" style="stroke-width:11"/></svg><span style="font:800 50px/1.4 P">जाड भिंतीमुळे <span class="rv" data-t="${L(tNo)}" style="color:${C.red}">नाही</span></span></div>`,{dy:20});
 X(tAll,t1,540,1180,820,`<div style="font:800 54px/1.4 P;color:${C.grn}">या तिघांमुळे</div>`,{dy:20,t0:L(tAll)+.1});
 P(q('बोगदा',tAll),t1,540,1400,`बोगदा <span class="rv" data-t="${L(tDry)}">कोरडा ${CHK(64)}</span>`,'g',{st:'font-size:64px;padding:22px 50px 14px',sfx:'chime_rise',sfxv:.2});
}

// ================= 9 · LINE + HOME 64.2 - 76.3 : 33.5 km, 27 stations; BKC, विमानतळ, सीप्झ; "स्टेशन किती लांब?" =================
{const t0=tLine,t1=L(tC),tKm=q('साडेतेहतीस'),t27=q('सत्तावीस'),tRun=q('लाईन धावते'),tB=q('BKC',tRun),tAir=q('विमानतळ'),tSz=q('सीप्झ'),tOne=q('एकाच'),tSt=q('स्टेशन किती'),tQn=q('हा प्रश्न');
 const sx=i=>70+(i-1)*(760/26);
 X(t0,L(tHome),540,470,1000,`<div class="hd" style="font-size:64px">आज <span class="rv" data-t="${L(q('याच'))}" style="color:${C.nv}">याच बोगद्यातून</span></div>`,{dy:-24});
 P(tKm,L(tHome),300,660,'33.5 किमी','y',{w:480,st:'font-size:54px',sfx:'pop_ui',sfxv:.25});
 P(t27,L(tHome),765,660,'27 स्टेशन्स','y',{w:480,st:'font-size:54px',sfx:'pop_ui',sfxv:.25});
 SC(tRun,L(tHome),1010,960,`<svg viewBox="0 0 900 480" width="100%"><rect width="900" height="480" fill="#fff"/>
   <path data-d="${L(tRun)}" pathLength="1" d="M${sx(1)} 250 H${sx(27)}" stroke="${C.aq}" stroke-width="16" stroke-linecap="round" fill="none"/>
   <g class="dots">${Array.from({length:27},(_,i)=>`<circle cx="${sx(i+1)}" cy="250" r="9" fill="#fff" stroke="${C.aqD}" stroke-width="5" opacity="0"/>`).join('')}</g>
   <g data-t="${L(tRun)}">${TX(sx(1)+30,330,'कफ परेड',26,C.sl)}${TX(sx(27)-10,330,'आरे',26,C.sl)}</g>
   <g data-t="${L(tB)}"><circle cx="${sx(18)}" cy="250" r="20" fill="${C.nv}" stroke="#fff" stroke-width="5"/><path d="M${sx(18)} 228 V150" stroke="${C.nv}" stroke-width="5"/><rect x="${sx(18)-74}" y="86" width="148" height="66" rx="33" fill="${C.nv}"/>${TX(sx(18),134,'BKC',40,'#fff')}</g>
   <g data-t="${L(tAir)}"><circle cx="${sx(22)}" cy="250" r="20" fill="${C.nv}" stroke="#fff" stroke-width="5"/><path d="M${sx(22)} 272 V360" stroke="${C.nv}" stroke-width="5"/><rect x="${sx(22)-108}" y="358" width="216" height="66" rx="33" fill="${C.nv}"/>${TX(sx(22),406,'विमानतळ',38,'#fff')}</g>
   <g data-t="${L(tSz)}"><circle cx="${sx(26)}" cy="250" r="20" fill="${C.nv}" stroke="#fff" stroke-width="5"/><path d="M${sx(26)} 228 V150" stroke="${C.nv}" stroke-width="5"/><rect x="${sx(26)-70}" y="86" width="140" height="66" rx="33" fill="${C.nv}"/>${TX(sx(26),134,'सीप्झ',38,'#fff')}</g>
   <g class="tr" opacity="0"><rect x="-34" y="218" width="68" height="34" rx="10" fill="${C.aq}" stroke="${C.ink}" stroke-width="4"/><rect x="-24" y="224" width="48" height="12" rx="3" fill="#EAF8FC"/></g>
  </svg>`,{anim:(t,el)=>{const p=sub(L(tRun),L(tB),t);$$(el,'.dots circle').forEach((c,i)=>c.setAttribute('opacity',p*27>i?1:0));
     const tr=$(el,'.tr');tr.setAttribute('opacity',t>=L(tRun)?1:0);tr.setAttribute('transform',`translate(${lerp(sx(1),sx(27),sub(L(tRun),L(tOne),t))} -26)`)}});
 P(tOne,L(tHome),540,1340,'एकाच लाईनवर','n',{st:BIG,sfx:'pop_ui',sfxv:.25});
 // home: house, dashed walk to a station pin
 X(tHome,t1,540,470,1000,`<div class="hd" style="font-size:64px">घर <span class="rv" data-t="${L(q('बघताना'))}">बघताना…</span></div>`,{dy:-24});
 X(tHome,t1,540,930,900,`<svg viewBox="0 0 900 520" width="100%">
   <g><path d="M70 270 L200 150 L330 270 V440 H70 Z" fill="#fff" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/><path d="M50 284 L200 146 L350 284" fill="none" stroke="${C.nv}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><rect x="170" y="330" width="60" height="110" fill="${C.nv}"/><rect x="100" y="300" width="46" height="46" fill="${C.nvL}" stroke="${C.ink}" stroke-width="4"/><rect x="254" y="300" width="46" height="46" fill="${C.nvL}" stroke="${C.ink}" stroke-width="4"/></g>
   <g data-t="${L(tSt)}"><path d="M690 180 c56 0 96 42 96 92 c0 66 -96 168 -96 168 s-96 -102 -96 -168 c0 -50 40 -92 96 -92z" fill="${C.aq}" stroke="${C.ink}" stroke-width="8"/><circle cx="690" cy="272" r="50" fill="#fff"/>${TX(690,292,'M',60,C.aqD)}</g>
   <path data-d="${L(q('किती लांब'))}" pathLength="1" d="M350 440 H640" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" fill="none" style="stroke-dasharray:.06 .05"/>
   <g data-t="${L(q('किती लांब'))}">${TX(495,410,'? मीटर',50,C.red)}</g></svg>`,{dy:24,sfx:'pop_ui',sfxv:.2});
 P(tSt,t1,540,1370,`स्टेशन <span class="rv" data-t="${L(q('किती लांब'))}">किती लांब?</span>`,'n',{st:'font-size:60px;padding:22px 48px 14px',sfx:'pop_ui',sfxv:.25});
 X(tQn,t1,540,1520,900,`<div style="font:700 40px/1.4 P;color:${C.sl}">हा प्रश्न <span class="rv" data-t="${L(q('आधी येतो'))}" style="color:${C.ink};font-weight:800">आधी येतो</span></div>`,{dy:14});
}

// ================= 10 · CTA 76.3 - 81.2 : भीती की मजा? comment =================
{const t0=tC,t1=L(tF),tU=q('नदीखालून',t0),tBh=q('भीती'),tMj=q('मजा'),tCm=q('कमेंटमध्ये');
 const face=(col,mouth,eyes)=>`<svg viewBox="0 0 200 200" width="190"><circle cx="100" cy="100" r="90" fill="${col}" stroke="${C.ink}" stroke-width="7"/>${eyes}${mouth}</svg>`;
 const scared=face('#FECACA',`<ellipse cx="100" cy="140" rx="20" ry="26" fill="${C.ink}"/>`,`<circle cx="68" cy="84" r="15" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="132" cy="84" r="15" fill="#fff" stroke="${C.ink}" stroke-width="5"/><circle cx="68" cy="86" r="6" fill="${C.ink}"/><circle cx="132" cy="86" r="6" fill="${C.ink}"/>`);
 const happy=face('#BBF7D0',`<path d="M58 122 q42 54 84 0 z" fill="${C.ink}"/>`,`<path d="M54 86 q14 -20 28 0 M118 86 q14 -20 28 0" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>`);
 X(t0,t1,540,470,1000,`<div class="hd" style="font-size:60px;color:${C.sl}">आता तुम्ही सांगा</div>`,{dy:-24});
 X(tU,t1,540,640,1000,`<div class="hd" style="font-size:66px;color:${C.nv}">नदीखालून <span class="rv" data-t="${L(q('जाताना'))}">जाताना…</span></div>`,{dy:20});
 X(tBh,t1,300,960,380,`<div class="cd" style="padding:30px 10px 12px;border-color:${C.red}">${scared}<div style="font:900 60px/1.5 P;color:${C.red}">भीती?</div></div>`,{dy:24,sfx:'pop_ui',sfxv:.25});
 X(q('की',tBh),t1,540,960,120,`<div style="font:900 54px/1 P;color:${C.sl}">की</div>`,{dy:0});
 X(tMj,t1,780,960,380,`<div class="cd" style="padding:30px 10px 12px;border-color:${C.grn}">${happy}<div style="font:900 60px/1.5 P;color:${C.grn}">मजा?</div></div>`,{dy:24,sfx:'pop_ui',sfxv:.25});
 COMMENT_BOX(L(tCm),t1+.25,tCm+.05,q('लिहा')+.3,'मजा',{x:490,w:740,y:1390,col:C.nv,typeDur:.3});
}

// ================= Outro : logo card + Follow (on the spoken "आत्ताच फॉलो करा") =================
A({t0:L(tF),t1:END+1,x:540,y:760,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.2)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(q('अशा',tF),END+1,540,1050,800,`<div style="font:800 46px/1.45 P;color:${C.ink}">अशा गोष्टींसाठी</div>`,{dy:20});
FOLLOW_FLIP(L(q('आत्ताच')),END+1,q('फॉलो')+.45,{y:1190,w:560,fs:34,col:C.nv});
X(tV,END+1,540,1400,760,`<div style="font:600 22px/1.5 P;color:${C.sl}">स्रोत: MMRC निवेदन (ऑग 2020), PIB, बातम्या · खोली स्रोतांनुसार 8-12 मीटर · 13 डिसें 2026 पर्यंत</div>`,{dy:10});
}
