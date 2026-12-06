// Ch 4 · PMC आणि Project Report (125.7 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='4 · PMC आणि Project Report';
const END=125.9;
const NB='#203a75';                                   // solid navy chip
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.arch='<circle cx="32" cy="13" r="4"/><path d="M30 17L16 54M34 17l14 37M21 40h22M32 4v5"/>';   // drafting compass = Architect
function buildScenes(){
  // ---------- A. recall (0 - 4.2) ----------
  const TA=q('मीटिंग बोलवण्याआधीच');
  TX(0,TA,W/2,380,'आठवतंय?',{size:54,weight:500,align:'center',w:1200,color:C.mu,o:{din:.2}});
  TX(q('पहिल्या मीटिंगआधी'),TA,W/2,500,'पहिल्या Meeting आधी',{size:76,weight:800,align:'center',w:1700});
  TX(q('कमिटीचं एक काम'),TA,W/2,640,`Committee चं ${G('एक काम')} बाकी होतं`,{size:76,weight:800,align:'center',w:1700});

  // ---------- B. three quotations, who qualifies (4.2 - 18.2) ----------
  const TB=q('पहिल्या मीटिंगमध्ये मेंबर्स');
  TX(TA,TB,96,195,'Meeting बोलवण्याआधीच',{size:68,weight:800,w:1000});
  CHIP(q('किमान तीन'),TB,1210,195,'किमान 3',{size:50,w:400,o:{sfx:'pop_ui',sfxv:.4}});
  const b1=q('आर्किटेक्ट'),b2=q('किंवा पी-एम-सी');
  PANEL(b1,TB,500,530,740,440);
  ICON(b1,TB,240,400,'arch',{d:110});
  TX(b1,TB,330,400,'Architect',{size:66,weight:800,w:520});
  TX(b2,TB,960,530,G('किंवा'),{size:46,weight:700,align:'center',w:140});
  PANEL(b2,TB,1420,530,740,440);
  ICON(b2,TB,1160,400,'pmc',{d:110});
  TX(q('पी-एम-सी'),TB,1250,400,G('PMC'),{size:76,weight:800,w:400});
  TX(q('प्रोजेक्ट मॅनेजमेंट'),TB,1100,530,'Project Management Consultant',{size:40,weight:500,w:700,color:C.mu});
  [0,1,2].forEach(i=>ICON(q('यांच्याकडून')+i*.22,TB,600+i*90,865,'doc',{d:72,plain:true,col:C.gold,sw:3}));
  TX(q('कोटेशन्स'),TB,870,865,`${G('Quotations')} मागवायची`,{size:58,weight:800,w:800});
  TX(q('कौन्सिल ऑफ'),TB,180,540,'Council of Architecture कडे',{size:40,weight:500,w:640});
  TX(q('रजिस्टर्ड'),TB,180,610,G('Registered'),{size:54,weight:800,w:400});
  BADGE(q('रजिस्टर्ड')+.25,TB,540,608,'tick',56);
  TX(q('आणि सरकार'),TB,180,690,'सरकार किंवा महापालिकेच्या Panel वर',{size:38,weight:600,w:680});
  BADGE(q('पॅनलवर हवा'),TB,820,360,'tick',64);

  // ---------- C. select, appointment letter, agreement (18.2 - 30.0) ----------
  const TC=q('पी-एम-सीचं पहिलं'),c2=q('मीटिंगनंतर'),c3=q('आणि जनरल बॉडीने');
  PANEL(TB,TC,350,545,560,640);
  TX(TB,TC,350,290,'पहिल्या Meeting मध्ये',{size:42,weight:500,align:'center',w:520,color:C.mu});
  [-1,0,1].forEach(k=>ICON(q('त्यातल्या'),TC,350+k*150,450,k?'pmc':'arch',{d:112,bg:'rgba(255,255,255,.14)',col:'#fff'}));
  ICON(q('एकाला'),TC,350,450,'arch',{d:112,o:{z:12,sfx:'pop_ui',sfxv:.4}});
  BADGE(q('सिलेक्ट'),TC,400,395,'tick',54);
  TX(q('मेंबर्स'),TC,350,625,'Members',{size:60,weight:800,align:'center',w:520});
  TX(q('एकाला'),TC,350,715,`एकाला ${G('Select')} करतात`,{size:44,weight:600,align:'center',w:520});
  PANEL(c2,TC,960,545,560,640);
  TX(c2,TC,960,290,'Meeting नंतर',{size:42,weight:500,align:'center',w:520,color:C.mu});
  TX(q('तीस दिवसांत'),TC,960,390,G('30 दिवसांत'),{size:84,weight:800,align:'center',w:540,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('सेक्रेटरीने'),TC,960,500,'Secretary ने',{size:46,weight:600,align:'center',w:520});
  ICON(q('अपॉइंटमेंट लेटर'),TC,960,630,'doc',{d:120});
  TX(q('अपॉइंटमेंट लेटर'),TC,960,765,'Appointment Letter',{size:48,weight:800,align:'center',w:540});
  PANEL(c3,TC,1570,545,560,640);
  TX(q('जनरल बॉडीने'),TC,1570,290,'General Body ने',{size:42,weight:500,align:'center',w:520,color:C.mu});
  TX(q('अप्रूव्ह केलेल्या'),TC,1570,390,'Approve केलेल्या',{size:46,weight:600,align:'center',w:520});
  TX(q('टर्म्सवर'),TC,1570,460,'Terms वर',{size:46,weight:600,align:'center',w:520});
  ICON(q('लेखी अॅग्रीमेंट'),TC,1570,610,'pen',{d:130});
  TX(q('लेखी अॅग्रीमेंट'),TC,1570,760,G('लेखी Agreement'),{size:56,weight:800,align:'center',w:540});

  // ---------- D. PMC's first job: six outputs in two months (30.0 - 52.4) ----------
  const TD=q('रिपोर्ट आल्यावर');
  TX(TC,TD,96,195,`PMC चं ${G('पहिलं काम')} काय?`,{size:72,weight:800,w:1400});
  const top={size:38,weight:600,w:540},big={size:54,weight:800,w:430},sm={size:38,weight:500,w:430,color:C.mu};
  const card=(i,t,ic,rows)=>{const x=350+(i%3)*610,y=400+Math.floor(i/3)*270;
    PANEL(t,TD,x,y,580,250);ICON(t,TD,x+215,y+45,ic,{d:88,o:i===0?{sfx:'pop_ui',sfxv:.4}:{}});
    rows.forEach(([ph,html,st],k)=>k===0?TX(q(ph),TD,x-255,y-68,html,top):TX(q(ph),TD,x-255,y+12+(k-1)*66,html,st))};
  card(0,q('बिल्डिंग आणि जमिनीचा'),'bldg',[['बिल्डिंग आणि जमिनीचा','Building आणि जमिनीचा'],['सर्व्हे',G('Survey'),big]]);
  card(1,q('जमिनीचं कन्व्हेयन्स'),'doc',[['जमिनीचं कन्व्हेयन्स','जमिनीचं'],['कन्व्हेयन्स',G('Conveyance'),big],['झालं आहे का','झालं आहे का? · माहिती',sm]]);
  card(2,q('जमिनीवर किती'),'plot',[['जमिनीवर किती','जमिनीवर किती'],['एफ-एस-आय',G('FSI आणि TDR'),big],['याचं कॅल्क्युलेशन','Calculation',sm]]);
  card(3,q('मग मेंबर्सच्या'),'report',[['मेंबर्सच्या सूचना','Members च्या सूचना घेऊन'],['प्रोजेक्ट रिपोर्ट',G('Project Report'),big]]);
  card(4,q('वेगवेगळ्या स्कीम्समध्ये'),'scale',[['वेगवेगळ्या स्कीम्समध्ये','वेगवेगळ्या Schemes'],['किती फायदा','किती फायदा मिळतो',sm],['याचं कंपॅरिझन',G('Comparison'),big]]);
  card(5,q('आणि प्रत्येक स्कीमचा'),'doc',[['प्रत्येक स्कीमचा','प्रत्येक Scheme चा'],['वेगळा रिपोर्ट',G('वेगळा Report'),big]]);
  TX(q('हे सगळं'),TD,1010,880,'हे सगळं Appointment पासून',{size:52,weight:600,align:'right',w:900});
  TX(q('दोन महिन्यांत'),TD,1040,878,G('2 महिन्यांत'),{size:72,weight:800,w:700,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- E. after the report: meeting, copy, suggestions, approval (52.4 - 68.4) ----------
  const TE=q('म्हणजे रिपोर्ट वाचण्याचा'),e2=q('रिपोर्टची कॉपी'),e3=q('आणि तुमच्या सूचना');
  TX(TD,TE,96,195,'Report आल्यावर',{size:72,weight:800,w:1200});
  PANEL(TD,TE,350,490,560,380);
  TX(q('तीस दिवसांत',TD),TE,350,390,G('30 दिवसांत'),{size:80,weight:800,align:'center',w:540,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('कमिटीची मीटिंग'),TE,350,490,'Committee ची Meeting',{size:46,weight:700,align:'center',w:540});
  TX(q('त्याची नोटीस'),TE,350,592,'Notice Board वर लागते',{size:38,weight:500,align:'center',w:540,color:C.mu});
  PANEL(e2,TE,960,490,560,380);
  ICON(e2,TE,760,390,'report',{d:80,plain:true,col:C.gold,sw:3});
  TX(e2,TE,820,392,'Report ची Copy',{size:50,weight:800,w:420});
  TX(q('सोसायटीच्या ऑफिसमध्ये'),TE,960,492,'Society च्या Office मध्ये',{size:42,weight:600,align:'center',w:540});
  TX(q('मेंबर्सना बघण्यासाठी'),TE,960,592,'Members ना बघण्यासाठी',{size:38,weight:500,align:'center',w:540,color:C.mu});
  PANEL(e3,TE,1570,490,560,380);
  TX(q('तुमच्या सूचना'),TE,1570,372,'तुमच्या सूचना',{size:50,weight:800,align:'center',w:540});
  TX(q('मीटिंगच्या'),TE,1570,445,'Meeting च्या',{size:40,weight:500,align:'center',w:540,color:C.mu});
  TX(q('सात दिवस'),TE,1570,525,G('7 दिवस आधी'),{size:72,weight:800,align:'center',w:540,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('त्या पी-एम-सीकडे'),TE,1570,615,'PMC कडे जातात',{size:40,weight:600,align:'center',w:540});
  TX(q('आणि त्यानंतरच'),TE,W/2,810,`त्यानंतरच Report ${G('Approve')} होतो`,{size:66,weight:800,align:'center',w:1500});
  BADGE(q('अप्रूव्ह होतो'),TE,W/2+540,808,'tick',66);

  // ---------- F. your right (68.4 - 72.3) ----------
  const TF=q('या रिपोर्टमध्ये');
  TX(TE,TF,W/2,370,'Report वाचण्याचा',{size:72,weight:700,align:'center',w:1600});
  TX(q('आणि त्यावर बोलण्याचा'),TF,W/2,490,'आणि त्यावर बोलण्याचा',{size:72,weight:700,align:'center',w:1600});
  TX(q('तुम्हाला हक्क'),TF,W/2,670,G('तुम्हाला हक्क आहे'),{size:110,weight:800,align:'center',w:1700,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- G. four things to check (72.3 - 80.6) ----------
  const TG=q('नवी मुंबईचं उदाहरण');
  TX(TF,TG,W/2,175,'या Report मध्ये',{size:46,weight:500,align:'center',w:1200,color:C.mu});
  TX(q('चार गोष्टी'),TG,W/2,275,`${G('4 गोष्टी')} नीट बघा`,{size:84,weight:800,align:'center',w:1400});
  [['जमीन','plot','जमीन'],['किती कन्स्ट्रक्शन','crane','किती Construction<br>शक्य आहे'],['प्रत्येक मेंबरला','home','प्रत्येक Member ला<br>काय मिळणार'],['आणि फायनान्शियल','rupee','Financial<br>गणित']].forEach(([ph,ic,nm],i)=>{const x=330+i*420,t=q(ph,TF);
    PANEL(t,TG,x,630,380,440);ICON(t,TG,x,540,ic,{d:150,o:i===0?{sfx:'pop_ui',sfxv:.4}:{}});
    TX(t,TG,x,735,nm,{size:42,weight:700,align:'center',w:370})});

  // ---------- H. Navi Mumbai example (80.6 - 95.9) ----------
  const TH=q('आणि एक ऑप्शन'),h1=q('प्रत्येक घराला'),h2=q('आणि किमान तीनशे');
  ICON(TG,TH,W/2-430,188,'pin',{d:84});
  TX(TG,TH,W/2+40,190,`${G('नवी मुंबई')}चं उदाहरण`,{size:74,weight:800,align:'center',w:900});
  CHIP(q('यू-डी-सी-पी-आर'),TH,W/2,295,'UDCPR नुसार',{size:34,bg:NB,col:'#fff'});
  TX(q('सिडकोच्या जुन्या'),TH,W/2,385,'CIDCO च्या जुन्या Building मध्ये',{size:50,weight:700,align:'center',w:1400});
  PANEL(h1,TH,500,615,740,340);
  TX(h1,TH,180,505,'प्रत्येक घराला',{size:46,weight:700,w:680});
  TX(q('सध्याच्या कार्पेट'),TH,180,575,'सध्याच्या Carpet Area पेक्षा',{size:40,weight:500,w:680,color:C.mu});
  TX(q('पस्तीस टक्के'),TH,180,690,`${G('35%')} जास्त`,{size:96,weight:800,w:680,o:{sfx:'pop_ui',sfxv:.4}});
  TX(h2,TH,960,615,G('आणि'),{size:46,weight:700,align:'center',w:140});
  PANEL(h2,TH,1420,615,740,340);
  TX(q('किमान तीनशे'),TH,1100,520,'किमान',{size:50,weight:700,w:680});
  TX(q('तीनशे'),TH,1100,665,`${G('300')} Square Feet`,{size:84,weight:800,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  const hd=q('याचं डिटेल गणित');
  TX(q('मोठ्या प्लॉटवर'),hd,W/2,880,`मोठ्या Plot वर अजून ${G('थोडं जास्त')}`,{size:54,weight:700,align:'center',w:1500});
  CHIP(hd,TH,W/2,880,'Detail गणित · पुढच्या व्हिडिओत',{size:40,bg:NB,col:'#fff',w:1100});

  // ---------- I. self redevelopment option (95.9 - 104.3) ----------
  const TI=q('पण फिजिबिलिटी'),i1=q('बिल्डरऐवजी'),i2=q('सोसायटी स्वतःही');
  CHIP(TH,TI,W/2,190,'एक Option लक्षात ठेवा',{size:42,w:900});
  ICON(i1,TI,520,400,'builder',{d:180,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(i1,TI,520,550,'Builder ऐवजी',{size:68,weight:700,align:'center',w:760,color:C.mu});
  ICON(i2,TI,1400,400,'self',{d:180,o:{sfx:'pop_ui',sfxv:.4}});
  TX(i2,TI,1400,550,`Society ${G('स्वतःही')}`,{size:76,weight:800,align:'center',w:800});
  TX(q('रीडेव्हलपमेंट करू शकते'),TI,1400,645,'Redevelopment करू शकते',{size:46,weight:600,align:'center',w:800});
  TX(q('नवा रूल'),TI,W/2,840,`नवा Rule ${G('Self Redevelopment')} लाही लागू`,{size:60,weight:800,align:'center',w:1600});
  BADGE(q('लागू आहे'),TI,W/2+640,838,'tick',64);

  // ---------- J. two cautions + what to check in the agreement (104.3 - 118.8) ----------
  const TJ=q('रिपोर्ट तयार'),j2=q('आणि पी-एम-सी सोसायटीचा');
  PANEL(TI,TJ,500,440,740,400);
  ICON(TI,TJ,210,320,'report',{d:84,plain:true,col:C.gold,sw:3});
  TX(TI,TJ,275,322,'Feasibility Report',{size:50,weight:800,w:520});
  TX(q('म्हणजे गॅरंटी'),TJ,180,440,`म्हणजे Guarantee ${BAD('नाही')}`,{size:60,weight:800,w:660});
  BADGE(q('गॅरंटी नाही')+.3,TJ,822,300,'cross',58);
  TX(q('तो एक अंदाज'),TJ,180,555,`तो एक ${G('अंदाज')} आहे`,{size:50,weight:600,w:660});
  PANEL(j2,TJ,1420,440,740,400);
  ICON(j2,TJ,1140,320,'pmc',{d:92});
  TX(q('पी-एम-सी सोसायटीचा'),TJ,1210,322,G('PMC'),{size:72,weight:800,w:400});
  TX(q('सोसायटीचा माणूस'),TJ,1100,440,'Society चा माणूस हवा',{size:54,weight:800,w:660});
  TX(q('बिल्डरचा नाही'),TJ,1100,555,`Builder चा ${BAD('नाही')}`,{size:54,weight:800,w:660});
  BADGE(q('बिल्डरचा नाही')+.25,TJ,1720,300,'cross',62);
  CHIP(q('त्याची अपॉइंटमेंट'),TJ,560,735,'Appointment',{size:40,bg:NB,col:'#fff',w:400,o:{sfx:'pop_ui',sfxv:.4}});
  CHIP(q('फी आणि जबाबदारी'),TJ,960,735,'Fee',{size:40,bg:NB,col:'#fff',w:300});
  CHIP(q('जबाबदारी'),TJ,1330,735,'जबाबदारी',{size:40,bg:NB,col:'#fff',w:400});
  TX(q('सोसायटीसोबतच्या'),TJ,1110,845,'Society सोबतच्या Agreement मध्ये',{size:50,weight:600,align:'right',w:1000});
  TX(q('क्लिअर आहे का'),TJ,1140,845,G('Clear आहे का?'),{size:56,weight:800,w:600});
  CHIP(q('हे चेक करून'),TJ,W/2,925,'Check करून घ्या',{size:34,w:600});

  // ---------- K. next: builder + tender condition (118.8 - end) ----------
  const kq=q('आणि टेंडरमध्ये');
  ICON(TJ,kq,560,440,'report',{d:170});
  TX(TJ,kq,560,600,'Report तयार',{size:72,weight:800,align:'center',w:700});
  BADGE(q('तयार'),kq,640,365,'tick',64);
  ICON(q('आता बिल्डर'),kq,1360,440,'builder',{d:170,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(q('आता बिल्डर'),kq,1360,600,`आता ${G('Builder')}`,{size:72,weight:800,align:'center',w:700});
  CHIP(kq,END,W/2,290,'Tender मध्ये',{size:46,w:800});
  TX(q('नव्या रूलची'),END,W/2,480,`नव्या Rule ची ${G('एक Condition')}`,{size:92,weight:800,align:'center',w:1750,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('जी अनेकांना'),END,W/2,670,`जी अनेकांना ${BAD('माहीतच नाही')}`,{size:70,weight:800,align:'center',w:1750});
}
