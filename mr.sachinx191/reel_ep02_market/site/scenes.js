const CURSOR='';
// ep02 "शेअर बाजार चालतो कसा?" (@mr.sachinx191). Look: Paper Market (user, 23 Dec 2026). Art = paper.js, storyboard = sb/storyboard_paper_src.html (approved).
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
[[16,'गुंतवणूकदार',5.95],[128,'उद्यासाठी',53.72]].forEach(([i,w,v])=>{if(SW[i]===w)WT[i]=v;else console.error('WT fix miss',i,w)});
const c=(ph,after=-1)=>+(Q(ph,after)-.12).toFixed(2);
camAt=()=>({s:1,x:0,y:0,r:0});   // paper stays still: no ambient camera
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 02/20',34),-1,'none');return PG}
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

// ---------- shared drawings ----------
const GR=(y=1560,x1=90,x2=850)=>L(x1,y,x2,y,8)+`<rect x="${x1}" y="${y+6}" width="${x2-x1}" height="26" fill="url(#hat)"/>`;
const NAME=(x,y,t,cl)=>Rr(x-105,y-38,210,60,30,cl,6)+TX(x,y+6,t,38,'#fff');
const mix=(a,b,q)=>a.map((p,i)=>p.map((v,k)=>lerp(v,b[i][k],q)));
const ST=[[250,760],[650,960],[290,1240],[640,1500]];
const icon=[(x,y)=>BUST(x,y-6,1.5,K.gold),(x,y)=>GG(x,y,1,Rr(-62,-34,124,92,14,'#d9a86a')+P('M-24 -34 V-60 H24 V-34')+L(-62,8,62,8,6)+Rr(-12,-4,24,26,4,K.gold,5)),(x,y)=>GG(x,y+62,.24,EXCH(0,0,1,'')),(x,y)=>GG(x,y+62,.38,SAFE(0,0,1,0))];
const LAB=[['YOU','तुम्ही'],['BROKER','SEBI-registered'],['EXCHANGE','NSE · BSE'],['DEMAT','डिजिटल तिजोरी']];
const seg=['M330 822 Q470 834 562 900','M590 1040 Q480 1130 380 1170','M370 1320 Q470 1380 550 1430'];
const segEl=seg.map(d=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);return e});
const LET=(x,y,s,r=0)=>GG(x,y,s,Rr(-66,-44,132,88,8,'#fff')+P('M-66 -40 L0 14 L66 -40','none',6)+C(0,16,16,K.green,5),r);
const XA=(t,x,y,r)=>{ADD(`<path d="M${x-r} ${y-r} Q${x} ${y+8} ${x+r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,t,'draw',{d:.2});ADD(`<path d="M${x+r} ${y-r} Q${x-6} ${y} ${x-r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,t+.14,'draw',{d:.2});s_(t,'slash',.8);s_(t+.1,'sub',.6)};

function buildScenes(){
const END=59.2;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
let T;
// ---- 1. तुम्ही एक शेअर विकत घेतला / तो विकला कोणी?
PAGE(0);T=c('तो विकला');
ADD(GR(1600),-.6,'draw',{out:T,c:[420,1600]});
ADD(t=>{const q=pr(t,.12,.36,'back');return BOY(420,1590,2.15,{r:mix([[84,-220],[74,-160]],[[112,-286],[130,-366]],q),blink:t>.9&&t<1.0})},-1,'none',{live:1,k:[[T-.05,.42,{y:900}]],out:T+.3});
ADD(P('M250 640 l-50 -40 M225 740 l-66 -8 M860 560 l34 -50','none',9),.34,'draw',{d:.25,out:T});
ADD(CERT(0,0,1),.22,'none',{c:[0,0],k:[[0,.01,{x:560,y:1180,s:.6,r:-14}],[.22,.34,{x:680,y:735,s:1.2,r:7},'back'],[T,.5,{x:440,y:1000,s:2.5,r:-5}]]});
s_(.02,'pencil',.7);s_(.24,'pop_ui',.8);s_(T,'swish',.8);
HEAD(T-.02,[[['तुम्ही',-.4],['एक',-.4],['शेअर',c('शेअर'),'k']],[['विकत',c('विकत')],['घेतला.',c('घेतला')]]]);
HEAD(0,[[['तो',T],['विकला',c('विकला')]],[['कोणी?',c('कोणी'),'k']]]);
ADD(LENS(0,0,1.4),T+.12,'fade',{c:[0,0],k:[[0,.01,{x:250,y:880}],[T+.15,.75,{x:665,y:1230}]]});
ADD(TX(745,800,'?',330,K.red),c('कोणी'),'stamp',{c:[745,690]});s_(c('कोणी'),'sub',.7);
// ---- 2. कंपनीने? नाही.
T=c('कंपनीने');PAGE(T-.2);
ADD(GR(1560),T-.1,'draw',{d:.3});ADD(BLDG(465,1555,1.95,'COMPANY'),T-.12,'draw',{d:.7});s_(T-.05,'pencil',.8);
HEAD(0,[[['कंपनीने?',T]],[['नाही.',c('नाही'),'rk']]]);XA(c('नाही'),470,1130,300);
// ---- 3. रोजच्या बाजारात, तो विकतो दुसरा एखादा गुंतवणूकदार
T=c('रोजच्या');PAGE(T-.2);
ADD(GR(1580),T-.1,'draw',{d:.3});
{const kc=[];OHLC.forEach(([o,cl],i)=>ADD(CNDL(150,1500,70,3.1,0,i+1).split(/(?=<line)/)[i],T+.05+i*.075,'pop',{d:.2,c:[150+i*70,1200],out:c('तो विकतो')-.35}));s_(T+.05,'ticks',.45)}
HEAD(c('तो विकतो')-.2,[[['रोजच्या',T]],[['बाजारात',c('बाजारात'),'k']]]);
{const a=c('तो विकतो')-.25,b=a+.95;
ADD(t=>SELLER(560,1570,2.15,{walk:t<b?(b-t)*11:0,l:mix([[-84,-220],[-74,-160]],[[-108,-230],[-150,-264]],pr(t,b-.1,.4,'back')),blink:t>6.2&&t<6.3}),a,'none',{live:1,k:[[0,.01,{x:900}],[a,b-a,{x:0},'out']]});
[0,.28,.56].forEach(d=>s_(a+.1+d,'step',.6));
ADD(CERT(215,960,1.05,-6),b,'pop',{c:[215,960]});s_(b,'pop_ui',.8);}
HEAD(0,[[['विकतो',c('विकतो')],['दुसरा',c('दुसरा'),'k']],[['गुंतवणूकदार',c('गुंतवणूकदार')]]]);
ADD(NAME(560,1680,'SELLER',K.red),c('गुंतवणूकदार')+.1,'pop',{c:[560,1675]});
// ---- 4. शेअर बाजार म्हणजे, घेणारा आणि विकणारा यांची भेट
T=c('शेअर बाजार');PAGE(T-.16);
ADD(GR(1540),T-.05,'draw',{d:.35});s_(T,'pencil',.5);
HEAD(c('घेणारा')-.12,[[['शेअर',T],['बाजार',c('बाजार म्हणजे')]],[['म्हणजे?',c('म्हणजे'),'k']]]);
HEAD(0,[[['घेणारा',c('घेणारा'),'gk'],['+',c('आणि विकणारा')],['विकणारा',c('विकणारा'),'rk']],[['= भेट',c('भेट'),'k']]]);
{const g=c('घेणारा')-.45,v=c('विकणारा')-.4,m=c('यांची'),w=.8,idle=[[84,-220],[74,-160]],il=[[-84,-220],[-74,-160]];
ADD(t=>SELLER(690,1530,1.7,{walk:t<v+w?(v+w-t)*11:0,l:mix(il,[[-104,-240],[-124,-292]],pr(t,m,.35,'back')),blink:t>9.6&&t<9.7}),v,'none',{live:1,k:[[0,.01,{x:700}],[v,w,{x:0},'out']]});
ADD(t=>BOY(255,1530,1.7,{walk:t<g+w?(t-g)*11+.01:0,r:mix(idle,[[110,-240],[126,-290]],pr(t,m,.35,'back')),blink:t>8.6&&t<8.7}),g,'none',{live:1,k:[[0,.01,{x:-600}],[g,w,{x:0},'out']]});
[g,v].forEach(a=>[.05,.33,.6].forEach(d=>s_(a+d,'step',.55)));
ADD(NAME(255,1645,'BUYER',K.green),c('घेणारा')+.15,'pop',{c:[255,1640]});ADD(NAME(690,1645,'SELLER',K.red),c('विकणारा')+.15,'pop',{c:[690,1640]});
ADD(COIN(0,0,44),m,'pop',{c:[0,0],k:[[0,.01,{x:330,y:1130}],[m+.1,.5,{x:560,y:975}]]});
ADD(CERT(0,0,.86),m,'pop',{c:[0,0],k:[[0,.01,{x:610,y:960,r:8}],[m+.1,.5,{x:474,y:790,r:-4}]]});
ADD(ARR('M395 1160 H545 M520 1134 L547 1160 L520 1186',K.green,11),c('भेट'),'draw',{d:.3});ADD(ARR('M545 1240 H395 M420 1214 L393 1240 L420 1266',K.red,11),c('भेट')+.08,'draw',{d:.3});
s_(m+.1,'swish',.6);s_(c('भेट'),'coin',.35);s_(c('भेट'),'sub',.6);}
// ---- 5. ही भेट होते एक्सचेंजवर / दोन मोठे एक्सचेंज / बीएसई 150+
T=c('ही भेट');PAGE(T,'up');const X2=c('भारतात दोन'),X3=c('बीएसई तर');
ADD(GR(1540),T+.1,'draw',{d:.3,out:X2-.1});ADD(EXCH(465,1530,1.12),T+.15,'draw',{d:.95,out:X2-.1});s_(T+.2,'pencil',.8);
ADD(BOY(330,1535,.62),T+.75,'rise',{out:X2-.1});ADD(SELLER(600,1535,.62),T+.85,'rise',{out:X2-.1});s_(T+.8,'pop_ui',.5);
HEAD(X2-.12,[[['भेट',c('भेट होते')],['होते',c('होते')]],[['EXCHANGE',c('एक्सचेंजवर'),'k'],['वर',c('एक्सचेंजवर')+.2]]]);
ADD(GR(1450),X2,'draw',{d:.3,out:X3});
ADD(EXCH(275,1440,.56,''),X2,'draw',{d:.6,k:[[X3,.45,{x:-900}]],out:X3+.4});ADD(EXCH(670,1440,.56,''),X2+.3,'draw',{d:.6,k:[[X3+.02,.55,{x:-205,y:140,s:1.64}]],c:[670,1440],out:X3+.55,od:.12});
s_(X2+.05,'pencil',.6);s_(X2+.35,'pencil',.5);
[[275,'NSE','एनएसई'],[670,'BSE','बीएसई']].forEach(([x,n,w],i)=>{ADD(Rr(x-122,908,260,128,18,K.ink)+Rr(x-130,898,260,128,18,K.gold,8)+TX(x,990,n,86)+L(x,1026,x,1130,9),c(w),'drop',{c:[x,960],out:X3,k:i?[]:[[X3,.45,{x:-900}]]});s_(c(w),'thock',.8)});
HEAD(X3-.12,[[['भारतात',X2],['2 मोठे',c('दोन मोठे'),'k']],[['EXCHANGE',c('एक्सचेंज एनएसई')]]]);
{const y=c('दीडशे');
ADD(GR(1590),X3+.2,'draw',{d:.3});ADD(EXCH(465,1580,.92,'BSE'),X3+.5,'fade',{d:.12});
ADD(CARDP(180,640,570,330)+TAPE(465,640,-3),X3+.3,'drop',{c:[465,800]});s_(X3+.3,'paper_rustle',.5);
ADD(t=>TX(465,870,Math.round(lerp(2026,1875,pr(t,y-.1,1.0,'inout'))),210)+`<g opacity="${pr(t,y+.95,.3)}">${TX(465,936,'स्थापना',44,K.gt)}</g>`,X3+.4,'fade',{live:1});
s_(y-.1,'ticks',.7);s_(y+.9,'sub',.7);
HEAD(0,[[['BSE:',X3],['150+ वर्षं',y,'k']],[['जुनं',c('जुनं')]]]);}
// ---- 6. पण तुम्ही थेट एक्सचेंजवर जाऊ शकत नाही
T=c('पण तुम्ही');PAGE(T-.05);{const n=c('शकत'),T6=T;
ADD(GR(1580),T,'draw',{d:.3});ADD(EXCH(570,1572,.86),T+.05,'draw',{d:.7});s_(T+.1,'pencil',.6);
ADD(t=>BOY(225,1575,1.35,{walk:t<T6+1.15?(t-T6)*11+.01:0,mood:t>n?'sad':'',blink:t>n+.3&&t<n+.4}),T+.25,'none',{live:1,k:[[0,.01,{x:-420}],[T+.25,.95,{x:0},'out']]});[.4,.68,.95].forEach(d=>s_(T+d,'step',.55));
ADD(Rr(330,1330,24,250,6,K.ink),T+.3,'draw',{d:.3});
ADD(Rr(330,1330,520,56,12,'#fff',8)+[0,1,2,3].map(i=>`<path d="M${390+i*120} 1334 h52 l-30 48 h-52Z" fill="${K.red}"/>`).join(''),T+.5,'fade',{c:[342,1358],k:[[0,.01,{r:-78}],[n-.2,.32,{r:0},'bounce']]});s_(n+.02,'thud',.9);
ADD(C(600,860,82,K.red,9)+Rr(545,842,110,36,6,'#fff',0),n+.1,'stamp',{c:[600,860],d:.25});s_(n+.12,'sub',.6);
HEAD(0,[[['थेट',c('थेट')],['EXCHANGE?',c('एक्सचेंजवर',18)]],[['नाही.',c('शकत')+.12,'rk']]]);}
// ---- 7. मग शेअर येतो कसा? ऑर्डर → ब्रोकर → एक्सचेंज
T=20.0;PAGE(T);{const tY=c('तुमची'),tO=c('ऑर्डर'),tB=c('ब्रोकरकडे'),tT=c('तिथून'),tE=c('एक्सचेंजवर',23);
seg.forEach((d,i)=>ADD(ARR(d,K.grey,8,'stroke-dasharray="4 22"'),T+.3+i*.12,'fade'));
const on=[tY,tB+.05,tE+.1,99];
ST.forEach(([x,y],i)=>{ADD(C(x+8,y+10,98,K.ink)+C(x,y,98,K.white,8)+TX(x,y+48,'?',140,K.red),T+.25+i*.12,'pop',{c:[x,y],out:i<3?on[i]:0,od:.12});s_(T+.25+i*.12,'pop_ui',.35);
 if(i<3){ADD(C(x+8,y+10,98,K.ink)+C(x,y,98,'#fbe3a4',8)+icon[i](x,y),on[i],'pop',{c:[x,y]});s_(on[i],'thock',.7);
  const e=i%2,ax=e?x-122:x+122;ADD(TX(ax,y-2+(i?0:-52),LAB[i][0],56,K.ink,e?'end':'start')+TX(ax,y+44+(i?0:-56),LAB[i][1],32,K.ink,e?'end':'start'),on[i]+.08,'fade',{d:.2})}});
[[0,tO+.05,tB],[1,tT,tE]].forEach(([i,a,b])=>{const Ln=segEl[i].getTotalLength();
 const P2=PG.parts.length;ADD(ARR(seg[i],K.gd,12),a,'draw',{d:Math.max(.4,b-a)});
 ADD(t=>{const q=E.inout(clamp((t-a)/(b-a))),pt=segEl[i].getPointAtLength(Ln*q);return LET(pt.x,pt.y-14,.85,i?-14:14)},a-.05,'pop',{live:1,d:.2,c:[segEl[i].getPointAtLength(0).x,segEl[i].getPointAtLength(0).y],out:b+.1,od:.15});s_(a,'swish',.6)});
HEAD(tY-.14,[[['मग',T+.02],['शेअर',T+.14]],[['येतो',c('येतो')],['कसा?',c('कसा'),'k']]]);
HEAD(tT-.14,[[['ORDER',tO],['जाते',c('जाते')]],[['BROKER',tB,'k'],['कडे',tB+.25]]]);
HEAD(0,[[['तिथून',tT],['पुढे',tT+.22]],[['EXCHANGE',tE,'k'],['वर',tE+.25]]]);}
// ---- 8. विकणाऱ्याशी जोडी जुळते
T=c('तिथे');PAGE(T-.05,'up');{const v=c('विकणाऱ्याशी'),j=c('जोडी'),m=c('जुळते');
ADD(EXCH(465,1040,.6),T,'draw',{d:.55});s_(T+.05,'pencil',.6);
const slip=(cl,bg,n)=>Rr(-160,-90,330,190,14,K.ink)+Rr(-170,-100,330,190,14,bg,8)+TX(-5,-18,n,72,cl)+TX(-5,50,'1 शेअर ₹100',42);
ADD(slip(K.green,'#d5f0de','BUY'),T+.1,'fromL',{c:[0,0],k:[[0,.01,{x:250,y:1230,r:-6}],[j,.3,{x:296,y:1240,r:0},'back']]});
ADD(slip(K.red,'#f9d6d3','SELL'),v,'fromR',{c:[0,0],k:[[0,.01,{x:690,y:1250,r:6}],[j,.3,{x:646,y:1240,r:0},'back']]});
s_(T+.12,'swish',.5);s_(v,'swish',.6);s_(j+.12,'thock',.8);
ADD(GG(470,1520,1,`<rect x="-250" y="-80" width="500" height="160" rx="24" fill="none" stroke="${K.green}" stroke-width="14"/>`+TX(0,38,'MATCH ✓',104,K.green),-6),m,'stamp',{c:[470,1520],d:.22});s_(m+.08,'stamp',1);
ADD(TX(470,1670,'उदाहरण',34,K.grey),T+.4,'fade');
HEAD(0,[[['विकणाऱ्याशी',v]],[['जोडी',j,'gk'],['जुळते',m,'gk']]]);}
// ---- 9. दुसऱ्याच दिवशी (T+1)
T=c('आणि दुसऱ्याच');PAGE(T);{const a=c('दुसऱ्याच');
[[270,'आज','T',0,T+.05],[660,'उद्या','T+1',1,a]].forEach(([x,n,b,on,t0])=>{ADD(CARDP(x-165,820,330,400,Rr(x-165,820,330,104,24,on?K.gold:'#cfd4d6',8)+TX(x,893,n,60)+TX(x,1110,b,on?130:150)+[-80,80].map(d=>Rr(x+d-10,790,20,60,8,K.ink,4)).join('')),t0,'drop',{c:[x,1020],d:.3});s_(t0,on?'thock':'paper_rustle',.7)});
ADD(ARR('M340 1330 Q470 1430 600 1330 M556 1326 L604 1326 L600 1374',K.gd,14),a+.12,'draw',{d:.35});s_(a+.12,'marker',.5);
ADD(TX(465,1530,'पुढचा TRADING दिवस',50),c('दिवशी'),'rise',{c:[465,1510]});
HEAD(0,[[['दुसऱ्याच',a]],[['दिवशी',c('दिवशी'),'k']]]);}
// ---- 10. शेअर → डीमॅट → डिजिटल तिजोरी
T=c('शेअर येऊन');PAGE(T-.02);{const o=T+.55,b=c('बसतो'),cl=c('शेअरच्या'),d2=c('डिजिटल');
ADD(GR(1560),T,'draw',{d:.3});
const kk=[[cl+.1,.5,{x:65,y:-80,s:1.207}]];
ADD(SAFE(400,1550,1.45,0),T+.05,'draw',{d:.5,c:[400,1550],out:o,od:.12});s_(T+.08,'pencil',.7);
ADD(SAFE(400,1550,1.45,2),o,'fade',{d:.12,c:[400,1550],out:cl-.02,od:.12});s_(o,'click',.8);
ADD(CERT(0,0,1),b-.3,'pop',{c:[0,0],k:[[0,.01,{x:730,y:680,s:.8,r:12}],[b,.6,{x:409,y:1309,s:1.247,r:-5}]],out:cl-.02,od:.12});s_(b,'swish',.7);s_(b+.5,'thock',.6);
ADD(t=>SAFE(400,1550,1.45,0,360*pr(t,cl+.25,.8,'inout')),cl-.1,'fade',{live:1,d:.12,k:kk,c:[400,1550]});s_(cl,'thud',.8);s_(cl+.25,'ticks',.6);s_(cl+1.05,'click',1);
ADD(Rr(255,1620,420,84,42,K.white,7)+TX(465,1678,'NSDL · CDSL',48),d2,'pop',{c:[465,1662]});s_(d2,'pop_ui',.5);
HEAD(cl-.02,[[['शेअर →',T]],[['DEMAT',c('डीमॅट'),'k'],['मध्ये',c('अकाउंटमध्ये')+.2]]]);
HEAD(0,[[['शेअरची',cl],['डिजिटल',d2]],[['तिजोरी',c('तिजोरीत'),'k']]]);}
// ---- 11. 24 कोटी+ डीमॅट अकाउंट्स
T=c('आज भारतात');PAGE(T-.04,'up');{const n=c('चोवीस'),k2=c('कोटींहून');
HEAD(0,[[['आज',T],['भारतात',c('भारतात अशी'),'k']]],330);
ADD(CARDP(100,540,740,290)+TAPE(470,540,3),T+.35,'drop',{c:[470,680]});s_(T+.35,'paper_rustle',.5);
ADD(t=>{const v=Math.round(24*pr(t,n-.35,.5,'inout'));return t<k2?TX(470,710,v,152):TX(470,710,'24 कोटी+',152)},n-.35,'fade',{live:1,d:.1});s_(n-.35,'ticks',.6);s_(k2,'sub',.9);
ADD(TX(470,788,'DEMAT ACCOUNTS',48,K.gt),c('डीमॅट अकाउंट्स'),'rise',{c:[470,780]});
for(let r=0;r<5;r++)ADD(Array.from({length:7},(_,i)=>GG(165+i*104,1110+r*112,.22,SAFE(0,0,1,0))).join(''),T+.6+r*.34,'pop',{c:[470,1080+r*112],d:.25});[0,1,2,3,4].forEach(r=>s_(T+.6+r*.34,'pop_ui',.3));
ADD(Rr(245,1610,450,62,31,K.white,6)+TX(470,1654,'Source: SEBI · Nov 2026',32),c('अकाउंट्स'),'fade');}
// ---- 12. सगळ्यावर नजर ठेवते सेबी
T=c('आणि या');PAGE(T-.02);{const z=c('नजर'),b=c('सेबी');
[170,365,560,755].forEach((x,i)=>{ADD(C(x+6,1348,84,K.ink)+C(x,1340,84,K.white,8)+GG(x,1340,.86,icon[i](0,0))+TX(x,1480,LAB[i][0],i==2?34:40)+(i<3?L(x+90,1340,x+104,1340,9):''),T+.12+i*.1,'pop',{c:[x,1340]});s_(T+.12+i*.1,'pop_ui',.35)});
ADD(t=>SHIELD(465,770,1.5,20*(pr(t,z+.45,.25,'inout')*-1+pr(t,z+.8,.35,'inout')*2-pr(t,z+1.25,.2,'inout'))),z-.1,'pop',{live:1,c:[465,770],d:.4});s_(z-.1,'swish',.7);
ADD(`<path d="M330 990 L170 1240 M465 1010 V1240 M600 990 L760 1240" stroke="${K.gd}" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round"/>`,z+.25,'fade');
HEAD(0,[[['सगळ्यावर',c('सगळ्यावर')],['नजर:',z]],[['SEBI',b,'k']]]);s_(b,'sub',.8);}
// ---- 13. मग शेअरची किंमत ठरवतं कोण?
T=c('मग शेअरची');PAGE(T-.04);{const k1=c('किंमत'),T13=T;
ADD(GR(1580),T,'draw',{d:.3});ADD(t=>BOY(250,1570,1.6,{mood:'think',r:mix([[84,-220],[74,-160]],[[96,-226],[36,-300]],pr(t,T13+.35,.4,'back')),blink:(t>39.2&&t<39.3)}),T,'rise',{live:1,c:[250,1570]});s_(T+.05,'pencil',.5);
ADD(GG(606,1010,1.25,P('M-60 -150 Q-20 -260 60 -290','none',7)+P('M-150 -70 L-70 -150 H150 V110 H-150Z',K.gold,9)+C(-70,-84,18,K.paper,7)+TX(10,54,'₹ ?',130),8),k1-.35,'drop',{c:[695,648],live:0,k:[[0,.01,{r:16}],[k1-.2,.35,{r:-9}],[k1+.15,.35,{r:5}],[k1+.5,.35,{r:-2}],[k1+.85,.3,{r:0}]]});s_(k1-.3,'swish',.6);
HEAD(0,[[['मग',T],['शेअरची',c('शेअरची')],['किंमत',k1,'k']],[['ठरवतं',c('ठरवतं')],['कोण?',c('कोण')]]]);s_(c('कोण'),'sub',.5);}
// ---- 14. कंपनी नाही, सेबी पण नाही
T=c('कंपनी नाही');PAGE(T-.06);{const a=c('नाही सेबी'),b=c('सेबी पण'),d=c('नाही घेणारे');
ADD(GR(1420),T,'draw',{d:.3});ADD(BLDG(255,1412,1,'COMPANY'),T+.02,'draw',{d:.42});s_(T+.02,'pencil',.6);
ADD(SHIELD(680,1200,1.15)+TX(680,1022,'SEBI',62),b,'pop',{c:[680,1200]});s_(b,'pop_ui',.6);
XA(a,260,1220,130);XA(d-.08,680,1220,130);
HEAD(0,[[['कंपनी',T],['नाही',a,'rk']],[['SEBI पण',b],['नाही',d-.08,'rk']]]);}
// ---- 15. घेणारे जास्त → भाव वर / विकणारे जास्त → भाव खाली
T=c('घेणारे जास्त');PAGE(T-.1);{const v=c('विकणारे जास्त'),u=c('भाव वर'),dn=c('भाव खाली'),w=c('वर'),kh=c('खाली'),T15=T;
ADD(CARDP(100,560,740,470,TX(135,625,'ORDER BOOK · उदाहरण',34,K.grey,'start')+TX(465,690,'घेणारे',46,K.green,'end')+TX(495,690,'विकणारे',46,K.red,'start')+L(480,650,480,1000,5))+TAPE(470,560,-3)+CARDP(100,1090,740,520,[1200,1310,1420,1530].map(y=>L(130,y,810,y,3,'#d8d2c4')).join('')+TX(135,1150,'भाव · उदाहरण',34,K.grey,'start')),-1,'none');
ADD(t=>{const q0=pr(t,T15,.55),q=pr(t,v,.6,'inout'),b=lerp(.5,1,q0)-.64*q,s=lerp(.5,.36,q0)+.64*q;return [0,1,2,3].map(i=>Rr(468-330*b*(1-i*.14),716+i*70,330*b*(1-i*.14),46,8,K.green,6)+Rr(492,716+i*70,330*s*(1-i*.14),46,8,K.red,6)).join('')},-1,'none',{live:1});
s_(T,'swish',.5);s_(v,'swish',.5);
const cand=(dn,t0,sp,out)=>OHLC.forEach((_,i)=>{const cx=160+i*68;ADD(CNDL(160,1560,68,1.8,dn,i+1).split(/(?=<line)/)[i],t0+i*sp,'pop',{c:[cx,1400],d:.2,out});s_(t0+i*sp,'tick',.45+.03*i)});
cand(0,u,.095,v-.02);cand(1,dn-.25,.1,0);
ADD(ARR('M770 1216 V1132 M740 1162 L770 1130 L800 1162',K.green,16),w,'draw',{d:.3,out:v-.02});ADD(ARR('M770 1190 V1330 M738 1294 L770 1332 L802 1294',K.red,16),kh,'draw',{d:.3});
s_(w,'chime_up',.35);s_(kh,'sub',.7);
HEAD(v-.14,[[['घेणारे',T],['जास्त',c('जास्त तर भाव वर')]],[['भाव',u],['वर ↑',w,'gk']]]);
HEAD(0,[[['विकणारे',v],['जास्त',c('जास्त',44.2)]],[['भाव',dn],['खाली ↓',kh,'rk']]]);}
// ---- 16. मागणी आणि पुरवठा + disclaimer
T=c('म्हणजे मागणी');PAGE(T-.04);{const a=c('मागणी'),b=c('पुरवठा'),d=c('हा सल्ला');
const tilt=t=>-9*pr(t,a+.1,.5,'back')+16*pr(t,b+.1,.5,'back')-7*pr(t,d,.6,'inout');
ADD(t=>L(90,1540-140*pr(t,d,.5,'inout'),850,1540-140*pr(t,d,.5,'inout'),8),T,'fade',{live:1});
const drop=(t,t0,x,cl)=>t<t0?'':BUST(x,139-240*(1-pr(t,t0,.3,'out')),.72,cl);
ADD(t=>{const th=tilt(t),z=pr(t,d,.5,'inout'),y=lerp(1530,1390,z),s=lerp(1.05,1,z);
 const pan=(q,cl,n,ps)=>GG(q,0,1,ps+P('M0 8 L-96 170 M0 8 L96 170','none',6)+P('M-110 170 H110 Q90 250 0 250 Q-90 250 -110 170Z',cl)+TX(0,228,n,42,'#fff'),-th);
 return GG(465,y,s,P('M-110 0 H110 L80 -34 H-80Z','#d9a86a')+Rr(-12,-470,24,440,8,'#e9bd82')+GG(0,-460,1,Rr(-290,-12,580,24,12,K.gold)+pan(-250,K.green,'मागणी',[-58,0,58].map((x,i)=>drop(t,a+i*.1,x,K.gold)).join(''))+pan(250,K.red,'पुरवठा',[-58,0,58].map((x,i)=>drop(t,b+i*.1,x,'#e2706b')).join(''))+C(0,0,24,'#fff'),th))},T,'rise',{live:1,d:.3});
s_(T+.02,'pencil',.5);[0,.1,.2].forEach(k=>{s_(a+.15+k,'thock',.5);s_(b+.15+k,'thock',.5)});
ADD(CARDP(130,1470,680,150,TX(470,1564,'हा सल्ला नाही, फक्त माहिती',50))+TAPE(470,1470,-2),d,'rise',{c:[470,1540],d:.35});
HEAD(0,[[['मागणी',a,'gk']],[['आणि',c('आणि पुरवठा')],['पुरवठा',b,'rk']]]);}
// ---- 17. CTA: MARKET + follow
T=c('ही साखळी');PAGE(T-.04);{const cm=c('कमेंटमध्ये'),li=c('लिहा'),mk=c('मार्केट'),u=53.28,f=c('फॉलो');
[170,365,560,755].forEach((x,i)=>{ADD(C(x+5,656,70,K.ink)+C(x,650,70,K.white,8)+GG(x,650,.7,icon[i](0,0))+(i<3?ARR(`M${x+82} 650 h28`,K.gd,10):''),T+.2+i*.16,'pop',{c:[x,650],out:u});s_(T+.2+i*.16,'pop_ui',.4)});
HEAD(u-.02,[[['साखळी',c('साखळी')]],[['समजली?',c('समजली'),'k']]],230);
ADD(TX(470,1262,'COMMENT मध्ये लिहा',46),cm,'rise',{c:[470,1250]});
ADD(t=>{const n=Math.max(0,Math.min(6,Math.floor((t-li)/.09)+1)),tx='MARKET'.slice(0,t<li?0:n);return Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1384,tx||'Comment…',46,tx?K.ink:K.grey,'start')+Rr(690,1338,130,64,32,K.green,6)+TX(755,1382,'POST',32,'#fff')},cm,'rise',{live:1,c:[470,1370]});s_(cm,'swish',.5);for(let i=0;i<6;i++)s_(li+i*.09,'tick',.6);
ADD(GG(470,1000,1,Rr(-350,-100,716,230,30,K.ink)+Rr(-362,-114,716,230,30,K.gold,9)+TX(-4,58,'MARKET',156),-3),mk,'stamp',{c:[470,1000],d:.26,out:u});s_(mk+.1,'stamp',1);s_(mk+.1,'sub',.8);
ADD(CARDP(100,640,740,480,TX(470,740,'उद्या · DAY 03',46,K.gt)+TX(470,870,'ट्रेडिंग की',100)+TX(470,1000,'इन्व्हेस्टिंग?',100))+TAPE(470,640,-3),c('उद्यासाठी'),'drop',{c:[470,880]});s_(c('उद्यासाठी'),'paper_rustle',.7);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),u,'rise',{c:[300,1540]});
ADD(t=>{const on=t>f+.1,p=on?1+.12*Math.sin(Math.PI*clamp((t-f-.1)/.25)):1;return GG(315,1662,p,Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},u+.08,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(0,[[['उद्यासाठी',c('उद्यासाठी')]],[['FOLLOW',f,'gk'],['करा',c('करा')]]]);}
// ---- 18. end card
T=55.3;PAGE(T,'up');{
ADD(GR(1300),T+.15,'draw',{d:.35});ADD(`<g opacity=".5">${EXCH(465,1292,1,'')}</g>`,T+.15,'draw',{d:.9});s_(T+.2,'pencil',.7);
const sh=t=>t>T+1.05&&t<T+2.1?Math.sin((t-T-1.05)*18)*10*(1-clamp((t-T-1.05)/1.05)):0;
ADD(t=>SELLER(620,1295,1.2,{walk:t<T+.95?(T+.95-t)*11:0,l:mix([[-84,-220],[-74,-160]],[[-94,-226],[-128,-206+sh(t)]],pr(t,T+.8,.3)),blink:t>58&&t<58.1}),T+.3,'none',{live:1,k:[[0,.01,{x:620}],[T+.3,.65,{x:0},'out']]});
ADD(t=>BOY(310,1295,1.2,{walk:t<T+.95?(t-T)*11+.01:0,r:mix([[84,-220],[74,-160]],[[94,-226],[128,-206+sh(t)]],pr(t,T+.8,.3)),blink:t>57.4&&t<57.5}),T+.3,'none',{live:1,k:[[0,.01,{x:-560}],[T+.3,.65,{x:0},'out']]});
s_(T+1.05,'thock',.8);s_(T+1.05,'sub',.8);
ADD(TX(470,1440,'@mr.sachinx191',60),T+.9,'rise',{c:[470,1420]});ADD(TX(470,1510,'COMMENT: MARKET',42,K.gt),T+1.1,'rise',{c:[470,1500]});
ADD(TX(470,1600,'हा सल्ला नाही, फक्त माहिती',38)+TX(470,1652,'Source: SEBI (Nov 2026) · BSE · NSE',28,K.grey),T+1.35,'fade');
HEAD(0,[[['BUYER + SELLER',T+.35]],[['= शेअर बाजार',T+1.0,'k']]]);}
SFX.sort((a,b)=>a.t-b.t);
}
