// Site visit: 5 things the salesman never tells (10 Dec 2026). Look "Site tour, highlighter" (look.md):
// house page (white + dot grid), charcoal line-art that draws itself, lime highlighter only on the key word, red = warning, green = buyer's right.
// Transition = the sample-flat door swings open. Every element at its spoken word minus 0.12 s (L). Times = voice seconds (site/cues.js word list).
// Calm motion: soft fade-rise, no punch / shake / float, no ambient layer, no progress bar.
const C={ink:'#17191C',lime:'#C6F432',red:'#DC2626',redD:'#B91C1C',grn:'#16A34A',grnL:'#DCFCE7',th:'#A8977F',sl:'#475569',ln:'#E2E8F0'};
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
{const st=document.createElement('style');st.textContent=`
#root{background:linear-gradient(180deg,#FFFFFF 0%,#FAFBFD 60%,#F3F5FA 100%)!important;color:${C.ink}}
#grid{display:block!important;position:absolute;inset:-120px;opacity:.6!important;background-image:radial-gradient(rgba(23,25,28,.10) 2px,transparent 2.5px)!important;background-size:45px 45px!important;-webkit-mask-image:none!important}
#spot,#tint,#vig{display:none!important}#grain{opacity:.02!important}
.cd{background:#fff;border:3px solid ${C.th};border-radius:26px;box-shadow:0 22px 44px rgba(23,25,28,.13),0 3px 10px rgba(23,25,28,.06);color:${C.ink};text-align:center}
.doc{background:#fff;color:${C.ink};border-radius:18px;border:2px solid ${C.ln};box-shadow:0 22px 44px rgba(23,25,28,.13);text-align:left}
.pl{display:inline-block;border-radius:999px;padding:16px 34px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 12px 26px rgba(23,25,28,.15)}
.pl.k{background:${C.ink};color:#fff}.pl.r{background:${C.red};color:#fff}.pl.g{background:${C.grn};color:#fff}.pl.w{background:#fff;color:${C.ink};border:3px solid ${C.th}}
.hd{font:900 60px/1.5 P;color:${C.ink};text-align:center}
.nb{display:inline-flex;width:88px;height:88px;border-radius:50%;background:${C.ink};color:${C.lime};font:900 56px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:20px}
.tag{display:inline-block;border:3px solid ${C.ink};border-radius:12px;padding:6px 18px 2px;font:700 30px/1.4 P;color:${C.ink};background:#fff}
.hl{background-image:linear-gradient(transparent 52%,${C.lime} 52%,${C.lime} 94%,transparent 94%);background-repeat:no-repeat;background-size:0% 100%;padding:0 8px}
.rv{display:inline-block}
.ln{fill:none;stroke:${C.ink};stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
`;document.head.appendChild(st)}

// ---------- line-art drawings (class dw + data-d = draws itself from that time) ----------
const DW=(t,d,extra='')=>`<path class="dw" data-d="${t}" pathLength="1" d="${d}" ${extra}/>`;
const FLAT=(t)=>`<svg viewBox="0 0 300 230" width="100%"><g class="ln">
 ${DW(t,'M18 212 L18 34 L282 34 L282 212 Z')}
 ${DW(t+.15,'M190 56 h72 v62 h-72 z M226 56 v62 M190 87 h72')}
 ${DW(t+.3,'M38 204 v-48 a10 10 0 0 1 10 -10 h114 a10 10 0 0 1 10 10 v48 M38 176 h134 M58 146 v-22 h94 v22')}
 ${DW(t+.45,'M232 204 v-58 M210 146 h44 l-9 -30 h-26 z')}
 ${DW(t+.55,'M18 212 h264')}</g></svg>`;
const BROCH=`<svg viewBox="0 0 200 260" width="100%"><rect x="8" y="8" width="184" height="244" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
 <rect x="24" y="24" width="152" height="96" rx="8" fill="#EEF2F7"/><path d="M24 112 l40 -44 30 30 20 -18 62 32" fill="none" stroke="${C.sl}" stroke-width="5" stroke-linejoin="round"/>
 <circle cx="146" cy="50" r="12" fill="${C.sl}"/><rect x="24" y="140" width="120" height="14" rx="7" fill="${C.ink}"/>
 <rect x="24" y="168" width="152" height="10" rx="5" fill="#CBD5E1"/><rect x="24" y="188" width="130" height="10" rx="5" fill="#CBD5E1"/><rect x="24" y="208" width="100" height="10" rx="5" fill="#CBD5E1"/></svg>`;
const TREE=(w=120)=>`<svg viewBox="0 0 100 110" width="${w}"><g class="ln"><circle cx="50" cy="42" r="32" fill="${C.grnL}" stroke="${C.grn}"/><path d="M50 74 v30 M38 104 h24" stroke="${C.ink}"/></g></svg>`;
const POOL=(w=120)=>`<svg viewBox="0 0 110 100" width="${w}"><g class="ln"><rect x="8" y="30" width="94" height="62" rx="12"/><path d="M20 56 q9 -8 18 0 t18 0 t18 0 t18 0 M20 74 q9 -8 18 0 t18 0 t18 0 t18 0" stroke="#0EA5E9"/><path d="M78 30 v-22 M92 30 v-22 M78 16 h14"/></g></svg>`;
const CLUB=(w=120)=>`<svg viewBox="0 0 110 100" width="${w}"><g class="ln"><path d="M10 50 L55 14 L100 50 M20 42 v50 h70 v-50"/><path d="M46 92 v-26 h18 v26"/><path d="M55 14 v-10 l14 5 -14 5"/></g></svg>`;
const OCI=(w=120)=>`<svg viewBox="0 0 110 100" width="${w}"><g class="ln"><path d="M22 8 h50 l18 18 v68 h-68 z M72 8 v18 h18"/><path d="M36 50 h40 M36 64 h30"/></g><text x="56" y="40" text-anchor="middle" font-family="P" font-weight="900" font-size="22" fill="${C.ink}">OC</text></svg>`;
const KEY=(w=200)=>`<svg viewBox="0 0 200 90" width="${w}"><g class="ln" stroke-width="7"><circle cx="42" cy="45" r="28"/><circle cx="42" cy="45" r="9"/><path d="M70 45 h116 M160 45 v20 M178 45 v14"/></g></svg>`;
const CAMI=(w=120)=>`<svg viewBox="0 0 110 90" width="${w}"><g class="ln"><rect x="8" y="22" width="94" height="60" rx="12"/><path d="M36 22 l8 -12 h22 l8 12"/><circle cx="55" cy="52" r="17"/></g></svg>`;
const PHONE=`<svg viewBox="0 0 160 300" width="100%"><rect x="6" y="6" width="148" height="288" rx="26" fill="#fff" stroke="${C.ink}" stroke-width="7"/><rect x="58" y="18" width="44" height="8" rx="4" fill="${C.ink}"/></svg>`;
const QR=(n=9,s=10)=>{const R=rnd(7);let r='';for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=(i<3&&j<3)||(i<3&&j>n-4)||(i>n-4&&j<3);const on=f?((i%(n-1)===0||j%(n-1)===0||(i%(n-1)<3&&j%(n-1)<3&&!(i===1||j===1||i===n-2||j===n-2)))):R()>.5;if(on)r+=`<rect x="${j*s}" y="${i*s}" width="${s}" height="${s}"/>`}
  return `<svg viewBox="-4 -4 ${n*s+8} ${n*s+8}" width="100%"><rect x="-4" y="-4" width="${n*s+8}" height="${n*s+8}" fill="#fff"/><g fill="${C.ink}">${r}</g></svg>`};
const CRACK=`<svg viewBox="0 0 220 170" width="100%"><rect x="8" y="8" width="204" height="154" rx="10" fill="#F8FAFC" stroke="${C.ink}" stroke-width="5"/>
 <path d="M8 60 h204 M8 112 h204 M70 8 v52 M150 60 v52 M100 112 v50" stroke="#CBD5E1" stroke-width="4"/>
 <path class="dw cr" pathLength="1" d="M60 20 l22 30 -14 18 26 28 -10 22 30 34" fill="none" stroke="${C.red}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LAYOUT=(t)=>`<svg viewBox="0 0 420 300" width="100%"><rect x="10" y="10" width="400" height="280" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="5"/>
 <rect x="34" y="34" width="110" height="150" rx="6" fill="#E5E7EB" stroke="${C.ink}" stroke-width="4"/><rect x="276" y="34" width="110" height="150" rx="6" fill="#E5E7EB" stroke="${C.ink}" stroke-width="4"/>
 <text x="89" y="118" text-anchor="middle" font-family="P" font-weight="800" font-size="26" fill="${C.ink}">A</text><text x="331" y="118" text-anchor="middle" font-family="P" font-weight="800" font-size="26" fill="${C.ink}">B</text>
 <rect class="gd" x="162" y="34" width="96" height="150" rx="10" fill="${C.grnL}" stroke="${C.grn}" stroke-width="4"/>
 ${[0,1,2].map(i=>`<circle cx="${190+(i%2)*40}" cy="${70+i*40}" r="14" fill="${C.grn}" opacity=".75"/>`).join('')}
 <rect x="34" y="210" width="352" height="56" rx="8" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="3"/>
 <rect class="ca" x="150" y="22" width="120" height="174" rx="16" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="16 12" opacity="0"/></svg>`;
const PERSON=(c)=>`<svg viewBox="0 0 60 70" width="100%"><circle cx="30" cy="20" r="14" fill="${c}"/><path d="M6 68 c0 -18 10 -28 24 -28 s24 10 24 28 z" fill="${c}"/></svg>`;
const CHK=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.grn}" stroke="#fff" stroke-width="7"/><path d="M28 52 l15 15 30 -32" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BAD=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.redD}" stroke="#fff" stroke-width="7"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const CALI=(w=40)=>`<svg viewBox="0 0 100 100" width="${w}" style="vertical-align:-6px"><rect x="8" y="16" width="84" height="76" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="8"/><path d="M8 38 h84 M30 6 v20 M70 6 v20" stroke="${C.ink}" stroke-width="8"/></svg>`;

const GARDEN=`<svg viewBox="0 0 800 380" width="100%" style="display:block;border-radius:16px">
 <rect width="800" height="380" fill="#E0F2FE"/><circle cx="680" cy="70" r="38" fill="#FDE68A"/>
 <path d="M0 200 C160 170 300 190 420 180 S680 160 800 185 V380 H0 Z" fill="#86EFAC"/>
 <path d="M0 250 C200 225 420 240 800 228 V380 H0 Z" fill="#4ADE80"/>
 <path d="M330 380 C360 320 400 280 430 236 L470 236 C460 280 470 330 520 380 Z" fill="#F5E6C8" stroke="#E7D3A8" stroke-width="3"/>
 ${[[90,150,62],[200,130,74],[620,140,70],[730,165,56]].map(([x,y,r])=>`<rect x="${x-8}" y="${y+r-14}" width="16" height="${70}" rx="6" fill="#92400E"/><circle cx="${x}" cy="${y}" r="${r}" fill="#16A34A"/><circle cx="${x-r*.35}" cy="${y-r*.3}" r="${r*.55}" fill="#22C55E"/>`).join('')}
 <g transform="translate(560 262)"><rect x="0" y="0" width="130" height="14" rx="5" fill="#92400E"/><rect x="0" y="-30" width="130" height="12" rx="5" fill="#B45309"/><rect x="10" y="14" width="10" height="30" fill="#78350F"/><rect x="110" y="14" width="10" height="30" fill="#78350F"/></g>
 ${[[90,300,'#F472B6'],[130,320,'#FACC15'],[170,298,'#F87171'],[250,330,'#F472B6'],[650,330,'#FACC15'],[700,345,'#F87171']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}
 <rect x="0" y="0" width="800" height="380" fill="none" stroke="#17191C" stroke-width="6" rx="16"/></svg>`;
function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=94.4;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
// children with data-t fade-rise in, data-d paths draw, data-h highlighter wipes (all absolute voice-minus-L times)
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);o.dw=[...o.el.querySelectorAll('[data-d]')].map(e=>[e,+e.dataset.d]);o.hh=[...o.el.querySelectorAll('[data-h]')].map(e=>[e,+e.dataset.h]);
    for(const [e] of o.dw){e.style.strokeDasharray='1'}}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px)`}
  for(const [e,dt] of o.dw){e.style.strokeDashoffset=1-E.inout(clamp((t-dt)/.7))}
  for(const [e,dt] of o.hh){e.style.backgroundSize=`${E.inout(clamp((t-dt)/.45))*100}% 100%`}};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.6,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||700,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>X(t0,t1,x,y,w,svg,Object.assign({enter:'zoom',din:.35,fn:null,z:60,sfx:'click',sfxv:.25},o));
const HEAD=(tN,tT,t1,n,title)=>X(tN,t1,540,450,1000,`<div class="hd"><span class="nb">${n}</span><span class="rv" data-t="${L(tT)}">${title}</span></div>`,{dy:-30,z:44,sfx:'pop',sfxv:.22});
const TAG=(t0,t1,y,txt)=>X(t0,t1,540,y,700,`<span class="tag">${txt}</span>`,{dy:14,z:42});
// transition: the sample-flat door covers the frame, then swings open on its hinge (one soft swoosh)
const DOOR=t=>{};  // user 10 Dec: door transition नको, plain cross-fade
const DOOR_OLD=t=>{sfx(t+.02,'swoosh',.25);
  A({t0:t-.36,t1:t+.6,x:540,y:960,w:1080,cls:'noshadow',z:500,enter:'fade',din:.22,exit:'fade',dout:.14,float:0,
   html:`<div style="width:1080px;height:1920px;perspective:2600px"><div class="dr" style="position:absolute;inset:0;transform-origin:0 50%;background:#FBFAF7;border:26px solid ${C.ink};box-sizing:border-box;box-shadow:30px 0 60px rgba(0,0,0,.25)">
     <div style="position:absolute;left:90px;right:90px;top:120px;height:700px;border:6px solid #D6D3CC;border-radius:10px"></div><div style="position:absolute;left:90px;right:90px;top:920px;height:860px;border:6px solid #D6D3CC;border-radius:10px"></div>
     <div style="position:absolute;right:70px;top:930px;width:36px;height:120px;border-radius:18px;background:${C.ink}"></div></div></div>`,
   draw:(tt,lt,o)=>{const p=E.inout(clamp((tt-t)/.5));o.el.querySelector('.dr').style.transform=`rotateY(${-100*p}deg)`}})};

// logo (white chip, top-left) + footer next to it, + point counter top-right
const tOut=L(89.27);
A({parent:hud(),t0:-.5,t1:tOut,x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(47,72,88,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:tOut,x:540,y:300,w:420,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.sl};text-align:left">* RERA कायदा 2016 · MahaRERA<br>सर्वसाधारण माहिती, कायदेशीर सल्ला नाही</div>`});
A({parent:hud(),t0:L(14.78),t1:L(81.08),x:905,y:300,w:190,cls:'noshadow',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,
  html:`<div style="background:${C.ink};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 46px/1.2 P">1<span style="color:${C.lime}">/5</span></div>`,
  texts:[[0,`<div style="background:${C.ink};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 46px/1.2 P">1<span style="color:${C.lime}">/5</span></div>`],
    ...[[30.76,2],[44.42,3],[52.06,4],[65.54,5]].map(([tt,n])=>[L(tt),`<div style="background:${C.ink};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 46px/1.2 P">${n}<span style="color:${C.lime}">/5</span></div>`])]});

// ================= HOOK · 0 - 7.74 : big 5 on frame 1, the salesman's tour, "कधीच सांगत नाही" =================
{const t1=L(7.74);
 // साइट व्हिजिट 0.0 · सेल्समन 0.82
 A({t0:-.5,t1,x:540,y:470,w:900,cls:'noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,
   html:`<div class="hd" style="font-size:58px">साइट व्हिजिट</div>`});
 // "5 गोष्टी" comes in on its word (user note 10 Dec: not before it is spoken): पाच 5.64, गोष्टी 5.96, highlighter on पाच
 X(5.64,t1,540,770,900,`<div style="display:flex;align-items:center;justify-content:center;gap:30px"><span class="hl" data-h="${L(5.64)+.3}" style="font:900 330px/1 P;color:${C.ink};padding:0 30px">5</span>
     <span class="rv" data-t="${L(5.96)}" style="font:900 76px/1.35 P;color:${C.ink};text-align:left">गोष्टी</span></div>`,{enter:'zoom',din:.45,fn:null,sfx:'pop',sfxv:.3});
 P(0.82,t1,540,1010,'सेल्समन','k',{st:'font-size:50px'});
 // सॅम्पल फ्लॅट 2.58 · गार्डन 3.76 · स्विमिंग पूल 4.46 (what he shows), greyed out on "कधीच" 6.76
 const SH=(t0,x,svg,lab)=>X(t0,t1,x,y0,280,`<div class="cd" style="padding:22px 10px 14px">${svg}<div style="font:800 38px/1.45 P;margin-top:6px">${lab}</div></div>`,
   {sfx:'pop',sfxv:.18,fn:(t,lt,o)=>{const s=soft(36)(t,lt,o);if(t>=L(6.76)){const p=E.out(clamp((t-L(6.76))/.5));s.filter=`grayscale(${p})`;s.o=1-.45*p}return s}});
 const y0=1230;
 SH(2.58,230,`<div style="width:150px;margin:0 auto">${FLAT(L(2.58))}</div>`,'सॅम्पल फ्लॅट');
 SH(3.76,540,TREE(120),'गार्डन');
 SH(4.46,850,POOL(130),'स्विमिंग पूल');
 // कधीच सांगत नाही 6.76 (red)
 P(6.76,t1,540,1450,'कधीच सांगत नाही','r',{st:'font-size:54px;padding:20px 44px 14px',sfx:'pop',sfxv:.3});
}

// ================= TWIST · 7.74 - 14.78 : five points, the law is on your side =================
{const t1=L(14.78);
 // पाचही गोष्टी 9.34: five number discs; they light one by one on "एकेक" 14.10
 X(9.34,t1,540,640,900,`<div style="display:flex;justify-content:center;gap:26px">${[1,2,3,4,5].map(n=>`<span class="dsc" style="display:inline-flex;width:130px;height:130px;border-radius:50%;background:#fff;border:5px solid ${C.ink};font:900 70px/1 P;color:${C.ink};align-items:center;justify-content:center;box-shadow:0 12px 26px rgba(23,25,28,.12)">${n}</span>`).join('')}</div>`,
   {sfx:'pop',sfxv:.2,draw:(t,lt,o)=>{REV(t,lt,o);o.el.querySelectorAll('.dsc').forEach((e,i)=>{const p=clamp((t-L(14.1)-i*.1)/.2);e.style.background=p>0?C.lime:'#fff'})}});
 // कायद्याने 10.22: RERA Act book · तुमच्या बाजूने 11.0 (green)
 X(10.22,t1,540,1000,520,`<div class="cd" style="display:flex;align-items:center;gap:24px;padding:26px 34px;border-color:${C.ink}">
   <svg viewBox="0 0 90 110" width="96"><rect x="8" y="6" width="74" height="98" rx="8" fill="${C.ink}"/><rect x="18" y="16" width="6" height="78" fill="${C.lime}"/><path d="M36 38 h34 M36 52 h26" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>
   <div style="text-align:left"><div style="font:900 54px/1.3 P">कायदा</div><div style="font:700 32px/1.4 P;color:${C.sl}">RERA Act 2016</div></div></div>`,{sfx:'paper',sfxv:.2});
 P(11.0,t1,540,1230,'तुमच्या बाजूने ✓','g',{st:'font-size:54px;padding:20px 44px 14px',sfx:'pop',sfxv:.25});
 // तुम्हीही साइट व्हिजिटला जाणार असाल 12.02
 X(12.02,t1,540,1410,900,`<div style="font:800 44px/1.5 P;color:${C.ink}">साइट व्हिजिटला जाणार असाल, तर…</div>`,{dy:20});
}

// ================= 1 · 14.78 - 30.76 : sample flat = a promise =================
DOOR(L(14.78));
{const tA=L(23.2),t1=L(30.76);
 HEAD(14.78,15.26,t1,'1',`सॅम्पल फ्लॅट = <span class="hl" data-h="${L(17.2)}">वचन</span>`);
 // the sample flat draws itself (15.26) · ब्रोशर 18.76 beside it
 X(15.26,tA,330,800,470,`<div class="cd" style="padding:26px 24px 18px">${FLAT(L(15.26))}</div>`,{dy:20});
 X(18.76,tA,800,800,300,`<div style="width:240px;margin:0 auto">${BROCH}</div><div style="font:800 38px/1.4 P;margin-top:6px">ब्रोशर</div>`,{dx:40,dy:0,sfx:'paper',sfxv:.2});
 // पैसे भरले 19.42 · माहिती खोटी 20.82 (red ✗)
 P(19.42,tA,330,1080,'₹ पैसे भरले','w',{w:440});
 P(20.82,tA,800,1080,'माहिती खोटी','r',{w:420,sfx:'pop',sfxv:.22});
 // बिल्डरला भरपाई द्यावी लागते 21.96 / 22.48
 X(21.96,tA,540,1290,760,`<div class="cd" style="padding:24px 30px 18px;border-color:${C.grn}"><div style="font:800 50px/1.5 P">बिल्डरला <span class="hl" data-h="${L(22.48)}">भरपाई</span> द्यावी लागते</div></div>`,{sfx:'pop',sfxv:.22});
 TAG(22.48,tA,1440,'RERA कलम 12');
 // प्रोजेक्ट सोडायचा असेल 23.2 → सगळे पैसे 25.02 + व्याज 25.92 → परत 26.72
 P(23.2,t1,540,640,'प्रोजेक्ट सोडायचा असेल तर','w',{st:'font-size:46px'});
 X(25.02,t1,540,850,840,`<div class="cd" style="display:flex;align-items:center;justify-content:center;gap:22px;padding:30px 30px 22px">
   <span style="font:900 58px/1.4 P">₹ सगळे पैसे</span><span class="rv" data-t="${L(25.92)}" style="font:900 58px/1.4 P">+ व्याज</span>
   <span class="rv" data-t="${L(26.72)}"><span class="pl g" style="font-size:48px;padding:12px 28px 8px">परत ✓</span></span></div>`,{sfx:'coin',sfxv:.25});
 // म्हणून: फोटो काढा 28.44 · ब्रोशर जपून ठेवा 29.44
 X(28.44,t1,320,1150,420,`<div class="cd" style="padding:26px 16px 18px">${CAMI(120)}<div style="font:800 40px/1.45 P;margin-top:8px">फोटो काढा</div></div>`,{sfx:'click',sfxv:.3});
 X(29.44,t1,760,1150,420,`<div class="cd" style="padding:22px 16px 18px"><div style="width:100px;margin:0 auto">${BROCH}</div><div style="font:800 40px/1.45 P;margin-top:8px">ब्रोशर <span class="hl" data-h="${L(29.9)}">जपून ठेवा</span></div></div>`,{sfx:'paper',sfxv:.2});
 TAG(23.2,t1,1400,'RERA कलम 12');
}

// ================= 2 · 30.76 - 40.2 : amenity dates in the agreement =================
DOOR(L(30.76));
{const t1=L(40.2);
 HEAD(30.76,33.2,t1,'2','कधी मिळणार?');
 // क्लबहाउस 31.30 · स्विमिंग पूल 31.96 · ओसी 37.07; each gets a date tag on "तारीख" 36.48 (OC on its own word)
 const TL=(t0,x,svg,lab,tD)=>X(t0,t1,x,770,300,`<div class="cd" style="padding:20px 10px 14px">${svg}<div style="font:800 36px/1.45 P;margin-top:4px">${lab}</div>
    <div class="rv" data-t="${L(tD)}" style="margin-top:8px"><span style="display:inline-block;background:${C.lime};border-radius:12px;padding:6px 16px 2px;font:800 32px/1.4 P">${CALI(34)} तारीख</span></div></div>`,{sfx:'pop',sfxv:.18});
 TL(31.30,210,CLUB(110),'क्लबहाउस',36.48);
 TL(31.96,540,POOL(115),'स्विमिंग पूल',36.6);
 TL(37.07,870,OCI(110),'OC',37.65);
 // महारेराच्या आदेशानुसार 33.96 (official logo)
 X(33.96,t1,540,1040,700,`<div style="display:inline-flex;align-items:center;gap:20px;background:#fff;border:3px solid ${C.th};border-radius:999px;padding:12px 34px 12px 14px;box-shadow:0 12px 26px rgba(23,25,28,.13)">
   <img src="a/logo_maharera.png" style="width:78px;height:78px"><span style="font:800 42px/1.3 P">MahaRERA आदेश 57/2024</span></div>`,{sfx:'pop',sfxv:.2});
 // ॲग्रीमेंटमध्येच लिहावं लागतं 38.24 / 39.44
 X(38.24,t1,540,1290,720,`<div class="doc" style="padding:22px 34px 24px">
   <div style="font:800 40px/1.4 P;border-bottom:3px solid ${C.ln};padding-bottom:8px">ॲग्रीमेंट · Annexure-1</div>
   ${['क्लबहाउस','स्विमिंग पूल','OC'].map((r,i)=>`<div style="display:flex;justify-content:space-between;font:700 36px/1.6 P;margin-top:6px"><span>${r}</span><span class="hl" data-h="${L(39.44)+i*.15}">${CALI(30)} तारीख</span></div>`).join('')}</div>`,{sfx:'paper',sfxv:.2});
}

// ================= LOOP 1 · 40.2 - 44.42 : the brochure garden, changed later? =================
{const t1=L(44.42);
 X(40.94,t1,540,800,860,`<div class="cd" style="padding:18px 18px 14px">${GARDEN}<div style="font:800 48px/1.45 P;margin-top:8px">ब्रोशरमधलं गार्डन</div></div>`,{sfx:'paper',sfxv:.2,dy:20});
 P(42.28,t1,540,1170,'नंतर बदललं तर?','w',{st:'font-size:54px;padding:20px 44px 14px'});
 P(43.89,t1,540,1340,'नाही.','k',{st:'font-size:56px;padding:18px 54px 12px',sfx:'pop',sfxv:.25});
}

// ================= 3 · 44.42 - 52.06 : plan change needs 2/3 written consent =================
DOOR(L(44.42));
{const t1=L(52.06);
 HEAD(44.42,44.94,t1,'3','मंजूर नकाशा');
 // layout plan 45.54 · कॉमन एरिया 46.5 (garden outlined) · बदलायचा 47.09 (red dashed box)
 X(45.54,t1,540,780,620,`<div class="cd" style="padding:20px">${LAYOUT()}</div>`,{dy:20,
   draw:(t,lt,o)=>{const p=E.out(clamp((t-L(46.5))/.4)),q=E.out(clamp((t-L(47.09))/.4));o.el.querySelector('.gd').setAttribute('stroke-width',4+5*p);o.el.querySelector('.ca').setAttribute('opacity',q)}});
 X(46.5,t1,840,560,300,`<span class="pl w" style="font-size:36px;padding:10px 24px 6px">कॉमन एरिया</span>`,{z:46});
 // फ्लॅट घेतलेल्या 48.26: 9 buyers · दोन तृतीयांश 49.48: 6 turn green · लेखी संमती 50.88
 X(48.26,t1,330,1210,440,`<div class="cd" style="padding:20px 26px"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${Array.from({length:9},(_,i)=>`<div class="bu" style="width:80px;margin:0 auto">${PERSON('#94A3B8')}</div>`).join('')}</div></div>`,
   {draw:(t,lt,o)=>{o.el.querySelectorAll('.bu').forEach((e,i)=>{const on=i<6&&t>=L(49.48)+i*.12;e.querySelector('svg').querySelectorAll('circle,path').forEach(s=>s.setAttribute('fill',on?C.grn:'#94A3B8'))})}});
 X(49.48,t1,790,1130,400,`<div style="font:900 130px/1.1 P;color:${C.grn}">2/3</div><div style="font:800 36px/1.4 P">किमान</div>`,{sfx:'pop',sfxv:.22});
 P(50.88,t1,790,1320,'लेखी संमती ✓','g',{w:420,st:'font-size:44px'});
 TAG(50.88,t1,1440,'RERA कलम 14(2)');
}

// ================= 4 · 52.06 - 61.98 : registered agent + QR code =================
DOOR(L(52.06));
{const t1=L(61.98);
 HEAD(52.06,53.9,t1,'4','एजंट');
 // agent ID card 52.82 · MahaRERA नोंदणी 55.28 · हवा ✓ 56.1
 X(52.82,t1,540,750,720,`<div class="cd" style="display:flex;align-items:center;gap:26px;padding:24px 30px;text-align:left">
   <div style="width:130px;height:130px;border-radius:20px;background:#F1F5F9;border:3px solid ${C.ln};display:flex;align-items:flex-end;justify-content:center;overflow:hidden"><div style="width:100px">${PERSON(C.sl)}</div></div>
   <div style="flex:1"><div style="font:800 44px/1.4 P">फ्लॅट विकणारा एजंट</div>
    <div class="rv" data-t="${L(54.36)}" style="display:flex;align-items:center;gap:14px;margin-top:10px"><img src="a/logo_maharera.png" style="width:56px;height:56px"><span style="font:700 36px/1.4 P" class="hl" data-h="${L(55.28)}">MahaRERA नोंदणी</span>
    <span class="rv" data-t="${L(56.1)}" style="width:56px">${CHK}</span></div></div></div>`,{sfx:'pop',sfxv:.2});
 // जाहिरातीवरचा 56.62 (ad with QR 57.16) · स्कॅन करा 58.04 (phone + scan line) · तक्रारी 59.28 · नकाशातले बदल 60.04
 X(56.62,t1,320,1170,380,`<div class="cd" style="padding:20px 20px 16px"><div style="font:800 34px/1.4 P;margin-bottom:10px">जाहिरात</div>
   <div class="rv" data-t="${L(57.16)}" style="width:180px;margin:0 auto">${QR()}</div><div class="rv" data-t="${L(57.16)}" style="font:800 30px/1.5 P;margin-top:6px">QR कोड</div></div>`,{sfx:'paper',sfxv:.2});
 X(58.04,t1,770,1170,300,`<div style="position:relative">${PHONE}
   <div class="sc" style="position:absolute;left:24px;right:24px;height:6px;border-radius:3px;background:${C.lime};top:60px;box-shadow:0 0 14px ${C.lime}"></div>
   <div style="position:absolute;left:26px;right:26px;top:150px;text-align:left">
    <div class="rv" data-t="${L(59.28)}" style="background:#FEE2E2;border-radius:10px;padding:10px 14px 6px;font:800 30px/1.35 P;color:${C.redD}">तक्रारी</div>
    <div class="rv" data-t="${L(60.04)}" style="background:#F1F5F9;border-radius:10px;padding:10px 14px 6px;font:800 30px/1.35 P;margin-top:12px">नकाशातले बदल</div></div></div>`,
   {dx:40,dy:0,sfx:'click',sfxv:.25,draw:(t,lt,o)=>{REV(t,lt,o);const s=o.el.querySelector('.sc');const p=clamp((t-L(58.04))/1.2);s.style.top=(60+Math.sin(p*Math.PI)*400)+'px';s.style.opacity=p>0&&p<1?1:0}});
 TAG(55.28,t1,1440,'RERA कलम 9 · QR 1 ऑगस्ट 2023 पासून');
}

// ================= LOOP 2 + 5 · 61.98 - 73.0 : the key, 5 years, 30 days, free repair =================
DOOR(L(61.98));
{const tA=L(65.54),t1=L(73.0);
 // चावी 62.32 · सगळं संपलं? 63.64 · नाही 64.64
 X(62.32,tA,540,760,420,`<div class="cd" style="padding:40px 30px">${KEY(300)}</div>`,{sfx:'click',sfxv:.3});
 P(63.64,tA,540,1050,'सगळं संपलं?','w',{st:'font-size:56px;padding:20px 44px 14px'});
 P(64.64,tA,540,1240,'नाही.','k',{st:'font-size:56px;padding:18px 54px 12px',sfx:'pop',sfxv:.25});
 HEAD(65.54,66.76,t1,'5','पाच वर्षं');
 // चावी मिळाल्यापासून 65.94 → 5-year strip fills on "पाच वर्षं" 66.76-67.46
 X(65.94,t1,540,720,940,`<div class="cd" style="padding:26px 30px 20px"><div style="display:flex;align-items:center;gap:20px">
   <div style="width:120px;flex:none">${KEY(120)}</div>
   <div style="flex:1;display:flex;gap:8px">${[1,2,3,4,5].map(i=>`<div class="yr" style="flex:1;height:70px;border-radius:12px;background:#F1F5F9;border:3px solid ${C.ink};display:flex;align-items:center;justify-content:center;font:900 34px/1 P">${i}</div>`).join('')}</div></div>
   <div style="font:700 32px/1.5 P;color:${C.sl};margin-top:10px">चावी मिळाल्यापासून</div></div>`,
   {draw:(t,lt,o)=>{o.el.querySelectorAll('.yr').forEach((e,i)=>{e.style.background=t>=L(66.76)+i*.14?C.lime:'#F1F5F9'})}});
 // बांधकामात दोष 67.82 / 68.76 (crack draws in red)
 X(67.82,t1,300,1090,400,`<div class="cd" style="padding:20px 20px 14px">${CRACK}<div style="font:800 40px/1.45 P;margin-top:6px">बांधकामात <span style="color:${C.red}" class="rv" data-t="${L(68.76)}">दोष</span></div></div>`,
   {draw:(t,lt,o)=>{REV(t,lt,o);const c=o.el.querySelector('.cr');c.style.strokeDasharray='1';c.style.strokeDashoffset=1-E.inout(clamp((t-L(68.76))/.6))}});
 // तीस दिवसांत 70.44: calendar counts 30 → 0 · मोफत 71.46 · दुरुस्त 72.04
 X(70.44,t1,780,1090,380,`<div class="cd" style="padding:22px 20px 16px"><div style="width:110px;margin:0 auto">${CALI(110)}</div>
   <div style="font:900 64px/1.3 P" class="dd">30</div><div style="font:800 36px/1.4 P">दिवसांत</div></div>`,
   {sfx:'ticks',sfxv:.2,draw:(t,lt,o)=>{const n=Math.round(30*(1-E.out(clamp((t-L(70.44))/1.0))));const e=o.el.querySelector('.dd');const h=n+'';if(e.textContent!==h)e.textContent=h}});
 P(71.46,t1,540,1330,'मोफत दुरुस्ती ✓','g',{st:'font-size:54px;padding:20px 44px 14px',sfx:'pop',sfxv:.25});
 TAG(71.46,t1,1450,'RERA कलम 14(3)');
}

// ================= RECAP · 73.0 - 81.08 : five rows, each on its number =================
DOOR(L(73.0));
{const t1=L(81.08);
 const R=[[73.55,74.1,'सॅम्पल फ्लॅट = वचन'],[75.02,75.52,'सुविधांची तारीख'],[76.72,77.3,'नकाशा · 2/3 संमती'],[77.9,78.5,'एजंट · QR कोड'],[79.38,79.9,'5 वर्षांची दुरुस्ती']];
 X(73.0,t1,540,880,880,`<div class="doc" style="padding:28px 40px 30px">
   <div style="font:900 50px/1.4 P;text-align:center;border-bottom:3px solid ${C.ln};padding-bottom:12px">साइट व्हिजिट चेकलिस्ट</div>
   ${R.map(([tn,th,txt],i)=>`<div class="rv" data-t="${L(tn)}" style="display:flex;align-items:center;gap:22px;margin-top:22px"><span style="display:inline-flex;width:70px;height:70px;border-radius:50%;background:${C.ink};color:${C.lime};font:900 40px/1 P;align-items:center;justify-content:center;flex:none">${i+1}</span>
     <span class="hl" data-h="${L(th)}" style="font:800 46px/1.45 P">${txt}</span></div>`).join('')}</div>`,{sfx:'paper',sfxv:.2});
}

// ================= INSIGHT · 81.08 - 84.54 =================
{const t1=L(84.54);
 X(81.08,t1,540,720,900,`<div class="hd" style="font-size:62px">सेल्समन फ्लॅट विकतो</div>`);
 X(82.58,t1,540,960,700,`<div class="cd" style="padding:30px 34px 22px;border-color:${C.ink}"><div style="font:900 60px/1.5 P">तुमचं संरक्षण</div>
   <div class="rv" data-t="${L(83.54)}" style="font:900 60px/1.5 P"><span class="hl" data-h="${L(83.54)}">कागदात</span> असतं</div></div>`,{sfx:'paper',sfxv:.2});
}

// ================= CTA · 84.54 - 89.27 : comment "साइट" + number =================
{const t1=L(89.27);
 X(84.54,t1,540,620,920,`<div class="hd" style="font-size:56px">साइट व्हिजिटला <span class="rv" data-t="${L(85.98)}">काय विचारायचं</span><br><span class="rv" data-t="${L(86.46)}" style="color:${C.red}">राहून गेलं?</span></div>`,{dy:-30});
 X(87.7,t1,540,880,700,`<div style="display:flex;justify-content:center;gap:18px">${[1,2,3,4,5].map(n=>`<span style="display:inline-flex;width:96px;height:96px;border-radius:50%;background:#fff;border:4px solid ${C.ink};font:900 52px/1 P;align-items:center;justify-content:center">${n}</span>`).join('')}</div>`,{dy:20});
 COMMENT_BOX(L(87.44),t1,87.7,88.94,'साइट 2',{x:490,w:740,y:1180,col:C.redD});
}

// ================= Outro · 89.27 - END : logo + Follow + sources =================
A({t0:L(89.4),t1:END+1,x:540,y:760,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.25)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(89.6,END+1,540,1050,640,`<div style="font:800 42px/1.45 P;color:${C.ink}">अशाच रिअल इस्टेट माहितीसाठी</div>`,{dy:20});
FOLLOW_FLIP(L(91.16),END+1,92.36,{y:1180,w:560,fs:34,col:C.redD});
X(91.4,END+1,540,1395,640,`<div style="font:600 22px/1.5 P;color:${C.sl}">RERA Act 2016 कलम 9, 12, 14(2), 14(3) · MahaRERA आदेश 57/2024 (30 जुलै 2024) · QR नियम 1 ऑगस्ट 2023 · 10 डिसें 2026 पर्यंत · कायदेशीर सल्ला नाही</div>`,{dy:10});
}
