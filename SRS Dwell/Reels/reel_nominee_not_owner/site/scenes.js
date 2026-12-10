// Nominee ≠ owner (9 Dec 2026). Look = our house look (user note 9 Dec: "apale agodarche background"): white page + dot grid like PMC / DA vs PAAA,
// white cards with champagne border; red #DC2626 = nominee / warning, navy #1E3A8A = owner / law / heirs. Transition = whip-pan (PMC), no lane sweep.
// Every element enters at its spoken word minus 0.12 s (L). Times = voice seconds from cue_words.json (word in the comment).
// Calm motion: soft fade-rise, no punch / shake / float, no ambient layer, no progress bar.
const C={bg:'#FFFFFF',card:'#1E3A8A',co:'#DC2626',coD:'#B91C1C',mi:'#1E3A8A',miD:'#172554',ink:'#27272A',pp:'#FFFFFF',gr:'#475569',wh:'#FFFFFF',th:'#A8977F',sl:'#475569'};
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
{const st=document.createElement('style');st.textContent=`
#root{background:linear-gradient(180deg,#FFFFFF 0%,#FAFBFD 60%,#F3F5FA 100%)!important;color:#27272A}
#grid{display:block!important;position:absolute;inset:-120px;opacity:.6!important;background-image:radial-gradient(rgba(39,39,42,.10) 2px,transparent 2.5px)!important;background-size:45px 45px!important;-webkit-mask-image:none!important}
#spot,#tint,#vig{display:none!important}#grain{opacity:.02!important}
.cd{background:#fff;border:3px solid ${C.th};border-radius:26px;box-shadow:0 22px 44px rgba(39,39,42,.14),0 3px 10px rgba(39,39,42,.06);color:${C.ink};text-align:center}
.cd.co{border-color:${C.co}}.cd.mi{border-color:${C.mi}}
.doc{background:#fff;color:${C.ink};border-radius:18px;border:2px solid #E2E8F0;box-shadow:0 22px 44px rgba(39,39,42,.14);text-align:left}
.pl{display:inline-block;border-radius:999px;padding:16px 34px 12px;font:800 40px/1.2 P;white-space:nowrap;box-shadow:0 12px 26px rgba(39,39,42,.16)}
.pl.c{background:${C.co};color:#fff}.pl.m{background:${C.mi};color:#fff}.pl.w{background:#fff;color:${C.ink};border:3px solid ${C.th}}
.pl.o{background:#fff;color:${C.mi};border:4px solid ${C.mi}}
.pl.g{background:#fff;color:${C.sl};border:3px dashed #94A3B8;box-shadow:none}
.hd{font:900 58px/1.5 P;color:${C.ink};text-align:center}
.nb{display:inline-flex;width:84px;height:84px;border-radius:50%;background:${C.mi};color:#fff;font:900 52px/1 P;align-items:center;justify-content:center;vertical-align:middle;margin-right:18px}
.tk{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font:900 64px/1 P;background:#fff;color:${C.ink};border:3px solid #CBD5E1;box-shadow:0 12px 26px rgba(39,39,42,.16)}
.src{display:inline-block;font:600 26px/1.4 P;color:${C.sl}}
.rv{display:inline-block}
`;document.head.appendChild(st)}
const BAD=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.coD}" stroke="#fff" stroke-width="7"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const BLD=(c,w,hi)=>`<svg viewBox="0 0 100 120" width="${w}"><rect x="18" y="14" width="64" height="104" rx="5" fill="${c}"/>${[0,1,2,3].map(r=>[0,1,2].map(k=>`<rect x="${27+k*17}" y="${24+r*20}" width="12" height="12" rx="2" fill="${hi&&r===1&&k===1?C.co:'rgba(255,255,255,.8)'}"/>`).join('')).join('')}<rect x="42" y="100" width="16" height="18" fill="rgba(255,255,255,.9)"/></svg>`;
const AV=(c,d,label,fs=44)=>`<div style="text-align:center"><div style="width:${d}px;height:${d}px;border-radius:50%;background:#F1F5F9;border:4px solid ${c};margin:0 auto;display:flex;align-items:flex-end;justify-content:center;overflow:hidden">${IC.person(c,Math.round(d*.62))}</div><div style="font:800 ${fs}px/1.4 P;color:${C.ink};margin-top:8px">${label}</div></div>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=88.9;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
// reveal children with data-t (absolute time) inside one card
const REV=(t,lt,o)=>{if(!o.rv)o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.35));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px)`}};
// X = base item; t0 is the VOICE time of the word (L applied here)
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.4,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||640,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45},o));
const BADGE=(t0,t1,x,y,w=96,o={})=>X(t0,t1,x,y,w,BAD,Object.assign({enter:'zoom',din:.3,z:60,fn:null,allowOver:1,sfx:'click',sfxv:.3},o));
const NODE=(t0,t1,x,y,c,label,o={})=>X(t0,t1,x,y,o.w||240,AV(c,o.d||120,label,o.fs||44),o);
const grey=tg=>(t,lt,o)=>{const s=soft(36)(t,lt,o);if(t>=tg){const p=E.out(clamp((t-tg)/.5));s.filter=`grayscale(${p}) brightness(${1-.4*p})`;s.o=1-.3*p}return s};
const LINE=(t0,t1,d,col,o={})=>ARROW(Object.assign({t0:L(t0),t1,d,color:col,sw:7,head:false,drawT:.7,sfx:'',z:20,exit:'fade',dout:.25},o));
const HEAD=(tN,tT,t1,n,title)=>X(tN,t1,540,440,1000,`<div class="hd"><span class="nb">${n}</span><span class="rv" data-t="${L(tT)}">${title}</span></div>`,{dy:-30,z:44,sfx:'pop',sfxv:.25});
// lanes: coral left / mint right tint behind the duel scenes
const LANES=()=>0;  // user 9 Dec: no split background
// transition: the lane divider sweeps across (coral|mint light bar), one soft swoosh
const WH=[];const DIV=t=>{WH.push(t);sfx(t-.22,'swoosh',.45)};  // whip-pan like the PMC reel (user 9 Dec: lane sweep नको)
HOOKS.push(t=>{let dx=0,bl=0;for(const w of WH){const d=t-w;if(d>-.25&&d<0){const q=E.inout((d+.25)/.25);dx=-700*q;bl=26*q}else if(d>=0&&d<.25){const q=1-E.out(d/.25);dx=700*q;bl=26*q}}
  const st=document.getElementById('stage');st.style.transform=dx?`translateX(${dx}px)`:'';st.style.filter=bl>.3?`blur(${bl}px)`:''});

// logo (white chip, top-left) + footer next to the logo row, whole reel until the outro
const tOut=L(83.1);
A({parent:hud(),t0:-.5,t1:tOut,x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid #e6e8ee;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(47,72,88,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:tOut,x:640,y:300,w:560,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.sl};text-align:left">* महाराष्ट्र सहकारी संस्था कायदा कलम 154B-13<br>ही माहिती आहे, कायदेशीर सल्ला नाही</div>`});

// ================= 0 · HOOK 0 - 14.32 =================
{const t1=L(5.96);
 // frame 1: ₹1 कोटी flat (एक कोटीचा फ्लॅट 0.0)
 A({t0:-.5,t1,x:540,y:640,w:660,cls:'noshadow',z:40,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,
   html:`<div class="cd" style="display:flex;align-items:center;justify-content:center;gap:30px;padding:34px 40px">${BLD(C.mi,150,1)}<div style="text-align:left"><div style="font:900 110px/1.05 P;color:${C.ink}">₹1 कोटी</div><div style="font:800 52px/1.4 P;color:${C.mi}">फ्लॅट</div></div></div>`});
 // सोसायटीच्या कागदावर 1.5 · नॉमिनी 2.5 · तुम्ही 3.0
 X(1.5,t1,540,1080,600,`<div class="doc" style="padding:26px 34px 30px">
   <div style="font:800 40px/1.35 P;color:${C.card};border-bottom:3px solid #E2E8F0;padding-bottom:10px">सोसायटीचा कागद</div>
   <div style="height:18px;background:#E5E7EB;border-radius:9px;margin-top:22px;width:80%"></div>
   <div style="height:18px;background:#E5E7EB;border-radius:9px;margin-top:16px;width:58%"></div>
   <div style="display:flex;align-items:center;gap:22px;margin-top:28px;border-top:3px dashed #CBD5E1;padding-top:20px">
    <span class="rv" data-t="${L(2.5)}" style="font:700 46px/1.3 P;color:${C.sl}">नॉमिनी :</span>
    <span class="rv" data-t="${L(3.0)}" style="font:900 56px/1.2 P;color:#fff;background:${C.co};border-radius:12px;padding:6px 24px 2px;box-shadow:0 8px 18px rgba(220,38,38,.35)">तुम्ही</span></div></div>`,{sfx:'paper',sfxv:.2});
 // म्हणजे फ्लॅट तुमचा? 4.12
 P(4.12,t1,540,1365,'फ्लॅट तुमचा?','w',{st:'font-size:50px',w:600});
 // नाही! 5.1 (one soft sound)
 X(5.1,t1,570,1165,400,`<span style="display:inline-block;border:10px solid ${C.co};color:${C.co};background:#fff;border-radius:22px;box-shadow:0 14px 30px rgba(220,38,38,.25);padding:10px 40px 2px;font:900 104px/1.15 P">नाही!</span>`,{enter:'zoom',din:.3,fn:null,rot:-8,z:55,allowOver:1,sfx:'stamp',sfxv:.3});
}
{const t1=L(14.32);
 LANES(L(5.96),t1);
 // सुप्रीम कोर्ट सांगतं 5.96
 P(5.96,t1,540,470,'Supreme Court','o',{dy:-30});
 // नॉमिनी 6.92 | पूर्ण मालक 8.2 | नाही 8.88 (≠)
 X(6.92,t1,300,700,340,`<div class="cd co" style="padding:26px 20px 18px">${AV(C.co,120,'नॉमिनी',52)}</div>`,{dx:-40,dy:0});
 X(8.2,t1,770,700,340,`<div class="cd mi" style="padding:26px 20px 18px">${AV(C.mi,120,'पूर्ण मालक',52)}</div>`,{dx:40,dy:0});
 X(8.88,t1,540,700,104,`<span class="tk" style="width:104px;height:104px;font-size:70px;background:${C.co};color:#fff">≠</span>`,{enter:'zoom',din:.3,fn:null,z:50,sfx:'pop',sfxv:.3});
 // मग नॉमिनी असण्याचा अर्थ काय? 9.68
 X(9.68,t1,540,990,600,`<div class="hd" style="font-size:58px">नॉमिनी असण्याचा<br>अर्थ काय?</div>`);
 // तीन गोष्टी 11.18 / 11.5 / 11.82 · तिसरी 12.54 · तुमच्या घरात 12.96
 [380,540,700].forEach((x,i)=>X(11.18+i*.32,t1,x,1225,124,`<span class="tk" style="width:120px;height:120px">${i+1}</span>`,{enter:'zoom',din:.3,fn:null,sfx:'pop',sfxv:.22}));
 X(12.54,t1,700,1225,150,`<span style="display:inline-block;width:140px;height:140px;border-radius:50%;border:7px solid ${C.co};box-shadow:0 0 30px ${C.co}"></span>`,{enter:'zoom',din:.3,fn:null,z:41,allowOver:1});
 X(12.96,t1,700,1355,300,`<div style="font:800 42px/1.4 P;color:${C.co}">तुमच्या घरात</div>`,{dy:20});
}

// ================= 1 · पहिली गोष्ट 14.32 - 26.04 : society makes the nominee a provisional member =================
DIV(14.32);
{const t1=L(26.04);
 HEAD(14.32,15.14,t1,'1','सोसायटी काय करते?');
 // सदस्य 16.16 · गेल्यावर 16.9 (turns grey)
 X(16.16,t1,300,640,280,AV(C.sl,120,'सदस्य',46),{fn:grey(L(16.9))});
 // सोसायटी 17.42 (register) · सदस्य करते 19.18 (row fills)
 X(17.42,t1,720,640,360,`<div class="doc" style="padding:22px 26px 26px">
   <div style="display:flex;align-items:center;gap:14px;font:800 40px/1.35 P;color:${C.card};border-bottom:3px solid #E2E8F0;padding-bottom:10px">${BLD(C.card,40)}सोसायटी</div>
   <div style="height:16px;background:#E5E7EB;border-radius:8px;margin-top:20px;width:76%"></div>
   <div class="rv" data-t="${L(19.18)}" style="display:flex;align-items:center;gap:12px;margin-top:20px;font:700 36px/1.3 P;color:#475569">सदस्य : <span style="color:#fff;background:${C.co};border-radius:10px;padding:4px 16px 0;font-weight:900">नॉमिनी</span></div></div>`,{sfx:'paper',sfxv:.18});
 // नॉमिनीला 18.04 → सदस्य करते 18.7 (arrow into the register)
 NODE(18.04,t1,300,940,C.co,'नॉमिनी');
 ARROW({t0:L(18.7),t1,d:'M420 930 Q 600 930 640 790',color:C.co,sw:9,drawT:.6,sfx:'',z:20,exit:'fade',dout:.25});
 // महाराष्ट्राच्या कायद्यात 19.82 · प्रोव्हिजनल मेंबर 21.42 · तात्पुरता सदस्य 23.16 · खरे वारस ठरेपर्यंतच 24.32 → 26.0
 const tb0=L(24.32),tb1=25.9;
 X(19.82,t1,540,1245,620,`<div class="cd" style="padding:16px 28px 20px">
   <div style="font:800 42px/1.4 P">महाराष्ट्राचा कायदा</div>
   <div class="src" style="color:${C.mi}">MCS Act 1960 · कलम 154B-13</div>
   <div class="rv" data-t="${L(21.42)}" style="display:block;font:900 52px/1.2 P;color:${C.co};margin-top:10px">Provisional Member</div>
   <div class="rv" data-t="${L(23.16)}" style="display:block;font:800 44px/1.4 P">= तात्पुरता सदस्य</div>
   <div class="rv" data-t="${tb0}" style="display:block;margin-top:8px"><div style="font:700 34px/1.4 P;color:${C.mi}">खरे वारस ठरेपर्यंतच</div>
    <div style="height:16px;margin-top:8px;background:#E2E8F0;border-radius:8px;overflow:hidden"><div class="bar" style="height:100%;width:0;background:${C.mi};border-radius:8px"></div></div></div></div>`,
   {dy:40,draw:(t,lt,o)=>{REV(t,lt,o);o.el.querySelector('.bar').style.width=(100*E.inout(clamp((t-tb0)/(tb1-tb0))))+'%'}});
}

// ================= Loop 1 · 26.04 - 29.08 : who decides the real heirs? =================
DIV(26.04);
{const t1=L(29.08);
 X(26.62,t1,540,800,640,`<div class="hd" style="font-size:74px">खरे वारस<br>कोण ठरवतं?</div>`);
 X(27.96,t1,540,1120,420,`<div class="cd" style="display:flex;align-items:center;justify-content:center;gap:20px;padding:22px 30px">${BLD(C.mi,80)}<span style="font:800 54px/1.3 P">सोसायटी</span></div>`,{dy:30});
 BADGE(28.68,t1,735,1050,100);
}

// ================= 2 · दुसरी गोष्ट 29.08 - 51.06 : will / succession law; SC 2016 and Dec 2023 =================
DIV(29.08);
{const t1=L(34.9);
 HEAD(29.08,30.0,t1,'2','मालकी ठरते');
 // मृत्युपत्राने 30.94 · म्हणजे विलने 32.26
 X(30.94,t1,300,880,340,`<div class="doc" style="padding:26px 24px 30px;text-align:center">
   <svg viewBox="0 0 100 60" width="120"><rect x="8" y="6" width="84" height="48" rx="6" fill="#EEF2F7"/><path d="M20 22h60M20 34h44M20 46h30" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></svg>
   <div style="font:800 46px/1.45 P;color:${C.ink};margin-top:8px">मृत्युपत्र</div>
   <div class="rv" data-t="${L(32.26)}" style="font:900 64px/1.25 P;color:${C.miD}">= Will</div></div>`,{sfx:'paper',sfxv:.18});
 // विल नसेल, तर 33.16 · वारसा कायद्याने 34.16
 X(33.16,t1,690,880,330,`<div class="cd mi" style="padding:28px 18px 30px">
   <div style="font:800 42px/1.45 P">Will नसेल, तर</div>
   <div style="font:900 56px/1.1 P;color:${C.mi};margin:6px 0 10px">↓</div>
   <div class="rv" data-t="${L(34.16)}"><span class="pl m" style="font-size:40px;padding:14px 26px 10px">वारसा कायदा</span></div></div>`);
}
{const t1=L(43.68);
 LANES(L(34.9),L(51.06));
 // सुप्रीम कोर्टाने 34.9 · 2016 35.9 · सांगितलं 36.96 (case line)
 X(34.9,t1,540,450,800,`<span class="pl o" style="font-size:42px">Supreme Court · <span class="rv" data-t="${L(35.9)}" style="color:${C.mi}">2016</span></span>`,{dy:-30,z:45});
 X(36.96,t1,540,535,860,`<span class="src">Indrani Wahi v. Registrar · 10 Mar 2016</span>`,{dy:10});
 // नॉमिनीला 37.52 · केलेलं ट्रान्सफर 38.7 · फक्त सोसायटीपुरतं 39.2 (box draws around the society lane)
 NODE(37.52,t1,300,880,C.co,'नॉमिनी');
 P(38.7,t1,300,725,'Transfer','c',{w:300,st:'font-size:36px;padding:12px 28px 8px'});
 A({t0:L(39.2),t1,x:540,y:960,w:1080,cls:'noshadow',z:15,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,
   html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><rect x="125" y="660" width="350" height="420" rx="26" fill="rgba(220,38,38,.05)" stroke="${C.co}" stroke-width="5" stroke-dasharray="1600" stroke-dashoffset="1600"/></svg>`,
   draw:(t,lt,o)=>{o.el.querySelector('rect').setAttribute('stroke-dashoffset',1600*(1-E.inout(clamp(lt/1.1))))}});
 X(39.2,t1,300,1035,340,`<div style="font:800 34px/1.4 P;color:${C.co}">फक्त सोसायटीपुरतं</div>`,{dy:16});
 // वारसांमधल्या मालकीच्या प्रश्नाशी 40.58
 X(40.58,t1,675,870,320,`<div class="cd mi" style="padding:24px 16px 24px">
   <div style="display:flex;justify-content:center;align-items:flex-end;gap:4px">${IC.person(C.mi,52)}${IC.person(C.mi,64)}${IC.person(C.mi,52)}</div>
   <div style="font:800 40px/1.45 P;margin-top:10px">वारसांमधली<br>मालकी</div></div>`,{dx:40,dy:0});
 // त्याचा संबंध नाही 42.8 (divider line between the lanes + pill)
 LINE(42.8,t1,'M502 650 L502 1090','#94A3B8',{sw:6,drawT:.5});
 P(42.8,t1,540,1200,'संबंध नाही','w',{st:`font-size:46px;color:${C.coD}`});
}
{const t1=L(51.06);
 // डिसेंबर 2023 44.04 · case line 44.54 · शेअर्सच्या केसमध्ये 45.72 · पुन्हा तेच 47.0
 X(44.04,t1,540,450,800,`<span class="pl o" style="font-size:42px">Supreme Court · <span style="color:${C.mi}">Dec 2023</span></span>`,{dy:-30,z:45});
 X(44.54,t1,540,535,860,`<span class="src">Shakti Yezdani v. Salgaonkar · 14 Dec 2023</span>`,{dy:10});
 P(45.72,t1,540,640,'शेअर्सची केस','g',{st:'font-size:38px'});
 P(47.0,t1,540,760,'पुन्हा तेच','m',{st:'font-size:40px'});
 // नॉमिनेशन 47.72 | वारसा कायदा 48.66 · बाजूला करत नाही 49.64 (nomination nudges, the law does not move)
 const tp=L(49.64);
 X(47.72,t1,300,960,340,`<div class="cd co" style="padding:30px 16px 26px;font:900 50px/1.4 P">नॉमिनेशन</div>`,{dx:-40,dy:0,
   fn:(t,lt,o)=>{const s=soft(0,-40)(t,lt,o);s.dx+=KF(t,[[tp,0],[tp+.35,34],[tp+.5,34],[tp+.95,0]]);return s}});
 X(48.66,t1,690,960,330,`<div class="cd mi" style="padding:30px 16px 26px;font:900 50px/1.4 P;color:${C.mi}">वारसा कायदा</div>`,{dx:40,dy:0});
 P(49.64,t1,540,1185,'बाजूला करत नाही','w',{st:`font-size:46px`});
}

// ================= Loop 2 · 51.06 - 53.98 : the real shock, at home =================
DIV(51.06);
{const t1=L(53.98);
 X(51.42,t1,540,640,800,`<div class="hd" style="font-size:80px">आता खरा <span style="color:${C.co}">धक्का</span></div>`);
 A({t0:L(52.64),t1,x:540,y:1010,w:400,cls:'noshadow',z:30,enter:'fade',din:.01,exit:'fade',dout:.25,float:0,
   html:`<svg viewBox="0 0 200 180" width="400"><path d="M14 88 L100 14 L186 88 M36 72 V172 H164 V72 M84 172 V122 H116 V172" fill="none" stroke="${C.mi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1200" stroke-dashoffset="1200"/></svg>`,
   draw:(t,lt,o)=>{o.el.querySelector('path').setAttribute('stroke-dashoffset',1200*(1-E.inout(clamp(lt/1.2))))}});
 X(52.64,t1,540,1300,600,`<div style="font:800 46px/1.45 P;color:${C.ink}">तुमच्या घरात कसं दिसतं?</div>`,{dy:24});
}

// ================= 3 · तिसरी गोष्ट 53.98 - 71.6 : father → son nominee, no will; mother + sister also heirs =================
DIV(53.98);
{const t1=L(66.32);
 LANES(L(53.98),t1);
 HEAD(53.98,53.98,L(71.6),'3','तिसरी गोष्ट');
 // वडिलांनी 54.88 · (वडील गेले 59.0 → grey)
 NODE(54.88,t1,540,640,C.sl,'वडील',{fn:grey(L(59.0))});
 // सोसायटीत 55.56 · नॉमिनी दिलं 56.88 · नाव मुलाचं आलं 60.36
 X(55.56,t1,820,640,280,`<div class="doc" style="padding:18px 18px 20px">
   <div style="display:flex;align-items:center;gap:10px;font:800 34px/1.35 P;color:${C.card};border-bottom:3px solid #E2E8F0;padding-bottom:8px">${BLD(C.card,32)}सोसायटी</div>
   <div class="rv" data-t="${L(56.88)}" style="display:block;font:700 28px/1.4 P;color:#475569;margin-top:12px">Nominee : <b style="color:${C.coD}">मुलगा</b></div>
   <div class="rv" data-t="${L(60.36)}" style="display:block;font:800 28px/1.4 P;color:#fff;background:${C.co};border-radius:10px;padding:6px 10px 2px;margin-top:10px">सदस्य : मुलगा</div></div>`,{sfx:'paper',sfxv:.18});
 // मुलाचं 56.2 (son, coral lane) · नॉमिनी 56.88 tag
 LINE(56.2,t1,'M500 740 L345 870',C.co,{sw:6});
 NODE(56.2,t1,300,960,C.co,'मुलगा');
 P(56.88,t1,300,1095,'Nominee','c',{w:260,st:'font-size:30px;padding:10px 22px 6px'});
 // विल केलं नाही 57.56 / 58.22
 X(57.56,t1,260,640,220,`<div class="doc" style="padding:18px 14px 16px;text-align:center"><svg viewBox="0 0 100 60" width="80"><rect x="8" y="6" width="84" height="48" rx="6" fill="#EEF2F7"/><path d="M20 22h60M20 34h44M20 46h30" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></svg><div style="font:900 44px/1.35 P;color:${C.ink}">विल</div></div>`);
 BADGE(58.22,t1,350,570,84);
 // पण कायद्याने 61.16 · आई 61.84 · बहिणीचाही 62.54 (mint lane)
 P(61.16,t1,680,830,'कायद्याने','m',{w:300,st:'font-size:36px;padding:12px 26px 8px'});
 NODE(61.84,t1,590,960,C.mi,'आई',{w:170,d:100,fs:40});
 NODE(62.54,t1,770,960,C.mi,'बहीण',{w:170,d:100,fs:40});
 // त्या फ्लॅटमध्ये 63.42 · हक्क आहे 63.96
 X(63.42,t1,540,1250,160,BLD(C.mi,150,1),{dy:30});
 LINE(63.42,t1,'M330 1125 L470 1215',C.co,{sw:6});
 LINE(63.42,t1,'M590 1045 L555 1175',C.mi,{sw:6});
 LINE(63.42,t1,'M770 1045 L610 1195',C.mi,{sw:6});
 P(63.96,L(64.52),540,1405,'हक्क','m',{w:300,st:'font-size:42px'});
 // मुलगा एकटा मालक नाही 64.52 / 65.88
 P(64.52,t1,520,1405,'मुलगा एकटा मालक','w',{w:480,st:'font-size:42px'});
 BADGE(65.88,t1,790,1400,84);
}
{const t1=L(71.6);
 // म्हणून फक्त नॉमिनी 66.9 · पुरेसा नाही 67.92
 X(66.9,t1,540,640,480,`<div class="cd co" style="padding:24px 20px 22px"><div style="font:900 56px/1.4 P">फक्त नॉमिनी</div><div class="rv" data-t="${L(67.92)}" style="font:800 46px/1.45 P;color:${C.co}">पुरेसा नाही</div></div>`);
 // फ्लॅट कोणाला 68.84 · हे विलमध्ये 70.04 (pen writes) · स्पष्ट लिहा 70.66
 const tw=L(70.04);
 X(68.84,t1,540,1090,600,`<div class="doc" style="padding:28px 36px 30px">
   <div style="font:900 52px/1.35 P;color:${C.card};border-bottom:3px solid #E2E8F0;padding-bottom:10px">विल</div>
   <div style="font:800 46px/1.45 P;color:${C.ink};margin-top:16px">फ्लॅट कोणाला?</div>
   <svg viewBox="0 0 520 120" width="100%" style="display:block;margin-top:8px"><path class="w1" d="M6 30 C60 10 110 46 170 26 S280 12 340 30 S440 40 500 22" fill="none" stroke="${C.miD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="700"/><path class="w2" d="M6 88 C70 70 120 104 190 84 S300 72 360 90" fill="none" stroke="${C.miD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="500" stroke-dashoffset="500"/></svg>
   <div class="rv" data-t="${L(70.66)}" style="text-align:center;margin-top:14px"><span style="display:inline-block;border:7px solid ${C.miD};color:${C.miD};border-radius:16px;padding:8px 26px 2px;font:900 50px/1.25 P;transform:rotate(-4deg)">स्पष्ट लिहा ✓</span></div></div>`,
   {sfx:'paper',sfxv:.2,draw:(t,lt,o)=>{REV(t,lt,o);const p1=E.inout(clamp((t-tw)/.7)),p2=E.inout(clamp((t-tw-.6)/.6));o.el.querySelector('.w1').setAttribute('stroke-dashoffset',700*(1-p1));o.el.querySelector('.w2').setAttribute('stroke-dashoffset',500*(1-p2))}});
 sfx(tw,'pen',.3);
}

// ================= CTA · 71.6 - 83.1 : vote 1 / 2 / 3, comment, share =================
DIV(71.6);
{const t1=L(79.76);
 X(71.6,t1,540,470,900,`<div class="hd" style="font-size:56px">तुमच्या घरात काय आहे?</div>`,{dy:-30});
 const OPT=(t0,y,n,txt,col)=>X(t0,t1,540,y,640,`<div class="cd" style="display:flex;align-items:center;gap:26px;padding:20px 28px;text-align:left;border-color:${col}"><span class="tk" style="width:90px;height:90px;font-size:52px;background:${col};color:#fff;border:0">${n}</span><span style="font:800 46px/1.4 P">${txt}</span></div>`,{dx:-40,dy:0,sfx:'pop',sfxv:.22});
 OPT(72.7,640,'1',`नॉमिनी + विल`,C.mi);
 OPT(74.96,800,'2','फक्त नॉमिनी',C.co);
 OPT(76.54,960,'3','काहीच नाही',C.sl);
}
// फक्त नंबर कमेंट करा 77.82 (types on नंबर 78.3, posts on करा 79.34); stays through the share line (engagement card in the last 10 s)
COMMENT_BOX(L(77.82),L(83.1),78.3,79.34,'2',{x:490,w:740,y:1290,col:C.coD});
{const t1=L(83.1);
 // आई-वडिलांच्या नावावर फ्लॅट 79.76 · मित्राला 81.64 · पाठवा
 X(79.76,t1,540,560,150,`<svg viewBox="0 0 100 100" width="140"><g fill="${C.mi}"><circle cx="76" cy="20" r="15"/><circle cx="24" cy="50" r="15"/><circle cx="76" cy="80" r="15"/></g><path d="M64 27L36 43M36 57l28 16" stroke="${C.mi}" stroke-width="8"/></svg>`);
 X(79.76,t1,540,770,700,`<div class="hd" style="font-size:52px">आई-वडिलांच्या नावावर<br>फ्लॅट असलेल्या</div>`);
 P(81.64,t1,540,950,'मित्राला पाठवा','c',{st:'font-size:52px;padding:20px 42px 14px',sfx:'pop',sfxv:.3});
}

// ================= Outro · 83.1 - END : logo + Follow + sources =================
A({t0:L(83.36),t1:END+1,x:540,y:760,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.4)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(83.36,END+1,540,1050,600,`<div style="font:800 42px/1.45 P;color:${C.ink}">अशाच real estate माहितीसाठी</div>`,{dy:20});
FOLLOW_FLIP(L(85.14),END+1,86.66,{y:1180,w:560,fs:34,col:C.coD});
X(85.6,END+1,540,1395,600,`<div style="font:600 22px/1.5 P;color:${C.sl}">Supreme Court: Indrani Wahi (10 Mar 2016) · Shakti Yezdani (14 Dec 2023, shares case) · MCS Act 1960 कलम 154B-13 · 9 Dec 2026 पर्यंत · ही माहिती आहे, कायदेशीर सल्ला नाही</div>`,{dy:10});
}
