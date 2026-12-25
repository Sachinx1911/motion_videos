// ep08 storyboard frames: [voice, note, art]. Times come from site/cues.js (real voice).
const H=(a,b,y=250,s=92)=>`<div class="hl" style="top:${y}px;font-size:${s}px">${a}${b?'<br>'+b:''}</div>`;
const k=t=>`<span class="k">${t}</span>`,gk=t=>`<span class="gk">${t}</span>`,rk=t=>`<span class="rk">${t}</span>`;
const S=(h,head='')=>`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" filter="url(#fib)" opacity=".22"/><rect width="1080" height="1920" fill="url(#vig)"/><path d="M44 0V1920 M54 0V1920" stroke="#d64545" stroke-width="3" opacity=".35"/><g filter="url(#wob)">${h.split(EX).join('')}</g><g>${Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 08/20',34)+(h.includes(EX)?EX:'')}</g></svg>${head}`;
const FOL=on=>C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start')+Rr(100,1620,430,84,42,on?K.green:K.ink,7)+TX(315,1676,on?'Following ✓':'Follow',44,'#fff');
const EX=TX(420,164,'उदाहरण',34,K.grey);
const DOT=(x,y,r=17)=>C(x,y,r,K.red,6);
const RING=(x,y,r,c=K.red)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${r*5.6} 40"/>`;
const LN=(y,x1=100,x2=840)=>L(x1,y,x2,y,6,K.grey,'stroke-dasharray="4 20"');
const TWO=(a={},b={},s=1.45)=>HMR(270,820,s,a)+HMR(670,820,s,b);
const ZIG=[[110,1230],[190,1080],[270,1180],[370,880],[450,1020],[560,760],[640,930],[730,700],[820,820]];
const O8={o:100,h:100,l:90,c:90},HMD={o:100,h:102,l:90,c:102};
const CB8=t=>Rr(108,1448,740,104,52,K.ink)+Rr(100,1438,740,104,52,K.white,8)+C(156,1490,28,K.gold,6)+TX(200,1503,t,35,K.ink,'start')+Rr(702,1458,122,64,32,K.green,6)+TX(763,1502,'POST',32,'#fff');
const BIGH=(o={},x=470,y=700,s=2.3)=>GG(x,y,s,SHP('h',{gl:0,...o}));
const DJ=(v,d,o)=>MATCH(v,d,{b:.6,s:.6,...o});
const FLATP=(o={},n=9)=>MINI(FLAT8,120,80,v=>1180-(v-100)*34,8)+MINI(FLAT8.map(([a,b,c,d])=>[d,b+1,c+1,a]).reverse(),540,80,v=>1180-(v-100)*34,8)+(o.no?'':HMR(o.x||455,o.y||1000,o.s||.86,o));
const FALLP=(h,o={})=>ZONE8()+TX(290,VD(91.75)+18,'SUPPORT',54)+(o.from?MINI(FALL8.slice(o.from),150+78*o.from,78,VD,8):FALL(o.n))+(h?HMR(735,VD(99),.62,h):'');
const QUIZ=(v,o={})=>MATCH(v,null,{tags:[[110,'110']],...o});
const ROWS8=n=>CARDP(530,860,310,470,[['OPEN',100],['HIGH',110],['LOW',100],['CLOSE',100]].map(([a,b],i)=>i<n?TX(556,950+i*105,a,42,K.grey,'start')+TX(814,950+i*105,b,58,K.ink,'end'):'').join(''));
const DAYS8=Array.from({length:20},(_,i)=>DBOX(i,{f:i<7?SUPC:i===7?K.gold:K.white,op:i>7?.45:1})).join('');
const COVS8=[1,2,3,4,5,6,7].map(i=>COV(i,...COVXY8(i),168)).join('');
const F=[
['दोन कॅन्डल्स.','पहिल्या frame वरच दोन कागदी candles. दोन्ही एकाच क्षणी पानावर चिकटतात.',S(TWO()+EX,H('दोन',k('CANDLES')))],
['दिसायला अगदी सारख्या.','दोन्हींच्या वर, मध्ये आणि खाली एकाच उंचीच्या रेघा. मध्ये "=" चिन्ह.',S(LN(820)+LN(912)+LN(1274)+TWO()+TX(470,1130,'=',190,K.gt)+EX,H('दिसायला',k('अगदी सारख्या')))],
['एक महत्त्वाची,','डावीवर highlighter फिरतो.',S(TWO({hl:1})+EX,H(k('एक महत्त्वाची'),''))],
['दुसरी फारशी नाही.','उजवी फिकी होते.',S(TWO({hl:1},{f:PALE,op:.5})+EX,H('दुसरी',rk('फारशी नाही')))],
['असं का?','मुलगा दोघींच्या मध्ये, विचारात.',S(HMR(200,860,1.1,{hl:1})+HMR(740,860,1.1,{f:PALE,op:.5})+BOY(470,1640,1.25,{mood:'think',r:[[84,-220],[34,-296]]})+TX(470,1000,'?',260,K.red),H(k('असं का?'),''))],
['उत्तर प्राइसमध्येच आहे.','शाईची price ची रेघ धावते, भिंग तिच्यावरून फिरतं.',S(P(pts(ZIG),'none',14)+LENS(560,800,1.25)+GRD(1500)+EX,H('उत्तर',k('PRICE मध्येच')+' आहे'))],
['फक्त प्राइस वाचणं,','मुलगा पुस्तक वाचतोय. पुस्तकात अक्षरं नाहीत, price ची रेघ आहे.',S(GRD(1640)+BOY(470,1636,1.75,{mood:'smile',l:[[-100,-200],[-96,-150]],r:[[100,-200],[96,-150]]})+GG(470,1330,.92,BOOK(0,0,1)+`<path d="M-290 -30 Q-150 -76 -20 -8 V160 Q-150 106 -290 152Z M290 -30 Q150 -76 20 -8 V160 Q150 106 290 152Z" fill="${K.white}"/>`+P('M-280 110 L-220 40 L-170 80 L-110 -10 L-40 50','none',11)+P('M40 90 L100 10 L160 60 L220 -10 L280 30','none',11)),H('फक्त',k('PRICE वाचणं')))],
['म्हणजे प्राइस ॲक्शन.','पेन्सिल शेवटची रेघ पूर्ण करते, highlighter पूर्ण रेघेवर. मोठा शब्द: PRICE ACTION.',S(GLOW(pts(ZIG),'#f7c44a',40,.8)+P(pts(ZIG),'none',14)+PENC(820,816,.8,-14).replace('<g','<g class="x"')+GRD(1500)+EX,H('म्हणजे',k('PRICE ACTION')))],
['समजा, शेअर शंभरला उघडला.','नवीन पान, मुख्य कल्पना: रस्सीखेच. वर buyers, खाली sellers. दोरीवरचा सोनेरी झेंडा म्हणजे price.',S(MATCH(100,null)+TX(655,1150,'OPEN',64,K.gt)+EX,H('समजा, शेअर',k('100 ला उघडला'),226,84))],
['सेलर्सनी नव्वदपर्यंत खाली ओढला.','Sellers दोरी खाली ओढतात. झेंडा 90 वर. उजवीकडे candle ची wick त्याच वेगाने खाली वाढते.',S(MATCH(90,null,{s:1,tags:[[90,'90',RESC]],trail:[100,90]})+L(CX8,YR(100),CX8,YR(90),15)+EX,H(rk('SELLERS')+' नी','90 पर्यंत खाली ओढला',226,76))],
['पण बायर्सनी परत वर आणला,','Buyers वर ओढतात. झेंडा परत वर, माग हिरवा होतो.',S(MATCH(98,null,{b:1,tags:[[90,'90']],trail:[90,98],tc:K.green})+L(CX8,YR(100),CX8,YR(90),15)+EX,H('पण '+gk('BUYERS')+' नी','परत वर आणला',226,84))],
['बंद एकशे दोनला.','झेंडा 102 वर थांबतो. उजवीकडे 100 ते 102 ची लहान हिरवी body पूर्ण होते.',S(MATCH(102,HMD,{b:.6,tags:[[90,'90']]})+TX(CX8,YR(102)-52,'CLOSE 102',52,K.gt)+EX,H('बंद',k('102 ला')))],
['लहान बॉडी,','दोरी जाते, तीच candle मोठी होऊन मध्ये येते. Body कंसात.',S(BIGH()+Rr(640,720,200,100,20,K.gold,8)+TX(740,788,'BODY',58)+L(604,770,636,770,8)+EX,H(k('लहान'),'BODY'))],
['खाली लांब विक.','Wick वर highlighter. बाजूला मोजपट्टी: wick ही body पेक्षा खूप लांब.',S(`<path d="M470 862 V1410" stroke="#f7c44a" stroke-width="80" stroke-linecap="round"/>`+BIGH()+Rr(640,1070,200,100,20,K.gold,8)+TX(740,1138,'WICK',58)+L(530,1120,636,1120,8)+EX,H('खाली',k('लांब WICK')))],
['घसरणीनंतर दिसली,','डावीकडून पडणाऱ्या candles येतात, शेवटी ही candle.',S(FALL()+HMR(735,VD(99),.62,{hl:1})+ARW(330,1330,560,1470,K.red,26)+EX,H(rk('घसरणीनंतर'),'दिसली'))],
['तर हा हॅमर.','खऱ्या हातोडीशी जोडी, म्हणजे नाव लक्षात राहतं.',S(BIGH({},240,740,2.1)+HTOOL(650,900,1.5,0)+GRD(1510),H('तर हा',k('HAMMER')))],
['ओपन, क्लोज जवळपास सारखेच, तर?','दोरी परत. झेंडा वर खाली जाऊन परत 100 च्या रेघेवर.',S(DJ(100,null,{tags:[[107,'107'],[93,'93']]})+L(CX8,YR(107),CX8,YR(93),15)+TX(CX8,YR(107)-34,'OPEN = CLOSE',42,K.gt)+EX,H('OPEN, CLOSE',k('जवळपास सारखेच')+', तर?',226,76))],
['ती डोजी.','Body ची जागा एका आडव्या रेघेने घेतली. मोठा शब्द: DOJI.',S(GG(470,760,2,SHP('l',{gl:0}))+EX,H('ती',k('DOJI')))],
['जणू रस्सीखेच, बरोबरीत सुटलेली.','आडवी रस्सीखेच. दोन्ही संघ सारखाच जोर लावतात, झेंडा मध्येच. शिक्का: बरोबरी.',S(DRAW8()+STAMP(470,800,'बरोबरी',1.9,-6,K.gt),H('जणू '+k('रस्सीखेच'),'बरोबरीत सुटलेली',226,84))],
['दोन्हीकडे लांब विक,','झेंडा खूप वर, खूप खाली, आणि परत मध्ये. Candle ला दोन्हीकडे wick.',S(DJ(100,{o:100,h:109,l:91,c:100.3},{tags:[[109,'109'],[91,'91']]})+EX,H(k('दोन्हीकडे'),'लांब WICK'))],
['लाँग लेग्ड.','पहिलं नावाचं card.',S(SC8(470,900,'l','LONG','LEGGED',{s:1.45})+EX,H(k('LONG-LEGGED'),'',250,100))],
['फक्त खाली, ड्रॅगनफ्लाय.','Wick फक्त खाली. बाजूला खरा dragonfly (चतुर), आकार T सारखाच.',S(SC8(280,960,'d','DRAGON','FLY',{s:1.45})+DFLY(665,900,1.35,8)+EX,H('फक्त खाली',k('DRAGONFLY')))],
['फक्त वर, ग्रेव्हस्टोन.','Wick फक्त वर. बाजूला दगड, आकार उलट्या T सारखा.',S(SC8(280,960,'g','GRAVE','STONE',{s:1.45})+STONE(670,1130,1.6)+EX,H('फक्त वर',k('GRAVESTONE'),250,90))],
['आता हॅमरचाच आकार,','Hammer कागदातून कापला जातो. आता तो उचलून कुठेही ठेवता येतो.',S(HMR(430,800,1.7,{})+SCIS(700,1290,1.3,-38),H('आता '+k('HAMMER'),'चाच आकार'))],
['चार्टच्या मधोमध दिसला,','आडवा chart. कापलेला hammer मधोमध येऊन बसतो.',S(FLATP()+EX,H('CHART च्या',k('मधोमध')+' दिसला'))],
['तर फारसा अर्थ नाही.','Hammer फिका होतो.',S(FLATP({f:PALE,op:.55})+EX,H('तर फारसा',rk('अर्थ नाही')))],
['पण भाव पडत सपोर्टजवळ आला,','पडणारा chart. खाली कालचा (Day 7) हिरवा SUPPORT zone.',S(FALLP(0)+ARW(460,820,650,1010,K.red,26)+EX,H('पण भाव पडत',gk('SUPPORT जवळ')+' आला',226,80))],
['आणि तिथे दिसला?','तोच कापलेला hammer zone वर उतरतो. Highlighter.',S(FALLP({hl:1})+EX,H('आणि',k('तिथे दिसला?')))],
['तर बायर्स आले असू शकतात.','Zone च्या खाली हिरव्या शर्टातले BUYERS एकेक करून येतात.',S(GG(0,-70,1,FALLP({hl:1}))+BUYS(4,1655,{l:[[-104,-286],[-128,-372]],r:[[104,-286],[128,-372]]})+GRD(1655,100,850)+EX,H('तर '+gk('BUYERS'),'आले असू शकतात',226,84))],
['कॅन्डल तीच, फरक जागेचा.','Hook चं उत्तर. दोन्ही chart एकाच पानावर: वर मधोमध, खाली support जवळ. Candle तीच.',S(CARDP(100,540,740,470,GG(94,-130,.8,FLATP({f:PALE,op:.6}))+TX(135,610,'मधोमध',46,K.grey,'start'))+CARDP(100,1050,740,560,GG(94,425,.8,FALLP({hl:1},{from:2}))+TX(805,1125,'SUPPORT जवळ',46,K.gt,'end')),H('CANDLE तीच',k('फरक जागेचा'),226,84))],
['मग भाव नक्की वर जाईल?','Hammer च्या पुढे तुटक बाण वर, प्रश्नचिन्हासकट.',S(ZONE8()+MINI(FALL8.slice(2),130,78,VD,8)+HMR(555,VD(99),.62,{hl:1})+`<path d="M640 1190 L775 850" fill="none" stroke="${K.green}" stroke-width="24" stroke-dasharray="34 28" stroke-linecap="round"/>`+TX(745,790,'?',190,K.red)+EX,H('मग भाव',k('नक्की वर')+' जाईल?'))],
['नाही. एक कॅन्डल म्हणजे इशारा,','Signal चा फक्त पिवळा दिवा लागतो. हिरवा बंदच.',S(LIGHT8(300,980,1.12)+GRD(1610)+HMR(660,900,1.35,{}),H('नाही. एक CANDLE',k('म्हणजे इशारा'),226,84))],
['खात्री नाही.','"100% खात्री" च्या card वर लाल शिक्का: नाही.',S(CARDP(140,740,660,470,TX(470,930,'100%',150)+TX(470,1090,'खात्री',120))+TAPE(470,740,-3)+STAMP(470,1010,'नाही',2.5,-9),H('खात्री',rk('नाही')))],
['पुढची कॅन्डलही बघावी लागते.','Hammer च्या शेजारी रिकामी तुटक चौकट. Day 9 ची तयारी.',S(GG(0,-180,1,ZONE8()+HMR(330,VD(99)-120,1.05,{hl:1})+SLOT(610,VD(99)-190,150,330))+GRD(1560)+EX,H(k('पुढची CANDLE'),'ही बघावी लागते',226,84))],
['हा सल्ला नाही, फक्त माहिती.','शांत frame. सामना संपलाय, दोरी मैदानावर, झेंडा रोवलेला. Sound effect नाही.',S(PINE(170,1440,1.7)+PINE(770,1440,1.4)+CLOUD(300,720,1.2)+CLOUD(660,850,.9)+GRD(1440)+P('M250 1520 Q380 1470 480 1530 T720 1510','none',30)+`<path d="M250 1520 Q380 1470 480 1530 T720 1510" fill="none" stroke="#e3bd84" stroke-width="18" stroke-linecap="round"/>`+L(470,1440,470,1080,12)+P('M476 1084 H640 L606 1130 L640 1176 H476Z',K.gold,8),H('हा सल्ला '+rk('नाही'),k('फक्त माहिती')))],
['आता सांगा. शेअर शंभरला उघडला,','Quiz. फक्त दोरी आणि आकडे. उजवीकडे candle नाही, आकड्यांची चिठ्ठी.',S(MATCH(100,null)+ROWS8(1)+EX,H('शेअर',k('100 ला उघडला')))],
['एकशे दहापर्यंत चढला,','Buyers झेंडा 110 पर्यंत नेतात.',S(QUIZ(110,{b:1,trail:[100,110],tc:K.green})+ROWS8(2)+EX,H(gk('110 पर्यंत'),'चढला'))],
['पण बंद शंभरलाच. खाली गेलाच नाही.','झेंडा परत 100 वर. 100 च्या खालची दोरी रिकामी. चारही आकडे चिठ्ठीत.',S(QUIZ(100,{s:.7})+ROWS8(4)+EX,H('बंद '+k('100 लाच'),'खाली गेलाच नाही',226,84))],
['ही कोणती डोजी?','रिकामं card, आकार दाखवत नाही. उत्तर कुठेच नाही.',S(ROWS8(4).replace(/^/,'<g transform="translate(-390 -120)">')+'</g>'+CARDP(530,740,310,470,TX(685,1060,'?',260,K.red))+BOY(470,1650,.85,{mood:'think',r:[[84,-220],[34,-296]]}),H('ही कोणती',k('DOJI?')))],
['ड्रॅगनफ्लाय, की ग्रेव्हस्टोन?','दोन पाट्या, सारख्याच वजनाच्या, रंगाशिवाय.',S(PLATE(470,850,'DRAGONFLY','',K.white,680)+TX(470,1030,'की',84,K.gt)+PLATE(470,1170,'GRAVESTONE','',K.white,680),H('DRAGONFLY, की',k('GRAVESTONE?'),226,84))],
['कमेंटमध्ये लिहा.','Comment box मध्ये "Dragonfly की Gravestone?" टाइप होतं. वर चार आकडे राहतात.',S('<g transform="translate(-215 -190)">'+ROWS8(4)+'</g>'+CB8('Dragonfly की Gravestone?'),H('COMMENT मध्ये',k('लिहा')))],
['शून्यापासून शिकायचंय?','मोठा 0 आणि त्यातून वर जाणाऱ्या पायऱ्या.',S(GRD(1600)+[0,1,2,3].map(i=>Rr(480+i*92,1600-(i+1)*110,92,(i+1)*110,4,['#f7d679','#f0c24f',K.gold,K.gd][i],7)).join('')+`<ellipse cx="260" cy="1360" rx="125" ry="185" fill="none" stroke="${K.ink}" stroke-width="86"/><ellipse cx="260" cy="1360" rx="125" ry="185" fill="none" stroke="${K.gold}" stroke-width="66"/>`+BOY(528,1490,.82,{r:[[84,-250],[124,-330]]}),H(k('शून्यापासून'),'शिकायचंय?'))],
['वीस दिवसांच्या सिरीजचा आज आठवा दिवस.','20 चौकोन. पहिले 7 हिरवे, 8 वा सोनेरी आणि गोलात.',S(DAYS8+RING(468,842,108),H('20 दिवसांची SERIES',k('आज आठवा दिवस'),226,80))],
['पहिल्या दिवसापासून बघा,','Day 1 ते 7 ची खरी covers. पेन्सिल Day 1 ला गोल करते.',S(COVS8+`<ellipse cx="192" cy="800" rx="112" ry="180" fill="none" stroke="${K.red}" stroke-width="14" stroke-linecap="round"/>`,H(k('DAY 1'),'पासून बघा',220,82))],
['आणि पुढच्या भागासाठी फॉलो करा.','Follow चं बटण हिरवं. उद्याचं चित्र: hammer शेजारी दुसरी candle, अजून "?".',S(CARDP(100,600,740,700,TX(470,690,'उद्या · DAY 09',46,K.gt)+TX(470,800,'दुसरी CANDLE कोणाची?',58)+GG(350,890,1.05,SHP('h',{gl:0}))+SLOT(590,880,130,290))+TAPE(470,600,-3)+FOL(1),H('पुढच्या भागासाठी',k('FOLLOW करा'),250,84))],
['','शेवटचं पान, save करण्यासारखं: hammer आणि 3 doji एका पानावर. नाव, comment, उद्याचा विषय, disclaimer, source.',S([[195,'h','HAMMER',''],[378,'l','LONG','LEGGED'],[561,'d','DRAGON','FLY'],[744,'g','GRAVE','STONE']].map(([x,a,b,c])=>SC8(x,800,a,b,c,{s:.78,fs:42})).join('')+PLATE(470,1100,'CANDLE तीच, फरक जागेचा','',K.gold,740).replace('font-size="66"','font-size="50"')+TX(470,1275,'@mr.sachinx191',56)+TX(470,1360,'COMMENT: Dragonfly की Gravestone?',38,K.gt)+TX(470,1440,'उद्या: दुसरी Candle कोणाची?',46)+TX(470,1520,'हा सल्ला नाही, फक्त माहिती',36,K.grey)+TX(470,1580,'Source: NSE Technical Analysis Module, StockCharts',27,K.grey),H('फक्त',k('PRICE वाचा'),226,88))],
];
let wi=0;F.forEach(f=>{f.unshift(f[0]?WT[wi]:70.53);wi+=f[1].split(/\s+/).filter(Boolean).length;if(!f[1])f[1]='(end card, ≈ 3 s)'});window.VO=F.map(f=>f[1]).slice(0,-1).join(' ');window.VOK=wi===SW.length;
document.getElementById('grid').insertAdjacentHTML('beforebegin',PAPER_DEFS);
document.getElementById('grid').innerHTML=F.map(([t,vo,n,w],i)=>`<div class="cell"><div class="fr"><div class="stage">${w}<div class="safe"></div></div></div><div class="t"><span>F${i+1}</span><b>${t.toFixed(1)} s</b></div><div class="vo">${vo}</div><div class="nt">${n}</div></div>`).join('');
function fit(){document.querySelectorAll('.fr').forEach(f=>{f.firstElementChild.style.transform=`scale(${f.clientWidth/1080})`})}
addEventListener('resize',fit);fit();
