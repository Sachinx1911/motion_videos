const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// नवी मुंबई: MMR चं 5 पैकी 1 घर (12 Dec 2026). Look "Mangrove map" (look.md approved): white page + flat 2D MMR map
// from OSM (site/a/map.png, built by raw/build_map.py). Palette #11 Mangrove Gold: green = Navi Mumbai, gold = numbers/₹,
// slate = Mumbai, red only for the caution. Transition = map zoom (map windows enter with a zoom-in).
// Every element at its spoken word minus 0.12 s (L). Times from Q() (site/cues.js).
const C={k:'#10233B',g:'#157A5A',lg:'#D5EFE4',y:'#E9A23B',ly:'#FBEACB',s:'#4A5868',r:'#DC2626',lr:'#F3C4C4',sea:'#DDEFFA',ch:'#A8977F',gr:'#6B7280',gh:'#C9CED6'};
{const st=document.createElement('style');st.textContent=`
#root{background:#fff!important;color:${C.k}}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.03!important}
.pl{display:inline-block;border-radius:999px;padding:16px 36px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 8px 0 rgba(0,0,0,.10)}
.pl.k{background:${C.k};color:#fff}.pl.g{background:${C.g};color:#fff}.pl.r{background:${C.r};color:#fff}.pl.y{background:${C.y};color:${C.k}}.pl.ly{background:${C.ly};color:${C.k}}.pl.s{background:${C.s};color:#fff}.pl.c{background:${C.ch};color:#fff}
.hd{font:800 64px/1.35 P;color:${C.k};text-align:center}
.big{font:900 300px/1 P;color:${C.g};text-align:center;letter-spacing:-6px}
.nt2{font:600 30px/1.4 P;color:${C.gr}}
.stp{display:inline-block;border:12px solid currentColor;border-radius:24px;padding:14px 36px 6px;font:900 70px/1.2 P;background:rgba(255,255,255,.9);white-space:nowrap}
svg [data-t]{transform-box:fill-box;transform-origin:center}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=94.6;window.END=END;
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
const N=(t0,t1,y,txt,o={})=>X(t0,t1,540,y,980,`<div class="nt2" style="${o.st||''}">${txt}</div>`,Object.assign({dy:10},o));
const SV=(vb,inner)=>`<svg viewBox="${vb}" width="100%" style="overflow:visible">${inner}</svg>`;
const STAMP=(t0,t1,x,y,txt,col,o={})=>X(t0,t1,x,y,o.w||900,`<span class="stp" style="color:${col};transform:rotate(${o.rot||-6}deg);font-size:${o.fs||70}px">${txt}</span>`,Object.assign({enter:'stamp',din:.3,fn:null,z:60,sfx:'stamp',sfxv:.5},o));
const D=v=>(+v).toFixed(2);
const HOUSE=(c,extra='')=>`<path d="M-50 0 L0 -46 L50 0 V56 H-50Z" fill="${c}" ${extra}/><rect x="-15" y="18" width="30" height="38" fill="#fff" opacity=".85"/>`;

// ---------- map space (1x): 1080 x 1249, lon 72.78..73.18, lat 19.30..18.86 ----------
const MX=lo=>(lo-72.78)/0.40*1080, MY=la=>(19.30-la)*2839.1;
const PL={sewri:[72.8626,18.9994],chirle:[73.0147,18.9541],nmia:[73.0657,18.9913],kharghar:[73.0735,19.0525],panvel:[73.1221,18.9895],
  vashi:[72.9987,19.0632],andheri:[72.8464,19.1196],ghatkopar:[72.9083,19.0856],csmia:[72.8638,19.0901],thane:[72.9781,19.2183],airoli:[72.9986,19.1590]};
const MP=k=>[MX(PL[k][0]),MY(PL[k][1])];
const PIN=(k,col,lab,t,o={})=>{const [x,y]=MP(k);const r=o.r||12,fs=o.fs||34,dx=o.dx||0,dy=o.dy===undefined?-26:o.dy;
  return `<g data-t="${D(t)}"><circle cx="${x}" cy="${y}" r="${r*2.2}" fill="${col}" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#fff" stroke-width="${r*.4}"/>
  ${lab?`<text x="${x+dx}" y="${y+dy}" font-size="${fs}" font-weight="800" fill="${col}" text-anchor="${o.a||'middle'}" font-family="P" paint-order="stroke" stroke="#fff" stroke-width="${fs*.22}">${lab}</text>`:''}</g>`};
const LAB=(lo,la,txt,col,fs,t,o={})=>`<text data-t="${D(t)}" x="${MX(lo)}" y="${MY(la)}" font-size="${fs}" font-weight="${o.w||800}" fill="${col}" text-anchor="middle" font-family="P" opacity=".9" paint-order="stroke" stroke="#fff" stroke-width="${o.sw||0}" letter-spacing="${o.ls||0}">${txt}</text>`;
// map window: views = [[t,cx,cy,zoom],...] in map space; overlay = svg string (map coordinates)
const MAPW=(t0,t1,views,overlay,o={})=>A(Object.assign({t0:L(t0),t1,x:540,y:o.y||1010,w:1080,cls:'noshadow',z:20,enter:'zoom',din:.6,exit:'fade',dout:.3,float:0,sfx:'whoosh',sfxv:.35,
  html:`<div style="width:1080px;height:${o.h||1120}px;overflow:hidden;position:relative;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 7%,#000 93%,transparent 100%)"><div class="mv" style="position:absolute;left:0;top:0;width:1080px;height:1249px;transform-origin:0 0"><img src="a/map.png" style="width:1080px;height:1249px;display:block"><svg viewBox="0 0 1080 1249" width="1080" height="1249" style="position:absolute;left:0;top:0;overflow:visible">
   <g class="wv">${[...Array(14)].map((_,i)=>`<path d="M${(i*173)%1000} ${(i*311)%1200+20} q14 -8 28 0 t28 0" stroke="#A9D3EC" stroke-width="3" fill="none"/>`).join('')}</g>${overlay}</svg></div></div>`,
  draw:(t,lt,oo)=>{REV(t,lt,oo);const cx=KF(t,views.map(v=>[v[0],v[1]])),cy=KF(t,views.map(v=>[v[0],v[2]])),z=KF(t,views.map(v=>[v[0],v[3]]));
    const hh=(o.h||1120)/2;oo.el.querySelector('.mv').style.transform=`translate(${540-cx*z}px,${hh-cy*z}px) scale(${z})`;
    oo.el.querySelector('.wv').style.transform=`translate(${Math.sin(t*.6)*14}px,${Math.cos(t*.4)*6}px)`;if(o.draw3)o.draw3(t,lt,oo)}},o.extra||{}));

// ---------- world (whole reel): white page + drifting wave lines + logo chip + progress ----------
{const wl=[...Array(26)].map((_,i)=>[(i*263)%1040+20,(i*397)%1800+60,.4+(i%5)*.15]);
 A({t0:-1,t1:END+2,x:540,y:960,w:1080,cls:'noshadow',z:1,enter:'fade',din:.01,float:0,html:`<div style="width:1080px;height:1920px;background:linear-gradient(180deg,#fff 0%,#fff 60%,#F1F9F5 100%)"><svg width="1080" height="1920">${wl.map(d=>`<path class="wl" d="M0 0 q16 -9 32 0 t32 0" stroke="${C.g}" stroke-opacity=".13" stroke-width="4" fill="none"/>`).join('')}</svg></div>`,
  draw:(t,lt,o)=>{o.el.querySelectorAll('.wl').forEach((e,i)=>{const d=wl[i];e.setAttribute('transform',`translate(${(d[0]+t*12*d[2])%1100-20},${d[1]+Math.sin(t*d[2]+i)*16})`)})}});
 A({t0:-1,t1:END+2,x:150,y:84,w:240,cls:'chipw noshadow',z:80,enter:'fade',din:.01,float:0,html:`<span style="display:inline-block;background:${C.ch};color:#fff;font:800 30px/1 P;padding:16px 26px 12px;border-radius:999px">SRS Dwell</span>`});
 A({t0:-1,t1:END+2,x:540,y:1880,w:1000,cls:'noshadow',z:80,enter:'fade',din:.01,float:0,html:`<div style="height:10px;border-radius:5px;background:#EEE"><div class="pb" style="height:10px;border-radius:5px;background:${C.g};width:0"></div></div>`,
  draw:(t,lt,o)=>{o.el.querySelector('.pb').style.width=(clamp(t/END)*100)+'%'}});
}

// ---------- cue times ----------
const t2014=T('दोन हजार चौदाला'),t12=T('बारा वर्षांत'),tPahila=T('पहिलं कारण'),tPan1=T('पण नुसत्या'),tDusra=T('दुसरं कारण'),
  tSavva=T('सव्वा कोटी'),tMumVim=T('आणि मुंबई विमानतळ'),tPanLok=T('पण लोक'),tDar=T('मोठं दर'),tMhanun=T('म्हणूनच'),
  tIsh=T('पण एक इशारा'),tTaba=T('ताबा कधी'),tTumhi=T('तुम्ही नवी'),tFo=T('आणि फॉलो');

// ================= Promise: 1 / 5 =================
{const t1=t2014-.05,tNM=L(T('आता नवी मुंबईत'));
 H(0,t1,330,'MMR मध्ये विकलेली घरं',{st:'font-size:62px',din:.01});
 X(0,t1,540,640,1000,`<div class="big">1 / 5</div>`,{din:.01,dy:0,fn:(t,lt)=>({s:1+Math.sin(lt*2.4)*.012})});
 X(0,t1,540,1000,900,SV('-300 -70 600 140',[0,1,2,3,4].map(i=>`<g transform="translate(${-240+i*120},0)">${HOUSE(C.gh)}${i==2?`<g data-t="${D(tNM)}">${HOUSE(C.g)}</g>`:''}</g>`).join('')),{din:.01,dy:0});
 sfx(tNM,'ding',.35);
 X(tNM,t1,540,1160,900,`<div class="hd" style="color:${C.g};font-size:72px">नवी मुंबईत</div>`,{dy:20,sfx:'pop',sfxv:.3});
 P(T('मुंबई परिसरात')+1.2,t1,540,1310,'Knight Frank · H1 2026','ly',{st:'font-size:36px'});
}
// ================= 2014 → H1 2026 bars =================
{const t1=t12-.05,t16=L(T('सोळा टक्के')),t22=L(T('बावीस टक्के'));
 H(t2014,t1,330,'MMR मध्ये नवी मुंबईचा वाटा',{st:'font-size:58px'});
 const bar=(x,h,col,tt,lab,yr)=>`<g><rect x="${x}" y="${-h}" width="230" height="${h}" rx="22" fill="${col}" data-t="${D(tt)}" style="transform-origin:${x+115}px 0px"/><text data-t="${D(tt+.2)}" x="${x+115}" y="${-h-30}" font-size="96" font-weight="900" fill="${col}" text-anchor="middle" font-family="P">${lab}</text><text data-t="${D(tt)}" x="${x+115}" y="70" font-size="44" font-weight="800" fill="${C.k}" text-anchor="middle" font-family="P">${yr}</text></g>`;
 X(t2014,t1,540,1060,820,SV('0 -800 820 900',bar(110,16*30,C.gh,t16,'16%','2014')+bar(480,22*30,C.g,t22,'22%','H1 2026')),{dy:0});
 sfx(t16,'pop',.4);sfx(t22,'ding',.4);
 N(t22+.5,t1,1590,'≈ 6 पैकी 1 &nbsp;→&nbsp; <b style="color:'+C.g+'">5 पैकी 1</b>',{st:'font-size:40px;color:'+C.k});
}
// ================= overview map + V1 Atal Setu (one map window, zoom in) =================
{const t1=tPan1-.05,tMT=L(T('MTHL')),tAtal=L(T('अटल सेतू')),tDon=L(T('दोन तास')),tArdha=L(T('अर्ध्या तासाच्या')),tTin=L(T('तीन कारणं')),tIsh1=L(T('एक इशारा'));
 const [sx,sy]=MP('sewri'),[cx,cy]=MP('chirle');
 // bridge: straight Sewri -> Chirle approximated by OSM ends (path replaced by OSM geometry if raw/setu.json is used)
 const br=window.SETU_PATH||`M${sx} ${sy} L${cx} ${cy}`;
 const ov=LAB(72.88,19.17,'मुंबई',C.s,54,L(t12)+.3,{sw:10})+LAB(73.08,19.13,'नवी मुंबई',C.g,54,L(t12)+.6,{sw:10})+LAB(72.97,19.24,'ठाणे',C.gr,34,L(t12)+.8,{sw:8})+
   `<path d="${br}" fill="none" stroke="${C.y}" stroke-width="12" stroke-linecap="round" data-d="${D(tAtal)}" data-dur="1.3"/>`+
   PIN('sewri',C.s,'शिवडी',tMT,{dy:-30,a:'end',dx:-6})+PIN('chirle',C.g,'चिर्ले',tMT+.15,{dy:56});
 MAPW(t12,t1,[[L(t12),560,760,.92],[tPahila,560,760,.92],[tMT,440,920,1.45],[t1,440,920,1.5]],ov,{y:1000,h:1060});
 H(t12,tPahila-.05,280,'12 वर्षांत, का?',{st:'font-size:72px'});
 P(tTin,tPahila-.05,280,1640,'① अंतर','g',{w:480});P(tTin+.25,tPahila-.05,800,1640,'② विमानतळ','g',{w:480});
 P(tTin+.5,tPahila-.05,280,1760,'③ दर','g',{w:480});P(tIsh1,tPahila-.05,800,1760,'⚠ इशारा','r',{w:480});
 H(tPahila,t1,280,'पहिलं कारण: <span style="color:'+C.g+'">अंतर</span>',{st:'font-size:66px'});
 P(T('जानेवारी'),t1,540,400,'MTHL = अटल सेतू · जाने 2024','ly',{st:'font-size:38px'});
 sfx(tAtal,'whoosh',.4);
 X(tDon,t1,250,1650,440,`<div style="font:800 80px/1 P;color:${C.s}">~2 तास</div>`,{sfx:'pop',sfxv:.3});
 X(tArdha,t1,540,1650,120,`<div style="font:900 70px/1 P;color:${C.k}">→</div>`,{dx:-40,dy:0});
 X(tArdha+.15,t1,820,1650,480,`<div style="font:900 80px/1 P;color:${C.g}">&lt; 30 मि.</div>`,{sfx:'ding',sfxv:.35});
 N(tArdha+.5,t1,1760,'दक्षिण मुंबई ↔ नवी मुंबई (Knight Frank)',{st:'font-size:28px'});
}
// ================= Loop 1: bridge alone is not enough =================
{const t1=tDusra-.05,tKam=L(T('कामही'));
 H(tPan1,t1,330,'नुसता पूल पुरेसा नाही',{st:'font-size:66px'});
 X(tPan1,t1,540,900,520,SV('-60 -60 120 130',HOUSE(C.g)),{enter:'pop',din:.45,dy:0,fn:(t,lt)=>({s:1+Math.sin(lt*3)*.02})});
 X(tPan1+.4,t1,540,1230,200,`<div style="font:900 170px/1 P;color:${C.y}">?</div>`,{enter:'pop',sfx:'pop',sfxv:.3,fn:(t,lt)=>({r:Math.sin(lt*4)*6})});
 X(tKam,t1,540,1420,900,SV('0 -260 900 270',[0,1,2,3,4].map(i=>{const h=[140,220,180,250,160][i];return `<g data-t="${D(tKam+i*.08)}"><rect x="${30+i*175}" y="${-h}" width="130" height="${h}" rx="8" fill="${C.lg}" stroke="${C.g}" stroke-width="4"/>${[...Array(Math.floor(h/45))].map((_,j)=>`<rect x="${50+i*175}" y="${-h+18+j*45}" width="90" height="16" rx="4" fill="${C.g}" opacity=".35"/>`).join('')}</g>`}).join('')),{dy:30});
 H(tKam,t1,1560,'<span style="color:'+C.g+'">घराजवळ कामही हवं</span>',{st:'font-size:56px'});
}
// ================= V2: NMIA =================
{const t1=tSavva-.05,tN=L(T('NMIA')),t2=L(T('दोन कोटी')),t9=L(T('नऊ कोटी'));
 const [ax,ay]=MP('nmia');
 const ov=PIN('nmia',C.k,'NMIA ✈',tN,{r:14,fs:38,dy:-34})+PIN('panvel',C.g,'पनवेल',tN+.3,{fs:28,dy:44,r:9})+PIN('kharghar',C.g,'खारघर',tN+.45,{fs:28,r:9})+
   `<path d="M${ax-520} ${ay-260} Q ${ax-200} ${ay-330} ${ax} ${ay}" fill="none" stroke="${C.gr}" stroke-width="5" stroke-dasharray="14 12" data-d="${D(tN+.2)}" data-dur="1.2"/>`;
 MAPW(tDusra,t1,[[L(tDusra),700,860,1.0],[tN,740,880,1.6],[t1,760,880,1.7]],ov,{y:1000,h:1000});
 H(tDusra,t1,280,'दुसरं कारण: <span style="color:'+C.g+'">विमानतळ + ऑफिस</span>',{st:'font-size:58px'});
 X(t2,t1,290,1600,460,`<div style="font:900 96px/1 P;color:${C.y}">2 कोटी</div><div class="nt2" style="margin-top:8px">प्रवासी/वर्ष · टप्पा 1</div>`,{sfx:'pop',sfxv:.35});
 X(t9,t1,790,1600,460,`<div style="font:900 96px/1 P;color:${C.g}">9 कोटी</div><div class="nt2" style="margin-top:8px">सगळे टप्पे झाल्यावर</div>`,{sfx:'ding',sfxv:.35});
}
// ================= V2: offices =================
{const t1=tMumVim-.05,tS=L(tSavva);
 H(tSavva-.6,t1,330,'नवी मुंबईत ऑफिस जागा बांधकामात',{st:'font-size:56px'});
 X(tS,t1,540,920,980,SV('0 -560 980 580',[0,1,2,3,4,5].map(i=>{const h=[260,400,330,520,300,440][i];return `<g data-t="${D(tS+i*.1)}"><rect x="${20+i*160}" y="${-h}" width="125" height="${h}" rx="8" fill="${i==3?C.g:'#9FC9B6'}"/>${[...Array(Math.floor(h/50))].map((_,j)=>`<rect x="${36+i*160}" y="${-h+20+j*50}" width="93" height="18" rx="4" fill="#fff" opacity=".55"/>`).join('')}</g>`}).join('')+`<rect x="0" y="0" width="980" height="10" fill="${C.k}"/>`),{dy:40});
 const c=A({t0:tS,t1,x:540,y:1340,w:1000,cls:'chipw noshadow',z:45,enter:'pop',din:.4,float:0,html:'',count:{t0:tS,t1:tS+1.1,from:0,to:123,fmt:v=>`<div style="font:900 130px/1 P;color:${C.g}">${(v/100).toFixed(2)} कोटी</div>`},sfx:'ding',sfxv:.35});
 N(tS+.3,t1,1460,'चौ. फूट · Grade A / A+ ऑफिस',{st:'font-size:36px;color:'+C.k});
 P(tS+.6,t1,540,1580,'CRE Matrix · फेब्रु 2026','ly',{st:'font-size:32px'});
}
// ================= V2: airport ↔ airport metro =================
{const t1=tPanLok-.05,tM=L(T('मेट्रोलाही')),tMan=L(T('मंजुरी'));
 const [ax,ay]=MP('csmia'),[bx,by]=MP('nmia');
 const ov=PIN('csmia',C.s,'मुंबई विमानतळ ✈',L(tMumVim)+.4,{fs:32,dy:-30})+PIN('nmia',C.g,'नवी मुंबई विमानतळ ✈',L(T('नवी मुंबई विमानतळ'))+.1,{fs:32,dy:50})+
   `<path d="M${ax} ${ay} C ${ax+160} ${ay+40}, ${bx-200} ${by-200}, ${bx} ${by}" fill="none" stroke="${C.y}" stroke-width="10" stroke-dasharray="22 14" stroke-linecap="round" data-d="${D(tM)}" data-dur="1.1"/>`;
 MAPW(tMumVim,t1,[[L(tMumVim),520,760,1.0],[t1,520,760,1.08]],ov,{y:1000,h:1000});
 H(tMumVim,t1,280,'विमानतळ ↔ विमानतळ मेट्रो',{st:'font-size:62px'});
 STAMP(tMan,t1,540,1620,'मंजूर · 27 जाने 2026',C.g,{fs:58});
 N(tMan+.3,t1,1760,'Metro Line 8 · रेषा फक्त सूचक',{st:'font-size:28px'});
}
// ================= Loop 2: why Navi Mumbai? 3 =================
{const t1=tDar-.05;
 H(tPanLok,t1,420,'मग लोक नवी मुंबईच का निवडतात?',{st:'font-size:60px'});
 X(T('तिसरं कारण'),t1,540,960,600,`<div style="font:900 420px/1 P;color:${C.y}">3</div>`,{enter:'pop',sfx:'pop',sfxv:.45,fn:(t,lt)=>({s:1+Math.sin(lt*3)*.02})});
 P(T('सगळ्यात मोठं'),t1,540,1330,'सगळ्यात मोठं कारण','g',{st:'font-size:46px'});
}
// ================= V3: prices =================
{const t1=tMhanun-.05,tA=L(T('अंधेरी')),tK=L(T('खारघरमध्ये अकरा')),tP=L(T('पनवेलला')),tNi=L(T('निम्म्याहून'));
 H(tDar,t1,300,'तिसरं कारण: <span style="color:'+C.y+'">दर</span>',{st:'font-size:66px'});
 N(tDar+.2,t1,400,'₹ / चौ. फूट · Knight Frank H1 2026',{st:'font-size:32px;color:'+C.k});
 const MAXV=27900,BW=860;
 const row=(y,tt,name,lo,hi,col,tc)=>`<g data-t="${D(tt)}"><text x="0" y="${y-22}" font-size="50" font-weight="800" fill="${C.k}" font-family="P">${name}</text>
   <rect x="0" y="${y}" width="${hi/MAXV*BW}" height="110" rx="20" fill="${col}"/><text x="${hi/MAXV*BW+(hi>20000?-24:24)}" y="${y+73}" font-size="50" font-weight="900" fill="${hi>20000?'#fff':tc}" text-anchor="${hi>20000?'end':'start'}" font-family="P">₹${lo.toLocaleString('en-IN')}–${hi.toLocaleString('en-IN')}</text></g>`;
 X(tA,t1,540,1010,920,SV('0 0 920 760',row(70,tA,'अंधेरी / घाटकोपर',26263,27862,C.s,C.s)+row(330,tK,'खारघर',10500,12351,C.g,C.g)+row(590,tP,'पनवेल',8899,9008,C.g,C.g)),{dy:0});
 sfx(tA,'pop',.35);sfx(tK,'pop',.35);sfx(tP,'pop',.35);
 P(tNi,t1,540,1560,'निम्म्याहून कमी','y',{st:'font-size:56px'});
}
// ================= V3: land deal (map zoom to Kharghar) =================
{const t1=tIsh-.05,tE=L(T('एकाने')),tSa=L(T('साडेसहा एकर')),t716=L(T('सातशे सोळा'));
 const [kx,ky]=MP('kharghar');
 const ov=PIN('kharghar',C.g,'खारघर',tE,{fs:34,dy:-60,r:10})+`<g data-t="${D(tSa)}"><rect x="${kx-34}" y="${ky-22}" width="68" height="48" fill="${C.y}" opacity=".85" stroke="${C.k}" stroke-width="4"/></g>`+
   PIN('vashi',C.g,'वाशी',tE+.2,{fs:26,r:8})+PIN('nmia',C.k,'✈',tE+.3,{fs:26,r:8});
 MAPW(tMhanun,t1,[[L(tMhanun),700,780,1.1],[tE,790,710,2.1],[t1,790,710,2.2]],ov,{y:980,h:960});
 H(tMhanun,t1,280,'म्हणूनच मोठे बिल्डरही आले',{st:'font-size:60px'});
 P(tSa,t1,540,1560,'6.54 एकर','k',{st:'font-size:46px'});
 X(t716,t1,540,1690,900,`<div style="font:900 104px/1 P;color:${C.y}">₹716 कोटी</div>`,{sfx:'ding',sfxv:.4});
 N(t716+.3,t1,1785,'सिडको लिलाव · ऑक्टो 2024',{st:'font-size:28px'});
}
// ================= CTA part 1: caution =================
{const t1=tTaba-.05,t35=L(T('पस्तीस हजार')),tDon=L(T('दोन वर्षं')),tGh=L(T('म्हणजे घाई'));
 H(tIsh,t1,280,'<span style="color:'+C.r+'">⚠ एक इशारा</span>',{st:'font-size:70px'});
 X(t35,t1,540,700,900,SV('0 0 900 470',[...Array(30)].map((_,i)=>`<g transform="translate(${75+(i%6)*150},${60+Math.floor(i/6)*90}) scale(.62)"><g data-t="${D(t35+i*.03)}">${HOUSE(i<29?C.lr:C.gh)}</g></g>`).join('')),{dy:0});
 A({t0:t35,t1,x:540,y:1080,w:1000,cls:'chipw noshadow',z:45,enter:'pop',din:.4,float:0,html:'',count:{t0:t35,t1:t35+1.2,from:20000,to:34837,fmt:v=>`<div style="font:900 140px/1 P;color:${C.r}">${v.toLocaleString('en-IN')}</div>`},sfx:'pop',sfxv:.4});
 N(t35+.3,t1,1190,'घरं अजून न विकलेली · नवी मुंबई',{st:'font-size:40px;color:'+C.k});
 X(tDon,t1,540,1330,860,`<div style="height:34px;border-radius:17px;background:#EEE;overflow:hidden"><div class="mt" style="height:34px;background:${C.r};width:0"></div></div><div style="font:800 46px/1.3 P;color:${C.k};margin-top:16px">≈ 8 तिमाही = 2 वर्षं विकायला</div>`,
  {dy:20,draw:(t,lt,o)=>{o.el.querySelector('.mt').style.width=(E.out(clamp((t-tDon)/1.2))*100)+'%'}});
 STAMP(tGh,t1,540,1580,'घाई बिल्डरची, तुमची नाही',C.r,{fs:52,rot:-4,w:1000});
}
// ================= CTA part 2: MahaRERA check + poll =================
{const t1=tFo-.05,tM=L(T('महारेरावर'));
 H(tTaba,tTumhi-.05,280,'ताबा कधी? → महारेरा',{st:'font-size:64px'});
 X(tTaba,tTumhi-.05,540,950,460,`<div style="width:460px;height:820px;border-radius:56px;background:${C.k};padding:54px 20px;box-sizing:border-box"><div style="background:#fff;height:100%;border-radius:28px;padding:30px 24px;box-sizing:border-box;text-align:left">
   <img src="a/logo_maharera.png" style="height:76px;display:block;margin:0 auto 20px"><div style="font:800 30px/1.3 P;color:${C.gr}">Project details</div>
   <div data-t="${D(tM)}" style="margin-top:20px;padding:18px;border-radius:16px;background:#E8F5EE;border:4px solid ${C.g};font:800 32px/1.3 P;color:${C.g}">Proposed completion date ✓</div>
   <div data-t="${D(tM+.2)}" style="margin-top:16px;padding:16px;border-radius:16px;background:#F3F3F3;font:700 28px/1.3 P;color:${C.k}">📄 Quarterly progress</div></div></div>`,{enter:'up',din:.45,dy:0,fn:null,sfx:'swoosh',sfxv:.3});
 sfx(tM+.1,'ding',.3);
 H(tTumhi,t1,330,'तुम्ही काय कराल?',{st:'font-size:66px'});
 P(T('नवी मुंबईत घर घ्याल'),t1,540,700,'🏠 नवी मुंबईत घर','g',{st:'font-size:56px'});
 P(T('की मुंबईतच'),t1,540,860,'🏙 मुंबईतच राहणार','s',{st:'font-size:56px'});
 COMMENT_BOX(T('कमेंटमध्ये'),t1,T('कमेंटमध्ये')+.1,T('सांगा')+.3,'नवी मुंबई 🏠',{y:1250});
}
// ================= Outro =================
A({t0:tFo,t1:END+1,x:540,y:640,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#fff;border-radius:30px;padding:40px 46px;border:6px solid ${C.k};box-shadow:10px 12px 0 rgba(0,0,0,.10)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(tFo+.1,END+1,L(T('फॉलो'))+.3,{y:1000,w:560,fs:38,col:C.g,label:'आमच्या पेजला Follow करा →'});
X(tFo+.3,END+1,540,1330,900,`<div style="font:600 24px/1.5 P;color:${C.gr}">Knight Frank India Real Estate H1 2026 · CRE Matrix (FPJ) · PIB 12 जाने 2024 · AIR 8 ऑक्टो 2025 · राज्य मंत्रिमंडळ 27 जाने 2026 · Business Standard 16 ऑक्टो 2024<br>नकाशा © OpenStreetMap contributors · * माहितीसाठी, गुंतवणूक सल्ला नाही · 12 डिसें 2026 पर्यंत</div>`,{dy:10});
}
