const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - Booking cancel केली तर बिल्डर किती पैसे कापू शकतो? (RERA S.13 + MahaRERA model allotment letter clause 9)
// DOCUMENTARY look: a new paper colour = a new idea (navy / white / ivory / blue - never tan), line drawings that draw themselves,
// one hero word or number per beat. One example all through: a ₹60 लाख flat, ₹6 लाख paid at booking.
// Every item lands on its spoken word: Q('phrase') = start of that script phrase in the voice (site/cues.js, make_cues.py); L = cue - 0.12.
const WHITE='#F6F5F1';
function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पण ॲक्च्युअली'),Q('चला'),Q('आधी एक नियम'),Q('बुकिंग झाली'),Q('आता वाटेल'),Q('पण ॲक्च्युअली',40),Q('पहिला'),Q('उरलेले'),Q('मग ॲग्रीमेंट'),Q('नाही. नोंदणीनंतर'),Q('तुमची बुकिंग'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;S.push(END);BOKEH_ON=()=>0;
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.03*p})`});
for(let i=1;i<S.length-1;i++)sfx(S[i]-.12,'whoosh',.3);
const ink=t=>docInk(t);
const WORD=(t0,t1,y,txt,o={})=>DA(Object.assign({t0,t1,x:540,y,w:1000,cls:'chipw noshadow',z:32,enter:'up',din:.3,html:`<div style="font:800 ${o.fs||110}px/1.15 P;color:${o.col||ink(t0)};white-space:nowrap">${txt}</div>`},o));
const LINEW=(t0,t1,y,txt,o={})=>DA(Object.assign({t0,t1,x:540,y,w:960,cls:'chipw noshadow',z:30,enter:'up',din:.3,sfx:'pop_ui',sfxv:.35,html:`<div style="font:700 ${o.fs||48}px/1.3 P;color:${o.col||ink(t0)};white-space:nowrap">${txt}</div>`},o));
const LOGO=(t0,t1,x,y,w)=>DA({t0,t1,x,y,w,z:30,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.4,html:`<div style="background:#fff;border-radius:22px;padding:16px 20px;box-shadow:0 8px 0 rgba(0,0,0,.08)"><img src="a/logo_maharera.png" style="width:100%;display:block"></div>`});
const G=s=>`<span style="color:${DOC.gold}">${s}</span>`, R=s=>`<span style="color:${DOC.red}">${s}</span>`, GR=s=>`<span style="color:#1F9D61">${s}</span>`;
DOCLOGO(S[12]);
DA({t0:-.2,t1:S[12],x:840,y:300,w:300,z:600,cls:'chipw noshadow',din:.01,html:`<div class="c" style="text-align:right;font:600 21px/1 P">कायदेशीर सल्ला नाही</div>`,draw:(t,lt,oo)=>{oo.el.querySelector('.c').style.color=docInk(t)===DOC.ink?'#8C867A':'#8f98ad'}});

// ============ 0 · HOOK (navy): booked -> ₹6 लाख -> loan rejected -> "सगळे पैसे गेले" ============
PAPER(-.2,S[1],DOC.navy);
{const H=h=>`<div style="font:800 92px/1.15 P;color:#fff;white-space:nowrap">${h}</div>`;
 DA({t0:-.15,t1:S[1],x:540,y:480,w:1000,cls:'chipw noshadow',z:30,enter:'zoom',din:.35,html:'',
  texts:[[-.15,H(`फ्लॅट ${G('बुक')} केला`)],[L(Q('सहा लाख')),H(`${G('₹6 लाख')} भरले`)],[L(Q('लोन')),H(`लोन ${R('नाकारलं')}`)],[L(Q('बिल्डर म्हणतो')),H(`बिल्डर म्हणतो…`)]]});}
punch(.02,.06);sfx(0,'impact_bass',.4);punch(L(Q('सहा लाख')),.04);
ICON(-.45,S[1],290,800,200,'doc',{dur:.45});SUB(-.1,S[1],930,'बुकिंग',{x:290,w:300,fs:34,col:'#cfd6e6'});
ICON(L(Q('सहा लाख')),S[1],790,800,200,'coins',{fn:(t)=>({o:t>L(Q('गेले'))?.35:1,dy:t>L(Q('गेले'))?18:0})});SUB(L(Q('सहा लाख')),S[1],930,'₹6 लाख',{x:790,w:300,fs:34,col:'#cfd6e6'});
sfx(L(Q('सहा लाख')),'pop_ui',.45);
ICON(-.3,L(Q('लोन')),540,1250,260,'house',{dur:.5});SUB(.1,L(Q('लोन')),1420,'₹60 लाखांचा flat',{fs:34,col:'#cfd6e6'});
TAG(L(Q('लोन')),S[1],540,1110,'LOAN ✗',{fs:48});
DA({t0:L(Q('बुकिंग रद्द केली')),t1:S[1],x:540,y:1340,w:900,cls:'chipw noshadow',z:34,enter:'up',din:.3,sfx:'pop_ui',sfxv:.4,
  html:`<div style="display:inline-block;background:#fff;border-radius:22px;padding:24px 36px 20px;font:700 48px/1.3 P;color:${DOC.ink};white-space:nowrap">"रद्द केली, तर <span class="gn">सगळे पैसे गेले</span>"</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.gn').style.color=t>L(Q('सगळे पैसे गेले'))?DOC.red:DOC.ink}});

// ============ 1 · TWIST (white): MahaRERA - not all the money ============
PAPER(S[1],S[2],WHITE);
LABEL(L(S[1]),S[2],470,'पण ॲक्च्युअली',{col:DOC.red});
LOGO(L(Q('महारेराच्या')),S[2],540,700,300);
WORD(L(Q('बिल्डर तुमचे')),S[2],980,'सगळे पैसे',{fs:110});
LINEW(L(Q('कापूच')),S[2],1140,`${R('कापूच शकत नाही')}`,{fs:70});punch(L(Q('कापूच')),.05);
ICON(L(Q('कापूच')),S[2],540,1340,190,'coins');

// ============ 2 · PROMISE (ivory): the one example ============
PAPER(S[2],S[3],DOC.ivory);
LABEL(L(S[2]),S[3],470,'उदाहरण');
ICON(L(Q('साठ लाखांच्या')),S[3],540,760,300,'house');
BIGNUM(L(Q('साठ लाखांच्या')),S[3],1130,'₹60 लाख',{sans:true,fs:150,col:DOC.ink,cnt:{from:0,to:60,dur:.8,fmt:v=>'₹'+Math.round(v)+' लाख'}});
SUB(L(Q('नक्की किती')),S[3],1300,'नक्की किती कापता येतं?',{fs:34});

// ============ 3 · VALUE 1 (blue): RERA S.13 - max 10% before the agreement ============
PAPER(S[3],S[4],DOC.blue);
LABEL(L(Q('रेरा कायद्यानुसार')),S[4],470,'RERA · कलम 13');
LINEW(L(Q('ॲग्रीमेंट नोंदवण्याआधी')),S[4],590,'Agreement नोंदणीआधी');
BIGNUM(L(Q('दहा टक्क्यांपेक्षा')),S[4],810,'10%',{fs:220,cnt:{from:0,to:10,dur:.6,fmt:v=>Math.round(v)+'%'}});sfx(L(Q('दहा टक्क्यांपेक्षा')),'impact_bass',.4);
SUB(L(Q('जास्त पैसे घेऊ')),S[4],990,'पेक्षा जास्त घेता येत नाही',{fs:34});
{const t0=L(Q('म्हणजे इथे')),tb=L(Q('सहा लाख',25));
 DA({t0,t1:S[4],x:540,y:1250,w:640,z:28,enter:'fade',din:.2,html:`<div style="display:flex;align-items:flex-end;justify-content:space-around;height:300px;border-bottom:5px solid ${DOC.ink}">
   <div style="width:170px;text-align:center"><div class="b1" style="height:0;background:${DOC.gold};border:4px solid ${DOC.ink};border-bottom:0"></div></div>
   <div style="width:170px;text-align:center"><div class="b2" style="height:0;background:#1F9D61;border:4px solid ${DOC.ink};border-bottom:0"></div></div></div>
   <div style="display:flex;justify-content:space-around;font:800 38px/1.5 P;color:${DOC.ink}"><span>₹60 L</span><span class="l2" style="color:#1F9D61;opacity:0">₹6 L कमाल</span></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.b1').style.height=E.out(clamp(lt/.5))*260+'px';const k=E.out(clamp((t-tb)/.4));oo.el.querySelector('.b2').style.height=k*26+'px';oo.el.querySelector('.l2').style.opacity=k}});
 sfx(tb,'pop_ui',.5);punch(tb,.04);}

// ============ 4 · ALLOTMENT LETTER (white): MahaRERA model format + clause 9 ============
PAPER(S[4],S[5],WHITE);
LABEL(L(Q('अलॉटमेंट लेटर')),S[5],470,'Allotment letter');
ICON(L(Q('अलॉटमेंट लेटर')),S[5],500,780,300,'doc');
LOGO(L(Q('महारेराने')),S[5],820,640,190);
SUB(L(Q('ठरलेला नमुना')),S[5],1010,'MahaRERA चा ठरलेला नमुना',{fs:34});
LINEW(L(Q('किती कापायचं')),S[5],1160,`बुकिंग रद्द केली तर ${R('किती कापायचं')}`,{fs:46});
TAG(L(Q('मर्यादा')),S[5],540,1360,'CLAUSE 9 · मर्यादा',{col:DOC.ink,fs:44});

// ============ 5 · LOOP 1 (navy): so 10% is gone anyway? ============
PAPER(S[5],S[6],DOC.navy);
WORD(L(Q('दहा टक्के')),S[6],720,`${G('10%')} तर`,{fs:130});
WORD(L(Q('जाणारच')),S[6],900,'जाणारच?',{fs:120});
ICON(L(Q('दहा टक्के')),S[6],540,1230,240,'coins');

// ============ 6 · TWIST 2 (ivory): it depends on the days ============
PAPER(S[6],S[7],DOC.ivory);
LABEL(L(S[6]),S[7],470,'पण ॲक्च्युअली',{col:DOC.red});
CAL(L(Q('किती दिवसांत')),S[7],540,820,'दिवस','?',{w:300});
WORD(L(Q('त्यावर ठरते')),S[7],1220,'दिवसांवर ठरते',{fs:96});punch(L(Q('त्यावर ठरते')),.05);

// ============ 7 · VALUE 2 (white): the clause-9 table, row by row on the voice ============
PAPER(S[7],S[8],WHITE);
LABEL(L(S[7]),S[8],460,'Allotment letter पासून');
{const ROWS=[['पहिला','0–15','एक रुपयाही',null,'₹0',true],['दुसरा','16–30','एक टक्का','1%','साठ हजार'],['तिसरा','31–60','दीड टक्का','1.5%','नव्वद हजार'],['चौथा','61+','दोन टक्के','कमाल 2%','एक लाख वीस हजार']];
 const AMT={'साठ हजार':'₹60,000','नव्वद हजार':'₹90,000','एक लाख वीस हजार':'₹1,20,000'};
 ROWS.forEach(([ord,days,pw,pct,aw,nil],i)=>{const tr=L(Q(ord)),tp=L(Q(pw,tr)),ta=nil?tp:L(Q(aw,tr));
  DA({t0:tr,t1:S[8],x:540,y:640+i*175,w:900,z:28,enter:'up',din:.3,sfx:'pop_ui',sfxv:.4,
   html:`<div style="display:flex;align-items:center;gap:26px;border-bottom:3px solid ${DOC.ink};padding:0 6px 16px">
    <div style="flex:none;width:170px;border:4px solid ${DOC.ink};border-radius:12px;overflow:hidden;text-align:center;background:#fff"><div style="background:${DOC.red};color:#fff;font:700 22px/1 P;padding:8px 0 6px">दिवस</div><div style="font:800 44px/1.3 P;color:${DOC.ink}">${days}</div></div>
    <div class="p" style="flex:1;font:800 54px/1 P;color:${DOC.ink};opacity:0;white-space:nowrap">${nil?'':pct}</div>
    <div class="a" style="flex:none;font:800 60px/1 P;color:${nil?'#1F9D61':i===3?DOC.red:DOC.ink};opacity:0;white-space:nowrap">${nil?'₹0 ✓':AMT[aw]}</div></div>`,
   draw:(t,lt,oo)=>{const p=oo.el.querySelector('.p'),a=oo.el.querySelector('.a');p.style.opacity=E.out(clamp((t-tp)/.25));const k=clamp((t-ta)/.25);a.style.opacity=k;a.style.transform=`scale(${1+.25*Math.exp(-Math.max(0,t-ta)*7)*(k>0)})`}});
  sfx(ta,nil?'pop_ui':'pop',.45);});}
{const tb=L(Q('एक लाख वीस हजार'));
 LINEW(L(Q('सहा लाख नाही')),S[8],1385,`${R('₹1.2 लाख')} · ₹6 लाख नाही`,{fs:62,sfx:'impact_bass',sfxv:.45});punch(L(Q('सहा लाख नाही')),.06);}

// ============ 8 · REFUND (blue): the rest within 45 days, interest if late ============
PAPER(S[8],S[9],DOC.blue);
LABEL(L(Q('उरलेले')),S[9],470,'उरलेले पैसे');
CAL(L(Q('पंचेचाळीस')),S[9],540,770,'REFUND','45',{w:300});
LINEW(L(Q('परत करायचे')),S[9],1000,'दिवसांत परत');
BIGNUM(L(Q('परत करायचे')),S[9],1170,'₹4.8 लाख',{sans:true,fs:120,col:'#1F9D61',cnt:{from:6,to:4.8,dur:.8,fmt:v=>'₹'+v.toFixed(1)+' लाख'}});
TAG(L(Q('व्याजही')),S[9],540,1360,'उशीर = व्याज',{fs:46});

// ============ 9 · LOOP 2 (navy): after the agreement is registered? ============
PAPER(S[9],S[10],DOC.navy);
ICON(L(S[9]),S[10],540,740,280,'doc');
DA({t0:L(Q('नोंदवल्यानंतर')),t1:S[10],x:600,y:790,w:420,cls:'chipw noshadow',z:36,enter:'stamp',din:.3,sfx:'stamp',sfxv:.5,
  html:`<div style="display:inline-block;border:8px solid ${DOC.red};color:${DOC.red};font:800 46px/1 P;letter-spacing:.12em;padding:16px 22px 12px;border-radius:12px;background:rgba(255,255,255,.9);transform:rotate(-6deg)">REGISTERED</div>`});
WORD(L(Q('हाच नियम')),S[10],1150,'हाच नियम?',{fs:110});

// ============ 10 · VALUE 3 (white): agreement terms after registration; read clause 9 before booking ============
PAPER(S[10],S[11],WHITE);
LABEL(L(S[10]),S[11],470,'नाही',{col:DOC.red,fs:60});
LINEW(L(Q('नोंदणीनंतर')),S[11],600,`नोंदणीनंतर → ${G('Agreement')} च्या अटी`,{fs:46,col:DOC.ink});
{const rows=[['Allotment letter चा cancel clause',Q('रद्द करण्याचा क्लॉज'),Q('आधी वाचा')],['2% पेक्षा जास्त कपात → तक्रार',Q('दोन टक्क्यांपेक्षा'),Q('तक्रार')]];
 rows.forEach(([txt,ta,tk],i)=>{DA({t0:L(ta),t1:S[11],x:540,y:820+i*170,w:920,z:28,enter:'up',din:.3,sfx:'pop_ui',sfxv:.4,
   html:`<div style="display:flex;align-items:center;gap:24px;border-bottom:3px solid ${DOC.ink};padding:0 6px 18px"><div class="ck" style="flex:none;width:74px;height:74px;border-radius:50%;border:5px solid ${DOC.ink};font:900 46px/66px P;text-align:center;color:#fff"></div><div style="font:700 44px/1.2 P;color:${DOC.ink};white-space:nowrap">${txt}</div></div>`,
   draw:(t,lt,oo)=>{const c=oo.el.querySelector('.ck'),k=t>=L(tk);c.textContent=k?'✓':'';c.style.background=k?'#1F9D61':'transparent';c.style.borderColor=k?'#1F9D61':DOC.ink;c.style.transform=`scale(${k?1+.3*Math.exp(-(t-L(tk))*7):1})`}});
  sfx(L(tk),'pop_ui',.45);});}
LOGO(L(Q('महारेराकडे')),S[11],540,1270,240);

// ============ 11 · CTA (ivory): how much did they cut? ============
PAPER(S[11],END+1,DOC.ivory);
{const H=h=>`<div style="font:800 80px/1.2 P;color:${DOC.ink};white-space:nowrap">${h}</div>`;
 DA({t0:L(S[11]),t1:S[12],x:540,y:560,w:1000,cls:'chipw noshadow',z:30,enter:'up',din:.3,html:'',
  texts:[[L(S[11]),H('बुकिंग रद्द झाली होती?')],[L(Q('किती पैसे कापले')),H(`किती ${R('कापले')}?`)]]});}
ICON(L(Q('किती पैसे कापले')),S[12],540,900,220,'coins');
COMMENT_BOX(L(Q('कमेंटमध्ये')),S[12],L(Q('कमेंटमध्ये'))+.05,Q('लिहा'),'माझे 2 लाख कापले 😟',{y:1320,typeDur:.35});

// ============ OUTRO (same ivory paper) ============
LINEW(L(S[12]),END+1,520,'अशाच रिअल इस्टेट माहितीसाठी',{fs:54,col:DOC.ink,sfx:null});
DA({t0:L(Q('रिअल इस्टेट')),t1:END+1,x:540,y:860,w:620,z:30,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,html:`<div style="background:#fff;border-radius:30px;padding:40px 50px;box-shadow:0 10px 0 rgba(0,0,0,.08)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(Q('आत्ताच')),END+1,Q('फॉलो'),{y:1240,col:DOC.red});
DA({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1430,w:920,cls:'chipw noshadow',z:30,enter:'fade',din:.4,html:`<div style="font:600 21px/1.5 P;color:#8C867A">* MahaRERA model allotment letter (clause 9, 12 Aug 2022) · RERA कलम 13 · MahaRERA नोंदणी असलेले प्रोजेक्ट<br>उदाहरण: ₹60 लाखांचा flat · माहिती दि. 2 डिसें 2026 · कायदेशीर सल्ला नाही</div>`});
// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={impact_bass:3,stamp:3,thud:2,click:2,ticks:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
