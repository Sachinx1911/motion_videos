// ep10 storyboard frames: [voice, note, art]. Times come from site/cues.js (real voice).
const H=(a,b,y=250,s=92)=>`<div class="hl" style="top:${y}px;font-size:${s}px">${a}${b?'<br>'+b:''}</div>`;
const k=t=>`<span class="k">${t}</span>`,gk=t=>`<span class="gk">${t}</span>`,rk=t=>`<span class="rk">${t}</span>`;
const S=(h,head='')=>`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" filter="url(#fib)" opacity=".22"/><rect width="1080" height="1920" fill="url(#vig)"/><path d="M44 0V1920 M54 0V1920" stroke="#d64545" stroke-width="3" opacity=".35"/><g filter="url(#wob)">${h.split(EX).join('')}</g><g>${Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 10/20',34)+(h.includes(EX)?EX:'')}</g></svg>${head}`;
const FOL=on=>C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start')+Rr(100,1620,430,84,42,on?K.green:K.ink,7)+TX(315,1676,on?'Following ✓':'Follow',44,'#fff');
const EX=TX(420,164,'उदाहरण',34,K.grey);
const DOT=(x,y,r=17)=>C(x,y,r,K.red,6);
const RING=(x,y,r,c=K.red)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${r*5.6} 40"/>`;
const ZIG=[[110,1230],[190,1080],[270,1180],[370,880],[450,1020],[560,760],[640,930],[730,700],[820,820]];
const CB8=t=>Rr(108,1448,740,104,52,K.ink)+Rr(100,1438,740,104,52,K.white,8)+C(156,1490,28,K.gold,6)+TX(200,1503,t,35,K.ink,'start')+Rr(702,1458,122,64,32,K.green,6)+TX(763,1502,'POST',32,'#fff');

const DAYS10=Array.from({length:20},(_,i)=>DBOX(i,{f:i<9?SUPC:i===9?K.gold:K.white,op:i>9?.45:1})).join('');
const CXY10=i=>[230+(i-1)%3*240,700+Math.floor((i-1)/3)*312];
const COVS10=[1,2,3,4,5,6,7,8,9].map(i=>COV(i,...CXY10(i),164)).join('');
const NROW=(y,a,b,c)=>TX(150,y,a,42,K.ink,'start')+TX(806,y,b,66,c,'end');
const QCARD=(n,y=640)=>CARDP(100,y,740,n>1?360:190,NROW(y+122,'सरासरी','30 हजार',K.gd)+(n>1?L(140,y+182,800,y+182,5,K.grey,'stroke-dasharray="4 20"')+NROW(y+292,'Breakout दिवशी','18 हजार',K.ink):''));
const W12=(back=0)=>STRIP(VBARS()+AVG()+BAR(10,12,K.gold)+(back>0?BAR(11,14):'')+(back>1?BAR(12,11):''));
const B50=(back=0)=>STRIP(VBARS()+AVG()+BAR(10,50,K.green)+(back>0?BAR(11,30):'')+(back>1?BAR(12,26):''));
const BASE=(o={})=>RES()+SUP10()+TAGS10()+PRICE(o);
const F=[
['भाव रेझिस्टन्स तोडून वर गेला.','पहिल्या frame पासून chart. Day 9 च्या शेवटच्या चित्रातली लाल रेघ. हिरवी candle ती तोडून वर जाते.',S(BASE({gl:1})+FLAP()+EX,H('भाव '+rk('RESISTANCE'),'तोडून '+gk('वर')))],
['दोनच दिवसांत,','पुढची candle लाल. वेग गेलेला.',S(BASE({back:1})+FLAP()+EX,H(k('दोनच'),'दिवसांत'))],
['परत खाली.','दुसरी लाल candle रेघेच्या खाली बंद होते.',S(BASE({back:2})+ARW(X10(12),890,X10(12),1010,K.red,22)+FLAP()+EX,H('परत',rk('खाली')))],
['ब्रेकआउट खोटा निघाला.','Chart वर "खोटा" शिक्का.',S(BASE({back:2})+FLAP()+STAMP(470,1440,'खोटा',1.9,-7)+EX,H('BREAKOUT',rk('खोटा')+' निघाला'))],
['आधी काही इशारा होता का?','मुलगा विचारात, वर मोठं प्रश्नचिन्ह.',S(BOY(330,1640,1.6,{mood:'think',r:[[84,-220],[34,-296]]})+TX(650,1180,'?',380,K.red)+GRD(1640),H('आधी काही',k('इशारा होता का?')))],
['होता.','तोच chart. खालची दुमडलेली पट्टी पिवळी चमकते.',S(BASE({back:2})+`<rect x="58" y="1108" width="802" height="160" rx="26" fill="#f7c44a" opacity=".8"/>`+FLAP()+EX,H(gk('होता'),''))],
['चार्टच्या तळाशी.','पट्टीची कडा थोडी उचलते, पण उघडत नाही. उत्तर पुढे.',S(BASE({back:2})+FLAP(1)+ARW(470,1560,470,1350,K.gold,30)+EX,H('CHART च्या',k('तळाशी')))],
['समजा, शेअर बरेच दिवस','नवं पान. Candles एकेक करून येतात.',S(SUP10()+RES(845,0)+TAGS10()+PRICE({n:5,bo:0})+FLAP()+EX,H('समजा, शेअर',k('बरेच दिवस')))],
['शंभर ते एकशे वीसमध्ये फिरतोय.','100 आणि 120 मधला पट्टा रंगतो. भाव आतच फिरतो.',S(`<rect x="90" y="${PY(120)}" width="755" height="${PY(100)-PY(120)}" fill="#f7d679" opacity=".4"/>`+SUP10()+RES()+TAGS10()+PRICE({bo:0})+FLAP()+EX,H(k('100 ते 120'),'मध्ये फिरतोय'))],
['मग एक दिवस बंद झाला, एकशे चोवीसला.','हिरवी candle वाढते, आकडा 124 वर थांबतो.',S(BASE({gl:1})+LTAG(600,PY(124)-6,'124',K.gold)+FLAP()+EX,H('बंद झाला',k('124 ला')))],
['रेझिस्टन्सच्या वर.','Candle जवळून: लाल रेघ तिच्या खाली राहते.',S(L(90,1180,845,1180,13,K.red,'stroke-dasharray="34 22"')+TX(110,1250,'RESISTANCE 120',50,K.red,'start')+L(620,660,620,1440,16)+Rr(535,730,170,640,12,K.green,11)+`<rect x="630" y="738" width="66" height="624" fill="url(#hat)" opacity=".5"/>`+LTAG(430,730,'124',K.gold)+EX,H(rk('RESISTANCE'),'च्या '+gk('वर')))],
['हा ब्रेकआउट.','Day 7 चं छत आठवतं: चेंडू (भाव) छत फोडून वर जातो.',S(ROOF()+BALL(600,790,58)+SHARD(450,900,1.3,20)+SHARD(745,890,1.2,-30)+SHARD(700,780,.9,50)+`<path d="M600 1480 V900" stroke="${K.gold}" stroke-width="20" stroke-linecap="round" stroke-dasharray="4 44"/>`+GRD(1560)+EX,H('हा',k('BREAKOUT')))],
['आता खालचे बार बघा.','मुख्य क्षण: दुमडलेली पट्टी उघडते आणि volume चे bars दिसतात.',S(BASE()+STRIP(VBARS()+BAR(10,50))+EX,H('आता',k('खालचे BAR')+' बघा'))],
['दिवसभरात किती शेअर्सचा व्यवहार झाला,','घड्याळ फिरतं. प्रत्येक व्यवहाराचा गठ्ठा थप्पीत जमा होतो.',S(CLOCK(290,930,1.05,3,30)+[0,1,2,3,4].map(i=>BUND(620,1490-i*130,.95)).join('')+ARW(610,760,610,850,K.gold,20)+GRD(1560)+EX,H('दिवसभरात किती',k('SHARES चा व्यवहार'),240,80))],
['तो व्हॉल्यूम.','थप्पीचाच एक bar होतो. शब्द: VOLUME.',S(Rr(540,930,190,620,10,K.ink)+Rr(530,920,190,630,10,'#a9c3d1',9)+`<rect x="640" y="930" width="70" height="610" fill="url(#hat)" opacity=".45"/>`+[0,1,2,3].map(i=>BUND(260,1490-i*130,.95)).join('')+ARW(400,1240,500,1240,K.gold,26)+GRD(1560)+EX,H('तो',k('VOLUME')))],
['एकानं शंभर शेअर्स विकले,','डावीकडे विकणारा, हातात 100 शेअर्सचा गठ्ठा.',S(SELR(250,1560,1.05,0,{r:[[90,-230],[150,-250]]})+BUYR(690,1560,1.05,0,{l:[[-80,-180],[-100,-140]],r:[[80,-150],[70,-90]]})+BUND(430,1275,.9)+GRD(1562)+EX,H('एकानं 100 SHARES',rk('विकले'),250,84))],
['दुसऱ्यानं घेतले.','तोच गठ्ठा उजवीकडे जातो. नवा गठ्ठा येत नाही.',S(SELR(250,1560,1.05,0,{r:[[80,-150],[70,-90]]})+BUYR(690,1560,1.05,0,{l:[[-90,-230],[-150,-250]],r:[[80,-150],[70,-90]]})+ARW(360,1120,590,1120,K.gold,22)+BUND(510,1275,.9)+GRD(1562)+EX,H('दुसऱ्यानं',gk('घेतले')))],
['व्हॉल्यूम दोनशे?','Counter 200 दाखवतो, प्रश्नचिन्हासह.',S(COUNT(470,900,'200?')+TX(470,1210,'100 विकले + 100 घेतले',50)+BUND(470,1380,1.05)+EX,H('VOLUME',k('200?')))],
['नाही,','200 वर लाल फुली.',S(COUNT(470,900,'200')+XX(470,920,130)+TX(470,1210,'100 विकले + 100 घेतले',50)+BUND(470,1380,1.05)+EX,H(rk('नाही'),''))],
['शंभरच.','गठ्ठा एकच, म्हणून volume 100.',S(COUNT(470,900,'100',{c:K.green})+TX(470,1210,'गठ्ठा एकच',56)+`<rect x="330" y="1284" width="290" height="186" rx="24" fill="#f7c44a" opacity=".85"/>`+BUND(470,1380,1.05)+EX,H(gk('100'),'च'))],
['समजा, दहा दिवसांची सरासरी,','पट्टीवर 10 दिवसांचे 10 bars.',S(SUP10()+RES()+TAGS10()+PRICE({bo:0})+STRIP(VBARS())+EX,H('10 दिवसांची',k('सरासरी')))],
['वीस हजार.','सोनेरी तुटक रेघ: सरासरी 20 हजार.',S(SUP10()+RES()+TAGS10()+PRICE({bo:0})+STRIP(VBARS()+AVG())+EX,H('सरासरी',k('20 हजार')))],
['ब्रेकआउटच्या दिवशी,','वर candle तोडते, खाली तिचा bar अजून रिकामा.',S(BASE({gl:1})+STRIP(VBARS()+AVG()+`<rect x="${X10(10)-20}" y="1216" width="40" height="${VB-1216}" rx="6" fill="#fff" stroke="${K.ink}" stroke-width="6" stroke-dasharray="14 11"/>`)+EX,H(k('BREAKOUT'),'च्या दिवशी'))],
['पन्नास हजार?','Bar सरासरीच्या खूप वर जातो (अडीच पट).',S(BASE()+B50()+LTAG(640,1196,'50',K.gold)+EX,H(gk('50 हजार?'),''))],
['सहभाग मोठा.','Buyers ची गर्दी.',S(BUYS(4,1060)+BUYS(4,1310)+BUYS(4,1560)+GRD(1562),H('सहभाग',gk('मोठा')))],
['ब्रेकआउटला बळ मिळतं.','गर्दी चेंडूला छताच्या वर धरून ठेवते.',S(ROOF()+BALL(600,870,56)+`<path d="M600 1180 V960" stroke="${K.green}" stroke-width="26" stroke-linecap="round" stroke-dasharray="4 46"/>`+GG(-47,-130,1.1,BUYS(4,1536))+GRD(1562),H('BREAKOUT ला',gk('बळ मिळतं')))],
['आणि सुरुवातीचा ब्रेकआउट?','पहिला chart परत. पट्टी पुन्हा दुमडलेली.',S(BASE({back:2})+FLAP(.5)+EX,H('सुरुवातीचा',k('BREAKOUT?')))],
['फक्त बारा हजार.','पट्टी उघडते: bar सरासरीच्या खाली. सुरुवातीचं कोडं इथे सुटतं.',S(BASE({back:0,gl:1})+W12()+LTAG(640,1290,'12',K.gold)+EX,H('फक्त',rk('12 हजार')))],
['भाव वर, पण सहभाग कमी.','चेंडू छताच्या वर, खाली एकटाच buyer.',S(ROOF()+BALL(600,880,56)+BUYR(600,1560,.72,0)+GRD(1562),H('भाव '+gk('वर')+', पण','सहभाग '+rk('कमी'),250,84))],
['नवे बायर्स आले नाहीत,','बाकीच्या buyers च्या जागा रिकाम्या (फिकट).',S(BUYR(200,1560,.66,0,{mood:'think'})+GHOST(390,1560,.66,1)+GHOST(580,1560,.66,0)+GHOST(770,1560,.66,1)+TX(600,1120,'?',200,K.red)+GRD(1562),H('नवे '+gk('BUYERS'),rk('आले नाहीत')))],
['तर भाव परत खाली येऊ शकतो.','चेंडू त्याच भोकातून परत खाली.',S(ROOF()+BALL(600,1400,56)+`<path d="M600 800 V1290" stroke="${K.red}" stroke-width="22" stroke-linecap="round" stroke-dasharray="4 46"/>`+GRD(1562)+EX,H('भाव परत '+rk('खाली'),'येऊ शकतो'))],
['हा फॉल्स ब्रेकआउट.','पूर्ण चित्र एकत्र: वर जाणं, कमी volume, परत खाली.',S(BASE({back:2})+W12(2)+RING(X10(10)+32,PY(121),118)+EX,H(rk('FALSE'),rk('BREAKOUT')))],
['मग व्हॉल्यूम मोठा, म्हणजे ब्रेकआउट खराच?','मोठा bar, आणि वर प्रश्नचिन्ह.',S(BASE()+B50()+TX(800,690,'?',150,K.red)+EX,H('VOLUME मोठा, म्हणजे',k('BREAKOUT खराच?'),240,78))],
['नाही.','"100% खरा" च्या card वर शिक्का.',S(CARDP(130,740,680,470,TX(470,930,'100% खरा',124))+TAPE(470,740,-3)+STAMP(470,1100,'नाही',1.7,-7),H(rk('नाही'),''))],
['तोही फसू शकतो.','Bar मोठा, तरी पुढच्या दोन candles खाली.',S(BASE({back:2})+B50(2)+EX,H('तोही',rk('फसू शकतो')))],
['म्हणून व्हॉल्यूम बघा,','भिंग volume च्या पट्टीवर.',S(BASE()+B50()+LENS(X10(10)-6,1330,1.05).replace('.55','.2')+EX,H('म्हणून',k('VOLUME बघा')))],
['आणि पुढच्या कॅन्डल्सही.','Breakout नंतरच्या दोन रिकाम्या चौकटी.',S(BASE()+[11,12].map(i=>`<rect x="${X10(i)-18}" y="600" width="36" height="190" rx="7" fill="#fff" fill-opacity=".7" stroke="${K.ink}" stroke-width="6" stroke-dasharray="14 11"/>`).join('')+TX(X10(11.5),565,'?',90,K.red)+B50()+EX,H('आणि '+k('पुढच्या'),'CANDLES ही'))],
['हा सल्ला नाही, फक्त माहिती.','शांत frame: वही आणि पेन्सिल. Sound effect नाही.',S(BOOK(470,1120,1.05)+PENC(560,1540,.7,58)+GRD(1610),H('हा सल्ला '+rk('नाही'),k('फक्त माहिती')))],
['आता सांगा.','मुलगा तुम्हाला विचारतो.',S(BOY(470,1600,1.75,{mood:'smile',r:[[110,-230],[190,-300]]})+GRD(1600),H('आता',k('सांगा')))],
['सरासरी व्हॉल्यूम, तीस हजार.','फक्त आकड्यांची चिठ्ठी.',S(QCARD(1)+PENC(640,1090,.75,24)+EX,H('सरासरी VOLUME',k('30 हजार'),250,84))],
['ब्रेकआउटच्या दिवशी, अठरा हजार.','दुसरी ओळ. Bars दाखवत नाही, नाहीतर उत्तर कळेल.',S(QCARD(2)+PENC(640,1260,.75,24)+EX,H('BREAKOUT च्या दिवशी',k('18 हजार'),250,76))],
['व्हॉल्यूमची साथ आहे, की नाही?','दोन सारख्या पाट्या. उत्तर कुठेच नाही.',S(QCARD(2,560)+PLATE(470,1110,'साथ आहे','',K.white,600)+TX(470,1262,'की',70,K.gt)+PLATE(470,1390,'साथ नाही','',K.white,600)+EX,H('VOLUME ची साथ',k('आहे, की नाही?'),226,80))],
['कमेंटमध्ये लिहा.','Comment box मध्ये "साथ आहे / साथ नाही" टाइप होतं.',S(QCARD(2,800)+CB8('साथ आहे / साथ नाही')+EX,H('COMMENT मध्ये',k('लिहा')))],
['वीस दिवसांच्या सिरीजचा आज दहावा दिवस.','20 चौकोन. पहिले 9 हिरवे, 10 वा सोनेरी: अर्धा प्रवास.',S(DAYS10+RING(768,842,86),H('20 दिवसांची SERIES',k('आज दहावा दिवस'),226,80))],
['पहिल्या दिवसापासून बघा,','Day 1 ते 9 ची नवीन series covers. Day 1 गोलात.',S(COVS10+`<ellipse cx="230" cy="700" rx="112" ry="168" fill="none" stroke="${K.red}" stroke-width="14" stroke-linecap="round"/>`,H(k('DAY 1'),'पासून बघा',220,82))],
['आणि पुढच्या भागासाठी फॉलो करा.','Follow चं बटण हिरवं. उद्याचं चित्र: जादूचा गोळा, "?".',S(CARDP(100,600,740,760,TX(470,690,'उद्या · DAY 11',46,K.gt)+TX(470,790,'INDICATOR',72)+TX(470,870,'भविष्य सांगतो का?',54)+ORB(470,1090,1.1))+TAPE(470,600,-3)+FOL(1),H('पुढच्या भागासाठी',k('FOLLOW करा'),250,84))],
['','शेवटचं पान, save करण्यासारखं: दोन्ही breakouts शेजारी. नाव, comment, उद्याचा विषय, disclaimer, source.',S([[100,'VOLUME मोठा',50,K.green,'बळ मिळतं'],[480,'VOLUME कमी',12,K.gold,'फसू शकतो']].map(([x,a,v,c,b])=>CARDP(x,560,360,420,TX(x+180,622,a,42)+[18,22,17,21].map((u,i)=>Rr(x+46+i*50,880-u*4.3,34,u*4.3,4,'#a9c3d1',5)).join('')+Rr(x+256,880-v*4.3,50,v*4.3,5,c,7)+L(x+30,880-20*4.3,x+330,880-20*4.3,6,K.gd,'stroke-dasharray="16 12"')+TX(x+180,946,b,44,v>20?K.green:K.red))).join('')+PLATE(470,1100,'खात्री नाही, इशारा','',K.gold,740).replace('font-size="66"','font-size="56"')+TX(470,1275,'@mr.sachinx191',56)+TX(470,1360,'COMMENT: साथ आहे की नाही?',38,K.gt)+TX(470,1440,'उद्या: Indicator भविष्य सांगतो का?',42)+TX(470,1520,'हा सल्ला नाही, फक्त माहिती',36,K.grey)+TX(470,1580,'Source: NSE Technical Analysis Module, Zerodha Varsity',26,K.grey)+EX,H('खरा की खोटा',k('BREAKOUT?'),226,88))],
];
let wi=0;F.forEach(f=>{f.unshift(f[0]?WT[wi]:61.43);wi+=f[1].split(/\s+/).filter(Boolean).length;if(!f[1])f[1]='(end card, ≈ 3 s)'});window.VO=F.map(f=>f[1]).slice(0,-1).join(' ');window.VOK=wi===SW.length;
document.getElementById('grid').insertAdjacentHTML('beforebegin',PAPER_DEFS);
document.getElementById('grid').innerHTML=F.map(([t,vo,n,w],i)=>`<div class="cell"><div class="fr"><div class="stage">${w}<div class="safe"></div></div></div><div class="t"><span>F${i+1}</span><b>${t.toFixed(1)} s</b></div><div class="vo">${vo}</div><div class="nt">${n}</div></div>`).join('');
function fit(){document.querySelectorAll('.fr').forEach(f=>{f.firstElementChild.style.transform=`scale(${f.clientWidth/1080})`})}
addEventListener('resize',fit);fit();
