// RERA: 2016 आधी vs नंतर - documentary board (engine/board.js). Plan: ../beats.md (41 beats), look: ../look.md.
// One board, one camera. Every beat: hero appears at its line start, camera lands ~0.3 s later, the hit lands on the cue word Q('…').
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#17191c" stroke-width="6"/></svg>`;
const GR='#2D6A4F',CO='#ff5a48',PE='#F28C6B',INK='#1B2A24',AGED='#EFE2C4',WHITE='#FFFFFF',OR='rgba(242,140,107,.55)';
let END=0;

// ---------- small board helpers (all ride the camera) ----------
const PIN=col=>`<span style="position:absolute;left:50%;top:-16px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffffffaa,${col} 55%,#00000088);box-shadow:0 6px 8px rgba(0,0,0,.35);z-index:3"></span>`;
const TAG=`<div style="position:absolute;left:16px;bottom:12px;font:700 30px/1 P;color:#6f6450;background:rgba(255,255,255,.55);padding:6px 12px 3px;border-radius:8px;letter-spacing:.03em">नमुना</div>`;
const RING=`<div style="position:absolute;right:12%;top:18%;width:150px;height:150px;border-radius:50%;border:12px solid rgba(140,90,40,.13);pointer-events:none"></div>`;
function PAPER(t0,x,y,w,inner,o={}){
  o=Object.assign({paper:WHITE,rot:-1.5,pin:GR,enter:'zoom',din:.45,tag:true,pad:.075,aged:false,z:12},o);
  if(o.rings){const md0=o.draw;o.rings.forEach(([,tm])=>sfx(tm,'pen',.35));o.draw=(t,lt,oo)=>{o.rings.forEach(([sel,tm])=>{const e=oo.el.querySelector(sel+' path');if(e)e.style.strokeDashoffset=1-E.out(clamp((t-tm)/.5))});if(md0)md0(t,lt,oo)}}
  if(o.marks){const md=o.draw;o.marks.forEach(([,tm])=>sfx(tm,'pen',.35));o.draw=(t,lt,oo)=>{o.marks.forEach(([sel,tm])=>{const e=oo.el.querySelector(sel);if(e)e.style.backgroundSize=(100*E.out(clamp((t-tm)/.45)))+'% 78%'});if(md)md(t,lt,oo)}}
  const torn=o.aged?';clip-path:polygon(0 0,100% 0,100% 88%,94% 100%,0 100%)':'';
  const html=`<div style="position:relative"><div style="position:relative;background:${o.paper};padding:${Math.round(w*o.pad)}px ${Math.round(w*o.pad)}px ${Math.round(w*o.pad)+(o.tag?34:0)}px;border-radius:6px;box-shadow:0 26px 40px rgba(70,45,20,.26),0 4px 10px rgba(0,0,0,.12);color:${INK}${torn}">${o.aged?RING:''}${inner}${o.tag?TAG:''}</div>${o.pin?PIN(o.pin):''}</div>`;
  return _B({t0,t1:o.t1||9999,x,y,w,html,rot:o.rot,enter:o.enter,din:o.din,sfx:o.sfx||'',sfxv:o.sfxv||.4,draw:o.draw,z:o.z});
}
const HD=(s,fs,col=INK,al='center')=>`<div style="font:800 ${fs}px/1.18 P;color:${col};text-align:${al}">${s}</div>`;
const SUBT=(s,fs)=>`<div style="font:600 ${fs}px/1.25 P;color:#6b6457;text-align:center;margin-top:6px">${s}</div>`;
const HR=`<div style="height:3px;background:${INK};opacity:.65;margin:18px 0 22px"></div>`;
const ROWS=(n,seed,col)=>_rows(n,0,seed,col||'#d9cfbd');
function LBL(t,x,y,text,o={}){return BLABEL(t,9999,x,y,text,Object.assign({size:56,bg:GR,rot:-1.5,sfx:o.sfx===undefined?'pop':o.sfx,sfxv:.35},o))}
// flat plan (super built-up vs carpet). mode 'super': stairs / lobby / walls get orange marking at their words; 'carpet': only rooms.
function PLAN(mode){
  const wall=mode==='super'?14:10;
  return `<svg viewBox="0 0 600 470" width="100%" style="display:block">
   <g class="sh sh0" style="opacity:0"><rect x="0" y="0" width="150" height="470" fill="${OR}"/><text x="75" y="250" text-anchor="middle" font-family="P" font-weight="800" font-size="34" fill="${INK}">जिना</text>
     ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="12" x2="138" y1="${40+i*52}" y2="${40+i*52}" stroke="${INK}" stroke-width="3" opacity=".5"/>`).join('')}</g>
   <g class="sh sh1" style="opacity:0"><rect x="150" y="380" width="450" height="90" fill="${OR}"/><text x="375" y="438" text-anchor="middle" font-family="P" font-weight="800" font-size="34" fill="${INK}">lobby</text></g>
   <g class="rm" style="opacity:${mode==='carpet'?0:1}"><rect x="${150+wall}" y="${wall}" width="${250-wall*1.5}" height="${220-wall*1.5}" fill="${mode==='carpet'?OR:'none'}"/><rect x="${400+wall/2}" y="${wall}" width="${200-wall*1.5}" height="${220-wall*1.5}" fill="${mode==='carpet'?OR:'none'}"/>
     <rect x="${150+wall}" y="${220+wall/2}" width="${300-wall*1.5}" height="${160-wall*1.5}" fill="${mode==='carpet'?OR:'none'}"/><rect x="${450+wall/2}" y="${220+wall/2}" width="${150-wall*1.5}" height="${160-wall*1.5}" fill="${mode==='carpet'?OR:'none'}"/></g>
   <g fill="none" stroke="${INK}" stroke-width="${wall}"><rect x="${150+wall/2}" y="${wall/2}" width="${450-wall}" height="${380-wall}"/><line x1="400" y1="0" x2="400" y2="220"/><line x1="150" y1="220" x2="600" y2="220"/><line x1="450" y1="220" x2="450" y2="380"/></g>
   <g class="sh sh2" style="opacity:0" fill="none" stroke="${PE}" stroke-width="${wall}"><rect x="${150+wall/2}" y="${wall/2}" width="${450-wall}" height="${380-wall}"/><line x1="400" y1="0" x2="400" y2="220"/><line x1="150" y1="220" x2="600" y2="220"/><line x1="450" y1="220" x2="450" y2="380"/></g>
   <g font-family="P" font-weight="700" font-size="28" fill="#5b5446" text-anchor="middle"><text x="275" y="120">Bedroom</text><text x="500" y="120">Kitchen</text><text x="300" y="305">Hall</text><text x="525" y="305">Bath</text></g></svg>`;
}
const RINGSPAN=(txt,cls,col=GR)=>`<span class="${cls}" style="position:relative;display:inline-block;padding:0 6px">${txt}<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="position:absolute;left:-10%;top:-14%;width:120%;height:128%;overflow:visible"><path d="M86 7 C 66 -3, 18 -1, 6 15 C -2 31, 42 43, 80 35 C 99 29, 97 11, 78 5" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" vector-effect="non-scaling-stroke" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1"/></svg></span>`;
const showAt=(sel,times)=>(t,lt,oo)=>{times.forEach((tt,i)=>{const e=oo.el.querySelector(sel+i);if(e)e.style.opacity=clamp((t-tt)/.3)})};

function buildScenes(){
  BOARD({tex:{base:'#F3E6D6',dots:['#E8D7C1','#FAF1E5','#E0CCB2'],n:700,r:[.6,1.6],k:.35,lines:'rgba(140,100,60,.045)',tone:'light'},w:3400,h:7300,dimMax:.32});
  // ---- line starts (L) and cue words (C), in voice order = beats.md
  const LS=['2016 च्या','Builder ने','आणि मग','त्या काळात','म्हणजे जिना','ताबा कधी','तुमचे पैसे','आणि तक्रार','मग मार्च','Real Estate','एक मे','आणि त्याच','RERA ने','एक नोंदणी','किंवा आठपेक्षा','असा प्रत्येक','नोंदणी नाही','दोन पैसा','एका वेगळ्या','ते फक्त','तीन carpet','चार advance','दहा टक्क्यांपेक्षा','पाच उशीर','प्रत्येक महिन्याचं','किंवा तुम्हाला','महाराष्ट्रात हा','आणि सहा','बांधकामात दोष','तीस दिवसांत','डिसेंबर 2025','MahaRERA मध्ये नोंदवले','आणि एक आकडा','जवळपास','पण RERA','फरक','म्हणून flat','जाहिरातीवरचा','नोंदणी ताब्याची','हा video','आणि अशा'];
  const CS=['पैसे','brochure','वाट','super','किंमतीत','खात्री','दुसऱ्याच','वर्षानुवर्षं','मंजूर','RERA','लागू','MahaRERA','सहा','पाचशे','आठपेक्षा','नोंदवावाच','विक्रीही','सत्तर','खात्यात','बांधकामावर','वरच','करार','दहा','उशिरा','व्याज','परत','दोन','पाच','दोष','मोफत','त्रेपन्न','नोंदवले','तक्रारींपैकी','एकोणऐंशी','अडकतात','दार','काम','QR','दिसतं','पाठवा','फॉलो'];
  const L=[],C=[];let a=-1;
  LS.forEach((p,i)=>{L[i]=i===0?0:Q(p,a);a=L[i]+.01;C[i]=Q(CS[i],L[i]-.01)});
  L.push(Q('करा',C[40])+.6);END=Q('करा',C[40])+2.8;window.END=END;
  const l=i=>L[i-1],c=i=>C[i-1];window.HOLDS=C.map(x=>+(x+.4).toFixed(2)); // 1-based like beats.md

  // ---- camera: one key when it lands (line start + 0.3), one slow-push key before the next line
  const CAM={1:[650,760,1.3,-2],2:[1350,700,1.25,1.5],3:[650,1620,1.2,-1],4:[1400,1480,1.3,.5],5:[1400,1500,1.4,.8],6:[2100,1700,1.35,1],
    7:[1350,880,.75,0],8:[1400,2250,1.25,-.5],9:[2900,850,1.25,1],10:[2900,760,1.45,1.2],11:[2850,1600,1.3,-1],12:[2900,2250,1.25,.5],
    13:[1700,3600,.38,0],14:[600,3150,1.25,-1],15:[620,3200,1.35,-.5],16:[600,3330,1.45,-.5],17:[1150,3450,1.5,1],18:[1700,3150,1.3,0],
    19:[2250,3520,1.6,1],20:[1950,3080,.8,0],21:[2800,3150,1.3,1],22:[600,4150,1.3,-1],23:[1150,4420,1.45,1],24:[1700,4150,1.3,0],
    25:[1700,4180,1.38,.3],26:[2250,4420,1.45,-1],27:[1700,4800,1.35,0],28:[2800,4050,1.3,1],29:[2800,4800,1.35,-.5],30:[2800,4830,1.25,0],
    31:[600,5300,1.15,0],32:[600,5550,.85,0],33:[1450,5400,1.25,0],34:[1450,6000,1.3,0],35:[600,6300,1.2,-1],36:[1450,6600,1.3,0],
    37:[2560,5750,1.15,1],38:[3000,5900,1.25,0],39:[2800,6700,1.3,0],40:[1700,3600,.25,0],41:[1700,3600,.257,0]};
  const spot=z=>z>1?{rad:470,dim:.32}:z>.6?{rad:900,dim:.18}:{rad:2600,dim:0};
  SHOT(0,650,700,1.05,-3,spot(1));
  let dep=0;
  for(let i=1;i<=41;i++){const [x,y,z,r]=CAM[i],t=Math.max(l(i)+(i===1?.6:.3),dep+.55),tn=i<41?Math.max(L[i]-.3,c(i)+.45,t+.2):L[i]-.3;dep=tn;
    if(i===7){dep=Math.max(tn,c(7)+.9);SHOT(t,x,y,z,r,spot(z));SHOT(Math.max(c(7)+.3,t+.5),2050,1000,1.25,0,spot(1.25));SHOT(Math.max(tn,c(7)+.9),2060,1010,1.3,0,spot(1.3));continue}
    if(i===20){dep=Math.max(tn,c(20)+.9);SHOT(t,x,y,z,r,spot(z));SHOT(Math.max(c(20)+.3,t+.5),1700,2720,1.3,0,spot(1.3));SHOT(Math.max(tn,c(20)+.9),1700,2730,1.34,0,spot(1.3));continue}
    SHOT(t,x,y,z,r,spot(z));
    if(tn-t>.5)SHOT(tn,x,y+8,z*1.035,r+.3,spot(z));}

  // ================= A · 2016 आधी (aged papers, coral marks) =================
  PAPER(0,650,700,560,HD('Advance पावती',44)+HR+ROWS(3,1)+`<div style="font:800 52px/1.2 P;text-align:center;margin:6px 0 16px">₹ ______ मिळाले</div>`+ROWS(2,2),{paper:AGED,aged:true,pin:CO,rot:-3,enter:'fade',din:.05});
  LBL(c(1),650,420,'2016 आधी',{bg:CO,size:62,sfx:'paper'});
  PAPER(l(2)-.1,1350,640,600,HD('स्वप्नातलं घर!',54)+SUBT('2 BHK · सर्व सुविधा',34)+HR+ROWS(2,3)+`<div style="font:800 40px/1.2 P;text-align:center;color:${CO}">ताबा: लवकरच</div>`,{paper:AGED,aged:true,pin:CO,rot:2.5,sfx:'swoosh',sfxv:.3});
  BPHOTO(l(3)-.1,9999,650,1450,560,'R1.jpg',{ratio:.82,rot:-1.5,sfx:''});
  { const mo=['जाने','फेब्रु','मार्च','एप्रि','मे','जून'];const t0=c(3);
    _B({t0:l(3)+.1,t1:9999,x:650,y:1930,w:640,enter:'up',din:.35,html:`<div style="display:flex;gap:10px;justify-content:center">${mo.map((m,i)=>`<div style="position:relative;background:${AGED};padding:10px 12px 6px;border-radius:6px;font:700 30px/1 P;color:${INK};box-shadow:0 8px 14px rgba(70,45,20,.2)">${m}<svg class="x${i}" viewBox="0 0 10 10" style="position:absolute;inset:0;width:100%;height:100%;opacity:0"><path d="M1 1L9 9M9 1L1 9" stroke="${CO}" stroke-width="1.2"/></svg></div>`).join('')}</div>`,
      draw:showAt('.x',mo.map((m,i)=>t0+i*.16))});
    sfx(t0,'pen',.4);}
  { const P=PAPER(l(4)-.1,1400,1480,640,HD('Flat चा नकाशा',40)+`<div style="margin-top:14px">${PLAN('super')}</div>`,{paper:AGED,aged:true,pin:CO,rot:.8,sfx:''});
    P.draw=showAt('.sh',[Q('जिना',l(5)),Q('lobby',l(5)),Q('भिंती',l(5))]);
    LBL(c(4),1400,1110,'super built-up',{bg:CO,sfx:'pen'});
    LBL(c(5),1400,1860,'+ ₹ तुमच्या किंमतीत',{bg:INK,size:50});}
  PAPER(l(6)-.1,2100,1700,460,HD('ताबा तारीख',44)+HR+`<div style="font:800 64px/1.2 P;text-align:center">__ / __ / ____</div>`+ROWS(2,5),{paper:AGED,aged:true,pin:CO,rot:2,sfx:''});
  BSTAMP(c(6),9999,2275,1830,'?',{w:200,size:150,col:CO,rot:8,fx:false});sfx(c(6),'stamp',.45);
  PAPER(l(7)-.1,2050,980,480,HD('दुसरा project',46,CO)+HR+ROWS(3,6),{paper:AGED,aged:true,pin:CO,rot:-2,sfx:''});
  BSTRING(l(7)+.1,[760,560],[2050,800],{col:CO,persist:true,dur:1.1,sfx:false});
  LBL(c(7),2050,1250,'तुमचे पैसे →',{bg:CO,size:50,sfx:'swoosh'});
  { const st=[[-30,20,-4],[18,-10,3],[0,0,-1]].map(([dx,dy,r])=>`<div style="position:absolute;inset:0;transform:translate(${dx}px,${dy}px) rotate(${r}deg);background:${AGED};border-radius:6px;box-shadow:0 10px 18px rgba(70,45,20,.2)"></div>`).join('');
    _B({t0:l(8)-.1,t1:9999,x:1400,y:2250,w:620,enter:'zoom',din:.45,html:`<div style="position:relative;height:440px">${st}<div style="position:absolute;inset:0;padding:40px">${HD('ग्राहक तक्रार',48)}${SUBT('Court केस फाइल',32)}${HR}${ROWS(4,7)}</div></div>`});
    LBL(c(8),1400,2530,'वर्षानुवर्षं',{bg:CO,sfx:'paper'});}

  // ================= B · कायदा (crisp white, green) =================
  PAPER(l(9)-.1,2900,820,680,HD('स्थावर संपदा (विनियमन व विकास) अधिनियम, 2016',40)+SUBT('Real Estate (Regulation and Development) Act',28)+HR+ROWS(2,8)+`<div class="rr" style="background:linear-gradient(rgba(255,214,64,.7),rgba(255,214,64,.7)) no-repeat 0 60%/0% 78%;position:relative;display:inline-block;left:50%;transform:translateX(-50%);font:900 96px/1.1 P;color:${GR};padding:0 18px">RERA</div>`+ROWS(2,9),{rot:1,sfx:'',marks:[['.rr',c(10)]]});
  BSTAMP(c(9),9999,3090,1170,'संसद<br>मंजूर',{w:280,size:54,col:GR,rot:-8});
  
  BCARD(l(11)-.1,9999,2850,1600,520,'1 मे 2017',['RERA पूर्ण लागू'],{band:GR,rot:-1.5,sfx:''});
  LBL(c(11),2850,1830,'लागू ✓',{sfx:'pop'});
  BSTRING(l(12),[2850,1700],[2900,2080],{col:GR,persist:true,dur:.6,sfx:false});
  BCARD(l(12)+.3,9999,2900,2250,560,'MahaRERA',['महाराष्ट्र · नोंदणी सुरू'],{band:GR,rot:1.5,sfx:''});
  LBL(c(12),2900,2480,'1 मे 2017 पासून',{size:48,sfx:'swoosh'});

  // ================= C · सहा बदल (grid 3 x 2) =================
  const CX=[600,1700,2800],CY=[3150,4150];
  const NUM=(i)=>`<div style="width:92px;height:92px;border-radius:50%;background:${GR};color:#fff;font:900 56px/92px P;text-align:center;box-shadow:0 10px 18px rgba(0,0,0,.2)">${i}</div>`;
  const PL=[14,18,21,22,24,28];
  for(let i=0;i<6;i++){const x=CX[i%3],y=i<3?CY[0]:CY[1];
    _B({t0:c(13)+i*.1,t1:l(PL[i])+.3,x,y,w:600,enter:'pop',din:.35,z:8,dout:.25,html:`<div style="height:440px;background:#E7CFA0;border-radius:10px 10px 8px 8px;box-shadow:0 18px 30px rgba(70,45,20,.22);display:flex;align-items:center;justify-content:center;font:900 240px/1 P;color:${GR}">${i+1}</div>`});
    _B({t0:l(PL[i])-.1,t1:9999,x:x-290,y:y-300,w:92,enter:'pop',din:.3,z:50,html:NUM(i+1)});}
  BLABEL(c(13),l(14)+.6,1700,2700,'6 बदल',{size:150,bg:GR,rot:-1.5,sfx:'swoosh',sfxv:.35,dout:.3});
  // 1 नोंदणी
  PAPER(l(14)-.1,600,3150,640,HD('नोंदणी प्रमाणपत्र',46)+SUBT('MahaRERA',30)+HR+ROWS(2,10)+`<div style="font:700 34px/1.3 P;margin:2px 0 16px">Plot &gt; 500 sq m · किंवा 8+ flats</div>`+ROWS(1,11)+`<div class="no" style="background:linear-gradient(rgba(255,214,64,.7),rgba(255,214,64,.7)) no-repeat 0 60%/0% 78%;font:800 36px/1.3 P;margin:2px 0 16px;color:${GR}">नोंदणी क्रमांक: P ________</div>`+ROWS(1,12),{rot:-1,sfx:'',marks:[['.no',c(16)]]});
  LBL(c(14),600,2780,'500 sq m',{size:60});
  LBL(c(15),600,3560,'8+ flats',{size:60});
  
  PAPER(l(17)-.1,1150,3450,360,HD('जाहिरात',40)+HR+HD('विक्री',40),{rot:2,pin:CO,tag:false,sfx:''});
  BMARK('strike',Q('जाहिरात',l(17)),9999,1150,3395,250,40,{col:CO,sw:12,sfx:false});
  BMARK('strike',c(17),9999,1150,3505,250,40,{col:CO,sw:12,sfx:false});sfx(c(17),'pen',.35);
  // 2 पैसा 70%
  PAPER(l(18)-.1,1700,3150,640,HD('खरेदीदारांचे पैसे',46)+HR+`<div style="display:flex;height:90px;border-radius:10px;overflow:hidden;border:3px solid ${INK}"><div class="b70" style="width:0;background:${GR}"></div><div style="flex:1;background:#eee6d6"></div></div>`+ROWS(2,13),{rot:.5,sfx:''})
    .draw=(t,lt,oo)=>{oo.el.querySelector('.b70').style.width=(70*E.out(clamp((t-c(18))/.8)))+'%'};
  BCOUNT(c(18),9999,1700,3420,0,70,v=>v+'%',{size:110,bg:'#DCEFE3',col:GR});
  BCARD(l(19)-.1,9999,2250,3520,380,'वेगळं खातं',['🔒 फक्त हा project'],{band:GR,rot:2,sfx:''});
  sfx(c(19),'paper',.35);
  BSTRING(l(20),[2250,3380],[1760,2760],{col:GR,persist:true,dur:.9,sfx:false});
  BCARD(l(20)+.4,9999,1700,2720,520,'जमीन · बांधकाम',['याच project चे'],{band:GR,rot:-1,sfx:''});
  sfx(c(20),'swoosh',.3);
  // 3 carpet
  { const P=PAPER(l(21)-.1,2800,3150,640,HD('Carpet area',44)+`<div style="margin-top:14px">${PLAN('carpet')}</div>`,{rot:1,sfx:''});
    const tc=Q('carpet',l(21));P.draw=(t,lt,oo)=>{oo.el.querySelector('.rm').style.opacity=clamp((t-tc-.2)/.4)};
    LBL(c(21),2800,3520,'फक्त carpet वर',{size:54,sfx:'pen'});}
  // 4 advance
  PAPER(l(22)-.1,600,4150,640,HD('विक्रीचा करार',46)+SUBT('Agreement for Sale',30)+HR+ROWS(2,14)+`<div class="ag" style="background:linear-gradient(rgba(255,214,64,.7),rgba(255,214,64,.7)) no-repeat 0 60%/0% 78%;font:800 40px/1.3 P;margin:2px 0 16px;display:inline-block">लेखी · नोंदणीकृत</div>`+ROWS(2,15),{rot:-1,sfx:'',marks:[['.ag',c(22)]]});
  
  PAPER(l(23)-.1,1150,4420,360,HD('Advance',38)+HR+`<div style="font:900 80px/1 P;text-align:center">10%</div>`,{rot:2,tag:false,sfx:''});
  BSTAMP(c(23)+.45,9999,1160,4560,'कमाल',{w:240,size:52,col:GR,rot:-8});
  // 5 उशीर + व्याज
  { const months=12,due=6,t0=c(24);
    const P=PAPER(l(24)-.1,1700,4150,640,HD('ताबा उशिरा',46)+HR+`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${Array.from({length:months},(_,i)=>`<div class="m${i}" style="height:64px;border-radius:8px;background:${i<due?'#DCEFE3':'#eee6d6'};font:700 30px/64px P;text-align:center">${i+1}</div>`).join('')}</div>`,{rot:0,sfx:''});
    P.draw=(t)=>{for(let i=due;i<months;i++){P.el.querySelector('.m'+i).style.background=t>t0+(i-due)*.12?'#ffd2cb':'#eee6d6'}};
    LBL(c(24),1700,3880,'उशीर',{bg:CO,size:58,sfx:'pen'});
    LBL(c(25),1700,4450,'दर महिन्याला व्याज',{size:50});}
  PAPER(l(26)-.1,2250,4420,380,HD('Refund',40)+HR+`<div style="font:800 36px/1.3 P;text-align:center">पूर्ण पैसे<br>+ व्याज</div>`,{rot:-2,tag:false,sfx:''});
  sfx(c(26),'paper',.35);
  PAPER(l(27)-.1,1700,4800,640,HD('व्याजदर (महाराष्ट्र)',40)+HR+`<div style="font:700 38px/1.3 P;text-align:center">SBI सर्वात जास्त MCLR<br><span style="font:900 64px/1.4 P;color:${GR}">${RINGSPAN('+ 2%','r2')}</span></div>`,{rot:1,tag:false,sfx:'',rings:[['.r2',c(27)]]});
  // 6 दोष
  BCARD(l(28)-.1,9999,2800,4050,560,'बांधकामातील दोष',['ताबा मिळाल्यावर'],{band:GR,rot:-1,sfx:''});
  BSTAMP(c(28),9999,2980,4250,'5 वर्षं',{w:330,size:70,col:GR,rot:-7});
  BPHOTO(l(29)-.1,9999,2800,4800,500,'R2.jpg',{ratio:.82,rot:1.5,sfx:''});
  { const t0=c(29);
    _B({t0:t0-.02,t1:9999,x:2860,y:4770,w:900,enter:'fade',din:.01,z:36,html:`<svg viewBox="-450 -450 900 900" width="900" height="900" style="overflow:visible;display:block"><path class="e" d="M 0 -95 A 255 95 0 1 0 1 -95" transform="rotate(-62)" fill="none" stroke="${CO}" stroke-width="13" stroke-linecap="round" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1"/><g class="ar" style="opacity:0"><path class="a" d="M 300 360 L 150 120" stroke="${CO}" stroke-width="14" stroke-linecap="round" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1"/><path d="M 150 120 L 218 140 M 150 120 L 156 191" stroke="${CO}" stroke-width="14" stroke-linecap="round" fill="none"/></g></svg>`,
      draw:(t,lt,oo)=>{const p=E.out(clamp((t-t0)/.5)),q=E.out(clamp((t-t0-.45)/.35));oo.el.querySelector('.e').style.strokeDashoffset=1-p;oo.el.querySelector('.a').style.strokeDashoffset=1-q;oo.el.querySelector('.ar').style.opacity=q>0?1:0}});
    sfx(t0,'pen',.35);
    LBL(t0+.5,3110,5200,'दोष',{bg:CO,size:56,sfx:false});}
  LBL(c(30),2830,5070,'30 दिवसांत · मोफत',{size:50});

  // ================= D · आज: आकडे =================
  BCARD(l(31)-.1,9999,600,5110,520,'डिसेंबर 2025',['MahaRERA चे आकडे'],{band:GR,rot:-1.5,sfx:'paper',sfxv:.35});
  BCOUNT(c(31)-.12,9999,600,5420,0,53000,v=>v.toLocaleString('en-IN')+'+',{size:110,bg:'#DCEFE3',col:GR,cap:'MahaRERA projects'});
  { const st=[[-24,16,-3],[14,-8,2],[0,0,0]].map(([dx,dy,r])=>`<div style="position:absolute;inset:0;transform:translate(${dx}px,${dy}px) rotate(${r}deg);background:${WHITE};border-radius:6px;box-shadow:0 10px 18px rgba(70,45,20,.18)"></div>`).join('');
    _B({t0:l(31)+.3,t1:9999,x:600,y:5670,w:560,z:15,enter:'up',din:.4,html:`<div style="position:relative;height:200px">${st}<div style="position:absolute;inset:0;padding:26px 30px">${ROWS(4,16)}</div></div>`});
    LBL(c(32),600,5810,'नोंदणी झालेले projects',{size:48,sfx:'paper'});}
  PAPER(l(33)-.1,1450,5400,600,HD('तक्रारी',50)+SUBT('MahaRERA कडे',30)+HR+ROWS(4,17),{rot:1,sfx:''});
  sfx(c(33),'paper',.35);
  { const t0=c(34);
    _B({t0:l(34)-.1,t1:9999,x:1450,y:6000,w:640,enter:'zoom',din:.4,html:`<div style="background:${WHITE};padding:30px;border-radius:8px;box-shadow:0 20px 32px rgba(70,45,20,.22)"><div style="display:flex;height:100px;border-radius:10px;overflow:hidden;border:3px solid ${INK}"><div class="b79" style="width:0;background:${CO}"></div><div style="flex:1;background:#DCEFE3"></div></div><div style="display:flex;justify-content:space-between;margin-top:14px;font:700 30px/1.2 P"><span style="color:${CO}">RERA आधीचे projects</span><span style="color:${GR}">नंतरचे</span></div></div>`,
      draw:(t,lt,oo)=>{oo.el.querySelector('.b79').style.width=(79*E.out(clamp((t-t0)/.7)))+'%'}});
    BSTAMP(t0+.05,9999,1450,5770,'79%',{w:300,size:96,col:CO,rot:-4});}
  BPHOTO(l(35)-.1,9999,600,6300,560,'R3.jpg',{ratio:.82,rot:-2,sfx:'paper',sfxv:.3});
  LBL(c(35),600,6670,'आजही अडकतात',{bg:CO,size:50,sfx:false});
  PAPER(l(36)-.1,1450,6600,520,HD('MahaRERA',48,GR)+SUBT('तक्रार इथे करा',32)+`<div style="margin:20px auto 4px;width:170px;height:230px;border:10px solid ${GR};border-radius:12px 12px 0 0;position:relative;background:#DCEFE3"><div style="position:absolute;right:18px;top:110px;width:22px;height:22px;border-radius:50%;background:${GR}"></div></div>`,{rot:-1,sfx:''});
  LBL(c(36),1450,6900,'एक दार',{size:60,sfx:'swoosh'});

  // ================= E · तुम्ही काय कराल =================
  BPHOTO(l(37)-.1,9999,2560,5750,600,'R4.jpg',{ratio:.82,rot:1.5,cap:'Flat ची जाहिरात',sfx:'swoosh',sfxv:.3});
  { const R=rnd(5);let q='';for(let y=0;y<9;y++)for(let x=0;x<9;x++){const fin=(x<3&&y<3)||(x>5&&y<3)||(x<3&&y>5);if(fin?((x%3!==1||y%3!==1)&&!(x%6===1&&y%6===1))||(x%3===1&&y%3===1):R()>.5)q+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
    PAPER(l(38)-.1,3120,5760,360,HD('MahaRERA',40,GR)+`<div style="margin:14px auto 10px;width:250px"><svg viewBox="0 0 9 9" width="100%" style="display:block" fill="${INK}">${q}</svg></div><div style="font:700 30px/1.25 P;text-align:center">नोंदणी क्रमांक<br>P ________</div>`,{rot:2,pin:GR,tag:true,pad:.08,sfx:''});
    LBL(c(38),2980,6170,'MahaRERA नंबर तपासा',{size:46,sfx:'pop'});}
  { const tk=[Q('नोंदणी',l(39)),Q('तारीख',l(39)),Q('बांधकाम',l(39))],labels=['नोंदणी','ताबा तारीख','बांधकाम किती'];
    _B({t0:l(39)-.1,t1:9999,x:2800,y:6700,w:380,enter:'up',din:.4,html:`<div style="background:#1f2a26;border-radius:46px;padding:22px 16px;box-shadow:0 24px 36px rgba(0,0,0,.3)"><div style="background:#fff;border-radius:30px;padding:26px 20px 30px"><div style="font:800 30px/1.2 P;color:${GR};text-align:center;margin-bottom:16px">MahaRERA</div>${labels.map((s,i)=>`<div style="display:flex;align-items:center;gap:12px;margin:12px 0;font:700 32px/1.2 P;color:${INK}"><span class="k${i}" style="opacity:0;display:inline-block;width:46px;height:46px;border-radius:50%;background:${GR};color:#fff;text-align:center;font:900 32px/46px P">✓</span>${s}</div>`).join('')}</div></div>`,
      draw:showAt('.k',tk)});
    tk.forEach(t=>sfx(t,'pop',.3));}

  // ================= pull-back + CTA (screen-fixed, same peach world) =================
  A({t0:c(40),t1:END+1,x:540,y:330,w:960,enter:'up',float:0,z:650,sfx:'swoosh',sfxv:.3,
     html:`<div style="text-align:center"><span style="display:inline-block;background:#fff;color:${INK};font:800 60px/1 P;padding:22px 36px 16px;border-radius:999px;box-shadow:0 14px 30px rgba(70,45,20,.3)">RERA: 2016 आधी <span style="display:inline-block;background:${GR};color:#fff;padding:8px 18px 4px;border-radius:999px">vs नंतर</span></span></div>`});
  A({t0:c(40)-.2,t1:END+1,x:540,y:960,w:1080,enter:'fade',din:.5,float:0,z:60,html:`<div style="height:1920px;background:rgba(243,230,214,.82)"></div>`});
  { const pts=[['नोंदणी','500 sq m / 8+ flats'],['70%','वेगळ्या खात्यात'],['Carpet','वरच विक्री'],['10%','करारापूर्वी कमाल advance'],['उशीर','व्याज किंवा refund'],['5 वर्षं','दोष मोफत दुरुस्त']];
    pts.forEach(([a,b],i)=>A({t0:c(40)+.15+i*.16,t1:END+1,x:540,y:560+i*118,w:900,enter:'up',din:.35,float:0,z:645,sfx:i===0?'pop':'',sfxv:.35,
      html:`<div style="display:flex;align-items:center;gap:22px;background:#fff;border-radius:22px;padding:16px 26px 12px;box-shadow:0 10px 24px rgba(70,45,20,.18)"><span style="flex:none;width:64px;height:64px;border-radius:50%;background:${GR};color:#fff;font:900 38px/64px P;text-align:center">${i+1}</span><span style="font:800 44px/1.2 P;color:${GR};min-width:190px">${a}</span><span style="font:700 38px/1.2 P;color:${INK}">${b}</span></div>`}));
    A({t0:c(40)+1.2,t1:END+1,x:540,y:1290,w:900,enter:'pop',din:.35,float:0,z:645,sfx:'',html:`<div style="text-align:center"><span style="display:inline-block;background:${CO};color:#fff;font:800 42px/1 P;padding:20px 30px 14px;border-radius:999px">Flat घेण्याआधी MahaRERA नंबर तपासा</span></div>`});}
  FOLLOW_FLIP(L[40]-.05,END+1,c(41),{y:1450,col:GR});
  A({t0:L[40]+.2,t1:END+1,x:540,y:1660,w:980,enter:'fade',din:.4,float:0,z:640,html:`<div style="text-align:center"><span style="display:inline-block;background:rgba(255,255,255,.92);border-radius:16px;padding:12px 20px;font:600 22px/1.5 P;color:${INK}">RERA Act 2016 (कलम 3, 4, 13, 14, 18) · MahaRERA Rules 2017 (नियम 18) · आकडे: MahaRERA, सप्टें-डिसें 2025 · माहितीसाठी, कायदेशीर सल्ला नाही</span></div>`});

  // one sound per beat: nothing within 0.15 s of another (the stronger one stays)
  {const PRI={stamp:3,impact:3,thud:2,click:2,swoosh:1.5};const k=[];
   for(const x of SFX.filter(s=>s.type).slice().sort((a,b)=>a.t-b.t)){const z=k[k.length-1];if(z&&x.t-z.t<.15){if((PRI[x.type]||1)>(PRI[z.type]||1))k[k.length-1]=x}else k.push(x)}
   SFX.length=0;SFX.push(...k);}
}
