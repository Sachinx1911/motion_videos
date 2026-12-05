const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - Deal रद्द झाली? भरलेली stamp duty परत, पण मुदतीत (Maharashtra Stamp Act s.48(1) proviso, Mah. 32 of 2024, SC 24 Jan 2025)
// "Sarkari table, varun" look (look.md, LOOK_REMIX.md): top-down office desk in daylight, navy mat, brass clock ticking all reel,
// money (note bundles) leaves, gets stuck in a stamp paper and comes back. Green = money back, coral only for रद्द.
// Every item lands on its spoken word: Q('phrase') = start of that script phrase in the voice (site/cues.js); L = cue - 0.12.
function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पण ते तीन'),Q('ते परत मिळू'),Q('चला'),Q('महाराष्ट्र'),Q('मग अर्ज'),Q('रद्दीकरण करार नोंदवल्यापासून'),Q('आणि मुदत थोडी'),Q('जानेवारी'),Q('पण धोका'),Q('तुमची'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;S.push(END);BOKEH_ON=()=>0;
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.02*p}) rotate(${Math.sin(t*.21)*.4}deg)`});
for(const i of [1,2,5,7,9])sfx(S[i]-.12,'whoosh',.25);
DESK({fullMat:true,prop:'none'});

// ---------- text helpers (white on the navy mat, brass / green / coral accents) ----------
const B=s=>`<span style="color:${DK.brassL}">${s}</span>`, G=s=>`<span style="color:${DK.mintL}">${s}</span>`, C=s=>`<span style="color:${DK.coralL}">${s}</span>`;
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||64}px/1.2 P;color:#fff;white-space:nowrap;text-shadow:0 6px 20px rgba(0,0,0,.45)">${h}</div>`;
  return A(Object.assign({t0,t1:t1-.12,x:540,y,w:1000,cls:'chipw noshadow',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop_ui',sfxv:.35,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILLK=(t0,t1,y,texts,o={})=>{const P=([k,h])=>`<span style="display:inline-block;background:${k==='g'?`linear-gradient(180deg,${DK.mintL},${DK.mint})`:k==='c'?`linear-gradient(180deg,${DK.coralL},${DK.coral})`:`linear-gradient(180deg,${DK.brassL},${DK.brass})`};color:${k==='b'?DK.ink:'#fff'};font:800 ${o.fs||44}px/1 P;padding:22px 40px 16px;border-radius:999px;white-space:nowrap;box-shadow:0 14px 30px rgba(0,0,0,.35),inset 0 2px 0 rgba(255,255,255,.4)">${h}</span>`;
  return A(Object.assign({t0,t1:t1-.12,x:540,y,w:1040,cls:'chipw noshadow',z:55,enter:'pop',din:.4,exit:'fade',dout:.2,float:.12,sfx:'pop',sfxv:.5,html:'',texts:texts.map(([t,k,h])=>[t,P([k,h])])},o))};

// ---------- HUD: logo top-left, brass clock top-right (ticks all reel; travels to the centre on the "मुदत" beats) ----------
A({t0:-.2,t1:S[11],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,html:`<img src="a/logo_white.png" style="width:170px;display:block;filter:drop-shadow(0 4px 10px rgba(0,0,0,.5))">`});
{const tm=L(Q('मुदतीत')),tq=L(S[5]),tb=S[6]-.2;
 CLOCK(-.2,S[11],880,300,140,{ring:[tm+.3,tq+.3],z:60,moves:[{t:tm,dur:.5,x:540,y:1290,s:2.1},{t:S[3]-.3,dur:.45,x:880,y:300,s:1},{t:tq,dur:.5,x:540,y:960,s:3.2},{t:tb,dur:.45,x:880,y:300,s:1}]});
 sfx(tm,'whoosh',.35);sfx(tq,'whoosh',.4);}

// ============ 0-2 · HOOK: agreement + ₹3 लाख into the stamp paper, रद्द, "गेले?", money comes back, only in time ============
{const tl=L(Q('तीन लाख')),tin=L(Q('भरली')),tr=L(Q('रद्द झाली')),tg=L(Q('गेले')),tn=L(Q('समजू')),tp=L(Q('परत मिळू')),tm=L(Q('मुदतीत'));
 TITLE(-.15,S[3],430,[[-.15,`Agreement ${B('नोंदवलं')}`],[tl,`${B('₹3 लाख')} stamp duty भरली`],[L(Q('डील')),`आणि deal ${C('रद्द')}…`],[L(S[1]),`${B('₹3 लाख')} गेले?`],[tp,`${G('परत मिळू शकतात')}`],[tm,`फक्त ${B('मुदतीत')} अर्ज`]]);
 punch(0,.05);sfx(0,'impact_bass',.3);
 FOLDER(-.3,S[3]+.1,320,860,380,'AGREEMENT<br><span style="font-size:.7em;color:#6b7280">नोंदणीकृत</span>',{exit:'left',dout:.35});
 STAMPPAPER(L(Q('स्टॅम्प')),S[3]+.1,760,880,330,{exit:'right',dout:.35,
   moves:[{t:tg,dur:.6,x:900,y:1180,r:24,s:.92},{t:tn,dur:.5,x:760,y:880,r:4,s:1}]});
 [330,540,750].forEach((x,i)=>{
   BUNDLE(tl+i*.12,tm+.2,x,1320,250,{sfx:'pop_ui',sfxv:.4,glow:[tp,tm],exit:'pop',dout:.3,
     moves:[{t:tin+i*.06,dur:.45,x:760,y:880,s:.18,o:0},{t:tp+i*.08,dur:.5,x,y:1320,s:1,o:1}]});});
 sfx(tin,'swoosh',.6);sfx(tp,'pop',.55);punch(tp,.04);
 RSTAMP(tr-.35,S[3]+.1,320,900,380,'रद्द',tr,{exit:'left',dout:.35});RSTAMP_FX(tr);
 sfx(tg,'swoosh',.45);sfx(tn,'swoosh',.4);
 PILLK(tin+.2,tp,1330,[[tin+.2,'b','₹3 लाख → stamp duty'],[tr,'c','Deal रद्द'],[L(S[1]),'c','₹3 लाख अडकले?']],{sfx:'pop_ui'});}
TITLE(L(Q('नियम')),S[4]-.2,700,[[L(Q('नियम')),`${B('नियम')} आणि ${B('मुदत')}`]],{fs:72});
STAMP_WIPE(S[4]-.08);

// ============ 4 · THE RULE: Stamp Act s.48, three conditions, any reason, within 5 years ============
LEDGER(L(S[4]),S[5],500,600,560,`<div style="font:700 30px/1.3 P">महाराष्ट्र मुद्रांक अधिनियम</div><div style="font:600 24px/1.4 P;opacity:.8">Maharashtra Stamp Act, 1958</div>`,'कलम 48',L(Q('अठ्ठेचाळीसमध्ये')),{exit:'up',dout:.3});
sfx(L(Q('अठ्ठेचाळीसमध्ये')),'impact_bass',.35);punch(L(Q('अठ्ठेचाळीसमध्ये')),.04);
{const tpm=L(Q('परत मागता'));
 CHECKPAD(L(S[4])+.6,tpm+.1,540,1110,800,[[L(Q('नोंदवलेलं')),`नोंदणीकृत ${B('<span style="color:#8f6d3a">agreement</span>')}`],[L(Q('ताबा')),'ताबा घेण्याआधी'],[L(Q('रद्दीकरण करार करून')),'नोंदणीकृत रद्दीकरण करार']],{exit:'down',dout:.3});
 STAMPPAPER(tpm,S[5],540,1080,330,{rot:-3,enter:'zoom',tag:[tpm+.25,'REFUND ✓'],exit:'pop',dout:.3});sfx(tpm+.25,'pop',.5);
 const tk=L(Q('कारण काहीही'));
 [['Loan नाकारलं',340,1360,-4],['Builder उशीर',700,1360,3],['घरगुती कारण',340,1460,2],['इतर कोणतंही',700,1460,-3]].forEach(([s,x,y,r],i)=>
   TAGCHIP(tk+i*.1,L(Q('पाच वर्षांच्या')),x,y,s,{rot:r,fs:32,w:330,sfx:i?null:'pop_ui'}));
 TAGCHIP(tk+.45,L(Q('पाच वर्षांच्या')),540,1260,'कारण काहीही ✓',{bg:DK.mint,col:'#fff',bd:DK.mintL,fs:36,w:440});
 CALBLOCK(L(Q('पाच वर्षांच्या')),S[5],380,1380,190,1,5,L(Q('पाच वर्षांच्या')),L(Q('आत ते'))+.2,{head:'वर्ष'});
 TAGCHIP(L(Q('आत ते')),S[5],680,1380,'agreement पासून<br>5 वर्षांत रद्द',{fs:32,w:330});}

// ============ 5 · LOOP 1: by when? (clock in the centre) ============
TITLE(L(S[5]),S[6],430,[[L(S[5]),`अर्ज ${B('कधीपर्यंत')}?`]],{fs:72});

// ============ 6 · VALUE 2: one year from the cancellation deed (was six months; one year since July 2024) ============
{const t6=L(Q('सहा महिने')),t12=L(Q('ती एक वर्ष'));
 TITLE(L(S[6]),S[7],430,[[L(S[6]),`रद्दीकरण ${B('नोंदणीपासून')}`],[L(Q('एक वर्ष आधी')),`रद्दीकरण नोंदणीपासून ${G('1 वर्ष')}`]]);
 RULER(L(S[6]),S[8]-.1,540,760,860,{fills:[[t6,6,DK.coral],[t12,12,DK.mint]],flagShake:[L(S[7])+.2,S[8]-.3]});
 TAGCHIP(L(S[6])+.3,S[7],250,640,'रद्दीकरण नोंदणी ▸',{fs:30,w:420,rot:-3});
 PILLK(t6,S[7],1010,[[t6,'c','आधी: फक्त 6 महिने'],[t12,'g','आता: 1 वर्ष ✓']],{sfx:'pop'});sfx(t12,'impact_bass',.45);punch(t12,.05);
 TAGCHIP(L(Q('जुलै')),S[7],690,1300,'31 जुलै 2024<br>पासून',{fs:36,w:320,bg:DK.mat,col:DK.brassL,bd:DK.brass,rot:3});
 FOLDER(L(S[6])+.2,S[7]+.1,330,1290,290,'रद्दीकरण<br>करार ✓',{rot:-6,exit:'left',dout:.3});}

// ============ 7 · LOOP 2: missed the date a little? (flag shakes, money wobbles at the edge) ============
TITLE(L(S[7]),S[8],430,[[L(S[7]),`मुदत ${C('थोडी चुकली')} तर?`]]);
[360,540,720].forEach((x,i)=>BUNDLE(L(S[7])+.1+i*.08,S[8]+.1,x,1180,200,{sfx:i?null:'pop_ui',sfxv:.4,
  fn:(t)=>({r:Math.sin(t*14+i)*6,dx:Math.sin(t*9+i*2)*8})}));

// ============ 8 · VALUE 3: Supreme Court Jan 2025 - no refusal for a technical delay; ₹27,34,500 + interest ============
// (receipt-pull transition removed: user note 2 - it showed meaningless rows) - plain cut with a whoosh
sfx(S[8]-.12,'whoosh',.45);
{const tt=L(Q('तांत्रिक')),t27=L(Q('सत्तावीस')),tv=L(Q('व्याजासह')),tpar=L(Q('परत द्यायला'));
 TITLE(L(S[8]),S[9],420,[[L(S[8]),`${B('सुप्रीम कोर्ट')} · जानेवारी 2025`],[tt,`तांत्रिक ${C('उशीर')} = refund नकार ${C('नाही')}`]],{fs:56});
 COURTSHEET(L(S[8])+.25,S[9],540,760,560,{date:'24 Jan 2025',tag:[tt,'उशीर',L(Q('नाकारू नये'))]});sfx(L(Q('नाकारू नये')),'swoosh',.45);
 RECEIPT(tt,S[9],540,1300,720,[[t27,'Stamp duty परत','₹0'],[tv,'+ व्याज','6% / वर्ष',DK.mint],[tpar,'STATUS','REFUND ✓',DK.mint]],
   {counter:{line:0,from:0,to:2734500,t0:t27,t1:t27+1,fmt:v=>'₹'+Math.round(v).toLocaleString('en-IN')}});
 sfx(t27,'pop',.5);sfx(tv,'pop_ui',.45);sfx(tpar,'impact_bass',.4);punch(tpar,.04);}

// ============ 9 · DO IT NOW: three steps; IGR website token; keep the original agreement ============
{const ta=L(Q('रद्दीकरण करार नोंदवा')),ti=L(Q('आय जी')),tw=L(Q('वेबसाइटवर')),tj=L(Q('मूळ ॲग्रीमेंट'));
 TITLE(L(S[9]),S[10],420,[[L(S[9]),`${C('धोका')} घेऊ नका`],[ta,`${G('लगेच')} करा`]],{fs:72});
 CHECKPAD(L(S[9])+.3,S[10]+.1,540,780,860,[[ta,'रद्दीकरण करार नोंदवा'],[ti,'IGR वर refund अर्ज'],[tj,'मूळ agreement जपा']],{fs:42,rh:104,title:'आता काय करायचं',exit:'up',dout:.3});
 const tdr=L(Q('रद्द झाली की'));
 FOLDER(L(S[9])+.2,tw-.05,540,1300,300,'AGREEMENT',{rot:-4,exit:'pop',dout:.25});
 RSTAMP(tdr-.35,tw-.05,540,1330,300,'रद्द',tdr,{exit:'pop',dout:.25});RSTAMP_FX(tdr);
 LAPTOP(tw,S[10]+.1,330,1310,380,`<div style="font:800 26px/1 P;color:#5a6378;letter-spacing:2px">IGR · REFUND</div><div style="background:${DK.mint};color:#fff;font:800 30px/1 P;padding:14px 22px 10px;border-radius:12px">Token ✓</div>`,{exit:'left',dout:.3});
 FOLDER(tj-.1,S[10]+.1,700,1320,250,'मूळ<br>AGREEMENT',{rot:5,tClip:L(Q('जपून')),exit:'right',dout:.3});sfx(L(Q('जपून')),'pop_ui',.5);}

// ============ 10 · CTA: has anyone's deal been cancelled? ============
STAMP_WIPE(S[10]-.08);
TITLE(L(S[10]),S[11],430,[[L(S[10]),`तुमची deal ${C('रद्द')} झाली होती?`]],{fs:60});
STAMPPAPER(L(S[10]),S[11]+.2,540,860,300,{rot:-4,enter:'zoom',tag:[L(Q('पाठवा')),'REFUND ✓'],exit:'fade',dout:.3});
COMMENT_BOX(L(Q('हा व्हिडिओ')),S[11],L(Q('हा व्हिडिओ'))+.05,Q('पाठवा'),'माझे पण अडकले होते 😟',{y:1330,typeDur:.4,col:DK.mint});

// ============ OUTRO (same desk) ============
A({t0:L(S[11]),t1:END+1,x:540,y:520,w:1000,cls:'chipw noshadow',z:50,enter:'up',din:.35,float:0,html:`<div style="font:700 50px/1.3 P;color:#fff;white-space:nowrap">अशाच ${B('घराच्या')} माहितीसाठी</div>`});
A({t0:L(Q('माहितीसाठी')),t1:END+1,x:540,y:860,w:600,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.15,
  html:`<div style="background:linear-gradient(160deg,#22396b,${DK.mat});border:5px solid ${DK.brass};border-radius:30px;padding:56px 60px;box-shadow:${DSH}"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(Q('आत्ताच')),END+1,Q('फॉलो'),{y:1240,col:DK.mint});
A({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1430,w:940,cls:'chipw noshadow',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:rgba(13,23,41,.85);border-radius:16px;padding:12px 20px;font:600 21px/1.5 P;color:#c3cad8">* स्रोत: महाराष्ट्र मुद्रांक अधिनियम 1958 कलम 47(c)(5), 48(1) (Mah. 32 of 2024) · SC 24 Jan 2025 · igrmaharashtra.gov.in<br>उदाहरण: ₹3 लाख · माहिती दि. 2 डिसें 2026 · कायदेशीर सल्ला नाही</div>`});

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={impact_bass:3,stamp:3,thud:2,click:2,ticks:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
