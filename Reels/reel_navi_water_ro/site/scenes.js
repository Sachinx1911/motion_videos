const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - नवी मुंबई का पानी (Hindi, information only). Look = the user's reference reel, matched closely (look.md):
// dark real street map + HUD, glow pins/circles, dotted pipelines, typed white caption boxes with corner brackets,
// dark-glass UI cards, starry icon scenes, flat-illustration summer/monsoon. No brand / product anywhere.
// Every item lands on its spoken word: q('phrase') = cue - 0.12.
function buildScenes(){
const END=WT[WT.length-1]+2.4;window.END=END;
const L=t=>t-.12, q=(p,a)=>L(Q(p,a));
BOKEH_ON=()=>0;
// reference look: plain near-black base (no theme gradient / grid showing through cross-fades)
{const r=document.getElementById('root');r.style.background='#04070c';for(const id of ['grid','spot'])document.getElementById(id).style.display='none'}
const BLUE='#4aa3ff',ORG='#ff9a3c',YEL='#ffc21a',TEAL='#3fd0c9',INK='#0b0f14',NAV='#0d1b2a';
const SH='text-shadow:0 4px 18px rgba(0,0,0,.85)';
const GR=s=>[...new Intl.Segmenter('hi',{granularity:'grapheme'}).segment(s)].map(x=>x.segment);
const ease=E.inout;

// ---------- caption: kicker + white box typed on, corner brackets (the reference's signature) ----------
let capN=0;
function CAP(t0,t1,kick,txt,o={}){const bg=o.yellow?YEL:'#fff',bc=o.c||(o.yellow?'#fff':BLUE),fs=o.fs||62,g=GR(txt),tk=o.tk||t0,ty=o.ty||clamp(g.length*.055,.3,1.1),mode=o.mode||['type','wipe','rise','snap'][capN++%4];sfx(tk+.02,'typing',.32);
  return A({t0,t1,x:540,y:o.y||1400,w:1040,cls:'chipw noshadow',enter:'fade',din:.2,exit:'fade',dout:.25,float:0,z:90,sfx:null,
    html:`<div style="text-align:center">${kick?`<div class="k" style="font:600 36px/1.25 P;color:#fff;${SH};margin-bottom:12px">${kick}</div>`:''}<div class="bx" style="position:relative;display:inline-block;padding:12px 30px 6px;background:${bg};box-shadow:0 10px 30px rgba(0,0,0,.45)"><span style="visibility:hidden;font:800 ${fs}px/1.3 P;white-space:nowrap">${txt}</span><span class="ty" style="position:absolute;left:30px;top:12px;font:800 ${fs}px/1.3 P;color:${INK};white-space:nowrap"></span>
      <i class="b1" style="position:absolute;right:-12px;top:-12px;width:30px;height:30px;border-top:6px solid ${bc};border-right:6px solid ${bc}"></i><i class="b2" style="position:absolute;left:-12px;bottom:-12px;width:30px;height:30px;border-bottom:6px solid ${bc};border-left:6px solid ${bc}"></i></div></div>`,
    draw:(t,lt,oo)=>{const p=clamp((t-tk)/ty),bx=oo.el.querySelector('.bx');oo.el.querySelector('.ty').textContent=g.slice(0,Math.ceil(p*g.length)).join('');const k=oo.el.querySelector('.k');if(k)k.style.opacity=clamp(lt/.3);
      const q=E.out(clamp((t-tk+.15)/.35));bx.style.opacity=q;bx.style.clipPath=mode==='wipe'?`inset(0 ${(1-q)*100}% 0 0)`:'none';bx.style.transform=mode==='rise'?`translateY(${(1-q)*30}px)`:mode==='snap'?`scale(${.9+.1*q})`:'none';
      const b=E.out(clamp((t-tk)/.35));oo.el.querySelector('.b1').style.transform=`translate(${(1-b)*-20}px,${(1-b)*20}px)`;oo.el.querySelector('.b2').style.transform=`translate(${(1-b)*20}px,${(1-b)*-20}px)`}})}
// big caps title (no box), like "SAME WAY EVERY TIME?"
const TITLE=(t0,t1,y,html,o={})=>A({t0,t1,x:540,y,w:1040,cls:'chipw noshadow',html:`<div style="font:800 ${o.fs||72}px/1.2 P;color:${o.col||'#fff'};${SH};letter-spacing:${o.ls||0}px">${html}</div>`,enter:'soft',din:.5,sfx:null,z:88,float:0});
// dark glass card
let cardN=0;
const CARD=(t0,t1,x,y,w,inner,o={})=>A(Object.assign({t0,t1,x,y,w,enter:['slideL','scaleIn','soft','slideR'][cardN++%4],din:.45,cls:'noshadow',html:`<div style="background:linear-gradient(160deg,rgba(22,36,54,.92),rgba(9,16,26,.92));border:2px solid ${o.bc||'rgba(120,170,220,.28)'};border-radius:26px;padding:${o.pad||'26px 30px'};box-shadow:0 20px 50px rgba(0,0,0,.55);text-align:left">${inner}</div>`,sfx:'pop_ui',sfxv:.3,z:70,float:0},o));
// starry dark background for the icon scenes
const STAR=(()=>{const R=rnd(4);let s=[];for(let i=0;i<110;i++)s.push(`${Math.round(R()*1080)}px ${Math.round(R()*1920)}px 0 ${R()<.15?1:0}px rgba(255,255,255,${(.15+R()*.5).toFixed(2)})`);return s.join(',')})();
const SKY=(t0,t1)=>A({t0,t1,x:540,y:960,w:1080,cls:'noshadow',html:`<div style="width:1080px;height:1920px;background:radial-gradient(ellipse at 50% 40%,#0d1726,#04070c 75%);position:relative"><i style="position:absolute;left:0;top:0;width:2px;height:2px;box-shadow:${STAR}"></i></div>`,enter:'fade',din:.4,exit:'fade',dout:.4,float:0,z:2,sfx:null});
// glass with water (fill 0..1, colour)
const GLASS=(w,col)=>`<svg viewBox="0 0 200 260" width="${w}"><path d="M20 10 L36 250 H164 L180 10" fill="rgba(255,255,255,.06)" stroke="rgba(220,235,255,.85)" stroke-width="5" stroke-linejoin="round"/><clipPath id="gc${w}${col.slice(1)}"><path d="M22 12 L37 248 H163 L178 12Z"/></clipPath><rect class="wf" clip-path="url(#gc${w}${col.slice(1)})" x="0" y="250" width="200" height="0" fill="${col}" opacity=".85"/></svg>`;
const setFill=(el,f)=>{const r=el.querySelector('.wf');const h=240*f;r.setAttribute('y',250-h);r.setAttribute('height',h)};

// ---------- the map (real streets, OpenFreeMap/OSM) with a camera and overlays ----------
const PT=MAPD.pts, B=MAPD.b;
function MAP(t0,t1,cams,ovs){const svg=ovs.map((v,i)=>{
    if(v.k==='poly')return `<path class="o${i}" d="M${v.pts.map(p=>p.join(' ')).join(' L')}Z" pathLength="1" fill="${v.fill||'none'}" fill-opacity="0" stroke="${v.c}" stroke-width="${v.w||6}" style="filter:drop-shadow(0 0 14px ${v.c})"/>`;
    if(v.k==='circle')return `<g class="o${i}"><circle cx="${v.x}" cy="${v.y}" r="${v.r}" fill="url(#rg${v.c.slice(1)})"/><circle cx="${v.x}" cy="${v.y}" r="${v.r}" fill="none" stroke="${v.c}" stroke-width="3" opacity=".7"/></g>`;
    if(v.k==='pin')return `<g class="o${i}"><circle class="pr" cx="${v.x}" cy="${v.y}" r="40" fill="none" stroke="${v.c}" stroke-width="4"/><path d="M${v.x} ${v.y} c-22 -30 -30 -44 -30 -60 a30 30 0 0 1 60 0 c0 16 -8 30 -30 60z" fill="${v.c}" stroke="#fff" stroke-width="4"/><circle cx="${v.x}" cy="${v.y-60}" r="10" fill="#fff"/></g>`;
    if(v.k==='mpin')return `<g class="o${i}"><ellipse cx="${v.x}" cy="${v.y+4}" rx="34" ry="10" fill="#000" opacity=".45"/><circle class="pr" cx="${v.x}" cy="${v.y}" r="40" fill="none" stroke="${v.c}" stroke-width="4"/><path d="M${v.x} ${v.y} c-30 -40 -42 -60 -42 -84 a42 42 0 0 1 84 0 c0 24 -12 44 -42 84z" fill="${v.c}" stroke="#fff" stroke-width="5" style="filter:drop-shadow(0 0 16px ${v.c})"/><path d="M${v.x} ${v.y-108} c-9 13 -14 19 -14 26 a14 14 0 0 0 28 0 c0 -7 -5 -13 -14 -26z" fill="#fff"/></g>`;
    if(v.k==='line')return `<path class="o${i}" d="${v.d}" pathLength="1" fill="none" stroke="${v.c}" stroke-width="${v.w||7}" stroke-linecap="round" style="filter:drop-shadow(0 0 10px ${v.c})"/>`;
    if(v.k==='pipe')return `<path class="o${i}" d="${v.d}" fill="none" stroke="${v.c}" stroke-width="${v.w||8}" stroke-linecap="round" stroke-dasharray="2 22" style="filter:drop-shadow(0 0 8px ${v.c})"/>`;
    if(v.k==='label')return `<text class="o${i}" x="${v.x}" y="${v.y}" text-anchor="middle" font-family="Futura, Avenir Next, P" font-weight="700" font-size="${v.fs||40}" letter-spacing="6" fill="#fff" style="filter:drop-shadow(0 2px 6px #000)">${v.txt}</text>`;
    if(v.k==='dim')return `<rect class="o${i}" x="-3000" y="-3000" width="9000" height="9000" fill="#04080f" opacity="0"/>`;
  }).join('');
  const defs=`<defs>${[BLUE,ORG,TEAL].map(c=>`<radialGradient id="rg${c.slice(1)}"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".7" stop-color="${c}" stop-opacity=".22"/><stop offset="1" stop-color="${c}" stop-opacity=".05"/></radialGradient>`).join('')}</defs>`;
  return A({t0,t1,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.5,exit:'fade',dout:.4,float:0,z:3,sfx:null,
    html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden;background:#060c15"><div class="mw" style="position:absolute;left:0;top:0;width:3000px;height:3000px;transform-origin:0 0"><img src="a/MAP_navi.jpg" style="width:3000px;height:3000px;display:block"><svg viewBox="0 0 3000 3000" width="3000" height="3000" style="position:absolute;inset:0;overflow:visible">${defs}${svg}</svg></div>
      <div style="position:absolute;left:0;right:0;bottom:300px;text-align:center;font:500 18px/1 P;color:rgba(200,215,235,.55)">Locality areas approximate · Pipelines illustrative</div>
      <div style="position:absolute;left:0;right:0;bottom:262px;text-align:center;font:500 16px/1 P;color:rgba(200,215,235,.45)">Map data © OpenFreeMap © OpenStreetMap contributors</div></div>`,
    draw:(t,lt,oo)=>{let k=0;for(let i=1;i<cams.length;i++)if(t>=cams[i][0])k=i;let c=cams[k];if(k>0){const a=cams[k-1],b=cams[k],p=ease(clamp((t-b[0])/(b[4]||1)));c=[t,lerp(a[1],b[1],p),lerp(a[2],b[2],p),lerp(a[3],b[3],p)]}
      const [,cx,cy,s]=c;oo.el.querySelector('.mw').style.transform=`translate(${540-cx*s}px,${960-cy*s}px) scale(${s})`;window._cam=[cx,cy];
      ovs.forEach((v,i)=>{const e=oo.el.querySelector('.o'+i);const p=clamp((t-v.t0)/(v.dur||.6));const gone=v.t1?1-clamp((t-v.t1)/.4):1;
        if(v.k==='poly'){e.style.strokeDasharray=1;e.style.strokeDashoffset=1-E.out(p);e.setAttribute('fill-opacity',(v.fo||.2)*clamp((t-v.t0-.6)/.6)*gone);e.style.opacity=(t<v.t0?0:1)*gone}
        else if(v.k==='circle'){const k=E.out(p);e.style.opacity=k*gone;e.style.transformOrigin=`${v.x}px ${v.y}px`;e.style.transform=`scale(${.3+.7*k})`}
        else if(v.k==='mpin'){const k=E.back(clamp((t-v.t0)/.45));e.style.opacity=(t<v.t0?0:1)*gone;e.style.transformOrigin=`${v.x}px ${v.y}px`;e.style.transform=`translateY(${(1-k)*-90}px) scale(${.6+.4*k})`;
          const r=e.querySelector('.pr');const ph=((t-v.t0)%1.8)/1.8;r.setAttribute('r',26+70*ph);r.style.opacity=t<v.t0?0:(1-ph)*.8}
        else if(v.k==='pin'){const k=E.back(clamp((t-v.t0)/.45));e.style.opacity=(t<v.t0?0:1)*gone;e.style.transformOrigin=`${v.x}px ${v.y}px`;e.style.transform=`translateY(${(1-k)*-60}px)`;
          const r=e.querySelector('.pr');const ph=((t-v.t0)%1.6)/1.6;r.setAttribute('r',30+90*ph);r.style.opacity=t<v.t0?0:(1-ph)*.9}
        else if(v.k==='line'){e.style.strokeDasharray=1;e.style.strokeDashoffset=1-ease(p);e.style.opacity=(t<v.t0?0:1)*gone}
        else if(v.k==='pipe'){e.style.opacity=E.out(p)*gone;e.style.strokeDashoffset=-(t*60)}
        else if(v.k==='label'){e.style.opacity=E.out(p)*gone}
        else if(v.k==='dim'){e.setAttribute('opacity',(v.a||.7)*clamp((t-v.t0)/.5)*(v.t1?1-clamp((t-v.t1)/.5):1))}})}})}
// HUD: LAT/LON from the camera + compass (only while a map is on screen)
function HUD(t0,t1){A({t0,t1,x:820,y:232,w:300,cls:'noshadow',enter:'fade',din:.4,float:0,z:95,sfx:null,html:`<div class="ll" style="font:600 20px/1.35 P;color:rgba(210,225,245,.85);text-align:left;letter-spacing:1px"></div>`,
   draw:(t,lt,oo)=>{const c=window._cam||[1500,1500];const lon=B[0][0]+(c[0]/3000)*(B[1][0]-B[0][0]),lat=B[1][1]-(c[1]/3000)*(B[1][1]-B[0][1]);oo.el.querySelector('.ll').innerHTML=`⌖ LAT ${lat.toFixed(3)}° N<br>&nbsp;&nbsp; LON ${lon.toFixed(3)}° E`}});
  A({t0,t1,x:1000,y:232,w:56,cls:'noshadow',enter:'fade',din:.4,float:0,z:95,sfx:null,html:`<svg viewBox="0 0 60 60" width="56"><circle cx="30" cy="30" r="27" fill="rgba(10,18,30,.7)" stroke="rgba(210,225,245,.6)" stroke-width="2"/><path d="M30 8 L37 30 H23Z" fill="#ff5a4e"/><path d="M30 52 L23 30 H37Z" fill="#dfe8f5"/></svg>`})}
// logo
A({t0:0,t1:Q('ऐसी'),x:205,y:300,w:170,img:'logo_white.png',cls:'noshadow',enter:'fade',din:.01,float:0,z:600});

// ================= 1 · HOOK: clouds → Navi Mumbai → two homes =================
const tMap=1.55;
BG({img:'P01_clouds_coast.jpg',t0:-.3,t1:tMap,s0:1.0,s1:1.45,y0:0,y1:160,fade:.5,filter:'brightness(.85) saturate(1.05)'});
A({t0:0,t1:tMap+.2,x:540,y:900,w:1040,cls:'chipw noshadow',html:`<div style="font:600 40px/1.2 'Kohinoor Devanagari',P;color:${TEAL};${SH}">महाराष्ट्र</div><div style="font:700 104px/1.05 Futura,'Avenir Next',P;letter-spacing:14px;color:#fff;${SH};margin-top:8px">NAVI MUMBAI</div><div style="width:160px;height:4px;margin:18px auto 0;background:${TEAL};box-shadow:0 0 14px ${TEAL}"></div>`,enter:'fade',din:.35,exit:'fade',dout:.3,float:0,z:60,sfx:null});
sfx(0,'whoosh_deep',.4);
const P_=k=>PT[k];
const routeD=`M${P_('Vashi')[0]} ${P_('Vashi')[1]} C 980 1420, 700 1700, ${P_('Ulwe')[0]} ${P_('Ulwe')[1]}`;
const pipe=(to,bend)=>`M${P_('Morbe')[0]} ${P_('Morbe')[1]} Q ${bend[0]} ${bend[1]} ${to[0]} ${to[1]}`;
const tS=Q('सोसाइटी'),tSrc=Q('सोर्स'),tCut=Q('ऊपर'),tSum=Q('गर्मियों');
const M1=MAP(tMap-.3,tSum+.2,[
  [0,1150,1500,.66],[3.0,950,1500,.72,1.4],[Q('वाशी'),860,950,.92,1.0],[Q('लेकिन'),980,1950,.74,1.1],[tS,860,1930,1.25,1.0],[tCut,980,2080,.72,1.0],[tSum,980,2120,.78,1.5]],[
  {k:'poly',pts:MAPD.nm,t0:tMap,dur:1.1,c:TEAL,fill:TEAL,fo:.22,w:7,t1:Q('लेकिन')},
  {k:'label',x:900,y:330,txt:'NMMC',fs:46,t0:tMap+.6,t1:Q('वाशी')},
  {k:'pin',x:P_('Vashi')[0],y:P_('Vashi')[1],c:BLUE,t0:q('घर'),t1:Q('वाशी')},
  {k:'pin',x:P_('Ulwe')[0],y:P_('Ulwe')[1],c:ORG,t0:q('दूर'),t1:Q('वाशी')},
  {k:'line',d:routeD,c:'#dff3ff',w:9,t0:q('वाले'),dur:1.2,t1:Q('वाशी')},
  {k:'pipe',d:pipe(P_('Airoli'),[2100,700]),c:BLUE,t0:q('नगर'),t1:Q('लेकिन')},
  {k:'pipe',d:pipe(P_('Vashi'),[1800,1300]),c:BLUE,t0:q('नगर')+.15,t1:Q('लेकिन')},
  {k:'pipe',d:pipe(P_('Nerul'),[1700,1700]),c:BLUE,t0:q('नगर')+.3,t1:Q('लेकिन')},
  {k:'circle',x:P_('Vashi')[0],y:P_('Vashi')[1],r:95,c:BLUE,t0:q('वाशी'),t1:Q('लेकिन')},{k:'label',x:P_('Vashi')[0],y:P_('Vashi')[1]-120,txt:'VASHI',t0:q('वाशी'),t1:Q('लेकिन')},
  {k:'circle',x:P_('Nerul')[0],y:P_('Nerul')[1],r:95,c:BLUE,t0:q('नेरुल'),t1:Q('लेकिन')},{k:'label',x:P_('Nerul')[0]+20,y:P_('Nerul')[1]+150,txt:'NERUL',t0:q('नेरुल'),t1:Q('लेकिन')},
  {k:'circle',x:P_('Airoli')[0],y:P_('Airoli')[1],r:95,c:BLUE,t0:q('ऐरोली'),t1:Q('लेकिन')},{k:'label',x:P_('Airoli')[0],y:P_('Airoli')[1]-120,txt:'AIROLI',t0:q('ऐरोली'),t1:Q('लेकिन')},
  {k:'label',x:1240,y:1060,txt:'मोरबे धरण से →',fs:38,t0:q('नगर')+.3,t1:Q('लेकिन')},
  {k:'circle',x:P_('Ulwe')[0],y:P_('Ulwe')[1],r:105,c:ORG,t0:q('उलवे')},{k:'label',x:P_('Ulwe')[0]+30,y:P_('Ulwe')[1]-130,txt:'ULWE',t0:q('उलवे')},
  {k:'circle',x:P_('Dronagiri')[0],y:P_('Dronagiri')[1],r:100,c:ORG,t0:q('द्रोणागिरी')},{k:'label',x:P_('Dronagiri')[0],y:P_('Dronagiri')[1]+150,txt:'DRONAGIRI',t0:q('द्रोणागिरी')},
  {k:'circle',x:P_('Taloja')[0],y:P_('Taloja')[1],r:100,c:ORG,t0:q('तलोजा')},{k:'label',x:P_('Taloja')[0],y:P_('Taloja')[1]-125,txt:'TALOJA',t0:q('तलोजा')},
  {k:'dim',t0:L(tS),t1:L(tCut),a:.72}]);
HUD(tMap,tSum);
[q('वाशी'),q('लेकिन'),L(tS),L(tCut)].forEach(t=>sfx(t,'whoosh_deep',.22));
CAP(q('आपके'),q('कुछ')-.05,'आपके घर का','पानी',{tk:q('पानी')});
CAP(q('कुछ'),Q('वाशी')-.1,'कुछ km दूर वाले से','अलग?',{c:ORG,tk:q('अलग')});
CAP(q('ज़्यादातर'),Q('लेकिन')-.1,'ज़्यादातर','नगर निगम',{tk:q('नगर')});
CAP(q('उलवे'),L(tS),'CIDCO इलाके','ULWE · DRONAGIRI · TALOJA',{c:ORG,fs:50,ty:Q('तलोजा')+.3-Q('उलवे'),mode:'type'});
// 3 sources → the society building (glass icons + glowing pipes), source dropdown ticks
const tC=q('सिडको'),tB=q('बोरवेल'),tT=q('टैंकर'),SRC=[[tC,'CIDCO पानी',BLUE],[tB,'बोरवेल',TEAL],[tT,'प्राइवेट टैंकर',ORG]];
CARD(L(tS)+.1,L(tSrc),300,560,470,`<div style="display:flex;justify-content:space-between;font:800 26px/1 P;letter-spacing:2px;color:#fff;margin-bottom:14px">पानी का सोर्स <span style="opacity:.6">▴</span></div>${SRC.map(([,lab,c],i)=>`<div class="sr${i}" style="display:flex;align-items:center;gap:12px;padding:10px 6px;border-top:1px solid rgba(255,255,255,.08);font:600 28px/1 P;color:rgba(255,255,255,.35)"><i style="width:12px;height:12px;border-radius:50%;background:${c}"></i><span style="flex:1">${lab}</span><b class="ck" style="color:${c};opacity:0">✓</b></div>`).join('')}`,
  {draw:(t,lt,oo)=>SRC.forEach(([tt],i)=>{const e=oo.el.querySelector('.sr'+i);const on=t>=tt;e.style.color=on?'#fff':'rgba(255,255,255,.35)';e.style.background=on?'rgba(255,255,255,.05)':'none';e.querySelector('.ck').style.opacity=on?1:0})});
SRC.forEach(([tt])=>sfx(tt,'pop_ui',.35));
const BLD=`<svg viewBox="0 0 160 220" width="100%"><path d="M30 40 L100 20 L130 40 V200 L100 215 L30 200Z" fill="rgba(80,170,255,.12)" stroke="#bfe3ff" stroke-width="4" style="filter:drop-shadow(0 0 12px #4aa3ff)"/><path d="M100 20 V215" stroke="#bfe3ff" stroke-width="3"/>${[0,1,2,3,4,5,6].map(r=>[0,1,2].map(c=>`<rect x="${40+c*18}" y="${50+r*21}" width="11" height="13" fill="#bfe3ff" opacity=".7"/>`).join('')).join('')}</svg>`;
A({t0:L(tS)+.1,t1:L(tSrc),x:560,y:1000,w:230,cls:'noshadow',html:BLD,enter:'soft',din:.5,sfx:null,z:72,float:0});
const ICO={tower:`<svg viewBox="0 0 120 140" width="100%"><ellipse cx="60" cy="30" rx="48" ry="14" fill="#4aa3ff"/><rect x="12" y="30" width="96" height="40" fill="#2a78c8"/><ellipse cx="60" cy="70" rx="48" ry="14" fill="#2a78c8"/><path d="M30 80 L18 135 M90 80 L102 135 M24 110 H96" stroke="#bfe3ff" stroke-width="6"/></svg>`,
  bore:`<svg viewBox="0 0 120 140" width="100%"><rect x="20" y="70" width="80" height="64" rx="6" fill="#5a3b22" stroke="#b07a4a" stroke-width="4"/><path d="M60 20 V75" stroke="#bfe3ff" stroke-width="10"/><rect x="44" y="14" width="40" height="18" rx="4" fill="#3fd0c9"/><ellipse cx="60" cy="134" rx="46" ry="8" fill="#3fd0c9" opacity=".7"/></svg>`,
  tanker:`<svg viewBox="0 0 160 110" width="100%"><rect x="8" y="22" width="100" height="52" rx="26" fill="#ff9a3c"/><rect x="108" y="36" width="44" height="38" rx="8" fill="#ffb26a"/><rect x="118" y="42" width="24" height="14" rx="3" fill="#1a2a3a"/><circle cx="34" cy="82" r="14" fill="#1a1a1a" stroke="#ddd" stroke-width="4"/><circle cx="84" cy="82" r="14" fill="#1a1a1a" stroke="#ddd" stroke-width="4"/><circle cx="132" cy="82" r="14" fill="#1a1a1a" stroke="#ddd" stroke-width="4"/><path d="M48 40 c-6 9 -9 13 -9 17 a9 9 0 0 0 18 0 c0 -4 -3 -8 -9 -17z" fill="#fff"/></svg>`};
[[tC,'tower',300,860,170,'M 330 930 C 400 960, 430 980, 480 1000'],[tB,'bore',290,1290,170,'M 330 1240 C 420 1200, 450 1120, 490 1080'],[tT,'tanker',850,1270,220,'M 790 1220 C 720 1180, 690 1130, 650 1080']].forEach(([tt,ic,x,y,w,d],i)=>{
  A({t0:tt,t1:L(tSrc),x,y,w,cls:'noshadow',html:ICO[ic],enter:'soft',din:.45,sfx:null,z:72,float:0});
  ARROW({t0:tt+.15,t1:L(tSrc),d,color:[BLUE,TEAL,ORG][i],sw:12,drawT:.5,head:false,z:71,sfx:null})});
CAP(q('मिक्स'),L(tSrc),'तीनों का','मिक्स',{c:ORG});
// TDS changes with the source: meter in a glass, the water tints
SKY(L(tSrc),L(tCut));
const tints=[[q('सोर्स'),'#6fb7ff',0],[q('बदलते'),'#d8c47a',1],[q('पानी',Q('बदलते')),'#a8835a',2]];
A({t0:L(tSrc),t1:L(tCut),x:540,y:880,w:420,cls:'noshadow',html:`<div style="position:relative">${GLASS(420,'#6fb7ff')}<svg class="mt" viewBox="0 0 60 300" width="60" style="position:absolute;left:180px;top:-150px"><rect x="8" y="0" width="44" height="240" rx="16" fill="#1d2633" stroke="#9fb3c8" stroke-width="3"/><rect x="18" y="30" width="24" height="50" rx="4" fill="#3fd0c9"/><text x="30" y="62" text-anchor="middle" font-family="P" font-weight="800" font-size="13" fill="#04080f">TDS</text><rect x="24" y="238" width="12" height="60" fill="#9fb3c8"/></svg></div>`,enter:'soft',din:.5,sfx:'water_drop',sfxv:.35,z:60,float:0,
  draw:(t,lt,oo)=>{let col='#6fb7ff';for(const [tt,c] of tints)if(t>=tt)col=c;const r=oo.el.querySelector('.wf');r.setAttribute('fill',col);setFill(oo.el,.62);
    oo.el.querySelector('.mt').style.transform=`translateY(${E.out(clamp((t-q('टीडीएस'))/.5))*90}px)`}});
A({t0:L(tSrc),t1:L(tCut),x:540,y:1180,w:600,cls:'chipw noshadow',html:`<div style="display:flex;justify-content:center;gap:60px">${['tower','bore','tanker'].map((k,i)=>`<div class="si${i}" style="width:110px;height:110px;border-radius:50%;border:3px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;padding:18px">${ICO[k]}</div>`).join('')}</div>`,enter:'soft',din:.5,sfx:null,z:60,float:0,
  draw:(t,lt,oo)=>tints.forEach(([tt],i)=>{let on=t>=tt&&!(tints[i+1]&&t>=tints[i+1][0]);const e=oo.el.querySelector('.si'+i);e.style.borderColor=on?YEL:'rgba(255,255,255,.25)';e.style.opacity=on?1:.45;e.style.boxShadow=on?`0 0 24px ${YEL}`:'none'})});
tints.forEach(([tt])=>sfx(tt,'pop_ui',.3));
CAP(q('टीडीएस'),L(tCut),'सोर्स के साथ बदलता','TDS');

// ================= 2 · CIDCO cut + alternate days (back on the map) =================
CARD(q('नवंबर'),L(tSum),540,700,760,`<div style="font:700 24px/1 P;letter-spacing:3px;color:${ORG}">CIDCO · सूचना</div><div style="display:flex;align-items:baseline;gap:16px;margin-top:14px"><span class="pc" style="font:800 120px/1 P;color:#fff">0%</span><span style="font:800 46px/1.1 P;color:#fff">पानी<br>कटौती</span></div><div style="font:600 28px/1.3 P;color:rgba(255,255,255,.7);margin-top:12px">2 नवंबर 2026 से · सभी CIDCO नोड</div>`,
  {bc:'rgba(255,154,60,.5)',draw:(t,lt,oo)=>{oo.el.querySelector('.pc').textContent=Math.round(15*E.out(clamp((t-q('पंद्रह'))/.6)))+'%'}});
const DAYS=['सोम','मंगल','बुध','गुरु','शुक्र','शनि','रवि'];
CARD(q('एक दिन'),L(tSum),540,1080,820,`<div style="font:700 24px/1 P;letter-spacing:2px;color:#fff;margin-bottom:14px">ULWE · DRONAGIRI</div><div style="display:flex;gap:10px">${DAYS.map((d,i)=>`<div class="dy${i}" style="flex:1;text-align:center;border-radius:14px;padding:12px 0 10px;background:rgba(255,255,255,.05)"><div style="font:600 22px/1 P;color:rgba(255,255,255,.7)">${d}</div><div class="dr" style="font:400 40px/1.3 P">💧</div></div>`).join('')}</div>`,
  {draw:(t,lt,oo)=>DAYS.forEach((d,i)=>{const e=oo.el.querySelector('.dy'+i);const k=clamp((lt-.2-i*.08)/.2);const on=i%2===0;e.style.opacity=.3+.7*k;e.querySelector('.dr').style.opacity=on?k:.15*k;e.style.background=on?'rgba(74,163,255,.18)':'rgba(255,255,255,.04)'})});
sfx(q('एक दिन')+.2,'ticks',.25);
CAP(q('पंद्रह'),q('एक दिन')-.05,'इस नवंबर से','15% कटौती',{c:ORG});
CAP(q('एक दिन'),L(tSum),'उलवे · द्रोणागिरी','एक दिन छोड़कर',{c:ORG});

// ================= 3 · summer tankers → monsoon colour & taste =================
const tMon=Q('मानसून'),tRang=Q('रंग'),t5=Q('लेकिन ज़्यादातर');
A({t0:L(tSum),t1:L(tRang)+.1,x:540,y:960,w:1080,cls:'noshadow',enter:'fade',din:.4,exit:'fade',dout:.3,float:0,z:5,sfx:null,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop class="s1" offset="0" stop-color="#f6a54a"/><stop class="s2" offset="1" stop-color="#f7cf8a"/></linearGradient></defs>
   <rect width="1080" height="1920" fill="url(#sky)"/><circle class="sun" cx="800" cy="470" r="90" fill="#ffd24a"/><rect y="1380" width="1080" height="540" fill="#e9c08a"/>
   <rect x="380" y="640" width="360" height="760" fill="#f4e3c2"/>${[0,1,2,3,4,5,6,7].map(r=>[0,1,2].map(c=>`<rect x="${410+c*110}" y="${680+r*86}" width="70" height="50" fill="#5b7fa8"/>`).join('')).join('')}<rect x="530" y="1300" width="60" height="100" fill="#7a4a2a"/>
   <rect x="610" y="590" width="100" height="60" rx="8" fill="#2a78c8"/><path class="hose" d="M 300 1290 C 330 1000, 480 760, 640 610" fill="none" stroke="#1d2633" stroke-width="12" stroke-dasharray="14 10"/>
   <g class="tk1" transform="translate(80,1220)"><g transform="scale(1.6)">${ICO.tanker.replace('<svg viewBox="0 0 160 110" width="100%">','').replace('</svg>','')}</g></g>
   <g class="tk2" transform="translate(-400,1250)" opacity="0"><g transform="scale(1.3)">${ICO.tanker.replace('<svg viewBox="0 0 160 110" width="100%">','').replace('</svg>','')}</g></g>
   <g class="rain" opacity="0">${(()=>{const R=rnd(9);let s='';for(let i=0;i<90;i++){const x=R()*1080,y=R()*1920;s+=`<line x1="${x}" y1="${y}" x2="${x-14}" y2="${y+46}" stroke="#cfe0f0" stroke-width="3" opacity=".6"/>`}return s})()}</g></svg>`,
  draw:(t,lt,oo)=>{const m=clamp((t-L(tMon))/.6);const s1=oo.el.querySelector('.s1'),s2=oo.el.querySelector('.s2');s1.setAttribute('stop-color',m>.5?'#5d6b7a':'#f6a54a');s2.setAttribute('stop-color',m>.5?'#93a1ae':'#f7cf8a');
    oo.el.querySelector('.sun').style.opacity=1-m;const r=oo.el.querySelector('.rain');r.setAttribute('opacity',m);r.setAttribute('transform',`translate(0,${(t*900)%120})`);
    oo.el.querySelector('.hose').style.strokeDashoffset=-t*80;const k=E.out(clamp((t-q('बढ़'))/.8));const t2=oo.el.querySelector('.tk2');t2.setAttribute('opacity',k>0?1:0);t2.setAttribute('transform',`translate(${lerp(-400,700,k)},1270)`)}});
sfx(q('बढ़'),'whoosh_deep',.2);
CAP(q('गर्मियों'),L(tMon),'गर्मियों में','ज़्यादा टैंकर',{c:ORG,y:430,tk:q('टैंकर',Q('गर्मियों'))});
CAP(L(tMon),L(tRang),'मौसम बदला','मानसून',{y:430});
BG({img:'P02_man_tastes_water.jpg',t0:L(tRang),t1:L(t5),s0:1.04,s1:1.12,fade:.35,filter:'brightness(.92)'});
CAP(q('रंग'),L(t5),'बदल सकता है','रंग और स्वाद');

// ================= 4 · one RO for every water, 1 L : 2-3 L =================
const tAam=Q('और एक आम'),tTo=Q('तो पानी');
SKY(L(t5),L(Q('पहला')));
A({t0:L(t5),t1:q('एक जैसा')+.2,x:540,y:860,w:470,cls:'noshadow',img:'O01_ro_unit_white.png',enter:'soft',din:.5,sfx:null,z:20,float:0,filter:'drop-shadow(0 30px 50px rgba(0,0,0,.6))'});
A({t0:q('एक जैसा'),t1:L(tAam),x:540,y:860,w:560,cls:'noshadow',img:'O02_ro_cutaway.png',enter:'fade',din:.4,sfx:null,z:21,float:0});
CAP(q('हर पानी'),L(tAam),'पानी कोई भी हो','तरीका वही',{tk:q('एक जैसा')});
// comparison card: drinking vs waste
CARD(L(tAam),L(tTo),540,860,860,`<div style="display:flex;gap:40px;justify-content:center">${[['पीने का','#6fb7ff','dr'],['बर्बाद','#a8835a','ws']].map(([lab,c,k])=>`<div style="text-align:center"><div class="${k}">${GLASS(200,c)}</div><div style="font:700 26px/1 P;letter-spacing:2px;color:rgba(255,255,255,.7);margin-top:10px">${lab}</div><div class="${k}n" style="font:800 64px/1.2 P;color:${k==='dr'?'#6fb7ff':ORG}">0 L</div></div>`).join('')}</div>`,
  {draw:(t,lt,oo)=>{const a=E.out(clamp((t-q('एक लीटर'))/.6)),b=E.out(clamp((t-q('दो से तीन'))/1.0));setFill(oo.el.querySelector('.dr'),.3*a);setFill(oo.el.querySelector('.ws'),.9*b);
    oo.el.querySelector('.drn').textContent=(a>.98?'1':a>0?'~'+(a).toFixed(1):'0')+' L';oo.el.querySelector('.wsn').textContent=b>.98?'2-3 L':Math.round(3*b)+' L'}});
sfx(q('एक लीटर'),'water_drop',.35);sfx(q('दो से तीन'),'water_drop',.35);
CAP(q('बर्बाद'),L(tTo),'1 लीटर पीने के लिए','2-3 लीटर बर्बाद',{c:ORG});

// ================= 5 · same way every time? =================
const tP1=Q('पहला');
A({t0:L(tTo),t1:L(tP1),x:540,y:1000,w:760,cls:'chipw noshadow',html:`<div style="display:flex;justify-content:center;gap:70px">${['#6fb7ff','#d8b45a','#9a7752'].map((c,i)=>`<div style="text-align:center"><div class="g${i}">${GLASS(150,c)}</div><div class="ar${i}" style="font:400 70px/1.2 P;color:#fff;opacity:0">↓</div><div class="cy${i}" style="font:400 60px/1 P;color:${YEL};opacity:0">↻</div></div>`).join('')}</div>`,enter:'soft',din:.5,sfx:null,z:30,float:0,
  draw:(t,lt,oo)=>{for(let i=0;i<3;i++){setFill(oo.el.querySelector('.g'+i),.7);const k=clamp((t-q('तरीका')-i*.12)/.3);oo.el.querySelector('.ar'+i).style.opacity=k;const c=oo.el.querySelector('.cy'+i);c.style.opacity=clamp((t-q('एक जैसा',Q('तरीका'))-i*.08)/.3);c.style.transform=`rotate(${t*120}deg)`}}});
TITLE(q('तो पानी'),L(tP1),560,'पानी हर जगह अलग…',{fs:56,col:'#9fd0ff'});
TITLE(q('तरीका'),L(tP1),700,'तरीका एक जैसा क्यों?',{fs:76});

// ================= 6 · value 1: check TDS (BIS 500) =================
const tP2=Q('दूसरा');
SKY(L(tP1)-.1,L(Q('तीसरा'))+.4);
A({t0:q('टीडीएस',Q('पहला')),t1:L(tP2),x:540,y:1080,w:260,cls:'noshadow',html:`<div style="position:relative">${GLASS(260,'#6fb7ff')}<svg class="mt" viewBox="0 0 60 300" width="40" style="position:absolute;left:110px;top:-110px"><rect x="8" y="0" width="44" height="240" rx="16" fill="#1d2633" stroke="#9fb3c8" stroke-width="3"/><rect x="18" y="30" width="24" height="50" rx="4" fill="#3fd0c9"/><rect x="24" y="238" width="12" height="60" fill="#9fb3c8"/></svg></div>`,enter:'soft',din:.5,sfx:null,z:40,float:0,
  draw:(t,lt,oo)=>{setFill(oo.el,.6);oo.el.querySelector('.mt').style.transform=`translateY(${E.out(clamp(lt/.6))*70}px)`}});
CARD(L(tP1),L(tP2),540,700,860,`<div style="display:flex;gap:30px;align-items:center"><svg viewBox="0 0 160 110" width="200"><path d="M15 95 A65 65 0 0 1 145 95" fill="none" stroke="#1f3247" stroke-width="16" stroke-linecap="round"/><path class="ga" d="M15 95 A65 65 0 0 1 145 95" pathLength="1" fill="none" stroke="#4aa3ff" stroke-width="16" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/><line class="nd" x1="80" y1="95" x2="80" y2="42" stroke="#fff" stroke-width="6" stroke-linecap="round" style="transform-origin:80px 95px"/><circle cx="80" cy="95" r="8" fill="#fff"/></svg>
  <div style="flex:1"><div style="font:800 30px/1 P;letter-spacing:3px;color:#fff;margin-bottom:16px">TDS CHECK</div>${[['LOW','#4aa3ff',.35],['MEDIUM','#3fd0c9',.6],['HIGH','#b08a4a',.85]].map(([l,c,w],i)=>`<div style="display:flex;align-items:center;gap:14px;margin:10px 0"><div style="flex:1;height:14px;border-radius:7px;background:#1f3247;overflow:hidden"><i class="bar${i}" style="display:block;height:100%;width:0;background:${c}"></i></div><span style="font:700 20px/1 P;color:rgba(255,255,255,.6);width:96px">${l}</span></div>`).join('')}</div></div>
  <div class="bis" style="margin-top:22px;padding:16px 20px;border-radius:16px;background:rgba(255,194,26,.12);border:2px solid ${YEL};font:800 40px/1.2 P;color:#fff;opacity:0">BIS: <span style="color:${YEL}">500 mg/L</span> तक ठीक</div>`,
  {draw:(t,lt,oo)=>{const a=E.out(clamp((t-q('टीडीएस',Q('पहला')))/1.0));oo.el.querySelector('.ga').style.strokeDashoffset=1-.55*a;oo.el.querySelector('.nd').style.transform=`rotate(${-90+100*a}deg)`;
    [0,1,2].forEach(i=>oo.el.querySelector('.bar'+i).style.width=(E.out(clamp((t-q('टीडीएस',Q('पहला'))-.2-i*.15)/.5))*[.35,.6,.85][i]*100)+'%');const b=oo.el.querySelector('.bis');const k=E.out(clamp((t-q('पाँच सौ'))/.4));b.style.opacity=k;b.style.transform=`translateY(${(1-k)*20}px)`}});
sfx(q('टीडीएस',Q('पहला')),'ticks',.25);sfx(q('पाँच सौ'),'pop_ui',.4);
CAP(q('पहला'),L(tP2),'पहला','TDS चेक करें',{yellow:true,tk:q('चेक')});

// ================= 7 · value 2: which purification =================
const tP3=Q('तीसरा'),tUp=Q('ऊपर',Q('यूवी'));
A({t0:L(tP2),t1:L(tP3),x:540,y:640,w:420,cls:'chipw noshadow',html:`<div style="position:relative;width:360px;height:360px;margin:0 auto"><svg viewBox="0 0 200 200" width="360" style="position:absolute;inset:0"><circle cx="100" cy="100" r="88" fill="#05080e" stroke="${YEL}" stroke-width="6" style="filter:drop-shadow(0 0 18px rgba(255,194,26,.55))"/>${Array.from({length:36},(_,i)=>`<line x1="100" y1="18" x2="100" y2="${i%3?24:30}" stroke="#fff" stroke-width="2" transform="rotate(${i*10} 100 100)" opacity=".6"/>`).join('')}</svg><div class="dt" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 40px/1.2 P;color:#fff;text-align:center"></div></div>`,enter:'soft',din:.5,sfx:null,z:60,float:0,
  draw:(t,lt,oo)=>{oo.el.querySelector('.dt').innerHTML=t>=q('ऊपर',Q('यूवी'))?'<span style="font-size:22px;letter-spacing:3px;opacity:.7">TDS</span>500+':'<span style="font-size:22px;letter-spacing:3px;opacity:.7">TDS</span>कम';oo.el.querySelector('svg').style.transform=`rotate(${t*20}deg)`}});
const MODES=[['TDS कम','UV / UF',q('यूवी')],['TDS 500+','RO',q('ऊपर',Q('यूवी'))]];
A({t0:q('दूसरा'),t1:L(tP3),x:540,y:1040,w:780,cls:'noshadow',html:`<div>${MODES.map(([a,b],i)=>`<div class="md${i}" style="display:flex;justify-content:space-between;align-items:center;margin:12px 0;padding:18px 26px;border-radius:14px;border:2px solid rgba(255,255,255,.15);background:rgba(13,23,38,.85);font:800 40px/1 P;color:#fff"><span>${a} → ${b}</span><span class="au" style="font:800 22px/1 P;opacity:0">AUTO ✓</span></div>`).join('')}</div>`,enter:'soft',din:.5,sfx:null,z:60,float:0,
  draw:(t,lt,oo)=>MODES.forEach(([,,tt],i)=>{const on=t>=tt&&!(MODES[i+1]&&t>=MODES[i+1][2]);const e=oo.el.querySelector('.md'+i);e.style.background=on?YEL:'rgba(13,23,38,.85)';e.style.color=on?INK:'#fff';e.style.borderColor=on?YEL:'rgba(255,255,255,.15)';e.querySelector('.au').style.opacity=on?1:0})});
MODES.forEach(([,,tt])=>sfx(tt,'pop_ui',.4));
A({t0:q('यूवी')+.3,t1:L(tUp),x:540,y:1290,w:700,cls:'chipw noshadow',html:`<div style="font:600 32px/1.3 P;color:#9fd0ff">💧 मिनरल्स भी बचे रहते हैं</div>`,enter:'soft',din:.5,sfx:null,z:60,float:0});
CAP(q('दूसरा'),L(tP3),'दूसरा','सही तरीका चुनें',{yellow:true,y:1460});

// ================= 8 · value 3: before booking a flat (back on the map at Ulwe) =================
const tWhy=Q('क्योंकि');
// 6 places across Navi Mumbai, each its own colour, map-pin icons drop one by one (user note #4: not just one location)
const tAskQ=Q('पूछिए');
const SIX=[['Vashi','VASHI','NMMC','#4aa3ff'],['Nerul','NERUL','NMMC','#3fd0c9'],['Belapur','BELAPUR','NMMC','#8fb8ff'],['Kharghar','KHARGHAR','CIDCO','#c58bff'],['Taloja','TALOJA','CIDCO','#ff9a3c'],['Ulwe','ULWE','CIDCO','#ffc21a']];
const tPins=Q('नवी',Q('तीसरा'));
const OV6=[];SIX.forEach(([k,name,body,c],i)=>{const [x,y]=P_(k),t0=L(tPins)+i*.32;
  OV6.push({k:'circle',x,y,r:70,c:body==='NMMC'?BLUE:ORG,t0,t1:L(tAskQ)});
  OV6.push({k:'mpin',x,y,c,t0});
  OV6.push({k:'label',x:x+(k==='Taloja'||k==='Kharghar'?160:-165),y:y+12,txt:name,fs:36,t0:t0+.1,t1:L(tAskQ)});
  sfx(t0,'pop_ui',.28)});
OV6.push({k:'dim',t0:L(tAskQ),a:.62});
MAP(L(tP3),L(tWhy)+.2,[[0,1190,1460,.66],[tPins,1190,1460,.70,3]],OV6);
HUD(L(tP3),L(tWhy));
const QS=[['पानी: CIDCO या नगर निगम?',q('पानी सिडको'),q('निगम',Q('पानी सिडको'))],['टैंकर पर हर महीने कितना खर्च?',q('टैंकर पर'),q('खर्च',Q('टैंकर पर'))]];
CARD(L(tAskQ),L(tWhy),540,860,880,`<div style="font:800 32px/1.2 P;color:${YEL};margin-bottom:12px">फ़्लैट बुकिंग से पहले पूछें</div>${QS.map(([s],i)=>`<div class="qq${i}" style="display:flex;align-items:center;gap:18px;padding:16px 4px;border-top:1px solid rgba(255,255,255,.1);opacity:.25"><i class="cb" style="width:44px;height:44px;flex:none;border-radius:10px;border:3px solid rgba(255,255,255,.6);font:900 30px/40px P;color:${INK};text-align:center;font-style:normal"></i><span style="font:700 38px/1.25 P;color:#fff">${s}</span></div>`).join('')}`,
  {bc:'rgba(255,194,26,.45)',draw:(t,lt,oo)=>QS.forEach(([,a,b],i)=>{const e=oo.el.querySelector('.qq'+i);e.style.opacity=t>=a?1:.25;const c=e.querySelector('.cb');const k=t>=b;c.textContent=k?'✓':'';c.style.background=k?YEL:'none';c.style.borderColor=k?YEL:'rgba(255,255,255,.6)'})});
QS.forEach(([,a,b])=>{sfx(a,'pop_ui',.3);sfx(b,'pop_ui',.45)});
CAP(q('तीसरा'),L(tWhy),'तीसरा · सबसे ज़रूरी','बुकिंग से पहले पूछें',{yellow:true,y:1440,tk:q('बुकिंग')});

// ================= 9 · insight: EMI + water =================
const tAsk=Q('आपकी');
SKY(L(tWhy),L(tAsk));
CARD(L(tWhy),L(tAsk),540,800,860,`<div style="display:flex;justify-content:space-between;align-items:center"><span style="font:800 24px/1 P;letter-spacing:2px;color:${INK};background:${YEL};border-radius:999px;padding:10px 18px 7px">असली खर्च · हर महीना</span></div>
  <div style="margin-top:26px;font:700 30px/1 P;color:#fff">EMI</div><div style="height:46px;border-radius:12px;background:#1f3247;margin-top:10px;overflow:hidden"><i class="b1" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#2a78c8,#4aa3ff)"></i></div>
  <div style="margin-top:22px;font:700 30px/1 P;color:#fff">+ पानी / टैंकर</div><div style="height:46px;border-radius:12px;background:#1f3247;margin-top:10px;overflow:hidden"><i class="b2" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#c9702a,#ff9a3c)"></i></div>
  <div style="display:flex;justify-content:space-between;margin-top:24px">${Array.from({length:12},(_,i)=>`<i class="m${i}" style="width:16px;height:16px;border-radius:50%;background:#1f3247"></i>`).join('')}</div><div style="font:600 20px/1 P;color:rgba(255,255,255,.5);margin-top:10px;text-align:center">हर महीने · हर साल</div>`,
  {draw:(t,lt,oo)=>{oo.el.querySelector('.b1').style.width=(E.out(clamp((t-q('ईएमआई'))/.7))*100)+'%';const k=E.out(clamp((t-q('हर महीने का'))/.7));oo.el.querySelector('.b2').style.width=(k*42)+'%';
    for(let i=0;i<12;i++)oo.el.querySelector('.m'+i).style.background=t>=q('हर महीने का')+.3+i*.08?ORG:'#1f3247'}});
sfx(q('ईएमआई'),'pop_ui',.35);sfx(q('हर महीने का'),'ticks',.25);
CAP(q('असली'),L(tAsk),'फ़्लैट का असली खर्च','EMI + पानी',{yellow:true,y:1320,tk:q('ईएमआई')});

// ================= 10 · CTA =================
const tOut=Q('ऐसी');
BG({img:'P03_pour_glass.jpg',t0:L(tAsk),t1:END+1,s0:1.12,s1:1.02,fade:.4,filter:t=>`brightness(${t>L(tOut)?.4:.72})`});
sfx(L(tAsk),'water_drop',.3);
CARD(L(tAsk),L(tOut),540,620,880,`<div style="text-align:center;font:800 50px/1.3 P;color:#fff">आपकी सोसाइटी में पानी<br><span style="color:${YEL}">कहाँ से आता है?</span></div><div style="display:flex;justify-content:center;gap:16px;margin-top:22px">${[['CIDCO',BLUE],['NMMC',TEAL],['टैंकर',ORG]].map(([l,c],i)=>`<span class="ch${i}" style="font:800 32px/1 P;color:#fff;border:3px solid ${c};border-radius:999px;padding:14px 26px 10px;opacity:0">${l}</span>`).join('')}</div>`,
  {draw:(t,lt,oo)=>[0,1,2].forEach(i=>{oo.el.querySelector('.ch'+i).style.opacity=clamp((t-q('आता',Q('आपकी'))-i*.12)/.3)})});
COMMENT_BOX(q('कमेंट'),L(tOut)-.05,q('कमेंट')+.05,Q('बताइए'),'उलवे · टैंकर 😓',{y:1300,typeDur:.4,placeholder:'Comment करें...'});
A({t0:L(tOut),t1:END+1,x:540,y:860,w:740,cls:'noshadow',html:`<div style="background:#fbf7ee;border-radius:30px;padding:44px 56px 38px;box-shadow:0 20px 50px rgba(0,0,0,.55)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`,enter:'scaleIn',din:.5,sfx:'pop_ui',sfxv:.3,z:50,float:0});
TITLE(L(tOut),END+1,500,'ऐसी ही रियल एस्टेट जानकारी के लिए',{fs:44});
FOLLOW_FLIP(q('पेज'),END+1,Q('फ़ॉलो'),{y:1200,col:BLUE,label:'हमारे पेज को Follow करें →'});
A({t0:Q('फ़ॉलो')+.3,t1:END+1,x:540,y:1400,w:980,cls:'chipw',enter:'fade',din:.4,float:0,z:40,sfx:null,html:`<div style="font:600 21px/1.5 P;color:rgba(255,255,255,.85)">* CIDCO सूचना: 15% कटौती, 2 Nov 2026 · BIS IS 10500 (TDS 500 mg/L) · NMMC: मोरबे धरण<br>सर्वसाधारण जानकारी · पानी की जाँच लैब से भी कराएँ · Map © OpenStreetMap</div>`});

// one sound per beat: nothing within 0.15 s of another (the stronger one stays)
{const PRI={whoosh_deep:2,typing:2,water_drop:2,click:2};const k=[];
 for(const x of SFX.slice().sort((a,b)=>a.t-b.t)){const l=k[k.length-1];if(l&&x.t-l.t<.15){if((PRI[x.type]||1)>(PRI[l.type]||1))k[k.length-1]=x}else k.push(x)}
 SFX.length=0;SFX.push(...k);}
}
