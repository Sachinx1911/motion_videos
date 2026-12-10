// reel_nmia_one_year, 2D rebuild (9 Dec 2026): "2D engine + Blender cut-outs".
// The full-Blender 3D version was rejected; this is our regular style: one big object centre stage, title slot (y 450),
// hero slot (y ~1000), caption slot (y ~1520), text on the spoken word (Q() - LEAD), runway progress bar, big plane fly-through cuts.
// Cut-outs: a/cut/*.png, keyed out of the old Blender frames by ../cut3d.py. Charts (bars, price line) are drawn here.
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const INK='#1F2937',RED='#E8473F',GRN='#16A34A',CHAR='#2F3034',GREY='#9CA3AF',LEAD=.12;
const L=q=>q-LEAD;
const END=110.5;
const SH='drop-shadow(0 26px 22px rgba(31,41,55,.22)) drop-shadow(0 4px 6px rgba(31,41,55,.12))';
const hud=()=>document.getElementById('hud');
// soft spotlight that breathes slowly (keeps the studio alive between beats)
function drawAmb(c,t){const k=.5+.5*Math.sin(t*.6);const g=c.createRadialGradient(540,980,60,540,980,820);
  g.addColorStop(0,`rgba(255,255,255,${.22+.08*k})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  const f=c.createLinearGradient(0,1500,0,1920);f.addColorStop(0,'rgba(31,41,55,0)');f.addColorStop(1,'rgba(31,41,55,.06)');c.fillStyle=f;c.fillRect(0,1500,1080,420)}
camAt=t=>{let s=1+Math.sin(t*.37)*.006,x=Math.sin(t*.23)*4,y=Math.cos(t*.29)*4,r=0;
  for(const c of CAM){const d=t-c.t;if(d<0||d>1.2)continue;if(c.type==='p')s+=c.a*Math.exp(-d*6)*Math.sin(Math.min(d*20,Math.PI/2));
    if(c.type==='s'){const k=c.a*Math.exp(-d*7);x+=Math.sin(d*90)*k;y+=Math.cos(d*77)*k}}return {s,x,y,r}};

// ---------- helpers ----------
const RP=(s,bg=RED)=>`<span style="display:inline-block;background:${bg};color:#fff;border-radius:18px;padding:4px 22px 0;box-shadow:0 10px 22px rgba(232,71,63,.25)">${s}</span>`;
// title slot: one item per beat, its text swaps on the words
const TITLE=(t1,list,o={})=>A({t0:list[0][0],t1,x:540,y:o.y||450,w:1040,cls:'chipw',html:'',enter:'up',din:.4,exit:'fade',dout:.25,float:0,z:50,sfx:'pop_ui',sfxv:.35,
  texts:list.map(([t,h])=>[t,`<div style="font:800 ${o.fs||64}px/1.42 P;color:${INK};text-shadow:0 2px 0 rgba(255,255,255,.8)">${h}</div>`])});
const PILLX=(t0,t1,x,y,txt,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1000,cls:'chipw',html:`<span style="display:inline-block;background:${o.bg||'#fff'};color:${o.col||INK};font:700 ${o.fs||46}px/1.45 P;padding:12px 36px 6px;border-radius:999px;box-shadow:0 12px 26px rgba(31,41,55,.18);white-space:nowrap">${txt}</span>`,
  enter:'pop',din:.35,exit:'fade',dout:.22,float:.15,z:52,sfx:'pop_ui',sfxv:.35},o));
const CAP=(t0,t1,txt,o={})=>PILLX(t0,t1,o.x||540,o.y||1525,txt,o);
const HERO=(t0,t1,img,w,o={})=>A(Object.assign({t0,t1,x:540,y:1010,w,img:'cut/'+img+'.png',filter:SH,enter:'rise',din:.55,exit:'fade',dout:.3,float:.25,z:30,sfx:'pop_ui',sfxv:.25},o));
const SRC=(t0,t1,y,txt)=>A({t0,t1,x:540,y,w:900,cls:'chipw',html:`<span style="font:600 30px/1.45 P;color:#4B5563;background:rgba(255,255,255,.88);border-radius:12px;padding:6px 18px 2px">${txt}</span>`,enter:'fade',din:.3,exit:'fade',dout:.2,float:0,z:48});
// orange ring = marks a place (the only use of the accent outline)
const RING=(t0,t1,x,y,r=46)=>A({t0,t1,x,y,w:r*2+20,cls:'noshadow',html:`<div style="width:${r*2}px;height:${r*2}px;margin:10px;border-radius:50%;border:9px solid #FF8A2A;box-sizing:border-box;box-shadow:0 0 0 6px rgba(255,138,42,.25)"></div>`,
  enter:'pop',din:.35,exit:'fade',dout:.2,float:0,z:44,sfx:'water_drop',sfxv:.35,fn:(t,lt)=>({s:1+Math.max(0,Math.sin(lt*4))*.08})});
function TAG(qName,qNum,t1,x,y,name,num){return A({t0:L(qName),t1,x,y,w:520,cls:'chipw',html:`<span style="display:inline-block;background:${INK};color:#fff;font:700 40px/1.45 P;padding:10px 26px 4px;border-radius:18px;box-shadow:0 10px 24px rgba(31,41,55,.25);white-space:nowrap">${name}<span class="n" style="color:#FFD25A;display:none"> ${num}</span></span>`,
  enter:'pop',din:.3,exit:'fade',dout:.2,float:0,z:50,draw:(t,lt,o)=>{const n=o.el.querySelector('.n');const on=t>=L(qNum);if(o.on!==on){o.on=on;n.style.display=on?'inline':'none'}},
  fn:t=>({s:1+Math.max(0,Math.sin(clamp((t-L(qNum))/.3)*Math.PI))*.12})})}
const BADGE=n=>`<span style="display:inline-block;width:96px;height:96px;border-radius:50%;background:${RED};color:#fff;font:800 58px/104px P;text-align:center;vertical-align:middle;margin-right:18px;box-shadow:0 10px 22px rgba(232,71,63,.3)">${n}</span>`;

// ---------- transitions ----------
// big one: a white panel sweeps across with the plane at its nose (the scene swaps under it)
function FLY(t){A({parent:hud(),t0:t-.5,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:700,
  html:`<div style="position:relative;width:1080px;height:1920px"><div style="position:absolute;left:-1700px;top:-500px;width:2400px;height:2920px;background:linear-gradient(90deg,#E8EAEE,#FFFFFF 70%);transform:rotate(-14deg);box-shadow:30px 0 60px rgba(31,41,55,.18)"></div>
   <img src="a/cut/plane_up.png" style="position:absolute;left:640px;top:820px;width:560px;filter:${SH}"></div>`,
  fn:(tt,lt)=>({dx:lerp(-1700,3400,E.inout(clamp(lt/1))),dy:lerp(250,-250,E.inout(clamp(lt/1)))})});
  sfx(t-.35,'whoosh',.3);punch(t,.03)}
// small one: the stage slides off left with a motion blur and the next beat slides in
const SHOVE=[];
HOOKS.push(t=>{let dx=0,bl=0;for(const w of SHOVE){const d=t-w;if(d>-.25&&d<0){const q=E.inout((d+.25)/.25);dx=-620*q;bl=22*q}else if(d>=0&&d<.25){const q=1-E.out(d/.25);dx=620*q;bl=22*q}}
  const st=document.getElementById('stage');st.style.transform=dx?`translateX(${dx}px)`:'';st.style.filter=bl>.3?`blur(${bl}px)`:''});
function CUT(t){SHOVE.push(t);sfx(t-.22,'swoosh',.15)}

function buildScenes(){
  const S=[0,4.6,10.2,15.25,20.0,28.05,43.5,53.8,66.9,77.6,88.4,97.6,104.55,END];
  [S[1],S[3],S[4],S[6],S[8],S[10],S[11]].forEach(CUT);
  [S[2],S[5],S[7],S[9],S[12]].forEach(FLY);

  // ---------- HUD: logo chip + runway progress bar with a small plane ----------
  A({parent:hud(),t0:0,t1:S[12],x:170,y:305,w:160,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.3,float:0,z:600,
    html:`<div style="background:#fff;border-radius:18px;padding:10px 12px;box-shadow:0 8px 20px rgba(31,41,55,.14)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
  A({parent:hud(),t0:0,t1:S[12],x:540,y:205,w:880,cls:'noshadow',enter:'fade',din:.3,exit:'fade',dout:.3,float:0,z:600,
    html:`<div style="position:relative;height:64px"><div style="position:absolute;left:0;right:0;top:34px;height:20px;border-radius:6px;background:${CHAR};box-shadow:0 6px 14px rgba(31,41,55,.18);overflow:hidden">
      <div style="position:absolute;left:10px;right:10px;top:9px;height:2px;background-image:linear-gradient(90deg,#fff 50%,transparent 50%);background-size:28px 2px"></div><div class="pr" style="position:absolute;left:0;top:0;bottom:0;background:${RED}"></div></div>
      <img class="pl" src="a/cut/plane_up.png" style="position:absolute;top:-6px;width:96px"></div>`,
    draw:(t,lt,o)=>{const p=clamp(t/S[12]);o.el.querySelector('.pr').style.width=(p*100)+'%';o.el.querySelector('.pl').style.left=(p*880-60)+'px'}});

  // ===== 1 · hook: Navi Mumbai airport, 1 year (0 - 4.6) =====
  TITLE(S[1],[[L(Q('Navi')),'Navi Mumbai airport']],{fs:66});
  A({t0:L(Q('एक वर्ष')),t1:S[1],x:540,y:600,w:600,cls:'chipw',html:`<span style="display:inline-block;background:${RED};color:#fff;font:800 92px/1.35 P;padding:8px 46px 0;border-radius:28px;box-shadow:0 16px 34px rgba(232,71,63,.35)">1 वर्ष</span>`,
    enter:'stamp',din:.3,exit:'fade',dout:.25,float:.1,z:55,sfx:'impact_bass',sfxv:.5});
  shake(L(Q('एक वर्ष'))+.25,8);
  HERO(0,S[1],'airport',860,{y:1080,enter:'zoom',din:.7,sfx:'',fn:(t,lt)=>({s:1+lt*.012})});
  PILLX(L(Q('Ulwe')),S[1],230,1560,'Ulwe',{w:300});PILLX(L(Q('Panvel')),S[1],540,1560,'Panvel',{w:300});PILLX(L(Q('Kharghar')),S[1],860,1560,'Kharghar',{w:330});

  // ===== 2 · the one question (4.6 - 10.2) =====
  TITLE(S[2],[[L(Q('एकच प्रश्न')),'एकच प्रश्न'],[L(Q('दर किती वाढले')),`दर किती ${RP('वाढले?')}`]],{fs:76});
  HERO(L(Q('घर शोधणाऱ्या')),L(Q('दर किती वाढले'))+.15,'house',520,{exit:'left',dout:.3});
  HERO(L(Q('दर किती वाढले')),S[2],'coins_plane',600,{enter:'right',din:.5});
  CAP(L(Q('घ्यावं')),S[2],'घ्यावं',{x:300,bg:GRN,col:'#fff',fs:56,w:360});
  PILLX(L(Q('की',9)),S[2],540,1525,'की',{fs:44,w:140,bg:'rgba(255,255,255,.9)'});
  CAP(L(Q('थांबावं')),S[2],'थांबावं',{x:780,bg:RED,col:'#fff',fs:56,w:380});

  // ===== 3 · three gates: airport, rates, 3 checks (10.2 - 15.25) =====
  TITLE(S[3],[[L(Q('आज',10)),'आज बघूया'],[L(Q('सगळं')),`सगळं ${RP('आकड्यांसह')}`]],{fs:72});
  HERO(L(Q('आज',10)),S[3],'gates',960,{y:980,enter:'down',din:.6,float:.1,sfx:''});
  PILLX(L(Q('airport',10.5)),S[3],208,1360,'Airport',{w:320,fs:44});
  PILLX(L(Q('दर',11)),S[3],539,1360,'दर',{w:200,fs:44});
  PILLX(L(Q('तीन checks')),S[3],870,1360,'3 checks',{w:330,fs:44,bg:RED,col:'#fff'});

  // ===== 4 · 25 Dec 2025, first commercial landing (15.25 - 20.0) =====
  TITLE(S[4],[[L(Q('आधी airport')),'आधी, airport'],[L(Q('पहिलं commercial')),`पहिलं commercial विमान ${RP('उतरलं')}`]],{fs:62});
  HERO(L(Q('पंचवीस डिसेंबर')),S[4],'calendar',540,{y:990,enter:'flipx',din:.5});
  CAP(L(Q('पंचवीस डिसेंबर')),L(Q('पहिलं commercial')),'25 डिसेंबर 2025',{fs:48});
  A({t0:L(Q('विमान',19)),t1:S[4],x:620,y:1490,w:420,img:'cut/plane_up.png',filter:SH,enter:'fade',din:.15,exit:'fade',dout:.15,float:0,z:56,sfx:'swoosh',sfxv:.3,rot:36,
    fn:(t,lt)=>{const p=E.out(clamp(lt/.6));return {dx:lerp(-900,0,p),dy:lerp(-420,0,p),r:lerp(0,-30,E.inout(clamp((lt-.45)/.25)))}}});

  // ===== 5 · departure board: 40 lakh+ passengers, 45 cities, Abu Dhabi, Jeddah (20.0 - 28.05) =====
  TITLE(S[5],[[L(Q('अकरा')),'11 महिन्यांत'],[L(Q('आज',23)),'आज']],{fs:72});
  {const rows=[[240,330,Q('चाळीस')],[445,535,Q('पंचेचाळीस')],[612,688,Q('Abu')],[720,795,Q('पंधरा')]];
   A({t0:L(Q('अकरा')),t1:S[5],x:540,y:1010,w:720,filter:SH,enter:'rise',din:.55,exit:'fade',dout:.3,float:.15,z:30,
     html:`<div style="position:relative"><img src="a/cut/board.png" style="width:100%;display:block">${rows.map(([y0,y1],i)=>`<div class="f${i}" style="position:absolute;left:3.5%;width:93%;top:${y0/1100*100}%;height:${(y1-y0)/1100*100}%;background:#3C3D41;border-top:2px solid #4A4B50;border-bottom:2px solid #2A2B2E;transform-origin:50% 0"></div>`).join('')}</div>`,
     draw:(t,lt,o)=>rows.forEach(([a,b,q],i)=>{const p=clamp((t-L(q))/.35);const f=o.el.querySelector('.f'+i);f.style.transform=`perspective(600px) rotateX(${p*-92}deg)`;f.style.opacity=p>=1?0:1})});
   rows.forEach(([a,b,q])=>sfx(L(q),'typing',.35));}
  CAP(L(Q('प्रवासी')),L(Q('आज',23)),`${RP('40 लाख+')} प्रवासी`,{fs:52});
  CAP(L(Q('पंचेचाळीस')),L(Q('Abu')),`${RP('45')} शहरांना flights`,{fs:52});
  CAP(L(Q('Abu')),L(Q('नंतर',25.5)),'Abu Dhabi ✈',{fs:52});
  CAP(L(Q('नंतर',25.5)),S[5],'15 डिसेंबरपासून Jeddah ✈',{fs:48});

  // ===== 6-7 · index 2021 = 100 -> Panvel 176, Navi Mumbai 164, +76% (28.05 - 43.5) =====
  TITLE(S[6],[[L(Q('घरांचे')),'घरांचे दर किती वाढले?'],[L(Q('पाच वर्षांत')),`5 वर्षांत, Panvel मध्ये`]],{fs:66});
  SRC(L(Q('ANAROCK')),S[6],1640,'ANAROCK च्या अहवालानुसार');
  {const t100=L(Q('शंभर')),tP=L(Q('Panvel',35)),tPe=Q('शहात्तरवर')+.3,tN=L(Q('Navi',38)),tNe=Q('चौसष्टवर')+.3,tS=L(Q('शहात्तर टक्के'));
   const k=3.2,base=640; // px per index point, baseline inside the 900x760 box
   const bar=(x,c,cls)=>`<div class="${cls}" style="position:absolute;left:${x}px;bottom:${760-base}px;width:130px;height:0;background:${c};border-radius:14px 14px 4px 4px;box-shadow:inset -18px 0 0 rgba(0,0,0,.12)"><div class="v" style="position:absolute;left:-30px;right:-30px;top:-70px;text-align:center;font:800 50px/1.4 P;color:${INK}"></div></div>`;
   A({t0:L(Q('घरांचे')),t1:S[6],x:540,y:1080,w:900,cls:'noshadow',enter:'rise',din:.5,exit:'fade',dout:.3,float:0,z:30,
     html:`<div style="position:relative;width:900px;height:760px"><div style="position:absolute;left:30px;right:30px;top:${base}px;height:8px;border-radius:4px;background:${CHAR}"></div>
      ${bar(95,GREY,'b0')}${bar(245,RED,'b1')}${bar(525,GREY,'b2')}${bar(675,CHAR,'b3')}
      <div style="position:absolute;left:70px;width:330px;top:${base+22}px;text-align:center;font:800 44px/1.4 P;color:${INK}">Panvel</div>
      <div style="position:absolute;left:500px;width:330px;top:${base+22}px;text-align:center;font:800 44px/1.4 P;color:${INK}">Navi Mumbai</div>
      <div class="yr" style="position:absolute;left:0;right:0;top:${base-60}px;font:700 30px/1.4 P;color:#fff"><span style="position:absolute;left:95px;width:130px;text-align:center">2021</span><span style="position:absolute;left:245px;width:130px;text-align:center">2026</span><span style="position:absolute;left:525px;width:130px;text-align:center">2021</span><span style="position:absolute;left:675px;width:130px;text-align:center">2026</span></div></div>`,
     draw:(t,lt,o)=>{const set=(c,v,show)=>{const b=o.el.querySelector('.'+c);b.style.height=(v*k)+'px';b.querySelector('.v').textContent=show?Math.round(v):''};
       const g=E.out(clamp((t-t100)/.5))*100;set('b0',g,t>=t100);set('b2',g,t>=t100);
       set('b1',t<tP?(t>=t100?g:0):lerp(100,176,E.out(clamp((t-tP)/(tPe-tP)))),t>=t100);
       set('b3',t<tN?(t>=t100?g:0):lerp(100,164,E.out(clamp((t-tN)/(tNe-tN)))),t>=t100);
       o.el.querySelector('.yr').style.opacity=t>=t100+.3?1:0;
       o.el.style.filter=t>tS?`blur(${3*clamp((t-tS)/.3)}px) brightness(${1-.12*clamp((t-tS)/.3)})`:''}});
   sfx(tP,'chime_rise',.3);sfx(tN,'chime_rise',.3);
   CAP(L(Q('दोन हजार एकवीसचा')),L(Q('या वर्षीच्या')),'2021 चा दर = 100',{fs:48,y:1530});
   CAP(L(Q('या वर्षीच्या')),tS,'2026 · पहिले 6 महिने',{fs:44,y:1530});
   A({t0:tS,t1:S[6],x:330,y:860,w:640,cls:'chipw',html:`<span style="display:inline-block;background:${RED};color:#fff;font:800 150px/1.25 P;padding:10px 50px 0;border-radius:36px;box-shadow:0 20px 40px rgba(232,71,63,.4)">+76%</span>`,
     enter:'stamp',din:.3,exit:'fade',dout:.25,float:.1,z:60,sfx:'impact_bass',sfxv:.55});
   shake(tS+.25,10);}

  // ===== 8 · 2025 average rates on the node map (43.5 - 53.8) =====
  TITLE(S[7],[[L(Q('सरासरी')),'सरासरी दर'],[L(Q('दोन हजार पंचवीस मध्ये')),`${RP('2025')} चा सरासरी दर`]],{fs:68});
  HERO(L(Q('सरासरी')),S[7],'map',860,{y:1000,float:.1});
  // node positions on the map cut-out (OSM: Ulwe ~4 km WSW, Panvel ~6 km E, Kharghar ~7 km N of the runway)
  RING(L(Q('Ulwe',45)),S[7],298,1147);TAG(Q('Ulwe',45),Q('चौदा'),S[7],298,1055,'Ulwe','₹14,500');
  RING(L(Q('Panvel',48)),S[7],880,1040);TAG(Q('Panvel',48),Q('बारा'),S[7],790,948,'Panvel','₹12,900');
  RING(L(Q('Kharghar',50)),S[7],575,705);TAG(Q('Kharghar',50),Q('सतरा'),S[7],575,612,'Kharghar','₹17,750');
  CAP(L(Q('रुपये प्रति')),S[7],'रुपये प्रति चौरस फूट',{fs:44,y:1530});
  SRC(L(Q('Ulwe',45)),S[7],1640,'स्रोत: InvestoXpert (सरासरी)');

  // ===== 9 · the twist: the rise came before the airport opened; 2024-25 only ~4% (53.8 - 66.9) =====
  TITLE(S[8],[[L(Q('खरी गोष्ट')),`पण इथेच ${RP('खरी गोष्ट',INK)}`],[L(Q('ही वाढ')),'ही वाढ बहुतेक<br>airport उघडण्याआधीच']],{fs:60,y:470});
  {const tD=L(Q('ही वाढ')),tDe=Q('झाली',57)+.1,tM=L(Q('उघडण्याआधीच')),t24=L(Q('दोन हजार चोवीस')),tB=L(Q('दरात'));
   const X=[70,230,390,550,710,860],Y=[560,470,350,255,232,222],yrs=['2021','2022','2023','2024','2025','2026'];
   const d='M'+X.map((x,i)=>x+' '+Y[i]).join(' L');
   A({t0:tD,t1:S[8],x:540,y:1090,w:920,cls:'noshadow',enter:'rise',din:.45,exit:'fade',dout:.3,float:0,z:30,
     html:`<svg viewBox="0 0 920 700" width="920" height="700" style="overflow:visible">
      <line x1="40" y1="600" x2="900" y2="600" stroke="${CHAR}" stroke-width="8" stroke-linecap="round"/>
      ${X.map((x,i)=>`<text x="${x}" y="655" text-anchor="middle" style="font:700 30px P" fill="#4B5563">${yrs[i]}</text>`).join('')}
      <path class="ar" d="${d} L860 600 L70 600 Z" fill="rgba(232,71,63,.12)"/>
      <path class="ln" d="${d}" fill="none" stroke="${RED}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="mk"><line x1="760" y1="90" x2="760" y2="600" stroke="${INK}" stroke-width="5" stroke-dasharray="14 10"/>
       <rect x="560" y="30" width="380" height="62" rx="14" fill="${INK}"/><text x="750" y="73" text-anchor="middle" style="font:700 28px P" fill="#fff">Airport उघडलं · Dec 2025</text></g>
      <ellipse class="hl" cx="630" cy="244" rx="120" ry="58" fill="none" stroke="#FF8A2A" stroke-width="9"/></svg>`,
     draw:(t,lt,o)=>{const ln=o.el.querySelector('.ln');if(!o.Ln)o.Ln=ln.getTotalLength();const p=E.inout(clamp((t-tD)/(tDe-tD)));
       ln.style.strokeDasharray=o.Ln;ln.style.strokeDashoffset=o.Ln*(1-p);o.el.querySelector('.ar').style.opacity=p;
       o.el.querySelector('.mk').style.opacity=clamp((t-tM)/.3);o.el.querySelector('.hl').style.opacity=clamp((t-t24)/.3);
       o.el.style.filter=t>tB?`blur(${3*clamp((t-tB)/.3)}px) brightness(${1-.12*clamp((t-tB)/.3)})`:''}});
   // the plane rides the tip of the price line, then parks on the airport marker
   A({t0:tD,t1:S[8],x:540,y:1090,w:130,img:'cut/plane_up.png',filter:SH,enter:'fade',din:.2,exit:'fade',dout:.25,float:0,z:40,
     fn:(t)=>{const p=E.inout(clamp((t-tD)/(tDe-tD)))*(X.length-1);const i=Math.min(X.length-2,Math.floor(p)),f=p-i;
       const x=lerp(X[i],X[i+1],f),y=lerp(Y[i],Y[i+1],f);return {dx:x-460-10,dy:y-350-50,o:t>tB?1-clamp((t-tB)/.3):1}}});
   sfx(tD,'chime_rise',.3);
   CAP(t24,L(Q('airport ची')),'2024 → 25 · पूर्ण Navi Mumbai',{fs:44,y:1530});
   PILLX(L(Q('फक्त',62)),S[8],630,1180,'फक्त ~4%',{w:360,fs:54,bg:RED,col:'#fff',z:58});
   CAP(L(Q('airport ची')),tB,'Airport ची बातमी',{fs:48,y:1530});
   CAP(tB,S[8],'दरात आधीच मोजली गेलीय',{fs:50,y:1530,bg:INK,col:'#fff',enter:'stamp',sfx:'impact_bass',sfxv:.45});}

  // ===== 10 · Panvel supply: 42,000+ new homes, 91% under construction (66.9 - 77.6) =====
  TITLE(S[9],[[L(Q('दोन हजार एकवीसपासून')),'2021 पासून'],[L(Q('Panvel',68)),'2021 पासून Panvel मध्ये']],{fs:60,y:440});
  A({t0:L(Q('बेचाळीस')),t1:S[9],x:540,y:585,w:800,cls:'chipw',html:'',enter:'pop',din:.35,exit:'fade',dout:.25,float:.1,z:52,sfx:'pop_ui',sfxv:.35,
    count:{t0:L(Q('बेचाळीस')),t1:Q('जास्त',70)+.2,from:0,to:42000,fmt:v=>`<span style="display:inline-block;background:${RED};color:#fff;font:800 76px/1.35 P;padding:6px 38px 0;border-radius:26px;box-shadow:0 14px 30px rgba(232,71,63,.3)">${v.toLocaleString('en-IN')}+ <span style="font-size:52px">नवी घरं</span></span>`}});
  sfx(L(Q('बेचाळीस')),'ticks',.3);
  HERO(L(Q('Panvel',68)),S[9],'towers',780,{y:1080});
  {const t91=L(Q('एक्क्याण्णव'));
   A({t0:t91,t1:L(Q('पर्याय')),x:540,y:1540,w:880,cls:'noshadow',enter:'up',din:.4,exit:'fade',dout:.2,float:0,z:52,sfx:'pop_ui',sfxv:.35,
     html:`<div style="background:#fff;border-radius:24px;padding:18px 22px 16px;box-shadow:0 14px 30px rgba(31,41,55,.18)"><div style="position:relative;height:58px;border-radius:14px;background:#E5E7EB;overflow:hidden"><div class="b" style="position:absolute;left:0;top:0;bottom:0;background:${RED}"></div></div>
       <div style="display:flex;justify-content:space-between;font:700 36px/1.45 P;color:${INK};margin-top:8px"><span><span class="n" style="color:${RED}">0%</span> अजून बांधकामात</span><span style="color:#6B7280">9% तयार</span></div></div>`,
     draw:(t,lt,o)=>{const p=E.out(clamp((t-t91)/.7));o.el.querySelector('.b').style.width=(p*91)+'%';o.el.querySelector('.n').textContent=Math.round(p*91)+'%'}});}
  CAP(L(Q('पर्याय')),S[9],'पर्याय भरपूर',{x:330,fs:48,w:460});
  CAP(L(Q('घाई')),S[9],'घाई नको',{x:780,fs:48,w:360,bg:GRN,col:'#fff'});

  // ===== 11 · buy or wait: live-in home vs investment only (77.6 - 88.4) =====
  TITLE(S[10],[[L(Q('घ्यावं',77)),`घ्यावं की ${RP('थांबावं?')}`]],{fs:74});
  {const tR=L(Q('पण फक्त',84)),dim=(t)=>({o:t>tR?1-.55*clamp((t-tR)/.3):1});
   HERO(L(Q('राहायला')),S[10],'house',380,{x:290,y:930,fn:dim});
   PILLX(L(Q('राहायला')),S[10],290,1190,'राहायला घर',{w:480,bg:GRN,col:'#fff',fs:46,fn:dim});
   PILLX(L(Q('बजेट')),S[10],290,1300,'बजेट बसतंय ✓',{w:480,fs:38,fn:dim});
   PILLX(L(Q('वाट')),S[10],290,1395,'दर पडण्याची वाट नको',{w:500,fs:34,fn:dim});
   HERO(tR,S[10],'coins_plane',400,{x:790,y:930});
   PILLX(L(Q('airport च्या नावावर')),S[10],790,1190,'फक्त airport च्या नावावर',{w:500,bg:INK,col:'#fff',fs:34});
   CAP(L(Q('तीन गोष्टी')),S[10],'आधी 3 गोष्टी तपासा',{fs:52,bg:RED,col:'#fff'});}

  // ===== 12 · check 1 IGR, check 2 MahaRERA (88.4 - 97.6) =====
  TITLE(S[11],[[L(Q('एक Brochure')),`${BADGE(1)}Brochure चा दर नाही`],[L(Q('IGR')),`${BADGE(1)}IGR वर बघा`],[L(Q('दोन MahaRERA')),`${BADGE(2)}MahaRERA वर`]],{fs:60,y:470});
  const LOGOCARD=(t0,t1,img)=>A({t0,t1,x:540,y:640,w:300,cls:'chipw',html:`<span style="display:inline-block;background:#fff;border-radius:22px;padding:12px 22px;box-shadow:0 12px 26px rgba(31,41,55,.16)"><img src="a/${img}" style="height:110px;display:block"></span>`,enter:'pop',din:.35,exit:'fade',dout:.2,float:.1,z:50});
  LOGOCARD(L(Q('IGR')),L(Q('दोन MahaRERA')),'logo_igr.png');LOGOCARD(L(Q('MahaRERA')),S[11],'logo_maharera.png');
  HERO(L(Q('एक Brochure')),L(Q('दोन MahaRERA')),'scanner',440,{y:1040,exit:'left'});
  CAP(L(Q('प्रत्यक्ष')),L(Q('दोन MahaRERA')),'प्रत्यक्ष नोंदवलेले व्यवहार बघा',{fs:44,bg:INK,col:'#fff'});
  HERO(L(Q('दोन MahaRERA')),S[11],'tower_one',640,{y:1040,enter:'right'});
  CAP(L(Q('ताबा')),L(Q('बांधकाम किती')),'ताबा देण्याची तारीख',{fs:46,bg:INK,col:'#fff'});
  CAP(L(Q('बांधकाम किती')),S[11],'बांधकाम किती झालंय?',{fs:46,bg:INK,col:'#fff'});

  // ===== 13 · check 3: drive time; then the disclaimer (97.6 - 104.55) =====
  {const tH=L(Q('हे आकडे'));
   TITLE(tH,[[L(Q('तीन Airport')),`${BADGE(3)}Airport 10 मिनिटांवर?`]],{fs:62,y:470});
   const tW=L(Q('वेळ मोजा'));
   A({t0:L(Q('Airport दहा')),t1:tH,x:540,y:930,w:400,filter:SH,enter:'pop',din:.45,exit:'fade',dout:.25,float:.2,z:30,sfx:'pop_ui',sfxv:.3,
     html:`<div style="position:relative"><img src="a/cut/stopwatch.png" style="width:100%;display:block"><div style="position:absolute;left:${178/389*100}%;top:${135/441*100}%;width:${34/389*100}%;height:${118/441*100}%;background:#E7E7E7"></div>
       <div class="h" style="position:absolute;left:${(195-7)/389*100}%;top:${(262-120)/441*100}%;width:${14/389*100}%;height:${120/441*100}%;background:${RED};border-radius:7px;transform-origin:50% 100%"></div><div style="position:absolute;left:${(195-14)/389*100}%;top:${(262-14)/441*100}%;width:${28/389*100}%;height:${28/441*100}%;border-radius:50%;background:${RED}"></div></div>`,
     draw:(t,lt,o)=>{o.el.querySelector('.h').style.transform=`rotate(${t<tW?0:(t-tW)*300}deg)`}});
   sfx(tW,'ticks',.35);
   A({t0:L(Q('गाडी')),t1:tH,x:540,y:1300,w:400,img:'cut/car_side.png',filter:SH,enter:'fade',din:.15,exit:'fade',dout:.25,float:0,z:32,sfx:'swoosh',sfxv:.3,
     fn:(t,lt)=>({dx:lerp(-950,0,E.out(clamp(lt/.7))),dy:Math.sin(lt*22)*2})});
   CAP(L(Q('स्वतः')),tH,'स्वतः गाडी चालवून वेळ मोजा',{fs:46,bg:RED,col:'#fff'});
   A({t0:tH,t1:S[12],x:540,y:1000,w:900,cls:'chipw',enter:'up',din:.4,exit:'fade',dout:.25,float:.1,z:50,sfx:'pop_ui',sfxv:.35,
     html:`<div style="display:inline-block;background:#fff;border-radius:30px;padding:34px 50px 26px;box-shadow:0 18px 40px rgba(31,41,55,.18);font:700 54px/1.5 P;color:${INK}">हे आकडे माहितीसाठी<br><span class="s2" style="display:inline-block;margin-top:10px;background:${RED};color:#fff;border-radius:18px;padding:4px 24px 0;opacity:0">गुंतवणुकीचा सल्ला नाही</span></div>`,
     draw:(t,lt,o)=>{o.el.querySelector('.s2').style.opacity=clamp((t-L(Q('गुंतवणुकीचा')))/.25)}});}

  // ===== 14 · comment + follow (104.55 - end) =====
  TITLE(END,[[L(Q('तुमचा node')),'तुमचा node कोणता?']],{fs:76,y:420});
  HERO(S[12],END,'airport',560,{y:1630,float:.1,sfx:'',z:20,filter:SH+' opacity(.9)'});
  COMMENT_BOX(L(Q('comment')),END,Q('comment')+.25,Q('लिहा'),'Ulwe ✈️',{y:640,placeholder:'Comment करा...'});
  A({t0:L(Q('SRS')),t1:END,x:540,y:1040,w:500,enter:'pop',din:.4,float:.1,z:62,sfx:'pop_ui',sfxv:.4,
    html:`<div style="background:#fff;border-radius:30px;padding:32px 38px;box-shadow:0 24px 50px rgba(31,41,55,.22)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
  FOLLOW_FLIP(L(Q('फॉलो')),END,Q('फॉलो')+.42,{y:1300,label:'SRS Dwell ला Follow करा →',col:RED});
}
