// Paper Market art kit (ep02): everything is drawn here, no Flow images. Reused by the storyboard and later by site/scenes.js.
const K={ink:'#1d2a33',paper:'#f5eedf',gold:'#f0b429',gd:'#d99a1e',green:'#1f9d55',red:'#d64545',white:'#fffdf8',skin:'#efb98a',skin2:'#d99a6a',blue:'#4a7fb5',grey:'#6d757b',gt:'#a2600a'};
const PAPER_DEFS=`<svg width="0" height="0" style="position:absolute"><defs>
<filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".013" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5 .7" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .35  0 0 0 0 .2  0 0 .45 0 -.16"/></filter>
<pattern id="hat" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="13" stroke="#1d2a33" stroke-width="3.2" opacity=".5"/></pattern>
<radialGradient id="vig" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#b98d4a" stop-opacity="0"/><stop offset="1" stop-color="#b98d4a" stop-opacity=".1"/></radialGradient></defs></svg>`;
const I=(w=7)=>`stroke="${K.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const P=(d,f='none',w=7,e='')=>`<path d="${d}" fill="${f}" ${I(w)} ${e}/>`;
const Rr=(x,y,w,h,r,f,sw=7,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${I(sw)} ${e}/>`;
const C=(x,y,r,f,w=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${I(w)}/>`;
const L=(x1,y1,x2,y2,w=7,c=K.ink,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
const TX=(x,y,t,s,f=K.ink,a='middle',e='')=>`<text x="${x}" y="${y}" font-family="P,M" font-weight="800" font-size="${s}" fill="${f}" text-anchor="${a}" ${e}>${t}</text>`;
const GG=(x,y,s,h,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${h}</g>`;
const pts=a=>'M'+a.map(p=>p.join(' ')).join(' L');
const limb=(a,w,c)=>`<path d="${pts(a)}" fill="none" ${I(w+12)}/><path d="${pts(a)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// person, origin = feet centre, ~430 high. o: kind boy|man|broker, shirt, pants, l/r = [elbow, hand], mood smile|think|sad
const MAN=(x,y,s,o={})=>{const b=o.kind==='boy',sh=o.shirt||K.gold,pt=o.pants||'#5a6b78',l=o.l||[[-84,-220],[-74,-160]],r=o.r||[[84,-220],[74,-160]],k=b?1.16:1;
 const ph=o.walk||0,leg=q=>{const dx=q*26+Math.sin(ph)*q*34,up=o.walk?Math.max(0,Math.cos(ph)*q)*26:0,f=o.face===-1?-1:1;return limb([[q*24,-150],[dx,-20-up]],30,b?K.skin:pt)+(b?limb([[q*23,-158],[(q*24+dx)/2,-100-up*.5]],38,pt):'')+P(`M${dx-f*20} ${-up} Q${dx-f*22} ${-24-up} ${dx} ${-26-up} Q${dx+f*30} ${-20-up} ${dx+f*30} ${-up}Z`,'#fff',6)};
 const arm=(q,a)=>limb([[a[0][0],a[0][1]],[a[1][0],a[1][1]]],22,K.skin)+limb([[q*50,-274],a[0]],30,sh)+C(a[1][0],a[1][1],16,K.skin,6);
 const face=`${P('M-15 -318 V-292 Q0 -278 15 -292 V-318Z',K.skin2,6)}<g transform="translate(0 -352) scale(${k})">${P('M-46 -4 q-14 -6 -13 9 q2 15 15 12',K.skin,6)}${P('M46 -4 q14 -6 13 9 q-2 15 -15 12',K.skin,6)}${P('M-46 -22 Q-50 48 0 54 Q50 48 46 -22 Q40 -62 0 -62 Q-40 -62 -46 -22Z',K.skin,7)}${
  b?P('M-50 -14 Q-64 -78 -14 -84 Q10 -98 34 -82 Q62 -68 50 -12 Q42 -26 38 -40 Q10 -24 -20 -42 Q-40 -38 -50 -14Z',K.ink,5):P('M-49 -10 Q-60 -72 -8 -78 Q56 -84 49 -10 Q44 -30 34 -44 Q-6 -44 -26 -54 Q-42 -40 -49 -10Z',K.ink,5)}
  ${o.blink?L(-24,1,-12,1,5)+L(14,1,26,1,5):`<circle cx="-18" cy="0" r="5.5" fill="${K.ink}"/><circle cx="20" cy="0" r="5.5" fill="${K.ink}"/>`}${o.mood==='think'?P('M-28 -18 L-10 -14 M12 -20 Q22 -28 32 -20','none',5):P('M-28 -16 Q-18 -23 -9 -17 M11 -17 Q20 -23 30 -16','none',5)}${P('M1 6 Q8 14 0 17','none',4)}${
  o.mood==='think'?P('M-10 32 Q2 26 14 32','none',5):o.mood==='sad'?P('M-14 36 Q0 24 16 36','none',5):P('M-16 28 Q1 46 19 28','none',5)}${o.kind==='man'?P('M-22 25 Q-10 14 1 21 Q12 14 24 25 Q12 27 1 25 Q-10 27 -22 25Z',K.ink,3):''}${o.kind==='broker'?`<circle cx="-18" cy="0" r="14" fill="none" ${I(5)}/><circle cx="20" cy="0" r="14" fill="none" ${I(5)}/>${L(-4,0,6,0,5)}`:''}</g>`;
 const bob=o.walk?-Math.abs(Math.sin(ph))*7:0;return GG(x,y,s,`<ellipse cx="0" cy="4" rx="82" ry="13" fill="url(#hat)"/>${leg(-1)}${leg(1)}<g transform="translate(0 ${bob})">${o.behind?arm(-1,l):''}${P('M-56 -288 Q0 -306 56 -288 L54 -150 Q0 -138 -54 -150Z',sh,7)}<path d="M26 -284 L50 -284 L49 -152 L30 -148Z" fill="url(#hat)" opacity=".7"/>${o.kind==='broker'?P('M-16 -294 L0 -276 L16 -294 M0 -276 L-9 -262 L-7 -206 L1 -194 L9 -206 L9 -262Z',K.red,5):P('M-20 -296 Q0 -276 20 -296','none',6)}${o.kind==='man'?L(0,-280,0,-152,5)+[ -250,-215,-180].map(v=>`<circle cx="0" cy="${v}" r="4" fill="${K.ink}"/>`).join(''):''}${o.behind?'':arm(-1,l)}${arm(1,r)}${face}</g>`)};
const BOY=(x,y,s,o={})=>MAN(x,y,s,{kind:'boy',shirt:K.gold,pants:K.blue,...o});
const SELLER=(x,y,s,o={})=>MAN(x,y,s,{kind:'man',shirt:'#e2706b',pants:'#5a6b78',...o});
const BRK=(x,y,s,o={})=>MAN(x,y,s,{kind:'broker',shirt:'#fff',pants:K.ink,...o});
const BUST=(x,y,s,c)=>GG(x,y,s,P('M-40 44 Q-40 4 0 2 Q40 4 40 44Z',c,6)+C(0,-22,24,K.skin,6)+P('M-25 -24 Q-26 -50 2 -50 Q27 -48 25 -24 Q12 -36 -4 -34 Q-18 -34 -25 -24Z',K.ink,4));
// share certificate
const CERT=(x,y,s,rot=0)=>GG(x,y,s,Rr(-122,-70,260,168,10,K.ink)+Rr(-134,-84,260,168,10,K.white)+`<rect x="-120" y="-70" width="232" height="140" rx="4" fill="none" stroke="${K.gd}" stroke-width="5" stroke-dasharray="12 7"/>`+TX(-4,-10,'SHARE',56)+L(-92,14,30,14,4,K.grey)+L(-92,34,10,34,4,K.grey)+P('M62 44 L54 84 L70 72 L86 84 L78 44Z',K.red,5)+C(70,30,25,K.gold,6)+TX(70,41,'1',30),rot);
const BLDG=(x,y,s,label)=>GG(x,y,s,P('M-150 0 V-330 H60 V0Z','#fff')+P('M60 0 V-250 H160 V0Z','#e9dfc8')+`<rect x="60" y="-250" width="100" height="250" fill="url(#hat)" opacity=".7"/>`+[0,1,2,3].map(r=>[0,1,2].map(c=>Rr(-128+c*62,-306+r*62,40,38,3,(r+c)%3?'#cfe0e6':K.gold,5)).join('')).join('')+Rr(-70,-56,52,56,3,K.ink,5)+P('M-30 -330 V-384 M-30 -384 L20 -368 L-30 -352','none',6)+L(-180,0,190,0,8)+(label?Rr(-150,-440,310,72,10,K.white)+TX(5,-388,label,46):''));
const EXCH=(x,y,s,sign='EXCHANGE')=>GG(x,y,s,P('M-330 0 H330 V-26 H-330Z','#e9dfc8')+P('M-300 -26 H300 V-52 H-300Z','#fff')+[-250,-150,-50,50,150,250].map(c=>P(`M${c-24} -52 V-270 H${c+24} V-52Z`,'#fff')+`<rect x="${c+4}" y="-268" width="18" height="214" fill="url(#hat)"/>`+P(`M${c-34} -270 H${c+34} V-290 H${c-34}Z`,'#fff',6)).join('')+P('M-310 -290 H310 V-344 H-310Z',K.gold)+TX(0,-301,sign,44)+P('M-320 -344 L0 -470 L320 -344Z','#fff')+C(0,-396,30,K.gold)+P('M-14 -392 L-2 -404 L6 -392 L16 -410','none',5)+P('M0 -470 V-540 M0 -540 L64 -520 L0 -500',K.red,6));
const DESK=(x,y,s)=>GG(x,y,s,BRK(0,-60,1.05,{l:[[-80,-216],[-40,-176]],r:[[80,-216],[46,-176]]})+P('M-190 0 V-150 H190 V0Z','#d9a86a')+P('M-210 -150 H210 V-176 H-210Z','#e9bd82')+`<rect x="60" y="-146" width="126" height="142" fill="url(#hat)" opacity=".5"/>`+Rr(-170,-124,220,70,8,K.white,6)+TX(-60,-76,'BROKER',44));
const SAFE=(x,y,s,open=0,a0=0)=>GG(x,y,s,P('M-150 0 l-6 26 h44 l4 -26 M150 0 l6 26 h-44 l-4 -26',K.ink,6)+Rr(-180,-330,360,330,26,'#9fc0ae',9)+(open?Rr(-140,-292,280,254,12,'#33464f',7)+(open===2?'':CERT(6,-166,.86,-5))+P('M180 -300 L300 -340 V-10 L180 -34Z','#86ac98',8)+`<path d="M192 -290 L292 -324 V-24 L192 -44Z" fill="url(#hat)" opacity=".5"/>`:Rr(-140,-292,280,254,12,'#b9d4c5',7)+`<path d="M60 -288 H134 V-44 H60Z" fill="url(#hat)" opacity=".5"/>`+C(-10,-166,66,K.gold,8)+C(-10,-166,18,K.white,7)+[0,60,120].map(a=>`<g transform="rotate(${a+a0} -10 -166)">${L(-10,-252,-10,-184,9)}${L(-10,-148,-10,-80,9)}</g>`).join('')));
const PHONE=(x,y,s,rot=0)=>GG(x,y,s,Rr(-88,-150,190,330,30,K.ink)+Rr(-98,-162,190,330,30,K.white,8)+L(-26,-140,22,-140,7)+TX(-3,-76,'BUY',58,K.green)+TX(-3,-24,'1 शेअर',36)+Rr(-70,10,134,58,29,K.green,6)+TX(-3,52,'ORDER',32,'#fff')+L(-60,104,50,104,5,K.grey)+L(-60,128,16,128,5,K.grey),rot);
const TAPE=(x,y,r)=>`<rect x="${x-62}" y="${y-20}" width="124" height="40" fill="#f0b429" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
const CARDP=(x,y,w,h,inner='')=>Rr(x+12,y+12,w,h,24,K.ink)+Rr(x,y,w,h,24,K.white)+inner;
const XX=(x,y,r)=>`<path d="M${x-r} ${y-r} Q${x} ${y+8} ${x+r} ${y+r} M${x+r} ${y-r} Q${x-6} ${y} ${x-r} ${y+r}" fill="none" stroke="${K.red}" stroke-width="22" stroke-linecap="round" opacity=".92"/>`;
const ARR=(d,c=K.ink,w=10,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const COIN=(x,y,r=34)=>C(x+4,y+5,r,K.ink,5)+C(x,y,r,K.gold,6)+TX(x,y+r*.4,'₹',r*1.15);
const OHLC=[[0,30],[24,58],[50,42],[40,76],[70,104],[98,84],[82,122],[116,150],[144,132],[130,176]];
const CNDL=(x,y,w,k,dn=0,n=10)=>OHLC.slice(0,n).map(([o,c],i)=>{if(dn){o=180-o;c=180-c}const u=c>=o,cx=x+i*w,t=y-Math.max(o,c)*k;return L(cx,y-Math.min(o,c)*k+22,cx,t-26,6)+Rr(cx-w*.3,t,w*.6,Math.max(12,Math.abs(c-o)*k),4,u?K.green:K.red,6)}).join('');
const SHIELD=(x,y,s,dx=0)=>GG(x,y,s,P('M8 -128 L116 -88 V14 Q116 104 8 152 Q-100 104 -100 14 V-88Z',K.ink)+P('M0 -138 L108 -98 V4 Q108 94 0 142 Q-108 94 -108 4 V-98Z',K.gold,9)+P('M-66 0 Q0 -66 66 0 Q0 62 -66 0Z','#fff',8)+C(dx,-2,25,K.blue,7)+`<circle cx="${dx}" cy="-2" r="10" fill="${K.ink}"/>`);
const SCALE=(x,y,s,t)=>GG(x,y,s,P('M-110 0 H110 L80 -34 H-80Z','#d9a86a')+Rr(-12,-470,24,440,8,'#e9bd82')+GG(0,-460,1,Rr(-290,-12,580,24,12,K.gold)+[[-250,K.green,'मागणी'],[250,K.red,'पुरवठा']].map(([q,c,n])=>GG(q,0,1,P('M0 8 L-96 170 M0 8 L96 170','none',6)+P('M-110 170 H110 Q90 250 0 250 Q-90 250 -110 170Z',c)+TX(0,228,n,42,'#fff'),-t)).join('')+C(0,0,24,'#fff'),t));
const LENS=(x,y,s)=>GG(x,y,s,P('M58 58 L130 130','none',30)+C(0,0,78,'rgba(207,224,230,.55)',12)+P('M-44 -20 Q-30 -48 0 -50','none',7));

// ---------- ep03 additions: trading vs investing ----------
const TEAL='#5fa39a';
const TRD=(x,y,s,o={})=>BOY(x,y,s,o);                                      // trader = the series boy
const INV=(x,y,s,o={})=>MAN(x,y,s,{kind:'man',shirt:TEAL,pants:'#6b5a4a',...o});   // investor
const CLOCK=(x,y,s,hr=9,mn=0)=>GG(x,y,s,C(9,11,150,K.ink)+C(0,0,150,K.white,10)+Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30})">${L(0,-128,0,i%3?-116:-104,i%3?6:10)}</g>`).join('')+`<g transform="rotate(${hr*30+mn*.5})">${L(0,14,0,-66,14)}</g><g transform="rotate(${mn*6})">${L(0,18,0,-100,9,K.red)}</g>`+C(0,0,11,K.gold,6));
const CAL=(x,y,s,top,big,c=K.gold,fs=130)=>GG(x,y,s,Rr(-138,-148,300,330,22,K.ink)+Rr(-150,-160,300,330,22,K.white,8)+Rr(-150,-160,300,88,22,c,8)+TX(0,-98,top,52)+TX(0,88,big,fs)+[-80,80].map(d=>Rr(d-10,-188,20,56,8,K.ink,4)).join(''));
const CHEST=(x,y,s,open=0)=>GG(x,y,s,P('M-150 0 v24 M150 0 v24','none',16)+Rr(-180,-400,360,400,16,'#d9a86a',9)+`<rect x="60" y="-394" width="114" height="388" fill="url(#hat)" opacity=".45"/>`+[0,1,2].map(i=>Rr(-152,-376+i*126,304,106,10,'#e9bd82',7)+C(0,-323+i*126,13,K.gold,6)).join('')+(open?Rr(-152,-376,304,106,8,'#33464f',7)+(open===2?'':CERT(10,-372,.72,-4)+Rr(-176,-340,352,112,12,'#e9bd82',8)+Rr(-92,-316,184,64,10,K.white,5)+TX(0,-268,'10 वर्षं',44)):''));
const TAG=(x,y,t,c=K.white,f=K.ink,w=250)=>P(`M${x-50} ${y-42} L${x} ${y-92} L${x+50} ${y-42}`,'none',5)+Rr(x-w/2,y-42,w,84,16,c,7)+TX(x,y+17,t,46,f);
const FLOORS=(x,y,s,n)=>GG(x,y,s,P(`M-90 0 V${-n*74-20} H90 V0Z`,'#fff')+`<rect x="44" y="${-n*74-16}" width="42" height="${n*74+12}" fill="url(#hat)" opacity=".6"/>`+Array.from({length:n},(_,r)=>[-66,-14,38].map((q,c)=>r===0&&c===1?Rr(q-4,-52,40,52,3,K.ink,4):Rr(q,-62-r*74,32,36,3,(r+c)%3?'#cfe0e6':K.gold,4)).join('')).join('')+P(`M0 ${-n*74-20} v-54 l44 14 l-44 16`,K.green,5));
// company that sinks into the ground: tilted building, cracks, ground drawn over it
const RUIN=(x,y,s,deg=-11,sink=70,crack=1)=>GG(x,y,s,`<g transform="translate(0 ${sink}) rotate(${deg})">${BLDG(0,0,1,'COMPANY')}${crack?P('M-60 -330 L-28 -262 L-64 -214 L-12 -150 L-46 -96 L-10 -20','none',9)+P('M-28 -262 L22 -226 M-12 -150 L34 -128','none',6):''}</g>`);
const TORN=(x,y,s,gap=26)=>GG(x,y,s,`<clipPath id="tl"><path d="M-160 -110 H6 L-16 -62 L18 -24 L-14 20 L16 58 L-4 120 H-160Z"/></clipPath><clipPath id="tr"><path d="M160 -110 H6 L-16 -62 L18 -24 L-14 20 L16 58 L-4 120 H160Z"/></clipPath><g transform="translate(${-gap} 0) rotate(-7)"><g clip-path="url(#tl)">${CERT(0,0,1)}</g></g><g transform="translate(${gap} 10) rotate(9)"><g clip-path="url(#tr)">${CERT(0,0,1)}</g></g>`);
const TARGET=(x,y,s)=>GG(x,y,s,C(9,11,170,K.ink)+C(0,0,170,K.white,9)+C(0,0,122,K.red,7)+C(0,0,76,K.white,7)+C(0,0,32,K.gold,7)+L(4,-4,176,-176,13)+P('M150 -150 L156 -214 L206 -262 L212 -212 L262 -206 L214 -156Z',K.gold,7));
const STAMP=(x,y,t,s=1,rot=-6,c=K.red)=>GG(x,y,s,`<rect x="-130" y="-58" width="260" height="116" rx="18" fill="${K.paper}" stroke="${c}" stroke-width="12"/>`+TX(0,/[a-z]/i.test(t)?29:24,t,/[a-z]/i.test(t)?82:70,c),rot);
const SCALE2=(x,y,s,t,a=['TRADER',K.gold],b=['INVESTOR',TEAL])=>GG(x,y,s,P('M-110 0 H110 L80 -34 H-80Z','#d9a86a')+Rr(-12,-470,24,440,8,'#e9bd82')+GG(0,-460,1,Rr(-270,-12,540,24,12,K.ink)+[[-232,a],[232,b]].map(([q,[n,c]])=>GG(q,0,1,P('M0 8 L-104 210 M0 8 L104 210','none',6)+P('M-120 210 H120 Q98 296 0 296 Q-98 296 -120 210Z',c)+TX(0,260,n,32),-t)).join('')+C(0,0,24,'#fff'),t));
const QN=(x,y,n,s=1)=>GG(x,y,s,C(6,8,62,K.ink)+C(0,0,62,K.gold,8)+TX(0,30,n,84));
const TICK=(x,y,s=1)=>GG(x,y,s,`<path d="M-26 2 L-6 24 L34 -30" fill="none" stroke="${K.green}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`);
// checklist: rows [title, sub], lit = rows written so far, tick = rows ticked
const LIST=(rows,lit=3,tick=0,y=600)=>CARDP(100,y,740,rows.length*280+60,rows.map(([a,b],i)=>{const v=y+170+i*280;return `<g opacity="${i<lit?1:.16}">`+QN(200,v,i+1)+TX(300,v+(b?6:32),a,b?76:104,K.ink,'start')+(b?TX(302,v+64,b,38,K.gt,'start'):'')+Rr(716,v-44,88,88,14,'#fff',7)+'</g>'+(i<tick?TICK(760,v,1.15):'')+(i<rows.length-1?L(140,v+140,800,v+140,4,'#d8d2c4'):'')}).join(''))+TAPE(470,y,-3);
// three time rows; the bar under each row is the holding time
const TIME=lit=>[['INTRADAY','त्याच दिवशी',110,K.blue],['SWING','काही दिवस ते आठवडे',300,K.gold],['LONG TERM','अनेक वर्षं',640,TEAL]].map(([a,b,w,c],i)=>{const v=560+i*360;return `<g opacity="${i<lit?1:.2}">`+CARDP(100,v,740,310,(i===0?CLOCK(210,v+118,.52,3,30):i===1?CAL(210,v+118,.52,'दिवस','')+[0,1,2,3,4,5].map(q=>Rr(156+(q%3)*38,v+92+(q>2?40:0),28,28,4,q<4?K.gold:'#fff',5)).join(''):[2,1,0].map(q=>CAL(196+q*17,v+126-q*13,.48,'वर्षं',q?'':'10',TEAL,150)).join(''))+TX(330,v+112,a,70,K.ink,'start')+TX(332,v+172,b,46,K.gt,'start')+Rr(146,v+236,w,34,17,c,6)+(i===2?ARR(`M${146+w-6} ${v+253} h34 m-18 -18 l20 18 l-20 18`,K.ink,8):''))+'</g>'}).join('');

// ---------- ep04 additions: one candle ----------
// real wax candle, origin = base centre, ~760 high. lit 0..1 = flame size, wk = highlight the wick
const WAX=(x,y,s,lit=1,wk=0)=>GG(x,y,s,`<ellipse cx="0" cy="6" rx="190" ry="20" fill="url(#hat)"/>`+P('M-170 -34 Q0 34 170 -34 L150 -4 Q0 46 -150 -4Z','#d9a86a',8)+
 P('M-98 -20 V-560 Q-98 -596 -60 -588 Q-20 -574 10 -590 Q60 -604 98 -566 V-20 Q0 16 -98 -20Z','#fbe7b4',9)+`<path d="M46 -14 V-580 Q90 -584 92 -560 V-22Z" fill="url(#hat)"/>`+
 P('M-98 -500 Q-104 -404 -76 -404 Q-54 -404 -58 -470 Q-58 -500 -40 -500 Q-22 -498 -24 -440 Q-22 -412 -4 -414 Q14 -418 10 -480 Q10 -540 40 -578','none',6)+
 (wk?`<path d="M0 -586 Q6 -626 -2 -664" fill="none" stroke="#f7c44a" stroke-width="44" stroke-linecap="round"/>`:'')+P('M0 -586 Q6 -626 -2 -664','none',12)+
 (lit>0?GG(-2,-640,lit,P('M0 24 Q-62 -6 -40 -78 Q-26 -124 4 -176 Q22 -118 46 -78 Q66 -6 0 24Z',K.gold,8)+`<path d="M2 10 Q-28 -8 -16 -48 Q-6 -72 4 -94 Q14 -66 24 -46 Q32 -8 2 10Z" fill="#fff3c9"/>`):''));
const YV=v=>1390-(v-90)*23;                                   // price -> y on the day pages (90..120)
// chart candle. d={o,h,l,c}, Y = price -> y, o: w half width, f body fill, sw, hl = highlight wicks, nw = no wicks
const CN=(x,d,Y=YV,o={})=>{const w=o.w||85,t=Y(Math.max(d.o,d.c)),b=Y(Math.min(d.o,d.c)),f=o.f||(d.c>=d.o?K.green:K.red),wk=(a,z)=>(o.hl?`<line x1="${x}" y1="${a}" x2="${x}" y2="${z}" stroke="#f7c44a" stroke-width="58" stroke-linecap="round"/>`:'')+L(x,a,x,z,o.sw||14);
 return (o.nw?'':wk(Y(d.h),t)+wk(b,Y(d.l)))+Rr(x-w+11,t+11,w*2,b-t,12,K.ink)+Rr(x-w,t,w*2,b-t,12,f,9)+(f===K.white?'':`<rect x="${x+w*.42}" y="${t+8}" width="${w*.5}" height="${b-t-16}" fill="url(#hat)" opacity=".5"/>`)};
const DAY1={o:100,h:120,l:90,c:110};
const PTAG=(y,t,f=K.white,c=K.ink,x=84,w=272,fs=42)=>Rr(x+7,y-37,w,88,18,K.ink,5)+Rr(x,y-44,w,88,18,f,7)+TX(x+w/2,y+15,t,fs,c);
const LVL=(y,x1,x2,c=K.grey)=>L(x1,y,x2,y,5,c,'stroke-dasharray="4 18"');
const PENC=(x,y,s,r=0)=>GG(x,y,s,P('M0 0 L-24 -58 H24Z','#efd3a4',6)+P('M0 0 L-9 -22 H9Z',K.ink,3)+Rr(-24,-300,48,242,3,K.gold,7)+L(-8,-292,-8,-66,4,K.gd)+Rr(-24,-336,48,38,8,'#e2706b',7),r);
const POT=(x,y,s,c,t)=>GG(x,y,s,P('M-90 0 Q-112 -120 -62 -150 H62 Q112 -120 90 0Z',K.white,8)+`<path d="M-84 -6 Q-98 -84 -78 -100 Q0 -74 78 -100 Q98 -84 84 -6Z" fill="${c}"/>`+P('M-90 0 Q-112 -120 -62 -150 H62 Q112 -120 90 0Z','none',8)+Rr(-74,-188,148,42,10,K.ink,6)+TX(0,-24,t,46,'#fff'));
const SUN=(x,y,s)=>GG(x,y,s,Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})">${L(0,-62,0,-84,9)}</g>`).join('')+C(0,0,44,K.gold,8));
const TICKG=(x,y,s)=>GG(x,y,s,`<path d="M-60 0 L-16 46 L70 -58" fill="none" stroke="${K.green}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`);

// ---------- day 01 additions: chocolate bar = company, 1 square = 1 share ----------
const CB='#8a5a36',CB2='#6b4226',CBL='#b98359',WR='#d64545';
// one chocolate square, (x,y) = centre, q = size, g = gold (your share)
const SQ=(x,y,q,g=0,sw=0)=>{const h=q/2,k=q/100;return `<rect x="${x-h}" y="${y-h}" width="${q}" height="${q}" rx="${12*k+2}" fill="${g?K.gold:CB}" stroke="${K.ink}" stroke-width="${sw||Math.max(3,8*k)}"/><rect x="${x-h+17*k}" y="${y-h+17*k}" width="${q-34*k}" height="${q-34*k}" rx="${8*k}" fill="${g?'#f7cf5e':'#9b6840'}" stroke="${g?K.gd:CB2}" stroke-width="${Math.max(1.5,4*k)}"/><path d="M${x-h+27*k} ${y+h-34*k} V${y-h+27*k} H${x+h-40*k}" fill="none" stroke="${g?'#fff3c4':CBL}" stroke-width="${Math.max(2,6*k)}" stroke-linecap="round"/>`};
// bar: (x,y) = top left, q = square size. o: c,r = columns, rows; gold = index of your square; miss = index that is out of the bar; f = i -> gold?
const CHOC=(x,y,q,o={})=>{const n=o.c||10,m=o.r||10,e=q*.36;return Rr(x-e+10,y-e+14,q*n+e*2,q*m+e*2,22,K.ink)+Rr(x-e,y-e,q*n+e*2,q*m+e*2,22,CB2,9)+Array.from({length:n*m},(_,i)=>{const a=x+(i%n+.5)*q,b=y+(Math.floor(i/n)+.5)*q;return i===o.miss?`<rect x="${a-q/2+4}" y="${b-q/2+4}" width="${q-8}" height="${q-8}" rx="6" fill="#3d2413" stroke="${K.gold}" stroke-width="4" stroke-dasharray="8 7"/>`:SQ(a,b,q-7,i===o.gold||(o.f&&o.f(i)))}).join('')};
// wrapped bar: squares on top, torn foil, paper wrapper. origin = centre, ~440 x 820
const WBAR=(x,y,s,rot=0)=>GG(x,y,s,CHOC(-180,-390,120,{c:3,r:4})+P('M-236 -20 L-206 -62 L-170 -26 L-134 -70 L-94 -24 L-54 -66 L-14 -28 L30 -72 L70 -26 L112 -66 L150 -24 L190 -62 L236 -20 V30 H-236Z','#dfe6e8',7)+
 P('M-236 6 H236 V400 Q236 420 216 420 H-216 Q-236 420 -236 400Z',WR,9)+`<rect x="130" y="12" width="100" height="402" fill="url(#hat)" opacity=".5"/>`+P('M-236 64 H236 M-236 362 H236','none',5)+Rr(-196,110,392,206,20,K.white,8)+TX(0,242,'चॉकलेट',104,CB2),rot);
// factory, origin = ground centre, ~620 wide, ~560 high. o: sign, smoke 0..1, plan = dashed outline only, shut = lights off
const FACT=(x,y,s,o={})=>{const body='M-300 0 V-250 L-180 -340 V-250 L-60 -340 V-250 L60 -340 V-250 H300 V0Z',ch='M170 -250 V-470 H250 V-250Z';
 if(o.plan)return GG(x,y,s,`<path d="${body} ${ch}" fill="rgba(255,253,248,.6)" stroke="${K.grey}" stroke-width="9" stroke-dasharray="6 22" stroke-linecap="round" stroke-linejoin="round"/>`);
 const lit=o.shut?'#9aa3a6':K.gold,sm=o.smoke===undefined?1:o.smoke;
 return GG(x,y,s,(sm?[[214,-520,34],[252,-574,44],[312,-622,54]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r*sm}" fill="#fff" stroke="${K.ink}" stroke-width="7"/>`).join(''):'')+P(ch,'#e2906b',8)+P('M160 -470 H260 V-500 H160Z',WR,7)+`<rect x="214" y="-466" width="34" height="212" fill="url(#hat)"/>`+
 P(body,o.shut?'#e4dfd3':'#fff',9)+`<path d="M180 -246 H296 V-4 H180Z" fill="url(#hat)" opacity=".55"/>`+[-270,-150,-30].map(a=>P(`M${a+6} -262 L${a+80} -318 V-262Z`,'#cfe0e6',5)).join('')+Rr(-282,-222,564,76,12,o.shut?'#c9c4b8':K.gold,7)+TX(0,-166,o.sign||'चॉकलेट कंपनी',50)+[-250,-160,150,235].map(a=>Rr(a-32,-112,64,54,6,lit,6)+L(a,-112,a,-58,4)).join('')+Rr(-62,-120,124,120,8,o.shut?'#6d5a4a':CB,7)+L(0,-116,0,-4,5)+L(-340,0,340,0,9))};
// price tag with a string, (x,y) = centre
const PRT=(x,y,s,t,c=K.white,rot=0,f=K.ink)=>GG(x,y,s,P('M-150 -58 H96 L150 0 L96 58 H-150Z',K.ink,5)+P('M-158 -66 H88 L142 -8 L88 50 H-158Z',c,8)+C(100,-8,12,K.paper,6)+TX(-38,20,t,82,f),rot);
const COINS=(x,y,n,r=34)=>Array.from({length:n},(_,i)=>COIN(x+(i%2)*6,y-i*r*.62,r)).join('');
const HOLDSQ=(x,y,q)=>SQ(x,y,q,1);
const POST=(x,y,s,a,b)=>GG(x,y,s,Rr(-14,-560,28,560,6,'#d9a86a',7)+P('M-10 -530 H-270 L-320 -480 L-270 -430 H-10Z',K.white,8)+TX(-150,-460,a,64)+(b?P('M10 -390 H270 L320 -340 L270 -290 H10Z',K.gold,8)+TX(150,-320,b,64):''));
const PLATE=(x,y,s,t,w=420,c=K.white)=>GG(x,y,s,L(0,0,0,-150,16)+Rr(-w/2,-250,w,120,14,c,8)+TX(0,-168,t,66));
const JAR=(x,y,s,rot=0)=>GG(x,y,s,P('M-110 0 V-230 Q-110 -262 -80 -270 V-300 H80 V-270 Q110 -262 110 -230 V0 Q110 24 86 24 H-86 Q-110 24 -110 0Z','rgba(207,224,230,.6)',9)+[[-60,-14],[0,-8],[60,-14],[-34,-64],[30,-62],[-66,-108],[0,-114],[64,-110]].map(p=>COIN(p[0],p[1],32)).join('')+Rr(-92,-326,184,36,8,K.ink,5)+Rr(-82,-226,164,72,10,K.white,6)+TX(0,-172,'नफा',52),rot);
const SHELF=(x,y,s)=>GG(x,y,s,Rr(-330,-640,660,640,14,'#e9bd82',9)+Rr(-300,-560,600,230,8,'#fff6e2',6)+Rr(-300,-290,600,250,8,'#fff6e2',6)+[-215,-72,72,215].map(a=>WBAR(a,-440,.235)+WBAR(a,-146,.235)).join('')+P('M-360 -640 H360 L330 -740 H-330Z',WR,9)+TX(0,-666,'दुकान',72,'#fff'));
const PPL=(x,y,s)=>BUST(x,y,s,K.gold)+BUST(x+s*92,y+8,s,'#5fa39a')+BUST(x+s*184,y,s,'#e2706b');
