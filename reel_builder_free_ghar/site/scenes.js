const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - Builder फुकटात मोठं घर का देतो? ROLE-PLAY style ("समजा, तुम्ही builder आहात").
// Look = Index II v3b (fresh navy + gold, white text, big cut-outs). Every item on its spoken word (L = cue - 0.12).
// New transition for this reel: WARP (speed lines + zoom punch + gold flash) on every decision.
function buildScenes(){
const END=60.4;window.END=END;
const L=t=>t-.12;
const SEC=[0,8.0,14.1,22.5,29.2,34.0,44.2,53.6,56.2,END];
HOOKS.push(t=>{let i=0;while(i<SEC.length-2&&t>=SEC[i+1])i++;const p=clamp((t-SEC[i])/(SEC[i+1]-SEC[i]));document.getElementById('stage').style.transform=`scale(${1+.04*E.inout(p)})`});
BOKEH_ON=t=>(t<SEC[1])?0:1;
const INK='#0d1729';
const NAVY='linear-gradient(180deg,rgba(13,26,51,.78),rgba(13,26,51,.3) 38%,rgba(13,26,51,.25) 62%,rgba(13,26,51,.85))';
const DARK='linear-gradient(180deg,rgba(13,26,51,.86),rgba(13,26,51,.7) 50%,rgba(13,26,51,.9))';
// mild blur behind at the 3 key reveals only (rule 22 Nov: highlight = blur behind)
const FOCUS=[[L(20.8),L(22.4)],[L(43.2),L(44.1)],[L(48.3),L(49.6)]];
const bgF=(base)=>t=>{let b=0;for(const [a,c] of FOCUS){if(t>=a-.2&&t<=c+.2)b=Math.max(b,Math.min(clamp((t-a+.2)/.25),clamp((c+.2-t)/.25)))}return base+(b>0?` blur(${(b*5).toFixed(1)}px)`:'')};
const CUT=(img,t0,t1,o={})=>{const s=o.s||1.0,s1=s+(o.ds===undefined?.06:o.ds),fx=o.fx===undefined?540:o.fx,fy=o.fy===undefined?960:o.fy;
  const cx=v=>Math.max(-540*(v-1),Math.min(540*(v-1),-(fx-540)*v)),cy=v=>Math.max(-960*(v-1),Math.min(960*(v-1),-(fy-960)*v));
  BG({img,t0,t1,s0:s,s1,x0:cx(s),x1:cx(s1),y0:cy(s),y1:cy(s1),fade:o.fade||.14,filter:bgF(o.filter||'brightness(.92) saturate(.95)')});
  if(o.cut!==false&&t0>0){punch(t0,.025);sfx(t0,'swoosh',.15)}};
function WARP(t){speedlines(t-.3,t+.35);punch(t,.07);flash(t,.4,'#fff4dc');sfx(t-.3,'whoosh',.8)}
const BAN=(t0,t1,y,txt,o={})=>{A({t0,t1,x:o.x||540,y,w:1000,cls:'chipw',html:`<span class="pill p-red" style="font:900 ${o.fs||52}px/1.15 P;padding:24px 44px 18px;transform:rotate(${o.rot||-3}deg);display:inline-block;white-space:normal">${txt}</span>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.85,z:60,float:0});shake(t0+.05,10)};
function RULE(n,t0,t1){A({t0,t1,x:540,y:250,w:1040,cls:'chipw',html:`<span class="pill p-gold" style="font:900 48px/1 P;padding:20px 46px 14px">${n}</span>`,enter:'down',din:.35,sfx:null,z:500,float:.1})}
const BIG=(t0,t1,y,html,o={})=>TXT(t0,t1,o.x||540,y,`<div style="font:900 ${o.fs||72}px/1.2 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.8)">${html}</div>`,Object.assign({enter:'pop',din:.3,sfx:null,z:55,float:0},o));
const NUMCARD=(t0,t1,y,lab,o={})=>GL(t0,t1,540,y,o.w||860,`<div style="font:700 34px/1.3 P;color:#6b5a45">${lab}</div><div class="n" style="font:900 ${o.fs||110}px/1.1 P;color:${INK}">0</div>`,Object.assign({white:true,pad:'22px 30px',enter:'zoom',din:.3,float:0},o));
const fmt=v=>Math.round(v).toLocaleString('en-IN');

// ---------- transitions ----------
[SEC[2],SEC[3],SEC[4]].forEach(WARP);SWEEP(SEC[1]);BARS(SEC[5]);BLINDS(SEC[6]);SWEEP(SEC[7]);

// ---------- HUD ----------
A({t0:0,t1:SEC[8],x:128,y:108,w:190,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});
A({t0:SEC[1],t1:SEC[6],x:680,y:104,w:660,cls:'noshadow',enter:'fade',din:.4,float:0,z:600,
  html:`<div style="display:flex;gap:12px">${[1,2,3,4,5].map(i=>`<div class="sg" style="flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden"><div style="height:100%;width:0;background:linear-gradient(90deg,#f2dfb6,#c9a66f);box-shadow:0 0 12px #e8cf9f"></div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{const st=[SEC[1],SEC[2],SEC[3],SEC[4],SEC[5],SEC[6]];oo.el.querySelectorAll('.sg>div').forEach((d,i)=>{d.style.width=(clamp((t-st[i])/(st[i+1]-st[i]))*100)+'%'})}});
A({t0:0,t1:SEC[8],x:840,y:162,w:440,cls:'noshadow',enter:'fade',din:.01,float:0,z:600,html:`<div style="display:inline-block;font:700 20px/1 P;color:#fff;background:rgba(255,255,255,.14);border:2px solid rgba(232,207,159,.5);border-radius:999px;padding:10px 20px">उदाहरण · अंदाजे आकडे</div>`});

// ================= HOOK 0 - 8.0 =================
CUT('B1_old_building.jpg',-.3,2.5,{s:1.15,ds:-.08,fy:900,cut:false});
CUT('B3_new_tower.jpg',2.5,5.0,{s:1.2,ds:-.1,fy:800});
CUT('B1b_old_building.jpg',5.0,SEC[1],{s:1.1,fy:900,filter:'brightness(.6) saturate(.8)'});
TINT(0,SEC[1],NAVY,.2);
A({t0:0,t1:2.5,x:540,y:560,w:900,cls:'chipw',html:`<span class="pill p-glass" style="font:900 84px/1 P;padding:28px 50px 22px">जुनं · 300 sq.ft</span>`,enter:'fade',din:.01,z:55,float:0});
A({t0:L(2.5),t1:5.0,x:540,y:560,w:900,cls:'chipw',html:`<span class="pill p-gold" style="font:900 84px/1 P;padding:28px 50px 22px">नवं · 400 sq.ft</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.6,z:55,float:0});
punch(L(2.8),.06);
BAN(L(4.6),5.0,860,'फुकट!',{fs:96,rot:-6});
BIG(L(5.0),SEC[1],520,'Builder<br>वेडा आहे का?',{fs:80});
A({t0:L(6.3),t1:SEC[1],x:540,y:1180,w:360,img:'O20_builder_chair.png',enter:'rise',din:.4,sfx:'thud',sfxv:.5,float:.15,z:42});
A({t0:L(6.3),t1:SEC[1],x:560,y:930,w:230,img:'O24_hard_hat.png',enter:'drop',din:.5,sfx:null,float:.1,z:44});
A({t0:L(7.2),t1:SEC[1],x:540,y:1500,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 60px/1 P;padding:24px 46px 18px">आज तुम्ही builder 👷</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.6,z:60,float:0});
punch(L(7.6),.06);

// ================= SETUP 8.0 - 14.1 =================
CUT('B1_old_building.jpg',SEC[1],10.9,{s:1.05,cut:false});
CUT('B1_old_building.jpg',10.9,SEC[2],{s:1.5,fx:420,fy:1350});
TINT(SEC[1],SEC[2],NAVY,.15);
RULE('समजा…',SEC[1]+.05,SEC[2]);
A({t0:L(9.1),t1:SEC[2],x:330,y:520,w:500,cls:'chipw',html:`<span class="pill p-gold" style="font:900 58px/1 P;padding:22px 40px 16px">30 flats</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:55,float:0});
A({t0:L(10.1),t1:SEC[2],x:760,y:520,w:500,cls:'chipw',html:`<span class="pill p-glass" style="font:900 52px/1 P;padding:22px 36px 16px">40 वर्षं जुनी</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:55,float:0});
GL(L(11.8),SEC[2],540,1250,760,`<div style="font:700 34px/1.3 P;color:#6b5a45">Plot</div><div style="font:900 96px/1.1 P;color:${INK}">≈ 10,000 sq.ft</div><div style="margin:14px auto 0;width:220px;height:140px;border:6px dashed #c9a66f;border-radius:10px"></div>`,{white:true,pad:'22px 30px',enter:'up',din:.35,float:0});
sfx(L(12.8),'pen',.5);

// ================= DECISION 1 · पाडा (14.1 - 22.5) =================
CUT('B2_demolition.jpg',SEC[2],16.4,{s:1.05,cut:false});
CUT('B2_demolition.jpg',16.4,18.9,{s:1.5,fx:560,fy:1150});
CUT('B2_demolition.jpg',18.9,SEC[3],{s:1.3,fy:700,filter:'brightness(.55) saturate(.8)'});
TINT(SEC[2],SEC[3],NAVY,.15);
RULE('निर्णय 1 · पाडा!',SEC[2]+.05,SEC[3]);
BAN(L(15.7),L(16.4),900,'पाडा! 💥',{fs:96,rot:-5});shake(L(15.7)+.05,16);
PILL(L(16.4),SEC[3],540,430,'नव्या नियमाने · त्याच plot वर','p-glass',{st:'font:800 40px/1 P',z:500,float:0});
A({t0:L(18.2),t1:SEC[3],x:540,y:900,w:900,cls:'noshadow',enter:'up',din:.3,float:0,z:50,
  html:`<div style="display:flex;align-items:flex-end;justify-content:center;gap:60px;height:420px">
   <div style="text-align:center"><div style="width:180px;height:120px;background:rgba(255,255,255,.25);border:4px solid #fff;border-radius:10px"></div><div style="font:800 40px/1.4 P;color:#fff">जुनं · 1×</div></div>
   <div style="font:900 80px P;color:#fff;padding-bottom:60px">→</div>
   <div style="text-align:center"><div class="b3" style="width:180px;height:360px;display:flex;flex-direction:column-reverse;gap:6px">${[1,2,3].map(()=>`<div class="bk" style="flex:1;background:linear-gradient(180deg,#f2dfb6,#c9a66f);border-radius:10px;transform:scaleY(0);transform-origin:bottom"></div>`).join('')}</div><div style="font:900 40px/1.4 P;color:#fff">नवं · 3×</div></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.bk').forEach((e,i)=>{e.style.transform=`scaleY(${E.back(clamp((t-L(18.9)-i*.15)/.3))})`})}});
[0,1,2].forEach(i=>sfx(L(18.9)+i*.15,'pop',.45));
NUMCARD(L(20.8),SEC[3],1400,'एकूण बांधकाम',{fs:100,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent=fmt(32000*E.out(clamp((t-L(20.8))/.8)))+' sq.ft'}});
sfx(L(20.8),'ticks',.5);sfx(L(21.6),'impact',.55);punch(L(21.6),.06);

// ================= DECISION 2 · सभासदांना (22.5 - 29.2) =================
CUT('B3_new_tower.jpg',SEC[3],25.0,{s:1.05,cut:false});
CUT('B3_new_tower.jpg',25.0,27.2,{s:1.5,fx:700,fy:700});
CUT('B3_new_tower.jpg',27.2,SEC[4],{s:1.35,fy:1300,filter:'brightness(.6) saturate(.9)'});
TINT(SEC[3],SEC[4],NAVY,.15);
RULE('निर्णय 2 · सभासदांना',SEC[3]+.05,SEC[4]);
PILL(L(23.3),SEC[4],540,430,'30 सभासद × 400 sq.ft','p-glass',{st:'font:900 48px/1 P',z:500,float:0});
A({t0:L(23.3),t1:SEC[4],x:540,y:900,w:960,cls:'noshadow',enter:'up',din:.35,float:0,z:50,
  html:`<div style="font:800 36px/1.4 P;color:#fff;text-align:center;margin-bottom:10px">32,000 sq.ft</div>
   <div style="position:relative;height:130px;border-radius:20px;overflow:hidden;border:4px solid rgba(255,255,255,.8);background:rgba(255,255,255,.12)">
    <div class="m" style="position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(180deg,#ffffff,#d9dde4);display:flex;align-items:center;justify-content:center;font:900 40px P;color:${INK}"></div>
    <div class="s" style="position:absolute;right:0;top:0;bottom:0;width:62.5%;background:linear-gradient(180deg,#f2dfb6,#c9a66f);display:flex;align-items:center;justify-content:center;font:900 40px P;color:${INK};opacity:0"></div></div>
   <div style="display:flex;justify-content:space-between;margin-top:12px;font:800 34px P;color:#fff"><span class="ml" style="opacity:0">सभासद</span><span class="sl" style="opacity:0">उरलेलं</span></div>`,
  draw:(t,lt,oo)=>{const m=oo.el.querySelector('.m');m.style.width=(37.5*E.out(clamp((t-L(25.0))/.8)))+'%';m.textContent=t>=L(26.4)?'12,000':'';
   oo.el.querySelector('.ml').style.opacity=t>=L(26.4)?1:0;const s=oo.el.querySelector('.s');s.style.opacity=t>=L(27.6)?1:0;s.textContent='20,000';oo.el.querySelector('.sl').style.opacity=t>=L(27.6)?1:0}});
sfx(L(26.4),'pop',.5);
BIG(L(27.6),SEC[4],1300,'उरले <span style="font-size:110px">20,000</span> sq.ft!',{fs:64,sfx:'impact',sfxv:.55});punch(L(27.6),.06);

// ================= DECISION 3 · विका (29.2 - 34.0) =================
TINT(SEC[4],SEC[6],DARK,.2);
RULE('निर्णय 3 · विका!',SEC[4]+.05,SEC[5]);
A({t0:L(30.2),t1:SEC[5],x:540,y:1000,w:560,img:'O22_rupee_bundles.png',enter:'rise',din:.45,sfx:'thud',sfxv:.5,float:.2,z:42});
PILL(L(30.7),SEC[5],540,560,'₹10,000 / sq.ft','p-glass',{st:'font:900 56px/1 P;padding:22px 40px 16px',z:500,float:0});
A({t0:L(32.6),t1:SEC[5],x:540,y:1420,w:1000,cls:'chipw',html:`<span class="pill p-gold n" style="font:900 110px/1 P;padding:30px 56px 22px">₹0</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.7,z:60,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+Math.round(20*E.out(clamp((t-L(32.6))/.7)))+' कोटी'}});
sfx(L(32.6),'ticks',.5);punch(L(33.2),.08);

// ================= खर्च + नफा (34.0 - 44.2) : the builder's ledger =================
RULE('तुमचा हिशोब',SEC[5]+.05,SEC[6]);
const LED=[['विक्री','+ ₹20 कोटी',34.0,'#1f9a52'],['बांधकाम','− ₹9.5 कोटी',36.0,'#c92a1e'],['3 वर्षांचं भाडं','− ₹1.5 कोटी',38.3,'#c92a1e'],['परवानग्या + इतर','− ₹3 कोटी',40.8,'#c92a1e']];
A({t0:L(34.0),t1:SEC[6],x:540,y:900,w:1020,img:'O21_ledger.png',enter:'zoom',din:.4,sfx:'paper',sfxv:.6,float:.05,z:40,
  html:`<div style="position:absolute;left:12%;right:53%;top:31%;text-align:left;font:900 38px/1.2 P;color:${INK}">${LED.map(r=>`<div class="lr" style="margin-bottom:18px;clip-path:inset(0 100% 0 0)"><div style="font:700 28px P;color:#6b5a45">${r[0]}</div><div style="color:${r[3]}">${r[1]}</div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.lr').forEach((e,i)=>{const p=clamp((t-L(LED[i][2]))/.4);e.style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`});
}});
LED.forEach(r=>sfx(L(r[2])+(r[2]===34.0?.3:0),'pen',.5));
A({t0:L(36.0),t1:L(41.7),x:840,y:1420,w:300,img:'O23_calculator.png',enter:'up',din:.35,sfx:null,float:.2,z:44,fn:(t,lt)=>({r:-8})});
BIG(L(41.7),SEC[6],1400,'तुमचा नफा?',{fs:70,sfx:'swoosh',sfxv:.4});
A({t0:L(43.2),t1:SEC[6],x:540,y:1560,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 96px/1 P;padding:28px 54px 22px">≈ ₹6 कोटी</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.8,z:62,float:0});
punch(L(43.2),.09);flash(L(43.2),.45,'#fff4dc');

// ================= FLIP · आता परत सभासद (44.2 - 53.6) =================
CUT('B4_members_meeting.jpg',SEC[6],47.5,{s:1.05,cut:false,filter:'brightness(.75) saturate(.9)'});
CUT('B4_members_meeting.jpg',47.5,50.0,{s:1.45,fx:540,fy:1050,filter:'brightness(.6) saturate(.85)'});
CUT('B4_members_meeting.jpg',50.0,SEC[7],{s:1.25,fy:900,filter:'brightness(.55) saturate(.85)'});
TINT(SEC[6],SEC[7],NAVY,.15);
A({t0:L(44.2),t1:L(45.7),x:540,y:900,w:360,img:'O20_builder_chair.png',enter:'fade',din:.05,sfx:'whoosh',sfxv:.6,float:0,z:42,fn:(t,lt)=>({ry:lerp(0,180,E.inout(clamp(lt/.6)))})});
A({t0:L(45.0),t1:SEC[7],x:540,y:430,w:1040,cls:'chipw',html:`<span class="pill p-gold" style="font:900 56px/1 P;padding:22px 46px 16px">आता तुम्ही सभासद 🏠</span>`,enter:'down',din:.35,sfx:'impact',sfxv:.5,z:500,float:0});
A({t0:L(45.7),t1:L(49.7),x:540,y:980,w:640,img:'O25_balance_scale.png',enter:'rise',din:.4,sfx:'thud',sfxv:.5,float:0,z:42,
  fn:(t)=>({r:t>=L(48.3)?-7*E.back(clamp((t-L(48.3))/.5)):0})});
A({t0:L(46.4),t1:L(49.7),x:300,y:1290,w:420,cls:'chipw',html:`<span class="pill p-gold" style="font:900 46px/1 P;padding:18px 30px 14px">Builder · ₹6 कोटी</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:55,float:0,
  fn:(t)=>({dy:t>=L(48.3)?60*E.back(clamp((t-L(48.3))/.5)):0})});
A({t0:L(48.3),t1:L(49.7),x:780,y:1290,w:420,cls:'chipw',html:`<span class="pill p-glass" style="font:900 46px/1 P;padding:18px 30px 14px">तुम्ही · +100 sq.ft</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:55,float:0,
  fn:(t)=>({dy:-60*E.back(clamp((t-L(48.3))/.5))})});
BAN(L(49.2),L(49.7),1520,'फक्त?',{fs:72,rot:-5});
[['📐','जास्त जागा',50.0],['🏦','Corpus',51.0],['🏠','भाडं',51.8]].forEach(([ic,tx,k],i)=>
  GL(L(k),SEC[7],540,720+i*190,760,`<div style="display:flex;align-items:center;gap:24px;text-align:left"><div style="width:90px;height:90px;flex:none;border-radius:22px;background:linear-gradient(180deg,#f2dfb6,#c9a66f);display:flex;align-items:center;justify-content:center;font-size:48px">${ic}</div><div style="font:900 54px/1.2 P;color:${INK}">${tx}</div></div>`,{white:true,pad:'18px 28px',enter:'left',din:.35,float:.05,sfx:'pop',sfxv:.5}));
A({t0:L(52.2),t1:SEC[7],x:540,y:1340,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 60px/1 P;padding:24px 46px 18px">हिशोब करूनच मागा!</span>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.8,z:60,float:0});
shake(L(52.2)+.05,8);

// ================= CTA (53.6 - 56.2) =================
CUT('B3_new_tower.jpg',SEC[7],SEC[8],{s:1.15,fy:800,filter:'brightness(.5) saturate(.85)',cut:false});
TINT(SEC[7],SEC[8],NAVY,.15);
GL(L(53.6),SEC[8],540,560,940,`<div style="font:800 54px/1.35 P;color:${INK}">तुमच्या society ला<br>किती जागा मिळाली?</div>`,{white:true,pad:'30px 36px',float:0,sfx:null,enter:'zoom',din:.3});
COMMENT_BOX(L(54.6),SEC[8]-.05,L(55.0),55.75,'450 sq.ft',{y:1300,typeDur:.4});

// ================= OUTRO (56.2 - END) =================
TXT(L(56.4),END+1,540,420,`<div style="font:800 62px/1.3 P;color:#fff">अशाच हिशोबांसाठी</div>`,{enter:'down',din:.4,float:0,sfx:null});
A({t0:SEC[8],t1:END+1,x:540,y:900,w:820,cls:'gl w',html:`<div style="padding:44px 56px 38px"><img src="a/logo_gold.png" style="width:100%;filter:none"></div>`,enter:'zoom',din:.5,sfx:'whoosh',sfxv:.5,z:50,float:0});
FOLLOW_FLIP(L(58.1),END+1,58.7,{y:1380,col:'#c9a66f'});
A({t0:57.2,t1:END+1,x:540,y:1540,w:980,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 22px/1.5 P;color:rgba(255,255,255,.8)">* उदाहरण: खरे आकडे plot, FSI, रस्ता, बाजारभाव, सरकारी premium / CIDCO वाटा यावर ठरतात<br>बांधकाम खर्च, भाडं, इतर खर्च अंदाजे · आर्थिक / कायदेशीर सल्ला नाही</div>`});
}
