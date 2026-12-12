// बिल्डर सांगत नाही अशा 5 गोष्टी (13 Dec 2026). Look "Red pen on the buyer's file" (look.md):
// house page (white + dot grid), white cards; navy = what the sales office shows, red pen = what is not told, green = what the buyer checks.
// Every element at its spoken word minus 0.12 s (L). Times come from site/cues.js through Q('script words').
// Calm motion: soft fade-rise, no punch / shake / float, no ambient layer, no progress bar. Section change = index tab from the right + soft cross-fade.
const C={ink:'#27272A',nv:'#1E3A8A',nvL:'#E0E7FF',red:'#DC2626',redL:'#FEE2E2',grn:'#16A34A',grnL:'#DCFCE7',th:'#A8977F',sl:'#52525B',ln:'#E4E4E7'};
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
{const st=document.createElement('style');st.textContent=`
#root{background:#F6F5F1!important;color:${C.ink}}
#grid{display:block!important;position:absolute;inset:-120px;opacity:.7!important;background-image:radial-gradient(rgba(168,151,127,.38) 2.5px,transparent 3px)!important;background-size:54px 54px!important;-webkit-mask-image:none!important}
#spot,#tint,#vig{display:none!important}#grain{opacity:.02!important}
.cd{background:#fff;border:3px solid ${C.th};border-radius:26px;box-shadow:0 22px 44px rgba(39,39,42,.12),0 3px 10px rgba(39,39,42,.06);color:${C.ink};text-align:center}
.doc{background:#fff;color:${C.ink};border-radius:18px;border:3px solid ${C.ln};box-shadow:0 22px 44px rgba(39,39,42,.13);text-align:left}
.pl{display:inline-block;border-radius:999px;padding:16px 34px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 12px 26px rgba(39,39,42,.15)}
.pl.k{background:${C.ink};color:#fff}.pl.r{background:${C.red};color:#fff}.pl.g{background:${C.grn};color:#fff}.pl.n{background:${C.nv};color:#fff}.pl.w{background:#fff;color:${C.ink};border:3px solid ${C.th}}
.hd{font:900 60px/1.5 P;color:${C.ink};text-align:center}
.nb{display:inline-flex;width:88px;height:88px;border-radius:50%;background:${C.nv};color:#fff;font:900 56px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:20px}
.ex{display:inline-block;background:${C.ink};color:#fff;border-radius:10px;padding:4px 16px 0;font:700 28px/1.5 P}
.rv{display:inline-block}.rvb{display:block}
.pen{fill:none;stroke:${C.red};stroke-width:7;stroke-linecap:round}
.row{display:flex;align-items:center;gap:18px;font:700 40px/1.5 P;padding:10px 0 6px;border-bottom:2px dashed ${C.ln}}
`;document.head.appendChild(st)}

// ---------- drawings ----------
const CHK=(w=64)=>`<svg viewBox="0 0 100 100" width="${w}" style="vertical-align:middle"><circle cx="50" cy="50" r="46" fill="${C.grn}"/><path d="M28 52 l15 15 30 -32" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BAD=(w=64)=>`<svg viewBox="0 0 100 100" width="${w}" style="vertical-align:middle"><circle cx="50" cy="50" r="46" fill="${C.red}"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const WARN=(w=70)=>`<svg viewBox="0 0 100 92" width="${w}"><path d="M50 6 L96 86 H4 Z" fill="${C.red}" stroke="${C.red}" stroke-width="8" stroke-linejoin="round"/><path d="M50 34 v26" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="50" cy="74" r="6" fill="#fff"/></svg>`;
// red pen ring that draws itself at time t (absolute, already minus L)
const RING=(t,cx,cy,rx,ry)=>`<ellipse class="pen" data-d="${t}" pathLength="1" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(-5 ${cx} ${cy})"/>`;
const KEY=(w=260)=>`<svg viewBox="0 0 200 90" width="${w}"><g fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"><circle cx="42" cy="45" r="28"/><circle cx="42" cy="45" r="8"/><path d="M70 45 h116 M160 45 v22 M180 45 v15"/></g></svg>`;
const PALM=`<svg viewBox="0 0 400 130" width="100%"><path d="M20 30 q180 90 360 0 v60 q-180 60 -360 0 z" fill="#F3D9B1" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/></svg>`;
const BLDG=`<svg viewBox="0 0 260 220" width="100%"><rect x="20" y="10" width="220" height="205" fill="#fff" stroke="${C.ink}" stroke-width="6"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${44+c*64}" y="${30+r*56}" width="44" height="36" fill="${C.nvL}"/>`).join('')).join('')}<rect x="108" y="190" width="44" height="25" fill="${C.ink}"/></svg>`;
const SAVE=`<svg viewBox="0 0 100 110" width="110"><path d="M20 10 h60 v90 l-30 -24 l-30 24 z" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/></svg>`;
const SHARE=`<svg viewBox="0 0 120 110" width="120"><path d="M10 52 L110 10 L80 100 L58 64 Z M58 64 L110 10" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/></svg>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const q=(ph,af=-1)=>{try{return Q(ph,af)}catch(e){console.error(e.message);return Math.max(af,0)}};
const END=114.4;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
// children with data-t fade-rise in, data-d paths draw (all absolute voice-minus-L times)
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);o.dw=[...o.el.querySelectorAll('[data-d]')].map(e=>[e,+e.dataset.d]);
    for(const [e] of o.dw){e.style.strokeDasharray='1'}}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px)`}
  for(const [e,dt] of o.dw){e.style.strokeDashoffset=1-E.inout(clamp((t-dt)/.55))}};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.55,exit:'fade',dout:.3,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||800,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45},o));
const BIG='font-size:54px;padding:20px 44px 14px';
// section head + index tab sliding in from the right edge
const HEAD=(tN,tT,t1,n,title)=>{
  X(tN,t1,540,450,1000,`<div class="hd"><span class="nb">${n}</span><span class="rv" data-t="${L(tT)}">${title}</span></div>`,{dy:-30,z:44,sfx:'pop',sfxv:.2});
  A({t0:L(tN)-.25,t1:L(tN)+.9,x:990,y:960,w:180,cls:'noshadow',z:500,enter:'fade',din:.3,exit:'fade',dout:.35,float:0,fn:soft(0,200),
    html:`<div style="background:${C.nv};color:#fff;border-radius:26px 0 0 26px;padding:60px 0 46px;text-align:center;font:900 110px/1 P;box-shadow:-12px 16px 36px rgba(30,58,138,.3)">${n}</div>`})};

// ---------- cue times ----------
const t1s=q('नंबर एक'),t2s=q('नंबर दोन'),t3s=q('नंबर तीन'),t4s=q('नंबर चार'),t5s=q('नंबर पाच'),tC=q('यातली कोणती'),tV=111.3;

// ---------- HUD: logo chip + footer, point counter ----------
const tOut=tV+.1;
A({parent:hud(),t0:-.5,t1:tOut,x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid ${C.th};border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(39,39,42,.10)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:tOut,x:540,y:300,w:420,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.sl};text-align:left">* सर्वसाधारण माहिती, कायदेशीर सल्ला नाही<br>13 डिसें 2026 पर्यंत</div>`});
{const pc=n=>`<div style="background:${C.nv};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 46px/1.2 P">${n}<span style="color:#C7D2FE">/5</span></div>`;
 A({parent:hud(),t0:L(t1s),t1:L(tC),x:905,y:300,w:190,cls:'noshadow',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:pc(1),
  texts:[[0,pc(1)],...[[t2s,2],[t3s,3],[t4s,4],[t5s,5]].map(([tt,n])=>[L(tt),pc(n)])]});}

// ================= HOOK A · 0 - 2.4 : "तुमचा बिल्डर … कधीच सांगणार नाही" =================
{const t1=L(q('एक हजार'));
 X(0,t1,540,560,900,`<div class="hd" style="font-size:84px;color:${C.nv}">तुमचा बिल्डर</div>`,{dy:0,din:.2});
 X(0,t1,540,900,720,`<svg viewBox="0 0 720 520" width="100%"><path d="M60 20 h600 a50 50 0 0 1 50 50 v280 a50 50 0 0 1 -50 50 h-330 l-110 100 v-100 h-110 a50 50 0 0 1 -50 -50 v-280 a50 50 0 0 1 50 -50z" fill="#fff" stroke="${C.nv}" stroke-width="8"/>
   <circle cx="250" cy="210" r="24" fill="${C.nv}"/><circle cx="360" cy="210" r="24" fill="${C.nv}"/><circle cx="470" cy="210" r="24" fill="${C.nv}"/></svg>`,{dy:0,din:.2});
 P(q('कधीच'),t1,540,1330,'कधीच सांगणार नाही','r',{st:BIG,sfx:'pop',sfxv:.28});
}

// ================= HOOK B · 2.4 - 7.6 : 1000 sq ft paid, 700 lived in =================
{const t0=q('एक हजार'),t1=L(q('आणि हे तर')),t7=L(q('फक्त सातशे'));
 X(t0,t1,540,480,900,`<div class="hd" style="font-size:92px;color:${C.nv}">1000 <span style="font-size:56px">sq ft</span> <span class="rv" data-t="${L(q('फ्लॅटचे'))}" style="font-size:56px;color:${C.ink}">चा फ्लॅट</span></div>`,{dy:-20,sfx:'pop',sfxv:.25});
 X(t0,t1,540,960,700,`<div style="position:relative;width:700px;height:700px;border-radius:26px;background:#fff;border:6px solid ${C.nv};overflow:hidden;box-shadow:0 22px 44px rgba(39,39,42,.12)">
   <div class="hat" style="position:absolute;inset:0;background:repeating-linear-gradient(45deg,${C.redL} 0 26px,#fff 26px 44px);opacity:0"></div>
   <div class="inn" style="position:absolute;inset:0;background:${C.nvL};border:0 solid ${C.grn};border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center">
     <div class="num" style="font:900 170px/1.1 P;color:${C.nv}">1000</div><div style="font:700 44px/1.3 P">sq ft</div></div></div>`,
   {dy:20,draw:(t,lt,o)=>{const p=E.inout(clamp((t-t7)/.9));const m=p*82;const i=o.el.querySelector('.inn');i.style.inset=m+'px';i.style.background=p>.5?C.grnL:C.nvL;i.style.borderWidth=(p*8)+'px';
     o.el.querySelector('.hat').style.opacity=p;const n=o.el.querySelector('.num');const v=Math.round(1000-300*p)+'';if(n.textContent!==v)n.textContent=v;n.style.color=p>.5?C.grn:C.nv}});
 X(q('पैसे'),t1,230,1440,300,`<div style="display:flex;gap:14px;justify-content:center">${[0,1].map(()=>`<span style="display:inline-flex;width:130px;height:80px;border-radius:12px;background:${C.grnL};border:4px solid ${C.grn};font:900 48px/1 P;color:${C.grn};align-items:center;justify-content:center">₹</span>`).join('')}</div>`,{dy:20,sfx:'coin',sfxv:.2});
 P(q('फक्त सातशे'),t1,620,1440,'राहणार फक्त 700','r',{w:560,st:'font-size:50px',sfx:'pop',sfxv:.28});
 X(q('फक्त सातशे')+.5,t1,540,1560,300,`<span class="ex">उदाहरण</span>`,{dy:10});
}

// ================= HOOK C · 7.6 - 14.5 : five things, the fifth =================
{const t0=q('आणि हे तर'),t1=L(t1s),t5=L(q('पाचवी'));
 X(t0,t1,540,520,900,`<div class="hd" style="font-size:64px">हे तर काहीच नाही</div>`,{dy:-20});
 P(q('लपवतात'),t1,540,700,'बिल्डर लपवतात','r',{st:BIG,sfx:'pop',sfxv:.25});
 X(q('पाच गोष्टी'),t1,540,1010,800,`<div style="display:flex;align-items:center;justify-content:center;gap:30px"><span style="font:900 380px/1 P;color:${C.nv}">5</span><span class="rv" data-t="${L(q('गोष्टी',q('पाच गोष्टी')))}" style="font:900 96px/1.4 P">गोष्टी</span></div>`,{enter:'zoom',din:.45,fn:null,sfx:'pop',sfxv:.3});
 X(q('पाच गोष्टी')+.3,t1,540,1330,900,`<div style="display:flex;gap:22px;justify-content:center">${[1,2,3,4,5].map(n=>`<span class="tl${n}" style="display:inline-flex;width:140px;height:140px;border-radius:24px;background:#fff;border:4px solid ${C.th};font:900 70px/1 P;color:${C.nv};align-items:center;justify-content:center">${n}</span>`).join('')}</div>`,
   {dy:20,draw:(t,lt,o)=>{const e=o.el.querySelector('.tl5');const on=t>=t5;e.style.background=on?C.red:'#fff';e.style.color=on?'#fff':C.nv;e.style.borderColor=on?C.red:C.th}});
 P(q('भयानक'),t1,540,1540,'पाचवी · सगळ्यात भयानक','k',{st:'font-size:46px',sfx:'pop',sfxv:.22});
}

// ================= 1 · एरियाचा खेळ =================
{const t0=t1s,tB=L(q('तुमचा खरा')),t1=L(t2s);
 HEAD(t0,q('एरियाचा खेळ'),t1,'1','एरियाचा खेळ');
 // A: what gets counted in super built-up
 P(q('सुपर बिल्ट'),tB,540,640,'Super built-up एरिया','n',{st:'font-size:50px',sfx:'pop',sfxv:.22});
 const part=(ph,txt,st)=>`<div class="rv" data-t="${L(q(ph,t0))}" style="${st};background:${C.redL};border:4px solid ${C.red};border-radius:12px;display:flex;align-items:center;justify-content:center;font:800 36px/1.3 P;color:${C.red}">${txt}</div>`;
 X(q('त्यात',t0),tB,540,1120,760,`<div class="cd" style="padding:26px;display:grid;grid-template-columns:1fr 150px 150px;grid-template-rows:170px 170px 130px 130px;gap:16px">
   ${[0,1].map(()=>`<div style="background:${C.grnL};border:4px solid ${C.grn};border-radius:12px;display:flex;align-items:center;justify-content:center;font:800 38px/1.3 P;color:${C.grn}">फ्लॅट</div>`).join('<i style="display:none"></i>')}
   ${part('जिने','जिने','grid-column:2;grid-row:1/3')}${part('लिफ्टची','लिफ्ट','grid-column:3;grid-row:1/3')}
   ${part('लॉबी','लॉबी','grid-column:1/4;grid-row:3')}${part('क्लब हाऊस','क्लब हाऊस','grid-column:1/4;grid-row:4')}</div>`,{dy:24,sfx:'paper',sfxv:.2});
 // B: carpet bar drops 25 → 35%
 const t25=L(q('पंचवीस')),t35=L(q('पस्तीस'));
 X(q('तुमचा खरा'),t1,540,950,820,`<div class="cd" style="padding:30px 40px 20px;display:flex;gap:60px;justify-content:center;align-items:flex-end;height:640px;box-sizing:border-box">
   <div style="width:230px"><div style="height:480px;background:${C.nv};border-radius:16px"></div><div style="font:800 30px/1.6 P;color:${C.nv}">Super built-up</div></div>
   <div style="width:230px;position:relative"><div style="height:480px;border:4px dashed ${C.red};border-radius:16px;box-sizing:border-box;position:relative">
     <div class="cb" style="position:absolute;left:-4px;right:-4px;bottom:-4px;height:480px;background:${C.grn};border-radius:16px"></div>
     <div class="pc" style="position:absolute;left:-30px;right:-30px;top:14px;font:900 50px/1.2 P;color:${C.red};opacity:0"></div></div>
     <div style="font:800 30px/1.6 P;color:${C.grn}">कारपेट एरिया</div></div></div>`,
   {dy:24,sfx:'paper',sfxv:.2,draw:(t,lt,o)=>{const a=E.inout(clamp((t-t25)/.5)),b=E.inout(clamp((t-t35)/.5));o.el.querySelector('.cb').style.height=(480*(1-.25*a-.10*b))+'px';
     const p=o.el.querySelector('.pc');p.style.opacity=clamp((t-t25)/.3);const h=t>=t35?'25-35%<br>कमी':'25%';if(p.dataset.h!==h){p.dataset.h=h;p.innerHTML=h}}});
 X(q('नेहमी कारपेट'),t1,540,1390,820,`<div class="cd" style="padding:22px 30px 16px;border-color:${C.grn};font:800 46px/1.5 P">कारपेट एरियाचा <span class="rv" data-t="${L(q('रेट विचारा'))}">रेट विचारा <span class="rv" data-t="${L(q('विचारा',q('रेट विचारा')))}">${CHK(60)}</span></span></div>`,{dy:20,sfx:'pop',sfxv:.2});
 P(q('RERA नुसार'),t1,540,1550,`RERA · <span class="rv" data-t="${L(q('विक्री कारपेट'))}">विक्री कारपेट एरियावरच</span>`,'n',{st:'font-size:40px',sfx:'pop',sfxv:.2});
}

// ================= 2 · होर्डिंगवरची किंमत =================
{const t0=t2s,tB=L(q('की ऐंशी')),tD=L(q('ऑल इन्क्लुसिव्ह')),t1=L(t3s);
 HEAD(t0,q('होर्डिंगवरची'),t1,'2','होर्डिंगवरची किंमत');
 X(q('होर्डिंगवरची'),tB,540,700,640,`<div style="background:${C.nv};color:#fff;border-radius:22px;padding:26px 20px 16px;box-shadow:0 22px 44px rgba(30,58,138,.28)"><div style="font:900 84px/1.2 P">₹ किंमत</div>
   <div class="rv" data-t="${L(q('बेस प्राइस'))}" style="margin-top:6px"><span style="display:inline-block;background:#fff;color:${C.nv};border-radius:999px;padding:6px 26px 2px;font:800 38px/1.4 P">फक्त बेस प्राइस</span></div></div>
   <div style="display:flex;justify-content:space-around;padding:0 110px"><span style="width:20px;height:70px;background:${C.ink}"></span><span style="width:20px;height:70px;background:${C.ink}"></span></div>`,{dy:24,sfx:'paper',sfxv:.2});
 const rows=[['फ्लोर राईज','फ्लोर राईज'],['पार्किंग','पार्किंग'],['क्लब मेंबरशिप','क्लब मेंबरशिप'],['मेंटेनन्स डिपॉजिट','मेंटेनन्स डिपॉजिट'],['स्टॅम्प ड्युटी','स्टॅम्प ड्युटी'],['GST','GST']];
 X(q('त्यात फ्लोर'),tD,540,1260,620,`<div class="doc" style="padding:14px 40px 22px;border-radius:6px 6px 18px 18px">${rows.map(([ph,tx])=>`<div class="row rv rvb" data-t="${L(q(ph,t0))}" style="display:flex"><span style="font:900 50px/1 P;color:${C.red};width:44px">+</span>${tx}</div>`).join('')}</div>`,{dy:-20,sfx:'ticks',sfxv:.18});
 // B: 80 → 95
 X(q('ऐंशी'),t1,540,700,900,`<div style="display:flex;align-items:center;justify-content:center;gap:24px"><span style="font:900 72px/1.3 P;color:${C.nv};white-space:nowrap">₹80 लाख</span>
   <span class="rv" data-t="${L(q('पंच्याण्णव'))}" style="font:900 64px/1.3 P;color:${C.red}">→</span><span class="rv" data-t="${L(q('पंच्याण्णव'))}" style="font:900 92px/1.3 P;color:${C.red};white-space:nowrap">₹95 लाख</span></div>
   <div class="rv" data-t="${L(q('पंच्याण्णव'))+.4}" style="margin-top:4px"><span class="ex">उदाहरण</span></div>`,{dy:24,sfx:'pop',sfxv:.25});
 X(q('ऑल इन्क्लुसिव्ह'),t1,540,1240,800,`<div class="cd" style="padding:30px 40px 26px;border-color:${C.grn}"><div style="font:900 50px/1.45 P;color:${C.grn}">ऑल इन्क्लुसिव्ह<br>कॉस्ट शीट</div>
   ${[420,360,300].map(w=>`<div style="height:22px;width:${w}px;border-radius:11px;background:${C.ln};margin:16px auto 0"></div>`).join('')}
   <div class="rv rvb" data-t="${L(q('लेखी'))}" style="display:flex;align-items:center;justify-content:center;gap:20px;margin-top:22px;font:900 50px/1.4 P">लेखी
     <svg viewBox="0 0 240 60" width="220"><path class="pen" style="stroke:${C.nv}" data-d="${L(q('लेखी'))}" pathLength="1" d="M10 44 q30 -50 60 -4 t60 0 t60 0 l40 -20"/></svg>${CHK(64)}</div></div>`,{dy:24,sfx:'paper',sfxv:.2});
}

// ================= 3 · सॅम्पल फ्लॅट = फिल्मचा सेट =================
{const t0=t3s,tB=L(q('छोट्या')),tD=L(q('तुम्हाला प्रत्यक्षात')),t1=L(t4s);
 HEAD(t0,q('सॅम्पल फ्लॅट',t0),t1,'3','सॅम्पल फ्लॅट');
 const it=(ph,x,y,txt)=>`<text class="rv" data-t="${L(q(ph,t0))}" x="${x}" y="${y}" text-anchor="middle" font-family="P" font-weight="800" font-size="30" fill="${C.red}">${txt}</text>`;
 const g=(ph,inner)=>`<g class="rv" data-t="${L(q(ph,t0))}" style="display:inline">${inner}</g>`;
 X(q('सॅम्पल फ्लॅट',t0),tB,540,960,860,`<div class="cd" style="padding:16px"><svg viewBox="0 0 820 760" width="100%"><path d="M20 620 H800 M20 620 V40 H800 V620" fill="none" stroke="${C.ink}" stroke-width="6"/>
   ${g('आरसे',`<rect x="80" y="150" width="170" height="340" rx="12" fill="${C.nvL}" stroke="${C.nv}" stroke-width="6"/><path d="M110 200 l60 -30 M110 260 l110 -55" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`)}
   ${g('बारीक फर्निचर',`<rect x="330" y="520" width="250" height="100" rx="26" fill="${C.nvL}" stroke="${C.nv}" stroke-width="6"/><rect x="360" y="470" width="190" height="70" rx="22" fill="${C.nvL}" stroke="${C.nv}" stroke-width="6"/>`)}
   ${g('महागडी फिटिंग्स',`<path d="M470 40 v90" stroke="${C.nv}" stroke-width="6"/><path d="M420 190 a50 50 0 0 1 100 0 z" fill="#FEF3C7" stroke="${C.nv}" stroke-width="6"/><circle cx="470" cy="150" r="22" fill="none" stroke="${C.nv}" stroke-width="6"/>`)}
   ${g('परफेक्ट लायटिंग',`<path d="M700 620 V330" stroke="${C.nv}" stroke-width="6"/><path d="M640 330 h120 l-24 -110 h-72 z" fill="#FEF3C7" stroke="${C.nv}" stroke-width="6"/><path d="M600 380 l-50 40 M610 300 l-60 -10" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>`)}
   ${RING(L(q('आरसे',t0))+.15,165,320,130,210)}${RING(L(q('बारीक फर्निचर',t0))+.15,455,545,170,105)}${RING(L(q('महागडी फिटिंग्स',t0))+.15,470,150,95,85)}${RING(L(q('परफेक्ट लायटिंग',t0))+.15,690,300,105,115)}
   ${it('आरसे',165,570,'आरसे')}${it('बारीक फर्निचर',455,690,'बारीक फर्निचर')}${it('महागडी फिटिंग्स',470,275,'महागडी फिटिंग्स')}${it('परफेक्ट लायटिंग',680,470,'परफेक्ट लायटिंग')}</svg></div>`,{dy:24,sfx:'paper',sfxv:.2});
 X(q('फिल्मचा'),tB,540,1500,560,`<div style="transform:rotate(-4deg)"><div style="height:44px;border-radius:10px 10px 0 0;background:repeating-linear-gradient(115deg,${C.ink} 0 44px,#fff 44px 78px);border:5px solid ${C.ink}"></div>
   <div style="background:${C.ink};color:#fff;border-radius:0 0 14px 14px;padding:14px 0 8px;font:900 56px/1.3 P">फिल्मचा सेट</div></div>`,{dy:20,sfx:'click',sfxv:.3});
 // B: small room made to look big
 const tBig=L(q('मोठ्या'));
 X(q('छोट्या'),tD,540,900,820,`<div style="position:relative;width:820px;height:560px">
   <div class="bg" style="position:absolute;inset:150px 200px;border:6px dashed ${C.red};border-radius:18px;opacity:0"></div>
   <div style="position:absolute;inset:150px 200px;background:${C.grnL};border:7px solid ${C.grn};border-radius:16px;display:flex;align-items:center;justify-content:center;font:900 46px/1.3 P;color:${C.grn}">छोटी खोली</div>
   <div class="rv" data-t="${tBig}" style="position:absolute;left:0;right:0;top:-4px;font:900 46px/1.3 P;color:${C.red}">मोठी दिसते</div></div>`,
   {dy:20,sfx:'pop',sfxv:.2,draw:(t,lt,o)=>{REV(t,lt,o);const p=E.inout(clamp((t-tBig)/.9));const b=o.el.querySelector('.bg');b.style.opacity=clamp((t-tBig)/.2);b.style.inset=`${150-90*p}px ${200-190*p}px`}});
 P(q('मुद्दाम'),tD,540,1340,'अनेकदा मुद्दाम','r',{st:BIG,sfx:'pop',sfxv:.25});
 // C: sample flat vs specification sheet, line by line
 const tO=q('ओळ न्'),rw=(c,i,tk)=>`<div style="height:84px;border-radius:14px;background:${c};margin-top:20px;display:flex;align-items:center;justify-content:flex-end;padding-right:14px">${tk?`<span class="rv" data-t="${L(tO)+i*.3}">${CHK(54)}</span>`:''}</div>`;
 X(q('तुम्हाला प्रत्यक्षात'),t1,290,1000,440,`<div class="cd" style="padding:22px 26px 28px"><div style="font:900 40px/1.4 P;color:${C.nv}">सॅम्पल फ्लॅट</div><div style="font:700 28px/1.4 P;color:${C.sl}">दिसतं ते</div>${[0,1,2,3].map(i=>rw(C.nvL,i,0)).join('')}</div>`,{dx:-40,dy:0,sfx:'paper',sfxv:.2});
 X(q('ॲग्रीमेंटमधल्या',t0),t1,790,1000,440,`<div class="cd" style="padding:22px 26px 28px;border-color:${C.grn}"><div style="font:900 36px/1.5 P;color:${C.grn}">स्पेसिफिकेशन शीट</div><div style="font:700 28px/1.4 P;color:${C.sl}">ॲग्रीमेंटमधली</div>${[0,1,2,3].map(i=>rw(C.grnL,i,1)).join('')}</div>`,{dx:40,dy:0,sfx:'paper',sfxv:.2});
 P(tO,t1,540,1480,'ओळ न् ओळ जुळवा','g',{st:BIG,sfx:'pop',sfxv:.25});
}

// ================= 4 · पझेशनची तारीख =================
{const t0=t4s,tB=L(q('ॲग्रीमेंटमधली'))+.25,tD=q('सेल्स स्पीचवर'),t1=L(t5s);
 HEAD(t0,q('पझेशनची'),t1,'4','पझेशनची तारीख');
 const t27=L(q('दोन हजार सत्तावीस'));
 X(q('ब्रोशरमधली'),tB,540,940,680,`<div style="background:${C.nv};color:#fff;border-radius:24px;padding:26px 30px 30px;box-shadow:0 22px 44px rgba(30,58,138,.28)"><div style="font:900 50px/1.4 P">ब्रोशर</div>
   <svg viewBox="0 0 600 200" width="100%"><rect width="600" height="200" rx="14" fill="rgba(255,255,255,.14)"/><path d="M80 200 V90 h110 v110 M240 200 V40 h130 v160 M420 200 V110 h110 v90" fill="none" stroke="#fff" stroke-width="6"/></svg>
   <div style="font:700 36px/1.6 P">पझेशन</div>
   <div style="position:relative;height:190px"><div class="rv rvb" data-t="${t27}" style="font:900 170px/1.1 P">2027</div>
     <svg viewBox="0 0 620 190" style="position:absolute;inset:0" width="100%">${RING(t27+.35,310,95,290,88)}</svg></div></div>`,{dy:24,sfx:'paper',sfxv:.2});
 P(q('अंदाज'),tB,540,1500,'फक्त अंदाज','r',{st:'font-size:62px;padding:22px 54px 14px',sfx:'pop',sfxv:.28});
 // B: the agreement page
 X(q('ॲग्रीमेंटमधली')+.3,t1,540,800,800,`<div class="doc" style="padding:26px 44px 34px"><div style="font:900 50px/1.4 P;text-align:center;border-bottom:3px solid ${C.ln};padding-bottom:10px">ॲग्रीमेंट</div>
   <div style="display:flex;align-items:center;gap:20px;margin-top:22px;font:800 40px/1.4 P;white-space:nowrap">तारीख <span style="background:${C.grnL};border:3px solid ${C.grn};border-radius:10px;padding:4px 22px 0;color:${C.grn}">__ / __ / 20__</span></div>
   <div class="rv rvb" data-t="${L(q('वेगळी'))+.3}" style="color:${C.red};font:800 40px/1.5 P;margin-top:6px">वेगळी असू शकते</div>
   ${[['ग्रेस पिरियड','ग्रेस पिरियड'],['फोर्स मेजरचे','फोर्स मेजर']].map(([ph,tx])=>`<div class="rv rvb" data-t="${L(q(ph,t0))}" style="margin-top:26px;font:800 46px/1.3 P">${tx}
     <svg viewBox="0 0 400 16" width="${tx.length*30}" style="display:block"><path class="pen" data-d="${L(q(ph,t0))+.15}" pathLength="1" d="M4 8 q100 -8 200 0 t190 -2"/></svg></div>`).join('')}</div>`,{dy:-24,sfx:'paper',sfxv:.2});
 const tr=(ph,x,lab,ic,mark,col)=>X(q(ph,tD),t1,x,1340,290,`<div class="cd" style="padding:22px 10px 14px;border-color:${col}"><div style="height:150px;display:flex;align-items:center;justify-content:center">${ic}</div><div style="font:800 32px/1.5 P">${lab}</div><div class="rv" data-t="${L(mark)}" style="margin-top:4px">${col===C.red?BAD(70):CHK(70)}</div></div>`,{dy:24,sfx:'pop',sfxv:.2});
 tr('सेल्स स्पीचवर',215,'सेल्स स्पीच',`<svg viewBox="0 0 160 130" width="150"><path d="M14 10 h132 a10 10 0 0 1 10 10 v60 a10 10 0 0 1 -10 10 h-70 l-30 30 v-30 h-32 a10 10 0 0 1 -10 -10 v-60 a10 10 0 0 1 10 -10z" fill="${C.nvL}" stroke="${C.nv}" stroke-width="6"/></svg>`,q('नाही',tD),C.red);
 tr('ॲग्रीमेंटमधल्या',540,'ॲग्रीमेंट',`<svg viewBox="0 0 110 140" width="100"><rect x="6" y="6" width="98" height="128" rx="10" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M24 40 h62 M24 66 h62 M24 92 h40" stroke="${C.ln}" stroke-width="8"/></svg>`,q('ॲग्रीमेंटमधल्या',tD)+.3,C.grn);
 tr('महारेरा',865,'महारेरा',`<img src="a/logo_maharera.png" style="height:140px">`,q('वेबसाईटवरच्या'),C.grn);
 P(q('तारखेवर'),t1,540,1590,'या तारखेवर विश्वास ठेवा','g',{st:'font-size:46px',sfx:'pop',sfxv:.25});
}

// ================= 5 · OC =================
{const t0=t5s,tB=L(q('यामुळे')),tD=q('OC पाहिल्याशिवाय'),t1=L(tC);
 HEAD(t0,q('ऑक्यूपन्सी'),t1,'5','ऑक्यूपन्सी सर्टिफिकेट');
 X(q('ऑक्यूपन्सी'),tB,540,760,720,`<div class="cd" style="padding:22px"><div style="border:4px dashed ${C.th};border-radius:14px;padding:20px 10px 14px">
   <div style="font:700 34px/1.4 P;color:${C.th}">Occupancy Certificate</div><div class="rv rvb" data-t="${L(q('OC नसतानाच'))}" style="font:900 150px/1.2 P;color:#D4D4D8">OC</div></div></div>`,{dy:24,sfx:'paper',sfxv:.2});
 P(q('नाही',q('सर्टिफिकेटच')),tB,800,930,'नाही','r',{w:300,rot:-6,st:BIG,sfx:'pop',sfxv:.28});
 X(q('चाव्या'),tB,330,1220,420,`<div style="height:120px">${KEY(280)}</div><div style="width:400px;margin:0 auto">${PALM}</div><div style="font:800 34px/1.5 P">चाव्या हातात</div>`,{dy:-60,din:.5,sfx:'click',sfxv:.3});
 X(q('बिल्डिंगला'),tB,790,1200,300,`${BLDG}`,{dy:24});
 P(q('राहण्याची'),tB,540,1520,`राहण्याची <span class="rv" data-t="${L(q('परवानगीच'))}">परवानगीच नाही</span>`,'r',{st:'font-size:48px',sfx:'pop',sfxv:.25});
 // B: four problems, then OC first
 const tl=(ph,x,y,tx)=>X(q(ph,tB),t1,x,y,400,`<div class="cd" style="padding:24px 10px 14px">${WARN(84)}<div style="font:800 44px/1.5 P">${tx}</div></div>`,{dy:24,sfx:'pop',sfxv:.18});
 tl('पाणी',320,690,'पाणी');tl('मालमत्ता कर',760,690,'मालमत्ता कर');tl('लोन',320,950,'लोन');tl('रिसेलमध्येही',760,950,'रिसेल');
 X(q('अडचणी'),L(tD),540,1150,800,`<div style="font:800 44px/1.5 P;color:${C.red}">अडचणी येऊ शकतात</div>`,{dy:16});
 X(tD,t1,540,1310,620,`<div class="cd" style="padding:14px 30px 6px;border-color:${C.grn};display:flex;align-items:center;justify-content:center;gap:30px"><span style="font:900 130px/1.2 P;color:${C.grn}">OC</span>${CHK(96)}</div>`,{dy:24,sfx:'pop',sfxv:.25});
 P(q('कधीच पझेशन'),t1,540,1540,'OC शिवाय पझेशन घेऊ नका','k',{st:'font-size:44px',sfx:'pop',sfxv:.22});
}

// ================= CTA · comment "घर" + number, save, share, closing line =================
{const t0=tC,tS=L(q('हा व्हिडिओ')),tK=L(q('कारण आता')),t1=tV;
 X(t0,tK,540,480,960,`<div class="hd" style="font-size:54px">कोणती गोष्ट <span class="rv" data-t="${L(q('माहीत नव्हती'))}" style="color:${C.red}">माहीत नव्हती?</span></div>`,{dy:-30});
 X(t0+.3,tK,540,690,960,`<div style="display:flex;gap:16px;justify-content:center">${['एरिया','किंमत','सॅम्पल','तारीख','OC'].map((tx,i)=>`<span style="display:inline-flex;flex-direction:column;width:168px;height:170px;border-radius:22px;background:#fff;border:4px solid ${C.th};align-items:center;justify-content:center"><b style="font:900 60px/1.1 P;color:${C.nv}">${i+1}</b><span style="font:700 28px/1.4 P">${tx}</span></span>`).join('')}</div>`,{dy:20});
 COMMENT_BOX(L(q('कमेंटमध्ये')),tS,q('घर लिहा'),q('सांगा',t0),'घर 3',{x:490,w:740,y:1000,col:C.nv});
 X(q('सेव्ह'),tK,330,1060,380,`<div class="cd" style="padding:34px 10px 18px">${SAVE}<div style="font:800 42px/1.5 P">सेव्ह करा</div></div>`,{dy:24,sfx:'pop',sfxv:.2});
 X(q('मित्राला'),tK,750,1060,380,`<div class="cd" style="padding:34px 10px 18px">${SHARE}<div style="font:800 42px/1.5 P">मित्राला पाठवा</div></div>`,{dy:24,sfx:'pop',sfxv:.2});
 P(q('कारण आता'),t1,540,820,`आता तुम्हाला <span class="rv" data-t="${L(q('माहिती आहे'))}">माहिती आहे ${CHK(60)}</span>`,'g',{st:BIG,sfx:'pop',sfxv:.25});
 X(q('जे तुमचा'),t1,540,1080,900,`<div class="hd" style="font-size:56px">जे तुमचा बिल्डर<br><span class="rv" data-t="${L(q('कधीच सांगणार',q('जे तुमचा')))}" style="color:${C.red}">कधीच सांगणार नाही</span></div>`,{dy:20});
}

// ================= Outro : logo card + Follow =================
A({t0:tV+.15,t1:END+1,x:540,y:760,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.2)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(tV+.5,END+1,540,1050,700,`<div style="font:800 42px/1.45 P;color:${C.ink}">अशाच रिअल इस्टेट माहितीसाठी</div>`,{dy:20});
FOLLOW_FLIP(tV+.9,END+1,tV+1.9,{y:1180,w:560,fs:34,col:C.nv});
X(tV+1.1,END+1,540,1395,700,`<div style="font:600 22px/1.5 P;color:${C.sl}">RERA Act 2016 कलम 2(k), 12, 14, 18, 11(4)(b) · आकडे उदाहरणादाखल · 13 डिसें 2026 पर्यंत · कायदेशीर सल्ला नाही</div>`,{dy:10});
}
