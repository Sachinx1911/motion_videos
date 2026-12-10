// Ch 8 · बांधकाम: 2 वर्षं, आणि RERA चा धोका (114.5 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='8 · बांधकाम आणि RERA चा धोका';
const END=114.71;
const NB='#203a75';
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.cam='<path d="M8 20h12l4-6h16l4 6h12v32H8z"/><circle cx="32" cy="35" r="10"/>';
function buildScenes(){
  // ---------- A. construction deadline: 2 years, exception 3 (0 - 16.0) ----------
  const TA=q('आता धक्का');
  const X0=420,X3=1600,X2=X0+(X3-X0)*2/3,BY=610;
  TX(0,TA,96,195,`Construction ची ${G('Deadline')}`,{size:72,weight:800,w:1400,o:{din:.2}});
  TX(q('रूल सांगतो'),TA,96,310,'Rule सांगतो',{size:44,weight:500,w:320,color:C.mu});
  CHIP(q('प्रोजेक्टच्या साईजनुसार'),TA,640,310,'Project च्या Size नुसार',{size:38,bg:NB,col:'#fff',w:560});
  ICON(q('फाउंडेशन सर्टिफिकेट'),TA,300,BY,'doc',{d:130,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('फाउंडेशन सर्टिफिकेट'),TA,300,745,'Foundation Certificate',{size:40,weight:700,align:'center',w:480});
  TX(q('मिळाल्यापासून'),TA,300,800,'मिळाल्यापासून',{size:36,weight:500,align:'center',w:400,color:C.mu});
  TX(q('कन्स्ट्रक्शन जास्तीत'),TA,X0+40,BY+70,'Construction',{size:42,weight:600,w:400});
  LINE(Q('कन्स्ट्रक्शन जास्तीत'),Q('पूर्ण व्हायला'),TA,X0,BY,X2,BY,{col:C.gold,sw:22});          // bar fills to 2 years over its phrase
  TX(q('जास्तीत जास्त'),TA,X2,440,'जास्तीत जास्त',{size:40,weight:500,align:'center',w:400,color:C.mu});
  TX(q('दोन वर्षांत'),TA,X2,520,G('2 वर्षं'),{size:88,weight:800,align:'center',w:420,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('पूर्ण व्हायला'),TA,X2,BY+70,'पूर्ण व्हायला हवं',{size:42,weight:600,align:'center',w:420});
  const ex=Q('अपवादात्मक परिस्थितीत');
  LINE(ex,Q('तीन वर्षं')+.6,TA,X2+16,BY,X3,BY,{col:'rgba(255,255,255,.5)',sw:22});              // extends to 3 on the exception phrase
  TX(ex-LEAD,TA,X3,440,'अपवादात्मक परिस्थितीत',{size:38,weight:500,align:'center',w:440,color:C.mu});
  TX(q('तीन वर्षं'),TA,X3,520,'3 वर्षं',{size:88,weight:800,align:'center',w:420});
  ICON(q('डी-ए मध्ये'),TA,W/2-560,880,'pen',{d:92});
  TX(q('आणि ही डेडलाइन'),TA,W/2+50,880,`ही Deadline ${G('DA मध्ये लिहिलेली')} हवी`,{size:58,weight:800,align:'center',w:1100});

  // ---------- B. shock: buyers get RERA, old members generally not (16.0 - 33.4) ----------
  const TB=q('दोन हजार सव्वीसमध्ये'),b1=q('बिल्डर बाहेर'),b2=q('पण तुम्ही');
  CHIP(TA,TB,W/2,185,'आता धक्का',{size:44,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  PANEL(b1,TB,500,545,740,430);
  TX(b1,TB,180,395,'Builder बाहेर विकणार',{size:40,weight:500,w:640,color:C.mu});
  TX(q('सेल फ्लॅट्ससाठी'),TB,180,490,G('Sale Flats'),{size:72,weight:800,w:640});
  TX(q('प्रोजेक्ट रेरावर'),TB,180,595,'Project RERA वर Register',{size:44,weight:700,w:660});
  TX(q('त्या बायर्सना'),TB,180,690,'Buyers ना RERA चं Protection',{size:40,weight:600,w:660});
  BADGE(q('प्रोटेक्शन मिळतं'),TB,860,335,'tick',64);
  PANEL(b2,TB,1420,545,740,430);
  TX(b2,TB,1100,385,'पण तुम्ही,',{size:40,weight:500,w:640,color:C.mu});
  TX(q('जुने मेंबर्स'),TB,1100,470,'जुने Members?',{size:68,weight:800,w:640});
  TX(q('तुमच्या बदली घरासाठी'),TB,1100,565,'तुमच्या बदली घरासाठी',{size:40,weight:500,w:640,color:C.mu});
  TX(q('साधारणपणे'),TB,1100,635,G('साधारणपणे'),{size:46,weight:700,w:640});
  TX(q('रेराचे अलॉटी'),TB,1100,710,`RERA चे Allottee ${BAD('नाही')}`,{size:50,weight:800,w:660});
  BADGE(q('नाही',Q('रेराचे अलॉटी')),TB,1780,335,'cross',64);
  TX(q('कारण तुम्ही'),TB,W/2-20,880,`कारण ते घर विकत घेत ${BAD('नाही')},`,{size:50,weight:600,align:'right',w:860});
  TX(q('जुन्या घराच्या'),TB,W/2+20,880,`जुन्या घराच्या ${G('बदल्यात')} घेता`,{size:50,weight:800,w:860});

  // ---------- C. 2026: MahaRERA + tribunal rejected such complaints (33.4 - 41.0) ----------
  const TC=q('महारेराने एक अपवाद'),c1=q('महारेराने'),c2=q('आणि रेराच्या');
  TX(TB,TC,W/2,195,`${G('2026')} मध्ये`,{size:78,weight:800,align:'center',w:900,o:{sfx:'pop_ui',sfxv:.4}});
  ICON(c1,TC,560,420,'scale',{d:170});
  TX(c1,TC,560,570,'MahaRERA',{size:60,weight:800,align:'center',w:700});
  ICON(c2,TC,1360,420,'rules',{d:170,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(q('रेराच्या अपील'),TC,1360,570,'RERA Appeal Tribunal',{size:60,weight:800,align:'center',w:800});
  TX(q('जुन्या मेंबर्सच्या'),TC,W/2+40,790,`जुन्या Members च्या अशा Complaints ${BAD('फेटाळल्या')}`,{size:60,weight:800,align:'center',w:1500});
  BADGE(q('फेटाळल्या'),TC,W/2-735,788,'cross',66);

  // ---------- D. the one exception (41.0 - 47.8) ----------
  const TD=q('म्हणजे तुमचं खरं'),d1=q('तुम्ही क्लिअर किंमत');
  TX(TC,TD,W/2,195,`MahaRERA ने सांगितला ${G('एक अपवाद')}`,{size:70,weight:800,align:'center',w:1600});
  PANEL(d1,TD,W/2,510,1300,330);
  ICON(d1,TD,480,510,'rupee',{d:150});
  TX(d1,TD,620,440,'Clear किंमत मोजून',{size:50,weight:600,w:900});
  TX(q('एक्स्ट्रा एरिया'),TD,620,560,`${G('Extra Area')} विकत घेतला असेल`,{size:62,weight:800,w:960});
  TX(q('तर तुम्ही अलॉटी'),TD,W/2+40,820,`तर तुम्ही ${G('Allottee')} ठरू शकता`,{size:66,weight:800,align:'center',w:1300});
  BADGE(q('ठरू शकता'),TD,W/2-500,818,'tick',66);

  // ---------- E. real protection: DA + PAAA (47.8 - 59.3) ----------
  const TE=q('माझा सल्ला'),e1=q('तुमचा डी-ए'),e2=q('आणि तुमचा पी-ए-ए-ए');
  TX(TD,TE,1210,195,'तुमचं खरं Protection',{size:76,weight:800,align:'right',w:1100});
  TX(q('एकच'),TE,1232,195,G('एकच'),{size:76,weight:800,w:400});
  PANEL(e1,TE,500,500,740,320);
  ICON(e1,TE,300,500,'doc',{d:140,o:{sfx:'pop_ui',sfxv:.4}});
  TX(e1,TE,430,430,'तुमचा',{size:42,weight:500,w:380,color:C.mu});
  TX(e1,TE,430,530,G('DA'),{size:120,weight:800,w:400});
  TX(e2,TE,960,500,G('आणि'),{size:46,weight:700,align:'center',w:140});
  PANEL(e2,TE,1420,500,740,320);
  ICON(e2,TE,1220,500,'pen',{d:140});
  TX(e2,TE,1350,430,'तुमचा',{size:42,weight:500,w:380,color:C.mu});
  TX(q('पी-ए-ए-ए'),TE,1350,530,G('PAAA'),{size:120,weight:800,w:420});
  TX(q('अॅग्रीमेंट कमकुवत'),TE,W/2,760,'Agreement कमकुवत असेल, तर',{size:50,weight:600,align:'center',w:1400});
  TX(q('सिव्हिल कोर्टाचा'),TE,W/2,850,`Civil Court चा ${BAD('लांबचा रस्ता')}`,{size:66,weight:800,align:'center',w:1400});
  LINE(Q('लांबचा रस्ता'),Q('लांबचा रस्ता')+1.4,TE,330,925,1590,925,{col:'rgba(255,255,255,.55)',sw:6,dash:'26 20'});

  // ---------- F. my advice (59.3 - 82.6) ----------
  const TF=q('आणि बिल्डर काम'),F1=q('डिले दिसला'),F2=q('आणि दोन वर्षं उलटली');
  CHIP(TE,TF,W/2,185,'माझा सल्ला',{size:44,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  // F1. progress report + photos from the PMC
  TX(q('सोसायटीने'),F1,W/2-250,310,'Society ने',{size:56,weight:700,align:'right',w:500});
  TX(q('पी-एम-सीकडून'),F1,W/2-220,310,`${G('PMC')} कडून`,{size:56,weight:700,w:420});
  CHIP(q('रेग्युलरली'),F1,W/2+330,310,'Regularly',{size:40,w:340});
  TX(q('उदाहरणार्थ'),F1,W/2,410,`उदाहरणार्थ ${G('दर महिन्याला')}`,{size:46,weight:600,align:'center',w:1000});
  const r1=q('कामाचा प्रोग्रेस'),r2=q('साईटचे फोटो');
  PANEL(r1,F1,560,690,640,340);ICON(r1,F1,560,640,'report',{d:140});
  TX(r1,F1,560,785,'कामाचा Progress Report',{size:46,weight:700,align:'center',w:620});
  TX(q('आणि साईटचे'),F1,960,690,G('आणि'),{size:46,weight:700,align:'center',w:140});
  PANEL(r2,F1,1360,690,640,340);ICON(r2,F1,1360,640,'cam',{d:140,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(r2,F1,1360,785,'Site चे Photos',{size:46,weight:700,align:'center',w:620});
  // F2. delay seen: three steps
  TX(F1,F2,W/2,310,`${G('Delay')} दिसला, तर`,{size:66,weight:800,align:'center',w:1200});
  [['तर आधी बिल्डरला','आधी','pen','Builder ला','लेखी विचारणा'],['मग अॅग्रीमेंटनुसार','मग','doc','Agreement नुसार','Notice'],['आणि मग मेंबर्सची','आणि मग','people','Members ची','Meeting']].forEach(([ph,ord,ic,l1,l2],i)=>{const x=380+i*580,t=q(ph);
    PANEL(t,F2,x,650,500,400);
    TX(t,F2,x,500,ord,{size:38,weight:500,align:'center',w:460,color:C.mu});
    ICON(t,F2,x,600,ic,{d:120,bg:i?'rgba(255,255,255,.14)':C.gold,col:i?'#fff':C.navy,o:{sfx:i?null:'pop_ui',sfxv:.4}});
    TX(t,F2,x,750,`${l1}<br>${G(l2)}`,{size:46,weight:700,align:'center',w:480});
    if(i)ICON(t,F2,x-290,650,'arrow',{d:50,plain:true,col:C.gold,sw:5})});
  // F3. two years over: rent + penalty in the agreement?
  TX(F2,TF,W/2,310,`आणि ${G('2 वर्षं')} उलटली, तर`,{size:66,weight:800,align:'center',w:1300});
  const k1=q('रेंट पुढे'),k2=q('आणि डिलेसाठी');
  PANEL(k1,TF,500,560,740,260);ICON(k1,TF,225,560,'home',{d:110});
  TX(k1,TF,305,560,`${G('Rent')} पुढे चालू राहतं का?`,{size:41,weight:700,w:560});
  PANEL(k2,TF,1420,560,740,260);ICON(k2,TF,1145,560,'rupee',{d:110,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(k2,TF,1225,560,`<span style="white-space:nowrap">Delay साठी ${G('Penalty')} किती?</span>`,{size:41,weight:700,w:560});
  TX(q('हे अॅग्रीमेंटमध्ये'),TF,W/2-20,840,'हे Agreement मध्ये आहे का,',{size:52,weight:600,align:'right',w:860});
  TX(q('ते आत्ताच'),TF,W/2+20,840,`ते ${G('आत्ताच Check करा')}`,{size:52,weight:800,w:860});

  // ---------- G. builder not working: he can be changed (82.6 - 106.1) ----------
  const TG=q('बिल्डिंग उभी'),G1=q('नोव्हेंबर'),G2=q('बिल्डर कसा बदलायचा');
  TX(TF,G1,W/2,440,'Builder काम करतच नसेल, तर?',{size:76,weight:800,align:'center',w:1700});
  TX(q('तो बदलता'),G1,W/2,600,`तो ${G('बदलता येतो')}`,{size:96,weight:800,align:'center',w:1400,o:{sfx:'pop_ui',sfxv:.4}});
  CHIP(G1,G2,330,190,'November 2025',{size:44,w:520});
  TX(q('सुप्रीम कोर्टाने'),G2,620,192,'Supreme Court',{size:64,weight:800,w:560});
  TX(q('एका केसमध्ये'),G2,1110,196,'· एका Case मध्ये',{size:46,weight:500,w:600,color:C.mu});
  const g1=q('बिल्डर दिवाळखोरीत'),g2=q('आणि जागेचा ताबा');
  PANEL(g1,G2,500,520,740,360);
  TX(g1,G2,180,400,'Builder दिवाळखोरीत जाण्याआधीच',{size:38,weight:500,w:680,color:C.mu});
  TX(q('सोसायटीने अॅग्रीमेंट'),G2,180,500,'Society ने Agreement',{size:50,weight:700,w:680});
  TX(q('कायदेशीररीत्या'),G2,180,610,G('कायदेशीररीत्या Terminate'),{size:48,weight:800,w:680});
  TX(g2,G2,960,520,G('आणि'),{size:46,weight:700,align:'center',w:140});
  PANEL(g2,G2,1420,520,740,360);
  TX(g2,G2,1100,450,'जागेचा ताबा',{size:50,weight:700,w:660});
  TX(q('सोसायटीकडेच'),G2,1100,570,G('Society कडेच'),{size:72,weight:800,w:660});
  TX(q('तर इन्सॉल्व्हन्सीचा'),G2,W/2,790,'तर Insolvency चा कायदा',{size:50,weight:600,align:'center',w:1400});
  TX(q('नवीन बिल्डरला'),G2,W/2,875,`${G('नवीन Builder')} ला अडवू शकत ${BAD('नाही')}`,{size:64,weight:800,align:'center',w:1400});
  TX(G2,TG,W/2,450,'Builder कसा बदलायचा?',{size:76,weight:800,align:'center',w:1500});
  CHIP(q('ते डिटेलमध्ये'),TG,W/2,610,'Detail मध्ये · पुढच्या व्हिडिओत',{size:40,bg:NB,col:'#fff',w:1100});

  // ---------- H. next: one document before the key, and the floor (106.1 - end) ----------
  TX(TG,END,96,195,'Building उभी राहिली',{size:68,weight:800,w:1200});
  const h1=q('पण चावी'),h2=q('आणि तुमचा मजला');
  ICON(h1,END,330,460,'key',{d:170,o:{sfx:'pop_ui',sfxv:.4}});
  TX(h1,END,480,410,'पण चावी हातात घेण्याआधी',{size:48,weight:500,w:1200,color:C.mu});
  TX(q('एक डॉक्युमेंट'),END,480,500,`${G('एक Document')} Check करायचं आहे`,{size:68,weight:800,w:1300});
  ICON(h2,END,330,760,'bldg',{d:170,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(h2,END,480,715,`आणि तुमचा ${G('मजला कोणता')}?`,{size:68,weight:800,w:1300});
  TX(q('हे एका मीटिंगमध्ये'),END,480,805,'हे एका Meeting मध्ये ठरतं',{size:48,weight:600,w:1200});
}
