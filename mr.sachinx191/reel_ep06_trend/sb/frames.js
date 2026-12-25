// ep06 storyboard frames: [voice, note, art]. Times come from site/cues.js (real voice).
const H=(a,b,y=250,s=92)=>`<div class="hl" style="top:${y}px;font-size:${s}px">${a}${b?'<br>'+b:''}</div>`;
const k=t=>`<span class="k">${t}</span>`,gk=t=>`<span class="gk">${t}</span>`,rk=t=>`<span class="rk">${t}</span>`;
const S=(h,head='')=>`<svg viewBox="0 0 1080 1920"><rect width="1080" height="1920" filter="url(#fib)" opacity=".22"/><rect width="1080" height="1920" fill="url(#vig)"/><path d="M44 0V1920 M54 0V1920" stroke="#d64545" stroke-width="3" opacity=".35"/><g filter="url(#wob)">${Rr(90,120,226,62,31,K.white,6)+TX(203,164,'DAY 06/20',34)}${h}</g></svg>${head}`;
const CBOX=t=>Rr(108,1328,740,104,52,K.ink)+Rr(100,1318,740,104,52,K.white,8)+C(160,1370,30,K.gold,6)+TX(210,1384,t,46,K.ink,'start')+Rr(690,1338,130,64,32,K.green,6)+TX(755,1382,'POST',32,'#fff');
const FOL=on=>C(150,1540,44,K.gold,7)+BUST(150,1548,.62,'#fff')+TX(215,1555,'@mr.sachinx191',42,K.ink,'start')+Rr(100,1620,430,84,42,on?K.green:K.ink,7)+TX(315,1676,on?'Following ✓':'Follow',44,'#fff');
const EX=TX(470,1625,'उदाहरण',36,K.grey);
const FL=(p,i,t,c,f)=>FLAG(p[i][0],p[i][1],1,t,c,f),CP=(p,i,t,c,f)=>CAMP(p[i][0],p[i][1],1,t,c,f);
const G5=(n,h='')=>RANGE()+TRAIL(UP5,n)+GRD()+C(UP5[0][0],UP5[0][1],11,K.white,6)+TX(UP5[0][0]+4,UP5[0][1]+66,'100',46)+(n>=1?FL(UP5,1,'120'):'')+(n>=2?CP(UP5,2,'110'):'')+(n>=3?FL(UP5,3,'130'):'')+(n>=4?CP(UP5,4,'115'):'')+h+EX;
const ON=(p,n,s=.5,o={})=>{const e=ENDP(p,n);return HIKER(e[0]-6,e[1]+4,s,o)};
const SLOPE=[[60,700],[330,960],[450,935],[860,1390]];
const HS=(d)=>`<path d="${pts(SLOPE)} L860 1600 L60 1600Z" fill="#cfe3cf"/><path d="${pts(SLOPE.map(q=>[q[0],q[1]+90]))} L860 1600 L60 1600Z" fill="#b9d6bd"/><path d="${pts(SLOPE)} L860 1600 L60 1600Z" fill="url(#hat)" opacity=".28"/>`+GRD(1600,60,860)+P(pts(SLOPE),'none',13)+PINE(150,1560,1)+PINE(300,1575,1.25)+PINE(700,1580,.9)+d;
const BX=[110,1500,690,900],B=(o={})=>RANGE(1550)+BIGM(...BX,o)+GRD(1550),BC=BCOR(...BX),BE=BC[6];
const RING=(x,y,r,c=K.red)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${r*5.6} 40"/>`;
const DM=[120,1120,680,560],DC=BCOR(...DM),DP=BIG(...DM);
const DOWB=(a)=>CARDP(100,520,740,650,BIGM(...DM,{pad:36})+(a==1?ARW(DC[0][0]+40,DC[0][1]-120,DC[5][0]-90,DC[5][1]+20,K.gold,26):'')+(a==2?GLOW(pts(DP.filter(q=>q[0]>=DC[3][0]-2&&q[0]<=DC[4][0]+2)),SEC,40,.75)+P(pts(DP.filter(q=>q[0]>=DC[3][0]-2&&q[0]<=DC[4][0]+2)),'none',9):'')+(a==3?RING(DC[6][0]-24,DC[6][1]-34,66,MNR):''))+TAPE(470,520,-3);
const DR3=(n)=>DROW(0,'मोठा','PRIMARY','वर्षाहून जास्त',K.gold,n>=1)+DROW(1,'मधला','SECONDARY','काही आठवडे / महिने',SEC,n>=2)+DROW(2,'छोटा','MINOR','काही दिवस',MNR,n>=3);
const WAYS=(hi=-1)=>[[[560,1010],[700,860],[830,690]],[[560,1010],[700,1000],[840,1010]],[[560,1010],[700,1130],[830,1290]]].map((p,i)=>`<path d="M${p[0]} Q${p[1]} ${p[2]}" fill="none" stroke="${K.ink}" stroke-width="${i===hi?16:11}" stroke-linecap="round" stroke-dasharray="6 30"/>`).join('');
const EDGE=[[60,1330],[190,1130],[280,1210],[430,940],[560,1010]];
const QZ=(n)=>{const p=[[110,1420],[290,TY(130)+60],[450,1230],[640,TY(125)+60],[790,1290]];return RANGE()+TRAIL(p,n)+GRD()+(n>=1?FL(p,1,'130'):'')+(n>=3?FL(p,3,'125'):'')+EX};
const NIGHT=GRD(1480)+PINE(190,1476,1.5)+PINE(300,1476,1.1)+PINE(760,1476,1.6)+C(700,720,62,K.gold,8)+GG(480,1330,1.9,P('M-110 76 L0 -76 L110 76Z','#e2706b',6)+P('M-30 76 L0 6 L30 76Z',K.ink,4))+CLOUD(300,760,1.1);
const TRI=(y,h=250)=>MCARD(100,y,740,h,UPL,K.green,['UPTREND','HH + HL'])+MCARD(100,y+h+34,740,h,DNL,K.red,['DOWNTREND','LH + LL'])+MCARD(100,y+2*(h+34),740,h,SDL,K.gold,['SIDEWAYS','एकाच पट्ट्यात']);
const F=[
['भाव आज पडला.','पहिल्या frame पासून मुलगा डोंगराच्या उतारावर. "आज" ची लाल candle त्याच्यासमोर पडते.',S(HS(HIKER(455,945,.82,{mood:'sad'})+RC(735,820,170,'आज',1.15)),H('भाव आज',rk('पडला')))],
['कालही पडला.','मागे "काल" ची लाल candle. दोन दिवस, दोन्ही लाल.',S(HS(HIKER(455,945,.82,{mood:'sad'})+RC(735,820,170,'आज',1.15)+RC(225,560+30,120,'',.01)+RC(250,700,130,'काल',1.1)),H('कालही',rk('पडला')))],
['तरीही ट्रेंड, वरचाच.','Camera मागे जातो: तो उतार म्हणजे मोठ्या चढत्या डोंगराचा छोटासा तुकडा.',S(B()+ARW(250,1140,560,760,K.green,30)+RING(BE[0]-20,BE[1]-44,84),H('तरीही TREND',gk('वरचाच')))],
['हे कसं शक्य आहे?','मुलगा डोकं खाजवत विचारतो. मोठा डोंगर मागे फिका.',S(`<g opacity=".4">${B()}</g>`+GG(0,0,1,HIKER(400,1544,1.75,{mood:'think',nostick:1}))+TX(700,1010,'?',330,K.red),H('हे कसं',k('शक्य आहे?')))],
['कारण ट्रेंड दिसतो,','नवीन पान. पेन्सिल वाट काढत जाते.',S(RANGE()+TRAIL(UPL,3.6,{col:0})+GRD()+PENC(ENDP(UPL,3.6)[0],ENDP(UPL,3.6)[1]-4,.8,28)+EX,H('TREND',k('दिसतो')))],
['टोकांमध्ये','प्रत्येक टोकावर झेंडा रोवला जातो, एकामागून एक.',S(RANGE()+TRAIL(UPL,99,{col:0})+GRD()+[1,3,5].map(i=>FL(UPL,i)).join('')+EX,H('TREND दिसतो',k('टोकांमध्ये')))],
['आणि तळांमध्ये.','प्रत्येक तळाला तंबू उभा राहतो.',S(RANGE()+TRAIL(UPL,99,{col:0})+GRD()+[1,3,5].map(i=>FL(UPL,i)).join('')+[2,4].map(i=>CP(UPL,i)).join('')+EX,H('आणि',k('तळांमध्ये')))],
['समजा, भाव शंभरवरून एकशे वीसला गेला.','मुलगा 100 वरून चढतो. "वीसला" शब्दावर 120 चा झेंडा.',S(G5(1,ON(UP5,.5,.46)),H('100 → '+k('120')))],
['मग एकशे दहाला आला.','उतार. 110 चा तंबू.',S(G5(2,ON(UP5,1.8,.44)),H('120 → '+k('110')))],
['पुन्हा चढला, एकशे तीसला.','दुसरी चढण, पहिल्यापेक्षा उंच. 130 चा झेंडा.',S(G5(3,ON(UP5,2.55,.46)),H('110 → '+k('130')))],
['नवं टोक, आधीच्या टोकाच्या वर.','120 वरून ठिपक्यांची रेघ. नवं टोक तिच्या वर किती, ते हिरवा बाण दाखवतो.',S(G5(3,LVL(TY(120),310,840)+ARW(700,TY(120)-14,700,TY(130)+10,K.green,20)),H('नवं टोक',gk('आधीच्या वर')))],
['हा हायर हाय.','त्या झेंड्यावर नाव: HIGHER HIGH (HH).',S(G5(3,LVL(TY(120),310,840)+PLATE(510,1480,'HIGHER HIGH','HH')),H('हा',k('HIGHER HIGH')))],
['पुन्हा पडला, पण एकशे पंधरालाच थांबला.','मुलगा उतरतो आणि 115 ला थांबतो. तंबू तिथेच.',S(G5(4,ON(UP5,3.6,.44)),H('130 → '+k('115')))],
['तळही आधीच्या वर.','110 वरून ठिपक्यांची रेघ. नवा तळ तिच्या वर.',S(G5(4,LVL(TY(110),440,850)+ARW(690,TY(110)-6,690,TY(115)-22,K.green,18)),H('तळही',gk('आधीच्या वर')))],
['हा हायर लो.','तंबूला नाव: HIGHER LOW (HL).',S(G5(4,LVL(TY(110),440,850)+PLATE(510,1480,'HIGHER LOW','HL','#8fdcab')),H('हा',k('HIGHER LOW')))],
['असं पुन्हा पुन्हा, म्हणजे अपट्रेंड.','Camera मागे: पायऱ्या पुन्हा पुन्हा. HH, HL, HH, HL. मग UPTREND.',S(RANGE()+TRAIL(UPL)+GRD()+FL(UPL,1)+FL(UPL,3,'HH')+FL(UPL,5,'HH')+CP(UPL,2,'HL')+CP(UPL,4,'HL')+ARW(200,980,390,720,K.green,26)+EX,H('पुन्हा पुन्हा, म्हणजे',gk('UPTREND'),250,86))],
['उलट झालं, तर?','संपूर्ण डोंगर आरशासारखा उलटा होतो. मुलगा वरच्या टोकावर, खाली बघतो.',S(RANGE()+TRAIL(DNL,99,{col:0})+GRD()+HIKER(135,806,.62,{mood:'think'})+TX(640,900,'?',230,K.red)+EX,H('उलट झालं,',rk('तर?')))],
['टोकं खाली, लोअर हाय.','प्रत्येक झेंडा आधीच्या झेंड्याच्या खाली: LH.',S(RANGE()+TRAIL(DNL)+GRD()+FL(DNL,0)+FL(DNL,2,'LH')+FL(DNL,4,'LH')+`<path d="M190 690 L520 1010" stroke="${K.red}" stroke-width="9" stroke-dasharray="4 22" stroke-linecap="round"/>`+PLATE(470,1645,'LOWER HIGH','LH','#f6aaa6'),H('टोकं खाली,',rk('LOWER HIGH')))],
['तळही खाली, लोअर लो.','प्रत्येक तंबू आधीच्या तंबूच्या खाली: LL.',S(RANGE()+TRAIL(DNL,4.9)+GRD()+FL(DNL,0)+FL(DNL,2,'LH')+FL(DNL,4,'LH')+CP(DNL,1)+CP(DNL,3,'LL')+PLATE(470,1645,'LOWER LOW','LL','#f6aaa6'),H('तळही खाली,',rk('LOWER LOW')))],
['हा डाउनट्रेंड.','मोठा लाल बाण खाली, DOWNTREND.',S(RANGE()+TRAIL(DNL)+GRD()+FL(DNL,0)+FL(DNL,2,'LH')+FL(DNL,4,'LH')+CP(DNL,1)+CP(DNL,3,'LL')+ARW(560,720,770,980,K.red,28)+EX,H('हा',rk('DOWNTREND')))],
['भाव एकाच पट्ट्यात फिरत राहिला,','सपाट पठार. वाट एकाच रंगीत पट्ट्यात वर खाली फिरते.',S(RANGE()+TRAIL(SDL,99,{col:0})+`<rect x="80" y="885" width="770" height="310" rx="18" fill="#f7c44a" opacity=".38"/>`+P(pts(SDL),'none',11)+GRD()+ON(SDL,3.0,.5)+EX,H('एकाच',k('पट्ट्यात')))],
['तर साइडवेज.','दोन्हीकडे बाण, वर नाही, खाली नाही. SIDEWAYS.',S(RANGE()+TRAIL(SDL,99,{col:0})+`<rect x="80" y="885" width="770" height="310" rx="18" fill="#f7c44a" opacity=".38"/>`+P(pts(SDL),'none',11)+GRD()+ARW(470,1380,770,1380,K.gold,26)+ARW(470,1380,170,1380,K.gold,26)+EX,H('तर',k('SIDEWAYS')))],
['डाऊ थिअरी सांगते, ट्रेंड तीन असतात.','जुनं पुस्तक उघडतं. त्यातून तीन डोंगर उभे राहतात: मोठा, मधला, छोटा.',S(GRD(1600)+BOOK(470,1370,1.08)+[[300,1290,250,470,K.gold],[540,1290,190,300,SEC],[712,1290,120,160,MNR]].map(([x,b,w,h,c],i)=>P(`M${x-w/2} ${b} L${x-w*.12} ${b-h} L${x+w*.06} ${b-h*.72} L${x+w*.2} ${b-h*.86} L${x+w/2} ${b}Z`,c,9)+QN(x-w*.12,b-h-84,i+1,.8)).join(''),H('DOW THEORY:',k('TREND तीन')))],
['मोठा, वर्षाहून जास्त.','एकच डोंगर. पूर्ण चढण म्हणजे मोठा trend. पहिली ओळ भरते.',S(DOWB(1)+DR3(1),H('मोठा',k('वर्षाहून जास्त'),236,84))],
['मधला, काही आठवडे किंवा महिने.','त्याच डोंगरातली एक मोठी दरी निळी होते.',S(DOWB(2)+DR3(2),H('मधला',k('काही आठवडे / महिने'),236,84))],
['छोटा, काही दिवसांचा.','टोकाजवळचा छोटा उतार गोलात. तीन ओळी पूर्ण.',S(DOWB(3)+DR3(3),H('छोटा',k('काही दिवसांचा'),236,84))],
['म्हणून आज पडला,','सुरुवातीचा उतार भिंगात परत दिसतो, "आज" च्या लाल candle सोबत.',S(`<g opacity=".45">${B()}</g>`+ZL(440,1060,270,`<path d="M150 900 L330 1040 L400 1015 L720 1240 V1400 H150Z" fill="#cfe3cf"/>`+P('M150 900 L330 1040 L400 1015 L720 1240','none',12)+HIKER(395,1022,.5,{mood:'sad',nostick:1})+RC(530,1010,110,'आज',.8)),H('म्हणून आज',rk('पडला')))],
['तरी मोठा ट्रेंड वरचा असू शकतो.','भिंग मागे जातं. तोच छोटा उतार मोठ्या चढणीवर. कोडं सुटतं.',S(B()+GLOW(pts([BC[0],BC[5]]),K.green,22,.45)+ARW(230,1160,560,740,K.green,30)+HIKER(BE[0]-6,BE[1]+2,.42)+RING(BE[0]-10,BE[1]-50,92),H('मोठा TREND',gk('वरचा असू शकतो'),250,86))],
['मग तो असाच टिकेल?','वाट ढगात संपते. मुलगा टोकावर थांबतो. पुढे तीन ठिपक्यांच्या वाटा.',S(RANGE(1560)+TRAIL(EDGE,99,{col:0})+GRD(1560)+WAYS()+HIKER(436,946,.62,{mood:'think'})+FOG(655,860,.7)+TX(700,1180,'?',190,K.red),H('असाच',k('टिकेल?')))],
['खात्री नाही.','लाल शिक्का त्याच शब्दावर.',S(RANGE(1560)+TRAIL(EDGE,99,{col:0})+GRD(1560)+WAYS()+HIKER(436,946,.62,{mood:'think'})+STAMP(450,1390,'खात्री नाही',1.5,-5).replace('x="-130"','x="-195"').replace('width="260"','width="390"'),H('असाच टिकेल?',rk('खात्री नाही')))],
['ट्रेंड कधीही बदलू शकतो.','पाटीवरचा बाण फिरतो: वर, सपाट, खाली. कोणतीही वाट निवडलेली नाही.',S(RANGE(1560)+GRD(1560)+Rr(452,820,36,740,8,'#d9a86a',8)+[[0,'M250 880 H640 L710 940 L640 1000 H250Z',-90,K.green,-12],[1,'M250 1060 H640 L710 1120 L640 1180 H250Z',0,K.gold,0],[2,'M250 1240 H640 L710 1300 L640 1360 H250Z',90,K.red,12]].map(([i,d,t,c,r])=>`<g transform="rotate(${r} 470 ${940+i*180})">`+P(d,c,9)+`<g transform="translate(400 ${940+i*180}) rotate(${t-r})">${ARW(-36,0,30,0,'#fff',12)}</g>`+'</g>').join('')+HIKER(210,1552,.95,{mood:'think'}),H('TREND कधीही',rk('बदलू शकतो')))],
['हा सल्ला नाही, फक्त माहिती.','शांत frame: तंबू, झाडं, चंद्र. Sound effect नाही.',S(NIGHT,H('हा सल्ला '+rk('नाही'),k('फक्त माहिती')))],
['आता तुम्ही सांगा.','मुलगा प्रेक्षकाकडे वळून हात वर करतो.',S(RANGE()+GRD()+HIKER(465,1552,1.9,{nostick:1,l:[[-110,-240],[-150,-310]],r:[[110,-240],[150,-310]]}),H('आता',k('तुम्ही सांगा')))],
['आधीचं टोक एकशे तीस,','Quiz: पहिला झेंडा 130.',S(QZ(1.7),H('आधीचं टोक',k('130')))],
['नवं टोक एकशे पंचवीस.','दुसरा झेंडा 125. दोघांच्या उंचीची तुलना नजरेनेच करायची.',S(QZ(4),H('नवं टोक',k('125')))],
['हायर हाय, की लोअर हाय?','दोन पाट्या, सारख्याच वजनाच्या. उत्तर दाखवत नाही.',S(QZ(4)+PLATE(470,1420,'HIGHER HIGH','HH',K.white)+PLATE(470,1555,'LOWER HIGH','LH',K.white),H('HIGHER HIGH, की',k('LOWER HIGH?'),250,86))],
['कमेंटमध्ये लिहा.','Comment box मध्ये "HH की LH?" टाइप होतं.',S(GG(94,170,.8,QZ(4).replace(EX,''))+CBOX('HH की LH?|')+FOL(0),H('COMMENT मध्ये',k('लिहा')))],
['आणि उद्यासाठी फॉलो करा.','Follow चं बटण हिरवं होतं. उद्याचं चित्र: फरशी आणि छत यांच्यात उडणारा भाव.',S(CARDP(100,600,740,620,TX(470,690,'उद्या · DAY 07',46,K.gt)+TX(470,800,'फरशी आणि छत',84)+ROOM(470,1020,1))+TAPE(470,600,-3)+FOL(1),H('उद्यासाठी',k('FOLLOW करा')))],
['','शेवटचं पान: तीन trend, save करण्यासारखं. नाव, comment, उद्याचा विषय, disclaimer, source.',S(TRI(500,244)+TX(470,1405,'@mr.sachinx191',56)+TX(470,1470,'COMMENT: HH की LH?',46,K.gt)+TX(470,1535,'उद्या: फरशी आणि छत',46)+TX(470,1595,'हा सल्ला नाही, फक्त माहिती',36,K.grey)+TX(470,1645,'Source: NSE Technical Analysis Module',28,K.grey),H('TREND',k('कसा ओळखायचा?'),236,84))],
];
let wi=0;F.forEach(f=>{f.unshift(f[0]?WT[wi]:57.2);wi+=f[1].split(/\s+/).filter(Boolean).length;if(!f[1])f[1]='(end card, ≈ 4 s)'});window.VO=F.map(f=>f[1]).slice(0,-1).join(' ');window.VOK=wi===SW.length;
document.getElementById('grid').insertAdjacentHTML('beforebegin',PAPER_DEFS);
document.getElementById('grid').innerHTML=F.map(([t,vo,n,w],i)=>`<div class="cell"><div class="fr"><div class="stage">${w}<div class="safe"></div></div></div><div class="t"><span>F${i+1}</span><b>${t.toFixed(1)} s</b></div><div class="vo">${vo}</div><div class="nt">${n}</div></div>`).join('');
function fit(){document.querySelectorAll('.fr').forEach(f=>{f.firstElementChild.style.transform=`scale(${f.clientWidth/1080})`})}
addEventListener('resize',fit);fit();
