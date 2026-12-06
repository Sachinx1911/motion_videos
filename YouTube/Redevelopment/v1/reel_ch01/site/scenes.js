// Ch 1 · Redevelopment कधी करता येतं? (117.1 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='1 · Redevelopment कधी करता येतं?';
const END=117.3;
const NB='#203a75';                                   // solid navy chip (sits on a track line)
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
function buildScenes(){
  // ---------- A. roadmap title (0 - 4.5) ----------
  const TA=q('रीडेव्हलपमेंट चार ट्रॅक्सवर');
  TX(0,TA,W/2,430,'सुरुवात करण्याआधी',{size:50,weight:500,align:'center',w:1200,color:C.mu,o:{din:.2}});
  TX(q('संपूर्ण प्रोसेसचा'),TA,W/2,545,`संपूर्ण Process चा ${G('Roadmap')}`,{size:100,weight:800,align:'center',w:1700});

  // ---------- B. four tracks (4.5 - 25.4) ----------
  const TB=q('आणि हा नवा आदेश');
  TX(TA,TB,96,195,`Redevelopment · ${G('4 Tracks')} · एकाच वेळी`,{size:64,weight:800,w:1600});
  const LN=[['पहिला','सोसायटी ट्रॅक','Society Track','people',[['मीटिंग्स','Meetings'],['व्होटिंग','Voting']]],
    ['दुसरा','टेक्निकल ट्रॅक','Technical Track','audit',[['ऑडिट आणि','Audit'],['प्लॅन्स','Plans']]],
    ['तिसरा','फायनान्शियल ट्रॅक','Financial Track','rupee',[['एरिया','Area'],['रेंट','Rent'],['गॅरंटी','Guarantee']]],
    ['चौथा','लीगल ट्रॅक','Legal Track','scale',[['डॉक्युमेंट्स आणि','Documents'],['अॅग्रीमेंट्स','Agreements']]]];
  const X0=640,X1=1800,run0=Q('हे चारही'),run1=Q('तरच प्रोजेक्ट');
  LN.forEach(([ord,ph,name,ic,chips],i)=>{const y=345+i*140;
    LINE(Q('एकाच वेळी')-.1,Q('पहिला')-.25,TB,X0,y,X1,y,{col:C.line,sw:6});           // all four draw together on "एकाच वेळी पुढे जातं"
    ICON(q(ord),TB,140,y,ic,{d:92,o:{sfx:'pop_ui',sfxv:.4}});
    TX(q(ph),TB,210,y,name,{size:44,weight:700,w:420});
    chips.forEach(([cp,ct],k)=>CHIP(q(cp),TB,820+k*330,y,ct,{size:36,bg:NB,col:'#fff',w:320,o:{z:12}}));
    LINE(run0,run1,TB,X0,y,X1,y,{col:C.gold,sw:6,z:9})});                              // "चारही tracks एकत्र नीट चालले": all four run to the end together
  TX(q('तरच प्रोजेक्ट'),TB,W/2,905,`Project ${G('वेळेत पूर्ण')}`,{size:58,weight:800,align:'center',w:900});
  BADGE(q('पूर्ण होतो'),TB,W/2+330,903,'tick',64);

  // ---------- C. the order covers builder / self / group / cluster (25.4 - 33.6) ----------
  const TC=q('आता पहिला प्रश्न');
  TX(TB,TC,W/2,215,`हा ${G('नवा आदेश')}`,{size:84,weight:800,align:'center',w:1200});
  [['बिल्डरसोबतच्या','builder','Builder'],['सेल्फ','self','Self'],['ग्रुप','group','Group'],['क्लस्टर','cluster','Cluster']].forEach(([ph,ic,nm],i)=>{const x=330+i*420,t=q(ph);
    PANEL(t,TC,x,560,370,380);ICON(t,TC,x,500,ic,{d:150,bg:i?C.gold:'rgba(255,255,255,.14)',col:i?C.navy:'#fff'});
    TX(t,TC,x,665,nm,{size:50,weight:700,align:'center',w:360});
    BADGE(q('लागू आहे')+i*.12,TC,x+150,405,'tick',60)});
  CHIP(q('लागू आहे'),TC,W/2,860,'Redevelopment ला लागू',{size:40,w:900});

  // ---------- D. when? two conditions (33.6 - 58.4) ----------
  const TD=q('मग बिल्डिंग धोकादायक'),dq=q('रीडेव्हलपमेंट नेमकं कधी'),c1=q('सक्षम ऑथॉरिटीने'),c2=q('आणि डी-सी-आर');
  CHIP(TC,dq,W/2,500,'आता पहिला प्रश्न',{size:48,w:900});
  TX(dq,TD,W/2,190,`Redevelopment ${G('नेमकं कधी')} करता येतं?`,{size:70,weight:800,align:'center',w:1750});
  TX(q('नवा रूल एकदम'),c1,W/2,520,'नवा Rule एकदम clear आहे',{size:62,weight:600,align:'center',w:1400});
  PANEL(c1,TD,500,545,740,400);
  TX(c1,TD,180,415,'सक्षम Authority ने',{size:40,weight:500,w:560,color:C.mu});
  ICON(c1,TD,790,430,'warn',{d:96,plain:true,col:C.gold,sw:3});
  TX(q('तुमची बिल्डिंग धोकादायक'),TD,180,525,`Building ${G('धोकादायक')}`,{size:62,weight:800,w:700});
  TX(q('किंवा राहण्यासाठी'),TD,180,640,'किंवा राहण्यासाठी Unsafe declare',{size:38,weight:600,w:700});
  TX(c2,TD,960,545,G('आणि'),{size:46,weight:700,align:'center',w:120});
  PANEL(c2,TD,1420,545,740,400);
  TX(q('डी-सी-आर'),TD,1100,425,G('DCR'),{size:84,weight:800,w:400});
  TX(q('डेव्हलपमेंट कंट्रोल'),TD,1100,525,'Development Control Regulations',{size:36,weight:500,w:700,color:C.mu});
  TX(q('तुमची सोसायटी एलिजिबल'),TD,1100,640,`Society ${G('Eligible')}`,{size:58,weight:800,w:700});
  const dn=q('म्हणजे बिल्डिंग फक्त');
  TX(q('तर जनरल बॉडी'),dn,W/2,860,`General Body ${G('Redevelopment चा निर्णय')} घेऊ शकते`,{size:54,weight:700,align:'center',w:1750});
  BADGE(q('दोन्ही कंडिशन्स'),TD,860,355,'tick',64);BADGE(q('दोन्ही कंडिशन्स')+.3,TD,1780,355,'tick',64);
  TX(dn,TD,W/2-20,860,'Building फक्त जुनी आहे,',{size:52,weight:600,align:'right',w:860});
  TX(q('एवढं पुरेसं नाही'),TD,W/2+20,860,BAD('एवढं पुरेसं नाही'),{size:52,weight:800,w:860});

  // ---------- E. structural audit (58.4 - 75.4) ----------
  const TE=q('आता नवी मुंबईचं');
  TX(TD,TE,W/2,185,`Building धोकादायक आहे की नाही, ${G('हे कसं कळतं?')}`,{size:60,weight:800,align:'center',w:1750});
  ICON(q('त्याची सुरुवात'),TE,380,500,'audit',{d:210});
  TX(q('स्ट्रक्चरल ऑडिटने'),TE,380,680,G('Structural Audit'),{size:56,weight:800,align:'center',w:640});
  const e1=q('स्ट्रक्चरल इंजिनिअर'),sc0=Q('बिल्डिंग चेक करतो'),sc1=Q('आणि त्याच्या रिपोर्टमध्ये');
  ICON(e1,TE,960,480,'bldg',{d:250,plain:true,sw:2.2});
  S({t0:sc0-LEAD,t1:sc1+.3,x:960,y:390,w:290,z:20,din:.2,fn:(t)=>({dy:190*E.inout(clamp((t-sc0)/(sc1-sc0)))}),    // scan line: goes down the building while "building check करतो" is said
    html:`<div style="height:5px;border-radius:3px;background:${C.gold};box-shadow:0 0 22px ${C.gold}"></div>`});
  TX(e1,TE,960,680,'Structural Engineer',{size:46,weight:700,align:'center',w:640});
  TX(q('बिल्डिंग चेक करतो'),TE,960,745,'Building check करतो',{size:38,weight:500,align:'center',w:640,color:C.mu});
  const rp=q('आणि त्याच्या रिपोर्टमध्ये');
  PANEL(rp,TE,1540,520,560,440);ICON(rp,TE,1360,385,'report',{d:84,plain:true,col:C.gold,sw:3});
  TX(q('रिपोर्टमध्ये'),TE,1425,385,'Report',{size:50,weight:700,w:360});
  const k1=q('सी-वन'),k3=q('सी-थ्री');
  [['C1',k1],['C2',(k1+k3)/2],['C3',k3]].forEach(([c,t],i)=>CHIP(t,TE,1380+i*160,520,c,{size:44,w:160,o:{sfx:i===0?'pop_ui':null,sfxv:.4}}));
  TX(q('कॅटेगरी मिळते'),TE,1540,650,'Category',{size:48,weight:700,align:'center',w:520});
  const dt=q('ते डिटेलमध्ये');
  TX(q('या कॅटेगरीज'),dt,W/2,880,'या Categories नेमकं काय सांगतात?',{size:46,weight:600,align:'center',w:1400});
  CHIP(dt,TE,W/2,880,'Detail मध्ये · पुढच्या व्हिडिओत',{size:40,bg:NB,col:'#fff',w:1100});

  // ---------- F. Navi Mumbai example (75.4 - 93.0) ----------
  const TF=q('आणि इथे पहिला'),f1=q('सिडकोने बांधलेली'),f2=q('किंवा एन-एम-एम-सी');
  ICON(TE,TF,W/2-430,188,'pin',{d:84});
  TX(TE,TF,W/2+40,190,`${G('नवी मुंबई')}चं उदाहरण`,{size:74,weight:800,align:'center',w:900});
  CHIP(q('यू-डी-सी-पी-आर'),TF,W/2,300,'UDCPR नुसार',{size:34,bg:NB,col:'#fff'});
  PANEL(f1,TF,500,570,740,360);
  TX(f1,TF,180,480,'CIDCO ने बांधलेली Building',{size:44,weight:600,w:700});
  TX(q('तीस वर्षांपेक्षा'),TF,180,610,`${G('30 वर्षांपेक्षा')} जुनी`,{size:72,weight:800,w:700,o:{sfx:'pop_ui',sfxv:.4}});
  TX(f2,TF,960,570,G('किंवा'),{size:46,weight:700,align:'center',w:140});
  PANEL(f2,TF,1420,570,740,360);
  TX(q('एन-एम-एम-सी'),TF,1100,480,'NMMC Commissioner नी',{size:44,weight:600,w:700});
  TX(q('धोकादायक म्हणून'),TF,1100,610,`${G('धोकादायक')} declare`,{size:68,weight:800,w:700});
  const fo=q('तर रीडेव्हलपमेंटचा मार्ग'),fx=q('हे नवी मुंबईचं');
  TX(fo,fx,W/2,845,`Redevelopment चा ${G('मार्ग खुला')}`,{size:58,weight:800,align:'center',w:1400});
  LINE(Q('तर रीडेव्हलपमेंटचा मार्ग'),Q('खुला होतो')+.5,fx,460,910,1460,910,{col:C.gold,sw:6});
  TX(fx,TF,W/2,835,'हे नवी मुंबईचं उदाहरण आहे',{size:44,weight:600,align:'center',w:1400,color:C.mu});
  TX(q('तुमच्या शहरात'),TF,W/2,905,`तुमच्या शहरात Rules ${G('वेगळे')} असू शकतात`,{size:52,weight:700,align:'center',w:1500});

  // ---------- G. repair or redevelopment (93.0 - 109.3) ----------
  const TG=q('पण ऑडिटनंतर'),g1=q('रिपेअर'),g2=q('की रीडेव्हलपमेंट');
  CHIP(TF,TG,W/2,180,'पहिला खरा प्रश्न',{size:40,w:800});
  ICON(g1,TG,520,370,'wrench',{d:180,o:{sfx:'pop_ui',sfxv:.4}});TX(g1,TG,520,515,'Repair',{size:80,weight:800,align:'center',w:700});
  TX(g2,TG,960,370,'की',{size:60,weight:600,align:'center',w:160,color:C.mu});
  ICON(g2,TG,1400,370,'crane',{d:180,bg:'rgba(255,255,255,.14)',col:'#fff'});TX(g2,TG,1400,515,'Redevelopment?',{size:80,weight:800,align:'center',w:800});
  TX(q('कधी कधी रिपेअरिंग'),TG,520,600,G('कधी कधी Repairing पुरेसं'),{size:40,weight:600,align:'center',w:760});
  TX(q('म्हणून ऑडिट रिपोर्ट'),TG,W/2,715,'Audit Report वाचल्याशिवाय',{size:46,weight:600,align:'center',w:1500});
  TX(q('आणि तुमची सोसायटी एलिजिबल'),TG,W/2,790,'Society Eligible आहे की नाही, check केल्याशिवाय',{size:46,weight:600,align:'center',w:1700});
  TX(q('कोणत्याही बिल्डरशी'),TG,W/2,885,`Builder शी बोलणी सुरू करू ${BAD('नका')}`,{size:62,weight:800,align:'center',w:1500});
  BADGE(q('करू नका'),TG,W/2-520,883,'cross',66);

  // ---------- H. next: whose land? (109.3 - end) ----------
  const hq=q('आधी एक प्रश्न');
  TX(TG,hq,W/2,500,`Audit नंतर लगेच Builder ला बोलवायचं ${BAD('नाही')}`,{size:64,weight:800,align:'center',w:1750});
  CHIP(hq,END,W/2,270,'आधी एक प्रश्न',{size:44,w:800});
  ICON(q('तुमची जमीन'),END,W/2,480,'plot',{d:190,o:{sfx:'pop_ui',sfxv:.4}});
  TX(q('तुमची जमीन'),END,W/2,720,`तुमची जमीन नेमकी ${G('कोणाच्या नावावर')} आहे?`,{size:74,weight:800,align:'center',w:1750});
}
