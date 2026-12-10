const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M30 10 L30 112 L54 90 L70 128 L86 121 L70 84 L102 84 Z" fill="#121826" stroke="#fff" stroke-width="7" stroke-linejoin="round"/></svg>`;
// SRS Dwell - भाड्याने राहावं की घर घ्यावं? (विजय vs अमित). NEW LOOK: light "app UI" tutorial style (ref klickpin 885872).
// Light grid bg, glossy spheres at edges, white chip on top, small grey lead + big gradient keyword, white mock-app cards,
// cursor clicks, counters. Calm: blur-in / blur-out, no shakes or stamps. Every item on its word (L = cue - 0.12).
function buildScenes(){
const END=75.6;window.END=END;
const L=t=>t-.12;
BOKEH_ON=()=>0;
const INK='#121826',GREY='#5b6475',BLUE='#2a62ff',GREEN='#169a55',ORANGE='#ff7a1a';
const fmt=v=>Math.round(v).toLocaleString('en-IN');

// ---------- decor (edges only, slow drift) ----------
const D=document.getElementById('decos');
const deco=[['sph',1040,700,200,0],['sph',930,1660,300,1.3],['sph',760,1820,210,2.1],['ysph',150,1700,90,.7]];
const els=deco.map(([c,x,y,s,ph])=>{const e=document.createElement('div');e.className='deco '+c;e.style.width=e.style.height=s+'px';e.style.left=(x-s/2)+'px';e.style.top=(y-s/2)+'px';D.appendChild(e);return {e,x,y,s,ph}});
const ch1=document.createElement('div');ch1.className='chev';ch1.style.cssText+='left:-40px;top:1330px;background:linear-gradient(90deg,#ff4d3d,#ff7a5a);transform:rotate(-38deg)';D.appendChild(ch1);
const ch2=document.createElement('div');ch2.className='chev';ch2.style.cssText+='left:-40px;top:1410px;background:linear-gradient(90deg,#2a62ff,#6f9bff);transform:rotate(38deg)';D.appendChild(ch2);
HOOKS.push(t=>{els.forEach(o=>{o.e.style.transform=`translate(${Math.sin(t*.35+o.ph)*10}px,${Math.cos(t*.3+o.ph)*14}px)`})});

// ---------- helpers ----------
const soft=(o)=>(t,lt)=>{const bi=clamp(1-lt/.35),bo=clamp(1-(o.t1-t)/.3);return {dy:(1-E.out(clamp(lt/.45)))*50,filter:`blur(${(Math.max(bi,bo)*14).toFixed(1)}px)`}};
function TT(t0,t1,y,html,o={}){const ob=Object.assign({t0,t1,x:540,y,w:o.w||1000,cls:'chipw',html,enter:'fade',din:.3,exit:'fade',dout:.28,float:0,z:50,sfx:o.sfx===undefined?'swoosh':o.sfx,sfxv:.25},o);ob.fn=soft(ob);return A(ob)}
const HEAD=(t0,t1,lead,big,cls='bl',o={})=>TT(t0,t1,o.y||430,`${lead?`<div class="lead">${lead}</div>`:''}<div class="big ${cls}" style="${o.fs?`font-size:${o.fs}px`:''}">${big}</div>`,o);
function CARD(t0,t1,y,inner,o={}){const ob=Object.assign({t0,t1,x:540,y,w:o.w||860,cls:'',html:`<div class="card" style="padding:${o.pad||'34px 40px'}">${inner}</div>`,enter:'fade',din:.35,exit:'fade',dout:.28,float:0,z:45,sfx:o.sfx===undefined?'whoosh':o.sfx,sfxv:.3},o);ob.fn=soft(ob);return A(ob)}
function STEP(t0,t1,txt,c='s-bl'){A({t0,t1,x:540,y:250,w:900,cls:'chipw',html:`<span class="stp ${c}">${txt}</span>`,enter:'pop',din:.3,exit:'fade',dout:.25,float:0,z:500,sfx:'pop',sfxv:.35})}
function CUR(path){ // path: [[t,x,y,click]]
  const t0=path[0][0]-.3,t1=path[path.length-1][0]+.5;
  A({t0,t1,x:path[0][1],y:path[0][2],w:62,cls:'noshadow',html:CURSOR,enter:'fade',din:.2,exit:'fade',dout:.2,float:0,z:900,
    fn:(t)=>{let i=0;for(let k=0;k<path.length;k++)if(t>=path[k][0]-.35)i=k;const a=path[Math.max(0,i-1)],b=path[i];const p=E.inout(clamp((t-(b[0]-.35))/.35));
      const x=lerp(a[1],b[1],p),y=lerp(a[2],b[2],p);return {dx:x-path[0][1],dy:y-path[0][2],s:(b[3]&&t>=b[0]&&t<b[0]+.15)?.82:1}}});
  path.forEach(p=>{if(p[3])sfx(p[0],'click',.6)});
}
const ring=(id,col)=>`<svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="50" fill="none" stroke="#e7edf8" stroke-width="12"/><circle class="${id}" cx="60" cy="60" r="50" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="314" transform="rotate(-90 60 60)"/></svg>`;

// ---------- top brand chip (always) ----------
A({t0:0,t1:END+1,x:540,y:140,w:700,cls:'chipw',html:`<span class="chip"><span style="font-size:36px">🏠</span>SRS Dwell · हिशोब</span>`,enter:'fade',din:.01,float:0,z:600});

// ===== 1 · एकाच दिवशी, एकच flat (0-3.2) =====
HEAD(0,3.1,'एकाच दिवशी, दोन मित्र','एकच flat','bl',{sfx:null,din:.01});
CARD(L(1.9),3.1,980,`<div style="display:flex;align-items:center;gap:30px"><div style="width:150px;height:150px;border-radius:32px;background:linear-gradient(180deg,#eaf1ff,#d6e3ff);display:flex;align-items:center;justify-content:center;font-size:90px">🏢</div><div style="text-align:left"><div style="font:700 34px P;color:${GREY}">2BHK · नवी मुंबई</div><div style="font:900 64px/1.2 P;color:${INK}">आवडला!</div></div></div>`);

// ===== 2 · विजय घेतो / अमित भाड्याने (3.2-5.8) =====
A({t0:L(3.2),t1:5.75,x:540,y:640,w:1000,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.25,float:0,z:50,
  html:`<div style="display:flex;justify-content:center;gap:40px"><div style="text-align:center"><div style="width:170px;height:170px;margin:0 auto;border-radius:50%;background:linear-gradient(180deg,#e3ecff,#c9dbff);font:900 80px/170px P;color:${BLUE}">V</div><div style="font:900 50px/1.6 P;color:${INK}">विजय</div></div><div style="text-align:center"><div style="width:170px;height:170px;margin:0 auto;border-radius:50%;background:linear-gradient(180deg,#dcf7e9,#bdeed4);font:900 80px/170px P;color:${GREEN}">A</div><div style="font:900 50px/1.6 P;color:${INK}">अमित</div></div></div>`});
A({t0:L(3.2),t1:5.75,x:540,y:1050,w:1000,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.25,float:0,z:55,
  html:`<div style="display:flex;justify-content:center;gap:40px"><span class="btn b1" style="background:linear-gradient(180deg,#4b82ff,#2a5ce0)">🏠 घर घ्या</span><span class="btn b2" style="background:linear-gradient(180deg,#34c77b,#169a55)">🔑 भाड्याने</span></div>`,
  draw:(t,lt,oo)=>{const b1=oo.el.querySelector('.b1'),b2=oo.el.querySelector('.b2');b1.style.transform=`scale(${t>=L(3.7)&&t<L(3.7)+.15?.92:1})`;b1.style.outline=t>=L(3.7)?'6px solid rgba(42,98,255,.35)':'none';b2.style.transform=`scale(${t>=L(4.6)&&t<L(4.6)+.15?.92:1})`;b2.style.outline=t>=L(4.6)?'6px solid rgba(22,154,85,.35)':'none'}});
CUR([[L(3.4),700,1300,0],[L(3.7),390,1050,1],[L(4.6),740,1050,1]]);

// ===== 3 · 20 वर्षांनी कोण श्रीमंत? (5.8-10.1) =====
HEAD(L(5.8),10.0,'20 वर्षांनी','कोण जास्त<br>श्रीमंत?','bl');
CARD(L(8.4),10.0,1080,`<div style="font:800 46px/1.3 P;color:${INK}">उत्तर ऐकून<br><span class="or" style="font-size:60px">चकित व्हाल!</span></div>`,{w:740});

// ===== 4 · Flat ₹80 लाख (10.1-12.3) =====
HEAD(L(10.1),12.2,'Flat ची किंमत','₹80 लाख','blk',{fs:140});
A({t0:L(10.6),t1:12.2,x:540,y:900,w:300,cls:'noshadow',html:`<div style="font-size:190px;text-align:center">🏢</div>`,enter:'pop',din:.35,exit:'fade',dout:.25,float:.2,z:40,sfx:'pop',sfxv:.4});

// ===== 5 · विजयचा खर्च (12.3-16.7) =====
STEP(L(12.3),20.2,'विजय · घर घेतो','s-bl');
HEAD(L(12.3),16.6,'विजयने भरले','सुरुवातीचे पैसे','bl',{fs:92});
CARD(L(12.8),16.6,1000,`<div style="text-align:left;font:700 40px/1.9 P;color:${INK}">
  <div class="r1" style="display:flex;justify-content:space-between;opacity:.15"><span>Down payment</span><b>₹16 लाख</b></div>
  <div class="r2" style="display:flex;justify-content:space-between;opacity:.15"><span>Stamp duty + नोंदणी</span><b>₹5.1 लाख</b></div>
  <div class="r3" style="display:flex;justify-content:space-between;opacity:.15;border-top:2px solid #e7edf8;margin-top:8px;padding-top:8px"><span>कर्ज</span><b style="color:${BLUE}">₹64 लाख</b></div></div>`,
  {w:900,draw:(t,lt,oo)=>{[['.r1',12.8],['.r2',14.5],['.r3',15.7]].forEach(([c,k])=>oo.el.querySelector(c).style.opacity=t>=L(k)?1:.15)}});
[12.8,14.5,15.7].forEach(k=>sfx(L(k),'pop',.4));

// ===== 6 · EMI ₹55,541 (16.7-20.3) =====
HEAD(L(16.7),20.2,'दर महिन्याला','EMI','bl');
CARD(L(17.8),20.2,1000,`<div style="display:flex;align-items:center;justify-content:space-between"><div style="text-align:left"><div style="font:700 34px P;color:${GREY}">🏦 Bank app · Home loan</div><div class="n" style="font:900 110px/1.15 P;color:${INK}">₹0</div><div style="font:700 32px P;color:${GREY}">/ महिना · 20 वर्षं</div></div><div style="width:110px;height:110px;border-radius:30px;background:linear-gradient(180deg,#4b82ff,#2a5ce0);font-size:60px;line-height:110px;text-align:center">🏠</div></div>`,
  {w:900,draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(55541*E.out(clamp((t-L(19.1))/.8)))}});
sfx(L(19.1),'ticks',.4);

// ===== 7 · अमितचं भाडं ₹25,000 (20.3-23.6) =====
STEP(L(20.3),23.5,'अमित · भाड्याने','s-gr');
HEAD(L(20.3),23.5,'अमितने तोच flat घेतला','भाड्याने','gr');
CARD(L(21.6),23.5,1000,`<div style="display:flex;align-items:center;justify-content:space-between"><div style="text-align:left"><div style="font:700 34px P;color:${GREY}">🧾 भाड्याची पावती</div><div class="n" style="font:900 110px/1.15 P;color:${INK}">₹0</div><div style="font:700 32px P;color:${GREY}">/ महिना</div></div><div style="width:110px;height:110px;border-radius:30px;background:linear-gradient(180deg,#34c77b,#169a55);font-size:60px;line-height:110px;text-align:center">🔑</div></div>`,
  {w:900,draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(25000*E.out(clamp((t-L(22.8))/.6)))}});
sfx(L(22.8),'ticks',.4);

// ===== 8 · नातेवाईक chat (23.6-31.2) =====
HEAD(L(23.6),31.1,'','नातेवाईक म्हणाले…','blk',{fs:76,y:400});
CARD(L(23.9),31.1,960,`<div style="text-align:left"><div style="display:flex;align-items:center;gap:16px;border-bottom:2px solid #eef2f8;padding-bottom:18px;margin-bottom:22px"><div style="width:70px;height:70px;border-radius:50%;background:#25d366;font-size:40px;line-height:70px;text-align:center">👨‍👩‍👧</div><div><div style="font:800 34px P;color:${INK}">Family Group</div><div style="font:600 24px P;color:#25a35a">online</div></div></div>
  <div class="m1" style="opacity:0;background:#e8f0ff;border-radius:26px 26px 26px 6px;padding:18px 26px;font:700 38px/1.35 P;color:${INK};margin-bottom:20px;display:inline-block">@विजय शाब्बास! स्वतःचं घर 👏</div><br>
  <div class="m2" style="opacity:0;background:#fff1e8;border-radius:26px 26px 26px 6px;padding:18px 26px;font:700 38px/1.35 P;color:${INK};display:inline-block">@अमित भाड्यात पैसा वाया घालवतोयस 🙄</div></div>`,
  {w:920,draw:(t,lt,oo)=>{[['.m1',25.1],['.m2',28.6]].forEach(([c,k])=>{const p=clamp((t-L(k))/.3);const e=oo.el.querySelector(c);e.style.opacity=p;e.style.transform=`translateY(${(1-p)*20}px)`})}});
sfx(L(25.1),'pop',.5);sfx(L(28.6),'pop',.5);
TT(L(30.6),31.1,1500,`<div class="big or" style="font-size:96px">खरंच?</div>`,{sfx:null,din:.2});

// ===== 9 · भाडं +5% → ₹1 कोटी (31.2-38.2) =====
STEP(L(31.2),42.5,'अमित · 20 वर्षं','s-gr');
HEAD(L(31.2),38.1,'भाडं दर वर्षी','+5% वाढलं','gr');
CARD(L(32.6),38.1,1020,`<div style="display:flex;align-items:flex-end;gap:9px;height:300px">${Array.from({length:20},(_,i)=>`<div class="bb" style="flex:1;height:${(25000*1.05**i)/66332*100}%;background:linear-gradient(180deg,#4fd98b,#169a55);border-radius:6px 6px 0 0;transform:scaleY(0);transform-origin:bottom"></div>`).join('')}</div>
  <div style="display:flex;justify-content:space-between;font:700 28px P;color:${GREY};margin-top:10px"><span>वर्ष 1 · ₹25,000</span><span>वर्ष 20 · ₹63,000</span></div>
  <div style="border-top:2px solid #eef2f8;margin-top:18px;padding-top:16px;display:flex;justify-content:space-between;align-items:center"><span style="font:700 36px P;color:${GREY}">एकूण भाडं</span><span class="n" style="font:900 72px P;color:${INK};visibility:hidden">₹1 कोटी</span></div>`,
  {w:940,draw:(t,lt,oo)=>{oo.el.querySelectorAll('.bb').forEach((e,i)=>{e.style.transform=`scaleY(${E.out(clamp((t-L(33.6)-i*.1)/.3))})`});const n=oo.el.querySelector('.n');n.style.visibility=t>=L(36.3)?'visible':'hidden';const v=99.2*E.out(clamp((t-L(36.3))/.7));n.textContent=v>=99?'≈ ₹1 कोटी':'₹'+Math.round(v)+' लाख'}});
sfx(L(33.6),'ticks',.4);sfx(L(36.3),'pop',.55);

// ===== 10 · हातात? 0 · स्कोअर (38.2-42.6) =====
HEAD(L(38.2),40.0,'आणि हातात?','स्वतःची वीट: 0','or',{fs:90});
CARD(L(40.1),42.5,900,`<div style="display:flex;align-items:center;justify-content:space-around"><div><div style="font:800 40px P;color:${BLUE}">विजय</div><div class="s1" style="font:900 150px/1 P;color:${INK}">0</div></div><div style="font:900 80px P;color:#c5cfdf">:</div><div><div style="font:800 40px P;color:${GREEN}">अमित</div><div style="font:900 150px/1 P;color:${INK}">0</div></div></div>`,
  {w:800,draw:(t,lt,oo)=>{oo.el.querySelector('.s1').textContent=t>=L(41.1)?'1':'0'}});
sfx(L(41.1),'ding',.5);
TT(L(40.1),42.5,520,`<div class="lead">स्कोअर</div>`,{sfx:null});

// ===== 11 · पण… गुप्त शस्त्र (42.6-46.5) =====
STEP(L(42.6),46.4,'पण…','s-or');
HEAD(L(42.6),46.4,'अमितने केली होती','एक गोष्ट','bl');
A({t0:L(43.8),t1:46.4,x:540,y:1000,w:320,cls:'noshadow',html:`<div style="width:280px;height:280px;margin:auto;border-radius:60px;background:linear-gradient(180deg,#4b82ff,#2a5ce0);box-shadow:0 30px 60px rgba(40,90,220,.35);font-size:150px;line-height:280px;text-align:center">🔒</div>`,enter:'pop',din:.4,exit:'fade',dout:.25,float:.2,z:45,sfx:'pop',sfxv:.5});
TT(L(45.8),46.4,1330,`<div style="font:800 46px P;color:${GREY}">जी कोणालाच माहीत नव्हती…</div>`,{sfx:null,din:.2});

// ===== 12 · गुंतवणूक app (46.5-53.9) =====
STEP(L(46.5),53.8,'अमितचं गुप्त शस्त्र','s-gr');
HEAD(L(46.5),53.8,'वाचलेले पैसे','गुंतवले!','gr');
CARD(L(47.8),53.8,1020,`<div style="text-align:left"><div style="font:700 34px P;color:${GREY};margin-bottom:18px">📈 Investment app</div>
  <div class="c1" style="opacity:.15;display:flex;justify-content:space-between;font:700 40px/1.8 P;color:${INK}"><span>दर महिन्याचा फरक</span><b style="color:${GREEN}">+ ₹30,000</b></div>
  <div class="c2" style="opacity:.15;display:flex;justify-content:space-between;font:700 40px/1.8 P;color:${INK}"><span>Down payment ची रक्कम</span><b style="color:${GREEN}">+ ₹21 लाख</b></div>
  <div class="c3" style="opacity:.15;display:flex;justify-content:space-between;align-items:center;font:700 40px/1.8 P;color:${INK};border-top:2px solid #eef2f8;margin-top:10px;padding-top:12px"><span>न चुकता, दर महिन्याला</span><span class="tg" style="width:110px;height:58px;border-radius:29px;background:#d5dbe6;position:relative;display:inline-block"><span class="kn" style="position:absolute;top:5px;left:5px;width:48px;height:48px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.2)"></span></span></div>
  <div class="c4" style="opacity:.15;display:flex;justify-content:space-between;font:700 40px/1.8 P;color:${INK}"><span>परतावा (अंदाज)</span><b style="color:${BLUE}">8% / वर्ष</b></div></div>`,
  {w:940,draw:(t,lt,oo)=>{[['.c1',47.8],['.c2',49.1],['.c3',51.0],['.c4',51.8]].forEach(([c,k])=>oo.el.querySelector(c).style.opacity=t>=L(k)?1:.15);const on=t>=L(51.15);oo.el.querySelector('.tg').style.background=on?'#169a55':'#d5dbe6';oo.el.querySelector('.kn').style.left=on?'57px':'5px'}});
[47.8,49.1,51.8].forEach(k=>sfx(L(k),'pop',.4));
CUR([[L(50.6),760,1500,0],[L(51.15),820,1040,1]]);

// ===== 13 · 20 वर्षांनी: ₹2.40 Cr vs ₹2.12 Cr (53.9-63.0) =====
STEP(L(53.9),66.0,'20 वर्षांनी','s-bl');
HEAD(L(53.9),62.9,'20 वर्षांनी','कोणाकडे किती?','blk',{fs:90});
A({t0:L(55.4),t1:62.9,x:540,y:1080,w:900,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.28,float:0,z:50,
  html:`<div style="display:flex;align-items:flex-end;justify-content:center;gap:90px;height:720px">
   <div style="text-align:center;width:280px"><div class="a" style="font:900 64px P;color:${INK};margin-bottom:12px;visibility:hidden">₹2.40 Cr</div><div class="ba" style="height:540px;border-radius:30px 30px 0 0;background:linear-gradient(180deg,#4fd98b,#169a55);box-shadow:0 20px 50px rgba(22,154,85,.3);transform-origin:bottom;transform:scaleY(0)"></div><div style="font:900 44px/1.6 P;color:${GREEN}">🔑 अमित</div><div style="font:700 26px P;color:${GREY}">गुंतवणूक</div></div>
   <div style="text-align:center;width:280px"><div class="v" style="font:900 64px P;color:${INK};margin-bottom:12px;visibility:hidden">₹2.12 Cr</div><div class="bv" style="height:477px;border-radius:30px 30px 0 0;background:linear-gradient(180deg,#6f9bff,#2a5ce0);box-shadow:0 20px 50px rgba(42,98,255,.3);transform-origin:bottom;transform:scaleY(0)"></div><div style="font:900 44px/1.6 P;color:${BLUE}">🏠 विजय</div><div style="font:700 26px P;color:${GREY}">घराची किंमत</div></div></div>`,
  draw:(t,lt,oo)=>{const pa=E.out(clamp((t-L(56.1))/.9)),pv=E.out(clamp((t-L(61.7))/.9));oo.el.querySelector('.ba').style.transform=`scaleY(${pa})`;oo.el.querySelector('.bv').style.transform=`scaleY(${pv})`;
   const a=oo.el.querySelector('.a');a.style.visibility=t>=L(56.1)?'visible':'hidden';a.textContent='₹'+(2.40*pa).toFixed(2)+' Cr';const v=oo.el.querySelector('.v');v.style.visibility=t>=L(61.7)?'visible':'hidden';v.textContent='₹'+(2.12*pv).toFixed(2)+' Cr'}});
sfx(L(56.1),'ticks',.45);sfx(L(61.7),'ticks',.45);
TT(L(59.4),62.9,1750,`<div style="font:700 30px P;color:${GREY}">घराची किंमत +5% / वर्ष (अंदाज)</div>`,{sfx:null});

// ===== 14 · अमित पुढे! (63.0-64.3) =====
HEAD(L(63.0),64.2,'म्हणजे','अमित पुढे!','gr',{fs:120,y:900});
PART({type:'confetti',t0:L(63.6),t1:L(63.6)+1.4,n:70,seed:7,x:540,y:700,spread:900,colors:['#2a62ff','#169a55','#ffb23a','#ff4d3d']});sfx(L(63.6),'sparkle',.5);

// ===== 15 · अट (64.3-69.2) =====
STEP(L(64.3),69.1,'IMPORTANT · अट','s-or');
HEAD(L(64.3),69.1,'एकच अट','गुंतवणूक न चुकता','or',{fs:84});
A({t0:L(64.8),t1:69.1,x:540,y:1000,w:300,cls:'noshadow',html:`<div style="font-size:200px;text-align:center;filter:drop-shadow(0 20px 30px rgba(255,122,26,.35))">⚠️</div>`,enter:'pop',din:.35,exit:'fade',dout:.25,float:.2,z:42,sfx:'pop',sfxv:.45});
CARD(L(66.9),69.1,1380,`<div style="display:flex;align-items:center;justify-content:center;gap:22px;font:800 46px/1.3 P;color:${INK}"><span>गुंतवणूक थांबली</span><span style="color:#c5cfdf">→</span><span style="color:${BLUE}">🏠 घर जिंकतं</span></div>`,{w:900});

// ===== 16 · CTA comment (69.2-71.5) =====
HEAD(L(69.2),71.4,'तुम्ही कोण?','विजय की अमित?','bl',{fs:92});
A({t0:L(69.6),t1:71.4,x:540,y:880,w:1000,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.25,float:0,z:50,
  html:`<div style="display:flex;justify-content:center;gap:40px"><span class="btn" style="background:linear-gradient(180deg,#4b82ff,#2a5ce0)">🏠 विजय</span><span class="btn" style="background:linear-gradient(180deg,#34c77b,#169a55)">🔑 अमित</span></div>`});
COMMENT_BOX(L(70.3),71.4,L(70.5),71.1,'मी अमित 🔑',{y:1300,typeDur:.35});

// ===== 17 · Follow + Save (71.5-END) =====
HEAD(L(71.6),END+1,'असेच हिशोब पाहण्यासाठी','Follow करा','bl',{fs:96});
A({t0:L(72.4),t1:END+1,x:540,y:820,w:600,cls:'chipw',enter:'pop',din:.35,float:0,z:60,sfx:'pop',sfxv:.4,
  html:`<span class="btn fb" style="background:linear-gradient(180deg,#4b82ff,#2a5ce0)">+ Follow</span>`,
  draw:(t,lt,oo)=>{const b=oo.el.querySelector('.fb');const on=t>=L(74.2);b.textContent=on?'✓ Following':'+ Follow';b.style.background=on?'linear-gradient(180deg,#34c77b,#169a55)':'linear-gradient(180deg,#4b82ff,#2a5ce0)';b.style.transform=`scale(${t>=L(74.2)&&t<L(74.2)+.15?.9:1})`}});
A({t0:L(72.9),t1:END+1,x:540,y:1180,w:300,cls:'noshadow',enter:'pop',din:.35,float:0,z:60,
  html:`<svg viewBox="0 0 100 120" width="150" style="display:block;margin:auto"><path class="bk" d="M15 8 h70 v104 l-35 -26 l-35 26 z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/></svg><div style="font:800 36px/1.6 P;color:${INK};text-align:center">Save करा</div>`,
  draw:(t,lt,oo)=>{const on=t>=L(75.0);const p=oo.el.querySelector('.bk');p.setAttribute('fill',on?'#ffc23a':'none');p.setAttribute('stroke',on?'#f2a600':INK)}});
CUR([[L(73.6),800,1500,0],[L(74.2),640,830,1],[L(75.0),560,1190,1]]);
A({t0:L(72.4),t1:END+1,x:480,y:1480,w:820,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 21px/1.5 P;color:${GREY}">* उदाहरण: ₹80 L flat, 20% down, stamp duty 6% + नोंदणी, कर्ज 8.5% / 20 वर्षं, भाडं ₹25,000 (+5%/वर्ष),<br>maintenance मालकाकडे, गुंतवणूक 8%, घर +5%/वर्ष · परतावा हमी नाही · आर्थिक सल्ला नाही</div>`});
}
