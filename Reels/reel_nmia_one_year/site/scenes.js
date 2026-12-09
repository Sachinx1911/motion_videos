// reel_nmia_one_year: "Studio toy 3D" look. The 3D shots are Blender frames (a/bg/f_####.jpg, made by blender/shots.py,
// frame = round(t*30)); this file only puts the spoken words on top. Every element starts at its word time - 0.12 s.
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
function drawAmb(){}                      // no ambient layer (user rule: voice-synced motion only)
camAt=()=>({s:1,x:0,y:0,r:0});            // no camera sway on the words; the 3D camera moves inside the frames
const INK='#1F2937',RED='#E8473F',GRN='#16A34A',LEAD=.12;
const CUTS=[4.6,10.2,15.25,20.0,28.05,43.5,53.8,66.9,77.6,88.4,97.6,104.55];
const END=110.5;
// entrances, rotated so the same one is not used everywhere: rise / scale / slide
const ENT={rise:(t,lt)=>({dy:(1-E.out(clamp(lt/.35)))*40}),scale:(t,lt)=>({s:lerp(.82,1,E.out(clamp(lt/.3)))}),slide:(t,lt)=>({dx:(E.out(clamp(lt/.35))-1)*70})};
function EL(q,t1,x,y,html,o={}){if(y<700&&!o.abs)y+=110;  // keep the top words below Instagram's top bar and the logo chip
  return A(Object.assign({t0:q-LEAD,t1,x,y,w:o.w||1000,cls:'chipw',html,enter:'fade',din:.28,exit:'fade',dout:.22,float:0,z:40,fn:ENT[o.e||'rise']},o))}
const HD=(q,t1,y,txt,o={})=>EL(q,t1,o.x||540,y,`<div style="font:800 ${o.fs||76}px/1.45 P;color:${o.col||INK};text-shadow:0 2px 0 rgba(255,255,255,.7)">${txt}</div>`,o);
const PL=(q,t1,x,y,txt,o={})=>EL(q,t1,x,y,`<span style="display:inline-block;background:${o.bg||'#fff'};color:${o.col||INK};font:700 ${o.fs||44}px/1.45 P;padding:10px 34px 6px;border-radius:999px;box-shadow:0 10px 24px rgba(31,41,55,.18);white-space:nowrap">${txt}</span>`,Object.assign({e:'scale',sfx:'pop_ui',sfxv:.5},o));
const SRC=(q,t1,y,txt,o={})=>EL(q,t1,o.x||540,y,`<span style="font:600 30px/1.45 P;color:#4B5563;background:rgba(255,255,255,.85);border-radius:12px;padding:6px 18px 3px">${txt}</span>`,Object.assign({z:38},o));
// dark tag: the name comes on its word, the number on the number word
function TAG(qName,qNum,t1,x,y,name,num){return EL(qName,t1,x,y,`<span style="display:inline-block;background:${INK};color:#fff;font:700 40px/1.45 P;padding:10px 26px 6px;border-radius:18px;box-shadow:0 10px 24px rgba(31,41,55,.25);white-space:nowrap">${name}<span class="n" style="color:#FFD25A;opacity:0"> ${num}</span></span>`,
  {e:'scale',sfx:'water_drop',sfxv:.5,draw:(t,lt,o)=>{const n=o.el.querySelector('.n');const p=clamp((t-(qNum-LEAD))/.25);n.style.opacity=p}})}
const BADGE=(q,t1,n)=>EL(q,t1,540,255,`<span style="display:inline-block;width:110px;height:110px;border-radius:50%;background:${RED};color:#fff;font:800 68px/118px P;box-shadow:0 10px 24px rgba(232,71,63,.35)">${n}</span>`,{e:'scale',sfx:'pop_ui',sfxv:.6});
const LOGOROW=(q,t1,y,img,txt)=>EL(q,t1,540,y,`<div style="display:inline-flex;align-items:center;gap:22px;background:#fff;border-radius:26px;padding:16px 34px 14px 20px;box-shadow:0 14px 30px rgba(31,41,55,.2)"><img src="a/${img}" style="height:96px;display:block"><span style="font:800 66px/1.2 P;color:${INK}">${txt}</span></div>`,{e:'rise',sfx:'pop_ui',sfxv:.5});

function buildScenes(){
  // soft dip to the studio grey on every cut
  for(const c of CUTS)A({t0:c-.09,t1:c+.24,x:540,y:960,w:1080,html:`<div style="width:1080px;height:1920px;background:#D8DADF"></div>`,enter:'fade',din:.09,exit:'fade',dout:.22,float:0,z:20});
  // logo chip, whole reel until the outro
  A({t0:0,t1:107.9,x:185,y:285,w:170,enter:'fade',din:.3,exit:'fade',float:0,z:60,html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(0,0,0,.18)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});

  // 1 · hook: the airport, one year
  HD(Q('Navi'),4.5,300,'Navi Mumbai airport',{fs:64});
  HD(Q('एक वर्ष'),4.5,440,'1 वर्ष',{fs:190,col:RED,e:'scale',sfx:'pop_ui',sfxv:.7});
  PL(Q('Ulwe'),6.5,230,1400,'Ulwe');PL(Q('Panvel'),6.5,540,1400,'Panvel');PL(Q('Kharghar'),6.5,860,1400,'Kharghar');
  // 2 · the question
  PL(Q('एकच प्रश्न'),7.4,540,300,'एकच प्रश्न',{e:'rise'});
  HD(Q('दर किती वाढले'),10.1,320,'दर किती वाढले?',{fs:96,e:'scale'});
  PL(Q('घ्यावं'),10.1,290,1400,'घ्यावं',{bg:GRN,col:'#fff',fs:56});
  HD(Q('घ्यावं')+.36,10.1,1400,'की',{fs:48,col:'#4B5563'});
  PL(Q('थांबावं'),10.1,790,1400,'थांबावं',{bg:RED,col:'#fff',fs:56});
  // 3 · three gates
  HD(Q('airport',10.5),15.15,1190,'Airport',{x:204,fs:52,e:'scale'});
  HD(Q('दर',11),15.15,1190,'दर',{x:540,fs:52,e:'scale'});
  HD(Q('तीन checks'),15.15,1190,'3 checks',{x:876,fs:52,e:'scale'});
  HD(Q('सगळं'),15.15,310,'सगळं आकड्यांसह',{fs:72});
  // 4 · 25 Dec 2025, first commercial landing
  PL(Q('आधी airport'),18.3,540,300,'आधी, airport',{e:'rise'});
  HD(Q('पहिलं commercial'),19.95,290,'पहिलं commercial विमान',{fs:62});
  HD(Q('उतरलं'),19.95,400,'उतरलं',{fs:84,col:RED,e:'scale'});
  // 5 · departure board
  HD(Q('अकरा'),27.95,300,'11 महिन्यांत',{fs:72});
  EL(Q('प्रवासी'),27.95,872,812,`<span style="font:700 40px/1.45 P;color:#fff">प्रवासी</span>`,{e:'scale',w:300});
  EL(Q('शहरांना'),27.95,570,996,`<span style="font:700 44px/1.45 P;color:#fff">शहरांना flights</span>`,{e:'slide',w:500});
  sfx(Q('चाळीस')-LEAD,'typing',.5);sfx(Q('पंचेचाळीस')-LEAD,'pop_ui',.5);sfx(Q('Abu')-LEAD,'typing',.4);sfx(Q('पंधरा')-LEAD,'typing',.4);
  // 6-7 · index 2021 = 100 -> Panvel 176, Navi Mumbai 164, +76%
  HD(Q('घरांचे'),35.6,300,'घरांचे दर किती वाढले?',{fs:68});
  SRC(Q('ANAROCK'),43.4,1660,'ANAROCK च्या अहवालानुसार');
  PL(Q('दोन हजार एकवीसचा'),35.6,540,440,'2021 चा दर = 100',{e:'rise'});
  sfx(Q('Panvel',35)-LEAD,'chime_rise',.4);sfx(Q('एकशे चौसष्टवर')-LEAD,'chime_rise',.4);
  HD(Q('पाच वर्षांत'),43.45,290,'5 वर्षांत, Panvel मध्ये',{fs:60});
  HD(Q('शहात्तर टक्के'),43.45,440,'+76%',{fs:200,col:RED,e:'scale',sfx:'pop_ui',sfxv:.8});
  // 8 · average rates on the node map
  HD(Q('सरासरी'),53.7,300,'सरासरी दर',{fs:72});
  PL(Q('दोन हजार पंचवीस मध्ये'),53.7,540,420,'2025 मध्ये',{e:'rise',fs:40});
  TAG(Q('Ulwe',45),Q('चौदा'),53.7,300,1195,'Ulwe','₹14,500');
  TAG(Q('Panvel',48),Q('बारा'),53.7,800,1105,'Panvel','₹12,900');
  TAG(Q('Kharghar',50),Q('सतरा'),53.7,620,780,'Kharghar','₹17,750');
  PL(Q('प्रति चौरस फूट'),53.7,540,1440,'रुपये प्रति चौरस फूट',{e:'rise',fs:40});
  SRC(Q('Ulwe',45),53.7,1530,'स्रोत: InvestoXpert');
  // 9 · the twist: the rise came before the airport opened
  PL(Q('खरी गोष्ट'),55.6,540,300,'खरी गोष्ट',{e:'rise',bg:INK,col:'#fff'});
  HD(Q('ही वाढ'),66.8,290,'ही वाढ बहुतेक',{fs:64});
  HD(Q('airport',56),66.8,400,'airport उघडण्याआधीच',{fs:76,col:RED});
  PL(Q('दोन हजार चोवीस'),64.2,540,1400,'2024 ते 25 · पूर्ण Navi Mumbai',{e:'rise',fs:40});
  PL(Q('फक्त',62),66.8,790,1010,'फक्त ~4%',{bg:RED,col:'#fff',fs:56});
  PL(Q('airport ची'),66.8,540,1340,'Airport ची बातमी',{e:'rise',fs:42});
  PL(Q('दरात'),66.8,540,1445,'दरात आधीच मोजली गेलीय',{e:'rise',fs:42,bg:INK,col:'#fff'});
  // 10 · Panvel supply
  PL(Q('दोन हजार एकवीसपासून'),77.5,540,265,'2021 पासून',{e:'rise',fs:40});
  HD(Q('Panvel',68),77.5,370,'Panvel मध्ये',{fs:68});
  HD(Q('बेचाळीस'),77.5,490,'42,000+ नवी घरं',{fs:88,col:RED,e:'scale'});
  PL(Q('एक्क्याण्णव'),77.5,540,1340,'91% अजून बांधकामात',{fs:48,bg:INK,col:'#fff'});
  PL(Q('पर्याय'),77.5,330,1450,'पर्याय भरपूर',{fs:42});
  PL(Q('घाई'),77.5,770,1450,'घाई नको',{fs:42,bg:GRN,col:'#fff'});
  // 11 · buy or wait: two roads
  HD(Q('घ्यावं',77),88.3,300,'घ्यावं की थांबावं?',{fs:80,e:'scale'});
  PL(Q('राहायला'),88.3,270,810,'राहायला घर',{bg:GRN,col:'#fff',fs:46});
  PL(Q('बजेट'),88.3,270,905,'बजेट बसतंय',{fs:38,e:'rise'});
  PL(Q('वाट'),88.3,290,995,'वाट बघून फायदा नाही',{fs:36,e:'rise'});
  PL(Q('फक्त airport'),88.3,780,810,'फक्त airport च्या नावावर',{fs:36,bg:INK,col:'#fff'});
  PL(Q('तीन गोष्टी'),88.3,540,1440,'तीन गोष्टी तपासा',{bg:RED,col:'#fff',fs:52});
  // 12 · checks 1 and 2
  BADGE(Q('एक Brochure'),92.85,1);
  PL(Q('Brochure'),90.15,540,400,'Brochure चा दर नाही',{e:'rise',fs:44});
  LOGOROW(Q('IGR'),92.85,410,'logo_igr.png','IGR');
  PL(Q('प्रत्यक्ष'),92.85,540,560,'प्रत्यक्ष नोंदवलेले व्यवहार',{e:'rise',fs:44,bg:INK,col:'#fff'});
  BADGE(Q('दोन MahaRERA'),97.5,2);
  LOGOROW(Q('MahaRERA'),97.5,410,'logo_maharera.png','MahaRERA');
  PL(Q('ताबा'),97.5,540,560,'ताबा देण्याची तारीख',{e:'rise',fs:44,bg:INK,col:'#fff'});
  PL(Q('बांधकाम किती'),97.5,540,660,'बांधकाम किती झालंय',{e:'rise',fs:44,bg:INK,col:'#fff'});
  // 13 · check 3 + disclaimer
  BADGE(Q('तीन Airport'),104.45,3);
  HD(Q('Airport दहा'),104.45,390,'Airport 10 मिनिटांवर?',{fs:72});
  PL(Q('वेळ मोजा'),104.45,540,520,'स्वतः वेळ मोजा',{fs:50,bg:RED,col:'#fff'});
  sfx(Q('स्वतः')-LEAD,'pop_ui',.5);
  EL(Q('हे आकडे'),104.45,540,1130,`<div style="display:inline-block;background:rgba(255,255,255,.94);border-radius:24px;padding:18px 36px 12px;box-shadow:0 12px 28px rgba(31,41,55,.18);font:700 42px/1.5 P;color:${INK}">हे आकडे माहितीसाठी<br><span class="s2" style="color:${RED};opacity:0">गुंतवणुकीचा सल्ला नाही</span></div>`,
    {draw:(t,lt,o)=>{o.el.querySelector('.s2').style.opacity=clamp((t-(Q('गुंतवणुकीचा')-LEAD))/.25)}});
  // 14 · comment + follow
  HD(Q('तुमचा node'),END,300,'तुमचा node कोणता?',{fs:76});
  COMMENT_BOX(Q('comment')-LEAD,END,Q('comment')+.25,Q('लिहा'),'Ulwe ✈️',{y:560,placeholder:'Comment करा...'});
  A({t0:Q('SRS')-LEAD,t1:END,x:540,y:1130,w:520,enter:'fade',din:.3,float:0,z:62,fn:ENT.scale,sfx:'pop_ui',sfxv:.5,
    html:`<div style="background:#FBF6EA;border-radius:30px;padding:34px 40px;box-shadow:0 24px 50px rgba(0,0,0,.25)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
  FOLLOW_FLIP(Q('फॉलो')-LEAD,END,Q('फॉलो')+.42,{y:1400,label:'SRS Dwell ला Follow करा →',col:RED});
}
