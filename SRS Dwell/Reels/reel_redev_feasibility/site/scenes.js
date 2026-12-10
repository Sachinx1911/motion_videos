// Feasibility report (redev series #5) - look: architect's model studio (user 7 Dec 2026: "video unique banvaycha").
// Pale sage cutting mat + daylight spot; hero = foam-board plot model in iso view: road, old CIDCO building, FSI slabs, then a tower
// whose coloured bands are the feasibility split: navy rehab, amber sale (incentive), green society share, grey CIDCO share.
// Orange outline only marks the plot. Transitions: turntable spin (stage rotateY) + foam-board slide.
const C={tc:'#2B4FA8',tcD:'#1E3A8A',tcL:'#DCE5FB',sl:'#475569',slD:'#27272A',slL:'#DDE3EC',sand:'#F1F4F8',or:'#FACC15',orD:'#CA8A04',txt:'#22302A',
  th:'#2F5D50',thD:'#24493F',thL:'#DCE9E3',ok:'#16A34A',okL:'#DCFCE7',bad:'#EF4444',badL:'#FEE2E2',yel:'#FACC15',yelD:'#CA8A04',skin:'#E8B98F',coat:'#22262B',
  inc:'#F59E0B',incL:'#FEF3C7',cid:'#64748B',cidL:'#E2E8F0',road:'#4B5563',plot:'#F97316'};
let END_=122;
function drawAmb(c,t){c.save();const br=.85+.15*Math.sin(t*.8);
  const g=c.createRadialGradient(540,-120,0,540,-120,1500);g.addColorStop(0,`rgba(255,250,235,${.55*br})`);g.addColorStop(1,'rgba(255,250,235,0)');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  const v=c.createRadialGradient(540,960,650,540,960,1300);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(36,73,63,.07)');c.fillStyle=v;c.fillRect(0,0,1080,1920);c.restore()}
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const SH='filter:drop-shadow(0 16px 18px rgba(47,72,88,.18))';
const fig=(x,y,col,s=1,arms='down')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="20" fill="${col}"/><path d="M-30 30 v-40 a30 30 0 0 1 60 0 v40z" fill="${col}"/>${arms==='up'?`<path d="M-26 -18 l-22 -48 M26 -18 l22 -48" stroke="${col}" stroke-width="12" stroke-linecap="round"/>`:''}</g>`;
const builderSVG=`<svg viewBox="0 0 200 330" width="100%" style="overflow:visible;${SH}">
 <rect x="62" y="230" width="28" height="90" rx="12" fill="${C.slD}"/><rect x="110" y="230" width="28" height="90" rx="12" fill="${C.slD}"/>
 <path d="M40 240 v-90 a60 60 0 0 1 120 0 v90z" fill="${C.sl}"/><path d="M84 102 l16 18 l16 -18z" fill="#fff"/><path d="M100 118 l-8 50 l8 12 l8 -12z" fill="${C.or}"/>
 <circle cx="100" cy="66" r="36" fill="${C.skin}"/><path d="M60 62 a40 40 0 0 1 80 0z" fill="${C.yel}"/><rect x="52" y="58" width="96" height="12" rx="6" fill="${C.yelD}"/>
 <circle cx="88" cy="74" r="4" fill="${C.txt}"/><circle cx="112" cy="74" r="4" fill="${C.txt}"/><path d="M88 88 q12 9 24 0" fill="none" stroke="${C.txt}" stroke-width="4" stroke-linecap="round"/>
 <rect x="60" y="190" width="80" height="22" rx="6" fill="#fff"/><text x="100" y="207" font-family="P" font-weight="800" font-size="16" text-anchor="middle" fill="${C.orD}">BUILDER</text></svg>`;
const strike=`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="130" fill="none" stroke="${C.bad}" stroke-width="22"/><path d="M58 242 L242 58" stroke="${C.bad}" stroke-width="22" stroke-linecap="round"/></svg>`;
const tick=(col=C.ok)=>`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${col}"/><path d="M28 52 l15 15 l30 -32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const qTag=`<svg viewBox="0 0 120 160" width="100%" style="overflow:visible;${SH}"><path d="M60 0 v30" stroke="${C.sl}" stroke-width="4"/><rect x="10" y="30" width="100" height="120" rx="16" fill="${C.tc}"/><text x="60" y="122" font-family="P" font-weight="900" font-size="92" text-anchor="middle" fill="#fff">?</text></svg>`;
const phoneSVG=`<svg viewBox="0 0 160 290" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="160" height="290" rx="26" fill="${C.sl}"/><rect x="10" y="24" width="140" height="244" rx="12" fill="#fff"/><rect x="62" y="10" width="36" height="6" rx="3" fill="#516b7c"/>
 <rect x="22" y="40" width="116" height="140" rx="10" fill="${C.tcL}"/><path d="M66 82 l34 28 l-34 28z" fill="${C.tc}"/><rect x="22" y="196" width="116" height="48" rx="24" fill="${C.ok}"/><text x="80" y="228" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="#fff">Share ➤</text></svg>`;
const tableSVG=`<svg viewBox="0 0 340 260" width="100%" style="overflow:visible;${SH}"><path d="M10 130 h320 l-22 32 h-276z" fill="#B98A5E"/><rect x="44" y="162" width="14" height="90" fill="#8B5E3C"/><rect x="282" y="162" width="14" height="90" fill="#8B5E3C"/>
 ${fig(90,120,C.sl,.9)}${fig(170,114,C.tcD,.95)}${fig(250,120,C.sl,.9)}<rect x="110" y="20" width="120" height="40" rx="10" fill="#fff" stroke="${C.th}" stroke-width="3"/><text x="170" y="48" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.sl}">COMMITTEE</text></svg>`;

// ---------- iso model helpers (svg coords: viewBox 0 0 1080 1100, item centred at screen y 1080 -> screenY = svgY + 530) ----------
const SY=y=>y+530;
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);const r=Math.round(((n>>16)&255)*k),g=Math.round(((n>>8)&255)*k),b=Math.round((n&255)*k);return `rgb(${r},${g},${b})`};
const P=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
// box with bottom-diamond centre (cx,cy), half width a, half depth b, height h
function box(cx,cy,a,b,h,col,o={}){if(h<=0.2&&!o.flat)return '';const op=o.op===undefined?1:o.op,st=o.st?`stroke="${o.st}" stroke-width="${o.sw||3}" stroke-linejoin="round" ${o.dash?`stroke-dasharray="${o.dash}"`:''}`:'';
  const L=[[cx-a,cy],[cx,cy+b],[cx,cy+b-h],[cx-a,cy-h]],R=[[cx,cy+b],[cx+a,cy],[cx+a,cy-h],[cx,cy+b-h]],T=[[cx,cy-b-h],[cx+a,cy-h],[cx,cy+b-h],[cx-a,cy-h]];
  const f=o.fill===false;
  return `<g opacity="${op}"><polygon points="${P(L)}" fill="${f?'none':shade(col,o.kl||.86)}" ${st}/><polygon points="${P(R)}" fill="${f?'none':shade(col,o.kr||.72)}" ${st}/><polygon points="${P(T)}" fill="${f?'none':col}" ${st}/></g>`}
const CX=540,CY=720,PA=320,PB=160,PT=22,GY=CY-PT; // plot
const TA=180,TB=90,K=.19; // tower footprint, px per sq m
const BANDS=[['reh',1000,C.tc],['inc',800,C.inc],['soc',480,C.ok],['cid',720,C.cid]];
const zOf=i=>BANDS.slice(0,i).reduce((s,b)=>s+b[1]*K,0);
const bandMidY=i=>SY(GY-(zOf(i)+BANDS[i][1]*K/2));

function buildScenes(){
const L=t=>t-.12;
// sections: 0 hook · 1 promise · 2 FSI · 3 your FSI · 4 example · 5 rehab · 6 incentive · 7 leftover FSI · 8 3 questions · 9 caution · 10 next part · 11 CTA
const S=[0,Q('याचं उत्तर'),Q('आधी FSI'),Q('मग तुमच्या building'),Q('आता उदाहरण'),Q('पहिला भाग'),Q('दुसरा भाग'),Q('पण इथे एक'),Q('म्हणून builder ची'),Q('प्रत्यक्ष आकडे'),Q('पुढच्या भागात'),Q('तोपर्यंत')];
const END=Q('करा',S[11])+2.6;window.END=END;END_=END;S.push(END);
const hud=()=>document.getElementById('hud');

// ---------- transitions: turntable spin (stage rotateY + blur) and foam-board slide ----------
const TURNS=[S[2],S[4],S[8],S[10]];
HOOKS.push(t=>{let ry=0,bl=0;
  for(const w of TURNS){const d=t-w;if(d>-.3&&d<0){const q=E.inout((d+.3)/.3);ry=80*q;bl=18*q}else if(d>=0&&d<.3){const q=1-E.out(d/.3);ry=-80*q;bl=18*q}}
  let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));
  const st=document.getElementById('stage');st.style.transform=`perspective(1800px) rotateY(${ry}deg) scale(${1+.02*p})`;st.style.filter=bl>.3?`blur(${bl}px)`:''});
for(const w of TURNS){sfx(w-.25,'swoosh',.15)}
function BOARD(t){A({parent:hud(),t0:t-.42,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:#FFFFFF;background-image:linear-gradient(rgba(47,93,80,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(47,93,80,.10) 2px,transparent 2px);background-size:60px 60px;border-top:14px solid ${C.thL};box-shadow:0 -30px 60px rgba(36,73,63,.25)"></div>`,
  fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42))/.38)):1;const b=tt<t+.06?0:E.inout(clamp((tt-(t+.06))/.42));return {dy:(1-a)*1950-b*1950}}});
  sfx(t-.4,'swoosh',.15)}
for(const s of [S[3],S[9],S[11]])BOARD(s);
PART({type:'dust',t0:0,t1:END,n:26,life:8,color:'#cfe0d6'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||60}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.35,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const hl=(s,c=C.tc)=>`<span style="color:${c}">${s}</span>`;
const PILLX=(t0,t1,x,y,txt,bg,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1000,cls:'chipw',html:`<span style="display:inline-block;background:${bg};color:${o.fg||'#fff'};font:800 ${o.fs||42}px/1 P;padding:20px 36px 16px;border-radius:999px;white-space:nowrap;box-shadow:0 12px 26px rgba(36,73,63,.22)">${txt}</span>`,enter:'pop',din:.35,sfx:'pop',sfxv:.35,z:55,float:.12,exit:'fade',dout:.2},o));
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div style="background:#fff;border-radius:24px;box-shadow:0 22px 44px rgba(36,73,63,.16),0 3px 10px rgba(36,73,63,.06);padding:${o.pad||'22px 30px'}">${inner}</div>`,enter:'up',din:.4,sfx:'pop',sfxv:.35,z:52,float:.12,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.4,sfx:'pop',sfxv:.35,z:42,float:.25,exit:'fade',dout:.25},o));
const bandTag=(col,name,val)=>`<div style="display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:12px 18px 9px;box-shadow:0 10px 22px rgba(36,73,63,.16);white-space:nowrap"><span style="width:26px;height:26px;border-radius:7px;background:${col};flex:0 0 26px"></span><span style="font:700 28px/1.1 P;color:${C.txt}">${name}</span><span style="margin-left:auto;font:800 30px/1 P;color:${col}">${val}</span></div>`;
const LBL=(t0,t1,x,y,html,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||330,cls:'noshadow',html,enter:'left',din:.35,sfx:'pop',sfxv:.3,z:60,float:0,exit:'fade',dout:.2},o));
// sounds: soft pop .35 on labels, swoosh .15 on cuts, impact only on 4 reveals
const IMPACT=(t,a=.55)=>{sfx(t,'impact',a);punch(t,.035)};

// ---------- HUD: logo chip, section chip, ruler progress ----------
A({parent:hud(),t0:-.2,t1:S[11],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(36,73,63,.14)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'Feasibility · भाग 5'],[S[2],'1 · FSI'],[S[3],'2 · तुमचा FSI'],[S[4],'3 · उदाहरण'],[S[7],'4 · उरलेला FSI'],[S[8],'3 प्रश्न'],[S[9],'सावधान'],[S[10],'पुढचा भाग']];
A({parent:hud(),t0:.6,t1:S[11],x:790,y:300,w:440,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:${C.th};color:#fff;font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;box-shadow:0 8px 18px rgba(36,73,63,.22)">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[11],x:540,y:232,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,
  html:`<div style="position:relative;height:22px;border-radius:6px;background:#fff;box-shadow:0 4px 10px rgba(36,73,63,.12);overflow:hidden"><div class="pr" style="position:absolute;left:0;top:0;bottom:0;background:${C.thL}"></div><div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,${C.th} 0 2px,transparent 2px 18px);-webkit-mask:linear-gradient(180deg,#000 45%,transparent 45%)"></div><div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,${C.th} 0 3px,transparent 3px 90px)"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[11])*100+'%'}});

// ---------- the model (hook -> leftover FSI) ----------
const tRoad=Q('रुंदी'),tNau=Q('रस्ता नऊ'),tAr=Q('अरुंद'),tPlotA=Q('Plot चा आकार'),tCidco=Q('CIDCO ने'),tWin0=Q('वीस flats'),tWin1=Q('प्रत्येकी');
const tSlab1=Q('किती पट'),tFsi3=Q('FSI तीन',S[2]),tHook=Q('खरं किती');
const tReh0=Q('पस्तीस',S[5]),tReh1=Q('जास्त',S[5])+.3,tInc0=Q('incentive',S[6]),tInc1=Q('sale',S[6])+.6,tRest=Q('उरतो'),tSplit=Q('society आणि CIDCO'),tSocL=Q('त्यात society');
const tEnd=S[8];
const roadW=t=>KF(t,[[tRoad-.01,.26],[tNau-.05,.26],[tNau+.35,.16],[tAr-.05,.16],[tAr+.35,.09],[S[4]-.05,.09],[S[4]+.4,.26]]);
const slabZ=(i,t)=>{const t0=i===0?tSlab1:tFsi3+(i-1)*.28;const p=clamp((t-t0)/.55);return {z:70+i*95+(1-E.bounce(p))*520,op:clamp((t-t0)/.15)*clamp((S[3]-.1-t)/.3)}};
const oldOp=t=>Math.min(clamp((S[2]-t)/.25)+clamp((t-tCidco)/.35),1)*clamp((S[5]+.6-t)/.45);
const oldH=t=>230*(t<tCidco||t<S[2]?1:E.back(clamp((t-tCidco)/.5)))*(t>S[5]?1-E.inout(clamp((t-S[5])/.6)):1);
function model(t){let s='';
  const r=roadW(t);
  // road (ground level, along the front-right edge) + dashed centre line
  s+=`<polygon points="${P([[CX,CY+PB],[CX+PA,CY],[CX+PA+r*PA,CY+r*PB],[CX+r*PA,CY+PB+r*PB]])}" fill="${C.road}"/>`;
  s+=`<line x1="${CX+r*PA/2}" y1="${CY+PB+r*PB/2}" x2="${CX+PA+r*PA/2}" y2="${CY+r*PB/2}" stroke="#fff" stroke-width="4" stroke-dasharray="18 16" opacity=".85"/>`;
  // plot board, orange outline marks the plot area while it is talked about
  const mk=clamp((t-tPlotA)/.3)*clamp((S[4]+1.5-t)/.5)+clamp((t-S[4])/.3)*clamp((Q('Building मध्ये')-t)/.4);
  s+=box(CX,CY,PA,PB,PT,'#FFFFFF',{kl:.9,kr:.8});
  if(mk>0)s+=`<polygon points="${P([[CX,GY-PB],[CX+PA,GY],[CX,GY+PB],[CX-PA,GY]])}" fill="rgba(249,115,22,${.10*mk})" stroke="${C.plot}" stroke-width="7" stroke-dasharray="26 14" opacity="${mk}"/>`;
  // old CIDCO building with 20 windows (5 floors x 2 per face)
  const oo=oldOp(t),oh=oldH(t);
  if(oo>0&&oh>2){const a=150,b=75;s+=`<g opacity="${oo}">`+box(CX,GY,a,b,oh,'#F4EFE6',{kl:.93,kr:.82,st:'#B9AE9C',sw:2});
    let k=0;for(let f=0;f<5;f++)for(let side=0;side<2;side++)for(let w=0;w<2;w++){const u0=.18+w*.4,v0=26+f*42;if(v0+26>oh){k++;continue}
      const lit=t>tWin0&&t<S[5]+.2&&(t-tWin0)>k*(tWin1-tWin0)/20;const col=lit?'#FDE68A':'#9FB4C8';
      const pt=(u,v)=>side===0?[CX-a+u*a,GY+u*b-v]:[CX+u*a,GY+b-u*b-v];
      s+=`<polygon points="${P([pt(u0,v0),pt(u0+.22,v0),pt(u0+.22,v0+26),pt(u0,v0+26)])}" fill="${col}"/>`;k++}
    s+='</g>';}
  // hook: dashed "?" volume above the old building
  const hq=clamp((t-tHook)/.6)*clamp((S[1]-t)/.3);
  if(hq>0)s+=box(CX,GY-230,150,75,260*E.out(hq),'#FFFFFF',{fill:false,st:C.tc,sw:4,dash:'14 10',op:.55+.35*Math.sin(t*6)});
  // FSI slabs (each = whole plot)
  if(t>S[2]-.1&&t<S[3]+.2){for(let i=0;i<3;i++){const z=slabZ(i,t);if(z.op<=0)continue;
    s+=box(CX,GY-z.z,PA,PB,28,'#9EC5F8',{op:.85*z.op,st:'#5B8FD6',sw:2});
    s+=`<text x="${CX}" y="${GY-z.z-28+34}" font-family="P" font-weight="900" font-size="96" text-anchor="middle" fill="${C.tcD}" opacity="${z.op}" transform="translate(${CX} ${GY-z.z-16}) scale(1 .55) translate(${-CX} ${-(GY-z.z-16)})">${i+1}</text>`}}
  // tower: ghost outline of total FSI, then coloured bands
  if(t>S[5]){const g=clamp((t-S[5]-.3)/.5);const tot=3000*K;
    const hs=[1000*K*E.out(clamp((t-tReh0)/(tReh1-tReh0))),800*K*E.out(clamp((t-tInc0)/(tInc1-tInc0)))];
    let z=0;hs.forEach((h,i)=>{s+=box(CX,GY-z,TA,TB,h,BANDS[i][2],{});z+=h});
    // leftover: pulsing yellow dashed block, then split into society (green) + CIDCO (grey)
    const rest=1200*K,rp=clamp((t-tRest)/.5),sp=clamp((t-tSplit)/.6);
    if(rp>0&&sp<1){s+=box(CX,GY-z,TA,TB,rest*E.out(rp),'#FDE68A',{op:(.55+.3*Math.sin(t*5))*(1-sp),st:C.yelD,sw:3,dash:'12 8'})}
    if(sp>0){const gap=Math.sin(sp*Math.PI)*24;s+=box(CX,GY-z,TA,TB,480*K,C.ok,{op:sp});s+=box(CX,GY-z-480*K-gap,TA,TB,720*K,C.cid,{op:sp})}
    if(g>0)s+=box(CX,GY,TA,TB,tot,'#FFFFFF',{fill:false,st:C.th,sw:3,dash:'12 9',op:.75*g});
    // laser line across the leftover at the split
    const lz=clamp((t-tSplit+.1)/.5);if(lz>0&&lz<1){const yy=GY-z-480*K;s+=`<line x1="${CX-TA-40}" y1="${yy}" x2="${CX+TA+40}" y2="${yy}" stroke="${C.bad}" stroke-width="5" opacity="${Math.sin(lz*Math.PI)}"/>`}}
  return `<svg viewBox="0 0 1080 1100" width="1080" height="1100" style="overflow:visible;filter:drop-shadow(0 26px 24px rgba(36,73,63,.18))">${s}</svg>`}
A({t0:0,t1:tEnd,x:540,y:1080,w:1080,cls:'noshadow',z:30,enter:'rise',din:.6,sfx:'',float:0,exit:'fade',dout:.25,html:'',
  fn:(t)=>({dx:KF(t,[[0,90],[S[1]-.2,90],[S[1]+.2,0]]),o:Math.min(1,clamp((S[1]+.05-t)/.25)+clamp((t-S[2]+.05)/.25))}),
  draw:(t,lt,oo)=>{oo.inner.innerHTML=model(t)}});

// ============ HOOK (0 - S1): builder offers +35%; but how much can your plot really take? ============
{const tP=Q('पस्तीस'),tPan=Q('पण तुमच्या plot'),e=S[1]-.05;
 TITLE(0,e,470,[[0,`Builder: ${hl('35% जास्त area')} देतो`],[L(tPan),`पण plot वर ${hl('खरं किती')} बांधता येतं?`]],{din:.3,fs:58});
 ICON(.1,e,170,1220,210,builderSVG,{enter:'left',din:.5,sfx:'whoosh',sfxv:.15,z:46,float:.15});
 A({t0:L(tP),t1:e,x:250,y:950,w:330,cls:'chipw',z:48,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,html:`<div style="display:inline-block;background:#fff;border:5px solid ${C.inc};border-radius:28px;padding:16px 24px 12px;font:800 40px/1.1 P;color:#B45309;box-shadow:0 12px 26px rgba(36,73,63,.16)">+35% area!</div>`});
 ICON(L(tHook)+.2,e,630,600,110,qTag,{enter:'down',din:.45,z:44,float:0,fn:(t,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
 PILLX(L(Q('माहीत आहे')),e,540,1600,'तुम्हाला माहीत आहे?',C.tc,{fs:40});
 IMPACT(L(tHook)+.25,.45);
}

// ============ PROMISE (S1 - S2): the answer = feasibility report; FSI, rehab, sale; one Navi Mumbai example ============
{const t=S[1],e=S[2]-.05,tNm=Q('नवी मुंबईच्या'),tF=Q('FSI',t),tR=Q('rehab area',t),tS=Q('sale area',t);
 TITLE(L(t),e,470,[[L(t),`उत्तर: ${hl('Feasibility report')}`],[L(tNm),`नवी मुंबईचं ${hl('एक उदाहरण',C.th)}`]],{fs:58});
 const rep=`<svg viewBox="0 0 320 400" width="100%" style="overflow:visible;filter:drop-shadow(0 24px 22px rgba(36,73,63,.22))"><rect x="18" y="18" width="300" height="380" rx="18" fill="${C.thL}"/><rect x="0" y="0" width="300" height="380" rx="18" fill="#fff"/><rect x="0" y="0" width="300" height="104" rx="18" fill="${C.th}"/><rect x="0" y="80" width="300" height="24" fill="${C.th}"/>
  <text x="150" y="46" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">FEASIBILITY</text><text x="150" y="80" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">REPORT</text>
  ${[0,1,2,3].map(i=>`<rect x="34" y="${136+i*56}" width="${[232,180,210,140][i]}" height="18" rx="9" fill="${C.slL}"/>`).join('')}<path d="M206 300 l70 0 l0 60 l-70 0z" fill="none"/><g transform="translate(200 290)">${[0,1,2].map(i=>`<rect x="${i*26}" y="${60-[24,44,64][i]}" width="18" height="${[24,44,64][i]}" rx="4" fill="${[C.tc,C.inc,C.ok][i]}"/>`).join('')}</g></svg>`;
 ICON(L(t),e,540,960,330,rep,{enter:'flip',din:.5,sfx:'whoosh',sfxv:.15,z:40,float:.2});
 [[tF,'FSI',C.th,250],[tR,'Rehab area',C.tc,540],[tS,'Sale area',C.inc,850]].forEach(([tt,s,c,x])=>PILLX(L(tt),e,x,1450,s,c,{w:330,fs:34}));
 ICON(L(tNm),e,820,760,90,`<svg viewBox="0 0 100 140" width="100%" style="overflow:visible;filter:drop-shadow(0 10px 10px rgba(36,73,63,.25))"><path d="M50 136 C20 90 6 70 6 48 a44 44 0 0 1 88 0 c0 22 -14 42 -44 88z" fill="${C.bad}"/><circle cx="50" cy="46" r="18" fill="#fff"/></svg>`,{enter:'drop',din:.6,z:46,float:0});
}

// ============ 1 · FSI (S2 - S3): how many times the plot you may build; FSI 3 = 3 x plot ============
{const t=S[2],e=S[3]-.05,tK=Q('Plot च्या किती');
 TITLE(L(t),e,470,[[L(t),`${hl('FSI')} म्हणजे काय?`],[L(tK),`Plot च्या ${hl('किती पट')} बांधकाम`]],{fs:60});
 PILLX(L(tFsi3),e,540,1600,'FSI 3 = plot × 3 बांधकाम',C.tc,{fs:42});
 IMPACT(tFsi3+.56,.5);
}

// ============ 2 · your FSI (S3 - S4): CIDCO building 30+ yrs -> UDCPR 10.10.2; plot size + road width ============
{const t=S[3],e=S[4]-.05,tU=Q('UDCPR चा नियम'),tDo=Q('इथे दोन गोष्टी'),tHz=Q('Plot हजार'),t15=Q('पंधरा मीटर तर');
 TITLE(L(t),e,470,[[L(t),`तुमच्या building ला ${hl('FSI किती')}?`],[L(tCidco),`CIDCO ची, ${hl('30+ वर्षं')} जुनी`],[L(tDo),`ठरवतात: ${hl('plot',C.plot)} + ${hl('रस्ता',C.road)}`]],{fs:56});
 PILLX(L(tU),tHz-.1,540,1600,'UDCPR नियम 10.10.2',C.th,{fs:42});
 // plot size tag on the board, road width tag on the road (texts follow the voice)
 LBL(L(tPlotA)+.1,e,330,SY(GY+30),`<div style="text-align:center"><span style="display:inline-block;background:${C.plot};color:#fff;font:800 32px/1 P;padding:12px 18px 9px;border-radius:12px">1000 sq m</span></div>`,{w:240,enter:'pop'});
 A({t0:L(tRoad),t1:e,x:860,y:SY(CY+70),w:220,cls:'chipw',z:60,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:0,html:'',
   texts:[[L(tRoad),'15 m'],[L(tNau),'9 m'],[L(tAr),'< 9 m']].map(([tt,s])=>[tt,`<span style="display:inline-block;background:${C.road};color:#fff;font:800 34px/1 P;padding:12px 18px 9px;border-radius:12px;border:3px solid #fff">↔ ${s}</span>`])});
 const row=(a,b,c)=>`<div style="display:flex;align-items:center;gap:14px;font:700 34px/1.2 P;color:${C.txt};padding:8px 0"><span style="flex:0 0 330px">${a}</span><span style="color:${C.sl}">→</span><span style="margin-left:auto;font-weight:800;color:${c}">${b}</span></div>`;
 // rows appear on their own words (a card whose content grows)
 A({t0:L(tHz),t1:e,x:540,y:1590,w:760,cls:'noshadow',z:52,enter:'up',din:.4,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',texts:[[L(tHz),row('1000+ sq m · 15 m','FSI 3',C.tc)],[L(tNau),row('1000+ sq m · 15 m','FSI 3',C.tc)+row('1000+ sq m · 9 m','FSI 2',C.tc)],[L(tAr),row('1000+ sq m · 15 m','FSI 3',C.tc)+row('1000+ sq m · 9 m','FSI 2',C.tc)+row('9 m पेक्षा अरुंद','आणखी कमी',C.bad)]].map(([tt,h])=>[tt,`<div style="background:#fff;border-radius:24px;box-shadow:0 22px 44px rgba(36,73,63,.16);padding:14px 30px">${h}</div>`])});
 ICON(L(tCidco)+.3,tDo,800,640,170,`<div style="background:#fff;border:4px solid ${C.cid};border-radius:18px;padding:10px 14px 8px;font:800 30px/1.1 P;color:${C.txt};text-align:center;box-shadow:0 10px 22px rgba(36,73,63,.16)">CIDCO<br><span style="color:${C.bad}">30+ वर्षं</span></div>`,{enter:'pop',z:46});
}

// ============ 3 · example (S4 - S5): 1000 sq m plot, 15 m road, 20 flats x 400 sq ft -> 3,000 sq m ============
{const t=S[4],e=S[5]-.05,tB=Q('Building मध्ये'),t15=Q('पंधरा',t);
 TITLE(L(t),e,470,[[L(t),`उदाहरण: ${hl('1000 sq m',C.plot)} · ${hl('15 m',C.road)} रस्ता`],[L(tB),`${hl('20 flats')} × 400 sq ft`]],{fs:58});
 CARD(L(t15),e,540,1595,820,`<div style="text-align:center;font:800 44px/1.2 P;color:${C.txt}">FSI 3 → एकूण <span style="color:${C.tc}">3,000 sq m</span></div><div style="text-align:center;font:600 22px/1.4 P;color:${C.sl};margin-top:6px">* सोपा हिशोब: carpet = built-up धरलं</div>`);
 IMPACT(L(t15)+.3,.45);
}

// ============ 4 · rehab (S5 - S6): +35% -> 540 sq ft; a right, not a favour ============
{const t=S[5],e=S[6]-.05,tCh=Q('चारशेचे'),tCa=Q('चाळीस'),tU=Q('हा उपकार'),tH=Q('हक्क');
 TITLE(L(t),S[8]-.05,470,[[L(t),`भाग 1: ${hl('Rehab area')}`],[L(tU),`उपकार नाही, ${hl('हक्क',C.ok)}`],[L(S[6]),`भाग 2: ${hl('Incentive','#B45309')} = sale`],[L(Q('जमिनीच्या')),`Rehab च्या ${hl('70% ते 100%','#B45309')}`],
   [L(S[7]),`पण हे ${hl('बहुतेकांना माहीत नसतं',C.bad)}`],[L(tRest)-.3,`तरीही ${hl('FSI उरतो!',C.yelD)}`],[L(tSplit),`उरलेला: ${hl('society',C.ok)} + ${hl('CIDCO',C.cid)}`],[L(Q('कागदावर')),`प्रत्येक flat मागे ${hl('≈ 250 sq ft',C.ok)}`]],{fs:56});
 LBL(S[5]+.5,S[8]-.05,540,SY(GY-3000*K-TB-36),`<div style="text-align:center"><span style="display:inline-block;background:#fff;border:3px dashed ${C.th};color:${C.th};font:800 28px/1 P;padding:10px 16px 7px;border-radius:12px">एकूण 3,000 sq m</span></div>`,{w:300,enter:'fade'});
 LBL(L(tReh1-.3),S[8]-.05,880,bandMidY(0),bandTag(C.tc,'Rehab','1,000'));
 A({t0:L(tCh),t1:tH-.05,x:540,y:1595,w:780,cls:'noshadow',z:52,enter:'up',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.15,html:'',
   count:{t0:tCh,t1:tCa+.3,from:400,to:540,fmt:v=>`<div style="background:#fff;border-radius:24px;box-shadow:0 22px 44px rgba(36,73,63,.16);padding:20px 30px;text-align:center;font:800 48px/1.2 P;color:${C.txt}">400 → <span style="color:${C.tc}">${v} sq ft</span> <span style="font-size:34px;color:${C.ok}">(+35%)</span></div>`}});
 PILLX(L(tH),e,540,1595,'✓ नियमातला हक्क',C.ok,{fs:46,enter:'stamp',din:.35,sfx:''});
 IMPACT(L(tH)+.1,.5);
}

// ============ 5 · incentive (S6 - S7): builder's sale area pays for construction; 70-100% of rehab; say 80% ============
{const t=S[6],e=S[7]-.05,tJ=Q('ज्यातून'),tJm=Q('जमिनीच्या'),tAi=Q('ऐंशी');
 LBL(L(Q('sale',t)),S[8]-.05,880,bandMidY(1),'',{texts:[[L(Q('sale',t)),bandTag(C.inc,'Sale','?')],[L(tAi),bandTag(C.inc,'Sale','800')]]});
 PILLX(L(tJ),tJm-.1,540,1595,'Builder विकतो → बांधकाम खर्च',C.inc,{fs:40});
 A({t0:L(tJm),t1:e,x:540,y:1600,w:820,cls:'noshadow',z:52,enter:'up',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,
   html:`<div style="background:#fff;border-radius:24px;box-shadow:0 22px 44px rgba(36,73,63,.16);padding:26px 40px 20px"><div style="position:relative;height:16px;border-radius:8px;background:linear-gradient(90deg,${C.incL},${C.inc})"><div class="mk" style="position:absolute;top:-14px;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:${C.tc};border:6px solid #fff;box-shadow:0 6px 14px rgba(36,73,63,.3)"></div></div><div style="display:flex;justify-content:space-between;font:800 32px/1 P;color:${C.txt};margin-top:22px"><span>70%</span><span class="mv" style="color:${C.tc}"></span><span>100%</span></div></div>`,
   draw:(tt,lt,oo)=>{const p=KF(tt,[[tJm+.2,0],[Q('शंभर')+.2,1],[tAi-.1,1],[tAi+.4,1/3]]);oo.el.querySelector('.mk').style.left=(p*100)+'%';oo.el.querySelector('.mv').textContent=tt>tAi?'समजा 80%':''}});
}

// ============ 6 · leftover FSI (S7 - S8): ~1,200 left, shared society 40% (480) / CIDCO 60% (720); ≈250 sq ft per flat on paper ============
{const t=S[7],e=S[8]-.05,tB=Q('बाराशे'),tCm=Q('CIDCO मध्ये'),tKa=Q('कागदावर');
 const restMid=SY(GY-(1800*K+600*K));
 LBL(L(tB),tSplit,880,restMid,bandTag(C.yelD,'उरलेला','≈ 1,200'),{exit:'fade',dout:.15});
 LBL(L(tCm),e,880,bandMidY(3),bandTag(C.cid,'CIDCO 60%','720'));
 LBL(L(tSocL),e,880,bandMidY(2),bandTag(C.ok,'Society 40%','480'));
 PILLX(L(tKa),e,540,1600,'≈ 250 sq ft / flat (कागदावर)',C.ok,{fs:44,enter:'stamp',din:.35,sfx:''});
 IMPACT(L(tKa)+.1,.55);
 sfx(tSplit,'swoosh',.15);
}

// ============ 7 · three questions (S8 - S9) ============
{const t=S[8],e=S[9]-.05,qs=[[Q('आपला एकूण'),'आपला एकूण FSI किती?',C.tc],[Q('Rehab आणि sale'),'Rehab आणि sale area किती?',C.inc],[Q('आणि society चा',t),'Society चा उरलेला वाटा कुठे?',C.ok]];
 TITLE(L(t),e,470,[[L(t),`Offer आली की, ${hl('3 प्रश्न')}`]],{fs:60});
 qs.forEach(([tt,s,c],i)=>A({t0:L(tt),t1:e,x:540,y:860+i*230,w:900,cls:'noshadow',z:50,enter:'left',din:.35,sfx:'pop',sfxv:.35,float:.12,exit:'fade',dout:.2,
   html:`<div style="display:flex;align-items:center;gap:24px;background:#fff;border-radius:26px;padding:24px 30px;box-shadow:0 22px 44px rgba(36,73,63,.16)"><span style="flex:0 0 84px;height:84px;border-radius:50%;background:${c};color:#fff;font:900 46px/84px P;text-align:center">${i+1}</span><span style="font:800 42px/1.2 P;color:${C.txt}">${s}</span></div>`}));
 ICON(L(Q('कुठे गेला'))+.1,e,900,1430,110,qTag,{enter:'down',din:.4,z:56,float:0,fn:(tt,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
}

// ============ 8 · caution (S9 - S10): numbers change with land rate, premium, approvals; get it in writing from the PMC ============
{const t=S[9],e=S[10]-.05,tM=Q('म्हणून हा पूर्ण'),tLe=Q('लेखी');
 TITLE(L(t),e,470,[[L(t),`प्रत्यक्ष आकडे ${hl('बदलतात',C.bad)}`],[L(tM),`पूर्ण हिशोब ${hl('लेखी',C.ok)} मागा`]],{fs:60});
 [[Q('जमिनीचा दर'),'जमिनीचा दर'],[Q('premium'),'Premium'],[Q('मंजुरीवर'),'मंजुरी']].forEach(([tt,s],i)=>A({t0:L(tt),t1:tM-.05,x:540,y:820+i*190,w:640,cls:'noshadow',z:50,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.15,exit:'fade',dout:.2,
   html:`<div style="display:flex;align-items:center;gap:20px;background:#fff;border-radius:22px;padding:20px 28px;box-shadow:0 18px 36px rgba(36,73,63,.15)"><span style="font:900 40px/1 P;color:${C.bad}">⇅</span><span style="font:800 42px/1.1 P;color:${C.txt}">${s}</span></div>`}));
 const rep2=`<svg viewBox="0 0 320 400" width="100%" style="overflow:visible;filter:drop-shadow(0 24px 22px rgba(36,73,63,.22))"><rect x="0" y="0" width="300" height="380" rx="18" fill="#fff"/><rect x="0" y="0" width="300" height="104" rx="18" fill="${C.th}"/><rect x="0" y="80" width="300" height="24" fill="${C.th}"/><text x="150" y="46" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">FEASIBILITY</text><text x="150" y="80" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">REPORT</text>${['FSI · 3,000','Rehab · 1,000','Sale · 800','Society · 480'].map((l,i)=>`<text x="34" y="${160+i*52}" font-family="P" font-weight="700" font-size="26" fill="${[C.th,C.tc,'#B45309',C.ok][i]}">${l}</text>`).join('')}<text x="150" y="358" font-family="P" font-weight="700" font-size="20" text-anchor="middle" fill="${C.sl}">PMC</text></svg>`;
 ICON(L(tM),e,540,1010,330,rep2,{enter:'flip',din:.5,sfx:'whoosh',sfxv:.15,z:40,float:.2});
 PILLX(L(tLe),e,540,1440,'✓ लेखी',C.ok,{fs:48,w:400,enter:'stamp',din:.35,sfx:''});
 IMPACT(L(tLe)+.1,.5);
}

// ============ 9 · next part teaser (S10 - S11) ============
{const t=S[10],e=S[11]-.05,tN=Q('नेमका कसा');
 TITLE(L(t),e,470,[[L(t),`पुढच्या भागात`],[L(tN),`Report ${hl('कसा काढायचा?')}`]],{fs:60});
 const rep3=`<svg viewBox="0 0 320 400" width="100%" style="overflow:visible;filter:drop-shadow(0 24px 22px rgba(36,73,63,.22))"><rect x="0" y="0" width="300" height="380" rx="18" fill="#fff"/><rect x="0" y="0" width="300" height="104" rx="18" fill="${C.th}"/><rect x="0" y="80" width="300" height="24" fill="${C.th}"/><text x="150" y="46" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">FEASIBILITY</text><text x="150" y="80" font-family="P" font-weight="800" font-size="25" text-anchor="middle" fill="#fff">REPORT</text>${[1,2,3].map(i=>`<circle cx="52" cy="${128+i*60}" r="20" fill="${C.thL}"/><text x="52" y="${137+i*60}" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.th}">${i}</text><rect x="86" y="${120+i*60}" width="${[170,140,180][i-1]}" height="18" rx="9" fill="${C.slL}"/>`).join('')}</svg>`;
 ICON(L(t),e,540,1000,330,rep3,{enter:'rise',din:.5,sfx:'whoosh',sfxv:.15,z:40,float:.2});
 ICON(L(tN),e,770,780,120,qTag,{enter:'down',din:.4,z:46,float:0,fn:(tt,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
 PILLX(L(Q('काढायचा')),e,540,1460,'Step by step',C.th,{fs:40});
}

// ============ CTA (S11 - END) ============
{const t=S[11],tPa=Q('पाठवा',t),tPu=Q('पुढचा भाग',t),tAm=Q('आमच्या',t);
 TITLE(L(t),END+1,470,[[L(t),`हा video ${hl('committee')} ला पाठवा`],[L(tPu),`पुढचा भाग ${hl('चुकवू नका',C.th)}`]],{fs:58});
 ICON(L(t)+.05,L(tPu),300,1100,220,phoneSVG,{enter:'left',din:.4,sfx:'whoosh',sfxv:.15,z:38,float:.2,exit:'fade',dout:.2});
 ICON(L(Q('committee',t)),L(tPu),770,1110,340,tableSVG,{enter:'right',din:.4,sfx:'',z:36,float:.15,exit:'fade',dout:.2});
 ARROW({t0:L(tPa),t1:L(tPu),d:'M420 1040 Q540 930 640 1020',color:C.ok,sw:10,head:true,z:44,sfxv:.15});
 A({t0:L(tPu),t1:END+1,x:540,y:960,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(36,73,63,.18)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(tAm),END+1,Q('फॉलो',t),{y:1380,col:C.th});
 A({t0:L(tAm)+.2,t1:END+1,x:540,y:1660,w:960,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#fff;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt};box-shadow:0 8px 18px rgba(36,73,63,.12)">UDCPR 2020 नियम 10.10.2 (CIDCO ने बांधलेल्या इमारती) · उदाहरण सोप्या हिशोबासाठी<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
