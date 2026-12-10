// Ch 10 · 11 Steps एका मिनिटात + प्रश्न (76.1 s) · Look A. Every element starts at its spoken word - LEAD (q()).
window.CHAPTER='10 · 11 Steps एका मिनिटात';
const END=76.3;
const NB='#203a75';
const BAD=s=>`<span style="color:${C.bad}">${s}</span>`;
ICP.comment='<path d="M10 12h44v30H30L18 54V42h-8z"/><path d="M20 23h24M20 31h14"/>';
ICP.bell='<path d="M16 44V30a16 16 0 0 1 32 0v14l5 6H11z"/><path d="M27 54a5 5 0 0 0 10 0M32 10v4"/>';
ICP.share='<circle cx="46" cy="14" r="7"/><circle cx="16" cy="32" r="7"/><circle cx="46" cy="50" r="7"/><path d="M22 29l18-11M22 35l18 11"/>';
ICP.bookmark='<path d="M18 8h28v48L32 44 18 56z"/>';
// numbered gold disc (same language as Ch 0 scene 2)
function NUM(t0,t1,x,y,n,d=80,o={}){return S(Object.assign({t0,t1,x,y,w:d,z:20,din:.25,fn:null,
  html:`<div style="width:${d}px;height:${d}px;border-radius:50%;background:${C.gold};color:${C.navy};font:800 ${d*.47}px/${d*1.06}px P;text-align:center;box-shadow:0 10px 24px rgba(0,0,0,.25)">${n}</div>`},o))}
function buildScenes(){
  // ---------- A. 11 steps (0 - 23.2) ----------
  const TA=q('आणि तीन गोल्डन');
  TX(0,TA,W/2,190,`${G('11')} Steps`,{size:78,weight:800,align:'center',w:900,o:{din:.2}});
  // cues.js interpolates the words between 12.8 and 17.1 s (सात ... नऊ); these four starts are measured from the voice file (silence gaps + cue_words.json)
  const FIX={7:[null,13.42],8:[14.92,15.48],9:[17.28,null]};
  const ST=[['एक','स्ट्रक्चरल ऑडिट','Structural Audit'],['दोन','डॉक्युमेंट्स आणि जमीन','Documents आणि जमीन'],['तीन','मेंबर्सचं अॅप्लिकेशन','Members चं Application'],
    ['चार','पहिली स्पेशल','पहिली Special General Meeting'],['पाच','पी-एम-सी आणि प्रोजेक्ट','PMC आणि Project Report'],['सहा','टेंडर','Tender'],
    ['सात','बिल्डर सिलेक्शनची','Builder Selection ची Meeting'],['आठ','डी-ए आणि','DA आणि PAAA'],['नऊ','अप्रूव्हल्स आणि','Approvals आणि घर रिकामं'],
    ['दहा','कन्स्ट्रक्शन','Construction'],['अकरा','फ्लॅट अलॉटमेंट','Flat Allotment आणि OC']];
  ST.forEach(([nw,ph,name],i)=>{const n=i+1,col=i<6?0:1,row=i<6?i:i-6,x=col?1030:150,y=325+row*112,f=FIX[n]||[];
    const tn=(f[0]||Q(nw,i===10?20:-1))-LEAD,tp=(f[1]||Q(ph))-LEAD;
    NUM(tn,TA,x,y,n,80,{sfx:i%3===0?'pop_ui':null,sfxv:.4});
    TX(tp,TA,x+70,y,name,{size:44,weight:700,w:780})});

  // ---------- B. 3 golden rules (23.2 - 39.0) ----------
  const TB=q('आता तुमची पाळी');
  TX(TA,TB,W/2,185,`${G('3 Golden Rules')}`,{size:78,weight:800,align:'center',w:1200});
  TX(q('जे कधीही'),TB,W/2,275,`जे कधीही विसरायचे ${BAD('नाहीत')}`,{size:44,weight:600,align:'center',w:1200,color:C.mu});
  const CX=[376,960,1544],CY=610,r1=q('एक',25),r2=q('दोन',30),r3=q('तीन',36);
  [r1,r2,r3].forEach((t,i)=>{PANEL(t,TB,CX[i],CY,560,540);NUM(t,TB,CX[i],420,i+1,92,{sfx:'pop_ui',sfxv:.4})});
  const ctr=(sz,wt=800)=>({size:sz,weight:wt,align:'center',w:540});
  // rule 1
  TX(q('एकावन्न टक्के'),TB,CX[0],565,G('51%'),ctr(116));
  TX(q('एकूण मेंबर्सवर'),TB,CX[0],685,'एकूण Members वर',ctr(50,700));
  TX(q('फक्त हजर'),TB,CX[0],790,`फक्त हजर असलेल्यांवर ${BAD('नाही')}`,ctr(38,600));
  // rule 2
  TX(q('रजिस्टर्ड'),TB,CX[1],555,G('Registered PAAA'),ctr(58));
  TX(q('आधी',34),TB,CX[1],650,'आधी',ctr(48,600));
  TX(q('घर रिकामं नाही'),TB,CX[1],780,`घर रिकामं ${BAD('नाही')}`,ctr(62));
  // rule 3
  TX(q('ओ-सी आधी'),TB,CX[2],565,G('OC'),ctr(116));
  TX(q('आधी',37),TB,CX[2],665,'आधी',ctr(48,600));
  TX(q('चावी नाही'),TB,CX[2],780,`चावी ${BAD('नाही')}`,ctr(62));

  // ---------- C. comment CTA (39.0 - 49.4) ----------
  const TC=q('पुढच्या व्हिडिओंमध्ये प्रत्येक');
  CHIP(TB,TC,W/2,185,'आता तुमची पाळी',{size:44,w:800});
  TX(q('तुमची सोसायटी आत्ता'),TC,W/2,310,`तुमची Society आत्ता ${G('कोणत्या Step वर')} आहे?`,{size:70,weight:800,align:'center',w:1750});
  const d0=Q('एक ते अकरा'),d1=Q('पैकी',d0);
  for(let i=0;i<11;i++)NUM(d0-LEAD+i*(d1-d0-.15)/10,TC,360+i*124,455,i+1,84,{sfx:i===0?'pop_ui':null,sfxv:.4});
  TX(q('पैकी',d0),TC,765,585,`${G('1 ते 11')} पैकी`,{size:58,weight:700,align:'right',w:700});
  TX(q('नंबर कमेंट'),TC,790,585,`Number ${G('Comment')} करा`,{size:58,weight:800,w:800});
  // comment box: the line is "typed" while it is spoken
  const cb=q('आणि जिथे अडकलात'),ty0=Q('जिथे अडकलात'),ty1=Q('लिहा')+.35;
  PANEL(cb,TC,W/2,745,1300,130,{bg:'rgba(255,255,255,.10)'});
  ICON(cb,TC,W/2-570,745,'comment',{d:72,plain:true,col:C.gold,sw:3.2});
  S({t0:ty0-LEAD,t1:TC,x:W/2+50,y:745,w:1080,z:12,din:.15,fn:null,
    html:`<div class="ty" style="font:600 50px/1.25 P;color:#fff;white-space:nowrap;clip-path:inset(-10% 100% -10% 0)">जिथे अडकलात, तो प्रश्न लिहा</div>`,
    draw:(t,lt,oo)=>{const p=clamp((t-ty0)/(ty1-ty0));oo.el.querySelector('.ty').style.clipPath=`inset(-10% ${(100-p*100).toFixed(1)}% -10% 0)`}});
  TX(q('निवडक प्रश्नांची'),TC,W/2,890,`निवडक प्रश्नांची ${G('उत्तरं')} पुढच्या व्हिडिओंमध्ये`,{size:50,weight:700,align:'center',w:1600});

  // ---------- D. next videos + save (49.4 - 61.1) ----------
  const TD=q('शेवटी एक गोष्ट');
  TX(TC,TD,W/2,185,'पुढच्या व्हिडिओंमध्ये',{size:72,weight:800,align:'center',w:1400});
  TX(q('प्रत्येक स्टेप'),TD,W/2,275,`प्रत्येक Step ${G('Detail मध्ये')}`,{size:48,weight:600,align:'center',w:1200});
  [['पी-एम-सी कसा','pmc','PMC कसा निवडायचा'],['टेंडर आणि बिल्डर','doc','Tender आणि<br>Builder Selection'],['अॅग्रीमेंट्स','pen','Agreements']].forEach(([ph,ic,nm],i)=>{const t=q(ph,50);
    PANEL(t,TD,CX[i],525,560,340);ICON(t,TD,CX[i],455,ic,{d:130,o:{sfx:i===0?'pop_ui':null,sfxv:.4}});
    TX(t,TD,CX[i],620,nm,{size:44,weight:700,align:'center',w:540,lh:1.2})});
  const sv=q('हा व्हिडिओ सेव्ह');
  ICON(sv,TD,220,845,'bookmark',{d:110,o:{sfx:'pop_ui',sfxv:.4}});
  TX(sv,TD,310,845,`हा Video ${G('Save')} करा`,{size:62,weight:800,w:640});
  TX(q('तुमच्या सोसायटीची पुढची'),TD,1000,810,'तुमच्या Society ची पुढची Meeting येईल,',{size:40,weight:600,w:830});
  TX(q('तेव्हा तो पुन्हा'),TD,1000,880,`तेव्हा तो ${G('पुन्हा बघा')}`,{size:50,weight:700,w:830});

  // ---------- E. disclaimer (61.1 - 70.4) ----------
  const TE=q('व्हिडिओ उपयोगी वाटला');
  CHIP(TD,TE,W/2,185,'शेवटी एक गोष्ट',{size:44,w:800});
  TX(q('हा व्हिडिओ इन्फॉर्मेशनसाठी'),TE,W/2,305,`हा Video ${G('Information')} साठी आहे,`,{size:66,weight:800,align:'center',w:1700});
  TX(q('लीगल अॅडव्हाइस'),TE,W/2,410,`Legal Advice ${BAD('नाही')}`,{size:76,weight:800,align:'center',w:1400});
  BADGE(q('नाही',65),TE,W/2-390,408,'cross',66);
  TX(q('तुमच्या सोसायटीसाठी'),TE,W/2,535,'तुमच्या Society साठी',{size:44,weight:600,align:'center',w:1200,color:C.mu});
  [['वकील','scale','वकील'],['पी-एम-सी','pmc','PMC'],['सी-ए','rupee','CA']].forEach(([ph,ic,nm],i)=>{const x=560+i*400,t=q(ph,66);
    ICON(t,TE,x,665,ic,{d:140});TX(t,TE,x,785,nm,{size:52,weight:800,align:'center',w:380})});
  TX(q('यांचा सल्ला'),TE,W/2,890,`यांचा ${G('सल्ला घ्या')}`,{size:58,weight:800,align:'center',w:1200});

  // ---------- F. subscribe + share end card (70.4 - end) ----------
  TX(TE,END,W/2,190,'Video उपयोगी वाटला, तर',{size:60,weight:700,align:'center',w:1400});
  S({t0:TE,t1:END,x:W/2,y:440,w:300,html:`<img src="a/logo_white.png" style="width:300px;display:block">`});
  const sb=q('सबस्क्राइब'),wa=q('तुमच्या सोसायटीच्या व्हॉट्सअॅप');
  ICON(sb,END,250,760,'bell',{d:120,o:{sfx:'pop_ui',sfxv:.4}});
  CHIP(sb,END,560,760,'Subscribe करा',{size:58,w:560});
  ICON(wa,END,1000,760,'share',{d:120,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(wa,END,1090,725,'Society च्या WhatsApp Group वर',{size:42,weight:600,w:700});
  TX(q('शेअर करा'),END,1090,800,`${G('Share')} करा`,{size:64,weight:800,w:700});
}
