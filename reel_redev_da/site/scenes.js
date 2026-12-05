const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// DA म्हणजे काय? - "Site sakal" look (look.md). All objects code-drawn; scenes on voice cues (cues.js Q()).
const C={ink:'#1d2433',mut:'#6b7385',or:'#ff7a1a',orL:'#fff0e3',tl:'#0e7c7b',tlL:'#e1f3f2',red:'#e5483f',redL:'#fde8e6',line:'#eadfd2',paper:'#fffdf9'};
const O=s=>`<span style="color:${C.or}">${s}</span>`,T_=s=>`<span style="color:${C.tl}">${s}</span>`,R_=s=>`<span style="color:${C.red}">${s}</span>`;

// ---------- ambient world: sun, clouds, blueprint lines drawing in the sky, far skyline + crane, site fence ----------
const CL=[];{const R=rnd(5);for(let i=0;i<6;i++)CL.push({x:R()*1300-100,y:380+R()*560,s:8+R()*14,w:180+R()*160,ph:R()*9})}
const BPL=[];{const R=rnd(9);for(let i=0;i<9;i++)BPL.push({x:60+R()*960,y:420+R()*1050,len:160+R()*320,v:R()<.4,ph:R()*7})}
const SKY=[];{const R=rnd(3);let x=-20;while(x<1100){const w=70+R()*110;SKY.push({x,w,h:120+R()*260});x+=w+6}}
let END_=80;
function drawAmb(c,t){
  c.save();
  // sun
  const sy=lerp(860,640,clamp(t/END_)),g=c.createRadialGradient(840,sy,0,840,sy,330);g.addColorStop(0,'rgba(255,246,214,.95)');g.addColorStop(.25,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,200,140,0)');
  c.fillStyle=g;c.fillRect(400,sy-340,700,680);c.fillStyle='rgba(255,250,232,.9)';c.beginPath();c.arc(840,sy,70,0,7);c.fill();
  // clouds
  for(const k of CL){const x=((k.x+t*k.s)%1500+1500)%1500-250;c.fillStyle='rgba(255,255,255,.55)';
    for(let j=0;j<4;j++){c.beginPath();c.ellipse(x+j*k.w*.25,k.y-Math.sin(j*1.3)*18,k.w*.28,k.w*.16,0,0,7);c.fill()}}
  // blueprint lines that draw, hold and fade (6 s cycle)
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;
  for(const b of BPL){const p=((t+b.ph)%6)/6;const d=E.out(clamp(p/.3)),a=p<.75?1:1-(p-.75)/.25;c.globalAlpha=.55*a;
    c.beginPath();if(b.v){c.moveTo(b.x,b.y);c.lineTo(b.x,b.y+b.len*d);c.moveTo(b.x-14,b.y);c.lineTo(b.x+14,b.y)}else{c.moveTo(b.x,b.y);c.lineTo(b.x+b.len*d,b.y);c.moveTo(b.x,b.y-14);c.lineTo(b.x,b.y+14)}c.stroke()}
  c.globalAlpha=1;
  // far skyline + tower crane
  c.fillStyle='rgba(214,160,120,.38)';for(const s of SKY)c.fillRect(s.x,1760-s.h,s.w,s.h+10);
  c.strokeStyle='rgba(120,80,55,.35)';c.lineWidth=7;c.beginPath();c.moveTo(150,1760);c.lineTo(150,1150);c.moveTo(70,1170);c.lineTo(640,1170);c.stroke();
  c.lineWidth=2.5;for(let x=150;x<640;x+=40){c.beginPath();c.moveTo(x,1170);c.lineTo(x+20,1190);c.lineTo(x+40,1170);c.stroke()}
  const hx=420+Math.sin(t*.25)*120;c.beginPath();c.moveTo(hx,1172);c.lineTo(hx,1330+Math.sin(t*.6)*20);c.stroke();
  c.fillStyle=Math.sin(t*4)>0?'rgba(229,72,63,.9)':'rgba(229,72,63,.25)';c.beginPath();c.arc(150,1140,9,0,7);c.fill();
  // ground + fence with hazard stripes
  c.fillStyle='#e9b98f';c.fillRect(0,1760,1080,160);
  c.save();c.beginPath();c.rect(0,1742,1080,34);c.clip();for(let x=-60;x<1140;x+=52){c.fillStyle='rgba(255,122,26,.85)';c.beginPath();c.moveTo(x,1776);c.lineTo(x+26,1776);c.lineTo(x+60,1742);c.lineTo(x+34,1742);c.fill()}
  c.restore();c.fillStyle='rgba(29,36,51,.75)';c.fillRect(0,1740,1080,4);c.fillRect(0,1776,1080,4);
  c.restore()}

// ---------- drawn objects ----------
const winRows=(x0,y0,cols,rows,dx,dy,w,h,col)=>{let s='';for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)s+=`<rect x="${x0+k*dx}" y="${y0+r*dy}" width="${w}" height="${h}" rx="3" fill="${typeof col==='function'?col(r,k):col}"/>`;return s};
const buildSVG=`<svg viewBox="0 0 600 900" width="100%" style="overflow:visible">
 <g class="nw"><rect x="170" y="80" width="260" height="800" rx="8" fill="${C.tl}"/><rect x="170" y="80" width="260" height="30" fill="#0a5f5e"/>
  ${winRows(192,130,4,14,58,52,40,32,(r,k)=>(r*3+k)%5===1?'#ffe3a8':'#bfeff0')}</g>
 <g class="bp" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="16 12"><rect x="170" y="80" width="260" height="800"/>${[1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>`<line x1="170" x2="430" y1="${80+i*57}" y2="${80+i*57}" stroke-width="2"/>`).join('')}</g>
 <g class="old"><rect x="140" y="500" width="320" height="380" fill="#e8d9c0" stroke="#8a7660" stroke-width="6"/><rect x="128" y="488" width="344" height="22" fill="#b9a487"/>
  ${winRows(170,535,4,4,72,88,46,52,'#7c8a96')}<rect x="270" y="800" width="60" height="80" fill="#8a7660"/>
  <path d="M190 600 q20 14 10 40" stroke="#c9b394" stroke-width="10" fill="none" opacity=".6"/>
  <g class="ck" fill="none" stroke="#5b3d29" stroke-width="5" stroke-linecap="round"><path d="M300 510 l-18 40 l22 30 l-26 52 l18 40"/><path d="M460 640 l-40 22 l8 30 l-36 24"/><path d="M140 720 l44 10 l-6 34 l40 16"/></g></g>
 <rect x="40" y="878" width="520" height="10" rx="5" fill="#b88a64"/></svg>`;
function BUILD(t0,t1,x,y,w,o={}){ // o.crack, o.down (demolish), o.up (new rises)
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:buildSVG,enter:'rise',din:.5,z:30,float:.15,exit:'fade',dout:.3,sfx:'whoosh_deep',sfxv:.3,
    draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s);
      const ck=q('.ck');ck.style.strokeDasharray=260;ck.style.strokeDashoffset=o.crack?260*(1-E.out(clamp((t-o.crack)/.7))):260;
      const dn=o.down?E.inout(clamp((t-o.down)/.7)):0;q('.old').style.transform=`translateY(${dn*380}px) scaleY(${1-dn*.6})`;q('.old').style.transformOrigin='300px 880px';q('.old').style.opacity=1-dn;
      q('.bp').style.opacity=o.down?clamp((t-o.down+.2)/.4)*(o.up?1-clamp((t-o.up-1.2)/.5)*.7:1):0;
      const up=o.up?E.out(clamp((t-o.up)/1.6)):0;q('.nw').style.clipPath=`inset(${(1-up)*100}% 0 0 0)`;}},o.extra||{}))}
const hallSVG=`<svg viewBox="0 0 300 300" width="100%"><path d="M30 120 L150 40 L270 120 Z" fill="${C.tl}"/><rect x="50" y="120" width="200" height="150" fill="${C.tlL}" stroke="${C.tl}" stroke-width="8"/>
 ${[80,135,190].map(x=>`<rect x="${x}" y="150" width="30" height="60" rx="4" fill="${C.tl}"/>`).join('')}<rect x="125" y="215" width="50" height="55" fill="${C.tl}"/></svg>`;
const builderSVG=`<svg viewBox="0 0 300 300" width="100%"><path d="M60 290 Q60 190 150 190 Q240 190 240 290 Z" fill="#3b4a63"/><path d="M118 192 L150 250 L182 192" fill="${C.or}"/>
 <circle cx="150" cy="130" r="58" fill="#f0c19a"/><path d="M86 120 Q88 50 150 50 Q212 50 214 120 Z" fill="${C.or}"/><rect x="74" y="114" width="152" height="16" rx="8" fill="#e0660f"/><rect x="143" y="52" width="14" height="64" fill="#ffa25c"/></svg>`;
const person=c=>`<svg viewBox="0 0 80 110" width="100%"><circle cx="40" cy="26" r="20" fill="${c}"/><path d="M8 108 Q8 56 40 56 Q72 56 72 108 Z" fill="${c}"/></svg>`;
const keySVG=`<svg viewBox="0 0 240 560" width="100%" style="overflow:visible"><line x1="120" y1="-40" x2="120" y2="150" stroke="${C.ink}" stroke-width="6"/>
 <path d="M90 150 a30 30 0 1 0 60 0 l0 -22 l-60 0 z" fill="none" stroke="#555" stroke-width="10"/>
 <circle cx="120" cy="260" r="72" fill="none" stroke="${C.or}" stroke-width="30"/><rect x="108" y="330" width="24" height="210" rx="6" fill="${C.or}"/><rect x="132" y="470" width="50" height="22" fill="${C.or}"/><rect x="132" y="510" width="36" height="22" fill="${C.or}"/></svg>`;
const doorSVG=`<svg viewBox="0 0 400 600" width="100%"><rect x="20" y="20" width="360" height="580" rx="10" fill="#c9a27e"/><rect x="50" y="50" width="300" height="550" rx="6" fill="${C.tl}"/>
 <rect x="80" y="90" width="240" height="190" rx="8" fill="none" stroke="#0a5f5e" stroke-width="8"/><rect x="80" y="320" width="240" height="230" rx="8" fill="none" stroke="#0a5f5e" stroke-width="8"/>
 <circle cx="310" cy="320" r="16" fill="#ffd27a"/><rect x="130" y="150" width="140" height="70" rx="10" fill="#fffdf9" stroke="${C.ink}" stroke-width="5"/>
 <text x="200" y="198" font-family="P" font-weight="800" font-size="34" text-anchor="middle" fill="${C.ink}">Flat ?</text></svg>`;
const jibSVG=`<svg viewBox="0 0 1200 90" width="100%"><rect x="0" y="10" width="1200" height="12" fill="${C.ink}"/><rect x="0" y="70" width="1200" height="12" fill="${C.ink}"/>
 ${Array.from({length:20},(_,i)=>`<path d="M${i*60} 22 L${i*60+30} 70 L${i*60+60} 22" stroke="${C.ink}" stroke-width="6" fill="none"/>`).join('')}</svg>`;

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पुढच्या एका'),Q('हे समजलं'),Q('पण आधी'),Q('DA म्हणजे Development'),Q('आता सगळ्यात'),Q('एक प्रत्येक'),Q('पण तुमचा'),Q('DA चा draft'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;END_=END;S.push(END);
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`translateY(60px) scale(${1.04+.03*p})`});
PART({type:'dust',t0:0,t1:END,n:80,life:8,color:'#fff6e0'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||62}px/1.25 P;color:${C.ink};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.6)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-or',o={})=>A(Object.assign({t0,t1,x,y,w:1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'card',html:`<div style="padding:${o.pad||'30px 36px'};text-align:${o.align||'left'}">${inner}</div>`,enter:'up',din:.45,sfx:'whoosh',sfxv:.45,z:40,float:.2,exit:'fade',dout:.25},o));
const BOARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'board',html:`<div class="hz"></div><div style="padding:${o.pad||'28px 34px'};text-align:center">${inner}</div>`,enter:'flipx',din:.5,sfx:'thud',sfxv:.5,z:44,float:.2,exit:'fade',dout:.25},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:.3,exit:'fade',dout:.25},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const swing=(a=4)=>(t,lt)=>({r:Math.sin(lt*2.2)*a*Math.exp(-lt*.35)+Math.sin(lt*.9)*1});
const hud=()=>document.getElementById('hud');

// crane swing transition: an orange site panel hung on cables swings across the screen
function CRANE(t){A({parent:hud(),t0:t-.55,t1:t+.6,x:540,y:1000,w:1300,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="position:relative;height:2100px;background:${C.or};background-image:linear-gradient(rgba(255,255,255,.18) 3px,transparent 3px),linear-gradient(90deg,rgba(255,255,255,.18) 3px,transparent 3px);background-size:110px 110px">
   <div style="position:absolute;left:0;right:0;top:0;height:70px;background:repeating-linear-gradient(-45deg,${C.ink} 0 40px,${C.or} 40px 80px)"></div>
   <div style="position:absolute;left:0;right:0;bottom:0;height:70px;background:repeating-linear-gradient(-45deg,${C.ink} 0 40px,${C.or} 40px 80px)"></div>
   <div style="position:absolute;left:30%;top:-900px;width:8px;height:900px;background:${C.ink};transform:rotate(14deg);transform-origin:bottom"></div>
   <div style="position:absolute;left:70%;top:-900px;width:8px;height:900px;background:${C.ink};transform:rotate(-14deg);transform-origin:bottom"></div></div>`,
  fn:tt=>{const p=clamp((tt-(t-.55))/1.15);const e=E.inout(p);return {dx:lerp(-1450,1450,e),r:Math.sin(p*Math.PI*2)*-6}}});
 sfx(t-.5,'swoosh',.7);sfx(t-.05,'whoosh',.45)}
// blueprint unroll: a blue sheet rolls down over the screen, then rolls up
function BPROLL(t){A({parent:hud(),t0:t-.55,t1:t+.55,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:#2b5f9e;background-image:linear-gradient(rgba(255,255,255,.22) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.22) 2px,transparent 2px);background-size:60px 60px;border-bottom:26px solid #1c467a"></div>`,
  draw:(tt,lt,oo)=>{const a=tt<t?E.out(clamp((tt-(t-.55))/.5)):1-E.inout(clamp((tt-t-.05)/.45));oo.el.style.clipPath=tt<t?`inset(0 0 ${(1-a)*100}% 0)`:`inset(${(1-a)*100}% 0 0 0)`}});
 sfx(t-.5,'paper',.7);sfx(t+.05,'swoosh',.5)}

// ---------- HUD: light logo on a white chip, section chip, hazard progress bar ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid ${C.line};border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(120,70,30,.14)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'DA ?'],[S[4],'DA म्हणजे'],[S[5],'7 मुद्दे'],[S[7],'भाग 2: PAAA'],[S[8],'सही आधी']];
A({parent:hud(),t0:.6,t1:S[9],x:780,y:300,w:400,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:${C.paper};color:${C.ink};font:700 30px/1 P;padding:14px 26px 11px;border-radius:12px;border:3px solid ${C.ink};box-shadow:4px 4px 0 ${C.or}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(29,36,51,.15);overflow:hidden"><div class="pr" style="height:100%;background:repeating-linear-gradient(-45deg,${C.or} 0 14px,${C.ink} 14px 28px)"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});
for(const s of [S[3],S[4],S[5],S[7]])CRANE(s);BPROLL(S[6]);

// ============ HOOK (0 - S1): everyone says DA, DA ... what is it? ============
{const tDA=Q('DA DA'),tWhat=Q('पण DA म्हणजे'),tTya=Q('आणि त्यात');
 TITLE(0,S[1]-.05,450,[[0,`Redevelopment मध्ये...`],[L(tDA),`सगळे म्हणतात ${O('DA, DA')}`],[L(tWhat),`पण ${O('DA')} म्हणजे काय?`]],{fs:60,din:.3});
 BUILD(.05,S[1]-.05,540,1130,560,{crack:1.2});
 [[330,800,0],[760,880,.35],[420,1080,.7],[700,1180,1.0]].forEach(([x,y,d],i)=>A({t0:L(tDA)+d-.6,t1:L(tWhat),x,y,w:220,cls:'chipw',z:48,enter:'pop',din:.35,sfx:'pop',sfxv:.45,float:.6,exit:'pop',dout:.2,
   html:`<div style="display:inline-block;background:#fff;border:3px solid ${C.ink};border-radius:30px 30px 30px 6px;padding:16px 26px 12px;font:800 46px/1 P;color:${C.or};box-shadow:0 10px 20px rgba(0,0,0,.12)">DA?</div>`}));
 BOARD(L(tWhat)+.05,S[1]-.05,540,860,640,`<div style="font:900 150px/1.05 P;color:${C.ink}">DA = <span class="qm" style="color:${C.or};display:inline-block">?</span></div>`,
   {enter:'drop',din:.7,sfx:'thud',sfxd:.4,fn:swing(3),draw:(t,lt,oo)=>{oo.el.querySelector('.qm').style.transform=`scale(${1+Math.max(0,Math.sin(lt*5))*.15})`}});
 sfx(L(tWhat)+.1,'question',.5);
 PILL2(L(tTya),S[1]-.05,540,1420,'तुमच्यासाठी काय लिहिलेलं हवं?','p-tl',{st:'font-size:40px'});
}

// ============ PROMISE (S1 - S2): one minute, simple words ============
{const t=S[1];
 TITLE(L(t),S[2]-.05,470,[[L(t),`पुढच्या ${O('1 मिनिटात')}`]]);
 A({t0:L(t),t1:S[2]-.05,x:540,y:900,w:440,cls:'noshadow',z:45,enter:'pop',din:.4,sfx:'clock',sfxv:.4,float:.2,
   html:`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="120" fill="${C.paper}" stroke="${C.ink}" stroke-width="12"/><circle class="ar" cx="150" cy="150" r="96" fill="none" stroke="${C.or}" stroke-width="26" stroke-dasharray="603" stroke-dashoffset="603" transform="rotate(-90 150 150)"/><text x="150" y="172" font-family="P" font-weight="800" font-size="64" text-anchor="middle" fill="${C.ink}">60s</text><rect x="135" y="8" width="30" height="24" rx="6" fill="${C.ink}"/></svg>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.ar').style.strokeDashoffset=603*(1-clamp(lt/2.2))}});
 PILL2(L(Q('सोप्या')),S[2]-.05,540,1300,'सोप्या भाषेत','p-tl');
}

// ============ RESULT (S2 - S3): ask the right questions before you sign ============
{const t=S[2],tS=Q('सही करण्याआधी'),tQ=Q('योग्य प्रश्न');
 TITLE(L(t),S[3]-.05,450,[[L(t),`${O('सही')} करण्याआधी...`],[L(tQ),`Builder ला ${T_('योग्य प्रश्न')}`]]);
 CARD(L(t)+.05,S[3]-.05,540,820,820,`<div class="lab">DEVELOPMENT AGREEMENT</div>${[90,70,82].map(w=>`<div style="height:16px;width:${w}%;background:#ece4da;border-radius:8px;margin:18px 0"></div>`).join('')}
   <div style="display:flex;align-items:flex-end;gap:20px;margin-top:30px"><div style="font:700 36px P;color:${C.mut}">सही:</div><div style="flex:1;border-bottom:4px dashed ${C.ink};height:50px"></div></div>`);
 A({t0:L(tS),t1:S[3]-.05,x:420,y:960,w:150,cls:'chipw',z:52,enter:'fade',din:.3,float:0,sfx:'pen',sfxv:.5,html:`<div style="font-size:110px;line-height:1">✒️</div>`,
   fn:(tt,lt)=>{const p=clamp(lt/.9);const stop=tt>L(tQ)-.3;return {dx:stop?120:p*120,dy:stop?-60*clamp((tt-L(tQ)+.3)/.3):Math.sin(lt*14)*6}}});
 [[300,0],[540,.2],[780,.4]].forEach(([x,d])=>A({t0:L(tQ)+d,t1:S[3]-.05,x,y:1300,w:170,cls:'chipw',z:50,enter:'down',din:.45,sfx:'pop',sfxv:.4,float:0,fn:swing(8),
   html:`<div style="display:inline-block;width:140px;height:140px;border-radius:50%;background:${C.or};color:#fff;font:900 96px/140px P;box-shadow:0 12px 24px rgba(255,122,26,.35)">?</div>`}));
}

// ============ OPEN LOOP 1 (S3 - S4): who, with whom, when ============
{const ts=[Q('कोण'),Q('कोणाशी'),Q('कधी करतं')];
 ['कोण?','कोणाशी?','कधी?'].forEach((w,i)=>BOARD(L(ts[i]),S[4]-.05,540,640+i*290,560,`<div style="font:900 80px/1.1 P;color:${i==1?C.tl:C.ink}">${w}</div>`,{pad:'20px 30px',fn:swing(2)}));
}

// ============ VALUE 1 (S4 - S5): what DA is ============
{const t=S[4],tK=Q('हा करार'),tEach=Q('प्रत्येक सदस्याशी'),tY=Q('यानेच'),tDemo=Q('पाडून'),tNew=Q('नवीन बांधायचा'),tSp=Q('Special general'),tMin=Q('किमान'),t51=Q('एक्कावन्न'),tDA=Q('DA होतो'),tReg=Q('तो registered'),tPow=Q('Power of'),tVat=Q('society च्या वतीने'),tPar=Q('परवानग्या');
 // a) DA = society <-> builder, not with each member
 TITLE(L(t),tY-.05,450,[[L(t),`DA = ${O('Development Agreement')}`]],{fs:54});
 ICON(L(tK),tY-.05,270,850,300,hallSVG,{enter:'left'});ICON(L(tK),tY-.05,810,850,300,builderSVG,{enter:'right'});
 TXT(L(tK)+.2,tY-.05,270,1040,`<div style="font:800 40px P;color:${C.tl}">Society</div>`,{sfx:null,w:300});
 TXT(L(tK)+.2,tY-.05,810,1040,`<div style="font:800 40px P;color:${C.or}">Builder</div>`,{sfx:null,w:300});
 ARROW({t0:L(tK)+.3,t1:tY-.05,d:'M430 850 L650 850',color:C.ink,sw:8,dash:'18 14',head:false,z:41});
 PILL2(L(tK)+.4,tY-.05,540,760,'🤝 करार','p-soft',{st:'font-size:36px;padding:14px 26px 10px'});
 A({t0:L(tEach),t1:tY-.05,x:540,y:1300,w:720,cls:'noshadow',z:43,enter:'up',din:.4,sfx:'swoosh',sfxv:.4,float:.1,
   html:`<div style="display:flex;justify-content:center;gap:22px;opacity:.55">${Array.from({length:6},()=>`<div style="width:80px">${person('#8d94a5')}</div>`).join('')}</div>`});
 PILL2(L(tEach)+.3,tY-.05,540,1460,'✕ प्रत्येकाशी वेगळा नाही','p-red',{st:'font-size:38px'});
 // b) right to demolish and rebuild
 TITLE(L(tY),tSp-.05,450,[[L(tY),`Builder ला ${O('हक्क')}`],[L(tDemo),`जुनी इमारत ${R_('पाडून')}`],[L(tNew),`${T_('नवीन')} बांधायचा हक्क`]],{fs:58});
 BUILD(L(tY),tSp-.05,540,1060,600,{crack:L(tY)+.3,down:L(tDemo),up:L(tNew)});
 shake(L(tDemo)+.2,16);sfx(L(tDemo)+.2,'impact',.6);PART({type:'sparks',t0:L(tDemo)+.2,t1:L(tDemo)+.5,n:30,x:540,y:1350,speed:420,color:'#c9a27e',life:1.4});
 sfx(L(tNew),'riser',.35);
 // c) special general body meeting, at least 51% of all members
 TITLE(L(tSp),tReg-.05,450,[[L(tSp),`Special ${T_('General Body')} Meeting`]],{fs:50});
 CARD(L(tSp)+.1,tReg-.05,540,860,860,`<div class="lab" style="text-align:center">एकूण सदस्यांपैकी किमान</div>
   <div class="num vv" style="font-size:170px;line-height:1.1;color:${C.tl};text-align:center">0%</div>
   <div style="position:relative;height:46px;border-radius:23px;background:#efe7dd;overflow:hidden;margin-top:6px"><div class="vb" style="height:100%;width:0;background:${C.tl}"></div></div>
   <div style="position:relative;height:40px"><div style="position:absolute;left:51%;top:0;width:4px;height:36px;background:${C.or}"></div></div>
   <div style="display:flex;justify-content:center;gap:10px;margin-top:4px">${Array.from({length:10},(_,i)=>`<div class="pp pp${i}" style="width:58px">${person('#c7ccd6')}</div>`).join('')}</div>`,
   {draw:(tt,lt,oo)=>{const v=lerp(0,51,E.out(clamp((tt-L(tMin))/(t51+.5-L(tMin)))));oo.el.querySelector('.vv').textContent=Math.round(v)+'%';oo.el.querySelector('.vb').style.width=v+'%';
     for(let i=0;i<10;i++)oo.el.querySelector('.pp'+i).innerHTML=person(i<Math.round(v/10)?C.tl:'#c7ccd6')},fn:bump(t51+.5,.05)});
 sfx(L(tMin),'ticks',.4);
 PILL2(L(tDA),tReg-.05,540,1330,'✓ Builder निवड → DA','p-or');
 // d) registered
 CARD(L(tReg),tPow-.05,540,880,700,`<div class="lab" style="text-align:center">DEVELOPMENT AGREEMENT</div>${[88,72,92,64,80].map(w=>`<div style="height:16px;width:${w}%;background:#ece4da;border-radius:8px;margin:20px auto"></div>`).join('')}`,{pad:'40px 40px 60px'});
 A({t0:L(Q('registered'))+.15,t1:tPow-.05,x:640,y:1010,w:440,cls:'chipw',z:52,enter:'stamp',din:.3,sfx:'stamp',float:0,rot:-12,
   html:`<div style="display:inline-block;border:8px solid ${C.tl};border-radius:18px;padding:16px 26px 10px;color:${C.tl};font:900 52px/1.05 P;background:rgba(225,243,242,.85)">REGISTERED<br><span style="font-size:42px">नोंदणीकृत</span></div>`});
 punch(L(Q('registered'))+.3,.04);
 TITLE(L(tReg),tPow-.05,450,[[L(tReg),`DA ${T_('registered')} असतो`]]);
 // e) power of attorney
 TITLE(L(tPow),S[5]-.05,450,[[L(tPow),`सोबत ${O('Power of Attorney')}`]],{fs:56});
 A({t0:L(tPow),t1:S[5]-.05,x:540,y:900,w:230,cls:'noshadow',z:45,enter:'down',din:.8,sfx:'swoosh',float:0,fn:swing(5),html:keySVG});
 ICON(L(tPow)+.4,S[5]-.05,540,1330,230,builderSVG,{enter:'up'});
 PILL2(L(tVat),S[5]-.05,270,1130,'Society च्या वतीने','p-tl',{w:520,st:'font-size:34px;padding:16px 24px 12px'});
 PILL2(L(tPar),S[5]-.05,810,1130,'परवानग्या ✓','p-or',{w:520,st:'font-size:34px;padding:16px 24px 12px'});
}

// ============ OPEN LOOP 2 (S5 - S6): these 7 points, or be careful ============
{const t=S[5],t7=Q('सात मुद्दे'),tS=Q('सावध');
 TITLE(L(t),S[6]-.05,450,[[L(t),`सगळ्यात ${O('महत्त्वाचं')}`],[L(t7),`DA मध्ये हे ${O('7 मुद्दे')} हवेच`]],{fs:58});
 A({t0:L(t7),t1:S[6]-.05,x:540,y:820,w:980,cls:'noshadow',z:44,enter:'fade',din:.2,float:0,sfx:'pop',sfxv:.4,
   html:`<div style="display:flex;justify-content:center;gap:16px">${[1,2,3,4,5,6,7].map(i=>`<div class="c${i}" style="width:116px;height:116px;border-radius:50%;border:6px dashed ${C.ink};font:800 54px/104px P;text-align:center;color:${C.ink};background:rgba(255,253,249,.7);box-sizing:border-box">${i}</div>`).join('')}</div>`,
   draw:(tt,lt,oo)=>{for(let i=1;i<=7;i++){const p=E.back2(clamp((lt-i*.08)/.35));oo.el.querySelector('.c'+i).style.transform=`scale(${p})`}}});
 BOARD(L(tS),S[6]-.05,540,1180,560,`<div style="font:900 96px/1.1 P;color:${C.red}">⚠ सावध</div>`,{enter:'stamp',din:.35,sfx:'alert',sfxv:.6});
 shake(L(tS)+.3,12);
}

// ============ VALUE 2 (S6 - S7): the 7 points, hanging tags from the crane jib ============
{const T=[Q('एक प्रत्येक'),Q('दोन काम'),Q('तीन corpus'),Q('चार काम'),Q('पाच project'),Q('सहा amenities'),Q('सात उशीर')],tSame=Q('हे सगळ्या');
 const P=[['📐','जास्त carpet area','प्रत्येक flat ला किती'],['🏠','भाडं','काम चालू असताना'],['🐷','Corpus fund','Society साठी'],['📅','मुदत','साधारण 2 वर्ष · खास कारणाने 3'],
  ['🏦','20% Bank guarantee','Project किमतीच्या'],['🌳','Amenities','lift, garden, parking...'],['⏱️','Penalty','उशीर झाला तर']];
 A({t0:S[6]-.1,t1:S[7]-.05,x:540,y:520,w:1200,cls:'noshadow',z:43,enter:'left',din:.5,float:0,html:jibSVG});
 T.forEach((tt,i)=>{const t1=i<6?L(T[i+1])+.05:tSame-.05;
  A({t0:L(tt),t1,x:540,y:920,w:780,cls:'noshadow',z:46,enter:'down',din:.55,sfx:i%2?'swoosh':'whoosh',sfxv:.5,float:0,exit:'right',dout:.3,fn:swing(4),
   html:`<div style="position:relative"><div style="position:absolute;left:50%;top:-250px;width:6px;height:250px;background:${C.ink};margin-left:-3px"></div>
    <div class="board" style="text-align:center"><div class="hz"></div><div style="padding:30px 30px 34px"><div style="display:flex;align-items:center;justify-content:center;gap:24px">
    <div style="width:96px;height:96px;border-radius:50%;background:${C.or};color:#fff;font:900 56px/96px P">${i+1}</div><div style="font-size:120px;line-height:1">${P[i][0]}</div></div>
    <div style="font:900 ${P[i][1].length>14?60:72}px/1.15 P;color:${C.ink};margin-top:14px">${P[i][1]}</div><div style="font:600 38px/1.3 P;color:${C.mut};margin-top:8px">${P[i][2]}</div></div></div></div>`})});
 A({t0:L(T[0]),t1:S[7]-.05,x:540,y:1390,w:980,cls:'noshadow',z:44,enter:'up',din:.4,float:0,
   html:`<div style="display:flex;justify-content:center;gap:14px;background:rgba(255,253,249,.85);border:3px solid ${C.ink};border-radius:24px;padding:18px">${[1,2,3,4,5,6,7].map(i=>`<div class="d${i}" style="width:100px;height:100px;border-radius:50%;font:800 46px/100px P;text-align:center">${i}</div>`).join('')}</div>`,
   draw:(tt,lt,oo)=>{T.forEach((x,i)=>{const d=oo.el.querySelector('.d'+(i+1)),on=tt>=L(x)+.2,cur=on&&(i==6||tt<L(T[i+1]));d.style.background=on?(cur?C.or:C.tl):'#efe7dd';d.style.color=on?'#fff':C.mut;d.textContent=on&&!cur?'✓':i+1;d.style.transform=cur?'scale(1.12)':''})}});
 TITLE(L(T[0]),S[7]-.05,420,[[L(T[0]),`DA मध्ये ${O('हवंच')}`]],{fs:50});
 A({t0:L(tSame),t1:S[7]-.05,x:540,y:920,w:760,cls:'chipw',z:52,enter:'stamp',din:.3,sfx:'stamp',float:0,rot:-6,
   html:`<div style="display:inline-block;border:8px solid ${C.tl};border-radius:20px;padding:24px 34px 16px;color:${C.tl};font:900 70px/1.1 P;background:rgba(225,243,242,.92)">सर्वांसाठी सारखं</div>`});
 A({t0:L(tSame)+.3,t1:S[7]-.05,x:540,y:1120,w:760,cls:'noshadow',z:50,enter:'up',din:.4,float:.1,sfx:null,
   html:`<div style="display:flex;justify-content:center;gap:18px">${Array.from({length:6},()=>`<div style="width:78px">${person(C.tl)}</div>`).join('')}</div>`});
}

// ============ TEASE PART 2 (S7 - S8): your flat number, floor, parking -> PAAA ============
{const t=S[7],tFl=Q('flat नंबर'),tM=Q('मजला'),tP=Q('parking'),tNo=Q('ते DA मध्ये नसतं'),tPA=Q('PAAA'),tNext=Q('पुढच्या भागात');
 TITLE(L(t),S[8]-.05,450,[[L(t),`पण ${T_('तुमचा')} flat?`],[L(tNo),`${R_('DA मध्ये नसतं')}`],[L(tPA),`ते असतं ${O('PAAA')} मध्ये`]],{fs:60});
 ICON(L(t),S[8]-.05,540,980,380,doorSVG,{enter:'zoom',sfx:'whoosh',fn:bump(L(tPA),.06)});
 PILL2(L(tFl),tPA-.05,250,760,'Flat नंबर','p-soft',{w:420,st:'font-size:36px'});
 PILL2(L(tM),tPA-.05,830,900,'मजला','p-soft',{w:420,st:'font-size:36px'});
 PILL2(L(tP),tPA-.05,250,1180,'🚗 Parking','p-soft',{w:420,st:'font-size:36px'});
 PILL2(L(tPA),S[8]-.05,540,1360,'PAAA','p-or',{st:'font-size:64px;padding:24px 50px 20px',sfx:'reveal'});
 PILL2(L(tNext),S[8]-.05,540,1500,'भाग 2 लवकरच →','p-tl',{st:'font-size:36px'});
}

// ============ CTA (S8 - S9): read the DA draft before you sign ============
{const t=S[8],tV=Q('नक्की वाचा');
 TITLE(L(t),S[9]-.05,450,[[L(t),`${O('DA')} चा draft`],[L(tV),`सही आधी ${T_('नक्की वाचा')}`]]);
 CARD(L(t)+.05,S[9]-.05,540,920,760,`<div class="lab" style="text-align:center">DEVELOPMENT AGREEMENT</div>${[90,76,84,70,88,60].map((w,i)=>`<div class="ln ln${i}" style="height:18px;width:${w}%;background:#ece4da;border-radius:8px;margin:22px auto"></div>`).join('')}`,
  {pad:'40px 40px 50px',draw:(tt,lt,oo)=>{const k=Math.floor(clamp((lt-.3)/2.2)*5.999);for(let i=0;i<6;i++)oo.el.querySelector('.ln'+i).style.background=i<=k&&lt>.3?'#ffd9b8':'#ece4da'}});
 A({t0:L(t)+.2,t1:S[9]-.05,x:820,y:780,w:300,cls:'chipw',z:52,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,float:0,rot:14,html:`<div style="display:inline-block;border:6px solid ${C.red};border-radius:14px;padding:10px 22px 6px;color:${C.red};font:900 50px P">DRAFT</div>`});
 sfx(L(t)+.5,'paper',.4);
}
// ============ OUTRO (S9 - END) ============
{const t=S[9];
 TITLE(L(t),END+1,520,[[L(t),`अशाच ${O('अपडेटसाठी')}`]],{fs:56});
 A({t0:L(t)+.1,t1:END+1,x:540,y:860,w:560,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.15,
   html:`<div style="background:#fff;border:3px solid ${C.line};border-radius:34px;padding:50px 56px;box-shadow:0 30px 60px rgba(120,70,30,.16)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(t)+.3,END+1,Q('फॉलो'),{y:1200,col:C.or});
 A({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1420,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:rgba(255,253,249,.9);border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:#5d6480">MCS Act कलम 79A, निर्देश 4 जुलै 2019<br>माहितीसाठी, कायदेशीर सल्ला नाही.</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
