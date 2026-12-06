// Ch 3 · पहिलं पाऊल: 1/5 Members चा Application आणि पहिली Meeting (155.4 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='3 · पहिली Step आणि Meeting';
const END=155.56;
const NB='#203a75';
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.video='<rect x="8" y="18" width="34" height="28" rx="5"/><path d="M42 28l14-8v24l-14-8z"/>';
ICP.med='<rect x="12" y="12" width="40" height="40" rx="8"/><path d="M32 22v20M22 32h20"/>';
ICP.access='<circle cx="28" cy="12" r="5"/><path d="M28 18v16h14l6 14"/><path d="M24 28a14 14 0 1 0 16 18"/>';
function buildScenes(){
  const L=(o={})=>Object.assign({weight:600,w:700},o);
  // ---------- A. who can take the decision (0 - 17.2) ----------
  const TA=q('आता पहिली स्टेप'),a0=q('पण आधी एक प्रश्न'),aq=q('हा डिसिजन कोण');
  TX(0,a0,W/2,520,`इथून ${G('नवा Rule')} खऱ्या अर्थाने सुरू होतो`,{size:84,weight:800,align:'center',w:1750,o:{din:.2}});
  CHIP(a0,aq,W/2,520,'पण आधी एक प्रश्न',{size:48,w:900});
  TX(aq,TA,W/2,190,`हा Decision ${G('कोण')} घेऊ शकतो?`,{size:72,weight:800,align:'center',w:1750});
  const a1=q('फक्त रूल्सप्रमाणे'),a2=q('रजिस्ट्रारने नेमलेला');
  PANEL(a1,TA,500,545,740,440);
  TX(a1,TA,180,400,'फक्त Rules प्रमाणे',{size:42,weight:500,w:560,color:C.mu});
  ICON(a1,TA,780,430,'people',{d:96,plain:true,col:C.gold,sw:3});
  TX(q('निवडून आलेली'),TA,180,460,'निवडून आलेली',{size:42,weight:500,w:560,color:C.mu});
  TX(q('मॅनेजिंग कमिटी'),TA,180,590,G('Managing Committee'),{size:54,weight:800,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  BADGE(q('मॅनेजिंग कमिटी')+.35,TA,860,335,'tick',64);
  PANEL(a2,TA,1420,545,740,440);
  TX(a2,TA,1100,395,'Registrar ने नेमलेला',{size:42,weight:500,w:660,color:C.mu});
  TX(q('अॅडमिनिस्ट्रेटर'),TA,1100,472,'Administrator',{size:58,weight:800,w:660});
  TX(q('किंवा ऑफिसर'),TA,1100,545,'किंवा Officer',{size:58,weight:800,w:660});
  TX(q('रीडेव्हलपमेंटचा निर्णय'),TA,1100,635,'Redevelopment चा निर्णय',{size:42,weight:600,w:660});
  TX(q('घेऊ शकत नाही'),TA,1100,702,BAD('घेऊ शकत नाही'),{size:52,weight:800,w:660});
  BADGE(q('घेऊ शकत नाही'),TA,1780,335,'cross',64);
  TX(q('तुमच्या कमिटीचा टर्म'),TA,W/2-20,870,'Committee चा Term संपला असेल,',{size:52,weight:600,align:'right',w:900});
  TX(q('तर आधी ते'),TA,W/2+20,870,`तर ${G('आधी ते check करा')}`,{size:52,weight:800,w:860});

  // ---------- B. first step: 1/5 members' written application (17.2 - 29.6), then the deadlines (29.6 - 49.7) ----------
  const TB1=q('आठ दिवसांत'),TB=q('आता मीटिंगचं गणित');
  TX(TA,TB,96,195,`आता ${G('पहिली Step')}`,{size:70,weight:800,w:1200});
  const b1=q('सोसायटीच्या किमान'),b2=q('आपल्या सूचना आणि');
  PANEL(b1,TB1,500,560,740,460);
  TX(b1,TB1,180,395,'Society च्या किमान',{size:42,weight:500,w:660,color:C.mu});
  TX(q('एक पंचमांश'),TB1,180,485,`${G('1/5')} Members नी`,{size:80,weight:800,w:680,o:{sfx:'pop_ui',sfxv:.4}});
  const b5=q('पाचपैकी एकाने'),b51=q('एकाने',b5);
  for(let i=0;i<5;i++)ICON(b5,TB1,210+i*105,605,'self',{d:84,plain:true,col:'#fff',sw:3});
  ICON(b51,TB1,210,605,'self',{d:84,plain:true,col:C.gold,sw:4.2,o:{z:12}});
  TX(q('म्हणजे पाचपैकी'),TB1,470,715,'म्हणजे 5 पैकी',{size:52,weight:700,align:'right',w:330});
  TX(b51,TB1,490,715,G('एकाने'),{size:52,weight:800,w:300});
  PANEL(b2,TB1,1420,560,740,460);
  TX(b2,TB1,1100,395,'आपल्या सूचना आणि Ideas सह',{size:42,weight:500,w:660,color:C.mu});
  TX(q('सेक्रेटरीकडे'),TB1,1100,500,'Secretary कडे',{size:62,weight:800,w:560});
  ICON(q('लेखी अॅप्लिकेशन'),TB1,1690,470,'pen',{d:104,plain:true,col:C.gold,sw:3});
  TX(q('लेखी अॅप्लिकेशन'),TB1,1100,620,G('लेखी Application'),{size:68,weight:800,w:680});
  TX(q('शंभर मेंबर्स असतील'),TB1,W/2-20,885,'100 Members असतील,',{size:56,weight:600,align:'right',w:860});
  TX(q('तर किमान वीस'),TB1,W/2+20,885,`तर किमान ${G('20')}`,{size:60,weight:800,w:860,o:{sfx:'pop_ui',sfxv:.4}});

  const RY=[350,500,650,800];
  const row=(i,t,ic)=>{PANEL(t,TB,W/2,RY[i],1728,126);ICON(t,TB,180,RY[i],ic,{d:84})};
  const num=(i,t,h,pop)=>TX(t,TB,250,RY[i],G(h),{size:54,weight:800,w:380,o:pop?{sfx:'pop_ui',sfxv:.4,z:12}:{z:12}});
  const ta=(i,t,h)=>TX(t,TB,610,RY[i],h,{size:38,weight:600,w:630,o:{z:12}});
  const tb=(i,t,h)=>TX(t,TB,1250,RY[i],h,{size:40,weight:800,w:570,o:{z:12}});
  row(0,TB1,'doc');num(0,TB1,'8 दिवसांत',1);
  ta(0,q('कमिटीने ते अॅप्लिकेशन'),'Committee ने ते Application');tb(0,q('आपल्या मीटिंगमध्ये नोंदवायचं'),'Meeting मध्ये नोंदवायचं');
  const r2=q('दोन महिन्यांत');
  row(1,r2,'people');num(1,r2,'2 महिन्यांत');
  ta(1,q('सेक्रेटरीने सगळ्या'),'Secretary ने सगळ्या Members ची');tb(1,q('स्पेशल जनरल मीटिंग'),G('Special General Meeting'));
  const r3=q('आणि अजेंडा');
  row(2,r3,'cal');ta(2,r3,'Agenda प्रत्येक Member ला');num(2,q('चौदा दिवस आधी'),'14 दिवस आधी',1);
  tb(2,q('त्याची पोच'),'पोच Society च्या Record मध्ये');
  const r4=q('तुमच्या लेखी सूचना');
  row(3,r4,'pen');ta(3,r4,'तुमच्या लेखी सूचना');num(3,q('आठ दिवस आधी',r4),'8 दिवस आधी');
  tb(3,q('कमिटीकडे द्या'),'Committee कडे द्या');

  // ---------- C. meeting maths: quorum 2/3, decision 51% (49.7 - 62.7) ----------
  const TC=q('एक छोटा क्विझ'),c1=q('कोरम',TB),c2=q('आणि डिसिजन',c1);
  TX(TB,TC,96,195,`आता ${G('Meeting चं गणित')}`,{size:70,weight:800,w:1400});
  CHIP(q('हे नीट ऐका'),c1,W/2,540,'हे नीट ऐका',{size:48,bg:NB,col:'#fff',w:800});
  PANEL(c1,TC,500,575,740,500);
  TX(c1,TC,180,400,G('Quorum'),{size:80,weight:800,w:660,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('म्हणजे मिनिमम अटेंडन्स'),TC,180,485,'म्हणजे Minimum Attendance',{size:42,weight:500,w:680,color:C.mu});
  TX(q('एकूण मेंबर्सच्या',c1),TC,180,600,'एकूण Members च्या',{size:48,weight:600,w:660});
  TX(q('दोन तृतीयांश',c1),TC,180,720,G('2/3'),{size:120,weight:800,w:500,lh:1});
  TX(c2,TC,960,575,G('आणि'),{size:46,weight:700,align:'center',w:120});
  PANEL(c2,TC,1420,575,740,500);
  TX(c2,TC,1100,400,'Decision?',{size:80,weight:800,w:660});
  TX(q('हजर मेंबर्सची'),TC,1100,485,'हजर Members ची Majority',{size:46,weight:600,w:680});
  TX(q('पण ती एकूण'),TC,1100,570,'पण एकूण Members च्या',{size:42,weight:500,w:680,color:C.mu});
  TX(q('एकावन्न टक्क्यांपेक्षा'),TC,1100,670,`${G('<span style="font-size:110px">51%</span>')} पेक्षा`,{size:52,weight:800,w:680,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('कमी नको'),TC,1100,770,BAD('कमी नको'),{size:56,weight:800,w:660});

  // ---------- D. quiz: 51 or 67? (62.7 - 70.9) ----------
  const TD=q('सरकारनेच दिलेलं'),d1=q('शंभर मेंबर्सच्या सोसायटीत'),d51=q('एकावन्न',d1),d67=q('की सदुसष्ट');
  CHIP(TC,TD,W/2,190,'एक छोटा Quiz',{size:46,w:800});
  PANEL(d1,TD,W/2,560,1560,540);
  TX(d1,TD,W/2,355,`${G('100 Members')} ची Society`,{size:56,weight:700,align:'center',w:1400});
  TX(q('मीटिंगला किमान किती'),TD,W/2,435,'Meeting ला किमान किती जण हजर हवेत?',{size:58,weight:800,align:'center',w:1480});
  PANEL(d51,TD,640,655,460,250,{bg:'rgba(255,255,255,.10)'});
  TX(d51,TD,640,660,'51',{size:150,weight:800,align:'center',w:440,lh:1,o:{z:12,sfx:'pop_ui',sfxv:.4}});
  TX(d67,TD,W/2,655,G('की'),{size:56,weight:700,align:'center',w:140,o:{z:12}});
  PANEL(d67,TD,1280,655,460,250,{bg:'rgba(255,255,255,.10)'});
  TX(d67,TD,1280,660,'67?',{size:150,weight:800,align:'center',w:440,lh:1,o:{z:12}});
  TX(q('थांबा'),TD,W/2-20,895,'थांबा,',{size:52,weight:700,align:'right',w:600,color:C.mu});
  TX(q('विचार करा'),TD,W/2+20,895,'विचार करा',{size:52,weight:700,w:600,color:C.mu});

  // ---------- E. the government's own example: 100 dots, 67 present, 51 yes (70.9 - 86.0) ----------
  const TE=q('कोरम पूर्ण झाला नाही'),e0=q('शंभर मेंबर्स',TD);
  TX(TD,TE,96,195,`${G('सरकारनेच')} दिलेलं उदाहरण`,{size:70,weight:800,w:1400});
  TX(e0,TE,112,318,'100 Members',{size:54,weight:800,w:700});
  const p67a=Q('म्हणजे सदुसष्ट'),p67b=Q('हजर हवेत',p67a),p51a=Q('किमान एकावन्न',p67a),p51b=Q('द्यायला हवेत',p51a),p75a=Q('पंचाहत्तर जण'),p75b=Q('तरी होकार');
  S({t0:e0,t1:TE,x:610,y:495,w:1000,z:8,
    html:`<div style="display:flex;flex-wrap:wrap;width:1000px">${Array.from({length:100},()=>`<div style="width:50px;height:50px;display:flex;align-items:center;justify-content:center"><div class="dt" style="width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.16);position:relative;overflow:hidden"><div class="dg" style="position:absolute;inset:0;background:${C.gold};opacity:0"></div></div></div>`).join('')}</div>`,
    draw:(t,lt,oo)=>{const pres=67*clamp((t-p67a)/(p67b-p67a))+8*clamp((t-p75a)/(p75b-.25-p75a)),yes=51*clamp((t-p51a)/(p51b-p51a));
      const ds=oo.el.querySelectorAll('.dt'),gs=oo.el.querySelectorAll('.dg');
      for(let i=0;i<100;i++){ds[i].style.background=`rgba(255,255,255,${(.16+.84*clamp(pres-i)).toFixed(3)})`;gs[i].style.opacity=clamp(yes-i).toFixed(3)}}});
  TX(q('दोन तृतीयांश म्हणजे'),TE,1200,330,'2/3 म्हणजे',{size:52,weight:600,w:620});
  TX(q('सहासष्ट पूर्णांक'),TE,1200,430,'66.66',{size:100,weight:800,w:620,lh:1});
  TX(q('सदुसष्ट मेंबर्स'),TE,1200,555,`<span style="font-size:120px">67</span> Members`,{size:60,weight:800,w:620,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('हजर हवेत',p67a),TE,1200,650,'हजर हवेत',{size:50,weight:600,w:400});
  BADGE(p67b+.1,TE,1500,650,'tick',60);
  TX(q('आणि त्यातले किमान'),TE,470,705,'त्यातले किमान',{size:54,weight:600,align:'right',w:400});
  TX(q('एकावन्न जण होकार'),TE,492,700,`${G('<span style="font-size:96px">51</span>')} जण होकार`,{size:58,weight:800,w:640,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('पंचाहत्तर जण'),TE,W/2-20,885,'75 जण हजर असले,',{size:56,weight:600,align:'right',w:860});
  TX(q('तरी होकार'),TE,W/2+20,885,`तरी होकार ${G('51च')} हवेत`,{size:60,weight:800,w:860});

  // ---------- F. quorum not complete (86.0 - 98.6) ----------
  const TF=q('परदेशात असलेले'),f1=q('तर सात दिवसांची'),f2=q('तेव्हाही कोरम'),f3=q('आणि तीन महिने');
  TX(TE,TF,96,195,`Quorum पूर्ण झाला ${BAD('नाही')}`,{size:70,weight:800,w:1400});
  const FX=[356,960,1564],fc=(i,t,y,h,o={})=>TX(t,TF,FX[i],y,h,Object.assign({size:46,weight:700,align:'center',w:500},o));
  PANEL(f1,TF,FX[0],590,520,480);ICON(f1,TF,FX[0],440,'doc',{d:96});
  fc(0,f1,560,`${G('7 दिवसांची')} Notice`,{size:50,weight:800});
  fc(0,q('महिन्याभरात'),660,'महिन्याभरात',{size:50,weight:800});fc(0,q('पुन्हा मीटिंग'),735,'पुन्हा Meeting',{size:50,weight:800});
  ICON(f2,TF,658,590,'arrow',{d:56,plain:true,col:C.gold,sw:4});
  PANEL(f2,TF,FX[1],590,520,480);ICON(f2,TF,FX[1],440,'people',{d:96,bg:'rgba(255,255,255,.14)',col:'#fff'});
  fc(1,f2,560,`तेव्हाही Quorum ${BAD('नाही')}`,{size:50,weight:800});
  fc(1,q('तर मेंबर्सना इंटरेस्ट'),660,`Members ना Interest ${BAD('नाही')}`,{size:36});
  fc(1,q('असं मानलं'),735,'असं मानलं जातं',{size:40,weight:500,color:C.mu});
  ICON(f3,TF,1262,590,'arrow',{d:56,plain:true,col:C.gold,sw:4});
  PANEL(f3,TF,FX[2],590,520,480);ICON(f3,TF,FX[2],440,'cal',{d:96});
  fc(2,q('तीन महिने'),560,G('3 महिने'),{size:76,weight:800,o:{sfx:'pop_ui',sfxv:.4}});
  fc(2,q('हा विषय पुन्हा'),660,'हा विषय पुन्हा',{size:44});
  fc(2,q('आणता येत नाही'),735,BAD('आणता येत नाही'),{size:48,weight:800});
  BADGE(q('आणता येत नाही')+.3,TF,FX[2]+235,365,'cross',62);

  // ---------- G. video call + 51% physically present (98.6 - 112.7) ----------
  const TG=q('डिसिजन झाला'),g4=q('व्हिडिओ कॉलवरून');
  [['परदेशात असलेले','pin','परदेशात असलेले'],['आजारी','med','आजारी'],['दिव्यांग मेंबर्स','access','दिव्यांग Members']].forEach(([ph,ic,nm],i)=>{const t=i?q(ph):TF,y=270+i*140;
    ICON(t,TG,150,y,ic,{d:96,o:i?{}:{sfx:'pop_ui',sfxv:.4}});TX(t,TG,230,y,nm,{size:52,weight:700,w:600})});
  PANEL(g4,TG,1350,410,860,410);
  ICON(g4,TG,1060,320,'video',{d:130});
  TX(g4,TG,1160,320,`${G('Video Call')} वरून Join`,{size:54,weight:800,w:610});
  const g5=q('त्यांचा अटेंडन्स'),g6=q('दोन्ही काउंट');
  TX(g5,TG,980,465,'Attendance',{size:50,weight:700,w:320});
  TX(q('आणि वोट',g5),TG,1335,465,'आणि Vote',{size:50,weight:700,w:300});
  TX(g6,TG,980,545,'दोन्ही count होतात',{size:46,weight:600,w:520});
  BADGE(g6,TG,1640,545,'tick',60);BADGE(g6+.3,TG,1720,545,'tick',60);
  CHIP(q('पण एक कंडिशन'),TG,W/2,700,'पण एक Condition',{size:40,w:800});
  TX(q('एकूण मेंबर्सपैकी'),TG,W/2,785,'एकूण Members पैकी',{size:44,weight:500,align:'center',w:1200,color:C.mu});
  TX(q('एकावन्न टक्के मेंबर्स'),TG,W/2,880,`${G('51%')} Members Meeting मध्ये ${G('Physically हजर')} हवेत`,{size:60,weight:800,align:'center',w:1750,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- H. after the decision: PMC selection, consent letters, minutes (112.7 - 131.2) ----------
  const TH=q('आता रिस्क'),h2=q('रिझोल्यूशन पास');
  PANEL(TG,TH,520,545,848,710);
  TX(TG,TH,150,275,`${G('Decision')} झाला, की`,{size:62,weight:800,w:760});
  const h11=q('की याच मीटिंगमध्ये'),h12=q('आणि पुढच्या कामाची');
  ICON(h11,TH,215,450,'pmc',{d:116,o:{sfx:'pop_ui',sfxv:.4}});
  TX(h11,TH,310,412,'याच Meeting मध्ये',{size:42,weight:500,w:600,color:C.mu});
  TX(q('पी-एम-सीचं सिलेक्शन'),TH,310,487,`${G('PMC')} चं Selection`,{size:60,weight:800,w:620});
  ICON(h12,TH,215,705,'flag',{d:116,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(h12,TH,310,667,'पुढच्या कामाची',{size:42,weight:500,w:600,color:C.mu});
  TX(q('रूपरेषा मांडली'),TH,310,742,G('रूपरेषा'),{size:60,weight:800,w:600});
  PANEL(h2,TH,1400,545,848,710);
  TX(h2,TH,1030,275,`${G('Resolution')} pass झालं, की`,{size:62,weight:800,w:770});
  const h21=q('की होकार दिलेल्या'),h22=q('आणि मीटिंगमध्ये प्रत्येकाची');
  ICON(h21,TH,1095,455,'pen',{d:116});
  TX(h21,TH,1190,392,'होकार दिलेल्या',{size:42,weight:500,w:600,color:C.mu});
  TX(q('प्रत्येक मेंबरकडून'),TH,1190,446,'प्रत्येक Member कडून',{size:42,weight:500,w:600,color:C.mu});
  TX(q('लेखी कन्सेंट'),TH,1190,522,G('लेखी Consent Letter'),{size:56,weight:800,w:620});
  ICON(h22,TH,1095,715,'doc',{d:116,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(h22,TH,1190,650,'प्रत्येकाची मतं,',{size:42,weight:500,w:600,color:C.mu});
  TX(q('सूचना आणि ऑब्जेक्शन्स'),TH,1190,704,'सूचना आणि Objections',{size:42,weight:500,w:600,color:C.mu});
  TX(q('नावासह मिनिट्समध्ये'),TH,1190,780,G('नावासह Minutes मध्ये'),{size:54,weight:800,w:620});

  // ---------- I. risk (131.2 - 147.6) ----------
  const TI=q('एकावन्न हा आकडा'),i1=q('गैरहजर मेंबरचं'),i2=q('आणि मेजॉरिटी झाली');
  ICON(TH,TI,140,192,'warn',{d:84,plain:true,col:C.bad,sw:3.4});
  TX(TH,TI,205,195,`आता ${BAD('Risk')}`,{size:74,weight:800,w:900});
  PANEL(i1,TI,510,590,820,520);
  TX(i1,TI,150,400,'गैरहजर Member चं',{size:56,weight:800,w:740});
  TX(q('लेखी किंवा तोंडी'),TI,150,480,'लेखी किंवा तोंडी मत',{size:48,weight:600,w:740});
  TX(q('अजिबात काउंट'),TI,150,565,BAD('अजिबात count होत नाही'),{size:52,weight:800,w:740});
  BADGE(q('होत नाही',i1),TI,875,345,'cross',64);
  TX(q('म्हणजे तुम्ही मीटिंगला'),TI,150,695,'Meeting ला गेला नाहीत,',{size:44,weight:500,w:740,color:C.mu});
  TX(q('तर तुमचं वोट'),TI,150,770,`तर ${G('तुमचं Vote गेलं')}`,{size:56,weight:800,w:740});
  PANEL(i2,TI,1410,590,820,520);
  TX(i2,TI,1050,400,'Majority झाली,',{size:56,weight:800,w:740});
  TX(q('म्हणजे विरोध'),TI,1050,480,'म्हणजे विरोध करणाऱ्याचा आवाज बंद,',{size:42,weight:600,w:750});
  TX(q('असं नाही'),TI,1050,565,BAD('असं नाही'),{size:56,weight:800,w:740});
  TX(q('त्याचं मतही'),TI,1050,695,'त्याचं मतही नावासह',{size:44,weight:500,w:740,color:C.mu});
  TX(q('रेकॉर्डवर राहतं'),TI,1050,770,G('Record वर राहतं'),{size:56,weight:800,w:560});
  BADGE(q('रेकॉर्डवर राहतं')+.35,TI,1775,345,'tick',64);

  // ---------- J. remember 51 (147.6 - end) ----------
  TX(TI,END,W/2,340,G('51'),{size:300,weight:800,align:'center',w:900,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('हा आकडा लक्षात'),END,W/2,555,'हा आकडा लक्षात ठेवा',{size:70,weight:800,align:'center',w:1500});
  TX(q('तो अजून दोन'),END,W/2,700,`तो अजून ${G('2 वेळा')} येणार आहे`,{size:58,weight:600,align:'center',w:1500});
  TX(q('आणि शेवटच्या वेळी'),END,W/2,850,`आणि शेवटच्या वेळी तो ${G('तुमचा मजला')} ठरवतो`,{size:68,weight:800,align:'center',w:1750});
}
