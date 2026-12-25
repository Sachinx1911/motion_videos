// reel_flat_2027 "2027 मध्ये flat स्वस्त होणार का?": house page, two white panels: top = विक्री / picture, bottom = दर / number. Helpers: art.js. Cues: cues.js (voice start - 0.12 s).
const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
const LOGO='a/logo_gold.png';
BOKEH_ON=t=>0;
function buildScenes(){
const VOEND=63.56,END=66;window.END=END;
const LEAD=.12;
const q=(ph,after=0)=>Q(ph,after-.01)-LEAD;      // cue of a phrase, first match at or after `after` seconds
const wi=(ph,after=0)=>WT.indexOf(Q(ph,after-.01));

// ---------- timed parts (same system as reel_buyer_terms) ----------
const G=(t,inner,k='soft',d=.5,out=0,tag='g')=>`<${tag} class="an" data-t="${t.toFixed(3)}" data-k="${k}" data-d="${d}" data-o="${out||0}"${tag==='span'?' style="display:inline-block"':''}>${inner}</${tag}>`;
const FNS=[];const MV=(fn,inner,org='50% 50%')=>{FNS.push(fn);return `<g class="mv" data-f="${FNS.length-1}" data-org="${org}">${inner}</g>`}; // fn(t) -> {x,y,r,o,s,sy}
const span=(t,a,b)=>E.inout(clamp((t-a)/(b-a)));
function anim(t,lt,o){
  if(!o.parts)o.parts=[...o.el.querySelectorAll('.an,.mv')].map(e=>{const p={e,k:e.dataset.k,t:+e.dataset.t,d:+e.dataset.d,o:+e.dataset.o,f:e.dataset.f};e.style.transformBox='fill-box';
    e.style.transformOrigin=e.dataset.org||(p.k==='growY'?'50% 100%':p.k==='growX'?'0 50%':'50% 50%');if(p.k==='line')p.l=[...e.querySelectorAll('path,line')].map(x=>[x,x.getTotalLength()]);return p});
  for(const p of o.parts){const s=p.e.style;
    if(p.f!==undefined){const m=FNS[+p.f](t),k=m.s===undefined?1:m.s;s.transform=`translate(${m.x||0}px,${m.y||0}px) rotate(${m.r||0}deg) scale(${k},${k*(m.sy===undefined?1:m.sy)})`;s.opacity=m.o===undefined?1:m.o;continue}
    const u=clamp((t-p.t)/p.d),e=E.out(u);let op=clamp(u*2.2),tr='none';
    if(p.k==='soft')tr=`translateY(${(1-e)*26}px)`;else if(p.k==='right')tr=`translateX(${(1-e)*-60}px)`;
    else if(p.k==='scale')tr=`scale(${.78+.22*e})`;else if(p.k==='growY')tr=`scaleY(${Math.max(.001,E.inout(u))})`;else if(p.k==='growX')tr=`scaleX(${Math.max(.001,E.inout(u))})`;
    else if(p.k==='wipe')s.clipPath=u<1?`inset(-20px ${(1-E.inout(u))*100}% -20px -20px)`:'none';
    else if(p.k==='line')for(const [x,L] of p.l){x.style.strokeDasharray=L;x.style.strokeDashoffset=L*(1-E.inout(u))}
    if(p.o)op*=1-clamp((t-p.o)/.25);
    s.transform=tr;s.opacity=op}
}
const pop=(t,v=.35)=>sfx(t+.04,'pop_ui',v);
const HU=o=>A(Object.assign({parent:document.getElementById('hud'),float:0,cls:'noshadow',exit:'fade',dout:.3},o));
// panel contents. P1 = top 1000 x 650 at (40,190); P2 = bottom 780 x 640 at (60,880)
const P1=(t0,t1,html)=>A({t0,t1,x:540,y:515,w:1000,z:32,enter:'fade',din:.25,exit:'fade',dout:.14,float:0,cls:'noshadow',draw:anim,html:`<div style="position:relative;width:1000px;height:650px">${SVG(html,1000,650)}</div>`});
const P2=(t0,t1,html)=>A({t0,t1,x:450,y:1200,w:780,z:32,enter:'fade',din:.25,exit:'fade',dout:.14,float:0,cls:'noshadow',draw:anim,html:`<div style="position:relative;width:780px;height:640px">${SVG(html,780,640)}</div>`});
const SRC=(x,y,s,a='middle')=>T(x,y,28,s,C.mid,600,a);
const CHIP=(x,y,w,txt,col,fg='#fff',s=46)=>`<rect x="${x}" y="${y}" width="${w}" height="80" rx="40" fill="${col}"/>${T(x+w/2,y+57,s,txt,fg)}`;
// two columns on a base line: column 2 starts equal to column 1 and moves to v2 (percent of v1) between ta and tb
const COLS=(x,base,h,col,light,l1,l2,v2,t0,ta,tb)=>`<path d="M${x-20} ${base} H${x+370}" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
  ${G(t0,`<rect x="${x}" y="${base-h}" width="150" height="${h}" rx="10" fill="${light}" ${SO}/>`,'growY',.45)}${T(x+75,base+48,36,l1,C.mid)}
  <path d="M${x} ${base-h} H${x+350}" stroke="${C.grey}" stroke-width="5" stroke-dasharray="14 11"/>
  ${G(t0+.1,MV(t=>({sy:lerp(1,v2/100,span(t,ta,tb))}),`<rect x="${x+200}" y="${base-h}" width="150" height="${h}" rx="10" fill="${col}" ${SO}/>`,'50% 100%'),'growY',.45)}${T(x+275,base+48,36,l2,C.ink)}`;

// homes sold: 6 x n small houses, the last `off` of them turn grey between ta and tb
const HOMES=(rows,off,t0,ta,tb)=>[...Array(rows*6)].map((_,i)=>{const x=60+(i%6)*112,y=(rows===3?110:60)+Math.floor(i/6)*(rows===3?150:136),k=i-(rows*6-off);return G(t0+i*.02,HOUSE(x,y,'on'),'fade',.25,k>=0?ta+(tb-ta)*k/off:0)+(k>=0?G(ta+(tb-ta)*k/off,HOUSE(x,y,'off'),'fade',.25):'')}).join('');

// ---------- anchors ----------
const D1=q('दिल्ली परिसरात'),D2=q('पण दिल्ली'),MN=q('म्हणजे विक्री'),NM=q('नवी मुंबईत'),JS=q('पण जुलै'),GR=q('ग्राहक'),TK=q('तीन कारणं'),R1=q('एक दर'),R2=q('दोन AI'),R3=q('तीन कर्ज'),OC=q('ऑक्टोबरपासून'),
 PL=q('पन्नास लाखांच्या'),M5=q('म्हणजे फ्लॅट'),MG=q('मग स्वस्त'),JA=q('जाहिरातीत'),TB=q('टेबलावर'),CO=q('कोरोनात'),SD=q('सरासरी'),SM=q('पण समोर'),Y7=q('दोन हजार सत्तावीसचे'),MH=q('म्हणून आधी'),TU=q('तुम्ही थांबणार'),CM=q('कमेंटमध्ये'),FA=q('आणि आमच्या');

// ---------- page, logo plate, chips, two panels ----------
A({t0:-1,t1:END+1,x:540,y:960,w:1080,z:1,enter:'fade',din:.01,float:0,cls:'noshadow',html:`<div style="position:relative;width:1080px;height:1920px">${PAGE()}</div>`});
HU({t0:-1,t1:VOEND+.2,x:161,y:108,w:250,z:40,enter:'fade',din:.01,html:`<div style="height:92px;box-sizing:border-box;background:#fff;border:2px solid ${C.champ};border-radius:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(20,33,61,.08)"><img src="${LOGO}" style="height:66px"></div>`});
[['विक्री की दर?',D1,GR,C.sale],['तीन कारणं',TK,M5,C.ink],['EMI तेवढाच',M5,MG,C.red],['सूट कुठे?',MG,Y7,C.ok],['आधी हे बघा',MH,TU,C.ink]].forEach(([s,a,b,col])=>HU({t0:a,t1:b+.1,x:860,y:108,w:360,z:41,enter:'fade',din:.3,html:`<div style="height:72px;border-radius:36px;background:${col};color:#fff;display:flex;align-items:center;justify-content:center;${F(800,42)}">${s}</div>`}));
const box=(x,y,w,h)=>A({t0:-1,t1:VOEND+.15,x,y,w,z:30,enter:'fade',din:.01,exit:'fade',dout:.3,float:0,cls:'noshadow',html:`<div style="height:${h}px;box-sizing:border-box;background:#fff;border:3px solid ${C.champ};border-radius:34px;box-shadow:0 14px 34px rgba(20,33,61,.12)"></div>`});
box(540,515,1000,650);box(450,1200,780,640);

// ---------- captions: spoken word turns dark, one line at a time ----------
{const LN=[['दिल्ली परिसरात विक्री',D1],['17%|2 घटली.',q('सतरा')],['पण दिल्ली शहरात दर?',D2],['17%|2 !वाढले!',q('सतरा',D2)],['म्हणजे विक्री घटली,',MN],['की दर पडतातच असं !नाही.',q('की दर')],['नवी मुंबईत वर्षभरात',NM],['दर 4%|2 वाढले.',q('दर चार')],['पण जुलै ते सप्टेंबर?',JS],['वाढ शून्य.',q('वाढ शून्य')],['ग्राहक का थांबलाय?',GR],['तीन कारणं.',TK],
 ['एक, दर आधीच खूप वाढलेत.',R1],['दोन, AI मुळे IT मध्ये',R2],['नोकरीची !धास्ती.',q('नोकरीची')],['तीन, कर्ज !महाग.',R3],['ऑक्टोबरपासून RBI ने',OC],['रेपो रेट पाऊण टक्का वाढवला.',q('रेपो')],['₹50|1 लाखांच्या कर्जावर,',PL],['EMI महिन्याला साधारण',q('EMI महिन्याला')],['₹2,300|3 रुपयांनी !जास्त.',q('दोन हजार तीनशे')],
 ['म्हणजे फ्लॅट 5%|2 स्वस्त झाला,',M5],['तरी EMI जवळपास !तेवढाच!',q('तरी EMI')],['मग स्वस्त फ्लॅट मिळतो कुठे?',MG],['जाहिरातीत !नाही,',JA],['टेबलावर.',TB],['कोरोनात, मुंबईत विक्री',CO],['45%|2 पडली.',q('पंचेचाळीस')],['सरासरी दर उतरले',SD],['फक्त 3%|2',q('फक्त तीन')],['पण समोर बसून बोलणाऱ्यांना,',SM],['8|1 ते 18%|2 सूट मिळाली.',q('आठ ते')],
 ['2027|3 चे|0 दर आज',Y7],['कोणीच खात्रीने सांगू शकत !नाही.',q('कोणीच')],['म्हणून आधी तीन गोष्टी बघा.',MH],['नोकरीची खात्री,',q('नोकरीची',MH)],['वाढणारा EMI,',q('वाढणारा')],['आणि बिल्डरची शेवटची किंमत.',q('आणि बिल्डरची')],['तुम्ही थांबणार, की घेणार?',TU],['कमेंटमध्ये लिहा,',CM],['आणि आमच्या पेजला फॉलो करा!',FA]];
 const L=LN.map(([tx,t0])=>{let i=WT.reduce((b,x,k)=>Math.abs(x-LEAD-t0)<Math.abs(WT[b]-LEAD-t0)?k:b,0);const ws=tx.split(' ').map(w=>{const m=w.split('|'),red=m[0][0]==='!',n=m[1]===undefined?1:+m[1],o={tx:red?m[0].slice(1):m[0],red,t:(n?WT[i]:WT[i-1])-.05};i+=n;return o});return {ws,t0,fs:tx.replace(/[|!]\d?/g,'').length>27?48:56}});
 window.CAPL=L;
 A({t0:D1,t1:VOEND+.1,x:450,y:1622,w:780,z:50,enter:'fade',din:.2,exit:'fade',dout:.2,float:0,cls:'noshadow',html:'<i></i>',draw:(t,lt,o)=>{let l=L[0];for(const x of L)if(t>=x.t0)l=x;
  const h=l.ws.map(w=>`<span style="color:${t>=w.t?(w.red?C.red:C.ink):'#A9B1BC'}">${w.tx}</span>`).join(' ').replace(/2027<\/span> <span/,'2027</span><span');
  if(h!==o.lc){o.lc=h;o.inner.innerHTML=`<div class="capline" style="text-align:center;white-space:nowrap;${F(800,l.fs)};line-height:80px;height:80px;background:#fff;border:3px solid ${C.champ};border-radius:28px;padding:12px 0 8px">${h}</div>`}}})}

// ---------- 1 hook: 2027, a flat, its price tag ----------
{const fl=q('फ्लॅट'),sw=q('स्वस्त'),hk=q('होणार');
 P1(-1,D1+.05,`<path d="M40 600 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M60 600 q60 -56 120 0 M800 600 q70 -70 150 0" fill="#BFE3C8" ${SO}/>${TOWER(110,150,220,450,6,{lit:[1,5,9,12,16]})}${TOWER(400,300,150,300,4,{cap:C.champ,lit:[2,7],win:'#C9D8EA'})}
  ${N(740,250,190,'2027')}
  ${MV(t=>({r:t<sw?4*Math.sin(t*2.2):lerp(0,-3,span(t,sw,sw+.4)),y:lerp(0,46,span(t,sw,hk+.1))}),`<g transform="translate(745 380)">${TAG(250,170,C.sun,N(0,128,104,'₹'))}</g>`,'50% 0%')}`);
 P2(-1,D1+.05,`${COUPLE(246,322,.66,0)}<path d="M40 632 H740" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${G(fl,T(230,152,124,'फ्लॅट',C.sale),'soft',.35)}${G(sw,T(540,152,124,'स्वस्त',C.ok),'soft',.35)}${G(hk,T(390,298,124,'होणार का?',C.ink),'soft',.35)}`);
 pop(fl,.3);pop(sw,.35)}
// ---------- 1b Delhi: sales -17 (top), price +17 (bottom) ----------
{const v=q('विक्री'),s1=q('सतरा'),g=q('घटली'),d=q('दर',D2),s2=q('सतरा',D2),w=q('वाढले',D2);
 P1(D1,MN+.05,`${CHIP(40,36,390,'दिल्ली परिसर',C.ink)}${G(v,T(130,250,110,'विक्री',C.sale,800,'start'),'soft',.35)}${COLS(570,540,400,C.sale,C.saleL,'2025','2026',83,v,s1,g+.3)}
  ${G(s1,N(256,436,156,'-17%',C.sale),'scale',.35)}${SRC(250,520,'Knight Frank, Jul-Sep, घरांची संख्या')}`);
 P2(D1,D2+.05,HOMES(3,3,v,s1,g+.3));
 P2(D2,MN+.05,`${CHIP(36,32,320,'दिल्ली शहर',C.ink)}${G(d,T(60,250,110,'दर',C.rateD,800,'start'),'soft',.35)}${COLS(390,540,342,C.rate,C.rateL,'2025','2026',117,d,s2,w+.3)}
  ${G(s2,N(195,440,128,'+17%',C.red),'scale',.35)}${SRC(195,510,'प्रति sq ft, Jul-Sep')}`);
 pop(s1,.4);pop(s2,.45)}
// ---------- 2 sales down does not mean price down ----------
{const g=q('घटली',MN),k=q('की दर'),p=q('पडतातच'),n=q('नाही',MN);
 P1(MN,NM+.05,`${T(330,250,150,'विक्री',C.sale)}${G(g,ARR(760,330,430,C.sale,-1),'soft',.4)}${G(g,T(330,440,120,'घटली',C.ink),'soft',.35)}`);
 P2(MN,NM+.05,`<g transform="translate(590 310)"><path d="M-26 -200 H26 V138 H66 L0 200 L-66 138 H-26z" fill="none" stroke="${C.grey}" stroke-width="5" stroke-dasharray="14 11"/></g>${G(k,T(230,240,150,'दर',C.rateD),'soft',.35)}${G(p,`<g opacity=".9">${ARR(590,310,400,C.rate,-1)}</g>`,'soft',.4)}${G(p,T(230,400,110,'पडतात',C.ink),'soft',.35)}${G(n,NO(590,310,112),'scale',.35)}${G(n,T(230,540,96,'असं नाही',C.red),'soft',.35)}`);
 pop(g,.35);pop(n,.4)}
// ---------- 2b Navi Mumbai: +4 in a year, 0 in the last quarter ----------
{const v=q('वर्षभरात'),c=q('चार'),w=q('वाढले',NM),z=q('वाढ शून्य'),sn=q('शून्य');
 P1(NM,GR+.05,`${CHIP(40,34,330,'नवी मुंबई',C.ink)}<path d="M50 545 H950" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
  <g opacity=".5">${[[70,190],[170,120],[262,230],[380,150],[476,260],[590,180],[690,240],[800,140]].map(([x,h],i)=>`<rect x="${x}" y="${545-h}" width="80" height="${h}" fill="${i%2?C.saleL:'#E9EEF6'}" stroke="${C.grey}" stroke-width="3"/>`+[0,1].map(a=>[...Array(Math.floor(h/46))].map((_,f)=>`<rect x="${x+14+a*30}" y="${559-h+f*44}" width="20" height="22" fill="#fff" stroke="${C.grey}" stroke-width="2"/>`).join('')).join('')).join('')}</g>
  ${G(v,`<path d="M110 420 L620 220" fill="none" stroke="${C.rate}" stroke-width="18" stroke-linecap="round"/>`,'line',Math.max(.5,w-v+.2))}${G(JS+.2,`<path d="M620 220 H890" fill="none" stroke="${C.red}" stroke-width="18" stroke-linecap="round"/>`,'line',Math.max(.5,sn-JS))}
  ${G(v,`<circle cx="110" cy="420" r="17" fill="#fff" ${SO}/>`,'scale',.3)}${G(w,`<circle cx="620" cy="220" r="17" fill="#fff" ${SO}/>`,'scale',.3)}${G(sn,`<circle cx="890" cy="220" r="17" fill="#fff" ${SO}/>`,'scale',.3)}
  ${G(c,N(330,250,110,'+4%',C.rateD),'scale',.35)}${G(sn,N(800,170,110,'0%',C.red),'scale',.35)}${T(110,600,32,'Jul-Sep 2025',C.mid,600,'start')}${T(890,600,32,'Jul-Sep 2026',C.mid,600)}`);
 P2(NM,GR+.05,`${G(v,T(60,130,66,'वर्षभरात',C.mid,800,'start'),'soft',.35)}${G(c,N(60,290,170,'+4%',C.rateD,'start'),'soft',.35)}${G(JS,`<path d="M50 340 H730" stroke="${C.lgrey}" stroke-width="5"/>`,'growX',.4)}${G(q('जुलै'),T(60,430,66,'जुलै ते सप्टेंबर',C.mid,800,'start'),'soft',.35)}${G(sn,N(60,585,170,'0%',C.red,'start'),'soft',.35)}${G(JS+.1,SRC(735,600,'Knight Frank, प्रति sq ft','end'),'fade',.3)}`);
 pop(c,.35);pop(sn,.4)}
// ---------- 3 the buyer has stopped; three reasons ----------
{const ka=q('का थांबलाय'),th=q('थांबलाय'),ad=q('आधीच'),wa=q('वाढलेत'),ai=q('AI'),it=q('IT'),no=q('नोकरीची'),dh=q('धास्ती'),ka2=q('कर्ज',R3),mh=q('महाग');
 P1(GR,R1+.05,`<path d="M40 600 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${TOWER(620,120,240,480,6,{lit:[4,11]})}<g transform="translate(560 250) rotate(-3)">${TAG(150,120,C.sun,T(0,92,74,'₹',C.ink,800,'middle'))}</g>
  ${MV(t=>({x:lerp(-90,0,span(t,GR-.1,th))}),`<g transform="translate(150 106) scale(1.05)">${MAN('#E8743B',{mood:-1})}</g>`)}${G(ka,`<path d="M330 60 h120 a30 30 0 0 1 30 30 v80 a30 30 0 0 1 -30 30 h-80 l-40 34 v-34 a30 30 0 0 1 -30 -30 v-80 a30 30 0 0 1 30 -30z" fill="#fff" ${SO}/>${N(390,166,108,'?',C.red)}`,'scale',.35)}`);
 const row=(i,t,ta,s,col)=>{const y=40+i*195;return `${G(TK+i*.12,`<rect x="30" y="${y}" width="720" height="168" rx="26" fill="#F4F5F7"/><circle cx="116" cy="${y+84}" r="50" fill="${C.lgrey}"/>${N(116,y+106,60,i+1,'#7B8593')}`,'soft',.35)}${G(t,`<rect x="30" y="${y}" width="720" height="168" rx="26" fill="#fff" stroke="${col}" stroke-width="6"/><circle cx="116" cy="${y+84}" r="50" fill="${col}"/>${N(116,y+106,60,i+1,'#fff')}`,'fade',.25)}${G(ta,T(196,y+108,70,s,C.ink,800,'start'),'soft',.35)}`};
 P2(GR,TK+.1,`${G(ka,T(390,280,170,'का',C.ink),'soft',.3)}${G(th,T(390,480,170,'थांबलाय?',C.red),'soft',.35)}`);
 P2(TK,OC+.05,row(0,R1,ad,'दर आधीच वाढले',C.rateD)+row(1,R2,ai,'AI, IT ची धास्ती',C.sale)+row(2,R3,ka2,'कर्ज महाग',C.red));
 P1(R1,R2+.05,`<path d="M40 600 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${[[90,210,C.rateL],[370,330,'#FFDB7A'],[650,470,C.rate]].map(([x,h,col],k)=>G(ad+k*.28,`${TOWER(x,600-h,190,h,[3,4,6][k],{cap:col})}<g transform="translate(${x+250} ${600-h+70})">${TAG(110,96,col,T(0,78,60,'₹',C.ink,800,'middle'))}</g>`,'growY',.45)).join('')}${G(ad+.3,`<path d="M130 300 L560 90" fill="none" stroke="${C.red}" stroke-width="16" stroke-linecap="round"/>`,'line',.7)}${G(wa+.1,`<path d="M500 72 L570 85 L532 146" fill="none" stroke="${C.red}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`,'fade',.2)}`);
 P1(R2,R3+.05,`<path d="M40 590 H960" stroke="${C.woodD}" stroke-width="22" stroke-linecap="round"/><g transform="translate(90 90) scale(1.05)">${MAN(C.sale,{mood:-1})}</g>${LAPTOP(400,230,1.4,G(ai,`<rect x="96" y="36" width="138" height="138" rx="22" fill="${C.sale}" ${SO}/>${[0,1,2].map(k=>`<path d="M${128+k*37} 36 v-14 M${128+k*37} 174 v14 M96 ${68+k*37} h-16 M234 ${68+k*37} h16" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`).join('')}${N(165,128,74,'AI','#fff')}`,'scale',.35))}
  ${G(it,CHIP(560,60,180,'IT',C.ink,'#fff',50),'soft',.3)}${G(no,`<path d="M330 40 q0 -24 24 -24 h110 q24 0 24 24 v70 q0 24 -24 24 h-70 l-36 32 v-32 q-28 0 -28 -24z" fill="#fff" ${SO}/>${N(408,112,84,'?',C.red)}`,'scale',.35)}`);
 P1(R3,OC+.05,`${BANK(90,170,1.35)}${G(ka2,NOTES(620,540,4),'soft',.4)}${G(mh,`<g transform="translate(760 300)">${ARR(0,-60,250,C.red,1)}</g>`,'soft',.4)}<path d="M40 562 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`);
 pop(ka,.3);pop(R1,.4);pop(R2,.4);pop(R3,.4)}
// ---------- 3c repo rate steps ----------
{const rb=q('RBI'),rp=q('रेपो'),pa=q('पाऊण'),wv=q('वाढवला');
 const st=(x,h,l,v,t,col)=>G(t,`<rect x="${x}" y="${530-h}" width="230" height="${h}" rx="10" fill="${col}" ${SO}/>${N(x+115,510-h,76,v,C.ink)}`,'growY',.4)+T(x+115,585,38,l,C.mid);
 P1(OC,PL+.05,`${G(rb,CHIP(40,34,170,'RBI',C.ink),'soft',.3)}${G(rp,T(240,94,66,'रेपो रेट',C.ink,800,'start'),'soft',.3)}<path d="M50 530 H950" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${st(90,130,'सप्टेंबर','5.25%',OC,C.saleL)}${st(385,190,'ऑक्टोबर','5.50%',rp,'#F7B4B4')}${st(680,310,'डिसेंबर','6.00%',pa,C.red)}`);
 P2(OC,PL+.05,`${G(OC,BANK(188,150,1.35),'soft',.4,pa-.12)}${G(pa,N(390,330,210,'+0.75',C.red),'scale',.4)}${G(pa+.2,T(390,480,110,'पाऊण टक्का',C.ink),'soft',.35)}${G(wv,SRC(390,580,'RBI, 7 Oct आणि 4 Dec 2026'),'fade',.3)}`);
 pop(pa,.4)}
// ---------- 3d EMI on 50 lakh ----------
{const l=q('लाखांच्या'),em=q('EMI महिन्याला'),mz=q('महिन्याला'),d=q('दोन हजार तीनशे'),ja=q('जास्त');
 P1(PL,M5+.05,`${G(PL,NOTES(70,520,8),'soft',.45)}${G(PL,N(660,250,160,'₹50',C.ink),'soft',.35)}${G(l,T(660,390,120,'लाख कर्ज',C.ink),'soft',.35)}${T(660,500,42,'20 वर्षं',C.mid)}<path d="M40 552 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`);
 P2(PL,M5+.05,`${[140,284].map(y=>`<rect x="40" y="${y}" width="640" height="112" rx="18" fill="#fff" stroke="${C.grey}" stroke-width="5" stroke-dasharray="14 11"/>`).join('')}${G(em,T(40,96,84,'EMI',C.red,900,'start','P'),'soft',.35)}${G(mz,T(236,92,56,'महिन्याला',C.mid,800,'start'),'soft',.3)}
  ${G(em,`<rect x="40" y="140" width="640" height="112" rx="18" fill="${C.lgrey}" ${SO}/>${N(64,217,64,'₹39,519',C.ink,'start')}${T(656,214,42,'सप्टेंबर',C.mid,800,'end')}`,'growX',.45)}
  ${G(mz+.25,`<rect x="40" y="284" width="640" height="112" rx="18" fill="${C.redL}" ${SO}/>${N(64,361,64,'₹41,822',C.ink,'start')}${T(656,358,42,'आता',C.mid,800,'end')}`,'growX',.45)}${G(d,`<rect x="678" y="284" width="40" height="112" rx="18" fill="${C.red}" ${SO}/>`,'growX',.5)}
  ${G(d,N(390,530,120,'+₹2,300',C.red),'scale',.4)}${G(ja,SRC(390,600,'SBI सुरुवातीचा दर 7.25% → 8%, EMI साधारण'),'fade',.3)}`);
 sfx(PL+.05,'coin',.25);pop(d,.45)}
// ---------- 4 flat 5% cheaper, EMI the same ----------
{const p=q('पाच टक्के'),s=q('स्वस्त',M5),e=q('EMI',M5+1),j=q('जवळपास'),te=q('तेवढाच');
 P1(M5,MG+.05,`<path d="M40 600 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${TOWER(100,120,250,480,6,{lit:[3,8,13]})}${MV(t=>({y:lerp(0,70,span(t,p,s+.3)),r:0}),`<g transform="translate(680 170)">${TAG(420,250,C.sun,'')}</g>`,'50% 0%')}
  ${MV(t=>({y:lerp(0,70,span(t,p,s+.3))}),G(p,N(680,350,150,'-5%',C.ok),'scale',.35))}${G(s,T(680,570,92,'स्वस्त',C.ok),'soft',.35)}`);
 P2(M5,MG+.05,`<rect x="40" y="310" width="644" height="130" rx="18" fill="#fff" stroke="${C.grey}" stroke-width="5" stroke-dasharray="14 11"/>${T(40,100,84,'EMI',C.red,900,'start','P')}<rect x="40" y="140" width="640" height="130" rx="18" fill="${C.lgrey}" ${SO}/>${N(68,230,76,'₹39,519',C.ink,'start')}${T(656,224,40,'सप्टेंबर, ₹50 लाख',C.mid,800,'end')}
  ${G(j,`<rect x="40" y="310" width="644" height="130" rx="18" fill="${C.redL}" ${SO}/>${N(68,400,76,'₹39,731',C.ink,'start')}${T(656,394,40,'आता, ₹47.5 लाख',C.mid,800,'end')}`,'growX',.5)}${G(te,T(390,570,112,'तेवढाच!',C.red),'soft',.35)}`);
 pop(p,.35);pop(te,.4)}
// ---------- 5 where is the cheaper flat? not in the ad, at the table ----------
const TABLE=(x,y,s,t0)=>`<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(20 -300)">${MAN('#E8743B',{mood:1})}</g><g transform="translate(290 -276) scale(.92)">${MAN('#1F9D8A',{mood:1,long:1,inner:C.skin})}</g><g transform="translate(700 -300)">${MAN('#FFFFFF',{mood:0,tie:C.sale,hair:'#5B5F66'})}</g>
  <rect x="-10" y="150" width="980" height="44" rx="14" fill="${C.wood}" ${SO}/><path d="M50 194 v90 M910 194 v90" stroke="${C.woodD}" stroke-width="26" stroke-linecap="round"/><path d="M440 150 l34 -46 h170 l-24 46z" fill="${C.paper}" ${SO}/><path d="M490 122 h110 M482 136 h80" stroke="${C.grey}" stroke-width="6" stroke-linecap="round"/><g transform="translate(655 60) rotate(40)"><rect x="-8" y="0" width="16" height="86" rx="6" fill="${C.sale}" stroke="${C.ink}" stroke-width="4"/></g></g>`;
{const sw=q('स्वस्त',MG),mi=q('मिळतो'),ku=q('कुठे'),n=q('नाही',JA);
 P1(MG,CO+.05,`<path d="M230 440 V600 M770 440 V600" stroke="${C.woodD}" stroke-width="26" stroke-linecap="round"/><path d="M40 604 H960" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><rect x="90" y="50" width="820" height="400" rx="22" fill="${C.sale}" ${SO}/><rect x="112" y="72" width="776" height="356" rx="14" fill="#EAF1FB"/>${TOWER(150,170,150,256,4,{lit:[2,6]})}
  ${G(sw,T(600,220,130,'स्वस्त',C.ok),'soft',.35)}${G(sw+.2,T(600,370,130,'फ्लॅट',C.ink),'soft',.35)}${G(n,NO(790,430,96),'scale',.35)}`);
 P2(MG,JA+.1,`${COUPLE(249,341,.62,0)}<path d="M40 632 H740" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${G(mi,T(390,140,120,'मिळतो',C.ink),'soft',.35)}${G(ku,T(390,306,150,'कुठे?',C.red),'soft',.35)}`);
 P2(JA,TB+.1,`${T(390,300,130,'जाहिरातीत',C.ink)}${G(n,T(390,480,150,'नाही',C.red),'soft',.35)}`);
 P2(TB,CO+.05,`${TABLE(60,366,.69)}${G(TB,T(390,142,120,'टेबलावर',C.ok),'soft',.35)}`);
 pop(ku,.35);pop(n,.4);pop(TB,.4)}
// ---------- 6 Mumbai 2020: sales -45, price -3, at the table 8-18 ----------
{const mu=q('मुंबईत',CO),v=q('विक्री',CO),p=q('पंचेचाळीस'),pd=q('पडली'),d=q('दर',SD),u=q('उतरले'),f=q('फक्त तीन'),tn=q('तीन टक्के',SD),a=q('आठ ते'),at=q('अठरा'),su=q('सूट');
 P1(CO,SM+.05,`${G(mu,CHIP(40,36,270,'मुंबई',C.ink),'soft',.3)}${T(336,92,50,'कोरोना, 2020',C.mid,800,'start')}${G(v,T(130,250,110,'विक्री',C.sale,800,'start'),'soft',.35)}${COLS(570,540,400,C.sale,C.saleL,'2019','2020',55,v,p,pd+.3)}${G(p,N(262,436,146,'-45%',C.sale),'scale',.35)}${SRC(250,520,'Knight Frank, Jan-Jun')}`);
 P2(CO,SD+.05,HOMES(4,11,v,p,pd+.4));
 P2(SD,SM+.05,`${T(50,130,92,'सरासरी',C.ink,800,'start')}${G(d,T(50,250,110,'दर',C.rateD,800,'start'),'soft',.35)}${COLS(390,540,400,C.rate,C.rateL,'2019','2020',96.8,d,u,f+.4)}${G(tn,N(195,440,150,'-3%',C.rateD),'scale',.35)}`);
 P1(SM,Y7+.05,`${TABLE(70,340,.88)}${G(q('बोलणाऱ्यांना'),`<path d="M330 10 h150 a24 24 0 0 1 24 24 v36 a24 24 0 0 1 -24 24 h-110 l-40 26 v-26 a24 24 0 0 1 -24 -24 v-36 a24 24 0 0 1 24 -24z" transform="translate(-60 26)" fill="${C.okL}" ${SO}/><path d="M282 62 h150 M282 88 h100" stroke="${C.ok}" stroke-width="10" stroke-linecap="round"/>`,'scale',.35)}`);
 P2(SM,Y7+.05,`${MV(t=>({r:lerp(0,-2,span(t,a,at))}),`<g transform="translate(390 110)">${TAG(620,400,C.okL,'')}</g>`,'50% 0%')}${G(a,N(170,346,160,'8',C.ok),'scale',.35)}${G(q('ते अठरा'),T(274,338,80,'ते',C.ink),'soft',.3)}${G(at,N(500,346,152,'18%',C.ok),'scale',.35)}${G(su,T(390,470,110,'सूट',C.ink),'soft',.35)}${G(su,SRC(390,590,'Knight Frank, मुंबई, 2020. 2027 ची हमी नाही.'),'fade',.3)}`);
 pop(p,.4);pop(tn,.35);pop(a,.4);pop(at,.4)}
// ---------- 7 nobody can say; three checks ----------
const GHOST=(x,y,h,dir)=>`<g transform="translate(${x} ${y}) scale(1 ${-dir})"><path d="M-26 ${-h/2} H26 V${h/2-62} H66 L0 ${h/2} L-66 ${h/2-62} H-26z" fill="#F4F5F7" stroke="${C.grey}" stroke-width="5" stroke-dasharray="16 12" stroke-linejoin="round"/></g>`; // up or down, not known yet
{const d=q('दर आज'),k=q('कोणीच'),n=q('नाही',Y7),t3=q('तीन गोष्टी'),j=q('नोकरीची',MH),w=q('वाढणारा'),b=q('बिल्डरची');
 P1(Y7,MH+.05,`<rect x="110" y="80" width="400" height="500" rx="30" fill="#fff" ${SO}/><path d="M110 210 V110 a30 30 0 0 1 30 -30 H480 a30 30 0 0 1 30 30 V210z" fill="${C.sale}" ${SO}/><path d="M210 50 v70 M410 50 v70" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>${N(310,186,92,'2027','#fff')}${[...Array(20)].map((_,i)=>`<rect x="${146+(i%5)*68}" y="${244+Math.floor(i/5)*80}" width="54" height="58" rx="10" fill="${C.lgrey}"/>`).join('')}
  ${G(d,`<g transform="translate(750 180)">${TAG(320,300,C.sun,'')}</g>`,'soft',.35)}${G(k,N(750,410,190,'?',C.red),'scale',.35)}`);
 P2(Y7,MH+.05,`${GHOST(200,250,330,1)}${GHOST(580,250,330,-1)}${G(d,ARR(200,250,330,C.red,1),'soft',.4)}${G(d+.2,ARR(580,250,330,C.ok,-1),'soft',.4)}${G(k,N(390,300,170,'?',C.ink),'scale',.35)}${G(n,T(390,550,84,'खात्रीने कोणीच नाही',C.ink),'soft',.35)}`);
 const ck=(i,t,s,ic)=>{const y=40+i*195;return `${G(MH+i*.1,`<rect x="30" y="${y}" width="720" height="168" rx="26" fill="#F4F5F7"/><rect x="66" y="${y+42}" width="84" height="84" rx="18" fill="#fff" stroke="${C.grey}" stroke-width="6"/>`,'soft',.35)}${G(t,`<rect x="30" y="${y}" width="720" height="168" rx="26" fill="#fff" stroke="${C.ok}" stroke-width="6"/><rect x="66" y="${y+42}" width="84" height="84" rx="18" fill="${C.ok}"/><path d="M86 ${y+86} l18 18 l32 -38" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,'fade',.25)}${G(t,T(190,y+108,s.length>13?60:70,s,C.ink,800,'start'),'soft',.35)}`};
 P2(MH,TU+.05,ck(0,j,'नोकरीची खात्री')+ck(1,w,'वाढणारा EMI')+ck(2,b,'शेवटची किंमत'));
 P1(MH,w+.05,`<path d="M40 590 H960" stroke="${C.woodD}" stroke-width="22" stroke-linecap="round"/><g transform="translate(380 88) scale(1.05)">${MAN('#E8743B',{mood:0})}</g>${G(j,`<g transform="translate(690 330)"><rect x="0" y="40" width="240" height="190" rx="22" fill="${C.wood}" ${SO}/><path d="M70 40 v-24 q0 -16 16 -16 h68 q16 0 16 16 v24" fill="none" ${SO}/><path d="M0 120 H240" stroke="${C.ink}" stroke-width="5"/><rect x="100" y="104" width="40" height="34" rx="8" fill="${C.sun}" ${SO}/></g>`,'soft',.4)}${G(t3,N(200,430,330,'3',C.ink),'scale',.35)}`);
 P1(w,b+.05,`<path d="M60 560 H940" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>${[[110,170],[330,250],[550,340],[770,450]].map(([x,h],i)=>G(w+i*.13,`<rect x="${x}" y="${560-h}" width="150" height="${h}" rx="10" fill="${['#FCE1E1','#F7B4B4','#EE6B6B',C.red][i]}" ${SO}/>`,'growY',.4)).join('')}${G(q('EMI',w),N(300,200,150,'EMI',C.red),'soft',.35)}`);
 P1(b,TU+.05,`${TABLE(70,340,.88)}${G(q('शेवटची'),`<g transform="translate(500 84)">${TAG(230,130,C.sun,T(0,100,80,'₹',C.ink,800,'middle'))}</g>`,'soft',.35)}`);
 pop(k,.35);[j,w,b].forEach(t=>pop(t,.4))}
// ---------- 8 vote, comment, follow ----------
{const th=q('थांबणार'),gh=q('घेणार'),li=q('लिहा'),fo=q('फॉलो');
 P1(TU,VOEND+.15,`${G(th,`<rect x="40" y="50" width="440" height="550" rx="34" fill="${C.saleL}" stroke="${C.sale}" stroke-width="7"/><g transform="translate(260 235)"><path d="M-84 -130 H84 M-84 130 H84" stroke="${C.woodD}" stroke-width="26" stroke-linecap="round"/><path d="M-62 -118 H62 V-80 L12 0 L62 80 V118 H-62 V80 L-12 0 L-62 -80z" fill="#fff" ${SO}/><path d="M-40 -66 H40 L0 -8z M-50 108 L0 58 L50 108z" fill="${C.sun}"/></g>${T(260,530,104,'थांबणार',C.sale)}`,'soft',.4)}
  ${G(gh,`<rect x="520" y="50" width="440" height="550" rx="34" fill="${C.okL}" stroke="${C.ok}" stroke-width="7"/>${KEY(650,240,1.7)}${T(740,530,104,'घेणार',C.ok)}`,'soft',.4)}`);
 pop(th,.4);pop(gh,.4);
 P2(TU,VOEND+.15,`${COUPLE(255,30,.58,1)}<path d="M190 302 H590" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`);
 const n0=ITEMS.length,s0=SFX.length;COMMENT_BOX(CM,FA+.05,CM+.12,li+.2,'थांबणार',{x:450,y:1345,w:700,col:C.sale});
 const bx=ITEMS[n0];bx.enter='fade';bx.fn=(t,lt)=>({dy:30*(1-E.out(clamp(lt/.5)))});for(let i=SFX.length-1;i>=s0;i--)if(SFX[i].type==='whoosh')SFX.splice(i,1);
 const n1=ITEMS.length;FOLLOW_FLIP(FA,VOEND+.15,fo,{x:450,y:1330,w:740,col:C.sale,fs:48});ITEMS[n1].enter='fade'}

// ---------- end card ----------
A({t0:VOEND,t1:END+1,x:540,y:900,w:800,z:60,enter:'fade',din:.45,float:0,cls:'noshadow',fn:(t,lt)=>({dy:26*(1-E.out(clamp(lt/.6)))}),html:`<div style="width:800px;height:420px;box-sizing:border-box;background:#FBF6EA;border:3px solid ${C.champ};border-radius:40px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 34px rgba(20,33,61,.12)"><img src="${LOGO}" style="height:230px"></div><div style="text-align:center;margin-top:34px;${F(600,36)};line-height:1.5;color:${C.mid}">माहिती 25 डिसें 2026 पर्यंत. गुंतवणूक सल्ला नाही.</div>`});sfx(VOEND+.1,'chime_magic',.3);

// ---------- camera: slow push-in inside a section, back at each new section ----------
const ZK=[[0,1],[MN,1.02],[NM-.1,1.02],[NM+.8,1],[GR,1.02],[GR+.8,1],[M5,1.025],[M5+.8,1],[CO-.1,1.02],[CO+.8,1],[Y7,1.02],[Y7+.8,1],[TU,1.02],[TU+.8,1],[END,1]];
HOOKS.push(t=>{const cam=document.getElementById('cam');cam.style.transformOrigin='450px 1000px';cam.style.transform=`scale(${KF(t,ZK).toFixed(5)})`});
}
