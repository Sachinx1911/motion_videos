// Structural audit: C1, C2-A, C2-B, C3 (redev series, 10 Dec 2026). Look "Signal check" (look.md, storyboard approved):
// concrete-grey daylight + survey grid, mint scan line, fresh navy text, 4 signal colours = 4 codes.
// Every element at its spoken word minus 0.12 s (L). Cue times come from site/cues.js via Q('phrase', after).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const C={bg:'#E8EAED',bg2:'#F3F4F6',grid:'#D6DADF',n:'#15264A',nL:'#5A6886',r:'#FF5A48',a:'#F59E2B',y:'#FFD23F',g:'#2D9C5A',m:'#2EC4B6',wall:'#D9CDB9',wallD:'#B9AC97',win:'#9FC1D3',lit:'#FFE9A6',skin:'#C98E67'};
const COL={C1:C.r,'C2-A':C.a,'C2-B':C.y,C3:C.g};
const ON={C1:'#fff','C2-A':'#fff','C2-B':C.n,C3:'#fff'};
{const st=document.createElement('style');st.textContent=`
#root{background:${C.bg}!important;color:${C.n}}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.04!important}
#bgs{background-image:linear-gradient(${C.grid} 2px,transparent 2px),linear-gradient(90deg,${C.grid} 2px,transparent 2px);background-size:60px 60px;opacity:.9}
.cd{background:#fff;border-radius:28px;box-shadow:8px 12px 0 rgba(21,38,74,.12);color:${C.n};text-align:center}
.pl{display:inline-block;border-radius:999px;padding:16px 38px 12px;font:800 46px/1.3 P;white-space:nowrap;box-shadow:0 10px 0 rgba(21,38,74,.12)}
.pl.n{background:${C.n};color:#fff}.pl.g{background:${C.g};color:#fff}.pl.r{background:${C.r};color:#fff}.pl.w{background:#fff;color:${C.n}}
.hd{font:800 62px/1.45 P;color:${C.n};text-align:center}
.rv{display:inline-block}.red{color:${C.r}}.grn{color:${C.g}}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=85.5;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t])}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px) scale(${.9+.1*E.back(p)})`}};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.5,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||960,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45,sfx:'pop',sfxv:.3,enter:'pop',din:.4,fn:null},o));
const CODEPILL=(k,extra='',fs=54)=>`<span class="pl" style="background:${COL[k]};color:${ON[k]};font-size:${fs}px">${k}${extra}</span>`;
const q=(o,s)=>o.el.querySelector(s), qa=(o,s)=>o.el.querySelectorAll(s);
const fadeAt=(e,t,t0,d=.35)=>{const p=E.out(clamp((t-t0)/d));e.style.opacity=p;return p};

// ---------- drawings ----------
// old society block (viewBox -260 -760 520 780). Layers toggled in draw(): .crk (cracks), .scf (scaffold), .lt (lit windows), .pat (green patch), .plate
const BLDG=(o={})=>{let s=`<svg viewBox="-280 -760 560 790" width="100%" style="overflow:visible">`;
 s+=`<rect x="-230" y="-600" width="460" height="600" fill="${C.wall}" stroke="${C.n}" stroke-width="9"/><rect x="-252" y="-632" width="504" height="36" fill="${C.wallD}" stroke="${C.n}" stroke-width="9"/>`;
 s+=`<path d="M-205 -430 q34 60 -10 130 M190 -250 q-20 50 10 110" stroke="#9C8E78" stroke-width="16" fill="none" opacity=".45"/>`;
 for(let r=0;r<4;r++)for(let c=0;c<3;c++){const x=-170+c*120,y=-560+r*140;s+=`<rect x="${x}" y="${y}" width="90" height="90" fill="${C.win}" stroke="${C.n}" stroke-width="7"/>`;
   if((r+c)%2==0||r==3&&c==1)s+=`<rect class="lt" x="${x+4}" y="${y+4}" width="82" height="82" fill="${C.lit}" opacity="0"/>`;}
 s+=`<rect x="-46" y="-112" width="92" height="112" fill="${C.n}"/>`;
 s+=`<path class="hair" d="M62 -600 l-26 70 l30 42 l-36 82 l26 52 M-120 -262 l42 30 l-10 42 l36 30" stroke="#6B5E4C" stroke-width="5" fill="none"/>`;
 s+=`<path class="crk" pathLength="1" d="M62 -600 l-26 70 l30 42 l-36 82 l26 52 l-20 60 M-120 -262 l42 30 l-10 42 l36 30 l-14 40" stroke="${C.r}" stroke-width="12" stroke-linecap="round" fill="none" stroke-dasharray="1" stroke-dashoffset="1"/>`;
 s+=`<g class="scf" opacity="0">`;for(let i=-270;i<=270;i+=108)s+=`<rect x="${i-6}" y="-650" width="12" height="650" fill="#8A8F98"/>`;for(let j=-610;j<=-10;j+=120)s+=`<rect x="-280" y="${j-6}" width="560" height="12" fill="#8A8F98"/>`;s+=`<path d="M-270 -610 L-162 -490 M-54 -490 L54 -370 M162 -250 L270 -130" stroke="#8A8F98" stroke-width="8"/></g>`;
 s+=`<g class="pat" opacity="0"><rect x="-150" y="-292" width="0" height="64" rx="12" fill="${C.g}"/><rect class="roll" x="-170" y="-302" width="34" height="84" rx="10" fill="${C.n}"/></g>`;
 if(o.plate)s+=`<g class="plate"><rect x="-120" y="-730" width="240" height="74" rx="14" fill="${C.n}"/><text y="-678" font-size="44" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">${o.plate}</text></g>`;
 return s+`</svg>`};
const PERSON=(c=C.n)=>`<svg viewBox="-30 -100 60 130" width="100%"><circle r="24" cy="-72" fill="${c}"/><rect x="-26" y="-44" width="52" height="74" rx="22" fill="${c}"/></svg>`;
const BOX=`<svg viewBox="0 0 80 64" width="100%"><rect x="3" y="3" width="74" height="58" rx="6" fill="#C99A62" stroke="${C.n}" stroke-width="5"/><path d="M3 22h74M40 3v19" stroke="${C.n}" stroke-width="4"/></svg>`;
const NOTICE=`<svg viewBox="-150 -110 300 220" width="100%"><rect x="-140" y="-90" width="280" height="190" rx="12" fill="#fff" stroke="${C.n}" stroke-width="6"/><text y="-28" font-size="44" font-weight="800" fill="${C.r}" text-anchor="middle" font-family="P">नोटीस</text><rect x="-100" y="4" width="200" height="12" rx="6" fill="#C9CED6"/><rect x="-100" y="34" width="150" height="12" rx="6" fill="#C9CED6"/><rect x="-100" y="64" width="180" height="12" rx="6" fill="#C9CED6"/><circle cy="-90" r="15" fill="${C.r}"/></svg>`;
const ENGR=`<svg viewBox="-100 -150 200 340" width="100%"><circle cy="-62" r="58" fill="${C.skin}"/><path d="M-70 -84 a70 64 0 0 1 140 0 h12 v14 h-164 v-14z" fill="${C.y}" stroke="${C.n}" stroke-width="6"/><rect x="-84" y="2" width="168" height="180" rx="64" fill="${C.n}"/><rect x="-50" y="50" width="100" height="74" rx="10" fill="#fff"/><text y="98" font-size="28" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">ID</text></svg>`;
const REPORT=`<svg viewBox="-180 -230 360 460" width="100%"><rect x="-170" y="-220" width="340" height="440" rx="20" fill="#fff" stroke="${C.n}" stroke-width="7"/><text y="-154" font-size="34" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">AUDIT REPORT</text>${[0,1,2,3].map(i=>`<rect x="-120" y="${-110+i*44}" width="${i%2?180:240}" height="15" rx="7" fill="#C9CED6"/>`).join('')}<rect class="cb" x="-130" y="76" width="260" height="104" rx="18" fill="#E1E4E8"/><text class="ct" y="148" font-size="62" font-weight="800" fill="#7A8494" text-anchor="middle" font-family="P">?</text><rect class="sl" x="-178" y="-220" width="356" height="8" rx="4" fill="${C.m}" opacity="0"/></svg>`;
const setCode=(o,k)=>{const cb=q(o,'.cb'),ct=q(o,'.ct');if(o.code===k)return;o.code=k;cb.setAttribute('fill',k?COL[k]:'#E1E4E8');ct.textContent=k||'?';ct.setAttribute('fill',k?ON[k]:'#7A8494')};
const TOWER=(sc=1)=>`<svg viewBox="-90 -10 180 ${660}" width="100%"><rect x="-82" y="0" width="164" height="564" rx="44" fill="${C.n}"/><rect x="-13" y="562" width="26" height="90" fill="${C.n}"/>${['C1','C2-A','C2-B','C3'].map((k,i)=>`<circle class="L${i}" cx="0" cy="${78+i*136}" r="58" fill="#2B3B5E" stroke="#fff" stroke-width="0"/><text class="T${i}" y="${78+i*136+11}" font-size="${k.length>2?30:38}" font-weight="800" fill="#6E7C99" text-anchor="middle" font-family="P">${k}</text>`).join('')}</svg>`;
const lightTower=(o,on,t)=>{['C1','C2-A','C2-B','C3'].forEach((k,i)=>{const a=on.includes(k);const c=q(o,'.L'+i),tx=q(o,'.T'+i);
  c.setAttribute('fill',a?COL[k]:'#2B3B5E');c.setAttribute('stroke-width',a?7:0);tx.setAttribute('fill',a?ON[k]:'#6E7C99');
  c.style.opacity=a&&k===on[on.length-1]?(.82+.18*Math.sin(t*6)):1})};
const SCALE=`<svg viewBox="-470 -60 940 420" width="100%" style="overflow:visible"><g class="beam"><rect x="-340" y="-8" width="680" height="16" rx="8" fill="${C.n}"/>
 <g class="pL" transform="translate(-320,0)"><path d="M0 0 L-60 110 M0 0 L60 110" stroke="${C.n}" stroke-width="5"/><rect x="-130" y="110" width="260" height="150" rx="22" fill="#FFF4D6" stroke="${C.n}" stroke-width="5"/><text y="175" font-size="38" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">दुरुस्ती</text><text y="225" font-size="38" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">खर्च</text></g>
 <g class="pR" transform="translate(320,0)"><path d="M0 0 L-60 110 M0 0 L60 110" stroke="${C.n}" stroke-width="5"/><rect x="-130" y="110" width="260" height="150" rx="22" fill="#DFF3E7" stroke="${C.n}" stroke-width="5"/><text y="175" font-size="38" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">redev</text><text y="225" font-size="38" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">फायदा</text></g></g>
 <circle r="22" fill="${C.n}"/><rect x="-10" y="0" width="20" height="330" fill="${C.n}"/><rect x="-110" y="320" width="220" height="28" rx="14" fill="${C.n}"/></svg>`;

// ---------- persistent HUD: logo + code chip row (lights as codes are named) ----------
A({parent:hud(),t0:-.5,t1:L(Q('आणि रिडेव्हलपमेंट सिरीजच्या')),x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(21,38,74,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
const tC1=Q('सीवन',29),tC2A=Q('सीटूए',30),tC2B=Q('सीटूबी',30),tC3=Q('सीथ्री',30);
const ROWC=`<div style="display:flex;gap:12px;justify-content:flex-end">${['C1','C2-A','C2-B','C3'].map((k,i)=>`<span class="hc${i}" style="display:inline-block;min-width:72px;padding:12px 14px 8px;border-radius:999px;font:800 26px/1 P;text-align:center;background:#CDD2D8;color:#7A8494">${k}</span>`).join('')}</div>`;
A({parent:hud(),t0:L(tC1),t1:L(Q('आणि रिडेव्हलपमेंट सिरीजच्या')),x:770,y:300,w:520,cls:'noshadow',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:ROWC,
  draw:(t,lt,o)=>{[tC1,tC2A,tC2B,tC3].forEach((tt,i)=>{const k=['C1','C2-A','C2-B','C3'][i];const e=q(o,'.hc'+i);const a=t>=L(tt);e.style.background=a?COL[k]:'#CDD2D8';e.style.color=a?ON[k]:'#7A8494';
    const p=clamp((t-L(tt))/.35);e.style.transform=`scale(${a&&p<1?1+Math.sin(p*Math.PI)*.25:1})`})}});

// ---------- ambient: slow mint scan line drifting + hairline cracks in the corners ----------
A({t0:-.5,t1:END+1,x:540,y:960,w:1080,cls:'noshadow',z:2,enter:'fade',din:.01,float:0,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><path class="h1" pathLength="1" d="M30 1640 l50 -36 l22 44 l60 -24 l30 40" stroke="#BFC5CC" stroke-width="5" fill="none" stroke-dasharray="1"/><path class="h2" pathLength="1" d="M1050 520 l-36 46 l28 22 l-24 60 l20 40" stroke="#BFC5CC" stroke-width="5" fill="none" stroke-dasharray="1"/>
    <rect class="sb" x="0" y="0" width="1080" height="70" fill="${C.m}" opacity=".07"/><rect class="sl" x="0" y="68" width="1080" height="4" fill="${C.m}" opacity=".35"/></svg>`,
});
{const amb=ITEMS[ITEMS.length-1];amb.draw=(t,lt,o)=>{const y=820+Math.sin(t*.33)*640;q(o,'.sb').setAttribute('y',y-70);q(o,'.sl').setAttribute('y',y-2);
  q(o,'.h1').style.strokeDashoffset=1-((t*.08)%1.4>1?1:(t*.08)%1.4);q(o,'.h2').style.strokeDashoffset=1-((t*.06+.5)%1.4>1?1:(t*.06+.5)%1.4)}}

// ---------- transition: scan-line wipe (a clean concrete sheet slides down behind a mint line, then off the bottom) ----------
const SCAN=(t)=>{sfx(t-.4,'swoosh',.5);sfx(t+.05,'swoosh',.3);punch(t,.03);
  A({t0:t-.45,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
    html:`<div style="position:relative;width:1080px;height:1920px"><div class="pn" style="position:absolute;left:0;right:0;top:0;height:0;background:${C.bg2};background-image:linear-gradient(${C.grid} 2px,transparent 2px),linear-gradient(90deg,${C.grid} 2px,transparent 2px);background-size:60px 60px"></div>
      <div class="ln" style="position:absolute;left:0;right:0;height:14px;background:${C.m};box-shadow:0 0 40px 12px rgba(46,196,182,.55)"></div></div>`,
    draw:(tt,lt,o)=>{const pn=q(o,'.pn'),ln=q(o,'.ln');
      if(tt<t){const p=E.inout(clamp((tt-(t-.45))/.45));pn.style.top='0px';pn.style.height=(p*1920)+'px';ln.style.top=(p*1920-7)+'px'}
      else{const p=E.inout(clamp((tt-t)/.48));pn.style.top=(p*1920)+'px';pn.style.height=((1-p)*1920)+'px';ln.style.top=(p*1920-7)+'px'}}});};

// ================= PROMISE · 0 → आधी ऑडिट =================
const tV1=Q('आधी ऑडिट');
{const t1=L(tV1);
 // frame 1: big "30 वर्षं" (first spoken word), swaps to "4 कोड" on चार कोड
 A({t0:-.5,t1,x:540,y:560,w:1000,cls:'chipw noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,
   html:`<div style="font:900 200px/1.1 P;color:${C.n}">30 <span style="font-size:150px">वर्षं</span></div>`,
   texts:[[-1,`<div style="font:900 200px/1.1 P;color:${C.n}">30 <span style="font-size:150px">वर्षं</span></div>`],[L(Q('चार कोड')),`<div style="font:900 200px/1.1 P;color:${C.n}">4 <span style="font-size:150px">कोड</span></div>`]],
   fn:(t)=>({s:1+Math.sin(t*1.4)*.012})});
 A({t0:-.5,t1,x:540,y:1100,w:520,cls:'noshadow',z:30,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,html:BLDG({plate:'1996'}),
   fn:(t)=>({s:1+Math.sin(t*1.1)*.01})});
 // scan line passes over the building on "स्ट्रक्चरल ऑडिट रिपोर्टमधली"
 const ts=L(Q('स्ट्रक्चरल')),te=L(Q('ठरवतात'));
 A({t0:ts,t1:te+.3,x:540,y:1100,w:620,cls:'noshadow',z:35,enter:'fade',din:.15,exit:'fade',dout:.25,float:0,
   html:`<div style="position:relative;height:720px"><div class="ln" style="position:absolute;left:0;right:0;height:10px;background:${C.m};box-shadow:0 0 30px 10px rgba(46,196,182,.5)"></div></div>`,
   draw:(t,lt,o)=>{q(o,'.ln').style.top=(E.inout(clamp((t-ts)/(te-ts)))*700)+'px'}});
 sfx(ts,'swoosh',.25);
 // "घरात राहणार … की रिकामं?" caption, then the 4 code chips replace it
 const tCode=L(Q('सीवन'));
 X(Q('घरात'),tCode,540,1490,900,`<div class="cd" style="padding:24px 40px 18px;font:800 50px/1.4 P">घरात राहणार <span class="rv red" data-t="${L(Q('रिकामं करणार'))}">की रिकामं?</span></div>`,{sfx:'pop',sfxv:.3});
 const chips=['C1','C2-A','C2-B','C3'].map((k,i)=>[k,L(Q(['सीवन','सीटूए','सीटूबी','सीथ्री'][i]))]);
 X(Q('सीवन'),t1,540,1490,1000,`<div style="display:flex;gap:22px;justify-content:center">${chips.map(([k,tt])=>`<span class="rv" data-t="${tt}">${CODEPILL(k,'',46)}</span>`).join('')}</div>`,{dy:0});
 chips.forEach(([k,tt])=>sfx(tt,'pop',.35));
 X(Q('सोप्या'),t1,540,1610,800,`<div style="font:700 40px/1.4 P;color:${C.nL}">सोप्या भाषेत</div>`,{dy:20});
}
SCAN(L(tV1));

// ================= V1 · कोण, किती वेळा, कोण engineer =================
const tLoop1=Q('मग रिपोर्ट');
{const t1=L(tLoop1),tEng=Q('ऑडिट करणारा');
 X(tV1+.3,t1,540,470,1000,`<div class="hd">ऑडिट कोण करतं?</div>`);
 P(Q('सोसायटी',13),L(tEng),540,640,'सोसायटी','n',{st:'font-size:54px'});
 X(Q('पंधरा'),L(tEng),540,880,920,`<div class="cd" style="padding:26px 30px 18px"><div style="font:800 54px/1.35 P">15-30 वर्षं → <span class="rv" data-t="${L(Q('दर पाच'))}">दर 5 वर्षं</span></div><div style="font:600 28px/1.5 P;color:${C.nL}">आदर्श उपविधी 77</div></div>`,{sfx:'pop',sfxv:.3});
 X(Q('तीसपेक्षा'),L(tEng),540,1100,920,`<div class="cd" style="padding:28px 30px 22px"><div style="font:800 54px/1.35 P;color:${C.r}">30+ वर्षं → <span class="rv" data-t="${L(Q('दर तीन'))}">दर 3 वर्षं</span></div></div>`,{sfx:'pop',sfxv:.3});
 // engineer + ID card
 A({t0:L(tEng),t1,x:330,y:1060,w:300,cls:'noshadow',z:30,enter:'up',din:.45,exit:'fade',dout:.25,float:.3,html:ENGR,sfx:'swoosh',sfxv:.3});
 X(Q('पॅनलवरचा'),t1,720,1000,440,`<div class="cd" style="padding:26px 22px 22px"><div class="rv" data-t="${L(Q('स्ट्रक्चरल',24))}" style="font:800 40px/1.3 P">Structural engineer</div><div style="margin-top:14px;display:inline-block;background:${C.m};color:${C.n};border-radius:999px;padding:12px 24px 8px;font:800 30px/1 P">BMC / NMMC panel</div></div>`,{dx:40,dy:0,sfx:'pop',sfxv:.3});
 P(Q('लायसन्स'),t1,540,1480,'✓ licensed','g',{st:'font-size:50px'});
}
SCAN(L(tLoop1));

// ================= LOOP 1 · सगळ्यात भीतीदायक कोड कोणता? =================
{const t1=L(tC1);
 X(Q('सगळ्यात',27),t1,540,520,960,`<div class="cd" style="padding:34px 30px 26px"><div class="hd" style="font-size:58px">सगळ्यात भीतीदायक<br>कोड <span class="rv red" data-t="${L(Q('कोणता',28))}">कोणता?</span></div></div>`,{sfx:'pop',sfxv:.3});
 const rp=A({t0:L(Q('रिपोर्ट आला')),t1,x:540,y:1130,w:380,cls:'noshadow',z:30,enter:'up',din:.45,exit:'fade',dout:.2,float:.3,html:REPORT,sfx:'swoosh',sfxv:.3,
   draw:(t,lt,o)=>{q(o,'.ct').style.opacity=.55+.45*Math.sin(t*9)}});
}

// ================= V2 · the 4 codes on one building + a big signal tower =================
const tLoop2=Q('पण रिडेव्हलपमेंटसाठी');
{const t1=L(tLoop2);
 // tower (left) lights code by code
 A({t0:L(tC1),t1,x:150,y:980,w:170,cls:'noshadow',z:28,enter:'left',din:.45,exit:'fade',dout:.25,float:0,html:TOWER(),
   draw:(t,lt,o)=>lightTower(o,[[tC1,'C1'],[tC2A,'C2-A'],[tC2B,'C2-B'],[tC3,'C3']].filter(([tt])=>t>=L(tt)).map(([,k])=>k),t)});
 sfx(L(tC1),'impact',.55);shake(L(tC1),10);
 // title pill swaps colour per code
 const TL=(k,sub)=>`<span class="pl" style="background:${COL[k]};color:${ON[k]};font-size:56px">${k}${sub?` · ${sub}`:''}</span>`;
 A({t0:L(tC1),t1,x:620,y:470,w:860,cls:'chipw noshadow',z:45,enter:'pop',din:.4,exit:'fade',dout:.25,float:0,html:TL('C1'),
   texts:[[L(tC1),TL('C1')],[L(Q('अतिधोकादायक')),TL('C1','अतिधोकादायक')],[L(tC2A),TL('C2-A')],[L(tC2B),TL('C2-B')],[L(tC3),TL('C3')]]});
 [tC2A,tC2B,tC3].forEach(tt=>{sfx(L(tt),'pop',.4);punch(L(tt),.025)});
 // building: one block, layers change per code; a small dip when the code changes
 const swap=[tC2A,tC2B,tC3].map(L);
 const tPad=L(Q('पाडावी'));
 A({t0:L(tC1),t1,x:620,y:1080,w:560,cls:'noshadow',z:30,enter:'up',din:.5,exit:'fade',dout:.25,float:0,html:BLDG(),
   fn:(t)=>{let s=1,dy=0;for(const ts of swap){const p=(t-ts+.15)/.4;if(p>0&&p<1){s-=Math.sin(p*Math.PI)*.06;dy+=Math.sin(p*Math.PI)*20}}
     // C1 "पाडावी": the block tilts and sinks a little, then holds
     const d=t<swap[0]?E.out(clamp((t-tPad)/.6)):0;return {s,dy:dy+d*40,r:d*-3,filter:t>=tPad&&t<tPad+1.4?`brightness(${1-.12*Math.sin(clamp((t-tPad)/1.4)*Math.PI)})`:''}},
   draw:(t,lt,o)=>{const c1=t<swap[0];
     q(o,'.crk').style.strokeDashoffset=c1?1-E.out(clamp((t-L(Q('अतिधोकादायक')))/.7)):1;q(o,'.hair').style.opacity=c1?0:1;
     q(o,'.scf').style.opacity=t>=swap[0]&&t<swap[2]?(t<swap[1]?E.out(clamp((t-L(Q('मोठी दुरुस्ती',39)))/.5)):1):0;
     const lit=t>=swap[1]?E.out(clamp((t-L(Q('तुम्ही घरात',43)))/.6)):0;qa(o,'.lt').forEach((e,i)=>e.setAttribute('opacity',t>=swap[2]?1:clamp(lit*3-i*.25)));
     const pp=t>=swap[2]?E.inout(clamp((t-L(Q('किरकोळ')))/.7)):0;const pat=q(o,'.pat');pat.setAttribute('opacity',pp>0?1:0);pat.firstChild.setAttribute('width',pp*110);q(o,'.roll').setAttribute('x',-170+pp*110)}});
 sfx(L(Q('अतिधोकादायक')),'thud',.4);
 // C1 captions + notice + people out
 X(Q('रिकामी करून'),L(Q('महापालिका',33)),540,1545,900,`<div class="cd" style="padding:22px 40px 16px;font:800 56px/1.4 P;color:${C.r}">रिकामं <span class="rv" data-t="${L(Q('पाडावी'))}">+ पाडा</span></div>`,{sfx:'pop',sfxv:.3});
 sfx(tPad,'impact',.5);flash(tPad,.18,'#ffffff');
 A({t0:L(Q('नोटीस')),t1:swap[0],x:840,y:760,w:260,cls:'noshadow',z:36,enter:'stamp',din:.4,exit:'fade',dout:.2,float:.2,rot:-7,html:NOTICE,sfx:'stamp',sfxv:.5});
 X(Q('महापालिका',33),swap[0],540,1545,900,`<div class="cd" style="padding:22px 36px 16px;font:800 46px/1.4 P">महापालिका नोटीस <span class="rv red" data-t="${L(Q('रिकामं करायला'))}">→ रिकामं</span></div>`,{sfx:'pop',sfxv:.3});
 const tOut=L(Q('ऐकलं'));
 for(let i=0;i<3;i++)A({t0:tOut+i*.12,t1:swap[0],x:600+i*70,y:1390,w:64,cls:'noshadow',z:38,enter:'pop',din:.3,exit:'fade',dout:.2,float:0,html:PERSON(),
   fn:(t)=>({dx:E.inout(clamp((t-tOut-.5)/1.6))*560,dy:Math.abs(Math.sin((t-tOut)*9))*-8})});
 for(let i=0;i<2;i++)A({t0:tOut+.4+i*.1,t1:swap[0],x:900+i*80,y:1410,w:74,cls:'noshadow',z:38,enter:'pop',din:.3,exit:'fade',dout:.2,float:0,html:BOX,
   fn:(t)=>({dx:E.inout(clamp((t-tOut-.7)/1.4))*300})});
 // C2-A: "मोठी दुरुस्ती" → "आधी घर रिकामं" + family out with a dashed "परत" arrow
 X(Q('मोठी दुरुस्ती',39),swap[1],540,1545,900,`<div class="cd" style="padding:22px 36px 16px;font:800 48px/1.4 P">मोठी दुरुस्ती <span class="rv" data-t="${L(Q('पण आधी'))}" style="color:${C.a}">· आधी रिकामं</span></div>`,{sfx:'pop',sfxv:.3});
 const tA=L(Q('पण आधी'));
 for(let i=0;i<2;i++)A({t0:tA+i*.1,t1:swap[1],x:600+i*70,y:1390,w:64,cls:'noshadow',z:38,enter:'pop',din:.3,exit:'fade',dout:.2,float:0,html:PERSON(),
   fn:(t)=>({dx:E.inout(clamp((t-tA-.3)/1.2))*330})});
 ARROW({t0:tA+.9,t1:swap[1],d:'M990 1300 C 940 1210, 740 1210, 690 1290',color:C.a,sw:9,dash:'18 14',sfx:null,z:37});
 X(tA+1.1,swap[1],840,1190,200,`<div style="font:800 32px/1 P;color:${C.a}">परत</div>`,{dy:10});
 // C2-B: big repair while living there
 X(Q('मोठी दुरुस्ती',42.5),swap[2],540,1545,900,`<div class="cd" style="padding:22px 36px 16px;font:800 48px/1.4 P">मोठी दुरुस्ती <span class="rv" data-t="${L(Q('तुम्ही घरात',43))}" style="color:${C.g}">· घरात राहून ✓</span></div>`,{sfx:'pop',sfxv:.3});
 // C3
 X(Q('फक्त',45.5),t1,540,1545,900,`<div class="cd" style="padding:22px 36px 16px;font:800 52px/1.4 P;color:${C.g}">फक्त <span class="rv" data-t="${L(Q('किरकोळ'))}">किरकोळ दुरुस्ती</span></div>`,{sfx:'pop',sfxv:.3});
 sfx(L(Q('किरकोळ')),'swoosh',.25);
}
SCAN(L(tLoop2));

// ================= LOOP 2 · रिडेव्हलपमेंटसाठी अर्थ काय? =================
const tV3=Q('बिल्डिंग धोकादायक');
{const t1=L(tV3);
 X(tLoop2+.2,t1,540,520,960,`<div class="cd" style="padding:34px 30px 26px"><div class="hd" style="font-size:58px">रिडेव्हलपमेंटसाठी<br><span class="rv" data-t="${L(Q('कोडचा'))}">या कोडचा <span class="red">अर्थ काय?</span></span></div></div>`,{sfx:'pop',sfxv:.3});
 A({t0:L(tLoop2),t1,x:540,y:1250,w:440,cls:'noshadow',z:30,enter:'up',din:.45,exit:'fade',dout:.2,float:0,html:BLDG()});
 // ghost of the new tower draws behind on "कोडचा"
 const tg=L(Q('कोडचा'));
 A({t0:tg,t1,x:540,y:1120,w:620,cls:'noshadow',z:29,enter:'fade',din:.01,exit:'fade',dout:.2,float:0,
   html:`<svg viewBox="0 0 620 980" width="100%"><path pathLength="1" class="gh" d="M110 975 V60 H510 V975 Z M110 300 H510 M110 540 H510 M110 780 H510 M310 60 V975" stroke="${C.m}" stroke-width="8" fill="none" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`,
   draw:(t,lt,o)=>{q(o,'.gh').style.strokeDashoffset=1-E.inout(clamp(lt/1))}});
}

// ================= V3 · decision, C2/C3 balance, buyer check =================
const tBal=Q('सीटू किंवा'),tBuy=Q('आणि जुन्या'),tCTA=Q('तुमच्या बिल्डिंगचा');
{const t1=L(tBal);
 X(Q('धोकादायक',50),t1,540,470,1000,`<div class="hd" style="font-size:58px"><span class="red">धोकादायक घोषित</span><br><span class="rv" data-t="${L(Q('नियमांत'))}" style="font-size:48px">+ नियमांत बसत असेल (DCR)</span></div>`,{sfx:'pop',sfxv:.3});
 const tGB=L(Q('जनरल')),tUp=L(Q('रिडेव्हलपमेंटचा',55));
 X(Q('जनरल'),t1,540,1030,860,`<div class="cd" style="padding:30px 30px 34px"><div style="font:800 50px/1.4 P">जनरल बॉडी</div><div style="display:flex;justify-content:center;gap:16px;margin-top:22px">${Array.from({length:9},(_,i)=>`<div class="av" style="width:60px">${PERSON('#AAB2BE')}</div>`).join('')}</div></div>`,
   {sfx:'pop',sfxv:.3,draw:(t,lt,o)=>{qa(o,'.av').forEach((e,i)=>{const on=i<7&&t>=tUp+i*.09;e.style.transform=`translateY(${on?-14:0}px)`;e.querySelectorAll('circle,rect').forEach(z=>z.setAttribute('fill',on?C.g:'#AAB2BE'))})}});
 for(let i=0;i<7;i++)sfx(tUp+i*.09,'click',.15);
 P(Q('निर्णय'),t1,540,1460,'निर्णय घेऊ शकते','g',{st:'font-size:52px'});
 sfx(L(Q('निर्णय')),'impact',.35);
}
{const t1=L(tBuy);
 X(tBal,t1,540,470,1000,`<div class="hd"><span class="rv" data-t="${L(tBal)}" style="color:${C.a}">C2</span> / <span class="rv grn" data-t="${L(Q('सीथ्री',57))}">C3</span> असेल तर</div>`,{sfx:'pop',sfxv:.3});
 const tL=L(Q('दुरुस्तीचा')),tR=L(Q('फायदा'));
 A({t0:tL,t1,x:540,y:1050,w:900,cls:'noshadow',z:30,enter:'up',din:.45,exit:'fade',dout:.2,float:0,html:SCALE,sfx:'swoosh',sfxv:.3,
   draw:(t,lt,o)=>{const ang=t<tR?-7:Math.sin((t-tR)*2.2)*6*Math.exp(-(t-tR)*.25);q(o,'.beam').setAttribute('transform',`rotate(${ang})`);
     q(o,'.pL').setAttribute('transform',`translate(-320,0) rotate(${-ang})`);const pr=q(o,'.pR');pr.setAttribute('transform',`translate(320,0) rotate(${-ang})`);pr.style.opacity=E.out(clamp((t-tR)/.35))}});
 sfx(tR,'pop',.35);
 P(Q('शेजारी'),t1,540,1520,'दोन्ही शेजारी ठेवून ठरवा','n',{st:'font-size:46px'});
}
SCAN(L(tBuy));
{const t1=L(tCTA);
 X(tBuy+.2,t1,540,470,1000,`<div class="hd" style="font-size:58px">जुन्या बिल्डिंगमध्ये<br>घर घेताना</div>`);
 const tRp=L(Q('सोसायटीकडून',64)),tCk=L(Q('कोड',68)),tScan=L(Q('शेवटचा'));
 A({t0:tRp,t1,x:540,y:960,w:360,cls:'noshadow',z:30,enter:'right',din:.5,exit:'fade',dout:.2,float:.25,html:REPORT,sfx:'swoosh',sfxv:.3,
   fn:(t)=>({s:1-.12*E.inout(clamp((t-tCk)/.5)),dy:-60*E.inout(clamp((t-tCk)/.5))}),
   draw:(t,lt,o)=>{const p=clamp((t-tScan)/1.2);const sl=q(o,'.sl');sl.setAttribute('opacity',p>0&&p<1?1:0);sl.setAttribute('y',-220+p*430);setCode(o,t>=tCk?'C2-B':null)}});
 sfx(tScan,'swoosh',.25);
 P(Q('मागा',68),tCk,540,1480,'शेवटचा ऑडिट रिपोर्ट मागा','n',{st:'font-size:46px'});
 const tk1=L(Q('कोड',68)),tk2=L(Q('दुरुस्ती झाली')),tk3=L(Q('तपासा'));
 const ROW=(txt,tt)=>`<div style="display:flex;align-items:center;gap:22px;font:800 46px/1.9 P;text-align:left"><span style="display:inline-flex;width:58px;height:58px;border-radius:12px;border:5px solid ${C.n};align-items:center;justify-content:center"><span class="rv" data-t="${tt}" style="color:${C.g};font:900 50px/1 P">✓</span></span>${txt}</div>`;
 X(Q('कोड',68),t1,540,1400,700,`<div class="cd" style="padding:22px 44px 18px;display:inline-block">${ROW('कोड कोणता?',tk1+.25)}${ROW('दुरुस्ती झाली?',tk2+.2)}</div>`,{sfx:'pop',sfxv:.3});
 sfx(tk1+.25,'click',.3);sfx(tk2+.2,'click',.3);
 P(Q('तपासा'),t1,540,1610,'दोन्ही तपासा','g',{st:'font-size:42px'});
}

// ================= CTA · तुमच्या बिल्डिंगचा कोड? =================
const tOutro=Q('आणि रिडेव्हलपमेंट सिरीजच्या');
{const t1=L(tOutro);
 X(tCTA,t1,540,500,960,`<div class="hd" style="font-size:58px">तुमच्या बिल्डिंगचा<br><span class="red">कोड कोणता?</span></div>`,{sfx:'pop',sfxv:.3});
 A({t0:L(tCTA),t1,x:540,y:880,w:120,cls:'noshadow',z:30,enter:'pop',din:.4,exit:'fade',dout:.2,float:0,html:TOWER(),
   draw:(t,lt,o)=>lightTower(o,['C1','C2-A','C2-B','C3'],t)});
 COMMENT_BOX(L(Q('लिहा',74)),t1,L(Q('सीवन',74)),L(Q('सीथ्री',75))+.2,'C2-B',{x:490,w:740,y:1240});
}

// ================= Outro · logo + Follow + sources =================
A({t0:L(tOutro),t1:END+1,x:540,y:700,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#fff;border-radius:30px;padding:40px 46px;box-shadow:8px 12px 0 rgba(21,38,74,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(tOutro+.3,END+1,540,980,900,`<div style="font:800 46px/1.45 P;color:${C.n}">रिडेव्हलपमेंट सिरीज</div><div style="font:600 34px/1.5 P;color:${C.nL}">पुढचे भाग लवकरच</div>`,{dy:20});
FOLLOW_FLIP(L(Q('पेजला')),END+1,Q('फॉलो',79)+.1,{y:1150,w:560,fs:34,col:C.n});
X(Q('आत्ताच'),END+1,540,1400,880,`<div style="font:600 24px/1.55 P;color:${C.nL}">MCS आदर्श उपविधी 77 · BMC: MMC कायदा कलम 353B, 354 · NMMC: कलम 265A, 264 · सहकार विभाग GR 30 सप्टें 2026 (कलम 79A) · C1-C3 व्याख्या: BMC audit form<br>माहितीसाठी, कायदेशीर / तांत्रिक सल्ला नाही · 10 डिसें 2026 पर्यंत</div>`,{dy:10});
}
