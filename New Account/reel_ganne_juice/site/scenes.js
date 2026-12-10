// Ganne ka juice: "1 glass, Rs 20" (new account, 16:9). Look: Kagaz cut-out (look.md). Storyboard: out/storyboard_layout.html
// Rules: every element starts at its spoken word minus LEAD (q()); numbers count for their phrase; nothing loops or floats.
const END=278.0, LEAD=.12;window.END=END;   // Studio reads window.END for the timeline length
const C={bg:'#F3E7D3',paper:'#FFFAF0',tan:'#E4D2B4',ink:'#2F2A26',mu:'#7B6A5B',road:'#555A60',cane:'#C9BE55',caneD:'#B5A945',node:'#8F8A30',leaf:'#7FA646',gan:'#9A7B2F',ice:'#5FA8CC',iceL:'#DDEFF5',lem:'#E3C628',lemD:'#B08F0C',cup:'#A99F92',mach:'#73808A',machD:'#566169',help:'#C8552F',spot:'#555A60',red:'#D62828',green:'#4F9A5B',sky:'#CFE3E6',skin:'#C98F62',juice:'#B7C24A',sun:'#F08A24',hi:'#F2C230'};
const LOG=[];let UID=0,PAR=null;const CHANNEL='Mr. Sachin Thombare';
const q=(ph,after)=>Q(ph,after)-LEAD;
const RU=`<svg viewBox="0 0 62 100" style="display:inline-block;height:.79em;width:.47em;margin-right:.07em;overflow:visible"><path d="M2 8H60M2 34H60M2 8H20Q46 8 46 34Q46 60 18 60H6L42 99" fill="none" stroke="currentColor" stroke-width="14"/></svg>`;
const R=s=>RU+s, IN=n=>n.toLocaleString('en-IN');
// ---------- helpers (same conventions as reel_chai_tapri) ----------
function SCENE(t0,t1){const el=document.createElement('div');el.className='scn';stage().appendChild(el);PAR=el;
  HOOKS.push(t=>{if(t<t0-.01||t>t1){el.style.display='none';return}el.style.display='block';const pi=clamp((t-t0)/.5),po=clamp((t-(t1-.45))/.45);
    el.style.opacity=1-po;el.style.transform=`translateX(${(1-E.out(pi))*70-120*E.inout(po)}px)`});
  if(t0>1)sfx(t0,'paper_rustle',.35);return el}
const VAR={rise:(t,lt)=>({dy:(1-E.out(clamp(lt/.4)))*26}),L:(t,lt)=>({dx:-(1-E.out(clamp(lt/.4)))*36}),R:(t,lt)=>({dx:(1-E.out(clamp(lt/.4)))*36}),lay:(t,lt)=>({s:1.07-.07*E.out(clamp(lt/.4))}),none:()=>null};
function S(t0,x,y,w,html,o={}){LOG.push([+t0.toFixed(2),o.name||html.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,44)||'art',o.seq?1:0]);
  return A(Object.assign({parent:PAR,t0,t1:9999,x,y,w,html,enter:'fade',din:.36,exit:'fade',dout:.3,float:0,fn:VAR[o.v||'rise']},o))}
const tx=(html,o={})=>{const {size=48,weight=600,align='left',color=C.ink,imp=0,lh=1.15}=o;return `<div ${imp?'class="n"':''} style="font-size:${size}px;${imp?'':`font-weight:${weight};line-height:${lh};`}text-align:${align};color:${color};white-space:nowrap">${html}</div>`};
const tpos=(x,o)=>{const w=o.w||900,a=o.align||'left';return a==='left'?x+w/2:a==='right'?x-w/2:x};
function T(t0,x,y,html,o={}){return S(t0,tpos(x,o),y,o.w||900,tx(html,o),o)}
function NUM(t0,t1c,x,y,from,to,f,o={}){o=Object.assign({imp:1,size:90},o);return S(t0,tpos(x,o),y,o.w||900,tx(f(from),o),Object.assign({count:{t0,t1:Math.max(t1c,t0+.3),from,to,fmt:v=>tx(f(v),o)},name:'count '+f(to).replace(/<svg[\s\S]*?<\/svg>/g,'Rs ')},o))}
function TAG(t0,x,y,html,o={}){const {size=36,bg=C.paper,col=C.ink,imp=0}=o;o.w=o.w||760;
  return S(t0,x,y,o.w,`<div style="text-align:center"><span class="pp ${imp?'n':''}" style="display:inline-block;${imp?'':'font-weight:600;line-height:1.12;'}font-size:${size}px;background:${bg};color:${col};padding:${size*.42}px ${size*.7}px;border-radius:8px;white-space:nowrap">${html}</span></div>`,o)}
function BOX(t0,x,y,w,h,col,o={}){return S(t0,x,y,w,`<div class="pp" style="height:${h}px;border-radius:${o.r||14}px;background:${col}"></div>`,Object.assign({name:'card',v:'lay'},o))}
function HEAD(n,name,col,tTab,tTitle){TAG(tTab,206,92,`Padaav ${n}`,{size:30,bg:C.ink,col:'#F8E9CF',w:260,v:'L'});T(tTitle,96,196,name,{imp:1,size:112,color:col,v:'L'})}
function DOTS(t0,t1,x,y,n,colF,o={}){const g=o.gap||56,r=o.r||20;let u='';for(let i=0;i<n;i++)u+=`<circle cx="${r+i*g}" cy="${r}" r="${r}" fill="${colF(i)}"/>`;const w=(n-1)*g+2*r;
  return S(t0,x+w/2,y,w,`<svg viewBox="0 0 ${w} ${2*r}" width="${w}" height="${2*r}" class="pps">${u}</svg>`,Object.assign({name:n+' dots',v:'none',din:.01,seq:1,draw:(t,lt,oo)=>{const k=Math.ceil(n*clamp((t-t0)/(t1-t0)));if(k!==oo.gn){[...oo.el.querySelectorAll('circle')].forEach((e,i)=>e.style.opacity=i<k?1:0);oo.gn=k}}},o))}

// ---------- paper art ----------
const glassSVG=(w,tag)=>`<svg viewBox="0 0 200 330" width="${w}" height="${w*1.65}" class="pp"><path d="M6 6H194L168 322H32Z" fill="#fff" opacity=".8"/><path d="M14 84H186L166 312H34Z" fill="${C.juice}"/><rect x="44" y="50" width="52" height="52" rx="8" fill="${C.iceL}" transform="rotate(12 70 76)"/><rect x="104" y="58" width="48" height="48" rx="8" fill="${C.iceL}" transform="rotate(-10 128 82)"/>${tag?`<rect x="30" y="170" width="140" height="84" rx="8" fill="${C.paper}"/><text x="100" y="236" text-anchor="middle" font-family="Impact" font-size="64" fill="${C.ink}">${tag}</text>`:''}</svg>`;
const roller=(x,y,r)=>`<g class="rl" data-c="${x} ${y}"><circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/><path d="M${x-r+8} ${y}H${x+r-8}M${x} ${y-r+8}V${y+r-8}" stroke="${C.mach}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="${r*.3}" fill="${C.tan}"/></g>`;
const crusherIn=`<rect x="-150" y="92" width="250" height="30" rx="15" fill="${C.cane}"/><rect x="60" y="20" width="330" height="250" rx="18" fill="${C.mach}"/><rect x="60" y="20" width="330" height="34" rx="12" fill="${C.machD}"/>${roller(150,116,56)}${roller(290,116,56)}${roller(220,204,48)}<path d="M360 250L430 300H380Z" fill="${C.juice}"/><rect x="80" y="270" width="26" height="60" fill="${C.machD}"/><rect x="344" y="270" width="26" height="60" fill="${C.machD}"/>`;
const crusherSVG=w=>`<svg viewBox="-150 0 590 330" width="${w}" height="${w*.56}" class="pp">${crusherIn}</svg>`;
const cartSVG=w=>`<svg viewBox="-60 0 760 640" width="${w}" height="${w*.842}" class="pp"><path d="M-40 0H680L640 86H0Z" fill="${C.sun}"/><rect x="24" y="86" width="14" height="330" fill="${C.ink}"/><rect x="600" y="86" width="14" height="330" fill="${C.ink}"/>${[0,1,2,3,4].map(i=>`<rect x="-30" y="${120+i*4}" width="22" height="300" rx="11" fill="${i%2?C.cane:C.caneD}" transform="rotate(${-16+i*7} -20 420)"/>`).join('')}<g transform="translate(190 118) scale(.72)">${crusherIn}</g><rect x="0" y="356" width="640" height="150" rx="10" fill="${C.tan}"/><rect x="0" y="356" width="640" height="22" fill="#CDB892"/>${[0,1,2].map(i=>`<path d="M${500+i*40} 300h30l-5 56h-20z" fill="#fff" opacity=".85"/>`).join('')}<circle cx="120" cy="540" r="76" fill="${C.ink}"/><circle cx="120" cy="540" r="26" fill="${C.mach}"/><circle cx="520" cy="540" r="76" fill="${C.ink}"/><circle cx="520" cy="540" r="26" fill="${C.mach}"/></svg>`;
const sunSVG=w=>`<svg viewBox="-150 -150 300 300" width="${w}" height="${w}" class="pp"><circle r="86" fill="${C.sun}"/>${Array.from({length:10},(_,i)=>`<rect x="-7" y="-146" width="14" height="40" rx="7" fill="${C.sun}" transform="rotate(${i*36})"/>`).join('')}</svg>`;
const personSVG=(w,col)=>`<svg viewBox="0 0 140 330" width="${w}" height="${w*2.36}" class="pp"><circle cx="70" cy="50" r="46" fill="${C.skin}"/><rect x="10" y="104" width="120" height="226" rx="44" fill="${col}"/></svg>`;
const bundleSVG=w=>`<svg viewBox="0 0 150 340" width="${w}" height="${w*2.27}" class="pp">${[0,1,2,3,4,5].map(i=>`<rect x="${6+i*23}" y="0" width="19" height="340" rx="9" fill="${i%2?C.cane:C.caneD}"/>`).join('')}<rect x="0" y="90" width="150" height="16" fill="${C.gan}"/><rect x="0" y="236" width="150" height="16" fill="${C.gan}"/></svg>`;
const truckSVG=w=>`<svg viewBox="0 0 640 380" width="${w}" height="${w*.594}" class="pp">${Array.from({length:9},(_,i)=>`<rect x="14" y="${106-i*13}" width="410" height="11" rx="5" fill="${i%2?C.cane:C.caneD}"/>`).join('')}<rect x="0" y="120" width="440" height="180" rx="10" fill="${C.gan}"/><path d="M450 170H560Q600 170 612 220L624 300H450Z" fill="${C.help}"/><path d="M480 190H556Q574 190 582 232H480Z" fill="${C.sky}"/><circle cx="110" cy="312" r="56" fill="${C.ink}"/><circle cx="110" cy="312" r="20" fill="${C.tan}"/><circle cx="530" cy="312" r="56" fill="${C.ink}"/><circle cx="530" cy="312" r="20" fill="${C.tan}"/></svg>`;
const factorySVG=w=>`<svg viewBox="0 0 500 480" width="${w}" height="${w*.96}" class="pp"><rect x="0" y="90" width="500" height="390" rx="8" fill="#CFE3EA"/><rect x="0" y="0" width="500" height="100" rx="10" fill="${C.ice}"/><text x="250" y="68" text-anchor="middle" font-family="Impact" font-size="46" fill="${C.ink}" letter-spacing="2">BARF KA KARKHANA</text><rect x="60" y="230" width="200" height="110" rx="10" fill="${C.iceL}"/><rect x="230" y="350" width="210" height="110" rx="10" fill="#fff"/><rect x="50" y="360" width="150" height="100" rx="10" fill="${C.iceL}"/></svg>`;
const lemonSVG=()=>`<svg viewBox="0 0 330 130" width="330" height="130" class="pp">${[0,1,2].map(i=>`<ellipse cx="${60+i*105}" cy="65" rx="54" ry="48" fill="${C.lem}"/><circle cx="${44+i*105}" cy="48" r="12" fill="#F4E27A"/>`).join('')}</svg>`;
const gingerSVG=()=>`<svg viewBox="0 0 200 130" width="190" height="124" class="pp"><path d="M10 80Q40 20 90 50Q120 0 170 40Q200 80 150 100Q110 130 80 100Q30 130 10 80Z" fill="#C9A066"/></svg>`;
const mintSVG=()=>`<svg viewBox="0 0 200 130" width="190" height="124" class="pp"><path d="M20 110Q40 10 110 30Q110 100 20 110Z" fill="${C.leaf}"/><path d="M80 120Q160 30 190 70Q150 130 80 120Z" fill="#5F8A36"/></svg>`;
const cupSVG=w=>`<svg viewBox="0 0 200 280" width="${w}" height="${w*1.4}" class="pp"><path d="M6 6H194L170 274H30Z" fill="${C.paper}"/><path d="M6 6H194L190 40H10Z" fill="${C.cup}"/><path d="M22 150H178L172 220H28Z" fill="${C.cup}" opacity=".5"/></svg>`;
const tankSVG=()=>`<svg viewBox="0 0 220 240" width="200" height="218" class="pp"><rect x="70" y="0" width="50" height="34" rx="6" fill="${C.ink}"/><rect x="10" y="30" width="200" height="210" rx="18" fill="${C.help}"/><rect x="30" y="100" width="160" height="70" rx="6" fill="${C.paper}"/><text x="110" y="152" text-anchor="middle" font-family="Impact" font-size="44" fill="${C.ink}">PETROL</text></svg>`;
const dryCane=()=>`<svg viewBox="0 0 360 200" width="360" height="200" class="pp">${[0,1,2].map(i=>`<rect x="10" y="${40+i*40}" width="330" height="22" rx="11" fill="${['#B59A5B','#A88B4C','#BFA66A'][i]}" transform="rotate(${-8+i*9} 170 ${50+i*40})"/>`).join('')}</svg>`;
const tarpSVG=w=>`<svg viewBox="0 0 560 460" width="${w}" height="${w*.82}" class="pp"><path d="M60 0H500L560 420H0Z" fill="#4F6B8A"/><path d="M60 0H500L512 80H48Z" fill="#5E7EA1"/><text x="280" y="260" text-anchor="middle" font-family="Impact" font-size="72" fill="#F8E9CF" letter-spacing="4">TIRPAL</text><circle cx="80" cy="440" r="36" fill="${C.ink}"/><circle cx="480" cy="440" r="36" fill="${C.ink}"/></svg>`;
function RAIN(t0,x,y,w,h,o={}){let u='';const rr=rnd(5);for(let i=0;i<w/28;i++)u+=`<rect x="${rr()*(w-40)}" y="${rr()*(h-80)}" width="7" height="54" rx="3" fill="#6E8CA0" opacity=".75" transform="skewX(-12)"/>`;return S(t0,x,y,w,`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${u}</svg>`,Object.assign({name:'rain',v:'none',z:5,fn:(t,lt)=>({dy:-(1-E.out(clamp(lt/.6)))*60})},o))}
// rollers turn from a to b (the phrase about the machine)
const TURN=(a,b)=>(t,lt,o)=>{const ang=clamp((t-a)/(b-a))*(b-a)*150;o.el.querySelectorAll('.rl').forEach((g,i)=>g.setAttribute('transform',`rotate(${i===1?-ang:ang} ${g.dataset.c})`))};
function ROADS(t0,cx,cy,w,o={}){return S(t0,cx,cy,w,`<div style="height:36px;background:${C.cup}"></div><div style="height:70px;background:${C.road}"></div>`,Object.assign({name:'footpath + road',v:'none'},o))}

// ---------- this video's running-total device: the cane stalk ----------
// 20 poriyan = Rs 20. Each stop colours its pieces from the left (m.cuts: {t0,t1,amt,col,label}); the counter shows what is left.
const PW=74,SX=90,SY=985,SH=64,p2=v=>RU+v.toFixed(2);
function STALK(m){const keep=PAR;PAR=null;m.cuts=[];m.pulse=[];
  let nodes='';for(let i=1;i<20;i++)nodes+=`<div style="position:absolute;left:${SX+i*PW-3}px;top:-4px;width:6px;height:${SH+8}px;border-radius:3px;background:${C.node};opacity:.5"></div>`;
  A({t0:m.t0,t1:m.t1,x:960,y:SY,w:1920,z:40,enter:'fade',din:.5,exit:'fade',dout:.4,float:0,
   html:`<div style="position:relative;height:${SH}px"><svg viewBox="0 0 120 120" width="120" height="120" style="position:absolute;left:${SX+20*PW-14}px;top:-50px" class="pps"><path d="M0 66Q60 -20 116 6Q60 20 22 86Z M0 90Q70 70 118 110Q50 100 6 112Z" fill="${C.leaf}"/></svg>
    <div class="pp" style="position:absolute;left:${SX}px;top:0;width:${20*PW}px;height:${SH}px;border-radius:30px;background:${C.cane}"></div>
    <div class="sg" style="position:absolute;left:${SX+14*PW}px;top:0;width:${6*PW}px;height:${SH}px;border-radius:0 30px 30px 0;background:${C.green};opacity:0"></div><div class="sc"></div>${nodes}
    <div class="pp" style="position:absolute;left:1690px;top:-48px;width:190px;height:96px;border-radius:14px;background:${C.ink}"><div class="n sd" style="font-size:60px;line-height:96px;text-align:center;color:${C.hi}"></div></div><div class="sl" style="position:absolute;left:1640px;top:54px;width:290px;font:600 22px/1 P;color:${C.mu};text-align:center;white-space:nowrap"></div></div>`,
   draw:(t,lt,o)=>{const sc=o.el.querySelector('.sc');if(!o.built){let st=0;sc.innerHTML=m.cuts.map((c,i)=>{const x=SX+st*PW,w=c.amt*PW;st+=c.amt;const below=c.amt<1;
       return `<div class="pc" style="position:absolute;left:${x}px;top:0;width:0;height:${SH}px;background:${c.col};border-radius:${i?0:30}px 0 0 ${i?0:30}px"></div><div class="pl" style="position:absolute;left:${x+w/2-70}px;top:${below?SH+4:-70}px;width:140px;text-align:center;opacity:0"><div style="font:700 22px/1 P;color:${C.ink}">${c.label}</div><div class="n" style="font-size:34px;color:${c.col===C.lem?C.lemD:c.col};padding-top:4px">− ${c.amt<1?'0.50':c.amt}</div></div>`}).join('');o.built=1}
     let rem=20;m.cuts.forEach((c,i)=>{const p=E.inout(clamp((t-c.t0)/(c.t1-c.t0)));rem-=c.amt*p;const pc=sc.children[i*2],pl=sc.children[i*2+1];pc.style.width=(c.amt*PW*p)+'px';pl.style.opacity=clamp((t-c.t0)/.4);
       const pu=m.pulse.some(([a,b,k])=>k===i&&t>=a&&t<b);pc.style.transform=pu?'translateY(-12px)':'';pc.style.filter=pu?'brightness(1.15)':''});
     const g=t>=(m.green??1e9),sg=o.el.querySelector('.sg');sg.style.opacity=clamp((t-(m.green??1e9))/.5);const pu=m.pulse.some(([a,b,k])=>k===8&&t>=a&&t<b);sg.style.transform=pu?'translateY(-12px)':'';
     const key=rem.toFixed(2)+'|'+g;if(key!==o.k){o.k=key;const sd=o.el.querySelector('.sd');sd.innerHTML=p2(rem);sd.style.color=g?'#8FD694':C.hi;o.el.querySelector('.sl').textContent=g?'juice wale ka':'glass mein bacha'}}});
  LOG.push([+m.t0.toFixed(2),'cane stalk',0]);PAR=keep;return m}
let MAIN=null;
// a stop takes its cut: pieces of the stalk change colour t0..t1, the counter rolls down, big "- Rs" line in the scene
function CUT(t0,t1,amt,label,col,x,y,o={}){MAIN.cuts.push({t0,t1,amt,col,label});const tc=col===C.lem?C.lemD:col;
  T(t0,x,y,amt<1?'− 50 paise':`− ${R(amt===1.5?'1.50':amt)}`,Object.assign({imp:1,size:amt<1?96:128,color:tc,w:520,v:'lay',sfx:'pop_ui',sfxv:.3,z:20,name:'minus '+amt},o));
  if(amt>=1)T(t0,x+(amt===1.5?400:250),y+16,'/ glass',{size:44,weight:600,color:C.mu,w:300,z:20,name:'per glass '+label})}
const CARD=(t,x,y,w,h,col,o={})=>BOX(t,x,y,w,h,col||C.paper,o);

function buildScenes(){
  PAR=null;A({t0:.4,t1:END+2,x:1920-56-190,y:44,w:380,z:80,enter:'fade',din:.5,exit:'fade',float:0,html:`<div style="font:600 24px/1 P;text-align:right;color:${C.mu};opacity:.8;white-space:nowrap">${CHANNEL}</div>`});
  const t2=q('तो जूस वाला महीने'),t3=q('एक बात पहले'),p1=q('पहला पड़ाव'),p2s=q('दूसरा पड़ाव'),p3=q('तीसरा पड़ाव'),p4=q('चौथा पड़ाव'),p5=q('पाँचवाँ पड़ाव'),p6=q('छठा पड़ाव'),p7=q('सातवाँ पड़ाव'),rv=q('अब जो बचा'),rc=q('तो एक गिलास बीस'),sc=q('अब वो सच'),bd=q('और बुरा दिन'),g1=q('बारिश का मौसम'),tp=q('तो अगली बार'),cm=q('आपके शहर में');
  const SC=(a,b)=>SCENE(a-.3,b-.2);

  // ===== 1. Hook: 1 glass Rs 20 -> 250 glasses -> 5,000/day -> 1.5 lakh/month =====
  SCENE(-1,t2-.2);
  S(-.6,330,560,340,glassSVG(340,'₹20'),{name:'glass Rs 20',v:'lay'});
  T(-.5,640,150,'1 glass · ganne ka juice',{size:54,weight:700,color:C.mu,v:'L'});
  {const a=q('गर्मी के दिन'),b=q('यानी रोज़ पाँच');S(a,1700,330,230,sunSVG(230),{name:'sun',v:'lay'});TAG(a,1420,330,'garmi ka din',{size:38,w:360,rot:-2});
   NUM(q('ढाई सौ गिलास'),b-.2,640,300,1,250,v=>`× ${v} glass`,{imp:0,size:64,weight:700,w:560,color:C.ink,sfx:'pop_bubbles',sfxv:.3})}
  NUM(q('रोज़ पाँच हज़ार'),q('महीने के डेढ़')-.3,640,470,20,5000,v=>`= ${R(IN(v))}`,{size:170,color:C.gan,w:640,sfx:'pop_ui',sfxv:.3});T(q('रुपये का गल्ला'),1250,500,'/ din ka galla',{size:46,weight:600,color:C.mu,w:420});
  {const a=q('महीने के डेढ़'),b=q('डेढ़ लाख');TAG(a,790,650,'× 30 din',{size:40,bg:C.paper,w:300});BOX(b,1250,790,720,240,C.ink,{rot:1.5});
   NUM(b,t2-.5,1250,760,5000,150000,v=>R(IN(v)),{size:128,color:C.hi,align:'center',w:720,z:12,rot:1.5,sfx:'chime_rise',sfxv:.3});T(b,1250,860,'/ mahina',{size:40,color:'#F8E9CF',align:'center',w:720,z:12,rot:1.5})}

  // ===== 2. Doubt + suspects + promise =====
  SC(t2,t3);
  S(t2,960,590,520,cartSVG(520),{name:'thela',v:'lay'});
  T(t2,96,150,`${R('1,50,000')} / mahina?`,{imp:1,size:120,color:C.ink,v:'L'});T(q('या ये पैसा'),96,270,'…ya ye paisa kahin aur ja raha hai?',{size:50,weight:600,color:C.help,w:1100});
  TAG(q('गन्ने की मंडी में'),330,440,'Ganne ki mandi?',{size:50,bg:C.gan,col:'#fff',rot:-5,w:560,sfx:'pop_ui',sfxv:.3});TAG(q('बर्फ़ के कारखाने'),1540,330,'Barf ka karkhana?',{size:50,bg:C.ice,col:C.ink,rot:4,w:620,sfx:'pop_ui',sfxv:.3});TAG(q('या मशीन की टंकी'),1560,600,'Machine ki tanki?',{size:50,bg:C.mach,col:'#fff',rot:-3,w:600,sfx:'pop_ui',sfxv:.3});
  {const a=q('आज बीस रुपये');TAG(a,960,930,'1 glass · ₹20',{size:44,bg:C.ink,col:'#F8E9CF',w:600});TAG(q('पूरा हिसाब खोलते'),960,1020,'poora hisaab',{size:38,w:500})}
  TAG(q('और आखिर में वो'),330,760,'Aakhir mein: wo sach',{size:46,bg:C.hi,col:C.ink,rot:-2,w:640,sfx:'chime_magic',sfxv:.25});T(q('आपकी सोच'),600,640,'?',{imp:1,size:150,color:C.hi,w:120,v:'lay'});

  // ===== 3. Honesty line =====
  SC(t3,p1);
  T(t3,96,170,'Ek baat pehle',{imp:1,size:112,color:C.help,v:'L'});T(q('रेट हर शहर'),96,290,'Rate har shehar ke alag hain',{size:52,weight:600,color:C.mu,w:1200});
  [[q('गिलास का दाम'),'Glass ka daam','khabron se',C.juice],[q('गन्ने का भाव'),'Ganne ka bhaav','khabron se',C.gan],[q('बाकी हिसाब'),'Baaki hisaab','ek andaza',C.mach]].forEach(([t,a,b,c],i)=>{const x=340+i*620;
    S(t,x,560,560,`<div class="pp" style="height:300px;border-radius:14px;background:${C.paper};overflow:hidden"><div style="height:26px;background:${c}"></div><div style="font:700 50px/1.1 P;color:${C.ink};padding:50px 36px 0">${a}</div><div style="font:600 38px/1.2 P;color:${i<2?C.gan:C.machD};padding:22px 36px 0">${b}</div></div>`,{name:a,rot:[-1.5,1,-1][i],sfx:'paper_rustle',sfxv:.25})});
  TAG(q('हैदराबाद की ख़बरों'),620,880,'Hyderabad',{size:46,bg:C.ink,col:'#F8E9CF',w:500});TAG(q('इसी साल की गर्मी'),1160,880,'is saal ki garmi · 2026',{size:40,w:620,rot:2});

  // the cane stalk: from the thela to the end of the recap
  MAIN=STALK({t0:q('अच्छे दिन में'),t1:sc+.1,green:q('वो जूस वाले का')});

  // ===== 4. Stop 1: Thela =====
  SC(p1,p2s);HEAD(1,'Thela',C.sun,p1,q('ठेला हैदराबाद'));
  {const a=q('हैदराबाद की एक',p1);S(a,700,560,1300,`<div style="height:460px;border-radius:14px;background:${C.sky};opacity:.6"></div>`,{name:'sky',v:'none',z:2});ROADS(a,700,790,1300,{z:3});
   S(a,400,560,460,cartSVG(460),{name:'thela',z:5,v:'L'});TAG(a,1010,130,'Hyderabad',{size:40,bg:C.ink,col:'#F8E9CF',w:340,z:8,rot:-2});
   S(q('मई की दोपहर'),1180,430,190,sunSVG(190),{name:'sun',z:4,v:'lay'});TAG(q('मई की दोपहर'),940,330,'May ki dopahar',{size:34,w:380,z:8});T(q('पारा चालीस'),890,440,'40°C+',{imp:1,size:96,color:C.red,w:300,z:8,sfx:'pop_ui',sfxv:.25});
   const b=q('अच्छे दिन में');[0,1,2].forEach(i=>S(b,790+i*130,650,96,personSVG(96,[C.help,C.ice,C.gan][i]),{name:'customer '+(i+1),z:6,v:'R',seq:i?1:0,t0:b+i*.18}));
   CARD(b,1610,360,500,260,C.paper,{rot:1,z:8});T(b,1610,280,'achchhe din mein',{size:34,color:C.mu,align:'center',w:500,z:9});NUM(q('ढाई सौ गिलास',p1),q('हर गिलास में')-.3,1610,370,0,250,v=>`${v}`,{size:130,color:C.ink,align:'center',w:500,z:9,sfx:'pop_bubbles',sfxv:.25});T(q('ढाई सौ गिलास',p1),1610,450,'glass / din',{size:38,weight:700,color:C.mu,align:'center',w:500,z:9});
   const c=q('हर गिलास में');S(c,1450,690,150,glassSVG(150),{name:'glass',z:8});T(q('बर्फ़ के ऊपर'),1560,640,'barf +',{size:44,weight:700,color:C.ice,w:300,z:8});T(q('लगभग दो सौ'),1560,720,'≈ 200 ml ras',{size:50,weight:700,color:C.ink,w:400,z:8})}

  // ===== 5. Stop 2: Ganne ki mandi =====
  SC(p2s,p3);HEAD(2,'Ganne ki mandi',C.gan,p2s,q('गन्ने की मंडी सरकार'));
  {const a=q('सरकार ने चीनी');CARD(a,340,470,480,300,C.paper,{rot:-1,z:5});T(a,340,370,'Mill ka ganna',{size:38,weight:700,color:C.mu,align:'center',w:480,z:6});
   NUM(q('तीन सौ पैंसठ'),q('लेकिन जूस का')-.3,340,470,0,365,v=>R(v),{size:120,color:C.mu,align:'center',w:480,z:6,sfx:'pop_ui',sfxv:.25});T(q('रुपये क्विंटल लेकिन'),340,560,'/ quintal · sarkari FRP',{size:30,color:C.mu,align:'center',w:480,z:6});
   const b=q('लेकिन जूस का');S(b,2400,420,460,truckSVG(460),{name:'truck',v:'none',z:4,moves:[{t:b,dur:1.6,x:1600,ease:'out'}]});TAG(b,1560,130,'Juice ka ganna alag',{size:36,bg:C.gan,col:'#fff',w:520,z:8,rot:2});
   TAG(q('मोटा मीठा'),1380,640,'mota',{size:34,w:200,z:8,rot:-3});TAG(q('मीठा महाराष्ट्र'),1560,640,'meetha',{size:34,w:230,z:8,rot:2});TAG(q('महाराष्ट्र और केरल'),1580,740,'Maharashtra + Kerala se',{size:32,bg:C.ink,col:'#F8E9CF',w:520,z:8});
   const c=q('हैदराबाद में इस गर्मी');CARD(c,960,470,500,300,C.paper,{rot:1,z:5});T(c,960,370,'Juice ka ganna',{size:38,weight:700,color:C.gan,align:'center',w:500,z:6});
   NUM(q('पंद्रह सौ रुपये'),q('मिल के भाव से')-.3,960,470,365,1500,v=>R(IN(v)),{size:120,color:C.gan,align:'center',w:500,z:6,sfx:'pop_ui',sfxv:.3});T(q('रुपये क्विंटल मिल'),960,560,'/ quintal · Hyderabad',{size:30,color:C.mu,align:'center',w:500,z:6});
   TAG(q('चार गुना'),650,330,'× 4',{imp:1,size:64,bg:C.ink,col:C.hi,w:240,z:9,rot:-4,sfx:'chime_rise',sfxv:.25});
   const d=q('एक किलो गन्ने');T(d,96,700,'1 kg ganna',{size:48,weight:700,color:C.ink,w:400,z:6});T(q('लगभग आधा लीटर'),420,700,'→ ½ litre ras',{size:48,weight:700,color:C.gan,w:500,z:6});
   const e=q('ढाई सौ गिलास के लिए');T(e,96,790,'250 glass',{size:48,weight:700,color:C.ink,w:400,z:6});T(q('पूरा एक क्विंटल'),380,790,`= 1 quintal = ${R('1,500')} / din`,{size:48,weight:700,color:C.gan,w:800,z:6});
   CUT(q('छह रुपये का गन्ना'),p3-.4,6,'Ganna',C.gan,1100,850)}

  // ===== 6. Stop 3: Barf ka karkhana =====
  SC(p3,p4);HEAD(3,'Barf ka karkhana',C.ice,p3,q('बर्फ़ का कारखाना रोज़'));
  {S(q('बर्फ़ का कारखाना रोज़'),300,570,430,factorySVG(430),{name:'ice factory',z:4,v:'L'});
   const a=q('रोज़ लगभग पचास'),b=q('आधी तो धूप'),b2=q('रोज़ के ढाई सौ रुपये',p3);
   S(a,830,600,340,`<svg viewBox="0 0 340 260" width="340" height="260" class="pp"><ellipse class="pd" cx="170" cy="236" rx="0" ry="20" fill="${C.ice}" opacity=".6"/><g class="sb"><rect x="20" y="30" width="300" height="200" rx="14" fill="${C.iceL}"/><path d="M40 50H170L80 150Z" fill="#fff" opacity=".7"/></g></svg>`,{name:'ice slab',z:6,seq:0,draw:(t,lt,o)=>{const p=E.inout(clamp((t-b)/(b2-.3-b)));o.el.querySelector('.pd').setAttribute('rx',170*p);o.el.querySelector('.sb').setAttribute('transform',`translate(0 ${230*.45*p}) scale(1 ${1-.45*p})`)}});
   NUM(q('पचास किलो'),b-.3,700,330,0,50,v=>`${v} kg / din`,{imp:0,size:60,weight:700,w:460,color:C.ink,z:8});
   S(b,1130,340,170,sunSVG(170),{name:'sun',z:5,v:'lay'});T(q('पिघल जाती है'),660,790,'aadhi dhoop mein hi pighli',{size:40,weight:700,color:C.ice,w:600,z:8,sfx:'water_drop',sfxv:.3});
   CARD(b2,1560,400,520,200,C.paper,{rot:1,z:6});T(b2,1560,400,`${R('250')} / din`,{imp:1,size:92,color:C.ice,align:'center',w:520,z:7});
   CUT(q('एक गिलास पे एक रुपया',p3),p4-.4,1,'Barf',C.ice,1340,640)}

  // ===== 7. Stop 4: Swaad aur glass =====
  SC(p4,p5);HEAD(4,'Swaad aur glass',C.lemD,p4,q('स्वाद और गिलास नींबू'));
  {const a=q('नींबू अदरक');CARD(a,500,590,820,520,C.paper,{z:3});S(a,260,440,270,lemonSVG(),{name:'Nimbu',z:5});T(a,260,530,'Nimbu',{size:30,color:C.mu,align:'center',w:270,z:5});
   S(q('अदरक पुदीना'),510,440,160,gingerSVG(),{name:'Adrak',z:5});T(q('अदरक पुदीना'),510,530,'Adrak',{size:30,color:C.mu,align:'center',w:200,z:5});
   S(q('पुदीना काला'),690,440,160,mintSVG(),{name:'Pudina',z:5});T(q('पुदीना काला'),690,530,'Pudina',{size:30,color:C.mu,align:'center',w:200,z:5});TAG(q('काला नमक'),830,400,'Kala namak',{size:28,bg:C.ink,col:'#F8E9CF',w:230,z:6,rot:4});
   TAG(q('गर्मी में एक नींबू'),330,630,'garmi mein 1 nimbu',{size:34,bg:C.tan,w:420,z:6});T(q('दस रुपये तक'),570,630,`${R('10')} tak`,{imp:1,size:64,color:C.red,w:300,z:6,sfx:'pop_ui',sfxv:.25});
   CUT(q('एक गिलास पे एक रुपया',p4),q('और काग़ज़ का गिलास')-.3,1,'Nimbu',C.lem,150,770);
   const b=q('और काग़ज़ का गिलास');CARD(b,1400,590,820,520,C.paper,{z:3});S(b,1180,520,210,cupSVG(210),{name:'paper glass',z:5});T(b,1340,400,'Kaagaz ka glass',{size:44,weight:700,color:C.ink,w:500,z:5});
   CUT(q('वो भी एक रुपया'),p5-.4,1,'Glass',C.cup,1340,620)}

  // ===== 8. Stop 5: Machine =====
  SC(p5,p6);HEAD(5,'Machine',C.mach,p5,q('मशीन फुटपाथ'));
  {const m0=q('मशीन पेट्रोल के');S(q('मशीन फुटपाथ'),420,590,600,crusherSVG(600),{name:'crusher',z:4,v:'L',draw:TURN(m0,p6)});
   TAG(q('फुटपाथ पे बिजली'),700,330,'Footpath pe bijli ka meter nahin',{size:34,bg:C.ink,col:'#F8E9CF',w:680,z:8,rot:-1.5});
   S(m0,800,700,170,tankSVG(),{name:'petrol tank',z:6,v:'R'});TAG(q('इंजन से चलती'),520,820,'petrol ka engine',{size:34,w:380,z:8,rot:2});
   const a=q('पेट्रोल और ऑयल');CARD(a,1440,330,820,170,C.paper,{z:5});T(a,1070,330,'Petrol + oil',{size:44,weight:700,color:C.ink,w:400,z:6});T(q('रोज़ के ढाई सौ रुपये',p5),1810,330,`${R('250')} / din`,{imp:1,size:76,color:C.mach,align:'right',w:420,z:6,sfx:'pop_ui',sfxv:.25});
   const b=q('और मशीन खुद');CARD(b,1440,570,820,260,C.paper,{z:5});T(b,1070,500,'Machine',{size:44,weight:700,color:C.ink,w:300,z:6});T(q('पैंतालीस हज़ार की'),1810,500,R('45,000'),{imp:1,size:76,color:C.ink,align:'right',w:420,z:6,sfx:'pop_ui',sfxv:.25});
   T(q('तीन गर्मी चली'),1070,630,'÷ 3 garmi',{size:44,weight:700,color:C.mu,w:320,z:6});T(q('रोज़ के सवा सौ'),1810,630,`= ${R('125')} / din`,{imp:1,size:76,color:C.mach,align:'right',w:460,z:6});
   T(q('दोनों मिलाके'),1070,750,'dono milake',{size:36,color:C.mu,w:300,z:6});CUT(q('एक गिलास पे डेढ़'),p6-.4,1.5,'Machine',C.mach,1070,840,{size:110})}

  // ===== 9. Stop 6: Helper =====
  SC(p6,p7);HEAD(6,'Helper',C.help,p6,q('हेल्पर हेल्पर'));
  {const a=q('हेल्पर हेल्पर');S(a,330,600,170,personSVG(170,C.help),{name:'helper',z:5,v:'L'});S(a,560,620,150,bundleSVG(150),{name:'cane bundle',z:4});
   const b=q('हेल्पर की दिहाड़ी');CARD(b,1300,430,820,300,C.paper,{rot:1,z:5});T(b,1300,330,'Dihaadi',{size:40,weight:700,color:C.mu,align:'center',w:820,z:6});
   NUM(q('पाँच सौ रुपये',p6),q('एक गिलास पे दो')-.3,1300,440,0,500,v=>`${R(v)} / din`,{size:120,color:C.help,align:'center',w:820,z:6,sfx:'pop_ui',sfxv:.25});
   CUT(q('एक गिलास पे दो रुपये'),p7-.4,2,'Helper',C.help,1010,760)}

  // ===== 10. Stop 7: Jagah + nuksaan =====
  SC(p7,rv);HEAD(7,'Jagah',C.spot,p7,q('जगह चलती'));
  {const a=q('चलती सड़क का कोना');ROADS(a,430,800,760,{z:3});S(a,430,730,470,`<div style="height:130px;border:9px dashed ${C.hi};border-radius:8px;box-sizing:border-box"></div>`,{name:'spot',z:4,v:'lay'});S(a,430,560,360,cartSVG(360),{name:'thela',z:5,v:'L'});
   TAG(q('मुफ़्त नहीं मिलता'),520,330,'muft nahin milta',{size:38,bg:C.ink,col:'#F8E9CF',w:440,z:8,rot:-2});
   TAG(q('किराया कहो'),1010,330,'Kiraya',{size:40,w:260,z:8,rot:-2});TAG(q('या ऊपर का'),1050,430,'ya upar ka kharcha',{size:36,bg:C.tan,w:460,z:8,rot:1.5});
   T(q('रोज़ के ढाई सौ',p7),880,540,`${R('250')} / din`,{imp:1,size:84,color:C.spot,w:460,z:8,sfx:'pop_ui',sfxv:.25});
   const b=q('और जो गन्ना धूप');CUT(q('एक गिलास पे एक रुपया',p7),b-.3,1,'Jagah',C.spot,880,680);
   S(b,1580,400,360,dryCane(),{name:'dried cane',z:5,v:'R'});T(b,1420,540,'sookha ganna',{size:40,weight:700,color:C.mu,w:400,z:6});T(q('जो रस गिर'),1420,610,'gira hua ras',{size:40,weight:700,color:C.mu,w:400,z:6});
   CUT(q('उसके पचास पैसे'),rv-.4,.5,'Nuksaan',C.red,1420,740)}

  // ===== 11. Reveal: Rs 6 of 20; 1,50,000 -> 45,000 =====
  SC(rv,rc);
  T(rv,96,130,'Ab jo bacha…',{size:56,weight:700,color:C.mu,v:'L'});T(q('वो जूस वाले का'),96,210,'wo juice wale ka',{size:56,weight:700,color:C.green,v:'L',sfx:'chime_magic',sfxv:.25});
  T(q('बीस रुपये में से'),96,340,`${R('20')} mein se`,{size:50,weight:600,color:C.ink,w:600});
  NUM(q('छह रुपये रोज़'),q('रोज़ के पंद्रह सौ',rv)-.3,96,540,20,6,v=>R(v),{size:300,color:C.green,w:400,v:'lay',sfx:'chime_rise',sfxv:.35});T(q('छह रुपये रोज़'),430,600,'/ glass',{size:54,color:C.mu,w:260});
  T(q('रोज़ के पंद्रह सौ',rv),96,790,`× 250 = ${R('1,500')} / din`,{size:54,weight:700,color:C.ink,w:800});
  {const a=q('महीने के डेढ़ लाख नहीं'),b=q('नहीं पैंतालीस'),c=q('पैंतालीस हज़ार',b);T(a,1000,330,R('1,50,000'),{imp:1,size:120,color:C.mu,w:600});S(b,1250,334,520,`<div style="height:14px;border-radius:7px;background:${C.red}"></div>`,{name:'strike',enter:'wipe',din:.35,v:'none',z:12});
   T(c,1000,560,R('45,000'),{imp:1,size:220,color:C.green,w:800,v:'lay',sfx:'pop_ui',sfxv:.35});T(c,1010,690,'/ mahina',{size:44,color:C.mu,w:300})}

  // ===== 12. Recap: 9 lines, total exactly 20 =====
  SC(rc,sc);
  T(rc,96,120,`1 glass · ${R('20')}`,{imp:1,size:84,color:C.ink,v:'L'});TAG(q('अब देखिए'),760,120,'Kiska kitna?',{size:44,bg:C.hi,col:C.ink,w:460,rot:2});
  {const it=[['Ganna',6,C.gan,q('गन्ना छह रुपये',rc)],['Barf',1,C.ice,q('बर्फ़ एक',rc)],['Nimbu-masala',1,C.lem,q('नींबू-मसाला एक',rc)],['Glass',1,C.cup,q('गिलास एक मशीन',rc)],['Machine',1.5,C.mach,q('मशीन डेढ़',rc)],['Helper',2,C.help,q('हेल्पर दो',rc)],['Jagah',1,C.spot,q('जगह एक',rc)],['Nuksaan',.5,C.red,q('नुकसान पचास पैसे',rc)],['Juice wala',6,C.green,q('और जूस वाला छह',rc)]];const tk=q('कुल बीस रुपये');let sum=0;
   it.forEach(([n,v,c,t],i)=>{const col=i<5?0:1,r=i<5?i:i-5,x=400+col*640,y=270+r*112,nx=it[i+1]?it[i+1][3]:tk;MAIN.pulse.push([t,nx,i]);
     S(t,x,y,600,`<div class="pps" style="height:92px;border-radius:10px;background:${C.paper};overflow:hidden;display:flex;align-items:center"><div style="width:20px;height:92px;background:${c}"></div><div style="font:600 42px/1 P;color:${C.ink};padding-left:26px;flex:1">${n}</div><div class="n" style="font-size:58px;color:${c===C.lem?C.lemD:c};padding-right:26px">${p2(v)}</div></div>`,{name:'row '+n,v:'L',sfx:'pop_ui',sfxv:.22});
     const from=sum;sum+=v;if(i===0)T(t,1640,330,'ab tak',{size:40,color:C.mu,align:'center',w:440,t1:tk});
     NUM(t,nx-.3,1640,440,from*100,sum*100,z=>p2(z/100),{size:110,color:C.ink,align:'center',w:440,t1:nx,din:i?.01:.36,dout:.01})});
   BOX(tk,1640,440,440,330,C.ink,{z:12});T(tk,1640,350,'Kul',{size:46,color:'#F8E9CF',align:'center',w:440,z:13});T(tk,1640,470,R('20'),{imp:1,size:170,color:C.hi,align:'center',w:440,z:13,v:'lay',sfx:'chime_rise',sfxv:.3});
   TAG(q('हिसाब पूरा'),1640,700,'Hisaab poora ✓',{size:46,bg:C.sun,col:C.ink,w:460,rot:-2,sfx:'chime_magic',sfxv:.3})}

  // ===== 13. Ab wo sach: 4 earning months feed 12 =====
  SC(sc,bd);
  T(sc,96,110,'Ab wo sach',{imp:1,size:104,color:C.help,v:'L',sfx:'chime_magic',sfxv:.25});
  {const a=q('ये पैंतालीस हज़ार'),g=q('गर्मी सिर्फ़ चार'),MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],on=i=>i>=2&&i<=5;
   S(a,960,330,1740,`<div style="display:flex;gap:16px">${MN.map((m,i)=>`<div class="pps mt" style="width:130px;height:170px;border-radius:10px;background:#D9CDB8;text-align:center;overflow:hidden"><div style="font:700 28px/50px P;color:${C.mu}">${m}</div><div class="n mv" style="font-size:54px;padding-top:22px;color:${C.mu}">45K</div></div>`).join('')}</div>`,{name:'12 months',v:'none',seq:1,z:5,
     draw:(t,lt,o)=>{const k=Math.ceil(12*clamp((t-a)/(g-.3-a))),G=t>=g,key=k+'|'+G;if(key!==o.k){o.k=key;[...o.el.querySelectorAll('.mt')].forEach((e,i)=>{e.style.opacity=i<k?1:0;const v=e.querySelector('.mv');if(G){e.style.background=on(i)?C.green:'#D9CDB8';e.firstChild.style.color=on(i)?'#fff':C.mu;v.textContent=on(i)?'45K':'0';v.style.color=on(i)?'#fff':C.mu}else{e.style.background='#D9CDB8';e.firstChild.style.color=C.mu;v.textContent='45K';v.style.color=C.mu}})}}});
   T(q('बारह महीने नहीं'),700,130,'12 mahine nahin aate',{size:44,weight:700,color:C.red,w:700});TAG(g,1500,130,'garmi: sirf 4 mahine',{size:36,bg:C.green,col:'#fff',w:480,rot:2,sfx:'pop_ui',sfxv:.3});
   const b=q('चार महीने की कमाई');T(b,96,510,`4 × ${R('45,000')}`,{size:54,weight:700,color:C.ink,w:500});NUM(q('एक लाख अस्सी'),q('और घर का')-.3,560,506,45000,180000,v=>`= ${R(IN(v))}`,{size:100,color:C.green,w:640,sfx:'pop_ui',sfxv:.3});
   TAG(q('और घर का'),1540,510,'ghar ka kharcha: 12 mahine',{size:36,bg:C.ink,col:'#F8E9CF',w:620,rot:-1.5});
   const d=q('इसे पूरे साल'),e=q('महीने के सिर्फ़ पंद्रह');T(d,96,640,'÷ 12',{imp:1,size:76,color:C.ink,w:200});
   S(d,1060,640,1540,`<div style="display:flex;gap:10px">${MN.map(()=>`<div class="pps ms" style="width:119px;height:84px;border-radius:8px;background:${C.green};opacity:.85"><div class="n" style="font-size:44px;line-height:84px;text-align:center;color:#fff">15K</div></div>`).join('')}</div>`,{name:'12 equal shares',v:'none',seq:1,z:5,draw:(t,lt,o)=>{const k=Math.ceil(12*clamp((t-d)/(e-.3-d)));if(k!==o.k){o.k=k;[...o.el.querySelectorAll('.ms')].forEach((x,i)=>x.style.opacity=i<k?.9:0)}}});
   T(e,96,760,'mahine ke sirf',{size:44,weight:600,color:C.mu,w:500});NUM(q('सिर्फ़ पंद्रह हज़ार'),q('डेढ़ लाख नहीं पंद्रह')-.3,96,890,45000,15000,v=>R(IN(v)),{size:200,color:C.green,w:760,v:'lay',sfx:'chime_rise',sfxv:.3});T(q('सिर्फ़ पंद्रह हज़ार'),800,930,'/ mahina',{size:44,color:C.mu,w:260});
   const f=q('डेढ़ लाख नहीं पंद्रह');T(f,1100,800,R('1,50,000'),{imp:1,size:96,color:C.mu,w:500});S(q('नहीं पंद्रह हज़ार'),1300,804,430,`<div style="height:12px;border-radius:6px;background:${C.red}"></div>`,{name:'strike',enter:'wipe',din:.35,v:'none',z:12});
   BOX(q('पूरे दस गुना'),1420,950,640,150,C.ink,{rot:-1.5});T(q('पूरे दस गुना'),1420,950,'10 guna kam',{imp:1,size:96,color:C.hi,align:'center',w:640,z:12,rot:-1.5,v:'lay',sfx:'pop_ui',sfxv:.35})}

  // ===== 14. Bad day =====
  SC(bd,g1);
  {S(bd,480,560,860,`<div style="height:640px;border-radius:14px;background:#9FB3BF"></div>`,{name:'grey sky',v:'none',z:1});ROADS(bd,480,826,860,{z:3});S(bd,430,600,440,cartSVG(440),{name:'thela',z:4,v:'L'});
   T(bd,96,110,'Bura din',{imp:1,size:104,color:C.red,v:'L',z:8});const r=q('एक शाम आँधी-बारिश');RAIN(r,480,520,860,600);TAG(r,700,110,'Aandhi-baarish',{size:38,bg:C.ink,col:'#F8E9CF',w:400,rot:-2,z:8});
   const a=q('सिर्फ़ सौ गिलास');CARD(a,1420,420,900,480,C.paper,{z:7});T(a,1010,250,'250 nahin, sirf 100 glass',{size:46,weight:700,color:C.ink,w:800,z:8,sfx:'pop_bubbles',sfxv:.25});
   T(q('हेल्पर जगह और मशीन'),1010,340,'Helper + jagah + machine',{size:40,weight:700,color:C.help,w:800,z:8});T(q('ख़र्चा पूरा उस'),1010,410,`kharcha poora  − ${R('875')}`,{imp:1,size:56,color:C.help,w:800,z:8});
   T(q('उस दिन जेब'),1010,500,'us din jeb mein',{size:40,weight:600,color:C.mu,w:560,z:8});NUM(q('सिर्फ़ पचहत्तर'),q('रोज़ के पहले नब्बे')-.4,1010,590,950,75,v=>`sirf ${R(IN(v))}`,{size:130,color:C.red,w:800,z:8,v:'lay',sfx:'pop_ui',sfxv:.35});
   const d=q('रोज़ के पहले नब्बे'),d2=q('तो सिर्फ़ ख़र्चा');let u='';for(let i=0;i<100;i++)u+=`<circle cx="${14+(i%25)*34}" cy="${14+Math.floor(i/25)*34}" r="13" fill="${i<92?C.mach:C.green}"/>`;
   S(d,1420,780,844,`<svg viewBox="0 0 844 130" width="844" height="130" class="pps">${u}</svg>`,{name:'100 glass dots',v:'none',din:.01,seq:1,z:8,draw:(t,lt,o)=>{const k=Math.ceil(100*clamp((t-d)/(d2-.2-d)));if(k!==o.gn){[...o.el.querySelectorAll('circle')].forEach((e,i)=>e.style.opacity=i<k?1:0);o.gn=k}}});
   T(d2,1010,890,'pehle 92 glass = sirf kharcha',{size:42,weight:700,color:C.ink,w:800,z:8});
   const e=q('और बचा हुआ गन्ना');S(e,300,960,300,dryCane(),{name:'leftover cane',z:8,v:'L'});TAG(q('कल तक सूखने'),1000,990,'bacha ganna kal tak sookhne lagta hai',{size:34,bg:C.ink,col:'#F8E9CF',w:760,z:8})}

  // ===== 15. Real game: the season =====
  SC(g1,tp);
  {S(g1,960,480,1760,`<div style="height:620px;border-radius:14px;background:#C9D5DA;opacity:.7"></div>`,{name:'rain sky',v:'none',z:1});RAIN(g1,960,470,1760,580,{z:2});
   T(g1,130,230,'Baarish ka mausam',{imp:1,size:96,color:C.machD,v:'L',z:6});
   NUM(q('ढाई सौ से अस्सी'),q('हेल्पर रखो')-.3,130,390,250,80,v=>`${v} glass / din`,{size:120,color:C.ink,w:800,z:6,sfx:'pop_ui',sfxv:.3});
   const a=q('हेल्पर रखो');CARD(a,480,620,700,240,C.paper,{rot:-1,z:6});T(a,480,560,'Helper rakho, toh',{size:40,weight:700,color:C.mu,align:'center',w:700,z:7});T(q('तो रोज़ का घाटा'),480,660,'roz ka ghaata',{imp:1,size:100,color:C.red,align:'center',w:700,z:7,sfx:'pop_ui',sfxv:.3});
   const h=q('हेल्पर गाँव चला');S(q('इसीलिए गर्मी के बाद'),1000,560,120,personSVG(120,C.help),{name:'helper leaves',z:6,v:'none',moves:[{t:h,dur:1.8,x:1160,o:.35,ease:'inout'}]});TAG(h,1080,330,'helper gaon',{size:36,bg:C.help,col:'#fff',w:320,z:8,rot:3});
   const m=q('और मशीन तिरपाल');S(m,1560,520,420,tarpSVG(420),{name:'machine under tarpaulin',z:6,v:'R'});TAG(q('तिरपाल के नीचे'),1560,250,'machine tirpal ke neeche',{size:34,bg:C.ink,col:'#F8E9CF',w:520,z:8,rot:-2});
   TAG(q('चार महीने ठेला'),520,850,'4 mahine thela',{size:44,bg:C.sun,col:C.ink,w:460,z:8,rot:-1.5,sfx:'pop_ui',sfxv:.25});TAG(q('आठ महीने कोई'),1200,850,'8 mahine koi aur kaam',{size:44,bg:C.paper,w:640,z:8,rot:1.5,sfx:'pop_ui',sfxv:.25});
   const k=q('गन्ने के जूस का असली');BOX(k,960,985,1540,150,C.ink,{z:9});T(k,250,985,'ASLI KHEL:',{imp:1,size:76,color:'#F8E9CF',w:400,z:10});T(q('मशीन नहीं मौसम'),640,985,'machine nahin,',{imp:1,size:64,color:C.mu,w:420,z:10});T(q('मौसम है'),1060,985,'MAUSAM',{imp:1,size:84,color:C.hi,w:500,z:10,v:'lay',sfx:'chime_magic',sfxv:.3})}

  // ===== 16. Three tips =====
  SC(tp,cm);
  T(tp,96,130,'Agli baar juice piyo…',{imp:1,size:92,color:C.ink,v:'L'});TAG(q('तो तीन बातें'),1500,130,'3 baatein',{size:44,bg:C.hi,col:C.ink,w:400,rot:2});
  {const row=(t,i,c)=>S(t,960,340+i*230,1720,`<div class="pp" style="height:180px;border-radius:14px;background:${C.paper};overflow:hidden"><div class="n" style="width:150px;height:180px;background:${c};color:#fff;font-size:110px;line-height:180px;text-align:center">${i+1}</div></div>`,{name:'tip '+(i+1),v:'L',sfx:'paper_rustle',sfxv:.25});
   const a=q('रस अपने सामने');row(a,0,C.gan);T(a,300,300,'Ras apne saamne nikalwao',{size:58,weight:700,w:1100,z:12});T(q('पहले से निकला'),300,378,'rakha hua ras',{size:42,color:C.mu,w:400,z:12});T(q('कुछ ही घंटों'),640,378,'kuch hi ghanton mein kharaab',{size:42,weight:700,color:C.red,w:900,z:12});
   const b=q('बर्फ़ को देखो');row(b,1,C.ice);T(b,300,530,'Barf ko dekho',{size:58,weight:700,w:700,z:12});T(q('नीली झलक वाली'),300,608,'neeli jhalak wali barf',{size:42,weight:700,color:'#2F6FA8',w:600,z:12});TAG(q('खाने की नहीं'),1080,600,'khaane ki nahin',{size:36,bg:C.red,col:'#fff',w:400,z:12,rot:-1.5});TAG(q('फ़ैक्ट्री की होती'),1470,600,'factory ki',{size:36,bg:C.ink,col:'#F8E9CF',w:300,z:12,rot:1.5});
   const c=q('और ठेला लगाने');row(c,2,C.green);T(c,300,760,'Thela lagane ka soch rahe ho?',{size:42,color:C.mu,w:900,z:12});T(q('तो चार महीने का नहीं'),300,838,'4 mahine ka nahin,',{size:58,weight:700,color:C.mu,w:600,z:12});T(q('बारह महीने का हिसाब'),860,838,'12 mahine ka hisaab lagao',{size:58,weight:700,w:900,z:12})}

  // ===== 17. Comment question + CTA + end card =====
  SCENE(cm-.3,END+2);
  {BOX(cm,620,470,1000,600,C.ink);T(cm,620,280,'Aapke shehar mein',{size:54,color:'#F8E9CF',align:'center',w:1000,z:12});T(q('एक गिलास गन्ने का जूस कितने',cm),620,410,'EK GLASS GANNE KA',{imp:1,size:104,color:C.hi,align:'center',w:1000,z:12});T(q('जूस कितने का'),620,540,'JUICE KITNE KA?',{imp:1,size:104,color:C.hi,align:'center',w:1000,z:12,sfx:'pop_ui',sfxv:.3});T(q('कमेंट में'),620,670,'Comment mein likho ↓',{size:48,color:'#F8E9CF',align:'center',w:1000,z:12});
   S(cm,1500,450,300,glassSVG(300,'₹ ?'),{name:'glass Rs ?',v:'R'});
   TAG(q('लाइक करो'),300,900,'LIKE',{size:46,w:300,sfx:'pop_ui',sfxv:.3});TAG(q('उस दोस्त को'),600,900,'SHARE',{size:46,w:320,sfx:'pop_ui',sfxv:.3});T(q('चलो जूस का ठेला'),130,1000,'us dost ko: "chalo, juice ka thela laga lete hain"',{size:34,color:C.mu,w:1000});
   TAG(q('सब्सक्राइब करना'),960,900,'SUBSCRIBE',{size:46,bg:C.red,col:'#fff',w:400,sfx:'chime_rise',sfxv:.3});TAG(q('सब्सक्राइब करना'),1500,900,CHANNEL,{imp:1,size:54,bg:C.help,col:'#fff',w:720,rot:1.5,v:'lay'})}
}
