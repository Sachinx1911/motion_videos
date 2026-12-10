// ===================== SRS Dwell shared element library: HOME / FAMILY / LAW (LOOK_REMIX.md §3) =====================
// First used in reel_gift_deed_cancel (2 Dec 2026, "Ghar at dusk" look). Needs engine.js (A, E, clamp, lerp, sfx, rnd, HOOKS).
// Copy into a reel's site/ folder and load after lib.js. Every element is restyle-able through options, so the next reel
// can use the same drawing in a different colour / role instead of copying it.
const HM={sky0:'#0e1a35',sky1:'#16284d',sky2:'#3d5a94',far:'#21345d',mid:'#172a4f',ground:'#0b1427',
  mari:'#f2a93b',mariL:'#ffd27a',mariD:'#b8741a',coral:'#e8382a',coralL:'#ff6a55',ivory:'#faf7f2',ink:'#0d1729',
  wall:'#efe4d0',wallS:'#d6c4a5',wood:'#6b4423',woodL:'#8a5a30',mut:'#8f98ad'};

// pass the common item options (enter/exit/sound/z) from an element's options to its A() item
const PASS=o=>Object.fromEntries(['enter','din','exit','dout','float','sfx','sfxv','z','moves'].filter(k=>k in o).map(k=>[k,o[k]]));

// ---------- 1. Evening city (canvas, behind everything): sky, far + mid skylines with living windows, lamp motes, family-tree corners
function CITY(o={}){
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;cv.style.cssText='position:absolute;left:0;top:0';
  document.getElementById('bgs').appendChild(cv);const c=cv.getContext('2d');
  const R=rnd(o.seed||23),ground=o.ground||1660;
  const layer=(n,wMin,wMax,hMin,hMax,win)=>{const b=[];let x=0;while(x<2400){const w=wMin+R()*(wMax-wMin),h=hMin+R()*(hMax-hMin);
    const ws=[];for(let yy=ground-h+30;yy<ground-30;yy+=win[1]+win[3])for(let xx=x+14;xx<x+w-win[0]-8;xx+=win[0]+win[2])ws.push({x:xx,y:yy,on:R(),ph:R()*40,per:4+R()*9});
    b.push({x,w,h,ws,tank:R()<.35});x+=w+6+R()*20}return b};
  const FAR=layer(0,70,150,260,640,[8,10,9,12]),MID=layer(0,140,260,180,460,[16,20,14,18]);
  const STARS=[...Array(70)].map(()=>({x:R()*1080,y:R()*700,r:.6+R()*1.6,ph:R()*9}));
  const MOTES=[...Array(46)].map(()=>({x:R()*1080,y:R()*1920,r:1.5+R()*3.5,s:10+R()*28,ph:R()*9,a:.15+R()*.35}));
  const st={blur:0,dim:0,on:1};
  function draw(t){
    c.clearRect(0,0,1080,1920);if(!st.on)return;
    const g=c.createLinearGradient(0,0,0,ground);g.addColorStop(0,HM.sky0);g.addColorStop(.55,HM.sky1);g.addColorStop(1,HM.sky2);c.fillStyle=g;c.fillRect(0,0,1080,1920);
    const hg=c.createRadialGradient(540,ground,0,540,ground,900);hg.addColorStop(0,'rgba(242,169,59,.30)');hg.addColorStop(1,'rgba(242,169,59,0)');c.fillStyle=hg;c.fillRect(0,0,1080,1920);
    for(const s of STARS){c.globalAlpha=.25+.35*Math.max(0,Math.sin(t*1.3+s.ph));c.fillStyle='#dfe6ff';c.beginPath();c.arc(s.x,s.y,s.r,0,7);c.fill()}c.globalAlpha=1;
    const sky=(L,col,wcol,sp,dark)=>{const off=(t*sp)%2400;for(const b of L){for(const k of [0,2400]){const bx=b.x-off+k-300;if(bx>1100||bx+b.w<-20)continue;
      c.fillStyle=col;c.fillRect(bx,ground-b.h,b.w,b.h+4);if(b.tank){c.fillRect(bx+b.w*.3,ground-b.h-26,b.w*.28,26)}
      for(const w of b.ws){const lit=((Math.floor((t+w.ph)/w.per)*7919+Math.floor(w.ph*100))%100)/100<(.42+.25*w.on);if(!lit)continue;
        c.fillStyle=wcol;c.globalAlpha=dark;c.fillRect(w.x-off+k-300,w.y,...(sp>6?[16,20]:[8,10]))}c.globalAlpha=1}}};
    sky(FAR,HM.far,'#ffcf7a',3.2,.55);sky(MID,HM.mid,HM.mariL,7.5,.85);
    c.fillStyle=HM.ground;c.fillRect(0,ground,1080,1920-ground);
    for(const m of MOTES){const y=((m.y-t*m.s)%2000+2000)%2000-40,x=m.x+Math.sin(t*.4+m.ph)*24;const a=m.a*(.6+.4*Math.sin(t*1.7+m.ph));
      const rg=c.createRadialGradient(x,y,0,x,y,m.r*3);rg.addColorStop(0,`rgba(255,210,122,${a})`);rg.addColorStop(1,'rgba(255,210,122,0)');c.fillStyle=rg;c.beginPath();c.arc(x,y,m.r*3,0,7);c.fill()}
    // family-tree corner lines: a small dotted tree draws itself in one corner every 7 s, then fades
    const k=Math.floor(t/7),p=(t%7)/7,corner=[[70,560,1],[1010,1560,-1],[70,1560,1],[1010,560,-1]][k%4];
    const a=Math.min(1,p*4)*Math.min(1,(1-p)*3)*.35;c.save();c.strokeStyle=`rgba(242,169,59,${a})`;c.fillStyle=`rgba(242,169,59,${a})`;c.lineWidth=3;c.setLineDash([4,9]);
    const [cx,cy,d]=corner,L=Math.min(1,p*2.2);const seg=[[0,0,0,-120],[0,-120,60*d,-190],[0,-120,-30*d,-200],[60*d,-190,110*d,-230],[60*d,-190,70*d,-270]];
    seg.forEach((s,i)=>{const q=clamp(L*seg.length-i);if(q<=0)return;c.beginPath();c.moveTo(cx+s[0],cy+s[1]);c.lineTo(cx+lerp(s[0],s[2],q),cy+lerp(s[1],s[3],q));c.stroke();if(q>=1){c.beginPath();c.arc(cx+s[2],cy+s[3],6,0,7);c.fill()}});
    c.restore();
    cv.style.filter=st.blur>.2?`blur(${st.blur}px) brightness(${1-st.dim})`:(st.dim?`brightness(${1-st.dim})`:'');
  }
  HOOKS.push(t=>{if(o.fx)Object.assign(st,o.fx(t));draw(t)});
  return st;
}

// ---------- 2. Society building with name plate, lit windows, parents at a window, ribbon + bow
// o: plate [[t,'text'],...], wrap t (ribbon wraps), untie t (ribbon flies off), dim [t0,t1] (parents' window light low), night (all windows on)
function HOUSE(t0,t1,x,y,w,o={}){
  const id='h'+ITEMS.length,R=rnd(o.seed||5);const win=[];
  for(let f=0;f<4;f++)for(let i=0;i<3;i++){const wx=120+i*140,wy=210+f*120;win.push({wx,wy,par:f===1&&i===0,on:o.night?1:R()<.7,ph:R()*30})}
  const W=win.map((q,k)=>`<g class="w${k}"><rect x="${q.wx}" y="${q.wy}" width="88" height="78" rx="6" fill="${q.on?'url(#'+id+'wl)':'#24365e'}"/>${q.par?`<g fill="#1a2440"><circle cx="${q.wx+30}" cy="${q.wy+36}" r="10"/><path d="M${q.wx+16} ${q.wy+78}c0-18 6-28 14-28s14 10 14 28z"/><circle cx="${q.wx+60}" cy="${q.wy+34}" r="11"/><path d="M${q.wx+45} ${q.wy+78}c0-20 6-30 15-30s15 10 15 30z"/></g>`:''}<rect x="${q.wx-6}" y="${q.wy+78}" width="100" height="10" rx="3" fill="${HM.wallS}"/><path d="M${q.wx} ${q.wy+92}h88M${q.wx} ${q.wy+104}h88M${q.wx+14} ${q.wy+90}v20M${q.wx+44} ${q.wy+90}v20M${q.wx+74} ${q.wy+90}v20" stroke="#8c7a5c" stroke-width="3"/></g>`).join('');
  const svg=`<svg viewBox="0 0 600 760" width="${w}" height="${w*760/600}" style="display:block;overflow:visible">
   <defs><linearGradient id="${id}wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HM.mariL}"/><stop offset="1" stop-color="${HM.mari}"/></linearGradient>
   <radialGradient id="${id}gl"><stop offset="0" stop-color="rgba(255,190,90,.55)"/><stop offset="1" stop-color="rgba(255,190,90,0)"/></radialGradient></defs>
   <ellipse cx="300" cy="730" rx="360" ry="120" fill="url(#${id}gl)"/>
   <rect x="250" y="40" width="110" height="80" rx="6" fill="${HM.wallS}"/><rect x="262" y="26" width="86" height="18" rx="4" fill="#bfae8e"/>
   <rect x="80" y="150" width="440" height="570" fill="${HM.wall}"/><rect x="440" y="150" width="80" height="570" fill="${HM.wallS}" opacity=".55"/>
   <rect x="66" y="124" width="468" height="32" rx="6" fill="${HM.wallS}"/>
   ${W}
   <rect x="230" y="660" width="140" height="18" rx="4" fill="${HM.wallS}"/>
   <g class="door"><rect x="262" y="600" width="76" height="120" rx="6" fill="${HM.wood}"/><rect x="270" y="610" width="60" height="100" rx="4" fill="none" stroke="${HM.woodL}" stroke-width="4"/><circle cx="322" cy="664" r="5" fill="${HM.mariL}"/></g>
   <rect x="40" y="716" width="520" height="14" rx="5" fill="#2a3a5c"/>
   <g class="rib" opacity="0"><path class="rv" d="M300 120 V720" stroke="${HM.coral}" stroke-width="34" fill="none"/><path class="rh" d="M80 470 H520" stroke="${HM.coral}" stroke-width="34" fill="none"/>
    <path class="rv2" d="M300 120 V720" stroke="${HM.coralL}" stroke-width="8" fill="none" stroke-dasharray="1 0"/>
    <g class="bow" transform="translate(300 110)"><path d="M0 0 C-80 -70 -120 10 -10 8 Z M0 0 C80 -70 120 10 10 8 Z" fill="${HM.coral}" stroke="#a51f14" stroke-width="5"/><path d="M-6 6 L-40 70 L-20 66 L-10 84 Z M6 6 L40 70 L20 66 L10 84 Z" fill="${HM.coralL}"/><circle r="16" fill="#c22a1d"/></g></g>
  </svg>`;
  const plate=`<div class="pl" style="position:absolute;left:50%;top:${w*(570/760)*760/600}px;transform:translateX(-50%);perspective:600px"><div class="pli" style="background:${HM.ivory};border:4px solid ${HM.mari};border-radius:12px;padding:8px 22px 4px;font:800 ${Math.round(w*.06)}px/1.2 P;color:${HM.ink};white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.35)"></div></div>`;
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:20,enter:'rise',din:.6,float:0,html:`<div style="position:relative">${svg}${o.plate?plate:''}</div>`,
    draw:(t,lt,oo)=>{
      const el=oo.el;
      if(o.plate){let txt=o.plate[0][1],ts=o.plate[0][0];for(const [tt,h] of o.plate)if(t>=tt){txt=h;ts=tt}
        const pi=el.querySelector('.pli');if(oo.pt!==txt){pi.textContent=txt;oo.pt=txt}const fp=clamp((t-ts)/.4);pi.style.transform=ts>t0+.05&&fp<1?`rotateX(${Math.sin(fp*Math.PI)*90}deg)`:''}
      win.forEach((q,k)=>{const g=el.querySelector('.w'+k);let a=q.on?(.86+.14*Math.sin(t*2.1+q.ph)):1;
        if(q.par&&o.dim){const d=Math.min(clamp((t-o.dim[0])/.5),1-clamp((t-o.dim[1])/.5));a*=1-.62*d}g.style.opacity=a});
      const rb=el.querySelector('.rib');
      if(o.wrap!==undefined&&t>=o.wrap){const p=E.out(clamp((t-o.wrap)/.7));rb.setAttribute('opacity',1);
        for(const [c,L] of [['.rv',600],['.rh',440],['.rv2',600]]){const pa=el.querySelector(c);pa.style.strokeDasharray=L;pa.style.strokeDashoffset=L*(1-p)}
        const bw=el.querySelector('.bow');const bp=E.back2(clamp((t-o.wrap-.45)/.4));let tr=`translate(300 110) scale(${bp})`;
        if(o.untie!==undefined&&t>=o.untie){const u=E.inout(clamp((t-o.untie)/.8));tr=`translate(${300+u*420} ${110-u*520}) rotate(${u*260}) scale(${1-u*.4})`;rb.setAttribute('opacity',1-u)}
        else rb.setAttribute('opacity',1);
        bw.setAttribute('transform',tr);
        if(o.untie!==undefined&&t>=o.untie){const u=E.inout(clamp((t-o.untie)/.6));for(const c of ['.rv','.rh','.rv2'])el.querySelector(c).style.transform=`translateY(${-u*300}px)`}
      } else rb.setAttribute('opacity',0);
      if(o.door){const d=E.out(clamp((t-o.door)/.5));el.querySelector('.door').style.transform=`translateX(${-d*58}px) scaleX(${1-d*.75})`;el.querySelector('.door').style.transformOrigin='262px 660px'}
    }},PASS(o),o.extra||{}));
}

// ---------- 3. Door transition: two wooden doors close over the frame, then swing open into the next scene with warm light
function DOOR(t,o={}){
  const panel=(side)=>{const pos=side==='l'?'left':'right';return `<div class="${side}" style="position:absolute;top:0;${pos}:0;width:540px;height:1920px;transform-origin:${pos} center;background:linear-gradient(${side==='l'?90:270}deg,#4f3118,${HM.wood} 60%,#7d522c);box-shadow:inset 0 0 0 10px #3c2512">
    <div style="position:absolute;left:60px;right:60px;top:120px;height:720px;border:8px solid ${HM.mariD};border-radius:18px"></div><div style="position:absolute;left:60px;right:60px;top:960px;height:820px;border:8px solid ${HM.mariD};border-radius:18px"></div>
    <div style="position:absolute;${side==='l'?'right':'left'}:40px;top:900px;width:34px;height:110px;border-radius:17px;background:${HM.mariL};box-shadow:0 0 30px rgba(255,210,122,.6)"></div></div>`};
  A({t0:t-.42,t1:t+.6,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:720,
    html:`<div style="position:relative;width:1080px;height:1920px;perspective:2200px"><div class="lt" style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(255,214,140,.95),rgba(255,180,80,.35) 40%,rgba(255,180,80,0) 70%);opacity:0"></div>${panel('l')}${panel('r')}</div>`,
    draw:(tt,lt,it)=>{const cl=E.inout(clamp((tt-(t-.42))/.36)),op=E.in3(clamp((tt-(t+.04))/.5));
      const ang=cl<1?(1-cl)*95:op*105;it.el.querySelector('.l').style.transform=`rotateY(${ang}deg)`;it.el.querySelector('.r').style.transform=`rotateY(${-ang}deg)`;
      it.el.querySelector('.lt').style.opacity=tt>t?Math.sin(clamp((tt-t)/.6)*Math.PI)*.9:0}});
  sfx(t-.4,'swoosh',.6);sfx(t-.04,'thud',.45);sfx(t+.08,'whoosh_deep',.4);if(o.punch!==false)punch(t+.1,.05);
}

// ---------- 4. Ribbon wipe: one coral ribbon with a soft edge sweeps diagonally across the frame
function RIBBON_WIPE(t,col=HM.coral){
  A({t0:t-.45,t1:t+.5,x:540,y:960,w:3000,cls:'noshadow',enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:720,rot:-24,
    html:`<div style="height:900px;background:linear-gradient(180deg,${HM.coralL},${col} 20%,${col} 80%,#a51f14);box-shadow:0 0 80px rgba(0,0,0,.5)"><div style="height:16px;margin-top:120px;background:${HM.mariL};opacity:.8"></div><div style="height:16px;margin-top:600px;background:${HM.mariL};opacity:.8"></div></div>`,
    fn:(tt,lt)=>({dx:lerp(-3200,3200,E.inout(clamp(lt/.95)))})});
  sfx(t-.4,'swoosh',.8);punch(t,.04);
}

// ---------- 5. Arched "window" card (ivory, marigold outline). n = small number badge
function WCARD(t0,t1,x,y,w,inner,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:40,enter:'up',din:.45,sfx:'pop_ui',sfxv:.45,float:.25,
    html:`<div style="position:relative;background:${o.bg||HM.ivory};border:5px solid ${HM.mari};border-radius:${w/2}px ${w/2}px 28px 28px;padding:${o.pad||'70px 26px 30px'};text-align:center;color:${HM.ink};box-shadow:0 24px 50px rgba(0,0,0,.45),0 0 0 10px rgba(242,169,59,.12)">
      ${o.n?`<div style="position:absolute;left:50%;top:-34px;transform:translateX(-50%);width:68px;height:68px;border-radius:50%;background:${HM.mari};color:${HM.ink};font:900 40px/68px P;box-shadow:0 6px 16px rgba(0,0,0,.35)">${o.n}</div>`:''}${inner}</div>`},o));
}

// ---------- 6. Law book that opens (left page = act, right page = section, appears at tSec)
function BOOK(t0,t1,x,y,w,left,right,tSec,o={}){
  const h=w*.62;
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:30,enter:'up',din:.5,sfx:'whoosh_deep',sfxv:.3,float:.2,
    html:`<div style="position:relative;width:${w}px;height:${h}px;perspective:1600px">
      <div style="position:absolute;inset:-14px -18px -22px;background:#5a2d1a;border-radius:18px;box-shadow:0 26px 50px rgba(0,0,0,.5)"></div>
      <div style="position:absolute;left:0;top:0;width:50%;height:100%;background:linear-gradient(90deg,#f3ead8,${HM.ivory});border-radius:10px 0 0 10px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:${HM.ink};text-align:center">${left}</div>
      <div class="rp" style="position:absolute;left:50%;top:0;width:50%;height:100%;transform-origin:left center;background:linear-gradient(270deg,#f3ead8,${HM.ivory});border-radius:0 10px 10px 0;display:flex;flex-direction:column;justify-content:center;align-items:center;color:${HM.ink};text-align:center"><div class="sec" style="opacity:0">${right}</div></div>
      <div style="position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:rgba(0,0,0,.18)"></div></div>`,
    draw:(t,lt,oo)=>{const p=E.out(clamp((lt-.15)/.6));oo.el.querySelector('.rp').style.transform=`rotateY(${(1-p)*-160}deg)`;
      const s=oo.el.querySelector('.sec'),k=clamp((t-tSec)/.3);s.style.opacity=k;s.style.transform=`scale(${1+.35*Math.exp(-Math.max(0,t-tSec)*6)*(k>0)})`}},o));
}

// ---------- 7. Deed scroll. o: title, lines (n), blank (index of the glowing empty line), cursorUntil, fill [t,html] (dotted fill on the blank),
//            write [t0,dur,html] (handwritten line wiping in), hl t (highlighter sweep on the written line), tear t (splits in two), stamp [t,text]
function SCROLL(t0,t1,x,y,w,o={}){
  const n=o.lines||5,lh=Math.round(w*.075);
  const lines=[...Array(n)].map((_,i)=>i===o.blank?`<div class="bl" style="position:relative;height:${lh}px;margin:${lh*.35}px 0;border-bottom:4px dashed ${HM.mari};"><span class="cur" style="position:absolute;left:4px;bottom:6px;width:5px;height:${lh*.8}px;background:${HM.coral}"></span><span class="fl" style="position:absolute;left:0;bottom:6px;font:700 ${Math.round(lh*.62)}px/1 P;color:${HM.mariD};white-space:nowrap;opacity:0">${o.fill?o.fill[1]:''}</span></div>`
    :i===o.writeLine?`<div style="position:relative;height:${lh}px;margin:${lh*.35}px 0"><span class="hl" style="position:absolute;left:-6px;right:-6px;bottom:2px;height:${lh*.62}px;background:rgba(255,210,122,.85);transform-origin:left;transform:scaleX(0);border-radius:6px"></span><span class="wr" style="position:absolute;left:0;bottom:6px;font:700 ${Math.round(lh*.6)}px/1 P;color:${HM.ink};white-space:nowrap;clip-path:inset(0 100% 0 0)">${o.write?o.write[2]:''}</span><span class="pen" style="position:absolute;bottom:0;left:0;opacity:0">${PEN(lh*2.4)}</span></div>`
    :`<div style="height:${lh*.42}px;margin:${lh*.62}px 0;background:#d8ccb4;border-radius:6px;width:${[96,88,92,70,84][i%5]}%"></div>`).join('');
  const half=(side)=>`<div class="${side}" style="position:absolute;inset:0;clip-path:${side==='a'?'polygon(0 0,52% 0,47% 22%,54% 45%,46% 68%,53% 100%,0 100%)':'polygon(52% 0,100% 0,100% 100%,53% 100%,46% 68%,54% 45%,47% 22%)'}">
      <div style="position:absolute;inset:${w*.06}px 0;background:linear-gradient(180deg,#fbf3e2,${HM.ivory} 30%,#f1e6cf);box-shadow:0 20px 50px rgba(0,0,0,.45)"></div>
      <div style="position:absolute;left:${w*.09}px;right:${w*.09}px;top:${w*.13}px"><div style="font:800 ${Math.round(w*.062)}px/1.2 P;color:${HM.ink};text-align:center;letter-spacing:1px">${o.title||'GIFT DEED · बक्षीसपत्र'}</div><div style="height:3px;background:${HM.mari};margin:${lh*.3}px 18% ${lh*.2}px"></div>${lines}</div></div>`;
  const H=w*.06*2+w*.2+n*lh*1.7+lh;
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:30,enter:'up',din:.5,sfx:'swoosh',sfxv:.5,float:.2,
    html:`<div style="position:relative;width:${w}px;height:${H}px">${half('a')}${half('b')}
      <div style="position:absolute;left:-14px;right:-14px;top:0;height:${w*.075}px;border-radius:${w*.04}px;background:linear-gradient(180deg,#e6d3ad,#c9ad7c 60%,#a98b5b);box-shadow:0 6px 12px rgba(0,0,0,.3)"></div>
      <div style="position:absolute;left:-14px;right:-14px;bottom:0;height:${w*.075}px;border-radius:${w*.04}px;background:linear-gradient(180deg,#e6d3ad,#c9ad7c 60%,#a98b5b);box-shadow:0 6px 12px rgba(0,0,0,.3)"></div>
      <div class="st" style="position:absolute;left:50%;top:58%;transform:translate(-50%,-50%) rotate(-8deg);opacity:0;white-space:nowrap"><span style="display:inline-block;border:9px solid ${HM.coral};color:${HM.coral};border-radius:16px;padding:12px 26px 6px;font:900 ${Math.round(w*.095)}px/1.1 P;background:rgba(250,247,242,.85)">${o.stamp?o.stamp[1]:''}</span></div></div>`,
    draw:(t,lt,oo)=>{const el=oo.el;
      const c=el.querySelector('.cur');if(c)c.style.opacity=(o.cursorUntil===undefined||t<o.cursorUntil)&&Math.floor(t*2.6)%2===0?1:0;
      const f=el.querySelector('.fl');if(f&&o.fill){const p=clamp((t-o.fill[0])/.5);f.style.opacity=p;f.style.clipPath=`inset(0 ${(1-E.out(p))*100}% 0 0)`}
      const wr=el.querySelector('.wr');if(wr&&o.write){const p=clamp((t-o.write[0])/o.write[1]);wr.style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`;const pen=el.querySelector('.pen');pen.style.opacity=p>0&&p<1?1:0;pen.style.left=(wr.offsetWidth*p-8)+'px'}
      const hl=el.querySelector('.hl');if(hl&&o.hl!==undefined){hl.style.transform=`scaleX(${E.out(clamp((t-o.hl)/.45))})`}
      if(o.stamp){const s=el.querySelector('.st'),p=clamp((t-o.stamp[0])/.28);s.style.opacity=p;s.style.transform=`translate(-50%,-50%) rotate(-8deg) scale(${lerp(2.6,1,E.out(p))})`}
      if(o.tear!==undefined){const p=E.inout(clamp((t-o.tear)/.6));el.querySelector('.a').style.transform=`translate(${-p*90}px,${p*40}px) rotate(${-p*9}deg)`;el.querySelector('.b').style.transform=`translate(${p*90}px,${p*55}px) rotate(${p*8}deg)`}
    }},PASS(o),o.extra||{}));
}
function PEN(h){return `<svg viewBox="0 0 40 120" height="${h}" style="display:block;transform:translate(-6px,-${h*.86}px) rotate(28deg);transform-origin:bottom left"><path d="M12 4h16v84l-8 26-8-26z" fill="${HM.ink}"/><path d="M12 4h16v18H12z" fill="${HM.mari}"/><path d="M14 88h12l-6 20z" fill="#d9c9ad"/></svg>`}

// ---------- 8. Court card (illustrated building on a navy card). kind: 'hc' (gothic arches + tower) | 'sc' (dome + pillars)
function COURT(t0,t1,x,y,w,kind,label,date,o={}){
  const art=kind==='sc'?`<svg viewBox="0 0 300 200" width="100%"><path d="M150 20c-48 0-78 30-82 66h164c-4-36-34-66-82-66z" fill="${HM.mari}"/><rect x="140" y="4" width="20" height="20" rx="4" fill="${HM.mariL}"/><rect x="50" y="86" width="200" height="16" fill="${HM.mariL}"/>${[0,1,2,3,4,5].map(i=>`<rect x="${64+i*32}" y="104" width="14" height="66" fill="${HM.ivory}"/>`).join('')}<rect x="36" y="170" width="228" height="14" fill="${HM.mariL}"/><rect x="24" y="184" width="252" height="12" fill="${HM.mari}"/></svg>`
   :`<svg viewBox="0 0 300 200" width="100%"><rect x="130" y="10" width="40" height="80" fill="${HM.mari}"/><path d="M130 10l20-10 20 10z" fill="${HM.mariL}"/><rect x="30" y="70" width="240" height="114" fill="${HM.ivory}"/><path d="M24 74l126-40 126 40z" fill="${HM.mari}"/>${[0,1,2,3,4].map(i=>`<path d="M${50+i*44} 180v-56a18 18 0 0 1 36 0v56z" fill="${HM.sky1}"/>`).join('')}<rect x="20" y="182" width="260" height="14" fill="${HM.mari}"/></svg>`;
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:34,enter:'rise',din:.55,sfx:'whoosh_deep',sfxv:.35,float:.25,
    html:`<div style="background:linear-gradient(160deg,rgba(23,40,79,.96),rgba(13,23,41,.96));border:4px solid ${HM.mari};border-radius:${w/2}px ${w/2}px 30px 30px;padding:${w*.14}px ${w*.12}px ${w*.06}px;text-align:center;box-shadow:0 26px 60px rgba(0,0,0,.5)">
      <div style="width:78%;margin:0 auto">${art}</div><div style="font:800 ${Math.round(w*.085)}px/1.2 P;color:#fff;margin-top:14px;white-space:nowrap">${label}</div>
      <div style="display:inline-block;margin-top:12px;background:${HM.mari};color:${HM.ink};font:800 ${Math.round(w*.068)}px/1 P;padding:12px 22px 8px;border-radius:999px;white-space:nowrap">${date}</div></div>`},o));
}

// ---------- 9. Small silhouettes and objects
const SIL={
  mother:(w=160,c='#f3e6cf')=>`<svg viewBox="0 0 100 160" width="${w}"><circle cx="50" cy="30" r="20" fill="${c}"/><path d="M33 22c4-16 30-16 34 0-6-6-28-6-34 0z" fill="#cbb48c"/><path d="M14 158c0-50 14-90 36-90s36 40 36 90z" fill="${c}"/><path d="M30 80c10 22 30 22 40 0l8 78H22z" fill="${HM.mari}" opacity=".85"/></svg>`,
  lawyer:(w=200,c='#f3e6cf')=>`<svg viewBox="0 0 120 170" width="${w}"><circle cx="60" cy="34" r="22" fill="${c}"/><path d="M12 168c0-54 20-96 48-96s48 42 48 96z" fill="#1c1c24"/><path d="M48 74l12 30 12-30z" fill="#fff"/><path d="M54 100h12v8H54z" fill="#fff"/><rect x="82" y="112" width="34" height="44" rx="5" fill="#5a3a1f"/><rect x="92" y="106" width="14" height="8" rx="3" fill="#5a3a1f"/></svg>`,
  key:(w=150)=>`<svg viewBox="0 0 160 70" width="${w}"><circle cx="34" cy="35" r="26" fill="none" stroke="${HM.mariL}" stroke-width="12"/><path d="M58 35h92v14h-14v-14M118 35v12" stroke="${HM.mariL}" stroke-width="12" fill="none" stroke-linejoin="round"/></svg>`,
  pin:(w=110)=>`<svg viewBox="0 0 80 110" width="${w}"><path d="M40 106C40 106 6 64 6 40a34 34 0 0 1 68 0c0 24-34 66-34 66z" fill="${HM.coral}" stroke="#fff" stroke-width="5"/><circle cx="40" cy="40" r="13" fill="#fff"/></svg>`,
  home:(w=110)=>`<svg viewBox="0 0 100 100" width="${w}"><path d="M10 48 L50 12 L90 48 V92 H10 Z" fill="${HM.mari}" stroke="#fff" stroke-width="5"/><rect x="40" y="60" width="20" height="32" fill="${HM.wood}"/></svg>`,
  cal:(w=120,txt='')=>`<svg viewBox="0 0 100 110" width="${w}"><rect x="6" y="14" width="88" height="90" rx="12" fill="${HM.ivory}"/><rect x="6" y="14" width="88" height="28" rx="12" fill="${HM.coral}"/><rect x="6" y="30" width="88" height="12" fill="${HM.coral}"/><rect x="24" y="4" width="8" height="20" rx="4" fill="${HM.ink}"/><rect x="68" y="4" width="8" height="20" rx="4" fill="${HM.ink}"/><text x="50" y="86" text-anchor="middle" font-family="P" font-weight="800" font-size="30" fill="${HM.ink}">${txt}</text></svg>`,
  food:(w=70)=>`<svg viewBox="0 0 80 80" width="${w}"><ellipse cx="40" cy="50" rx="34" ry="14" fill="${HM.mari}"/><path d="M8 48c0 16 14 24 32 24s32-8 32-24z" fill="${HM.mariD}"/><path d="M28 30c0-8 6-8 6-16M44 30c0-8 6-8 6-16" stroke="${HM.mut}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  med:(w=70)=>`<svg viewBox="0 0 80 80" width="${w}"><rect x="10" y="26" width="60" height="30" rx="15" fill="${HM.coral}" transform="rotate(-30 40 41)"/><path d="M40 26v30" stroke="#fff" stroke-width="5" transform="rotate(-30 40 41)"/><rect x="40" y="26" width="30" height="30" rx="0" fill="#fff" opacity=".85" transform="rotate(-30 40 41)" style="clip-path:inset(0 0 0 0 round 0 15px 15px 0)"/></svg>`,
  roof:(w=70)=>`<svg viewBox="0 0 80 80" width="${w}"><path d="M6 40 L40 10 L74 40" stroke="${HM.mari}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="18" y="38" width="44" height="34" rx="4" fill="${HM.mariL}"/><rect x="34" y="50" width="12" height="22" fill="${HM.wood}"/></svg>`,
};
// coral "no" ring that closes over something at tClose (draws its circle, then the bar)
function NORING(t0,t1,x,y,w,tClose,o={}){
  return A(Object.assign({t0,t1,x,y,w,cls:'noshadow',z:46,enter:'fade',din:.01,float:0,
    html:`<svg viewBox="0 0 200 200" width="${w}" style="overflow:visible"><circle class="c" cx="100" cy="100" r="88" fill="none" stroke="${HM.coral}" stroke-width="18" stroke-dasharray="553" stroke-dashoffset="553" transform="rotate(-90 100 100)"/><path class="b" d="M38 38 L162 162" stroke="${HM.coral}" stroke-width="18" stroke-linecap="round" stroke-dasharray="176" stroke-dashoffset="176"/></svg>`,
    draw:(t,lt,oo)=>{const p=E.out(clamp((t-tClose)/.35)),q=E.out(clamp((t-tClose-.25)/.25));oo.el.querySelector('.c').style.strokeDashoffset=553*(1-p);oo.el.querySelector('.b').style.strokeDashoffset=176*(1-q)}},o));
}
// room seen from inside: dark wall with an arched window through which the (blurred) city shows; lamp glow in a corner
function ROOM(t0,t1,o={}){
  return A(Object.assign({t0,t1,x:540,y:960,w:1080,cls:'noshadow',z:5,enter:'fade',din:.35,exit:'fade',dout:.35,float:0,
    html:`<div style="position:relative;width:1080px;height:1920px">
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><defs><linearGradient id="rmw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14234a"/><stop offset="1" stop-color="#0f1b38"/></linearGradient><radialGradient id="rml" cx=".85" cy=".92" r=".55"><stop offset="0" stop-color="rgba(242,169,59,.32)"/><stop offset="1" stop-color="rgba(242,169,59,0)"/></radialGradient></defs>
      <path fill-rule="evenodd" fill="url(#rmw)" d="M0 0H1080V1920H0Z M210 1500 V710 A330 330 0 0 1 870 710 V1500 Z"/><path fill-rule="evenodd" fill="url(#rml)" d="M0 0H1080V1920H0Z M210 1500 V710 A330 330 0 0 1 870 710 V1500 Z"/></svg>
      <div style="position:absolute;left:210px;top:380px;width:660px;height:1120px;border-radius:330px 330px 24px 24px;border:22px solid #3a2a1c;height:1120px;box-sizing:border-box;box-shadow:0 0 0 6px ${HM.mariD},inset 0 0 60px rgba(0,0,0,.4)"></div>
      <div style="position:absolute;left:530px;top:380px;width:20px;height:1120px;background:#3a2a1c"></div><div style="position:absolute;left:210px;top:940px;width:660px;height:20px;background:#3a2a1c"></div>
      <div style="position:absolute;left:170px;top:1490px;width:740px;height:34px;border-radius:8px;background:#4a3524;box-shadow:0 8px 20px rgba(0,0,0,.4)"></div></div>`},o));
}
