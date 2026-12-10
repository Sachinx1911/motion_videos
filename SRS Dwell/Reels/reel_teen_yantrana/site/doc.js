// DOCUMENTARY theme helpers (reference: research/reference_styles/documentary_inflation).
// Look: flat paper backgrounds (ivory / tan / pale blue / navy), thin hand-drawn ink lines that DRAW themselves, small spaced labels with an
// underline, one big serif number, price tags, calendars, newspaper pages. Calm motion, one idea per beat, lots of empty space.
const DOC={ivory:'#ECEADF',tan:'#CDB48C',blue:'#CBD3EA',navy:'#0B1424',ink:'#2B1E16',red:'#C8323C',bl:'#2F5BEA',gold:'#E6CF8F',cream:'#F5F1E4',mut:'#8C867A'};
const SERIF="Didot,'Bodoni 72','Playfair Display',PF,serif"; // single quotes only: this goes inside style="..."
const dev=s=>/[ऀ-ॿ]/.test(s);
let DOCBG=[];const docInk=t=>{let c=DOC.ivory;for(const b of DOCBG)if(t>=b.t0)c=b.col;return c===DOC.navy?'#F3F0E6':DOC.ink};
// items leave 0.12 s BEFORE their end time, so nothing ghosts over the next paper colour (papers themselves, z:1, cross-cut)
const DA=o=>{o=Object.assign({enter:'fade',exit:'fade',din:.22,dout:.1,float:0,sfx:null,cls:'noshadow',z:20},o);if(o.z!==1&&o.t1-o.t0>.5)o.t1-=.12;return A(o)};
// full-screen paper. Changing paper = the "cut" between ideas.
function PAPER(t0,t1,col){t0-=.12;t1-=.12; // paper turns 0.12 s before the spoken cue, together with the first item of the new idea
  DOCBG.push({t0,col});DOCBG.sort((a,b)=>a.t0-b.t0);const lite={[DOC.ivory]:'#F4F2E9',[DOC.tan]:'#D8C19B',[DOC.blue]:'#DCE2F3',[DOC.navy]:'#101B30','#F6F5F1':'#FFFFFF'}[col]||col;
  return DA({t0,t1,x:540,y:960,w:1080,z:1,din:.1,dout:.1,html:`<div style="width:1180px;height:2020px;margin:-50px 0 0 -50px;background:radial-gradient(ellipse 75% 55% at 50% 38%,${lite},${col} 90%)"></div>`})}
// small spaced label with an underline that draws from the left
function LABEL(t0,t1,y,txt,o={}){const col=o.col||docInk(t0),fs=o.fs||46;return DA(Object.assign({t0,t1,x:o.x||540,y,w:1000,cls:'chipw noshadow',z:30,
  html:`<div style="display:inline-block;font:600 ${fs}px/1.2 P;letter-spacing:${dev(txt)?'.03em':'.16em'};text-transform:uppercase;color:${col};padding-bottom:10px;position:relative">${txt}<i class="ul" style="position:absolute;left:0;right:0;bottom:0;height:4px;background:${o.ul||col};transform:scaleX(0);transform-origin:0 50%"></i></div>`,
  enter:'up',din:.3,draw:(t,lt,oo)=>{oo.el.querySelector('.ul').style.transform=`scaleX(${E.out(clamp((lt-.15)/.45))})`}},o))}
const SUB=(t0,t1,y,txt,o={})=>DA(Object.assign({t0,t1,x:o.x||540,y,w:o.w||900,cls:'chipw noshadow',z:30,enter:'up',din:.3,html:`<div style="font:600 ${o.fs||30}px/1.3 P;letter-spacing:${dev(txt)?'.02em':'.14em'};text-transform:uppercase;color:${o.col||docInk(t0)}">${txt}</div>`},o));
// the one big number of the beat. o.cnt={from,to,dur,fmt} counts up (engine already owns the name o.count)
function BIGNUM(t0,t1,y,txt,o={}){const col=o.col||DOC.red;return DA(Object.assign({t0,t1,x:o.x||540,y,w:1040,cls:'chipw noshadow',z:32,enter:'up',din:.35,
  html:`<div class="n" style="font:${o.sans?'800':'700'} ${o.fs||190}px/1 ${o.sans?'P':SERIF};color:${col};letter-spacing:-.01em">${txt}</div>`,
  draw:o.cnt?(t,lt,oo)=>{const c=o.cnt,v=lerp(c.from,c.to,E.out(clamp(lt/(c.dur||.9))));oo.el.querySelector('.n').textContent=c.fmt(v)}:undefined},o))}
// line icons: each shape draws its outline, then the fill comes in
const ICONS={
 house:[['M30 96 L100 34 L170 96 V176 H30 Z','#F3ECD6'],['M86 176 V128 H116 V176',null],['M48 112 H72 V136 H48 Z','#D9DEEA']],
 building:[['M50 28 H150 V176 H50 Z','#F3ECD6'],['M72 52 H92 V72 H72 Z M108 52 H128 V72 H108 Z M72 88 H92 V108 H72 Z M108 88 H128 V108 H108 Z M72 124 H92 V144 H72 Z M108 124 H128 V144 H108 Z','#D9DEEA'],['M90 176 V156 H110 V176',null]],
 bank:[['M18 82 L100 30 L182 82 Z','#EEF1FA'],['M34 82 H166 V170 H34 Z','#FFFFFF'],['M60 92 V162 M86 92 V162 M114 92 V162 M140 92 V162',null]],
 key:[['M62 100 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0','#E6CF8F'],['M92 100 H176 M150 100 V124 M172 100 V130',null]],
 receipt:[['M40 26 H160 V166 l-15 -11 l-15 11 l-15 -11 l-15 11 l-15 -11 l-15 11 l-15 -11 l-15 11 Z','#FFFFFF'],['M64 58 H136 M64 78 H136',null]],
 doc:[['M46 22 H134 L158 46 V178 H46 Z','#F5F1E4'],['M134 22 V46 H158',null],['M66 78 H138 M66 100 H138 M66 122 H138 M66 144 H112',null]],
 coins:[['M40 150 a60 18 0 1 0 120 0 a60 18 0 1 0 -120 0 M40 150 V132 M160 150 V132','#E6CF8F'],['M40 122 a60 18 0 1 0 120 0 a60 18 0 1 0 -120 0 M40 122 V104 M160 122 V104','#E6CF8F'],['M40 94 a60 18 0 1 0 120 0 a60 18 0 1 0 -120 0','#EFDDA6']],
 lock:[['M48 92 H152 V172 H48 Z','#E6CF8F'],['M70 92 V66 a30 30 0 0 1 60 0 V92',null],['M100 122 V146',null]],
 up:[['M100 24 L152 86 H120 V176 H80 V86 H48 Z','#C8323C']],
 down:[['M100 176 L152 114 H120 V24 H80 V114 H48 Z','#C8323C']]};
function ICON(t0,t1,x,y,w,name,o={}){const dark=docInk(t0)!==DOC.ink,ink=o.ink||(dark?'#F3F0E6':DOC.ink),sh=(ICONS[name]||[]).map(([d,f])=>[d,f&&dark&&name!=='up'&&name!=='down'?'rgba(243,240,230,.10)':f]);
  return DA(Object.assign({t0,t1,x,y,w,z:25,html:`<svg viewBox="0 0 200 200" width="${w}" height="${w}" style="overflow:visible;display:block">${sh.map(([d,f])=>(f?`<path class="fl" d="${d}" fill="${f}" opacity="0"/>`:'')+`<path class="st" d="${d}" pathLength="1" fill="none" stroke="${name==='up'||name==='down'?'none':ink}" stroke-width="${o.sw||4}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('')}${o.label?`<text class="fl" opacity="0" x="100" y="${o.ly||118}" text-anchor="middle" font-family="P" font-weight="800" font-size="${o.ls||44}" fill="${ink}">${o.label}</text>`:''}</svg>`,
   draw:(t,lt,oo)=>{const st=oo.el.querySelectorAll('.st'),n=st.length;st.forEach((p,i)=>{p.style.strokeDashoffset=1-E.inout(clamp((lt-i*.18)/(o.dur||.55)))});oo.el.querySelectorAll('.fl').forEach((p,i)=>{p.setAttribute('opacity',clamp((lt-.35-i*.12)/.3))})}},o))}
// price tag hanging on a string; swings a little when it lands
function TAG(t0,t1,x,y,txt,o={}){const bg=o.col||DOC.red;return DA(Object.assign({t0,t1,x,y,w:560,cls:'chipw noshadow',z:34,enter:'drop',din:.45,
  html:`<div style="display:inline-block;position:relative;transform-origin:70% -40px"><i style="position:absolute;left:70%;top:-46px;width:3px;height:50px;background:${DOC.ink}"></i><div style="background:${bg};color:#fff;font:800 ${o.fs||52}px/1 P;padding:20px 30px 15px;border-radius:10px;box-shadow:0 6px 0 rgba(0,0,0,.12)">${txt}</div></div>`,
  fn:(t,lt)=>({r:(o.rot===undefined?8:o.rot)+16*Math.sin(lt*7)*Math.exp(-lt*2.2)})},o))}
// tear-off calendar
const CAL=(t0,t1,x,y,top,num,o={})=>DA(Object.assign({t0,t1,x,y,w:o.w||300,z:26,enter:'pop',din:.35,html:`<div style="border:5px solid ${DOC.ink};border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 8px 0 rgba(0,0,0,.10);position:relative"><i style="position:absolute;left:22%;top:-14px;width:5px;height:28px;background:${DOC.ink}"></i><i style="position:absolute;right:22%;top:-14px;width:5px;height:28px;background:${DOC.ink}"></i>
  <div style="background:${DOC.red};color:#fff;font:700 ${dev(top)?40:38}px/1 P;letter-spacing:${dev(top)?'0':'.14em'};text-align:center;padding:22px 0 16px">${top}</div><div class="n" style="font:800 130px/1.25 P;color:${DOC.ink};text-align:center">${num}</div></div>`},o));
// newspaper page: masthead, headline, one big red number, grey text lines that write in
function NEWS(t0,t1,y,d,o={}){return DA(Object.assign({t0,t1,x:540,y,w:o.w||700,z:24,enter:'rise',din:.5,rot:-2,
  html:`<div style="background:${DOC.cream};border:3px solid #8f897c;box-shadow:10px 14px 0 rgba(0,0,0,.08);padding:44px 44px 60px;text-align:center;color:${DOC.ink}">
   <div style="font:700 44px/1.1 ${SERIF};letter-spacing:.12em">${d.mast||'THE DAILY REALTY'}</div><div style="border-top:5px solid ${DOC.ink};border-bottom:2px solid ${DOC.ink};height:5px;margin:14px 0 10px"></div>
   <div style="font:italic 400 24px/1.2 PF,serif">${d.date||''}</div><div class="hd" style="font:700 ${d.hs||50}px/1.3 P;margin-top:26px;opacity:0">${d.head||''}</div>
   <div class="n" style="font:700 ${d.ns||200}px/1.05 ${SERIF};color:${DOC.red};margin-top:8px;opacity:0">${d.num||''}</div>
   <div style="margin-top:34px">${[100,100,62,100,100,62,100].map(w=>`<i class="ln" style="display:block;height:9px;background:#cfcbbf;margin-bottom:22px;width:${w}%;transform:scaleX(0);transform-origin:0 50%"></i>`).join('')}</div></div>`,
  draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s),th=(d.tHead??t0+.5)-t0,tn=(d.tNum??t0+1.1)-t0;q('.hd').style.opacity=clamp((lt-th)/.25);const n=q('.n');n.style.opacity=clamp((lt-tn)/.2);n.style.transform=`scale(${1+.25*Math.exp(-Math.max(0,lt-tn)*7)})`;
   oo.el.querySelectorAll('.ln').forEach((l,i)=>{l.style.transform=`scaleX(${E.out(clamp((lt-tn-.25-i*.07)/.3))})`})}},o))}
// line chart that draws itself; last point gets a dot. pts = values, any scale
function LINE(t0,t1,x,y,w,h,pts,o={}){const mn=Math.min(...pts),mx=Math.max(...pts),col=o.col||DOC.red,ink=docInk(t0);const P=pts.map((v,i)=>[i/(pts.length-1)*w,h-(v-mn)/(mx-mn||1)*h]);
  return DA(Object.assign({t0,t1,x,y,w,z:24,html:`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="overflow:visible;display:block">${o.base===false?'':`<path d="M0 ${h+40} H${w}" stroke="${ink}" stroke-width="3" fill="none"/>`}
   <path class="st" d="M${P.map(p=>p.join(' ')).join(' L')}" pathLength="1" fill="none" stroke="${col}" stroke-width="${o.sw||7}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/><circle class="dot" r="14" fill="${col}" cx="${P[0][0]}" cy="${P[0][1]}"/></svg>`,
   draw:(t,lt,oo)=>{const p=E.inout(clamp((lt-.1)/(o.dur||1.4))),st=oo.el.querySelector('.st');st.style.strokeDashoffset=1-p;const L=st.getTotalLength(),q=st.getPointAtLength(L*p),d=oo.el.querySelector('.dot');d.setAttribute('cx',q.x);d.setAttribute('cy',q.y)}},o))}
// thermometer that fills from one value to another; dashed limit line
function THERMO(t0,t1,x,y,d,o={}){const H=d.h||560,ink=docInk(t0),f=v=>v/d.max*H;return DA(Object.assign({t0,t1,x,y,w:260,z:24,
  html:`<div style="position:relative;width:260px;height:${H+90}px"><div style="position:absolute;left:112px;top:0;width:36px;height:${H}px;border:4px solid ${ink};border-bottom:0;border-radius:18px 18px 0 0;box-sizing:border-box"></div>
   <div class="fill" style="position:absolute;left:122px;bottom:80px;width:16px;height:0;background:${DOC.red};border-radius:8px 8px 0 0"></div><div style="position:absolute;left:98px;bottom:0;width:64px;height:64px;border-radius:50%;background:${DOC.red};border:4px solid ${ink};box-sizing:border-box"></div>
   ${d.limit?`<div style="position:absolute;left:20px;right:60px;bottom:${80+f(d.limit)}px;border-top:4px dashed ${DOC.red}"></div><div style="position:absolute;left:0;bottom:${92+f(d.limit)}px;font:700 22px/1 P;letter-spacing:.1em;color:${DOC.red}">${d.limitTxt||''}</div>`:''}
   <div class="v" style="position:absolute;left:0;right:0;top:-74px;text-align:center;font:800 54px/1 P;color:${ink}"></div></div>`,
  draw:(t,lt,oo)=>{const v=lerp(d.from,d.to,E.inout(clamp((lt-.3)/(d.dur||2.2))));oo.el.querySelector('.fill').style.height=f(v)+'px';const e=oo.el.querySelector('.v');e.textContent=(d.fmt||(n=>n.toFixed(2)+'%'))(v);e.style.color=d.limit&&v>=d.limit?DOC.red:ink}},o))}
// blue "look here" ring
const RING=(t0,t1,x,y,o={})=>DA(Object.assign({t0,t1,x,y,w:120,z:40,enter:'pop',din:.25,html:`<div style="width:120px;height:120px;border-radius:50%;border:10px solid ${DOC.bl};box-sizing:border-box;background:rgba(255,255,255,.75)"></div>`,fn:(t,lt)=>({s:1+.08*Math.sin(lt*6)})},o));
// small logo, top-left inside the safe zone
const DOCLOGO=(t1)=>DA({t0:-.2,t1,x:190,y:300,w:150,z:600,din:.01,html:`<img class="lg" src="a/logo_white.png" style="width:150px;display:block">`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.lg').style.filter=docInk(t)===DOC.ink?'brightness(0) opacity(.72)':'none'}}); // dark ink logo on light paper, white on navy
// ---- added for reel_sona_emi_don_tarkha ----
ICONS.goldbar=[['M62 66 H138 L178 142 H22 Z','#E6CF8F'],['M22 142 H178 V154 H22 Z','#CFB36A'],['M54 100 H146 L156 126 H44 Z',null]];
// "cause -> effect" row: left text, arrow that draws, right text in red (down) or green (up)
function DROW(t0,t1,y,l,r,good,o={}){const ink=docInk(t0),tr=(o.tr??t0+.9)-t0,col=good?'#1F9D61':DOC.red;return DA(Object.assign({t0,t1,x:540,y,w:900,z:28,enter:'up',din:.3,
  html:`<div style="display:flex;align-items:center;gap:22px;border-bottom:3px solid ${ink};padding:0 6px 18px"><div style="flex:none;font:700 48px/1.2 P;color:${ink};text-align:left;white-space:nowrap">${l}</div><div class="ar" style="flex:none;width:96px;height:6px;background:${ink};transform:scaleX(0);transform-origin:0 50%;position:relative"><i style="position:absolute;right:-2px;top:-11px;border:14px solid transparent;border-left:20px solid ${ink};border-right:0"></i></div><div class="rr" style="flex:1;font:800 46px/1.2 P;color:${col};text-align:right;opacity:0;white-space:nowrap">${r} ${good?'▲':'▼'}</div></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.ar').style.transform=`scaleX(${E.out(clamp((lt-tr+.35)/.35))})`;const e=oo.el.querySelector('.rr');e.style.opacity=clamp((lt-tr)/.2);e.style.transform=`scale(${1+.2*Math.exp(-Math.max(0,lt-tr)*7)})`}},o))}

// ---- added for reel_teen_yantrana ----
ICONS.muni=[['M100 6 V44',null],['M30 84 L100 50 L170 84 Z','#EEF1FA'],['M70 62 A30 22 0 0 1 130 62',null],['M36 84 H164 V172 H36 Z','#FFFFFF'],['M56 96 V160 M82 96 V160 M118 96 V160 M144 96 V160',null],['M88 172 V130 H112 V172',null],['M24 176 H176',null]];
ICONS.person=[['M100 62 m-30 0 a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0','#D9DEEA'],['M40 180 C40 116 160 116 160 180 Z','#D9DEEA']];
ICONS.builder=[['M100 70 m-28 0 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0','#D9DEEA'],['M64 58 A36 34 0 0 1 136 58 Z M56 60 H144','#E6CF8F'],['M40 180 C40 118 160 118 160 180 Z','#D9DEEA']];
ICONS.scale=[['M100 30 V168 M60 172 H140',null],['M30 60 H170',null],['M30 60 L10 112 H50 Z','#E6CF8F'],['M170 60 L150 112 H190 Z','#E6CF8F']];
