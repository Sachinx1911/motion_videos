const CURSOR='';
// GOLD theme - sample reel (no voice). Shows every building block of the look. Numbers here are ONLY samples.
function buildScenes(){
const END=24;window.END=END;BOKEH_ON=()=>0;
const S=[0,4.4,8.6,12.8,17,21,END];
HOOKS.push(t=>{let i=0;while(i<S.length-2&&t>=S[i+1])i++;const p=clamp((t-S[i])/(S[i+1]-S[i]));document.getElementById('stage').style.transform=`scale(${1+.03*p})`});
for(let i=1;i<S.length-1;i++)sfx(S[i]-.05,'swoosh',.35);
GLOGO(S[5]);
GA({t0:0,t1:S[5],x:870,y:300,w:300,z:600,cls:'chipw noshadow',enter:'fade',din:.01,html:`<div style="font:600 20px/1 P;color:#8A7F63">नमुना · आकडे खरे नाहीत</div>`});

// 1 · hook: gold words + object + falling line
GTITLE(.1,S[1],480,'घर स्वस्त',{fs:150});GPILL(.7,S[1],640,'झालं का?');sfx(.1,'impact',.5);
GICON(1.1,S[1],540,960,440,'house');sfx(1.1,'pop',.5);
GBADGE(1.9,S[1],760,1100,'down');sfx(1.9,'click',.5);
GLINE(2.2,S[1],540,1390,760,200,[9,7.6,8,6.2,6.6,4.8,5,3],{dur:1.4});sfx(2.2,'pen',.4);

// 2 · question: two choices
GTEXT(S[1]+.1,S[2],470,'आता काय करायचं?',{fs:54});
GCARD(S[1]+.5,S[2],320,860,380,`<div style="width:130px;height:130px;margin:0 auto 18px;border-radius:50%;background:${GD.gr};display:flex;align-items:center;justify-content:center;font:800 76px P;color:#fff">↑</div><div style="font:800 62px/1.2 P">घ्यायचं</div>`,{edge:'rgba(34,179,107,.5)',enter:'left'});
GCARD(S[1]+.9,S[2],760,860,380,`<div style="width:130px;height:130px;margin:0 auto 18px;border-radius:50%;background:${GD.gg};display:flex;align-items:center;justify-content:center;"><svg viewBox="0 0 40 40" width="76" height="76"><path d="M20 9 V21 L28 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div style="font:800 62px/1.2 P">थांबायचं</div>`,{enter:'right'});
GBADGE(S[1]+1.3,S[2],540,860,'VS',{w:96,dark:true});sfx(S[1]+1.3,'stamp',.45);
GICON(S[1]+2.2,S[2],540,1300,260,'search',{fn:(t,lt)=>({dx:40*Math.sin(lt*2.4),dy:14*Math.cos(lt*3.1)})});

// 3 · three dates + gauge
GNUM(S[2]+.1,S[2]+1.5,640,'3',{fs:320});GTEXT(S[2]+.4,S[2]+1.5,860,'तारखा',{fs:60});sfx(S[2]+.1,'impact',.5);
GCAL(S[2]+1.5,S[3],250,620,'NOV','25',{w:250});GCAL(S[2]+1.75,S[3],540,620,'DEC','04',{w:250});GCAL(S[2]+2.0,S[3],830,620,'DEC','09',{w:250});
for(let i=0;i<3;i++)sfx(S[2]+1.5+i*.25,'pop',.45);
GAUGE(S[2]+2.3,S[3],540,1120,620,{from:.5,to:.18,t:S[2]+3.1});GBADGE(S[2]+2.6,S[3],190,1010,'down',{w:90});GBADGE(S[2]+2.6,S[3],890,1010,'up',{w:90});

// 4 · one date + bars with a red last bar
GCAL(S[3]+.1,S[4],430,560,'NOV','25',{w:280});GBADGE(S[3]+.5,S[4],690,560,'1',{w:96});
GTEXT(S[3]+.9,S[4],860,'व्याजदर',{fs:56});
GBARS(S[3]+1.2,S[4],540,1180,560,340,[1,1.6,2.3,3.1,4.2],{last:'red'});sfx(S[3]+1.2,'ticks',.4);
GBADGE(S[3]+2.3,S[4],800,960,'%',{w:100,dark:true});

// 5 · formula cards
GTITLE(S[4]+.1,S[5],470,'सूत्र',{fs:150});sfx(S[4]+.1,'sparkle',.4);
GCARD(S[4]+.7,S[5],540,790,860,GROW('दर कमी','फायदा',true),{edge:'rgba(34,179,107,.45)'});sfx(S[4]+.7,'pop',.5);
GCARD(S[4]+1.5,S[5],540,1050,860,GROW('दर जास्त','तोटा',false),{edge:'rgba(215,50,74,.4)'});sfx(S[4]+1.5,'pop',.5);
GICON(S[4]+2.3,S[5],540,1340,240,'bank');

// 6 · close
GICON(S[5]+.1,END+1,540,720,420,'building');sfx(S[5]+.1,'pop',.5);
GPILL(S[5]+.8,END+1,1080,'+ FOLLOW','gold',{fs:54});
GTEXT(S[5]+1.2,END+1,1200,'ताज्या घडामोडींसाठी',{fs:34,col:'#8A7F63'});
GA({t0:S[5]+1.5,t1:END+1,x:540,y:1400,w:380,z:30,enter:'up',din:.4,html:`<img src="a/logo_white.png" style="width:100%;display:block;filter:brightness(0) opacity(.8)">`});
}
