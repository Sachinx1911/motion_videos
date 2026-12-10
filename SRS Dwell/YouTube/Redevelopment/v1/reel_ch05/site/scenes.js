// Ch 5 · Tender आणि Builder ची निवड (188.9 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='5 · Tender आणि Builder ची निवड';
const END=189.1;
const NB='#203a75';                                   // solid navy chip
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
// extra line icons for this chapter (64 box, stroke only)
ICP.news='<path d="M10 14h36v40H10zM46 26h8v22a6 6 0 0 1-6 6"/><path d="M17 23h22M17 32h9v10h-9zM32 32h7M32 40h7M17 48h22"/>';
ICP.star='<path d="M32 8l7 15 16 2-12 11 3 17-14-8-14 8 3-17L9 25l16-2z"/>';
ICP.idc='<rect x="8" y="16" width="48" height="34" rx="5"/><circle cx="23" cy="29" r="5"/><path d="M14 43c0-5 4-8 9-8s9 3 9 8M38 27h12M38 35h12M38 43h7"/>';
ICP.cam='<rect x="8" y="20" width="34" height="26" rx="5"/><path d="M42 29l14-8v24l-14-8z"/><circle cx="20" cy="30" r="2" fill="currentColor"/>';
ICP.hand='<path d="M22 34V16a4 4 0 0 1 8 0v14M30 28V12a4 4 0 0 1 8 0v18M38 30V18a4 4 0 0 1 8 0v22c0 10-6 16-15 16-7 0-10-3-14-10l-5-10a4 4 0 0 1 7-4l3 5"/>';
ICP.ballot='<path d="M10 34h44v20H10z"/><path d="M22 34V10h20v24M28 19l3 3 6-6M24 44h16"/>';
function buildScenes(){
  const P3=[366,960,1554],PW=540;                     // three cards across the safe width
  const N51=(t0,t1,x,y,size=130,o={})=>TX(t0,t1,x,y,G('51%'),Object.assign({size,weight:800,align:'center',w:size*3.2,lh:1,o:{sfx:'pop_ui',sfxv:.4}},o));   // the 51 % number, same look each time

  // ---------- A. report approved -> PMC -> tender draft (0 - 3.8) ----------
  const TA=q('आणि इथे ती');
  ICON(0,TA,400,500,'report',{d:180,bg:'rgba(255,255,255,.14)',col:'#fff',o:{din:.2}});
  TX(0,TA,400,670,'Report Approve',{size:54,weight:700,align:'center',w:560,o:{din:.2}});
  BADGE(q('अप्रूव्ह झाला'),TA,475,425,'tick',64);
  LINE(Q('की पी-एम-सी')-.3,Q('की पी-एम-सी')+.1,TA,560,500,800,500,{col:C.line});
  ICON(q('पी-एम-सी'),TA,960,500,'pmc',{d:180});
  TX(q('पी-एम-सी'),TA,960,670,G('PMC'),{size:64,weight:800,align:'center',w:400});
  LINE(Q('टेंडरचा ड्राफ्ट')-.1,Q('बनवतो'),TA,1120,500,1360,500,{col:C.gold});
  ICON(q('टेंडरचा ड्राफ्ट'),TA,1520,500,'doc',{d:180,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('टेंडरचा ड्राफ्ट'),TA,1520,670,`Tender चा ${G('Draft')}`,{size:58,weight:800,align:'center',w:600});

  // ---------- B. the condition: fix one of the two (3.8 - 15.7) ----------
  const TB=q('हा ड्राफ्ट जनरल'),b1=q('कार्पेट एरिया'),b2=q('किंवा कॉर्पस फंड');
  TX(TA,TB,W/2,190,`इथे ती ${G('Condition')} येते`,{size:72,weight:800,align:'center',w:1400});
  PANEL(b1,TB,500,460,740,290);
  ICON(b1,TB,250,460,'home',{d:130,o:{sfx:'pop_ui',sfxv:.4}});
  TX(b1,TB,350,460,'Carpet Area',{size:68,weight:800,w:500});
  TX(b2,TB,960,460,G('किंवा'),{size:46,weight:700,align:'center',w:140});
  PANEL(b2,TB,1420,460,740,290);
  ICON(b2,TB,1170,460,'rupee',{d:130});
  TX(b2,TB,1270,460,'Corpus Fund',{size:68,weight:800,w:500});
  TX(q('या दोघांपैकी एक'),TB,W/2,690,`दोघांपैकी ${G('एक गोष्ट')} · सगळ्या Builders साठी ${G('Fix')}`,{size:58,weight:800,align:'center',w:1750});
  LINE(Q('म्हणजे सगळे एकाच'),Q('आणि कंपॅरिझन सोपं')-.2,TB,200,775,1720,775,{col:C.gold});      // one measure: the line draws across the whole phrase
  TX(q('म्हणजे सगळे एकाच'),TB,200,860,`सगळे ${G('एकाच मापावर')} Compete`,{size:52,weight:700,w:860});
  TX(q('आणि कंपॅरिझन सोपं'),TB,1640,860,`Comparison ${G('सोपं')}`,{size:52,weight:700,align:'right',w:640});
  BADGE(q('सोपं होतं'),TB,1690,858,'tick',60);

  // ---------- C. approval, advertisement, known builder, list (15.7 - 30.7) ----------
  const TC=q('कॉम्पिटिशनसाठी किमान');
  TX(TB,TC,W/2-40,190,`हा Draft ${G('General Body')} Approve करते`,{size:68,weight:800,align:'center',w:1500});
  BADGE(q('अप्रूव्ह करते'),TC,1600,188,'tick',62);
  const c1=q('मग सर्वाधिक खपाच्या'),c2=q('आणि तुमच्या ओळखीच्या'),c3=q('शेवटच्या दिवशी');
  PANEL(c1,TC,P3[0],590,PW,500);
  ICON(c1,TC,P3[0],430,'news',{d:120,o:{sfx:'pop_ui',sfxv:.4}});
  TX(c1,TC,P3[0],545,'सर्वाधिक खपाच्या',{size:42,weight:500,align:'center',w:500,color:C.mu});
  CHIP(q('मराठी'),TC,P3[0]-115,640,'मराठी',{size:40,bg:NB,col:'#fff',w:230});
  CHIP(q('इंग्लिश'),TC,P3[0]+115,640,'English',{size:40,bg:NB,col:'#fff',w:230});
  TX(q('न्यूजपेपरमध्ये'),TC,P3[0],755,`Newspaper · ${G('जाहिरात')}`,{size:46,weight:800,align:'center',w:520});
  PANEL(c2,TC,P3[1],590,PW,500);
  ICON(c2,TC,P3[1],430,'builder',{d:120});
  TX(q('ओळखीच्या चांगल्या'),TC,P3[1],545,'ओळखीच्या चांगल्या',{size:42,weight:500,align:'center',w:500,color:C.mu});
  TX(q('बिल्डरलाही'),TC,P3[1],630,G('Builder लाही'),{size:54,weight:800,align:'center',w:500});
  TX(q('टेंडर भरायला'),TC,P3[1],740,'Tender भरायला<br>सांगू शकता',{size:42,weight:600,align:'center',w:500});
  PANEL(c3,TC,P3[2],590,PW,500);
  ICON(c3,TC,P3[2],430,'cal',{d:120});
  TX(c3,TC,P3[2],545,'शेवटच्या दिवशी',{size:42,weight:500,align:'center',w:500,color:C.mu});
  TX(q('किती टेंडर्स'),TC,P3[2],630,'किती Tenders आले',{size:48,weight:800,align:'center',w:520});
  TX(q('याची लिस्ट'),TC,P3[2],740,`List ${G('Notice Board')} वर`,{size:44,weight:700,align:'center',w:520});

  // ---------- D. minimum three tenders, extensions (30.7 - 41.7) ----------
  const TD=q('शेवटच्या तारखेनंतर'),d3=q('तीन टेंडर्स');
  TX(TC,TD,W/2,190,`Competition साठी किमान ${G('3 Tenders')} हवेत`,{size:70,weight:800,align:'center',w:1750});
  [0,1,2].forEach(i=>ICON(d3+i*.14,TD,820+i*140,340,'doc',{d:104,o:{sfx:i?null:'pop_ui',sfxv:.4}}));
  TX(q('कमी आले'),TD,130,560,'कमी आले,',{size:60,weight:800,w:360});
  const d1=q('तर आधी किमान'),d2=q('मग अजून एक');
  PANEL(d1,TD,760,560,520,230);
  TX(d1,TD,760,505,'आधी किमान',{size:40,weight:500,align:'center',w:480,color:C.mu});
  TX(q('पंधरा दिवस'),TD,760,590,G('15 दिवस'),{size:76,weight:800,align:'center',w:480,o:{sfx:'pop_ui',sfxv:.4}});
  PANEL(d2,TD,1400,560,640,230);
  TX(d2,TD,1400,505,'मग अजून',{size:40,weight:500,align:'center',w:600,color:C.mu});
  TX(q('एक आठवडा'),TD,1400,590,`${G('1 आठवडा')} Extension`,{size:64,weight:800,align:'center',w:620});
  TX(q('तरीही तीन आले'),TD,130,810,`तरीही 3 आले ${BAD('नाहीत')},`,{size:52,weight:700,w:640});
  TX(q('तर जेवढे आले'),TD,800,810,'जेवढे आले,',{size:52,weight:700,w:340});
  TX(q('तेवढे पुढे जातात'),TD,1130,810,G('तेवढे पुढे जातात'),{size:56,weight:800,w:640});
  LINE(Q('तेवढे पुढे जातात'),Q('शेवटच्या तारखेनंतर')-.25,TD,1130,870,1640,870,{col:C.gold});

  // ---------- E1. general body in 30 days, tenders opened in front of all (41.7 - 52.2) ----------
  const TE=q('पी-एम-सी सगळ्या'),e1=q('टेंडर भरलेल्या बिल्डर्सना'),e2=q('आणि सगळे टेंडर्स');
  TX(TD,TE,800,195,'शेवटच्या तारखेनंतर',{size:58,weight:700,align:'right',w:700});
  TX(q('तीस दिवसांत'),TE,835,192,G('30 दिवसांत'),{size:84,weight:800,w:470,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('जनरल बॉडी',TD),TE,1310,195,'General Body',{size:58,weight:700,w:460});
  PANEL(e1,TE,500,590,740,480);
  ICON(e1,TE,500,455,'builder',{d:130});
  TX(e1,TE,500,580,'Tender भरलेल्या Builders ना',{size:44,weight:600,align:'center',w:700});
  TX(q('तिथे येण्यापासून'),TE,500,660,'तिथे येण्यापासून',{size:44,weight:500,align:'center',w:700,color:C.mu});
  TX(q('अडवता येत नाही'),TE,500,745,`अडवता येत ${BAD('नाही')}`,{size:60,weight:800,align:'center',w:700});
  PANEL(e2,TE,1420,590,740,480);
  [0,1,2].forEach(i=>ICON(e2+i*.12,TE,1290+i*130,455,'doc',{d:104,bg:'rgba(255,255,255,.14)',col:'#fff'}));
  TX(e2,TE,1420,580,'सगळे Tenders',{size:50,weight:700,align:'center',w:700});
  TX(q('हजर असलेल्या'),TE,1420,660,'हजर असलेल्या सर्वांसमोर',{size:44,weight:500,align:'center',w:700,color:C.mu});
  TX(q('ओपन होतात'),TE,1420,745,G('Open होतात'),{size:60,weight:800,align:'center',w:700});

  // ---------- E2. PMC compares the tenders (52.2 - 59.6) ----------
  const TE2=q('आता बिल्डर सिलेक्शनची');
  ICON(TE,TE2,144,190,'pmc',{d:92});
  TX(TE,TE2,215,192,`PMC · सगळ्या Tenders चं ${G('Comparison')}`,{size:68,weight:800,w:1500});
  [['एक्सपीरियन्स','bldg','Experience'],['क्वालिटी','star','Quality'],['फायनान्शियल','rupee','Financial आणि<br>Technical Capacity'],['आणि रेट्स','scale','Rates']].forEach(([ph,ic,nm],i)=>{const x=300+i*440,t=q(ph);
    PANEL(t,TE2,x,590,408,420);ICON(t,TE2,x,500,ic,{d:140,o:{sfx:i?null:'pop_ui',sfxv:.4}});
    TX(t,TE2,x,i===2?690:680,nm,{size:i===2?40:52,weight:700,align:'center',w:400})});

  // ---------- F1. builder selection meeting in front of the Registrar's representative (59.6 - 66.2) ----------
  const TF=q('या मीटिंगचे नियम'),f0=q('सोसायटी प्रपोजल');
  TX(TE2,TF,W/2,190,`आता ${G('Builder Selection')} ची Meeting`,{size:72,weight:800,align:'center',w:1700});
  const fr=q('ही मीटिंग रजिस्ट्रारच्या');
  ICON(fr,f0,W/2,440,'eng',{d:200});
  TX(fr,f0,W/2,640,`Registrar च्या Representative ${G('समोरच')}`,{size:66,weight:800,align:'center',w:1700});
  CHIP(q('हे मँडेटरी'),f0,W/2,780,'हे Mandatory आहे',{size:48,w:900,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- F2. proposal -> officer in 14 days -> meeting within a month (66.2 - 77.2) ----------
  PANEL(f0,TF,P3[0],470,PW,300);
  TX(f0,TF,P3[0],420,'Society',{size:62,weight:800,align:'center',w:500});
  TX(q('प्रपोजल पाठवते'),TF,P3[0],520,'Proposal पाठवते',{size:46,weight:600,align:'center',w:500});
  const f2=q('आणि चौदा दिवसांत');
  PANEL(f2,TF,P3[1],470,PW,300);
  TX(q('चौदा दिवसांत'),TF,P3[1],400,G('14 दिवसांत'),{size:70,weight:800,align:'center',w:500,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('रजिस्ट्रार ऑफिसर'),TF,P3[1],490,'Registrar',{size:44,weight:600,align:'center',w:500});
  TX(q('ऑफिसर अपॉइंट'),TF,P3[1],550,'Officer Appoint करतो',{size:44,weight:600,align:'center',w:520});
  const f3=q('मग महिन्याभरात');
  PANEL(f3,TF,P3[2],470,PW,300);
  TX(f3,TF,P3[2],420,G('महिन्याभरात'),{size:64,weight:800,align:'center',w:500});
  TX(Q('मीटिंग',Q('मग महिन्याभरात'))-LEAD,TF,P3[2],520,'Meeting',{size:54,weight:700,align:'center',w:500});
  const f4=q('अजेंडा आणि');
  PANEL(f4,TF,W/2,800,1728,220);
  TX(f4,TF,150,765,'Agenda',{size:54,weight:800,w:300});
  TX(q('आणि टेंडर्सचं कंपॅरिझन'),TF,150,840,'आणि Tenders चं Comparison',{size:46,weight:600,w:800});
  TX(q('प्रत्येक मेंबरला'),TF,890,800,'प्रत्येक Member ला',{size:48,weight:600,w:460});
  TX(q('चौदा दिवस आधी'),TF,1770,800,G('14 दिवस आधी'),{size:64,weight:800,align:'right',w:420});

  // ---------- G1. strict rules: member in person, ID, officer checks (77.2 - 91.1) ----------
  const TG=q('व्होटिंग हात वर'),g2=q('पूर्ण मीटिंगचं');
  TX(TF,TG,96,190,`या Meeting चे ${G('नियम कडक')}`,{size:72,weight:800,w:1400});
  const r1=q('फक्त मेंबर स्वतः');
  ICON(r1,g2,144,345,'self',{d:96,o:{sfx:'pop_ui',sfxv:.4}});
  TX(r1,g2,225,318,`फक्त Member ${G('स्वतः')}`,{size:60,weight:800,w:800});
  TX(q('तुमच्याऐवजी दुसरा'),g2,225,392,'तुमच्याऐवजी दुसरा कोणी प्रतिनिधी',{size:42,weight:500,w:700,color:C.mu});
  TX(q('पाठवता येत नाही'),g2,1000,360,`पाठवता येत ${BAD('नाही')}`,{size:54,weight:800,w:560});
  BADGE(q('पाठवता येत नाही')+.5,g2,940,360,'cross',60);
  const r2=q('आयडी कार्ड सोबत');
  ICON(r2,g2,144,520,'idc',{d:96});
  TX(r2,g2,225,520,`${G('ID Card')} सोबत हवं`,{size:60,weight:800,w:900});
  const r3=q('ऑफिसर मेंबर रजिस्टर'),ck0=Q('प्रत्येकाची ओळख'),ck1=Q('पूर्ण मीटिंगचं')-.5;
  PANEL(r3,g2,W/2,770,1728,280);
  ICON(r3,g2,190,705,'eng',{d:96});
  TX(r3,g2,260,705,'Officer',{size:54,weight:800,w:260});
  [['मेंबर रजिस्टर','Member Register',700,400],['शेअर सर्टिफिकेट','Share Certificate',1140,420],['आणि आयडी कार्डवरून','ID Card',1500,240]].forEach(([ph,nm,x,cw],i)=>{
    CHIP(q(ph),g2,x,705,nm,{size:40,bg:NB,col:'#fff',w:cw+40});
    BADGE(ck0-LEAD+(ck1-ck0)*i/2,g2,x+cw/2-10,668,'tick',50)});                            // ticks run across the three papers while "प्रत्येकाची ओळख check करतो" is said
  TX(q('प्रत्येकाची ओळख'),g2,W/2,835,`प्रत्येकाची ${G('ओळख Check')} करतो`,{size:52,weight:700,align:'center',w:1200});

  // ---------- G2. video recording, quorum 2/3 and 51 % present (91.1 - 98.4) ----------
  PANEL(g2,TG,500,580,740,480);
  ICON(g2,TG,500,450,'cam',{d:130,o:{sfx:'pop_ui',sfxv:.4}});
  TX(g2,TG,500,570,'पूर्ण Meeting चं',{size:44,weight:500,align:'center',w:700,color:C.mu});
  TX(q('व्हिडिओ रेकॉर्डिंग'),TG,500,645,G('Video Recording'),{size:62,weight:800,align:'center',w:720});
  TX(q('सोसायटीच्या खर्चाने'),TG,500,740,'Society च्या खर्चाने',{size:44,weight:600,align:'center',w:700});
  const g3=q('कोरम पुन्हा');
  PANEL(g3,TG,1420,580,740,480);
  TX(g3,TG,1420,410,'Quorum पुन्हा',{size:50,weight:700,align:'center',w:700});
  TX(q('दोन तृतीयांश'),TG,1235,570,G('2/3'),{size:130,weight:800,align:'center',w:340,lh:1});
  TX(q('आणि एकावन्न टक्के'),TG,1420,570,'आणि',{size:40,weight:500,align:'center',w:120,color:C.mu});
  N51(q('एकावन्न टक्के'),TG,1610,570,130);
  TX(q('फिजिकली हजर'),TG,1610,725,'Physically हजर',{size:44,weight:700,align:'center',w:360});

  // ---------- H1. voting by show of hands; 1/5 ask in writing -> secret ballot (98.4 - 106.9) ----------
  const TH=q('आणि बिल्डर सिलेक्ट'),h1=q('पण एकूण मेंबर्सपैकी'),h2=q('तर सिक्रेट बॅलट');
  ICON(TG,TH,144,190,'hand',{d:96,o:{sfx:'pop_ui',sfxv:.4}});
  TX(TG,TH,225,192,`Voting · ${G('हात वर करून')}`,{size:72,weight:800,w:1300});
  PANEL(h1,TH,500,590,740,480);
  TX(h1,TH,500,420,'पण एकूण Members पैकी',{size:44,weight:500,align:'center',w:700,color:C.mu});
  TX(q('एक पंचमांश'),TH,500,560,G('1/5'),{size:150,weight:800,align:'center',w:500,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('मेंबर्सनी लेखी मागणी'),TH,500,735,`Members नी ${G('लेखी मागणी')}`,{size:48,weight:700,align:'center',w:700});
  TX(h2,TH,960,590,G('तर'),{size:50,weight:700,align:'center',w:120});
  PANEL(h2,TH,1420,590,740,480);
  ICON(h2,TH,1420,455,'ballot',{d:140});
  TX(q('सिक्रेट बॅलट'),TH,1420,610,G('Secret Ballot'),{size:70,weight:800,align:'center',w:700});
  TX(q('म्हणजे गुप्त मतदान'),TH,1420,725,'म्हणजे गुप्त मतदान',{size:48,weight:600,align:'center',w:700});

  // ---------- H2. the second 51 %: written consent to select the builder (106.9 - 113.9) ----------
  const TH2=q('मीटिंगनंतर चौदा');
  TX(TH,TH2,W/2,190,`Builder ${G('Select')} करायला`,{size:72,weight:800,align:'center',w:1500});
  TX(q('एकूण मेंबर्सच्या किमान'),TH2,W/2,330,'एकूण Members च्या किमान',{size:50,weight:600,align:'center',w:1400});
  N51(q('एकावन्न टक्के',Q('आणि बिल्डर सिलेक्ट')),TH2,W/2,510,220);
  TX(q('मेंबर्सचा लेखी होकार'),TH2,W/2,700,`Members चा ${G('लेखी होकार')}`,{size:66,weight:800,align:'center',w:1400});
  BADGE(q('लेखी होकार'),TH2,W/2+450,698,'tick',64);
  CHIP(q('हा दुसरा एकावन्न'),TH2,W/2,845,'हा दुसरा 51%',{size:52,w:900});

  // ---------- I. papers go to the Registrar in 14 days, Registrar tells the corporation (113.9 - 125.9) ----------
  const TI=q('दोन रूल्स विसरू');
  TX(TH2,TI,930,195,'Meeting नंतर',{size:64,weight:800,align:'right',w:700});
  TX(q('चौदा दिवसांत',TH2),TI,965,192,G('14 दिवसांत'),{size:84,weight:800,w:520,o:{sfx:'pop_ui',sfxv:.4}});
  [[q('मिनिट्स',TH2),'Minutes'],[q('कन्सेंट लेटर्स'),'Consent Letters'],[q('आणि व्हिडिओ रजिस्ट्रारकडे'),'Video']].forEach(([t,nm],i)=>CHIP(t,TI,330,380+i*105,nm,{size:42,bg:NB,col:'#fff',w:460}));
  const i1=Q('रजिस्ट्रारकडे जातात'),i2=Q('रजिस्ट्रार त्याची नोंद'),i3=Q('आणि महापालिकेला'),i4=Q('की बिल्डरची');
  LINE(i1,i2-.2,TI,580,485,820,485,{col:C.gold});
  ICON(i1-LEAD,TI,960,460,'pmc',{d:170});
  TX(i1-LEAD,TI,960,600,'Registrar',{size:54,weight:800,align:'center',w:420});
  TX(q('त्याची नोंद'),TI,960,668,'नोंद करतो',{size:44,weight:600,align:'center',w:420,color:C.mu});
  LINE(i3,i4-.2,TI,1100,485,1340,485,{col:C.gold});
  ICON(q('महापालिकेला'),TI,1500,460,'bldg',{d:170,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(q('महापालिकेला'),TI,1500,600,'महापालिका',{size:54,weight:800,align:'center',w:420});
  TX(q('कळवतो'),TI,1500,668,'कळवतो',{size:44,weight:600,align:'center',w:420,color:C.mu});
  TX(i4-LEAD,TI,W/2-40,850,`Builder ची Appointment ${G('Rules प्रमाणे')}`,{size:60,weight:800,align:'center',w:1500});
  BADGE(q('झाली आहे'),TI,W/2+600,848,'tick',64);

  // ---------- J1. rule: committee member / office bearer / relative cannot be the builder (125.9 - 133.7) ----------
  const TJ=q('आणि नोटीस'),TJ2=q('हा आदेश मोडला');
  TX(TI,TJ2,W/2,190,`${G('2 Rules')} विसरू ${BAD('नका')}`,{size:76,weight:800,align:'center',w:1400});
  [['कमिटीचा कोणताही','people','Committee चा<br>कोणताही Member'],['किंवा ऑफिस बेअरर','pmc','किंवा<br>Office Bearer'],['किंवा त्यांचा नातेवाईक','self','किंवा<br>त्यांचा नातेवाईक']].forEach(([ph,ic,nm],i)=>{const t=q(ph);
    PANEL(t,TJ,P3[i],515,PW,400);ICON(t,TJ,P3[i],430,ic,{d:140,bg:'rgba(255,255,255,.14)',col:'#fff'});
    TX(t,TJ,P3[i],610,nm,{size:44,weight:700,align:'center',w:500})});
  const jn=q('बिल्डर असू शकत');
  TX(jn,TJ,W/2,840,`Builder असू शकत ${BAD('नाही')}`,{size:76,weight:800,align:'center',w:1400});
  BADGE(q('असू शकत नाही')+.3,TJ,W/2-470,838,'cross',66);

  // ---------- J2. right to see every paper free (133.7 - 145.5) ----------
  [['नोटीस','Notice'],['मिनिट्स','Minutes'],['मीटिंगचा व्हिडिओ','Meeting चा Video'],['पी-एम-सी रिपोर्ट','PMC Report'],['टेंडर्स','Tenders'],['कंपॅरिझन','Comparison'],['ड्राफ्ट अॅग्रीमेंट','Draft Agreement']].forEach(([ph,nm],i)=>{
    const x=i<4?312+i*432:528+(i-4)*432,y=i<4?350:470;
    CHIP(q(ph,TJ),TJ2,x,y,nm,{size:42,bg:NB,col:'#fff',w:430,o:{sfx:i?null:'pop_ui',sfxv:.4}})});
  TX(q('हे सगळं बघण्याचा'),TJ2,W/2,650,`हे सगळं बघण्याचा तुम्हाला ${G('Free हक्क')}`,{size:70,weight:800,align:'center',w:1700});
  BADGE(q('फ्री हक्क'),TJ2,W/2+640,648,'tick',64);
  TX(q('कॉपी हवी असेल'),TJ2,W/2-20,830,'Copy हवी असेल,',{size:52,weight:600,align:'right',w:800});
  TX(q('तर ठरलेली फी'),TJ2,W/2+20,830,`ठरलेली ${G('Fee')} भरून`,{size:52,weight:700,w:800});

  // ---------- J3. breaking the order -> action on office bearers (145.5 - 151.5) ----------
  const TJ3=q('माझा सल्ला');
  ICON(TJ2,TJ3,W/2,280,'warn',{d:150,plain:true,col:C.gold,sw:3});
  TX(TJ2,TJ3,W/2,440,'हा आदेश मोडला,',{size:78,weight:800,align:'center',w:1400});
  TX(q('तर जबाबदार ऑफिस'),TJ3,W/2,600,`जबाबदार Office Bearers वर ${G('कारवाई')} होऊ शकते`,{size:58,weight:700,align:'center',w:1750});
  CHIP(q('असं आदेशातच'),TJ3,W/2,780,'असं आदेशातच लिहिलं आहे',{size:46,bg:NB,col:'#fff',w:1100});

  // ---------- K1. my advice: MahaRERA record, visit finished projects (151.5 - 157.8) ----------
  const TK=q('आणि लक्षात ठेवा'),TK2=q('खरा प्रश्न'),TK3=q('एक्स्टेन्शन न देता');
  CHIP(TJ3,TK2,W/2,185,'माझा सल्ला',{size:46,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  const k1=q('बिल्डरचा महारेरा'),k2=q('त्याचे पूर्ण झालेले');
  PANEL(k1,TK,500,560,740,460);
  ICON(k1,TK,500,440,'audit',{d:140});
  TX(k1,TK,500,580,'Builder चा',{size:44,weight:500,align:'center',w:700,color:C.mu});
  TX(q('महारेरा रेकॉर्ड'),TK,500,665,`${G('MahaRERA Record')} बघा`,{size:56,weight:800,align:'center',w:720});
  PANEL(k2,TK,1420,560,740,460);
  ICON(k2,TK,1420,440,'bldg',{d:140});
  TX(k2,TK,1420,580,'पूर्ण झालेले Projects',{size:44,weight:500,align:'center',w:700,color:C.mu});
  TX(q('प्रत्यक्ष जाऊन'),TK,1420,665,`${G('प्रत्यक्ष जाऊन')} बघा`,{size:56,weight:800,align:'center',w:720});

  // ---------- K2. biggest offer is not the best offer (157.8 - 162.4) ----------
  TX(TK,TK2,W/2,330,'आणि लक्षात ठेवा',{size:50,weight:500,align:'center',w:1200,color:C.mu});
  TX(q('सर्वात मोठी ऑफर'),TK2,W/2,470,`सर्वात ${G('मोठी Offer')}`,{size:88,weight:800,align:'center',w:1500});
  const kb=q('म्हणजे सर्वात चांगली');
  TX(kb,TK2,W/2,610,'म्हणजे सर्वात चांगली Offer',{size:64,weight:700,align:'center',w:1500});
  const kn=Q('नाही',Q('म्हणजे सर्वात चांगली'))-LEAD;
  TX(kn,TK2,W/2+50,760,BAD('नाही'),{size:100,weight:800,align:'center',w:500,lh:1.3});
  BADGE(kn,TK2,W/2-120,765,'cross',70);

  // ---------- K3. the real question (162.4 - 166.9) ----------
  CHIP(TK2,TK3,W/2,270,'खरा प्रश्न हा आहे',{size:46,w:900});
  const kq=q('हा बिल्डर प्रोजेक्ट');
  ICON(kq,TK3,W/2,480,'q',{d:190,o:{sfx:'pop_ui',sfxv:.4}});
  TX(kq,TK3,W/2,720,`हा Builder Project ${G('पूर्ण करू शकेल का?')}`,{size:74,weight:800,align:'center',w:1750});

  // ---------- L. red flags (166.9 - 175.1) ----------
  const TL=q('बिल्डर फायनल झाला');
  [[TK3,'doc','Extension न देता',`${G('एकच')} Tender`,q('एकच टेंडर')],
   [q('रजिस्ट्रारचा ऑफिसर'),'eng','Registrar चा Officer',BAD('नाही'),Q('नाही',Q('रजिस्ट्रारचा ऑफिसर'))-LEAD],
   [q('व्हिडिओ नाही'),'cam','Video',BAD('नाही'),Q('नाही',Q('व्हिडिओ नाही'))-LEAD]].forEach(([t,ic,a,b,tb],i)=>{
    PANEL(t,TL,P3[i],410,PW,400);ICON(t,TL,P3[i],310,ic,{d:120,bg:'rgba(255,255,255,.14)',col:'#fff'});
    TX(t,TL,P3[i],440,a,{size:46,weight:700,align:'center',w:520});
    TX(tb,TL,P3[i],525,b,{size:62,weight:800,align:'center',w:500})});
  TX(q('यापैकी काहीही'),TL,W/2,700,'यापैकी काहीही दिसलं,',{size:56,weight:600,align:'center',w:1400});
  const lf=q('तर तो रेड');
  ICON(lf,TL,W/2-400,845,'flag',{d:110,bg:C.bad,o:{sfx:'pop_ui',sfxv:.4}});
  TX(lf,TL,W/2-300,848,`तो ${BAD('Red Flag')} आहे`,{size:88,weight:800,w:900});

  // ---------- M1. builder final, but the real guarantee is not on paper yet (175.1 - 182.5) ----------
  const TM=q('ती येते दोन');
  ICON(TL,TM,W/2-420,250,'builder',{d:110});
  TX(TL,TM,W/2-330,252,`Builder ${G('Final')} झाला`,{size:76,weight:800,w:900});
  BADGE(q('फायनल झाला'),TM,W/2+450,250,'tick',64);
  CHIP(q('हात वर झाले'),TM,W/2-250,410,'हात वर झाले',{size:44,bg:NB,col:'#fff',w:460});
  CHIP(q('व्हिडिओ झालं'),TM,W/2+250,410,'Video झालं',{size:44,bg:NB,col:'#fff',w:460});
  TX(q('पण तुमच्या घराची'),TM,W/2,610,`पण तुमच्या घराची ${G('खरी Guarantee')}`,{size:74,weight:800,align:'center',w:1700});
  TX(q('अजून पेपरवर'),TM,W/2,740,`अजून Paper वर आलेलीच ${BAD('नाही')}`,{size:66,weight:800,align:'center',w:1700});

  // ---------- M2. next: two agreements, a 2019 number has changed (182.5 - end) ----------
  ICON(TM,END,W/2,400,'pen',{d:190,o:{sfx:'pop_ui',sfxv:.4}});
  TX(TM,END,W/2,615,`ती येते ${G('2 Agreements')} मध्ये`,{size:84,weight:800,align:'center',w:1700});
  TX(q('आणि इथे दोन हजार'),END,W/2,790,`आणि इथे ${G('2019')} चा एक ${G('मोठा आकडा')} बदलला आहे`,{size:60,weight:700,align:'center',w:1750});
}
