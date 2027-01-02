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
 return (o.nw?'':wk(Y(d.h),t)+wk(b,Y(d.l)))+Rr(x-w+11,t+11,w*2,b-t,12,K.ink)+Rr(x-w,t,w*2,b-t,12,f,9)+(f===K.white?'':`<rect x="${x+w*.42}" y="${t+8}" width="${w*.5}" height="${Math.max(0,b-t-16)}" fill="url(#hat)" opacity=".5"/>`)};
const DAY1={o:100,h:120,l:90,c:110};
const PTAG=(y,t,f=K.white,c=K.ink,x=84,w=272,fs=42)=>Rr(x+7,y-37,w,88,18,K.ink,5)+Rr(x,y-44,w,88,18,f,7)+TX(x+w/2,y+15,t,fs,c);
const LVL=(y,x1,x2,c=K.grey)=>L(x1,y,x2,y,5,c,'stroke-dasharray="4 18"');
const PENC=(x,y,s,r=0)=>GG(x,y,s,P('M0 0 L-24 -58 H24Z','#efd3a4',6)+P('M0 0 L-9 -22 H9Z',K.ink,3)+Rr(-24,-300,48,242,3,K.gold,7)+L(-8,-292,-8,-66,4,K.gd)+Rr(-24,-336,48,38,8,'#e2706b',7),r);
const POT=(x,y,s,c,t)=>GG(x,y,s,P('M-90 0 Q-112 -120 -62 -150 H62 Q112 -120 90 0Z',K.white,8)+`<path d="M-84 -6 Q-98 -84 -78 -100 Q0 -74 78 -100 Q98 -84 84 -6Z" fill="${c}"/>`+P('M-90 0 Q-112 -120 -62 -150 H62 Q112 -120 90 0Z','none',8)+Rr(-74,-188,148,42,10,K.ink,6)+TX(0,-24,t,46,'#fff'));
const SUN=(x,y,s)=>GG(x,y,s,Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})">${L(0,-62,0,-84,9)}</g>`).join('')+C(0,0,44,K.gold,8));
const TICKG=(x,y,s)=>GG(x,y,s,`<path d="M-60 0 L-16 46 L70 -58" fill="none" stroke="${K.green}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`);

// ---------- ep05 additions: timeframe ----------
// small candles: d = [[o,h,l,c],...], x = first centre, w = step, Y = price -> y
const MINI=(d,x,w,Y,sw=6)=>d.map(([o,h,l,c],i)=>{const u=c>=o,X=x+i*w,t=Y(Math.max(o,c)),b=Y(Math.min(o,c));return L(X,Y(h),X,Y(l),sw)+Rr(X-w*.32,t,w*.64,Math.max(8,b-t),4,u?K.green:K.red,sw)}).join('');
const AGG=(d,n)=>{const r=[];for(let i=0;i<d.length;i+=n){const s=d.slice(i,i+n);r.push([s[0][0],Math.max(...s.map(a=>a[1])),Math.min(...s.map(a=>a[2])),s[s.length-1][3]])}return r};
// all 375 one-minute candles as thin strokes, n = how many are shown
const ALL=(d,x0,x1,Y,n=1e9)=>{const st=(x1-x0)/(d.length-1),p={u:'',d:'',w:''};d.slice(0,n).forEach(([o,h,l,c],i)=>{const X=(x0+i*st).toFixed(1),k=c>=o?'u':'d',a=Y(o),b=Y(c);p.w+=`M${X} ${Y(h).toFixed(1)}V${Y(l).toFixed(1)}`;p[k]+=`M${X} ${(Math.min(a,b)-3).toFixed(1)}V${(Math.max(a,b)+3).toFixed(1)}`});
 return `<path d="${p.w}" stroke="${K.ink}" stroke-width="1.1" fill="none"/><path d="${p.u}" stroke="${K.green}" stroke-width="2.5" fill="none"/><path d="${p.d}" stroke="${K.red}" stroke-width="2.5" fill="none"/>`};
// speech tag with a tail (dir -1 = tail left, 1 = right)
const BUB=(x,y,t,f,w=300,dir=1,s=64)=>P(`M${x+dir*w*.2} ${y+44} L${x+dir*w*.36} ${y+100} L${x+dir*w*.02} ${y+46}Z`,f,7)+Rr(x-w/2+8,y-50,w,112,30,K.ink,5)+Rr(x-w/2,y-58,w,112,30,f,8)+`<path d="M${x+dir*w*.18} ${y+50} L${x+dir*w*.33} ${y+88} L${x+dir*w*.05} ${y+50}Z" fill="${f}"/>`+TX(x,y+20,t,s,'#fff');
const DOWN10=MIN1.slice(-10);
// the two chart sheets that disagree: h = height
const SHA=(y,h=440,lab=1,n=10)=>CARDP(100,y,740,h,[.3,.55,.8].map(q=>L(130,y+h*q,810,y+h*q,3,'#e4ddcc')).join('')+(lab?Rr(614,y+26,196,66,16,K.gold,6)+TX(712,y+76,'1 मिनिट',44):'')+MINI(DOWN10.slice(0,n),190,62,v=>y+h*.2+(115.3-v)*h*.127,6))+TAPE(470,y,-3);
const SHB=(y,h=440,lab=1,q=1,f)=>CARDP(100,y,740,h,[.3,.55,.8].map(q=>L(130,y+h*q,810,y+h*q,3,'#e4ddcc')).join('')+(lab?Rr(130,y+26,178,66,16,K.gold,6)+TX(219,y+76,'1 दिवस',44):'')+(q<=0?'':CN(640,{o:100,c:100+10*q,h:100+20*q,l:100-10*q},v=>y+h*.92-(v-90)*h*.028,{w:74,sw:14,f})))+TAPE(470,y,3);
// timeframe dial: q 0 = 1 minute, 1 = 1 day
const DIAL=(x,y,s,q=0,lit=1)=>GG(x,y,s,C(10,14,232,K.ink)+C(0,0,232,K.white,11)+C(0,0,186,'#efe3c6',7)+Array.from({length:9},(_,i)=>`<g transform="rotate(${-60+i*15})">${L(0,-224,0,i%8?-204:-190,i%8?7:13)}</g>`).join('')+`<path d="M-161 -93 A186 186 0 0 1 161 -93" fill="none" stroke="${K.gold}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`+
 `<g transform="rotate(${-60+120*q})">${C(6,9,122,K.ink)+C(0,0,122,K.gold,10)+P('M-22 -96 L0 -168 L22 -96Z',K.red,7)+L(0,-86,0,-30,14)}</g>`+C(0,0,34,K.white,8)+
 [[-1,'1 मिनिट'],[1,'1 दिवस']].map(([d,t],i)=>{const on=lit&&Math.abs(q-i)<.3;return Rr(d*250-118+7,-262+8,236,92,22,K.ink,5)+Rr(d*250-118,-262,236,92,22,on?K.gold:K.white,8)+TX(d*250,-262+64,t,58)}).join(''));
// empty candle that is filled with time (a clock inside)
const JAR=(x,y,s,q=.7,hr=9,mn=0)=>GG(x,y,s,L(0,-470,0,-330,20)+L(0,330,0,450,20)+Rr(-178,-318,380,660,26,K.ink)+Rr(-190,-330,380,660,26,K.white,12)+`<clipPath id="jr"><rect x="-182" y="-322" width="364" height="644" rx="20"/></clipPath><g clip-path="url(#jr)"><path d="M-190 ${322-644*q} Q-95 ${300-644*q} 0 ${322-644*q} T190 ${322-644*q} V330 H-190Z" fill="${K.gold}" opacity=".75"/></g>`+CLOCK(0,-10,.98,hr,mn));
// the day candle opened like a cupboard: small candles inside
const OPENC=(x,y,s,o=1,w=190,h=330,up=150,dn=130,n=8)=>{const e=w-w*Math.cos(o*2.7),sk=46*o;return GG(x,y,s,L(0,-h-up,0,-h,20)+L(0,h,0,h+dn,20)+(o<.02?Rr(-w+11,-h+11,w*2,h*2,14,K.ink):'')+Rr(-w,-h,w*2,h*2,14,'#fffbe9',12)+(o>.05?MINI(AGG(MIN1,47).slice(0,n),-150,43,v=>250-(v-90)*17,6):'')+
 (o<.02?Rr(-w,-h,w*2,h*2,14,K.green,11):[-1,1].map(d=>P(`M${d*w} ${-h} L${d*e} ${-h-sk} V${h+sk} L${d*w} ${h}Z`,K.green,11)+(o>.5?C(d*(w+(e-w)*.82),0,13,K.gold,6):'')).join(''))+(o<.02?`<rect x="${w*.42}" y="${-h+8}" width="${w*.5}" height="${h*2-16}" fill="url(#hat)" opacity=".5"/>`:''))};
// invented town seen from above, 740 x 740 units; the lane sits around (370,372)
const TOWN=(()=>{let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,cols=['#e2706b','#f0b429','#8fb8a8','#d9a86a','#9fb6cc','#efe0c0'];let h='<rect width="740" height="740" fill="#dfe6c6"/>';
 const xs=[10,130,250,382,500,620],ys=[10,120,232,300,460,590];let b='';
 h+=`<path d="M-10 640 C150 560 240 720 420 640 S640 520 760 560" fill="none" stroke="${K.ink}" stroke-width="58"/><path d="M-10 640 C150 560 240 720 420 640 S640 520 760 560" fill="none" stroke="#9cc3d8" stroke-width="50"/>`;
 const road=(d,w)=>`<path d="${d}" fill="none" stroke="${K.ink}" stroke-width="${w+5}"/>`,fill=(d,w)=>`<path d="${d}" fill="none" stroke="#fffdf8" stroke-width="${w}"/>`;
 const R=[['M0 104H740',16],['M0 216H740',16],['M0 280H740',22],['M0 462H740',22],['M118 0V740',16],['M238 0V740',16],['M370 0V740',20],['M490 0V740',16],['M610 0V740',16],['M0 380L118 462',12]];
 h+=R.map(a=>road(...a)).join('')+R.map(a=>fill(...a)).join('');
 const hs=(x,y,w,q,c)=>`<rect x="${x+2.5}" y="${y+2.5}" width="${w}" height="${q}" fill="${K.ink}"/><rect x="${x}" y="${y}" width="${w}" height="${q}" fill="${c}" stroke="${K.ink}" stroke-width="2.2"/><path d="M${x} ${y+q/2}H${x+w}" stroke="${K.ink}" stroke-width="1.5"/>`,tr=(x,y,q)=>`<circle cx="${x+1.5}" cy="${y+2}" r="${q}" fill="${K.ink}"/><circle cx="${x}" cy="${y}" r="${q}" fill="#5f9e6c" stroke="${K.ink}" stroke-width="2"/>`;
 for(const [x0,x1] of [[8,106],[250,356],[386,478],[502,598],[622,732],[130,226]])for(const [y0,y1] of [[8,92],[116,204],[228,264],[478,560],[676,732]]){if(x0===502&&y0===116){for(let i=0;i<9;i++)b+=tr(x0+12+(i%3)*36,y0+14+Math.floor(i/3)*28,9);continue}
  for(let y=y0;y+20<=y1;y+=30)for(let x=x0;x+26<=x1;x+=34)if(rnd()>.16)b+=hs(x,y,24+rnd()*4,20,cols[Math.floor(rnd()*6)]);else b+=tr(x+12,y+10,7)}
 for(const [x0,x1] of [[8,106],[130,226],[502,598],[622,732]])for(let y=300;y+20<=450;y+=32)for(let x=x0;x+26<=x1;x+=34)if(!(x0===8&&y>370)&&rnd()>.12)b+=hs(x,y,25,20,cols[Math.floor(rnd()*6)]);
 // the lane: 3 houses on each side, trees, one scooter
 [[300,0],[348,3],[398,1]].forEach(([y,c],i)=>{b+=hs(300,y,48,36,cols[c])+hs(394,y,48,36,cols[[4,1,2][i]])+tr(284,y+18,8)+tr(460,y+16,8)});
 b+=`<path d="M370 296V446" stroke="${K.ink}" stroke-width="1.6" stroke-dasharray="8 9"/><rect x="361" y="372" width="6" height="15" rx="3" fill="${K.red}" stroke="${K.ink}" stroke-width="1.6"/><circle cx="364" cy="379" r="2.6" fill="${K.ink}"/>`;
 return h+b})();
// map card: z 0 = the lane fills the card, 1 = the whole town
const MAPC=(y,z,lit=1)=>{const s=4.1*Math.pow(.96/4.1,z),cx=lerp(371,370,z),cy=lerp(372,370,z);return CARDP(100,y,740,740)+`<clipPath id="mp"><rect x="112" y="${y+12}" width="716" height="716" rx="16"/></clipPath><g clip-path="url(#mp)"><g class="x" transform="translate(${470-cx*s} ${y+370-cy*s}) scale(${s})">${TOWN}${lit&&z>.05?`<rect x="276" y="288" width="190" height="166" rx="10" fill="rgba(240,180,41,${(.32*clamp(z*1.6-.1)).toFixed(2)})" stroke="${K.red}" stroke-width="9" opacity="${clamp(z*1.6-.1)}"/>`:''}</g></g>`+Rr(100,y,740,740,24,'none',8)};
// who looks at which: row i, m = number of small candles
const WHO=(i,t,sub,mk,d,w,sw,lit=1,so=[1,1])=>{const y=560+i*330;return `<g opacity="${lerp(.18,1,+lit)}">`+CARDP(100,y,740,284,Rr(596,y+36,216,212,16,'#fbf4e2',6)+MINI(d,704-(d.length-1)*w/2,w,v=>y+222-(v-88)*4.9,sw))+GG(180,y+150,1.45,mk)+TX(262,y+(sub[1]?104:124),t,50,K.ink,'start')+sub.map((q,k)=>TX(262,y+(sub[1]?166:198)+k*56,q,42,K.gt,'start',`opacity="${so[k]}"`)).join('')+'</g>'};

// ---------- ep06 additions: the price line as a mountain trail ----------
const TY=v=>1400-(v-100)*20;                                  // price -> y on the trail pages
const UP5=[[130,100],[295,120],[440,110],[615,130],[775,115]].map(([x,v])=>[x,TY(v)]);
const UPL=[[110,1430],[230,1190],[330,1300],[480,1000],[590,1130],[770,760]];        // the long rising trail
const DNL=[[110,800],[230,1080],[340,950],[480,1260],[590,1130],[760,1440]];         // its mirror, falling
const SDL=[[110,1080],[210,930],[320,1150],[430,925],[545,1155],[660,935],[770,1090]];  // flat strip
// first n legs of a trail (n may be 2.4) -> points, and the point where it ends
const CUT=(p,n)=>{const m=p.length-1;n=Math.max(0,Math.min(m,n));const k=Math.min(m-1,Math.floor(n)),q=n-k,e=[lerp(p[k][0],p[k+1][0],q),lerp(p[k][1],p[k+1][1],q)];return [...p.slice(0,k+1),e]};
const ENDP=(p,n)=>{const c=CUT(p,n);return c[c.length-1]};
// ground under the trail: hatched falling slopes, coloured up / down legs, ink line on top
const TRAIL=(p,n=99,o={})=>{const c=CUT(p,n),b=o.base||1560,f=o.f||'#cfe3cf',e=c[c.length-1],lg=(q,i)=>q[1]>c[i][1];return `<path d="${pts(c)} L${e[0]} ${b} L${c[0][0]} ${b}Z" fill="${f}"/>`+
 `<path d="${pts(c.map(q=>[q[0],Math.min(b,q[1]+70)]))} L${e[0]} ${b} L${c[0][0]} ${b}Z" fill="${o.f2||'#b9d6bd'}"/>`+
 c.slice(1).map((q,i)=>lg(q,i)?`<path d="M${c[i][0]} ${c[i][1]} L${q[0]} ${q[1]} L${q[0]} ${b} L${c[i][0]} ${b}Z" fill="url(#hat)" opacity=".4"/>`:'').join('')+
 (o.col===0?'':c.slice(1).map((q,i)=>`<path d="M${c[i][0]} ${c[i][1]} L${q[0]} ${q[1]}" stroke="${lg(q,i)?K.red:K.green}" stroke-width="${o.cw||30}" stroke-linecap="round"/>`).join(''))+P(pts(c),'none',o.sw||11)};
const RANGE=(b=1560,x2=850)=>`<g><path d="M60 ${b} V1180 L190 990 L300 1120 L450 900 L610 1130 L730 980 L${x2} 1150 V${b}Z" fill="#dfe6da"/><path d="M60 ${b} V1330 L260 1170 L420 1310 L640 1150 L${x2} 1320 V${b}Z" fill="#d3dfd0"/></g>`;
const GRD=(b=1560,x1=80,x2=850)=>L(x1,b,x2,b,8)+`<rect x="${x1}" y="${b+6}" width="${x2-x1}" height="26" fill="url(#hat)"/>`;
const PINE=(x,y,s)=>GG(x,y,s,L(0,0,0,-24,12)+P('M-44 -20 H44 L20 -64 H32 L0 -128 L-32 -64 H-20Z','#4e9a6c',6));
const CLOUD=(x,y,s)=>GG(x,y,s,P('M-86 26 Q-120 24 -112 -8 Q-104 -34 -74 -28 Q-62 -70 -18 -62 Q18 -84 48 -46 Q92 -52 94 -12 Q104 24 72 26Z',K.white,6));
const FLAG=(x,y,s,t,c=K.gold,f=K.ink)=>GG(x,y,s,L(0,0,0,-168,10)+P('M4 -168 H138 L112 -128 L138 -88 H4Z',c,7)+(t?TX(60,-111,t,48,f):'')+C(0,0,11,K.white,6));   // stands on a top
const CAMP=(x,y,s,t,c=K.white,f=K.ink)=>GG(x,y,s,C(0,0,11,K.white,6)+P('M-66 116 L0 26 L66 116Z','#e2706b',7)+P('M-18 116 L0 76 L18 116Z',K.ink,4)+(t?Rr(-62,126,124,62,14,c,6)+TX(0,173,t,46,f):''));   // under a bottom
// the series boy as a trekker: backpack + stick. o as in MAN
const HIKER=(x,y,s,o={})=>{const f=o.dir||1;return `<g transform="translate(${x} ${y}) scale(${s*f} ${s})">`+Rr(-112,-300,74,140,24,'#e2706b',8)+Rr(-124,-236,34,64,12,'#c9564f',6)+BOY(0,0,1,{r:[[84,-230],[118,-262]],...o})+(o.nostick?'':L(122,-300,150,6,11,'#8a5a2c'))+'</g>'};
// one label plate (HIGHER HIGH ...), sh = short form chip
const PLATE=(x,y,t,sh,c=K.gold,w=600)=>Rr(x-w/2+9,y-50,w,112,24,K.ink)+Rr(x-w/2,y-60,w,112,24,c,8)+(sh?TX(x-w/2+36,y+19,t,60,K.ink,'start')+Rr(x+w/2-150,y-42,128,76,18,K.white,6)+TX(x+w/2-86,y+14,sh,52):TX(x,y+21,t,66));
// the whole mountain: big climb, middle dips, small day steps. u,v 0..1 -> x,y box
const BIGC=[[0,0],[.22,.38],[.33,.22],[.55,.7],[.67,.5],[.9,1],[1,.86]];
const BIG=(x,y,w,h)=>{const o=[];BIGC.slice(1).forEach((q,i)=>{const a=BIGC[i],m=i===5?3:i%2?4:7;for(let k=0;k<m;k++){const t=k/m,j=k?(k%2?1:-1)*.028*(q[1]>a[1]?1:-1):0;o.push([x+w*lerp(a[0],q[0],t),y-h*(lerp(a[1],q[1],t)+j)])}});o.push([x+w,y-h*.86]);return o};
const BCOR=(x,y,w,h)=>BIGC.map(([a,b])=>[x+w*a,y-h*b]);
const BIGM=(x,y,w,h,o={})=>{const p=CUT(BIG(x,y,w,h),o.n??999),e=p[p.length-1],b=y+(o.pad??50);return `<path d="${pts(p)} L${e[0]} ${b} L${x} ${b}Z" fill="#cfe3cf"/><path d="${pts(p.map(q=>[q[0],Math.min(b,q[1]+h*.13)]))} L${e[0]} ${b} L${x} ${b}Z" fill="#b9d6bd"/><path d="${pts(p.map(q=>[q[0],Math.min(b,q[1]+h*.3)]))} L${e[0]} ${b} L${x} ${b}Z" fill="url(#hat)" opacity=".22"/>`+P(pts(p),'none',o.sw||9)};
const GLOW=(d,c,w=34,op=.85)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
const ARW=(x1,y1,x2,y2,c,w=26)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.1,p=(d,k)=>[(x2-Math.cos(a+d)*k).toFixed(1),(y2-Math.sin(a+d)*k).toFixed(1)].join(' ');const s=`M${x1} ${y1} L${x2} ${y2} M${p(.6,h)} L${x2} ${y2} L${p(-.6,h)}`;return `<path d="${s}" fill="none" stroke="${K.ink}" stroke-width="${w+14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${s}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`};
const RC=(x,y,h,t,s=1,w=62)=>GG(x,y,s,L(0,-h/2-46,0,h/2+46,9)+Rr(-w/2+8,-h/2+9,w,h,9,K.ink,5)+Rr(-w/2,-h/2,w,h,9,K.red,8)+(t?Rr(-62,-h/2-128,124,66,16,K.white,6)+TX(0,-h/2-79,t,44):''));   // red day candle with its day on top
const SEC='#4a90c4',MNR='#e2706b';
// the three Dow rows under the mountain
const DROW=(i,t,en,sub,c,o=1)=>{const y=1210+i*138;if(!o)return `<rect x="100" y="${y}" width="740" height="122" rx="22" fill="${K.white}" fill-opacity=".5" stroke="${K.grey}" stroke-width="5" stroke-dasharray="14 14"/>`;return `<g>`+Rr(108,y+8,740,122,22,K.ink,5)+Rr(100,y,740,122,22,K.white,7)+Rr(100,y,34,122,16,c,7)+TX(160,y+60,t,58,K.ink,'start')+TX(162,y+102,en,28,K.grey,'start')+TX(815,y+77,sub,sub.length>14?37:45,K.gt,'end')+'</g>'};
const BOOK=(x,y,s)=>GG(x,y,s,P('M0 -20 Q-150 -90 -330 -40 V210 Q-150 160 0 230 Q150 160 330 210 V-40 Q150 -90 0 -20Z','#d9a86a',9)+P('M0 -40 Q-150 -108 -306 -64 V180 Q-150 134 0 204Z',K.white,7)+P('M0 -40 Q150 -108 306 -64 V180 Q150 134 0 204Z',K.white,7)+[0,1,2,3].map(i=>P(`M-262 ${-22+i*46} Q-150 ${-52+i*46} -44 ${-2+i*46}`,'none',5)+P(`M262 ${-22+i*46} Q150 ${-52+i*46} 44 ${-2+i*46}`,'none',5)).join(''));
const FOG=(x,y,s)=>GG(x,y,s,CLOUD(0,0,1.7)+CLOUD(130,84,1.5)+CLOUD(-40,150,1.6));
const MCARD=(x,y,w,h,p,c,t)=>CARDP(x,y,w,h,(()=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),a=Math.min(...X),b=Math.max(...X),m=Math.min(...Y),n=Math.max(...Y);const q=p.map(z=>[x+34+(z[0]-a)/(b-a)*(w*.42),y+34+(z[1]-m)/(n-m||1)*(h-68)]);return GLOW(pts(q),c,22,.6)+P(pts(q),'none',8)})()+TX(x+w*.535,y+h*.46,t[0],46,K.ink,'start')+TX(x+w*.535,y+h*.46+56,t[1],40,K.gt,'start'));
const ROOM=(x,y,s)=>GG(x,y,s,Rr(-250,-170,500,44,6,'#d9a86a',7)+Rr(-250,130,500,44,6,'#d9a86a',7)+`<rect x="-246" y="-166" width="492" height="36" fill="url(#hat)" opacity=".5"/><rect x="-246" y="134" width="492" height="36" fill="url(#hat)" opacity=".5"/>`+P('M-214 60 L-140 -118 L-56 122 L36 -118 L118 122 L196 -60','none',14));   // tomorrow: floor and roof
const ZL=(x,y,r,h)=>P(`M${x+r*.7} ${y+r*.7} L${x+r*1.32} ${y+r*1.32}`,'none',lerp(24,40,r/215))+C(x,y,r,'#fffdf4',16)+`<clipPath id="zl"><circle cx="${x}" cy="${y}" r="${Math.max(1,r-8)}"/></clipPath><g clip-path="url(#zl)">${h}</g>`;

// ---------- ep07 additions: a house cut open (support = the floor, resistance = the roof) ----------
const SUPC='#8fdcab',RESC='#f6aaa6',WOOD='#d9a86a';
// SLAB: one floor / roof plate, y = its top. o: h, f colour, t word written on it, tx, ts, hole [a,b] = broken gap, mend = planks over the gap
const SLAB=(x1,x2,y,o={})=>{const h=o.h||92,f=o.f||WOOD,part=(a,b,l,r)=>{const d=`M${a} ${y} L${b} ${y} ${r?`L${b-20} ${y+h*.3} L${b+12} ${y+h*.62} L${b-12} ${y+h}`:`L${b} ${y+h}`} L${l?a+16:a} ${y+h} ${l?`L${a-12} ${y+h*.6} L${a+20} ${y+h*.32}`:''}Z`;return P(d,f,8)+`<path d="${d}" fill="url(#hat)" opacity=".26"/>`};
  const w=o.hole;return (w?part(x1,w[0],0,1)+part(w[1],x2,1,0):part(x1,x2,0,0))+(w&&o.mend?[0,1].map(i=>`<g transform="rotate(${i?4:-3} ${(w[0]+w[1])/2} ${y+h/2})">`+Rr(w[0]-46,y+6+i*(h/2-2),w[1]-w[0]+92,h/2-8,5,K.gold,6)+C(w[0]-26,y+6+i*(h/2-2)+h/4-4,5,K.ink,1)+C(w[1]+26,y+6+i*(h/2-2)+h/4-4,5,K.ink,1)+'</g>').join(''):'')+(o.t?TX(o.tx||(x1+x2)/2,y+h/2+(o.ts||62)*.36,o.t,o.ts||62,K.ink,'middle','letter-spacing="3"'):'')};
const BALL=(x,y,r=30)=>C(x+4,y+6,r,K.ink,5)+C(x,y,r,K.gold,7)+`<path d="M${x-r*.5} ${y-r*.42} Q${x-r*.1} ${y-r*.8} ${x+r*.35} ${y-r*.55}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;   // the price
const PL=(p,n=99,o={})=>{const c=CUT(p,n),e=c[c.length-1];return P(pts(c),'none',o.sw||12)+(o.b===0?'':BALL(e[0],e[1],o.r||30))};
const Y1=1360,Y2=760,RX=[130,810];                              // 100 = floor top, 120 = underside of the roof
const WALLS=(y0=Y2-92,y1=Y1+92)=>[RX[0]-28,RX[1]].map(x=>Rr(x,y0,28,y1-y0,4,'#e9bd82',7)).join('');
const INSIDE=(y0=Y2,y1=Y1,f='#fbf3df')=>`<rect x="${RX[0]}" y="${y0}" width="${RX[1]-RX[0]}" height="${y1-y0}" fill="${f}"/>`;
const PP=[[172,960],[290,Y1-30],[430,Y2+30],[575,Y1-30],[705,Y2+30],[775,1010]];   // the price inside the room
const LTAG=(x,y,t,c=K.white)=>Rr(x-58+5,y-34+7,116,68,14,K.ink,5)+Rr(x-58,y-34,116,68,14,c,6)+TX(x,y+17,t,48);
const UPH={l:[[-82,-322],[-66,-392]],r:[[82,-322],[66,-392]]},DNH={l:[[-88,-196],[-70,-120]],r:[[88,-196],[70,-120]]};   // pushing up / pressing down
const BUYR=(x,y,s,i=0,o={})=>(i%2?INV:BOY)(x,y,s,{shirt:K.green,pants:i%2?'#6b5a4a':K.blue,...UPH,...o});
const SELR=(x,y,s,i=0,o={})=>(i%2?MAN:SELLER)(x,y,s,{kind:'man',shirt:'#e2706b',...DNH,...o});
const BUYS=(n=4,y=1655,o)=>[200,380,560,740].slice(0,n).map((x,i)=>BUYR(x,y,.46,i,o)).join('');
const SELS=(n=4,y=Y2-92,o)=>[220,390,560,730].slice(0,n).map((x,i)=>SELR(x,y,.4,i,o)).join('');
const THINK=(x,y,w,h,inner,tx,ty)=>[0,1,2].map(i=>C(lerp(x,tx,.55+i*.2),lerp(y+h/2,ty,.35+i*.27),[19,13,8][i],K.white,6)).join('')+P(`M${x-w/2+50} ${y-h/2} Q${x} ${y-h/2-34} ${x+w/2-50} ${y-h/2} Q${x+w/2+34} ${y-h/2+6} ${x+w/2} ${y} Q${x+w/2+30} ${y+h/2} ${x+w/2-56} ${y+h/2} Q${x} ${y+h/2+30} ${x-w/2+56} ${y+h/2} Q${x-w/2-36} ${y+h/2-4} ${x-w/2} ${y} Q${x-w/2-34} ${y-h/2+4} ${x-w/2+50} ${y-h/2}Z`,K.white,8)+inner;
const SHARD=(x,y,s,r,f=RESC)=>GG(x,y,s,P('M-26 -12 L18 -22 L28 10 L-12 22Z',f,6),r);
const WINDOW=(x,y,s,f='#cfe0e6')=>GG(x,y,s,Rr(-62,-74,124,148,8,f,7)+L(0,-74,0,74,6)+L(-62,0,62,0,6)+Rr(-76,74,152,20,5,'#e9bd82',6));
const CRACK=(x,y,s,r=0)=>GG(x,y,s,P('M0 0 L14 26 L-6 44 L12 78 M14 26 L38 40','none',8),r);
// yesterday's trail, its three lows lie on one straight line
const HLP=[[120,1470],[250,1130],[350,1320],[490,960],[620,1144],[770,740]],TLY=x=>1470-(x-120)*.6522;
// series pages: 20 day boxes, six covers
const DBOX=(i,o={})=>{const x=100+(i%5)*150,y=(o.y||600)+Math.floor(i/5)*168;return `<g opacity="${o.op??1}">`+Rr(x+7,y+8,136,148,20,K.ink,5)+Rr(x,y,136,148,20,o.f||K.white,7)+TX(x+68,y+44,'DAY',28,K.grey)+TX(x+68,y+116,i+1,72)+'</g>'};
const COV=(i,x,y,w=228,r=0)=>{const h=w*16/9;return GG(x,y,1,Rr(-w/2+8,-h/2+10,w,h,10,K.ink,5)+`<image href="a/cov${i}.jpg" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="none"/>`+Rr(-w/2,-h/2,w,h,10,'none',8),r)};
const COVXY=i=>[216+((i-1)%3)*254,780+Math.floor((i-1)/3)*440];

// ---------- ep08 additions: a tug of war (one candle = the scorecard of one day's match) ----------
const YR=v=>1060-(v-100)*28,RX8=350,CX8=655;                    // price -> y on the match pages (90 = 1340, 110 = 780); rope x, candle x
const ROPE=(x,y0,y1,w=20)=>`<path d="M${x} ${y0} V${y1}" stroke="${K.ink}" stroke-width="${w+12}" stroke-linecap="round"/><path d="M${x} ${y0} V${y1}" stroke="#e3bd84" stroke-width="${w}" stroke-linecap="round"/><path d="M${x} ${y0+8} V${y1-4}" stroke="#8a5a2c" stroke-width="${w-2}" stroke-dasharray="5 19"/>`;
const ROPEH=(x0,x1,y,w=20)=>`<path d="M${x0} ${y} H${x1}" stroke="${K.ink}" stroke-width="${w+12}" stroke-linecap="round"/><path d="M${x0} ${y} H${x1}" stroke="#e3bd84" stroke-width="${w}" stroke-linecap="round"/><path d="M${x0+8} ${y} H${x1-4}" stroke="#8a5a2c" stroke-width="${w-2}" stroke-dasharray="5 19"/>`;
const PFLAG=(x,y,t,c=K.gold)=>P(`M${x+6} ${y-38} H${x+150} L${x+122} ${y} L${x+150} ${y+38} H${x+6}Z`,c,7)+(t?TX(x+76,y+17,t,46):'')+C(x,y,23,K.white,8);   // the price on the rope
// teams: q 0..1 = how hard they pull. Buyers on the ledge above, sellers on the ground below; the inner hands hold the rope
const BTEAM=(q=0,o={})=>Rr(RX8-190,668,380,26,8,'#e9bd82',7)+[-1,1].map((d,i)=>(i?INV:BOY)(RX8+d*100,666-0,.4,{shirt:K.green,pants:i?'#6b5a4a':K.blue,[d<0?'r':'l']:[[-d*120,-210-q*60],[-d*236,-170-q*120]],[d<0?'l':'r']:[[d*92,-220],[d*70,-160]],...o})).join('');
const STEAM=(q=0,o={})=>GRD(1640,110,600)+[-1,1].map((d,i)=>(i?MAN:SELLER)(RX8+d*104,1636,.42,{kind:'man',shirt:'#e2706b',[d<0?'r':'l']:[[-d*120,-250+q*50],[-d*236,-290+q*110]],[d<0?'l':'r']:[[d*92,-220],[d*70,-160]],...o})).join('');
const START8=(x2=840)=>L(110,YR(100),x2,YR(100),6,K.grey,'stroke-dasharray="4 20"');
// one match: v = price now, d = candle drawn so far (or null), o: b / s = pull strength, bo / so = team options, t = flag text
const MATCH=(v,d,o={})=>START8()+LTAG(170,YR(100),'100')+(o.tags||[]).map(([p,t,c])=>LTAG(170,YR(p),t,c)).join('')+ROPE(RX8,600-(o.b||0)*48,1560)+(o.lab===0?'':TX(655,640,'BUYERS',46,K.green)+TX(705,1600,'SELLERS',46,K.red))+BTEAM(o.b||0,o.bo)+STEAM(o.s||0,o.so)+
 (o.trail?`<path d="M${RX8} ${YR(o.trail[0])} V${YR(o.trail[1])}" stroke="${o.tc||K.red}" stroke-width="34" stroke-linecap="round" opacity=".75"/>`:'')+PFLAG(RX8,YR(v),o.t??String(v))+(d?CN(CX8,d,YR,{w:72,sw:15,...o.cn}):'');
// candle shapes as paper stickers, origin = body top. k: h hammer, l long-legged, d dragonfly, g gravestone. o: f fill, hl gold halo, op, gl glue edge off
const SHP=(k,o={})=>{const f=o.f||K.green,b=k==='h'?62:9,y=k==='g'?250:k==='l'?125:0,up=k==='g'?250:k==='l'?125:0,dn=k==='g'?0:k==='l'?135:250,H=(w,c)=>`<path d="M0 ${y-up} V${y+b+dn} M-42 ${y+4} H42 V${y+b-4} H-42Z" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 return `<g opacity="${o.op??1}">`+(o.hl?H(104,'#f7c44a'):'')+(o.gl===0?'':H(70,K.ink)+H(58,K.white))+(up?L(0,y-up,0,y,13):'')+(dn?L(0,y+b,0,y+b+dn,13):'')+Rr(-52,y,104,b,b>20?8:3,b>20?f:K.ink,8)+(b>20?`<rect x="20" y="${y+6}" width="26" height="${b-12}" fill="url(#hat)" opacity=".5"/>`:'')+'</g>'};
const HMR=(x,y,s=1,o={},r=0)=>GG(x,y,s,SHP('h',o),r);
const PALE='#d9ddd6';
// name card of one shape
const SC8=(x,y,k,a,b,o={})=>GG(x,y,o.s||1,CARDP(-112,-250,224,500,GG(0,-190,.92,SHP(k,{gl:0}))+TX(0,b?150:180,a,o.fs||44)+(b?TX(0,202,b,o.fs||44):'')),o.r||0);
// falling chart and flat chart (own invented numbers in data.js); V = price -> y
const VD=v=>1420-(v-88)*17,ZONE8=(x=90,w=760)=>`<rect x="${x}" y="${VD(95)}" width="${w}" height="${VD(88.5)-VD(95)}" rx="14" fill="${SUPC}" opacity=".85"/>`+L(x,VD(95),x+w,VD(95),5,K.ink,'stroke-dasharray="18 14"')+L(x,VD(88.5),x+w,VD(88.5),5,K.ink,'stroke-dasharray="18 14"');
const FALL=(n=99,x=150,w=78)=>MINI(FALL8.slice(0,n),x,w,VD,8);
const FLAT=(y0,n=99,x=130,w=78,k=22)=>MINI(FLAT8.slice(0,n),x,w,v=>y0-(v-100)*k,8);
const SLOT=(x,y,w=104,h=250)=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="12" fill="${K.white}" fill-opacity=".6" stroke="${K.ink}" stroke-width="8" stroke-dasharray="20 16"/>`+TX(x,y+h/2+34,'?',110,K.red);
// a real hammer, a traffic light with only the yellow lamp on, a dragonfly, a grave stone, scissors
const HTOOL=(x,y,s,r=0)=>GG(x,y,s,Rr(-20,-40,40,330,14,'#d9a86a',8)+`<rect x="2" y="0" width="14" height="280" fill="url(#hat)" opacity=".6"/>`+P('M-120 -110 H70 Q120 -110 140 -60 L104 -66 Q90 -40 62 -36 H-120Z','#9fb0b8',9)+Rr(-146,-122,34,98,6,'#7f929b',8),r);
const LIGHT8=(x,y,s,on=1)=>GG(x,y,s,L(0,300,0,560,26)+Rr(-110,-300,220,600,40,K.ink)+[['#7a2f2f',-190],[on?K.gold:'#7d6422',0],['#2a5a3e',190]].map(([c,q])=>C(0,q,70,c,8)).join('')+(on?Array.from({length:10},(_,i)=>`<g transform="rotate(${i*36+18})">${[0,2,4,5,7,9].includes(i)?'':L(0,-150,0,-196,12,K.gd)}</g>`).join(''):''));
const DFLY=(x,y,s,r=0)=>GG(x,y,s,[-1,1].map(d=>P(`M0 -40 Q${d*70} -110 ${d*130} -74 Q${d*120} -30 0 -26Z`,'#cfe0e6',6)+P(`M0 -22 Q${d*80} -16 ${d*112} 24 Q${d*70} 40 0 -8Z`,'#cfe0e6',6)).join('')+P('M-9 -30 L-6 130 Q0 142 6 130 L9 -30Z',TEAL,6)+C(0,-52,20,TEAL,6),r);
const STONE=(x,y,s)=>GG(x,y,s,P('M-70 0 V-120 Q-70 -190 0 -190 Q70 -190 70 -120 V0Z','#cdd2cf',8)+`<path d="M30 -4 V-168 Q66 -160 66 -118 V-4Z" fill="url(#hat)" opacity=".6"/>`+L(0,-150,0,-70,9)+L(-26,-124,26,-124,9)+P('M-104 0 H104','none',8));
const SCIS=(x,y,s,r=0)=>GG(x,y,s,L(0,0,-34,-150,16,'#9fb0b8')+L(0,0,34,-150,16,'#9fb0b8')+`<ellipse cx="-40" cy="56" rx="32" ry="44" fill="none" stroke="${K.red}" stroke-width="18"/><ellipse cx="40" cy="56" rx="32" ry="44" fill="none" stroke="${K.red}" stroke-width="18"/>`+C(0,-6,11,K.ink,3),r);
// the draw: both teams in one row, rope between them. t = tilt of the pull (-1 buyers win .. 1 sellers win)
const DRAW8=(t=0,y=1240)=>GRD(y+4,90,850)+ROPEH(150,790,y-153)+[[160,0],[310,1]].map(([x,i])=>BUYR(x+t*20,y,.68,i,{l:[[-20,-226],[30,-222]],r:[[96,-250],[110,-226]]})).join('')+[[630,0],[780,1]].map(([x,i])=>SELR(x+t*20,y,.68,i,{l:[[-96,-250],[-110,-226]],r:[[20,-226],[-30,-222]]})).join('')+L(470,y-200,470,y,6,K.grey,'stroke-dasharray="4 18"')+P(`M${470+t*20} ${y-153} l-34 60 h68Z`,K.gold,7);
const COVXY8=i=>i<5?[192+(i-1)*186,800]:[285+(i-5)*186,1210];   // seven covers

// ---- ep09: the cover test. One red candle (110 -> 100) stays; the green tracing paper of the second candle slides over it. ----
const CV=v=>1480-(v-96)*46;                                         // price -> y (100 = 1296, 110 = 836, 98 = 1388, 112 = 744)
const RX9=385,GX9=665,W9=160;                                       // red candle x, second candle x, body width
const KD=(x,o,c,e={})=>{const w=e.w||W9,u=c>=o,t=CV(Math.max(o,c)),b=CV(Math.min(o,c)),h=CV(e.h??Math.max(o,c)+.9),l=CV(e.l??Math.min(o,c)-.9);return (e.gl?`<path d="M${x} ${h} V${l} M${x-w/2} ${t} H${x+w/2} V${b} H${x-w/2}Z" fill="none" stroke="#f7c44a" stroke-width="44" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>`:'')+L(x,h,x,l,12)+Rr(x-w/2,t,w,Math.max(12,b-t),8,e.f||(u?K.green:K.red),9)};
const TRAC=(x,lo,hi,e={})=>{const w=(e.w||W9)+34,t=CV(hi),h=CV(lo)-t;return `<rect x="${x-w/2}" y="${t}" width="${w}" height="${h}" rx="6" fill="#58c98a" fill-opacity=".72"/><rect x="${x-w/2}" y="${t}" width="${w}" height="${h}" fill="url(#hat)" opacity=".45"/>`+Rr(x-w/2,t,w,h,6,'none',7,'stroke-dasharray="22 14"')};   // tracing paper
const TAPEM=(x,a=100,b=110,lo=0,hi=0)=>{const t=CV(b),h=CV(a)-t;return Rr(x-34+7,t+7,68,h,8,K.ink,5)+Rr(x-34,t,68,h,8,'#f7d679',7)+(hi>lo?`<rect x="${x-30}" y="${CV(hi)}" width="60" height="${CV(lo)-CV(hi)}" fill="${K.green}" opacity=".75"/>`:'')+Array.from({length:b-a-1},(_,i)=>L(x-34,CV(a+1+i),x-34+(a+1+i===(a+b)/2?52:26),CV(a+1+i),6)).join('')+Rr(x-46,t-16,92,20,6,'#9fb0b8',6)};   // paper tape: green = covered part
const CLN=(v,x2=845,c=K.grey)=>L(225,CV(v),x2,CV(v),6,c,'stroke-dasharray="4 20"');
const PRED=(e={})=>CLN(110)+CLN(100)+LTAG(160,CV(110),'110')+LTAG(160,CV(100),'100')+KD(RX9,110,100,e);   // the red candle that never leaves
const TRIO=(n=3,e={})=>{const up=e.up,y=v=>up?210-v:v,D=[[215,110,100],[455,98.6,97.4],[695,99.6,108]];return D.slice(0,n).map(([x,o,c],i)=>KD(x,y(o),y(c),{w:140,f:i===1?K.white:undefined,gl:e.gl===i})).join('')};
const PRS={har:[[-50,110,100],[50,102,104]],pie:[[-50,110,100],[50,98,106]],eng:[[-50,110,100],[50,98,112]],star:[[-70,110,100],[0,98.4,97.4],[70,99.4,108]]};
const PR=(x,y,s,k,e={})=>GG(x,y,s,PRS[k].map(([a,o,c],i)=>{const q=v=>-(v-105)*20*(e.up?-1:1),t=Math.min(q(o),q(c)),h=Math.max(8,Math.abs(q(o)-q(c))),g=(i===0)===!!e.up;return L(a,t-18,a,t+h+18,7)+Rr(a-(k==='star'?25:35),t,k==='star'?50:70,h,5,k==='star'&&i===1?K.white:g?K.green:K.red,7)}).join(''));   // small pattern
const PCARD=(x,y,k,a,b,s=1)=>GG(x,y,s,CARDP(-112,-250,224,500,PR(0,-60,1,k)+TX(0,b?158:182,a,b?40:44)+(b?TX(0,206,b,40):'')));
const RISE9=(n=99,x=150,w=78)=>MINI(FALL8.slice(0,n).map(([o,h,l,c])=>[204-o,204-l,204-h,204-c]),x,w,VD,8);
const FISH=(x,y,s,c,big=1)=>GG(x,y,s,big?P('M-150 0 L-300 -130 Q-262 0 -300 130Z',c,9)+P('M250 -96 Q90 -230 -70 -130 Q-160 -70 -190 0 Q-160 70 -70 130 Q90 230 250 96 L96 6Z',c,9)+C(92,-104,24,K.white,7)+C(98,-104,9,K.ink,2)+P('M-40 -40 Q0 0 -40 44 M-96 -34 Q-60 0 -96 36','none',7):P('M-66 0 L-130 -56 Q-112 0 -130 56Z',c,9)+`<ellipse cx="10" cy="0" rx="86" ry="54" fill="${c}" ${I(9)}/>`+C(50,-14,12,K.white,5)+C(53,-14,4,K.ink,1));
const NEEDLE=(x,y,s,r=0)=>GG(x,y,s,P('M-250 0 L170 -13 Q212 0 170 13Z','#c9d4d9',7)+`<ellipse cx="140" cy="0" rx="20" ry="5" fill="${K.ink}"/>`+P('M140 0 Q230 -90 300 10 T430 30','none',7),r);
const STOPS=(x,y,s,t)=>GG(x,y,s,L(0,150,0,620,30)+P('M-82 -198 H82 L198 -82 V82 L82 198 H-82 L-198 82 V-82Z',K.red,11)+P('M-72 -174 H72 L174 -72 V72 L72 174 H-72 L-174 72 V-72Z','none',4).replace(K.ink,'#fff')+TX(0,30,t,96,'#fff'));
const SEESAW=(tilt=-11)=>GRD(1530,110,840)+P('M470 1250 L390 1526 H550Z',K.gold,9)+GG(470,1250,1,Rr(-330,-16,660,32,10,'#e9bd82',8)+BUYR(-270,-16,.52,0)+BUYR(-130,-16,.52,1)+SELR(262,-16,.44,0),tilt);
const POWER=(x,y,w,q)=>Rr(x+8,y+9,w,96,20,K.ink)+Rr(x,y,w,96,20,K.white,8)+`<rect x="${x+12}" y="${y+12}" width="${(w-24)*q}" height="72" rx="12" fill="${K.red}"/>`+`<rect x="${x+12}" y="${y+12}" width="${(w-24)*q}" height="72" rx="12" fill="url(#hat)"/>`;
const STAR9=(x,y,r,c=K.gold)=>P(Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.42:r;return `${i?'L':'M'}${(x+Math.cos(a)*q).toFixed(1)} ${(y+Math.sin(a)*q).toFixed(1)}`}).join('')+'Z',c,7);
const HILL=(sun,y=1530)=>`<path d="M100 ${y} Q230 ${y-130} 400 ${y-40} T840 ${y-70} V${y}Z" fill="#cfe3c4" ${I(8)}/>`+L(90,y,850,y,8);
const MOON=(x,y,s)=>GG(x,y,s,P('M20 -90 A92 92 0 1 0 88 40 A74 74 0 1 1 20 -90Z','#f3e3ac',8));

// ---- ep10: the folded strip. One price chart; the strip with the volume bars at its bottom is folded shut, then opens. ----
// own invented example numbers; label "उदाहरण" on every chart. R10 = ten range days, volume average exactly 20 (thousand)
const R10=[[104,107,102,106],[106,113,105,112],[112,118.5,111,117],[117,119.5,113,114],[114,115,106,107],[107,108,100.7,102],[102,110,101,109],[109,117,108,116],[116,119.4,112,113],[113,118,112,117.5]],V10=[18,22,25,19,16,21,17,24,20,18];
const BO=[117.5,125,117,124],BACK=[[124,124.6,120.4,121],[121,121.5,112.5,114]];
const PY=v=>1090-(v-100)*18,X10=i=>240+i*46,VB=1478,VK=5.1;          // price -> y (100 = 1090, 120 = 730, 124 = 658); candle x; bar base, px per 1000 shares
const CN10=(i,[o,h,l,c],gl)=>{const x=X10(i),u=c>=o,t=PY(Math.max(o,c)),b=PY(Math.min(o,c));return (gl?`<rect x="${x-30}" y="${PY(h)-14}" width="60" height="${PY(l)-PY(h)+28}" rx="18" fill="#f7c44a" opacity=".85"/>`:'')+L(x,PY(h),x,PY(l),7)+Rr(x-17,t,34,Math.max(8,b-t),5,u?K.green:K.red,6)};
const RES=(x2=845,lab=1)=>L(90,PY(120),x2,PY(120),9,K.red,'stroke-dasharray="26 18"')+(lab?TX(210,PY(120)-26,'RESISTANCE',40,K.red,'start'):'');
const SUP10=(x2=845)=>L(90,PY(100),x2,PY(100),7,K.grey,'stroke-dasharray="4 20"');
const TAGS10=()=>LTAG(132,PY(120),'120')+LTAG(132,PY(100),'100');
// o: n = range candles shown, bo, back = 0..2, gl = glowing breakout candle
const PRICE=(o={})=>R10.slice(0,o.n??10).map((d,i)=>CN10(i,d)).join('')+(o.bo===0?'':CN10(10,BO,o.gl))+BACK.slice(0,o.back||0).map((d,i)=>CN10(11+i,d)).join('');
const BAR=(i,v,f='#a9c3d1',h=1)=>Rr(X10(i)-18,VB-v*VK*h,36,v*VK*h,5,f,6)+`<rect x="${X10(i)+2}" y="${VB-v*VK*h+5}" width="13" height="${Math.max(0,v*VK*h-10)}" fill="url(#hat)" opacity=".4"/>`;
const VBARS=(n=10)=>V10.slice(0,n).map((v,i)=>BAR(i,v)).join('');
const AVG=(t='सरासरी 20 हजार')=>L(205,VB-20*VK,845,VB-20*VK,7,K.gd,'stroke-dasharray="20 14"')+(t?Rr(100,VB+38,t.length*19+40,66,16,K.gold,6)+TX(100+(t.length*19+40)/2,VB+84,t,36):'');
const STRIP=(h='')=>Rr(84,1136,770,362,14,K.ink)+Rr(74,1126,770,362,14,'#fffaf0',7)+TX(96,1172,'VOLUME',34,K.grey,'start')+h;      // open strip
const FLAP=(q=0)=>`<path d="M74 1126 H844 L${826-q*26} ${1236+q*70} H${92+q*26}Z" fill="${K.ink}" transform="translate(9 11)"/>`+P(`M74 1126 H844 L${826-q*26} ${1236+q*70} H${92+q*26}Z`,'#e9dcc0',8)+`<path d="M74 1126 H844 L838 1158 H80Z" fill="url(#hat)" opacity=".7"/>`+L(74,1126,844,1126,7,K.grey,'stroke-dasharray="16 12"');   // folded shut, q = how far the edge lifts
const BUND=(x,y,s=1,t='100 शेअर्स')=>GG(x,y,s,[2,1,0].map(i=>Rr(-112+i*9,-62-i*9,224,124,10,K.white,6)).join('')+`<rect x="-98" y="-48" width="196" height="96" rx="4" fill="none" stroke="${K.gold}" stroke-width="6"/>`+TX(0,12,t,34));
const COUNT=(x,y,a,o={})=>CARDP(x-250,y-130,500,260,TX(x,y-58,'VOLUME',42,K.grey)+TX(x,y+80,a,150,o.c||K.ink));
// the room of day 7: the price ball under, through or above the broken roof
const ROOF=(hole=1)=>SLAB(110,840,1010,{h:84,f:RESC,t:'RESISTANCE',ts:38,tx:292,hole:hole?[500,700]:undefined});
const GHOST=(x,y,s,i)=>`<g opacity=".16">${BUYR(x,y,s,i)}</g>`;
const ORB=(x,y,s,t='?')=>GG(x,y,s,P('M-96 96 L-130 168 H130 L96 96Z',WOOD,9)+C(0,0,128,'#cfe0e6',10)+P('M-76 -50 Q-50 -98 2 -102','none',11).replace(K.ink,'#fff')+TX(0,50,t,140,K.red));   // crystal ball = tomorrow's question
