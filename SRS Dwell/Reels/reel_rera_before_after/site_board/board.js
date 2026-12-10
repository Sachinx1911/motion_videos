// ---------- board.js : "documentary board" look (8 Dec 2026) ----------
// Idea taken from cinematic-skill (Moh4696, MIT): ONE big board of papers/photos/cards, ONE continuous camera
// that glides between them, a spotlight that dims everything but the hero, hits landing on spoken words.
// Rewritten from scratch for our HTML engine (A()/sfx/punch/shake/HOOKS from engine.js). Notes: research/CINEMATIC_SKILL_NOTES.md
//
// Use (scenes.js):   BOARD({tex:'cork'});            // world = BRD.w x BRD.h px, items placed in world px
//   SHOT(t, x, y, zoom, rot)   camera key: world point (x,y) sits at screen (540, BRD.sy). Hold = two keys close together.
//   BDOC / BPHOTO / BCARD / BSTAMP / BMARK / BSTRING / BCOUNT / BLABEL   board items (x,y = world centre)
// Add <script src="board.js"></script> after engine.js in index.html. Nothing else in index.html changes.

const BRD={el:null,spot:null,w:3000,h:5000,sy:880,keys:[],tone:'dark',dimMax:.55,blur:1,whoosh:1};
const BTEX={ // board surfaces: pick one per reel and recolour it (LOOK_REMIX: never the same as the last 3 reels)
  cork:{base:'#B98A5A',dots:['#8E6238','#D2A777','#7A5230','#E0BC8E'],n:1800,r:[1,3.2],tone:'dark'},
  linen:{base:'#EDE6D8',dots:['#D9CFBC','#F7F2E8','#CFC3AC'],n:900,r:[.6,1.6],lines:'rgba(120,100,70,.06)',tone:'light'},
  slate:{base:'#2A3F6B',dots:['#33508A','#223560','#3A5893'],n:700,r:[.8,2],lines:'rgba(255,255,255,.035)',tone:'dark'}, // navy, never darker than #15264a
  blueprint:{base:'#1F4E8C',dots:['#2A5C9C'],n:200,r:[.6,1.2],grid:'rgba(255,255,255,.10)',tone:'dark'},
};
function _tile(tx,seed=11){ // seeded 512px texture tile -> dataURL (deterministic every render)
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),R=rnd(seed);
  g.fillStyle=tx.base;g.fillRect(0,0,512,512);
  for(let i=0;i<tx.n;i++){g.globalAlpha=(.25+R()*.5)*(tx.k||.45);  // k = speckle strength; keep low: a busy texture that moves every frame makes huge files
   g.fillStyle=tx.dots[Math.floor(R()*tx.dots.length)];
    const x=R()*512,y=R()*512,r=tx.r[0]+R()*(tx.r[1]-tx.r[0]);
    for(const [ox,oy] of [[0,0],[512,0],[-512,0],[0,512],[0,-512]]){g.beginPath();g.ellipse(x+ox,y+oy,r,r*(.6+R()*.6),R()*3,0,7);g.fill()}}
  g.globalAlpha=1;
  if(tx.lines){g.strokeStyle=tx.lines;g.lineWidth=1;for(let i=0;i<512;i+=4){g.beginPath();g.moveTo(0,i);g.lineTo(512,i);g.stroke();g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.stroke()}}
  if(tx.grid){g.strokeStyle=tx.grid;g.lineWidth=2;for(let i=0;i<=512;i+=64){g.beginPath();g.moveTo(0,i);g.lineTo(512,i);g.stroke();g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.stroke()}}
  return c.toDataURL('image/png');
}
function BOARD(o={}){
  Object.assign(BRD,o);const tx=typeof o.tex==='object'?o.tex:BTEX[o.tex||'cork'];if(!o.tone)BRD.tone=tx.tone;
  const el=document.createElement('div');el.id='board';
  el.style.cssText=`position:absolute;left:0;top:0;width:${BRD.w}px;height:${BRD.h}px;transform-origin:0 0;z-index:1;will-change:transform`;
  const bg=document.createElement('div');const m=o.bleed===undefined?2400:o.bleed; // surface bleeds past the world so wide shots never show its edge
  bg.style.cssText=`position:absolute;left:${-m}px;top:${-m}px;right:${-m}px;bottom:${-m}px;background:url(${_tile(tx,o.seed||11)}) repeat;background-size:512px 512px`;
  if(o.frame)bg.style.boxShadow=`inset 0 0 0 28px ${o.frame},inset 0 0 0 34px rgba(0,0,0,.25)`;el.appendChild(bg);
  stage().appendChild(el);BRD.el=el;
  const sp=document.createElement('div');sp.style.cssText='position:absolute;inset:-40px;pointer-events:none;z-index:500';stage().appendChild(sp);BRD.spot=sp;
  HOOKS.push(_boardSeek);return el;
}
// ---- camera: monotone cubic through keys (no overshoot, so a hold never wobbles back), plus a slow handheld drift
function SHOT(t,x,y,z,r=0,o={}){
  const k={t,x,y,z,r,rad:o.rad||520,dim:o.dim===undefined?BRD.dimMax:o.dim,fx:o.fx,fy:o.fy};
  const pv=BRD.keys[BRD.keys.length-1];BRD.keys.push(k);
  if(pv&&BRD.whoosh&&o.sfx!==false){const d=Math.hypot(x-pv.x,y-pv.y)*Math.max(z,pv.z),dt=t-pv.t; // a fast move between clusters = whip: auto swoosh
    if(d>700&&dt<1.6)sfx(pv.t+dt*.25,'swoosh',.5)}
  return k;
}
function _mono(ts,vs,t){const n=ts.length;if(n===1||t<=ts[0])return vs[0];if(t>=ts[n-1])return vs[n-1];
  let i=0;while(t>ts[i+1])i++;
  const d=[];for(let j=0;j<n-1;j++)d.push((vs[j+1]-vs[j])/(ts[j+1]-ts[j]));
  const m=j=>{if(j===0)return 0;if(j===n-1)return 0;const a=d[j-1],b=d[j];return a*b<=0?0:2/(1/a+1/b)}; // Fritsch-Carlson style (harmonic mean)
  const h=ts[i+1]-ts[i],s=(t-ts[i])/h,s2=s*s,s3=s2*s;
  return (2*s3-3*s2+1)*vs[i]+(s3-2*s2+s)*h*m(i)+(-2*s3+3*s2)*vs[i+1]+(s3-s2)*h*m(i+1);
}
function boardCam(t){const K=BRD.keys;if(!K.length)return{x:BRD.w/2,y:BRD.h/2,z:.3,r:0,rad:900,dim:0};
  const ts=K.map(k=>k.t),g=key=>_mono(ts,K.map(k=>k[key]),t);
  const c={x:g('x'),y:g('y'),z:g('z'),r:g('r'),rad:g('rad'),dim:g('dim')};
  c.x+=(Math.sin(t*.53)*6+Math.sin(t*1.31)*2.5)/c.z;c.y+=(Math.cos(t*.47)*6+Math.sin(t*1.07)*2.5)/c.z;c.r+=Math.sin(t*.29)*.35; // handheld
  return c}
function boardToScreen(x,y,t){const c=boardCam(t),a=c.r*Math.PI/180,dx=(x-c.x)*c.z,dy=(y-c.y)*c.z;
  return {x:540+dx*Math.cos(a)-dy*Math.sin(a),y:BRD.sy+dx*Math.sin(a)+dy*Math.cos(a)}}
function _boardSeek(t){if(!BRD.el)return;const c=boardCam(t);
  BRD.el.style.transform=`translate(540px,${BRD.sy}px) rotate(${c.r}deg) scale(${c.z}) translate(${-c.x}px,${-c.y}px)`;
  if(BRD.blur){const p=boardCam(t-1/30),sp=Math.hypot((c.x-p.x)*c.z,(c.y-p.y)*c.z)+Math.abs(Math.log(c.z/p.z))*900; // screen px per frame
    const b=clamp((sp-14)/22,0,1)*4*BRD.blur;BRD.el.style.filter=b>.3?`blur(${b.toFixed(2)}px)`:''}
  const R=c.rad*c.z,col=BRD.tone==='light'?'90,90,96':'12,18,34',d=c.dim.toFixed(3); // light boards dim to grey, dark ones to navy-black
  BRD.spot.style.background=c.dim<.01?'none':`radial-gradient(circle at 50% ${(BRD.sy+40)/(1920+80)*100}%,rgba(${col},0) ${R*.7}px,rgba(${col},${d}) ${R*2.4}px)`}
// ---- items. All are A() items with parent = board, so they ride the camera. t0/t1 = on/off times.
const _B=o=>A(Object.assign({parent:BRD.el,float:0,allowOver:true,z:20},o));
const BINK='#1d2433',BRED='#d8342a',BGRN='#1f7a4d',BHL='rgba(255,214,64,.62)';
function _rows(n,w,seed,col='#cfc8bb'){const R=rnd(seed);let s='';for(let i=0;i<n;i++){const ww=(i%5===4?.45:.72+R()*.26)*100;s+=`<div style="height:13px;width:${ww}%;background:${col};border-radius:7px;margin:0 0 17px"></div>`}return s}
// Document recreation: header + grey rows + ONE real line. Never fake body text; always tagged नमुना (recreation) - rule 7.
function BDOC(t0,t1,x,y,w,o={}){
  o=Object.assign({head:'',sub:'',rows:9,line:'',lineAt:4,rot:-1.5,paper:'#FBF8F1',pin:true,tag:'नमुना',seal:false,enter:'zoom',din:.5,sfx:'pop',sfxv:.5},o);
  const rowsA=_rows(o.lineAt,w,t0*7+1),rowsB=_rows(Math.max(0,o.rows-o.lineAt),w,t0*7+2);
  const html=`<div style="position:relative;background:${o.paper};padding:${w*.09}px ${w*.08}px ${w*.07}px;border-radius:6px;box-shadow:0 26px 40px rgba(0,0,0,.32),0 4px 10px rgba(0,0,0,.2);color:${BINK}">
   ${o.pin?`<span style="position:absolute;left:50%;top:-16px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffffffaa,${o.pinCol||BRED} 55%,#00000088);box-shadow:0 6px 8px rgba(0,0,0,.4)"></span>`:''}
   ${o.seal?`<div style="position:absolute;right:${w*.07}px;top:${w*.07}px;width:${w*.17}px;height:${w*.17}px;border-radius:50%;border:5px double #8a7a55;opacity:.55"></div>`:''}
   <div style="font:800 ${Math.round(w*.085)}px/1.15 P;text-align:center">${o.head}</div>
   ${o.sub?`<div style="font:600 ${Math.round(w*.05)}px/1.2 P;text-align:center;color:#6b6457;margin-top:8px">${o.sub}</div>`:''}
   <div style="height:3px;background:${BINK};opacity:.7;margin:${w*.04}px 0 ${w*.05}px"></div>
   ${rowsA}${o.line?`<div class="bline" style="font:700 ${Math.round(w*.062)}px/1.3 P;margin:-4px 0 18px;position:relative">${o.line}</div>`:''}${rowsB}
   ${o.tag?`<div style="position:absolute;left:${w*.06}px;bottom:${w*.03}px;font:700 ${Math.round(w*.045)}px/1 P;color:#9a917f;letter-spacing:.04em">${o.tag}</div>`:''}</div>`;
  return _B(Object.assign({t0,t1,x,y,w,html,rot:o.rot},o,{html}));
}
function BPHOTO(t0,t1,x,y,w,img,o={}){ // print with white border; caption bar optional
  o=Object.assign({rot:2,cap:'',tape:true,ratio:0,enter:'pop',sfx:'pop',sfxv:.5},o);
  const html=`<div style="position:relative;background:#fff;padding:${w*.04}px ${w*.04}px ${o.cap?w*.13:w*.04}px;box-shadow:0 24px 36px rgba(0,0,0,.35)">
   ${o.tape?`<span style="position:absolute;left:50%;top:-22px;width:${w*.3}px;height:46px;margin-left:${-w*.15}px;background:rgba(240,232,205,.82);transform:rotate(-3deg);box-shadow:0 2px 4px rgba(0,0,0,.15)"></span>`:''}
   <img src="a/${img}" style="width:100%;display:block${o.ratio?`;aspect-ratio:${o.ratio};object-fit:cover;object-position:${o.pos||'50% 40%'}`:''}">
   ${o.cap?`<div style="position:absolute;left:0;right:0;bottom:${w*.03}px;text-align:center;font:700 ${Math.round(w*.065)}px/1 P;color:${BINK}">${o.cap}</div>`:''}</div>`;
  return _B(Object.assign({t0,t1,x,y,w,rot:o.rot},o,{html}));
}
function BCARD(t0,t1,x,y,w,title,lines=[],o={}){ // index card, ruled
  o=Object.assign({rot:-2,col:'#FFFDF6',band:BRED,enter:'up',sfx:'pop',sfxv:.45},o);
  const html=`<div style="background:${o.col};border-top:${w*.035}px solid ${o.band};padding:${w*.06}px ${w*.07}px;border-radius:4px;box-shadow:0 20px 30px rgba(0,0,0,.3);background-image:repeating-linear-gradient(${o.col} 0 ${w*.12-2}px,rgba(80,120,190,.18) ${w*.12-2}px ${w*.12}px)">
   <div style="font:800 ${Math.round(w*.09)}px/1.15 P;color:${BINK}">${title}</div>${lines.map(l=>`<div style="font:600 ${Math.round(w*.065)}px/1.5 P;color:#3a3f4c">${l}</div>`).join('')}</div>`;
  return _B(Object.assign({t0,t1,x,y,w,rot:o.rot},o,{html}));
}
// Rubber stamp slammed onto a paper on its word: camera punch + shake + impact, ink in multiply.
function BSTAMP(tHit,t1,x,y,text,o={}){
  o=Object.assign({w:520,rot:-9,col:BRED,size:72,fx:true},o);
  const html=`<div style="border:9px solid ${o.col};outline:3px solid ${o.col};outline-offset:6px;border-radius:14px;padding:16px 26px 10px;text-align:center;color:${o.col};font:900 ${o.size}px/1.05 P;letter-spacing:.02em;mix-blend-mode:multiply;opacity:.9;-webkit-mask-image:url(${_grunge()});-webkit-mask-size:300px 300px">${text}</div>`;
  if(o.fx){sfx(tHit-.02,'stamp',.8);punch(tHit,.05);shake(tHit+.01,12)}
  return _B({t0:tHit-.18,t1,x,y,w:o.w,rot:o.rot,html,enter:'stamp',din:.18,z:40});
}
let _gr=null;function _grunge(){if(_gr)return _gr;const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d'),R=rnd(77);
  g.fillStyle='#000';g.fillRect(0,0,300,300);g.globalCompositeOperation='destination-out';
  for(let i=0;i<260;i++){g.globalAlpha=.2+R()*.7;g.beginPath();g.arc(R()*300,R()*300,.6+R()*2.6,0,7);g.fill()}return _gr=c.toDataURL()}
// Pen marks that draw themselves: 'hl' highlighter, 'ring' ellipse, 'under' underline, 'strike', 'tick'. (x,y)=centre, w,h=box.
function BMARK(kind,t0,t1,x,y,w,h,o={}){
  o=Object.assign({col:kind==='hl'?BHL:BRED,sw:kind==='hl'?h:10,dur:kind==='hl'?.45:.55,z:kind==='hl'?15:35},o);
  let d;if(kind==='ring'){const rx=w/2,ry=h/2;d=`M ${w/2+rx*.95} ${h/2-ry*.25} A ${rx} ${ry} 0 1 0 ${w/2+rx} ${h/2+ry*.1} L ${w/2+rx*.9} ${h/2-ry*.4}`}
  else if(kind==='under')d=`M 0 ${h-6} Q ${w*.5} ${h+4} ${w} ${h-10}`;
  else if(kind==='strike')d=`M 0 ${h*.55} L ${w} ${h*.45}`;
  else if(kind==='tick')d=`M 0 ${h*.55} L ${w*.35} ${h} L ${w} 0`;
  else d=`M 0 ${h/2} L ${w} ${h/2}`;
  const pad=40,html=`<svg width="${w+pad*2}" height="${h+pad*2}" viewBox="${-pad} ${-pad} ${w+pad*2} ${h+pad*2}" style="overflow:visible;display:block${kind==='hl'?';mix-blend-mode:multiply':''}"><path d="${d}" fill="none" stroke="${o.col}" stroke-width="${o.sw}" stroke-linecap="${kind==='hl'?'butt':'round'}" stroke-linejoin="round"/></svg>`;
  if(o.sfx!==false)sfx(t0,'pop',.3); // our 3-sound rule: pop / swoosh / impact(stamp)
  return _B({t0,t1,x,y,w:w+pad*2,html,enter:'fade',din:.01,z:o.z,
    draw:(t,lt,oo)=>{const p=oo.el.querySelector('path');if(!oo.L)oo.L=p.getTotalLength();p.style.strokeDasharray=oo.L;p.style.strokeDashoffset=oo.L*(1-E.out(clamp(lt/o.dur)))}});
}
// Red string pin to pin, sags a little, draws on; fades after `hold` unless persist. Camera can ride along it (SHOT at a then b).
function BSTRING(t0,a,b,o={}){
  o=Object.assign({col:BRED,sw:7,dur:.7,hold:2.5,persist:false,sag:.08},o);const t1=o.persist?(o.t1||9999):t0+o.dur+o.hold;
  const x0=Math.min(a[0],b[0])-60,y0=Math.min(a[1],b[1])-60,W=Math.abs(a[0]-b[0])+120,Hh=Math.abs(a[1]-b[1])+120+Math.hypot(b[0]-a[0],b[1]-a[1])*o.sag;
  const ax=a[0]-x0,ay=a[1]-y0,bx=b[0]-x0,by=b[1]-y0,mx=(ax+bx)/2,my=(ay+by)/2+Math.hypot(bx-ax,by-ay)*o.sag;
  const pin=(px,py)=>`<circle cx="${px}" cy="${py}" r="15" fill="${o.col}" stroke="#7d1610" stroke-width="3"/>`;
  const html=`<svg width="${W}" height="${Hh}" style="overflow:visible;display:block"><path d="M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}" fill="none" stroke="${o.col}" stroke-width="${o.sw}" stroke-linecap="round" style="filter:drop-shadow(4px 10px 4px rgba(0,0,0,.35))"/>${pin(ax,ay)}<g class="pb">${pin(bx,by)}</g></svg>`;
  if(o.sfx!==false)sfx(t0,'swoosh',.35);
  return _B({t0,t1,x:x0+W/2,y:y0+Hh/2,w:W,html,enter:'fade',din:.01,dout:.5,z:30,
    draw:(t,lt,oo)=>{const p=oo.el.querySelector('path');if(!oo.L)oo.L=p.getTotalLength();const q=E.inout(clamp(lt/o.dur));p.style.strokeDasharray=oo.L;p.style.strokeDashoffset=oo.L*(1-q);oo.el.querySelector('.pb').style.opacity=q>.97?1:0}});
}
// Big number rolling up on a tag (English digits), e.g. BCOUNT(t0,t1,x,y,0,30,v=>v+'%')
function BCOUNT(t0,t1,x,y,from,to,fmt=v=>v,o={}){
  o=Object.assign({size:150,col:BINK,bg:'#FFE36E',dur:.9,cap:''},o);
  const it=_B({t0,t1,x,y,w:o.w||o.size*4.8,enter:'pop',sfx:'ticks',sfxv:.4,z:45,
    html:`<div style="background:${o.bg};color:${o.col};text-align:center;padding:${o.size*.12}px ${o.size*.2}px ${o.size*.06}px;border-radius:12px;box-shadow:0 18px 30px rgba(0,0,0,.3);transform:rotate(-2deg)"><div class="num" style="font:900 ${o.size}px/1 P;white-space:nowrap">${fmt(from)}</div>${o.cap?`<div style="font:700 ${o.size*.28}px/1.2 P;margin-top:6px">${o.cap}</div>`:''}</div>`});
  it.draw=(t,lt,oo)=>{const v=Math.round(lerp(from,to,E.out(clamp((t-t0-.1)/o.dur))));const n=oo.el.querySelector('.num');const s=String(fmt(v));if(n.textContent!==s)n.textContent=s};
  return it;
}
// Typed label on a solid bar (light text on dark bar, or dark on yellow): rule "type you can read in one second".
function BLABEL(t0,t1,x,y,text,o={}){
  o=Object.assign({size:64,bg:BINK,col:'#fff',rot:-1,enter:'wipe',din:.35,sfx:'pop',sfxv:.4},o);
  const html=`<div style="display:inline-block;white-space:nowrap;background:${o.bg};color:${o.col};font:800 ${o.size}px/1 P;padding:${o.size*.3}px ${o.size*.45}px ${o.size*.22}px;border-radius:10px;box-shadow:0 14px 24px rgba(0,0,0,.3)">${text}</div>`;
  const it=_B(Object.assign({t0,t1,x,y,z:46},o,{html,w:0}));it.el.style.width='max-content';return it;
}
// QC for small text: tools/textsize.py (works for every reel, board or not).
