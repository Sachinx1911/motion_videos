// reel_property_docs · look "कागद काउंटडाउन" (look.md, storyboard v5). Times from cues.js (Q = start of a script phrase on vo_t.wav).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const K={y:'#FFD23F',g:'#2EDB8B',gd:'#1FA055',r:'#E5344B',ink:'#1C1B26'};
// ---------- background: glow per beat + stars ----------
const GLOWS=[];const GLW=(t,c)=>GLOWS.push([t,c]);
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
function GLOWAT(t){if(!GLOWS.length)return;let i=0;for(let k=0;k<GLOWS.length;k++)if(GLOWS[k][0]<=t)i=k;
  const a=hx(GLOWS[Math.max(0,i-1)][1]),b=hx(GLOWS[i][1]),p=i?E.inout(clamp((t-GLOWS[i][0])/.7)):1;const c=a.map((v,k)=>Math.round(lerp(v,b[k],p)));
  document.getElementById('glow').style.background=`radial-gradient(ellipse 85% 52% at 50% 38%,rgb(${c}) 0%,rgba(${c},.45) 45%,rgba(11,11,22,0) 100%)`}
const STARS=[];{const R=rnd(5);for(let i=0;i<80;i++)STARS.push({x:R()*1080,y:R()*1920,r:1.4+R()*2.6,ph:R()*7,a:.3+R()*.6,s:2+R()*6})}
drawBokeh=(c,t)=>{c.fillStyle='#fff';for(const s of STARS){c.globalAlpha=s.a*(.55+.45*Math.sin(t*1.4+s.ph));c.beginPath();c.arc(s.x,((s.y-t*s.s)%1920+1920)%1920,s.r,0,7);c.fill()}c.globalAlpha=1};
// ---------- paper builder (same as sb/storyboard.html, 2x) ----------
let _sd=7;const srnd=()=>(_sd=(_sd*9301+49297)%233280)/233280;
function DOC(d){const w=d.w||640,h=d.h||820;let x='';
  if(d.t)x+=`<div class="em"></div><div class="t" style="${d.ts?'font-size:'+d.ts+'px':''}">${d.t}</div><div class="s">${d.s||''}</div><hr>`;
  if(d.inner)x+=d.inner;
  const lw=w*.22,rw=w*.48;
  for(let i=0;i<(d.b||0);i++){const c=d.hl===i?' hl':d.hr===i?' hr':'';x+=`<div class="bar${c}"><i style="width:${Math.round(lw*(.6+.4*srnd()))}px"></i><i style="width:${Math.round(rw*(.6+.4*srnd()))}px"></i></div>`}
  if(d.ph)x+='<div class="ph"></div>';
  if(d.wm!==0)x+='<div class="wm">नमुना</div>';
  if(d.seal)x+=`<div class="seal">${d.seal===1?'शिक्का':d.seal}</div>`;
  let cb='';if(d.call)cb=`<div class="cb" style="position:absolute;left:${d.call.x||50}%;top:0;opacity:0;z-index:5"><span class="call ${d.call.c||''}" style="${d.call.fs?'font-size:'+d.call.fs+'px':''}">${d.call.txt}</span></div>`;
  return `<div class="doc ${d.cls||''}" style="width:${w}px;height:${h}px">${x}</div>${cb}`}
function CALLDRAW(c){return (t,lt,oo)=>{const cb=oo.el.querySelector('.cb');if(!cb)return;
  if(oo.cy===undefined){const b=oo.el.querySelector('.bar.hl,.bar.hr');oo.cy=b?b.offsetTop+16:(c.y||400);cb.style.top=oo.cy+'px'}
  const p=clamp((t-c.tt)/.35);cb.style.opacity=p>0?1:0;cb.style.transform=`translate(-50%,-50%) rotate(${c.r||-2}deg) scale(${p>0?lerp(2.1,1,E.out(p)):0})`}}
// ---------- icons ----------
const ICO={
 drop:w=>`<svg viewBox="0 0 100 120" width="${w}"><path d="M50 6C30 40 14 58 14 80a36 36 0 0 0 72 0C86 58 70 40 50 6z" fill="#4FB3FF" stroke="#fff" stroke-width="5"/><path d="M34 82a16 16 0 0 0 14 16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/></svg>`,
 bank:w=>`<svg viewBox="0 0 120 110" width="${w}"><path d="M60 6L8 32h104z" fill="#FFD23F"/><rect x="8" y="34" width="104" height="8" fill="#FFD23F"/><g fill="#fff"><rect x="18" y="46" width="12" height="40"/><rect x="42" y="46" width="12" height="40"/><rect x="66" y="46" width="12" height="40"/><rect x="90" y="46" width="12" height="40"/></g><rect x="4" y="90" width="112" height="14" rx="3" fill="#FFD23F"/></svg>`,
 house:(w,c='#F7F4EA')=>`<svg viewBox="0 0 120 110" width="${w}"><path d="M60 8L8 50h14v52h76V50h14z" fill="${c}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect x="48" y="66" width="24" height="36" fill="#1F3A7A"/><rect x="28" y="58" width="14" height="14" fill="#4FB3FF"/><rect x="78" y="58" width="14" height="14" fill="#4FB3FF"/></svg>`,
 key:w=>`<svg viewBox="0 0 140 70" width="${w}"><circle cx="34" cy="35" r="26" fill="none" stroke="#FFD23F" stroke-width="12"/><path d="M58 35h74M110 35v20M126 35v14" stroke="#FFD23F" stroke-width="12" stroke-linecap="round"/></svg>`,
 court:w=>`<svg viewBox="0 0 120 110" width="${w}"><path d="M60 4L6 30h108z" fill="#FFD23F"/><g fill="#F7F4EA"><rect x="16" y="36" width="12" height="48"/><rect x="40" y="36" width="12" height="48"/><rect x="68" y="36" width="12" height="48"/><rect x="92" y="36" width="12" height="48"/></g><rect x="6" y="88" width="108" height="14" rx="3" fill="#FFD23F"/></svg>`,
 lock:w=>`<svg viewBox="0 0 80 100" width="${w}"><path d="M20 44V30a20 20 0 0 1 40 0v14" fill="none" stroke="#fff" stroke-width="10"/><rect x="8" y="42" width="64" height="52" rx="10" fill="#E5344B" stroke="#fff" stroke-width="5"/><circle cx="40" cy="64" r="7" fill="#fff"/><rect x="37" y="66" width="6" height="16" fill="#fff"/></svg>`,
 bookmark:w=>`<svg viewBox="0 0 80 100" width="${w}"><path d="M12 8h56v86L40 74 12 94z" fill="#fff"/></svg>`,
 x:w=>`<svg viewBox="0 0 100 100" width="${w}"><circle cx="50" cy="50" r="46" fill="#E5344B" stroke="#fff" stroke-width="7"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`,
};
const PERSON=(c,w)=>`<svg viewBox="-30 -42 60 84" width="${w}"><circle cy="-20" r="16" fill="${c}"/><path d="M-27 40 Q-27 2 0 2 Q27 2 27 40Z" fill="${c}"/></svg>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=89.9;window.END=END;
const q=(p,a=-1,d=0)=>{try{return Q(p,a)}catch(e){console.log('CUE MISSING '+p);return d}};
const REV=(t,lt,o)=>{if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t])}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*18}px) scale(${.92+.08*E.back(p)})`}};
const DT=t=>`data-t="${L(t)}" style="opacity:0"`;
const H=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1:L(t1)+.25,x,y,w,cls:'chipw noshadow',html,enter:'pop',din:.4,exit:'fade',dout:.3,float:.2,z:40,sfx:'pop',sfxv:.45},o));
const CAP=(t0,t1,l1,l2='',c2='w',t2=null,o={})=>A(Object.assign({t0:L(t0),t1:L(t1)+.05,x:540,y:1310,w:1000,cls:'chipw noshadow',cap:1,
  html:`<div class="cap" style="${o.fs?'font-size:'+o.fs+'px':''}">${l1}${l2?`<b class="${c2}" ${t2?DT(t2):''}>${l2}</b>`:''}</div>`,enter:'up',din:.35,exit:'fade',dout:.2,float:0,z:60,draw:REV},o));
const PAPER=(t0,t1,x,y,d,o={})=>{if(d.call)d.call.tt=L(d.call.t);const it=A(Object.assign({t0:L(t0),t1:L(t1)+.25,x,y,w:d.w||640,cls:'noshadow',html:DOC(d),rot:-3,enter:'right',din:.55,exit:'left',dout:.35,float:.3,z:30,sfx:'paper',sfxv:.8},o));
  if(d.call){it.draw=CALLDRAW(d.call);sfx(d.call.tt,'pop',.6)}return it};
const STAMP=(t0,t1,x,y,txt,c='g',o={})=>{shake(L(t0)+.22,9);return A(Object.assign({t0:L(t0),t1:L(t1)+.25,x,y,w:o.w||560,cls:'chipw noshadow',html:`<span class="stp ${c}" style="${o.fs?'font-size:'+o.fs+'px':''}">${txt}</span>`,enter:'stamp',din:.3,rot:-8,exit:'fade',dout:.3,float:0,z:55,sfx:'stamp',sfxv:.8,over:1},o))};
const TR=t=>{flash(L(t),.16,'#fff');punch(L(t),.05);sfx(L(t)-.25,'whoosh',.55)};

// ---------- times ----------
const tLakh=q('लाखो',-1,2.6),tAdk=q('अडकू',-1,3.7),
 tP=q('नवीन फ्लॅटचे',-1,4.3),tRs3=q('रीसेलचे',-1,5.6),tNM=q('नवी मुंबईचा',-1,6.8),
 t1=q('एक महारेरा',-1,8.3),tM1=q('महारेरा नंबर',-1,8.7),tSite=q('साइटवर',-1,10.2),tSw=q('तपासा',-1,11.1),
 t2=q('दोन मंजूर',-1,11.5),tCC=q('आणि CC',-1,12.7),tJit=q('जितका',-1,13.5),tTit=q('तितकेच',-1,14.6),
 t3=q('तीन टायटल',-1,15.4),t30=q('तीस वर्षांचा',-1,16.6),tVak=q('वकिलाचा',-1,17.5),
 t4=q('चार रजिस्टर्ड',-1,18.0),tRera=q('रेरा कायदा',-1,19.4),tDaha=q('दहा',-1,22.4),tJast=q('जास्त पैसे',-1,23.3),
 tL1=q('पण फ्लॅट',-1,24.7),t5v=q('पाचवा',-1,26.4),tChavi=q('चावी',-1,28.1),
 t5=q('पाच OC',-1,28.9),tNas=q('OC नसेल',-1,30.1),tPani=q('पाणी',-1,31.2),tLon=q('लोन',-1,31.8),tRsl=q('रीसेल अडकू',-1,32.3),
 tAata=q('आता रीसेल',-1,33.4),t6=q('सहा साखळी',-1,34.4),tBp=q('बिल्डरपासूनचे',-1,35.4),tInd=q('इंडेक्स',-1,37.1),tKadi=q('एक कडी',-1,38.0),tKach=q('टायटल कच्चं',-1,39.3),
 t7=q('सात सोसायटीचं',-1,40.2),tOrig=q('ओरिजिनल',-1,41.4),tNoD=q('आणि नो',-1,42.6),
 t8=q('आठ प्रॉपर्टी',-1,43.3),tLight=q('लाईट बिलाच्या',-1,45.1),tSC=q('सुप्रीम',-1,46.0),tJun=q('जुन्या',-1,47.3),tNav=q('नव्या मालकाकडून',-1,49.3),tVas=q('वसूल',-1,50.3),
 tL2=q('आणि नववा',-1,51.1),tMP=q('मुंबईपुण्यात',-1,52.4),
 tAct=q('पण ॲक्च्युअली',-1,54.0),tNMi=q('नवी मुंबईत',-1,55.3),tSid=q('सिडकोची',-1,56.4),tLeas=q('लीजवर',-1,57.0),tPaya=q('इथे खरा',-1,57.6),t712=q('सातबारा',-1,58.4),tLK=q('सिडकोचा लीज',-1,59.3),
 t9=q('नऊ सिडको',-1,60.6),tVik=q('विकणाऱ्याचं',-1,61.9),tRec=q('सिडकोच्या रेकॉर्डवर',-1,62.8),tTap=q('का ते तपासा',-1,64.0),tFH=q('सोसायटी फ्रीहोल्ड',-1,64.8),tMag=q('तो कागद मागा',-1,66.7),
 tList=q('म्हणजे लिस्ट',-1,67.4),
 tR=[q('एक महारेरा',67,68.5),q('दोन नकाशा',67,69.5),q('तीन टायटल',67,71.2),q('चार रजिस्टर्ड',67,72.1),q('पाच OC',67,73.7),q('सहा साखळी',67,74.7),q('सात शेअर',67,75.9),q('आठ पावत्या',67,77.1),q('नऊ सिडको',67,78.1)],
 tIns=q('कागद अपूर्ण',-1,79.4),tSwa=q('स्वस्त',-1,80.7),tMahag=q('महाग',-1,82.1),
 tCta=q('ही लिस्ट',-1,82.7),tSave=q('सेव्ह करा',-1,83.3),tMit=q('मित्राला',-1,84.6),tYat=q('यातला',-1,85.3),tCom=q('कमेंटमध्ये',-1,87.0),tAam=q('आणि आमच्या',-1,88.2),tFol=q('फॉलो',-1,89.2);

// glow per beat (crimson / navy / teal / amber / grey, no purple)
const G={cr:'#3E1726',nv:'#17284D',tl:'#173D3F',am:'#362B10',gy:'#2B3441',nt:'#1B1A30'};
[[0,G.cr],[tP,G.nv],[t2,G.tl],[t3,G.am],[t4,G.tl],[tL1,G.am],[t5,G.nv],[tAata,G.cr],[t7,G.nv],[t8,G.gy],[tL2,G.am],[tAct,G.tl],[t9,G.nv],[tList,G.nv],[tIns,G.cr],[tCta,G.nv]].forEach(([t,c])=>GLW(L(t),c));

// chrome: logo all reel
A({t0:-.05,t1:END,x:540,y:80,w:160,cls:'noshadow',enter:'fade',din:.01,float:0,z:90,html:`<div style="background:#fff;border-radius:16px;padding:8px 16px"><img src="a/logo.png" style="width:100%;display:block"></div>`});
// label + 9 dashes (as reference "कागद n/9")
const LABS=[[tP,'9 कागद · 3 गट',-1],[t1,'कागद 1/9 · महारेरा',0],[t2,'कागद 2/9 · नकाशा + CC',1],[t3,'कागद 3/9 · टायटल',2],[t4,'कागद 4/9 · रजिस्टर्ड करार',3],
 [tL1,'कागद 5/9 · ?',4],[t5,'कागद 5/9 · OC',4],[tAata,'रीसेल · 3 कागद',5],[t6,'कागद 6/9 · साखळी',5],[t7,'कागद 7/9 · शेअर सर्टिफिकेट',6],[t8,'कागद 8/9 · पावत्या',7],
 [tL2,'कागद 9/9 · ?',8],[tAct,'कागद 9/9 · नवी मुंबई',8],[t9,'कागद 9/9 · सिडको ट्रान्सफर',8]].map(([t,s,i])=>[L(t),s,i]);
A({t0:L(tP),t1:L(tList)+.3,x:540,y:200,w:1000,cls:'chipw noshadow',enter:'down',din:.4,exit:'fade',dout:.3,float:0,z:90,hud:1,
  html:`<div class="lab">.</div><div class="dash" style="margin-top:22px">${'<i></i>'.repeat(9)}</div>`,
  draw:(t,lt,oo)=>{let cur=LABS[0];for(const l of LABS)if(t>=l[0])cur=l;
    if(oo.cl!==cur){oo.cl=cur;oo.el.querySelector('.lab').innerHTML=cur[1];oo.el.querySelectorAll('.dash i').forEach((e,i)=>e.className=i<cur[2]?'d':i===cur[2]?'c':'')}
    const lb=oo.el.querySelector('.lab'),p=clamp((t-cur[0])/.35);lb.style.transform=`scale(${1+Math.sin(p*Math.PI)*.06})`}});
LABS.slice(1).forEach(l=>sfx(l[0],'swoosh',.35));

// ---------- S1 hook (0 - nav) ----------
const FAN=(t0,t1,cx,cy,o={})=>{const R=[[-34,'pk'],[-22,''],[-10,'bl'],[2,'gr'],[14,'nv'],[26,'']];
  R.forEach(([rz,c],i)=>{const last=i===5;const d=last?{t:o.title||'कागद',s:'(नमुना)',b:6,seal:1,w:340,h:450,cls:c,ts:38}:{b:c==='nv'?0:6,w:340,h:450,cls:c,wm:c==='nv'?0:1};
    const st=t0<.1; // hook: visible from frame 0 as a stack, then fans out (no pop-in glitch)
    A({t0:st?-.05:L(t0)+i*.07,t1:L(t1)+.25,x:cx,y:cy+40,w:340,cls:'noshadow',html:DOC(d),rot:0,enter:st?'fade':'pop',din:st?.01:.5,exit:o.exit||'pop',dout:.35,float:.15,z:20+i,sfx:st?(i?null:'paper'):(i%2?null:'paper'),sfxv:.5,
      moves:[{t:(st?.1:L(t0)+.45)+i*.05,dur:.75,ease:'out',x:cx-70+i*28,y:cy+Math.abs(i-2.5)*10,r:rz},...(o.moves?o.moves(i,rz):[])]})})};
CAP(0,tP,'हे 9 कागद बघितले नाहीत, तर','लाखो भरूनही घर अडकू शकतं','r',tLakh,{t0:-.05,enter:'fade',din:.01});
H(0,tP,540,250,500,`<span class="call y" style="font-size:72px;padding:22px 44px 16px">9 कागद</span>`,{float:0,z:70,sfx:null,t0:-.05,enter:'fade',din:.01});
FAN(0,tP,560,650);
H(tAdk,tP,540,1035,700,`<span class="call r" style="font-size:52px">घर अडकू शकतं</span>`,{rot:-3,sfx:'stamp',sfxv:.6,z:70});shake(L(tAdk)+.15,12);

// ---------- S2 promise ----------
TR(tP);
CAP(tP,t1,'नवीन 5 · रीसेल 3','नवी मुंबईचा 1 खास','y',tNM);
PAPER(tP,t1,206,580,{t:'नवीन फ्लॅट',s:'5 कागद',b:6,w:300,h:430,ts:36},{rot:-6,enter:'left',exit:'pop'});
PAPER(tRs3,t1,540,566,{t:'रीसेल',s:'3 कागद',b:6,w:300,h:430,cls:'bl',ts:36},{rot:0,enter:'rise',exit:'pop'});
H(tNM,t1,874,580,300,`<div class="dark" style="width:300px;height:430px"><div style="font:800 130px/1 P;color:${K.y}">?</div><div style="font:800 34px/1.2 P;color:#fff;margin-top:14px">नवी मुंबई</div></div>`,{rot:6,enter:'right',din:.5,exit:'pop',sfx:'whoosh'});
[[tP,206,'5',''],[tRs3,540,'3',''],[tNM,874,'1','y']].forEach(([t,x,n,c])=>H(t+.25,t1,x,880,200,`<span class="call ${c}" style="font-size:52px">${n}</span>`,{z:45}));

// ---------- S3 कागद 1 महारेरा ----------
TR(t1);
CAP(t1,t2,'1 · <span class="y">महारेरा नंबर</span>','साइटवर स्वतः तपासा','g',tSite);
PAPER(t1,tSite,540,700,{t:'महारेरा नोंदणी',s:'प्रोजेक्ट प्रमाणपत्र (नमुना)',b:11,hl:3,seal:1,cls:'gr',call:{txt:'P5XXXXXXXXXX',t:tM1,x:46}});
H(tSite,t2,540,680,780,`<div class="ui"><div class="hd">महारेरा · प्रोजेक्ट शोधा</div>
 <div class="rw"><span>नोंदणी क्र.</span>P5XXXXXXXXXX</div><div class="rw"><span>प्रोजेक्ट</span>नमुना हाइट्स</div><div class="rw" style="border:0"><span>स्थिती</span><b style="color:${K.gd}" ${DT(tSw-.3)}>नोंदणीकृत ✓</b></div></div>`,
 {enter:'right',din:.5,exit:'left',sfx:'whoosh',draw:REV});
A({t0:L(tSite)+.3,t1:L(t2)+.2,x:760,y:780,w:90,cls:'noshadow',html:CURSOR,enter:'up',din:.3,float:0,z:70,fn:t=>({s:t>L(tSw)-.35&&t<L(tSw)-.2?.85:1})});sfx(L(tSw)-.35,'click',.7);
STAMP(tSw,t2,560,1015,'साइटवर स्वतः ✓','g',{fs:52});

// ---------- S4 कागद 2 नकाशा + CC ----------
TR(t2);
CAP(t2,t3,'2 · <span class="y">मंजूर नकाशा + CC</span>','जितका प्लॅन पास, तितकेच मजले','g',tJit,{fs:64});
const PLAN=`<svg viewBox="0 0 560 330" width="100%" style="display:block;margin:4px 0 10px"><g fill="none" stroke="#1F3A7A" stroke-width="6"><rect x="10" y="10" width="540" height="310"/><path d="M220 10v170M10 180h330M340 180v140M400 10v120M400 130h150"/></g>
 <g font-family="P" font-weight="700" font-size="26" fill="#1F3A7A"><text x="60" y="100">हॉल</text><text x="250" y="100">बेड</text><text x="430" y="80">किचन</text><text x="120" y="260">बेड</text><text x="400" y="260">बाथ</text></g>
 <path d="M10 330h540" stroke="#E5344B" stroke-width="4" stroke-dasharray="14 10"/></svg>`;
PAPER(t2,tJit,470,690,{t:'मंजूर नकाशा',s:'बांधकाम नकाशा (नमुना)',inner:PLAN,b:5,cls:'bl',seal:1,w:600,h:780},{rot:-4});
PAPER(tCC,tJit,800,800,{t:'CC',s:'बांधकाम परवानगी (नमुना)',b:7,hl:2,cls:'pk',seal:1,w:400,h:520,call:{txt:'CC ✓',t:tCC+.4,x:50}},{rot:6,z:32,over:1});
// building grows floor by floor, 8th floor red
const FLOORS=n=>{let s='';for(let i=0;i<n;i++){const y=760-(i+1)*90;s+=`<g class="fl" data-i="${i}" opacity="0"><rect x="70" y="${y}" width="380" height="84" rx="6" fill="${i===7?'#E5344B33':'#E7EDF8'}" stroke="${i===7?'#E5344B':'#fff'}" stroke-width="5" ${i===7?'stroke-dasharray="16 10"':''}/>${[0,1,2,3].map(k=>`<rect x="${100+k*88}" y="${y+22}" width="52" height="40" rx="4" fill="${i===7?'#E5344B55':'#4FB3FF'}"/>`).join('')}</g>`}return s};
H(tJit,t3,540,690,560,`<svg viewBox="0 0 520 780" width="520"><rect x="20" y="760" width="480" height="12" rx="6" fill="#fff"/>${FLOORS(8)}
 <g class="x8" opacity="0"><circle cx="470" cy="85" r="40" fill="#E5344B" stroke="#fff" stroke-width="6"/><path d="M452 67l36 36M488 67l-36 36" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g></svg>`,
 {enter:'up',sfx:'whoosh',draw:(t,lt,oo)=>{oo.el.querySelectorAll('.fl').forEach(g=>{const i=+g.dataset.i;const ts=i<7?L(tJit)+.2+i*.16:L(tTit)+.1;g.setAttribute('opacity',E.out(clamp((t-ts)/.2)));g.setAttribute('transform',`translate(0 ${(1-E.out(clamp((t-ts)/.25)))*-40})`)});
   oo.el.querySelector('.x8').setAttribute('opacity',t>L(tTit)+.35?1:0)}});
for(let i=0;i<7;i++)sfx(L(tJit)+.2+i*.16,'pop',.3);sfx(L(tTit)+.35,'buzz',.5);shake(L(tTit)+.35,10);
H(tJit+.3,t3,540,300,560,`<span class="call k" style="font-size:44px">नकाशा: 7 मजले</span>`,{z:45});

// ---------- S5 कागद 3 टायटल ----------
TR(t3);
CAP(t3,t4,'3 · <span class="y">टायटल रिपोर्ट</span>','30 वर्षांचा, वकिलाचा','g',t30);
PAPER(t3,t4,540,700,{t:'टायटल रिपोर्ट',s:'वकिलाचा अहवाल (नमुना)',b:11,hl:6,seal:'वकील',call:{txt:'30 वर्षे ✓',t:t30,x:50}});
STAMP(tVak,t4,700,1015,'वकिलाची सही ✓','g',{fs:50});

// ---------- S6 कागद 4 रजिस्टर्ड करार ----------
TR(t4);
CAP(t4,tRera,'4 · <span class="y">रजिस्टर्ड करार</span>','');
PAPER(t4,tRera,540,700,{t:'विक्री करार',s:'नोंदणीकृत दस्त (नमुना)',b:11,ph:1,seal:1});
STAMP(t4+.45,tRera,580,905,'REGISTERED','g');
TR(tRera);
CAP(tRera,tL1,'करार रजिस्टर्ड नाही?','10% पेक्षा जास्त पैसे नाही','r',tDaha);
H(tRera,tL1,540,450,780,`<div class="dark" style="width:780px;height:230px;border-color:${K.y}"><div style="font:800 76px/1 P;color:${K.y}">RERA · कलम 13</div><div style="font:700 36px/1.3 P;color:#fff;margin-top:12px">रजिस्टर्ड करारआधी</div></div>`,{enter:'down',sfx:'whoosh'});
H(tRera+.4,tL1,540,790,940,`<div style="width:940px;text-align:left"><div style="display:flex;justify-content:space-between;font:700 34px/1 P;color:#CBD5E1;margin-bottom:18px"><span>बिल्डरला दिलेले पैसे</span><span>100%</span></div>
 <div style="position:relative;height:100px;border-radius:50px;background:#ffffff14;border:4px solid #ffffff40;overflow:hidden">
  <div class="fl" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${K.g};border-radius:50px 0 0 50px"></div>
  <div class="rz" style="position:absolute;left:10%;right:0;top:0;bottom:0;opacity:0;background:repeating-linear-gradient(-45deg,#E5344B66 0 24px,#E5344B22 24px 48px);display:flex;align-items:center;justify-content:center">${ICO.lock(60)}</div></div>
 <div class="pc" style="position:relative;left:10%;margin-left:-60px;width:120px;text-align:center;font:800 64px/1 P;color:${K.y};margin-top:16px;opacity:0">10%</div></div>`,
 {enter:'up',sfx:'whoosh',draw:(t,lt,oo)=>{const p=E.out(clamp((t-L(tDaha)+.2)/.5));oo.el.querySelector('.fl').style.width=(10*p)+'%';oo.el.querySelector('.pc').style.opacity=p;
   oo.el.querySelector('.rz').style.opacity=clamp((t-L(tJast))/.3)}});
sfx(L(tDaha)-.2,'riser',.4);sfx(L(tJast),'buzz',.5);
STAMP(tJast,tL1,540,1045,'थांबा ✋','r',{fs:54});

// ---------- S7 loop 1: 05 ? ----------
TR(tL1);
CAP(tL1,t5,'रेडी फ्लॅट? <span class="y">पाचवा कागद</span>','ज्याच्याशिवाय चावी नाही','w',t5v+.4);
PAPER(tL1,t5,330,660,{t:'?',s:'(नमुना)',b:11,w:460,h:660},{rot:-6,fn:()=>({o:.5}),enter:'left',exit:'left'});
H(tL1+.2,t5,740,660,420,`<div class="dark" style="width:420px;height:660px"><div style="font:800 170px/1 P;color:${K.y}">05</div><div style="font:800 150px/1 P;color:#CBD5E1">?</div></div>`,{rot:5,enter:'right',din:.5,exit:'flip',pulse:1,sfx:'whoosh',z:35});
H(tChavi,t5,540,1060,300,`<div style="position:relative;display:inline-block">${ICO.key(220)}<div style="position:absolute;right:-30px;top:-30px;width:70px">${ICO.x(70)}</div></div>`,{z:60,sfx:'buzz',sfxv:.4});

// ---------- S8 कागद 5 OC ----------
TR(t5);
CAP(t5,tNas,'5 · <span class="y">OC</span>','भोगवटा प्रमाणपत्र','g',t5+.4);
PAPER(t5,tNas,540,700,{t:'OC',s:'भोगवटा प्रमाणपत्र (नमुना)',b:11,hl:4,seal:1,cls:'gr',call:{txt:'ताबा देण्याआधी ✓',t:t5+.6,x:50,fs:44}},{enter:'flip'});
TR(tNas);
CAP(tNas,tAata,'OC नसेल तर','पाणी, लोन, रीसेल अडकतं','r',tPani);
STAMP(tNas,tAata,540,420,'OC नाही?','r',{fs:64,w:480});
[[tPani,210,ICO.drop(120),'पाणी'],[tLon,540,ICO.bank(140),'लोन'],[tRsl,870,ICO.house(140),'रीसेल']].forEach(([t,x,ic,lb])=>{
  H(t-.15,tAata,x,790,290,`<div class="dark" style="width:290px;height:320px;border-color:#ffffff30;gap:20px;position:relative">${ic}<div style="font:800 44px/1 P;color:#fff">${lb}</div><div class="xx" style="position:absolute;right:-24px;top:-24px;width:80px">${ICO.x(80)}</div></div>`,
   {enter:'up',sfx:'whoosh',draw:(tt,lt,oo)=>{const p=clamp((tt-t-.15)/.3);oo.el.querySelector('.xx').style.transform=`scale(${p>0?E.back2(p):0})`}});sfx(L(t)+.15,'buzz',.35)});

// ---------- S9 resale + कागद 6 साखळी ----------
TR(tAata);
CAP(tAata,t6,'आता <span class="y">रीसेल</span>','');
H(tAata,t6,540,680,700,`<div style="display:flex;flex-direction:column;align-items:center;gap:30px">${ICO.house(330,'#F6E3E8')}<span class="call y" style="font-size:64px">रीसेल · 3 कागद</span></div>`,{enter:'zoom',sfx:'whoosh',exit:'zoom'});
TR(t6);
CAP(t6,tKadi,'6 · <span class="y">साखळी करार</span>','बिल्डरपासून सगळे + इंडेक्स II','w',tBp,{fs:64});
const yrs=[[194,'2008',tBp],[540,'2015',tBp+.35],[886,'2026',tBp+.7]];const yp=[t6,t6+.25,t6+.5];
yrs.forEach(([x,y,t],i)=>{
  H(yp[i],tKach+.8,x,420,240,`<span class="call y" style="font-size:40px">${y}</span>`,{z:45,texts:i===1?[[0,`<span class="call y" style="font-size:40px">${y}</span>`],[L(tKadi),`<span class="call r" style="font-size:40px">20??</span>`]]:null});
  PAPER(t,i===1?tKadi:tKach+.8,x,720,{t:'करार',s:'+ इंडेक्स II',b:5,ph:1,w:300,h:420,ts:40,cls:i===1?'bl':''},{rot:[-2,0,2][i],enter:'drop',din:.7,exit:i===1?'down':'fade',z:30+i,over:1});
  H(tInd+i*.15,i===1?tKadi:tKach+.8,x+70,580,170,`<span class="call" style="font-size:28px;padding:12px 18px 8px">इंडेक्स II</span>`,{z:46,rot:6})});
// chain links between papers
[367,713].forEach((x,i)=>H(tBp+.9,tKach+.8,x,720,90,`<svg viewBox="0 0 90 40" width="90"><g fill="none" stroke-width="9"><rect class="l1" x="4" y="8" width="46" height="24" rx="12" stroke="#CBD5E1"/><rect class="l2" x="40" y="8" width="46" height="24" rx="12" stroke="#CBD5E1"/></g></svg>`,
 {z:40,sfx:null,draw:(t,lt,oo)=>{const br=t>L(tKadi);oo.el.querySelectorAll('rect').forEach(r=>r.setAttribute('stroke',br?K.r:'#CBD5E1'));oo.el.querySelector('.l2').setAttribute('transform',br?(i?'translate(8 10) rotate(10 63 20)':'translate(8 10) rotate(-10 63 20)'):'')}}));
H(tKadi,tKach+.8,540,720,300,`<div style="width:300px;height:420px;border:6px dashed ${K.r};border-radius:24px;box-sizing:border-box;background:#E5344B26;display:flex;align-items:center;justify-content:center;font:800 170px/1 P;color:#FF3B5C">?</div>`,{enter:'fade',pulse:2,z:29,sfx:'alert',sfxv:.5});
H(tKadi+.3,tKach+.8,540,1030,600,`<span class="call r" style="font-size:50px">एक कडी गायब</span>`,{z:50});
CAP(tKadi,t7,'एक कडी गायब?','टायटल कच्चं','r',tKach);
STAMP(tKach,t7,540,560,'टायटल कच्चं','r',{fs:60,w:520});

// ---------- S10 कागद 7 शेअर सर्टिफिकेट ----------
TR(t7);
CAP(t7,t8,'7 · <span class="y">शेअर सर्टिफिकेट</span>','ओरिजिनल + नो ड्यूज','g',tOrig);
PAPER(t7,t8,500,690,{t:'शेअर सर्टिफिकेट',s:'सहकारी गृहनिर्माण संस्था (नमुना)',b:11,hl:5,seal:'संस्था',cls:'nv',w:600,h:800});
STAMP(tOrig,t8,470,960,'ओरिजिनल ✓','g',{fs:56});
PAPER(tNoD,t8,830,780,{t:'नो ड्यूज',s:'संस्थेचं पत्र (नमुना)',b:7,cls:'gr',seal:1,w:380,h:500,ts:40},{rot:7,z:34,over:1});

// ---------- S11 कागद 8 पावत्या ----------
TR(t8);
CAP(t8,tSC,'8 · <span class="y">टॅक्स + लाईट पावत्या</span>','सगळ्या भरलेल्या पावत्या मागा','w',tLight+.4,{fs:62});
PAPER(t8+.3,tSC,290,700,{t:'मालमत्ता कर',s:'पावती (नमुना)',b:9,hr:6,seal:1,w:470,h:640,ts:40},{rot:-4});
PAPER(tLight,tSC,790,690,{t:'लाईट बिल',s:'पावती (नमुना)',b:9,hr:6,seal:1,w:470,h:640,cls:'bl',ts:40},{rot:3,z:31});
TR(tSC);
CAP(tSC,tL2,'<span class="y">सुप्रीम कोर्ट</span> म्हणतं','जुनी थकबाकी नव्या मालकावर','r',tNav,{fs:64});
H(tSC,tL2,540,420,760,`<div class="dark" style="width:760px;height:220px;flex-direction:row;gap:36px;border-color:${K.y}">${ICO.court(130)}<div style="text-align:left"><div style="font:800 60px/1.1 P;color:#fff">सुप्रीम कोर्ट</div><div style="font:700 38px/1.2 P;color:${K.y}">निकाल · 2023</div></div></div>`,{enter:'down',sfx:'whoosh'});
PAPER(tJun,tNav,540,820,{t:'लाईट बिल',s:'जुना मालक (नमुना)',b:7,hr:3,cls:'bl',w:440,h:520,ts:40,call:{txt:'जुनी थकबाकी',t:tJun+.6,c:'r',fs:42}},{rot:-3,enter:'up',exit:'fade'});
H(tNav-.1,tL2,220,820,220,`<div style="text-align:center">${PERSON('#8D93A1',150)}<div style="font:800 38px/1.2 P;color:#CBD5E1;margin-top:10px">जुना मालक</div></div>`,{enter:'left',sfx:'whoosh'});
H(tNav+.1,tL2,860,820,220,`<div style="text-align:center">${PERSON(K.r,150)}<div style="font:800 38px/1.2 P;color:#FF3B5C;margin-top:10px">नवा मालक</div></div>`,{enter:'right',sfx:'whoosh'});
ARROW({t0:L(tNav)+.2,t1:L(tL2)+.25,d:'M350 800 Q540 690 720 800',color:K.r,sw:14,drawT:.6});
H(tNav+.3,tL2,540,880,240,`<div class="doc bl" style="width:200px;height:250px;padding:16px 18px"><div style="font:800 28px/1.1 P;text-align:center">लाईट बिल</div><div class="bar hr" style="margin:20px -18px 0;padding:0 18px"><i style="width:40px"></i><i style="width:80px"></i></div><div style="font:800 40px/1 P;color:#7A1E2E;text-align:center;margin-top:26px">₹ बाकी</div></div>`,
 {enter:'pop',z:42,fn:(t)=>({dx:lerp(-320,300,E.inout(clamp((t-L(tNav)-.4)/.9))),dy:-Math.sin(clamp((t-L(tNav)-.4)/.9)*Math.PI)*160,r:-4})});
STAMP(tVas,tL2,860,1060,'वसूल','r',{fs:56,w:320});

// ---------- S12 loop 2: 09 ? ----------
TR(tL2);
CAP(tL2,tAct,'<span class="y">नववा कागद</span>','मुंबई-पुण्यात कोणी विचारत नाही','w',tMP,{fs:60});
H(tL2,tAct,540,640,460,`<div class="dark" style="width:460px;height:640px"><div style="font:800 190px/1 P;color:${K.y}">09</div><div style="font:800 160px/1 P;color:#CBD5E1">?</div></div>`,{rot:4,enter:'flip',din:.55,pulse:1,sfx:'whoosh',exit:'zoom'});
[[200,'मुंबई',-6],[880,'पुणे',6]].forEach(([x,s,r])=>H(tMP+.2,tAct,x,1050,300,`<span class="call k" style="font-size:44px;opacity:.85">${s} ✗</span>`,{rot:r,z:45}));

// ---------- S13 twist: पण ॲक्च्युअली ----------
TR(tAct);flash(L(tAct),.35,K.y);shake(L(tAct)+.1,14);
H(tAct,tNMi,540,720,1000,`<div style="font:800 120px/1.15 P;color:${K.y};text-shadow:0 8px 30px #000c">पण<br>ॲक्च्युअली…</div>`,{enter:'zoom',din:.35,exit:'zoom',sfx:'impact',sfxv:.6,float:0});
TR(tNMi);
CAP(tNMi,tPaya,'नवी मुंबईत जमीन','सिडकोची, लीजवर','y',tSid);
const PLOTS=`<svg viewBox="0 0 700 340" width="700">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${10+(i%4)*172}" y="${10+Math.floor(i/4)*168}" width="160" height="156" rx="12" fill="#173D3F" stroke="#2EDB8B" stroke-width="4"/><text x="${90+(i%4)*172}" y="${100+Math.floor(i/4)*168}" text-anchor="middle" font-family="P" font-weight="800" font-size="34" fill="#9FE3BE">सेक्टर</text>`).join('')}</svg>`;
H(tNMi,tPaya,540,660,820,`<div class="dark" style="width:820px;height:600px;border-color:#2EDB8B;gap:24px"><div style="font:800 54px/1 P;color:#fff">नवी मुंबई · जमीन</div>${PLOTS}</div>`,{enter:'up',sfx:'whoosh'});
H(tSid,tPaya,540,1045,600,`<span class="call" style="font-size:56px">मालक: सिडको</span>`,{z:50});
STAMP(tLeas,tPaya,830,380,'लीजवर','g',{fs:56,w:360,rot:6});
TR(tPaya);
CAP(tPaya,t9,'खरा पाया सातबारा नाही','सिडकोचा लीज करार','g',tLK);
PAPER(tPaya,tLK,540,700,{t:'सातबारा उतारा',s:'7/12 (नमुना)',b:11,seal:1},{exit:'left'});
STAMP(t712+.15,tLK,560,640,'नाही ✗','r',{fs:80,w:420});
PAPER(tLK,t9,540,700,{t:'सिडको लीज करार',s:'भाडेपट्टा करार (नमुना)',b:11,hl:5,seal:1,cls:'gr',call:{txt:'लीज करार ✓',t:tLK+.4,x:48}});
H(tLK+.5,t9,860,330,300,`<span class="call y" style="font-size:34px">सातबारा नाही</span>`,{rot:6,z:50});

// ---------- S14 कागद 9 सिडको ट्रान्सफर ----------
TR(t9);
CAP(t9,tFH,'9 · <span class="y">सिडको ट्रान्सफर</span>','विकणाऱ्याचं नाव रेकॉर्डवर?','y',tVik,{fs:64});
PAPER(t9,tRec,540,700,{t:'सिडको ट्रान्सफर',s:'हस्तांतरण पत्र (नमुना)',b:11,hl:5,seal:'सिडको',ph:1,call:{txt:'नाव ट्रान्सफर ✓',t:tVik,x:50}});
H(tRec,tFH,540,690,800,`<div class="ui"><div class="hd" style="background:#0F5C4A">सिडको · मालमत्ता रेकॉर्ड</div>
 <div class="rw"><span>सेक्टर / प्लॉट</span>XX / XX</div><div class="rw"><span>फ्लॅट</span>A-XXX</div><div class="rw" style="border:0"><span>नोंद नाव</span><b style="color:${K.gd}" ${DT(tTap)}>विकणारा ✓</b></div></div>`,
 {enter:'right',din:.5,exit:'left',sfx:'whoosh',draw:REV});
A({t0:L(tRec)+.3,t1:L(tFH)+.2,x:800,y:820,w:90,cls:'noshadow',html:CURSOR,enter:'up',din:.3,float:0,z:70,fn:t=>({s:t>L(tTap)-.3&&t<L(tTap)-.15?.85:1})});sfx(L(tTap)-.3,'click',.7);
TR(tFH);
CAP(tFH,tList,'सोसायटी फ्रीहोल्ड झाली?','तो कागद मागा','g',tMag);
PAPER(tFH,tList,540,700,{t:'फ्रीहोल्ड आदेश',s:'सिडको (नमुना)',b:11,hl:4,seal:'सिडको',cls:'gr',call:{txt:'FREEHOLD ✓',t:tFH+.6,x:50}});
STAMP(tMag,tList,600,1020,'हा कागद मागा','g',{fs:54});

// ---------- S15 recap: 9 cards, ? backs flip to front + tick ----------
TR(tList);
CAP(tList,tIns,'म्हणजे <span class="y">लिस्ट अशी</span>','');
const NAMES=['महारेरा','नकाशा + CC','टायटल','रजिस्टर्ड करार','OC','साखळी','शेअर सर्टिफिकेट','पावत्या','सिडको ट्रान्सफर'];
H(tList,tIns,540,250,700,`<span class="call y" style="font-size:52px">9 कागद · लिस्ट</span>`,{float:0,z:70,texts:[[0,`<span class="call y" style="font-size:52px">9 कागद · लिस्ट</span>`],[L(tR[8])+.4,`<span class="call" style="font-size:52px">9/9 कागद ✓</span>`]]});
NAMES.forEach((n,i)=>{const x=200+(i%3)*340,y=440+Math.floor(i/3)*290,tf=L(tR[i]);
  A({t0:L(tList)+.1+i*.06,t1:L(tIns)+.3+i*.03,x,y,w:300,cls:'noshadow',enter:'pop',din:.4,exit:'pop',dout:.4,float:.2,z:30,sfx:i%3?null:'swoosh',sfxv:.4,
   html:`<div class="bk dark" style="width:300px;height:250px;border-width:5px"><div style="font:800 120px/1 P;color:${K.y}">?</div></div>
    <div class="fr" style="display:none;width:300px;height:250px;border-radius:24px;background:#F7F4EA;color:${K.ink};flex-direction:column;align-items:center;justify-content:center;gap:12px;box-shadow:0 20px 40px #000a;position:relative;padding:0 14px;box-sizing:border-box">
     <div style="font:800 40px/1 P;width:70px;height:70px;border-radius:50%;background:${K.ink};color:${K.y};display:flex;align-items:center;justify-content:center;padding-top:6px;box-sizing:border-box">${i+1}</div>
     <div style="font:800 38px/1.15 P;text-align:center">${n}</div><div class="tk" style="position:absolute;right:-18px;top:-18px;width:70px">${IC.check}</div></div>`,
   fn:t=>{const p=clamp((t-tf)/.45);return {ry:p<=0||p>=1?0:(p<.5?p*180:(p-1)*180),s:1+Math.sin(p*Math.PI)*.12}},
   draw:(t,lt,oo)=>{const f=t>=tf+.22;if(oo.f!==f){oo.f=f;oo.el.querySelector('.bk').style.display=f?'none':'flex';oo.el.querySelector('.fr').style.display=f?'flex':'none'}
     oo.el.querySelector('.tk').style.transform=`scale(${t>tf+.35?E.back2(clamp((t-tf-.35)/.3)):0})`}});
  sfx(tf,'swoosh',.4);sfx(tf+.35,'pop',.5)});
sfx(L(tR[8])+.4,'chime',.5);PART({type:'confetti',t0:L(tR[8])+.4,t1:L(tR[8])+1.2,n:70,seed:3,x:540,y:-40,colors:[K.y,K.g,'#fff','#4FB3FF'],burst:1});

// ---------- S16 insight ----------
TR(tIns);
CAP(tIns,tCta,'कागद अपूर्ण असलेलं घर','स्वस्त नसतं, नंतर महाग पडतं','r',tSwa,{fs:64});
H(tIns,tCta,540,640,520,ICO.house(480),{enter:'up',sfx:'whoosh'});
H(tIns+.5,tCta,340,940,360,`<span class="call r" style="font-size:42px">कागद अपूर्ण</span>`,{rot:-5,z:45});
H(tSwa-.2,tCta,780,420,360,`<div style="display:inline-block;transform-origin:50% 0">`+`<span class="tag call" style="font-size:54px">स्वस्त ✓</span></div>`,{rot:8,z:46,
  texts:[[0,`<span class="call" style="font-size:54px">स्वस्त ✓</span>`],[L(tMahag),`<span class="call r" style="font-size:54px">महाग ✗</span>`]],fn:t=>({r:Math.sin(t*3)*3})});
sfx(L(tMahag),'buzz',.5);shake(L(tMahag)+.1,10);

// ---------- S17 CTA ----------
TR(tCta);
H(tCta,END,540,250,600,`<span class="call" style="font-size:64px">9/9 कागद ✓</span>`,{float:0,z:70});
FAN(tCta,END,560,620,{title:'9 कागद',exit:'fade',moves:(i,rz)=>[{t:L(tYat),dur:.6,s:.72,y:540+Math.abs(i-2.5)*8,ease:'inout'}]});
STAMP(tSave,tYat,540,990,`<span style="display:inline-flex;align-items:center;gap:18px">${ICO.bookmark(40)} सेव्ह करा</span>`,'g',{fs:60});
CAP(tCta,tYat,'ही लिस्ट <span class="g">सेव्ह करा</span>','घर घेणाऱ्या मित्राला पाठवा','y',tMit,{fs:64});
CAP(tYat,tAam,'कोणता कागद तपासला नव्हता?','कमेंटमध्ये नंबर लिहा','y',tCom,{fs:62});
COMMENT_BOX(L(tCom)-.3,END,L(tCom),L(tCom)+1.0,'4 · रजिस्टर्ड करार',{x:480,y:990});
FOLLOW_FLIP(L(tAam),END,L(tFol)+.15,{y:1310,col:K.gd});
}
