const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// SRS Dwell - सोनं आणि EMI: दोन तारखा (4 Dec RBI, 9 Dec US Fed). DOCUMENTARY look: a new paper colour = a new idea, line drawings,
// one number per beat. Every item lands on its spoken word (L = cue - 0.12). Voice 60.07 s.
function buildScenes(){
const END=60.7;window.END=END;BOKEH_ON=()=>0;
const L=t=>t-.12;
const S=[0,6.0,11.7,16.6,20.8,24.3,33.1,36.9,40.6,49.7,56.6,END];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.035*p})`});
for(let i=1;i<S.length-1;i++)sfx(S[i]-.12,'whoosh',.4);
const CHIP=(t0,t1,txt,y=1500)=>DA({t0,t1,x:540,y,w:940,z:30,cls:'chipw noshadow',enter:'fade',din:.3,html:`<div style="font:600 24px/1.4 P;letter-spacing:.02em;color:${docInk(t0)===DOC.ink?'#7d776b':'#9aa3b8'}">${txt}</div>`});
DOCLOGO(S[10]);
DA({t0:0,t1:S[10],x:850,y:300,w:300,z:600,cls:'chipw noshadow',din:.01,html:`<div class="c" style="text-align:right;font:600 21px/1 P;letter-spacing:.03em">आर्थिक सल्ला नाही</div>`,draw:(t,lt,oo)=>{oo.el.querySelector('.c').style.color=docInk(t)===DOC.ink?'#8C867A':'#8f98ad'}});

// ============ 0 · HOOK (navy): what Maharashtra searched ============
PAPER(-.2,S[1],DOC.navy);
// "गेल्या आठवड्यात": seven day tiles tick in (22-28 Nov), then the question lands on "महाराष्ट्राने"
DA({t0:0,t1:L(1.4),x:540,y:520,w:900,z:28,din:.01,dout:.15,sfx:'ticks',sfxv:.4,html:`<div style="font:700 34px/1 P;letter-spacing:.2em;color:#9aa3b8;text-align:center;margin-bottom:22px">गेला आठवडा · NOV</div><div style="display:flex;gap:14px;justify-content:center">${[22,23,24,25,26,27,28].map(d=>`<div class="d" style="width:104px;height:120px;border-radius:14px;border:4px solid #cfd6e6;font:800 56px/116px P;color:#fff;text-align:center;transform:scale(0)">${d}</div>`).join('')}</div>`,
  draw:(t,lt,oo)=>{oo.el.querySelectorAll('.d').forEach((d,i)=>{const p=clamp((lt-i*.085)/.16);d.style.transform=`scale(${E.back(p)})`;const on=lt>i*.085+.16;d.style.background=on?'#cfd6e6':'none';d.style.color=on?'#0B1424':'#fff'})}});
DA({t0:L(.8),t1:L(1.4),x:540,y:860,w:1000,cls:'chipw noshadow',z:30,enter:'zoom',din:.25,dout:.12,sfx:'impact',sfxv:.45,html:`<div style="font:800 96px/1.15 P;color:#fff">महाराष्ट्राने<br><span style="color:${DOC.gold}">काय शोधलं?</span></div>`});punch(L(.8),.05);
DA({t0:L(1.4),t1:S[1],x:540,y:470,w:1000,cls:'chipw noshadow',z:30,enter:'down',din:.25,html:`<div style="display:inline-block;font:800 62px/1.2 P;color:#fff;padding-bottom:14px;position:relative">महाराष्ट्राने काय शोधलं?<i class="ul" style="position:absolute;left:0;right:0;bottom:0;height:6px;background:${DOC.red};transform:scaleX(0);transform-origin:0 50%"></i></div>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.ul').style.transform=`scaleX(${E.out(clamp((lt-.15)/.4))})`}});
// two search bars: the words get typed, then the bar fills. home loan (tiny) vs gold price (40x)
const SEARCH=(t0,t1,y,txt,col,pct,o={})=>DA(Object.assign({t0,t1,x:540,y,w:860,z:26,enter:'up',din:.25,html:`<div style="display:flex;align-items:center;gap:16px;margin-bottom:14px"><svg viewBox="0 0 40 40" width="44" height="44" class="mg"><circle cx="17" cy="17" r="11" fill="none" stroke="${col}" stroke-width="4"/><path d="M26 26 L36 36" stroke="${col}" stroke-width="5" stroke-linecap="round"/></svg><div class="tx" style="font:${o.wt||700} ${o.fs||42}px/1 P;color:${col};text-align:left;white-space:nowrap"></div><i class="cr" style="width:4px;height:44px;background:${col}"></i><span style="flex:1"></span><div class="v" style="font:800 46px/1 P;color:${col};opacity:0"></div></div>
   <div style="height:46px;border:3px solid ${col};border-radius:8px;position:relative;overflow:hidden"><i class="f" style="position:absolute;left:0;top:0;bottom:0;width:0;background:${col}"></i></div>`,
  draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s),ch=[...txt],n=Math.round(ch.length*clamp((lt-.1)/(o.type||.45)));q('.tx').textContent=ch.slice(0,n).join('');q('.cr').style.opacity=n<ch.length||Math.sin(lt*10)>0?1:0;
    const p=E.out(clamp((lt-(o.type||.45)-.1)/(o.fill||.5)));q('.f').style.width=(pct*p)+'%';const v=q('.v');v.style.opacity=clamp((lt-(o.type||.45))/.2);v.textContent=Math.round(o.val*p);
    q('.mg').style.transform=`rotate(${8*Math.sin(lt*4)}deg) scale(${1+.06*Math.sin(lt*5)})`},
  fn:o.fn},o));
SEARCH(L(1.4),S[1],760,'होम लोन','#cfd6e6',2.3,{val:1,sfx:'ticks',sfxv:.35,fn:(t)=>{const u=t-L(3.1);return {dx:u>0?10*Math.sin(u*40)*Math.exp(-u*5):0,o:u>0?lerp(1,.6,clamp(u/.4)):1}}});
DA({t0:L(3.1),t1:S[1],x:540,y:1010,w:1000,cls:'chipw noshadow',z:32,enter:'zoom',din:.28,sfx:'impact',sfxv:.55,html:`<div style="font:800 230px/1 P;color:${DOC.gold};letter-spacing:-.02em">40<span style="font-size:150px">×</span></div>`});punch(L(3.1),.06);
SEARCH(L(4.9),S[1],1290,'सोन्याचा भाव',DOC.gold,100,{val:44,wt:800,fs:48,type:.4,fill:.7,sfx:'ticks',sfxv:.4});sfx(L(4.9)+.95,'ding',.5);
CHIP(L(1.4),S[1],'Google Trends · Maharashtra · 22–28 Nov 2026',1480);

// ============ 1 · gold + EMI -> 2 dates (ivory) ============
PAPER(S[1],S[2],DOC.ivory);
ICON(S[1]+.05,L(10.0),330,760,330,'goldbar',{label:'24K',ly:122,ls:26,dur:.45});sfx(L(6.6),'pop',.5);SUB(L(6.6)+.3,L(10.0),990,'तुमचं सोनं',{x:330,w:420,fs:40});
ICON(L(7.7),L(10.0),750,760,300,'receipt',{label:'₹',ly:136,ls:64});sfx(L(7.7),'pop',.5);SUB(L(7.7)+.3,L(10.0),990,'तुमचा EMI',{x:750,w:420,fs:40});
BIGNUM(L(10.3),S[2],760,'2',{sans:true,fs:420,col:DOC.red,enter:'zoom',din:.28});sfx(L(10.3),'impact',.55);punch(L(10.3),.06);
LABEL(L(10.7),S[2],1090,'तारखांवर ठरणार',{fs:56});

// ============ 2 · date 1: 4 Dec, RBI (tan) ============
PAPER(S[2],S[3],DOC.tan);
LABEL(L(11.7),S[3],500,'पहिली तारीख');
CAL(L(12.3),S[3],540,810,'DEC','4',{w:340});sfx(L(12.3),'pop',.5);punch(L(12.3),.05);
SUB(L(13.2),S[3],1090,'सकाळी 10:00',{fs:50});sfx(L(13.2),'pop',.4);
ICON(L(14.4),S[3],290,1320,230,'bank',{dur:.4});
DA({t0:L(14.4)+.15,t1:S[3],x:720,y:1300,w:520,z:30,cls:'noshadow',enter:'up',din:.3,html:`<div style="font:800 86px/1 P;color:${DOC.ink};text-align:left">RBI</div><div style="font:600 36px/1.3 P;color:${DOC.ink};text-align:left;margin-top:8px">व्याजदराचा निर्णय</div>`});

// ============ 3 · why: inflation crossed 6% (navy) ============
PAPER(S[3],S[4],DOC.navy);
LABEL(L(16.6),S[4],480,'महागाई',{col:'#fff',ul:DOC.red});
// two months as bars on a labelled 4%-6.5% scale; the dashed 6% limit draws on "सहा टक्क्यांच्या", October goes red when it crosses ("वर गेली")
{const H=560,f=v=>(v-4)/2.5*H,T0=L(16.9);
DA({t0:T0,t1:S[4],x:540,y:980,w:760,z:24,enter:'fade',din:.25,html:`<div style="position:relative;height:${H}px;border-bottom:4px solid #cfd6e6;margin-left:90px">
   ${[4,5,6].map(v=>`<div style="position:absolute;left:-90px;bottom:${f(v)-14}px;font:600 28px/1 P;color:#9aa3b8;width:70px;text-align:right">${v}%</div>${v>4&&v<6?`<div style="position:absolute;left:0;right:0;bottom:${f(v)}px;border-top:2px solid rgba(207,214,230,.18)"></div>`:''}`).join('')}
   <div class="lim" style="position:absolute;left:0;right:0;bottom:${f(6)}px;border-top:5px dashed ${DOC.red};transform:scaleX(0);transform-origin:0 50%"></div><div class="lt" style="position:absolute;left:0;bottom:${f(6)+14}px;font:700 30px/1 P;color:${DOC.red};opacity:0">RBI मर्यादा 6%</div>
   <div style="position:absolute;left:16%;width:26%;bottom:0;height:${f(5.54)}px"><div class="b1" style="position:absolute;inset:0;background:#cfd6e6;border-radius:10px 10px 0 0;transform:scaleY(0);transform-origin:bottom"></div><div class="v1" style="position:absolute;left:-40px;right:-40px;top:-64px;text-align:center;font:800 46px/1 P;color:#cfd6e6;opacity:0">5.54%</div></div>
   <div class="c2" style="position:absolute;left:58%;width:26%;bottom:0;height:0"><div class="b2" style="position:absolute;inset:0;background:#cfd6e6;border-radius:10px 10px 0 0"></div><div class="v2" style="position:absolute;left:-60px;right:-60px;top:-78px;text-align:center;font:800 62px/1 P;color:#fff;opacity:0">0%</div></div></div>
  <div style="display:flex;margin-left:90px;font:700 34px/2 P;color:#cfd6e6"><span style="margin-left:16%;width:26%;text-align:center">सप्टेंबर</span><span style="margin-left:16%;width:26%;text-align:center;color:#fff">ऑक्टोबर</span></div>`,
  draw:(t,lt,oo)=>{const q=s=>oo.el.querySelector(s);q('.b1').style.transform=`scaleY(${E.out(clamp((lt-.1)/.4))})`;q('.v1').style.opacity=clamp((lt-.45)/.2);
    q('.lim').style.transform=`scaleX(${E.out(clamp((t-L(17.8))/.45))})`;q('.lt').style.opacity=clamp((t-L(17.8)-.3)/.2);
    const p=clamp((t-L(17.3))/(L(18.7)-L(17.3))),v=lerp(4,6.09,E.inout(p)),over=v>=6;q('.c2').style.height=f(v)+'px';q('.b2').style.background=over?DOC.red:'#cfd6e6';
    const e=q('.v2');e.style.opacity=clamp((t-L(17.3))/.15);e.textContent=v.toFixed(2)+'%';e.style.color=over?DOC.red:'#fff';e.style.transform=`scale(${1+(over?.25*Math.exp(-Math.max(0,t-L(18.7))*6):0)})`}});
sfx(T0+.1,'pop',.35);}
sfx(L(17.3),'ticks',.4);sfx(L(18.7),'stamp',.6);punch(L(18.7),.05);shake(L(18.75),6);
ICON(L(19.2),S[4],270,1440,110,'up');SUB(L(19.2)+.1,S[4],1440,'दर वाढण्याचा अंदाज',{col:'#fff',fs:46,x:610,w:560});
CHIP(L(17.3),S[4],'CPI: सप्टें 5.54% → ऑक्टो 6.09% (2026) · स्रोत: MoSPI',1560);

// ============ 4 · if +0.25% (pale blue) ============
PAPER(S[4],S[5],DOC.blue);
LABEL(L(20.8),S[5],500,'REPO RATE',{col:'#2B2E6B'});
BIGNUM(L(20.8)+.25,S[5],720,'5.50%',{col:DOC.bl,sans:true,fs:180,cnt:{from:5.5,to:5.5,fmt:v=>v.toFixed(2)+'%'},
  draw:(t,lt,oo)=>{const v=lerp(5.5,5.75,E.out(clamp((t-L(21.6))/.7)));oo.el.querySelector('.n').textContent=v.toFixed(2)+'%'}});
TAG(L(21.6),S[5],700,940,'+0.25% ?',{col:DOC.red,fs:54});sfx(L(21.6),'ticks',.4);punch(L(21.6),.05);
ICON(L(22.9),S[5],540,1240,210,'receipt',{ink:'#2B2E6B',label:'₹',ly:136,ls:64});
SUB(L(22.9)+.2,S[5],1440,'तुमच्या खिशातून किती?',{col:'#2B2E6B',fs:50});sfx(L(22.9),'pop',.45);
CHIP(L(20.8)+.3,S[5],'सध्या 5.50% · "वाढला तर" हा अंदाज आहे',1550);

// ============ 5 · EMI maths (ivory) ============
PAPER(S[5],S[6],DOC.ivory);
LABEL(L(24.3),L(29.9),500,'कर्जाचा हिशोब');
ICON(L(24.3),L(27.3),330,800,300,'house');sfx(L(24.3)+.2,'pop',.45);
TAG(L(24.3)+.35,L(27.3),720,720,'₹50 लाख',{col:DOC.bl,fs:60});
SUB(L(25.6),L(27.3),930,'20 वर्षं',{x:720,w:400,fs:54});sfx(L(25.6),'pop',.4);
// EMI slip with the number counting up
DA({t0:L(27.3),t1:L(29.9),x:540,y:860,w:640,z:26,enter:'rise',din:.4,sfx:'pop',sfxv:.45,rot:-2,html:`<div style="background:#fff;border:4px solid ${DOC.ink};padding:36px 30px 44px;text-align:center;box-shadow:10px 12px 0 rgba(0,0,0,.08)"><div style="font:700 34px/1 P;letter-spacing:.14em;color:${DOC.ink}">MONTHLY EMI</div><div class="n" style="font:800 124px/1.3 P;color:${DOC.ink}">₹43,391</div><div style="font:600 30px/1 P;color:#8C867A">दर महिन्याला</div></div>`,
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
ICON(L(33.1),S[7],330,780,340,'goldbar',{label:'24K',ly:122,ls:26});sfx(L(33.1)+.2,'pop',.45);
ICON(L(34.3),S[7],760,790,280,'bank',{dur:.35});SUB(L(34.3)+.1,S[7],1000,'RBI',{x:760,w:300,col:'#fff',fs:50});
// red cross over the bank on "ठरवत नाही"
DA({t0:L(34.8),t1:S[7],x:760,y:790,w:320,z:40,enter:'fade',din:.05,sfx:'stamp',sfxv:.55,html:`<svg viewBox="0 0 200 200" width="320" height="320" style="overflow:visible"><path class="x" d="M30 30 L170 170 M170 30 L30 170" pathLength="1" stroke="${DOC.red}" stroke-width="14" stroke-linecap="round" fill="none" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`,
  draw:(t,lt,oo)=>{oo.el.querySelector('.x').style.strokeDashoffset=1-E.out(clamp(lt/.35))}});shake(L(34.85),6);
LABEL(L(35.5),S[7],1260,'दुसरी तारीख',{col:DOC.gold,ul:DOC.gold,fs:66});sfx(L(35.5),'pop',.45);

// ============ 7 · date 2: 9 Dec, US Fed (tan) ============
PAPER(S[7],S[8],DOC.tan);
CAL(L(36.9),S[8],540,700,'DEC','9',{w:340});sfx(L(36.9)+.15,'pop',.5);punch(L(36.9),.05);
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
DA({t0:L(51.0),t1:S[10],x:320,y:900,w:380,z:30,cls:'chipw noshadow',enter:'up',din:.25,sfx:'thud',sfxv:.45,html:`<div style="font:800 76px/1 P;color:${DOC.ink}">EMI</div>`});
CAL(L(51.6),S[10],760,640,'DEC','9',{w:290});sfx(L(51.6),'pop',.45);
DA({t0:L(52.4),t1:S[10],x:760,y:900,w:380,z:30,cls:'chipw noshadow',enter:'up',din:.25,sfx:'thud',sfxv:.45,html:`<div style="font:800 76px/1.15 P;color:#9A7012">सोनं</div>`});
LABEL(L(52.8),S[10],1100,'तुम्ही कशावर लक्ष ठेवणार?',{fs:50});
COMMENT_BOX(L(55.6),S[10]-.05,L(55.8),56.4,'सोनं',{y:1330,typeDur:.35});

// ============ 10 · outro (navy) ============
PAPER(S[10],END+1,DOC.navy);
DA({t0:L(56.6),t1:END+1,x:540,y:520,w:960,cls:'chipw noshadow',z:30,enter:'up',din:.35,html:`<div style="font:700 54px/1.3 P;color:#fff">दोन्ही निर्णय<br><span style="color:${DOC.gold}">सोप्या भाषेत</span></div>`});
DA({t0:L(56.6)+.3,t1:END+1,x:540,y:900,w:520,z:30,enter:'up',din:.4,html:`<img src="a/logo_white.png" style="width:100%;display:block">`});
FOLLOW_FLIP(L(59.0),END+1,59.4,{y:1250,col:'#E6CF8F'});
DA({t0:57.4,t1:END+1,x:540,y:1450,w:900,cls:'chipw noshadow',z:30,enter:'fade',din:.4,html:`<div style="font:500 21px/1.55 P;color:#9aa3b8">* दरवाढ हा अंदाज आहे; निर्णय वेगळा येऊ शकतो · EMI उदाहरण: ₹50 लाख, 20 वर्षं, 8.50% → 8.75%<br>स्रोत: RBI, MoSPI, US Federal Reserve, Google Trends · आर्थिक सल्ला नाही</div>`});
}
