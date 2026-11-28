const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M30 10 L30 112 L54 90 L70 128 L86 121 L70 84 L102 84 Z" fill="#fff" stroke="#111" stroke-width="7" stroke-linejoin="round"/></svg>`;
// SRS Dwell - विजय vs अमित. NEW DESIGN "DUEL": screen split in two lanes for the whole reel.
// Left lane = विजय (coral, buys), right lane = अमित (teal, rents). A year marker travels down the centre line 0 -> 20.
// The lane that is being talked about lights up, the other dims. Money towers grow from the bottom of each lane.
function buildScenes(){
const END=75.6;window.END=END;const L=t=>t-.12;BOKEH_ON=()=>0;
const CV='#ff7a59',CA='#1fd1ab',W='#fff',MUT='rgba(255,255,255,.6)';
const fmt=v=>Math.round(v).toLocaleString('en-IN');
// which lane is in focus: [t0,t1,'L'|'R'|'B']
const FOC=[[0,12.2,'B'],[12.2,20.2,'L'],[20.2,23.5,'R'],[23.5,31.1,'B'],[31.1,40.0,'R'],[40.0,42.5,'B'],[42.5,53.8,'R'],[53.8,57.8,'R'],[57.8,62.9,'L'],[62.9,END+1,'B']];
const foc=t=>{for(const f of FOC)if(t>=f[0]&&t<f[1])return f[2];return 'B'};
// lanes (always there)
A({t0:-1,t1:END+1,x:270,y:960,w:540,cls:'noshadow',enter:'fade',din:.01,float:0,z:1,html:`<div class="lv" style="height:1920px;background:linear-gradient(180deg,#2a1611,#150d0b 55%,#0e1116)"></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.lv').style.opacity=foc(t)==='R'?.35:1}});
A({t0:-1,t1:END+1,x:810,y:960,w:540,cls:'noshadow',enter:'fade',din:.01,float:0,z:1,html:`<div class="la" style="height:1920px;background:linear-gradient(180deg,#0c241f,#0a1614 55%,#0e1116)"></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.la').style.opacity=foc(t)==='L'?.35:1}});
// centre line + travelling year marker
const YR=t=>t<31.2?0:t<38.2?Math.round(20*clamp((t-33.6)/3)):20;
A({t0:-1,t1:END+1,x:540,y:960,w:8,cls:'noshadow',enter:'fade',din:.01,float:0,z:3,html:`<div style="height:1920px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.35) 0 26px,transparent 26px 52px)"></div>`});
A({t0:L(5.8),t1:69.1,x:540,y:1700,w:300,cls:'chipw',enter:'pop',din:.3,float:0,z:400,html:`<span class="mid yr">वर्ष 0</span>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.yr').textContent='वर्ष '+YR(t)}});
// header: logo + names (always)
A({t0:0,t1:END+1,x:540,y:110,w:180,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});
const NAME=(x,nm,sub,cls,ini,col)=>A({t0:0,t1:69.1,x,y:330,w:480,cls:'noshadow',enter:'fade',din:.01,float:0,z:300,
  html:`<div style="text-align:center"><div style="width:150px;height:150px;margin:0 auto;border-radius:50%;border:6px solid ${col};background:#0e1116;font:900 76px/138px P;color:${col}">${ini}</div><div style="font:900 60px/1.4 P;color:#fff">${nm}</div><span class="tag ${cls} sb" style="visibility:hidden">${sub}</span></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.sb').style.visibility=t>=L(sub==='घर घेतलं'?3.7:4.6)?'visible':'hidden'}});
NAME(270,'विजय','घर घेतलं','tv','वि',CV);NAME(810,'अमित','भाड्याने','ta','अ',CA);
sfx(L(3.7),'pop',.5);sfx(L(4.6),'pop',.5);
// helpers
const BANNER=(t0,t1,y,html,o={})=>A(Object.assign({t0,t1,x:540,y,w:980,cls:'chipw',html:`<div class="card2" style="display:inline-block;padding:26px 44px;font:900 ${o.fs||64}px/1.2 P;background:#fff;color:#0e1116;border:0">${html}</div>`,enter:'zoom',din:.3,exit:'fade',dout:.25,float:0,z:450,sfx:'whoosh',sfxv:.4},o));
const SIDE=(side,t0,t1,y,inner,o={})=>A(Object.assign({t0,t1,x:side==='L'?270:810,y,w:o.w||480,cls:'noshadow',html:`<div class="card2" style="padding:${o.pad||'24px 26px'};border-color:${side==='L'?'rgba(255,122,89,.45)':'rgba(31,209,171,.45)'}">${inner}</div>`,enter:side==='L'?'left':'right',din:.4,exit:'fade',dout:.25,float:0,z:200,sfx:'whoosh',sfxv:.35},o));
const rowsDraw=(ks)=>(t,lt,oo)=>{oo.el.querySelectorAll('.rw').forEach((e,i)=>{e.style.opacity=t>=L(ks[i])?1:.12})};

// ===== 0-3.2 एकच flat (centre) =====
BANNER(0,3.1,760,`🏢 एकच flat<div style="font:700 34px P;color:#5b6475">एकाच दिवशी, दोन मित्र</div>`,{enter:'fade',din:.01,sfx:null});
// ===== 5.8-10.1 प्रश्न =====
BANNER(L(5.8),10.0,820,`20 वर्षांनी<br>कोण जास्त श्रीमंत?`,{fs:66});
// ===== 10.1-12.3 ₹80 लाख =====
BANNER(L(10.1),12.2,820,`<div style="font:700 36px P;color:#5b6475">Flat ची किंमत</div>₹80 लाख`,{fs:110});
// ===== 12.3-16.7 विजय: सुरुवातीचे पैसे =====
SIDE('L',L(12.3),16.6,820,`<div style="font:800 34px P;color:${CV};margin-bottom:8px">सुरुवातीला भरले</div>
 <div class="rw" style="font:700 30px/1.3 P;color:${MUT};opacity:.12">Down payment<div style="font:900 56px/1.2 P;color:#fff">₹16 लाख</div></div>
 <div class="rw" style="font:700 30px/1.3 P;color:${MUT};opacity:.12;margin-top:10px">Stamp duty + नोंदणी<div style="font:900 56px/1.2 P;color:#fff">₹5.1 लाख</div></div>
 <div class="rw" style="font:700 30px/1.3 P;color:${MUT};opacity:.12;margin-top:10px">कर्ज<div style="font:900 56px/1.2 P;color:${CV}">₹64 लाख</div></div>`,{draw:rowsDraw([12.8,14.5,15.7])});
[12.8,14.5,15.7].forEach(k=>sfx(L(k),'pop',.4));
// ===== 16.7-20.3 EMI =====
SIDE('L',L(16.7),23.5,800,`<div style="font:800 34px P;color:${CV}">EMI · दर महिन्याला</div><div class="n" style="font:900 96px/1.2 P">₹0</div><div style="font:700 28px P;color:${MUT}">20 वर्षं</div>`,
 {draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(55541*E.out(clamp((t-L(19.1))/.8)))}});sfx(L(19.1),'ticks',.4);
// ===== 20.3-23.6 अमित भाडं =====
SIDE('R',L(20.3),23.5,800,`<div style="font:800 34px P;color:${CA}">भाडं · दर महिन्याला</div><div class="n" style="font:900 96px/1.2 P">₹0</div><div style="font:700 28px P;color:${MUT}">तोच flat</div>`,
 {draw:(t,lt,oo)=>{oo.el.querySelector('.n').textContent='₹'+fmt(25000*E.out(clamp((t-L(22.8))/.6)))}});sfx(L(22.8),'ticks',.4);
// ===== 23.6-31.2 नातेवाईक =====
A({t0:L(23.6),t1:31.1,x:540,y:640,w:900,cls:'chipw',html:`<span class="mid">👨‍👩‍👧 नातेवाईक म्हणाले…</span>`,enter:'pop',din:.3,exit:'fade',dout:.25,float:0,z:450,sfx:'pop',sfxv:.4});
SIDE('L',L(25.1),31.1,900,`<div style="font:900 50px/1.3 P">"शाब्बास!<br>स्वतःचं घर" 👏</div>`,{pad:'30px 26px'});
SIDE('R',L(28.6),31.1,900,`<div style="font:900 44px/1.3 P">"भाड्यात पैसा<br>वाया!" 🙄</div>`,{pad:'30px 26px'});
A({t0:L(30.6),t1:31.1,x:540,y:1250,w:700,cls:'chipw',html:`<div style="font:900 110px P;color:#fff">खरंच?</div>`,enter:'pop',din:.2,exit:'fade',dout:.2,float:0,z:450});
// ===== 31.2-38.2 भाडं +5% =====
SIDE('R',L(31.2),40.0,820,`<div style="font:800 34px P;color:${CA}">भाडं दर वर्षी +5%</div>
 <div style="display:flex;align-items:flex-end;gap:5px;height:230px;margin:14px 0 8px">${Array.from({length:20},(_,i)=>`<div class="bb" style="flex:1;height:${(25000*1.05**i)/66332*100}%;background:${CA};border-radius:4px 4px 0 0;transform:scaleY(0);transform-origin:bottom"></div>`).join('')}</div>
 <div style="font:700 28px P;color:${MUT}">20 वर्षांत एकूण भाडं</div><div class="n" style="font:900 80px/1.2 P;visibility:hidden">≈ ₹1 कोटी</div>
 <div class="z" style="font:800 34px/1.4 P;color:#ff8f8f;visibility:hidden">स्वतःची वीट: 0</div>`,
 {draw:(t,lt,oo)=>{oo.el.querySelectorAll('.bb').forEach((e,i)=>{e.style.transform=`scaleY(${E.out(clamp((t-L(33.6)-i*.1)/.3))})`});const n=oo.el.querySelector('.n');n.style.visibility=t>=L(36.3)?'visible':'hidden';const v=99.2*E.out(clamp((t-L(36.3))/.7));n.textContent=v>=99?'≈ ₹1 कोटी':'₹'+Math.round(v)+' लाख';oo.el.querySelector('.z').style.visibility=t>=L(38.6)?'visible':'hidden'}});
sfx(L(33.6),'ticks',.4);sfx(L(36.3),'pop',.5);
// ===== 40.1-42.6 स्कोअर =====
BANNER(L(40.1),42.5,900,`<div style="font:700 34px P;color:#5b6475">स्कोअर</div><span class="s1" style="color:${CV}">0</span> <span style="color:#c5cfdf">:</span> <span style="color:#0c9c7f">0</span>`,{fs:150,
 draw:(t,lt,oo)=>{oo.el.querySelector('.s1').textContent=t>=L(41.1)?'1':'0'}});sfx(L(41.1),'ding',.5);
// ===== 42.6-53.9 अमितची गोष्ट: गुंतवणूक =====
SIDE('R',L(42.6),46.4,820,`<div style="font-size:130px;text-align:center">🔒</div><div style="font:900 44px/1.3 P;text-align:center">पण अमितने शांतपणे<br>एक गोष्ट केली…</div>`,{pad:'30px 20px'});
SIDE('R',L(46.5),53.8,840,`<div style="font:800 34px P;color:${CA};margin-bottom:8px">📈 न चुकता गुंतवणूक</div>
 <div class="rw" style="font:700 30px/1.3 P;color:${MUT};opacity:.12">दर महिन्याचा फरक<div style="font:900 54px/1.2 P;color:#fff">+ ₹30,000</div></div>
 <div class="rw" style="font:700 30px/1.3 P;color:${MUT};opacity:.12;margin-top:10px">Down payment ची रक्कम<div style="font:900 54px/1.2 P;color:#fff">+ ₹21 लाख</div></div>
 <div class="rw" style="font:700 30px/1.3 P;color:${MUT};opacity:.12;margin-top:10px">परतावा (अंदाज)<div style="font:900 54px/1.2 P;color:${CA}">8% / वर्ष</div></div>`,{draw:rowsDraw([47.8,49.1,51.8])});
[47.8,49.1,51.8].forEach(k=>sfx(L(k),'pop',.4));
// ===== 53.9-69.2 दोन मनोरे (towers grow from the bottom of each lane) =====
const TOWER=(x,col,k,val,h,lab)=>A({t0:L(53.9),t1:69.1,x,y:1290,w:340,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.3,float:0,z:150,
  html:`<div style="height:760px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center"><div class="v" style="font:900 76px/1.2 P;color:#fff;visibility:hidden">₹0</div><div class="lb" style="font:700 28px/1.5 P;color:${MUT};visibility:hidden">${lab}</div><div class="tw" style="width:240px;height:${h}px;border-radius:24px 24px 0 0;background:linear-gradient(180deg,${col},${col}55);transform-origin:bottom;transform:scaleY(0)"></div></div>`,
  draw:(t,lt,oo)=>{const p=E.out(clamp((t-L(k))/1.0));oo.el.querySelector('.tw').style.transform=`scaleY(${p})`;const v=oo.el.querySelector('.v');v.style.visibility=oo.el.querySelector('.lb').style.visibility=t>=L(k)?'visible':'hidden';v.textContent='₹'+(val*p).toFixed(2)+' Cr'}});
TOWER(810,CA,56.1,2.40,520,'गुंतवणूक');TOWER(270,CV,61.7,2.12,459,'घराची किंमत (+5%/वर्ष)');
sfx(L(56.1),'ticks',.45);sfx(L(61.7),'ticks',.45);
A({t0:L(63.0),t1:69.1,x:810,y:560,w:300,cls:'noshadow',html:`<div style="font-size:120px;text-align:center">👑</div>`,enter:'drop',din:.5,exit:'fade',dout:.25,float:.2,z:350,sfx:'sparkle',sfxv:.5});
A({t0:L(63.0),t1:64.2,x:540,y:760,w:900,cls:'chipw',html:`<span class="mid" style="font-size:64px;background:${CA};color:#06221c">अमित पुढे!</span>`,enter:'zoom',din:.3,exit:'fade',dout:.25,float:0,z:450});
// ===== 64.3-69.2 अट =====
BANNER(L(64.3),69.1,760,`<div style="font:800 34px P;color:#ff7a1a">⚠️ एकच अट</div>गुंतवणूक न चुकता<div class="x" style="font:800 40px/1.4 P;color:#5b6475;visibility:hidden">थांबली → 🏠 घरच जिंकतं</div>`,{fs:62,
 draw:(t,lt,oo)=>{oo.el.querySelector('.x').style.visibility=t>=L(66.9)?'visible':'hidden'}});
// ===== 69.2-END CTA =====
A({t0:L(69.2),t1:END+1,x:540,y:520,w:1000,cls:'chipw',html:`<div style="font:900 86px/1.2 P;color:#fff">तुम्ही <span class="cv">विजय</span>,<br>की <span class="ca">अमित</span>?</div>`,enter:'zoom',din:.3,float:0,z:450,sfx:'whoosh',sfxv:.4});
COMMENT_BOX(L(70.3),71.5,L(70.5),71.1,'मी अमित 🔑',{y:1250,typeDur:.35});
FOLLOW_FLIP(L(73.2),END+1,74.2,{y:1150,col:'#ff7a59'});
A({t0:L(71.6),t1:END+1,x:540,y:1500,w:980,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 22px/1.5 P;color:${MUT}">* उदाहरण: ₹80 L flat, 20% down, stamp duty 6% + नोंदणी, कर्ज 8.5% / 20 वर्षं, भाडं ₹25,000 (+5%/वर्ष),<br>गुंतवणूक 8%, घर +5%/वर्ष · परतावा हमी नाही · आर्थिक सल्ला नाही</div>`});
}
