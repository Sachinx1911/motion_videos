const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - ₹50 लाख कर्ज, परत किती? ROLE-PLAY ("आज तुम्ही bank"). Look = Index II v3b (navy + gold, white text, big cut-outs).
// Transition for this reel: VAULT RING iris (bank vault) on the main cuts. Every item on its word (L = cue - 0.12).
function buildScenes(){
const END=56.6;window.END=END;
const L=t=>t-.12;
const SEC=[0,8.0,13.9,18.6,26.8,34.4,40.5,49.2,51.6,END];
HOOKS.push(t=>{let i=0;while(i<SEC.length-2&&t>=SEC[i+1])i++;const p=clamp((t-SEC[i])/(SEC[i+1]-SEC[i]));document.getElementById('stage').style.transform=`scale(${1+.04*E.inout(p)})`});
BOKEH_ON=t=>(t<SEC[1])?0:1;
const INK='#0d1729';
const NAVY='linear-gradient(180deg,rgba(13,26,51,.8),rgba(13,26,51,.32) 38%,rgba(13,26,51,.28) 62%,rgba(13,26,51,.88))';
const DARK='linear-gradient(180deg,rgba(13,26,51,.88),rgba(13,26,51,.72) 50%,rgba(13,26,51,.92))';
const FOCUS=[[L(29.1),L(30.6)],[L(32.0),L(34.3)],[L(47.3),L(49.1)]];
const bgF=(base)=>t=>{let b=0;for(const [a,c] of FOCUS){if(t>=a-.2&&t<=c+.2)b=Math.max(b,Math.min(clamp((t-a+.2)/.25),clamp((c+.2-t)/.25)))}return base+(b>0?` blur(${(b*5).toFixed(1)}px)`:'')};
const CUT=(img,t0,t1,o={})=>{const s=o.s||1.0,s1=s+(o.ds===undefined?.06:o.ds),fx=o.fx===undefined?540:o.fx,fy=o.fy===undefined?960:o.fy;
  const cx=v=>Math.max(-540*(v-1),Math.min(540*(v-1),-(fx-540)*v)),cy=v=>Math.max(-960*(v-1),Math.min(960*(v-1),-(fy-960)*v));
  BG({img,t0,t1,s0:s,s1,x0:cx(s),x1:cx(s1),y0:cy(s),y1:cy(s1),fade:o.fade||.14,filter:bgF(o.filter||'brightness(.92) saturate(.95)')});
  if(o.cut!==false&&t0>0){punch(t0,.025);sfx(t0,'swoosh',.15)}};
const BAN=(t0,t1,y,txt,o={})=>{A({t0,t1,x:o.x||540,y,w:1000,cls:'chipw',html:`<span class="pill p-red" style="font:900 ${o.fs||52}px/1.15 P;padding:24px 44px 18px;transform:rotate(${o.rot||-3}deg);display:inline-block;white-space:normal">${txt}</span>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.85,z:60,float:0});shake(t0+.05,10)};
function RULE(n,t0,t1){A({t0,t1,x:540,y:250,w:1040,cls:'chipw',html:`<span class="pill p-gold" style="font:900 48px/1 P;padding:20px 46px 14px">${n}</span>`,enter:'down',din:.35,sfx:null,z:500,float:.1})}
const BIG=(t0,t1,y,html,o={})=>TXT(t0,t1,o.x||540,y,`<div style="font:900 ${o.fs||72}px/1.2 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.8)">${html}</div>`,Object.assign({enter:'pop',din:.3,sfx:null,z:55,float:0},o));
const GOLD=(t0,t1,y,txt,o={})=>A({t0,t1,x:o.x||540,y,w:1040,cls:'chipw',html:`<span class="pill p-gold n" style="font:900 ${o.fs||96}px/1 P;padding:28px 54px 22px">${txt}</span>`,enter:'zoom',din:.3,sfx:o.sfx===undefined?'impact':o.sfx,sfxv:.7,z:62,float:0,draw:o.draw});
const fmt=v=>Math.round(v).toLocaleString('en-IN');

// ---------- transitions ----------
RINGT(SEC[1]);SWEEP(SEC[2]);RINGT(SEC[4]);BARS(SEC[5]);BLINDS(SEC[6]);SWEEP(SEC[7]);

// ---------- HUD ----------
A({t0:0,t1:SEC[8],x:128,y:108,w:190,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});
A({t0:SEC[1],t1:SEC[6],x:680,y:104,w:660,cls:'noshadow',enter:'fade',din:.4,float:0,z:600,
  html:`<div style="display:flex;gap:12px">${[1,2,3,4,5].map(()=>`<div class="sg" style="flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden"><div style="height:100%;width:0;background:linear-gradient(90deg,#f2dfb6,#c9a66f);box-shadow:0 0 12px #e8cf9f"></div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{const st=[SEC[1],SEC[2],SEC[3],SEC[4],SEC[5],SEC[6]];oo.el.querySelectorAll('.sg>div').forEach((d,i)=>{d.style.width=(clamp((t-st[i])/(st[i+1]-st[i]))*100)+'%'})}});
A({t0:0,t1:SEC[8],x:840,y:162,w:440,cls:'noshadow',enter:'fade',din:.01,float:0,z:600,html:`<div style="display:inline-block;font:700 20px/1 P;color:#fff;background:rgba(255,255,255,.14);border:2px solid rgba(232,207,159,.5);border-radius:999px;padding:10px 20px">उदाहरण · 20 वर्षं · 8.5%</div>`});

// ================= HOOK 0 - 8.0 =================
CUT('L1_bank_hall.jpg',-.3,2.8,{s:1.12,ds:-.07,cut:false});
CUT('L1_bank_hall.jpg',2.8,5.8,{s:1.5,fx:540,fy:1300});
CUT('L1_bank_hall.jpg',5.8,SEC[1],{s:1.2,fy:700,filter:'brightness(.55) saturate(.8)'});
TINT(0,SEC[1],NAVY,.2);
A({t0:0,t1:2.8,x:540,y:620,w:640,img:'O22_rupee_bundles.png',enter:'fade',din:.01,sfx:null,float:.15,z:40});
A({t0:0,t1:5.8,x:540,y:1150,w:1040,cls:'chipw',html:`<span class="pill p-glass n" style="font:900 96px/1 P;padding:28px 54px 22px">Bank देते ₹50 लाख</span>`,enter:'fade',din:.01,z:60,float:0,
  draw:(t,lt,oo)=>{const n=oo.el.querySelector('.n');if(t<L(2.8)){n.innerHTML='Bank देते ₹50 लाख';n.className='pill p-glass n';return}
   n.className='pill p-gold n';const v=50+54.14*E.out(clamp((t-L(4.2))/1.2));n.innerHTML=t<L(4.2)?'परत घेते… ?':(v>=100?'₹'+(v/100).toFixed(2)+' कोटी':'₹'+Math.round(v)+' लाख')}});
sfx(L(4.2),'ticks',.55);sfx(L(5.0),'impact',.7);punch(L(5.0),.08);shake(L(5.0)+.05,8);
BIG(L(2.1),5.8,560,'20 वर्षांत…',{fs:84});
BIG(L(5.8),SEC[1],520,'कसं?',{fs:110,sfx:'pop',sfxv:.5});
A({t0:L(6.3),t1:SEC[1],x:540,y:1000,w:520,img:'O30_vault_door.png',enter:'spin',din:.5,sfx:'thud',sfxv:.55,float:.1,z:42});
A({t0:L(6.7),t1:SEC[1],x:540,y:1500,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 64px/1 P;padding:24px 48px 18px">आज तुम्ही bank 🏦</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.6,z:60,float:0});
punch(L(7.4),.06);

// ================= SETUP 8.0 - 13.9 =================
CUT('L2_loan_desk.jpg',SEC[1],10.8,{s:1.05,cut:false});
CUT('L2_loan_desk.jpg',10.8,SEC[2],{s:1.55,fx:760,fy:1180});
TINT(SEC[1],SEC[2],NAVY,.15);
RULE('समजा, ग्राहक आला',SEC[1]+.05,SEC[2]);
A({t0:L(10.0),t1:SEC[2],x:330,y:560,w:520,cls:'chipw',html:`<span class="pill p-gold" style="font:900 62px/1 P;padding:22px 40px 16px">₹50 लाख</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.55,z:55,float:0});
A({t0:L(10.8),t1:SEC[2],x:760,y:560,w:500,cls:'chipw',html:`<span class="pill p-glass" style="font:900 56px/1 P;padding:22px 36px 16px">20 वर्षं</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.55,z:55,float:0});
A({t0:L(10.0),t1:SEC[2],x:540,y:1020,w:460,img:'O31_loan_file.png',enter:'drop',din:.45,sfx:'thud',sfxv:.5,float:.15,z:42});
GOLD(L(12.9),SEC[2],1440,'व्याज 8.5%',{fs:84});

// ================= DECISION 1 · EMI (13.9 - 18.6) =================
TINT(SEC[2],SEC[4],DARK,.2);
RULE('निर्णय 1 · EMI',SEC[2]+.05,SEC[3]);
BIG(L(15.5),SEC[3],600,'दर महिन्याला',{fs:70});
GL(L(16.8),SEC[3],540,960,860,`<div style="font:700 34px/1.3 P;color:#6b5a45">EMI</div><div class="n" style="font:900 140px/1.1 P;color:${INK}">₹0</div>`,{white:true,pad:'26px 30px',enter:'zoom',din:.3,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(43391*E.out(clamp((t-L(16.8))/.9)))}});
sfx(L(16.8),'ticks',.5);sfx(L(17.7),'impact',.55);punch(L(17.7),.06);
A({t0:L(16.8),t1:SEC[3],x:540,y:1380,w:1000,cls:'noshadow',enter:'up',din:.35,float:0,z:45,
  html:`<div style="display:flex;justify-content:center;gap:10px">${Array.from({length:12},(_,i)=>`<div class="m" style="width:62px;height:62px;border-radius:12px;background:rgba(255,255,255,.12);border:2px solid rgba(232,207,159,.5);color:#fff;font:800 24px/58px P;text-align:center;opacity:.25">${i+1}</div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.m').forEach((e,i)=>{const on=lt>.3+i*.09;e.style.opacity=on?1:.25;e.style.background=on?'linear-gradient(180deg,#f2dfb6,#c9a66f)':'rgba(255,255,255,.12)';e.style.color=on?INK:'#fff'})}});

// ================= गंमत · first EMI split (18.6 - 26.8) =================
RULE('आता गंमत बघा',SEC[3]+.05,SEC[4]);
PILL(L(19.6),SEC[4],540,430,'पहिला EMI · ₹43,391','p-glass',{st:'font:900 50px/1 P',z:500,float:0});
A({t0:L(19.6),t1:SEC[4],x:540,y:900,w:960,cls:'noshadow',enter:'up',din:.35,float:0,z:50,
  html:`<div style="position:relative;height:200px;border-radius:24px;overflow:hidden;border:4px solid rgba(255,255,255,.85);background:rgba(255,255,255,.12)">
    <div class="i" style="position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(180deg,#ff7d6e,#e8382a);display:flex;align-items:center;justify-content:center;font:900 54px P;color:#fff"></div>
    <div class="p" style="position:absolute;right:0;top:0;bottom:0;width:18.4%;background:linear-gradient(180deg,#4fe08a,#1f9a52);display:flex;align-items:center;justify-content:center;font:900 32px P;color:#fff;opacity:0">₹8k</div></div>
   <div style="display:flex;justify-content:space-between;margin-top:16px;font:800 40px P;color:#fff"><span class="il" style="opacity:0">व्याज · 82%</span><span class="pl" style="opacity:0">मुद्दल</span></div>`,
  draw:(t,lt,oo)=>{const i=oo.el.querySelector('.i');i.style.width=(81.6*E.out(clamp((t-L(21.1))/.9)))+'%';i.textContent=t>=L(21.6)?'₹35,417':'';
   oo.el.querySelector('.il').style.opacity=t>=L(23.7)?1:0;oo.el.querySelector('.p').style.opacity=t>=L(24.6)?1:0;oo.el.querySelector('.pl').style.opacity=t>=L(24.6)?1:0}});
sfx(L(21.1),'ticks',.5);
BAN(L(23.0),SEC[4],1250,'फक्त व्याज!',{fs:72,rot:-5});
A({t0:L(25.0),t1:SEC[4],x:820,y:1520,w:300,img:'O32_hourglass.png',enter:'up',din:.35,sfx:'swoosh',sfxv:.4,float:0,z:44,fn:(t,lt)=>({r:Math.sin(lt*2)*4})});
BIG(L(25.8),SEC[4],1500,'हळूहळू…',{fs:64,x:330});

// ================= 20 वर्षांनी हिशोब (26.8 - 34.4) =================
CUT('L3_family_years.jpg',SEC[4],29.1,{s:1.05,cut:false,filter:'brightness(.8) saturate(.9)'});
CUT('L3_family_years.jpg',29.1,32.0,{s:1.5,fx:400,fy:600,filter:'brightness(.6) saturate(.85)'});
CUT('L3_family_years.jpg',32.0,SEC[5],{s:1.3,fx:600,fy:1200,filter:'brightness(.55) saturate(.85)'});
TINT(SEC[4],SEC[5],NAVY,.15);
RULE('20 वर्षांनी हिशोब',SEC[4]+.05,SEC[5]);
GOLD(L(29.1),SEC[5],560,'₹1.04 कोटी',{fs:104,draw:(t,lt,oo)=>{const v=104.14*E.out(clamp((t-L(29.1))/.9));oo.el.querySelector('.n').textContent=v>=100?'₹'+(v/100).toFixed(2)+' कोटी':'₹'+Math.round(v)+' लाख'}});
sfx(L(29.1),'ticks',.5);
A({t0:L(30.7),t1:SEC[5],x:540,y:1180,w:760,cls:'noshadow',enter:'up',din:.35,float:0,z:50,
  html:`<div style="display:flex;align-items:flex-end;justify-content:center;gap:70px;height:520px">
   <div style="text-align:center;width:240px"><div class="b1" style="height:250px;border-radius:16px 16px 0 0;background:linear-gradient(180deg,#4fe08a,#1f9a52);transform-origin:bottom;transform:scaleY(0);display:flex;align-items:flex-start;justify-content:center;padding-top:14px;font:900 46px P;color:#fff">₹50 L</div><div style="font:800 38px/1.5 P;color:#fff">मुद्दल</div></div>
   <div style="text-align:center;width:240px"><div class="b2" style="height:270px;border-radius:16px 16px 0 0;background:linear-gradient(180deg,#ff7d6e,#e8382a);transform-origin:bottom;transform:scaleY(0);display:flex;align-items:flex-start;justify-content:center;padding-top:14px;font:900 46px P;color:#fff">₹54 L</div><div style="font:800 38px/1.5 P;color:#fff">व्याज</div></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.b1').style.transform=`scaleY(${E.back(clamp((t-L(30.7))/.4))})`;oo.el.querySelector('.b2').style.transform=`scaleY(${E.back(clamp((t-L(32.0))/.45))})`}});
sfx(L(32.0),'impact',.6);punch(L(32.0),.07);
BAN(L(32.9),SEC[5],1600,'कर्जापेक्षाही जास्त!',{fs:58,rot:-4});

// ================= rate +0.25% (34.4 - 40.5) =================
RULE('Rate वाढला तर?',SEC[5]+.05,SEC[6]);
A({t0:L(35.4),t1:SEC[6],x:540,y:560,w:1000,cls:'chipw',html:`<span class="pill p-glass n" style="font:900 80px/1 P;padding:26px 50px 20px">8.5%</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:55,float:0,
  draw:(t,lt,oo)=>{const n=oo.el.querySelector('.n');n.textContent=t>=L(36.0)?'8.5% → 8.75%  ▲':'+ 0.25%';n.className=t>=L(36.0)?'pill p-red n':'pill p-glass n'}});
GL(L(36.5),SEC[6],540,880,800,`<div style="display:flex;align-items:center;justify-content:center;gap:24px"><div style="font:900 54px/1.2 P;color:${INK}">EMI तोच</div><div style="width:64px;height:64px">${IC.check}</div></div>`,{white:true,pad:'22px 28px',enter:'left',din:.35,float:0});
A({t0:L(37.4),t1:SEC[6],x:540,y:1230,w:300,img:'O32_hourglass.png',enter:'drop',din:.45,sfx:'thud',sfxv:.5,float:0,z:44,fn:(t,lt)=>({r:t>=L(38.1)?180*E.inout(clamp((t-L(38.1))/.6)):0})});
GOLD(L(38.9),SEC[6],1540,'+ 1 वर्ष जास्त!',{fs:80});

// ================= FLIP · आता ग्राहक (40.5 - 49.2) =================
CUT('L4_couple_phone.jpg',SEC[6],44.3,{s:1.05,cut:false,filter:'brightness(.8) saturate(.95)'});
CUT('L4_couple_phone.jpg',44.3,47.3,{s:1.55,fx:420,fy:1000,filter:'brightness(.62) saturate(.9)'});
CUT('L4_couple_phone.jpg',47.3,SEC[7],{s:1.3,fx:500,fy:1300,filter:'brightness(.55) saturate(.85)'});
TINT(SEC[6],SEC[7],NAVY,.15);
A({t0:L(41.2),t1:SEC[7],x:540,y:430,w:1040,cls:'chipw',html:`<span class="pill p-gold" style="font:900 56px/1 P;padding:22px 46px 16px">आता तुम्ही ग्राहक 🏠</span>`,enter:'down',din:.35,sfx:'impact',sfxv:.5,z:500,float:0});
A({t0:L(41.8),t1:L(45.1),x:540,y:820,w:1000,cls:'noshadow',enter:'up',din:.35,float:0,z:50,
  html:`<div style="font:800 40px/1.4 P;color:#fff;text-align:center;margin-bottom:12px">दर वर्षी</div><div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;width:1000px">${Array.from({length:13},(_,i)=>`<div class="m" style="width:62px;height:62px;border-radius:12px;background:${i<12?'rgba(255,255,255,.85)':'linear-gradient(180deg,#f2dfb6,#c9a66f)'};color:${INK};font:900 ${i<12?24:34}px/62px P;text-align:center;${i===12?'opacity:0;':''}">${i<12?i+1:'+1'}</div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{const e=oo.el.querySelectorAll('.m')[12];const p=clamp((t-L(43.0))/.35);e.style.opacity=p;e.style.transform=`scale(${p>0?1+.4*Math.sin(p*Math.PI)+0:0})`}});
sfx(L(43.0),'coin',.6);punch(L(43.5),.05);
A({t0:L(44.7),t1:SEC[7],x:540,y:880,w:960,cls:'noshadow',enter:'up',din:.3,float:0,z:50,
  html:`<div style="font:800 38px/1.4 P;color:#fff;text-align:center">कर्ज संपेल</div><div style="position:relative;height:90px;border-radius:18px;background:rgba(255,255,255,.15);border:3px solid rgba(255,255,255,.7);overflow:hidden;margin-top:8px"><div class="y" style="position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,#f2dfb6,#c9a66f);display:flex;align-items:center;justify-content:flex-end;padding-right:24px;font:900 48px P;color:${INK}">20 वर्षं</div></div>`,
  draw:(t,lt,oo)=>{const p=E.inout(clamp((t-L(45.1))/.8));const y=oo.el.querySelector('.y');y.style.width=(100-16.25*p)+'%';y.textContent=p>.5?'16.75 वर्षं':'20 वर्षं'}});
sfx(L(45.1),'swoosh',.5);
A({t0:L(47.3),t1:SEC[7],x:540,y:1330,w:420,img:'O33_piggy_bank.png',enter:'rise',din:.45,sfx:'coins',sfxv:.6,float:.15,z:44});
GOLD(L(47.3),SEC[7],1600,'₹10 लाख+ वाचले!',{fs:76,sfx:'impact'});punch(L(48.3),.07);flash(L(47.3),.35,'#fff4dc');

// ================= CTA (49.2 - 51.6) =================
CUT('L1_bank_hall.jpg',SEC[7],SEC[8],{s:1.15,fy:800,filter:'brightness(.5) saturate(.85)',cut:false});
TINT(SEC[7],SEC[8],NAVY,.15);
GL(L(49.2),SEC[8],540,560,940,`<div style="font:800 54px/1.35 P;color:${INK}">तुमचा home loan<br>किती वर्षांचा आहे?</div>`,{white:true,pad:'30px 36px',float:0,sfx:null,enter:'zoom',din:.3});
COMMENT_BOX(L(50.0),SEC[8]-.05,L(50.3),51.2,'20 वर्षं',{y:1300,typeDur:.35});

// ================= OUTRO (51.6 - END) =================
TXT(L(51.9),END+1,540,420,`<div style="font:800 62px/1.3 P;color:#fff">अशाच हिशोबांसाठी</div>`,{enter:'down',din:.4,float:0,sfx:null});
A({t0:SEC[8],t1:END+1,x:540,y:900,w:820,cls:'gl w',html:`<div style="padding:44px 56px 38px"><img src="a/logo_gold.png" style="width:100%;filter:none"></div>`,enter:'zoom',din:.5,sfx:'whoosh',sfxv:.5,z:50,float:0});
FOLLOW_FLIP(L(53.6),END+1,54.3,{y:1380,col:'#c9a66f'});
A({t0:52.6,t1:END+1,x:540,y:1540,w:980,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 22px/1.5 P;color:rgba(255,255,255,.8)">* उदाहरण: ₹50 लाख, 20 वर्षं, 8.5% (नोव्हें 2026 मध्ये बँकांचे दर साधारण 7.5-8.8%)<br>Prepayment चे नियम बँकेत तपासा · आर्थिक सल्ला नाही</div>`});
}
