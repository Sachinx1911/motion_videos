const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - विजय vs अमित (भाडं की घर?). SAME STYLE AS Index II v3b: navy + gold, photos behind, big cut-outs, numbered pills,
// progress bar, big transitions, stage always zooming. Every item lands on its spoken word (L = cue - 0.12).
function buildScenes(){
const END=75.6;window.END=END;
const L=t=>t-.12;
const SEC=[0,10.1,20.3,23.6,31.2,42.6,53.9,64.3,69.2,71.5,END];
HOOKS.push(t=>{let i=0;while(i<SEC.length-2&&t>=SEC[i+1])i++;const p=clamp((t-SEC[i])/(SEC[i+1]-SEC[i]));document.getElementById('stage').style.transform=`scale(${1+.04*E.inout(p)})`});
BOKEH_ON=t=>(t<SEC[1])?0:1;
const INK='#0d1729';const fmt=v=>Math.round(v).toLocaleString('en-IN');
const NAVY='linear-gradient(180deg,rgba(13,26,51,.78),rgba(13,26,51,.32) 38%,rgba(13,26,51,.28) 62%,rgba(13,26,51,.86))';
const DARK='linear-gradient(180deg,rgba(13,26,51,.86),rgba(13,26,51,.66) 50%,rgba(13,26,51,.9))';
const PH=(img,t0,t1,o={})=>{BG(Object.assign({img,t0,t1,s0:1.14,s1:1.02,fade:.2,filter:'brightness(.9) saturate(.95)'},o));TINT(t0,t1,o.dark?DARK:NAVY,.2)};
const BAN=(t0,t1,y,txt,o={})=>{A({t0,t1,x:o.x||540,y,w:1000,cls:'chipw',html:`<span class="pill p-red" style="font:900 ${o.fs||52}px/1.15 P;padding:24px 44px 18px;transform:rotate(${o.rot||-3}deg);display:inline-block;white-space:normal">${txt}</span>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.85,z:60,float:0});shake(t0+.05,10)};
const CARD=(t0,t1,y,icon,title,sub,o={})=>GL(t0,t1,o.x||540,y,o.w||900,`<div style="display:flex;align-items:center;gap:24px;text-align:left"><div style="width:96px;height:96px;flex:none;border-radius:22px;background:linear-gradient(180deg,#f2dfb6,#c9a66f);display:flex;align-items:center;justify-content:center;font-size:52px">${icon}</div><div style="flex:1"><div style="font:700 32px/1.25 P;color:#6b5a45">${title}</div><div style="font:900 ${o.fs||54}px/1.2 P;color:${INK}">${sub}</div></div></div>`,Object.assign({white:true,pad:'18px 28px',enter:'left',din:.4,float:.05,sfx:'pop',sfxv:.5},o));
function RULE(n,t0,t1,title,tt,o={}){
  A({t0,t1,x:540,y:250,w:1040,cls:'chipw',html:`<span class="pill p-gold" style="font:900 48px/1 P;padding:20px 46px 14px">${n}</span>`,enter:'down',din:.4,sfx:null,z:500,float:.1});
  if(title)TXT(tt,o.tt1||t1,540,o.y||395,`<div style="font:800 ${o.fs||60}px/1.25 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.7)">${title}</div>`,{z:500,sfx:null});
}
const BIG=(t0,t1,y,html,o={})=>TXT(t0,t1,o.x||540,y,`<div style="display:inline-block;font:800 ${o.fs||66}px/1.25 P;color:#fff;background:rgba(13,26,51,.72);padding:22px 40px 16px;border-radius:28px;backdrop-filter:blur(8px)">${html}</div>`,Object.assign({enter:'up',din:.35,sfx:'whoosh',sfxv:.45},o));
const TAG=(t0,t1,x,y,txt,c='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:500,cls:'chipw',html:`<span class="pill ${c}" style="font:900 ${o.fs||44}px/1 P;padding:18px 34px 13px">${txt}</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:62,float:0},o));
const MAN=(img,t0,t1,x,y,w,o={})=>A(Object.assign({t0,t1,x,y,w,img,enter:'rise',din:.45,sfx:null,float:.15,z:44},o));

// ---------- transitions ----------
SWEEP(SEC[1]);BARS(SEC[2]);SWEEP(SEC[3]);BLINDS(SEC[4]);RINGT(SEC[5]);BARS(SEC[6]);flash(SEC[7],.5,'#ff5a4a');sfx(SEC[7]-.05,'boom',.55);shake(SEC[7]+.05,10);SWEEP(SEC[8]);SWEEP(SEC[9]);

// ---------- HUD ----------
A({t0:0,t1:SEC[9],x:128,y:108,w:190,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});
A({t0:SEC[1],t1:SEC[8],x:680,y:104,w:660,cls:'noshadow',enter:'fade',din:.5,float:0,z:600,
  html:`<div style="display:flex;gap:12px">${[1,2,3,4,5,6,7].map(()=>`<div class="sg" style="flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden"><div style="height:100%;width:0;background:linear-gradient(90deg,#f2dfb6,#c9a66f);box-shadow:0 0 12px #e8cf9f"></div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.sg>div').forEach((d,i)=>{d.style.width=(clamp((t-SEC[i+1])/(SEC[i+2]-SEC[i+1]))*100)+'%'})}});
A({t0:0,t1:SEC[9],x:880,y:162,w:360,cls:'noshadow',enter:'fade',din:.01,float:0,z:600,html:`<div style="display:inline-block;font:700 20px/1 P;color:#fff;background:rgba(255,255,255,.14);border:2px solid rgba(232,207,159,.5);border-radius:999px;padding:10px 20px">उदाहरण · अंदाजे आकडे</div>`});

// ================= HOOK 0 - 10.1 =================
PH('R1_flat_building.jpg',-.3,SEC[1],{s0:1.2,s1:1.04,y0:-60,y1:20});
BIG(0,L(3.2),520,'एकाच दिवशी, दोन मित्र<br>एकच flat',{enter:'fade',din:.01,sfx:null});
MAN('O50_vijay.png',L(3.2),L(8.4),270,1230,400,{enter:'left'});TAG(L(3.7),L(8.4),270,1620,'विजय · विकत घेतला');
MAN('O51_amit.png',L(4.4),L(8.4),810,1240,330,{enter:'right'});TAG(L(5.1),L(8.4),810,1620,'अमित · भाड्याने','p-glass');
BIG(L(5.8),L(8.4),520,'20 वर्षांनी<br>कोण जास्त श्रीमंत?',{fs:70});
A({t0:L(8.4),t1:SEC[1],x:540,y:900,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 76px/1.15 P;padding:30px 54px 22px;white-space:normal;display:inline-block">उत्तर ऐकून<br>चकित व्हाल!</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.65,z:62,float:0});
punch(L(8.4),.08);

// ================= 1 · विजय · घर घेतलं (10.1 - 20.3) =================
PH('R1_flat_building.jpg',SEC[1],SEC[2],{dark:true,s0:1.3,s1:1.16,filter:'brightness(.6) saturate(.85)'});
RULE('1 · विजय · घर घेतलं',SEC[1]+.05,SEC[2],'Flat ची किंमत',L(10.1),{tt1:L(12.3)});
A({t0:L(10.4),t1:L(12.3),x:540,y:900,w:560,img:'O42_house_price_tag.png',enter:'rise',din:.45,sfx:'thud',sfxv:.5,float:.25,z:40});
A({t0:L(11.0),t1:L(12.3),x:540,y:1400,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 110px/1 P;padding:30px 56px 22px">₹80 लाख</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.65,z:62,float:0});punch(L(11.0),.07);
MAN('O50_vijay.png',L(12.3),SEC[2],170,1420,330,{enter:'left'});
CARD(L(12.8),L(16.7),560,'💰','Down payment','₹16 लाख');
CARD(L(14.5),L(16.7),760,'📜','Stamp duty + नोंदणी','₹5.1 लाख');
CARD(L(15.7),L(16.7),960,'🏦','बाकी कर्ज','₹64 लाख');
TXT(L(16.7),SEC[2],540,395,`<div style="font:800 60px/1.25 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.7)">आता दर महिन्याला EMI</div>`,{z:500,sfx:null});
GL(L(18.2),SEC[2],620,800,820,`<div style="font:700 34px/1.3 P;color:#6b5a45">EMI · 20 वर्षं</div><div class="n" style="font:900 130px/1.1 P;color:${INK}">₹0</div><div style="font:700 32px P;color:#6b5a45">दर महिन्याला</div>`,{white:true,pad:'26px 30px',enter:'zoom',din:.3,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(55541*E.out(clamp((t-L(19.1))/.8)))}});
sfx(L(19.1),'ticks',.5);punch(L(19.9),.06);

// ================= 2 · अमित · भाड्याने (20.3 - 23.6) =================
PH('R3_rented_flat.jpg',SEC[2],SEC[3]);
RULE('2 · अमित · भाड्याने',SEC[2]+.05,SEC[3],'तोच flat, भाड्याने',L(20.9));
MAN('O51_amit.png',L(20.3),SEC[3],190,1380,320,{enter:'left'});
GL(L(21.9),SEC[3],640,820,760,`<div style="font:700 34px/1.3 P;color:#6b5a45">भाडं · दर महिन्याला</div><div class="n" style="font:900 130px/1.1 P;color:${INK}">₹0</div><div style="font:700 32px P;color:#6b5a45">फक्त!</div>`,{white:true,pad:'26px 30px',enter:'zoom',din:.3,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(25000*E.out(clamp((t-L(22.8))/.6)))}});
sfx(L(22.8),'ticks',.45);

// ================= 3 · नातेवाईक (23.6 - 31.2) =================
PH('R2_relatives_sofa.jpg',SEC[3],SEC[4],{filter:'brightness(.7) saturate(.9)'});
RULE('3 · नातेवाईक म्हणाले…',SEC[3]+.05,SEC[4],null,0);
MAN('O50_vijay.png',L(24.3),L(27.4),200,1300,330,{enter:'left'});
GL(L(25.1),L(27.4),640,820,760,`<div style="font:800 62px/1.25 P;color:${INK}">"शाब्बास!<br>स्वतःचं घर!" 👏</div>`,{white:true,pad:'30px 34px',enter:'right',din:.35,float:.05,sfx:'pop',sfxv:.5});
MAN('O51_amit.png',L(27.4),L(30.6),880,1300,300,{enter:'right'});
GL(L(28.6),L(30.6),440,820,760,`<div style="font:800 56px/1.25 P;color:${INK}">"भाड्यात पैसा<br>वाया घालवतोयस!" 🙄</div>`,{white:true,pad:'30px 34px',enter:'left',din:.35,float:.05,sfx:'pop',sfxv:.5});
A({t0:L(30.6),t1:SEC[4],x:540,y:900,w:900,cls:'chipw',html:`<span class="pill p-gold" style="font:900 120px/1 P;padding:34px 64px 24px">खरंच?</span>`,enter:'zoom',din:.25,sfx:'impact',sfxv:.6,z:62,float:0});punch(L(30.6),.07);

// ================= 4 · भाडं +5% → ₹1 कोटी → स्कोअर (31.2 - 42.6) =================
PH('R3_rented_flat.jpg',SEC[4],SEC[5],{dark:true,s0:1.25,s1:1.4,filter:'brightness(.5) saturate(.8)'});
RULE('4 · भाडं दर वर्षी +5%',SEC[4]+.05,SEC[5],'20 वर्षांत एकूण भाडं',L(33.6),{tt1:L(40.1)});
GL(L(32.6),L(40.1),540,860,900,`<div style="display:flex;align-items:flex-end;gap:9px;height:300px">${Array.from({length:20},(_,i)=>`<div class="bb" style="flex:1;height:${(25000*1.05**i)/66332*100}%;background:linear-gradient(180deg,#f2dfb6,#c9a66f);border-radius:6px 6px 0 0;transform:scaleY(0);transform-origin:bottom"></div>`).join('')}</div>
  <div style="display:flex;justify-content:space-between;font:700 28px P;color:#6b5a45;margin-top:10px"><span>वर्ष 1 · ₹25,000</span><span>वर्ष 20 · ₹63,000</span></div>
  <div class="n" style="font:900 110px/1.2 P;color:${INK};visibility:hidden">≈ ₹1 कोटी</div>`,{white:true,pad:'26px 30px',enter:'zoom',din:.35,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.bb').forEach((e,i)=>{e.style.transform=`scaleY(${E.out(clamp((t-L(33.6)-i*.1)/.3))})`});const n=oo.el.querySelector('.n');n.style.visibility=t>=L(36.3)?'visible':'hidden';const v=99.2*E.out(clamp((t-L(36.3))/.7));n.textContent=v>=99?'≈ ₹1 कोटी':'₹'+Math.round(v)+' लाख'}});
sfx(L(33.6),'ticks',.45);sfx(L(36.9),'impact',.6);punch(L(36.9),.07);
MAN('O51_amit.png',L(34.6),L(40.1),160,1500,260,{enter:'left'});
BAN(L(38.6),L(40.1),1400,'स्वतःची वीट: 0',{fs:66,rot:-5,x:620});
GL(L(40.1),SEC[5],540,860,860,`<div style="font:700 36px P;color:#6b5a45">स्कोअर</div><div style="display:flex;align-items:center;justify-content:space-around;margin-top:8px"><div><div style="font:800 44px P;color:${INK}">विजय</div><div class="s1" style="font:900 170px/1 P;color:#b8935f">0</div></div><div style="font:900 90px P;color:#c9c2b6">:</div><div><div style="font:800 44px P;color:${INK}">अमित</div><div style="font:900 170px/1 P;color:${INK}">0</div></div></div>`,{white:true,pad:'28px 30px',enter:'zoom',din:.3,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelector('.s1').textContent=t>=L(41.1)?'1':'0'}});
sfx(L(41.1),'ding',.6);punch(L(41.1),.06);

// ================= 5 · अमितची गुप्त गोष्ट: गुंतवणूक (42.6 - 53.9) =================
PH('R4_invest_desk.jpg',SEC[5],SEC[6],{filter:'brightness(.62) saturate(.9)'});
RULE('5 · पण अमितने…',SEC[5]+.05,SEC[6],'शांतपणे एक गोष्ट केली',L(43.3),{tt1:L(46.5)});
MAN('O51_amit.png',L(42.8),SEC[6],170,1420,300,{enter:'left'});
A({t0:L(44.1),t1:L(46.5),x:640,y:900,w:420,img:'O33_piggy_bank.png',enter:'rise',din:.45,sfx:'thud',sfxv:.5,float:.25,z:40});
TXT(L(45.4),L(46.5),640,1280,`<div style="font:800 46px/1.3 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.8)">जी कोणालाच माहीत नव्हती…</div>`,{sfx:null,w:800});
TXT(L(46.5),SEC[6],540,395,`<div style="font:800 60px/1.25 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.7)">न चुकता गुंतवणूक</div>`,{z:500,sfx:null});
CARD(L(47.4),SEC[6],580,'📈','दर महिन्याला वाचलेले पैसे','+ ₹30,000');
CARD(L(49.1),SEC[6],780,'💰','Down payment ची रक्कम','+ ₹21 लाख');
CARD(L(51.8),SEC[6],980,'📊','परतावा (अंदाज)','8% / वर्ष');

// ================= 6 · 20 वर्षांनी: निकाल (53.9 - 64.3) =================
PH('R5_two_friends_terrace.jpg',SEC[6],SEC[7],{filter:'brightness(.7) saturate(.95)'});
RULE('6 · 20 वर्षांनी',SEC[6]+.05,SEC[7],'कोणाकडे किती?',L(54.7),{tt1:L(63.0)});
A({t0:L(54.2),t1:L(63.0),x:540,y:1040,w:640,img:'O25_balance_scale.png',enter:'rise',din:.45,sfx:'thud',sfxv:.5,float:0,z:40,fn:(t)=>({r:t<L(56.1)?0:t<L(61.7)?-10*E.back(clamp((t-L(56.1))/.5)):lerp(-10,-4,E.inout(clamp((t-L(61.7))/.6)))})});
GL(L(56.1),L(63.0),290,640,470,`<div style="font:800 38px P;color:#6b5a45">अमित · गुंतवणूक</div><div class="n" style="font:900 84px/1.15 P;color:${INK}">₹0</div>`,{white:true,pad:'20px 22px',enter:'left',din:.35,float:.05,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+(2.40*E.out(clamp((t-L(56.1))/.9))).toFixed(2)+' Cr'}});
GL(L(61.7),L(63.0),790,640,470,`<div style="font:800 38px P;color:#6b5a45">विजय · घराची किंमत</div><div class="n" style="font:900 84px/1.15 P;color:${INK}">₹0</div>`,{white:true,pad:'20px 22px',enter:'right',din:.35,float:.05,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+(2.12*E.out(clamp((t-L(61.7))/.8))).toFixed(2)+' Cr'}});
sfx(L(56.1),'ticks',.45);sfx(L(61.7),'ticks',.45);
PILL(L(59.4),L(63.0),540,1520,'घराची किंमत +5% / वर्ष धरली','p-glass',{st:'font:700 34px/1 P',float:0,sfx:null});
MAN('O52_amit_happy.png',L(63.0),SEC[7],300,1180,360,{enter:'left'});
A({t0:L(63.0),t1:SEC[7],x:760,y:1120,w:360,img:'O54_gold_trophy.png',enter:'drop',din:.5,sfx:'sparkle',sfxv:.5,float:.2,z:42});
A({t0:L(63.6),t1:SEC[7],x:540,y:560,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 110px/1 P;padding:32px 60px 24px">अमित पुढे!</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.75,z:62,float:0});
punch(L(63.6),.09);flash(L(63.6),.4,'#fff4dc');PART({type:'confetti',life:.7,t0:L(63.6),t1:L(63.6)+.7,n:70,seed:7,x:540,y:500,spread:900,colors:['#f2dfb6','#c9a66f','#ffffff','#ff7d6e']});

// ================= 7 · अट (64.3 - 69.2) =================
PH('R5_two_friends_terrace.jpg',SEC[7],SEC[8],{dark:true,s0:1.3,s1:1.4,filter:'brightness(.45) saturate(.8)'});
TXT(L(64.3),L(65.3),540,760,`<div style="font:800 64px/1.3 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.8)">पण एक अट</div>`,{enter:'up',din:.3,sfx:null});
TXT(L(65.3),SEC[8],540,700,`<div style="font:900 76px/1.2 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.8)">गुंतवणूक</div><div style="margin-top:14px"><span class="pill p-red" style="font:900 84px/1 P;padding:26px 52px 20px;color:#fff">न चुकता!</span></div>`,{enter:'pop',din:.3,sfx:'impact',sfxv:.5});
MAN('O53_vijay_thinking.png',L(66.9),SEC[8],200,1420,250,{enter:'left'});
A({t0:L(66.9),t1:SEC[8],x:640,y:1240,w:820,cls:'chipw',html:`<span class="pill p-gold" style="font:900 50px/1.25 P;padding:24px 40px 18px;white-space:normal;display:inline-block">गुंतवणूक थांबली →<br>घरच जिंकतं!</span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.6,z:60,float:0});
punch(L(68.4),.07);

// ================= 8 · CTA (69.2 - 71.5) =================
PH('R1_flat_building.jpg',SEC[8],SEC[9],{dark:true,filter:'brightness(.5) saturate(.85)'});
GL(L(69.2),SEC[9],540,520,940,`<div style="font:800 60px/1.3 P;color:${INK}">तुम्ही विजय, की अमित?</div>`,{white:true,pad:'30px 36px',float:0,sfx:null,enter:'zoom',din:.3});
MAN('O50_vijay.png',L(69.6),SEC[9],300,1000,240,{enter:'left'});MAN('O51_amit.png',L(70.3),SEC[9],780,1000,200,{enter:'right'});
COMMENT_BOX(L(70.6),SEC[9]-.05,L(70.8),71.25,'मी अमित 🔑',{y:1400,typeDur:.3});

// ================= OUTRO (71.5 - END) =================
TXT(L(71.9),END+1,540,420,`<div style="font:800 62px/1.3 P;color:#fff">असेच हिशोब पाहण्यासाठी</div>`,{enter:'down',din:.4,float:0,sfx:null});
A({t0:SEC[9],t1:END+1,x:540,y:900,w:820,cls:'gl w',html:`<div style="padding:44px 56px 38px"><img src="a/logo_gold.png" style="width:100%;filter:none"></div>`,enter:'zoom',din:.5,sfx:null,z:50,float:0});
FOLLOW_FLIP(L(73.2),END+1,74.2,{y:1380,col:'#c9a66f'});
A({t0:72.6,t1:END+1,x:540,y:1540,w:980,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 22px/1.5 P;color:rgba(255,255,255,.8)">* उदाहरण: ₹80 L flat, 20% down, stamp duty 6% + नोंदणी, कर्ज 8.5% / 20 वर्षं, भाडं ₹25,000 (+5%/वर्ष),<br>गुंतवणूक 8%, घर +5%/वर्ष · परतावा हमी नाही · आर्थिक सल्ला नाही</div>`});
}
