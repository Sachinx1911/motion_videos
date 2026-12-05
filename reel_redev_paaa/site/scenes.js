const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// PAAA म्हणजे काय? - "Majhi khidki" look (look.md). All objects code-drawn; scenes on voice cues (cues.js Q()).
const C={ink:'#241b33',mut:'#7a6e8f',am:'#ffb347',amD:'#e08a12',amL:'#fff1dc',pl:'#5b3b8c',plL:'#efe7f8',red:'#e5483f',redL:'#fde8e6',line:'#e6dcf0',paper:'#fffcf7'};
const Am=s=>`<span style="color:${C.amD}">${s}</span>`,Pl=s=>`<span style="color:${C.pl}">${s}</span>`,R_=s=>`<span style="color:${C.red}">${s}</span>`;

// ---------- ambient world: dusk sky, low sun, two skyline planes with blinking windows, birds, drifting form lines ----------
const SK1=[],SK2=[];{const R=rnd(7);let x=-30;while(x<1110){const w=90+R()*120;SK1.push({x,w,h:260+R()*380,ph:R()*99});x+=w+14}
 x=-10;while(x<1100){const w=60+R()*90;SK2.push({x,w,h:150+R()*240});x+=w+8}}
const BIRD=[];{const R=rnd(21);for(let i=0;i<5;i++)BIRD.push({y:420+R()*420,s:40+R()*40,ph:R()*30,k:.7+R()*.6})}
const FL=[];{const R=rnd(13);for(let i=0;i<8;i++)FL.push({x:R()<.5?40+R()*220:820+R()*220,y:500+R()*1100,len:120+R()*140,ph:R()*8})}
let END_=70;
function drawAmb(c,t){
  c.save();
  const sy=lerp(1420,1500,clamp(t/END_)),g=c.createRadialGradient(300,sy,0,300,sy,420);g.addColorStop(0,'rgba(255,214,160,.95)');g.addColorStop(.3,'rgba(255,190,140,.45)');g.addColorStop(1,'rgba(255,180,140,0)');
  c.fillStyle=g;c.fillRect(-150,sy-430,900,860);c.fillStyle='rgba(255,236,205,.9)';c.beginPath();c.arc(300,sy,80,0,7);c.fill();
  // birds
  c.strokeStyle='rgba(60,40,90,.45)';c.lineWidth=4;c.lineCap='round';
  for(const b of BIRD){const x=((t*b.s+b.ph*40)%1400)-160,y=b.y+Math.sin(t*.8+b.ph)*20,f=Math.sin(t*7*b.k+b.ph)*10;
    c.beginPath();c.moveTo(x-18,y-f);c.quadraticCurveTo(x-8,y-4,x,y);c.quadraticCurveTo(x+8,y-4,x+18,y-f);c.stroke()}
  // far skyline + windows blinking (families)
  c.fillStyle='rgba(120,90,170,.28)';for(const s of SK1)c.fillRect(s.x,1780-s.h,s.w,s.h);
  for(const s of SK1){for(let r=0;r<Math.floor(s.h/60)-1;r++)for(let k=0;k<Math.floor(s.w/40);k++){const h=Math.sin((s.ph+r*7.3+k*3.1)*1.7+t*.35);
    c.fillStyle=h>.55?'rgba(255,196,110,.75)':'rgba(255,255,255,.18)';c.fillRect(s.x+12+k*40,1780-s.h+30+r*60,18,24)}}
  c.fillStyle='rgba(91,59,140,.45)';for(const s of SK2)c.fillRect(s.x,1780-s.h,s.w,s.h);
  // drifting dotted form lines in the corners
  c.setLineDash([4,14]);c.strokeStyle='rgba(91,59,140,.35)';c.lineWidth=4;
  for(const f of FL){const p=((t+f.ph)%8)/8,a=Math.sin(p*Math.PI);c.globalAlpha=a*.8;c.beginPath();c.moveTo(f.x,f.y-p*40);c.lineTo(f.x+f.len,f.y-p*40);c.stroke()}
  c.setLineDash([]);c.globalAlpha=1;
  c.fillStyle='#4a2f73';c.fillRect(0,1780,1080,140);c.fillStyle='rgba(255,179,71,.6)';c.fillRect(0,1780,1080,5);
  c.restore()}

// ---------- drawn objects ----------
const FURN=(x,y,k)=>k%3===0?`<rect x="${x+20}" y="${y+62}" width="70" height="26" rx="8" fill="#b9a3d9"/><rect x="${x+20}" y="${y+50}" width="14" height="38" rx="5" fill="#b9a3d9"/>`
 :k%3===1?`<rect x="${x+90}" y="${y+40}" width="8" height="48" fill="#8a76a8"/><path d="M${x+80} ${y+42} l14 -22 l14 22z" fill="#ffd38a"/><rect x="${x+24}" y="${y+56}" width="44" height="32" rx="4" fill="#cdb9e6"/>`
 :`<rect x="${x+22}" y="${y+30}" width="40" height="30" rx="3" fill="#cfe3f6"/><rect x="${x+76}" y="${y+58}" width="54" height="30" rx="6" fill="#b9a3d9"/>`;
function towerSVG(){let r='';
 for(let f=0;f<7;f++)for(let k=0;k<3;k++){const x=60+k*160,y=100+f*110,me=(f===2&&k===1);
  r+=`<g class="${me?'me':'fl'}"><rect x="${x}" y="${y}" width="160" height="110" fill="${me?'#ffe2b0':((f*3+k)%4===1?'#fff0d6':'#f1e9fb')}" stroke="${C.pl}" stroke-width="5"/>${FURN(x,y,f+k)}
  <circle cx="${x+138}" cy="${y+20}" r="8" fill="${me?C.am:'#d9c9ef'}"/></g>`}
 return `<svg viewBox="0 0 600 900" width="100%" style="overflow:visible">
  <rect x="44" y="40" width="512" height="70" rx="10" fill="${C.pl}"/><rect x="250" y="10" width="100" height="40" fill="#7a5aa8"/>
  ${r}<rect x="44" y="870" width="512" height="24" fill="#4a2f73"/>
  <rect class="ring" x="212" y="312" width="176" height="126" rx="10" fill="none" stroke="${C.am}" stroke-width="12" opacity="0"/></svg>`}
const doorSVG=(no='402')=>`<svg viewBox="0 0 300 500" width="100%" style="overflow:visible"><rect x="0" y="0" width="300" height="500" rx="10" fill="#d9c9ef"/>
 <rect x="22" y="22" width="256" height="478" rx="8" fill="${C.pl}"/><rect x="48" y="52" width="204" height="170" rx="10" fill="#6d4ba0"/><rect x="48" y="250" width="204" height="210" rx="10" fill="#6d4ba0"/>
 <rect x="104" y="96" width="92" height="50" rx="8" fill="${C.amL}" stroke="${C.am}" stroke-width="5"/><text x="150" y="133" font-family="P" font-weight="800" font-size="34" text-anchor="middle" fill="${C.ink}">${no}</text>
 <circle cx="232" cy="270" r="12" fill="${C.am}"/>
 <g class="lk"><path d="M222 300 v-24 a24 24 0 0 1 48 0 v24" fill="none" stroke="#8b8fa3" stroke-width="10"/><rect x="208" y="296" width="76" height="62" rx="10" fill="${C.am}" stroke="${C.amD}" stroke-width="4"/><circle cx="246" cy="322" r="8" fill="${C.ink}"/></g></svg>`;
const keySVG=(col,tag)=>`<svg viewBox="0 0 320 160" width="100%" style="overflow:visible"><circle cx="60" cy="80" r="48" fill="none" stroke="${col}" stroke-width="22"/>
 <rect x="104" y="70" width="190" height="22" rx="6" fill="${col}"/><rect x="236" y="88" width="18" height="36" fill="${col}"/><rect x="268" y="88" width="18" height="26" fill="${col}"/>
 <text x="190" y="40" font-family="P" font-weight="700" font-size="30" text-anchor="middle" fill="${C.ink}">${tag}</text></svg>`;
const SEAL=(txt='REGISTERED')=>{let p='';for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%2?92:100;p+=`${100+Math.cos(a)*r},${100+Math.sin(a)*r} `}
 return `<svg viewBox="0 0 200 200" width="100%"><polygon points="${p}" fill="${C.pl}"/><circle cx="100" cy="100" r="74" fill="none" stroke="#c9b2ec" stroke-width="4"/>
 <text x="100" y="96" font-family="P" font-weight="800" font-size="${txt.length>8?24:30}" text-anchor="middle" fill="#fff">${txt}</text><text x="100" y="128" font-family="P" font-weight="600" font-size="18" text-anchor="middle" fill="#e6d8fb">Act 1908</text></svg>`};
const paperSVG=(title,col)=>`<div style="padding:30px 30px 36px"><div style="font:800 46px/1 P;color:${col};text-align:center">${title}</div>${[86,70,80,60,74].map(w=>`<div style="height:14px;width:${w}%;background:#ebe3f3;border-radius:7px;margin:20px auto 0"></div>`).join('')}<div style="margin:30px 10% 0;border-bottom:4px dashed ${C.mut};height:30px"></div></div>`;
const boxSVG=`<svg viewBox="0 0 200 160" width="100%"><rect x="6" y="30" width="188" height="124" rx="6" fill="#d8a066" stroke="#9b6a3a" stroke-width="5"/><path d="M6 30 l30 -24 h128 l30 24" fill="#e7b57c" stroke="#9b6a3a" stroke-width="5"/><rect x="86" y="30" width="28" height="124" fill="#f3d6a4"/></svg>`;
const builderSVG=`<svg viewBox="0 0 200 220" width="100%"><circle cx="100" cy="62" r="42" fill="#f0c9a0"/><path d="M56 56 a44 44 0 0 1 88 0 z" fill="${C.am}"/><rect x="50" y="50" width="100" height="12" rx="6" fill="${C.amD}"/>
 <path d="M30 220 v-50 a70 60 0 0 1 140 0 v50 z" fill="${C.pl}"/><path d="M100 112 l-12 30 l12 50 l12 -50z" fill="#fff"/><rect x="118" y="150" width="56" height="66" rx="6" fill="${C.am}" transform="rotate(-10 146 183)"/></svg>`;
const socSVG=`<svg viewBox="0 0 200 220" width="100%"><rect x="30" y="40" width="140" height="176" rx="6" fill="#b9a3d9" stroke="${C.pl}" stroke-width="6"/>${[0,1,2,3].map(r=>[0,1,2].map(k=>`<rect x="${48+k*40}" y="${58+r*38}" width="24" height="24" rx="3" fill="${(r+k)%3?'#fff4df':C.am}"/>`).join('')).join('')}<rect x="20" y="28" width="160" height="16" rx="5" fill="${C.pl}"/></svg>`;
const ICONS={
 no:`<svg viewBox="0 0 240 200" width="100%"><rect x="20" y="40" width="200" height="110" rx="14" fill="${C.amL}" stroke="${C.am}" stroke-width="8"/><text x="120" y="118" font-family="P" font-weight="800" font-size="64" text-anchor="middle" fill="${C.ink}">402</text><path class="ar" d="M120 196 v-30 m-16 14 l16 -16 l16 16" stroke="${C.pl}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`,
 area:`<svg viewBox="0 0 240 200" width="100%"><rect x="40" y="30" width="160" height="130" fill="${C.plL}" stroke="${C.pl}" stroke-width="8"/><line class="mh" x1="40" y1="182" x2="200" y2="182" stroke="${C.amD}" stroke-width="6"/><line class="mv" x1="218" y1="30" x2="218" y2="160" stroke="${C.amD}" stroke-width="6"/><text x="120" y="108" font-family="P" font-weight="800" font-size="30" text-anchor="middle" fill="${C.pl}">sq ft</text></svg>`,
 park:`<svg viewBox="0 0 240 200" width="100%"><path d="M40 20 v160 M200 20 v160" stroke="#fff" stroke-width="8"/><rect x="40" y="20" width="160" height="160" fill="#8a76a8" opacity=".35"/><text x="120" y="60" font-family="P" font-weight="800" font-size="40" text-anchor="middle" fill="${C.pl}">P</text><g class="car"><rect x="70" y="90" width="100" height="70" rx="18" fill="${C.am}"/><rect x="84" y="100" width="72" height="26" rx="6" fill="#fff4df"/></g></svg>`,
 rent:`<svg viewBox="0 0 240 200" width="100%"><rect x="10" y="60" width="110" height="74" rx="8" fill="#fff" stroke="${C.pl}" stroke-width="6"/><path d="M10 60 l55 40 l55 -40" fill="none" stroke="${C.pl}" stroke-width="6"/><text x="65" y="160" font-family="P" font-weight="800" font-size="34" text-anchor="middle" fill="${C.amD}">₹</text>
  <g class="tr"><rect x="132" y="80" width="70" height="56" rx="6" fill="${C.pl}"/><path d="M202 96 h22 l14 20 v20 h-36z" fill="${C.am}"/><circle cx="152" cy="142" r="12" fill="${C.ink}"/><circle cx="220" cy="142" r="12" fill="${C.ink}"/></g></svg>`,
 date:`<svg viewBox="0 0 240 200" width="100%"><rect x="50" y="30" width="140" height="140" rx="16" fill="#fff" stroke="${C.pl}" stroke-width="8"/><rect x="50" y="30" width="140" height="40" rx="12" fill="${C.pl}"/><text x="120" y="140" font-family="P" font-weight="800" font-size="56" text-anchor="middle" fill="${C.ink}">✓</text><circle class="rg" cx="120" cy="100" r="96" fill="none" stroke="${C.am}" stroke-width="8" stroke-dasharray="604" stroke-dashoffset="604" transform="rotate(-90 120 100)"/></svg>`,
 right:`<svg viewBox="0 0 240 200" width="100%"><rect x="30" y="40" width="180" height="120" rx="14" fill="${C.amL}" stroke="${C.amD}" stroke-width="6"/><text x="120" y="88" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="${C.pl}">SHARE</text><text x="120" y="130" font-family="P" font-weight="800" font-size="34" text-anchor="middle" fill="${C.ink}">सदस्य ✓</text></svg>`};

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पुढच्या एका'),Q('हे समजलं'),Q('पण आधी'),Q('PAAA म्हणजे Permanent'),Q('आता बघूया'),Q('नवीन flat चा नंबर'),Q('आणि एक गोष्ट'),Q('मग DA आणि'),Q('PAAA चा draft'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;END_=END;S.push(END);
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`translateY(60px) scale(${1.03+.03*p})`});
PART({type:'dust',t0:0,t1:END,n:60,life:8,color:'#fff3df'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||62}px/1.25 P;color:${C.ink};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.6)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-am',o={})=>A(Object.assign({t0,t1,x,y,w:1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'card',html:inner,enter:'up',din:.45,sfx:'whoosh',sfxv:.45,z:40,float:.2,exit:'fade',dout:.25},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:.3,exit:'fade',dout:.25},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const swing=(a=4)=>(t,lt)=>({r:Math.sin(lt*2.2)*a*Math.exp(-lt*.35)+Math.sin(lt*.9)*1});
const hud=()=>document.getElementById('hud');
const sealAt=(t0,t1,x,y,w,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:SEAL(o.txt),enter:'stamp',din:.3,sfx:'stamp',sfxv:.7,z:60,float:0,rot:-12,exit:'fade',dout:.2},o));

// zoom-through-window: a lit window frame flies at the camera, its amber glass fills the screen, then clears
function WIN(t){A({parent:hud(),t0:t-.55,t1:t+.5,x:540,y:960,w:360,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<svg viewBox="0 0 360 440" width="100%"><rect x="0" y="0" width="360" height="440" rx="12" fill="${C.pl}"/><rect x="28" y="28" width="304" height="384" rx="6" fill="#ffd394"/><rect x="172" y="28" width="16" height="384" fill="${C.pl}"/><rect x="28" y="206" width="304" height="16" fill="${C.pl}"/></svg>`,
  fn:tt=>{const p=clamp((tt-(t-.55))/1.05);return {s:p<.55?lerp(.35,9,E.inout(p/.55)):9,o:p<.55?1:1-E.out((p-.55)/.45)}}});
 sfx(t-.5,'swoosh',.6);sfx(t,'whoosh',.4)}
// door opens: a full-screen plum door swings open on its left hinge
function DOOR(t){A({parent:hud(),t0:t-.35,t1:t+.75,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.15,exit:'fade',dout:.15,float:0,
  html:`<div style="height:1920px;background:${C.pl};position:relative"><div style="position:absolute;left:90px;right:90px;top:120px;height:760px;border-radius:24px;background:#6d4ba0"></div><div style="position:absolute;left:90px;right:90px;top:960px;height:840px;border-radius:24px;background:#6d4ba0"></div><div style="position:absolute;right:120px;top:930px;width:60px;height:60px;border-radius:50%;background:${C.am}"></div></div>`,
  draw:(tt,lt,oo)=>{oo.el.style.transformOrigin='0% 50%'},fn:tt=>{const p=clamp((tt-t)/.7);return {ry:-100*E.inout(p)}}});
 sfx(t-.3,'thud',.5);sfx(t+.05,'swoosh',.6)}

// ---------- HUD: light logo on a white chip, section chip, amber progress bar ----------
A({parent:hud(),t0:-.2,t1:S[10],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid ${C.line};border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(70,40,110,.14)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'तुमचा flat ?'],[S[4],'PAAA म्हणजे'],[S[5],'PAAA मध्ये काय'],[S[7],'लक्षात ठेवा'],[S[8],'भाग 3'],[S[9],'सही आधी']];
A({parent:hud(),t0:.6,t1:S[10],x:780,y:300,w:400,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:${C.paper};color:${C.ink};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.pl};box-shadow:4px 4px 0 ${C.am}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[10],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(91,59,140,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.am},${C.amD})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[10])*100+'%'}});
for(const s of [S[3],S[5],S[8]])WIN(s);DOOR(S[7]);

// ============ HOOK (0 - S1): DA is for the society. Where is YOUR flat written? ============
{const tFl=Q('मग तुमचा flat'),tM=Q('कितव्या मजल्यावर'),tK=Q('नक्की कुठे');
 TITLE(0,S[1]-.05,440,[[0,`${Pl('DA')} तर society साठी...`],[L(tFl),`मग ${Am('तुमचा flat')} कोणता?`],[L(tK),`हे ${Am('कुठे')} लिहिलेलं?`]],{fs:60,din:.3});
 ICON(.05,S[1]-.05,540,1110,560,towerSVG(),{enter:'rise',din:.6,sfx:'whoosh',float:.15,moves:[{t:L(tFl),dur:1.1,y:1210,s:1.6}],
  draw:(t,lt,oo)=>{const on=t>L(tFl)+.6;oo.el.querySelector('.ring').setAttribute('opacity',on?.6+.4*Math.sin(t*6):0);
   oo.el.querySelectorAll('.fl').forEach(g=>g.style.opacity=t>L(tFl)?lerp(1,.45,clamp((t-L(tFl))/.8)):1)}});
 CARD(.15,L(tFl)+.1,540,1110,620,paperSVG('DA',C.pl)+`<div style="text-align:center;font:700 34px P;color:${C.mut};margin:-10px 0 26px">society ⇄ builder</div>`,{enter:'drop',din:.7,sfx:'thud',sfxd:.4,exit:'up',dout:.45,z:46});
 PILL2(L(tFl)+.7,S[1]-.05,540,1520,'हा माझा flat','p-am',{st:'font-size:40px'});
 PILL2(L(tM),S[1]-.05,850,1010,'कितवा मजला?','p-soft',{w:400,st:'font-size:34px'});
 sfx(L(tK)+.1,'question',.5);
 A({t0:L(tK),t1:S[1]-.05,x:240,y:1010,w:160,cls:'chipw',z:56,enter:'pop',din:.35,float:.4,html:`<div style="font:900 130px/1 P;color:${C.amD}">?</div>`,pulse:1});
}

// ============ PROMISE (S1 - S2): one minute, simple words (window = clock) ============
{const t=S[1];
 TITLE(L(t),S[2]-.05,470,[[L(t),`पुढच्या ${Am('1 मिनिटात')}`]]);
 A({t0:L(t),t1:S[2]-.05,x:540,y:930,w:460,cls:'noshadow',z:45,enter:'pop',din:.4,sfx:'clock',sfxv:.4,float:.2,
   html:`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="128" fill="${C.paper}" stroke="${C.pl}" stroke-width="12"/><rect x="92" y="92" width="116" height="116" rx="8" fill="#ffe2b0" stroke="${C.pl}" stroke-width="8"/><path d="M150 92 v116 M92 150 h116" stroke="${C.pl}" stroke-width="8"/><circle class="ar" cx="150" cy="150" r="104" fill="none" stroke="${C.am}" stroke-width="22" stroke-dasharray="654" stroke-dashoffset="654" transform="rotate(-90 150 150)"/></svg>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.ar').style.strokeDashoffset=654*(1-clamp(lt/2))}});
 PILL2(L(Q('सोप्या भाषेत')),S[2]-.05,540,1330,'सोप्या भाषेत','p-pl');
}

// ============ RESULT (S2 - S3): before you vacate, the right paper in hand ============
{const t=S[2],tG=Q('घर रिकामं'),tK=Q('योग्य कागद');
 TITLE(L(t),S[3]-.05,450,[[L(t),`हे समजलं, तर...`],[L(tG),`${Am('घर रिकामं')} करण्याआधी`],[L(tK),`हातात ${Pl('योग्य कागद')}`]]);
 [[300,1330,0],[520,1340,.18],[410,1180,.36]].forEach(([x,y,d])=>ICON(L(tG)+d,S[3]-.05,x,y,230,boxSVG,{enter:'drop',din:.6,sfx:'thud',sfxd:.35,sfxv:.4,float:0}));
 CARD(L(tK),S[3]-.05,780,900,380,paperSVG('PAAA',C.pl),{enter:'up',rot:6,fn:swing(2)});
 A({t0:L(tK)+.3,t1:S[3]-.05,x:780,y:900,w:520,cls:'noshadow',z:39,enter:'fade',din:.5,float:0,html:`<div style="width:520px;height:620px;border-radius:50%;background:radial-gradient(rgba(255,190,90,.55),rgba(255,190,90,0) 70%)"></div>`,pulse:1});
 sfx(L(tK)+.05,'reveal',.4);
}

// ============ OPEN LOOP 1 (S3 - S4): who, with whom ============
{const t=S[3],tK=Q('कोण कोणाशी');
 TITLE(L(t),S[4]-.05,450,[[L(t),`पण आधी...`],[L(tK),`हा करार ${Am('कोण, कोणाशी')}?`]]);
 [['कोण?',300,0],['कोणाशी?',770,.35]].forEach(([s,x,d])=>A({t0:L(tK)+d,t1:S[4]-.05,x,y:960,w:440,cls:'form',z:44,enter:'flip',din:.5,sfx:'thud',sfxv:.45,float:.4,
   html:`<div class="clip"></div><div style="padding:80px 20px 70px;text-align:center;font:900 76px/1 P;color:${C.pl}">${s}</div>`}));
}

// ============ VALUE 1 (S4 - S5): what PAAA is ============
{const t=S[4],tDA=Q('DA society आणि'),tP=Q('पण PAAA builder'),tPr=Q('प्रत्येक सदस्य'),tV=Q('वेगवेगळा होतो'),tJ=Q('जुन्या flat'),tH=Q('लेखी हमी'),tS=Q('आणि DA सारखाच'),tR=Q('registered असतो');
 // full form
 TITLE(L(t),L(tDA),440,[[L(t),`${Am('PAAA')} म्हणजे`]]);
 ['Permanent','Alternate','Accommodation','Agreement'].forEach((w,i)=>A({t0:L(t)+.35+i*.4,t1:L(tDA),x:540,y:760+i*170,w:900,cls:'chipw',z:46,enter:'left',din:.45,sfx:'click',sfxv:.4,float:.15,
   html:`<div style="display:inline-block;background:${C.paper};border:3px solid ${C.line};border-radius:20px;padding:18px 40px 12px;font:800 64px/1.1 P;color:${C.ink};box-shadow:0 14px 30px rgba(70,40,110,.14)"><span style="color:${C.amD};font-size:84px">${w[0]}</span>${w.slice(1)}</div>`}));
 // DA = society <-> builder (one line)
 TITLE(L(tDA),L(tP),440,[[L(tDA),`${Pl('DA')} = society ⇄ builder`]]);
 ICON(L(tDA),L(tP),250,1000,300,socSVG,{enter:'up'});ICON(L(tDA)+.2,L(tP),830,1000,280,builderSVG,{enter:'up'});
 A({t0:L(tDA)+.4,t1:L(tP),x:540,y:1000,w:360,cls:'noshadow',z:41,enter:'fade',din:.01,float:0,html:`<div class="ln" style="height:22px;border-radius:11px;background:${C.pl};width:0"></div><div style="text-align:center;font:800 44px P;color:${C.pl};margin-top:14px">DA</div>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.ln').style.width=E.out(clamp(lt/.6))*100+'%'}});
 PILL2(L(tDA)+.6,L(tP),540,1330,'एकच करार, सगळ्या society साठी','p-soft',{st:'font-size:36px'});
 // PAAA = builder -> each member (many strings)
 TITLE(L(tP),L(tJ),440,[[L(tP),`${Am('PAAA')} = builder ⇄ ${Am('प्रत्येक सदस्य')}`]],{fs:56});
 ICON(L(tP),L(tJ),540,700,230,builderSVG,{enter:'down'});
 const DX=[200,430,650,880],DY=[1140,1420];let n=0;
 for(const y of DY)for(const x of DX){const d=n*.22;n++;const ts=L(tPr)-.4+d;
  A({t0:ts,t1:L(tJ),x:540,y:960,w:1080,cls:'noshadow',z:38,enter:'fade',din:.01,float:0,html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0"><path d="M540 820 C540 ${(820+y)/2} ${x} ${(820+y)/2-80} ${x} ${y-130}" fill="none" stroke="${C.am}" stroke-width="6" stroke-dasharray="1000" stroke-dashoffset="1000"/></svg><div style="height:1920px"></div>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('path').style.strokeDashoffset=1000*(1-E.out(clamp(lt/.5)))}});
  ICON(ts-.1,L(tJ),x,y,150,doorSVG(String(n<=4?100+n:200+n-4)),{enter:'pop',sfx:n%2?'pop':0,sfxv:.3,float:.25,fn:bump(L(tV)+d*.3,.1)});
  A({t0:L(tV)+d*.3,t1:L(tJ),x:x+50,y:y-90,w:130,cls:'chipw',z:46,enter:'pop',din:.3,float:.3,html:`<span style="display:inline-block;background:${C.am};color:${C.ink};font:800 24px/1 P;padding:10px 14px 8px;border-radius:10px">PAAA</span>`});}
 PILL2(L(tV),L(tJ),540,1640,'प्रत्येकाचा वेगळा करार','p-pl',{st:'font-size:38px'});
 // old key -> new key, written guarantee
 TITLE(L(tJ),L(tS),440,[[L(tJ),`जुन्या flat च्या ${Pl('बदल्यात')}`],[L(tH),`नवीन flat ची ${Am('लेखी हमी')}`]]);
 ICON(L(tJ),L(tS),540,860,420,keySVG('#9a93a8','जुना flat'),{enter:'left',moves:[{t:L(tJ)+.9,dur:.8,y:760,s:.75,o:.45}]});
 ICON(L(tJ)+.6,L(tS),540,1120,460,keySVG(C.amD,'नवीन flat'),{enter:'right',sfx:'reveal',fn:bump(L(tH),.12)});
 CARD(L(tH),L(tS),540,1440,560,`<div style="padding:26px 30px;text-align:center;font:800 46px P;color:${C.pl}">लेखी हमी <span style="color:${C.amD}">✓</span></div>`,{enter:'up'});
 // registered like DA
 TITLE(L(tS),S[5]-.05,440,[[L(tS),`${Pl('DA')} सारखाच...`],[L(tR),`${Am('PAAA')} सुद्धा ${Pl('Registered')}`]]);
 CARD(L(tS),S[5]-.05,300,1000,400,paperSVG('DA',C.pl),{enter:'left',rot:-4});
 CARD(L(tS)+.3,S[5]-.05,780,1000,400,paperSVG('PAAA',C.amD),{enter:'right',rot:4,fn:bump(L(tR)+.3,.06)});
 sealAt(L(tS)+.6,S[5]-.05,390,1170,150,{sfxv:.35});
 sealAt(L(tR)+.1,S[5]-.05,860,1180,230);shake(L(tR)+.4,10);
 PILL2(L(tR)+.4,S[5]-.05,540,1500,'Registration Act, 1908','p-soft',{st:'font-size:34px'});
}

// ============ OPEN LOOP 2 + VALUE 2 (S5 - S7): the PAAA form fills itself ============
{const t=S[5];
 TITLE(L(t),S[7]-.05,420,[[L(t),`तुमच्या ${Am('PAAA')} मध्ये काय हवं?`]],{fs:58});
 const F=[['flat नंबर, मजला',Q('नवीन flat चा नंबर'),'उदा. 402, 4 था मजला','no'],['carpet area',Q('नेमका carpet area'),'उदा. ___ चौ. फूट','area'],['parking',Q('तुमचं parking'),'उदा. P-12','park'],
  ['भाडं + shifting',Q('काम चालू असताना भाडं'),'दर महिना ₹ + खर्च','rent'],['ताबा तारीख',Q('नवीन flat ताब्यात'),'__ / __ / ____','date'],['society मधले हक्क',Q('आणि society मध्ये तुमचे'),'आधीसारखेच ✓','right']];
 A({t0:L(t),t1:S[7]-.05,x:540,y:950,w:900,cls:'form',z:44,enter:'up',din:.5,sfx:'paper',sfxv:.5,float:.15,
  html:`<div class="clip"></div><div style="padding:46px 40px 30px;position:relative"><div class="lab" style="text-align:center;margin-bottom:10px">PAAA · तुमचा करार</div>${F.map((f,i)=>`<div style="display:flex;align-items:flex-end;gap:18px;height:96px;border-bottom:3px dotted #c7b8dc"><div class="fi fi${i}" style="flex:none;width:44px;height:44px;border-radius:10px;border:4px solid ${C.pl};margin-bottom:14px;font:900 30px/40px P;text-align:center;color:${C.ink}"></div><div style="flex:none;font:700 32px/1 P;color:${C.mut};width:330px;white-space:nowrap;padding-bottom:22px">${f[0]}</div><div class="fv fv${i}" style="font:800 34px/1 P;color:${C.ink};padding-bottom:22px;white-space:nowrap"></div></div>`).join('')}</div>`,
  draw:(tt,lt,oo)=>{F.forEach((f,i)=>{const p=clamp((tt-L(f[1]))/.7);const v=oo.el.querySelector('.fv'+i),b=oo.el.querySelector('.fi'+i);
    const ch=[...f[2]],s=ch.slice(0,Math.floor(p*ch.length)).join('')+(p>0&&p<1&&Math.sin(tt*20)>0?'|':'');if(v.textContent!==s)v.textContent=s;
    const on=p>=1;if(b.dataset.on!==String(on)){b.dataset.on=on;b.style.background=on?C.am:'transparent';b.textContent=on?'✓':''}})}});
 F.forEach((f,i)=>{const t0=L(f[1]),t1=i<5?L(F[i+1][1]):S[7]-.05;sfx(t0+.1,'click',.35);
  ICON(t0,t1,540,1540,320,ICONS[f[3]],{enter:'pop',float:.3,exit:'pop',dout:.2,
   draw:(tt,lt,oo)=>{const q=E.out(clamp(lt/.9));const g=s=>oo.el.querySelector(s);
    if(f[3]==='area'){g('.mh').setAttribute('x2',40+160*q);g('.mv').setAttribute('y2',30+130*q)}
    if(f[3]==='park')g('.car').setAttribute('transform',`translate(0 ${-140*(1-q)})`);
    if(f[3]==='rent')g('.tr').setAttribute('transform',`translate(${-60*(1-q)+Math.sin(lt*9)*2} 0)`);
    if(f[3]==='date')g('.rg').style.strokeDashoffset=604*(1-q);
    if(f[3]==='no')g('.ar').setAttribute('transform',`translate(0 ${Math.sin(lt*5)*6})`)}})});
 PILL2(L(Q('आधीसारखेच'))+.3,S[7]-.05,840,1560,'सगळं लेखी','p-pl',{w:300,st:'font-size:34px'});
}

// ============ RULE (S7 - S8): don't vacate before your PAAA is signed + registered ============
{const t=S[7],tSa=Q('सही होऊन'),tRe=Q('registered होईपर्यंत'),tNo=Q('रिकामा करू नका');
 TITLE(L(t),S[8]-.05,430,[[L(t),`एक गोष्ट ${Am('लक्षात ठेवा')}`],[L(tNo),`तोपर्यंत flat ${R_('रिकामा करू नका')}`]],{fs:58});
 ICON(L(t)+.3,S[8]-.05,330,1060,400,doorSVG(),{enter:'zoom',sfx:'whoosh',
  draw:(tt,lt,oo)=>{const lk=oo.el.querySelector('.lk');const d=tt-L(tNo);lk.setAttribute('transform',d>0&&d<.8?`translate(${Math.sin(d*40)*6*(1-d/.8)} 0)`:'')}});
 [[1430,0],[1300,.15]].forEach(([y,d])=>ICON(L(t)+.5+d,S[8]-.05,140+d*300,y,150,boxSVG,{enter:'drop',din:.5,float:0,sfx:0}));
 [['PAAA सही',tSa],['Registered',tRe]].forEach(([s,tt],i)=>A({t0:L(tt),t1:S[8]-.05,x:790,y:860+i*170,w:420,cls:'chipw',z:50,enter:'right',din:.4,sfx:'click',sfxv:.5,float:.15,
   html:`<div style="display:inline-flex;align-items:center;gap:16px;background:${C.paper};border:3px solid ${C.pl};border-radius:18px;padding:16px 24px 12px;font:800 40px/1 P;color:${C.ink}"><span style="display:inline-block;width:44px;height:44px;border-radius:10px;background:${C.am};font:900 32px/44px P;text-align:center">✓</span>${s}</div>`}));
 sealAt(L(tRe)+.35,S[8]-.05,930,1020,150,{sfxv:.5});
 A({t0:L(tNo),t1:S[8]-.05,x:330,y:1380,w:480,cls:'chipw',z:58,enter:'drop',din:.6,sfx:'alert',sfxv:.5,sfxd:.3,float:0,fn:swing(5),
   html:`<div style="display:inline-block;background:${C.red};color:#fff;border-radius:16px;padding:20px 30px 14px;font:800 40px/1.2 P;box-shadow:0 14px 30px rgba(229,72,63,.35)">✋ रिकामा करू नका</div>`});
 PILL2(L(tNo)+.5,S[8]-.05,790,1260,'आधी कागद, मग चावी','p-pl',{w:460,st:'font-size:32px'});shake(L(tNo)+.3,12);
}

// ============ TEASE PART 3 (S8 - S9): DA vs PAAA ============
{const t=S[8],tF=Q('नेमका फरक काय'),tB=Q('पुढच्या भागात');
 TITLE(L(t),S[9]-.05,450,[[L(t),`मग ${Pl('DA')} आणि ${Am('PAAA')}...`],[L(tF),`नेमका ${Am('फरक')} काय?`]]);
 CARD(L(t),S[9]-.05,290,1000,380,paperSVG('DA',C.pl),{enter:'left',rot:-5,fn:swing(2)});
 CARD(L(t)+.25,S[9]-.05,790,1000,380,paperSVG('PAAA',C.amD),{enter:'right',rot:5,fn:swing(2)});
 A({t0:L(tF),t1:S[9]-.05,x:540,y:1000,w:200,cls:'chipw',z:60,enter:'stamp',din:.3,sfx:'impact',sfxv:.5,float:.3,html:`<div style="display:inline-block;width:150px;height:150px;border-radius:50%;background:${C.pl};color:#fff;font:900 64px/150px P;box-shadow:0 14px 30px rgba(91,59,140,.4)">vs</div>`});
 PILL2(L(tB),S[9]-.05,540,1420,'भाग 3 लवकरच →','p-am',{sfx:'reveal'});
}

// ============ CTA (S9 - S10): read the PAAA draft before you sign ============
{const t=S[9],tV=Q('नक्की वाचा');
 TITLE(L(t),S[10]-.05,450,[[L(t),`${Am('PAAA')} चा draft`],[L(tV),`सही आधी ${Pl('नक्की वाचा')}`]]);
 CARD(L(t)+.05,S[10]-.05,540,940,700,`<div style="padding:40px 40px 50px"><div class="lab" style="text-align:center;font-size:24px">PERMANENT ALTERNATE ACCOMMODATION AGREEMENT</div>${[90,76,84,70,88,60].map((w,i)=>`<div class="ln ln${i}" style="height:18px;width:${w}%;background:#ebe3f3;border-radius:8px;margin:22px auto"></div>`).join('')}</div>`,
  {draw:(tt,lt,oo)=>{const k=Math.floor(clamp((lt-.3)/2)*5.999);for(let i=0;i<6;i++)oo.el.querySelector('.ln'+i).style.background=i<=k&&lt>.3?'#ffd59a':'#ebe3f3'}});
 A({t0:L(t)+.2,t1:S[10]-.05,x:810,y:790,w:300,cls:'chipw',z:52,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,float:0,rot:14,html:`<div style="display:inline-block;border:6px solid ${C.red};border-radius:14px;padding:10px 22px 6px;color:${C.red};font:900 50px P">DRAFT</div>`});
 sfx(L(t)+.5,'paper',.4);
}
// ============ OUTRO (S10 - END) ============
{const t=S[10];
 TITLE(L(t),END+1,520,[[L(t),`अशाच ${Am('अपडेटसाठी')}`]],{fs:56});
 A({t0:L(t)+.1,t1:END+1,x:540,y:860,w:560,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.15,
   html:`<div style="background:#fff;border:3px solid ${C.line};border-radius:34px;padding:50px 56px;box-shadow:0 30px 60px rgba(70,40,110,.16)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(t)+.3,END+1,Q('फॉलो'),{y:1200,col:C.pl});
 A({t0:L(t)+.3,t1:END+1,x:540,y:1420,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:rgba(255,252,247,.92);border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:#5d5480">MCS Act कलम 79A, निर्देश 4 जुलै 2019 · Registration Act, 1908<br>माहितीसाठी, कायदेशीर सल्ला नाही.</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
