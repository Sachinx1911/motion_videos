const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// Maintenance defaulter (MCS Act 154B-29) -"Three steps, two sides": duel layout on the house look (user 9 Dec 2026).
// White page + dot grid, white cards with champagne #A8977F border. Navy = society / law, red = arrears / warning / the negative word, green = OK, grey = member / old.
// Duel = two cards side by side in the top band (y 600-860, full width); details below in the safe column (x 110-860).
// Transitions: paper tear-off (step 1, step 2), whip-pan (open loops, member side), society gate (step 3, CTA). No light-bar sweeps, no ambient layer, no progress bar.
const C={tc:'#1E3A8A',tcD:'#172554',tcL:'#E0E7FF',sl:'#475569',slL:'#DDE3EC',txt:'#27272A',th:'#A8977F',thD:'#8C7A63',thL:'#F3EEE6',
  ok:'#16A34A',okL:'#DCFCE7',bad:'#DC2626',badL:'#FEE2E2',yel:'#FACC15',yelD:'#CA8A04',skin:'#E8B98F',grey:'#94A3B8'};
const T=s=>`<span style="color:${C.tc}">${s}</span>`,R=s=>`<span style="color:${C.bad}">${s}</span>`,G=s=>`<span style="color:${C.ok}">${s}</span>`;
let END_=92.75;
function drawAmb(c,t){
  c.save();const br=.8+.2*Math.sin(t*.9);
  const g=c.createRadialGradient(170,-80,0,170,-80,1500);g.addColorStop(0,`rgba(168,151,127,${.06*br})`);g.addColorStop(1,'rgba(168,151,127,0)');
  c.fillStyle=g;c.fillRect(0,0,1080,1920);
  const v=c.createRadialGradient(540,960,600,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(11,26,51,.06)');c.fillStyle=v;c.fillRect(0,0,1080,1920);
  c.restore()}

// ---------- drawn objects ----------
const SH='filter:drop-shadow(0 16px 18px rgba(39,39,42,.16))';
const doorSVG=`<svg viewBox="0 0 300 450" width="100%" style="overflow:visible;${SH}"><rect x="8" y="8" width="284" height="434" rx="10" fill="#F1F4F8" stroke="${C.th}" stroke-width="7"/>
 <rect x="38" y="38" width="224" height="404" rx="6" fill="${C.tc}"/><rect x="62" y="190" width="176" height="96" rx="6" fill="none" stroke="#3B5BB5" stroke-width="5"/><rect x="62" y="306" width="176" height="112" rx="6" fill="none" stroke="#3B5BB5" stroke-width="5"/>
 <rect x="100" y="74" width="100" height="52" rx="10" fill="#fff"/><text x="150" y="112" font-family="P" font-weight="800" font-size="32" text-anchor="middle" fill="${C.tc}">302</text>
 <circle cx="236" cy="262" r="12" fill="${C.yel}"/><rect x="0" y="436" width="300" height="14" rx="5" fill="${C.thD}"/></svg>`;
const billSVG=`<svg viewBox="0 0 120 80" width="100%" style="overflow:visible;${SH}"><rect x="0" y="0" width="120" height="80" rx="8" fill="#fff" stroke="${C.slL}" stroke-width="4"/><rect x="12" y="14" width="60" height="8" rx="4" fill="${C.slL}"/><rect x="12" y="32" width="90" height="8" rx="4" fill="${C.slL}"/><rect x="12" y="52" width="44" height="14" rx="5" fill="${C.bad}"/></svg>`;
const tapSVG=`<svg viewBox="0 0 260 260" width="100%" style="overflow:visible"><rect x="0" y="40" width="150" height="34" rx="6" fill="${C.grey}"/><rect x="138" y="26" width="60" height="62" rx="12" fill="${C.sl}"/><rect x="150" y="6" width="36" height="22" rx="6" fill="${C.sl}"/><rect x="100" y="0" width="136" height="14" rx="7" fill="${C.sl}"/>
 <path d="M198 50 h28 a14 14 0 0 1 14 14 v34 h-28 v-20 h-14z" fill="${C.sl}"/>
 <g class="dr">${[0,1,2].map(i=>`<path class="d${i}" d="M226 120 q-10 16 0 24 q10 -8 0 -24z" fill="#3B82F6"/>`).join('')}</g>
 <g class="cut" opacity="0"><rect x="64" y="30" width="22" height="54" fill="#fff"/><path d="M60 26 l30 62 M90 26 l-30 62" stroke="${C.bad}" stroke-width="7" stroke-linecap="round"/></g></svg>`;
const courtSVG=`<svg viewBox="0 0 240 200" width="100%" style="overflow:visible;${SH}"><path d="M120 6 L230 60 H10z" fill="${C.sl}"/><rect x="18" y="62" width="204" height="14" fill="${C.sl}"/>${[38,82,126,170].map(x=>`<rect x="${x}" y="80" width="28" height="92" rx="4" fill="#CBD5E1"/>`).join('')}<rect x="6" y="174" width="228" height="20" rx="4" fill="${C.sl}"/></svg>`;
const bookSVG=`<svg viewBox="0 0 180 220" width="100%" style="overflow:visible;${SH}"><rect x="18" y="6" width="150" height="206" rx="12" fill="${C.tc}"/><rect x="6" y="10" width="22" height="200" rx="8" fill="${C.tcD}"/><rect x="48" y="44" width="96" height="10" rx="5" fill="${C.yel}"/><rect x="48" y="64" width="70" height="8" rx="4" fill="#93A5D8"/><text x="96" y="140" font-family="P" font-weight="800" font-size="30" text-anchor="middle" fill="#fff">MCS</text><text x="96" y="172" font-family="P" font-weight="700" font-size="22" text-anchor="middle" fill="#C7D2FE">Act</text></svg>`;
const folderSVG=`<svg viewBox="0 0 260 200" width="100%" style="overflow:visible;${SH}"><rect x="40" y="0" width="170" height="120" rx="8" fill="#fff" stroke="${C.slL}" stroke-width="4"/><rect x="60" y="22" width="110" height="9" rx="4" fill="${C.slL}"/><rect x="60" y="42" width="80" height="9" rx="4" fill="${C.slL}"/>
 <path d="M0 50 a12 12 0 0 1 12 -12 h70 l18 18 h148 a12 12 0 0 1 12 12 v120 a12 12 0 0 1 -12 12 h-236 a12 12 0 0 1 -12 -12z" fill="#D9BF98"/><rect x="90" y="110" width="80" height="12" rx="6" fill="#fff" opacity=".7"/></svg>`;
const officeSVG=`<svg viewBox="0 0 400 330" width="100%" style="overflow:visible;${SH}"><circle cx="200" cy="66" r="40" fill="${C.skin}"/><path d="M160 54 a40 40 0 0 1 80 0 q-40 -20 -80 0z" fill="#3F3F46"/><circle cx="186" cy="70" r="4.5" fill="#27272A"/><circle cx="214" cy="70" r="4.5" fill="#27272A"/><path d="M190 86 q10 6 20 0" fill="none" stroke="#27272A" stroke-width="4" stroke-linecap="round"/>
 <path d="M120 180 v-36 a60 60 0 0 1 60 -54 h40 a60 60 0 0 1 60 54 v36z" fill="${C.tc}"/><path d="M200 92 l-12 30 l12 34 l12 -34z" fill="#fff"/>
 <rect x="20" y="176" width="360" height="26" rx="6" fill="${C.thD}"/><rect x="44" y="202" width="312" height="122" rx="6" fill="${C.th}"/>
 <rect x="128" y="134" width="144" height="40" rx="8" fill="#fff" stroke="${C.tc}" stroke-width="4"/><text x="200" y="161" font-family="P" font-weight="800" font-size="22" text-anchor="middle" fill="${C.tc}">Registrar</text></svg>`;
const sealSVG=`<svg viewBox="0 0 120 120" width="100%" style="overflow:visible"><circle cx="60" cy="60" r="52" fill="none" stroke="${C.tc}" stroke-width="8"/><circle cx="60" cy="60" r="38" fill="${C.tc}" opacity=".12"/><path d="M38 62 l14 14 l30 -32" fill="none" stroke="${C.tc}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const feeSVG=`<svg viewBox="0 0 220 260" width="100%" style="overflow:visible;${SH}"><rect x="6" y="6" width="208" height="248" rx="6" fill="#FDF6EC" stroke="${C.th}" stroke-width="8" stroke-dasharray="4 10" stroke-linecap="round"/><rect x="26" y="26" width="168" height="208" rx="8" fill="none" stroke="${C.thD}" stroke-width="4"/>
 <circle cx="110" cy="86" r="34" fill="none" stroke="${C.thD}" stroke-width="5"/><path d="M96 72 h28 M96 84 h28 M104 72 q22 0 0 26 l18 14" fill="none" stroke="${C.thD}" stroke-width="5" stroke-linecap="round"/>
 <text x="110" y="184" font-family="P" font-weight="900" font-size="56" text-anchor="middle" fill="${C.bad}">₹100</text></svg>`;
const fig=(col,w=110,head=C.skin)=>`<svg viewBox="0 0 100 130" width="${w}" style="overflow:visible;${SH}"><circle cx="50" cy="30" r="24" fill="${head}"/><path d="M8 128 v-28 a42 42 0 0 1 84 0 v28z" fill="${col}"/></svg>`;
const societySVG=`<svg viewBox="0 0 200 260" width="100%" style="overflow:visible;${SH}"><rect x="20" y="20" width="160" height="236" rx="8" fill="#fff" stroke="${C.tc}" stroke-width="7"/>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${42+c*44}" y="${44+r*44}" width="28" height="26" rx="4" fill="${C.tcL}"/>`).join('')).join('')}<rect x="80" y="214" width="40" height="42" rx="4" fill="${C.tc}"/><rect x="10" y="10" width="180" height="16" rx="6" fill="${C.tc}"/></svg>`;
const ico={
 env:`<svg viewBox="0 0 80 60" width="70"><rect x="2" y="2" width="76" height="56" rx="8" fill="#fff" stroke="${C.tc}" stroke-width="5"/><path d="M4 6 l36 28 l36 -28" fill="none" stroke="${C.tc}" stroke-width="5"/></svg>`,
 box:`<svg viewBox="0 0 80 70" width="70"><path d="M40 4 l36 14 v36 l-36 14 l-36 -14 v-36z" fill="#E7D7BC" stroke="${C.thD}" stroke-width="5" stroke-linejoin="round"/><path d="M4 18 l36 14 l36 -14 M40 32 v36" fill="none" stroke="${C.thD}" stroke-width="5"/></svg>`,
 flat:`<svg viewBox="0 0 80 90" width="66"><rect x="10" y="4" width="54" height="82" rx="5" fill="#fff" stroke="${C.bad}" stroke-width="5"/>${[0,1,2].map(r=>`<rect x="20" y="${14+r*20}" width="12" height="10" fill="#FECACA"/><rect x="42" y="${14+r*20}" width="12" height="10" fill="#FECACA"/>`).join('')}<rect x="46" y="54" width="32" height="28" rx="5" fill="${C.bad}"/><path d="M52 56 v-8 a10 10 0 0 1 20 0 v8" fill="none" stroke="${C.bad}" stroke-width="5"/></svg>`,
 save:`<svg viewBox="0 0 80 100" width="100%"><path class="bm" d="M10 6 h60 v88 l-30 -22 l-30 22z" fill="none" stroke="${C.tc}" stroke-width="8" stroke-linejoin="round"/></svg>`,
 plane:`<svg viewBox="0 0 100 90" width="100%"><path d="M4 40 L96 4 L70 86 L50 54z" fill="${C.tc}"/><path d="M50 54 L96 4" stroke="#fff" stroke-width="4"/></svg>`,
 land:`<svg viewBox="0 0 120 70" width="100%"><path d="M4 66 h112 l-18 -40 h-76z" fill="#D9F2DF" stroke="${C.ok}" stroke-width="5" stroke-linejoin="round"/><path d="M30 26 l-10 40 M60 26 v40 M90 26 l10 40 M14 46 h92" stroke="${C.ok}" stroke-width="4"/></svg>`,
};
const tick=(col=C.ok)=>`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${col}"/><path d="M28 52 l15 15 l30 -32" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross=`<svg viewBox="0 0 100 100" width="100%" style="${SH}"><circle cx="50" cy="50" r="46" fill="${C.bad}"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const qTag=`<svg viewBox="0 0 120 150" width="100%" style="overflow:visible;${SH}"><rect x="10" y="10" width="100" height="130" rx="18" fill="${C.bad}"/><text x="60" y="110" font-family="P" font-weight="900" font-size="96" text-anchor="middle" fill="#fff">?</text></svg>`;
const lines=(n,w=[90,70,80,60])=>[...Array(n)].map((_,i)=>`<div style="height:12px;width:${w[i%w.length]}%;background:${C.slL};border-radius:6px;margin:12px 0"></div>`).join('');

function buildScenes(){
const L=t=>t-.12;
// ---------- cues ----------
const tSej=Q('शेजाऱ्याचा'),tMain=Q('मेंटेनन्स'),t3=Q('तीन वर्षं'),tVar=Q('वर्षं'),tThak=Q('थकलाय'),tLakh=Q('एक लाख'),tRup=Q('रुपये'),
  tMag=Q('मग सोसायटीने'),tPani=Q('पाणी'),tTod=Q('तोडायचं'),tKay=Q('कायद्याने'),tNahi0=Q('नाही',9),tVad=Q('वाद'),tJat=Q('जातात'),
  tPan=Q('पण कायद्यात'),tDava=Q('कोर्टात दावा'),tGaraj=Q('गरजच'),tTeen=Q('तीन पायऱ्या'),tPay=Q('पायऱ्या'),tTis=Q('तिसरी'),tKadak=Q('कडक');
const s1=Q('पहिली पायरी'),tLekhi=Q('लेखी'),tThk=Q('थकबाकीचं'),tSt=Q('स्टेटमेंट'),tOf=Q('ऑफ'),tAc=Q('अकाउंट्स'),tSad=Q('सदस्याला'),tDil=Q('दिलेल्या'),tDem=Q('डिमांड'),tNot=Q('नोटिसांच्या'),tCopy=Q('कॉपी'),
  tTond=Q('तोंडी'),tNahi1=Q('नाही',tTond),tKagad=Q('कागद',tTond),tPur=Q('पुरावा',tTond);
const l1=Q('पण हे कागद'),tGheun=Q('घेऊन'),tJay=Q('जायचं'),tKuthe=Q('कुठे'),tKort1=Q('कोर्टात',tKuthe),tNahi2=Q('नाही',tKort1);
const s2=Q('दुसरी'),tReg=Q('रजिस्ट्रारकडे'),tArj=Q('अर्ज'),tMaha=Q('महाराष्ट्र'),tJun=Q('जुनं'),t101=Q('एकशे एक'),tAata=Q('आता गृहनिर्माण'),tGru=Q('गृहनिर्माण'),tKalam=Q('कलम',tGru),
  t154=Q('एकशे चौपन्न'),tForm=Q('फॉर्म'),tShambhar=Q('shambhar'),tFee=Q('कोर्ट फी'),tChauk=Q('चौकशी'),tKhatri=Q('खात्री'),tDakh=Q('वसुलीचा दाखला'),tDeto=Q('देतो');
const l2=Q('आता हा दाखला'),tHa=Q('हा दाखला म्हणजे'),tPh=Q('फक्त एक कागद'),tNahi3=Q('नाही',tPh),tKhara=Q('खरा'),tDhakka=Q('धक्का');
const s3=Q('तिसरी पायरी'),tVas=Q('वसुली',s3),tDakh3=Q('हा दाखला थकबाकीचा'),tAnt=Q('अंतिम'),tRak=Q('रक्कम वसूल'),tJam=Q('जमीन'),tMag2=Q('मागणी'),tVast=Q('वस्तूंची'),tGarj=Q('गरज पडली'),tFlat=Q('फ्लॅटची'),tVik=Q('विक्रीसुद्धा');
const sM=Q('पण सदस्याला'),tChuk=Q('चुकीची'),tTyach=Q('त्याच्यासाठी'),tRev=Q('रिव्हिजनचा'),tKhula=Q('खुला'),tMhan=Q('म्हणून'),tHis=Q('हिशोब स्वच्छ'),tSva=Q('स्वच्छ');
const sC=Q('तुमच्या सोसायटीत'),tKiti=Q('किती'),tThD=Q('थकबाकीदार'),tPhakt=Q('फक्त आकडा'),tAak=Q('आकडा'),tKar=Q('करा',tAak),tVid=Q('हा व्हिडिओ'),tSave=Q('सेव्ह'),tSoc=Q('सोसायटीच्या'),tSec=Q('सेक्रेटरीला'),tPath=Q('पाठवा'),tAni=Q('आणि अशाच'),tFol=Q('फॉलो');
const END=92.75;window.END=END;END_=END;
const S=[0,s1,l1,s2,l2,s3,sM,sC,END];

// ---------- transitions: whip-pan (stage blur sweep), paper tear-off, society gate ----------
const WH=[l1,l2,sM];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));let dx=0,bl=0;
  for(const w of WH){const d=t-w;if(d>-.25&&d<0){const q=E.inout((d+.25)/.25);dx=-700*q;bl=26*q}else if(d>=0&&d<.25){const q=1-E.out(d/.25);dx=700*q;bl=26*q}}
  const st=document.getElementById('stage');st.style.transform=`translateX(${dx}px) scale(${1+.02*p})`;st.style.filter=bl>.3?`blur(${bl}px)`:''});
for(const w of WH)sfx(w-.22,'whoosh',.5);
const hud=()=>document.getElementById('hud');
// paper tear-off: a dotted sheet drops over the frame, then tears along a zigzag; the halves fly apart
function TEAR(t){let zz=[];for(let i=0;i<=18;i++)zz.push([i*60,960+(i%2?-34:34)+(i%3?8:-8)]);
  const top=`polygon(0 0,1080px 0,${zz.slice().reverse().map(p=>p[0]+'px '+p[1]+'px').join(',')})`,bot=`polygon(${zz.map(p=>p[0]+'px '+p[1]+'px').join(',')},1080px 1920px,0 1920px)`;
  [0,1].forEach(k=>A({parent:hud(),t0:t-.42,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',z:700+k,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,filter:'drop-shadow(0 10px 18px rgba(39,39,42,.28))',
    html:`<div style="width:1080px;height:1920px;clip-path:${k?bot:top};background:#FAFBFD radial-gradient(rgba(39,39,42,.10) 2px,transparent 2.5px) 0 0/60px 60px"></div>`,
    fn:tt=>{if(tt<t){const a=E.out(clamp((tt-(t-.42))/.38));return {dy:(a-1)*1950}}const b=E.in3(clamp((tt-t-.04)/.42));return {dy:(k?1:-1)*b*1300,dx:(k?1:-1)*b*160,r:(k?1:-1)*b*7}}}));
  sfx(t-.4,'swoosh',.5);sfx(t+.02,'paper',.8)}
for(const s of [s1,s2])TEAR(s);
function GATE(t){[0,1].forEach(k=>{const sgn=k?1:-1;
  A({parent:hud(),t0:t-.42,t1:t+.5,x:k?810:270,y:960,w:540,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
   html:`<div style="height:1920px;background:repeating-linear-gradient(90deg,#FFFFFF 0 70px,#F3F5FA 70px 90px);border-${k?'left':'right'}:10px solid ${C.th};box-shadow:0 0 40px rgba(39,39,42,.15)"></div>`,
   fn:(tt)=>{const a=tt<t?E.inout(clamp((tt-(t-.42))/.36)):1-E.inout(clamp((tt-(t+.08))/.38));return {dx:sgn*(1-a)*560}}})});
  sfx(t-.4,'swoosh',.6);sfx(t,'thud',.35);punch(t,.03)}
for(const s of [s3,sC])GATE(s);
{const st=document.createElement('style');st.textContent=`.p-tc{background:${C.tc};color:#fff;box-shadow:0 12px 26px rgba(30,58,138,.22)}.p-ok{background:${C.ok};color:#fff;box-shadow:0 12px 26px rgba(22,163,74,.25)}.p-sl{background:${C.sl};color:#fff}`;document.head.appendChild(st)}

// ---------- helpers ----------
const TITLE=(t0,t1,y,texts,o={})=>{const H=h=>`<div style="font:800 ${o.fs||60}px/1.45 P;color:${C.txt};white-space:nowrap;text-shadow:0 2px 0 rgba(255,255,255,.9)">${h}</div>`;
  return A(Object.assign({t0,t1,x:540,y,w:860,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.3,html:'',texts:texts.map(([t,h])=>[t,H(h)])},o))};
const HEAD=(t0,t1,n,col,texts)=>A({t0,t1,x:540,y:490,w:860,cls:'chipw',z:50,enter:'up',din:.35,exit:'fade',dout:.2,float:0,sfx:'pop',sfxv:.35,html:'',
  texts:texts.map(([t,h])=>[t,`<span style="display:inline-flex;align-items:center;gap:20px;background:#fff;border:3px solid ${C.th};border-radius:999px;padding:10px 38px 10px 12px;box-shadow:0 12px 26px rgba(39,39,42,.12)"><span style="width:76px;height:76px;border-radius:50%;background:${col};color:#fff;font:800 44px/76px P;text-align:center">${n}</span><span style="font:800 52px/1.3 P;color:${C.txt};white-space:nowrap">${h}</span></span>`])});
const PILL2=(t0,t1,x,y,txt,k='p-tc',o={})=>A(Object.assign({t0,t1,x,y,w:o.w||600,cls:'chipw',html:`<span class="pill ${k}" style="${o.st||''}">${txt}</span>`,enter:'pop',din:.35,sfx:'pop',sfxv:.4,z:55,float:0,exit:'fade',dout:.2},o));
const ICON=(t0,t1,x,y,w,svg,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:svg,enter:'pop',din:.4,sfx:'pop',sfxv:.35,z:42,float:0,exit:'fade',dout:.25},o));
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,cls:'noshadow',html:`<div class="glass" style="padding:${o.pad||'22px 26px'};${o.st||''}">${inner}</div>`,enter:'up',din:.45,sfx:'swoosh',sfxv:.3,z:40,float:0,exit:'fade',dout:.25},o));
const bump=(tt,a=.07)=>t=>{const d=t-tt;return d>0&&d<.4?{s:1+Math.sin(d/.4*Math.PI)*a}:null};
const dimAfter=(tt,o=.45)=>t=>t>tt?{o:lerp(1,o,clamp((t-tt)/.4))}:null;
const lab=(s,fs=34,col=C.txt,wt=800)=>`<div style="font:${wt} ${fs}px/1.4 P;color:${col};white-space:nowrap;text-align:center">${s}</div>`;

// ---------- HUD: logo chip, step chip (mini stairs), scope footer ----------
A({parent:hud(),t0:-.2,t1:L(tAni),x:200,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(47,72,88,.12)"><img src="a/logo_light.png" style="width:142px;display:block"></div>`});
const stairChip=(n,txt)=>`<span style="display:inline-flex;align-items:center;gap:14px;background:#fff;color:${C.txt};font:700 30px/1 P;padding:10px 22px 8px 14px;border-radius:14px;border:3px solid ${C.th};box-shadow:4px 4px 0 ${C.thL}"><svg viewBox="0 0 60 40" width="54">${[0,1,2].map(i=>`<rect x="${i*20}" y="${28-i*13}" width="18" height="${12+i*13}" rx="2" fill="${i<n?(i===2?C.bad:C.tc):C.slL}"/>`).join('')}</svg>${txt}</span>`;
A({parent:hud(),t0:L(s1)+.4,t1:sM,x:790,y:300,w:420,cls:'chipw',z:600,enter:'fade',din:.4,float:0,exit:'fade',dout:.3,html:'',
  texts:[[0,stairChip(1,'पायरी 1')],[s2,stairChip(2,'पायरी 2')],[s3,stairChip(3,'पायरी 3')]]});
A({parent:hud(),t0:0,t1:L(tAni),x:540,y:376,w:860,cls:'chipw',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.3 P;color:#71717A">* सहकारी गृहनिर्माण संस्थांसाठी (MCS Act) · माहिती, कायदेशीर सल्ला नाही</div>`});

// ============ HOOK (0 - s1): 3 years, ₹1,80,000; cut the water? no; a way without a court case; 3 steps ============
TITLE(0,s1,490,[[0,'समजा,'],[L(tSej),'शेजाऱ्याचा मेंटेनन्स'],[L(t3),`${R('3 वर्षं')} थकलाय!`],[L(tMag),'मग सोसायटीने'],[L(tPani),`त्याचं ${T('पाणी')} तोडायचं?`],[L(tPan),`पण कायद्यात ${T('एक मार्ग')}`],[L(tTeen),`${T('3')} पायऱ्या`]],{fs:62});
// door of flat 302 with the arrears tag
ICON(0,L(tMag),340,1030,400,doorSVG,{enter:'fade',din:.01,sfx:'',z:30,exit:'left',dout:.35,
  fn:t=>({s:1+.03*clamp(t/5)})});
A({t0:0,t1:L(tMag),x:700,y:900,w:300,cls:'noshadow',z:44,enter:'fade',din:.01,float:0,exit:'right',dout:.35,
  html:`<div style="position:relative;background:${C.bad};color:#fff;border-radius:22px;padding:20px 10px 18px;text-align:center;box-shadow:0 18px 30px rgba(220,38,38,.3)"><div style="position:absolute;left:50%;top:10px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#fff"></div><div class="lb" style="font:700 28px/1.3 P;margin-top:16px;opacity:0">मेंटेनन्स</div><div class="v num" style="font:800 56px/1.15 P;white-space:nowrap">₹ ?</div></div>`,
  fn:bump(L(tRup),.06),
  draw:(t,lt,oo)=>{oo.el.querySelector('.lb').style.opacity=clamp((t-L(tMain))/.3);const v=oo.el.querySelector('.v');let h='₹ ?';
    if(t>=L(tLakh)){const n=Math.round(lerp(0,180000,E.out(clamp((t-L(tLakh))/(tRup-tLakh)))));h='₹'+n.toLocaleString('en-IN')}if(oo.vh!==h){oo.vh=h;v.textContent=h}}});
sfx(L(tLakh),'ticks',.35);sfx(L(tRup),'pop',.4);
PILL2(L(tLakh),L(tMag),700,1080,'उदाहरण','p-out',{w:300,st:'font-size:30px;padding:14px 26px 11px',exit:'right',dout:.35,sfx:''});
// three unpaid bills slide under the door, one per word: तीन · वर्षं · थकलाय
[t3,tVar,tThak].forEach((tt,i)=>ICON(L(tt),L(tMag),220+i*130,1370,140,billSVG,{enter:'down',din:.3,sfx:'paper',sfxv:.35,rot:(i-1)*7,allowOver:1,exit:'left',dout:.35}));
// duel, left: cut the water?
CARD(L(tPani),L(tTeen),325,740,410,`<div style="width:250px;margin:0 auto">${tapSVG}</div>${lab('पाणी तोडणं?',36)}`,{enter:'left',din:.45,
  draw:(t,lt,oo)=>{const cut=t>=L(tTod)+.15;oo.el.querySelector('.cut').setAttribute('opacity',cut?1:0);
    oo.el.querySelectorAll('.dr path').forEach((d,i)=>{const ph=((t*1.6+i/3)%1);d.setAttribute('transform',`translate(0 ${ph*60})`);d.setAttribute('opacity',cut?0:(1-ph))})},
  fn:t=>Object.assign({},dimAfter(L(tPan),.5)(t)||{})});
sfx(L(tTod)+.15,'scratch',.4);
ICON(L(tNahi0),L(tTeen),490,600,90,cross,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.45,z:46,allowOver:1});
CARD(L(tKay),L(tPan),485,1060,680,`${lab('कायद्याने दिलेला',40,C.txt,700)}${lab('वसुलीचा मार्ग',48)}`,{pad:'24px 20px 20px'});
PILL2(L(tNahi0),L(tPan),485,1215,'नाही!','p-red',{w:300,st:'font-size:48px'});
ICON(L(tVad),L(tPan),330,1360,190,courtSVG,{enter:'up',din:.4,sfx:'swoosh'});
A({t0:L(tVad)+.1,t1:L(tPan),x:610,y:1365,w:340,cls:'chipw',z:46,enter:'left',din:.35,float:0,exit:'fade',dout:.2,sfx:'',html:lab(`वाद थेट ${R('कोर्टात')}`,38),fn:bump(L(tJat),.05)});
// duel, right: a way in the law
CARD(L(tPan),L(tTeen),755,730,410,`<div style="width:150px;margin:0 auto 6px">${bookSVG}</div>${lab('कायद्यात एक मार्ग',34,C.tc)}`,{enter:'right',din:.45,fn:bump(L(tGaraj),.05)});
ICON(L(tGaraj),L(tTeen),930,600,90,tick(),{enter:'stamp',din:.3,sfx:'ding',sfxv:.4,z:46,allowOver:1});
CARD(L(tDava),L(tTeen),485,1080,600,lab('कोर्टात दावा करायची',42),{pad:'26px 20px 20px'});
PILL2(L(tGaraj),L(tTeen),485,1240,'गरजच नाही ✓','p-ok',{w:420,st:'font-size:46px'});
// three steps; the third, the hardest, turns red
A({t0:L(tTeen),t1:s1,x:485,y:1080,w:620,cls:'noshadow',z:40,enter:'fade',din:.01,float:0,exit:'fade',dout:.2,
  html:`<svg viewBox="0 0 620 380" width="100%" style="overflow:visible;${SH}">${[0,1,2].map(i=>`<g class="st${i}"><rect x="${10+i*200}" y="${250-i*120}" width="190" height="${120+i*120}" rx="12" fill="${C.tc}"/><text x="${105+i*200}" y="${330-i*120}" font-family="P" font-weight="800" font-size="72" text-anchor="middle" fill="#fff">${i+1}</text></g>`).join('')}</svg>`,
  draw:(t,lt,oo)=>{const ts=[L(tTeen),L(tTeen)+.25,L(tPay)+.1];[0,1,2].forEach(i=>{const g=oo.el.querySelector('.st'+i);const p=E.back(clamp((t-ts[i])/.35));g.style.transformOrigin=`${105+i*200}px 370px`;g.style.transform=`scaleY(${Math.max(.001,p)})`;g.style.opacity=clamp((t-ts[i])/.15);
    if(i===2)g.querySelector('rect').setAttribute('fill',t>=L(tTis)?C.bad:C.tc)})}});
sfx(L(tTeen),'pop',.3);sfx(L(tTeen)+.25,'pop',.3);sfx(L(tPay)+.1,'pop',.3);
PILL2(L(tTis),s1,485,1390,'तिसरी सगळ्यात कडक!','p-red',{w:620,st:'font-size:46px',fn:bump(L(tKadak),.08)});

// ============ STEP 1 (s1 - l1): written account; statement + demand notices; verbal chasing is no proof ============
HEAD(L(s1),l1,1,C.tc,[[L(s1),'पहिली पायरी'],[L(tLekhi),'लेखी हिशोब']]);
CARD(L(tThk),l1,330,900,420,`<div style="background:${C.tc};color:#fff;font:700 26px/1.3 P;margin:-22px -26px 10px;padding:14px 18px 10px;text-align:center">Statement of Accounts</div>
  <div class="rw">${[0,1,2].map(i=>`<div class="r${i}" style="display:flex;justify-content:space-between;align-items:center;margin:14px 0;opacity:0"><div style="height:12px;width:${[60,48,54][i]}%;background:${C.slL};border-radius:6px"></div><div style="height:12px;width:22%;background:#FECACA;border-radius:6px"></div></div>`).join('')}</div>
  <div style="border-top:3px dashed ${C.slL};margin-top:12px;padding-top:12px;display:flex;justify-content:space-between;font:800 30px/1.3 P"><span>थकबाकी</span><span style="color:${C.bad}">₹1,80,000</span></div>`,
  {enter:'flip',din:.45,sfx:'paper',sfxv:.5,fn:bump(L(tKagad),.05),
   draw:(t,lt,oo)=>{[tSt,tOf,tAc].forEach((tt,i)=>{oo.el.querySelector('.r'+i).style.opacity=clamp((t-L(tt))/.2)})}});
ICON(L(tSad),l1,680,1210,100,fig(C.grey,100),{enter:'up',din:.35,sfx:'pop',z:38,allowOver:1});
A({t0:L(tSad)+.05,t1:l1,x:790,y:1225,w:120,cls:'chipw',z:44,enter:'fade',din:.3,float:0,exit:'fade',dout:.2,sfx:'',html:lab('सदस्य',30,C.sl,700)});
// three demand notices fan out (one per word), then COPY stamps on them
[tDem,tDem+.2,tNot].forEach((tt,i)=>CARD(L(tt),l1,680+i*18,900+i*26,280,`<div style="background:${C.bad};color:#fff;font:700 24px/1.3 P;margin:-18px -20px 8px;padding:10px 12px 8px;text-align:center">Demand Notice</div>${lines(3)}`,
  {pad:'18px 20px 14px',enter:'right',din:.35,sfx:i?'':'paper',sfxv:.4,z:40+i,rot:(i-1)*4,allowOver:1,fn:bump(L(tKagad),.05)}));
A({t0:L(tCopy),t1:l1,x:720,y:1050,w:220,cls:'chipw',z:48,enter:'stamp',din:.3,sfx:'stamp',sfxv:.5,float:0,rot:-12,allowOver:1,exit:'fade',dout:.2,
  html:`<span style="display:inline-block;border:6px solid ${C.tc};color:${C.tc};background:rgba(255,255,255,.85);border-radius:14px;padding:10px 22px 6px;font:900 44px/1 P">COPY</span>`});
// verbal chasing ✗  vs  papers = proof ✓
A({t0:L(tTond),t1:l1,x:300,y:1400,w:360,cls:'chipw',z:44,enter:'pop',din:.35,sfx:'pop',sfxv:.35,float:0,exit:'fade',dout:.2,
  html:`<div style="position:relative;display:inline-block;background:#fff;border:5px solid ${C.sl};border-radius:30px;padding:20px 30px 16px;font:800 40px/1.25 P;color:${C.txt};white-space:nowrap">तोंडी तगादा<div style="position:absolute;left:46px;bottom:-24px;width:0;height:0;border:14px solid transparent;border-top:18px solid ${C.sl}"></div></div>`,
  fn:dimAfter(L(tNahi1)+.2,.55)});
ICON(L(tNahi1),l1,470,1345,84,cross,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.4,z:46,allowOver:1});
A({t0:L(tPur),t1:l1,x:670,y:1400,w:320,cls:'chipw',z:48,enter:'stamp',din:.3,sfx:'stamp',sfxv:.55,float:0,rot:-8,exit:'fade',dout:.2,
  html:`<span style="display:inline-block;border:7px solid ${C.ok};color:${C.ok};background:#fff;border-radius:16px;padding:12px 26px 8px;font:900 50px/1.1 P">पुरावा ✓</span>`});

// ============ OPEN LOOP 1 (l1 - s2): where do the papers go? not to court ============
TITLE(L(l1),s2,490,[[L(l1),'पण हे कागद घेऊन'],[L(tJay),`जायचं ${T('कुठे?')}`]],{fs:62});
ICON(L(l1)+.05,s2,300,960,260,folderSVG,{enter:'left',din:.4,sfx:'swoosh',z:40,fn:t=>({dx:Math.sin(clamp((t-L(tGheun))/.6)*Math.PI)*24})});
ARROW({t0:L(tGheun),t1:s2,d:'M450 960 C520 900 560 900 600 950',color:C.th,sw:9,head:true,dash:'16 14',z:38,drawT:.5,sfxv:.25});
ICON(L(tKuthe),L(tKort1),700,960,130,qTag,{enter:'pop',din:.3,sfx:'pop',z:42,exit:'pop',dout:.15});
ICON(L(tKort1),s2,700,980,240,courtSVG,{enter:'pop',din:.3,sfx:'',z:42,fn:dimAfter(L(tNahi2)+.15,.5)});
ICON(L(tNahi2),s2,820,890,90,cross,{enter:'stamp',din:.25,sfx:'stamp',sfxv:.45,z:46,allowOver:1});
PILL2(L(tNahi2),s2,485,1260,'कोर्टात नाही!','p-red',{w:460,st:'font-size:50px',sfx:''});

// ============ STEP 2 (s2 - l2): application to the Registrar; old s.101 -> now 154B-29; Form Y-6 + ₹100; inquiry -> certificate ============
HEAD(L(s2),l2,2,C.tc,[[L(s2),'दुसरी पायरी'],[L(tReg),'Registrar कडे अर्ज']]);
ICON(L(tReg),L(tJun),485,1080,430,officeSVG,{enter:'up',din:.45,sfx:'whoosh',sfxv:.4,z:36});
A({t0:L(tArj),t1:L(tJun),x:200,y:1200,w:200,cls:'noshadow',z:44,enter:'fade',din:.15,float:0,exit:'fade',dout:.2,html:folderSVG,sfx:'swoosh',sfxv:.4,allowOver:1,
  moves:[{t:L(tArj),dur:.5,ease:'out',x:400,y:1150,s:.8}]});
CARD(L(tMaha),L(tJun),540,700,800,`<div style="display:flex;align-items:center;gap:20px;justify-content:center"><div style="width:70px">${bookSVG}</div><div>${lab('महाराष्ट्र सहकारी संस्था कायदा',36)}<div style="font:600 26px/1.3 P;color:${C.sl};text-align:center">MCS Act 1960</div></div></div>`,{pad:'18px 22px',enter:'down',din:.4});
// duel: old 101  vs  now 154B-29
CARD(L(tJun),L(tChauk),320,740,400,`${lab('जुनं कलम',34,C.sl,700)}<div class="num" style="font:800 96px/1.15 P;color:${C.sl};text-align:center;min-height:110px"><span class="n" style="opacity:0">101</span></div>`,
  {enter:'left',din:.4,draw:(t,lt,oo)=>{oo.el.querySelector('.n').style.opacity=clamp((t-L(t101))/.2)},fn:dimAfter(L(tAata),.5)});
CARD(L(tAata),L(tChauk),760,740,400,`${lab('आता · गृहनिर्माण संस्थांसाठी',27,C.tc,700)}<div style="font:800 34px/1.4 P;color:${C.tc};text-align:center;min-height:48px"><span class="k" style="opacity:0">कलम</span></div><div class="num" style="font:800 80px/1.1 P;color:${C.tc};text-align:center;min-height:90px"><span class="n" style="opacity:0">154B-29</span></div>`,
  {enter:'right',din:.4,st:`border-color:${C.tc}`,draw:(t,lt,oo)=>{oo.el.querySelector('.k').style.opacity=clamp((t-L(tKalam))/.2);oo.el.querySelector('.n').style.opacity=clamp((t-L(t154))/.2)},fn:bump(L(t154),.06)});
sfx(L(t101),'pop',.35);sfx(L(t154),'stamp',.45);
ICON(L(tAata),L(tChauk),540,740,70,`<svg viewBox="0 0 60 60" width="100%"><circle cx="30" cy="30" r="28" fill="${C.tc}"/><path d="M18 30 h22 M32 20 l10 10 l-10 10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,{z:48,allowOver:1,sfx:''});
// Form Y-6 + ₹100 court fee
CARD(L(tForm),L(tChauk),310,1170,320,`<div style="background:${C.tc};color:#fff;font:800 34px/1.3 P;margin:-22px -26px 10px;padding:14px 12px 10px;text-align:center">Form Y-6</div>${lines(4)}<div style="height:4px;width:50%;background:${C.sl};margin:22px 0 4px auto;border-radius:2px"></div>`,{enter:'flip',din:.4,sfx:'paper',sfxv:.45});
ICON(L(tShambhar),L(tChauk),650,1130,230,feeSVG,{enter:'stamp',din:.3,sfx:'stamp',sfxv:.5,z:44});
A({t0:L(tFee),t1:L(tChauk),x:650,y:1320,w:300,cls:'chipw',z:46,enter:'up',din:.3,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.3,html:lab('कोर्ट फी',38)});
// Registrar inquires; satisfied -> recovery certificate
ICON(L(tChauk)-.1,L(tDakh),485,930,420,officeSVG,{enter:'up',din:.4,sfx:'whoosh',sfxv:.35,z:36});
PILL2(L(tChauk),L(tDakh),330,1290,'चौकशी','p-tc',{w:300,st:'font-size:44px'});
PILL2(L(tKhatri),L(tDakh),640,1290,'खात्री ✓','p-ok',{w:300,st:'font-size:44px'});
const certHTML=(w)=>`<div class="glass" style="padding:0;overflow:hidden;border-color:${C.tc}"><div style="background:${C.tc};color:#fff;font:800 ${w>400?44:34}px/1.35 P;padding:14px 10px 10px;text-align:center">वसुली दाखला</div><div style="padding:12px 26px 18px;position:relative">${lines(3)}<div style="font:800 ${w>400?40:32}px/1.3 P;color:${C.bad};margin-top:8px">₹1,80,000</div><div class="seal" style="position:absolute;right:18px;bottom:12px;width:${w>400?110:84}px;opacity:0">${sealSVG}</div></div></div>`;
A({t0:L(tDakh),t1:s3,x:485,y:1000,w:460,cls:'noshadow',z:44,enter:'pop',din:.4,sfx:'whoosh',sfxv:.45,float:0,exit:'fade',dout:.25,html:certHTML(460),
  moves:[{t:l2,dur:.01,x:430,y:1080,s:1.15}],
  fn:t=>t>L(tDhakka)?{dx:E.inout(clamp((t-L(tDhakka))/.4))*-20}:null,
  draw:(t,lt,oo)=>{const p=clamp((t-L(tDeto))/.25);const s=oo.el.querySelector('.seal');s.style.opacity=p;s.style.transform=`scale(${lerp(2,1,E.out(p))}) rotate(${lerp(-20,-8,p)}deg)`}});
sfx(L(tDeto),'stamp',.5);

// ============ OPEN LOOP 2 (l2 - s3): not just a paper; the real blow comes next ============
TITLE(L(tHa),s3,490,[[L(tHa),'हा दाखला म्हणजे'],[L(tPh),'फक्त एक कागद?'],[L(tKhara),`खरा ${R('धक्का')} पुढे आहे!`]],{fs:62});
PILL2(L(tNahi3),L(tKhara),485,640,'नाही!','p-red',{w:300,st:'font-size:50px'});
ARROW({t0:L(tDhakka),t1:s3,d:'M715 1080 L845 1080',color:C.bad,sw:14,head:true,z:46,drawT:.35,sfxv:.35});

// ============ STEP 3 (s3 - sM): recovery: final proof; like land-revenue arrears; notice -> goods -> flat attachment + sale ============
HEAD(L(s3),sM,3,C.bad,[[L(s3),'तिसरी पायरी'],[L(tVas),'वसुली']]);
A({t0:L(tDakh3),t1:sM,x:320,y:740,w:360,cls:'noshadow',z:42,enter:'left',din:.4,sfx:'swoosh',sfxv:.35,float:0,exit:'fade',dout:.25,html:certHTML(360),
  draw:(t,lt,oo)=>{oo.el.querySelector('.seal').style.opacity=1}});
A({t0:L(tAnt),t1:sM,x:330,y:800,w:320,cls:'chipw',z:48,enter:'stamp',din:.3,sfx:'stamp',sfxv:.5,float:0,rot:-9,allowOver:1,exit:'fade',dout:.25,
  html:`<span style="display:inline-block;border:6px solid ${C.tc};color:${C.tc};background:rgba(255,255,255,.92);border-radius:14px;padding:10px 20px 6px;font:900 40px/1.15 P;white-space:nowrap">अंतिम पुरावा</span>`});
CARD(L(tRak),sM,760,740,400,`${lab('रक्कम वसूल',38,C.tc)}<div class="lnd" style="opacity:0"><div style="width:130px;margin:8px auto 4px">${ico.land}</div>${lab('जमीन महसुलाच्या',28,C.txt,700)}${lab('थकबाकीसारखी',28,C.txt,700)}</div>`,
  {enter:'right',din:.4,draw:(t,lt,oo)=>{oo.el.querySelector('.lnd').style.opacity=clamp((t-L(tJam))/.3)}});
sfx(L(tJam),'pop',.3);
A({t0:L(tRak),t1:L(tMag2),x:485,y:1150,w:560,cls:'chipw',z:44,enter:'up',din:.35,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.35,fn:bump(L(tJam),.06),
  html:`<span class="num" style="display:inline-block;background:#fff;border:5px solid ${C.bad};border-radius:22px;padding:18px 34px 12px;font:800 76px/1.1 P;color:${C.bad}">₹1,80,000</span>`});
// escalation ladder: each row bigger and redder
const row=(t0,y,icon,txt,col,fs,extra='')=>A({t0,t1:sM,x:485,y,w:700,cls:'noshadow',z:40,enter:'left',din:.4,sfx:'swoosh',sfxv:.3,float:0,exit:'fade',dout:.25,
  html:`<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:18px;border-left:14px solid ${col};box-shadow:0 12px 26px rgba(39,39,42,.13);padding:14px 22px 12px 18px">${icon}<div style="font:800 ${fs}px/1.3 P;color:${C.txt};white-space:nowrap">${txt}</div>${extra}</div>`});
row(L(tMag2),1010,ico.env,'मागणी नोटीस',C.tc,44);
row(L(tVast),1160,ico.box,'वस्तूंची जप्ती',C.yelD,46);
A({t0:L(tGarj),t1:sM,x:485,y:1258,w:300,cls:'chipw',z:44,enter:'pop',din:.3,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.3,html:`<span style="display:inline-block;background:${C.badL};color:${C.bad};font:700 28px/1 P;padding:10px 20px 8px;border-radius:999px">गरज पडली तर ↓</span>`});
row(L(tFlat),1370,ico.flat,`फ्लॅटची ${R('जप्ती')}`,C.bad,50,`<div class="vk" style="margin-left:auto;opacity:0"><span class="pill p-red" style="font-size:36px;padding:14px 24px 10px">+ विक्री!</span></div>`);
{const r3=ITEMS[ITEMS.length-1];r3.draw=(t)=>{const p=clamp((t-L(tVik))/.25);const v=r3.el.querySelector('.vk');v.style.opacity=p;v.style.transform=`scale(${lerp(1.8,1,E.out(p))})`};}
sfx(L(tVik),'stamp',.5);

// ============ MEMBER SIDE (sM - sC): amount looks wrong -> revision; so keep clean accounts ============
TITLE(L(sM),sC,500,[[L(sM),`सदस्याला रक्कम ${R('चुकीची')}<br>वाटत असेल तर?`]],{fs:56});
ICON(L(sM)+.05,L(tMhan),280,780,130,fig(C.grey,130),{enter:'up',din:.4,sfx:'pop',z:40});
A({t0:L(tChuk),t1:L(tMhan),x:280,y:925,w:300,cls:'chipw',z:44,enter:'pop',din:.3,float:0,exit:'fade',dout:.2,sfx:'pop',sfxv:.35,
  html:`<span style="display:inline-block;background:#fff;border:4px solid ${C.bad};border-radius:16px;padding:10px 18px 6px;font:800 36px/1.2 P;color:${C.bad}">₹1,80,000 ?</span>`});
ARROW({t0:L(tTyach),t1:L(tMhan),d:'M420 820 C500 760 560 760 610 800',color:C.ok,sw:10,head:true,z:38,drawT:.5,sfxv:.3});
CARD(L(tRev),L(tMhan),730,830,250,`<svg viewBox="0 0 160 120" width="100%"><rect x="6" y="14" width="18" height="100" rx="4" fill="${C.ok}"/><rect x="136" y="14" width="18" height="100" rx="4" fill="${C.ok}"/>
  <g class="gl"><rect x="24" y="30" width="56" height="84" rx="4" fill="${C.okL}" stroke="${C.ok}" stroke-width="5"/></g><g class="gr"><rect x="80" y="30" width="56" height="84" rx="4" fill="${C.okL}" stroke="${C.ok}" stroke-width="5"/></g></svg>${lab('Revision',34,C.ok)}`,
  {pad:'16px 18px 12px',enter:'up',din:.4,draw:(t,lt,oo)=>{const p=E.inout(clamp((t-L(tKhula))/.5));oo.el.querySelector('.gl').setAttribute('transform',`translate(${-p*46} 0) `);oo.el.querySelector('.gr').setAttribute('transform',`translate(${p*46} 0)`)}});
sfx(L(tKhula),'swoosh',.4);
PILL2(L(tKhula),L(tMhan),485,1120,'मार्ग खुला ✓','p-ok',{w:400,st:'font-size:46px'});
// so: society keeps the account clean
ICON(L(tMhan),sC,300,1120,200,societySVG,{enter:'up',din:.4,sfx:'whoosh',sfxv:.35,z:38});
CARD(L(tHis),sC,620,1060,330,`<div style="font:800 34px/1.3 P;color:${C.tc};text-align:center;margin-bottom:4px">हिशोब</div>${[0,1,2].map(i=>`<div style="display:flex;align-items:center;gap:12px;margin:10px 0"><div style="height:12px;flex:1;background:${C.slL};border-radius:6px"></div><div class="ck${i}" style="width:34px;opacity:0">${tick()}</div></div>`).join('')}`,
  {enter:'right',din:.4,draw:(t,lt,oo)=>{[0,1,2].forEach(i=>{oo.el.querySelector('.ck'+i).style.opacity=clamp((t-L(tSva)-i*.12)/.15)})}});
sfx(L(tSva),'ding',.4);
PILL2(L(tSva),sC,485,1370,'हिशोब स्वच्छ ठेवायचा ✓','p-ok',{w:640,st:'font-size:44px'});

// ============ CTA (sC - END): how many defaulters in your society? comment the number; save; send to the secretary; follow ============
TITLE(L(sC),L(tAni),490,[[L(sC),'तुमच्या सोसायटीत'],[L(tKiti),`किती ${R('थकबाकीदार')}?`]],{fs:64});
const DOORS=[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]],RED=[1,4,6];
DOORS.forEach(([c,r],i)=>A({t0:L(sC)+.05+i*.04,t1:L(tVid),x:200+c*190,y:700+r*230,w:120,cls:'noshadow',z:38,enter:'up',din:.35,float:0,exit:'fade',dout:.2,sfx:i?'':'swoosh',sfxv:.3,
  html:`<div style="position:relative">${doorSVG.replace('>302<','>'+(101+c+r*100)+'<')}<div class="tg" style="position:absolute;right:-18px;top:30px;width:46px;height:46px;border-radius:12px;background:${C.bad};color:#fff;font:900 32px/48px P;text-align:center;opacity:0">!</div></div>`,
  draw:(t,lt,oo)=>{if(!RED.includes(i))return;const k=RED.indexOf(i);const p=clamp((t-L(tThD)-k*.12)/.2);const g=oo.el.querySelector('.tg');g.style.opacity=p;g.style.transform=`scale(${lerp(1.8,1,E.out(p))})`}}));
RED.forEach((_,k)=>sfx(L(tThD)+k*.12,'pop',.3));
COMMENT_BOX(L(tPhakt),L(tAni),L(tAak),tKar,'3',{x:485,y:1290,w:740,col:C.tc,placeholder:'फक्त आकडा...'});
// save + send to the secretary
CARD(L(tVid),L(tAni),300,800,280,`<div style="width:80px;margin:0 auto 8px">${ico.save}</div>${lab('Save',36,C.tc)}`,{enter:'up',din:.35,
  draw:(t,lt,oo)=>{oo.el.querySelector('.bm').setAttribute('fill',t>=L(tSave)?C.tc:'none')},fn:bump(L(tSave),.08)});
sfx(L(tSave),'click',.6);
CARD(L(tSoc),L(tAni),650,800,330,`<div style="display:flex;align-items:center;justify-content:center;gap:14px"><div class="pl" style="width:70px">${ico.plane}</div>${fig(C.tc,90)}</div>${lab('सेक्रेटरी',34,C.tc)}`,{enter:'up',din:.35,
  draw:(t,lt,oo)=>{const p=E.inout(clamp((t-L(tPath))/.45));oo.el.querySelector('.pl').style.transform=`translate(${p*60}px,${-p*30}px) rotate(${-p*10}deg)`;oo.el.querySelector('.pl').style.opacity=1-clamp((t-L(tPath)-.35)/.15)},fn:bump(L(tSec),.06)});
sfx(L(tPath),'swoosh',.45);
// outro: ivory card + gold logo, follow flip, sources
A({t0:L(tAni),t1:END+1,x:540,y:760,w:460,cls:'noshadow',z:50,enter:'zoom',din:.45,sfx:'whoosh',sfxv:.4,float:0,
  html:`<div style="background:#F7F1E8;border:4px solid ${C.th};border-radius:30px;padding:40px 44px;box-shadow:0 24px 50px rgba(39,39,42,.16)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(tAni)+.25,END+1,tFol,{y:1110,w:600,col:C.tc,label:'SRS Dwell ला Follow करा →'});
A({t0:L(tAni)+.35,t1:END+1,x:485,y:1355,w:740,cls:'chipw',z:50,enter:'fade',din:.4,float:0,
  html:`<div style="display:inline-block;background:#F7F1E8;border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${C.txt}">MCS Act 1960 कलम 154B-29 · MCS Rules 2026 (Form Y-6)<br>MLR Code 1966 कलम 176 · फक्त सहकारी गृहनिर्माण संस्था<br>माहितीसाठी, कायदेशीर सल्ला नाही</div>`});

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={stamp:3,impact:3,thud:2,click:2,ticks:2,alert:2,clock:2,paper:2};const k=[];
 for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
