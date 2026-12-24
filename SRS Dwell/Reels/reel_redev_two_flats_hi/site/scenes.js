const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// reel_redev_two_flats_hi: real-photo story (look.md), Hindi hook + Marathi. All cuts and texts hang on the voice. Every time comes from the voice: Q('phrase', after).
BOKEH_ON=t=>0;
const L=.12; // elements start this much before their word
const SOFT=(d,rise)=>(t,lt)=>{const p=E.out(clamp(lt/d));return {dy:(1-p)*rise,o:p}};
const GROW=d=>(t,lt)=>{const p=E.out(clamp(lt/d));return {s:.86+.14*p,o:p}};
function S(o){const d=o.din||.4;return A(Object.assign({enter:'none',din:d,exit:'fade',dout:.25,float:0,z:40,fn:o.grow?GROW(d):SOFT(d,o.rise===undefined?26:o.rise)},o))}
// photo shot: slow push on one crop. fx/fy = focus point in %, s0 -> s1 = zoom
function SHOT(img,t0,t1,s0,s1,fx=50,fy=50,o={}){const b=BG(Object.assign({img:img+'.jpg',t0,t1,s0,s1,fade:.36},o));b.el.style.transformOrigin=`${fx}% ${fy}%`;return b}
const H1=(t0,t1,y,txt,o={})=>S(Object.assign({t0,t1,x:540,y,w:1040,z:60,html:`<div class="h1">${txt}</div>`},o));
const H2=(t0,t1,y,txt,o={})=>S(Object.assign({t0,t1,x:540,y,w:1060,z:60,html:`<div class="h2">${txt}</div>`,grow:1,sfx:'pop_ui',sfxv:.28},o));
const TAG=(t0,t1,x,y,txt,k='y',o={})=>S(Object.assign({t0,t1,x,y,w:900,z:62,grow:1,sfx:'pop_ui',sfxv:.3,html:`<div style="text-align:center"><span class="tg ${k}">${txt}</span></div>`},o));
const SYM=(t0,t1)=>S({t0,t1,x:900,y:122,w:300,z:80,rise:0,html:`<div style="text-align:right"><span class="sym">प्रतीकात्मक</span></div>`});
// spoken captions: phrases in script order, the spoken word turns gold. "a=>b" shows b for the spoken words a.
function CAPS(from,list,end){let i=SW.findIndex((w,k)=>WT[k]>=from);const P=list.map(p=>{const [say,show]=p.split('=>');const n=say.trim().split(/\s+/).length;const r={i,n,ws:(show||say).trim().split(/\s+/),t:WT[i],same:!show};i+=n;return r});
 P.forEach((p,k)=>{const t1=k+1<P.length?P[k+1].t-.08:end;const o=S({t0:p.t-.08,t1,x:460,y:1530,w:800,din:.18,dout:.1,rise:10,z:70,html:'',draw:t=>{let on=-1;
   if(p.same)p.ws.forEach((w,j)=>{if(t>=WT[p.i+j]-.05)on=j});const h=p.ws.map((w,j)=>(p.same?j===on:1)?`<b>${w}</b>`:w).join(' ');if(h!==o.last){o.inner.innerHTML=`<div class="cap">${h}</div>`;o.last=h}}})})}

function buildScenes(){
// every beat starts on its first word, so a new voice re-times the whole reel (run make_cues.py)
const B={badle:Q('बदले में'),scam:Q('स्कॅम'),pan:Q('पण रीडेव्हलपमेंटमध्ये'),varsh:Q('काही वर्षांपूर्वी'),ata:Q('आता रीडेव्हलपमेंटमध्ये'),motha:Q('बऱ्याचदा'),extra:Q('थोडा एक्स्ट्रा'),tar:Q('तर एका'),don:Q('दोन छोटे'),pune:Q('पण पुण्यात'),kut:Q('एका कुटुंबाला'),ainshi:Q('दोनशे ऐंशी'),tyancha:Q('त्यांचा आरोप'),dus:Q('दुसऱ्यालाच'),maha:Q('पण महारेराने'),ka:Q('का'),karan:Q('कारण'),rera:Q('RERA'),ani:Q('आणि एक्स्ट्रा'),mhanun:Q('म्हणून सही'),ek:Q('एक DA'),karpet:Q('आणि कार्पेट'),d2:Q('दोन मंजूर'),d3:Q('तीन एक्स्ट्रा'),pay:Q('आणि पेमेंट'),stamp:Q('स्टॅम्प ड्युटी'),d4:Q('चार दोन'),ca:Q('हे CA'),bld:Q('आणि बिल्डर'),mhanje:Q('म्हणजे दोन'),tevha:Q('पण तेव्हाच'),tumhi:Q('तुम्ही काय')};
const Z=-.04; for(const k in B)B[k]+=Z;
const q=(p,a)=>Q(p,a)-L;
const VO=WT[WT.length-1]+.75,END=VO+6;window.END=END;
S({t0:0,t1:VO,x:140,y:128,w:170,z:80,din:.01,rise:0,html:`<img src="a/logo_white.png" style="width:100%">`});
SYM(0,B.pune);SYM(B.kut,VO);

// ---------- hook (Hindi line) ----------
SHOT('s01',0,B.badle,1.14,1.22,50,52,{y0:90,y1:90,filter:'brightness(1.35)'});
SHOT('p2',B.badle,B.scam,1.02,1.09,50,48);
H1(0,B.scam-.06,300,'एक प्रॉपर्टी के पैसे दो',{din:.01,rise:0});
H2(q('बदले'),B.scam-.06,450,'',{w:1080,html:`<div class="h2" style="font-size:116px">बदले में दो प्रॉपर्टी</div>`,sfx:'chime_rise',sfxv:.25});
TAG(q('ले जाओ'),B.scam-.06,460,1500,'ले जाओ','y');

// ---------- scam? it can happen ----------
SHOT('s02',B.scam,B.pan,1.06,1.12,50,45);
SHOT('s03',B.pan,B.varsh,1.03,1.1,50,55);
H2(q('स्कॅम'),B.pan-.05,400,'',{html:`<div class="h2" style="font-size:180px">स्कॅम?</div>`});
CAPS(B.scam,['स्कॅम वाटतोय ना','पण रीडेव्हलपमेंटमध्ये','हे होऊ शकतं'],B.varsh);

// ---------- one old flat -> a bigger new one -> two small ones ----------
SHOT('s04',B.varsh,B.ata,1.03,1.1,50,45,{filter:'sepia(.18)'});
SHOT('s03',B.ata,B.motha,1.5,1.62,82,40);
SHOT('s05',B.motha,B.extra,1.02,1.09,50,60);
SHOT('s06',B.extra,B.tar,1.04,1.12,50,55);
SHOT('s05',B.tar,B.don,1.24,1.3,50,62);
SHOT('s07',B.don,B.pune,1.02,1.1,50,62);
TAG(q('एक फ्लॅट'),B.ata,540,330,'1 फ्लॅट','w');
TAG(q('मोठा फ्लॅट'),B.extra,540,330,'मोठा फ्लॅट','y');
TAG(q('एक्स्ट्रा एरिया'),B.tar,540,330,'+ एक्स्ट्रा एरिया ₹','y');
H2(q('दोन छोटे'),B.pune-.05,360,'2 छोटे फ्लॅट');
CAPS(B.varsh,['काही वर्षांपूर्वी','तुम्ही एक फ्लॅट घेतला','आता रीडेव्हलपमेंटमध्ये','त्याच्या बदल्यात','बऱ्याचदा मोठा','फ्लॅट मिळतो','थोडा एक्स्ट्रा एरिया','विकत घेतला','तर एका मोठ्या','फ्लॅटऐवजी','दोन छोटे फ्लॅट','मिळू शकतात'],B.pune);

// ---------- the Pune case ----------
SHOT('s08',B.pune,B.kut,1.02,1.12,50,60);
SHOT('s09',B.kut,B.ainshi,1.02,1.08,50,60);
SHOT('s09',B.ainshi,B.tyancha,1.34,1.44,50,28);
SHOT('p3',B.tyancha,B.dus,1.02,1.08,42,48);
SHOT('p3',B.dus,B.maha,1.5,1.6,92,48);
SHOT('t01',B.maha,B.ka,1.03,1.1,50,58);
SHOT('p3',B.ka,B.karan,1.7,1.74,40,43);
H2(q('पुण्यात'),B.kut-.05,320,'पुणे');
H2(q('उलटा पडला'),B.kut-.05,480,'',{html:`<div class="h2" style="color:#FF5A4F;font-size:116px">उलटा पडला</div>`,sfx:'whoosh_deep',sfxv:.18});
H2(q('दोन फ्लॅट मिळणार'),B.ainshi-.05,350,'2 फ्लॅट');
S({t0:q('दोनशे ऐंशी'),t1:B.tyancha-.05,x:470,y:640,w:700,z:62,grow:1,sfx:'pop_ui',sfxv:.3,html:`<div class="crd" style="padding:24px 30px 20px;text-align:center"><div style="font:800 84px/1.2 P">280 sq ft</div><div style="font:800 46px/1.4 M;color:#56616E">एक्स्ट्रा</div><div class="amt" style="font:800 104px/1.35 M;color:#B45309;opacity:0">₹32 लाख</div></div>`,draw:(t,lt,o)=>{const p=E.out(clamp((t-q('बत्तीस'))/.35));const e=o.el.querySelector('.amt');e.style.opacity=p;e.style.transform=`scale(${.86+.14*p})`}});
sfx(q('बत्तीस'),'pop_ui',.35);
TAG(q('आरोप'),B.maha-.05,540,330,'आरोप','r');
H1(q('दुसऱ्यालाच'),B.maha-.05,480,'दुसऱ्यालाच विकला',{html:`<div class="h1" style="font-size:92px">दुसऱ्यालाच विकला</div>`});
S({t0:q('महारेराने'),t1:B.ka-.03,x:540,y:300,w:300,z:62,grow:1,sfx:'pop_ui',sfxv:.25,html:`<div class="crd" style="padding:14px 24px"><img src="a/logo_maharera.png" style="width:100%"></div>`});
S({t0:Q('फेटाळली')-.08,t1:B.ka-.03,x:460,y:1230,w:780,z:64,din:.22,sfx:'paper_rustle',sfxv:.5,html:`<div style="text-align:center"><span style="display:inline-block;color:#fff;background:#DC2626;border-radius:22px;font:800 140px/1.35 M;padding:8px 54px;box-shadow:0 20px 50px rgba(0,0,0,.5)">फेटाळली</span></div>`,rot:-6,fn:(t,lt)=>{const p=E.out(clamp(lt/.22));return {s:1.35-.35*p,o:p}}});
CAPS(B.pune,['पण पुण्यात','हाच सौदा उलटा पडला','एका कुटुंबाला','दोन फ्लॅट मिळणार होते','दोनशे ऐंशी स्क्वेअर फूट एक्स्ट्रा=>280 sq ft एक्स्ट्रा','बत्तीस लाखांत=>₹32 लाखांत','त्यांचा आरोप होता','की एक फ्लॅट','दुसऱ्यालाच विकला','पण महारेराने','तक्रार फेटाळली'],B.ka);
S({t0:B.kut,t1:B.mhanun,x:460,y:1690,w:800,z:71,rise:0,html:`<div class="src">MahaRERA तक्रार CC12502725 · 5 Jan 2026</div>`});

// ---------- why ----------
SHOT('s03',B.karan,B.rera,1.42,1.5,16,58);
SHOT('s03',B.rera,B.ani,1.02,1.06,50,55,{filter:'brightness(.62)'});
SHOT('t02',B.ani,B.mhanun,1.03,1.12,50,60);
H2(q('का'),B.karan,400,'',{html:`<div class="h2" style="font-size:190px">का?</div>`});
TAG(q('जुन्या घराच्या'),B.ani-.05,540,330,'जुन्या घराच्या बदल्यात','w');
S({t0:q('RERA'),t1:B.ani-.05,x:540,y:620,w:430,z:62,grow:1,sfx:'pop_ui',sfxv:.25,html:`<div class="crd" style="padding:22px 34px;position:relative"><img src="a/logo_maharera.png" style="width:100%"><div class="x" style="position:absolute;right:-46px;top:-46px;width:120px;height:120px;border-radius:50%;background:#DC2626;color:#fff;font:900 76px/124px P;text-align:center;opacity:0">✕</div></div>`,draw:(t,lt,o)=>{const p=E.out(clamp((t-q('येत नाही'))/.25));const e=o.el.querySelector('.x');e.style.opacity=p;e.style.transform=`scale(${.7+.3*p})`}});
TAG(q('एक्स्ट्रा एरिया विकत',B.ani),B.mhanun-.05,540,330,'एक्स्ट्रा एरिया','w');
TAG(q('पुरावा नव्हता'),B.mhanun-.05,540,480,'पुरावा नाही','r');
CAPS(B.ka,['का','कारण जुन्या घराच्या','बदल्यात मिळणारा फ्लॅट','RERA मध्ये येत नाही','आणि एक्स्ट्रा एरिया','विकत घेतल्याचा','ठोस पुरावा नव्हता'],B.mhanun);

// ---------- four checks ----------
SHOT('t03',B.mhanun,B.ek,1.03,1.1,50,52);
SHOT('t04',B.ek,B.karpet,1.03,1.08,50,52);
SHOT('t04',B.karpet,B.d2,1.14,1.2,50,50);
SHOT('t05',B.d2,B.d3,1.03,1.12,50,58);
SHOT('t06',B.d3,B.pay,1.03,1.1,50,52);
SHOT('t07',B.pay,B.stamp,1.03,1.08,50,52);
SHOT('t06',B.stamp,B.d4,1.42,1.5,50,72);
SHOT('t08',B.d4,B.ca,1.03,1.09,50,52);
SHOT('t08',B.ca,B.bld,1.36,1.44,50,56);
H1(q('सही करण्याआधी'),B.ek-.05,300,'सही करण्याआधी');
H2(q('चार गोष्टी'),B.ek-.05,450,'4 गोष्टी');
const NUM=(t0,t1,n)=>S({t0:t0-.04,t1:t1-.06,x:540,y:300,w:200,z:62,grow:1,sfx:'pop_ui',sfxv:.35,html:`<div class="num">${n}</div>`});
NUM(B.ek,B.d2,1);NUM(B.d2,B.d3,2);NUM(B.d3,B.d4,3);NUM(B.d4,B.bld,4);
const ROW=(t0,txt)=>`<div class="rw" data-t="${t0}" style="display:flex;align-items:center;gap:22px;font:800 56px/1.4 M;padding:12px 0;opacity:0"><span style="flex:none;width:58px;height:58px;border-radius:50%;background:#16A34A;color:#fff;font:900 34px/60px P;text-align:center">✓</span>${txt}</div>`;
const ROWS=o=>t=>o.el.querySelectorAll('.rw').forEach(r=>{const p=E.out(clamp((t-(+r.dataset.t))/.3));r.style.opacity=p;r.style.transform=`translateY(${(1-p)*18}px)`});
const c1=S({t0:q('DA'),t1:B.d2-.06,x:460,y:790,w:760,z:61,html:`<div class="crd" style="padding:26px 40px 30px"><div style="display:flex;gap:20px;margin-bottom:12px"><span class="tg y" style="box-shadow:none;font-size:54px">DA</span><span class="tg y pa" style="box-shadow:none;font-size:54px;opacity:0">PAAA</span></div>${ROW(q('दोन्ही फ्लॅटचे'),'दोन्ही फ्लॅटचे नंबर')}${ROW(q('कार्पेट एरिया'),'कार्पेट एरिया')}</div>`,draw:t=>{c1.el.querySelector('.pa').style.opacity=E.out(clamp((t-q('PAAA'))/.3));ROWS(c1)(t)}});
['PAAA','दोन्ही फ्लॅटचे','कार्पेट एरिया'].forEach(p=>sfx(q(p),'pop_ui',.25));
TAG(q('मंजूर प्लॅनमध्ये'),B.d3-.06,540,480,'मंजूर प्लॅन','w');
TAG(q('दोन वेगळे'),B.d3-.06,540,630,'2 वेगळे फ्लॅट','y');
TAG(q('रजिस्टर्ड करार'),B.stamp-.06,540,480,'रजिस्टर्ड करार','w');
TAG(q('पेमेंट बँकेतून'),B.stamp-.06,540,630,'पेमेंट बँकेतून','y');
TAG(q('स्टॅम्प ड्युटी'),B.d4-.06,540,480,'+ स्टॅम्प ड्युटी','y');
TAG(q('GST'),B.d4-.06,540,630,'+ GST','y');
TAG(q('टॅक्स किती'),B.bld-.06,540,480,'टॅक्स किती?','w');
TAG(q('CA कडून'),B.bld-.06,540,630,'CA कडून लेखी','y');
CAPS(B.mhanun,['म्हणून सही करण्याआधी','चार गोष्टी बघा','एक','DA आणि PAAA मध्ये','दोन्ही फ्लॅटचे नंबर','आणि कार्पेट एरिया','दोन','मंजूर प्लॅनमध्ये','दोन वेगळे फ्लॅट','तीन','एक्स्ट्रा एरियाचा','रजिस्टर्ड करार','आणि पेमेंट बँकेतून','स्टॅम्प ड्युटी','आणि GST वेगळे','चार','दोन फ्लॅटवर','टॅक्स किती','हे CA कडून','लेखी घ्या'],B.bld);

// ---------- risk + recap ----------
SHOT('t09',B.bld,B.mhanje,1.03,1.12,50,45);
SHOT('p2',B.mhanje,B.tevha,1.04,1.1,50,46);
SHOT('t10',B.tevha,B.tumhi,1.03,1.12,50,62);
H1(q('बिल्डर थांबला'),B.mhanje-.05,310,'बिल्डर थांबला');
H2(q('दोन्ही फ्लॅट अडकतील'),B.mhanje-.05,460,'',{html:`<div class="h2" style="color:#FF5A4F;font-size:116px">दोन्ही अडकतील</div>`,sfx:'whoosh_deep',sfxv:.18});
H2(q('दोन प्रॉपर्टी'),B.tevha-.05,350,'2 प्रॉपर्टी');
H1(q('तेव्हाच'),B.tumhi-.05,310,'पण तेव्हाच');
H2(q('दोन्ही फ्लॅट कागदावर'),B.tumhi-.05,460,'दोन्ही कागदावर');
sfx(Q('कागदावर')-.1,'paper_rustle',.4);
CAPS(B.bld,['आणि बिल्डर थांबला','तर दोन्ही फ्लॅट','अडकतील','म्हणजे दोन प्रॉपर्टी','मिळू शकतात','पण तेव्हाच','जेव्हा दोन्ही फ्लॅट','कागदावर असतील'],B.tumhi);

// ---------- question: 1 big or 2 small ----------
const tM=Q('एक मोठा'),tD=Q('की दोन छोटे'),tC=Q('कमेंटमध्ये');
SHOT('s02',B.tumhi,tM-.06,1.1,1.14,50,45);
SHOT('s05',tM-.06,VO+.4,1.0,1.0,50,50,{filter:'brightness(.25) blur(14px)'});
const HALF=(t0,img,y,pos)=>S({t0,t1:VO+.2,x:540,y,w:1080,z:20,din:.45,rise:30,html:`<div style="width:1080px;height:700px;background:url(a/${img}.jpg) ${pos}/cover;box-shadow:0 0 0 6px #07090c"></div>`});
HALF(tM-L,'s05',350,'50% 46%');HALF(tD-L,'s07',1056,'50% 62%');
const OPT=(t0,y,n,txt)=>S({t0,t1:VO+.2,x:450,y,w:780,z:62,grow:1,sfx:'pop_ui',sfxv:.35,html:`<div style="display:flex;align-items:center;gap:24px"><div class="num" style="margin:0;width:120px;height:120px;font-size:68px;line-height:124px;flex:none">${n}</div><span class="tg w">${txt}</span></div>`});
OPT(tM-L,600,1,'एक मोठा फ्लॅट');OPT(tD-L,1190,2,'दोन छोटे');
H1(q('तुम्ही काय'),tM-.1,400,'',{html:`<div class="h2" style="font-size:116px">तुम्ही काय घ्याल?</div>`});
COMMENT_BOX(tC-L,VO+.1,Q('लिहा')+.1,Q('एक किंवा')+.35,'2',{x:470,y:1430,w:760,typeDur:.2});

// ---------- end card ----------
const E0=VO;
SHOT('p2',E0+.2,END+1,1.02,1.06,50,50,{filter:'brightness(.3) blur(10px)'});
H1(E0+.25,END+1,330,'',{html:`<div class="h1" style="font-size:84px">अशा माहितीसाठी</div>`});
S({t0:E0+.45,t1:END+1,x:540,y:640,w:520,z:62,grow:1,sfx:'chime_rise',sfxv:.3,html:`<div style="background:#FBF7EE;border-radius:30px;padding:34px 44px;box-shadow:0 24px 60px rgba(0,0,0,.5)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
FOLLOW_FLIP(E0+1,END+1,E0+2.5,{x:460,y:1000,w:760,label:'Follow करा →',col:'#DC2626',fs:48});
S({t0:E0+1.3,t1:END+1,x:460,y:1200,w:780,z:62,html:`<div class="h1" style="font-size:50px">Save करा · सोसायटी ग्रुपमध्ये Share करा</div>`});
S({t0:E0+.8,t1:END+1,x:460,y:1590,w:780,z:62,rise:0,html:`<div class="src" style="font-size:27px">फक्त माहिती, कायदेशीर किंवा टॅक्स सल्ला नाही · फोटो प्रतीकात्मक<br>MahaRERA CC12502725 (5 Jan 2026) · UDCPR 7.6.1<br>Bombay HC, Adityaraj Builders (2023) · GR 30 Sep 2026</div>`});
}
