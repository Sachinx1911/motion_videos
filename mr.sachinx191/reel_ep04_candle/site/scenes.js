const CURSOR='';
// ep04 "एक Candle काय सांगते?" (@mr.sachinx191). Look: Paper Market. Page engine copied from ep03; art = paper.js.
// Rules: every element at cue-0.12 s, one paper page per idea (new page slides over the old one, no hard cuts), nothing right of x 860 in y 880-1700.
// Whisper put words that follow a pause inside that pause: moved to where the sound really starts (gap ends measured in vo_t, below -34 dB)
Object.entries({"3":0.95,"7":2.35,"9":2.89,"10":3.35,"14":4.95,"17":6.01,"23":8.04,"26":9.07,"28":9.71,"29":10.28,"30":10.83,"34":12.19,"36":13.05,"38":13.9,"40":14.61,"43":15.82,"45":16.77,"47":17.38,"48":17.8,"51":19.35,"53":19.96,"56":21.08,"58":21.99,"59":22.24,"60":22.88,"62":23.51,"63":24.17,"68":25.87,"74":27.75,"76":29.12,"80":30.54,"84":31.88,"85":32.55,"89":33.84,"90":34.47,"91":35.39,"95":37.01,"98":38.6,"99":39.14,"101":40.04,"103":40.88,"104":41.2,"106":42.01,"108":42.6,"111":43.51,"113":44.32,"116":45.24,"119":46.71,"122":48.12,"124":49.05,"126":49.64,"128":50.56,"130":51.49}).forEach(([i,v])=>{WT[i]=v});for(let i=1;i<WT.length;i++)if(WT[i]<=WT[i-1])console.error("WT order",i,SW[i],WT[i-1],WT[i]);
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 04/20',34),-1,'none');return PG}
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

// colour a -> b
const hx=(a,b,q)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),clamp(q))).toString(16).padStart(2,'0')).join('');
const CX=735,PT=[[395,YV(100)],[430,YV(106)],[455,YV(103)],[492,YV(120)],[520,YV(111)],[545,YV(98)],[572,YV(90)],[602,YV(102)],[625,YV(110)]];
const at=u=>{const i=Math.min(PT.length-2,Math.floor(u)),q=u-i;return [lerp(PT[i][0],PT[i+1][0],q),lerp(PT[i][1],PT[i+1][1],q)]};   // point on the day's path
const BY=v=>1450-(v-90)*26;                                     // big candle page
const LG=[[170,1130],[290,990],[410,1050],[530,860],[650,920],[770,730]];
const QY=v=>1140-(v-90)*36;                                     // quiz candle
const HL=(x,a,z)=>`<line x1="${x}" y1="${a}" x2="${x}" y2="${z}" stroke="#f7c44a" stroke-width="58" stroke-linecap="round"/>`;
const LV=(y,x1,x2)=>LVL(y,x1,x2);

function buildScenes(){
const END=56.2;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
let T;
// ---- 1. ही एक कॅन्डल. हिच्यात चार भाव लपलेत. वाचता येतात तुम्हाला? (wax candle turns into the chart candle)
PAGE(0);{const m=c('हिच्यात'),n=c('चार भाव'),b=c('भाव लपलेत'),w=c('वाचता'),y=c('तुम्हाला साधा'),l=c('लपलेत');
ADD(GR(1580),-1,'none');
ADD(t=>{const x=lerp(465,600,pr(t,m+.1,.5,'inout'));
 if(t<m+.16)return WAX(465,1560,1.25,t<m?1+.05*Math.sin(t*9)+.03*Math.sin(t*23):Math.max(0,1-(t-m)/.16));
 const q=pr(t,m+.16,.42,'inout'),X=lerp(x,640,pr(t,w,.35,'inout')),tp=lerp(830,BY(110),q),bt=lerp(1556,BY(100),q),hw=lerp(122,125,q);
 return L(X,lerp(770,BY(120),q),X,tp,lerp(12,20,q))+L(X,bt,X,lerp(bt,BY(90),q),20)+(q<1?`<ellipse cx="465" cy="1568" rx="210" ry="20" fill="url(#hat)" opacity="${1-q}"/>`:'')+
  Rr(X-hw+11,tp+11,hw*2,bt-tp,12,K.ink)+Rr(X-hw,tp,hw*2,bt-tp,lerp(24,12,q),hx('#fbe7b4',K.green,q),9)+`<rect x="${X+hw*.42}" y="${tp+8}" width="${hw*.5}" height="${bt-tp-16}" fill="url(#hat)" opacity=".5"/>`},-1,'none',{live:1});
ADD(t=>{const q=clamp((t-m)/.7);return ARR(`M465 ${740-q*90} q-26 -40 0 -76 q26 -36 0 -74`,K.grey,9,`opacity="${(1-q)*.7}"`)},m+.08,'none',{live:1,out:m+.7,od:.05});
s_(.05,'pencil',.4);s_(m,'swish',.7);s_(m+.5,'thock',.8);
[120,110,100,90].forEach((v,i)=>{const t0=n+i*.17;ADD(LV(BY(v),366,i%3?470:585)+PTAG(BY(v),'?',K.gold),t0,'pop',{c:[220,BY(v)],d:.24,out:w-.02,od:.15});s_(t0,'pop_ui',.6)});
ADD(t=>TRD(260,1570,1.75,{mood:'think',r:mix(IR,[[104,-250],[60,-330]],pr(t,w+.15,.35,'back')),blink:bl(t,2.9)}),w,'fromL',{live:1,d:.4});s_(w,'swish',.6);
ADD(TX(255,770,'?',170,K.red),y,'stamp',{c:[255,720],d:.22});s_(y,'pop_ui',.8);
HEAD(w-.02,[[['1',-1],['CANDLE',-1,'k']],[['4',n],['भाव',b,'k']]]);
HEAD(0,[[['वाचता',w],['येतात',c('येतात')]],[['तुम्हाला?',y,'k']]]);}
// ---- 2. साधा लाइन ग्राफ दाखवतो, फक्त बंद भाव
T=c('साधा');PAGE(T-.04);{const l=c('लाइन'),d=c('दाखवतो'),f=c('फक्त बंद'),b=c('बंद भाव'),v=c('भाव पण');
ADD(CARDP(100,560,740,720,[720,840,960,1080,1200].map(y=>L(130,y,810,y,3,'#d8d2c4')).join('')+TX(135,625,'LINE GRAPH · उदाहरण',34,K.grey,'start'))+TAPE(470,560,-3),-1,'none');
ADD(t=>{const u=5*pr(t,l-.15,.95,'inout'),k0=Math.min(4,Math.floor(u)),q=u-k0,px=lerp(LG[k0][0],LG[k0+1][0],q),py=lerp(LG[k0][1],LG[k0+1][1],q);
 return (u>0?ARR(pts([...LG.slice(0,k0+1),[px,py]]),K.blue,14):'')+LG.map((p,i)=>{if(i>u+.02)return '';const g=clamp((t-b-i*.07)/.14);return C(p[0],p[1],16+8*g+7*Math.sin(Math.PI*g),g>0?K.gold:K.white,8)}).join('')+(t<b?PENC(px+6,py-8,.8,28):'')},-1,'none',{live:1});
s_(l-.12,'pencil',.8);LG.forEach((_,i)=>s_(b+i*.07,'tick',.6));
ADD(PTAG(1440,'प्रत्येक ठिपका = बंद भाव',K.gold,K.ink,130,680,50),b+.05,'rise',{c:[470,1440],d:.24});ADD(ARR('M530 1390 Q560 1140 534 900 m-26 34 l26 -34 l24 36',K.ink,9),b+.15,'draw',{d:.3});
ADD(TX(470,1590,'फक्त 1 भाव',64),v,'stamp',{c:[470,1570],d:.22});s_(v+.05,'thock',.9);
HEAD(d-.02,[[['साधा',T+.02]],[['LINE GRAPH',l,'k']]]);
HEAD(0,[[['दाखवतो',d],['फक्त',f]],[['बंद भाव',b,'k']]]);}
// ---- 3. पण दिवसात भाव किती वर गेला, किती खाली आला? (one dot under the lens)
T=c('पण');PAGE(T-.04);{const u=c('किती वर'),w=c('वर गेला'),d=c('किती खाली'),k0=c('खाली आला'),a=c('आला ते');
ADD(C(481,1012,372,K.ink)+C(470,1000,372,K.white,13)+P('M735 1262 L838 1372','none',40),-1,'none');
ADD(ARR('M112 1100 L290 1130 L470 1000 L640 1062 L828 936',K.blue,16)+LV(1000,150,790)+C(470,1000,50,K.gold,11)+TX(265,970,'बंद भाव',46,K.grey),-1,'none',{c:[470,1000],k:[[0,.01,{s:.55}],[T+.1,.45,{s:1},'out']]});
ADD(t=>{const q=pr(t,w-.02,.45);return ARR(`M470 925 V${lerp(900,705,q)} m-46 50 l46 -50 l46 50`,K.green,22)},w-.02,'none',{live:1});s_(w,'swish',.7);
ADD(t=>{const q=pr(t,k0-.02,.45);return ARR(`M470 1075 V${lerp(1100,1295,q)} m-46 -50 l46 50 l46 -50`,K.red,22)},k0-.02,'none',{live:1});s_(k0,'swish',.7);
ADD(TX(648,800,'किती वर?',48,K.green),w,'rise',{c:[648,790],d:.24});ADD(TX(648,1225,'किती खाली?',44,K.red),k0,'rise',{c:[648,1215],d:.24});
ADD(t=>TRD(240,1690,.72,{mood:t>a?'think':'',r:mix(IR,[[100,-250],[128,-330]],pr(t,u-.1,.3,'back')),blink:bl(t,7.6)}),-1,'none',{live:1});
ADD(TX(590,1590,'LINE GRAPH सांगत नाही',44,K.gt),a,'rise',{c:[590,1580],d:.24});
HEAD(0,[[['दिवसात',c('दिवसात')],['भाव',c('भाव किती वर'),'k']]]);
HEAD(d-.02,[[['किती',u],['वर?',w,'gk']]],364);HEAD(0,[[['किती',d],['खाली?',k0,'rk']]],364);}
// ---- 4. ते दाखवते कॅन्डल (dot opens into a candle)
T=c('ते दाखवते');PAGE(T-.06);{const d=c('दाखवते'),k0=c('कॅन्डल समजा'),Y=v=>1400-(v-90)*26;
ADD(L(465,620,465,1500,5,K.grey,'stroke-dasharray="4 20"')+LV(Y(105),150,390)+C(270,Y(105),44,K.gold,10)+PTAG(1580,'LINE: 1 भाव',K.white,K.ink,120,310,44),-1,'none');
ADD(t=>{const q=pr(t,d,.55,'out'),h=v=>105+(v-105)*q;return q<.02?C(660,Y(105),44,K.gold,10):CN(660,{o:h(100),c:h(110),h:h(120),l:h(90)},Y,{w:lerp(44,92,q),sw:18,f:hx(K.gold,K.green,q)})},-1,'none',{live:1});s_(d,'swish',.7);
ADD(PTAG(1580,'CANDLE: 4 भाव',K.gold,K.ink,490,350,42),k0,'stamp',{c:[665,1580],d:.22});s_(k0+.05,'thock',.9);
HEAD(0,[[['ते',T],['दाखवते',d]],[['CANDLE',k0,'k']]]);}
// ---- 5. one day = one candle: path, tags and candle grow together (10.2 - 22.7 s)
T=c('समजा');PAGE(T-.04,'up');{const T5=T,day=c('दिवसाची'),sh=c('शेअर उघडला शंभर'),
 p=[c('शंभर रुपयांना'),c('एकशे वीसला'),c('नव्वदला हा'),c('एकशे दहाला')],n=[c('ओपन सगळ्यात'),c('हाय'),c('लो'),c('क्लोज ओपन ते')],
 go=[0,c('सगळ्यात वर'),c('सगळ्यात खाली'),c('आणि बंद')],V=[['OPEN',100],['HIGH',120],['LOW',90],['CLOSE',110]];
 const U=t=>t<go[1]?0:t<go[2]?3*pr(t,go[1]+.15,p[1]-go[1]+.1,'inout'):t<go[3]?3+3*pr(t,go[2]+.12,p[2]-go[2]+.1,'inout'):6+2*pr(t,go[3]+.12,p[3]-go[3]+.1,'inout');
ADD(L(364,1540,840,1540,6)+TX(470,1650,'उदाहरण · 1 दिवस = 1 candle',38,K.grey),-1,'none');
ADD(t=>SUN(at(U(t))[0],1540,.62*(1+.05*Math.sin(t*5))),-1,'none',{live:1});
V.forEach(([nm,v],i)=>{const y=YV(v),nx=i<3?go[i+1]:99;
 ADD(LV(y,364,CX-(i%3?20:100)),p[i],'fade',{d:.2});
 ADD(t=>{const a=t<p[i]?0:t<n[i]?1:2,s=1+.09*Math.sin(Math.PI*clamp((t-(a===2?n[i]:p[i]))/.26))*(a?1:0);return GG(220,y,s,GG(-220,-y,1,PTAG(y,a===0?'?':a===1?String(v):nm+' '+v,a&&t<nx?K.gold:K.white,a?K.ink:K.grey)))},T5+.12+i*.08,'pop',{live:1,c:[220,y],d:.22});
 s_(T5+.12+i*.08,'pop_ui',.35);s_(p[i],'pop_ui',.8);s_(n[i]+.03,'thock',1);if(i)s_(go[i]+.12,'pencil',.6)});
ADD(`<rect x="${CX-85}" y="${YV(110)}" width="170" height="230" rx="12" fill="none" stroke="${K.grey}" stroke-width="7" stroke-dasharray="6 20" stroke-linecap="round"/>`,-1,'none',{out:p[3],od:.2});
ADD(CAL(500,800,.62,'दिवस','1',K.gold,150),day-.05,'drop',{c:[500,800],out:sh,od:.2});s_(day,'paper_rustle',.6);
ADD(t=>{const u=U(t),hi=Math.min(...PT.slice(0,Math.floor(u)+1).map(a=>a[1]),at(u)[1]),lo=Math.max(...PT.slice(0,Math.floor(u)+1).map(a=>a[1]),at(u)[1]),k0=Math.floor(u),q=pr(t,p[3]+.05,.7,'inout'),o=YV(100);
 const path=u>0?ARR(pts([...PT.slice(0,k0+1),at(u)]),K.blue,11):'';
 return path+(hi<o-6?L(CX,o,CX,hi,14):'')+(lo>o+6?L(CX,o,CX,lo,14):'')+(q>0?CN(CX,{o:100,c:100+10*q,h:120,l:90}):L(CX-85*pr(t,p[0],.3),o,CX+85*pr(t,p[0],.3),o,12))+C(...at(u),17+3*Math.sin(t*6),K.gold,7)},p[0],'none',{live:1});
HEAD(sh,[[['एका',c('एका')],['दिवसाची',day,'k']],[['CANDLE',c('कॅन्डल शेअर'),'k']]]);
HEAD(c('वर गेला एकशे')-.02,[[['उघडला',c('उघडला शंभर')],['₹100',p[0]]],[['OPEN',n[0],'k']]]);
HEAD(c('खाली आला नव्वदला')-.02,[[['सगळ्यात',c('वर गेला एकशे')],['वर',c('वर गेला एकशे')],['₹120',p[1]]],[['HIGH',n[1],'k']]]);
HEAD(c('बंद झाला एकशे')-.02,[[['सगळ्यात',c('खाली आला नव्वदला')],['खाली',c('खाली आला नव्वदला')],['₹90',p[2]]],[['LOW',n[2],'k']]]);
HEAD(0,[[['बंद',c('बंद झाला एकशे')],['झाला',c('झाला एकशे')],['₹110',p[3]]],[['CLOSE',n[3],'k']]]);}
// ---- 6. ओपन ते क्लोज = बॉडी, बारीक रेषा = विक
T=c('ओपन ते');PAGE(T);{const T6=T,te=c('ते क्लोज'),cl=c('क्लोज हा'),h=c('हा जाड'),j=c('जाड'),b=c('बॉडी'),y=c('या बारीक'),r=c('बारीक'),z=c('रेषा'),w=c('विक'),o=c('आणि या');
ADD(GR(1580),-1,'none');
[[r,BY(120),BY(110)],[z,BY(100),BY(90)]].forEach(([t0,a,e])=>{ADD(t=>HL(610,a,lerp(a+1,e,pr(t,t0,.38,'inout'))),t0,'none',{live:1});s_(t0,'marker',.9)});
ADD(t=>GG(610,BY(105),1+.06*Math.sin(Math.PI*clamp((t-j)/.4)),GG(-610,-BY(105),1,CN(610,DAY1,BY,{w:125,sw:20,f:hx(K.green,'#a9d8bb',pr(t,o,.3))}))),-1,'none',{live:1});
ADD(LV(BY(100),366,475)+PTAG(BY(100)+20,'OPEN'),T+.12,'pop',{c:[220,BY(100)],out:o,od:.18});s_(T+.12,'pop_ui',.7);
ADD(LV(BY(110),366,475)+PTAG(BY(110)-20,'CLOSE'),cl,'pop',{c:[220,BY(110)],out:o,od:.18});s_(cl,'pop_ui',.7);
ADD(ARR(`M430 ${BY(100)-8} H400 V${BY(110)+8} H430`,K.gd,12),h,'draw',{d:.35,out:o,od:.18});s_(h,'pencil',.5);
ADD(TX(610,BY(105)+20,'BODY',64,'#fff'),b,'stamp',{c:[610,BY(105)],d:.22,out:o,od:.18});s_(b+.05,'stamp',.9);
[115,95].forEach((v,i)=>{ADD(PTAG(BY(v),'WICK',K.gold),w+i*.1,'pop',{c:[220,BY(v)],d:.22});ADD(ARR(`M366 ${BY(v)} H556 m-30 -22 l30 22 l-30 22`,K.ink,9),w+.05+i*.1,'draw',{d:.2});s_(w+i*.1,'thock',.8)});
HEAD(h-.02,[[['OPEN',T+.03],['ते',te],['CLOSE',cl]]]);
HEAD(o-.02,[[['हा',h],['जाड',j,'k'],['भाग',c('भाग')]],[['BODY',b,'gk']]]);
HEAD(0,[[['या',y],['बारीक',r,'k'],['रेषा',z]],[['WICK',w,'k']]]);}
// ---- 7. मेणबत्तीच्या वातीसारख्या
T=c('मेणबत्तीच्या');PAGE(T-.02);{const v=c('वातीसारख्या');
ADD(GR(1580),-1,'none');
ADD(t=>WAX(265,1560,1.08,0,t>v?1:0),-1,'none',{live:1});
ADD(t=>CN(660,DAY1,q=>1530-(q-90)*28,{w:104,sw:18,hl:t>v?1:0}),-1,'none',{live:1});s_(v,'marker',.9);
ADD(TX(265,700,'वात',62),v,'pop',{c:[265,690]});ADD(TX(520,660,'WICK',62),v+.16,'pop',{c:[520,640]});ADD(ARR('M320 818 Q440 700 590 760 m-36 -24 l36 24 l-30 30',K.gd,12),v+.02,'draw',{d:.32});s_(v+.16,'pop_ui',.6);
HEAD(0,[[['मेणबत्तीच्या',T+.02]],[['वातीसारख्या',v,'k']]]);}
// ---- 8. मग रंग कसा ठरतो?
T=c('मग रंग');PAGE(T-.02);{const r=c('रंग'),k0=c('कसा');const Y=v=>1300-(v-90)*21;
ADD(GR(1580),-1,'none');
ADD(t=>CN(465,DAY1,Y,{w:105,f:hx(K.green,K.white,pr(t,r-.1,.3)),sw:18}),-1,'none',{live:1});
ADD(POT(230,1570,1.05,K.green,'हिरवी'),r,'drop',{c:[230,1500]});ADD(POT(700,1570,1.05,K.red,'लाल'),r+.12,'drop',{c:[700,1500]});s_(r+.08,'thock',.8);s_(r+.2,'thock',.8);
ADD(TX(465,Y(105)+58,'?',170,K.red),k0,'stamp',{c:[465,Y(105)],d:.22});s_(k0,'pop_ui',.8);
HEAD(0,[[['मग',T+.02],['रंग',r,'k']],[['कसा',k0],['ठरतो?',c('ठरतो')]]]);}
// ---- 9. क्लोज ओपनच्या वर = हिरवी, खाली = लाल
T=c('क्लोज ओपनच्या वर');PAGE(T-.02);{const T9=T,Y=v=>1370-(v-90)*24,a=[T,c('क्लोज ओपनच्या खाली')],op=[c('ओपनच्या वर'),c('ओपनच्या खाली')],mv=[c('वर तर'),c('खाली तर')],f=[c('हिरवी क्लोज'),c('लाल म्हणजे')];
ADD(L(462,640,462,1580,5,K.grey,'stroke-dasharray="4 20"')+TX(470,1660,'O = OPEN · C = CLOSE · बहुतेक charts वर',34,K.grey),-1,'none');
[[275,100,112,'हिरवी',K.green,'CLOSE वर'],[655,112,100,'लाल',K.red,'CLOSE खाली']].forEach(([x,o,e,nm,g,sub],i)=>{
 ADD(t=>{const q=pr(t,mv[i]-.1,.5,'inout'),cc=lerp(o,e,Math.max(.12,q)),up=e>o,z=pr(t,f[i],.25);
  return CN(x,{o,c:cc,h:118,l:90},Y,{w:80,f:hx(K.white,g,z)})+Rr(x-172,Y(o)-34,72,68,14,K.white,6)+TX(x-136,Y(o)+18,'O',46)+(q>.02?Rr(x-172,Y(cc)-34,72,68,14,K.gold,6)+TX(x-136,Y(cc)+18,'C',46)+(q>.3?ARR(`M${x+116} ${Y(o)} V${Y(cc)} m-24 ${up?28:-28} l24 ${up?-28:28} l24 ${up?28:-28}`,g,14):''):'')},a[i]+(i?0:-1),i?'pop':'none',{live:1,c:[x,1100],d:.26});
 if(i)s_(a[i],'pop_ui',.7);s_(mv[i],'swish',.7);
 ADD(TX(x,1570,sub,42),mv[i],'rise',{c:[x,1560],d:.24});ADD(Rr(x-150,1420,300,92,20,g,7)+TX(x,1484,nm,56,'#fff'),f[i],'stamp',{c:[x,1466],d:.22});s_(f[i]+.05,'stamp',.9)});
HEAD(a[1]-.02,[[['CLOSE',T+.02],['ओपनच्या',op[0]],['वर',mv[0]]],[['हिरवी',f[0],'gk']]],250,84);
HEAD(0,[[['CLOSE',a[1]],['ओपनच्या',op[1]],['खाली',mv[1]]],[['लाल',f[1],'rk']]],250,84);}
// ---- 10. म्हणजे हिरवी कॅन्डल दिसली, की उद्या भाव वाढणार? नाही.
T=c('म्हणजे हिरवी');PAGE(T-.02);{const g=c('हिरवी कॅन्डल'),k0=c('कॅन्डल दिसली'),d=c('दिसली'),u=c('उद्या भाव'),b=c('भाव वाढणार'),v=c('वाढणार'),n=c('नाही कॅन्डल'),Y=q=>1130-(q-94)*17;
ADD(CARDP(100,620,740,620,[760,880,1000,1120].map(y=>L(130,y,810,y,3,'#d8d2c4')).join(''))+TAPE(470,620,-3)+GR(1670),-1,'none');
ADD(CN(320,{o:100,c:112,h:117,l:96},Y,{w:70}),g,'pop',{c:[320,900],d:.28});s_(g,'pop_ui',.8);ADD(TX(320,1205,'आज',46),d,'fade');
ADD(`<rect x="560" y="760" width="180" height="300" rx="20" fill="rgba(240,180,41,.16)" stroke="${K.ink}" stroke-width="7" stroke-dasharray="6 20" stroke-linecap="round"/>`+TX(650,1205,'उद्या',46),u,'pop',{c:[650,910],d:.26});s_(u,'pop_ui',.7);
ADD(TX(650,965,'?',170,K.red),v,'stamp',{c:[650,905],d:.22});s_(v,'thock',.7);
ADD(t=>TRD(250,1662,.84,{mood:t>n?'think':'',r:mix(IR,[[96,-250],[124,-330]],pr(t,u,.32,'back')-pr(t,n,.3,'inout')),blink:bl(t,35.9,37.7)}),-1,'none',{live:1});
ADD(GG(610,1500,1,Rr(-240,-70,480,130,40,K.white,8)+TX(0,18,'भाव वाढणार?',58)),b,'pop',{c:[420,1500],d:.24,out:n-.02,od:.08});
ADD(STAMP(610,1490,'नाही',1.45,-6),n,'stamp',{c:[610,1490],d:.22});s_(n+.06,'stamp',1);XA(n+.04,650,910,150);
HEAD(u-.02,[[['म्हणजे',T+.02],['हिरवी',g,'gk']],[['CANDLE',k0],['दिसली',d]]]);
HEAD(0,[[['उद्या',u,'k'],['भाव',b]],[['वाढणार?',v]]]);}
// ---- 11. कॅन्डल सांगते, काय झालं. पुढे काय होणार, ते नाही.
T=c('कॅन्डल सांगते');PAGE(T);{const s0=c('सांगते'),j=c('झालं पुढे'),f=c('पुढे'),k0=c('काय होणार'),h=c('होणार'),n=c('नाही हा');
const LK=[[0,.01,{x:190}],[f-.06,.36,{x:0}]];
ADD(CARDP(100,640,360,760,CN(280,DAY1,v=>1240-(v-90)*17,{w:62})),-1,'none',{c:[0,0],k:LK});
ADD(TX(280,1345,'काय झालं',56),c('काय झालं'),'rise',{c:[0,0],d:.24,k:LK});ADD(TICKG(280,1510,1.1),j,'draw',{c:[0,0],d:.25,k:LK});s_(j,'marker',.8);s_(j+.1,'click',.7);
ADD(CARDP(484,640,360,760),f-.06,'fromR',{d:.36});s_(f-.05,'paper_rustle',.8);
ADD(TX(664,1345,'पुढे काय?',54),k0,'rise',{c:[664,1335],d:.24});ADD(TX(664,900,'?',150,K.red),k0+.06,'stamp',{c:[664,850],d:.22});s_(k0+.06,'pop_ui',.7);
ADD(t=>{const q=pr(t,h,.6,'inout');return `<clipPath id="dq"><rect x="520" y="900" width="${290*q}" height="340"/></clipPath><path clip-path="url(#dq)" d="M540 1190 Q600 1040 660 1100 T790 940" fill="none" stroke="${K.grey}" stroke-width="8" stroke-dasharray="4 24" stroke-linecap="round"/>`},h,'none',{live:1});
HEAD(f-.02,[[['CANDLE',T+.03],['सांगते',s0]],[['काय',c('काय झालं')],['झालं',j,'gk']]]);
HEAD(0,[[['पुढे',f],['काय',k0],['होणार',h]],[['ते',c('ते नाही')],['नाही',n,'rk']]]);XA(n,664,1510,54);}
// ---- 12. हा सल्ला नाही, फक्त माहिती (still page, no effects)
T=c('हा सल्ला');PAGE(T-.02);{
ADD(GR(1500)+CN(465,DAY1,v=>1440-(v-90)*23,{w:105,sw:18}),-1,'none');
HEAD(0,[[['हा',T+.02],['सल्ला',c('सल्ला')],['नाही',c('नाही फक्त')]],[['फक्त',c('फक्त माहिती')],['माहिती',c('माहिती')]]]);}
// ---- 13. आता तुम्ही सांगा
T=c('आता');PAGE(T);{const y=c('तुम्ही'),z=c('सांगा');
ADD(GR(1580),-1,'none');
ADD(t=>TRD(465,1570,1.6,{l:mix(IL,[[-110,-240],[-150,-310]],pr(t,y,.32,'back')),r:mix(IR,[[110,-240],[150,-310]],pr(t,y,.32,'back')),blink:bl(t,44.95)}),-1,'none',{live:1});
ADD(CARDP(170,590,600,250,TX(470,775,'QUIZ',170,K.gd))+TAPE(470,590,-3),T+.14,'drop',{c:[470,715]});s_(T+.16,'thock',.9);s_(y,'swish',.5);
HEAD(0,[[['आता',T+.02]],[['तुम्ही',y,'k'],['सांगा',z,'k']]]);}
// ---- 14. शेअर उघडला शंभरला, बंद झाला नव्वदला. कॅन्डल हिरवी, की लाल? (the answer is never shown)
T=c('शेअर उघडला शंभरला');PAGE(T+.02);{const o=c('उघडला शंभरला'),h=c('शंभरला'),b=c('बंद झाला नव्वदला'),n=c('नव्वदला कॅन्डल'),k0=c('कॅन्डल हिरवी की'),g=c('हिरवी की'),ki=c('की लाल'),r=c('लाल कमेंटमध्ये');
ADD(GR(1580)+TX(470,1665,'उदाहरण',38,K.grey),-1,'none');
ADD(t=>{const a=pr(t,o,.3),q=pr(t,b,n-b+.1,'inout'),w=pr(t,n+.05,.3);return q<=0?L(650-112*a,QY(100),650+112*a,QY(100),14):CN(650,{o:100,c:100-10*q,h:100+4*w,l:100-10*q-3.5*w},QY,{w:112,f:K.white,sw:18})},o,'none',{live:1});s_(o,'pencil',.5);s_(b,'pencil',.7);
[[h,'OPEN 100',100],[n,'CLOSE 90',90]].forEach(([t0,x,v])=>{ADD(LV(QY(v),350,530)+PTAG(QY(v),x,K.gold),t0,'pop',{c:[220,QY(v)],d:.24});s_(t0+.03,'thock',.9)});
ADD(TX(650,1000,'?',190,K.ink),k0,'stamp',{c:[650,935],d:.22});s_(k0,'pop_ui',.8);
ADD(POT(240,1570,.98,K.green,'हिरवी'),g,'drop',{c:[240,1500],d:.28});ADD(TX(465,1520,'की',70),ki,'fade',{d:.15});ADD(POT(690,1570,.98,K.red,'लाल'),r,'drop',{c:[690,1500],d:.28});s_(g+.08,'thock',.9);s_(r+.08,'thock',.9);
HEAD(k0-.02,[[['उघडला',o],['₹100',h,'k']],[['बंद',b],['झाला',c('झाला नव्वदला')],['₹90',n,'k']]]);
HEAD(0,[[['CANDLE',k0]],[['हिरवी',g,'gk'],['की',ki],['लाल?',r,'rk']]]);}
// ---- 15. CTA: comment + follow
T=c('कमेंटमध्ये');PAGE(T-.02);{const T15=T,li=c('लिहा'),a=c('आणि उद्यासाठी'),u=c('उद्यासाठी'),f=c('फॉलो'),W='हिरवी की लाल?',G=['हि','र','वी',' ','की',' ','ला','ल','?'];
ADD(GG(116,190,.8,LV(QY(100),350,530)+LV(QY(90),350,530)+PTAG(QY(100),'OPEN 100')+PTAG(QY(90),'CLOSE 90')+CN(650,{o:100,c:90,h:104,l:86.5},QY,{w:112,f:K.white,sw:18})+TX(650,1000,'?',190,K.ink)),-1,'none',{out:u-.08,od:.12});
HEAD(a,[[['COMMENT',T+.02],['मध्ये',T+.12]],[['लिहा',li,'k']]]);
ADD(t=>{const k0=Math.floor(clamp((t-li)/.5)*9),on=k0>0;return Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1384,on?G.slice(0,k0).join('')+(k0<9||Math.floor(t*4)%2?'|':''):'Comment…',46,on?K.ink:K.grey,'start')+Rr(690,1338,130,64,32,K.green,6)+TX(755,1382,'POST',32,'#fff')},-1,'none',{live:1});for(let i=0;i<7;i++)s_(li+i*.07,'tick',.6);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),T+.2,'rise',{c:[300,1545]});
ADD(CARDP(100,640,740,480,TX(500,750,'उद्या · DAY 05',46,K.gt)+TX(530,880,'1 मिनिट',88)+TX(530,1000,'की 1 दिवस?',88))+TAPE(470,640,-3),u-.06,'drop',{c:[470,880]});s_(u-.06,'paper_rustle',.8);
ADD(t=>{const m=lerp(10*60,16*60,pr(t,u,1.6,'inout'));return CLOCK(205,890,.52,m/60,m%60)},u-.06,'drop',{live:1,c:[470,880]});
ADD(t=>{const on=t>f+.1,p=on?1+.07*Math.sin(Math.PI*clamp((t-f-.1)/.25)):1;return GG(315,1662,p,Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},T+.3,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(0,[[['उद्यासाठी',u]],[['FOLLOW',f,'gk'],['करा',c('करा')]]]);}
// ---- 16. end card (the full candle, worth saving)
T=52.2;PAGE(T,'up');{const T16=T,Y=v=>1210-(v-90)*20;
ADD(t=>{const q=pr(t,T16+.35,.5,'out'),h=v=>105+(v-105)*q;return q<.02?'':CN(610,{o:h(100),c:h(110),h:h(120),l:h(90)},Y,{w:85,sw:16})},T+.35,'none',{live:1});s_(T+.4,'swish',.6);s_(T+.8,'thock',.9);s_(T+.8,'sub',.6);
[['OPEN',100],['HIGH',120],['LOW',90],['CLOSE',110]].forEach(([n,v],i)=>{const t0=T+.8+i*.14;ADD(LV(Y(v),366,v%30?515:595),t0,'fade');ADD(t=>PTAG(Y(v),n+' '+v,t>T16+2.1+i*.42&&t<T16+2.1+(i+1)*.42||t>T16+3.78?K.gold:K.white),t0,'pop',{live:1,c:[220,Y(v)],d:.22});s_(t0,'pop_ui',.5);s_(T+2.1+i*.42,'tick',.5)});
ADD(TX(470,1400,'@mr.sachinx191',60),T+1.2,'rise',{c:[470,1385]});ADD(TX(470,1480,'COMMENT: हिरवी की लाल?',44,K.gt)+TX(470,1530,'(Open 100, Close 90)',34,K.gt),T+1.4,'rise',{c:[470,1490]});
ADD(TX(470,1610,'हा सल्ला नाही, फक्त माहिती',38)+TX(470,1662,'Source: NSE Technical Analysis Module · आकडे उदाहरण',26,K.grey),T+1.6,'fade');
HEAD(0,[[['एक',T+.25],['CANDLE',T+.25]],[['काय सांगते?',T+.4,'k']]]);}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
}
