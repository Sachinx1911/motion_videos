// Ch 7 · परवानग्या आणि घर कधी रिकामं करायचं (89.6 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='7 · घर कधी रिकामं करायचं?';
const END=89.83;
const NB='#203a75';                                   // solid navy chip
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.say='<path d="M10 12h44v30H28l-12 10V42h-6z"/><path d="M20 23h24M20 31h16"/>';
ICP.cam='<rect x="8" y="20" width="48" height="32" rx="5"/><path d="M22 20l4-8h12l4 8"/><circle cx="32" cy="36" r="9"/>';
ICP.meter='<path d="M10 44a22 22 0 0 1 44 0z"/><path d="M32 44l10-14"/><path d="M6 52h52"/>';
ICP.truck='<path d="M6 18h30v26H6zM36 26h12l10 10v8H36z"/><circle cx="18" cy="48" r="5"/><circle cx="46" cy="48" r="5"/>';
// one line of text whose parts appear one after another, each on its own spoken word (the hidden parts keep the layout fixed)
function SEQ(t1,x,y,parts,o={}){parts.forEach(([t0,h,oo],i)=>TX(t0,t1,x,y,parts.map((p,j)=>j===i?p[1]:`<span style="visibility:hidden">${p[1]}</span>`).join(''),Object.assign({},o,{o:oo||{}})))}
function buildScenes(){
  // ---------- A. this is the rule (0 - 4.2) ----------
  const TA=q('रीडेव्हलपमेंटचे सगळे');
  ICON(0,TA,W/2,300,'rules',{d:170,o:{din:.2}});
  TX(0,TA,W/2,500,`हा तो ${G('Rule')}`,{size:130,weight:800,align:'center',w:1400,o:{din:.2}});
  TX(q('नव्या आदेशात'),TA,W/2,665,'नव्या आदेशात clear लिहिलं आहे',{size:60,weight:600,align:'center',w:1500});

  // ---------- B. THE rule: two conditions, both ticked, only then vacate (4.2 - 16.5) ----------
  const TB=q('नवी मुंबईत हे'),b2=q('तुमचा स्वतःचा');
  PANEL(TA,TB,500,370,740,400);
  TX(TA,TB,180,255,'Redevelopment चे',{size:40,weight:500,w:560,color:C.mu});
  ICON(TA,TB,770,265,'rules',{d:96,plain:true,col:C.gold,sw:3});
  TX(q('सगळे लीगल'),TB,180,370,`सगळे ${G('Legal Approvals')}`,{size:60,weight:800,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('मिळाल्यानंतरच'),TB,180,485,'मिळाल्यानंतरच',{size:46,weight:600,w:700});
  BADGE(q('मिळाल्यानंतरच'),TB,860,180,'tick',68);
  TX(q('आणि तुमचा'),TB,960,370,G('आणि'),{size:46,weight:700,align:'center',w:120});
  PANEL(b2,TB,1420,370,740,400);
  TX(b2,TB,1100,255,'तुमचा स्वतःचा',{size:40,weight:500,w:560,color:C.mu});
  ICON(b2,TB,1690,265,'pen',{d:96,plain:true,col:C.gold,sw:3});
  TX(q('पी-ए-ए-ए'),TB,1100,370,G('PAAA'),{size:104,weight:800,w:600});
  TX(q('रजिस्टर झाल्यानंतरच'),TB,1100,485,'Register झाल्यानंतरच',{size:46,weight:600,w:700});
  BADGE(q('झाल्यानंतरच'),TB,1780,180,'tick',68);
  ICON(q('घर रिकामं'),TB,390,735,'home',{d:150,o:{sfx:'pop_ui',sfxv:.4}});
  SEQ(TB,500,735,[[q('मेंबर्सनी'),'Members नी '],[q('घर रिकामं'),`${G('घर रिकामं')} करायचं`]],{size:88,weight:800,w:1300});
  SEQ(TB,W/2,890,[[q('दोन्ही कंडिशन्स'),`${G('दोन्ही')} Conditions. `],[q('एक नाही'),`एक ${BAD('नाही')}, `],[q('दोन्ही',Q('एक नाही')),G('दोन्ही.')]],{size:60,weight:700,align:'center',w:1700});

  // ---------- C. Navi Mumbai: CIDCO + NMMC, plans before the General Body (16.5 - 29.3) ----------
  const TC=q('म्हणून कोणी'),cn=q('एन-एम-एम-सीकडून'),cm=q('आणि महापालिकेने'),cg=q('जनरल बॉडीसमोर');
  ICON(TB,TC,W/2-470,188,'pin',{d:84});
  TX(TB,TC,W/2+40,190,`${G('नवी मुंबईत')} हे Approvals`,{size:72,weight:800,align:'center',w:1000});
  PANEL(q('सिडको'),TC,640,365,480,170);
  TX(q('सिडको'),TC,640,367,'CIDCO',{size:84,weight:800,align:'center',w:460,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('आणि एन-एम-एम-सीकडून'),TC,960,365,G('आणि'),{size:46,weight:700,align:'center',w:120});
  PANEL(cn,TC,1280,365,480,170);
  TX(cn,TC,1280,367,'NMMC',{size:84,weight:800,align:'center',w:460});
  TX(q('येतात'),TC,W/2,492,'कडून येतात',{size:40,weight:500,align:'center',w:600,color:C.mu});
  PANEL(cm,TC,500,665,740,230);
  ICON(cm,TC,225,665,'doc',{d:100,plain:true,col:C.gold,sw:3});
  TX(cm,TC,310,622,'महापालिकेने',{size:40,weight:500,w:540,color:C.mu});
  TX(q('अप्रूव्ह केलेले'),TC,310,702,`Approve केलेले ${G('Plans')}`,{size:46,weight:800,w:570});
  ICON(cg,TC,960,665,'arrow',{d:84,plain:true,col:C.gold,sw:3.4});
  PANEL(cg,TC,1420,665,740,230);
  ICON(cg,TC,1145,665,'people',{d:100,plain:true,col:C.gold,sw:3});
  TX(cg,TC,1230,622,'General Body समोर ठेवणं',{size:42,weight:600,w:560});
  TX(q('मँडेटरी'),TC,1230,702,G('Mandatory'),{size:62,weight:800,w:540,o:{sfx:'pop_ui',sfxv:.4}});
  SEQ(TC,W/2,880,[[q('कॉपी हवी'),'Copy हवी असेल, '],[q('तर सोसायटीकडे'),`तर Society कडे ${G('लेखी Application')} करा`]],{size:52,weight:700,align:'center',w:1700});

  // ---------- D1. "vacate first, approvals later": do not believe it (29.3 - 37.4) ----------
  const TD1=q('आणि ज्यांच्या ताब्यात'),d1=q('आधी घर खाली');
  ICON(TC,TD1,W/2-290,190,'say',{d:88});
  TX(TC,TD1,W/2+50,192,'कोणी म्हणालं,',{size:64,weight:800,align:'center',w:700});
  PANEL(d1,TD1,W/2,410,1300,270);
  TX(d1,TD1,W/2,358,'“आधी घर खाली करा,',{size:70,weight:700,align:'center',w:1200});
  TX(q('अप्रूव्हल्स नंतर'),TD1,W/2,458,'Approvals नंतर येतील”',{size:70,weight:700,align:'center',w:1200});
  TX(q('तर विश्वास'),TD1,W/2+50,645,`विश्वास ठेवू ${BAD('नका')}`,{size:92,weight:800,align:'center',w:1200});
  BADGE(q('ठेवू नका'),TD1,W/2-390,642,'cross',76);
  TX(q('हा आता फक्त'),TD1,W/2,790,`हा आता फक्त सल्ला ${BAD('नाही')}`,{size:54,weight:600,align:'center',w:1400});
  TX(q('हा रूल आहे'),TD1,W/2,885,`हा ${G('Rule')} आहे`,{size:88,weight:800,align:'center',w:1200,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- D2. rights of those in possession are not affected (37.4 - 43.1) ----------
  const TD=q('घर सोडताना काय');
  ICON(TD1,TD,W/2,310,'key',{d:180});
  TX(TD1,TD,W/2,490,'ज्यांच्या ताब्यात Flats आहेत,',{size:62,weight:600,align:'center',w:1600});
  TX(q('त्यांचे हक्क'),TD,W/2-40,635,`त्यांचे ${G('हक्क')} बाधित होत नाहीत`,{size:86,weight:800,align:'center',w:1500});
  BADGE(q('बाधित होत नाहीत'),TD,W/2+610,632,'tick',72);
  CHIP(q('असंही आदेश'),TD,W/2,810,'असंही आदेश सांगतो',{size:40,bg:NB,col:'#fff',w:900});

  // ---------- E1. what do you get when you leave (43.1 - 51.5) ----------
  const TE1=q('शिफ्टिंगचा खर्च'),e2=q('मान्य रेंट'),e3=q('ट्रान्झिट');
  TX(TD,TE1,W/2,190,`घर सोडताना ${G('काय मिळणार?')}`,{size:74,weight:800,align:'center',w:1600});
  PANEL(q('पर्यायी घर'),TE1,360,460,460,340);
  ICON(q('पर्यायी घर'),TE1,360,400,'home',{d:130,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('पर्यायी घर'),TE1,360,550,'पर्यायी घर',{size:56,weight:800,align:'center',w:440});
  TX(q('किंवा मान्य'),TE1,660,460,G('किंवा'),{size:40,weight:700,align:'center',w:140});
  PANEL(e2,TE1,960,460,460,340);
  ICON(e2,TE1,960,380,'rupee',{d:120});
  TX(e2,TE1,960,505,'मान्य Rent',{size:50,weight:800,align:'center',w:440});
  TX(q('आणि डिपॉझिट'),TE1,960,572,'आणि Deposit',{size:50,weight:800,align:'center',w:440});
  TX(q('किंवा ट्रान्झिट'),TE1,1260,460,G('किंवा'),{size:40,weight:700,align:'center',w:140});
  PANEL(e3,TE1,1560,460,460,340);
  ICON(e3,TE1,1560,400,'bldg',{d:130});
  TX(e3,TE1,1560,550,'Transit',{size:56,weight:800,align:'center',w:440});
  ICON(q('हे डी-ए'),TE1,470,800,'pen',{d:120});
  TX(q('हे डी-ए'),TE1,570,802,`हे ${G('DA')} मध्ये आधीच Fix हवं`,{size:78,weight:800,w:1250,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- E2. four checks: shifting cost, rent start date, rent agreement, receipts (51.5 - 62.8) ----------
  const TE=q('माझा सल्ला');
  [['truck',q('शिफ्टिंगचा खर्च'),`${G('Shifting चा खर्च')} कोण देणार,`,q('हेही अॅग्रीमेंटमध्ये'),'हेही Agreement मध्ये check करा'],
   ['cal',q('रेंट नेमकं'),`Rent नेमकं ${G('कोणत्या तारखेपासून')} सुरू होणार,`,q('हेही बघा'),'हेही बघा'],
   ['pen',q('रेंट अॅग्रीमेंट'),G('Rent Agreement'),q('तुमच्या नावावर'),'तुमच्या नावावर करा'],
   ['report',q('आणि प्रत्येक'),`प्रत्येक Rent ची ${G('Receipt')}`,q('जपून ठेवा'),'जपून ठेवा']].forEach(([ic,t,main,ts,sub],i)=>{const y=218+i*195;
    ICON(t,TE,400,y+33,ic,{d:120,o:i===0?{sfx:'pop_ui',sfxv:.4}:{}});
    TX(t,TE,510,y,main,{size:58,weight:800,w:1380});
    TX(ts,TE,510,y+70,sub,{size:44,weight:500,w:1380,color:C.mu})});

  // ---------- F. my advice: before handing over the keys (62.8 - 74.4) ----------
  const TF=q('काही मेंबर्स'),f0=q('चाव्या देण्याआधी');
  CHIP(TE,TF,W/2,185,'माझा सल्ला',{size:44,w:800});
  ICON(f0,TF,310,500,'key',{d:210,o:{sfx:'pop_ui',sfxv:.4}});
  TX(f0,TF,310,680,`${G('चाव्या')} देण्याआधी`,{size:58,weight:800,align:'center',w:520});
  PANEL(q('फ्लॅटचे फोटो'),TF,1190,580,1260,640);
  const FX=720,FI=640,FY=[355,505,655,805],fo={size:44,weight:700,w:1090};
  ICON(q('फ्लॅटचे फोटो'),TF,FI,FY[0],'cam',{d:76,plain:true,col:C.gold,sw:3});
  SEQ(TF,FX,FY[0],[[q('फ्लॅटचे फोटो'),`Flat चे ${G('Photo')} `],[q('आणि व्हिडिओ'),`आणि ${G('Video')} काढा`]],fo);
  ICON(q('लाईट आणि'),TF,FI,FY[1],'meter',{d:76,plain:true,col:C.gold,sw:3});
  SEQ(TF,FX,FY[1],[[q('लाईट आणि'),'Light आणि पाण्याच्या '],[q('मीटरचं रीडिंग'),`${G('Meter Reading')} `],[q('लिहून ठेवा'),'लिहून ठेवा']],fo);
  ICON(q('कोणतीही थकबाकी'),TF,FI,FY[2],'doc',{d:76,plain:true,col:C.gold,sw:3});
  SEQ(TF,FX,FY[2],[[q('कोणतीही थकबाकी'),`कोणतीही थकबाकी ${BAD('नाही')}, `],[q('हे लेखी घ्या'),`हे ${G('लेखी')} घ्या`]],fo);
  ICON(q('आणि चाव्या दिल्याची'),TF,FI,FY[3],'pen',{d:76,plain:true,col:C.gold,sw:3});
  SEQ(TF,FX,FY[3],[[q('आणि चाव्या दिल्याची'),'चाव्या दिल्याची '],[q('लेखी पोच'),`${G('लेखी पोच')} घ्या`]],fo);

  // ---------- G. members who refuse to leave: next video (74.4 - 80.6) ----------
  const TG=q('घर रिकामं झालं');
  ICON(TF,TG,W/2,290,'people',{d:170});
  SEQ(TG,W/2,480,[[TF,'काही Members घर सोडायला '],[q('तयार नसतील'),`${G('तयार नसतील')}, `],[q('तर',Q('तयार नसतील')),'तर?']],{size:70,weight:800,align:'center',w:1750});
  TX(q('हा मोठा विषय'),TG,W/2,640,'हा मोठा विषय आहे',{size:60,weight:600,align:'center',w:1200});
  CHIP(q('त्यावर पुढच्या'),TG,W/2,800,'Detail मध्ये · पुढच्या व्हिडिओत',{size:40,bg:NB,col:'#fff',w:1100});

  // ---------- H. teaser: 2 years or 10? RERA? (80.6 - end) ----------
  ICON(TG,END,W/2-345,215,'door',{d:110});
  TX(TG,END,W/2+60,217,'घर रिकामं झालं.',{size:70,weight:800,align:'center',w:800});
  CHIP(q('आता प्रश्न'),END,W/2,350,'आता प्रश्न',{size:42,w:700});
  SEQ(END,W/2,525,[[q('दोन वर्षं'),'2 वर्षं, ',{sfx:'pop_ui',sfxv:.4}],[q('की दहा'),`की ${G('10')}?`]],{size:136,weight:800,align:'center',w:1700});
  SEQ(END,W/2,725,[[q('आणि प्रॉब्लेम'),'Problem आला, '],[q('तर तुम्ही रेराकडे'),`तर तुम्ही ${G('RERA')} कडे जाऊ शकता का?`]],{size:60,weight:700,align:'center',w:1750});
  TX(q('उत्तर धक्कादायक'),END,W/2,875,`उत्तर ${G('धक्कादायक')} आहे`,{size:72,weight:800,align:'center',w:1400});
}
