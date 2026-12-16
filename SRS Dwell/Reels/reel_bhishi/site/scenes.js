const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// reel_bhishi · look "भिशीची वही" (look.md). Times from cues.js (Q = start of a script phrase on vo_t.wav).
const K={ink:'#1D2B53',y:'#F2B705',yD:'#C99500',g:'#2F9E44',r:'#E03131',b:'#2F6FDB',pk:'#FDE2E2',gl:'#E3F4E7',yl:'#FFF1C2'};
const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN');
const COINSVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -30 60 60"><circle r="27" fill="${K.y}" stroke="${K.yD}" stroke-width="4"/><circle r="20" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><text y="9" font-size="26" font-weight="800" fill="#7a5a10" text-anchor="middle" font-family="Arial">₹</text></svg>`;
{const im=new Image();im.src='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(COINSVG)));coinImgs.coinA=im}
const PERSON=(c)=>`<svg viewBox="-30 -42 60 84" width="100%"><circle cy="-20" r="16" fill="${c}"/><path d="M-27 40 Q-27 2 0 2 Q27 2 27 40Z" fill="${c}"/></svg>`;
function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=104.3;window.END=END;
BOKEH_ON=()=>0;
const REV=(t,lt,o)=>{if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t])}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*16}px) scale(${.9+.1*E.back(p)})`}};
const H=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'up',din:.45,exit:'fade',dout:.3,float:.25,z:40,sfx:'swoosh',sfxv:.3,draw:REV},o));
const CHIP=(t0,t1,txt)=>H(t0,t1,540,240,1000,`<span class="chipN">${txt}</span>`,{enter:'down',float:0,z:80,sfx:null});
const CAP=(t0,t1,y,html,o={})=>H(t0,t1,540,y,1000,`<div class="cap">${html}</div>`,o);
const DT=(t,d='inline-block')=>`data-t="${L(t)}" style="opacity:0;display:${d}"`;
const WH=t=>{sfx(L(t)-.15,'whoosh',.35);punch(L(t),.03)};
// chrome: logo all reel
A({t0:0,t1:END,x:540,y:112,w:250,cls:'noshadow',enter:'none',din:.01,float:0,z:90,html:`<div style="background:#fff;border-radius:24px;padding:12px 24px;box-shadow:0 6px 18px rgba(29,43,83,.15)"><img src="a/logo.png" style="width:100%;display:block"></div>`});

// ---------- times ----------
const tStamp=Q('तीस टक्के'),tP1=Q('पहिल्या महिन्यात'),tLater=Q('आणि शेवटी'),tWho=Q('भिशीत नक्की'),
 tTw=Q('पण ॲक्च्युअली'),tBachat=Q('बचतही'),tKarj=Q('कर्जही'),tKadhi=Q('तुम्ही कधी'),
 t20=Q('वीस जण'),tPer=Q('प्रत्येकाचे'),t2L=Q('दोन लाख जमा'),
 tGhai=Q('ज्याला घाई'),tBoli=Q('बोली'),t60=Q('साठ हजार'),t140=Q('एक लाख चाळीस'),tCh=Q('चालवणाऱ्याचा'),tBaki=Q('बाकी सगळ्यांमध्ये'),
 tQ1=Q('मग पहिल्या'),tTot2=Q('तोट्यात',Q('की तोट्यात')+.3),tHat=Q('हातात'),tBhar=Q('भरतो'),t30=Q('तीस टक्क्यांहून'),tPL=Q('पर्सनल'),
 tShev=Q('आणि शेवटच्या'),tMil=Q('मिळतात'),t10=Q('दहा टक्के'),tRD=Q('RD'),
 tQ2=Q('मग शेवटी'),t3=Q('तीन धोके'),tR1=Q('एक ओळखीची'),tKay=Q('कायद्याने'),tNov=Q('नोव्हेंबरमध्ये'),tGayab=Q('गायब'),
 tR2=Q('दोन आधी'),tThamb=Q('थांबवले'),tFat=Q('फटका'),tR3=Q('आणि तीन'),tKagad=Q('कागदावर'),
 tIns=Q('म्हणजे भिशी'),tLav=Q('लवकर उचलली'),tUsh=Q('उशिरा'),tLavC=Q('लावायचीच'),tNond=Q('नोंदणीकृत'),tLikh=Q('लिखित'),tReg=Q('रजिस्ट्रारकडे'),
 tCta=Q('तुम्ही भिशी'),tPah=Q('पहिल्यांदा'),tShevC=Q('शेवटी कमेंटमध्ये'),tCom=Q('कमेंटमध्ये'),tPai=Q('आणि पैशाच्या'),tFol=Q('फॉलो');

// ---------- S1 hook (frame 1 = ₹10,000) ----------
const e1=L(tTw);
H(0,e1,540,240,1000,`<span class="chipN">भिशीचा हिशोब</span>`,{enter:'none',float:0,z:80,sfx:null});
H(0,e1,540,560,760,`<div style="background:${K.gl};border:10px solid ${K.g};border-radius:34px;padding:30px 20px 24px;box-shadow:0 18px 40px rgba(47,158,68,.18)"><div style="border:4px dashed ${K.g};border-radius:20px;padding:26px 10px 16px"><div style="font:900 150px/1 P;color:${K.g}">₹10,000</div><div style="font:800 58px/1.3 P;color:${K.ink}">महिन्याला भिशी</div></div></div>`,{enter:'none',din:.01,sfx:null,float:.35});
H(tStamp-.1,e1,540,915,820,`<div style="display:inline-block;border:12px solid ${K.r};border-radius:30px;padding:22px 46px 12px;font:900 118px/1.1 P;color:${K.r};background:rgba(255,255,255,.85)">30% व्याज?</div>`,{enter:'stamp',din:.35,rot:-6,sfx:'stamp',sfxv:.7,float:.1});
shake(L(tStamp)+.25,10);
H(tP1,e1,300,1125,480,`<span class="pl pr">पहिला ↓ तोटा</span>`,{enter:'pop',sfx:'pop',sfxv:.4});
H(tLater,e1,785,1125,480,`<span class="pl pg">शेवटचा ↑ कमाई</span>`,{enter:'pop',sfx:'pop',sfxv:.4});
PART({type:'coins',t0:L(tLater),t1:L(tLater)+1.2,n:14,seed:3,x:785,y:1060,spread:260,vy0:-900,g:2000,size:70,life:1.4});
sfx(L(tLater),'coins',.35);
CAP(tWho,e1,1330,`कोण <span class="g">कमावतो</span>, कोण <span class="r">गमावतो</span>?`);

// ---------- S2 twist: coin बचत | कर्ज ----------
const e2=L(t20);WH(tTw);
CHIP(tTw,e2,'पण ॲक्च्युअली');
H(tTw,e2,540,760,640,`<svg viewBox="-320 -320 640 640" width="100%"><circle r="300" fill="${K.y}"/><circle r="262" fill="none" stroke="#fff" stroke-width="8"/><line x1="0" y1="-280" x2="0" y2="280" stroke="#fff" stroke-width="10"/>
 <g ${DT(tBachat)}><text x="-130" y="30" text-anchor="middle" font-family="P" font-weight="900" font-size="92" fill="${K.g}">बचत</text></g>
 <g ${DT(tKarj)}><text x="130" y="30" text-anchor="middle" font-family="P" font-weight="900" font-size="92" fill="${K.r}">कर्ज</text></g></svg>`,
 {enter:'spin',din:.6,sfx:'whoosh',float:0,fn:(t)=>({ry:Math.sin(clamp((t-L(tKarj))/.8)*Math.PI*2)*25})});
CAP(tKadhi,e2,1240,`कधी <span class="y">उचलता</span>, त्यावर ठरतं`);

// ---------- S3 circle of 20 + pot ----------
const e3=L(tGhai);WH(t20);
CHIP(t20,e3,'20 जण × ₹10,000');
for(let i=0;i<20;i++){const a=-Math.PI/2+2*Math.PI*i/20,x=540+330*Math.cos(a),y=800+330*Math.sin(a);
 H(t20+i*.05,e3,x,y,78,PERSON(K.b),{enter:'pop',din:.35,sfx:i%5?null:'pop',sfxv:.2,float:.4});
 if(i%2===0)PART({type:'stream',t0:L(tPer)+i*.06,t1:L(tPer)+i*.06+.4,n:2,seed:i+5,x,y,tx:540,ty:800,size:54,life:.9});}
sfx(L(tPer)+.3,'coins',.4);
A({t0:L(t20)+.3,t1:e3,x:540,y:800,w:360,cls:'chipw noshadow',enter:'pop',din:.45,float:.2,z:41,exit:'fade',dout:.3,
 html:`<div style="width:360px;height:360px;border-radius:50%;background:${K.y};display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 18px 40px rgba(201,149,0,.35)"><div class="v" style="font:900 74px/1 P;color:${K.ink}">₹0</div><div style="font:700 34px/1.4 P;color:${K.ink}">दर महिन्याला</div></div>`,
 draw:(t,lt,o)=>{const v=lerp(0,200000,E.out(clamp((t-L(tPer))/(L(t2L)-L(tPer)+.3))));const h=v>=199999?'₹2 लाख':inr(v);if(o.lv!==h){o.el.querySelector('.v').textContent=h;o.lv=h}}});
CAP(t2L,e3,1330,`दर महिन्याला <span class="y">₹2 लाख</span> जमा`);
punch(L(t2L)+.1,.04);

// ---------- S4 bid ----------
const e4=L(tQ1);WH(tGhai);
CHIP(tGhai,e4,'बोली');
H(tGhai,e4,470,450,800,`<div style="background:${K.ink};color:#fff;border-radius:26px;padding:30px 0 22px;font:900 64px/1 P">पॉट ₹2,00,000</div>`,{enter:'down'});
A({t0:L(tBoli)-.2,t1:e4,x:965,y:330,w:170,cls:'noshadow',enter:'drop',din:.5,float:0,z:60,exit:'fade',dout:.3,
 html:`<svg viewBox="-100 -100 200 220" width="100%"><g transform="rotate(-30)"><rect x="-12" y="-10" width="24" height="170" rx="10" fill="#8B5A2B"/><rect x="-70" y="-60" width="140" height="64" rx="16" fill="#A86B35"/><rect x="-70" y="-38" width="140" height="10" fill="#7a4a1f"/></g></svg>`,
 fn:t=>{const d=t-(L(tBoli)+.35);return {r:d>0&&d<.35?-Math.sin(d/.35*Math.PI)*28:0}}});
sfx(L(tBoli)+.45,'stamp',.6);punch(L(tBoli)+.45,.05);
H(t60,e4,860,650,320,`<div style="background:${K.r};color:#fff;border-radius:24px;padding:34px 0 26px;font:900 54px/1 P">₹60,000</div><div style="font:800 40px/1.6 P;color:${K.r}">सोडतो</div>`,{enter:'right',sfx:'whoosh',float:.15});
H(t140,e4,370,640,580,`<div style="background:${K.g};color:#fff;border-radius:24px;padding:34px 0 26px;font:900 58px/1 P">घेतो ₹1,40,000</div>`,{enter:'left',sfx:'whoosh',float:.15});
H(tCh,e4,300,1000,470,`<div style="background:${K.yl};border:6px solid ${K.y};border-radius:24px;padding:24px 10px 18px;font:800 44px/1.3 P;color:${K.ink}">चालवणाऱ्याचा<br>हिस्सा ₹10,000</div>`,{enter:'pop',sfx:'pop',sfxv:.4});
for(let i=0;i<20;i++)H(tBaki+i*.04,e4,640+(i%5)*72,900+Math.floor(i/5)*72,62,COINSVG.replace('<svg','<svg width="100%"'),{enter:'pop',din:.3,sfx:i%4?null:'pop',sfxv:.2,float:.5});
sfx(L(tBaki)+.2,'coins',.4);
H(tBaki,e4,785,1220,520,`<div style="font:800 42px/1.3 P;color:${K.ink}">बाकी <span class="y">20 जणांत</span> वाटले</div>`,{float:0});
CAP(tGhai,e4,1380,`ज्याला <span class="r">घाई</span>, तो बोली लावतो`,{dy:0});

// ---------- S5 question 1 ----------
const QCARD=(t0,t1,txt,ans)=>{WH(t0);CHIP(t0,t1,'प्रश्न');
 H(t0,t1,540,740,440,`<div style="width:440px;height:440px;border-radius:50%;background:${K.yl};display:flex;align-items:center;justify-content:center;font:900 300px/1 P;color:${K.y}">?</div>`,{enter:'zoom',sfx:'pop',fn:(t,lt)=>({r:Math.sin(lt*3)*4})});
 CAP(t0,t1,1180,txt);if(ans)ans();};
QCARD(tQ1,L(tHat)-.1,`पहिला उचलणारा: <span class="g">फायदा</span> की <span class="r">तोटा</span>?`,()=>{
 H(tTot2-.05,L(tHat)-.1,540,740,560,`<div style="display:inline-block;border:12px solid ${K.r};border-radius:28px;padding:20px 40px 10px;font:900 110px/1.1 P;color:${K.r};background:#fff">तोटा</div>`,{enter:'stamp',din:.3,rot:-8,sfx:'stamp',sfxv:.7,z:60})});

// ---------- S6 first (A top) vs last (B bottom), same size ----------
const e6=L(tQ2);WH(tHat);
CHIP(tHat,e6,'उदाहरण · 20 महिने');
const ROW=(t,txt)=>`<div ${DT(t,'block')}>${txt}</div>`;
const CARD=(t0,y,col,bg,title,rows)=>H(t0,e6,540,y,940,`<div class="card" style="border:8px solid ${col};height:420px;box-sizing:border-box;padding:30px 44px;text-align:left">
 <div style="font:900 50px/1.2 P;color:${col}">${title}</div><div style="font:800 52px/1.5 P;color:${K.ink};margin-top:12px">${rows}</div></div>`,{enter:'up',float:.12});
CARD(tHat,610,K.r,K.pk,'पहिला · महिना 1',
 ROW(tHat,'घेतो <b>₹1,40,000</b>')+ROW(tBhar,'भरतो <span class="r">~₹1,76,250</span>')+
 `<div style="display:flex;align-items:center;gap:16px;margin-top:10px"><span ${DT(t30)}><span class="pl pr" style="font-size:50px">वर्षाला 30%+ व्याज</span></span><span ${DT(tPL)}><span style="display:inline-block;background:${K.pk};color:${K.r};font:800 30px/1.25 P;padding:12px 20px 8px;border-radius:18px">बहुतेक पर्सनल<br>लोनपेक्षा महाग</span></span></div>`);
CARD(tShev,1100,K.g,K.gl,'शेवटचा · महिना 20',
 ROW(tMil,'मिळतात <span class="g">₹1,90,000</span>')+`<div style="display:flex;align-items:center;gap:16px;margin-top:10px"><span ${DT(t10)}><span class="pl pg" style="font-size:50px">वर्षाला ~10%</span></span><span ${DT(tRD)}><span style="display:inline-block;background:${K.gl};color:${K.g};font:800 34px/1.25 P;padding:14px 22px 10px;border-radius:18px">RD पेक्षा जास्त</span></span></div>`);
sfx(L(tPL),'pop',.35);sfx(L(tRD),'pop',.35);
H(tHat,e6,540,1440,980,`<div class="foot">* उदाहरण: बोली 30% पासून 5% पर्यंत, चालवणाऱ्याचा हिस्सा 5%</div>`,{enter:'fade',sfx:null,float:0});
sfx(L(t30)-.05,'stamp',.45);punch(L(t30),.04);sfx(L(t10),'chime_rise',.35);

// ---------- S7 question 2 ----------
QCARD(tQ2,L(t3)-.1,`शेवटी उचलणं = फायदाच? <span class="r">धोका</span> काय?`);

// ---------- S8 three risks ----------
const e8=L(tIns);WH(t3);
CHIP(t3,e8,'3 धोके');
const NUM=(t,y,n,txt)=>H(t,e8,540,y,960,`<div style="display:flex;align-items:center;gap:26px;text-align:left"><div style="flex:none;width:92px;height:92px;border-radius:50%;background:${K.r};color:#fff;font:900 56px/96px P;text-align:center">${n}</div><div style="font:800 50px/1.2 P;color:${K.ink}">${txt}</div></div>`,{enter:'left',sfx:'pop',sfxv:.45,float:.1});
NUM(tR1,370,1,'नोंदणी नसलेली भिशी');
H(tKay,e8,600,470,820,`<span class="tagU" style="font-size:32px">कायद्याने सरकारची परवानगी · Chit Funds Act 1982</span>`,{enter:'fade',float:0});
H(tNov,e8,600,665,820,`<div style="background:#FAF7F0;border:4px solid #B9AE96;border-radius:16px;padding:24px 34px;text-align:left;box-shadow:0 10px 24px rgba(0,0,0,.1)">
 <div style="font:800 34px/1.3 P;color:${K.r}">बातमी · चेंबूर · नोव्हें 2026</div><div style="font:800 46px/1.4 P;color:${K.ink}">15 जण · ₹48.69 लाख</div><div style="font:700 36px/1.4 P;color:${K.ink}">ऑफिस बंद · FIR (तक्रार)</div></div>`,{enter:'flipx',sfx:'paper_rustle',sfxv:.5,float:.15});
H(tGayab,e8,900,690,260,`<div style="display:inline-block;border:8px solid ${K.r};border-radius:18px;padding:10px 20px 4px;font:900 58px/1.1 P;color:${K.r};background:#fff">गायब</div>`,{enter:'stamp',din:.3,rot:10,sfx:'stamp',sfxv:.6,z:60,float:0});
NUM(tR2,900,2,'हप्ते थांबले → शेवटच्याला फटका');
for(let i=0;i<7;i++){const last=i===6,brk=i===3;
 A({t0:L(tR2)+.2+i*.06,t1:e8,x:200+i*115,y:1020,w:76,cls:'noshadow',enter:'pop',din:.3,float:.2,z:41,exit:'fade',dout:.3,
  html:`<div class="dot" style="width:76px;height:76px;border-radius:50%;box-sizing:border-box"></div>`,
  draw:(t,lt,o)=>{const d=o.el.querySelector('.dot');let bg=last?K.g:K.b,bd='none';if(brk&&t>L(tThamb)){bg='#fff';bd=`5px dashed ${K.r}`}if(last&&t>L(tFat)){bg=K.r}
   d.style.background=bg;d.style.border=bd},fn:last?(t=>{const k=t-L(tFat);return k>0&&k<.5?{dx:Math.sin(k*60)*10*(1-k*2)}:null}):null});}
sfx(L(tThamb),'pop',.4);sfx(L(tFat),'impact_bass',.45);
NUM(tR3,1170,3,'सगळं रोखीत, कागद नाही');
H(tKagad,e8,420,1310,220,`<div style="background:${K.gl};border:5px solid ${K.g};border-radius:12px;font:900 64px/100px P;color:${K.g}">₹</div>`,{enter:'pop',sfx:'pop',sfxv:.3});
H(tKagad+.25,e8,660,1310,130,`<svg viewBox="0 0 70 80" width="100%"><rect x="2" y="2" width="66" height="76" rx="4" fill="#fff" stroke="#9AA5B1" stroke-width="3"/><path d="M12 14 L58 66 M58 14 L12 66" stroke="${K.r}" stroke-width="7"/></svg>`,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.4});

// ---------- S9 insight ----------
const e9=L(tCta);WH(tIns);
CHIP(tIns,e9,'भिशी ही जादू नाही');
CAP(tIns,L(tLav)-.05,760,`भिशी ही <span class="r">जादू</span> नाही`,{enter:'zoom'});
H(tLav,e9,295,480,450,`<div style="background:${K.pk};border-radius:28px;padding:30px 10px 22px;font:900 50px/1.3 P;color:${K.r}">लवकर =<br>महाग कर्ज</div>`,{enter:'left'});
H(tUsh,e9,785,480,450,`<div style="background:${K.yl};border-radius:28px;padding:30px 10px 22px;font:900 50px/1.3 P;color:#9A6B00">उशिरा =<br>धोक्याची बचत</div>`,{enter:'right'});
H(tLavC,e9,540,840,420,`<div style="background:#fff;border:5px solid #9AA5B1;border-radius:14px;height:330px;padding:40px 40px;box-sizing:border-box">${[0,1,2,3,4].map(i=>`<div style="height:16px;border-radius:8px;background:#D5DAE1;margin:0 0 30px;width:${i%2?70:100}%"></div>`).join('')}</div>`,{enter:'up',sfx:'paper_rustle',sfxv:.5});
H(tNond,e9,640,930,300,`<div style="display:inline-block;border:9px solid ${K.g};border-radius:50%;width:240px;height:240px;box-sizing:border-box;font:900 40px/222px P;color:${K.g};background:rgba(255,255,255,.85)">नोंदणीकृत</div>`,{enter:'stamp',din:.35,rot:-14,sfx:'stamp',sfxv:.7,z:55,float:0});
punch(L(tNond)+.3,.05);
H(tLikh,e9,540,1150,800,`<span class="pl pg" style="font-size:44px">✓ लिखित करार</span>`,{enter:'pop',sfx:'pop',sfxv:.4});
H(tReg,e9,540,1265,860,`<span class="pl pg" style="font-size:44px">✓ सरकारी रजिस्ट्रारकडे नोंद</span>`,{enter:'pop',sfx:'pop',sfxv:.4});
H(tReg,e9,540,1380,980,`<div class="foot">foreman कमिशन कमाल 7% (Chit Funds Act, 2019 सुधारणा)</div>`,{enter:'fade',sfx:null,float:0});

// ---------- S10 CTA ----------
WH(tCta);
CHIP(tCta,END,'तुमचा अनुभव?');
CAP(tCta,END,600,`तुम्ही भिशी <span class="y">पहिल्यांदा</span> उचलली,<br>की <span class="g">शेवटी</span>?`);
COMMENT_BOX(L(tCom)-.3,END,L(tCom),L(tCom)+1.3,'पहिली / शेवटी?',{x:480,y:1000,col:K.ink});
FOLLOW_FLIP(L(tPai),END,L(tFol)+.15,{y:1260,col:K.b});
H(tCta,END,540,1440,980,`<div class="foot">* उदाहरण · आर्थिक सल्ला नाही · माहिती 16 डिसें 2026</div>`,{enter:'fade',sfx:null,float:0});
}
