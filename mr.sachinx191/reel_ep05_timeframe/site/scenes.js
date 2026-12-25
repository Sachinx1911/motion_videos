const CURSOR='';
// ep05 "1 मिनिट की 1 दिवस?" (@mr.sachinx191). Look: Paper Market. Page engine copied from ep04; art = paper.js.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
const w=i=>+(WT[i]-.12).toFixed(2);   // start of script word i (0-134) minus 0.12 s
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 05/20',34),-1,'none');return PG}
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

// colour a -> b

const hx=(a,b,q)=>{q=clamp(q);return '#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),q)).toString(16).padStart(2,'0')).join('')};
const LV=(y,x1,x2)=>LVL(y,x1,x2);
// full day of one-minute candles (n shown)
const DY=v=>1330-(v-90)*21,DAYF=()=>CARDP(100,590,740,860,[95,105,115].map(v=>L(130,DY(v),810,DY(v),3,'#e4ddcc')).join('')+L(130,1375,810,1375,5)+TX(140,1424,'सकाळी 9:15',34,K.grey,'start')+TX(800,1424,'दुपारी 3:30',34,K.grey,'end'))+TAPE(470,590,-3);
const ZL=(x,y,r,h)=>P(`M${x+r*.7} ${y+r*.7} L${x+r*1.32} ${y+r*1.32}`,'none',lerp(24,40,r/215))+C(x,y,r,'#fffdf4',16)+`<clipPath id="zl"><circle cx="${x}" cy="${y}" r="${Math.max(1,r-8)}"/></clipPath><g clip-path="url(#zl)">${h}</g>`;
const AXY=v=>1230-(v-90)*17,AXP=[[0,98],[60,104],[120,99],[185,109],[250,103],[320,114],[390,108]].map(([a,v])=>[150+a,AXY(v)]);
const along=(P0,u)=>{const m=P0.length-1,k=Math.min(m-1,Math.floor(u*m)),q=u*m-k;return [P0.slice(0,k+1),[lerp(P0[k][0],P0[k+1][0],q),lerp(P0[k][1],P0[k+1][1],q)],k+(q>=1?1:0)]};
const WHO3=(a,b)=>[['INTRADAY',['मिनिटांचे'],K.gold,AGG(MIN1,25),13,3],['SWING',['दिवसाचे'],'#e2706b',[[92,98,90,96],[96,104,94,102],[102,106,97,99],[99,110,98,108],[108,116,104,113]],38,5],['LONG TERM',['आठवड्याचे /','महिन्याचे'],TEAL,[[92,106,89,103],[103,120,99,115]],80,7]].map(([n,s,k,d,st,sw],i)=>a[i]<0?'':WHO(i,n,s,BUST(0,0,1,k),d,st,sw,a[i],b[i]));

function buildScenes(){
const END=64;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
let T;const br=(t,a,d=.3,k=.07)=>1+k*Math.sin(Math.PI*clamp((t-a)/d));   // one small swell on a word
// ---- 1. एक चार्ट म्हणतो पडतोय, दुसरा म्हणतो वाढलाय. शेअर तोच, दिवस तोच. खोटं कोण? (0 - 7.2)
PAGE(0);{const m=w(13);
ADD(t=>{const q=pr(t,w(5),.45,'inout'),z=pr(t,m,.45,'inout'),n=Math.min(10,4+Math.floor(6.99*clamp((t-.15)/(w(4)+.15)))),y=lerp(580,560,q),h=lerp(860,440,q),b=pr(t,w(4),.24,'back'),f=1-z;
 return GG(lerp(0,-4,z),lerp(0,335,z),lerp(1,.5,z),SHA(y,h,0,n)+(t>=w(4)&&f>.02?`<g opacity="${f}">`+GG(lerp(300,290,q),lerp(1290,890,q),lerp(.5,1,b)*lerp(1,.93,q)*br(t,w(4)+.24),BUB(0,0,'पडतोय',K.red,310,1,70))+'</g>':''))},-1,'none',{live:1});
ADD(t=>{const a=pr(t,w(5)+.05,.45,'out'),z=pr(t,m,.45,'inout'),g=pr(t,w(7),.4,'out'),b=pr(t,w(8),.24,'back'),f=1-z;
 return GG(lerp(0,424,z),lerp(lerp(900,0,a),80,z),lerp(1,.5,z),SHB(1070,440,0,g)+(t>=w(8)&&f>.02?`<g opacity="${f}">`+GG(300,1290,lerp(.5,1,b),BUB(0,0,'वाढलाय',K.green,310,1))+'</g>':''))},w(5)+.05,'none',{live:1});
[[150,9],[790,11]].forEach(([x,i])=>{ADD(P(`M${x} 992 V1078`,'none',15)+C(x,992,13,K.gold,6)+C(x,1078,13,K.gold,6),w(i),'draw',{d:.28,out:m-.02,od:.12});s_(w(i),'thock',.8)});
ADD(TX(470,1580,'उदाहरण',38,K.grey),-1,'none',{out:m,od:.15});
DOWN10.slice(4).forEach((_,i)=>s_(.15+i*(w(4)+.15)/7,'tick',.45));s_(w(4),'pop_ui',.8);s_(w(5)+.05,'paper_rustle',.7);s_(w(7),'swish',.5);s_(w(8),'pop_ui',.8);s_(m,'swish',.6);
ADD(GR(1600),m+.1,'fade');ADD(t=>TRD(470,1592,1.04,{mood:'think',r:mix(IR,[[104,-250],[60,-330]],pr(t,w(14),.3,'back')),blink:bl(t,6.95)}),m+.05,'rise',{live:1,c:[470,1500],d:.36});
ADD(TX(470,1085,'?',210,K.red),w(15),'stamp',{c:[470,1015],d:.22});s_(w(15),'pop_ui',.8);
HEAD(w(5)-.02,[[['एक',-1],['CHART',-1],['म्हणतो',w(2)]],[['भाव',w(3)],['पडतोय',w(4),'rk']]]);
HEAD(w(9)-.02,[[['दुसरा',w(5)],['म्हणतो',w(6)]],[['भाव',w(7)],['वाढलाय',w(8),'gk']]]);
HEAD(m-.02,[[['शेअर',w(9)],['तोच',w(10),'k']],[['दिवस',w(11)],['तोच',w(12),'k']]]);
HEAD(0,[[['मग',m],['खोटं',w(14),'rk']],[['कोण',w(15)],['बोलतंय?',w(16)]]]);}
// ---- 2. उत्तर एका शब्दात आहे, टाइमफ्रेम
T=w(17);PAGE(T);{const f=w(21),T2=T;
ADD(GR(1500),-1,'none');
ADD(t=>{const q=t<f?.5+.42*Math.sin((t-T2)*4.6)*clamp((t-T2)/.3):lerp(.5+.42*Math.sin((f-T2)*4.6),0,pr(t,f,.4,'back'));return DIAL(470,1080,1.02*br(t,f+.3,.3,.04),q,t>f+.2)},T+.1,'pop',{live:1,c:[470,1080],d:.36});
s_(T+.12,'thock',.9);[.55,1.2].forEach(d=>s_(T+d,'tick',.6));s_(f+.24,'thock',1);
HEAD(0,[[['उत्तर',T+.02],['एका',w(18)],['शब्दात',w(19)]],[['TIMEFRAME',f,'k']]]);}
// ---- 3. म्हणजे, एका कॅन्डलमध्ये किती वेळ मावतो
T=w(22);PAGE(T);{const a=w(24),e=w(27)+.35;
ADD(GR(1600),-1,'none');
ADD(t=>{const q=pr(t,a,e-a,'inout'),mn=q*60*5;return JAR(470,1090,1*br(t,w(27),.35,.04),.02+.62*q,9+mn/60,mn%60)},T+.15,'rise',{live:1,c:[470,1090],d:.4});
s_(T+.2,'swish',.5);[0,.3,.6,.9,1.2].forEach(d=>a+d<e&&s_(a+d,'tick',.5));s_(w(27),'thock',.8);
HEAD(0,[[['एका',w(23)],['CANDLE',a],['मध्ये',a+.2]],[['किती',w(25),'k'],['वेळ',w(26),'k'],['मावतो?',w(27)]]]);}
// ---- 4. कालची कॅन्डल ... पूर्ण एका दिवसाची ... तीच उघडली (12.2 - 17.2, one candle changes)
T=w(28);PAGE(T,'up');{const T4=T,cn=w(29),d=w(31),s=w(33),e=w(35)+.45,o=w(37),Y=v=>1480-(v-90)*28,Z=v=>1480-(v-90)*22;
ADD(GR(1660),-1,'none');
[['HIGH',120],['CLOSE',110],['OPEN',100],['LOW',90]].forEach(([n,v],i)=>{ADD(LV(Y(v),366,v%30?515:620)+PTAG(Y(v),n+' '+v),cn+i*.1,'pop',{c:[220,Y(v)],d:.22,out:d-.05,od:.18});s_(cn+i*.1,'pop_ui',.5)});
ADD(`<path d="M170 1080 Q470 420 770 1080" fill="none" stroke="${K.gd}" stroke-width="8" stroke-dasharray="4 24" stroke-linecap="round"/>`,w(32),'fade',{out:w(36),od:.2});
ADD(t=>{const u=.03+.94*pr(t,s-.05,e-s,'inout'),x=(1-u)**2*170+2*u*(1-u)*470+u*u*770,y=(1-u)**2*1080+2*u*(1-u)*420+u*u*1080;return SUN(x,y,1)},w(32),'pop',{live:1,c:[190,1050],d:.25,out:w(36),od:.2});
ADD(TX(180,1190,'सकाळ',50,K.gt),w(32)+.1,'fade',{out:w(36),od:.2});ADD(TX(762,1190,'दुपार',50,K.gt),w(35),'fade',{out:w(36),od:.2});
ADD(t=>{const m=pr(t,d-.05,.4,'inout'),g=pr(t,w(36),.36,'inout'),op=pr(t,o,.62,'inout'),x=lerp(640,470,m),YY=v=>lerp(Y(v),Z(v),m),
  a=lerp(YY(110),800,g),b=lerp(YY(100),1460,g),hw=lerp(115,190,g),up=lerp(YY(110)-YY(120),150,g),dn=lerp(YY(90)-YY(100),130,g);
  return OPENC(x,(a+b)/2,1,op,hw,(b-a)/2,up,dn,Math.floor(9*clamp((t-w(38))/(w(40)+.2-w(38)))))},-1,'none',{live:1});
s_(d,'swish',.5);s_(w(36),'swish',.5);s_(o,'page',.8);[0,1,2,3,4,5,6,7].forEach(i=>s_(w(38)+(i+1)*(w(40)+.2-w(38))/9,'tick',.5));
HEAD(d-.02,[[['कालची',T+.02],['CANDLE',cn]],[['आठवते?',w(30),'k']]]);
HEAD(w(36)-.02,[[['ती',d],['होती',w(32)]],[['पूर्ण',s,'k'],['1',w(34),'k'],['दिवसाची',w(35),'k']]]);
HEAD(0,[[['तीच',w(36)]],[['उघडली',o,'k']]]);}
// ---- 5. एकेका मिनिटाच्या पावणेचारशे कॅन्डल्स, then the lens on the last minutes (17.2 - 22.4)
T=w(41);PAGE(T);{const a=w(42),e=w(44)+.12,l=w(47),z=w(48);
ADD(DAYF(),-1,'none');
const N=t=>Math.round(375*pr(t,a-.05,e-a+.05,'inout'));
ADD(t=>ALL(MIN1,140,800,DY,Math.max(1,N(t))),a-.05,'none',{live:1});
ADD(t=>TX(470,1590,N(t)+' CANDLES',72)+TX(470,1655,'उदाहरण',34,K.grey),a-.05,'fade',{live:1,d:.15,out:w(46),od:.2});
for(let i=0;i<9;i++)s_(a+i*(e-a)/9,'tick',.45);s_(e,'thock',1);
ADD(t=>{const q=pr(t,z,.5,'inout'),i0=pr(t,l,.4,'out'),r=lerp(60,215,q),x=lerp(lerp(1160,774,i0),560,q),y=lerp(DY(112),1180,q),n=Math.floor(10*clamp((t-z-.35)/(w(50)+.2-z-.35)));
 return ZL(x,y,r,q<.5?`<g transform="translate(${x} ${y}) scale(1.5) translate(${-778} ${-DY(112)})">${ALL(MIN1,140,800,DY)}</g>`:MINI(DOWN10.slice(0,n),395,37,v=>1050+(115.3-v)*47,5))},l,'none',{live:1});
ADD(ARR('M735 1010 Q775 960 795 925 m-30 12 l30 -12 l4 32',K.ink,9),z+.5,'draw',{d:.25});
s_(l,'swish',.6);s_(z,'swish',.6);
HEAD(w(43)-.02,[[['एकेका',T+.02]],[['मिनिटाच्या',a,'k']]]);
HEAD(w(46)-.02,[[['जवळपास',w(43)]],[['375',w(44),'k'],['CANDLES',w(45),'k']]]);
HEAD(z-.02,[[['आता',w(46)]],[['बघा',l,'k']]]);
HEAD(0,[[['शेवटच्या',z]],[['काही',w(49),'k'],['मिनिटांत',w(50),'k']]]);}
// ---- 6. भाव 115 वरून 110 वर
T=w(51);PAGE(T);{const a=w(52),b=w(54),e=w(55)+.25,Y=v=>760+(115-v)*118;
ADD(CARDP(370,600,470,900)+TAPE(605,600,-3)+TX(470,1600,'उदाहरण · शेवटची काही मिनिटं',38,K.grey),-1,'none');
ADD(t=>MINI(DOWN10.slice(0,1+Math.floor(9.01*pr(t,w(53),e-w(53),'lin'))),425,40,Y,7),a,'none',{live:1});
ADD(LV(760,360,420)+PTAG(760,'₹115',K.gold),a,'pop',{c:[220,760],d:.24});ADD(LV(1350,360,770)+PTAG(1350,'₹110',K.gold),w(55),'pop',{c:[220,1350],d:.24});
ADD(t=>{const q=pr(t,w(53)+.1,e-w(53)-.1,'inout');return ARR(`M220 860 V${lerp(900,1250,q)} m-34 -40 l34 40 l34 -40`,K.red,16)},w(53)+.1,'none',{live:1});
s_(a,'thock',.9);for(let i=1;i<10;i++)s_(w(53)+i*(e-w(53))/9,'tick',.45);s_(w(55),'thock',1);
HEAD(0,[[['₹115',a],['वरून',w(53)+.35]],[['₹110',b+.3,'k'],['वर',w(55)+.2],['आला',w(56)]]]);}
// ---- 7. म्हणून मिनिटाचा चार्ट, लाल
T=w(57);PAGE(T);{const m=w(58),r=w(60);
ADD(SHA(560,480),-1,'none');
ADD(t=>DIAL(470,1420,.72,lerp(.5,0,pr(t,m,.4,'back')),t>m+.2),-1,'none',{live:1});s_(m+.2,'thock',.9);
ADD(Rr(150,910,220,88,20,K.red,7)+TX(260,973,'लाल',58,'#fff'),r,'stamp',{c:[260,954],d:.22});s_(r+.03,'stamp',.8);
HEAD(0,[[['मिनिटाचा',m],['CHART',w(59)]],[['लाल',r,'rk']]]);}
// ---- 8. पण सकाळी शेअर उघडला होता, शंभरला
T=w(61);PAGE(T);{const o=w(66),q0=w(62);
ADD(DAYF()+TX(470,1560,'उदाहरण',34,K.grey),-1,'none');ADD(SUN(230,700,.8),q0,'pop',{c:[230,700],d:.26});s_(q0,'pop_ui',.5);
ADD(t=>ALL(MIN1,140,800,DY,Math.round(375*pr(t,w(63),o+.55-w(63),'inout'))),w(63),'none',{live:1});s_(w(63),'pencil',.6);
ADD(t=>C(140,DY(100),17*br(t,o,.35,.5),K.gold,7),w(64),'pop',{live:1,c:[140,DY(100)],d:.22});
ADD(LVL(DY(100),160,800)+PTAG(DY(100),'OPEN 100',K.gold,K.ink,400),o,'pop',{c:[536,DY(100)],d:.24});s_(o+.03,'thock',1);
ADD(C(800,DY(110),17,K.gold,7)+L(800,DY(110)+24,800,1000,6)+PTAG(1010,'CLOSE 110',K.white,K.ink,540,286),o+.55,'pop',{c:[680,1010],d:.24});s_(o+.58,'pop_ui',.7);
HEAD(0,[[['पण',T],['सकाळी',q0],['उघडला',w(64)]],[['₹100',o,'k'],['ला',o+.3,'k']]]);}
// ---- 9. म्हणून दिवसाची कॅन्डल, हिरवी
T=w(67);PAGE(T);{const d=w(68),k0=w(69),g=w(70);
ADD(t=>SHB(560,480,1,pr(t,k0,.4,'out'),hx('#fffdf8',K.green,pr(t,g,.28))),-1,'none',{live:1});
ADD(BUB(300,860,'100 → 110',K.ink,330,1,54),k0,'pop',{c:[300,860],d:.24});s_(k0,'pop_ui',.7);
ADD(t=>DIAL(470,1420,.72,pr(t,d,.42,'back'),1),-1,'none',{live:1});s_(d+.2,'thock',.9);s_(g,'chime_up',.35);
HEAD(0,[[['दिवसाची',d],['CANDLE',k0]],[['हिरवी',g,'gk']]]);}
// ---- 10. म्हणजे, खोटं कोणीच बोलत नाही
T=w(71);PAGE(T,'up');{const k0=w(73),n=w(75);
ADD(SHA(560,440),-1,'none');ADD(SHB(1070,440),-1,'none');
ADD(TICKG(290,900,1.15),k0,'draw',{d:.3});ADD(TICKG(290,1330,1.15),n,'draw',{d:.3});s_(k0,'marker',.8);s_(n,'marker',.8);
HEAD(0,[[['खोटं',w(72)]],[['कोणीच',k0,'gk'],['नाही',n,'gk']]]);}
// ---- 11. एक दाखवतो गल्ली, दुसरा दाखवतो पूर्ण शहर (one zoom out)
T=w(76);PAGE(T);{const a=w(79),e=w(82)+.3;
ADD(t=>MAPC(640,t<a?0:E.inout(clamp((t-a)/(e-a)))),-1,'none',{live:1});ADD(TX(470,1490,'काल्पनिक नकाशा',34,K.grey),-1,'none');
s_(a,'swish',.8);s_(e-.1,'thock',.8);
HEAD(a-.02,[[['एक',T+.02],['दाखवतो',w(77)]],[['गल्ली',w(78),'k']]]);
HEAD(0,[[['दुसरा',a],['दाखवतो',w(80)]],[['पूर्ण',w(81),'k'],['शहर',w(82),'k']]]);}
// ---- 12. मग कोण काय बघतं?
T=w(83);PAGE(T);{ADD(GR(1560),-1,'none');
[[230,TRD,K.gd,84],[470,SELLER,K.red,85],[710,INV,TEAL,86]].forEach(([x,F,k,i],j)=>{ADD(t=>F(x,1552,1.3,{mood:'think',blink:bl(t,37.6+j*.12)}),-1,'none',{live:1});ADD(TX(x,870,'?',170,k),w(i),'stamp',{c:[x,815],d:.22});s_(w(i),'pop_ui',.6)});
HEAD(0,[[['मग',T+.02],['कोण',w(84)]],[['काय',w(85),'k'],['बघतं?',w(86),'k']]]);}
// ---- 13. three rows, same weight
T=w(87);PAGE(T);{const r=[w(88),w(92),w(95)];
ADD(t=>GG(0,0,1,WHO3(r.map(x=>pr(t,x,.3)),[[pr(t,w(90),.2),1],[pr(t,w(93),.2),1],[pr(t,w(97),.2),pr(t,w(98),.2)]]).join('')),-1,'none',{live:1});
r.forEach(x=>s_(x,'thock',.8));[90,93,97,99].forEach(i=>s_(w(i),'pop_ui',.5));
HEAD(0,[[['साधारणपणे',T+.05]]]);HEAD(r[1]-.02,[[['INTRADAY',r[0],'k']]],364);HEAD(r[2]-.02,[[['SWING',r[1],'k']]],364);HEAD(0,[[['LONG',r[2],'k'],['TERM',w(96),'k']]],364);}
// ---- 14. मागचे भाव बघून पुढचा अंदाज = technical analysis. खात्री नाही (45.4 - 52.1)
T=w(100);PAGE(T,'up');{const a=w(101),e=w(103)+.25,f=w(104),g=w(105),X=554,y=AXY;
ADD(CARDP(100,600,740,760,[720,860,1000,1140].map(q=>L(130,q,810,q,3,'#e4ddcc')).join(''))+TAPE(470,600,-3),-1,'none');
ADD(t=>{const [d,q,n]=along(AXP,pr(t,a,e-a,'inout'));return ARR(pts([...d,q]),K.blue,15)+AXP.slice(0,n+1).map(z=>C(z[0],z[1],13,K.white,7)).join('')+(t<f?PENC(q[0]+6,q[1]-8,.72,24):'')},a,'none',{live:1});s_(a,'pencil',.8);
ADD(TX(300,1325,'मागचे भाव',46,K.gt),w(102),'fade');ADD(L(X,650,X,1270,6,K.ink,'stroke-dasharray="4 20"')+TX(X,1325,'आज',46),e,'fade');
ADD(t=>{const q=pr(t,f,.6,'inout');return `<clipPath id="fu"><rect x="${X}" y="600" width="${270*q}" height="760"/></clipPath><path clip-path="url(#fu)" d="M${X} ${y(108)} Q${X+110} ${y(116)} ${X+236} ${y(119)} M${X} ${y(108)} Q${X+110} ${y(102)} ${X+236} ${y(97)}" fill="none" stroke="${K.grey}" stroke-width="11" stroke-linecap="round" stroke-dasharray="4 24"/>`},f,'none',{live:1});s_(f,'pencil',.6);
ADD(TX(X+190,y(108)+46,'?',150,K.red),g,'stamp',{c:[X+190,y(108)],d:.22});s_(g,'pop_ui',.8);
ADD(Rr(118,1428,720,120,24,K.ink)+Rr(110,1420,720,120,24,K.gold,8)+TX(470,1500,'मागचे भाव → पुढचा अंदाज',52),w(107),'rise',{c:[470,1480],d:.26,out:w(111)-.02,od:.15});s_(w(107),'swish',.5);
ADD(STAMP(470,1490,'खात्री नाही',1.5,-5).replace('x="-130"','x="-195"').replace('width="260"','width="390"'),w(112),'stamp',{c:[470,1490],d:.24});s_(w(112)+.04,'stamp',.9);s_(w(109),'thock',.9);
HEAD(f-.02,[[['मागचे',a],['भाव',w(102)]],[['बघून',w(103),'k']]]);
HEAD(w(107)-.02,[[['पुढचा',f]],[['अंदाज',g,'k']]]);
HEAD(w(109)-.02,[[['यालाच',w(107)]],[['म्हणतात',w(108)]]]);
HEAD(w(111)-.02,[[['TECHNICAL',w(109)]],[['ANALYSIS',w(110),'k']]]);
HEAD(0,[[['अंदाज',w(111)]],[['खात्री',w(112),'rk'],['नाही',w(113),'rk']]]);}
// ---- 15. disclaimer (calm, no sounds of its own)
T=w(114);PAGE(T);{ADD(GR(1440)+DIAL(470,1080,.95,.5,0),-1,'none');
HEAD(0,[[['हा',T+.02],['सल्ला',w(115)],['नाही',w(116),'rk']],[['फक्त',w(117),'k'],['माहिती',w(118),'k']]]);for(let i=SFX.length;i--;)if(SFX[i].t>T+.1&&SFX[i].type==='marker')SFX.splice(i,1);}
// ---- 16. आता तुम्ही सांगा
T=w(119);PAGE(T);{const s=w(121),Lh=[[-110,-240],[-150,-310]],Rh=[[110,-240],[150,-310]];
ADD(GR(1600)+'',-1,'none');ADD(t=>{const q=pr(t,w(120),.34,'back');return TRD(465,1592,2,{l:mix(IL,Lh,q),r:mix(IR,Rh,q),blink:bl(t,54.85)})},-1,'none',{live:1});s_(w(120),'swish',.6);
HEAD(0,[[['आता',T+.02]],[['तुम्ही',w(120),'k'],['सांगा',s,'k']]]);}
// ---- 17. तुम्ही कोणता चार्ट बघता?
T=w(122);PAGE(T);{ADD(SHA(560,440,0),-1,'none');ADD(SHB(1070,440,0),-1,'none');ADD(TX(300,1330,'?',210,K.red),w(125),'stamp',{c:[300,1260],d:.22});s_(w(125),'pop_ui',.8);
HEAD(0,[[['तुम्ही',T+.02],['कोणता',w(123)]],[['CHART',w(124),'k'],['बघता?',w(125)]]]);}
// ---- 18. मिनिट की दिवस? comment, follow (56.1 - 60)
T=w(126);PAGE(T);{const d=w(128),cm=w(129),li=w(130),a=w(131),u=w(132),f=w(133),G=['मि','नि','ट',' ','की',' ','दि','व','स','?'];
ADD(t=>{const q=t<d?lerp(.5,0,pr(t,T+.05,.35,'back')):t<cm?pr(t,d,.38,'back'):lerp(1,.5,pr(t,cm,.35,'inout')),z=pr(t,cm,.4,'inout');return DIAL(470,lerp(1080,930,z),lerp(1.02,.86,z),q,1)},-1,'none',{live:1,out:u-.06,od:.12});
s_(T+.25,'thock',1);s_(d+.2,'thock',1);
ADD(t=>{const k0=Math.floor(clamp((t-li)/.5)*10),on=k0>0;return Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1384,on?G.slice(0,k0).join('')+(k0<10||Math.floor(t*4)%2?'|':''):'Comment…',46,on?K.ink:K.grey,'start')+Rr(690,1338,130,64,32,K.green,6)+TX(755,1382,'POST',32,'#fff')},cm,'rise',{live:1,c:[470,1370]});for(let i=0;i<7;i++)s_(li+i*.07,'tick',.6);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),cm+.15,'rise',{c:[300,1545]});
ADD(CARDP(100,600,740,600,TX(470,690,'उद्या · DAY 06',46,K.gt)+TX(470,810,'TREND',110)+TX(470,1160,'कसा ओळखायचा?',74))+TAPE(470,600,-3),u-.06,'drop',{c:[470,900]});s_(u-.06,'paper_rustle',.8);
const WV=[[150,1020],[240,930],[310,980],[420,860],[490,920],[590,1020],[660,970],[790,1060]];
ADD(t=>{const [e,q]=along(WV,pr(t,u+.15,1,'inout'));return ARR(pts([...e,q]),K.blue,16)},u+.15,'none',{live:1});
ADD(t=>{const on=t>f+.1;return GG(315,1662,br(t,f+.1,.25),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},cm+.25,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(cm-.02,[[['मिनिट',T+.02,'k']],[['की',w(127)],['दिवस?',d,'k']]]);
HEAD(a-.02,[[['COMMENT',cm],['मध्ये',cm+.3]],[['लिहा',li,'k']]]);
HEAD(0,[[['उद्यासाठी',u]],[['FOLLOW',f,'gk'],['करा',w(134)]]]);}
// ---- 19. end card: who looks at which, worth saving
T=60;PAGE(T,'up');{const T19=T;
[0,1,2].forEach(i=>{ADD(GG(98,144,.79,WHO3([0,1,2].map(j=>j===i?1:-1),[[1,1],[1,1],[1,1]]).join('')),T+.45+i*.22,'rise',{c:[470,700+i*260],d:.32,k:[[T+2.1+i*.5,.25,{s:1.045}],[T+2.35+i*.5,.3,{s:1}]]});s_(T+.45+i*.22,'thock',.7);s_(T+2.1+i*.5,'tick',.5)});
ADD(TX(470,1425,'@mr.sachinx191',56),T+1.3,'rise',{c:[470,1415]});ADD(TX(470,1490,'COMMENT: मिनिट की दिवस?',46,K.gt)+TX(470,1552,'उद्या: Trend कसा ओळखायचा?',44),T+1.5,'rise',{c:[470,1520]});
ADD(TX(470,1620,'हा सल्ला नाही, फक्त माहिती',38)+TX(470,1668,'Source: NSE Technical Analysis Module, Zerodha Varsity',26,K.grey),T+1.7,'fade');
HEAD(0,[[['1 मिनिट',T+.2],['की',T+.2]],[['1 दिवस?',T+.35,'k']]]);}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
}
