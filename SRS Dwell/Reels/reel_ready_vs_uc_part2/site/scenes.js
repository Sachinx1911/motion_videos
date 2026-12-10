// Ready vs UC Part 2: "45 लाखांची रेषा" (8 Dec 2026). Look = "Billing counter" on the white grid page of the Feasibility video (user, 8 Dec: "white bg tak"), cream receipts,
// mustard = 1% / fact, red-orange = 5% / warning. One mustard line "₹45 लाख" is the spine of sections 1-2.
// Every element enters at its spoken word minus 0.12 s (L). Times are voice seconds from site/cues.js (checked 8 Dec).
const C={bg:'#FFFFFF',bgD:'#F3F4F1',mu:'#F4C95D',muD:'#B8860B',rd:'#E4572E',rdD:'#B93D1B',cr:'#15241E',pp:'#FBF3DF',ink:'#15241E',gr:'#5F746B',ok:'#1FA463',em:'#0E3B2E'};
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
{const st=document.createElement('style');st.textContent=`
#root{background:radial-gradient(ellipse 78% 60% at 50% 52%,rgba(255,255,255,0) 40%,#fff 100%),linear-gradient(rgba(0,0,0,.085) 2px,transparent 2px) 0 0/66px 66px,linear-gradient(90deg,rgba(0,0,0,.085) 2px,transparent 2px) 0 0/66px 66px,#fff!important}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.035!important}
.rc{background:${C.pp};color:${C.ink};border-radius:14px 14px 0 0;box-shadow:0 22px 44px rgba(21,36,30,.22);position:relative}
.rc:after{content:'';position:absolute;left:0;right:0;top:100%;height:16px;background:conic-gradient(from -45deg at 50% 100%,${C.pp} 90deg,transparent 0) 0 0/32px 16px}
.tk{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font:900 86px/1 P;box-shadow:0 14px 30px rgba(21,36,30,.25)}
.tk.m{background:${C.mu};color:${C.ink}}.tk.r{background:${C.rd};color:#fff}
.pl{display:inline-block;border-radius:999px;padding:18px 34px 14px;font:800 40px/1.15 P;white-space:nowrap;box-shadow:0 10px 22px rgba(21,36,30,.18)}
.pl.m{background:${C.mu};color:${C.ink}}.pl.r{background:${C.rd};color:#fff}.pl.c{background:#fff;color:${C.ink};border:3px solid ${C.em}}.pl.g{background:transparent;color:${C.gr};border:3px dashed ${C.gr};box-shadow:none}
.pl.d{background:${C.em};color:#FFF8E7}
.hd{font:900 58px/1.15 P;color:${C.cr};text-align:center}
.nb{display:inline-flex;width:84px;height:84px;border-radius:50%;background:${C.mu};color:${C.ink};font:900 52px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:18px}
`;document.head.appendChild(st)}
const rs=n=>'₹'+n.toLocaleString('en-IN');
const BAD=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.rd}" stroke="#fff" stroke-width="7"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const TICK=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.ok}" stroke="#fff" stroke-width="7"/><path d="M28 52 L44 67 L73 36" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=110.5+2.6;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
// soft fade-rise entrance (calm: no bounce), rotated variants
const soft=(dy=36,dx=0)=>(t,lt,o)=>{const p=E.out(clamp(lt/(o.din||.4)));return {dy:(1-p)*dy,dx:(1-p)*dx}};
const T=(t0,t1,x,y,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w:o.w||1000,cls:'chipw noshadow',html,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,z:42,fn:soft(o.dy===undefined?36:o.dy,o.dx||0)},o));
const P=(t0,t1,x,y,txt,k='m',o={})=>T(t0,t1,x,y,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,o);
const TOK=(t0,t1,x,y,txt,k='m',d=220,o={})=>T(t0,t1,x,y,`<span class="tk ${k}" style="width:${d}px;height:${d}px;font-size:${Math.round(d*.4)}px">${txt}</span>`,Object.assign({w:d+20,z:48,sfx:'pop',sfxv:.3},o));
const BADGE=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'noshadow',html:svg,enter:'zoom',din:.3,exit:'fade',dout:.2,float:0,z:60,sfx:'click',sfxv:.3},o));
const HEAD=(tN,tT,t1,n,title)=>A({t0:L(tN),t1,x:540,y:440,w:1000,cls:'chipw noshadow',z:44,enter:'fade',din:.35,exit:'fade',dout:.25,float:0,fn:soft(-30),sfx:'pop',sfxv:.25,
  html:'',texts:[[L(tN),`<div class="hd"><span class="nb">${n}</span></div>`],[L(tT),`<div class="hd"><span class="nb">${n}</span>${title}</div>`]]});
// section change: paper rustle only (soft cross-fade on screen)
const CUT=t=>sfx(t-.15,'paper',.22);

// logo (white chip, top-left, whole reel until outro)
A({parent:hud(),t0:-.2,t1:107.6,x:200,y:290,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(0,0,0,.25)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});

// ================= 0 · HOOK 0 - 12.4 : two receipts =================
{const t1=12.35;
 const REC=(t0,x,price,col,tG,tA0,tA1,amt,note,din)=>{
  A({t0,t1,x,y:860,w:440,cls:'noshadow',z:30,enter:'fade',din:.001,exit:'up',dout:.35,float:0,
   html:`<div class="rc" style="padding:34px 30px 40px;text-align:center"><div style="font:700 34px/1 P;color:#5d6b63">Flat</div><div style="font:900 82px/1.15 P;margin-top:10px">${price}</div>
    <div style="font:600 24px/1.2 P;color:#7b877f;height:30px">${note||''}</div>
    <div style="border-top:4px dashed #cbbf9f;margin:22px 0 24px"></div>
    <div class="g1" style="font:800 44px/1 P;color:${col};opacity:0">GST</div><div class="g2" style="font:900 70px/1.2 P;color:${col};margin-top:12px;opacity:0">₹0</div></div>`,
   draw:(t,lt,o)=>{const e=o.el;if(din){const p=E.out(clamp(lt/din));e.style.clipPath=p<1?`inset(0 0 ${(1-p)*100}% 0)`:'none'}
    e.querySelector('.g1').style.opacity=clamp((t-L(tG))/.3);const g2=e.querySelector('.g2');g2.style.opacity=clamp((t-L(tA0))/.25);
    g2.textContent=rs(Math.round(lerp(0,amt,E.out(clamp((t-L(tA0))/(tA1-tA0))))/1000)*1000)}})};
 REC(-.3,290,'₹45 लाख',C.muD,1.88,2.44,3.6,45000,'carpet 60 चौ.मी. पर्यंत',0);
 REC(L(3.92),790,'₹46 लाख',C.rd,5.4,5.9,7.1,230000,'',.45);
 sfx(3.85,'paper',.3);sfx(2.44,'ticks',.18);sfx(5.9,'ticks',.18);
 A({t0:L(7.3),t1,x:540,y:440,w:900,cls:'chipw noshadow',z:44,enter:'fade',din:.35,exit:'fade',dout:.25,float:0,fn:soft(-30),sfx:'pop',sfxv:.25,html:'',
   texts:[[L(7.3),`<span class="pl c">किंमत</span>`],[L(8.3),`<span class="pl c">किंमत <b style="color:${C.muD}">+₹1 लाख</b></span>`]]});
 T(9.7,t1,540,1275,`<div style="font:800 46px/1 P;color:${C.cr}">GST</div>`,{sfx:'pop',sfxv:.2});
 A({t0:L(10.3),t1,x:540,y:1390,w:900,cls:'chipw noshadow',z:46,enter:'fade',din:.35,exit:'fade',dout:.25,float:0,fn:soft(30),sfx:'ticks',sfxv:.2,html:'',
   count:{t0:10.3,t1:11.9,from:0,to:185,fmt:v=>`<span class="pl r" style="font-size:84px;padding:26px 46px 20px">+${rs(v*1000)}</span>`}});
 sfx(12.0,'impact',.2);}

// ================= 1 · PART 1 CALLBACK + QUESTION 12.5 - 24.1 =================
CUT(12.5);
P(12.5,14.1,540,440,'मागच्या व्हिडिओमध्ये','c');
A({t0:L(12.5)+.05,t1:14.1,x:540,y:900,w:400,cls:'noshadow',z:30,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,fn:soft(50),
  html:`<div style="border-radius:28px;overflow:hidden;border:8px solid #fff;box-shadow:0 22px 44px rgba(21,36,30,.3);height:640px"><img src="a/p1.jpg" style="width:100%;display:block;margin-top:-30px"></div>`});
{const t1=21.05,dim=(t)=>({o:lerp(1,.22,clamp((t-L(18.9))/.4))});
 const ucSVG=`<svg viewBox="0 0 300 300" width="100%" style="overflow:visible"><g stroke="${C.em}" stroke-width="9" fill="none" stroke-linecap="round"><path d="M70 280V70h130v210M70 130h130M70 190h130M70 245h130M135 70v210"/><path d="M40 280h230"/></g><g stroke="${C.muD}" stroke-width="8" fill="none" stroke-linecap="round"><path d="M235 280V30M215 30h80M235 30l-60 26M285 30v44"/></g><rect x="270" y="74" width="30" height="24" fill="${C.mu}"/></svg>`;
 const hsSVG=`<svg viewBox="0 0 300 300" width="100%" style="overflow:visible"><path d="M40 150 150 50l110 100v130H40z" fill="${C.em}"/><path d="M25 158 150 42l125 116" fill="none" stroke="${C.mu}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><rect x="125" y="190" width="50" height="90" rx="6" fill="${C.bg}"/><rect x="70" y="170" width="38" height="38" rx="5" fill="${C.muD}"/><rect x="192" y="170" width="38" height="38" rx="5" fill="${C.muD}"/></svg>`;
 A({t0:L(14.2),t1,x:290,y:740,w:290,cls:'noshadow',html:ucSVG,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,z:30,fn:(t,lt,o)=>Object.assign(soft(40)(t,lt,o),dim(t))});
 T(14.2,t1,290,960,`<div style="font:800 40px/1.15 P;color:${C.cr}">Under<br>construction</div>`,{w:480,fn:(t,lt,o)=>Object.assign(soft(30)(t,lt,o),dim(t))});
 T(15.7,t1,290,1110,`<div style="font:800 40px/1 P;color:${C.gr}">GST</div>`,{w:300,fn:(t,lt,o)=>Object.assign(soft(20)(t,lt,o),dim(t))});
 TOK(16.3,t1,290,1260,'5%','r',200,{fn:(t,lt,o)=>Object.assign(soft(30)(t,lt,o),dim(t))});
 A({t0:L(17.2),t1,x:790,y:740,w:270,cls:'noshadow',html:hsSVG,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,z:30,fn:soft(40)});
 T(17.2,t1,790,960,`<div style="font:800 46px/1.15 P;color:${C.muD}">Affordable<br>घर</div>`,{w:480});
 TOK(18.2,t1,790,1260,'1%','m',200);
 BADGE(20.0,t1,990,925,96,`<div style="width:96px;height:96px;border-radius:50%;background:${C.mu};color:${C.ink};font:900 66px/96px P;text-align:center;box-shadow:0 10px 24px rgba(0,0,0,.35)">?</div>`,{sfx:'pop'});}
{const t1=24.05;CUT(21.2);
 T(21.2,t1,540,600,`<div class="hd">3 गोष्टी तपासा</div>`);
 [[280,21.2],[540,21.45],[800,21.7]].forEach(([x,t],i)=>TOK(t,t1,x,900,String(i+1),'m',200,{t0:t-.05,sfxv:.22,
   fn:(tt,lt,o)=>Object.assign(soft(30)(tt,lt,o),i<2?{o:lerp(1,.3,clamp((tt-L(22.3))/.4))}:{s:1+.12*E.out(clamp((tt-L(22.3))/.5))})}));
 BADGE(22.8,t1,880,800,90,`<div style="width:90px;height:90px;border-radius:50%;background:${C.rd};color:#fff;font:900 62px/90px P;text-align:center;box-shadow:0 10px 24px rgba(0,0,0,.35)">?</div>`,{sfx:'pop'});}

// ================= 2-4 · THE LINE + COLUMN RIG 24.2 - 63.8 =================
// zoomed price axis: floor y=1420 = ₹38 लाख, 100 px per लाख, the ₹45 लाख line at y=720
const FL=1420,LY=720,yOf=a=>FL-(a-38)*100;
CUT(24.2);HEAD(24.2,25.0,34.95,1,'₹45 लाखांची रेषा');
A({t0:L(25.0),t1:63.85,x:540,y:960,w:1080,cls:'noshadow',z:36,enter:'fade',din:.01,exit:'fade',dout:.3,float:0,sfx:'swoosh',sfxv:.2,
  html:`<div style="position:relative;width:1080px;height:1920px"><div class="ln" style="position:absolute;left:60px;top:${LY-5}px;height:10px;width:0;background:repeating-linear-gradient(90deg,${C.muD} 0 34px,transparent 34px 52px);border-radius:5px;"></div>
   <div class="lb" style="position:absolute;left:36px;top:${LY-44}px;opacity:0"><span class="pl m" style="font-size:38px">₹45 लाख</span></div></div>`,
  draw:(t,lt,o)=>{const p=E.inout(clamp(lt/1.5));o.el.querySelector('.ln').style.width=(960*p)+'px';o.el.querySelector('.lb').style.opacity=clamp((lt-.2)/.3)}});
// column amount (लाख) over time, parking block, colours
const amt=t=>KF(t,[[26.58,38],[29.6,45],[31.38,45],[32.6,45.14],[35.28,45.14],[36.5,44],[59.18,44],[60.3,40]]);
const park=t=>t<59?E.out(clamp((t-L(51.5))/.9))*2:2*(1-E.inout(clamp((t-59.18)/.8)));
const hot=t=>t<35.28?clamp((t-L(33.5))/.5):(t<59.18?clamp((t-L(54.5))/.5):1-clamp((t-59.18)/.5));
A({t0:L(26.7),t1:63.85,x:540,y:960,w:1080,cls:'noshadow',z:32,enter:'fade',din:.3,exit:'fade',dout:.3,float:0,
  html:`<div style="position:relative;width:1080px;height:1920px">
   <div style="position:absolute;left:176px;top:${yOf(46.4)}px;width:6px;height:${FL-yOf(46.4)}px;background:rgba(21,36,30,.25);border-radius:3px"></div>
   ${[40,42,44,46].map(a=>`<div style="position:absolute;left:160px;top:${yOf(a)-2}px;width:38px;height:4px;background:rgba(21,36,30,.4)"></div>`).join('')}
   <div class="pk" style="position:absolute;left:250px;width:300px;border-radius:14px 14px 0 0;background:repeating-linear-gradient(45deg,${C.rd} 0 22px,${C.rdD} 22px 44px);overflow:hidden"><div style="font:800 34px/1.15 P;color:#fff;text-align:center;padding-top:12px;white-space:nowrap">Parking<br>₹2 लाख</div></div>
   <div class="col" style="position:absolute;left:250px;width:300px;border-radius:14px 14px 0 0;box-shadow:0 20px 44px rgba(0,0,0,.35)"><div class="cl" style="font:800 40px/1.2 P;text-align:center;padding-top:26px"></div></div>
   <div style="position:absolute;left:200px;top:${FL}px;width:400px;height:10px;border-radius:5px;background:rgba(21,36,30,.55)"></div>
   <div class="vl" style="position:absolute;left:100px;width:600px;text-align:center;font:900 64px/1 P;color:${C.cr};white-space:nowrap"></div></div>`,
  draw:(t,lt,o)=>{const e=o.el,a=amt(t),pk=park(t),h=hot(t),top=yOf(a),col=e.querySelector('.col'),pkE=e.querySelector('.pk');
   col.style.top=top+'px';col.style.height=(FL-top)+'px';col.style.background=h>.5?C.rd:C.mu;col.style.color=h>.5?'#fff':C.ink;
   pkE.style.top=(top-pk*100)+'px';pkE.style.height=(pk*100+14)+'px';pkE.style.opacity=pk>.02?1:0;
   const cl=e.querySelector('.cl');cl.textContent=t<L(27.8)?'':t<35.28?'एकूण रक्कम':(t>=L(49.9)&&t<59.18?'Flat':'');
   const vl=e.querySelector('.vl');let v='';
   if(t<L(28.6))v='';else if(t<L(32.0))v='₹'+(Math.round(Math.min(a,45)*10)/10).toFixed(a>=44.95?0:1)+' लाख';else if(t<35.28)v='₹45,00,001';
   else if(t<L(35.7))v='';else if(t<L(53.1))v='₹44 लाख';else if(t<59.18)v='एकूण ₹46 लाख';else v='किंमत कमी';
   const ins=t>=L(35.7)&&t<L(53.1);vl.textContent=v;vl.style.top=(ins?top+96:top-pk*100-(t>=L(53.1)&&t<59.18?72:84))+'px';vl.style.color=ins?C.ink:(h>.5&&t<59.18?C.rdD:C.cr);vl.style.fontSize=ins?'52px':'64px'}});
// --- value 1
TOK(30.9,35.2,810,1040,'',  'm',250,{html:'',texts:[[L(30.9),`<span class="tk m" style="width:250px;height:250px;font-size:104px">1%</span>`],[L(34.4),`<span class="tk r" style="width:250px;height:250px;font-size:104px">5%</span>`]]});
sfx(34.4,'pop',.35);
P(31.5,35.2,810,820,'+₹1','r',{st:'font-size:50px'});
T(33.5,35.2,810,1250,`<div style="font:800 44px/1.2 P;color:#FFD9CC">पूर्ण रकमेवर</div>`,{w:500});
// --- loop 1
CUT(35.1);
T(37.4,39.95,810,1010,`<div style="font:900 62px/1.15 P;color:${C.cr}">काम झालं?</div>`,{w:500});
BADGE(38.0,39.95,810,1160,130,BAD);
P(39.1,39.95,800,790,'← खरा सापळा','r',{st:'font-size:46px',dx:40,dy:0,sfx:'pop',sfxv:.3});
// --- value 2
CUT(40.1);HEAD(40.1,42.3,58.95,2,'₹45 लाखांत काय काय?');
{const tg=[['Parking',43.5],['Development charges',44.2],['Amenity charges',45.4],['Legal charges',46.5]];
 tg.forEach(([n,t],i)=>P(t,55.6,800,900+i*96,n,'c',{st:'font-size:34px;padding:16px 26px 12px',dx:50,dy:0,sfx:'pop',sfxv:.22,w:460,
   fn:(tt,lt,o)=>Object.assign(soft(0,50)(tt,lt,o),{o:lerp(1,.35,clamp((tt-L(51.3))/.4))})}));
 A({t0:L(47.6),t1:55.6,x:800,y:1044,w:440,cls:'noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,
   html:`<div class="bx" style="height:412px;border:4px solid ${C.muD};border-radius:26px"></div>`,
   draw:(t,lt,o)=>{const p=E.inout(clamp(lt/1.4));o.el.firstChild.firstChild.style.clipPath=`inset(0 0 ${(1-p)*100}% 0)`;o.el.style.opacity=lerp(1,.35,clamp((t-L(51.3))/.4))*(t>55.35?clamp((55.6-t)/.25):1)}});
 P(48.5,51.2,800,1320,'प्रत्येक रक्कम','m',{st:'font-size:42px'});
 sfx(51.6,'thud',.25);sfx(53.1,'pop',.25);
 TOK(55.1,58.95,830,582,'5%','r',170);sfx(54.5,'swoosh',.18);
 P(56.2,58.95,810,1010,'Stamp duty','g',{st:'font-size:38px',w:460});
 P(57.3,58.95,810,1120,'Maintenance','g',{st:'font-size:38px',w:460});
 P(58.4,58.95,810,1250,'यात धरत नाहीत','d',{st:'font-size:38px',w:460});}
// --- loop 2
CUT(59.1);
P(61.2,63.85,800,930,'एक अट उरतेच','m',{st:'font-size:44px',w:460});
A({t0:L(62.3),t1:63.85,x:540,y:1505,w:1080,cls:'noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.3,float:0,sfx:'scratch',sfxv:.12,
  html:`<div style="position:relative;height:70px"><div class="tp" style="position:absolute;left:130px;top:10px;height:50px;width:0;border-radius:8px;background:repeating-linear-gradient(90deg,${C.mu} 0 38px,${C.muD} 38px 42px);box-shadow:0 10px 22px rgba(0,0,0,.35)"></div>
   <div class="tl" style="position:absolute;left:590px;top:-74px;width:360px;text-align:center;font:900 50px/1 P;color:${C.cr};opacity:0">घराचं माप</div></div>`,
  draw:(t,lt,o)=>{o.el.querySelector('.tp').style.width=(820*E.inout(clamp(lt/1.4)))+'px';o.el.querySelector('.tl').style.opacity=clamp((t-L(62.8))/.3)}});

// ================= 5 · CARPET AREA 63.9 - 80.6 =================
CUT(63.9);HEAD(63.9,64.7,80.6,3,'Carpet area');
const planSVG=(k=1)=>`<svg viewBox="0 0 560 420" width="100%" style="overflow:visible"><g fill="none" stroke="${C.em}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" pathLength="1" class="pw"><path pathLength="1" d="M10 10h540v400H10z"/><path pathLength="1" d="M300 10v170M300 250v160"/><path pathLength="1" d="M10 240h170M250 240h50"/><path pathLength="1" d="M300 200h250"/></g><g fill="rgba(244,201,93,.3)"><rect x="15" y="15" width="280" height="220"/><rect x="305" y="15" width="240" height="180"/><rect x="15" y="245" width="280" height="160"/><rect x="305" y="205" width="240" height="200"/></g></svg>`;
A({t0:L(64.7),t1:80.6,x:540,y:1010,w:560,cls:'noshadow',z:30,enter:'fade',din:.3,exit:'fade',dout:.3,float:0,sfx:'pen',sfxv:.2,html:planSVG(),
  draw:(t,lt,o)=>{const p=E.inout(clamp(lt/.9));o.el.querySelectorAll('.pw path').forEach(q=>{q.style.strokeDasharray=1;q.style.strokeDashoffset=1-p});
   o.el.querySelectorAll('rect').forEach(r=>r.style.opacity=clamp((lt-.6)/.4))},
  fn:t=>({s:lerp(.86,1.06,E.inout(clamp((t-L(76.6))/1)))})});
{const row=(arr,t1,lab,tLab,tDim)=>{arr.forEach(([n,x,t])=>P(t,t1,x,600,n,'c',{st:'font-size:38px;padding:16px 28px 12px',w:340,sfx:'pop',sfxv:.2,dy:-24}));
   P(tLab,t1,540,700,lab,'d',{st:'font-size:36px',w:600,dy:-20})};
 row([['मुंबई',240,65.7],['ठाणे',510,66.2],['नवी मुंबई',820,66.8]],73.35,'पूर्ण MMR',68.3);
 row([['पुणे',240,73.5],['नाशिक',520,74.2],['नागपूर',820,74.9]],80.6,'इतर शहरं',75.7);}
A({t0:L(69.2),t1:80.6,x:540,y:1010,w:520,cls:'chipw noshadow',z:44,enter:'fade',din:.35,exit:'fade',dout:.3,float:0,fn:soft(24),sfx:'pop',sfxv:.3,html:'',
  texts:[[L(69.2),`<span class="pl m" style="font-size:66px;padding:22px 40px 16px">60 चौ.मी.</span>`],[L(76.6),`<span class="pl m" style="font-size:66px;padding:22px 40px 16px">90 चौ.मी.</span>`]]});
A({t0:L(70.9),t1:80.6,x:540,y:1340,w:1080,cls:'noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.3,float:0,sfx:'scratch',sfxv:.12,
  html:`<div style="position:relative;height:150px"><div class="tp" style="position:absolute;left:150px;top:0;height:46px;width:0;border-radius:8px;background:repeating-linear-gradient(90deg,${C.mu} 0 38px,${C.muD} 38px 42px);box-shadow:0 10px 22px rgba(0,0,0,.35)"></div>
   <div class="tl" style="position:absolute;left:0;top:72px;width:1080px;text-align:center;font:900 64px/1 P;color:${C.cr}"></div></div>`,
  draw:(t,lt,o)=>{const a=KF(t,[[70.78,0],[72.9,645],[78.48,645],[80.1,968]]);o.el.querySelector('.tp').style.width=(a/968*780)+'px';
   o.el.querySelector('.tl').textContent=t<L(71.5)?'':'≈ '+Math.round(a)+' sq.ft'}});
sfx(78.6,'scratch',.12);

// ================= 6 · THANE EXAMPLE 80.7 - 87.9 =================
CUT(80.7);
{const t1=87.9;
 P(81.1,t1,540,470,'ठाणे','c',{st:'font-size:46px',dy:-24,sfx:'pop',sfxv:.22});
 A({t0:L(81.8),t1,x:540,y:680,w:520,cls:'noshadow',z:30,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,fn:soft(36),sfx:'paper',sfxv:.25,
  html:`<div class="rc" style="padding:28px 30px 30px;text-align:center"><div style="font:700 32px/1 P;color:#5d6b63">Flat</div><div style="font:900 80px/1.15 P;margin-top:8px">₹40 लाख</div></div>`});
 T(83.2,t1,540,905,`<div style="font:800 48px/1 P;color:${C.cr}">Carpet</div>`,{w:500});
 A({t0:L(83.7),t1,x:540,y:1040,w:1080,cls:'noshadow',z:40,enter:'fade',din:.2,exit:'fade',dout:.25,float:0,sfx:'scratch',sfxv:.12,
  html:`<div style="position:relative;height:190px"><div style="position:absolute;left:140px;top:60px;height:50px;width:800px;border-radius:8px;background:rgba(21,36,30,.16)"></div>
   <div class="tp" style="position:absolute;left:140px;top:60px;height:50px;width:0;border-radius:8px 0 0 8px;background:repeating-linear-gradient(90deg,${C.mu} 0 38px,${C.muD} 38px 42px)"></div>
   <div class="tx" style="position:absolute;left:785px;top:60px;height:50px;width:0;background:${C.rd};border-radius:0 8px 8px 0"></div>
   <div style="position:absolute;left:782px;top:30px;width:6px;height:110px;background:${C.cr};border-radius:3px"></div><div style="position:absolute;left:685px;top:-14px;width:200px;text-align:center;font:800 32px/1 P;color:${C.gr}">645</div>
   <div class="tl" style="position:absolute;left:0;top:128px;width:1080px;text-align:center;font:900 58px/1 P;color:${C.cr}"></div></div>`,
  draw:(t,lt,o)=>{const a=lerp(0,700,E.inout(clamp(lt/.95)));o.el.querySelector('.tp').style.width=Math.min(a,645)+'px';o.el.querySelector('.tx').style.width=Math.max(0,a-645)+'px';
   o.el.querySelector('.tl').textContent=Math.round(a)+' sq.ft'}});
 T(85.0,t1,310,1300,`<div style="font:800 40px/1 P;color:${C.gr}">GST</div>`,{w:300});
 T(85.6,t1,310,1385,`<div style="font:900 64px/1 P;color:${C.muD}">₹40,000</div>`,{w:420});
 BADGE(86.3,t1,500,1385,84,BAD);
 P(87.2,t1,780,1380,'₹2,00,000','r',{st:'font-size:64px;padding:24px 36px 18px',w:520,sfx:'impact',sfxv:.22});}

// ================= 7 · BOTH CONDITIONS 88.0 - 90.8 =================
CUT(88.0);
{const t1=90.8,tile=(t,y,a,b)=>{A({t0:L(t),t1,x:500,y,w:720,cls:'noshadow',z:30,enter:'fade',din:.35,exit:'fade',dout:.25,float:0,fn:soft(0,-50),sfx:'pop',sfxv:.25,
   html:`<div style="background:${C.pp};color:${C.ink};border-radius:26px;padding:28px 150px 24px 40px;box-shadow:0 20px 40px rgba(0,0,0,.35)"><div style="font:900 58px/1.1 P">${a}</div><div style="font:700 34px/1.3 P;color:#5d6b63;margin-top:6px">${b}</div></div>`});
   BADGE(t+.25,t1,790,y,100,TICK,{sfx:''})};
 tile(88.0,620,'किंमत','₹45 लाखांपर्यंत');tile(88.9,880,'माप','60 / 90 चौ.मी.');
 T(89.2,t1,500,750,`<div style="font:900 70px/1 P;color:${C.em}">+</div>`,{w:120,dy:0});
 P(89.8,t1,540,1090,'दोन्ही अटी एकत्र','d',{st:'font-size:44px'});
 TOK(90.1,t1,540,1290,'1%','m',210);}

// ================= 8 · INSTALMENTS 90.9 - 97.5 =================
CUT(90.9);
{const t1=97.5;
 T(91.6,t1,540,520,`<div class="hd">GST</div>`,{w:400,dy:-24});
 T(92.2,t1,540,620,`<div style="font:800 46px/1 P;color:${C.muD}">प्रत्येक हप्त्यासोबत</div>`,{dy:-20});
 [0,1,2,3].forEach(i=>A({t0:L(92.2+i*.42),t1,x:205+i*223,y:880,w:196,cls:'noshadow',z:30,enter:'fade',din:.35,exit:'fade',dout:.25,float:0,fn:soft(-60),sfx:'paper',sfxv:.16,
   html:`<div class="rc" style="padding:22px 10px 24px;text-align:center"><div style="font:800 30px/1 P;color:#5d6b63">हप्ता ${i+1}</div><div style="font:900 40px/1 P;color:${C.muD};margin-top:16px">+ GST</div></div>`}));
 A({t0:L(94.4),t1,x:540,y:1040,w:900,cls:'noshadow',z:36,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,html:`<div class="br" style="height:34px;border:5px solid ${C.cr};border-top:0;border-radius:0 0 22px 22px"></div>`,
   draw:(t,lt,o)=>{const p=E.inout(clamp(lt/.6));o.el.firstChild.firstChild.style.clipPath=`inset(0 ${(1-p)*50}% 0 ${(1-p)*50}%)`}});
 P(94.4,t1,540,1130,'एकूण दर तोच','c',{st:'font-size:46px',dy:24});
 TOK(96.0,t1,360,1350,'1%','m',190);T(96.6,t1,540,1350,`<div style="font:800 40px/1 P;color:${C.cr}">किंवा</div>`,{w:200,dy:0});TOK(97.0,t1,720,1350,'5%','r',190);}

// ================= 9 · CTA 97.6 - END =================
CUT(97.6);
T(97.6,101.95,540,600,`<div class="hd" style="line-height:1.5">तुमच्या flat वर<br><span style="color:${C.rd}">किती % GST?</span></div>`);
TOK(99.9,101.95,340,900,'1%','m',230);T(100.2,101.95,540,900,`<div style="font:900 56px/1 P;color:${C.cr}">की</div>`,{w:160,dy:0});TOK(100.5,101.95,740,900,'5%','r',230);
COMMENT_BOX(L(101.3)-.25,105.3,101.3,101.85,'माझ्या flat वर 5% 😮',{col:C.rdD});
A({t0:L(102.0),t1:105.3,x:540,y:800,w:560,cls:'noshadow',z:30,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,fn:soft(40),sfx:'paper',sfxv:.22,html:'',
  texts:[[L(102.0),`<div class="rc" style="padding:30px 34px 36px;text-align:center"><div style="font:800 40px/1.2 P;color:#5d6b63">Agreement आधी</div><div style="height:150px"></div></div>`],
   [L(103.1),`<div class="rc" style="padding:30px 34px 36px;text-align:center"><div style="font:800 40px/1.2 P;color:#5d6b63">Agreement आधी</div><div style="font:900 62px/1.2 P;margin-top:22px;height:128px">GST चा हिशोब</div></div>`]]});
A({t0:L(104.7),t1:105.3,x:540,y:1010,w:400,cls:'chipw noshadow',z:50,enter:'stamp',din:.3,exit:'fade',dout:.25,float:0,rot:-6,sfx:'stamp',sfxv:.3,
  html:`<span style="display:inline-block;border:8px solid ${C.ok};color:${C.ok};background:${C.pp};border-radius:18px;padding:12px 30px 6px;font:900 62px/1.1 P">लेखी ✓</span>`});
CUT(105.4);
A({t0:L(105.4),t1:107.6,x:540,y:760,w:240,cls:'noshadow',z:30,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,fn:soft(40),
  html:`<svg viewBox="0 0 100 100" width="100%"><g fill="${C.mu}"><circle cx="76" cy="20" r="15"/><circle cx="24" cy="50" r="15"/><circle cx="76" cy="80" r="15"/></g><path d="M64 27L36 43M36 57l28 16" stroke="${C.mu}" stroke-width="8"/></svg>`});
T(105.4,107.6,540,1000,`<div class="hd">Flat बुक करणाऱ्या</div>`);
P(106.3,107.6,540,1130,'मित्राला पाठवा','m',{st:'font-size:56px;padding:24px 44px 18px',sfx:'pop',sfxv:.3});
// outro: ivory card + logo, Follow flip, sources
CUT(107.7);
A({t0:L(108.4),t1:END+1,x:540,y:880,w:460,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,sfx:'chime',sfxv:.25,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.4)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(108.4)+.25,END+1,110.15,{y:1290,col:C.rd});
A({t0:L(108.4)+.4,t1:END+1,x:540,y:1570,w:960,cls:'chipw noshadow',z:50,enter:'fade',din:.4,float:0,
  html:`<div style="display:inline-block;background:#fff;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.ink};box-shadow:0 8px 18px rgba(21,36,30,.12)">CBIC अधिसूचना 03/2019-CT(R) · Real estate FAQ (मे 2019) · 8 Dec 2026 पर्यंत<br>1 एप्रिल 2019 नंतरचे project · ही माहिती आहे, कर सल्ला नाही</div>`});
}
