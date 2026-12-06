// Ch 2 · कागदपत्रं आणि जमीन (79.9 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='2 · कागदपत्रं आणि जमीन';
const END=80.09;
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.ruler='<rect x="6" y="22" width="52" height="20" rx="3"/><path d="M16 22v8M26 22v11M36 22v8M46 22v11"/>';
ICP.plan='<rect x="10" y="12" width="44" height="40" rx="2"/><path d="M10 32h20M30 12v26M30 46v6M42 32h12"/>';
ICP.shop='<path d="M10 28v26h44V28"/><path d="M6 26l6-14h40l6 14a6.5 6.5 0 0 1-13 0 6.5 6.5 0 0 1-13 0 6.5 6.5 0 0 1-13 0 6.5 6.5 0 0 1-13 0z"/><path d="M26 54V40h12v14"/>';
function buildScenes(){
  // ---------- A. whose land? society / CIDCO lease (0 - 18.1) ----------
  const TA=q('माझा सल्ला'),a1=q('जमीन सोसायटीच्या'),a2=q('नवी मुंबईत');
  TX(0,TA,W/2,190,`जमीन ${G('कोणाच्या नावावर')} आहे?`,{size:76,weight:800,align:'center',w:1700,o:{din:.2}});
  PANEL(a1,TA,500,545,740,400);
  TX(a1,TA,180,425,'जमीन Society च्या नावावर',{size:42,weight:500,w:580,color:C.mu});
  ICON(a1,TA,800,425,'people',{d:92,plain:true,col:C.gold,sw:3});
  TX(q('तर कन्व्हेयन्स'),TA,180,535,`${G('Conveyance')} झालेलं हवं`,{size:54,weight:800,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('किंवा डीम्ड'),TA,180,650,'किंवा Deemed Conveyance',{size:44,weight:600,w:700});
  PANEL(a2,TA,1420,545,740,400);
  TX(a2,TA,1100,420,'नवी मुंबईत',{size:42,weight:500,w:500,color:C.mu});
  ICON(a2,TA,1720,425,'pin',{d:92,plain:true,col:C.gold,sw:3});
  TX(q('जमीन सिडकोच्या'),TA,1100,515,`जमीन ${G('CIDCO च्या Lease वर')}`,{size:50,weight:800,w:700});
  TX(q('तर त्या लीजच्या'),TA,1100,615,'Lease च्या Terms & Conditions',{size:42,weight:600,w:700});
  TX(q('आधी समजून घ्या'),TA,1100,685,G('आधी समजून घ्या'),{size:46,weight:700,w:700});
  TX(q('नव्या रूल्समध्येही'),TA,W/2,815,'नव्या Rules मध्येही',{size:44,weight:500,align:'center',w:900,color:C.mu});
  TX(q('पी-एम-सीला'),TA,450,895,'PMC ला',{size:54,weight:800,align:'right',w:300});
  TX(q('सगळ्यात आधी'),TA,475,895,`${G('सगळ्यात आधी हीच माहिती')} गोळा करायला सांगितलं`,{size:54,weight:700,w:1420});

  // ---------- B. my advice: title check + one file (18.1 - 27.3) ----------
  const TB=q('मग सोसायटीचे');
  CHIP(TA,TB,W/2,185,'माझा सल्ला',{size:44,w:600});
  TX(q('टायटल वकिलाकडून'),TB,W/2,325,`Title ${G('वकिलाकडून')} check करून घ्या`,{size:70,weight:800,align:'center',w:1700});
  [['प्रॉपर्टी कार्ड','doc','Property Card'],['सिटी सर्व्हे','plot','City Survey Record'],['जुने अॅग्रीमेंट्स','pen','जुने Agreements']].forEach(([ph,ic,nm],i)=>{const x=400+i*560,t=q(ph);
    PANEL(t,TB,x,580,480,270);ICON(t,TB,x,535,ic,{d:120,o:i?{}:{sfx:'pop_ui',sfxv:.4}});
    TX(t,TB,x,660,nm,{size:46,weight:700,align:'center',w:470})});
  LINE(Q('सगळे डॉक्युमेंट्स'),Q('फाईलमध्ये ठेवा')+.5,TB,160,760,1760,760,{col:C.gold,sw:6});   // one line gathers all three while "सगळे documents एका file मध्ये" is said
  TX(q('सगळे डॉक्युमेंट्स'),TB,W/2-12,860,'सगळे Documents',{size:58,weight:700,align:'right',w:800});
  TX(q('एका फाईलमध्ये'),TB,W/2+12,860,`${G('एका File मध्ये')} ठेवा`,{size:58,weight:800,w:800});

  // ---------- C. society documents (27.3 - 43.0) ----------
  const TC1=q('खरे मेंबर्स'),TC=q('आणि सर्वात महत्त्वाचं');
  TX(TB,TC,W/2,190,`Society चे ${G('Documents')}`,{size:76,weight:800,align:'center',w:1500});
  [['मेंबर रजिस्टर','rules','Member Register'],['शेअर सर्टिफिकेट','doc','Share Certificate'],['नॉमिनेशन','self','Nomination']].forEach(([ph,ic,nm],i)=>{const x=400+i*560,t=q(ph);
    PANEL(t,TC1,x,430,480,250);ICON(t,TC1,x,390,ic,{d:110,o:i?{}:{sfx:'pop_ui',sfxv:.4}});
    TX(t,TC1,x,505,nm,{size:46,weight:700,align:'center',w:470})});
  TX(q('पुढे बिल्डर सिलेक्शनच्या'),TC1,W/2,655,'पुढे Builder Selection च्या Meeting मध्ये',{size:44,weight:500,align:'center',w:1500,color:C.mu});
  ICON(q('सरकारी ऑफिसर'),TC1,730,765,'pmc',{d:96});
  TX(q('सरकारी ऑफिसर'),TC1,805,765,'सरकारी Officer',{size:60,weight:800,w:700});
  LINE(Q('याच डॉक्युमेंट्सवरून'),Q('तुमची ओळख'),TC1,160,585,1760,585,{col:C.gold,sw:6});       // underlines the three documents while "याच documents वरून" is said
  TX(q('याच डॉक्युमेंट्सवरून'),TC1,W/2-70,880,'याच Documents वरून',{size:54,weight:700,align:'right',w:800});
  TX(q('तुमची ओळख'),TC1,W/2-45,880,`तुमची ${G('ओळख')} check करतो`,{size:54,weight:800,w:800});
  BADGE(q('चेक करतो',32),TC1,1645,878,'tick',64);
  const m2=q('आणि प्रत्यक्ष कोण');
  PANEL(TC1,TC,500,500,740,320);ICON(TC1,TC,500,440,'people',{d:130});
  TX(TC1,TC,500,585,`${G('खरे Members')} कोण`,{size:60,weight:800,align:'center',w:720});
  PANEL(m2,TC,1420,500,740,320);ICON(m2,TC,1420,440,'home',{d:130,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(m2,TC,1420,585,`प्रत्यक्ष ${G('कोण राहतं')}`,{size:60,weight:800,align:'center',w:720});
  TX(q('यांची वेगळी'),TC,W/2,810,`यांची ${G('वेगळी List')} बनवा`,{size:68,weight:800,align:'center',w:1400});

  // ---------- D. carpet area: finalise now (43.0 - 53.3) ----------
  const d0=q('प्रत्येक फ्लॅटचा'),TD=q('कारण नवीन घरात');
  CHIP(TC,d0,W/2,500,'सर्वात महत्त्वाचं',{size:52,w:900});
  TX(d0,TD,W/2+8,190,'प्रत्येक Flat चा सध्याचा',{size:68,weight:800,align:'right',w:1000});
  TX(q('कार्पेट एरिया'),TD,W/2+32,190,G('Carpet Area'),{size:68,weight:800,w:700});
  ICON(q('कार्पेट एरिया'),TD,400,510,'plan',{d:260,o:{sfx:'pop_ui',sfxv:.4}});
  CHIP(q('आत्ताच फायनल'),TD,400,730,'आत्ताच Final करा',{size:44,w:600});
  [['प्रत्यक्ष मेजरमेंट','ruler','प्रत्यक्ष Measurement'],['जुनं अॅग्रीमेंट','pen','जुनं Agreement'],['अप्रूव्ड प्लॅन','report','Approved Plan']].forEach(([ph,ic,nm],i)=>{const y=385+i*150,t=q(ph);
    PANEL(t,TD,1270,y,960,120);ICON(t,TD,870,y,ic,{d:72,plain:true,col:C.gold,sw:3});
    TX(t,TD,945,y,nm,{size:50,weight:700,w:680});
    BADGE(q('तिन्ही चेक करा')+i*.3,TD,1680,y,'tick',60)});                                   // ticks run down the list during "तिन्ही check करा"
  TX(q('तिन्ही चेक करा'),TD,1270,845,`${G('तिन्ही')} check करा`,{size:58,weight:800,align:'center',w:900});

  // ---------- E. why: extra area is a percentage of this figure (53.3 - 61.0) ----------
  const TE=q('ज्यांच्या फ्लॅटवर'),e1=q('आज आकडा चुकला'),e2=q('तर नवीन घरातही');
  TX(TD,TE,925,190,'नवीन घरात',{size:74,weight:800,align:'right',w:700});
  TX(q('एक्स्ट्रा एरिया'),TE,950,190,G('Extra Area'),{size:74,weight:800,w:700});
  ICON(q('याच आकड्यावर'),TE,500,440,'plan',{d:210,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('याच आकड्यावर'),TE,500,625,G('याच आकड्यावर'),{size:76,weight:800,align:'center',w:800});
  TX(q('पर्सेंटेजने ठरतो'),TE,500,725,'Percentage ने ठरतो',{size:54,weight:600,align:'center',w:800});
  PANEL(e1,TE,1420,420,740,220);ICON(e1,TE,1140,420,'home',{d:84,plain:true,col:C.gold,sw:3});
  TX(e1,TE,1215,420,`आज आकडा ${BAD('चुकला')}`,{size:60,weight:800,w:540});
  LINE(Q('तर नवीन घरातही'),Q('चूक वाढूनच'),TE,1420,548,1420,592,{col:C.gold,sw:6});              // link drops from today's figure to the new home during "तर नवीन घरातही"
  PANEL(e2,TE,1420,745,740,270);ICON(e2,TE,1140,745,'bldg',{d:84,plain:true,col:C.gold,sw:3});
  TX(e2,TE,1215,700,'नवीन घरातही',{size:50,weight:600,w:540});
  TX(q('चूक वाढूनच'),TE,1215,790,BAD('चूक वाढूनच येते'),{size:58,weight:800,w:540});

  // ---------- F. loan + shops: separate record (61.0 - 66.0) ----------
  const TF=q('डॉक्युमेंट्स कच्चे'),f2=q('आणि ज्यांची दुकानं');
  PANEL(TE,TF,500,450,740,400);ICON(TE,TF,500,380,'rupee',{d:160,o:{sfx:'pop_ui',sfxv:.4}});
  TX(TE,TF,500,560,`ज्यांच्या Flat वर ${G('Loan')}`,{size:60,weight:800,align:'center',w:720});
  TX(f2,TF,960,450,G('आणि'),{size:46,weight:700,align:'center',w:140});
  PANEL(f2,TF,1420,450,740,400);ICON(f2,TF,1420,380,'shop',{d:160,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(f2,TF,1420,560,`ज्यांची ${G('दुकानं')}`,{size:60,weight:800,align:'center',w:720});
  TX(q('त्यांची वेगळी नोंद'),TF,W/2,800,`त्यांची ${G('वेगळी नोंद')} ठेवा`,{size:70,weight:800,align:'center',w:1400});

  // ---------- G. weak documents → trouble at three places (66.0 - 72.0) ----------
  const TG=q('डॉक्युमेंट्स तयार'),gx=q('तिन्ही ठिकाणी');
  TX(TF,TG,W/2,200,`Documents ${BAD('कच्चे')} असतील, तर पुढे`,{size:72,weight:800,align:'center',w:1700});
  [[Q('अॅग्रीमेंट',67.4)-LEAD,'pen','Agreement'],[Q('एरिया',68.6)-LEAD,'plan','Area'],[q('अप्रूव्हल्स'),'report','Approvals']].forEach(([t,ic,nm],i)=>{const x=400+i*560;
    PANEL(t,TG,x,520,480,300);ICON(t,TG,x,465,ic,{d:130});
    TX(t,TG,x,615,nm,{size:54,weight:700,align:'center',w:470});
    BADGE(gx+i*.4,TG,x+205,400,'cross',60)});                                                 // crosses run across the three during "तिन्ही ठिकाणी अडचण येते"
  TX(gx,TG,W/2,820,`तिन्ही ठिकाणी ${BAD('अडचण')} येते`,{size:68,weight:800,align:'center',w:1400});

  // ---------- H. next: the first official step (72.0 - end) ----------
  const hq=q('आता पहिलं ऑफिशियल');
  TX(TG,hq,W/2,520,`Documents ${G('तयार')}`,{size:100,weight:800,align:'center',w:1500});
  BADGE(Q('तयार',72)-LEAD,hq,W/2+520,515,'tick',76);
  CHIP(hq,END,W/2,250,'आता पहिलं Official पाऊल',{size:46,w:1000});
  ICON(hq,END,W/2,415,'flag',{d:150});
  TX(q('आणि ते कमिटी'),END,W/2,595,`ते Committee टाकत ${BAD('नाही')}`,{size:62,weight:700,align:'center',w:1500});
  TX(q('तुमच्यापैकी फक्त'),END,W/2,765,`तुमच्यापैकी फक्त ${G('पाचवा भाग')} टाकतो`,{size:82,weight:800,align:'center',w:1750,o:{sfx:'pop_ui',sfxv:.4}});
}
