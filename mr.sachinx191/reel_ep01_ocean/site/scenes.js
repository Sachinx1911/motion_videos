const CURSOR=`<svg viewBox="0 0 40 52" width="100%"><path d="M4 2 L4 40 L14 31 L21 48 L28 45 L21 29 L34 29 Z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/></svg>`;
// ep01 "ट्रेडिंग म्हणजे समुद्र" (@mr.sachinx191). Look = ../look.md (Hindi ocean reference), storyboard = sb/storyboard_src.html (approved 21 Dec 2026).
// Rules: every element at cue-0.12 s, no hard cuts (camera travels down, water wipe, crossfades), calm motion, safe area (nothing right of x 860 in y 880-1700).
const CO={gold:'#f2b632',cyan:'#3fd8e4',red:'#ef4444',green:'#22c55e',blue:'#3b82f6'};
// Whisper did not match some English / joined words: fix their start times from cue_words.json
[[25,'हा',9.3],[26,'धोका',9.55],[87,'कँडलस्टिक',35.1],[92,'रेझिस्टन्स',37.7],[93,'मार्केट',38.5],[94,'स्ट्रक्चर',38.8],[95,'लिक्विडिटी',39.7],[96,'आणि',40.0],[97,'रिस्क',40.8],[98,'मॅनेजमेंट',41.0]]
 .forEach(([i,w,v])=>{if(SW[i]===w)WT[i]=v;else console.error('WT fix miss',i,w)});
const cue=(ph,after=-1)=>+(Q(ph,after)-.12).toFixed(2);

// ---------- styles ----------
{const st=document.createElement('style');st.textContent=`
@font-face{font-family:M;font-weight:800;src:url(a/Mukta-ExtraBold.ttf)}
@font-face{font-family:M;font-weight:600;src:url(a/Mukta-SemiBold.ttf)}
#root{background:radial-gradient(ellipse at 50% 35%,#103038,#071114 75%)}
#grid,#spot{display:none}
.hl{font:800 70px/1.16 P,M,sans-serif;color:#fff;text-align:center;letter-spacing:2px;text-shadow:0 0 26px rgba(120,220,255,.35),0 4px 14px rgba(0,0,0,.55);white-space:nowrap}
.g{color:${CO.gold}}.c{color:${CO.cyan}}.r{color:${CO.red}}
.card{position:relative;background:rgba(12,26,31,.9);border:1px solid rgba(255,255,255,.12);border-radius:26px;box-shadow:0 18px 50px rgba(0,0,0,.45);overflow:hidden}
.card>svg.bd{position:absolute;left:0;top:0}
.lab{font:600 22px P,M,sans-serif;letter-spacing:2px;color:rgba(255,255,255,.62);white-space:nowrap}
.ttl{font:800 46px P,M,sans-serif;color:#fff;letter-spacing:3px;text-align:center;white-space:nowrap;text-shadow:0 0 22px rgba(63,216,228,.35)}
.li{font:800 44px/1.25 P,M,sans-serif;color:#fff;white-space:nowrap;text-align:left}
.li small{font:600 26px P;color:rgba(255,255,255,.5);margin-right:16px}
.pl{display:inline-block;font:600 34px/1 P,M,sans-serif;border-radius:40px;padding:16px 32px 14px;white-space:nowrap}
[data-k]{transform-box:fill-box;transform-origin:center}
`;document.head.appendChild(st);
document.fonts.load('800 50px M','अ');document.fonts.load('600 50px M','अ');}

// ---------- timed helpers (all stateless: depend only on t, so any frame renders alone) ----------
function prepAnim(root){const L=[];root.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k,d=+e.dataset.d||0,u=+(e.dataset.u||(k==='draw'?.7:.32));let len=0;
  if(k==='draw'){len=e.getTotalLength();e.style.strokeDasharray=e.dataset.dash||len}L.push({e,k,d,u,len,dim:e.dataset.dim===undefined?null:+e.dataset.dim})});return L}
function runAnim(L,t){for(const a of L){const p=clamp((t-a.d)/a.u);let op=1;
  if(a.k==='draw'){if(a.e.dataset.dash){op=p}else a.e.style.strokeDashoffset=a.len*(1-E.out(p))}
  else if(a.k==='grow'){a.e.style.transform=`scaleY(${Math.max(.001,E.out(p))})`;op=p>0?1:0}
  else if(a.k==='pop'){a.e.style.transform=`scale(${p>0?Math.max(.001,E.back(p)):.001})`;op=clamp(p*3)}
  else if(a.k==='fade'){op=p}
  else if(a.k==='left'){a.e.style.transform=`translateX(${(1-E.out(p))*-140}px)`;op=p}
  if(a.dim!==null)op*=1-.65*clamp((t-a.dim)/.3);
  a.e.style.opacity=op}}
function TIMED(t,lt,o){
  if(!o.tm){o.tm=[...o.el.querySelectorAll('[data-t]')].map(e=>({e,t:+e.dataset.t}));o.ty=[...o.el.querySelectorAll('[data-type]')].map(e=>({e,t:+e.dataset.type,s:e.textContent}));o.an=prepAnim(o.el)}
  for(const a of o.tm)a.e.style.opacity=clamp((t-a.t)/.3);
  for(const a of o.ty)a.e.textContent=a.s.slice(0,Math.round(clamp((t-a.t)/.7)*a.s.length));
  runAnim(o.an,t);if(o.draw2)o.draw2(t,lt,o)}
// rise + blur in, drift up + blur out (calm)
const RISE=(dist=28,blur=12)=>(t,lt,o)=>{const p=E.out(clamp(lt/o.din)),q=E.inout(clamp((t-(o.t1-o.dout))/o.dout));const b=(1-p)*blur+q*blur*.6;return{dy:(1-p)*dist-q*dist*.8,filter:b>.3?`blur(${b.toFixed(1)}px)`:''}};
const SLIDE=(dist=140)=>(t,lt,o)=>{const p=E.out(clamp(lt/o.din)),q=E.inout(clamp((t-(o.t1-o.dout))/o.dout));return{dy:(1-p)*dist-q*dist}};
function X(o){return A(Object.assign({enter:'fade',exit:'fade',din:.5,dout:.4,float:0,cls:'noshadow',z:20,draw:TIMED},o))}
const ac=(cls,txt,t)=>`<span class="${cls}" data-t="${t}">${txt}</span>`;
function HL(t0,t1,y,html,o={}){return X(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw noshadow',html:`<div class="hl" style="font-size:${o.fs||70}px">${html}</div>`,z:60,fn:RISE()},o))}
function CARDI(t0,t1,x,y,w,h,head,inner,o={}){return X(Object.assign({t0,t1,x,y,w,z:40,din:.5,fn:RISE(50,8),
  html:`<div class="card" style="width:${w}px;height:${h}px"><svg class="bd" width="${w}" height="${h}"><rect x="1.5" y="1.5" width="${w-3}" height="${h-3}" rx="25" fill="none" stroke="rgba(120,230,240,.45)" stroke-width="3" data-k="draw" data-d="${t0}" data-u=".7"/></svg>${head?`<div class="lab" style="position:absolute;left:28px;top:22px" data-type="${(t0+.15).toFixed(2)}">${head}</div>`:''}<div style="position:absolute;left:0;top:${head?52:0}px">${inner}</div></div>`},o))}

// ---------- chart pieces (drawn example data only, no real security) ----------
const series=(n,seed,drift)=>{let v=50,s=seed,o=[];for(let i=0;i<n;i++){s=(s*9301+49297)%233280;const r=s/233280-.5;const op=v;v=Math.max(8,Math.min(92,v+drift(i)+r*9));const hi=Math.max(op,v)+2+Math.abs(r)*4,lo=Math.min(op,v)-2-Math.abs(r)*4;o.push([op,v,hi,lo])}return o};
const candles=(Wd,Hh,data,t0,step,op=1,x0=20,y0=20)=>{const n=data.length,cw=(Wd-2*x0)/n,Y=v=>y0+(Hh-2*y0)*(1-v/100);return data.map(([o,c,h,l],i)=>{const x=x0+i*cw+cw/2,col=c>=o?CO.green:CO.red;
  return `<g data-k="grow" data-d="${(t0+i*step).toFixed(3)}" data-u=".25" opacity="${op}"><line x1="${x}" y1="${Y(h)}" x2="${x}" y2="${Y(l)}" stroke="${col}" stroke-width="2" opacity="${op}"/><rect x="${x-cw*.32}" y="${Y(Math.max(o,c))}" width="${cw*.64}" height="${Math.max(3,Math.abs(Y(o)-Y(c)))}" fill="${col}" rx="1.5" opacity="${op}"/></g>`}).join('')};
const svg=(Wd,Hh,inner)=>`<svg width="${Wd}" height="${Hh}" viewBox="0 0 ${Wd} ${Hh}" style="display:block;overflow:visible">${inner}</svg>`;
const band=(Wd,y,h,col,label,t)=>`<g data-k="fade" data-d="${t}"><rect x="20" y="${y}" width="${Wd-40}" height="${h}" fill="${col}" opacity=".28" rx="4"/><text x="28" y="${y-8}" font-family="P" font-weight="600" font-size="18" letter-spacing="2" fill="rgba(255,255,255,.7)">${label}</text></g>`;
const poly=(pts,col,w,t,u=.7)=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" data-k="draw" data-d="${t}" data-u="${u}"/>`;
const chip=(x,y,txt,col,t)=>`<g data-k="pop" data-d="${t}"><rect x="${x-30}" y="${y-18}" width="60" height="34" rx="17" fill="${col}" opacity=".92"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="P" font-weight="800" font-size="18" fill="#08251a">${txt}</text></g>`;
const CW=750,CHH=410;
const CH_UP=t=>svg(CW,CHH,candles(CW,CHH,series(34,7,i=>i<14?2.2:i<22?-1.8:2.4),t,.035));
const CH_ALL=(t,tR,tS,tT)=>svg(CW,CHH,band(CW,80,40,CO.red,'RESISTANCE',tR)+band(CW,330,36,CO.blue,'SUPPORT',tS)+`<g data-k="fade" data-d="${tT}"><rect x="560" y="34" width="160" height="110" fill="${CO.green}" opacity=".22"/><text x="575" y="58" font-family="P" font-weight="600" font-size="17" fill="#9ff0c0">TARGET</text></g>`+candles(CW,CHH,series(34,11,i=>i<10?.6:i<20?-.6:2.6),t,.03));
const T_CANDLE=t=>svg(CW,CHH,[[150,170,120,300,1],[280,220,190,280,0],[410,140,110,240,1],[540,100,70,180,1],[670,130,100,200,0]].map(([x,top,hi,b,up],i)=>`<g data-k="grow" data-d="${(t+.08+i*.12).toFixed(2)}" data-u=".3"><line x1="${x}" y1="${hi-30}" x2="${x}" y2="${b+40}" stroke="${up?CO.green:CO.red}" stroke-width="5"/><rect x="${x-34}" y="${top}" width="68" height="${b-top}" rx="6" fill="${up?CO.green:CO.red}"/></g>`).join(''));
const T_PA=t=>svg(CW,CHH,candles(CW,CHH,series(30,3,i=>Math.sin(i/4)*3+.8),t+.03,.012,.4)+poly([[40,340],[180,270],[260,305],[400,195],[480,232],[620,120],[710,92]],CO.cyan,5,t+.25,.6));
const T_SR=t=>svg(CW,CHH,band(CW,70,40,CO.red,'RESISTANCE',t+.05)+band(CW,320,40,CO.blue,'SUPPORT',t+.2)+poly([[40,335],[140,98],[240,340],[340,94],[440,336],[540,96],[640,338],[710,260]],'#fff',5,t+.3,1.1));
const T_MS=t=>svg(CW,CHH,poly([[40,370],[150,265],[220,318],[350,150],[430,230],[540,80],[620,176],[680,132],[730,335]],'#fff',5,t+.08,.8)
  +chip(150,238,'HH',CO.green,t+.2)+chip(220,350,'HL',CO.green,t+.3)+chip(350,122,'HH',CO.green,t+.42)+chip(430,262,'HL',CO.green,t+.54)+chip(540,52,'HH',CO.green,t+.66)+chip(680,104,'LH','#f5a3a3',t+.8)
  +`<line x1="430" y1="232" x2="740" y2="232" stroke="${CO.red}" stroke-width="3" data-k="draw" data-dash="8 8" data-d="${t+.9}" data-u=".25"/><g data-k="pop" data-d="${t+.95}"><text x="660" y="220" font-family="P" font-weight="800" font-size="20" fill="${CO.red}">BREAK</text></g>`);
const T_LQ=t=>svg(CW,CHH,`<g data-k="fade" data-d="${t+.05}"><line x1="30" y1="80" x2="720" y2="80" stroke="rgba(255,255,255,.4)" stroke-dasharray="6 8" stroke-width="2"/><line x1="30" y1="352" x2="720" y2="352" stroke="rgba(255,255,255,.4)" stroke-dasharray="6 8" stroke-width="2"/><text x="40" y="52" font-family="P" font-weight="600" font-size="18" fill="${CO.gold}">LIQUIDITY POOL (STOP-LOSS)</text></g>`
  +[110,200,290,380,470,560].map((x,k)=>`<g data-k="pop" data-d="${(t+.1+k*.05).toFixed(2)}"><circle cx="${x}" cy="66" r="9" fill="${CO.gold}"/></g><g data-k="pop" data-d="${(t+.13+k*.05).toFixed(2)}"><circle cx="${x+30}" cy="366" r="9" fill="${CO.gold}"/></g>`).join('')
  +poly([[40,265],[140,140],[230,290],[330,160],[420,310],[520,124],[600,380],[720,60]],'#fff',5,t+.4,.65));
const T_RR=t=>svg(CW,CHH,`<g data-k="fade" data-d="${t+.05}"><rect x="230" y="50" width="460" height="215" fill="${CO.green}" opacity=".25"/><text x="245" y="82" font-family="P" font-weight="800" font-size="22" fill="#9ff0c0">TARGET</text></g><g data-k="fade" data-d="${t+.15}"><rect x="230" y="265" width="460" height="72" fill="${CO.red}" opacity=".3"/><text x="245" y="320" font-family="P" font-weight="800" font-size="22" fill="#ffb3b3">STOP-LOSS</text></g><g data-k="fade" data-d="${t+.1}"><line x1="230" y1="265" x2="690" y2="265" stroke="#fff" stroke-width="3"/><text x="245" y="255" font-family="P" font-weight="800" font-size="22" fill="#fff">ENTRY</text></g>`
  +poly([[40,180],[90,285],[140,230],[200,292],[230,265]],CO.red,5,t+.05,.4)+`<g data-k="pop" data-d="${t+.45}"><rect x="560" y="132" width="110" height="56" rx="14" fill="#08161a" stroke="#fff" stroke-width="2"/><text x="615" y="170" text-anchor="middle" font-family="P" font-weight="800" font-size="28" fill="#fff">1:3</text></g>`);

// ---------- pieces ----------
const NOTE=(w=150)=>`<svg width="${w}" height="${w*.46}" viewBox="0 0 150 69"><rect x="1" y="1" width="148" height="67" rx="6" fill="#b9b6a2" stroke="#6f6c5c" stroke-width="2"/><rect x="8" y="8" width="134" height="53" rx="4" fill="none" stroke="#8a876f" stroke-width="1.5"/><circle cx="108" cy="34" r="15" fill="#a29f88"/><text x="14" y="28" font-family="P" font-weight="800" font-size="16" fill="#4b4a3c">₹500</text><text x="14" y="55" font-family="P" font-weight="600" font-size="9" fill="#4b4a3c">उदाहरण</text></svg>`;
const PERSON=`<svg width="46" height="56" viewBox="0 0 44 54" style="display:block"><circle cx="22" cy="12" r="10" fill="currentColor"/><path d="M4 52 Q4 26 22 26 Q40 26 40 52Z" fill="currentColor"/></svg>`;
const RAYS=()=>[120,330,520,700,900].map((x,i)=>`<div class="ray" style="position:absolute;left:${x}px;top:-150px;width:${90+i%2*60}px;height:1500px;background:linear-gradient(180deg,rgba(170,250,255,.17),rgba(170,250,255,0));transform-origin:50% 0;filter:blur(18px)"></div>`).join('');
const swayRays=(o,t)=>{if(!o.rays)o.rays=[...o.el.querySelectorAll('.ray')];o.rays.forEach((r,i)=>{r.style.transform=`rotate(${-8+i*4+Math.sin(t*.35+i*1.7)*3}deg)`;r.style.opacity=.65+.35*Math.sin(t*.5+i)})};
const DEEP=`<div class="clipme" style="position:absolute;inset:0"><img src="a/IMG6_bg_underwater_rays.jpg" style="position:absolute;inset:0;width:1080px;height:1920px"><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,30,38,.62) 0,rgba(4,30,38,.35) 30%,rgba(4,30,38,0) 50%,rgba(3,12,15,.45) 100%)"></div>${RAYS()}</div>`;

function buildScenes(){
const END=56.5;window.END=END;BOKEH_ON=()=>0;
const S=(t,n,v=1)=>sfx(t,n,v);

// ================= 1-4: surface world (IMG1 + boat + ₹500 notes), one group so the camera moves it together =================
const tSam=cue('समुद्र'),tHava=cue('हवा'),tPaisa=cue('पैसा'),tSandhi=cue('संधी'),tPan=cue('पण'),tKholi=cue('खोली');
const NB=[[200,1250,-12],[700,1400,8],[420,1600,-4],[640,1150,15],[300,1480,6],[180,980,-20],[480,900,10],[660,960,-8],[320,1100,18],[560,1320,-14],[240,1680,22],[520,1560,9]];
X({t0:0,t1:5.9,x:540,y:960,w:1080,z:2,enter:'none',din:.01,dout:.5,draw:null,
  html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden"><img src="a/IMG1_bg_ocean_split.jpg" style="position:absolute;inset:0;width:1080px;height:1920px">
   ${NB.map(()=>`<div class="nt" style="position:absolute;left:0;top:0;opacity:0">${NOTE(150)}</div>`).join('')}
   <div class="boat" style="position:absolute;left:180px;top:470px;width:560px"><img src="a/IMG2_boy_boat.png" style="width:100%;display:block"></div>
   <div class="spl" style="position:absolute;left:470px;top:720px;width:260px;height:110px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.95),rgba(220,250,255,.5) 55%,rgba(255,255,255,0) 72%);opacity:0"></div>
   ${Array.from({length:12},()=>`<div class="drp" style="position:absolute;left:0;top:0;width:16px;height:22px;border-radius:50%;background:rgba(235,252,255,.95);opacity:0"></div>`).join('')}</div>`,
  fn:t=>({s:KF(t,[[0,1],[tHava,1.04],[tHava+.9,1.5],[tSandhi-.2,1.5],[tSandhi+.5,1.02],[tPan,1.02],[tPan+.95,1.85]]),dy:KF(t,[[0,0],[tHava,0],[tHava+.9,-480],[tSandhi-.2,-480],[tSandhi+.5,0],[tPan,0],[tPan+.95,-760]])}),
  draw:(t,lt,o)=>{
    if(!o.n){o.n=[...o.el.querySelectorAll('.nt')];o.b=o.el.querySelector('.boat');o.sp=o.el.querySelector('.spl');o.dr=[...o.el.querySelectorAll('.drp')]}
    o.b.style.transform=`translateY(${Math.sin(t*1.4)*6}px) rotate(${Math.sin(t*1.1)*1.6}deg)`;
    const sw=KF(t,[[tHava,0],[tSandhi,1.2]]),g=E.inout(clamp((t-tSandhi)/.7));
    o.n.forEach((e,k)=>{const [bx,by,r0]=NB[k],ph=k*1.7,tv=k<5?0:tHava+(k-5)*.09;const vis=clamp((t-tv)/.4);
      let x=bx+Math.sin(t*.6+ph)*18,y=by+Math.sin(t*.5+ph*1.3)*14;const a=sw*(k%2?1:-.8),cx=540,cy=1250;
      const rx=cx+(x-cx)*Math.cos(a)-(y-cy)*Math.sin(a),ry=cy+(x-cx)*Math.sin(a)+(y-cy)*Math.cos(a);
      const gx=560+((k%4)-1.5)*46,gy=880+Math.floor(k/4)*38;x=lerp(rx,gx,g);y=lerp(ry,gy,g);
      e.style.opacity=vis;e.style.transform=`translate(${x-75}px,${y-35}px) rotate(${r0+Math.sin(t*.8+ph)*12+sw*30}deg) scale(${lerp(1,.8,g)})`});
    const sp=clamp((t-tPan)/.7);o.sp.style.opacity=sp>0&&sp<1?(1-sp)*.95:0;o.sp.style.transform=`scale(${.3+E.out(sp)*1.4},${.3+E.out(sp)})`;
    o.dr.forEach((d,k)=>{const a=t-tPan-k*.02;if(a<0||a>.9){d.style.opacity=0;return}const vx=(k/11-.5)*700,vy=-700-(k%4)*140;d.style.opacity=1-a/.9;d.style.transform=`translate(${600+vx*a}px,${770+vy*a+1600*a*a}px)`})}});
S(0,'whoosh_deep',.5);S(.3,'pop_bubbles',.35);S(tHava,'whoosh_deep',.8);S(tHava+.2,'pop_bubbles',.4);S(tSandhi-.25,'whoosh',.7);S(tSandhi,'sub',.7);S(tPan,'whoosh',.6);S(tPan+.08,'splash',1);
HL(0,tHava,300,`ट्रेडिंग म्हणजे<br>${ac('g','समुद्र.',tSam)}`,{din:.6});
HL(tHava,tSandhi-.05,380,`हवा तितका<br>${ac('g','पैसा?',tPaisa)}`);S(tPaisa,'swoosh',.5);
HL(tSandhi,tPan,300,`<span class="g">संधी!</span>`,{fs:120});
HL(tPan,tKholi,300,`पण, लक्षात ठेवा`);

// ================= 5-6: dive into the dark trench =================
const tAat=cue('जितके'),tDhoka=cue('धोका'),tHa=cue('हा धोका');
X({t0:tPan+.6,t1:10.9,x:540,y:960,w:1080,z:1,din:.7,dout:1.3,draw:null,html:`<img src="a/IMG5_bg_trench_a.jpg" style="width:1080px;height:1920px;display:block">`,
  fn:t=>({s:1.3,dy:KF(t,[[tPan+.6,260],[10.9,-280]],'lin'),filter:`brightness(${KF(t,[[5.2,1],[8.4,.82],[9.4,.5],[10.9,.32]]).toFixed(3)})`})});
X({t0:tDhoka,t1:9.9,x:540,y:960,w:1080,z:3,din:.6,dout:.6,html:`<div style="width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 100%,rgba(239,68,68,.42),rgba(239,68,68,0) 70%)"></div>`,fn:(t,lt)=>({o:.85+.15*Math.sin(lt*3)})});
X({t0:tPan+.4,t1:9.8,x:540,y:960,w:140,z:30,din:.2,dout:.6,img:'IMG4_boy_dive.png',draw:null,
  fn:(t,lt)=>{const y=KF(t,[[tPan+.4,-420],[tKholi+.15,880],[9.0,1120]]),x=KF(t,[[tPan+.4,600],[tKholi+.15,525],[9,480]]);
    return{dx:x-540,dy:y-960,s:KF(t,[[tKholi,1],[8.6,.32],[9.6,.22]]),r:Math.sin(lt*1.4)*3,filter:`brightness(${KF(t,[[7,1],[9.4,.55]]).toFixed(3)})`}}});
PART({type:'dust',t0:tPan,t1:10.5,n:70,seed:21,color:'#c9f4ff',alpha:.7,life:5});
X({t0:tKholi,t1:tHa,x:125,y:1010,w:130,z:35,html:`<div style="position:relative;width:130px;height:900px"><div class="lab" style="position:absolute;left:0;top:-40px">DEPTH</div><div class="ln" style="position:absolute;left:52px;top:0;width:4px;height:900px;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.15))"></div>${Array.from({length:10},(_,i)=>`<div style="position:absolute;left:44px;top:${i*100}px;width:20px;height:2px;background:rgba(255,255,255,.35)"></div>`).join('')}<div class="mk" style="position:absolute;left:0;top:0;font:700 30px/1 P;padding:8px 14px;border-radius:30px;border:3px solid #fff;color:#fff;background:rgba(0,0,0,.5);white-space:nowrap">-10 m</div></div>`,
  draw:(t,lt,o)=>{if(!o.mk){o.mk=o.el.querySelector('.mk');o.ln=o.el.querySelector('.ln')}const v=Math.round(KF(t,[[tKholi,-10],[tDhoka+.1,-64]],'inout'));o.mk.textContent=v+' m';o.mk.style.top=((-v-10)/54*780)+'px';
    const red=t>=tDhoka;o.mk.style.color=o.mk.style.borderColor=red?CO.red:'#fff';o.ln.style.background=red?`linear-gradient(180deg,rgba(255,255,255,.4),${CO.red})`:'linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.15))'}});
S(tKholi,'whoosh_deep',.9);S(tKholi+.1,'pop_bubbles',.4);S(tKholi+.4,'ticks',.18);S(tDhoka,'sub',1);S(tDhoka,'impact_bass',.45);
HL(tKholi,tHa-.05,400,`<span class="c">खोली</span> समजा,<br>मगच ${ac('r','DIVE',tAat)} करा.`,{fs:60});
HL(tDhoka,tHa+.6,1450,`<span class="r">धोका ↑</span>`,{x:475,w:700,fs:84});

// ================= 7-10: SEBI study card (dark) =================
const tMotha=cue('मोठा'),tSebi=cue('सेबीचा'),tTeen=cue('तीन'),tKoti=cue('एक कोटीहून'),tShambhar=cue('शंभरातले'),t93=cue('त्र्याण्णव'),tTotyat=cue('तोट्यात'),tSarasari=cue('सरासरी'),tPratyeki=cue('प्रत्येकी'),tDon=cue('दोन लाख'),tRupaye=cue('रुपये'),tMag=cue('मग');
HL(tHa,tTeen-.05,380,`धोका किती ${ac('r','मोठा?',tMotha)}`);S(tHa,'whoosh',.7);
HL(tTeen,tShambhar-.05,380,`3 वर्षं · F&amp;O traders<br>${ac('c','1 कोटी+',tKoti)}`,{fs:62});S(tTeen,'swoosh',.5);S(tKoti,'swoosh',.5);
HL(tShambhar,tSarasari-.05,380,`100 पैकी ${ac('r','93',t93)}<br>${ac('','तोट्यात',tTotyat)}`);S(tShambhar,'whoosh',.6);S(t93,'sub',1);S(t93,'impact_bass',.4);S(tTotyat,'swoosh',.4);
HL(tSarasari,tMag+.1,380,`सरासरी तोटा<br>${ac('r','≈ ₹2 लाख',tDon)}`);S(tSarasari,'whoosh',.6);
const rowT=r=>tTeen+.1+r*((tKoti+1.1-tTeen)/10), redT=(r,c)=>t93+r*.13+c*.012;
CARDI(tSebi,tMag+.35,475,1000,750,720,'SEBI STUDY · EQUITY F&amp;O · FY22-FY24',
  `<div class="grd" style="position:absolute;left:82px;top:26px;display:grid;grid-template-columns:repeat(10,46px);gap:6px 14px;transform-origin:50% 0">${Array.from({length:100},(_,i)=>`<div class="pp" data-k="pop" data-d="${(rowT(Math.floor(i/10))+(i%10)*.02).toFixed(3)}" style="color:rgba(63,216,228,.85)">${PERSON}</div>`).join('')}</div>
   <div class="sts" style="position:absolute;left:0;width:750px;top:308px;text-align:center;opacity:0"><div class="n93" style="font:800 130px/1 P;color:${CO.red}">93%</div>
   <div style="font:600 38px/1.3 P,M;color:#fff;margin-top:18px"><span data-t="${tPratyeki}">प्रत्येकी ≈ </span><span class="cnt" style="color:${CO.red}" data-t="${tDon}">₹0</span><span data-t="${tDon}"> तोटा</span></div>
   <div class="lab" style="margin-top:16px;font-size:24px" data-t="${tRupaye}">3 वर्षांत · खर्चासह</div></div>`,
  {draw2:(t,lt,o)=>{if(!o.pp){o.pp=[...o.el.querySelectorAll('.pp')];o.grd=o.el.querySelector('.grd');o.sts=o.el.querySelector('.sts');o.n=o.el.querySelector('.n93');o.cnt=o.el.querySelector('.cnt')}
    o.pp.forEach((e,i)=>{const r=Math.floor(i/10),c=i%10;e.style.color=i<93&&t>=redT(r,c)?CO.red:'rgba(63,216,228,.85)'});
    const g=E.inout(clamp((t-tSarasari)/.6));o.grd.style.transform=`scale(${lerp(1,.42,g)})`;o.sts.style.opacity=g;
    o.n.textContent=Math.round(93*E.out(clamp((t-tSarasari)/.6)))+'%';o.cnt.textContent='₹'+Math.round(200000*E.out(clamp((t-tDon)/.9))).toLocaleString('en-IN')}});
S(tSebi,'swoosh',.5);S(tSebi+.05,'pop_ui',.4);S(tSebi+.2,'typing',.25);for(let r=0;r<10;r+=3)S(rowT(r),'ticks',.18);S(tDon,'ticks',.25);
X({t0:tRupaye-.3,t1:tMag+.35,x:475,y:1420,w:760,z:45,fn:RISE(20,6),html:`<div style="text-align:center"><span class="pl" style="background:rgba(0,0,0,.5);color:rgba(255,255,255,.78);font-size:24px">Source: SEBI PR 22/2024 (23 Sep 2024)</span></div>`});S(tRupaye-.3,'pop_ui',.3);
PART({type:'dust',t0:9.5,t1:tMag+.5,n:40,seed:31,color:'#9fe6f0',alpha:.35,life:6});

// ================= 11-14: water-surface wipe up into the bright learning zone =================
const tSamudrat=cue('समुद्रात'),tAadhi=cue('आधी काय'),tShikay=cue('शिकायचं'),tKholi2=cue('खोली',25),tMarket=cue('मार्केट कसं'),tSwat=cue('स्वतःवर'),tTaba=cue('ताबा'),tKasa=cue('कसा ठेवायचा'),tThev=cue('ठेवायचा'),tRisk=cue('रिस्क किती'),tMhanun=cue('म्हणून');
const WIPE=.95;
X({t0:tMag,t1:tMhanun+.6,x:540,y:960,w:1080,z:4,din:.01,dout:.7,html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden">${DEEP}<div class="wv" style="position:absolute;left:0;top:0;width:2160px;height:160px"><svg width="2160" height="160" viewBox="0 0 2160 160"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9fdff" stop-opacity=".95"/><stop offset=".25" stop-color="#7fe6f0" stop-opacity=".55"/><stop offset="1" stop-color="#2fb3c0" stop-opacity="0"/></linearGradient></defs><path d="${'M0 60 '+Array.from({length:16},(_,i)=>`Q ${i*135+67.5} ${i%2?90:30} ${(i+1)*135} 60`).join(' ')} V160 H0Z" fill="url(#wg)"/></svg></div></div>`,
  fn:t=>({s:1.1,dy:KF(t,[[tMag,90],[tMhanun+.6,-110]],'lin')-KF(t,[[tMhanun,0],[tMhanun+.6,160]])}),
  draw:(t,lt,o)=>{if(!o.cm){o.cm=o.el.querySelector('.clipme');o.wv=o.el.querySelector('.wv')}const p=E.inout(clamp((t-tMag)/WIPE)),top=lerp(1990,-170,p);
    o.cm.style.clipPath=p<1?`inset(${Math.max(0,top+60)}px 0 0 0)`:'none';o.wv.style.display=p<1?'block':'none';o.wv.style.transform=`translate(${-((t*140)%270)}px,${top}px)`;swayRays(o,t)}});
S(tMag,'whoosh_deep',1);S(tMag+.15,'splash',.55);S(tMag+.3,'pop_bubbles',.5);
PART({type:'dust',t0:tMag+.3,t1:tMhanun+.5,n:60,seed:41,color:'#e6fcff',alpha:.55,life:6});
HL(tSamudrat,tAadhi-.05,420,`या समुद्रात उतरायचं?`,{fs:58});
HL(tAadhi,tKholi2-.05,420,`आधी काय<br>${ac('g','शिकायचं?',tShikay)}`,{fs:78});S(tAadhi,'swoosh',.5);
HL(tKholi2,tRisk-.05,340,`<span class="c">खोली.</span>`,{fs:100});S(tKholi2,'whoosh',.6);S(tKholi2,'sub',.6);
HL(tRisk,tMhanun+.1,340,`ज्ञान. शिस्त. <span class="g">CONTROL.</span>`,{fs:58});S(tRisk,'swoosh',.5);S(tRisk,'sub',.7);
CARDI(tKholi2,tMhanun+.3,475,795,750,470,'उदाहरण चार्ट · 15m',CH_UP(tMarket)+`<div data-k="pop" data-d="${tTaba}" style="position:absolute;left:24px;top:18px;background:rgba(0,0,0,.66);border-radius:14px;padding:12px 20px;font:600 26px/1.6 P;color:#fff;text-align:left;transform-origin:0 0">
  <div data-k="fade" data-d="${tTaba}"><b style="color:${CO.green}">✓</b> Plan</div><div data-k="fade" data-d="${tKasa}"><b style="color:${CO.green}">✓</b> Stop-loss</div><div data-k="fade" data-d="${tThev}"><b style="color:${CO.green}">✓</b> No FOMO</div></div>`);
S(tMarket,'ticks',.2);S(tTaba,'pop_ui',.4);S(tKasa,'pop_ui',.35);S(tThev,'pop_ui',.35);
X({t0:tMarket,t1:tMhanun+.3,x:480,y:1330,w:740,z:42,fn:RISE(0,6),html:`<div><div class="li" data-k="left" data-d="${tMarket}" data-dim="${tSwat}"><small>01</small>मार्केट कसं चालतं</div><div class="li" style="margin-top:14px" data-k="left" data-d="${tSwat}" data-dim="${tRisk}"><small>02</small>स्वतःवर ताबा</div><div class="li" style="margin-top:14px" data-k="left" data-d="${tRisk}"><small>03</small>RISK <span class="g">किती?</span></div></div>`});
S(tMarket,'swoosh',.5);S(tSwat,'swoosh',.5);S(tRisk+.05,'swoosh',.4);

// ================= 15-16: 20 days (deeper, dark) =================
const tVees=cue('वीस'),tAapan=cue('आपण'),tShunya=cue('शून्यापासून'),tSamjun=cue('समजून'),tCandle=cue('कँडलस्टिक');
HL(tVees,tCandle-.05,360,`<span class="g">20</span> दिवस.`,{fs:84});
{const B=['01110100010000100010001000100011111','01110100011001110101110011000101110'];let s='';const R=rnd(77);
 B.forEach((b,d)=>{for(let k=0;k<35;k++){if(b[k]!=='1')continue;const r=Math.floor(k/5),c=k%5,x=d*320+c*52+16,y=r*70+8,col=(k+d)%3?CO.green:CO.red;
  s+=`<g class="cd" data-fx="${((R()-.5)*1400).toFixed(0)}" data-fy="${((R()-.5)*1600).toFixed(0)}" data-dd="${(tVees+R()*.35).toFixed(3)}"><line x1="${x+11}" y1="${y}" x2="${x+11}" y2="${y+62}" stroke="${col}" stroke-width="3"/><rect x="${x}" y="${y+11}" width="22" height="40" rx="3" fill="${col}"/></g>`}});
 X({t0:tVees-.05,t1:tAapan+.7,x:475,y:1010,w:580,z:40,din:.01,dout:.5,html:svg(580,500,s),
  fn:t=>{const q=E.inout(clamp((t-tAapan)/.65));return{dy:-230*q,s:lerp(1,.25,q)}},
  draw:(t,lt,o)=>{if(!o.cd)o.cd=[...o.el.querySelectorAll('.cd')].map(e=>({e,fx:+e.dataset.fx,fy:+e.dataset.fy,d:+e.dataset.dd}));
   for(const c of o.cd){const p=E.out(clamp((t-c.d)/.6));c.e.style.transform=`translate(${(1-p)*c.fx}px,${(1-p)*c.fy}px) rotate(${(1-p)*90}deg)`;c.e.style.opacity=clamp(p*2)}}});}
S(tMhanun,'whoosh_deep',.9);S(tVees,'pop_bubbles',.4);S(tVees+.55,'sub',.9);
X({t0:tAapan,t1:tCandle-.05,x:540,y:790,w:1080,z:40,html:`<div style="position:relative;width:1080px;height:170px;overflow:hidden"><div class="strip" style="position:absolute;left:0;top:0;width:2200px;height:170px"><div style="position:absolute;left:40px;top:78px;width:2000px;height:3px;background:rgba(63,216,228,.5)"></div>
  ${Array.from({length:20},(_,i)=>{const x=60+i*100,d=i+1;return `<div class="lab" style="position:absolute;left:${x-17}px;top:18px;color:${d==20?CO.gold:'rgba(255,255,255,.62)'}">${String(d).padStart(2,'0')}</div><div class="dt" style="position:absolute;left:${x-15}px;top:64px;width:30px;height:30px;box-sizing:border-box;border-radius:50%;border:3px solid ${d==20?CO.gold:CO.cyan};background:#071114"></div>`}).join('')}
  <div class="mu" style="position:absolute;left:${60+19*100-200}px;width:400px;top:112px;text-align:center;font:600 26px P;color:${CO.gold};opacity:0">Market Understanding</div></div></div>`,
  draw:(t,lt,o)=>{if(!o.st){o.st=o.el.querySelector('.strip');o.dt=[...o.el.querySelectorAll('.dt')];o.mu=o.el.querySelector('.mu')}const n=KF(t,[[tAapan+.15,1],[tSamjun+.1,20]]);
   o.st.style.transform=`translateX(${-clamp(n-7,0,13)*100}px)`;o.dt.forEach((e,i)=>{const on=i+1<=n+.01;e.style.background=on?(i==19?CO.gold:'rgba(63,216,228,.45)'):'#071114';e.style.transform=`scale(${Math.abs(i+1-n)<.6?1.25:1})`});o.mu.style.opacity=clamp((n-19.4)/.5)}});
S(tAapan,'whoosh',.6);S(tAapan+.2,'ticks',.25);S(tAapan+1.1,'ticks',.25);
HL(tShunya,tCandle-.05,1100,`शून्यापासून<br>${ac('c','मार्केट समजेपर्यंत.',tSamjun)}`,{x:475,w:860,fs:62});S(tShunya,'swoosh',.5);S(tSamjun,'swoosh',.35);
PART({type:'dust',t0:tMhanun,t1:tCandle+.5,n:35,seed:51,color:'#9fe6f0',alpha:.3,life:6});

// ================= 17-22: six topics, depth line with rings =================
const TT=[tCandle,cue('प्राइस'),cue('सपोर्ट'),cue('मार्केट स्ट्रक्चर'),cue('लिक्विडिटी'),cue('रिस्क मॅनेजमेंट')],tRoj=cue('रोज');
const TOP=['CANDLESTICK','PRICE ACTION','SUPPORT &amp; RESISTANCE','MARKET STRUCTURE','LIQUIDITY','RISK MANAGEMENT'],CH=[T_CANDLE,T_PA,T_SR,T_MS,T_LQ,T_RR];
// bright zone again from here to the end (camera keeps sinking slowly)
X({t0:tCandle-.4,t1:END+1,x:540,y:960,w:1080,z:4,din:.6,html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden">${DEEP}</div>`,
  fn:t=>({s:1.15,dy:KF(t,[[tCandle-.4,140],[END,-140]],'lin')}),draw:(t,lt,o)=>swayRays(o,t)});
PART({type:'dust',t0:tCandle-.3,t1:END,n:110,seed:61,color:'#e6fcff',alpha:.5,life:6});
X({t0:tCandle,t1:tRoj,x:57,y:1060,w:80,z:35,html:`<div style="position:relative;width:80px;height:1000px"><div style="position:absolute;left:36px;top:0;width:4px;height:1000px;background:linear-gradient(180deg,${CO.cyan},rgba(63,216,228,.1))"></div>
  ${TOP.map((_,i)=>`<div class="rg" style="position:absolute;left:10px;top:${60+i*150}px;width:56px;height:24px;box-sizing:border-box;border-radius:50%;border:3px solid rgba(255,255,255,.3)"></div><div class="lab" style="position:absolute;left:0;top:${94+i*150}px;font-size:18px;letter-spacing:1px">-${(i+1)*5} m</div>`).join('')}
  <div class="gd" style="position:absolute;left:28px;top:0;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 0 18px 6px ${CO.cyan}"></div></div>`,
  draw:(t,lt,o)=>{if(!o.rg){o.rg=[...o.el.querySelectorAll('.rg')];o.gd=o.el.querySelector('.gd')}let a=-1;TT.forEach((tt,i)=>{if(t>=tt)a=i});
   o.rg.forEach((e,i)=>{e.style.borderColor=i<=a?CO.cyan:'rgba(255,255,255,.3)';e.style.background=i==a?'rgba(63,216,228,.5)':'transparent'});
   o.gd.style.top=(KF(t,TT.map((tt,i)=>[tt,62+i*150]))+0)+'px'}});
TT.forEach((t0,i)=>{const t1=i<5?TT[i+1]:tRoj;
  X({t0,t1:t1+.15,x:475,y:520,w:800,z:50,din:.35,dout:.3,fn:RISE(24,10),html:`<div class="ttl">${TOP[i]}</div>`});
  CARDI(t0,t1+.3,475,880,750,520,'',`<div style="padding-top:55px">${CH[i](t0)}</div>`,{din:.4,dout:.35,fn:SLIDE(150)});
  S(t0-.05,i?'whoosh':'whoosh_deep',i?.6:.9)});
S(TT[3]+.25,'pop_ui',.3);S(TT[3]+.66,'pop_ui',.3);S(TT[4]+.12,'pop_bubbles',.35);S(TT[5],'sub',.9);S(TT[5]+.45,'pop_ui',.4);

// ================= 23-25: 1 दिवस. 1 CONCEPT. + disclaimer =================
const tNava=cue('नवा'),tSopya=cue('सोप्या'),tBhashet=cue('भाषेत'),tChart=cue('चार्टच्या'),tHa2=cue('हा सल्ला'),tTumhi=cue('तुम्ही'),tComment=cue('कमेंटमध्ये'),tReady=cue('रेडी'),tPudh=cue('पुढच्या'),tFollow=cue('फॉलो');
HL(tRoj,tHa2-.05,380,`1 दिवस. ${ac('c','1 CONCEPT.',tNava)}`,{fs:62});S(tRoj,'whoosh',.6);S(tNava,'swoosh',.45);
CARDI(tRoj,52.2,475,820,750,520,'उदाहरण चार्ट',`<div style="padding-top:20px">${CH_ALL(tRoj+.1,tSopya,tBhashet,tChart)}</div>`,
  {dout:.6,fn:(t,lt,o)=>{const r=RISE(50,8)(t,lt,o),m=E.inout(clamp((t-tTumhi)/.6));r.dy+=-120*m;r.s=lerp(1,.88,m);r.o=lerp(1,.35,E.inout(clamp((t-tReady)/.4)));return r}});
S(tSopya,'pop_ui',.35);S(tBhashet,'pop_ui',.35);S(tChart,'pop_ui',.35);
HL(tSopya,tHa2-.05,1160,`सोपी भाषा ${ac('c','· चार्ट उदाहरणं',tChart)}`,{x:475,w:800,fs:44});
X({t0:tHa2,t1:tTumhi+.2,x:475,y:1160,w:760,z:50,din:.6,dout:.5,fn:RISE(16,6),html:`<div style="text-align:center"><span class="pl" style="background:rgba(255,255,255,.93);color:#0b1d22;font-size:36px">हा सल्ला नाही, फक्त माहिती.</span></div>`});

// ================= 26-27: CTA (comment READY + Follow) =================
COMMENT_BOX(tTumhi,52.25,tComment+.25,tReady,'READY',{x:475,y:1100,w:740,typeDur:.55});
X({t0:tReady,t1:52.25,x:475,y:770,w:900,z:62,din:.45,html:`<div class="hl g" style="font-size:150px;letter-spacing:6px;text-shadow:0 0 40px rgba(242,182,50,.55),0 6px 18px rgba(0,0,0,.5)">READY</div>`,
  fn:(t,lt,o)=>{const p=E.out(clamp(lt/.45)),q=E.inout(clamp((t-tPudh)/.5));return{s:lerp(1.35,1,p)*lerp(1,.75,q),o:lerp(1,.55,q),dy:-60*q,filter:p<1?`blur(${((1-p)*10).toFixed(1)}px)`:''}}});
S(tReady,'sub',1);S(tReady+.05,'chime_rise',.35);
X({t0:tTumhi+.2,t1:52.25,x:330,y:1345,w:420,z:45,fn:RISE(20,6),html:`<div style="text-align:left"><div style="font:800 44px/1 P,M;color:${CO.gold}">20 दिवस</div><div class="lab" style="font-size:22px;margin-top:8px">एक प्रवास · ONE JOURNEY</div></div>`});
X({t0:tPudh,t1:END+1,x:330,y:1520,w:440,z:64,fn:RISE(20,6),html:`<div style="display:flex;align-items:center;gap:16px;font:600 32px P;color:#fff"><div style="width:76px;height:76px;border-radius:50%;background:linear-gradient(135deg,${CO.cyan},${CO.gold});box-shadow:0 0 0 3px rgba(255,255,255,.8)"></div>@mr.sachinx191</div>`});
FOLLOW_FLIP(tPudh,END+1,tFollow,{x:640,y:1520,label:'Follow',col:CO.blue,w:260,fs:34});ITEMS[ITEMS.length-1].t1=52.5;

// ================= 28: end card (text above a horizon, mirrored in the water) =================
const tE=52.25;
X({t0:tE,t1:END+1,x:540,y:960,w:1080,z:30,din:.8,html:`<div style="width:1080px;height:1920px;background:linear-gradient(180deg,rgba(3,16,20,.55),rgba(3,16,20,.25) 55%,rgba(3,12,15,.5))"></div>`});
const ENDT=`<span class="g">20 दिवस.</span> एक प्रवास.<br>COMMENT: <span class="c">READY</span>`;
HL(tE,END+1,690,ENDT,{fs:62,din:.7});
X({t0:tE+.35,t1:END+1,x:540,y:830,w:1000,z:60,fn:RISE(14,6),html:`<div class="lab" style="text-align:center;font-size:28px;color:rgba(255,255,255,.8)">FOLLOW करा, पुढच्या भागासाठी</div>`});
X({t0:tE+.4,t1:END+1,x:540,y:872,w:1000,z:60,din:.01,html:`<div class="hz" style="width:1000px;height:3px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.6),rgba(255,255,255,0))"></div>`,draw2:null,
  draw:(t,lt,o)=>{o.el.querySelector('.hz').style.transform=`scaleX(${E.inout(clamp(lt/.8))})`}});
X({t0:tE+.7,t1:END+1,x:540,y:990,w:1040,z:58,din:.8,html:`<div class="hl" style="font-size:62px;transform:scaleY(-1);opacity:.24;filter:blur(2.5px)">${ENDT}</div>`,
  fn:(t,lt)=>({dx:Math.sin(lt*2.2)*6})});
X({t0:tE+.9,t1:END+1,x:475,y:1400,w:770,z:60,fn:RISE(12,4),html:`<div class="lab" style="text-align:center;font-size:21px;letter-spacing:1px;color:rgba(255,255,255,.7)">हा सल्ला नाही, फक्त माहिती · Source: SEBI PR 22/2024 (FY22-FY24)</div>`});
S(tE,'whoosh_deep',.8);S(tE+.05,'sub',.8);S(tE+.4,'swoosh',.3);
}
