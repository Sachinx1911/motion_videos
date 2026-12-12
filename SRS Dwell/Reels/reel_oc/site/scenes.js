const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// OC (CC भाग 3, 12 Dec 2026). Look "Key tag" (look.md, storyboard approved): white page + faint isometric floor tiles
// + orange sun-dust; ink black lines/pills; orange = OC / अडकलेलं; green = OK; red = नाही; yellow ONLY part-1 CC card,
// blue ONLY part-2 chip + buyer. Transition DOOR(): a flat door swings shut over the screen, then swings open.
// Every element at its spoken word minus 0.12 s (L). Times from Q() (site/cues.js).
const C={k:'#0F0F0F',o:'#FF7A00',lo:'#FFD7A8',lo2:'#FFB066',g:'#16A34A',r:'#DC2626',y:'#FFC93C',b:'#2F74C8',ch:'#A8977F',gr:'#6B6B6B',wood:'#8B5A2B',wood2:'#C08552'};
{const st=document.createElement('style');st.textContent=`
#root{background:#fff!important;color:${C.k}}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.03!important}
.cd{background:#fff;border:6px solid ${C.k};border-radius:30px;box-shadow:10px 12px 0 rgba(0,0,0,.10);color:${C.k};text-align:center}
.pl{display:inline-block;border-radius:999px;padding:16px 36px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 8px 0 rgba(0,0,0,.12)}
.pl.k{background:${C.k};color:#fff}.pl.o{background:${C.o};color:#fff}.pl.g{background:${C.g};color:#fff}.pl.r{background:${C.r};color:#fff}.pl.y{background:${C.y};color:${C.k}}.pl.b{background:${C.b};color:#fff}.pl.c{background:${C.ch};color:#fff}
.hd{font:800 64px/1.35 P;color:${C.k};text-align:center}
.stp{display:inline-block;border:12px solid currentColor;border-radius:24px;padding:14px 36px 6px;font:900 84px/1.2 P;background:rgba(255,255,255,.88);white-space:nowrap}
.nt2{font:700 32px/1.35 P;color:${C.gr}}
svg [data-t]{transform-box:fill-box;transform-origin:center}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=87.0;window.END=END;
BOKEH_ON=()=>0;
const T=(ph,after=-1)=>Q(ph,after);
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);
    o.dr=[...o.el.querySelectorAll('[data-d]')].map(e=>{const Lg=e.getTotalLength?e.getTotalLength():1000;e.style.strokeDasharray=Lg;return [e,+e.dataset.d,+(e.dataset.dur||.6),Lg]})}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px) scale(${.9+.1*E.back(p)})`}
  for(const [e,d,du,Lg] of o.dr){const p=E.inout(clamp((t-d)/du));e.style.strokeDashoffset=Lg*(1-p)}
  if(o.draw2)o.draw2(t,lt,o)};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.5,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='k',o={})=>X(t0,t1,x,y,o.w||1000,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45,sfx:'pop',sfxv:.3,enter:'pop',din:.4,fn:null},o));
const H=(t0,t1,y,txt,o={})=>X(t0,t1,540,y,1000,`<div class="hd" style="${o.st||''}">${txt}</div>`,Object.assign({dy:-24},o));
const N=(t0,t1,y,txt)=>X(t0,t1,540,y,980,`<div class="nt2">${txt}</div>`,{dy:10});
const SV=(vb,inner)=>`<svg viewBox="${vb}" width="100%" style="overflow:visible">${inner}</svg>`;
const BLUR=(t0,t1)=>A({t0,t1,x:540,y:960,w:1080,cls:'noshadow',z:41,enter:'fade',din:.25,float:0,exit:'fade',dout:.3,html:`<div style="width:1080px;height:1920px;backdrop-filter:blur(6px) brightness(1.04);-webkit-backdrop-filter:blur(6px) brightness(1.04)"></div>`});
const STAMP=(t0,t1,x,y,txt,col,o={})=>X(t0,t1,x,y,o.w||900,`<span class="stp" style="color:${col};transform:rotate(${o.rot||-8}deg);font-size:${o.fs||84}px">${txt}</span>`,Object.assign({enter:'stamp',din:.3,fn:null,z:60,sfx:'stamp',sfxv:.55},o));
const NOW=(t0,t1,draw)=>A({t0,t1,x:-50,y:-50,w:1,cls:'noshadow',z:1,float:0,enter:'fade',din:.01,html:'',draw});

// ---------- drawings ----------
const padlock=(c=C.o)=>`<path d="M-40 0 v-40 a40 40 0 0 1 80 0 v40" fill="none" stroke="${C.k}" stroke-width="16"/><rect x="-62" y="0" width="124" height="100" rx="18" fill="${c}" stroke="${C.k}" stroke-width="6"/><circle cy="44" r="12" fill="${C.k}"/><rect x="-5" y="44" width="10" height="28" fill="${C.k}"/>`;
const LOCK=(t0,t1,x,y,w=120,o={})=>{A(Object.assign({t0:L(t0),t1,x,y,w,cls:'noshadow',z:58,enter:'drop',din:.55,float:0,exit:'fade',dout:.25,html:SV('-70 -90 140 200',padlock(o.c||C.o))},o));sfx(L(t0)+.45,'thud',.35)};
const KEYSVG=(tagHtml='',tc=C.o)=>SV('-280 -90 600 420',`<circle r="70" fill="none" stroke="${C.k}" stroke-width="26"/><rect x="60" y="-16" width="230" height="32" rx="10" fill="${C.k}"/><rect x="230" y="16" width="22" height="46" fill="${C.k}"/><rect x="270" y="16" width="20" height="34" fill="${C.k}"/>
 <path d="M-40 50 L-120 160" stroke="${C.k}" stroke-width="8"/><g transform="rotate(-12 -160 230)"><rect x="-250" y="150" width="190" height="150" rx="24" fill="${tc}" stroke="${C.k}" stroke-width="6"/><circle cx="-225" cy="175" r="12" fill="#fff" stroke="${C.k}" stroke-width="4"/>${tagHtml}</g>`);
const ISO=(x,y,fl,lit=-1,c=[C.lo,C.o,C.lo2],off=['#E6E6E6','#BDBDBD','#D0D0D0'],dt=null)=>{let s='';for(let i=0;i<fl;i++){const yy=y-i*70;const on=(lit<0||i<lit);const k=on?c:off;const a=dt!=null?` data-t="${(dt+i*.06).toFixed(2)}"`:'';
 s+=`<g${a}><path d="M${x} ${yy} l200 -100 l200 100 l-200 100z" fill="${k[0]}" stroke="${C.k}" stroke-width="5"/><path d="M${x} ${yy} v70 l200 100 v-70z" fill="${k[1]}" stroke="${C.k}" stroke-width="5"/><path d="M${x+200} ${yy+100} v70 l200 -100 v-70z" fill="${k[2]}" stroke="${C.k}" stroke-width="5"/>${on?`<path d="M${x+50} ${yy+40} l40 20 v26 l-40 -20z M${x+120} ${yy+75} l40 20 v26 l-40 -20z" fill="#FFF3C4" stroke="${C.k}" stroke-width="3"/>`:''}</g>`}return s};
const DOORSVG=(extra='')=>SV('0 0 340 620',`<rect width="340" height="620" fill="${C.k}"/><path d="M14 14 h312 v606 h-312z" fill="${C.wood}"/><rect x="50" y="60" width="240" height="200" rx="10" fill="none" stroke="${C.wood2}" stroke-width="8"/><rect x="50" y="320" width="240" height="240" rx="10" fill="none" stroke="${C.wood2}" stroke-width="8"/><circle cx="285" cy="330" r="16" fill="${C.y}" stroke="${C.k}" stroke-width="4"/>${extra}`);
const PERSON=(c)=>SV('-100 -200 200 260',`<circle cy="-130" r="62" fill="${c}"/><path d="M-95 50 q0-110 95-110 q95 0 95 110z" fill="${c}"/>`);

// ---------- world (whole reel): iso tiles drift + orange dust + logo chip + progress ----------
{let g='';for(let i=-24;i<44;i++){g+=`<path d="M${i*90} 2400 L${i*90+1500} 1534" stroke="${C.ch}" stroke-opacity=".16" stroke-width="2"/><path d="M${i*90} 2400 L${i*90-1500} 1534" stroke="${C.ch}" stroke-opacity=".16" stroke-width="2"/>`}
 A({t0:-1,t1:END+2,x:540,y:960,w:1080,cls:'noshadow',z:1,enter:'fade',din:.01,float:0,exit:'fade',dout:.01,
  html:`<div style="width:1080px;height:1920px;overflow:hidden;position:relative;background:linear-gradient(180deg,#fff 0%,#fff 55%,#FFF6EC 100%)"><svg class="tl" width="1200" height="2400" style="position:absolute;left:0;top:-480px">${g}</svg><div style="position:absolute;right:-260px;top:-260px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(255,176,102,.25),rgba(255,176,102,0) 65%)"></div></div>`,
  draw:(t,lt,o)=>{o.el.querySelector('.tl').style.transform=`translate(${-(t*7)%90}px,${(t*3.5)%45}px)`}});
 const dots=[...Array(22)].map((_,i)=>[(i*263)%1040+20,(i*397)%1800+60,4+i%3*3,.3+(i%5)*.12]);
 A({t0:-1,t1:END+2,x:540,y:960,w:1080,cls:'noshadow',z:2,enter:'fade',din:.01,float:0,html:`<svg width="1080" height="1920">${dots.map((d,i)=>`<circle class="ds" r="${d[2]}" fill="${C.o}" opacity=".22"/>`).join('')}</svg>`,
  draw:(t,lt,o)=>{o.el.querySelectorAll('.ds').forEach((e,i)=>{const d=dots[i];e.setAttribute('cx',d[0]+Math.sin(t*d[3]+i)*30);e.setAttribute('cy',(d[1]-t*18*d[3]+1920*4)%1920)})}});
 A({t0:-1,t1:END+2,x:150,y:84,w:240,cls:'chipw noshadow',z:80,enter:'fade',din:.01,float:0,html:`<span style="display:inline-block;background:${C.ch};color:#fff;font:800 30px/1 P;padding:16px 26px 12px;border-radius:999px">SRS Dwell</span>`});
 A({t0:-1,t1:END+2,x:540,y:1880,w:1000,cls:'noshadow',z:80,enter:'fade',din:.01,float:0,html:`<div style="height:10px;border-radius:5px;background:#EEE"><div class="pb" style="height:10px;border-radius:5px;background:${C.o};width:0"></div></div>`,
  draw:(t,lt,o)=>{o.el.querySelector('.pb').style.width=(clamp(t/END)*100)+'%'}});
}

// ---------- transition: flat door swings shut over the screen, then opens ----------
const DOOR=(t)=>{sfx(t-.4,'whoosh',.35);sfx(t-.02,'thud',.35);sfx(t+.08,'swoosh',.35);
  A({t0:t-.42,t1:t+.52,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   html:`<div style="width:1080px;height:1920px;perspective:2200px;overflow:hidden;position:relative"><div class="dr" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 50%;background:${C.wood};border:26px solid ${C.k};box-sizing:border-box">
    <div style="position:absolute;left:120px;top:160px;width:790px;height:640px;border:16px solid ${C.wood2};border-radius:20px;box-sizing:border-box"></div><div style="position:absolute;left:120px;top:960px;width:790px;height:780px;border:16px solid ${C.wood2};border-radius:20px;box-sizing:border-box"></div>
    <div style="position:absolute;right:90px;top:900px;width:70px;height:70px;border-radius:50%;background:${C.y};border:8px solid ${C.k}"></div>
    <div style="position:absolute;left:50%;top:420px;transform:translateX(-50%);background:${C.o};color:#fff;font:800 72px/1 P;padding:28px 50px 20px;border-radius:24px;border:6px solid ${C.k}">OC</div></div></div>`,
   draw:(tt,lt,oo)=>{const a=tt<t?-90*(1-E.out(clamp((tt-(t-.42))/.4))):-92*E.inout(clamp((tt-(t+.08))/.42));oo.el.querySelector('.dr').style.transform=`rotateY(${a}deg)`}});};

// ================= Promise · 0 - 9.6 : ₹95 लाख, key, resale, bank says no, OC =================
const tCC=T('CC म्हणजे');const tHk=L(tCC)+.2;
const tPach=T('पाच वर्षांनी'),tBank=T('खरेदीदाराची बँक'),tKaran=T('कारण बिल्डरने'),tOC=T('OC',tKaran);
X(0,L(tPach)+.05,540,420,820,`<div style="background:${C.k};color:#fff;border-radius:44px;padding:34px 20px 22px;font:900 160px/1.1 P">₹95 लाख</div>`,{enter:'zoom',din:.35,dy:0,z:50,sfx:'impact',sfxv:.5,exit:'up',dout:.3});
P(T('भरले'),L(tPach)+.05,540,650,'भरले ✓','g',{exit:'up',dout:.3});
A({t0:L(T('चावी')),t1:L(tPach)+.1,x:600,y:1150,w:760,cls:'noshadow',z:48,enter:'rise',din:.5,exit:'left',dout:.3,float:.6,html:KEYSVG(),sfx:'click',sfxv:.5,fn:(t,lt)=>({r:Math.sin(lt*2.2)*3})});
P(T('हातात'),L(tPach)+.05,540,1640,'चावी हातात ✓','g',{exit:'fade'});
P(tPach,L(tBank)+.1,540,300,'5 वर्षांनंतर','o',{st:'font-size:58px',exit:'up'});
X(tPach,L(tBank)+.1,420,980,360,DOORSVG(),{enter:'pop',din:.4,dy:0,z:42,exit:'left',dout:.3});
X(T('विकायला'),L(tBank)+.1,430,880,460,`<span style="display:inline-block;background:${C.y};border:6px solid ${C.k};border-radius:16px;padding:22px 44px 14px;font:900 96px/1 P;transform:rotate(-7deg)">SALE</span>`,{enter:'stamp',din:.3,fn:null,z:50,sfx:'stamp',sfxv:.4,exit:'left',dout:.3});
X(T('आणि खरेदीदाराची'),L(tBank)+.1,830,1340,260,PERSON(C.b)+`<div style="font:800 40px/1.4 P">खरेदीदार</div>`,{enter:'right',din:.45,dy:0,z:44,exit:'right',dout:.3});
{const tL=T('लोन नाही');
 X(tBank,L(tKaran)+.05,540,860,760,SV('0 0 760 700',`<path d="M40 240 L380 40 L720 240z" fill="${C.lo}" stroke="${C.k}" stroke-width="7"/><text x="380" y="200" font-size="64" font-weight="800" text-anchor="middle" font-family="P">BANK</text>${[110,250,390,530].map(x=>`<rect x="${x}" y="270" width="80" height="330" fill="#fff" stroke="${C.k}" stroke-width="7"/>`).join('')}<rect x="20" y="600" width="720" height="70" fill="${C.k}"/>`),{enter:'up',din:.45,dy:0,z:42,exit:'up',dout:.3,sfx:'swoosh',sfxv:.3});
 STAMP(tL,L(tKaran)+.05,540,1340,'लोन ✗',C.r,{fs:120,rot:-9});shake(L(tL)+.2,10);
 H(T('का',tL),L(tKaran)+.05,1640,`<span style="color:${C.o};font-size:130px">का?</span>`,{enter:'pop',din:.3,fn:null,sfx:'pop',sfxv:.4});
}
H(tKaran,tHk,300,'एक कागद नव्हता',{st:'font-size:76px'});
A({t0:L(tKaran),t1:tHk,x:620,y:960,w:860,cls:'noshadow',z:48,enter:'rise',din:.5,float:.5,exit:'fade',dout:.2,html:KEYSVG(),fn:(t,lt)=>({r:Math.sin(lt*2)*3})});
BLUR(L(tOC)-.05,tHk);
X(tOC,tHk,620,960,860,SV('-280 -90 600 420',`<g transform="rotate(-12 -160 230)"><rect x="-250" y="150" width="190" height="150" rx="24" fill="${C.o}" stroke="${C.k}" stroke-width="6"/><text x="-155" y="258" font-size="72" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">OC</text></g>`),{z:52,enter:'zoom',din:.3,dy:0,fn:null,sfx:'reveal',sfxv:.5});
LOCK(tOC+.25,tHk,340,1340,130,{z:53});
P(tOC+.3,tHk,540,1660,'OC = Occupancy Certificate','k',{st:'font-size:40px'});

// ================= V1 · 9.6 - 27 : CC vs OC, who issues, part OC =================
const tIm=T('इमारत मंजूर'),tEka=T('एका विंगला'),tMag=T('मग OC नसेल');DOOR(L(tMag));
{const t1=L(tIm)+.05;
 X(tCC,t1,540,560,880,`<div class="cd" style="height:640px;position:relative;text-align:left">
   <span class="pl y" style="position:absolute;left:36px;top:34px;font-size:56px;border:5px solid ${C.k}">CC</span>
   <div style="position:absolute;left:44px;top:200px;font:800 58px/1.35 P">बांधकाम<br>सुरू करायची<br>परवानगी</div>
   <div style="position:absolute;right:40px;top:110px;width:290px">${SV('0 0 300 460',`<path data-d="${(L(tCC)+.3).toFixed(2)}" data-dur=".7" d="M120 450 V60 h170 M120 110 h-100 M260 60 v120" stroke="${C.k}" stroke-width="14" fill="none"/><rect data-t="${(L(tCC)+.9).toFixed(2)}" x="236" y="180" width="48" height="40" fill="${C.y}" stroke="${C.k}" stroke-width="5"/>`)}</div>
   <span class="pl c" style="position:absolute;left:44px;bottom:36px;font-size:32px">भाग 1</span></div>`,{exit:'up'});
 X(T('OC म्हणजे'),t1,540,1330,880,`<div class="cd" style="height:640px;position:relative;text-align:left;border-color:${C.o}">
   <span class="pl o" style="position:absolute;left:36px;top:34px;font-size:56px;border:5px solid ${C.k}">OC</span>
   <div style="position:absolute;left:44px;top:200px;font:800 58px/1.35 P">राहायला<br>जायची<br>परवानगी</div>
   <div style="position:absolute;right:20px;top:170px;width:370px">${SV('0 0 420 460',ISO(10,330,3))}</div></div>`,{exit:'down'});
 PART({type:'sparks',t0:L(T('राहायला')),t1:L(T('राहायला'))+.6,n:14,seed:3,x:760,y:1330,speed:240,life:.7,color:C.o});sfx(L(T('राहायला')),'sparkle',.3);
}
{const t1=L(tEka)+.05,tm=L(T('मंजूर प्लॅनप्रमाणे'));
 H(tIm,t1,250,'मंजूर प्लॅनप्रमाणे पूर्ण?',{st:'font-size:66px'});
 X(tIm,t1,380,880,560,SV('0 0 600 760',ISO(100,660,6,-1,undefined,undefined,L(tIm))),{dy:0,enter:'fade',din:.2});
 const tk=['मंजूर प्लॅनप्रमाणे','पूर्ण झाली','हे तपासून'].map(w=>L(T(w))+.1);
 X(tm,t1,830,700,330,`<div class="cd" style="padding:24px 18px;border-radius:22px">${SV('0 0 280 330',tk.map((d,i)=>`<path data-d="${d.toFixed(2)}" data-dur=".3" d="M20 ${60+i*100} l30 30 l60 -60" stroke="${C.g}" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="130" y="${52+i*100}" width="130" height="18" rx="9" fill="#DDD"/>`).join(''))}</div>`,{enter:'right',din:.4,dy:0,sfx:'swoosh',sfxv:.3});
 tk.forEach(d=>sfx(d,'pen',.3));
 P(T('BMC'),t1,250,1400,'BMC','k',{st:'font-size:50px',w:400});P(T('NMMC'),t1,540,1400,'NMMC','k',{st:'font-size:50px',w:400});P(T('सिडको'),t1,830,1400,'सिडको','k',{st:'font-size:50px',w:400});
 X(T('मुंबईत',tIm),t1,250,1500,300,`<div class="nt2">मुंबई</div>`,{dy:10});X(T('नवी मुंबईत',tIm),t1,690,1500,500,`<div class="nt2">नवी मुंबई</div>`,{dy:10});
 P(T('OC देतं'),t1,540,1650,'तपासून → OC','o',{st:'font-size:50px'});
}
{const t1=L(tMag)-.3,tp=L(T('पार्ट OC'));
 H(tEka,t1,260,'पार्ट OC',{st:'font-size:96px'});
 A({t0:L(tEka),t1,x:540,y:960,w:1000,cls:'noshadow',z:42,enter:'fade',din:.3,float:0,exit:'fade',dout:.25,html:SV('0 0 1000 900',`<g>${ISO(60,780,7,0)}</g><g class="wl" opacity="0">${ISO(60,780,7)}</g><g>${ISO(540,780,7,0)}</g>`),
  draw:(t,lt,o)=>{o.el.querySelector('.wl').setAttribute('opacity',E.out(clamp((t-tp)/.35)))}});
 sfx(tp,'chime',.35);
 P(T('पार्ट OC'),t1,300,1540,'A विंग: पार्ट OC ✓','o',{st:'font-size:36px',w:520});
 P(T('पार्ट OC')+.4,t1,770,1540,'B विंग: OC नाही','k',{st:'font-size:36px',w:520});
 P(T('फक्त त्याच'),t1,540,1700,'OC फक्त त्याच भागासाठी','k',{st:'font-size:46px'});
}

// ================= Loop 1 · 27 - 29.7 : 4 padlocks drop =================
const tPani=T('पाणी मुंबईत');
{const t1=L(tPani)+.05;
 X(tMag,t1,540,1000,620,SV('0 0 440 520',ISO(20,420,4,-1,['#F6F6F6',C.o,C.lo2])),{dy:0,enter:'pop',din:.35,exit:'zoom',dout:.25});
 [[250,700],[430,640],[650,700],[830,640]].forEach(([x,y],i)=>LOCK(T('नेमकं')+i*.12,t1,x,y,120,{exit:'fade'}));
 H(T('काय अडकतं'),t1,1560,`<span style="color:${C.o};font-size:96px">काय अडकतं?</span>`,{enter:'pop',din:.3,fn:null});
}

// ================= V2 · 29.7 - 47.6 : पाणी, कर, रिसेल लोन, conveyance clock, दंड =================
const tNantar=T('नंतर OC'),tMagB=T('मग बिल्डर');DOOR(L(tMagB));
{const t1=L(tNantar)+.05,tPas=L(T('OC पासूनच'));
 const card=(t0,x,y,inner,lab)=>{X(t0,t1,x,y,440,`<div class="cd" style="height:500px;position:relative">${inner}<div style="position:absolute;left:0;right:0;bottom:30px;font:800 46px/1.3 P">${lab}</div></div>`,{enter:'pop',din:.35,fn:null,sfx:'pop',sfxv:.35,exit:'fade'});LOCK(t0+.35,t1,x+170,y-215,80,{z:62})};
 const tPa=tPani,tMa=T('मालमत्ता'),tRe=T('रिसेलला'),tSo=T('सोसायटीच्या नावावर');
 card(tPa,290,620,`<div style="padding-top:60px;width:260px;margin:0 auto">${SV('0 0 260 260',`<path d="M30 70 h150 v50 h-50 v60" stroke="${C.k}" stroke-width="26" fill="none" stroke-linejoin="round"/><rect x="60" y="40" width="40" height="60" rx="8" fill="${C.k}"/><circle class="drp" cx="130" cy="215" r="18" fill="${C.b}"/>`)}</div>`,'पाणी');
 P(T('मुंबईत',tPa),t1,290,320,'मुंबई','c',{st:'font-size:34px',w:400});
 P(T('जास्त दराने'),t1,290,910,'जास्त दर ₹↑','r',{st:'font-size:30px;padding:10px 26px 8px',w:440});
 card(tMa,790,620,`<div style="padding-top:50px;width:240px;margin:0 auto">${SV('0 0 240 280',`<rect x="20" y="10" width="200" height="260" rx="10" fill="#fff" stroke="${C.k}" stroke-width="6"/>${[0,1,2,3].map(i=>`<rect x="50" y="${50+i*40}" width="${140-i*20}" height="14" rx="7" fill="#DDD"/>`).join('')}<g data-t="${(L(T('दंडासह'))).toFixed(2)}"><g transform="rotate(-14 120 220)"><rect x="40" y="185" width="160" height="70" rx="10" fill="#fff" stroke="${C.r}" stroke-width="8"/><text x="120" y="238" font-size="46" font-weight="900" fill="${C.r}" text-anchor="middle" font-family="P">दंड</text></g></g>`)}</div>`,'मालमत्ता कर');
 sfx(L(T('दंडासह')),'stamp',.4);
 card(tRe,290,1200,`<div style="padding-top:120px;font:900 100px/1 P;color:${C.r}">लोन ✗</div><div style="margin-top:30px" class="nt2">खरेदीदाराची बँक</div>`,'रिसेल');
 card(tSo,790,1200,`<div style="padding-top:44px;width:250px;margin:0 auto">${SV('0 0 250 250',`<circle cx="125" cy="125" r="105" fill="#fff" stroke="${C.k}" stroke-width="10"/>${[...Array(12)].map((_,i)=>`<path d="M125 30 v16" stroke="${C.k}" stroke-width="6" transform="rotate(${i*30} 125 125)"/>`).join('')}<g class="hm"><path d="M125 125 v-70" stroke="${C.o}" stroke-width="12" stroke-linecap="round"/></g><path d="M125 125 h50" stroke="${C.k}" stroke-width="10" stroke-linecap="round"/><circle cx="125" cy="125" r="10" fill="${C.k}"/>`)}</div>`,'conveyance');
 NOW(L(tPa),t1,(t)=>{document.querySelectorAll('.hm').forEach(e=>e.setAttribute('transform',`rotate(${t>tPas?(t-tPas)*220:0} 125 125)`));
   document.querySelectorAll('.drp').forEach(e=>{const p=(t*1.4)%1;e.setAttribute('cy',190+p*50);e.setAttribute('opacity',1-p)})});
 sfx(tPas,'clock',.35);
 N(T('जमीन म्हणजे'),t1,1560,'सोसायटीच्या नावावर जमीन');
 P(tPas,t1,540,1650,'घड्याळ OC पासूनच सुरू','o',{st:'font-size:46px'});
 P(tPas+.6,t1,540,1765,'RERA कलम 17: OC + 3 महिने','k',{st:'font-size:34px'});
}
{const t1=L(tMagB)-.3,tK=L(T('खिशातून'));
 H(tNantar,t1,330,'नंतर OC घ्यायचा तर',{st:'font-size:68px'});
 STAMP(T('दंड',tNantar),t1,540,720,'दंड',C.r,{fs:150,rot:-8,w:600});
 X(tNantar+.4,t1,540,1220,560,SV('0 0 560 420',`${[0,1,2].map(i=>`<g class="nt" data-i="${i}"><rect x="${120+i*40}" y="20" width="160" height="90" rx="8" fill="#8BD3A4" stroke="${C.k}" stroke-width="5"/><text x="${200+i*40}" y="80" font-size="44" font-weight="800" text-anchor="middle" font-family="P">₹</text></g>`).join('')}<rect x="30" y="60" width="500" height="320" rx="40" fill="${C.wood2}" stroke="${C.k}" stroke-width="8"/><rect x="330" y="170" width="200" height="110" rx="24" fill="${C.wood}" stroke="${C.k}" stroke-width="8"/><circle cx="380" cy="225" r="16" fill="${C.y}"/>`),
  {enter:'pop',din:.35,fn:null,draw2:(t,lt,o)=>{o.el.querySelectorAll('.nt').forEach(e=>{const i=+e.dataset.i;const p=clamp((t-tK-i*.15)/.6);e.setAttribute('transform',`translate(0,${-p*260}) rotate(${p*(i-1)*20} 280 60)`);e.setAttribute('opacity',1-p)})}});
 sfx(tK,'coins',.35);
 P(tK,t1,540,1560,'सोसायटीच्या खिशातून','o',{st:'font-size:52px'});
}

// ================= Loop 2 + V3 · 47.6 - 70 : ताबा? नाही. RERA 11(4)(b), मोफा, SC 2022, NMMC list =================
const tNahi=T('नाही RERA'),tSC=T('सुप्रीम कोर्ट'),tNM=T('नवी मुंबईत तर'),tMhanun=T('म्हणून ताबा');DOOR(L(tMhanun));
{const t1=L(tSC)-.05;
 H(tMagB,t1,250,'OC शिवाय ताबा?',{st:'font-size:76px'});
 X(tMagB,t1,560,700,300,DOORSVG(),{enter:'pop',din:.35,dy:0,fn:null});
 A({t0:L(tMagB),t1,x:330,y:1020,w:400,cls:'noshadow',z:50,enter:'left',din:.5,float:0,html:KEYSVG(`<text x="-155" y="258" font-size="80" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">?</text>`,C.k),
  fn:(t)=>{const a=clamp((t-L(T('ताबा देऊ')))/.8),b=clamp((t-L(tNahi))/.35);return {dx:E.out(a)*110-E.out(b)*150,r:b>0&&b<1?Math.sin(b*Math.PI*3)*8:0}}});
 sfx(L(tNahi),'buzz',.35);
 STAMP(tNahi,t1,760,1060,'नाही',C.r,{fs:100,rot:-6,w:420});
 P(T('RERA कलम'),t1,540,1290,'RERA कलम 11(4)(b)','k',{st:'font-size:46px'});
 P(T('जबाबदारी'),t1,540,1420,'OC घेणं = बिल्डरची जबाबदारी','o',{st:'font-size:42px'});
 STAMP(T('मोफा'),t1,540,1600,'मोफा: OC शिवाय ताबा नाही',C.r,{fs:52,rot:-4,w:1000});
 N(T('ताबा नाही',T('मोफा'))+.8,t1,1760,'OC आल्यावर 2 महिन्यांत ताबा घेणं खरेदीदाराचं काम (RERA 19(10))');
}
{const t1=L(tNM)-.05,tB=L(T('बावीस'));
 X(tSC,t1,540,700,860,`<div class="cd" style="padding:40px 30px 44px">${SV('0 0 500 300',`<g class="gv"><rect x="150" y="40" width="240" height="80" rx="16" fill="${C.wood}" stroke="${C.k}" stroke-width="6" transform="rotate(-25 270 80)"/><rect x="260" y="90" width="28" height="200" rx="8" fill="${C.wood2}" stroke="${C.k}" stroke-width="5" transform="rotate(-25 270 80)"/></g><rect x="40" y="250" width="220" height="40" rx="10" fill="${C.wood}" stroke="${C.k}" stroke-width="5"/>`)}
  <div style="font:900 72px/1.3 P;margin-top:10px">सुप्रीम कोर्ट</div><div class="yr" style="font:900 96px/1.1 P;color:${C.o}">2022</div></div>`,{enter:'pop',din:.4,fn:null,sfx:'whoosh',sfxv:.3,
  draw2:(t,lt,o)=>{const p=clamp((t-tB+.1)/.25);o.el.querySelector('.gv').setAttribute('transform',`rotate(${p<1?Math.sin(p*Math.PI)*-25:0} 150 270)`);o.el.querySelector('.yr').style.opacity=t>tB-.05?1:0}});
 sfx(tB+.05,'impact',.5);punch(tB+.05,.03);
 P(T('सेवेतली'),t1,540,1250,'OC न घेणं = सेवेतली कमतरता','k',{st:'font-size:44px'});
 P(T('भरपाई'),t1,540,1400,'भरपाई मागता येते ✓','g',{st:'font-size:56px'});
 N(T('भरपाई'),t1,1560,'Samruddhi CHS v. Mumbai Mahalaxmi Construction · 11 जाने 2022');
}
{const t1=L(tMhanun)-.3,tN=L(T('दोन हजारांहून'));
 P(tNM,t1,540,320,'नवी मुंबई · NMMC','k',{st:'font-size:54px'});
 X(tNM+.3,t1,540,980,860,`<div class="cd" style="height:880px;position:relative;overflow:hidden;text-align:left"><div style="position:absolute;left:40px;top:34px;font:800 40px/1.3 P">OC शिवाय राहत असलेल्या इमारती</div>
   <div class="ls" style="position:absolute;left:40px;right:40px;top:120px">${[...Array(40)].map((_,i)=>`<div style="display:flex;gap:16px;align-items:center;height:56px"><span style="font:700 26px/1 P;color:${C.gr};width:70px">${i+1}</span><span style="flex:1;height:18px;border-radius:9px;background:#E4E4E4;max-width:${420+((i*137)%260)}px"></span><span style="width:26px;height:26px;border-radius:6px;background:${C.o}"></span></div>`).join('')}</div>
   <div style="position:absolute;left:0;right:0;bottom:0;height:200px;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 60%)"></div></div>`,
  {enter:'up',din:.45,dy:0,fn:null,sfx:'paper',sfxv:.4,draw2:(t,lt,o)=>{o.el.querySelector('.ls').style.transform=`translateY(${-Math.min(lt,6)*260}px)`}});
 BLUR(tN-.05,t1);
 A({t0:tN,t1,x:540,y:1160,w:900,cls:'chipw noshadow',z:55,enter:'zoom',din:.35,float:0,exit:'fade',dout:.25,html:`<div style="font:900 230px/1 P;color:${C.o};text-shadow:0 10px 0 rgba(0,0,0,.12)" class="cn">0</div><div style="font:800 52px/1.3 P;margin-top:10px">इमारतींची यादी</div>`,
  draw:(t,lt,o)=>{o.el.querySelector('.cn').textContent=Math.round(2111*E.out(clamp(lt/1.2))).toLocaleString('en-IN')}});
 sfx(tN,'ticks',.35);sfx(tN+1.2,'ding',.35);
 N(T('यादीच'),t1,1560,'मुंबई उच्च न्यायालयाच्या आदेशानंतर NMMC ची यादी (2025)');
}

// ================= CTA · 70.4 - END : 2 steps, MahaRERA, Form 4 ≠ OC, share, parts 1-2, follow =================
const tHa=T('हा व्हिडिओ'),tFo=L(T('आत्ताच फॉलो'));
{const t1=L(tHa)-.05,tOk=L(T('OC आहे का')),tD=L(T('डॉक्युमेंट्समध्ये'));
 H(tMhanun,t1,250,'ताबा घेण्याआधी 2 गोष्टी',{st:'font-size:68px'});
 P(T('बिल्डरकडे'),t1,540,410,'1. बिल्डरकडे OC ची कॉपी मागा','k',{st:'font-size:42px'});
 P(T('महारेरा'),t1,540,530,'2. महारेरा वर तपासा','o',{st:'font-size:42px'});
 X(T('महारेरा'),t1,540,1120,500,`<div style="width:500px;height:900px;border-radius:60px;background:${C.k};padding:60px 22px;box-sizing:border-box"><div style="background:#fff;height:100%;border-radius:30px;padding:30px 24px;box-sizing:border-box;text-align:left">
   <img src="a/logo_maharera.png" style="height:80px;display:block;margin:0 auto 18px"><div style="font:800 30px/1.3 P;color:${C.gr}">Project → <span data-t="${tD.toFixed(2)}">Documents</span></div>
   ${['Building Plan','Commencement Certificate','Form 4 (Architect)'].map((d,i)=>`<div data-t="${(tD+.15*i).toFixed(2)}" style="margin-top:16px;padding:14px 18px;border-radius:16px;background:#F3F3F3;font:700 28px/1.2 P">📄 ${d}</div>`).join('')}
   <div data-t="${tOk.toFixed(2)}" style="margin-top:16px;padding:16px 18px;border-radius:16px;background:#E8F7EE;border:4px solid ${C.g};font:800 34px/1.2 P;color:${C.g}">📄 Occupancy Certificate ✓</div></div></div>`,{enter:'up',din:.45,dy:0,fn:null,sfx:'swoosh',sfxv:.3});
 sfx(tOk,'ding',.35);
 STAMP(T('आर्किटेक्टचं'),t1,540,1690,'आर्किटेक्टचं सर्टिफिकेट ≠ OC',C.r,{fs:46,rot:-3,w:1000});
}
{const t1=tFo;
 X(tHa,t1,600,620,700,KEYSVG(`<text x="-155" y="252" font-size="56" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">OC ✓</text>`,C.g),{enter:'rise',din:.5,fn:(t,lt)=>({r:Math.sin(lt*2)*3})});
 H(T('ताबा घेणाऱ्या'),t1,1080,'ताबा घेणाऱ्या मित्राला',{st:'font-size:64px'});
 A({t0:L(T('पाठवा',tHa)),t1,x:540,y:1240,w:600,cls:'chipw noshadow',z:46,enter:'pop',din:.35,float:0,html:`<span class="pl o" style="font-size:60px">पाठवा ↗</span>`,sfx:'pop',sfxv:.5,fn:(t,lt)=>({dx:Math.sin(lt*5)*6})});
 P(T('CC चे दोन्ही'),t1,300,1480,'भाग 1: CC','y',{st:'font-size:40px;border:5px solid #0F0F0F',w:500});
 P(T('दोन्ही भाग'),t1,750,1480,'भाग 2: मंजूर प्लॅन','b',{st:'font-size:40px',w:560});
 N(T('पेजवर आहेत'),t1,1590,'दोन्ही भाग पेजवर आहेत');
}
// ================= Outro : logo + Follow + sources =================
A({t0:tFo,t1:END+1,x:540,y:640,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#fff;border-radius:30px;padding:40px 46px;border:6px solid ${C.k};box-shadow:10px 12px 0 rgba(0,0,0,.10)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(tFo+.1,END+1,L(T('फॉलो')),{y:1000,w:560,fs:38,col:C.o,label:'आमच्या पेजला Follow करा →'});
X(tFo+.3,END+1,540,1340,880,`<div style="font:600 24px/1.5 P;color:${C.gr}">RERA 2016 कलम 11(4)(b), 17, 19(10) · मोफा 1963 कलम 3 · MMC कायदा कलम 353A · UDCPR 2020 · सुप्रीम कोर्ट 11 जाने 2022 · NMMC यादी 2025 · 12 डिसें 2026 पर्यंत · माहितीसाठी, कायदेशीर सल्ला नाही</div>`,{dy:10});
}
