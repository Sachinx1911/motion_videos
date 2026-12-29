// reel_gift_vs_will: "दोन दारं, दोन पाट्या". Helpers: art.js. Cues: cues.js (voice start - 0.12 s). One full-screen SVG per beat, people redrawn every frame.
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
BOKEH_ON=t=>0;
function buildScenes(){
const VOEND=64.8,END=67.6;window.END=END;
const LEAD=.12,q=(ph,after=0)=>Q(ph,after-.01)-LEAD;
const F=(w,s)=>`font-family:M,P,sans-serif;font-weight:${w};font-size:${s}px`;

// ---------- timed parts ----------
const an=(t,inner,k='soft',d=.45,out=0)=>`<g class="an" data-t="${t.toFixed(3)}" data-k="${k}" data-d="${d}" data-o="${out||0}">${inner}</g>`;
const FNS=[],MV=(fn,inner,org='50% 50%')=>{FNS.push(fn);return `<g class="mv" data-f="${FNS.length-1}" data-org="${org}">${inner}</g>`};
const DY=fn=>{FNS.push(fn);return `<g class="dy" data-f="${FNS.length-1}"></g>`}; // fn(t) -> svg, redrawn each frame
const sp=(t,a,d=.45)=>E.inout(clamp((t-a)/d));
const mix=(a,b,p)=>a.map((v,i)=>lerp(v,b[i],p));
const step=(t,ks)=>{let v=ks[0][1];for(const k of ks)if(t>=k[0])v=k[1];return v};
const pose=(t,ks,d=.4)=>{let v=ks[0][1];for(let i=1;i<ks.length;i++)v=mix(v,ks[i][1],sp(t,ks[i][0],d));return v};
const blink=(t,k=0)=>((t+k)%3.3)<.11?1:0;
const talk=(t,a,b)=>t>=a&&t<b?Math.abs(Math.sin((t-a)*15))*(.6+.4*Math.sin((t-a)*6.3)):0;
const walk=(t,a,b)=>t>a&&t<b?Math.sin((t-a)*12)*Math.min(1,(t-a)*6,(b-t)*5):0;
function anim(t,lt,o){
  if(!o.parts)o.parts=[...o.el.querySelectorAll('.an,.mv,.dy')].map(e=>{const p={e,k:e.dataset.k,t:+e.dataset.t,d:+e.dataset.d,o:+e.dataset.o,f:e.dataset.f,dy:e.classList.contains('dy')};if(p.dy)return p;e.style.transformBox='fill-box';
    e.style.transformOrigin=e.dataset.org||(p.k==='growY'?'50% 100%':p.k==='growX'?'0 50%':'50% 50%');if(p.k==='line')p.l=[...e.querySelectorAll('path,line')].map(x=>[x,x.getTotalLength()]);return p});
  for(const p of o.parts){const s=p.e.style;
    if(p.dy){const h=FNS[+p.f](t);if(h!==p.h){p.h=h;p.e.innerHTML=h}continue}
    if(p.f!==undefined){const m=FNS[+p.f](t),k=m.s===undefined?1:m.s;s.transform=`translate(${m.x||0}px,${m.y||0}px) rotate(${m.r||0}deg) scale(${k})`;s.opacity=m.o===undefined?1:m.o;continue}
    const u=clamp((t-p.t)/p.d),e=E.out(u);let op=clamp(u*2.2),tr='none';
    if(p.k==='soft')tr=`translateY(${(1-e)*30}px)`;else if(p.k==='right')tr=`translateX(${(1-e)*-70}px)`;else if(p.k==='left')tr=`translateX(${(1-e)*70}px)`;
    else if(p.k==='scale')tr=`scale(${.72+.28*e})`;else if(p.k==='growY')tr=`scaleY(${Math.max(.001,E.inout(u))})`;else if(p.k==='growX')tr=`scaleX(${Math.max(.001,E.inout(u))})`;
    else if(p.k==='stamp')tr=`scale(${2.1-1.1*E.out(u)})`;
    else if(p.k==='line')for(const [x,L] of p.l){x.style.strokeDasharray=L;x.style.strokeDashoffset=L*(1-E.inout(u))}
    if(p.o)op*=1-clamp((t-p.o)/.22);
    s.transform=tr;s.opacity=op}
}
const pop=(t,v=.35)=>sfx(t+.04,'pop_ui',v),rus=(t,v=.35)=>sfx(t,'paper_rustle',v);
const HU=o=>A(Object.assign({parent:document.getElementById('hud'),float:0,cls:'noshadow',exit:'fade',dout:.3},o));
const SCN=[],SC=(t,who,tr,html,bar=0)=>SCN.push({t,who,tr,html,bar});
const PL1=(k,w)=>FLIP(k,'विनायकराव',C.blue,'मुलगा','#2A8C82',w),PL2=()=>PLATE('प्रकाशराव',C.hal);
const TT=(t,y,s,txt,col=C.ink,out=0,x=540)=>an(t,T(x,y,s,txt,col),'soft',.4,out);
const RV=ROOM(0,1080,'v'),RP=ROOM(0,1080,'p');
// arm poses [elbow x, elbow y, hand x, hand y]
const DL=[-92,-310,-88,-222],DR=[92,-310,88,-222],HL=[-96,-312,-54,-262],HR=[96,-312,54,-262],CRL=[-70,-318,34,-300],CRR=[96,-330,-34,-326],HEADR=[118,-372,62,-486],OUTR=[128,-330,206,-352],OUTL=[-128,-330,-206,-352],UPR=[122,-344,116,-448],GIVR=[112,-322,178,-300],GIVL=[-112,-322,-178,-300],OPENL=[-122,-330,-168,-392],OPENR=[122,-330,168,-392];

// ---------- cues ----------
const A1=q('एक कोटीचं'),A2=q('मुलाच्या नावावर'),B0=q('आज तेच'),B1=q('वृद्धाश्रमात'),F0=q('त्यांच्या मित्रानेही'),F1=q('घर मुलाच्याच'),F2=q('तो मात्र'),F3=q('मालक',F2),K0=q('काय वेगळं'),
 V0=q('समजा'),V1=q('विनायकराव'),V2=q('गिफ्ट डीड',V1),V3=q('मुलगा खूश'),V4=q('सून'),P0=q('दुसरे'),P1=q('प्रकाशराव'),P2=q('मृत्युपत्र',P1),P3=q('मुलगा नाराज'),P4=q('म्हणाला'),P5=q('बाबा'),R0=q('मग बरोबर'),
 M0=q('गिफ्ट डीड नोंदवलं'),M1=q('नोंदवलं'),M2=q('घराचा मालक'),M3=q('लगेच'),W0=q('मृत्युपत्रात'),W1=q('वडील असेपर्यंत'),W2=q('मालक वडीलच'),W3=q('आणि ते'),W4=q('बदलता'),S0=q('म्हणजे एकाने'),S1=q('एकाने'),S2=q('घर दिलं'),S3=q('दुसऱ्याने'),S4=q('शब्द'),
 D0=q('दोन वर्षांनी'),D1=q('घरात भांडण'),D2=q('विनायकरावांना'),D3=q('घर आता'),U0=q('तुम्ही म्हणाल'),U1=q('मुलगाच'),U2=q('पण भांडण'),U3=q('तरी ते'),U4=q('कारण मालक'),
 X0=q('मुलावर विश्वास'),X1=q('नव्हती'),X2=q('स्वतःचा'),X3=q('न लिहिता'),X4=q('ही चूक',X3),L0=q('ते घर कायद्याने'),L1=q('परत'),L2=q('पण त्यासाठी'),L3=q('म्हातारपणी'),L4=q('लढावं'),
 G0=q('घर आत्ताच'),G1=q('गिफ्ट डीडमध्ये'),G2=q('दोन गोष्टी'),G3=q('आम्ही'),G4=q('आणि आमचा'),G5=q('मुलगा करणार'),C0=q('तुम्ही काय'),C1=q('गिफ्ट डीड',C0),C2=q('की मृत्युपत्र'),C3=q('कमेंट');

// ---------- 1 hook: stamp paper, house, plate flips ----------
SC(-1,'v','cut',OUT()+T(540,330,84,`<tspan font-family="P" font-weight="900" fill="${C.ok}">200</tspan> रुपयांच्या स्टॅम्प ड्युटीत`)+an(A1,N(540,480,150,'₹1 <tspan font-family="M" font-weight="800">कोटीचं घर</tspan>',C.blueD),'scale',.35)
 +an(A1+.05,G(690,1430,1.5,HOME()),'growY',.45)+an(A1+.4,G(690,1092,.9,DY(t=>PL1(sp(t,A2+.1,.55),340))),'scale',.3)
 +DY(t=>G(262,1458,1.2,VIN({mood:t<A2+.6?1:0,blink:blink(t,1),look:t>A1&&t<A2+.8?.8:0,L:pose(t,[[0,DL],[1.35,[-100,-312,-84,-250]]]),R:pose(t,[[0,OUTR],[1.35,[104,-318,84,-250]]]),Lb:1})))
 +DY(t=>{const p=sp(t,1.3,.5);return G(lerp(665,262,p),lerp(1080,1160,p),lerp(1.12,.52,p),`<g transform="rotate(${lerp(4,0,p)})">${STAMP()}</g>`)}));
rus(1.3,.35);pop(A2+.2,.45);

// ---------- 2 old-age home ----------
SC(B0-.1,'v','fade',RV+TT(B0,340,88,'आज तेच वडील')+TT(B1,490,150,'वृद्धाश्रमात',C.red)
 +an(B1,`<g filter="url(#sh)"><rect x="430" y="640" width="430" height="104" rx="16" fill="${C.blueD}"/></g>`+T(645,712,62,'वृद्धाश्रम','#fff'),'soft',.4)+G(645,1430,1,DOOR(0))+G(985,1440,1.2,PLANT())
 +DY(t=>{const p=E.out(clamp((t-B0+.1)/1.35));return G(lerp(-130,300,p),1456,1.2,VIN({mood:-1,blink:blink(t),look:t>B1?.9:.3,tilt:t>B1?3:0,walk:walk(t,B0-.1,B0+1.2),L:[-90,-310,-104,-226],held:G(-104,-92,.86,BAG())}))}));
sfx(B1+.03,'impact_bass',.35);

// ---------- 3 the friend: writes the house in the same way, still the owner ----------
SC(F0-.25,'p','slide',RP+TT(F0,330,84,'त्यांच्या मित्रानेही')+TT(F1,470,104,'मुलाच्याच नावाने',C.halD,F2-.22)+TT(F2,470,116,'आजही मालक',C.halD)
 +G(300,1430,1.06,DOOR(1))+G(300,668,1,DY(t=>`<g transform="scale(${1+.14*Math.sin(Math.PI*clamp((t-F3)/.6))})">${PL2()}</g>`))+G(985,1440,1.2,PLANT())
 +DY(t=>G(300,1426,1.08,PRA({mood:1,blink:blink(t,2),look:t<F2?.9:0,R:pose(t,[[0,GIVR],[F2,UPR]]),L:DL})))
 +an(F1-.35,G(660,1130,1.12,WILL()+`<rect x="-108" y="22" width="216" height="62" rx="8" fill="${C.halL}"/>`+T(0,68,44,'घर → मुलगा',C.halD)),'left',.4)
 +DY(t=>t>F1&&t<F2+.1?`<g opacity="${1-sp(t,F2-.1,.2)}">${G(lerp(560,770,sp(t,F1+.1,1)),1210+Math.sin(t*22)*7,1,PEN())}</g>`:'')
 +an(F3,TICK(510,668,42),'scale',.3));
rus(F1-.3,.3);pop(F3,.45);

// ---------- 4 what did he do differently? two men, one question ----------
const DUO=(t0,inner)=>ROOM(0,540,'v')+ROOM(540,540,'p')+'<rect x="534" y="0" width="12" height="1920" fill="#fff"/>'+inner;
SC(K0-.05,'s','fade',DUO(K0,TT(K0,340,120,'काय <tspan fill="'+C.red+'">वेगळं</tspan>')+TT(q('केलं त्याने'),470,104,'केलं त्याने?')
 +DY(t=>G(268,1470,1.22,VIN({mood:-1,blink:blink(t,1),look:t>K0+.2?.9:0})))+DY(t=>G(690,1470,1.22,PRA({mood:1,blink:blink(t),look:t>K0+.4?-.7:0})))
 +an(K0+.25,G(478,690,1,`<circle r="92" fill="${C.ink}"/>`+T(0,48,140,'?','#fff')),'scale',.35)));
pop(K0+.25,.4);

// ---------- 5 Vinayakrao: gift deed, everybody happy ----------
SC(V0-.1,'v','fade',RV+TT(V0,330,84,'समजा, पहिले',C.ink,V2-.22)+TT(V1,480,140,'विनायकराव',C.blueD,V2-.22)+TT(V2,330,84,'विनायकराव',C.blueD)+TT(V2,480,130,'गिफ्ट डीड केलं',C.ok)
 +G(478,1430,1.02,DOOR(0))+G(478,690,.96,PL1(0))+G(985,1440,1.2,PLANT())
 +DY(t=>{const p=E.out(clamp((t-V4+.1)/.5));return p>0?G(lerp(1250,752,p),1448,1,SUN({mood:1,blink:blink(t,2.2),look:-.6,walk:walk(t,V4-.1,V4+.35),L:pose(t,[[0,DL],[V4+.3,OPENL]]),R:DR})):''})
 +DY(t=>{const p=E.out(clamp((t-V1-.35)/.7));return G(lerp(1200,512,p),1452,1.06,SON1({mood:t>V2+.4?1:0,blink:blink(t,.6),look:-.8,walk:walk(t,V1+.35,V1+1),L:pose(t,[[0,DL],[V2,GIVL],[V3+.1,[-100,-312,-58,-282]]]),R:pose(t,[[0,DR],[V3+.1,[100,-312,58,-282]]]),Lb:1}))})
 +DY(t=>G(196,1456,1.1,VIN({mood:1,blink:blink(t,1),look:t>V1+.5?.8:0,L:DL,R:pose(t,[[0,DR],[V2-.35,GIVR],[V3+.2,DR]])})))
 +DY(t=>{const a=sp(t,V2-.35,.35),b=sp(t,V2+.35,.4);return a>0?`<g opacity="${a}">${G(lerp(385,512,b),lerp(1100,1140,b),lerp(.62,.72,b),DEED())}</g>`:''}));
rus(V2-.1,.35);pop(V3,.35);pop(V4,.35);

// ---------- 6 Prakashrao: will, son upset ----------
SC(P0-.25,'p','slide',RP+TT(P0,330,84,'दुसरे',C.ink,P2-.22)+TT(P1,480,140,'प्रकाशराव',C.halD,P2-.22)+TT(P2,330,84,'प्रकाशराव',C.halD,P4-.22)+TT(P2,480,130,'मृत्युपत्र केलं',C.ink,P4-.22)
 +G(262,1430,1.06,DOOR(1))+G(262,668,1,PL2())+G(985,1440,1.2,PLANT())
 +DY(t=>G(262,1426,1.08,PRA({mood:t>P5?-1:1,blink:blink(t,1.4),look:t>P3?.8:0,L:pose(t,[[0,DL],[P2-.2,HL]]),R:pose(t,[[0,DR],[P2-.2,HR]]),Lb:1,over:t>P2-.25?`<g opacity="${sp(t,P2-.25,.3)}">${G(0,-262,.66,WILL())}</g>`:''})))
 +DY(t=>{const p=E.out(clamp((t-P3+.35)/.7));return p>0?G(lerp(1250,690,p),1456,1.08,SON2({mood:t>P3+.35?-1:0,blink:blink(t,.3),look:-.8,tilt:t>P5?-4:0,walk:walk(t,P3-.35,P3+.3),talk:talk(t,P5+.05,R0-.25),L:pose(t,[[0,DL],[P3+.4,CRL],[P5,OPENL]]),R:pose(t,[[0,DR],[P3+.4,CRR],[P5,DR]]),Lb:t>P5?1:0})):''})
 +an(P5-.08,SAY(360,235,650,330,['','',''],10,C.ink,640,860),'scale',.35)+an(P5,T(685,322,66,'बाबा,',C.ink),'soft',.3)+an(q('माझ्यावर'),T(685,412,72,'माझ्यावर विश्वास',C.red),'soft',.3)+an(q('नाही का'),T(685,504,72,'नाही का?',C.red),'soft',.3));
rus(P2-.2,.3);pop(P5,.4);

// ---------- 7 who was right? ----------
SC(R0-.05,'s','fade',DUO(R0,TT(R0,340,110,'मग बरोबर')+TT(q('कोण होतं'),480,140,'कोण होतं?',C.red)
 +DY(t=>G(262,1880,2,VIN({mood:1,blink:blink(t,1),look:.7,L:[-92,-310,-52,-262],R:[92,-310,54,-262]})))+DY(t=>G(790,1880,2,PRA({mood:0,blink:blink(t,.4),look:-.7})))
 +an(R0+.1,G(262,1340,.86,DEED()),'soft',.35)+an(R0+.25,G(712,1340,.86,WILL()),'soft',.35)));
pop(R0+.3,.4);

// ---------- 8 mechanism 1: registered = the son is the owner at once ----------
SC(M0-.1,'v','fade',RV+TT(M0,330,96,'गिफ्ट डीड नोंदवलं',C.ink)+TT(M2,480,116,'घराचा मालक',C.blueD,M3-.22)+TT(M3,480,122,'मालक लगेच मुलगा',C.red)
 +G(520,1430,.94,DOOR(1))+G(520,690,1.7,DY(t=>PL1(sp(t,M3,.5))))+G(985,1440,1.2,PLANT())
 +DY(t=>t>M3+.05?`<g opacity="${sp(t,M3+.05,.25)}">${G(520,1426,.96,SON1({mood:1,blink:blink(t),R:pose(t,[[0,DR],[M3+.2,UPR]])}))}</g>`:'')
 +DY(t=>{const p=sp(t,M3-.1,.6);return G(lerp(520,752,p),lerp(1426,1470,p),lerp(.96,1.06,p),VIN({mood:t>M3+.3?-1:1,blink:blink(t,2),look:t>M3+.3?-.8:-.4,walk:walk(t,M3-.1,M3+.5)}))})
 +an(M0,G(232,1190,.92,DEED()),'right',.4)+an(M1,G(286,1300,.92,SEAL('नोंदवलं')),'stamp',.25));
sfx(M1+.12,'stamp',.55);pop(M3+.2,.5);

// ---------- 9 mechanism 2: a will = the father stays the owner, and it can be changed ----------
SC(W0-.25,'p','slide',RP+TT(W0,330,96,'मृत्युपत्रात')+TT(W1,480,112,'वडील असेपर्यंत',C.ink,W2-.22)+TT(W2,480,128,'मालक वडीलच',C.halD,W3-.22)+TT(W3+.4,480,112,'कधीही बदलता येतं',C.ok)
 +G(610,1430,.94,DOOR(1))+G(610,690,1.55,DY(t=>`<g transform="scale(${1+.1*Math.sin(Math.PI*clamp((t-W2)/.6))})">${PL2()}</g>`))+G(985,1440,1.2,PLANT())
 +DY(t=>G(610,1426,.98,PRA({mood:1,blink:blink(t,.9),look:t>W3?-.9:0,L:pose(t,[[0,DL],[W3,GIVL]]),R:pose(t,[[0,DR],[W2,UPR],[W3,DR]])})))
 +an(W0,G(238,1170,1.12,WILL()+`<rect x="-108" y="22" width="216" height="62" rx="8" fill="${C.halL}"/>`+T(0,68,44,'घर → मुलगा',C.halD)),'right',.4)
 +an(W3+.3,`<path d="M124 1212 H350" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/>`,'line',.4)
 +an(W4+.1,G(238,1312,1.12,`<rect x="-108" y="-36" width="216" height="62" rx="8" fill="${C.okL}"/>`+T(0,10,44,'घर → ______',C.ok)),'soft',.35)
 +DY(t=>t>W3+.15?`<g opacity="${sp(t,W3+.15,.2)}">${G(t<W4?lerp(130,350,sp(t,W3+.3,.4)):lerp(230,330,sp(t,W4,.45)),t<W4?1212:lerp(1212,1318,sp(t,W4,.2)),1,PEN())}</g>`:''));
pop(W2,.45);rus(W3+.3,.3);

// ---------- 10 one gave the house, the other only his word ----------
SC(S0-.1,'s','fade',DUO(S0,TT(S1,350,70,'एकाने',C.ink,0,270)+TT(S2,462,100,'घर दिलं',C.blueD,0,270)+TT(S3,350,66,'दुसऱ्याने फक्त',C.ink,0,810)+TT(S4,462,92,'शब्द दिला',C.halD,0,810)
 +G(210,1430,.98,DOOR(1))+G(740,1430,.98,DOOR(1))+G(210,726,.92,PL1(1))+G(740,726,.92,PL2())
 +DY(t=>G(182,1426,.98,SON1({mood:1,blink:blink(t,.5),look:t>S2?.6:0})))+DY(t=>G(424,1462,.92,VIN({mood:t>S2?-1:0,blink:blink(t,1.2),look:t>S2?-.8:0,L:[-92,-310,-52,-262],R:[92,-310,54,-262],Lb:1,over:G(0,-272,.42+.1*sp(t,S1,.4),DEED())})))
 +DY(t=>G(740,1426,1,PRA({mood:1,blink:blink(t),L:[-96,-312,-50,-268],R:[96,-312,52,-268],Lb:1,over:G(0,-272,.42+.14*sp(t,S3,.4),WILL())})))+G(990,1440,1.15,PLANT())));
pop(S2,.45);pop(S4,.45);

// ---------- 11 two years later: the fight ----------
SC(D0-.1,'v','fade',RV+an(D0,G(540,360,1.25,CAL('2','वर्षांनी')),'scale',.35,D1-.22)+TT(D1,360,120,'घरात भांडण',C.red,D2-.22)+TT(D2,350,96,'विनायकरावांना',C.blueD,D3-.22)+TT(q('ऐकावं'),475,96,'ऐकावं लागलं',C.ink,D3-.22)
 +G(300,1430,1.12,DOOR(1))+G(300,622,1.02,PL1(1))+G(985,1440,1.2,PLANT())
 +DY(t=>G(302,1426,1.1,SON1({mood:-1,blink:blink(t,.8),look:.7,tilt:t>D3?3:0,talk:talk(t,D1+.1,D2)+talk(t,D3+.1,U0-.15),R:pose(t,[[0,DR],[D1,OPENR],[D2,DR],[D3,OUTR]],.3),L:DL})))
 +DY(t=>{const p=sp(t,D3+.2,.7);return G(lerp(668,716,p),1462,1.12,VIN({mood:-1,blink:blink(t,2),look:t<D3+.5?-.8:-.2,tilt:t>D3+.5?-5:0,talk:talk(t,D1+.35,D2-.1)*.8,walk:walk(t,D3+.2,D3+.8)*.6,L:pose(t,[[0,DL],[D1+.2,OPENL],[D2,DL]],.3)}))})
 +an(D1+.1,`<path d="M470 800 l44 40 l-34 12 l46 44" fill="none" stroke="${C.red}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`,'scale',.25,D2)
 +an(D3,SAY(500,330,520,250,['घर आता','माझं आहे'],90,'#fff',400,868,C.red),'scale',.3));
pop(D0,.35);sfx(D1+.05,'thud',.4);sfx(D3+.05,'impact_bass',.4);

// ---------- 12 false ending: was the son bad? ----------
SC(U0-.1,'v','fade',RV+an(U0,`<g filter="url(#sh)"><rect x="90" y="290" width="900" height="290" rx="40" fill="#fff"/></g><circle cx="190" cy="385" r="48" fill="${C.greyL}"/><circle cx="190" cy="370" r="18" fill="${C.grey}"/><path d="M156 414 q0 -26 34 -26 q34 0 34 26z" fill="${C.grey}"/>`+T(262,404,60,'तुम्ही म्हणाल',C.mid,'start'),'soft',.35)+an(U1,T(262,520,96,'मुलगाच वाईट',C.ink,'start'),'soft',.35)
 +DY(t=>G(480,1960,2.15,SON1({mood:t>U1+.5?-1:0,blink:blink(t,.2),look:t>U1?-.5:0,tilt:4*sp(t,U1,.5),L:pose(t,[[0,DL],[U1+.2,OPENL]]),R:pose(t,[[0,DR],[U1+.2,OPENR]])})))
 +an(q('निघाला'),G(790,770,1,`<circle r="76" fill="${C.ink}"/>`+T(0,40,116,'?','#fff')),'scale',.3));
pop(U1,.35);

// ---------- 13 the same fight in the other house, but he stays ----------
SC(U2-.25,'p','slide',RP+TT(q('प्रकाशरावांच्या'),330,96,'प्रकाशरावांच्या',C.halD,U3-.22)+TT(q('घरातही'),470,112,'घरातही झालं',C.red,U3-.22)+TT(U3,330,84,'तरी ते घरातच राहिले')+TT(U4,480,128,'मालक तेच होते',C.halD)
 +G(420,1430,1.12,DOOR(1))+G(420,640,1.1,DY(t=>`<g transform="scale(${1+.14*Math.sin(Math.PI*clamp((t-U4)/.6))})">${PL2()}</g>`))+G(990,1440,1.2,PLANT())
 +an(U2+.2,`<path d="M590 800 l44 40 l-34 12 l46 44" fill="none" stroke="${C.red}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`,'scale',.25,U3)
 +DY(t=>G(420,1426,1.12,PRA({mood:t<U3?-1:1,blink:blink(t,1),look:t<U4?.6:0,talk:talk(t,U2+.5,U3-.3)*.7,L:DL,R:pose(t,[[0,OPENR],[U3,DR],[U4,UPR]],.35)})))
 +DY(t=>G(735,1462,1.05,SON2({mood:-1,blink:blink(t,.4),look:-.7,talk:talk(t,U2+.2,U3-.5),L:pose(t,[[0,OPENL],[U3,CRL]],.4),R:pose(t,[[0,DR],[U3,CRR]],.4),Lb:t<U3?1:0})))
 +an(U4+.35,TICK(654,640,44),'scale',.3));
sfx(U2+.25,'thud',.35);pop(U4+.3,.5);

// ---------- 14 trust was not the mistake ----------
SC(X0-.1,'v','fade',RV+TT(X0,330,96,'मुलावर विश्वास')+TT(q('ही चूक',X0),480,122,'ही चूक नव्हती',C.ok)+G(985,1440,1.2,PLANT())
 +G(700,1000,1,`<rect x="-150" y="-190" width="300" height="250" rx="14" fill="#fff"/><rect x="-130" y="-170" width="260" height="210" rx="8" fill="#BFE0F2"/><path d="M0 -170 V40 M-130 -65 H130" stroke="#fff" stroke-width="12"/>`)
 +DY(t=>G(302,1462,1.22,VIN({mood:1,blink:blink(t,1),look:.7,R:pose(t,[[0,DR],[X0+.35,[132,-372,196,-386]]],.6)})))
 +DY(t=>G(590,1462,1.22,SON1({mood:1,blink:blink(t,.2),look:-.7})))
 +DY(t=>{const p=sp(t,X0+.35,.6);return p>0?`<g opacity="${clamp(p*4-3)}">${G(302,1462,1.22,`<circle cx="196" cy="-386" r="19" fill="${C.skin}"/>`)}</g>`:''})
 +an(X1,TICK(450,700,70),'scale',.35));
pop(X1,.5);

// ---------- 15 giving the house without writing your own right was ----------
SC(X2-.1,'v','fade',RV+TT(X2,330,96,'स्वतःचा हक्क')+TT(X3,480,116,'न लिहिता घर देणं',C.red)
 +an(X2,G(405,1000,2.1,DEED(330,400)),'soft',.4)
 +an(X3,`<rect x="120" y="1022" width="570" height="236" rx="18" fill="#fff"/><rect x="120" y="1022" width="570" height="236" rx="18" fill="none" stroke="${C.red}" stroke-width="7" stroke-dasharray="22 16"/>`+T(405,1106,60,'माझा हक्क',C.ink)+`<path d="M190 1196 H620" stroke="${C.grey}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`,'soft',.35)
 +an(X4,CROSS(700,1022,72),'scale',.3)+an(X4,T(405,1362,78,'ही चूक होती',C.red),'soft',.35));
rus(X2,.3);sfx(X4+.05,'impact_bass',.35);

// ---------- 16 the law helps, but it is a fight ----------
SC(L0-.1,'v','fade',OUT()+TT(L0,330,96,'कायद्याने घर',C.ink,L2-.22)+TT(L1,480,116,'परत मिळू शकतं',C.ok,L2-.22)+TT(L3,330,100,'म्हातारपणी')+TT(L4,480,130,'लढावं लागतं',C.red)
 +an(L0,G(600,1430,1.12,COURT()),'soft',.4)
 +an(L0+.25,`<g filter="url(#sh)"><rect x="280" y="620" width="580" height="130" rx="20" fill="#fff"/></g>`+T(570,676,44,'ज्येष्ठ नागरिक कायदा')+T(570,726,38,'कलम 23',C.mid||'#5B6472','middle',600),'soft',.35)
 +an(L0+.3,G(600,846,.94,DY(t=>FLIP(sp(t,L1,.55),'मुलगा','#2A8C82','विनायकराव',C.blue))),'scale',.3,L2)
 +DY(t=>{const p=E.out(clamp((t-L2)/2.1));return G(lerp(150,250,p),1470,1.16,VIN({mood:t>L2?-1:t>L1?1:0,blink:blink(t,1),look:.8,tilt:t>L3?4:0,walk:walk(t,L2,L2+1.7)*.55,R:pose(t,[[0,DR],[L2-.1,[104,-312,98,-250]]],.3),held:t>L2-.1?`<g opacity="${sp(t,L2-.1,.3)}">${STICK(98)}</g>`:''}))})
 +an(L3,G(610,1470,1.15,FILES(3)),'soft',.35)+an(L4,G(610,1353,1.15,FILES(4)),'soft',.35));
pop(L1,.4);pop(L4,.35);

// ---------- 17 what to write ----------
const row=(y,t,a,b,who,tb)=>`<rect x="108" y="${y}" width="714" height="272" rx="20" fill="#fff" opacity=".55"/><rect x="112" y="${y+4}" width="706" height="264" rx="18" fill="none" stroke="#A9CDB4" stroke-width="5" stroke-dasharray="18 14"/><circle cx="170" cy="${y+70}" r="34" fill="none" stroke="#A9CDB4" stroke-width="6"/>`
 +an(t,`<rect x="108" y="${y}" width="714" height="272" rx="20" fill="#fff"/><circle cx="170" cy="${y+70}" r="34" fill="none" stroke="#A9CDB4" stroke-width="6"/>`,'fade',.25)+an(t,T(228,y+92,60,a,C.ink,'start'),'soft',.35)+an(tb,T(228,y+178,68,b,C.ok,'start'),'soft',.35)+an(tb+.1,TICK(170,y+70,36),'scale',.3)
 +an(t,`<svg x="620" y="${y+10}" width="200" height="262" viewBox="-100 -610 200 262" style="overflow:hidden">${DY(tt=>who({mood:1,blink:blink(tt,y)}))}</svg>`,'fade',.3);
SC(G0-.1,'v','fade',RV+TT(G0,390,104,'घर आत्ताच द्यायचं?',C.blueD,G1-.22)+TT(G1,330,84,'गिफ्ट डीडमध्ये')+TT(G2,465,122,'2 गोष्टी लिहा',C.ok)
 +an(G0,`<g filter="url(#sh)"><rect x="80" y="540" width="770" height="940" rx="20" fill="#F3F8E9"/></g><rect x="108" y="568" width="714" height="170" rx="12" fill="#CFE6C6"/><g opacity=".6"><g transform="translate(190 653)">${ROS(56,C.ok)}</g><g transform="translate(740 653)">${ROS(56,C.ok)}</g></g>`+T(465,680,84,'गिफ्ट डीड')+row(800,G3,'आम्ही शेवटपर्यंत','इथेच राहणार',VIN,q('इथेच'))+row(1130,G4,'आमचा सांभाळ','मुलगा करणार',SON1,G5),'soft',.4));
rus(G0,.3);pop(q('इथेच'),.45);pop(G5,.45);

// ---------- 18 vote ----------
const VC=(x,lt,who,paper,name,col,bg)=>`<g filter="url(#sh)"><rect x="${x}" y="560" width="380" height="600" rx="34" fill="${bg}"/></g>`+paper+T(x+190,1112,66,name,col);
SC(C0-.1,'s','fade',DUO(C0,TT(C0,360,130,'तुम्ही काय कराल?')
 +an(C0+.1,`<g filter="url(#sh)"><rect x="70" y="540" width="380" height="600" rx="34" fill="#fff" opacity=".6"/><rect x="480" y="540" width="380" height="600" rx="34" fill="#fff" opacity=".6"/></g>`+G(260,810,1.12,DEED())+G(670,810,1.12,WILL()),'soft',.35)
 +an(C1,`<rect x="70" y="540" width="380" height="600" rx="34" fill="none" stroke="${C.ok}" stroke-width="10"/>`+T(260,1102,74,'गिफ्ट डीड',C.ok),'soft',.3)+an(C2+.15,`<rect x="480" y="540" width="380" height="600" rx="34" fill="none" stroke="${C.hal}" stroke-width="10"/>`+T(670,1102,74,'मृत्युपत्र',C.halD),'soft',.3)));
pop(C1,.45);pop(C2+.15,.45);
{const n0=ITEMS.length,s0=SFX.length;COMMENT_BOX(C1-.1,VOEND+.1,C2+.35,C3+.42,'मृत्युपत्र',{x:460,y:1345,w:720,col:C.halD,typeDur:.55});
 const bx=ITEMS[n0];bx.enter='fade';bx.fn=(t,lt)=>({dy:30*(1-E.out(clamp(lt/.5)))});for(let i=SFX.length-1;i>=s0;i--)if(SFX[i].type==='whoosh')SFX.splice(i,1)}

// ---------- 19 end card ----------
SC(VOEND,'e','fade',`<rect width="1080" height="1920" fill="#FFF9EC"/>`+an(VOEND+.05,`<g filter="url(#sh)"><rect x="140" y="560" width="800" height="430" rx="40" fill="#fff"/></g><image href="a/logo_gold.png" x="340" y="637" width="400" height="276"/>`,'soft',.5)
 +an(VOEND+.4,['माहिती 30 डिसें 2026 पर्यंत · कायदेशीर सल्ला नाही','वारसा नियम धर्मानुसार वेगळे असू शकतात'].map((s,i)=>T(540,1330+i*54,36,s,'#5B6472','middle',600)).join(''),'soft',.4));
sfx(VOEND+.1,'chime_magic',.3);
{const n1=ITEMS.length;FOLLOW_FLIP(VOEND+.35,END+1,VOEND+1.45,{x:540,y:1130,w:800,col:C.blue,fs:46});ITEMS[n1].enter='fade'}

// ---------- scenes -> items. slide = the camera moves from one home to the other ----------
SCN.forEach((s,i)=>{const nx=SCN[i+1],sl=.45,t1=nx?nx.t+(nx.tr==='slide'?sl:.24):END+1;
 if(s.tr==='slide')sfx(s.t-.02,'whoosh_deep',.22);
 A({t0:s.t,t1,x:540,y:960,w:1080,z:10+i,enter:s.tr==='fade'?'fade':'none',din:s.tr==='fade'?.14:.01,exit:'none',dout:.01,float:0,cls:'noshadow',draw:anim,
  fn:t=>{let dx=0;if(s.tr==='slide')dx+=1080*(1-E.inout(clamp((t-s.t)/sl)));if(nx&&nx.tr==='slide')dx-=1080*E.inout(clamp((t-nx.t)/sl));const p=clamp((t-Math.max(0,s.t))/((nx?nx.t:END)-Math.max(0,s.t)));return {dx,s:1+.022*p}},
  html:`<div style="position:relative;width:1080px;height:1920px;overflow:hidden"><svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">${s.html}</svg></div>`})});
window.SCN=SCN;
{const d=document.createElement('div');d.style.cssText='position:absolute;left:0;top:0;width:0;height:0;overflow:hidden';d.innerHTML=`<svg width="1" height="1">${DEFS}</svg>`;document.getElementById('root').appendChild(d)} // one shared set of shadows / brass, always in the page

// ---------- logo, example tag, notes ----------
HU({t0:-1,t1:VOEND+.1,x:158,y:150,w:196,z:40,enter:'fade',din:.01,html:`<div style="height:132px;background:#fff;border-radius:18px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(20,33,61,.16)"><img src="a/logo_gold.png" style="height:114px"></div>`});
HU({t0:-1,t1:VOEND+.1,x:936,y:143,w:168,z:40,enter:'fade',din:.01,html:`<div style="height:62px;border-radius:31px;background:${C.ink};color:#fff;text-align:center;line-height:64px;${F(600,36)}">उदाहरण</div>`});
HU({t0:-1,t1:B0,x:455,y:1712,w:790,z:40,enter:'fade',din:.01,html:`<div style="text-align:center;${F(600,30)};color:#5B6472">नोंदणी फी आणि काही शहरांत अधिभार वेगळा</div>`});

// ---------- captions: every script word in order, "word|n" = n script words ----------
{const LN=['200|1 रुपयांच्या स्टॅम्प ड्युटीत,','₹1 कोटीचं घर','मुलाच्या नावावर झालं.','आज तेच वडील','!वृद्धाश्रमात आहेत.','त्यांच्या मित्रानेही घर','मुलाच्याच नावाने लिहिलं.','तो मात्र आजही मालक आहे.','काय वेगळं केलं त्याने?',
 'समजा, पहिले विनायकराव.','त्यांनी गिफ्ट डीड केलं.','मुलगा खूश, सून खूश.','दुसरे प्रकाशराव.','त्यांनी मृत्युपत्र केलं.','मुलगा नाराज झाला.','म्हणाला, बाबा,','माझ्यावर विश्वास नाही का?','मग बरोबर कोण होतं?',
 'गिफ्ट डीड नोंदवलं, की','घराचा मालक लगेच मुलगा.','मृत्युपत्रात, वडील असेपर्यंत','मालक वडीलच.','आणि ते कधीही बदलता येतं.','म्हणजे एकाने घर दिलं.','दुसऱ्याने फक्त शब्द दिला.','दोन वर्षांनी','घरात !भांडण झालं.','विनायकरावांना ऐकावं लागलं,','घर आता !माझं !आहे.',
 'तुम्ही म्हणाल,','मुलगाच वाईट निघाला.','पण भांडण प्रकाशरावांच्या','घरातही झालं.','तरी ते घरातच राहिले.','कारण मालक तेच होते.','मुलावर विश्वास ठेवणं,','ही चूक नव्हती.','स्वतःचा हक्क न लिहिता','घर देणं, ही !चूक होती.','ते घर कायद्याने','परत मिळू शकतं.','पण त्यासाठी','म्हातारपणी !लढावं लागतं.',
 'घर आत्ताच द्यायचं असेल,','तर गिफ्ट डीडमध्ये','दोन गोष्टी लिहा.','आम्ही शेवटपर्यंत','इथेच राहणार.','आणि आमचा सांभाळ','मुलगा करणार.','तुम्ही काय कराल?','गिफ्ट डीड, की मृत्युपत्र?','कमेंट करा!'];
 let i=0;const L=LN.map(tx=>{const ws=tx.split(' ').map(w=>{const m=w.split('|'),red=m[0][0]==='!',o={tx:red?m[0].slice(1):m[0],red,sw:SW[i],t:WT[i]-LEAD};i++;return o});return {ws,t0:ws[0].t,fs:tx.length>25?52:58}});
 if(i!==SW.length)throw new Error('caption words '+i+' vs script '+SW.length);
 window.CAPL=L;
 HU({t0:-1,t1:VOEND,x:455,y:1607,w:790,z:50,enter:'fade',din:.01,dout:.2,html:'<i></i>',draw:(t,lt,o)=>{let l=L[0];for(const x of L)if(t>=x.t0)l=x;
  const h=l.ws.map(w=>`<span style="color:${t>=w.t?(w.red?C.red:C.ink):'#A9B1BC'}">${w.tx}</span>`).join(' ');
  if(h!==o.lc){o.lc=h;o.inner.innerHTML=`<div class="capline" style="text-align:center;white-space:nowrap;${F(800,l.fs)};line-height:128px;height:124px;background:#fff;border-radius:26px;box-shadow:0 8px 22px rgba(20,33,61,.16)">${h}</div>`}}})}
}
