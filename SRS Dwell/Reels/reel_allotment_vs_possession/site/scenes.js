const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// reel_allotment_vs_possession: own SRS house page + reference mix (look.md). LOOK TEST (21 Dec 2026): 4 beats only
// (hook, allotment letter, OC / part OC check, recap). Times = voice cues from cue_words.json. Full scenes after the user's OK.
const C={ink:'#27272A',mute:'#71717A',gold:'#A9790E',gold2:'#C9A227',navy:'#1E3A8A',teal:'#2F6F73',grn:'#16A34A',red:'#DC2626',champ:'#A8977F',paper:'#FFFDF8',line:'#E7E2D6',skin:'#E8B48A',hair:'#2B2420'};
BOKEH_ON=t=>0;
// calm entrance: soft fade-rise (no bounce, no float)
const SOFT=(d=.6,rise=40)=>(t,lt)=>{const p=E.out(clamp(lt/d));return {dy:(1-p)*rise,o:p}};
function S(o){const d=o.din||.6;return A(Object.assign({enter:'none',din:d,exit:'fade',dout:.4,float:0,z:40,fn:SOFT(d,o.rise===undefined?40:o.rise)},o))}
const HEAD=(t0,t1,y,txt,gold)=>S({t0,t1,x:540,y,w:1020,z:60,html:`<div class="hd${gold?' g':''}">${txt}</div>`});
const BADGE=n=>`<span style="display:inline-block;width:96px;height:96px;border-radius:50%;background:${C.gold2};color:#fff;font:800 58px/100px P;text-align:center;vertical-align:middle;margin:-12px 18px 0 0;border:6px solid #fff;box-shadow:0 0 0 3px ${C.ink}">${n}</span>`;
const CHIP=(t0,t1,txt)=>S({t0,t1,x:820,y:118,w:360,z:80,din:.4,rise:0,html:`<div style="text-align:right"><span class="stk" style="display:inline-block;border-radius:999px;padding:10px 26px 8px;font:700 26px/1.2 P;color:${C.navy};letter-spacing:2px">${txt}</span></div>`});
// karaoke caption: the spoken word turns gold. ws = [[word, voice time], ...]
function CAP1(t0,t1,ws){const o=S({t0,t1,x:460,y:1610,w:760,din:.2,dout:.15,rise:12,z:70,html:'',draw:(t)=>{let k=-1;ws.forEach((w,i)=>{if(t>=w[1]-.05)k=i});
  const h=ws.map((w,i)=>i===k?`<b>${w[0]}</b>`:w[0]).join(' ');if(h!==o.lastCap){o.inner.innerHTML=`<div class="cap">${h}</div>`;o.lastCap=h}}});return o}
function CAP(t0,t1,ws,n=3){const k=Math.ceil(ws.length/n);let i=0;for(let j=0;j<k;j++){const sz=Math.floor(ws.length/k)+(j<ws.length%k?1:0);const c=ws.slice(i,i+sz),nx=ws[i+sz];CAP1(i?c[0][1]-.1:t0,nx?nx[1]-.1:t1,c);i+=sz}}
// sticker SVGs (white outline via paint-order stroke, dark rim + shadow via .svs)
const STROKE='stroke="#fff" stroke-width="10" stroke-linejoin="round" paint-order="stroke"';
const AMIT=w=>`<svg class="svs" viewBox="-12 -12 144 244" width="${w}"><g ${STROKE}>
 <rect x="32" y="140" width="24" height="74" rx="9" fill="#2B2F3A"/><rect x="64" y="140" width="24" height="74" rx="9" fill="#2B2F3A"/>
 <rect x="8" y="92" width="20" height="62" rx="10" fill="${C.teal}"/><rect x="92" y="92" width="20" height="62" rx="10" fill="${C.teal}"/>
 <path d="M24 152 Q22 86 60 82 Q98 86 96 152 Z" fill="${C.teal}"/>
 <circle cx="60" cy="48" r="30" fill="${C.skin}"/>
 <path d="M30 46 Q30 14 60 15 Q91 15 90 46 Q80 30 60 31 Q40 30 30 46Z" fill="${C.hair}"/></g>
 <circle cx="50" cy="51" r="3.6" fill="${C.ink}"/><circle cx="70" cy="51" r="3.6" fill="${C.ink}"/><path d="M51 63 Q60 70 69 63" stroke="${C.ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>`;
const NAMETAG=t=>`<div style="text-align:center"><span class="stk" style="display:inline-block;border-radius:16px;padding:4px 24px 2px;font:800 40px/1.3 M">${t}</span></div>`;
const KEY=w=>`<svg class="svs" viewBox="-10 -10 230 110" width="${w}"><g ${STROKE}><rect x="70" y="37" width="120" height="18" rx="6" fill="${C.gold2}"/><rect x="152" y="50" width="14" height="24" rx="3" fill="${C.gold2}"/><rect x="174" y="50" width="14" height="32" rx="3" fill="${C.gold2}"/><circle cx="45" cy="46" r="38" fill="${C.gold2}"/></g><circle cx="45" cy="46" r="14" fill="#F6F5F1"/></svg>`;
const SEAL=w=>`<svg class="svs" viewBox="-10 -10 220 220" width="${w}"><g ${STROKE}><circle cx="100" cy="100" r="94" fill="${C.gold2}"/></g><circle cx="100" cy="100" r="74" fill="#FFF7DF" stroke="${C.gold}" stroke-width="4" stroke-dasharray="6 6"/><text x="100" y="122" text-anchor="middle" style="font:900 66px P" fill="${C.navy}">OC</text></svg>`;
const PHONE=`<svg viewBox="0 0 24 24" width="62"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z"/></svg>`;
const LINES=(ws)=>ws.map(w=>`<div style="height:16px;border-radius:8px;background:${C.line};margin:14px 0;width:${w}%"></div>`).join('');
const LETTER=(title,col,body,fs=30)=>`<div class="stk" style="overflow:hidden;padding:0;border-radius:26px"><div style="background:${col};color:#fff;font:800 ${fs}px/1 P;letter-spacing:2px;padding:${fs*.7}px 24px ${fs*.55}px;text-align:left">${title}</div><div style="padding:18px 26px 22px;background:${C.paper}">${body}</div></div>`;
const TICK=(on)=>`<span style="display:inline-block;width:54px;height:54px;border-radius:12px;border:4px solid ${on?C.grn:C.champ};background:${on?C.grn:'#fff'};vertical-align:middle;text-align:center;font:900 38px/48px P;color:#fff">${on?'✓':''}</span>`;
const PILLR=(txt)=>`<div style="text-align:center"><span style="display:inline-block;background:${C.red};color:#fff;font:800 62px/1.3 M;padding:10px 44px 6px;border-radius:999px;border:7px solid #fff;box-shadow:0 0 0 3px ${C.ink},0 16px 30px rgba(220,38,38,.25)">${txt}</span></div>`;

function buildScenes(){
const VOEND=81.6,END=87.6;window.END=END;
// logo plate, always on
S({t0:0,t1:END,x:150,y:118,w:210,z:80,din:.01,rise:0,html:`<div class="stk" style="border-radius:22px;padding:8px 14px;background:#FBF7EE;border-color:#FBF7EE"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});

// ---------- HOOK 0.00-5.00: builder's call ----------
S({t0:0,t1:5.4,x:540,y:740,w:640,html:`<div class="stk" style="display:flex;align-items:center;gap:26px;padding:24px 30px"><div style="width:112px;height:112px;border-radius:50%;background:${C.grn};display:grid;place-items:center;flex:none">${PHONE}</div><div style="text-align:left"><div style="font:600 30px/1.2 P;color:${C.mute}">Incoming call</div><div style="font:800 58px/1.2 P;color:${C.ink}">Builder</div></div></div>`});
HEAD(1.52,5.4,330,'फ्लॅट रेडी आहे!');
HEAD(3.38,5.4,450,'साइन करा, किल्ली घ्या',1);
S({t0:1.06,t1:5.4,x:260,y:1250,w:230,html:AMIT(230),fn:(t,lt)=>{const p=E.out(clamp(lt/.6));return {dy:(1-p)*40,o:p,r:Math.sin(lt*1.1)*1.2}}});
S({t0:1.06,t1:5.4,x:260,y:1470,w:300,html:NAMETAG('अमित')});
S({t0:2.52,t1:5.4,x:610,y:1170,w:350,html:LETTER('POSSESSION LETTER',C.grn,LINES([92,80,86])+`<div style="display:flex;align-items:flex-end;gap:14px;margin-top:22px"><span style="font:700 26px/1 P;color:${C.mute}">SIGN</span><div style="flex:1;border-bottom:4px dashed ${C.champ}"></div></div>`,24)});
S({t0:4.28,t1:5.4,x:620,y:1420,w:230,html:KEY(230)});
CAP(3.38,5.4,[['साइन',3.48],['करा,',3.78],['आणि',4.0],['किल्ली',4.38],['घ्या',4.74]]);

// ---------- V1 9.66-20.6: allotment letter ----------
CHIP(9.56,20.6,'1 · ALLOTMENT');
HEAD(9.56,20.6,330,BADGE(1)+'अलॉटमेंट लेटर');
HEAD(11.18,20.6,455,'बुकिंगच्या वेळी',1);
const ROWS=[['महारेरा नंबर',12.72],['फ्लॅट नंबर',13.80],['मजला',14.76],['कार्पेट एरिया',15.42],['किंमत',16.38],['पार्किंग',17.12]];
const al=S({t0:10.14,t1:20.6,x:480,y:960,w:720,html:'',draw:(t)=>{const h=LETTER('ALLOTMENT LETTER',C.navy,ROWS.map(([w,tt])=>{const on=t>=tt-.12;return `<div style="display:flex;align-items:center;gap:22px;padding:10px 0;opacity:${on?1:.28}">${TICK(on)}<span style="font:800 50px/1.25 M;color:${C.ink}">${w}</span></div>`}).join(''),32);
  if(h!==al.lastH){al.inner.innerHTML=h;al.lastH=h}}});
S({t0:19.72,t1:20.6,x:480,y:1400,w:600,html:PILLR('करार नाही')});
CAP(17.74,20.6,[['पण',17.84],['हे',18.10],['फक्त',18.34],['बुकिंगचं',18.66],['पत्र,',19.30],['करार',19.84],['नाही',20.20]]);

// ---------- Loop 2 39.80-46.20: what Amit checked in the OC ----------
CHIP(39.70,46.2,'2 · POSSESSION');
HEAD(39.70,46.2,330,'अमितने काय तपासलं?');
HEAD(41.24,46.2,450,'OC मध्ये विंग आणि मजला',1);
S({t0:39.96,t1:46.2,x:215,y:1330,w:200,html:AMIT(200),fn:(t,lt)=>{const p=E.out(clamp(lt/.6));return {dy:(1-p)*40,o:p,r:Math.sin(lt*1.1)*1.2}}});
S({t0:39.96,t1:46.2,x:215,y:1525,w:260,html:NAMETAG('अमित')});
S({t0:41.24,t1:46.2,x:300,y:900,w:420,html:`<div class="stk" style="padding:20px 22px 22px;text-align:center;background:${C.paper}">${SEAL(170)}<div style="font:700 28px/1.3 P;color:${C.ink};margin-top:6px">Occupancy Certificate</div><div style="font:800 40px/1.4 M;color:${C.navy};margin-top:6px">विंग A · मजले 1 ते 6</div></div>`});
const tw=S({t0:41.24,t1:46.2,x:690,y:1080,w:250,html:'',draw:(t)=>{const wing=t>=42.38,fl=t>=42.98,part=t>=45.08;
  let f='';for(let i=9;i>=1;i--){const ok=i<=6,mine=i===5;const bg=part?(ok?'#DCF2E3':'#E4E4E7'):'#EEF0F6';
   f+=`<div style="position:relative;height:66px;margin:6px 10px;border-radius:10px;background:${bg};display:flex;align-items:center;justify-content:space-around;${mine&&fl?`box-shadow:0 0 0 6px ${C.gold2}`:''}">${[0,1,2].map(()=>`<i style="width:42px;height:38px;border-radius:6px;background:${part&&!ok?'#C9C9CF':'#9DB4E0'}"></i>`).join('')}${part&&ok?`<b style="position:absolute;right:-30px;top:12px;width:40px;height:40px;border-radius:50%;background:${C.grn};color:#fff;font:900 28px/40px P;text-align:center;border:3px solid #fff">✓</b>`:''}</div>`}
  const h=`<div style="text-align:center;margin-bottom:10px;opacity:${wing?1:0}"><span class="stk" style="display:inline-block;border-radius:14px;padding:4px 22px 2px;font:800 34px/1.3 P;color:${C.navy}">WING A</span></div><div class="stk" style="padding:8px 0;border-radius:18px;background:#fff">${f}</div><div style="text-align:center;margin-top:14px;opacity:${part?1:0}"><span style="display:inline-block;background:${C.red};color:#fff;font:800 34px/1.3 M;padding:4px 20px 2px;border-radius:999px">7-9: OC नाही</span></div>`;
  if(h!==tw.lastH){tw.inner.innerHTML=h;tw.lastH=h}}});
CAP(43.66,46.2,[['कारण',43.76],['OC',44.12],['कधी',44.46],['कधी',44.96],['काही',45.18],['भागालाच',45.50],['मिळतं',45.92]]);

// ---------- Recap 67.50-76.0: the paper trail ----------
CHIP(67.40,76.0,'RECAP');
HEAD(67.40,76.0,330,'थोडक्यात');
const P={A:[290,650],K:[650,850],O:[290,1060],Pz:[650,1270],Key:[300,1470]};
const path=S({t0:67.40,t1:76.0,x:540,y:960,w:1080,z:20,html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><path id="trail" d="M${P.A} L${P.K} L${P.O} L${P.Pz} L${P.Key}" fill="none" stroke="${C.champ}" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 26"/></svg>`,
  draw:(t)=>{// the trail runs top to bottom, so reveal it by y: each segment grows on its spoken word
   const segs=[[72.62,73.3,P.A[1],P.K[1]],[73.42,74.1,P.K[1],P.O[1]],[74.2,74.9,P.O[1],P.Pz[1]],[75.22,75.7,P.Pz[1],P.Key[1]]];
   let y=P.A[1];for(const [a,b,y0,y1] of segs){if(t>=a)y=lerp(y0,y1,E.inout(clamp((t-a)/(b-a))))}
   path.el.querySelector('svg').style.clipPath=`inset(0 0 ${1920-y}px 0)`}});
const MINI=(title,col,lab,fs)=>LETTER(title,col,LINES([90,70])+`<div style="font:800 44px/1.3 M;color:${col};text-align:center;margin-top:6px">${lab}</div>`,fs||22);
S({t0:68.14,t1:76.0,x:P.A[0],y:P.A[1],w:290,z:30,html:MINI('ALLOTMENT',C.navy,'बुकिंग')});
S({t0:69.66,t1:76.0,x:P.Pz[0],y:P.Pz[1],w:290,z:30,html:MINI('POSSESSION',C.grn,'ताबा')});
S({t0:71.64,t1:76.0,x:P.K[0],y:P.K[1],w:290,z:30,html:MINI('AGREEMENT',C.teal,'नोंदणीकृत करार')});
S({t0:73.42,t1:76.0,x:P.O[0],y:P.O[1],w:220,z:30,html:SEAL(220)});
S({t0:75.22,t1:76.0,x:P.Key[0],y:P.Key[1],w:240,z:30,html:KEY(240)});
CAP(73.74,75.74,[['हे',73.84],['जुळलं,',74.30],['तरच',74.70],['किल्ली',75.32],['घ्या',75.62]]);

// ---------- Setup 5.08-9.66: two letters ----------
HEAD(5.66,9.6,330,'साइनआधी');
HEAD(6.38,9.6,450,'दोन पत्रं तपासली',1);
S({t0:7.46,t1:9.6,x:300,y:1000,w:360,sfx:'pop_ui',sfxv:.35,html:LETTER('ALLOTMENT LETTER',C.navy,LINES([92,76,86,64]),24)});
S({t0:8.80,t1:9.6,x:660,y:1000,w:360,sfx:'pop_ui',sfxv:.35,html:LETTER('POSSESSION LETTER',C.grn,LINES([88,80,70,90]),24)});
S({t0:5.22,t1:9.6,x:470,y:1330,w:170,html:AMIT(170),fn:(t,lt)=>{const p=E.out(clamp(lt/.6));return {dy:(1-p)*40,o:p,r:Math.sin(lt*1.1)*1.2}}});
CAP(5.0,9.6,[['पण',5.08],['अमितने',5.32],['साइनआधी',5.76],['दोन',6.48],['पत्रं',6.78],['तपासली',7.16],['अलॉटमेंट',7.56],['लेटर,',8.16],['आणि',8.46],['पझेशन',8.90],['लेटर',9.36]]);
CAP(9.6,17.7,[['पहिलं,',9.66],['अलॉटमेंट',10.24],['लेटर',10.74],['हे',11.02],['बुकिंगच्या',11.28],['वेळी',11.78],['मिळतं',11.96],['यात',12.22],['महारेरा',12.72],['नंबर,',13.26],['फ्लॅट',13.80],['नंबर,',14.14],['मजला,',14.76],['कार्पेट',15.42],['एरिया,',15.88],['किंमत',16.38],['आणि',16.88],['पार्किंग',17.12],['असतं',17.56]]);

// ---------- Loop 1 20.68-26.62: registered agreement, 10% ----------
CHIP(20.58,26.6,'1 · ALLOTMENT');
HEAD(20.58,26.6,330,'मग करार कधी?');
HEAD(24.0,26.6,450,'10% पेक्षा जास्त नाही',1);
const bar=S({t0:21.62,t1:26.6,x:480,y:980,w:760,sfx:'pop_ui',sfxv:.3,html:'',draw:(t)=>{
  let f=0;if(t>=24.0)f=lerp(0,10,E.inout(clamp((t-24.0)/.5)));if(t>=25.06)f=10+3*Math.sin(clamp((t-25.06)/.6)*Math.PI);
  const stop=t>=25.06&&t<25.9,deny=t>=25.82;const fs=Math.round(f*10)/10;
  const h=`<div class="stk" style="padding:30px 34px 34px;background:${C.paper}"><div style="display:flex;justify-content:space-between;font:800 44px/1.3 M;color:${C.ink}"><span style="opacity:${t>=23.06?1:0}">बिल्डर</span><span style="opacity:${t>=23.42?1:0}">किंमत 100%</span></div>
   <div style="position:relative;height:84px;margin-top:22px;border-radius:42px;background:#EDE9DF;overflow:visible">
    <div style="position:absolute;left:0;top:0;bottom:0;width:${fs}%;min-width:${fs>0?84:0}px;border-radius:42px;background:${stop||deny?C.red:C.gold2}"></div>
    <div style="position:absolute;left:10%;top:-26px;bottom:-26px;width:8px;margin-left:-4px;border-radius:4px;background:${C.red}"></div>
    <div style="position:absolute;left:10%;top:100px;transform:translateX(-14%);font:800 40px/1.2 P;color:${C.red};white-space:nowrap;opacity:${t>=24.0?1:0}">10%</div></div>
   <div style="margin-top:84px;font:800 42px/1.35 M;color:${C.navy};text-align:left">🔒 करार नोंदवल्याशिवाय</div></div>`;
  if(h!==bar.lastH){bar.inner.innerHTML=h;bar.lastH=h}}});
S({t0:25.82,t1:26.6,x:480,y:1390,w:600,sfx:'pop_ui',sfxv:.35,html:PILLR('घेऊ शकत नाही')});
CAP(20.6,26.6,[['मग',20.68],['करार',20.92],['कधी?',21.32],['करार',21.72],['नोंदवल्याशिवाय,',22.16],['बिल्डर',23.16],['किमतीच्या',23.52],['दहा',24.10],['टक्क्यांपेक्षा',24.42],['जास्त',25.16],['पैसे',25.58],['घेऊ',25.92],['शकत',26.10],['नाही',26.38]]);

// ---------- V2 26.62-39.8: possession letter, OC first ----------
CHIP(26.52,39.8,'2 · POSSESSION');
HEAD(26.52,29.84,330,BADGE(2)+'पझेशन लेटर');
HEAD(28.86,29.84,455,'ताबा देताना',1);
S({t0:27.12,t1:29.84,x:400,y:1000,w:520,sfx:'pop_ui',sfxv:.35,html:LETTER('POSSESSION LETTER',C.grn,LINES([90,82,74,86])+`<div style="display:flex;align-items:flex-end;gap:14px;margin-top:22px"><span style="font:700 26px/1 P;color:${C.mute}">SIGN</span><div style="flex:1;border-bottom:4px dashed ${C.champ}"></div></div>`,30)});
S({t0:28.86,t1:29.84,x:640,y:1330,w:230,html:KEY(230)});
HEAD(29.84,39.8,330,'आधी OC हवंच');
HEAD(31.76,39.8,450,'Occupancy Certificate',1);
S({t0:30.70,t1:39.8,x:480,y:820,w:250,sfx:'pop_ui',sfxv:.4,html:SEAL(250)});
const GOVT=`<svg class="svs" viewBox="-8 -8 136 116" width="96"><g ${STROKE}><path d="M10 36 L60 8 L110 36Z" fill="${C.navy}"/><rect x="14" y="40" width="92" height="50" fill="#EEF0F6"/></g><rect x="24" y="46" width="12" height="40" fill="${C.navy}"/><rect x="54" y="46" width="12" height="40" fill="${C.navy}"/><rect x="84" y="46" width="12" height="40" fill="${C.navy}"/></svg>`;
S({t0:33.24,t1:39.8,x:300,y:1140,w:420,html:`<div class="stk" style="display:flex;align-items:center;gap:16px;padding:16px 18px;background:${C.paper}">${GOVT}<div style="font:800 38px/1.3 M;color:${C.navy};text-align:left">महापालिका /<br>नियोजन प्राधिकरण</div></div>`});
S({t0:35.62,t1:39.8,x:680,y:1140,w:250,sfx:'pop_ui',sfxv:.3,html:`<div class="stk" style="padding:18px 10px;text-align:center;background:#FFF1F1"><div style="font:800 44px/1.3 M;color:${C.ink}">बिल्डर</div><div style="display:inline-block;margin-top:4px;width:56px;height:56px;border-radius:50%;background:${C.red};color:#fff;font:900 36px/56px P">✗</div></div>`});
S({t0:36.32,t1:39.8,x:470,y:1400,w:740,html:`<div class="stk" style="overflow:hidden;padding:0"><div style="background:${C.teal};color:#fff;font:800 40px/1.3 M;padding:10px 24px 6px;text-align:left;opacity:1">⚖ <span class="mofa" style="opacity:0">मोफा कायदा</span></div><div style="font:800 48px/1.4 M;color:${C.ink};padding:14px 24px 16px;background:${C.paper}">OC शिवाय ताबा देऊ नये</div></div>`,
  draw:(t,lt,o)=>{const m=o.el.querySelector('.mofa');if(m)m.style.opacity=t>=38.58?1:0}});
CAP(26.6,39.8,[['दुसरं,',26.62],['पझेशन',27.22],['लेटर',27.78],['हे',28.08],['फ्लॅटचा',28.36],['ताबा',28.96],['देताना',29.30],['मिळतं',29.64],['पण',29.94],['त्याआधी',30.30],['OC',30.80],['हवंच',31.26],['ऑक्युपन्सी',31.86],['सर्टिफिकेट',32.50],['ते',33.12],['महापालिका',33.34],['किंवा',34.04],['नियोजन',34.38],['प्राधिकरण',34.76],['देतं,',35.32],['बिल्डर',35.72],['नाही',36.12],['OC',36.42],['शिवाय',36.92],['ताबा',37.28],['देऊ',37.66],['नये,',38.0],['असं',38.16],['मोफा',38.68],['कायदा',39.0],['सांगतो',39.30]]);
CAP(39.7,43.66,[['मग',39.80],['अमितने',40.06],['काय',40.58],['तपासलं?',40.80],['OC',41.34],['मध्ये',41.78],['आपली',42.0],['विंग',42.48],['आणि',42.82],['मजला',43.08],['आहे',43.44],['का',43.60]]);

// ---------- 46.20-51.58: final carpet area ----------
HEAD(46.48,51.5,330,'फायनल कार्पेट एरिया');
HEAD(47.64,51.5,450,'करारापेक्षा कमी?',1);
const plan=S({t0:46.48,t1:51.5,x:480,y:960,w:620,sfx:'pop_ui',sfxv:.3,html:'',draw:(t)=>{const sh=t>=48.38?lerp(1,.9,E.inout(clamp((t-48.38)/.6))):1;const lab=t>=47.64;
  const h=`<div style="position:relative;width:620px;height:520px"><div style="position:absolute;inset:0;border:6px dashed ${C.champ};border-radius:14px;opacity:${lab?1:0}"></div>
   <div style="position:absolute;left:6px;top:6px;width:${(608*sh).toFixed(0)}px;height:${(508*sh).toFixed(0)}px" class="stk"><svg viewBox="0 0 300 250" width="100%" height="100%" preserveAspectRatio="none"><path d="M150 0V110 M0 140H110 M150 150V250 M190 110H300" stroke="${C.ink}" stroke-width="5" fill="none"/></svg></div>
   <div style="position:absolute;right:-8px;top:-64px;font:800 38px/1.3 M;color:${C.mute};opacity:${lab?1:0}">करार</div>
   ${sh<.99?`<div style="position:absolute;right:-8px;bottom:-70px;font:800 40px/1.3 M;color:${C.red}">कमी</div>`:''}</div>`;
  if(h!==plan.lastH){plan.inner.innerHTML=h;plan.lastH=h}}});
S({t0:49.46,t1:51.5,x:480,y:1390,w:640,sfx:'pop_ui',sfxv:.35,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.grn};color:#fff;font:800 50px/1.3 M;padding:10px 36px 6px;border-radius:999px;border:7px solid #fff;box-shadow:0 0 0 3px ${C.ink}">₹ जास्तीचे पैसे परत <span class="vy" style="opacity:0">+ व्याज</span></span></div>`,draw:(t,lt,o)=>{const v=o.el.querySelector('.vy');if(v)v.style.opacity=t>=50.38?1:0}});
CAP(46.2,51.5,[['मग',46.20],['फायनल',46.58],['कार्पेट',47.0],['एरिया',47.50],['करारापेक्षा',47.74],['कमी',48.48],['निघाला,',48.76],['तर',49.38],['जास्तीचे',49.56],['पैसे',50.12],['व्याजासह',50.48],['परत',51.28]]);

// ---------- V3 51.58-61.2: possession date, 5 years, snag list ----------
CHIP(51.48,61.1,'3 · DATE');
HEAD(51.88,61.1,330,BADGE(3)+'पझेशनची तारीख');
HEAD(52.98,61.1,455,'जपून ठेवा',1);
const CAL=w=>`<svg class="svs" viewBox="-8 -8 136 136" width="${w}"><g ${STROKE}><rect x="6" y="16" width="108" height="98" rx="14" fill="#fff"/><rect x="6" y="16" width="108" height="32" rx="14" fill="${C.grn}"/></g><rect x="6" y="36" width="108" height="12" fill="${C.grn}"/><rect x="30" y="6" width="10" height="22" rx="5" fill="${C.ink}"/><rect x="80" y="6" width="10" height="22" rx="5" fill="${C.ink}"/><path d="M36 80 L54 96 L86 62" fill="none" stroke="${C.grn}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
S({t0:51.88,t1:58.9,x:250,y:800,w:200,sfx:'pop_ui',sfxv:.35,html:CAL(200)});
const yrs=S({t0:54.0,t1:58.9,x:580,y:800,w:400,html:'',draw:(t)=>{const f=E.inout(clamp((t-54.64)/.8));const h=`<div style="font:800 46px/1.3 M;color:${C.ink};text-align:left;opacity:${t>=54.64?1:0}">पाच वर्षं</div><div style="position:relative;height:40px;border-radius:20px;background:#EDE9DF;margin-top:10px"><div style="position:absolute;left:0;top:0;bottom:0;width:${(f*100).toFixed(1)}%;border-radius:20px;background:${C.grn}"></div></div><div style="display:flex;justify-content:space-between;margin-top:8px">${[1,2,3,4,5].map(i=>`<b style="font:800 30px/1 P;color:${f*5>=i-.01?C.grn:'#C9C3B5'}">${i}</b>`).join('')}</div>`;if(h!==yrs.lastH){yrs.inner.innerHTML=h;yrs.lastH=h}}});
const WALL=`<svg class="svs" viewBox="-8 -8 176 136" width="200"><g ${STROKE}><rect x="4" y="4" width="152" height="112" rx="10" fill="#EEF0F6"/></g><path d="M70 6 L84 40 L66 58 L88 86 L78 114" fill="none" stroke="${C.red}" stroke-width="7" stroke-linejoin="round"/></svg>`;
S({t0:55.34,t1:58.9,x:250,y:1180,w:200,html:WALL});
S({t0:55.34,t1:58.9,x:250,y:1330,w:300,html:`<div style="text-align:center;font:800 46px/1.3 M;color:${C.red}">दोष</div>`});
S({t0:56.78,t1:58.9,x:600,y:1240,w:420,sfx:'pop_ui',sfxv:.35,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.grn};color:#fff;font:800 44px/1.35 M;padding:12px 30px 8px;border-radius:30px;border:7px solid #fff;box-shadow:0 0 0 3px ${C.ink}">बिल्डरच्या<br>स्वखर्चाने ✓</span></div>`});
S({t0:59.72,t1:61.1,x:470,y:1100,w:620,sfx:'pop_ui',sfxv:.35,html:`<div class="stk" style="padding:22px 30px;background:${C.paper};text-align:left"><div style="font:800 48px/1.3 M;color:${C.navy};border-bottom:4px solid ${C.line};padding-bottom:8px">त्रुटींची यादी</div>${['भिंतीला तडा','गळती','दरवाजा'].map(x=>`<div style="font:600 40px/1.6 M;color:${C.ink}">☐ ${x}</div>`).join('')}<div style="margin-top:8px;font:800 40px/1.3 M;color:${C.red};opacity:0" class="lk">✍ लेखी</div></div>`,draw:(t,lt,o)=>{const k=o.el.querySelector('.lk');if(k)k.style.opacity=t>=60.54?1:0}});
CAP(51.5,61.1,[['आणि',51.58],['पझेशनची',51.98],['तारीख',52.66],['जपून',53.08],['ठेवा',53.50],['त्या',53.80],['दिवसापासून',54.10],['पाच',54.74],['वर्षं,',55.12],['बांधकामातले',55.44],['दोष',56.52],['बिल्डरने',56.88],['स्वखर्चाने',57.44],['दुरुस्त',58.22],['करायचे',58.54],['साइनआधी',59.08],['त्रुटींची',59.82],['यादी',60.28],['लेखी',60.64],['द्या',61.02]]);

// ---------- Risk 61.2-67.5 ----------
CHIP(61.1,67.4,'⚠ RISK');
S({t0:61.1,t1:67.4,x:540,y:330,w:1020,z:60,html:`<div class="hd" style="color:${C.red}">एक धोका</div>`});
HEAD(63.96,67.4,450,'तुमचीही जबाबदारी',1);
S({t0:61.84,t1:67.4,x:230,y:820,w:190,html:SEAL(190)});
const tm=S({t0:62.72,t1:67.4,x:600,y:820,w:420,sfx:'pop_ui',sfxv:.3,html:'',draw:(t)=>{const f=E.inout(clamp((t-62.82)/1.0));const h=`<div class="stk" style="padding:18px 24px;background:${C.paper};text-align:center"><div style="font:800 48px/1.3 M;color:${C.ink}">दोन महिन्यांत</div><div style="position:relative;height:30px;border-radius:15px;background:#EDE9DF;margin:12px 0 10px"><div style="position:absolute;left:0;top:0;bottom:0;width:${(f*100).toFixed(1)}%;border-radius:15px;background:${C.gold2}"></div></div><div style="font:800 44px/1.3 M;color:${C.navy};opacity:${t>=63.34?1:0}">ताबा घ्या 🔑</div></div>`;if(h!==tm.lastH){tm.inner.innerHTML=h;tm.lastH=h}}});
S({t0:63.96,t1:67.4,x:300,y:1180,w:170,html:AMIT(170),fn:(t,lt)=>{const p=E.out(clamp(lt/.6));return {dy:(1-p)*40,o:p,r:Math.sin(lt*1.1)*1.2}}});
const mt=S({t0:65.22,t1:67.4,x:600,y:1180,w:400,sfx:'pop_ui',sfxv:.3,html:'',draw:(t)=>{const n=t<66.44?0:Math.min(5,1+Math.floor((t-66.44)/.22));const h=`<div class="stk" style="padding:18px 22px;background:#FFF1F1;text-align:center"><div style="font:800 46px/1.3 M;color:${C.ink}">उशीर केला तरी</div><div style="font:800 46px/1.3 M;color:${C.red};margin-top:4px">मेंटेनन्स चालूच</div><div style="font:800 46px/1.3 P;color:${C.red};letter-spacing:6px;min-height:60px">${'₹'.repeat(n)}</div></div>`;if(h!==mt.lastH){mt.inner.innerHTML=h;mt.lastH=h}}});
CAP(61.1,67.4,[['एक',61.20],['धोका',61.58],['OC',61.94],['नंतर',62.48],['दोन',62.82],['महिन्यांत',63.16],['ताबा',63.44],['घेणं,',63.80],['तुमचीही',64.06],['जबाबदारी',64.82],['उशीर',65.32],['केला,',65.80],['तरी',66.14],['मेंटेनन्स',66.54],['चालूच',67.08]]);
CAP(67.4,73.74,[['थोडक्यात',67.50],['अलॉटमेंट',68.24],['म्हणजे',68.90],['बुकिंग,',69.24],['पझेशन',69.76],['म्हणजे',70.24],['ताबा',70.66],['आणि',71.0],['मध्ये,',71.36],['नोंदणीकृत',71.74],['करार',72.72],['आणि',73.12],['OC',73.52]]);

// ---------- CTA 75.84-81.6 ----------
HEAD(75.74,VOEND,330,'पझेशनसोबत');
HEAD(77.22,VOEND,450,'OC ची कॉपी मिळाली?',1);
S({t0:76.26,t1:VOEND,x:330,y:860,w:330,html:MINI('POSSESSION',C.grn,'ताबा')});
S({t0:77.22,t1:VOEND,x:650,y:860,w:220,sfx:'pop_ui',sfxv:.35,html:SEAL(220)});
S({t0:79.84,t1:VOEND,x:320,y:1150,w:240,sfx:'pop_ui',sfxv:.3,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.grn};color:#fff;font:800 60px/1.3 M;padding:8px 44px 4px;border-radius:999px;border:7px solid #fff;box-shadow:0 0 0 3px ${C.ink}">हो</span></div>`});
S({t0:80.56,t1:VOEND,x:620,y:1150,w:260,sfx:'pop_ui',sfxv:.3,html:`<div style="text-align:center"><span style="display:inline-block;background:${C.red};color:#fff;font:800 60px/1.3 M;padding:8px 40px 4px;border-radius:999px;border:7px solid #fff;box-shadow:0 0 0 3px ${C.ink}">नाही</span></div>`});
COMMENT_BOX(78.78,VOEND,79.9,80.9,'हो',{x:470,y:1420,w:760});
CAP(75.74,VOEND,[['तुम्हाला',75.84],['पझेशनसोबत',76.36],['OC',77.32],['ची',77.66],['कॉपी',77.88],['मिळाली',78.14],['होती',78.44],['का?',78.64],['कमेंटमध्ये',78.88],['फक्त',79.58],['हो',79.94],['किंवा',80.34],['नाही',80.76],['लिहा',81.08]]);

// ---------- end card (house page, ivory logo card, Follow flip) ----------
const E0=VOEND;
S({t0:E0,t1:END+1,x:540,y:960,w:1080,z:90,din:.3,rise:0,html:`<div style="width:1080px;height:1920px;background:#F6F5F1"></div>`});
S({t0:E0+.15,t1:END+1,x:540,y:360,w:900,z:92,html:`<div class="hd">अशा माहितीसाठी</div>`});
S({t0:E0+.35,t1:END+1,x:540,y:620,w:500,z:92,sfx:'pop_ui',sfxv:.5,html:`<div style="background:#FBF7EE;border-radius:30px;padding:34px 44px;box-shadow:0 0 0 3px ${C.ink},0 24px 50px rgba(0,0,0,.18)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
const PIL=(txt,col,x,t0)=>S({t0,t1:END+1,x,y:900,w:240,z:93,sfx:'pop_ui',sfxv:.45,html:`<div style="text-align:center"><span class="pt" style="display:inline-block;background:${col};border:4px solid #fff;box-shadow:0 0 0 3px ${C.ink};border-radius:999px;padding:10px 24px 5px;color:#fff;font:800 34px/1.3 M;white-space:nowrap">${txt}</span></div>`});
const fol=PIL('Follow करा',C.red,260,E0+.9);PIL('Save करा',C.grn,490,E0+1.3);PIL('Share करा',C.navy,720,E0+1.7);
const tClick=E0+2.6;const fo0=fol.fn;fol.fn=(t,lt)=>{const z=fo0(t,lt);z.s=t>tClick-.05&&t<tClick+.15?.92:1;z.ry=t>tClick&&t<tClick+.3?Math.sin((t-tClick)/.3*Math.PI)*70:0;return z};
fol.draw=t=>{const f=t>=tClick+.15;if(fol.f===f)return;fol.f=f;const q=fol.el.querySelector('.pt');q.innerHTML=f?'Following ✓':'Follow करा';q.style.background=f?'#efefef':C.red;q.style.color=f?C.ink:'#fff'};
S({t0:tClick-.45,t1:END+1,x:320,y:970,w:80,z:95,din:.3,html:CURSOR,fn:t=>({s:t>tClick-.05&&t<tClick+.15?.85:1})});sfx(tClick,'click',.8);
S({t0:E0+.5,t1:END+1,x:300,y:1260,w:200,z:92,html:AMIT(200),fn:(t,lt)=>{const p=E.out(clamp(lt/.6));return {dy:(1-p)*40,o:p,r:Math.sin(lt*1.1)*1.5}}});
S({t0:E0+.7,t1:END+1,x:620,y:1260,w:230,z:92,html:KEY(230)});
S({t0:E0+1,t1:END+1,x:460,y:1620,w:720,z:92,din:.4,rise:0,html:`<div style="text-align:center;color:${C.mute};font:600 26px/1.4 P">उदाहरण कथा · माहितीसाठी, कायदेशीर सल्ला नाही<br>RERA 2016 कलम 13, 14(3), 19(10) · MOFA कलम 3(2)(i) · MahaRERA model allotment letter &amp; agreement</div>`});
}
