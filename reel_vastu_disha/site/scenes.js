const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// Vastu disha (2 min) - "Sunlit sample flat": white + warm sun, palette #5 Royal Sunshine (royal blue + sun yellow + light blue)
// green = right direction, red = wrong / not here. Champagne #A8977F only for chrome. Two stacked trays: "बदलत नाही" (blue) / "तुम्ही ठरवा" (yellow).
const C={blue:'#1747C9',blueD:'#0F348F',blueL:'#DCE6FF',sun:'#FFD23F',sunD:'#E0A800',sunL:'#FFF3C4',sky:'#7FD1FF',txt:'#0B1A3A',
  th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',ok:'#16A34A',bad:'#DC2626',badL:'#FEE2E2',wood:'#B7835A',woodD:'#8B5E3C',skin:'#E8B98F'};
const B=s=>`<span style="color:${C.blue}">${s}</span>`,Y=s=>`<span style="color:${C.sunD}">${s}</span>`,R=s=>`<span style="color:${C.bad}">${s}</span>`,G=s=>`<span style="color:${C.ok}">${s}</span>`;

// ---------- ambient: sun glow from the East breathing, slow rays, tick rings in corners ----------
let END_=99;
function drawAmb(c,t){
  c.save();
  const br=.85+.15*Math.sin(t*.7);
  const g=c.createRadialGradient(1120,880,0,1120,880,900);g.addColorStop(0,`rgba(255,210,63,${.22*br})`);g.addColorStop(1,'rgba(255,210,63,0)');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  c.translate(1120,880);c.rotate(t*.05);
  for(let i=0;i<14;i++){c.rotate(Math.PI*2/14);c.beginPath();c.moveTo(0,0);c.lineTo(900,-40);c.lineTo(900,40);c.closePath();c.fillStyle='rgba(255,214,90,.035)';c.fill()}
  c.setTransform(1,0,0,1,0,0);
  for(const [x,y,r,d] of [[90,1760,70,1],[990,420,56,-1]]){c.save();c.translate(x,y);c.rotate(t*.25*d);c.strokeStyle='rgba(23,71,201,.12)';c.lineWidth=3;
    c.beginPath();c.arc(0,0,r,0,7);c.stroke();for(let k=0;k<12;k++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(r-10,0);c.lineTo(r,0);c.stroke()}c.restore()}
  const v=c.createRadialGradient(540,960,640,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(11,26,58,.05)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
  c.restore()}

// ---------- drawn objects ----------
const SH='filter:drop-shadow(0 14px 16px rgba(11,26,58,.16))';
const fig=(x,y,col,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="20" fill="${col}"/><path d="M-30 30 v-40 a30 30 0 0 1 60 0 v40z" fill="${col}"/></g>`;
const tick=(col=C.ok)=>`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${col}"/><path d="M28 52 l15 15 l30 -32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross=`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${C.bad}"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const strike=`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="130" fill="none" stroke="${C.bad}" stroke-width="20"/><path d="M58 242 L242 58" stroke="${C.bad}" stroke-width="20" stroke-linecap="round"/></svg>`;
// top-view 2BHK plan (600 x 600), main door gap on the north wall, right side
const planSVG=`<svg viewBox="0 0 600 600" width="100%" style="overflow:visible;filter:drop-shadow(0 20px 24px rgba(11,26,58,.12))">
 <rect x="0" y="0" width="600" height="600" rx="10" fill="rgba(255,255,255,.92)"/>
 <path d="M380 0 H10 a10 10 0 0 0 -10 10 V590 a10 10 0 0 0 10 10 H590 a10 10 0 0 0 10 -10 V10 a10 10 0 0 0 -10 -10 H470" fill="none" stroke="${C.blue}" stroke-width="14"/>
 <path d="M220 0 V170 M0 230 H170 M220 260 V600 M220 400 H600 M420 260 V400 M330 260 H600" fill="none" stroke="${C.blue}" stroke-width="8" opacity=".55"/>
 <path d="M380 0 a90 90 0 0 1 -6 90" fill="none" stroke="${C.sunD}" stroke-width="5" stroke-dasharray="8 8"/>
 ${[[110,110,'Bed 2'],[420,150,'Hall'],[110,420,'Bed 1'],[420,500,'Kitchen'],[520,330,'WC']].map(([x,y,l])=>`<text x="${x}" y="${y}" font-family="P" font-weight="700" font-size="22" text-anchor="middle" fill="${C.blue}" opacity=".35">${l}</text>`).join('')}</svg>`;
const IK={
 door:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="14" y="4" width="36" height="56" rx="3" fill="${c}"/><rect x="20" y="10" width="24" height="18" rx="2" fill="#fff" opacity=".5"/><circle cx="42" cy="36" r="3.5" fill="${C.sun}"/></svg>`,
 flame:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M32 4 C40 18 52 24 50 40 C48 54 38 60 32 60 C26 60 14 54 14 40 C14 30 22 26 24 16 C28 24 30 26 32 28 C34 20 32 12 32 4z" fill="${c}"/><path d="M32 34 C36 40 40 44 38 50 C36 56 28 56 26 50 C25 45 29 42 32 34z" fill="${C.sun}"/></svg>`,
 wc:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="10" y="6" width="22" height="22" rx="4" fill="${c}"/><path d="M8 30 H56 C56 44 46 50 34 50 V58 H22 V50 C14 48 8 42 8 30z" fill="${c}"/></svg>`,
 mandir:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M32 2 L46 22 H18z" fill="${c}"/><rect x="16" y="22" width="32" height="32" rx="2" fill="${c}"/><path d="M26 54 V38 a6 6 0 0 1 12 0 V54z" fill="${C.sun}"/><rect x="10" y="54" width="44" height="7" rx="2" fill="${c}"/><circle cx="32" cy="10" r="3" fill="${C.sun}"/></svg>`,
 bed:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="6" y="14" width="52" height="40" rx="6" fill="${c}"/><rect x="12" y="18" width="40" height="10" rx="4" fill="#fff" opacity=".85"/><rect x="6" y="34" width="52" height="20" rx="4" fill="#fff" opacity=".35"/></svg>`,
 desk:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="4" y="26" width="56" height="7" rx="2" fill="${c}"/><rect x="8" y="33" width="5" height="25" fill="${c}"/><rect x="51" y="33" width="5" height="25" fill="${c}"/><rect x="18" y="10" width="22" height="16" rx="2" fill="${c}" opacity=".6"/><circle cx="48" cy="18" r="6" fill="${C.sun}"/></svg>`,
 locker:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="8" y="4" width="48" height="56" rx="5" fill="${c}"/><circle cx="32" cy="30" r="10" fill="#fff" opacity=".9"/><circle cx="32" cy="30" r="4" fill="${C.sun}"/><rect x="44" y="26" width="5" height="10" rx="2" fill="#fff"/></svg>`,
 fridge:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="14" y="2" width="36" height="60" rx="5" fill="${c}"/><rect x="14" y="24" width="36" height="3" fill="#fff"/><rect x="42" y="8" width="3" height="10" rx="1" fill="#fff"/><rect x="42" y="32" width="3" height="14" rx="1" fill="#fff"/></svg>`,
 mirror:c=>`<svg viewBox="0 0 64 64" width="100%"><ellipse cx="32" cy="28" rx="18" ry="24" fill="${c}"/><ellipse cx="32" cy="28" rx="12" ry="18" fill="${C.sky}"/><path d="M26 18 l8 -6" stroke="#fff" stroke-width="3"/><rect x="22" y="52" width="20" height="8" rx="2" fill="${c}"/></svg>`,
 key:c=>`<svg viewBox="0 0 64 64" width="100%"><circle cx="20" cy="32" r="14" fill="none" stroke="${c}" stroke-width="7"/><path d="M34 32 H60 M50 32 V42 M58 32 V40" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`,
 doc:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M12 4 H40 L52 16 V60 H12z" fill="#fff" stroke="${c}" stroke-width="4"/><path d="M20 26 H44 M20 36 H44 M20 46 H36" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`,
 crane:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="10" y="20" width="26" height="40" rx="2" fill="${c}"/>${[0,1,2].map(r=>`<rect x="15" y="${26+r*11}" width="6" height="6" fill="#fff"/><rect x="25" y="${26+r*11}" width="6" height="6" fill="#fff"/>`).join('')}<path d="M44 60 V8 H62 M44 8 H34" stroke="${C.sunD}" stroke-width="4"/></svg>`,
};
const phoneComp=`<svg viewBox="0 0 160 280" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="160" height="280" rx="26" fill="${C.txt}"/><rect x="10" y="22" width="140" height="236" rx="14" fill="#fff"/>
 <circle cx="80" cy="140" r="58" fill="${C.blueL}" stroke="${C.blue}" stroke-width="5"/><text x="80" y="98" font-family="P" font-weight="800" font-size="18" text-anchor="middle" fill="${C.bad}">N</text>
 <g class="nd"><path d="M80 92 L90 140 L80 150 L70 140z" fill="${C.bad}"/><path d="M80 188 L90 140 L80 130 L70 140z" fill="${C.blue}"/></g><circle cx="80" cy="140" r="6" fill="${C.txt}"/></svg>`;
const bldgSVG=`<svg viewBox="0 0 300 420" width="100%" style="overflow:visible;${SH}"><rect x="40" y="40" width="220" height="380" rx="8" fill="#fff" stroke="${C.blue}" stroke-width="7"/>
 ${[...Array(7)].map((_,f)=>[0,1,2].map(k=>`<rect x="${64+k*64}" y="${62+f*46}" width="44" height="28" rx="3" fill="${C.blueL}"/>`).join('')).join('')}<rect x="126" y="372" width="48" height="48" rx="3" fill="${C.sun}"/></svg>`;
const youtubeCard=`<div style="display:flex;align-items:center;gap:18px;background:#fff;border-radius:22px;padding:18px 26px;box-shadow:0 16px 34px rgba(11,26,58,.16)"><svg viewBox="0 0 80 56" width="88"><rect width="80" height="56" rx="14" fill="#FF0000"/><path d="M32 16 L54 28 L32 40z" fill="#fff"/></svg><div style="font:800 34px/1.15 P;color:${C.txt};white-space:nowrap">पूर्ण video<br><span style="color:${C.bad}">YouTube</span> वर</div></div>`;
const saveIc=`<svg viewBox="0 0 64 64" width="100%" style="${SH}"><path d="M14 4 H50 a4 4 0 0 1 4 4 V60 L32 46 L10 60 V8 a4 4 0 0 1 4 -4z" fill="${C.sun}" stroke="${C.sunD}" stroke-width="3"/></svg>`;

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('चला compass'),Q('म्हणजे एका'),Q('पण आधी flat'),Q('Mobile मधलं'),Q('आता बदलता'),Q('आणि ज्या'),Q('एक देवघर'),Q('म्हणजे flat बघताना'),Q('हा video')];
const END=Math.max(Q('फॉलो करा')+2.8,98.9);window.END=END;END_=END;S.push(END);
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.02*p})`});
PART({type:'dust',t0:0,t1:END,n:34,life:8,color:'#f1dca0'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||58}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-blue',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:.3,exit:'fade',dout:.25},o));
const hud=()=>document.getElementById('hud');
{const st=document.createElement('style');st.textContent=`.p-blue{background:${C.blue};color:#fff;box-shadow:0 12px 26px rgba(23,71,201,.25)}.p-sun{background:${C.sun};color:${C.txt};box-shadow:0 12px 26px rgba(224,168,0,.3)}.p-ok{background:${C.ok};color:#fff;box-shadow:0 12px 26px rgba(22,163,74,.25)}
 .tray{height:170px;border-radius:28px;display:flex;align-items:center;padding:0 22px;box-sizing:border-box;background:rgba(255,255,255,.9);box-shadow:0 16px 34px rgba(11,26,58,.12)}
 .tray .lb{flex:0 0 230px;font:800 32px/1.1 P;border-radius:18px;padding:16px 14px 12px;text-align:center}`;document.head.appendChild(st)}
// compass sweep transition: a cream dial wipes clockwise, then unwipes
function CSWEEP(t){A({parent:hud(),t0:t-.42,t1:t+.45,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div class="cw" style="height:1920px;background:radial-gradient(circle at 50% 46%,#FFFDF3 0%,#FFF3C4 60%,#FFE89A 100%)"><svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0"><g transform="translate(540 880)" stroke="${C.blue}" stroke-width="6" opacity=".35">${[...Array(36)].map((_,i)=>`<line x1="0" y1="-300" x2="0" y2="${i%9?-280:-250}" transform="rotate(${i*10})"/>`).join('')}</g></svg></div>`,
  draw:(tt,lt,oo)=>{const p=lt/.87;const a=p<.5?E.inout(p/.5)*360:360;const b=p<.5?0:E.inout((p-.5)/.5)*360;const el=oo.el.querySelector('.cw');
    el.style.webkitMaskImage=`conic-gradient(from 0deg at 50% 46%, transparent ${b}deg, #000 ${b}deg, #000 ${a}deg, transparent ${a}deg)`}});
 sfx(t-.4,'swoosh',.6);sfx(t,'thud',.3);punch(t,.035)}
for(const s of [S[4],S[5],S[7],S[9]])CSWEEP(s);

// ---------- HUD ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(11,26,58,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'Flat वास्तु'],[S[3],'दिशा'],[S[5],'🔒 बदलत नाही'],[S[6],'✋ तुम्ही ठरवा'],[S[8],'सार']];
A({parent:hud(),t0:.6,t1:S[9],x:800,y:300,w:400,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});

// ---------- plan world (S4 - S9): plan, direction letters; positions of the 8 directions ----------
const PX=540,PY=880,PS=600,OF=210;
const D={N:[0,-1],NE:[1,-1],E:[1,0],SE:[1,1],S:[0,1],SW:[-1,1],W:[-1,0],NW:[-1,-1],C:[0,0]};
const P=k=>[PX+D[k][0]*OF,PY+D[k][1]*OF];
A({t0:S[4]-.05,t1:Q('अशाच')-.1,x:PX,y:PY,w:PS,cls:'noshadow',html:planSVG,z:20,enter:'zoom',din:.5,float:0,exit:'fade',dout:.3,
  moves:[{t:L(S[9]),dur:.6,y:760,s:.82}]});
[['N',PX,PY-PS/2-38],['S',PX,PY+PS/2+38],['E',PX+PS/2+40,PY],['W',PX-PS/2-40,PY]].forEach(([l,x,y])=>A({t0:S[4]+.2,t1:S[9],x,y,w:70,cls:'chipw',z:22,enter:'pop',din:.35,sfx:'',float:0,exit:'fade',dout:.2,
  html:`<div style="width:62px;height:62px;border-radius:50%;background:${l==='N'?C.bad:C.blue};color:#fff;font:800 32px/66px P;text-align:center;margin:0 auto">${l}</div>`}));
// zone glow on the plan
const ZONE=(t0,t1,k,col)=>{const [x,y]=P(k);return A({t0,t1,x,y,w:220,cls:'noshadow',z:24,enter:'pop',din:.35,sfx:'',float:0,exit:'fade',dout:.25,
  html:`<div style="width:220px;height:220px;border-radius:30px;background:${col};opacity:.32"></div>`,fn:(t,lt)=>({s:1+.04*Math.sin(lt*4)})})};

// ---------- trays (S5 - END): top "बदलत नाही" (blue), bottom "तुम्ही ठरवा" (yellow), same size ----------
const TY1=1335,TY2=1540;
const trayHTML=(lab,col,bg,fg)=>`<div class="tray" style="box-shadow:0 16px 34px rgba(11,26,58,.12),inset 0 0 0 4px ${col}"><div class="lb" style="background:${bg};color:${fg}">${lab}</div></div>`;
const tray1=A({t0:L(Q('कोणत्या गोष्टी कधीच')),t1:END+1,x:540,y:TY1,w:980,cls:'noshadow',z:30,enter:'left',din:.5,sfx:'whoosh',float:0,html:trayHTML('🔒 बदलत नाही',C.blue,C.blue,'#fff'),
  fn:(t)=>{const a=L(S[8]),b=L(Q('बाकी घरात'));return t>a&&t<b?{s:1+.03*Math.sin((t-a)*6)}:null},moves:[{t:L(S[9]),dur:.6,y:1330}]});
const tray2=A({t0:L(Q('आणि कोणत्या तुम्ही')),t1:END+1,x:540,y:TY2,w:980,cls:'noshadow',z:30,enter:'right',din:.5,sfx:'whoosh',float:0,html:trayHTML('✋ तुम्ही ठरवा',C.sunD,C.sun,C.txt),
  fn:(t)=>{const a=L(S[6]),b=L(S[7]);return t>a&&t<b?{s:1+.03*Math.sin((t-a)*6)}:null},moves:[{t:L(S[9]),dur:.6,y:1540}]});
// item that appears on its plan zone, then flies into its tray slot
const SLOT1=[400,580,760],SLOT2=[380,530,680,830];
const ITEM=(t0,tFly,k,ic,col,tray,slot,o={})=>{const [x,y]=P(k);const tx=tray===1?SLOT1[slot]:SLOT2[slot],ty=tray===1?TY1:TY2;
  return A(Object.assign({t0,t1:END+1,x,y,w:120,cls:'noshadow',z:46,enter:'pop',din:.45,sfx:'pop',sfxv:.5,float:.2,html:`<div style="width:120px;height:120px;border-radius:30px;background:#fff;box-shadow:0 12px 26px rgba(11,26,58,.18);display:flex;align-items:center;justify-content:center"><div style="width:84px">${IK[ic](col)}</div></div>`,
   moves:[{t:tFly,dur:.65,x:tx,y:ty,s:.95,ease:'inout'}]},o))};
const FLY=(t)=>sfx(t+.1,'swoosh',.45);

// ============ HOOK (0 - S1): full-vastu flat is rare; what to check? ============
{const tS=Q('शहरात'),tM=Q('मग flat बघताना'),e=S[1]-.05;
 TITLE(0,e,470,[[0,`पूर्ण ${B('वास्तुप्रमाणे')} flat?`],[L(tS),`शहरात ${R('क्वचितच')} मिळतो`],[L(tM),`मग ${B('नेमकं काय')} बघायचं?`]],{din:.3,fs:62});
 ICON(.05,e,540,1060,420,bldgSVG,{enter:'rise',din:.6,sfx:'whoosh',z:30,float:.1});
 // red crosses blink on random flats (not every flat fits vastu)
 [[440,800],[640,890],[440,980],[640,1130],[540,1220]].forEach(([x,y],i)=>ICON(L(tS)+i*.12,e,x,y,70,cross,{enter:'stamp',din:.25,sfx:i?'':'stamp',sfxv:.5,z:34,float:0}));
 ICON(L(tM),e,820,1380,150,`<svg viewBox="0 0 100 150" width="100%">${fig(50,120,C.blue,1.2)}<circle cx="78" cy="28" r="22" fill="${C.sun}"/><text x="78" y="38" font-family="P" font-weight="900" font-size="30" text-anchor="middle" fill="${C.txt}">?</text></svg>`,{enter:'right',din:.5,sfx:'whoosh',z:40});
}

// ============ PROMISE (S1 - S2): walk with a compass; what never changes vs what you can change ============
{const t0=S[1],tK=Q('कोणत्या गोष्टी कधीच'),tT=Q('आणि कोणत्या तुम्ही'),e=S[2]-.05;
 TITLE(L(t0),e,470,[[L(t0),`चला, ${B('sample flat')} मध्ये फेरी`],[L(tK),`${B('कधीच बदलत नाही')} ते`],[L(tT),`आणि ${Y('तुम्ही बदलू शकता')} ते`]]);
 ICON(L(t0),e,540,900,300,`<svg viewBox="0 0 200 300" width="100%" style="overflow:visible;${SH}"><rect x="20" y="10" width="160" height="280" rx="8" fill="${C.wood}" stroke="${C.woodD}" stroke-width="8"/><circle cx="150" cy="160" r="10" fill="${C.sun}"/><rect x="50" y="40" width="100" height="80" rx="6" fill="#fff" opacity=".4"/></svg>`,
   {enter:'zoom',din:.5,sfx:'whoosh',z:30,float:.1,fn:(t,lt)=>lt>1?{ry:-50*E.inout(clamp((lt-1)/.8))}:null});
 ICON(L(t0)+.6,e,770,1060,160,phoneComp,{enter:'up',din:.45,sfx:'pop',z:40,float:.2,draw:(t,lt,oo)=>{oo.el.querySelector('.nd').setAttribute('transform',`rotate(${Math.sin(lt*3)*25*Math.exp(-lt*.3)} 80 140)`)}});
}

// ============ RESULT (S2 - S3): a good flat won't slip away over one direction ============
{const t0=S[2],e=S[3]-.05;
 TITLE(L(t0),e,470,[[L(t0),`चांगला flat, ${G('हातचा जाणार नाही')}`]],{fs:56});
 ICON(L(t0),e,540,960,300,`<div style="width:300px">${IK.key(C.sunD)}</div>`,{enter:'spin',din:.6,sfx:'whoosh',z:40,float:.3});
 ICON(L(t0)+.6,e,700,840,110,tick(),{enter:'pop',din:.35,sfx:'pop',z:45,float:0});
}

// ============ OPEN LOOP 1 (S3 - S4): how to find the direction? ============
{const t0=S[3],e=S[4]-.05;
 TITLE(L(t0),e,470,[[L(t0),`Flat ची ${B('दिशा')} कशी ओळखायची?`]],{fs:58});
 ICON(L(t0),e,540,1000,260,phoneComp,{enter:'zoom',din:.45,sfx:'pop',z:40,float:.2,draw:(t,lt,oo)=>{oo.el.querySelector('.nd').setAttribute('transform',`rotate(${Math.sin(lt*5)*60} 80 140)`)}});
}

// ============ VALUE 1 (S4 - S5): compass at centre, away from metal, look out of the main door ============
{const t0=S[4],tC=Q('Flat च्या मध्यभागी'),tF=Q('fridge'),tD=Q('Main door मधून'),tT=Q('ती तुमच्या'),e=S[5]-.05;
 TITLE(L(t0),e,470,[[L(t0),`Mobile मधलं ${B('compass')}`],[L(tC),`Flat च्या ${B('मध्यभागी')}`],[L(tF),`Fridge, कपाटापासून ${R('दूर')}`],[L(tD),`Main door मधून ${B('बाहेर')}`],[L(tT),`तीच flat ची ${Y('दिशा')}`]]);
 ICON(L(t0)+.2,e,PX,PY,130,phoneComp,{enter:'drop',din:.7,sfx:'thud',z:48,float:0,draw:(t,lt,oo)=>{const n=t<L(tD)?Math.sin(lt*4)*30*Math.exp(-lt*.4):lerp(0,0,1);oo.el.querySelector('.nd').setAttribute('transform',`rotate(${n} 80 140)`)}});
 [[IK.fridge(C.blueD),330,700],[IK.locker('#64748B'),750,1060]].forEach(([s,x,y],i)=>{ICON(L(tF)+i*.15,e,x,y,90,s,{enter:'pop',din:.35,sfx:i?'':'pop',z:44,float:0});ICON(L(tF)+.35+i*.15,e,x+30,y-36,56,cross,{enter:'stamp',din:.25,sfx:i?'':'stamp',sfxv:.5,z:46,float:0})});
 ARROW({t0:L(tD),t1:e,d:`M${PX} ${PY-40} Q ${PX+60} ${PY-200} 425 ${PY-PS/2-90}`,color:C.sunD,sw:10,head:true,z:47,sfxv:.4});
 PILL2(L(tT),e,PX,PY+PS/2+110,'Main door मधून बाहेर = flat ची दिशा','p-sun',{w:900,st:'font-size:34px'});
}

// ============ VALUE: 3 things that never change (S5 - S6) ============
{const t0=S[5],tD=Q('पहिली main'),tG=Q('उत्तर पूर्व'),tSo=Q('south facing'),tJ=Q('दाराची नेमकी'),tK=Q('दुसरी किचन'),tA=Q('आग्नेय'),tNW=Q('नाहीतर वायव्य'),
  tW=Q('तिसरी toilet'),tWc=Q('ईशान्य कोपऱ्यात किंवा'),tKa=Q('कारण toilet'),e=S[6]-.05;
 TITLE(L(t0),e,470,[[L(t0),`${B('बदलता न येणाऱ्या')} 3 गोष्टी`],[L(tD),`1. ${B('Main door')}`],[L(tG),`उत्तर, पूर्व, ${G('ईशान्य')} शुभ`],[L(tSo),`South facing = वाईट? ${R('गैरसमज')}`],[L(tJ),`दाराची ${B('नेमकी जागा')} महत्त्वाची`],
   [L(tK),`2. ${B('किचन')}`],[L(tA),`${G('आग्नेय')} (south-east)`],[L(tNW),`नाहीतर ${Y('वायव्य')} (north-west)`],[L(tW),`3. ${B('Toilet')}`],[L(tWc),`ईशान्य / मध्यभागी ${R('नको')}`],[L(tKa),`Toilet ${R('हलवता येत नाही')}`]],{fs:54});
 // main door: N / E / NE zones green, south stamp
 ['N','E','NE'].forEach((k,i)=>ZONE(L(tG)+i*.2,L(tJ)+.6,k,C.ok));
 ITEM(L(tD),L(tJ)+.5,'N','door',C.blue,1,0,{x:425,y:PY-PS/2+10});FLY(L(tJ)+.5);
 ICON(L(tSo),L(tJ)+.2,P('S')[0],P('S')[1],300,`<div style="display:inline-block;transform:rotate(-8deg);border:7px solid ${C.bad};border-radius:16px;padding:12px 20px 6px;font:900 54px/1 P;color:${C.bad};background:rgba(255,255,255,.9)">गैरसमज</div>`,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.7,z:50,float:0});
 ARROW({t0:L(tJ),t1:L(tJ)+1.6,d:`M330 ${PY-PS/2-100} H 395`,color:C.sunD,sw:9,head:true,z:47,sfxv:.3});
 // kitchen: SE green, NW yellow alternative
 ZONE(L(tA),L(tNW)+1.4,'SE',C.ok);ZONE(L(tNW),L(tNW)+1.4,'NW',C.sun);
 ITEM(L(tK),L(tNW)+1.3,'SE','flame','#EA580C',1,1);FLY(L(tNW)+1.3);
 // toilet: NE + centre red, then into the tray with a padlock click
 ZONE(L(tWc),L(tKa)+.8,'NE',C.bad);ZONE(L(tWc)+.2,L(tKa)+.8,'C',C.bad);
 ITEM(L(tW),L(tKa)+.7,'W','wc','#0EA5E9',1,2);FLY(L(tKa)+.7);sfx(L(tKa)+1.3,'click',.6);
}

// ============ OPEN LOOP 2 (S6 - S7): what you decide yourself ============
{const t0=S[6],e=S[7]-.05;
 TITLE(L(t0),e,470,[[L(t0),`आणि जे ${Y('तुम्ही स्वतः')} ठरवता?`]],{fs:58});
}

// ============ VALUE: 4 things you decide (S7 - S8) ============
{const t0=S[7],tPu=Q('पूजा करताना'),tBr=Q('बेडरूममध्ये किंवा'),tB=Q('दोन बेड'),tH=Q('झोपताना डोकं'),tNo=Q('उत्तरेकडे नको'),tMi=Q('आणि bed'),
  tSt=Q('तीन study'),tWall=Q('पाठीमागे भिंत'),tL=Q('चार पैशांचं'),tDa=Q('दार उत्तरेकडे'),e=S[8]-.05;
 TITLE(L(t0),e,470,[[L(t0),`1. ${Y('देवघर')}: ${G('ईशान्य')}`],[L(tPu),`पूजा: तोंड ${B('पूर्व / उत्तर')}`],[L(tBr),`बेडरूम, toilet भिंत: ${R('नको')}`],
   [L(tB),`2. ${Y('बेड')}: ${G('नैऋत्य')}`],[L(tH),`डोकं ${G('दक्षिण / पूर्व')}`],[L(tNo),`उत्तरेकडे ${R('नको')}`],[L(tMi),`Bed समोर आरसा ${R('नको')}`],
   [L(tSt),`3. ${Y('Study')}: तोंड ${B('पूर्व / उत्तर')}`],[L(tWall),`पाठीमागे ${B('भिंत')}`],[L(tL),`4. ${Y('पैशांचं कपाट')}: ${G('नैऋत्य')}`],[L(tDa),`दार ${B('उत्तरेकडे')} उघडणारं`]],{fs:54});
 // devghar NE, face E / N
 ZONE(L(t0),L(tB)-.2,'NE',C.ok);
 ITEM(L(t0)+.1,L(tB)-.3,'NE','mandir',C.sunD,2,0);FLY(L(tB)-.3);
 ARROW({t0:L(tPu),t1:L(tBr),d:`M${P('NE')[0]-70} ${P('NE')[1]+10} h -90`,color:C.blue,sw:8,head:true,z:47,sfxv:.3});
 ICON(L(tBr),L(tB)-.3,P('SW')[0],P('SW')[1],90,cross,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.5,z:48,float:0});
 ICON(L(tBr)+.3,L(tB)-.3,P('E')[0]-20,P('E')[1]+40,90,cross,{enter:'stamp',din:.25,sfx:'',z:48,float:0});
 // bed SW; head S / E green, N red; mirror crossed
 ZONE(L(tB),L(tSt)-.2,'SW',C.ok);
 ITEM(L(tB)+.1,L(tSt)-.3,'SW','bed','#7C3AED'.replace('#7C3AED',C.blue),2,1);FLY(L(tSt)-.3);
 ARROW({t0:L(tH),t1:L(tSt)-.2,d:`M${P('SW')[0]} ${P('SW')[1]+60} v 70`,color:C.ok,sw:9,head:true,z:47,sfxv:.3});
 ARROW({t0:L(tH)+.3,t1:L(tSt)-.2,d:`M${P('SW')[0]+60} ${P('SW')[1]} h 70`,color:C.ok,sw:9,head:true,z:47,sfx:''});
 ARROW({t0:L(tNo),t1:L(tSt)-.2,d:`M${P('SW')[0]} ${P('SW')[1]-60} v -70`,color:C.bad,sw:9,head:true,z:47,sfx:''});
 ICON(L(tNo)+.1,L(tSt)-.2,P('SW')[0]+40,P('SW')[1]-150,60,cross,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.4,z:48,float:0});
 ICON(L(tMi),L(tSt)-.2,P('S')[0]+40,P('S')[1]-20,90,IK.mirror(C.blueD),{enter:'pop',din:.35,sfx:'pop',z:46,float:0});
 ICON(L(tMi)+.35,L(tSt)-.2,P('S')[0]+70,P('S')[1]-50,56,cross,{enter:'stamp',din:.25,sfx:'',z:48,float:0});
 // study: desk at E, facing East, wall behind
 ITEM(L(tSt)+.1,L(tL)-.3,'NW','desk',C.blue,2,2);FLY(L(tL)-.3);
 ARROW({t0:L(tSt)+.5,t1:L(tL)-.2,d:`M${P('NW')[0]+70} ${P('NW')[1]} h 90`,color:C.ok,sw:8,head:true,z:47,sfxv:.3});
 A({t0:L(tWall),t1:L(tL)-.2,x:P('NW')[0]-80,y:P('NW')[1],w:20,cls:'noshadow',z:47,enter:'pop',din:.3,sfx:'pop',float:0,html:`<div style="width:16px;height:150px;border-radius:8px;background:${C.blueD}"></div>`});
 // money cupboard SW wall, door opens North
 ZONE(L(tL),e,'SW',C.ok);
 ITEM(L(tL)+.1,L(tDa)+1,'SW','locker','#64748B',2,3);FLY(L(tDa)+1);
 ARROW({t0:L(tDa),t1:L(tDa)+1.1,d:`M${P('SW')[0]} ${P('SW')[1]-70} v -80`,color:C.ok,sw:9,head:true,z:47,sfxv:.3});
}

// ============ TAKEAWAY (S8 - S9): only check the 3; the rest you fix; papers + quality ============
{const t0=S[8],tBa=Q('बाकी घरात'),tV=Q('आणि वास्तुइतकंच'),e=S[9]-.05;
 TITLE(L(t0),e,470,[[L(t0),`Flat बघताना: फक्त ${B('ही 3')}`],[L(tBa),`बाकी, ${Y('तुम्ही')} ठीक करा`],[L(tV),`आणि ${G('कागदपत्रं + बांधकाम')}`]],{fs:56});
 ICON(L(t0)+.2,L(tBa),980,TY1-70,90,tick(C.blue),{enter:'pop',din:.35,sfx:'pop',z:60,float:0});
 ICON(L(tBa)+.1,L(tV),980,TY2-70,90,tick(C.sunD),{enter:'pop',din:.35,sfx:'pop',z:60,float:0});
 A({t0:L(tV),t1:e,x:540,y:880,w:760,cls:'noshadow',z:62,enter:'zoom',din:.45,sfx:'whoosh',float:.15,
   html:`<div class="glass" style="padding:30px 36px;background:rgba(255,255,255,.96)"><div style="display:flex;gap:30px;justify-content:center;align-items:center">${[['doc','कागदपत्रं'],['crane','बांधकामाचा दर्जा']].map(([k,l])=>`<div style="text-align:center"><div style="width:120px;margin:0 auto">${IK[k](C.blue)}</div><div style="font:800 34px/1.2 P;color:${C.txt};margin-top:8px">${l}</div><div style="width:60px;margin:8px auto 0">${tick()}</div></div>`).join('')}</div></div>`});
}

// ============ CTA (S9 - END): cheat sheet, save, YouTube, follow ============
{const t=S[9],tY=Q('पूर्ण detail'),tA=Q('अशाच');
 TITLE(L(t),tA-.1,470,[[L(t),`हा video ${Y('save')} करा`],[L(tY),`पूर्ण detail, ${R('YouTube')} वर`]],{fs:58});
 ICON(L(t)+.2,tA-.1,940,640,110,saveIc,{enter:'drop',din:.6,sfx:'pop',z:60,float:0});
 A({t0:L(tY),t1:tA-.1,x:540,y:1760,w:520,cls:'noshadow',z:60,enter:'up',din:.45,sfx:'whoosh',float:.2,html:youtubeCard});
 TITLE(L(tA),END+1,470,[[L(tA),`अशाच ${B('माहितीसाठी')}`]],{fs:56});
 A({t0:L(tA),t1:END+1,x:540,y:760,w:380,cls:'noshadow',z:70,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:30px;padding:30px 36px;box-shadow:0 24px 50px rgba(11,26,58,.2)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(tA)+.2,END+1,Q('फॉलो'),{y:1740,col:C.blue});
 A({t0:L(tA)+.3,t1:END+1,x:540,y:1060,w:900,cls:'chipw',z:70,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#FFF8E1;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">माहितीसाठी · वास्तु ही श्रद्धा / परंपरा</div>`});
}

// one sound per beat
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2,clock:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
