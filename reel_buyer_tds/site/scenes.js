const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - ₹50 लाखाचं घर घेताय? 1% TDS तुम्हीच कापायचा, builder नाही! (Income-tax Act 2025 s.393(1), was 194-IA; Form 141 / 132)
// "Paishacha pravas" look (look.md): isometric daytime city. Backgrounds = 6 Flow (Nano Banana) stills, slowly panned like a camera
// gliding over the map; everything that carries meaning (numbers, labels, cards, the split of the money) is drawn on top in code.
// Every item lands on its spoken word: Q('phrase') = start of that script phrase in the voice (site/cues.js); L = cue - 0.12.
const C={ink:'#0d1729',gold:'#b8862b',goldL:'#f2c14e',teal:'#1f8a8a',tealL:'#3fc1bd',coral:'#e8382a',green:'#1f9d61',greenL:'#4fe08a',card:'rgba(255,255,255,.94)'};
function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('कारण पन्नास'),Q('चला'),Q('इन्कम टॅक्स कायद्यानुसार'),Q('पण किंमत'),Q('तरी सुटका'),Q('आणि बिल्डरला हप्त्यांमध्ये'),Q('प्रत्येक हप्त्यावर'),Q('उशीर केला'),Q('तुम्ही घर घेताना'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;S.push(END);BOKEH_ON=()=>0;
const t60=Q('साठ लाखांच्या'),t48=Q('पण किंमत');
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.02*p})`});
for(const i of [1,4,5,6,8,9])sfx(S[i]-.12,'whoosh',.25);

// ---------- backgrounds: Flow stills, each a slow camera glide over the map (pan + zoom), cross-faded ----------
const BGP=(img,t0,t1,o={})=>BG(Object.assign({img,t0,t1,s0:1.04,s1:1.13,x0:-20,x1:20,y0:10,y1:-14,fade:.5},o));
BGP('bg1.jpg',-.3,S[1]);
BGP('bg2.jpg',S[1],S[3],{x0:30,x1:-30});
BGP('bg3.jpg',S[3],t60,{s0:1.0,s1:1.12,y0:30,y1:-20});
BGP('bg2.jpg',t60,S[4],{s0:1.12,s1:1.2,x0:-10,x1:30});
BGP('bg4.jpg',S[4],S[6],{s0:1.02,s1:1.16});
BGP('bg5.jpg',S[6],S[8],{x0:30,x1:-25});
BGP('bg6.jpg',S[8],END+1,{s0:1.03,s1:1.12});
// soft wash at the top so dark titles always read on the bright sky
TINT(-1,END+1,'linear-gradient(180deg,rgba(255,250,240,.72) 0%,rgba(255,250,240,.35) 22%,rgba(255,250,240,0) 34%)',.01);

// ---------- text helpers (ink on the bright sky, gold / teal / coral accents) ----------
const G=s=>`<span style="color:${C.gold}">${s}</span>`, T=s=>`<span style="color:${C.teal}">${s}</span>`, R=s=>`<span style="color:${C.coral}">${s}</span>`, GR=s=>`<span style="color:${C.green}">${s}</span>`;
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||62}px/1.2 P;color:${C.ink};white-space:nowrap;text-shadow:0 0 18px rgba(255,255,255,.95),0 0 4px #fff">${h}</div>`;
  return A(Object.assign({t0,t1:t1-.12,x:540,y,w:1000,cls:'chipw noshadow',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop_ui',sfxv:.35,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const CARD=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0,t1:t1-.12,x,y,w,cls:'noshadow',z:55,enter:'up',din:.4,exit:'fade',dout:.2,float:.2,sfx:'pop_ui',sfxv:.45,
  html:`<div style="background:${o.bg||C.card};border:${o.bd||`4px solid ${C.goldL}`};border-radius:26px;padding:${o.pad||'22px 28px'};text-align:center;color:${o.col||C.ink};box-shadow:0 18px 40px rgba(40,30,10,.3)">${html}</div>`},o));
const PILL=(t0,t1,y,texts,o={})=>{const P=([k,h])=>`<span style="display:inline-block;background:${k==='g'?`linear-gradient(180deg,${C.greenL},${C.green})`:k==='c'?`linear-gradient(180deg,#ff6a55,${C.coral})`:k==='t'?`linear-gradient(180deg,${C.tealL},${C.teal})`:`linear-gradient(180deg,${C.goldL},${C.gold})`};color:${k==='y'?C.ink:'#fff'};font:800 ${o.fs||46}px/1 P;padding:22px 40px 16px;border-radius:999px;white-space:nowrap;box-shadow:0 14px 30px rgba(40,30,10,.35),inset 0 2px 0 rgba(255,255,255,.4)">${h}</span>`;
  return A(Object.assign({t0,t1:t1-.12,x:540,y,w:1040,cls:'chipw noshadow',z:56,enter:'pop',din:.4,exit:'fade',dout:.2,float:.12,sfx:'pop',sfxv:.5,html:'',texts:texts.map(([t,k,h])=>[t,P([k,h])])},o))};
const COUNT=(t0,t1,x,y,w,from,to,tc,dur,fmt,o={})=>A(Object.assign({t0,t1:t1-.12,x,y,w,cls:'chipw noshadow',z:57,enter:'pop',din:.35,exit:'fade',dout:.2,float:.15,
  html:`<div style="display:inline-block;background:${o.bg||C.card};border:4px solid ${o.bd||C.goldL};border-radius:24px;padding:18px 26px 12px;box-shadow:0 16px 34px rgba(40,30,10,.3)"><div style="font:700 ${o.lfs||28}px/1.2 P;color:${o.lc||'#5a6378'}">${o.label||''}</div><div class="n" style="font:900 ${o.fs||64}px/1.15 P;color:${o.col||C.ink};white-space:nowrap">${fmt(from)}</div></div>`,
  draw:(t,lt,oo)=>{const v=lerp(from,to,E.out(clamp((t-tc)/dur)));const s=fmt(v),n=oo.el.querySelector('.n');if(n.textContent!==s)n.textContent=s}},o));
const INR=v=>'₹'+Math.round(v).toLocaleString('en-IN');

// ---------- HUD ----------
A({t0:-.2,t1:S[10],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,html:`<div style="background:rgba(13,23,41,.82);border-radius:20px;padding:14px 16px;box-shadow:0 8px 20px rgba(0,0,0,.25)"><img src="a/logo_white.png" style="width:138px;display:block"></div>`});

// ============ 0 · HOOK: ₹60 लाख all to the builder, then a notice ============
{const tn=L(Q('नोटीस'));
 TITLE(-.15,S[1],430,[[-.15,`घर घेतलं: ${G('₹60 लाख')}`],[L(Q('सगळे पैसे')),`सगळे पैसे → ${G('builder')}`],[tn,`आणि Income Tax ${R('notice!')}`]]);punch(0,.05);sfx(0,'impact_bass',.3);
 COUNT(.3,S[1],330,1360,420,0,6000000,.3,1.2,INR,{label:'घराची किंमत'});
 A({t0:tn,t1:S[1]+.1,x:300,y:820,w:300,cls:'noshadow',z:60,enter:'drop',din:.55,float:.2,sfx:'impact_bass',sfxv:.5,
   html:`<div style="transform:rotate(-8deg);background:#fff;border:6px solid ${C.coral};border-radius:16px;padding:18px 10px 12px;text-align:center;box-shadow:0 18px 36px rgba(0,0,0,.35)"><div style="font:900 44px/1 P;color:${C.coral};letter-spacing:3px">NOTICE</div><div style="font:700 22px/1.4 P;color:#5a6378">Income Tax</div></div>`});
 shake(tn+.4,14);}

// ============ 1 · WHY: ₹50 लाख+, 1% TDS, the buyer's job ============
{const t1p=L(Q('एक टक्का टीडीएस')),tj=L(Q('बिल्डरची नाही'));
 TITLE(L(S[1]),S[2],430,[[L(S[1]),`${G('₹50 लाख')} किंवा जास्तचं घर`],[t1p,`${T('1% TDS')} कापायचा`]]);
 PILL(t1p,S[2],1180,[[t1p,'t','Toll: 1% TDS → सरकार']],{fs:44});
 CARD(tj,S[2],330,1400,380,`<div style="font:700 28px/1.2 P;color:#5a6378">जबाबदारी</div><div style="font:900 50px/1.2 P;color:${C.coral}">Builder ✗</div>`,{bd:`4px solid ${C.coral}`});
 CARD(L(Q('तुमची असते')),S[2],690,1400,300,`<div style="font:700 28px/1.2 P;color:#5a6378">जबाबदारी</div><div style="font:900 50px/1.2 P;color:${C.green}">तुमची ✓</div>`,{bd:`4px solid ${C.green}`,sfx:'pop'});}

// ============ 2 · HOW? + toll-barrier wipe ============
TITLE(L(S[2]),S[3]-.2,700,[[L(S[2]),`नक्की ${T('कसं')}?`]],{fs:80});
{const t=S[3]-.06;
 A({t0:t-.5,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:720,
   html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden"><div class="arm" style="position:absolute;left:-60px;top:900px;width:2600px;height:150px;transform-origin:60px 75px;border-radius:75px;background:repeating-linear-gradient(90deg,${C.coral} 0 160px,#fff 160px 320px);box-shadow:0 20px 50px rgba(0,0,0,.35)"></div>
     <div class="wash" style="position:absolute;inset:0;background:#f3e7d3"></div></div>`,
   draw:(tt,lt,oo)=>{const a=oo.el.querySelector('.arm'),w=oo.el.querySelector('.wash');const p=tt<t?E.inout(clamp((tt-(t-.5))/.5)):1-E.inout(clamp((tt-t)/.5));
     a.style.transform=`rotate(${lerp(-90,0,p)}deg)`;w.style.opacity=Math.max(0,p-.55)*1.6;}});
 sfx(t-.45,'swoosh',.6);sfx(t,'thud',.45);punch(t,.04);}

// ============ 3 · THE RULE: Act 2025 s.393(1); ₹60 L crosses the ₹50 L line; 1% to govt; the split ============
{const tl=L(S[3]),tk=L(Q('घराची किंमत')),tc=L(Q('एक टक्का कापून')),th=L(Q('साठ हजार')),t59=L(Q('एकोणसाठ')),tg=L(Q('सरकारला'));
 CARD(tl,t60,540,440,880,`<div style="font:800 38px/1.25 P">Income-tax Act 2025 · ${T('कलम 393(1)')}</div><div style="font:600 26px/1.4 P;color:#5a6378">(1961 कायदा: कलम 194-IA) · 1 एप्रिल 2026 पासून</div>`,{bd:`4px solid ${C.tealL}`});
 // threshold bars drawn on top of the coin towers
 A({t0:tk,t1:t60,x:540,y:1150,w:760,cls:'noshadow',z:54,enter:'up',din:.4,float:0,sfx:'pop_ui',sfxv:.45,exit:'fade',dout:.2,
   html:`<div style="position:relative;height:380px;background:${C.card};border-radius:26px;border:4px solid ${C.goldL};box-shadow:0 18px 40px rgba(40,30,10,.3)">
     <div style="position:absolute;left:40px;right:40px;bottom:40px;height:4px;background:#d8ccb4"></div>
     <div class="ln" style="position:absolute;left:30px;right:30px;bottom:${40+250*50/66}px;border-top:5px dashed ${C.coral}"></div><div style="position:absolute;right:36px;bottom:${50+250*50/66}px;font:800 30px P;color:${C.coral}">₹50 लाख</div>
     <div class="b1" style="position:absolute;left:150px;bottom:44px;width:170px;height:0;border-radius:12px 12px 0 0;background:linear-gradient(180deg,${C.goldL},${C.gold})"></div>
     <div class="l1" style="position:absolute;left:120px;width:230px;text-align:center;font:900 40px P;color:${C.ink};opacity:0">₹60 लाख ✓</div></div>`,
   draw:(t,lt,oo)=>{const p=E.out(clamp((t-tk-.2)/.9)),h=250*60/66*p;const b=oo.el.querySelector('.b1');b.style.height=h+'px';const l=oo.el.querySelector('.l1');l.style.bottom=(52+h)+'px';l.style.opacity=clamp((p-.85)*7);
     b.style.boxShadow=p>.99?`0 0 30px ${C.greenL}`:'none'}});
 sfx(tk+1.05,'pop',.5);
 PILL(tc,t60,1450,[[tc,'t','खरेदीदार: 1% कापून → सरकार']],{fs:40});
 // the split on bg2 (toll gate): ₹60,00,000 × 1%
 COUNT(t60-.1,S[4],540,1010,560,0,6000000,t60,.6,INR,{label:'₹60 लाखाचं घर × 1%',fs:58});
 COUNT(th,S[4],540,1010,560,0,60000,th,.6,INR,{label:'TDS',col:C.teal,bd:C.tealL,fs:72,enter:'zoom'});sfx(th,'impact_bass',.45);punch(th,.05);
 COUNT(t59,S[4],300,1330,420,6000000,5940000,t59,.8,INR,{label:'→ Builder',fs:50});
 COUNT(tg,S[4],720,1330,300,0,60000,tg,.5,INR,{label:'→ सरकार',col:C.teal,bd:C.tealL,fs:50});}

// ============ 4 · LOOP 1: ₹48 लाख + parking + club shown separately? ============
// one bar chart lives through scenes 4 and 5: 48 L under the line, then parking + club stack on, then the stamp-duty-value bar
{const tq=L(S[4]),tp=L(Q('पार्किंग क्लब हाऊस')),ts=L(Q('किमतीतच')),tr=L(Q('रेडी रेकनर')),tn=L(Q('नवराबायकोने'));
 TITLE(tq,S[5],430,[[tq,`किंमत ${G('₹48 लाख')} दाखवली…`],[tp,`आणि parking, club ${R('वेगळे')}?`]]);
 TITLE(L(S[5]),S[6],430,[[L(S[5]),`तरी ${R('सुटका नाही')}`],[tr,`${G('Ready reckoner')} जास्त? तीच धरा`],[tn,`नवरा-बायको: ${G('एकूण')} किंमत`]],{fs:58});
 const H=330,U=H/66;
 A({t0:tq,t1:S[6],x:540,y:1250,w:820,cls:'noshadow',z:54,enter:'up',din:.4,float:0,sfx:'pop_ui',sfxv:.45,exit:'fade',dout:.25,
   html:`<div style="position:relative;height:${H+120}px;background:${C.card};border-radius:26px;border:4px solid ${C.goldL};box-shadow:0 18px 40px rgba(40,30,10,.3)">
     <div style="position:absolute;left:40px;right:40px;bottom:60px;height:4px;background:#d8ccb4"></div>
     <div style="position:absolute;left:30px;right:30px;bottom:${60+50*U}px;border-top:5px dashed ${C.coral}"></div><div style="position:absolute;right:34px;bottom:${70+50*U}px;font:800 28px P;color:${C.coral}">₹50 लाख</div>
     <div style="position:absolute;left:110px;bottom:64px;width:190px;height:${48*U}px;border-radius:10px 10px 0 0;background:linear-gradient(180deg,${C.goldL},${C.gold})"></div>
     <div class="pk" style="position:absolute;left:110px;width:190px;height:${2.5*U}px;background:#6b7bb5;border-radius:6px;font:800 20px/${2.5*U}px P;color:#fff;text-align:center">Parking</div>
     <div class="cb" style="position:absolute;left:110px;width:190px;height:${2*U}px;background:${C.tealL};border-radius:6px;font:800 20px/${2*U}px P;color:#fff;text-align:center">Club</div>
     <div class="tl" style="position:absolute;left:80px;width:250px;text-align:center;font:900 36px P;color:${C.ink}">₹48 लाख</div>
     <div class="sd" style="position:absolute;left:400px;bottom:64px;width:190px;height:0;border-radius:10px 10px 0 0;background:linear-gradient(180deg,#9fb0e8,#4b5fa8)"></div>
     <div class="sdl" style="position:absolute;left:360px;width:280px;text-align:center;font:800 26px/1.2 P;color:#4b5fa8;opacity:0">stamp duty value<br><span style="font-size:34px">₹55 लाख ↑</span></div>
     <div style="position:absolute;left:0;right:0;bottom:14px;text-align:center;font:600 22px P;color:#5a6378">उदाहरण</div></div>`,
   draw:(t,lt,oo)=>{const el=oo.el,k=E.out(clamp((t-ts)/.6));
     const pk=el.querySelector('.pk'),cb=el.querySelector('.cb');
     pk.style.bottom=lerp(64,64+48*U,k)+'px';pk.style.left=lerp(420,110,k)+'px';pk.style.opacity=clamp((t-tp)/.3);
     cb.style.bottom=lerp(64+2.5*U+6,64+50.5*U,k)+'px';cb.style.left=lerp(420,110,k)+'px';cb.style.opacity=clamp((t-tp-.15)/.3);
     const top=48+4.5*k;const tl=el.querySelector('.tl');tl.style.bottom=(70+top*U+ (k>0?0:0))+'px';tl.textContent=k>.98?'₹52.5 लाख ✓':'₹48 लाख';tl.style.color=k>.98?C.green:C.ink;
     const s=E.out(clamp((t-tr)/.7));el.querySelector('.sd').style.height=55*U*s+'px';const sl=el.querySelector('.sdl');sl.style.bottom=(70+55*U*s)+'px';sl.style.opacity=clamp((s-.8)*5);
     oo.el.style.opacity=t>tn-.1?clamp(1-(t-tn+.1)/.3):1}});
 sfx(ts,'impact_bass',.4);punch(ts,.04);sfx(tr+.6,'pop',.45);
 // husband + wife: two packets merge into one total that crosses ₹50 लाख
 A({t0:tn,t1:S[6],x:540,y:1250,w:820,cls:'chipw noshadow',z:58,enter:'fade',din:.2,float:.1,exit:'fade',dout:.2,
   html:`<div style="position:relative;height:300px">
     <div class="a" style="position:absolute;top:30px;left:60px;width:280px;background:${C.card};border:4px solid ${C.goldL};border-radius:22px;padding:16px;text-align:center;font:800 30px/1.3 P;color:${C.ink};box-shadow:0 14px 30px rgba(40,30,10,.3)">पती<br><span style="font:900 46px P;color:${C.gold}">₹30 लाख</span></div>
     <div class="b" style="position:absolute;top:30px;right:60px;width:280px;background:${C.card};border:4px solid ${C.goldL};border-radius:22px;padding:16px;text-align:center;font:800 30px/1.3 P;color:${C.ink};box-shadow:0 14px 30px rgba(40,30,10,.3)">पत्नी<br><span style="font:900 46px P;color:${C.gold}">₹30 लाख</span></div>
     <div class="s" style="position:absolute;top:20px;left:50%;width:420px;margin-left:-210px;background:${C.card};border:5px solid ${C.green};border-radius:24px;padding:18px;text-align:center;font:800 30px/1.3 P;color:${C.ink};opacity:0;box-shadow:0 14px 30px rgba(40,30,10,.3)">एकूण<br><span style="font:900 60px P;color:${C.green}">₹60 लाख ✓</span></div></div>`,
   draw:(t,lt,oo)=>{const m=E.inout(clamp((t-L(Q('एकूण')))/.5));oo.el.querySelector('.a').style.transform=`translateX(${m*160}px) scale(${1-m*.3})`;oo.el.querySelector('.b').style.transform=`translateX(${-m*160}px) scale(${1-m*.3})`;
     oo.el.querySelector('.a').style.opacity=oo.el.querySelector('.b').style.opacity=1-m;const s=oo.el.querySelector('.s');s.style.opacity=m;s.style.transform=`scale(${.7+.3*E.back(m)})`}});
 sfx(L(Q('एकूण')),'pop',.5);}

// ============ 5-6 · INSTALMENTS: 1% on each; 30 days from month end; online form; TAN no, PAN yes ============
{const tq=L(S[6]),te=L(S[7]),tm=L(Q('महिन्याच्या शेवटापासून')),tf=L(Q('ऑनलाइन फॉर्म')),tt=L(Q('टॅन नंबर')),tpn=L(Q('पॅन पुरेसा'));
 TITLE(tq,S[8],430,[[tq,`Builder ला ${G('हप्त्यांमध्ये')}?`],[te,`${T('प्रत्येक हप्त्यावर')} 1%`],[tm,`${T('30 दिवसांत')} जमा`],[tf,`ऑनलाइन ${T('Form 141')}`]]);
 [0,1,2].forEach(i=>{const t0=te+.25+i*.35;
   CARD(t0,tm+.1,220+i*320,1150,280,`<div style="font:700 26px/1.2 P;color:#5a6378">हप्ता ${i+1}</div><div style="font:900 44px/1.2 P;color:${C.teal}">− 1%</div>`,{bd:`4px solid ${C.tealL}`,sfx:'pop',sfxv:.4,exit:'pop',dout:.2});});
 // calendar ring: 30 days from the end of the month
 A({t0:tm,t1:tt+.05,x:540,y:1250,w:380,cls:'chipw noshadow',z:56,enter:'zoom',din:.4,float:.1,sfx:'pop_ui',sfxv:.45,exit:'pop',dout:.25,
   html:`<div style="position:relative;width:380px;height:380px;background:${C.card};border-radius:50%;box-shadow:0 18px 40px rgba(40,30,10,.3)"><svg viewBox="0 0 200 200" width="380" style="position:absolute;inset:0"><circle cx="100" cy="100" r="82" fill="none" stroke="#e6dccb" stroke-width="16"/><circle class="rg" cx="100" cy="100" r="82" fill="none" stroke="${C.teal}" stroke-width="16" stroke-linecap="round" stroke-dasharray="515" stroke-dashoffset="515" transform="rotate(-90 100 100)"/></svg>
     <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><div class="d" style="font:900 96px/1 P;color:${C.ink}">0</div><div style="font:700 26px/1.3 P;color:#5a6378">दिवस<br>महिन्याच्या शेवटापासून</div></div></div>`,
   draw:(t,lt,oo)=>{const p=E.out(clamp((t-tm-.2)/1.4));oo.el.querySelector('.rg').style.strokeDashoffset=515*(1-p);oo.el.querySelector('.d').textContent=Math.round(30*p)}});
 CARD(tf,tt+.05,540,820,520,`<div style="font:900 52px/1.2 P;color:${C.teal}">Form 141</div><div style="font:600 26px/1.3 P;color:#5a6378">(आधी Form 26QB) · online</div>`,{bd:`4px solid ${C.tealL}`,enter:'down'});
 CARD(tt,S[8],320,1180,340,`<div style="font:900 56px/1.2 P;color:${C.ink}">TAN</div><div style="font:900 46px/1.2 P;color:${C.coral}">✗ नको</div>`,{bd:`4px solid ${C.coral}`});
 CARD(tpn,S[8],690,1180,300,`<div style="font:900 56px/1.2 P;color:${C.ink}">PAN</div><div style="font:900 46px/1.2 P;color:${C.green}">✓ पुरेसा</div>`,{bd:`4px solid ${C.green}`,sfx:'pop'});}

// ============ 7 · LATE = INTEREST; CERTIFICATE TO THE BUILDER ============
{const tu=L(S[8]),tv=L(Q('व्याज')),tc=L(Q('प्रमाणपत्र'));
 TITLE(tu,S[9],430,[[tu,`उशीर केला तर ${R('व्याज')}`],[tc,`प्रमाणपत्र ${GR('builder ला')}`]]);
 A({t0:tv,t1:tc+.05,x:540,y:1220,w:640,cls:'chipw noshadow',z:56,enter:'zoom',din:.4,float:.12,sfx:'impact_bass',sfxv:.4,exit:'pop',dout:.25,
   html:`<div style="background:${C.card};border:5px solid ${C.coral};border-radius:26px;padding:22px 26px;box-shadow:0 18px 40px rgba(40,30,10,.3)"><div style="font:800 32px/1.2 P;color:${C.coral}">दर महिना व्याज</div>
     <div style="display:flex;justify-content:space-around;margin-top:14px"><div><div style="font:900 64px/1 P;color:${C.ink}">1%</div><div style="font:600 22px/1.3 P;color:#5a6378">न कापल्यास</div></div><div><div style="font:900 64px/1 P;color:${C.ink}">1.5%</div><div style="font:600 22px/1.3 P;color:#5a6378">कापून न भरल्यास</div></div></div></div>`});
 CARD(tc,S[9],540,1220,600,`<div style="font:900 52px/1.2 P;color:${C.green}">Form 132 ✓</div><div style="font:600 26px/1.3 P;color:#5a6378">(आधी Form 16B) · TDS प्रमाणपत्र → builder</div>`,{bd:`5px solid ${C.green}`,enter:'right',sfx:'swoosh'});}

// ============ 8 · CTA ============
TITLE(L(S[9]),S[10],430,[[L(S[9]),`तुम्ही ${T('TDS')} कापला होता?`]]);
COMMENT_BOX(L(Q('कमेंटमध्ये')),S[10],L(Q('कमेंटमध्ये'))+.05,Q('सांगा'),'हो, Form भरला ✓',{y:1330,typeDur:.35,col:C.green});

// ============ OUTRO ============
A({t0:L(S[10]),t1:END+1,x:540,y:520,w:1000,cls:'chipw noshadow',z:50,enter:'up',din:.35,float:0,html:`<div style="font:700 50px/1.3 P;color:${C.ink};white-space:nowrap;text-shadow:0 0 16px #fff">अशाच ${G('घराच्या')} माहितीसाठी</div>`});
A({t0:L(Q('माहितीसाठी')),t1:END+1,x:540,y:860,w:600,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.15,
  html:`<div style="background:linear-gradient(160deg,#22396b,#15264a);border:5px solid ${C.goldL};border-radius:30px;padding:56px 60px;box-shadow:0 20px 50px rgba(20,15,5,.4)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(Q('आत्ताच')),END+1,Q('फॉलो'),{y:1240,col:C.teal});
A({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1430,w:940,cls:'chipw noshadow',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:rgba(13,23,41,.85);border-radius:16px;padding:12px 20px;font:600 21px/1.5 P;color:#c3cad8">* स्रोत: Income-tax Act 2025 कलम 393(1) [Table Sl. 3(i)] (1961: कलम 194-IA) · Form 141 / 132 (आधी 26QB / 16B)<br>उदाहरण: ₹60 लाख · NRI विक्रेत्यासाठी वेगळे नियम · माहिती दि. 3 डिसें 2026 · कर सल्ला नाही</div>`});

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={impact_bass:3,stamp:3,thud:2,click:2,ticks:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
