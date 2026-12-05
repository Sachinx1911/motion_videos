const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - Repo rate वाढला: EMI चालू असलेल्यांना आणि घर घेणाऱ्यांना काय फरक? (RBI MPC 4 Dec 2026, +0.50% to 6%; example loan ₹50 L / 20 yr 8% -> 8.5%)
// "Safed ledger" look (look.md): white fintech ledger, dot grid, a living rate line in the back, code-drawn objects on soft white cards.
// Indigo = bank / facts, mint = savings / right choice, coral only for "जास्त" and "कमी loan". Q('phrase') = voice time of that script phrase.
const C={ink:'#151a33',mut:'#7a8099',ind:'#3340c4',indL:'#e9ebfb',mint:'#0fa974',mintL:'#e3f6ee',cor:'#ef4b45',corL:'#fde9e8',line:'#e6e9f2'};
const fIN=n=>Math.round(n).toLocaleString('en-IN');

// ---------- ambient: rate line drawing in the back + light ₹ / % glyphs rising ----------
const GLY=[];{const R=rnd(21);for(let i=0;i<22;i++)GLY.push({x:R()*1080,y:R()*1920,s:20+R()*30,f:44+R()*60,ph:R()*9,g:['₹','%','₹','↑','%'][Math.floor(R()*5)]})}
let HIKE=[];
function rateY(x,t){const u=x+t*70;let y=1690-Math.sin(u*.004)*40-Math.sin(u*.011+1)*18;for(const h of HIKE){y-=70*E.out(clamp((t-h)/.8))}return y}
function drawAmb(c,t){
  c.save();c.font='700 60px P';c.textAlign='center';
  for(const g of GLY){const y=((g.y-t*g.s)%2050+2050)%2050-60;c.globalAlpha=.07+.03*Math.sin(t+g.ph);c.fillStyle=C.ind;c.font=`700 ${g.f}px P`;c.fillText(g.g,g.x+Math.sin(t*.4+g.ph)*20,y)}
  c.globalAlpha=1;const L=clamp(t/2.5);c.beginPath();for(let x=-20;x<=1100*L;x+=20){const y=rateY(x,t);x<0?c.moveTo(x,y):c.lineTo(x,y)}
  c.strokeStyle='rgba(51,64,196,.13)';c.lineWidth=7;c.lineJoin='round';c.stroke();
  c.lineTo(1100*L,1960);c.lineTo(-20,1960);c.closePath();const gr=c.createLinearGradient(0,1500,0,1920);gr.addColorStop(0,'rgba(51,64,196,.07)');gr.addColorStop(1,'rgba(51,64,196,0)');c.fillStyle=gr;c.fill();
  const hx=1100*L-4;if(L>0){c.fillStyle='rgba(51,64,196,.25)';c.beginPath();c.arc(hx,rateY(hx,t),10+3*Math.sin(t*5),0,7);c.fill()}
  c.restore()}

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पुढच्या एका'),Q('एक योग्य'),Q('पण आधी'),Q('चार डिसेंबरला'),Q('घर घेणार',Q('चार डिसेंबरला')),Q('चाळीस हजार'),Q('आता trick'),Q('तुमचं loan statement'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;S.push(END);
HIKE=[Q('वाढवला'),Q('अर्धा टक्का')];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`translateY(110px) scale(${1.05+.025*p})`});

// ---------- helpers ----------
const I=s=>`<span style="color:${C.ind}">${s}</span>`,M=s=>`<span style="color:${C.mint}">${s}</span>`,R_=s=>`<span style="color:${C.cor}">${s}</span>`;
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||62}px/1.2 P;color:${C.ink};white-space:nowrap">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1000,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-ind',o={})=>A(Object.assign({t0,t1,x,y,w:1000,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'card',html:`<div style="padding:${o.pad||'30px 36px'};text-align:${o.align||'left'}">${inner}</div>`,enter:'up',din:.45,sfx:'whoosh',sfxv:.45,z:40,float:.2,exit:'fade',dout:.25},o));
const CNT=(t0,t1,x,y,c0,c1,from,to,fmt,o={})=>A(Object.assign({t0,t1,x,y,w:1000,cls:'chipw',html:'',enter:'pop',din:.4,z:56,float:0,exit:'fade',dout:.2,count:{t0:c0,t1:c1,from,to,fmt},sfx:'coin',sfxv:.5},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};

// grid flip transition: white tiles flip in row by row, then flip away
function GFLIP(t){const cols=6,rows=10;for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const d=(r*.6+k*.4)*.03;
  A({parent:document.getElementById('hud'),t0:t-.5,t1:t+.62,x:90+k*180,y:96+r*192,w:182,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
    html:`<div style="height:194px;background:${(r+k)%2?'#fff':'#f0f2fc'};border:1.5px solid #dfe3f3;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:800 54px P;color:rgba(51,64,196,.12)">${(r*cols+k)%7===3?'₹':(r*cols+k)%7===5?'%':''}</div>`,
    fn:tt=>{const a=tt<t?E.out(clamp((tt-(t-.5+d))/.3)):1-E.inout(clamp((tt-(t+.04+d))/.3));return {ry:(1-a)*90,o:a>.01?1:0}}})}
  sfx(t-.45,'swoosh',.7);sfx(t+.05,'whoosh',.4)}

// ---------- drawn objects ----------
const gaugeSVG=`<svg viewBox="0 0 300 235" width="100%"><path d="M30 160 A120 120 0 0 1 270 160" fill="none" stroke="${C.line}" stroke-width="26" stroke-linecap="round"/>
 <path class="gn" d="M30 160 A120 120 0 0 1 270 160" fill="none" stroke="${C.mint}" stroke-width="26" stroke-linecap="round" stroke-dasharray="0 400"/>
 <path class="ga" d="M30 160 A120 120 0 0 1 270 160" fill="none" stroke="${C.cor}" stroke-width="26" stroke-linecap="round" stroke-dasharray="0 400"/>
 <g class="old" opacity="0"><circle cx="150" cy="40" r="22" fill="none" stroke="${C.cor}" stroke-width="5"/><line x1="150" y1="14" x2="150" y2="66" stroke="${C.cor}" stroke-width="7" stroke-linecap="round"/></g>
 <g class="nd" style="transform-origin:150px 160px"><path d="M146 160 L150 58 L154 160 Z" fill="${C.ink}"/></g><circle cx="150" cy="160" r="16" fill="${C.ink}"/><circle cx="150" cy="160" r="6" fill="#fff"/>
 <text class="gt" x="150" y="222" text-anchor="middle" font-family="P" font-weight="800" font-size="34" fill="${C.ink}"></text></svg>`;
// EMI gauge (user note 1): first the old EMI (green arc + amount), then the arc grows ahead to the new EMI; a dashed tick keeps the old spot
function GAUGE(t0,t1,x,y,w,ks,o={}){return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:gaugeSVG,enter:'pop',din:.4,z:46,float:0,exit:'fade',dout:.2,
  draw:(t,lt,oo)=>{const v=KF(t,ks);const j=Math.sin(t*23)*.4*clamp(v);oo.el.querySelector('.nd').style.transform=`rotate(${-90+v*180+j}deg)`;oo.el.querySelector('.ga').setAttribute('stroke-dasharray',`${377*Math.min(v,o.vOld)} 400`);oo.el.querySelector('.gn').setAttribute('stroke-dasharray',`${377*v} 400`);
    const up=o.tUp&&t>=o.tUp;const g=oo.el.querySelector('.gt');g.innerHTML=up?`<tspan fill='${C.cor}'>${o.txt[0]}</tspan><tspan fill='${C.ink}'> → </tspan><tspan fill='${C.mint}'>${o.txt[1]}</tspan>`:`<tspan fill='${C.cor}'>आधी ${o.txt[0]}</tspan>`;g.setAttribute('font-size',up?27:34);
    const od=oo.el.querySelector('.old');od.setAttribute('opacity',up?(Math.floor((t-o.tUp)*3)%2?0.25:1):0);od.setAttribute('transform',`rotate(${-90+o.vOld*180} 150 160)`)}},o))}
const bankSVG=`<svg viewBox="0 0 520 430" width="100%"><path d="M30 140 L260 30 L490 140 Z" fill="#fff" stroke="${C.ind}" stroke-width="10" stroke-linejoin="round"/>
 <circle cx="260" cy="100" r="28" fill="${C.indL}"/><text x="260" y="114" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="${C.ind}">₹</text>
 <rect x="40" y="140" width="440" height="34" rx="6" fill="${C.ind}"/><text x="260" y="166" text-anchor="middle" font-family="P" font-weight="800" font-size="24" letter-spacing="10" fill="#fff">BANK</text>
 ${[0,1,2,3].map(i=>`<rect x="${78+i*104-(i>1?0:0)}" y="190" width="40" height="170" rx="6" fill="${C.indL}" stroke="${C.ind}" stroke-width="6"/>`).join('')}
 <rect class="door" x="215" y="250" width="90" height="110" rx="10" fill="${C.ind}"/>
 <rect x="20" y="364" width="480" height="26" rx="6" fill="${C.ind}"/><rect x="0" y="394" width="520" height="26" rx="6" fill="#c7ccef"/></svg>`;
const fileSVG=(mark,col)=>`<svg viewBox="0 0 220 180" width="100%"><path d="M10 30 Q10 16 24 16 H84 L102 34 H196 Q210 34 210 48 V160 Q210 172 196 172 H24 Q10 172 10 160 Z" fill="#ffd98a" stroke="#d9a63b" stroke-width="6"/>
 <rect x="10" y="56" width="200" height="116" rx="12" fill="#ffe7b0" stroke="#d9a63b" stroke-width="6"/><text x="110" y="148" text-anchor="middle" font-family="P" font-weight="900" font-size="88" fill="${col}">${mark}</text></svg>`;
const lockSVG=`<svg viewBox="0 0 260 320" width="100%"><g class="sh"><path d="M60 150 V95 A70 70 0 0 1 200 95 V150" fill="none" stroke="#9aa1bf" stroke-width="30" stroke-linecap="round"/></g>
 <rect x="20" y="140" width="220" height="170" rx="34" fill="${C.ind}"/><rect x="20" y="140" width="220" height="40" rx="20" fill="rgba(255,255,255,.12)"/>
 <circle class="kh" cx="130" cy="210" r="24" fill="#ffd66b"/><rect x="120" y="215" width="20" height="50" rx="8" fill="#ffd66b"/></svg>`;
function LOCK(t0,t1,x,y,w,tOpen,o={}){return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:lockSVG,enter:'drop',din:.7,sfx:'thud',sfxv:.5,sfxd:.35,z:46,float:.3,exit:'fade',dout:.25,
  fn:(t,lt)=>({r:tOpen&&t>tOpen?0:Math.sin(lt*9)*2.5*(Math.sin(lt*1.3)>.4?1:0)}),
  draw:(t,lt,oo)=>{const p=tOpen?E.back(clamp((t-tOpen)/.5)):0;oo.el.querySelector('.sh').setAttribute('transform',`translate(${p*-0} ${-46*p}) rotate(${-28*p} 200 150)`);
    oo.el.querySelector('.kh').style.opacity=.6+.4*Math.sin(t*6)}},o))}
const watchSVG=`<svg viewBox="0 0 320 360" width="100%"><rect x="135" y="8" width="50" height="34" rx="8" fill="${C.ind}"/><rect x="150" y="38" width="20" height="24" fill="${C.ind}"/>
 <circle cx="160" cy="200" r="140" fill="#fff" stroke="${C.line}" stroke-width="22"/><circle class="rg" cx="160" cy="200" r="140" fill="none" stroke="${C.ind}" stroke-width="22" stroke-linecap="round" stroke-dasharray="880" stroke-dashoffset="880" transform="rotate(-90 160 200)"/>
 <g class="hd" style="transform-origin:160px 200px"><rect x="156" y="88" width="8" height="118" rx="4" fill="${C.cor}"/></g><circle cx="160" cy="200" r="12" fill="${C.ink}"/>
 <text class="tx" x="160" y="275" text-anchor="middle" font-family="P" font-weight="800" font-size="46" fill="${C.ink}">60s</text></svg>`;
function WATCH(t0,t1,x,y,w,o={}){return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:watchSVG,enter:'pop',din:.45,sfx:'ticks',sfxv:.4,z:46,float:.2,exit:'fade',dout:.25,
  draw:(t,lt,oo)=>{const p=clamp(lt/(t1-t0-.2));oo.el.querySelector('.rg').setAttribute('stroke-dashoffset',880*(1-p));oo.el.querySelector('.hd').style.transform=`rotate(${p*360}deg)`;
    oo.el.querySelector('.tx').textContent=Math.max(0,Math.ceil(60*(1-p)))+'s'}},o))}
// horizontal bar with a moving end (w in px from KF), optional cut piece
function BAR(t0,t1,x,y,w,ks,col,o={}){return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',enter:'fade',din:.3,z:47,float:0,exit:'fade',dout:.2,
  html:`<div style="position:relative;height:${o.h||56}px;border-radius:999px;background:${o.bg||'#eef0f7'};overflow:hidden"><div class="f" style="position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:${col}"></div><div class="x" style="position:absolute;top:0;bottom:0;border-radius:0 999px 999px 0;background:${o.xcol||C.cor}"></div></div>`,
  draw:(t,lt,oo)=>{const v=KF(t,ks);oo.el.querySelector('.f').style.width=(v*100)+'%';const xs=o.xks?KF(t,o.xks):0;const xe=oo.el.querySelector('.x');
    xe.style.left=(v*100-2)+'%';xe.style.width=(xs*100+(xs>0?2:0))+'%';xe.style.opacity=xs>0?1:0}},o))}

// ---------- HUD: light logo top-left on a white chip, section chip, progress line ----------
A({parent:document.getElementById('hud'),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e3e6f0;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(40,52,110,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'Repo rate'],[S[4],'EMI चालू'],[S[5],'Trick 🔒'],[S[6],'घर घेणार'],[S[7],'Trick'],[S[8],'आजच करा']];
A({parent:document.getElementById('hud'),t0:.6,t1:S[9],x:760,y:300,w:380,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:${C.indL};color:${C.ind};font:700 30px/1 P;padding:14px 26px 11px;border-radius:999px;border:2px solid #d5daf5">${s}</span>`])});
A({parent:document.getElementById('hud'),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:8px;border-radius:9px;background:#e3e6f0;overflow:hidden"><div class="pr" style="height:100%;background:linear-gradient(90deg,${C.ind},${C.mint})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});
for(const s of [S[3],S[4],S[6],S[8]])GFLIP(s);

// ============ HOOK (0 - S1): RBI raised the repo rate -> EMI +₹1,500 / loan ₹1.7 L less ============
{const tE=Q('तुमचा home loan'),tB=Q('आणि घर घेणार'),tUp=Q('वाढवला');
 TITLE(0,tE-.1,470,[[0,`RBI ने ${I('repo rate')}`],[L(tUp),`RBI ने ${I('repo rate')} ${R_('वाढवला ↑')}`]],{fs:66,din:.3});
 CARD(.1,tE-.05,540,860,780,`<div class="lab">Repo rate</div><div class="num" style="font-size:150px;line-height:1.1;color:${C.ind}"><span class="rv">5.5%</span></div><div style="font:600 30px P;color:${C.mut}">RBI · 4 Dec 2026</div>`,
  {align:'center',enter:'zoom',din:.4,sfx:'whoosh_deep',draw:(t,lt,oo)=>{const v=lerp(5.5,6,E.out(clamp((t-L(tUp))/.6)));oo.el.querySelector('.rv').textContent=v.toFixed(1)+'%';oo.el.querySelector('.rv').style.color=t>L(tUp)?C.cor:C.ind},fn:bump(L(tUp),.06)});
 PILL2(L(tUp)+.1,tE-.05,540,1170,'+0.50% ↑','p-coral',{sfx:'alert',sfxv:.5});punch(L(tUp),.05);
 // two groups
 CARD(L(tE),S[1]-.05,540,720,840,`<div style="display:flex;align-items:center;gap:26px"><div style="width:300px;flex:none" class="gs"></div><div><div class="lab">EMI चालू</div>
   <div class="num up15" style="font-size:72px;line-height:1.15;color:${C.cor}">+₹1,500</div><div style="font:600 32px P;color:${C.mut}">दर महिन्याला*</div></div></div>`,{sfx:'whoosh',draw:(t,lt,oo)=>{const p=E.back(clamp((t-L(Q('पंधराशे')))/.4));const e=oo.el.querySelector('.up15');e.style.opacity=clamp(p);e.style.transform=`scale(${.6+.4*p})`;e.style.transformOrigin='0 50%'}});
 {const tP=Q('पंधराशे');GAUGE(L(tE)+.1,S[1]-.05,265,722,265,[[L(tE)+.1,0],[L(tE)+.8,.5],[L(tP),.5],[tP+.7,.72]],{z:60,tUp:L(tP),vOld:.5,txt:['₹41,822','₹43,391']});sfx(L(tP),'swoosh',.4)}
 CARD(L(tB),S[1]-.05,540,1150,840,`<div class="lab">घर घेणार</div><div style="font:700 36px P;color:${C.ink};margin:6px 0 16px">मिळणारं loan</div><div style="height:66px"></div>
   <div style="display:flex;justify-content:space-between;font:700 30px P;color:${C.mut}"><span>₹47.8 L</span><span style="color:${C.cor}">−₹1.7 लाख</span></div>`);
 BAR(L(tB)+.2,S[1]-.05,540,1180,768,[[L(tB)+.2,0],[L(tB)+.8,1],[Q('पावणे दोन'),1],[Q('पावणे दोन')+.7,.78]],C.ind,{xks:[[Q('पावणे दोन'),0],[Q('पावणे दोन')+.7,.22]],h:60});
 sfx(Q('पावणे दोन'),'swoosh',.5);
 A({t0:L(tB)+.3,t1:S[1]-.05,x:540,y:1330,w:900,cls:'chipw',z:50,enter:'fade',din:.3,float:0,exit:'fade',dout:.2,html:`<div style="font:600 24px P;color:${C.mut}">* उदाहरण: ₹50 लाख, 20 वर्ष, 8% → 8.5%</div>`});
}

// ============ PROMISE (S1 - S2): one minute, what both should do ============
{const t=S[1];
 TITLE(L(t),S[2]-.05,470,[[L(t),`पुढच्या ${I('1 मिनिटात')}`]]);
 WATCH(L(t)+.1,S[2]-.05,540,860,420);
 PILL2(L(Q('दोघांनी'))-.05,S[2]-.05,330,1210,'EMI चालू ✓','p-soft',{w:400});
 PILL2(L(Q('दोघांनी'))+.15,S[2]-.05,750,1210,'घर घेणार ✓','p-soft',{w:400});
 TITLE(L(Q('काय करायचं')),S[2]-.05,1360,[[0,`दोघांनी ${M('काय करायचं')}`]],{fs:54});
}

// ============ RESULT (S2 - S3): one right decision -> ₹7 lakh saved ============
{const t=S[2],tS=Q('सात लाख');
 TITLE(L(t),S[3],470,[[L(t),`एक ${M('योग्य निर्णय')}`]]);
 CARD(L(t)+.15,S[3],540,600,520,`<div style="font:700 38px P;color:${C.ink};text-align:center">एकाच loan वर</div>`,{align:'center',pad:'22px 20px'});
 CNT(L(tS)-.2,S[3],540,900,L(tS),tS+1,0,700000,v=>`<div class="num" style="font-size:150px;line-height:1;color:${C.mint}">₹${fIN(v)}</div>`);
 PILL2(L(Q('वाचू')),S[3],540,1110,'वाचू शकतात ✓','p-mint',{sfx:'chime',sfxv:.45});
 PART({type:'sparks',t0:tS+.9,t1:tS+1.2,n:40,seed:3,x:540,y:900,color:C.mint,speed:600,life:1.4});
}

// ============ OPEN LOOP 1 (S3 - S4): what the bank does without asking ============
{const t=S[3],tN=Q('न विचारता');
 TITLE(L(t)+.1,S[4],470,[[L(t),`पण आधी...`],[L(Q('तुमची bank')),`तुमची ${I('bank')}`],[L(tN),`${R_('न विचारता')} करते...`]]);
 A({t0:L(t)+.15,t1:S[4],x:540,y:930,w:560,cls:'noshadow',html:bankSVG,enter:'rise',din:.6,sfx:'whoosh_deep',sfxv:.4,z:44,float:.15,exit:'fade',dout:.2});
 A({t0:L(tN),t1:S[4],x:540,y:1010,w:200,cls:'noshadow',html:fileSVG('?',C.cor),enter:'fade',din:.2,z:48,float:0,exit:'fade',dout:.2,sfx:'paper',sfxv:.5,
   fn:(tt,lt)=>{const p=E.back(clamp(lt/.7));return {dy:p*330,dx:p*200,r:p*12+Math.sin(lt*7)*2*p,s:.6+.5*p}}});
}

// ============ VALUE 1 (S4 - S5): EMI चालू ============
{const t=S[4],tA=Q('अर्धा टक्का'),tSm=Q('समजा'),tBk=Q('Bank सहसा'),t26=Q('सव्वीस'),tJ=Q('त्यात तुम्ही'),tE=Q('पण EMI'),tF=Q('फक्त पावणे'),tM=Q('म्हणून bank'),tSw=Q('आणि loan जुन्या');
 // 4 Dec, repo 5.5 -> 6
 CARD(L(t),tSm-.05,540,520,420,`<div style="text-align:center"><div style="background:${C.cor};color:#fff;font:700 30px/1 P;padding:14px 0 10px;margin:-30px -36px 16px">DEC 2026</div><div class="num" style="font-size:120px;line-height:1;color:${C.ink}">4</div></div>`,{enter:'drop',din:.7,sfx:'thud',sfxd:.35});
 CNT(L(tA),tSm-.05,540,860,tA,tA+.8,550,600,v=>`<div style="font:600 40px P;color:${C.mut}">Repo rate</div><div class="num" style="font-size:130px;line-height:1.1;color:${C.ind}">${(v/100).toFixed(1)}%</div>`,{sfx:'pop'});
 PILL2(L(Q('सहा टक्के')),tSm-.05,540,1110,'+0.50% · आता 6%','p-coral');
 // the example loan
 CARD(L(tSm),tSw-.05,540,520,840,`<div style="display:flex;justify-content:space-between;align-items:center"><div><div class="lab">उदाहरण loan</div><div class="num" style="font-size:64px;line-height:1.15">₹50 लाख · 20 वर्ष</div></div>
   <div style="text-align:right"><div class="lab">व्याज</div><div class="num rt" style="font-size:64px;line-height:1.15;color:${C.ind}">8%</div></div></div>`,
  {draw:(tt,lt,oo)=>{const on=tt>=L(Q('साडे आठ'));const e=oo.el.querySelector('.rt');e.textContent=on?'8.5%':'8%';e.style.color=on?C.cor:C.ind},fn:bump(L(Q('साडे आठ')),.05)});
 // path A: same EMI, longer loan
 const grey=tt=>tt>tM?{o:.45,s:.97}:null;
 CARD(L(tBk),tSw-.05,540,850,840,`<div style="display:flex;justify-content:space-between"><div class="lab">① EMI तसाच, loan लांब</div><div class="lab" style="color:${C.cor}">bank ची सवय</div></div>
   <div style="height:80px"></div><div style="display:flex;justify-content:space-between;font:700 30px P;color:${C.mut}"><span>240 महिने</span><span class="a26" style="color:${C.cor}">+26 महिने</span></div>`,
  {fn:grey,draw:(tt,lt,oo)=>{oo.el.querySelector('.a26').style.opacity=tt>L(t26)?1:0}});
 BAR(L(tBk)+.2,tSw-.05,540,843,768,[[L(tBk)+.2,0],[L(tBk)+.8,.82]],C.ind,{xks:[[L(t26),0],[t26+.6,.12]],fn:grey});
 CNT(L(tJ),tSw-.05,540,1040,L(tJ),tJ+1.2,0,1080000,v=>`<div class="num" style="display:inline-block;background:#fff;border:3px solid ${C.cor};border-radius:26px;padding:10px 30px 4px;font-size:64px;color:${C.cor}">+₹${fIN(v)} जास्त</div>`,{fn:grey,sfx:'alert',sfxv:.4});
 // path B: EMI up, same 20 years
 CARD(L(tE),tSw-.05,540,1240,840,`<div style="display:flex;justify-content:space-between"><div class="lab">② EMI वाढवा, 20 वर्ष तेच</div><div class="lab" style="color:${C.mint}">EMI +₹1,570</div></div>
   <div style="height:80px"></div><div style="display:flex;justify-content:space-between;font:700 30px P;color:${C.mut}"><span>240 महिने</span><span style="color:${C.mint}">लांबत नाही</span></div>`,
  {fn:t=>t>tM?{s:1.03}:null});
 BAR(L(tE)+.2,tSw-.05,540,1233,768,[[L(tE)+.2,0],[L(tE)+.8,.82]],C.mint);
 CNT(L(tF),tSw-.05,540,1430,L(tF),tF+1,0,377000,v=>`<div class="num" style="display:inline-block;background:#fff;border:3px solid ${C.mint};border-radius:26px;padding:10px 30px 4px;font-size:64px;color:${C.mint}">+₹${fIN(v)} फक्त</div>`);
 A({t0:L(tM),t1:tSw-.05,x:150,y:1150,w:150,cls:'noshadow',z:62,enter:'stamp',din:.35,sfx:'stamp',sfxv:.6,float:0,exit:'fade',dout:.2,
   html:`<div style="width:150px;height:150px;border-radius:50%;background:${C.mint};color:#fff;font:900 88px/150px P;text-align:center;box-shadow:0 14px 30px rgba(15,169,116,.35)">✓</div>`});
 PILL2(L(tM)+.25,tSw-.05,540,680,'bank ला सांगा: EMI वाढवा','p-ind',{z:64});
 // MCLR -> repo-linked switch
 const tSwitch=Q('switch');
 TITLE(L(tSw),S[5]-.05,470,[[L(tSw),`loan ${R_('जुन्या MCLR')} वर?`]]);
 CARD(L(tSw)+.1,S[5]-.05,540,860,840,`<div style="display:flex;align-items:center;justify-content:space-between;gap:20px">
   <div class="m1" style="font:800 52px P;color:${C.cor}">MCLR</div>
   <div style="position:relative;width:240px;height:120px;border-radius:999px;background:#eef0f7" class="tg"><div class="kn" style="position:absolute;top:10px;left:10px;width:100px;height:100px;border-radius:50%;background:#fff;box-shadow:0 8px 20px rgba(40,52,110,.25)"></div></div>
   <div class="m2" style="font:800 46px/1.1 P;color:${C.mut};text-align:right">Repo-<br>linked</div></div>`,
  {pad:'46px 44px',draw:(tt,lt,oo)=>{const p=E.back(clamp((tt-L(tSwitch))/.5));oo.el.querySelector('.kn').style.left=(10+p*120)+'px';oo.el.querySelector('.tg').style.background=p>.5?C.mint:'#eef0f7';
    oo.el.querySelector('.m2').style.color=p>.5?C.mint:C.mut;oo.el.querySelector('.m1').style.opacity=1-.6*clamp(p)}});
 sfx(L(tSwitch),'click',.8);
 PILL2(L(tSwitch)+.2,S[5]-.05,540,1120,'switch करा ✓','p-mint');
 A({t0:L(tSwitch)+.4,t1:S[5]-.05,x:540,y:1250,w:900,cls:'chipw',z:50,enter:'fade',din:.3,float:0,exit:'fade',dout:.2,html:`<div style="font:600 28px P;color:${C.mut}">(bank थोडी fee घेऊ शकते)</div>`});
}

// ============ OPEN LOOP 2 (S5 - S6): last trick for both ============
{const t=S[5];
 TITLE(L(t),S[6],470,[[L(t),`${I('घर घेणार')} असाल तर...`],[L(Q('शेवटची trick')),`शेवटची ${I('trick')}`]]);
 LOCK(L(Q('शेवटपर्यंत')),S[6],540,880,300,0);
 PILL2(L(Q('दोघांचेही')),S[6],320,1180,'EMI चालू','p-soft',{w:400});
 PILL2(L(Q('दोघांचेही'))+.15,S[6],760,1180,'घर घेणार','p-soft',{w:400});
 PILL2(L(Q('लाखो')),S[6],540,1330,'लाखो वाचतील','p-mint',{sfx:'coin'});
}

// ============ VALUE 2 (S6 - S7): घर घेणार ============
{const t=S[6],t48=Q('आधी अठ्ठेचाळीस'),t46=Q('आता सुमारे'),tBu=Q('म्हणून budget'),tFx=Q('Fixed rate'),tMg=Q('महाग'),tFl=Q('floating होतो');
 CARD(L(t),tFx-.05,540,500,840,`<div style="display:flex;justify-content:space-between;align-items:center"><div class="lab">तुमची EMI क्षमता</div><div class="num" style="font-size:64px;color:${C.ind}">₹40,000<span style="font-size:32px;color:${C.mut}">/महिना</span></div></div>`);
 CARD(L(t48),tFx-.05,540,830,840,`<div style="display:flex;justify-content:space-between"><div class="lab">मिळणारं loan (20 वर्ष)</div><div class="lab rr">8%</div></div><div style="height:84px"></div>
   <div style="display:flex;justify-content:space-between;font:700 28px P;color:${C.mut}"><span>₹40 L</span><span class="vv num" style="font-size:44px;color:${C.ind}">₹47.8 L</span></div>`,
  {draw:(tt,lt,oo)=>{const on=tt>=L(t46);const v=oo.el.querySelector('.vv');v.textContent=on?'₹46.1 L':'₹47.8 L';v.style.color=on?C.cor:C.ind;const r=oo.el.querySelector('.rr');r.textContent=on?'8.5%':'8%';r.style.color=on?C.cor:C.mut},fn:bump(L(t46),.04)});
 BAR(L(t48)+.2,tFx-.05,540,823,768,[[L(t48)+.2,0],[L(t48)+.9,.975],[L(t46),.975],[t46+.7,.76]],C.ind,{xks:[[L(t46),0],[t46+.7,.215]],h:62});
 sfx(L(t46),'swoosh',.5);
 PILL2(t46+.5,tFx-.05,540,1035,'−₹1.7 लाख कमी loan','p-coral');
 CARD(L(tBu),tFx-.05,540,1270,700,`<div style="font:700 44px/1.9 P">${['budget आधी ठरवा','down payment तयार'].map((s,i)=>`<div><span class="ck${i}" style="display:inline-block;width:54px;height:54px;border-radius:14px;border:4px solid ${C.mint};vertical-align:-10px;margin-right:22px;text-align:center;font:900 40px/50px P;color:#fff"></span>${s}</div>`).join('')}</div>`,
  {draw:(tt,lt,oo)=>{[Q('budget'),Q('down')].forEach((tk,i)=>{const e=oo.el.querySelector('.ck'+i);const on=tt>=tk;e.style.background=on?C.mint:'#fff';e.textContent=on?'✓':''})}});
 sfx(Q('budget'),'click',.6);sfx(Q('down'),'click',.6);
 // fixed vs floating
 TITLE(L(tFx),S[7]-.05,470,[[L(tFx),`${I('Fixed')} की ${M('Floating')}?`]]);
 A({t0:L(tFx)+.1,t1:S[7]-.05,x:540,y:900,w:860,cls:'noshadow',z:45,enter:'fade',din:.3,float:0,exit:'fade',dout:.2,
   html:`<svg viewBox="0 0 860 520" width="100%"><path class="tr" d="M40 380 H430 C520 380 520 140 620 140 H820" fill="none" stroke="${C.line}" stroke-width="40" stroke-linecap="round"/>
    <path class="fx" d="M40 380 H430" fill="none" stroke="${C.ind}" stroke-width="40" stroke-linecap="round" stroke-dasharray="390" stroke-dashoffset="390"/>
    <path class="fl" d="M430 380 C520 380 520 140 620 140 H820" fill="none" stroke="${C.mint}" stroke-width="40" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="520"/>
    <text x="200" y="470" text-anchor="middle" font-family="P" font-weight="800" font-size="46" fill="${C.ind}">Fixed</text>
    <text class="flt" x="720" y="90" text-anchor="middle" font-family="P" font-weight="800" font-size="46" fill="${C.mint}" opacity="0">Floating</text>
    <g class="tag" opacity="0"><rect x="120" y="230" width="200" height="84" rx="20" fill="${C.cor}"/><text x="220" y="286" text-anchor="middle" font-family="P" font-weight="800" font-size="40" fill="#fff">महाग</text></g>
    <circle class="dt" r="26" fill="#fff" stroke="${C.ink}" stroke-width="8"/></svg>`,
   draw:(tt,lt,oo)=>{const a=E.inout(clamp((tt-L(tFx)-.1)/1.2)),b=E.inout(clamp((tt-L(tFl)+.4)/1.1));oo.el.querySelector('.fx').setAttribute('stroke-dashoffset',390*(1-a));oo.el.querySelector('.fl').setAttribute('stroke-dashoffset',520*(1-b));
     const tg=E.back(clamp((tt-L(tMg))/.4));oo.el.querySelector('.tag').setAttribute('opacity',clamp(tg));oo.el.querySelector('.tag').setAttribute('transform',`translate(220 272) scale(${tg}) translate(-220 -272)`);
     oo.el.querySelector('.flt').setAttribute('opacity',clamp(b*2-1));const p=b>0?oo.el.querySelector('.fl').getPointAtLength(520*b):{x:40+390*a,y:380};const d=oo.el.querySelector('.dt');d.setAttribute('cx',p.x);d.setAttribute('cy',p.y)}});
 sfx(L(tMg),'pop',.5);sfx(L(tFl),'swoosh',.5);
 PILL2(L(Q('बहुतेक')),S[7]-.05,540,1300,'बहुतेक काही वर्षांनी floating','p-soft');
}

// ============ TRICK (S7 - S8): no prepayment penalty, 1 extra EMI a year ============
{const t=S[7],tD=Q('दंड नाही'),tY=Q('दर वर्षी'),tX=Q('एक जास्त'),t50=Q('पन्नास लाखांचं',t),t3=Q('तीन वर्ष'),t10=Q('दहा लाख');
 LOCK(t-.02,t+1.1,540,880,300,t+.25,{enter:'pop',din:.25,sfx:'click',sfxd:.27,exit:'up',dout:.4});
 PART({type:'sparks',t0:t+.15,t1:t+.4,n:30,seed:9,x:540,y:800,color:'#ffc94a',speed:500,life:1.1});
 TITLE(L(t)+.3,tY-.05,470,[[L(t),`आता ${I('trick')} 🔓`]]);
 CARD(L(Q('Floating home')),tY-.05,540,860,700,`<div style="text-align:center"><div class="lab">Floating home loan</div><div style="font:800 56px/1.3 P;margin-top:8px">Prepayment</div></div>`,{align:'center'});
 A({t0:L(tD),t1:tY-.05,x:540,y:1120,w:620,cls:'chipw',z:60,enter:'stamp',din:.35,sfx:'stamp',sfxv:.6,float:0,exit:'fade',dout:.2,rot:-4,
   html:`<span style="display:inline-block;border:8px solid ${C.mint};color:${C.mint};border-radius:22px;padding:14px 36px 8px;font:900 70px/1.1 P;background:#fff">दंड नाही ✓</span>`});
 // 12 EMI tiles + 1 extra
 TITLE(L(tY),t50-.05,470,[[L(tY),`दर वर्षी ${M('+1 EMI')}`]]);
 A({t0:L(tY),t1:t50-.05,x:540,y:900,w:840,cls:'card',z:45,enter:'up',din:.4,sfx:'whoosh',sfxv:.4,float:.15,exit:'fade',dout:.2,
   html:`<div style="padding:34px 30px"><div class="lab" style="margin-bottom:18px">एका वर्षात</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:14px">${Array.from({length:14},(_,i)=>`<div class="tl tl${i}" style="height:92px;border-radius:16px;background:${i<12?C.indL:'transparent'};border:3px solid ${i<12?'#cdd2f4':'transparent'};font:700 26px/86px P;text-align:center;color:${C.ind}">${i<12?'EMI':''}</div>`).join('')}</div></div>`,
   draw:(tt,lt,oo)=>{for(let i=0;i<12;i++){const e=oo.el.querySelector('.tl'+i);const p=E.back(clamp((lt-i*.07)/.3));e.style.transform=`scale(${p})`}
     const x=oo.el.querySelector('.tl12');const q=E.bounce(clamp((tt-L(tX))/.6));x.style.background=C.mint;x.style.borderColor=C.mint;x.style.color='#fff';x.textContent='+1';x.style.transform=`translateY(${(1-q)*-300}px)`;x.style.opacity=tt>L(tX)?1:0}});
 sfx(L(tX)+.3,'coin',.6);
 // calendar years falling
 TITLE(L(t50),S[8],470,[[L(t50),`₹50 लाखांचं loan`]]);
 CARD(L(t50),S[8],540,860,460,`<div style="text-align:center"><div style="background:${C.ind};color:#fff;font:700 30px/1 P;padding:14px 0 10px;margin:-30px -36px 16px">loan संपेल</div><div class="num" style="font-size:150px;line-height:1;color:${C.mint}"><span style="font-size:40px;vertical-align:middle;margin-right:8px">सुमारे</span>17</div><div style="font:700 36px P;color:${C.mut}">वर्ष</div></div>`,{enter:'zoom',z:44,float:0});
 for(let k=0;k<3;k++){const tf=t3-.4+k*.28;
   A({t0:L(t50),t1:tf+.7,x:540,y:860,w:460,cls:'card',z:50-k,enter:'zoom',din:.4,float:0,exit:'fade',dout:.15,
     html:`<div style="padding:30px 36px;text-align:center"><div style="background:${C.ind};color:#fff;font:700 30px/1 P;padding:14px 0 10px;margin:-30px -36px 16px">loan संपेल</div><div class="num" style="font-size:150px;line-height:1;color:${C.ink}">${20-k}</div><div style="font:700 36px P;color:${C.mut}">वर्ष</div></div>`,
     fn:tt=>{const p=clamp((tt-tf)/.6);return p>0?{dy:p*p*900,dx:p*(k%2?-160:160),r:p*(k%2?-30:30)}:null}});sfx(tf,'paper',.45)}
 PILL2(L(t3)+.5,S[8],540,1130,'सुमारे 3 वर्ष आधी','p-ind');
 CNT(L(t10),S[8],540,1320,L(t10),t10+1,0,1030000,v=>`<div class="num" style="display:inline-block;background:${C.mintL};border:3px solid ${C.mint};border-radius:26px;padding:12px 34px 6px;font-size:66px;color:${C.mint}">₹${fIN(v)} व्याज वाचलं</div>`,{sfx:'coins'});
 PART({type:'sparks',t0:t10+1,t1:t10+1.3,n:40,seed:5,x:540,y:1320,color:C.mint,speed:600,life:1.3});
}

// ============ CTA (S8 - S9): check your loan statement today ============
{const t=S[8];
 TITLE(L(t),S[9],470,[[L(t),`तुमचं ${I('loan statement')}`],[L(Q('आजच')),`${M('आजच')} check करा`]]);
 const rows=[['व्याज दर','8.5%'],['EMI','₹43,391'],['उरलेले महिने','266'],['Loan प्रकार','MCLR?']];
 CARD(L(t)+.1,S[9],540,900,780,`<div class="lab" style="margin-bottom:12px">LOAN STATEMENT</div>${rows.map(([a,b],i)=>`<div class="rw rw${i}" style="display:flex;justify-content:space-between;font:700 40px/1 P;padding:22px 16px;border-radius:16px;border-top:2px solid ${C.line}"><span style="color:${C.mut}">${a}</span><span class="num">${b}</span></div>`).join('')}`,
  {draw:(tt,lt,oo)=>{const k=Math.floor(clamp((lt-.4)/2.2)*4.999);rows.forEach((_,i)=>{oo.el.querySelector('.rw'+i).style.background=i===k&&lt>.4?C.indL:'transparent'})}});
 sfx(L(t)+.5,'ticks',.35);
}
// ============ OUTRO (S9 - END) ============
{const t=S[9];
 TITLE(L(t),END+1,520,[[L(t),`अशाच ${I('अपडेटसाठी')}`]],{fs:56});
 A({t0:L(t)+.1,t1:END+1,x:540,y:860,w:560,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh_deep',sfxv:.3,float:.15,
   html:`<div style="background:#fff;border:3px solid #e3e6f0;border-radius:34px;padding:50px 56px;box-shadow:0 30px 60px rgba(40,52,110,.15)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(t)+.3,END+1,Q('फॉलो'),{y:1200,col:C.ind});
 A({t0:Q('फॉलो')-.3,t1:END+1,x:540,y:1400,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#f0f2f8;border-radius:16px;padding:12px 20px;font:600 21px/1.5 P;color:#5d6480">* उदाहरण: ₹50 L, 20 वर्ष, 8% → 8.5%; तुमच्या bank चा दर वेगळा असू शकतो.<br>Repo: RBI MPC, 4 Dec 2026 · हा सल्ला नाही, माहिती आहे.</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,thud:2,click:2,ticks:2,alert:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
