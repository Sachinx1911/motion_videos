const CURSOR='';
// ep07 "फरशी आणि छत" (@mr.sachinx191). Look: Paper Market. Page engine copied from ep06; art = paper.js.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
const w=i=>+(WT[i]-.12).toFixed(2);   // start of script word i minus 0.12 s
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 07/20',34),-1,'none');return PG}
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
const GO=(t,L)=>L.reduce((n,[a,b])=>n+E.inout(clamp((t-a)/(b-a))),0),MV=(t,L)=>L.some(([a,b])=>t>a&&t<b);  // legs walked at time t
const EXL=(o={})=>ADD(TX(470,1625,'उदाहरण',36,K.grey),-1,'none',o);
// lines of this reel (same as sb/frames.js)
const ZZ=[[110,820],[215,1300],[340,800],[455,1300],[580,770],[695,1300],[805,900]];
const ZY=1130,ZP=[[110,820],[235,ZY-36],[350,800],[470,ZY+38],[590,790],[715,ZY+4],[815,860]];
const HK=(p,n,s,t,mv,o={})=>{const e=ENDP(p,n);return HIKER(e[0]-4,e[1]+4,s,{walk:mv?t*11+.01:0,...o})};   // trekker on a trail
const PLS=(p,n,o={})=>PL(p,Math.max(.001,n),o);
const EXS=()=>ADD(TX(420,164,'उदाहरण',34,K.grey),-1,'none');
const RNGR=(x,y,rx,ry,q,w=13)=>q<=0?'':`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${K.red}" stroke-width="${w}" stroke-linecap="round" pathLength="100" stroke-dasharray="${95*q} 100" transform="rotate(-8 ${x} ${y})"/>`;

function buildScenes(){
const END=68.2;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
const br=(t,a,d=.3,k=.07)=>1+k*Math.sin(Math.PI*clamp((t-a)/d));   // one small swell on a word
const hop=(t,a,b)=>t<a||t>b?0:Math.abs(Math.sin((t-a)*7))*16;            // people hop a little while they arrive
const DT=(x,y,t0,r=17,o={})=>{ADD(C(x,y,r,K.red,6),t0,'pop',{c:[x,y],d:.2,...o})};
const RX0=RX[0]-28,RX1=RX[1]+28;
// ---- 1. भाव तीनदा पडला ... योगायोग? कदाचित नाही (0 - 5.5)
PAGE(0);{const LOW=[ZZ[1],ZZ[3],ZZ[5]],g=w(9),h=w(10),e=w(2)+.42,n=t=>t<e?lerp(.35,5,clamp(t/e)):5+E.out(clamp((t-w(7))/(w(8)+.3-w(7)))),tn=k=>e*(k-.35)/4.65;
EXS();
ADD(LV(1300,90,850),w(5),'fade',{d:.2});s_(w(5),'marker',.5);
ADD(t=>`<g opacity="${1-.68*pr(t,g,.25)*(1-pr(t,h-.1,.25))}">`+PLS(ZZ,n(t)+(t>w(8)+.3?.035*Math.sin((t-w(8))*4):0))+'</g>',-1,'none',{live:1});
LOW.forEach(([x,y],i)=>{const a=Math.max(.05,tn(i*2+1));ADD(QN(x,y+110,i+1,.85),a,'pop',{c:[x,y+110],d:.2,out:w(6)+.1,od:.2});s_(a,'bounce',.8);
 DT(x,y,w(3)+i*.16);s_(w(3)+i*.16,'tick',.6);
 ADD(t=>ARP(x,y+190,x,y+54-10*Math.abs(Math.sin((t-w(7))*5)),K.green,22,pr(t,w(7)+i*.08,.3)),w(7),'none',{live:1,out:g-.05,od:.2})});s_(w(7),'swish',.6);
ADD(t=>GG(420,1640,1.25,BOY(0,0,1,{mood:'think',r:mix(IR,[[84,-220],[34,-296]],pr(t,g+.05,.3,'back')),blink:bl(t,4.45)})),g,'rise',{live:1,c:[420,1500],d:.3,out:h-.08,od:.16});
ADD(TX(720,1130,'?',360,K.red),g+.12,'stamp',{c:[720,1010],d:.22,out:h-.08,od:.16});s_(g+.12,'pop_ui',.9);
ADD(t=>{const q=pr(t,w(10)+.05,.55,'inout');return q<=0?'':`<rect x="120" y="1235" width="700" height="130" rx="65" fill="none" stroke="${K.red}" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="${96*q} 100"/>`},h,'none',{live:1});s_(h+.05,'marker',.8);
HEAD(w(3)-.02,[[['भाव',-1]],[['तीनदा',w(1),'rk'],['पडला',w(2),'rk']]]);
HEAD(w(7)-.02,[[['तिन्ही',w(3)],['वेळा',w(4)]],[['एकाच',w(5),'k'],['जागेवरून',w(6),'k']]]);
HEAD(g-.02,[[['परत',w(7)]],[['फिरला',w(8),'gk']]]);
HEAD(h-.02,[[['योगायोग?',g,'k']]]);
HEAD(0,[[['कदाचित',h]],[['नाही',w(11),'k']]]);}
// ---- 2. मार्केटला आठवण असते (5.5 - 6.8)
{const T=w(12);PAGE(T);const M7=[[250,720],[320,880],[395,730],[470,880],[545,720],[620,880],[690,740]],a=w(13);
ADD(GRD(1600)+EXCH(470,1596,1.05,'MARKET'),-1,'none');
ADD(t=>{const q=pr(t,a,.55,'inout');return THINK(470,800,560,300,P(pts(CUT(M7,Math.max(.01,6*q))),'none',11)+[1,3,5].map(i=>6*q>=i?C(M7[i][0],M7[i][1],13*br(t,w(14),.35,.5),K.red,6):'').join(''),330,1130)},a-.12,'pop',{live:1,c:[340,1060],d:.3});s_(a-.1,'pop_bubbles',.7);s_(a+.1,'pencil',.6);
HEAD(0,[[['MARKET ला',T+.02]],[['आठवण',a,'k'],['असते',w(14),'k']]]);}
// ---- 3. शंभरपर्यंत पडला, वर गेला (6.8 - 9.9)
{const T=w(15);PAGE(T);const n=t=>.12+.88*E.in(clamp((t-T-.25)/(w(18)+.18-T-.25)))+E.out(clamp((t-w(18)-.3)/(w(21)+.3-w(18)-.3)));
EXS();ADD(LV(Y1,100,840),w(17)-.05,'fade',{d:.2});
ADD(t=>GG(170,Y1+60,br(t,w(18),.35,.14),LTAG(0,0,'100')),w(17),'pop',{live:1,c:[170,Y1+60],d:.22});s_(w(17),'thock',.7);
ADD(t=>PLS(PP,n(t)),T+.1,'none',{live:1});s_(w(18)+.16,'bounce',1);DT(290,Y1-6,w(18)+.18);
ADD(t=>ARP(560,1180,560,860-8*Math.sin((t-w(20))*6),K.green,26,pr(t,w(20),.35)),w(20),'none',{live:1});s_(w(20),'swish',.6);
HEAD(w(19)-.02,[[['समजा,',T+.02],['शेअर',w(16)]],[['100',w(17),'k'],['पर्यंत',w(17)+.3],['पडला',w(18)]]],250,84);
HEAD(0,[[['आणि',w(19)]],[['वर',w(20),'gk'],['गेला',w(21),'gk']]]);}
// ---- 4. ही price अनेकांना आठवते (9.7 - 11.4)
{const T=w(22);PAGE(T);const X=[[180,1150],[370,960],[570,1150],[760,960]],M4=[(o)=>BOY(180,1650,.62,o),(o)=>INV(370,1650,.62,o),(o)=>BRK(570,1650,.62,o),(o)=>SELLER(760,1650,.62,{shirt:'#9fb6cc',...o})];
ADD(GRD(1650,90,850),-1,'none');
M4.forEach((f,i)=>ADD(t=>f({mood:t>w(24)?'think':'smile',blink:bl(t,10.6+i*.13)}),T+.08+i*.07,'rise',{live:1,d:.3}));
X.forEach(([x,y],i)=>{const a=w(24)+i*.1;ADD(t=>THINK(x,y+5*Math.sin(t*3+i),150,86,GG(x,y+5*Math.sin(t*3+i),br(t,w(25)+i*.06,.4,.2),TX(0,20,'100',56,K.green)),x,1440),a,'pop',{live:1,c:[x,y+120],d:.26});s_(a,'pop_ui',.55)});
HEAD(0,[[['ही',T+.02],['PRICE',w(23)]],[['अनेकांना',w(24),'k'],['आठवते',w(25),'k']]],250,86);}
// ---- 5. the room is built: buyers, SUPPORT, sellers, RESISTANCE (11.4 - 21.6)
{const T=w(26);PAGE(T);const s1=w(35),f1=w(37),r1=w(47),st=4.8,
n=t=>2+.86*E.inout(clamp((t-T-.15)/(w(29)-T-.15)))+.04*Math.sin(clamp((t-w(29))/(s1-w(29)))*Math.PI*3)*(t<s1?1:0)+.14*pr(t,s1-.05,.16,'in')+pr(t,w(38)-.02,w(40)+.42-w(38),'out')+.55*pr(t,w(41),.3,'in')+.25*pr(t,w(42),w(46)-w(42),'inout')+.2*pr(t,w(48),.7,'inout');
EXS();
ADD(t=>{const q=pr(t,w(36)-.05,.55,'inout');if(q<=0)return '';const y=lerp(Y1,Y2,q);return INSIDE(y,Y1)+WALLS(lerp(Y1,Y2-92*pr(t,r1-.1,.2),q),Y1+92)},w(36)-.05,'none',{live:1});s_(w(36)-.05,'swish',.5);
ADD(LV(Y1,100,840),-1,'none',{out:s1-.05,od:.15});ADD(LTAG(170,Y1-70,'100'),-1,'none',{out:s1-.05,od:.15});
ADD(LV(Y2,135,805),w(39),'fade',{d:.2,out:r1-.1,od:.15});ADD(LTAG(230,Y2+62,'120'),w(40)-.05,'pop',{c:[230,Y2+62],d:.22,out:r1-.1,od:.15});s_(w(40)-.05,'thock',.6);
ADD(t=>GRD(1655,100,850),w(31)-.1,'fade',{d:.2});
[200,380,560,740].forEach((x,i)=>{const a=w(31)+i*.16;ADD(t=>BUYR(x,1655-hop(t,a,a+.45),.46,i,{l:mix(IL,UPH.l,pr(t,w(33)+i*.05,.3,'back')),r:mix(IR,UPH.r,pr(t,w(33)+i*.05,.3,'back')),blink:bl(t,15.2+i*.2,17.4+i*.15,19.6+i*.2)}),a,'rise',{live:1,d:.26});s_(a,'step',.7)});
ADD(t=>{const q=pr(t,w(34)-.02,s1-w(34)+.04,'out'),y=Y1+7*Math.sin(Math.PI*clamp((t-n0)/.22))*(t<n0+.22?1:0);return `<g transform="translate(${-1000*(1-q)} 0)">`+GG(470,y+46,br(t,f1,.35,.04),SLAB(RX0-470,RX1-470,-46,{f:SUPC,t:'SUPPORT'}))+'</g>'},w(34)-.02,'none',{live:1});const n0=s1+.1;s_(s1,'stamp',.8);s_(f1,'thock',.7);
s_(s1+.1,'bounce',.9);
[220,390,560,730].forEach((x,i)=>{const a=w(43)+i*.14;ADD(t=>SELR(x,lerp(Y2-8,Y2-92,pr(t,w(46)-.02,.25,'out'))-hop(t,a,a+.4)-3*Math.max(0,Math.sin((t-r1)*6+i))*(t>r1+.2?1:0),.4,i,{l:mix(IL,DNH.l,pr(t,w(45)+i*.05,.25,'back')),r:mix(IR,DNH.r,pr(t,w(45)+i*.05,.25,'back')),blink:bl(t,19.1+i*.17,20.7+i*.15)}),a,'drop',{live:1,d:.24});s_(a,'step',.7)});
ADD(t=>{const q=pr(t,w(46)-.02,r1-w(46)+.04,'out');return `<g transform="translate(${1000*(1-q)} 0)">`+GG(470,Y2-46,br(t,w(49),.35,.04),SLAB(RX0-470,RX1-470,-46,{f:RESC,t:'RESISTANCE'}))+'</g>'},w(46)-.02,'none',{live:1});s_(r1,'stamp',.8);s_(w(49),'thock',.7);
ADD(t=>RNG(290,Y1-6,46,K.red,pr(t,w(28),.35,'inout')),w(28),'none',{live:1,out:w(31),od:.2});ADD(C(290,Y1-6,17,K.red,6),-1,'none',{out:s1-.05,od:.15});s_(w(28),'marker',.6);
ADD(t=>PLS(PP,n(t)),-1,'none',{live:1});
s_(w(40)+.4,'thock',.8);
ADD(t=>ARP(600,900,600,1130,K.red,24,pr(t,w(41),.3)),w(41),'none',{live:1,out:w(43),od:.2});s_(w(41),'slash',.5);
HEAD(w(30)-.02,[[['भाव',T+.02],['परत',w(27)]],[['100',w(28),'k'],['जवळ',w(28)+.25,'k'],['आला',w(29)]]]);
HEAD(w(34)-.02,[[['BUYERS',w(31),'gk']],[['वाढू',w(32)],['शकतात',w(33)]]]);
HEAD(w(38)-.02,[[['हा',w(34)],['SUPPORT',s1,'gk']],[['जणू',w(36)],['फरशी',f1]]]);
HEAD(w(42)-.02,[[['वर',w(38)],['120',w(39),'k'],['जवळ',w(40),'k']],[['उलट',w(41)]]],236,86);
HEAD(w(46)-.02,[[['SELLERS',w(43),'rk']],[['वाढू',w(44)],['शकतात',w(45)]]],224,84);
HEAD(0,[[['हा',w(46)],['RESISTANCE',r1,'rk']],[['जणू',w(48)],['छत',w(49)]]],218,80);}
// ---- 6. line नाही, zone (21.6 - 28.0)
{const T=w(50);PAGE(T,'up');const z=w(65),q0=w(55),n=t=>.93*E.inout(clamp((t-T-.25)/(w(53)+.2-T-.25)))+.015*Math.sin((t-w(53))*5)*(t>w(53)+.2&&t<w(56)?1:0)+.07*pr(t,w(56),.2)+2*E.inout(clamp((t-w(57)-.25)/(w(60)+.05-w(57)-.25)))+3*E.inout(clamp((t-w(60)-.35)/(w(63)-w(60)-.35)))+(t>w(63)?.03*Math.sin((t-w(63))*4):0);
EXS();
ADD(t=>{const h=78*pr(t,z,.38,'back');return `<rect x="90" y="${ZY-h}" width="760" height="${Math.max(0,2*h)}" rx="16" fill="${SUPC}" opacity=".8"/>`+L(90,ZY-h,850,ZY-h,6,K.ink,'stroke-dasharray="18 14"')+L(90,ZY+h,850,ZY+h,6,K.ink,'stroke-dasharray="18 14"')},z,'none',{live:1});s_(z,'swish',.9);s_(z+.1,'chime_up',.4);
ADD(L(90,ZY,850,ZY,6),T+.05,'draw',{d:.4,out:z,od:.15});ADD(t=>GG(150,ZY+62,br(t,w(53),.4,.18),LTAG(0,0,'100')),w(53)-.1,'pop',{live:1,c:[150,ZY+62],d:.22,out:w(56)-.05,od:.15});s_(w(53)-.1,'thock',.7);
ADD(t=>PLS(ZP,n(t)),T+.1,'none',{live:1});
ADD(t=>BOY(640,1650,.8,{mood:'think',r:mix(IR,[[84,-220],[34,-296]],pr(t,w(52),.3,'back')),blink:bl(t,23.1)}),w(51),'rise',{live:1,c:[640,1500],d:.3,out:q0,od:.2});
ADD(TX(780,1480,'?',170,K.red),w(54),'stamp',{c:[780,1420],d:.2,out:q0,od:.15});s_(w(54),'pop_ui',.8);
DT(...ZP[1],w(56)+.15,15);DT(...ZP[3],w(60)+.05,15);DT(...ZP[5],w(61)+.12,15);s_(w(56)+.15,'bounce',.7);s_(w(60)+.05,'bounce',.7);
ADD(t=>ARP(235,ZY+140,235,ZY+2,K.green,16,pr(t,w(57),.3)),w(57),'none',{live:1,out:w(62),od:.2});ADD(t=>ARP(470,ZY+200,470,ZY+78,K.red,16,pr(t,w(60),.3)),w(60),'none',{live:1,out:w(62),od:.2});s_(w(57),'swish',.4);s_(w(60),'swish',.4);
{const X=470,Y=ZY,r=120,a=w(64),o={d:.18,out:z,od:.15};ADD(`<path d="M${X-r} ${Y-r} Q${X} ${Y+8} ${X+r} ${Y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,a,'draw',o);ADD(`<path d="M${X+r} ${Y-r} Q${X-6} ${Y} ${X-r} ${Y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round"/>`,a+.13,'draw',o);s_(a,'slash',.8);s_(a+.1,'sub',.6)}
ADD(PLATE(470,1390,'SUPPORT ZONE','',SUPC),w(66),'stamp',{c:[470,1390],d:.24});s_(w(66)+.03,'stamp',.6);
HEAD(q0-.02,[[['भाव',T+.02],['बरोबर',w(52)]],[['100',w(53),'k'],['लाच',w(53)+.35,'k'],['थांबतो?',w(54)]]],250,84);
HEAD(w(61)-.02,[[['नाही.',q0]],[['थोडा',w(56),'k'],['वर,',w(57),'k'],['थोडा',w(59),'k'],['खाली',w(60),'k']]],250,84);
HEAD(z-.02,[[['म्हणून',w(61)],['ही',w(62)]],[['LINE',w(63),'rk'],['नाही',w(64),'rk']]]);
HEAD(0,[[['ZONE',z,'gk']],[['आहे',w(66)]]]);}
// ---- 7. higher low, trendline, चढता support (28.0 - 33.3)
{const T=w(67);PAGE(T);const a=T+.2,e=w(69)+.15,n=t=>5*E.inout(clamp((t-a)/(e-a))),m=w(76),p0=w(72),p1=w(75)+.35,B7=[[130,1180],[215,1378],[350,1040],[452,1222],[600,850],[690,1068],[790,720]],b0=w(77),b1=w(78)+.42;
EXS();ADD(RANGE()+GRD(1560),-1,'none',{out:m,od:.25});
ADD(t=>TRAIL(HLP,Math.max(.001,n(t)),{col:0}),a,'none',{live:1,out:m,od:.25});s_(a,'pencil',.6);
ADD(t=>HK(HLP,Math.max(.1,n(t)-.35-.8*pr(t,w(70),.5,'inout')),.46,t,t<e||(t>w(70)&&t<w(70)+.5),{blink:bl(t,29.3)}),a,'fade',{live:1,d:.2,out:w(72)-.1,od:.2});
[[2,w(68)+.12],[4,w(69)+.12]].forEach(([i,t0])=>CA7(HLP[i],t0));function CA7(p,t0){ADD(t=>GG(p[0],p[1],br(t,w(70),.35,.12),CAMP(0,0,1,'HL')),t0,'pop',{live:1,c:[p[0],p[1]+60],d:.24,out:p0-.05,od:.2});s_(t0,'pop_ui',.6)}
[0,2,4].forEach((i,k)=>{DT(...HLP[i],w(71)+k*.13,17,{out:m+.1,od:.2});s_(w(71)+k*.13,'tick',.7)});
ADD(t=>{const q=pr(t,p0,p1-p0,'inout'),x=lerp(90,740,q);return L(90,TLY(90),x,TLY(x),lerp(12,18,pr(t,w(75),.3)),K.green)+(t<p1+.1?PENC(x,TLY(x)-4,.62,-34):'')},p0,'none',{live:1,out:b0+.25,od:.15});s_(p0,'pencil',.8);s_(p0+.6,'pencil',.7);s_(w(75)+.1,'chime_up',.35);
ADD(t=>{const q=pr(t,m+.05,b0+.3-m,'inout');return `<g transform="rotate(-33.1 470 1250)">`+SLAB(60,lerp(90,880,q),1250,{f:SUPC,h:88})+(t>w(78)-.05?TX(470,1316,'SUPPORT',62*br(t,w(78),.3,.12),K.ink,'middle','letter-spacing="3"'):'')+'</g>'},m+.05,'none',{live:1});s_(m+.05,'swish',.7);s_(w(78),'stamp',.6);
ADD(t=>PLS(B7,6*clamp((t-b0+.1)/(b1-b0+.1))),b0-.1,'none',{live:1});[1,3,5].forEach(i=>s_(b0-.1+(b1-b0+.1)*i/6,'bounce',.7));
HEAD(w(71)-.02,[[['कालचे',T+.02]],[['HIGHER',w(68),'k'],['LOW',w(69),'k'],['आठवतात?',w(70)]]],250,72);
HEAD(m-.02,[[['ते',w(71)],['जोडले,',w(72)],['की',w(73)]],[['TRENDLINE',w(75),'k']]]);
HEAD(0,[[['म्हणजे,',m],['चढता',w(77)]],[['SUPPORT',w(78),'gk']]]);}
// ---- 8. hero: through the roof, and the roof becomes a floor (33.3 - 38.4)
{const T=w(79);PAGE(T,'up');const M=1010,HO=[560,700],hit=w(81)+.12,mend=w(85),gr=w(87),ld=w(88)+.05,UPP=[[170,1240],[270,1470],[390,1132],[500,1470],[632,M+92],[700,650],[752,M-32]],
n=t=>.05+2.95*E.inout(clamp((t-T-.1)/(w(80)+.42-T-.1)))+E.in(clamp((t-w(80)-.42)/(hit-w(80)-.42)))+E.out(clamp((t-hit)/(w(83)+.25-hit)))+E.in(clamp((t-w(85))/(ld-w(85))));
EXS();
ADD(`<rect x="${RX[0]}" y="${M+92}" width="680" height="398" fill="#fbf3df"/><rect x="${RX[0]}" y="560" width="680" height="${M-560}" fill="#e6eee4"/>`+Rr(RX0,560,28,1000,4,'#e9bd82',7)+Rr(RX[1],560,28,1000,4,'#e9bd82',7)+WINDOW(250,700,.72)+SLAB(RX0,RX1,1500,{h:60}),-1,'none');
ADD(t=>{const br1=t>=hit,g=pr(t,gr,.42,'inout'),fl=pr(t,w(88)-.12,.24,'inout'),ty=Math.abs(Math.cos(fl*Math.PI)),y=M+(t<hit?0:8*Math.sin((t-hit)*22)*Math.exp(-(t-hit)*6))+(t>ld?7*Math.sin((t-ld)*20)*Math.exp(-(t-ld)*7):0);
 return SLAB(RX0,RX1,y,{f:hx(RESC,SUPC,g),hole:br1?HO:null})+`<g transform="translate(322 ${y+46}) scale(${br(t,w(80),.35,.08)} ${Math.max(.02,ty)*br(t,w(80),.35,.08)})">`+TX(0,18,fl<.5?'RESISTANCE':'SUPPORT',50,K.ink,'middle','letter-spacing="3"')+'</g>'},-1,'none',{live:1});
[0,1].forEach(i=>{const a=mend+.12+i*.3;ADD(`<g transform="rotate(${i?4:-3} 630 ${M+46})">`+Rr(HO[0]-46,M+6+i*44,HO[1]-HO[0]+92,38,5,K.gold,6)+C(HO[0]-26,M+25+i*44,5,K.ink,1)+C(HO[1]+26,M+25+i*44,5,K.ink,1)+'</g>',a,'stamp',{c:[630,M+46],d:.2});s_(a+.1,'thock',.9)});
[[-150,-330,1.1,20],[130,-300,1,-35],[-60,-420,.7,60],[70,-250,.8,10],[-110,-180,.9,80]].forEach(([vx,vy,s,r])=>ADD(t=>{const u=t-hit;return SHARD(632+vx*u*1.5,M+30+vy*u*2+520*u*u,s,r+u*240)},hit,'none',{live:1,out:hit+.75,od:.25}));
s_(hit,'crack',1);s_(hit,'impact_bass',.55);s_(hit+.05,'swish',.7);
ADD(t=>{const v=n(t);if(t<ld)return PLS(UPP,v);const u=t-ld,b=Math.abs(Math.sin(u*5.2))*120*Math.exp(-u*.9);return P(pts(UPP),'none',12)+BALL(752,M-32-b,30)},T+.1,'none',{live:1});s_(ld,'bounce',1);s_(ld+.6,'bounce',.6);
ADD(t=>GG(400,M,.6,BOY(0,0,1,{r:mix(IR,[[84,-240],[124,-300+18*Math.sin(t*9)]],pr(t,w(89)+.1,.3,'back')),blink:bl(t,38.1)})),w(89)-.08,'drop',{live:1,c:[400,M],d:.28});s_(w(89)+.1,'step',.9);
s_(gr,'chime_up',.5);s_(w(88),'stamp',.6);
HEAD(w(85)-.02,[[['RESISTANCE',w(80)],['तोडून',w(81)]],[['वर',w(82),'k'],['गेला,',w(83),'k'],['तर?',w(84),'k']]],250,84);
HEAD(gr-.02,[[['जुना',w(85)]],[['RESISTANCE',w(86),'rk']]]);
HEAD(0,[[['नवा',gr],['SUPPORT',w(88),'gk']],[['बनू',w(89)],['शकतो',w(90)]]]);}
// ---- 9. role reversal (38.4 - 40.3)
{const T=w(91);PAGE(T);const a=w(93),sw=t=>E.inout(clamp((t-a)/(w(94)+.35-a)));
ADD(t=>{const q=sw(t),y1=lerp(760,1330,q),y2=lerp(1330,760,q),s=1-.1*Math.sin(q*Math.PI);
 return (t<a+.18?`<g opacity="${1-pr(t,a,.18)}">`+ARP(300,950,300,1280,K.gold,34,pr(t,w(92),.35))+ARP(640,1280,640,950,K.gold,34,pr(t,w(92)+.1,.35))+'</g>':'')+GG(470,y2+70,s,SLAB(-350,350,-70,{f:SUPC,t:'SUPPORT',h:140,ts:84}))+GG(470,y1+70,2-s,SLAB(-350,350,-70,{f:RESC,t:'RESISTANCE',h:140,ts:84}))+(q>0&&q<1?'':BALL(470,1115+10*Math.sin(t*7),66))},T+.02,'none',{live:1});s_(w(92),'swish',.6);s_(a,'page',.9);s_(w(94)+.33,'stamp',.9);
ADD(t=>RNGR(470,1115,130,130,pr(t,w(94)+.3,.4,'inout')),w(94)+.3,'none',{live:1});
HEAD(0,[[['याला',T+.02],['म्हणतात',w(92)]],[['ROLE',a,'k'],['REVERSAL',w(94),'k']]],250,86);}
// ---- 10. support कायम टिकतो? नाही (40.3 - 44.0)
{const T=w(95);PAGE(T);const S0=1130,bk=w(101),no=w(99),BP=[[150,760],[290,S0-34],[420,800],[475,S0-34],[520,1560]],
n=t=>.1+2.9*clamp((t-T-.1)/(no-T-.1));
EXS();ADD(GRD(1480,100,850),-1,'none',{out:bk+.1,od:.25});
[[260,0],[680,1]].forEach(([x,i])=>ADD(t=>{const q=pr(t,bk,.45,'in'),d=i?1:-1;return BUYR(x+d*q*(i?70:420),1480-hop(t,bk,bk+.4),.6,i,{mood:t>w(97)?'think':'smile',walk:t>bk?t*16:0,blink:bl(t,41.6+i*.2)})},-1,'none',{live:1,out:bk+.3,od:.12}));
ADD(t=>{const u=Math.max(0,t-bk),f=520*u*u,sh=t>w(97)&&t<bk?2.5*Math.sin(t*46):0;if(u<=0)return GG(470+sh,S0+46,br(t,w(96),.35,.05),SLAB(-368,368,-46,{f:SUPC,t:'SUPPORT'}));
 return `<g transform="translate(${-16*Math.min(1,u*3)} ${Math.min(90,f)}) rotate(${-9*Math.min(1,u*3)} 102 ${S0})">`+HALF(0)+'</g>'+`<g transform="translate(${12*Math.min(1,u*3)} ${Math.min(90,f)}) rotate(${9*Math.min(1,u*3)} 838 ${S0})">`+HALF(1)+'</g>'},-1,'none',{live:1});
const HALF=i=>{const d=i?`M560 ${S0} L838 ${S0} V${S0+92} H576 L548 ${S0+55} L580 ${S0+30}Z`:`M102 ${S0} L430 ${S0} L410 ${S0+28} L442 ${S0+57} L418 ${S0+92} H102Z`;return P(d,SUPC,8)+`<path d="${d}" fill="url(#hat)" opacity=".26"/>`+TX(i?700:270,S0+68,i?'ORT':'SUPP',62,K.ink,'middle','letter-spacing="3"')};
[[250,1,0,w(97)],[700,1.1,8,w(98)],[520,.9,-6,w(98)+.25],[380,.8,5,no+.05]].forEach(([x,s,r,a])=>{ADD(CRACK(x,S0,s,r),a,'draw',{d:.22,out:bk-.02,od:.02});s_(a,'crack',.45)});
[[-90,-160,1.2,20],[110,-190,1,-30],[-20,-260,.7,50],[60,-90,.9,75]].forEach(([vx,vy,s,r])=>ADD(t=>{const u=t-bk;return SHARD(490+vx*u*1.6,S0+40+vy*u*2+560*u*u,s,r+u*220,SUPC)},bk,'none',{live:1,out:bk+.85,od:.25}));s_(bk,'crack',1);s_(bk,'impact_bass',.5);
ADD(t=>{if(t<no)return PLS(BP,n(t));if(t<bk)return P(pts(BP.slice(0,4)),'none',12)+BALL(475,S0-34-Math.abs(Math.sin((t-no)/(bk-no)*Math.PI))*90);const q=E.in(clamp((t-bk)/.75)),y=lerp(S0-34,1420,q);return P(pts([...BP.slice(0,4),[lerp(475,512,q),y]]),'none',12)+BALL(lerp(475,512,q),y+(t>bk+.75?6*Math.sin(t*6):0))},-1,'none',{live:1});
const tb=k=>T+.1+(no-T-.1)*(k-.1)/2.9;s_(tb(1),'bounce',.8);s_(no,'bounce',.8);
HEAD(no-.02,[[['मग',T+.02],['SUPPORT',w(96)]],[['कायम',w(97),'k'],['टिकतो?',w(98),'k']]]);
HEAD(0,[[['नाही.',no],['तोही',w(100)]],[['तुटू',bk,'rk'],['शकतो',w(102),'rk']]]);}
// ---- 11. आठवण असते, guarantee नसते (44.0 - 46.1)
{const T=w(103);PAGE(T);const R=i=>880+i*270;
ADD(CARDP(100,600,740,640,Rr(290,640,360,92,20,SUPC,6)+TX(470,708,'SUPPORT',62)+L(140,1012,800,1012,5,'#d8d2c4'))+TAPE(470,600,-3),-1,'none');
ADD(TX(150,R(0)+34,'आठवण',92,K.ink,'start')+Rr(690,R(0)-52,104,104,16,'#fff',7),T+.05,'rise',{d:.24});
ADD(t=>GG(742,R(0),1.5*br(t,w(104)+.1,.4,.12),TICK(0,0,1)),w(104),'stamp',{live:1,c:[742,R(0)],d:.22});s_(w(104),'marker',.7);
ADD(TX(150,R(1)+28,'GUARANTEE',74,K.ink,'start')+Rr(690,R(1)-52,104,104,16,'#fff',7),w(105),'rise',{d:.24});s_(w(105),'pop_ui',.6);
XA(w(106),742,R(1),42);
ADD(t=>RNGR(470,R(1),385,112,pr(t,w(106)+.12,.35,'inout')),w(106)+.1,'none',{live:1});
HEAD(0,[[['आठवण',T+.02],['असते',w(104)]],[['GUARANTEE',w(105),'rk'],['नसते',w(106),'rk']]],250,86);}
// ---- 12. disclaimer (calm, no sounds of its own)
{const T=w(107);PAGE(T);ADD(GRD(1520)+Rr(230,900,480,620,8,'#fbf3df',8)+P('M190 900 L470 700 L750 900Z','#e2706b',9)+[[340,1040],[600,1040],[340,1270],[600,1270]].map(([x,y])=>WINDOW(x,y,.8,'#f7d679')).join('')+PINE(130,1516,1.4)+PINE(800,1516,1.2),-1,'none');
ADD(t=>C(740,lerp(690,630,clamp((t-w(107))/2)),56,K.gold,8)+CLOUD(250+40*(t-w(107)),640,1),-1,'none',{live:1});
HEAD(0,[[['हा',T+.02],['सल्ला',w(108)],['नाही',w(109),'rk']],[['फक्त',w(110),'k'],['माहिती',w(111),'k']]]);for(let i=SFX.length;i--;)if(SFX[i].t>T+.1&&SFX[i].type==='marker')SFX.splice(i,1);}
// ---- 13. आता सांगा, quiz, comment (48.0 - 55.1)
{const T=w(112);PAGE(T);const q0=w(114),bk=w(115),cl=w(120),cm=w(128)-.05,li=w(129)-.3,S0=980,G='Support की Resistance?',zq=t=>pr(t,cm,.35,'inout'),Z=(t,h)=>{const q=zq(t);return GG(94*q,170*q,lerp(1,.8,q),h)};
ADD(GRD(1600),-1,'none',{out:q0-.05,od:.15});
ADD(t=>{const q=pr(t,w(113)-.12,.34,'back');return BOY(470,1596,2,{l:mix(IL,[[-110,-240],[-150,-310]],q),r:mix(IR,[[110,-240],[150,-310]],q),blink:bl(t,48.45)})},-1,'none',{live:1,out:q0-.05,od:.15});s_(w(113)-.12,'swish',.6);
ADD(TX(420,164,'उदाहरण',34,K.grey),q0,'fade');
const HF=(i,c)=>{const d=i?`M560 ${S0} L838 ${S0} V${S0+92} H576 L548 ${S0+55} L580 ${S0+30}Z`:`M102 ${S0} L400 ${S0} L380 ${S0+28} L412 ${S0+57} L388 ${S0+92} H102Z`;return P(d,c,8)+`<path d="${d}" fill="url(#hat)" opacity=".26"/>`};
ADD(t=>{const c=hx(SUPC,'#efe6d2',pr(t,cl-.05,.35));return Z(t,t<bk?SLAB(102,838,S0,{f:SUPC,t:'SUPPORT'}):HF(0,c)+HF(1,c)+(t<cl?`<g opacity="${1-pr(t,cl-.15,.15)}">`+TX(250,S0+68,'SUPP',58)+TX(705,S0+68,'ORT',58)+'</g>':''))},q0-.02,'rise',{live:1,d:.24});
ADD(t=>{const p=[[150,780],[250,946],[350,760],[480,946],[520,1330]],v=t<bk?.2+2.75*clamp((t-q0)/(bk-q0)):t<w(116)?2.95+.05*clamp((t-bk)/.2):3+E.in(clamp((t-w(116))/(w(118)-w(116))));return Z(t,PLS(p,v)+(v>=4&&t<cm+.2?BALL(520,1330+7*Math.sin((t-w(118))*5)):''))},q0,'none',{live:1});
[[-90,1160,1.1,20],[100,1210,.9,-30]].forEach(([dx,y,s,r])=>ADD(t=>{const q=E.in(clamp((t-bk)/.45));return Z(t,SHARD(480+dx*q,lerp(S0+40,y,q),s,r*q,'#efe6d2'))},bk,'none',{live:1}));s_(bk,'crack',.9);s_(bk,'impact_bass',.35);s_(w(117),'swish',.6);
ADD(t=>RNG(480,1026,118,K.red,pr(t,cl,.4,'inout')),cl,'none',{live:1,out:w(125)-.05,od:.2});s_(cl,'marker',.8);
ADD(t=>GG(720,1190,br(t,w(124),.35,.12)*(1+.03*Math.sin(t*5)),TX(0,70,'?',210,K.red)),w(122),'stamp',{live:1,c:[720,1190],d:.22,out:cm-.02,od:.12});s_(w(122),'pop_ui',.9);
[['SUPPORT',1460,125],['RESISTANCE',1600,127]].forEach(([tx,y,i])=>{ADD(PLATE(470,y,tx,'',K.white),w(i),'rise',{c:[470,y],d:.24,out:cm-.04,od:.1});s_(w(i),'pop_ui',.8)});
ADD(t=>{const k0=Math.floor(clamp((t-li)/.5)*G.length);return Rr(108,1408,740,104,52,K.ink)+Rr(100,1398,740,104,52,K.white,8)+C(156,1450,28,K.gold,6)+TX(200,1463,k0?G.slice(0,k0)+(k0<G.length?'|':''):'Comment…',37,k0?K.ink:K.grey,'start')+Rr(702,1418,122,64,32,K.green,6)+TX(763,1462,'POST',32,'#fff')},cm+.02,'rise',{live:1,c:[470,1450],d:.2});s_(li,'typing',.6);
HEAD(q0-.02,[[['आता',T+.02]],[['सांगा',w(113),'k']]]);
HEAD(w(119)-.02,[[['SUPPORT',q0],['तुटला',bk]],[['भाव',w(116),'rk'],['खाली',w(117),'rk'],['गेला',w(118),'rk']]],250,86);
HEAD(w(125)-.02,[[['तीच',w(119)],['LEVEL',cl],['आता',w(121)]],[['काय',w(122),'k'],['बनू',w(123),'k'],['शकते?',w(124),'k']]],250,86);
HEAD(w(128)-.02,[[['SUPPORT,',w(125)],['की',w(126)]],[['RESISTANCE?',w(127),'k']]]);
HEAD(0,[[['COMMENT मध्ये',w(128)]],[['लिहा',w(129),'k']]]);}
// ---- 14. शून्यापासून शिकायचंय? (55.1 - 57.1)
{const T=w(130);PAGE(T);const z=w(132),a=w(133),hp=i=>a+i*.22;
ADD(GRD(1600),-1,'none');
ADD(t=>{const s=br(t,z,.4,.1);return GG(260,1360,s,`<ellipse cx="0" cy="0" rx="125" ry="185" fill="none" stroke="${K.ink}" stroke-width="86"/><ellipse cx="0" cy="0" rx="125" ry="185" fill="none" stroke="${K.gold}" stroke-width="66"/>`)},T+.1,'pop',{live:1,c:[260,1500],d:.36});s_(T+.12,'thock',.8);s_(z,'pop_ui',.7);
ADD(t=>[0,1,2,3].map(i=>{const h=(i+1)*110*pr(t,z+.15+i*.12,.34,'back');return h<4?'':Rr(480+i*92,1600-h,92,h,4,['#f7d679','#f0c24f',K.gold,K.gd][i],7)}).join(''),z+.1,'none',{live:1});[0,1,2,3].forEach(i=>s_(z+.2+i*.12,'tick',.7));
ADD(t=>{const k=clamp((t-a)/.88)*4,i=Math.min(3,Math.floor(k)),f=k-Math.floor(k),X=i=>i<0?440:526+i*92,Yy=i=>i<0?1600:1600-(i+1)*110,q=E.inout(f),c=k>=4?3:i-1+q,x=k>=4?X(3):lerp(X(i-1),X(i),q),y=(k>=4?Yy(3):lerp(Yy(i-1),Yy(i),q))-(k>0&&k<4?46*Math.sin(Math.PI*f):0);return BOY(x,y,.62,{r:mix(IR,[[84,-250],[124,-330]],pr(t,a+.75,.3,'back')),blink:bl(t,56.2)})},T+.3,'rise',{live:1,c:[440,1500],d:.28});[0,1,2,3].forEach(i=>s_(hp(i)+.2,'step',.8));
HEAD(0,[[['SHARE',T+.02],['MARKET',w(131)]],[['शून्यापासून',z,'k'],['शिकायचंय?',a]]],250,78);}
// ---- 15. 20 दिवस, आज सातवा (57.1 - 60.1)
{const T=w(134);PAGE(T);const a=w(135),g=w(139),v=w(140);
for(let i=0;i<20;i++){const x=100+(i%5)*150+68,y=600+Math.floor(i/5)*168+74,t0=a+i*.05;ADD(t=>DBOX(i,{f:i<6?hx(K.white,SUPC,pr(t,g+i*.05,.2)):i===6?hx(K.white,K.gold,pr(t,v,.2)):K.white,op:i>6?1-.55*pr(t,v,.3):1}),t0,'pop',{live:1,c:[x,y],d:.2,k:i===6?[[v,.18,{s:1.14}],[v+.2,.25,{s:1.04}]]:null});if(i%2===0)s_(t0,'tick',.5)}
for(let i=0;i<6;i+=2)s_(g+i*.05,'tick',.6);s_(v,'thock',.9);
ADD(t=>RNG(318,842,112+2*Math.sin(t*6),K.red,pr(t,v+.12,.4,'inout')),v+.1,'none',{live:1});s_(v+.12,'marker',.8);
ADD(t=>BOY(lerp(180,470,E.inout(clamp((t-a)/(g-a)))),1640,.68,{walk:t>a&&t<g?t*11:0,r:mix(IR,[[84,-250],[60,-350]],pr(t,v,.3,'back')),blink:bl(t,59.8)}),T+.1,'rise',{live:1,d:.28});ADD(GRD(1640,90,850),-1,'none');
HEAD(g-.02,[[['ही',T+.02],['20',a,'k'],['दिवसांची',w(136),'k']],[['SERIES',w(137)],['आहे',w(138)]]]);
HEAD(0,[[['आज',g]],[['सातवा',v,'k'],['दिवस',w(141),'k']]]);}
// ---- 16. आधीचे सहा भाग (60.1 - 63.1): real covers; static <image> parts, moved by keys only
{const T=w(142);PAGE(T);const o1=w(147);
[2,3,4,5,6,1].forEach(i=>{const [x,y]=COVXY(i),t0=T+.25+(i-1)*.16;ADD(COV(i,x,y,228,[-2,1,-1,2,-1,1][i-1]),t0,'drop',{c:[x,y],d:.26,k:i===1?[[o1,.3,{s:1.12}],[w(149),.18,{s:1.18}],[w(149)+.2,.2,{s:1.12}]]:[[o1,.3,{o:.38}]]});s_(t0+.12,'thock',.6)});
ADD(t=>RNGR(216,780,172,262,pr(t,w(148)-.05,.45,'inout'),14),w(148)-.05,'none',{live:1});s_(w(148)-.05,'marker',.9);
ADD(t=>ARP(410,780,800+10*Math.sin(t*8),780,K.gold,34,pr(t,w(149),.35)),w(149),'none',{live:1});s_(w(149),'swish',.7);
HEAD(o1-.02,[[['आधीचे',T+.02],['6',w(143),'k'],['भाग',w(144),'k']],[['PAGE वर',w(145)],['आहेत',w(146)]]],220,82);
HEAD(0,[[['पहिल्या',o1,'k']],[['दिवसापासून',w(148)],['बघा',w(149)]]],220,82);}
// ---- 17. follow, tomorrow's card (63.1 - 65.1)
{const T=w(150);PAGE(T);const f=w(153);
ADD(CARDP(100,600,740,700,TX(470,690,'उद्या · DAY 08',46,K.gt)+TX(470,800,'फक्त PRICE वाचा',74))+TAPE(470,600,-3),-1,'none');
ADD(t=>{const q=pr(t,w(151)-.05,.8,'inout'),lo=1.15,y=v=>1040+v*lo;return L(470,y(-150),470,y(lerp(-150,170,Math.min(1,q*1.6))),14)+(q>.35?Rr(470-60,y(lerp(170,-120,clamp((q-.35)/.65))),120,Math.max(10,y(lerp(170,-28,clamp((q-.35)/.65)))-y(lerp(170,-120,clamp((q-.35)/.65)))),12,K.green,9):'')},w(151)-.05,'none',{live:1});s_(w(151),'pencil',.6);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),T+.2,'rise',{c:[300,1545]});
ADD(t=>{const on=t>f+.1;return GG(315,1662,br(t,f+.1,.25)*br(t,w(154)+.1,.3,.05),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},T+.3,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(0,[[['पुढच्या',w(151)],['भागासाठी',w(152)]],[['FOLLOW',f,'gk'],['करा',w(154)]]],250,84);}
// ---- 18. end card: one house, all the words in place
{const T=65.15;PAGE(T,'up');EXS();const T0=T,p=[[165,1010],[270,1206],[400,734],[540,1206],[680,734],[765,960]],Z=h=>GG(94,150,.8,h);
ADD(Z(INSIDE(700,1240)+Rr(102,608,28,730,4,'#e9bd82',7)+Rr(810,608,28,730,4,'#e9bd82',7)+SLAB(102,838,608,{f:RESC,t:'RESISTANCE'})+SLAB(102,838,1240,{f:SUPC,t:'SUPPORT'})),-1,'none');
ADD(t=>Z(PLS(p,5*clamp((t-T0-.35)/2.3))),T0+.3,'none',{live:1});[1,2,3,4].forEach(i=>s_(T0+.35+2.3*i/5,'bounce',.45));
ADD(TX(470,1290,'ZONE, line नाही · TRENDLINE · ROLE REVERSAL',33,K.gt),T0+.6,'rise',{c:[470,1290]});
ADD(TX(470,1385,'@mr.sachinx191',56),T0+.8,'rise',{c:[470,1380]});ADD(t=>GG(470,1440,br(t,T0+2,.5,.05),TX(0,15,'COMMENT: Support की Resistance?',42,K.gt)),T0+.95,'rise',{live:1,c:[470,1450]});ADD(TX(470,1520,'उद्या: फक्त Price वाचा',46),T0+1.1,'rise',{c:[470,1510]});
ADD(TX(470,1582,'हा सल्ला नाही, फक्त माहिती',36)+TX(470,1632,'Source: NSE Technical Analysis Module',28,K.grey),T0+1.25,'fade');
HEAD(0,[[['SUPPORT आणि',T0+.15]],[['RESISTANCE',T0+.25,'k']]],226,84);
ADD(TX(470,494,'फरशी आणि छत',38,K.grey),T0+.45,'fade');}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
}
