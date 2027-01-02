// reel_conveyance_vs_deemed: "जमिनीची दोरी" (whoever holds the rope has the right to the land). One SVG redrawn from t. Art: art.js, people: people.js. Cues: cues.js (voice start - 0.12 s).
BOKEH_ON=t=>0;camAt=()=>({x:0,y:0,r:0,s:1});
function buildScenes(){
const VOEND=64.4,END=67.6;window.END=END;
const LEAD=.12,q=(ph,after=0)=>Q(ph,after-.01)-LEAD;
const fa=(t,a,d=.35)=>E.out(clamp((t-a)/d)),io=(t,a,d=.6)=>E.inout(clamp((t-a)/d)),bk=(t,a,d=.45)=>t<a?0:E.back(clamp((t-a)/d));
const g=(o,tr,h)=>o<=.004?'':`<g opacity="${o.toFixed(3)}" transform="${tr}">${h}</g>`;
const pop=(t,a,x,y,h,d=.45,rot=0)=>{const p=bk(t,a,d);return p<=0?'':`<g opacity="${clamp((t-a)/.15).toFixed(3)}" transform="translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.01,p).toFixed(4)})">${h}</g>`};
const HU=o=>A(Object.assign({parent:document.getElementById('hud'),float:0,cls:'noshadow',exit:'fade',dout:.3},o));
const blink=(t,k=0)=>((t+k+1.2)%3.3)<.11?1:0;
const talk=(t,a,b)=>t>=a&&t<b?Math.abs(Math.sin((t-a)*15))*(.6+.4*Math.sin((t-a)*6.3)):0;
const mix=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
const f1=v=>v.toFixed(1);

// ---------- cues ----------
const A1=q('दोन्ही इमारती'),A2=q('वीस वर्षं'),A3=q('पण जमीन'),A4=q('बिल्डरच्याच');
const B1=q('एका बिल्डरने'),B2=q('सही केली'),B3=q('दुसऱ्याने'),B4=q('नकार दिला');
const C1=q('तरीही'),C2=q('दोघींनाही'),C3=q('कसा'),C4=q('नवी मुंबईत'),C5=q('शेवटची गोष्ट');
const P0=q('पहिली सोसायटी'),P1=q('स्वतः सही'),P2=q('जमीन आणि इमारतीचा'),P2b=q('इमारतीचा हक्क'),P3=q('हक्क सोसायटीच्या'),P4=q('नावावर केला'),P5=q('याला म्हणतात'),P6=q('कन्व्हेयन्स',P5);
const J0=q('हे करून'),J1=q('जबाबदारी'),J2=q('करारात'),J3=q('तीन ते'),J4=q('चार महिन्यांत');
const D0=q('दुसरी सोसायटी'),D1=q('मुदत संपली'),D2=q('पत्रं पाठवली'),D3=q('पण बिल्डर सही'),D4=q('करत नाही');
const M0=q('मग सोसायटी'),M1=q('जिल्हा'),M2=q('अर्ज करते'),M3=q('ते कागदपत्रं'),M4=q('तपासतात'),M5=q('बिल्डरचीही'),M6=q('बाजू ऐकतात');
const R0=q('आणि अर्ज'),R1=q('ठरला'),R2=q('बिल्डरच्या सहीशिवाय'),R3=q('हक्क सोसायटीला'),R4=q('हेच डीम्ड'),R5=q('डीम्ड कन्व्हेयन्स');
const N0=q('आता नवी'),N1=q('इथे बरीच'),N2=q('सिडकोची'),N3=q('लीजवर'),N4=q('त्यामुळे'),N5=q('तरी जमीन'),N6=q('फ्रीहोल्ड'),N7=q('होत नाही'),N8=q('सोसायटीला मिळतो'),N9=q('लीजचा हक्क');
const T0=q('आज कमिटीला'),T1=q('प्रश्न विचारा'),T2=q('आपलं कन्व्हेयन्स'),T3=q('हा व्हिडिओ'),T4=q('पाठवा'),T5=q('आणि अशाच'),T6=q('आमच्या पेजला'),T7=q('फॉलो करा');

// ---------- layers ----------
const host=document.createElement('div');host.style.cssText='position:absolute;inset:0;overflow:hidden';
host.innerHTML=`<svg id="sv" viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">${DEFS}${DEF2}<defs><clipPath id="stg"><rect y="510" width="1080" height="980"/></clipPath><radialGradient id="glow"><stop offset="0" stop-color="#FFD36B" stop-opacity=".9"/><stop offset="1" stop-color="#FFD36B" stop-opacity="0"/></radialGradient></defs>${PAGE}<g id="L_ov"></g><g id="L_tt"></g></svg>`;
stage().appendChild(host);
const el={ov:document.getElementById('L_ov'),tt:document.getElementById('L_tt')},last={},set=(k,h)=>{if(last[k]!==h){last[k]=h;el[k].innerHTML=h}};

// ---------- shared pieces ----------
const PERS={A:KAKU,B:KAKA},HA=(x,y,s,a)=>[x+a[2]*s,y+a[3]*s];
const LB0=[-92,-310,-88,-222],LBH=[-118,-330,-166,-296],RS0=[92,-310,88,-222],RSH=[104,-320,126,-232];
// rope: ring -> end. k 0 = builder's hand, 1 = society's hand
function rope(t,k,ring,hb,hs,cb,cs,w,tight=0,ph=0){
  const sw=Math.sin(t*1.7+ph)*7*(1-tight),str=[lerp(ring[0],hb[0],.33),lerp(ring[1],hb[1],.33),lerp(ring[0],hb[0],.66),lerp(ring[1],hb[1],.66)];
  const B=mix(cb,str,tight),c=mix(B,cs,k),e=mix(hb,hs,k),lift=Math.sin(Math.PI*k)*130;
  return ROPE(`M${ring[0]} ${ring[1]} C ${f1(c[0]+sw)} ${f1(c[1]+sw-lift*.3)} ${f1(c[2]-sw)} ${f1(c[3]-lift*.8)} ${f1(e[0])} ${f1(e[1]-lift)}`,w)}
const OWN={q:['?',K.mute],b:['बिल्डर',K.bld],s:['सोसायटी',K.soc]};
const board=(x,y,w,s,a,b,k)=>{const c=Math.max(.03,Math.abs(Math.cos(Math.PI*k))),o=OWN[k<.5?a:b];return `<g transform="translate(0 ${y+39}) scale(1 ${c.toFixed(3)}) translate(0 ${-(y+39)})">${BOARD(x,y,'जमीन:',o[0],o[1],w,s)}</g>`};
const BL={A:BLDG(...COLA),B:BLDG(...COLB)},SL=SLAB(462),SLB=SLAB(560,170,76);
const NUM=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="38" fill="${K.ink}"/>${T(x,y+17,48,n,'#fff','middle',900,'P')}`;
const GLOW=(x,y,rx,ry,o)=>o<=0?'':`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#glow)" opacity="${o.toFixed(3)}"/>`;

// one society in a half-height band
function soc(t,y,who,p){
  const n=y+338,ph=who==='A'?0:1.4,k=p.k||0,bx=790+(p.bx||0),by=n+112,tg=p.tight||0,jit=p.shake?Math.sin(t*34)*3*p.shake:0;
  const L=mix(LBH,p.fold?[-98,-330,20,-300]:LB0,clamp(k*3)),Rr=p.raise?mix(p.fold?[98,-330,-20,-312]:RS0,[126,-350,112+Math.sin(t*9)*10*p.raise,-462],p.raise):p.fold?mix(RS0,[98,-330,-20,-312],clamp(k*3)):RS0;
  const hb=HA(bx+jit,by,.6,LBH),hs=HA(440,n-8,.5,RSH),s=p.sq===undefined?1:p.sq;
  return BAND(y,470,(t*5)%60)+(p.glow?GLOW(300,n-60,420,260,p.glow):'')+G(60,n,1,SL)+`<g transform="rotate(${(Math.sin(t*1.1+ph)*1.4).toFixed(2)} 104 ${n-22})">${TREE(104,n-22,.62)}</g>`
   +`<g transform="translate(138 ${n-20}) scale(.8 ${(.8*s).toFixed(4)})">${BL[who]}</g>`
   +G(440,n-8,.5,PERS[who]({mood:p.mood||0,look:p.look===undefined?1:p.look,blink:blink(t,ph),R:mix(RS0,RSH,clamp((k-.5)*2))}))
   +(bx<1250?G(bx+jit,by,.6,BUILDER({mood:p.bm===undefined?0:p.bm,blink:blink(t,ph+1),L,R:Rr})):'')
   +(bx<1700?rope(t,k,[522,n+34],hb,hs,[560,n+78,610,n+20],[590,n+40,590,n-90],16,tg,ph):'')+RING(522,n+34)+board(80,n+32,400,46,p.from||'b',p.to||'s',p.bk||0)+NUM(92,y+54,who==='A'?'1':'2')+(p.x||'')}
const Y1=510,Y2=1010;
const deal=(t,a,y,ok,sg)=>pop(t,a,606,y+116,PAPER(160,160,['करार'],44,ok?SIGN(-54,56,.8,K.bld,clamp((t-sg)/.45)):`<path d="M-58 52 h116" stroke="${t>=sg?K.red:'#B9C2CC'}" stroke-width="5" stroke-dasharray="12 9"/>`,ok?K.soc:t>=sg?K.red:K.mute),.35);

// ---------- 1, 2: two societies ----------
const TEASE=t=>`<g filter="url(#sh2)"><rect x="-330" y="-215" width="660" height="430" rx="32" fill="#fff"/></g><svg x="-306" y="-191" width="612" height="280" viewBox="0 0 612 280"><rect width="612" height="280" rx="18" fill="url(#sky)"/><path d="M90 200 l46 -40 H520 l-46 40z" fill="#F7B27E"/><path d="M474 200 l46 -40 v80 h-46z" fill="#A8480B"/><rect x="90" y="200" width="384" height="80" fill="${K.sid}"/>${G(150,172,.55,SLAB(430,40,40))}${G(190,164,.42,BL.B)}${T(430,122,130,'?',K.sid)}</svg>${T(0,168,58,'नवी मुंबई',K.ink)}`;
function two(t){
  const sq=a=>1+.10*Math.exp(-Math.max(0,t-a)*6)*Math.cos(Math.max(0,t-a)*16),inB=620*(1-E.out(clamp((t-A3)/.7))),bf=io(t,A4,.45);
  const pap=1-fa(t,C1,.25),happy=t>C2?1:0,glow=t>C1?(.35+.15*Math.sin(t*3))*fa(t,C1,.4):0,no=fa(t,B4,.25)*(1-fa(t,C1,.3));
  const age=(y,a)=>t<A3+.3?g(1-fa(t,A3-.05,.25),'',pop(t,a,720,y+205,`<g filter="url(#sh)"><rect x="-125" y="-100" width="250" height="200" rx="28" fill="#fff"/></g>${T(0,14,120,'20',K.ink,'middle',900,'P')}${T(0,74,50,'वर्षं जुनी',K.mute)}`)):'';
  const p={from:'q',to:'b',bk:bf,bx:inB,mood:happy?1:t>A4?-1:0};
  let h=soc(t,Y1,'A',{...p,sq:sq(0),glow,bm:t>B2?1:0,x:age(Y1,A2)+g(pap,'',deal(t,B1+.1,Y1,1,B2)+pop(t,B2+.45,690,Y1+48,TICK(0,0,30),.3))})
   +soc(t,Y2,'B',{...p,sq:sq(.12),glow,bm:t>B4?-1:0,tight:no,raise:no,shake:no*(t<B4+.5?1:0),x:age(Y2,A2+.15)+g(pap,'',deal(t,B3,Y2,0,B4)+pop(t,B4+.05,690,Y2+48,CROSS(0,0,30),.3))});
  if(t>C3)h+=g(1-fa(t,C4-.1,.25),'',[Y1,Y2].map((y,i)=>pop(t,C3+i*.1,620,y+120,`<circle r="66" fill="${K.sun}" filter="url(#sh)"/>${T(0,34,100,'?',K.ink)}`)).join(''));
  if(t>C4)h+=`<rect y="510" width="1080" height="970" fill="#fff" opacity="${(.72*fa(t,C4,.3)).toFixed(3)}"/>`+pop(t,C4,455,990,`<g transform="scale(${(1.1+.015*Math.sin(t*2.4)).toFixed(4)})">${TEASE(t)}</g>`,.5);
  return h}

// ---------- 3, 5: one society, big ----------
function big(t,who,p){
  const k=p.k||0,bx=800,by=1470,LH=[-116,-320,-140,-236],L=mix(LH,LB0,clamp(k*3)),hb=HA(bx,by,.76,LH),RH=[116,-340,96,-214],hs=HA(590,1262,.72,RH);
  const Rr=p.raise?mix(RS0,[128,-350,112+Math.sin(t*9)*9*p.raise,-462],p.raise):RS0,SR=p.arm||mix(RS0,RH,clamp((k-.5)*2));
  const hi=(o,d)=>o<=0?'':`<path d="${d}" fill="none" stroke="${K.sun}" stroke-width="12" stroke-linejoin="round" opacity="${o.toFixed(3)}"/>`;
  return BAND(510,980,(t*6)%70)+(p.sun||'')+G(50,1270,1,SLB)+`<g transform="rotate(${(Math.sin(t*1.1)*1.2).toFixed(2)} 106 1240)">${TREE(106,1240,1)}</g>`+G(150,1238,1.3,BL[who])
   +hi(p.hl||0,'M50 1270 L126 1194 H686 L610 1270 V1440 H50z')+hi(p.hb||0,'M150 1238 V848 L192 804 H553 V1194 L501 1238z')
   +G(590,1262,.72,PERS[who]({mood:p.mood||0,look:1,blink:blink(t),R:SR}))+G(bx,by,.76,BUILDER({mood:p.bm||0,blink:blink(t,1),L,R:Rr}))
   +rope(t,k,[610,1310],hb,hs,[650,1400,680,1340],[712,1322,716,1170],20,p.tight||0)+RING(610,1310)+board(74,1318,490,60,'b','s',p.bk||0)+NUM(98,570,who==='A'?'1':'2')+(p.x||'')}
const conv=t=>big(t,'A',{k:io(t,P3,.75),bk:io(t,P4,.5),mood:t>P3+.3?1:0,bm:1,hl:fa(t,P2,.2)*(1-fa(t,P2b,.2)),hb:fa(t,P2b,.2)*(1-fa(t,P3,.3)),sun:GLOW(360,1000,620,520,.5*fa(t,P4,.5)),
  x:pop(t,P0+.45,714,666,PAPER(290,262,['कन्व्हेयन्स','डीड'],52,SIGN(-62,106,1.1,K.bld,clamp((t-P1-.3)/.7))))+(t>P1+1?pop(t,P1+1,848,548,TICK(0,0,32),.3):'')});
function refuse(t){
  const no=fa(t,D3+.3,.3);
  const env=[0,1,2].map(i=>{const a=D2-.1+i*.3,p=clamp((t-a)/.8);if(p<=0)return '';const e=E.inout(p),x=lerp(676,[690,782,716][i],e),y=lerp(950,[660,762,868][i],e)-Math.sin(Math.PI*p)*60;return g(clamp(p*5),`translate(${f1(x)} ${f1(y+Math.sin(t*2+i)*5)}) scale(${lerp(.4,1,e).toFixed(3)})`,ENV(0,0,[-10,8,-4][i]))}).join('');
  return big(t,'B',{mood:-1,bm:-1,raise:no,tight:no*.8,arm:mix(RS0,[120,-360,130,-400],fa(t,D2-.2,.4)),
   x:(t<D2+.2?g(1-fa(t,D2-.1,.25),'',pop(t,D1,714,690,CAL('4','महिने')+(t>D1+.35?pop(t,D1+.35,104,-104,CROSS(0,0,40),.3):''))):'')+env+(t>D4?pop(t,D4,800,960-10,CROSS(0,0,38),.3):'')})}

// ---------- 4: time limits ----------
function months(t){
  return [[Y2,'MOFA','सोसायटी नोंदणीनंतर',4,K.soc,J4],[Y1,'RERA','OC नंतर',3,K.bld,J3]].map(([y,a,b,c,col,tt],ii)=>{
    const e=bk(t,J0+.15+(1-ii)*.15,.5),n=Math.max(0,Math.min(c,Math.ceil((t-tt)/.1)));
    return g(clamp((t-J0-.15)/.2),`translate(0 ${f1((1-e)*240)})`,`<g filter="url(#sh2)"><rect x="60" y="${y+20}" width="790" height="410" rx="28" fill="#fff"/></g><path d="M60 ${y+118} v-70 a28 28 0 0 1 28 -28 h734 a28 28 0 0 1 28 28 v70z" fill="${col}"/>${T(455,y+92,66,a,'#fff','middle',900,'P')}${T(96,y+196,50,b,K.ink,'start')}`
     +[...Array(c)].map((_,i)=>{const x=96+i*112,on=t>tt+i*.1;return `<rect x="${x}" y="${y+240}" width="96" height="140" rx="14" fill="${on?K.socL:'#fff'}" stroke="${on?col:'#B9C2CC'}" stroke-width="5" ${on?'':'stroke-dasharray="14 10"'}/>`+(on?pop(t,tt+i*.1,x+48,y+310,`<rect x="-48" y="-70" width="96" height="34" rx="12" fill="${col}"/>${T(0,38,62,i+1,K.ink,'middle',900,'P')}`,.3):'')}).join('')
     +(n?pop(t,tt,700,y+300,T(0,30,130,c,col,'middle',900,'P')+T(0,92,48,'महिने'),.35):T(700,y+330,110,'?','#B9C2CC')))}).join('')}

// ---------- 6: registrar's office ----------
const ROOMO=`<rect y="510" width="1080" height="980" fill="#EAF1F6"/><path d="M0 510 H1080 V1400 H0z" fill="url(#sky)" opacity=".35"/>${[0,1].map(i=>`<rect x="880" y="${560+i*150}" width="160" height="130" rx="8" fill="#fff"/><rect x="890" y="${570+i*150}" width="140" height="110" fill="#BFE0F2"/><path d="M960 ${560+i*150} v130" stroke="#fff" stroke-width="8"/>`).join('')}<rect y="1400" width="1080" height="90" fill="#D9C7A8"/><rect y="1392" width="1080" height="10" fill="#fff"/>`;
const DESK=`<g filter="url(#sh2)"><rect x="200" y="1076" width="510" height="34" rx="10" fill="#D79A62"/></g><rect x="222" y="1110" width="466" height="330" fill="url(#desk)"/>`;
function office(t){
  const ap=io(t,M2,.7),ck=t>M4-.3&&t<M5+.2,bi=520*(1-E.out(clamp((t-M5+.35)/.5))),kx=-420*(1-E.out(clamp((t-M0-.05)/.6)));
  return ROOMO+g(fa(t,M1-.2,.35),'',`<rect x="60" y="560" width="790" height="104" rx="14" fill="${K.ink}"/>${T(455,632,56,'जिल्हा उपनिबंधक कार्यालय','#fff')}`)
   +G(455,1296,1,DDR({look:ck?-.9:t>M5?.8:t>M2?-.6:0,tilt:ck?-4:0,blink:blink(t,2),L:[-110,-300,-60,-200],R:[110,-300,60,-200]}))+DESK+G(300,1076,.8,FILES(3))
   +g(fa(t,M1+.2,.3),'',CHIP(290,1190,330,'MOFA कलम 11(3)',K.cream,K.ink,40,76))
   +G(150+kx,1470,.92,KAKA({look:1,mood:t>M2+.6?1:0,talk:talk(t,M1,M2+.5),blink:blink(t),R:mix(RS0,[110,-330,128,-392],fa(t,M2-.2,.3)*(1-fa(t,M2+.6,.3)))}))
   +(bi<519?G(770+bi,1470,.92,BUILDER({mood:-1,talk:talk(t,M5+.2,R0),blink:blink(t,1),L:[-104,-320,-72-8*Math.sin(t*7),-246]})):'')
   +(t>M2-.15?g(clamp((t-M2+.15)/.2),`translate(${f1(lerp(250,540,ap))} ${f1(lerp(1060,1010,ap)-Math.sin(Math.PI*ap)*90)}) scale(${lerp(.55,.72,ap).toFixed(3)})`,PAPER(190,190,['अर्ज'],60)):'')
   +(t>M4?[0,1,2].map(i=>pop(t,M4+i*.14,392,1062-i*27,TICK(0,0,15),.25)).join(''):'')
   +(t>M6-.05?pop(t,M6-.05,725,800,`<g transform="translate(-725 -800)">${SAY(600,720,250,110,['माझी बाजू'],48,K.ink,764,900)}</g>`,.35):'')}

// ---------- 7: the order, rope 2 comes to the society ----------
function order(t){
  const k=io(t,R3,.7),pl=(y,l,c,s)=>pop(t,R4+(y===Y2?.15:0),690,y+44,CHIP(-160,-32,320,l,c,'#fff',s,62),.35);
  const ord=g(1-fa(t,R4-.15,.25),'',pop(t,R0+.1,606,Y2+116,PAPER(170,170,['आदेश'],44,t>R1?pop(t,R1,0,38,`<circle r="38" fill="#fff" stroke="${K.soc}" stroke-width="6"/>${TICK(0,0,26)}`,.3):''),.35));
  const ns=t>R2?g(1-fa(t,R4-.15,.25),'',pop(t,R2,785,Y2+44,`<rect x="-65" y="-32" width="130" height="64" rx="32" fill="#fff" stroke="${K.red}" stroke-width="5"/>${T(-16,15,42,'सही',K.red)}${CROSS(38,0,17)}`,.3)):'';
  return soc(t,Y1,'A',{k:1,bk:1,mood:1,bm:1,x:t>R4?pl(Y1,'बिल्डरची सही',K.bld,42):''})
   +soc(t,Y2,'B',{k,bk:io(t,R3+.45,.45),mood:t>R3+.3?1:0,bm:-1,fold:1,tight:(1-fa(t,R3-.1,.15))*.8,glow:.55*fa(t,R3+.5,.5),x:ord+ns+(t>R4?pl(Y2,'उपनिबंधक आदेश',K.soc,40):'')})}

// ---------- 8: Navi Mumbai, CIDCO lease ----------
const SL8=SLAB(480,84,56);
function cidco(t){
  const up=E.back(clamp((t-N2+.15)/.7)),y=lerp(170,0,clamp(up)),bl=lerp(420,0,up),pf=1-fa(t,N8-.1,.3);
  return BAND(510,980,(t*6)%70)+`<g clip-path="url(#stg)"><g transform="translate(0 ${f1(bl)})"><path d="M30 1230 L110 1150 H970 L890 1230z" fill="#F7B27E"/><path d="M890 1230 l80 -80 v340 h-80z" fill="#A8480B"/><rect x="30" y="1230" width="860" height="260" fill="${K.sid}"/><path d="M30 1230 h860 v14 h-860z" fill="#fff" opacity=".25"/>${BOARD(70,1302,'जमिनीची मालकी:','सिडको',K.sid,760,64)}</g>`
   +`<g transform="translate(0 ${f1(y)})">${G(130,1120,1,SL8)}<g transform="rotate(${(Math.sin(t*1.1)*1.2).toFixed(2)} 165 1098)">${TREE(165,1098,.7)}</g>${G(200,1096,1.12,BL.B)}${t>N3?pop(t,N3,330,1163,CHIP(-130,-34,260,'लीजवर','#fff',K.sid,48,68),.35):''}`
   +G(575,1112,.58,KAKA({mood:t>N9?1:t>N7&&t<N8?-1:0,look:1,blink:blink(t),R:mix(RS0,[108,-330,140,-300],fa(t,N8,.35))}))+'</g></g>'
   +(t>N6-.05&&pf>0?g(pf,'',pop(t,N6-.05,764,780,`<g filter="url(#sh)"><rect x="-130" y="-52" width="260" height="104" rx="52" fill="#fff"/></g><rect x="-130" y="-52" width="260" height="104" rx="52" fill="none" stroke="${t>N7?K.red:K.mute}" stroke-width="7"/>${T(0,20,60,'फ्रीहोल्ड',t>N7?K.red:K.ink)}`)+(t>N7+.1?pop(t,N7+.1,884,732,CROSS(0,0,32),.3):'')):'')
   +(t>N8?pop(t,N8,752,850,PAPER(216,230,t>N9?['लीजचा','हक्क']:['हक्क'],56,t>N9+.3?pop(t,N9+.3,0,76,TICK(0,0,26),.3):'',K.soc)):'')}

// ---------- 9: society group ----------
const VID=`<svg x="-150" y="-120" width="300" height="200" viewBox="0 0 300 200"><rect width="300" height="200" rx="18" fill="url(#sky)"/>${G(50,150,.42,SLAB(420,90,50))}${G(80,142,.34,BL.A)}</svg><circle cy="-20" r="42" fill="#fff" opacity=".95"/><path d="M-13 -41 L22 -20 L-13 1z" fill="${K.ink}"/>`;
const mem=[[330,KAKU],[460,KAKA],[590,SON2]];
function phone(t){
  const inn=bk(t,T0,.55),up=-310*io(t,T3-.05,.5),q1='आपलं कन्व्हेयन्स',q2='झालंय का?',n=clamp((t-T2)/1);
  const opt=(x,w,l,c,a)=>t>a?pop(t,a,x+w/2,926,`<rect x="${-w/2}" y="-42" width="${w}" height="84" rx="20" fill="${c}"/>${T(0,15,42,l)}`,.3):'';
  const chat=(t>T2?g(fa(t,T2,.25),'',`<g filter="url(#sh)"><rect x="196" y="700" width="518" height="300" rx="26" fill="#fff"/></g>${T(226,776,54,q1.slice(0,Math.ceil(n*24)),K.ink,'start')}${n>.66?T(226,844,54,q2.slice(0,Math.ceil((n*24-15))),K.soc,'start'):''}`):'')
    +opt(216,96,'हो',K.socL,T2+1)+opt(324,130,'नाही','#FBE0E0',T2+1.12)+opt(466,230,'माहीत नाही','#E6EBF1',T2+1.24)
    ;const crowd=(t<T5+.3?mem.map(([x,P],i)=>g(1-fa(t,T5-.05,.25),`translate(${x} ${f1(1466+(1-bk(t,T0+.35+i*.12,.45))*330)}) scale(.62)`,P({mood:1,blink:blink(t,i),look:i===0?1:i===2?-1:0,talk:i===1?talk(t,T2,T2+1.2):0}))).join(''):''),vid=(t>T3+.35?pop(t,T3+.35,540,1230,`<g filter="url(#sh)"><rect x="-168" y="-140" width="336" height="${t>T4?300:240}" rx="26" fill="#D9F2E4"/></g>${VID}`+(t>T4?T(-140,136,40,'पाठवला',K.soc,'start')+TICK(122,122,22):''),.45):'');
  let o=g(1,`translate(0 ${f1(lerp(1300,0,inn))})`,`<g filter="url(#sh2)"><rect x="150" y="530" width="610" height="960" rx="56" fill="${K.ink}"/></g><clipPath id="ph"><rect x="172" y="552" width="566" height="916" rx="38"/></clipPath><g clip-path="url(#ph)"><rect x="172" y="552" width="566" height="916" fill="#EAF1F6"/><g transform="translate(0 ${f1(up)})">${chat+vid}</g>${crowd}<rect x="172" y="552" width="566" height="112" fill="${K.soc}"/><circle cx="226" cy="608" r="32" fill="#fff"/><path d="M208 624 v-22 l18 -15 l18 15 v22z" fill="${K.soc}"/>${T(274,626,48,'आपली सोसायटी','#fff','start')}</g>`);
  if(t>T5+.1){const ck=t>=T7+.25,pr=t>T7+.1&&t<T7+.32?.93:1;o+=pop(t,T5+.1,455,1330,`<g transform="scale(${pr})"><g filter="url(#sh2)"><rect x="-340" y="-60" width="680" height="120" rx="60" fill="${ck?'#fff':K.sun}"/></g>${T(0,20,58,ck?'Following ✓':'पेजला फॉलो करा',ck?K.soc:K.ink)}</g>`)
    +(t>T6?g(fa(t,T6,.3),`translate(${f1(lerp(900,690,io(t,T6,.5)))} ${f1(lerp(1460,1346,io(t,T6,.5)))})`,`<path d="M0 0 L0 62 L16 48 L28 74 L42 67 L30 42 L52 40z" fill="#fff" stroke="${K.ink}" stroke-width="5" stroke-linejoin="round"/>`):'')}
  return o}
// ---------- end card ----------
const endc=t=>{const p=bk(t,VOEND+.05,.5);return g(fa(t,VOEND,.25),'',`<rect width="1080" height="1920" fill="url(#sky)"/>${CLOUD(200+t%9*4,360,.9)}${CLOUD(900+t%9*5,520,1.1)}<path d="M0 1560 Q270 1500 540 1550 T1080 1530 V1920 H0z" fill="#DCEBD6"/>${G(110,1640,1,SL)}${G(190,1620,.8,BL.A)}${TREE(150,1618,.62)}${G(520,1632,.5,KAKU({mood:1,look:-1,blink:blink(t)}))}${G(810,1752,.5,KAKA({mood:1,look:-1,blink:blink(t,1)}))}`)
 +g(clamp(p*2),`translate(540 620) scale(${(.85+.15*p).toFixed(4)})`,`<g filter="url(#sh2)"><rect x="-340" y="-190" width="680" height="380" rx="40" fill="#fff"/></g><image href="a/logo_gold.png" x="-190" y="-130" width="380" height="262"/>`)
 +g(fa(t,VOEND+.3,.35),'',T(540,930,76,'फॉलो करा',K.soc)+T(540,1016,44,'माहितीसाठी, कायदेशीर सल्ला नाही',K.ink))+g(fa(t,VOEND+.55,.35),'',T(540,1100,40,'फ्रीहोल्डसाठी सिडकोची वेगळी योजना आहे',K.mute))};

// ---------- titles: [from, to, line 1, its time, line 2, its time, colour, size] ----------
const G_=K.soc,B_=K.bld,R_=K.red,O_=K.sid;
const TL=[[-1,A1,'','','दोन सोसायट्या',-1],[A1,A3,'दोन्ही इमारती',A1,'20 वर्षं जुन्या',A2],[A3,B1,'पण जमीन अजून',A3,'बिल्डरच्याच नावावर!',A4,B_,88],[B1,B3,'एका बिल्डरने',B1,'सही केली',B2,G_],[B3,C1,'दुसऱ्याने सरळ',B3,'नकार दिला',B4,R_],
 [C1,C3,'तरीही जमिनीचा हक्क',C1,'दोघींनाही मिळू शकतो',C2,G_,86],[C3,C4,'','','कसा?',C3],[C4,P0,'नवी मुंबईत राहता?',C4,'शेवटची गोष्ट तुमच्यासाठी',C5,O_,76],
 [P0,P5,'पहिली सोसायटी',P0,'बिल्डर स्वतः सही करतो',P1,B_,80],[P5,J0,'याला म्हणतात',P5,'कन्व्हेयन्स',P6,G_,106],[J0,J2,'हे करून देणं',J0,'बिल्डरची जबाबदारी',J1-.5,K.ink,88],[J2,D0,'करारात वेगळी मुदत नसेल तर',J2,'3 ते 4 महिन्यांत',J3],
 [D0,D1,'','','दुसरी सोसायटी',D0],[D1,D3,'मुदत संपली',D1,'पत्रं पाठवली',D2],[D3,M0,'पण बिल्डर',D3,'सही करत नाही',D3+.4,R_],[M0,M3,'मग सोसायटी',M0,'अर्ज करते',M2,G_],[M3,M5,'उपनिबंधक',M3,'कागदपत्रं तपासतात',M3+.2,K.ink,88],[M5,R0,'बिल्डरचीही',M5,'बाजू ऐकतात',M6],
 [R0,R2,'आणि अर्ज',R0,'योग्य ठरला, तर',R0+.5,G_],[R2,R4,'बिल्डरच्या सहीशिवाय',R2,'हक्क सोसायटीला!',R3,G_],[R4,N0,'हेच',R4,'डीम्ड कन्व्हेयन्स',R5,G_,104],
 [N0,N1,'आता',N0,'नवी मुंबई',N0+.25,O_,106],[N1,N4,'इथे बरीच जमीन',N1,'सिडकोची, लीजवर',N2,O_],[N4,N5,'डीम्ड कन्व्हेयन्स',N4+.2,'झालं, तरी…',N4+1],[N5,N8,'जमीन',N5,'फ्रीहोल्ड होत नाही',N6,R_],[N8,T0,'सोसायटीला मिळतो',N8,'लीजचा हक्क',N9,G_,106],
 [T0,T2,'आज कमिटीला',T0,'एकच प्रश्न विचारा',T1-.5],[T2,T3,'आपलं',T2,'कन्व्हेयन्स झालंय का?',T2+.4,G_,86],[T3,T5,'हा व्हिडिओ सोसायटीच्या',T3,'ग्रुपवर पाठवा',T4-.4,G_],[T5,VOEND,'अशाच अपडेटसाठी',T5+.15,'फॉलो करा',T7,G_,104]];
function titles(t){return TL.map(([a,b,l1,t1,l2,t2,c,s])=>{if(t<a||t>=b)return '';const o=clamp((b-t)/.1),A=t1===''?0:fa(t,t1,.25),B=fa(t,t2,.28);return g(o*A,`translate(0 ${((1-A)*14).toFixed(1)})`,T(540,326,58,l1,K.mute))+g(o*B,`translate(0 ${((1-B)*22).toFixed(1)})`,T(540,452,s||96,l2,c||K.ink))}).join('')}

// ---------- draw: scene = [from, to, fn, zoom-in anchor] ----------
const SC=[[-1,P0,two,300,760],[P0,J0,conv,360,1100],[J0,D0,months,455,1230],[D0,M0,refuse,360,1100],[M0,R0,office,455,1000],[R0,N0,order,300,700],[N0,T0,cidco,455,1000],[T0,VOEND+.3,phone,455,1000]];
HOOKS.push(t=>{
  let h='';SC.forEach(([a,b,fn,x,y],i)=>{if(t<a||t>=b+.3)return;const inn=i?clamp((t-a)/.3):1,out=clamp((t-b)/.3),s=(1+.0035*(t-Math.max(0,a)))*(1+.10*E.inout(out))*lerp(.975,1,E.out(inn));
    h+=g(inn,`translate(${x} ${y}) scale(${s.toFixed(5)}) translate(${-x} ${-y})`,fn(t))});
  // keep the title band and the caption band clean while a scene grows
  if(t<VOEND)h+=`<rect width="1080" height="508" fill="#fff"/><rect width="1080" height="508" fill="url(#dots)"/><rect y="1494" width="1080" height="426" fill="#fff"/><rect y="1494" width="1080" height="426" fill="url(#dots)"/>`;
  if(t>=VOEND)h+=endc(t);
  set('ov',h);set('tt',t<VOEND?titles(t):'');
});

// ---------- sound cues ----------
const S_=(t,n,v)=>sfx(t,n,v);
S_(.02,'impact_bass',.3);S_(A2+.03,'pop_ui',.3);S_(A3,'whoosh_deep',.28);S_(A4+.2,'thud',.35);S_(B1+.13,'paper_rustle',.3);S_(B2,'typing',.2);S_(B2+.48,'ding',.22);S_(B3+.03,'paper_rustle',.3);S_(B4+.06,'impact_bass',.38);
S_(C2,'chime_rise',.22);S_(C3+.03,'pop_bubbles',.3);S_(C4,'whoosh_deep',.28);S_(P0,'whoosh_deep',.25);S_(P0+.48,'paper_rustle',.35);S_(P1+.3,'typing',.2);S_(P1+1.03,'ding',.22);S_(P2+.03,'pop_ui',.25);S_(P2b+.03,'pop_ui',.25);S_(P3+.05,'whoosh_deep',.34);S_(P4+.25,'thud',.35);S_(P6,'chime_magic',.25);
S_(J0+.15,'whoosh_deep',.22);[0,1,2].forEach(i=>S_(J3+i*.1,'pop_ui',.22));[0,1,2,3].forEach(i=>S_(J4+i*.1,'pop_ui',.22));
S_(D0,'whoosh_deep',.25);S_(D1+.03,'thud',.35);[0,1,2].forEach(i=>S_(D2-.05+i*.3,'paper_rustle',.24));S_(D4+.03,'impact_bass',.38);
S_(M0,'whoosh_deep',.22);S_(M2,'paper_rustle',.4);[0,1,2].forEach(i=>S_(M4+i*.14,'pop_ui',.22));S_(M6,'pop_bubbles',.3);
S_(R0+.13,'paper_rustle',.35);S_(R1+.05,'stamp',.5);S_(R2+.03,'pop_ui',.25);S_(R3+.05,'whoosh_deep',.36);S_(R3+.68,'thud',.3);S_(R5,'chime_magic',.26);
S_(N0,'whoosh_deep',.25);S_(N2,'impact_bass',.32);S_(N3+.03,'pop_ui',.3);S_(N6,'pop_ui',.28);S_(N7+.13,'impact_bass',.36);S_(N8+.03,'paper_rustle',.35);S_(N9+.33,'ding',.25);
S_(T0+.05,'whoosh_deep',.26);S_(T2,'typing',.28);[0,1,2].forEach(i=>S_(T2+1.02+i*.12,'pop_ui',.22));S_(T3+.38,'pop_ui',.35);S_(T4+.05,'pop_bubbles',.3);S_(T5+.13,'pop_ui',.28);S_(T7+.15,'click',.6);S_(VOEND+.1,'chime_magic',.3);

window.SCN=SC.map(s=>({t:Math.max(0,s[0])})).concat([{t:VOEND}]);
window.CLIPS=[[0,B1,'Hook: two societies'],[B1,C1,'One signs, one refuses'],[C1,P0,'Promise + loop'],[P0,J0,'Conveyance'],[J0,D0,'Time limits'],[D0,M0,'Builder refuses'],[M0,R0,'Registrar'],[R0,N0,'Deemed conveyance'],[N0,T0,'Navi Mumbai lease'],[T0,VOEND,'CTA'],[VOEND,END,'End card']].map(c=>[+c[0].toFixed(2),+c[1].toFixed(2),c[2]]);

// ---------- logo + "उदाहरण" chip (hidden on the law facts and the CTA) ----------
const F=(w,s)=>`font-family:M,P,sans-serif;font-weight:${w};font-size:${s}px`;
HU({t0:-1,t1:VOEND+.1,x:158,y:150,w:196,z:40,enter:'fade',din:.01,html:`<div style="height:132px;background:#fff;border-radius:18px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(20,33,61,.20)"><img src="a/logo_gold.png" style="height:114px"></div>`});
[[-1,J0],[D0,T0]].forEach(([a,b])=>HU({t0:a,t1:b+.1,x:913,y:145,w:214,z:40,enter:'fade',din:.25,html:`<div style="height:66px;border-radius:33px;background:${K.ink};color:#fff;text-align:center;line-height:68px;${F(800,40)}">उदाहरण</div>`}));
// ---------- captions: every script word in order ----------
{const LN=['दोन सोसायट्या.','दोन्ही इमारती','वीस वर्षं जुन्या.','पण जमीन अजून','बिल्डरच्याच नावावर!','एका बिल्डरने सही केली.','दुसऱ्याने सरळ','!नकार दिला.','तरीही जमिनीचा हक्क','दोघींनाही मिळू शकतो.','कसा? ते सांगतो.','आणि नवी मुंबईत','राहत असाल,','तर शेवटची गोष्ट','खास तुमच्यासाठी.',
 'पहिली सोसायटी.','बिल्डरने स्वतः सही करून,','जमीन आणि इमारतीचा','हक्क सोसायटीच्या','नावावर केला.','याला म्हणतात, कन्व्हेयन्स.','हे करून देणं','बिल्डरची जबाबदारी आहे.','करारात वेगळी','मुदत नसेल, तर','साधारण तीन ते चार','महिन्यांत.',
 'दुसरी सोसायटी.','मुदत संपली,','पत्रं पाठवली,','पण बिल्डर सही','करत !नाही.','मग सोसायटी','जिल्हा उपनिबंधकांकडे','अर्ज करते.','ते कागदपत्रं तपासतात,','बिल्डरचीही बाजू ऐकतात.','आणि अर्ज योग्य ठरला,','तर बिल्डरच्या सहीशिवाय','हक्क सोसायटीला!','हेच, डीम्ड कन्व्हेयन्स.',
 'आता नवी मुंबई.','इथे बरीच जमीन','सिडकोची, लीजवर असते.','त्यामुळे डीम्ड कन्व्हेयन्स','झालं, तरी जमीन','फ्रीहोल्ड होत !नाही.','सोसायटीला मिळतो,','तो लीजचा हक्क.',
 'आज कमिटीला','एकच प्रश्न विचारा.','आपलं कन्व्हेयन्स','झालंय का?','हा व्हिडिओ सोसायटीच्या','ग्रुपवर पाठवा,','आणि अशाच अपडेटसाठी,','आमच्या पेजला','फॉलो करा!'];
 let i=0;const L=LN.map(tx=>{const ws=tx.split(' ').map(w=>{const red=w[0]==='!',o={tx:red?w.slice(1):w,red,t:WT[i]-LEAD};if(o.tx.replace(/[^\u0900-\u097F]/g,'')!==SW[i])throw new Error('caption word '+o.tx+' vs '+SW[i]);i++;return o});return {ws,t0:ws[0].t,fs:tx.length>24?52:60}});
 if(i!==SW.length)throw new Error('caption words '+i+' vs script '+SW.length);
 HU({t0:-1,t1:VOEND,x:455,y:1607,w:790,z:50,enter:'fade',din:.01,dout:.2,html:'<i></i>',draw:(t,lt,o)=>{let l=L[0];for(const x of L)if(t>=x.t0)l=x;let cur=-1;l.ws.forEach((w,j)=>{if(t>=w.t)cur=j});
  const h=l.ws.map((w,j)=>`<span style="color:${j>cur?'#7F8CA3':w.red?'#FF8A80':j===cur?K.sun:'#fff'}">${w.tx}</span>`).join(' ');
  if(h!==o.lc){o.lc=h;o.inner.innerHTML=`<div class="capline" style="text-align:center;white-space:nowrap;${F(800,l.fs)};line-height:128px;height:124px;background:${K.ink};border-radius:26px;box-shadow:0 8px 22px rgba(20,33,61,.25)">${h}</div>`}}})}
}
