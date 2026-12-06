// Ch 0 · Hook (60.0 s) · Look A. Every element starts at its spoken word - LEAD (q()); on-screen words = spoken words.
window.CHAPTER='Redevelopment · सुरुवातीपासून शेवटपर्यंत';
const END=60.2;
function buildScenes(){
  // ---------- 1. the questions (0 - 23.3) ----------
  const T1=q('हा व्हिडिओ खास'),tAll=q('तुमच्या मनात'),tOne=q('आज या एकाच');
  TX(0,tOne,96,500,`Redevelopment<br>म्हणजे ${G('नेमकं काय?')}`,{size:98,weight:800,w:820,lh:1.14,o:{din:.01,fn:null}});
  TX(tOne,T1,96,450,`आज या ${G('एकाच video&nbsp;त')}`,{size:70,weight:800,w:820});
  TX(q('तुमचे हे सगळे'),T1,96,580,'तुमचे सगळे doubts clear',{size:58,weight:600,w:820});
  const QS=[['ते कधी करता','cal','कधी करता येतं?'],['प्रोसेस सुरू कोण','flag','Process सुरू कोण करतं, आणि कशी?'],['कोणते डॉक्युमेंट्स','doc','कोणते Documents लागतात?'],
    ['पी-एम-सी म्हणजे कोण','pmc','PMC म्हणजे कोण? कसं select करायचं?'],['बिल्डर कसा निवडायचा','builder','Builder कसा निवडायचा?'],['अॅग्रीमेंटमध्ये काय','pen','Agreement मध्ये काय check करायचं?'],
    ['घर कधी रिकामं','door','घर कधी रिकामं करायचं?'],['नवीन घराची चावी','key','नवीन घराची चावी कधी मिळते?']];
  const tk0=Q('सगळे डाउट्स'),tk1=Q('क्लिअर होतील')+.5;
  QS.forEach(([ph,ic,txt],i)=>{const t0=q(ph),nx=i<QS.length-1?q(QS[i+1][0]):tAll,y=168+i*104;
    S({t0,t1:T1,x:1385,y,w:880,sfx:i%2?null:'pop_ui',sfxv:.35,
      fn:(t,lt)=>({dy:(1-E.out(clamp(lt/.5)))*34,o:1-.5*clamp((t-nx)/.4)+.5*clamp((t-tAll)/.4)}),
      html:`<div style="display:flex;align-items:center;gap:26px;height:84px;padding:0 26px;border-radius:22px;background:${C.card};box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.13)">${DISC(ic,60)}<div style="font:600 38px/1.15 P;white-space:nowrap">${txt}</div></div>`});
    // "सगळे doubts clear होतील": one tick per question, spread over the phrase
    S({t0:tk0+i*(tk1-tk0)/8,t1:T1,x:1385-440+26+30,y,w:60,z:30,din:.25,fn:null,sfx:i===0?'pop_ui':null,sfxv:.4,
      html:`<div style="width:60px;height:60px;border-radius:50%;background:${C.ok};display:flex;align-items:center;justify-content:center">${IC('tick',38,C.navy,6)}</div>`})});

  // ---------- 2. application -> key, 11 steps (23.3 - 33.9) ----------
  const T2=q('आणि हे सगळं नव्या');
  TX(T1,T2,W/2,200,`हा video खास ${G('Redevelopment')} साठीच`,{size:74,weight:800,align:'center',w:1700});
  const ja=q('पहिल्या अॅप्लिकेशनपासून'),jk=q('नवीन घराच्या चावीपर्यंत'),JY=540,X0=330,X1=1590;
  ICON(ja,T2,230,JY,'doc',{d:150});TX(ja,T2,230,JY+125,'पहिलं Application',{size:38,weight:600,align:'center',w:420});
  LINE(ja+.35,Q('चावीपर्यंत')+.45,T2,X0,JY,X1,JY,{col:C.line,sw:6});
  ICON(jk+.5,T2,1690,JY,'key',{d:150,o:{sfx:'pop_ui',sfxv:.4}});TX(jk+.5,T2,1690,JY+125,'नवीन घराची चावी',{size:38,weight:600,align:'center',w:420});
  TX(q('संपूर्ण प्रोसेस'),T2,W/2,JY-120,`${G('संपूर्ण Process')}`,{size:52,weight:700,align:'center',w:800});
  const s0=Q('अकरा स्टेप्समध्ये'),s1=Q('सोप्या भाषेत')-.35;
  for(let i=0;i<11;i++)S({t0:s0-LEAD+i*(s1-s0)/10,t1:T2,x:X0+(i+.5)*(X1-X0)/11,y:JY,w:68,z:20,din:.25,fn:null,sfx:i===0?'pop_ui':null,sfxv:.4,
    html:`<div style="width:68px;height:68px;border-radius:50%;background:${C.gold};color:${C.navy};font:800 32px/72px P;text-align:center">${i+1}</div>`});
  TX(q('अकरा स्टेप्समध्ये'),T2,W/2-30,790,`${G('11')} Steps`,{size:66,weight:800,align:'right',w:600});
  TX(q('स्टेप बाय स्टेप'),T2,W/2+30,790,'Step by step',{size:66,weight:600,w:600});
  TX(q('सोप्या भाषेत'),T2,W/2,895,'सोप्या भाषेत',{size:50,weight:600,align:'center',w:800,color:C.mu});

  // ---------- 3. new rules: 30 Sep 2026, 2019 cancelled (33.9 - 45.3) ----------
  const T3=q('मी कोणत्याही'),r1=q('कारण तीस'),r2=q('आणि दोन हजार एकोणीसचे');
  TX(T2,T3,W/2,190,`आणि हे सगळं ${G('नव्या Rules')} प्रमाणे`,{size:74,weight:800,align:'center',w:1700});
  PANEL(r1,T3,540,610,780,520);ICON(r1,T3,540,450,'cal',{d:120});
  TX(q('तीस सप्टेंबर'),T3,540,600,G('30 सप्टेंबर 2026'),{size:80,weight:800,align:'center',w:760});
  TX(q('महाराष्ट्र सरकारने'),T3,540,705,'महाराष्ट्र सरकार',{size:46,weight:600,align:'center',w:760});
  TX(q('रीडेव्हलपमेंटचे नियम बदलले'),T3,540,785,'Redevelopment चे नियम बदलले',{size:40,weight:500,align:'center',w:760,color:C.mu});
  PANEL(r2,T3,1380,610,780,520);ICON(r2,T3,1380,450,'rules',{d:120,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(q('दोन हजार एकोणीसचे'),T3,1380,600,'2019',{size:104,weight:800,align:'center',w:760});
  TX(q('जुने रूल्स'),T3,1380,705,'जुने Rules',{size:46,weight:600,align:'center',w:760});
  CHIP(q('रद्द झाले'),T3,1380,795,'रद्द',{size:40,bg:C.bad,o:{sfx:'pop_ui',sfxv:.45}});

  // ---------- 4. whose side (45.3 - 50.6) ----------
  const T4=q('आणि एक रूल असा');
  ICON(T3,T4,520,470,'builder',{d:190,bg:'rgba(255,255,255,.14)',col:'#fff'});
  TX(q('बिल्डरच्या बाजूने'),T4,520,650,'Builder च्या बाजूने',{size:52,weight:600,align:'center',w:800});
  BADGE(q('बोलत नाही'),T4,520+72,470-72,'cross',70);
  ICON(q('मी बोलतो'),T4,1400,470,'home',{d:190});
  TX(q('फ्लॅट ओनरच्या बाजूने'),T4,1400,650,'Flat Owner च्या बाजूने',{size:52,weight:600,align:'center',w:800});
  TX(q('तुमच्या बाजूने'),T4,1400,770,G('तुमच्या बाजूने'),{size:76,weight:800,align:'center',w:800});

  // ---------- 5. the open loop (50.6 - end) ----------
  TX(T4,END,W/2,185,`एक ${G('Rule')} असा आहे`,{size:78,weight:800,align:'center',w:1700});
  TX(q('जो माहीत नसेल'),END,W/2,295,'जो माहीत नसेल, तर',{size:46,weight:500,align:'center',w:1200,color:C.mu});
  const h0=q('तर तुम्ही घर'),h1=q('भाड्याच्या घरात');
  ICON(h0,END,420,540,'home',{d:170});TX(q('घर रिकामं करून'),END,420,680,'घर रिकामं',{size:46,weight:600,align:'center',w:600});
  LINE(Q('घर रिकामं करून'),Q('भाड्याच्या घरात')+.3,END,540,540,1380,540,{col:C.gold,sw:5,dash:'4 18'});
  TX(q('वर्षानुवर्षं'),END,960,470,G('वर्षानुवर्षं'),{size:54,weight:700,align:'center',w:600});
  ICON(h1,END,1500,540,'door',{d:170,bg:C.bad});TX(h1,END,1500,680,'भाड्याच्या घरात अडकू शकता',{size:46,weight:600,align:'center',w:760});
  TX(q('तो कोणता'),END,W/2,820,G('तो कोणता?'),{size:84,weight:800,align:'center',w:900});
  TX(q('ते पुढे सांगतो'),END,W/2,915,'पुढे सांगतो',{size:44,weight:600,align:'center',w:900,color:C.mu});
}
