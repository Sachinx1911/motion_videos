const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - Building चं टेरेस कोणाचं? (UDCPR 9.10.2 + RERA 2(n)). Index II v3b look: navy + gold, photos + cut-outs.
// Every item lands on its spoken word: L(cue) = cue - 0.12 (cues from cue_words.json, trimmed voice 86.24 s).
// No progress bar, no bokeh, no periodic shimmer. Orange = outline of the terrace being talked about (only).
// New transition for this reel: gold wipe-line (a navy slab with a gold edge slides across like a roof slab).
function buildScenes(){
const END=88.0;window.END=END;
const L=t=>t-.12;
const SEC=[0,7.04,12.06,16.16,22.5,25.7,29.1,36.12,38.82,41.84,47.8,53.38,60.24,64.22,70.64,77.45,82.34,END];
HOOKS.push(t=>{let i=0;while(i<SEC.length-2&&t>=SEC[i+1])i++;const p=clamp((t-SEC[i])/(SEC[i+1]-SEC[i]));document.getElementById('stage').style.transform=`scale(${1+.035*E.inout(p)})`});
BOKEH_ON=()=>0;
const INK='#0d1729',OR='#ff8a2a',GOLD='#e8cf9f';
const SH='text-shadow:0 8px 30px rgba(0,0,0,.8)';
const NAVY='linear-gradient(180deg,rgba(13,26,51,.72),rgba(13,26,51,.22) 34%,rgba(13,26,51,.2) 62%,rgba(13,26,51,.8))';
const DARK='linear-gradient(180deg,rgba(13,26,51,.84),rgba(13,26,51,.62) 50%,rgba(13,26,51,.88))';
const PH=(img,t0,t1,o={})=>{const b=BG(Object.assign({img,t0,t1,s0:1.12,s1:1.02,fade:.2,filter:'brightness(.92) saturate(.95)'},o));TINT(t0,t1,o.dark?DARK:NAVY,.2);return b};
// outline shapes drawn on top of a photo background (svg inside the bg element = moves with its Ken Burns)
function OUTL(b,iw,ih,shapes){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',`0 0 ${iw} ${ih}`);s.setAttribute('preserveAspectRatio','xMidYMid slice');
  s.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible';s.innerHTML=shapes.map(SHP).join('');b.el.appendChild(s);
  HOOKS.push(t=>drawShapes(s,shapes,t))}
const SHP=(sh,i)=>`<path class="s${i}" d="${sh.d}" pathLength="1" fill="${sh.fill||'none'}" fill-opacity="0" stroke="${sh.c||OR}" stroke-width="${sh.w||14}" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(0 0 ${sh.glow||12}px ${sh.c||OR})"/>`;
function drawShapes(root,shapes,t){shapes.forEach((sh,i)=>{const p=root.querySelector('.s'+i);const k=E.out(clamp((t-sh.t0)/(sh.dur||.45)));
  const gone=sh.t1?clamp((t-sh.t1)/.3):0;p.style.strokeDasharray=1;p.style.strokeDashoffset=1-k;p.style.opacity=(t<sh.t0?0:1)*(1-gone);
  p.setAttribute('fill-opacity',sh.fill?(sh.fo||.22)*clamp((t-sh.t0-(sh.dur||.45))/.3)*(1+.25*Math.sin(t*5)):0)})}
const P=pts=>'M'+pts.map(p=>p.join(' ')).join(' L')+' Z';
// cut-out with its own outline overlay (same coordinates as the png)
function CUTO(img,iw,ih,t0,t1,x,y,w,shapes,o={}){return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',enter:'pop',din:.45,sfx:'whoosh_deep',sfxv:.45,z:36,float:.3,
  html:`<div style="position:relative"><img src="a/${img}" style="width:100%;display:block;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5))"><svg viewBox="0 0 ${iw} ${ih}" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible">${shapes.map(SHP).join('')}</svg></div>`,
  draw:(t,lt,oo)=>drawShapes(oo.el,shapes,t)},o))}
const TXT2=(t0,t1,y,html,o={})=>TXT(t0,t1,o.x||540,y,`<div style="font:800 ${o.fs||58}px/1.25 P;color:#fff;${SH};white-space:nowrap">${html}</div>`,Object.assign({sfx:null,z:60,float:.15},o));
const BIG=(t0,t1,y,html,o={})=>TXT(t0,t1,o.x||540,y,`<div style="display:inline-block;font:800 ${o.fs||62}px/1.25 P;color:#fff;background:rgba(13,26,51,.72);padding:22px 40px 16px;border-radius:28px;backdrop-filter:blur(8px);white-space:nowrap">${html}</div>`,Object.assign({enter:'up',din:.3,sfx:'whoosh_deep',sfxv:.35,z:60},o));
const GP=(t0,t1,x,y,txt,fs=60,o={})=>A(Object.assign({t0,t1,x,y,w:1000,cls:'chipw',html:`<span class="pill ${o.c||'p-gold'}" style="font:900 ${fs}px/1.15 P;padding:${o.pad||'24px 48px 18px'};${o.st||''}">${txt}</span>`,enter:'zoom',din:.28,sfx:'impact_bass',sfxv:.5,z:62,float:0},o));
const TAG=(t0,t1,x,y,txt,c='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:700,cls:'chipw',html:`<span class="pill ${c}" style="font:800 ${o.fs||40}px/1 P;padding:17px 30px 12px">${txt}</span>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.5,z:62,float:0},o));
const BAN=(t0,t1,y,txt,o={})=>{A({t0,t1,x:o.x||540,y,w:1000,cls:'chipw',html:`<span class="pill p-red" style="font:900 ${o.fs||58}px/1.15 P;padding:22px 44px 17px">${txt}</span>`,enter:'stamp',din:.28,sfx:'stamp',sfxv:.75,z:64,float:0});shake(t0+.05,9)};
const NUM=(n,t0,t1,title)=>GP(t0,t1,540,470,`${n} · ${title}`,44,{enter:'zoom',din:.3,sfx:'pop_ui',sfxv:.55,z:500,pad:'20px 40px 14px',dout:.12});
const ROW=(cls,txt,o={})=>`<div class="${cls}" style="display:flex;align-items:center;gap:20px;padding:0 6px;opacity:0;max-height:0;overflow:hidden;${o.st||''}"><div class="ck" style="width:62px;height:62px;flex:none;border-radius:50%;background:#e6dfd2;font:900 38px/66px P;color:#fff;text-align:center"></div><div style="font:800 ${o.fs||46}px/1.2 P;color:${INK};white-space:nowrap">${txt}</div></div>`;
// list card: rows appear on their words, tick lands on its word
function LIST(t0,t1,y,head,rows,o={}){rows.forEach(r=>sfx(r.tk||r.t,'pop_ui',.45));return GL(t0,t1,540,y,o.w||800,`${head?`<div style="font:700 32px/1.3 P;color:#6b5a45;margin-bottom:6px;white-space:nowrap">${head}</div>`:''}${rows.map((r,i)=>ROW('r'+i,r.txt,r)).join('')}`,{white:true,pad:'24px 34px 18px',enter:'up',din:.35,float:.15,sfx:'whoosh_deep',sfxv:.35,
  draw:(t,lt,oo)=>{rows.forEach((r,i)=>{const e=oo.el.querySelector('.r'+i);const a=E.out(clamp((t-r.t)/.25));e.style.opacity=a;e.style.transform=`translateX(${(1-a)*-40}px)`;e.style.maxHeight=(a*96)+'px';e.style.paddingTop=e.style.paddingBottom=(14*a)+'px';
    const c=e.querySelector('.ck');const k=t>=(r.tk||r.t);c.textContent=k?'✓':'';c.style.background=k?(r.gold?'linear-gradient(180deg,#f2dfb6,#c9a66f)':'#1f9a52'):'#e6dfd2';
    c.style.transform=`scale(${k?1+.35*Math.exp(-(t-(r.tk||r.t))*7):1})`})}})}
// new transition: gold wipe-line (navy slab + gold leading edge, covers the cut at t)
function WIPE(t,dir=1){A({t0:t-.32,t1:t+.34,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:700,
  html:`<div style="width:1500px;height:2400px;margin:-240px 0 0 -210px;background:linear-gradient(90deg,#15264a 0,#1b2f5a 86%,#c9a66f 86%,#f2dfb6 91%,rgba(242,223,182,0) 100%);transform:skewX(-12deg);box-shadow:0 0 80px rgba(232,207,159,.5)"></div>`,
  fn:(tt)=>({dx:dir*lerp(-1700,1700,E.inout(clamp((tt-(t-.32))/.66)))})});sfx(t-.3,'whoosh_deep',.7);punch(t+.02,.04)}
const ALIVE=(k=1)=>(t,lt,o)=>({s:1+.012*k*Math.sin(t*2.3+o.ph),r:.8*k*Math.sin(t*1.25+o.ph),dy:5*k*Math.sin(t*1.7+o.ph)});

// ---------- image shapes (png / photo pixel coordinates) ----------
const ROOF62=P([[115,301],[549,115],[1289,250],[761,490]]);                       // O62 model: roof
const MID63=P([[493,940],[644,847],[847,755],[1083,826],[777,1045]]);              // O63 model: middle terrace
const ROOMS64=P([[108,514],[825,16],[1286,403],[1532,589],[1532,785],[809,1306],[265,795],[118,668]]); // O64: flat (carpet)
const TER64=P([[29,958],[251,801],[789,1296],[579,1492]]);                          // O64: terrace
const ROOF03=P([[89,330],[1438,330],[1438,2340],[89,2340]]);                         // P03 drone: whole roof
const MID09=P([[255,1330],[1210,1330],[1210,1615],[255,1625]]);                      // P09: middle-floor terrace

// ---------- transitions ----------
WIPE(SEC[1]);WIPE(SEC[3],-1);WIPE(SEC[6]);WIPE(SEC[9],-1);WIPE(SEC[11]);WIPE(SEC[14],-1);WIPE(SEC[15]);WIPE(SEC[16],-1);
for(const t of [SEC[2],SEC[4],SEC[5],SEC[7],SEC[8],SEC[10],SEC[12],SEC[13]]){sfx(t-.05,'swoosh',.45);punch(t,.035)}

// logo (top-left, inside the safe zone)
A({t0:0,t1:SEC[16],x:205,y:300,w:170,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});

// ================= HOOK 0 - 7.04 · बिल्डरची offer =================
PH('P01_top_terrace_offer.jpg',-.3,SEC[1],{s0:1.25,s1:1.04,y0:-40,y1:30,filter:'brightness(.95) saturate(1)'});
// frame 1, before the voice: the question
BIG(0,SEC[1],470,'वरचं टेरेस <span style="background:linear-gradient(180deg,#f2dfb6,#c9a66f);color:#1a1206;border-radius:16px;padding:2px 18px">तुमचं?</span>',{enter:'zoom',din:.25,sfx:'impact_bass',sfxv:.6,fs:66});punch(0.02,.07);
A({t0:L(0),t1:SEC[1],x:285,y:1080,w:350,img:'O60_salesman_offer.png',enter:'left',din:.4,sfx:'whoosh_deep',sfxv:.4,float:0,z:44,fn:ALIVE(1.1)});
TAG(L(.70),SEC[1],690,720,'सगळ्यात वरचा flat','p-glass',{fs:36,w:420});
TAG(L(2.70),SEC[1],690,830,'+ वरचं टेरेस 🎁','p-gold',{fs:40,w:420});punch(L(3.16),.05);
TAG(L(4.04),SEC[1],680,950,'फक्त थोडे जास्त ₹','p-glass',{fs:34,w:400});
A({t0:L(5.34),t1:SEC[1],x:680,y:1060,w:300,cls:'noshadow',html:`<div style="font:900 64px/1 P;color:#f2dfb6;${SH}">₹ ₹ ₹</div>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.4,float:0,z:45,fn:(t)=>({dy:-10*Math.abs(Math.sin(t*6))})});

// ================= TWIST 7.04 - 12.06 · विकताच येत नाही =================
PH('P02_society_building.jpg',SEC[1],SEC[2],{dark:true,s0:1.3,s1:1.12,y0:120,y1:-60,filter:'brightness(.62) saturate(.9)'});
TAG(L(7.04),L(8.12),540,470,'पण ॲक्च्युअली…','p-red',{fs:44,sfx:'impact_bass',sfxv:.5});
CUTO('O62_white_building_model.png',1440,2041,L(8.12),SEC[3],540,900,470,[{d:ROOF62,t0:L(9.50),dur:.35,fill:OR,fo:.3}],{enter:'rise',din:.45,fn:ALIVE(.6),
  moves:[{t:SEC[2],dur:.5,y:960,s:.92}]});
sfx(L(9.50),'pop_ui',.5);
TXT2(L(10.32),SEC[2],470,'एका flat ला',{enter:'down',din:.3,fs:62});
BAN(L(11.22),SEC[2],1390,'विकताच येत नाही!');punch(L(11.22),.06);

// ================= PROMISE 12.06 - 16.16 · उदाहरण =================
PH('P02_society_building.jpg',SEC[2],SEC[3],{s0:1.05,s1:1.15,filter:'brightness(.5) saturate(.85) blur(4px)'});
TXT2(L(12.58),SEC[3],470,'एका building चं उदाहरण',{enter:'down',din:.3,fs:56});
TAG(L(14.36),SEC[3],540,1330,'वरचं टेरेस कोणाचं?','p-gold',{fs:40});
TAG(L(15.34),SEC[3],540,1430,'नियम काय सांगतो?','p-glass',{fs:36});

// ================= UDCPR 16.16 - 22.5 · नियमांचं पुस्तक =================
PH('P03_roof_drone.jpg',SEC[3],SEC[4],{dark:true,s0:1.35,s1:1.2,filter:'brightness(.45) saturate(.8)'});
A({t0:L(16.16),t1:SEC[4],x:540,y:470,w:1000,cls:'chipw',html:'',enter:'down',din:.3,sfx:'pop_ui',sfxv:.45,z:60,float:0,
  texts:[[L(16.16),`<span class="pill p-glass" style="font:800 42px/1 P">मुंबई सोडून</span>`],[L(16.90),`<span class="pill p-glass" style="font:800 42px/1 P">मुंबई सोडून · उर्वरित महाराष्ट्र</span>`]]});
TXT2(L(18.0),SEC[4],610,'बांधकामाचे नियम',{enter:'up',din:.3,fs:62});
A({t0:L(19.32),t1:L(21.54),x:540,y:960,w:400,img:'O15_book_closed.png',enter:'drop',din:.5,sfx:'thud',sfxv:.5,float:0,z:40,fn:ALIVE(.6)});
A({t0:L(21.54),t1:SEC[4],x:540,y:960,w:520,img:'O16_book_open.png',enter:'pop',din:.35,sfx:'paper_rustle',sfxv:.6,float:0,z:40,fn:ALIVE(.5)});
A({t0:L(19.98),t1:SEC[4],x:540,y:1340,w:1000,cls:'chipw',html:'',enter:'zoom',din:.28,sfx:'impact_bass',sfxv:.5,z:62,float:0,
  texts:[[L(19.98),`<span class="pill p-gold" style="font:900 64px/1.1 P;padding:22px 48px 16px">UDCPR</span>`],[L(21.54),`<span class="pill p-gold" style="font:900 64px/1.1 P;padding:22px 48px 16px">UDCPR · 9.10.2</span>`]]});
punch(L(19.98),.06);

// ================= ROOF 22.5 - 25.7 · भाग करता येत नाहीत =================
{const b=PH('P03_roof_drone.jpg',SEC[4],SEC[5],{s0:1.04,s1:1.1,filter:'brightness(.9) saturate(.95)'});
 OUTL(b,1536,2752,[{d:ROOF03,t0:L(22.5),dur:.6,fill:OR,fo:.08},
   {d:'M764 330 V2340',c:'#fff',w:12,glow:6,t0:L(24.30),dur:.3,t1:L(25.08)},{d:'M89 1335 H1438',c:'#fff',w:12,glow:6,t0:L(24.42),dur:.3,t1:L(25.08)}]);}
sfx(L(22.5),'whoosh_deep',.35);sfx(L(24.30),'swoosh',.5);
A({t0:L(23.38),t1:SEC[5],x:540,y:470,w:1000,cls:'chipw',html:'',enter:'down',din:.3,sfx:'pop_ui',sfxv:.45,z:60,float:0,
  texts:[[L(23.38),`<span class="pill p-glass" style="font:800 46px/1 P">सगळ्यात वरचं टेरेस</span>`],[L(24.30),`<span class="pill p-glass" style="font:800 46px/1 P">टेरेसचे भाग?</span>`],
         [L(25.08),`<span class="pill p-red" style="font:900 50px/1 P">भाग करता येत नाहीत</span>`]],dout:.12});
sfx(L(25.08),'stamp',.6);shake(L(25.1),7);

// ================= COMMON ACCESS 25.7 - 29.1 · रस्ता सगळ्यांसाठी =================
PH('P04_terrace_door_open.jpg',SEC[5],SEC[6],{s0:1.04,s1:1.32,y0:0,y1:120,filter:'brightness(.85) saturate(.95)'});
TXT2(L(26.28),SEC[6],470,'तिथे जायचा रस्ता',{enter:'down',din:.3,fs:58});
A({t0:L(26.98),t1:SEC[6],x:540,y:1360,w:1000,cls:'chipw',html:'',enter:'zoom',din:.28,sfx:'pop_ui',sfxv:.5,z:62,float:0,
  texts:[[L(26.98),`<span class="pill p-glass" style="font:900 60px/1.1 P;padding:22px 46px 16px">सगळ्यांसाठी</span>`],[L(28.12),`<span class="pill p-gold" style="font:900 60px/1.1 P;padding:22px 46px 16px">सगळ्यांसाठी कॉमन</span>`]]});
sfx(L(28.12),'impact_bass',.55);punch(L(28.12),.07);flash(L(28.12),.3,'#fff4dc');

// ================= RERA 29.1 - 36.12 · कॉमन एरियाची यादी =================
PH('P06_common_staircase.jpg',SEC[6],L(33.12),{dark:true,s0:1.2,s1:1.08,filter:'brightness(.55) saturate(.85)'});
PH('B4_lift.jpg',L(33.12),L(33.96),{dark:true,s0:1.15,s1:1.05,filter:'brightness(.55) saturate(.85)'});
PH('P07_open_parking.jpg',L(33.96),L(35.10),{dark:true,s0:1.15,s1:1.05,filter:'brightness(.55) saturate(.85)'});
PH('P03_roof_drone.jpg',L(35.10),SEC[7],{dark:true,s0:1.2,s1:1.1,filter:'brightness(.6) saturate(.9)'});
for(const t of [L(33.12),L(33.96),L(35.10)])sfx(t-.04,'swoosh',.35);
A({t0:L(29.84),t1:SEC[7],x:540,y:560,w:240,cls:'gl w',html:`<div style="padding:22px 26px 16px"><img src="a/logo_maharera.png" style="width:100%;display:block"></div>`,enter:'pop',din:.35,sfx:'pop_ui',sfxv:.5,z:50,float:.2});
TXT2(L(30.26),SEC[7],760,'RERA कायदा',{enter:'up',din:.3,fs:52});
LIST(L(30.96),SEC[7],1170,'कॉमन एरियाची यादी',[{t:L(32.30),txt:'जिना'},{t:L(33.12),txt:'लिफ्ट'},{t:L(33.96),txt:'ओपन पार्किंग'},{t:L(35.10),txt:'टेरेससुद्धा!',gold:true}],{w:700});
punch(L(35.10),.06);sfx(L(35.10),'impact_bass',.45);

// ================= SOCIETY 36.12 - 38.82 · संपूर्ण सोसायटीचं (key reveal: blur behind) =================
PH('P08_residents_terrace_festival.jpg',SEC[7],SEC[8],{s0:1.3,s1:1.06,filter:t=>`brightness(${t>L(37.26)?.78:.92}) saturate(1) blur(${t>L(37.26)?3:0}px)`});
TXT2(L(36.80),SEC[8],1220,'ते टेरेस',{enter:'up',din:.3,fs:60});
GP(L(37.26),SEC[8],540,1370,'संपूर्ण सोसायटीचं',76,{pad:'26px 52px 20px'});punch(L(37.26),.07);flash(L(37.26),.25,'#fff4dc');

// ================= LOOP 38.82 - 41.84 · मग flat ला टेरेस नाहीच? =================
PH('P10_private_terrace_from_living.jpg',SEC[8],SEC[9],{dark:true,s0:1.2,s1:1.28,filter:'brightness(.45) saturate(.8) blur(5px)'});
A({t0:L(38.82),t1:SEC[9],x:540,y:1060,w:360,img:'O61_woman_confused.png',enter:'rise',din:.45,sfx:'whoosh_deep',sfxv:.4,float:0,z:44,fn:(t,lt)=>({r:3*Math.sin(t*2.6),dy:4*Math.sin(t*1.8)})});
A({t0:L(39.66),t1:SEC[9],x:540,y:470,w:1000,cls:'chipw',html:'',enter:'down',din:.3,sfx:'pop_ui',sfxv:.45,z:60,float:0,
  texts:[[L(39.66),`<div style="font:800 56px/1.25 P;color:#fff;${SH}">मग कोणत्याच flat ला</div>`],[L(41.0),`<div style="font:800 56px/1.25 P;color:#fff;${SH}">मग कोणत्याच flat ला<br><span class="pill p-gold" style="font:900 56px/1.1 P;padding:16px 36px 12px">टेरेस नाहीच?</span></div>`]]});
sfx(L(41.0),'pop_ui',.5);

// ================= TWIST 2 · 41.84 - 47.8 · मधल्या मजल्याचं टेरेस =================
{const b=PH('P09_setback_terrace_building.jpg',SEC[9],SEC[10],{s0:1.02,s1:1.12,filter:'brightness(.9) saturate(.95)'});
 OUTL(b,1536,2752,[{d:MID09,t0:L(44.18),dur:.5,fill:OR,fo:.2}]);}
TAG(L(41.84),L(44.18),540,470,'पण ॲक्च्युअली · ट्विस्ट','p-red',{fs:44,sfx:'impact_bass',sfxv:.5});
TXT2(L(44.18),SEC[10],470,'मधल्या मजल्याचं टेरेस',{enter:'down',din:.3,fs:56});sfx(L(44.18),'whoosh_deep',.35);
GL(L(46.84),SEC[10],540,1380,820,`<div style="font:800 50px/1.25 P;color:${INK};white-space:nowrap">एका flat ला जोडता येतं ✓</div>`,{white:true,pad:'22px 30px 18px',enter:'up',din:.3,float:.15,sfx:'pop_ui',sfxv:.5});

// ================= EXCLUSIVE 47.8 - 53.38 · carpet area बाहेर (key reveal) =================
PH('P10_private_terrace_from_living.jpg',SEC[10],L(50.46),{s0:1.05,s1:1.3,y0:0,y1:80,filter:'brightness(.88) saturate(.95)'});
PH('P10_private_terrace_from_living.jpg',L(50.46),SEC[11],{dark:true,s0:1.3,s1:1.36,y0:80,y1:80,filter:'brightness(.42) saturate(.8) blur(4px)'});
GP(L(48.48),SEC[11],540,470,'Exclusive Open Terrace',54,{pad:'22px 44px 16px'});punch(L(48.48),.05);
CUTO('O64_flat_plan_3d.png',1561,1570,L(50.46),SEC[11],540,1000,760,[{d:ROOMS64,c:GOLD,t0:L(50.94),dur:.5,fill:GOLD,fo:.16},{d:TER64,t0:L(52.20),dur:.35,fill:OR,fo:.3}],{enter:'zoom',din:.4,float:.2});
TAG(L(50.94),SEC[11],540,560,'Carpet area','p-glass',{fs:38,sfx:null,w:400});
BAN(L(52.20),SEC[11],1400,'टेरेस मोजलं जात नाही',{fs:52});

// ================= RECAP 1 · 53.38 - 60.24 =================
PH('P03_roof_drone.jpg',SEC[11],SEC[12],{dark:true,s0:1.15,s1:1.3,filter:'brightness(.5) saturate(.85)'});
TXT2(L(53.38),L(54.22),470,'थोडक्यात',{enter:'down',din:.25,fs:62});
NUM('1',L(54.22),L(60.24),'सगळ्यात वरचं टेरेस');
LIST(L(56.24),SEC[12],1180,'',[{t:L(56.24),txt:'सगळ्या सोसायटीचं'},{t:L(57.94),txt:'भाग नाहीत'},{t:L(58.92),txt:'कुलूप एकाचं नाही'}],{w:720});
A({t0:L(58.92),t1:SEC[12],x:540,y:760,w:190,img:'O01_padlock.png',enter:'pop',din:.3,sfx:'pop_ui',sfxv:.4,float:0,z:46,
  fn:(t)=>{const u=t-L(59.92);return u<0?{r:4*Math.sin(t*9)}:{dy:900*E.in3(clamp(u/.55)),r:lerp(0,40,clamp(u/.55)),o:1-clamp((u-.35)/.2)}}});
sfx(L(59.92),'thud',.5);

// ================= RECAP 2 · 60.24 - 64.22 =================
PH('P09_setback_terrace_building.jpg',SEC[12],SEC[13],{dark:true,s0:1.35,s1:1.45,y0:-120,y1:-160,filter:'brightness(.5) saturate(.85)'});
NUM('2',L(60.24),L(64.22),'मधल्या मजल्याचं टेरेस');
CUTO('O63_white_setback_model.png',1495,1717,L(60.62),SEC[13],540,930,600,[{d:MID63,t0:L(61.84),dur:.4,fill:OR,fo:.28}],{enter:'rise',din:.45,fn:ALIVE(.6)});
sfx(L(61.84),'pop_ui',.45);
GL(L(63.16),SEC[13],540,1400,780,`<div style="font:800 48px/1.25 P;color:${INK};white-space:nowrap">एका flat ला जोडता येतं ✓</div>`,{white:true,pad:'20px 30px 16px',enter:'up',din:.3,float:.15,sfx:'pop_ui',sfxv:.5});

// ================= RECAP 3 · 64.22 - 70.64 =================
PH('P12_buyer_reading_agreement.jpg',SEC[13],SEC[14],{dark:true,s0:1.2,s1:1.06,filter:'brightness(.5) saturate(.85)'});
NUM('3',L(64.22),SEC[14],'असं टेरेस');
CUTO('O64_flat_plan_3d.png',1561,1570,L(64.96),L(67.20),540,960,600,[{d:TER64,t0:L(65.26),dur:.35,fill:OR,fo:.3}],{enter:'pop',din:.35,exit:'pop'});
TAG(L(65.64),L(67.20),540,1360,'Carpet area मध्ये नाही','p-red',{fs:44});
// agreement as a clean card (note #2: no photo): rows come on their words, the terrace row gets a gold highlighter, ✓ on "तपासा"
{const RW=(cls,k,v)=>`<div class="${cls}" style="display:flex;justify-content:space-between;align-items:center;gap:18px;padding:18px 8px;border-top:2px dashed #d9d0c0;position:relative;opacity:0">
   <i class="hl" style="position:absolute;left:-6px;top:10px;bottom:10px;width:0;background:linear-gradient(90deg,rgba(242,223,182,.95),rgba(232,207,159,.75));border-radius:10px;z-index:0"></i>
   <div style="position:relative;font:800 40px/1.2 P;color:${INK};white-space:nowrap">${k}</div><div class="v" style="position:relative;font:700 32px/1.2 P;color:#6b5a45;white-space:nowrap">${v}</div></div>`;
 GL(L(67.50),SEC[14],540,960,840,`<div style="display:flex;align-items:center;gap:16px;margin-bottom:10px"><div style="width:74px;height:74px;flex:none;border-radius:18px;background:linear-gradient(180deg,#f2dfb6,#c9a66f);font:900 40px/78px P;color:${INK};text-align:center">§</div>
   <div style="text-align:left"><div style="font:700 26px/1.2 P;color:#8a7560">AGREEMENT FOR SALE</div><div style="font:900 46px/1.15 P;color:${INK}">करारनामा</div></div></div>
   ${RW('a1','Carpet area','… sq.ft')}${RW('a2','Exclusive open terrace','<span class="ck">वेगळा उल्लेख?</span>')}`,
  {white:true,pad:'26px 34px 18px',enter:'up',din:.4,float:.15,sfx:'paper_rustle',sfxv:.6,
   draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s);
     [['.a1',L(67.98)],['.a2',L(68.30)]].forEach(([c,tt])=>{const e=q(c),k=E.out(clamp((t-tt)/.25));e.style.opacity=k;e.style.maxHeight=(k*110)+'px';e.style.paddingTop=e.style.paddingBottom=(18*k)+'px';e.style.overflow='hidden'});
     q('.a2 .hl').style.width=(E.out(clamp((t-L(68.68))/.4))*104)+'%';
     const ok=t>=L(70.12);q('.a2 .ck').innerHTML=ok?'वेगळा उल्लेख ✓':'वेगळा उल्लेख?';q('.a2 .v').style.color=ok?'#1f9a52':'#6b5a45';
     q('.a2 .v').style.transform=`scale(${ok?1+.3*Math.exp(-(t-L(70.12))*7):1})`}});
 sfx(L(67.98),'pop_ui',.4);sfx(L(68.30),'pop_ui',.45);sfx(L(68.68),'swoosh',.45);sfx(L(70.12),'stamp',.55);punch(L(70.12),.05);}
GP(L(69.18),SEC[14],540,1380,'वेगळं लिहिलंय का?',60,{c:'p-glass',sfx:null});

// ================= INSIGHT 70.64 - 77.45 · मंजूर नकाशा (key reveal) =================
PH('P11_approved_plan_desk.jpg',SEC[14],SEC[15],{s0:1.1,s1:1.32,y0:60,y1:160,filter:t=>`brightness(${t>L(73.04)?.62:.8}) saturate(.95) blur(${t>L(73.04)?3:0}px)`});
TXT2(L(71.66),SEC[15],470,'जास्त पैसे भरण्याआधी',{enter:'down',din:.3,fs:56});
GP(L(73.04),SEC[15],540,620,'मंजूर नकाशा बघा',70,{pad:'26px 52px 20px'});punch(L(73.04),.07);flash(L(73.04),.2,'#fff4dc');
LIST(L(74.62),SEC[15],1120,'',[{t:L(74.80),tk:L(75.56),txt:'टेरेस कोणत्या मजल्यावर?',fs:44},{t:L(76.56),tk:L(77.06),txt:'कोणाचं दाखवलंय?',fs:44}],{w:800});

// ================= CTA 77.45 - 82.34 · उघडं की कुलूपबंद? =================
TINT(SEC[15],SEC[16],DARK,.2);
const LANE=(img,x,t0,t1,tOn,tOther)=>A({t0,t1,x,y:960,w:540,cls:'noshadow',html:`<div style="width:540px;height:1920px;overflow:hidden"><img src="a/${img}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`,enter:'fade',din:.2,float:0,z:5,sfx:null,allowOver:1,
  fn:(t)=>{const on=t>=tOn&&!(tOther&&t>=tOther);return {s:1,filter:`brightness(${t<tOn?.55:(on?1:.45)}) saturate(${on?1:.7})`}}});
LANE('P04_terrace_door_open.jpg',270,SEC[15],SEC[16],L(79.48),L(80.48));
LANE('P05_terrace_door_locked.jpg',810,SEC[15],SEC[16],L(80.48),null);
A({t0:SEC[15],t1:SEC[16],x:540,y:960,w:8,cls:'noshadow',html:`<div style="width:6px;height:1920px;background:linear-gradient(180deg,#f2dfb6,#c9a66f)"></div>`,enter:'fade',din:.2,float:0,z:6,sfx:null});
GL(L(77.45),SEC[16],540,640,840,`<div style="font:800 52px/1.3 P;color:${INK};white-space:nowrap">तुमच्या building चं टेरेस?</div>`,{white:true,pad:'24px 30px 18px',enter:'zoom',din:.3,float:0,sfx:'pop_ui',sfxv:.5});
TAG(L(79.48),SEC[16],270,470,'उघडं 🚪','p-gold',{fs:44,w:440});
TAG(L(80.48),SEC[16],790,470,'कुलूपबंद 🔒','p-red',{fs:44,w:440});
COMMENT_BOX(L(81.0),SEC[16]-.05,L(81.05),81.78,'आमचं कुलूपबंद 🔒',{y:1330,typeDur:.35});

// ================= OUTRO 82.34 - END =================
PH('P01_top_terrace_offer.jpg',SEC[16],END+1,{dark:true,s0:1.15,s1:1.05,filter:'brightness(.5) saturate(.85)'});
TXT2(L(82.34),END+1,500,'अशाच रिअल इस्टेट माहितीसाठी',{enter:'down',din:.35,fs:54});
A({t0:L(83.12),t1:END+1,x:540,y:880,w:740,cls:'gl w',html:`<div style="padding:44px 56px 38px"><img src="a/logo_gold.png" style="width:100%;filter:none"></div>`,enter:'zoom',din:.45,sfx:'whoosh_deep',sfxv:.4,z:50,float:.2});
FOLLOW_FLIP(L(84.04),END+1,85.58,{y:1260,col:'#c9a66f'});
A({t0:85.9,t1:END+1,x:540,y:1440,w:900,cls:'chipw',enter:'fade',din:.4,float:0,z:40,sfx:null,html:`<div style="font:600 21px/1.5 P;color:rgba(255,255,255,.82)">* UDCPR 2020 (नियम 9.10.2, व्याख्या 25) · RERA कायदा 2016 (कलम 2(k), 2(n))<br>माहिती दि. 1 डिसें 2026 पर्यंत · सर्वसाधारण माहिती, कायदेशीर सल्ला नाही</div>`});
// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={impact_bass:3,stamp:3,thud:2,paper_rustle:2,click:2,ticks:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}

/*STUDIO-SFX-BEGIN (Reel Studio makes this block from site/sfx_edits.json: effects moved or removed on the timeline - do not edit by hand; Claude folds these into the code above)*/
;(function(){const E=[{"type": "whoosh_deep", "t0": 6.74, "del": true}, {"type": "impact_bass", "t0": 41.72, "del": true}, {"type": "whoosh_deep", "t0": 41.54, "del": true}];const B=buildScenes;buildScenes=function(){B.apply(this,arguments);for(const k of E){const i=SFX.findIndex(s=>!s._sx&&s.type===k.type&&Math.abs(s.t-k.t0)<.002);if(i<0)continue;if(k.del){SFX.splice(i,1);continue}SFX[i]._sx=1;SFX[i]._t0=k.t0;SFX[i].t=k.t}}})();
/*STUDIO-SFX-END*/
