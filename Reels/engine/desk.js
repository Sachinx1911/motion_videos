// ===================== SRS Dwell shared element library: DESK / MONEY / OFFICE (LOOK_REMIX.md §3) =====================
// First used in reel_stamp_refund (2 Dec 2026, "Sarkari table, varun" look: top-down office desk in daylight).
// Needs engine.js (A, E, clamp, lerp, sfx, rnd, HOOKS, punch, flash). Copy into a reel's site/ folder, load after lib.js / cta.js.
// Every element takes options so a later reel can restyle it (colour, size, labels) instead of copying it.
const DK={wood:'#d9c2a0',woodD:'#b89a72',woodL:'#e8d6b8',mat:'#15264a',matL:'#1e3460',brass:'#c9a66f',brassL:'#f2dfb6',brassD:'#8f6d3a',
  mint:'#1f9d61',mintL:'#4fe08a',coral:'#e8382a',coralL:'#ff6a55',ivory:'#faf7f2',paper:'#f4efe4',ink:'#0d1729',mut:'#6b7280',note:'#b9d8c2',noteD:'#7fae8f'};
const DSH='0 18px 30px rgba(20,12,2,.35),0 4px 8px rgba(20,12,2,.25)';   // object shadow on the desk (light from top-left)

// ---------- 1. Desk (canvas behind everything): wood table, navy mat with stitched edge, drifting lamp light, dust, a rolling pen
function DESK(o={}){
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;cv.style.cssText='position:absolute;left:0;top:0';
  document.getElementById('bgs').appendChild(cv);const c=cv.getContext('2d');const R=rnd(o.seed||41);
  const GR=[...Array(90)].map(()=>({y:R()*1920,a:.04+R()*.07,w:1+R()*3,k:R()*6}));
  const DUST=[...Array(36)].map(()=>({x:R()*1080,y:R()*1920,r:1+R()*2.5,s:4+R()*10,ph:R()*9}));
  // o.fullMat: the navy mat fills the whole frame (no wooden table edge, no stitched border) - user note 2 Dec 2026
  const M=o.fullMat?{x:-20,y:-20,w:1120,h:1960,r:0}:{x:44,y:150,w:992,h:1640,r:34};
  function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function draw(t){
    c.fillStyle=DK.wood;c.fillRect(0,0,1080,1920);
    for(const g of GR){c.strokeStyle=`rgba(120,80,30,${g.a})`;c.lineWidth=g.w;c.beginPath();for(let x=0;x<=1080;x+=40){const y=g.y+Math.sin(x/170+g.k)*8;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
    c.save();c.shadowColor='rgba(30,18,4,.35)';c.shadowBlur=40;c.shadowOffsetY=14;rr(M.x,M.y,M.w,M.h,M.r);c.fillStyle=DK.mat;c.fill();c.restore();
    const mg=c.createLinearGradient(0,M.y,0,M.y+M.h);mg.addColorStop(0,'rgba(255,255,255,.04)');mg.addColorStop(1,'rgba(0,0,0,.12)');rr(M.x,M.y,M.w,M.h,M.r);c.fillStyle=mg;c.fill();
    if(!o.fullMat){c.save();c.setLineDash([14,10]);c.lineWidth=3;c.strokeStyle='rgba(201,166,111,.45)';rr(M.x+16,M.y+16,M.w-32,M.h-32,M.r-12);c.stroke();c.restore();}
    // lamp light patch drifting
    const lx=420+260*Math.sin(t*.13),ly=820+300*Math.cos(t*.09);const lg=c.createRadialGradient(lx,ly,0,lx,ly,620);
    lg.addColorStop(0,'rgba(255,226,170,.26)');lg.addColorStop(.6,'rgba(255,226,170,.08)');lg.addColorStop(1,'rgba(255,226,170,0)');c.fillStyle=lg;c.fillRect(0,0,1080,1920);
    for(const d of DUST){const y=((d.y-t*d.s)%1960+1960)%1960-20,x=d.x+Math.sin(t*.5+d.ph)*20;const k=Math.max(0,1-Math.hypot(x-lx,y-ly)/560);if(k<=0)continue;
      c.fillStyle=`rgba(255,240,210,${.55*k*(.6+.4*Math.sin(t*2+d.ph))})`;c.beginPath();c.arc(x,y,d.r,0,7);c.fill()}
    if(o.prop==='none'){ /* no desk prop (user note 2 Dec 2026: a fixed prop all reel long did not match the scenes) */ }
    else if(o.prop==='stamp'){
    // o.prop 'stamp' (user note, 2 Dec 2026: pen made no sense here): ink pad + rubber stamp seen from above; every 8 s the stamp
    // lifts, dabs the pad, comes back and stamps a small ✓ on the mat, which fades
    const P=8,u=((t-1.5)%P+P)%P,pad={x:300,y:1715},home={x:600,y:1712},mark={x:770,y:1706};
    let pos=home,lift=0,press=0;
    if(u<.5){const k=E.inout(u/.5);pos={x:lerp(home.x,pad.x,k),y:lerp(home.y,pad.y-10,k)};lift=Math.sin(k*Math.PI/2)}
    else if(u<.85){pos={x:pad.x,y:pad.y-10};const k=(u-.5)/.35;lift=1-Math.sin(k*Math.PI);press=Math.sin(k*Math.PI)}
    else if(u<1.45){const k=E.inout((u-.85)/.6);pos={x:lerp(pad.x,mark.x,k),y:lerp(pad.y-10,mark.y,k)};lift=1}
    else if(u<1.8){pos=mark;const k=(u-1.45)/.35;lift=1-Math.sin(k*Math.PI);press=Math.sin(k*Math.PI)}
    else if(u<2.4){const k=E.inout((u-1.8)/.6);pos={x:lerp(mark.x,home.x,k),y:lerp(mark.y,home.y,k)};lift=Math.sin(k*Math.PI)*.6}
    // ink pad (brass case, coral felt)
    c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=14;c.shadowOffsetY=8;c.fillStyle=DK.brassD;rr(pad.x-115,pad.y-62,230,124,18);c.fill();c.restore();
    c.fillStyle=DK.brass;rr(pad.x-105,pad.y-52,210,104,12);c.fill();c.fillStyle='#9e2a1f';rr(pad.x-92,pad.y-40,184,80,8);c.fill();
    c.fillStyle='rgba(255,255,255,.12)';rr(pad.x-92,pad.y-40,184,22,8);c.fill();
    // stamped ✓ mark on the mat
    const mk=u>=1.6?(u<3?1:Math.max(0,1-(u-3)/3)):0;
    if(mk>0){c.save();c.globalAlpha=.85*mk;c.strokeStyle=DK.coral;c.lineWidth=7;c.strokeRect(mark.x-48,mark.y-32,96,64);c.lineWidth=9;c.lineCap='round';c.lineJoin='round';
      c.beginPath();c.moveTo(mark.x-22,mark.y+2);c.lineTo(mark.x-6,mark.y+16);c.lineTo(mark.x+24,mark.y-16);c.stroke();c.restore()}
    // rubber stamp (top view: brass base, wooden knob); bigger + softer shadow when lifted, squashed when pressed
    const sc=1+lift*.14-press*.04;c.save();c.translate(pos.x,pos.y);c.scale(sc,sc);
    c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=12+lift*30;c.shadowOffsetX=lift*18;c.shadowOffsetY=8+lift*34;
    c.fillStyle=DK.brass;rr(-70,-46,140,92,14);c.fill();c.shadowColor='transparent';c.fillStyle=DK.brassL;rr(-70,-46,140,18,10);c.fill();
    const kg=c.createRadialGradient(-10,-12,4,0,0,40);kg.addColorStop(0,'#b88a55');kg.addColorStop(1,'#6b4423');c.fillStyle=kg;c.beginPath();c.arc(0,0,36,0,7);c.fill();
    c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.arc(-10,-12,10,0,7);c.fill();c.restore();
    } else {
    // pen (user note 3, 2 Dec 2026: animate it): every 8 s it lifts, signs a short line on the mat, and goes back; the ink fades
    const P=8,u=((t-1.5)%P+P)%P,sig=x=>1700+Math.sin(x/19)*16*(1-(x-430)/420)+Math.sin(x/7)*4;
    const rest={x:170+Math.sin(t*.7)*12,y:1735,a:-.18},W0=430,W1=760;
    let tip,ang,lift=0,wp=0;
    if(u<.6){const k=E.inout(u/.6);tip={x:lerp(rest.x+336,W0,k),y:lerp(rest.y,sig(W0),k)};ang=lerp(rest.a,-.75,k);lift=Math.sin(k*Math.PI)*.08}
    else if(u<2.2){wp=E.inout((u-.6)/1.6);const x=lerp(W0,W1,wp);tip={x,y:sig(x)};ang=-.75+Math.sin(u*9)*.05}
    else if(u<2.9){const k=E.inout((u-2.2)/.7);tip={x:lerp(W1,rest.x+336,k),y:lerp(sig(W1),rest.y,k)};ang=lerp(-.75,rest.a,k);lift=Math.sin(k*Math.PI)*.08;wp=1}
    else{tip={x:rest.x+336,y:rest.y};ang=rest.a;wp=u<5.5?1:0}
    const inkA=u<2.2?1:u<5.5?1-(u-2.2)/3.3:0;
    if(inkA>0&&wp>0){c.save();c.strokeStyle=`rgba(242,223,182,${.75*inkA})`;c.lineWidth=4;c.lineCap='round';c.beginPath();
      for(let x=W0;x<=lerp(W0,W1,wp);x+=4){x===W0?c.moveTo(x,sig(x)):c.lineTo(x,sig(x))}c.stroke();c.restore()}
    c.save();c.translate(tip.x,tip.y);c.rotate(ang);c.scale(1+lift,1+lift);c.translate(-336,0);
    c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=10+lift*200;c.shadowOffsetY=6+lift*160;c.fillStyle=DK.ink;rr(0,-11,300,22,11);c.fill();c.shadowColor='transparent';
    c.fillStyle=DK.brass;c.fillRect(220,-11,16,22);c.fillStyle='#d8d2c4';c.beginPath();c.moveTo(300,-9);c.lineTo(336,0);c.lineTo(300,9);c.fill();c.restore();
    }
  }
  HOOKS.push(draw);
}

// ---------- 2. Brass desk clock (ambient: second hand ticks every second). Use o.moves to bring it to the centre for "मुदत" beats.
function CLOCK(t0,t1,x,y,w,o={}){
  const ticks=[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${100+Math.sin(a)*70}" y1="${100-Math.cos(a)*70}" x2="${100+Math.sin(a)*(i%3?78:62)}" y2="${100-Math.cos(a)*(i%3?78:62)}" stroke="${DK.ink}" stroke-width="${i%3?3:6}" stroke-linecap="round"/>`}).join('');
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:30,enter:'fade',din:.3,float:0,
    html:`<svg viewBox="0 0 200 200" width="${w}" style="display:block;overflow:visible;filter:drop-shadow(0 12px 14px rgba(20,12,2,.4))">
      <circle cx="100" cy="100" r="96" fill="${DK.brassD}"/><circle cx="100" cy="100" r="90" fill="${DK.brass}"/><circle cx="100" cy="100" r="80" fill="${DK.ivory}"/>${ticks}
      <line class="mh" x1="100" y1="100" x2="100" y2="44" stroke="${DK.ink}" stroke-width="7" stroke-linecap="round"/>
      <line class="hh" x1="100" y1="100" x2="100" y2="60" stroke="${DK.ink}" stroke-width="9" stroke-linecap="round"/>
      <line class="sh" x1="100" y1="116" x2="100" y2="30" stroke="${DK.coral}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="7" fill="${DK.coral}"/><circle class="ring" cx="100" cy="100" r="106" fill="none" stroke="${DK.mintL}" stroke-width="8" opacity="0"/></svg>`,
    draw:(t,lt,oo)=>{const s=Math.floor(t)+E.back(clamp((t%1)/.18))-1;oo.el.querySelector('.sh').setAttribute('transform',`rotate(${s*6} 100 100)`);
      oo.el.querySelector('.mh').setAttribute('transform',`rotate(${120+t*1.2} 100 100)`);oo.el.querySelector('.hh').setAttribute('transform',`rotate(${300+t*.1} 100 100)`);
      if(o.ring){let a=0;for(const r of o.ring){const d=t-r;if(d>=0&&d<1.2)a=Math.max(a,Math.sin(d/1.2*Math.PI))}const rg=oo.el.querySelector('.ring');rg.setAttribute('opacity',a);rg.setAttribute('r',106+a*14)}}},o));
}

// ---------- 3. Stamp paper (generic, not a real government form): green guilloche border, ₹ amount, emboss seal that draws itself, optional tag
function STAMPPAPER(t0,t1,x,y,w,o={}){
  const h=w*1.32,id='sp'+ITEMS.length;
  const wav=[...Array(18)].map((_,i)=>`<path d="M${10+i*10} 6 q5 8 10 0" stroke="${DK.mint}" stroke-width="2" fill="none"/>`).join('');
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:28,enter:'right',din:.55,sfx:'swoosh',sfxv:.5,float:.15,rot:o.rot||4,
    html:`<div style="position:relative;width:${w}px;height:${h}px;background:${DK.ivory};border-radius:6px;box-shadow:${DSH};overflow:hidden">
      <div style="position:absolute;inset:${w*.035}px;border:${w*.012}px double ${DK.mint};border-radius:4px"></div>
      <svg viewBox="0 0 200 14" style="position:absolute;left:${w*.06}px;right:${w*.06}px;top:${w*.06}px;width:${w*.88}px">${wav}</svg>
      <div style="position:absolute;left:0;right:0;top:${w*.13}px;text-align:center;font:800 ${w*.07}px/1.2 P;color:${DK.mint}">मुद्रांक शुल्क</div>
      <div style="position:absolute;left:0;right:0;top:${w*.23}px;text-align:center;font:600 ${w*.045}px/1 P;color:${DK.mut};letter-spacing:2px">STAMP DUTY</div>
      <svg viewBox="0 0 120 120" style="position:absolute;left:50%;top:${h*.33}px;width:${w*.36}px;margin-left:${-w*.18}px">
        <circle class="se" cx="60" cy="60" r="52" fill="none" stroke="${DK.mint}" stroke-width="5" stroke-dasharray="327" stroke-dashoffset="327"/>
        <circle class="se2" cx="60" cy="60" r="40" fill="none" stroke="${DK.mint}" stroke-width="2" stroke-dasharray="4 5" opacity="0"/>
        <text x="60" y="76" text-anchor="middle" font-family="P" font-weight="900" font-size="48" fill="${DK.mint}" class="rs" opacity="0">₹</text></svg>
      <div class="amt" style="position:absolute;left:0;right:0;top:${h*.66}px;text-align:center;font:900 ${w*.13}px/1 P;color:${DK.ink}">${o.amount||'₹3,00,000'}</div>
      <div style="position:absolute;left:${w*.12}px;right:${w*.12}px;top:${h*.82}px;height:3px;background:#d8ccb4"></div><div style="position:absolute;left:${w*.12}px;right:${w*.3}px;top:${h*.87}px;height:3px;background:#d8ccb4"></div>
      <div class="gl" style="position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.75) 50%,transparent 65%);opacity:0"></div>
      ${o.tag?`<div class="tg" style="position:absolute;right:${-w*.02}px;top:${h*.1}px;transform:rotate(12deg) scale(0);transform-origin:center;background:linear-gradient(180deg,${DK.mintL},${DK.mint});color:#fff;font:900 ${w*.075}px/1 P;padding:${w*.03}px ${w*.06}px ${w*.02}px;border-radius:10px;box-shadow:0 8px 18px rgba(0,0,0,.3)">${o.tag[1]}</div>`:''}</div>`,
    draw:(t,lt,oo)=>{const el=oo.el,p=E.out(clamp((lt-.2)/.8));el.querySelector('.se').style.strokeDashoffset=327*(1-p);el.querySelector('.se2').setAttribute('opacity',p);el.querySelector('.rs').setAttribute('opacity',clamp((lt-.6)/.3));
      const g=(lt%3.2)/.9;const gl=el.querySelector('.gl');gl.style.opacity=g<1?Math.sin(g*Math.PI)*.4:0;gl.style.transform=`translateX(${lerp(-60,60,clamp(g))}%)`;
      if(o.tag){const k=E.back2(clamp((t-o.tag[0])/.35));el.querySelector('.tg').style.transform=`rotate(12deg) scale(${k})`}}},o));
}

// ---------- 4. Note bundle (stylised ₹ notes, not a real banknote design) with a paper band. glow: [t0,t1] green glow
function BUNDLE(t0,t1,x,y,w,o={}){
  const h=w*.52,n=5;
  const notes=[...Array(n)].map((_,i)=>`<div style="position:absolute;left:${i*1.5}px;top:${(n-1-i)*4}px;width:${w}px;height:${h}px;border-radius:8px;background:linear-gradient(135deg,${DK.note},#a6cbb1);border:2px solid ${DK.noteD};box-shadow:0 2px 0 rgba(0,0,0,.08)">
     <div style="position:absolute;left:${w*.06}px;top:${h*.18}px;width:${h*.64}px;height:${h*.64}px;border-radius:50%;border:3px solid ${DK.noteD};text-align:center;font:900 ${h*.42}px/${h*.6}px P;color:${DK.noteD}">₹</div>
     <div style="position:absolute;right:${w*.06}px;top:${h*.2}px;font:900 ${h*.26}px/1 P;color:${DK.noteD}">${o.face||'500'}</div></div>`).join('');
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:27,enter:'pop',din:.4,float:.2,
    html:`<div style="position:relative;width:${w+8}px;height:${h+18}px;filter:drop-shadow(0 14px 14px rgba(20,12,2,.35))">${notes}
      <div style="position:absolute;left:${w*.42}px;top:-4px;width:${w*.2}px;height:${h+24}px;background:${DK.brassL};border:2px solid ${DK.brass};border-radius:4px;display:flex;align-items:center;justify-content:center">
       <div style="transform:rotate(-90deg);font:800 ${h*.2}px/1 P;color:${DK.ink};white-space:nowrap">${o.band||'₹1 लाख'}</div></div>
      <div class="gw" style="position:absolute;inset:-26px;border-radius:24px;box-shadow:0 0 0 6px ${DK.mintL},0 0 50px ${DK.mintL};opacity:0"></div></div>`,
    draw:(t,lt,oo)=>{if(o.glow){const g=Math.min(clamp((t-o.glow[0])/.3),1-clamp((t-o.glow[1])/.4));oo.el.querySelector('.gw').style.opacity=g*(.7+.3*Math.sin(t*6))}}},o));
}

// ---------- 5. Rubber stamp that comes down at tHit on a paper and leaves an ink mark (text) there
function RSTAMP(t0,t1,x,y,w,text,tHit,o={}){
  const col=o.col||DK.coral;
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:45,enter:'fade',din:.01,float:0,
    html:`<div style="position:relative;width:${w}px;height:${w*.5}px">
      <div class="mk" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(${o.rot||-8}deg);opacity:0;border:${w*.035}px solid ${col};color:${col};border-radius:${w*.05}px;padding:${w*.03}px ${w*.07}px ${w*.01}px;font:900 ${w*.2}px/1.1 P;white-space:nowrap;mix-blend-mode:multiply">${text}</div>
      <div class="hd" style="position:absolute;left:50%;top:50%;width:${w*.62}px;margin-left:${-w*.31}px;margin-top:${-w*.62}px">
       <svg viewBox="0 0 120 130" width="100%" style="filter:drop-shadow(0 20px 18px rgba(0,0,0,.4))"><ellipse cx="60" cy="26" rx="26" ry="22" fill="${DK.woodD}"/><rect x="50" y="36" width="20" height="40" fill="${DK.brassD}"/><rect x="8" y="76" width="104" height="30" rx="8" fill="${DK.brass}"/><rect x="12" y="104" width="96" height="14" rx="4" fill="${col}"/></svg></div></div>`,
    draw:(t,lt,oo)=>{const hd=oo.el.querySelector('.hd'),mk=oo.el.querySelector('.mk');const dn=E.in3(clamp((t-(tHit-.3))/.3)),up=E.out(clamp((t-(tHit+.12))/.4));
      const yy=t<tHit+.12?lerp(-700,0,dn):lerp(0,-900,up);hd.style.transform=`translateY(${yy}px) scale(${t<tHit?lerp(1.5,1,dn):1})`;hd.style.opacity=t<tHit-.3||up>=1?0:1;
      const k=clamp((t-tHit)/.08);mk.style.opacity=k;mk.style.transform=`translate(-50%,-50%) rotate(${o.rot||-8}deg) scale(${1+.15*Math.exp(-Math.max(0,t-tHit)*10)})`}},o));
  // sound and punch are added by the caller-free path below
}
function RSTAMP_FX(tHit){sfx(tHit-.02,'impact_bass',.5);punch(tHit,.05)}

// ---------- 6. Stamp wipe transition: a huge brass stamp head (seen from above) covers the frame, thump, lifts away to the next layout
function STAMP_WIPE(t,o={}){
  A({t0:t-.4,t1:t+.55,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:720,
    html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden"><div class="sw" style="position:absolute;left:50%;top:50%;width:2300px;height:2300px;margin:-1150px 0 0 -1150px;border-radius:50%;
      background:radial-gradient(circle at 42% 38%,${DK.brassL},${DK.brass} 38%,${DK.brassD} 70%,#5a4220);box-shadow:0 60px 120px rgba(0,0,0,.55)">
      <div style="position:absolute;inset:30%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#a07848,${DK.woodD} 60%,#6b4a24);box-shadow:inset 0 10px 30px rgba(0,0,0,.4)"></div>
      <div style="position:absolute;inset:8%;border-radius:50%;border:10px dashed rgba(90,66,32,.5)"></div></div></div>`,
    draw:(tt,lt,oo)=>{const sw=oo.el.querySelector('.sw');const dn=E.in3(clamp((tt-(t-.4))/.4)),up=E.inout(clamp((tt-(t+.06))/.45));
      sw.style.transform=tt<t+.06?`scale(${lerp(.05,1,dn)})`:`translate(${up*900}px,${-up*2400}px) scale(${1+up*.3}) rotate(${up*12}deg)`}});
  sfx(t-.35,'swoosh',.6);sfx(t,'thud',.6);punch(t+.02,.07);shake(t+.02,10);
}

// ---------- 7. Receipt pull transition: a long receipt scrolls up through the frame
function RECEIPT_PULL(t){
  const rows=[...Array(40)].map((_,i)=>`<div style="display:flex;justify-content:space-between;font:700 34px/1 P;color:${i%7===3?DK.mint:DK.ink};padding:22px 70px;border-bottom:3px dashed #d8ccb4"><span>${['STAMP DUTY','REFUND','TOKEN','DATE','CANCEL DEED','AMOUNT','STATUS'][i%7]}</span><span>${['₹ · · ·','✓','#  · · ·','· · / · · / · ·','✓','₹ · · ·','OK'][i%7]}</span></div>`).join('');
  A({t0:t-.5,t1:t+.5,x:540,y:960,w:900,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:720,
    html:`<div style="height:4200px;background:${DK.ivory};box-shadow:0 0 80px rgba(0,0,0,.5);-webkit-mask:linear-gradient(transparent,#000 3%,#000 97%,transparent)">${rows}</div>`,
    fn:(tt,lt)=>({dy:lerp(3200,-3200,E.inout(clamp(lt/1)))})});
  sfx(t-.45,'swoosh',.7);sfx(t,'whoosh',.4);
}

// ---------- 8. Checklist pad: brass clip on top, rows [[t, html], ...] appear on their t and get a green tick 0.25 s later
function CHECKPAD(t0,t1,x,y,w,rows,o={}){
  const rh=o.rh||118;
  const body=rows.map(([t,h],i)=>`<div class="rw rw${i}" style="display:flex;align-items:center;gap:26px;height:${rh}px;border-bottom:3px solid #e2d9c6;opacity:0">
     <div class="bx" style="flex:none;width:64px;height:64px;border-radius:14px;border:5px solid ${DK.ink};display:flex;align-items:center;justify-content:center">
      <svg viewBox="0 0 40 40" width="46"><path class="ck" d="M8 21 L17 30 L33 11" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="40" stroke-dashoffset="40"/></svg></div>
     <div style="font:800 ${o.fs||44}px/1.2 P;color:${DK.ink};white-space:nowrap">${h}</div></div>`).join('');
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:30,enter:'up',din:.5,sfx:'swoosh',sfxv:.45,float:.15,
    html:`<div style="position:relative;background:${DK.paper};border-radius:16px;padding:${o.title?'96px':'64px'} 46px 30px;box-shadow:${DSH}">
      <div style="position:absolute;left:50%;top:-34px;width:210px;margin-left:-105px;height:70px;border-radius:14px;background:linear-gradient(180deg,${DK.brassL},${DK.brass});box-shadow:0 8px 14px rgba(0,0,0,.3)"></div>
      ${o.title?`<div style="position:absolute;left:0;right:0;top:46px;text-align:center;font:800 34px/1 P;color:${DK.brassD};letter-spacing:2px">${o.title}</div>`:''}${body}</div>`,
    draw:(t,lt,oo)=>{rows.forEach(([tr],i)=>{const r=oo.el.querySelector('.rw'+i),k=clamp((t-tr)/.3);r.style.opacity=k;r.style.transform=`translateX(${(1-E.out(k))*-40}px)`;
      const c=clamp((t-tr-.25)/.25);r.querySelector('.ck').style.strokeDashoffset=40*(1-c);const bx=r.querySelector('.bx');bx.style.background=c>0?DK.mint:'transparent';bx.style.borderColor=c>0?DK.mint:DK.ink;
      bx.style.transform=`scale(${1+.3*Math.exp(-Math.max(0,t-tr-.25)*8)*(c>0)})`})}},o));
}

// ---------- 9. Rule book lying on the desk (navy hard cover, brass corners); a brass tab with the section pops out at tTab
function LEDGER(t0,t1,x,y,w,title,tab,tTab,o={}){
  const h=w*.62;
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:29,enter:'down',din:.5,sfx:'whoosh_deep',sfxv:.3,float:.12,rot:o.rot||-3,
    html:`<div style="position:relative;width:${w}px;height:${h}px">
      <div class="tb" style="position:absolute;right:${-w*.33}px;top:${h*.2}px;width:${w*.38}px;height:${h*.36}px;background:linear-gradient(90deg,${DK.brass},${DK.brassL});border-radius:0 16px 16px 0;display:flex;align-items:center;justify-content:flex-end;padding-right:16px;font:900 ${w*.07}px/1 P;color:${DK.ink};box-shadow:${DSH};white-space:nowrap">${tab}</div>
      <div style="position:absolute;inset:0;background:linear-gradient(160deg,#22396b,${DK.mat});border-radius:14px;box-shadow:${DSH};border-left:${w*.05}px solid #0f1c38">
       <div style="position:absolute;inset:${w*.05}px;border:3px solid rgba(201,166,111,.6);border-radius:8px"></div>
       <div style="position:absolute;left:${w*.08}px;right:${w*.03}px;top:50%;transform:translateY(-50%);text-align:center;color:${DK.brassL}">${title}</div>
       ${['left:-4px;top:-4px','right:-4px;top:-4px','right:-4px;bottom:-4px'].map(p=>`<div style="position:absolute;${p};width:${w*.08}px;height:${w*.08}px;background:${DK.brass};border-radius:6px"></div>`).join('')}</div></div>`,
    draw:(t,lt,oo)=>{const k=E.back(clamp((t-tTab)/.4));oo.el.querySelector('.tb').style.transform=`translateX(${(k-1)*w*.2}px)`;oo.el.querySelector('.tb').style.opacity=clamp((t-tTab)/.15)}},o));
}

// ---------- 10. Timeline ruler (wooden ruler with 0-12 month marks). fills: [[t, months, colour], ...]; flagShake [t0,t1]
function RULER(t0,t1,x,y,w,o={}){
  const ticks=[...Array(13)].map((_,i)=>`<div style="position:absolute;left:${4+i*(92/12)}%;top:0;width:4px;height:${i%6?28:46}px;background:${DK.ink};margin-left:-2px"></div><div style="position:absolute;left:${4+i*(92/12)}%;top:52px;width:60px;margin-left:-30px;text-align:center;font:800 26px/1 P;color:${DK.ink}">${i}</div>`).join('');
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:30,enter:'left',din:.55,sfx:'swoosh',sfxv:.5,float:0,rot:o.rot||0,
    html:`<div style="position:relative;width:${w}px;height:190px">
      <div style="position:absolute;left:0;right:0;top:0;height:120px;border-radius:12px;background:linear-gradient(180deg,${DK.woodL},${DK.wood});box-shadow:${DSH}">${ticks}
       <div style="position:absolute;right:22px;top:16px;font:700 22px/1 P;color:${DK.brassD}">महिने</div></div>
      <div style="position:absolute;left:4%;width:92%;top:136px;height:42px;border-radius:21px;background:rgba(13,23,41,.35)"><div class="fl" style="height:100%;width:0;border-radius:21px"></div></div>
      <div class="fg" style="position:absolute;top:96px;left:4%;transform-origin:bottom left;opacity:0"><svg viewBox="0 0 60 80" width="60"><rect x="4" y="0" width="5" height="80" fill="${DK.ink}"/><path d="M9 4 h44 l-10 14 l10 14 h-44z" fill="${DK.mint}"/></svg></div></div>`,
    draw:(t,lt,oo)=>{let m=0,col=DK.coral,ts=-1;for(const [tt,mm,cc] of (o.fills||[]))if(t>=tt){m=mm;col=cc;ts=tt}
      let prev=0;for(const [tt,mm] of (o.fills||[]))if(tt<ts)prev=mm;const v=lerp(prev,m,E.out(clamp((t-ts)/.6)));
      const f=oo.el.querySelector('.fl');f.style.width=(v/12*100)+'%';f.style.background=`linear-gradient(180deg,${col===DK.mint?DK.mintL:DK.coralL},${col})`;
      const fg=oo.el.querySelector('.fg');fg.style.opacity=m>0?1:0;fg.style.left=`calc(${4+v/12*92}% - 6px)`;
      let sh=0;if(o.flagShake&&t>=o.flagShake[0]&&t<o.flagShake[1])sh=Math.sin(t*28)*12;fg.style.transform=`rotate(${sh}deg)`}},o));
}

// ---------- 11. Desk calendar block that flips pages from..to between tA and tB
function CALBLOCK(t0,t1,x,y,w,from,to,tA,tB,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:31,enter:'pop',din:.4,sfx:'pop_ui',sfxv:.45,float:.15,
    html:`<div style="position:relative;width:${w}px;height:${w*1.05}px;perspective:800px">
      <div style="position:absolute;inset:0;background:${DK.paper};border-radius:16px;box-shadow:${DSH}"></div>
      <div style="position:absolute;left:0;right:0;top:0;height:${w*.28}px;background:${DK.coral};border-radius:16px 16px 0 0;text-align:center;font:800 ${w*.12}px/${w*.28}px P;color:#fff">${o.head||'वर्ष'}</div>
      <div class="n" style="position:absolute;left:0;right:0;top:${w*.3}px;text-align:center;font:900 ${w*.5}px/1.3 P;color:${DK.ink};transform-origin:top center">${from}</div></div>`,
    draw:(t,lt,oo)=>{const p=clamp((t-tA)/(tB-tA));const v=Math.round(lerp(from,to,p));const n=oo.el.querySelector('.n');if(n.textContent!=String(v)){n.textContent=v}
      const fr=(lerp(from,to,p)%1);n.style.transform=p>0&&p<1?`rotateX(${fr*70}deg)`:''}},o));
}

// ---------- 12. Court order sheet (generic seal: scales of justice drawn, not an official emblem)
function COURTSHEET(t0,t1,x,y,w,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:30,enter:'down',din:.5,sfx:'whoosh_deep',sfxv:.3,float:.12,rot:o.rot||2,
    html:`<div style="position:relative;background:${DK.ivory};border-radius:8px;padding:${w*.08}px ${w*.08}px ${w*.06}px;box-shadow:${DSH};text-align:center">
      <svg viewBox="0 0 120 100" width="${w*.2}"><circle cx="60" cy="50" r="46" fill="none" stroke="${DK.brassD}" stroke-width="4"/><path d="M60 22v52M36 34h48M44 74h32" stroke="${DK.brassD}" stroke-width="5" stroke-linecap="round"/><path d="M28 56l8-22 8 22zM76 56l8-22 8 22z" fill="none" stroke="${DK.brassD}" stroke-width="4" stroke-linejoin="round"/><path d="M26 56h20M74 56h20" stroke="${DK.brassD}" stroke-width="4"/></svg>
      <div style="font:900 ${w*.085}px/1.25 P;color:${DK.ink};margin-top:8px">${o.title||'सर्वोच्च न्यायालय'}</div>
      <div style="font:700 ${w*.045}px/1 P;color:${DK.mut};margin:6px 0 14px;letter-spacing:2px">${o.sub||'SUPREME COURT OF INDIA'}</div>
      <div style="display:inline-block;background:${DK.mat};color:${DK.brassL};font:800 ${w*.06}px/1 P;padding:14px 26px 10px;border-radius:999px">${o.date||''}</div>
      ${[0,1,2].map(i=>`<div style="height:6px;margin:${w*.035}px ${[6,12,22][i]}% 0;background:#e2d9c6;border-radius:3px"></div>`).join('')}
      ${o.tag?`<div class="tg" style="position:absolute;right:${w*.06}px;bottom:${w*.06}px;transform:rotate(-6deg);opacity:0;font:800 ${w*.065}px/1 P;color:${DK.coral};border:4px solid ${DK.coral};border-radius:10px;padding:10px 16px 6px;background:#fff">${o.tag[1]}<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="position:absolute;inset:-4px;width:calc(100% + 8px);height:calc(100% + 8px);overflow:visible"><path class="x" d="M0 20 L100 20" stroke="${DK.ink}" stroke-width="6" stroke-dasharray="100" stroke-dashoffset="100" vector-effect="non-scaling-stroke"/></svg></div>`:''}</div>`,
    draw:(t,lt,oo)=>{if(!o.tag)return;const tg=oo.el.querySelector('.tg');tg.style.opacity=clamp((t-o.tag[0])/.25);const x=E.out(clamp((t-o.tag[2])/.3));tg.querySelector('.x').style.strokeDashoffset=100*(1-x)}},o));
}

// ---------- 13. Receipt that prints line by line: lines [[t, leftHtml, rightHtml, colour], ...]; counter: {line, from, to, t0, t1, fmt}
function RECEIPT(t0,t1,x,y,w,lines,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:32,enter:'up',din:.45,sfx:'pop_ui',sfxv:.4,float:.1,
    html:`<div style="position:relative;background:${DK.ivory};padding:30px 40px 46px;box-shadow:${DSH};-webkit-mask:linear-gradient(#000,#000) top/100% calc(100% - 16px) no-repeat,radial-gradient(circle at 50% 0,transparent 9px,#000 10px) bottom/24px 16px repeat-x">
      <div style="text-align:center;font:800 28px/1 P;color:${DK.mut};letter-spacing:4px;margin-bottom:10px">${o.head||'REFUND'}</div>
      ${lines.map(([t,l,r,c],i)=>`<div class="ln ln${i}" style="display:flex;justify-content:space-between;align-items:baseline;gap:20px;border-top:3px dashed #d8ccb4;padding:20px 0 14px;opacity:0;color:${c||DK.ink}"><span style="font:700 ${o.fs||38}px/1.15 P;white-space:nowrap">${l}</span><span class="rv" style="font:900 ${(o.fs||38)*1.25}px/1 P;white-space:nowrap">${r}</span></div>`).join('')}</div>`,
    draw:(t,lt,oo)=>{lines.forEach(([tl],i)=>{const e=oo.el.querySelector('.ln'+i),k=clamp((t-tl)/.25);e.style.opacity=k;e.style.transform=`translateY(${(1-k)*-14}px)`});
      if(o.counter){const c=o.counter,v=lerp(c.from,c.to,E.out(clamp((t-c.t0)/(c.t1-c.t0))));const s=c.fmt(v),e=oo.el.querySelector('.ln'+c.line+' .rv');if(e.textContent!==s)e.textContent=s}}},o));
}

// ---------- 14. Laptop corner with a token chip on screen; agreement folder (optional clip at tClip); reason chip
function LAPTOP(t0,t1,x,y,w,screenHtml,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:31,enter:'left',din:.5,sfx:'swoosh',sfxv:.45,float:.1,rot:o.rot||-6,
    html:`<div style="position:relative;width:${w}px;height:${w*.7}px;background:linear-gradient(160deg,#3a4256,#1f2533);border-radius:22px;padding:${w*.05}px;box-shadow:${DSH}">
      <div style="width:100%;height:100%;border-radius:10px;background:linear-gradient(180deg,#f4f7fb,#dde6f2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:${DK.ink}">${screenHtml}</div></div>`},o));
}
function FOLDER(t0,t1,x,y,w,label,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:26,enter:'left',din:.55,sfx:'swoosh',sfxv:.5,float:.12,rot:o.rot||-5,
    html:`<div style="position:relative;width:${w}px;height:${w*1.25}px">
      <div style="position:absolute;left:0;top:0;width:${w*.42}px;height:${w*.12}px;background:#c79b5a;border-radius:12px 12px 0 0"></div>
      <div style="position:absolute;left:0;right:0;top:${w*.09}px;bottom:0;background:linear-gradient(160deg,#e3b878,#c99a55);border-radius:4px 14px 14px 14px;box-shadow:${DSH}">
       <div style="position:absolute;left:${w*.1}px;right:${w*.1}px;top:${w*.22}px;background:${DK.ivory};border-radius:8px;padding:${w*.05}px;text-align:center;font:800 ${Math.max(26,w*.075)}px/1.25 P;color:${DK.ink}">${label}</div>
       ${[0,1,2,3].map(i=>`<div style="position:absolute;left:${w*.12}px;right:${w*(.12+i%2*.15)}px;top:${w*(.62+i*.1)}px;height:5px;background:rgba(90,60,20,.25);border-radius:3px"></div>`).join('')}</div>
      <div class="clip" style="position:absolute;right:${w*.12}px;top:${w*.02}px;opacity:0"><svg viewBox="0 0 40 110" width="${w*.12}"><path d="M10 100V22a10 10 0 0 1 20 0v70a6 6 0 0 1-12 0V30" fill="none" stroke="${DK.brassD}" stroke-width="6" stroke-linecap="round"/></svg></div></div>`,
    draw:(t,lt,oo)=>{if(o.tClip===undefined)return;const k=E.back2(clamp((t-o.tClip)/.35));const c=oo.el.querySelector('.clip');c.style.opacity=clamp((t-o.tClip)/.1);c.style.transform=`translateY(${(1-k)*-60}px)`}},o));
}
function TAGCHIP(t0,t1,x,y,html,o={}){
  return A(Object.assign({t0,t1,x,y,w:o.w||420,cls:'chipw noshadow',z:40,enter:'pop',din:.35,sfx:'pop_ui',sfxv:.4,float:.25,rot:o.rot||0,
    html:`<span style="display:inline-block;background:${o.bg||DK.ivory};color:${o.col||DK.ink};border:4px solid ${o.bd||DK.brass};font:800 ${o.fs||36}px/1 P;padding:16px 26px 12px;border-radius:14px;white-space:nowrap;box-shadow:${DSH}">${html}</span>`},o));
}
