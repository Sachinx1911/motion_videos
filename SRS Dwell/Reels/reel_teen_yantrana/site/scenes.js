const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - किल्लीमागच्या तीन यंत्रणा (सिडको, महानगरपालिका, महारेरा). DOCUMENTARY look: new paper colour = new idea, line drawings
// that draw themselves, one hero word/number per beat. Every item lands on its spoken word (L = cue - 0.12). Voice 103.2 s.
ICONS.plan=[['M30 30 H170 V170 H30 Z','#F5F1E4'],['M30 100 H96 M96 30 V66 M96 100 V170 M96 100 H170 M132 100 V170',null],['M96 66 A34 34 0 0 1 130 100',null]];
ICONS.crane=[['M70 176 V36 M40 36 H180',null],['M150 36 V90',null],['M136 90 H164 V114 H136 Z','#E6CF8F'],['M30 176 H190',null],['M104 176 V132 H178 V176 Z','#D9DEEA']];
// generic line sketch: every shape draws itself (s.t = absolute start, else one after another), fill fades in, s.dash turns dashed when done
function SKETCH(t0,t1,x,y,w,vw,vh,shapes,o={}){const ink=o.ink||docInk(t0);
  return DA(Object.assign({t0,t1,x,y,w,z:25,html:`<svg viewBox="0 0 ${vw} ${vh}" width="${w}" height="${w*vh/vw}" style="overflow:visible;display:block">${shapes.map(s=>(s.f?`<path class="fl" d="${s.d}" fill="${s.f}" opacity="0"/>`:'')+`<path class="st" d="${s.d}" pathLength="1" fill="none" stroke="${s.c||ink}" stroke-width="${s.w||4}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('')}</svg>`,
   draw:(t,lt,oo)=>{const st=oo.el.querySelectorAll('.st'),fl=oo.el.querySelectorAll('.fl');let k=0;
     shapes.forEach((s,i)=>{const a=s.t!==undefined?s.t-t0:i*(o.gap??.15),p=E.inout(clamp((lt-a)/(s.dur||.5))),e=st[i];
       if(s.dash&&p>=1){e.style.strokeDasharray=s.dash;e.style.strokeDashoffset=0}else{e.style.strokeDasharray=1;e.style.strokeDashoffset=1-p}
       if(s.f){fl[k++].setAttribute('opacity',clamp((lt-a-.3)/.3))}})}},o))}
// three chain links = the three agencies. lit = {index: time it lights up}
function CHAINS(t0,t1,y,w,lit={},o={}){const ink=o.ink||docInk(t0),R=(x,yy,ww,h)=>{const r=h/2;return `M${x+r} ${yy} H${x+ww-r} A${r} ${r} 0 0 1 ${x+ww-r} ${yy+h} H${x+r} A${r} ${r} 0 0 1 ${x+r} ${yy} Z`};
  return DA(Object.assign({t0,t1,x:540,y,w,z:26,html:`<svg viewBox="0 0 540 160" width="${w}" height="${w*160/540}" style="overflow:visible;display:block">${[0,1,2].map(i=>`<path class="lf" d="${R(14+i*156,24,200,112)}" fill="${DOC.gold}" opacity="0"/><path class="lk" d="${R(14+i*156,24,200,112)}" pathLength="1" fill="none" stroke="${ink}" stroke-width="15" stroke-dasharray="1" stroke-dashoffset="1"/><path d="${R(58+i*156,58,112,44)}" fill="none" stroke="${ink}" stroke-width="5" opacity=".35"/>`).join('')}</svg>`,
   draw:(t,lt,oo)=>{oo.el.querySelectorAll('.lk').forEach((p,i)=>{p.style.strokeDashoffset=o.drawn?0:1-E.inout(clamp((lt-i*.2)/.45));const on=lit[i]!==undefined?clamp((t-lit[i])/.3):0;p.style.stroke=on>.5?'#B8862F':ink;oo.el.querySelectorAll('.lf')[i].setAttribute('opacity',on*.9)})}},o))}
// red strike line that draws across something
const STRIKE=(t0,t1,x,y,w)=>SKETCH(t0,t1,x,y,w,200,40,[{d:'M4 30 L196 10',c:DOC.red,w:9,dur:.3}],{z:40,din:.01});

const WHITE='#F6F5F1';
function buildScenes(){
const END=103.6;window.END=END;BOKEH_ON=()=>0;
const L=t=>t-.12;
const S=[0,4.58,8.30,15.08,18.22,24.95,28.40,34.98,38.98,45.70,52.70,61.06,66.70,69.82,77.28,82.28,86.52,95.64,99.30,END];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.03*p})`});
for(let i=1;i<S.length-1;i++)sfx(S[i]-.12,'whoosh',.35);
const CHIP=(t0,t1,txt,y=1440)=>DA({t0,t1,x:540,y,w:900,z:30,cls:'chipw noshadow',enter:'fade',din:.3,html:`<div style="font:600 26px/1.4 P;color:${docInk(t0)===DOC.ink?'#7d776b':'#9aa3b8'}">${txt}</div>`});
const WORD=(t0,t1,y,txt,o={})=>DA(Object.assign({t0,t1,x:540,y,w:1000,cls:'chipw noshadow',z:32,enter:'up',din:.3,html:`<div style="font:800 ${o.fs||120}px/1.15 P;color:${o.col||docInk(t0)}">${txt}</div>`},o));
const LINEW=(t0,t1,y,txt,o={})=>DA(Object.assign({t0,t1,x:540,y,w:900,cls:'chipw noshadow',z:30,enter:'up',din:.3,sfx:'pop',sfxv:.35,html:`<div style="font:700 ${o.fs||46}px/1.3 P;color:${o.col||docInk(t0)}">${txt}</div>`},o));
DOCLOGO(S[18]);
DA({t0:-.2,t1:S[18],x:840,y:300,w:300,z:600,cls:'chipw noshadow',din:.01,html:`<div class="c" style="text-align:right;font:600 21px/1 P">कायदेशीर सल्ला नाही</div>`,draw:(t,lt,oo)=>{oo.el.querySelector('.c').style.color=docInk(t)===DOC.ink?'#8C867A':'#8f98ad'}});

// ============ 0 · HOOK (navy): booking -> money -> key. Who is behind the key? ============
PAPER(-.2,S[1],DOC.navy);
// headline follows the voice: booked -> paid -> key. Starts mid-zoom so frame 1 already moves
{const H=h=>`<div style="font:800 92px/1.15 P;color:#fff;white-space:nowrap">${h}</div>`;
DA({t0:-.15,t1:S[1],x:540,y:480,w:1000,cls:'chipw noshadow',z:30,enter:'zoom',din:.35,html:'',
  texts:[[-.15,H(`फ्लॅट <span style="color:${DOC.gold}">बुक</span> केला`)],[L(1.26),H(`पूर्ण <span style="color:${DOC.gold}">पैसे</span> भरले`)],[L(3.54),H(`<span style="color:${DOC.gold}">किल्ली</span> हातात!`)]]});}
punch(.02,.06);sfx(0,'whoosh',.45);punch(L(1.26),.04);punch(L(3.54),.05);
ICON(-.45,S[1],270,760,180,'doc',{dur:.45});SUB(-.1,S[1],900,'बुकिंग',{x:270,w:300,fs:34,col:'#cfd6e6'});
DA({t0:L(.58),t1:S[1],x:300,y:700,w:220,z:40,cls:'chipw noshadow',enter:'stamp',din:.2,sfx:'stamp',sfxv:.45,html:`<span style="display:inline-block;font:800 34px/1 P;color:${DOC.red};border:4px solid ${DOC.red};border-radius:8px;padding:10px 14px 6px;background:rgba(255,255,255,.9);transform:rotate(-10deg)">BOOKED ✓</span>`});
const ARW=(t0,x)=>SKETCH(t0,S[1],x,760,80,80,40,[{d:'M2 20 H74 M58 6 L76 20 L58 34',c:'#cfd6e6',w:5,dur:.3}],{din:.01,z:24});
ARW(L(1.26)-.1,405);ARW(L(3.54)-.25,665);
ICON(L(3.54),S[1],790,760,180,'key',{dur:.35,fn:(t,lt)=>({r:22*Math.sin(lt*7)*Math.exp(-lt*2.2),s:1+.12*Math.exp(-lt*5)})});sfx(L(3.54),'pop',.45);SUB(L(3.54)+.2,S[1],900,'किल्ली',{x:790,w:300,fs:34,col:'#cfd6e6'});
SKETCH(L(3.94),S[1],790,760,260,260,260,[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4,c=Math.cos(a),n=Math.sin(a);return {d:`M${130+c*100} ${130+n*100} L${130+c*125} ${130+n*125}`,c:DOC.gold,w:6,dur:.2,t:L(3.94)}}),{din:.01,z:23,fn:(t,lt)=>({o:1-clamp((lt-.5)/.4)})});
// cash bundles drop one on top of another on "पूर्ण पैसे भरता"
{const NB=5,TB=L(1.26),G=.16,BH=34;
DA({t0:TB,t1:S[1],x:540,y:760,w:220,z:26,din:.01,html:`<div style="position:relative;height:200px">${Array.from({length:NB},(_,i)=>`<div class="bn" style="position:absolute;left:${[14,4,20,8,16][i]}px;bottom:${i*BH}px;width:186px;height:${BH-4}px;border:3px solid #F3F0E6;border-radius:5px;background:#5C8A63;opacity:0;box-sizing:border-box"><i style="position:absolute;left:78px;top:-3px;bottom:-3px;width:26px;background:${DOC.gold};border:2px solid #F3F0E6;box-sizing:border-box"></i></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.bn').forEach((b,i)=>{const p=clamp((lt-i*G)/.28);b.style.opacity=p>0?1:0;b.style.transform=`translateY(${-(1-E.bounce(p))*320}px) rotate(${(1-p)*(i%2?8:-8)}deg)`})}});
for(let i=0;i<NB;i++)sfx(TB+i*G+.2,'thud',.25);
SUB(L(1.70)+.4,S[1],900,'पूर्ण पैसे',{x:540,w:300,fs:34,col:'#cfd6e6'});}

// ============ 1 · just builder <-> you? (ivory) ============
PAPER(S[1],S[2],DOC.ivory);
TAG(L(5.40),S[2],540,520,'फक्त?',{col:DOC.red,fs:56});sfx(L(5.40),'ticks',.35);
ICON(L(5.62),S[2],290,820,230,'building',{dur:.4});SUB(L(5.62)+.2,S[2],1000,'बिल्डर',{x:290,w:300,fs:42});
DA({t0:L(6.40),t1:S[2],x:790,y:820,w:210,z:26,enter:'pop',din:.3,sfx:'pop',sfxv:.4,html:`<div style="width:210px;height:210px;border-radius:50%;border:5px solid ${DOC.ink};background:#F5F1E4;display:flex;align-items:center;justify-content:center;font:800 46px/1 P;color:${DOC.ink}">तुम्ही</div>`});
SKETCH(L(7.02),S[2],540,820,240,240,40,[{d:'M6 20 H234',dur:.35}],{din:.01});SUB(L(7.02)+.1,S[2],760,'व्यवहार',{fs:32,w:300});
STRIKE(L(7.60),S[2],540,520,300);sfx(L(7.60),'swoosh',.5);

// ============ 2 · but actually: three agencies, like a chain (navy) ============
PAPER(S[2],S[3],DOC.navy);
ICON(L(8.78),L(11.04),540,760,300,'building',{dur:.45});
SUB(L(9.88),L(11.04),990,'तुमच्यापर्यंत येण्याआधी',{fs:44,col:'#cfd6e6'});
LABEL(L(11.04),S[3],480,'पडद्यामागे',{col:'#fff',ul:DOC.red});sfx(L(11.04),'pop',.35);
BIGNUM(L(11.94),S[3],770,'3',{sans:true,fs:300,col:DOC.gold,enter:'zoom',din:.28});sfx(L(11.94),'impact',.5);punch(L(11.94),.06);
SUB(L(12.38),S[3],1000,'सरकारी यंत्रणा',{fs:54,col:'#fff'});
CHAINS(L(13.68),S[3],1230,560);sfx(L(13.68),'ticks',.4);

// ============ 3 · promise: one flat's journey in 4 steps (tan) ============
PAPER(S[3],S[4],WHITE);
LABEL(L(15.08),S[4],500,'एका फ्लॅटचा प्रवास');
{const ST=['Land','CC','RERA','OC'],T0=L(15.6);
DA({t0:T0,t1:S[4],x:540,y:820,w:760,z:26,enter:'fade',din:.15,html:`<div style="position:relative;height:200px"><i class="ln" style="position:absolute;left:40px;right:40px;top:40px;height:5px;background:${DOC.ink};transform:scaleX(0);transform-origin:0 50%"></i>${ST.map((s,i)=>`<div class="st" style="position:absolute;left:${i*226.7}px;top:0;width:80px;text-align:center;opacity:0"><div style="width:80px;height:80px;border-radius:50%;background:${DOC.ink};color:#fff;font:800 40px/80px P">${i+1}</div><div style="position:absolute;left:-60px;right:-60px;top:100px;font:700 32px/1.25 P;color:${DOC.ink}">${s}</div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.ln').style.transform=`scaleX(${E.inout(clamp((lt-.1)/1.2))})`;oo.el.querySelectorAll('.st').forEach((e,i)=>{const p=clamp((t-L(16.36)-i*.35)/.25);e.style.opacity=p;e.style.transform=`scale(${E.back(p)})`})}});
[0,1,2,3].forEach(i=>sfx(L(16.36)+i*.35,'pop',.35));}
SUB(L(17.22),S[4],1120,'ही चेन समजून घेऊया',{fs:44});

// ============ 4 · step 1: the land (ivory) ============
PAPER(S[4],S[5],DOC.blue);
LABEL(L(19.22),S[5],460,'1 · जमीन');
// front view: road at the bottom, buildings on both sides, the empty plot between them (red dashed)
SKETCH(L(19.22),S[5],540,790,640,700,460,[
  {d:'M0 360 H700 V440 H0 Z',w:4,f:'#D8D3C4'},{d:'M20 400 H680',w:5,dash:'.03 .025'},
  {d:'M20 360 V100 H190 V360',w:4,f:'#F5F1E4'},{d:'M50 130 H80 V160 H50 Z M130 130 H160 V160 H130 Z M50 200 H80 V230 H50 Z M130 200 H160 V230 H130 Z M50 270 H80 V300 H50 Z M130 270 H160 V300 H130 Z',w:3,f:'#D9DEEA'},
  {d:'M520 360 V170 H680 V360',w:4,f:'#F5F1E4'},{d:'M550 200 H580 V230 H550 Z M620 200 H650 V230 H620 Z M550 270 H580 V300 H550 Z M620 270 H650 V300 H620 Z',w:3,f:'#D9DEEA'},
  {d:'M215 360 L495 360 L470 296 L240 296 Z',c:DOC.red,w:7,f:'rgba(200,50,60,.12)',dash:'.035 .022',t:L(19.22)+1.0,dur:.6},
  {d:'M355 296 V236 M318 236 H392 V204 H318 Z',w:4,f:'#FFFFFF',t:L(19.22)+1.4,dur:.4}],{gap:.12});
DA({t0:L(19.22)+1.6,t1:S[5],x:544,y:781,w:120,z:27,cls:'chipw noshadow',enter:'fade',din:.2,html:`<div style="font:800 20px/1 P;color:${DOC.ink};letter-spacing:.12em">PLOT</div>`});
SUB(L(19.22)+.6,S[5],1030,'रस्ता',{x:200,w:200,fs:28,col:'#8C867A'});
sfx(L(19.22)+1.0,'ticks',.4);
TAG(L(20.92),S[5],370,1110,'मालकी कोणाची?',{col:DOC.bl,fs:44,rot:-4});sfx(L(20.92),'pop',.4);
TAG(L(22.32),S[5],640,1260,'कोणतं बांधकाम?',{col:DOC.bl,fs:44,rot:5});sfx(L(22.32),'pop',.4);
SUB(L(24.10),S[5],1420,'हे आधी ठरतं',{fs:40});

// ============ 5 · CIDCO's big role in Navi Mumbai (tan) ============
PAPER(S[5],S[6],WHITE);
SUB(L(25.14),S[6],520,'नवी मुंबईत · अनेक भागांत',{fs:42});
DA({t0:L(26.66),t1:S[6],x:540,y:720,w:170,z:30,enter:'pop',din:.3,html:`<img src="a/logo_cidco.png" style="width:100%;display:block">`});
WORD(L(26.66)+.15,S[6],990,'सिडको',{fs:150,col:DOC.bl,enter:'zoom',din:.28});sfx(L(26.66),'impact',.45);punch(L(26.66),.05);
SUB(L(27.26),S[6],1150,'मोठी भूमिका',{fs:46});
CHAINS(L(25.14),S[6],1320,420,{0:L(27.62)},{drawn:true});sfx(L(27.62),'pop',.4);

// ============ 6 · step 2: plan by the architect, approved (pale blue) ============
PAPER(S[6],S[7],DOC.blue);
LABEL(L(28.40),S[7],460,'2 · आराखडा',{col:'#2B2E6B'});
ICON(L(29.04),S[7],540,830,420,'plan',{ink:'#2B2E6B',dur:.5});sfx(L(29.04),'ticks',.35);
SUB(L(29.60),S[7],1120,'आर्किटेक्ट बनवतो',{col:'#2B2E6B',fs:40});
SUB(L(31.96),S[7],1210,'प्राधिकरणाकडे मंजुरीला',{col:'#2B2E6B',fs:40});
DA({t0:L(33.44),t1:S[7],x:650,y:930,w:340,z:40,cls:'chipw noshadow',enter:'stamp',din:.22,sfx:'stamp',sfxv:.5,html:`<span style="display:inline-block;font:800 64px/1 P;color:${DOC.red};border:6px solid ${DOC.red};border-radius:14px;padding:18px 26px 12px;background:rgba(255,255,255,.85);transform:rotate(-7deg)">मंजूर ✓</span>`});

// ============ 7 · CC = permission to start building (ivory) ============
PAPER(S[7],S[8],DOC.ivory);
BIGNUM(L(34.98),S[8],620,'CC',{col:DOC.bl,fs:230});sfx(L(34.98),'thud',.45);punch(L(34.98),.05);
SUB(L(35.56),S[8],790,'Commencement Certificate',{fs:32});
ICON(L(36.98),S[8],540,1060,300,'crane',{dur:.45});sfx(L(36.98),'pop',.4);
LABEL(L(37.74),S[8],1320,'बांधकाम सुरू करण्याची परवानगी',{fs:38});

// ============ 8 · step 3: before selling -> MahaRERA (navy) ============
PAPER(S[8],S[9],DOC.navy);
LABEL(L(38.98),S[9],460,'3 · विक्रीआधी',{col:'#fff',ul:DOC.gold});
ICON(L(39.44),L(42.10),540,800,260,'house',{dur:.4});TAG(L(39.84),L(42.10),770,620,'विक्री',{col:DOC.red,fs:44});
DA({t0:L(42.10),t1:S[9],x:540,y:640,w:150,z:30,enter:'pop',din:.3,html:`<img src="a/logo_maharera.png" style="width:100%;display:block">`});
WORD(L(42.10)+.12,S[9],840,'MahaRERA',{fs:150,col:DOC.gold,enter:'zoom',din:.28});sfx(L(42.10),'impact',.5);punch(L(42.10),.06);
LINEW(L(44.34),S[9],1010,'प्रोजेक्टची RERA नोंदणी आवश्यक',{col:'#fff',fs:44});
CHIP(L(44.34)+.4,S[9],'RERA कायदा 2016, कलम 3',1180);

// ============ 9 · you can check on the website (ivory) ============
PAPER(S[9],S[10],DOC.ivory);
LABEL(L(46.04),S[10],440,'तुम्ही तपासू शकता');
{const RW=[['Registration No.','P5XXXXXXXXXX',48.54],['Promoter Details','✓',49.78],['Completion Date','✓',51.44]];
DA({t0:L(46.36),t1:S[10],x:540,y:900,w:700,z:26,enter:'rise',din:.4,sfx:'pop',sfxv:.4,html:`<div style="border:5px solid ${DOC.ink};border-radius:18px;background:#fff;overflow:hidden;text-align:left;box-shadow:10px 12px 0 rgba(0,0,0,.08)">
   <div style="display:flex;align-items:center;gap:10px;background:#E9E6DC;padding:12px 18px;border-bottom:3px solid ${DOC.ink}"><i style="width:16px;height:16px;border-radius:50%;background:#C8323C"></i><i style="width:16px;height:16px;border-radius:50%;background:#E6CF8F"></i><i style="width:16px;height:16px;border-radius:50%;background:#1F9D61"></i><div style="flex:1;margin-left:10px;background:#fff;border-radius:8px;font:600 22px/36px P;color:#6b6f76;padding-left:14px">🔒 maharera.maharashtra.gov.in</div></div>
   <div style="display:flex;align-items:center;gap:16px;background:#1B2A5C;padding:18px 24px"><img src="a/logo_maharera.png" style="width:68px;height:66px;display:block;flex:none"><div><div style="font:800 40px/1 P;color:#fff">MahaRERA</div><div style="font:500 20px/1.4 P;color:#cfd6e6">Maharashtra Real Estate Regulatory Authority</div></div></div>
   <div style="padding:24px 26px 14px"><div style="font:700 26px/1 P;color:${DOC.ink};margin-bottom:14px">Search Registered Project</div>
    <div style="display:flex;gap:12px;margin-bottom:24px"><div class="q" style="flex:1;height:58px;border:3px solid #cfcbbf;border-radius:10px;font:600 26px/52px P;color:${DOC.ink};padding-left:16px;white-space:nowrap;overflow:hidden"></div><div style="width:120px;height:58px;border-radius:10px;background:#1B2A5C;color:#fff;font:700 24px/58px P;text-align:center">Search</div></div>
    ${RW.map(r=>`<div class="rw" style="display:flex;align-items:center;gap:16px;padding:14px 0;border-top:2px solid #ece8e2;opacity:0"><svg viewBox="0 0 40 40" width="42" height="42" style="flex:none"><circle cx="20" cy="20" r="17" fill="${DOC.bl}"/><path class="ck" d="M11 21 L17 27 L29 14" pathLength="1" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/></svg><div style="flex:1;font:700 30px/1.2 P;color:${DOC.ink};white-space:nowrap">${r[0]}</div><div style="font:700 24px/1 P;color:#8C867A;white-space:nowrap">${r[1]}</div></div>`).join('')}</div></div>`,
  draw:(t,lt,oo)=>{const nm='Project Name...',n=Math.round(nm.length*clamp((t-L(47.80))/.5));oo.el.querySelector('.q').textContent=nm.slice(0,n);oo.el.querySelectorAll('.rw').forEach((e,i)=>{const u=t-L(RW[i][2]);e.style.opacity=clamp(u/.2);e.style.transform=`translateX(${(1-E.out(clamp(u/.3)))*-40}px)`;e.querySelector('.ck').style.strokeDashoffset=1-E.out(clamp((u-.1)/.3))})}});
RW.forEach(r=>sfx(L(r[2]),'pop',.4));sfx(L(47.80),'ticks',.35);}
CHIP(L(47.16),S[10],'उदाहरण · वेबसाइट: maharera.maharashtra.gov.in',1330);

// ============ 10 · step 4: building done -> OC -> then possession (tan) ============
PAPER(S[10],S[11],DOC.blue);
LABEL(L(52.70),S[11],440,'4 · इमारत पूर्ण');
ICON(L(52.70),L(55.50),540,900,640,'building',{dur:.5});
SUB(L(55.50),S[11],560,'Occupancy Certificate',{fs:34});
BIGNUM(L(57.32),S[11],800,'OC',{col:DOC.red,fs:260});sfx(L(57.32),'thud',.5);punch(L(57.32),.06);
// door draws, the key slides into the lock and turns, door swings open a little
SKETCH(L(58.80),S[11],420,1170,240,200,260,[{d:'M20 250 V20 H180 V250',w:5,f:'#F5F1E4'},{d:'M138 140 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0',w:4,f:'#2B1E16'}],{z:24,
  fn:(t)=>({ry:-28*E.inout(clamp((t-L(60.02))/.5))})});
ICON(L(59.20),S[11],720,1175,170,'key',{dur:.35,fn:(t)=>{const p=E.inout(clamp((t-L(59.62))/.4)),q=E.inout(clamp((t-L(59.62)-.45)/.3));return {dx:-p*100,r:180+q*-90}}});sfx(L(59.62),'swoosh',.4);sfx(L(59.62)+.5,'click',.6);
LABEL(L(59.62),S[11],1410,'त्यानंतरच ताबा',{fs:48,col:DOC.red,ul:DOC.red});

// ============ 11 · pattern interrupt: done? (navy) ============
PAPER(S[11],S[12],DOC.navy);
[[61.56,'building',270],[62.60,null,540],[63.48,'key',790]].forEach(([c,ic,x])=>{
  if(ic)ICON(L(c),S[12],x,720,170,ic,{dur:.35});else DA({t0:L(c),t1:S[12],x,y:720,w:170,z:26,enter:'pop',din:.3,html:`<div style="width:170px;height:170px;border-radius:50%;border:4px solid #F3F0E6;font:800 64px/162px P;color:#F3F0E6;text-align:center">OC</div>`});
  SKETCH(L(c)+.25,S[12],x,880,70,40,40,[{d:'M6 21 L16 31 L34 9',c:'#1F9D61',w:6,dur:.25}],{din:.01});sfx(L(c),'pop',.4)});
DA({t0:L(64.32),t1:S[12],x:540,y:1120,w:1000,cls:'chipw noshadow',z:30,enter:'zoom',din:.25,sfx:'thud',sfxv:.45,html:`<div style="font:800 110px/1.1 P;color:#fff">बस, संपलं?</div>`});punch(L(64.32),.05);
DA({t0:L(65.32),t1:S[12],x:540,y:1330,w:900,cls:'chipw noshadow',z:32,enter:'up',din:.3,sfx:'thud',sfxv:.45,html:`<span style="display:inline-block;background:${DOC.red};color:#fff;font:800 50px/1 P;padding:22px 34px 16px;border-radius:12px">नाही, अजून संपलं नाही<b class="dt"></b></span>`,
  draw:(t,lt)=>{}});
DA({t0:L(65.88),t1:S[12],x:540,y:1460,w:900,cls:'chipw noshadow',z:30,enter:'fade',din:.25,html:`<div style="font:600 36px/1 P;color:#cfd6e6">पडद्यामागे काम चालूच<span class="d"></span></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.d').textContent='.'.repeat(1+Math.floor(lt*3)%3)}});

// ============ 12 · the chain works behind your key (ivory) ============
PAPER(S[12],S[13],DOC.blue);
CHAINS(L(66.86),S[13],700,700);sfx(L(66.86),'ticks',.4);
ICON(L(67.58),S[13],540,1010,190,'key',{dur:.4,fn:(t,lt)=>({r:-14*Math.sin(lt*3.2),dy:-8*Math.sin(lt*2.4),s:1+.05*Math.sin(lt*4)})});sfx(L(67.58),'pop',.4);
SKETCH(L(67.58)+.3,S[13],540,860,520,520,90,[{d:'M60 80 L150 10 M260 80 V4 M460 80 L370 10',w:5,dash:'.05 .04',dur:.4}],{z:22});
LABEL(L(68.48),S[13],1240,'सतत काम करते');

// ============ 13 · recap 1: CIDCO / planning authority (tan) ============
PAPER(S[13],S[14],DOC.ivory);
CHAINS(L(69.82),S[14],470,480,{0:L(69.82)+.1},{drawn:true});sfx(L(69.82),'pop',.45);
DA({t0:L(70.20),t1:S[14],x:250,y:680,w:96,z:30,enter:'pop',din:.3,html:`<img src="a/logo_cidco.png" style="width:100%;display:block">`});
WORD(L(70.20),S[14],690,'सिडको',{x:600,fs:130});
SUB(L(71.20),S[14],840,'किंवा नियोजन प्राधिकरण',{fs:42});
LINEW(L(72.40),S[14],1000,'जमिनीचा विकास + परवानग्या',{fs:48,col:DOC.red});
DA({t0:L(74.36),t1:S[14],x:540,y:1230,w:740,z:30,cls:'chipw noshadow',enter:'up',din:.3,sfx:'pop',sfxv:.35,html:`<div style="border:4px solid ${DOC.ink};border-radius:14px;padding:22px 26px 18px;font:700 36px/1.35 P;color:${DOC.ink}">नवी मुंबईत काही भागांत<br>परवानगी सिडकोच देतं</div>`});

// ============ 14 · recap 2: municipal corporation (pale blue) ============
PAPER(S[14],S[15],DOC.blue);
CHAINS(L(77.28),S[15],400,380,{0:0,1:L(77.28)+.1},{drawn:true,ink:'#2B2E6B'});sfx(L(77.28),'pop',.45);
ICON(L(77.28)+.1,S[15],540,650,300,'muni',{ink:'#2B2E6B',dur:.45});
DA({t0:L(77.96),t1:S[15],x:591,y:535,w:100,z:27,enter:'fade',din:.25,html:`<svg viewBox="0 0 90 60" width="100" height="67" style="overflow:visible;display:block"><path class="fg" fill="#FF9933"/><path class="fw" fill="#FFFFFF"/><path class="fn" fill="#138808"/><circle class="ch" r="5" fill="none" stroke="#000080" stroke-width="2"/></svg>`,
  draw:(t,lt,oo)=>{const q=c=>oo.el.querySelector(c),N=12,yy=(x,b)=>b+Math.sin(lt*6-x*.09)*(x/90)*6,band=(a,b)=>{let d=`M0 ${yy(0,a)}`;for(let i=1;i<=N;i++){const x=i*90/N;d+=` L${x} ${yy(x,a)}`}for(let i=N;i>=0;i--){const x=i*90/N;d+=` L${x} ${yy(x,b)}`}return d+' Z'};
    q('.fg').setAttribute('d',band(0,20));q('.fw').setAttribute('d',band(20,40));q('.fn').setAttribute('d',band(40,60));const c=q('.ch');c.setAttribute('cx',45);c.setAttribute('cy',yy(45,30))}});
WORD(L(77.96),S[15],880,'महानगरपालिका',{fs:100,col:'#2B2E6B'});
SUB(L(79.56),S[15],1000,'आपल्या हद्दीत',{fs:40,col:'#2B2E6B'});
LINEW(L(79.96),S[15],1085,'बांधकाम + वापराची परवानगी',{fs:42,col:DOC.bl});
SKETCH(L(79.56),S[15],540,1300,640,640,300,[{d:'M40 60 C120 10 300 30 380 20 C500 8 610 60 600 150 C592 250 470 290 330 280 C190 272 40 270 30 170 C24 120 20 80 40 60 Z',c:'#2B2E6B',w:5,dash:'.025 .018',dur:.7},
  {d:'M120 230 V130 H190 V230 M140 150 H170 M140 180 H170',c:'#2B2E6B',w:4,f:'#EEF1FA',t:L(79.96)},{d:'M250 230 V100 H330 V230 M270 120 H310 M270 150 H310 M270 180 H310',c:'#2B2E6B',w:4,f:'#EEF1FA',t:L(79.96)+.15},{d:'M100 232 H360',c:'#2B2E6B',w:4,t:L(79.96)+.25}],{z:24,ink:'#2B2E6B'});
SUB(L(79.56)+.3,S[15],1140,'हद्द',{x:250,w:200,fs:28,col:'#2B2E6B'});
[['बांधकाम ✓',79.96,1260],['वापर ✓',80.86,1350]].forEach(([tx,c,y])=>{DA({t0:L(c),t1:S[15],x:690,y,w:260,z:30,cls:'chipw noshadow',enter:'stamp',din:.2,sfx:'stamp',sfxv:.35,html:`<span style="display:inline-block;font:800 34px/1 P;color:#1F7A4D;border:4px solid #1F7A4D;border-radius:10px;padding:12px 16px 8px;background:rgba(255,255,255,.8);transform:rotate(-4deg)">${tx}</span>`})});

// ============ 15 · recap 3: MahaRERA (navy) ============
PAPER(S[15],S[16],DOC.navy);
CHAINS(L(82.28),S[16],470,480,{0:0,1:0,2:L(82.28)+.1},{drawn:true});sfx(L(82.28),'pop',.45);
DA({t0:L(82.72),t1:S[16],x:205,y:690,w:120,z:30,enter:'pop',din:.3,html:`<img src="a/logo_maharera.png" style="width:100%;display:block">`});
WORD(L(82.72),S[16],700,'MahaRERA',{x:600,fs:112,col:DOC.gold});
LINEW(L(83.60),S[16],900,'ग्राहकांचे अधिकार',{fs:52,col:'#fff'});
LINEW(L(85.24),S[16],1010,'बिल्डरच्या जबाबदाऱ्या',{fs:52,col:'#fff'});
ICON(L(83.60)+.2,S[16],540,1260,230,'scale',{dur:.5,fn:(t,lt)=>({r:3*Math.sin(lt*2)})});
ICON(L(83.60)+.35,S[16],300,1270,170,'person',{dur:.4});SUB(L(83.60)+.6,S[16],1400,'ग्राहक',{x:300,w:240,fs:34,col:'#cfd6e6'});
ICON(L(85.24),S[16],770,1270,170,'builder',{dur:.4});SUB(L(85.24)+.25,S[16],1400,'बिल्डर',{x:770,w:200,fs:34,col:'#cfd6e6'});sfx(L(83.60)+.35,'pop',.35);sfx(L(85.24),'pop',.35);

// ============ 16 · not just price + location: 4 papers (ivory) ============
PAPER(S[16],S[17],DOC.ivory);
LABEL(L(86.52),S[17],400,'पुढच्या वेळी फ्लॅट घेताना',{fs:44});
ICON(L(87.58),L(90.52)-.2,540,820,280,'building',{dur:.45});sfx(L(87.58),'pop',.4);
const DIM=(t)=>({o:t>L(90.0)?lerp(1,.35,clamp((t-L(90.0))/.3)):1});
TAG(L(88.78),S[17],360,560,'₹ किंमत',{col:'#8C867A',fs:46,rot:-4,fn:(t,lt)=>Object.assign({r:-4+16*Math.sin(lt*7)*Math.exp(-lt*2.2)},DIM(t))});sfx(L(88.78),'pop',.4);
TAG(L(89.54),S[17],700,560,'लोकेशन',{col:'#8C867A',fs:46,rot:5,fn:(t,lt)=>Object.assign({r:5+16*Math.sin(lt*7)*Math.exp(-lt*2.2)},DIM(t))});sfx(L(89.54),'pop',.4);
{const CK=[['RERA नोंदणी',90.52],['मंजूर आराखडा',91.62],['CC',92.90],['OC',93.80]];
DA({t0:L(90.52)-.15,t1:S[17],x:540,y:1000,w:620,z:26,enter:'rise',din:.35,html:`<div style="background:#fff;border:5px solid ${DOC.ink};padding:30px 40px 20px;box-shadow:10px 12px 0 rgba(0,0,0,.08)">${CK.map(c=>`<div class="ck" style="display:flex;align-items:center;gap:22px;margin-bottom:18px;opacity:0"><svg viewBox="0 0 40 40" width="56" height="56" style="flex:none"><rect x="3" y="3" width="34" height="34" rx="6" fill="none" stroke="${DOC.ink}" stroke-width="3.5"/><path class="m" d="M10 21 L17 28 L31 11" pathLength="1" fill="none" stroke="${DOC.red}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1" stroke-dashoffset="1"/></svg><div style="font:800 46px/1.2 P;color:${DOC.ink};white-space:nowrap">${c[0]}</div></div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.ck').forEach((e,i)=>{const u=t-L(CK[i][1]);e.style.opacity=clamp(u/.15);e.querySelector('.m').style.strokeDashoffset=1-E.out(clamp((u-.05)/.3))})}});
CK.forEach(c=>sfx(L(c[1]),'pop',.4));}
LABEL(L(94.54),S[17],1360,'4 कागद · आधी तपासा',{fs:44,col:DOC.red,ul:DOC.red});sfx(L(94.54),'thud',.45);punch(L(94.54),.05);

// ============ 17 · question + comment (tan) ============
PAPER(S[17],S[18],WHITE);
LABEL(L(95.64),S[18],560,'तुम्ही काय तपासलं होतं?',{fs:50});
SUB(L(96.80),S[18],720,'RERA · आराखडा · CC · OC',{fs:40});
COMMENT_BOX(L(97.12),S[18]-.05,L(97.38),L(98.70),'RERA आणि OC',{y:1260,typeDur:.4});

// ============ 18 · outro (navy) ============
PAPER(S[18],END+1,DOC.navy);
DA({t0:L(99.30),t1:END+1,x:540,y:520,w:960,cls:'chipw noshadow',z:30,enter:'up',din:.35,html:`<div style="font:700 56px/1.3 P;color:#fff">अशाच <span style="color:${DOC.gold}">रिअल इस्टेट</span><br>माहितीसाठी</div>`});
DA({t0:L(99.30)+.3,t1:END+1,x:540,y:860,w:480,z:30,enter:'up',din:.4,html:`<img src="a/logo_white.png" style="width:100%;display:block">`});
FOLLOW_FLIP(L(102.0),END+1,L(102.34),{y:1160,col:DOC.gold});
DA({t0:100.2,t1:END+1,x:540,y:1400,w:900,cls:'chipw noshadow',z:30,enter:'fade',din:.4,html:`<div style="font:500 21px/1.55 P;color:#9aa3b8">* CIDCO चा अधिकृत video नाही · RERA कायदा 2016 कलम 3, 11(4)(b) · MRTP कायदा 1966<br>माहिती दि. 30 नोव्हें 2026 पर्यंत · कायदेशीर सल्ला नाही</div>`});
}
