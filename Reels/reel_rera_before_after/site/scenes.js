// RERA: 2016 आधी vs नंतर - REMAKE (8 Dec 2026). User: "documentary style nako", picked storyboard v2 = the Feasibility reel look
// (architect's model studio): pale sage cutting mat + daylight spot, code-drawn iso foam model, white tag cards, pills at the bottom,
// ruler progress + green section chip, turntable spin + foam-board slide. Colours by meaning: navy = flat/buyer, amber = builder / extra area,
// green = RERA नंतर / ok, red = 2016 आधीचा धोका, slate = court. Orange dashed only marks the plot / carpet area.
const C={tc:'#2B4FA8',tcD:'#1E3A8A',tcL:'#DCE5FB',sl:'#475569',slD:'#27272A',slL:'#DDE3EC',txt:'#22302A',
  th:'#2F5D50',thD:'#24493F',thL:'#DCE9E3',ok:'#16A34A',okL:'#DCFCE7',bad:'#EF4444',badL:'#FEE2E2',yel:'#FACC15',yelD:'#CA8A04',skin:'#E8B98F',
  inc:'#F59E0B',incD:'#B45309',incL:'#FEF3C7',cid:'#64748B',road:'#4B5563',plot:'#F97316',con:'#CFC8BC',conD:'#8F877A'};
let END_=131;
function drawAmb(c,t){c.save();const br=.85+.15*Math.sin(t*.8);
  const g=c.createRadialGradient(540,-120,0,540,-120,1500);g.addColorStop(0,`rgba(255,250,235,${.55*br})`);g.addColorStop(1,'rgba(255,250,235,0)');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  const v=c.createRadialGradient(540,960,650,540,960,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(36,73,63,.07)');c.fillStyle=v;c.fillRect(0,0,1080,1920);c.restore()}
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const SH='filter:drop-shadow(0 16px 18px rgba(47,72,88,.18))';
const fig=(x,y,col,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="20" fill="${col}"/><path d="M-30 30 v-40 a30 30 0 0 1 60 0 v40z" fill="${col}"/></g>`;
const builderSVG=`<svg viewBox="0 0 200 330" width="100%" style="overflow:visible;${SH}">
 <rect x="62" y="230" width="28" height="90" rx="12" fill="${C.slD}"/><rect x="110" y="230" width="28" height="90" rx="12" fill="${C.slD}"/>
 <path d="M40 240 v-90 a60 60 0 0 1 120 0 v90z" fill="${C.sl}"/><path d="M84 102 l16 18 l16 -18z" fill="#fff"/><path d="M100 118 l-8 50 l8 12 l8 -12z" fill="${C.yel}"/>
 <circle cx="100" cy="66" r="36" fill="${C.skin}"/><path d="M60 62 a40 40 0 0 1 80 0z" fill="${C.yel}"/><rect x="52" y="58" width="96" height="12" rx="6" fill="${C.yelD}"/>
 <circle cx="88" cy="74" r="4" fill="${C.txt}"/><circle cx="112" cy="74" r="4" fill="${C.txt}"/><path d="M88 88 q12 9 24 0" fill="none" stroke="${C.txt}" stroke-width="4" stroke-linecap="round"/>
 <rect x="56" y="190" width="88" height="22" rx="6" fill="#fff"/><text x="100" y="207" font-family="P" font-weight="800" font-size="16" text-anchor="middle" fill="${C.incD}">BUILDER</text></svg>`;
const buyerSVG=(lbl='खरेदीदार')=>`<svg viewBox="0 0 200 330" width="100%" style="overflow:visible;${SH}">
 <rect x="64" y="230" width="28" height="90" rx="12" fill="${C.tcD}"/><rect x="108" y="230" width="28" height="90" rx="12" fill="${C.tcD}"/>
 <path d="M40 240 v-90 a60 60 0 0 1 120 0 v90z" fill="${C.tc}"/><circle cx="100" cy="66" r="36" fill="${C.skin}"/><path d="M64 58 a36 30 0 0 1 72 0 q-36 -14 -72 0z" fill="#3b2a20"/>
 <circle cx="88" cy="74" r="4" fill="${C.txt}"/><circle cx="112" cy="74" r="4" fill="${C.txt}"/><path d="M90 90 q10 6 20 0" fill="none" stroke="${C.txt}" stroke-width="4" stroke-linecap="round"/>
 <rect x="40" y="190" width="120" height="24" rx="7" fill="#fff"/><text x="100" y="208" font-family="P" font-weight="800" font-size="17" text-anchor="middle" fill="${C.tcD}">${lbl}</text></svg>`;
const coinSVG=`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${C.inc}"/><circle cx="50" cy="50" r="36" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/><text x="50" y="67" font-family="P" font-weight="800" font-size="48" text-anchor="middle" fill="#fff">₹</text></svg>`;
const tick=(col=C.ok)=>`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${col}"/><path d="M28 52 l15 15 l30 -32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const qTag=`<svg viewBox="0 0 120 160" width="100%" style="overflow:visible;${SH}"><path d="M60 0 v30" stroke="${C.sl}" stroke-width="4"/><rect x="10" y="30" width="100" height="120" rx="16" fill="${C.bad}"/><text x="60" y="122" font-family="P" font-weight="900" font-size="92" text-anchor="middle" fill="#fff">?</text></svg>`;
const phoneSVG=`<svg viewBox="0 0 160 290" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="160" height="290" rx="26" fill="${C.sl}"/><rect x="10" y="24" width="140" height="244" rx="12" fill="#fff"/><rect x="62" y="10" width="36" height="6" rx="3" fill="#516b7c"/>
 <rect x="22" y="40" width="116" height="140" rx="10" fill="${C.tcL}"/><path d="M66 82 l34 28 l-34 28z" fill="${C.tc}"/><rect x="22" y="196" width="116" height="48" rx="24" fill="${C.ok}"/><text x="80" y="228" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="#fff">Share ➤</text></svg>`;
const filesSVG=`<svg viewBox="0 0 260 240" width="100%" style="overflow:visible;${SH}">${[0,1,2,3,4].map(i=>`<g transform="translate(${(i%2)*10} ${190-i*40})"><rect x="0" y="0" width="240" height="42" rx="6" fill="${['#E9DDC4','#DCCFB3','#E9DDC4','#D6C8A9','#E9DDC4'][i]}" stroke="#B9A98A" stroke-width="3"/><rect x="-4" y="16" width="248" height="9" fill="${C.bad}" opacity=".85"/></g>`).join('')}<text x="125" y="38" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.sl}">COURT</text></svg>`;
const booklet=(head,lines,col=C.th)=>`<svg viewBox="0 0 320 400" width="100%" style="overflow:visible;filter:drop-shadow(0 24px 22px rgba(36,73,63,.22))"><rect x="18" y="18" width="300" height="380" rx="18" fill="${C.thL}"/><rect x="0" y="0" width="300" height="380" rx="18" fill="#fff"/><rect x="0" y="0" width="300" height="104" rx="18" fill="${col}"/><rect x="0" y="80" width="300" height="24" fill="${col}"/>
  ${head.map((h,i)=>`<text x="150" y="${head.length>1?46+i*34:62}" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">${h}</text>`).join('')}${lines}</svg>`;

// ---------- iso helpers (model svg viewBox 0 0 1080 1100, item at screen y 1080 -> screenY = svgY + 530) ----------
const SY=y=>y+530;
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);const r=Math.round(((n>>16)&255)*k),g=Math.round(((n>>8)&255)*k),b=Math.round((n&255)*k);return `rgb(${r},${g},${b})`};
const P=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
function box(cx,cy,a,b,h,col,o={}){if(h<=0.2&&!o.flat)return '';const op=o.op===undefined?1:o.op,st=o.st?`stroke="${o.st}" stroke-width="${o.sw||3}" stroke-linejoin="round" ${o.dash?`stroke-dasharray="${o.dash}"`:''}`:'';
  const L=[[cx-a,cy],[cx,cy+b],[cx,cy+b-h],[cx-a,cy-h]],R=[[cx,cy+b],[cx+a,cy],[cx+a,cy-h],[cx,cy+b-h]],T=[[cx,cy-b-h],[cx+a,cy-h],[cx,cy+b-h],[cx-a,cy-h]];
  const f=o.fill===false;
  return `<g opacity="${op}"><polygon points="${P(L)}" fill="${f?'none':shade(col,o.kl||.86)}" ${st}/><polygon points="${P(R)}" fill="${f?'none':shade(col,o.kr||.72)}" ${st}/><polygon points="${P(T)}" fill="${f?'none':col}" ${st}/></g>`}
// point on a vertical face: side 0 = left face, 1 = right face; u along the face 0..1, v height px
const fpt=(cx,gy,a,b,side,u,v)=>side===0?[cx-a+u*a,gy+u*b-v]:[cx+u*a,gy+b-u*b-v];
function plotBase(cx,cy,pa,pb,o={}){const pt=o.pt||22,gy=cy-pt,r=o.road===undefined?.26:o.road;let s='';
  if(r>0){s+=`<polygon points="${P([[cx,cy+pb],[cx+pa,cy],[cx+pa+r*pa,cy+r*pb],[cx+r*pa,cy+pb+r*pb]])}" fill="${C.road}"/>`;
    s+=`<line x1="${cx+r*pa/2}" y1="${cy+pb+r*pb/2}" x2="${cx+pa+r*pa/2}" y2="${cy+r*pb/2}" stroke="#fff" stroke-width="4" stroke-dasharray="18 16" opacity=".85"/>`}
  s+=box(cx,cy,pa,pb,pt,'#FFFFFF',{kl:.9,kr:.8});
  const mk=o.mark||0;if(mk>0)s+=`<polygon points="${P([[cx,gy-pb],[cx+pa,gy],[cx,gy+pb],[cx-pa,gy]])}" fill="rgba(249,115,22,${.10*mk})" stroke="${C.plot}" stroke-width="7" stroke-dasharray="26 14" opacity="${mk}"/>`;
  return s}
// finished tower with windows; lit(k) -> window k lit
function tower(cx,gy,a,b,h,o={}){if(h<2)return '';let s=box(cx,gy,a,b,h,o.col||'#F4EFE6',{kl:.93,kr:.82,st:'#B9AE9C',sw:2});
  const fl=Math.floor((h-16)/44);let k=0;
  for(let f=0;f<fl;f++)for(let side=0;side<2;side++)for(let w=0;w<2;w++){const u0=.2+w*.38,v0=20+f*44;
    const lit=o.lit?o.lit(k):false;s+=`<polygon points="${P([fpt(cx,gy,a,b,side,u0,v0),fpt(cx,gy,a,b,side,u0+.22,v0),fpt(cx,gy,a,b,side,u0+.22,v0+26),fpt(cx,gy,a,b,side,u0,v0+26)])}" fill="${lit?'#FDE68A':'#9FB4C8'}"/>`;k++}
  return s}
// concrete skeleton (2016 आधी): slabs + corner columns + idle crane
function skel(cx,gy,a,b,h,o={}){let s='';const n=Math.max(1,Math.floor(h/46));
  const col=(x,y)=>`<line x1="${x}" y1="${y}" x2="${x}" y2="${y-h}" stroke="${C.conD}" stroke-width="9" stroke-linecap="round"/>`;
  if(o.crane){const mx=cx-a-50,top=gy-h-130;s+=`<g stroke="#D9A21B" stroke-width="7" fill="none" stroke-linecap="round"><line x1="${mx}" y1="${gy+20}" x2="${mx}" y2="${top}"/><line x1="${mx-70}" y1="${top}" x2="${mx+300}" y2="${top}"/><line x1="${mx}" y1="${top-40}" x2="${mx+300}" y2="${top}" stroke-width="3"/><line x1="${mx}" y1="${top-40}" x2="${mx-70}" y2="${top}" stroke-width="3"/><line x1="${mx+230}" y1="${top}" x2="${mx+230}" y2="${top+110+Math.sin(o.t*1.3)*8}" stroke-width="3" stroke="#6b6b6b"/></g>`}
  s+=col(cx,gy-b);
  for(let i=0;i<=n;i++){s+=box(cx,gy-i*h/n,a,b,10,C.con,{kl:.9,kr:.78})}
  s+=col(cx-a,gy)+col(cx+a,gy)+col(cx,gy+b);
  if(o.tarp){[[0,.1,.55,1],[1,.4,.9,2],[0,.55,.95,3]].forEach(([sd,u0,u1,f])=>{if(f>=n)return;const v0=f*h/n+10,v1=(f+1)*h/n-2;s+=`<polygon points="${P([fpt(cx,gy,a,b,sd,u0,v0),fpt(cx,gy,a,b,sd,u1,v0),fpt(cx,gy,a,b,sd,u1,v1),fpt(cx,gy,a,b,sd,u0,v1)])}" fill="#3B82C4" opacity=".75"/>`})}
  // rebar on top
  for(let i=0;i<5;i++){const x=cx-a*.6+i*a*.3,y=gy-h-b*.1+i*4;s+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y-26}" stroke="#7a5a3a" stroke-width="3"/>`}
  return s}
const wrap=(s,op=1)=>op<=0?'':`<g opacity="${op.toFixed(3)}">${s}</g>`;
const SVGM=s=>`<svg viewBox="0 0 1080 1100" width="1080" height="1100" style="overflow:visible;filter:drop-shadow(0 26px 24px rgba(36,73,63,.18))">${s}</svg>`;
const CX=540,CY=720,PA=320,PB=160,GY=CY-22;

function buildScenes(){
const L=t=>t-.12;
// sections: 0 hook(2016 आधी) · 1 कायदा · 2 सहा बदल · 3-8 नियम 1-6 · 9 आज (आकडे) · 10 जादू नाही · 11 तपासा · 12 CTA
const S=[0,Q('मग मार्च'),Q('RERA ने नक्की'),Q('एक नोंदणी'),Q('दोन पैसा'),Q('तीन carpet'),Q('चार advance'),Q('पाच उशीर'),Q('आणि सहा दोष'),Q('डिसेंबर 2025'),Q('पण RERA म्हणजे'),Q('म्हणून flat'),Q('हा video')];
const END=Q('करा',S[12])+2.6;window.END=END;END_=END;S.push(END);
const hud=()=>document.getElementById('hud');

// ---------- transitions: turntable spin (stage rotateY + blur) and foam-board slide ----------
const TURNS=[S[1],S[2],S[4],S[6],S[8],S[11]];
HOOKS.push(t=>{let ry=0,bl=0;
  for(const w of TURNS){const d=t-w;if(d>-.3&&d<0){const q=E.inout((d+.3)/.3);ry=80*q;bl=18*q}else if(d>=0&&d<.3){const q=1-E.out(d/.3);ry=-80*q;bl=18*q}}
  let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));
  const st=document.getElementById('stage');st.style.transform=`perspective(1800px) rotateY(${ry}deg) scale(${1+.025*p})`;st.style.filter=bl>.3?`blur(${bl}px)`:''});
for(const w of TURNS){sfx(w-.25,'swoosh',.15)}
function BOARD(t){A({parent:hud(),t0:t-.42,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:#FFFFFF;background-image:linear-gradient(rgba(47,93,80,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(47,93,80,.10) 2px,transparent 2px);background-size:60px 60px;border-top:14px solid ${C.thL};box-shadow:0 -30px 60px rgba(36,73,63,.25)"></div>`,
  fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42))/.38)):1;const b=tt<t+.06?0:E.inout(clamp((tt-(t+.06))/.42));return {dy:(1-a)*1950-b*1950}}});
  sfx(t-.4,'swoosh',.15)}
for(const s of [S[3],S[5],S[7],S[9],S[10],S[12]])BOARD(s);
PART({type:'dust',t0:0,t1:END,n:26,life:8,color:'#cfe0d6'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||60}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.35,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const hl=(s,c=C.tc)=>`<span style="color:${c}">${s}</span>`;
const pillH=(txt,bg,fs=42,fg='#fff')=>`<span style="display:inline-block;background:${bg};color:${fg};font:800 ${fs}px/1 P;padding:20px 36px 16px;border-radius:999px;white-space:nowrap;box-shadow:0 12px 26px rgba(36,73,63,.22)">${txt}</span>`;
const PILLX=(t0,t1,x,y,txt,bg,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1000,cls:'chipw',html:pillH(txt,bg,o.fs||42,o.fg),enter:'pop',din:.35,sfx:'pop',sfxv:.35,z:55,float:.12,exit:'fade',dout:.2},o));
const cardH=(inner,pad='22px 30px')=>`<div style="background:#fff;border-radius:24px;box-shadow:0 22px 44px rgba(36,73,63,.16),0 3px 10px rgba(36,73,63,.06);padding:${pad}">${inner}</div>`;
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:cardH(inner,o.pad),enter:'up',din:.4,sfx:'pop',sfxv:.35,z:52,float:.12,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.4,sfx:'pop',sfxv:.35,z:42,float:.25,exit:'fade',dout:.25},o));
const bandTag=(col,name,val='')=>`<div style="display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:12px 18px 9px;box-shadow:0 10px 22px rgba(36,73,63,.16);white-space:nowrap"><span style="width:26px;height:26px;border-radius:7px;background:${col};flex:0 0 26px"></span><span style="font:700 32px/1.1 P;color:${C.txt}">${name}</span>${val?`<span style="margin-left:auto;font:800 32px/1 P;color:${col}">${val}</span>`:''}</div>`;
const LBL=(t0,t1,x,y,html,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||330,cls:'noshadow',html,enter:'left',din:.35,sfx:'pop',sfxv:.3,z:60,float:0,exit:'fade',dout:.2},o));
const IMPACT=(t,a=.55)=>{sfx(t,'impact',a);punch(t,.035)};
const MODEL=(t0,t1,fn,o={})=>A(Object.assign({t0,t1,x:540,y:1080,w:1080,cls:'noshadow',z:30,enter:'fade',din:.3,sfx:'',float:0,exit:'fade',dout:.2,html:'',draw:(t,lt,oo)=>{oo.inner.innerHTML=SVGM(fn(t))}},o));
// ₹ coins flying x0,y0 -> x1,y1 (screen px)
const COINS=(t,x0,y0,x1,y1,n=3,o={})=>{for(let i=0;i<n;i++){const ts=t+i*.14;A({t0:ts,t1:ts+.85,x:x0,y:y0,w:o.w||72,cls:'noshadow',html:coinSVG,enter:'pop',din:.15,exit:'fade',dout:.15,float:0,z:70,
  moves:[{t:ts,dur:.7,x:x1,y:y1,ease:'inout'}],fn:(tt)=>{const p=clamp((tt-ts)/.7);return {dy:-Math.sin(p*Math.PI)*(o.arc||130)}}})}sfx(t,'coin',.3)};

// ---------- HUD: logo, section chip, ruler progress ----------
A({parent:hud(),t0:-.2,t1:S[12],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(36,73,63,.14)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'2016 आधी',C.bad],[S[1],'RERA कायदा',C.th],[S[2],'6 बदल',C.th],[S[3],'1 · नोंदणी',C.th],[S[4],'2 · पैसा',C.th],[S[5],'3 · carpet',C.th],[S[6],'4 · advance',C.th],[S[7],'5 · उशीर',C.th],[S[8],'6 · दोष',C.th],[S[9],'आज',C.th],[S[10],'पण…',C.th],[S[11],'तुम्ही काय कराल',C.th]];
A({parent:hud(),t0:.6,t1:S[12],x:790,y:300,w:440,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s,c])=>[t,`<span style="display:inline-block;background:${c};color:#fff;font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;box-shadow:0 8px 18px rgba(36,73,63,.22)">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[12],x:540,y:232,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,
  html:`<div style="position:relative;height:22px;border-radius:6px;background:#fff;box-shadow:0 4px 10px rgba(36,73,63,.12);overflow:hidden"><div class="pr" style="position:absolute;left:0;top:0;bottom:0;background:${C.thL}"></div><div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,${C.th} 0 2px,transparent 2px 18px);-webkit-mask:linear-gradient(180deg,#000 45%,transparent 45%)"></div><div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,${C.th} 0 3px,transparent 3px 90px)"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[12])*100+'%'}});

// ============ HOOK (0 - S1): 2016 आधी ============
{const tDo=Q('डोळे'),tPa=Q('पैसे'),tBr=Q('brochure'),tAd=Q('advance'),tWa=Q('वाट'),tSu=Q('super'),tJi=Q('जिना'),tLo=Q('lobby'),tBh=Q('भिंती'),tKi=Q('किंमतीत'),
  tTa=Q('ताबा कधी'),tKh=Q('खात्री'),tTu=Q('तुमचे पैसे'),tDu=Q('दुसऱ्याच'),tTk=Q('तक्रार'),tCo=Q('court'),tVa=Q('वर्षानुवर्षं'),e=S[1]-.05;
 TITLE(0,e,470,[[0,`${hl('2016',C.bad)} च्या आधी…`],[L(tDo),`${hl('डोळे बंद',C.bad)} करून पैसे`],[L(tBr),`Builder ने ${hl('brochure',C.incD)} दाखवलं`],[L(tAd),`तुम्ही ${hl('advance',C.incD)} भरला`],[L(tWa),`आणि मग… ${hl('फक्त वाट',C.sl)}`],
   [L(tSu),`किंमत ${hl('super built-up',C.incD)} वर`],[L(tTa),`ताबा कधी? ${hl('खात्री नाही',C.bad)}`],[L(tTu),`पैसे ${hl('दुसऱ्याच project',C.bad)} मध्ये`],[L(tTk),`तक्रार केली तर ${hl('court',C.sl)} मध्ये`]],{din:.3,fs:58});
 // model: skeleton -> floor (super built-up) -> two projects
 const fA=t=>clamp((tSu-.1-t)/.3), fB=t=>Math.min(clamp((t-tSu+.2)/.3),clamp((tTa-t)/.3)), fC=t=>clamp((t-tTa+.05)/.3);
 MODEL(0,e,t=>{let s='';
   const a=fA(t);if(a>0){const h=230*E.out(clamp(t/1.4));s+=wrap(plotBase(CX,CY,PA,PB)+skel(CX,GY,150,75,Math.max(46,h),{crane:true,t}),a)}
   const b=fB(t);if(b>0){const FY=GY-16;let q=plotBase(CX,CY,PA,PB)+box(CX,GY,290,145,16,'#FFFFFF',{kl:.92,kr:.84,st:'#D6DDD8',sw:2});
     const up=(t0)=>E.back(clamp((t-t0)/.45));
     const st=up(L(tJi)),lb=up(L(tLo)),wl=clamp((t-L(tBh))/.4);
     q+=box(680,FY-40,55,28,105*st,C.inc);
     q+=box(450,FY+20,120,60,70*E.out(clamp((t-tSu)/.5)),C.tc,wl>0?{st:C.inc,sw:10*wl}:{});
     q+=box(620,FY+62,74,37,34*lb,C.inc);
     s+=wrap(q,b)}
   const c=fC(t);if(c>0){let q=plotBase(300,700,170,85,{road:.3})+plotBase(770,640,170,85,{road:0});
     q+=skel(300,678,90,45,160);q+=tower(770,618,90,45,270*E.out(clamp((t-tTa)/.6)));
     const fl=clamp((t-L(tCo))/.4);if(fl>0)q+='';
     s+=wrap(q,c)}
   return s});
 // buyer -> builder (money), brochure, months counter
 ICON(.2,tSu-.1,190,760,150,buyerSVG(),{enter:'left',din:.5,sfx:'whoosh',sfxv:.15,z:46,float:.12});
 ICON(.4,tSu-.1,860,760,150,builderSVG,{enter:'right',din:.5,sfx:'',z:46,float:.12});
 COINS(L(tPa)+.1,250,730,800,730,3);
 ICON(L(tBr),tSu-.1,620,640,200,booklet(['BROCHURE'],`<g transform="translate(60 140)">${[0,1,2,3].map(i=>`<rect x="${i*46}" y="${170-[90,150,190,120][i]}" width="36" height="${[90,150,190,120][i]}" fill="${C.tcL}" stroke="${C.tc}" stroke-width="3"/>`).join('')}</g><text x="150" y="350" font-family="P" font-weight="800" font-size="30" text-anchor="middle" fill="${C.incD}">Dream Homes</text>`,C.inc),{enter:'flip',din:.45,sfx:'whoosh',sfxv:.15,z:47,float:.2,rot:-6});
 COINS(L(tAd)+.15,250,730,640,660,2,{w:62});
 A({t0:L(tWa),t1:tSu-.1,x:540,y:1600,w:700,cls:'chipw',z:55,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   count:{t0:tWa,t1:tSu-.3,from:1,to:36,fmt:v=>pillH(`वाट… ${v} महिने`,C.sl,42)}});
 sfx(tWa+.1,'clock',.25);
 // super built-up tags (left column, on their words)
 LBL(L(tSu)+.2,tTa-.1,250,720,bandTag(C.tc,'तुमचा flat'),{w:330});
 LBL(L(tJi),tTa-.1,250,800,bandTag(C.inc,'जिना'),{w:330});
 LBL(L(tLo),tTa-.1,250,880,bandTag(C.inc,'lobby'),{w:330});
 LBL(L(tBh),tTa-.1,250,960,bandTag(C.inc,'भिंती'),{w:330});
 PILLX(L(tKi),tTa-.1,540,1600,'सगळं तुमच्या किंमतीत',C.bad,{fs:44});
 // two projects: possession ?, money to the other project, court files
 ICON(L(tKh),e,300,760,96,qTag,{enter:'down',din:.45,z:48,float:0,fn:(t,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
 PILLX(L(tKh)+.1,L(tTu),540,1600,'ताबा: ?',C.bad,{fs:46,w:500});
 LBL(L(tTu)+.1,e,300,1440,bandTag(C.tc,'तुमचा project'),{w:340,enter:'up'});
 LBL(L(tDu)+.05,e,770,1440,bandTag(C.bad,'दुसरा project'),{w:320,enter:'up'});
 COINS(L(tDu)+.1,330,1000,760,860,4,{arc:160});
 ICON(L(tCo),e,540,760,230,filesSVG,{enter:'drop',din:.6,sfx:'thud',sfxv:.3,z:49,float:.1});
 A({t0:L(tVa),t1:e,x:540,y:1600,w:700,cls:'chipw',z:55,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   count:{t0:tVa,t1:e-.2,from:1,to:9,fmt:v=>pillH(`वर्षानुवर्षं… ${v} वर्षं`,C.bad,42)}});
}

// ============ 1 · कायदा (S1 - S2) ============
{const t=S[1],e=S[2]-.05,tSa=Q('संसदेने'),tMa=Q('मंजूर'),tRe=Q('Real Estate'),tRERA=Q('RERA',tRe),tEk=Q('एक मे'),tLa=Q('लागू'),tMR=Q('MahaRERA',tLa);
 TITLE(L(t),e,470,[[L(t),`मग, ${hl('मार्च 2016',C.th)} मध्ये…`],[L(tSa),`संसदेने ${hl('कायदा',C.th)} मंजूर केला`],[L(tRe),`<span style="font-size:40px">Real Estate (Regulation and Development) Act</span>`],[L(tRERA),`म्हणजेच ${hl('RERA',C.ok)}`],
   [L(tEk),`${hl('1 मे 2017',C.ok)} पासून`],[L(tLa),`${hl('1 मे 2017',C.ok)} पासून पूर्ण लागू`],[L(tMR),`महाराष्ट्रात ${hl('MahaRERA',C.ok)}`]],{fs:60});
 const act=booklet(['RERA ACT','2016'],`<text x="150" y="150" font-family="P" font-weight="700" font-size="22" text-anchor="middle" fill="${C.txt}">Real Estate</text><text x="150" y="180" font-family="P" font-weight="700" font-size="22" text-anchor="middle" fill="${C.txt}">(Regulation and</text><text x="150" y="210" font-family="P" font-weight="700" font-size="22" text-anchor="middle" fill="${C.txt}">Development) Act</text>${[0,1,2].map(i=>`<rect x="40" y="${250+i*36}" width="${[220,180,200][i]}" height="16" rx="8" fill="${C.slL}"/>`).join('')}`);
 ICON(L(t)+.1,L(tEk),540,1010,380,act,{enter:'flip',din:.5,sfx:'whoosh',sfxv:.15,z:40,float:.2,fn:(tt)=>({s:1+.08*E.back(clamp((tt-tRERA)/.4))})});
 PILLX(L(tMa)+.05,L(tEk),760,1250,'✓ संसद मंजूर',C.ok,{fs:42,w:480,enter:'stamp',din:.35,sfx:'stamp',sfxv:.45,rot:-10,float:0,z:56});
 IMPACT(tRERA+.05,.5);
 const cal=`<svg viewBox="0 0 300 320" width="100%" style="overflow:visible;filter:drop-shadow(0 24px 22px rgba(36,73,63,.22))"><rect x="0" y="0" width="300" height="320" rx="24" fill="#fff"/><path d="M0 24 a24 24 0 0 1 24 -24 h252 a24 24 0 0 1 24 24 v66 h-300z" fill="${C.ok}"/><text x="150" y="64" font-family="P" font-weight="800" font-size="36" text-anchor="middle" fill="#fff">मे 2017</text><text x="150" y="250" font-family="P" font-weight="900" font-size="170" text-anchor="middle" fill="${C.txt}">1</text>${[70,230].map(x=>`<rect x="${x-8}" y="-18" width="16" height="40" rx="8" fill="${C.sl}"/>`).join('')}</svg>`;
 ICON(L(tEk),e,540,1000,330,cal,{enter:'flipx',din:.5,sfx:'paper',sfxv:.35,z:40,float:.2});
 PILLX(L(tLa),L(tMR),540,1600,'पूर्ण लागू',C.th,{fs:44,w:500});
 PILLX(L(tMR),e,540,1600,'MahaRERA नोंदणी सुरू',C.ok,{fs:44});
}

// ============ 2 · सहा बदल (S2 - S3) ============
{const t=S[2],e=S[3]-.05,tSa=Q('सहा',t);
 TITLE(L(t),e,470,[[L(t),`RERA ने काय ${hl('बदललं?',C.th)}`],[L(tSa),`RERA चे ${hl('6 बदल',C.ok)}`]],{fs:62});
 ['नोंदणी','पैसा · 70%','Carpet area','Advance · 10%','उशीर','दोष'].forEach((s,i)=>A({t0:L(tSa)+i*.12,t1:e,x:540,y:700+i*150,w:620,cls:'noshadow',z:50,enter:'left',din:.3,sfx:i===0?'pop':'',sfxv:.35,float:.1,exit:'fade',dout:.2,
   html:`<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:24px;padding:16px 24px;box-shadow:0 18px 36px rgba(36,73,63,.15)"><span style="flex:0 0 72px;height:72px;border-radius:50%;background:${C.tc};color:#fff;font:900 40px/72px P;text-align:center">${i+1}</span><span style="font:800 42px/1.1 P;color:${C.txt}">${s}</span></div>`}));
}

// ============ 3 · नियम 1 नोंदणी (S3 - S4) ============
{const t=S[3],e=S[4]-.05,tPa=Q('पाचशे'),tAt=Q('आठपेक्षा'),tFl=Q('flats',tAt),tAs=Q('असा प्रत्येक'),tNv=Q('नोंदवावाच'),tNn=Q('नोंदणी नाही'),tJa=Q('जाहिरात'),tVi=Q('विक्रीही');
 TITLE(L(t),e,470,[[L(t),`नियम 1: ${hl('नोंदणी',C.ok)}`],[L(tPa),`${hl('500 sq m',C.plot)} पेक्षा मोठा plot`],[L(tAt),`किंवा ${hl('8+ flats')}`],[L(tAs),`प्रत्येक project ची ${hl('नोंदणी',C.ok)}`],[L(tNn),`नोंदणी नाही तर ${hl('विक्री नाही',C.bad)}`]],{fs:58});
 MODEL(t-.05,e,tt=>{const mk=clamp((tt-L(tPa))/.3);const h=300*E.out(clamp((tt-t)/.9));
   const k0=L(tAt),k1=tFl+.2;return plotBase(CX,CY,PA,PB,{mark:mk})+tower(CX,GY,150,75,h,{lit:k=>tt>k0&&(tt-k0)>k*(k1-k0)/8&&k<8})});
 LBL(L(tPa)+.1,e,300,SY(GY+40),`<div style="text-align:center"><span style="display:inline-block;background:${C.plot};color:#fff;font:800 34px/1 P;padding:12px 18px 9px;border-radius:12px">500 sq m+</span></div>`,{w:260,enter:'pop'});
 LBL(L(tAt)+.1,L(tNv),770,760,bandTag(C.tc,'flats','8+'),{w:260,enter:'right'});
 A({t0:L(tNv),t1:e,x:760,y:760,w:330,cls:'noshadow',z:60,enter:'stamp',din:.35,sfx:'stamp',sfxv:.45,float:0,exit:'fade',dout:.2,
   html:`<div style="display:flex;align-items:center;gap:12px;background:#fff;border:4px solid ${C.ok};border-radius:18px;padding:12px 16px 9px;box-shadow:0 10px 22px rgba(36,73,63,.16);white-space:nowrap"><span style="width:44px;flex:0 0 44px">${tick()}</span><span style="font:800 30px/1.15 P;color:${C.txt}">RERA नोंदणी<br><span style="color:${C.ok}">क्रमांक</span></span></div>`});
 A({t0:L(tJa),t1:e,x:540,y:1600,w:900,cls:'chipw',z:55,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   texts:[[L(tJa),pillH('✗ जाहिरात नाही',C.bad,44)],[L(tVi),pillH('✗ जाहिरात · ✗ विक्री',C.bad,44)]]});
}

// ============ 4 · नियम 2 पैसा 70% (S4 - S5) ============
{const t=S[4],e=S[5]-.05,tKh=Q('खरेदीदारांकडून'),tSa=Q('सत्तर'),tKt=Q('खात्यात'),tFk=Q('फक्त त्याच'),tBa=Q('बांधकामावर');
 TITLE(L(t),e,470,[[L(t),`नियम 2: ${hl('पैसा')}`],[L(tSa),`${hl('70%',C.ok)} पैसे`],[L(tKt),`${hl('70%',C.ok)} वेगळ्या bank खात्यात`],[L(tFk),`फक्त ${hl('त्याच project',C.ok)} वर खर्च`]],{fs:58});
 const H=330,TA=150,TB=75;
 MODEL(t-.05,e,tt=>{let s=plotBase(CX,CY,PA,PB);const g=E.out(clamp((tt-L(tKh))/.8));const sp=clamp((tt-tSa)/.5),gap=26*E.out(clamp((tt-tKt)/.5));
   if(sp<1)s+=box(CX,GY,TA,TB,H*g,C.tc,{op:1-sp});
   if(sp>0){s+=box(CX,GY,TA,TB,H*.7,C.ok,{op:sp});s+=box(CX,GY-H*.7-gap,TA,TB,H*.3,C.cid,{op:sp});
     if(gap>1)s+=box(CX,GY+6,TA+22,TB+11,H*.7+12,'#fff',{fill:false,st:C.ok,sw:4,dash:'14 10',op:gap/26})}
   return s});
 ICON(L(tKh),tSa,220,760,150,buyerSVG('खरेदीदार'),{enter:'left',din:.45,sfx:'whoosh',sfxv:.15,z:46});
 COINS(L(tKh)+.2,240,760,540,900,4);
 LBL(L(tKt),e,250,SY(GY-H*.35),bandTag(C.ok,'वेगळं खातं','70%'),{w:360});
 LBL(L(tKt)+.15,e,250,SY(GY-H*.85-26),bandTag(C.cid,'बाकी','30%'),{w:360});
 A({t0:L(tSa),t1:L(tBa),x:540,y:1600,w:700,cls:'chipw',z:55,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   count:{t0:tSa,t1:tSa+.6,from:0,to:70,fmt:v=>pillH(`${v}% · वेगळं खातं`,C.ok,46)}});
 PILLX(L(tBa),e,540,1600,'फक्त जमीन + बांधकाम',C.th,{fs:44});
}

// ============ 5 · नियम 3 carpet (S5 - S6) ============
{const t=S[5],e=S[6]-.05,tAa=Q('आता',t),tC2=Q('carpet',tAa),tVa=Q('वरच');
 TITLE(L(t),e,470,[[L(t),`नियम 3: ${hl('carpet area')}`],[L(tAa),`आता विक्री फक्त ${hl('carpet')} वर`]],{fs:58});
 MODEL(t-.05,e,tt=>{const FY=GY-16,f=1-clamp((tt-tC2)/.5),mk=clamp((tt-L(tVa))/.3);
   let s=plotBase(CX,CY,PA,PB)+box(CX,GY,290,145,16,'#FFFFFF',{kl:.92,kr:.84,st:'#D6DDD8',sw:2});
   s+=box(680,FY-40,55,28,105,C.inc,{op:.15+.85*f});s+=box(450,FY+20,120,60,70,C.tc,f>.02?{st:C.inc,sw:10*f}:{});s+=box(620,FY+62,74,37,34,C.inc,{op:.15+.85*f});
   if(mk>0)s+=`<polygon points="${P([[450,FY+20-70-60],[570,FY+20-70],[450,FY+20-70+60],[330,FY+20-70]])}" fill="rgba(249,115,22,${.12*mk})" stroke="${C.plot}" stroke-width="7" stroke-dasharray="22 12" opacity="${mk}"/>`;
   return s});
 LBL(L(t)+.2,e,250,720,'',{w:330,texts:[[0,bandTag(C.inc,'जिना · lobby · भिंती')],[L(tC2),bandTag(C.inc,'<s>जिना · lobby · भिंती</s>')]]});
 LBL(L(tVa),e,250,810,bandTag(C.tc,'carpet','✓'),{w:330});
 PILLX(L(tVa),e,540,1600,'✓ carpet area वरच',C.ok,{fs:46,enter:'stamp',din:.35,sfx:'stamp',sfxv:.4});
}

// ============ 6 · नियम 4 advance 10% (S6 - S7) ============
{const t=S[6],e=S[7]-.05,tLe=Q('लेखी'),tKa=Q('करार',tLe),tDa=Q('दहा'),tTa=Q('टक्क्यांपेक्षा');
 TITLE(L(t),e,470,[[L(t),`नियम 4: ${hl('advance',C.incD)}`],[L(tLe),`आधी ${hl('लेखी करार',C.ok)}`],[L(tDa),`करार नाही तर ${hl('10%',C.bad)} पेक्षा जास्त नाही`]],{fs:56});
 const agr=booklet(['AGREEMENT','FOR SALE'],`${[0,1,2,3].map(i=>`<rect x="34" y="${136+i*44}" width="${[232,180,210,150][i]}" height="16" rx="8" fill="${C.slL}"/>`).join('')}<line x1="40" y1="350" x2="260" y2="350" stroke="${C.sl}" stroke-width="3"/><path class="sig" d="M60 340 q20 -40 34 -4 t30 -6 q16 -30 28 2 t40 -10" fill="none" stroke="${C.tcD}" stroke-width="5" stroke-linecap="round"/>`);
 A({t0:L(t)+.1,t1:e,x:540,y:960,w:330,cls:'noshadow',z:40,enter:'flip',din:.5,sfx:'whoosh',sfxv:.15,float:.2,exit:'fade',dout:.2,html:agr,
   draw:(tt,lt,oo)=>{const p=oo.el.querySelector('.sig');if(!oo.L){oo.L=p.getTotalLength()}p.style.strokeDasharray=oo.L;p.style.strokeDashoffset=oo.L*(1-E.inout(clamp((tt-tKa)/.6)))}});
 sfx(tKa,'pen',.35);
 A({t0:L(tLe),t1:e,x:540,y:1390,w:820,cls:'noshadow',z:52,enter:'up',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,
   html:cardH(`<div style="position:relative;height:18px;border-radius:9px;background:${C.slL}"><div class="fl" style="position:absolute;left:0;top:0;bottom:0;border-radius:9px;background:${C.inc}"></div><div style="position:absolute;left:10%;top:-16px;bottom:-16px;width:6px;margin-left:-3px;background:${C.bad};border-radius:3px"></div></div><div style="display:flex;justify-content:space-between;font:800 32px/1 P;color:${C.txt};margin-top:18px"><span>0%</span><span style="color:${C.bad}">10% कमाल</span><span>100%</span></div>`,'26px 40px 20px'),
   draw:(tt,lt,oo)=>{const p=KF(tt,[[tLe+.2,0],[tDa-.15,.45],[tDa+.25,.1]]);oo.el.querySelector('.fl').style.width=(p*100)+'%'}});
 PILLX(L(tTa),e,540,1600,'Advance: कमाल 10%',C.bad,{fs:44,enter:'stamp',din:.35,sfx:'stamp',sfxv:.45});
}

// ============ 7 · नियम 5 उशीर (S7 - S8) ============
{const t=S[7],e=S[8]-.05,tUs=Q('उशिरा'),tPr=Q('प्रत्येक महिन्याचं'),tVy=Q('व्याज',tPr),tKi=Q('किंवा तुम्हाला'),tPa=Q('परत'),tMh=Q('महाराष्ट्रात हा'),tSB=Q('SBI'),tDo=Q('दोन',tSB);
 TITLE(L(t),e,470,[[L(t),`नियम 5: ${hl('उशीर',C.bad)}`],[L(tPr),`दर महिन्याचं ${hl('व्याज',C.ok)}`],[L(tKi),`किंवा ${hl('पूर्ण पैसे',C.ok)} व्याजासकट`],[L(tMh),`महाराष्ट्रात ${hl('व्याजाचा दर',C.th)}`]],{fs:58});
 MODEL(t-.05,e,tt=>plotBase(CX,CY,PA,PB)+skel(CX,GY,150,75,184,{crane:true,t:tt}));
 A({t0:L(tUs),t1:e,x:270,y:740,w:360,cls:'noshadow',z:60,enter:'left',din:.35,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:'',
   count:{t0:tUs,t1:tPr+.4,from:1,to:18,fmt:v=>bandTag(C.bad,'उशीर',`${v} महिने`)}});
 sfx(tUs+.1,'clock',.25);
 ICON(L(tPr),e,830,760,140,buyerSVG('तुम्ही'),{enter:'right',din:.45,sfx:'',z:46});
 COINS(L(tVy),560,1000,820,780,3);COINS(L(tVy)+.9,560,1000,820,780,2);
 CARD(L(tPa),L(tMh),540,1600,760,`<div style="text-align:center;font:800 44px/1.2 P;color:${C.txt}">पूर्ण पैसे + व्याज <span style="color:${C.ok}">परत</span></div>`);
 A({t0:L(tSB),t1:e,x:540,y:1600,w:800,cls:'chipw',z:55,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   texts:[[L(tSB),pillH('SBI चा सर्वात जास्त MCLR',C.th,42)],[L(tDo),pillH('SBI MCLR + 2%',C.th,50)]]});
}

// ============ 8 · नियम 6 दोष (S8 - S9) ============
{const t=S[8],e=S[9]-.05,tPa=Q('पाच',t),tBa=Q('बांधकामात'),tDo=Q('दोष',tBa),tTi=Q('तीस'),tMo=Q('मोफत');
 TITLE(L(t),e,470,[[L(t),`नियम 6: ${hl('दोष',C.bad)}`],[L(tPa),`ताब्यानंतर ${hl('5 वर्षं',C.th)}`],[L(tBa),`बांधकामात ${hl('दोष',C.bad)} निघाला?`],[L(tTi),`${hl('30 दिवसांत',C.ok)} दुरुस्ती`],[L(tMo),`30 दिवसांत ${hl('मोफत',C.ok)} दुरुस्ती`]],{fs:58});
 const crack=[[.3,250],[.36,222],[.31,196],[.4,170],[.35,140],[.44,112]];
 MODEL(t-.05,e,tt=>{let s=plotBase(CX,CY,PA,PB)+tower(CX,GY,150,75,300,{lit:k=>k%3===0});
   const d=clamp((tt-L(tDo))/.45),fix=clamp((tt-L(tMo))/.5);
   if(d>0){const n=Math.max(2,Math.ceil(crack.length*d));const pts=crack.slice(0,n).map(([u,v])=>fpt(CX,GY,150,75,0,u,v));
     s+=`<polyline points="${P(pts)}" fill="none" stroke="${fix>0?C.ok:C.bad}" stroke-width="${7*(1-fix)+2}" stroke-linejoin="round" opacity="${1-fix*.85}"/>`;
     const c=fpt(CX,GY,150,75,0,.36,180);if(fix<1)s+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${70}" ry="${100}" fill="none" stroke="${C.bad}" stroke-width="6" opacity="${clamp((tt-L(tDo)-.3)/.3)*(1-fix)}"/>`;
     if(fix>0)s+=`<ellipse cx="${c[0]}" cy="${c[1]}" rx="70" ry="100" fill="rgba(22,163,74,${.18*Math.sin(fix*Math.PI)})"/>`}
   return s});
 LBL(L(tPa)+.1,e,270,740,bandTag(C.th,'ताब्यानंतर','5 वर्षं'),{w:380});
 ICON(L(tMo)+.2,e,640,880,96,tick(),{enter:'pop',din:.35,sfx:'',z:62,float:0});
 PILLX(L(tTi),e,540,1600,'',C.ok,{fs:44,html:'',texts:[[L(tTi),pillH('30 दिवसांत',C.ok,46)],[L(tMo),pillH('✓ 30 दिवसांत · मोफत',C.ok,46)]]});
 IMPACT(L(tMo)+.1,.45);
}

// ============ 9 · आज: 53,000+ · 79% (S9 - S10) ============
{const t=S[9],e=S[10]-.05,tTr=Q('त्रेपन्न'),tPr=Q('projects',tTr),tAa=Q('आणि एक आकडा'),tTk=Q('तक्रारींपैकी'),tEk=Q('एकोणऐंशी'),tVi=Q('विरुद्ध');
 TITLE(L(t),e,470,[[L(t),`${hl('डिसेंबर 2025',C.th)} पर्यंत`],[L(tTr),`${hl('53,000+',C.ok)} projects नोंदवले`],[L(tAa),`आणि ${hl('एक आकडा',C.bad)} बघा`],[L(tEk),`${hl('79%',C.bad)} तक्रारी जुन्या projects वर`]],{fs:56});
 const T=[];{const R=rnd(5);for(let r=0;r<3;r++)for(let c=0;c<3;c++){const u=(c-1)*.62,v=(r-1)*.62;T.push({cx:CX+u*PA*.82-v*PA*.82*.0+ (r-1)*0,x:u,y:v,h:150+R()*200,d:(r*3+c)*.11})}}
 MODEL(t-.05,e,tt=>{let s=plotBase(CX,CY,380,190,{road:.22});const dim=1-.75*clamp((tt-L(tTk))/.4);
   // back to front: order by (x+y)
   const arr=T.slice().sort((a,b)=>(a.x+a.y)-(b.x+b.y));let q='';
   for(const o of arr){const cx=CX+(o.x-o.y)*380*.5,cy=GY+(o.x+o.y)*190*.5;const g=E.back(clamp((tt-L(tTr)-o.d)/.45));if(g<=0)continue;q+=tower(cx,cy,62,31,o.h*g,{lit:k=>k%4===1})}
   return s+wrap(q,dim)});
 A({t0:L(tTr),t1:L(tAa),x:540,y:1600,w:700,cls:'noshadow',z:52,enter:'up',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   count:{t0:tTr,t1:tPr,from:0,to:53000,fmt:v=>cardH(`<div style="text-align:center;font:900 72px/1.1 P;color:${C.ok}">${v.toLocaleString('en-IN')}+</div><div style="text-align:center;font:700 34px/1.3 P;color:${C.sl}">MahaRERA मध्ये नोंदवलेले projects</div>`)}});
 IMPACT(tPr,.5);
 A({t0:L(tTk),t1:e,x:530,y:1000,w:720,cls:'noshadow',z:52,enter:'up',din:.4,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,
   html:cardH(`<div style="font:800 36px/1.2 P;color:${C.txt};margin-bottom:18px">MahaRERA कडच्या तक्रारी</div><div style="position:relative;height:70px;border-radius:14px;background:${C.slL};overflow:hidden"><div class="b" style="position:absolute;left:0;top:0;bottom:0;background:${C.bad}"></div><div class="v" style="position:absolute;left:24px;top:14px;font:900 44px/1 P;color:#fff"></div></div><div style="display:flex;justify-content:space-between;font:700 33px/1.3 P;margin-top:14px"><span style="color:${C.bad}">RERA आधी सुरू झालेले projects</span><span style="color:${C.sl}">नंतरचे</span></div>`,'28px 34px'),
   draw:(tt,lt,oo)=>{const p=E.out(clamp((tt-tEk)/.7))*.79;oo.el.querySelector('.b').style.width=(p*100)+'%';oo.el.querySelector('.v').textContent=p>.05?Math.round(p*100)+'%':''}});
 IMPACT(tEk+.7,.55);
 PILLX(L(tVi),e,540,1600,'MahaRERA आकडे · सप्टेंबर 2025',C.th,{fs:36});
}

// ============ 10 · जादू नाही, पण एक दार (S10 - S11) ============
{const t=S[10],e=S[11]-.05,tAd=Q('अडकतात'),tPh=Q('फरक'),tDa=Q('दार'),tUg=Q('उघडं');
 TITLE(L(t),e,470,[[L(t),`पण RERA म्हणजे ${hl('जादू नाही',C.bad)}`],[L(tAd),`Projects ${hl('आजही अडकतात',C.bad)}`],[L(tPh),`फरक एवढाच…`],[L(Q('तुमच्यासाठी')),`तुमच्यासाठी ${hl('एक दार',C.ok)} उघडं`]],{fs:58});
 MODEL(t-.05,e,tt=>plotBase(CX,CY,PA,PB)+skel(CX,GY,150,75,230,{tarp:true,t:tt}));
 const door=`<svg viewBox="0 0 200 300" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="200" height="300" rx="10" fill="${C.ok}"/><rect x="18" y="18" width="164" height="282" fill="#FFF4C2"/><rect x="18" y="18" width="164" height="282" fill="url(#lg)"/><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFF9DB"/><stop offset="1" stop-color="#FDE68A"/></linearGradient></defs><g class="lf"><rect x="18" y="18" width="164" height="282" fill="#2F7A4F"/><circle cx="160" cy="160" r="9" fill="${C.yel}"/></g></svg>`;
 A({t0:L(tPh),t1:e,x:780,y:1060,w:170,cls:'noshadow',z:58,enter:'pop',din:.4,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:door,
   draw:(tt,lt,oo)=>{const p=E.out(clamp((tt-tDa)/.6));oo.el.querySelector('.lf').setAttribute('transform',`translate(18 0) scale(${1-.82*p} 1) translate(-18 0)`)}});
 PART({type:'sparks',t0:tDa,t1:tDa+.4,n:24,x:780,y:1060,speed:380,color:'#FDE68A',life:1.4});
 sfx(tDa,'chime',.3);
 PILLX(L(tUg),e,540,1600,'MahaRERA कडे तक्रार करता येते',C.ok,{fs:40});
}

// ============ 11 · तपासा: MahaRERA नंबर / QR (S11 - S12) ============
{const t=S[11],e=S[12]-.05,tJa=Q('जाहिरातीवरचा'),tQR=Q('QR'),tWe=Q('website'),tNo=Q('नोंदणी',tWe),tTr=Q('ताब्याची'),tBa=Q('बांधकाम किती'),tSa=Q('सगळं तिथे');
 TITLE(L(t),e,470,[[L(t),`Flat घेण्याआधी ${hl('एक काम',C.th)}`],[L(tJa),`${hl('MahaRERA नंबर',C.ok)} तपासा`],[L(tQR),`नंबर किंवा ${hl('QR code',C.ok)}`],[L(tSa),`सगळं ${hl('तिथे दिसतं',C.ok)}`]],{fs:58});
 const row=(c,txt)=>`<div class="${c}" style="display:flex;align-items:center;gap:14px;font:800 34px/1.1 P;color:${C.txt};padding:14px 6px;border-bottom:2px solid ${C.slL};opacity:0"><span style="width:46px;flex:0 0 46px">${tick()}</span>${txt}</div>`;
 const qr=(()=>{const R=rnd(9);let s='';for(let y=0;y<9;y++)for(let x=0;x<9;x++){const f=(x<3&&y<3)||(x>5&&y<3)||(x<3&&y>5);if(f?((x%6===0||x%6===2||y%6===0||y%6===2)||(x%6===1&&y%6===1)):R()<.5)s+=`<rect x="${x*20}" y="${y*20}" width="20" height="20" fill="${C.txt}"/>`}return `<svg viewBox="0 0 180 180" width="160">${s}</svg>`})();
 A({t0:L(t)+.1,t1:e,x:540,y:1040,w:520,cls:'noshadow',z:40,enter:'rise',din:.5,sfx:'whoosh',sfxv:.15,float:.15,exit:'fade',dout:.2,
   html:`<div style="background:${C.slD};border-radius:56px;padding:22px;box-shadow:0 30px 50px rgba(36,73,63,.25)"><div style="background:#fff;border-radius:38px;overflow:hidden;height:760px;position:relative">
    <div style="background:${C.th};color:#fff;font:800 40px/1 P;padding:34px 0 26px;text-align:center">MahaRERA</div>
    <div class="qa" style="position:relative;margin:26px auto 6px;width:180px;height:180px;opacity:0">${qr}<div class="sc" style="position:absolute;left:-10px;right:-10px;height:6px;background:${C.ok};box-shadow:0 0 14px ${C.ok}"></div></div>
    <div style="padding:6px 28px">${row('r1','नोंदणी ✓')}${row('r2','ताब्याची तारीख')}${row('r3','बांधकाम किती %')}</div></div></div>`,
   draw:(tt,lt,oo)=>{const q=oo.el.querySelector('.qa');q.style.opacity=clamp((tt-L(tQR))/.3);oo.el.querySelector('.sc').style.top=(Math.abs(((tt-tQR)*1.6)%2-1)*176)+'px';
     [['r1',tNo],['r2',tTr],['r3',tBa]].forEach(([c,tc])=>{const p=clamp((tt-L(tc))/.3);const el=oo.el.querySelector('.'+c);el.style.opacity=p;el.style.transform=`translateX(${(1-E.out(p))*-40}px)`})}});
 [tNo,tTr,tBa].forEach(x=>sfx(L(x),'pop',.35));
 sfx(tQR,'sparkle',.25);
}

// ============ CTA (S12 - END) ============
{const t=S[12],tMi=Q('मित्राला'),tPa=Q('पाठवा',t),tAa=Q('आमच्या',t),tFo=Q('फॉलो',t);
 TITLE(L(t),END+1,470,[[L(t),`हा video ${hl('मित्राला')} पाठवा`],[L(tAa),`अशा माहितीसाठी ${hl('फॉलो',C.th)} करा`]],{fs:58});
 ICON(L(t)+.05,L(tAa),300,1050,220,phoneSVG,{enter:'left',din:.4,sfx:'whoosh',sfxv:.15,z:38,float:.2,exit:'fade',dout:.2});
 ICON(L(tMi),L(tAa),770,1060,170,buyerSVG('मित्र'),{enter:'right',din:.4,sfx:'',z:36,float:.15,exit:'fade',dout:.2});
 ARROW({t0:L(tPa),t1:L(tAa),d:'M420 990 Q560 880 690 980',color:C.ok,sw:10,head:true,z:44,sfxv:.15});
 A({t0:L(tAa),t1:END+1,x:540,y:960,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(36,73,63,.18)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(tAa)+.2,END+1,tFo,{y:1380,col:C.th});
 A({t0:L(tAa)+.3,t1:END+1,x:540,y:1640,w:960,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#fff;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt};box-shadow:0 8px 18px rgba(36,73,63,.12)">RERA Act 2016 (कलम 3, 4, 13, 14, 18) · MahaRERA नियम 2017 (नियम 18)<br>MahaRERA आकडे: डिसेंबर 2025 / सप्टेंबर 2025 · माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
