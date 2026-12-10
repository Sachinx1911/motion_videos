// Home loan चे bank न सांगणारे 5 charges (10 Dec 2026). Look "Leaking pipe" (look.md, storyboard approved):
// warm sand day, flat illustration, Terracotta Sand (terracotta = money leaking out, slate = bank / pipe / text), green only for "घेताच येत नाही".
// Hook: vertical pipe bank → house. Charges 1-5: one long horizontal pipe, camera pans to the next valve. Loops + KFS: water-drop ripple.
// Every element at its spoken word minus 0.12 s (L). Times = voice seconds (site/cues.js).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const C={sand:'#F3E3CC',sand2:'#FBF1E1',ter:'#C8553D',terD:'#A63F2A',sl:'#2F4858',slL:'#5C7384',grn:'#2D9C5A',gold:'#E9B949',goldD:'#A8801F',gl1:'rgba(255,255,255,.55)',gl2:'rgba(255,255,255,.35)',glE:'rgba(255,255,255,.95)',skin:'#E8B894',glass:'#BFD7E0'};
{const st=document.createElement('style');st.textContent=`
#root{background:radial-gradient(ellipse 90% 60% at 50% 40%,${C.sand2} 0%,${C.sand} 70%,#EBD5B6 100%)!important;color:${C.sl}}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.05!important}
.cd{background:#fff;border:4px solid ${C.sl};border-radius:28px;box-shadow:10px 12px 0 rgba(47,72,88,.16);color:${C.sl};text-align:center}
.pl{display:inline-block;border-radius:999px;padding:16px 36px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 10px 0 rgba(47,72,88,.14)}
.pl.t{background:${C.ter};color:#fff}.pl.s{background:${C.sl};color:#fff}.pl.g{background:${C.grn};color:#fff}.pl.w{background:#fff;color:${C.sl};border:4px solid ${C.sl}}
.hd{font:800 60px/1.45 P;color:${C.sl};text-align:center}
.nb{display:inline-flex;width:92px;height:92px;border-radius:50%;background:${C.ter};color:#fff;font:900 56px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:22px;box-shadow:0 8px 0 rgba(47,72,88,.18)}
.rv{display:inline-block}.cut{color:${C.ter}}.ok{color:${C.grn}}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=89.4;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t])}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px) scale(${.9+.1*E.back(p)})`}};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.5,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||900,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45,sfx:'pop',sfxv:.3,enter:'pop',din:.4,fn:null},o));

// ---------- drawings ----------
const COIN=(r=22)=>`<svg viewBox="-30 -30 60 60" width="100%"><circle r="${r}" fill="${C.gold}" stroke="${C.goldD}" stroke-width="5"/><text y="${r*.42}" font-size="${r*1.1}" font-weight="800" fill="#7a5a10" text-anchor="middle" font-family="P">₹</text></svg>`;
const coinSvg=(x,y,r=20)=>`<g transform="translate(${x},${y})"><circle r="${r}" fill="${C.gold}" stroke="${C.goldD}" stroke-width="4"/><text y="${r*.42}" font-size="${r*1.1}" font-weight="800" fill="#7a5a10" text-anchor="middle" font-family="P">₹</text></g>`;
const BANK=`<svg viewBox="-140 -80 280 245" width="100%"><polygon points="-130,0 0,-72 130,0" fill="${C.sl}"/><rect x="-118" y="0" width="236" height="22" fill="${C.sl}"/>${[-80,-27,27,80].map(c=>`<rect x="${c-13}" y="28" width="26" height="104" rx="4" fill="${C.sl}"/>`).join('')}<rect x="-132" y="136" width="264" height="24" rx="4" fill="${C.sl}"/><text y="-12" font-size="30" font-weight="800" fill="${C.sand}" text-anchor="middle" font-family="P">BANK</text></svg>`;
const HOUSE=`<svg viewBox="-160 -130 320 310" width="100%"><polygon points="-155,0 0,-124 155,0" fill="${C.ter}"/><rect x="-122" y="0" width="244" height="172" fill="#fff" stroke="${C.sl}" stroke-width="7"/><rect x="-30" y="72" width="60" height="100" rx="4" fill="${C.sl}"/><rect x="-96" y="34" width="48" height="48" fill="${C.glass}" stroke="${C.sl}" stroke-width="6"/><rect x="48" y="34" width="48" height="48" fill="${C.glass}" stroke="${C.sl}" stroke-width="6"/></svg>`;
const VALVE=(n,col)=>`<svg viewBox="0 0 200 260" width="100%" style="overflow:visible"><rect x="92" y="92" width="16" height="44" fill="${C.sl}"/>
 <g class="wh" style="transform-origin:100px 128px"><circle cx="100" cy="128" r="40" fill="none" stroke="${col}" stroke-width="12"/><path d="M60 128h80M100 88v80" stroke="${col}" stroke-width="9"/><circle cx="100" cy="128" r="11" fill="${C.sl}"/></g>
 <rect x="48" y="150" width="104" height="82" rx="16" fill="${C.sl}"/><rect x="88" y="228" width="24" height="22" rx="5" fill="${C.sl}"/>
 <circle cx="100" cy="40" r="40" fill="${col}" stroke="#fff" stroke-width="6"/><text x="100" y="57" font-size="48" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">${n}</text></svg>`;
const JAR=`<svg viewBox="0 0 260 300" width="100%"><defs><clipPath id="jc"><rect x="16" y="22" width="228" height="262" rx="26"/></clipPath></defs>
 <g clip-path="url(#jc)"><g class="fl">${Array.from({length:30},(_,i)=>coinSvg(36+(i%6)*38+((i/6|0)%2)*14,268-(i/6|0)*30,20)).join('')}</g></g>
 <rect x="10" y="16" width="240" height="274" rx="30" fill="rgba(255,255,255,.35)" stroke="${C.sl}" stroke-width="8"/><rect x="30" y="34" width="16" height="200" rx="8" fill="#fff" opacity=".6"/>
 <rect x="0" y="0" width="260" height="26" rx="10" fill="${C.sl}"/></svg>`;
const LAWYER=`<svg viewBox="-100 -130 200 300" width="100%"><circle cy="-62" r="54" fill="${C.skin}"/><path d="M-54 -78 a54 54 0 0 1 108 0 q-54 -26 -108 0z" fill="#3b2a20"/><rect x="-80" y="0" width="160" height="160" rx="62" fill="${C.sl}"/><path d="M-22 0 l22 60 l22 -60z" fill="#fff"/>
 <g transform="translate(44,30) rotate(8)"><rect x="0" y="0" width="76" height="96" rx="8" fill="#fff" stroke="${C.sl}" stroke-width="5"/><path d="M14 22h48M14 38h48M14 54h30" stroke="#bbb" stroke-width="6"/><path d="M28 74 l12 12 l26 -30" stroke="${C.grn}" stroke-width="9" fill="none"/></g></svg>`;
const ENGR=`<svg viewBox="-100 -130 200 300" width="100%"><circle cy="-62" r="54" fill="${C.skin}"/><path d="M-62 -76 a62 58 0 0 1 124 0 h12 v12 h-148 v-12z" fill="#FFD23F" stroke="${C.sl}" stroke-width="5"/><rect x="-80" y="0" width="160" height="160" rx="62" fill="#E07A2E"/><rect x="-80" y="60" width="160" height="16" fill="#FFD23F"/>
 <g transform="translate(-118,40)"><rect width="66" height="58" rx="10" fill="#FFD23F" stroke="${C.sl}" stroke-width="5"/><circle cx="33" cy="29" r="12" fill="${C.sl}"/><rect x="60" y="40" width="70" height="12" fill="#FFD23F" stroke="${C.sl}" stroke-width="3"/></g></svg>`;
const UMB=`<svg viewBox="-180 -170 360 340" width="100%"><path d="M-170 0 a170 150 0 0 1 340 0 q-28 -26 -57 0 q-28 -26 -57 0 q-28 -26 -56 0 q-28 -26 -57 0 q-28 -26 -57 0 q-28 -26 -56 0z" fill="${C.ter}"/><path d="M0 -150 v-16" stroke="${C.sl}" stroke-width="10"/><path d="M0 0 v124 q0 40 -40 40" stroke="${C.sl}" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`;
const LOCK=(txt)=>`<svg viewBox="-170 -170 340 420" width="100%"><path d="M-95 20 v-80 a95 95 0 0 1 190 0 v80" stroke="${C.grn}" stroke-width="38" fill="none"/><rect x="-160" y="10" width="320" height="230" rx="34" fill="${C.grn}"/><text class="lt" y="170" font-size="118" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">${txt}</text></svg>`;

// ---------- persistent: logo + footer + point counter ----------
A({parent:hud(),t0:-.5,t1:L(83.95),x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid #E5D3B6;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(47,72,88,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:L(83.95),x:575,y:300,w:500,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.slL};text-align:left">* उदाहरण ₹50 लाख · दर बँकेनुसार बदलतात<br>सर्वसाधारण माहिती, आर्थिक सल्ला नाही</div>`});
const CNT=n=>`<div style="background:${C.sl};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 46px/1.2 P">${n}<span style="color:${C.gold}">/5</span></div>`;
A({parent:hud(),t0:L(13.92),t1:L(69.74),x:905,y:300,w:190,cls:'noshadow',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:CNT(1),
  texts:[[0,CNT(1)],...[[24.6,2],[36.52,3],[45.7,4],[62.2,5]].map(([tt,n])=>[L(tt),CNT(n)])]});

// ---------- transition: a terracotta drop falls, a sand ripple covers the frame, rings spread ----------
const RIPPLE=(t,o={})=>{const cx=o.x||540,cy=o.y||960;sfx(t-.2,'pop',.35);sfx(t-.1,'swoosh',.3);
  A({t0:t-.5,t1:t+.55,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
    html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><path class="dp" d="M0 -46 q30 46 0 70 q-30 -24 0 -70" fill="${C.ter}"/><circle class="cv" cx="${cx}" cy="${cy}" r="0" fill="${C.sand2}"/>
      <circle class="r1" cx="${cx}" cy="${cy}" r="0" fill="none" stroke="${C.ter}" stroke-width="10"/><circle class="r2" cx="${cx}" cy="${cy}" r="0" fill="none" stroke="${C.ter}" stroke-width="6"/></svg>`,
    draw:(tt,lt,oo)=>{const q=s=>oo.el.querySelector(s);
      const pd=clamp((tt-(t-.5))/.32);q('.dp').setAttribute('transform',`translate(${cx},${lerp(-80,cy,E.inout(pd))})`);q('.dp').style.opacity=pd<1?1:0;
      const pc=clamp((tt-(t-.18))/.3);q('.cv').setAttribute('r',E.out(pc)*1250);q('.cv').style.opacity=1-clamp((tt-(t+.12))/.4);
      const p1=clamp((tt-(t-.18))/.7),p2=clamp((tt-(t-.05))/.7);q('.r1').setAttribute('r',E.out(p1)*1300);q('.r1').style.opacity=1-p1;q('.r2').setAttribute('r',E.out(p2)*1100);q('.r2').style.opacity=(1-p2)*.8}});};

// ================= HOOK · 0 - 8.5 : ₹50 लाख frame 1, money flows bank → house, leaks on हजारो, "5" on पाच =================
{const t1=L(13.92);
// glass pipe like the user's reference photo (10 Dec): clear rim, see-through body, light-blue water chunks flowing, white highlight
var GLASS=(d,id,w=64,hl='translate(-17,-17)')=>`<defs><mask id="m${id}" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1700" height="2600"><path d="${d}" stroke="#fff" stroke-width="${w+8}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#000" stroke-width="${w-2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></mask></defs>
 <g style="filter:drop-shadow(0 12px 14px rgba(47,72,88,.16))"><path class="pp" d="${d}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>
 <path class="wa" d="${d}" fill="none" stroke="rgba(120,178,232,.45)" stroke-width="${w-16}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="90 22 40 34 150 26"/>
 <path class="wb" d="${d}" fill="none" stroke="rgba(225,240,255,.85)" stroke-width="5" stroke-linecap="round" stroke-dasharray="26 64 10 90" transform="${hl}"/>
 <path d="${d}" fill="none" stroke="rgba(105,130,155,.8)" stroke-width="${w+8}" stroke-linecap="round" stroke-linejoin="round" mask="url(#m${id})"/>
 <path d="${d}" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="${hl}" opacity=".9"/>`;
var FLOW=(o,off)=>{o.el.querySelector('.wa').style.strokeDashoffset=off;o.el.querySelector('.wb').style.strokeDashoffset=off*1.3};
 const PD='M270 640 L270 760 Q270 820 330 820 L740 820 Q800 820 800 880 L800 1090 Q800 1150 740 1150 L360 1150 Q300 1150 300 1210 L300 1290';
 A({t0:-.5,t1,x:540,y:960,w:1080,cls:'noshadow',z:20,enter:'fade',din:.01,float:0,exit:'fade',dout:.01,
   html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920">${GLASS(PD,'h')}<g class="cs">${Array.from({length:7},()=>coinSvg(0,0,19)).join('')}</g>
    <g class="lk" opacity="0"><circle cx="800" cy="985" r="20" fill="${C.ter}"/>${Array.from({length:5},(_,i)=>`<g class="d${i}">${coinSvg(0,0,15)}</g>`).join('')}</g></svg>`,
   draw:(t,lt,o)=>{const pth=o.el.querySelector('.pp');if(!o.Lp)o.Lp=pth.getTotalLength();FLOW(o,-t*230);
     [...o.el.querySelectorAll('.cs>g')].forEach((g,i)=>{const s=((t*230+i*o.Lp/7)%o.Lp);const p=pth.getPointAtLength(s);g.setAttribute('transform',`translate(${p.x},${p.y})`)});
     const lk=o.el.querySelector('.lk');const on=t>=L(3.76);lk.setAttribute('opacity',on?1:0);
     if(on)for(let i=0;i<5;i++){const ph=((t-L(3.76))*1.1+i/5)%1;o.el.querySelector('.d'+i).setAttribute('transform',`translate(${830+ph*90},${985+ph*ph*230}) scale(${1-ph*.4})`);o.el.querySelector('.d'+i).style.opacity=1-ph}}});
 A({t0:-.5,t1,x:270,y:540,w:300,cls:'noshadow',z:25,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,html:BANK});
 A({t0:-.5,t1,x:300,y:1405,w:310,cls:'noshadow',z:25,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,html:HOUSE});
 // frame 1: ₹50 लाख (spoken at 0.0), मंजूर ✓ on 1.30; it moves down next to the house before "5" lands
 A({t0:-.5,t1,x:720,y:560,w:520,cls:'noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   moves:[{t:L(5.86),dur:.5,x:770,y:1420,s:.78}],
   html:`<div class="cd" style="padding:26px 20px 18px"><div style="font:900 96px/1.15 P;color:${C.sl}">₹50 लाख</div><div class="rv" data-t="${L(0.9)}" style="font:700 40px/1.3 P;color:${C.slL}">होम लोन <span class="rv ok" data-t="${L(1.3)}">मंजूर ✓</span></div></div>`,draw:REV});
 // हजारो रुपये गेलेले 4.42: leak tag at the joint
 P(4.42,L(5.86),830,1250,'− हजारो रुपये','t',{w:500,st:'font-size:40px'});
 // पाच 6.30: the big 5 lands; बँक आधी सांगत नाही 7.22
 A({t0:L(6.30),t1:L(8.5),x:740,y:540,w:420,cls:'chipw noshadow',z:50,enter:'stamp',din:.4,float:0,sfx:'stamp',sfxv:.6,exit:'fade',dout:.3,
   html:`<div style="font:900 330px/1 P;color:${C.ter};text-shadow:10px 12px 0 rgba(47,72,88,.15)">5</div>`});
 X(7.22,L(8.5),740,700,560,`<span class="pl s" style="font-size:40px">बँक आधी सांगत नाही</span>`,{z:51,dy:20});
 punch(L(6.30),.04);
 // TWIST 8.5 - 13.92: the scene dims, two chips
 A({t0:L(8.5),t1,x:540,y:960,w:1080,cls:'noshadow',z:80,enter:'fade',din:.4,exit:'fade',dout:.01,float:0,html:`<div style="width:1080px;height:1920px;background:${C.sand2};opacity:.86"></div>`});
 X(8.5,t1,540,640,900,`<div class="hd" style="font-size:54px">पण ॲक्च्युअली…</div>`,{z:90,dy:-20});
 P(9.88,t1,540,840,'काही <span style="font-weight:900">कमी करता येतात</span>','t',{z:90});
 P(11.34,t1,540,1010,'काही <span style="font-weight:900">घेताच येत नाहीत ✓</span>','g',{z:90});
 X(13.24,t1,540,1200,600,`<div style="font:800 44px/1.3 P;color:${C.sl}">एकेक ऐका 👇</div>`,{z:90,dy:16});
}
RIPPLE(L(13.92));

// ================= PIPE WORLD · 13.92 - 69.74 : one long pipe, camera pans valve to valve =================
const PY=700; // pipe centre line
const PANX=t=>KF(t,[[L(24.6)-.3,0],[L(24.6)+.35,1080],[L(36.52)-.5,1080],[L(36.52)-.05,2160],[L(45.7)-.3,2160],[L(45.7)+.35,3240],[L(62.2)-.5,3240],[L(62.2)-.05,4320]]);
const PAN=(k,f)=>(t,lt,o)=>{const z=f?f(t,lt,o)||{}:{};z.dx=(z.dx||0)+(k-1)*1080-PANX(t);return z};
const SEC=[null,[13.92,24.6],[24.6,36.52],[36.52,45.7],[45.7,62.2],[62.2,69.74]];
const S0=k=>L(SEC[k][0])-(k===1?0:.7), S1=k=>L(SEC[k][1])+.7;
// pipe strip (fixed), rivets + coins slide with the pan
A({t0:L(13.92)-.2,t1:L(69.74),x:540,y:PY,w:1080,cls:'noshadow',z:20,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<svg viewBox="0 -60 1080 120" width="1080" height="120" style="overflow:visible">${GLASS('M-60 0 H1140','s',64,'translate(0,-18)')}<g class="cs">${Array.from({length:7},()=>coinSvg(0,0,18)).join('')}</g></svg>`,
  draw:(t,lt,o)=>{const px=PANX(t);FLOW(o,-t*260+px);
    [...o.el.querySelectorAll('.cs>g')].forEach((g,i)=>{const x=(((t*260+i*170-px)%1190)+1190)%1190-60;g.setAttribute('transform',`translate(${x},0)`)})}});
// helpers for one valve section
const HEAD=(k,tN,tT,title)=>X(tN,S1(k),540,450,1000,`<div class="hd"><span class="nb">${k}</span><span class="rv" data-t="${L(tT)}">${title}</span></div>`,{dy:-30,z:44,sfx:'pop',sfxv:.25,fn:PAN(k,soft(-30))});
const VAL=(k,vx,tOpen,col=C.ter)=>A({t0:S0(k),t1:S1(k),x:vx,y:PY-60,w:200,cls:'noshadow',z:30,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,html:VALVE(k,col),
  fn:PAN(k),draw:(t,lt,o)=>{o.el.querySelector('.wh').style.transform=`rotate(${E.back(clamp((t-tOpen)/.5))*-90}deg)`}});
const DRIP=(k,vx,tOpen,tEnd,fall)=>{sfx(tOpen,'coins',.35);A({t0:tOpen,t1:Math.min(tEnd,S1(k)),x:vx,y:PY+70+fall/2,w:80,cls:'noshadow',z:28,enter:'fade',din:.01,exit:'fade',dout:.2,float:0,
  html:`<div style="position:relative;width:80px;height:${fall}px">${Array.from({length:4},(_,i)=>`<div class="dc" style="position:absolute;left:10px;top:0;width:60px">${COIN(22)}</div>`).join('')}</div>`,
  fn:PAN(k),draw:(t,lt,o)=>{[...o.el.querySelectorAll('.dc')].forEach((d,i)=>{const ph=((lt*1.3)+i/4)%1;d.style.transform=`translateY(${ph*ph*(fall-40)}px)`;d.style.opacity=ph<.85?1:1-(ph-.85)/.15})}})};
const JARI=(k,jx,jy,tOpen,tFull)=>A({t0:S0(k),t1:S1(k),x:jx,y:jy,w:230,cls:'noshadow',z:29,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,html:JAR,
  fn:PAN(k),draw:(t,lt,o)=>{const p=E.out(clamp((t-tOpen)/(tFull-tOpen)));o.el.querySelector('.fl').setAttribute('transform',`translate(0,${(1-p)*240})`)}});
const BADGE=(k,x,y,steps)=>{const h=s=>`<div style="display:inline-block;background:${C.ter};color:#fff;border-radius:18px;padding:16px 30px 10px;font:900 58px/1.2 P;white-space:nowrap;box-shadow:0 10px 0 rgba(47,72,88,.16)">${s}</div>`;
  A({t0:L(steps[0][0]),t1:S1(k),x,y,w:620,cls:'chipw noshadow',z:46,enter:'pop',din:.4,float:0,exit:'fade',dout:.01,sfx:'coin',sfxv:.4,html:h(''),
    fn:PAN(k),draw:(t,lt,o)=>{let s='';for(const st of steps){if(t>=L(st[0]))s=typeof st[1]==='function'?st[1](t):st[1]}if(s!==o.ls){o.ls=s;o.inner.innerHTML=h(s)}}})};
const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN');
const cnt=(a,b,ta,dur)=>t=>inr(lerp(a,b,E.out(clamp((t-L(ta))/dur))));

// ---- 1 · प्रोसेसिंग फी 13.92 - 24.6 ----
{const k=1,vx=540;
 HEAD(k,13.92,14.40,'प्रोसेसिंग फी');VAL(k,vx,L(15.06));DRIP(k,vx,L(15.06),S1(k),180);JARI(k,vx,1070,L(15.06),L(24.4));
 X(15.84,S1(k),540,1330,1000,`<div style="display:flex;justify-content:center;gap:18px"><span class="pl w">कर्जाच्या <b style="color:${C.ter}">0.5-1%</b></span><span class="rv pl s" data-t="${L(18.30)}">+ 18% GST</span></div>`,{fn:PAN(k,soft(30)),z:45,sfx:'pop',sfxv:.3});
 BADGE(k,540,1235,[[20.06,'₹50 लाखांवर'],[20.89,cnt(0,30000,20.89,.8)],[21.70,'₹30-60 हजार']]);
 P(22.78,S1(k),540,1480,'विचारा → <span style="font-weight:900">ऑफरमध्ये कमी ✓</span>','g',{fn:PAN(k)});}

// ---- 2 · लीगल + व्हॅल्युएशन 24.6 - 33.36 (+ stays under loop 1) ----
{const k=2,vx=540;
 HEAD(k,24.6,25.24,'लीगल + व्हॅल्युएशन फी');VAL(k,vx,L(26.48));DRIP(k,vx,L(26.48),S1(k),180);JARI(k,vx,1070,L(26.48),L(33.2));
 X(28.0,S1(k),235,1080,300,`${LAWYER}<div style="font:800 36px/1.3 P;margin-top:6px">बँकेचा वकील</div><div style="font:600 28px/1.3 P;color:${C.slL}">कागद तपासणी</div>`,{fn:PAN(k,soft(30)),z:44,enter:'pop',sfx:'pop',sfxv:.3});
 X(30.46,S1(k),845,1080,300,`${ENGR}<div style="font:800 36px/1.3 P;margin-top:6px">इंजिनिअर</div><div style="font:600 28px/1.3 P;color:${C.slL}">घराची किंमत</div>`,{fn:PAN(k,soft(30)),z:44,enter:'pop',sfx:'pop',sfxv:.3});
 P(31.80,S1(k),540,1450,'दोघांची फी <span style="font-weight:900">तुमच्याच खिशातून</span>','t',{fn:PAN(k)});}

// ---- LOOP 1 · 33.36 - 36.52 ----
{const t0=L(33.36),t1=L(36.52);RIPPLE(t0);RIPPLE(t1);
 A({t0,t1,x:540,y:960,w:1080,cls:'noshadow',z:600,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,html:`<div style="width:1080px;height:1920px;background:${C.sand2}"></div>`});
 X(33.6,t1,540,880,860,`<div class="cd" style="padding:60px 40px 50px"><div style="font:800 64px/1.4 P"><span class="rv" data-t="${L(33.96)}">लोन मिळालं,</span><br><span class="rv cut" data-t="${L(34.90)}">खर्च संपला?</span></div></div>`,{z:610,enter:'pop',din:.4,fn:null,sfx:'whoosh',sfxv:.3});
 A({t0:L(35.90),t1,x:540,y:1250,w:500,cls:'chipw noshadow',z:615,enter:'stamp',din:.35,float:0,sfx:'stamp',sfxv:.6,exit:'fade',dout:.01,
   html:`<div style="display:inline-block;border:10px solid ${C.ter};border-radius:22px;padding:14px 40px 6px;font:900 90px/1.2 P;color:${C.ter};transform:rotate(-8deg)">नाही!</div>`});}

// ---- 3 · गहाण खताची स्टॅम्प ड्युटी 36.52 - 45.7 ----
{const k=3,vx=790;
 HEAD(k,36.52,37.12,'गहाण खताची स्टॅम्प ड्युटी');VAL(k,vx,L(38.42));DRIP(k,vx,L(38.42),S1(k),180);JARI(k,vx,1070,L(38.42),L(45.4));
 X(38.86,S1(k),305,1110,400,`<div class="cd" style="padding:26px 24px 22px;text-align:left"><div style="display:flex;align-items:center;gap:14px"><div style="width:84px">${HOUSE}</div><div style="font:800 40px/1.25 P">गहाण खत</div></div>
   <div style="height:5px;background:${C.sl};margin:14px 0 14px;border-radius:3px"></div><div style="height:12px;background:#E2D6C4;border-radius:6px;margin-bottom:12px"></div><div style="height:12px;background:#E2D6C4;border-radius:6px;width:80%;margin-bottom:12px"></div>
   <div class="rv" data-t="${L(39.52)}" style="font:700 30px/1.3 P;color:${C.slL}">घर → बँकेकडे गहाण</div><div class="rv" data-t="${L(41.04)}" style="font:800 30px/1.4 P;color:${C.ter}">महाराष्ट्र</div></div>`,{fn:PAN(k,soft(30)),z:44,sfx:'paper',sfxv:.4});
 A({t0:L(42.36),t1:S1(k),x:330,y:1360,w:330,cls:'chipw noshadow',z:47,enter:'stamp',din:.35,float:0,sfx:'stamp',sfxv:.6,exit:'fade',dout:.01,fn:PAN(k),
   html:`<div style="display:inline-block;border:9px solid ${C.ter};border-radius:18px;padding:10px 28px 2px;font:900 80px/1.2 P;color:${C.ter};background:rgba(255,255,255,.7);transform:rotate(-10deg)">0.3%</div>`});
 BADGE(k,790,1300,[[43.78,'₹50 लाखांवर'],[44.69,cnt(0,15000,44.69,.6)]]);
 X(42.0,S1(k),540,1510,900,`<div style="font:600 24px/1.4 P;color:${C.slL}">महाराष्ट्र मुद्रांक अधिनियम · अनुसूची 1, अनुच्छेद 6</div>`,{fn:PAN(k,soft(10)),z:42});}

// ---- 4 · इन्शुरन्स 45.7 - 59.88 ----
{const k=4,vx=540,tE=L(59.88);
 HEAD(k,45.70,46.22,'इन्शुरन्स');VAL(k,vx,L(46.22));
 A({t0:L(46.22),t1:S1(k),x:840,y:560,w:240,cls:'noshadow',z:31,enter:'drop',din:.7,float:0,sfx:'thud',sfxv:.4,exit:'fade',dout:.01,html:UMB,fn:PAN(k)});
 // slot A: bank says → then premium joins the loan
 X(47.5,L(51.82),540,930,860,`<div class="cd" style="padding:26px 30px 18px;border-color:${C.sl}"><div style="font:600 30px/1.3 P;color:${C.slL}">बँक म्हणते</div><div style="font:800 50px/1.35 P">“हे <span class="cut">घ्यावंच लागेल</span>”</div></div>`,{fn:PAN(k,soft(30)),z:44,enter:'pop',sfx:'pop',sfxv:.3});
 X(52.06,S1(k),540,930,900,`<div class="cd" style="padding:24px 30px 20px"><div style="font:800 46px/1.35 P">प्रीमियम <span class="rv" data-t="${L(52.54)}">→ लोनमध्ये</span></div><div class="rv" data-t="${L(53.60)}" style="font:900 74px/1.3 P;color:${C.ter}"><span class="yr">20</span> वर्षं व्याज</div></div>`,{fn:PAN(k,soft(30)),z:44,enter:'pop',sfx:'whoosh',sfxv:.3,
   draw:(t,lt,o)=>{REV(t,lt,o);const y=o.el.querySelector('.yr');const v=Math.round(lerp(1,20,E.out(clamp((t-L(54.14))/.7))));if(y.textContent!=v)y.textContent=v}});
 // slot B: whose insurer
 X(49.44,S1(k),540,1135,1000,`<div style="display:flex;justify-content:center;gap:16px"><span class="pl w" style="font-size:38px">बँकेची कंपनी?</span><span class="rv pl g" data-t="${L(50.76)}" style="font-size:38px">तुमची निवड ✓</span></div>`,{fn:PAN(k,soft(30)),z:45,sfx:'pop',sfxv:.3});
 // slot C: सक्ती नाही → RBI 1 जाने 2027
 P(51.18,L(55.46),540,1300,'अशी <span style="font-weight:900">सक्ती नाही</span>','g',{fn:PAN(k)});
 X(55.46,S1(k),540,1360,960,`<div class="cd" style="padding:22px 28px 18px;background:${C.sl};color:#fff;border-color:${C.sl}"><div style="font:800 40px/1.35 P;color:${C.gold}">1 जानेवारी 2027 पासून · RBI</div><div class="rv" data-t="${L(57.68)}" style="font:800 46px/1.35 P">सक्तीची जोडणी = <span style="color:#FFB4A3">चुकीची विक्री</span></div></div>
   <div style="font:600 22px/1.4 P;color:${C.slL};margin-top:14px">RBI Responsible Business Conduct (Second Amendment) Directions 2026</div>`,{fn:PAN(k,soft(30)),z:46,enter:'pop',sfx:'whoosh',sfxv:.35});}

// ---- LOOP 2 · 59.88 - 62.2 ----
{const t0=L(59.88),t1=L(62.2);RIPPLE(t0);RIPPLE(t1);
 A({t0,t1,x:540,y:960,w:1080,cls:'noshadow',z:600,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,html:`<div style="width:1080px;height:1920px;background:${C.sand2}"></div>`});
 X(60.0,t1,540,900,860,`<div class="cd" style="padding:60px 40px 50px"><div style="font:800 64px/1.4 P"><span class="rv" data-t="${L(60.22)}">लोन लवकर फेडलं,</span><br><span class="rv cut" data-t="${L(61.30)}">तर पेनल्टी?</span></div></div>`,{z:610,enter:'pop',din:.4,fn:null,sfx:'whoosh',sfxv:.3});}

// ---- 5 · प्रीपेमेंट चार्ज 62.2 - 69.74 ----
{const k=5,vx=540;
 HEAD(k,62.20,62.96,'प्रीपेमेंट चार्ज');VAL(k,vx,9999,C.grn);
 A({t0:L(63.30),t1:S1(k),x:540,y:1020,w:330,cls:'noshadow',z:44,enter:'drop',din:.7,float:0,sfx:'thud',sfxv:.45,exit:'fade',dout:.01,html:LOCK('?'),fn:PAN(k),
   draw:(t,lt,o)=>{const s=t>=L(68.20)?'₹0':'?';const e=o.el.querySelector('.lt');if(e.textContent!==s){e.textContent=s}}});
 sfx(L(68.20),'ding',.4);
 X(63.92,S1(k),540,1340,1000,`<div style="display:flex;justify-content:center;gap:16px"><span class="pl w" style="font-size:40px">स्वतःचं घर</span><span class="rv pl w" data-t="${L(65.16)}" style="font-size:40px">+ फ्लोटिंग रेट</span></div>`,{fn:PAN(k,soft(30)),z:45,sfx:'pop',sfxv:.3});
 P(69.04,S1(k),540,1470,'चार्ज <span style="font-weight:900">घेऊ शकत नाही ✓</span>','g',{fn:PAN(k)});
 X(66.0,S1(k),540,1560,900,`<div style="font:600 24px/1.4 P;color:${C.slL}">Fixed rate: करार तपासा · RBI Pre-payment Charges Directions 2025</div>`,{fn:PAN(k,soft(10)),z:42});}
RIPPLE(L(69.74));

// ================= KFS · 69.74 - 79.46 =================
{const t1=L(79.46);
 X(69.9,t1,540,450,1000,`<div class="hd" style="font-size:56px"><span class="cut">सगळ्यात महत्त्वाचं</span><br><span class="rv" data-t="${L(71.08)}" style="font-size:48px">सही करण्याआधी मागा</span></div>`,{dy:-30,z:44});
 const rows=['प्रोसेसिंग फी','लीगल + व्हॅल्युएशन','स्टॅम्प ड्युटी','इन्शुरन्स','प्रीपेमेंट'];
 X(72.60,t1,540,1010,700,`<div class="cd" style="padding:34px 40px 30px;text-align:left"><div style="text-align:center;font:900 96px/1.1 P;color:${C.sl}">KFS</div><div class="rv" data-t="${L(74.0)}" style="text-align:center;font:700 34px/1.4 P;color:${C.ter}">Key Fact Statement</div>
   <div style="height:5px;background:${C.sl};margin:20px 0 10px;border-radius:3px"></div>
   ${rows.map((r,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;font:600 38px/2 P"><span>${r}</span><span class="rv ok" data-t="${L(74.34)+i*.22}" style="font-weight:900;font-size:44px">✓</span></div>`).join('')}</div>`,{z:44,enter:'up',din:.5,fn:null,sfx:'paper',sfxv:.45});
 for(let i=0;i<5;i++)sfx(L(74.34)+i*.22,'click',.25);
 // नसलेला चार्ज 75.68: an unlisted "?" coin flies in, hits the sheet and bounces away on संमतीशिवाय
 A({t0:L(75.68),t1,x:900,y:1380,w:120,cls:'noshadow',z:50,enter:'right',din:.5,float:0,exit:'fade',dout:.2,
   html:`<div style="position:relative">${COIN(26)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 54px/1 P;color:${C.terD}">?</div></div>`,
   fn:(t)=>{const p=clamp((t-L(77.30))/.8);return {dx:p*420,dy:-Math.sin(p*Math.PI)*260+p*p*200,r:p*540,s:1}}});
 sfx(L(77.30),'thud',.4);
 P(77.78,t1,540,1555,'KFS मध्ये नाही = <span style="font-weight:900">बँक घेऊ शकत नाही</span>','t',{w:1000,st:'font-size:40px'});
}

// ================= CTA · 79.46 - 83.95 : comment "KFS" + number =================
{const t1=L(83.95);
 X(79.46,t1,540,600,940,`<div class="hd" style="font-size:56px">तुमच्या लोनमध्ये <span class="rv" data-t="${L(80.50)}">कोणता चार्ज</span><br><span class="rv cut" data-t="${L(81.12)}">लागला?</span></div>`,{dy:-30});
 X(80.5,t1,540,860,700,`<div style="display:flex;justify-content:center;gap:18px">${[1,2,3,4,5].map((n,i)=>`<span class="rv" data-t="${L(80.5)+i*.08}" style="display:inline-flex;width:96px;height:96px;border-radius:50%;background:#fff;border:5px solid ${C.ter};color:${C.ter};font:900 52px/1 P;align-items:center;justify-content:center">${n}</span>`).join('')}</div>`,{dy:20});
 COMMENT_BOX(L(81.52),t1,82.08,83.24,'KFS 3',{x:490,w:740,y:1180,col:C.terD});
}

// ================= Outro · 83.95 - END : logo + Follow + sources =================
A({t0:L(83.95),t1:END+1,x:540,y:720,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#fff;border-radius:30px;padding:40px 46px;box-shadow:10px 12px 0 rgba(47,72,88,.14)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(84.30,END+1,540,1010,700,`<div style="font:800 44px/1.45 P;color:${C.sl}">अशाच रिअल इस्टेट माहितीसाठी</div>`,{dy:20});
FOLLOW_FLIP(L(86.48),END+1,87.06,{y:1150,w:560,fs:34,col:C.ter});
X(86.0,END+1,540,1380,700,`<div style="font:600 22px/1.5 P;color:${C.slL}">RBI: KFS परिपत्रक 15 एप्रिल 2024 · Pre-payment Directions 2025 · Responsible Business Conduct Amendment 2026 · महाराष्ट्र मुद्रांक अधिनियम अनु. 6 · 10 डिसें 2026 पर्यंत · आर्थिक सल्ला नाही</div>`,{dy:10});
}
