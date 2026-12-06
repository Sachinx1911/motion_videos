// Ch 9 · शेवट: Flat वाटप, OC, नवीन Membership (106.5 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='9 · Flat वाटप, OC, Membership';
const END=106.7;
const NB='#203a75';                                   // solid navy chip
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.video='<rect x="8" y="18" width="34" height="28" rx="5"/><path d="M42 28l14-8v24l-14-8z"/>';
ICP.ticket='<path d="M8 22h48v8a4 4 0 0 0 0 8v8H8v-8a4 4 0 0 0 0-8z"/><path d="M24 22v24" stroke-dasharray="3 4"/>';
ICP.ruler='<path d="M6 24h52v16H6z"/><path d="M14 24v7M22 24v5M30 24v7M38 24v5M46 24v7"/>';
// one floor row of a building (centre x,y); lit = gold
function FLOOR(t0,t1,x,y,w,h,lit){const bg=lit?C.gold:'rgba(255,255,255,.10)',wc=lit?C.navy:'rgba(255,255,255,.28)';
  return S({t0,t1,x,y,w,z:lit?12:6,din:lit?.3:.42,html:`<div style="height:${h}px;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:space-evenly">${[0,1,2,3].map(()=>`<div style="width:${h*.42}px;height:${h*.42}px;border-radius:4px;background:${wc}"></div>`).join('')}</div>`})}
function buildScenes(){
  // ---------- A. Flat Allotment: meeting, notice, decision (0 - 14.0) ----------
  const TA=q('हा तिसरा');
  TX(0,TA,96,195,`आधी ${G('Flat Allotment')}`,{size:72,weight:800,w:800,o:{din:.2}});
  TX(q('म्हणजे वाटप'),TA,850,200,'म्हणजे वाटप',{size:52,weight:500,w:500,color:C.mu});
  const a1=q('त्यासाठी पुन्हा');
  PANEL(a1,TA,500,560,740,460);
  ICON(a1,TA,228,420,'people',{d:96,o:{sfx:'pop_ui',sfxv:.4}});
  TX(a1,TA,300,420,'त्यासाठी पुन्हा',{size:40,weight:500,w:500,color:C.mu});
  TX(q('स्पेशल जनरल मीटिंग'),TA,180,520,G('Special General Meeting'),{size:52,weight:800,w:680});
  TX(q('सगळ्या मेंबर्सना'),TA,180,625,'सगळे Members',{size:42,weight:600,w:600});
  TX(q('किमान चौदा'),TA,180,712,`किमान ${G('14 दिवसांची')}`,{size:52,weight:800,w:480,o:{sfx:'pop_ui',sfxv:.4}});
  CHIP(q('नोटीस'),TA,755,712,'Notice',{size:36,w:200});
  const a2=q('आणि डिसिजन');
  PANEL(a2,TA,1420,560,740,460);
  TX(a2,TA,1100,420,'Decision?',{size:64,weight:800,w:500});
  ICON(a2,TA,1700,420,'q',{d:90,plain:true,col:C.gold,sw:3});
  TX(q('हजर मेंबर्सची'),TA,1100,525,'हजर Members',{size:48,weight:600,w:360});
  TX(q('मेजॉरिटी'),TA,1470,525,G('Majority'),{size:48,weight:800,w:320});
  TX(q('पण एकूण'),TA,1100,620,'पण एकूण Members',{size:42,weight:600,w:600});
  TX(q('एकावन्न टक्क्यांपेक्षा'),TA,1100,712,`${G('51%')} पेक्षा`,{size:66,weight:800,w:360,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('कमी नाही'),TA,1440,714,BAD('कमी नाही'),{size:56,weight:800,w:340});

  // ---------- B. the third and last 51 (14.0 - 17.9) ----------
  const TB=q('रूल सांगतो');
  TX(TA,TB,W/2-20,300,'हा तिसरा,',{size:64,weight:700,align:'right',w:700});
  TX(q('आणि शेवटचा'),TB,W/2+5,300,'आणि शेवटचा',{size:64,weight:700,w:700});
  TX(Q('एकावन्न',Q('शेवटचा एकावन्न'))-LEAD,TB,W/2,545,G('51%'),{size:300,weight:800,align:'center',w:1000,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('जो तुमचा मजला'),TB,W/2,810,`जो तुमचा ${G('मजला')} ठरवतो`,{size:68,weight:800,align:'center',w:1400});

  // ---------- C. floor-wise flats, lottery (17.9 - 28.5) ----------
  const TC=q('ही मीटिंगही'),c1=q('शक्यतो सध्याच्या'),c2=q('फ्लोअरनुसार'),OX=400,NX=880,FW=300,FH=62,FY=k=>769-k*74;
  TX(TB,TC,96,195,'Rule सांगतो',{size:68,weight:800,w:520});
  TX(c1,TC,530,200,'शक्यतो',{size:52,weight:500,w:400,color:C.mu});
  const o0=Q('सध्याच्या'),o1=Q('फ्लोअरनुसार')-.35,n0=Q('फ्लोअरनुसार'),n1=Q('द्यायचे')+.35;
  for(let k=0;k<4;k++){FLOOR(c1,TC,OX,FY(k),FW,FH,false);
    FLOOR(o0-LEAD+k*(o1-o0)/4,TC,OX,FY(k),FW,FH,true);}                                  // old floors light up bottom to top across "सध्याच्या position प्रमाणे"
  TX(q('सध्याच्या'),TC,OX,865,'सध्याच्या Position प्रमाणे',{size:38,weight:600,align:'center',w:600});
  for(let k=0;k<7;k++)FLOOR(c2,TC,NX,FY(k),FW,FH,false);
  for(let k=0;k<4;k++){const ts=n0+k*(n1-n0)/4,te=ts+(n1-n0)/4;
    LINE(ts,te,TC,OX+FW/2+16,FY(k),NX-FW/2-16,FY(k),{col:C.gold,sw:5});                  // same floor: old → new, across "floor नुसार flats द्यायचे"
    FLOOR(te-.12,TC,NX,FY(k),FW,FH,true);}
  TX(c2,TC,NX,865,`${G('Floor नुसार')} Flats`,{size:38,weight:700,align:'center',w:420});
  const l1=q('लॉटरी');
  PANEL(l1,TC,1450,560,680,460);
  ICON(l1,TC,1212,420,'ticket',{d:96,o:{sfx:'pop_ui',sfxv:.4}});
  TX(l1,TC,1290,420,G('Lottery'),{size:72,weight:800,w:460});
  TX(q('म्हणजे सोडत'),TC,1164,525,'म्हणजे सोडत काढावी लागली',{size:40,weight:500,w:600,color:C.mu});
  TX(q('तर ती बिल्डिंग'),TC,1164,622,`Building ${G('पूर्ण झाल्यावरच')}`,{size:48,weight:800,w:600});
  TX(q('आणि बिल्डरने'),TC,1164,712,'बिल्डरने arrange करायची',{size:44,weight:600,w:600});

  // ---------- D. recorded, papers go to the Registrar (28.5 - 35.8) ----------
  const TD=q('आता तो डॉक्युमेंट'),d1=q('मिनिट्स');
  TX(TC,TD,W/2,190,`ही मीटिंगही ${G('Video Record')} होते`,{size:68,weight:800,align:'center',w:1700});
  ICON(q('व्हिडिओवर रेकॉर्ड'),d1,W/2,540,'video',{d:230,o:{sfx:'pop_ui',sfxv:.4}});
  [['मिनिट्स','doc','Minutes'],['व्हिडिओ आणि','video','Video'],['अलॉटमेंटची लिस्ट','report','Allotment List']].forEach(([ph,ic,nm],i)=>{const x=280+i*330,t=q(ph);
    PANEL(t,TD,x,560,300,330);ICON(t,TD,x,510,ic,{d:130,o:i===0?{sfx:'pop_ui',sfxv:.4}:{}});
    TX(t,TD,x,660,nm,{size:40,weight:700,align:'center',w:290})});
  const r0=Q('महिन्याभरात'),r1=Q('रजिस्ट्रारकडे');
  TX(r0-LEAD,TD,1275,495,G('महिन्याभरात'),{size:46,weight:800,align:'center',w:340});
  LINE(r0,r1+.5,TD,1120,560,1410,560,{col:C.gold,sw:6});
  ICON(r1-LEAD,TD,1620,520,'bldg',{d:170,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(r1-LEAD,TD,1620,665,'Registrar कडे',{size:50,weight:800,align:'center',w:400});

  // ---------- E. OC before possession (35.8 - 49.8) ----------
  const TE=q('माझा सल्ला'),e1=q('ओ-सी');
  CHIP(TD,TE,W/2,185,'आता तो Document',{size:44,w:800});
  PANEL(e1,TE,500,570,740,500);
  ICON(e1,TE,760,420,'report',{d:110,plain:true,col:C.gold,sw:2.6});
  TX(e1,TE,180,425,G('OC'),{size:170,weight:800,w:420,lh:1,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('ऑक्युपन्सी सर्टिफिकेट'),TE,180,570,'Occupancy Certificate',{size:54,weight:800,w:680});
  TX(q('बिल्डिंग राहण्यासाठी'),TE,180,665,'Building राहण्यासाठी तयार',{size:44,weight:600,w:600});
  BADGE(q('तयार आहे'),TE,800,663,'tick',60);
  TX(q('असं सांगणारं'),TE,180,745,'असं सांगणारं Certificate',{size:38,weight:500,w:680,color:C.mu});
  const e2=q('ओ-सी बघितल्याशिवाय'),e3=q('पझेशन');
  TX(e2,TE,1090,345,`${G('OC')} बघितल्याशिवाय`,{size:54,weight:700,w:720});
  ICON(e3,TE,1150,470,'key',{d:120,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(e3,TE,1240,470,`Possession ${BAD('घेऊ नका')}`,{size:58,weight:800,w:600});
  BADGE(q('घेऊ नका'),TE,1196,418,'cross',56);
  TX(q('आणि कन्स्ट्रक्शन'),TE,1090,625,'आणि Construction',{size:42,weight:500,w:700,color:C.mu});
  TX(q('अप्रूव्ड प्लॅनप्रमाणे'),TE,1090,695,`${G('Approved Plan')} प्रमाणे झालं आहे का?`,{size:44,weight:700,w:760});
  const e4=q('हे पी-एम-सीकडून');
  ICON(e4,TE,1134,800,'pmc',{d:88});
  TX(e4,TE,1200,800,`${G('PMC')} कडून check करून घ्या`,{size:46,weight:800,w:640});

  // ---------- F. my advice: check the flat before the key (49.8 - 67.9) ----------
  const TF=q('कॉर्पस फंड');
  CHIP(TE,TF,W/2,180,'माझा सल्ला',{size:42,w:700});
  TX(q('चावी घेण्याआधी'),TF,W/2,295,`चावी घेण्याआधी Flat ${G('नीट check करा')}`,{size:66,weight:800,align:'center',w:1700});
  [['लीकेज','Leakage'],['क्रॅक्स','Cracks'],['दारं','दारं'],['खिडक्या','खिडक्या'],['फिटिंग्स','Fittings']].forEach(([ph,nm],i)=>
    CHIP(q(ph),TF,280+i*340,430,nm,{size:42,bg:NB,col:'#fff',w:330,o:i===0?{sfx:'pop_ui',sfxv:.4}:{}}));
  const f1=q('सगळ्याची स्नॅग'),f2=q('आणि ती बिल्डरला');
  ICON(f1,TF,150,600,'report',{d:100,o:{sfx:'pop_ui',sfxv:.4}});
  TX(f1,TF,230,600,`सगळ्याची ${G('Snag List')} बनवा`,{size:54,weight:800,w:740});
  LINE(Q('आणि ती बिल्डरला'),Q('लेखी द्या')+.3,TF,930,600,1060,600,{col:C.gold,sw:6});
  TX(f2,TF,1100,600,`बिल्डरला ${G('लेखी')} द्या`,{size:54,weight:800,w:700});
  const f3=q('फ्लॅटचा कार्पेट');
  ICON(f3,TF,150,790,'ruler',{d:100});
  TX(f3,TF,230,790,`Carpet Area ${G('प्रत्यक्ष मोजा')}`,{size:54,weight:800,w:740});
  TX(q('आणि अॅग्रीमेंटमध्ये'),TF,1100,750,'Agreement मध्ये लिहिलेल्या',{size:40,weight:500,w:720,color:C.mu});
  TX(q('रेरा कार्पेटशी'),TF,1100,822,`${G('RERA Carpet')} · match होतो का?`,{size:46,weight:800,w:740});

  // ---------- G. Corpus Fund, Defect Liability (67.9 - 79.6) ----------
  const TG=q('बिल्डरने विकलेल्या'),g2=q('आणि डिफेक्ट');
  PANEL(TF,TG,500,390,740,320);
  ICON(TF,TG,500,330,'rupee',{d:130,o:{sfx:'pop_ui',sfxv:.4}});
  TX(TF,TG,500,465,G('Corpus Fund'),{size:66,weight:800,align:'center',w:700});
  TX(g2,TG,960,390,G('आणि'),{size:46,weight:700,align:'center',w:120});
  PANEL(g2,TG,1420,390,740,320);
  ICON(g2,TG,1420,300,'wrench',{d:110});
  TX(q('डिफेक्ट लायबिलिटी'),TG,1420,415,G('Defect Liability'),{size:64,weight:800,align:'center',w:700});
  TX(q('म्हणजे दोष'),TG,1420,495,'म्हणजे दोष दुरुस्तीची जबाबदारी',{size:38,weight:500,align:'center',w:700,color:C.mu});
  TX(q('जुन्या मेंबर्सना'),TG,W/2,640,'जुने Members',{size:44,weight:600,align:'center',w:800,color:C.mu});
  TX(q('जे अॅग्रीमेंटमध्ये'),TG,1180,725,`जे ${G('Agreement')} मध्ये लिहिलं आहे,`,{size:56,weight:700,align:'right',w:1080});
  TX(q('तेच मिळतं'),TG,1205,725,G('तेच मिळतं'),{size:56,weight:800,w:500});
  TX(q('म्हणून हे पॉइंट्स'),TG,W/2,870,`हे Points ${G('Agreement करतानाच')} check करा`,{size:60,weight:800,align:'center',w:1700,o:{sfx:'pop_ui',sfxv:.4}});

  // ---------- H. new people: membership in three months (79.6 - 96.5) ----------
  const TH=q('आणि रेंट');
  TX(TG,TH,1130,190,'बिल्डरने विकलेल्या Flats मध्ये',{size:60,weight:800,align:'right',w:1030});
  TX(q('नवीन लोक'),TH,1152,190,G('नवीन लोक येतात'),{size:60,weight:800,w:600});
  const h1=q('त्यांच्या मेंबरशिपच्या'),h2=q('कमिटीने'),h3=q('मेंबरशिप आणि');
  PANEL(h1,TH,370,480,500,340);
  ICON(h1,TH,370,395,'doc',{d:110,o:{sfx:'pop_ui',sfxv:.4}});
  TX(h1,TH,370,500,'Membership',{size:48,weight:700,align:'center',w:480});
  TX(q('अॅप्लिकेशनवर'),TH,370,565,'Application',{size:48,weight:700,align:'center',w:480});
  ICON(h2,TH,665,480,'arrow',{d:56,plain:true,col:C.gold,sw:5});
  PANEL(h2,TH,960,480,500,340);
  TX(h2,TH,960,375,'Committee',{size:46,weight:600,align:'center',w:480});
  TX(q('तीन महिन्यांत'),TH,960,475,G('3 महिन्यांत'),{size:76,weight:800,align:'center',w:490,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('डिसिजन घेऊन'),TH,960,580,'Decision',{size:50,weight:700,align:'center',w:480});
  ICON(h3,TH,1255,480,'arrow',{d:56,plain:true,col:C.gold,sw:5});
  PANEL(h3,TH,1550,480,500,340);
  TX(h3,TH,1550,400,G('Membership'),{size:54,weight:800,align:'center',w:480});
  TX(q('आणि शेअर'),TH,1550,475,'आणि',{size:38,weight:500,align:'center',w:200,color:C.mu});
  TX(q('शेअर सर्टिफिकेट'),TH,1550,550,G('Share Certificate'),{size:52,weight:800,align:'center',w:490});
  BADGE(q('द्यायचं'),TH,1780,330,'tick',62);
  TX(q('नवीन लोकांना'),TH,W/2,740,'नवीन लोकांना Membership मिळायला त्रास होतो',{size:46,weight:600,align:'center',w:1700});
  TX(q('ही कम्प्लेंट'),TH,W/2,812,'ही Complaint सरकारकडे वारंवार आली होती',{size:40,weight:500,align:'center',w:1700,color:C.mu});
  TX(q('म्हणून हेही'),TH,W/2,900,`म्हणून हेही आता ${G('Rule मध्ये')} आहे`,{size:56,weight:800,align:'center',w:1400});
  BADGE(q('रूलमध्ये आहे'),TH,W/2+500,898,'tick',60);

  // ---------- I. tax: ask your CA (96.5 - 101.8) ----------
  const TI=q('हे झालं');
  CHIP(TH,TI,720,330,'Rent',{size:64,bg:'rgba(255,255,255,.16)',col:'#fff',w:460});
  CHIP(q('कॉर्पस यावर'),TI,1200,330,'Corpus',{size:64,bg:'rgba(255,255,255,.16)',col:'#fff',w:460});
  TX(q('टॅक्स लागतो'),TI,W/2,545,`यावर ${G('Tax')} लागतो का?`,{size:96,weight:800,align:'center',w:1600,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('हा प्रश्न तुमच्या'),TI,W/2,790,`हा प्रश्न तुमच्या ${G('CA')} ला नक्की विचारा`,{size:64,weight:800,align:'center',w:1700});

  // ---------- J. next: the whole journey in a minute (101.8 - end) ----------
  const jq=q('आता संपूर्ण प्रवास');
  ICON(TI,jq,W/2,420,'home',{d:190});
  TX(TI,jq,W/2,640,`हे झालं तुमचं ${G('नवीन घर')}`,{size:74,weight:800,align:'center',w:1500});
  TX(jq,END,W/2,455,'आता संपूर्ण प्रवास,',{size:84,weight:800,align:'center',w:1700});
  TX(q('एका मिनिटात'),END,W/2,620,G('एका मिनिटात'),{size:120,weight:800,align:'center',w:1700,o:{sfx:'pop_ui',sfxv:.4}});
}
