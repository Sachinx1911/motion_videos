const CURSOR='';
// Day 01 "शेअर म्हणजे नक्की काय?" (@mr.sachinx191). Look: Paper Market. Page engine copied from ep04; art = paper.js.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
const c=(ph,after=-1)=>+(Q(ph,after)-.12).toFixed(2);
camAt=()=>({s:1,x:0,y:0,r:0});   // paper stays still: no ambient camera
E.in=p=>p*p;
const s_=(t,n,v=1)=>sfx(t,n,v);
const pr=(t,t0,d,e='out')=>E[e](clamp((t-t0)/d));
{const st=document.createElement('style');st.textContent=`
@font-face{font-family:M;font-weight:800;src:url(a/Mukta-ExtraBold.ttf)}
@font-face{font-family:M;font-weight:600;src:url(a/Mukta-SemiBold.ttf)}
@font-face{font-family:P;font-weight:800;src:url(a/Poppins-Black.ttf)}
#root{background:#f7f0e2}#grid,#spot,#vig,#fxb,#fx,#grain,#tint{display:none!important}
.pg{position:absolute;left:0;top:0;width:1080px;height:1920px;background:url(a/paper_bg.jpg);display:none;overflow:hidden;box-shadow:0 0 70px rgba(60,40,10,.45)}
.pg>svg{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible}
.hl{position:absolute;left:0;width:1080px;text-align:center;font:800 92px/1.24 P,M;color:#1d2a33;white-space:nowrap;letter-spacing:1px}
.hl span{display:inline-block;padding:0 14px;margin:0 -2px;background-repeat:no-repeat;background-position:0 0}
.k{background-image:linear-gradient(177deg,transparent 46%,#f7c44a 47%,#f7c44a 90%,transparent 91%)}
.gk{background-image:linear-gradient(177deg,transparent 46%,#8fdcab 47%,#8fdcab 90%,transparent 91%)}
.rk{background-image:linear-gradient(177deg,transparent 46%,#f6aaa6 47%,#f6aaa6 90%,transparent 91%)}`;document.head.appendChild(st)}

// ---------- paper page engine ----------
const PAGES=[];let PG=null;const NS='http://www.w3.org/2000/svg';
function PAGE(t0,dir='left'){const el=document.createElement('div');el.className='pg';el.style.zIndex=PAGES.length+1;
  el.innerHTML=`<svg viewBox="0 0 1080 1920"><g filter="url(#wob)"></g></svg>`;stage().appendChild(el);
  PG={t0,dir,el,g:el.querySelector('g'),parts:[],heads:[]};PAGES.push(PG);
  if(t0>0){s_(t0,'page',.8)}
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 01/20',34),-1,'none');return PG}
// ADD(markup|fn(t), start, anim, {d, out, od, k:[[t,dur,{x,y,s,r,o},ease]], c:[cx,cy]})
function ADD(h,t0,an='draw',o={}){const g=document.createElementNS(NS,'g');PG.g.appendChild(g);const p=Object.assign({g,t0,an,d:an==='draw'?.6:.34,od:.22,c:[540,1100]},o);
  if(typeof h==='function'){p.fn=h;p.live=o.live}else g.innerHTML=h;
  if(p.fn&&!p.live){g.innerHTML=p.fn(t0);p.fn=null}
  if(an==='draw'){p.E=[];let i=-1;g.querySelectorAll('path,rect,circle,line,ellipse,polygon,text').forEach(e=>{
      const st=e.getAttribute('stroke'),da=e.getAttribute('stroke-dasharray');const q={e,st:st&&st!=='none',txt:e.tagName==='text',dash:!!da};
      if(q.st&&!da){q.L=e.getTotalLength()+2;if(st===K.ink||i<0)i++}q.i=Math.max(0,i);p.E.push(q)});p.n=i+1}
  PG.parts.push(p);return p}
function drawPart(p,q){for(const x of p.E){const e=x.e,late=clamp((q-.5)/.4);
    if(x.txt||x.dash||!x.st){e.style.opacity=late;continue}
    const a=p.n>1?x.i/p.n*.55:0,l=clamp((q-a)/.42);e.style.visibility=l<=0?'hidden':'visible';
    if(l>=1){e.style.strokeDasharray='none';e.style.strokeDashoffset=0}else{e.style.strokeDasharray=x.L;e.style.strokeDashoffset=x.L*(1-E.inout(l))}
    e.style.fillOpacity=late}}
function renderPart(p,t){const g=p.g;if(t<p.t0||(p.out&&t>p.out+p.od)){g.style.display='none';return}g.style.display='';
  if(p.fn)g.innerHTML=p.fn(t);
  let x=0,y=0,s=1,r=0,o=1,q=clamp((t-p.t0)/p.d);
  if(p.an==='draw'){if(!p.done||q<1){drawPart(p,q);p.done=q>=1}}
  else if(p.an==='pop'){s*=q<1?lerp(.55,1,E.back(q)):1;o*=clamp(q*3)}
  else if(p.an==='stamp'){s*=lerp(1.6,1,E.out(q));o*=clamp(q*3)}
  else if(p.an==='rise'){y+=lerp(90,0,E.out(q));o*=clamp(q*2.5)}
  else if(p.an==='drop'){y+=lerp(-140,0,E.back(q));o*=clamp(q*3)}
  else if(p.an==='fromL'){x+=lerp(-1000,0,E.out(q))}
  else if(p.an==='fromR'){x+=lerp(1000,0,E.out(q))}
  else if(p.an==='fade'){o*=q}
  if(p.k)for(const key of ['x','y','s','r','o']){let v=key==='s'||key==='o'?1:0;for(const [kt,kd,kv,ke] of p.k){if(kv[key]===undefined||t<kt)continue;v=lerp(v,kv[key],E[ke||'inout'](clamp((t-kt)/(kd||.01))))}
    if(key==='x')x+=v;else if(key==='y')y+=v;else if(key==='s')s*=v;else if(key==='r')r+=v;else o*=v}
  if(p.out&&t>p.out){o*=1-clamp((t-p.out)/p.od)}
  const [cx,cy]=p.c;g.setAttribute('transform',`translate(${x+cx} ${y+cy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`);g.style.opacity=o}
// HEAD(out, [[ [text,t,cls], ...line1 ], [...line2]], top)
function HEAD(out,lines,top=250,size=92){const d=document.createElement('div');d.className='hl';d.style.top=top+'px';d.style.fontSize=size+'px';const T=[];
  lines.forEach((ln,i)=>{if(i)d.appendChild(document.createElement('br'));ln.forEach(([tx,t,cl])=>{const e=document.createElement('span');e.textContent=tx;if(cl){e.className=cl;s_(t+.1,'marker',.55)}d.appendChild(e);d.appendChild(document.createTextNode(' '));T.push({e,t,cl})})});
  PG.el.appendChild(d);PG.heads.push({d,out,T,t0:Math.min(...T.map(x=>x.t))})}
function renderHead(h,t){if(t<h.t0||(h.out&&t>=h.out)){h.d.style.display='none';return}h.d.style.display='';h.d.style.opacity=h.out?clamp((h.out-t)/.1):1; // old words are gone before the new ones start
  for(const x of h.T){const q=E.out(clamp((t-x.t)/.24));x.e.style.opacity=q;x.e.style.transform=`translateY(${(1-q)*26}px)`;if(x.cl)x.e.style.backgroundSize=`${E.inout(clamp((t-x.t-.08)/.34))*100}% 100%`}}
const PD=.44;
HOOKS.push(t=>{PAGES.forEach((p,i)=>{const n=PAGES[i+1];const on=t>=p.t0&&(!n||t<n.t0+PD);p.el.style.display=on?'block':'none';if(!on)return;
  let x=0,y=0;if(p.t0>0){const q=1-E.inout(clamp((t-p.t0)/PD));if(p.dir==='left')x=1120*q;else y=1960*q}
  if(n&&t>n.t0){const q=E.inout(clamp((t-n.t0)/PD));if(n.dir==='left')x-=330*q;else y-=480*q}
  p.el.style.transform=x||y?`translate(${x}px,${y}px)`:'none';
  p.parts.forEach(a=>renderPart(a,t));p.heads.forEach(h=>renderHead(h,t))})});

const GR=(y=1560,x1=90,x2=850)=>L(x1,y,x2,y,8)+`<rect x="${x1}" y="${y+6}" width="${x2-x1}" height="26" fill="url(#hat)"/>`;
const mix=(a,b,q)=>a.map((p,i)=>p.map((v,k)=>lerp(v,b[i][k],q)));
const IR=[[84,-220],[74,-160]],IL=[[-84,-220],[-74,-160]];   // idle arms
const bl=(t,...a)=>a.some(x=>t>x&&t<x+.1);
const XA=(t,x,y,r)=>{ADD(`<path d="M${x-r} ${y-r} Q${x} ${y+8} ${x+r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,t,'draw',{d:.2});ADD(`<path d="M${x+r} ${y-r} Q${x-6} ${y} ${x-r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,t+.14,'draw',{d:.2});s_(t,'slash',.8);s_(t+.1,'sub',.6)};
// checklist (same geometry as LIST in paper.js, y=600)
const LY=i=>770+i*280;
const LCARD=()=>CARDP(100,600,740,900,[0,1].map(i=>L(140,LY(i)+140,800,LY(i)+140,4,'#d8d2c4')).join(''))+TAPE(470,600,-3);
const LROW=(i,a,b)=>QN(200,LY(i),i+1)+TX(300,LY(i)+(b?6:32),a,b?76:104,K.ink,'start')+(b?TX(302,LY(i)+64,b,38,K.gt,'start'):'')+Rr(716,LY(i)-44,88,88,14,'#fff',7);
const BULL=(x,y,s)=>GG(x,y,s,C(9,11,170,K.ink)+C(0,0,170,K.white,9)+C(0,0,122,K.red,7)+C(0,0,76,K.white,7)+C(0,0,32,K.gold,7));
const DART=(x,y,s)=>GG(x,y,s,L(4,-4,176,-176,13)+P('M150 -150 L156 -214 L206 -262 L212 -212 L262 -206 L214 -156Z',K.gold,7));
const DRW=(x,y,s)=>GG(x,y,s,Rr(-176,-340,352,112,12,'#e9bd82',8)+Rr(-92,-316,184,64,10,K.white,5)+TX(0,-268,'10 वर्षं',44));

// Whisper put words that follow a pause inside that pause: moved to where the sound really starts (gap ends measured in vo_t, below -34 dB)
Object.entries({"1":0.58,"5":1.99,"9":3.75,"14":5.16,"16":6.09,"21":8.21,"22":8.77,"23":8.99,"28":11.09,"29":11.7,"33":13.05,"37":14.78,"38":14.95,"39":15.1,"42":16.62,"48":19.1,"49":19.68,"53":21.47,"54":21.78,"56":22.48,"58":23.35,"61":24.98,"62":25.5,"64":26.26,"67":27.49,"70":28.67,"71":29.2,"72":29.4,"74":30.18,"78":31.45,"79":32.04,"81":32.98,"83":33.59,"87":35.36,"91":36.34,"92":37.01,"93":37.66,"96":39.08,"98":39.56,"100":40.44,"101":40.71,"102":41.82,"104":42.9,"107":44.01,"109":44.98,"110":45.6,"111":45.78,"112":46.33,"113":46.47,"115":47.22,"116":47.38,"117":47.99,"123":50.16,"124":50.27,"125":50.73,"129":51.99,"132":53.4,"133":53.71}).forEach(([i,v])=>{WT[i]=v});for(let i=1;i<WT.length;i++)if(WT[i]<=WT[i-1])console.error("WT order",i,SW[i],WT[i-1],WT[i]);
// cue of word number i (0..134); the word is passed too and checked, so a changed script cannot shift the scenes silently
const w=(i,x)=>{if(SW[i]!==x)console.error('word',i,SW[i],x);return +(WT[i]-.12).toFixed(2)};
const bump=(t,t0,a=.1,d=.3)=>1+a*Math.sin(Math.PI*clamp((t-t0)/d));
const EX=(y=1650)=>TX(470,y,'उदाहरण · काल्पनिक कंपनी',38,K.grey);
const OWN=INV;
const BZ=(a,b,d,u)=>[0,1].map(i=>(1-u)*(1-u)*a[i]+2*u*(1-u)*b[i]+u*u*d[i]);
const curve=(a,b,d,q,n=16)=>pts(Array.from({length:n+1},(_,i)=>BZ(a,b,d,q*i/n)));
const UPA=[[104,-262],[118,-372]],THK=[[104,-250],[60,-330]];

function buildScenes(){
const END=58.5;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
let T;
// ---- 1. चॉकलेट तर सगळेच विकत घेतात. पण ते बनवणारी कंपनीच, थोडीशी विकत घेता आली तर? घेता येते. (one page: bar -> factory -> one square in the hand)
PAGE(0);{const all=w(2,'सगळेच'),buy=w(3,'विकत'),a=w(5,'पण'),mk=w(7,'बनवणारी'),co=w(8,'कंपनीच'),f=w(9,'थोडीशी'),v=w(10,'विकत'),q0=w(13,'तर'),e=w(14,'घेता'),y=w(15,'येते');
ADD(GR(1600),-1,'none');
ADD(t=>{const g=pr(t,mk,.55,'back'),m=pr(t,f,.45,'inout'),o=1-clamp((t-e)/.2);if(o<=0)return '';const x=lerp(455,560,m),yy=lerp(1600,1180,m),s=lerp(1.1,.84,m);
 return `<g opacity="${o}" transform="translate(${x} ${yy}) scale(${s} ${s*Math.max(.01,g)})">${FACT(0,0,1,{smoke:clamp((t-co)/.3)*(1+.06*Math.sin(t*7))})}</g>`},mk,'none',{live:1});s_(mk,'swish',.7);s_(mk+.35,'thock',.9);s_(co,'step',.6);
ADD(t=>{const m=pr(t,a,.55,'inout'),k0=bump(t,all,.05);return WBAR(lerp(575,752,m),lerp(1090,1468,m),lerp(1.02,.3,m)*k0,lerp(5+2.5*Math.sin(Math.PI*2*clamp((t-all)/.5)),-10,m))},-1,'none',{live:1,out:f-.05,od:.15});s_(all,'paper_rustle',.6);s_(a,'swish',.7);
ADD(PRT(735,700,.78,'₹',K.gold,8),buy,'pop',{c:[735,700],d:.24,out:a-.02,od:.1});s_(buy,'pop_ui',.8);
ADD(t=>{const h=pr(t,e,.35,'back'),x=t<f?lerp(225,-330,pr(t,a,.4,'in')):lerp(-330,lerp(230,330,pr(t,e,.35)),pr(t,f,.42)),s=t<f?1.62:lerp(1.5,1.75,pr(t,e,.35));
 return TRD(x,1590,s,{mood:t>f&&t<e?'think':'',r:t<f?[[96,-240],[126,-296]]:mix(THK,UPA,h),blink:bl(t,1.1,4.5)})},-1,'none',{live:1});s_(f,'swish',.6);
ADD(ARR('M560 1200 V1310 m-26 -28 l26 28 l26 -28',K.gd,12),f+.4,'draw',{d:.25,out:e-.02,od:.1});
ADD(t=>{const m=pr(t,v,.4,'back'),h=pr(t,e,.35,'inout');return SQ(lerp(560,530,h),lerp(lerp(1130,1390,m),892,h),lerp(lerp(60,120,m),170,h)*bump(t,y,.12),1)},v,'none',{live:1});s_(v,'snap',.9);s_(e,'swish',.6);
ADD(TX(720,1430,'?',170,K.red),q0,'stamp',{c:[720,1370],d:.22,out:e-.02,od:.1});s_(q0,'pop_ui',.8);
ADD(TICKG(660,1250,1.5),y,'draw',{d:.28});s_(y,'marker',.8);s_(y+.12,'chime_up',.35);
HEAD(a-.02,[[['चॉकलेट',-1],['तर',-1]],[['सगळेच',all,'k'],['घेतात',w(4,'घेतात'),'k']]]);
HEAD(f-.02,[[['ते',w(6,'ते')],['बनवणारी',mk]],[['कंपनीच',co,'k']]]);
HEAD(e-.02,[[['थोडीशी',f],['विकत',v]],[['घेता',w(11,'घेता'),'k'],['आली',w(12,'आली'),'k'],['तर?',q0,'k']]]);
HEAD(0,[[['घेता',e,'gk'],['येते',y,'gk']]]);}
// ---- 2. कंपनीच्या त्या छोट्या भागालाच म्हणतात, शेअर. (the bar is the company, one square comes off)
T=w(16,'कंपनीच्या');PAGE(T-.04);{const s0=w(18,'छोट्या'),b=w(19,'भागालाच'),z=w(21,'शेअर');
ADD(CHOC(130,960,112,{c:6,r:5}),-1,'none');ADD(TX(470,1640,'पूर्ण चॉकलेट = कंपनी',50),T+.1,'rise',{c:[470,1625]});
ADD(HOLE(634,1016,112),b,'none');
ADD(t=>{const m=pr(t,b+.02,.5,'inout');return SQ(lerp(634,690,m),lerp(1016,760,m)-60*Math.sin(Math.PI*m),lerp(106,170,m)*bump(t,s0,.12)*bump(t,z,.1),1)},s0,'none',{live:1});s_(s0,'tick',1);s_(b,'snap',1);
ADD(ARR('M642 930 Q650 890 668 868 m-34 8 l34 -8 l2 36',K.gd,10),b+.35,'draw',{d:.25});
ADD(PTAG(770,'1 तुकडा = 1 शेअर',K.gold,K.ink,110,440,48),z,'stamp',{c:[330,770],d:.22});s_(z+.05,'stamp',.9);
HEAD(0,[[['कंपनीचा',T+.02],['छोटा',s0],['भाग',b]],[['= शेअर',z,'k']]]);}
// ---- 3. पण कंपनी स्वतःचे भाग विकते कशाला?
T=w(22,'पण');PAGE(T-.02);{const o=w(24,'स्वतःचे'),b=w(25,'भाग'),v=w(26,'विकते'),k0=w(27,'कशाला');
ADD(GR(1600),-1,'none');ADD(t=>GG(600,1590,.72,FACT(0,0,1,{smoke:1+.06*Math.sin(t*7)})),-1,'none',{live:1});
ADD(t=>OWN(240,1590,1.6,{mood:t>k0?'think':'',r:mix(IR,[[100,-250],[130,-330]],pr(t,o,.35,'back')),blink:bl(t,9.3)}),-1,'none',{live:1});s_(o,'swish',.6);
ADD(t=>{const m=pr(t,v,.4,'inout');return SQ(lerp(470,560,m),1010-26*Math.sin(Math.PI*m),120*bump(t,b,.14),0)},b,'pop',{live:1,c:[470,1010],d:.24});s_(b,'snap',.9);s_(v,'swish',.6);
ADD(TX(745,960,'?',250,K.red),k0,'stamp',{c:[745,880],d:.22});s_(k0,'thock',.9);
HEAD(0,[[['कंपनी',w(23,'कंपनी')],['स्वतःचे',o],['भाग',b]],[['विकते',v,'k'],['कशाला?',k0,'k']]]);}
// ---- 4. समजा, नवी फॅक्टरी उघडायची आहे.
T=w(28,'समजा');PAGE(T-.02);{const n=w(29,'नवी'),f=w(30,'फॅक्टरी'),u=w(31,'उघडायची');
ADD(GR(1500),-1,'none');
ADD(t=>{const q=pr(t,f,.6,'inout');return `<clipPath id="pl"><rect x="150" y="${1240-560*q}" width="720" height="${570*q}"/></clipPath><g clip-path="url(#pl)">${GG(505,1230,bump(t,u,.04),FACT(0,0,1,{plan:1}))}</g>`},f,'none',{live:1});s_(f,'pencil',.8);
ADD(PLATE(590,1500,1.0,'नवी FACTORY',470,K.gold),n,'drop',{c:[590,1400],d:.3});s_(n+.14,'thock',1);
ADD(t=>OWN(210,1490,1.3,{r:mix(IR,[[100,-250],[128,-330]],pr(t,u,.35,'back')),blink:bl(t,11.5)}),-1,'none',{live:1});s_(u,'swish',.5);
HEAD(0,[[['समजा,',T+.02]],[['नवी',n,'k'],['फॅक्टरी',f,'k']]]);}
// ---- 5. कर्ज घेतलं, तर व्याजासकट परत द्यावं लागतं.
T=w(33,'कर्ज');PAGE(T-.02);{const g=w(34,'घेतलं'),v=w(36,'व्याजासकट'),p=w(37,'परत');
ADD(CARDP(100,580,740,440,FACT(660,970,.42)+EXCH(250,970,.38,'BANK')+TX(470,650,'कर्ज घेतलं',48)),-1,'none');
ADD(ARR('M400 930 H520 m-26 -22 l26 22 l-26 22',K.ink,10),g,'draw',{d:.25});
ADD(t=>COINS(lerp(330,470,pr(t,g,.5,'inout')),850-34*Math.sin(Math.PI*pr(t,g,.5,'inout')),3,30),g,'pop',{live:1,c:[330,850],d:.2});s_(g,'coin',.7);
ADD(CARDP(100,1090,740,440,FACT(660,1480,.42)+EXCH(250,1480,.38,'BANK')+TX(470,1160,'परत: पैसे + व्याज',48)),v-.02,'rise',{c:[470,1300],d:.28});s_(v,'paper_rustle',.7);
ADD(t=>{const m=pr(t,p,.5,'inout'),x=lerp(505,415,m);return COINS(x,1360,3,30)+GG(x+92,1330,bump(t,v+.2,.3),C(0,0,40,'#f6aaa6',6)+TX(0,18,'+',60,K.red))},v+.16,'pop',{live:1,c:[520,1340],d:.24});s_(v+.2,'pop_ui',.9);s_(p,'coin',.7);
ADD(ARR('M540 1440 H400 m26 -22 l-26 22 l26 22',K.red,10),p,'draw',{d:.25});
HEAD(0,[[['कर्ज',T+.02],['घेतलं',g]],[['व्याजासकट',v,'rk'],['परत',p,'rk']]]);}
// ---- 6. दुसरा मार्ग,
T=w(40,'दुसरा');PAGE(T);{const m0=w(41,'मार्ग');
ADD(GR(1600)+GG(470,1600,1.15,Rr(-14,-560,28,560,6,'#d9a86a',7)+`<g opacity=".55">${P('M-10 -530 H-270 L-320 -480 L-270 -430 H-10Z',K.white,8)+TX(-150,-460,'कर्ज',64)}</g>`),-1,'none');
ADD(t=>GG(470,1190,1,GG(0,0,1.15,P('M10 -34 H270 L320 16 L270 66 H10Z',K.gold,8)+TX(150,36,'शेअर',64),lerp(80,0,pr(t,m0,.35,'back')))),m0,'none',{live:1});s_(m0+.1,'thock',1);
ADD(t=>OWN(230,1590,.95,{r:mix(IR,[[100,-250],[128,-330]],pr(t,m0,.3,'back'))}),-1,'none',{live:1});
HEAD(0,[[['दुसरा',T+.03]],[['मार्ग',m0,'k']]]);}
// ---- 7. शेअर विकून लोकांकडून पैसे उभे करायचे. (squares go out, coins come in, the plan becomes a real factory)
T=w(42,'शेअर');PAGE(T-.02);{const v=w(43,'विकून'),l=w(44,'लोकांकडून'),p=w(45,'पैसे'),u=w(46,'उभे'),BP=[[215,860],[470,820],[725,860]],SH=[K.gold,TEAL,'#e2706b'];
ADD(GR(1600)+FACT(470,1590,.8,{plan:1}),-1,'none');
ADD(t=>{const q=pr(t,u-.05,.6,'inout');return `<clipPath id="fu"><rect x="150" y="${1600-620*q}" width="720" height="${640*q}"/></clipPath><g clip-path="url(#fu)">${FACT(470,1590,.8,{sign:'नवी FACTORY',smoke:clamp((t-u-.5)/.3)})}</g>`},u-.05,'none',{live:1});s_(u,'swish',.7);s_(u+.5,'thock',1);
BP.forEach(([x,y],i)=>{ADD(t=>GG(x,y,1.7*bump(t,l+i*.09,.1),BUST(0,0,1,SH[i])),v+i*.06,'pop',{live:1,c:[x,y],d:.24});s_(v+i*.06,'pop_ui',.5);
 const tx=x+(i-1)*-16+66,ty=y+30;ADD(t=>{const m=pr(t,v+.05+i*.08,.45,'inout');return SQ(lerp(400+i*70,tx,m),lerp(1330,ty,m),64)},v+.05+i*.08,'none',{live:1});
 [0,1].forEach(j=>ADD(t=>{const m=pr(t,p+i*.07+j*.16,.5,'in');return m>=1?'':COIN(lerp(x,470+(i-1)*60,m),lerp(y+80,1330,m),34)},p+i*.07+j*.16,'none',{live:1}))});
s_(v+.05,'snap',.8);[0,.12,.24].forEach(d=>s_(p+.3+d,'coin',.6));
HEAD(0,[[['शेअर',T+.02],['विकून',v]],[['पैसे',p,'k'],['उभे',u,'k']]]);}
// ---- 8. समजा, कंपनीचे एकूण शंभर शेअर. एक तुम्ही घेतला, पन्नास रुपयांना.
T=w(48,'समजा');PAGE(T-.02);{const k0=w(49,'कंपनीचे'),e=w(50,'एकूण'),h=w(51,'शंभर'),z=w(52,'शेअर'),o=w(53,'एक'),y=w(54,'तुम्ही'),g=w(55,'घेतला'),p=w(56,'पन्नास'),q=66,X=140,Y=690,dn=h+.3,cn=t=>Math.round(100*pr(t,k0,dn-k0,'inout'));
ADD(TRAY(X,Y,q)+EX(1630),-1,'none');
ADD(t=>t>=dn?'':Array.from({length:cn(t)},(_,i)=>SQ(X+(i%10+.5)*q,Y+(Math.floor(i/10)+.5)*q,q-7)).join(''),k0,'none',{live:1,out:dn,od:.01});
ADD(CHOC(X,Y,q),dn,'none');for(let i=0;i<10;i++)s_(k0+(dn-k0)*(.12+i*.082),'tick',.7);
ADD(t=>{const n=cn(t);return GG(470,1500,bump(t,h+.28,.1),GG(-470,-1500,1,PTAG(1500,n<100?String(n):t<z?'100':'एकूण 100 शेअर',n<100?K.white:K.gold,K.ink,240,460,54)))},k0,'pop',{live:1,c:[470,1500],d:.22,out:p-.02,od:.08});s_(h+.3,'thock',1);
ADD(t=>SQ(437,987,59*bump(t,o,.5,.4)*bump(t,g,.3),1),o,'none',{live:1});s_(o,'snap',.9);
ADD(t=>PRT(640,1010,.95*bump(t,p+.2,.05),'₹50',K.white,-5),p,'pop',{live:1,c:[500,1000],d:.24});ADD(PTAG(1500,'1 शेअर = ₹50',K.gold,K.ink,240,460,54),p,'stamp',{c:[470,1500],d:.22});s_(p,'coin',.9);s_(p+.05,'thock',.7);
HEAD(o-.02,[[['एकूण',e]],[['100',h,'k'],['शेअर',z,'k']]]);
HEAD(0,[[['एक',o],['तुम्ही',y],['घेतला',g]],[['₹50',p,'k']]]);}
// ---- 9. कंपनीचा शंभरावा भाग तुमचा.
T=w(58,'कंपनीचा');PAGE(T-.02);{const h=w(59,'शंभरावा'),b=w(60,'भाग'),y=w(61,'तुमचा');
ADD(CHOC(130,760,38,{gold:44})+EX(1650),-1,'none');ADD(HOLE(301,931,38),h,'none');
ADD(t=>{const m=pr(t,h,.55,'inout');return SQ(lerp(301,690,m),lerp(931,950,m)-90*Math.sin(Math.PI*m),lerp(34,230,m)*bump(t,y,.12),1)},h,'none',{live:1});s_(h,'snap',1);
ADD(TX(470,1390,'100 पैकी 1',84),h+.1,'rise',{c:[470,1365]});ADD(PTAG(1500,'= 1%',K.gold,K.ink,340,260,62),b,'stamp',{c:[470,1500],d:.22});s_(b+.05,'thock',1);
ADD(PTAG(1180,'तुमचा',"#8fdcab",K.ink,580,220,54),y,'pop',{c:[690,1180],d:.24});s_(y,'pop_ui',.9);
HEAD(0,[[['कंपनीचा',T+.02],['शंभरावा',h],['भाग',b]],[['तुमचा',y,'k']]],250,86);}
// ---- 10. तुम्ही झालात, छोटे मालक.
T=w(62,'तुम्ही');PAGE(T-.02);{const j=w(63,'झालात'),s0=w(64,'छोटे'),m0=w(65,'मालक');
ADD(GR(1600),-1,'none');ADD(t=>GG(620,1590,.66,FACT(0,0,1,{smoke:1+.06*Math.sin(t*7)})),-1,'none',{live:1});
ADD(t=>{const q=pr(t,j,.35,'back'),r=mix([[96,-240],[110,-250]],[[104,-262],[124,-352]],q);return TRD(270,1590,1.7,{r,blink:bl(t,26.1)})+SQ(270+r[1][0]*1.7,1590+r[1][1]*1.7-88,150*bump(t,m0,.12),1)},-1,'none',{live:1});s_(j,'swish',.7);
ADD(PTAG(1360,'छोटा मालक',K.gold,K.ink,120,310,50),s0,'stamp',{c:[275,1360],d:.22});s_(s0+.05,'stamp',.9);s_(m0,'chime_up',.45);
HEAD(0,[[['तुम्ही',T+.02],['झालात',j]],[['छोटे',s0,'k'],['मालक',m0,'k']]]);}
// ---- 11. मग फुकट चॉकलेट मिळणार? नाही.
T=w(66,'मग');PAGE(T-.02);{const f=w(67,'फुकट'),h=w(68,'चॉकलेट'),m0=w(69,'मिळणार'),n=w(70,'नाही');
ADD(GR(1600)+SHELF(570,1590,.8),-1,'none');
ADD(PRT(600,780,.9,'₹0 ?',K.gold,-4),f,'drop',{c:[600,780],d:.28,out:n-.02,od:.1});s_(f+.06,'pop_ui',.8);
ADD(t=>TRD(lerp(210,190,pr(t,n,.2)),1590,1.5,{mood:t>n?'sad':'',r:mix(IR,[[104,-240],[150,-262]],pr(t,h,.4,'back')-pr(t,n,.2)),blink:bl(t,27.3)}),-1,'none',{live:1});s_(h,'swish',.6);
ADD(STAMP(570,1300,'नाही',1.7,-7),n,'stamp',{c:[570,1300],d:.2});s_(n+.05,'stamp',1);s_(n+.05,'sub',.5);
HEAD(n-.02,[[['मग',T+.02],['फुकट',f]],[['चॉकलेट',h,'k'],['मिळणार?',m0,'k']]]);
HEAD(0,[[['फुकट',n]],[['नाही',n,'rk']]]);}
// ---- 12. मग मिळतं काय?
T=w(71,'मग');PAGE(T);{const m0=w(72,'मिळतं'),k0=w(73,'काय');
ADD(GR(1600)+SQ(470,1525,130,1),-1,'none');
ADD(t=>TRD(240,1590,1.65,{mood:'think',r:mix(IR,THK,pr(t,m0,.3,'back'))}),-1,'none',{live:1});s_(m0,'swish',.5);
[790,1090].forEach((y,i)=>{ADD(`<rect x="470" y="${y-120}" width="340" height="240" rx="24" fill="rgba(240,180,41,.16)" stroke="${K.ink}" stroke-width="7" stroke-dasharray="6 20" stroke-linecap="round"/>`+TX(640,y+50,'?',150,K.red),k0+i*.12,'pop',{c:[640,y],d:.22});s_(k0+i*.12,'pop_ui',.8)});
HEAD(0,[[['मग',T+.03]],[['मिळतं',m0,'k'],['काय?',k0,'k']]]);}
// ---- 13. दोन गोष्टी मिळू शकतात. पहिली, भाव वाढला तर नफा.
T=w(74,'दोन');PAGE(T-.02);{const g=w(75,'गोष्टी'),p=w(78,'पहिली'),b=w(79,'भाव'),v=w(80,'वाढला'),n=w(82,'नफा');
ADD(t=>`<g opacity="${t<p?.75:1}">`+GG(470,820,bump(t,p,.04),GG(-470,-820,1,TW1(600,{show:t>=b,q:pr(t,v,.5,'inout'),pay:t>=n})))+'</g>',T+.06,'rise',{live:1,c:[470,820],d:.28});
ADD(`<g opacity=".6">${TW2(1100,{show:0})}</g>`,g,'rise',{c:[470,1320],d:.28});s_(T+.06,'pop_ui',.7);s_(g,'pop_ui',.7);s_(p,'tick',.9);s_(b,'thock',.7);s_(v,'swish',.7);s_(n,'coin',.9);
HEAD(p-.02,[[['2',T,'k'],['गोष्टी',g,'k']],[['मिळू',w(76,'मिळू')],['शकतात',w(77,'शकतात')]]]);
HEAD(0,[[['पहिली',p]],[['भाव',b,'gk'],['वाढला',v,'gk'],['तर',w(81,'तर'),'gk']]]);}
// ---- price page (used twice: 50 -> 60 and 50 -> 40, same size, so gain and loss look equal)
const PRICE=(to,a,go,ten,tenTxt)=>{const up=to>50,y1=up?1330:930,y2=up?850:1330,A=[330,y1+(up?-30:30)],B=[470,y1+(up?-90:90)],D=[610,y2+(up?60:-60)],col=up?K.green:K.red;
 ADD(CARDP(100,600,740,920,[760,920,1080,1240,1400].map(y=>L(130,y,810,y,3,'#d8d2c4')).join(''))+TAPE(470,600,-3)+SQ(240,y1,130,1),-1,'none');
 ADD(PRT(240,y1-(up?130:-130),.8,'₹50'),a,'pop',{c:[240,y1-(up?130:-130)],d:.22});s_(a,'pop_ui',.8);
 ADD(t=>{const q=pr(t,go,.55,'inout');return (q>.04?ARR(curve(A,B,D,q),col,18):'')+(q>.97?ARR(`M${D[0]-46} ${D[1]+(up?6:-6)} L${D[0]} ${D[1]} L${D[0]-2} ${D[1]+(up?46:-46)}`,col,18):'')+SQ(lerp(240,690,q),lerp(y1,y2,q),130,1)},go,'none',{live:1});s_(go,up?'swish':'slash',.8);
 ADD(PRT(680,y2+(up?-130:140),.8,'₹'+to,up?'#c9ecd6':'#f9cfcb'),go+.4,'pop',{c:[680,y2+(up?-130:140)],d:.22});s_(go+.42,'thock',1);
 ADD(up?PTAG(1450,tenTxt,'#8fdcab',K.ink,470,240,58):PTAG(770,tenTxt,'#f6aaa6',K.ink,520,240,58),ten,'stamp',{c:up?[590,1450]:[640,770],d:.22});s_(ten+.05,up?'coin':'thock',1)};
// ---- 14. पन्नासचा शेअर साठला विकला, तर दहा रुपये वर.
T=w(83,'पन्नासचा');PAGE(T-.02);{const s0=w(85,'साठला'),v=w(86,'विकला');PRICE(60,T+.06,s0,w(88,'दहा'),'+₹10');
ADD(TX(470,1600,'उदाहरण · खर्च आणि कर वगळून',38,K.grey),-1,'none');
HEAD(0,[[['₹50',T+.02],['चा',T+.02],['शेअर',w(84,'शेअर')]],[['₹60',s0,'gk'],['ला',s0,'gk'],['विकला',v,'gk']]]);}
// ---- 15. दुसरी, डिव्हिडंड.
T=w(91,'दुसरी');PAGE(T-.02);{const d=w(92,'डिव्हिडंड');
ADD(TW1(600,{show:1,q:1,pay:1}),-1,'none');
ADD(t=>GG(470,1320,bump(t,T+.1,.04)*bump(t,d,.05),GG(-470,-1320,1,TW2(1100,{show:t>=d,pay:t>=d+.25}))),-1,'none',{live:1});s_(T+.12,'tick',.9);s_(d,'thock',1);s_(d+.25,'coin',.7);
HEAD(0,[[['दुसरी',T+.02]],[['DIVIDEND',d,'k']]]);}
// ---- 16. कंपनीने नफा वाटला, तर त्यात तुमचाही वाटा. (one coin for every one of the 100 squares, yours too)
T=w(93,'कंपनीने');PAGE(T-.02);{const n=w(94,'नफा'),v=w(95,'वाटला'),y=w(98,'तुमचाही'),z=w(99,'वाटा'),X=195,Y=1000,q=55,R1=i=>((i*37)%100)/100,at=i=>[X+(i%10+.5)*q,Y+(Math.floor(i/10)+.5)*q],dn=v+1.0;
ADD(CHOC(X,Y,q,{gold:44}),-1,'none');
ADD(t=>JAR(620,840,.95*bump(t,n,.06),lerp(0,-38,pr(t,v-.05,.35,'back')),t>v-.05),n,'pop',{live:1,c:[620,700],d:.28});s_(n,'pop_ui',.9);s_(v,'swish',.6);
ADD(t=>t>=dn?'':Array.from({length:100},(_,i)=>{if(i===44)return '';const t0=v+.12+R1(i)*.55,m=pr(t,t0,.3,'in');if(m<=0)return '';const [a,b]=at(i);return COIN(lerp(433,a,m),lerp(600,b,m),lerp(24,13,m))}).join(''),v,'none',{live:1,out:dn,od:.01});
ADD(Array.from({length:100},(_,i)=>i===44?'':COIN(...at(i),13)).join(''),dn,'none');for(let i=0;i<7;i++)s_(v+.4+i*.09,'coin',.45);
ADD(t=>{const m=pr(t,y,.35,'in'),[a,b]=at(44);return COIN(lerp(433,a,m),lerp(600,b,m),40*bump(t,y+.33,.25))},y,'none',{live:1});s_(y+.33,'coin',1);
ADD(PTAG(1625,'तुमचाही वाटा',K.gold,K.ink,300,340,50),z,'stamp',{c:[470,1625],d:.22});s_(z+.05,'thock',1);ADD(TX(470,1725,'कंपनीने जाहीर केला तरच',38,K.grey),T+.1,'fade');
HEAD(0,[[['कंपनीने',T+.02],['नफा',n],['वाटला',v]],[['तर',w(96,'तर'),'k'],['तुमचाही',y,'k'],['वाटा',z,'k']]]);}
// ---- 17. पण खात्री, दोन्हीची नाही.
T=w(100,'पण');PAGE(T-.02);{const h=w(101,'खात्री'),d=w(102,'दोन्हीची'),n=w(103,'नाही');
[[600,TW1],[1100,TW2]].forEach(([y,F],i)=>ADD(t=>GG(470,y+220,bump(t,d+i*.14,.045),GG(-470,-y-220,1,F(y,{show:1,q:1,pay:1}))),-1,'none',{live:1}));s_(d,'tick',1);s_(d+.14,'tick',1);
ADD(EX(1620),-1,'none');ADD(PTAG(1070,'खात्री ?',K.gold,K.ink,310,320,62),h,'pop',{c:[470,1070],d:.24,out:n-.02,od:.1});s_(h,'pop_ui',.9);
[860,1360].forEach((y,i)=>{ADD(WST(480,y,'खात्री नाही',460,1.15,i?5:-6),n+i*.12,'stamp',{c:[480,y],d:.2});s_(n+i*.12+.05,'stamp',1)});
HEAD(0,[[['पण',T+.02],['खात्री',h]],[['दोन्हीची',d,'rk'],['नाही',n,'rk']]]);}
// ---- 18. धंदा बसला,
T=w(104,'धंदा');PAGE(T);{const b=w(105,'बसला');
ADD(GR(1500),-1,'none');
ADD(t=>`<g transform="translate(535 1500) scale(.92 ${.92*(1-.06*pr(t,b,.3,'back'))})">${FACT(0,0,1,{shut:t>b,smoke:Math.max(0,1-pr(t,b-.05,.35))})}</g>`,-1,'none',{live:1});s_(b,'slash',.7);s_(b+.1,'sub',.7);
ADD(t=>OWN(190,1490,1.25,{mood:t>b?'sad':'',r:mix([[96,-250],[110,-300]],IR,pr(t,b,.3))}),-1,'none',{live:1});
HEAD(0,[[['धंदा',T+.03]],[['बसला',b,'rk']]]);}
// ---- 19. तर पन्नासचा शेअर, चाळीसवरही येऊ शकतो.
T=w(107,'पन्नासचा');PAGE(T-.02);{const s0=w(109,'चाळीसवरही');PRICE(40,T+.06,s0,w(110,'येऊ'),'-₹10');
ADD(TX(470,1600,'उदाहरण · याहून खालीही जाऊ शकतो',38,K.grey),w(111,'शकतो'),'fade');
HEAD(0,[[['₹50',T+.02],['चा',T+.02],['शेअर',w(108,'शेअर')]],[['₹40',s0,'rk'],['वरही',s0,'rk']]]);}
// ---- 20. हा सल्ला नाही, फक्त माहिती. (still page, no effects)
T=w(112,'हा');PAGE(T-.02);{
ADD(CARDP(230,760,480,520,SQ(470,1020,280,1))+TAPE(470,760,-3),-1,'none');
HEAD(0,[[['हा',T+.02],['सल्ला',w(113,'सल्ला')],['नाही',w(114,'नाही')]],[['फक्त',w(115,'फक्त')],['माहिती',w(116,'माहिती')]]]);}
// ---- 21. मग हा शेअर विकत मिळतो कुठे?
T=w(117,'मग');PAGE(T-.02);{const z=w(119,'शेअर'),v=w(120,'विकत'),m0=w(121,'मिळतो'),k0=w(122,'कुठे');
ADD(GR(1600),-1,'none');
ADD(t=>TRD(240,1590,1.65,{mood:t>m0?'think':'',r:mix(IR,[[104,-250],[130,-330]],pr(t,v-.05,.35,'back')),blink:bl(t,48.7)}),-1,'none',{live:1});
ADD(t=>SQ(660,860,130*bump(t,m0,.12),1),z,'pop',{live:1,c:[660,860],d:.24});s_(z,'pop_ui',.8);
ADD(PRT(500,1000,.8,'₹50'),v,'pop',{c:[500,1000],d:.24});s_(v,'coin',.8);
ADD(PLATE(640,1590,1.7,'कुठे?',240,K.gold),k0,'drop',{c:[640,1450],d:.26});s_(k0+.1,'thock',1);
HEAD(0,[[['हा',w(118,'हा')],['शेअर',z]],[['मिळतो',m0,'k'],['कुठे?',k0,'k']]]);}
// ---- 22. ते उद्या. शेअर समजला असेल, तर कमेंटमध्ये लिहा, मालक. आणि फॉलो करा.
T=w(123,'ते');PAGE(T-.04);{const T22=T,u=w(124,'उद्या'),z=w(125,'शेअर'),s0=w(126,'समजला'),e=w(127,'असेल'),k0=w(129,'कमेंटमध्ये'),li=w(130,'लिहा'),m0=w(131,'मालक'),a=w(132,'आणि'),f=w(133,'फॉलो'),G=['मा','ल','क'];
ADD(CARDP(100,620,740,620,TX(470,725,'उद्या · DAY 02',50,K.gt)+TX(470,835,'शेअर बाजार',92)+TX(470,945,'चालतो कसा?',92)+EXCH(470,1212,.44))+TAPE(470,620,-3),-1,'none',{out:k0-.06,od:.14});s_(u,'chime_up',.4);
ADD(CARDP(230,640,480,480,SQ(470,850,250,1)+TX(470,1070,'छोटा मालक',62))+TAPE(470,640,-3),k0-.04,'drop',{c:[470,880],d:.3});s_(k0,'paper_rustle',.8);
ADD(t=>{const n=clamp(Math.ceil((t-m0)/.09),0,3),on=t>=m0;return Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1386,on?G.slice(0,n).join('')+(n<3||Math.floor(t*4)%2?'|':''):t>li&&Math.floor(t*6)%2?'|':'Comment…',50,on||t>li?K.ink:K.grey,'start')+GG(755,1370,bump(t,m0+.32,.18),Rr(-65,-32,130,64,32,K.green,6)+TX(0,12,'POST',32,'#fff'))},z,'rise',{live:1,c:[470,1370],d:.26});s_(z,'pop_ui',.6);for(let i=0;i<3;i++)s_(m0+i*.09,'tick',.9);s_(m0+.34,'click',.9);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),z+.1,'rise',{c:[300,1545]});
ADD(t=>{const on=t>f+.1;return GG(315,1662,bump(t,a,.05)*bump(t,f+.1,.08),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},z+.2,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(z-.02,[[['ते',T+.02]],[['उद्या',u,'k']]]);
HEAD(k0-.02,[[['शेअर',z],['समजला',s0,'k']],[['असेल',e],['तर',w(128,'तर')]]]);
HEAD(a-.02,[[['COMMENT',k0],['मध्ये',k0+.1],['लिहा',li]],[['मालक',m0,'k']]],250,84);
HEAD(0,[[['आणि',a]],[['FOLLOW',f,'gk'],['करा',w(134,'करा'),'gk']]]);}
// ---- 23. end card (worth saving: the whole lesson on one page)
T=54.5;PAGE(T,'up');{const T23=T,hi=T+2.05;
ADD(CHOC(130,610,30,{gold:44}),T+.3,'pop',{c:[280,760],d:.3});s_(T+.35,'snap',.9);s_(T+.4,'sub',.5);
ADD(t=>SQ(265,745,26*bump(t,hi,.7,.4)*bump(t,T23+3.6,.5,.4),1),T+.6,'none',{live:1});
[0,1,2].forEach(i=>{const t0=T+2.05+i*.55;ADD(t=>`<line x1="484" y1="${688+i*118}" x2="${lerp(486,[668,612,752][i],pr(t,t0,.4,'inout'))}" y2="${686+i*118}" stroke="#f7c44a" stroke-width="30" opacity=".8"/>`,t0,'none',{live:1});s_(t0,'marker',.7)});   // the three lines are marked one by one: no frozen end
[['1 शेअर =','छोटा भाग',K.ink],['भाव वाढला','तर नफा',K.ink],['नफा वाटला','तर DIVIDEND',K.ink]].forEach(([a,b,cl],i)=>{const t0=T+.6+i*.24;ADD(TX(480,650+i*118,a,44,K.ink,'start')+TX(480,700+i*118,b,44,cl,'start'),t0,'rise',{c:[600,680+i*118],d:.26});s_(t0,'pop_ui',.5)});
ADD(TX(470,1080,'खात्री दोन्हीची नाही',56,K.red)+L(130,1130,810,1130,4,'#d8d2c4'),T+1.35,'rise',{c:[470,1070]});s_(T+1.35,'thock',.6);
ADD(TX(470,1220,'@mr.sachinx191',60)+TX(470,1310,'COMMENT: मालक',56),T+1.55,'rise',{c:[470,1270]});
ADD(PTAG(1420,'उद्या: शेअर बाजार चालतो कसा?',K.gold,K.ink,120,700,46),T+1.75,'pop',{c:[470,1420],d:.24});s_(T+1.75,'pop_ui',.6);
ADD(TX(470,1550,'हा सल्ला नाही, फक्त माहिती',44)+TX(470,1620,"Source: SEBI, Beginner's Guide to the Capital Markets",27,K.grey),T+1.0,'fade');
HEAD(0,[[['शेअर म्हणजे',T+.2]],[['नक्की काय?',T+.35,'k']]]);}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
}
