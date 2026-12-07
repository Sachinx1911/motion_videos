// Feasibility report कसा काढायचा? (redev series #5b). Look (user 7 Dec 2026): white page + light grey square grid fading at the edges,
// cream index cards with brass pins, one "हिशोब sheet" (graph paper) that fills row by row. Navy section chips, no brown.
// Colours by meaning: navy members, amber builder sale, green surplus / ok, slate CIDCO, red warning + "समजा" tags; orange dashed only marks the plot.
// Transitions: tear-off (a paper sheet drops over and rips away upward) + pin-stab cards.
const C={nv:'#2B4FA8',nvD:'#1E3A8A',nvL:'#DCE5FB',am:'#F59E0B',amD:'#B45309',amL:'#FEF3C7',ok:'#16A34A',okL:'#DCFCE7',cid:'#64748B',cidL:'#E2E8F0',
  bad:'#EF4444',badL:'#FEE2E2',txt:'#1F2937',sub:'#6B7280',plot:'#F97316',road:'#4B5563',cream:'#FFFBEB',line:'#E5E7EB',skin:'#E8B98F',yel:'#FACC15',yelD:'#CA8A04'};
let END_=151;
function drawAmb(c,t){c.save();const g=c.createRadialGradient(540,-200,0,540,-200,1400);g.addColorStop(0,'rgba(255,253,245,.35)');g.addColorStop(1,'rgba(255,253,245,0)');c.fillStyle=g;c.fillRect(0,0,1080,1920);c.restore()}
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const SH='filter:drop-shadow(0 14px 16px rgba(31,41,55,.16))';
const PIN=`<span style="position:absolute;left:50%;top:-13px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3c4,#c9a227 60%,#7a5c10);box-shadow:0 3px 5px rgba(0,0,0,.35)"></span>`;
const TAGS=s=>`<span style="display:inline-block;background:${C.bad};color:#fff;font:800 20px/1 P;padding:6px 10px 4px;border-radius:8px;margin-left:10px;vertical-align:middle">${s}</span>`;
const hl=(s,c=C.nv)=>`<span style="color:${c}">${s}</span>`;
// iso helpers
const SY=y=>y+410;
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);return `rgb(${Math.round(((n>>16)&255)*k)},${Math.round(((n>>8)&255)*k)},${Math.round((n&255)*k)})`};
const P=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
function box(cx,cy,a,b,h,col,o={}){if(h<=0.2)return '';const op=o.op===undefined?1:o.op,st=o.st?`stroke="${o.st}" stroke-width="${o.sw||3}" stroke-linejoin="round" ${o.dash?`stroke-dasharray="${o.dash}"`:''}`:'';
  const L=[[cx-a,cy],[cx,cy+b],[cx,cy+b-h],[cx-a,cy-h]],R=[[cx,cy+b],[cx+a,cy],[cx+a,cy-h],[cx,cy+b-h]],T=[[cx,cy-b-h],[cx+a,cy-h],[cx,cy+b-h],[cx-a,cy-h]];const f=o.fill===false;
  return `<g opacity="${op}"><polygon points="${P(L)}" fill="${f?'none':shade(col,o.kl||.88)}" ${st}/><polygon points="${P(R)}" fill="${f?'none':shade(col,o.kr||.74)}" ${st}/><polygon points="${P(T)}" fill="${f?'none':col}" ${st}/></g>`}
const CX=540,CY=640,PA=300,PB=150,PT=22,GY=CY-PT,TA=170,TB=85,K=.11;

const buildingSVG=`<svg viewBox="0 0 260 300" width="100%" style="overflow:visible;${SH}"><rect x="40" y="40" width="180" height="250" rx="6" fill="#F4EFE6" stroke="#B9AE9C" stroke-width="4"/><rect x="30" y="28" width="200" height="20" rx="4" fill="#CBD5E1"/>
 ${[0,1,2,3,4].map(r=>[0,1,2].map(c=>`<rect x="${62+c*52}" y="${64+r*42}" width="34" height="26" rx="3" fill="#9FB4C8"/>`).join('')).join('')}<rect x="112" y="250" width="36" height="40" fill="#7C6A55"/></svg>`;
const offerSVG=`<svg viewBox="0 0 300 380" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="300" height="380" rx="14" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="0" y="0" width="300" height="70" rx="14" fill="${C.cid}"/><rect x="0" y="50" width="300" height="20" fill="${C.cid}"/>
 <text x="150" y="46" font-family="P" font-weight="800" font-size="28" text-anchor="middle" fill="#fff">BUILDER OFFER</text>${[0,1,2,3].map(i=>`<rect x="28" y="${100+i*44}" width="${[230,190,210,150][i]}" height="16" rx="8" fill="${C.line}"/>`).join('')}
 <text x="28" y="320" font-family="P" font-weight="800" font-size="26" fill="${C.txt}">सही:</text><path d="M96 322 h170" stroke="${C.txt}" stroke-width="3" stroke-dasharray="10 8"/></svg>`;
const penSVG=`<svg viewBox="0 0 60 200" width="100%" style="overflow:visible"><g transform="rotate(30 30 100)"><rect x="18" y="10" width="24" height="150" rx="10" fill="${C.nvD}"/><path d="M18 160 L30 196 L42 160z" fill="#E5C07B"/><rect x="18" y="10" width="24" height="26" rx="8" fill="${C.nv}"/></g></svg>`;
const handSVG=`<svg viewBox="0 0 120 150" width="100%" style="${SH}"><path d="M45 12c7 0 11 5 11 12v44h4V30c0-7 5-12 11-12s11 5 11 12v40h3V44c0-6 5-11 11-11s10 5 10 11v52c0 28-18 48-46 48-20 0-32-10-40-24L4 92c-3-6-1-12 5-14 5-2 10 0 13 4l12 16V24c0-7 4-12 11-12z" fill="${C.bad}" stroke="#fff" stroke-width="5"/></svg>`;
const bookSVG=(lbl)=>`<svg viewBox="0 0 320 400" width="100%" style="overflow:visible;${SH}"><rect x="16" y="16" width="300" height="380" rx="18" fill="${C.nvL}"/><rect x="0" y="0" width="300" height="380" rx="18" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="0" y="0" width="300" height="110" rx="18" fill="${C.nv}"/><rect x="0" y="86" width="300" height="24" fill="${C.nv}"/>
  <text x="150" y="48" font-family="P" font-weight="800" font-size="27" text-anchor="middle" fill="#fff">FEASIBILITY</text><text x="150" y="84" font-family="P" font-weight="800" font-size="27" text-anchor="middle" fill="#fff">REPORT</text>
  ${[0,1,2].map(i=>`<rect x="34" y="${140+i*50}" width="${[232,180,210][i]}" height="18" rx="9" fill="${C.line}"/>`).join('')}<text x="150" y="340" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="${C.nv}">${lbl}</text></svg>`;
const coinsSVG=`<svg viewBox="0 0 200 170" width="100%" style="overflow:visible;${SH}">${[0,1,2,3,4].map(i=>`<ellipse cx="70" cy="${140-i*22}" rx="56" ry="18" fill="${i%2?'#E0B000':'#FACC15'}" stroke="#B8860B" stroke-width="3"/>`).join('')}${[0,1,2].map(i=>`<ellipse cx="150" cy="${140-i*22}" rx="44" ry="15" fill="${i%2?'#E0B000':'#FACC15'}" stroke="#B8860B" stroke-width="3"/>`).join('')}<text x="70" y="58" font-family="P" font-weight="900" font-size="34" text-anchor="middle" fill="#8a6d00">₹</text></svg>`;
const builderMini=`<svg viewBox="0 0 120 160" width="100%" style="overflow:visible;${SH}"><path d="M20 160 v-50 a40 40 0 0 1 80 0 v50z" fill="${C.cid}"/><circle cx="60" cy="48" r="26" fill="${C.skin}"/><path d="M30 44 a30 30 0 0 1 60 0z" fill="${C.yel}"/><rect x="26" y="40" width="68" height="9" rx="4" fill="${C.yelD}"/></svg>`;
const qTag=`<svg viewBox="0 0 120 160" width="100%" style="overflow:visible;${SH}"><path d="M60 0 v30" stroke="${C.cid}" stroke-width="4"/><rect x="10" y="30" width="100" height="120" rx="16" fill="${C.nv}"/><text x="60" y="122" font-family="P" font-weight="900" font-size="92" text-anchor="middle" fill="#fff">?</text></svg>`;

function buildScenes(){
const L=t=>t-.12;
// 0 hook · 1 five inputs · 2 example · 3 step 1 build · 4 step 2 who gets what · 5 step 3 money · 6 step 4 surplus · 7 your plot · 8 report caution · 9 CTA
const S=[0,Q('आधी पाच'),Q('आता उदाहरण'),Q('पायरी एक'),Q('पायरी दोन'),Q('पायरी तीन'),Q('पायरी चार'),Q('आता तुमचा plot'),Q('हा फक्त अंदाज'),Q('लक्षात ठेवा')];
const END=Q('करा',Q('फॉलो'))+2.8;window.END=END;END_=END;S.push(END);
const hud=()=>document.getElementById('hud');

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||58}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 #fff">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILLX=(t0,t1,x,y,txt,bg,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1000,cls:'chipw',html:`<span style="display:inline-block;background:${bg};color:${o.fg||'#fff'};font:800 ${o.fs||42}px/1 P;padding:20px 36px 16px;border-radius:999px;white-space:nowrap;box-shadow:0 12px 26px rgba(31,41,55,.2)">${txt}</span>`,enter:'pop',din:.35,sfx:'pop',sfxv:.35,z:55,float:.12,exit:'fade',dout:.2},o));
// pinned cream index card
const PCARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div style="position:relative;background:${o.bg||C.cream};border:2px solid ${o.bc||C.line};border-radius:14px;box-shadow:0 18px 34px rgba(31,41,55,.15),0 2px 6px rgba(31,41,55,.06);padding:${o.pad||'22px 28px 18px'}">${o.nopin?'':PIN}${inner}</div>`,enter:'down',din:.35,sfx:'pop',sfxv:.35,z:52,float:.1,exit:'fade',dout:.2,rot:o.rot||0},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.4,sfx:'pop',sfxv:.35,z:42,float:.2,exit:'fade',dout:.25},o));
const STAMP=(t0,t1,x,y,txt,col,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||760,cls:'chipw',z:70,enter:'stamp',din:.32,sfx:'stamp',sfxv:.5,float:0,exit:'fade',dout:.2,rot:o.rot===undefined?-6:o.rot,
  html:`<span style="display:inline-block;border:7px solid ${col};color:${col};background:rgba(255,255,255,.92);border-radius:18px;padding:14px 28px 10px;font:900 ${o.fs||52}px/1 P;white-space:nowrap">${txt}</span>`},o));
const IMPACT=(t,a=.5)=>{sfx(t,'impact',a);punch(t,.03)};

// ---------- transition: tear-off (paper drops over, rips away upward) ----------
const TEARS=[S[2],S[4],S[6],S[8]];
function TEAR(t){const edge=[];for(let i=0;i<=24;i++)edge.push(`${(i/24*100).toFixed(1)}% ${(i%2?97.5:100).toFixed(1)}%`);
  A({parent:hud(),t0:t-.4,t1:t+.55,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   html:`<div style="height:1960px;background:#fff;background-image:linear-gradient(rgba(0,0,0,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.07) 2px,transparent 2px);background-size:66px 66px;clip-path:polygon(0 0,100% 0,${edge.slice().reverse().join(',')});box-shadow:0 30px 60px rgba(31,41,55,.25)"></div>`,
   fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.4))/.34)):1;const b=tt<t+.05?0:E.in3(clamp((tt-(t+.05))/.45));return {dy:(1-a)*-1980-b*2100,r:b*-9,dx:b*120}}});
  sfx(t-.38,'swoosh',.15);sfx(t+.05,'paper',.5)}
for(const w of TEARS)TEAR(w);

// ---------- HUD: logo, navy section chip, tape progress ----------
A({parent:hud(),t0:-.2,t1:S[9]+.2,x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(31,41,55,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'Feasibility · भाग 5b'],[S[1],'आधी हे गोळा करा'],[S[2],'उदाहरण'],[S[3],'पायरी 1 / 4'],[S[4],'पायरी 2 / 4'],[S[5],'पायरी 3 / 4'],[S[6],'पायरी 4 / 4'],[S[7],'तुमचा plot'],[S[8],'सावधान'],[S[9],'आता तुमची पाळी']];
A({parent:hud(),t0:.6,t1:END+1,x:800,y:300,w:440,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:${C.nv};color:#fff;font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;box-shadow:0 8px 18px rgba(43,79,168,.25)">${s}</span>`])});
A({parent:hud(),t0:0,t1:END+1,x:540,y:232,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,
  html:`<div style="position:relative;height:22px;border-radius:6px;background:#FEF9C3;box-shadow:0 4px 10px rgba(31,41,55,.1);overflow:hidden"><div class="pr" style="position:absolute;left:0;top:0;bottom:0;background:${C.yel}"></div><div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,rgba(31,41,55,.55) 0 2px,transparent 2px 18px);-webkit-mask:linear-gradient(180deg,#000 40%,transparent 40%)"></div><div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,rgba(31,41,55,.7) 0 3px,transparent 3px 90px)"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/END)*100+'%'}});

// ---------- the हिशोब sheet (graph paper, rows fill one by one; shows the last 4) ----------
const R=(t,a,b,col)=>({t,a,b,col:col||C.txt});
const ROWS=[R(Q('एक हजार square meter',S[2]),'Plot','1,000 sq m',C.plot),R(Q('पंधरा मीटर',S[2]),'रस्ता','15 m',C.road),R(Q('वीस flats',S[2]),'Flats','20 × 400 sq ft'),
  R(Q('तीन हजार square meter',S[3]),'1,000 × FSI 3','3,000 sq m',C.nv),R(Q('बाजूला काढा'),'− CIDCO चा वाटा','− 720 sq m',C.cid),R(Q('मिळवा'),'+ 60% (premium)','≈ 3,650 sq m',C.amD),R(Q('एकतीस हजार'),'Carpet ≈ 80%','≈ 31,000 sq ft',C.ok),
  R(Q('दहा हजार आठशे'),'सभासद 20 × 540','10,800 sq ft',C.nv),R(Q('builder विकणार'),'Builder sale','≈ 20,000 sq ft',C.amD),
  R(Q('तीस कोटी',S[5]),'उत्पन्न (समजा)','₹30 कोटी',C.ok),R(Q('अठरा कोटी'),'− खर्च (समजा)','₹18 कोटी',C.bad),R(Q('साडेसात कोटी',S[5]),'− नफा 25% (समजा)','₹7.5 कोटी',C.cid)];
const tSheet=Q('तुमच्या society चा feasibility');
A({t0:tSheet,t1:S[6]-.05,x:540,y:1535,w:860,cls:'noshadow',z:48,enter:'down',din:.4,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:'',
  fn:(t)=>({o:Math.min(clamp((S[1]+.05-t)/.25)+clamp((t-S[2]-.3)/.3),1),dy:t>S[1]&&t<S[2]+.3?80:0}),
  draw:(t,lt,oo)=>{const vis=ROWS.filter(r=>t>=L(r.t));const last=vis.slice(-4);
    let rows=last.map(r=>{const age=t-L(r.t);const hi=age<.9?`background:rgba(250,204,21,${(.45*(1-age/.9)).toFixed(2)});`:'';
      return `<div style="display:flex;align-items:center;height:62px;border-bottom:2px dashed #D1D5DB;padding:0 10px;${hi}"><span style="font:700 32px/1 P;color:${C.txt}">${r.a}</span><span style="margin-left:auto;font:800 36px/1 P;color:${r.col}">${r.b}</span></div>`}).join('');
    for(let i=last.length;i<4;i++)rows+=`<div style="height:62px;border-bottom:2px dashed #E5E7EB"></div>`;
    const h=`<div style="position:relative;background:#fff;background-image:linear-gradient(rgba(43,79,168,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(43,79,168,.10) 2px,transparent 2px);background-size:31px 31px;border-radius:10px;box-shadow:0 22px 40px rgba(31,41,55,.18);padding:16px 28px 20px">${PIN}<div style="font:800 30px/1 P;color:${C.nv};text-align:center;padding:4px 0 10px;border-bottom:4px solid ${C.nv}">हिशोब sheet · तुमच्या society चा feasibility</div>${rows}</div>`;
    if(h!==oo.lastHtml){oo.inner.innerHTML=h;oo.lastHtml=h}}});
for(const r of ROWS)sfx(L(r.t)+.05,'pen',.25);

// ============ HOOK (0 - S1) ============
{const e=S[1]-.05,tKi=Q('किंवा'),tTar=Q('तर मग'),tSa=Q('सही'),tSa2=Q('करण्याआधी'),tVi=Q('हा video संपेपर्यंत');
 TITLE(0,e,470,[[0,`Society ${hl('redevelopment')} ला जाणार?`],[L(tKi),`की ${hl('process सुरू',C.amD)} झाली आहे?`],[L(tTar),`सही करण्याआधी, ${hl('हिशोब तुमचा',C.ok)}`]],{fs:56,din:.3});
 ICON(.05,L(tTar)+.4,330,900,300,buildingSVG,{enter:'up',din:.5,sfx:'whoosh',sfxv:.15,float:.1,exit:'left',dout:.35});
 PCARD(L(Q('जाणार आहे')),L(tTar)+.4,720,760,300,`<div style="font:800 36px/1.1 P;color:${C.txt};text-align:center">जाणार आहे</div>`,{rot:-4,exit:'left',dout:.35});
 PCARD(L(Q('process')),L(tTar)+.4,760,960,300,`<div style="font:800 36px/1.1 P;color:${C.amD};text-align:center">Process सुरू</div>`,{rot:3,exit:'left',dout:.35});
 ICON(L(Q('builder च्या offer')),e,540,900,380,offerSVG,{enter:'right',din:.45,sfx:'whoosh',sfxv:.15,float:.1});
 ICON(L(tSa),L(tSa2)+.3,640,1000,70,penSVG,{enter:'down',din:.3,float:0,fn:(t,lt)=>({dx:Math.sin(lt*7)*14,dy:Math.cos(lt*9)*6})});
 ICON(L(tSa2),e,760,1080,170,handSVG,{enter:'stamp',din:.3,sfx:'thud',sfxv:.45,float:0});
 PILLX(L(tSa2)+.2,L(tSheet)-.1,540,1240,'थांबा! आधी तुमचा हिशोब',C.bad,{fs:42});
 PILLX(L(tVi),e,540,1290,'video संपेपर्यंत, तुम्हीच काढाल',C.nv,{fs:42});
 IMPACT(L(tSa2)+.15,.45);
}

// ============ 1 · five inputs + where to get them (S1 - S2) ============
{const t=S[1],e=S[2]-.05;
 TITLE(L(t),e,470,[[L(t),`आधी ${hl('5 गोष्टी')} गोळा करा`]],{fs:60});
 const items=[[Q('एक plot'),Q('lease deed'),'Plot चा area','CIDCO lease deed','📄'],[Q('दोन समोरच्या'),Q('रुंदी'),'रस्त्याची रुंदी','↔ मोजा / CIDCO layout','🛣️'],
  [Q('तीन building'),Q('OC वर'),'कोणी, कधी बांधली','OC','🏢'],[Q('चार प्रत्येक'),Q('मूळ करारात'),'प्रत्येक flat चा carpet','मूळ करार','📐'],[Q('आणि पाच'),Q('बाजारभाव',t),'नव्या flats चा बाजारभाव','जवळचे नवे projects','₹']];
 items.forEach(([t0,t1,a,b,ic],i)=>{const y=660+i*172;
  PCARD(L(t0),e,540,y,900,`<div style="display:flex;align-items:center;gap:20px;height:84px"><span style="flex:0 0 72px;height:72px;border-radius:50%;background:${C.nv};color:#fff;font:900 38px/72px P;text-align:center">${i+1}</span><span style="font:800 38px/1.15 P;color:${C.txt}">${a}</span><span style="margin-left:auto;font-size:44px">${ic}</span></div>`,{pad:'14px 24px 12px',rot:i%2?.8:-.8});
  A({t0:L(t1)+.1,t1:e,x:720,y:y+62,w:520,cls:'chipw',z:58,enter:'left',din:.3,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,
    html:`<span style="display:inline-block;background:${C.nv};color:#fff;font:700 28px/1 P;padding:10px 18px 8px;border-radius:10px;box-shadow:0 6px 14px rgba(43,79,168,.25)">→ ${b}</span>`});});
}

// ============ the model: example (S2) -> step 1 (S3-S4) ============
const tWin0=Q('वीस flats',S[2]),tWin1=Q('प्रत्येकी'),tCid=Q('CIDCO ने बांधलेली'),tF3=Q('FSI तीन',S[3]),tGun=Q('गुणिले तीन'),tBaj=Q('बाजूला काढा'),tPrem=Q('premium भरून'),tMil=Q('मिळवा'),tEk=Q('एकतीस हजार');
const oldOp=t=>clamp((t-S[2]-.2)/.4)*clamp((tF3+.2-t)/.4);
function model(t){let s='';const r=.17;
  s+=`<polygon points="${P([[CX,CY+PB],[CX+PA,CY],[CX+PA+r*PA,CY+r*PB],[CX+r*PA,CY+PB+r*PB]])}" fill="${C.road}"/>`;
  s+=`<line x1="${CX+r*PA/2}" y1="${CY+PB+r*PB/2}" x2="${CX+PA+r*PA/2}" y2="${CY+r*PB/2}" stroke="#fff" stroke-width="4" stroke-dasharray="18 16" opacity=".85"/>`;
  s+=box(CX,CY,PA,PB,PT,'#FFFFFF',{kl:.9,kr:.8,st:'#E5E7EB',sw:2});
  const mk=clamp((t-Q('एक हजार square meter',S[2]))/.3)*clamp((tF3-t)/.4);
  if(mk>0)s+=`<polygon points="${P([[CX,GY-PB],[CX+PA,GY],[CX,GY+PB],[CX-PA,GY]])}" fill="rgba(249,115,22,${.08*mk})" stroke="${C.plot}" stroke-width="7" stroke-dasharray="26 14" opacity="${mk}"/>`;
  const oo=oldOp(t);
  if(oo>0){const a=140,b=70,oh=220;s+=`<g opacity="${oo}">`+box(CX,GY,a,b,oh,'#F4EFE6',{kl:.93,kr:.82,st:'#B9AE9C',sw:2});let k=0;
    for(let f=0;f<5;f++)for(let side=0;side<2;side++)for(let w=0;w<2;w++){const u0=.18+w*.4,v0=24+f*40;const lit=t>tWin0&&(t-tWin0)>k*(tWin1-tWin0)/20;
      const pt=(u,v)=>side===0?[CX-a+u*a,GY+u*b-v]:[CX+u*a,GY+b-u*b-v];s+=`<polygon points="${P([pt(u0,v0),pt(u0+.22,v0),pt(u0+.22,v0+24),pt(u0,v0+24)])}" fill="${lit?'#FDE68A':'#9FB4C8'}"/>`;k++}
    s+='</g>'}
  if(t>tF3-.1){// FSI column: 3 slabs drop in, CIDCO share (top 720) slides off, +60% amber grows on top
    const slab=1000*K;let z=0;
    for(let i=0;i<3;i++){const t0=tF3+i*.25;const p=clamp((t-t0)/.5);if(p<=0)continue;let h=slab;let col='#9EC5F8';
      if(i===2){// top slab holds the CIDCO 720 share
        const cp=clamp((t-tBaj)/.6);const keep=280*K,cid=720*K;
        s+=box(CX,GY-z-(1-E.bounce(p))*500,TA,TB,keep,col,{op:p,st:'#5B8FD6',sw:2});
        const off=E.inout(cp)*330;s+=box(CX+off,GY-z-keep-(1-E.bounce(p))*500+off*.5,TA,TB,cid,C.cid,{op:p*(1-clamp((t-tBaj-1.4)/.5))});z+=keep;break}
      s+=box(CX,GY-z-(1-E.bounce(p))*500,TA,TB,h,col,{op:p,st:'#5B8FD6',sw:2});z+=h}
    const ap=clamp((t-tPrem)/(tMil-tPrem+.4));if(ap>0){const h=1368*K*E.out(ap);s+=box(CX,GY-2280*K,TA,TB,h,'#FDE68A',{op:.9,st:C.am,sw:4,dash:'12 8'})}}
  return `<svg viewBox="0 0 1080 1100" width="1080" height="1100" style="overflow:visible;filter:drop-shadow(0 26px 24px rgba(31,41,55,.15))">${s}</svg>`}
A({t0:S[2]-.05,t1:S[4]-.05,x:540,y:960,w:1080,cls:'noshadow',z:30,enter:'fade',din:.4,sfx:'',float:0,exit:'fade',dout:.25,html:'',draw:(t,lt,oo)=>{oo.inner.innerHTML=model(t)}});

// ============ 2 · example (S2 - S3) ============
{const t=S[2],e=S[3]-.05;
 TITLE(L(t),e,470,[[L(t),`उदाहरण`],[L(Q('वीस flats',t)),`${hl('20 flats')} × 400 sq ft`]],{fs:60});
 A({t0:L(Q('एक हजार square meter',t)),t1:Q('FSI तीन',S[3]),x:300,y:SY(GY+40),w:260,cls:'chipw',z:60,enter:'pop',din:.3,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:`<span style="display:inline-block;background:${C.plot};color:#fff;font:800 34px/1 P;padding:12px 18px 9px;border-radius:12px">1000 sq m</span>`});
 A({t0:L(Q('पंधरा मीटर',t)),t1:S[4]-.1,x:870,y:SY(CY+80),w:200,cls:'chipw',z:60,enter:'pop',din:.3,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:`<span style="display:inline-block;background:${C.road};color:#fff;font:800 34px/1 P;padding:12px 18px 9px;border-radius:12px;border:3px solid #fff">↔ 15 m</span>`});
 PCARD(L(tCid),e,830,640,290,`<div style="text-align:center;font:800 32px/1.15 P;color:${C.txt}">CIDCO<br><span style="color:${C.bad}">30 वर्षं जुनी</span></div>`,{bc:C.cid,rot:3});
}

// ============ 3 · step 1: how much can be built (S3 - S4) ============
{const t=S[3],e=S[4]-.05;
 TITLE(L(t),e,470,[[L(t),`पायरी 1: ${hl('किती बांधता येतं?')}`]],{fs:58});
 PILLX(L(Q('UDCPR')),tF3+.4,540,640,'UDCPR नियम 10.10.2',C.nv,{fs:40});
 A({t0:L(tF3),t1:e,x:200,y:SY(GY-170),w:300,cls:'chipw',z:60,enter:'left',din:.3,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:'',
   texts:[[L(tF3),`<span style="display:inline-block;background:${C.nv};color:#fff;font:800 36px/1 P;padding:12px 18px 9px;border-radius:12px">FSI 3</span>`],[L(tGun)+.4,`<span style="display:inline-block;background:${C.nv};color:#fff;font:800 34px/1.15 P;padding:12px 18px 9px;border-radius:12px">1000 × 3<br>= 3,000 sq m</span>`]]});
 A({t0:L(tBaj)+.3,t1:tBaj+2.4,x:880,y:SY(GY-225),w:260,cls:'chipw',z:60,enter:'pop',din:.3,sfx:'swoosh',sfxv:.2,float:0,exit:'fade',dout:.3,html:`<span style="display:inline-block;background:${C.cid};color:#fff;font:800 30px/1.15 P;padding:12px 16px 9px;border-radius:12px">CIDCO चा वाटा<br>720 sq m</span>`});
 A({t0:L(tPrem)+.3,t1:e,x:870,y:SY(GY-2280*K-80),w:300,cls:'chipw',z:60,enter:'pop',din:.3,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:`<span style="display:inline-block;background:${C.amL};border:3px dashed ${C.am};color:${C.amD};font:800 30px/1.15 P;padding:12px 16px 9px;border-radius:12px">+60% जास्त<br>(premium)</span>`});
 STAMP(L(tEk),e,540,1240,'≈ 31,000 sq ft carpet',C.ok,{fs:50});
 IMPACT(L(tGun)+.5,.45);IMPACT(L(tEk)+.1,.5);
}

// ============ 4 · step 2: who gets what (S4 - S5) ============
{const t=S[4],e=S[5]-.05,tCh=Q('चारशेचे'),tCa=Q('चाळीस',t),tVi=Q('वीस flats',t),tDa=Q('दहा हजार आठशे'),tUr=Q('उरलेले'),tBv=Q('builder विकणार');
 TITLE(L(t),e,470,[[L(t),`पायरी 2: ${hl('कोणाला किती?')}`]],{fs:58});
 A({t0:L(Q('सभासदांना किमान')),t1:e,x:540,y:680,w:760,cls:'noshadow',z:52,enter:'down',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   count:{t0:tCh,t1:tCa+.3,from:400,to:540,fmt:v=>`<div style="position:relative;background:${C.cream};border:2px solid ${C.line};border-radius:14px;box-shadow:0 18px 34px rgba(31,41,55,.15);padding:22px 30px 16px;text-align:center">${PIN}<div style="font:800 54px/1.2 P;color:${C.txt}">400 → <span style="color:${C.nv}">${v} sq ft</span></div><div style="font:800 30px/1.3 P;color:${C.ok}">+35% (किमान)</div></div>`}});
 A({t0:L(tVi),t1:e,x:540,y:900,w:900,cls:'noshadow',z:50,enter:'fade',din:.2,sfx:'',float:0,exit:'fade',dout:.2,html:'',
   draw:(tt,lt,oo)=>{let h='<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:12px">';for(let i=0;i<20;i++){const on=tt>L(tVi)+i*.03;h+=`<div style="height:56px;border-radius:8px;background:${on?C.nv:'#E5E7EB'};transform:scale(${on?1:.6});box-shadow:0 4px 8px rgba(31,41,55,.12)"></div>`}h+='</div>';if(h!==oo.lastHtml){oo.inner.innerHTML=h;oo.lastHtml=h}}});
 A({t0:L(tDa),t1:e,x:540,y:1140,w:900,cls:'noshadow',z:52,enter:'up',din:.35,sfx:'pop',sfxv:.35,float:0,exit:'fade',dout:.2,html:'',
   draw:(tt,lt,oo)=>{const sp=clamp((tt-L(tUr))/.5);const h=`<div style="display:flex;height:120px;border-radius:14px;overflow:hidden;box-shadow:0 16px 30px rgba(31,41,55,.18);font:800 30px/1.2 P;color:#fff"><div style="flex:${35+65*(1-sp)};background:${C.nv};padding:18px 20px">सभासद<br>10,800 sq ft</div>${sp>0?`<div style="flex:${65*sp};background:${C.am};padding:18px 20px;white-space:nowrap;overflow:hidden">Builder विकणार<br>≈ 20,000 sq ft</div>`:''}</div><div style="text-align:center;font:700 26px/1 P;color:${C.sub};margin-top:14px">एकूण carpet ≈ 31,000 sq ft</div>`;if(h!==oo.lastHtml){oo.inner.innerHTML=h;oo.lastHtml=h}}});
 sfx(L(tBv),'pop',.3);
}

// ============ 5 · step 3: money (S5 - S6) ============
{const t=S[5],e=S[6]-.05,tSb=Q('समजा बाजारभाव'),tTk=Q('तीस कोटी',t),tKh=Q('खर्च',t),tAk=Q('अठरा कोटी'),tNa=Q('builder चा नफा'),tSs=Q('साडेसात कोटी',t);
 TITLE(L(t),e,470,[[L(t),`पायरी 3: ${hl('पैसा',C.ok)}`]],{fs:60});
 A({t0:L(tSb),t1:e,x:540,y:680,w:880,cls:'noshadow',z:52,enter:'down',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   texts:[[L(tSb),0],[L(tTk),1]].map(([tt,k])=>[tt,`<div style="position:relative;background:${C.cream};border:2px solid ${C.line};border-radius:14px;box-shadow:0 18px 34px rgba(31,41,55,.15);padding:22px 30px 16px 200px;min-height:150px">${PIN}<div style="font:800 42px/1.25 P;color:${C.txt}">20,000 × ₹15,000${TAGS('उदाहरण')}</div>${k?`<div style="font:900 56px/1.2 P;color:${C.ok}">= ₹30 कोटी</div>`:''}</div>`])});
 ICON(L(tTk),e,215,690,170,coinsSVG,{enter:'drop',din:.6,sfx:'coins',sfxv:.45,z:56,float:0});
 const ex=[[Q('बांधकाम',t),'बांधकाम'],[Q('भाडं',t),'भाडं'],[Q('corpus',t),'Corpus'],[Q('premium',t),'Premium'],[Q('परवानग्या',t),'परवानग्या']];
 A({t0:L(tKh),t1:e,x:540,y:960,w:900,cls:'noshadow',z:50,enter:'up',din:.35,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:'',
   draw:(tt,lt,oo)=>{const chips=ex.filter(([q])=>tt>=L(q)).map(([q,s])=>{const a=clamp((tt-L(q))/.25);return `<span style="display:inline-block;background:#fff;border:3px solid ${C.bad};color:${C.txt};font:800 30px/1 P;padding:12px 18px 9px;border-radius:12px;margin:6px;transform:translateY(${(1-E.out(a))*-40}px);opacity:${a}">${s}</span>`}).join('');
     const tot=tt>=L(tAk)?`<div style="font:900 52px/1.2 P;color:${C.bad};margin-top:8px">= ₹18 कोटी${TAGS('समजा')}</div>`:'';
     const h=`<div style="background:${C.badL};border:4px solid ${C.bad};border-radius:18px;padding:16px 20px 18px;text-align:center;box-shadow:0 16px 30px rgba(239,68,68,.15)"><div style="font:800 34px/1.2 P;color:${C.bad};margin-bottom:6px">खर्च</div><div>${chips}</div>${tot}</div>`;if(h!==oo.lastHtml){oo.inner.innerHTML=h;oo.lastHtml=h}}});
 for(const [q] of ex)sfx(L(q),'pop',.25);
 A({t0:L(tNa),t1:e,x:600,y:1235,w:700,cls:'noshadow',z:52,enter:'down',din:.35,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:'',
   texts:[[L(tNa),0],[L(tSs),1]].map(([tt,k])=>[tt,`<div style="position:relative;background:${C.cream};border:3px solid ${C.cid};border-radius:14px;box-shadow:0 18px 34px rgba(31,41,55,.15);padding:18px 26px 14px;text-align:center">${PIN}<div style="font:800 38px/1.25 P;color:${C.txt}">Builder चा नफा 25%${TAGS('समजा')}</div>${k?`<div style="font:900 48px/1.2 P;color:${C.cid}">₹7.5 कोटी</div>`:''}</div>`])});
 ICON(L(tNa),e,190,1235,130,builderMini,{enter:'left',din:.35,z:54});
 IMPACT(L(tTk)+.1,.4);IMPACT(L(tAk)+.1,.45);
}

// ============ 6 · step 4: what is left (S6 - S7) ============
{const t=S[6],e=S[7]-.05,tTm=Q('तीस मधून'),tA=Q('अठरा',t),tS=Q('साडेसात',t),tSc=Q('साडेचार कोटी'),tHp=Q('हे पैसे'),tPf=Q('प्रत्येक flat ला',t),tDi=Q('दीडशे'),tPn=Q('पाचशे चाळीस नाही'),tSn=Q('सहाशे नव्वद');
 TITLE(L(t),e,470,[[L(t),`पायरी 4: ${hl('उरले किती?',C.ok)}`]],{fs:58});
 const line=(a,b,col,big)=>`<div style="display:flex;align-items:center;height:${big?92:74}px;border-bottom:3px dashed #D1D5DB;padding:0 12px"><span style="font:800 ${big?46:38}px/1 P;color:${col||C.txt}">${a}</span><span style="margin-left:auto;font:900 ${big?60:46}px/1 P;color:${col||C.txt}">${b}</span></div>`;
 A({t0:L(tTm),t1:e,x:540,y:820,w:820,cls:'noshadow',z:52,enter:'down',din:.35,sfx:'pop',sfxv:.35,float:0,exit:'fade',dout:.2,html:'',
   texts:[[L(tTm),[line('उत्पन्न','₹30 कोटी',C.ok)]],[L(tA),[line('उत्पन्न','₹30 कोटी',C.ok),line('− खर्च','₹18 कोटी',C.bad)]],[L(tS),[line('उत्पन्न','₹30 कोटी',C.ok),line('− खर्च','₹18 कोटी',C.bad),line('− नफा','₹7.5 कोटी',C.cid)]],
     [L(tSc),[line('उत्पन्न','₹30 कोटी',C.ok),line('− खर्च','₹18 कोटी',C.bad),line('− नफा','₹7.5 कोटी',C.cid),line('उरले','₹4.5 कोटी',C.ok,1)]]].map(([tt,ls])=>[tt,`<div style="position:relative;background:#fff;background-image:linear-gradient(rgba(43,79,168,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(43,79,168,.10) 2px,transparent 2px);background-size:31px 31px;border-radius:10px;box-shadow:0 22px 40px rgba(31,41,55,.18);padding:16px 28px 18px">${PIN}${ls.join('')}</div>`])});
 A({t0:L(tHp),t1:e,x:540,y:1170,w:980,cls:'chipw',z:54,enter:'up',din:.3,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:'',
   texts:[[L(tHp),`<span style="display:inline-block;background:${C.okL};color:${C.ok};font:800 36px/1 P;padding:16px 24px 12px;border-radius:14px">÷ ₹15,000 = 3,000 sq ft जास्त</span>`],[L(tPf),`<span style="display:inline-block;background:${C.okL};color:${C.ok};font:800 36px/1 P;padding:16px 24px 12px;border-radius:14px">3,000 ÷ 20 flats = <b>+150 sq ft</b></span>`]]});
 A({t0:L(tDi),t1:e,x:540,y:1380,w:860,cls:'noshadow',z:52,enter:'up',din:.35,sfx:'pop',sfxv:.3,float:0,exit:'fade',dout:.2,html:'',
   draw:(tt,lt,oo)=>{const g=clamp((tt-L(tDi))/.5),st=clamp((tt-L(tPn))/.3);const h=`<div style="display:flex;height:110px;border-radius:14px;overflow:hidden;box-shadow:0 16px 30px rgba(31,41,55,.18);font:900 40px/110px P;color:#fff"><div style="flex:540;background:${C.nv};padding-left:26px;position:relative">540<span style="position:absolute;left:14px;top:52px;width:${st*120}px;height:8px;background:${C.bad};border-radius:4px"></span></div><div style="flex:${150*E.out(g)+.01};background:${C.ok};white-space:nowrap;overflow:hidden;text-align:center">+150</div></div>`;if(h!==oo.lastHtml){oo.inner.innerHTML=h;oo.lastHtml=h}}});
 STAMP(L(tSn),e,540,1600,'≈ 690 sq ft',C.ok,{fs:72,w:600});
 sfx(L(tSc)+.1,'ding',.5);IMPACT(L(tSc)+.1,.45);sfx(L(tSn)+.15,'ding',.45);
}

// ============ 7 · your plot (S7 - S8) ============
{const t=S[7],e=S[8]-.05,tBa=Q('बाराशे'),tTe=Q('तेवढाच'),tFa=Q('फायदा वाढतो'),tTh=Q('तीन हजार असेल'),tJa=Q('थोडी जागा'),tLa=Q('एक हजारपेक्षा'),tAr=Q('architect ला विचारा');
 TITLE(L(t),e,470,[[L(t),`आता ${hl('तुमचा plot')} किती?`]],{fs:60});
 const mini=(s,col)=>`<svg viewBox="0 0 120 70" width="110" style="flex:0 0 110px"><polygon points="60,4 116,35 60,66 4,35" fill="#fff" stroke="${col}" stroke-width="4" stroke-dasharray="10 6"/><text x="60" y="44" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="${col}">${s}</text></svg>`;
 const card=(y,t0,rows,col,sz)=>A({t0:L(t0),t1:e,x:540,y,w:920,cls:'noshadow',z:52,enter:'down',din:.35,sfx:'pop',sfxv:.35,float:.08,exit:'fade',dout:.2,html:'',
   texts:rows.map(([tt,h])=>[L(tt),`<div style="position:relative;display:flex;align-items:center;gap:22px;background:${C.cream};border:2px solid ${C.line};border-radius:14px;box-shadow:0 18px 34px rgba(31,41,55,.15);padding:22px 26px 16px">${PIN}${mini(sz,col)}<div style="font:800 34px/1.35 P;color:${C.txt}">${h}</div></div>`])});
 card(700,tBa,[[tBa,`1,200 sq m → बांधकाम <span style="color:${C.nv}">× 1.2</span>`],[tTe,`1,200 sq m → बांधकाम <span style="color:${C.nv}">× 1.2</span><br>सभासद area तेवढाच`],[tFa,`1,200 sq m → बांधकाम <span style="color:${C.nv}">× 1.2</span><br>सभासद area तेवढाच → <span style="color:${C.ok}">फायदा ↑</span>`]],C.nv,'1200');
 card(980,tTh,[[tTh,`3,000 sq m → open space + amenity`],[tJa,`3,000 sq m → open space + amenity<br><span style="color:${C.amD}">थोडी जागा जाते</span>`]],C.amD,'3000');
 card(1260,tLa,[[tLa,`< 1,000 sq m → <span style="color:${C.bad}">नियम वेगळा</span>`],[tAr,`< 1,000 sq m → <span style="color:${C.bad}">नियम वेगळा</span><br><span style="color:${C.nv}">architect ला विचारा</span>`]],C.bad,'<1000');
 ICON(L(tAr),e,920,1200,100,qTag,{enter:'down',din:.4,z:58,float:0,fn:(tt,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
}

// ============ 8 · report caution (S8 - S9) ============
{const t=S[8],e=S[9]-.05,tAd=Q('अधिकृत report'),tLe=Q('लेखी घ्या'),tRu=Q('एक रुपयाही');
 TITLE(L(t),e,470,[[L(t),`हा फक्त ${hl('अंदाज',C.bad)}`],[L(tAd),`अधिकृत report: ${hl('Architect / PMC')}`]],{fs:58});
 [[Q('जमिनीचा दर'),'जमिनीचा दर'],[Q('premium',t),'Premium'],[Q('बाजारभावाने'),'बाजारभाव']].forEach(([tt,s],i)=>A({t0:L(tt),t1:tAd-.05,x:540,y:720+i*190,w:640,cls:'noshadow',z:50,enter:'pop',din:.3,sfx:'pop',sfxv:.3,float:.15,exit:'fade',dout:.2,
   html:`<div style="position:relative;display:flex;align-items:center;gap:20px;background:${C.cream};border:2px solid ${C.line};border-radius:14px;padding:20px 28px 16px;box-shadow:0 18px 34px rgba(31,41,55,.14)">${PIN}<span style="font:900 42px/1 P;color:${C.bad}">⇅</span><span style="font:800 42px/1.1 P;color:${C.txt}">${s}</span><span style="margin-left:auto;font:700 28px/1 P;color:${C.sub}">बदलतो</span></div>`}));
 ICON(L(tAd),e,540,930,320,bookSVG('Architect / PMC'),{enter:'flip',din:.5,sfx:'whoosh',sfxv:.15,z:40,float:.15});
 STAMP(L(tLe),e,540,1220,'✓ लेखी घ्या',C.ok,{fs:56,w:560});
 PILLX(L(tRu),e,540,1420,'पाहणी: ₹0 (सभासदांना मोफत)',C.nv,{fs:40});
 IMPACT(L(tLe)+.1,.45);
}

// ============ 9 · CTA (S9 - END) ============
{const t=S[9],tBa=Q('builder चा आकडाच'),tMh=Q('म्हणून आजच'),tCo=Q('comment मध्ये'),tYt=Q('YouTube'),tCm=Q('committee ला पाठवा'),tAm=Q('आमच्या पेजला'),tFo=Q('फॉलो');
 TITLE(L(t),tMh-.05,470,[[L(t),`हिशोब ${hl('माहीत नसेल',C.bad)} तर?`]],{fs:58});
 TITLE(L(tMh),END+1,470,[[L(tMh),`आता ${hl('तुमचे आकडे')} टाका`],[L(tAm),`${hl('SRS Dwell')} ला follow करा`]],{fs:58});
 PCARD(L(t)+.2,tMh-.05,540,820,620,`<div style="text-align:center;font:800 40px/1.2 P;color:${C.nv}">तुमचा आकडा: ?</div>`,{exit:'fade'});
 A({t0:L(tBa),t1:tMh-.05,x:560,y:830,w:660,cls:'noshadow',z:60,enter:'right',din:.4,sfx:'thud',sfxv:.4,float:0,exit:'fade',dout:.2,rot:-3,
   html:`<div style="background:${C.cid};border-radius:14px;padding:22px 28px 18px;text-align:center;font:800 40px/1.2 P;color:#fff;box-shadow:0 20px 36px rgba(31,41,55,.25)">Builder चा आकडा = तुमचा</div>`});
 ICON(L(tBa)+.3,tMh-.05,220,1060,190,builderMini,{enter:'left',din:.35,z:55});
 const tpl=(fill)=>`<div style="position:relative;background:#fff;background-image:linear-gradient(rgba(43,79,168,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(43,79,168,.10) 2px,transparent 2px);background-size:31px 31px;border-radius:10px;box-shadow:0 22px 40px rgba(31,41,55,.18);padding:18px 30px 20px">${PIN}
   ${[['तुमचा plot','sq m'],['× FSI',''],['सभासद carpet × 1.35','sq ft'],['उरलेले ₹ → जास्त area','sq ft']].map(([a,u],i)=>`<div style="display:flex;align-items:center;height:72px;border-bottom:2px dashed #D1D5DB"><span style="font:700 34px/1 P;color:${C.txt}">${a}</span><span style="margin-left:auto;font:800 34px/1 P;color:${C.nv}">${i<fill?'✍️ ':''}______ ${u}</span></div>`).join('')}</div>`;
 A({t0:L(tMh),t1:tCm,x:540,y:880,w:860,cls:'noshadow',z:50,enter:'down',din:.4,sfx:'paper',sfxv:.4,float:0,exit:'fade',dout:.2,html:'',
   texts:[0,1,2,3,4].map(k=>[L(tMh)+k*.55,tpl(k)])});
 for(let k=1;k<5;k++)sfx(L(tMh)+k*.55,'pen',.25);
 A({t0:L(tCo),t1:tCm,x:330,y:1250,w:520,cls:'chipw',z:56,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:`<span style="display:inline-block;background:#fff;border:3px solid ${C.nv};color:${C.nv};font:800 34px/1 P;padding:16px 22px 12px;border-radius:22px 22px 22px 4px;box-shadow:0 10px 22px rgba(31,41,55,.15)">💬 comment मध्ये विचारा</span>`});
 A({t0:L(tYt),t1:tCm,x:760,y:1390,w:460,cls:'chipw',z:56,enter:'pop',din:.3,sfx:'pop',sfxv:.35,float:.1,exit:'fade',dout:.2,html:`<span style="display:inline-block;background:#FF0000;color:#fff;font:800 32px/1 P;padding:16px 22px 12px;border-radius:14px;box-shadow:0 10px 22px rgba(255,0,0,.25)">▶ YouTube: पूर्ण हिशोब</span>`});
 A({t0:L(tCm),t1:tAm,x:540,y:940,w:860,cls:'chipw',z:56,enter:'up',din:.35,sfx:'whoosh',sfxv:.15,float:.1,exit:'fade',dout:.2,html:`<span style="display:inline-block;background:${C.ok};color:#fff;font:800 44px/1 P;padding:22px 34px 18px;border-radius:999px;box-shadow:0 12px 26px rgba(22,163,74,.25)">Share ➤ Society committee</span>`});
 A({t0:L(tAm),t1:END+1,x:540,y:960,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,html:`<div style="background:#fff;border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(31,41,55,.16)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(tAm),END+1,tFo,{y:1330,col:C.nv});
 A({t0:L(tAm)+.2,t1:END+1,x:540,y:1640,w:980,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#fff;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt};box-shadow:0 8px 18px rgba(31,41,55,.12)">UDCPR 2020 नियम 10.10.2 · GR 30 Sep 2026 (कलम 79A)<br>उदाहरणातले आकडे "समजा", सोप्या हिशोबासाठी · माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,ding:3,thud:2,click:2,coins:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
