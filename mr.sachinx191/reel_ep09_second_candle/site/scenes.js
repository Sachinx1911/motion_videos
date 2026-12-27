const CURSOR='';
// ep09 "दुसरी Candle कोणाची?" (@mr.sachinx191). Look: Paper Market, idea = the cover test (one red candle stays, green tracing paper slides over it). Page engine copied from ep08; art = paper.js.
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 09/20',34),-1,'none',{nf:1});return PG}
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
const EXS=(o={})=>ADD(TX(420,164,'उदाहरण',34,K.grey),-1,'none',{nf:1,...o});
const step=(t,a)=>a.reduce((v,[t0,t1,x,e])=>t<t0?v:lerp(v,x,E[e||'inout'](clamp((t-t0)/(t1-t0)))),a[0][2]);   // value through key times [from,to,value,ease]
const one=(d,i,x,w,Y)=>MINI([d[i]],x+i*w,w,Y,8);
const FALLX=150,FALLW=78,RIS=FALL8.map(([o,h,l,c])=>[204-o,204-l,204-h,204-c]);
const SLOTL=(t,x,y,w,h,q='?')=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="12" fill="${K.white}" fill-opacity=".6" stroke="${K.ink}" stroke-width="8" stroke-dasharray="20 16" stroke-dashoffset="${-t*50}"/>`+(q?TX(x,y+h/2+38,q,110,K.red):'');   // empty place for a candle, the dashes walk
const KG=(x,o,v,e={})=>KD(x,o,v,{h:Math.max(o,v)+.9*clamp(Math.abs(v-o)/2),l:Math.min(o,v)-.9*clamp(Math.abs(v-o)/2),...e});       // candle that grows from its open
const PC9=(x,y,k,a,b)=>CARDP(x,y,355,200,PR(x+72,y+102,.58,k)+TX(x+134,y+(b?92:114),a,34,K.ink,'start')+(b?TX(x+134,y+140,b,34,K.ink,'start'):''));
const WAV=(t,y=1430)=>[0,1,2].map(i=>P(`M${150+i*230+16*Math.sin(t*2.2)} ${y} q55 -44 110 0 t110 0`,'none',8)).join('');
const UPA=[[-104,-286],[-128,-372]],TIL=[[-70,-130],[-52,-60]],MR=a=>a.map(([p,q])=>[-p,q]);

function buildScenes(){
const END=73.9;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
const br=(t,a,d=.3,k=.07)=>1+k*Math.sin(Math.PI*clamp((t-a)/d));   // one small swell on a word
const hop=(t,a,b)=>t<a||t>b?0:Math.abs(Math.sin((t-a)*7))*16;
const RL=()=>{ADD(CLN(110)+CLN(100),-1,'none');ADD(LTAG(160,CV(110),'110')+LTAG(160,CV(100),'100'),-1,'none')};       // the two price lines of the red body
const SW=(t,x,y,h,k=1)=>GG(x,y,1,GG(-x,-y,1,h),k*Math.sin(t*2.6));   // very small sway round (x,y)
// ---- 1. लाल candle नंतर, हिरवी आली (0 - 2.2)
PAGE(0);{const g=w(2),X=RX9-60,Y=GX9-20,H0=CV(110),HH=CV(100)-CV(110);
EXS();ADD(GRD(1560),-1,'none');
ADD(t=>SW(t,X,1296,GG(X,1066,br(t,w(1),.35,.05),GG(-X,-1066,1,KD(X,110,100))),.8+4*Math.exp(-t*3)),-1,'none',{live:1});s_(.02,'thock',.9);
ADD(t=>SLOTL(t,Y,H0,170,HH,''),-1,'none',{live:1,out:g+.2,od:.15});ADD(t=>GG(Y,1066,br(t,w(1),.4,.14),TX(0,38,'?',110,K.red)),-1,'none',{live:1,out:g-.02,od:.12});s_(w(1),'tick',.6);
ADD(t=>GG(Y,CV(105),br(t,w(3),.35,.06),GG(-Y,-CV(105),1,KD(Y,102,108,{gl:t>w(3)?1:0})),1.2*Math.sin((t-g)*4)),g,'drop',{live:1,c:[Y,CV(105)],d:.26});s_(g+.16,'thock',1);s_(w(3),'marker',.6);
HEAD(g-.02,[[['लाल',-1],['CANDLE',-1,'rk']],[['नंतर',w(1)]]]);
HEAD(0,[[['हिरवी',g,'gk']],[['आली',w(3)]]]);}
// ---- 2. buyers जिंकले? थांबा (2.2 - 4.1)
{const T=w(4);PAGE(T);const q=w(6),st=w(7);
ADD(GRD(1562,100,850),-1,'none');
[165,330,612,777].forEach((x,i)=>{const a=T+.1+i*.06;ADD(t=>{const u=pr(t,w(5)+i*.05,.25,'back')*(1-pr(t,st+.05,.2));return BUYR(x,1562-(t<st?2:0)*hop(t,a+.2,st),.54,i,{l:mix(IL,UPA,u),r:mix(IR,MR(UPA),u),blink:bl(t,st+.15+i*.03)})},a,'rise',{live:1,d:.24});s_(a+.1,'step',.7)});
ADD(t=>GG(470,890,br(t,q+.25,.4,.08)*(1+.02*Math.sin(t*9)),TX(0,90,'?',300,K.red)),q,'stamp',{live:1,c:[470,890],d:.2,out:st-.02,od:.1});s_(q,'pop_ui',.9);
ADD(t=>STOPS(470,905,1.05,'थांबा'),st-.03,'stamp',{live:1,c:[470,1560],d:.17});s_(st+.05,'stamp',1);
HEAD(st-.02,[[['म्हणजे',T+.02],['BUYERS',w(5),'gk']],[['जिंकले?',q]]]);
HEAD(0,[[['थांबा',st,'rk']]]);}
// ---- 3. एक गोष्ट मोजा: हिरवीनं लाल body किती झाकली? (4.1 - 7.35)
{const T=w(8);PAGE(T);const m=w(11),g=w(12),l=w(13),s=w(15),e=w(16)+.18,sl=t=>pr(t,s,e-s,'inout');
EXS();RL();ADD(t=>GG(RX9,1066,br(t,l,.35,.05),GG(-RX9,-1066,1,KD(RX9,110,100))),-1,'none',{live:1});
const TX9=t=>lerp(605,795,pr(t,g-.1,.3,'inout'));
ADD(t=>{const u=pr(t,w(9)-.05,m+.1-w(9),'inout'),y=CV(110)+(CV(100)-CV(110))*u;return `<clipPath id="tp9"><rect x="0" y="0" width="1080" height="${y}"/></clipPath><g clip-path="url(#tp9)">`+TAPEM(TX9(t),100,110,100.8,lerp(100.8,106.4,sl(t)))+'</g>'+(u<1?C(TX9(t),y,52,'#f7d679',9)+C(TX9(t),y,20,K.white,7):'')},w(9)-.05,'none',{live:1});s_(w(9),'pencil',.9);[0,1,2,3].forEach(i=>s_(w(9)+.1+i*.13,'tick',.6));s_(m+.08,'thock',.8);
ADD(t=>KD(GX9-35,100.8,106.4),g,'rise',{live:1,c:[GX9,1100],d:.26});s_(g+.05,'pop_ui',.8);
ADD(t=>{const q=sl(t);return TRAC(lerp(GX9-35,RX9,q),100.8,106.4)},s-.04,'fade',{live:1,d:.12});s_(s,'slash',.9);s_(e,'thock',.8);
HEAD(g-.02,[[['आधी',T+.02]],[['एक',w(9),'k'],['गोष्ट',w(10),'k'],['मोजा',m,'k']]]);
HEAD(0,[[['लाल',l],['BODY',w(14)]],[['किती',s,'k'],['झाकली?',w(16),'k']]]);}
// ---- 4. समजा, भाव पडतोय (7.35 - 8.64)
const FALLS=(T,a,b,n=FALL8.length,out)=>{for(let i=0;i<n;i++){const t0=a+i*(b-a)/(n-1);ADD(one(FALL8,i,FALLX,FALLW,VD),t0,'drop',{c:[FALLX+i*FALLW,VD(FALL8[i][0])],d:.18,...(out?{out,od:.15}:{})})}px(a,104,b,97,'l7')};
{const T=w(17);PAGE(T);const a=w(18)-.12;
EXS();FALLS(T,a,w(19)+.3);
ADD(t=>ARP(330,1330,560,1470+8*Math.sin(t*8),K.red,26,pr(t,w(19),.35)),w(19),'none',{live:1});
HEAD(0,[[['समजा,',T+.02]],[['भाव',w(18),'rk'],['पडतोय',w(19),'rk']]]);}
// ---- 5. मोठी लाल candle, दिवस sellers चा, दुसरी कोणाची? छोटी हिरवी आतच (8.64 - 15.17): one page, the red candle never leaves
{const T=w(20);PAGE(T);const a=w(21),b=w(22)+.42,d=w(23),se=w(24),q=w(25),c2=w(26),g=w(29),g2=w(30),sl0=w(32)-.05,sl1=w(33)+.2;
const V=t=>step(t,[[0,.01,109.7],[a,b,100]]);
EXS();ADD(CLN(110),-1,'none');ADD(LTAG(160,CV(110),'110'),-1,'none');ADD(CLN(100),b-.05,'fade',{d:.15});ADD(LTAG(160,CV(100),'100'),b-.05,'pop',{c:[160,CV(100)],d:.2});
ADD(t=>GG(RX9,1066,br(t,d,.35,.05)*br(t,w(31),.35,.04),GG(-RX9,-1066,1,KG(RX9,110,V(t),{gl:t>a&&t<d?1:0}))),T+.1,'none',{live:1});px(a,110,b,100);s_(b,'thock',.9);
ADD(t=>GG(GX9+5,V(t)>105?CV(V(t)):CV(V(t)),1,LTAG(0,0,String(Math.round(V(t))),K.gold)),T+.15,'pop',{live:1,c:[GX9,CV(105)],d:.2,out:d-.02,od:.12});
[227,456,686].forEach((x,i)=>{const t0=d+.02+i*.09;ADD(t=>SELR(x,1590-hop(t,se,q-.1),.52,i,{blink:bl(t,10.9+i*.07)}),t0,'rise',{live:1,d:.26,out:q-.02,od:.15});s_(t0+.08,'step',.7)});ADD(GRD(1590,100,850),d,'fade',{d:.15,out:q-.02,od:.15});
ADD(t=>GG(GX9,1066,br(t,w(28),.45,.07),GG(-GX9,-1066,1,SLOTL(t,GX9,CV(110),W9,CV(100)-CV(110)))),c2,'pop',{live:1,c:[GX9,1066],d:.24,out:g-.02,od:.12});s_(c2,'pop_ui',.9);s_(w(28)+.05,'tick',.7);
ADD(t=>GG(GX9,CV(103),br(t,g2,.35,.1),GG(-GX9,-CV(103),1,KG(GX9,102,step(t,[[0,.01,102.2],[g+.02,g+.36,104]]),{gl:t<w(31)?1:0}))),g,'pop',{live:1,c:[GX9,CV(103)],d:.22});px(g+.04,102,g+.36,104);
ADD(t=>TRAC(lerp(GX9,RX9,pr(t,sl0,sl1-sl0,'inout')),102,104)+(t>sl1&&t<w(34)+.5?'':''),sl0-.05,'fade',{live:1,d:.12});s_(sl0,'slash',.9);s_(sl1,'thock',.7);
ADD(t=>TAPEM(795,100,110,102,lerp(102,104,pr(t,sl1-.1,.25))),w(31),'rise',{live:1,c:[795,1066],d:.24});s_(w(31),'pop_ui',.6);
ADD(t=>[[110,836],[100,1296]].map(([v,y],i)=>`<path d="M${RX9-104} ${y} H${lerp(RX9-104,RX9+104,pr(t,w(34)-.02+i*.1,.25))}" stroke="${K.gold}" stroke-width="16" stroke-linecap="round"/>`).join(''),w(34)-.02,'none',{live:1});s_(w(34),'marker',.8);
HEAD(d-.02,[[['मोठी',T+.02]],[['लाल',a,'rk'],['CANDLE',w(22),'rk']]]);
HEAD(q-.02,[[['दिवस',d]],[['SELLERS',se,'rk'],['चा',se+.3]]]);
HEAD(g-.02,[[['मग',q],['दुसरी',c2],['CANDLE',w(27)]],[['कोणाची?',w(28),'k']]],226,84);
HEAD(w(31)-.02,[[['छोटी',g]],[['हिरवी',g2,'gk']]]);
HEAD(0,[[['लाल',w(31)],['BODY च्या',w(32)]],[['आतच',w(33),'k'],['राहिली?',w(34),'k']]]);}
// ---- 6. ही harami. शिवी नाही (15.17 - 16.98)
{const T=w(35);PAGE(T);const s=w(37),x=w(38);
ADD(t=>GG(470,1010,1.7*br(t,w(36)+.05,.4,.05),CARDP(-112,-250,224,500,PR(0,-60,1,'har')+TX(0,182,'HARAMI',42)),1.6*Math.sin((t-T)*3)),-1,'none',{live:1,k:[[s-.27,.27,{x:-1050},'in']]});s_(w(36),'stamp',.7);s_(s-.25,'swish',.6);
ADD(GRD(1600),s-.02,'fade',{d:.15});
ADD(t=>BOY(400,1600,1.3,{mood:t>x?'smile':'think',r:mix(IR,[[100,-240],[60,-330]],pr(t,s+.1,.2,'back')*(1-pr(t,x,.2))),blink:bl(t,16.7)}),s,'rise',{live:1,d:.22});
ADD(t=>GG(470,900,br(t,x,.3,.05),BUB(0,0,'#@!',K.red,440,1,96),3*Math.sin(t*12)*(t<x?1:0)),s+.03,'pop',{live:1,c:[470,900],d:.2});s_(s+.03,'pop_ui',.8);
XA(x+.02,470,900,170);
HEAD(s-.02,[[['ही',T+.02]],[['HARAMI',w(36),'k']]]);
HEAD(0,[[['शिवी',s]],[['नाही',x,'rk']]]);}
// ---- 7. जपानी शब्द आहे (16.98 - 17.99)
{const T=w(39);PAGE(T);
ADD(GRD(1560)+L(190,640,190,1560,20)+C(190,632,16,K.gold,6),-1,'none');
ADD(t=>{const f=(x,y)=>[x,y+13*Math.sin(t*6-x/130)*clamp((x-200)/250)],N=8,a=Array.from({length:N+1},(_,i)=>f(200+i*77,660)),b=Array.from({length:N+1},(_,i)=>f(200+i*77,1070)).reverse(),d='M'+a.concat(b).map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L')+'Z',c=f(510,865);return P(d,K.white,9)+C(c[0],c[1],120*br(t,w(40),.35,.08),K.red,8)},-1,'none',{live:1});s_(T+.25,'slash',.7);s_(w(40),'thock',.6);
HEAD(0,[[['जपानी',T+.02,'k']],[['शब्द',w(40)],['आहे',w(41)]]]);}
// ---- 8. अर्थ, गरोदर (17.99 - 19.28)
{const T=w(42);PAGE(T);const g=w(43);
EXS();
ADD(t=>GG(470,1066,br(t,g,.5,.04),GG(-470,-1066,1,KD(470,110,100,{w:330,f:hx(K.red,RESC,pr(t,T+.2,.35))})),.7*Math.sin(t*3)),-1,'none',{live:1});
ADD(t=>GG(470,CV(103),br(t,g+.35,.4,.07)*(1+.025*Math.sin(t*7)),C(0,0,104,'#fff3cf',8)+L(0,-76,0,-46,9)+L(0,46,0,76,9)+Rr(-34,-46,68,92,6,K.green,8)),g-.03,'pop',{live:1,c:[470,CV(103)],d:.28});s_(g,'pop_ui',1);s_(g+.12,'chime_up',.5);
HEAD(0,[[['अर्थ,',T+.02]],[['गरोदर',g,'k']]]);}
// ---- 9. sellers चा जोर कमी झालेला असू शकतो (19.28 - 21.56)
{const T=w(44);PAGE(T);const j=w(45),k=w(46),e=w(47)+.55,q=t=>1-.68*pr(t,k,e-k,'inout');
ADD(GRD(1540,100,850),-1,'none');
ADD(t=>TX(470,740,'जोर',70)+POWER(150,790,640,q(t)*(t<j+.05?pr(t,j-.12,.2):1)),j-.12,'rise',{live:1,c:[470,800],d:.2});s_(j,'pop_ui',.8);[0,.2,.4,.6].forEach((x,i)=>s_(k+x*(e-k),'thock',.6));
[238,476,714].forEach((x,i)=>ADD(t=>{const u=pr(t,k+i*.06,e-k,'inout');return GG(x,1540,1,SELR(0,14*u,.56,i,{l:mix(DNH.l||IL,TIL,u),r:mix(DNH.r||IR,MR(TIL),u),mood:u>.6?'sad':undefined,blink:bl(t,20.6+i*.1,21.2+i*.1)}),(1.2+2.4*u)*Math.sin(t*2.4+i*2))},-1,'none',{live:1}));
HEAD(0,[[['SELLERS',T+.02,'rk'],['चा',T+.35],['जोर',j]],[['कमी',k],['झालेला',w(47)],['असू',w(48)],['शकतो',w(49)]]],226,74);}
// ---- 10. खाली उघडली, अर्ध्याहून जास्त, पूर्ण नाही? (21.56 - 25.11)
{const T=w(50);PAGE(T);const o=w(51),a=w(53),b=w(54)+.42,s0=w(55)-.02,s1=w(56)+.14,n=w(57);
const V=t=>step(t,[[0,.01,98.3],[a,b,106]]);
EXS();RL();ADD(t=>GG(RX9,1066,1,GG(-RX9,-1066,1,KD(RX9,110,100)),.5*Math.sin(t*2.6)),-1,'none',{live:1});
ADD(t=>ARP(GX9,1040,GX9,1230+8*Math.sin(t*9),K.red,24,pr(t,T+.12,.25)),T+.12,'none',{live:1,out:a-.05,od:.15});
ADD(LTAG(160,CV(98)+14,'98',K.gold),o,'pop',{c:[160,CV(98)+14],d:.2});s_(o,'thock',.9);
ADD(t=>KG(GX9,98,V(t),{gl:t<a?1:0}),o-.04,'drop',{live:1,c:[GX9,CV(98)],d:.2});px(a,98,b,106);
ADD(t=>L(225,CV(105),lerp(225,845,pr(t,a-.05,.35)),CV(105),7,K.gd,'stroke-dasharray="4 20"'),a-.05,'none',{live:1});ADD(t=>GG(160,CV(105),br(t,w(54),.35,.12),Rr(-53,-27,116,68,14,K.ink,5)+Rr(-58,-34,116,68,14,K.gold,6)+TX(0,14,'अर्धी',38)),a-.02,'pop',{live:1,c:[160,CV(105)],d:.2});s_(a,'pop_ui',.7);
ADD(t=>TAPEM(795,100,110,100,lerp(100,106,pr(t,s0,s1-s0,'inout'))),w(54),'rise',{live:1,c:[795,1066],d:.24});
ADD(t=>TRAC(lerp(GX9,RX9,pr(t,s0,s1-s0,'inout')),98,106),s0-.05,'fade',{live:1,d:.12});s_(s0,'slash',.9);s_(s1,'thock',.8);
ADD(t=>RNGR(RX9,CV(108)-6,150,112,pr(t,n,.4,'inout')*1),n,'none',{live:1});s_(n+.02,'marker',.9);
HEAD(w(52)-.02,[[['खाली',T+.02,'k']],[['उघडली',o]]]);
HEAD(n-.02,[[['पण',w(52)],['अर्ध्याहून',a,'k'],['जास्त',w(54),'k']],[['BODY',w(55)],['झाकली',w(56)]]],226,82);
HEAD(0,[[['पूर्ण',n]],[['नाही?',w(58),'rk']]]);}
// ---- 11. PIERCING LINE (25.11 - 26.36): a needle goes through the red body
{const T=w(59);PAGE(T);const p=w(60),e=p+.45;
EXS();ADD(t=>KD(400,110,100,{w:220}),-1,'none',{live:1});
ADD(t=>{const q=pr(t,p-.05,e-p,'inout'),dx=lerp(-330,60,q)+6*Math.sin(t*3)*q,r=-24*Math.PI/180,x=395-60*Math.cos(r)+dx*Math.cos(r),y=CV(105.3)+dx*Math.sin(r);   // needle flies tip first to the upper right
 return `<g transform="translate(${x} ${y}) rotate(-24)">`+P('M-60 0 Q-150 80 -230 10 T-350 40','none',7)+P('M250 0 L-90 -13 Q-124 0 -90 13Z','#c9d4d9',7)+`<ellipse cx="-72" cy="0" rx="18" ry="5" fill="${K.ink}"/></g>`+(q>.35?`<path d="M292 ${CV(110)+10} h0" stroke="none"/>`+GG(400,CV(105.1),1,`<path d="M-30 -96 L-8 -60 M34 -112 L30 -66 M-52 84 L-24 54 M22 100 L14 62" ${I(8)} fill="none" opacity="${pr(t,p+.2,.15)*(1-pr(t,p+.75,.3))}"/>`):'')},T+.05,'none',{live:1});s_(p,'slash',.9);s_(p+.25,'thock',.9);
HEAD(0,[[['ही',T+.02]],[['PIERCING',p,'k'],['LINE',w(61),'k']]]);}
// ---- 12. आणि पूर्ण body झाकली? (26.36 - 27.82)
{const T=w(62);PAGE(T);const a=T+.16,b=w(63)+.32,s0=w(64)-.02,s1=w(65)+.2,V=t=>step(t,[[0,.01,98.3],[a,b,112]]);
EXS();RL();ADD(t=>KD(RX9,110,100),-1,'none',{live:1});
ADD(t=>KG(GX9,98,V(t),{gl:t>b?1:0}),-1,'none',{live:1});px(a,98,b,112);
ADD(t=>TAPEM(795,100,110,100,lerp(100,110,pr(t,s0,s1-s0,'inout'))),-1,'none',{live:1});
ADD(t=>GG(RX9,1066,br(t,s1,.4,.05),GG(-RX9,-1066,1,TRAC(lerp(GX9,RX9,pr(t,s0,s1-s0,'inout')),98,112))),s0-.05,'fade',{live:1,d:.12});s_(s0,'slash',.9);s_(s1,'thock',1);
HEAD(0,[[['आणि',T+.02]],[['पूर्ण',w(63),'k'],['BODY',w(64),'k'],['झाकली?',w(65)]]],250,84);}
// ---- 13. / 21. fish: the big one swallows the small one
const FISHP=(T,ct,cb,cs,HD)=>{PAGE(T);const g=ct,e=ct+.5;
ADD(t=>WAV(t)+WAV(t+1.4,620),-1,'none',{live:1});
ADD(t=>{const q=pr(t,g,.42,'in');return t>g+.42?'':GG(lerp(735,520,q)+8*Math.sin(t*9)*(1-q),1050+9*Math.sin(t*6),lerp(.8,.62,q),FISH(0,0,1,cs,0),4*Math.sin(t*11))},-1,'none',{live:1});
ADD(t=>GG(lerp(lerp(300,390,pr(t,T,.5)),430,pr(t,g,.3,'inout')),1040+6*Math.sin(t*4),1.08*br(t,g+.4,.4,.07),FISH(0,0,1,cb),2.2*Math.sin(t*5)),-1,'none',{live:1});s_(g+.05,'swish',.9);s_(g+.4,'thock',1);HD()};
{const T=w(66);FISHP(T,w(68)-.05,K.green,K.red,()=>HEAD(0,[[['ही',T+.02],['BULLISH',w(67),'k']],[['ENGULFING',w(68),'k']]]));s_(w(68)+.45,'chime_up',.4);}
// ---- 14. त्या दिवशी, buyers भारी पडले (29.1 - 31.35)
{const T=w(69);PAGE(T);const b=w(71),h=w(72);
ADD(t=>{const q=pr(t,b-.24,.3,'inout');return GG(470,lerp(1010,690,q),lerp(1.7,.8,q)*br(t,w(70),.35,.05),CAL(0,0,1,'दिवस','1'),1.2*Math.sin(t*3))},-1,'none',{live:1});s_(w(70),'thock',.6);s_(b-.24,'swish',.5);
ADD(t=>{const tl=step(t,[[0,.01,7],[h,h+.38,-11,'back']])+(t>h+.38?1.2*Math.exp(-(t-h-.38)*4)*Math.sin((t-h)*16):0)+.4*Math.sin(t*4);return SEESAW(tl)},b+.02,'rise',{live:1,c:[470,1300],d:.28});s_(b+.1,'step',.8);s_(h+.3,'impact_bass',.5);
HEAD(b-.02,[[['त्या',T+.02,'k'],['दिवशी',w(70),'k']]]);
HEAD(0,[[['BUYERS',b,'gk']],[['भारी',h],['पडले',w(73)]]]);}
// ---- 15. कधी उत्तर तिसरी candle देते (31.35 - 33.19)
{const T=w(74);PAGE(T);const s=w(76);
EXS();ADD(t=>SW(t,335,1100,TRIO(2),.5),-1,'none',{live:1});
ADD(t=>GG(695,1066,br(t,w(77)+.1,.4,.06)*br(t,w(78)+.05,.3,.05),GG(-695,-1066,1,SLOTL(t,695,CV(110),150,CV(100)-CV(110)))),s,'pop',{live:1,c:[695,1066],d:.24});s_(s,'pop_ui',.9);
HEAD(0,[[['कधी',T+.02],['उत्तर',w(75)]],[['तिसरी',s,'k'],['CANDLE',w(77),'k'],['देते',w(78)]]],226,82);}
// ---- 16. मोठी लाल, मग छोटी, मग मोठी हिरवी (33.19 - 36.05)
{const T=w(79);PAGE(T);const a=T+.18,b=w(80)+.35,c=w(82),d=w(84),e=w(85)+.38;
EXS();
ADD(t=>KG(215,110,step(t,[[0,.01,109.6],[a,b,100]]),{w:140}),-1,'none',{live:1});px(a,110,b,100);
ADD(t=>GG(455,CV(98)+3*Math.sin(t*5),br(t,c+.25,.35,.1),GG(-455,-CV(98),1,KD(455,98.6,97.4,{w:140,f:K.white,gl:t<d?1:0}))),c,'drop',{live:1,c:[455,CV(98)],d:.24});s_(c+.14,'thock',.9);
ADD(t=>L(290,CV(105),lerp(290,800,pr(t,d+.1,.4)),CV(105),7,K.gd,'stroke-dasharray="4 20"'),d+.1,'none',{live:1});
ADD(t=>KG(695,99.6,step(t,[[0,.01,99.9],[d,e,108]]),{w:140,gl:t>w(85)?1:0}),d,'none',{live:1});px(d,100,e,108);
HEAD(w(81)-.02,[[['मोठी',T+.02]],[['लाल',w(80),'rk']]]);HEAD(w(83)-.02,[[['मग',w(81)]],[['छोटी',c,'k']]]);HEAD(0,[[['मग',w(83)],['मोठी',d]],[['हिरवी',w(85),'gk']]]);}
// ---- 17. MORNING STAR (36.05 - 37.25)
{const T=w(86);PAGE(T);const m=w(87),s=w(88);
ADD(t=>GG(610,lerp(1640,1370,pr(t,T+.15,.75,'out')),1.9,GG(0,0,1,SUN(0,0,1),t*14)),-1,'none',{live:1});ADD(HILL(1)+GRD(1560),-1,'none');
ADD(t=>GG(300,800,br(t,s+.2,.4,.1),STAR9(0,0,92),6*Math.sin(t*4)),s-.03,'stamp',{live:1,c:[300,800],d:.22});s_(s,'chime_up',.7);
ADD(t=>SW(t,620,850,PR(620,850,1.25*br(t,m+.1,.35,.05),'star'),1),T+.08,'rise',{live:1,c:[620,850],d:.24});s_(m,'pop_ui',.7);
HEAD(0,[[['हा',T+.02]],[['MORNING',m,'k'],['STAR',s,'k']]]);}
// ---- 18. भाव चढल्यावर (37.25 - 38.39)
{const T=w(89);PAGE(T);const a=T+.1,b=w(90)+.35;
EXS();for(let i=0;i<RIS.length;i++)ADD(one(RIS,i,FALLX,FALLW,VD),a+i*(b-a)/(RIS.length-1),'rise',{c:[FALLX+i*FALLW,VD(RIS[i][0])],d:.18});px(a,98,b,105,'l7');
ADD(t=>ARP(330,880,560,740-8*Math.sin(t*8),K.green,26,pr(t,w(90)+.05,.3)),w(90)+.05,'none',{live:1});
HEAD(0,[[['भाव',T+.02]],[['चढल्यावर',w(90),'gk']]]);}
// ---- 19. हेच उलट (38.39 - 39.11): the card turns over
{const T=w(91);PAGE(T,'up');const f=w(92)-.04;
EXS();ADD(t=>{const q=pr(t,f,.34,'inout'),k=Math.cos(Math.PI*q);return `<g transform="translate(470 1040) scale(1 ${Math.max(.03,Math.abs(k))})">`+CARDP(-210,-330,420,660,PR(0,0,2,'eng',{up:k<0}))+'</g>'},-1,'none',{live:1});s_(f+.1,'slash',1);
HEAD(0,[[['हेच',T+.02]],[['उलट',w(92),'k']]]);}
// ---- 20. लाल candle हिरवीला झाकते (39.11 - 40.87)
{const T=w(93);PAGE(T);const a=T+.14,b=w(94)+.25,s0=w(95)+.02,s1=w(96)+.2,V=t=>step(t,[[0,.01,111.7],[a,b,98]]),R=x=>TRAC(x,98,112).replace('#58c98a','#e8736f');
EXS();RL();ADD(t=>GG(RX9,1066,br(t,s0,.3,.04),GG(-RX9,-1066,1,KD(RX9,100,110))),-1,'none',{live:1});
ADD(t=>KG(GX9,112,V(t)),-1,'none',{live:1});px(a,112,b,98);
ADD(t=>GG(RX9,1066,br(t,s1,.4,.05),GG(-RX9,-1066,1,R(lerp(GX9,RX9,pr(t,s0,s1-s0,'inout'))))),s0-.05,'fade',{live:1,d:.12});s_(s0,'slash',.9);s_(s1,'thock',.9);
HEAD(0,[[['लाल',T+.02,'rk'],['CANDLE',w(94),'rk']],[['हिरवीला',w(95)],['झाकते',w(96)]]],226,86);}
{const T=w(97);FISHP(T,w(98)-.06,K.red,K.green,()=>HEAD(0,[[['BEARISH',T+.02,'rk']],[['ENGULFING',w(98),'rk']]]));}
// ---- 22. आणि तीन candles चा (41.98 - 43.43)
{const T=w(99);PAGE(T);const t0=[T+.14,w(100),w(101)],v=x=>210-x;
EXS();
ADD(t=>KG(215,100,step(t,[[0,.01,100.4],[t0[0],t0[0]+.24,110]]),{w:140}),-1,'none',{live:1});s_(t0[0]+.1,'thock',.6);
ADD(t=>GG(455,CV(112)+3*Math.sin(t*5),1,GG(-455,-CV(112),1,KD(455,v(98.6),v(97.4),{w:140,f:K.white}))),t0[1],'drop',{live:1,c:[455,CV(112)],d:.2});s_(t0[1]+.12,'thock',.8);
ADD(t=>KG(695,110.4,step(t,[[0,.01,110.1],[t0[2],t0[2]+.4,102]]),{w:140}),t0[2],'none',{live:1});px(t0[2],110,t0[2]+.4,102);
HEAD(0,[[['आणि',T+.02]],[['तीन',w(100),'k'],['CANDLES',w(101),'k'],['चा',w(101)+.45]]],250,86);}
// ---- 23. EVENING STAR (43.43 - 44.26)
{const T=w(102);PAGE(T);const s=w(103);
ADD(t=>'<clipPath id="es9"><rect x="0" y="900" width="1080" height="628"/></clipPath><g clip-path="url(#es9)">'+GG(240,lerp(1370,1500,pr(t,T,.8)),1.5,SUN(0,0,1))+'</g>',-1,'none',{live:1});ADD(HILL(0)+GRD(1560),-1,'none');
ADD(t=>GG(270,830,1.15,MOON(0,0,1),4*Math.sin(t*3)),T+.1,'drop',{live:1,c:[270,830],d:.28});ADD(t=>GG(420,740,br(t,s+.2,.4,.15),STAR9(0,0,50),8*Math.sin(t*4)),s-.03,'stamp',{live:1,c:[420,740],d:.2});s_(s,'chime_up',.5);
ADD(t=>SW(t,640,850,PR(640,850,1.25,'star',{up:1}),1),-1,'none',{live:1});
HEAD(0,[[['EVENING',T+.02,'k'],['STAR',s,'k']]]);}
// ---- 24. pattern दिसला, की trend बदलणारच? नाही (44.26 - 48.22)
{const T=w(104);PAGE(T);const p=w(105),k=w(107),a=w(108),q=w(109),n=w(110),PX0=130,U=[[-1,.01,{y:-60}]];
EXS();FALL8.slice(2).forEach((_,i)=>ADD(one(FALL8.slice(2),i,PX0,78,VD),T+.06+i*.04,'drop',{c:[PX0+i*78,VD(100)],d:.18,k:U}));
ADD(t=>GG(610,VD(97)-10,.86*br(t,w(106),.35,.08),PR(0,0,1,'eng')),p-.05,'pop',{live:1,c:[610,VD(97)-10],d:.22,k:U});s_(p,'thock',.8);
ADD(t=>{const u=pr(t,T+.15,p+.3-T,'inout');return LENS(lerp(250,600,u)+6*Math.sin(t*4),lerp(860,VD(97)-16,u)+5*Math.cos(t*4),1.45).replace('.55','.2')},T+.12,'pop',{live:1,c:[420,1000],d:.2,k:U,out:k+.05,od:.2});s_(T+.2,'swish',.5);
ADD(t=>{const g=Math.max(.02,pr(t,a,q+.2-a,'inout'));return `<path d="M705 1180 L${lerp(705,795,g)} ${lerp(1180,840,g)}" fill="none" stroke="${K.green}" stroke-width="24" stroke-dasharray="34 28" stroke-dashoffset="${-(t-a)*40}" stroke-linecap="round" opacity="${1-.65*pr(t,n,.2)}"/>`},a,'none',{live:1,k:U});px(a,96,q+.2,104,'l8');
ADD(t=>GG(610,830,br(t,q+.5,.4,.08)*(1+.02*Math.sin(t*6)),TX(0,60,'?',200,K.red)),q+.1,'stamp',{live:1,c:[610,830],d:.2,k:U,out:n-.02,od:.12});s_(q+.1,'pop_ui',.9);
XA(n,750,950,110);s_(n+.05,'stamp',.9);
HEAD(k-.02,[[['मग',T+.02]],[['PATTERN',p,'k'],['दिसला',w(106)]]]);HEAD(n-.02,[[['की',k],['TREND',a,'k']],[['बदलणारच?',q]]]);HEAD(0,[[['नाही',n,'rk']]]);}
// ---- 25. हाही इशारा (48.22 - 49.13)
{const T=w(111);PAGE(T);const l=w(112);
ADD(GRD(1610),-1,'none');ADD(t=>LIGHT8(290,980,1.12*br(t,l,.3,.05),t>l),-1,'none',{live:1});s_(l,'click',1);s_(l+.02,'chime_up',.3);
ADD(t=>GG(640,980,1.6*br(t,l+.1,.35,.05),PR(0,0,1,'eng'),2.5*Math.sin(t*4)),-1,'none',{live:1});
HEAD(0,[[['हाही',T+.02]],[['इशारा',l,'k']]]);}
// ---- 26. खात्री नाही (49.13 - 50.15)
{const T=w(113);PAGE(T);const n=w(114);
ADD(t=>GG(470,975,1,CARDP(-330,-235,660,470,TX(0,65,'100%',190))+TAPE(0,-235,-3),2*Math.exp(-Math.max(0,t-n)*5)*Math.sin((t-n)*24)*(t>n?1:0)+.6*Math.sin(t*4)),-1,'none',{live:1});
ADD(STAMP(470,1000,'नाही',2.5,-9),n,'stamp',{c:[470,1000],d:.2});s_(n+.05,'stamp',1);
HEAD(0,[[['खात्री',T+.02]],[['नाही',n,'rk']]]);}
// ---- 27. जागा बघा, आणि पुढची candle ही (50.15 - 52.22)
{const T=w(115);PAGE(T);const b=w(116),n=w(117),s=w(118),yy=VD(97)-10,ZM=[[n,.4,{s:1.2,x:-36,y:-40}]],O={c:[575,yy],k:ZM};
EXS();ADD(ZONE8(90,752)+TX(290,VD(91.75)+18,'SUPPORT',54),-1,'none',O);ADD(FALL8.slice(2).map((_,i)=>one(FALL8.slice(2),i,130,78,VD)).join(''),-1,'none',O);
ADD(t=>`<rect x="90" y="${VD(95)}" width="${752*pr(t,T+.1,.45,'inout')}" height="${VD(88.5)-VD(95)}" fill="#fff3a8" opacity="${.5*(1-pr(t,n-.3,.3))}"/>`,T+.1,'none',{live:1,...O});s_(T+.12,'marker',.9);
ADD(t=>GG(585,yy,.86*br(t,b+.2,.4,.07),PR(0,0,1,'eng')),-1,'none',{live:1,...O});
ADD(t=>RNG(585,yy,150+3*Math.sin(t*6),K.gd,pr(t,b,.4,'inout')),b,'none',{live:1,...O,out:n,od:.15});s_(b,'marker',.8);
ADD(t=>GG(718,yy,br(t,w(119),.4,.08),SLOTL(t,0,-95,74,190,'').replace('stroke-width="8"','stroke-width="6"')+TX(0,28,'?',78,K.red)),s,'pop',{live:1,c:[718,yy],d:.24,k:[]});PG.parts[PG.parts.length-1].k=[[-1,.01,{x:(718-575)*.2-36,y:-40,s:1.2}]];s_(s,'pop_ui',.9);
HEAD(n-.02,[[['जागा',T+.02,'k']],[['बघा',b]]]);HEAD(0,[[['आणि',n],['पुढची',s,'k']],[['CANDLE',w(119)],['ही',w(119)+.35]]]);}
// ---- 28. disclaimer (calm, no sounds of its own)
{const T=w(120);PAGE(T);ADD(GRD(1610)+BOOK(470,1120,1.05),-1,'none');
ADD(t=>{const q=pr(t,T+.3,1.3,'inout'),x=lerp(560,250,q);return Rr(x,1560,Math.max(4,590-x),28,6,'#f7d679',7)+GG(x,1500,1,C(0,0,88,'#f7d679',9)+GG(0,0,1,C(0,0,40,K.white,8)+L(-26,0,26,0,6),-q*400))},-1,'none',{live:1});
ADD(t=>PENC(690,1596,.55,24+2*Math.sin(t*2)),-1,'none',{live:1});
HEAD(0,[[['हा',T+.02],['सल्ला',w(121)],['नाही',w(122),'rk']],[['फक्त',w(123),'k'],['माहिती',w(124),'k']]]);for(let i=SFX.length;i--;)if(SFX[i].t>T+.1&&SFX[i].type==='marker')SFX.splice(i,1);}
// ---- 29. आता सांगा, भाव पडतोय (54.0 - 55.47)
{const T=w(125);PAGE(T,'up');ADD(GRD(1600),-1,'none');
ADD(t=>GG(470,1600,1.75,BOY(0,0,1,{mood:'smile',r:mix(IR,[[110,-230],[190,-300]],pr(t,w(126)-.05,.25,'back')),blink:bl(t,54.35)}),.8*Math.sin(t*4)),-1,'none',{live:1});s_(w(126),'pop_ui',.7);
HEAD(0,[[['आता',T+.02]],[['सांगा',w(126),'k']]]);}
{const T=w(127);PAGE(T);EXS();FALLS(T,T+.08,w(128)+.28);
ADD(t=>ARP(330,1330,560,1470+8*Math.sin(t*8),K.red,26,pr(t,w(128),.3)),w(128),'none',{live:1});
HEAD(0,[[['भाव',T+.02]],[['पडतोय',w(128),'rk']]]);}
// ---- 30. quiz: only numbers, the pair is never drawn (55.47 - 63.5)
{const T=w(129);PAGE(T);const r0=w(132)+.05,r1=w(133)+.3,g=w(135),h0=w(136)+.45,h1=w(138)+.3,k=w(139),pl=w(141),cm=w(144)-.03,li=w(145)-.25,G='Piercing की Engulfing?';
EXS({out:pl-.05,od:.15});
const A=t=>Math.round(step(t,[[0,.01,110],[r0,r1,100]])),B=t=>Math.round(step(t,[[0,.01,99],[h0,h1,108]]));
const row=(y,nm,col,a,b,sa,sb,t,ta,tb)=>TX(180,y,nm,62,col,'start')+(t<ta?'':GG(440,y,br(t,ta,.3,.12),TX(0,0,a,74)))+ARP(545,y-24,610,y-24,col,14,pr(t,tb-.05,.2))+(t<tb?'':GG(705,y,br(t,sb,.35,.14),TX(0,0,b,74)));
ADD(t=>{const m=pr(t,k-.02,.34,'inout')*(t<cm-.05?1:0),y=lerp(800,560,m),H2=lerp(190,340,pr(t,g-.08,.25)),op=t<cm-.05?1-pr(t,pl-.05,.13):pr(t,cm,.2);return `<g opacity="${op}" transform="translate(0 ${y})">`+CARDP(130,0,680,H2,row(118,'लाल',K.red,'110',A(t),0,r1,t,w(131),r0)+(t>g-.02?L(170,170,770,170,5,K.grey,'stroke-dasharray="4 20"')+row(264,'हिरवी',K.green,'99',B(t),0,h1,t,w(136),h0):''))+'</g>'},-1,'none',{live:1});
px(r0,110,r1,100);px(h0,99,h1,108);s_(w(131),'thock',.7);s_(g,'pop_ui',.7);s_(w(136),'thock',.7);
[[330,T+.25],[610,g+.1]].forEach(([x,t0])=>{ADD(t=>GG(x,1390,1+.012*Math.sin(t*5+x),GG(-x,-1390,1,SLOTL(t,x,1240,150,300))),t0,'pop',{live:1,c:[x,1390],d:.22,out:k-.05,od:.15});s_(t0,'tick',.6)});
ADD(GRD(1640),k,'fade',{d:.15,out:pl-.05,od:.13});
ADD(t=>GG(400,1640,1.25,BOY(0,0,1,{mood:'think',r:mix(IR,[[84,-220],[34,-296]],pr(t,k+.12,.25,'back')),blink:bl(t,60.95)})),k+.02,'rise',{live:1,c:[400,1500],d:.24,out:pl-.05,od:.13});
ADD(t=>GG(680,1250,br(t,w(140)+.2,.3,.08),TX(0,80,'?',260,K.red)),w(140),'stamp',{live:1,c:[680,1250],d:.2,out:pl-.05,od:.13});s_(w(140),'pop_ui',.9);
[['PIERCING',850,141],['ENGULFING',1170,143]].forEach(([tx,y,i])=>{ADD(t=>GG(470,y,br(t,w(i)+.3,.35,.03)*(1+.008*Math.sin(t*6+y)),PLATE(0,0,tx,'',K.white,680)),w(i),'rise',{live:1,c:[470,y],d:.24,out:cm-.05,od:.12});s_(w(i),'pop_ui',.8)});
ADD(t=>GG(470,1000,br(t,w(142)+.1,.3,.1),TX(0,30,'की',84,K.gt)),w(142),'pop',{live:1,c:[470,1000],d:.2,out:cm-.05,od:.12});s_(w(142),'tick',.7);
ADD(t=>{const k0=Math.floor(clamp((t-li)/.5)*G.length);return Rr(108,1448,740,104,52,K.ink)+Rr(100,1438,740,104,52,K.white,8)+C(156,1490,28,K.gold,6)+TX(200,1503,k0?G.slice(0,k0)+(k0<G.length?'|':''):'Comment…',35,k0?K.ink:K.grey,'start')+Rr(702,1458,122,64,32,K.green,6)+TX(763,1502,'POST',32,'#fff')},cm+.02,'rise',{live:1,c:[470,1490],d:.2});s_(li,'typing',.6);
HEAD(w(134)-.02,[[['लाल',T+.02,'rk'],['CANDLE',w(130)]],[['110',w(131)],['वरून',w(132)+.3],['100',w(133)]]]);
HEAD(k-.02,[[['मग',w(134)],['हिरवी',g,'gk']],[['99 वरून',w(136)],['108',w(137)]]]);
HEAD(pl-.02,[[['ही',k]],[['कोणती?',w(140),'k']]],226,92);
HEAD(w(144)-.02,[[['PIERCING,',pl],['की',w(142)]],[['ENGULFING?',w(143),'k']]],226,84);
HEAD(0,[[['COMMENT मध्ये',w(144)]],[['लिहा',w(145),'k']]]);}
// ---- 31. शून्यापासून शिकायचंय? (63.5 - 64.9)
{const T=w(146);PAGE(T);const a=w(147);
ADD(GRD(1600),-1,'none');
ADD(t=>GG(260,1360,br(t,T+.3,.35,.08),`<ellipse cx="0" cy="0" rx="125" ry="185" fill="none" stroke="${K.ink}" stroke-width="86"/><ellipse cx="0" cy="0" rx="125" ry="185" fill="none" stroke="${K.gold}" stroke-width="66"/>`),-1,'none',{live:1});s_(T+.3,'thock',.8);
ADD(t=>[0,1,2,3].map(i=>{const h=(i+1)*110*pr(t,T+.2+i*.08,.26,'back');return h<4?'':Rr(480+i*92,1600-h,92,h,4,['#f7d679','#f0c24f',K.gold,K.gd][i],7)}).join(''),T+.18,'none',{live:1});[0,1,2,3].forEach(i=>s_(T+.23+i*.08,'tick',.7));
ADD(t=>{const z=clamp((t-a+.05)/.55)*4,i=Math.min(3,Math.floor(z)),f=z-Math.floor(z),X=i=>i<0?440:526+i*92,Yy=i=>i<0?1600:1600-(i+1)*110,q=E.inout(f),x=z>=4?X(3):lerp(X(i-1),X(i),q),y=(z>=4?Yy(3):lerp(Yy(i-1),Yy(i),q))-(z>0&&z<4?40*Math.sin(Math.PI*f):0);return BOY(x,y,.62,{r:mix(IR,[[70,-270],[78,-350]],pr(t,a+.48,.22,'back'))})},T+.1,'rise',{live:1,c:[440,1500],d:.25});[0,1,2,3].forEach(i=>s_(a+.09+i*.138,'step',.8));
HEAD(0,[[['शून्यापासून',T+.02,'k']],[['शिकायचंय?',a]]]);}
// ---- 32. 20 दिवस, आज नववा (64.9 - 67.6)
{const T=w(148);PAGE(T);const g=w(151),v=w(152);
for(let i=0;i<20;i++){const x=100+(i%5)*150+68,y=600+Math.floor(i/5)*168+74,t0=T+.12+i*.04;ADD(t=>DBOX(i,{f:i<8?hx(K.white,SUPC,pr(t,g+i*.035,.2)):i===8?hx(K.white,K.gold,pr(t,v,.2)):K.white,op:i>8?1-.55*pr(t,v,.3):1}),t0,'pop',{live:1,c:[x,y],d:.2,k:i===8?[[v,.18,{s:1.14}],[v+.2,.25,{s:1.04}]]:null});if(i%2===0)s_(t0,'tick',.5)}
for(let i=0;i<8;i+=2)s_(g+i*.035,'tick',.6);s_(v,'thock',.9);
ADD(t=>RNG(618,842,112+2*Math.sin(t*6),K.red,pr(t,v+.12,.4,'inout')),v+.1,'none',{live:1});s_(v+.12,'marker',.8);
ADD(t=>BOY(lerp(180,620,E.inout(clamp((t-T-.1)/(g-T)))),1640,.68,{walk:t>T+.1&&t<g+.1?t*11:0,r:mix(IR,[[84,-250],[60,-350]],pr(t,v,.3,'back')),blink:bl(t,67.2)}),-1,'none',{live:1});ADD(GRD(1640,90,850),-1,'none');
HEAD(g-.02,[[['20',T+.02,'k'],['दिवसांची',w(149),'k']],[['SERIES',w(150)]]],226,84);
HEAD(0,[[['आज',g]],[['नववा',v,'k'],['दिवस',w(153),'k']]],226,84);}
// ---- 33. पहिल्या दिवसापासून बघा: the real covers of days 1-8 (67.6 - 69.0)
{const T=w(154);PAGE(T);const XY=i=>i<5?[192+(i-1)*186,800]:[192+(i-5)*186,1210];
[2,3,4,5,6,7,8,1].forEach(i=>{const [x,y]=XY(i),t0=T+.1+(i-1)*.055;ADD(COV(i,x,y,168,[-2,1,-1,2,-1,1,-1,2][i-1]),t0,'drop',{c:[x,y],d:.22,k:i===1?[[w(155)+.05,.25,{s:1.12}]]:[[w(155)+.05,.3,{o:.45}]]});if(i%2)s_(t0+.1,'thock',.6)});
ADD(t=>RNGR(192,800,118,186,pr(t,w(155)+.1,.4,'inout'),14),w(155)+.1,'none',{live:1});s_(w(155)+.1,'marker',.9);
ADD(t=>ARP(200,1480,800+8*Math.sin(t*8),1480,K.gold,34,pr(t,w(156),.3)),w(156),'none',{live:1});s_(w(156),'swish',.7);
HEAD(0,[[['पहिल्या',T+.02,'k']],[['दिवसापासून',w(155)],['बघा',w(156)]]],220,82);}
// ---- 34. follow, tomorrow's card (69.0 - 70.9)
{const T=w(157);PAGE(T);const f=w(160),n=w(158),BK=[[160,1220],[250,1080],[320,1160],[410,985],[480,1090],[570,990],[650,890]];
ADD(CARDP(100,600,740,700,TX(470,690,'उद्या · DAY 10',46,K.gt)+TX(470,800,'खरा की खोटा BREAKOUT?',52)+L(150,970,790,970,8,K.red,'stroke-dasharray="22 16"'))+TAPE(470,600,-3),-1,'none');
ADD(t=>P(pts(CUT(BK,Math.max(.02,6*pr(t,T+.2,.95,'inout')))),'none',14),T+.2,'none',{live:1});s_(T+.25,'pencil',.8);
ADD(t=>GG(735,900,br(t,w(159)+.2,.35,.12),TX(0,40,'?',150,K.red)),T+1.05,'stamp',{live:1,c:[735,900],d:.2});s_(T+1.05,'pop_ui',.8);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),T+.2,'rise',{c:[300,1545]});
ADD(t=>{const on=t>f+.1;return GG(315,1662,br(t,f+.1,.25)*br(t,w(161)+.1,.3,.05),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},T+.3,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(0,[[['पुढच्या',n],['भागासाठी',w(159)]],[['FOLLOW',f,'gk'],['करा',w(161)]]],250,84);}
// ---- 35. end card: the four patterns on one page
{const T=70.93;PAGE(T,'up');const T0=T;
[[100,560,'har','HARAMI',''],[480,560,'pie','PIERCING','LINE'],[100,785,'eng','ENGULFING',''],[480,785,'star','MORNING','STAR']].forEach(([x,y,a,b,c],i)=>{const t0=T0+.3+i*.16,X=x+177,Y=y+100;ADD(t=>GG(X,Y,br(t,T0+1.5+i*.28,.4,.05),GG(-X,-Y,1,PC9(x,y,a,b,c)),.7*Math.sin(t*2.4+i)),t0,'drop',{live:1,c:[X,Y],d:.24});s_(t0+.1,'thock',.6)});
ADD(PLATE(470,1100,'BODY किती झाकली?','',K.gold,740).replace('font-size="66"','font-size="56"'),T0+.95,'rise',{c:[470,1100],d:.24});s_(T0+.95,'pop_ui',.6);
ADD(TX(470,1275,'@mr.sachinx191',56),T0+1.1,'rise',{nf:1,c:[470,1270]});ADD(t=>GG(470,1346,br(t,T0+2,.5,.05),TX(0,14,'COMMENT: Piercing की Engulfing?',38,K.gt)),T0+1.2,'rise',{nf:1,live:1,c:[470,1350]});
ADD(TX(470,1440,'उद्या: खरा की खोटा Breakout?',46),T0+1.3,'rise',{nf:1,c:[470,1430]});
ADD(TX(470,1520,'हा सल्ला नाही, फक्त माहिती',36)+TX(470,1580,'Source: NSE Technical Analysis Module, StockCharts',27,K.grey),T0+1.4,'fade',{nf:1});
HEAD(0,[[['दुसरी',T0+.15],['CANDLE',T0+.2]],[['कोणाची?',T0+.3,'k']]],226,88);}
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
