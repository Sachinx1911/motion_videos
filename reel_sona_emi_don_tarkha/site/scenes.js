const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - सोनं आणि EMI: दोन तारखा (4 Dec RBI, 9 Dec US Fed). DOCUMENTARY look: a new paper colour = a new idea, line drawings,
// one number per beat. Every item lands on its spoken word (L = cue - 0.12). Voice 60.07 s.
function buildScenes(){
const END=60.7;window.END=END;BOKEH_ON=()=>0;
const L=t=>t-.12;
const S=[0,6.0,11.7,16.6,20.8,24.3,33.1,36.9,40.6,49.7,56.6,END];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.035*p})`});
for(let i=1;i<S.length-1;i++)sfx(S[i]-.08,'swoosh',.3);
const CHIP=(t0,t1,txt,y=1500)=>DA({t0,t1,x:540,y,w:940,z:30,cls:'chipw noshadow',enter:'fade',din:.3,html:`<div style="font:600 24px/1.4 P;letter-spacing:.02em;color:${docInk(t0)===DOC.ink?'#7d776b':'#9aa3b8'}">${txt}</div>`});
DOCLOGO(S[10]);
DA({t0:0,t1:S[10],x:850,y:300,w:300,z:600,cls:'chipw noshadow',din:.01,html:`<div class="c" style="text-align:right;font:600 21px/1 P;letter-spacing:.03em">आर्थिक सल्ला नाही</div>`,draw:(t,lt,oo)=>{oo.el.querySelector('.c').style.color=docInk(t)===DOC.ink?'#8C867A':'#8f98ad'}});

// ============ 0 · HOOK (navy): what Maharashtra searched ============
PAPER(-.2,S[1],DOC.navy);
DA({t0:0,t1:S[1],x:540,y:470,w:1000,cls:'chipw noshadow',z:30,din:.01,html:`<div style="display:inline-block;font:800 62px/1.2 P;color:#fff;padding-bottom:14px;border-bottom:6px solid ${DOC.red}">महाराष्ट्राने काय शोधलं?</div>`});
// two search bars: home loan (tiny) vs gold price (40x)
DA({t0:L(1.4),t1:S[1],x:540,y:760,w:860,z:26,enter:'up',din:.3,sfx:'pop',sfxv:.4,html:`<div style="font:700 40px/1 P;color:#cfd6e6;text-align:left;margin-bottom:14px">होम लोन</div><div style="height:46px;border:3px solid #cfd6e6;border-radius:8px;position:relative"><i style="position:absolute;left:0;top:0;bottom:0;width:2.3%;background:#cfd6e6"></i></div>`});
DA({t0:L(3.1),t1:S[1],x:540,y:1010,w:1000,cls:'chipw noshadow',z:32,enter:'zoom',din:.28,sfx:'impact',sfxv:.55,html:`<div style="font:800 230px/1 P;color:${DOC.gold};letter-spacing:-.02em">40<span style="font-size:150px">×</span></div>`});punch(L(3.1),.06);
DA({t0:L(4.9),t1:S[1],x:540,y:1290,w:860,z:26,enter:'up',din:.3,sfx:'riser',sfxv:.3,html:`<div style="font:800 46px/1 P;color:${DOC.gold};text-align:left;margin-bottom:14px">सोन्याचा भाव</div><div style="height:46px;border:3px solid ${DOC.gold};border-radius:8px;position:relative;overflow:hidden"><i class="f" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${DOC.gold}"></i></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.f').style.width=(100*E.out(clamp((lt-.1)/.8)))+'%'}});
CHIP(L(1.4),S[1],'Google Trends · Maharashtra · 22–28 Nov 2026',1480);

// ============ 1 · gold + EMI -> 2 dates (ivory) ============
PAPER(S[1],S[2],DOC.ivory);
ICON(L(6.6),L(10.0),330,760,330,'goldbar',{label:'24K',ly:122,ls:26});sfx(L(6.6),'pen',.45);SUB(L(6.6)+.3,L(10.0),990,'तुमचं सोनं',{x:330,w:420,fs:40});
ICON(L(7.7),L(10.0),750,760,300,'receipt',{label:'₹',ly:136,ls:64});sfx(L(7.7),'pen',.45);SUB(L(7.7)+.3,L(10.0),990,'तुमचा EMI',{x:750,w:420,fs:40});
BIGNUM(L(10.3),S[2],760,'2',{sans:true,fs:420,col:DOC.red,enter:'zoom',din:.28});sfx(L(10.3),'impact',.55);punch(L(10.3),.06);
LABEL(L(10.7),S[2],1090,'तारखांवर ठरणार',{fs:56});

// ============ 2 · date 1: 4 Dec, RBI (tan) ============
PAPER(S[2],S[3],DOC.tan);
LABEL(L(11.7),S[3],500,'पहिली तारीख');
CAL(L(12.3),S[3],540,810,'DEC','4',{w:340});sfx(L(12.3),'pop',.5);punch(L(12.3),.05);
SUB(L(13.2),S[3],1090,'सकाळी 10:00',{fs:50});sfx(L(13.2),'click',.45);
ICON(L(14.4),S[3],290,1320,230,'bank',{dur:.4});
DA({t0:L(14.4)+.15,t1:S[3],x:720,y:1300,w:520,z:30,cls:'noshadow',enter:'up',din:.3,html:`<div style="font:800 86px/1 P;color:${DOC.ink};text-align:left">RBI</div><div style="font:600 36px/1.3 P;color:${DOC.ink};text-align:left;margin-top:8px">व्याजदराचा निर्णय</div>`});

// ============ 3 · why: inflation crossed 6% (navy) ============
PAPER(S[3],S[4],DOC.navy);
LABEL(L(16.6),S[4],500,'महागाई · ऑक्टोबर',{col:'#fff',ul:DOC.red});
THERMO(L(16.9),S[4],540,1010,{from:5.54,to:6.09,max:7,limit:6,limitTxt:'मर्यादा 6%',dur:1.5,h:520});sfx(L(17.3),'riser',.35);sfx(L(18.7),'impact',.5);punch(L(18.7),.05);
ICON(L(19.2),S[4],270,1420,120,'up');SUB(L(19.2)+.1,S[4],1420,'दर वाढण्याचा अंदाज',{col:'#fff',fs:46,x:610,w:560});
CHIP(L(17.3),S[4],'CPI ऑक्टोबर 2026: 6.09% · स्रोत: MoSPI',1540);

// ============ 4 · if +0.25% (pale blue) ============
PAPER(S[4],S[5],DOC.blue);
LABEL(L(20.8),S[5],500,'REPO RATE',{col:'#2B2E6B'});
BIGNUM(L(20.8)+.25,S[5],720,'5.50%',{col:DOC.bl,sans:true,fs:180,cnt:{from:5.5,to:5.5,fmt:v=>v.toFixed(2)+'%'},
  draw:(t,lt,oo)=>{const v=lerp(5.5,5.75,E.out(clamp((t-L(21.6))/.7)));oo.el.querySelector('.n').textContent=v.toFixed(2)+'%'}});
TAG(L(21.6),S[5],700,940,'+0.25% ?',{col:DOC.red,fs:54});sfx(L(21.6),'ticks',.4);punch(L(21.6),.05);
ICON(L(22.9),S[5],540,1240,210,'receipt',{ink:'#2B2E6B',label:'₹',ly:136,ls:64});
SUB(L(22.9)+.2,S[5],1440,'तुमच्या खिशातून किती?',{col:'#2B2E6B',fs:50});sfx(L(22.9),'question',.4);
CHIP(L(20.8)+.3,S[5],'सध्या 5.50% · "वाढला तर" हा अंदाज आहे',1550);

// ============ 5 · EMI maths (ivory) ============
PAPER(S[5],S[6],DOC.ivory);
LABEL(L(24.3),L(29.9),500,'कर्जाचा हिशोब');
ICON(L(24.3),L(27.3),330,800,300,'house');sfx(L(24.3),'pen',.4);
TAG(L(24.3)+.35,L(27.3),720,720,'₹50 लाख',{col:DOC.bl,fs:60});
SUB(L(25.6),L(27.3),930,'20 वर्षं',{x:720,w:400,fs:54});sfx(L(25.6),'pop',.4);
// EMI slip with the number counting up
DA({t0:L(27.3),t1:L(29.9),x:540,y:860,w:640,z:26,enter:'rise',din:.4,sfx:'paper',sfxv:.45,rot:-2,html:`<div style="background:#fff;border:4px solid ${DOC.ink};padding:36px 30px 44px;text-align:center;box-shadow:10px 12px 0 rgba(0,0,0,.08)"><div style="font:700 34px/1 P;letter-spacing:.14em;color:${DOC.ink}">MONTHLY EMI</div><div class="n" style="font:800 124px/1.3 P;color:${DOC.ink}">₹43,391</div><div style="font:600 30px/1 P;color:#8C867A">दर महिन्याला</div></div>`,
  draw:(t,lt,oo)=>{const p=E.out(clamp((t-L(28.4))/.8)),e=oo.el.querySelector('.n');e.textContent='₹'+Math.round(lerp(43391,44186,p)).toLocaleString('en-IN');e.style.color=p>0?DOC.red:DOC.ink}});
sfx(L(28.4),'ticks',.45);
TAG(L(28.8),L(29.9),720,1190,'+₹794',{fs:66,enter:'pop',din:.25});punch(L(28.8),.06);sfx(L(28.8),'thud',.5);
LABEL(L(29.9),S[6],500,'20 वर्षांत');
DA({t0:L(29.9),t1:S[6],x:540,y:740,w:820,z:24,enter:'fade',din:.2,html:`<div style="display:flex;gap:9px;align-items:flex-end;height:150px">${Array.from({length:20},(_,i)=>`<i class="b" style="flex:1;height:100%;background:${DOC.red};opacity:.85;transform:scaleY(0);transform-origin:bottom"></i>`).join('')}</div><div style="border-top:4px solid ${DOC.ink};margin-top:0"></div><div style="display:flex;justify-content:space-between;font:600 26px/1.8 P;color:#8C867A"><span>वर्ष 1</span><span>वर्ष 20</span></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.b').forEach((b,i)=>{b.style.transform=`scaleY(${E.out(clamp((lt-.1-i*.045)/.25))})`})}});sfx(L(29.9)+.1,'ticks',.4);
BIGNUM(L(31.7),S[6],1080,'≈ ₹1.9 लाख',{sans:true,fs:150,enter:'zoom',din:.28});sfx(L(31.7),'impact',.6);punch(L(31.7),.07);
SUB(L(31.7)+.4,S[6],1250,'जास्त',{fs:56,col:DOC.red});
CHIP(L(27.3),S[6],'उदाहरण: ₹50 लाख · 20 वर्षं · 8.50% → 8.75%',1480);

// ============ 6 · but gold is not decided by RBI (navy) ============
PAPER(S[6],S[7],DOC.navy);
ICON(L(33.1),S[7],330,780,340,'goldbar',{label:'24K',ly:122,ls:26});sfx(L(33.1),'pen',.4);
ICON(L(34.3),S[7],760,790,280,'bank',{dur:.35});SUB(L(34.3)+.1,S[7],1000,'RBI',{x:760,w:300,col:'#fff',fs:50});
// red cross over the bank on "ठरवत नाही"
DA({t0:L(34.8),t1:S[7],x:760,y:790,w:320,z:40,enter:'fade',din:.05,sfx:'buzz',sfxv:.4,html:`<svg viewBox="0 0 200 200" width="320" height="320" style="overflow:visible"><path class="x" d="M30 30 L170 170 M170 30 L30 170" pathLength="1" stroke="${DOC.red}" stroke-width="14" stroke-linecap="round" fill="none" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.x').style.strokeDashoffset=1-E.out(clamp(lt/.35))}});shake(L(34.85),6);
LABEL(L(35.5),S[7],1260,'दुसरी तारीख',{col:DOC.gold,ul:DOC.gold,fs:66});sfx(L(35.5),'pop',.45);

// ============ 7 · date 2: 9 Dec, US Fed (tan) ============
PAPER(S[7],S[8],DOC.tan);
CAL(L(36.9),S[8],540,700,'DEC','9',{w:340});sfx(L(36.9),'pop',.5);punch(L(36.9),.05);
ICON(L(37.8),S[8],270,1210,230,'bank',{dur:.4});
DA({t0:L(37.8)+.15,t1:S[8],x:720,y:1190,w:560,z:30,cls:'noshadow',enter:'up',din:.3,html:`<div style="font:600 36px/1.3 P;color:${DOC.ink};text-align:left">अमेरिकेची मध्यवर्ती बँक</div><div class="f" style="font:800 96px/1.1 P;color:${DOC.ink};text-align:left;opacity:0">US FED</div>`,
  draw:(t,lt,oo)=>{const e=oo.el.querySelector('.f'),u=t-L(39.5);e.style.opacity=clamp(u/.15);e.style.transform=`scale(${1+.18*Math.exp(-Math.max(0,u)*7)})`;e.style.transformOrigin='0 50%'}});sfx(L(39.5),'thud',.45);
CHIP(L(39.9),S[8],'निर्णय: भारतीय वेळेनुसार 10 Dec, रात्री 12:30',1450);

// ============ 8 · the rule of thumb (ivory) ============
PAPER(S[8],S[9],DOC.ivory);
LABEL(L(40.7),S[9],480,'अमेरिकेतले व्याजदर');
DROW(L(40.7),S[9],740,'दर वाढले','सोन्यावर दबाव',false,{tr:L(42.8)});sfx(L(42.8),'thud',.45);punch(L(42.8),.04);
ICON(L(42.3),L(43.4),540,1080,230,'goldbar',{label:'24K',ly:122,ls:26,fn:(t)=>({dy:60*E.out(clamp((t-L(42.8))/.4))})});
DROW(L(43.4),S[9],980,'दर थांबले','सोन्याला आधार',true,{tr:L(45.1)});sfx(L(45.1),'ding',.45);punch(L(45.1),.04);
DA({t0:L(45.9),t1:S[9],x:540,y:1230,w:900,z:30,cls:'chipw noshadow',enter:'up',din:.3,sfx:'pop',sfxv:.4,html:`<span style="display:inline-block;font:700 44px/1 P;color:${DOC.red};border:4px solid ${DOC.red};border-radius:12px;padding:20px 30px 15px;transform:rotate(-2deg)">दर वेळी असंच होईल असं नाही</span>`});
SUB(L(47.6),S[9],1400,'पण दिशा साधारण हीच',{fs:46});

// ============ 9 · recap + question (tan) ============
PAPER(S[9],S[10],DOC.tan);
CAL(L(50.0),S[10],320,640,'DEC','4',{w:290});sfx(L(50.0),'pop',.45);
DA({t0:L(51.0),t1:S[10],x:320,y:900,w:380,z:30,cls:'chipw noshadow',enter:'up',din:.25,sfx:'click',sfxv:.4,html:`<div style="font:800 76px/1 P;color:${DOC.ink}">EMI</div>`});
CAL(L(51.6),S[10],760,640,'DEC','9',{w:290});sfx(L(51.6),'pop',.45);
DA({t0:L(52.4),t1:S[10],x:760,y:900,w:380,z:30,cls:'chipw noshadow',enter:'up',din:.25,sfx:'click',sfxv:.4,html:`<div style="font:800 76px/1.15 P;color:#9A7012">सोनं</div>`});
LABEL(L(52.8),S[10],1100,'तुम्ही कशावर लक्ष ठेवणार?',{fs:50});
COMMENT_BOX(L(55.6),S[10]-.05,L(55.8),56.4,'सोनं',{y:1330,typeDur:.35});

// ============ 10 · outro (navy) ============
PAPER(S[10],END+1,DOC.navy);
DA({t0:L(56.6),t1:END+1,x:540,y:520,w:960,cls:'chipw noshadow',z:30,enter:'up',din:.35,html:`<div style="font:700 54px/1.3 P;color:#fff">दोन्ही निर्णय<br><span style="color:${DOC.gold}">सोप्या भाषेत</span></div>`});
DA({t0:L(56.6)+.3,t1:END+1,x:540,y:900,w:520,z:30,enter:'up',din:.4,html:`<img src="a/logo_white.png" style="width:100%;display:block">`});
FOLLOW_FLIP(L(59.0),END+1,59.4,{y:1250,col:'#E6CF8F'});
DA({t0:57.4,t1:END+1,x:540,y:1450,w:900,cls:'chipw noshadow',z:30,enter:'fade',din:.4,html:`<div style="font:500 21px/1.55 P;color:#9aa3b8">* दरवाढ हा अंदाज आहे; निर्णय वेगळा येऊ शकतो · EMI उदाहरण: ₹50 लाख, 20 वर्षं, 8.50% → 8.75%<br>स्रोत: RBI, MoSPI, US Federal Reserve, Google Trends · आर्थिक सल्ला नाही</div>`});
}
