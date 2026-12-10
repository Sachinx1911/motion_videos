const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// Tender process (redev series #6) - "Kaachecha tender hall": white + window light, palette #9 Ocean Mint
// blue = tender / envelopes / report, mint = offers in / comparison, green = rule followed, red = closed-door deal / too few offers, yellow = highlight.
// Champagne #A8977F only for chrome (logo chip, section chip, progress). Glass cards, no border frames, no curtain transition.
const C={blue:'#0077B6',blueD:'#005A8C',blueL:'#D6EEFA',mint:'#2EC4B6',mintD:'#1A9E92',mintL:'#D5F5F1',txt:'#0B2545',navy:'#0B2545',
  th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',ok:'#16A34A',okL:'#DCFCE7',bad:'#DC2626',badL:'#FEE2E2',yel:'#FACC15',yelD:'#CA8A04',wood:'#B7835A',woodD:'#8B5E3C',skin:'#E8B98F'};
const B=s=>`<span style="color:${C.blue}">${s}</span>`,M=s=>`<span style="color:${C.mintD}">${s}</span>`,R=s=>`<span style="color:${C.bad}">${s}</span>`,G=s=>`<span style="color:${C.ok}">${s}</span>`;

// ---------- ambient: window sun-beams drifting, dust in the light, small glass glints, faint envelope / tick icons in the corners ----------
let END_=62;
const AMBI=[];{const R=rnd(7);for(let i=0;i<10;i++)AMBI.push({x:R()<.5?60+R()*200:820+R()*200,y:R()<.5?380+R()*300:1560+R()*300,k:R()<.5?'env':'tick',ph:R()*9,s:.7+R()*.6})}
function drawAmb(c,t){
  c.save();
  // window light from the top-left
  const g=c.createRadialGradient(140,120,0,140,120,1300);g.addColorStop(0,'rgba(255,236,190,.20)');g.addColorStop(1,'rgba(255,236,190,0)');c.fillStyle=g;c.fillRect(0,0,1080,1920);
  // sun-beams: 4 soft diagonal bands drifting slowly
  for(let i=0;i<4;i++){const x0=-200+i*330+Math.sin(t*.18+i)*60;const a=.045+.02*Math.sin(t*.6+i*1.7);
    c.beginPath();c.moveTo(x0,0);c.lineTo(x0+150,0);c.lineTo(x0+150+700,1920);c.lineTo(x0+700-60,1920);c.closePath();
    const lg=c.createLinearGradient(0,0,0,1920);lg.addColorStop(0,`rgba(255,240,205,${a})`);lg.addColorStop(1,'rgba(255,240,205,0)');c.fillStyle=lg;c.fill()}
  // faint icons drifting in the corners
  for(const a of AMBI){const y=a.y+Math.sin(t*.5+a.ph)*18,x=a.x+Math.cos(t*.4+a.ph)*14;c.globalAlpha=.16;c.strokeStyle=a.k==='env'?C.blue:C.mintD;c.lineWidth=3;
    c.save();c.translate(x,y);c.rotate(Math.sin(t*.3+a.ph)*.2);c.scale(a.s,a.s);
    if(a.k==='env'){c.strokeRect(-26,-18,52,36);c.beginPath();c.moveTo(-26,-18);c.lineTo(0,4);c.lineTo(26,-18);c.stroke()}
    else{c.beginPath();c.arc(0,0,20,0,7);c.stroke();c.beginPath();c.moveTo(-9,0);c.lineTo(-2,8);c.lineTo(11,-8);c.stroke()}
    c.restore()}
  c.globalAlpha=1;
  // soft vignette
  const v=c.createRadialGradient(540,960,640,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(11,37,69,.05)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
  c.restore()}

// ---------- drawn objects ----------
const SH='filter:drop-shadow(0 16px 18px rgba(11,37,69,.16))';
const fig=(x,y,col,s=1,arms='down')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-58" r="20" fill="${col}"/><path d="M-30 30 v-40 a30 30 0 0 1 60 0 v40z" fill="${col}"/>${arms==='up'?`<path d="M-26 -18 l-22 -48 M26 -18 l22 -48" stroke="${col}" stroke-width="12" stroke-linecap="round"/>`:''}</g>`;
// closed wooden door, frosted glass pane, two blurred figures shaking hands behind it
const doorSVG=`<svg viewBox="0 0 320 470" width="100%" style="overflow:visible;${SH}"><defs><filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs>
 <rect x="0" y="0" width="320" height="470" rx="10" fill="${C.woodD}"/><rect x="22" y="22" width="276" height="448" rx="6" fill="${C.wood}"/>
 <rect x="52" y="52" width="216" height="200" rx="8" fill="#EEF6FB"/>
 <g filter="url(#bl)" opacity=".55">${fig(118,190,C.navy,1)}${fig(202,190,C.woodD,1)}<path d="M140 170 h40" stroke="${C.navy}" stroke-width="14" stroke-linecap="round"/></g>
 <rect x="52" y="52" width="216" height="200" rx="8" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="4"/><path d="M70 70 l60 0 l-60 60z" fill="rgba(255,255,255,.5)"/>
 <rect x="52" y="290" width="216" height="140" rx="8" fill="none" stroke="${C.woodD}" stroke-width="5"/>
 <circle cx="262" cy="280" r="13" fill="${C.yel}" stroke="${C.yelD}" stroke-width="4"/></svg>`;
const tagQ=`<svg viewBox="0 0 120 160" width="100%" style="overflow:visible;${SH}"><path d="M60 0 v30" stroke="${C.navy}" stroke-width="4"/><rect x="10" y="30" width="100" height="120" rx="16" fill="${C.bad}"/><text x="60" y="122" font-family="P" font-weight="900" font-size="92" text-anchor="middle" fill="#fff">?</text></svg>`;
const dealSVG=`<svg viewBox="0 0 260 200" width="100%" style="overflow:visible;${SH}">${fig(80,140,C.navy,1.1)}${fig(180,140,C.woodD,1.1)}<path d="M105 112 h50" stroke="${C.skin}" stroke-width="16" stroke-linecap="round"/></svg>`;
const strike=`<svg viewBox="0 0 300 300" width="100%"><circle cx="150" cy="150" r="130" fill="none" stroke="${C.bad}" stroke-width="22"/><path d="M58 242 L242 58" stroke="${C.bad}" stroke-width="22" stroke-linecap="round"/></svg>`;
const tick=(col=C.ok)=>`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${col}"/><path d="M28 52 l15 15 l30 -32" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const envSVG=(l,col=C.blue)=>`<svg viewBox="0 0 220 150" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="220" height="150" rx="12" fill="${col}"/><path d="M0 12 L110 88 L220 12" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="6"/><circle cx="110" cy="88" r="26" fill="${C.mint}" stroke="#fff" stroke-width="5"/><text x="110" y="101" font-family="P" font-weight="900" font-size="36" text-anchor="middle" fill="#fff">${l}</text></svg>`;
const envOpen=(l)=>`<svg viewBox="0 0 220 230" width="100%" style="overflow:visible;${SH}"><path d="M0 80 L110 10 L220 80z" fill="${C.blueD}"/><rect class="pp" x="22" y="30" width="176" height="150" rx="8" fill="#fff" stroke="${C.blueL}" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="42" y="${56+i*24}" width="${[136,110,124,90][i]}" height="10" rx="5" fill="${C.blueL}"/>`).join('')}<path d="M0 80 h220 v150 h-220z" fill="${C.blue}"/><path d="M0 80 L110 160 L220 80" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="6"/><text x="110" y="214" font-family="P" font-weight="900" font-size="34" text-anchor="middle" fill="#fff">Builder ${l}</text></svg>`;
// glass tender box with a slot on the lid
const boxSVG=`<svg viewBox="0 0 320 330" width="100%" style="overflow:visible;filter:drop-shadow(0 22px 22px rgba(11,37,69,.14))">
 <rect x="20" y="70" width="280" height="250" rx="16" fill="rgba(214,238,250,.42)" stroke="${C.mint}" stroke-width="6"/>
 <path d="M44 100 l50 0 l-50 70z" fill="rgba(255,255,255,.65)"/><path d="M250 290 l26 -40" stroke="rgba(255,255,255,.8)" stroke-width="8" stroke-linecap="round"/>
 <rect x="6" y="44" width="308" height="34" rx="10" fill="${C.blue}"/><rect x="110" y="54" width="100" height="12" rx="6" fill="${C.navy}"/>
 <rect x="96" y="260" width="128" height="40" rx="10" fill="#fff" stroke="${C.blue}" stroke-width="3"/><text x="160" y="289" font-family="P" font-weight="800" font-size="24" text-anchor="middle" fill="${C.blue}">TENDER</text></svg>`;
const calSVG=`<svg viewBox="0 0 260 270" width="100%" style="overflow:visible;${SH}"><rect x="0" y="20" width="260" height="250" rx="22" fill="#fff" stroke="${C.blueL}" stroke-width="4"/><path d="M0 42 a22 22 0 0 1 22 -22 h216 a22 22 0 0 1 22 22 v44 h-260z" fill="${C.blue}"/>
 <rect x="54" y="0" width="16" height="44" rx="8" fill="${C.navy}"/><rect x="190" y="0" width="16" height="44" rx="8" fill="${C.navy}"/>
 ${[0,1,2,3].map(r=>[0,1,2,3,4].map(k=>`<rect x="${26+k*44}" y="${106+r*38}" width="30" height="24" rx="5" fill="${C.blueL}"/>`).join('')).join('')}
 <circle cx="196" cy="214" r="52" fill="${C.yel}"/><text x="196" y="242" font-family="P" font-weight="900" font-size="80" text-anchor="middle" fill="${C.navy}">?</text></svg>`;
// old society building, line art with cracks
const oldBldg=`<svg viewBox="0 0 300 440" width="100%" style="overflow:visible"><rect x="30" y="50" width="240" height="370" rx="6" fill="#F4F7FA" stroke="${C.navy}" stroke-width="6"/><path d="M20 50 h260" stroke="${C.navy}" stroke-width="8" stroke-linecap="round"/>
 ${[0,1,2,3,4,5].map(f=>[0,1,2].map(k=>`<rect x="${58+k*70}" y="${74+f*54}" width="44" height="34" rx="3" fill="#fff" stroke="${C.navy}" stroke-width="4"/>`).join('')).join('')}
 <rect x="126" y="370" width="48" height="50" fill="${C.blueL}" stroke="${C.navy}" stroke-width="4"/>
 <path d="M44 140 l18 22 l-10 16 l16 20 M252 250 l-14 18 l10 14 l-16 22" fill="none" stroke="#9A6B4F" stroke-width="4" stroke-linecap="round"/><path d="M0 420 h300" stroke="${C.navy}" stroke-width="6" stroke-linecap="round"/></svg>`;
const archSVG=`<svg viewBox="0 0 140 240" width="100%" style="overflow:visible;${SH}"><circle cx="70" cy="44" r="26" fill="${C.skin}"/><path d="M40 40 a30 30 0 0 1 60 0 z" fill="${C.yel}"/><rect x="34" y="36" width="72" height="8" rx="4" fill="${C.yelD}"/>
 <path d="M26 230 v-110 a44 44 0 0 1 88 0 v110z" fill="${C.blue}"/><rect x="94" y="110" width="22" height="90" rx="11" fill="${C.blueL}" stroke="${C.blueD}" stroke-width="4" transform="rotate(-25 105 155)"/>
 <rect x="10" y="150" width="34" height="34" rx="6" fill="${C.yel}" stroke="${C.yelD}" stroke-width="4"/><circle cx="27" cy="167" r="7" fill="${C.yelD}"/></svg>`;
const reportSVG=`<svg viewBox="0 0 300 390" width="100%" style="overflow:visible;filter:drop-shadow(0 22px 20px rgba(11,37,69,.2))"><rect x="16" y="16" width="280" height="370" rx="16" fill="${C.blueL}"/>
 <rect x="0" y="0" width="282" height="372" rx="16" fill="${C.blue}"/><rect x="0" y="0" width="34" height="372" rx="12" fill="${C.blueD}"/>
 <rect x="70" y="50" width="70" height="120" rx="4" fill="none" stroke="#fff" stroke-width="6"/><rect x="150" y="90" width="60" height="80" rx="4" fill="none" stroke="#fff" stroke-width="6"/>
 ${[0,1,2,3].map(f=>`<rect x="84" y="${66+f*24}" width="16" height="12" fill="${C.yel}"/><rect x="110" y="${66+f*24}" width="16" height="12" fill="${C.yel}"/>`).join('')}
 <path d="M60 172 h170" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
 <text x="158" y="250" font-family="P" font-weight="900" font-size="40" text-anchor="middle" fill="#fff">PROJECT</text><text x="158" y="296" font-family="P" font-weight="900" font-size="40" text-anchor="middle" fill="#fff">REPORT</text>
 <rect x="80" y="320" width="156" height="10" rx="5" fill="rgba(255,255,255,.5)"/></svg>`;
// small icons (64 viewBox)
const IK={
 fsi:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="14" y="22" width="22" height="38" rx="2" fill="${c}"/><rect x="38" y="34" width="14" height="26" rx="2" fill="${c}" opacity=".6"/><path d="M25 18 V2 M17 10 l8 -8 l8 8" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 area:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="6" y="8" width="52" height="48" rx="3" fill="none" stroke="${c}" stroke-width="5"/><path d="M30 8 v22 h28 M6 36 h14" stroke="${c}" stroke-width="5" fill="none"/><path d="M40 30 v-10" stroke="${c}" stroke-width="5"/></svg>`,
 rent:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M8 30 L32 8 L56 30 V58 H8z" fill="${c}"/><text x="32" y="52" font-family="P" font-weight="800" font-size="26" text-anchor="middle" fill="#fff">₹</text></svg>`,
 truck:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="2" y="16" width="36" height="28" rx="3" fill="${c}"/><path d="M38 24 h14 l10 12 v8 h-24z" fill="${c}" opacity=".75"/><circle cx="14" cy="48" r="7" fill="${C.navy}"/><circle cx="48" cy="48" r="7" fill="${C.navy}"/></svg>`,
 jar:c=>`<svg viewBox="0 0 64 64" width="100%"><rect x="18" y="4" width="28" height="8" rx="3" fill="${c}"/><path d="M14 16 h36 v38 a6 6 0 0 1 -6 6 h-24 a6 6 0 0 1 -6 -6z" fill="none" stroke="${c}" stroke-width="5"/><circle cx="26" cy="46" r="6" fill="${C.yel}"/><circle cx="38" cy="46" r="6" fill="${C.yel}"/><circle cx="32" cy="35" r="6" fill="${C.yel}"/></svg>`,
 shield:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M32 4 L56 12 V30 C56 46 44 56 32 60 C20 56 8 46 8 30 V12z" fill="${c}"/><path d="M21 32 l8 8 l14 -15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 hat:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M10 44 a22 22 0 0 1 44 0z" fill="${c}"/><rect x="4" y="44" width="56" height="9" rx="4" fill="${c}"/><rect x="28" y="16" width="8" height="18" rx="3" fill="#fff" opacity=".6"/></svg>`,
 bank:c=>`<svg viewBox="0 0 64 64" width="100%"><path d="M6 24 L32 8 L58 24z" fill="${c}"/>${[0,1,2,3].map(i=>`<rect x="${12+i*12}" y="28" width="6" height="22" fill="${c}"/>`).join('')}<rect x="6" y="52" width="52" height="7" rx="2" fill="${c}"/></svg>`,
};
const clockSVG=`<svg viewBox="0 0 200 200" width="100%" style="overflow:visible;${SH}"><circle cx="100" cy="100" r="88" fill="#fff" stroke="${C.blue}" stroke-width="10"/>${[...Array(12)].map((_,i)=>`<rect x="97" y="20" width="6" height="16" rx="3" fill="${C.blueL}" transform="rotate(${i*30} 100 100)"/>`).join('')}
 <path class="hm" d="M100 100 V48" stroke="${C.navy}" stroke-width="10" stroke-linecap="round"/><path class="hh" d="M100 100 H140" stroke="${C.bad}" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="100" r="10" fill="${C.navy}"/></svg>`;
const phoneSVG=(k)=>`<svg viewBox="0 0 150 270" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="150" height="270" rx="24" fill="${C.navy}"/><rect x="10" y="22" width="130" height="226" rx="12" fill="#fff"/><rect x="58" y="9" width="34" height="6" rx="3" fill="#33496b"/>
 <rect x="20" y="36" width="110" height="18" rx="5" fill="${C.blue}"/>${[0,1,2].map(r=>`<rect x="20" y="${66+r*50}" width="110" height="40" rx="7" fill="${C.mintL}"/><rect x="26" y="${80+r*50}" width="26" height="12" rx="4" fill="${C.blue}"/>${[0,1,2].map(c=>`<rect x="${58+c*23}" y="${80+r*50}" width="17" height="12" rx="4" fill="${c===(k+r)%3?C.ok:C.mint}"/>`).join('')}`).join('')}
 <rect x="45" y="226" width="60" height="10" rx="5" fill="${C.blueL}"/></svg>`;
const tableSVG=`<svg viewBox="0 0 300 250" width="100%" style="overflow:visible;${SH}"><path d="M10 120 h280 l-20 30 h-240z" fill="${C.wood}"/><rect x="40" y="150" width="14" height="90" fill="${C.woodD}"/><rect x="246" y="150" width="14" height="90" fill="${C.woodD}"/>${fig(80,110,C.navy,.9)}${fig(150,104,C.blueD,.95)}${fig(220,110,C.woodD,.9)}</svg>`;
const towerSVG=`<svg viewBox="0 0 260 520" width="100%" style="overflow:visible;${SH}"><rect x="40" y="40" width="180" height="470" rx="10" fill="#fff" stroke="${C.blue}" stroke-width="7"/><path d="M30 40 h200" stroke="${C.blue}" stroke-width="9" stroke-linecap="round"/>
 ${[...Array(10)].map((_,f)=>[0,1,2].map(k=>`<rect class="w" x="${62+k*52}" y="${62+f*42}" width="32" height="24" rx="3" fill="${C.blueL}"/>`).join('')).join('')}<rect x="108" y="460" width="44" height="50" rx="4" fill="${C.mint}"/><path d="M0 510 h260" stroke="${C.navy}" stroke-width="6" stroke-linecap="round"/></svg>`;

function buildScenes(){
const L=t=>t-.12;
const S=[0,Q('Redevelopment मध्ये'),Q('हे समजलं'),Q('पण आधी tender'),Q('आधी society'),Q('मग offers'),Q('चार गोष्टी'),Q('आणि अंतिम'),Q('अशाच')];
const END=Q('करा')+2.8;window.END=END;END_=END;S.push(END);
// whip-pan (camera blur sweep) times; glass blinds at others
const WH=[S[3],S[5],S[7]];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));let dx=0,bl=0;
  for(const w of WH){const d=t-w;if(d>-.25&&d<0){const q=E.inout((d+.25)/.25);dx=-700*q;bl=26*q}else if(d>=0&&d<.25){const q=1-E.out(d/.25);dx=700*q;bl=26*q}}
  const st=document.getElementById('stage');st.style.transform=`translateX(${dx}px) scale(${1+.025*p})`;st.style.filter=bl>.3?`blur(${bl}px)`:''});
for(const w of WH){sfx(w-.22,'whoosh',.55)}
PART({type:'dust',t0:0,t1:END,n:36,life:8,color:'#e9d9b8'});

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||58}px/1.25 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:1040,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const PILL2=(t0,t1,x,y,txt,k='p-blue',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||1040,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.4,sfx:'pop',sfxv:.5,z:55,float:.15,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.45,sfx:'pop',sfxv:.4,z:42,float:.3,exit:'fade',dout:.25},o));
const GCARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div class="glass" style="padding:${o.pad||'22px 28px'}">${inner}</div>`,enter:'up',din:.45,sfx:'swoosh',sfxv:.4,z:40,float:.15,exit:'fade',dout:.25},o));
const bump=(tt,a=.08)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const hud=()=>document.getElementById('hud');
// glass blinds (shutter): frosted white / mint slats turn closed, then open
function GBLINDS(t){const n=9;for(let i=0;i<n;i++){const d=Math.abs(i-(n-1)/2)*.035;
  A({parent:hud(),t0:t-.42,t1:t+.5,x:60+i*120,y:960,w:122,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   html:`<div style="height:1920px;background:linear-gradient(90deg,#F4FBFF,#FFFFFF 45%,#DDF3EF);border-left:3px solid rgba(46,196,182,.45);box-shadow:0 0 30px rgba(11,37,69,.08)"></div>`,
   fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42+d))/.36)):1-E.inout(clamp((tt-(t+.05+d))/.36));return {ry:(1-a)*90}}})}
  sfx(t-.4,'swoosh',.7);sfx(t,'thud',.35);punch(t,.03)}
for(const s of [S[4],S[6],S[8]])GBLINDS(s);
// pill colours for this look
{const st=document.createElement('style');st.textContent=`.p-blue{background:${C.blue};color:#fff;box-shadow:0 12px 26px rgba(0,119,182,.25)}.p-mint{background:${C.mint};color:#fff;box-shadow:0 12px 26px rgba(46,196,182,.28)}.p-ok{background:${C.ok};color:#fff;box-shadow:0 12px 26px rgba(22,163,74,.25)}`;document.head.appendChild(st)}

// ---------- HUD: logo chip, section chip, champagne progress ----------
A({parent:hud(),t0:-.2,t1:S[8],x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(11,37,69,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const SEC=[[S[0],'Tender · भाग 6'],[S[3],'1 · Report'],[S[4]+3,'1 · Report'],[S[5],'2 · तुलना'],[S[7],'3 · निवड']];
A({parent:hud(),t0:.6,t1:S[8],x:790,y:300,w:420,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:SEC.map(([t,s])=>[t,`<span style="display:inline-block;background:#fff;color:${C.txt};font:700 30px/1 P;padding:14px 26px 11px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}">${s}</span>`])});
A({parent:hud(),t0:0,t1:S[8],x:540,y:236,w:900,cls:'noshadow',z:600,enter:'fade',din:.3,float:0,exit:'fade',dout:.3,html:`<div style="height:12px;border-radius:9px;background:rgba(168,151,127,.18);overflow:hidden"><div class="pr" style="height:100%;border-radius:9px;background:linear-gradient(90deg,${C.thD},${C.th})"></div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.pr').style.width=clamp(t/S[8])*100+'%'}});

// ============ HOOK (0 - S1): committee says builder fixed, but no tender ============
{const tP=Q('पण tender झालाच'),tM=Q('मग थांबा'),e=S[1]-.05;
 TITLE(0,e,470,[[0,`Committee: "builder ${B('ठरला')}"`],[L(tP),`पण ${R('tender')} झालाच नाही?`],[L(tM),`${R('थांबा!')}`]],{din:.3,fs:62});
 ICON(.05,e,540,1060,520,doorSVG,{enter:'rise',din:.6,sfx:'whoosh',z:30,float:.1,fn:(t)=>t>L(tM)?{s:1-.06*E.out(clamp((t-L(tM))/.4))}:null});
 // the handshake behind the glass "glows" (a soft pulse) while the committee speaks
 A({t0:.4,t1:L(tP),x:540,y:900,w:240,cls:'noshadow',z:31,enter:'fade',din:.4,float:0,html:`<div style="width:240px;height:120px;border-radius:60px;background:radial-gradient(closest-side,rgba(250,204,21,.45),rgba(250,204,21,0))"></div>`,fn:t=>({o:.5+.5*Math.sin(t*5)})});
 ICON(L(tP),e,760,1170,130,tagQ,{enter:'down',din:.45,sfx:'pop',z:34,float:0,fn:(t,lt)=>({r:Math.sin(lt*3.2)*14*Math.exp(-lt*.4)})});
 PILL2(L(tP)+.25,e,540,1660,`Tender ✗`,'p-red',{w:420,st:'font-size:44px'});
 ICON(L(tM),e,540,1060,420,`<svg viewBox="0 0 200 200" width="100%" style="${SH}"><path d="M60 0 h80 l60 60 v80 l-60 60 h-80 l-60 -60 v-80z" fill="${C.bad}"/><text x="100" y="122" font-family="P" font-weight="900" font-size="58" text-anchor="middle" fill="#fff">STOP</text></svg>`,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.8,z:60,float:0,rot:-8});
 shake(L(tM)+.1,12);
}

// ============ PROMISE (S1 - S2): not by acquaintance, by tender ============
{const t0=S[1],tO=Q('ओळखीने'),tT=Q('tender ने'),tA=Q('आज पूर्ण'),e=S[2]-.05;
 TITLE(L(t0),e,470,[[L(t0),`Builder कसा निवडायचा?`],[L(tO),`${R('ओळखीने')} नाही`],[L(tT),`${B('Tender')} ने!`],[L(tA),`आज: पूर्ण ${B('process')}`]]);
 ICON(L(t0)+.1,e,280,1050,400,dealSVG,{enter:'left',din:.5,sfx:'whoosh',z:30});
 ICON(L(tO),e,280,1040,380,strike,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.6,z:35,float:0});
 ARROW({t0:L(tT)-.1,t1:e,d:'M470 1040 Q560 960 640 1030',color:C.mint,sw:10,head:true,z:44,sfxv:.3});
 ICON(L(t0)+.2,e,810,1090,400,boxSVG,{enter:'right',din:.5,sfx:'whoosh',z:36,float:.15});
 ICON(L(tT),e,810,990,210,envSVG('✓'),{enter:'drop',din:.7,sfx:'paper',z:34,float:0,moves:[{t:L(tT)+.75,dur:.45,y:1110,ease:'inout'}]});
 ICON(L(tT)+.9,e,960,900,100,tick(),{enter:'pop',din:.35,sfx:'pop',z:46,float:0});
 PILL2(L(tA),e,540,1600,'भाग 6 · Tender process','p-mint',{w:700,st:'font-size:40px'});
}

// ============ RESULT (S2 - S3): the deal happens in front of everyone ============
{const t0=S[2],tS=Q('सगळ्यांसमोर'),tU=Q('उघडपणे'),e=S[3]-.05;
 TITLE(L(t0),e,470,[[L(t0),`तुमच्या घराचा ${B('सौदा')}`],[L(tS),`${M('सगळ्यांसमोर')}`],[L(tU),`${M('उघडपणे')} ✓`]]);
 GCARD(L(t0)+.05,e,540,860,800,`<div style="font:800 34px/1.2 P;color:${C.blue};margin-bottom:14px">Tender board</div>${['A','B','C'].map((l,i)=>`<div style="display:flex;align-items:center;gap:16px;margin:12px 0"><div style="flex:0 0 140px;font:700 28px/1 P;color:${C.txt}">Builder ${l}</div>${[0,1,2,3].map(k=>`<div style="flex:1;height:30px;border-radius:9px;background:${(i+k)%3===0?C.mint:C.mintL}"></div>`).join('')}</div>`).join('')}`,{pad:'28px 34px',z:36,
   shine:[L(tU)]});
 const COLS=['#0077B6','#2EC4B6','#F59E0B','#16A34A','#0EA5E9','#EF7D57','#1E3A8A','#14B8A6'];
 COLS.forEach((c,i)=>{const tt=L(t0)+.5+i*.09;ICON(tt,e,135+i*115,1400+(i%2)*60,110,`<svg viewBox="0 0 80 100" width="100%">${fig(40,80,c,1)}</svg>`,{enter:'up',din:.4,sfx:i%3===0?'pop':'',sfxv:.3,z:30,float:.4,
   fn:(t)=>{const j=(k)=>t>k&&t<k+.45?-26*Math.sin((t-k)/.45*Math.PI):0;return {dy:j(L(tS)+i*.05)+j(L(tU)+i*.05)}}})});
 // light sweeps across the glass when "उघडपणे" lands
 A({t0:L(tU),t1:L(tU)+.9,x:540,y:960,w:1080,cls:'noshadow',z:45,enter:'fade',din:.01,exit:'fade',dout:.2,float:0,html:`<div style="width:300px;height:2400px;margin-top:-240px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.7),rgba(255,255,255,0));transform:rotate(18deg)"></div>`,
   fn:(t,lt)=>({dx:lerp(-800,900,E.inout(clamp(lt/.9)))})});
 sfx(L(tU),'reveal',.4);
}

// ============ OPEN LOOP 1 (S3 - S4): when to call the tender? ============
{const t0=S[3],e=S[4]-.05;
 TITLE(L(t0),e,470,[[L(t0),`Tender ${B('कधी')} मागवायचा?`]],{fs:62});
 ICON(L(t0)+.05,e,540,1050,500,calSVG,{enter:'zoom',din:.45,sfx:'pop',z:40,float:.2,pulse:1});
}

// ============ VALUE 1 (S4 - S5): PMC -> report -> tender conditions -> min 3 offers ============
{const t0=S[4],tA=Q('architect'),tM=Q('तो building'),tR=Q('project report'),tF=Q('किती FSI'),tAr=Q('प्रत्येकाला किती area'),tB=Q('किती भाडं'),
  tT=Q('त्यावरूनच'),tN=Q('आणि नियम'),t3=Q('किमान तीन'),tK=Q('तीनपेक्षा'),tMu=Q('मुदत',tK),e=S[5]-.05;
 // a) architect / PMC + old building being measured
 TITLE(L(t0),tR-.15,470,[[L(t0),`आधी society नेमते:`],[L(tA),`${B('Architect / PMC')}`],[L(tM),`Building चं ${B('मोजमाप')}`]]);
 A({t0:L(t0)+.1,t1:tR-.1,x:360,y:1080,w:480,cls:'noshadow',html:oldBldg,z:30,enter:'fade',din:.01,float:0,exit:'up',dout:.3,
   draw:(t,lt,oo)=>{oo.el.style.clipPath=`inset(${(1-E.out(clamp(lt/.8)))*100}% 0 0 0)`}});
 ICON(L(tA),tR-.1,830,1170,250,archSVG,{enter:'right',din:.5,sfx:'whoosh',z:40,float:.2,exit:'right'});
 // measuring tape along the base and up the side
 ARROW({t0:L(tM),t1:tR-.1,d:'M130 1430 H590',color:C.yel,sw:12,head:false,drawT:.7,z:44,sfx:'ticks',sfxv:.4});
 ARROW({t0:L(tM)+.6,t1:tR-.1,d:'M640 1425 V760',color:C.yel,sw:12,head:false,drawT:.7,z:44,sfx:''});
 PILL2(L(tM)+.4,tR-.1,360,1530,'मोजमाप','p-out',{w:300,st:'font-size:32px;padding:12px 26px 9px'});
 // b) project report with 3 rows: FSI, area, rent
 TITLE(L(tR),tT-.15,470,[[L(tR),`${B('Project report')}`],[L(tF),`किती ${B('FSI')}?`],[L(tAr),`प्रत्येकाला किती ${B('area')}?`],[L(tB),`किती ${B('भाडं')}?`]]);
 ICON(L(tR),tT+.6,320,1020,340,reportSVG,{enter:'flip',din:.55,sfx:'paper',z:40,float:.2,moves:[{t:L(tT),dur:.5,x:540,y:820,s:.62}]});
 [[tF,'fsi','FSI'],[tAr,'area','Area'],[tB,'rent','भाडं']].forEach(([tt,k,lab],i)=>{
   GCARD(L(tt),tT,790,820+i*200,400,`<div style="display:flex;align-items:center;gap:22px"><div style="width:84px">${IK[k](C.blue)}</div><div style="font:800 40px/1 P;color:${C.txt}">${lab}</div><div style="margin-left:auto;width:52px">${tick(C.mint)}</div></div>`,{enter:'right',din:.45,z:42,exit:'left',dout:.35,
     moves:[{t:L(tT),dur:.35,x:540,y:820,s:.3,o:0}]})});
 // c) report -> tender conditions
 TITLE(L(tT),tN-.15,470,[[L(tT),`त्यावरूनच ${B('tender च्या अटी')}`]]);
 ARROW({t0:L(tT)+.35,t1:tN-.1,d:'M540 1000 V1130',color:C.blue,sw:10,head:true,z:44,sfxv:.3});
 GCARD(L(tT)+.55,tN-.1,540,1330,560,`<div style="font:800 38px/1.2 P;color:${C.blue};margin-bottom:12px">Tender अटी</div>${[0,1,2].map(i=>`<div style="display:flex;align-items:center;gap:14px;margin:10px 0"><div style="width:40px">${tick(C.ok)}</div><div style="flex:1;height:16px;border-radius:8px;background:${C.blueL};max-width:${[340,280,310][i]}px"></div></div>`).join('')}`,{z:42,shine:[L(tT)+1.1]});
 // d) rule: minimum 3 offers into the glass box
 TITLE(L(tN),tK-.15,470,[[L(tN),`नियम ${B('स्पष्ट')}:`],[L(t3),`किमान ${M('3 offers')} हव्यात`]]);
 const bx=ICON(L(tN),e,540,1080,500,boxSVG,{enter:'rise',din:.55,sfx:'whoosh',z:45,float:.1,moves:[{t:L(tK),dur:.5,x:330,y:1060,s:.8}]});
 ['A','B','C'].forEach((l,i)=>ICON(L(t3)+i*.35,e,440+i*100,1120-i*10,150,envSVG(l),{enter:'drop',din:.7,sfx:'paper',sfxv:.6,z:40,float:0,rot:[-8,4,-3][i],
   moves:[{t:L(tK),dur:.5,x:[250,330,410][i]-0,y:1100-i*8,s:.8}]}));
 A({t0:L(t3)+.1,t1:tK-.1,x:540,y:1500,w:400,cls:'chipw',z:55,enter:'pop',din:.35,float:0,exit:'fade',dout:.2,html:'',
   texts:[[L(t3)+.1,`<span class="pill p-out" style="font-size:44px">Offers: 1</span>`],[L(t3)+.45,`<span class="pill p-out" style="font-size:44px">Offers: 2</span>`],[L(t3)+.8,`<span class="pill p-ok" style="font-size:44px">Offers: 3 ✓</span>`]]});
 // e) fewer than 3 -> extend the deadline (side card)
 TITLE(L(tK),e,470,[[L(tK),`3 पेक्षा ${R('कमी')} आल्या?`],[L(tMu),`मग ${B('मुदत वाढवा')}`]]);
 GCARD(L(tK),e,790,1060,400,`<div style="text-align:center"><div style="display:flex;gap:10px;justify-content:center;margin-bottom:10px"><div style="width:110px">${envSVG('A')}</div><div style="width:110px">${envSVG('B')}</div></div><div style="font:800 36px/1.1 P;color:${C.bad}">फक्त 2?</div></div>`,{enter:'right',din:.45,z:48});
 A({t0:L(tMu)-.1,t1:e,x:790,y:1400,w:190,cls:'noshadow',html:clockSVG,z:50,enter:'pop',din:.35,sfx:'clock',sfxv:.5,float:0,
   draw:(t,lt,oo)=>{const r=E.inout(clamp((lt-.3)/1.2))*360;const hm=oo.el.querySelector('.hm'),hh=oo.el.querySelector('.hh');hm.setAttribute('transform',`rotate(${r*3} 100 100)`);hh.setAttribute('transform',`rotate(${r/2} 100 100)`);hh.setAttribute('stroke',r>200?C.blue:C.bad)}});
 PILL2(L(tMu)+.9,e,790,1590,'मुदत वाढवा →','p-blue',{w:420,st:'font-size:36px'});
}

// ============ OPEN LOOP 2 (S5 - S6): offers in, what to look at? ============
{const t0=S[5],e=S[6]-.05;
 TITLE(L(t0),e,470,[[L(t0),`Offers ${B('आल्यावर')}, बघायचं काय?`]],{fs:58});
 ['A','B','C'].forEach((l,i)=>A({t0:L(t0)+.05+i*.12,t1:e,x:220+i*320,y:1020,w:260,cls:'noshadow',html:envOpen(l),z:40,enter:'flip',din:.45,sfx:i?'':'paper',float:.3,exit:'fade',dout:.2,
   draw:(t,lt,oo)=>{const p=oo.el.querySelector('.pp');p.setAttribute('transform',`translate(0 ${-50*E.back(clamp((lt-.45)/.5))})`)}}));
}

// ============ VALUE 2 (S6 - S7): 4 things in one table + builder record; table to every member ============
{const t0=S[6],tC=Q('carpet area'),tS=Q('Shifting'),tCo=Q('Corpus'),tBg=Q('bank guarantee'),tSo=Q('सोबत builder'),tAn=Q('अनुभव'),tAt=Q('आर्थिक ताकद'),
  tH=Q('हा तुलनात्मक'),tP=Q('प्रत्येक सभासदाला'),e=S[7]-.05;
 TITLE(L(t0),e,470,[[L(t0),`चार गोष्टी, ${B('एका तक्त्यात')}`],[L(tC),`1. नवीन घराचा ${B('carpet area')}`],[L(tS),`2. महिन्याचं ${B('भाडं')}`],[L(tCo),`3. ${B('Corpus fund')}`],[L(tBg),`4. ${B('Bank guarantee')}`],
   [L(tSo),`+ builder चा ${M('अनुभव')}`],[L(tAt),`+ ${M('आर्थिक ताकद')}`],[L(tH),`हा ${B('तुलनात्मक तक्ता')}`],[L(tP),`${G('प्रत्येक सभासदाला')} दिसायला हवा`]],{fs:54});
 // table moves up and shrinks when the phones come
 const TM=[{t:L(tH),dur:.6,y:-170,s:.78}];
 const ty=(y)=>y; // rows: 3 builders stacked top to bottom, same size, same gaps
 const CX=[425,580,735,890],COLT=[tC,tS,tCo,tBg],ICK=['area','truck','jar','shield'],LAB=['Carpet','भाडं','Corpus','BG'];
 // header icons
 CX.forEach((x,k)=>A({t0:L(COLT[k]),t1:e,x,y:640,w:130,cls:'chipw',z:46,enter:'pop',din:.4,sfx:'pop',sfxv:.45,float:0,exit:'fade',dout:.2,
   html:`<div style="width:74px;margin:0 auto">${IK[ICK[k]](C.blue)}</div><div style="font:700 24px/1.2 P;color:${C.txt};margin-top:6px">${LAB[k]}</div>`,
   moves:[{t:L(tH),dur:.6,y:640-120+(640-960)*(.78-1),s:.78,x:540+(x-540)*.78}]}));
 // column highlight ring on its word
 CX.forEach((x,k)=>A({t0:L(COLT[k]),t1:Math.min(L(COLT[k])+1.6,L(tH)),x,y:960,w:150,cls:'noshadow',z:44,enter:'fade',din:.25,float:0,exit:'fade',dout:.3,
   html:`<div style="height:620px;border-radius:24px;border:5px solid ${C.yel};background:rgba(250,204,21,.08)"></div>`}));
 const LV=[[3,2,1,3],[2,3,2,1],[2,1,3,2]];
 ['A','B','C'].forEach((l,i)=>{const y=800+i*180;
   A({t0:L(t0)+.1+i*.12,t1:e,x:540,y,w:960,cls:'noshadow',z:40,enter:'left',din:.5,sfx:i?'':'whoosh',float:0,exit:'fade',dout:.2,
     html:`<div class="glass" style="height:150px;display:flex;align-items:center;padding:0 26px;box-sizing:border-box"><div style="width:44px;height:44px;border-radius:12px;background:${C.blue};color:#fff;font:900 28px/48px P;text-align:center">${l}</div><div style="font:800 32px/1 P;color:${C.txt};margin-left:14px">Builder</div></div>`,
     moves:[{t:L(tH),dur:.6,y:960+(y-960)*.78-120,s:.78}]});
   // cells: level bars fill on the column's word (no numbers)
   CX.forEach((x,k)=>A({t0:L(COLT[k])+.15+i*.1,t1:e,x,y,w:130,cls:'noshadow',z:43,enter:'pop',din:.35,sfx:'',float:0,exit:'fade',dout:.2,
     html:`<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end;height:70px">${[1,2,3].map(b=>`<div style="width:26px;height:${20+b*16}px;border-radius:7px;background:${b<=LV[i][k]?(LV[i][k]===3?C.ok:C.mint):C.mintL}"></div>`).join('')}</div>`,
     moves:[{t:L(tH),dur:.6,x:540+(x-540)*.78,y:960+(y-960)*.78-120,s:.78}]}));
 });
 // builder record badges under the table (same size pair)
 [[tAn,'hat','अनुभव',350],[tAt,'bank','आर्थिक ताकद',730]].forEach(([tt,k,lab,x])=>
   GCARD(L(tt),L(tH)-.05,x,1420,340,`<div style="display:flex;align-items:center;gap:16px;justify-content:center"><div style="width:64px">${IK[k](C.mintD)}</div><div style="font:800 34px/1 P;color:${C.txt}">${lab}</div></div>`,{enter:'up',din:.4,z:46,pad:'20px 18px'}));
 // table to every member's phone
 [0,1,2,3].forEach(i=>ICON(L(tP)+i*.15,e,195+i*230,1510,160,phoneSVG(i),{enter:'up',din:.45,sfx:i?'':'whoosh',z:50,float:.3}));
 [0,1,2,3].forEach(i=>ICON(L(tP)+.7+i*.15,e,260+i*230,1390,64,tick(),{enter:'pop',din:.3,sfx:i===0?'pop':'',z:52,float:0}));
 [0,1,2,3].forEach(i=>ARROW({t0:L(tP)+.05+i*.1,t1:L(tP)+1.2,d:`M540 1110 Q${(540+195+i*230)/2} 1200 ${195+i*230} 1360`,color:C.mint,sw:7,head:true,drawT:.45,z:48,sfx:'',exit:'fade',dout:.3}));
}

// ============ TEASE (S7 - S8): final choice is the general body's, in the SGM (part 7) ============
{const t0=S[7],tC=Q('ती committee'),tG=Q('ती general'),tSg=Q('SGM मध्ये'),tK=Q('ती कशी'),tPu=Q('पुढच्या'),e=S[8]-.05;
 TITLE(L(t0),e,470,[[L(t0),`आणि ${B('अंतिम निवड')}?`],[L(tC),`${R('Committee')} ची नाही`],[L(tG),`${M('General body')} ची`],[L(tSg),`${B('SGM')} मध्ये`],[L(tK),`कशी? ${B('पुढच्या भागात')}`]]);
 ICON(L(t0)+.05,tG-.1,540,1020,460,tableSVG,{enter:'rise',din:.5,sfx:'whoosh',z:36,float:.15,exit:'up',dout:.3});
 ICON(L(tC)+.1,tG-.1,540,1000,330,strike,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.7,z:40,float:0,exit:'fade',dout:.2});
 const COLS=['#0077B6','#2EC4B6','#F59E0B','#16A34A','#0EA5E9','#EF7D57','#1E3A8A','#14B8A6','#0077B6','#2EC4B6'];
 COLS.forEach((c,i)=>{const r=i<5?0:1,k=i%5;ICON(L(tG)+i*.06,e,170+k*185+(r?92:0)-(r?0:0),960+r*230,150,`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible">${fig(60,120,c,1.1,'up')}</svg>`,
   {enter:'up',din:.4,sfx:i===0?'whoosh':'',z:38,float:0,fn:(t,lt)=>({dy:Math.sin(lt*4+i)*6})})});
 PILL2(L(tSg),e,540,1490,'SGM · 51% मंजुरी','p-blue',{w:600,st:'font-size:40px'});
 PILL2(L(tPu),e,540,1630,'भाग 7 →','p-mint',{w:400,st:'font-size:40px'});
}

// ============ CTA (S8 - END) ============
{const t=S[8];
 ICON(L(t),END+1,540,1180,300,towerSVG,{enter:'rise',din:.6,sfx:'whoosh',z:30,float:.1,
   draw:(tt,lt,oo)=>{if(!oo.ws)oo.ws=[...oo.el.querySelectorAll('.w')];oo.ws.forEach((w,i)=>w.setAttribute('fill',lt>.4+i*.04?'#FDE68A':C.blueL))}});
 TITLE(L(t),END+1,470,[[L(t),`अशाच ${B('अपडेटसाठी')}`]],{fs:56});
 A({t0:L(t)+.1,t1:END+1,x:540,y:720,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,sfx:'',float:.15,
   html:`<div style="background:#fff;border:4px solid ${C.th};border-radius:30px;padding:36px 42px;box-shadow:0 24px 50px rgba(11,37,69,.18)"><img src="a/logo_light.png" style="width:100%;display:block"></div>`});
 FOLLOW_FLIP(L(t)+.3,END+1,Q('फॉलो'),{y:1530,col:C.blue});
 A({t0:L(t)+.3,t1:END+1,x:540,y:1680,w:900,cls:'chipw',z:50,enter:'fade',din:.4,float:0,html:`<div style="display:inline-block;background:#F3F7FA;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">MCS Act कलम 79A · सहकार विभाग GR, 30 Sep 2026<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});
}

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2,clock:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
