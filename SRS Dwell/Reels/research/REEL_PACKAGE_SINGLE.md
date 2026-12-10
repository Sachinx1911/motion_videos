# SRS Dwell reel package — single file for another Claude
Read this whole file first. It contains: (1) the task and rules, (2) the work steps, (3) the engine code and one full working example in the Appendix. Make only the files listed under "Folder".

## Work steps (talk to the user in romanized Marathi)
1. Ask the user for: topic, and either a ready script (with the ElevenLabs block they used for the voice — then do not change a single word of it) or permission to write one.
2. If you write the script: 60-75 s at ~2.5 words/s (150-185 words), Hook → Promise → Result → Open loop 1 → Value 1 → Open loop 2 → Value 2 → CTA, simple Marathi, ends with "अशाच अपडेटसाठी, आमच्या पेजला फॉलो करा." Show it, wait for OK.
3. Write look.md (5-8 lines), show it, wait for OK.
4. Write site/index.html and site/scenes.js, check every cue phrase exists word-for-word in the ElevenLabs block, check spacing/overlap rules by reasoning about x/y/w of every item.
5. Deliver the folder as a zip with a 5-line summary.

Tu SRS Dwell (Marathi real-estate reels) sathi ek reel package banav. Output = ek folder `reel_[slug]/`, jo mi dusrya computer var direct render karnar aahe. Engine code aani ek purna udaharan (DA vs PAAA reel) ya file chya shevti "Appendix" madhe aahe; aadhi te vach.

Topic: [topic, e.g. "DA zhalyavar builder kaam karat nasel tar?"]
Script: [ready script dya / kinva "tu lihi: 60-75 s, ~2.5 words/s, Hook → Promise → Result → Loop1 → Value1 → Loop2 → Value2 → CTA, shevat 'अशाच अपडेटसाठी, आमच्या पेजला फॉलो करा.'"]

## Folder (exactly these files)
```
reel_[slug]/
  script.md        # "## ElevenLabs" block = exact spoken words (audio tags like [curious] ok), then ## Beats, ## Fact table, ## Notes
  look.md          # 5-8 lines: world, colours, hero objects per section, transition
  theme.json       # {"theme": "remix_[name]"}
  site/index.html  # copy reel_redev_da_vs_paaa/site/index.html, change only the CSS colours/classes
  site/scenes.js   # all animation, function buildScenes(){...}
  site/a/          # only if you use images (png/jpg); fonts + logo are added by me
```
Do NOT make engine.js, fx.js, lib.js, cta.js, cues.js, fonts or audio files: I add them.

## scenes.js rules (must work with our engine)
- Canvas 1080x1920. Safe area: content y 380-1620; top y 200-320 is HUD (logo chip, section chip, progress bar).
- Timing only through cues: `Q('exact words from the ElevenLabs block')` returns the voice time of that phrase (`Q(phrase, afterTime)` for repeats). Never hard-code seconds for speech. Sections: `const S=[0,Q('...'),...]; const END=WT[WT.length-1]+2.6; window.END=END;`
- Engine functions you may use (see engine.js / scenes.js example):
  `A({t0,t1,x,y,w,html,cls,enter,exit,din,dout,z,float,moves,fn,draw,texts,sfx,sfxv})`,
  enter/exit: pop, up, down, left, right, flip, flipx, stamp, zoom, fade, rise, spin, drop, wipe;
  `ARROW({t0,t1,d,color,sw,head,drawT})`, `PART({type:'dust',...})`, `punch(t)`, `shake(t)`, `flash(t)`,
  `FOLLOW_FLIP(t0,t1,tClick,{y,col})` for the CTA, `sfx(t,name,vol)` with names: pop whoosh swoosh thud stamp paper clock ding reveal alert click coin chime sparkle.
  Define helpers like TITLE / PILL2 / ICON inside buildScenes as in the example.
- Draw every object in code (inline SVG/HTML). No external URLs.
- End card: logo on white chip + FOLLOW_FLIP + small "माहितीसाठी, कायदेशीर सल्ला नाही" + legal source line.

## Design rules (user, must follow)
- Background simple white; frame (logo chip, progress bar, dividers, chips) in logo champagne #A8977F.
- Objects colourful but decent, colour by meaning: two main colours for the two sides (e.g. navy #1E3A8A / red #E03131), green = correct/registered, red = wrong/stop, yellow = highlight. No purple/lavender, no brown/gold-heavy, no maroon/dark backgrounds, no per-item rainbow.
- Every object must look like what the voice says without a label (builder = person with hard hat; agreement = real document with title, lines, signatures; never envelope/pen for these).
- Clear gap between every element and text: nothing touches or overlaps; arrows stop before their target.
- A-vs-B: stack A top band, B bottom band; matching items same size, same style, same relative spot.
- Lists roomy (gap between columns and rows).
- No decorative border/corner flourishes, no fixed props on screen all reel, no split-curtain transition. Screen always has something moving.
- Text in Marathi (Devanagari) + common English words as people speak them; fonts: family P (Poppins) weights 400-900.
- Facts: every number checked; no legal advice.

## When done
Give me the folder as a zip (or push a branch) and a 5-line summary: topic, word count of the ElevenLabs block, section cue phrases, colours used, anything I must check.

# Appendix — engine and full example (read, do not ship these engine files)

## engine.js (timeline engine: A(), ARROW(), BG(), camera, sfx)
```js
// ---------- deterministic timeline engine ----------
const W=1080,H=1920;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,p)=>a+(b-a)*p;
const E={
  lin:p=>p,
  out:p=>1-Math.pow(1-p,3),
  inout:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
  back:p=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)},
  back2:p=>{const c1=2.6,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)},
  bounce:p=>{const n1=7.5625,d1=2.75;if(p<1/d1)return n1*p*p;if(p<2/d1)return n1*(p-=1.5/d1)*p+.75;if(p<2.5/d1)return n1*(p-=2.25/d1)*p+.9375;return n1*(p-=2.625/d1)*p+.984375},
  elastic:p=>p===0?0:p===1?1:Math.pow(2,-10*p)*Math.sin((p*10-.75)*(2*Math.PI)/3)+1,
};
function rnd(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}

const ITEMS=[], SFX=[], BGS=[], CAM=[], FLASH=[], HOOKS=[];
const stage=()=>document.getElementById('stage');
function sfx(t,type,vol=1){SFX.push({t:+t.toFixed(3),type,vol})}

function A(o){
  o=Object.assign({enter:'pop',exit:'fade',din:.5,dout:.35,float:1,z:10,x:540,y:960,w:400,t1:9999,ph:ITEMS.length*1.37},o);
  const el=document.createElement('div');el.className='item '+(o.cls||'');
  el.style.width=o.w+'px';el.style.zIndex=o.z;
  if(o.img){const im=document.createElement('img');im.src='a/'+o.img;im.style.width='100%';im.style.display='block';el.appendChild(im);o.imgEl=im}
  if(o.html!==undefined){const d=document.createElement('div');d.className='inner';d.innerHTML=o.html;el.appendChild(d);o.inner=d}
  if(o.shine){const wr=document.createElement('div');wr.className='shinewrap';const s=document.createElement('div');s.className='shine';wr.appendChild(s);el.appendChild(wr);o.shineEl=s;if(o.img){wr.style.webkitMaskImage=`url(a/${o.img})`;wr.style.webkitMaskSize='100% 100%'}}
  if(o.mask){el.style.webkitMaskImage=o.mask}
  (o.parent||stage()).appendChild(el);o.el=el;o.lastHtml=null;
  if(o.sfx)sfx(o.t0+(o.sfxd||0),o.sfx,o.sfxv||1);
  if(o.sfxOut)sfx(o.t1-o.dout,o.sfxOut,.7);
  ITEMS.push(o);return o;
}
function kfval(list,t,key,def){ // list of {t,dur,ease,...}
  let v=def;
  for(const k of list){ if(k[key]===undefined)continue; if(t<k.t){break}
    const p=clamp((t-k.t)/(k.dur||.6)); v=lerp(v,k[key],(E[k.ease||'inout'])(p)); }
  return v;
}
function renderItem(o,t){
  const el=o.el;
  if(t<o.t0-0.001||t>o.t1){el.style.display='none';return}
  el.style.display='block';
  let pi=clamp((t-o.t0)/o.din), po=clamp((t-(o.t1-o.dout))/o.dout);
  let fF='';let x=+o.x,y=+o.y,w=o.w,s=1,r=o.rot||0,rx=0,ry=0,op=1,blur=0,dx=0,dy=0;
  if(o.moves){x=kfval(o.moves,t,'x',o.x);y=kfval(o.moves,t,'y',o.y);s*=kfval(o.moves,t,'s',1);r=kfval(o.moves,t,'r',r);op*=kfval(o.moves,t,'o',1)}
  // enter
  const en=o.enter;
  if(pi<1){
    if(en==='pop'){s*=lerp(.15,1,E.back2(pi));op*=clamp(pi*3)}
    else if(en==='flip'){ry+=lerp(-110,0,E.back(pi));op*=clamp(pi*4);s*=lerp(.7,1,E.out(pi))}
    else if(en==='flipx'){rx+=lerp(100,0,E.back(pi));op*=clamp(pi*4)}
    else if(en==='drop'){dy+=lerp(-1100,0,E.bounce(pi))}
    else if(en==='up'){dy+=lerp(280,0,E.back(pi));op*=clamp(pi*3)}
    else if(en==='down'){dy+=lerp(-280,0,E.back(pi));op*=clamp(pi*3)}
    else if(en==='left'){dx+=lerp(-1000,0,E.back(pi));r+=lerp(-15,0,E.out(pi))}
    else if(en==='right'){dx+=lerp(1000,0,E.back(pi));r+=lerp(15,0,E.out(pi))}
    else if(en==='stamp'){s*=lerp(3.2,1,E.out(pi));op*=clamp(pi*2.5);r+=lerp(-14,0,E.out(pi))}
    else if(en==='zoom'){s*=lerp(1.9,1,E.out(pi));op*=clamp(pi*3)}
    else if(en==='fade'){op*=pi}
    else if(en==='rise'){dy+=lerp(700,0,E.out(pi));s*=lerp(.6,1,E.back(pi));op*=clamp(pi*2)}
    else if(en==='spin'){r+=lerp(-200,0,E.out(pi));s*=lerp(.1,1,E.back(pi));op*=clamp(pi*3)}
    else if(en==='wipe'){el.style.clipPath=`inset(0 ${(1-E.out(pi))*100}% 0 0 round 30px)`}
  } else if(en==='wipe') el.style.clipPath='none';
  // exit
  const ex=o.exit;
  if(po>0){
    const q=E.inout(po);
    if(ex==='fade'){op*=1-po}
    else if(ex==='pop'){s*=lerp(1,.1,q);op*=1-po}
    else if(ex==='left'){dx+=lerp(0,-1200,q)}
    else if(ex==='right'){dx+=lerp(0,1200,q)}
    else if(ex==='up'){dy+=lerp(0,-1300,q);op*=1-po*.3}
    else if(ex==='down'){dy+=lerp(0,1300,q)}
    else if(ex==='flip'){ry+=lerp(0,95,q);op*=1-po*.5}
    else if(ex==='zoom'){s*=lerp(1,2.2,q);op*=1-po}
    else if(ex==='spin'){r+=lerp(0,360,q);s*=lerp(1,0,q)}
  }
  // ambient float / 3d wobble
  const lt=t-o.t0;
  if(o.float){const f=o.float;dy+=Math.sin(lt*1.7+o.ph)*7*f;rx+=Math.sin(lt*1.1+o.ph)*5*f;ry+=Math.cos(lt*.9+o.ph)*7*f}
  if(o.coin){ry+=Math.sin(lt*2.2+o.ph)*38}
  if(o.pulse){s*=1+Math.max(0,Math.sin(lt*6))*.04*o.pulse}
  if(o.fn){const z=o.fn(t,lt,o);if(z){dx+=z.dx||0;dy+=z.dy||0;s*=z.s||1;r+=z.r||0;op*=(z.o===undefined?1:z.o);if(z.ry)ry+=z.ry;if(z.filter)fF=z.filter}}
  el.style.left=x+'px';el.style.top=y+'px';
  el.style.transform=`translate(-50%,-50%) translate(${dx}px,${dy}px) perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${r}deg) scale(${s})`;
  el.style.opacity=clamp(op);
  el.style.filter=(blur>0.3?`blur(${blur}px) `:'')+(o.filter||'')+' '+fF;
  // text swaps
  if(o.texts){let h=o.texts[0][1],ts=o.texts[0][0];for(const [tt,hh] of o.texts){if(t>=tt){h=hh;ts=tt}}
    if(h!==o.lastHtml){o.inner.innerHTML=h;o.lastHtml=h}
    const bp=clamp((t-ts)/.35); if(ts>o.t0+.01&&bp<1){o.inner.style.transform=`scale(${1+Math.sin(bp*Math.PI)*.18})`}else o.inner.style.transform='';}
  if(o.count){const c=o.count;const p=E.out(clamp((t-c.t0)/(c.t1-c.t0)));const v=Math.round(lerp(c.from,c.to,p));const h=c.fmt(v);if(h!==o.lastHtml){o.inner.innerHTML=h;o.lastHtml=h}}
  if(o.shineEl){let sp=-1;for(const st of o.shine){const p=(t-st)/.9;if(p>=0&&p<=1)sp=p}
    o.shineEl.style.opacity=sp<0?0:1;o.shineEl.style.transform=`translateX(${lerp(-130,130,sp<0?0:sp)}%) skewX(-20deg)`}
  if(o.draw){o.draw(t,lt,o)}
}
// SVG path item that draws itself
function ARROW(o){ // o:{t0,t1,d,color,width,draw}
  o=Object.assign({enter:'fade',din:.01,exit:'fade',float:0,x:540,y:960,w:1080,color:'#FFD84D',sw:12,drawT:.6,z:30,head:true},o);
  o.html=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="overflow:visible"><defs><filter id="gl${ITEMS.length}" filterUnits="userSpaceOnUse" x="-100" y="-100" width="1280" height="2120"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity=".5"/></filter></defs>
   <path d="${o.d}" fill="none" stroke="${o.color}" stroke-width="${o.sw}" stroke-linecap="round" stroke-dasharray="${o.dash||''}" filter="url(#gl${ITEMS.length})"/>
   <polygon class="hd" points="0,-22 34,0 0,22" fill="${o.color}" filter="url(#gl${ITEMS.length})"/></svg>`;
  o.cls='arrow';
  o.draw=(t,lt,oo)=>{const p=E.out(clamp(lt/oo.drawT));const path=oo.el.querySelector('path');if(!oo.L){oo.L=path.getTotalLength()}
    path.style.strokeDasharray=oo.dash?oo.dash:oo.L;path.style.strokeDashoffset=oo.dash?0:oo.L*(1-p);
    if(oo.dash){path.style.clipPath='';path.setAttribute('stroke-dasharray',oo.dash);}
    const hd=oo.el.querySelector('.hd');const L=oo.L*p;const a=path.getPointAtLength(Math.max(0,L-1)),b=path.getPointAtLength(L);
    const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;hd.setAttribute('transform',`translate(${b.x},${b.y}) rotate(${ang})`);hd.style.opacity=oo.head&&p>.05?1:0;
    if(oo.dash){path.style.strokeDashoffset=-lt*60; path.style.opacity=p}};
  if(o.sfx===undefined)o.sfx='swoosh';
  return A(o);
}
function BG(o){ // {img,t0,t1,s0,s1,x0,x1,y0,y1,filter,fade}
  o=Object.assign({s0:1.08,s1:1.22,x0:0,x1:0,y0:0,y1:0,fade:.5,filter:''},o);
  const el=document.createElement('div');el.className='bg';el.style.backgroundImage=`url(a/${o.img})`;
  document.getElementById('bgs').appendChild(el);o.el=el;BGS.push(o);return o;
}
function renderBG(o,t){
  if(t<o.t0-o.fade/2||t>o.t1+o.fade/2){o.el.style.display='none';return}
  o.el.style.display='block';
  const p=clamp((t-o.t0)/(o.t1-o.t0));const op=Math.min(clamp((t-o.t0+o.fade/2)/o.fade),clamp((o.t1+o.fade/2-t)/o.fade));
  const s=lerp(o.s0,o.s1,E.inout(p)),x=lerp(o.x0,o.x1,E.inout(p)),y=lerp(o.y0,o.y1,E.inout(p));
  o.el.style.opacity=op;o.el.style.transform=`translate(${x}px,${y}px) scale(${s})`;
  let f=typeof o.filter==='function'?o.filter(t):o.filter; o.el.style.filter=f;
}
// camera
function punch(t,a=.06){CAM.push({t,type:'p',a})}
function shake(t,a=18){CAM.push({t,type:'s',a})}
function flash(t,a=.8,c='#fff'){FLASH.push({t,a,c})}
function camAt(t){let s=1,x=0,y=0,r=0;
  s+=Math.sin(t*.37)*.012;x+=Math.sin(t*.23)*8;y+=Math.cos(t*.29)*8;
  for(const c of CAM){const d=t-c.t;if(d<0||d>1.2)continue;
    if(c.type==='p'){s+=c.a*Math.exp(-d*6)*Math.sin(Math.min(d*20,Math.PI/2))}
    if(c.type==='s'){const k=c.a*Math.exp(-d*7);x+=Math.sin(d*90)*k;y+=Math.cos(d*77)*k;r+=Math.sin(d*60)*k*.04}}
  return {s,x,y,r}}

```

## lib.js (helpers)
```js
// ===================== helpers (SRS Dwell gold / navy theme) =====================
const KF=(t,ks,ease='inout')=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++){if(t<=ks[i][0]){const [a,v0]=ks[i-1],[b,v1]=ks[i];return lerp(v0,v1,E[ease](clamp((t-a)/(b-a))))}}return ks[ks.length-1][1]};
E.in3=p=>p*p*p;
const GL=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'gl'+(o.white?' w':'')+(o.dark?' dk':''),html:`<div style="padding:${o.pad||'26px 32px'};text-align:${o.align||'center'}">${inner}</div>`,enter:'up',din:.5,sfx:'whoosh',sfxv:.6,z:40,float:.25},o));
const PILL=(t0,t1,x,y,txt,c='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:1040,cls:'chipw',html:`<span class="pill ${c}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.6,z:45,float:.2},o));
const TXT=(t0,t1,x,y,html,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1000,cls:'chipw',html,enter:'up',din:.45,sfx:'swoosh',sfxv:.5,z:42,float:.15},o));
const IMG=(t0,t1,x,y,w,img,o={})=>A(Object.assign({t0,t1,x,y,w,img,enter:'pop',din:.5,sfx:'whoosh',sfxv:.6,z:35,float:.4},o));
// light sweep transition (champagne)
function SWEEP(t){A({t0:t-.45,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',html:`<div style="width:900px;height:2600px;margin:-340px 0 0 90px;background:linear-gradient(90deg,rgba(236,214,170,0),rgba(236,214,170,.55) 40%,rgba(255,255,255,.95) 50%,rgba(236,214,170,.55) 60%,rgba(236,214,170,0));filter:blur(30px);transform:skewX(-16deg)"></div>`,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:700,
  fn:(tt,lt)=>({dx:lerp(-1700,1700,E.inout(clamp(lt/.95))),o:Math.sin(clamp(lt/.95)*Math.PI)})});flash(t,.35,'#fff4dc');punch(t,.04);sfx(t-.4,'whoosh',.8);sfx(t,'swoosh',.45)}
// coloured diagonal bars
function BARS(t,cols=['#e8cf9f','#0d1729','#faf7f2','#b8935f']){for(let i=0;i<6;i++){const col=cols[i%cols.length];const d=i*.04;
  A({t0:t-.5+d,t1:t+.5+d,x:540,y:-80+i*420,w:3200,cls:'noshadow',html:`<div style="height:470px;background:${col};box-shadow:0 0 60px rgba(0,0,0,.45)"></div>`,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:700+i,rot:-14,
   fn:(tt,lt)=>({dx:lerp(i%2?3300:-3300,i%2?-3300:3300,E.inout(clamp(lt/1)))})})}sfx(t-.4,'swoosh',.9);sfx(t-.1,'whoosh',.8);punch(t,.05)}
// iris ring
function RINGT(t){A({t0:t-.4,t1:t+.45,x:540,y:960,w:1080,cls:'noshadow',html:`<div class="ir" style="width:1080px;height:1920px;background:#060b16"></div><div class="irr" style="position:absolute;left:50%;top:50%;border-radius:50%;border:16px solid #e8cf9f;box-shadow:0 0 60px #c9a66f,inset 0 0 40px #c9a66f"></div>`,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:700,
  draw:(tt,lt,oo)=>{const r=tt<t?lerp(1250,0,E.inout(clamp((tt-t+.4)/.4))):lerp(0,1250,E.inout(clamp((tt-t)/.45)));oo.el.querySelector('.ir').style.webkitMaskImage=`radial-gradient(circle at 50% 50%,transparent ${r}px,#000 ${r+2}px)`;
    const rr=oo.el.querySelector('.irr');rr.style.width=rr.style.height=(2*r)+'px';rr.style.marginLeft=rr.style.marginTop=(-r)+'px';rr.style.opacity=r>4?1:0}});sfx(t-.35,'whoosh',.9);sfx(t,'whoosh',.6)}
// blinds: vertical slats close then open (new for this reel)
function BLINDS(t,col='#0d1729'){const n=9;for(let i=0;i<n;i++){const d=Math.abs(i-(n-1)/2)*.035;
  A({t0:t-.42,t1:t+.5,x:60+i*120,y:960,w:122,cls:'noshadow',html:`<div style="height:1920px;background:linear-gradient(90deg,${col},#1b2a45 60%,${col});border-left:2px solid rgba(232,207,159,.5)"></div>`,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,z:700,
   fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42+d))/.36)):1-E.inout(clamp((tt-(t+.05+d))/.36));return {s:1,o:1,dy:0,ry:(1-a)*90}}})}
  sfx(t-.4,'swoosh',.8);sfx(t,'thud',.5);punch(t,.03)}
// bokeh background particles (champagne + cool)
const BK=[];{const R=rnd(11);for(let i=0;i<40;i++)BK.push({x:R()*1080,y:R()*1920,r:6+R()*34,s:8+R()*26,ph:R()*9,a:.06+R()*.18,g:R()<.75})}
let BOKEH_ON=t=>1;
function drawBokeh(c,t){const k=BOKEH_ON(t);if(k<=0)return;for(const b of BK){const y=((b.y-t*b.s)%2100+2100)%2100-90,x=b.x+Math.sin(t*.3+b.ph)*30;const g=c.createRadialGradient(x,y,0,x,y,b.r);
  const col=b.g?'232,207,159':'150,180,230';g.addColorStop(0,`rgba(${col},${k*b.a*(.7+.3*Math.sin(t*1.5+b.ph))})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,b.r,0,7);c.fill()}}
// icons
const IC={
 person:(c='#e8cf9f',w=90)=>`<svg viewBox="0 0 60 80" width="${w}"><circle cx="30" cy="18" r="14" fill="${c}"/><path d="M4 78c0-18 11-32 26-32s26 14 26 32z" fill="${c}"/></svg>`,
 officer:(w=150)=>`<svg viewBox="0 0 120 130" width="${w}"><circle cx="60" cy="40" r="24" fill="#e8cf9f"/><path d="M34 26h52l-6-14H40z" fill="#c9a66f"/><path d="M14 128c0-30 20-50 46-50s46 20 46 50z" fill="#e8cf9f"/><path d="M60 80l-10 14 10 30 10-30z" fill="#0d1729"/></svg>`,
 shield:(w=170)=>`<svg viewBox="0 0 120 140" width="${w}"><defs><linearGradient id="shg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2dfb6"/><stop offset="1" stop-color="#b8935f"/></linearGradient></defs><path d="M60 6l48 18v38c0 34-22 58-48 72C34 120 12 96 12 62V24z" fill="url(#shg)" stroke="#fff" stroke-width="4"/><path d="M38 70l16 16 30-34" fill="none" stroke="#0d1729" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 check:`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="#1f9a52" stroke="#fff" stroke-width="7"/><path d="M28 52 L44 67 L73 36" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 cross:`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="#d1301f" stroke="#fff" stroke-width="7"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`,
 hand:(w=200)=>`<svg viewBox="0 0 120 150" width="${w}"><path d="M45 12c7 0 11 5 11 12v44h4V30c0-7 5-12 11-12s11 5 11 12v40h3V44c0-6 5-11 11-11s10 5 10 11v52c0 28-18 48-46 48-20 0-32-10-40-24L4 92c-3-6-1-12 5-14 5-2 10 0 13 4l12 16V24c0-7 4-12 11-12z" fill="#f2dfb6" stroke="#0d1729" stroke-width="5"/></svg>`,
 share:(w=120)=>`<svg viewBox="0 0 100 100" width="${w}"><g fill="#e8cf9f"><circle cx="76" cy="20" r="15"/><circle cx="24" cy="50" r="15"/><circle cx="76" cy="80" r="15"/></g><path d="M64 27L36 43M36 57l28 16" stroke="#e8cf9f" stroke-width="8"/></svg>`,
 cal:(w=90)=>`<svg viewBox="0 0 100 100" width="${w}"><rect x="8" y="16" width="84" height="76" rx="12" fill="#faf7f2"/><rect x="8" y="16" width="84" height="24" rx="12" fill="#c9302c"/><rect x="8" y="30" width="84" height="10" fill="#c9302c"/><rect x="26" y="6" width="8" height="20" rx="4" fill="#0d1729"/><rect x="66" y="6" width="8" height="20" rx="4" fill="#0d1729"/></svg>`,
};

```

## fx.js (particles, grain)
```js
// ---------- particles / overlays ----------
const PS=[];
function PART(o){ // {type,t0,t1,n,seed,x,y,spread,colors}
  o=Object.assign({n:120,seed:7,x:540,y:-40},o);const R=rnd(o.seed);o.p=[];
  for(let i=0;i<o.n;i++)o.p.push({b:o.t0+R()*(o.t1-o.t0-(o.life||2.5)*.3),r1:R(),r2:R(),r3:R(),r4:R(),r5:R()});
  PS.push(o);return o;
}
const coinImgs={};
function drawParts(ctx,t){
  for(const o of PS){
    if(t<o.t0||t>o.t1+(o.life||4))continue;
    for(const p of o.p){const a=t-p.b;if(a<0)continue;
      if(o.type==='confetti'){const life=o.life||4;if(a>life)continue;
        const cols=o.colors||['#FF9933','#ffffff','#138808','#FFD84D'];
        const x=o.x+(p.r1-.5)*(o.spread||1300)+Math.sin(a*2+p.r2*6)*40, y=(o.y)+a*(220+p.r3*260)+ (o.burst? -900*Math.exp(-a*2)*(p.r5) :0);
        ctx.save();ctx.translate(x,y);ctx.rotate(a*(3+p.r4*5));ctx.scale(1,Math.cos(a*(4+p.r2*6)));
        ctx.globalAlpha=clamp((life-a)/.8);ctx.fillStyle=cols[Math.floor(p.r5*cols.length)];ctx.fillRect(-9,-14,18,28);ctx.restore();}
      else if(o.type==='coins'){const life=o.life||2.6;if(a>life)continue;const im=coinImgs[o.img||'coinA'];if(!im)continue;
        const sx=o.x+(p.r1-.5)*(o.spread||900), x=sx+(o.fountain?(p.r2-.5)*900*a:(o.vx||0)*a*(0.5+p.r2)), y=o.y+(o.vy0||0)*a*(o.fountain?(0.6+p.r5*.6):1)+ .5*(o.g||1800)*a*a*(0.6+p.r3*.6);
        const sz=(o.size||90)*(0.6+p.r4*.6);ctx.save();ctx.translate(x,y);ctx.rotate(a*3*(p.r2-.5));ctx.scale(Math.cos(a*(5+p.r5*6)),1);
        ctx.globalAlpha=clamp((life-a)/.4);ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.restore();}
      else if(o.type==='stream'){ // coins flying from (x,y) to (tx,ty)
        const life=o.life||1.1;if(a>life)continue;const im=coinImgs[o.img||'coinA'];if(!im)continue;const q=E.inout(a/life);
        const x=lerp(o.x+(p.r1-.5)*160,o.tx,q), y=lerp(o.y+(p.r2-.5)*160,o.ty,q)-Math.sin(q*Math.PI)*(200+p.r3*200);
        const sz=(o.size||70)*(1-q*.5);ctx.save();ctx.translate(x,y);ctx.scale(Math.cos(a*8+p.r4*6),1);ctx.globalAlpha=clamp((life-a)/.2);ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.restore();}
      else if(o.type==='sparks'){const life=o.life||2.2;if(a>life)continue;
        const ang=p.r1*Math.PI*2, sp=(o.speed||500)*(0.3+p.r2);const x=o.x+Math.cos(ang)*sp*a, y=o.y+Math.sin(ang)*sp*a+ 200*a*a;
        ctx.globalAlpha=clamp(1-a/life);ctx.fillStyle=o.color||'#FFD84D';ctx.shadowColor=o.color||'#FFD84D';ctx.shadowBlur=18;
        ctx.beginPath();ctx.arc(x,y,3+p.r3*6,0,7);ctx.fill();ctx.shadowBlur=0;}
      else if(o.type==='petals'){const life=o.life||4.5;if(a>life)continue;
        const cols=o.colors||['#ff8c00','#ffb300','#ff6f00','#ffd54f','#e65100'];
        const x=o.x+(p.r1-.5)*(o.spread||1300)+Math.sin(a*1.6+p.r2*6)*60, y=o.y-p.r5*300+a*(260+p.r3*220)+(o.burst?-1100*Math.exp(-a*2.2)*p.r4:0);
        ctx.save();ctx.translate(x,y);ctx.rotate(a*(1.5+p.r4*3)+p.r2*6);ctx.globalAlpha=clamp((life-a)/.8)*clamp(a/.15);
        if(o.img&&p.r5<(o.imgFrac||.12)){const im=coinImgs[o.img];const sz=50+p.r3*50;ctx.scale(1,Math.abs(Math.cos(a*1.3+p.r1*5))*.5+.5);ctx.drawImage(im,-sz/2,-sz/2,sz,sz)}
        else{ctx.scale(1,Math.cos(a*(3+p.r2*4)));ctx.fillStyle=cols[Math.floor(p.r4*cols.length)];ctx.beginPath();ctx.ellipse(0,0,9+p.r3*7,16+p.r1*8,0,0,7);ctx.fill();
          ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(-3,-4,3,7,0,0,7);ctx.fill()}
        ctx.restore();}
      else if(o.type==='dust'){const life=o.life||6;if(a>life)continue;
        const x=(p.r1*1200-60)+Math.sin(a*.6+p.r2*9)*40, y=1980-(a*(60+p.r3*80))-p.r4*1900;
        ctx.globalAlpha=Math.sin(Math.PI*a/life)*.55*(o.alpha||1);ctx.fillStyle=o.color||'#fff3c8';ctx.beginPath();ctx.arc(x,(y%2000+2000)%2000,1.5+p.r5*3.5,0,7);ctx.fill();}
    }
  }
  ctx.globalAlpha=1;
}
// speed lines (rewind / transitions)
const SPEED=[];
function speedlines(t0,t1,col='rgba(255,240,200,'){SPEED.push({t0,t1,col})}
function drawSpeed(ctx,t){for(const s of SPEED){if(t<s.t0||t>s.t1)continue;
  const p=clamp((t-s.t0)/(s.t1-s.t0));const k=Math.sin(p*Math.PI);const R=rnd(Math.floor(t*30)+3);
  ctx.save();ctx.translate(540,900);
  for(let i=0;i<90;i++){const a=R()*Math.PI*2, r0=200+R()*500, len=200+R()*700;
    ctx.strokeStyle=s.col+(0.15+R()*.5)*k+')';ctx.lineWidth=2+R()*5;ctx.beginPath();ctx.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);ctx.lineTo(Math.cos(a)*(r0+len),Math.sin(a)*(r0+len));ctx.stroke()}
  ctx.restore()}}
// grain
const grains=[];
function makeGrain(){for(let k=0;k<6;k++){const c=document.createElement('canvas');c.width=540;c.height=960;const g=c.getContext('2d');const d=g.createImageData(540,960);const R=rnd(k*99+1);
  for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);grains.push(c)}}

```

## cta.js (FOLLOW_FLIP)
```js
// Standard CTA pieces for every SRS Dwell reel (user, 26 Oct 2026: "ithun pudhe apan he use karuya").
// First used in reel_cidco_bid_error (S9 / S10). Needs engine.js (A, E, clamp, sfx) and a CURSOR svg string.
// Copy into the reel's site/ folder and load after lib.js.

// Instagram-style comment bar: `txt` types itself from tType, Post is clicked at tPost, the comment posts with a heart.
// x/y = centre, w = width (keep x+w/2 <= 860 so Instagram's right-side buttons don't cover it).
function COMMENT_BOX(t0, t1, tType, tPost, txt, o = {}) {
  const x = o.x || 480, y = o.y || 1345, w = o.w || 760, typeDur = o.typeDur || .4;
  const tDone = tPost + .16, tHeart = tDone + .15;
  A({t0, t1, x, y, w, cls: 'noshadow', enter: 'up', din: .4, sfx: 'whoosh', sfxv: .35, z: 66, float: 0, exit: 'fade', dout: .2,
    html: `<div style="position:relative;height:250px"><div class="post" style="position:absolute;left:0;right:0;top:0;opacity:0;display:flex;align-items:center;gap:18px;background:rgba(255,255,255,.96);border-radius:24px;padding:16px 22px;box-shadow:0 10px 30px rgba(0,0,0,.25)"><div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#f9ce34,#ee2a7b,#6228d7);flex:none"></div><div style="flex:1;text-align:left"><div style="font:700 24px/1.2 P;color:#17191c">you</div><div style="font:700 34px/1.3 P;color:${o.col || '#1d8a4a'}">${txt}</div></div><div class="hr" style="font:400 40px/1 P;transform:scale(0)">❤️</div></div>
     <div style="position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:16px;background:#fff;border-radius:999px;padding:14px 16px 14px 22px;box-shadow:0 10px 30px rgba(0,0,0,.3)"><div style="width:56px;height:56px;border-radius:50%;background:#e9e6e1;flex:none"></div><div style="flex:1;text-align:left;font:600 32px/1 P;color:#17191c"><span class="ty"></span><span class="cu" style="display:inline-block;width:3px;height:34px;background:#17191c;vertical-align:middle;margin-left:3px"></span><span class="ph" style="color:#9aa0a6">${o.placeholder || 'Comment करा...'}</span></div><div class="pb" style="font:800 30px/1 P;color:#9cc7f5;padding:10px 14px">Post</div></div></div>`,
    draw: (t, lt, oo) => {
      const ch = [...txt]; const n = Math.floor(clamp((t - tType) / typeDur) * ch.length + 1e-6);
      const ty = oo.el.querySelector('.ty'); ty.textContent = t >= tType && t < tDone ? ch.slice(0, Math.max(1, n)).join('') : '';
      oo.el.querySelector('.ph').style.display = ty.textContent ? 'none' : 'inline';
      oo.el.querySelector('.cu').style.opacity = (t < tDone && Math.floor(t * 3) % 2 === 0) ? 1 : 0;
      const pb = oo.el.querySelector('.pb'); pb.style.color = t >= tType + typeDur && t < tDone ? '#0095f6' : '#9cc7f5'; pb.style.transform = `scale(${t > tPost && t < tDone ? .88 : 1})`;
      const pq = E.out(clamp((t - tDone) / .3)); const po = oo.el.querySelector('.post'); po.style.opacity = pq; po.style.transform = `translateY(${(1 - pq) * 60}px)`;
      oo.el.querySelector('.hr').style.transform = `scale(${t > tHeart ? E.back(clamp((t - tHeart) / .3)) : 0})`;
    }});
  A({t0: tPost - .4, t1, x: x + w / 2 - 50, y: y + 125, w: 80, cls: 'noshadow', over: 1, html: CURSOR, enter: 'up', din: .3, z: 68, float: 0, exit: 'fade', dout: .2,
    fn: t => ({s: t > tPost && t < tDone ? .85 : 1})});
  sfx(tType, 'ticks', .35); sfx(tPost, 'click', .8); sfx(tHeart, 'pop', .5);
}

// Follow pill that is clicked at tClick and flips to "Following ✓".
function FOLLOW_FLIP(t0, t1, tClick, o = {}) {
  const x = o.x || 540, y = o.y || 1250, label = o.label || 'आमच्या पेजला Follow करा →', col = o.col || '#ff8a2a';
  A({t0, t1, x, y, w: o.w || 720, cls: 'chipw', enter: 'pop', din: .35, sfx: 'pop', sfxv: .5, z: 65, float: 0,
    html: `<span style="display:inline-block;background:${col};color:#fff;font:700 ${o.fs || 36}px/1 P;padding:18px 30px 14px;border-radius:999px;box-shadow:0 8px 28px rgba(0,0,0,.3);white-space:nowrap">${label}</span>`,
    fn: t => ({s: t > tClick - .05 && t < tClick + .15 ? .92 : 1, ry: t > tClick && t < tClick + .3 ? Math.sin((t - tClick) / .3 * Math.PI) * 70 : 0}),
    draw: (t, lt, oo) => { const sp = oo.el.querySelector('span'); const f = t >= tClick + .15; if (oo.f !== f) { oo.f = f; sp.innerHTML = f ? 'Following ✓' : label; sp.style.background = f ? '#efefef' : col; sp.style.color = f ? '#17191c' : '#fff'; } }});
  A({t0: tClick - .45, t1, x: x + 180, y: y + 80, w: 90, cls: 'noshadow', over: 1, html: CURSOR, enter: 'up', din: .3, z: 68, float: 0,
    fn: t => ({s: t > tClick - .05 && t < tClick + .15 ? .85 : 1})});
  sfx(tClick, 'click', .8);
}

```

## Example index.html
```html
<!doctype html><html><head><meta charset="utf-8">
<style>
@font-face{font-family:P;font-weight:400;src:url(a/Poppins-Regular.ttf)}
@font-face{font-family:P;font-weight:500;src:url(a/Poppins-Medium.ttf)}
@font-face{font-family:P;font-weight:600;src:url(a/Poppins-SemiBold.ttf)}
@font-face{font-family:P;font-weight:700;src:url(a/Poppins-Bold.ttf)}
@font-face{font-family:P;font-weight:800;src:url(a/Poppins-ExtraBold.ttf)}
@font-face{font-family:P;font-weight:900;src:url(a/Poppins-Black.ttf)}
@font-face{font-family:PF;font-style:italic;src:url(a/PlayfairDisplay-Italic.ttf)}
html,body{margin:0;background:#fff}
/* "Don file, ek table" look, white version (user 5 Dec 2026): simple white desk, logo theme: charcoal text, DA = logo champagne, PAAA = charcoal grey, code-drawn. */
#root{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:P,sans-serif;background:linear-gradient(180deg,#FFFFFF 0%,#FAFBFD 60%,#F3F5FA 100%);color:#27272A}
#grid{position:absolute;inset:-120px;background-image:radial-gradient(rgba(39,39,42,.10) 2px,transparent 2.5px);background-size:60px 60px;opacity:.6}
#bgs{position:absolute;inset:0;overflow:hidden}
#tint{position:absolute;inset:0;pointer-events:none}
canvas{position:absolute;left:0;top:0}
#cam{position:absolute;inset:0;transform-origin:50% 45%}
#stage{position:absolute;inset:0}
.item{position:absolute;transform-origin:50% 50%;will-change:transform}
.item img{display:block}
.card{background:#fff;border-radius:22px;box-shadow:0 22px 44px rgba(39,39,42,.14),0 3px 10px rgba(39,39,42,.06);border:3px solid #A8977F;overflow:hidden;color:#27272A}
.strip{display:flex;align-items:center;gap:16px;background:#fff;border-radius:16px;border-left:12px solid #1E3A8A;box-shadow:0 12px 26px rgba(39,39,42,.13);padding:12px 18px 10px 12px;color:#27272A;font:700 30px/1.15 P;white-space:nowrap}
.strip .ic{flex:0 0 72px;height:72px;border-radius:50%;background:#8C7A63;display:flex;align-items:center;justify-content:center}
.strip .v{margin-left:auto;font:700 24px/1 P;color:#B91C1C;background:#FEE2E2;border-radius:10px;padding:8px 10px 6px}
.strip.pa{border-left-color:#E03131}

.num{font-weight:800;font-variant-numeric:tabular-nums}
.pill{display:inline-block;font:700 42px/1 P;padding:20px 36px 16px;border-radius:999px;white-space:nowrap}
.p-gold{background:#1E3A8A;color:#fff;box-shadow:0 12px 26px rgba(30,58,138,.22)}
.p-cream{background:#E03131;color:#fff;box-shadow:0 12px 26px rgba(224,49,49,.22)}
.p-red{background:#DC2626;color:#fff;box-shadow:0 12px 26px rgba(220,38,38,.3)}
.p-out{background:#fff;color:#27272A;border:3px solid #A8977F;box-shadow:0 8px 20px rgba(39,39,42,.1)}
.chipw{text-align:center}
#flash{position:absolute;inset:0;opacity:0;pointer-events:none}
#grain{mix-blend-mode:multiply;opacity:.025}
</style></head><body>
<div id="root">
 <div id="grid"></div>
 <div id="bgs"></div><div id="tint"></div>
 <canvas id="fxb" width="1080" height="1920"></canvas>
 <div id="cam"><div id="stage"></div><canvas id="fx" width="1080" height="1920"></canvas></div>
 <div id="hud" style="position:absolute;inset:0;pointer-events:none"></div>
 <div id="flash"></div>
 <canvas id="grain" width="1080" height="1920"></canvas>
</div>
<script src="engine.js"></script><script src="fx.js"></script><script src="lib.js"></script><script src="cta.js"></script><script src="cues.js"></script><script src="scenes.js"></script>
<script>
let fxb,fx,gr;const TINTS=[];
function TINT(t0,t1,css,fade=.4){TINTS.push({t0,t1,css,fade})}
function seek(t){
  const c=camAt(t);document.getElementById('cam').style.transform=`translate(${c.x*.5}px,${c.y*.5}px) rotate(${c.r}deg) scale(${c.s})`;
  document.getElementById('bgs').style.transform=`translate(${c.x*.25}px,${c.y*.25}px) scale(${1+(c.s-1)*.5})`;
  document.getElementById('grid').style.transform=`translate(${(t*4)%120}px,${(-t*3)%120}px)`;
  for(const b of BGS)renderBG(b,t);
  let tc='',to=0;for(const k of TINTS){if(t>=k.t0-k.fade&&t<=k.t1+k.fade){tc=k.css;to=Math.min(clamp((t-k.t0+k.fade)/k.fade),clamp((k.t1+k.fade-t)/k.fade))}}
  const ti=document.getElementById('tint');ti.style.background=tc;ti.style.opacity=to;
  for(const o of ITEMS)renderItem(o,t);
  for(const h of HOOKS)h(t);
  fx.clearRect(0,0,W,H);drawParts(fx,t);
  fxb.clearRect(0,0,W,H);drawAmb(fxb,t);
  let fo=0,fcol='#fff';for(const f of FLASH){const d=t-f.t;if(d>=0&&d<.6){const v=f.a*Math.exp(-d*7);if(v>fo){fo=v;fcol=f.c}}}
  const fl=document.getElementById('flash');fl.style.opacity=fo;fl.style.background=fcol;
  const g=grains[Math.floor(t*24)%grains.length];gr.clearRect(0,0,W,H);gr.drawImage(g,0,0,1080,1920);
}
async function init(){
  fxb=document.getElementById('fxb').getContext('2d');fx=document.getElementById('fx').getContext('2d');gr=document.getElementById('grain').getContext('2d');
  makeGrain();buildScenes();
  for(const w of [400,500,600,700,800,900]){await document.fonts.load(w+' 50px P','अआक्ष123')}await document.fonts.ready;
  await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));
  const bgi=[...new Set(BGS.map(b=>b.img))];await Promise.all(bgi.map(s=>{const i=new Image();i.src='a/'+s;return i.decode().catch(()=>0)}));
  window.READY=true;
}
init();
</script></body></html>

```

## Example scenes.js (DA vs PAAA reel, final)
```js
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// DA vs PAAA - "Don file, ek table" look, white bg + logo-theme chrome (champagne #A8977F); colourful decent objects: DA blue, PAAA orange, green = ok/registered, red = stop/penalty, yellow = highlight, user 5 Dec 2026: no maroon, no green, no border design (look.md): top-down maroon desk, gold ribbon split, DA ledger (left) vs PAAA envelope (right). Code-drawn; scenes on voice cues (cues.js Q()).
const C={bg:'#27272A',bgD:'#27272A',th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',gold:'#1E3A8A',goldD:'#172554',goldT:'#1E3A8A',goldL:'#E0E7FF',cream:'#E03131',paD:'#B91C1C',env:'#FEE2E2',envS:'#FCA5A5',ok:'#16A34A',bad:'#DC2626',yel:'#FACC15',yelD:'#CA8A04',paper:'#FFFFFF',txt:'#27272A',ink:'#27272A',mut:'#6b7280'};
const ICOL=['#2F6FEB','#F97316','#16A34A','#EAB308','#0EA5E9','#22C55E','#DC2626','#EF7D57'];
const G=s=>`<span style="color:${C.goldT}">${s}</span>`,Cr=s=>`<span style="color:${C.cream}">${s}</span>`;

// ---------- ambient: lamp cone breathing, gold border with a travelling spark, corner flourishes ----------
let END_=70;
function drawAmb(c,t){
  c.save();
  const br=.8+.2*Math.sin(t*.9);
  const g=c.createRadialGradient(170,-80,0,170,-80,1500);g.addColorStop(0,`rgba(168,151,127,${.06*br})`);g.addColorStop(1,'rgba(168,151,127,0)');
  c.fillStyle=g;c.fillRect(0,0,1080,1920);
  // vignette
  const v=c.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(11,26,51,.06)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
  c.restore()}

// ---------- drawn objects ----------
const towerG=(x,y,w,h,col,win)=>{let r=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${col}" stroke-width="6"/>`;
  for(let f=0;f<Math.floor((h-30)/44);f++)for(let k=0;k<3;k++)r+=`<rect x="${x+w*.14+k*w*.27}" y="${y+18+f*44}" width="${w*.17}" height="24" rx="3" fill="${win}"/>`;return r};
// agreement documents: stacked pages, paper clip, coloured title band, body lines, two signature lines (DA = navy, PAAA = sky)
const docSVG=(kind)=>{const da=kind==='DA',col=da?C.gold:C.cream,dk=da?C.goldD:C.paD,
 sub=da?['DEVELOPMENT','AGREEMENT']:['PERMANENT ALTERNATE','ACCOMMODATION AGREEMENT'],who=da?['Society','Builder']:['सदस्य','Builder'];
 const ico=da?`<rect x="36" y="46" width="34" height="46" rx="3" fill="#fff"/>${[0,1,2].map(r=>`<rect x="42" y="${52+r*13}" width="8" height="8" fill="${col}"/><rect x="56" y="${52+r*13}" width="8" height="8" fill="${col}"/>`).join('')}`
  :`<rect x="40" y="44" width="28" height="48" rx="3" fill="#fff"/><circle cx="62" cy="70" r="3" fill="${col}"/>`;
 return `<svg viewBox="0 0 300 380" width="100%" style="overflow:visible;filter:drop-shadow(0 18px 18px rgba(11,26,51,.18))">
 <rect x="22" y="18" width="270" height="356" rx="10" fill="#E5E9F0"/><rect x="11" y="9" width="270" height="356" rx="10" fill="#F1F4F8"/>
 <rect x="0" y="0" width="270" height="356" rx="10" fill="#fff" stroke="#D7DDE6" stroke-width="3"/>
 <path d="M0 10 a10 10 0 0 1 10 -10 h250 a10 10 0 0 1 10 10 v96 h-270z" fill="${col}"/>${ico}
 <text x="88" y="68" font-family="P" font-weight="900" font-size="${da?44:38}" fill="#fff">${kind}</text>
 <text x="88" y="86" font-family="P" font-weight="700" font-size="${da?13:9.5}" letter-spacing=".5" fill="#fff" opacity=".9">${sub[0]}</text><text x="88" y="99" font-family="P" font-weight="700" font-size="${da?13:9.5}" letter-spacing=".5" fill="#fff" opacity=".9">${sub[1]}</text>
 ${[0,1,2,3,4,5].map(i=>`<rect x="26" y="${128+i*24}" width="${[218,190,206,170,214,150][i]}" height="9" rx="4.5" fill="#DDE3EC"/>`).join('')}
 <path d="M30 312 q10 -18 20 -4 t20 -2 t18 -6" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/><path d="M160 310 q12 -16 22 -2 t18 -8 t22 2" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/>
 <line x1="26" y1="320" x2="116" y2="320" stroke="#94A3B8" stroke-width="2"/><line x1="152" y1="320" x2="244" y2="320" stroke="#94A3B8" stroke-width="2"/>
 <text x="71" y="340" font-family="P" font-weight="600" font-size="15" text-anchor="middle" fill="#64748B">${who[0]}</text><text x="198" y="340" font-family="P" font-weight="600" font-size="15" text-anchor="middle" fill="#64748B">${who[1]}</text>
 <path d="M200 -16 v40 a12 12 0 0 0 24 0 v-46 a8 8 0 0 0 -16 0 v40" fill="none" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></svg>`};
const docMini=`<svg viewBox="0 0 70 90" width="100%" style="filter:drop-shadow(0 6px 6px rgba(11,26,51,.2))"><rect x="0" y="0" width="70" height="90" rx="6" fill="#fff" stroke="#D7DDE6" stroke-width="2"/><path d="M0 6 a6 6 0 0 1 6 -6 h58 a6 6 0 0 1 6 6 v16 h-70z" fill="${C.cream}"/><text x="35" y="17" font-family="P" font-weight="900" font-size="13" text-anchor="middle" fill="#fff">PAAA</text>${[0,1,2,3].map(i=>`<rect x="9" y="${32+i*11}" width="${[52,44,50,36][i]}" height="5" rx="2.5" fill="#DDE3EC"/>`).join('')}<path d="M10 80 q6 -8 12 -2 t12 -3" fill="none" stroke="${C.paD}" stroke-width="2"/></svg>`;
const ledgerSVG=`<svg viewBox="0 0 300 380" width="100%" style="overflow:visible;filter:drop-shadow(0 22px 20px rgba(11,26,51,.22))">
 <rect x="10" y="14" width="280" height="356" rx="16" fill="#e4ddd2"/><rect x="0" y="0" width="282" height="360" rx="16" fill="${C.gold}" stroke="${C.goldD}" stroke-width="8"/>
 <rect x="0" y="0" width="40" height="360" rx="12" fill="${C.goldD}"/><rect x="58" y="22" width="204" height="316" rx="8" fill="none" stroke="${C.yel}" stroke-width="3"/>
 ${towerG(116,60,92,150,'#fff','rgba(250,204,21,.85)')}<path d="M104 60 h116 l-14 -18 h-88z" fill="${C.yel}"/>
 <text x="162" y="292" font-family="P" font-weight="900" font-size="70" text-anchor="middle" fill="#fff">DA</text><text x="162" y="324" font-family="P" font-weight="700" font-size="15" letter-spacing="1" text-anchor="middle" fill="#dbe7ff">DEVELOPMENT AGREEMENT</text>
 <path d="M58 22 l26 0 l-26 26z M262 22 l-26 0 l26 26z M58 338 l26 0 l-26 -26z M262 338 l-26 0 l26 -26z" fill="${C.yel}"/></svg>`;
const doorG=(x,y,s,col=C.cream)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="60" height="96" rx="4" fill="${col}" stroke="${C.goldD}" stroke-width="4"/><circle cx="48" cy="52" r="5" fill="${C.gold}"/><rect x="16" y="14" width="28" height="12" rx="3" fill="${C.goldL}"/></g>`;
const envSVG=`<svg viewBox="0 0 320 240" width="100%" style="overflow:visible;filter:drop-shadow(0 18px 18px rgba(11,26,51,.2))">
 <rect x="0" y="0" width="320" height="230" rx="12" fill="${C.env}" stroke="${C.envS}" stroke-width="5"/><path d="M4 8 L160 120 L316 8" fill="#FECACA" stroke="${C.envS}" stroke-width="5"/>
 ${doorG(30,110,.9)}<text x="200" y="200" font-family="P" font-weight="900" font-size="50" text-anchor="middle" fill="${C.paD}">PAAA</text>
 <circle cx="160" cy="120" r="30" fill="${C.bad}" stroke="#991B1B" stroke-width="4"/><text x="160" y="132" font-family="P" font-weight="900" font-size="32" text-anchor="middle" fill="#fff">P</text></svg>`;
const envMini=`<svg viewBox="0 0 100 70" width="100%" style="filter:drop-shadow(0 6px 6px rgba(11,26,51,.18))"><rect x="0" y="0" width="100" height="68" rx="6" fill="${C.env}" stroke="${C.envS}" stroke-width="3"/><path d="M2 4 L50 38 L98 4" fill="none" stroke="${C.envS}" stroke-width="3"/><circle cx="50" cy="38" r="10" fill="${C.gold}"/></svg>`;
const nibSVG=`<svg viewBox="0 0 120 210" width="100%" style="overflow:visible;filter:drop-shadow(0 14px 12px rgba(11,26,51,.2))"><path d="M60 206 L16 86 Q22 40 60 6 Q98 40 104 86 Z" fill="${C.yel}" stroke="${C.yelD}" stroke-width="5"/>
 <path d="M60 206 V96" stroke="${C.bgD}" stroke-width="5"/><circle cx="60" cy="92" r="11" fill="${C.bgD}"/><path d="M30 70 Q60 52 90 70" fill="none" stroke="${C.goldD}" stroke-width="4"/></svg>`;
const builderSVG=`<svg viewBox="0 0 200 220" width="100%" style="overflow:visible;filter:drop-shadow(0 12px 12px rgba(11,26,51,.2))">
 <path d="M26 220 v-46 a74 62 0 0 1 148 0 v46 z" fill="#475569"/><path d="M70 120 l30 34 l30 -34 l12 100 h-84z" fill="${C.yel}"/><path d="M76 176 h48 M72 200 h56" stroke="#fff" stroke-width="7"/>
 <path d="M100 124 l-10 22 l10 30 l10 -30z" fill="#fff"/><circle cx="100" cy="74" r="40" fill="#f2c8a0"/><circle cx="86" cy="76" r="4" fill="#27272A"/><circle cx="114" cy="76" r="4" fill="#27272A"/><path d="M88 94 q12 9 24 0" stroke="#9a5b3a" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M56 66 a44 42 0 0 1 88 0 z" fill="${C.yel}" stroke="${C.yelD}" stroke-width="4"/><rect x="48" y="60" width="104" height="12" rx="6" fill="${C.yelD}"/><rect x="94" y="26" width="12" height="36" rx="5" fill="${C.yelD}"/>
 <g transform="rotate(-18 160 170)"><rect x="132" y="150" width="70" height="26" rx="13" fill="#BFDBFE" stroke="#3A6BD1" stroke-width="4"/><path d="M144 158 h40 M144 168 h28" stroke="#3A6BD1" stroke-width="3"/></g></svg>`;
const bldgSVG=`<svg viewBox="0 0 260 330" width="100%" style="overflow:visible;filter:drop-shadow(0 16px 16px rgba(11,26,51,.18))"><rect x="30" y="40" width="200" height="286" rx="8" fill="${C.paper}" stroke="${C.gold}" stroke-width="6"/>
 ${[0,1,2,3,4].map(r=>[0,1,2].map(k=>`<rect x="${54+k*58}" y="${62+r*46}" width="38" height="28" rx="4" fill="${(r*3+k)%4===1?C.yel:'#BFDBFE'}"/>`).join('')).join('')}
 <rect x="106" y="282" width="48" height="44" rx="4" fill="${C.bg}"/><rect x="18" y="28" width="224" height="18" rx="6" fill="${C.cream}"/></svg>`;
const doorSVG=(no,dc=C.cream)=>`<svg viewBox="0 0 120 180" width="100%" style="overflow:visible;filter:drop-shadow(0 10px 10px rgba(11,26,51,.18))"><rect x="0" y="0" width="120" height="180" rx="8" fill="${C.paper}"/><rect x="12" y="12" width="96" height="168" rx="6" fill="${dc}" stroke="rgba(0,0,0,.18)" stroke-width="4"/>
 <rect x="34" y="30" width="52" height="26" rx="5" fill="${C.goldL}"/><text x="60" y="51" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.ink}">${no}</text><circle cx="90" cy="104" r="7" fill="${C.yel}"/></svg>`;
const SEAL=`<svg viewBox="0 0 200 200" width="100%" style="filter:drop-shadow(0 10px 10px rgba(11,26,51,.2))"><polygon points="${(()=>{let p='';for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%2?92:100;p+=`${100+Math.cos(a)*r},${100+Math.sin(a)*r} `}return p})()}" fill="${C.ok}"/>
 <circle cx="100" cy="100" r="74" fill="none" stroke="#BBF7D0" stroke-width="5"/><text x="100" y="98" font-family="P" font-weight="900" font-size="23" text-anchor="middle" fill="#fff">REGISTERED</text><text x="100" y="128" font-family="P" font-weight="700" font-size="18" text-anchor="middle" fill="#DCFCE7">✓ Act 1908</text></svg>`;
const shieldSVG=(fill,stroke,txt)=>`<svg viewBox="0 0 200 230" width="100%" style="overflow:visible;filter:drop-shadow(0 16px 16px rgba(11,26,51,.18))"><path d="M100 6 L190 38 V110 C190 170 148 206 100 224 C52 206 10 170 10 110 V38 Z" fill="${fill}" stroke="${stroke}" stroke-width="8" opacity=".92"/><path d="M62 116 l26 26 l52 -56" fill="none" stroke="${stroke}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>${txt||''}</svg>`;
const craneSVG=`<svg viewBox="0 0 600 640" width="100%" style="overflow:visible;filter:drop-shadow(0 18px 18px rgba(11,26,51,.18))">
 <rect x="170" y="330" width="230" height="300" fill="${C.paper}" stroke="${C.yel}" stroke-width="6"/>${[0,1,2,3,4].map(r=>[0,1,2].map(k=>`<rect x="${192+k*72}" y="${350+r*56}" width="44" height="30" rx="3" fill="#EDE6DA"/>`).join('')).join('')}
 ${[0,1,2,3].map(i=>`<rect x="${170+i*76}" y="150" width="8" height="180" fill="#94A3B8" opacity=".8"/>`).join('')}<path d="M170 150 h236 M170 210 h236 M170 270 h236" stroke="#94A3B8" stroke-width="6" stroke-dasharray="14 10"/>
 <rect x="460" y="70" width="22" height="560" fill="${C.yel}"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M460 ${90+i*66} l22 33 l-22 33" fill="none" stroke="${C.yelD}" stroke-width="4"/>`).join('')}
 <rect x="80" y="60" width="500" height="20" fill="${C.yel}"/><path d="M80 70 L471 20 L580 70" fill="none" stroke="${C.yel}" stroke-width="5"/><rect x="540" y="80" width="40" height="40" fill="${C.yelD}"/>
 <line x1="210" y1="80" x2="210" y2="230" stroke="#475569" stroke-width="4"/><rect x="186" y="230" width="48" height="30" rx="4" fill="${C.yelD}"/></svg>`;
const magSVG=`<svg viewBox="0 0 200 200" width="100%" style="overflow:visible;filter:drop-shadow(0 14px 14px rgba(11,26,51,.2))"><circle cx="82" cy="82" r="62" fill="rgba(255,248,220,.25)" stroke="${C.gold}" stroke-width="14"/><path d="M128 128 L186 186" stroke="${C.goldD}" stroke-width="24" stroke-linecap="round"/><path d="M50 60 q20 -20 46 -10" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/></svg>`;
// strip icons (64x64, cream on maroon circle)
const ic=b=>`<svg viewBox="0 0 64 64" width="46" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const SIC={
 plus:ic(`<rect x="16" y="16" width="32" height="32"/><path d="M6 6 l8 8 M58 6 l-8 8 M6 58 l8 -8 M58 58 l-8 -8"/>`),
 rent:ic(`<path d="M8 30 L32 10 L56 30 V56 H8 Z"/><text x="32" y="50" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.gold}" stroke="none">₹</text>`),
 bag:ic(`<path d="M22 10 h20 l-6 10 h-8z M14 30 q0 -10 18 -10 q18 0 18 10 v22 q0 6 -6 6 h-24 q-6 0 -6 -6z"/><text x="32" y="51" font-family="P" font-weight="800" font-size="20" text-anchor="middle" fill="${C.gold}" stroke="none">₹</text>`),
 glass:ic(`<path d="M16 6 h32 M16 58 h32 M20 6 q0 18 12 26 q-12 8 -12 26 M44 6 q0 18 -12 26 q12 8 12 26"/>`),
 bank:ic(`<path d="M6 24 L32 8 L58 24 Z M10 54 h44 M14 28 v22 M26 28 v22 M38 28 v22 M50 28 v22"/>`),
 tree:ic(`<circle cx="32" cy="24" r="16"/><path d="M32 40 v18 M20 58 h24"/>`),
 clock:ic(`<circle cx="32" cy="34" r="22"/><path d="M32 22 v13 l9 6 M24 6 h16"/>`),
 plate:ic(`<rect x="6" y="18" width="52" height="28" rx="6"/><text x="32" y="40" font-family="P" font-weight="800" font-size="18" text-anchor="middle" fill="${C.gold}" stroke="none">402</text>`),
 stairs:ic(`<path d="M8 56 h12 v-12 h12 v-12 h12 v-12 h12"/><path d="M40 8 h14 v14"/>`),
 ruler:ic(`<rect x="8" y="8" width="48" height="48"/><path d="M8 20 h8 M8 32 h12 M8 44 h8 M20 56 v-8 M32 56 v-12 M44 56 v-8"/>`),
 park:ic(`<rect x="10" y="8" width="44" height="48" rx="8"/><path d="M26 46 V18 h10 a8 8 0 0 1 0 16 h-10"/>`),
 truck:ic(`<path d="M4 18 h34 v26 H4z M38 26 h12 l8 10 v8 H38"/><circle cx="16" cy="48" r="6"/><circle cx="48" cy="48" r="6"/>`),
 cal:ic(`<rect x="8" y="12" width="48" height="44" rx="6"/><path d="M8 24 h48 M20 6 v10 M44 6 v10 M22 40 l7 7 l14 -14"/>`),
};

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('पुढच्या एका'),Q('हे समजलं'),Q('पण आधी'),Q('DA society आणि builder'),Q('मग कोणत्या करारात'),Q('DA मध्ये सगळ्यांसाठी'),Q('म्हणून दोन्ही'),Q('पण DA झाल्यावर'),Q('अशाच')];
const END=WT[WT.length-1]+2.6;window.END=END;END_=END;S.push(END);
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.025*p})`});
PART({type:'dust',t0:0,t1:END,n:40,life:8,color:'#cbbda7'});

// ---------- helpers ----------
const XL=280,XR=800;
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||58}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-gold',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:.3,exit:'fade',dout:.25},o));
const LAB=(t0,t1,x,y,txt,o={})=>A(Object.assign({t0,t1,x,y,w:o.w||480,cls:'chipw',z:52,enter:'up',din:.35,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.25,html:`<div style="font:700 ${o.fs||34}px/1.25 P;color:${o.col||C.cream};text-shadow:none">${txt}</div>`},o));
const STRIP=(t0,t1,x,y,icon,txt,val,o={})=>A(Object.assign({t0,t1,x,y,w:480,cls:'noshadow',z:45,enter:o.right?'right':'left',din:.45,sfx:'paper',sfxv:.35,float:.12,exit:'fade',dout:.25,
  html:`<div class="strip ${o.right?'pa':''}"><div class="ic" style="background:${o.col||C.gold}">${SIC[icon]}</div><div>${txt}</div>${val?`<div class="v">${val}</div>`:''}</div>`},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const hud=()=>document.getElementById('hud');
const sealAt=(t0,t1,x,y,w,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:SEAL,enter:'stamp',din:.3,sfx:'stamp',sfxv:.7,z:60,float:0,rot:-12,exit:'fade',dout:.2},o));

// page turn: a cream ledger page sweeps right -> left across the screen
function PAGE(t){A({parent:hud(),t0:t-.45,t1:t+.4,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:linear-gradient(90deg,#d9c49a 0%,#EEF2FA 12%,#EEF2FA 88%,#e3e9f2 100%);box-shadow:-40px 0 80px rgba(0,0,0,.5);position:relative">${[...Array(22)].map((_,i)=>`<div style="position:absolute;left:120px;right:120px;top:${180+i*74}px;height:3px;background:rgba(148,163,184,.25)"></div>`).join('')}<div style="position:absolute;left:150px;top:0;bottom:0;width:3px;background:rgba(63,63,70,.25)"></div></div>`,
  fn:tt=>{const p=clamp((tt-(t-.45))/.85);return {dx:lerp(1150,-1150,E.inout(p)),ry:lerp(-35,35,p)}}});
 sfx(t-.4,'paper',.6);sfx(t-.1,'swoosh',.45)}
// split curtain: two dark maroon halves with gold edges close on the centre ribbon, then open
function CURTAIN(t){for(const side of [-1,1])A({parent:hud(),t0:t-.4,t1:t+.5,x:540+side*270,y:960,w:540,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
  html:`<div style="height:1920px;background:#F3F5FA;border-${side<0?'right':'left'}:10px solid ${C.th};box-shadow:0 0 60px rgba(11,26,51,.25)"></div>`,
  fn:tt=>{const p=(tt-(t-.4));const c=p<.4?E.out(clamp(p/.4)):1-E.inout(clamp((p-.45)/.45));return {dx:side*560*(1-c)}}});
 sfx(t-.35,'whoosh',.5);sfx(t,'thud',.4)}

// ---------- HUD: light logo on a white chip, section chip, gold progress bar ----------
A({parent:hud(),t0:-.2,t1:S[9],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(11,26,51,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'DA vs PAAA'],[S[3],'कोण, कोणाशी'],[S[5],'काय लिहिलेलं'],[S[7],'दोन्ही का'],[S[8],'भाग 4']];
A({parent:hud(),t0:.6,t1:S[9],x:800,y:300,w:400,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[9],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[9])*100+'%'}});
// curtain transition removed (user 5 Dec 2026: do not use this kind of animation anywhere)
for(const s of [S[3],S[5],S[8]])PAGE(s);

// horizontal split (user 5 Dec 2026): DA band on top, PAAA band below, logo-theme ribbon between (S1 - S8)
const YT=760,YB=1340,YR=1050;
A({t0:S[1],t1:S[8]-.05,x:540,y:YR,w:960,cls:'noshadow',z:8,enter:'fade',din:.4,float:0,exit:'fade',dout:.2,
  html:`<div style="height:14px;border-radius:7px;background:linear-gradient(180deg,${C.thD},${C.th} 45%,${C.thL} 55%,${C.thD});box-shadow:0 0 20px rgba(168,151,127,.3)"></div>`,
  draw:(t,lt,oo)=>{oo.el.style.clipPath=`inset(0 ${(1-E.out(clamp(lt/.6)))*100}% 0 0)`}});
PILL2(S[1]+.15,S[8]-.05,160,515,'DA','p-gold',{w:260,st:'font-size:40px;padding:14px 0 10px;width:200px;text-align:center',float:0});
PILL2(S[1]+.3,S[8]-.05,160,1110,'PAAA','p-cream',{w:260,st:'font-size:40px;padding:14px 0 10px;width:200px;text-align:center',float:0});

// ============ HOOK (0 - S1): both agreements, both with the builder; one society's, one only yours ============
{const tB=Q('दोन्ही builder'),tS=Q('पण एक society'),tY=Q('आणि एक फक्त'),tF=Q('फरक माहिती');
 TITLE(0,S[1]-.05,430,[[0,`दोन्ही ${G('करार')}`],[L(tB),`दोन्ही ${G('builder')} सोबत`],[L(tS),`पण एक ${G('society')} चा`],[L(tY),`आणि एक ${Cr('फक्त तुमचा')}`],[L(tF),`${G('फरक')} माहिती आहे?`]],{din:.3});
 ICON(L(tS)-.1,S[1]-.05,300,1080,400,bldgSVG,{enter:'rise',din:.55,sfx:'whoosh',z:30,float:.15});
 ICON(.05,S[1]-.05,300,1040,300,docSVG('DA'),{enter:'left',din:.55,sfx:'whoosh',z:40,float:.25,moves:[{t:L(tS),dur:.6,y:1280,s:.62}]});
 ICON(L(tY)-.1,S[1]-.05,790,1090,210,doorSVG('402'),{enter:'rise',din:.5,sfx:'whoosh',z:30,float:.15});
 ICON(.3,S[1]-.05,790,1040,300,docSVG('PAAA'),{enter:'right',din:.55,sfx:'whoosh',z:40,float:.25,moves:[{t:L(tY),dur:.6,y:1280,s:.62}]});
 ICON(L(tB),S[1]-.05,540,680,170,builderSVG,{enter:'pop',din:.45,sfx:'thud',z:45,float:.2});
 PILL2(L(tB)+.25,S[1]-.05,540,830,'builder','p-out',{w:300,st:'font-size:30px;padding:12px 24px 9px',float:0});
 ARROW({t0:L(tB)+.3,t1:S[1]-.05,d:'M450 715 Q350 715 310 785',color:C.gold,sw:8,head:true,z:44,sfxv:.3});
 ARROW({t0:L(tB)+.45,t1:S[1]-.05,d:'M630 715 Q740 715 785 805',color:C.cream,sw:8,head:true,z:44,sfx:''});
 PILL2(L(tS)+.4,S[1]-.05,300,1500,'पूर्ण society','p-gold',{w:480,st:'font-size:34px'});
 PILL2(L(tY)+.4,S[1]-.05,790,1500,'फक्त तुमचा flat','p-cream',{w:480,st:'font-size:34px'});
 A({t0:L(tF),t1:S[1]-.05,x:540,y:1580,w:400,cls:'chipw',z:60,enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,float:0,rot:-8,
   html:`<div style="display:inline-block;border:7px solid ${C.cream};border-radius:16px;padding:10px 30px 6px;color:${C.paD};font:900 64px P;background:#fff">फरक?</div>`});
}

// ============ PROMISE (S1 - S2): DA vs PAAA difference, in simple words ============
{const t=S[1],tD=Q('DA आणि पी ट्रिपल ए मधला'),tSo=Q('सोप्या भाषेत');
 TITLE(L(t),S[2]-.05,400,[[L(t),`पुढच्या ${G('1 मिनिटात')}`],[L(tD),`DA आणि PAAA मधला ${G('फरक')}`],[L(tSo),`${G('सोप्या')} भाषेत`]]);
 ICON(L(t)+.2,S[2]-.05,400,YT,240,docSVG('DA'),{enter:'left',din:.45,z:40});
 ICON(L(t)+.35,S[2]-.05,400,YB,240,docSVG('PAAA'),{enter:'left',din:.45,z:40});
 PILL2(L(tD)+.3,S[2]-.05,770,YT,'society ⇄ builder','p-out',{w:440,st:'font-size:32px;padding:14px 24px 10px'});
 PILL2(L(tD)+.45,S[2]-.05,770,YB,'builder ⇄ तुम्ही','p-out',{w:440,st:'font-size:32px;padding:14px 24px 10px'});
 A({t0:L(tD),t1:S[2]-.05,x:920,y:590,w:140,cls:'noshadow',z:46,enter:'pop',din:.4,sfx:'clock',sfxv:.4,float:.2,
   html:`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="128" fill="#fff" stroke="rgba(168,151,127,.3)" stroke-width="18"/><circle class="ar" cx="150" cy="150" r="128" fill="none" stroke="${C.gold}" stroke-width="18" stroke-dasharray="804" stroke-linecap="round" transform="rotate(-90 150 150)"/><text x="150" y="176" font-family="P" font-weight="900" font-size="84" text-anchor="middle" fill="${C.txt}">60s</text></svg>`,
   draw:(tt,lt,oo)=>{oo.el.querySelector('.ar').style.strokeDashoffset=804*(1-clamp(lt/2.5))}});
}

// ============ RESULT (S2 - S3): which paper, what to look for ============
{const t=S[2],tK=Q('नेमकं काय'),tN=Q('नक्की कळेल');
 TITLE(L(t),S[3]-.05,400,[[L(t),`कोणत्या ${G('कागदावर')}`],[L(tK),`नेमकं ${G('काय शोधायचं')}`]]);
 const pg=(rows,col)=>`<div style="background:${col};color:#fff;font:800 36px/1 P;text-align:center;padding:16px 0 12px;letter-spacing:1px">${rows}</div><div style="padding:4px 28px 24px">${[88,72,82,64,78].map((w,i)=>`<div class="ln ln${i}" style="height:14px;width:${w}%;background:#E2E8F0;border-radius:7px;margin:16px auto 0"></div>`).join('')}</div>`;
 const hl=k=>(tt,lt,oo)=>{for(let i=0;i<5;i++)oo.el.querySelector('.ln'+i).style.background=(i%2===k&&tt>L(tK)+.2)?C.yel+'99':'#E2E8F0'};
 A({t0:L(t),t1:S[3]-.05,x:600,y:YT+20,w:560,cls:'card',html:pg('DA',C.gold),enter:'right',din:.45,sfx:'paper',sfxv:.4,z:40,float:.2,exit:'fade',dout:.2,draw:hl(0)});
 A({t0:L(t)+.15,t1:S[3]-.05,x:600,y:YB+10,w:560,cls:'card',html:pg('PAAA',C.cream),enter:'right',din:.45,sfx:'',z:40,float:.2,exit:'fade',dout:.2,draw:hl(1)});
 ICON(L(t)+.4,S[3]-.05,720,YT,180,magSVG,{enter:'pop',z:50,float:0,moves:[{t:L(tK),dur:.8,x:520,y:YT+60},{t:L(tK)+1,dur:.9,x:720,y:YB},{t:L(tN),dur:.6,x:520,y:YB+50}]});
 for(const [tt,y] of [[L(tK)+.5,YT+40],[L(tN),YB+40]])A({t0:tt,t1:S[3]-.05,x:200,y,w:110,cls:'chipw',z:55,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:.2,html:`<div style="width:96px;height:96px;margin:auto;border-radius:50%;background:${C.ok};color:#fff;font:900 60px/100px P">✓</div>`});
}

// ============ OPEN LOOP 1 (S3 - S4): who, with whom? ============
{const t=S[3],tK=Q('कोण कोणाशी'),tW=Q('कोणाशी करार');
 TITLE(L(t),S[4]-.05,400,[[L(t),`पण ${G('आधी')}...`]]);
 const card=q=>`<div style="padding:60px 20px 54px;text-align:center;font:900 76px/1 P;color:${C.bg}">${q}</div>`;
 A({t0:L(tK),t1:S[4]-.05,x:580,y:YT,w:460,cls:'card',html:card('कोण?'),enter:'flip',din:.5,sfx:'whoosh',sfxv:.5,z:40,float:.25,exit:'flip',dout:.25});
 A({t0:L(tW),t1:S[4]-.05,x:580,y:YB,w:460,cls:'card',html:card('कोणाशी?'),enter:'flip',din:.5,sfx:'whoosh',sfxv:.5,z:40,float:.25,exit:'flip',dout:.25});
}

// ============ VALUE 1 (S4 - S5): parties, how many, registered, order ============
{const t=S[4],tB=Q('पूर्ण building'),t1=Q('एकच'),tP=Q('पी ट्रिपल ए builder'),tM=Q('प्रत्येक सदस्य'),tJ=Q('जितके flat'),tT=Q('तितके'),tR=Q('दोन्ही करार registered'),tK=Q('आणि क्रमही'),tA=Q('आधी DA'),tG=Q('मग पी ट्रिपल');
 const tO=L(tK);
 TITLE(L(t),S[5]-.05,400,[[L(t),`${G('DA')}: society ⇄ builder`],[L(tP),`${Cr('PAAA')}: builder ⇄ प्रत्येक सदस्य`],[L(tR),`दोन्ही ${G('registered')}`],[tO,`${G('क्रम')} ठरलेला`]],{fs:52});
 // top band: one society building <-> builder, ONE agreement
 ICON(L(t),tO,230,YT+20,190,bldgSVG,{enter:'rise',din:.5,sfx:'whoosh',z:30,fn:bump(L(tB),.1)});
 ICON(L(t)+.5,tO,560,YT,140,builderSVG,{enter:'pop',din:.45,sfx:'thud',z:32});
 LAB(L(t)+.6,tO,560,YT+118,'builder',{fs:28,col:C.goldT,w:200});
 ARROW({t0:L(t)+.7,t1:tO,d:`M350 ${YT-20} H470`,color:C.gold,sw:9,z:31,sfxv:.3});
 ARROW({t0:L(t)+.9,t1:tO,d:`M470 ${YT+30} H350`,color:C.gold,sw:9,z:31,sfx:''});
 A({t0:L(t1),t1:tO,x:850,y:YT+30,w:320,cls:'chipw',z:55,enter:'stamp',din:.3,sfx:'stamp',sfxv:.55,float:0,
   html:`<div style="display:inline-flex;align-items:center;gap:14px"><div style="width:100px;height:100px;border-radius:50%;background:${C.gold};color:#fff;font:900 68px/106px P">1</div><div style="font:800 36px/1.1 P;color:${C.txt};text-align:left">पूर्ण<br>building</div></div>`});
 // bottom band: builder -> each member's door, one PAAA per flat
 ICON(L(tP),tO,540,YB-150,120,builderSVG,{enter:'pop',din:.45,sfx:'thud',z:32});
 const DOORS=[];for(let k=0;k<6;k++)DOORS.push([245+k*118,YB+95,`${40+k+1}`.replace(/^4/,'40')]);
 DOORS.forEach(([x,y,n],i)=>{n=['401','402','403','404','405','406'][i];ICON(L(tP)+.3+i*.1,tO,x,y,88,doorSVG(n,C.cream),{enter:'pop',din:.35,sfx:i?'':'pop',z:30,float:.1});
   ARROW({t0:L(tM)+i*.08,t1:tO,d:`M540 ${YB-85} Q${(540+x)/2} ${YB-40} ${x} ${y-70}`,color:C.cream,sw:4,head:false,z:29,drawT:.45,sfx:i?'':'swoosh',sfxv:.3});
   ICON(L(tJ)+i*.12,tO,x+30,y+45,48,docMini,{enter:'spin',din:.35,sfx:'pop',sfxv:.25,z:34,float:.2})});
 A({t0:L(tJ),t1:tO,x:540,y:YB+245,w:500,cls:'chipw',z:55,enter:'up',din:.35,sfx:'pop',sfxv:.3,float:0,html:'',
   texts:[[L(tJ),`<span class="pill p-cream" style="font-size:32px;padding:14px 22px 10px">जितके flat...</span>`],[L(tT),`<span class="pill p-cream" style="font-size:32px;padding:14px 22px 10px">तितके PAAA = 6</span>`]]});
 sealAt(L(tR)+.05,tO,930,YT-150,140,{rot:-12});
 sealAt(L(tR)+.4,tO,930,YB-150,140,{rot:-12});
 // order: first DA, then PAAA
 ICON(tO+.1,S[5]-.05,360,YT+10,240,docSVG('DA'),{enter:'left',din:.45,z:40,fn:bump(L(tA),.12)});
 ICON(tO+.25,S[5]-.05,360,YB,240,docSVG('PAAA'),{enter:'left',din:.45,z:40,sfx:'',fn:bump(L(tG),.12)});
 const badge=(n,bc=C.gold)=>`<div style="width:96px;height:96px;margin:auto;border-radius:50%;background:${bc};color:#fff;font:900 58px/102px P;box-shadow:0 8px 18px rgba(0,0,0,.25)">${n}</div>`;
 A({t0:L(tA),t1:S[5]-.05,x:140,y:YT+10,w:110,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,html:badge('1')});
 A({t0:L(tG),t1:S[5]-.05,x:140,y:YB,w:110,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.4,float:0,html:badge('2',C.cream)});
 ARROW({t0:L(tA)+.3,t1:S[5]-.05,d:`M760 ${YT+70} Q840 ${YR} 760 ${YB-70}`,color:C.gold,sw:10,z:44,drawT:.6,sfxv:.35});
 LAB(L(tA),S[5]-.05,760,YT,`आधी ${G('DA')}`,{fs:50,w:360,col:C.txt});
 LAB(L(tG),S[5]-.05,760,YB,`मग ${Cr('PAAA')}`,{fs:50,w:360,col:C.txt});
}

// ============ OPEN LOOP 2 (S5 - S6): what is written in which? ============
{const t=S[5];
 TITLE(L(t),S[7]-.05,400,[[L(t),`कोणत्या करारात ${G('काय')}?`],[Q('DA मध्ये सगळ्यांसाठी')-.12,`DA: ${G('सगळ्यांसाठी समान')}`],[Q('पी ट्रिपल ए मध्ये फक्त')-.12,`PAAA: ${Cr('फक्त तुमचं')}`]],{fs:54});
 for(const [y,d] of [[YT+30,0],[YB+30,.15]])A({t0:L(t)+d,t1:S[6]+.2,x:600,y,w:620,cls:'card',enter:'flipx',din:.5,sfx:d?'':'paper',sfxv:.45,z:40,float:.2,exit:'fade',dout:.25,
   html:`<div style="padding:10px 30px 30px">${[80,66,74,58,70].map(w=>`<div style="height:16px;width:${w}%;border-bottom:4px dotted #94A3B8;margin:24px 0 0"></div>`).join('')}</div>`,
   draw:(tt,lt,oo)=>{oo.el.style.boxShadow=`0 22px 44px rgba(30,41,59,.14), 0 0 0 ${Math.sin(lt*6)>0?6:0}px rgba(168,151,127,.5)`}});
}

// ============ VALUE 2 (S6 - S7): DA = common terms for all · PAAA = only yours ============
{const t=S[6],tP=Q('पी ट्रिपल ए मध्ये फक्त');
 const GX=[290,790],dim=(tt)=>({o:tt>L(tP)?lerp(1,.55,clamp((tt-L(tP))/.5)):1,s:tt>L(tP)?lerp(1,.96,clamp((tt-L(tP))/.5)):1});
 const LS=[['Extra carpet','plus','Extra carpet'],['भाडं corpus','rent','भाडं'],['corpus','bag','corpus'],['कामाची मुदत','glass','कामाची मुदत'],['वीस टक्के','bank','20% bank guarantee'],['amenities','tree','amenities'],['उशीर झाला','clock','उशीर = दंड']];
 LS.forEach(([q,icn,txt],i)=>STRIP(L(Q(q,t)),S[7]-.05,GX[i%2],600+Math.floor(i/2)*116,icn,txt,'',{w:430,col:i===6?C.bad:C.gold,fn:dim}));
 PILL2(L(Q('वीस टक्के',t))+.2,S[7]-.05,GX[1],600+3*116,'MCS Act 79A','p-out',{w:430,st:'font-size:24px;padding:10px 18px 8px',sfx:'',fn:dim});
 const RS=[['तुमचा flat नंबर','plate','flat नंबर','402'],['मजला','stairs','मजला','4था'],['carpet area','ruler','carpet area','sq ft'],['parking','park','parking','P-12'],['तुमचं भाडं','truck','भाडं + shifting','₹'],['ताबा कधी','cal','ताबा तारीख','दिनांक']];
 RS.forEach(([q,icn,txt,val],i)=>STRIP(L(Q(q,tP)),S[7]-.05,GX[i%2],1190+Math.floor(i/2)*120,icn,txt,val,{right:1,w:430,col:C.cream}));
 PILL2(L(Q('तुमचा flat नंबर',tP))+.3,S[7]-.05,540,1190+3*120-6,'उदा. = फक्त उदाहरण','p-out',{w:480,st:'font-size:24px;padding:10px 18px 8px',sfx:''});
}

// ============ WHY BOTH (S7 - S8): DA guards the society, PAAA guards your flat ============
{const t=S[7],tD=Q('DA पूर्ण society'),tP=Q('पी ट्रिपल ए तुमच्या flat');
 TITLE(L(t),S[8]-.05,400,[[L(t),`म्हणून ${G('दोन्ही')} हवेत`]]);
 ICON(L(t)+.1,S[8]-.05,400,YT+15,160,bldgSVG,{enter:'rise',din:.5,sfx:'whoosh',z:32});
 ICON(L(tD),S[8]-.05,400,YT+10,300,shieldSVG('rgba(30,58,138,.10)',C.gold),{enter:'zoom',din:.45,sfx:'reveal',sfxv:.5,z:30,float:.1,pulse:.6});
 LAB(L(tD)+.3,S[8]-.05,780,YT,`पूर्ण ${G('society')} चं<br>रक्षण`,{fs:44,w:420,col:C.txt});
 ICON(L(t)+.3,S[8]-.05,400,YB+5,135,doorSVG('402'),{enter:'rise',din:.5,sfx:'',z:32});
 ICON(L(tP),S[8]-.05,400,YB,300,shieldSVG('rgba(224,49,49,.10)',C.cream),{enter:'zoom',din:.45,sfx:'reveal',sfxv:.5,z:30,float:.1,pulse:.6});
 LAB(L(tP)+.3,S[8]-.05,780,YB,`${Cr('तुमच्या flat')} चं<br>रक्षण`,{fs:44,w:420,col:C.txt});
}

// ============ TEASE PART 4 (S8 - S9): builder stops work after the DA? ============
{const t=S[8],tW=Q('काम करत नसेल'),tN=Q('पुढच्या भागात');
 TITLE(L(t),S[9]-.05,420,[[L(t),`${G('DA')} झाल्यावर...`],[L(tW),`builder ${G('काम')} करत नसेल तर?`]],{fs:56});
 ICON(L(t)+.1,S[9]-.05,540,1010,640,craneSVG,{enter:'rise',din:.6,sfx:'whoosh',z:35,float:.1,fn:(tt,lt)=>({r:lt<1.2?Math.sin(lt*9)*1.2*Math.exp(-lt*2):0})});
 A({t0:L(tW)+.3,t1:S[9]-.05,x:900,y:590,w:160,cls:'chipw',z:56,enter:'pop',din:.35,sfx:'ding',sfxv:.45,float:.4,pulse:1,html:`<div style="font:900 140px/1 P;color:${C.bad}">?</div>`});
 PILL2(L(tW)+.5,S[9]-.05,540,1420,'⏸ काम बंद','p-red',{w:360,st:'font-size:34px',sfx:'alert'});
 PILL2(L(tN),S[9]-.05,540,1545,'भाग 4 लवकरच →','p-gold',{sfx:'reveal',st:'font-size:40px'});
}

// ============ OUTRO (S9 - END) ============
{const t=S[9];
 TITLE(L(t),END+1,520,[[L(t),`अशाच ${G('अपडेटसाठी')}`]],{fs:56});
 A({t0:L(t)+.1,t1:END+1,x:540,y:860,w:560,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'whoosh',sfxv:.3,float:.15,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:34px;padding:50px 56px;box-shadow:0 30px 60px rgba(0,0,0,.4)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(t)+.3,END+1,Q('फॉलो'),{y:1200,col:C.gold});
 A({t0:L(t)+.3,t1:END+1,x:540,y:1420,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#F3F5FA;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.bg}">MCS Act कलम 79A, निर्देश 4 जुलै 2019 · Registration Act, 1908<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}

```

## Example cues.js format (made by our tool from the voice; first 600 chars)
```js
// script-word timings: SW = script words (script.md ElevenLabs block), WT = voice start of each word. Made by tools/make_cues_js.py
const SW=["दोन्ही", "करार", "दोन्ही", "builder", "सोबत", "पण", "एक", "society", "चा", "आणि", "एक", "फक्त", "तुमचा", "फरक", "माहिती", "आहे", "पुढच्या", "एका", "मिनिटात", "DA", "आणि", "पी", "ट्रिपल", "ए", "मधला", "फरक", "सोप्या", "भाषेत", "समजून", "घेऊया", "हे", "समजलं", "तर", "कोणत्या", "कागदावर", "नेमकं", "काय", "शोधायचं", "हे", "तुम्हाला", "नक्की", "कळेल", "पण", "आधी", "कोण", "कोणाशी", "करार", "करतं", "DA", "society", "आणि", "builder", "मध्ये", "होतो", "पूर्ण", 
// ... (WT array of word start times follows; Q(phrase) looks up a phrase)
```

## Example script.md
````md
# DA आणि PAAA मध्ये नक्की फरक काय? — redevelopment series 3/4 (draft 1)
Topic card t0512c / `redev_da_vs_paaa`. Side-by-side comparison of part 1 (DA) and part 2 (PAAA). Part 4 (builder बदलता येतो का?) only teased.
Format (user 5 Dec 2026): Hook → Promise → Result → Open loop 1 → Value 1 → Open loop 2 → Value 2 → CTA. Target 60-75 s at Bunty pace (~2.5 words/s).

## ElevenLabs (paste as is, with audio tags)
[curious] दोन्ही करार. दोन्ही builder सोबत. पण एक society चा, आणि एक फक्त तुमचा. फरक माहिती आहे?

[confident] पुढच्या एका मिनिटात, DA आणि पी ट्रिपल ए मधला फरक, सोप्या भाषेत समजून घेऊया.

हे समजलं, तर कोणत्या कागदावर नेमकं काय शोधायचं, हे तुम्हाला नक्की कळेल.

[curious] पण आधी, कोण, कोणाशी करार करतं?

[serious] DA, society आणि builder मध्ये होतो. पूर्ण building साठी, एकच. पी ट्रिपल ए, builder आणि प्रत्येक सदस्य यांच्यात होतो. म्हणजे जितके flat, तितके पी ट्रिपल ए. दोन्ही करार registered असतात. आणि क्रमही ठरलेला. आधी DA, मग पी ट्रिपल ए.

[curious] मग कोणत्या करारात, काय लिहिलेलं असतं?

[confident] DA मध्ये, सगळ्यांसाठी समान मुद्दे. Extra carpet, भाडं, corpus, कामाची मुदत, वीस टक्के bank guarantee, amenities, आणि उशीर झाला तर दंड. पी ट्रिपल ए मध्ये, फक्त तुमचं. तुमचा flat नंबर, मजला, carpet area, parking, तुमचं भाडं आणि shifting, आणि ताबा कधी मिळणार ती तारीख.

[serious] म्हणून दोन्ही हवेत. DA, पूर्ण society चं रक्षण करतो. पी ट्रिपल ए, तुमच्या flat चं.

[curious] पण DA झाल्यावर builder काम करत नसेल, तर? पुढच्या भागात.

[confident] अशाच अपडेटसाठी, आमच्या पेजला फॉलो करा.

## Beats
| Part | Line | On screen |
|---|---|---|
| Hook | दोन्ही करार, दोन्ही builder सोबत; एक society चा, एक तुमचा | two papers slide in from both sides to one builder hand; one paper grows over the whole society block, the other shrinks onto one flat door |
| Promise | एका मिनिटात, DA आणि PAAA मधला फरक | screen splits into two columns "DA | PAAA", 60 s ring at the top |
| Result | कोणत्या कागदावर काय शोधायचं | magnifier slides over two papers, check marks |
| Open loop 1 | कोण, कोणाशी? | two cards flip: कोण? कोणाशी? |
| Value 1 | DA = society ↔ builder, one for whole building; PAAA = builder ↔ each member, one per flat; both registered; DA first then PAAA | left: building ⇄ builder with "1"; right: builder → many flat doors, counter 1, 2, 3 ... "जितके flat, तितके PAAA"; "Registered" stamp lands on both; timeline arrow "① DA → ② PAAA" |
| Open loop 2 | कोणत्या करारात काय? | two blank forms side by side |
| Value 2 | DA: extra carpet, rent, corpus, timeline, 20% BG, amenities, penalty · PAAA: flat no., floor, carpet, parking, rent + shifting, possession date | left list fills on the DA paper (society icon), right list fills on the PAAA paper (one door icon); each item with its own icon |
| Why both | DA society चं रक्षण, PAAA तुमच्या flat चं | big shield over building (DA), small shield over one flat (PAAA) |
| Tease part 4 | builder काम करत नसेल तर? | half-built tower, crane stopped, "?" — "भाग 4" |
| CTA | follow | logo + Follow; end card "माहितीसाठी, कायदेशीर सल्ला नाही" |

## Fact table
| Claim | Value | Check |
|---|---|---|
| Rules | Directions under Section 79A, MCS Act 1960, dated 4 July 2019 | same source as parts 1 and 2 |
| DA parties | Society ↔ developer, one agreement for the project | 79A directions (part 1 fact table) |
| PAAA parties | Developer ↔ each individual member (society usually confirming party) | 79A directions; Bombay HC, K.M. Adityaraj Builders v. State of Maharashtra (9 Mar 2023) (part 2 fact table) |
| "जितके flat, तितके PAAA" | one PAAA per member/flat | follows from "each member"; a member holding two flats may have one PAAA covering both — simplification, said for the common case |
| Both registered | DA and PAAAs registered under Registration Act, 1908 | 79A directions |
| Order: DA first, then PAAA | PAAA flows from the DA; Bombay HC 2023 treats PAAA as executed in pursuance of the DA | 79A directions sequence; HC judgment (part 2) |
| DA contents: extra carpet, rent, corpus, timeline, amenities, penalty | to be written in DA; amounts negotiated, no fixed figure in law | part 1 fact table; no numbers in voice except 20% |
| 20% bank guarantee | 20% of total project value | 79A directions (part 1) |
| Timeline (2 yr / 3 yr) | not said in this reel, only "कामाची मुदत" | — |
| PAAA contents: flat no., floor, carpet, parking, rent + shifting, possession date | what a PAAA normally states | part 2 fact table; voice says "लिहिलेलं असतं", not a statutory list |
| "DA society चं रक्षण, PAAA तुमच्या flat चं" | framing / summary, not a legal statement | — |
| Stamp duty | NOT used (rates may have changed since 2023) | — |

## Notes
- PAAA is written "पी ट्रिपल ए" in the ElevenLabs block only (user 5 Dec 2026: say "P triple A"; TTS read "PAAA" as "PAAAA"); everywhere else stays PAAA. Whisper will transcribe it as letters, map it back in cues.
- Voice block: 155 words → ~62 s at 2.5 words/s.
- Rent appears in both lists: DA = common rent terms for all members, PAAA = your own rent + shifting. Voice says "तुमचं भाडं" in PAAA to keep it clear.
- No numbers except "वीस टक्के" (verified 79A). Sample values on screen only, clearly as example.
- Not legal advice; on screen at end: "माहितीसाठी, कायदेशीर सल्ला नाही".
- Part 4 (builder बदलता येतो का?) only teased.

## Short caption
DA आणि PAAA मध्ये नक्की फरक काय? 📄📄
◾ DA = society आणि builder, पूर्ण building साठी एकच
◾ PAAA = builder आणि प्रत्येक सदस्य, जितके flat तितके PAAA
◾ दोन्ही registered; आधी DA, मग PAAA
◾ DA मध्ये: extra carpet, भाडं, corpus, मुदत, 20% bank guarantee, amenities, दंड
◾ PAAA मध्ये: तुमचा flat नंबर, मजला, carpet, parking, भाडं + shifting, ताबा तारीख
DA झाल्यावर builder काम करत नसेल तर? → भाग 4 लवकरच
Redevelopment होणाऱ्या society तील मित्रांना पाठवा.
* MCS Act कलम 79A, 4 जुलै 2019 चे निर्देश. ही माहिती आहे, कायदेशीर सल्ला नाही.
#Redevelopment #DA #PAAA #HousingSociety #SRSDwell

## YouTube
### Title
DA आणि PAAA मध्ये नक्की फरक काय? Redevelopment मध्ये दोन्ही करार का हवेत #Shorts
### Description
दोन्ही करार, दोन्ही builder सोबत. पण एक society चा, आणि एक फक्त तुमचा. DA आणि PAAA मधला फरक, सोप्या भाषेत.

◾ DA (Development Agreement): society आणि builder मध्ये, पूर्ण building साठी एकच
◾ PAAA (Permanent Alternate Accommodation Agreement): builder आणि प्रत्येक सदस्य यांच्यात, जितके flat तितके PAAA
◾ दोन्ही करार registered असतात (Registration Act, 1908)
◾ क्रम ठरलेला: आधी DA, मग PAAA
◾ DA मध्ये सगळ्यांसाठी समान मुद्दे: extra carpet, भाडं, corpus, कामाची मुदत, 20% bank guarantee, amenities, उशीर झाला तर दंड
◾ PAAA मध्ये फक्त तुमचं: flat नंबर, मजला, carpet area, parking, भाडं + shifting, ताबा तारीख
◾ म्हणून दोन्ही हवेत: DA पूर्ण society चं रक्षण करतो, PAAA तुमच्या flat चं

DA झाल्यावर builder काम करत नसेल तर? पुढच्या भागात (भाग 4). Redevelopment होणाऱ्या society तील मित्रांना हा व्हिडिओ पाठवा.
* आधार: MCS Act कलम 79A अंतर्गत 4 जुलै 2019 चे redevelopment निर्देश. ही माहिती आहे, कायदेशीर सल्ला नाही; तुमच्या society / flat साठी वकील / PMC चा सल्ला घ्या.

#Shorts #Redevelopment #DA #PAAA #HousingSociety #SRSDwell
### Tags
DA vs PAAA, development agreement, PAAA, permanent alternate accommodation agreement, DA PAAA difference, society redevelopment Maharashtra, redevelopment process Marathi, section 79A MCS Act, 79A directions 2019, redevelopment bank guarantee, redevelopment corpus rent, housing society Mumbai Navi Mumbai, पुनर्विकास, SRS Dwell

````

## Example look.md
````md
# DA vs PAAA reel - look plan (LOOK_REMIX.md step 4) · 5 Dec 2026

## The look in one line
**"Don file, ek table" (two files, one desk)**: top-down view of a simple white document desk under a warm lamp. The screen is split horizontally (user 5 Dec 2026: top/bottom instead of left/right) by a thin logo-champagne ribbon: **top band = DA** (a big gold-bound society ledger with a tower embossed on it), **bottom band = PAAA** (a slim cream envelope with one door embossed on it). Everything is compared left vs right. Code-drawn, no images.

| | This reel | Last 3 reels |
|---|---|---|
| Palette | White bg + logo-theme frame (champagne #A8977F for logo chip, progress, ribbon, chips); objects colourful by meaning (user 5 Dec 2026): DA navy #1E3A8A (ledger "DEVELOPMENT AGREEMENT"), PAAA red #E03131 (agreement paper with red band), green = registered/ok, red = काम बंद/दंड, yellow = highlight/nib/crane, doors in 6 colours; no purple, no border design | white ledger · sunrise orange/teal · dusk lavender/amber |
| World | Top-down desk, lamp light cone, gold filigree border lines that draw themselves, split screen | ledger grid · construction site · cut-section tower city |
| Shape language | Bound ledger vs envelope, gold foil lines, wax seals, ribbon bookmarks, ticket-style checklist strips that slide out of each file | form cards · stencil boards · rounded white cards |
| Hero objects | ledger + envelope, builder figure (hard hat + blueprint) in the middle, society building icon vs one door icon, envelopes multiplying out of flat doors (counter "जितके flat, तितके PAAA"), two wax "Registered" seals, ribbon timeline ① DA → ② PAAA, two shields (big over building, small over one flat), stopped crane + "?" for part 4 | |
| Transition | **Page turn** (ledger page flips to next section) + **split curtain** (centre ribbon opens/closes the two halves) | grid flip · crane swing · zoom-through-window |

## Ambient (all reel)
Dust motes drifting in the lamp cone, lamp light breathing slowly, gold filigree lines tracing the border, paper corners lifting slightly, slow camera drift over the desk. Progress = the centre gold ribbon fills from top to bottom.

## Scenes (on voice cues, vo_t.wav 65.8 s)
- Hook (0-5.8): two papers slide in from left and right to the gold pen nib in the middle ("दोन्ही builder सोबत"); left paper grows and covers a whole society block ("society चा"), right paper shrinks onto one door ("फक्त तुमचा"); "फरक?" stamp.
- Promise (5.8-10.7): gold ribbon drops down the middle, splits screen into "DA | PAAA" headers, small 60 s ring.
- Result (10.7-15.0): a magnifier slides over both files, gold check marks "काय शोधायचं".
- Open loop 1 (15.0-17.4): two cards flip: कोण? · कोणाशी?
- Value 1 (17.4-32.2): left: building ⇄ pen nib, big "1" ("एकच"); right: pen nib → doors, envelopes pop out of each door, counter 1 → 24 ("जितके flat, तितके PAAA"); two wax seals land on both ("registered", 27.5); ribbon timeline ① DA → ② PAAA (29.2-32.2).
- Open loop 2 (32.2-34.6): both files open, blank pages, cursor blink.
- Value 2 (34.6-53.7): left page: 7 strips slide out one per word (extra carpet · भाडं · corpus · मुदत · 20% bank guarantee · amenities · दंड) each with a small gold icon; right page: 6 strips (flat नंबर · मजला · carpet area · parking · भाडं + shifting · ताबा तारीख), sample values marked "उदा.".
- Why both (53.7-58.6): big gold shield over the building (DA), small cream shield over one flat (PAAA).
- Tease (58.6-63.2): page turn to a half-built tower, crane stopped, "?" and "भाग 4".
- CTA (63.2-65.8): logo on white chip + Follow, small "माहितीसाठी, कायदेशीर सल्ला नाही".

````
