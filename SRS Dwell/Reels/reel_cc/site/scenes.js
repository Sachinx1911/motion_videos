// CC (Commencement Certificate) म्हणजे काय? part 1 (10 Dec 2026). Look "Gate pass" (look.md, storyboard approved):
// morning sky + green corrugated site hoarding, flat illustration, code-drawn. Yellow = the CC paper (gate pass), green = site / allowed,
// coral = अनधिकृत / दंड / खोटा, orange ONLY for marking (permission line, date/floors box). Transition: hoarding panels slide shut and open.
// Every element at its spoken word minus 0.12 s (L). Times from Q() (site/cues.js).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const C={sky:'#DCEFFB',sky2:'#F4FAFF',gr:'#E9D6B0',gr2:'#DCC69C',h:'#1F7A5A',hD:'#145A42',y:'#FFC93C',yD:'#C99A1E',n:'#15264A',nL:'#4A5B78',r:'#FF5A48',o:'#FF8A1F',ok:'#2D9C5A',skin:'#C98E5E',win:'#BFD9EE',blue:'#2F6FB3'};
{const st=document.createElement('style');st.textContent=`
#root{background:${C.sky}!important;color:${C.n}}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.04!important}
.cd{background:#fff;border:5px solid ${C.n};border-radius:28px;box-shadow:10px 12px 0 rgba(21,38,74,.14);color:${C.n};text-align:center}
.pl{display:inline-block;border-radius:999px;padding:16px 36px 12px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 10px 0 rgba(21,38,74,.14)}
.pl.n{background:${C.n};color:#fff}.pl.y{background:${C.y};color:${C.n}}.pl.r{background:${C.r};color:#fff}.pl.g{background:${C.ok};color:#fff}.pl.w{background:#fff;color:${C.n};border:4px solid ${C.n}}.pl.o{background:${C.o};color:#fff}
.hd{font:800 58px/1.4 P;color:${C.n};text-align:center}
.rv{display:inline-block}
`;document.head.appendChild(st)}

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const END=89.4;window.END=END;
const hud=()=>document.getElementById('hud');BOKEH_ON=()=>0;
const soft=(dy=36,dx=0)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy,dx:(1-E.out(clamp(lt/(o.din||.4))))*dx});
const REV=(t,lt,o)=>{
  if(!o.rv){o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t])}
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*14}px) scale(${.9+.1*E.back(p)})`}};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'fade',din:.5,exit:'fade',dout:.25,float:0,z:40,fn:soft(o.dy===undefined?36:o.dy,o.dx||0),draw:REV},o));
const P=(t0,t1,x,y,txt,k='w',o={})=>X(t0,t1,x,y,o.w||1000,`<span class="pl ${k}" style="${o.st||''}">${txt}</span>`,Object.assign({z:45,sfx:'pop',sfxv:.3,enter:'pop',din:.4,fn:null},o));
const SV=(vb,w,inner)=>`<svg viewBox="${vb}" width="100%" style="overflow:visible">${inner}</svg>`;
const T=(ph,after=-1)=>Q(ph,after);

// ---------- drawings ----------
const BUILDER=(hand='')=>SV('-120 -80 320 400',0,`<rect x="-55" y="40" width="110" height="170" rx="30" fill="${C.blue}"/><rect x="-55" y="70" width="110" height="26" fill="${C.y}"/><circle r="46" fill="${C.skin}"/><path d="M-56 -8 a56 52 0 0 1 112 0 z" fill="${C.y}" stroke="${C.yD}" stroke-width="4"/><rect x="-66" y="-10" width="132" height="12" rx="6" fill="${C.y}"/><rect x="-45" y="210" width="34" height="96" fill="${C.n}"/><rect x="11" y="210" width="34" height="96" fill="${C.n}"/><path d="M50 90 q50 10 70 -10" stroke="${C.blue}" stroke-width="26" stroke-linecap="round" fill="none"/>${hand}`);
const SLOT=`<g transform="translate(150,40) rotate(-8)"><rect x="-55" y="-75" width="110" height="140" rx="8" fill="rgba(255,255,255,.6)" stroke="${C.n}" stroke-width="5" stroke-dasharray="14 10"/><text y="22" font-size="64" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">?</text></g>`;
const CCDOC=(stamp='')=>SV('-180 -230 360 460',0,`<g transform="rotate(-4)"><rect x="-170" y="-220" width="340" height="440" rx="14" fill="#fff" stroke="${C.n}" stroke-width="6"/><rect x="-170" y="-220" width="340" height="100" rx="14" fill="${C.y}"/><rect x="-170" y="-140" width="340" height="20" fill="${C.y}"/><text y="-150" font-size="70" font-weight="900" fill="${C.n}" text-anchor="middle" font-family="P">CC</text><text y="-84" font-size="18" font-weight="700" fill="${C.n}" text-anchor="middle" font-family="P">COMMENCEMENT CERTIFICATE</text>${[-30,10,50,90].map(v=>`<rect x="-130" y="${v}" width="260" height="12" rx="6" fill="#C9D3E0"/>`).join('')}<rect x="-130" y="130" width="150" height="12" rx="6" fill="#C9D3E0"/>${stamp}</g>`);
const OKSTAMP=`<g class="st" transform="translate(92,150) rotate(-14)"><circle r="56" fill="rgba(255,255,255,.7)" stroke="${C.ok}" stroke-width="9"/><text y="10" font-size="28" font-weight="900" fill="${C.ok}" text-anchor="middle" font-family="P">मंजूर</text></g>`;
const BLDG=(fl,o={})=>{const w=o.w||340,dash=o.dash?'stroke-dasharray="18 12"':'';let s=`<rect x="${-w/2}" y="${-fl*90-40}" width="${w}" height="${fl*90+40}" fill="${o.fill||'#F4F7FB'}" stroke="${C.n}" stroke-width="6" ${dash}/>`;
  for(let i=0;i<fl;i++)for(let j=0;j<3;j++)s+=`<rect class="w${i}" x="${-w/2+40+j*95}" y="${-90*(i+1)}" width="70" height="56" fill="${(o.lit||[]).includes(i*3+j)?C.y:C.win}" stroke="${C.n}" stroke-width="4" ${dash}/>`;
  return SV(`${-w/2-10} ${-fl*90-50} ${w+20} ${fl*90+60}`,0,s)};
const PERSON=(c)=>SV('-60 -45 120 245',0,`<circle r="38" fill="${C.skin}"/><path d="M-38 -6 a38 36 0 0 1 76 0 q-38 -14 -76 0z" fill="#2b2b2b"/><rect x="-52" y="44" width="104" height="150" rx="36" fill="${c}"/>`);
const BRICK=SV('-52 -30 104 60',0,`<rect x="-48" y="-26" width="96" height="52" rx="6" fill="#C8553D" stroke="#8F3A28" stroke-width="5"/><path d="M-48 0 h96 M-10 -26 v26 M20 0 v26" stroke="#8F3A28" stroke-width="3"/>`);
const STAMPT=(t,c=C.r,fs=80)=>`<div class="stampbox" style="color:${c};font-size:${fs}px;background:rgba(255,255,255,.75)">${t}</div>`;
const TICK=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.ok}" stroke="#fff" stroke-width="6"/><path d="M28 52 L44 67 L73 36" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS=`<svg viewBox="0 0 100 100" width="100%"><circle cx="50" cy="50" r="46" fill="${C.r}" stroke="#fff" stroke-width="6"/><path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></svg>`;
const ENGR=SV('-100 -130 200 300',0,`<circle cy="-62" r="54" fill="${C.skin}"/><path d="M-62 -76 a62 58 0 0 1 124 0 h12 v12 h-148 v-12z" fill="#fff" stroke="${C.n}" stroke-width="5"/><rect x="-80" y="0" width="160" height="160" rx="62" fill="${C.h}"/><g transform="translate(40,30) rotate(8)"><rect width="76" height="96" rx="8" fill="#fff" stroke="${C.n}" stroke-width="5"/><path d="M14 22h48M14 38h48" stroke="#bbb" stroke-width="6"/><path d="M24 66 l12 12 l26 -30" stroke="${C.ok}" stroke-width="9" fill="none"/></g>`);
const CRANE=(o=1)=>SV('-120 -560 560 580',0,`<g opacity="${o}" stroke="${C.n}" stroke-width="12" fill="none"><path d="M0 0 v-520"/><path d="M-20 0 v-520 M20 0 v-520" stroke-width="5"/><g class="jib"><path d="M-80 -500 h480 M0 -520 l-80 20 M0 -520 l400 20 M330 -500 v150"/><rect x="310" y="-350" width="40" height="34" fill="${C.n}"/></g></g>`);
const sec=(t0,t1,txt)=>A({parent:hud(),t0:L(t0),t1,x:905,y:300,w:200,cls:'noshadow',z:600,enter:'pop',din:.35,float:0,exit:'fade',dout:.2,html:`<div style="background:${C.n};color:#fff;border-radius:999px;padding:12px 0 8px;text-align:center;font:800 34px/1.2 P">${txt}</div>`});

// ---------- world: sky + drifting clouds + far crane (jib swings) + ground + dust ----------
A({t0:-.5,t1:END+1,x:540,y:960,w:1080,cls:'noshadow',z:2,enter:'fade',din:.01,float:0,exit:'fade',dout:.01,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset=".75" stop-color="${C.sky2}"/></linearGradient></defs>
   <rect width="1080" height="1920" fill="url(#sk)"/><circle cx="880" cy="520" r="120" fill="#FFF3C4" opacity=".8"/>
   ${[[200,620,1],[760,760,.8],[420,980,.65]].map(([x,y,s],i)=>`<g class="cl" data-x="${x}" data-s="${8+i*5}" transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".95"><ellipse rx="90" ry="34"/><ellipse cx="-50" cy="8" rx="60" ry="26"/><ellipse cx="55" cy="10" rx="65" ry="26"/></g>`).join('')}
   <g transform="translate(840,1480) scale(.75)" opacity=".2" stroke="${C.n}" stroke-width="12" fill="none"><path d="M0 0 v-520"/><g class="jb"><path d="M-80 -500 h480 M0 -520 l-80 20 M0 -520 l400 20 M330 -500 v150"/><rect x="310" y="-350" width="40" height="34" fill="${C.n}"/></g></g>
   <rect y="1480" width="1080" height="440" fill="${C.gr}"/><rect y="1480" width="1080" height="10" fill="${C.gr2}"/>
   ${Array.from({length:14},(_,i)=>`<circle class="du" cx="${(i*83)%1080}" cy="${1300+(i*47)%200}" r="${3+i%4}" fill="#C9AE7E" opacity=".5"/>`).join('')}</svg>`,
  draw:(t,lt,o)=>{if(!o.c){o.c=[...o.el.querySelectorAll('.cl')];o.d=[...o.el.querySelectorAll('.du')];o.j=o.el.querySelector('.jb')}
    for(const c of o.c){const x=((+c.dataset.x+t*+c.dataset.s)%1300+1300)%1300-110;c.setAttribute('transform',c.getAttribute('transform').replace(/translate\([^,]+/,`translate(${x}`))}
    o.j.setAttribute('transform',`rotate(${Math.sin(t*.25)*6} 0 -510)`);
    o.d.forEach((d,i)=>{d.setAttribute('cy',1480-((t*14+i*61)%260));d.setAttribute('opacity',.45*Math.sin(((t*14+i*61)%260)/260*Math.PI))})}});

// ---------- HUD: logo + footer + progress ----------
A({parent:hud(),t0:-.5,t1:L(T('आत्ताच')),x:205,y:300,w:170,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:2px solid #C9D9E8;border-radius:20px;padding:12px 14px;box-shadow:0 8px 20px rgba(21,38,74,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
A({parent:hud(),t0:-.5,t1:L(T('आत्ताच')),x:530,y:300,w:400,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="font:600 22px/1.5 P;color:${C.nL};text-align:left">* माहितीसाठी, कायदेशीर सल्ला नाही<br>माहिती 10 डिसें 2026 पर्यंत</div>`});
A({parent:hud(),t0:-.5,t1:END+1,x:540,y:1880,w:960,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,
  html:`<div style="height:10px;border-radius:5px;background:rgba(255,255,255,.7)"><div class="pb" style="height:10px;border-radius:5px;background:${C.h};width:0"></div></div>`,
  draw:(t,lt,o)=>{o.el.querySelector('.pb').style.width=(clamp(t/END)*100)+'%'}});

// ---------- fence (hoarding) with gate; gate leaves slide open at tOpen ----------
const FENCE=(t0,t1,tOpen=99999,o={})=>{const y=o.y||1350;let p='';
  for(let x=0;x<1080;x+=90){if(x>=360&&x<720)continue;p+=`<rect x="${x}" y="-130" width="86" height="260" fill="${C.h}"/>`+[20,45,70].map(d=>`<rect x="${x+d}" y="-130" width="6" height="260" fill="rgba(255,255,255,.14)"/>`).join('')}
  A({t0,t1,x:540,y,w:1080,cls:'noshadow',z:o.z||20,enter:o.enter||'fade',din:.4,float:0,exit:'fade',dout:.25,
    html:`<svg viewBox="0 -140 1080 290" width="1080" style="overflow:visible">${p}<rect y="130" width="1080" height="14" fill="${C.hD}"/>
      <g class="gl"><rect x="360" y="-130" width="180" height="260" fill="#17664B" stroke="${C.hD}" stroke-width="6"/>${[0,1,2,3].map(i=>`<rect x="${375+i*42}" y="-120" width="8" height="240" fill="rgba(255,255,255,.12)"/>`).join('')}</g>
      <g class="gr"><rect x="540" y="-130" width="180" height="260" fill="#17664B" stroke="${C.hD}" stroke-width="6"/>${[0,1,2,3].map(i=>`<rect x="${555+i*42}" y="-120" width="8" height="240" fill="rgba(255,255,255,.12)"/>`).join('')}</g>
      <g class="lk"><path d="M526 -20 v-18 a14 14 0 0 1 28 0 v18" class="sh" stroke="${C.n}" stroke-width="6" fill="none"/><rect x="516" y="-22" width="48" height="44" rx="6" fill="${C.y}" stroke="${C.n}" stroke-width="4"/></g></svg>`,
    draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s);const pu=clamp((t-tOpen+.35)/.25),po=E.inout(clamp((t-tOpen)/.7));
      q('.sh').setAttribute('transform',`translate(0,${-14*pu})`);q('.lk').style.opacity=1-clamp((t-tOpen-.1)/.25);
      q('.gl').setAttribute('transform',`translate(${-170*po},0)`);q('.gr').setAttribute('transform',`translate(${170*po},0)`)}});
  if(tOpen<t1){sfx(tOpen-.35,'click',.6);sfx(tOpen,'whoosh',.4)}};

// ---------- transition: corrugated hoarding panels slide shut from both sides at t, then open ----------
const HOARD=(t)=>{sfx(t-.4,'swoosh',.45);sfx(t-.05,'thud',.35);
  let p='';for(let i=0;i<6;i++)p+=`<g class="pa" data-i="${i}"><rect x="${i*90}" y="0" width="92" height="1920" fill="${i%2?C.h:'#1B6E51'}"/>${[18,42,66].map(d=>`<rect x="${i*90+d}" y="0" width="7" height="1920" fill="rgba(255,255,255,.12)"/>`).join('')}</g>`;
  A({t0:t-.45,t1:t+.5,x:540,y:960,w:1080,cls:'noshadow',z:700,enter:'fade',din:.01,exit:'fade',dout:.01,float:0,
    html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><g class="L">${p}</g><g class="R" transform="translate(1080,0) scale(-1,1)">${p}</g><rect class="sm" x="536" y="0" width="8" height="1920" fill="${C.hD}"/></svg>`,
    draw:(tt,lt,oo)=>{for(const side of ['L','R'])oo.el.querySelectorAll(`.${side} .pa`).forEach(g=>{const i=+g.dataset.i,d=(5-i)*.03;
       const a=tt<t?E.out(clamp((tt-(t-.45+d))/.38)):1-E.inout(clamp((tt-(t+.04+d))/.38));g.setAttribute('transform',`translate(${-(1-a)*(i*90+120)},0)`)});
      oo.el.querySelector('.sm').style.opacity=Math.abs(tt-t)<.08?1:0}});punch(t,.03)};

// ================= HOOK · 0 - 9.72 : "1 कागद", builder with an empty paper slot, locked gate, brick waits =================
const tK=T('त्या कागदाचं'), tCC=T('CC म्हणजे बांधकाम');
{const t1=L(tK);
 A({t0:-.5,t1:L(T('तो नसेल'))+.3,x:540,y:560,w:1000,cls:'chipw noshadow',z:44,enter:'fade',din:.01,float:0,exit:'up',dout:.35,
   html:`<div style="font:900 230px/1 P;color:${C.n};letter-spacing:-4px">1 <span style="font-size:200px">कागद</span></div>`,
   fn:(t)=>{const k=L(T('एक सरकारी'));const p=clamp((t-k)/.35);return {s:1+Math.sin(p*Math.PI)*.12}}});
 sfx(L(T('एक सरकारी')),'impact',.45);punch(L(T('एक सरकारी')),.05);
 FENCE(-.5,L(tCC),L(T('कमेन्समेंट')));
 A({t0:-.5,t1:L(tK)+.2,x:250,y:1130,w:300,cls:'noshadow',z:30,enter:'fade',din:.01,float:.3,exit:'fade',dout:.2,html:BUILDER(SLOT),
   fn:(t,lt)=>({r:Math.sin(lt*1.3)*1.5})});
 A({t0:L(T('पहिली वीट')),t1:L(T('तो नसेल')),x:820,y:1560,w:130,cls:'noshadow',z:32,enter:'drop',din:.7,float:0,exit:'fade',dout:.2,html:BRICK,sfx:'thud',sfxd:.5,sfxv:.4});
 P(T('असायलाच'),L(T('तो नसेल')),540,1640,'बिल्डरकडे असायलाच हवा','n');
 // नसेल → dashed building ghost rises behind the fence, अनधिकृत stamp (blur behind #1)
 A({t0:L(T('पूर्ण इमारत')),t1,x:540,y:960,w:380,cls:'noshadow',z:15,enter:'rise',din:.7,float:0,exit:'fade',dout:.25,html:BLDG(7,{dash:1,fill:'rgba(255,255,255,.55)'})});
 const ta=L(T('अनधिकृत'));
 A({t0:ta,t1:L(T('आणि बहुतेक')),x:540,y:960,w:1080,cls:'noshadow',z:41,enter:'fade',din:.25,float:0,exit:'fade',dout:.3,html:`<div style="width:1080px;height:1920px;backdrop-filter:blur(4px) brightness(.88);-webkit-backdrop-filter:blur(4px) brightness(.88)"></div>`});
 A({t0:ta,t1,x:540,y:900,w:700,cls:'chipw noshadow',z:46,enter:'stamp',din:.35,float:0,rot:-10,html:STAMPT('अनधिकृत',C.r,96),sfx:'stamp',sfxv:.6});shake(ta+.3,12);
 X(T('बहुतेक घर'),t1,330,1620,420,`<div style="display:flex;gap:14px;justify-content:center"><div style="width:110px">${PERSON('#5B8DEF')}</div><div style="width:100px">${PERSON('#E07AA0')}</div></div>`,{z:44});
 X(T('बहुतेक घर')+.2,t1,780,1600,380,`<div class="cd" style="padding:20px 16px"><div style="font:800 38px/1.3 P">Brochure</div><div style="font:600 26px/1.4 P;color:${C.nL}">Sea view · Gym</div></div>`,{z:44});
 P(T('कधी बघतच'),t1,540,1790,'कागद कधी बघतच नाहीत','r',{st:'font-size:36px;padding:12px 30px 8px'});
}

// ================= TWIST · 9.72 - 14.86 : CC drops into the builder's hand, gate opens =================
{const t1=L(tCC);
 A({t0:L(tK),t1,x:250,y:1130,w:300,cls:'noshadow',z:30,enter:'fade',din:.01,float:.3,exit:'fade',dout:.2,html:BUILDER(`<g transform="translate(150,30) rotate(-8) scale(.32)"><rect x="-170" y="-220" width="340" height="440" rx="14" fill="#fff" stroke="${C.n}" stroke-width="12"/><rect x="-170" y="-220" width="340" height="110" rx="14" fill="${C.y}"/></g>`),
   fn:(t)=>({o:t>L(T('CC कमेन्समेंट'))?1:0})});
 A({t0:L(tK)-.1,t1:L(T('CC कमेन्समेंट'))+.05,x:250,y:1130,w:300,cls:'noshadow',z:30,enter:'fade',din:.01,float:.3,exit:'fade',dout:.01,html:BUILDER(SLOT)});
 A({t0:L(T('नाव'))-.4,t1,x:560,y:860,w:420,cls:'noshadow',z:42,enter:'drop',din:.8,float:.5,exit:'fade',dout:.25,html:CCDOC(),shine:[L(T('कमेन्समेंट'))],sfx:'paper',sfxv:.5,
   fn:(t)=>{const p=E.inout(clamp((t-L(T('CC कमेन्समेंट')))/.5));return {dx:-0*p}}});
 X(T('कमेन्समेंट'),t1,540,470,1000,`<div class="hd" style="font-size:54px">Commencement Certificate</div>`,{dy:-24});
 P(T('आज हा'),t1,540,1640,'आज हा <b>1 कागद</b>','y');
}
HOARD(L(tCC));

// ================= V1 · 14.86 - 28.44 : what + who + rule =================
const tL1=T('मग एकदा');
{const t1=L(tL1);sec(tCC,L(T('नाही मुंबईत')),'1 / 3');
 X(tCC,t1,540,480,1000,`<div class="hd" style="font-size:56px">बांधकाम <span class="rv" data-t="${L(T('सुरू करायची'))}">सुरू करायची</span><br><span class="rv" data-t="${L(T('लेखी'))}" style="background:${C.y};border-radius:18px;padding:0 18px">लेखी</span> <span class="rv" data-t="${L(T('लेखी परवानगी')+.25)}">परवानगी</span></div>`,{dy:-24});
 A({t0:L(tCC)+.1,t1,x:540,y:880,w:330,cls:'noshadow',z:40,enter:'pop',din:.5,float:.5,exit:'fade',dout:.25,html:CCDOC(OKSTAMP),
   draw:(t,lt,o)=>{const s=o.el.querySelector('.st');const p=clamp((t-L(T('ती देतं')))/.3);s.style.opacity=p>0?1:0;s.setAttribute('transform',`translate(92,150) rotate(-14) scale(${lerp(2.4,1,E.out(p))})`)}});
 sfx(L(T('ती देतं')),'stamp',.5);
 const chips=[['BMC',C.blue,'बीएमसी',230],['NMMC',C.h,'एनएमएमसी',540],['CIDCO','#C8553D','सिडको',850]];
 for(const [n,c,w,x] of chips){A({t0:L(T(w)),t1:L(T('नियम साधा')),x,y:1170,w:280,cls:'chipw noshadow',z:44,enter:'pop',din:.4,float:.3,exit:'fade',dout:.25,sfx:'pop',sfxv:.35,
   html:`<span class="pl" style="background:${c};color:#fff;font-size:46px">${n}</span>`})}
 X(T('मुंबईत बीएमसी'),L(T('नवी मुंबईत')),230,1270,300,`<div style="font:700 30px/1.3 P;color:${C.n}">मुंबई</div>`,{dy:12});
 X(T('नवी मुंबईत'),L(T('नियम साधा')),700,1270,560,`<div style="font:700 30px/1.3 P;color:${C.n}">नवी मुंबई</div>`,{dy:12});
 P(T('नियोजन प्राधिकरण'),L(T('नियम साधा')),540,1400,'नियोजन प्राधिकरण','n',{st:'font-size:40px'});
 X(T('एमआरटीपी'),L(T('नियम साधा')),540,1530,1000,`<div style="font:700 32px/1.3 P;color:${C.n}">MRTP कायदा 1966 · कलम 44-45</div>`,{dy:14});
 FENCE(L(T('नियम साधा')),t1,L(T('नियम साधा'))+.3,{enter:'up'});
 X(T('आधी CC'),t1,540,1680,1000,`<div style="display:flex;justify-content:center;gap:18px;align-items:center"><span class="pl y">आधी CC</span><span class="rv" data-t="${L(T('मग पहिली'))}" style="font:900 50px P;color:${C.n}">→</span><span class="rv pl n" data-t="${L(T('मग पहिली'))}">मग पहिली वीट</span></div>`,{z:46});
 A({t0:L(T('पहिली वीट',27)),t1,x:540,y:1545,w:140,cls:'noshadow',z:32,enter:'drop',din:.6,float:0,exit:'fade',dout:.2,html:BRICK,sfx:'thud',sfxd:.45,sfxv:.5});
}

// ================= LOOP 1 · 28.44 - 32.2 =================
const tV2=T('नाही मुंबईत');
{const t1=L(tV2);
 A({t0:L(tL1),t1,x:540,y:1080,w:420,cls:'noshadow',z:15,enter:'rise',din:.8,float:0,exit:'fade',dout:.25,html:BLDG(10,{dash:1,fill:'rgba(255,255,255,.5)'}),filter:'opacity(.45)'});
 X(tL1,t1,540,880,860,`<div class="cd" style="padding:30px 30px 40px"><div style="font:900 150px/1 P;color:${C.r}">?</div><div style="font:800 54px/1.45 P">CC मिळाला =<br><span class="rv" data-t="${L(T('पूर्ण इमारत',29))}">पूर्ण इमारत?</span></div></div>`,{z:46,enter:'pop',din:.45,fn:null,sfx:'pop',sfxv:.4});
}
HOARD(L(tV2));

// ================= V2a · 32.2 - 43.26 : IOD → CC (plinth) → तपासणी → पुढचा CC =================
const tMud=T('आणि CC ची मुदत');
{const t1=L(tMud);sec(tV2,L(T('आणि CC नसताना')),'2 / 3');
 X(T('मुंबईत आधी'),t1,540,430,1000,`<span class="pl w" style="font-size:34px;padding:10px 26px 6px">मुंबई (BMC) मधला क्रम</span>`,{dy:-20});
 const steps=[['IOD','IOD',W=>'#fff'],['CC','की CC',0],['तपासणी','प्लिंथ तपासला',0],['पुढचा CC','मग पुढचा',0]];
 steps.forEach(([lab,w],i)=>{const k=L(T(w,32));
   A({t0:k,t1,x:150+i*260,y:560,w:236,cls:'chipw noshadow',z:44,enter:'pop',din:.4,float:.2,exit:'fade',dout:.25,sfx:'pop',sfxv:.35,
     html:`<div class="cd" style="padding:22px 6px 16px;font:800 ${lab.length>4?34:46}px/1.2 P;background:${i==3?C.y:i==2?'#E7F6EC':'#fff'}">${lab}</div>`});
   if(i)A({t0:k-.05,t1,x:20+i*260,y:560,w:40,cls:'chipw noshadow',z:43,enter:'fade',din:.2,float:0,html:`<div style="font:900 40px P;color:${C.n}">→</div>`})});
 X(T('अटींची यादी'),t1,150,700,300,`<div style="font:700 28px/1.3 P;color:${C.n}">= अटींची यादी</div>`,{dy:10});
 // plinth slab on the ground, orange permission line at plinth, then moves up on पुढचा CC
 const tPl=L(T('फक्त प्लिंथपर्यंत')),tUp=L(T('मग पुढचा',40));
 A({t0:tPl,t1,x:540,y:1450,w:420,cls:'noshadow',z:30,enter:'up',din:.5,float:0,exit:'fade',dout:.25,
   html:SV('-210 -60 420 80',0,`<rect x="-190" y="-40" width="380" height="40" fill="#9AA5B1" stroke="${C.n}" stroke-width="5"/>${[-150,-50,50,150].map(x=>`<rect x="${x-14}" y="-40" width="28" height="60" fill="#7D8894"/>`).join('')}`)});
 A({t0:tUp,t1,x:540,y:1145,w:340,cls:'noshadow',z:28,enter:'rise',din:.8,float:0,exit:'fade',dout:.25,html:BLDG(3,{dash:1,fill:'rgba(255,255,255,.5)'})});
 A({t0:tPl,t1,x:540,y:1390,w:1080,cls:'noshadow',z:34,enter:'fade',din:.3,float:0,exit:'fade',dout:.25,
   html:`<svg viewBox="0 -60 1080 120" width="1080" style="overflow:visible"><path class="ln" d="M110 0 H900" stroke="${C.o}" stroke-width="9" stroke-dasharray="26 16"/><g transform="translate(930,0)"><rect x="-10" y="-34" width="160" height="62" rx="31" fill="${C.o}"/><text class="lb" x="70" y="10" font-size="30" font-weight="800" fill="#fff" text-anchor="middle" font-family="P">प्लिंथ</text></g></svg>`,
   fn:(t)=>({dy:-E.inout(clamp((t-tUp)/.8))*300}),draw:(t,lt,o)=>{o.el.querySelector('.ln').style.strokeDashoffset=-t*40;const s=t>=tUp?'पुढचा CC':'प्लिंथ';const e=o.el.querySelector('.lb');if(e.textContent!==s){e.textContent=s;e.setAttribute('font-size',t>=tUp?24:30)}}});
 sfx(tUp,'riser',.3);
 P(T('पायापर्यंत'),L(T('प्लिंथ तपासला')),540,1640,'प्लिंथ = पाया','w');
 A({t0:L(T('प्लिंथ तपासला')),t1,x:190,y:1330,w:200,cls:'noshadow',z:36,enter:'left',din:.5,float:.3,exit:'fade',dout:.2,html:ENGR});
 A({t0:L(T('तपासला'))+.25,t1,x:330,y:1300,w:80,cls:'noshadow',z:37,enter:'pop',din:.35,float:0,html:TICK,sfx:'ding',sfxv:.3});
 P(T('मग पुढचा',40),t1,540,1640,'प्लिंथ तपासला → पुढचा CC','n',{st:'font-size:40px'});
}

// ================= V2b · 43.26 - 49.36 : validity 1 year, renewal =================
const tNo=T('आणि CC नसताना');
{const t1=L(tNo);
 A({t0:L(tMud),t1,x:540,y:860,w:520,cls:'chipw noshadow',z:42,enter:'flipx',din:.5,float:.3,exit:'fade',dout:.25,sfx:'paper',sfxv:.4,
   html:`<div class="cd" style="padding:0 0 30px;overflow:hidden"><div style="background:${C.r};color:#fff;font:800 50px/1.2 P;padding:26px 0 18px">CC ची मुदत</div><div class="nm" style="font:900 210px/1.1 P;color:${C.n};opacity:0">1</div><div class="nm" style="font:800 74px/1.1 P;color:${C.n};opacity:0">वर्ष</div></div>`,
   draw:(t,lt,o)=>{const p=E.back(clamp((t-L(T('एक वर्ष')))/.4));o.el.querySelectorAll('.nm').forEach(e=>{e.style.opacity=clamp(p);e.style.transform=`scale(${.6+.4*p})`})}});
 sfx(L(T('एक वर्ष')),'impact',.35);
 X(T('काम सुरू झालं'),t1,540,1270,1000,`<div style="font:700 38px/1.3 P;color:${C.n}">काम सुरू झालं नाही तर</div>`,{dy:14});
 A({t0:L(T('दरवर्षी')),t1,x:540,y:1460,w:700,cls:'chipw noshadow',z:44,enter:'pop',din:.4,float:0,exit:'fade',dout:.25,sfx:'pop',sfxv:.35,
   html:`<div style="display:flex;align-items:center;justify-content:center;gap:16px"><svg class="rot" viewBox="-60 -60 120 120" width="100"><path d="M40 -20 A45 45 0 1 0 44 12" stroke="${C.h}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M26 -34 l20 16 l-26 8z" fill="${C.h}"/></svg><span class="pl g">दरवर्षी नूतनीकरण</span></div>`,
   draw:(t,lt,o)=>{o.el.querySelector('.rot').style.transform=`rotate(${lt*200}deg)`}});
}
HOARD(L(tNo));

// ================= LOOP 2 → V3a · 49.36 - 57.3 : no CC = illegal =================
const tDom=T('डोंबिवलीत');
{const t1=L(tDom);sec(tNo,L(T('पण CC सोबत')),'3 / 3');
 X(tNo,t1,540,470,1000,`<div class="hd" style="font-size:56px">CC नसताना <span class="rv" data-t="${L(T('बिल्डरने'))}">बिल्डरने</span><br><span class="rv" data-t="${L(T('बांधकाम सुरू केलं'))}">बांधकाम सुरू केलं तर?</span></div>`,{dy:-24});
 A({t0:L(T('बांधकाम सुरू केलं')),t1,x:540,y:1120,w:400,cls:'noshadow',z:20,enter:'rise',din:.8,float:0,exit:'fade',dout:.25,html:BLDG(6,{fill:'#FBEDEC'})});
 A({t0:L(T('अनधिकृत',53)),t1,x:540,y:900,w:700,cls:'chipw noshadow',z:46,enter:'stamp',din:.35,float:0,rot:-8,html:STAMPT('अनधिकृत',C.r,84),sfx:'stamp',sfxv:.6});
 [['दंड','दंड',230],['गुन्हा','गुन्हा',540],['पाडकामसुद्धा','पाडकाम',850]].forEach(([w,lab,x])=>P(T(w,54),t1,x,1600,lab,'r',{w:300,st:'font-size:46px'}));
 shake(L(T('पाडकामसुद्धा'))+.2,16);sfx(L(T('पाडकामसुद्धा')),'boom',.35);
}

// ================= V3 proof · 57.3 - 62.42 : Dombivli 65 (blur behind #2) =================
const tRera=T('CC शिवाय');
{const t1=L(tRera);
 A({t0:t1-5.5,t1,x:540,y:1120,w:400,cls:'noshadow',z:20,enter:'fade',din:.01,float:0,exit:'fade',dout:.25,html:BLDG(6,{fill:'#FBEDEC'}),filter:'blur(4px) brightness(.85)'});
 A({t0:L(tDom),t1,x:540,y:960,w:1080,cls:'noshadow',z:30,enter:'fade',din:.3,float:0,exit:'fade',dout:.25,html:`<div style="width:1080px;height:1920px;background:rgba(21,38,74,.28)"></div>`});
 A({t0:L(tDom),t1,x:540,y:960,w:820,cls:'noshadow',z:44,enter:'up',din:.5,float:.2,exit:'fade',dout:.25,sfx:'paper',sfxv:.45,
   html:`<div class="cd" style="overflow:hidden;padding:0 0 34px"><div style="background:${C.n};color:#fff;font:800 44px/1.2 P;padding:26px 0 18px">डोंबिवली</div>
     <div class="num" style="font:900 240px/1.05 P;color:${C.r}">0</div><div style="font:800 64px/1.2 P">इमारती</div>
     <div class="rv" data-t="${L(T('खोट्या'))}" style="margin-top:22px">${STAMPT('खोट्या CC वर',C.r,54)}</div>
     <div class="rv" data-t="${L(T('हायकोर्टाने'))}" style="font:800 40px/1.3 P;margin-top:26px">हायकोर्ट: <span class="rv" data-t="${L(T('पाडण्याचा'))}" style="color:${C.r}">पाडण्याचा आदेश</span></div></div>`,
   draw:(t,lt,o)=>{REV(t,lt,o);const k=L(T('पासष्ट'));const v=Math.round(65*E.out(clamp((t-k)/.6)));const e=o.el.querySelector('.num');if(e.textContent!=v)e.textContent=v}});
 sfx(L(T('पासष्ट')),'ticks',.3);sfx(L(T('पाडण्याचा')),'stamp',.5);
}
HOARD(L(tRera));

// ================= V3 check · 62.42 - 73.56 : no RERA, no loan → check CC on MahaRERA =================
const tRem=T('आणि लक्षात ठेवा');
{const t1=L(tRem);
 X(tRera,t1,330,440,520,`<div style="display:flex;align-items:center;gap:14px;justify-content:center"><span class="pl w" style="font-size:38px">RERA नोंदणी</span><span class="rv" data-t="${L(T('होत नाही'))}" style="width:76px">${CROSS}</span></div>`,{dy:-20});
 X(T('बँका'),t1,700,570,520,`<div style="display:flex;align-items:center;gap:14px;justify-content:center"><span class="pl w" style="font-size:38px">बँक लोन</span><span class="rv" data-t="${L(T('देत नाहीत'))}" style="width:76px">${CROSS}</span></div>`,{dy:-20});
 const tPh=L(T('महारेरा')),tPr=L(T('प्रोजेक्ट उघडा')),tDo=L(T('डॉक्युमेंट्समध्ये')),tCb=L(T('CC बघा')),tDt=L(T('तारीख')),tFl=L(T('किती मजल्यांपर्यंत'));
 A({t0:tPh,t1,x:540,y:1130,w:500,cls:'noshadow',z:44,enter:'rise',din:.6,float:.2,exit:'fade',dout:.25,sfx:'whoosh',sfxv:.4,
   html:`<div style="background:${C.n};border-radius:60px;padding:56px 24px 60px;box-shadow:14px 16px 0 rgba(21,38,74,.16)"><div style="background:#fff;border-radius:22px;height:800px;position:relative;overflow:hidden;color:${C.n};text-align:center">
     <div style="background:#EAF2FB;padding:22px 0 14px;font:800 36px/1.2 P">MahaRERA</div>
     <div class="s1" style="position:absolute;left:0;right:0;top:110px;opacity:0"><div style="margin:20px 26px;border:4px solid ${C.n};border-radius:16px;padding:18px 0 12px;font:700 32px/1.2 P">Project ▸ View</div>${[0,1,2].map(()=>`<div style="margin:16px 40px;height:14px;border-radius:7px;background:#D6DEE8"></div>`).join('')}</div>
     <div class="s2" style="position:absolute;left:0;right:0;top:110px;opacity:0"><div style="margin:20px 26px;background:${C.n};color:#fff;border-radius:16px;padding:16px 0 10px;font:700 32px/1.2 P">Documents</div>
       <div style="width:270px;margin:20px auto 0">${CCDOC()}</div>
       <div class="bx" style="margin:22px 40px 0;border:6px solid ${C.o};border-radius:14px;padding:12px 0 8px;font:800 30px/1.3 P;opacity:0"><span class="dt">तारीख</span><span class="fl" style="opacity:0"> · किती मजले</span></div></div></div></div>`,
   draw:(t,lt,o)=>{const q=s=>o.el.querySelector(s);q('.s1').style.opacity=clamp((t-tPr)/.3)*(1-clamp((t-tDo)/.3));q('.s2').style.opacity=clamp((t-tDo)/.3);
     q('.s2').querySelector('div[style*="270px"]').style.transform=`scale(${t<tCb?.0001:E.back(clamp((t-tCb)/.4))})`;q('.bx').style.opacity=clamp((t-tDt)/.3);q('.fl').style.opacity=clamp((t-tFl)/.3)}});
 sfx(tPr,'click',.5);sfx(tDo,'click',.5);sfx(tCb,'pop',.4);sfx(tDt,'pop',.3);
 P(T('CC बघा'),t1,540,1640,'CC बघा','y',{st:'font-size:48px'});
}

// ================= CC vs OC · 73.56 - 78.x =================
const tP2=T('पण CC सोबत');
{const t1=L(tP2);
 A({t0:L(tRem),t1,x:810,y:1000,w:540,cls:'noshadow',z:10,enter:'right',din:.45,float:0,exit:'fade',dout:.25,html:`<div style="height:1260px;margin-top:340px;background:#FFF6DD;border-left:6px solid ${C.n}"></div>`});
 X(tRem,t1,540,440,1000,`<div class="hd" style="font-size:50px">लक्षात ठेवा</div>`,{dy:-20});
 A({t0:L(T('CC म्हणजे',73)),t1,x:250,y:1180,w:420,cls:'noshadow',z:30,enter:'up',din:.5,float:0,exit:'fade',dout:.25,
   html:SV('-210 -560 420 580',0,`<g transform="translate(-150,0) scale(.85)" stroke="${C.n}" stroke-width="12" fill="none"><path d="M0 0 v-520"/><g class="jb"><path d="M-40 -500 h360 M0 -520 l320 20 M260 -500 v120"/><rect x="242" y="-380" width="36" height="30" fill="${C.n}"/></g></g><g transform="translate(60,0)"><rect x="-110" y="-310" width="220" height="310" fill="rgba(255,255,255,.6)" stroke="${C.n}" stroke-width="6" stroke-dasharray="18 12"/>${[0,1,2].map(i=>[0,1].map(j=>`<rect x="${-80+j*100}" y="${-90*(i+1)}" width="60" height="50" fill="${C.win}" stroke="${C.n}" stroke-width="4"/>`).join('')).join('')}</g>`),
   draw:(t,lt,o)=>{o.el.querySelector('.jb').setAttribute('transform',`rotate(${Math.sin(lt*1.2)*7} 0 -510)`)}});
 P(T('बांधायची',74),t1,270,1580,'CC = बांधायची','y',{w:520,st:'font-size:40px'});
 A({t0:L(T('OC म्हणजे')),t1,x:810,y:1110,w:360,cls:'noshadow',z:30,enter:'up',din:.5,float:0,exit:'fade',dout:.25,html:BLDG(5,{w:300,lit:[1,4,6,9,13]})});
 X(T('OC म्हणजे')+.2,t1,800,1395,260,`<div style="display:flex;gap:6px;justify-content:center"><div style="width:90px">${PERSON('#5B8DEF')}</div><div style="width:80px">${PERSON('#E07AA0')}</div></div>`,{z:34,dy:20});
 P(T('राहायची'),t1,810,1580,'OC = राहायची','g',{w:520,st:'font-size:40px'});
}

// ================= Part 2 teaser · 78.x - 82.94 =================
const tCm=T('कमेंटमध्ये CC');
{const t1=L(tCm);
 A({t0:L(tP2),t1,x:540,y:900,w:760,cls:'noshadow',z:40,enter:'flipx',din:.6,float:.3,exit:'fade',dout:.25,sfx:'paper',sfxv:.5,
   html:`<div class="cd" style="padding:28px"><svg viewBox="0 0 680 440" width="100%"><rect x="10" y="10" width="660" height="420" fill="#EAF4FF" stroke="${C.n}" stroke-width="5"/>
     <rect class="pl0" x="60" y="60" width="560" height="320" fill="none" stroke="${C.o}" stroke-width="8" stroke-dasharray="22 14"/>${[0,1,2].map(i=>`<rect x="${100+i*170}" y="100" width="140" height="130" fill="#fff" stroke="${C.n}" stroke-width="5"/>`).join('')}<path d="M90 290 H590" stroke="${C.n}" stroke-width="5" stroke-dasharray="14 10"/><text x="340" y="350" font-size="40" font-weight="800" fill="${C.n}" text-anchor="middle" font-family="P">LAYOUT</text></svg></div>`,
   draw:(t,lt,o)=>{o.el.querySelector('.pl0').style.strokeDashoffset=-lt*40}});
 X(T('मंजूर झालेला'),t1,540,450,1000,`<div class="hd" style="font-size:52px">मंजूर <span class="rv" data-t="${L(T('लेआउट'))}">लेआउट</span><br><span class="rv" data-t="${L(T('कसा वाचायचा'))}">कसा वाचायचा?</span></div>`,{dy:-20});
 P(T('पुढच्या भागात'),t1,540,1420,'भाग 2 · लवकरच','y',{st:'font-size:48px'});
}

// ================= CTA · 82.94 - 86.04 : comment "CC" =================
const tFo=T('आत्ताच');
{const t1=L(tFo);
 X(tCm,t1,540,620,1000,`<div class="hd" style="font-size:56px">कमेंटमध्ये <span style="background:${C.y};border-radius:18px;padding:0 18px">CC</span> लिहा</div>`,{dy:-24});
 COMMENT_BOX(L(tCm)+.1,t1,L(T('CC लिहा')),L(T('पुढचा भाग')),'CC',{x:490,w:740,y:1060,col:C.h});
 P(T('पुढचा भाग'),t1,540,1430,'पुढचा भाग चुकवू नका','n',{st:'font-size:42px'});
}

// ================= Outro · 86.04 - END : logo + Follow + sources =================
A({t0:L(tFo),t1:END+1,x:540,y:700,w:440,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#fff;border-radius:30px;padding:40px 46px;box-shadow:10px 12px 0 rgba(21,38,74,.14)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(L(tFo)+.1,END+1,L(T('फॉलो')),{y:1010,w:560,fs:36,col:C.h,label:'आमच्या पेजला Follow करा →'});
X(tFo+.3,END+1,540,1280,820,`<div style="font:600 22px/1.5 P;color:${C.nL}">MRTP कायदा 1966 कलम 44, 45, 48, 52, 53 · RERA 2016 कलम 4(2)(c) · BMC AutoDCR (IOD / CC / Further CC) · MahaRERA · 10 डिसें 2026 पर्यंत · माहितीसाठी, कायदेशीर सल्ला नाही</div>`,{dy:10});
}
