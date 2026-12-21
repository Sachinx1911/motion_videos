const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// reel_society_accounts: kaka story format, "Monsoon afternoon" set (look.md, storyboard out/storyboard.html). Art lives in art.js.
const LOGO='a/logo_gold.png';
const T=i=>WT[i];
const HUDP=()=>document.getElementById('hud');
function P(o){return A(Object.assign({float:0,enter:'pop',din:.35,exit:'fade',dout:.3,z:20},o))}
function HU(o){return P(Object.assign({parent:HUDP(),z:60},o))}
function SWAPS(o,list){o.draw=(t)=>{let h=list[0][1];for(const [tt,hh] of list)if(t>=tt)h=hh;if(h!==o.lastHtml){o.inner.innerHTML=h;o.lastHtml=h}}}
// centre y of a 220x340 character of width w whose feet stand at y=feet
const CY=(w,feet)=>feet-w*338/220+w*340/440;
const FX=h=>`<div style="display:flex;justify-content:center">${h}</div>`;

function buildScenes(){
const VOEND=75.13, END=81.3; window.END=END;
const K=i=>T(i)-.12;   // prop entrance = spoken word minus 0.12 s

// ---------- set ----------
P({t0:0,t1:END+1,x:540,y:960,w:1080,z:1,enter:'fade',din:.01,html:`<div style="position:relative;width:1080px;height:1920px">${SET_SVG()}</div>`});
P({t0:0,t1:END+1,x:215,y:G0+60,w:300,z:9,enter:'fade',din:.01,html:FX(ROOMPILL('सोसायटी ऑफिस',C.dgreen))});
const clk=P({t0:0,t1:END+1,x:650,y:G0+130,w:110,z:9,enter:'fade',din:.01,html:CLOCK(false)});
SWAPS(clk,[[0,CLOCK(false)],[K(68),CLOCK(true)],[T(75)-.1,CLOCK(false)]]);
const cal=P({t0:0,t1:END+1,x:770,y:G0+125,w:120,z:9,enter:'fade',din:.01,html:CALENDAR('1')});
SWAPS(cal,[[0,CALENDAR('1')],[T(19)+.9,CALENDAR('8')]]);
// steel cupboard (body at x 90, top G1-470) + padlock overlay
const CUPH=(st,g)=>`<div style="position:relative;width:360px;height:540px">${CUPBOARD(st,g).replace('margin:-40px 0 0 -60px','')}</div>`;
const cup=P({t0:0,t1:END+1,x:210,y:G1-240,w:360,z:10,enter:'fade',din:.01,html:CUPH('shut')});
SWAPS(cup,[[0,CUPH('shut')],[T(21),CUPH('open')],[T(31)-.25,CUPH('shut')],[T(123)-.05,CUPH('open',true)],[T(125)+.6,CUPH('open')]]);
P({t0:K(16),t1:T(21),x:210,y:G1-234,w:100,z:11,enter:'down',din:.3,html:PADLOCK(100)});sfx(T(16)+.1,'click',.55);sfx(T(21),'click',.35);
const lock2=P({t0:T(31)-.25,t1:T(125)+1.2,x:210,y:G1-234,w:100,z:11,enter:'fade',din:.25,html:PADLOCK(100),moves:[{t:T(123)-.15,dur:.45,y:G1-40,s:.7,ease:'inout'}]});
sfx(T(123)-.1,'click',.55);

// ---------- characters ----------
const GW=290,MW=265;
const gk=P({t0:0,t1:END+1,x:790,y:CY(GW,G1),w:GW,z:14,enter:'fade',din:.01,html:GOKHALE('n','folder'),fn:t=>({s:1+Math.sin(t*2.1)*.005})});
SWAPS(gk,[[0,GOKHALE('n','folder')],[T(13),GOKHALE('sad','folder')],[T(19),GOKHALE('n','folder')],[T(23)+.55,GOKHALE('h','files')],[T(31)-.25,GOKHALE('n','folder')],
 [K(39),GOKHALE('s','paper')],[T(45),GOKHALE('s','folder')],[T(72),GOKHALE('h','folder')],[T(75),GOKHALE('s','paper')],[T(88),GOKHALE('s','down')],[T(96),GOKHALE('n','down')],
 [T(100),GOKHALE('s','paper')],[T(103),GOKHALE('n','down')],[T(119),GOKHALE('s','down')],[T(123),GOKHALE('h','folder')],[T(125)+.6,GOKHALE('n','down')],[T(136),GOKHALE('s','down')],
 [T(147),GOKHALE('n','down')],[T(152),GOKHALE('h','down')],[T(160),GOKHALE('h','up')]]);
const mr=P({t0:0,t1:END+1,x:555,y:CY(MW,G1-30),w:MW,z:11,enter:'fade',din:.01,html:MORE('d','stop'),fn:t=>({s:1+Math.sin(t*1.8+1)*.005})});
SWAPS(mr,[[0,MORE('d','stop')],[T(6),MORE('d','down')],[K(15),MORE('d','keys')],[T(18),MORE('n','down')],[T(20),MORE('n','files')],[T(23),MORE('n','down')],
 [T(96),MORE('d','stop')],[T(100),MORE('n','down')],[T(103),MORE('e','down')],[T(119),MORE('e','read')],[T(123),MORE('h','keys')],[T(125)+.6,MORE('n','down')],[T(152),MORE('h','down')]]);
P({t0:0,t1:END+1,x:540,y:960,w:1080,z:12,enter:'fade',din:.01,html:`<div style="position:relative;width:1080px;height:1920px">${DESK()}</div>`});

// ---------- caption card (outside the camera) ----------
const CAPS=[
 [0,5,'हिशोब बघायचाय? तुम्हाला काय r:अधिकार आहे?'],
 [6,13,'सेक्रेटरी b:मोरे b:साहेबांनी, निवृत्त / b:गोखले b:काकांना असं सुनावलं,'],
 [14,17,'आणि कपाटाला r:कुलूप लावलं.'],
 [18,26,'पण g:आठवडाभरात, साहेबांनी स्वतःहून / सगळ्या g:फाइल्स काकांच्या हातात दिल्या.'],
 [27,30,'काकांनी असं b:काय b:केलं?'],
 [31,35,'b:Group वर r:भांडण केलं? नाही.'],
 [36,38,'r:मेंटेनन्स थांबवला? नाही.'],
 [39,44,'काकांनी फक्त, एक g:लेखी g:अर्ज दिला.'],
 [45,53,'पहिला@45 मुद्दा:@46 b:कलम@49 b:154B-8@50',{title:1}],
 [54,60,'ऑडिट झालेली b:balance b:sheet, / b:नफा b:तोटा पत्रक,'],
 [61,65,'मीटिंगची b:इतिवृत्तं, आणि / सभासदांचं b:रजिस्टर.'],
 [66,69,'हे सगळं, ऑफिसच्या b:वेळेत,'],
 [70,74,'कोणताही सभासद g:मोफत बघू शकतो.'],
 [75,78,'दुसरा@75 मुद्दा:@76 g:प्रत@77 हवी?@78',{title:1}],
 [79,87,'g:लेखी g:अर्ज करा, आणि सहकार / आयुक्तांनी ठरवलेली b:फी भरा.'],
 [88,95,'फी भरल्यापासून g:पंचेचाळीस g:दिवसांत, / प्रत देणं b:बंधनकारक आहे.'],
 [96,99,'तिसरा मुद्दा: तरीही r:नकार?',{title:1}],
 [100,102,'b:उपनिबंधकांकडे r:तक्रार करा.'],
 [103,110,'चौकशीत जबाबदार ठरलेला b:committee b:सदस्य, / समितीतून r:बाहेर जातो,'],
 [111,118,'आणि r:पाच r:वर्षं पुन्हा / निवडून येऊ शकत नाही.'],
 [119,124,'अर्जातलं b:कलम वाचताच, / साहेबांनी g:कपाट g:उघडलं.'],
 [125,128,'पण एक लक्षात ठेवा.'],
 [129,135,'दुसऱ्या सभासदांचे r:खाजगी व्यवहार / बघण्याचा r:हक्क r:नाही.'],
 [136,142,'g:तुमचे g:स्वतःचे व्यवहार, आणि / वरची कागदपत्रं, एवढंच.'],
 [143,151,'b:Committee साठी एक सल्ला. / हिशोब लपवला की r:संशय वाढतो,'],
 [152,154,'दाखवला की g:विश्वास.'],
 [155,165,'तुमच्या सोसायटीत g:हिशोब मिळतो का? / Comment मध्ये लिहा, g:हो की r:नाही?'],
 [166,173,'आणि हा video तुमच्या / b:society b:group ला पाठवा.'],
];
const COL={r:[C.red,'#F3A9B2'],b:[C.blue,'#A9C3EE'],g:[C.green,'#A7DDBC']};
const inBadge=t=>t>=T(45)-.05&&t<T(119)-.05;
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
BDG(1,T(45)-.05,T(75)-.05);BDG(2,T(75)-.05,T(96)-.05);BDG(3,T(96)-.05,T(119)-.05);
const REF=(txt,t0,t1)=>HU({t0,t1,x:540,y:352,w:900,z:61,sfx:'pop_ui',sfxv:.35,html:`<div style="text-align:center">${REFPILL(txt)}</div>`});
REF('कलम 154B-8(1) · MCS Act',K(49),T(75)-.05);REF('कलम 154B-8(2) · MCS Act',K(77),T(96)-.05);REF('कलम 154B-23 · MCS Act',K(100),T(119)-.05);
HU({t0:.3,t1:T(18)-.05,x:190,y:352,w:320,z:61,html:`<span style="display:inline-block;background:#FFF3DC;border:3px solid ${C.orange};border-radius:999px;padding:6px 22px 3px;${FONT(800,28)};color:${OL}">उदाहरण कथा</span>`});

// ---------- props on the set (word time minus 0.12 s, stay for the phrase) ----------
const PR=(html,t0,t1,x,y,w,o={})=>P(Object.assign({t0,t1,x,y,w,z:30,sfx:'pop_ui',sfxv:.4,html:FX(html)},o));
sfx(.05,'water_drop',.18);
// hook bubble: second line comes on तुम्हाला
const B1=FX(BUBBLE('हिशोब बघायचाय?',600,190)),B2=FX(BUBBLE('हिशोब बघायचाय?<br>तुम्हाला काय अधिकार आहे?',600,190));
const bub=PR('',.12,T(6)-.05,520,900,600,{z:34,sfxv:.45});SWAPS(bub,[[0,B1],[K(2),B2]]);
// name tags
PR(NAMETAG('मोरे साहेब','सेक्रेटरी',C.maroon),K(7),T(14)-.05,380,730,300);
PR(NAMETAG('गोखले काका','निवृत्त सभासद',C.blue),K(10),T(14)-.05,700,730,320);
// a week: big calendar flips 1 → 8
const bc=PR('',K(19),T(22)-.1,470,690,210,{z:30});
SWAPS(bc,[1,2,3,4,5,6,7,8].map((d,i)=>[T(19)+i*.11,FX(`<div style="transform:scale(1.7);transform-origin:50% 50%;margin:60px 0">${CALENDAR(String(d))}</div>`)]));
PR(CHIP('7 दिवस',C.green),T(19)+.6,T(22)-.1,700,700,200);
// files hop from the cupboard into काका's hands
P({t0:K(23),t1:T(23)+.6,x:210,y:G1-330,w:100,z:36,din:.2,dout:.1,html:`<svg viewBox="70 146 80 70" width="100">${FSTACK(110,184)}</svg>`,moves:[{t:K(23)+.1,dur:.55,x:790,y:G1-250,ease:'inout'}]});
sfx(T(23),'paper_rustle',.45);
// "?" tile
PR(QTILE(),K(29),T(31)-.2,540,690,190,{z:35,sfx:null});sfx(T(29),'chime_magic',.45);
// rejected: group fight, stopping maintenance
PR(PHONE(),K(31),T(39)-.1,380,680,250,{sfx:'typing',sfxv:.22,moves:[{t:T(36)-.45,dur:.45,x:170,y:560,s:.45}]});
PR(XMARK(110),K(35),T(39)-.1,620,680,110,{z:31,moves:[{t:T(36)-.45,dur:.45,x:250,y:520,s:.45}]});
PR(BILL(),K(36),T(39)-.1,460,700,300,{sfx:'paper_rustle',sfxv:.45});
PR(XMARK(110),K(38),T(39)-.1,700,700,110,{z:31});
// the written application
PR(ARJ(false,380),K(42),T(45)-.1,540,700,380,{sfx:'paper_rustle',sfxv:.5});
// point 1: the four papers, office time, free
const bd=PR('',K(54),T(75)-.1,540,690,900,{z:30,sfx:null});
SWAPS(bd,[[0,FX(BOARD(0))],[K(56),FX(BOARD(1))],[K(58),FX(BOARD(2))],[K(62),FX(BOARD(3))],[K(65),FX(BOARD(4))],[K(72),FX(BOARD(4,true))]]);
[54,56,58,62,65].forEach(i=>sfx(K(i)+.05,'pop_ui',.35));sfx(K(72)+.05,'click',.5);
PR(CHIP('ऑफिस वेळ',C.blue),K(68),T(75)-.1,650,G0+240,220);
// point 2: application + fee receipt (no amount), 45-day ring, binding
PR(ARJ(false,340),K(79),T(93)-.1,320,690,340,{sfx:'paper_rustle',sfxv:.45,moves:[{t:T(89)-.35,dur:.45,x:200,y:620,s:.55}]});
PR(RECEIPT(),K(86),T(93)-.1,720,690,280,{moves:[{t:T(89)-.35,dur:.45,x:880,y:620,s:.55}]});
const ring=PR('',K(90),T(96)-.1,540,690,240,{z:31,moves:[{t:T(93)-.35,dur:.4,y:660}]});
ring.draw=t=>{const f=Math.round(clamp((t-T(90))/(T(93)-T(90)))*40)/40;if(ring.f!==f){ring.f=f;ring.inner.innerHTML=FX(RING45(f))}};
PR(TAG('बंधनकारक',C.navy),K(94),T(96)-.1,540,830,300,{z:32});
// point 3: refused → registrar complaint → out of the committee, 5 years
PR(ARJ(false,340),K(98),T(100)-.1,480,690,340,{sfx:'paper_rustle',sfxv:.4});
PR(XMARK(120),K(99),T(100)-.1,680,700,120,{z:31});
PR(REGOFFICE(),K(100),T(103)-.1,320,680,330);
PR(ENVELOPE(),K(101),T(103)-.1,700,690,200,{z:31,moves:[{t:T(102)+.05,dur:.55,x:340,y:700,s:.4}]});
PR(CHAIR('सदस्य'),K(106),T(119)-.1,250,690,170);PR(CHAIR('सदस्य'),K(106)+.12,T(119)-.1,450,690,170);
const ch=PR(CHAIR('समिती सदस्य'),K(106)+.24,T(119)-.1,650,690,200,{z:31,moves:[{t:K(109),dur:.6,x:760,y:700}]});
SWAPS(ch,[[0,FX(CHAIR('समिती सदस्य'))],[K(109)+.3,FX(CHAIR('समिती सदस्य',true))]]);
PR(TAG('5 वर्षं पुन्हा नाही',C.red),K(112),T(119)-.1,560,860,440,{z:32});
// payoff: he reads the section in the application, the cupboard opens
const arj=PR(ARJ(false,380),K(119),T(123)-.1,540,860,380,{z:33,sfx:'paper_rustle',sfxv:.5});
SWAPS(arj,[[0,FX(ARJ(false,380))],[K(120),FX(ARJ(true,380))]]);
sfx(T(123)+.1,'chime_magic',.5);
// the limit: other members' private pages
const lg=PR('',K(129),T(143)-.1,540,690,740,{z:30});
SWAPS(lg,[[0,FX(LEDGER(false))],[K(136),FX(LEDGER(true))]]);
PR(TAG('हक्क नाही',C.red,'#fff',34),K(134),T(143)-.1,250,545,220,{z:32});
PR(`<div style="display:flex;gap:10px">${FILES4.map(([t,c])=>FILECARD(t,c,.6)).join('')}</div>`,K(141),T(143)-.1,540,900,500,{z:31});
// moral: hidden → doubt, shown → trust
const sp=PR('',K(147),K(157)+.1,540,760,830,{z:30});
SWAPS(sp,[[0,FX(SPLIT(1))],[K(152),FX(SPLIT(2))]]);sfx(K(152)+.05,'pop_ui',.4);
// CTA: हो / नाही
const cb=PR(CMTBOX(900),K(157),VOEND+.2,540,680,900,{z:40,enter:'up',din:.4,sfxv:.45});
cb.draw=t=>{const o=cb.el.querySelectorAll('.opt');if(o.length<2)return;[[T(163),0],[T(165),1]].forEach(([tt,k])=>{const p=clamp((t-tt)/.3);o[k].style.transform=`scale(${t<tt?1:1+Math.sin(p*Math.PI)*.12})`})};
sfx(T(163),'pop_ui',.35);sfx(T(165),'pop_ui',.35);
PR(CHIP('पाठवा ↗',C.blue),K(173),VOEND+.2,540,890,220,{z:41});

// ---------- camera: calm push-ins (hook desk, padlock, reading the अर्ज) ----------
const CK=[[0,1,540,960],[.3,1,540,960],[.9,1.12,600,1250],[T(6)-.2,1.12,600,1250],[T(6)+.4,1,540,960],
 [T(15)-.2,1,540,960],[T(15)+.4,1.15,260,1200],[T(18)-.2,1.15,260,1200],[T(18)+.4,1,540,960],
 [T(119)-.35,1,540,960],[T(119)+.3,1.18,555,1250],[T(123)-.25,1.18,555,1250],[T(123)+.45,1,540,960],[END,1,540,960]];
HOOKS.push(t=>{let a=CK[0],b=CK[CK.length-1];for(let i=1;i<CK.length;i++){if(t<=CK[i][0]){a=CK[i-1];b=CK[i];break}}
  const p=b[0]>a[0]?E.inout(clamp((t-a[0])/(b[0]-a[0]))):1;const s=lerp(a[1],b[1],p),fx=lerp(a[2],b[2],p),fy=lerp(a[3],b[3],p);
  const cam=document.getElementById('cam');cam.style.transformOrigin=`${fx}px ${fy}px`;cam.style.transform=`scale(${s})`;});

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
HU({t0:E0+.5,t1:END+1,x:420,y:1250,w:260,z:83,enter:'up',din:.45,html:GOKHALE('h','up')});
HU({t0:E0+.6,t1:END+1,x:665,y:1262,w:240,z:83,enter:'up',din:.45,html:MORE('h','down')});
HU({t0:E0+1,t1:END+1,x:480,y:1650,w:760,z:83,enter:'fade',din:.4,html:`<div style="text-align:center;color:rgba(255,255,255,.72);${FONT(600,26)};line-height:1.35">उदाहरण कथा · माहितीसाठी, कायदेशीर सल्ला नाही<br>MCS Act कलम 154B-8 · 154B-23 · 146(p-2) / 147(p-2)</div>`});
}