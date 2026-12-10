const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - Flat चे दर एवढे का वाढले? Simple Q&A ("लोक 3 प्रश्न विचारतात"), calm: no stamps / shakes.
// Look = Index II v3b (navy + gold, white text, big cut-outs). Every item on its word (L = cue - 0.12).
function buildScenes(){
const END=54.0;window.END=END;
const L=t=>t-.12;
const SEC=[0,5.9,23.4,35.8,46.6,49.2,END];
HOOKS.push(t=>{let i=0;while(i<SEC.length-2&&t>=SEC[i+1])i++;const p=clamp((t-SEC[i])/(SEC[i+1]-SEC[i]));document.getElementById('stage').style.transform=`scale(${1+.03*E.inout(p)})`});
BOKEH_ON=t=>(t<SEC[1])?0:1;
const INK='#0d1729';
const NAVY='linear-gradient(180deg,rgba(13,26,51,.82),rgba(13,26,51,.35) 38%,rgba(13,26,51,.3) 62%,rgba(13,26,51,.9))';
const FOCUS=[[L(19.1),L(20.3)],[L(30.8),L(32.7)]];
const bgF=(base)=>t=>{let b=0;for(const [a,c] of FOCUS){if(t>=a-.2&&t<=c+.2)b=Math.max(b,Math.min(clamp((t-a+.2)/.25),clamp((c+.2-t)/.25)))}return base+(b>0?` blur(${(b*5).toFixed(1)}px)`:'')};
const CUT=(img,t0,t1,o={})=>{const s=o.s||1.0,s1=s+(o.ds===undefined?.06:o.ds),fx=o.fx===undefined?540:o.fx,fy=o.fy===undefined?960:o.fy;
  const cx=v=>Math.max(-540*(v-1),Math.min(540*(v-1),-(fx-540)*v)),cy=v=>Math.max(-960*(v-1),Math.min(960*(v-1),-(fy-960)*v));
  BG({img,t0,t1,s0:s,s1,x0:cx(s),x1:cx(s1),y0:cy(s),y1:cy(s1),fade:o.fade||.14,filter:bgF(o.filter||'brightness(.62) saturate(.9)')});
  if(o.cut!==false&&t0>0){punch(t0,.02);sfx(t0,'swoosh',.15)}};
// question card: "प्रश्न N" chip + question text
function Q(n,t0,t1,txt){A({t0,t1,x:540,y:250,w:1040,cls:'chipw',html:`<span class="pill p-gold" style="font:900 48px/1 P;padding:20px 46px 14px">प्रश्न ${n}</span>`,enter:'down',din:.35,sfx:null,z:500,float:0});
  GL(t0+.1,t1,540,450,940,`<div style="font:800 52px/1.3 P;color:${INK}">${txt}</div>`,{white:true,pad:'24px 32px',enter:'flipx',din:.45,float:0,sfx:'whoosh',sfxv:.45})}
const ANS=(t0,t1,y,html,o={})=>GL(t0,t1,540,y,o.w||900,html,Object.assign({white:true,pad:'22px 30px',enter:'up',din:.35,float:0},o));
const pct=(t,k,to,d=.8)=>Math.round(to*E.out(clamp((t-L(k))/d)));

// ---------- transitions (calm: light sweep only) ----------
SWEEP(SEC[1]);SWEEP(SEC[2]);SWEEP(SEC[3]);SWEEP(SEC[4]);

// ---------- HUD ----------
A({t0:0,t1:SEC[5],x:128,y:108,w:190,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});
A({t0:SEC[1],t1:SEC[4],x:680,y:104,w:660,cls:'noshadow',enter:'fade',din:.4,float:0,z:600,
  html:`<div style="display:flex;gap:12px">${[1,2,3].map(()=>`<div class="sg" style="flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.18);overflow:hidden"><div style="height:100%;width:0;background:linear-gradient(90deg,#f2dfb6,#c9a66f);box-shadow:0 0 12px #e8cf9f"></div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{const st=[SEC[1],SEC[2],SEC[3],SEC[4]];oo.el.querySelectorAll('.sg>div').forEach((d,i)=>{d.style.width=(clamp((t-st[i])/(st[i+1]-st[i]))*100)+'%'})}});
A({t0:0,t1:SEC[5],x:840,y:162,w:440,cls:'noshadow',enter:'fade',din:.01,float:0,z:600,html:`<div style="display:inline-block;font:700 20px/1 P;color:#fff;background:rgba(255,255,255,.14);border:2px solid rgba(232,207,159,.5);border-radius:999px;padding:10px 20px">स्रोत: Anarock Research</div>`});

// ================= INTRO 0 - 5.9 =================
CUT('F1_new_towers_skyline.jpg',-.3,2.9,{s:1.1,ds:-.06,cut:false,filter:'brightness(.75) saturate(.95)'});
CUT('F1_new_towers_skyline.jpg',2.9,SEC[1],{s:1.5,fx:540,fy:1000,filter:'brightness(.6) saturate(.9)'});
TINT(0,SEC[1],NAVY,.2);
TXT(0,SEC[1],540,480,`<div style="font:900 84px/1.2 P;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.8)">Flat चे दर<br>एवढे का वाढले?</div>`,{enter:'fade',din:.01,float:0,sfx:null});
A({t0:0,t1:SEC[1],x:540,y:1080,w:380,img:'O42_house_price_tag.png',enter:'fade',din:.01,sfx:null,float:.15,z:40});
A({t0:L(1.8),t1:SEC[1],x:540,y:1450,w:1000,cls:'noshadow',enter:'up',din:.3,float:0,z:50,
  html:`<div style="display:flex;justify-content:center;gap:24px">${[1,2,3].map(i=>`<div class="q" style="width:150px;height:150px;border-radius:28px;background:linear-gradient(180deg,#f2dfb6,#c9a66f);color:${INK};font:900 80px/150px P;text-align:center;opacity:0">${i}</div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.q').forEach((e,i)=>{const p=clamp((lt-i*.15)/.3);e.style.opacity=p;e.style.transform=`scale(${p>0?E.back2(p):.5})`})}});
[0,1,2].forEach(i=>sfx(L(1.8)+i*.15,'pop',.4));
PILL(L(4.8),SEC[1],540,1680,'उत्तरं · आकड्यांसह','p-glass',{st:'font:800 40px/1 P',float:0});

// ================= Q1 · cement, steel? (5.9 - 23.4) =================
CUT('F2_construction_material.jpg',SEC[1],9.4,{s:1.05,cut:false});
CUT('F2_construction_material.jpg',9.4,15.0,{s:1.45,fx:300,fy:1150});
CUT('F2_construction_material.jpg',15.0,SEC[2],{s:1.3,fx:760,fy:900,filter:'brightness(.5) saturate(.85)'});
TINT(SEC[1],SEC[2],NAVY,.15);
Q(1,SEC[1]+.05,SEC[2],'Cement, steel महाग झालं<br>म्हणून?');
A({t0:L(6.7),t1:L(9.4),x:330,y:950,w:330,img:'O40_cement_bag.png',enter:'drop',din:.45,sfx:'thud',sfxv:.5,float:.1,z:42});
A({t0:L(7.4),t1:L(9.4),x:760,y:980,w:460,img:'O41_steel_bars.png',enter:'drop',din:.45,sfx:'thud',sfxv:.5,float:.1,z:42});
ANS(L(9.4),SEC[2],760,`<div style="font:700 32px/1.4 P;color:#6b5a45">Anarock · 7 मोठी शहरं · 2021 → 2025</div>`,{w:900,pad:'18px 26px'});
A({t0:L(15.0),t1:SEC[2],x:540,y:1250,w:900,cls:'noshadow',enter:'up',din:.35,float:0,z:50,
  html:`<div style="display:flex;align-items:flex-end;justify-content:center;gap:90px;height:520px">
   <div style="text-align:center;width:250px"><div class="c" style="font:900 64px P;color:#fff;margin-bottom:10px">0%</div><div class="b1" style="height:250px;border-radius:18px 18px 0 0;background:linear-gradient(180deg,#d9dde4,#9aa3b1);transform-origin:bottom;transform:scaleY(0)"></div><div style="font:800 36px/1.5 P;color:#fff">बांधकाम खर्च</div></div>
   <div style="text-align:center;width:250px"><div class="h" style="font:900 64px P;color:#fff;margin-bottom:10px;visibility:hidden">0%</div><div class="b2" style="height:420px;border-radius:18px 18px 0 0;background:linear-gradient(180deg,#f2dfb6,#c9a66f);transform-origin:bottom;transform:scaleY(0)"></div><div style="font:800 36px/1.5 P;color:#fff">घरांचे दर</div></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.b1').style.transform=`scaleY(${E.out(clamp((t-L(16.6))/.7))})`;oo.el.querySelector('.c').textContent='+'+pct(t,16.6,34)+'%';
   oo.el.querySelector('.b2').style.transform=`scaleY(${E.out(clamp((t-L(19.1))/.7))})`;const h=oo.el.querySelector('.h');h.style.visibility=t>=L(19.1)?'visible':'hidden';h.textContent='+'+pct(t,19.1,59)+'%'}});
sfx(L(16.6),'ticks',.45);sfx(L(19.1),'ticks',.5);punch(L(19.1),.04);
ANS(L(22.0),SEC[2],1650,`<div style="font:800 40px/1.3 P;color:${INK}">बांधकाम खर्च = एकमेव कारण नाही</div>`,{w:900,pad:'16px 26px'});

// ================= Q2 · बाकीची वाढ कुठून? (23.4 - 35.8) =================
CUT('F3_empty_land_plot.jpg',SEC[2],27.6,{s:1.05,cut:false});
CUT('F3_empty_land_plot.jpg',27.6,32.8,{s:1.5,fx:540,fy:1000,filter:'brightness(.5) saturate(.85)'});
CUT('F4_metro_airport.jpg',32.8,SEC[3],{s:1.1,fy:900,filter:'brightness(.6) saturate(.95)'});
TINT(SEC[2],SEC[3],NAVY,.15);
Q(2,SEC[2]+.05,SEC[3],'मग बाकीची वाढ<br>कुठून?');
A({t0:L(25.9),t1:L(32.8),x:540,y:820,w:1000,cls:'chipw',html:`<span class="pill p-gold" style="font:900 80px/1 P;padding:26px 52px 20px">मुख्य कारण: जमीन</span>`,enter:'zoom',din:.35,sfx:'impact',sfxv:.55,z:60,float:0});
ANS(L(29.3),L(32.8),1250,`<div style="font:700 34px/1.3 P;color:#6b5a45">जमिनीचे दर · मोठी शहरं · 2021 → 2026</div><div class="n" style="font:900 110px/1.1 P;color:${INK}">+0%</div>`,{w:900,
  draw:(t,lt,oo)=>{const n=oo.el.querySelector('.n');n.textContent=t<L(31.6)?'+'+pct(t,30.8,50,.5)+'%':'+50% ते +'+pct(t,31.6,120,.6)+'%'}});
sfx(L(30.8),'ticks',.5);sfx(L(31.6),'impact',.55);punch(L(31.6),.05);
A({t0:L(33.1),t1:SEC[3],x:540,y:1250,w:1000,cls:'noshadow',enter:'up',din:.35,float:0,z:50,
  html:`<div style="display:flex;justify-content:center;gap:22px"><span class="pill p-glass a1" style="font:900 50px/1 P;opacity:0">✈️ विमानतळ</span><span class="pill p-glass a2" style="font:900 50px/1 P;opacity:0">🚇 metro</span></div>
   <div class="a3" style="text-align:center;margin-top:26px;opacity:0"><span class="pill p-gold" style="font:900 56px/1 P">→ मागणी वाढली</span></div>`,
  draw:(t,lt,oo)=>{[['.a1',33.1],['.a2',33.8],['.a3',34.7]].forEach(([c,k])=>{const p=clamp((t-L(k))/.3);const e=oo.el.querySelector(c);e.style.opacity=p;if(c!=='.a3')e.style.display='inline-block';e.style.transform=`scale(${p>0?E.back2(p):.5})`})}});
[33.1,33.8,34.7].forEach(k=>sfx(L(k),'pop',.45));

// ================= Q3 · अजून वाढत राहणार? (35.8 - 46.6) =================
CUT('F1_new_towers_skyline.jpg',SEC[3],40.0,{s:1.35,fx:300,fy:1500,filter:'brightness(.55) saturate(.9)'});
CUT('F5_family_window.jpg',40.0,SEC[4],{s:1.05,cut:true,filter:'brightness(.6) saturate(.95)'});
TINT(SEC[3],SEC[4],NAVY,.15);
Q(3,SEC[3]+.05,SEC[4],'दर अजून असेच<br>वाढत राहणार?');
ANS(L(38.7),SEC[4],800,`<div style="font:700 34px/1.3 P;color:#6b5a45">2026 · मुंबई परिसर (MMR)</div><div class="n" style="font:900 120px/1.1 P;color:${INK};visibility:hidden">+4%</div><div style="font:700 30px P;color:#6b5a45">वर्षभरातली दरवाढ</div>`,{w:860,
  draw:(t,lt,oo)=>{const n=oo.el.querySelector('.n');n.style.visibility=t>=L(42.2)?'visible':'hidden';n.textContent='+'+pct(t,42.2,4,.4)+'%'}});
sfx(L(42.2),'pop',.55);
ANS(L(43.9),SEC[4],1250,`<div style="display:flex;align-items:center;gap:22px;justify-content:center"><div style="width:64px;height:64px">${IC.check}</div><div style="font:800 46px/1.3 P;color:${INK}">Ready reckoner<br>या वर्षी वाढवलेला नाही</div></div>`,{w:860});

// ================= CTA (46.6 - 49.2) =================
CUT('F5_family_window.jpg',SEC[4],SEC[5],{s:1.3,fy:900,filter:'brightness(.5) saturate(.9)',cut:false});
TINT(SEC[4],SEC[5],NAVY,.15);
GL(L(46.6),SEC[5],540,560,940,`<div style="font:800 54px/1.35 P;color:${INK}">तुमच्या भागात<br>flat चा दर किती आहे?</div>`,{white:true,pad:'30px 36px',float:0,sfx:null,enter:'zoom',din:.3});
COMMENT_BOX(L(47.2),SEC[5]-.05,L(47.5),48.4,'आमच्याकडे पण खूप वाढले!',{y:1300,typeDur:.45});

// ================= OUTRO (49.2 - END) =================
TXT(L(49.6),END+1,540,420,`<div style="font:800 62px/1.3 P;color:#fff">अशाच माहितीसाठी</div>`,{enter:'down',din:.4,float:0,sfx:null});
A({t0:SEC[5],t1:END+1,x:540,y:900,w:820,cls:'gl w',html:`<div style="padding:44px 56px 38px"><img src="a/logo_gold.png" style="width:100%;filter:none"></div>`,enter:'zoom',din:.5,sfx:'whoosh',sfxv:.5,z:50,float:0});
FOLLOW_FLIP(L(51.2),END+1,51.9,{y:1380,col:'#c9a66f'});
A({t0:50.2,t1:END+1,x:540,y:1540,w:980,cls:'chipw',enter:'fade',din:.4,float:0,z:40,html:`<div style="font:600 22px/1.5 P;color:rgba(255,255,255,.8)">* स्रोत: Anarock Research (सप्टें 2026; top 7 cities; घरांचे दर व बांधकाम 2021-2025, जमीन 2021-H1 2026)<br>Anarock MMR Q2 2026 · ready reckoner 2026-27 जैसे थे (IGR, बातम्यांनुसार)</div>`});
}
