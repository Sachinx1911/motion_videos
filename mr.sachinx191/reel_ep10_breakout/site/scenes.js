const CURSOR='';
// ep10 "खरा की खोटा Breakout?" (@mr.sachinx191). Look: Paper Market, idea = the folded strip (the volume bars are folded shut under the chart, then the strip opens). Page engine copied from ep09; art = paper.js.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
const w=i=>+(WT[i]-.12).toFixed(2);   // start of script word i minus 0.12 s
const c=(ph,after=-1)=>+(Q(ph,after)-.12).toFixed(2);
camAt=()=>({s:1,x:0,y:0,r:0});   // paper stays still: no ambient camera
E.in=p=>p*p;
const s_=(t,n,v=1)=>sfx(t,n,v);
// price sound (user, 26 Dec 2026): it falls while the price falls and rises while it rises. px(t0, value, t1, value, t2, value ... , ease);
// ease: 'o' = out, 'l7' = 7 even steps (candles that drop one by one), nothing = inout like step(). make_audio.py makes one wav for each move from the name
const px=(t0,...a)=>{const ez=typeof a[a.length-1]==='string'?a.pop():'';let n='px_'+Math.round(a[0]),p=t0;for(let i=1;i<a.length;i+=2){n+='_'+Math.round((a[i]-p)*1000)+'_'+Math.round(a[i+1]);p=a[i];}sfx(t0,n+(ez?'_'+ez:''),1);};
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
  el.innerHTML=`<svg viewBox="0 0 1080 1920"><g filter="url(#wob)"><rect width="1080" height="1920" fill="none"/></g><g class="nf"></g></svg>`;stage().appendChild(el);
  PG={t0,dir,el,g:el.querySelector('g'),nf:el.querySelector('.nf'),parts:[],heads:[]};PAGES.push(PG);
  if(t0>0){s_(t0,'page',.8)}
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 10/20',34),-1,'none',{nf:1});return PG}
// ADD(markup|fn(t), start, anim, {d, out, od, k:[[t,dur,{x,y,s,r,o},ease]], c:[cx,cy]})
function ADD(h,t0,an='draw',o={}){const g=document.createElementNS(NS,'g');(o.nf?PG.nf:PG.g).appendChild(g);const p=Object.assign({g,t0,an,d:an==='draw'?.6:.34,od:.22,c:[540,1100]},o);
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
  if(p.fn){const h=p.fn(t);if(h!==p.h){g.innerHTML=h;p.h=h}}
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

const mix=(a,b,q)=>a.map((p,i)=>p.map((v,k)=>lerp(v,b[i][k],q)));
const IR=[[84,-220],[74,-160]],IL=[[-84,-220],[-74,-160]];   // idle arms
const bl=(t,...a)=>a.some(x=>t>x&&t<x+.1);
const XA=(t,x,y,r)=>{ADD(`<path d="M${x-r} ${y-r} Q${x} ${y+8} ${x+r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,t,'draw',{d:.2});ADD(`<path d="M${x+r} ${y-r} Q${x-6} ${y} ${x-r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,t+.14,'draw',{d:.2});s_(t,'slash',.8);s_(t+.1,'sub',.6)};
const hx=(a,b,q)=>{q=clamp(q);return '#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),q)).toString(16).padStart(2,'0')).join('')};
const ARP=(x1,y1,x2,y2,c,wd,q)=>q<.06?'':ARW(x1,y1,lerp(x1,x2,q),lerp(y1,y2,q),c,wd);      // arrow that grows
const RNG=(x,y,r,c,q)=>q<=0?'':`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="${93*q} 100" transform="rotate(-100 ${x} ${y})"/>`;
const RNGR=(x,y,rx,ry,q,w=13)=>q<=0?'':`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${K.red}" stroke-width="${w}" stroke-linecap="round" pathLength="100" stroke-dasharray="${95*q} 100" transform="rotate(-8 ${x} ${y})"/>`;
// ---------- helpers for this reel ----------
const MR=a=>a.map(([p,q])=>[-p,q]);   // mirrored arm
const EXS=(o={})=>ADD(TX(420,164,'उदाहरण',34,K.grey),-1,'none',{nf:1,...o});
const step=(t,a)=>a.reduce((v,[t0,t1,x,e])=>t<t0?v:lerp(v,x,E[e||'inout'](clamp((t-t0)/(t1-t0)))),a[0][2]);   // value through key times [from,to,value,ease]
const br=(t,a,d=.3,k=.07)=>1+k*Math.sin(Math.PI*clamp((t-a)/d));   // one small swell on a word
const hop=(t,a,b)=>t<a||t>b?0:Math.abs(Math.sin((t-a)*7))*16;
// candle i growing from its open to v (the wicks grow with it)
const CGR=(i,d,q,gl)=>{const [o,h,l,c]=d,v=lerp(o+(c>o?.2:-.2),c,q);return CN10(i,[o,lerp(Math.max(o,v),h,q),lerp(Math.min(o,v),l,q),v],gl)};
const LINES=(o={})=>{ADD(SUP10()+RES(845,o.lab),-1,'none');ADD(TAGS10(),-1,'none')};
// the folded strip turns over: q 0 = shut, 1 = open; l = how far the edge lifts while it is shut
const FOLD=(q,l,h)=>q<.5?`<g transform="translate(0 1126) scale(1 ${Math.max(.02,1-q*2)}) translate(0 -1126)">${FLAP(l)}</g>`:`<g transform="translate(0 1126) scale(1 ${Math.max(.02,q*2-1)}) translate(0 -1126)">${STRIP(h)}</g>`;
const DSLOT=(t,i,y,h,a=1)=>`<rect x="${X10(i)-19}" y="${y}" width="38" height="${h}" rx="7" fill="#fff" fill-opacity=".7" stroke="${K.ink}" stroke-width="6" stroke-dasharray="14 11" stroke-dashoffset="${-t*40}" opacity="${a}"/>`;
const DOTS=(y0,y1,q,c,t)=>q<=.02?'':`<path d="M600 ${y0} V${lerp(y0,y1,q)}" stroke="${c}" stroke-width="22" stroke-linecap="round" stroke-dasharray="4 44" stroke-dashoffset="${y1<y0?-t*50:t*50}"/>`;
const AVL=(q)=>q<=0?'':L(205,VB-20*VK,lerp(205,845,q),VB-20*VK,7,K.gd,'stroke-dasharray="20 14"');
const AVT=()=>Rr(100,VB+38,325,66,16,K.gold,6)+TX(262,VB+84,'सरासरी 20 हजार',36);

function buildScenes(){
const END=64.4;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
// ---- 1. hook: over the resistance, two days later back under it, "खोटा" (0 - 4.9)
{PAGE(0);const a=.22,b=w(3)+.3,c1=w(5),c2=w(7),e2=w(8)+.25,s=w(10);
EXS();LINES();ADD(PRICE({bo:0}),-1,'none');ADD(FLAP(),-1,'none');
ADD(t=>CGR(10,BO,pr(t,a,b-a,'inout'),t>w(3)&&t<c1),-1,'none',{live:1});px(a,100,b,107);s_(b,'chime_up',.4);
ADD(t=>GG(0,0,br(t,w(1),.35,.0),`<path d="M90 ${PY(120)} H${lerp(90,845,pr(t,w(1),.4,'inout'))}" stroke="#f6aaa6" stroke-width="26" opacity="${.8*(1-pr(t,w(2)+.2,.3))}"/>`),w(1),'none',{live:1});s_(w(1),'marker',.7);
ADD(t=>CGR(11,BACK[0],pr(t,c1+.05,.35,'inout')),c1,'none',{live:1});s_(c1+.2,'thock',.8);
ADD(t=>CGR(12,BACK[1],pr(t,c2,e2-c2,'inout')),c2,'none',{live:1});px(c2,107,e2,100);
ADD(t=>ARP(X10(12),890,X10(12),1010+8*Math.sin(t*9),K.red,22,pr(t,w(8),.25)),w(8),'none',{live:1,out:w(9),od:.15});
ADD(STAMP(470,1440,'खोटा',1.9,-7),s,'stamp',{c:[470,1440],d:.2});s_(s+.05,'stamp',1);
HEAD(c1-.02,[[['भाव',-1],['RESISTANCE',-1,'rk']],[['तोडून',w(2)],['वर',w(3),'gk']]]);
HEAD(c2-.02,[[['दोनच',c1,'k']],[['दिवसांत',w(6)]]]);
HEAD(w(9)-.02,[[['परत',c2]],[['खाली',w(8),'rk']]]);
HEAD(0,[[['BREAKOUT',w(9)]],[['खोटा',s,'rk'],['निघाला',w(11)]]]);}
// ---- 2. आधी काही इशारा होता का? (4.9 - 6.25)
{const T=w(12);PAGE(T);const i=w(14),h=w(15);ADD(GRD(1640),-1,'none');
ADD(t=>GG(330,1640,1.6,BOY(0,0,1,{mood:'think',r:mix(IR,[[84,-220],[34,-296]],pr(t,T+.2,.28,'back')),blink:bl(t,5.8)}),.7*Math.sin(t*3)),-1,'none',{live:1});
ADD(t=>GG(650,1060,br(t,h,.4,.08)*(1+.02*Math.sin(t*7)),TX(0,120,'?',380,K.red)),i,'stamp',{live:1,c:[650,1060],d:.2});s_(i,'pop_ui',.9);
HEAD(0,[[['आधी',T+.02],['काही',w(13)]],[['इशारा',i,'k'],['होता का?',h,'k']]]);}
// ---- 3. होता. चार्टच्या तळाशी: the strip glows, its edge lifts, it stays shut (6.25 - 8)
{const T=w(17);PAGE(T);const b=w(18),c1=w(19);
EXS();LINES();ADD(PRICE({back:2}),-1,'none');
ADD(t=>`<rect x="56" y="1106" width="806" height="${164+70*pr(t,b+.1,.5,'inout')}" rx="26" fill="#f7c44a" opacity="${.45+.35*Math.abs(Math.sin((t-T)*4))}"/>`,T+.3,'fade',{live:1,d:.15});s_(T+.3,'marker',.9);
ADD(t=>FLAP(pr(t,b+.1,.5,'back')*(.82+.18*Math.sin((t-b)*7))),-1,'none',{live:1});s_(b+.12,'slash',.8);
ADD(t=>ARP(470,1580,470,1370+10*Math.sin(t*9),K.gold,30,pr(t,c1-.05,.25)),c1-.05,'none',{live:1});s_(c1,'pop_ui',.7);
HEAD(b-.02,[[['होता',T+.02,'gk']]]);HEAD(0,[[['CHART च्या',b]],[['तळाशी',c1,'k']]]);}
// ---- 4. 100 ते 120 मध्ये फिरतोय, मग बंद 124 (8 - 13.7)
{const T=w(20);PAGE(T);const z=w(24),e=w(28)+.15,d=w(29),g=w(32),g1=w(35)+.25;
EXS();ADD(SUP10(),-1,'none');ADD(RES(),w(27)-.05,'fade',{d:.2});s_(z,'thock',.7);s_(w(26),'thock',.7);
ADD(t=>`<rect x="90" y="${PY(120)}" width="${755*pr(t,z,w(27)-z,'inout')}" height="${PY(100)-PY(120)}" fill="#f7d679" opacity="${.42*(1-.7*pr(t,g,.3))}"/>`,z,'none',{live:1});
ADD(LTAG(132,PY(100),'100'),z,'pop',{c:[132,PY(100)],d:.2});ADD(LTAG(132,PY(120),'120'),w(26),'pop',{c:[132,PY(120)],d:.2});
R10.forEach((k,i)=>{const t0=i<5?T+.15+i*.28:lerp(z+.05,e,(i-5)/4);ADD(t=>CGR(i,k,pr(t,t0,.24)),t0,'none',{live:1});s_(t0+.05,'tick',.6)});
ADD(FLAP(),-1,'none');
const v=t=>step(t,[[0,.01,117.7],[g,g1,124]]);
ADD(DSLOT(0,10,640,140),d,'pop',{c:[X10(10),710],d:.2,out:g-.02,od:.12});s_(d,'pop_ui',.7);
ADD(t=>CGR(10,BO,pr(t,g,g1-g,'inout'),t>g1-.1),g,'none',{live:1});px(g,100,g1,107);
ADD(t=>GG(788,Math.min(PY(v(t)),PY(118))-4,br(t,g1,.35,.12),LTAG(0,0,String(Math.round(v(t))),K.gold)),g,'pop',{live:1,c:[788,PY(118)],d:.2});
HEAD(z-.02,[[['समजा,',T+.02],['शेअर',w(21)]],[['बरेच',w(22),'k'],['दिवस',w(23),'k']]]);
HEAD(d-.02,[[['100 ते',z,'k'],['120',w(26),'k']],[['मध्ये',w(27)],['फिरतोय',w(28)]]]);
HEAD(0,[[['मग एक दिवस',d],['बंद झाला',g]],[['124 ला',w(34),'k']]],250,84);}
// ---- 5. resistance च्या वर: the candle from near (13.7 - 15)
{const T=w(36);PAGE(T);const u=w(37);
EXS();ADD(L(90,1180,845,1180,13,K.red,'stroke-dasharray="34 22"')+TX(110,1250,'RESISTANCE 120',50,K.red,'start'),-1,'none');
ADD(t=>{const q=pr(t,T+.15,u+.15-T,'inout'),y=lerp(1230,730,q);return L(620,y-66*q,620,1440,16)+Rr(535,y,170,1370-y,12,K.green,11)+`<rect x="630" y="${y+8}" width="66" height="${1370-y-16}" fill="url(#hat)" opacity=".5"/>`},-1,'none',{live:1});px(T+.15,100,u+.15,107);
ADD(t=>GG(430,735,br(t,u+.2,.35,.1),LTAG(0,0,'124',K.gold)),u+.05,'pop',{live:1,c:[430,735],d:.2});
HEAD(0,[[['RESISTANCE',T+.02,'rk']],[['च्या',T+.45],['वर',u,'gk']]]);}
// ---- 6. हा breakout: the price ball breaks the roof of day 7 (15 - 15.8)
const BALLP=(y,x=600)=>BALL(x,y,56);
{const T=w(38);PAGE(T);const k=w(39)+.02;
EXS();ADD(GRD(1560),-1,'none');ADD(t=>ROOF(t>k),-1,'none',{live:1});
ADD(t=>DOTS(1480,920,pr(t,k-.1,.3),K.gold,t),k-.1,'none',{live:1});
ADD(t=>BALLP(t<k?lerp(1480,1090,E.in(clamp((t-T)/(k-T)))):lerp(1090,800,pr(t,k,.3))+8*Math.sin((t-k)*6)),-1,'none',{live:1});
[[480,900,1.3,20,-90],[745,890,1.2,-30,110],[690,770,.9,50,70]].forEach(([x,y,s,r,d])=>ADD(t=>{const q=pr(t,k,.35);return SHARD(lerp(600,x,q),lerp(1010,y,q)+6*Math.sin(t*5+x),s,r+d*q)},k,'none',{live:1}));s_(k,'impact_bass',.6);
HEAD(0,[[['हा',T+.02]],[['BREAKOUT',w(39),'k']]]);}
// ---- 7. आता खालचे bar बघा: the strip opens (15.8 - 16.95)
{const T=w(40);PAGE(T);const o=w(41)-.05,b=w(42);
EXS();LINES();ADD(PRICE(),-1,'none');
ADD(t=>FOLD(pr(t,o,.5,'inout'),.6*pr(t,T+.05,.15),V10.concat([50]).map((v,i)=>{const q=pr(t,b-.12+i*.03,.3,'back');return q<.03?'':BAR(i,v,i===10?K.green:undefined,q)}).join('')),-1,'none',{live:1});s_(o+.05,'slash',1);s_(b,'thock',.9);[1,3,5,7].forEach(i=>s_(b-.05+i*.05,'tick',.7));
HEAD(0,[[['आता',T+.02]],[['खालचे',w(41),'k'],['BAR',b,'k'],['बघा',w(43)]]]);}
// ---- 8. दिवसभरात किती shares चा व्यवहार (16.95 - 19.1), तो volume (- 19.9)
{const T=w(44);PAGE(T);const e=w(48)+.1,t0=[T+.25,w(45),w(46)+.05,w(47),e-.05];
EXS();ADD(GRD(1560),-1,'none');
ADD(t=>{const h=lerp(9.25,15.5,pr(t,T,e-T,'inout'));return CLOCK(290,930,1.05,h%12,(h%1)*60)},-1,'none',{live:1});
t0.forEach((a,i)=>{ADD(BUND(620+[0,6,-5,4,-2][i],1490-i*130,.95),a,'drop',{c:[620,1490-i*130],d:.22});s_(a+.14,'thock',.8)});
HEAD(0,[[['दिवसभरात',T+.02],['किती',w(45)]],[['SHARES चा',w(46),'k'],['व्यवहार',w(47),'k']]],240,80);}
{const T=w(49);PAGE(T);const v=w(50);
EXS();ADD(GRD(1560)+[0,1,2,3].map(i=>BUND(260,1490-i*130,.95)).join(''),-1,'none');
ADD(t=>ARP(400,1240,500,1240,K.gold,26,pr(t,T+.08,.15)),T+.08,'none',{live:1});
ADD(t=>{const h=630*pr(t,v-.08,.4,'back');return h<8?'':Rr(540,1560-h+10,190,h-10,10,K.ink)+Rr(530,1550-h,190,h,10,'#a9c3d1',9)+`<rect x="640" y="${1560-h}" width="70" height="${Math.max(0,h-20)}" fill="url(#hat)" opacity=".45"/>`},v-.08,'none',{live:1});px(v-.08,100,v+.3,107);
HEAD(0,[[['तो',T+.02]],[['VOLUME',v,'k']]]);}
// ---- 9. एकानं 100 विकले, दुसऱ्यानं घेतले: the same bundle changes hands (19.9 - 22.3)
{const T=w(51);PAGE(T);const a=w(52),s=w(54),b=w(55),g=w(56),RE=[[90,-230],[150,-250]],RD=[[80,-150],[70,-90]];
EXS();ADD(GRD(1562),-1,'none');const X=t=>step(t,[[0,.01,420],[b+.02,g+.12,520]]);
ADD(t=>SELR(250,1560,1.05,0,{l:IL.map(p=>p),r:mix(mix(RD,RE,pr(t,T+.2,.25,'back')),RD,pr(t,g,.25)),blink:bl(t,21)}),-1,'none',{live:1});
ADD(t=>BUYR(690,1560,1.05,0,{l:mix(MR(RD),MR(RE),pr(t,b,.25,'back')),r:RD,blink:bl(t,20.6)}),-1,'none',{live:1});
ADD(t=>GG(X(t),1275-50*Math.sin(Math.PI*clamp((t-b)/(g+.12-b))),.9*br(t,a,.35,.07)*br(t,g+.12,.3,.06),BUND(0,0,1)),T+.2,'pop',{live:1,c:[420,1275],d:.24});s_(a,'pop_ui',.8);s_(b+.05,'swish',.8);s_(g+.1,'thock',.9);
ADD(t=>ARP(360,1100,590,1100,K.gold,22,pr(t,b,.3)),b,'none',{live:1});
HEAD(b-.02,[[['एकानं',T+.02],['100',a],['SHARES',w(53)]],[['विकले',s,'rk']]],250,84);HEAD(0,[[['दुसऱ्यानं',b]],[['घेतले',g,'gk']]]);}
// ---- 10. volume 200? नाही, 100 च (22.3 - 24.7)
{const T=w(57);PAGE(T);const q=w(58),n=w(59),h=w(60);
EXS();
ADD(t=>{const v=t<q?0:t<h?200*pr(t,q,.3):lerp(200,100,pr(t,h,.25));return GG(470,900,br(t,h+.2,.4,.06)*br(t,q+.28,.3,.04),COUNT(0,0,Math.round(v)+(t>q+.3&&t<n?'?':''),{c:t>h+.2?K.green:K.ink}))},-1,'none',{live:1});px(q,100,q+.3,107);
ADD(TX(470,1210,'100 विकले + 100 घेतले',50),T+.15,'rise',{c:[470,1200],d:.2,out:h-.02,od:.12});
XA(n,470,920,125);PG.parts.slice(-2).forEach(p=>{p.out=h-.04;p.od=.1});
ADD(TX(470,1210,'गठ्ठा एकच',56),h+.08,'pop',{c:[470,1190],d:.2});
ADD(t=>`<rect x="330" y="1284" width="290" height="186" rx="24" fill="#f7c44a" opacity=".85"/>`,h,'fade',{live:1,d:.15});
ADD(t=>GG(470,1380,1.05*br(t,h,.4,.08),BUND(0,0,1)),-1,'none',{live:1});s_(h+.05,'chime_up',.6);
HEAD(n-.02,[[['VOLUME',T+.02]],[['200?',q,'k']]]);HEAD(h-.02,[[['नाही',n,'rk']]]);HEAD(0,[[['100',h,'gk'],['च',h+.25]]]);}
// ---- 11. ten day average 20, the breakout day 50 (24.7 - 29.25)
{const T=w(61);PAGE(T);const a=w(62),m=w(64),z=w(65),k=w(67),e=w(69),e1=w(70)+.2;
EXS();LINES();ADD(PRICE({bo:0}),-1,'none');ADD(STRIP(),-1,'none');
V10.forEach((v,i)=>{const t0=T+.1+i*(m-T-.1)/10;ADD(t=>BAR(i,v,t>t0&&t<t0+.22?'#f7c44a':undefined,br(t,t0,.25,.18)),-1,'none',{live:1});if(i%2===0)s_(t0,'tick',.6)});
ADD(t=>AVL(pr(t,m-.05,.45,'inout')),m-.05,'none',{live:1});s_(m,'marker',.9);
ADD(t=>GG(262,VB+71,br(t,w(66),.35,.06),GG(-262,-VB-71,1,AVT())),z-.05,'pop',{live:1,c:[262,VB+71],d:.22});s_(z,'thock',.8);
ADD(t=>CGR(10,BO,pr(t,k,.4,'inout'),t>k+.3&&t<e),k,'none',{live:1});px(k,100,k+.4,107);
ADD(t=>DSLOT(t,10,1216,VB-1216),w(68),'fade',{live:1,d:.15,out:e+.15,od:.15});
const q=t=>pr(t,e,e1-e,'inout');
ADD(t=>BAR(10,50,K.green,Math.max(.03,q(t))),e,'none',{live:1});px(e,100,e1,110);
ADD(t=>GG(600,Math.max(1210,VB-50*VK*q(t)-4),br(t,e1,.35,.12),LTAG(0,0,String(Math.round(50*q(t))),K.gold)),e+.05,'pop',{live:1,c:[600,1350],d:.18});
HEAD(z-.02,[[['10 दिवसांची',a,'k']],[['सरासरी',m]]]);HEAD(k-.02,[[['सरासरी',z]],[['20 हजार',z+.1,'k']]]);HEAD(e-.02,[[['BREAKOUT',k,'k']],[['च्या दिवशी',w(68)]]]);HEAD(0,[[['50 हजार?',e,'gk']]]);}
// ---- 12. सहभाग मोठा (29.25 - 30.4)
{const T=w(71);PAGE(T);const g=w(72);
ADD(GRD(1562),-1,'none');
[1060,1310,1560].forEach((y,r)=>[200,380,560,740].forEach((x,i)=>{const t0=T+.06+((r*4+i*5)%12)*.045;ADD(t=>BUYR(x+(r%2?20:0),y-hop(t,g+.1+i*.05,99),.46,i+r,{blink:bl(t,29.7+i*.09)}),t0,'rise',{live:1,d:.2,c:[x,y]});if(i%2===0)s_(t0+.05,'step',.8)}));
HEAD(0,[[['सहभाग',T+.02]],[['मोठा',g,'gk']]]);}
// ---- 13. breakout ला बळ: the crowd keeps the ball up (30.4 - 31.8)
{const T=w(73);PAGE(T);const b=w(74);
ADD(GRD(1562),-1,'none');ADD(ROOF(),-1,'none');
ADD(t=>DOTS(1180,970,pr(t,b-.05,.3),K.green,t),b-.05,'none',{live:1});
ADD(t=>BALLP(lerp(905,830,pr(t,b,.35,'back'))+7*Math.sin(t*5)),-1,'none',{live:1});px(b-.05,104,b+.35,110);
[200,380,560,740].forEach((x,i)=>ADD(t=>BUYR(x,1562-10*Math.sin(Math.PI*clamp((t-b)/.35)),.52,i,{blink:bl(t,31.2+i*.08)}),-1,'none',{live:1}));
HEAD(0,[[['BREAKOUT ला',T+.02]],[['बळ',b,'gk'],['मिळतं',w(75),'gk']]]);}
// ---- 14. the first breakout again, its strip opens: only 12 (31.8 - 34.15)
{const T=w(76);PAGE(T);const s=w(77),o=w(79)-.08,g=w(80),g1=w(81)+.15;
EXS();LINES();ADD(PRICE({bo:0}),-1,'none');ADD(t=>CN10(10,BO,t>s+.2&&t<o+.1)+CN10(11,BACK[0])+CN10(12,BACK[1]),-1,'none',{live:1});
ADD(t=>FOLD(pr(t,o,.42,'inout'),.5+.25*Math.sin(t*6),VBARS()+AVL(1)+BAR(10,12,K.gold,Math.max(.05,pr(t,g-.1,g1-g,'inout')))),-1,'none',{live:1});s_(s+.2,'pop_ui',.6);s_(o+.05,'slash',1);px(g-.1,100,g1-.1,103);
ADD(AVT(),o+.4,'pop',{c:[262,VB+71],d:.2});
ADD(t=>GG(610,1290,br(t,g1,.4,.12),LTAG(0,0,'12',K.gold)),g,'pop',{live:1,c:[610,1290],d:.2});
ADD(t=>RNG(X10(10),1446,58,K.red,pr(t,g1-.05,.35,'inout')),g1-.05,'none',{live:1});s_(g1,'marker',.9);
HEAD(o-.02,[[['सुरुवातीचा',s]],[['BREAKOUT?',w(78),'k']]]);HEAD(0,[[['फक्त',o+.05]],[['12 हजार',g,'rk']]]);}
// ---- 15. one buyer, no new ones, the ball falls back through the same hole (34.15 - 39.07)
{const T=w(82);PAGE(T);const v=w(83),s=w(85),k=w(86),n=w(87),m=w(90),f=w(93),f1=f+.55;
ADD(GRD(1562),-1,'none');ADD(ROOF(),-1,'none');
ADD(t=>DOTS(800,1400,pr(t,f,.5),K.red,t),f,'none',{live:1});
const Y=t=>t<f?870+14*Math.sin(t*7)+(t>n?20*pr(t,n,1.2):0):t<f1?lerp(890,1506,E.in(clamp((t-f)/.55))):1506-70*Math.abs(Math.sin((t-f1)*6))*Math.exp(-(t-f1)*3);
ADD(t=>BALLP(Y(t)),-1,'none',{live:1});px(f,110,f1,100);s_(f1,'thock',1);s_(v,'pop_ui',.6);
ADD(t=>BUYR(390,1562,.66,0,{l:mix(UPH.l,IL,pr(t,f,.3)),r:mix(UPH.r,IR,pr(t,f,.3)),mood:t>n?'think':'smile',blink:bl(t,35.5,37.2)}),T+.15,'rise',{live:1,c:[390,1562],d:.24});s_(s,'step',.9);
[[200,0],[590,1],[770,0]].forEach(([x,i],j)=>{const t0=n+.05+j*.1;ADD(t=>`<g opacity="${.2*(1-pr(t,m+.1,.4))}">${BUYR(x,1560,.66,i)}</g>`+(t>m?TX(x,1250,'?',120*br(t,m+j*.06,.3,.1),K.red):''),t0,'fade',{live:1,d:.2,out:f-.1,od:.2});s_(t0,'tick',.7)});s_(m,'pop_ui',.8);
HEAD(n-.02,[[['भाव',T+.02],['वर,',v,'gk'],['पण',w(84)]],[['सहभाग',s],['कमी',k,'rk']]],250,84);
HEAD(w(91)-.02,[[['नवे',n],['BUYERS',w(88),'gk']],[['आले',w(89),'rk'],['नाहीत',m,'rk']]]);
HEAD(0,[[['भाव',w(91)],['परत',f],['खाली',w(94),'rk']],[['येऊ',w(95)],['शकतो',w(96)]]]);}
// ---- 16. false breakout (39.07 - 40.2)
{const T=w(97);PAGE(T);const f=w(98);
EXS();LINES();ADD(PRICE({back:2}),-1,'none');ADD(STRIP(VBARS()+AVL(1)+BAR(10,12,K.gold)+BAR(11,14)+BAR(12,11))+AVT(),-1,'none');
ADD(t=>RNG(X10(11)-8,PY(119.6),112,K.red,pr(t,f,.4,'inout')),f,'none',{live:1});s_(f,'marker',.9);
HEAD(0,[[['हा',T+.02],['FALSE',f,'rk']],[['BREAKOUT',w(99),'rk']]]);}
// ---- 17. volume मोठा, म्हणजे breakout खराच? (40.2 - 43.2)
{const T=w(100);PAGE(T);const v=w(101),m=w(102)+.15,q=w(105);
EXS();LINES();ADD(PRICE({bo:0}),-1,'none');ADD(t=>CN10(10,BO,t>w(104)),-1,'none',{live:1});
ADD(STRIP(VBARS()+AVL(1))+AVT(),-1,'none');ADD(t=>BAR(10,50,K.green,Math.max(.03,pr(t,v,m-v,'inout'))),-1,'none',{live:1});px(v,100,m,110);
ADD(t=>GG(795,640,br(t,q+.25,.4,.1)*(1+.03*Math.sin(t*7)),TX(0,50,'?',150,K.red)),q,'stamp',{live:1,c:[795,640],d:.2});s_(q,'pop_ui',.9);
HEAD(0,[[['VOLUME',v],['मोठा,',w(102)],['म्हणजे',w(103)]],[['BREAKOUT',w(104),'k'],['खराच?',q,'k']]],240,78);}
// ---- 18. नाही (43.2 - 43.87)
{const T=w(106);PAGE(T);const n=T+.2;
ADD(t=>GG(470,975,1,CARDP(-340,-235,680,470,TX(0,-45,'100% खरा',124))+TAPE(0,-235,-3),2*Math.exp(-Math.max(0,t-n)*5)*Math.sin((t-n)*24)*(t>n?1:0)),-1,'none',{live:1});
ADD(STAMP(470,1100,'नाही',1.7,-7),n,'stamp',{c:[470,1100],d:.17});s_(n+.04,'stamp',1);
HEAD(0,[[['नाही',T+.02,'rk']]]);}
// ---- 19. तोही फसू शकतो (43.87 - 44.9)
{const T=w(107);PAGE(T);const f=w(108)-.05,f1=w(109)+.2;
EXS();LINES();ADD(PRICE(),-1,'none');ADD(STRIP(VBARS()+AVL(1)+BAR(10,50,K.green))+AVT(),-1,'none');
BACK.forEach((d,i)=>{const t0=f+i*.24;ADD(t=>CGR(11+i,d,pr(t,t0,.26,'inout')),t0,'none',{live:1});ADD(t=>BAR(11+i,[30,26][i],undefined,Math.max(.05,pr(t,t0,.26))),t0,'none',{live:1})});px(f,107,f1,100);
HEAD(0,[[['तोही',T+.02]],[['फसू',w(108),'rk'],['शकतो',w(109),'rk']]]);}
// ---- 20. volume बघा, आणि पुढच्या candles ही (44.9 - 47.35)
{const T=w(110);PAGE(T);const v=w(111),n=w(113),c1=w(114);
EXS();LINES();ADD(PRICE(),-1,'none');ADD(STRIP(VBARS()+AVL(1)+BAR(10,50,K.green))+AVT(),-1,'none');
ADD(t=>{const u=pr(t,T+.15,v+.2-T,'inout');return LENS(lerp(300,X10(10)-6,u)+5*Math.sin(t*4),lerp(1400,1320,u)+4*Math.cos(t*4),1.05*br(t,w(112),.35,.07)).replace('.55','.2')},T+.12,'pop',{live:1,c:[300,1400],d:.2,out:n+.1,od:.2});s_(T+.2,'swish',.7);s_(w(112),'marker',.7);
[11,12].forEach((i,j)=>{const t0=c1+j*.14;ADD(t=>GG(X10(i),690,br(t,w(115)+j*.1,.35,.08),GG(-X10(i),-690,1,DSLOT(t,i,600,180))),t0,'pop',{live:1,c:[X10(i),690],d:.22});s_(t0,'tick',.8)});
ADD(t=>GG(X10(11.5),550,br(t,w(115)+.1,.35,.1),TX(0,26,'?',88,K.red)),w(115),'stamp',{live:1,c:[X10(11.5),550],d:.18});s_(w(115),'pop_ui',.8);
HEAD(n-.02,[[['म्हणून',T+.02]],[['VOLUME',v,'k'],['बघा',w(112),'k']]],230,86);HEAD(0,[[['आणि',n],['पुढच्या',c1,'k']],[['CANDLES ही',w(115)]]],230,86);}
// ---- 21. disclaimer (calm, no sounds of its own)
{const T=w(116);PAGE(T);ADD(GRD(1610)+BOOK(470,1120,1.05),-1,'none');
ADD(t=>PENC(560,1540,.7,58+2*Math.sin(t*2)),-1,'none',{live:1});
HEAD(0,[[['हा',T+.02],['सल्ला',w(117)],['नाही',w(118),'rk']],[['फक्त',w(119),'k'],['माहिती',w(120),'k']]]);for(let i=SFX.length;i--;)if(SFX[i].t>T+.1&&SFX[i].type==='marker')SFX.splice(i,1);}
// ---- 22. आता सांगा (49.04 - 49.7)
{const T=w(121);PAGE(T,'up');ADD(GRD(1600),-1,'none');
ADD(t=>GG(470,1600,1.75,BOY(0,0,1,{mood:'smile',r:mix(IR,[[110,-230],[190,-300]],pr(t,w(122)-.05,.25,'back')),blink:bl(t,49.3)}),.8*Math.sin(t*4)),-1,'none',{live:1});s_(w(122),'pop_ui',.7);
HEAD(0,[[['आता',T+.02]],[['सांगा',w(122),'k']]]);}
// ---- 23. quiz: only the two numbers, no bars and no answer (49.7 - 55.87)
{const T=w(123);PAGE(T);const a=w(125),d=w(127),g=w(129),k=w(131),pa=w(132),pk=w(134),pb=w(135)-.02,cm=w(136)-.03,li=w(137)-.2,G='साथ आहे / साथ नाही';
EXS();
ADD(t=>{const m=pr(t,k-.02,.34,'inout'),m2=pr(t,cm,.3,'inout'),y=640-80*m+240*m2,h=lerp(190,360,pr(t,d-.08,.25)),A=Math.round(30*pr(t,a,.35,'inout')),B=Math.round(18*pr(t,g,.35,'inout'));
 const row=(yy,nm,v,c,on,t1)=>TX(150,yy,nm,42,K.ink,'start')+(on?GG(806,yy,br(t,t1+.3,.35,.07),TX(0,0,v+' हजार',66,c,'end')):'');
 return `<g transform="translate(0 ${y})">`+CARDP(100,0,740,h,row(122,'सरासरी',A,K.gd,t>a,a)+(t>d?L(140,182,800,182,5,K.grey,'stroke-dasharray="4 20"')+row(292,'Breakout दिवशी',B,K.ink,t>g,g):''))+'</g>'},-1,'none',{live:1});
px(a,100,a+.35,107);px(g,100,g+.35,105);s_(d,'pop_ui',.7);
ADD(t=>{const q=pr(t,d,.3,'inout');return PENC(640+5*Math.sin(t*5),lerp(1090,1260,q),.75,24+3*Math.sin(t*4))},T+.15,'rise',{live:1,c:[640,1000],d:.22,out:k-.05,od:.15});
[['साथ आहे',1110,pa],['साथ नाही',1390,pb]].forEach(([tx,y,t0])=>{ADD(t=>GG(470,y,br(t,t0+.28,.35,.03)*(1+.008*Math.sin(t*6+y)),PLATE(0,0,tx,'',K.white,600)),t0,'rise',{live:1,c:[470,y],d:.22,out:cm-.05,od:.1});s_(t0,'pop_ui',.8)});
ADD(TX(470,1262,'की',70,K.gt),pk,'pop',{c:[470,1250],d:.15,out:cm-.05,od:.1});
ADD(t=>{const k0=Math.floor(clamp((t-li)/.45)*G.length);return Rr(108,1448,740,104,52,K.ink)+Rr(100,1438,740,104,52,K.white,8)+C(156,1490,28,K.gold,6)+TX(200,1503,k0?G.slice(0,k0)+(k0<G.length?'|':''):'Comment…',35,k0?K.ink:K.grey,'start')+Rr(702,1458,122,64,32,K.green,6)+TX(763,1502,'POST',32,'#fff')},cm+.02,'rise',{live:1,c:[470,1490],d:.2});s_(li,'typing',.6);
HEAD(d-.02,[[['सरासरी',T+.02],['VOLUME',w(124)]],[['30 हजार',a,'k']]],250,84);
HEAD(k-.02,[[['BREAKOUT',d],['च्या दिवशी',w(128)]],[['18 हजार',g,'k']]],250,76);
HEAD(cm-.02,[[['VOLUME ची',k],['साथ',pa]],[['आहे,',w(133),'k'],['की नाही?',pk,'k']]],226,80);
HEAD(0,[[['COMMENT मध्ये',cm+.03]],[['लिहा',w(137),'k']]]);}
// ---- 24. 20 दिवस, आज दहावा: half the road (55.87 - 58.34)
{const T=w(138);PAGE(T);const g=w(141),v=w(142);
for(let i=0;i<20;i++){const x=100+(i%5)*150+68,y=600+Math.floor(i/5)*168+74,t0=T+.1+i*.035;ADD(t=>DBOX(i,{f:i<9?hx(K.white,SUPC,pr(t,g-.1+i*.03,.2)):i===9?hx(K.white,K.gold,pr(t,v,.2)):K.white,op:i>9?1-.55*pr(t,v,.3):1}),t0,'pop',{live:1,c:[x,y],d:.2,k:i===9?[[v,.18,{s:1.14}],[v+.2,.25,{s:1}]]:null});if(i%2===0)s_(t0,'tick',.5)}
for(let i=0;i<9;i+=2)s_(g-.1+i*.03,'tick',.6);s_(v,'thock',.9);
ADD(t=>RNG(768,842,84+2*Math.sin(t*6),K.red,pr(t,v+.1,.4,'inout')),v+.08,'none',{live:1});s_(v+.1,'marker',.8);
ADD(t=>BOY(lerp(160,740,E.inout(clamp((t-T-.1)/(v-T-.1)))),1640,.68,{walk:t>T+.1&&t<v?t*11:0,r:mix(IR,[[84,-250],[60,-350]],pr(t,v,.3,'back')),blink:bl(t,57.9)}),-1,'none',{live:1});ADD(GRD(1640,90,850),-1,'none');
HEAD(g-.02,[[['20',T+.02,'k'],['दिवसांची',w(139),'k']],[['SERIES',w(140)]]],226,84);HEAD(0,[[['आज',g]],[['दहावा',v,'k'],['दिवस',w(143),'k']]],226,84);}
// ---- 25. पहिल्या दिवसापासून बघा: the series covers of days 1-9 (58.34 - 59.57)
{const T=w(144);PAGE(T);const XY=i=>[230+(i-1)%3*240,700+Math.floor((i-1)/3)*312];
[2,3,4,5,6,7,8,9,1].forEach(i=>{const [x,y]=XY(i),t0=T+.08+(i-1)*.045;ADD(COV(i,x,y,164,[-2,1,-1,2,-1,1,-1,2,-1][i-1]),t0,'drop',{c:[x,y],d:.2,k:i===1?[[w(145)+.05,.25,{s:1.12}]]:[[w(145)+.05,.3,{o:.5}]]});if(i%2)s_(t0+.1,'thock',.6)});
ADD(t=>RNGR(230,700,118,184,pr(t,w(145)+.08,.35,'inout'),14),w(145)+.08,'none',{live:1});s_(w(145)+.08,'marker',.9);
HEAD(0,[[['पहिल्या',T+.02,'k']],[['दिवसापासून',w(145)],['बघा',w(146)]]],200,82);}
// ---- 26. follow, tomorrow's card (59.57 - 61.43)
{const T=w(147);PAGE(T);const f=w(150),n=w(148);
ADD(CARDP(100,600,740,760,TX(470,690,'उद्या · DAY 11',46,K.gt)+TX(470,790,'INDICATOR',72)+TX(470,870,'भविष्य सांगतो का?',54))+TAPE(470,600,-3),-1,'none');
ADD(t=>GG(470,1090,1.1,P('M-96 96 L-130 168 H130 L96 96Z',WOOD,9)+C(0,0,128+3*Math.sin(t*5),'#cfe0e6',10)+P('M-76 -50 Q-50 -98 2 -102','none',11).replace(K.ink,'#fff')+(t>n?GG(0,4*Math.sin(t*6),br(t,w(149),.35,.1)*pr(t,n,.25,'back'),TX(0,50,'?',140,K.red)):'')),-1,'none',{live:1});s_(n,'pop_ui',.8);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),T+.2,'rise',{c:[300,1545]});
ADD(t=>{const on=t>f+.1;return GG(315,1662,br(t,f+.1,.25)*br(t,w(151)+.1,.3,.05),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},T+.3,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(0,[[['पुढच्या',n],['भागासाठी',w(149)]],[['FOLLOW',f,'gk'],['करा',w(151)]]],250,84);}
// ---- 27. end card: both breakouts side by side
{const T=61.43;PAGE(T,'up');EXS();
[[100,'VOLUME मोठा',50,K.green,'बळ मिळतं'],[480,'VOLUME कमी',12,K.gold,'फसू शकतो']].forEach(([x,a,v,col,b],i)=>{const t0=T+.3+i*.2;ADD(t=>{const q=pr(t,t0+.3,.4,'back'),h=Math.max(6,v*4.3*q);return CARDP(x,560,360,420,TX(x+180,622,a,42)+[18,22,17,21].map((u,j)=>Rr(x+46+j*50,880-u*4.3,34,u*4.3,4,'#a9c3d1',5)).join('')+Rr(x+256,880-h,50,h,5,col,7)+L(x+30,794,x+330,794,6,K.gd,'stroke-dasharray="16 12"')+TX(x+180,946,b,44,i?K.red:K.green))},t0,'drop',{live:1,c:[x+180,770],d:.24});s_(t0+.1,'thock',.7)});
ADD(PLATE(470,1100,'खात्री नाही, इशारा','',K.gold,740).replace('font-size="66"','font-size="56"'),T+.85,'rise',{c:[470,1100],d:.24});s_(T+.85,'pop_ui',.6);
ADD(TX(470,1275,'@mr.sachinx191',56),T+1,'rise',{nf:1,c:[470,1270]});ADD(t=>GG(470,1346,br(t,T+1.9,.5,.05),TX(0,14,'COMMENT: साथ आहे की नाही?',38,K.gt)),T+1.1,'rise',{nf:1,live:1,c:[470,1350]});
ADD(TX(470,1440,'उद्या: Indicator भविष्य सांगतो का?',42),T+1.2,'rise',{nf:1,c:[470,1430]});
ADD(TX(470,1520,'हा सल्ला नाही, फक्त माहिती',36)+TX(470,1580,'Source: NSE Technical Analysis Module, Zerodha Varsity',26,K.grey),T+1.3,'fade',{nf:1});
HEAD(0,[[['खरा की',T+.15],['खोटा',T+.2]],[['BREAKOUT?',T+.3,'k']]],226,88);}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
// SOUND PLAN (user, 26 Dec 2026). v1 had 238 sounds in 73 s, v2 80 ("a little too few"), so: the price glide on every price move,
// one clear sound per real event, short runs (steps, ticks) stay as runs. No scratch for every written word, no creak / wing sounds.
{const MAP={page:['paper_rustle',.42],creak:['whoosh_deep',.4],swish:['whoosh_deep',.32],flutter:null,slash:['paper_rustle',.45],sub:null,snip:['snip',.45],pencil:['pencil',.6],
marker:['marker',.6],tick:['tick',.45],pop_ui:['pop_ui',.5],thock:['thock',.75],step:['step',.65],stamp:['stamp',.7],chime_up:['chime_up',.4],click:['click',.6],impact_bass:['impact_bass',.4],typing:['typing',.4]};
const RANK=['impact_bass','stamp','click','creak','thock','chime_up','snip','pop_ui','page','pencil','typing','slash','step','swish','marker','tick'],RUN={tick:.15,step:.14,snip:.2,thock:.15};
const PX=SFX.filter(e=>e.type.startsWith('px_')),span=PX.map(e=>[e.t,e.t+e.type.split('_').slice(1).filter((x,i)=>i%2&&+x).reduce((a,b)=>a+ +b,0)/1000]),inPx=t=>span.some(([a,b])=>t>a-.1&&t<b);
const all=SFX.filter(e=>MAP[e.type]&&!(e.type==='marker'&&e.vol<.6)&&!(inPx(e.t)&&['tick','swish','slash','creak','marker'].includes(e.type))).sort((a,b)=>RANK.indexOf(a.type)-RANK.indexOf(b.type)||a.t-b.t),keep=[];
for(const e of all)if(!(e.type==='page'&&keep.some(k=>k.type==='page'&&Math.abs(k.t-e.t)<1.9))&&keep.every(k=>Math.abs(k.t-e.t)>=(k.type===e.type&&RUN[e.type]||.3)))keep.push(e);
SFX.length=0;keep.forEach(e=>SFX.push({...e,type:MAP[e.type][0],vol:MAP[e.type][1]}));SFX.push(...PX);SFX.sort((a,b)=>a.t-b.t);}
}
