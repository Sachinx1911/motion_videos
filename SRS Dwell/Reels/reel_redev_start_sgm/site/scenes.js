const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// Redevelopment ची सुरुवात (redev series #3: requisition + first SGM) - "Sabha hall" look, COLOR_COMBOS #16 Marigold Teal (user OK 19 Dec 2026).
// Meaning colours: mg marigold = step / action, tl teal = society / committee / secretary, bl blue = members present, gr green = yes / valid,
// gy grey = absent / not counted, red only for रद्द / नाही / builder ✗. Champagne #A8977F only for chrome (logo chip, section chip, progress).
const C={mg:'#F59F00',mgD:'#C77C00',mgL:'#FFF1D6',tl:'#0C8599',tlD:'#0B6B7A',tlL:'#E1F4F6',bl:'#2F6FDB',blL:'#E3ECFB',gr:'#2F9E44',grL:'#E3F5E6',
  gy:'#ADB5BD',gyL:'#EEF0F2',red:'#E03131',redL:'#FDE5E5',txt:'#13294B',th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',skin:'#E8B98F',hair:'#2B2B2B',paper:'#FFFDF8',wall:'#F6EBD9'};
const MG=s=>`<span style="color:${C.mgD}">${s}</span>`,TL=s=>`<span style="color:${C.tl}">${s}</span>`,BL=s=>`<span style="color:${C.bl}">${s}</span>`,
  GR=s=>`<span style="color:${C.gr}">${s}</span>`,RD=s=>`<span style="color:${C.red}">${s}</span>`;

// ---------- ambient: soft top light, warm floor glow ----------
let END_=70;
function drawAmb(c,t){
  c.save();
  const br=.8+.2*Math.sin(t*.8);
  const g=c.createRadialGradient(540,-200,0,540,-200,1500);g.addColorStop(0,`rgba(245,159,0,${.05*br})`);g.addColorStop(1,'rgba(245,159,0,0)');
  c.fillStyle=g;c.fillRect(0,0,1080,1920);
  const f=c.createLinearGradient(0,1500,0,1920);f.addColorStop(0,'rgba(245,159,0,0)');f.addColorStop(1,`rgba(245,159,0,${.06+.02*Math.sin(t*.6)})`);c.fillStyle=f;c.fillRect(0,1500,1080,420);
  c.restore()}

// ---------- drawn objects ----------
const SH='filter:drop-shadow(0 16px 18px rgba(19,41,75,.16))';
const person=(col,w=90,skin=C.skin)=>`<svg viewBox="0 0 60 80" width="${w}" style="display:block"><circle cx="30" cy="17" r="13" fill="${skin}"/><path d="M17 12a13 13 0 0 1 26 0c-6-4-20-4-26 0z" fill="${C.hair}"/><path d="M5 79c0-21 11-34 25-34s25 13 25 34z" fill="${col}"/></svg>`;
const buildingSVG=`<svg viewBox="0 0 320 400" width="100%" style="overflow:visible;${SH}">
 <rect x="26" y="70" width="268" height="320" rx="10" fill="${C.wall}"/><rect x="14" y="52" width="292" height="30" rx="8" fill="${C.tl}"/>
 <rect x="86" y="14" width="148" height="44" rx="10" fill="#fff"/><text x="160" y="45" text-anchor="middle" font-family="P" font-weight="800" font-size="24" fill="${C.tl}">SOCIETY</text>
 ${[0,1,2,3].map(r=>[0,1,2].map(k=>`<rect x="${52+k*80}" y="${102+r*62}" width="56" height="40" rx="6" fill="#CFE9EE"/><rect x="${52+k*80}" y="${136+r*62}" width="56" height="6" fill="${C.tlD}" opacity=".5"/>`).join('')).join('')}
 <rect x="130" y="330" width="60" height="60" rx="6" fill="${C.tl}"/><circle cx="178" cy="362" r="4" fill="#fff"/>
 <path d="M60 300 l14 18 -8 10 12 14" stroke="#B9A88C" stroke-width="3" fill="none"/><path d="M262 120 l-10 14 8 8" stroke="#B9A88C" stroke-width="3" fill="none"/></svg>`;
const builderSVG=`<svg viewBox="0 0 160 300" width="100%" style="overflow:visible;${SH}">
 <rect x="50" y="200" width="26" height="92" rx="10" fill="#4B5563"/><rect x="84" y="200" width="26" height="92" rx="10" fill="#4B5563"/>
 <path d="M24 214 v-80 a56 56 0 0 1 112 0 v80z" fill="#6B7280"/><path d="M68 92 h24 l-4 70 -8 12 -8 -12z" fill="#fff"/><path d="M76 96 h8 l4 60 -8 10 -8 -10z" fill="#1F2937"/>
 <circle cx="80" cy="58" r="30" fill="${C.skin}"/><path d="M46 52 a34 34 0 0 1 68 0 z" fill="#FACC15"/><rect x="40" y="48" width="80" height="9" rx="4" fill="#EAB308"/>
 <rect x="116" y="150" width="34" height="46" rx="5" fill="#fff" stroke="#9CA3AF" stroke-width="3"/></svg>`;
const crossBadge=(w=150)=>`<div style="width:${w}px">${IC.cross}</div>`;
const tickBadge=(w=110)=>`<div style="width:${w}px">${IC.check}</div>`;
const penSVG=`<svg viewBox="0 0 60 200" width="100%" style="overflow:visible;${SH}"><rect x="18" y="0" width="24" height="150" rx="8" fill="${C.mg}"/><rect x="18" y="30" width="24" height="10" fill="${C.mgD}"/><path d="M18 150 h24 l-12 40z" fill="#F3D9A4"/><path d="M26 176 h8 l-4 14z" fill="${C.txt}"/></svg>`;
const hallIcon=`<svg viewBox="0 0 120 90" width="100%"><rect x="6" y="6" width="108" height="20" rx="6" fill="${C.tl}"/>${[0,1,2].map(r=>[0,1,2,3,4].map(k=>`<circle cx="${18+k*21}" cy="${42+r*18}" r="7" fill="${r==2&&k>2?C.gy:C.bl}"/>`).join('')).join('')}</svg>`;
const doorSVG=(open)=>`<svg viewBox="0 0 150 230" width="100%" style="overflow:visible;${SH}"><rect x="6" y="6" width="138" height="220" rx="10" fill="${C.wall}"/>
 ${open?`<rect x="20" y="20" width="110" height="206" rx="4" fill="${C.mgL}"/><g transform="translate(40 92)">${person(C.mg,70).replace('<svg ','<svg x="0" y="0" ')}</g><path d="M20 20 l-30 14 v196 l30 -4z" fill="${C.tl}"/>`
 :`<rect x="20" y="20" width="110" height="206" rx="4" fill="${C.tl}"/><rect x="34" y="36" width="82" height="70" rx="4" fill="${C.tlD}" opacity=".35"/><circle cx="112" cy="130" r="6" fill="#fff"/>`}</svg>`;
const formSVG=`<svg viewBox="0 0 360 440" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="360" height="440" rx="18" fill="${C.paper}"/>
 <rect x="0" y="0" width="360" height="78" rx="18" fill="${C.mg}"/><rect x="0" y="50" width="360" height="28" fill="${C.mg}"/>
 <text x="180" y="54" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="#fff">अर्ज</text>
 <text x="34" y="122" font-family="P" font-weight="600" font-size="22" fill="${C.txt}">प्रति: Secretary</text>
 ${[0,1,2,3].map(i=>`<rect x="34" y="${146+i*34}" width="${i==3?200:292}" height="12" rx="6" fill="#E7E2D6"/>`).join('')}
 <text x="34" y="320" font-family="P" font-weight="600" font-size="20" fill="#8A8F98">सही:</text><line x1="34" y1="392" x2="326" y2="392" stroke="#D8D2C4" stroke-width="3"/>
 <path class="sig" d="M60 380 c20-40 34-40 30 -4 c-2 22 18 -40 40 -30 c18 8 -6 30 14 26 c16 -4 24 -30 40 -24 c14 6 6 22 24 16 c18 -6 30 -20 56 -18" fill="none" stroke="${C.txt}" stroke-width="5" stroke-linecap="round"/></svg>`;
const deskSVG=`<svg viewBox="0 0 320 300" width="100%" style="overflow:visible;${SH}"><g transform="translate(90 -40)">${person(C.tl,140).replace('<svg ','<svg x="0" y="0" ')}</g>
 <rect x="10" y="140" width="300" height="34" rx="8" fill="${C.tlD}"/><rect x="30" y="174" width="260" height="120" rx="6" fill="${C.tl}"/><rect x="140" y="196" width="40" height="8" rx="4" fill="#fff" opacity=".7"/></svg>`;
const bubble=(txt,col)=>`<div style="position:relative;display:inline-block;background:#fff;border-radius:22px;padding:16px 26px 12px;font:700 34px/1.1 P;color:${col};box-shadow:0 12px 26px rgba(19,41,75,.14);white-space:nowrap">${txt}<div style="position:absolute;left:30px;bottom:-16px;width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:18px solid #fff"></div></div>`;
const envSVG=`<svg viewBox="0 0 120 84" width="100%" style="${SH}"><rect x="2" y="2" width="116" height="80" rx="8" fill="#fff"/><path d="M4 6 l56 42 56 -42" fill="none" stroke="${C.mg}" stroke-width="6"/><rect x="74" y="52" width="32" height="20" rx="3" fill="${C.mgL}"/></svg>`;
const quoteCard=(i,lab)=>`<div style="width:280px;background:#fff;border-radius:22px;box-shadow:0 18px 36px rgba(19,41,75,.14);overflow:hidden;text-align:center">
 <div style="background:${C.tl};color:#fff;font:700 26px/1 P;padding:16px 0 12px">Quotation ${i}</div>
 <svg viewBox="0 0 120 110" width="130" style="margin:18px auto 6px;display:block"><path d="M10 100 L60 14 L110 100z" fill="none" stroke="${C.mg}" stroke-width="8" stroke-linejoin="round"/><circle cx="60" cy="14" r="9" fill="${C.mgD}"/><rect x="34" y="70" width="52" height="10" rx="5" fill="${C.tl}"/></svg>
 <div style="font:800 32px/1.2 P;color:${C.txt};padding:0 10px">${lab}</div>
 <div style="margin:14px 30px 26px;display:flex;flex-direction:column;gap:10px">${[1,2].map(k=>`<div style="height:10px;border-radius:5px;background:#E7E2D6;width:${k==2?60:100}%"></div>`).join('')}<div style="font:800 34px/1 P;color:${C.mgD};margin-top:6px">₹ ___</div></div></div>`;
const gavelSVG=`<svg viewBox="0 0 220 220" width="100%" style="overflow:visible;${SH}"><rect x="96" y="70" width="18" height="140" rx="8" fill="#9A6B3F"/><rect x="40" y="30" width="130" height="60" rx="16" fill="#B07A47"/><rect x="40" y="30" width="22" height="60" rx="8" fill="${C.mgD}"/><rect x="148" y="30" width="22" height="60" rx="8" fill="${C.mgD}"/></svg>`;
const blockSVG=`<svg viewBox="0 0 260 70" width="100%" style="${SH}"><rect x="10" y="10" width="240" height="50" rx="12" fill="#9A6B3F"/><rect x="10" y="10" width="240" height="14" rx="7" fill="#B07A47"/></svg>`;
const chairSVG=`<svg viewBox="0 0 200 240" width="100%" style="overflow:visible;${SH}"><rect x="40" y="10" width="120" height="110" rx="18" fill="${C.gy}"/><rect x="26" y="120" width="148" height="34" rx="10" fill="#9AA2AA"/><rect x="40" y="154" width="16" height="80" rx="6" fill="#868E96"/><rect x="144" y="154" width="16" height="80" rx="6" fill="#868E96"/></svg>`;
const letterSVG=`<svg viewBox="0 0 340 420" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="340" height="420" rx="18" fill="${C.paper}"/>
 <rect x="0" y="0" width="340" height="74" rx="18" fill="${C.gr}"/><rect x="0" y="50" width="340" height="24" fill="${C.gr}"/>
 <text x="170" y="50" text-anchor="middle" font-family="P" font-weight="800" font-size="34" fill="#fff">लेखी संमती</text>
 ${[0,1,2,3].map(i=>`<rect x="32" y="${108+i*34}" width="${i==3?180:276}" height="12" rx="6" fill="#E7E2D6"/>`).join('')}
 <path d="M50 340 c18-34 30-30 28 -4 c18 -26 30 -30 40 -8 c10 16 26 -20 46 -12" fill="none" stroke="${C.txt}" stroke-width="5" stroke-linecap="round"/><line x1="40" y1="364" x2="200" y2="364" stroke="#D8D2C4" stroke-width="3"/></svg>`;
const phoneSVG=(inner)=>`<div style="width:430px;background:#1F2937;border-radius:56px;padding:22px;box-shadow:0 26px 50px rgba(19,41,75,.25)"><div style="background:#F4F7F7;border-radius:38px;overflow:hidden;height:620px">${inner}</div></div>`;
const vcTile=(lab)=>`<div style="width:300px;text-align:center"><div style="width:260px;margin:0 auto;background:#1F2937;border-radius:34px;padding:14px"><div style="background:${C.tlL};border-radius:22px;height:230px;position:relative;display:flex;align-items:flex-end;justify-content:center;overflow:hidden">${person(C.bl,150)}
 <svg viewBox="0 0 60 40" width="58" style="position:absolute;right:12px;top:12px"><rect x="2" y="6" width="38" height="28" rx="7" fill="${C.gr}"/><path d="M40 16 l18 -10 v28 l-18 -10z" fill="${C.gr}"/></svg></div></div>
 <div style="margin-top:14px;font:700 32px/1 P;color:${C.txt}">${lab}</div></div>`;
const lockSVG=`<svg viewBox="0 0 120 150" width="100%" style="${SH}"><path d="M30 64 v-22 a30 30 0 0 1 60 0 v22" fill="none" stroke="#868E96" stroke-width="14"/><rect x="12" y="60" width="96" height="84" rx="16" fill="${C.red}"/><circle cx="60" cy="96" r="11" fill="#fff"/><rect x="55" y="100" width="10" height="24" rx="4" fill="#fff"/></svg>`;
const shareSVG=`<svg viewBox="0 0 120 100" width="100%" style="${SH}"><path d="M70 10 l44 38 -44 38 v-22 c-30 0 -50 8 -64 30 c4 -34 24 -58 64 -62z" fill="${C.mg}"/></svg>`;

function buildScenes(){
const L=t=>t-.12;
// sections: hook, promise, result, open loop 1, value 1 (अर्ज), open loop 2, value 2 (SGM), CTA
const S=[0,Q('कायद्याने'),Q('कारण इथे'),Q('मग सुरुवात'),Q('एका अर्जापासून'),Q('पण meeting झाली'),Q('आधी quorum'),Q('हा video')];
const END=Q('बघा',S[7])+2.6;window.END=END;END_=END;S.push(END);
// whip-pan at some cuts, society-seal ink wipe at others (no curtain)
const WH=[S[1],S[3],S[5]];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));let dx=0,bl=0;
  for(const w of WH){const d=t-w;if(d>-.25&&d<0){const q=E.inout((d+.25)/.25);dx=-700*q;bl=26*q}else if(d>=0&&d<.25){const q=1-E.out(d/.25);dx=700*q;bl=26*q}}
  const st=document.getElementById('stage');st.style.transform=`translateX(${dx}px) scale(${1+.025*p})`;st.style.filter=bl>.3?`blur(${bl}px)`:''});
for(const w of WH){sfx(w-.22,'whoosh',.5)}
PART({type:'dust',t0:0,t1:END,n:30,life:8,color:'#F3D9A4'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||60}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-mg',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.4,z:55,float:.15,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.35,z:42,float:.3,exit:'fade',dout:.25},o));
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div style="background:#fff;border-radius:26px;box-shadow:0 22px 44px rgba(19,41,75,.13),0 3px 10px rgba(19,41,75,.05);padding:${o.pad||'24px 30px'}">${inner}</div>`,enter:'up',din:.45,sfx:'swoosh',sfxv:.3,z:40,float:.15,exit:'fade',dout:.25},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const hud=()=>document.getElementById('hud');
// society seal ink wipe: teal ink disc grows from the centre with a round SOCIETY seal, then opens from the centre
function SEAL(t){
  A({parent:hud(),t0:t-.42,t1:t+.48,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
    html:`<div class="ink" style="width:1080px;height:1920px;background:radial-gradient(circle at 50% 50%,${C.tl},${C.tlD})"></div>`,
    draw:(tt,lt,oo)=>{const ink=oo.el.querySelector('.ink');
      if(tt<t){const r=lerp(0,1250,E.inout(clamp((tt-(t-.42))/.38)));ink.style.webkitMaskImage=`radial-gradient(circle at 50% 50%,#000 ${r}px,transparent ${r+2}px)`}
      else{const r=lerp(0,1250,E.inout(clamp((tt-(t+.06))/.4)));ink.style.webkitMaskImage=`radial-gradient(circle at 50% 50%,transparent ${r}px,#000 ${r+2}px)`}}});
  A({parent:hud(),t0:t-.3,t1:t+.2,x:540,y:960,w:360,cls:'noshadow',z:705,enter:'stamp',din:.22,exit:'fade',dout:.12,float:0,
    html:`<svg viewBox="0 0 200 200" width="100%"><circle cx="100" cy="100" r="92" fill="none" stroke="#fff" stroke-width="10"/><circle cx="100" cy="100" r="70" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 8"/><text x="100" y="110" text-anchor="middle" font-family="P" font-weight="800" font-size="30" fill="#fff">SOCIETY</text><text x="100" y="142" text-anchor="middle" font-family="P" font-weight="700" font-size="18" fill="#fff">✓ ✓ ✓</text></svg>`});
  sfx(t-.4,'swoosh',.6);sfx(t-.1,'stamp',.6);punch(t,.03)}
for(const s of [S[2],S[4],S[6],S[7]])SEAL(s);
{const st=document.createElement('style');st.textContent=`.p-mg{background:${C.mg};color:#fff;box-shadow:0 12px 26px rgba(245,159,0,.28)}.p-tl{background:${C.tl};color:#fff;box-shadow:0 12px 26px rgba(12,133,153,.25)}.p-bl{background:${C.bl};color:#fff;box-shadow:0 12px 26px rgba(47,111,219,.25)}.p-gr{background:${C.gr};color:#fff;box-shadow:0 12px 26px rgba(47,158,68,.25)}.p-rd{background:${C.red};color:#fff;box-shadow:0 12px 26px rgba(224,49,49,.28)}.p-wh{background:#fff;color:${C.txt};box-shadow:0 10px 22px rgba(19,41,75,.12)}`;document.head.appendChild(st)}

// ---------- HUD: logo chip, section chip, champagne progress ----------
A({parent:hud(),t0:-.2,t1:S[7],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(19,41,75,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'Redevelopment · सुरुवात'],[S[4],'टप्पा 1 · अर्ज'],[S[6],'टप्पा 2 · SGM']];
A({parent:hud(),t0:.6,t1:S[7],x:770,y:300,w:460,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:${C.th};color:#fff;font:700 29px/1 P;padding:15px 26px 12px;border-radius:14px;box-shadow:0 8px 18px rgba(140,122,99,.25)">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[7],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[7])*100+'%'}});

// ============ HOOK (0 - S1): want to start redevelopment? first step is not the builder ============
{const tP=Q('पहिलं पाऊल'),tB=Q('builder नाही'),tN=Q('नाही'),e=S[1]-.05;
 TITLE(0,e,500,[[0,`Society चा ${MG('redevelopment')}<br>सुरू करायचाय?`],[L(tP),`पहिलं पाऊल<br>${RD('builder नाही!')}`]],{din:.3,fs:66});
 ICON(.05,e,330,1150,560,buildingSVG,{enter:'rise',din:.6,sfx:'whoosh',z:30,float:.1});
 // empty "पायरी 1" slot that the builder tries to take
 A({t0:.4,t1:e,x:790,y:1580,w:330,cls:'chipw',z:34,enter:'pop',din:.4,sfx:'pop',sfxv:.3,float:.1,html:'',
   texts:[[.4,`<span style="display:inline-block;border:5px dashed ${C.mg};border-radius:22px;padding:20px 30px 16px;font:800 40px/1 P;color:${C.mgD};background:${C.mgL}">पायरी 1</span>`],
          [L(tN)+.25,`<span style="display:inline-block;border:5px dashed ${C.mg};border-radius:22px;padding:20px 30px 16px;font:800 40px/1 P;color:${C.mgD};background:${C.mgL}">पायरी 1 = ?</span>`]]});
 ICON(L(tB)-.3,e,790,1110,300,builderSVG,{enter:'right',din:.45,sfx:'whoosh',z:36,float:.15,
   fn:(t)=>{if(t>L(tN)){const d=t-L(tN);return {dx:Math.min(d*500,420),r:Math.min(d*30,14),o:1-clamp((d-.3)/.5)}}return null}});
 ICON(L(tN),e,800,1010,170,crossBadge(170),{enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,z:45,float:0,fn:(t)=>{const d=t-L(tN);return {o:1-clamp((d-.6)/.3)}}});
 shake(L(tN)+.05,10);
}

// ============ PROMISE (S1 - S2): the law fixes two first stages ============
{const t=S[1],tS=Q('सुरुवातीचे'),tA=Q('आज ते'),e=S[2]-.05;
 TITLE(L(t),e,500,[[L(t),`${TL('कायद्याने')} ठरवलेले`],[L(tS),`सुरुवातीचे ${MG('2 टप्पे')}`],[L(tA),`आज ${MG('सोप्या')} भाषेत`]],{fs:64});
 const card=(n,lab,sub,ic)=>`<div style="display:flex;align-items:center;gap:30px;width:760px"><div style="flex:0 0 120px;height:120px;border-radius:50%;background:${C.mg};color:#fff;font:800 66px/120px P;text-align:center">${n}</div>
   <div style="flex:1"><div style="font:800 56px/1.1 P;color:${C.txt}">${lab}</div><div style="font:600 30px/1.3 P;color:#5B6576;margin-top:6px">${sub}</div></div><div style="flex:0 0 140px">${ic}</div></div>`;
 CARD(L(tS),e,540,900,840,card(1,'अर्ज','सभासदांची सही',`<div style="width:56px;margin:0 auto;transform:rotate(30deg)">${penSVG}</div>`),{sfx:'whoosh'});
 CARD(L(tS)+.45,e,540,1330,840,card(2,'पहिली SGM','quorum + मतदान',hallIcon),{sfx:'whoosh'});
 ARROW({t0:L(tS)+.8,t1:e,d:'M540 1050 L540 1170',color:C.mg,sw:12,z:44,sfxv:.3});
 ICON(L(tA),e,880,1560,120,`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.gr}"/><path d="M28 52 L44 67 L73 36" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`,{enter:'pop',din:.3,sfx:'ding',sfxv:.4,float:0});
}

// ============ RESULT (S2 - S3): one mistake -> meeting cancelled, 3 months the subject is closed ============
{const t=S[2],tR=Q('रद्द'),tT=Q('तीन महिने'),tBd=Q('बंद'),e=S[3]-.05;
 TITLE(L(t),e,500,[[L(t),`इथे एक ${RD('चूक')} झाली तर...`],[L(tR),`meeting ${RD('रद्द')}`],[L(tT),`पुढचे ${RD('3 महिने')} विषय बंद`]],{fs:64});
 CARD(L(t)+.1,L(tT)+.1,540,1100,860,`<div style="text-align:center"><div style="background:${C.tl};color:#fff;border-radius:16px;font:800 40px/1 P;padding:20px 0 16px">Special General Meeting</div>
   <div style="display:flex;justify-content:center;gap:18px;margin:30px 0 10px">${[0,1,2,3,4].map(k=>`<div style="width:90px">${person(k<2?C.bl:C.gy,90)}</div>`).join('')}</div>
   <div style="font:600 30px/1.2 P;color:#5B6576">सभासद अपुरे</div></div>`,{pad:'26px',exit:'pop',dout:.3});
 A({t0:L(tR),t1:L(tT)+.1,x:560,y:1090,w:520,cls:'chipw',z:48,enter:'stamp',din:.25,sfx:'stamp',sfxv:.6,float:0,rot:-12,exit:'fade',dout:.2,
   html:`<span style="display:inline-block;border:10px solid ${C.red};color:${C.red};border-radius:22px;font:800 110px/1 P;padding:20px 40px 10px;background:rgba(255,255,255,.85)">रद्द</span>`});
 shake(L(tR)+.05,10);
 // calendar flips 3 months, then a red lock
 A({t0:L(tT),t1:e,x:400,y:1090,w:400,cls:'noshadow',z:40,enter:'up',din:.4,sfx:'swoosh',float:.1,html:`<div style="background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 22px 44px rgba(19,41,75,.14);text-align:center"><div style="background:${C.mg};height:70px"></div><div class="m" style="font:800 120px/1 P;color:${C.txt};padding:40px 0 10px">1</div><div style="font:700 40px/1 P;color:#5B6576;padding-bottom:40px">महिना</div></div>`,
   draw:(tt,lt,oo)=>{const n=Math.min(3,1+Math.floor(Math.max(0,lt-.2)/.35));const m=oo.el.querySelector('.m');if(m.textContent!=String(n))m.textContent=n}});
 for(let k=1;k<3;k++)sfx(L(tT)+.2+k*.35,'clock',.35);
 ICON(L(tT)+.9,e,760,1110,240,lockSVG,{enter:'drop',din:.5,sfx:'thud',sfxv:.5,float:0});
}

// ============ OPEN LOOP 1 (S3 - S4): where does it start? ============
{const t=S[3],e=S[4]-.05;
 TITLE(L(t),e,500,[[L(t),`मग सुरुवात ${MG('कुठून?')}`]],{fs:70});
 A({t0:L(t)+.1,t1:e,x:540,y:1100,w:420,cls:'chipw',z:40,enter:'spin',din:.5,sfx:'whoosh',float:.4,html:`<div style="width:340px;height:340px;margin:0 auto;border-radius:50%;background:${C.mgL};display:flex;align-items:center;justify-content:center;font:900 240px/1 P;color:${C.mg}">?</div>`,
   fn:(t,lt)=>({r:Math.sin(lt*3)*10})});
}

// ============ VALUE 1 (S4 - S5): the requisition ============
{const t=S[4],tE=Q('एकूण सभासदांपैकी'),tK=Q('किमान पाचपैकी'),tSi=Q('सही करून'),tSe=Q('secretary'),tSu=Q('सूचना'),
   tCo=Q('Committee आठ'),tD=Q('दोन महिन्यांच्या'),tV=Q('विषयपत्रिका'),tPr=Q('प्रत्येक सभासदाला'),tCh=Q('चौदा'),tTy=Q('आणि त्याआधी'),tTi=Q('किमान तीन'),tPM=Q('किंवा PMC'),tQ=Q('quotation'),e=S[5]-.05;
 TITLE(L(t),e,500,[[L(t),`टप्पा 1: ${MG('अर्ज')}`],[L(tK),`किमान ${MG('1/5')} सभासदांची सही`],[L(tSe),`अर्ज ${TL('secretary')} कडे`],[L(tCo),`मग ${TL('मुदती')} ठरलेल्या`],[L(tTy),`त्याआधी ${MG('3 quotation')}`]],{fs:62});
 // a) five doors, one opens (1 of 5 members)
 const dX=[150,345,540,735,930],e1=L(tSe)-.05;
 dX.forEach((x,i)=>A({t0:L(tE)+i*.07,t1:e1,x,y:820,w:170,cls:'noshadow',z:30,enter:'up',din:.4,sfx:i?'':'whoosh',float:0,exit:'up',dout:.3,html:'',
   texts:i==0?[[0,doorSVG(false)],[L(tK)+.4,doorSVG(true)]]:[[0,doorSVG(false)]]}));
 sfx(L(tK)+.4,'pop',.5);
 A({t0:L(tK)+.4,t1:e1,x:540,y:1035,w:900,cls:'chipw',z:40,enter:'pop',din:.35,sfx:'',float:0,exit:'fade',dout:.2,
   html:`<div style="display:flex;justify-content:center;gap:24px">${[0,1,2,3,4].map(k=>`<div style="width:56px;height:56px;border-radius:50%;background:${k?C.gyL:C.mg};border:4px solid ${k?C.gy:C.mgD}"></div>`).join('')}</div>`});
 PILL2(L(tK)+.6,e1,540,1140,'5 पैकी किमान 1','p-mg',{w:600,st:'font-size:40px'});
 // b) the form gets signed, then flies to the secretary's desk
 const form=A({t0:L(tSi)-.3,t1:L(tCo),x:540,y:1420,w:330,cls:'noshadow',z:44,enter:'up',din:.4,sfx:'swoosh',float:.1,exit:'fade',dout:.25,html:formSVG,
   moves:[{t:L(tSe),dur:.7,x:300,y:1080,s:1.15,ease:'inout'}],
   draw:(tt,lt,oo)=>{const p=E.inout(clamp((tt-L(tSi))/.9));const sg=oo.el.querySelector('.sig');if(!oo.Ls)oo.Ls=sg.getTotalLength();sg.style.strokeDasharray=oo.Ls;sg.style.strokeDashoffset=oo.Ls*(1-p)}});
 ICON(L(tSi),L(tSi)+1.1,660,1500,60,penSVG,{enter:'down',din:.25,sfx:'',z:46,float:0,rot:35,exit:'fade',dout:.2,fn:(t,lt)=>({dx:-120+clamp(lt/.9)*170,dy:Math.sin(lt*16)*10})});
 sfx(L(tSi)+.1,'pen',.5);
 ICON(L(tSe)-.1,L(tCo),780,1180,320,deskSVG,{enter:'right',din:.45,sfx:'whoosh',z:36,float:.1});
 PILL2(L(tSe)+.2,L(tCo),780,1400,'Secretary','p-tl',{w:400,st:'font-size:36px'});
 ARROW({t0:L(tSe)+.45,t1:L(tCo),d:'M440 1030 Q560 930 650 1040',color:C.mg,sw:10,z:44,sfxv:.3});
 A({t0:L(tSu),t1:L(tCo),x:330,y:780,w:420,cls:'chipw',z:48,enter:'pop',din:.35,sfx:'pop',sfxv:.4,float:.2,exit:'fade',dout:.2,html:bubble('+ सूचना',C.mgD)});
 // c) vertical timeline: 8 days, 2 months, 14 days before
 const rows=[[tCo,'8 दिवस','committee नोंद घेते'],[tD,'2 महिने','Special General Meeting'],[tCh,'14 दिवस आधी','विषयपत्रिका प्रत्येकाला']],e2=L(tTy)-.05;
 A({t0:L(tCo),t1:e2,x:200,y:1060,w:20,cls:'noshadow',z:30,enter:'fade',din:.2,sfx:'',float:0,exit:'fade',dout:.2,html:`<div class="ln" style="width:12px;margin:0 auto;border-radius:6px;background:${C.mgL};height:640px;position:relative;overflow:hidden"><div class="f" style="background:${C.mg};width:100%;height:0"></div></div>`,
   draw:(tt,lt,oo)=>{const f=oo.el.querySelector('.f');const k=tt<L(tD)?.12:tt<L(tCh)?.5:1;f.style.height=(k*100)+'%'}});
 rows.forEach(([tt,a,b],i)=>{const y=800+i*260;
   A({t0:L(tt),t1:e2,x:200,y,w:110,cls:'noshadow',z:36,enter:'pop',din:.35,sfx:'pop',sfxv:.45,float:0,exit:'fade',dout:.2,html:`<div style="width:96px;height:96px;margin:0 auto;border-radius:50%;background:${C.mg};box-shadow:0 0 0 12px ${C.mgL};color:#fff;font:800 44px/96px P;text-align:center">${i+1}</div>`});
   CARD(L(tt)+.1,e2,620,y,660,`<div style="font:800 50px/1.1 P;color:${C.mgD}">${a}</div><div style="font:700 32px/1.3 P;color:${C.txt};margin-top:6px">${b}</div>`,{enter:'right',din:.4,pad:'22px 32px'});});
 // agenda envelopes go out to every member
 for(let k=0;k<5;k++)A({t0:L(tPr)+k*.1,t1:e2,x:430+k*120,y:1640,w:100,cls:'noshadow',z:38,enter:'left',din:.45,sfx:k?'':'swoosh',float:.3,exit:'fade',dout:.2,html:envSVG});
 // d) three quotations, same size side by side
 ['Architect','PMC','Architect'].forEach((lab,i)=>A({t0:L(tTi)+i*.15,t1:e,x:200+i*340,y:1080,w:300,cls:'noshadow',z:40,enter:'flip',din:.5,sfx:i?'':'whoosh',float:.2,exit:'fade',dout:.25,html:quoteCard(i+1,i==1?'PMC':'Architect')}));
 PILL2(L(tQ),e,540,1450,'किमान 3 quotation','p-tl',{w:640,st:'font-size:40px'});
}

// ============ OPEN LOOP 2 (S5 - S6): meeting held = decision made? no ============
{const t=S[5],tN=Q('निर्णय'),tNo=Q('नाही',t),e=S[6]-.05;
 TITLE(L(t),e,500,[[L(t),`meeting झाली, म्हणजे`],[L(tN),`${TL('निर्णय')} झाला का?`],[L(tNo),`${RD('नाही!')}`]],{fs:66});
 ICON(L(t)+.1,e,540,1420,480,blockSVG,{enter:'up',din:.4,sfx:'',z:30,float:0});
 ICON(L(t)+.2,e,560,1110,440,gavelSVG,{enter:'down',din:.45,sfx:'whoosh',z:34,float:0,
   fn:(tt)=>{const d=tt-(L(t)+.2);const r=d<.8?lerp(-40,-10,E.out(clamp(d/.8))):-10+Math.sin(d*5)*2;return {r}}});
 A({t0:L(tN),t1:e,x:840,y:900,w:160,cls:'chipw',z:40,enter:'pop',din:.35,sfx:'pop',sfxv:.4,float:.3,html:`<div style="font:900 130px/1 P;color:${C.mg}">?</div>`});
 PILL2(L(tNo),e,540,1600,'✗ अजून नाही','p-rd',{w:600,st:'font-size:44px',sfx:'impact'});
 shake(L(tNo)+.05,9);
}

// ============ VALUE 2 (S6 - S7): quorum 2/3, yes 51% of total, VC, physical 51%, absent not counted, written consent ============
{const t=S[6],tDo=Q('दोन तृतीयांश'),tSh=Q('शंभर'),tSa=Q('सदुसष्ट'),tH=Q('होकार हवा'),tE1=Q('एक्कावन्न टक्के'),tJ=Q('एक्कावन्न जण'),
   tPa=Q('परदेशात'),tVC=Q('video call'),tPe=Q('पण एक्कावन्न'),tPr=Q('प्रत्यक्ष'),tG=Q('गैरहजर'),tHd=Q('होकार दिलेल्यांकडून'),tLe=Q('लेखी संमती'),e=S[7]-.05;
 TITLE(L(t),e,500,[[L(t),`टप्पा 2: ${BL('quorum')}`],[L(tDo),`एकूणच्या ${BL('2/3')} हजर`],[L(tH),`होकार: एकूणच्या ${GR('51%')}`],[L(tPa),`Video call ${GR('चालतो')}`],[L(tPe),`पण ${BL('51%')} प्रत्यक्ष हजर`],[L(tG),`गैरहजर = मत ${RD('नाही')}`],[L(tHd),`नंतर ${GR('लेखी संमती')}`]],{fs:62});
 // 100-seat hall, deterministic fill order
 const R=rnd(31),ord=[...Array(100).keys()].sort(()=>R()-.5);const rank=[];ord.forEach((s,i)=>rank[s]=i);
 const vc=new Set(ord.slice(55,62)); // 7 present seats are video-call members
 const eH=L(tG)-.05;
 A({t0:L(t)+.1,t1:eH,x:540,y:1040,w:760,cls:'noshadow',z:30,enter:'up',din:.45,sfx:'whoosh',float:0,exit:'fade',dout:.3,
   moves:[{t:L(tPa),dur:.6,y:900,s:.78}],
   html:`<div style="background:#fff;border-radius:30px;box-shadow:0 22px 44px rgba(19,41,75,.13);padding:22px 30px 30px"><div style="background:${C.tl};color:#fff;border-radius:14px;font:700 30px/1 P;text-align:center;padding:14px 0 11px;margin-bottom:24px">सभागृह · 100 सभासद</div>
     <div style="display:grid;grid-template-columns:repeat(10,1fr);gap:12px">${[...Array(100).keys()].map(i=>`<div class="s" style="height:54px;border-radius:50%;box-sizing:border-box"></div>`).join('')}</div></div>`,
   draw:(tt,lt,oo)=>{if(!oo.ss)oo.ss=[...oo.el.querySelectorAll('.s')];
     const nP=Math.round(67*E.out(clamp((tt-L(tDo))/Math.max(.6,L(tSa)-L(tDo)+.3))));const nY=Math.round(51*E.out(clamp((tt-L(tH))/Math.max(.6,L(tJ)-L(tH)+.2))));
     const showVC=tt>L(tVC)&&tt<L(tPe),phys=tt>L(tPr);
     oo.ss.forEach((s,i)=>{const r=rank[i];let bg=C.gyL,bd=C.gy;
       if(r<nP){bg=C.bl;bd=C.bl;if(r<nY){bg=C.gr;bd=C.gr}}
       if(showVC&&vc.has(i)&&r<nP){bd=C.tl;bg='#fff'}
       if(phys&&r<51){bd=C.grL}
       const key=bg+bd;if(s._k!==key){s._k=key;s.style.background=bg;s.style.border=`5px solid ${bd}`}});
     }});
 for(let k=0;k<6;k++)sfx(L(tDo)+.1+k*.18,'ticks',.3);
 A({t0:L(tSh),t1:L(tPa),x:540,y:1500,w:900,cls:'chipw',z:46,enter:'pop',din:.35,sfx:'pop',sfxv:.4,float:0,exit:'fade',dout:.2,html:'',
   texts:[[L(tSh),`<span class="pill p-bl">100 पैकी ${'<b>'}67${'</b>'} हजर</span>`],[L(tH),`<span class="pill p-bl">67 हजर</span>&nbsp;&nbsp;<span class="pill p-gr">51 होकार</span>`]]});
 PILL2(L(tJ),L(tPa),540,1620,'51% = एकूण सभासदांचे, हजर असलेल्यांचे नाही','p-wh',{w:1000,st:'font-size:32px',sfx:'ding'});
 // video-call tiles
 ['परदेशात','आजारी'].forEach((lab,i)=>A({t0:L(tPa)+i*.2,t1:L(tPe),x:330+i*420,y:1440,w:300,cls:'noshadow',z:44,enter:'up',din:.45,sfx:i?'':'whoosh',float:.25,exit:'fade',dout:.2,html:vcTile(lab)}));
 ICON(L(tVC)+.2,L(tPe),540,1360,100,tickBadge(100),{enter:'pop',din:.3,sfx:'ding',sfxv:.4,float:0,exit:'fade',dout:.2});
 PILL2(L(tPr),eH,540,1440,`<span style="display:inline-flex;align-items:center;gap:14px">${person('#fff',40,'#fff')}51% प्रत्यक्ष हजर</span>`,'p-gr',{w:700,st:'font-size:42px'});
 // absent member: empty chair + crossed opinion bubble
 ICON(L(tG),e,300,1120,340,chairSVG,{enter:'up',din:.45,sfx:'whoosh',z:36,float:.1,exit:'fade',dout:.25,moves:[{t:L(tHd),dur:.5,x:230,y:1000,s:.7,o:.35}]});
 A({t0:L(tG)+.2,t1:L(tHd),x:720,y:960,w:420,cls:'chipw',z:44,enter:'pop',din:.35,sfx:'pop',sfxv:.4,float:.2,exit:'fade',dout:.2,
   html:`<div style="position:relative;display:inline-block">${bubble('माझं मत...',C.gy)}<div style="position:absolute;right:-90px;top:-50px;width:90px">${IC.cross}</div></div>`});
 PILL2(L(Q('धरलं')),L(tHd),720,1250,'मत धरलं जात नाही','p-rd',{w:560,st:'font-size:38px'});
 // written consent from the yes-voters
 ICON(L(tHd),e,660,1130,340,letterSVG,{enter:'right',din:.45,sfx:'whoosh',z:44,float:.15});
 ICON(L(tLe)+.2,e,800,1320,120,tickBadge(120),{enter:'stamp',din:.3,sfx:'stamp',sfxv:.5,z:48,float:0});
}

// ============ CTA (S7 - END): send to your society group; follow for next parts ============
{const t=S[7],tPa=Q('पाठवा',t),tR=Q('आणि redevelopment',t),tF=Q('follow',t);
 TITLE(L(t),END+1,470,[[L(t),`Society च्या ${TL('group')} वर`],[L(tPa),`नक्की ${MG('पाठवा')}`],[L(tR),`पुढचे भाग ${MG('follow')} करा`]],{fs:62});
 ICON(L(t)+.05,L(tR),420,1120,470,phoneSVG(`<div style="background:${C.tl};color:#fff;font:700 28px/1 P;padding:26px 24px 20px">Society Group</div>
   <div style="margin:26px 20px 0 70px;background:#DCF3E4;border-radius:18px;padding:14px;box-shadow:0 4px 10px rgba(0,0,0,.08)"><div style="height:170px;border-radius:12px;background:${C.mgL};display:flex;align-items:center;justify-content:center"><div style="width:70px;height:70px;border-radius:50%;background:${C.mg};display:flex;align-items:center;justify-content:center"><div style="margin-left:8px;width:0;height:0;border-top:16px solid transparent;border-bottom:16px solid transparent;border-left:26px solid #fff"></div></div></div>
   <div style="font:700 24px/1.3 P;color:${C.txt};margin-top:10px">Redevelopment ची सुरुवात: अर्ज + पहिली SGM</div></div>`),{enter:'left',din:.45,sfx:'whoosh',z:38,float:.2,exit:'fade',dout:.2});
 ICON(L(tPa),L(tR),820,960,190,shareSVG,{enter:'pop',din:.35,sfx:'pop',sfxv:.5,z:44,float:.3,exit:'fade',dout:.2,fn:bump(L(tPa)+.4,.12)});
 A({t0:L(tR),t1:END+1,x:540,y:930,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(19,41,75,.16)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 ICON(L(tR)+.1,END+1,540,1240,200,buildingSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30,float:.1});
 FOLLOW_FLIP(L(tR)+.2,END+1,tF+.2,{y:1500,col:C.mg});
 A({t0:L(tR)+.4,t1:END+1,x:540,y:1690,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:${C.thL};border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">MCS Act कलम 79A · सहकार विभाग GR, 30 Sep 2026<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2,clock:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
