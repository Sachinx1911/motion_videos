const CURSOR='';
// ep08 "फक्त Price वाचा" (@mr.sachinx191). Look: Paper Market, idea = a tug of war. Page engine copied from ep07; art = paper.js.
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
  ADD(()=>Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 08/20',34),-1,'none',{nf:1});return PG}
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
const STK=(x,y,s,o={},r=0)=>{const pq=o.pale||0,H=(w,c,op)=>op>0?`<path d="M0 0 V312 M-42 4 H42 V58 H-42Z" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`:'',g=o.gl??1;   // the hammer sticker: hl 0..1 halo, pale 0..1, gl 0..1 paper edge
 return GG(x,y,s,`<g opacity="${1-.5*pq}">`+H(104,'#f7c44a',o.hl||0)+H(70,K.ink,g)+H(58,K.white,g)+SHP('h',{gl:0,f:hx(K.green,PALE,pq)})+'</g>',r)};
const EXS=()=>ADD(TX(420,164,'उदाहरण',34,K.grey),-1,'none',{nf:1});
const step=(t,a)=>a.reduce((v,[t0,t1,x,e])=>t<t0?v:lerp(v,x,E[e||'inout'](clamp((t-t0)/(t1-t0)))),a[0][2]);   // value through key times [from,to,value,ease]
const one=(d,i,x,w,Y)=>MINI([d[i]],x+i*w,w,Y,8);
const VF=(y0,k)=>v=>y0-(v-100)*k,FR8=FLAT8.map(([a,b,c,d])=>[d,b+1,c+1,a]).reverse();
const flat1=(i,Y)=>i<4?one(FLAT8,i,120,80,Y):one(FR8,i-4,540,80,Y);                                        // flat chart, 8 candles, the 5th place stays free
const pull=(t,a,b)=>clamp((t-a)/.25)*clamp((b-t)/.3+1);                                                       // 0..1 while a team pulls
// a live match page: V(t) price, B / S pull of the teams, cd(t) = candle or null
const LIVEM=(V,B,S,o={})=>{const oo={live:1,...(o.out?{out:o.out,od:.2}:{})};
 ADD(START8(),-1,'none',o.out?{out:o.out,od:.2}:{});ADD(LTAG(170,YR(100),'100'),-1,'none',o.out?{out:o.out,od:.2}:{});
 ADD(TX(655,640,'BUYERS',46,K.green)+TX(705,1600,'SELLERS',46,K.red),-1,'none',o.out?{out:o.out,od:.2}:{});
 ADD(t=>ROPE(RX8,600-B(t)*48,1560),-1,'none',oo);
 ADD(t=>GG(0,-3*Math.abs(Math.sin(t*13))*B(t),1,BTEAM(B(t),{blink:bl(t,...(o.blink||[]))})),-1,'none',oo);
 ADD(t=>GG(0,3*Math.abs(Math.sin(t*13))*S(t),1,STEAM(S(t),{blink:bl(t,...(o.blink||[]).map(x=>x+.7))})),-1,'none',oo);
 if(o.cd)ADD(t=>{const d=o.cd(t);return d?CN(CX8,d,YR,{w:72,sw:15}):''},-1,'none',oo);
 ADD(t=>{const v=V(t);return PFLAG(RX8,YR(v),String(Math.round(v)))},o.f0??-1,o.f0?'pop':'none',{...oo,c:[RX8,YR(100)],d:.24})};
const FALLX=150,FALLW=78;

function buildScenes(){
const END=73.5;window.END=END;
stage().insertAdjacentHTML('beforebegin',PAPER_DEFS);
const br=(t,a,d=.3,k=.07)=>1+k*Math.sin(Math.PI*clamp((t-a)/d));   // one small swell on a word
const hop=(t,a,b)=>t<a||t>b?0:Math.abs(Math.sin((t-a)*7))*16;
// ---- 1. दोन candles, एक महत्त्वाची, दुसरी नाही, असं का? (0 - 5.7)
PAGE(0);{const g=w(10),hl=w(6),pl=w(8);
EXS();
const S1=(x0,x1,i)=>ADD(t=>{const q=pr(t,g-.05,.35,'inout'),sw=9*Math.exp(-t*2.6)*Math.cos(t*9+i)*(i?-1:1)+1.1*Math.sin(t*2.2+i*2);return STK(lerp(x0,x1,q),lerp(820,860,q),lerp(1.45,1.1,q)*br(t,i?w(7):w(5),.35,.06),{hl:i?0:pr(t,hl,.3),pale:i?pr(t,pl,.35):0},t>w(2)-.05&&t<w(5)?sw*(1-pr(t,w(2)-.05,.2)):t<w(2)?sw:1.1*Math.sin((t-w(5))*2.2+i*2)*pr(t,w(5),.3))},-1,'none',{live:1});
S1(270,200,0);S1(670,740,1);s_(.02,'thock',.8);s_(w(1),'thock',.6);
[820,912,1274].forEach((y,i)=>ADD(t=>L(100,y,lerp(100,840,pr(t,w(2)+i*.12,.4)),y,6,K.grey,'stroke-dasharray="4 20"'),w(2)+i*.12,'none',{live:1,out:w(5)-.05,od:.15}));s_(w(2),'pencil',.6);
ADD(t=>GG(470,1090,br(t,w(4),.35,.14),TX(0,40,'=',190,K.gt)),w(3),'stamp',{live:1,c:[470,1090],d:.22,out:w(5)-.05,od:.15});s_(w(3),'pop_ui',.8);
s_(hl,'marker',.8);s_(pl,'swish',.5);
ADD(t=>GG(470,1640,1.25,BOY(0,0,1,{mood:'think',r:mix(IR,[[84,-220],[34,-296]],pr(t,g+.05,.3,'back')),blink:bl(t,5.5)})),g,'rise',{live:1,c:[470,1500],d:.28});
ADD(t=>GG(470,910,br(t,w(11)+.25,.3,.06),TX(0,90,'?',260,K.red)),w(11)-.05,'stamp',{live:1,c:[470,910],d:.2});s_(w(11)-.05,'pop_ui',.9);
HEAD(w(2)-.02,[[['दोन',-1]],[['CANDLES',-1,'k']]]);
HEAD(w(5)-.02,[[['दिसायला',w(2)]],[['अगदी',w(3),'k'],['सारख्या',w(4),'k']]]);
HEAD(w(7)-.02,[[['एक',w(5),'k'],['महत्त्वाची',w(6),'k']]]);
HEAD(g-.02,[[['दुसरी',w(7)]],[['फारशी',w(8),'rk'],['नाही',w(9),'rk']]]);
HEAD(0,[[['असं',g,'k'],['का?',w(11),'k']]]);}
const ZIG=[[110,1230],[190,1080],[270,1180],[370,880],[450,1020],[560,760],[640,930],[730,700],[820,820]];
// ---- 2. उत्तर price मध्येच आहे (5.6 - 7.1)
{const T=w(12);PAGE(T);const e=w(13)+.35,n=t=>8*E.inout(clamp((t-T-.12)/(e-T-.12)));
EXS();ADD(GRD(1500),-1,'none');
ADD(t=>P(pts(CUT(ZIG,Math.max(.02,n(t)))),'none',14),T+.1,'none',{live:1});s_(T+.2,'pencil',.8);
ADD(t=>{const u=7*clamp((t-w(13)+.1)/1),p=ENDP(ZIG,u);return LENS(p[0],p[1],1.25)},w(13)-.1,'pop',{live:1,c:ZIG[0],d:.22});s_(w(13)-.05,'swish',.6);
HEAD(0,[[['उत्तर',T+.02]],[['PRICE मध्येच',w(13),'k'],['आहे',w(14)]]]);}
// ---- 3. फक्त price वाचणं (7.1 - 8.5): the boy reads a book with a price line in it
{const T=w(15);PAGE(T);const PA=[[-280,110],[-220,40],[-170,80],[-110,-10],[-40,50]],PB=[[40,90],[100,10],[160,60],[220,-10],[280,30]],r=w(17);
ADD(GRD(1640),-1,'none');
ADD(t=>BOY(470,1636,1.75,{l:[[-100,-200],[-96,-150]],r:[[100,-200],[96,-150]],blink:bl(t,7.75,8.3)}),-1,'none',{live:1});
ADD(t=>GG(470,1330+4*Math.sin(t*3),.92,BOOK(0,0,1)+`<path d="M-290 -30 Q-150 -76 -20 -8 V160 Q-150 106 -290 152Z M290 -30 Q150 -76 20 -8 V160 Q150 106 290 152Z" fill="${K.white}"/>`+P(pts(CUT(PA,Math.max(.02,4*pr(t,w(16)-.05,.45,'inout')))),'none',11)+(t>w(16)+.35?P(pts(CUT(PB,Math.max(.02,4*pr(t,w(16)+.35,.5,'inout')))),'none',11):'')),-1,'none',{live:1});s_(w(16)-.05,'pencil',.9);
HEAD(0,[[['फक्त',T+.02]],[['PRICE',w(16),'k'],['वाचणं',r,'k']]]);}
// ---- 4. म्हणजे PRICE ACTION (8.5 - 9.7)
{const T=w(18);PAGE(T);const n=t=>5+3*E.inout(clamp((t-T-.1)/.75));
EXS();ADD(GRD(1500),-1,'none');
ADD(t=>{const q=8*pr(t,w(20)-.05,.45,'inout');return q>.02?GLOW(pts(CUT(ZIG,q)),'#f7c44a',40,.8):''},w(20)-.05,'none',{live:1});s_(w(20),'marker',.8);
ADD(t=>P(pts(CUT(ZIG,n(t))),'none',14),-1,'none',{live:1});s_(T+.15,'pencil',.7);
ADD(t=>{const p=ENDP(ZIG,n(t));return PENC(p[0],p[1]-4,.8,-14+3*Math.sin(t*9))},-1,'none',{live:1});
HEAD(0,[[['म्हणजे',T+.02]],[['PRICE',w(19),'k'],['ACTION',w(20),'k']]]);}
// ---- 5. the match: 100 -> 90 -> 102 (9.7 - 17.0)
{const T=w(21);PAGE(T,'up');const a=w(25)+.12,b=w(28)+.22,c=w(30)+.1,d=w(33)+.22,e=w(34),f=w(36)+.12;
const V=t=>step(t,[[0,.01,100],[a,b,90],[c,d,99.4],[e,f,102,'out']])+(t>w(23)&&t<w(36)?.16*Math.sin(t*15):0),B=t=>Math.max(.18*pr(t,T,.3),pull(t,c,f)),S=t=>Math.max(.12*pr(t,T,.3),pull(t,a,b));
EXS();
ADD(t=>GG(170,YR(90),br(t,w(27),.35,.12),LTAG(0,0,'90',t<c?RESC:K.white)),w(26),'pop',{live:1,c:[170,YR(90)],d:.22});s_(w(26),'thock',.7);
LIVEM(V,B,S,{f0:w(23),blink:[10.9,13.2,16.2],cd:t=>t<a?null:{o:100,h:Math.max(100,V(t)),l:t<b?Math.min(100,V(t)):90,c:t>f?102:V(t)}});s_(w(23),'pop_ui',.8);
ADD(t=>TX(655,1150,'OPEN',64*br(t,w(24)+.1,.3,.1),K.gt),w(24),'rise',{live:1,c:[655,1130],d:.22,out:a-.02,od:.12});s_(w(24),'tick',.7);
px(a,100,b,90);s_(b-.05,'thock',.9);px(c,90,d,99);px(e,99,f,102,'o');s_(f,'thock',.9);s_(f+.05,'chime_up',.35);
ADD(t=>GG(CX8,YR(102)-52,br(t,f+.2,.35,.08),TX(0,0,'CLOSE 102',52,K.gt)),w(35),'rise',{live:1,c:[CX8,YR(102)-60],d:.22});
HEAD(w(25)-.02,[[['समजा,',T+.02],['शेअर',w(22)]],[['100 ला',w(23),'k'],['उघडला',w(24),'k']]],226,84);
HEAD(w(29)-.02,[[['SELLERS नी',w(25),'rk']],[['90 पर्यंत',w(26)],['खाली',w(27)],['ओढला',w(28)]]],226,76);
HEAD(w(34)-.02,[[['पण',w(29)],['BUYERS नी',w(30),'gk']],[['परत',w(31)],['वर',w(32)],['आणला',w(33)]]],226,84);
HEAD(0,[[['बंद',w(34)]],[['102 ला',w(35),'k']]],226,84);}
// ---- 6. लहान body, लांब wick, घसरणीनंतर दिसली (17.0 - 20.6)
{const T=w(37);PAGE(T);const m=w(42),q=t=>pr(t,m-.05,.42,'inout'),TA=(y,tx,t0,x1)=>{ADD(t=>L(x1,y,lerp(x1,636,pr(t,t0,.2)),y,8),t0,'none',{live:1,out:m-.08,od:.12});ADD(t=>GG(740,y,br(t,t0+.25,.3,.07),Rr(-100,-50,200,100,20,K.gold,8)+TX(0,20,tx,58)),t0+.05,'pop',{live:1,c:[740,y],d:.22,out:m-.08,od:.12});s_(t0,'pop_ui',.8)};
EXS();
FALL8.forEach((_,i)=>{const t0=m+.12+i*.09;ADD(one(FALL8,i,FALLX,FALLW,VD),t0,'drop',{c:[FALLX+i*FALLW,VD(FALL8[i][0])],d:.18});if(i%2===0)s_(t0,'tick',.6)});
ADD(t=>ARP(330,1330,560,1470+8*Math.sin(t*8),K.red,26,pr(t,m+.35,.35)),m+.35,'none',{live:1});px(m+.18,104,m+.81,97,'l7');
ADD(t=>{const y=lerp(862,1410,pr(t,w(40)-.03,.5,'inout'));return t<m-.05?`<path d="M470 862 V${y}" stroke="#f7c44a" stroke-width="80" stroke-linecap="round"/>`:''},w(40)-.03,'none',{live:1});s_(w(40),'marker',.9);
ADD(t=>{const k=q(t);return STK(lerp(470,735,k),lerp(700,VD(99),k),lerp(2.3,.62,k)*br(t,w(37)+.1,.35,.05),{gl:k,hl:pr(t,w(43),.25)},lerp(1.2*Math.sin(t*2.6),1.6*Math.sin(t*3),k))},-1,'none',{live:1});s_(m-.03,'swish',.7);s_(w(43),'marker',.6);
TA(770,'BODY',w(38),604);TA(1120,'WICK',w(41),530);
HEAD(w(39)-.02,[[['लहान',T+.02,'k']],[['BODY',w(38)]]]);
HEAD(m-.02,[[['खाली',w(39)]],[['लांब',w(40),'k'],['WICK',w(41),'k']]]);
HEAD(0,[[['घसरणीनंतर',m,'rk']],[['दिसली',w(43)]]]);}
// ---- 7. तर हा HAMMER (20.6 - 21.6)
{const T=w(44);PAGE(T);const h=w(46);
ADD(GRD(1510),-1,'none');ADD(t=>STK(240,740,2.1*br(t,h+.1,.25,.05),{gl:0},t>h+.08?-5*Math.exp(-(t-h-.08)*7)*Math.cos((t-h)*22):0),-1,'none',{live:1});
ADD(t=>GG(650,1350,1,HTOOL(0,-450,1.5,0),step(t,[[0,.01,16],[h-.18,h+.08,0,'in'],[h+.08,h+.3,5,'out'],[h+.3,h+.55,1]])),T+.12,'rise',{live:1,c:[650,1200],d:.26});s_(h+.08,'thock',1);s_(h+.08,'step',.8);
HEAD(0,[[['तर',T+.02],['हा',w(45)]],[['HAMMER',h,'k']]]);}
// ---- 8. open, close जवळपास सारखेच -> DOJI (21.6 - 25.4)
{const T=w(47);PAGE(T);const x=w(52),V=t=>step(t,[[0,.01,100],[T+.15,w(48)-.05,107],[w(48),w(49),93],[w(49)+.05,w(50)+.3,100.2]])+(t>w(50)+.3&&t<x?.18*Math.sin(t*15):0),hi=t=>t<w(48)-.05?Math.max(100,V(t)):107,lo=t=>t<w(48)?100:t<w(49)?Math.min(100,V(t)):93;
EXS();
LIVEM(V,t=>Math.max(.3,pull(t,T+.15,w(48)-.05),pull(t,w(49),w(50)+.2)),t=>Math.max(.3,pull(t,w(48),w(49)),pull(t,w(49),w(50)+.2)*.6),{out:x-.05,blink:[22.6,24.1]});
ADD(t=>t<x?CN(CX8,{o:100,h:hi(t),l:lo(t),c:t>w(50)+.3?100.3:V(t)},YR,{w:72,sw:15}):'',T+.1,'none',{live:1});
px(T+.15,100,w(48)-.02,107,w(49),93,w(50)+.3,100);s_(w(50)+.3,'thock',.8);
ADD(t=>GG(CX8,YR(107)-46,br(t,w(50),.35,.07),TX(0,0,'OPEN = CLOSE',42,K.gt)),w(49)+.1,'rise',{live:1,c:[CX8,YR(107)-46],d:.22,out:x-.05,od:.15});s_(w(49)+.1,'pop_ui',.6);
ADD(TX(655,1440,'?',190,K.red),w(51),'stamp',{c:[655,1380],d:.2,out:x-.05,od:.12});s_(w(51),'pop_ui',.8);
ADD(t=>{const k=pr(t,x,.36,'inout');return GG(lerp(CX8,470,k),lerp(879,760,k),lerp(1.45,2.1,k)*br(t,w(53)+.05,.35,.06),SHP('l',{gl:0}),1.5*Math.sin((t-x)*4))},x,'none',{live:1});s_(x,'swish',.7);s_(w(53),'stamp',.7);
HEAD(x-.02,[[['OPEN,',T+.02],['CLOSE',w(48)]],[['जवळपास',w(49),'k'],['सारखेच,',w(50),'k'],['तर?',w(51)]]],226,76);
HEAD(0,[[['ती',x]],[['DOJI',w(53),'k']]]);}
// ---- 9. जणू रस्सीखेच, बरोबरीत सुटलेली (25.4 - 27.7)
{const T=w(54);PAGE(T);const e=w(56);
ADD(t=>DRAW8(t<e?1.3*Math.sin((t-T)*6.5)*(1-.6*pr(t,e-.4,.4)):.25*Math.sin((t-e)*9)),-1,'none',{live:1});s_(w(55),'creak',.9);s_(w(55)+.55,'creak',.6);
ADD(t=>GG(470,800,br(t,w(57),.35,.05),STAMP(0,0,'बरोबरी',1.9,-6,K.gt)),e,'stamp',{live:1,c:[470,800],d:.22});s_(e+.05,'stamp',1);
HEAD(0,[[['जणू',T+.02],['रस्सीखेच',w(55),'k']],[['बरोबरीत',e],['सुटलेली',w(57)]]],226,84);}
// ---- 10. दोन्हीकडे लांब wick (27.7 - 29.2)
{const T=w(58);PAGE(T);const V=t=>step(t,[[0,.01,100],[T+.12,w(59)-.05,109],[w(59)-.02,w(60)+.1,91],[w(60)+.12,w(61)-.12,100.2]]);
EXS();LIVEM(V,t=>Math.max(.3,pull(t,T+.1,w(59))),t=>Math.max(.3,pull(t,w(59),w(60)+.1)),{blink:[28.9],cd:t=>({o:100,h:t<w(59)-.05?Math.max(100.2,V(t)):109,l:t<w(59)-.02?100:t<w(60)+.1?Math.min(100,V(t)):91,c:t>w(61)-.2?100.3:V(t)})});
px(T+.12,100,w(59)-.03,109,w(60)+.11,91,w(61)-.12,100);
ADD(LTAG(170,YR(109),'109'),w(59)-.08,'pop',{c:[170,YR(109)],d:.2});ADD(LTAG(170,YR(91),'91'),w(60)+.06,'pop',{c:[170,YR(91)],d:.2});s_(w(59)-.08,'tick',.7);s_(w(60)+.06,'tick',.7);
HEAD(0,[[['दोन्हीकडे',T+.02,'k']],[['लांब',w(59)],['WICK',w(60)]]],226,84);}
// ---- 11. LONG-LEGGED, DRAGONFLY, GRAVESTONE (29.2 - 33.3)
{const T=w(61);PAGE(T);const d=w(63),g=w(66),CR=(k,a,b,x,y,t0,out,r)=>ADD(t=>GG(x,y,1.45*br(t,t0+.3,.4,.03),SC8(0,0,k,a,b),r*Math.sin((t-t0)*2.5)),t0,'fromR',{live:1,d:.3,k:out?[[out,.26,{x:-1000},'in']]:null});
EXS();
CR('l','LONG','LEGGED',470,900,-1,d-.08,1);PG.parts[PG.parts.length-1].an='none';s_(T+.3,'thock',.6);
CR('d','DRAGON','FLY',280,960,d,g-.08,1);s_(d,'swish',.6);CR('g','GRAVE','STONE',280,960,g,0,1);s_(g,'swish',.6);
ADD(t=>ARP(385,730,385,940+8*Math.sin(t*9),K.red,18,pr(t,w(64),.25)),w(64),'none',{live:1,out:g-.12,od:.1});ADD(t=>ARP(385,920,385,710-8*Math.sin(t*9),K.green,18,pr(t,w(67),.25)),w(67),'none',{live:1});s_(w(64),'slash',.4);s_(w(67),'slash',.4);
ADD(t=>{const q=pr(t,w(65)-.05,.45,'out');return `<g transform="translate(${lerp(820,650,q)+10*Math.sin(t*5)} ${lerp(640,900,q)+12*Math.sin(t*7)}) scale(${1+.12*Math.sin(t*40)} 1)">`+DFLY(0,0,1.35,8)+'</g>'},w(65)-.05,'none',{live:1,out:g-.12,od:.1});s_(w(65),'flutter',.8);
ADD(t=>GG(670,1130,1.6*br(t,w(68)+.25,.35,.05),STONE(0,0,1)),w(68),'drop',{live:1,c:[670,1000],d:.24});s_(w(68)+.16,'thock',1);s_(w(68)+.16,'sub',.5);
HEAD(d-.02,[[['LONG-LEGGED',T+.02,'k']]],250,96);
HEAD(g-.02,[[['फक्त',d],['खाली',w(64)]],[['DRAGONFLY',w(65),'k']]]);
HEAD(0,[[['फक्त',g],['वर',w(67)]],[['GRAVESTONE',w(68),'k']]],250,90);}
// ---- 12. hammer चाच आकार: cut out of the paper (33.3 - 34.8)
{const T=w(69);PAGE(T);const c0=T+.15,c1=w(71)+.1,OL=[[380,1330],[352,960],[300,900],[300,770],[430,745],[560,770],[560,900],[508,960],[480,1330]];
ADD(t=>{const k=pr(t,c1,.3,'back');return STK(430,800-26*k,1.7*(1+.05*k),{gl:pr(t,c0,c1-c0,'inout')},-6*k+2*Math.sin(t*5)*k)},-1,'none',{live:1});
ADD(t=>{const u=8*clamp((t-c0)/(c1-c0)),p=ENDP(OL,u),q=ENDP(OL,Math.min(8,u+.3)),a=u>7.6?180:Math.atan2(q[1]-p[1],q[0]-p[0])*57.3+90,o=17*Math.abs(Math.sin(t*13));return GG(p[0],p[1],.9,`<g transform="rotate(${-o})">`+L(0,0,0,-130,16,'#9fb0b8')+`<ellipse cx="14" cy="56" rx="28" ry="42" fill="none" stroke="${K.red}" stroke-width="16"/></g><g transform="rotate(${o})">`+L(0,0,0,-130,16,'#9fb0b8')+`<ellipse cx="-14" cy="56" rx="28" ry="42" fill="none" stroke="${K.red}" stroke-width="16"/></g>`+C(0,-6,10,K.ink,3),a)},T+.08,'none',{live:1,out:c1+.05,od:.15});[0,.24,.48,.72].forEach(x=>s_(c0+x,'snip',.7));s_(c1,'pop_ui',.7);
HEAD(0,[[['आता',T+.02],['HAMMER',w(70),'k']],[['चाच',w(70)+.25],['आकार',w(71)]]]);}
// ---- 13. chart च्या मधोमध: फारसा अर्थ नाही (34.8 - 37.3)
{const T=w(72);PAGE(T);const m=w(73),Y=VF(1180,34);
EXS();[0,1,2,3,4,5,6,7].forEach(i=>{ADD(flat1(i,Y),T+.08+i*.05,'rise',{c:[470,1100],d:.2});if(i%2===0)s_(T+.08+i*.05,'tick',.5)});
ADD(t=>{const q=pr(t,m,.32,'out'),p=pr(t,w(76),.4);return STK(455,lerp(640,1000,q),lerp(1.25,.86,q)*br(t,w(74)+.05,.3,.07),{pale:p},lerp(-8,0,q)+1.4*Math.sin((t-m)*3))},m-.12,'fade',{live:1,d:.15});s_(m+.25,'thock',.8);s_(w(76),'swish',.5);
HEAD(w(75)-.02,[[['CHART च्या',T+.02]],[['मधोमध',m,'k'],['दिसला',w(74)]]]);
HEAD(0,[[['तर',w(75)],['फारसा',w(76)]],[['अर्थ',w(77),'rk'],['नाही',w(78),'rk']]]);}
// ---- 14. भाव पडत support जवळ आला, तिथे दिसला, buyers (37.3 - 41.7)
{const T=w(79);PAGE(T);const z=w(82),d=w(86),u=w(87),up=[[u-.02,.35,{y:-70}]];
EXS();
ADD(t=>{const q=pr(t,z-.02,.35);return `<clipPath id="zc8"><rect x="80" y="1100" width="${780*q}" height="400"/></clipPath><g clip-path="url(#zc8)">`+ZONE8()+'</g>'},z-.02,'none',{live:1,k:up});ADD(t=>GG(290,VD(91.75)+18,br(t,z+.35,.35,.08),TX(0,0,'SUPPORT',54)),z+.12,'rise',{live:1,c:[290,VD(92)],d:.2,k:up});s_(z,'marker',.8);
FALL8.forEach((_,i)=>{const t0=w(80)-.1+i*(w(83)-w(80))/7;ADD(one(FALL8,i,FALLX,FALLW,VD),t0,'drop',{c:[FALLX+i*FALLW,VD(FALL8[i][0])],d:.2,k:up});s_(t0,'tick',.55)});
ADD(t=>ARP(460,820,650,1010+8*Math.sin(t*8),K.red,26,pr(t,w(81),.35)),w(81),'none',{live:1,out:w(84),od:.2});px(w(80)-.04,102,w(83)-.04,95,'l7');
ADD(t=>{const q=pr(t,w(85)-.05,d+.05-w(85),'inout');return STK(lerp(600,735,q),lerp(620,VD(99),q),lerp(1.15,.62,q)*br(t,d+.1,.3,.1),{hl:pr(t,d+.08,.25)},lerp(-10,0,q)+1.5*Math.sin((t-d)*3)*q)},w(85)-.05,'fade',{live:1,d:.12,k:up});s_(w(85),'swish',.6);s_(d+.05,'thock',.9);s_(d+.12,'marker',.6);
ADD(GRD(1655,100,850),u,'fade',{d:.2});
[200,380,560,740].forEach((x,i)=>{const a=w(88)+i*.15,UP=[[-104,-286],[-128,-372]];ADD(t=>BUYR(x,1655-hop(t,a,a+.5),.46,i,{l:mix(IL,UP,pr(t,w(89)+i*.05,.3,'back')),r:mix(IR,UP.map(([p,q])=>[-p,q]),pr(t,w(89)+i*.05,.3,'back')),blink:bl(t,41.2+i*.1)}),a,'rise',{live:1,d:.26});s_(a,'step',.7)});
HEAD(w(84)-.02,[[['पण',T+.02],['भाव',w(80)],['पडत',w(81)]],[['SUPPORT जवळ',z,'gk'],['आला',w(83)]]],226,80);
HEAD(u-.02,[[['आणि',w(84)]],[['तिथे',w(85),'k'],['दिसला?',d,'k']]]);
HEAD(0,[[['तर',u],['BUYERS',w(88),'gk']],[['आले',w(89)],['असू',w(90)],['शकतात',w(91)]]],226,84);}
// ---- 15. candle तीच, फरक जागेचा (41.7 - 43.8)
{const T=w(92);PAGE(T);const a=w(94),b=w(95),Y=VF(1180,34);
EXS();
ADD(CARDP(100,540,740,470,GG(94,-130,.8,[0,1,2,3,4,5,6,7].map(i=>flat1(i,Y)).join(''))),-1,'none');
ADD(CARDP(100,1050,740,560,GG(94,425,.8,ZONE8()+TX(290,VD(91.75)+18,'SUPPORT',54)+FALL8.slice(2).map((q,i)=>one(FALL8,i+2,FALLX,FALLW,VD)).join(''))),-1,'none');
ADD(t=>GG(94,-130,.8,STK(455,1000,.86*br(t,w(93),.35,.12),{pale:pr(t,a,.3)},1.5*Math.sin(t*3))),-1,'none',{live:1});
ADD(t=>GG(94,425,.8,STK(735,VD(99),.62*br(t,w(93)+.1,.35,.14),{hl:pr(t,b,.3)},1.5*Math.sin(t*3+1))),-1,'none',{live:1});s_(w(93),'pop_ui',.7);
ADD(t=>GG(220,592,br(t,a+.25,.3,.08),TX(0,18,'मधोमध',46,K.grey)),a,'pop',{live:1,c:[220,592],d:.22});ADD(t=>GG(640,1112,br(t,b+.25,.3,.08),TX(0,18,'SUPPORT जवळ',46,K.gt)),b,'pop',{live:1,c:[640,1112],d:.22});s_(a,'swish',.4);s_(b,'marker',.8);s_(b+.05,'chime_up',.4);
HEAD(0,[[['CANDLE',T+.02],['तीच',w(93)]],[['फरक',a,'k'],['जागेचा',b,'k']]],226,84);}
// ---- 16. मग भाव नक्की वर जाईल? (43.8 - 46.3)
{const T=w(96);PAGE(T);const a=w(98),q0=w(100);
EXS();ADD(ZONE8()+FALL8.slice(2).map((q,i)=>one(FALL8,i+2,130-156,78,VD)).join(''),-1,'none');
ADD(t=>STK(555,VD(99),.62*br(t,w(97),.35,.08),{hl:1},1.6*Math.sin(t*3)),-1,'none',{live:1});
ADD(t=>{const q=pr(t,a,w(99)+.35-a,'inout'),n=Math.max(.02,q);return `<path d="M640 1190 L${lerp(640,775,n)} ${lerp(1190,850,n)}" fill="none" stroke="${K.green}" stroke-width="24" stroke-dasharray="34 28" stroke-dashoffset="${-(t-a)*40}" stroke-linecap="round"/>`},a,'none',{live:1});px(a,96,w(99)+.35,104,'l8');
ADD(t=>GG(745,735,br(t,q0+.25,.4,.08)*(1+.02*Math.sin(t*6)),TX(0,58,'?',190,K.red)),q0,'stamp',{live:1,c:[745,735],d:.2});s_(q0,'pop_ui',.9);
HEAD(0,[[['मग',T+.02],['भाव',w(97)]],[['नक्की',a,'k'],['वर',w(99),'k'],['जाईल?',q0]]]);}
// ---- 17. नाही. एक candle म्हणजे इशारा (46.3 - 48.5): only the yellow lamp
{const T=w(101);PAGE(T);const l=w(105);
ADD(GRD(1610),-1,'none');
ADD(t=>{return LIGHT8(300,980,1.12*br(t,l,.3,.05)*(1+.008*Math.sin((t-T)*9)),t>l)},T+.06,'rise',{live:1,c:[300,1300],d:.3});s_(l,'click',1);s_(l+.02,'chime_up',.3);
ADD(t=>STK(660,900,1.35*br(t,w(103)+.25,.3,.06),{hl:pr(t,l,.25)},-4+3*Math.sin(t*3)),w(102),'drop',{live:1,c:[660,1000],d:.26});s_(w(102)+.12,'thock',.7);
HEAD(0,[[['नाही.',T+.02],['एक',w(102)],['CANDLE',w(103)]],[['म्हणजे',w(104)],['इशारा',l,'k']]],226,84);}
// ---- 18. खात्री नाही (48.5 - 49.4)
{const T=w(106);PAGE(T);const n=w(107);
ADD(t=>GG(470,975,1,CARDP(-330,-235,660,470,TX(0,-45,'100%',150)+TX(0,115,'खात्री',120))+TAPE(0,-235,-3),2*Math.exp(-Math.max(0,t-n)*5)*Math.sin((t-n)*24)*(t>n?1:0)+.6*Math.sin(t*4)),-1,'none',{live:1});
ADD(STAMP(470,1010,'नाही',2.5,-9),n,'stamp',{c:[470,1010],d:.2});s_(n+.05,'stamp',1);s_(n+.05,'impact_bass',.4);
HEAD(0,[[['खात्री',T+.02]],[['नाही',n,'rk']]]);}
// ---- 19. पुढची candle ही बघावी लागते (49.4 - 51.1)
{const T=w(108);PAGE(T);const s0=w(109),U=[[-1,.01,{y:-180}]];
EXS();ADD(GRD(1560),-1,'none');ADD(ZONE8(),-1,'none',{k:U});
ADD(t=>STK(330,VD(99)-120,1.05,{hl:1},1.8*Math.sin(t*3)),-1,'none',{live:1,k:U});
ADD(t=>`<g opacity="${.75+.25*Math.sin((t-s0)*7)}">`+`<rect x="535" y="${VD(99)-190}" width="150" height="330" rx="12" fill="${K.white}" fill-opacity=".6" stroke="${K.ink}" stroke-width="8" stroke-dasharray="20 16" stroke-dashoffset="${-(t-s0)*50}"/></g>`,s0-.04,'pop',{live:1,c:[610,VD(99)-30],d:.24,k:U});s_(s0-.04,'pop_ui',.8);
ADD(t=>GG(610,VD(99)-25,br(t,w(111),.35,.12),TX(0,38,'?',110,K.red)),w(110),'stamp',{live:1,c:[610,VD(99)-25],d:.2,k:U});s_(w(110),'tick',.8);
ADD(t=>LENS(lerp(330,610,pr(t,w(109),.6,'inout')),VD(99)+20-180+6*Math.sin(t*4),1.35),T+.15,'fade',{live:1,d:.15,out:w(110)+.25,od:.2});
HEAD(0,[[['पुढची',T+.02,'k'],['CANDLE',s0,'k']],[['ही',s0+.3],['बघावी',w(110)],['लागते',w(111)]]],226,84);}
// ---- 20. disclaimer (calm, no sounds of its own)
{const T=w(112);PAGE(T);ADD(PINE(170,1440,1.7)+PINE(770,1440,1.4)+GRD(1440)+P('M250 1520 Q380 1470 480 1530 T720 1510','none',30)+`<path d="M250 1520 Q380 1470 480 1530 T720 1510" fill="none" stroke="#e3bd84" stroke-width="18" stroke-linecap="round"/>`+L(470,1440,470,1080,12),-1,'none');
ADD(t=>{const q=i=>9*Math.sin(t*4-i);return CLOUD(280+40*(t-T),720,1.2)+CLOUD(640+26*(t-T),850,.9)+P(`M476 1084 Q530 ${1084+q(0)} 640 ${1084+q(1.4)} L606 ${1130+q(1.2)} L640 ${1176+q(1.4)} Q530 ${1176+q(0)} 476 1176Z`,K.gold,8)},-1,'none',{live:1});
HEAD(0,[[['हा',T+.02],['सल्ला',w(113)],['नाही',w(114),'rk']],[['फक्त',w(115),'k'],['माहिती',w(116),'k']]]);for(let i=SFX.length;i--;)if(SFX[i].t>T+.1&&SFX[i].type==='marker')SFX.splice(i,1);}
// ---- 21. quiz: only the rope and four numbers, never the shape (52.9 - 63.2)
{const T=w(117);PAGE(T,'up');const u0=w(122)+.1,u1=w(124)+.25,d0=w(126),d1=w(127)+.35,k=w(131),pl=w(134),cm=w(137)-.03,li=w(138)-.25,G='Dragonfly की Gravestone?';
const V=t=>step(t,[[0,.01,100],[u0,u1,110],[d0,d1,100]])+(t>w(119)&&t<k&&!(t>u0&&t<d1)?.16*Math.sin(t*14):0);
LIVEM(V,t=>Math.max(.15,pull(t,u0,u1)),t=>Math.max(.12,pull(t,d0,d1)*.8),{out:k-.05,blink:[54.2,56.4,58.9]});ADD(TX(420,164,'उदाहरण',34,K.grey),-1,'none',{nf:1,out:pl-.05,od:.15});
ADD(LTAG(170,YR(110),'110'),w(123),'pop',{c:[170,YR(110)],d:.2,out:k-.05,od:.15});s_(w(123),'thock',.7);px(u0,100,u1,110);px(d0,110,d1,100);s_(d1-.05,'thock',.9);
// 100 च्या खाली गेलाच नाही: the empty rope below 100 is brushed over
ADD(t=>`<path d="M${RX8} ${YR(99)} V${lerp(YR(99),YR(90),pr(t,w(128),.45,'inout'))}" stroke="#f7c44a" stroke-width="70" stroke-linecap="round" opacity=".45"/>`,w(128),'none',{live:1,out:k-.05,od:.15});s_(w(128),'marker',.8);
const RT=[w(120)+.05,w(124)+.1,w(130),w(127)+.1],RW=[['OPEN',100],['HIGH',110],['LOW',100],['CLOSE',100]];
const mvx=t=>-390*pr(t,k-.02,.34,'inout')+175*pr(t,cm,.01),mvy=t=>-120*pr(t,k-.02,.34,'inout')-70*pr(t,cm,.01);
ADD(t=>`<g transform="translate(${mvx(t)} ${mvy(t)})" opacity="${t<cm-.05?1-pr(t,pl-.05,.15):pr(t,cm,.2)}">`+CARDP(530,860,310,470,RW.map(([a,b],i)=>{const q=pr(t,RT[i],.22,'back');return q<=0?'':TX(556,950+i*105,a,42,K.grey,'start')+GG(814,950+i*105,q*br(t,cm+.25+i*.12,.3,.1),TX(0,0,b,58,K.ink,'end'))}).join(''))+'</g>',w(119),'rise',{live:1,c:[685,1090],d:.24});RT.forEach(x=>s_(x,'pop_ui',.6));
ADD(t=>GG(685,975,br(t,w(133),.4,.06),CARDP(-155,-235,310,470,TX(0,85,'?',260,K.red)),1.2*Math.sin(t*4)),w(132)-.05,'pop',{live:1,c:[685,975],d:.24,out:pl-.05,od:.15});s_(w(132)-.05,'pop_ui',.9);
ADD(t=>GG(470,1650,.85,BOY(0,0,1,{mood:'think',r:mix(IR,[[84,-220],[34,-296]],pr(t,k+.2,.3,'back')),blink:bl(t,60.2)})),k+.05,'rise',{live:1,c:[470,1500],d:.26,out:pl-.05,od:.15});
[['DRAGONFLY',850,134],['GRAVESTONE',1170,136]].forEach(([tx,y,i])=>{ADD(t=>GG(470,y,br(t,w(i)+.3,.35,.03)*(1+.008*Math.sin(t*6+y)),PLATE(0,0,tx,'',K.white,680)),w(i),'rise',{live:1,c:[470,y],d:.24,out:cm-.05,od:.12});s_(w(i),'pop_ui',.8)});
ADD(t=>GG(470,1000,br(t,w(135)+.1,.3,.1),TX(0,30,'की',84,K.gt)),w(135),'pop',{live:1,c:[470,1000],d:.2,out:cm-.05,od:.12});s_(w(135),'tick',.7);
ADD(t=>{const k0=Math.floor(clamp((t-li)/.5)*G.length);return Rr(108,1448,740,104,52,K.ink)+Rr(100,1438,740,104,52,K.white,8)+C(156,1490,28,K.gold,6)+TX(200,1503,k0?G.slice(0,k0)+(k0<G.length?'|':''):'Comment…',35,k0?K.ink:K.grey,'start')+Rr(702,1458,122,64,32,K.green,6)+TX(763,1502,'POST',32,'#fff')},cm+.02,'rise',{live:1,c:[470,1490],d:.2});s_(li,'typing',.6);
HEAD(w(119)-.02,[[['आता',T+.02]],[['सांगा',w(118),'k']]],226,84);
HEAD(w(122)-.02,[[['शेअर',w(119)]],[['100 ला',w(120),'k'],['उघडला',w(121),'k']]],226,84);
HEAD(w(125)-.02,[[['110',w(122),'gk'],['पर्यंत',w(123),'gk']],[['चढला',w(124)]]],226,84);
HEAD(k-.02,[[['पण',w(125)],['बंद',w(126)],['100 लाच',w(127),'k']],[['खाली',w(128)],['गेलाच',w(129)],['नाही',w(130)]]],226,84);
HEAD(pl-.02,[[['ही',k],['कोणती',w(132)]],[['DOJI?',w(133),'k']]]);
HEAD(w(137)-.02,[[['DRAGONFLY,',pl],['की',w(135)]],[['GRAVESTONE?',w(136),'k']]],226,84);
HEAD(0,[[['COMMENT मध्ये',w(137)]],[['लिहा',w(138),'k']]]);}
// ---- 22. शून्यापासून शिकायचंय? (63.2 - 64.4)
{const T=w(139);PAGE(T);const a=w(140);
ADD(GRD(1600),-1,'none');
ADD(t=>GG(260,1360,br(t,T+.3,.35,.08),`<ellipse cx="0" cy="0" rx="125" ry="185" fill="none" stroke="${K.ink}" stroke-width="86"/><ellipse cx="0" cy="0" rx="125" ry="185" fill="none" stroke="${K.gold}" stroke-width="66"/>`),-1,'none',{live:1});s_(T+.3,'thock',.8);
ADD(t=>[0,1,2,3].map(i=>{const h=(i+1)*110*pr(t,T+.35+i*.08,.26,'back');return h<4?'':Rr(480+i*92,1600-h,92,h,4,['#f7d679','#f0c24f',K.gold,K.gd][i],7)}).join(''),T+.3,'none',{live:1});[0,1,2,3].forEach(i=>s_(T+.38+i*.08,'tick',.7));
ADD(t=>{const z=clamp((t-a+.05)/.62)*4,i=Math.min(3,Math.floor(z)),f=z-Math.floor(z),X=i=>i<0?440:526+i*92,Yy=i=>i<0?1600:1600-(i+1)*110,q=E.inout(f),x=z>=4?X(3):lerp(X(i-1),X(i),q),y=(z>=4?Yy(3):lerp(Yy(i-1),Yy(i),q))-(z>0&&z<4?40*Math.sin(Math.PI*f):0);return BOY(x,y,.62,{r:mix(IR,[[70,-270],[78,-350]],pr(t,a+.5,.25,'back'))})},T+.1,'rise',{live:1,c:[440,1500],d:.25});[0,1,2,3].forEach(i=>s_(a+.1+i*.155,'step',.8));
HEAD(0,[[['शून्यापासून',T+.02,'k']],[['शिकायचंय?',a]]]);}
// ---- 23. 20 दिवस, आज आठवा (64.4 - 67.1)
{const T=w(141);PAGE(T);const g=w(144),v=w(145);
for(let i=0;i<20;i++){const x=100+(i%5)*150+68,y=600+Math.floor(i/5)*168+74,t0=T+.12+i*.04;ADD(t=>DBOX(i,{f:i<7?hx(K.white,SUPC,pr(t,g+i*.04,.2)):i===7?hx(K.white,K.gold,pr(t,v,.2)):K.white,op:i>7?1-.55*pr(t,v,.3):1}),t0,'pop',{live:1,c:[x,y],d:.2,k:i===7?[[v,.18,{s:1.14}],[v+.2,.25,{s:1.04}]]:null});if(i%2===0)s_(t0,'tick',.5)}
for(let i=0;i<7;i+=2)s_(g+i*.04,'tick',.6);s_(v,'thock',.9);
ADD(t=>RNG(468,842,112+2*Math.sin(t*6),K.red,pr(t,v+.12,.4,'inout')),v+.1,'none',{live:1});s_(v+.12,'marker',.8);
ADD(t=>BOY(lerp(180,470,E.inout(clamp((t-T-.1)/(g-T)))),1640,.68,{walk:t>T+.1&&t<g+.1?t*11:0,r:mix(IR,[[84,-250],[60,-350]],pr(t,v,.3,'back')),blink:bl(t,66.7)}),-1,'none',{live:1});ADD(GRD(1640,90,850),-1,'none');
HEAD(g-.02,[[['20',T+.02,'k'],['दिवसांची',w(142),'k']],[['SERIES',w(143)]]],226,84);
HEAD(0,[[['आज',g]],[['आठवा',v,'k'],['दिवस',w(146),'k']]],226,84);}
// ---- 24. पहिल्या दिवसापासून बघा: the real covers of days 1-7 (67.1 - 68.5)
{const T=w(147);PAGE(T);
[2,3,4,5,6,7,1].forEach(i=>{const [x,y]=COVXY8(i),t0=T+.12+(i-1)*.07;ADD(COV(i,x,y,168,[-2,1,-1,2,-1,1,-1][i-1]),t0,'drop',{c:[x,y],d:.22,k:i===1?[[w(148),.25,{s:1.12}]]:[[w(148),.3,{o:.45}]]});if(i%2)s_(t0+.1,'thock',.6)});
ADD(t=>RNGR(192,800,118,186,pr(t,w(148)+.05,.4,'inout'),14),w(148)+.05,'none',{live:1});s_(w(148)+.05,'marker',.9);
ADD(t=>ARP(330,1010,300,1010,K.gold,1,0)+ARP(200,1420,820+8*Math.sin(t*8),1420,K.gold,34,pr(t,w(149),.3)),w(149),'none',{live:1});s_(w(149),'swish',.7);
HEAD(0,[[['पहिल्या',T+.02,'k']],[['दिवसापासून',w(148)],['बघा',w(149)]]],220,82);}
// ---- 25. follow, tomorrow's card (68.5 - 70.5)
{const T=w(150);PAGE(T);const f=w(153),n=w(151);
ADD(CARDP(100,600,740,700,TX(470,690,'उद्या · DAY 09',46,K.gt)+TX(470,800,'दुसरी CANDLE कोणाची?',58)+GG(350,890,1.05,SHP('h',{gl:0})))+TAPE(470,600,-3),-1,'none');
ADD(t=>`<rect x="525" y="880" width="130" height="290" rx="12" fill="${K.white}" stroke="${K.ink}" stroke-width="8" stroke-dasharray="20 16" stroke-dashoffset="${-(t-n)*50}"/>`+GG(590,1025,br(t,w(152),.35,.12),TX(0,38,'?',110,K.red)),n,'pop',{live:1,c:[590,1025],d:.24});s_(n,'pop_ui',.8);
ADD(C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start'),T+.2,'rise',{c:[300,1545]});
ADD(t=>{const on=t>f+.1;return GG(315,1662,br(t,f+.1,.25)*br(t,w(154)+.1,.3,.05),Rr(-215,-42,430,84,42,on?K.green:K.ink,7)+TX(0,14,on?'Following ✓':'Follow',44,'#fff'))},T+.3,'rise',{live:1,c:[315,1660]});s_(f+.1,'click',1);s_(f+.14,'chime_up',.4);
HEAD(0,[[['पुढच्या',n],['भागासाठी',w(152)]],[['FOLLOW',f,'gk'],['करा',w(154)]]],250,84);}
// ---- 26. end card: the four shapes on one page
{const T=70.53;PAGE(T,'up');const T0=T;
[[195,'h','HAMMER',''],[378,'l','LONG','LEGGED'],[561,'d','DRAGON','FLY'],[744,'g','GRAVE','STONE']].forEach(([x,a,b,c],i)=>{const t0=T0+.3+i*.16;ADD(t=>GG(x,800,.78*br(t,T0+1.5+i*.28,.4,.06),SC8(0,0,a,b,c,{fs:42}),1.1*Math.sin(t*2.4+i)),t0,'drop',{live:1,c:[x,800],d:.24});s_(t0+.1,'thock',.6)});
ADD(PLATE(470,1100,'CANDLE तीच, फरक जागेचा','',K.gold,740).replace('font-size="66"','font-size="50"'),T0+.95,'rise',{c:[470,1100],d:.24});s_(T0+.95,'pop_ui',.6);
ADD(TX(470,1275,'@mr.sachinx191',56),T0+1.1,'rise',{nf:1,c:[470,1270]});ADD(t=>GG(470,1346,br(t,T0+2,.5,.05),TX(0,14,'COMMENT: Dragonfly की Gravestone?',38,K.gt)),T0+1.2,'rise',{nf:1,live:1,c:[470,1350]});
ADD(TX(470,1440,'उद्या: दुसरी Candle कोणाची?',46),T0+1.3,'rise',{nf:1,c:[470,1430]});
ADD(TX(470,1520,'हा सल्ला नाही, फक्त माहिती',36)+TX(470,1580,'Source: NSE Technical Analysis Module, StockCharts',27,K.grey),T0+1.4,'fade',{nf:1});
HEAD(0,[[['फक्त',T0+.15]],[['PRICE',T0+.25,'k'],['वाचा',T0+.32,'k']]],226,88);}
for(let i=SFX.length;i--;)if(SFX[i].t<0)SFX.splice(i,1);   // parts that stand on frame 1 make no sound
SFX.sort((a,b)=>a.t-b.t);
// SOUND PLAN (user, 26 Dec 2026). v1 had 238 sounds in 73 s, v2 80 ("a little too few"), so: the price glide on every price move,
// one clear sound per real event, short runs (steps, ticks) stay as runs. No scratch for every written word, no creak / wing sounds.
{const MAP={page:['paper_rustle',.42],creak:['whoosh_deep',.4],swish:['whoosh_deep',.32],flutter:null,slash:['paper_rustle',.45],sub:null,snip:['snip',.45],pencil:['pencil',.6],
marker:['marker',.6],tick:['tick',.45],pop_ui:['pop_ui',.5],thock:['thock',.75],step:['step',.65],stamp:['stamp',.7],chime_up:['chime_up',.4],click:['click',.6],impact_bass:['impact_bass',.4],typing:['typing',.4]};
const RANK=['impact_bass','stamp','click','creak','thock','chime_up','snip','pop_ui','page','pencil','typing','slash','step','swish','marker','tick'],RUN={tick:.15,step:.14,snip:.2,thock:.15};
const PX=SFX.filter(e=>e.type.startsWith('px_')),span=PX.map(e=>[e.t,e.t+e.type.split('_').slice(1).filter((x,i)=>i%2&&+x).reduce((a,b)=>a+ +b,0)/1000]),inPx=t=>span.some(([a,b])=>t>a-.1&&t<b);
const all=SFX.filter(e=>MAP[e.type]&&!(e.type==='marker'&&e.vol<.6)&&!(inPx(e.t)&&['tick','swish','slash','creak','marker'].includes(e.type))).sort((a,b)=>RANK.indexOf(a.type)-RANK.indexOf(b.type)||a.t-b.t),keep=[];
for(const e of all)if(keep.every(k=>Math.abs(k.t-e.t)>=(k.type===e.type&&RUN[e.type]||.3)))keep.push(e);
SFX.length=0;keep.forEach(e=>SFX.push({...e,type:MAP[e.type][0],vol:MAP[e.type][1]}));SFX.push(...PX);SFX.sort((a,b)=>a.t-b.t);}
}
