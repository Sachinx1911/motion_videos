// मंजूर प्लॅन (CC भाग 2, 12 Dec 2026). Look "Blueprint vs Brochure" (look.md, storyboard approved):
// blueprint blue world + white self-drawing lines; glossy peach brochure = dream; green ink = signatures + 2/3 meter only;
// coral = नाही / खोटं / added floors; orange ONLY for the margin area; yellow ONLY for the part-1 CC card.
// Hook in daylight (window). Transition ROLL(): blueprint sheet unrolls down, then rolls up off the screen.
// Every element at its spoken word minus 0.12 s (L). Times from Q() (site/cues.js).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const C={bp:'#2F74C8',bpD:'#245FA8',bpL:'#3C82D6',ln:'#EAF4FF',br:'#FFE3D3',brp:'#FF8FA3',ink:'#22C17A',n:'#15264A',nL:'#4A5B78',r:'#FF5A48',o:'#FF8A1F',y:'#FFC93C',wall:'#F6EBDD',wood:'#C9A77C',sky:'#9FD8FF',grass:'#7CCB6A',tree:'#3E9B4F',asph:'#9AA3AE'};
{const st=document.createElement('style');st.textContent=`
#root{background:${C.bp}!important;color:#fff}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.035!important}
.cd{background:#fff;border:5px solid ${C.n};border-radius:28px;box-shadow:10px 12px 0 rgba(10,30,70,.25);color:${C.n};text-align:center}
.pl{display:inline-block;border-radius:999px;padding:16px 36px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 10px 0 rgba(10,30,70,.22)}
.pl.n{background:${C.n};color:#fff}.pl.y{background:${C.y};color:${C.n}}.pl.r{background:${C.r};color:#fff}.pl.g{background:${C.ink};color:#fff}.pl.w{background:#fff;color:${C.n}}.pl.p{background:${C.brp};color:#fff}
.hd{font:800 60px/1.35 P;color:#fff;text-align:center;text-shadow:0 6px 0 rgba(10,30,70,.25)}
.hd.d{color:${C.n};text-shadow:none}
.rv{display:inline-block}
svg [data-t]{transform-box:fill-box;transform-origin:center}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=82.0;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const T=(ph,after=-1)=>Q(ph,after);
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
// data-t = fade/pop in at time, data-d = line draws itself from time (data-dur s)
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);
    o.dr=[...o.el.querySelectorAll('[data-d]')].map(e=>{const Lg=e.getTotalLength?e.getTotalLength():1000;e.style.strokeDasharray=Lg;return [e,+e.dataset.d,+(e.dataset.dur||.6),Lg]})}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px) scale(${.9+.1*E.back(p)})`}
  for(const [e,d,du,Lg] of o.dr){const p=E.inout(clamp((t-d)/du));e.style.strokeDashoffset=Lg*(1-p)}
  if(o.draw2)o.draw2(t,lt,o)};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.5,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||1000,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45,sfx:'pop',sfxv:.3,enter:'pop',din:.4,fn:null},o));
const SV=(vb,inner)=>`<svg viewBox="${vb}" width="100%" style="overflow:visible">${inner}</svg>`;
const BLUR=(t0,t1)=>A({t0,t1,x:540,y:960,w:1080,cls:'noshadow',z:41,enter:'fade',din:.25,float:0,exit:'fade',dout:.3,html:`<div style="width:1080px;height:1920px;backdrop-filter:blur(5px) brightness(.85);-webkit-backdrop-filter:blur(5px) brightness(.85)"></div>`});
const ink=(x,y,tt)=>{PART({type:'sparks',t0:tt,t1:tt+.6,n:14,seed:Math.round(tt*100),x,y,speed:260,life:.7,color:C.ink});sfx(tt,'pen',.45)};

// ---------- drawings ----------
// buyer avatar + paper; sign path draws at ts (null = stays empty)
const AV=(c,ts,k=0)=>SV('-80 -130 160 300',`<circle cy="-70" r="46" fill="${c}"/><path d="M-70 40 q0-70 70-70 q70 0 70 70z" fill="${c}"/><rect x="-62" y="58" width="124" height="86" rx="10" fill="#fff" stroke="${C.n}" stroke-width="5"/><path d="M-44 116 h88" stroke="#C9D3E0" stroke-width="4"/>${ts!=null?`<path data-d="${ts}" data-dur=".45" d="M-40 108 q12 -34 24 0 t24 0 t18 -14 q8 -6 14 4" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`:''}`);
const AVC=['#FFB4A2','#A7E3C0','#FFD36E'];
// meter: fills to f (0..1) between t0 and t1
const METER=(t0,t1,x,y,w,steps,o={})=>A({t0:L(t0),t1,x,y,w,cls:'noshadow',z:44,enter:'fade',din:.3,float:0,exit:'fade',dout:.25,
  html:`<div style="height:44px;border-radius:22px;background:${C.bpD};border:4px solid ${C.ln};overflow:hidden"><div class="mb" style="height:100%;width:0;background:${C.ink};border-radius:22px"></div></div>`,
  draw:(t,lt,oo)=>{let v=0;for(const [ts,f] of steps){if(t>=ts)v=lerp(v,f,E.out(clamp((t-ts)/.45)))}oo.el.querySelector('.mb').style.width=(v*100)+'%'}});
// white-line building elevation (n floors, +g dashed coral ghost floors drawn at tg)
const ELEV=(n,o={})=>{const fw=o.fw||420,fh=o.fh||62,g=o.g||0;let s=`<g fill="none" stroke="${C.ln}" stroke-width="6">`;
  for(let i=0;i<n;i++){const y=-(i+1)*fh,d=o.d!=null?`data-d="${(o.d+i*.06).toFixed(2)}" data-dur=".35"`:'';s+=`<rect ${d} x="${-fw/2}" y="${y}" width="${fw}" height="${fh}"/>`;
    for(let k=0;k<4;k++)s+=`<rect x="${-fw/2+24+k*(fw-48)/4}" y="${y+16}" width="${(fw-48)/4-20}" height="${fh-30}" stroke-width="3" opacity=".8"/>`}
  for(let i=0;i<g;i++)s+=`<rect data-t="${(o.tg+i*.25).toFixed(2)}" x="${-fw/2}" y="${-(n+i+1)*fh}" width="${fw}" height="${fh}" stroke="${C.r}" stroke-dasharray="18 12" fill="rgba(255,90,72,.12)"/>`;
  return SV(`${-fw/2-10} ${-(n+g)*fh-12} ${fw+20} ${(n+g)*fh+24}`,s+`<path d="M${-fw/2-60} 0 H${fw/2+60}" stroke-width="8"/></g>`)};
const BROCH=(extra='')=>SV('0 0 600 760',`<rect x="12" y="14" width="600" height="760" rx="22" fill="rgba(0,0,0,.25)"/><rect width="600" height="760" rx="22" fill="${C.br}"/><rect x="30" y="30" width="540" height="420" rx="14" fill="${C.sky}"/><circle cx="470" cy="110" r="46" fill="#FFE27A"/><path d="M80 300 l150 -150 l150 150z" fill="#FFD7C2"/><rect x="200" y="190" width="70" height="110" fill="#fff" opacity=".8"/><rect x="30" y="300" width="540" height="150" fill="#4FC3F7"/><path class="gl" d="M60 340 h120 M260 380 h160 M120 420 h90" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/><text x="300" y="545" font-size="56" font-weight="900" fill="${C.brp}" text-anchor="middle" font-family="P">LUXURY LIVING</text><text x="300" y="615" font-size="34" font-weight="600" fill="${C.n}" text-anchor="middle" font-family="P">pool · garden · clubhouse</text><rect x="200" y="660" width="200" height="56" rx="28" fill="${C.brp}"/><text x="300" y="698" font-size="28" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">BOOK NOW</text>${extra}`);
const CCCARD=SV('-150 -200 300 400',`<g transform="rotate(-5)"><rect x="-140" y="-190" width="280" height="380" rx="18" fill="${C.y}" stroke="${C.n}" stroke-width="6"/><text y="-40" font-size="120" font-weight="900" fill="${C.n}" text-anchor="middle" font-family="P">CC</text><text y="30" font-size="40" font-weight="700" fill="${C.n}" text-anchor="middle" font-family="P">भाग 1</text><circle cy="110" r="46" fill="none" stroke="#1F9A52" stroke-width="8"/><path d="M-20 110 l14 14 l28 -30" stroke="#1F9A52" stroke-width="8" fill="none"/></g>`);
const TICK=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.ink}" stroke="#fff" stroke-width="6"/><path d="M28 52 L44 67 L73 36" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.r}" stroke="#fff" stroke-width="6"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const STAMPT=(t,c=C.r,fs=80)=>`<div class="stampbox" style="color:${c};font-size:${fs}px;background:rgba(255,255,255,.85)">${t}</div>`;

// ---------- transition: blueprint sheet unrolls down, then rolls up ----------
const ROLL=(t)=>{sfx(t-.45,'paper',.5);sfx(t-.05,'swoosh',.4);
  let gl='';for(let x=0;x<=1080;x+=60)gl+=`<path d="M${x} 0V1920" stroke="${C.ln}" stroke-opacity=".14" stroke-width="2"/>`;for(let y=0;y<=1920;y+=60)gl+=`<path d="M0 ${y}H1080" stroke="${C.ln}" stroke-opacity=".14" stroke-width="2"/>`;
  A({t0:t-.45,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
    html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden"><div class="sh" style="position:absolute;left:0;top:0;width:1080px;height:0;overflow:hidden;background:${C.bpD}"><svg width="1080" height="1920">${gl}</svg></div><div class="rl" style="position:absolute;left:-10px;width:1100px;height:90px;border-radius:45px;background:linear-gradient(180deg,#1C4E8E,#5E9BE0 45%,#EAF4FF 55%,#2F74C8 75%,#163F75);box-shadow:0 18px 30px rgba(0,0,0,.35)"></div></div>`,
    draw:(tt,lt,oo)=>{const a=tt<t?E.out(clamp((tt-(t-.45))/.42)):1-E.inout(clamp((tt-(t+.05))/.42));const h=a*1960;
      oo.el.querySelector('.sh').style.height=h+'px';const rl=oo.el.querySelector('.rl');rl.style.top=(h-45)+'px';rl.style.opacity=a>.01&&a<.995?1:0}});punch(t,.03)};

// ================= world: daylight window (hook) then blueprint paper =================
const tRoll1=L(T('खरेदीदारांच्या सहीशिवाय'));
{const tP=L(T('पार्किंग'));
 const tree=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.tree}"/>`;
 A({t0:-.5,t1:tRoll1+.06,x:540,y:960,w:1080,cls:'noshadow',z:2,enter:'fade',din:.01,float:0,exit:'fade',dout:.01,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><rect width="1080" height="1920" fill="${C.wall}"/>
   <rect x="0" y="1580" width="1080" height="340" fill="#EADBC6"/>
   <clipPath id="wn"><rect x="110" y="330" width="860" height="1000" rx="20"/></clipPath>
   <g clip-path="url(#wn)"><rect x="110" y="330" width="860" height="1000" fill="${C.sky}"/><circle class="sun" cx="830" cy="470" r="70" fill="#FFE27A"/>
    ${[[300,520,1],[640,600,.8]].map(([x,y,s])=>`<g class="cl" data-x="${x}" transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".95"><ellipse rx="90" ry="34"/><ellipse cx="-50" cy="8" rx="60" ry="26"/><ellipse cx="55" cy="10" rx="65" ry="26"/></g>`).join('')}
    <g class="gd"><rect x="110" y="900" width="860" height="430" fill="${C.grass}"/>${tree(260,900,90)}${tree(420,880,110)}${tree(700,900,95)}${tree(860,890,80)}
     <g fill="${C.brp}">${[[300,1150],[360,1190],[660,1170],[760,1210],[520,1240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16"/>`).join('')}</g><path d="M300 1330 q240-200 480 0" stroke="#E9D6B0" stroke-width="40" fill="none"/></g>
    <g class="pk" style="opacity:0"><rect x="110" y="900" width="860" height="430" fill="${C.asph}"/><g stroke="#fff" stroke-width="8">${[240,400,560,720,880].map(x=>`<path d="M${x} 940V1150"/>`).join('')}</g>
     <text x="480" y="1280" font-size="90" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">P</text><rect x="600" y="1000" width="110" height="120" rx="20" fill="#3B6FD6"/>
     <g class="car"><rect x="268" y="990" width="116" height="130" rx="22" fill="${C.r}"/><rect x="286" y="1010" width="80" height="34" rx="8" fill="#FFE0DA"/></g></g></g>
   <g fill="none" stroke="${C.wood}" stroke-width="34"><rect x="110" y="330" width="860" height="1000" rx="20"/><path d="M540 330V1330M110 830H970"/></g><rect x="70" y="1330" width="940" height="60" rx="14" fill="${C.wood}"/>
   <rect x="430" y="1250" width="220" height="80" rx="12" fill="#5FA05A" opacity="0"/></svg>`,
  draw:(t,lt,o)=>{const p=E.inout(clamp((t-tP)/.45));
    const gd=o.el.querySelector('.gd'),pk=o.el.querySelector('.pk');
    gd.style.transformOrigin='540px 1330px';gd.style.transform=`scaleY(${1-p})`;pk.style.opacity=p>0?1:0;pk.style.transformOrigin='540px 1330px';pk.style.transform=`scaleY(${E.back(clamp((t-tP-.2)/.45))})`;
    o.el.querySelector('.car').style.transform=`translateY(${(1-E.out(clamp((t-tP-.45)/.6)))*420}px)`;
    o.el.querySelectorAll('.cl').forEach((c,i)=>c.setAttribute('transform',`translate(${+c.dataset.x+t*(10+i*6)},${520+i*80}) scale(${1-i*.2})`));
    o.el.querySelector('.sun').setAttribute('r',70+Math.sin(t*2)*4)}});
 sfx(tP,'swoosh',.5);sfx(tP+.5,'thud',.35);
 // blueprint paper: grid drifts, title block
 let gl='';for(let x=-60;x<=1140;x+=60)gl+=`<path d="M${x} -60V1980" stroke="${C.ln}" stroke-opacity="${(x/60)%5?.08:.18}" stroke-width="2"/>`;for(let y=-60;y<=1980;y+=60)gl+=`<path d="M-60 ${y}H1140" stroke="${C.ln}" stroke-opacity="${(y/60)%5?.08:.18}" stroke-width="2"/>`;
 A({t0:tRoll1-.05,t1:END+1,x:540,y:960,w:1080,cls:'noshadow',z:2,enter:'fade',din:.01,float:0,exit:'fade',dout:.01,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="overflow:hidden"><rect width="1080" height="1920" fill="${C.bp}"/><g class="gg">${gl}</g>
   <g opacity=".55" fill="none" stroke="${C.ln}" stroke-width="3"><rect x="40" y="1790" width="1000" height="100"/><path d="M640 1790V1890"/></g>
   <text x="70" y="1835" font-size="26" fill="${C.ln}" opacity=".7" font-family="P" font-weight="600">SANCTIONED PLAN · मंजूर प्लॅन</text><text x="70" y="1872" font-size="22" fill="${C.ln}" opacity=".6" font-family="P">DWG NO. 02 · SCALE 1:100</text>
   <text x="1010" y="1852" font-size="32" fill="${C.ln}" opacity=".75" font-family="P" font-weight="800" text-anchor="end">SRS Dwell</text></svg>`,
  draw:(t)=>{}, fn:null});
 HOOKS.push(t=>{const g=document.querySelector('.gg');if(g)g.setAttribute('transform',`translate(${(t*6)%60},${(t*9)%60})`)});
}

// ================= PROMISE · 0 - 6.6 : ₹80 लाख garden-facing flat → parking =================
{const t1=tRoll1;
 A({t0:-.3,t1:L(T('गार्डन नाही'))+.3,x:540,y:1530,w:780,cls:'noshadow',z:45,enter:'pop',din:.35,float:0,exit:'fade',dout:.25,
   html:`<div style="background:${C.n};border-radius:44px;padding:30px 0 18px;text-align:center;box-shadow:0 16px 0 rgba(10,30,70,.18)"><div style="font:900 150px/1.1 P;color:#fff">₹80 लाख</div></div>`,sfx:'impact',sfxv:.5});
 P(T('गार्डन फेसिंग'),L(T('गार्डन नाही'))+.3,540,1745,'गार्डन फेसिंग फ्लॅट','g',{st:'font-size:46px'});
 P(T('ताबा घेतला'),L(T('गार्डन नाही'))+.3,540,215,'🔑 ताबा घेतला','w',{st:'font-size:46px'});
 punch(L(T('खिडकीसमोर')),.05);
 X(T('गार्डन नाही'),t1,540,215,1000,`<div class="hd d" style="font-size:80px;color:${C.r}">गार्डन ✗ <span class="rv" data-t="${L(T('पार्किंग'))}">पार्किंग!</span></div>`,{dy:-24,z:46});
 shake(L(T('पार्किंग'))+.45,10);
 A({t0:L(T('बिल्डर असं')),t1,x:540,y:1560,w:900,cls:'noshadow',z:46,enter:'stamp',din:.35,float:0,rot:-3,html:`<div style="background:${C.r};border-radius:40px;padding:34px 0 22px;text-align:center;font:900 82px/1.2 P;color:#fff;box-shadow:0 14px 0 rgba(120,20,10,.25)">बिल्डर करू शकतो?</div>`,sfx:'stamp',sfxv:.5});
}
ROLL(tRoll1);

// ================= TWIST · 6.6 - 18.2 : सहीशिवाय नाही → 2/3 → one paper: मंजूर प्लॅन =================
const t23=L(T('तीनपैकी दोन'));
{const t1=L(T('मागच्या भागात'));
 X(T('खरेदीदारांच्या सहीशिवाय'),t23,540,400,1000,`<div class="hd" style="font-size:70px">खरेदीदारांच्या<br>सहीशिवाय <span class="rv" data-t="${L(T('सहीशिवाय नाही'))+.25}" style="background:${C.r};border-radius:20px;padding:0 22px">नाही</span></div>`,{dy:-24});
 X(T('प्लॅन बदलायचा'),t23,540,1560,1000,`<span class="pl n" style="font-size:46px">कायदा: प्लॅन बदलायचा तर…</span>`,{z:46});
 // 3 buyers (stay through 2/3)
 const sg=[L(T('तीनपैकी'))+.25,L(T('दोन खरेदीदारांची'))+.15];
 [0,1,2].forEach(i=>{A({t0:tRoll1+.35+i*.12,t1:L(T('कागदावर')),x:250+i*290,y:1150,w:200,cls:'noshadow',z:30,enter:'up',din:.45,float:.3,exit:'fade',dout:.25,html:AV(AVC[i],i<2?sg[i]:null),draw:REV})});
 ink(250,1240,sg[0]);ink(540,1240,sg[1]);
 BLUR(t23,L(T('हा नियम')));
 A({t0:t23,t1:L(T('हा नियम')),x:540,y:640,w:900,cls:'noshadow',z:47,enter:'zoom',din:.4,float:0,exit:'fade',dout:.25,html:`<div style="text-align:center;font:900 300px/1 P;color:#fff;text-shadow:0 14px 0 rgba(10,30,70,.3)">2/3</div>`,sfx:'impact',sfxv:.6});
 X(T('खरेदीदारांची लेखी'),L(T('हा नियम')),540,860,1000,`<span class="pl g" style="font-size:50px">खरेदीदारांची <span class="rv" data-t="${L(T('लेखी सही'))}">लेखी सही</span></span>`,{z:48});
 METER(T('तीनपैकी'),L(T('कागदावर')),540,1430,760,[[sg[0],1/3],[sg[1],2/3]],{});
 // one paper: plan sheet draws, then part-1 CC card + chain
 X(T('हा नियम'),t1,540,400,1000,`<div class="hd" style="font-size:64px">हा नियम चालतो<br><span class="rv" data-t="${L(T('एका कागदावर'))}" style="background:#fff;color:${C.n};border-radius:20px;padding:0 22px">एका कागदावर</span></div>`,{dy:-24});
 A({t0:L(T('कागदावर'))-.1,t1:L(T('मुंबईत')),x:540,y:1000,w:440,cls:'noshadow',z:30,enter:'fade',din:.2,float:.2,exit:'fade',dout:.25,draw:REV,
   moves:[{t:L(T('मागच्या भागात')),dur:.5,x:760,y:1000}],
   html:`<div style="background:${C.bpD};border:6px solid ${C.ln};box-shadow:12px 14px 0 rgba(0,0,0,.22);padding:30px 10px 20px">${ELEV(9,{fw:340,fh:56,d:L(T('कागदावर'))})}</div>`});
 A({t0:L(T('CC पाहिला')),t1:L(T('मुंबईत')),x:280,y:1000,w:320,cls:'noshadow',z:32,enter:'left',din:.5,float:.4,exit:'fade',dout:.25,html:CCCARD,sfx:'whoosh',sfxv:.4});
 X(T('मागच्या भागात'),L(T('आज त्याचा')),540,400,1000,`<div class="hd" style="font-size:60px">मागच्या भागात: CC</div>`,{dy:-20});
 A({t0:L(T('जोडीदार')),t1:L(T('मुंबईत')),x:520,y:1000,w:120,cls:'noshadow',z:31,enter:'fade',din:.2,float:0,exit:'fade',dout:.2,html:SV('0 0 120 20',`<path data-d="${L(T('जोडीदार'))}" d="M0 10 H120" stroke="${C.ln}" stroke-width="10" stroke-dasharray="20 14"/>`),draw:REV});
 P(T('जोडीदार'),L(T('मुंबईत')),540,1330,'🔗 जोडीदार','n');
 X(T('आज त्याचा'),L(T('मुंबईत')),540,400,1000,`<div class="hd" style="font-size:66px">आज: <span class="rv" data-t="${L(T('मंजूर प्लॅन'))}" style="background:#fff;color:${C.n};border-radius:20px;padding:0 22px">मंजूर प्लॅन</span></div>`,{dy:-20,t0:L(T('आज त्याचा'))});
 P(T('मंजूर प्लॅन'),L(T('मुंबईत')),540,1530,'Sanctioned plan','w',{st:'font-size:42px'});
}
const tV1=L(T('मुंबईत'));ROLL(tV1);

// ================= V1 · 18.3 - 33.5 : who approves + what the plan fixes =================
const tLp1=L(T('पण ब्रोशरमध्ये'));
{const t1=tLp1;
 [['BMC','मुंबईत BMC',230],['NMMC','NMMC',540],['CIDCO','सिडको',850]].forEach(([k,ph,x])=>P(T(ph),L(T('या प्लॅनवर')),x,300,k,'n',{w:300,st:'font-size:42px'}));
 X(T('मुंबईत'),L(T('या प्लॅनवर')),540,190,1000,`<div class="hd" style="font-size:44px">नियोजन प्राधिकरण</div>`,{dy:-16});
 // the plan sheet (site plan, top view): layers appear on their words
 const tg=L(T('गार्डन कुठे')),tpk=L(T('पार्किंग किती')),tm=L(T('इमारतीभोवती')),tf=L(T('किती मजले'));
 A({t0:tV1+.1,t1,x:540,y:1010,w:860,cls:'noshadow',z:30,enter:'up',din:.5,float:.15,exit:'fade',dout:.25,draw:REV,
   moves:[{t:L(T('या प्लॅनवर')),dur:.6,y:960,s:1.06}],
   html:SV('0 0 860 1040',`<rect x="12" y="14" width="860" height="1040" fill="rgba(0,0,0,.22)"/><rect width="860" height="1040" fill="${C.bpD}" stroke="${C.ln}" stroke-width="6"/>
     <rect data-d="${tV1+.3}" data-dur=".8" x="40" y="40" width="780" height="960" fill="none" stroke="${C.ln}" stroke-width="5"/>
     <rect data-t="${tm}" x="80" y="80" width="700" height="880" fill="none" stroke="${C.o}" stroke-width="8" stroke-dasharray="24 14"/>
     <g data-t="${L(T('मोकळी जागा'))}"><rect x="96" y="96" width="190" height="56" rx="28" fill="${C.o}"/><text x="191" y="134" font-size="30" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">मोकळी जागा</text></g>
     <rect data-d="${tV1+.7}" data-dur=".7" x="190" y="170" width="480" height="420" fill="rgba(234,244,255,.08)" stroke="${C.ln}" stroke-width="8"/>
     <g data-t="${tf}"><text x="430" y="400" font-size="86" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">G + 12</text><text x="430" y="460" font-size="34" font-weight="600" fill="${C.ln}" text-anchor="middle" font-family="P">मजले</text></g>
     <g data-t="${tg}"><rect x="130" y="660" width="320" height="260" rx="10" fill="#2E9D5B"/>${[[200,730],[300,780],[380,720],[230,850],[360,860]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="34" fill="#3FB56B"/>`).join('')}<text x="290" y="900" font-size="40" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">गार्डन</text></g>
     <g data-t="${tpk}" fill="none" stroke="${C.ln}" stroke-width="5">${[490,560,630,700].map(x=>`<rect x="${x}" y="660" width="60" height="150"/>`).join('')}<text x="610" y="900" font-size="70" font-weight="900" fill="#fff" stroke="none" text-anchor="middle" font-family="P">P</text></g>`)});
 A({t0:L(T('प्लॅन मंजूर करतं')),t1,x:830,y:560,w:230,cls:'noshadow',z:36,enter:'stamp',din:.35,float:0,rot:-12,html:SV('-70 -70 140 140',`<circle r="62" fill="rgba(255,255,255,.85)" stroke="${C.ink}" stroke-width="10"/><text y="12" font-size="34" font-weight="900" fill="${C.ink}" text-anchor="middle" font-family="P">मंजूर</text>`),sfx:'stamp',sfxv:.55});
 shake(L(T('प्लॅन मंजूर करतं'))+.3,8);
 A({t0:L(T('त्यावरच CC')),t1:L(T('या प्लॅनवर')),x:260,y:560,w:170,cls:'noshadow',z:36,enter:'drop',din:.6,float:.3,exit:'fade',dout:.25,html:CCCARD,sfx:'thud',sfxd:.45,sfxv:.35});
 P(T('त्यावरच CC'),L(T('या प्लॅनवर')),540,1640,'याच परवानगीवर CC','y',{st:'font-size:44px'});
 X(T('या प्लॅनवर'),t1,540,215,1000,`<div class="hd" style="font-size:54px">प्लॅनवर सगळं ठरलेलं</div>`,{dy:-20});
 // FSI explainer card + margin label (below the sheet)
 X(T('किती FSI'),L(T('इमारतीभोवती')),540,1660,940,`<div class="cd" style="padding:22px 20px 14px"><div style="font:900 52px/1.3 P">FSI <span class="rv" data-t="${L(T('म्हणजे जमिनीवर'))}" style="font-weight:700;font-size:40px">= एकूण बांधकाम ÷ जमीन</span></div></div>`,{z:46});
 P(T('इमारतीभोवती'),t1,540,1660,'इमारतीभोवती मोकळी जागा · गार्डन · पार्किंग','w',{st:'font-size:36px'});
}

// ================= LOOP 1 · 33.5 - 35.7 : brochure had a pool? =================
const tV2=L(T('ब्रोशर म्हणजे'));
{const t1=tV2;
 A({t0:tLp1,t1:t1+.5,x:540,y:900,w:620,cls:'noshadow',z:50,enter:'drop',din:.75,float:.3,rot:-5,exit:'fade',dout:.3,html:BROCH(),shine:[L(T('स्विमिंग पूल'))],sfx:'paper',sfxv:.5,sfxd:.5,
   moves:[{t:t1,dur:.5,x:270,y:900,s:.66,r:-3}]});
 A({t0:L(T('पूल होता')),t1,x:830,y:520,w:180,cls:'noshadow',z:52,enter:'pop',din:.35,float:.3,html:`<div style="width:180px;height:180px;border-radius:50%;background:${C.y};text-align:center;font:900 130px/190px P;color:${C.n}">?</div>`,sfx:'pop',sfxv:.5});
 X(T('स्विमिंग पूल'),t1,540,1520,1000,`<span class="pl w" style="font-size:66px">स्विमिंग पूल होता?</span>`,{z:52});
}

// ================= V2 · 35.7 - 56.0 : dream vs law, RERA s.14, 2/3, one family one vote, compensation =================
const tLp2=L(T('मग बिल्डरने'));
{const tA=L(T('तुमच्या फ्लॅटमध्ये')),tK2=L(T('कायदा',T('स्वप्न')));
 // split: peach brochure half (left) vs blueprint (right)
 A({t0:tV2-.05,t1:tA,x:270,y:960,w:540,cls:'noshadow',z:20,enter:'left',din:.45,float:0,exit:'left',dout:.35,html:`<div style="width:540px;height:1920px;background:${C.br};border-right:8px solid ${C.n}"></div>`,sfx:'swoosh',sfxv:.4});
 A({t0:tV2+.2,t1:tA,x:810,y:900,w:400,cls:'noshadow',z:30,enter:'up',din:.5,float:.2,exit:'right',dout:.35,draw:REV,
   html:`<div style="background:${C.bpD};border:6px solid ${C.ln};box-shadow:12px 14px 0 rgba(0,0,0,.22);padding:26px 10px 16px">${ELEV(10,{fw:320,fh:50,d:tV2+.3})}</div>`});
 A({t0:tV2,t1:tA,x:270,y:900,w:410,cls:'noshadow',z:31,enter:'fade',din:.01,float:.2,rot:-3,exit:'left',dout:.35,html:BROCH(),fn:(t)=>({filter:`saturate(${t>tK2?.55:1})`,o:t>tK2?.7:1})});
 X(T('स्वप्न'),tA,270,430,520,`<div class="hd d" style="font-size:84px;color:${C.brp}">स्वप्न</div>`,{dy:-20,z:40});
 X(T('कायदा',T('स्वप्न')),tA,810,430,520,`<div class="hd" style="font-size:84px">कायदा</div>`,{dy:-20,z:40});
 P(T('RERA कलम'),tA,540,1420,'RERA कलम 14','n',{st:'font-size:56px'});
 X(T('इमारत मंजूर'),tA,540,1600,1000,`<span class="pl w" style="font-size:46px">इमारत = मंजूर प्लॅनप्रमाणेच</span>`,{z:46});
 punch(L(T('कायदा',T('स्वप्न'))),.05);
 // your flat (1 signature) | building/garden/parking (2/3)
 const tFam=L(T('आणि एका कुटुंबाने'));
 const ts1=L(T('तुमच्या सहीशिवाय'))+.15;
 X(T('तुमच्या फ्लॅटमध्ये'),tFam,290,560,440,`<div class="cd" style="padding:26px 10px 16px"><div style="font:800 46px/1.3 P">तुमचा फ्लॅट</div><div style="width:150px;margin:10px auto 0">${AV(AVC[0],ts1)}</div><div class="rv" data-t="${ts1+.3}" style="font:800 36px/1.4 P;color:${C.ink}">तुमची सही ✓</div></div>`,{z:44});
 ink(290,720,ts1);
 const tB=L(T('इमारत गार्डन'));
 X(T('इमारत गार्डन'),tFam,790,560,440,`<div class="cd" style="padding:26px 10px 20px"><div style="font:800 40px/1.4 P">इमारत<br><span class="rv" data-t="${L(T('गार्डन पार्किंगमध्ये'))}">गार्डन</span> · <span class="rv" data-t="${L(T('पार्किंगमध्ये'))}">पार्किंग</span></div><div class="rv" data-t="${L(T('तीनपैकी दोन',T('पार्किंगमध्ये')))}" style="font:900 120px/1.1 P;color:${C.ink}">2/3</div></div>`,{z:44});
 const s2=[L(T('तीनपैकी दोन',T('पार्किंगमध्ये')))+.2,L(T('दोन खरेदीदारांच्या',T('पार्किंगमध्ये')))+.1];
 [0,1,2].forEach(i=>A({t0:L(T('तीनपैकी दोन',T('पार्किंगमध्ये')))-.1+i*.08,t1:tFam,x:250+i*290,y:1110,w:170,cls:'noshadow',z:32,enter:'up',din:.4,float:.3,exit:'fade',dout:.25,html:AV(AVC[i],i<2?s2[i]:null),draw:REV}));
 ink(250,1190,s2[0]);ink(540,1190,s2[1]);
 METER(T('तीनपैकी दोन',T('पार्किंगमध्ये')),tFam,540,1330,760,[[s2[0],1/3],[s2[1],2/3]]);
 P(T('आधी लेखी'),tFam,540,1490,'आधी, लेखी सही','g',{st:'font-size:48px'});
 // one family = one vote (blur #2)
 const tBro=L(T('आणि ब्रोशरमधलं'));
 X(T('आणि एका कुटुंबाने'),tBro,540,760,860,`<div class="cd" style="padding:30px 20px 26px"><div style="font:800 50px/1.3 P">1 कुटुंब · <span class="rv" data-t="${L(T('कितीही फ्लॅट'))}">3 फ्लॅट</span></div>
   <div style="display:flex;gap:26px;justify-content:center;margin:22px 0">${[101,102,103].map((f,i)=>`<div class="rv" data-t="${(L(T('कितीही फ्लॅट'))+i*.15).toFixed(2)}" style="width:170px;height:150px;border-radius:18px;background:#DDEBFF;border:5px solid ${C.n};font:900 52px/150px P">${f}</div>`).join('')}</div>
   <div style="width:130px;margin:0 auto">${AV(AVC[1],null)}</div></div>`,{z:44});
 BLUR(L(T('मत एकच')),tBro);
 A({t0:L(T('मत एकच')),t1:tBro,x:540,y:1330,w:700,cls:'noshadow',z:48,enter:'zoom',din:.4,float:0,exit:'fade',dout:.25,html:`<div style="text-align:center"><span class="pl g" style="font-size:96px;padding:26px 60px 18px">= 1 मत</span></div>`,sfx:'impact',sfxv:.55});
 // false brochure → compensation
 A({t0:tBro,t1:tLp2,x:540,y:900,w:560,cls:'noshadow',z:40,enter:'drop',din:.6,float:.3,rot:4,exit:'fade',dout:.25,html:BROCH(),sfx:'paper',sfxv:.4,sfxd:.4});
 A({t0:L(T('खोटं निघालं')),t1:tLp2,x:540,y:880,w:600,cls:'chipw noshadow',z:46,enter:'stamp',din:.35,float:0,rot:-12,html:STAMPT('खोटं',C.r,110),sfx:'stamp',sfxv:.55});
 shake(L(T('खोटं निघालं'))+.3,10);
 P(T('भरपाई'),tLp2,540,1530,'भरपाई मागता येते · RERA कलम 12','g',{st:'font-size:42px'});
}

// ================= LOOP 2 · 56.0 - 59.0 : secret plan change? =================
const tV3=L(T('महारेरा'));
{const t1=tV3,tg=L(T('गुपचूप'))-.3;
 A({t0:tLp2,t1,x:540,y:940,w:620,cls:'noshadow',z:30,enter:'up',din:.45,float:.15,exit:'fade',dout:.25,draw:REV,
   html:`<div style="position:relative;background:${C.bpD};border:6px solid ${C.ln};box-shadow:12px 14px 0 rgba(0,0,0,.22);padding:26px 10px 16px">${ELEV(10,{fw:440,fh:58,g:2,tg:tg+.35})}<div class="cu" style="position:absolute;left:0;right:0;top:0;height:0;background:${C.n};opacity:.93"></div></div>`,
   draw2:(t,lt,o)=>{const a=E.inout(clamp((t-tg+.5)/.3))*(1-E.inout(clamp((t-tg-.3)/.3)));o.el.querySelector('.cu').style.height=(a*100)+'%'}});
 sfx(tg,'swoosh',.4);
 X(T('गुपचूप'),t1,540,230,1000,`<div class="hd" style="font-size:70px">गुपचूप <span style="color:${C.r};background:#fff;border-radius:18px;padding:0 18px">+2 मजले?</span></div>`,{dy:-20});
 X(T('कळणार कसं'),t1,540,1620,1000,`<span class="pl w" style="font-size:66px">कळणार कसं?</span>`,{z:46});
}
ROLL(tV3);

// ================= V3 · 59.0 - 72.6 : check on MahaRERA, compare, revised plan date =================
const tCTA=L(T('हा व्हिडिओ'));
{const tTl=L(T('सुधारित प्लॅन'));
 // phone
 A({t0:tV3+.05,t1:tTl,x:330,y:960,w:520,cls:'noshadow',z:30,enter:'up',din:.5,float:.25,exit:'left',dout:.35,draw:REV,
   html:SV('0 0 520 1000',`<rect width="520" height="1000" rx="60" fill="${C.n}"/><rect x="24" y="64" width="472" height="870" rx="30" fill="#fff"/><rect x="200" y="26" width="120" height="16" rx="8" fill="#2A3A5C"/>
    <text x="260" y="150" font-size="44" font-weight="900" fill="${C.n}" text-anchor="middle" font-family="P">MahaRERA</text>
    <g data-t="${L(T('प्रोजेक्ट उघडा'))}"><rect x="60" y="190" width="400" height="80" rx="16" fill="#EAF1FF"/><text x="260" y="242" font-size="32" font-weight="700" fill="${C.n}" text-anchor="middle" font-family="P">Project ›</text></g>
    <g data-t="${L(T('डॉक्युमेंट्समध्ये'))}"><rect x="60" y="290" width="400" height="80" rx="16" fill="#EAF1FF" stroke="${C.ink}" stroke-width="5"/><text x="260" y="342" font-size="32" font-weight="700" fill="${C.n}" text-anchor="middle" font-family="P">Documents ›</text></g>
    <g data-t="${L(T('बिल्डिंग प्लॅन'))}"><rect x="60" y="400" width="400" height="430" rx="16" fill="${C.bpD}"/><g transform="translate(260,790) scale(.62)">${ELEV(9,{fw:340,fh:56}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><text x="260" y="880" font-size="36" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">Building Plan</text></g>`)});
 A({t0:L(T('डॉक्युमेंट्समध्ये'))-.35,t1:L(T('बिल्डिंग प्लॅन'))+.5,x:430,y:740,w:90,cls:'noshadow',z:35,enter:'up',din:.3,float:0,exit:'fade',dout:.2,html:CURSOR,
   fn:(t)=>({s:Math.abs(t-L(T('डॉक्युमेंट्समध्ये')))<.12?.85:1})});
 sfx(L(T('डॉक्युमेंट्समध्ये')),'click',.6);
 X(T('महारेरा'),tTl,540,215,1000,`<div class="hd" style="font-size:56px">महारेरा वर तपासा</div>`,{dy:-20});
 [['मजले','मजले गार्डन'],['गार्डन','गार्डन पार्किंग ब्रोशरशी'],['पार्किंग','पार्किंग ब्रोशरशी']].forEach(([k,ph],i)=>{const tt=L(T(ph,T('बिल्डिंग प्लॅन')));
   X(T(ph,T('बिल्डिंग प्लॅन')),tTl,830,700+i*240,370,`<div class="cd" style="display:flex;align-items:center;gap:20px;padding:26px 24px 20px;text-align:left"><div style="width:78px;flex:none">${TICK}</div><div style="font:800 50px/1.2 P">${k}</div></div>`,{dx:40,dy:0,sfx:'ding',sfxv:.35,z:44})});
 X(T('ब्रोशरशी जुळवा'),tTl,830,1440,400,`<span class="pl p" style="font-size:44px">ब्रोशरशी जुळवा</span>`,{z:46});
 // timeline: booking → revised plan; signature line
 X(T('सुधारित प्लॅन'),tCTA,540,560,1000,SV('0 0 1000 200',`<path data-d="${tTl}" data-dur=".6" d="M60 130 H940" stroke="${C.ln}" stroke-width="10"/>
   <g data-t="${L(T('बुकिंगनंतरचा'))}"><circle cx="230" cy="130" r="36" fill="${C.ink}" stroke="#fff" stroke-width="6"/><text x="230" y="60" font-size="46" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">बुकिंग</text></g>
   <g data-t="${tTl+.2}"><circle cx="770" cy="130" r="36" fill="${C.r}" stroke="#fff" stroke-width="6"/><text x="770" y="60" font-size="46" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">सुधारित प्लॅन</text></g>
   <path data-d="${L(T('बुकिंगनंतरचा'))+.2}" d="M290 130 Q500 200 700 130" stroke="${C.y}" stroke-width="8" fill="none" stroke-dasharray="1"/>`),{dy:-20});
 X(T('तारीख बघा'),tCTA,540,330,1000,`<span class="pl w" style="font-size:48px">📅 तारीख बघा</span>`,{z:46});
 X(T('तुमची सही'),tCTA,540,980,760,`<div class="cd" style="padding:30px 30px 40px"><div style="font:800 54px/1.3 P">तुमची सही?</div><div style="border-bottom:6px dashed ${C.n};height:70px;margin:0 30px"></div><div class="rv" data-t="${L(T('सही नसेल'))+.15}" style="font:900 46px/1.4 P;color:${C.r};margin-top:10px">नाही ✗</div></div>`,{z:44});
 P(T('आत्ताच बिल्डरला'),tCTA,540,1300,'आत्ताच ✓ बिल्डरला लेखी विचारा','g',{st:'font-size:44px'});
 P(T('ताबा घेतल्यावर'),tCTA,540,1460,'ताबा घेतल्यावर ✗','r',{st:'font-size:44px'});
}
ROLL(tCTA);

// ================= CTA · 72.6 - 80.4 : send to the project group, 2/3 come together =================
const tFo=L(T('आत्ताच',T('पहिला भाग')));
{const t1=tFo;
 const sg=[L(T('तीनपैकी',T('पाठवा')))+.1,L(T('दोन लगेच'))+.05,L(T('जमतात'))+.05];
 X(T('हा व्हिडिओ'),t1,540,215,1000,`<div class="hd" style="font-size:60px">तुमच्या प्रोजेक्टच्या ग्रुपवर</div>`,{dy:-20});
 X(T('प्रोजेक्टच्या ग्रुपवर'),t1,540,720,860,`<div class="cd" style="padding:26px 20px 30px"><div style="display:flex;align-items:center;gap:18px;justify-content:center"><div style="width:64px;height:64px;border-radius:50%;background:#25D366;color:#fff;font:900 36px/64px P">💬</div><div style="font:800 46px/1.3 P">प्रोजेक्ट ग्रुप</div></div>
   <div style="display:flex;justify-content:space-around;margin-top:24px">${[0,1,2].map(i=>`<div style="width:170px">${AV(AVC[i],sg[i])}</div>`).join('')}</div></div>`,{z:44});
 sg.forEach((s,i)=>ink(270+i*270,860,s));
 METER(T('तीनपैकी',T('पाठवा')),t1,540,1120,760,[[sg[0],1/3],[sg[1],2/3],[sg[2],1]]);
 A({t0:L(T('पाठवा')),t1,x:540,y:1330,w:600,cls:'chipw noshadow',z:46,enter:'pop',din:.35,float:.2,html:`<span class="pl g" style="font-size:58px">पाठवा ↗</span>`,sfx:'pop',sfxv:.5,fn:(t,lt)=>({dx:Math.sin(lt*5)*6})});
 PART({type:'confetti',t0:sg[2],t1:sg[2]+.4,n:60,seed:9,x:540,y:-40,colors:[C.ink,C.y,'#fff',C.brp]});sfx(sg[2],'cheer',.25);
 P(T('CC चा पहिला'),t1,540,1520,'भाग 1: CC म्हणजे काय? · पेजवर','y',{st:'font-size:40px'});
}

// ================= Outro · 80.4 - END : logo + Follow + sources =================
A({t0:tFo,t1:END+1,x:540,y:700,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#fff;border-radius:30px;padding:40px 46px;box-shadow:10px 12px 0 rgba(10,30,70,.25)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(tFo+.1,END+1,L(T('फॉलो')),{y:1010,w:560,fs:36,col:C.ink,label:'आमच्या पेजला Follow करा →'});
X(tFo+.3,END+1,540,1300,860,`<div style="font:600 22px/1.5 P;color:${C.ln}">RERA 2016 कलम 4(2)(d), 11(3)(a), 12, 14 · MRTP कायदा 1966 कलम 44-45 · UDCPR 2020 (मुंबई: DCPR 2034) · MahaRERA · 12 डिसें 2026 पर्यंत · माहितीसाठी, कायदेशीर सल्ला नाही</div>`,{dy:10});
}
