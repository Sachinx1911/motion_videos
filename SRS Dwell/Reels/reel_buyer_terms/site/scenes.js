// reel_buyer_terms: 12 home-buyer terms on a filling board (look.md "Cheat sheet board", approved storyboard sb/).
// Shared drawing helpers come from art.js (T, C, F, FP, ab, SVG, OK, NO, BLD, KEY, PAPER, TERMS, ROWC, BX...). Do not redefine those names.
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const LOGO='a/logo_gold.png';const ART_IMG={mr:'a/logo_maharera.png'}; // used by art.js
BOKEH_ON=t=>0; // no ambient layer
function buildScenes(){
const VOEND=86.5,END=89;window.END=END;
const LEAD=.12;
const from=t0=>ph=>Q(ph,t0-.01)-LEAD;           // cue of a phrase, first match at or after t0
const word=(ph,t0=-1)=>WT.indexOf(Q(ph,t0));    // index of a phrase in the script words

// ---------- timed parts inside one item ----------
// G: a part that enters at t (k = soft | fade | scale | right | growX | growY | wipe | line), optional exit time o.out
const G=(t,inner,k='soft',d=.5,out=0,tag='g')=>`<${tag} class="an" data-t="${t.toFixed(3)}" data-k="${k}" data-d="${d}" data-o="${out||0}"${tag==='span'?' style="display:inline-block"':''}>${inner}</${tag}>`;
const FNS=[];const MV=(fn,inner)=>{FNS.push(fn);return `<g class="mv" data-f="${FNS.length-1}">${inner}</g>`}; // fn(t) -> {x,y,s,r,o,sx}
const span=(t,a,b)=>E.inout(clamp((t-a)/(b-a)));
function anim(t,lt,o){
  if(!o.parts)o.parts=[...o.el.querySelectorAll('.an,.mv')].map(e=>{const p={e,k:e.dataset.k,t:+e.dataset.t,d:+e.dataset.d,o:+e.dataset.o,f:e.dataset.f};e.style.transformBox='fill-box';
    e.style.transformOrigin=p.k==='growY'?'50% 100%':p.k==='growX'?'0 50%':'50% 50%';if(p.k==='line')p.l=[...e.querySelectorAll('path,line')].map(x=>[x,x.getTotalLength()]);return p});
  for(const p of o.parts){const s=p.e.style;
    if(p.f!==undefined){const m=FNS[+p.f](t);s.transform=`translate(${m.x||0}px,${m.y||0}px) rotate(${m.r||0}deg) scale(${(m.s===undefined?1:m.s)*(m.sx===undefined?1:m.sx)},${m.s===undefined?1:m.s})`;s.opacity=m.o===undefined?1:m.o;continue}
    const q=clamp((t-p.t)/p.d),e=E.out(q);let op=clamp(q*2.2),tr='none';
    if(p.k==='soft')tr=`translateY(${(1-e)*26}px)`;else if(p.k==='right')tr=`translateX(${(1-e)*-60}px)`;
    else if(p.k==='scale')tr=`scale(${.78+.22*e})`;else if(p.k==='growY')tr=`scaleY(${Math.max(.001,E.inout(q))})`;else if(p.k==='growX')tr=`scaleX(${Math.max(.001,E.inout(q))})`;
    else if(p.k==='wipe')s.clipPath=q<1?`inset(-20px ${(1-E.inout(q))*100}% -20px -20px)`:'none';
    else if(p.k==='line')for(const [x,L] of p.l){x.style.strokeDasharray=L;x.style.strokeDashoffset=L*(1-E.inout(q))}
    if(p.o)op*=1-clamp((t-p.o)/.25);
    s.transform=tr;s.opacity=op}
}
// spoken words: 'a b|2 !c' -> each shown word enters on its own cue; |n = covers n script words, ! = red. i0 = index of the first script word
function WORDS(str,i0,out=0){let i=i0;return str.split(' ').map(w=>{const m=w.split('|'),red=m[0][0]==='!',tx=red?m[0].slice(1):m[0],t=WT[i]-LEAD;i+=+(m[1]||1);return G(t,red?`<b style="color:${C.red}">${tx}</b>`:tx,'soft',.35,out,'span')}).join(' ')}
const pop=(t,v=.35)=>sfx(t+.04,'pop_ui',v);
const HU=o=>A(Object.assign({parent:document.getElementById('hud'),float:0,cls:'noshadow',exit:'fade',dout:.3},o));
const full=(t0,t1,z,html,o={})=>A(Object.assign({t0,t1,x:540,y:960,w:1080,z,enter:'fade',din:.3,exit:'fade',dout:.3,float:0,cls:'noshadow',html:`<div style="position:relative;width:1080px;height:1920px">${html}</div>`},o));
// content of the lower card: own coordinates 780 x 800, origin = card's top-left (60,790)
const PC=(t0,t1,html,o={})=>A(Object.assign({t0,t1,x:450,y:1190,w:780,z:32,enter:'fade',din:.2,exit:'fade',dout:.25,float:0,cls:'noshadow',html:`<div style="position:relative;width:780px;height:800px">${html}</div>`,draw:anim},o));

// ---------- cue anchors ----------
const NT=[Q('एक महारेरा'),Q('दोन'),Q('तीन सुपर'),Q('चार CC'),Q('पाच'),Q('सहा'),Q('सात'),Q('आठ TDS'),Q('नऊ'),Q('दहा OC'),Q('अकरा'),Q('बारा कन्व्हेयन्स')];
const NI=NT.map(t=>WT.indexOf(t)),nt=NT.map(t=>t-LEAD);
const L1=Q('पण आठवा')-LEAD,G2=Q('आता पैसे')-LEAD,L2=Q('आणि शेवटचा')-LEAD,G3=Q('शकते')+.02,PD=Q('असे आणखी')-LEAD,CT=Q('कमेंटमध्ये')-LEAD,SV=Q('सेव्ह')-LEAD,G1=Q('बुकिंगआधी')-LEAD;

// ---------- page, logo plate, section chips ----------
full(-1,END+1,1,PAGE(),{din:.01});
HU({t0:-1,t1:VOEND+.2,x:540,y:960,w:1080,z:40,enter:'fade',din:.01,html:`<div style="position:relative;width:1080px;height:1920px">${HEADER(-1)}</div>`});
[[0,G1,G2],[1,G2,G3],[2,G3,PD]].forEach(([r,a,b])=>HU({t0:a,t1:b+.2,x:842,y:108,w:404,z:41,enter:'fade',din:.35,html:`<div style="height:68px;border-radius:34px;background:${ROWC[r]};color:#fff;display:flex;align-items:center;justify-content:center;gap:14px;${F(800,38)}">${ROWN[r]}<span style="${FP(700,32)}">· ${r*4+1}-${r*4+4}</span></div>`}));

// ---------- the board: 12 slots, one row per group ----------
const BN=['महारेरा<br>नंबर','कार्पेट<br>एरिया','सुपर<br>बिल्ट-अप','CC','ॲग्रीमेंट<br>फॉर सेल','स्टॅम्प<br>ड्युटी','रेडी<br>रेकनर','TDS','इंडेक्स II','OC','पझेशन<br>लेटर','कन्व्हेयन्स']; // two lines = readable on a phone
const RO=[G1+.1,G2+.05,G3];                                                  // row turns to its colour (grid flip)
const EN=i=>i===3?L1:i===7?L2:i===11?PD:nt[i+1];                              // slot stops being the current one
const NMT=NI.map(i=>WT[i+1]-LEAD);                                            // name is spoken
const QM={7:[Q('आठवा')-LEAD,G2],11:[Q('शेवटचा')-LEAD,G3]};                     // red "?" slots of the two loops
const B0=Q('बारा शब्द माहित')-LEAD;                                            // board comes in while "12 words" is said
{let h='';const bx='position:absolute;inset:0;box-sizing:border-box;border-radius:20px;display:flex;align-items:center;justify-content:center;';
 for(let r=0;r<3;r++)h+=ab(BX,BY+r*(TH+RG),90,TH,['e','c'].map(k=>`<div class="${k}" style="${bx}border-radius:18px;background:${k==='c'?ROWC[r]:C.lgrey};color:${k==='c'?'#fff':'#7B8593'};text-align:center;${F(800,30)};line-height:1.3">${['बुकिंग<br>आधी','पैसे','चावी'][r]}</div>`).join(''),20).replace('<div ','<div class="tab" ');
 for(let i=0;i<12;i++){const r=Math.floor(i/4),c=i%4,lat=TERMS[i].lat,two=BN[i].includes('<br>');
  const num=(col)=>`<span style="${FP(700,40)};color:${col}">${i+1}</span>`;
  const nm=(col)=>`<span class="nm" style="${bx}"><span style="position:absolute;left:12px;top:6px;${FP(800,28)};color:${col}">${i+1}</span><span style="${lat?FP(800,58):F(800,two?41:38)};line-height:${two?1.28:1.4};color:${col};text-align:center;white-space:nowrap;${lat||two?'':'padding-top:14px'}">${BN[i]}</span></span>`;
  h+=ab(BX+90+TG+c*(TW+TG),BY+r*(TH+RG),TW,TH,`<div class="fl" style="position:absolute;inset:0">
   <div class="e0" style="${bx}background:rgba(255,255,255,.6);border:3px dashed ${C.grey}">${num('#7B8593')}</div>
   <div class="e1" style="${bx}background:rgba(255,255,255,.8);border:3px dashed ${ROWC[r]}">${num(ROWC[r])}</div>
   <div class="f1" style="${bx}background:${ROWC[r]}">${nm('#fff')}</div>
   <div class="cu" style="${bx}background:${C.sun};border:3px solid ${C.ink};box-shadow:0 12px 22px rgba(20,33,61,.22)"><span class="big" style="${FP(800,64)};color:${C.ink}">${i+1}</span>${nm(C.ink)}</div>
   <div class="qq" style="${bx}background:#fff;border:4px solid ${C.red}"><span style="position:absolute;left:12px;top:6px;${FP(800,28)};color:${C.red}">${i+1}</span><span style="${FP(900,84)};color:${C.red}">?</span></div></div>`,20,'perspective:800px').replace('<div ','<div class="sl" ')}
 full(B0,VOEND+.15,20,h,{din:.01,draw:(t,lt,o)=>{
  if(!o.S){o.S=[...o.el.querySelectorAll('.sl')].map(e=>({e,g:k=>e.querySelector(k)})).map(s=>({e:s.e,fl:s.g('.fl'),e0:s.g('.e0'),e1:s.g('.e1'),f1:s.g('.f1'),cu:s.g('.cu'),qq:s.g('.qq'),big:s.g('.big'),nm:s.g('.cu .nm')}));o.R=[...o.el.querySelectorAll('.tab')].map(e=>({e,c:e.querySelector('.c')}))}
  const op=(e,v)=>{e.style.opacity=v;e.style.visibility=v<=.001?'hidden':'visible'};
  o.R.forEach((x,r)=>{op(x.e,clamp((t-B0-r*.12)/.35));op(x.c,clamp((t-RO[r])/.4))});
  o.S.forEach((s,i)=>{const r=Math.floor(i/4),c=i%4,tin=B0+.1+i*.11,a=E.out(clamp((t-tin)/.4));
   const tf=RO[r]+c*.11,q=clamp((t-tf)/.44),on=q>=.5,cu=clamp((t-nt[i])/.25)*(1-clamp((t-EN(i))/.35)),fill=t>=nt[i]+.25;
   const m=QM[i],qv=m?clamp((t-m[0])/.25)*(1-clamp((t-m[1])/.25)):0,nq=E.out(clamp((t-NMT[i])/.35));
   op(s.e,a);s.e.style.transform=`translateY(${(1-a)*18}px)`;
   s.fl.style.transform=`translateY(${-6*cu}px) rotateX(${q>0&&q<1?(on?-90*(1-E.inout((q-.5)*2)):90*E.inout(q*2)):0}deg)`;
   const under=cu>=1||fill?0:1;op(s.e0,!on&&!fill?1:0);op(s.e1,on&&!fill?1:0);op(s.f1,fill?1:0);op(s.cu,cu);op(s.qq,qv);
   op(s.big,1-clamp((t-NMT[i]+.1)/.2));op(s.nm,nq);s.nm.style.transform=`scale(${.9+.1*nq})`})}});
}
nt.forEach(t=>pop(t,.5));

// ---------- one white card that lives from the hook to the CTA; only its height moves ----------
const PP=Q('नाहीतर')-LEAD,CK=[[PP,790,730],[G1-.05,790,730],[G1+.35,790,800],[L1-.25,790,800],[L1+.08,790,730],[G2-.05,790,730],[G2+.35,790,800],[L2-.25,790,800],[L2+.08,790,730],[nt[8]-.06,790,730],[nt[8]+.3,790,800],[PD-.25,790,800],[PD+.08,790,730],[CT-.05,790,730],[CT+.45,700,470],[SV-.05,700,470],[SV+.35,790,730]];
A({t0:PP,t1:VOEND+.15,x:450,y:960,w:780,z:30,enter:'fade',din:.35,exit:'fade',dout:.3,float:0,cls:'noshadow',html:`<div style="position:relative;width:780px;height:1920px"><div class="bx" style="position:absolute;left:0;right:0;background:#fff;border:3px solid ${C.champ};box-sizing:border-box;border-radius:34px;box-shadow:0 14px 34px rgba(20,33,61,.12)"></div></div>`,
 draw:(t,lt,o)=>{const b=o.b||(o.b=o.el.querySelector('.bx'));b.style.top=KF(t,CK.map(k=>[k[0],k[1]]))+'px';b.style.height=KF(t,CK.map(k=>[k[0],k[2]]))+'px'}});

// ---------- captions (hook, loops, CTA): spoken word turns dark; one line at a time ----------
function CAPS(lines,t1){ // lines = [[text, index of first script word], ...]
 const L=lines.map(([tx,i0])=>{let i=i0;const ws=tx.split(' ').map(w=>{const m=w.split('|'),red=m[0][0]==='!',o={tx:red?m[0].slice(1):m[0],red,t:WT[i]-.05};i+=+(m[1]||1);return o});return {ws,t0:i0?WT[i0]-LEAD:-1,fs:tx.replace(/[|!]\d?/g,'').length>27?46:54}});
 A({t0:L[0].t0,t1,x:450,y:1622,w:780,z:50,enter:'fade',din:.2,exit:'fade',dout:.2,float:0,cls:'noshadow',html:'<i></i>',draw:(t,lt,o)=>{let l=L[0];for(const x of L)if(t>=x.t0)l=x;
  const h=l.ws.map(w=>`<span style="color:${t>=w.t?(w.red?C.red:C.ink):'#A9B1BC'}">${w.tx}</span>`).join(' ');
  if(h!==o.lc){o.lc=h;o.inner.innerHTML=`<div class="capline" style="text-align:center;white-space:nowrap;${F(800,l.fs)};line-height:80px;height:80px;background:#fff;border:3px solid ${C.champ};border-radius:28px;padding:12px 0 8px">${h}</div>`}}})}

// ---------- hook 1: the contract, pen stops at the सही line ----------
{const q=from(0),s=q('सही'),b=q('करण्याआधी'),out=q('हे बारा');
 A({t0:-1,t1:B0+.16,x:450,y:930,w:780,z:30,enter:'fade',din:.01,exit:'fade',dout:.3,float:0,cls:'noshadow',draw:anim,fn:t=>({dy:-60*span(t,B0-.16,B0+.16)}),
  html:`<div style="position:relative;width:780px;height:1160px;background:#fff;border:3px solid ${C.champ};box-sizing:border-box;border-radius:34px;box-shadow:0 14px 34px rgba(20,33,61,.12)">${SVG(`
   <rect x="90" y="60" width="600" height="1030" rx="16" fill="${C.paper}" ${SO}/><path d="M90 170 V76 a16 16 0 0 1 16 -16 H674 a16 16 0 0 1 16 16 V170z" fill="${C.ink}" ${SO}/>${T(390,140,72,'करार','#fff')}
   <g transform="translate(265 215)"><path d="M0 120 L125 10 L250 120" fill="none" stroke="${C.r3}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 112 L125 32 L216 112 V250 H34z" fill="${C.r1l}" ${SO}/><rect x="102" y="160" width="48" height="90" fill="${C.r3}" ${SO}/><rect x="54" y="130" width="36" height="40" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/><rect x="162" y="130" width="36" height="40" fill="${C.sun}" stroke="${C.ink}" stroke-width="4"/></g>
   ${[0,1,2,3,4].map(k=>`<rect x="140" y="${530+k*62}" width="${[500,440,500,380,460][k]}" height="16" rx="8" fill="#CBD2DB"/>`).join('')}
   ${G(s,`<rect x="130" y="880" width="520" height="130" rx="14" fill="${C.sun}" opacity=".75"/>`,'growX',.45)}
   <path d="M150 985 H630" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>${G(s,T(160,965,54,'सही',C.ink,800,'start'),'soft',.35)}
   ${MV(t=>{const p=span(t,s-.25,b),h=span(t,b,b+.35);return {x:(1-p)*70+h*26,y:(1-p)*-330-h*46,o:clamp((t-s+.3)/.2)}},`<g transform="translate(395 965) rotate(35)"><path d="M0 0 L-24 -56 H24z" fill="${C.sun}" ${SO}/><rect x="-24" y="-330" width="48" height="276" rx="12" fill="${C.r1}" ${SO}/><rect x="-24" y="-330" width="48" height="46" rx="12" fill="${C.ink}"/></g>`)}`,774,1154)}</div>`});
 sfx(.02,'paper_rustle',.3);pop(s,.3)}
// ---------- hook 2: 12 शब्द (the 12 slots appear above it) ----------
{const a=B0,b=Q('शब्द माहित')-LEAD;
 A({t0:a,t1:PP+.1,x:450,y:1110,w:780,z:31,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,cls:'noshadow',draw:anim,html:`<div style="text-align:center"><div class="an" data-t="${a}" data-k="scale" data-d=".5" data-o="0" style="${FP(900,430)};line-height:430px;color:${C.ink}">12</div><div class="an" data-t="${b}" data-k="soft" data-d=".4" data-o="0" style="${F(800,150)};line-height:1.45;color:${C.r1}">शब्द</div></div>`});pop(a,.45)}
// ---------- hook 3: builder, bank, agent talk; nothing is understood ----------
{const q=from(4),tk=q('काय बोलतात'),qs=q('कळणारच');
 const skin='#F2C9A0',man=(col,extra)=>`<path d="M22 470 V400 q0 -84 98 -84 q98 0 98 84 V470z" fill="${col}" ${SO}/><rect x="98" y="286" width="44" height="44" fill="${skin}" ${SO}/><circle cx="120" cy="238" r="62" fill="${skin}" ${SO}/><circle cx="99" cy="240" r="6" fill="${C.ink}"/><circle cx="141" cy="240" r="6" fill="${C.ink}"/><path d="M102 266 q18 14 36 0" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>${extra}`;
 const hair=`<path d="M58 236 q-6 -66 62 -66 q68 0 62 66 q-16 -34 -62 -34 q-46 0 -62 34z" fill="#3A2E28" ${SO}/>`;
 const X=[[0,'बिल्डर',C.sun,`<path d="M52 212 q0 -62 68 -62 q68 0 68 62z" fill="${C.sun}" ${SO}/><rect x="42" y="204" width="156" height="18" rx="9" fill="${C.sun}" ${SO}/>`],[250,'बँक',C.r1l,hair+`<path d="M120 330 l-15 24 l15 76 l15 -76z" fill="${C.r1}" ${SO}/>`],[500,'एजंट',C.r2l,hair+`<g transform="translate(158 392) scale(.36)">${KEY(0,0,1)}</g>`]];
 PC(PP,G1+.1,ab(14,46,752,640,SVG(X.map(([x,lab,col,ex])=>{const t0=q(lab);pop(t0,.3);return `<g transform="translate(${x} 0)">${G(t0,man(col,ex)+T(120,560,62,lab),'soft',.45)}
   ${G(tk+x/2500,`<path d="M50 6 h140 a28 28 0 0 1 28 28 v58 a28 28 0 0 1 -28 28 h-56 l-26 30 v-30 h-58 a28 28 0 0 1 -28 -28 v-58 a28 28 0 0 1 28 -28z" fill="#fff" ${SO}/>`,'scale',.4)}
   ${G(tk+.12+x/2500,`<path d="M58 46 H182 M58 78 H146" stroke="${C.grey}" stroke-width="12" stroke-linecap="round"/>`,'fade',.25,qs-.12)}${G(qs+x/2500,T(120,96,92,'?',C.red,900,'middle','P'),'scale',.35)}</g>`}).join(''),752,640)));pop(qs,.3)}
CAPS([['घर घेताना सही करण्याआधी',0],['हे बारा शब्द माहित पाहिजेत.',4],['नाहीतर बिल्डर, बँक आणि एजंट',9],['काय बोलतात ते !कळणारच !नाही.',14]],G1+.08);

// ---------- group openers (big spoken words fill the card) ----------
{const q=from(7.9),a=q('चार');PC(G1,nt[0]+.1,ab(0,110,780,200,`<div style="text-align:center;${F(800,144)};line-height:1.4;color:${C.r1}">${G(G1,'बुकिंगआधी','soft',.4,0,'span')}</div>`)+ab(0,320,780,400,`<div style="text-align:center;${FP(900,380)};line-height:400px;color:${C.ink}">${G(a,'4','scale',.4,0,'span')}</div>`));pop(G1,.35);pop(a,.35)}
{const p=Q('पैसे',31)-LEAD;PC(G2,nt[4]+.12,ab(0,70,780,170,`<div style="text-align:center;${F(800,100)};line-height:1.45;color:${C.ink}">${G(G2,'आता','soft',.3,0,'span')}</div>`)+ab(0,210,780,240,`<div style="text-align:center;${F(800,170)};line-height:1.4;color:${C.r2}">${G(p,'पैसे','soft',.35,0,'span')}</div>`)+ab(0,480,780,260,SVG(G(p,[[250,0],[390,1],[530,2]].map(([x])=>`<circle cx="${x}" cy="120" r="84" fill="${C.sun}" ${SO}/><circle cx="${x}" cy="120" r="64" fill="none" stroke="${C.ink}" stroke-width="3"/>${T(x,152,88,'₹',C.ink,800,'middle','P')}`).join(''),'soft',.4),780,260)));sfx(p+.05,'coin',.3)}

// ---------- 12 term cards ----------
const NAMES=['महारेरा नंबर','कार्पेट एरिया','सुपर बिल्ट-अप','CC','ॲग्रीमेंट फॉर सेल','स्टॅम्प ड्युटी','रेडी रेकनर','TDS','इंडेक्स II','OC','पझेशन लेटर','कन्व्हेयन्स'];
const MEAN=['प्रोजेक्ट नोंदलेला आहे, याचा पुरावा.','भिंतींच्या आतली, तुम्ही खरी वापरता ती जागा.','त्यात जिना, लिफ्ट, लॉबीचा वाटा. किंमत कार्पेटवर विचारा.','बांधकाम सुरू करायची परवानगी.','रजिस्टर्ड कराराशिवाय बिल्डर 10% पेक्षा जास्त पैसे घेऊ शकत !नाही.','कराराच्या किमतीवर सरकारचा कर.','सरकारी दर. करार कमी दाखवला, तरी ड्युटी याच दरावर.','₹50 लाख किंवा जास्तच्या घरावर 1%.|2 तो कापायचा खरेदीदारानेच.','नोंदणीचा एका पानाचा सारांश. मालकीचा पुरावा !नाही.','इमारत राहायला योग्य, याचा दाखला. OC शिवाय चावी !घेऊ !नका.','ताबा दिल्याचं पत्र.','जमीन आणि इमारत सोसायटीच्या नावावर.'];
const MBOX=(str,i0,out)=>ab(40,556,700,160,`<div style="${F(800,str.length>28?48:58)};line-height:1.42;color:${C.ink}">${WORDS(str,i0,out)}</div>`,3);
function CARDT(i,prop,o={}){
 const r=Math.floor(i/4),te=EN(i)+(i%4===3?0:.1),ni=NI[i]+1,mi=ni+NAMES[i].split(' ').length,lat=TERMS[i].lat;
 let h=ab(36,30,96,96,G(nt[i],`<div style="width:96px;height:96px;border-radius:50%;background:${ROWC[r]};color:#fff;display:flex;align-items:center;justify-content:center;${FP(800,50)}">${i+1}</div>`,'scale',.4,0,'span'),3);
 h+=ab(152,lat?20:22,620,116,`<div style="${lat?FP(800,86):F(800,NAMES[i].length>12?68:78)};line-height:${lat?'116px':1.45};color:${ROWC[r]};white-space:nowrap">${WORDS(NAMES[i],ni)}</div>`,3);
 h+=ab(10,176,760,350,SVG(prop,760,350),3)+MBOX(MEAN[i],mi,o.mout);if(o.more)h+=o.more;
 if(TERMS[i].link)h+=ab(388,718,362,60,G(WT[mi]+.35,`<div style="width:362px;height:60px;border-radius:30px;background:${C.lgrey};color:#4B5563;display:flex;align-items:center;justify-content:center;${F(800,32)}">पेजवर पूर्ण reel ▶</div>`,'fade',.4,0,'span'),3);
 PC(nt[i]-.05,te,h)}
const LBL=(x,y,s,t,col=C.ink,an='middle')=>T(x,y,s,t,col,800,an);
const tag=(w,h,txt,bg,col,fs=36)=>`<rect x="0" y="0" width="${w}" height="${h}" rx="16" fill="${bg}" ${SO}/>${T(w/2,h/2+fs*.36,fs,txt,col)}`;
// 1 MahaRERA number
{const q=from(NT[0]);CARDT(0,`${G(q('महारेरा'),`<image href="${ART_IMG.mr}" x="440" y="36" width="262" height="255"/>`,'soft',.5)}
 ${G(q('नंबर'),`<rect x="100" y="0" width="240" height="346" rx="32" fill="${C.ink}"/><rect x="114" y="26" width="212" height="296" rx="16" fill="#fff"/><rect x="128" y="42" width="184" height="50" rx="25" fill="${C.lgrey}"/><circle cx="156" cy="66" r="11" fill="none" stroke="${C.ink}" stroke-width="5"/><path d="M164 74 l10 10" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`,'soft',.5)}
 ${G(q('नंबर')+.2,`<path d="M190 67 H290" stroke="${C.ink}" stroke-width="10" stroke-linecap="round" fill="none"/>`,'line',.5)}
 ${G(q('प्रोजेक्ट'),`<rect x="128" y="112" width="184" height="190" rx="14" fill="${C.r1l}" stroke="${C.r1}" stroke-width="4"/>${T(220,158,32,'PROJECT',C.r1,800,'middle','P')}`,'soft',.45)}
 ${G(q('नोंदलेला'),`<path d="M148 190 H292 M148 220 H292 M148 250 H240" stroke="#8FA8DD" stroke-width="12" stroke-linecap="round" fill="none"/>`,'wipe',.6)}
 ${G(q('पुरावा'),OK(318,118,38),'scale',.4)}`);pop(q('पुरावा'),.3)}
// 2 carpet area
{const q=from(NT[1]);CARDT(1,`${G(q('कार्पेट'),`<rect x="130" y="10" width="420" height="320" rx="6" fill="#fff" ${SO}/><rect x="162" y="42" width="356" height="256" fill="#fff" stroke="${C.ink}" stroke-width="4"/>
  <rect x="550" y="90" width="150" height="170" fill="#EEF0F3" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8"/>${LBL(625,186,34,'बाल्कनी','#7B8593')}`,'soft',.5)}
 ${G(q('भिंतींच्या'),`<path d="M130 10 H550 V330 H130z M162 42 V298 H518 V42z" fill-rule="evenodd" fill="${C.grey}" ${SO}/>${LBL(118,182,36,'भिंत','#5B6472','end')}`,'fade',.4)}
 ${G(q('आतली'),`<rect x="165" y="45" width="350" height="250" fill="${C.r1l}" stroke="${C.r1}" stroke-width="6"/><path d="M345 45 V150 M165 190 H275" stroke="${C.r1}" stroke-width="7"/>`,'fade',.45)}
 ${G(q('वापरता'),`<rect x="186" y="66" width="84" height="98" rx="8" fill="#fff" ${SO}/><rect x="194" y="74" width="68" height="26" rx="6" fill="${C.sun}" stroke="${C.ink}" stroke-width="3"/><rect x="388" y="66" width="106" height="44" rx="12" fill="${C.r3l}" ${SO}/><circle cx="441" cy="140" r="17" fill="${C.r3l}" ${SO}/>`,'soft',.4)}
 ${G(q('ती जागा'),LBL(345,266,62,'कार्पेट',C.r1),'soft',.35)}`)}
// 3 super built-up
{const q=from(NT[2]),kp=q('किंमत'),kc=q('कार्पेटवर'),blk=(x,y,w,ph,ic,lab)=>G(q(ph),`<rect x="${x}" y="${y}" width="${w}" height="92" rx="12" fill="#EEF0F3" ${SO}/><g transform="translate(${x+18} ${y+20})">${ic}</g>${LBL(x+(w+62)/2,y+61,40,lab)}`,'soft',.4);
 CARDT(2,`${G(q('सुपर'),`<rect x="20" y="16" width="270" height="216" rx="6" fill="${C.grey}" ${SO}/><rect x="40" y="36" width="230" height="176" fill="${C.r1l}" stroke="${C.r1}" stroke-width="5"/>`,'soft',.5)}
 ${G(kc,`<rect x="40" y="36" width="230" height="176" fill="${C.sun}" stroke="${C.ink}" stroke-width="5"/>`,'fade',.35)}${G(q('सुपर'),LBL(155,140,52,'कार्पेट'),'soft',.5)}
 ${G(q('त्यात'),`<path d="M312 124 h40 M332 104 v40" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>`,'fade',.3)}
 ${blk(374,16,180,'जिना',`<path d="M2 50 h14 v-15 h14 v-15 h14 v-16" fill="none" stroke="${C.r1}" stroke-width="7" stroke-linejoin="round"/>`,'जिना')}
 ${blk(568,16,180,'लिफ्ट',`<rect x="4" y="0" width="38" height="52" rx="4" fill="#fff" stroke="${C.r1}" stroke-width="6"/><path d="M23 0 V52" stroke="${C.r1}" stroke-width="5"/>`,'लिफ्ट')}
 ${blk(374,122,374,'लॉबीचा',`<path d="M2 50 V18 L30 2 L58 18 V50z M22 50 V30 h16 V50" fill="#fff" stroke="${C.r1}" stroke-width="6" stroke-linejoin="round"/>`,'लॉबी')}
 ${G(q('वाटा'),`<path d="M376 232 q185 46 370 0" fill="none" stroke="${C.r1}" stroke-width="6" stroke-dasharray="13 9"/>${LBL(561,312,50,'वाटा',C.r1)}`,'soft',.4)}
 ${MV(t=>{const p=span(t,kc-.05,kc+.5);return {x:(1-p)*120,y:(1-p)*16,o:clamp((t-kp)/.3)}},`<g transform="translate(62 242) rotate(-5)"><path d="M0 0 h170 l38 42 l-38 42 h-170z" fill="${C.r1}" ${SO}/><circle cx="176" cy="42" r="9" fill="#fff"/>${T(80,60,52,'₹','#fff',800,'middle','P')}</g>`)}`);pop(kc+.35,.3)}
// 4 CC
{const q=from(NT[3]),bk=q('बांधकाम'),su=q('सुरू'),pv=q('परवानगी');
 CARDT(3,`${G(q('CC'),`<rect x="476" y="90" width="256" height="244" rx="12" fill="${C.paper}" ${SO}/><rect x="476" y="90" width="256" height="74" rx="12" fill="${C.r1}" ${SO}/>${T(604,145,50,'CC','#fff',800,'middle','P')}<path d="M504 204 H690 M504 236 H640" stroke="#CBD2DB" stroke-width="12" stroke-linecap="round"/>`,'soft',.5)}
 ${G(bk,`<path d="M40 336 H440" stroke="${C.ink}" stroke-width="6"/>${BLD(60,190,210,146,2)}<path d="M320 336 V22 H440 M320 22 H130 M320 74 L268 22 M320 74 L372 22" stroke="${C.r3}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="404" y="24" width="34" height="34" fill="${C.r3}" ${SO}/>`,'soft',.5)}
 ${MV(t=>{const p=span(t,su,su+.75);return {y:(1-p)*-62,o:clamp((t-su+.1)/.25)}},`<path d="M165 24 V118" stroke="${C.ink}" stroke-width="5"/>${BLD(60,116,210,74,1,{fill:C.sun})}`)}
 ${G(su,LBL(604,308,52,'सुरू',C.r2),'soft',.35)}${G(pv,OK(708,92,38),'scale',.4)}`);pop(pv,.3)}
// 5 agreement for sale: 10% line
{const q=from(NT[4]),rg=q('रजिस्टर्ड'),sh=q('कराराशिवाय'),bi=q('बिल्डर'),d10=q('दहा'),ln=q('टक्क्यांपेक्षा'),ja=q('जास्त'),no=q('नाही');
 CARDT(4,`${G(rg,`<rect x="248" y="4" width="330" height="140" rx="12" fill="${C.paper}" ${SO}/><rect x="248" y="4" width="330" height="62" rx="12" fill="${C.r2}" ${SO}/>${LBL(413,50,40,'रजिस्टर्ड करार','#fff')}<path d="M276 92 H540 M276 118 H440" stroke="#CBD2DB" stroke-width="11" stroke-linecap="round"/>`,'soft',.5)}
 ${G(sh+.25,NO(578,20,34),'scale',.4)}
 ${G(bi,`<rect x="30" y="196" width="700" height="78" rx="39" fill="${C.lgrey}" ${SO}/>${T(724,330,40,'100%','#7B8593',800,'end','P')}`,'soft',.45)}
 ${MV(t=>{const a=span(t,ja,q('पैसे')+.1),b=span(t,q('शकत'),no+.15);return {o:t>ja?1:0,sx:Math.max(.001,a*(1-b))}},`<rect x="100" y="200" width="0" height="0"/><rect x="100" y="201" width="330" height="68" fill="#F6B4B4"/>`).replace('class="mv"','class="mv" id="ov5"')}
 ${G(d10,`<path d="M100 199 H69 a36 36 0 0 0 0 72 H100z" fill="${C.r2}"/>`,'growX',.45)}${G(d10,T(74,334,48,'10%',C.r2,800,'middle','P'),'soft',.35)}
 <rect x="30" y="196" width="700" height="78" rx="39" fill="none" ${SO} class="an" data-t="${bi}" data-k="fade" data-d=".3" data-o="0"/>
 ${G(ln,`<path d="M100 172 V292" stroke="${C.red}" stroke-width="10" stroke-linecap="round" fill="none"/>`,'fade',.3)}${G(no,NO(180,235,38),'scale',.4)}`);pop(d10,.3);pop(no,.3)}
// 6 stamp duty
{const q=from(NT[5]),st=q('स्टॅम्प'),du=q('ड्युटी'),ka=q('कराराच्या'),ki=q('किमतीवर'),go=q('सरकारचा'),kr=q('कर');
 CARDT(5,`${G(st,`<rect x="40" y="4" width="300" height="336" rx="12" fill="${C.paper}" ${SO}/><rect x="40" y="4" width="300" height="70" rx="12" fill="${C.r2}" ${SO}/><path d="M70 116 H306 M70 146 H250" stroke="#CBD2DB" stroke-width="11" stroke-linecap="round"/>`,'soft',.5)}
 ${G(ka,LBL(190,56,48,'करार','#fff'),'soft',.35)}${G(ki,`<rect x="62" y="176" width="256" height="56" rx="10" fill="${C.sun}" ${SO}/>${T(190,217,38,'₹ किंमत')}`,'soft',.4)}
 ${G(du,`<circle cx="276" cy="284" r="44" fill="none" stroke="${C.r2}" stroke-width="7"/><circle cx="276" cy="284" r="32" fill="none" stroke="${C.r2}" stroke-width="3"/>${T(276,298,40,'₹',C.r2,800,'middle','P')}`,'scale',.4)}
 ${G(go,`<path d="M530 116 h210 l-105 -76z" fill="${C.lgrey}" ${SO}/><rect x="548" y="116" width="174" height="140" fill="#fff" ${SO}/>${[0,1,2].map(k=>`<rect x="${566+k*52}" y="134" width="30" height="104" fill="${C.r2l}" stroke="${C.ink}" stroke-width="4"/>`).join('')}<rect x="534" y="256" width="202" height="18" fill="${C.lgrey}" ${SO}/>${LBL(635,330,48,'सरकार')}`,'soft',.5)}
 ${G(go,`<path d="M362 205 H506 M484 184 l24 21 l-24 21" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,'wipe',.6)}
 ${MV(t=>{const p=span(t,go+.1,kr+.25);return {x:p*140,y:-Math.sin(p*Math.PI)*14,o:clamp((t-go)/.25)}},`<circle cx="364" cy="140" r="42" fill="${C.sun}" ${SO}/>${T(364,156,46,'₹',C.ink,800,'middle','P')}`)}`);sfx(kr+.1,'coin',.28)}
// 7 ready reckoner
{const q=from(NT[6]),re=q('रेडी'),sa=q('सरकारी'),ka=q('करार'),km=q('कमी'),du=q('ड्युटी'),ya=q('याच');
 CARDT(6,`${G(re,`<path d="M40 340 H720" stroke="${C.ink}" stroke-width="6"/><rect x="340" y="66" width="180" height="274" rx="10" fill="#fff" stroke="${C.r2}" stroke-width="5" stroke-dasharray="12 9"/>${LBL(430,48,46,'रेडी रेकनर',C.r2)}`,'soft',.5)}
 ${G(sa,`<rect x="340" y="66" width="180" height="274" rx="10" fill="${C.r2}" ${SO}/>`,'growY',.6)}${G(q('दर'),LBL(430,215,52,'दर','#fff'),'soft',.35)}
 ${MV(t=>({y:-130+130*span(t,km,km+.7),o:clamp((t-ka)/.3)}),LBL(170,182,46,'करार'))}
 <g class="bar7">${MV(t=>({y:0,o:clamp((t-ka)/.3)}),`<rect x="80" y="66" width="180" height="274" rx="10" fill="none"/><rect class="kb" x="80" y="196" width="180" height="144" rx="10" fill="${C.r2l}" ${SO}/>`)}</g>
 ${MV(t=>({y:150*(1-span(t,ya,ya+.6)),o:clamp((t-du)/.3)}),`<path d="M530 104 l44 -44 h166 v88 h-166z" fill="${C.sun}" ${SO}/>${LBL(655,120,48,'ड्युटी')}`)}`);
 const it=ITEMS[ITEMS.length-1];it.draw=(t,lt,o)=>{anim(t,lt,o);const k=o.kb||(o.kb=o.el.querySelector('.kb')),p=span(t,km,km+.7),y=lerp(66,196,p);k.setAttribute('y',y);k.setAttribute('height',340-y)};pop(ya+.4,.3)}
// 8 TDS
{const q=from(NT[7]),fi=q('पन्नास'),mo=q('किंवा'),gh=q('घरावर'),pc=q('एक टक्का'),cu=q('कापायचा'),by=q('खरेदीदारानेच');
 CARDT(7,`${G(fi,`<path d="M20 30 h420 v130 h-420z" fill="${C.r2}" ${SO}/>${T(44,118,68,'₹50 लाख','#fff',800,'start')}`,'soft',.5)}${G(mo+.3,T(352,120,76,'+','#fff',800,'middle','P'),'scale',.35)}
 ${G(gh,`<path d="M596 92 L668 30 L740 92" fill="none" stroke="${C.r3}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M616 84 L668 42 L720 84 V160 H616z" fill="${C.r2l}" ${SO}/><rect x="654" y="112" width="28" height="48" fill="${C.r3}" stroke="${C.ink}" stroke-width="4"/>`,'soft',.4)}
 ${MV(t=>{const p=span(t,cu+.1,cu+.65);return {x:p*30,y:p*150,r:p*5,o:clamp((t-pc)/.3)}},`<rect x="440" y="30" width="126" height="130" fill="${C.sun}" ${SO}/>${T(503,118,64,'1%',C.ink,800,'middle','P')}`)}
 ${MV(t=>{const p=span(t,cu-.15,cu+.45);return {y:(1-p)*60,x:-6,o:clamp((t-cu+.15)/.25)*(1-clamp((t-by-.1)/.3))}},`<g transform="translate(440 316) rotate(-90)"><circle cx="0" cy="-30" r="24" fill="none" stroke="${C.ink}" stroke-width="8"/><circle cx="0" cy="30" r="24" fill="none" stroke="${C.ink}" stroke-width="8"/><path d="M20 -18 L150 14 M20 18 L150 -14" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/></g>`)}
 ${G(by,`<rect x="24" y="222" width="310" height="92" rx="46" fill="${C.ink}"/>${LBL(179,286,52,'खरेदीदार','#fff')}<path d="M336 268 H452" stroke="${C.ink}" stroke-width="8"/>`,'soft',.4)}`);sfx(cu+.1,'click',.35);pop(by,.3)}
// 9 Index II
{const q=from(NT[8]),ix=q('इंडेक्स'),no=q('नोंदणीचा'),ek=q('एका'),sr=q('सारांश'),ma=q('मालकीचा'),na=q('नाही');
 CARDT(8,`${G(ix,`<rect x="230" y="0" width="300" height="346" rx="12" fill="${C.paper}" ${SO}/><rect x="230" y="0" width="300" height="72" rx="12" fill="${C.r3}" ${SO}/>${LBL(380,53,48,'इंडेक्स II','#fff')}`,'soft',.5)}
 ${G(sr,`<rect x="248" y="92" width="264" height="138" rx="10" fill="${C.sun}"/>`,'growX',.45)}
 ${G(no,`<path d="M266 118 H494 M266 148 H440 M266 178 H494 M266 208 H410" stroke="#8E97A3" stroke-width="12" stroke-linecap="round" fill="none"/>`,'wipe',.7)}
 ${G(ek,`<g transform="translate(40 92)">${tag(168,84,'1 पान',C.r3l,C.r3,50)}</g>`,'right',.4)}
 ${G(ma,`<rect x="190" y="252" width="440" height="80" rx="40" fill="${C.red}"/>${LBL(410,309,48,'मालकीचा पुरावा','#fff')}`,'soft',.45)}${G(na,NO(640,256,38),'scale',.4)}`);pop(ek,.3);pop(na,.3)}
// 10 OC
{const q=from(NT[9]),im=q('इमारत'),ra=q('राहायला'),yo=q('योग्य'),da=q('दाखला'),shv=q('शिवाय'),ch=q('चावी'),nk=q('नका');
 CARDT(9,`${G(im,`<path d="M40 340 H340" stroke="${C.ink}" stroke-width="6"/>${BLD(70,10,230,330,5)}`,'soft',.5)}${G(ra,BLD(70,10,230,330,5,{win:C.sun}),'fade',.5)}${G(yo,OK(300,30,38),'scale',.4)}
 ${G(shv,`<circle cx="446" cy="150" r="92" fill="#fff" stroke="${C.grey}" stroke-width="6" stroke-dasharray="12 10"/>${T(446,170,60,'OC',C.grey,800,'middle','P')}`,'fade',.3)}
 ${MV(t=>{const p=E.out(clamp((t-da)/.4)),x=clamp((t-shv)/.3);return {s:1.25-.25*p,o:clamp((t-da)/.2)*(1-x)}},`<circle cx="446" cy="150" r="92" fill="${C.gold}" ${SO}/><circle cx="446" cy="150" r="70" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="8 7"/>${T(446,171,60,'OC',C.ink,800,'middle','P')}`)}
 ${G(ch,KEY(590,236,1),'right',.45)}${G(nk,NO(716,172,34),'scale',.4)}`);pop(da,.35);pop(nk,.3)}
// 11 possession letter
{const q=from(NT[10]),pz=q('पझेशन'),ta=q('ताबा'),di=q('दिल्याचं'),pt=q('पत्र');
 CARDT(10,`${G(pz,`<rect x="50" y="2" width="300" height="340" rx="12" fill="${C.paper}" ${SO}/><rect x="50" y="2" width="300" height="76" rx="12" fill="${C.r3}" ${SO}/><path d="M80 122 H316 M80 154 H260 M80 186 H316 M80 218 H230" stroke="#CBD2DB" stroke-width="12" stroke-linecap="round"/>`,'soft',.5)}
 ${G(ta,LBL(148,58,48,'ताबा','#fff'),'soft',.35)}${G(pt,LBL(258,58,48,'पत्र','#fff'),'soft',.35)}${G(di,`<path d="M90 296 q28 -52 48 -6 t44 -8 t46 4 t48 -8" stroke="${C.r1}" stroke-width="7" fill="none" stroke-linecap="round"/>`,'line',.55)}
 ${G(ta,`<path d="M516 300 q58 -34 120 -18 h70 v64 h-150 q-52 -12 -40 -46z" fill="#F2C9A0" ${SO}/><rect x="692" y="268" width="54" height="80" rx="8" fill="${C.r1}" ${SO}/>`,'soft',.45)}
 ${MV(t=>{const p=span(t,ta+.05,pt+.1);return {x:-150*(1-p),y:-70*(1-p),o:clamp((t-ta)/.25)}},KEY(540,226,1.15))}`);pop(pt,.3)}
// 12 conveyance, then deemed conveyance (same drawing, tag flips)
{const q=from(NT[11]),ja=q('जमीन'),im=q('इमारत'),so=q('सोसायटीच्या'),b=q('बिल्डरने'),na=q('नाही'),dm=q('डीम्ड'),kv=q('कन्व्हेयन्सचा'),mg=q('मार्ग');
 const fl=(t,c)=>{const p=(t-c)/.44;return p<=0||p>=1?1:Math.abs(Math.cos(Math.PI*E.inout(p)))};
 const tg=(show)=>t=>({sx:Math.max(.001,fl(t,so-.05)*fl(t,b-.05)),o:show(t)?clamp((t-ja)/.3):0});const soc=t=>t>=so+.17&&t<b+.17;
 CARDT(11,`${G(ja,`<path d="M10 300 H400 l-34 44 H44z" fill="#C9B48A" ${SO}/>`,'soft',.5)}${G(im,BLD(100,66,210,234,4),'soft',.5)}
 ${MV(tg(t=>!soc(t)),`<g transform="translate(226 14)">${tag(214,82,'बिल्डर',C.lgrey,C.ink,50)}</g>`)}${MV(tg(soc),`<g transform="translate(226 14)">${tag(214,82,'सोसायटी',C.r3,'#fff',50)}</g>`)}
 ${G(na,NO(446,20,34),'scale',.4)}
 ${G(dm,`<path d="M412 326 C500 326 470 236 560 224" stroke="${C.r3}" stroke-width="9" fill="none" stroke-dasharray="16 12" stroke-linecap="round"/>`,'wipe',.8)}
 ${G(dm,`<rect x="500" y="112" width="250" height="150" rx="18" fill="#fff" ${SO}/>${LBL(625,174,46,'डीम्ड',C.r3)}`,'soft',.45)}${G(kv,LBL(625,234,46,'कन्व्हेयन्स',C.r3),'soft',.35)}${G(mg,OK(720,112,34),'scale',.4)}`,
 {mout:b-.12,more:MBOX('बिल्डरने केलं !नाही, तर डीम्ड कन्व्हेयन्सचा मार्ग आहे.',word('बिल्डरने',NT[11]))});pop(so,.4);pop(b,.3);pop(mg,.3)}

// ---------- loops ----------
const QTILE=(t0,out,n)=>ab(190,130,400,440,G(t0,`<div style="position:relative;width:400px;height:420px;box-sizing:border-box;border-radius:44px;background:#fff;border:8px solid ${C.red};text-align:center"><span style="position:absolute;left:30px;top:16px;${FP(800,84)};line-height:1.2;color:${C.red}">${n}</span><span style="${FP(900,320)};line-height:420px;color:${C.red}">?</span></div>`,'scale',.45,out,'span'),4);
{const q=from(Q('पण आठवा')),tx=q('टॅक्सची'),no=q('नोटीस'),bi=q('बिल्डरला'),na=q('नाही'),tu=q('तुम्हाला');
 PC(L1,G2+.1,QTILE(q('आठवा'),tx-.2,8)+ab(20,40,740,640,SVG(`
  ${G(tx,`<rect x="130" y="20" width="480" height="300" rx="18" fill="${C.paper}" ${SO}/><path d="M130 38 L370 196 L610 38" fill="none" ${SO}/>`,'soft',.5)}${G(no,`<rect x="250" y="216" width="240" height="88" rx="16" fill="${C.red}"/>${LBL(370,278,56,'नोटीस','#fff')}`,'scale',.4)}
  ${G(bi,`<path d="M250 336 C240 400 200 400 190 452" fill="none" stroke="${C.grey}" stroke-width="8" stroke-dasharray="14 11"/><rect x="40" y="470" width="300" height="104" rx="52" fill="${C.lgrey}"/>${LBL(190,540,56,'बिल्डर','#5B6472')}`,'soft',.45)}${G(na,NO(330,478,38),'scale',.4)}
  ${G(tu,`<path d="M490 336 C500 400 540 396 550 440 M526 424 L551 450 L570 420" fill="none" stroke="${C.red}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,'wipe',.45)}${G(tu,`<rect x="400" y="470" width="300" height="104" rx="52" fill="${C.red}"/>${LBL(550,540,56,'तुम्हाला','#fff')}`,'soft',.45)}`,740,640)));
 sfx(q('आठवा')+.05,'water_drop',.3);sfx(tx,'paper_rustle',.3);pop(tu,.35);
 const k=word('पण आठवा');CAPS([['पण आठवा शब्द माहित नसेल,',k],['तर टॅक्सची !नोटीस',k+5],['बिल्डरला नाही, !तुम्हाला !येते.',k+8]],G2+.05)}
{const q=from(Q('आणि शेवटचा')),sh=q('शेवटचा'),ch=q('चावी'),ha=q('हातात'),ja=q('जमीन'),bi=q('बिल्डरच्याच');
 PC(L2,nt[8]+.08,QTILE(sh,ch-.2,12)+ab(20,40,740,640,SVG(`
  ${G(ch,BLD(90,60,270,400,5),'soft',.5)}${G(ha,`<path d="M440 330 q70 -44 150 -22 h90 v84 h-190 q-64 -14 -50 -62z" fill="#F2C9A0" ${SO}/><rect x="662" y="292" width="66" height="106" rx="10" fill="${C.r1}" ${SO}/>`,'soft',.45)}
  ${MV(t=>({y:-70*(1-span(t,ch,ha+.35)),o:clamp((t-ch)/.25)}),KEY(490,250,1.25))}
  ${G(ja,`<path d="M20 462 H440 l-40 60 H60z" fill="#C9B48A" ${SO}/>`,'soft',.45)}${G(bi,`<g transform="translate(85 546)"><rect width="290" height="92" rx="18" fill="${C.red}" ${SO}/>${LBL(145,65,58,'बिल्डर','#fff')}</g>`,'soft',.45)}`,740,640)));
 sfx(sh+.05,'water_drop',.3);pop(ch,.3);pop(bi,.35);
 const k=word('आणि शेवटचा');CAPS([['आणि शेवटचा शब्द?',k],['चावी हातात आली, तरी',k+3],['जमीन !बिल्डरच्याच !नावावर',k+7],['राहू शकते!',k+10]],nt[8]+.04)}

// ---------- 30-word PDF, comment, save + follow ----------
{const q=from(Q('असे आणखी')),an=q('आणखी'),at=q('अठरा'),ar=q('अर्थासकट'),pd=q('PDF मध्ये');let cells='';
 for(let k=0;k<30;k++){const x=28+(k%5)*122,y=136+Math.floor(k/5)*82,f=k<12,ln=(c)=>`<path d="M${x+16} ${y+26} H${x+94} M${x+16} ${y+46} H${x+66}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
  cells+=f?`<rect x="${x}" y="${y}" width="112" height="70" rx="12" fill="${ROWC[Math.floor(k/4)]}"/>`+G(ar,ln('#fff'),'wipe',.6):G(an+(k-12)*.035,`<rect x="${x}" y="${y}" width="112" height="70" rx="12" fill="#fff" stroke="${C.r3}" stroke-width="4" stroke-dasharray="10 7"/>`,'fade',.3)+G(ar+.1,ln('#C9BFA6'),'wipe',.6)}
 const mv=[{t:CT-.05,dur:.5,y:961,s:.62}];
 PC(PD,SV+.05,ab(60,30,660,680,SVG(`<rect x="8" y="8" width="644" height="644" rx="20" fill="#fff" ${SO}/><path d="M8 112 V28 a20 20 0 0 1 20 -20 H632 a20 20 0 0 1 20 20 V112z" fill="${C.ink}" ${SO}/>${G(pd,T(150,82,60,'PDF','#fff',800,'middle','P'),'soft',.35)}${G(ar,LBL(430,82,60,'अर्थासकट','#fff'),'soft',.35)}${cells}
  ${G(at,`<circle cx="560" cy="558" r="86" fill="${C.sun}" ${SO}/>${T(560,582,68,'+18',C.ink,900,'middle','P')}`,'scale',.45)}`,660,680)),{moves:mv});
 sfx(PD,'paper_rustle',.35);pop(at,.45);
 const k=word('असे आणखी'),c=word('कमेंटमध्ये');CAPS([['असे आणखी 18 शब्द,',k],['अर्थासकट, एका PDF मध्ये.',k+4],['कमेंटमध्ये "शब्द" लिहा,',c],['PDF तुम्हाला पाठवतो.',c+3],['सेव्ह करा,',c+6],['आणि आमच्या पेजला फॉलो करा!',c+8]],VOEND+.1)}
{const q=from(Q('कमेंटमध्ये')),n0=ITEMS.length,s0=SFX.length,tp=q('शब्द'),po=Q('लिहा')+.12;
 COMMENT_BOX(CT,SV+.05,tp,po,'शब्द',{x:450,y:1318,w:740,col:C.r1});
 const bx=ITEMS[n0];bx.enter='fade';bx.fn=(t,lt)=>({dy:30*(1-E.out(clamp(lt/.5)))}); // calm entrance instead of the bounce
 for(let i=SFX.length-1;i>=s0;i--)if(SFX[i].type==='whoosh')SFX.splice(i,1);
 const p=q('PDF'),s=q('पाठवतो');
 A({t0:p,t1:SV+.05,x:450,y:1500,w:740,z:60,enter:'fade',din:.2,exit:'fade',dout:.2,float:0,cls:'noshadow',draw:anim,html:`<div style="display:flex;align-items:center;gap:18px;justify-content:flex-start"><span class="an" data-t="${p}" data-k="soft" data-d=".45" data-o="0" style="display:flex;align-items:center;gap:20px;background:${C.r1};color:#fff;border-radius:44px;height:88px;padding:0 34px 0 26px;${FP(800,44)}"><svg width="50" height="60" viewBox="0 0 50 60"><path d="M4 4 H32 L46 18 V56 H4z" fill="#fff"/><path d="M13 30 H37 M13 42 H30" stroke="${C.r1}" stroke-width="5" stroke-linecap="round"/></svg>PDF ${G(s,`<svg width="50" height="50" viewBox="-32 -32 64 64" style="display:block">${OK(0,0,27)}</svg>`,'scale',.35,0,'span')}</span></div>`});pop(p,.35)}
{const q=from(Q('सेव्ह')),ka=q('करा'),am=q('आमच्या'),fo=Q('फॉलो')-.02;
 PC(SV,VOEND+.15,ab(270,60,240,330,SVG(`${G(SV,`<path d="M30 10 H210 a16 16 0 0 1 16 16 V310 L120 226 L14 310 V26 a16 16 0 0 1 16 -16z" fill="#fff" stroke="${C.ink}" stroke-width="12" stroke-linejoin="round"/>`,'soft',.45)}${G(ka,`<path d="M30 10 H210 a16 16 0 0 1 16 16 V310 L120 226 L14 310 V26 a16 16 0 0 1 16 -16z" fill="${C.sun}" stroke="${C.ink}" stroke-width="12" stroke-linejoin="round"/>`,'fade',.35)}`,240,330)));pop(ka,.4);
 const n0=ITEMS.length;FOLLOW_FLIP(am,VOEND+.15,fo,{x:450,y:1330,w:740,col:C.r1,fs:48});ITEMS[n0].enter='fade'}

// ---------- end card ----------
A({t0:VOEND,t1:END+1,x:540,y:900,w:800,z:60,enter:'fade',din:.45,float:0,cls:'noshadow',fn:(t,lt)=>({dy:26*(1-E.out(clamp(lt/.6)))}),html:`<div style="width:800px;height:420px;box-sizing:border-box;background:#FBF6EA;border:3px solid ${C.champ};border-radius:40px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 34px rgba(20,33,61,.12)"><img src="${LOGO}" style="height:230px"></div>`});sfx(VOEND+.1,'chime_magic',.3);

// ---------- camera: slow push-in while a group is explained, pull-back at each new group and at the CTA ----------
const ZK=[[0,1],[nt[0],1],[L1,1.025],[G2-.1,1.025],[G2+.9,1],[L2,1.025],[G3-.1,1.025],[G3+.9,1],[PD-.1,1.025],[PD+1,1],[END,1]];
HOOKS.push(t=>{const cam=document.getElementById('cam');cam.style.transformOrigin='450px 1000px';cam.style.transform=`scale(${KF(t,ZK).toFixed(5)})`});
}
