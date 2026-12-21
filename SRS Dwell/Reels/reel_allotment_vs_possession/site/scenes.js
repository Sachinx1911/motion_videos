const CURSOR='';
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
const END=87.5;window.END=END;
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

// ---------- Recap 67.50-76.3: the paper trail ----------
CHIP(67.40,76.3,'RECAP');
HEAD(67.40,76.3,330,'थोडक्यात');
const P={A:[290,650],K:[650,850],O:[290,1060],Pz:[650,1270],Key:[300,1470]};
const path=S({t0:67.40,t1:76.3,x:540,y:960,w:1080,z:20,html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><path id="trail" d="M${P.A} L${P.K} L${P.O} L${P.Pz} L${P.Key}" fill="none" stroke="${C.champ}" stroke-width="10" stroke-linecap="round" stroke-dasharray="4 26"/></svg>`,
  draw:(t)=>{// the trail runs top to bottom, so reveal it by y: each segment grows on its spoken word
   const segs=[[72.62,73.3,P.A[1],P.K[1]],[73.42,74.1,P.K[1],P.O[1]],[74.2,74.9,P.O[1],P.Pz[1]],[75.22,75.7,P.Pz[1],P.Key[1]]];
   let y=P.A[1];for(const [a,b,y0,y1] of segs){if(t>=a)y=lerp(y0,y1,E.inout(clamp((t-a)/(b-a))))}
   path.el.querySelector('svg').style.clipPath=`inset(0 0 ${1920-y}px 0)`}});
const MINI=(title,col,lab,fs)=>LETTER(title,col,LINES([90,70])+`<div style="font:800 44px/1.3 M;color:${col};text-align:center;margin-top:6px">${lab}</div>`,fs||22);
S({t0:68.14,t1:76.3,x:P.A[0],y:P.A[1],w:290,z:30,html:MINI('ALLOTMENT',C.navy,'बुकिंग')});
S({t0:69.66,t1:76.3,x:P.Pz[0],y:P.Pz[1],w:290,z:30,html:MINI('POSSESSION',C.grn,'ताबा')});
S({t0:71.64,t1:76.3,x:P.K[0],y:P.K[1],w:290,z:30,html:MINI('AGREEMENT',C.teal,'नोंदणीकृत करार')});
S({t0:73.42,t1:76.3,x:P.O[0],y:P.O[1],w:220,z:30,html:SEAL(220)});
S({t0:75.22,t1:76.3,x:P.Key[0],y:P.Key[1],w:240,z:30,html:KEY(240)});
CAP(73.74,76.3,[['हे',73.84],['जुळलं,',74.30],['तरच',74.70],['किल्ली',75.32],['घ्या',75.62]]);
}
