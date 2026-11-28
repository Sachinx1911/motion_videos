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
const CARD=(t0,t1,y,icon,title,sub,o={})=>GL(t0,t1,o.x||540,y,o.w||840,`<div style="display:flex;align-items:center;gap:24px;text-align:left"><div style="width:96px;height:96px;flex:none;border-radius:22px;background:linear-gradient(180deg,#f2dfb6,#c9a66f);display:flex;align-items:center;justify-content:center;font-size:52px">${icon}</div><div style="flex:1"><div style="font:700 32px/1.25 P;color:#6b5a45">${title}</div><div style="font:900 ${o.fs||54}px/1.2 P;color:${INK}">${sub}</div></div></div>`,Object.assign({white:true,pad:'18px 28px',enter:'left',din:.4,float:.3,sfx:'pop',sfxv:.5},o));
// gold / red pill that stays alive: light sweep every 2.4 s + soft breathing
const GP=(t0,t1,x,y,txt,fs=60,o={})=>A(Object.assign({t0,t1,x,y,w:1000,cls:'chipw',html:`<span class="pill ${o.c||'p-gold'}" style="position:relative;overflow:hidden;font:900 ${fs}px/1.15 P;padding:${o.pad||'26px 50px 19px'};${o.st||''}">${txt}<i class="sh" style="position:absolute;top:0;bottom:0;left:0;width:45%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:translateX(-150%) skewX(-20deg)"></i></span>`,enter:'zoom',din:.3,sfx:'impact',sfxv:.6,z:62,float:0,
  draw:(t,lt,oo)=>{const p=((t-t0-.35)%2.4)/.8;oo.el.querySelector('.sh').style.transform=`translateX(${p>=0&&p<=1?lerp(-150,330,p):-150}%) skewX(-20deg)`},
  fn:(t)=>({s:1+.018*Math.sin((t-t0)*3.1)})},o));
const ALIVE=(k=1)=>(t,lt,o)=>({s:1+.012*k*Math.sin(t*2.3+o.ph),r:.9*k*Math.sin(t*1.25+o.ph),dy:5*k*Math.sin(t*1.7+o.ph)});
function RULE(n,t0,t1,title,tt,o={}){
  GP(t0,t1,540,450,n,46,{enter:'down',din:.4,sfx:null,z:500,pad:'20px 44px 14px'});
  if(title)TXT(tt,o.tt1||t1,540,o.y||575,`<div style="font:800 ${o.fs||58}px/1.25 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.7)">${title}</div>`,{z:500,sfx:null});
}
const BIG=(t0,t1,y,html,o={})=>TXT(t0,t1,o.x||540,y,`<div style="display:inline-block;font:800 ${o.fs||66}px/1.25 P;color:#fff;background:rgba(13,26,51,.72);padding:22px 40px 16px;border-radius:28px;backdrop-filter:blur(8px)">${html}</div>`,Object.assign({enter:'up',din:.35,sfx:'whoosh',sfxv:.45},o));
const TAG=(t0,t1,x,y,txt,c='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:500,cls:'chipw',html:`<span class="pill ${c}" style="font:900 ${o.fs||40}px/1 P;padding:17px 30px 12px">${txt}</span>`,enter:'pop',din:.3,sfx:'pop',sfxv:.5,z:62,float:.25},o));
const MAN=(img,t0,t1,x,y,w,o={})=>A(Object.assign({t0,t1,x,y,w,img,enter:'rise',din:.45,sfx:null,float:0,z:44,fn:ALIVE(1)},o));
const HEAD=(t0,t1,txt,o={})=>TXT(t0,t1,540,o.y||575,`<div style="font:800 ${o.fs||58}px/1.25 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.7)">${txt}</div>`,Object.assign({z:500,sfx:null},o));
const SH='text-shadow:0 8px 30px rgba(0,0,0,.8)';

// ---------- transitions ----------
SWEEP(SEC[1]);BARS(SEC[2]);SWEEP(SEC[3]);BLINDS(SEC[4]);RINGT(SEC[5]);BARS(SEC[6]);flash(SEC[7],.5,'#ff5a4a');sfx(SEC[7]-.05,'boom',.55);shake(SEC[7]+.05,10);SWEEP(SEC[8]);SWEEP(SEC[9]);

// ---------- HUD (inside the safe zone: y >= 250, x 110-970) ----------
A({t0:0,t1:SEC[9],x:205,y:300,w:180,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});
A({t0:SEC[1],t1:SEC[8],x:650,y:286,w:600,cls:'noshadow',enter:'fade',din:.5,float:0,z:600,
  html:`<div style="display:flex;gap:10px">${[1,2,3,4,5,6,7].map(()=>`<div class="sg" style="flex:1;height:13px;border-radius:7px;background:rgba(255,255,255,.2);overflow:hidden"><div style="height:100%;width:0;background:linear-gradient(90deg,#f2dfb6,#c9a66f);box-shadow:0 0 12px #e8cf9f"></div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.sg>div').forEach((d,i)=>{d.style.width=(clamp((t-SEC[i+1])/(SEC[i+2]-SEC[i+1]))*100)+'%'})}});
A({t0:0,t1:SEC[9],x:790,y:334,w:360,cls:'noshadow',enter:'fade',din:.01,float:0,z:600,html:`<div style="text-align:right"><span style="display:inline-block;font:700 20px/1 P;color:#fff;background:rgba(13,26,51,.5);border:2px solid rgba(232,207,159,.5);border-radius:999px;padding:9px 18px 7px">उदाहरण · अंदाजे आकडे</span></div>`});

// ================= HOOK 0 - 10.1 =================
PH('R1_flat_building.jpg',-.3,SEC[1],{s0:1.22,s1:1.04,y0:-60,y1:20});
// word-by-word kinetic title
TXT(0,L(3.2),540,500,`<div style="font:800 60px/1.2 P;color:#fff;${SH}">एकाच दिवशी</div>`,{enter:'fade',din:.01,sfx:null,float:.3});
A({t0:L(.8),t1:L(3.2),x:540,y:660,w:1000,cls:'chipw',html:`<div style="font:900 132px/1.1 P;color:#fff;${SH}">दोन <span style="color:#f2dfb6">मित्र</span></div>`,enter:'zoom',din:.28,sfx:'impact',sfxv:.55,z:60,float:.3});punch(L(.8),.07);
A({t0:L(1.0),t1:L(3.2),x:330,y:1330,w:270,img:'O50_vijay.png',enter:'left',din:.4,sfx:'whoosh',sfxv:.4,float:0,z:44,fn:ALIVE(1.2)});
A({t0:L(1.25),t1:L(3.2),x:750,y:1340,w:225,img:'O51_amit.png',enter:'right',din:.4,sfx:null,float:0,z:44,fn:ALIVE(1.2)});
GP(L(1.9),L(3.2),540,870,'🏠 एकच flat',92,{pad:'30px 58px 22px'});punch(L(1.9),.09);speedlines(L(1.9),L(1.9)+.55);flash(L(1.9),.25,'#fff4dc');
// the two choices
A({t0:L(3.2),t1:SEC[1],x:270,y:1080,w:460,cls:'noshadow',html:`<div style="width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(242,223,182,.55),rgba(242,223,182,0) 68%)"></div>`,enter:'fade',din:.4,float:0,z:40,fn:(t)=>({s:1+.08*Math.sin(t*2.4)})});
A({t0:L(4.4),t1:SEC[1],x:800,y:1080,w:460,cls:'noshadow',html:`<div style="width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.42),rgba(255,255,255,0) 68%)"></div>`,enter:'fade',din:.4,float:0,z:40,fn:(t)=>({s:1+.08*Math.sin(t*2.4+1.5)})});
MAN('O50_vijay.png',L(3.2),SEC[1],270,1150,390,{enter:'left',sfx:'whoosh',sfxv:.45,fn:(t)=>({s:(t>=L(8.4)?.94:1)*(1+.012*Math.sin(t*2.3)),r:Math.sin(t*1.25),dy:5*Math.sin(t*1.7)})});
TAG(L(3.7),L(8.4),300,1470,'विजय · विकत घेतला','p-gold',{fs:36});
MAN('O51_amit.png',L(4.4),SEC[1],800,1160,320,{enter:'right',sfx:'whoosh',sfxv:.45,fn:(t)=>({s:(t>=L(8.4)?.94:1)*(1+.012*Math.sin(t*2.3+2)),r:Math.sin(t*1.25+2),dy:5*Math.sin(t*1.7+2)})});
TAG(L(5.1),L(8.4),775,1470,'अमित · भाड्याने','p-glass',{fs:36});
A({t0:L(4.7),t1:L(8.4),x:540,y:1060,w:150,cls:'noshadow',html:`<div style="width:150px;height:150px;border-radius:50%;background:linear-gradient(180deg,#ff7d6e,#e8382a);box-shadow:0 0 0 8px rgba(255,255,255,.9),0 16px 40px rgba(0,0,0,.5);font:900 62px/158px P;color:#fff;text-align:center">VS</div>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,z:64,float:0,fn:(t)=>({s:1+.07*Math.sin(t*5),r:6*Math.sin(t*2.2)})});shake(L(4.75),8);
A({t0:L(5.8),t1:L(8.4),x:540,y:500,w:1000,cls:'chipw',html:`<div style="font:900 100px/1.1 P;color:#f2dfb6;${SH}"><span class="n">0</span> वर्षांनी</div>`,enter:'zoom',din:.28,sfx:'ticks',sfxv:.45,z:60,float:.25,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent=Math.round(20*E.out(clamp((t-L(5.8))/.7)))}});punch(L(5.8),.06);
TXT(L(6.6),L(8.4),540,640,`<div style="font:800 66px/1.2 P;color:#fff;${SH}">कोण जास्त श्रीमंत?</div>`,{enter:'up',din:.3,sfx:'pop',sfxv:.45,float:.25,z:60});
// note 2: clean two-line lock-up, same centre line, one-line gold pill
TXT(L(8.4),SEC[1],540,500,`<div style="font:800 64px/1.2 P;color:#fff;letter-spacing:.5px;${SH}">उत्तर ऐकून</div>`,{enter:'down',din:.3,sfx:null,float:.2,z:60});
GP(L(8.8),SEC[1],540,660,'चकित व्हाल!',104,{pad:'34px 64px 24px',sfxv:.65});punch(L(8.8),.08);flash(L(8.8),.25,'#fff4dc');

// ================= 1 · विजय · घर घेतलं (10.1 - 20.3) =================
PH('R1_flat_building.jpg',SEC[1],SEC[2],{dark:true,s0:1.3,s1:1.16,filter:'brightness(.6) saturate(.85)'});
RULE('1 · विजय · घर घेतलं',SEC[1]+.05,SEC[2],'Flat ची किंमत',L(10.1),{tt1:L(12.3)});
// note 3: the user's own flat photo in a framed card (slow push-in inside the frame)
A({t0:L(10.4),t1:L(12.3),x:540,y:960,w:600,cls:'noshadow',html:`<div style="width:600px;height:600px;border-radius:44px;overflow:hidden;border:8px solid #fff;box-shadow:0 30px 70px rgba(0,0,0,.55);box-sizing:border-box"><img class="ph" src="a/U1_living_room.jpg" style="width:100%;height:100%;object-fit:cover;display:block"></div>`,enter:'rise',din:.45,sfx:'thud',sfxv:.5,float:.35,z:40,
  draw:(t,lt,oo)=>{oo.el.querySelector('.ph').style.transform=`scale(${lerp(1.22,1.02,E.inout(clamp((t-L(10.4))/1.9)))})`}});
GP(L(11.0),L(12.3),540,1300,'₹80 लाख',108,{pad:'30px 60px 22px',sfxv:.65});punch(L(11.0),.07);
MAN('O50_vijay.png',L(12.3),SEC[2],215,1450,225,{enter:'left'});
CARD(L(12.8),L(16.7),710,'💰','Down payment','₹16 लाख',{x:545});
CARD(L(14.5),L(16.7),880,'📜','Stamp duty + नोंदणी','₹5.1 लाख',{x:545});
CARD(L(15.7),L(16.7),1050,'🏦','बाकी कर्ज','₹64 लाख',{x:545});
HEAD(L(16.7),SEC[2],'आता दर महिन्याला EMI');
GL(L(18.2),SEC[2],600,900,700,`<div style="font:700 34px/1.3 P;color:#6b5a45">EMI · 20 वर्षं</div><div class="n" style="font:900 124px/1.1 P;color:${INK}">₹0</div><div style="font:700 32px P;color:#6b5a45">दर महिन्याला</div>`,{white:true,pad:'26px 26px',enter:'zoom',din:.3,float:.3,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(55541*E.out(clamp((t-L(19.1))/.8)))}});
sfx(L(19.1),'ticks',.5);punch(L(19.9),.06);

// ================= 2 · अमित · भाड्याने (20.3 - 23.6) =================
PH('R3_rented_flat.jpg',SEC[2],SEC[3]);
RULE('2 · अमित · भाड्याने',SEC[2]+.05,SEC[3],'तोच flat, भाड्याने',L(20.9));
MAN('O51_amit.png',L(20.3),SEC[3],215,1320,290,{enter:'left'});
GL(L(21.9),SEC[3],610,900,680,`<div style="font:700 34px/1.3 P;color:#6b5a45">भाडं · दर महिन्याला</div><div class="n" style="font:900 124px/1.1 P;color:${INK}">₹0</div><div style="font:700 32px P;color:#6b5a45">फक्त!</div>`,{white:true,pad:'26px 26px',enter:'zoom',din:.3,float:.3,
  draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(25000*E.out(clamp((t-L(22.8))/.6)))}});
sfx(L(22.8),'ticks',.45);

// ================= 3 · नातेवाईक (23.6 - 31.2) =================
PH('R2_relatives_sofa.jpg',SEC[3],SEC[4],{filter:'brightness(.7) saturate(.9)'});
RULE('3 · नातेवाईक म्हणाले…',SEC[3]+.05,SEC[4],null,0);
MAN('O50_vijay.png',L(24.3),L(27.4),215,1300,300,{enter:'left'});
GL(L(25.1),L(27.4),590,820,720,`<div style="font:800 60px/1.25 P;color:${INK}">"शाब्बास!<br>स्वतःचं घर!" 👏</div>`,{white:true,pad:'30px 30px',enter:'right',din:.35,float:.35,sfx:'pop',sfxv:.5});
MAN('O51_amit.png',L(27.4),L(30.6),760,1340,290,{enter:'right'});
GL(L(28.6),L(30.6),500,820,740,`<div style="font:800 54px/1.25 P;color:${INK}">"भाड्यात पैसा<br>वाया घालवतोयस!" 🙄</div>`,{white:true,pad:'30px 30px',enter:'left',din:.35,float:.35,sfx:'pop',sfxv:.5});
GP(L(30.6),SEC[4],540,900,'खरंच?',120,{pad:'34px 64px 24px',din:.25});punch(L(30.6),.07);

// ================= 4 · भाडं +5% → ₹1 कोटी → स्कोअर (31.2 - 42.6) =================
PH('R3_rented_flat.jpg',SEC[4],SEC[5],{dark:true,s0:1.25,s1:1.4,filter:'brightness(.5) saturate(.8)'});
RULE('4 · भाडं दर वर्षी +5%',SEC[4]+.05,SEC[5],'20 वर्षांत एकूण भाडं',L(33.6),{tt1:L(40.1)});
GL(L(32.6),L(40.1),540,950,840,`<div style="display:flex;align-items:flex-end;gap:8px;height:280px">${Array.from({length:20},(_,i)=>`<div class="bb" style="flex:1;height:${(25000*1.05**i)/66332*100}%;background:linear-gradient(180deg,#f2dfb6,#c9a66f);border-radius:6px 6px 0 0;transform:scaleY(0);transform-origin:bottom"></div>`).join('')}</div>
  <div style="display:flex;justify-content:space-between;font:700 27px P;color:#6b5a45;margin-top:10px"><span>वर्ष 1 · ₹25,000</span><span>वर्ष 20 · ₹63,000</span></div>
  <div class="n" style="font:900 104px/1.2 P;color:${INK};visibility:hidden">≈ ₹1 कोटी</div>`,{white:true,pad:'26px 28px',enter:'zoom',din:.35,float:.2,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.bb').forEach((e,i)=>{const g=E.out(clamp((t-L(33.6)-i*.1)/.3));e.style.transform=`scaleY(${g*(1+.035*Math.sin(t*4-i*.55))})`;e.style.filter=`brightness(${1+.22*Math.max(0,Math.sin(t*3-i*.45))})`});const n=oo.el.querySelector('.n');n.style.visibility=t>=L(36.3)?'visible':'hidden';const v=99.2*E.out(clamp((t-L(36.3))/.7));n.textContent=v>=99?'≈ ₹1 कोटी':'₹'+Math.round(v)+' लाख'}});
sfx(L(33.6),'ticks',.45);sfx(L(36.9),'impact',.6);punch(L(36.9),.07);
A({t0:L(38.6),t1:L(40.1),x:540,y:1330,w:1000,cls:'chipw',html:`<span class="pill p-red" style="font:900 62px/1.15 P;padding:24px 44px 18px;transform:rotate(-4deg);display:inline-block">स्वतःची वीट: 0</span>`,enter:'stamp',din:.3,sfx:'stamp',sfxv:.85,z:60,float:0,fn:(t)=>({s:1+.03*Math.sin(t*6)})});shake(L(38.65),10);
GL(L(40.1),SEC[5],540,930,820,`<div style="font:700 36px P;color:#6b5a45">स्कोअर</div><div style="display:flex;align-items:center;justify-content:space-around;margin-top:8px"><div><div style="font:800 44px P;color:${INK}">विजय</div><div class="s1" style="font:900 170px/1 P;color:#b8935f">0</div></div><div style="font:900 90px P;color:#c9c2b6">:</div><div><div style="font:800 44px P;color:${INK}">अमित</div><div style="font:900 170px/1 P;color:${INK}">0</div></div></div>`,{white:true,pad:'28px 30px',enter:'zoom',din:.3,float:.3,
  draw:(t,lt,oo)=>{const e=oo.el.querySelector('.s1');e.textContent=t>=L(41.1)?'1':'0';e.style.transform=`scale(${t>=L(41.1)?1+.5*Math.exp(-(t-L(41.1))*5)+.04*Math.sin(t*5):1})`}});
sfx(L(41.1),'ding',.6);punch(L(41.1),.06);

// ================= 5 · अमितची गुप्त गोष्ट: गुंतवणूक (42.6 - 53.9) =================
PH('R4_invest_desk.jpg',SEC[5],SEC[6],{filter:'brightness(.62) saturate(.9)'});
RULE('5 · पण अमितने…',SEC[5]+.05,SEC[6],'शांतपणे एक गोष्ट केली',L(43.3),{tt1:L(46.5)});
MAN('O51_amit.png',L(42.8),SEC[6],215,1460,205,{enter:'left'});
A({t0:L(44.1),t1:L(46.5),x:610,y:940,w:400,img:'O33_piggy_bank.png',enter:'rise',din:.45,sfx:'thud',sfxv:.5,float:0,z:40,fn:(t)=>({r:5*Math.sin(t*3),s:1+.04*Math.sin(t*4.5),dy:8*Math.sin(t*2)})});
TXT(L(45.4),L(46.5),610,1250,`<div style="font:800 44px/1.3 P;color:#fff;${SH}">जी कोणालाच माहीत नव्हती…</div>`,{sfx:null,w:700});
HEAD(L(46.5),SEC[6],'न चुकता गुंतवणूक');
CARD(L(47.4),SEC[6],710,'📈','दर महिन्याला वाचलेले पैसे','+ ₹30,000',{x:545});
CARD(L(49.1),SEC[6],880,'💰','Down payment ची रक्कम','+ ₹21 लाख',{x:545});
CARD(L(51.8),SEC[6],1050,'📊','परतावा (अंदाज)','8% / वर्ष',{x:545});

// ================= 6 · 20 वर्षांनी: निकाल — pure motion graphics, no image (53.9 - 64.3) =================
PH('R5_two_friends_terrace.jpg',SEC[6],SEC[7],{dark:true,filter:'brightness(.5) saturate(.9)'});
RULE('6 · 20 वर्षांनी',SEC[6]+.05,SEC[7],'कोणाकडे किती?',L(54.7),{tt1:L(63.0)});
{const H=560,A0=L(56.1),V0=L(61.7),hA=H,hV=H*2.12/2.40;
const col=(cl,bg,lab,rate,name)=>`<div style="width:300px;position:relative;height:${H+150}px">
  <div class="${cl}v" style="position:absolute;left:-30px;right:-30px;bottom:0;text-align:center;font:900 76px/1 P;color:#fff;${SH};opacity:0">₹0</div>
  <div class="${cl}" style="position:absolute;left:0;right:0;bottom:0;height:0;border-radius:26px 26px 0 0;background:${bg};overflow:hidden;box-shadow:0 0 50px rgba(242,223,182,.35)">
    <i class="${cl}s" style="position:absolute;left:0;right:0;height:120px;background:linear-gradient(180deg,transparent,rgba(255,255,255,.55),transparent)"></i>
    <div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font:800 34px/1.25 P;color:${INK}">${rate}</div></div></div>`;
A({t0:L(54.2),t1:L(63.0),x:500,y:1010,w:740,cls:'noshadow',enter:'fade',din:.3,float:0,z:42,sfx:null,
  html:`<div style="display:flex;justify-content:space-between;align-items:flex-end;padding:0 30px;position:relative">${col('ca','linear-gradient(180deg,#f7e7c3,#c9a66f)','','8% / वर्ष')}${col('cv','linear-gradient(180deg,#ffffff,#cfd6e4)','','+5% / वर्ष')}
   <div class="gap" style="position:absolute;left:30px;right:30px;border-top:4px dashed rgba(255,255,255,.75);opacity:0"></div></div>
   <div style="height:5px;background:rgba(255,255,255,.75);border-radius:3px;margin:0 6px"></div>
   <div style="display:flex;justify-content:space-between;padding:14px 30px 0"><div style="width:300px;text-align:center;font:800 38px/1.2 P;color:#f2dfb6;${SH}">अमित · गुंतवणूक</div><div style="width:300px;text-align:center;font:800 38px/1.2 P;color:#fff;${SH}">विजय · घर</div></div>`,
  draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s);
    const pa=E.out(clamp((t-A0)/1.1)),pv=E.out(clamp((t-V0)/.9));
    const ha=hA*pa*(1+.012*Math.sin(t*3.2)),hv=hV*pv*(1+.012*Math.sin(t*3.2+1));
    q('.ca').style.height=ha+'px';q('.cv').style.height=hv+'px';
    q('.cav').style.bottom=(ha+22)+'px';q('.cav').style.opacity=clamp((t-A0)/.15);q('.cav').textContent='₹'+(2.40*pa).toFixed(2)+' Cr';
    q('.cvv').style.bottom=(hv+22)+'px';q('.cvv').style.opacity=clamp((t-V0)/.15);q('.cvv').textContent='₹'+(2.12*pv).toFixed(2)+' Cr';
    q('.cas').style.bottom=(((t*.55)%1)*(ha+240)-120)+'px';q('.cvs').style.bottom=((((t+.9)*.55)%1)*(hv+240)-120)+'px';
    const g=q('.gap');g.style.bottom=(hV+0)+'px';g.style.opacity=clamp((t-V0-.9)/.3)*(.6+.4*Math.sin(t*6))}});
sfx(A0,'ticks',.45);sfx(V0,'ticks',.45);sfx(A0+1.0,'ding',.45);punch(A0+1.0,.05);
// rising rupee sparks above Amit's column while it grows
for(let i=0;i<7;i++)A({t0:A0+.15+i*.42,t1:A0+1.35+i*.42,x:215+((i*97)%200),y:1180,w:60,cls:'noshadow',html:`<div style="font:900 46px/1 P;color:#f2dfb6;${SH}">₹</div>`,enter:'fade',din:.15,dout:.4,float:0,z:41,sfx:null,fn:(t)=>({dy:-520*clamp((t-(A0+.15+i*.42))/1.2),s:.7+.5*clamp((t-(A0+.15+i*.42))/1.2)})});
}
MAN('O52_amit_happy.png',L(63.0),SEC[7],320,1330,330,{enter:'left',fn:(t)=>({dy:-22*Math.abs(Math.sin(t*5.5)),r:2*Math.sin(t*3)})});
A({t0:L(63.0),t1:SEC[7],x:720,y:1250,w:300,img:'O54_gold_trophy.png',enter:'drop',din:.5,sfx:'sparkle',sfxv:.5,float:0,z:42,fn:(t)=>({r:7*Math.sin(t*3.2),s:1+.05*Math.sin(t*5)})});
GP(L(63.6),SEC[7],540,650,'अमित पुढे!',108,{pad:'32px 60px 24px',sfxv:.75});
punch(L(63.6),.09);flash(L(63.6),.4,'#fff4dc');PART({type:'confetti',life:.7,t0:L(63.6),t1:L(63.6)+.7,n:70,seed:7,x:540,y:500,spread:900,colors:['#f2dfb6','#c9a66f','#ffffff','#ff7d6e']});

// ================= 7 · अट (64.3 - 69.2) =================
PH('R5_two_friends_terrace.jpg',SEC[7],SEC[8],{dark:true,s0:1.3,s1:1.42,filter:'brightness(.42) saturate(.8)'});
GP(L(64.3),SEC[8],540,450,'⚠️ पण एक अट',50,{c:'p-red',pad:'20px 44px 14px',enter:'down',sfx:null,z:500,st:'color:#fff;'});
// note 5: two separate lines on one centre, clear gap
TXT(L(65.3),SEC[8],540,590,`<div style="font:900 86px/1.1 P;color:#fff;${SH}">गुंतवणूक</div>`,{enter:'up',din:.3,sfx:null,float:.2,z:60});
GP(L(65.7),SEC[8],540,750,'न चुकता!',88,{pad:'28px 60px 20px',sfxv:.5});punch(L(65.7),.06);
// note 6: 12 months tick one by one -> investment stops (red) -> the house wins
{const T0=L(65.9),STOP=L(66.9);
GL(T0,SEC[8],540,1000,820,`<div class="hd" style="font:800 36px/1.2 P;color:#6b5a45">दर महिन्याला गुंतवणूक</div>
  <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:16px 14px;margin-top:16px">${Array.from({length:12},(_,i)=>`<div class="m" style="height:92px;border-radius:20px;background:#e6dfd2;font:900 50px/96px P;color:#fff;text-align:center"></div>`).join('')}</div>`,{white:true,pad:'24px 28px 26px',enter:'up',din:.3,float:0,sfx:'ticks',sfxv:.4,
  draw:(t,lt,oo)=>{const stop=t>=STOP;oo.el.querySelectorAll('.m').forEach((m,i)=>{const on=clamp((t-T0-.15-i*.065)/.12);const bad=stop&&i>=7;const k=bad?clamp((t-STOP-(i-7)*.07)/.12):0;
      m.textContent=on<=0?'':(bad&&k>0?'✗':'✓');m.style.background=on<=0?'#e6dfd2':(bad&&k>0?'#e8382a':'#c9a66f');
      m.style.transform=`scale(${on<=0?1:(bad&&k>0?1+.25*Math.exp(-(t-STOP-(i-7)*.07)*6)+.05*Math.sin(t*9+i):1+.3*(1-on)+.03*Math.sin(t*3+i))})`});
    const h=oo.el.querySelector('.hd');h.textContent=stop?'गुंतवणूक थांबली ✗':'दर महिन्याला गुंतवणूक';h.style.color=stop?'#e8382a':'#6b5a45'},
  fn:(t)=>({dx:t>=STOP?14*Math.sin((t-STOP)*46)*Math.exp(-(t-STOP)*6):0})});
sfx(STOP,'stamp',.6);flash(STOP,.3,'#ff5a4a');
MAN('O53_vijay_thinking.png',STOP,SEC[8],215,1520,215,{enter:'left'});
GP(L(68.0),SEC[8],610,1300,'🏠 घरच जिंकतं!',62,{pad:'26px 46px 19px'});punch(L(68.4),.07);
}

// ================= 8 · CTA (69.2 - 71.5) =================
PH('R1_flat_building.jpg',SEC[8],SEC[9],{dark:true,filter:'brightness(.5) saturate(.85)'});
GL(L(69.2),SEC[9],540,560,840,`<div style="font:800 58px/1.3 P;color:${INK}">तुम्ही विजय, की अमित?</div>`,{white:true,pad:'30px 36px',float:0,sfx:null,enter:'zoom',din:.3});
MAN('O50_vijay.png',L(69.6),SEC[9],310,980,230,{enter:'left'});MAN('O51_amit.png',L(70.3),SEC[9],760,990,195,{enter:'right'});
COMMENT_BOX(L(70.6),SEC[9]-.05,L(70.8),71.25,'मी अमित 🔑',{y:1350,typeDur:.3});

// ================= OUTRO (71.5 - END) =================
TXT(L(71.9),END+1,540,500,`<div style="font:800 60px/1.3 P;color:#fff">असेच हिशोब पाहण्यासाठी</div>`,{enter:'down',din:.4,float:.25,sfx:null});
A({t0:SEC[9],t1:END+1,x:540,y:880,w:780,cls:'gl w',html:`<div style="padding:44px 56px 38px"><img src="a/logo_gold.png" style="width:100%;filter:none"></div>`,enter:'zoom',din:.5,sfx:null,z:50,float:.3});
FOLLOW_FLIP(L(73.2),END+1,74.2,{y:1280,col:'#c9a66f'});
A({t0:72.6,t1:END+1,x:540,y:1440,w:860,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 20px/1.5 P;color:rgba(255,255,255,.8)">* उदाहरण: ₹80 L flat, 20% down, stamp duty 6% + नोंदणी, कर्ज 8.5% / 20 वर्षं, भाडं ₹25,000 (+5%/वर्ष),<br>गुंतवणूक 8%, घर +5%/वर्ष · परतावा हमी नाही · आर्थिक सल्ला नाही</div>`});
}
