// Auto rickshaw: "1 din, Rs 1,800 ka meter" (new account, 16:9). Look: Kagaz cut-out (look.md). Storyboard: out/storyboard_layout.html
// Rules: every element starts at its spoken word minus LEAD (q()); numbers count for their phrase; nothing loops or floats.
const END=278.4, LEAD=.12;window.END=END;   // Studio reads window.END for the timeline length
const C={bg:'#F3E7D3',paper:'#FFFAF0',tan:'#E4D2B4',ink:'#2F2A26',mu:'#7B6A5B',road:'#555A60',auto:'#1F6B4A',autoD:'#17523A',hood:'#F2C230',cng:'#3E7CB1',terra:'#C8552F',steel:'#8D99A6',steelD:'#687581',amber:'#F08A24',green:'#4F9A5B',red:'#D62828',sky:'#CFE3E6',skin:'#C98F62'};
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

// ---------- paper art ----------
function autoSVG(w,o={}){return `<svg viewBox="0 0 380 300" width="${w}" height="${w*.79}" class="pp"><path d="M34 40H250Q296 40 322 104L352 178V248H10V92Q10 40 34 40Z" fill="${C.auto}"/><path d="M26 22H258Q304 24 332 96H10V70Q10 22 26 22Z" fill="${C.hood}"/>
  <rect x="44" y="112" width="124" height="86" rx="8" fill="#FBF3DF"/><path d="M204 112H296L324 180H204Z" fill="${C.sky}"/>${o.pass?`<circle cx="106" cy="150" r="24" fill="${C.skin}"/><rect x="76" y="174" width="60" height="24" rx="10" fill="${C.cng}"/>`:''}<circle cx="252" cy="146" r="22" fill="${C.skin}"/><rect x="226" y="166" width="54" height="16" rx="8" fill="#8B7355"/>
  <rect x="10" y="204" width="342" height="12" fill="${C.autoD}"/><rect x="336" y="186" width="18" height="14" rx="4" fill="#FFF3B0"/><circle cx="78" cy="252" r="44" fill="${C.ink}"/><circle cx="78" cy="252" r="15" fill="${C.tan}"/><circle cx="300" cy="252" r="44" fill="${C.ink}"/><circle cx="300" cy="252" r="15" fill="${C.tan}"/></svg>`}
// auto that drives in from the left and stops with its wheels on the road (roadTop = y of the road's top edge)
function AUTO(t0,x,roadTop,w,o={}){const y=roadTop+22-w*.79*.487;return S(t0,o.still?x:-w,y,w,autoSVG(w,o),Object.assign({name:'auto',v:'none',moves:o.still?undefined:[{t:t0,dur:o.dur||1.5,x,ease:'out'}]},o))}
const roadH=`<div style="height:84px;background:${C.road};position:relative"><div style="position:absolute;left:0;right:0;top:38px;height:8px;background:repeating-linear-gradient(90deg,#F6EBD3 0 70px,transparent 70px 150px);opacity:.75"></div></div>`;
function ROAD(t0,cx,cy,w,o={}){return S(t0,cx,cy,w,roadH,Object.assign({name:'road',v:'none'},o))}
function bld(w,h,col){let s='';const cols=Math.floor((w-30)/50),rows=Math.floor((h-40)/64);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)s+=`<rect x="${(w-cols*50+16)/2+c*50}" y="${30+r*64}" width="34" height="40" rx="3" fill="#FBEFD8"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="pp"><rect width="${w}" height="${h}" rx="6" fill="${col}"/>${s}</svg>`}
const pump=()=>`<svg viewBox="0 0 320 470" width="250" height="367" class="pp"><rect x="0" y="0" width="320" height="50" rx="8" fill="${C.ink}"/><rect x="60" y="50" width="16" height="60" fill="${C.steelD}"/><rect x="40" y="100" width="220" height="350" rx="16" fill="${C.cng}"/><rect x="62" y="126" width="176" height="104" rx="8" fill="#15110E"/><text x="150" y="300" text-anchor="middle" font-family="Impact" font-size="52" fill="#F8E9CF" letter-spacing="3">CNG</text><rect x="62" y="330" width="176" height="14" fill="#2F6392"/><rect x="24" y="446" width="252" height="24" rx="6" fill="#2F6392"/><path d="M260 250Q330 260 312 380" fill="none" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/></svg>`;
const bank=()=>`<svg viewBox="0 0 560 500" width="500" height="446" class="pp"><polygon points="20,150 280,20 540,150" fill="${C.terra}"/><text x="280" y="128" text-anchor="middle" font-family="Impact" font-size="54" fill="#F8E9CF" letter-spacing="4">BANK</text><rect x="50" y="150" width="460" height="300" fill="${C.tan}"/>${[0,1,2,3].map(i=>`<rect x="${92+i*108}" y="176" width="52" height="250" rx="6" fill="${C.paper}"/>`).join('')}<rect x="20" y="446" width="520" height="44" rx="6" fill="#B79F7B"/></svg>`;
const doc=(title,col)=>`<svg viewBox="0 0 250 310" width="250" height="310" class="pp"><rect width="250" height="310" rx="8" fill="${C.paper}"/><rect width="250" height="64" rx="8" fill="${col}"/><text x="125" y="45" text-anchor="middle" font-family="Impact" font-size="38" fill="#fff" letter-spacing="2">${title}</text>${[0,1,2,3].map(i=>`<rect x="30" y="${100+i*40}" width="${[190,150,170,110][i]}" height="12" rx="6" fill="${C.tan}"/>`).join('')}<circle cx="196" cy="258" r="26" fill="none" stroke="${col}" stroke-width="6" opacity=".7"/></svg>`;
const tyre=w=>`<svg viewBox="0 0 200 200" width="${w}" height="${w}" class="pp"><circle cx="100" cy="100" r="96" fill="${C.ink}"/><circle cx="100" cy="100" r="54" fill="${C.steel}"/><circle cx="100" cy="100" r="18" fill="${C.steelD}"/></svg>`;
const oilcan=()=>`<svg viewBox="0 0 150 230" width="150" height="230" class="pp"><rect x="46" y="0" width="40" height="34" rx="6" fill="${C.ink}"/><rect x="10" y="30" width="130" height="200" rx="14" fill="${C.amber}"/><rect x="26" y="96" width="98" height="70" rx="6" fill="${C.paper}"/><text x="75" y="146" text-anchor="middle" font-family="Impact" font-size="40" fill="${C.ink}">OIL</text></svg>`;
const spanner=()=>`<svg viewBox="0 0 80 300" width="76" height="285" class="pp"><rect x="28" y="50" width="24" height="210" rx="8" fill="${C.steel}"/><path d="M10 0V40Q10 62 40 62Q70 62 70 40V0H52V34H28V0Z" fill="${C.steel}"/><circle cx="40" cy="270" r="26" fill="${C.steel}"/><circle cx="40" cy="270" r="10" fill="${C.bg}"/></svg>`;
const PIN=(x,y,col)=>`<g transform="translate(${x},${y})"><path d="M0 0C-22 -30 -32 -46 -32 -62A32 32 0 1 1 32 -62C32 -46 22 -30 0 0Z" fill="${col}"/><circle cx="0" cy="-62" r="12" fill="${C.paper}"/></g>`;
function DOTS(t0,t1,x,y,n,colF,o={}){const g=o.gap||56,r=o.r||20;let u='';for(let i=0;i<n;i++)u+=`<circle cx="${r+i*g}" cy="${r}" r="${r}" fill="${colF(i)}"/>`;const w=(n-1)*g+2*r;
  return S(t0,x+w/2,y,w,`<svg viewBox="0 0 ${w} ${2*r}" width="${w}" height="${2*r}" class="pps">${u}</svg>`,Object.assign({name:n+' dots',v:'none',din:.01,seq:1,draw:(t,lt,oo)=>{const k=Math.ceil(n*clamp((t-t0)/(t1-t0)));if(k!==oo.gn){[...oo.el.querySelectorAll('circle')].forEach((e,i)=>e.style.opacity=i<k?1:0);oo.gn=k}}},o))}

// ---------- this video's running-total device: the fare meter ----------
// display = what is left of the day's Rs 1,800; the column under it loses a coloured band per cut (m.cuts: {t0,t1,amt,col})
const MH=500;
function METER(m){const keep=PAR;PAR=null;m.cuts=m.cuts||[];m.labs=m.labs||[[-1e9,'meter mein bacha']];
  A({t0:m.t0,t1:m.t1,x:m.x,y:470,w:360,z:40,enter:'fade',din:.45,exit:'fade',dout:.4,float:0,moves:m.moves,
   html:`<div class="pp"><div style="position:relative;height:150px;background:${C.ink};border-radius:18px"><div style="position:absolute;right:36px;top:-40px;width:104px;height:40px;background:${C.steelD};border-radius:6px 6px 0 0;font:700 22px/40px P;color:#fff;text-align:center;letter-spacing:1px">METER</div><div style="position:absolute;inset:16px;background:#15110E;border-radius:10px"></div><div class="n md" style="position:absolute;left:0;right:0;top:30px;text-align:center;font-size:92px;color:${C.hood}"></div></div>
    <div class="mc" style="margin:22px auto 0;width:230px;height:${MH}px;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;background:rgba(255,255,255,.55)"></div><div class="ml" style="font:600 30px/1.2 P;color:${C.mu};text-align:center;margin-top:16px;white-space:nowrap"></div></div>`,
   draw:(t,lt,o)=>{const mc=o.el.querySelector('.mc');if(!o.built){mc.innerHTML=m.cuts.map(c=>`<div style="flex:none;height:0;background:${c.col};opacity:${c.op||.4}"></div>`).join('')+`<div class="mr" style="flex:1"></div>`;o.built=1}
     let rem=m.start||1800;m.cuts.forEach((c,i)=>{const p=E.inout(clamp((t-c.t0)/(c.t1-c.t0)));rem-=c.amt*p;mc.children[i].style.height=(c.amt*p/1800*MH)+'px'});
     const g=t>=(m.green??1e9),v=Math.round(rem),key=v+'|'+g;if(key!==o.k){o.k=key;const md=o.el.querySelector('.md');md.innerHTML=RU+IN(v);md.style.color=g?'#8FD694':m.red&&t>=m.red?'#FF8A7A':C.hood;o.el.querySelector('.mr').style.background=g?C.green:C.hood}
     let lb=m.labs[0][1];for(const [tt,h] of m.labs)if(t>=tt)lb=h;if(lb!==o.lb){o.el.querySelector('.ml').textContent=lb;o.lb=lb}}});
  LOG.push([+m.t0.toFixed(2),'meter '+(m.name||''),0]);PAR=keep;return m}
let MAIN=null,TABEND=0,TABN=0;
// a stop takes its cut: meter counts down t0..t1, big "- Rs" line in the scene, paper tab in the bottom row
function CUT(t0,t1,amt,label,col,sub){MAIN.cuts.push({t0,t1,amt,col});
  T(t0,96,826,`− ${R(IN(amt))}`,{imp:1,size:128,color:col,w:560,v:'lay',sfx:'pop_ui',sfxv:.3,name:'minus '+amt});if(sub)T(t0,96+(amt>=100?470:330),842,sub,{size:44,weight:600,color:C.mu,w:400,name:'per din'});
  const keep=PAR,i=TABN++;PAR=null;S(t0,170+i*244,985,224,`<div class="pps" style="background:${C.paper};border-radius:8px;overflow:hidden;text-align:center"><div style="height:12px;background:${col}"></div><div style="font:600 24px/1 P;color:${C.mu};padding-top:9px">${label}</div><div class="n" style="font-size:40px;color:${col};padding:5px 0 10px">− ${R(IN(amt))}</div></div>`,{name:'tab '+label,t1:TABEND,z:30,din:.5,fn:(t,lt)=>({dy:-(1-E.out(clamp((lt-.25)/.5)))*120,o:clamp((lt-.2)/.3)})});PAR=keep}

function buildScenes(){
  PAR=null;A({t0:.4,t1:END+2,x:1920-56-190,y:44,w:380,z:80,enter:'fade',din:.5,exit:'fade',float:0,html:`<div style="font:600 24px/1 P;text-align:right;color:${C.mu};opacity:.8;white-space:nowrap">${CHANNEL}</div>`});
  const t2=q('तो ऑटो वाला महीने'),t3=q('एक बात पहले'),p1=q('पहला पड़ाव'),p2=q('दूसरा पड़ाव'),p3=q('तीसरा पड़ाव'),p4=q('चौथा पड़ाव'),p5=q('पाँचवाँ पड़ाव'),rv=q('अब जो बचा'),rc=q('तो एक दिन'),sc=q('अब वो सच'),bd=q('और बुरा दिन'),g1=q('लेकिन तीन साल बाद'),g2=q('और एक चीज़'),tp=q('तो अगली बार'),cm=q('आपके शहर में');
  const SC=(a,b)=>SCENE(a-.3,b-.2);

  // ===== 1. Hook: 1 ride ~Rs 75 -> 24 rides -> 1,800/day -> 25 days -> 45,000 =====
  SCENE(-1,t2-.2);
  ROAD(-.6,960,800,1920);AUTO(-.6,330,758,460,{pass:1,dur:1.3});
  T(-.5,640,150,'1 auto · 1 din',{size:54,weight:700,color:C.mu,v:'L'});
  {const a=q('एक सवारी मीटर');BOX(a,790,300,300,150,C.ink,{rot:-2});NUM(q('पचहत्तर रुपये'),q('दिन की चौबीस')-.3,790,300,30,75,v=>R(v),{size:110,color:C.hood,align:'center',w:300,z:12,rot:-2,sfx:'pop_ui',sfxv:.35});T(a,960,300,'1 sawaari',{size:44,weight:600,color:C.mu,w:300})}
  {const a=q('दिन की चौबीस'),b=q('यानी रोज़ अठारह');NUM(a,b-.2,640,440,1,24,v=>`× ${v} sawaari`,{imp:0,size:60,weight:700,w:460,color:C.ink});DOTS(a,b-.2,1090,440,24,()=>C.auto,{gap:30,r:11,sfx:'pop_bubbles',sfxv:.3})}
  NUM(q('रोज़ अठारह सौ'),q('महीने के पच्चीस')-.3,640,590,75,1800,v=>`= ${R(IN(v))}`,{size:170,color:C.terra,w:640,sfx:'pop_ui',sfxv:.3});T(q('रुपये का मीटर'),1250,620,'/ din ka meter',{size:46,weight:600,color:C.mu,w:420});
  {const a=q('महीने के पच्चीस'),b=q('पैंतालीस हज़ार');TAG(a,1560,150,'× 25 din',{size:40,bg:C.paper,w:300});BOX(b,1560,330,600,240,C.ink,{rot:1.5});
   NUM(b,t2-.6,1560,300,1800,45000,v=>R(IN(v)),{size:128,color:C.hood,align:'center',w:600,z:12,rot:1.5,sfx:'chime_rise',sfxv:.3});T(b,1560,400,'/ mahina',{size:40,color:'#F8E9CF',align:'center',w:600,z:12,rot:1.5})}

  // ===== 2. Doubt + suspects + promise =====
  SC(t2,t3);
  ROAD(t2,960,800,1920);AUTO(t2,960,758,480,{dur:1.2});
  T(t2,96,150,`${R('45,000')} / mahina?`,{imp:1,size:120,color:C.ink,v:'L'});T(q('या ये पैसा'),96,270,'…ya ye paisa kahin aur ja raha hai?',{size:50,weight:600,color:C.terra,w:1100});
  TAG(q('सीएनजी पंप पे'),330,430,'CNG pump?',{size:50,bg:C.cng,col:'#fff',rot:-5,w:500,sfx:'pop_ui',sfxv:.3});TAG(q('बैंक की किस्त में'),1500,250,'Bank ki kist?',{size:50,bg:C.terra,col:'#fff',rot:4,w:560,sfx:'pop_ui',sfxv:.3});TAG(q('या गैराज वाले'),1560,520,'Garage?',{size:50,bg:C.amber,col:C.ink,rot:-3,w:460,sfx:'pop_ui',sfxv:.3});
  {const a=q('आज एक ऑटो');TAG(a,960,930,'1 auto · 1 din',{size:44,bg:C.ink,col:'#F8E9CF',w:600});TAG(q('पूरा हिसाब खोलते'),960,1020,'poora hisaab',{size:38,w:500})}
  TAG(q('और आखिर में वो'),400,620,'Aakhir mein: wo sach',{size:46,bg:C.hood,col:C.ink,rot:-2,w:700,sfx:'chime_magic',sfxv:.25});T(q('आपकी सोच'),700,560,'?',{imp:1,size:150,color:C.hood,w:120,v:'lay'});

  // ===== 3. Honesty line =====
  SC(t3,p1);
  T(t3,96,170,'Ek baat pehle',{imp:1,size:112,color:C.terra,v:'L'});T(q('रेट हर शहर'),96,290,'Rate har shehar ke alag hain',{size:52,weight:600,color:C.mu,w:1200});
  [[q('मीटर का किराया'),'Meter ka kiraya','sarkari rate · Delhi',C.auto],[q('सीएनजी का भाव'),'CNG ka bhaav','company rate · IGL',C.cng],[q('बाकी हिसाब'),'Baaki hisaab','ek andaza',C.steel]].forEach(([t,a,b,c],i)=>{const x=340+i*620;
    S(t,x,560,560,`<div class="pp" style="height:300px;border-radius:14px;background:${C.paper};overflow:hidden"><div style="height:26px;background:${c}"></div><div style="font:700 50px/1.1 P;color:${C.ink};padding:50px 36px 0">${a}</div><div style="font:600 38px/1.2 P;color:${c};padding:22px 36px 0">${b}</div></div>`,{name:a,rot:[-1.5,1,-1][i],sfx:'paper_rustle',sfxv:.25})});
  TAG(q('और हिसाब सरकारी'),720,880,'Hisaab sarkari meter se',{size:46,bg:C.ink,col:'#F8E9CF',w:900});TAG(q('मोल-भाव से नहीं'),1400,880,'mol-bhaav se nahin',{size:40,w:560,rot:2});

  // the meter: from the stand to the recap
  TABEND=rc+.1;MAIN=METER({name:'1,800',t0:q('मीटर गिरते ही'),t1:rc+.2,x:1640,green:q('वो ऑटो वाले का'),labs:[[-1e9,'meter mein bacha'],[q('वो ऑटो वाले का'),'auto wale ka']],moves:[{t:rv,dur:.8,x:300}]});

  // ===== 4. Stop 1: Stand =====
  SC(p1,p2);HEAD(1,'Stand',C.auto,p1,q('स्टैंड दिल्ली'));
  {const a=q('दिल्ली का एक');S(a,700,480,1300,`<div style="height:400px;border-radius:14px;background:${C.sky};opacity:.6"></div>`,{name:'sky',v:'none',z:2});
   S(a,230,490,250,bld(250,340,C.tan),{name:'building',z:3});S(a,520,460,230,bld(230,400,'#D9B89A'),{name:'building',z:3});ROAD(a,700,700,1300,{z:4});
   S(q('ऑटो स्टैंड सुबह'),800,440,260,`<svg viewBox="0 0 330 560" width="260" height="441" class="pp"><rect x="150" y="100" width="26" height="460" fill="${C.ink}"/><rect width="330" height="110" rx="10" fill="${C.hood}"/><text x="165" y="74" text-anchor="middle" font-family="Impact" font-size="56" fill="${C.ink}">AUTO STAND</text></svg>`,{name:'stand board',z:5});
   AUTO(a,1120,658,340,{z:6,dur:1.4});S(q('ऑटो स्टैंड सुबह'),530,584,250,autoSVG(250),{name:'auto 2',z:5,v:'none'})}
  {const a=q('सुबह सात बजे'),b=q('शाम सात बजे'),c=q('पूरे बारह घंटे');TAG(a,1060,130,'7 am',{size:40,w:200,z:12});TAG(b,1270,130,'→ 7 pm',{size:40,w:240,z:12});
   let u='';for(let i=0;i<12;i++)u+=`<rect x="${i*40}" y="0" width="34" height="34" rx="6" fill="${C.auto}"/>`;
   S(c,1160,215,474,`<svg viewBox="0 0 474 34" width="474" height="34" class="pps">${u}</svg>`,{name:'12 hour blocks',v:'none',din:.01,seq:1,z:12,draw:(t,lt,o)=>{const k=Math.ceil(12*clamp((t-c)/(q('मीटर गिरते ही')-.3-c)));if(k!==o.gn){[...o.el.querySelectorAll('rect')].forEach((e,i)=>e.style.opacity=i<k?1:0);o.gn=k}}});T(c,1000,270,'12 ghante',{size:38,weight:700,color:C.auto,w:240,z:12})}
  {const a=q('तीस रुपये पहले');BOX(a,400,890,640,250,C.paper,{rot:-1,z:14});T(a,130,830,R('30'),{imp:1,size:104,color:C.ink,w:220,z:15});T(q('पहले डेढ़ किलोमीटर'),330,840,'pehle 1.5 km',{size:46,weight:600,color:C.mu,w:380,z:15});
   const b=q('उसके बाद हर');T(q('ग्यारह रुपये एक'),130,940,`+ ${R('11')}`,{imp:1,size:104,color:C.terra,w:260,z:15});T(b,400,950,'/ har km',{size:46,weight:600,color:C.mu,w:300,z:15})}
  {const a=q('एक सवारी औसतन');BOX(a,1070,890,600,250,C.ink,{rot:1,z:14});T(a,1070,810,'1 sawaari',{size:40,color:'#F8E9CF',align:'center',w:600,z:15});T(q('साढ़े पाँच किलोमीटर'),1070,870,'≈ 5.5 km',{size:56,weight:700,color:'#F8E9CF',align:'center',w:600,z:15});T(q('यानी लगभग पचहत्तर'),1070,960,`≈ ${R('75')}`,{imp:1,size:96,color:C.hood,align:'center',w:600,z:15,sfx:'pop_ui',sfxv:.3})}

  // ===== 5. Stop 2: CNG pump =====
  SC(p2,p3);HEAD(2,'CNG pump',C.cng,p2,q('सीएनजी पंप दिन'));
  {const a=q('दिन भर में ऑटो');ROAD(a,700,700,1300,{z:3});S(a,230,500,250,pump(),{name:'pump',z:5});AUTO(a,600,658,330,{z:6,dur:1.3});
   const k0=q('एक सौ पैंसठ'),k1=q('इसमें से तीस'),k2=q('एक किलो गैस');
   S(k0,1010,330,620,`<svg viewBox="0 0 620 60" width="620" height="60" class="pps"><rect class="kb" x="0" y="14" width="0" height="32" rx="16" fill="${C.auto}"/><rect class="ke" x="502" y="14" width="0" height="32" rx="16" fill="none" stroke="${C.red}" stroke-width="6" stroke-dasharray="14 9"/></svg>`,{name:'km strip',v:'none',seq:1,z:8,
     draw:(t,lt,o)=>{o.el.querySelector('.kb').setAttribute('width',620*E.out(clamp((t-k0)/(k1-.3-k0)))-118*E.out(clamp((t-k1)/.7)));o.el.querySelector('.ke').setAttribute('width',112*E.out(clamp((t-k1)/.7)))}});
   NUM(k0,k1-.3,700,250,0,165,v=>`${v} km / din`,{imp:0,size:56,weight:700,w:460,color:C.ink,z:8});T(k1,1150,250,'30 km khaali',{size:44,weight:700,color:C.red,w:360,z:8,sfx:'pop_ui',sfxv:.25});T(q('सवारी ढूँढते हुए'),960,392,'sawaari dhoondhte hue',{size:30,color:C.mu,w:440,z:8});
   TAG(k2,920,460,'1 kg gas ≈ 25 km',{size:42,w:560,z:8});
   const g0=q('साढ़े छह किलो');NUM(g0,q('दिल्ली में सीएनजी')-.3,222,455,0,66,v=>`${(v/10).toFixed(1)} kg`,{size:46,color:C.hood,align:'center',w:160,z:9});T(g0,720,535,'6.6 kg gas / din',{size:50,weight:700,color:C.cng,w:560,z:8});
   const pr=q('दिल्ली में सीएनजी');BOX(pr,1170,655,420,130,C.ink,{rot:-2,z:8});T(q('नब्बे रुपये किलो'),1170,640,`${R('86.98')} / kg`,{imp:1,size:72,color:C.hood,align:'center',w:420,z:9,rot:-2});T(pr,1170,691,'Delhi · IGL',{size:26,color:'#F8E9CF',align:'center',w:420,z:9,rot:-2});
   const c0=q('रोज़ के पौने'),c1=q('मीटर के हर तीन');CUT(c0,c1-.3,575,'CNG',C.cng,'/ din');
   let u='';for(let i=0;i<3;i++)u+=`<g transform="translate(${45+i*100},45)"><circle r="42" fill="${i===2?C.cng:C.hood}"/></g>`;
   S(c1,1090,826,300,`<svg viewBox="0 0 300 90" width="300" height="90" class="pps">${u}</svg><div style="position:absolute;left:0;top:0;width:300px;display:flex">${[0,1,2].map(i=>`<div class="n" style="width:100px;text-align:center;font-size:44px;line-height:90px;color:${i===2?'#fff':C.ink}">${RU}1</div>`).join('')}</div>`,{name:'3 coins',v:'lay',z:8});T(q('सीधा टंकी में'),960,920,'har ₹3 mein se ₹1 seedha tanki mein',{size:36,weight:600,color:C.mu,w:700,z:8})}

  // ===== 6. Stop 3: Bank =====
  SC(p3,p4);HEAD(3,'Bank',C.terra,p3,q('बैंक नया'));
  {const a=q('नया सीएनजी ऑटो');S(a,330,480,500,bank(),{name:'bank',z:4});BOX(a,1010,470,640,430,C.paper,{z:5,rot:.6});
   [[q('दो लाख अस्सी'),'Naya auto','2,80,000',C.ink],[q('पचपन हज़ार अपनी'),'Apni jeb se','55,000',C.ink],[q('सवा दो लाख'),'Loan','2,25,000',C.terra]].forEach(([t,l,v,c],i)=>{T(t,730,330+i*96,l,{size:42,weight:600,color:C.mu,w:300,z:6});T(t,1290,330+i*96,R(v),{imp:1,size:68,color:c,align:'right',w:340,z:6,sfx:i?undefined:'pop_ui',sfxv:.25})});
   TAG(q('बारह प्रतिशत'),860,620,'12% byaaj',{size:38,bg:C.tan,w:320,z:6});TAG(q('तीन साल किस्त'),1160,620,'3 saal',{size:38,bg:C.tan,w:240,z:6});
   const e=q('किस्त लगभग साढ़े');BOX(e,400,850,600,150,C.terra,{rot:-3,z:8,enter:'stamp',din:.4,v:'none',sfx:'pop_ui',sfxv:.35});NUM(e,q('ऑटो चले या')-.3,400,834,0,7500,v=>`EMI ${R(IN(v))}`,{size:88,color:'#fff',align:'center',w:600,z:9,rot:-3});T(q('रुपये महीना ऑटो'),400,896,'/ mahina',{size:30,color:'#FBE3D6',align:'center',w:600,z:9,rot:-3});
   TAG(q('ऑटो चले या'),330,728,'auto chale ya khada rahe',{size:34,w:560,z:8,rot:2});
   const d=q('पच्चीस दिन से भाग',p3),c0=q('रोज़ के तीन सौ');T(d,760,770,'÷ 25 din',{size:54,weight:700,color:C.ink,w:320,z:8});
   MAIN.cuts.push({t0:c0,t1:p4-.5,amt:300,col:C.terra});T(c0,1020,760,`= − ${R('300')}`,{imp:1,size:110,color:C.terra,w:400,z:8,v:'lay',sfx:'pop_ui',sfxv:.3});T(c0,1100,850,'/ din',{size:40,color:C.mu,w:200,z:8});
   {const keep=PAR,i=TABN++;PAR=null;S(c0,170+i*244,985,224,`<div class="pps" style="background:${C.paper};border-radius:8px;overflow:hidden;text-align:center"><div style="height:12px;background:${C.terra}"></div><div style="font:600 24px/1 P;color:${C.mu};padding-top:9px">Kist</div><div class="n" style="font-size:40px;color:${C.terra};padding:5px 0 10px">− ${R('300')}</div></div>`,{name:'tab Kist',t1:TABEND,z:30,din:.5,v:'rise'});PAR=keep}}

  // ===== 7. Stop 4: Kaagaz =====
  SC(p4,p5);HEAD(4,'Kaagaz',C.steelD,p4,q('काग़ज़ बीमा'));
  {S(q('काग़ज़ बीमा'),590,640,1010,`<div class="pp" style="height:44px;border-radius:8px;background:${C.ink}"></div>`,{name:'counter',v:'none',z:3});
   [[q('बीमा परमिट'),'BIMA',C.cng,-5],[q('परमिट प्रदूषण'),'PERMIT',C.auto,3],[q('प्रदूषण की पर्ची'),'PUC',C.steelD,-2]].forEach(([t,n,c,r],i)=>S(t,260+i*330,450,250,doc(n,c),{name:n,rot:r,z:5,sfx:'paper_rustle',sfxv:.25}));
   const a=q('अकेला थर्ड पार्टी');TAG(a,1210,250,'Third party bima',{size:30,bg:C.cng,col:'#fff',w:340,z:8,rot:2});T(q('साल का लगभग सात'),1090,330,R('6,812'),{imp:1,size:104,color:C.cng,w:360,z:8,sfx:'pop_ui',sfxv:.25});T(q('साल का लगभग सात'),1090,420,'/ saal',{size:34,color:C.mu,w:360,z:8});
   const b=q('सब मिलाके');T(b,1090,520,R('7,500'),{imp:1,size:104,color:C.ink,w:360,z:8});T(b,1090,606,'/ saal · sab kaagaz',{size:34,color:C.mu,w:380,z:8});T(q('साढ़े सात हज़ार रोज़'),96,730,'÷ 300 din',{size:50,weight:700,color:C.ink,w:340,z:8});
   CUT(q('रोज़ के पच्चीस रुपये'),p5-.5,25,'Kaagaz',C.steelD,'/ din')}

  // ===== 8. Stop 5: Garage =====
  SC(p5,rv);HEAD(5,'Garage',C.amber,p5,q('गैराज सर्विस'));
  {S(q('गैराज सर्विस'),700,520,1240,`<div class="pp" style="height:440px;border-radius:12px;background:#DDD5C6"></div>`,{name:'garage wall',v:'none',z:2});
   AUTO(q('गैराज सर्विस'),330,690,330,{z:5,dur:1.2});
   S(q('सर्विस ऑयल'),640,470,76,spanner(),{name:'Service',z:5,rot:-18});TAG(q('सर्विस ऑयल'),640,650,'Service',{size:28,w:200,z:6});
   S(q('ऑयल टायर'),830,520,150,oilcan(),{name:'Oil',z:5});
   S(q('टायर ब्रेक'),1030,530,200,tyre(200),{name:'Tyre',z:5});
   TAG(q('ब्रेक क्लच'),1230,430,'Brake',{size:34,bg:C.ink,col:'#F8E9CF',w:220,z:6,rot:3});TAG(q('क्लच की तार'),1230,540,'Clutch ki taar',{size:34,bg:C.ink,col:'#F8E9CF',w:320,z:6,rot:-2});
   const a=q('दिन भर शहर'),b=q('हर महीने कुछ');let u='';for(let i=0;i<12;i++)u+=`<rect x="${i*52}" y="0" width="44" height="44" rx="6" fill="${C.amber}"/>`;
   S(b,880,262,616,`<svg viewBox="0 0 616 44" width="616" height="44" class="pps">${u}</svg>`,{name:'12 months',v:'none',din:.01,seq:1,z:6,draw:(t,lt,o)=>{const k=Math.ceil(12*clamp((t-b)/(q('महीने के लगभग ढाई')-.3-b)));if(k!==o.gn){[...o.el.querySelectorAll('rect')].forEach((e,i)=>e.style.opacity=i<k?1:0);o.gn=k}}});T(b,572,196,'har mahine kuch na kuch',{size:40,weight:700,color:C.amber,w:560});
   const m=q('महीने के लगभग ढाई');T(m,780,770,`${R('2,500')} / mahina`,{imp:1,size:64,color:C.ink,w:460,z:8});T(q('ढाई हज़ार रोज़'),1290,774,'÷ 25',{size:50,weight:700,color:C.mu,w:200,z:8});
   CUT(q('रोज़ के सौ रुपये'),rv-.5,100,'Garage',C.amber,'/ din')}

  // ===== 9. Reveal: 800 of 1,800; 45,000 -> 20,000 =====
  SC(rv,rc);
  T(rv,620,150,'Ab jo bacha…',{size:56,weight:700,color:C.mu,v:'L'});T(q('वो ऑटो वाले का'),620,230,'wo auto wale ka',{size:56,weight:700,color:C.green,v:'L'});
  T(q('अठारह सौ में से सिर्फ़'),620,350,`${R('1,800')} mein se sirf`,{size:50,weight:600,color:C.ink,w:800});
  NUM(q('सिर्फ़ आठ सौ'),q('महीने के पैंतालीस',rv)-.3,620,520,1800,800,v=>R(IN(v)),{size:280,color:C.green,w:800,v:'lay',sfx:'chime_rise',sfxv:.35});T(q('सिर्फ़ आठ सौ'),1290,580,'/ din',{size:54,color:C.mu,w:200});
  {const a=q('महीने के पैंतालीस',rv),b=q('नहीं बीस हज़ार'),c=q('बीस हज़ार वो');T(a,620,760,R('45,000'),{imp:1,size:110,color:C.mu,w:420});S(b,800,764,400,`<div style="height:14px;border-radius:7px;background:${C.red}"></div>`,{name:'strike',enter:'wipe',din:.35,v:'none',z:12});
   T(c,1090,750,R('20,000'),{imp:1,size:160,color:C.green,w:600,v:'lay',sfx:'pop_ui',sfxv:.35});T(c,1100,846,'/ mahina',{size:40,color:C.mu,w:300});TAG(q('वो भी बारह'),1500,400,'12 ghante roz, sadak pe',{size:36,bg:C.ink,col:'#F8E9CF',w:560,rot:2})}

  // ===== 10. Recap: 5 lines, total exactly 1,800 =====
  SC(rc,sc);
  T(rc,96,120,`1 din · ${R('1,800')} ka meter`,{imp:1,size:84,color:C.ink,v:'L'});TAG(q('अब देखिए'),1500,120,'Kiska kitna?',{size:44,bg:C.hood,col:C.ink,w:500,rot:2});
  {const it=[['CNG',575,C.cng,q('सीएनजी पौने',rc)],['Bank ki kist',300,C.terra,q('बैंक की किस्त तीन',rc)],['Kaagaz',25,C.steelD,q('काग़ज़ पच्चीस',rc)],['Garage',100,C.amber,q('गैराज सौ',rc)],['Auto wala',800,C.green,q('और ऑटो वाला आठ',rc)]];const tk=q('कुल अठारह सौ'),BW=1700;let x=110,sum=0;
   it.forEach(([n,v,c,t],i)=>{const w=BW*v/1800;S(t,x+w/2,270,w,`<div class="pps" style="height:110px;border-radius:8px;background:${c}"></div>`,{name:'bar '+n,enter:'wipe',din:.5,v:'none',sfx:'pop_ui',sfxv:.25});x+=w;
     S(t,620,410+i*110,1020,`<div class="pps" style="height:92px;border-radius:10px;background:${C.paper};overflow:hidden;display:flex;align-items:center"><div style="width:20px;height:92px;background:${c}"></div><div style="font:600 46px/1 P;color:${C.ink};padding-left:30px;flex:1">${n}</div><div class="n" style="font-size:62px;color:${c};padding-right:30px">${RU}${IN(v)}</div></div>`,{name:'row '+n,v:'L'});
     const from=sum;sum+=v;if(i===0)T(t,1500,470,'ab tak',{size:40,color:C.mu,align:'center',w:560,t1:tk});
     NUM(t,(it[i+1]?it[i+1][3]:tk)-.3,1500,580,from,sum,z=>R(IN(z)),{size:130,color:C.ink,align:'center',w:560,t1:it[i+1]?it[i+1][3]:tk,din:i?.01:.36,dout:.01})});
   BOX(tk,1500,560,600,330,C.ink,{z:12});T(tk,1500,470,'Kul',{size:46,color:'#F8E9CF',align:'center',w:600,z:13});T(tk,1500,590,R('1,800'),{imp:1,size:150,color:C.hood,align:'center',w:600,z:13,v:'lay',sfx:'chime_rise',sfxv:.3});
   TAG(q('हिसाब पूरा'),1500,840,'Hisaab poora ✓',{size:50,bg:C.amber,col:C.ink,w:560,rot:-2,sfx:'chime_magic',sfxv:.3})}

  // ===== 11. Ab wo sach: owner with EMI 800 vs renter 825 =====
  SC(sc,bd);
  T(sc,96,110,'Ab wo sach',{imp:1,size:104,color:C.terra,v:'L',sfx:'chime_magic',sfxv:.25});
  {const a=q('यही ऑटो कोई'),X=1420;BOX(a,X,560,820,720,C.paper);T(a,X,270,'KIRAYEDAAR',{imp:1,size:72,color:C.ink,align:'center',w:820,z:12});T(q('किराये पे चलाए'),X,335,'auto kiraye ka',{size:36,color:C.mu,align:'center',w:820,z:12});S(a,X-230,470,250,autoSVG(250),{name:'auto renter',z:12,v:'L'});
   T(q('दिल्ली में ऑटो का किराया'),X-50,420,`Kiraya  − ${R('400')} / din`,{imp:1,size:54,color:C.terra,w:560,z:12,sfx:'pop_ui',sfxv:.3});T(q('गैस अपनी'),X-50,500,`Gas apni  − ${R('575')}`,{imp:1,size:54,color:C.cng,w:560,z:12});
   [[q('किस्त नहीं'),'Kist ✗'],[q('काग़ज़ नहीं'),'Kaagaz ✗'],[q('गैराज मालिक का'),'Garage: maalik ka']].forEach(([t,s],i)=>TAG(t,X-270+[0,225,500][i],600,s,{size:28,bg:C.tan,w:[200,230,320][i],z:12}));
   T(q('अठारह सौ में से गैस'),X,700,'1,800 − 575 − 400',{size:46,weight:700,color:C.ink,align:'center',w:820,z:12});const r=q('बचे आठ सौ पच्चीस');NUM(r,q('यानी किस्त भरने')-.3,X,830,1800,825,v=>R(IN(v)),{size:170,color:C.terra,align:'center',w:820,z:12,v:'lay',sfx:'pop_ui',sfxv:.35});
   const m=q('यानी किस्त भरने'),X2=500;BOX(m,X2,600,820,640,C.paper);T(m,X2,350,'MAALIK',{imp:1,size:72,color:C.ink,align:'center',w:820,z:12});T(m,X2,415,'apna auto · bank ki kist',{size:36,color:C.mu,align:'center',w:820,z:12});S(m,X2,560,250,autoSVG(250),{name:'auto owner',z:12,v:'R'});
   T(q('मालिक की जेब'),X2,720,'1,800 − 575 − 300 − 25 − 100',{size:40,weight:700,color:C.ink,align:'center',w:820,z:12});T(q('जेब में आठ सौ',m),X2,830,R('800'),{imp:1,size:170,color:C.green,align:'center',w:820,z:12,v:'lay',sfx:'pop_ui',sfxv:.35});
   S(q('और किराये वाले'),X,560,850,`<div style="height:750px;border-radius:20px;border:10px solid ${C.terra};box-sizing:border-box"></div>`,{name:'renter highlight',v:'lay',z:11});
   TAG(q('तीन साल तक',sc),960,1010,'3 saal tak: maalik < kirayedaar',{size:44,bg:C.ink,col:'#F8E9CF',w:900,z:14,sfx:'chime_rise',sfxv:.25})}

  // ===== 12. Bad day =====
  SC(bd,g1);
  {S(bd,700,500,1300,`<div style="height:640px;border-radius:14px;background:#9FB3BF"></div>`,{name:'grey sky',v:'none',z:1});ROAD(bd,700,778,1300,{z:3});AUTO(bd,300,736,330,{z:4,dur:1.6});
   let u='';const rr=rnd(5);for(let i=0;i<46;i++)u+=`<rect x="${rr()*1260}" y="${rr()*520}" width="7" height="54" rx="3" fill="#6E8CA0" opacity=".75" transform="skewX(-12)"/>`;S(q('बारिश जाम'),700,470,1300,`<svg viewBox="0 0 1300 600" width="1300" height="600">${u}</svg>`,{name:'rain',v:'none',z:5,fn:(t,lt)=>({dy:-(1-E.out(clamp(lt/.6)))*60})});
   T(bd,96,110,'Bura din',{imp:1,size:104,color:C.red,v:'L'});
   [[q('बारिश जाम'),'Baarish'],[q('जाम या'),'Jaam'],[q('हड़ताल'),'Hadtaal']].forEach(([t,s],i)=>TAG(t,620+i*250,110,s,{size:36,bg:C.ink,col:'#F8E9CF',w:240,rot:[-3,2,-2][i],z:8}));
   const a=q('सिर्फ़ बारह सवारी'),b=q('नौ सौ का मीटर');BOX(a,880,400,800,360,C.paper,{z:7});DOTS(a,a+.01,520,300,24,i=>i<12?C.auto:C.tan,{gap:30,r:11,z:8,seq:0,sfx:'pop_bubbles',sfxv:.25});T(a,520,370,'24 nahin, sirf 12 sawaari',{size:40,weight:700,color:C.ink,w:700,z:8});
   const BAD=METER({name:'bad day',t0:b,t1:g1-.1,x:1640,start:1800,red:q('उस दिन जेब'),labs:[[-1e9,'us din ka meter'],[q('उस दिन जेब'),'us din jeb mein']],cuts:[{t0:b-9,t1:b-8,amt:900,col:C.tan,op:.01},{t0:q('गैस आधी'),t1:q('लेकिन किस्त')-.2,amt:288,col:C.cng},{t0:q('लेकिन किस्त'),t1:q('उस दिन जेब')-.3,amt:425,col:C.terra}]});
   T(q('गैस आधी'),520,450,`Gas aadhi  − ${R('288')}`,{imp:1,size:50,color:C.cng,w:700,z:8});T(q('लेकिन किस्त'),520,530,`Kist + kaagaz + garage  − ${R('425')}`,{imp:1,size:50,color:C.terra,w:760,z:8});
   const c=q('उस दिन जेब');NUM(q('दो सौ से भी'),q('रोज़ की पहली नौ')-.4,700,900,900,187,v=>`bacha ${R(IN(v))}`,{size:140,color:C.red,w:700,z:8,v:'lay',sfx:'pop_ui',sfxv:.35});T(c,96,900,'us din jeb mein',{size:44,weight:600,color:C.mu,w:560,z:8});
   const d=q('रोज़ की पहली नौ');DOTS(d,q('सिर्फ़ खर्चा निकालती')-.2,96,1010,9,()=>C.steelD,{gap:52,r:20,z:8});T(q('सिर्फ़ खर्चा निकालती'),600,1010,'pehli 9 sawaari = sirf kharcha',{size:40,weight:700,color:C.ink,w:800,z:8})}

  // ===== 13. Real game 1: after the loan =====
  SC(g1,g2);
  {T(g1,96,120,'3 saal baad',{imp:1,size:104,color:C.terra,v:'L'});
   [0,1,2].forEach(i=>S(g1+i*.28,260+i*300,400,260,`<div class="pp" style="height:300px;border-radius:12px;background:${C.paper};overflow:hidden"><div style="height:64px;background:${C.terra};font:700 34px/64px P;color:#fff;text-align:center">Saal ${i+1}</div><div class="n" style="font-size:120px;color:${C.terra};text-align:center;padding-top:50px">✓</div></div>`,{name:'saal '+(i+1),seq:i?1:0,rot:[-2,1,-1][i],sfx:'pop_ui',sfxv:.25}));
   const k=q('किस्त खत्म');S(k,1230,400,260,`<div class="pps" style="background:${C.paper};border-radius:8px;overflow:hidden;text-align:center"><div style="height:14px;background:${C.terra}"></div><div style="font:600 30px/1 P;color:${C.mu};padding-top:12px">Kist</div><div class="n" style="font-size:54px;color:${C.terra};padding:8px 0 14px">− ${RU}300</div></div>`,{name:'kist tab falls',v:'none',fn:(t,lt)=>({dy:E.inout(clamp((lt-.5)/.9))*520,r:E.inout(clamp((lt-.5)/.9))*38,o:1-clamp((lt-1.1)/.4)})});TAG(k,1230,250,'kist khatam',{size:40,bg:C.ink,col:'#F8E9CF',w:400,rot:3});
   const a=q('तब वही आठ सौ'),b=q('ग्यारह सौ बन');T(a,130,780,R('800'),{imp:1,size:170,color:C.mu,w:440});T(b,590,770,'→',{size:130,weight:700,color:C.ink,w:160});NUM(b,g2-.6,790,770,800,1100,v=>R(IN(v)),{size:230,color:C.green,w:700,v:'lay',sfx:'chime_rise',sfxv:.3});T(b,1400,740,'/ din',{size:54,color:C.mu,w:200});T(b,1400,820,'₹27,500 / mahina',{size:40,weight:700,color:C.green,w:460})}

  // ===== 14. Real game 2: empty km, "udhar nahin jaunga", wapsi ki sawaari =====
  SC(g2,tp);
  {BOX(g2,960,470,1760,640,'#E9DCC3',{v:'none',z:1});T(g2,130,200,'Jo meter pe nahin dikhta',{size:48,weight:700,color:C.mu,w:900,z:5});
   const e=q('खाली किलोमीटर हर'),P1='M330 560Q900 170 1560 400',P2='M1560 450Q900 700 330 610';
   S(g2,960,540,1920,`<svg viewBox="0 0 1920 1080" width="1920" height="1080"><path class="pa" d="${P1}" fill="none" stroke="${C.auto}" stroke-width="24" stroke-linecap="round"/><path class="pb" d="${P2}" fill="none" stroke="${C.red}" stroke-width="13" stroke-linecap="round"/><g class="pps">${PIN(330,590,C.ink)}${PIN(1560,430,C.ink)}</g></svg>`,{name:'route map',v:'none',z:4,seq:1,
     draw:(t,lt,o)=>{const a=o.el.querySelector('.pa'),b=o.el.querySelector('.pb');if(!o.La){o.La=a.getTotalLength();o.Lb=b.getTotalLength();a.style.strokeDasharray=o.La}a.style.strokeDashoffset=o.La*(1-E.out(clamp((t-g2-.3)/(e-g2-.5))));const p=E.out(clamp((t-e)/1.6)),v=o.Lb*p,n=Math.floor(v/50);b.setAttribute('stroke-dasharray','30 20 '.repeat(n)+`${Math.min(30,v-n*50)} ${o.Lb+60}`);b.style.opacity=p>0?1:0}});
   T(g2,330,680,'Stand',{size:36,weight:700,color:C.ink,align:'center',w:200,z:5});T(g2+.8,1560,300,'Door ka ilaaka',{size:36,weight:700,color:C.ink,align:'center',w:400,z:5,seq:1});
   TAG(g2+1.4,1130,250,'sawaari: + ₹11 / km',{size:38,bg:C.auto,col:'#fff',w:520,z:6,seq:1});
   T(e,96,110,'Khaali kilometre',{imp:1,size:104,color:C.red,v:'L',z:6});TAG(q('साढ़े तीन रुपये की'),900,690,'khaali: − ₹3.50 / km ki gas',{size:38,bg:C.red,col:'#fff',w:640,z:6,sfx:'pop_ui',sfxv:.3});TAG(q('जो कोई सवारी'),1320,640,'koi nahin deta',{size:30,w:320,z:6,rot:3});
   const u=q('इसीलिए ऑटो वाला');S(u,520,440,210,autoSVG(210),{name:'auto at stand',z:7,v:'L'});TAG(q('उधर नहीं जाऊँगा'),760,360,'"Udhar nahin jaunga"',{size:42,bg:C.paper,w:560,z:8,rot:-3,sfx:'pop_ui',sfxv:.3});
   TAG(q('क्योंकि वहाँ से'),1500,560,'wapsi ki sawaari nahin',{size:32,bg:C.ink,col:'#F8E9CF',w:500,z:8,rot:2});
   const k=q('ऑटो का असली खेल');BOX(k,960,930,1540,170,C.ink,{z:9});T(k,250,930,'ASLI KHEL:',{imp:1,size:76,color:'#F8E9CF',w:400,z:10});T(q('मीटर नहीं वापसी'),640,930,'meter nahin,',{imp:1,size:64,color:C.mu,w:380,z:10});T(q('वापसी की सवारी है'),1020,930,'WAPSI KI SAWAARI',{imp:1,size:76,color:C.hood,w:680,z:10,v:'lay',sfx:'chime_magic',sfxv:.3})}

  // ===== 15. Three tips =====
  SC(tp,cm);
  T(tp,96,130,'Agli baar auto mein baitho…',{imp:1,size:92,color:C.ink,v:'L'});TAG(q('तो तीन बातें'),1560,130,'3 baatein',{size:44,bg:C.hood,col:C.ink,w:400,rot:2});
  {const row=(t,i,c)=>S(t,960,340+i*230,1720,`<div class="pp" style="height:180px;border-radius:14px;background:${C.paper};overflow:hidden"><div class="n" style="width:150px;height:180px;background:${c};color:#fff;font-size:110px;line-height:180px;text-align:center">${i+1}</div></div>`,{name:'tip '+(i+1),v:'L',sfx:'paper_rustle',sfxv:.25});
   const a=q('दिल्ली के मीटर');row(a,0,C.auto);T(a,300,300,'Delhi ke meter ka hisaab',{size:40,color:C.mu,w:800,z:12});T(q('पहले डेढ़ किलोमीटर के तीस'),300,370,'₹30 pehle 1.5 km,',{size:58,weight:700,w:620,z:12});T(q('फिर हर किलोमीटर'),900,370,'phir ₹11 / km',{size:58,weight:700,color:C.terra,w:600,z:12});
   const b=q('रात ग्यारह से');row(b,1,C.cng);T(b,300,530,'Raat 11 se subah 5',{size:40,color:C.mu,w:800,z:12});T(q('पच्चीस प्रतिशत ज़्यादा'),300,600,'+25% kiraya',{size:58,weight:700,w:520,z:12});TAG(q('ये नियम है'),1180,580,'niyam hai, loot nahin',{size:40,bg:C.cng,col:'#fff',w:600,z:12,rot:-1.5});
   const c=q('और ऑटो ख़रीदने');row(c,2,C.terra);T(c,300,760,'Auto khareedne ka soch rahe ho?',{size:40,color:C.mu,w:900,z:12});T(q('तो पहले किस्त'),300,830,'Kist ÷ 25 din karke dekho',{size:58,weight:700,w:1000,z:12})}

  // ===== 16. Comment question + CTA + end card =====
  SCENE(cm-.3,END+2);
  {BOX(cm,620,470,1000,600,C.ink);T(cm,620,280,'Aapke shehar mein',{size:54,color:'#F8E9CF',align:'center',w:1000,z:12});T(q('ऑटो का कम से कम'),620,410,'AUTO KA MINIMUM',{imp:1,size:110,color:C.hood,align:'center',w:1000,z:12});T(q('किराया कितना है'),620,540,'KIRAYA KITNA?',{imp:1,size:110,color:C.hood,align:'center',w:1000,z:12,sfx:'pop_ui',sfxv:.3});T(q('कमेंट में'),620,670,'Comment mein likho ↓',{size:48,color:'#F8E9CF',align:'center',w:1000,z:12});
   ROAD(cm,1500,640,700);AUTO(cm+.2,1500,598,400,{pass:1,still:1,v:'R',seq:1});
   TAG(q('लाइक करो'),300,900,'LIKE',{size:46,w:300,sfx:'pop_ui',sfxv:.3});TAG(q('उस दोस्त को'),600,900,'SHARE',{size:46,w:320,sfx:'pop_ui',sfxv:.3});T(q('दस रुपये के लिए'),1140,800,'us dost ko, jo ₹10 ke liye behas karta hai',{size:34,color:C.mu,w:760});
   TAG(q('सब्सक्राइब करना'),960,900,'SUBSCRIBE',{size:46,bg:C.red,col:'#fff',w:400,sfx:'chime_rise',sfxv:.3});TAG(q('सब्सक्राइब करना'),1500,900,CHANNEL,{imp:1,size:54,bg:C.terra,col:'#fff',w:720,rot:1.5,v:'lay'})}
}
