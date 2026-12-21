const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// reel_groundfloor_lift: kaka story format, own set (look.md, storyboard out/storyboard.html). Art lives in art.js.
const LOGO='a/logo_gold.png';
const T=i=>WT[i];
const HUDP=()=>document.getElementById('hud');
function P(o){return A(Object.assign({float:0,enter:'pop',din:.35,exit:'fade',dout:.3,z:20},o))}
function HU(o){return P(Object.assign({parent:HUDP(),z:60},o))}
function SWAPS(o,list){o.draw=(t)=>{let h=list[0][1];for(const [tt,hh] of list)if(t>=tt)h=hh;if(h!==o.lastHtml){o.inner.innerHTML=h;o.lastHtml=h}}}
// character centre y so that the feet stand on the ground-floor slab
const KY=w=>G1-w*338/220+w*340/440, RY=w=>G1-w*337/220+w*340/440;

function buildScenes(){
const VOEND=69.4, END=75.9; window.END=END;

// ---------- set (no car: the car is its own item) ----------
P({t0:0,t1:END+1,x:540,y:960,w:1080,z:1,enter:'fade',din:.01,html:`<div style="position:relative;width:1080px;height:1920px">${SET_SVG({car:null})}</div>`});
P({t0:0,t1:END+1,x:290,y:G0+34,w:300,z:9,enter:'fade',din:.01,html:`<div style="text-align:center">${ROOMPILL('काकूंचं घर',C.purple)}</div>`});
P({t0:0,t1:END+1,x:735,y:G0+34,w:300,z:9,enter:'fade',din:.01,html:`<div style="text-align:center">${ROOMPILL('सोसायटी ऑफिस',C.dgreen)}</div>`});

// ---------- lift car: floor schedule [t, floor]; moves ease in/out, ding on each stop ----------
const CTOP=f=>CAR_Y(f);
const ROUTE=[[0,0],[.5,0],[2.5,3],[T(27)+.1,3],[T(30)+.1,0],[T(69),0],[T(69)+1.1,1],[T(92)-.2,1]]; // old car until the new one comes
const carY=(route,t)=>{let a=route[0],b=route[route.length-1];if(t<=a[0])return CTOP(a[1]);for(let i=1;i<route.length;i++){if(t<=route[i][0]){a=route[i-1];b=route[i];break}}
  if(t>=b[0])return CTOP(b[1]);const p=E.inout(clamp((t-a[0])/(b[0]-a[0])));return lerp(CTOP(a[1]),CTOP(b[1]),p)};
const CAR=(route,t0,t1,nw)=>{const base=CTOP(0);const o=P({t0,t1,x:540,y:base+64,w:124,z:6,enter:'fade',din:.01,dout:.25,
  html:`<svg viewBox="0 0 124 128" width="124" style="overflow:visible"><path class="cb" d="M62 0 V-1200" stroke="${OL}" stroke-width="3"/>${CAR_INNER(nw)}</svg>`,
  fn:t=>({dy:carY(route,t)-base})});
  o.draw=t=>{const y=carY(route,t);const cb=o.el.querySelector('.cb');cb.setAttribute('d',`M62 0 V${466-y}`)};
  for(let i=1;i<route.length;i++)if(route[i][1]!==route[i-1][1]&&route[i][0]<t1)sfx(route[i][0],'ding',.18);return o};
CAR(ROUTE,0,T(92)-.15,false);
const ROUTE2=[[T(92)-.15,-1],[T(92)+1.1,2],[T(115),2],[T(115)+1.4,0],[T(136),0],[T(136)+1.6,3],[T(149),3],[T(149)+1.4,0],[T(154),0],[T(154)+.8,1],[T(154)+1.6,2],[T(154)+2.4,3],[T(167),3],[T(167)+1.2,1]];
// floor -1 = above the shaft top: the new car slides in from the roof
const R2=ROUTE2.map(([t,f])=>[t,f]);
const carY2=t=>{if(t<R2[1][0]){const p=E.out(clamp((t-R2[0][0])/(R2[1][0]-R2[0][0])));return lerp(466-140,CTOP(2),p)}return carY(R2.slice(1),t)};
{const base=CTOP(0);const o=P({t0:T(92)-.15,t1:END+1,x:540,y:base+64,w:124,z:6,enter:'fade',din:.15,
  html:`<svg viewBox="0 0 124 128" width="124" style="overflow:visible"><path class="cb" d="M62 0 V-1200" stroke="${OL}" stroke-width="3"/>${CAR_INNER(false)}<g class="sp">${CAR_INNER(true).match(/<path d="M-16[^>]*\/>/)[0]}</g></svg>`,
  fn:t=>({dy:carY2(t)-base})});
  o.draw=t=>{const y=carY2(t);o.el.querySelector('.cb').setAttribute('d',`M62 0 V${Math.min(0,466-y)}`);const sp=o.el.querySelector('.sp');sp.style.opacity=t<T(99)?1:0};
  for(let i=2;i<R2.length;i++)if(R2[i][1]!==R2[i-1][1])sfx(R2[i][0],'ding',.18);sfx(R2[1][0],'ding',.22);}
// shaft top cover so the new car appears from behind the roof band
P({t0:0,t1:END+1,x:540,y:448,w:150,z:7,enter:'fade',din:.01,html:`<div style="height:36px;background:${C.teal}"></div>`});

// ---------- characters ----------
const KW_=260,RW_=240;
const kaku=P({t0:0,t1:END+1,x:290,y:KY(KW_),w:KW_,z:14,enter:'fade',din:.01,html:KAKU('a','pointR'),
  moves:[{t:T(130),dur:.9,x:500},{t:T(136),dur:.9,x:290}],fn:t=>({s:1+Math.sin(t*2.1)*.005})});
SWAPS(kaku,[[0,KAKU('a','pointR')],[T(15),KAKU('s','bill')],[T(24),KAKU('s','give')],[T(27),KAKU('w','give')],[T(35),KAKU('n','down')],[T(41),KAKU('n','cross')],[T(45),KAKU('n','down')],
  [T(83),KAKU('w','down')],[T(90),KAKU('n','down')],[T(115),KAKU('w','down')],[T(121),KAKU('w','cheek')],[T(130),KAKU('h','give')],[T(136),KAKU('n','down')],[T(145),KAKU('n','bill')],[T(154),KAKU('h','down')],[T(170),KAKU('h','up')]]);
const rane=P({t0:0,t1:END+1,x:735,y:RY(RW_),w:RW_,z:11,enter:'fade',din:.01,html:RANE('n','down'),fn:t=>({s:1+Math.sin(t*1.8+1)*.005})});
SWAPS(rane,[[0,RANE('n','down')],[T(30),RANE('h','down')],[T(35),RANE('n','down')],[T(56),RANE('e','book')],[T(61),RANE('e','explain')],[T(86),RANE('n','explain')],[T(92),RANE('e','explain')],[T(99),RANE('n','down')],
  [T(133),RANE('h','clap')],[T(136),RANE('n','down')],[T(154),RANE('h','down')]]);
P({t0:0,t1:END+1,x:540,y:960,w:1080,z:12,enter:'fade',din:.01,html:`<div style="position:relative;width:1080px;height:1920px">${DESK()}</div>`});

// ---------- caption card (outside the camera) ----------
const CAPS=[
 [0,4,'मी कधी b:lift वापरतच r:नाही!'],
 [5,11,'मग b:lift चे r:पैसे मी का भरू?'],
 [12,14,'तळमजल्यावरच्या b:सावंत b:काकूंनी,'],
 [15,22,'दर महिन्याला bill मधून / b:lift चा खर्च r:कापला,'],
 [23,26,'आणि बाकीचेच g:पैसे भरले.'],
 [27,34,'पण तिसऱ्या महिन्यात, काकूंनी / स्वतःहून सगळी r:थकबाकी भरली.'],
 [35,40,'खजिनदार b:राणे b:साहेबांनी / असं काय दाखवलं?'],
 [41,44,'काकूंशी r:भांडण केलं? नाही.'],
 [45,51,'b:जनरल b:बॉडीत ठराव करून, / तळमजल्याला r:सूट दिली?'],
 [52,55,'त्याचीही नियमात r:सोय r:नाही.'],
 [56,60,'साहेबांनी फक्त / g:नियमाचं g:पान उघडलं.'],
 [61,62,'b:पहिला b:मुद्दा',{title:1}],
 [63,68,'सहकार@63 नियम@64 b:106C-12@65',{title:1}],
 [69,76,'b:Lift ची दुरुस्ती, मेंटेनन्स, / आणि lift चालवण्याचा खर्च,'],
 [77,85,'त्या building मधल्या सगळ्या flats मध्ये / g:समान वाटला जातो.'],
 [86,89,'b:Lift वापरा, किंवा g:नका.'],
 [90,91,'b:दुसरा b:मुद्दा',{title:1}],
 [92,98,'b:नवीन b:lift बसवायचा खर्च सुद्धा, / असाच g:समान.'],
 [99,105,'फक्त ज्या building मध्ये / lift च r:नाही,'],
 [106,112,'त्या flats ना हा खर्च g:लागत g:नाही.'],
 [113,114,'b:तिसरा b:मुद्दा',{title:1}],
 [115,120,'Bill चा कापलेला भाग, / म्हणजे r:थकबाकी.'],
 [121,129,'Bill नंतर r:3 r:महिने न भरल्यास, / सभासद r:थकबाकीदार ठरतो.'],
 [130,135,'हे समजताच, काकूंनी / g:पूर्ण g:bill भरलं!'],
 [136,144,'तुम्हाला lift चा खर्च जास्त वाटतोय? / r:पैसे r:थांबवू r:नका.'],
 [145,153,'खर्चाचा g:हिशोब लेखी मागा, / आणि b:जनरल b:बॉडीत प्रश्न विचारा.'],
 [154,163,'Lift ही पूर्ण g:building g:ची g:सोय आहे, / एका मजल्याची नाही.'],
 [164,166,'तुम्हाला काय वाटतं?'],
 [167,174,'Comment मध्ये लिहा, / b:ग्राउंड b:फ्लोअर, की g:वरचा g:मजला?'],
 [175,182,'आणि हा video तुमच्या / b:society b:group ला पाठवा.'],
];
const COL={r:[C.red,'#F3A9B2'],b:[C.blue,'#A9C3EE'],g:[C.green,'#A7DDBC']};
const inBadge=t=>t>=T(61)-.05&&t<T(130)-.05;
const caps=CAPS.map((c,ci)=>{const [i0,i1,s,o]=c;const toks=s.split(' ');const words=toks.filter(x=>x!=='/');const n=words.length;let k=0;
  const W=toks.map(tok=>{if(tok==='/')return {br:1};let m=tok.match(/^([rbg]):/),col=m?m[1]:null;let w=m?tok.slice(2):tok;let ix=null;const a=w.match(/@(\d+)$/);if(a){ix=+a[1];w=w.slice(0,a.index)}
    if(ix===null)ix=n>1?Math.round(i0+k*(i1-i0)/(n-1)):i0;k++;return {w,col,t:T(ix)}});
  const tEnd=ci<CAPS.length-1?T(CAPS[ci+1][0])-.04:VOEND;return {W,t0:T(i0)-.05,t1:tEnd,title:o&&o.title}});
caps[0].t0=0;
const cap=HU({t0:0,t1:VOEND,x:540,y:245,w:1000,enter:'fade',din:.2,z:62,html:'<div class="cw" style="position:relative;height:250px"></div>'});
cap.draw=t=>{const c=caps.find(c=>t>=c.t0&&t<c.t1);const box=cap.el.querySelector('.cw');
  if(cap.cur!==c){cap.cur=c;if(!c){box.innerHTML='';return}
    const bl=inBadge(c.t0+.06)?96:32;
    const st=c.title?`left:50%;transform:translateX(-50%);text-align:center;${FONT(800,66)};padding:18px 46px 10px ${Math.max(46,bl)}px;white-space:nowrap`:`left:0;right:0;${FONT(800,52)};line-height:1.32;padding:22px 32px 16px ${bl}px`;
    box.innerHTML=`<div style="position:absolute;top:0;${st};background:${C.card};border:4px solid ${OL};border-radius:22px;box-shadow:7px 7px 0 ${OL};color:${OL}">`+c.W.map(x=>x.br?'<br>':`<span style="display:inline-block;margin-right:.26em">${x.w}</span>`).join('')+'</div>';
    cap.sp=[...box.querySelectorAll('span')];}
  if(!c)return;const ws=c.W.filter(x=>!x.br);
  ws.forEach((x,i)=>{const s=cap.sp[i];const p=clamp((t-x.t+.06)/.14);s.style.opacity=p;s.style.transform=`translateY(${(1-E.out(p))*14}px)`;
    if(x.col){s.style.color=t<x.t+.3?COL[x.col][1]:COL[x.col][0]}});};

// step badges, "संदर्भ" pills, example tag
const BDG=(n,t0,t1)=>HU({t0,t1,x:66,y:118,w:84,z:64,sfx:'pop_ui',sfxv:.5,html:`<div style="width:76px;height:76px;border-radius:50%;background:${C.orange};border:4px solid ${OL};box-shadow:4px 4px 0 ${OL};display:flex;align-items:center;justify-content:center;color:${OL};${FONT(800,44)};padding-top:6px;box-sizing:border-box">${n}</div>`});
BDG(1,T(61)-.05,T(90)-.05);BDG(2,T(90)-.05,T(113)-.05);BDG(3,T(113)-.05,T(130)-.05);
const REF=(txt,t0,t1)=>HU({t0,t1,x:540,y:352,w:900,z:61,sfx:'pop_ui',sfxv:.35,html:`<div style="text-align:center">${REFPILL(txt)}</div>`});
REF('Rule 106C-12 · MCS Rules 2026',T(63),T(86)-.05);REF('उपविधी 66(a)(iv) · 2014',T(86),T(90)-.05);REF('Rule 106C-12(1)(d)',T(92),T(113)-.05);REF('कलम 154B-1(11)',T(121),T(130)-.05);
HU({t0:.3,t1:T(12)-.05,x:190,y:352,w:320,z:61,html:`<span style="display:inline-block;background:#FFF3DC;border:3px solid ${C.orange};border-radius:999px;padding:6px 22px 3px;${FONT(800,28)};color:${OL}">उदाहरण कथा</span>`});

// ---------- props on the set ----------
const PR=(html,t0,t1,x,y,w,o={})=>P(Object.assign({t0,t1,x,y,w,z:30,sfx:'pop_ui',sfxv:.4,html:`<div style="display:flex;justify-content:center">${html}</div>`},o));
// hook bubble
const bub=PR(BUBBLE('मी कधी lift वापरतच नाही!',470),.15,T(12)-.05,300,1080,470,{z:34,sfxv:.45});
bub.draw=t=>{const h=t<T(5)?'मी कधी lift वापरतच नाही!':'मग lift चे पैसे मी का भरू?';if(bub.h!==h){bub.h=h;bub.inner.firstChild.firstChild.firstChild.nodeValue=h}};
sfx(T(5),'pop_ui',.3);
// bill, scissors, the cut strip
const bill=PR(BILL(false),T(15)-.1,T(30)-.05,270,700,360,{sfx:'paper_rustle',sfxv:.5});
SWAPS(bill,[[0,`<div style="display:flex;justify-content:center">${BILL(false)}</div>`],[T(22),`<div style="display:flex;justify-content:center">${BILL(true)}</div>`]]);
PR(SCISSORS(130),T(19),T(22)+.35,600,688,130,{z:33,moves:[{t:T(21)-.1,dur:.45,x:470}]});sfx(T(22),'click',.5);
PR(STRIP(),T(22),T(30)-.05,270,688,340,{z:31,enter:'fade',din:.05,sfx:null,moves:[{t:T(22)+.12,dur:.8,y:1760,x:300,ease:'out'}]});
// month chips
PR(CHIP('महिना 1',C.teal),T(23),T(35)-.05,680,620,220);PR(CHIP('महिना 2',C.teal),T(25),T(35)-.05,680,730,220);PR(CHIP('महिना 3',C.teal),T(28),T(35)-.05,680,840,220);
// coins to the office
const COINS=(t0,n,x0,y0,x1,y1)=>{for(let i=0;i<n;i++){const s=t0+i*.14;P({t0:s,t1:s+.95,x:x0,y:y0,w:54,z:36,din:.2,dout:.2,html:COIN(54),moves:[{t:s+.1,dur:.7,x:x1+i*16,y:y1,ease:'inout'}]})}sfx(t0+.1,'coins',.45)};
COINS(T(31),4,410,1370,690,1452);
// "?" tile
PR(QTILE(),T(35)+.1,T(41)-.05,540,700,190,{z:35,sfx:null});sfx(T(36),'chime_magic',.45);
// rejected options
PR(TAG('भांडण',C.red,'#fff',46),T(42)-.1,T(56)-.05,330,700,300,{moves:[{t:T(45)-.15,dur:.5,x:210,y:545,s:.62}]});
PR(XMARK(110),T(44),T(56)-.05,560,700,110,{z:31,moves:[{t:T(45)-.15,dur:.5,x:345,y:545,s:.55}]});
PR(PAPER('GB ठराव',C.purple,`<div style="${FONT(800,34)};color:${C.navy};white-space:nowrap">तळमजला: lift सूट</div>`+LINES(2),360),T(45),T(56)-.05,380,770,360,{sfx:'paper_rustle',sfxv:.5});
PR(XMARK(110),T(53),T(56)-.05,640,770,110,{z:32});
// the rule book
PR(BOOK(true),T(57)-.1,T(61)-.05,640,1080,300,{z:30,sfx:'paper_rustle',sfxv:.5});sfx(T(58),'chime_rise',.25);
PR(BOOK(false),T(61),T(90)-.05,740,G1-140,200,{z:13,enter:'fade',din:.2,sfx:null});
// point 1: what is in lift costs, equal stacks, use / don't use
PR(CHIP('दुरुस्ती',C.blue),T(71),T(77)-.05,260,580,240);PR(CHIP('मेंटेनन्स',C.blue),T(72),T(77)-.05,260,690,240);PR(CHIP('चालवण्याचा खर्च',C.blue),T(75),T(77)-.05,300,800,320);
[3,2,1].forEach((f,i)=>PR(STACK(3,64),T(80)+i*.15,T(90)-.05,420,FL[f][1]-28,64,{z:25,enter:'down',sfxv:.25}));
PR(STACK(3,64),T(80)+.45,T(90)-.05,440,G1-26,64,{z:16,enter:'down',sfxv:.25});sfx(T(83),'coins',.35);
PR(TAG('सगळ्या flats ना समान',C.green),T(83),T(86)-.05,470,1760,560);
PR(EQUSE(),T(87),T(90)-.05,250,690,330);
// point 2: new lift, equal quarters; D wing without a lift
PR(PRICE4(),T(94),T(99)-.05,250,720,360);
P({t0:T(99)-.3,t1:T(113)-.2,x:1200,y:G1-243,w:260,z:4,enter:'fade',din:.01,html:DWING()});
HU({t0:T(103),t1:T(113)-.1,x:400,y:1760,w:600,z:40,sfx:'pop_ui',sfxv:.4,html:`<div style="text-align:center">${TAG('D विंग: lift नाही = खर्च नाही','#fff',C.navy,34)}</div>`});
HU({t0:T(110),t1:T(113)-.1,x:790,y:1760,w:80,z:40,sfx:'pop_ui',sfxv:.4,html:TICK(80)});
// point 3: the cut strip comes back = थकबाकी; 3 months; defaulter tag
PR(STRIP(),T(115),T(130)-.05,300,1760,340,{z:31,moves:[{t:T(117),dur:.8,y:590,x:300}]});
PR(TAG('= थकबाकी',C.red),T(120)-.1,T(130)-.05,300,690,260);
PR(CARD3(),T(123),T(130)-.05,660,720,330);
PR(TAG('थकबाकीदार',C.red,'#fff',34),T(128),T(130)+.3,290,1095,260,{z:35});
// payoff
COINS(T(134),4,600,1370,700,1452);
PART({type:'confetti',t0:T(135),t1:T(135)+.35,n:70,x:540,y:900,spread:760,burst:1,life:2.4,colors:[C.orange,C.red,C.green,C.blue,'#fff']});sfx(T(135),'chime_magic',.5);
PR(TAG('पूर्ण bill भरलं ✓',C.green),T(133),T(136)-.05,420,1760,400);
// member's side
PR(TAG('पैसे थांबवू नका',C.red,'#fff',44),T(142),T(145)-.05,300,700,420);
PR(PAPER('हिशोब मागणी',C.teal,`<div style="${FONT(800,28)};color:${C.navy}">(लेखी)</div>`+LINES(3),290),T(146),T(154)-.05,230,720,290,{sfx:'paper_rustle',sfxv:.5});
PR(GBICON(),T(150),T(154)-.05,620,720,330);
// moral: floors glow bottom → top with the car
[0,1,2,3].forEach((f,i)=>{const [a,b]=FL[f];P({t0:T(154)+i*.8,t1:END+1,x:540,y:(a+b)/2,w:904,z:2,enter:'fade',din:.5,html:`<div style="height:${b-a}px;background:#FFD98A;opacity:.45"></div>`})});
PR(TAG('पूर्ण building ची सोय',C.green),T(156),T(164)-.05,430,1760,480);
// CTA: two choices, neighbours raise hands
const cb=HU({t0:T(167)-.1,t1:VOEND+.2,x:470,y:1770,w:760,z:40,enter:'up',din:.4,sfx:'pop_ui',sfxv:.45,html:CMTBOX(760)});
cb.draw=t=>{const o=cb.el.querySelectorAll('div[style*="flex:1"]');[[T(170),0],[T(173),1]].forEach(([tt,k])=>{const p=clamp((t-tt)/.3);o[k].style.transform=`scale(${t<tt?1:1+Math.sin(p*Math.PI)*.12})`})};
sfx(T(170),'pop_ui',.35);sfx(T(173),'pop_ui',.35);
[[300,3],[660,3],[660,2],[300,1]].forEach(([x,f],i)=>P({t0:T(173)+i*.12,t1:VOEND+.2,x:x+60,y:FL[f][0]+70,w:120,z:5,html:`<svg viewBox="0 0 120 100" width="120" style="overflow:visible">${WIN(0,0,true,'up')}</svg>`}));

// ---------- camera: calm push-ins + one pan for the D wing ----------
const CK=[[0,1,540,960,0],[.3,1,540,960,0],[.9,1.12,290,1300,0],[T(12)-.2,1.12,290,1300,0],[T(12)+.5,1,540,960,0],
 [T(56)-.1,1,540,960,0],[T(56)+.6,1.12,735,1300,0],[T(61)-.2,1.12,735,1300,0],[T(61)+.4,1,540,960,0],
 [T(99)-.1,1,540,960,0],[T(99)+.7,1,540,960,-470],[T(113)-.35,1,540,960,-470],[T(113)+.3,1,540,960,0],
 [T(121)-.1,1,540,960,0],[T(121)+.6,1.08,290,1300,0],[T(130)-.2,1.08,290,1300,0],[T(130)+.4,1,540,960,0],[END,1,540,960,0]];
HOOKS.push(t=>{let a=CK[0],b=CK[CK.length-1];for(let i=1;i<CK.length;i++){if(t<=CK[i][0]){a=CK[i-1];b=CK[i];break}}
  const p=b[0]>a[0]?E.inout(clamp((t-a[0])/(b[0]-a[0]))):1;const s=lerp(a[1],b[1],p),fx=lerp(a[2],b[2],p),fy=lerp(a[3],b[3],p),dx=lerp(a[4],b[4],p);
  const cam=document.getElementById('cam');cam.style.transformOrigin=`${fx}px ${fy}px`;cam.style.transform=`translateX(${dx}px) scale(${s})`;});

// ---------- end card ----------
const E0=VOEND;
HU({t0:E0,t1:END+1,x:540,y:960,w:1080,z:80,enter:'fade',din:.25,html:`<div style="width:1080px;height:1920px;background:${C.plum};position:relative"><div style="position:absolute;left:210px;top:920px;width:660px;height:660px;border-radius:50%;background:#493475"></div><div style="position:absolute;left:290px;top:1000px;width:500px;height:500px;border-radius:50%;background:#55407F"></div></div>`});
HU({t0:E0+.15,t1:END+1,x:540,y:330,w:900,z:82,enter:'up',din:.4,html:`<div style="text-align:center;color:#fff;${FONT(800,58)}">अशा माहितीसाठी</div>`});
HU({t0:E0+.35,t1:END+1,x:540,y:540,w:500,z:82,sfx:'pop_ui',sfxv:.5,html:`<div style="background:${C.ivory};border-radius:30px;padding:34px 44px;box-shadow:0 24px 50px rgba(0,0,0,.3)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
const PIL=(txt,col,x,t0)=>HU({t0,t1:END+1,x,y:790,w:240,z:83,sfx:'pop_ui',sfxv:.5,html:`<div style="text-align:center"><span class="pt" style="display:inline-block;background:${col};border:3.5px solid #fff;border-radius:999px;padding:10px 24px 5px;color:#fff;${FONT(800,34)};white-space:nowrap">${txt}</span></div>`});
const fol=PIL('Follow करा',C.red,290,E0+.9);PIL('Save करा',C.green,535,E0+1.3);PIL('Share करा','#2D6CD8',780,E0+1.7);
const tClick=E0+2.6;fol.fn=t=>({s:t>tClick-.05&&t<tClick+.15?.92:1,ry:t>tClick&&t<tClick+.3?Math.sin((t-tClick)/.3*Math.PI)*70:0});
fol.draw=t=>{const f=t>=tClick+.15;if(fol.f===f)return;fol.f=f;const s=fol.el.querySelector('.pt');s.innerHTML=f?'Following ✓':'Follow करा';s.style.background=f?'#efefef':C.red;s.style.color=f?OL:'#fff'};
HU({t0:tClick-.45,t1:END+1,x:350,y:860,w:80,z:85,html:CURSOR,enter:'up',din:.3,fn:t=>({s:t>tClick-.05&&t<tClick+.15?.85:1})});sfx(tClick,'click',.8);
HU({t0:E0+.5,t1:END+1,x:420,y:1250,w:260,z:83,enter:'up',din:.45,html:KAKU('h','up')});
HU({t0:E0+.6,t1:END+1,x:665,y:1262,w:240,z:83,enter:'up',din:.45,html:RANE('h','clap')});
HU({t0:E0+1,t1:END+1,x:480,y:1650,w:760,z:83,enter:'fade',din:.4,html:`<div style="text-align:center;color:rgba(255,255,255,.72);${FONT(600,26)};line-height:1.35">उदाहरण कथा · माहितीसाठी, कायदेशीर सल्ला नाही<br>MCS Rules 2026, Rule 106C-12 · उपविधी 66(a)(iv) · कलम 154B-1(11)</div>`});
}
