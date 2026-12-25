const CURSOR='';
// ep03 "ट्रेडिंग की इन्व्हेस्टिंग?" (@mr.sachinx191). Look: Paper Market for the whole series (user, 24 Dec 2026). Art = paper.js, storyboard = sb/storyboard_paper_src.html.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
// onsets corrected by ear-level loudness (Whisper put them inside the pause before the word)
[[26,'वेळ',11.12],[52,'लाँग',21.2],[88,'आणि',38.17],[121,'फरक',51.68]].forEach(([i,w,v])=>{if(SW[i]===w)WT[i]=v;else console.error('WT fix miss',i,w)});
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 03/20',34),-1,'none');return PG}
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

function buildScenes(){
const END=57.9;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
let T;
// ---- 1. एकच शेअर, एकाच दिवशी, दोघांनी घेतला (frame 1 = both people + the one share)
PAGE(0);{const g=c('दोघांनी'),e=c('घेतला');
ADD(GR(1540),-1,'none');
ADD(t=>INV(715,1530,1.45,{l:mix(IL,[[-104,-300],[-112,-392]],pr(t,g,.36,'back')),blink:bl(t,1.3)}),-1,'none',{live:1});
ADD(t=>TRD(225,1530,1.45,{r:mix(IR,[[106,-300],[114,-392]],pr(t,g,.36,'back')),blink:bl(t,.8)}),-1,'none',{live:1});
ADD(CERT(0,0,1.75),-1,'none',{c:[0,0],k:[[-1,.01,{x:470,y:690,s:.92,r:-3}],[c('शेअर'),.3,{s:1.04},'back'],[g,.4,{y:856,s:.69}]]});
s_(.04,'pencil',.6);s_(c('शेअर'),'pop_ui',.7);s_(g+.1,'swish',.6);s_(e,'thock',.8);
ADD(P('M330 720 l-36 -40 M470 690 v-60 M610 720 l36 -40','none',9),e,'draw',{d:.25});
HEAD(0,[[['एकच',-1],['शेअर',c('शेअर'),'k']],[['दोघांनी',g],['घेतला',e]]]);}
// ---- 2. एकाने त्याच दिवशी विकला
T=c('एकाने त्याच');PAGE(T-.06);{const d=c('दिवशी विकला'),v=c('विकला'),a=c('त्याच');
ADD(GR(1580),-1,'none');
ADD(t=>{const q=pr(t,a-.1,v-a+.05,'inout'),m=lerp(9*60+15,15*60+15,q);return CLOCK(640,740,1.15,m/60,m%60)},-1,'none',{live:1});s_(a,'ticks',.6);
ADD(t=>TRD(310,1570,1.95,{r:mix(IR,[[112,-232],[150,-262]],pr(t,d,.36,'back')),blink:bl(t,3.2)}),-1,'none',{live:1});
ADD(CERT(0,0,.98),-1,'none',{c:[0,0],k:[[0,.01,{x:560,y:1215,r:-4}],[d,.36,{x:690,y:1130,r:6},'back']]});
ADD(STAMP(655,1400,'विकला',1.15,-6),v,'stamp',{c:[655,1400],d:.22});s_(v+.08,'stamp',1);
HEAD(0,[[['एकाने',T+.1],['त्याच',a,'k']],[['दिवशी',d,'k'],['विकला',v]]]);}
// ---- 3. दुसऱ्याने दहा वर्षं ठेवला
T=c('दुसऱ्याने');PAGE(T-.06);{const n=c('दहा'),k1=c('ठेवला यात');
ADD(GR(1580),-1,'none');ADD(CHEST(645,1552,1.05,2),-1,'none');
ADD(t=>{const v=Math.max(1,Math.round(lerp(1,10,pr(t,n-.2,k1-n+.1,'inout'))));return CAL(690,730,1.05,'वर्षं',v,K.gold,150)},-1,'none',{live:1});s_(n-.15,'ticks',.7);
ADD(t=>INV(250,1570,1.8,{r:mix([[96,-250],[120,-320]],[[108,-236],[140,-262]],pr(t,k1-.2,.3)),blink:bl(t,5)}),-1,'none',{live:1});
ADD(CERT(0,0,.756),-1,'none',{c:[0,0],k:[[0,.01,{x:560,y:985,r:8}],[k1-.2,.34,{x:655,y:1161,r:-4}]]});
ADD(DRW(645,1552,1.05),-1,'none');s_(k1+.08,'thock',.9);
HEAD(0,[[['दुसऱ्याने',T+.1],['10 वर्षं',n,'k']],[['ठेवला',k1]]]);}
// ---- 4. यात ट्रेडर कोण, आणि इन्व्हेस्टर कोण?
T=c('यात');PAGE(T-.06);{const a=c('ट्रेडर'),b=c('इन्व्हेस्टर');
ADD(GR(1540),-1,'none');
ADD(t=>TRD(255,1530,1.7,{mood:'think',r:mix(IR,[[96,-226],[36,-300]],pr(t,a,.35,'back')),blink:bl(t,7.3)}),-1,'none',{live:1});
ADD(t=>INV(690,1530,1.7,{mood:'think',l:mix(IL,[[-96,-226],[-36,-300]],pr(t,b,.35,'back')),blink:bl(t,8.1)}),-1,'none',{live:1});
[[255,'TRADER ?',290,a,c('कोण आणि')],[690,'INVESTOR ?',320,b,c('कोण फरक')]].forEach(([x,n,w,t0,q])=>{ADD(TAG(x,1650,n,K.white,K.ink,w),t0,'drop',{c:[x,1640]});s_(t0,'thock',.7);ADD(TX(x,745,'?',190,K.red),q,'stamp',{c:[x,705],d:.22});s_(q,'pop_ui',.8)});
HEAD(0,[[['TRADER',a,'k'],['कोण?',c('कोण आणि')]],[['INVESTOR',b,'k'],['कोण?',c('कोण फरक')]]]);}
// ---- 5. फरक शेअरमध्ये नाही
T=c('फरक शेअरमध्ये');PAGE(T+.06);{const n=c('नाही तीन');
ADD(CERT(455,1060,2.6,-4),-1,'none',{c:[455,1060],k:[[0,.01,{s:.82}],[T+.2,.4,{s:1},'back']]});
HEAD(0,[[['फरक',T+.08],['शेअरमध्ये',c('शेअरमध्ये')]],[['नाही',n,'rk']]]);XA(n,450,1050,250);}
// ---- 6. तीन प्रश्नांमध्ये आहे. वेळ, ध्येय, रिस्क
T=c('तीन प्रश्नांमध्ये')+.2;PAGE(T,'up');{const p=c('प्रश्नांमध्ये');
ADD(LCARD(),-1,'none');
[['वेळ',c('वेळ ध्येय')],['ध्येय',c('ध्येय आणि')],['रिस्क',c('रिस्क पहिला')]].forEach(([n,t0],i)=>{ADD(QN(200,LY(i),i+1)+Rr(716,LY(i)-44,88,88,14,'#fff',7),p+.1+i*.12,'pop',{c:[200,LY(i)],d:.25});s_(p+.1+i*.12,'pop_ui',.4);ADD(TX(300,LY(i)+32,n,104,K.ink,'start'),t0,'rise',{c:[400,LY(i)],d:.24});s_(t0,'thock',.7)});
HEAD(0,[[['फरक',T],['3',T],['प्रश्नांमध्ये',p+.1,'k']]]);}
// ---- 7. पहिला प्रश्न, किती वेळ?
T=c('पहिला');PAGE(T-.02);{const k0=c('किती वेळ'),T7=T;
ADD(QN(465,610,1,1.15),T+.12,'pop',{c:[465,610]});s_(T+.12,'pop_ui',.6);
ADD(t=>{const m=lerp(9*60+10,12*60+10,pr(t,T7,1.6,'inout'));return CLOCK(460,1090,2.15,m/60,m%60)},-1,'none',{live:1});s_(k0,'ticks',.7);
HEAD(0,[[['पहिला',T+.04],['प्रश्न:',c('प्रश्न किती')]],[['किती',k0,'k'],['वेळ?',c('वेळ त्याच'),'k']]]);}
// ---- 8. इंट्राडे / स्विंग / लाँग टर्म: three rows, each bar grows through its own phrase
T=c('त्याच दिवशी घेऊन');PAGE(T-.02,'up');{const V=i=>560+i*360,a=[T,c('काही दिवस'),c('आणि वर्षानुवर्षं')],sb=[c('दिवशी घेऊन'),c('दिवस'),c('वर्षानुवर्षं')],nm=[c('इंट्राडे'),c('स्विंग'),c('लाँग टर्म')];
[0,1,2].forEach(i=>ADD(CARDP(100,V(i),740,310),-1,'none',{k:[[0,.01,{o:.28}],[a[i],.2,{o:1}]],c:[470,V(i)+155]}));
ADD(t=>{const m=lerp(9*60+15,15*60+15,pr(t,sb[0],1.05,'inout'));return CLOCK(210,V(0)+118,.52,m/60,m%60)},a[0]+.05,'pop',{live:1,c:[210,V(0)+118]});s_(sb[0],'ticks',.5);
ADD(t=>{const n=Math.floor(6*clamp((t-sb[1])/1.3));return CAL(210,V(1)+118,.52,'दिवस','')+[0,1,2,3,4,5].map(q=>Rr(156+(q%3)*38,V(1)+92+(q>2?40:0),28,28,4,q<n?K.gold:'#fff',5)).join('')},a[1],'pop',{live:1,c:[210,V(1)+118]});for(let i=1;i<=6;i++)s_(sb[1]+i*1.3/6,'tick',.5);
ADD(t=>{const v=Math.max(1,Math.round(lerp(1,10,pr(t,sb[2],1.2,'inout'))));return [2,1,0].map(q=>CAL(196+q*17,V(2)+126-q*13,.48,'वर्षं',q?'':v,TEAL,150)).join('')},a[2],'pop',{live:1,c:[210,V(2)+118]});s_(sb[2],'ticks',.7);
[['INTRADAY','त्याच दिवशी',110,K.blue,sb[0],1.05],['SWING','काही दिवस ते आठवडे',300,K.gold,sb[1],c('ठेवलं तर स्विंग')-sb[1]],['LONG TERM','अनेक वर्षं',640,TEAL,sb[2],1.35]].forEach(([n,s,w,cl,b0,bd],i)=>{
 ADD(TX(332,V(i)+172,s,46,K.gt,'start'),b0,'rise',{c:[500,V(i)+160],d:.25});
 ADD(t=>{const q=pr(t,b0,bd,'inout');return Rr(146,V(i)+236,Math.max(34,w*q),34,17,cl,6)+(i===2&&q>.98?ARR(`M${146+w-6} ${V(2)+253} h34 m-18 -18 l20 18 l-20 18`,K.ink,8):'')},b0,'none',{live:1});
 ADD(TX(330,V(i)+112,n,70,K.ink,'start'),nm[i],'stamp',{c:[500,V(i)+90],d:.22});s_(nm[i]+.06,'thock',.9)});
ADD(TX(470,1668,'* सर्वसाधारण अर्थ',34,K.grey),a[0]+.3,'fade');
HEAD(a[1]-.03,[[['त्याच',a[0]+.04,'k'],['दिवशी',sb[0],'k']],[['घेऊन',c('घेऊन')],['विकलं',c('विकलं')]]]);
HEAD(a[2]-.03,[[['काही',a[1]],['दिवस',sb[1],'k'],['किंवा',c('किंवा')]],[['काही',c('काही आठवडे')],['आठवडे',c('आठवडे'),'k']]]);
HEAD(0,[[['वर्षानुवर्षं',sb[2],'k']],[['ठेवलं',c('ठेवलं तर लाँग')]]]);}
// ---- 9. पण फरक फक्त वेळेचा आहे का? नाही.
T=c('पण फरक');PAGE(T+.1);{const w=c('वेळेचा'),n=c('नाही दुसरा'),T9=T;
ADD(GR(1580),-1,'none');
ADD(t=>TRD(235,1570,1.35,{mood:'think',r:mix(IR,[[96,-226],[36,-300]],pr(t,T9+.5,.35,'back')),blink:bl(t,23.4)}),-1,'none',{live:1});
ADD(t=>INV(700,1570,1.35,{mood:'think',l:mix(IL,[[-96,-226],[-36,-300]],pr(t,T9+.6,.35,'back')),blink:bl(t,22.9)}),-1,'none',{live:1});
ADD(t=>{const m=lerp(8*60,14*60+10,pr(t,w,.95,'inout'));return CLOCK(465,800,1.35,m/60,m%60)},w-.1,'drop',{live:1,c:[465,800]});s_(w,'ticks',.6);
HEAD(0,[[['फरक',c('फरक फक्त')+.02],['फक्त',c('फक्त वेळेचा')],['वेळेचा?',w]],[['नाही.',n,'rk']]]);XA(n,465,800,150);}
// ---- 10. दुसरा प्रश्न, ध्येय काय?
T=c('दुसरा प्रश्न');PAGE(T+.06);{const g=c('ध्येय काय'),k0=c('काय');
ADD(QN(465,610,2,1.15),T+.2,'pop',{c:[465,610]});s_(T+.2,'pop_ui',.6);
ADD(BULL(430,1130,1.75),-1,'none');
ADD(DART(430,1130,1.75),k0-.22,'none',{k:[[0,.01,{x:620,y:-620}],[k0-.22,.24,{x:0,y:0},'in']]});s_(k0-.22,'swish',.7);s_(k0+.02,'thock',1);s_(k0+.02,'sub',.6);
HEAD(0,[[['दुसरा',T+.12],['प्रश्न:',c('प्रश्न ध्येय')]],[['ध्येय',g,'k'],['काय?',k0,'k']]]);}
// ---- 11. ट्रेडर बघतो, भावाची हालचाल
T=c('ट्रेडर बघतो');PAGE(T-.02);{const b=c('भावाची'),h=c('हालचाल'),bg=c('बघतो भावाची');
ADD(CARDP(100,560,740,560,[690,800,910,1020].map(y=>L(130,y,810,y,3,'#d8d2c4')).join('')+TX(135,625,'भाव · उदाहरण',34,K.grey,'start'))+TAPE(470,560,-3)+GR(1640),-1,'none');
const cn=[...CNDL(150,1080,56,1.9,0,6).split(/(?=<line)/),...CNDL(486,1080,56,1.9,1,6).split(/(?=<line)/)];
cn.forEach((m,i)=>{ADD(m,b+i*.085,'pop',{c:[150+i*56,900],d:.18});s_(b+i*.085,'tick',.5)});
ADD(t=>TRD(290,1630,1.06,{r:mix(IR,[[100,-240],[130,-296]],pr(t,bg,.3,'back')),blink:bl(t,27.6)}),-1,'none',{live:1});
ADD(LENS(470,1286,.75),bg+.05,'pop',{c:[478,1268],k:[[b,.95,{x:26,y:-10}]]});s_(bg,'swish',.5);
ADD(TAG(680,1500,'TRADER',K.gold),T+.1,'drop',{c:[680,1490]});s_(T+.1,'thock',.7);
HEAD(0,[[['TRADER',T+.04],['बघतो',bg]],[['भावाची',b,'k'],['हालचाल',h,'k']]]);}
// ---- 12. इन्व्हेस्टर बघतो, कंपनीची वाढ
T=c('इन्व्हेस्टर बघतो');PAGE(T);{const k0=c('कंपनीची'),v=c('वाढ');
ADD(GR(1580),-1,'none');
[[405,1.15,3,k0],[560,1,6,k0+.3],[745,1.15,9,v-.12]].forEach(([x,s,n,t0],i)=>{ADD(t=>FLOORS(x,1572,s,Math.max(1,Math.round(n*pr(t,t0,.4,'inout')))),t0,'none',{live:1});s_(t0,'ticks',.35);s_(t0+.32,'thock',.6)});
ADD(t=>INV(210,1570,1.5,{blink:bl(t,29.3)}),-1,'none',{live:1});
ADD(TAG(215,1690,'INVESTOR',TEAL,'#fff',280),T+.12,'drop',{c:[215,1680]});s_(T+.12,'thock',.7);
ADD(TX(600,1672,'कंपनी · उदाहरण',34,K.grey),k0,'fade');
HEAD(0,[[['INVESTOR',T+.06],['बघतो',c('बघतो कंपनीची')]],[['कंपनीची',k0,'k'],['वाढ',v,'k']]]);}
// ---- 13. मग रिस्क कोणाला? दोघांनाही.
T=c('मग रिस्क');PAGE(T);{const r=c('रिस्क कोणाला'),k0=c('कोणाला'),d=c('दोघांनाही'),T13=T;
ADD(GR(1580),-1,'none');
ADD(QN(465,600,3,1.15),T+.15,'pop',{c:[465,600]});s_(T+.15,'pop_ui',.6);
ADD(t=>{const q=1-pr(t,d-.1,.3,'inout');return SCALE2(455,1570,1.1,-9*Math.sin(clamp((t-T13)/.3)*Math.PI/2)*Math.cos((t-T13)*4.2)*q)},-1,'none',{live:1});s_(r,'swish',.5);s_(k0,'swish',.5);
ADD(TX(465,890,'?',200,K.red),k0,'stamp',{c:[465,820],d:.22,out:d-.02,od:.1});s_(k0+.05,'pop_ui',.7);
[200,710].forEach((x,i)=>ADD(STAMP(x,1165,'RISK',.92,-7),d+i*.12,'stamp',{c:[x,1165],d:.22}));s_(d+.08,'stamp',1);s_(d+.2,'stamp',1);s_(d+.1,'sub',.8);
HEAD(d-.02,[[['मग',T+.04],['रिस्क',r,'rk']],[['कोणाला?',k0]]]);
HEAD(0,[[['रिस्क',d,'rk']],[['दोघांनाही',d]]]);}
// ---- 14. सेबीच्या अभ्यासात, एका वर्षात
T=c('सेबीच्या');PAGE(T-.02);{const T14=T,a=c('अभ्यासात'),y=c('एका वर्षात');
ADD(t=>SHIELD(465,760,1.35,20*(pr(t,T14+.4,.25,'inout')*-1+pr(t,T14+.75,.35,'inout')*2-pr(t,T14+1.2,.2,'inout'))),T+.05,'pop',{live:1,c:[465,760],d:.36});
ADD(CARDP(150,1050,640,500,TX(470,1160,'SEBI अभ्यास',70)+L(210,1200,730,1200,5,'#d8d2c4')+TX(470,1506,'Intraday · equity cash',42,K.grey))+TAPE(470,1050,-3),a-.15,'drop',{c:[470,1300]});s_(a-.1,'paper_rustle',.7);s_(T+.05,'sub',.7);
ADD(TX(470,1350,'FY23',150),y,'stamp',{c:[470,1300],d:.22});s_(y+.06,'thock',.9);ADD(TX(470,1430,'Apr 2022 - Mar 2023',42,K.gt),c('वर्षात'),'rise',{c:[470,1420],d:.24});
HEAD(0,[[['SEBI',T+.04,'k'],['चा',T+.04],['अभ्यास',a]]]);}
// ---- 15. इंट्राडे करणाऱ्या दहापैकी सात जण तोट्यात होते
T=c('इंट्राडे करणाऱ्या');PAGE(T-.02);{const d=c('दहापैकी'),s7=c('सात'),lo=c('तोट्यात'),PX=i=>154+(i%5)*158,PY=i=>700+Math.floor(i/5)*300;
for(let i=0;i<10;i++){const t0=T+.2+i*.08,on=s7+i*.075;ADD(BUST(PX(i),PY(i),1.62,'#cfd4d6'),t0,'pop',{c:[PX(i),PY(i)],d:.22,out:i<7?on+.12:0,od:.06});s_(t0,'pop_ui',.3);
 if(i<7){ADD(BUST(PX(i),PY(i),1.62,K.red),on,'pop',{c:[PX(i),PY(i)],d:.2});ADD(ARR(`M${PX(i)} ${PY(i)+98} v52 m-20 -20 l20 22 l20 -22`,K.red,10),on+.08,'draw',{d:.18});s_(on,'tick',.8)}}
ADD(TX(470,1400,'10 पैकी',150,K.red),d,'rise',{d:.24,c:[470,1370],out:s7,od:.02});
ADD(t=>TX(470,1400,'10 पैकी '+Math.max(1,Math.min(7,Math.floor((t-s7)/.075)+1)),150,K.red),s7,'none',{live:1});s_(s7+.5,'sub',.9);
ADD(TX(470,1490,'खर्च धरून निव्वळ तोटा',50),lo,'rise',{c:[470,1475],d:.24});
ADD(Rr(120,1540,700,66,33,K.white,6)+TX(470,1586,'Source: SEBI, Jul 2024 · FY23 · equity cash',30),T+.3,'fade');
HEAD(0,[[['INTRADAY',T+.04],['मध्ये',c('करणाऱ्या')]],[['तोट्यात',lo,'rk']]]);}
// ---- 16. आणि लाँग टर्ममध्येही, कंपनीच बुडाली, तर पैसे बुडू शकतात
T=c('आणि लाँग');PAGE(T+.04);{const l=c('लाँग टर्ममध्येही'),k0=c('कंपनीच'),b=c('बुडाली'),p=c('पैसे'),q0=c('बुडू'),z=c('शकतात');
ADD(t=>{const q=pr(t,b-.05,.75,'in'),sh=t>k0&&t<b?Math.sin(t*55)*.7:0;return `<clipPath id="gnd"><rect x="0" y="0" width="1080" height="1328"/></clipPath><g clip-path="url(#gnd)">${RUIN(610,1330,1.3,-11*q+sh,150*q,t>k0+.05?1:0)}</g>`},-1,'none',{live:1});
ADD(GR(1330),-1,'none');
ADD(t=>INV(190,1324,1.25,{mood:t>b?'sad':'',blink:bl(t,39)}),-1,'none',{live:1});
s_(k0,'slash',.6);s_(b,'thud',1);s_(b+.45,'sub',1);
ADD(CERT(465,1530,1.25),l,'pop',{c:[465,1530],out:p,od:.05});s_(l,'pop_ui',.5);
ADD(t=>TORN(465,1530,1.25,lerp(0,26,pr(t,p,.3,'back'))),p,'none',{live:1});s_(p,'slash',.9);
[[165,q0],[770,q0+.1]].forEach(([x,t0])=>{ADD(COIN(0,0,46),l+.15,'pop',{c:[0,0],k:[[0,.01,{x,y:1530}],[t0,.6,{y:1640,o:0},'in']]})});s_(q0,'coin',.4);
HEAD(p-.02,[[['LONG TERM',l]],[['मध्येही',c('टर्ममध्येही'),'k']]]);
HEAD(0,[[['पैसे',p],['बुडू',q0,'rk']],[['शकतात',z,'rk']]]);}
// ---- 17. म्हणून शेअर घेण्याआधी, स्वतःला विचारा
T=c('म्हणून');PAGE(T+.08);{const g=c('घेण्याआधी'),s0=c('स्वतःला'),v=c('विचारा');
ADD(GR(1580),-1,'none');
ADD(t=>TRD(245,1570,1.5,{mood:'think',r:mix(IR,[[96,-226],[36,-300]],pr(t,s0,.35,'back')),blink:bl(t,42.9)}),-1,'none',{live:1});
ADD(t=>INV(690,1570,1.5,{mood:'think',l:mix(IL,[[-96,-226],[-36,-300]],pr(t,s0+.08,.35,'back')),blink:bl(t,43.4)}),-1,'none',{live:1});
ADD(CERT(465,720,1.25,-3),c('शेअर घेण्याआधी')+.06,'drop',{c:[465,720]});s_(c('शेअर घेण्याआधी')+.1,'pop_ui',.7);
[[300,905,13],[262,945,9],[630,905,13],[668,945,9]].forEach(([x,y,r],i)=>ADD(C(x,y,r,K.white,6),s0+.1+(i%2?0:.12),'pop',{c:[x,y]}));s_(s0,'swish',.5);s_(v,'sub',.5);
HEAD(0,[[['शेअर',c('शेअर घेण्याआधी')+.06],['घेण्याआधी',g]],[['स्वतःला',s0],['विचारा',v,'k']]]);}
// ---- 18. किती वेळ, कशासाठी, आणि किती तोटा झेपेल?
T=c('किती वेळ कशासाठी');PAGE(T-.06,'up');{const a=[T+.02,c('कशासाठी'),c('किती तोटा')],e=[c('वेळ कशासाठी')+.14,c('कशासाठी')+.36,c('झेपेल')];
ADD(LCARD(),-1,'none');
[['किती वेळ?','एक दिवस / आठवडे / वर्षं'],['कशासाठी?','भाव / कंपनीची वाढ'],['किती तोटा?','झेपेल एवढाच']].forEach(([n,s],i)=>{ADD(LROW(i,n,s),a[i],i?'rise':'fade',{c:[470,LY(i)],d:.24});if(i)s_(a[i],'thock',.7);ADD(TICK(760,LY(i),1.15),e[i],'draw',{d:.22});s_(e[i],'marker',.8);s_(e[i]+.05,'click',.6)});
HEAD(0,[[['हे',T],['3 प्रश्न',T+.1,'k']]]);}
// ---- 19. हा सल्ला नाही, फक्त माहिती (still page, no effects)
T=c('हा सल्ला');PAGE(T-.02);{
ADD(GR(1500)+SCALE2(460,1490,1.12,0),-1,'none');
HEAD(0,[[['हा',T+.04],['सल्ला',c('सल्ला')],['नाही',c('नाही फक्त')]],[['फक्त',c('फक्त माहिती')],['माहिती',c('माहिती')]]]);}
// ---- 20. CTA: फरक + follow
T=c('हा फरक');PAGE(T-.02);{const cm=c('कमेंटमध्ये'),li=c('लिहा'),mk=c('फरक आणि'),u=c('आणि उद्यासाठी')-.04,f=c('फॉलो');
[[270,'TRADER',K.gold],[670,'INVESTOR',TEAL]].forEach(([x,n,cl],i)=>{ADD(C(x+6,656,76,K.ink)+C(x,650,76,K.white,8)+BUST(x,652,1.15,cl)+TX(x,790,n,40),T+.2+i*.16,'pop',{c:[x,660],out:u,od:.15});s_(T+.2+i*.16,'pop_ui',.5)});
ADD(ARR('M385 650 H555 M412 624 L385 650 L412 676 M528 624 L555 650 L528 676',K.gd,10),c('समजला'),'draw',{d:.35,out:u,od:.15});
HEAD(u-.02,[[['फरक',c('फरक समजला'),'k']],[['समजला?',c('समजला')]]],230);
ADD(TX(470,1262,'COMMENT मध्ये लिहा',46),cm,'rise',{c:[470,1250]});
ADD(t=>{const on=t>=mk+.02;return Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1386,on?'फरक':t>li&&Math.floor(t*6)%2?'|':'Comment…',on?52:46,on||t>li&&Math.floor(t*6)%2?K.ink:K.grey,'start')+Rr(690,1338,130,64,32,K.green,6)+TX(755,1382,'POST',32,'#fff')},cm,'rise',{live:1,c:[470,1370]});s_(cm,'swish',.5);for(let i=0;i<4;i++)s_(li+i*.09,'tick',.6);
ADD(GG(470,1010,1,Rr(-350,-100,716,230,30,K.ink)+Rr(-362,-114,716,230,30,K.gold,9)+TX(-4,62,'फरक',180),-3),mk,'stamp',{c:[470,1010],d:.26,out:u,od:.15});s_(mk+.1,'stamp',1);s_(mk+.1,'sub',.8);
ADD(CARDP(100,640,740,480,TX(500,750,'उद्या · DAY 04',46,K.gt)+TX(520,880,'एक Candle',88)+TX(520,1000,'काय सांगते?',88)+L(190,740,190,1040,9)+Rr(154,800,72,170,8,K.green,8))+TAPE(470,640,-3),c('उद्यासाठी')-.08,'drop',{c:[470,880]});s_(c('उद्यासाठी')-.08,'paper_rustle',.7);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),cm+.15,'rise',{c:[300,1545]});
ADD(t=>{const on=t>f+.12,p=on?1+.07*Math.sin(Math.PI*clamp((t-f-.12)/.25)):1;return GG(315,1662,p,Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},cm+.25,'rise',{live:1,c:[315,1660]});s_(f+.12,'click',1);s_(f+.16,'chime_up',.4);
HEAD(0,[[['उद्यासाठी',c('उद्यासाठी')]],[['FOLLOW',f,'gk'],['करा',c('करा')]]]);}
// ---- 21. end card
T=53.95;PAGE(T,'up');{const T21=T;
ADD(GR(1230),-1,'none');
ADD(t=>TRD(270,1225,1.35,{r:mix(IR,[[100,-250],[92,-318]],pr(t,T21+.5,.35,'back')),blink:bl(t,55.6,57.1)}),-1,'none',{live:1});
ADD(t=>INV(670,1225,1.35,{l:mix(IL,[[-100,-250],[-92,-318]],pr(t,T21+.5,.35,'back')),blink:bl(t,56.3)}),-1,'none',{live:1});
ADD(CERT(470,800,.8,-3),T+.5,'drop',{c:[470,790]});s_(T+.55,'thock',.9);s_(T+.55,'sub',.7);
ADD(TAG(270,1340,'TRADER',K.gold),T+.8,'drop',{c:[270,1330]});ADD(TAG(670,1340,'INVESTOR',TEAL,'#fff',280),T+.95,'drop',{c:[670,1330]});s_(T+.8,'pop_ui',.5);s_(T+.95,'pop_ui',.5);
ADD(TX(470,1475,'@mr.sachinx191',60),T+1.1,'rise',{c:[470,1455]});ADD(TX(470,1545,'COMMENT: फरक',44,K.gt),T+1.25,'rise',{c:[470,1535]});
ADD(TX(470,1620,'हा सल्ला नाही, फक्त माहिती',38)+TX(470,1670,'Source: SEBI study, Jul 2024 (FY23, equity cash intraday)',24,K.grey),T+1.4,'fade');
HEAD(0,[[['ट्रेडिंग की',T+.3]],[['इन्व्हेस्टिंग?',T+.45,'k']]]);}
SFX.sort((a,b)=>a.t-b.t);
}
