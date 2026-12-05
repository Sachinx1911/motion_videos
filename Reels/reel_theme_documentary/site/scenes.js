const CURSOR='';
// DOCUMENTARY theme - sample reel (no voice). Shows every building block of the look. Numbers here are ONLY samples.
function buildScenes(){
const END=24;window.END=END;BOKEH_ON=()=>0;
const S=[0,4.6,9.2,13.4,17.4,21,END];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.035*p})`});
for(let i=1;i<S.length-1;i++)sfx(S[i]-.05,'swoosh',.35);
DOCLOGO(S[5]);
DA({t0:0,t1:S[5],x:880,y:300,w:300,z:600,cls:'chipw noshadow',din:.01,html:`<div style="font:600 20px/1 P;letter-spacing:.04em;color:#8C867A">नमुना · आकडे खरे नाहीत</div>`});

// 1 · navy: title + thermometer crossing a limit
PAPER(0,S[1],DOC.navy);
DA({t0:.1,t1:S[1],x:540,y:470,w:1000,cls:'chipw noshadow',z:30,enter:'up',din:.35,html:`<div style="display:inline-block;font:800 80px/1.15 P;color:#fff;padding-bottom:16px;border-bottom:6px solid ${DOC.red}">घरांचे दर<br>किती वाढले?</div>`});
ICON(.6,S[1],330,1000,360,'building',{dur:.9});
THERMO(.8,S[1],760,1010,{from:2.7,to:6.1,max:7,limit:6,limitTxt:'मर्यादा 6%',dur:2.4});sfx(1.1,'riser',.35);
SUB(3.3,S[1],1420,'मर्यादा ओलांडली',{col:DOC.red,fs:54});sfx(3.3,'impact',.5);punch(3.3,.04);

// 2 · ivory: newspaper with the one number
PAPER(S[1],S[2],DOC.ivory);
NEWS(S[1]+.1,S[2],900,{mast:'THE DAILY REALTY',date:'Navi Mumbai · नमुना बातमी',head:'घरांच्या किमतीत वाढ',num:'+12%',tHead:S[1]+.9,tNum:S[1]+1.7});sfx(S[1]+.15,'paper',.5);sfx(S[1]+1.7,'thud',.5);

// 3 · tan: label + icons that draw themselves
PAPER(S[2],S[3],DOC.tan);
LABEL(S[2]+.1,S[3],520,'EMI वाढू शकतो');
ICON(S[2]+.5,S[3],540,800,300,'receipt',{label:'₹',ly:136,ls:64});sfx(S[2]+.5,'pen',.5);
ICON(S[2]+1.2,S[3],360,1200,320,'house');ICON(S[2]+1.8,S[3],730,1220,240,'key');
SUB(S[2]+2.6,S[3],1470,'दर महिन्याचा हप्ता',{fs:34});

// 4 · pale blue: label + big number that counts
PAPER(S[3],S[4],DOC.blue);
LABEL(S[3]+.1,S[4],520,'REPO RATE',{col:'#2B2E6B'});
BIGNUM(S[3]+.6,S[4],700,'5.50%',{col:DOC.bl,sans:true,fs:170,cnt:{from:5.25,to:5.5,dur:1.2,fmt:v=>v.toFixed(2)+'%'}});sfx(S[3]+.6,'ticks',.4);
ICON(S[3]+.9,S[4],540,1130,440,'bank',{ink:'#2B2E6B',dur:.8});SUB(S[3]+1.9,S[4],1400,'CENTRAL BANK',{col:'#2B2E6B',fs:28});

// 5 · ivory: calendar + price tag
PAPER(S[4],S[5],DOC.ivory);
LABEL(S[4]+.1,S[5],520,'पुढची बैठक');
CAL(S[4]+.5,S[5],400,860,'DEC','?');sfx(S[4]+.5,'pop',.5);
ICON(S[4]+1.1,S[5],740,820,200,'up');
TAG(S[4]+1.6,S[5],640,1230,'₹1,46,000',{col:DOC.bl});sfx(S[4]+1.9,'click',.5);
SUB(S[4]+2.3,S[5],1420,'पुन्हा वाढ?',{col:DOC.red,fs:44});

// 6 · navy: line that draws + close
PAPER(S[5],END+1,DOC.navy);
LABEL(S[5]+.1,END+1,520,'पुढे काय?',{col:DOC.gold,ul:DOC.gold});
LINE(S[5]+.4,END+1,540,900,640,300,[8,7,7.4,5.2,4.6,3,2.1],{dur:1.3});sfx(S[5]+.4,'pen',.5);
DA({t0:S[5]+1.6,t1:END+1,x:540,y:1300,w:520,z:30,enter:'up',din:.4,html:`<img src="a/logo_white.png" style="width:100%;display:block">`});
}
