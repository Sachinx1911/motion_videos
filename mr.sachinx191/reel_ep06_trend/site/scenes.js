const CURSOR='';
// ep06 "Trend कसा ओळखायचा?" (@mr.sachinx191). Look: Paper Market. Page engine copied from ep05; art = paper.js.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
const w=i=>+(WT[i]-.12).toFixed(2);   // start of script word i (0-139) minus 0.12 s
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 06/20',34),-1,'none');return PG}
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
// checklist (same geometry as LIST in paper.js, y=600)
const LY=i=>770+i*280;
const LCARD=()=>CARDP(100,600,740,900,[0,1].map(i=>L(140,LY(i)+140,800,LY(i)+140,4,'#d8d2c4')).join(''))+TAPE(470,600,-3);
const LROW=(i,a,b)=>QN(200,LY(i),i+1)+TX(300,LY(i)+(b?6:32),a,b?76:104,K.ink,'start')+(b?TX(302,LY(i)+64,b,38,K.gt,'start'):'')+Rr(716,LY(i)-44,88,88,14,'#fff',7);
const BULL=(x,y,s)=>GG(x,y,s,C(9,11,170,K.ink)+C(0,0,170,K.white,9)+C(0,0,122,K.red,7)+C(0,0,76,K.white,7)+C(0,0,32,K.gold,7));
const DART=(x,y,s)=>GG(x,y,s,L(4,-4,176,-176,13)+P('M150 -150 L156 -214 L206 -262 L212 -212 L262 -206 L214 -156Z',K.gold,7));
const DRW=(x,y,s)=>GG(x,y,s,Rr(-176,-340,352,112,12,'#e9bd82',8)+Rr(-92,-316,184,64,10,K.white,5)+TX(0,-268,'10 वर्षं',44));

// colour a -> b

const hx=(a,b,q)=>{q=clamp(q);return '#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),q)).toString(16).padStart(2,'0')).join('')};
const LV=(y,x1,x2)=>LVL(y,x1,x2);
const along=(P0,u)=>{const m=P0.length-1,k=Math.min(m-1,Math.floor(u*m)),q=u*m-k;return [P0.slice(0,k+1),[lerp(P0[k][0],P0[k+1][0],q),lerp(P0[k][1],P0[k+1][1],q)],k+(q>=1?1:0)]};

// ---------- helpers for this reel ----------
const ARP=(x1,y1,x2,y2,c,wd,q)=>q<.06?'':ARW(x1,y1,lerp(x1,x2,q),lerp(y1,y2,q),c,wd);      // arrow that grows
const RNG=(x,y,r,c,q)=>q<=0?'':`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="${93*q} 100" transform="rotate(-100 ${x} ${y})"/>`;
const HK=(p,n,s,t,mv,o={})=>{const e=ENDP(p,n);return HIKER(e[0]-4,e[1]+4,s,{walk:mv?t*11+.01:0,...o})};   // trekker on a trail
const GO=(t,L)=>L.reduce((n,[a,b])=>n+E.inout(clamp((t-a)/(b-a))),0),MV=(t,L)=>L.some(([a,b])=>t>a&&t<b);  // legs walked at time t
const SLOPE=[[60,700],[330,960],[450,935],[860,1390]],SY=x=>{const i=x<330?0:x<450?1:2,[a,b]=[SLOPE[i],SLOPE[i+1]];return lerp(a[1],b[1],(x-a[0])/(b[0]-a[0]))};
const HSL=()=>`<path d="${pts(SLOPE)} L860 1600 L60 1600Z" fill="#cfe3cf"/><path d="${pts(SLOPE.map(q=>[q[0],q[1]+90]))} L860 1600 L60 1600Z" fill="#b9d6bd"/><path d="${pts(SLOPE)} L860 1600 L60 1600Z" fill="url(#hat)" opacity=".28"/>`+GRD(1600,60,860)+P(pts(SLOPE),'none',13)+PINE(150,1560,1)+PINE(300,1575,1.25)+PINE(700,1580,.9);
const BX=[110,1500,690,900],BC=BCOR(...BX),BE=BC[6],BMT=()=>RANGE(1550)+BIGM(...BX)+GRD(1550);
const DM=[120,1120,680,560],DC=BCOR(...DM),DP=BIG(...DM),SECP=DP.filter(q=>q[0]>=DC[3][0]-2&&q[0]<=DC[4][0]+2);
const EDGE=[[60,1330],[190,1130],[280,1210],[430,940],[560,1010]];
const QP=[[110,1420],[290,TY(130)+60],[450,1230],[640,TY(125)+60],[790,1290]];
const EXL=(o={})=>ADD(TX(470,1625,'उदाहरण',36,K.grey),-1,'none',o);

function buildScenes(){
const END=61.2;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
let T;const br=(t,a,d=.3,k=.07)=>1+k*Math.sin(Math.PI*clamp((t-a)/d));   // one small swell on a word
const FA=(p,i,t0,txt,o={})=>{ADD(t=>FLAG(p[i][0],p[i][1],1,typeof txt==='function'?txt(t):txt,o.f),t0,'pop',{live:1,c:p[i],d:.26,...o});s_(t0,'thock',.75)};
const CA=(p,i,t0,txt,o={})=>{ADD(t=>CAMP(p[i][0],p[i][1],1,typeof txt==='function'?txt(t):txt),t0,'pop',{live:1,c:[p[i][0],p[i][1]+60],d:.26,...o});s_(t0,'pop_ui',.6)};
const steps=(a,b)=>{for(let x=a+.08;x<b;x+=.29)s_(x,'step',.4)};
// ---- 1. भाव आज पडला, कालही पडला. तरीही trend वरचाच. कसं? (0 - 4.9) one zoom out from the slope to the mountain
PAGE(0);{const z0=w(5)-.05,zq=t=>E.inout(clamp((t-z0)/.8)),q0=w(8);
ADD(t=>{const q=zq(t);if(q<=0)return '';const s=Math.exp(lerp(Math.log(4.5),0,q)),x=lerp(455,BE[0],q),y=lerp(945,BE[1],q),o=lerp(1,.38,pr(t,q0,.35));
 return `<g opacity="${clamp(q*4)*o}" transform="translate(${x} ${y}) scale(${s}) translate(${-BE[0]} ${-BE[1]})">`+BMT()+'</g>'},z0,'none',{live:1});
ADD(t=>{const q=zq(t);if(q>.5)return '';const s=lerp(1,.45,q);return `<g opacity="${1-clamp(q*2.4)}" transform="translate(${lerp(455,620,q)} ${lerp(945,850,q)}) scale(${s}) translate(-455 -945)">`+HSL()+'</g>'},-1,'none',{live:1});
const cd=(x,y,h,n,s,a,g)=>{ADD(t=>{const q=pr(t,g-.05,.4,'out');return GG(x,y,s,L(0,-h/2-46,0,lerp(-h/2+30,h/2+46,q),9)+Rr(-23,-h/2+9,62,lerp(16,h,q),9,K.ink,5)+Rr(-31,-h/2,62,lerp(16,h,q),9,K.red,8)+Rr(-62,-h/2-128,124,66,16,K.white,6)+TX(0,-h/2-79,n,44))},a,'drop',{live:1,c:[x,y],out:z0,od:.18,d:.28});s_(a,'pop_ui',.7);s_(g,'swish',.5)};
cd(735,820,170,'आज',1.15,w(1),w(2));cd(250,700,130,'काल',1.1,w(3),w(4));
ADD(t=>{const q=zq(t),mv=t<w(5)-.1,hx0=lerp(395,540,clamp((t+.1)/(w(5)))),a=pr(t,q0,.3);return `<g opacity="${1-a}">`+HIKER(lerp(hx0,BE[0]-4,q),lerp(SY(hx0)+4,BE[1]+4,q),lerp(.82,.4,q),{mood:t<w(7)?'sad':'smile',walk:mv?t*9+.01:0})+'</g>'},-1,'none',{live:1,out:q0+.3,od:.05});
steps(0,w(5)-.1);s_(z0,'swish',.9);
ADD(t=>RNG(BE[0]-16,BE[1]-44,92,K.red,pr(t,w(6)+.1,.4,'inout')),w(6)+.1,'none',{live:1,out:q0,od:.2});s_(w(6)+.1,'marker',.7);
ADD(t=>ARP(250,1140,560,760,K.green,30,pr(t,w(7),.42)),w(7),'none',{live:1,out:q0,od:.2});s_(w(7),'chime_up',.35);
ADD(t=>HIKER(400,1544,1.75,{mood:'think',nostick:1,r:mix(IR,[[104,-250],[60,-330]],pr(t,w(9),.3,'back')),blink:bl(t,4.45)}),q0,'rise',{live:1,c:[400,1400],d:.36});
ADD(TX(715,1010,'?',330,K.red),w(10),'stamp',{c:[715,900],d:.22});s_(w(10),'pop_ui',.9);
HEAD(w(3)-.02,[[['भाव',-1],['आज',w(1)]],[['पडला',w(2),'rk']]]);
HEAD(w(5)-.02,[[['कालही',w(3)]],[['पडला',w(4),'rk']]]);
HEAD(q0-.02,[[['तरीही',w(5)],['TREND',w(6)]],[['वरचाच',w(7),'gk']]]);
HEAD(0,[[['हे',q0],['कसं',w(9)]],[['शक्य',w(10),'k'],['आहे?',w(11),'k']]]);}
// ---- 2. trend दिसतो, टोकांमध्ये आणि तळांमध्ये (4.9 - 7.9)
T=w(12);PAGE(T);{const a=T+.15,e=w(14)+.45,n=t=>5*E.inout(clamp((t-a)/(e-a)));
ADD(RANGE()+GRD(),-1,'none');EXL();
ADD(t=>TRAIL(UPL,n(t),{col:0})+(t<e+.12?PENC(ENDP(UPL,n(t))[0],ENDP(UPL,n(t))[1]-4,.8,28):''),a,'none',{live:1});s_(a,'pencil',.8);s_(a+.55,'pencil',.6);
[1,3,5].forEach((i,k)=>FA(UPL,i,w(15)+k*.16,''));[2,4].forEach((i,k)=>CA(UPL,i,w(17)+k*.17,''));
HEAD(w(16)-.02,[[['TREND',w(13)],['दिसतो',w(14)]],[['टोकांमध्ये',w(15),'k']]]);
HEAD(0,[[['आणि',w(16)]],[['तळांमध्ये',w(17),'k']]]);}
// ---- 3. 100 → 120 → 110 → 130 higher high → 115 higher low (7.9 - 21.1): the trail grows leg by leg
T=w(18);PAGE(T);{const LG=[[w(20),w(22)+.3],[w(24),w(26)+.3],[w(29),w(31)+.3],[w(41),w(44)+.35]],n=t=>GO(t,LG);
ADD(RANGE()+GRD(),-1,'none');EXL();
ADD(t=>TRAIL(UP5,Math.max(.001,n(t)))+C(UP5[0][0],UP5[0][1],11,K.white,6),T+.05,'none',{live:1});
ADD(t=>TX(UP5[0][0]+4,UP5[0][1]+66,'100',46*br(t,w(20),.35,.25)),w(20),'pop',{live:1,c:[134,1450]});s_(w(20),'thock',.7);
ADD(t=>HK(UP5,Math.max(.02,n(t)-.36),.46,t,MV(t,LG),{blink:bl(t,9.9)||bl(t,14.6)||bl(t,19.9),mood:t>w(41)&&t<w(46)?'think':'smile'}),T+.15,'rise',{live:1,c:[150,1380]});
LG.forEach(([a,b])=>steps(a,b));
ADD(LVL(TY(120),310,840),w(34),'fade',{out:w(40)-.1,od:.2,d:.25});s_(w(34),'marker',.5);
ADD(t=>ARP(700,TY(120)-14,700,TY(130)+6,K.green,20,pr(t,w(36),.32)),w(36),'none',{live:1,out:w(40)-.1,od:.2});s_(w(36),'swish',.5);
ADD(PLATE(510,1480,'HIGHER HIGH','HH'),w(38),'stamp',{c:[510,1480],d:.24,out:w(40)-.1,od:.2});s_(w(38)+.03,'stamp',.7);
ADD(LVL(TY(110),440,850),w(47),'fade',{d:.25});s_(w(47),'marker',.5);
ADD(t=>ARP(690,TY(110)-6,690,TY(115)-26,K.green,18,pr(t,w(48),.32)),w(48),'none',{live:1});s_(w(48),'swish',.5);
ADD(PLATE(510,1480,'HIGHER LOW','HL','#8fdcab'),w(50),'stamp',{c:[510,1480],d:.24});s_(w(50)+.03,'stamp',.7);
FA(UP5,1,w(22),'120');CA(UP5,2,w(26),'110');
ADD(t=>GG(615,TY(130),br(t,w(33),.35,.14)*br(t,w(38),.35,.14),FLAG(0,0,1,'130')),w(31),'pop',{live:1,c:UP5[3],d:.26});s_(w(31),'thock',.9);
ADD(t=>GG(775,TY(115),br(t,w(46),.35,.1)*br(t,w(50),.35,.1),CAMP(0,0,1,'115')),w(44),'pop',{live:1,c:[775,1160],d:.26});s_(w(44),'thock',.9);
HEAD(w(24)-.02,[[['समजा,',T+.02],['भाव',w(19)]],[['100',w(20)],['→',w(21)],['120',w(22),'k']]]);
HEAD(w(28)-.02,[[['मग',w(24)]],[['120',w(25)],['→',w(25)],['110',w(26),'k']]]);
HEAD(w(32)-.02,[[['पुन्हा',w(28)],['चढला',w(29)]],[['110',w(30)],['→',w(30)],['130',w(31),'k']]]);
HEAD(w(37)-.02,[[['नवं',w(32)],['टोक',w(33)]],[['आधीच्या',w(34),'gk'],['वर',w(36),'gk']]]);
HEAD(w(40)-.02,[[['हा',w(37)]],[['HIGHER',w(38),'k'],['HIGH',w(39),'k']]]);
HEAD(w(46)-.02,[[['पुन्हा',w(40)],['पडला',w(41)]],[['115',w(44),'k'],['लाच',w(44)+.25],['थांबला',w(45)]]]);
HEAD(w(49)-.02,[[['तळही',w(46)]],[['आधीच्या',w(47),'gk'],['वर',w(48),'gk']]]);
HEAD(0,[[['हा',w(49)]],[['HIGHER',w(50),'k'],['LOW',w(51),'k']]]);}
// ---- 4. पुन्हा पुन्हा = uptrend, then the same trail turns over = downtrend (21.1 - 28.6)
T=w(52);PAGE(T,'up');{const a=T+.2,e=w(56),n=t=>5*clamp((t-a)/(e-a)),at=k=>a+(e-a)*k/5,m0=w(57)-.02,mq=t=>pr(t,m0,.7,'inout'),dn=[[w(60),w(69)+.4]];
ADD(RANGE()+GRD(),-1,'none');ADD(TX(160,1625,'उदाहरण',36,K.grey),-1,'none');
ADD(t=>TRAIL(mix(UPL,DNL,mq(t)),t<m0?Math.max(.001,n(t)):99,{col:t<m0||t>m0+.7?1:0}),a,'none',{live:1});
ADD(t=>t<m0?HK(UPL,Math.max(.1,n(t)-.45),.42,t,t>a&&t<e):t<w(60)?HK(mix(UPL,DNL,mq(t)),lerp(4.55,.05,mq(t)),lerp(.42,.46,mq(t)),t,mq(t)<1,{mood:'think'}):HK(DNL,.05+4.4*clamp((t-w(60))/(w(69)+.4-w(60))),.46,t,t<w(69)+.4,{mood:'sad'}),a,'none',{live:1});
[[1,''],[3,'HH'],[5,'HH']].forEach(([i,l])=>FA(UPL,i,at(i)+.02,l,{out:m0,od:.15}));[[2,'HL'],[4,'HL']].forEach(([i,l])=>CA(UPL,i,at(i)+.02,l,{out:m0,od:.15}));
ADD(t=>ARP(200,960,390,700,K.green,26,pr(t,w(56),.4)),w(56),'none',{live:1,out:m0,od:.15});s_(w(56),'chime_up',.4);
s_(m0,'page',.9);s_(m0+.55,'sub',.6);
ADD(TX(650,900,'?',230,K.red),w(59),'stamp',{c:[650,820],d:.22,out:w(60)-.05,od:.12});s_(w(59),'pop_ui',.8);
FA(DNL,0,w(60),'');FA(DNL,2,w(60)+.18,t=>t<w(62)?'':'LH');FA(DNL,4,w(61),t=>t<w(62)?'':'LH');
ADD(t=>{const q=pr(t,w(61),.45,'inout');return `<path d="M250 660 L${lerp(250,640,q)} ${lerp(660,1000,q)}" stroke="${K.red}" stroke-width="9" stroke-dasharray="4 22" stroke-linecap="round"/>`},w(61),'none',{live:1,out:w(64),od:.2});
ADD(PLATE(545,1645,'LOWER HIGH','LH','#f6aaa6'),w(62),'stamp',{c:[545,1645],d:.24,out:w(64)-.05,od:.12});s_(w(62)+.03,'stamp',.7);
CA(DNL,1,w(64),'');CA(DNL,3,w(65),t=>t<w(66)?'':'LL');
ADD(PLATE(545,1645,'LOWER LOW','LL','#f6aaa6'),w(66),'stamp',{c:[545,1645],d:.24,out:w(68),od:.15});s_(w(66)+.03,'stamp',.7);
ADD(t=>ARP(560,700,780,980,K.red,28,pr(t,w(69),.4)),w(69),'none',{live:1});s_(w(69),'slash',.7);s_(w(69)+.1,'sub',.6);
HEAD(m0-.02,[[['पुन्हा',w(53)],['पुन्हा',w(54)]],[['म्हणजे',w(55)],['UPTREND',w(56),'gk']]],250,86);
HEAD(w(60)-.02,[[['उलट',m0],['झालं,',w(58)]],[['तर?',w(59),'rk']]]);
HEAD(w(64)-.02,[[['टोकं',w(60)],['खाली,',w(61)]],[['LOWER',w(62),'rk'],['HIGH',w(63),'rk']]]);
HEAD(w(68)-.02,[[['तळही',w(64)],['खाली,',w(65)]],[['LOWER',w(66),'rk'],['LOW',w(67),'rk']]]);
HEAD(0,[[['हा',w(68)]],[['DOWNTREND',w(69),'rk']]]);}
// ---- 5. एकाच पट्ट्यात = sideways (28.6 - 31.6)
T=w(70);PAGE(T);{const a=T+.3,e=w(74)+.45,n=t=>6*clamp((t-a)/(e-a));
ADD(RANGE()+GRD(),-1,'none');EXL();
ADD(t=>TRAIL(SDL,Math.max(.001,n(t)),{col:0}),a,'none',{live:1});
ADD(t=>`<rect x="80" y="885" width="${770*pr(t,w(71),.55,'inout')}" height="310" rx="18" fill="#f7c44a" opacity=".38"/>`,w(71),'none',{live:1});s_(w(71),'marker',.8);
ADD(t=>P(pts(CUT(SDL,Math.max(.001,n(t)))),'none',11)+HK(SDL,Math.max(.1,n(t)-.4),.46,t,t<e),a,'none',{live:1});steps(a,e);
ADD(t=>{const q=pr(t,w(76),.4);return ARP(470,1390,770,1390,K.gold,26,q)+ARP(470,1390,170,1390,K.gold,26,q)},w(76),'none',{live:1});s_(w(76),'swish',.8);s_(w(76)+.25,'thock',.7);
HEAD(w(75)-.02,[[['भाव',T+.02],['एकाच',w(71),'k']],[['पट्ट्यात',w(72),'k'],['फिरत',w(73)]]]);
HEAD(0,[[['तर',w(75)]],[['SIDEWAYS',w(76),'k']]]);}
// ---- 6. Dow theory: trend तीन (31.6 - 33.9)
T=w(77);PAGE(T);{ADD(GRD(1600),-1,'none');
[[300,1290,250,470,K.gold,w(80)],[540,1290,190,300,SEC,w(81)],[712,1290,120,160,MNR,w(82)]].forEach(([x,b,W,h,c,t0],i)=>{
 ADD(t=>{const q=pr(t,t0,.32,'back');return `<g transform="translate(${x} ${b}) scale(1 ${Math.max(.02,q)}) translate(${-x} ${-b})">`+P(`M${x-W/2} ${b} L${x-W*.12} ${b-h} L${x+W*.06} ${b-h*.72} L${x+W*.2} ${b-h*.86} L${x+W/2} ${b}Z`,c,9)+'</g>'+(q>.6?QN(x-W*.12,b-h-84,i+1,.8):'')},t0,'none',{live:1});s_(t0,'thock',.9)});
ADD(BOOK(470,1370,1.08),T+.1,'rise',{c:[470,1400],d:.4});s_(T+.15,'paper_rustle',.8);
HEAD(0,[[['DOW',T+.02],['THEORY:',w(78)]],[['TREND',w(80),'k'],['तीन',w(81),'k']]]);}
// ---- 7. मोठा / मधला / छोटा on one mountain (33.9 - 39.1)
T=w(83);PAGE(T,'up');{const h=[w(83),w(86),w(91)];
ADD(CARDP(100,520,740,650,BIGM(...DM,{pad:36}))+TAPE(470,520,-3)+[0,1,2].map(i=>DROW(i,'','','',K.gold,0)).join(''),-1,'none');
ADD(t=>ARP(DC[0][0]+40,DC[0][1]-120,DC[5][0]-90,DC[5][1]+20,K.gold,26,pr(t,h[0]+.15,w(85)+.2-h[0],'inout')),h[0]+.15,'none',{live:1,out:h[1]-.02,od:.2});s_(h[0]+.15,'swish',.6);
ADD(t=>{const c=CUT(SECP,(SECP.length-1)*pr(t,h[1]+.05,w(88)-h[1],'inout'));return GLOW(pts(c),SEC,44*br(t,w(88),.35,.3),.75)+P(pts(c),'none',9)},h[1]+.05,'none',{live:1,out:h[2]-.02,od:.2});s_(h[1]+.05,'marker',.7);
ADD(t=>RNG(DC[6][0]-24,DC[6][1]-34,66*br(t,w(93),.35,.15),MNR,pr(t,h[2]+.05,.4,'inout')),h[2]+.05,'none',{live:1});s_(h[2]+.05,'marker',.7);
[['मोठा','PRIMARY','वर्षाहून जास्त',K.gold,w(84)],['मधला','SECONDARY','काही आठवडे / महिने',SEC,w(87)],['छोटा','MINOR','काही दिवस',MNR,w(92)]].forEach(([a,b,s,c,t1],i)=>{ADD(t=>DROW(i,a,b,t<t1?'':s,c,1),h[i],'pop',{live:1,c:[470,1271+i*138],d:.24});s_(h[i],'thock',.8);s_(t1,'pop_ui',.5)});
HEAD(h[1]-.02,[[['मोठा',T+.02]],[['वर्षाहून',w(84),'k'],['जास्त',w(85),'k']]],236,84);
HEAD(h[2]-.02,[[['मधला',h[1]]],[['काही',w(87),'k'],['आठवडे',w(88),'k'],['/ महिने',w(90),'k']]],236,84);
HEAD(0,[[['छोटा',h[2]]],[['काही',w(92),'k'],['दिवसांचा',w(93),'k']]],236,84);}
// ---- 8. म्हणून आज पडला, तरी मोठा trend वरचा असू शकतो (39.1 - 42.3): the lens goes back into the mountain
T=w(94);PAGE(T);{const z0=w(97)-.02,zq=t=>pr(t,z0,.6,'inout'),ly=x=>x<330?lerp(900,1040,(x-150)/180):x<400?lerp(1040,1015,(x-330)/70):lerp(1015,1240,(x-400)/320);
ADD(t=>`<g opacity="${lerp(.42,1,zq(t))}">`+BMT()+'</g>',-1,'none',{live:1});
ADD(t=>GLOW(pts(CUT([BC[0],BC[5]],pr(t,w(98),w(100)-w(98),'inout'))),K.green,22,.45)+ARP(230,1160,560,740,K.green,30,pr(t,w(98),w(100)+.1-w(98),'inout')),w(98),'none',{live:1});s_(w(98),'swish',.8);s_(w(100),'chime_up',.4);
ADD(t=>{const q=zq(t),s=lerp(1,.3,q),hx=lerp(360,455,pr(t,w(96)-.1,.5,'inout')),c=pr(t,w(95),.25,'back'),b=pr(t,w(96),.35);
 return `<g opacity="${1-clamp((q-.72)/.28)}" transform="translate(${lerp(440,BE[0]-10,q)} ${lerp(1060,BE[1]-40,q)}) scale(${s}) translate(-440 -1060)">`+ZL(440,1060,270,`<path d="M150 900 L330 1040 L400 1015 L720 1240 V1400 H150Z" fill="#cfe3cf"/>`+P('M150 900 L330 1040 L400 1015 L720 1240','none',12)+HIKER(hx,ly(hx)+5,.5,{mood:'sad',nostick:1,walk:t>w(96)-.1&&t<w(96)+.4?t*10:0})+(t>=w(95)?GG(565,1000,.8*c,L(0,-100,0,lerp(-30,100,b),9)+Rr(-31,-55,62,lerp(16,110,b),9,K.red,8)+Rr(-62,-183,124,66,16,K.white,6)+TX(0,-134,'आज',44)):''))+'</g>'},T+.05,'none',{live:1,out:z0+.62,od:.05});s_(T+.1,'swish',.6);s_(w(95),'pop_ui',.7);s_(z0,'swish',.9);
ADD(t=>HIKER(BE[0]-6,BE[1]+2,.42)+RNG(BE[0]-10,BE[1]-50,92,K.red,pr(t,z0+.5,.35,'inout')),z0+.45,'fade',{live:1,d:.2});s_(z0+.5,'marker',.6);
HEAD(z0-.02,[[['म्हणून',T+.02],['आज',w(95)]],[['पडला',w(96),'rk']]]);
HEAD(0,[[['तरी',z0],['मोठा',w(98)],['TREND',w(99)]],[['वरचा',w(100),'gk'],['असू',w(101),'gk'],['शकतो',w(102),'gk']]],250,86);}
// ---- 9. असाच टिकेल? खात्री नाही (42.3 - 45.3)
T=w(103);PAGE(T);{const a=T+.1,e=w(105),n=t=>4*E.inout(clamp((t-a)/(e-a))),f=w(107);
ADD(RANGE(1560)+GRD(1560),-1,'none');
ADD(t=>TRAIL(EDGE,Math.max(.6,n(t)),{col:0}),-1,'none',{live:1});
ADD(t=>HK(EDGE,Math.min(3.03,Math.max(.35,n(t)*.78)),.62,t,t<e-.1,{mood:t>e-.1?'think':'smile',blink:bl(t,44.1)}),-1,'none',{live:1});steps(a,e-.2);
[[[560,1010],[700,860],[830,690]],[[560,1010],[700,1000],[840,1010]],[[560,1010],[700,1130],[830,1290]]].forEach((p,i)=>{ADD(t=>{const q=pr(t,w(106)+i*.12,.45,'inout'),k=(u)=>[(1-u)**2*p[0][0]+2*u*(1-u)*p[1][0]+u*u*p[2][0],(1-u)**2*p[0][1]+2*u*(1-u)*p[1][1]+u*u*p[2][1]],m=9;let s='';for(let j=1;j<=m;j++)if(j/m<=q)s+=`<circle cx="${k(j/m)[0]}" cy="${k(j/m)[1]}" r="${t>f&&Math.floor((t-f)*3.2)%3===i?12:8}" fill="${K.ink}"/>`;return s},w(106)+i*.12,'none',{live:1});s_(w(106)+i*.12,'tick',.6)});
ADD(t=>FOG(655+lerp(100,0,pr(t,w(104),.6))+14*Math.sin(t*1.6),860,.7),w(104),'fade',{live:1,d:.3,out:f-.05,od:.35});s_(w(104),'swish',.4);
ADD(TX(700,1200,'?',190,K.red),w(106),'stamp',{c:[700,1130],d:.22,out:f-.05,od:.15});s_(w(106)+.02,'pop_ui',.8);
ADD(STAMP(450,1390,'खात्री नाही',1.5,-5).replace('x="-130"','x="-195"').replace('width="260"','width="390"'),f,'stamp',{c:[450,1390],d:.24});s_(f+.04,'stamp',.9);s_(f+.06,'sub',.5);
HEAD(f-.02,[[['मग',T+.02],['तो',w(104)]],[['असाच',w(105)],['टिकेल?',w(106),'k']]]);
HEAD(0,[[['खात्री',f,'rk']],[['नाही',w(108),'rk']]]);}
// ---- 10. trend कधीही बदलू शकतो (45.3 - 47.0): signpost
T=w(109);PAGE(T);{const c=w(110),b=w(111);
ADD(RANGE(1560)+GRD(1560)+Rr(452,820,36,740,8,'#d9a86a',8),-1,'none');
[[K.green,-12,-90],[K.gold,0,0],[K.red,12,90]].forEach(([f,r,g],i)=>ADD(t=>{const y=940+i*180,u=t-c,sw=u>0?16*Math.exp(-u*2.2)*Math.sin(u*11+i):0,sp=360*pr(t,b-.05+i*.08,.6,'inout');return `<g transform="rotate(${r+sw} 470 ${y})">`+P(`M250 ${y-60} H640 L710 ${y} L640 ${y+60} H250Z`,f,9)+`<g transform="translate(400 ${y}) rotate(${g-r+sp})">${ARW(-36,0,30,0,'#fff',12)}</g></g>`},T+.12+i*.12,'drop',{live:1,c:[470,940+i*180],d:.28}));[0,1,2].forEach(i=>s_(T+.14+i*.12,'thock',.7));s_(c,'swish',.6);s_(b,'swish',.8);
ADD(t=>HIKER(210,1552,.95,{mood:'think',blink:bl(t,46.4)}),-1,'none',{live:1});
HEAD(0,[[['TREND',T+.02],['कधीही',c]],[['बदलू',b,'rk'],['शकतो',w(112),'rk']]]);}
// ---- 11. disclaimer (calm, no sounds of its own)
T=w(113);PAGE(T);{ADD(GRD(1480)+PINE(190,1476,1.5)+PINE(300,1476,1.1)+PINE(760,1476,1.6)+GG(480,1330,1.9,P('M-110 76 L0 -76 L110 76Z','#e2706b',6)+P('M-30 76 L0 6 L30 76Z',K.ink,4)),-1,'none');
ADD(t=>C(700,lerp(760,700,clamp((t-w(113))/2)),62,K.gold,8)+CLOUD(270+36*(t-w(113)),760,1.1),-1,'none',{live:1});
HEAD(0,[[['हा',T+.02],['सल्ला',w(114)],['नाही',w(115),'rk']],[['फक्त',w(116),'k'],['माहिती',w(117),'k']]]);for(let i=SFX.length;i--;)if(SFX[i].t>T+.1&&SFX[i].type==='marker')SFX.splice(i,1);}
// ---- 12. आता तुम्ही सांगा
T=w(118);PAGE(T);{ADD(RANGE()+GRD(),-1,'none');ADD(t=>{const q=pr(t,w(119),.34,'back');return HIKER(465,1552,1.9,{nostick:1,l:mix(IL,[[-110,-240],[-150,-310]],q),r:mix(IR,[[110,-240],[150,-310]],q),blink:bl(t,49.5)})},-1,'none',{live:1});s_(w(119),'swish',.6);
HEAD(0,[[['आता',T+.02]],[['तुम्ही',w(119),'k'],['सांगा',w(120),'k']]]);}
// ---- 13. quiz 130 / 125, comment, follow (49.7 - 57.2)
T=w(121);PAGE(T);{const LG=[[T+.2,w(124)+.12],[w(125),w(126)+.2],[w(126)+.2,w(128)+.12],[w(128)+.3,w(129)]],n=t=>GO(t,LG),cm=w(134),li=w(135),u=w(136),f=w(138),G=['H','H',' ','की',' ','L','H','?'],zq=t=>pr(t,cm-.05,.45,'inout');
const Z=(t,h)=>{const q=zq(t);return GG(94*q,170*q,lerp(1,.8,q),h)};
EXL({out:w(132)-.1,od:.15});
ADD(t=>Z(t,RANGE()+TRAIL(QP,Math.max(.001,n(t)))+GRD()),-1,'none',{live:1,out:u-.06,od:.15});
ADD(t=>Z(t,HK(QP,Math.max(.1,n(t)-.36),.46,t,MV(t,LG),{mood:t>w(129)?'think':'smile'})),-1,'none',{live:1,out:u-.06,od:.15});steps(LG[0][0],LG[0][1]);steps(LG[1][0],LG[2][1]);
ADD(t=>Z(t,FLAG(QP[1][0],QP[1][1],br(t,w(129),.4,.12),'130')),w(124),'pop',{live:1,c:QP[1],d:.26,out:u-.06,od:.15});s_(w(124),'thock',.9);
ADD(t=>Z(t,FLAG(QP[3][0],QP[3][1],br(t,w(132),.4,.12),'125')),w(128),'pop',{live:1,c:QP[3],d:.26,out:u-.06,od:.15});s_(w(128),'thock',.9);
ADD(PLATE(470,1420,'HIGHER HIGH','HH',K.white),w(129),'rise',{c:[470,1420],d:.24,out:cm-.08,od:.12});ADD(PLATE(470,1555,'LOWER HIGH','LH',K.white),w(132),'rise',{c:[470,1555],d:.24,out:cm-.08,od:.12});s_(w(129),'pop_ui',.8);s_(w(132),'pop_ui',.8);
ADD(t=>{const k0=Math.floor(clamp((t-li)/.45)*8),on=k0>0;return Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1384,on?G.slice(0,k0).join('')+(k0<8||Math.floor(t*4)%2?'|':''):'Comment…',46,on?K.ink:K.grey,'start')+Rr(690,1338,130,64,32,K.green,6)+TX(755,1382,'POST',32,'#fff')},cm,'rise',{live:1,c:[470,1370]});for(let i=0;i<7;i++)s_(li+i*.065,'tick',.6);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),cm+.15,'rise',{c:[300,1545]});
const WV=[[-214,60],[-140,-118],[-56,122],[36,-118],[118,122],[196,-60]].map(([x,y])=>[470+x,1020+y]);
ADD(CARDP(100,600,740,620,TX(470,690,'उद्या · DAY 07',46,K.gt)+TX(470,800,'फरशी आणि छत',84)+ROOM(470,1020,1).replace(/<path d="M-214[^>]*>/,''))+TAPE(470,600,-3),u-.06,'drop',{c:[470,900]});s_(u-.06,'paper_rustle',.8);
ADD(t=>P(pts(CUT(WV,5*clamp((t-u-.2)/1.1))),'none',14),u+.2,'none',{live:1});[1,2,3,4].forEach(i=>s_(u+.2+i*.22,'tick',.6));
ADD(t=>{const on=t>f+.1;return GG(315,1662,br(t,f+.1,.25),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},cm+.25,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(w(125)-.02,[[['आधीचं',T+.02],['टोक',w(122)]],[['130',w(124),'k']]]);
HEAD(w(129)-.02,[[['नवं',w(125)],['टोक',w(126)]],[['125',w(128),'k']]]);
HEAD(cm-.02,[[['HIGHER',w(129)],['HIGH,',w(130)]],[['की',w(131)],['LOWER',w(132),'k'],['HIGH?',w(133),'k']]],250,86);
HEAD(u-.02,[[['COMMENT',cm],['मध्ये',cm+.15]],[['लिहा',li,'k']]]);
HEAD(0,[[['उद्यासाठी',w(137)]],[['FOLLOW',f,'gk'],['करा',w(139)]]]);}
// ---- 14. end card: three trends, worth saving
T=57.2;PAGE(T,'up');{const T0=T;
[[UPL,K.green,'UPTREND','HH + HL'],[DNL,K.red,'DOWNTREND','LH + LL'],[SDL,K.gold,'SIDEWAYS','एकाच पट्ट्यात']].forEach(([p,c,a,b],i)=>{const y=500+i*278,t0=T0+.42+i*.2;
 ADD(t=>{const q=CUT(p,(p.length-1)*pr(t,t0+.15,.7,'inout'));const X=p.map(z=>z[0]),Y=p.map(z=>z[1]),x0=X[0],x1=X[X.length-1],m=Math.min(...Y),M=Math.max(...Y),g=q.map(z=>[134+(z[0]-x0)/(x1-x0)*311,y+34+(z[1]-m)/(M-m)*176]);
  return GG(470,y+122,br(t,T0+2+i*.55,.5,.045),GG(-470,-y-122,1,CARDP(100,y,740,244,GLOW(pts(g),c,22,.6)+P(pts(g),'none',8)+TX(496,y+112,a,46,K.ink,'start')+TX(496,y+168,b,40,K.gt,'start'))))},t0,'rise',{live:1,c:[470,y+122],d:.32});s_(t0,'thock',.7);s_(T0+2+i*.55,'tick',.5)});
ADD(TX(470,1405,'@mr.sachinx191',56),T0+1.25,'rise',{c:[470,1395]});ADD(TX(470,1470,'COMMENT: HH की LH?',46,K.gt)+TX(470,1535,'उद्या: फरशी आणि छत',46),T0+1.4,'rise',{c:[470,1500]});
ADD(TX(470,1595,'हा सल्ला नाही, फक्त माहिती',38)+TX(470,1645,'Source: NSE Technical Analysis Module',28,K.grey),T0+1.6,'fade');
HEAD(0,[[['TREND',T0+.2]],[['कसा',T0+.3,'k'],['ओळखायचा?',T0+.3,'k']]],236,84);}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
}
