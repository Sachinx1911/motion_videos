// Ch 6 · करार: DA, Bank Guarantee, PAAA (168.7 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='6 · DA, Bank Guarantee, PAAA';
const END=168.9;
const NB='#203a75';                                   // solid navy chip
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.shield='<path d="M32 8l20 7v15c0 13-8 21-20 26-12-5-20-13-20-26V15z"/><path d="M23 31l7 7 12-13"/>';
ICP.mic='<rect x="25" y="8" width="14" height="28" rx="7"/><path d="M16 30a16 16 0 0 0 32 0M32 46v10M22 56h20"/>';
ICP.bank='<path d="M8 24L32 10l24 14zM14 28v20M26 28v20M38 28v20M50 28v20M8 54h48"/>';
ICP.clock='<circle cx="32" cy="32" r="22"/><path d="M32 18v14l10 6"/>';
ICP.truck='<path d="M6 18h30v26H6zM36 26h12l10 10v8H36z"/><circle cx="18" cy="48" r="5"/><circle cx="46" cy="48" r="5"/>';
const POP={sfx:'pop_ui',sfxv:.4};
function buildScenes(){
  // ---------- A. first agreement: DA (0 - 12.4) ----------
  const TA=q('बँक गॅरंटी');
  const a0=q('ते सोसायटी');
  TX(0,a0,W/2,350,'पहिलं Agreement',{size:64,weight:700,align:'center',w:1200,o:{din:.2}});
  TX(q('डी-ए'),a0,W/2,540,G('DA'),{size:230,weight:800,align:'center',w:900,lh:1,o:POP});
  TX(q('डेव्हलपमेंट अॅग्रीमेंट'),a0,W/2,735,'Development Agreement',{size:76,weight:700,align:'center',w:1500});
  TX(a0,TA,96,195,`${G('DA')} · Development Agreement`,{size:64,weight:800,w:1300});
  ICON(q('ते सोसायटी'),TA,560,400,'people',{d:150});
  TX(q('ते सोसायटी'),TA,560,515,'Society',{size:50,weight:700,align:'center',w:400});
  ICON(q('बिल्डर'),TA,1360,400,'builder',{d:150,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(q('बिल्डर'),TA,1360,515,'Builder',{size:50,weight:700,align:'center',w:400});
  LINE(Q('यांच्यात'),Q('होतं')+.35,TA,670,400,1250,400,{col:C.gold,sw:6});
  ICON(q('यांच्यात'),TA,960,400,'pen',{d:96,bg:NB,col:'#fff',o:{z:12}});
  const a1=q('जनरल बॉडीने'),a2=q('पी-एम-सीच्या'),a3=q('तीन महिन्यांत');
  PANEL(a1,TA,400,700,520,180);TX(a1,TA,400,700,`${G('General Body')} ने approve<br>केलेल्या Terms वर`,{size:40,weight:600,align:'center',w:500});
  PANEL(a2,TA,960,700,520,180);TX(a2,TA,960,700,`${G('PMC')} च्या<br>Guidance खाली`,{size:44,weight:600,align:'center',w:500});
  PANEL(a3,TA,1520,700,520,180);TX(a3,TA,1520,700,G('3 महिन्यांत'),{size:68,weight:800,align:'center',w:500,o:POP});
  CHIP(q('आता तो बदललेला'),TA,W/2,880,'आता तो बदललेला आकडा',{size:44,w:900});

  // ---------- B. bank guarantee = safety net (12.4 - 18.6) ----------
  const TB=q('दोन हजार एकोणीसच्या'),TC=q('याचा अर्थ सोपा');
  TX(TA,TC,W/2,195,G('Bank Guarantee'),{size:84,weight:800,align:'center',w:1200,o:POP});
  const b1=q('बिल्डरने काम अर्धवट'),b2=q('तर सोसायटीच्या हातात');
  PANEL(b1,TB,500,580,740,440);
  ICON(b1,TB,500,485,'crane',{d:150,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(b1,TB,500,680,'Builder ने काम अर्धवट सोडलं,',{size:46,weight:700,align:'center',w:720});
  TX(b2,TB,960,580,G('तर'),{size:50,weight:700,align:'center',w:120});
  PANEL(b2,TB,1420,580,740,440);
  ICON(b2,TB,1420,470,'shield',{d:150});
  TX(b2,TB,1420,620,'Society च्या हातात असलेलं',{size:42,weight:600,align:'center',w:720});
  TX(q('सेफ्टी नेट'),TB,1420,715,G('Safety Net'),{size:76,weight:800,align:'center',w:720,o:POP});

  // ---------- C. 2019: 20% fixed  ->  new order: no figure, General Body decides (18.6 - 33.6) ----------
  const c2=q('नव्या आदेशात');
  PANEL(TB,TC,500,580,740,520);
  TX(TB,TC,180,385,'2019 चे Rules',{size:54,weight:800,w:660});
  TX(q('प्रोजेक्टच्या एकूण व्हॅल्यूच्या'),TC,180,470,'Project च्या एकूण Value च्या',{size:40,weight:500,w:680,color:C.mu});
  TX(q('वीस टक्के'),TC,180,610,'20%',{size:170,weight:800,w:660,lh:1,o:POP});
  TX(q('अशी फिक्स होती'),TC,180,765,'अशी Fixed होती',{size:46,weight:600,w:660,color:C.mu});
  LINE(Q('हा आकडाच'),Q('नाही',25)+.3,TC,170,612,560,612,{col:C.bad,sw:12,z:30});       // old figure struck out on "हा आकडाच नाही"
  ICON(c2,TC,960,580,'arrow',{d:90,plain:true,col:C.gold,sw:4});
  PANEL(c2,TC,1420,580,740,520);
  TX(c2,TC,1100,385,G('नवा आदेश'),{size:54,weight:800,w:660});
  TX(q('हा आकडाच नाही'),TC,1100,475,BAD('हा आकडाच नाही'),{size:56,weight:800,w:660});
  TX(q('एकूण कॉस्टच्या'),TC,1100,580,'एकूण Cost च्या किती प्रमाणात,',{size:40,weight:600,w:680});
  TX(q('आणि कोणत्या फॉर्ममध्ये'),TC,1100,650,'आणि कोणत्या Form मध्ये,',{size:40,weight:600,w:680});
  TX(q('हे जनरल बॉडी ठरवते'),TC,1100,760,`हे ${G('General Body')} ठरवते`,{size:54,weight:800,w:680});
  BADGE(q('ठरवते'),TC,1770,340,'tick',64);

  // ---------- D. your voice in the meeting (33.6 - 42.2) ----------
  const TD=q('माझा सल्ला'),d1=q('तुमची गॅरंटी किती मोठी'),d3=q('त्या मीटिंगला'),d4=q('आणि बोला');
  TX(TC,TD,W/2,195,`याचा अर्थ ${G('सोपा')} आहे`,{size:74,weight:800,align:'center',w:1400});
  ICON(d1,TD,300,450,'shield',{d:170});
  TX(d1,TD,440,400,'तुमची Guarantee किती मोठी,',{size:66,weight:800,w:1350});
  TX(q('हे आता तुमच्या'),TD,440,505,`हे आता तुमच्या Meeting मधल्या ${G('आवाजावर')} अवलंबून आहे`,{size:48,weight:600,w:1380});
  PANEL(d3,TD,500,770,740,240);ICON(d3,TD,250,770,'people',{d:120});
  TX(d3,TD,350,770,`त्या Meeting ला<br>${G('हजर राहा')}`,{size:52,weight:700,w:500});
  PANEL(d4,TD,1420,770,740,240);ICON(d4,TD,1170,770,'mic',{d:120,o:POP});
  TX(d4,TD,1270,770,`आणि ${G('बोला')}`,{size:72,weight:800,w:500});

  // ---------- E. four questions (42.2 - 52.6) ----------
  const TE=q('डी-ए मध्ये अजून');
  CHIP(TD,TE,240,195,'माझा सल्ला',{size:40,w:300});
  TX(q('तिथे चार प्रश्न'),TE,430,195,`तिथे ${G('4 प्रश्न')} विचारा`,{size:70,weight:800,w:1000});
  const card=(t,x,y,ic,pop)=>{PANEL(t,TE,x,y,840,230);ICON(t,TE,x-310,y,ic,{d:110,o:pop?POP:{}})};
  const e1=q('गॅरंटी किती अमाउंटची'),e2=q('कोणत्या बँकेची'),e3=q('किती काळासाठी'),e4=q('आणि बिल्डरने डेडलाइन');
  card(e1,510,440,'rupee',1);TX(e1,TE,290,440,`Guarantee किती<br>${G('Amount')} ची?`,{size:50,weight:700,w:620});
  card(e2,1410,440,'bank');TX(e2,TE,1190,440,`कोणत्या ${G('Bank')} ची?`,{size:52,weight:700,w:620});
  card(e3,510,720,'clock');TX(e3,TE,290,720,`${G('किती काळासाठी')}?`,{size:52,weight:700,w:620});
  card(e4,1410,720,'warn');TX(e4,TE,1190,680,'Builder ने Deadline चुकवली,',{size:40,weight:600,w:630});
  TX(q('तर सोसायटी ती कधी'),TE,1190,760,`तर Society ती ${G('कधी')} वापरू शकते?`,{size:40,weight:700,w:630});

  // ---------- F1. what else in the DA: stay during construction + carpet area (52.6 - 67.8) ----------
  const TF1=q('बिल्डरला दिलेले राइट्स'),TF=q('याशिवाय अॅग्रीमेंटमध्ये');
  TX(TE,TF,96,195,`${G('DA')} मध्ये अजून काय हवं?`,{size:72,weight:800,w:1400});
  TX(q('कन्स्ट्रक्शन चालू असताना'),TF1,96,290,'Construction चालू असताना',{size:44,weight:500,w:900,color:C.mu});
  const p1=q('त्याच एरियात'),p2=q('किंवा तुम्हाला मान्य'),p3=q('किंवा ट्रान्झिट कॅम्प');
  PANEL(p1,TF1,360,540,480,380);ICON(p1,TF1,360,440,'home',{d:120,o:POP});
  TX(p1,TF1,360,555,'त्याच एरियात',{size:40,weight:500,align:'center',w:460,color:C.mu});
  TX(q('पर्यायी घर'),TF1,360,635,G('पर्यायी घर'),{size:58,weight:800,align:'center',w:460});
  TX(p2,TF1,660,540,G('किंवा'),{size:36,weight:700,align:'center',w:120});
  PANEL(p2,TF1,960,540,480,380);ICON(p2,TF1,960,440,'rupee',{d:120});
  TX(p2,TF1,960,548,'तुम्हाला मान्य असं',{size:38,weight:500,align:'center',w:460,color:C.mu});
  TX(q('मंथली रेंट'),TF1,960,612,G('Monthly Rent'),{size:50,weight:800,align:'center',w:460});
  TX(q('आणि डिपॉझिट'),TF1,960,678,'आणि Deposit',{size:46,weight:700,align:'center',w:460});
  TX(p3,TF1,1260,540,G('किंवा'),{size:36,weight:700,align:'center',w:120});
  PANEL(p3,TF1,1560,540,480,380);ICON(p3,TF1,1560,440,'bldg',{d:120});
  TX(p3,TF1,1560,615,G('Transit Camp'),{size:54,weight:800,align:'center',w:460});
  const f4=q('आणि नवीन घराचा');
  PANEL(f4,TF1,960,850,1728,150);
  TX(f4,TF1,140,850,`नवीन घराचा ${G('Carpet Area')}`,{size:46,weight:700,w:640});
  TX(q('रेरा अॅक्टच्या'),TF1,745,850,'RERA Act च्या Definition प्रमाणे',{size:42,weight:600,w:660});
  TX(q('क्लिअर लिहिलेला'),TF1,1390,850,'clear लिहिलेला',{size:44,weight:700,w:320});
  BADGE(q('क्लिअर लिहिलेला')+.25,TF1,1772,850,'tick',56);

  // ---------- F2. rights not transferable + dispute clause (67.8 - 79.5) ----------
  const g2=q('आणि डिस्प्यूट झाला');
  PANEL(TF1,TF,500,590,740,500);
  ICON(TF1,TF,790,425,'builder',{d:90,plain:true,col:C.gold,sw:3});
  TX(TF1,TF,180,425,`Builder ला दिलेले ${G('Rights')}`,{size:48,weight:700,w:580});
  TX(q('तो दुसऱ्या कोणाला'),TF,180,535,'तो दुसऱ्या कोणाला Transfer',{size:44,weight:600,w:680});
  TX(q('करू शकत नाही'),TF,180,635,BAD('करू शकत नाही'),{size:64,weight:800,w:600});
  BADGE(q('करू शकत नाही')+.2,TF,780,633,'cross',64);
  TX(q('हेही रूलमध्ये'),TF,180,760,'हेही Rule मध्ये आहे',{size:42,weight:600,w:660,color:C.mu});
  PANEL(g2,TF,1420,590,740,500);
  ICON(g2,TF,1710,425,'scale',{d:90,plain:true,col:C.gold,sw:3});
  TX(g2,TF,1100,425,`${G('Dispute')} झाला,`,{size:56,weight:800,w:560});
  TX(q('तर तो सक्षम'),TF,1100,565,'तर तो सक्षम Court किंवा<br>Authority कडे जाईल,',{size:46,weight:600,w:680});
  TX(q('अशी कंडिशन'),TF,1100,745,`अशी ${G('Condition')}<br>Agreement मध्ये हवी`,{size:44,weight:700,w:680});

  // ---------- G. points to check (79.5 - 95.6) ----------
  const TG=q('दुसरं अॅग्रीमेंट');
  TX(TF,TG,W/2,195,`Agreement मध्ये हे ${G('Points check')} करून घ्या`,{size:64,weight:800,align:'center',w:1750});
  const pt=(t,x,y,w,ic,pop)=>{PANEL(t,TG,x,y,w,190);ICON(t,TG,x-w/2+80,y,ic,{d:88,o:pop?POP:{}})};
  const k1=q('रेंट दरवर्षी'),k2=q('शिफ्टिंगचा खर्च'),k3=q('कॉर्पस फंड'),k4=q('अॅमेनिटीज'),k5=q('आणि उशीर झाला');
  pt(k1,372,400,540,'rupee',1);TX(k1,TG,242,400,`${G('Rent')} दरवर्षी<br>किती वाढणार`,{size:42,weight:700,w:390});
  pt(k2,960,400,540,'truck');TX(k2,TG,830,400,`${G('Shifting')} चा खर्च`,{size:42,weight:700,w:390});
  pt(k3,1548,400,540,'bank');TX(k3,TG,1418,400,G('Corpus Fund'),{size:46,weight:700,w:390});
  pt(k4,510,630,820,'bldg');TX(k4,TG,240,630,`${G('Amenities')} आणि Construction<br>चं ${G('Specification')}`,{size:40,weight:700,w:670});
  pt(k5,1410,630,820,'clock');TX(k5,TG,1140,630,'उशीर झाला,',{size:46,weight:700,w:300});
  TX(q('तर पेनल्टी'),TG,1420,630,`तर ${G('Penalty')}`,{size:54,weight:800,w:380});
  TX(q('हे आकडे प्रत्येक'),TG,W/2,825,'हे आकडे प्रत्येक Project मध्ये वेगळे असतात,',{size:44,weight:600,align:'center',w:1500,color:C.mu});
  TX(q('म्हणून ते लेखी'),TG,W/2,905,`म्हणून ते ${G('लेखी हवेत')}`,{size:60,weight:800,align:'center',w:1200});

  // ---------- H. second agreement: PAAA (95.6 - 112.4) ----------
  const TH=q('फरक एका लाइनमध्ये'),h1=q('हे प्रत्येक मेंबरचं'),h2=q('डी-ए रजिस्टर झाल्यानंतर'),h3=q('आणि दोन्ही अॅग्रीमेंट्स');
  TX(TG,h1,W/2,350,'दुसरं Agreement',{size:64,weight:700,align:'center',w:1200});
  TX(q('पी-ए-ए-ए'),h1,W/2,540,G('PAAA'),{size:230,weight:800,align:'center',w:1200,lh:1,o:POP});
  TX(q('पर्मनंट ऑल्टरनेट'),h1,W/2,735,'Permanent Alternate Accommodation Agreement',{size:60,weight:700,align:'center',w:1750});
  TX(h1,TH,96,195,G('PAAA'),{size:84,weight:800,w:360});
  TX(h1,TH,400,200,'Permanent Alternate Accommodation Agreement',{size:42,weight:500,w:1150,color:C.mu});
  PANEL(h1,TH,500,520,740,280);ICON(h1,TH,240,520,'self',{d:120});
  TX(h1,TH,330,520,`प्रत्येक Member चं<br>${G('स्वतंत्र Agreement')}`,{size:46,weight:700,w:530});
  PANEL(h2,TH,1420,520,740,280);
  TX(h2,TH,1100,460,'DA Register झाल्यानंतर',{size:46,weight:600,w:680});
  TX(q('तीन महिन्यांत',100),TH,1100,570,G('3 महिन्यांत'),{size:76,weight:800,w:680,o:POP});
  TX(h3,TH,650,775,'दोन्ही Agreements',{size:50,weight:700,align:'right',w:600});
  TX(q('रजिस्ट्रेशन अॅक्टखाली'),TH,680,775,`Registration Act खाली ${G('Registered')} हवेत`,{size:50,weight:700,w:1120});
  TX(q('फक्त सही नाही'),TH,W/2-40,890,`फक्त सही ${BAD('नाही')}`,{size:58,weight:800,align:'right',w:700});
  TX(q('रजिस्ट्रेशन',111),TH,W/2+40,890,G('Registration'),{size:66,weight:800,w:520});
  BADGE(q('रजिस्ट्रेशन',111)+.15,TH,W/2+545,888,'tick',64);

  // ---------- I. DA vs PAAA in one line (112.4 - 123.1) ----------
  const TI=q('खर्चाचा एक पॉइंट'),i1=q('डी-ए सांगतो'),i2=q('पी-ए-ए-ए सांगतो');
  TX(TH,TI,W/2,195,`फरक ${G('एका Line मध्ये')}`,{size:76,weight:800,align:'center',w:1400});
  PANEL(i1,TI,500,590,740,540);
  TX(i1,TI,180,400,`${G('DA')} सांगतो`,{size:68,weight:800,w:660,o:POP});
  ICON(q('सोसायटीला काय मिळणार'),TI,500,575,'people',{d:150});
  TX(q('सोसायटीला काय मिळणार'),TI,500,740,'Society ला काय मिळणार',{size:52,weight:700,align:'center',w:720});
  PANEL(i2,TI,1420,590,740,540);
  TX(i2,TI,1100,400,`${G('PAAA')} सांगतो`,{size:68,weight:800,w:560});
  ICON(i2,TI,1700,400,'self',{d:90,plain:true,col:C.gold,sw:3});
  [[q('तुम्हाला',117),G('तुम्हाला,')],[q('तुमच्या नावाने'),'तुमच्या नावाने,'],[q('किती एरियाचं घर'),'किती Area चं घर,'],[q('आणि कोणत्या टर्म्सवर'),'आणि कोणत्या Terms वर']]
    .forEach(([t,h],i)=>TX(t,TI,1100,510+i*85,h,{size:52,weight:700,w:680}));

  // ---------- J. stamp duty (123.1 - 140.2) ----------
  const TJ=q('माझा सल्ला',130),j0=q('मुंबई हायकोर्टाने'),j1=q('डी-ए वर स्टॅम्प ड्युटी'),j2=q('तर बदली घराच्या');
  TX(TI,TJ,96,195,`खर्चाचा ${G('एक Point')}`,{size:72,weight:800,w:1000});
  ICON(j0,TJ,140,305,'scale',{d:84});
  TX(j0,TJ,205,305,'मुंबई High Court ने',{size:46,weight:600,w:520});
  TX(q('दोन हजार तेवीसमध्ये'),TJ,720,305,`${G('2023')} मध्ये सांगितलं`,{size:46,weight:600,w:700});
  PANEL(j1,TJ,500,560,740,300);
  TX(j1,TJ,500,515,`${G('DA')} वर Stamp Duty`,{size:58,weight:800,align:'center',w:720});
  TX(q('भरलेली असेल'),TJ,500,615,'भरलेली असेल,',{size:46,weight:600,align:'center',w:720,color:C.mu});
  TX(j2,TJ,960,560,G('तर'),{size:50,weight:700,align:'center',w:120});
  PANEL(j2,TJ,1420,560,740,300);
  TX(j2,TJ,1100,460,'बदली घराच्या PAAA वर',{size:44,weight:600,w:680});
  TX(q('फक्त शंभर रुपये'),TJ,1100,565,`फक्त ${G('₹100')}`,{size:96,weight:800,w:680,lh:1,o:POP});
  TX(q('स्टॅम्प ड्युटी',131),TJ,1100,665,'Stamp Duty',{size:44,weight:600,w:680,color:C.mu});
  TX(q('पण तुम्ही पैसे देऊन'),TJ,W/2,800,`पण तुम्ही पैसे देऊन ${G('Extra Area')} विकत घेतला,`,{size:50,weight:600,align:'center',w:1700});
  TX(q('तर त्या खरेदीवर'),TJ,W/2,888,`तर त्या खरेदीवर ${G('वेगळी Duty')} लागते`,{size:58,weight:800,align:'center',w:1700});

  // ---------- K. advice: limited POA + show the lawyer (140.2 - 150.6) ----------
  const TK=q('आणि हे लक्षात ठेवा'),ka=q('बिल्डरला पॉवर ऑफ'),kb=q('सही करण्याआधी');
  CHIP(TJ,TK,W/2,195,'माझा सल्ला',{size:48,w:600});
  PANEL(ka,TK,500,590,740,520);ICON(ka,TK,235,410,'key',{d:100,o:POP});
  TX(ka,TK,180,560,`Builder ला<br>${G('Power of Attorney')}<br>द्यावी लागली,`,{size:50,weight:700,w:680});
  TX(q('तर ती फक्त'),TK,180,755,`तर ती फक्त या Project च्या<br>कामापुरती ${G('Limited')} ठेवा`,{size:48,weight:700,w:680});
  PANEL(kb,TK,1420,590,740,520);ICON(kb,TK,1155,410,'pen',{d:100});
  TX(kb,TK,1100,540,'सही करण्याआधी',{size:50,weight:600,w:680,color:C.mu});
  TX(q('दोन्ही अॅग्रीमेंट्स',147),TK,1100,640,'दोन्ही Agreements',{size:60,weight:800,w:680});
  TX(q('तुमच्या वकिलाला'),TK,1100,740,`तुमच्या ${G('वकिलाला')} दाखवा`,{size:60,weight:800,w:680});

  // ---------- L. remember: only the registered agreement protects (150.6 - 161.1) ----------
  const TL=q('अॅग्रीमेंट्स रजिस्टर झाले');
  TX(TK,TL,W/2,195,`हे ${G('लक्षात ठेवा')}`,{size:76,weight:800,align:'center',w:1400});
  [['ब्रोशर नाही','Brochure'],['जाहिरात नाही','जाहिरात'],['तोंडी प्रॉमिस नाही','तोंडी Promise']].forEach(([ph,nm],i)=>{const x=400+i*560,t=q(ph);
    PANEL(t,TL,x,390,520,150);TX(t,TL,x,390,`${nm} ${BAD('नाही')}`,{size:50,weight:700,align:'center',w:510});
    BADGE(t+.2,TL,x+235,320,'cross',56)});
  [['सही झालेलं','सही झालेलं,'],['रजिस्टर्ड अॅग्रीमेंट','Registered Agreement,'],['आणि त्याची शेड्यूल्स','आणि त्याची Schedules']].forEach(([ph,nm],i)=>{const x=400+i*560,t=q(ph);
    PANEL(t,TL,x,630,520,150);TX(t,TL,x,630,nm,{size:42,weight:700,align:'center',w:510});
    BADGE(t+.2,TL,x+235,560,'tick',56)});
  TX(q('हेच तुमचं खरं'),TL,W/2,850,`हेच तुमचं ${G('खरं Protection')}`,{size:84,weight:800,align:'center',w:1700});

  // ---------- M. next: vacate next month? (161.1 - end) ----------
  TX(TL,END,W/2-40,230,'Agreements Register झाले',{size:50,weight:600,align:'center',w:900,color:C.mu});
  BADGE(q('रजिस्टर झाले',161),END,W/2+340,228,'tick',56);
  const m1=q('आता बिल्डर म्हणतो');
  ICON(m1,END,690,380,'builder',{d:100,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(m1,END,770,380,'आता Builder म्हणतो,',{size:52,weight:700,w:700});
  TX(q('पुढच्या महिन्यात'),END,W/2,525,'“पुढच्या महिन्यात घर रिकामं करा”',{size:76,weight:800,align:'center',w:1750});
  TX(q('कराल'),END,W/2,695,G('कराल?'),{size:130,weight:800,align:'center',w:900,lh:1,o:POP});
  CHIP(q('सुरुवातीला सांगितलेला'),END,W/2-110,880,'सुरुवातीला सांगितलेला Rule,',{size:44,w:900});
  TX(q('आता',167.5),END,W/2+290,880,G('आता.'),{size:64,weight:800,w:300});
}
