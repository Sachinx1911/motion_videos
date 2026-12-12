const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// नवी मुंबई: MMR चं 5 पैकी 1 घर. REBUILD 13 Dec 2026 in the house look (DA vs PAAA): white page + dot grid, champagne chrome,
// navy = Navi Mumbai, slate = Mumbai, yellow = highlight, red = warning, green = ok. Code-drawn flat objects, no photos.
// The "Mangrove map" version (rejected by the user) is kept in scenes_mangrove.js. Map only in the Atal Setu scene (a/map_card.png, OSM).
// Every element at its spoken word minus 0.12 s (L). Times from Q() (site/cues.js). No ambient layer, no progress bar.
const C={k:'#27272A',nv:'#1E3A8A',nvD:'#172554',nvL:'#E0E7FF',nvM:'#5B7BC7',sl:'#475569',slM:'#94A3B8',slL:'#E2E8F0',y:'#FACC15',yD:'#CA8A04',yL:'#FEF3C7',r:'#DC2626',rL:'#FEE2E2',g:'#16A34A',gL:'#DCFCE7',ch:'#A8977F',chL:'#F3EEE6',mut:'#6B7280',sky:'#DBEAFE'};
{const st=document.createElement('style');st.textContent=`
html,body{background:#fff!important}
#root{background:linear-gradient(180deg,#FFFFFF 0%,#FAFBFD 60%,#F3F5FA 100%)!important;color:${C.k}}
#grid{inset:-120px!important;background-image:radial-gradient(rgba(39,39,42,.10) 2px,transparent 2.5px)!important;background-size:60px 60px!important;opacity:.6!important;-webkit-mask-image:none!important;transform:none!important}
#spot,#tint,#vig{display:none!important}#grain{opacity:.03!important}
.cd{background:#fff;border-radius:26px;border:3px solid ${C.ch};box-shadow:0 22px 44px rgba(39,39,42,.13),0 3px 10px rgba(39,39,42,.06);color:${C.k};box-sizing:border-box}
.pl{display:inline-block;border-radius:999px;padding:18px 38px 13px;font:800 46px/1.3 P;white-space:nowrap}
.pl.nv{background:${C.nv};color:#fff;box-shadow:0 12px 26px rgba(30,58,138,.22)}
.pl.r{background:${C.r};color:#fff;box-shadow:0 12px 26px rgba(220,38,38,.28)}
.pl.g{background:${C.g};color:#fff;box-shadow:0 12px 26px rgba(22,163,74,.25)}
.pl.y{background:${C.y};color:${C.k};box-shadow:0 12px 26px rgba(202,138,4,.25)}
.pl.out{background:#fff;color:${C.k};border:3px solid ${C.ch};box-shadow:0 8px 20px rgba(39,39,42,.1)}
.hd{font:800 64px/1.45 P;color:${C.k};text-align:center}
.lb{font:700 36px/1.3 P;color:${C.mut}}
.nt2{font:600 28px/1.4 P;color:${C.mut}}
.stp{display:inline-block;border:10px solid currentColor;border-radius:22px;padding:12px 34px 4px;font:900 64px/1.2 P;background:rgba(255,255,255,.94);white-space:nowrap}
[data-t]{display:inline-block}svg [data-t]{display:inline;transform-box:fill-box;transform-origin:center}
[data-g]{transform-box:fill-box;transform-origin:50% 100%}[data-gx]{transform-box:fill-box;transform-origin:0 50%}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=94.6;window.END=END;
BOKEH_ON=()=>0;
const T=(ph,after=-1)=>Q(ph,after);
const D=v=>(+v).toFixed(2);
const soft=(dy=30,dx=0)=>(t,lt,o)=>{const p=1-E.out(clamp(lt/(o.din||.4)));return {dy:p*dy,dx:p*dx}};
// sub-elements: data-t = fade-rise at that time, data-d = stroke draws, data-g / data-gx = bar grows up / right
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);
    o.dr=[...o.el.querySelectorAll('[data-d]')].map(e=>{const Lg=e.getTotalLength?e.getTotalLength():1000;e.style.strokeDasharray=Lg;return [e,+e.dataset.d,+(e.dataset.dur||.6),Lg]});
    o.gr=[...o.el.querySelectorAll('[data-g],[data-gx]')].map(e=>[e,+(e.dataset.g||e.dataset.gx),+(e.dataset.dur||.6),e.dataset.g!==undefined])}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*12}px) scale(${.94+.06*p})`}
  for(const [e,d,du,Lg] of o.dr){const p=E.inout(clamp((t-d)/du));e.style.strokeDashoffset=Lg*(1-p)}
  for(const [e,d,du,up] of o.gr){const p=E.out(clamp((t-d)/du));e.style.transform=up?`scaleY(${p})`:`scaleX(${p})`}
  if(o.draw2)o.draw2(t,lt,o)};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.45,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?30:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='nv',o={})=>X(t0,t1,x,y,o.w||1000,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45,sfx:'pop_ui',sfxv:.28,din:.35,fn:(t,lt)=>({s:.88+.12*E.out(clamp(lt/.35))})},o));
const H=(t0,t1,y,txt,o={})=>X(t0,t1,540,y,1000,`<div class="hd" style="${o.st||''}">${txt}</div>`,Object.assign({dy:-20},o));
const N=(t0,t1,y,txt,o={})=>X(t0,t1,540,y,980,`<div class="nt2" style="${o.st||''}">${txt}</div>`,Object.assign({dy:8},o));
const SV=(vb,inner,st='')=>`<svg viewBox="${vb}" width="100%" style="display:block;overflow:visible;${st}">${inner}</svg>`;
const STAMP=(t0,t1,x,y,txt,col,o={})=>X(t0,t1,x,y,o.w||900,`<span class="stp" style="color:${col};transform:rotate(${o.rot||-6}deg);font-size:${o.fs||64}px">${txt}</span>`,Object.assign({enter:'stamp',din:.3,fn:null,z:60,sfx:'stamp',sfxv:.4},o));
const CHIP=(t0,t1,txt,red)=>X(t0,t1,880,215,360,`<span class="pl out" style="font-size:30px;padding:12px 26px 8px;${red?`color:${C.r};border-color:${C.r}`:''}">${txt}</span>`,{dy:-14,z:80});
const SP=(t,txt,st='')=>`<span data-t="${D(t)}" style="${st}">${txt}</span>`;

// ---------- drawn objects ----------
const HOUSE=(body,roof)=>`<path d="M-44 0 V54 H44 V0Z" fill="${body}"/><path d="M-58 6 L0 -46 L58 6Z" fill="${roof}"/><rect x="-12" y="20" width="24" height="34" rx="3" fill="#fff" opacity=".92"/>`;
const TOWER=(x,w,h,body,win)=>{let r=`<rect x="${x}" y="${-h}" width="${w}" height="${h}" rx="8" fill="${body}"/>`;const cols=Math.max(2,Math.round(w/45)),cw=(w-20)/cols;
  for(let f=0;f<Math.floor((h-18)/44);f++)for(let k=0;k<cols;k++)r+=`<rect x="${x+10+k*cw+cw*.15}" y="${-h+16+f*44}" width="${cw*.7}" height="22" rx="3" fill="${win}"/>`;return r};
const PERSON=c=>`<circle cx="0" cy="-62" r="21" fill="${c}"/><path d="M-32 0 v-8 a32 30 0 0 1 64 0 v8z" fill="${c}"/>`;
const PLANE=(c,w='#fff')=>`<path d="M-60 0 Q-60 -14 -30 -14 H40 Q66 -12 72 0 Q66 11 40 12 H-30 Q-60 12 -60 0Z" fill="${w}" stroke="${c}" stroke-width="5"/><path d="M-52 -12 L-72 -46 H-50 L-26 -14Z" fill="${c}"/><path d="M-4 2 L-34 36 H-12 L26 4Z" fill="${c}"/><rect x="26" y="-8" width="22" height="8" rx="3" fill="${C.sky}"/>`;
const BUILDER=`<svg viewBox="0 0 200 220" width="100%" style="display:block;overflow:visible;filter:drop-shadow(0 12px 12px rgba(11,26,51,.2))">
 <path d="M26 220 v-46 a74 62 0 0 1 148 0 v46 z" fill="#475569"/><path d="M70 120 l30 34 l30 -34 l12 100 h-84z" fill="${C.y}"/><path d="M76 176 h48 M72 200 h56" stroke="#fff" stroke-width="7"/>
 <path d="M100 124 l-10 22 l10 30 l10 -30z" fill="#fff"/><circle cx="100" cy="74" r="40" fill="#f2c8a0"/><circle cx="86" cy="76" r="4" fill="#27272A"/><circle cx="114" cy="76" r="4" fill="#27272A"/><path d="M88 94 q12 9 24 0" stroke="#9a5b3a" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M56 66 a44 42 0 0 1 88 0 z" fill="${C.y}" stroke="${C.yD}" stroke-width="4"/><rect x="48" y="60" width="104" height="12" rx="6" fill="${C.yD}"/><rect x="94" y="26" width="12" height="36" rx="5" fill="${C.yD}"/></svg>`;
const BUYER=`<svg viewBox="0 0 200 220" width="100%" style="display:block;overflow:visible;filter:drop-shadow(0 12px 12px rgba(11,26,51,.2))">
 <path d="M26 220 v-46 a74 62 0 0 1 148 0 v46 z" fill="${C.nv}"/><path d="M100 124 l-16 20 l16 24 l16 -24z" fill="#fff"/><circle cx="100" cy="74" r="40" fill="#f2c8a0"/><path d="M60 66 a40 40 0 0 1 80 0 q-40 -22 -80 0z" fill="#3f2a1d"/>
 <circle cx="86" cy="78" r="4" fill="#27272A"/><circle cx="114" cy="78" r="4" fill="#27272A"/><path d="M86 94 q14 12 28 0" stroke="#9a5b3a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

// ---------- cue times ----------
const t2014=T('दोन हजार चौदाला'),t12=T('बारा वर्षांत'),tPahila=T('पहिलं कारण'),tPan1=T('पण नुसत्या'),tDusra=T('दुसरं कारण'),
  tSavva=T('नवी मुंबईत सव्वा'),tMumVim=T('आणि मुंबई विमानतळ'),tPanLok=T('पण लोक'),tTis=T('तिसरं कारण'),tDar=T('दर अंधेरी'),tMhanun=T('म्हणूनच'),
  tIsh=T('पण एक इशारा'),tGhai=T('म्हणजे घाई'),tTaba=T('ताबा कधी'),tTumhi=T('तुम्ही नवी'),tFo=T('आणि फॉलो'),tOut=T('फॉलो')-.1;
// Whisper lumped "साडेसहा एकर जमिनीसाठी सातशे" into one block; these three come from the voice's pauses (70.5 s and 72.4-72.6 s)
const tSadeR=70.6,t716R=72.6;

// ---------- chrome: logo plate (top left) + section chip (top right) ----------
A({t0:-1,t1:tOut,x:170,y:215,w:170,cls:'noshadow',z:80,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(11,26,51,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
CHIP(T('MMR'),tPahila-.05,'MMR');CHIP(tPahila,tDusra-.05,'कारण 1 / 3');CHIP(tDusra,tPanLok-.05,'कारण 2 / 3');CHIP(tTis,tIsh-.05,'कारण 3 / 3');CHIP(T('एक इशारा',70),tTaba-.05,'इशारा',1);
for(const t of [tPahila,tDusra,tDar,tIsh,tTaba])sfx(L(t),'paper_rustle',.22);

// ================= Promise: every 5th home =================
{const t1=t2014-.05,tPr=L(T('प्रत्येक')),t5=L(T('पाच')),tEk=L(T('एक घर'));
 H(0,t1,400,'मुंबई परिसरात',{t0:-.3,din:.01,st:'font-size:76px'});
 X(0,t1,540,730,980,SV('0 -240 900 250',[[40,100,150],[160,110,210],[290,90,120],[400,110,190],[530,100,230],[650,100,140],[770,100,180]].map((d,i)=>TOWER(d[0],d[1],d[2],i%2?C.sl:'#64748B',C.slL)).join('')+`<rect x="0" y="0" width="900" height="8" rx="4" fill="${C.k}"/>`,'filter:drop-shadow(0 14px 14px rgba(11,26,51,.14))'),{t0:-.3,din:.01,dy:0});
 P(T('MMR'),t1,540,525,'म्हणजे MMR','nv');
 X(T('विकल्या'),t1,540,960,1040,`<div class="hd" style="font-size:52px">विकल्या जाणाऱ्या ${SP(tPr,'प्रत्येक')} ${SP(t5,'5 घरांपैकी',`color:${C.nv}`)}</div>`);
 X(T('प्रत्येक'),t1,540,1170,980,SV('-300 -70 600 150',[0,1,2,3,4].map(i=>`<g transform="translate(${-240+i*120},0)"><g data-t="${D(tPr+i*.2)}">${HOUSE('#CBD5E1',C.slM)}</g>${i==2?`<g data-t="${D(tEk)}">${HOUSE(C.nv,C.y)}</g>`:''}</g>`).join(''),'filter:drop-shadow(0 10px 10px rgba(11,26,51,.14))'),{din:.01,dy:0});
 for(let i=0;i<5;i++)sfx(tPr+i*.2,'pop_ui',.16);
 X(T('एक घर'),t1,540,1410,900,`<div style="font:900 150px/1.2 P;color:${C.nv}">1 घर</div>`,{sfx:'ding',sfxv:.28});
 P(T('नवी मुंबईत'),t1,540,1580,'आता नवी मुंबईत','nv',{st:'font-size:60px'});
}
// ================= 2014 -> now: 16% -> 22% =================
{const t1=t12-.05,t16=L(T('सोळा टक्के')),tAta=L(T('आता बावीस')),t22=L(T('बावीस टक्के'));
 H(T('हा वाटा'),t1,400,`MMR मध्ये नवी मुंबईचा <span style="color:${C.nv}">वाटा</span>`,{st:'font-size:58px'});
 const bar=(x,h,col,tt,lab,tl,yr,lc)=>`<rect data-g="${D(tt)}" data-dur=".7" x="${x}" y="${-h}" width="230" height="${h}" rx="18" fill="${col}"/><text data-t="${D(tt)}" x="${x+115}" y="${-h-30}" font-size="104" font-weight="900" fill="${lc}" text-anchor="middle" font-family="P">${lab}</text><text data-t="${D(tl)}" x="${x+115}" y="82" font-size="54" font-weight="800" fill="${C.k}" text-anchor="middle" font-family="P">${yr}</text>`;
 X(t2014,t1,540,1010,860,`<div class="cd" style="height:960px;padding-top:36px">${SV('0 -790 860 900',[1,2,3].map(i=>`<line x1="70" y1="${-i*200}" x2="790" y2="${-i*200}" stroke="#EEF1F6" stroke-width="4"/>`).join('')+bar(130,16*27,C.slM,t16,'16%',L(t2014),'2014',C.sl)+bar(500,22*27,C.nv,t22,'22%',tAta,'आता',C.nv)+
   `<line data-t="${D(t22)}" x1="360" y1="${-16*27}" x2="730" y2="${-16*27}" stroke="${C.y}" stroke-width="6" stroke-dasharray="16 12"/><rect x="60" y="0" width="740" height="8" rx="4" fill="${C.k}"/>`)}</div>`,{dy:24});
 sfx(t16,'pop_ui',.25);sfx(t22,'ding',.28);
 N(T('सोळा टक्के'),t1,1545,'Knight Frank · India Real Estate H1 2026');
}
// ================= 12 years: why did people turn here? 3 reasons + 1 caution =================
{const t1=tPahila-.05,tLok=L(T('लोक इकडे')),tKa=L(T('का वळले')),tTin=T('तीन कारणं');
 H(t12,t1,400,'12 वर्षांत',{st:'font-size:78px'});
 X(t12,t1,540,560,820,SV('0 0 820 110',`<line x1="60" y1="36" x2="760" y2="36" stroke="${C.nv}" stroke-width="8" stroke-linecap="round" data-d="${D(L(t12))}" data-dur=".9"/><circle cx="60" cy="36" r="17" fill="${C.sl}"/><text x="60" y="100" font-size="40" font-weight="800" fill="${C.sl}" text-anchor="middle" font-family="P">2014</text><g data-t="${D(L(t12)+.7)}"><circle cx="760" cy="36" r="17" fill="${C.nv}"/><text x="760" y="100" font-size="40" font-weight="800" fill="${C.nv}" text-anchor="middle" font-family="P">2026</text></g>`),{dy:0});
 X(T('लोक इकडे'),t1,540,740,1000,`<div class="hd" style="font-size:62px">लोक इकडे ${SP(tKa,'का वळले?',`color:${C.nv}`)}</div>`);
 X(T('लोक इकडे'),t1,540,1040,940,SV('0 -370 940 430',TOWER(10,90,230,C.sl,C.slL)+TOWER(110,100,340,'#64748B',C.slL)+TOWER(220,80,200,C.sl,C.slL)+TOWER(650,80,210,C.nvM,C.sky)+TOWER(740,100,350,C.nv,C.sky)+TOWER(850,80,260,C.nvM,C.sky)+
   `<rect x="0" y="0" width="940" height="8" rx="4" fill="${C.k}"/><text x="155" y="54" font-size="40" font-weight="800" fill="${C.sl}" text-anchor="middle" font-family="P">मुंबई</text><text x="790" y="54" font-size="40" font-weight="800" fill="${C.nv}" text-anchor="middle" font-family="P">नवी मुंबई</text>`+
   [0,1,2,3].map(i=>`<g class="pp"><g transform="translate(${322+i*50},0) scale(.8)">${PERSON([C.sl,C.ch,C.nvM,C.sl][i])}</g></g>`).join(''),'filter:drop-shadow(0 12px 12px rgba(11,26,51,.14))'),
  {dy:0,draw2:(t,lt,o)=>{o.el.querySelectorAll('.pp').forEach((e,i)=>{const p=E.inout(clamp((t-tLok-(3-i)*.12)/1.1));e.style.transform=`translate(${p*150}px,${-Math.abs(Math.sin(p*Math.PI*4))*6}px)`})}});
 for(let i=0;i<3;i++)X(tTin+i*.18,t1,250+i*290,1400,250,`<div class="cd" style="padding:20px 0 12px"><div style="font:900 112px/1.1 P;color:${C.nv}">${i+1}</div><div class="lb">कारण</div></div>`,{sfx:'pop_ui',sfxv:.24,dy:[30,0,30][i],dx:[-30,0,30][i]});
 P(T('एक इशारा'),t1,540,1600,'⚠ एक इशारा','r');
}
// ================= Reason 1: distance. Atal Setu on the real map (OSM), then time bars =================
{const t1=tPan1-.05,tAnt=L(T('अंतर')),tMT=L(T('MTHL')),tSuru=T('सुरू झाला'),tDak=L(T('दक्षिण मुंबई')),tNav=L(T('नवी मुंबई आधी')),tAdhi=L(T('आधी जवळपास')),tDon=L(T('दोन तास')),tAta=L(T('आता अर्ध्या')),tArdha=L(T('अर्ध्या तासाच्या'));
 H(tPahila,t1,400,`पहिलं कारण: ${SP(tAnt,'अंतर',`color:${C.nv}`)}`,{st:'font-size:66px'});
 // map window: map space 1080x1249 (lon 72.78..73.18, lat 19.30..18.86), view centre (430,890) x 1.216
 const Z=1.216,CX=430,CY=890,MW=900,MH=600;
 const ov=`<path d="${window.SETU_PATH}" fill="none" stroke="${C.nvD}" stroke-width="13" stroke-linecap="round" data-d="${D(tMT)}" data-dur="2"/><path d="${window.SETU_PATH}" fill="none" stroke="${C.y}" stroke-width="6" stroke-linecap="round" data-d="${D(tMT)}" data-dur="2"/>
  <g data-t="${D(tMT)}"><circle cx="223" cy="853" r="10" fill="${C.nvD}" stroke="#fff" stroke-width="4"/><circle cx="634" cy="982" r="10" fill="${C.nvD}" stroke="#fff" stroke-width="4"/></g>
  <g data-t="${D(tDak)}"><circle cx="148" cy="1036" r="11" fill="${C.sl}" stroke="#fff" stroke-width="4"/><text x="168" y="1047" font-size="30" font-weight="800" fill="${C.sl}" font-family="P" paint-order="stroke" stroke="#fff" stroke-width="7">दक्षिण मुंबई</text></g>
  <g data-t="${D(tNav)}"><text x="690" y="860" font-size="36" font-weight="800" fill="${C.nv}" text-anchor="middle" font-family="P" paint-order="stroke" stroke="#fff" stroke-width="8">नवी मुंबई</text></g>`;
 X(T('अंतर'),t1,540,790,MW,`<div class="cd" style="width:${MW}px;height:${MH}px;position:relative;overflow:hidden"><div style="position:absolute;left:0;top:0;width:1080px;height:1249px;transform-origin:0 0;transform:translate(${MW/2-CX*Z}px,${MH/2-CY*Z}px) scale(${Z})"><img src="a/map_card.png" style="width:1080px;height:1249px;display:block"><svg viewBox="0 0 1080 1249" width="1080" height="1249" style="position:absolute;left:0;top:0;overflow:visible">${ov}</svg></div>
   <div style="position:absolute;right:14px;bottom:8px;font:600 18px/1 P;color:${C.mut}">© OpenStreetMap</div></div>`,{dy:24});
 P(T('MTHL'),t1,300,640,'MTHL','nv',{st:'font-size:38px',w:300});
 P(T('अटल सेतू'),t1,570,640,'= अटल सेतू','y',{st:'font-size:38px',w:400});
 STAMP(tSuru,t1,800,560,'सुरू',C.g,{fs:46,w:300});
 P(T('जानेवारी'),t1,540,1150,'जानेवारी 2024','out',{st:'font-size:40px'});
 X(T('आधी जवळपास'),t1,540,1390,920,`<div class="cd" style="padding:26px 34px 22px;text-align:left">
   <div style="display:flex;align-items:center;gap:22px;height:96px"><div style="font:800 44px/1 P;width:120px;color:${C.sl}">आधी</div><div data-gx="${D(tAdhi+.3)}" data-dur="1" style="height:54px;width:440px;border-radius:14px;background:${C.slM}"></div>${SP(tDon,'≈ 2 तास',`font:900 60px/1 P;color:${C.sl}`)}</div>
   <div style="display:flex;align-items:center;gap:22px;height:96px;margin-top:10px">${SP(tAta,'आता',`font:800 44px/1 P;width:120px;color:${C.g}`)}<div data-gx="${D(tArdha)}" data-dur=".5" style="height:54px;width:108px;border-radius:14px;background:${C.g}"></div>${SP(tArdha,'अर्ध्या तासाच्या आत',`font:900 50px/1 P;color:${C.g}`)}</div></div>`,{dy:26});
 sfx(tDon,'pop_ui',.25);sfx(tArdha,'ding',.28);
}
// ================= Loop 1: a bridge alone is not enough =================
{const t1=tDusra-.05,tNus=L(T('नुसत्या')),tGhet=L(T('घेत नाही')),tGj=T('घराजवळ'),tKam=L(T('कामही'));
 H(tPan1,t1,400,`पण ${SP(tNus,'नुसत्या पुलामुळे…')}`,{st:'font-size:64px'});
 X(T('नुसत्या'),t1,540,720,900,`<div class="cd" style="overflow:hidden;height:380px">${SV('0 0 900 380',`<rect width="900" height="380" fill="#EFF6FF"/><rect y="262" width="900" height="118" fill="#B7DBF6"/>${[0,1,2,3,4,5].map(i=>`<path d="M${40+i*150} ${300+(i%2)*36} q14 -8 28 0 t28 0" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`).join('')}
   ${[0,1,2,3,4,5,6].map(i=>`<rect x="${45+i*135}" y="190" width="26" height="110" fill="${C.slM}"/>`).join('')}<rect x="-10" y="168" width="920" height="26" rx="4" fill="${C.nv}"/><rect x="-10" y="150" width="920" height="6" fill="${C.slM}"/>${[...Array(31)].map((_,i)=>`<rect x="${i*30}" y="150" width="4" height="20" fill="${C.slM}"/>`).join('')}
   <g class="car"><rect x="-40" y="-34" width="80" height="26" rx="9" fill="${C.y}" stroke="${C.yD}" stroke-width="3"/><path d="M-22 -34 q6 -18 22 -18 h10 q14 0 18 18z" fill="${C.y}" stroke="${C.yD}" stroke-width="3"/><circle cx="-22" cy="-6" r="9" fill="${C.k}"/><circle cx="22" cy="-6" r="9" fill="${C.k}"/></g>`)}</div>`,
  {dy:24,draw2:(t,lt,o)=>{const p=E.inout(clamp((t-tNus)/2.4));o.el.querySelector('.car').style.transform=`translate(${70+p*740}px,166px)`}});
 X(T('कोणी घर'),tGj-.05,540,1180,380,SV('-70 -60 140 130',HOUSE('#CBD5E1',C.slM)+`<g transform="translate(46,-34)"><g data-t="${D(tGhet)}"><circle r="26" fill="${C.r}"/><path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g></g>`,'filter:drop-shadow(0 12px 12px rgba(11,26,51,.16))'));
 sfx(tGhet,'pop_ui',.25);
 X(T('कोणी घर'),tGj-.05,540,1440,1000,`<div class="hd" style="font-size:60px">कोणी घर ${SP(tGhet,'घेत नाही',`color:${C.r}`)}</div>`);
 X(tGj,t1,540,1200,900,SV('0 -330 900 350',`<g transform="translate(230,-120) scale(2.2)">${HOUSE(C.nv,C.y)}</g><path d="M370 -60 H540" stroke="${C.ch}" stroke-width="8" stroke-dasharray="16 14" stroke-linecap="round" fill="none" data-t="${D(tKam)}"/>
   <g data-t="${D(tKam)}">${TOWER(570,190,310,C.nvM,C.sky)}<g transform="translate(770,-300)"><circle r="44" fill="${C.y}" stroke="${C.yD}" stroke-width="4"/><rect x="-22" y="-12" width="44" height="30" rx="5" fill="${C.k}"/><path d="M-9 -12 v-8 h18 v8" fill="none" stroke="${C.k}" stroke-width="5"/></g></g><rect x="60" y="0" width="780" height="8" rx="4" fill="${C.k}"/>`,'filter:drop-shadow(0 12px 12px rgba(11,26,51,.14))'),{dy:0});
 sfx(tKam,'pop_ui',.25);
 X(tGj,t1,540,1470,1000,`<div class="hd" style="font-size:60px">घराजवळ ${SP(tKam,'कामही हवं',`color:${C.nv}`)}</div>`);
}
// ================= Reason 2: airport + offices =================
{const tE=tPanLok-.05,tN=L(T('NMIA')),tVar=L(T('वर्षाला')),t2=L(T('दोन कोटी')),tPr=L(T('प्रवासी')),t9=L(T('नऊ कोटी')),tA=tSavva-.05;
 const dim=(t,a,b)=>1-.6*clamp((t-a)/.3)*(1-clamp((t-b)/.3));
 H(tDusra,tE,400,'दुसरं कारण',{st:'font-size:66px'});
 X(T('विमानतळ'),tE,300,620,410,`<div class="cd" style="padding:20px 0 14px;display:flex;align-items:center;justify-content:center;gap:16px"><div style="width:96px">${SV('-80 -52 160 96',PLANE(C.nv))}</div><div style="font:800 46px/1.3 P">विमानतळ</div></div>`,
  {sfx:'pop_ui',sfxv:.25,y:880,moves:[{t:-1,dur:.01,s:1.25},{t:tN-.1,dur:.5,y:620,s:1}],fn:(t,lt,o)=>({dx:-(1-E.out(clamp(lt/.4)))*40,o:dim(t,tSavva-.1,tMumVim-.1)})});
 X(T('ऑफिसेस'),tE,780,620,410,`<div class="cd" style="padding:20px 0 14px;display:flex;align-items:center;justify-content:center;gap:16px"><div style="width:64px">${SV('0 -110 70 112',TOWER(0,70,108,C.nv,C.sky))}</div><div style="font:800 46px/1.3 P">ऑफिसेस</div></div>`,
  {sfx:'pop_ui',sfxv:.25,y:880,moves:[{t:-1,dur:.01,s:1.25},{t:tN-.1,dur:.5,y:620,s:1}],fn:(t,lt,o)=>({dx:(1-E.out(clamp(lt/.4)))*40,o:dim(t,tN,tSavva-.1)})});
 // airport: plane takes off while "NMIA ची क्षमता" is said
 X(T('NMIA'),tA,540,960,940,`<div class="cd" style="overflow:hidden;height:440px">${SV('0 0 940 440',`<rect width="940" height="440" fill="#EFF6FF"/><circle cx="820" cy="80" r="40" fill="${C.yL}"/><rect y="330" width="940" height="110" fill="${C.slL}"/><rect y="362" width="940" height="46" fill="${C.sl}"/>${[...Array(10)].map((_,i)=>`<rect x="${20+i*96}" y="382" width="52" height="6" fill="#fff"/>`).join('')}
   <rect x="596" y="150" width="30" height="182" fill="${C.slM}"/><rect x="574" y="108" width="74" height="48" rx="8" fill="${C.nv}"/><rect x="584" y="118" width="54" height="18" rx="4" fill="${C.sky}"/>
   <rect x="70" y="214" width="440" height="118" rx="8" fill="#fff" stroke="${C.nv}" stroke-width="6"/><path d="M50 218 Q290 122 530 218Z" fill="${C.nv}"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${92+i*58}" y="262" width="42" height="48" rx="5" fill="${C.sky}"/>`).join('')}
   <text x="290" y="206" font-size="44" font-weight="900" fill="#fff" text-anchor="middle" font-family="P">NMIA</text><g class="pln">${PLANE(C.nv)}</g>`)}</div>`,
  {dy:24,sfx:'whoosh_deep',sfxv:.16,sfxd:.5,draw2:(t,lt,o)=>{const p=E.inout(clamp((t-tN-.25)/1.9)),q=Math.pow(clamp((p-.35)/.65),1.4);o.el.querySelector('.pln').style.transform=`translate(${130+p*700}px,${346-q*250}px) rotate(${-17*clamp((p-.3)/.3)}deg)`}});
 P(T('क्षमता'),tA,540,1228,'क्षमता','out',{st:'font-size:38px'});
 X(T('पहिल्या टप्प्यात'),tA,290,1425,440,`<div class="cd" style="padding:20px 8px 14px"><div class="lb">पहिला टप्पा · ${SP(tVar,'वर्षाला')}</div>${SP(t2,'2 कोटी',`display:block;font:900 100px/1.25 P;color:${C.nv}`)}<div class="lb">${SP(tPr,'प्रवासी')}</div></div>`,{dx:-30,dy:0});
 X(T('सगळे टप्पे'),tA,790,1425,440,`<div class="cd" style="padding:20px 8px 14px;background:${C.nv};border-color:${C.nv}"><div class="lb" style="color:#C7D2FE">सगळे टप्पे झाल्यावर</div>${SP(t9,'9 कोटी',`display:block;font:900 100px/1.25 P;color:${C.y}`)}<div class="lb" style="color:#C7D2FE">${SP(t9+.35,'प्रवासी')}</div></div>`,{dx:30,dy:0});
 sfx(t2,'pop_ui',.25);sfx(t9,'ding',.28);
 // offices under construction
 {const t1=tMumVim-.05,tOff=L(T('नवी ऑफिस')),tBan=L(T('बांधकामात'));
  X(tSavva,t1,540,790,1000,`<div class="hd" style="font-size:56px">नवी मुंबईत</div>`);
  X(T('सव्वा कोटी'),t1,540,905,1000,`<div style="font:900 128px/1.2 P;color:${C.nv}">सव्वा कोटी</div>`,{sfx:'ding',sfxv:.26});
  X(T('चौरस फूट नवी'),t1,540,1020,1000,`<div style="font:800 54px/1.3 P">चौरस फूट <span style="font:600 34px/1 P;color:${C.mut}">(1.23 कोटी)</span></div>`);
  X(T('नवी ऑफिस'),t1,540,1110,1000,`<div class="hd" style="font-size:50px;color:${C.nv}">नवी ऑफिस जागा</div>`);
  const hs=[170,250,210,320,230,280];
  X(T('नवी ऑफिस'),t1,540,1410,940,SV('0 -430 940 460',hs.map((h,i)=>`<g data-g="${D(tOff+i*.17)}" data-dur=".6">${TOWER(30+i*150,130,h,i%2?C.nv:C.nvM,C.sky)}</g>`).join('')+`<rect x="0" y="0" width="940" height="8" rx="4" fill="${C.k}"/>
    <g data-t="${D(tBan)}"><rect x="618" y="-410" width="14" height="410" fill="${C.yD}"/><rect x="470" y="-410" width="330" height="12" fill="${C.y}" stroke="${C.yD}" stroke-width="3"/><path d="M625 -440 L500 -404 M625 -440 L780 -404" stroke="${C.yD}" stroke-width="4"/><rect x="612" y="-446" width="26" height="40" fill="${C.yD}"/><line x1="520" y1="-398" x2="520" y2="-345" stroke="${C.k}" stroke-width="3"/><rect x="500" y="-345" width="40" height="22" fill="${C.sl}"/>
    ${[0,1,2,3].map(i=>`<rect x="476" y="${-316+i*44}" width="138" height="6" fill="${C.y}"/>`).join('')}</g>`,'filter:drop-shadow(0 12px 12px rgba(11,26,51,.14))'),{dy:0});
  P(T('बांधकामात'),t1,250,1285,'बांधकामात','y',{st:'font-size:42px',w:400});
  N(T('बांधकामात'),t1,1670,'Grade A / A+ · CRE Matrix, फेब्रु 2026');
 }
 // airport to airport metro
 {const tM1=L(T('मुंबई विमानतळ ते')),tM2=L(T('नवी मुंबई विमानतळ')),tMet=L(T('मेट्रोलाही'));
  const node=(cx,col,lt,t,a,b)=>`<g data-t="${D(t)}"><circle cx="${cx}" cy="180" r="98" fill="${lt}" stroke="${col}" stroke-width="8"/><g transform="translate(${cx},180) rotate(-20) scale(.95)">${PLANE(col)}</g><text x="${cx}" y="340" font-size="42" font-weight="800" fill="${col}" text-anchor="middle" font-family="P">${a}</text><text x="${cx}" y="394" font-size="42" font-weight="800" fill="${col}" text-anchor="middle" font-family="P">${b}</text></g>`;
  X(tMumVim,tE,540,1020,1000,SV('0 0 960 420',node(170,C.sl,C.slL,tM1,'मुंबई','विमानतळ')+node(790,C.nv,C.nvL,tM2,'नवी मुंबई','विमानतळ')+
    `<path d="M276 180 H684" stroke="${C.nvD}" stroke-width="14" stroke-linecap="round" fill="none" data-d="${D(tMet)}" data-dur=".9"/><path d="M276 180 H684" stroke="${C.y}" stroke-width="5" stroke-dasharray="18 14" fill="none" data-d="${D(tMet)}" data-dur=".9"/>
    <g data-t="${D(tMet)}"><rect x="400" y="56" width="160" height="60" rx="30" fill="${C.nv}"/><text x="480" y="100" font-size="38" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">मेट्रो</text></g>
    <g class="trn"><rect x="-58" y="-26" width="116" height="46" rx="16" fill="#fff" stroke="${C.nv}" stroke-width="5"/><rect x="-42" y="-16" width="24" height="18" rx="4" fill="${C.sky}"/><rect x="-12" y="-16" width="24" height="18" rx="4" fill="${C.sky}"/><rect x="18" y="-16" width="24" height="18" rx="4" fill="${C.sky}"/></g>`),
   {dy:0,draw2:(t,lt,o)=>{const p=E.inout(clamp((t-tMet-.1)/1.1)),e=o.el.querySelector('.trn');e.style.transform=`translate(${340+p*280}px,180px)`;e.style.opacity=clamp((t-tMet)/.25)}});
  sfx(tMet,'whoosh_deep',.14);
  STAMP(T('मंजुरी'),tE,540,1400,'मंजुरी ✓',C.g,{fs:66});
  N(T('मंजुरी')+.3,tE,1530,'Metro Line 8 · राज्य मंत्रिमंडळ, 27 जाने 2026');
 }
}
// ================= Loop 2: why Navi Mumbai itself? reason 3 =================
{const t1=tDar-.05,tKa=L(T('का निवडतात'));
 H(tPanLok,t1,450,`पण ${SP(L(T('लोक नवी')),'लोक')}<br>${SP(L(T('नवी मुंबईच')),'नवी मुंबईच',`color:${C.nv}`)} ${SP(tKa,'का निवडतात?')}`,{st:'font-size:66px;line-height:1.5'});
 X(T('लोक नवी'),t1,540,880,940,SV('-350 -170 700 190',[-190,-40,110].map((x,i)=>`<g transform="translate(${x},0) scale(1.5)">${PERSON([C.sl,C.nv,C.ch][i])}</g>`).join('')+`<g transform="translate(262,-96)"><g data-t="${D(tKa)}"><circle r="62" fill="${C.y}" stroke="${C.yD}" stroke-width="5"/><text y="34" font-size="92" font-weight="900" fill="${C.k}" text-anchor="middle" font-family="P">?</text></g></g>`,'filter:drop-shadow(0 12px 12px rgba(11,26,51,.14))'));
 X(tTis,t1,540,1290,660,`<div class="cd" style="display:flex;align-items:center;justify-content:center;gap:28px;padding:28px 30px 22px"><div style="width:130px;height:130px;border-radius:50%;background:${C.nv};color:#fff;font:900 92px/134px P;flex:none">3</div><div style="font:800 62px/1.3 P">तिसरं कारण</div></div>`,{sfx:'pop_ui',sfxv:.25});
 P(T('सगळ्यात मोठं'),t1,540,1500,'सगळ्यात मोठं','y',{st:'font-size:56px'});
}
// ================= Reason 3: price per sq ft =================
{const t1=tMhanun-.05,tNi=L(T('निम्म्याहून'));
 X(tDar,t1,540,400,700,`<div style="display:flex;justify-content:center;align-items:center;gap:24px"><div style="width:104px;height:104px;border-radius:50%;background:${C.y};border:6px solid ${C.yD};font:900 66px/100px P;color:${C.k};box-sizing:border-box">₹</div><div style="font:900 104px/1.2 P;color:${C.nv}">दर</div></div>`,{sfx:'pop_ui',sfxv:.25});
 N(T('रुपये चौरस'),t1,505,'रुपये / चौरस फूट',{st:`font-size:36px;color:${C.k}`});
 const PC=(traw,y,name,col,frac,tp,price,range,i)=>X(traw,t1,540,y,920,`<div class="cd" style="padding:22px 36px 18px;text-align:left"><div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font:800 50px/1.3 P">${name}</div>${SP(tp,price,`font:900 64px/1.2 P;color:${col}`)}</div>
   <div style="position:relative;height:56px;border-radius:14px;background:#EEF1F6;margin-top:10px;width:600px"><div data-gx="${D(tp)}" data-dur=".7" style="height:56px;border-radius:14px;background:${col};width:${Math.round(frac*600)}px"></div>${SP(tNi+i*.12,'',`position:absolute;left:297px;top:-12px;height:80px;border-left:6px dashed ${C.r}`)}</div>
   <div style="font:600 26px/1.4 P;color:${C.mut};margin-top:6px">${SP(tp+.25,'Knight Frank H1 2026: ₹'+range)}</div></div>`,{dy:0,dx:i%2?40:-40,sfx:'pop_ui',sfxv:.22});
 PC(T('अंधेरी'),720,`अंधेरी${SP(L(T('घाटकोपरमध्ये')),', घाटकोपर')}`,C.sl,1,L(T('सत्तावीस')),'₹27,000','26,263 – 27,862',0);
 PC(T('खारघरमध्ये अकरा'),1000,'खारघर',C.nv,12000/27000,L(T('अकरा')),'₹11,000–12,000','10,500 – 12,351',1);
 PC(T('पनवेलला'),1280,'पनवेल',C.nv,9000/27000,L(T('नऊ हजार म्हणजे')),'₹9,000','8,899 – 9,008',2);
 P(T('निम्म्याहून'),t1,540,1510,'निम्म्याहून कमी','y',{st:'font-size:58px',sfx:'ding',sfxv:.28});
}
// ================= big builders came too: Kharghar plot =================
{const t1=tIsh-.05,tMo=T('मोठे बिल्डरही'),tEk=L(T('एकाने')),tSade=L(tSadeR),t716=L(t716R);
 H(tMhanun,t1,420,`म्हणूनच ${SP(L(tMo),'मोठे बिल्डरही',`color:${C.nv}`)}<br>${SP(L(T('इकडे आले')),'इकडे आले')}`,{st:'font-size:60px;line-height:1.5'});
 X(T('एकाने'),t1,540,790,290,`<div style="width:290px;height:290px;border-radius:50%;background:${C.yL};border:6px solid ${C.y};box-sizing:border-box"></div>`,{z:36,dy:0,fn:(t,lt)=>({s:.8+.2*E.out(clamp(lt/.35))})});
 for(let i=0;i<3;i++)X(tMo+i*.25,t1,290+i*250,790,200,BUILDER,{z:40,fn:(t,lt)=>({dx:-(1-E.out(clamp(lt/.55)))*260,o:i==1?1:1-.6*clamp((t-tEk)/.3),s:i==1?1+.1*E.out(clamp((t-tEk)/.3)):1})});
 sfx(tEk,'pop_ui',.25);
 X(T('खारघरमध्ये',69),t1,540,1190,900,`<div class="cd" style="overflow:hidden;height:400px">${SV('0 0 900 400',`<rect width="900" height="400" fill="#F3F4F6"/><rect y="300" width="900" height="52" fill="#CBD5E1"/>${[...Array(9)].map((_,i)=>`<rect x="${20+i*104}" y="323" width="56" height="6" fill="#fff"/>`).join('')}<rect x="150" width="48" height="300" fill="#CBD5E1"/>
   ${[[20,30,110,100],[20,160,110,110],[760,40,120,90],[760,160,120,110],[230,30,70,230]].map(d=>`<rect x="${d[0]}" y="${d[1]}" width="${d[2]}" height="${d[3]}" rx="8" fill="#E5E7EB"/>`).join('')}
   <rect data-t="${D(tSade)}" x="330" y="64" width="400" height="200" rx="6" fill="${C.yL}"/><rect x="330" y="64" width="400" height="200" rx="6" fill="none" stroke="${C.nv}" stroke-width="6" stroke-dasharray="20 12"/>
   <text data-t="${D(tSade)}" x="530" y="186" font-size="56" font-weight="900" fill="${C.nv}" text-anchor="middle" font-family="P">साडेसहा एकर</text>
   <path d="M530 62 c-30 -34 -34 -74 0 -76 c34 2 30 42 0 76z" fill="${C.r}"/><circle cx="530" cy="20" r="11" fill="#fff"/><text x="580" y="42" font-size="44" font-weight="800" fill="${C.k}" font-family="P">खारघर</text>`)}</div>`,{dy:24});
 sfx(tSade,'pop_ui',.25);
 A({t0:t716,t1,x:540,y:1490,w:1000,cls:'chipw noshadow',z:45,enter:'fade',din:.3,exit:'fade',dout:.25,float:0,html:'',count:{t0:t716,t1:t716+.85,from:0,to:716,fmt:v=>`<div style="font:900 124px/1.2 P;color:${C.nv}">₹${v} कोटी</div>`},sfx:'ding',sfxv:.28});
 N(T('मोजले'),t1,1595,'सिडको लिलाव · ऑक्टो 2024');
}
// ================= Caution: unsold homes =================
{const tA1=tGhai-.05,t1=tTaba-.05,tAj=L(T('अजून विकली')),tVeg=L(T('आत्ताच्या')),tVik=L(T('ती विकायला'));
 P(T('एक इशारा',70),t1,540,400,'⚠ एक इशारा','r',{st:'font-size:56px'});
 X(T('नवी मुंबईत जवळपास'),tA1,540,535,1000,`<div class="hd" style="font-size:54px">नवी मुंबईत ${SP(L(T('जवळपास पस्तीस')),'जवळपास',`color:${C.mut}`)}</div>`);
 X(T('पस्तीस'),tA1,540,680,1000,`<div style="font:900 150px/1.15 P;color:${C.r}">35,000 ${SP(L(T('घरं अजून')),'घरं',`font-size:84px;color:${C.k}`)}</div>`,{sfx:'pop_ui',sfxv:.28});
 N(T('घरं अजून'),tA1,790,'34,837 · Knight Frank H1 2026');
 const hs=[250,330,280,360,300,270];
 X(T('अजून विकली'),tA1,540,1080,940,SV('0 -400 940 430',hs.map((h,i)=>TOWER(20+i*153,133,h,'#CBD5E1',C.slM)+`<g transform="translate(${20+i*153+66},${-h*.55})"><g data-t="${D(tAj+i*.24)}"><rect x="-64" y="-24" width="128" height="48" rx="8" fill="${C.r}" transform="rotate(-5)"/><text y="9" font-size="23" font-weight="800" fill="#fff" text-anchor="middle" font-family="P" transform="rotate(-5)">न विकलेली</text></g></g>`).join('')+`<rect x="0" y="0" width="940" height="8" rx="4" fill="${C.k}"/>`,'filter:drop-shadow(0 12px 12px rgba(11,26,51,.14))'),{dy:0});
 for(let i=0;i<6;i++)sfx(tAj+i*.24,'pop_ui',.14);
 X(T('आत्ताच्या'),tA1,280,1470,400,`<div class="cd" style="padding:22px 10px 14px"><div style="width:210px;margin:0 auto">${SV('-90 -84 180 96',`<path d="M-74 0 A74 74 0 0 1 74 0" fill="none" stroke="#EEF1F6" stroke-width="18" stroke-linecap="round"/><path d="M-74 0 A74 74 0 0 1 -37 -64" fill="none" stroke="${C.r}" stroke-width="18" stroke-linecap="round"/><g class="nd"><path d="M-5 0 L0 -62 L5 0Z" fill="${C.k}"/></g><circle r="9" fill="${C.k}"/>`)}</div><div style="font:800 38px/1.4 P;margin-top:8px">आत्ताच्या वेगाने</div></div>`,
  {dx:-30,dy:0,draw2:(t,lt,o)=>{o.el.querySelector('.nd').style.transform=`rotate(${-90+E.out(clamp((t-tVeg)/.7))*48}deg)`}});
 X(T('ती विकायला'),tA1,770,1470,500,`<div class="cd" style="padding:18px 22px 10px"><div class="lb" style="margin-bottom:8px">ती विकायला</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${[...Array(8)].map((_,i)=>`<div style="height:42px;border-radius:8px;background:#EEF1F6;overflow:hidden"><div data-gx="${D(tVik+.1+i*.15)}" data-dur=".2" style="height:100%;background:${C.r}"></div></div>`).join('')}</div>
   <div style="margin-top:14px">${SP(L(T('दोन वर्षं')),'2 वर्षं',`font:900 64px/1.4 P;color:${C.r}`)} ${SP(L(T('लागतील')),'लागतील',`font:700 38px/1.3 P;margin-left:10px`)}</div></div>`,{dx:30,dy:0});
 sfx(L(T('दोन वर्षं')),'pop_ui',.25);
 // hurry is the builder's, not yours
 X(tGhai,t1,540,620,1000,`<div class="hd" style="font-size:60px">म्हणजे ${SP(L(T('घाई')),'घाई',`color:${C.r};font:900 104px/1.2 P`)}</div>`);
 X(T('बिल्डरची'),t1,290,1100,460,`<div class="cd" style="padding:30px 10px 26px;border-color:${C.r}"><div style="width:230px;margin:0 auto">${BUILDER}</div><div style="margin-top:22px"><span class="pl r" style="font-size:46px">बिल्डरची आहे</span></div></div>`,{dx:-40,dy:0,sfx:'pop_ui',sfxv:.25});
 X(T('तुमची नाही'),t1,790,1100,460,`<div class="cd" style="padding:30px 10px 26px;border-color:${C.g}"><div style="width:230px;margin:0 auto">${BUYER}</div><div style="margin-top:22px"><span class="pl g" style="font-size:46px">तुमची नाही</span></div></div>`,{dx:40,dy:0,sfx:'ding',sfxv:.26});
}
// ================= MahaRERA: check the possession date =================
{const t1=tTumhi-.05,tK=L(T('कधी')),tM=L(T('महारेरावर')),tTp=L(T('तपासा'));
 H(tTaba,t1,420,`ताबा ${SP(tK,'कधी?',`color:${C.nv}`)}`,{st:'font-size:80px'});
 X(tTaba,t1,540,620,300,SV('-150 -70 300 140',`<g transform="translate(-70,0)"><circle cx="-30" cy="0" r="34" fill="none" stroke="${C.yD}" stroke-width="14"/><path d="M4 0 H96 M70 0 V26 M92 0 V20" stroke="${C.yD}" stroke-width="14" stroke-linecap="round" fill="none"/></g><g transform="translate(96,0)"><g data-t="${D(tK)}"><rect x="-48" y="-50" width="96" height="100" rx="12" fill="#fff" stroke="${C.nv}" stroke-width="6"/><rect x="-48" y="-50" width="96" height="30" rx="10" fill="${C.nv}"/><text y="36" font-size="58" font-weight="900" fill="${C.nv}" text-anchor="middle" font-family="P">?</text></g></g>`,'filter:drop-shadow(0 10px 10px rgba(11,26,51,.14))'));
 X(T('महारेरावर'),t1,540,1090,430,`<div style="width:430px;height:660px;border-radius:52px;background:${C.k};padding:46px 18px;box-sizing:border-box;box-shadow:0 26px 50px rgba(39,39,42,.25)"><div style="background:#fff;height:100%;border-radius:26px;padding:28px 22px;box-sizing:border-box;text-align:left">
   <img src="a/logo_maharera.png" style="height:84px;display:block;margin:0 auto 18px"><div style="font:800 28px/1.3 P;color:${C.mut}">Project details</div>
   <div style="margin-top:16px;padding:14px;border-radius:14px;background:#F3F4F6;font:700 26px/1.3 P">Project name</div>
   <div style="position:relative;margin-top:14px;padding:18px 14px;border-radius:14px;background:#F3F4F6;font:800 28px/1.3 P">Proposed completion date${SP(tTp,'',`position:absolute;inset:-4px;border:5px solid ${C.g};border-radius:16px;background:rgba(22,163,74,.10)`)}</div>
   <div style="margin-top:14px;padding:14px;border-radius:14px;background:#F3F4F6;font:700 26px/1.3 P">Quarterly progress</div></div></div>`,{dy:60,din:.45,sfx:'pop_ui',sfxv:.25});
 P(T('तपासा'),t1,540,1500,'महारेरावर तपासा ✓','g',{st:'font-size:50px',sfx:'ding',sfxv:.26});
}
// ================= question + comment =================
{const t1=tOut-.05;
 H(tTumhi,t1,420,'तुम्ही?',{st:'font-size:84px'});
 X(T('नवी मुंबईत घर घ्याल'),t1,540,640,780,`<div class="cd" style="display:flex;align-items:center;gap:26px;padding:24px 34px 20px;background:${C.nv};border-color:${C.nv}"><div style="width:110px;flex:none">${SV('-62 -50 124 108',HOUSE('#fff',C.y).replace('fill="#fff" opacity=".92"',`fill="${C.nv}"`))}</div><div style="font:800 52px/1.3 P;color:#fff">नवी मुंबईत घर घ्याल</div></div>`,{dx:-50,dy:0,sfx:'pop_ui',sfxv:.25});
 X(T('की मुंबईतच'),t1,540,790,90,`<div style="width:90px;height:90px;border-radius:50%;background:${C.ch};color:#fff;font:800 40px/94px P">की</div>`,{dy:0,z:46});
 X(T('मुंबईतच राहाल'),t1,540,940,780,`<div class="cd" style="display:flex;align-items:center;gap:26px;padding:24px 34px 20px"><div style="width:110px;flex:none">${SV('0 -112 124 114',TOWER(4,52,108,C.sl,C.slL)+TOWER(64,56,80,'#64748B',C.slL))}</div><div style="font:800 52px/1.3 P;color:${C.sl}">मुंबईतच राहाल</div></div>`,{dx:50,dy:0,sfx:'pop_ui',sfxv:.25});
 COMMENT_BOX(T('कमेंटमध्ये'),t1,T('कमेंटमध्ये')+.1,T('सांगा')+.05,'नवी मुंबई 🏠',{y:1330});
}
// ================= Outro =================
A({t0:tOut,t1:END+1,x:540,y:680,w:460,cls:'noshadow',z:50,enter:'fade',din:.4,float:0,fn:(t,lt)=>({s:.9+.1*E.out(clamp(lt/.4))}),
  html:`<div style="background:#FAF6EE;border-radius:34px;padding:46px 52px;border:4px solid ${C.ch};box-shadow:0 26px 50px rgba(39,39,42,.18)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(tOut+.15,END+1,T('फॉलो')+.45,{y:1040,w:600,fs:38,col:C.nv,label:'आमच्या पेजला Follow करा →'});
X(tOut+.45,END+1,540,1330,900,`<div style="font:600 24px/1.5 P;color:${C.mut}">Knight Frank India Real Estate H1 2026 · CRE Matrix (FPJ) · PIB 12 जाने 2024 · AIR 8 ऑक्टो 2025 · राज्य मंत्रिमंडळ 27 जाने 2026 · Business Standard 16 ऑक्टो 2024<br>नकाशा © OpenStreetMap contributors · * माहितीसाठी, गुंतवणूक सल्ला नाही · 12 डिसें 2026 पर्यंत</div>`,{dy:10});
}
