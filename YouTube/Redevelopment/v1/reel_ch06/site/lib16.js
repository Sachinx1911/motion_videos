// Look A (navy + gold, white text) helpers for the 16:9 long video. Shared by every chapter: edit here, then run tools/sync_engine.py.
// Rules: every element starts at its spoken word minus LEAD; one soft fade-rise entrance; nothing floats, bounces or loops.
const LEAD=.12;
const C={gold:'#E9C46A',goldD:'#C9A040',blue:'#7FB7FF',mu:'rgba(255,255,255,.70)',ok:'#5EE0A0',bad:'#FF8A7A',card:'rgba(255,255,255,.07)',line:'rgba(255,255,255,.22)',navy:'#0a1530'};
const G=s=>`<span style="color:${C.gold}">${s}</span>`;
const q=(ph,after)=>Q(ph,after)-LEAD;            // element start for a spoken phrase
const rise=(d=.5,px=34)=>(t,lt)=>({dy:(1-E.out(clamp(lt/d)))*px});
function S(o){return A(Object.assign({enter:'fade',din:.42,exit:'fade',dout:.35,float:0,fn:rise()},o))}   // soft element
// text block. x = left edge (align left), centre (center) or right edge (right); y = vertical centre
function TX(t0,t1,x,y,html,o={}){const {size=56,weight=700,w=1000,align='left',color='#fff',lh=1.22}=o;
  return S(Object.assign({t0,t1,x:align==='left'?x+w/2:align==='right'?x-w/2:x,y,w,html:`<div style="font:${weight} ${size}px/${lh} P;text-align:${align};color:${color}">${html}</div>`},o.o||{}))}
// glass panel, centre x,y
function PANEL(t0,t1,x,y,w,h,o={}){return S(Object.assign({t0,t1,x,y,w,z:5,html:`<div style="height:${h}px;border-radius:28px;background:${o.bg||C.card};box-shadow:inset 0 0 0 1.5px ${o.edge||'rgba(255,255,255,.13)'}"></div>`},o.o||{}))}
// line icons (64 box, stroke only)
const ICP={
 q:'<path d="M23 24a9 9 0 1 1 13 8c-3 2-4 4-4 7"/><circle cx="32" cy="47" r="1.6" fill="currentColor"/>',
 cal:'<rect x="12" y="16" width="40" height="36" rx="5"/><path d="M12 27h40M22 11v9M42 11v9M22 36h6M36 36h6M22 44h6"/>',
 flag:'<path d="M18 54V12M18 14h26l-6 9 6 9H18"/>',
 doc:'<path d="M18 8h20l10 10v38H18z"/><path d="M38 8v10h10M25 30h16M25 38h16M25 46h10"/>',
 pmc:'<circle cx="32" cy="20" r="8"/><path d="M16 54c0-10 7-17 16-17s16 7 16 17"/><path d="M27 40l5 6 5-6"/>',
 builder:'<path d="M12 34a20 20 0 0 1 40 0"/><path d="M8 34h48v6H8zM27 14v12M37 14v12"/><path d="M20 44v4a12 12 0 0 0 24 0v-4"/>',
 pen:'<path d="M14 8h26l8 8v40H14z"/><path d="M22 24h18M22 32h18M22 46c4-6 6 4 9-1s5 3 9 0"/>',
 door:'<path d="M18 56V10h28v46M12 56h40"/><circle cx="39" cy="34" r="2" fill="currentColor"/>',
 key:'<circle cx="22" cy="32" r="10"/><path d="M32 32h24M46 32v8M54 32v6"/><circle cx="22" cy="32" r="2.5"/>',
 people:'<circle cx="22" cy="24" r="6"/><circle cx="42" cy="24" r="6"/><path d="M10 48c0-8 5-13 12-13s12 5 12 13M30 48c0-8 5-13 12-13s12 5 12 13"/>',
 audit:'<path d="M10 54V20l14-8v42M24 54V26h14v8"/><path d="M15 24h4M15 32h4M15 40h4"/><circle cx="42" cy="42" r="9"/><path d="M49 49l8 8"/>',
 rupee:'<circle cx="32" cy="32" r="22"/><path d="M24 22h16M24 29h16M36 22c0 8-6 9-12 9l12 13"/>',
 scale:'<path d="M32 10v44M20 54h24M14 20h36"/><path d="M14 20l-7 16a7 7 0 0 0 14 0zM50 20l-7 16a7 7 0 0 0 14 0z"/>',
 bldg:'<path d="M14 56V14h24v42M38 28h12v28M8 56h48"/><path d="M21 22h4M29 22h4M21 31h4M29 31h4M21 40h4M29 40h4M43 36h3M43 44h3"/>',
 home:'<path d="M8 30L32 10l24 20"/><path d="M14 26v28h36V26M27 54V38h10v16"/>',
 group:'<path d="M6 56V30h16v26M24 56V16h16v40M42 56V26h16v30M2 56h60"/>',
 cluster:'<path d="M4 56V34h12v22M18 56V22h12v34M34 56V28h12v28M48 56V18h12v38M2 56h60"/><path d="M8 16h48" stroke-dasharray="3 5"/>',
 self:'<circle cx="32" cy="18" r="7"/><path d="M18 50c0-9 6-16 14-16s14 7 14 16"/><path d="M10 56h44"/>',
 warn:'<path d="M32 8L58 54H6z"/><path d="M32 26v14"/><circle cx="32" cy="46" r="1.6" fill="currentColor"/>',
 pin:'<path d="M32 58S14 38 14 26a18 18 0 0 1 36 0c0 12-18 32-18 32z"/><circle cx="32" cy="26" r="6"/>',
 wrench:'<path d="M40 10a12 12 0 0 0-11 17L10 46l8 8 19-19a12 12 0 0 0 16-15l-8 8-7-7 8-8a12 12 0 0 0-6-3z"/>',
 crane:'<path d="M18 56V10M18 14h34M18 22l12-8M46 14v14"/><rect x="41" y="28" width="10" height="8"/><path d="M8 56h40M30 56V40h16v16"/>',
 plot:'<path d="M8 46l14-26h30l6 26z"/><path d="M22 20v-8M22 12h10v6H22"/>',
 report:'<path d="M16 8h32v48H16z"/><path d="M23 20h18M23 28h18M23 36h10"/><path d="M24 46l5 5 10-10"/>',
 eng:'<circle cx="32" cy="24" r="8"/><path d="M20 22a12 12 0 0 1 24 0M17 22h30"/><path d="M16 56c0-10 7-16 16-16s16 6 16 16"/>',
 arrow:'<path d="M8 32h46M40 18l14 14-14 14"/>',
 tick:'<path d="M12 34l13 13 27-29"/>',
 cross:'<path d="M16 16l32 32M48 16L16 48"/>',
 rules:'<path d="M12 12h28a8 8 0 0 1 8 8v34H20a8 8 0 0 1-8-8z"/><path d="M20 54a8 8 0 0 1 0-16h28M22 22h16M22 30h10"/>',
};
const IC=(n,size=64,col='#fff',sw=3)=>`<svg viewBox="0 0 64 64" width="${size}" height="${size}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="display:block;color:${col}">${ICP[n]}</svg>`;
// round badge with an icon (gold disc, navy icon) - the "object" of a beat
const DISC=(n,d=120,bg=C.gold,col=C.navy)=>`<div style="width:${d}px;height:${d}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;box-shadow:0 14px 34px rgba(0,0,0,.28)">${IC(n,d*.56,col,3.4)}</div>`;
function ICON(t0,t1,x,y,n,o={}){const d=o.d||120;return S(Object.assign({t0,t1,x,y,w:d,html:o.plain?IC(n,d,o.col||'#fff',o.sw||2.6):DISC(n,d,o.bg||C.gold,o.col||C.navy)},o.o||{}))}
// small status badge (✓ green / ✗ red) that lands on a word
function BADGE(t0,t1,x,y,kind='tick',d=64){return S({t0,t1,x,y,w:d,z:40,din:.3,sfx:'pop_ui',sfxv:.45,fn:(t,lt)=>({s:.6+.4*E.out(clamp(lt/.3))}),html:`<div style="width:${d}px;height:${d}px;border-radius:50%;background:${kind==='tick'?C.ok:C.bad};display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,.3)">${IC(kind,d*.6,C.navy,6)}</div>`})}
// pill chip with text
function CHIP(t0,t1,x,y,html,o={}){const {size=34,bg=C.gold,col=C.navy,w=600}=o;return S(Object.assign({t0,t1,x,y,w,html:`<div style="text-align:center"><span style="display:inline-block;font:700 ${size}px/1 P;background:${bg};color:${col};padding:${size*.5}px ${size*.85}px ${size*.4}px;border-radius:999px;white-space:nowrap">${html}</span></div>`},o.o||{}))}
// straight line that draws itself from t0 to t1 (the action lasts its phrase), then stays until tEnd
function LINE(t0,t1,tEnd,x1,y1,x2,y2,o={}){const {col=C.gold,sw=6,dash=''}=o;const L=Math.hypot(x2-x1,y2-y1);
  return A({t0,t1:tEnd,x:W/2,y:H/2,w:W,z:o.z||8,enter:'fade',din:.01,exit:'fade',dout:.35,float:0,
    html:`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/></svg>`,
    draw:(t,lt,oo)=>{const p=E.inout(clamp((t-t0)/Math.max(.01,t1-t0)));const ln=oo.el.querySelector('line');if(dash){ln.setAttribute('x2',x1+(x2-x1)*p);ln.setAttribute('y2',y1+(y2-y1)*p)}else{ln.style.strokeDasharray=L;ln.style.strokeDashoffset=L*(1-p)}}})}
