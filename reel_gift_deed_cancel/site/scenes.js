const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - मुलाला घर gift केलं, तो सांभाळत नाही? Gift रद्द होऊ शकतं (Senior Citizens Act 2007 s.23 + SC 2 Jan 2025 + Bombay HC 3 Oct 2025)
// "Ghar at dusk" look (look.md, LOOK_REMIX.md): illustrated evening city behind everything, the society building is the stage;
// inside the house = a dark room with an arched window onto the blurred city. Marigold = family / facts, coral = रद्द / warning.
// Every item lands on its spoken word: Q('phrase') = start of that script phrase in the voice (site/cues.js, tools/make_cues_js.py); L = cue - 0.12.
function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पण कायदा'),Q('चला'),Q('दोन हजार सातच्या'),Q('पण गिफ्ट डीडमध्ये'),Q('ऑक्टोबर'),Q('आणि जानेवारी'),Q('मग यासाठी'),Q('नाही अर्ज'),Q('फक्त एक'),Q('तुमच्या ओळखीत'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;S.push(END);BOKEH_ON=()=>0;
const IN0=S[3]-.06,IN1=S[10]-.06; // inside the house (room + blurred city) between the two doors
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.025*p})`});
for(const i of [1,4,6,7,8,9,11])sfx(S[i]-.12,'whoosh',.3);
CITY({fx:t=>{const k=t>=IN0&&t<IN1?1:0;return {blur:k*7,dim:k*.18}}});

// ---------- text helpers ----------
const M=s=>`<span style="color:${HM.mariL}">${s}</span>`, C=s=>`<span style="color:${HM.coralL}">${s}</span>`;
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||64}px/1.2 P;color:#fff;white-space:nowrap;text-shadow:0 6px 22px rgba(0,0,0,.55)">${h}</div>`;
  return A(Object.assign({t0,t1:t1-.12,x:540,y,w:1000,cls:'chipw noshadow',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop_ui',sfxv:.35,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const CHIP=(t0,t1,y,txt,o={})=>A(Object.assign({t0,t1:t1-.12,x:540,y,w:1000,cls:'chipw noshadow',z:50,enter:'pop',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop_ui',sfxv:.4,
  html:`<span style="display:inline-block;background:${o.bg||'rgba(13,23,41,.72)'};border:3px solid ${HM.mari};color:${o.col||'#fff'};font:800 ${o.fs||44}px/1 P;padding:18px 34px 13px;border-radius:999px;white-space:nowrap;box-shadow:0 10px 30px rgba(0,0,0,.4)">${txt}</span>`},o));
const PILLC=(t0,t1,y,texts,o={})=>{const P=([kind,h])=>`<span style="display:inline-block;background:${kind==='c'?`linear-gradient(180deg,${HM.coralL},${HM.coral})`:`linear-gradient(180deg,${HM.mariL},${HM.mari})`};color:${kind==='c'?'#fff':HM.ink};font:800 ${o.fs||46}px/1 P;padding:22px 40px 16px;border-radius:999px;white-space:nowrap;box-shadow:0 14px 34px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,255,255,.4)">${h}</span>`;
  return A(Object.assign({t0,t1:t1-.12,x:540,y,w:1040,cls:'chipw noshadow',z:55,enter:'pop',din:.4,exit:'fade',dout:.2,float:.15,sfx:'pop',sfxv:.5,html:'',texts:texts.map(([t,k,h])=>[t,P([k,h])])},o))};

// ---------- HUD: logo, disclaimer ----------
A({t0:-.2,t1:S[11],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,html:`<img src="a/logo_white.png" style="width:170px;display:block;filter:drop-shadow(0 4px 10px rgba(0,0,0,.5))">`});
A({t0:-.2,t1:S[11],x:830,y:300,w:300,cls:'chipw noshadow',z:600,enter:'fade',din:.01,float:0,html:`<div style="text-align:right;font:600 21px/1 P;color:${HM.mut}">कायदेशीर सल्ला नाही</div>`});

// ============ 0-2 · OUTSIDE: the gift, the neglect, the law, then we walk to the door ============
{const zoom0=S[3]-1.45;
 HOUSE(-.3,S[3]+.05,540,1010,660,{enter:'fade',din:.3,
  plate:[[-1,'आई-बाबा'],[L(Q('मुलाच्या')),'मुलगा'],[L(Q('घर परत')),'आई-बाबा']],
  wrap:L(Q('गिफ्ट केलं')),untie:L(Q('रद्द होऊ')),dim:[L(Q('सांभाळत नाही')),L(Q('घर परत'))],
  extra:{fn:t=>{const p=E.in3(clamp((t-zoom0)/1.4));const s=1+p*1.7;return {s,dy:p*(960-1010-308*s)}}}});
 sfx(L(Q('गिफ्ट केलं')),'swoosh',.6);sfx(L(Q('मुलाच्या')),'pop_ui',.4);sfx(L(Q('घर परत')),'pop_ui',.45);}
TITLE(-.15,S[1],420,[[-.15,`घर ${M('gift')} केलं`],[L(Q('तोच मुलगा')),`आता ${C('सांभाळ नाही')}`]]);punch(0,.05);sfx(0,'impact_bass',.35);
CHIP(L(Q('कमाईचं')),S[1],1470,`आयुष्यभराची कमाई → मुलाच्या नावावर`,{fs:36});
TITLE(L(S[1]),S[2],420,[[L(S[1]),`पण ${M('कायदा')} म्हणतो`]]);
PILLC(L(Q('रद्द होऊ')),S[2],1470,[[L(Q('रद्द होऊ')),'c','Gift रद्द होऊ शकतं'],[L(Q('आईवडिलांच्या नावावर')),'m','घर परत आई-बाबांच्या नावावर']],{sfx:'impact_bass',sfxv:.5});punch(L(Q('रद्द होऊ')),.06);
TITLE(L(Q('कधी')),S[3]-.3,420,[[L(Q('कधी')),`नक्की ${M('कधी')}?`],[L(Q('कसं')),`नक्की ${M('कधी')}? ${M('कसं')}?`]]);
DOOR(S[3]-.1);

// ============ 3 · INSIDE: Act 2007, section 23, the two conditions, the deed tears ============
ROOM(IN0,IN1);
BOOK(L(S[3]),L(Q('अटीवर'))+.1,540,820,680,
  `<div style="font:700 26px/1.3 P">Senior Citizens Act</div><div style="font:900 78px/1.1 P;color:${HM.mariD}">2007</div><div style="font:700 26px/1.3 P">ज्येष्ठ नागरिक कायदा</div>`,
  `<div style="font:700 34px/1 P">कलम</div><div style="font:900 130px/1.05 P;color:${HM.coral}">23</div>`,L(Q('तेवीस')),{exit:'up',dout:.3});
sfx(L(Q('तेवीस')),'impact_bass',.4);punch(L(Q('तेवीस')),.04);
A({t0:L(Q('साठ')),t1:L(Q('अटीवर'))+.1,x:850,y:560,w:170,cls:'noshadow',z:60,enter:'pop',din:.35,sfx:'pop',sfxv:.5,float:.3,
  html:`<div style="width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 35% 30%,${HM.mariL},${HM.mari});border:6px solid #fff;box-shadow:0 12px 30px rgba(0,0,0,.45);text-align:center;color:${HM.ink}"><div style="font:900 64px/1 P;padding-top:34px">60+</div><div style="font:700 22px/1.4 P">वय</div></div>`});
WCARD(L(Q('अटीवर')),S[4],300,650,330,`<div style="font:800 44px/1.25 P">सांभाळाची<br>${M('<span style="color:#b8741a">अट</span>')}</div><div style="margin-top:14px;font:600 26px/1.3 P;color:#5a6378">सांभाळ होईल, या अटीवर घर</div>`,{n:'1'});
WCARD(L(Q('मूलभूत गरजा')),S[4],760,650,320,`<div style="font:800 44px/1.25 P">गरजा पूर्ण<br><span style="color:${HM.coral}">नाहीत</span></div><div style="display:flex;justify-content:center;gap:12px;margin-top:12px">${SIL.food(62)}${SIL.med(62)}${SIL.roof(62)}</div>`,{n:'2'});
ARROW({t0:L(Q('फसवणुकीने'))-.1,t1:S[4],d:'M300 830 C 300 900 420 900 470 950',color:HM.mari,sw:8,z:45,sfx:null});
ARROW({t0:L(Q('फसवणुकीने'))-.1,t1:S[4],d:'M760 830 C 760 900 650 900 610 950',color:HM.mari,sw:8,z:45,sfx:null});
SCROLL(L(Q('मूलभूत गरजा'))+.4,S[4],540,1180,560,{lines:3,stamp:[L(Q('फसवणुकीने')),'फसवणूक'],tear:L(Q('रद्द होतं')),sfx:null});
sfx(L(Q('फसवणुकीने')),'stamp',.5);punch(L(Q('फसवणुकीने')),.05);
PILLC(L(Q('रद्द होतं')),S[4],1470,[[L(Q('रद्द होतं')),'c','Gift रद्द']],{sfx:'impact_bass',sfxv:.5});shake(L(Q('रद्द होतं')),10);

// ============ 4 · LOOP 1: what if the condition is not written? ============
TITLE(L(S[4]),S[5],420,[[L(S[4]),`Deed मध्ये ${M('अट')}…`],[L(Q('लिहिलीच')),`अट ${C('लिहिलीच नसेल')} तर?`]]);
SCROLL(L(S[4]),S[5],540,980,640,{lines:5,blank:2,sfx:'swoosh'});
A({t0:L(Q('नसेल')),t1:S[5],x:820,y:640,w:130,cls:'noshadow',z:60,enter:'pop',din:.35,sfx:'pop',sfxv:.5,float:.6,
  html:`<div style="width:130px;height:130px;border-radius:50%;background:${HM.coral};border:6px solid #fff;color:#fff;font:900 90px/124px P;text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.45)">?</div>`});

// ============ 5 · VALUE 2a: Bombay HC, Oct 2025 ============
RIBBON_WIPE(S[5]-.05);
CHIP(L(S[5]),S[6],420,`${M('ऑक्टोबर 2025')}`,{fs:48});
COURT(L(Q('मुंबई हायकोर्टाने')),S[6],540,720,440,'hc','मुंबई हायकोर्ट','3 Oct 2025');
SCROLL(L(S[5])+.3,S[6],540,1190,520,{lines:3,blank:1,cursorUntil:L(Q('लिहिलेली असायलाच')),fill:[L(Q('लिहिलेली असायलाच')),'अट गृहीत ✓'],sfx:null});
sfx(L(Q('लिहिलेली असायलाच')),'pop_ui',.45);
PILLC(L(Q('असं नाही')),S[6],1470,[[L(Q('असं नाही')),'m','लिहिलेली नसली तरी चालते']]);

// ============ 6 · VALUE 2b: Supreme Court, Jan 2025 - gift cancelled, possession back to the mother ============
CHIP(L(S[6])+.1,S[7],420,`${M('जानेवारी 2025')}`,{fs:48});
{const tk=L(Q('ताबाही')),tm=L(Q('आईला परत'));
 COURT(L(Q('सुप्रीम')),tk+.1,540,720,440,'sc','सुप्रीम कोर्ट','2 Jan 2025',{exit:'up',dout:.3});
 SCROLL(L(Q('सुप्रीम'))+.35,tk+.1,540,1190,500,{lines:3,stamp:[L(Q('गिफ्ट रद्द केलं'))+.15,'रद्द'],exit:'down',dout:.3,sfx:null});
 sfx(L(Q('गिफ्ट रद्द केलं'))+.15,'stamp',.55);punch(L(Q('गिफ्ट रद्द केलं'))+.15,.05);
 HOUSE(tk,S[7],330,1000,340,{plate:[[-1,'आई-बाबा']],door:tk+.2,night:true,enter:'up',din:.45});
 A({t0:tk+.1,t1:S[7],x:760,y:1060,w:170,cls:'noshadow',z:40,enter:'up',din:.4,float:.3,html:SIL.mother(170)});
 A({t0:tk+.3,t1:S[7],x:330,y:1200,w:130,cls:'noshadow',z:62,enter:'pop',din:.25,float:0,html:SIL.key(130),
   moves:[{t:tk+.5,dur:.9,ease:'inout',x:715,y:1080,r:-20}],fn:(t,lt)=>({r:Math.sin(lt*6)*6})});
 sfx(tk+.5,'swoosh',.55);sfx(tk+1.4,'pop',.5);flash(tk+1.4,.18,'#ffd27a');
 CHIP(tm,S[7],1420,`ताबा परत · ${M('28 Feb 2025')}`,{fs:40});}

// ============ 7 · LOOP 2: years in court? ============
TITLE(L(S[7]),S[8],420,[[L(S[7]),`मग ${M('कोर्टात')}…`],[L(Q('वर्षानुवर्षं')),`${C('वर्षानुवर्षं')} फेऱ्या?`]]);
{const t0=L(S[7]),yrs=['2025','2026','2027','2028','2029','2030','2031'];
 A({t0,t1:S[8],x:540,y:940,w:520,cls:'noshadow',z:30,enter:'zoom',din:.4,float:0,
  html:`<svg viewBox="0 0 520 520" width="520"><circle cx="260" cy="260" r="236" fill="none" stroke="${HM.mari}" stroke-width="10" stroke-dasharray="36 22" opacity=".8"/><path d="M470 170 l26 -40 l10 50 z" fill="${HM.mari}"/></svg>`,fn:(t,lt)=>({r:lt*140})});
 A({t0,t1:S[8],x:540,y:940,w:280,cls:'noshadow',z:32,enter:'pop',din:.35,float:0,html:'',
  texts:yrs.map((y,i)=>[t0+i*.42,SIL.cal(280,y)]),fn:(t,lt)=>({ry:Math.sin(lt*7.5)*10})});
 sfx(L(Q('वर्षानुवर्षं')),'ticks',.35);}

// ============ 8 · VALUE 3a: no! apply at the SDO tribunal, no lawyers ============
{const tl=L(Q('वकिलाची'));
 TITLE(L(S[8]),S[9],420,[[L(S[8]),`${C('नाही!')}`],[L(Q('अर्ज')),`अर्ज → ${M('प्रांत अधिकारी')}`],[tl,`वकिलाची ${C('गरज नाही')}`]],{fs:62});
 punch(L(S[8]),.05);sfx(L(S[8]),'impact_bass',.35);
 const tp=L(Q('प्रांत'));
 A({t0:L(Q('अर्ज')),t1:tl+.1,x:540,y:860,w:780,cls:'noshadow',z:30,enter:'up',din:.4,float:.15,exit:'up',dout:.3,
  html:`<div style="position:relative;width:780px;height:470px;border-radius:30px;overflow:hidden;background:#13234a;border:4px solid ${HM.mari};box-shadow:0 24px 60px rgba(0,0,0,.5)">
   <svg viewBox="0 0 780 470" width="780" height="470" style="position:absolute;inset:0"><g stroke="#24396a" stroke-width="22">${[90,220,350].map(y=>`<path d="M0 ${y}H780"/>`).join('')}${[140,330,520,690].map(x=>`<path d="M${x} 0V470"/>`).join('')}</g>
   <g fill="#1b2e5a">${[[20,10,100,60],[170,110,140,90],[360,10,140,60],[560,240,110,90],[200,250,110,80],[380,380,120,80]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`).join('')}</g>
   <path class="rt" d="M140 400 V350 H330 V220 H520 V90 H600" fill="none" stroke="${HM.mariL}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1000" stroke-dashoffset="1000"/></svg>
   <div style="position:absolute;left:84px;top:330px">${SIL.home(110)}</div><div class="pn" style="position:absolute;left:560px;top:-10px;opacity:0">${SIL.pin(96)}</div>
   <div class="pl" style="position:absolute;right:24px;top:110px;opacity:0;background:${HM.ivory};color:${HM.ink};font:800 30px/1 P;padding:12px 18px 8px;border-radius:14px;white-space:nowrap">प्रांत अधिकारी (SDO)</div></div>`,
  draw:(t,lt,oo)=>{const p=E.inout(clamp((t-tp)/.9));oo.el.querySelector('.rt').style.strokeDashoffset=1000*(1-p);const q=clamp((t-tp-.8)/.3);oo.el.querySelector('.pn').style.opacity=q;oo.el.querySelector('.pn').style.transform=`translateY(${(1-E.back(q))*-40}px)`;oo.el.querySelector('.pl').style.opacity=clamp((t-tp-1)/.3)}});
 sfx(tp,'swoosh',.5);sfx(tp+.8,'pop',.5);
 WCARD(L(Q('न्यायाधिकरणाकडे')),tl+.1,540,1290,640,`<div style="font:800 46px/1.25 P">ज्येष्ठ नागरिक<br>${M('<span style="color:#b8741a">न्यायाधिकरण</span>')}</div>`,{pad:'40px 26px 26px',exit:'down',dout:.3});
 A({t0:tl,t1:S[9]-.12,x:540,y:940,w:280,cls:'noshadow',z:40,enter:'up',din:.4,float:.4,html:SIL.lawyer(280)});
 NORING(L(Q('बंदी'))-.05,S[9]-.12,540,940,440,L(Q('बंदी')));sfx(L(Q('बंदी')),'stamp',.5);punch(L(Q('बंदी')),.05);
 CHIP(L(Q('बंदी'))+.1,S[9],1330,`कलम 17 · ${C('वकिलांना बंदी')}`,{fs:42});}

// ============ 9 · VALUE 3b: proof, and write the condition into the deed ============
{const tg=L(Q('आणि घर गिफ्ट'));
 TITLE(L(S[9]),S[10],420,[[L(S[9]),`फक्त ${M('एक')} लक्षात ठेवा`],[tg,`Gift करतानाच ${M('अट लिहा')}`]]);
 const tp=L(Q('पुराव्यासह'));
 A({t0:L(Q('मुलगा सांभाळत'))-.1,t1:tg+.1,x:540,y:930,w:560,cls:'noshadow',z:30,enter:'up',din:.4,float:.2,exit:'left',dout:.35,
  html:`<div style="position:relative;width:560px;height:420px">
   ${['औषधांची बिलं','मेसेज','फोटो'].map((s,i)=>`<div class="tb${i}" style="position:absolute;left:${60+i*30}px;top:${-10+i*58}px;width:420px;height:300px;border-radius:14px;background:${['#fff7e6','#eef2fb','#fdeee9'][i]};box-shadow:0 8px 20px rgba(0,0,0,.25);opacity:0">
     <div style="position:absolute;right:-8px;top:${18+i*0}px;background:${[HM.mari,'#6f8fd6',HM.coral][i]};color:#fff;font:800 28px/1 P;padding:12px 18px 8px;border-radius:12px;white-space:nowrap">${s}</div></div>`).join('')}
   <div style="position:absolute;left:0;right:0;bottom:0;height:300px;border-radius:22px;background:linear-gradient(180deg,${HM.mari},${HM.mariD});box-shadow:0 20px 50px rgba(0,0,0,.5)"><div style="position:absolute;left:0;right:0;top:110px;text-align:center;font:800 46px/1 P;color:${HM.ink}">पुरावे</div></div>
   <div style="position:absolute;left:0;top:90px;width:200px;height:40px;border-radius:14px 14px 0 0;background:${HM.mariD}"></div></div>`,
  draw:(t,lt,oo)=>{for(let i=0;i<3;i++){const q=clamp((t-tp-i*.22)/.3);const e=oo.el.querySelector('.tb'+i);e.style.opacity=q;e.style.transform=`translateY(${(1-E.back(q))*60}px)`}}});
 sfx(tp,'pop',.5);
 SCROLL(tg,S[10],540,960,680,{lines:5,writeLine:2,write:[L(Q('करतानाच')),1.5,'अट: मुलगा सांभाळ करेल'],hl:L(Q('स्पष्ट')),sfx:'swoosh'});
 sfx(L(Q('स्पष्ट')),'pop_ui',.5);
 PILLC(L(Q('लिहून घ्या')),S[10],1470,[[L(Q('लिहून घ्या')),'m','Gift deed मध्ये अट लिहा ✓']]);}

// ============ 10 · CTA (outside, night): send it to parents you know ============
DOOR(S[10]-.1);
HOUSE(S[10]-.1,S[11]+.25,540,880,480,{plate:[[-1,'आई-बाबा']],night:true,enter:'fade',din:.2,exit:'fade',dout:.4});
TITLE(L(S[10]),S[11],420,[[L(S[10]),`ओळखीत असे ${M('आई-वडील')}?`]]);
COMMENT_BOX(L(Q('हा व्हिडिओ')),S[11],L(Q('हा व्हिडिओ'))+.05,Q('पाठवा'),'मावशीला पाठवला 🙏',{y:1330,typeDur:.4});

// ============ OUTRO (same evening city) ============
A({t0:L(S[11]),t1:END+1,x:540,y:520,w:1000,cls:'chipw noshadow',z:50,enter:'up',din:.35,float:0,html:`<div style="font:700 50px/1.3 P;color:#fff;white-space:nowrap">अशाच ${M('घराच्या कायद्याच्या')} माहितीसाठी</div>`});
A({t0:L(Q('माहितीसाठी')),t1:END+1,x:540,y:860,w:600,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.2,
  html:`<div style="background:linear-gradient(160deg,rgba(23,40,79,.96),rgba(13,23,41,.96));border:4px solid ${HM.mari};border-radius:300px 300px 30px 30px;padding:90px 60px 46px;box-shadow:0 24px 60px rgba(0,0,0,.5)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(Q('आत्ताच')),END+1,Q('फॉलो'),{y:1240,col:HM.coral});
A({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1430,w:940,cls:'chipw noshadow',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:rgba(11,20,39,.82);border-radius:16px;padding:12px 20px;font:600 21px/1.5 P;color:#aeb6c8">* स्रोत: Senior Citizens Act 2007 कलम 23, 17 · SC 2 Jan 2025 · Bombay HC 3 Oct 2025<br>निर्णय प्रत्येक केसच्या तथ्यांवर ठरतो · माहिती दि. 2 डिसें 2026 · कायदेशीर सल्ला नाही</div>`});

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={impact_bass:3,stamp:3,thud:2,click:2,ticks:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
