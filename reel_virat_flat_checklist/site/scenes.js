const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - विराट फ्लॅट घेताना काय तपासेल? (पिच रिपोर्ट). Look "Night match" (look.md): stadium + pitch glow, warm-night grade,
// NO navy (user 2 Dec), drawn elements on every beat (ball badges, LED scoreboard, ivory document cards, map, floor plan, receipt).
// Every item lands on its spoken word: q('phrase') = cue - 0.12 (site/cues.js from the trimmed voice). Real photo only in the hook.
function buildScenes(){
const END=WT[WT.length-1]+2.4;window.END=END;
const L=t=>t-.12, q=(p,a)=>L(Q(p,a));
const S=[0,Q('पण ॲक्च्युअली'),Q('चला'),Q('पहिली'),Q('दुसरी'),Q('आता वाटेल'),Q('तिसरी'),Q('चौथी'),Q('मग फ्लॅटची'),Q('पाचवी'),Q('म्हणजे पिच'),Q('विराट असो'),Q('या पाचपैकी'),Q('आणि अशाच'),END];
BOKEH_ON=()=>0;
const INK='#14181a',AMB='#ffb43a',GRN='#1f9a52',RED='#c8202a',IVO='#fbf7ee';
const SH='text-shadow:0 6px 26px rgba(0,0,0,.85)';
const NIGHT='linear-gradient(180deg,rgba(8,10,8,.72),rgba(8,10,8,.12) 32%,rgba(8,10,8,.14) 62%,rgba(8,10,8,.78))';
const DARK='linear-gradient(180deg,rgba(8,10,8,.86),rgba(8,10,8,.6) 50%,rgba(8,10,8,.88))';
const PH=(img,t0,t1,o={})=>{o=Object.assign({s0:1.12,s1:1.02},o);const k=v=>1+(v-1)*.35;o.s0=k(o.s0);o.s1=k(o.s1);for(const z of ['x0','x1','y0','y1'])if(o[z])o[z]*=.3;const b=BG(Object.assign({img,t0,t1,fade:.55,filter:'brightness(.9) saturate(1.02)'},o));TINT(t0,t1,o.dark?DARK:NIGHT,.15);return b};
const RIM='drop-shadow(0 0 3px rgba(255,244,220,.9)) drop-shadow(0 0 34px rgba(255,200,120,.35)) drop-shadow(0 30px 40px rgba(0,0,0,.6))';
const GOLD=s=>`<span style="color:${AMB}">${s}</span>`;

// ---------- whip-pan transition + slow push per section ----------
const WH=[];function WHIP(t,dir=1){}
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));let dx=0,k=0;
  for(const w of WH){const d=t-w.t;if(Math.abs(d)<.2){const a=1-Math.abs(d)/.2;k=Math.max(k,a);dx+=w.dir*170*(d/.2)}}
  document.getElementById('stage').style.transform='';
  const r=document.getElementById('root');r.style.transform=k>0?`translateX(${dx}px) scale(${1+.12*k})`:'';r.style.filter=k>0?`blur(${(26*k).toFixed(1)}px)`:''});

// ---------- outline shapes on a photo (svg inside the bg element, moves with its push) ----------
function OUTL(b,iw,ih,shapes){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',`0 0 ${iw} ${ih}`);s.setAttribute('preserveAspectRatio','xMidYMid slice');
  s.style.cssText='position:absolute;inset:0;width:100%;height:100%;overflow:visible';s.innerHTML=shapes.map(SHP).join('');b.el.appendChild(s);HOOKS.push(t=>drawShapes(s,shapes,t))}
const SHP=(sh,i)=>`<path class="s${i}" d="${sh.d}" pathLength="1" fill="${sh.fill||'none'}" fill-opacity="0" stroke="${sh.c||AMB}" stroke-width="${sh.w||12}" stroke-linejoin="round" stroke-linecap="round" ${sh.dash?'':''} style="filter:drop-shadow(0 0 ${sh.glow||14}px ${sh.c||AMB})"/>`;
function drawShapes(root,shapes,t){shapes.forEach((sh,i)=>{const p=root.querySelector('.s'+i);const k=E.out(clamp((t-sh.t0)/(sh.dur||.45)));const gone=sh.t1?clamp((t-sh.t1)/.3):0;
  p.style.strokeDasharray=1;p.style.strokeDashoffset=1-k;p.style.opacity=(t<sh.t0?0:1)*(1-gone);
  p.setAttribute('fill-opacity',sh.fill?(sh.fo||.25)*clamp((t-sh.t0-(sh.dur||.45))/.3):0)})}
const P=pts=>'M'+pts.map(p=>p.join(' ')).join(' L')+' Z';
const CIRC=(x,y,r)=>`M ${x-r} ${y} a ${r} ${r} 0 1 0 ${2*r} 0 a ${r} ${r} 0 1 0 ${-2*r} 0`;

// ---------- building blocks ----------
const BIG=(t0,t1,y,texts,o={})=>A(Object.assign({t0,t1,x:o.x||540,y,w:1040,cls:'chipw',html:'',texts:texts.map(([tt,h])=>[tt,`<div style="display:inline-block;font:900 ${o.fs||66}px/1.2 P;color:#fff;${SH};white-space:nowrap">${h}</div>`]),enter:'down',din:.3,sfx:null,z:80,float:0},o));
const PILL2=(t0,t1,x,y,txt,bg,o={})=>A(Object.assign({t0,t1,x,y,w:1000,cls:'chipw',html:`<span style="display:inline-block;font:900 ${o.fs||54}px/1.15 P;padding:${o.pad||'20px 42px 15px'};border-radius:999px;background:${bg};color:${o.col||'#fff'};box-shadow:0 14px 34px rgba(0,0,0,.45);white-space:nowrap">${txt}</span>`,enter:'zoom',din:.28,sfx:'pop_ui',sfxv:.5,z:82,float:0},o));
const REDP=(t0,t1,x,y,txt,o={})=>{PILL2(t0,t1,x,y,txt,`linear-gradient(180deg,#ff5a4e,${RED})`,Object.assign({sfx:'pop_ui',sfxv:.4},o))};
const AMBP=(t0,t1,x,y,txt,o={})=>PILL2(t0,t1,x,y,txt,`linear-gradient(180deg,#ffd27a,${AMB})`,Object.assign({col:INK},o));
const GLASS=(t0,t1,x,y,txt,o={})=>PILL2(t0,t1,x,y,txt,'rgba(12,14,12,.62);border:2px solid rgba(255,214,140,.55);backdrop-filter:blur(12px)',Object.assign({fs:42,pad:'16px 32px 12px'},o));
const BALL=(n,s=96)=>`<div style="position:relative;width:${s}px;height:${s}px;flex:none;border-radius:50%;background:radial-gradient(circle at 34% 30%,#ff7a6c,${RED} 55%,#6d0710);box-shadow:0 10px 26px rgba(0,0,0,.55),inset -6px -8px 14px rgba(0,0,0,.35)"><svg viewBox="0 0 100 100" style="position:absolute;inset:0"><path d="M30 6 C58 30 58 70 30 94 M70 6 C42 30 42 70 70 94" fill="none" stroke="#ffe9c9" stroke-width="2.6" stroke-dasharray="4 5" opacity=".9"/></svg><div style="position:absolute;inset:0;font:900 ${s*.56}px/${s*1.04}px P;color:#fff;text-align:center;text-shadow:0 2px 6px rgba(0,0,0,.5)">${n}</div></div>`;
const STEP=(n,title,t0,t1)=>A({t0,t1,x:540,y:470,w:1000,cls:'chipw',html:`<div style="display:inline-flex;align-items:center;gap:22px">${BALL(n)}<div style="font:900 66px/1.1 P;color:#fff;${SH};white-space:nowrap">${title}</div></div>`,enter:'left',din:.35,sfx:'pop_ui',sfxv:.55,z:80,float:0,fn:(t,lt)=>({r:0})});
// speech bubble ("… द्या") - tail points down to the cricketer's head
const SAY=(t0,t1,x,y,txt,tail='right')=>A({t0,t1,x,y,w:760,cls:'chipw',html:`<div style="position:relative;display:inline-block;background:#fff;border-radius:34px;padding:22px 36px 16px;font:800 46px/1.2 P;color:${INK};white-space:nowrap;box-shadow:0 16px 40px rgba(0,0,0,.5)">${txt}${tail==='none'?'':`<div style="position:absolute;${tail}:64px;bottom:-28px;border-left:22px solid transparent;border-right:22px solid transparent;border-top:32px solid #fff"></div>`}</div>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.5,z:84,float:.2});
// faceless cricketer cut-outs (back view)
const MAN=(img,t0,t1,x,y,w,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<img src="a/${img}" style="width:100%;display:block;${o.flip?'transform:scaleX(-1);':''}filter:${RIM}">`,enter:o.flip?'left':'right',din:.4,sfx:null,z:50,float:0,
  },o));
// ivory document card: rows come on their words; mark = ✓ (green), ! (red), + (amber, receipt)
const ROWH=(i,r)=>`<div class="r${i}" style="display:flex;align-items:center;gap:18px;padding:0 4px;opacity:0;max-height:0;overflow:hidden"><div class="ck" style="width:54px;height:54px;flex:none;border-radius:50%;background:#e9e3d6;font:900 32px/57px P;color:#fff;text-align:center">${r.mark==='+'?'+':''}</div><div class="tx" style="position:relative;font:800 ${r.fs||40}px/1.2 P;color:${INK};white-space:nowrap"><span class="hl" style="position:absolute;left:-8px;top:8%;height:84%;width:0;background:${r.c==='red'?'rgba(200,32,42,.18)':'rgba(255,180,58,.45)'};border-radius:8px;z-index:-1"></span>${r.txt}</div></div>`;
function CARD(t0,t1,x,y,w,head,rows,o={}){rows.forEach(r=>{if(r.tk!==null)sfx(r.tk||r.t,o.receipt?'typing':'pop_ui',.4)});
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div style="background:${IVO};border-radius:28px;box-shadow:0 26px 60px rgba(0,0,0,.55);overflow:hidden;text-align:left">
    <div style="display:flex;align-items:center;gap:16px;background:${o.tab||GRN};padding:16px 26px 12px">${o.logo?`<img src="a/${o.logo}" style="height:58px;background:#fff;border-radius:10px;padding:4px 8px">`:''}<div style="font:800 34px/1.2 P;color:#fff;white-space:nowrap">${head}</div></div>
    <div style="padding:18px 26px 20px;display:flex;flex-direction:column;gap:6px">${rows.map((r,i)=>ROWH(i,r)).join('')}</div></div>`,
    enter:o.enter||'left',din:.45,sfx:'paper_rustle',sfxv:.5,z:60,float:.12,
    draw:(t,lt,oo)=>{rows.forEach((r,i)=>{const e=oo.el.querySelector('.r'+i);const a=E.out(clamp((t-r.t)/.25));e.style.opacity=a;e.style.transform=`translateX(${(1-a)*-30}px)`;e.style.maxHeight=(a*90)+'px';e.style.paddingTop=e.style.paddingBottom=(8*a)+'px';
      const c=e.querySelector('.ck');const tk=r.tk===undefined?r.t:r.tk;const k=tk!==null&&t>=tk;
      if(r.mark==='+'){c.style.background=AMB;c.style.color=INK}else{c.textContent=k?(r.c==='red'?'!':'✓'):'';c.style.background=k?(r.c==='red'?RED:GRN):'#e9e3d6'}
      c.style.transform='';
      if(r.c)e.querySelector('.hl').style.width=(E.out(clamp((t-tk)/.35))*104)+'%'})}},o))}

// ---------- ambient: floodlight glow + warm dust ----------
A({t0:0,t1:END+1,x:540,y:960,w:1080,cls:'noshadow',html:`<div style="width:1080px;height:1920px;background:radial-gradient(circle at 10% 4%,rgba(255,240,205,.26),transparent 26%),radial-gradient(circle at 92% 3%,rgba(255,240,205,.2),transparent 24%)"></div>`,enter:'fade',din:.4,float:0,z:4,sfx:null,fn:t=>({o:.8})});

A({t0:0,t1:S[13],x:205,y:300,w:170,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});

// ---------- scoreboard HUD: PITCH REPORT n/5 ----------
const FILL=[q('दिसतात'),q('तपासून'),q('अडचण'),q('पाहा'),q('काढा')];
const LEDBG='background:#070807 radial-gradient(circle,rgba(255,180,58,.08) 1.6px,transparent 2px) 0 0/9px 9px';
A({t0:q('पाच'),t1:S[10],x:560,y:1340,w:760,cls:'noshadow',enter:'zoom',din:.35,sfx:'impact_bass',sfxv:.45,z:90,float:0,
  html:`<div style="display:flex;align-items:center;justify-content:center;gap:18px;${LEDBG};border:3px solid #2b2f2a;border-radius:20px;padding:16px 22px;box-shadow:0 0 34px rgba(255,180,58,.28),0 18px 40px rgba(0,0,0,.6)">
   <div style="font:800 28px/1 P;letter-spacing:3px;color:${AMB};text-shadow:0 0 12px #ff9a1a;white-space:nowrap">PITCH REPORT</div><div style="display:flex;gap:10px">${[0,1,2,3,4].map(i=>`<i class="d${i}" style="display:block;width:26px;height:26px;border-radius:50%;background:#262a22"></i>`).join('')}</div><div class="sc" style="font:900 34px/1 P;color:${AMB};text-shadow:0 0 12px #ff9a1a">0/5</div></div>`,
  moves:[{t:q('पाहूया'),dur:.55,x:690,y:300,s:.72}],
  draw:(t,lt,oo)=>{const n=FILL.filter(f=>t>=f).length;for(let i=0;i<5;i++){const d=oo.el.querySelector('.d'+i);const on=i<n;d.style.background=on?AMB:'#262a22';d.style.boxShadow=on?'0 0 14px #ff9a1a':'none';d.style.transform=''}
    oo.el.querySelector('.sc').textContent=n+'/5'}});
FILL.forEach(f=>{sfx(f,'chime_rise',.35)});

// ================= HOOK 0 - S1 · stadium, Virat, the pitch glows =================
const tv=Q('विराट'),tM=Q('मग'),tP=Q('पिच',Q('कमाई'));
const st=PH('P01_stadium_night.jpg',-.3,tM,{s0:1.25,s1:1.42,x0:170,x1:200,y0:-120,y1:-170,filter:'brightness(.95) saturate(1.05)'});
const PITCH=P([[746,1461],[791,1461],[798,1570],[739,1570]]);
OUTL(st,1536,2752,[{d:PITCH,t0:q('पिच'),dur:.45,fill:AMB,fo:.45,w:6,glow:16}]);
sfx(q('पिच'),'pop_ui',.5);
// real photo (user's), only in the hook, with "उदाहरण" tag
A({t0:0,t1:tM,x:270,y:1140,w:580,cls:'noshadow',html:`<img src="a/V00_real_photo.png" style="width:100%;display:block;filter:drop-shadow(0 0 3px rgba(255,244,220,.8)) drop-shadow(0 30px 40px rgba(0,0,0,.6))">`,enter:'zoom',din:.3,sfx:null,z:50,float:0,
  fn:(t)=>({s:1+.06*E.inout(clamp(t/3.4)),dy:-14*E.inout(clamp(t/3.4)),r:.9*Math.sin(t*1.3)})});
GLASS(.2,tM,280,1640,'उदाहरण म्हणून',{fs:30,pad:'10px 22px 7px',sfx:null});
BIG(0,tM,470,[[0,`मॅचआधी ${GOLD('पिच')}`],[q('तपासल्याशिवाय'),`पिच तपासतोच ${GOLD('✓')}`],[q('विराट'),`${GOLD('विराट')} बॅटिंगआधी`]],{enter:'zoom',din:.25,sfx:'impact_bass',sfxv:.5});punch(.02,.06);
// three close-up insets pop out of the pitch on their words, joined by drawn lines
const PX=595,PY=1030;
[[q('विराट'),'P02_pitch_cracks.jpg','भेगा','50% 55%',570,700],[q('बॅटिंगला'),'P04_dew_grass.jpg','गवत · दव','40% 70%',860,760],[q('उतरत'),'P03_cricketer_checks_pitch.jpg','हाताने तपास','74% 72%',860,1400]].forEach(([t0,img,lab,pos,x,y])=>{
  ARROW({t0,t1:tM,d:`M ${PX} ${PY} Q ${(PX+x)/2} ${y+220} ${x} ${y+120}`,color:'#fff4d6',sw:5,drawT:.55,head:false,z:55,sfx:null});
  A({t0:t0+.12,t1:tM,x,y,w:220,cls:'chipw',html:`<div style="width:200px;height:200px;margin:0 auto;border-radius:50%;border:6px solid ${AMB};box-shadow:0 0 26px rgba(255,180,58,.6),0 16px 30px rgba(0,0,0,.6);background:url(a/${img}) ${pos}/360% auto no-repeat"></div><div style="display:inline-block;margin-top:10px;font:800 34px/1 P;color:${INK};background:${AMB};border-radius:999px;padding:10px 20px 7px;white-space:nowrap">${lab} ✓</div>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.5,z:60,float:.2})});
punch(q('नाही'),.05);
// "मग तुम्ही… आयुष्याची सगळी कमाई"
WHIP(tM);PH('P05_luxury_tower_dusk.jpg',tM,tP,{s0:1.3,s1:1.12,y0:120,y1:40});
BIG(tM,tP,470,[[tM,`मग ${GOLD('तुम्ही?')}`]]);
A({t0:q('आयुष्याची'),t1:tP,x:540,y:1180,w:760,cls:'noshadow',html:`<div style="text-align:center;font:900 120px/1 P;color:${AMB};text-shadow:0 0 30px rgba(255,180,58,.6),0 8px 30px rgba(0,0,0,.8)">₹ ₹ ₹</div><div style="text-align:center;margin-top:18px"><span style="display:inline-block;font:900 56px/1.15 P;color:${INK};background:${IVO};border-radius:22px;padding:18px 34px 12px;box-shadow:0 18px 40px rgba(0,0,0,.5)">आयुष्याची सगळी ${GOLD('<span style="color:'+RED+'">कमाई</span>')}</span></div>`,enter:'up',din:.35,sfx:'whoosh_deep',sfxv:.35,z:60,float:.2});
punch(q('कमाई'),.06);
// "पिच न तपासता लावताय?" - cracks circled in red
WHIP(tP,-1);const cr=PH('P02_pitch_cracks.jpg',tP,S[1],{s0:1.18,s1:1.1,filter:'brightness(.88) saturate(1.05)'});
OUTL(cr,1536,2752,[{d:CIRC(578,1486,120),t0:q('न तपासता'),c:RED,w:12},{d:CIRC(894,1720,105),t0:q('न तपासता')+.2,c:RED,w:12},{d:CIRC(633,2119,120),t0:q('लावताय'),c:RED,w:12}]);
BIG(tP,S[1],470,[[tP,`पिच ${GOLD('न तपासता')}`],[q('लावताय'),`पैसे ${GOLD('लावताय?')}`]]);
REDP(q('लावताय')+.15,S[1],540,1420,'✗ पिच न तपासता',{fs:50});

// ================= TWIST S1 - S2 · sample flat नाही, कागद =================
const tN=Q('नाही',S[1]);WHIP(S[1]);
PH('P06_sample_flat_glam.jpg',S[1],tN,{s0:1.2,s1:1.06,filter:'brightness(.95) saturate(1.05)'});
PH('P07_cricketer_turns_away.jpg',tN,S[2],{s0:1.06,s1:1.16,y0:-40,y1:-90});
PILL2(L(S[1]),q('फ्लॅटचं'),540,470,'पण ॲक्च्युअली…',`linear-gradient(180deg,#ff5a4e,${RED})`,{fs:48,sfx:null});
BIG(q('फ्लॅटचं'),S[2],470,[[q('फ्लॅटचं'),`फ्लॅटचं ${GOLD('पिच')} म्हणजे…`]]);
A({t0:q('सॅम्पल'),t1:q('कागदांमध्ये')+.15,x:540,y:1180,w:900,cls:'chipw',html:`<span style="position:relative;display:inline-block;font:900 62px/1.15 P;padding:24px 50px 18px;border-radius:999px;background:rgba(255,255,255,.94);color:${INK};box-shadow:0 14px 34px rgba(0,0,0,.45)">सॅम्पल फ्लॅट<span class="xb" style="position:absolute;right:-22px;top:-26px;width:78px;height:78px;border-radius:50%;background:${RED};color:#fff;font:900 46px/80px P;text-align:center;border:5px solid #fff;opacity:0">✗</span></span>`,enter:'soft',din:.6,sfx:'pop_ui',sfxv:.45,z:70,float:0,
  draw:(t,lt,oo)=>{const k=E.out(clamp((t-(tN-.12))/.4));const x=oo.el.querySelector('.xb');x.style.opacity=k;x.style.transform=`scale(${.6+.4*k})`}});
sfx(tN-.12,'impact_bass',.45);punch(tN-.1,.05);
// three document cards fan out on "कागदांमध्ये"
[['MahaRERA',-12,330],['Title',0,540],['OC',12,750]].forEach(([lab,r,x],i)=>A({t0:q('कागदांमध्ये')+i*.07,t1:S[2],x,y:1080,w:230,rot:r,cls:'noshadow',html:`<div style="height:290px;background:${IVO};border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.55);overflow:hidden"><div style="background:${[GRN,'#8a5a20',RED][i]};font:800 34px/1 P;color:#fff;padding:16px 0 12px;text-align:center">${lab}</div><div style="padding:20px 22px">${'<div style="height:12px;border-radius:6px;background:#ddd3c0;margin:12px 0"></div>'.repeat(5)}</div></div>`,enter:'rise',din:.4,sfx:i?null:'paper_rustle',sfxv:.55,z:72,float:.25}));
AMBP(q('कागदांमध्ये')+.3,S[2],540,1400,'पिच = कागद 📄',{fs:56});

// ================= PROMISE S2 - S3 · 5 गोष्टी =================
WHIP(S[2],-1);PH('P08_sales_office_desk.jpg',S[2],S[3],{s0:1.22,s1:1.1,y0:-60,y1:0,filter:'brightness(.8) saturate(.95)'});
A({t0:q('विराटने'),t1:S[3],x:800,y:990,w:340,cls:'noshadow',html:`<div style="border-radius:30px;overflow:hidden;border:6px solid ${AMB};box-shadow:0 0 30px rgba(255,180,58,.45),0 24px 50px rgba(0,0,0,.6)"><img src="a/V01_portrait.jpg" style="width:100%;display:block"></div><div style="text-align:center;margin-top:12px"><span style="display:inline-block;font:700 26px/1 P;color:#fff;background:rgba(12,14,12,.7);border-radius:999px;padding:9px 18px 6px">उदाहरण म्हणून</span></div>`,enter:'soft',din:.35,sfx:'pop_ui',sfxv:.35,z:52,float:0});
BIG(S[2],S[3],470,[[S[2],`${GOLD('विराट')} फ्लॅट घेताना`],[q('पाच'),`${GOLD('5')} गोष्टी तपासेल`]]);punch(q('पाच'),.07);
A({t0:q('पाच'),t1:S[3],x:420,y:720,w:600,cls:'chipw',html:`<div style="display:inline-flex;gap:14px">${[1,2,3,4,5].map(n=>BALL(n,92)).join('')}</div>`,enter:'zoom',din:.35,sfx:null,z:70,float:0,
  });

// ================= V1 S3 - S4 · MahaRERA नोंदणी =================
const tPos=Q('पझेशनची');WHIP(S[3]);
PH('P08_sales_office_desk.jpg',S[3],tPos,{s0:1.45,s1:1.3,x0:-120,x1:-80,y0:120,y1:80,filter:'brightness(.72) saturate(.9)'});
PH('P10_site_crane_construction.jpg',tPos,S[4],{s0:1.18,s1:1.06,filter:'brightness(.7) saturate(.95)'});
STEP(1,'MahaRERA नोंदणी',L(S[3]),S[4]);
SAY(L(S[3])+.35,S[4],540,650,'“नोंदणी नंबर द्या”','none');
CARD(q('महारेराच्या'),S[4],540,1060,680,'MahaRERA website',[
  {t:q('नंबर'),txt:'Project No. टाका',fs:38},
  {t:q('पझेशनची'),tk:q('तारीख'),txt:'📅 Possession तारीख',fs:38,c:'gold'},
  {t:q('तक्रारी'),txt:'⚠ तक्रारी किती?',fs:38,c:'red'}],{logo:'logo_maharera.png'});
AMBP(q('दिसतात'),S[4],540,1430,'सगळं तिथेच दिसतं ✓',{fs:40,pad:'14px 30px 10px'});

// ================= V2 S4 - S5 · जमिनीचा Title =================
WHIP(S[4],-1);PH('P09_lawyer_land_papers.jpg',S[4],S[5],{s0:1.2,s1:1.08,filter:'brightness(.78) saturate(.95)'});
STEP(2,'जमिनीचा Title',L(S[4]),S[5]);
MAN('O71_man_hand_asks.png',L(S[4]),S[5],270,1130,450,{flip:true});
SAY(L(S[4])+.35,S[5],520,610,'Title report द्या','left');
// land plot map that draws itself
A({t0:q('जमीन'),t1:S[5],x:790,y:830,w:380,cls:'noshadow',html:`<svg viewBox="0 0 420 300" width="420"><rect x="4" y="4" width="412" height="292" rx="18" fill="rgba(251,247,238,.95)"/><path class="pl" d="M70 230 L110 70 L300 52 L360 200 L210 258 Z" fill="rgba(31,154,82,.18)" stroke="${GRN}" stroke-width="7" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path d="M110 70 L210 258 M300 52 L210 258" stroke="#b9ae98" stroke-width="3" stroke-dasharray="8 8"/><text x="210" y="160" text-anchor="middle" font-family="P" font-weight="800" font-size="34" fill="${INK}">जमीन</text></svg>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.4,z:58,float:.15,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pl').style.strokeDashoffset=1-E.out(clamp(lt/.7))}});
CARD(q('बिल्डरची')-.3,S[5],760,1220,560,'Title तपासा',[
  {t:q('बिल्डरची'),tk:q('तपासून'),txt:'जमीन बिल्डरचीच?',fs:38},
  {t:q('कर्ज'),tk:q('तपासून'),txt:'🏦 कर्ज आहे?',fs:38,c:'red'},
  {t:q('केस'),tk:q('तपासून'),txt:'⚖ कोर्ट केस?',fs:38,c:'red'}],{enter:'right',tab:'#8a5a20'});
AMBP(q('वकिलाकडून'),S[5],760,1500,'वकिलाकडून Title search ✓',{fs:38,pad:'14px 28px 10px'});

// ================= LOOP 1 S5 - S6 · बस, 2 कागद पुरे? =================
const tNo=Q('नाही',Q('पुरे'));WHIP(S[5]);
PH('P04_dew_grass.jpg',S[5],S[6],{dark:true,s0:1.3,s1:1.15,filter:'brightness(.55) saturate(.9)'});
A({t0:L(S[5]),t1:S[6],x:540,y:1080,w:660,cls:'noshadow',html:`<img src="a/V00_real_photo.png" style="width:100%;display:block;filter:drop-shadow(0 0 3px rgba(255,244,220,.8)) drop-shadow(0 30px 40px rgba(0,0,0,.6))">`,enter:'soft',din:.35,sfx:null,z:50,float:0});
GLASS(L(S[5])+.2,S[6],540,1590,'उदाहरण म्हणून',{fs:28,pad:'9px 20px 6px',sfx:null});
BIG(S[5],S[6],470,[[S[5],'आता वाटेल…'],[q('बस'),`बस, ${GOLD('2')} कागद पुरे?`]]);
[['MahaRERA ✓',220,-8],['Title ✓',860,8]].forEach(([lab,x,r],i)=>A({t0:q('दोन कागद')+i*.12,t1:S[6],x,y:900,w:250,rot:r,cls:'noshadow',html:`<div style="background:${IVO};border-radius:18px;box-shadow:0 16px 36px rgba(0,0,0,.55);overflow:hidden"><div style="background:${i?'#8a5a20':GRN};font:800 32px/1 P;color:#fff;padding:14px 0 10px;text-align:center">${lab}</div><div style="padding:16px 22px 18px">${'<div style="height:11px;border-radius:6px;background:#ddd3c0;margin:10px 0"></div>'.repeat(4)}</div></div>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.45,z:60,float:.3}));
REDP(L(tNo),S[6],540,1450,'नाही! अजून 3',{fs:60});

// ================= V2b S6 - S7 · परवानग्या: Plan · CC · OC =================
const tRd=Q('तयार'),tON=Q('ओसी नसेल');WHIP(S[6],-1);
PH('P10_site_crane_construction.jpg',S[6],tRd,{s0:1.3,s1:1.15,y0:80,y1:0,filter:'brightness(.75) saturate(.95)'});
PH('P05_luxury_tower_dusk.jpg',tRd,S[7],{s0:1.08,s1:1.2,filter:t=>`brightness(${t>L(tON)?.5:.8}) saturate(.95)`});
STEP(3,'परवानग्या',L(S[6]),S[7]);
SAY(L(S[6])+.35,L(tON),540,650,'“Plan · CC · OC द्या”','none');
CARD(q('परवानग्या'),L(tON),540,1060,680,'परवानग्या',[
  {t:q('मंजूर'),txt:'Plan · मंजूर नकाशा',fs:38},
  {t:q('सर्टिफिकेट'),txt:'CC · बांधकाम सुरू',fs:38},
  {t:q('ओसी'),txt:'OC · तयार flat साठी',fs:38,c:'gold'}],{tab:'#3d4a3f',exit:'left',dout:.3});
// no OC -> water, power, loan trouble
PILL2(L(tON),S[7],540,660,'OC नसेल तर…','rgba(12,14,12,.7);border:3px solid '+RED,{fs:52});
[['💧','पाणी',q('पाणी'),230],['⚡','वीज',q('वीज'),540],['🏦','लोन',q('लोनमध्ये'),850]].forEach(([ic,lab,t0,x])=>A({t0,t1:S[7],x,y:1020,w:270,cls:'chipw',html:`<div style="position:relative;display:inline-block;width:230px;padding:26px 0 20px;background:${IVO};border-radius:28px;box-shadow:0 18px 40px rgba(0,0,0,.55)"><div style="font:400 96px/1 P">${ic}</div><div style="font:900 46px/1.2 P;color:${INK};margin-top:10px">${lab}</div><div style="position:absolute;right:-16px;top:-16px;width:66px;height:66px;border-radius:50%;background:${RED};color:#fff;font:900 40px/68px P;border:4px solid #fff">✗</div></div>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.5,z:62,float:.2}));
REDP(q('अडचण'),S[7],540,1380,'अडचण येऊ शकते!',{fs:56});

// ================= V3a S7 - S8 · Carpet area =================
WHIP(S[7]);const fl=PH('P11_empty_flat_floor.jpg',S[7],S[8],{s0:1.1,s1:1.0,filter:'brightness(.78) saturate(.95)'});
OUTL(fl,1536,2752,[{d:'M 365 1871 L 1259 1232',t0:q('कार्पेट'),dur:.6,c:AMB,w:14,glow:20}]);
STEP(4,'Carpet area',L(S[7]),S[8]);
SAY(L(S[7])+.35,S[8],540,650,'Agreement दाखवा','right');
// floor plan: carpet (green, inside walls) vs super built-up (red dashed, outside)
A({t0:q('कार्पेट'),t1:S[8],x:810,y:920,w:380,cls:'noshadow',html:`<svg viewBox="0 0 380 300" width="380"><rect x="4" y="4" width="372" height="292" rx="18" fill="rgba(251,247,238,.95)"/><rect class="sb" x="30" y="28" width="320" height="244" rx="6" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="14 10" opacity="0"/><rect x="72" y="66" width="236" height="168" fill="rgba(31,154,82,.25)" stroke="${INK}" stroke-width="10"/><path d="M190 66 V150 M72 150 H150" stroke="${INK}" stroke-width="6"/><text x="190" y="215" text-anchor="middle" font-family="P" font-weight="800" font-size="28" fill="${GRN}">carpet</text></svg>`,enter:'pop',din:.3,sfx:'pop_ui',sfxv:.4,z:58,float:.15,
  draw:(t,lt,oo)=>{oo.el.querySelector('.sb').style.opacity=t>=q('सुपर')?1:0}});
CARD(q('ॲग्रीमेंटमध्ये'),S[8],480,1230,780,'Agreement for Sale',[
  {t:q('रेरा'),tk:q('पाहा'),txt:'RERA carpet area ___ sq.ft',fs:40,c:'gold'},
  {t:q('सुपर'),tk:q('नाही',q('सुपर')),txt:'Super built-up',fs:40,c:'red'}],{tab:'#3d4a3f'});
REDP(q('नाही',q('सुपर')),S[8],760,1530,'Super built-up नाही ✗',{fs:40,pad:'14px 30px 10px'});

// ================= LOOP 2 S8 - S9 · किंमत एवढीच? =================
const tNo2=Q('नाही',Q('एवढीच'));WHIP(S[8],-1);
PH('P05_luxury_tower_dusk.jpg',S[8],S[9],{dark:true,s0:1.35,s1:1.2,y0:200,y1:150,filter:'brightness(.6) saturate(.95)'});
A({t0:L(S[8]),t1:S[9],x:540,y:960,w:620,cls:'noshadow',html:`<svg viewBox="0 0 620 330" width="620"><path d="M120 20 H590 a20 20 0 0 1 20 20 V290 a20 20 0 0 1 -20 20 H120 L20 165 Z" fill="${AMB}" stroke="#fff" stroke-width="6"/><circle cx="95" cy="165" r="22" fill="#fff"/><text x="360" y="150" text-anchor="middle" font-family="P" font-weight="900" font-size="64" fill="${INK}">₹ किंमत</text><text x="360" y="235" text-anchor="middle" font-family="P" font-weight="700" font-size="40" fill="${INK}">फ्लॅटची</text></svg>`,enter:'soft',din:.4,sfx:'pop_ui',sfxv:.35,z:60,float:0});
BIG(S[8],S[9],470,[[S[8],'मग किंमत…'],[q('एवढीच'),`${GOLD('एवढीच?')}`]]);
REDP(L(tNo2),S[9],540,1400,'नाही!',{fs:64});

// ================= V3b S9 - S10 · लपलेला खर्च (receipt) =================
WHIP(S[9]);PH('P08_sales_office_desk.jpg',S[9],S[10],{s0:1.5,s1:1.35,x0:160,x1:120,y0:200,y1:160,filter:'brightness(.7) saturate(.9)'});
STEP(5,'लपलेला खर्च',L(S[9]),S[10]);
MAN('O71_man_hand_asks.png',L(S[9]),S[10],820,1130,430);
SAY(L(S[9])+.35,S[10],560,650,'खरी किंमत सांगा','right');
CARD(q('लपलेला'),S[10],330,1110,600,'🧾 खरा खर्च',[
  {t:q('लपलेला'),tk:null,txt:'फ्लॅटची किंमत',fs:36},
  {t:q('स्टॅम्प'),txt:'Stamp duty',fs:36,mark:'+'},
  {t:q('रजिस्ट्रेशन'),txt:'Registration',fs:36,mark:'+'},
  {t:q('जीएसटी'),txt:'GST 5% *',fs:36,mark:'+'},
  {t:q('पार्किंग'),txt:'Parking',fs:36,mark:'+'},
  {t:q('मेंटेनन्स'),txt:'Maintenance deposit',fs:36,mark:'+'},
  {t:q('खरी किंमत'),tk:q('काढा'),txt:'= खरी किंमत ↑',fs:40,c:'gold'}],{tab:'#3d4a3f',receipt:true});
GLASS(q('जीएसटी')+.3,S[10],330,1560,'* बांधकाम सुरू असलेल्या flat वर',{fs:28,pad:'10px 22px 7px',sfx:null});

// ================= RECAP S10 - S11 · PITCH REPORT board =================
WHIP(S[10],-1);const st2=PH('P01_stadium_night.jpg',S[10],S[11],{s0:1.5,s1:1.3,x0:0,x1:0,y0:-260,y1:-200,filter:'brightness(.6) saturate(1)'});
OUTL(st2,1536,2752,[{d:PITCH,t0:S[10]+.2,dur:.4,fill:AMB,fo:.3,w:7,glow:16}]);
const RC=[['MahaRERA',q('एक महारेरा')],['Title',q('दोन टायटल')],['Plan · CC · OC',q('तीन परवानग्या')],['Carpet area',q('चार कार्पेट')],['खरी किंमत',q('पाच खरी')]];
RC.forEach(([,t])=>{sfx(t,'pop_ui',.5)});
A({t0:q('पिच रिपोर्ट'),t1:S[11],x:540,y:980,w:860,cls:'noshadow',enter:'zoom',din:.35,sfx:'impact_bass',sfxv:.45,z:70,float:0,
  html:`<div style="${LEDBG};border:4px solid #2b2f2a;border-radius:26px;padding:26px 34px 22px;box-shadow:0 0 50px rgba(255,180,58,.3),0 24px 50px rgba(0,0,0,.7)">
   <div style="text-align:center;font:900 52px/1 P;letter-spacing:6px;color:${AMB};text-shadow:0 0 16px #ff9a1a;margin-bottom:18px">PITCH REPORT</div>
   ${RC.map(([lab],i)=>`<div class="rr${i}" style="display:flex;align-items:center;gap:22px;padding:12px 10px;border-top:2px solid #1d201b;opacity:.28">${BALL(i+1,68)}<div style="flex:1;font:800 46px/1.2 P;color:#fff;white-space:nowrap">${lab}</div><div class="ok" style="width:60px;height:60px;border-radius:50%;background:#262a22;color:#fff;font:900 36px/62px P;text-align:center"></div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{RC.forEach(([,tt],i)=>{const r=oo.el.querySelector('.rr'+i);const on=t>=tt;r.style.opacity=on?1:.28;r.style.background=on?'rgba(255,180,58,.08)':'none';
    const o=r.querySelector('.ok');o.textContent=on?'✓':'';o.style.background=on?GRN:'#262a22';o.style.transform=''})}});

// ================= INSIGHT S11 - S12 · पिच सगळ्यांसाठी एकच =================
WHIP(S[11]);const st3=PH('P01_stadium_night.jpg',S[11],S[12],{s0:1.2,s1:1.35,x0:-60,x1:-60,y0:-100,y1:-160,filter:'brightness(.85) saturate(1.05)'});
OUTL(st3,1536,2752,[{d:PITCH,t0:q('पिच',S[11]),dur:.4,fill:AMB,fo:.35,w:8,glow:18}]);
A({t0:L(S[11]),t1:S[12],x:440,y:1120,w:600,cls:'noshadow',html:`<img src="a/V00_real_photo.png" style="width:100%;display:block;filter:drop-shadow(0 0 3px rgba(255,244,220,.8)) drop-shadow(0 30px 40px rgba(0,0,0,.6))">`,enter:'soft',din:.5,sfx:null,z:50,float:0,fn:(t,lt)=>({s:1+.03*E.inout(clamp(lt/3.3))})});
A({t0:L(S[11])+.3,t1:S[12],x:790,y:1455,w:88,cls:'noshadow',img:'O73_stumps_ball.png',enter:'soft',din:.5,sfx:null,z:45,float:0});
GLASS(L(S[11])+.3,S[12],440,1640,'उदाहरण म्हणून',{fs:28,pad:'9px 20px 6px',sfx:null});
BIG(S[11],S[12],470,[[S[11],`${GOLD('विराट')} असो वा ${GOLD('तुम्ही')}`],[q('पिच',S[11]),`पिच ${GOLD('सगळ्यांसाठी एकच')}`]]);punch(q('एकच'),.06);

// ================= CTA S12 - S13 · कोणती राहिली? =================
WHIP(S[12],-1);PH('P02_pitch_cracks.jpg',S[12],S[13],{dark:true,s0:1.3,s1:1.15,filter:'brightness(.55) saturate(.9)'});
A({t0:L(S[12]),t1:S[13],x:540,y:640,w:900,cls:'noshadow',html:`<div style="background:${IVO};border-radius:30px;padding:28px 34px 22px;box-shadow:0 20px 50px rgba(0,0,0,.55);text-align:center;font:900 54px/1.3 P;color:${INK}">5 पैकी कोणती गोष्ट<br><span style="color:${RED}">तपासली नव्हती?</span></div>`,enter:'zoom',din:.3,sfx:'pop_ui',sfxv:.5,z:60,float:.1});
A({t0:q('पाचपैकी'),t1:S[13],x:540,y:930,w:640,cls:'chipw',html:`<div style="display:inline-flex;gap:16px">${[1,2,3,4,5].map(n=>BALL(n,96)).join('')}</div>`,enter:'pop',din:.3,sfx:null,z:62,float:0,
  });
COMMENT_BOX(q('कमेंटमध्ये'),S[13]-.05,q('कमेंटमध्ये')+.05,Q('लिहा'),'माझं 3 राहिलं 😅',{y:1290,typeDur:.4});

// ================= OUTRO S13 - END =================
WHIP(S[13]);PH('P01_stadium_night.jpg',S[13],END+1,{dark:true,s0:1.15,s1:1.05,filter:'brightness(.5) saturate(.9)'});
BIG(S[13],END+1,500,[[S[13],'अशाच रिअल इस्टेट माहितीसाठी']],{fs:54});
A({t0:q('रिअल'),t1:END+1,x:540,y:880,w:740,cls:'noshadow',html:`<div style="background:${IVO};border-radius:30px;padding:44px 56px 38px;box-shadow:0 20px 50px rgba(0,0,0,.55)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`,enter:'zoom',din:.45,sfx:'whoosh_deep',sfxv:.4,z:50,float:.2});
FOLLOW_FLIP(q('पेजला'),END+1,Q('फॉलो'),{y:1260,col:GRN});
A({t0:Q('फॉलो')+.3,t1:END+1,x:540,y:1440,w:960,cls:'chipw',enter:'fade',din:.4,float:0,z:40,sfx:null,html:`<div style="font:600 21px/1.5 P;color:rgba(255,255,255,.85)">* RERA कायदा 2016 · MahaRERA · GST 5% (बांधकाम सुरू flat, 1 Apr 2019 पासून)<br>नाव फक्त उदाहरण म्हणून · विराट कोहलीशी संबंध नाही · कायदेशीर सल्ला नाही · माहिती दि. 2 डिसें 2026</div>`});

// calm pass (user 2 Dec: "decent thev ekdam"): every element fades in with a small rise, nothing floats, no camera punch/shake/flash
for(const o of ITEMS){o.float=0;if(o.over||o.enter==='fade')continue;o.enter='soft';o.din=Math.max(.6,Math.min(o.din,.7));if(o.exit!=='fade'){o.exit='fade';o.dout=.25}}
CAM.length=0;FLASH.length=0;
// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{for(let i=SFX.length-1;i>=0;i--)if(SFX[i].type==='impact_bass')SFX.splice(i,1);const PRI={impact_bass:3,stamp:3,whoosh_deep:2,paper_rustle:2,click:2,chime_rise:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}

/*STUDIO-SFX-BEGIN (Reel Studio makes this block from site/sfx_edits.json: effects moved or removed on the timeline - do not edit by hand; Claude folds these into the code above)*/
;(function(){const E=[{"type": "chime_rise", "t0": 45.96, "del": true}, {"type": "chime_rise", "t0": 31.68, "del": true}, {"type": "chime_rise", "t0": 24.56, "del": true}, {"type": "chime_rise", "t0": 51.72, "del": true}, {"type": "chime_rise", "t0": 67.22, "del": true}];const B=buildScenes;buildScenes=function(){B.apply(this,arguments);for(const k of E){const i=SFX.findIndex(s=>!s._sx&&s.type===k.type&&Math.abs(s.t-k.t0)<.002);if(i<0)continue;if(k.del){SFX.splice(i,1);continue}SFX[i]._sx=1;SFX[i]._t0=k.t0;SFX[i].t=k.t}}})();
/*STUDIO-SFX-END*/
