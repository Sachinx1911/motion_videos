// नदीखालचा तिसरा बोगदा: TBM नाही, मग कसा खोदला (15 Dec 2026). Look "Work-face" on the house page (look.md, storyboard OK by the user).
// White page + dot grid, logo plate + section chip, white cards. Colours by meaning: charcoal = rock, warm grey = sprayed concrete,
// steel blue = pipes / arch / bolts, aqua = water only, red = no / danger, green = sealed / steady, navy = headings.
// Every element at its spoken word minus 0.12 s (L). Times come from site/cues.js through Q('script words').
// Calm motion: soft fade-rise, no punch / shake / float, no progress bar. Steps 1-4 play on ONE stage card (the tunnel face) that changes with the voice.
const C={ink:'#27272A',nv:'#1E3A8A',nvL:'#E0E7FF',red:'#DC2626',redL:'#FEE2E2',grn:'#16A34A',grnL:'#DCFCE7',th:'#A8977F',sl:'#52525B',ln:'#E4E4E7',
 aq:'#39B8D8',aqD:'#1E8FAE',rock:'#3A3F47',rockL:'#565C66',shot:'#C9C4BA',shotD:'#8F897D',st:'#2F6FB7',stL:'#DCE9F7',dk:'#15181D',gy:'#9AA1AB',ex:'#F2B90F'};
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
{const st=document.createElement('style');st.textContent=`
#root{background:#F6F5F1!important;color:${C.ink}}
#grid{display:block!important;position:absolute;inset:-120px;opacity:.7!important;background-image:radial-gradient(rgba(168,151,127,.38) 2.5px,transparent 3px)!important;background-size:54px 54px!important;-webkit-mask-image:none!important}
#spot,#tint,#vig{display:none!important}#grain{opacity:.02!important}
.cd{background:#fff;border:3px solid ${C.th};border-radius:26px;box-shadow:0 22px 44px rgba(39,39,42,.12),0 3px 10px rgba(39,39,42,.06);color:${C.ink};text-align:center}
.cs{overflow:hidden;line-height:0}.cs svg{display:block}
.pl{display:inline-block;border-radius:999px;padding:16px 34px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 12px 26px rgba(39,39,42,.15)}
.pl.k{background:${C.ink};color:#fff}.pl.r{background:${C.red};color:#fff}.pl.g{background:${C.grn};color:#fff}.pl.n{background:${C.nv};color:#fff}.pl.s{background:${C.st};color:#fff}.pl.w{background:#fff;color:${C.ink};border:3px solid ${C.th}}
.hd{font:900 60px/1.5 P;color:${C.ink};text-align:center}
.nb{display:inline-flex;width:88px;height:88px;border-radius:50%;background:${C.nv};color:#fff;font:900 56px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:20px}
.rv{display:inline-block}.rvb{display:block}
.sl{border-radius:26px;border:4px dashed #B8BCC4;background:#fff;height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box}
.sl .n{font:900 64px/1.1 P;color:#B8BCC4}.sl .l{font:800 30px/1.5 P;color:#fff;opacity:0;white-space:nowrap}
svg text{font-family:P}
`;document.head.appendChild(st)}

// ---------- drawings ----------
const TX=(x,y,s,fs=38,fill=C.ink,ex='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${fill}" ${ex}>${s}</text>`;
const AR=(x1,y1,x2,y2,col,sw=12,ex='')=>{const a=Math.atan2(y2-y1,x2-x1),h=sw*2.4,bx=x2-Math.cos(a)*h,by=y2-Math.sin(a)*h,px=Math.sin(a)*h*.75,py=-Math.cos(a)*h*.75;
  return `<g ${ex}><path d="M${x1} ${y1} L${bx} ${by}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${x2} ${y2} L${bx+px} ${by+py} L${bx-px} ${by-py} Z" fill="${col}"/></g>`};
const BAD=(cx,cy,ok,r=30,ex='')=>`<g ${ex}><circle cx="${cx}" cy="${cy}" r="${r}" fill="${ok?C.grn:C.red}" stroke="#fff" stroke-width="5"/>${ok?`<path d="M${cx-r*.45} ${cy+r*.05} l${r*.3} ${r*.3} ${r*.6} -${r*.65}" fill="none" stroke="#fff" stroke-width="${r*.24}" stroke-linecap="round" stroke-linejoin="round"/>`
  :`<path d="M${cx-r*.38} ${cy-r*.38} l${r*.76} ${r*.76} M${cx+r*.38} ${cy-r*.38} l-${r*.76} ${r*.76}" stroke="#fff" stroke-width="${r*.24}" stroke-linecap="round"/>`}</g>`;
// horseshoe (closed) and its open outline (left foot -> arch -> right foot)
const SH=(cx,yb,w,h)=>`M${cx-w/2} ${yb} V${yb-h+w/2} A${w/2} ${w/2} 0 0 1 ${cx+w/2} ${yb-h+w/2} V${yb} Z`;
const SHO=(cx,yb,w,h)=>`M${cx-w/2} ${yb} V${yb-h+w/2} A${w/2} ${w/2} 0 0 1 ${cx+w/2} ${yb-h+w/2} V${yb}`;
const CRK=(w,y0,h,seed=3)=>{const R=rnd(seed);let s='';for(let i=0;i<Math.round(w*h/30000);i++){const x=R()*w,y=y0+R()*h;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} l26 14 l-10 22" fill="none" stroke="${C.rockL}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}return s};
const RIV=(w,h,lab=1)=>`<rect width="${w}" height="${h}" fill="${C.aq}"/><path d="M0 ${h*.42} ${Array.from({length:Math.ceil(w/88)},()=>'q22 -12 44 0 t44 0').join(' ')}" stroke="#BDEBF6" stroke-width="5" fill="none"/>${lab?`<text x="28" y="${h*.86}" font-size="36" font-weight="800" fill="#fff">मिठी नदी</text>`:''}`;
const DROP=(cls,x,y,r=18)=>`<path class="${cls}" d="M0 ${-r*1.6} C${r*.9} ${-r*.3} ${r} ${r*.3} 0 ${r} C${-r} ${r*.3} ${-r*.9} ${-r*.3} 0 ${-r*1.6}Z" fill="${C.aq}" stroke="#fff" stroke-width="3" transform="translate(${x} ${y})" opacity="0"/>`;
const TRN=(col)=>`<g><rect x="0" y="0" width="400" height="92" rx="22" fill="${col}" stroke="${C.ink}" stroke-width="5"/>${[0,1,2,3].map(i=>`<rect x="${30+i*90}" y="20" width="66" height="36" rx="7" fill="#fff"/>`).join('')}<circle cx="80" cy="96" r="15" fill="${C.ink}"/><circle cx="320" cy="96" r="15" fill="${C.ink}"/></g>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const q=(ph,af=-1)=>{try{return Q(ph,af)}catch(e){console.error(e.message);return Math.max(af,0)}};
const tV=78.47,END=81;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
const dive=(t,lt,o)=>({s:lerp(.9,1,E.out(clamp(lt/.5)))*(1+.12*E.in3(clamp((t-(o.t1-o.dout))/o.dout)))});
// children with data-t fade-rise in, data-d paths draw (absolute voice-minus-L times); o.anim(t,el) = extra per-frame drawing
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);o.dw=[...o.el.querySelectorAll('[data-d]')].map(e=>[e,+e.dataset.d]);
    for(const [e] of o.dw){e.style.strokeDasharray='1'}}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px)`}
  for(const [e,dt] of o.dw){e.style.strokeDashoffset=1-E.inout(clamp((t-dt)/.55))}
  if(o.anim)o.anim(t,o.el)};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.55,exit:'fade',dout:.3,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||900,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45},o));
const SC=(t0,t1,y,w,svg,o={})=>X(t0,t1+.18,o.x||540,y,w,`<div class="cd cs">${svg}</div>`,Object.assign({fn:dive,exit:'fade',dout:.32,z:30,sfx:'whoosh_deep',sfxv:.16},o));
const BIG='font-size:54px;padding:20px 44px 14px';
const HEAD=(tN,tT,t1,n,title)=>X(tN,t1,540,455,1000,`<div class="hd"><span class="nb">${n}</span><span class="rv" data-t="${L(tT)}" style="font-size:76px;color:${C.nv}">${title}</span></div>`,{dy:-30,z:44,sfx:'pop_ui',sfxv:.22});
const $=(el,s)=>el.querySelector(s),$$=(el,s)=>[...el.querySelectorAll(s)];
const sub=(a,b,t)=>E.inout(clamp((t-a)/(b-a)));
const op=(t,a,b=1e9,d=.35)=>E.out(clamp((t-a)/d))*(1-clamp((t-b)/.3));
const so=(e,v)=>{if(e)e.style.opacity=v};

// ---------- cue times ----------
const tTw=q('तुम्हाला वाटेल'),tAct=q('पण ॲक्च्युअली'),tPur=q('हा बोगदा जादा'),tWhy=q('मग इथे'),tSt=q('म्हणून इथे'),t1s=q('नंबर एक'),t2s=q('नंबर दोन'),tLp=q('पण थांबा'),
 t3s=q('नंबर तीन'),t4s=q('नंबर चार'),tRec=q('छत्री',65),tC=q('नदीखाली',70),tF=q('आणि अशा');

// ---------- HUD: logo chip, note, section chip ----------
A({parent:hud(),t0:-.5,t1:L(tF),x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid ${C.th};border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(39,39,42,.10)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:L(tF),x:520,y:300,w:400,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.sl};text-align:left">मुंबई Metro 3 · BKC स्टेशन<br>आकडे 15 डिसें 2026 पर्यंत</div>`});
{const pc=(n,tx)=>`<div style="background:${C.nv};color:#fff;border-radius:999px;padding:14px 0 8px;text-align:center;font:900 34px/1.2 P;white-space:nowrap">${n}<span style="color:#C7D2FE"> · ${tx}</span></div>`;
 A({parent:hud(),t0:L(t1s),t1:L(tRec),x:870,y:300,w:270,cls:'noshadow',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:pc(1,'छत्री'),
  texts:[[0,pc(1,'छत्री')],[L(t2s),pc(2,'छोटा घास')],[L(t3s),pc(3,'फवारा')],[L(t4s),pc(4,'नजर')]]});}

// ================= 1 · HOOK 0 - 5.8 : river, rock, "153 मीटर", TBM ✗, "मग खोदला कसा?" =================
{const t1=L(tTw),tN=q('एकशे'),tM=q('मीटरचा'),tB=q('बोगदा'),tT=q('TBM'),tS=q('मशीनशिवाय'),tMg=q('मग खोदला'),tK=q('कसा');
 X(0,t1,540,455,1000,`<div class="hd" style="font-size:78px;line-height:1.3;color:${C.nv}">मिठी <span class="rv" data-t="${L(q('नदीखाली'))}" style="color:${C.aqD}">नदीखाली</span></div>`,{dy:0,din:.2});
 SC(0,t1,1030,940,`<svg viewBox="0 0 940 820" width="100%">
  ${RIV(940,110)}<rect y="110" width="940" height="710" fill="${C.rock}"/>${CRK(940,130,670,7)}
  <path d="${SH(470,770,380,414)}" fill="${C.rock}"/>
  <clipPath id="hk"><rect class="hkr" x="270" y="350" width="400" height="0"/></clipPath><path d="${SH(470,770,380,414)}" fill="${C.dk}" clip-path="url(#hk)"/>
  <path d="${SH(470,770,380,414)}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 14"/>
  <g data-t="${L(tN)}">${TX(470,590,'153',170,'#fff','font-weight="900"')}</g>
  <g data-t="${L(tM)}">${TX(470,690,'मीटर',76,'#fff')}</g>
  <g data-t="${L(tT)}"><circle cx="800" cy="430" r="84" fill="${C.rock}" stroke="${C.shot}" stroke-width="12"/><path d="M800 346 V514 M716 430 H884 M741 371 L859 489 M859 371 L741 489" stroke="${C.shot}" stroke-width="8"/><circle cx="800" cy="430" r="22" fill="${C.shot}"/>
   <rect x="722" y="540" width="156" height="66" rx="33" fill="#fff"/>${TX(800,588,'TBM',42,C.ink)}</g>
  ${BAD(872,356,false,36,`data-t="${L(tS)}"`)}
  <g data-t="${L(tK)}"><circle cx="140" cy="430" r="78" fill="#fff"/>${TX(140,472,'?',120,C.nv,'font-weight="900"')}</g>
 </svg>`,{dy:0,din:.25,sfx:null,anim:(t,el)=>{$(el,'.hkr').setAttribute('height',430*sub(L(tB),L(tB)+.5,t))}});
 P(tMg,t1,540,1545,`मग खोदला <span class="rv" data-t="${L(tK)}">कसा?</span>`,'n',{st:BIG,sfx:'pop_ui',sfxv:.25});
 sfx(L(tN),'pop_ui',.25);
}

// ================= 2 · TWIST 5.8 - 16.1 : two TBM tunnels BKC → धारावी, a third short one =================
{const t0=tTw,t1=L(tPur),tEq=q('म्हणजे TBM'),tB=q('BKC'),tD=q('धारावी'),t2=q('दोन बोगदे'),tTs=q('तसेच'),t3=q('तिसरा'),tPd=q('पद्धत'),tU=q('उलटी');
 X(t0,L(tAct),540,455,1000,`<div class="hd" style="font-size:68px;color:${C.nv}">मेट्रोचा बोगदा <span class="rv" data-t="${L(tEq)}" style="color:${C.ink}">= TBM</span></div>`,{dy:-24});
 X(tAct,t1,540,455,1000,`<div class="hd" style="font-size:68px;color:${C.red}">पण ॲक्च्युअली…</div>`,{dy:-24,sfx:'pop_ui',sfxv:.2});
 SC(t0,t1,1010,940,`<svg viewBox="0 0 940 760" width="100%"><rect width="940" height="760" fill="#fff"/>
  <g data-t="${L(tB)}"><rect x="420" y="40" width="150" height="680" fill="${C.aq}" opacity=".9"/><path d="M450 60 q12 22 0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44 t0 44" stroke="#BDEBF6" stroke-width="5" fill="none"/>${TX(495,96,'मिठी',34,'#fff')}</g>
  <path data-d="${L(t2)}" pathLength="1" d="M230 250 H760" stroke="${C.gy}" stroke-width="52" stroke-linecap="round" fill="none"/>
  <path data-d="${L(t2)+.25}" pathLength="1" d="M230 370 H760" stroke="${C.gy}" stroke-width="52" stroke-linecap="round" fill="none"/>
  <g data-t="${L(tTs)}">${TX(690,264,'TBM',34,'#fff')}${TX(690,384,'TBM',34,'#fff')}</g>
  <path data-d="${L(t3)}" pathLength="1" d="M230 540 H520" stroke="${C.st}" stroke-width="60" stroke-linecap="round" fill="none"/>
  <g data-t="${L(t3)+.35}">${TX(360,554,'तिसरा बोगदा',36,'#fff')}</g>
  <g data-t="${L(tB)}"><rect x="40" y="170" width="200" height="460" rx="24" fill="${C.nv}"/>${TX(140,420,'BKC',64,'#fff','font-weight="900"')}</g>
  <g data-t="${L(tD)}"><rect x="750" y="180" width="160" height="260" rx="24" fill="${C.nv}"/>${TX(830,324,'धारावी',40,'#fff')}</g>
 </svg>`,{});
 P(tPd,t1,540,1480,`पद्धत <span class="rv" data-t="${L(tU)-.4}">पूर्ण उलटी</span>`,'s',{st:BIG,sfx:'pop_ui',sfxv:.25});
}

// ================= 3 · PURPOSE 16.1 - 20.6 : spare train parks, broken train moves aside =================
{const t0=tPur,t1=L(tWhy),tJ=q('जादा'),tU=q('उभी'),tBg=q('बिघडलेली'),tBj=q('बाजूला');
 X(t0,t1,540,455,1000,`<div class="hd" style="font-size:72px;color:${C.nv}">हा बोगदा…</div>`,{dy:-24});
 const cardT=(col,lab,tl,warn)=>`<svg viewBox="0 0 900 330" width="100%"><rect width="900" height="330" fill="#fff"/>
   <g data-t="${tl}">${TX(450,84,lab,60,col,'font-weight="900"')}</g>
   <path d="M40 286 H860" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>${Array.from({length:14},(_,i)=>`<path d="M${70+i*60} 286 v18" stroke="${C.sl}" stroke-width="6"/>`).join('')}
   <g class="tr" transform="translate(-420 166)">${TRN(col==C.red?C.gy:col)}${warn?`<path d="M430 96 l44 -78 l44 78Z" fill="${C.red}" stroke="#fff" stroke-width="5"/>${TX(474,86,'!',44,'#fff','font-weight="900"')}`:''}</g></svg>`;
 SC(tJ,t1,850,900,cardT(C.grn,'जादा गाडी उभी',L(tJ),0),{anim:(t,el)=>$(el,'.tr').setAttribute('transform',`translate(${lerp(-420,250,sub(L(tJ),L(tU)+.5,t))} 166)`)});
 SC(tBg,t1,1250,900,cardT(C.red,'बिघडलेली गाडी बाजूला',L(tBg),1),{anim:(t,el)=>$(el,'.tr').setAttribute('transform',`translate(${lerp(-540,190,sub(L(tBg),L(tBj)+.7,t))} 166)`)});
}

// ================= 4 · WHY NO TBM 20.6 - 30.6 : round vs horseshoe, 5.5 m × 6 m, short =================
{const t0=tWhy,t1=L(tSt),tKa=q('का नाही',t0),tG=q('गोल'),tH=q('घोड्याच्या'),tW=q('साडेपाच'),tR=q('रुंद'),tS=q('सहा',27),tUn=q('उंच'),tLn=q('लांबीला'),tLh=q('लहान');
 X(t0,t1,540,455,1000,`<div class="hd" style="font-size:72px;color:${C.nv}">इथे TBM <span class="rv" data-t="${L(tKa)}" style="color:${C.red}">का नाही?</span></div>`,{dy:-24});
 SC(q('ते मशीन',t0),t1,1000,940,`<svg viewBox="0 0 940 760" width="100%"><rect width="940" height="760" fill="#fff"/>
  <g data-t="${L(tG)}"><circle cx="230" cy="330" r="150" fill="${C.dk}" stroke="${C.gy}" stroke-width="24"/>${TX(230,580,'TBM = गोल',46,C.ink)}</g>
  <g data-t="${L(tH)}"><path d="${SH(660,480,300,328)}" fill="${C.dk}" stroke="${C.st}" stroke-width="20" stroke-linejoin="round"/></g>
  <g data-t="${L(q('नालेसारखा'))}">${TX(660,128,'नालेसारखा',46,C.st)}</g>
  <g data-t="${L(tW)}"><path d="M510 540 H810 M510 520 V560 M810 520 V560" stroke="${C.nv}" stroke-width="8" stroke-linecap="round"/>${TX(660,612,'5.5 मीटर',52,C.nv,'font-weight="900"')}</g>
  <g data-t="${L(tR)}">${TX(660,668,'रुंद',38,C.sl)}</g>
  <g data-t="${L(tS)}"><path d="M860 152 V480 M840 152 H880 M840 480 H880" stroke="${C.nv}" stroke-width="8" stroke-linecap="round"/><rect x="752" y="268" width="170" height="124" rx="20" fill="#fff" stroke="${C.nv}" stroke-width="5"/>${TX(837,322,'6 मीटर',42,C.nv,'font-weight="900"')}</g>
  <g data-t="${L(tUn)}">${TX(837,372,'उंच',36,C.sl)}</g>
 </svg>`,{});
 P(tLn,t1,540,1470,`लांबीला <span class="rv" data-t="${L(tLh)}">लहान</span>`,'n',{st:BIG,sfx:'pop_ui',sfxv:.25});
}

// ================= 5-11 · THE STAGE 30.6 - 71.7 : one tunnel face, four steps =================
{const t0=tSt,t1=L(tC),tCh=q('चार पायऱ्या'),
  tCt=q('छत्री',t1s),tKh=q('खोदण्याआधीच'),tPp=q('पाईपांची'),tKd=q('खडकाच्या'),tGt=q('घट्ट'),tMs=q('मिश्रण'),tPn=q('पाण्याची'),tBd=q('बंद',tPn),
  tGs=q('छोटा घास',t2s),tMo=q('मोठं'),tN1=q('नाही',tMo),tHt=q('हातानेही'),tN2=q('नाही',tHt),tCy=q('छोटी'),tYn=q('यंत्रं',tCy),tEk=q('एका वेळी'),tPo=q('एक पूर्णांक',tEk),tMt=q('मीटर',tPo),
  tKl=q('खोदलेला'),tUg=q('उघडा'),tVr=q('वरची'),tNd=q('नदी',tVr),
  tFv=q('फवारा',t3s),tKz=q('खोदलं',t3s),tCo=q('काँक्रीट'),tFl=q('फवारलं'),tJa=q('जाळी'),tSk=q('स्टीलची'),tKm=q('कमान'),tBo=q('बोल्ट'),
  tNj=q('नजर',t4s),tAt=q('आत',t4s),tYt=q('यंत्रं',t4s),tKi=q('किती'),tSa=q('सतत'),tHo=q('होती'),
  r2=q('छोटा',tRec),r3=q('फवारा',tRec),r4=q('नजर',tRec),tKh2=q('खडकालाच'),tAd=q('आधार'),tJh=q('झाला');
 // headings
 X(t0,L(t1s),540,455,1000,`<div class="hd" style="font-size:72px;color:${C.ink}">म्हणून इथे <span class="rv" data-t="${L(tCh)}" style="color:${C.nv}">चार पायऱ्या</span></div>`,{dy:-24});
 HEAD(t1s,tCt,L(t2s),1,'छत्री');HEAD(t2s,tGs,L(tLp),2,'छोटा घास');
 X(tLp,L(t3s),540,455,1000,`<div class="hd" style="font-size:76px;color:${C.red}">पण थांबा…</div>`,{dy:-24,sfx:'pop_ui',sfxv:.2});
 HEAD(t3s,tFv,L(t4s),3,'फवारा');HEAD(t4s,tNj,L(tRec),4,'नजर');
 X(tKh2,t1,540,455,1000,`<div class="hd" style="font-size:72px;color:${C.nv}">खडकालाच <span class="rv" data-t="${L(tAd)}" style="color:${C.grn}">आधार</span></div>`,{dy:-24,sfx:'pop_ui',sfxv:.2});
 // step rail (left): empty → active on its word → done; pulses on the recap word
 [['छत्री',tCt,t2s,tRec],['छोटा घास',tGs,tLp,r2],['फवारा',tFv,t4s,r3],['नजर',tNj,tRec,r4]].forEach(([lab,ta,td,tr],i)=>{
  X(tCh+i*.12,t1,150,700+i*220,210,`<div class="sl"><div class="n">${i+1}</div><div class="l">${lab}</div></div>`,{dy:0,dx:-30,z:42,
   draw:(t,lt,o)=>{const b=o.el.querySelector('.sl'),n=b.querySelector('.n'),l=b.querySelector('.l'),act=t>=L(ta),dn=t>=L(td),pu=t>=L(tr)?1+.07*Math.sin(clamp((t-L(tr))/.45)*Math.PI):1;
     b.style.borderStyle=act?'solid':'dashed';b.style.borderColor=dn?C.grn:act?C.st:'#B8BCC4';b.style.background=dn?C.grnL:act?C.st:'#fff';b.style.transform=`scale(${pu})`;
     n.textContent=dn?'✓':i+1;n.style.color=dn?C.grn:act?'#fff':'#B8BCC4';l.style.opacity=act?1:0;l.style.color=dn?C.grn:'#fff'}});
 });
 // the stage: 760 x 900. river 0-90, rock 90-790, side strip 790-900. Face: cx 380, foot 730, 400 wide, 436 high (5.5 : 6).
 const FX=380,FY=730,FW=400,FH=436,CY=FY-FH+FW/2;
 const pip=Array.from({length:11},(_,i)=>{const a=(200+i*14)*Math.PI/180;return [FX+240*Math.cos(a),CY+240*Math.sin(a)]});
 const bol=[[184,640,-1,0],[576,640,1,0],[222,372,-.75,-.66],[538,372,.75,-.66],[380,296,0,-1]];
 const chip=(cls,x,txt,w)=>`<g class="${cls}" opacity="0"><rect x="${x-w/2}" y="120" width="${w}" height="74" rx="37" fill="#fff"/>${TX(x,172,txt,36,C.ink)}</g>`;
 SC(t0,t1,1060,760,`<svg viewBox="0 0 760 900" width="100%"><rect width="760" height="900" fill="#fff"/>
  ${RIV(760,90)}<rect y="90" width="760" height="700" fill="${C.rock}"/>${CRK(760,100,660,11)}
  <g class="halo">${pip.map(([x,y])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="30" fill="${C.shot}" opacity="0"/>`).join('')}</g>
  <path class="lin" pathLength="1" d="${SHO(FX,FY,FW,FH)}" fill="none" stroke="${C.shot}" stroke-width="44" style="stroke-dasharray:1;stroke-dashoffset:1"/>
  <clipPath id="dg"><rect class="dgr" x="${FX-FW/2}" y="${FY-FH}" width="${FW}" height="0"/></clipPath><path d="${SH(FX,FY,FW,FH)}" fill="${C.dk}" clip-path="url(#dg)"/>
  <path class="outl" d="${SH(FX,FY,FW,FH)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 12"/>
  <clipPath id="fc"><path d="${SH(FX,FY,FW,FH)}"/></clipPath>
  <g class="mesh" clip-path="url(#fc)" opacity="0">${Array.from({length:9},(_,k)=>`<path d="M${FX-FW/2+(k+1)*40} ${FY-FH} V${FY}" stroke="${C.gy}" stroke-width="3"/>`).join('')}${Array.from({length:10},(_,k)=>`<path d="M${FX-FW/2} ${FY-(k+1)*40} H${FX+FW/2}" stroke="${C.gy}" stroke-width="3"/>`).join('')}</g>
  <path class="arch" pathLength="1" d="${SHO(FX,FY,FW-30,FH-15)}" fill="none" stroke="${C.st}" stroke-width="12" style="stroke-dasharray:1;stroke-dashoffset:1"/>
  <g class="bolt">${bol.map(([x,y,dx,dy])=>`<g opacity="0"><path d="M${x} ${y} l${dx*84} ${dy*84}" stroke="${C.st}" stroke-width="12" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${C.st}" stroke-width="6"/></g>`).join('')}</g>
  <g class="pipe">${pip.map(([x,y])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="14" fill="${C.st}" stroke="#fff" stroke-width="4" opacity="0"/>`).join('')}</g>
  <g class="intro" opacity="0">${TX(FX,600,'4',230,'#fff','font-weight="900"')}${TX(FX,690,'पायऱ्या',62,'#fff')}</g>
  <g class="pre" opacity="0">${TX(FX,560,'खोदण्याआधीच',44,'#fff')}</g>
  <g class="d1">${[250,380,510].map((x,i)=>DROP('dr',x,120)).join('')}</g>
  <g class="bar" opacity="0">${[250,380,510].map(x=>`<path d="M${x-26} 232 H${x+26}" stroke="${C.grn}" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>
  <g class="shut" opacity="0"><rect x="${FX-150}" y="604" width="300" height="80" rx="40" fill="${C.grn}"/>${TX(FX,660,'वाट बंद',44,'#fff')}</g>
  ${chip('c1',140,'मोठं मशीन',240)}${chip('c2',380,'हात',150)}${chip('c3',616,'छोटी यंत्रं',240)}
  <g class="b1" opacity="0">${BAD(250,116,false,26)}</g><g class="b2" opacity="0">${BAD(446,116,false,26)}</g><g class="b3" opacity="0">${BAD(726,116,true,26)}</g>
  <g class="exc" opacity="0"><rect x="290" y="660" width="170" height="26" rx="13" fill="${C.ink}" stroke="#fff" stroke-width="3"/><rect x="300" y="600" width="150" height="60" rx="12" fill="${C.ex}" stroke="${C.ink}" stroke-width="5"/><rect x="330" y="550" width="70" height="54" rx="10" fill="${C.ex}" stroke="${C.ink}" stroke-width="5"/><rect x="342" y="562" width="46" height="26" rx="5" fill="#fff"/>
   <g class="arm"><path d="M440 612 L512 520 L548 566" fill="none" stroke="${C.ex}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M536 556 l28 30 l-34 8z" fill="${C.ink}"/></g></g>
  <g class="m16" opacity="0"><rect x="${FX-140}" y="330" width="280" height="96" rx="48" fill="#fff"/>${TX(FX,398,'1.6 मीटर',56,C.red,'font-weight="900"')}</g>
  <g class="d2">${[[310,330],[450,330],[380,300],[340,420],[420,420]].map(([x,y])=>DROP('dr2',x,y,20)).join('')}</g>
  <g class="open" opacity="0"><rect x="${FX-150}" y="604" width="300" height="80" rx="40" fill="${C.red}"/>${TX(FX,660,'उघडा भाग',44,'#fff')}</g>
  <g class="thr" opacity="0">${AR(FX,100,FX,214,C.red,16)}${TX(FX,560,'?',200,C.red,'font-weight="900"')}</g>
  ${chip('l1',104,'काँक्रीट',176)}${chip('l2',286,'जाळी',140)}${chip('l3',452,'कमान',150)}${chip('l4',640,'बोल्ट',140)}
  <g class="sens">${[[190,650],[570,650],[236,380],[524,380],[380,306]].map(([x,y])=>`<g opacity="0"><circle class="rg" cx="${x}" cy="${y}" r="26" fill="none" stroke="${C.grn}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="16" fill="${C.grn}" stroke="#fff" stroke-width="5"/></g>`).join('')}</g>
  <g class="gr" opacity="0"><rect x="${FX-150}" y="470" width="300" height="200" rx="22" fill="#fff" stroke="${C.th}" stroke-width="4"/>${TX(FX,526,'भिंत किती हलते?',32,C.ink)}<path d="M${FX-120} 640 H${FX+120}" stroke="${C.ln}" stroke-width="4"/>
   <path class="grl" pathLength="1" d="M${FX-120} 596 h60 l14 -8 l14 12 l14 -6 h138" fill="none" stroke="${C.grn}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:1;stroke-dashoffset:1"/></g>
  <g class="sup" opacity="0">${[[40,640,150,640],[720,640,610,640],[90,250,186,340],[670,250,574,340],[FX,110,FX,230]].map(([a,b,c,d])=>AR(a,b,c,d,'#fff',14)).join('')}</g>
  <g class="done" opacity="0"><path d="M${FX-110} 716 H${FX+110}" stroke="${C.gy}" stroke-width="12"/><path d="M${FX-60} 716 L${FX-30} 610 M${FX+60} 716 L${FX+30} 610" stroke="${C.gy}" stroke-width="8"/>${BAD(FX,500,true,62)}</g>
  <rect x="30" y="806" width="700" height="72" rx="12" fill="${C.rock}"/><rect class="sp1" x="30" y="820" width="0" height="44" fill="${C.shot}"/><rect class="sp2" x="30" y="828" width="0" height="28" fill="${C.dk}"/>
  ${Array.from({length:9},(_,k)=>`<path d="M${100+k*70} 878 v14" stroke="${C.ink}" stroke-width="4"/>`).join('')}
 </svg>`,{x:650,dy:0,anim:(t,el)=>{
   // intro
   so($(el,'.intro'),op(t,L(tCh),L(t1s),.4));
   // 1 छत्री: pipes one by one over "पाईपांची छत्री", grout halos over "घट्ट होणारं मिश्रण", drops stop on "बंद"
   so($(el,'.pre'),op(t,L(tKh),L(tPn)-.2));
   $$(el,'.pipe circle').forEach((c,i)=>c.setAttribute('opacity',E.out(clamp((t-(L(tPp)+i*.09))/.25))));
   $$(el,'.halo circle').forEach((c,i)=>c.setAttribute('opacity',.55*E.out(clamp((t-(L(tGt)+i*.1))/.3))));
   $$(el,'.d1 .dr').forEach((d,i)=>{const p=sub(L(tPn)+i*.12,L(tBd),t);d.setAttribute('opacity',op(t,L(tPn)+i*.12,L(t2s),.2));d.setAttribute('transform',`translate(${[250,380,510][i]} ${lerp(120,206,p)})`)});
   so($(el,'.bar'),op(t,L(tBd),L(t2s),.25));so($(el,'.shut'),op(t,L(tBd),L(t2s)));
   // 2 छोटा घास: three chips, the face is dug top-down while "छोटी खोदणारी यंत्रं" is said, then one 1.6 m notch
   so($(el,'.c1'),op(t,L(tMo),L(tLp)));so($(el,'.b1'),op(t,L(tN1),L(tLp),.25));so($(el,'.c2'),op(t,L(tHt),L(tLp)));so($(el,'.b2'),op(t,L(tN2),L(tLp),.25));so($(el,'.c3'),op(t,L(tCy),L(tLp)));so($(el,'.b3'),op(t,L(tYn),L(tLp),.25));
   const dg=sub(L(tCy),L(tEk),t);$(el,'.dgr').setAttribute('height',FH*dg);so($(el,'.outl'),1-clamp((t-L(tEk))/.4));
   so($(el,'.exc'),op(t,L(tCy)+.5,L(tLp)));$(el,'.arm').setAttribute('transform',`rotate(${-10+10*Math.sin(clamp((t-L(tCy)-.5)/(tEk-tCy))*Math.PI*3)} 440 612)`);
   so($(el,'.m16'),op(t,L(tPo),L(tLp)));
   const adv=70*sub(L(tPo),L(tMt)+.3,t)+630*sub(L(tKh2),L(tJh),t);$(el,'.sp1').setAttribute('width',adv);$(el,'.sp2').setAttribute('width',Math.max(0,adv-6));
   // loop: open face, water gathers, river presses
   so($(el,'.open'),op(t,L(tUg),L(t3s)));$$(el,'.d2 .dr2').forEach((d,i)=>d.setAttribute('opacity',op(t,L(tKl)+i*.3,L(tCo)+.4,.3)));so($(el,'.thr'),op(t,L(tVr),L(t3s)));
   // 3 फवारा: lining sweeps round the arch over "काँक्रीट फवारलं", then mesh, steel arch, bolts on their words
   $(el,'.lin').style.strokeDashoffset=1-sub(L(tCo),tFl+.7,t);
   so($(el,'.l1'),op(t,L(tCo),L(t4s)));so($(el,'.l2'),op(t,L(tJa),L(t4s)));so($(el,'.l3'),op(t,L(tKm),L(t4s)));so($(el,'.l4'),op(t,L(tBo),L(t4s)));
   so($(el,'.mesh'),.9*op(t,L(tJa),L(tKh2),.5));$(el,'.arch').style.strokeDashoffset=1-sub(L(tSk),tKm+.5,t);
   $$(el,'.bolt>g').forEach((g,i)=>g.setAttribute('opacity',E.out(clamp((t-(L(tBo)+i*.07))/.25))));
   // 4 नजर: sensors blink in, the graph line draws over "सतत मोजत होती"
   $$(el,'.sens>g').forEach((g,i)=>{g.setAttribute('opacity',op(t,L(tYt)+i*.12,L(tKh2),.25));g.querySelector('.rg').setAttribute('r',26+8*(.5+.5*Math.sin(t*5+i)))});
   so($(el,'.gr'),op(t,L(tKi),L(tRec)));$(el,'.grl').style.strokeDashoffset=1-sub(L(tSa),tHo+.3,t);
   // recap: the rock holds the arch, tunnel done
   so($(el,'.sup'),op(t,L(tKh2)));so($(el,'.done'),op(t,L(tJh)-.3));
 }});
 [tCt,tGs,tFv,tNj].forEach(x=>sfx(L(x),'pop_ui',.2));sfx(L(tBd),'pop_ui',.2);sfx(L(tPo),'pop_ui',.22);sfx(L(tJh)-.3,'pop_ui',.25);
}

// ================= 12 · CTA 71.7 - 75.8 : असं काम केलं असतं? हो / नाही =================
{const t0=tC,t1=L(tF),tTu=q('तुम्ही',t0),tHo=q('हो',t0),tKi=q('की',tHo),tNa=q('नाही',tHo),tCm=q('कमेंटमध्ये');
 X(t0,t1,540,470,1000,`<div class="hd" style="font-size:66px;color:${C.nv}">नदीखाली असं काम<span class="rvb" data-t="${L(tTu)}" style="color:${C.ink}">तुम्ही केलं असतं?</span></div>`,{dy:-24});
 X(tHo,t1,300,930,380,`<div class="cd" style="padding:44px 10px 30px;border-color:${C.grn};background:${C.grnL}"><div style="font:900 110px/1.3 P;color:${C.grn}">हो</div></div>`,{dy:24,sfx:'pop_ui',sfxv:.25});
 X(tKi,t1,540,930,120,`<div style="font:900 54px/1 P;color:${C.sl}">की</div>`,{dy:0});
 X(tNa,t1,780,930,380,`<div class="cd" style="padding:44px 10px 30px;border-color:${C.red};background:${C.redL}"><div style="font:900 110px/1.3 P;color:${C.red}">नाही</div></div>`,{dy:24,sfx:'pop_ui',sfxv:.25});
 COMMENT_BOX(L(tCm),t1+.25,tCm+.05,q('लिहा')+.25,'हो',{x:490,w:740,y:1360,col:C.nv,typeDur:.25});
}

// ================= Outro : logo card + Follow (on the spoken "आत्ताच फॉलो करा") =================
A({t0:L(tF),t1:END+1,x:540,y:760,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.2)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(q('अशा',tF),END+1,540,1050,800,`<div style="font:800 46px/1.45 P;color:${C.ink}">अशा गोष्टींसाठी</div>`,{dy:20});
FOLLOW_FLIP(L(q('आत्ताच')),END+1,q('फॉलो')+.4,{y:1190,w:560,fs:34,col:C.nv});
X(tV,END+1,540,1400,780,`<div style="font:600 22px/1.5 P;color:${C.sl}">स्रोत: MMRC (फेब्रु 2019), Free Press Journal, Pandey &amp; Mishra 2023 · लांबी स्रोतांनुसार 152-153 मीटर · 15 डिसें 2026 पर्यंत</div>`,{dy:10});
}
