// JDA: जमीन तुमची, पैसा builder चा (16 Dec 2026). Look "Street story", reference style (look.md Recipe v2, user: "animation jase ahe tase").
// Outdoor scenes = sky + city + street + moving cars; maths = beige paper; agreement = wood desk. Palette #12 Sky Brick:
// sky blue = owner / land, brick orange = builder, green = owner's flats / OK, red = risk, navy = chips, yellow = highlight.
// Every element at its spoken word minus 0.12 s (L). Times from site/cues.js through q('script words').
const C={ink:'#27272A',nv:'#1E3A8A',red:'#DC2626',grn:'#16A34A',grnD:'#0F7A35',own:'#3B9EDB',bld:'#E8743B',bldL:'#F6C9A8',bldD:'#9A4A1E',
 yl:'#FFD84D',th:'#A8977F',cream:'#FFF6E0',paper:'#F3E8D2',sl:'#52525B',road:'#4B5563',foot:'#EFE9DD',ground:'#F6E7C1'};
{const st=document.createElement('style');st.textContent=`
#root{background:#BFE0F2!important;color:${C.ink}}
#grid,#spot,#tint,#vig{display:none!important}#grain{opacity:.015!important}
.cap{display:inline-block;background:${C.cream};border-radius:14px;padding:20px 44px 12px;font:800 66px/1.35 P;color:${C.ink};box-shadow:0 12px 26px rgba(0,0,0,.2);white-space:nowrap}
.k{color:${C.bld}}.g{color:${C.grn}}.r{color:${C.red}}.b{color:${C.nv}}.o{color:${C.own}}
.tg{display:inline-block;border-radius:16px;padding:14px 28px 8px;font:800 44px/1.3 P;white-space:nowrap;box-shadow:0 8px 18px rgba(0,0,0,.15)}
.bb{position:relative;display:inline-block;background:#fff;border:4px solid ${C.ink};border-radius:30px;padding:20px 32px 12px;font:800 48px/1.3 P;color:${C.ink};white-space:nowrap}
.bb:after{content:'';position:absolute;bottom:-26px;width:0;height:0;border:16px solid transparent;border-top:24px solid ${C.ink}}
.bb.l:after{left:50px}.bb.r:after{right:50px}
svg text{font-family:P}
`;document.head.appendChild(st)}

const CURSOR=`<svg viewBox="0 0 120 140" width="100%"><path d="M45 10c8 0 12 6 12 13v40l6-2c6-1 11 3 11 3l5-1c6-1 10 3 11 4l5-1c7 0 12 5 12 12v22c0 18-12 32-32 32H62c-12 0-20-6-26-14L12 85c-4-6-2-13 4-15 5-2 10 0 13 4l6 8V23c0-7 4-13 10-13z" fill="#fff" stroke="#222" stroke-width="5"/></svg>`;
// ---------- shared drawings (global defs, 1080 x 1920 world) ----------
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute"><defs>
 <linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC1EC"/><stop offset=".55" stop-color="#BFE0F2"/><stop offset="1" stop-color="#F6E7C1"/></linearGradient>
 <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#E3D2AF"/></pattern>
 <g id="owner">
  <rect x="-15" y="58" width="12" height="52" rx="5" fill="#2B3A55"/><rect x="3" y="58" width="12" height="52" rx="5" fill="#2B3A55"/>
  <rect x="-24" y="0" width="48" height="66" rx="16" fill="${C.own}"/><path d="M-8 0 L0 14 L8 0Z" fill="#fff"/>
  <circle cx="0" cy="-22" r="22" fill="#B9774E"/><path d="M-22 -26 Q-20 -48 0 -46 Q22 -48 22 -26 Q12 -36 -22 -26Z" fill="#1F1A17"/>
  <circle cx="-8" cy="-22" r="2.6" fill="#1F1A17"/><circle cx="8" cy="-22" r="2.6" fill="#1F1A17"/><path d="M-7 -11 Q0 -6 7 -11" stroke="#1F1A17" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 </g>
 <g id="builder">
  <rect x="-16" y="60" width="13" height="52" rx="5" fill="#3A3F47"/><rect x="3" y="60" width="13" height="52" rx="5" fill="#3A3F47"/>
  <rect x="-27" y="0" width="54" height="68" rx="16" fill="#6B7280"/><rect x="-5" y="0" width="10" height="68" fill="${C.bld}"/>
  <circle cx="0" cy="-22" r="22" fill="#C98A5E"/><path d="M-12 -9 Q0 -14 12 -9 Q0 -5 -12 -9Z" fill="#1F1A17"/>
  <path d="M-26 -30 Q-24 -56 0 -56 Q24 -56 26 -30Z" fill="${C.bld}"/><rect x="-30" y="-32" width="60" height="7" rx="3" fill="#C85A26"/>
  <circle cx="-8" cy="-20" r="2.6" fill="#1F1A17"/><circle cx="8" cy="-20" r="2.6" fill="#1F1A17"/>
 </g>
 <g id="car"><rect x="-100" y="-52" width="200" height="60" rx="20"/><path d="M-60 -52 L-36 -92 L44 -92 L68 -52Z"/><rect x="-28" y="-84" width="32" height="28" fill="#CFE8F7"/><rect x="12" y="-84" width="32" height="28" fill="#CFE8F7"/><circle cx="-56" cy="10" r="22" fill="#222"/><circle cx="56" cy="10" r="22" fill="#222"/><circle cx="-56" cy="10" r="9" fill="#9CA3AF"/><circle cx="56" cy="10" r="9" fill="#9CA3AF"/></g>
 <g id="tree"><rect x="-10" y="0" width="20" height="80" fill="#8A6B4F"/><circle cx="0" cy="-24" r="52" fill="#3FA34D"/><circle cx="-28" cy="0" r="32" fill="#2F8A3E"/><circle cx="26" cy="-4" r="28" fill="#4CB35A"/></g>
</defs></svg>`);
const CITY=()=>{const R=rnd(21),cols=['#A9C9E3','#F1E3C4','#C9D8E8','#E9D3B0','#B7D3EA','#DCE7F0'];let s='',x=-200;
 while(x<1500){const w=120+R()*90,h=360+R()*300,c=cols[Math.floor(R()*cols.length)];s+=`<rect x="${x.toFixed(0)}" y="${(1180-h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${c}"/>`;
  for(let yy=1180-h+30;yy<1140;yy+=62)for(let xx=x+20;xx<x+w-40;xx+=52)s+=`<rect x="${xx.toFixed(0)}" y="${yy.toFixed(0)}" width="30" height="30" fill="#fff" opacity=".8"/>`;x+=w+8}
 return `<g class="city">${s}</g>`};
const CITYS=CITY();
const OUT=(o={})=>`<rect width="1080" height="1180" fill="url(#skyg)"/>
 <circle cx="880" cy="470" r="92" fill="${C.yl}" opacity=".3"/><circle cx="880" cy="470" r="62" fill="${C.yl}"/>
 <g class="cl" fill="#fff"><ellipse cx="180" cy="430" rx="96" ry="32"/><ellipse cx="224" cy="406" rx="54" ry="36"/><ellipse cx="640" cy="380" rx="80" ry="26"/><ellipse cx="676" cy="360" rx="44" ry="30"/></g>
 ${CITYS}${o.trees===0?'':`<use href="#tree" x="${o.tx1||90}" y="1100"/><use href="#tree" x="${o.tx2||990}" y="1100"/>`}
 <rect y="1180" width="1080" height="40" fill="${C.foot}"/><rect y="1220" width="1080" height="230" fill="${C.road}"/>
 ${[0,1,2,3,4,5].map(i=>`<rect class="dash" x="${i*220}" y="1330" width="110" height="12" rx="6" fill="#fff"/>`).join('')}
 <rect y="1450" width="1080" height="470" fill="${C.ground}"/>
 ${o.mid||''}
 <use class="car" data-sp="260" data-off="0" href="#car" x="0" y="1300" fill="#DC3B2E"/><use class="car" data-sp="190" data-off="700" href="#car" x="0" y="1420" fill="#2F6FD1"/>`;
const PAPER=()=>`<rect width="1080" height="1920" fill="${C.paper}"/><rect width="1080" height="1920" fill="url(#dots)"/>`;
const WOOD=()=>`<rect width="1080" height="1920" fill="#B9844F"/>${Array.from({length:14},(_,i)=>`<rect x="${i*80}" width="72" height="1920" fill="${i%2?'#C08C57':'#B47F4A'}"/><rect x="${i*80+72}" width="8" height="1920" fill="#9E6C3C"/>`).join('')}`;
// person standing with feet on y (default footpath 1200), scale s
const P_=(who,x,y=1200,s=2.4,flip=0)=>`<g transform="translate(${x} ${y-112*s}) scale(${flip?-s:s} ${s})"><use href="#${who}"/></g>`;
// 12-flat tower (2 x 6). own = flats that turn green at ct (owner), others orange at ct (builder). base y 1190
const OWN=['101','102','201','202','301'];
const TOWER=(x=540,ct=-1,o={})=>{const cw=150,ch=104,g=14,w=cw*2+g*3,h=ch*6+g*7,x0=x-w/2,y0=1190-h;let s=`<rect x="${x0-8}" y="${y0-30}" width="${w+16}" height="${h+30}" rx="10" fill="#EDE6DA" stroke="${C.th}" stroke-width="5"/><rect x="${x0-24}" y="${y0-44}" width="${w+48}" height="22" rx="6" fill="#C9BFAE"/>`;
 for(let r=0;r<6;r++)for(let c=0;c<2;c++){const id=`${6-r}0${c+1}`,own=OWN.includes(id),xx=x0+g+c*(cw+g),yy=y0+g+r*(ch+g),fl=6-r;
  const tr=o.rise?`data-pop="${(o.rise+(6-fl)*.12).toFixed(2)}"`:'';
  s+=`<g ${tr}><rect x="${xx}" y="${yy}" width="${cw}" height="${ch}" rx="10" fill="#FBF8F2" stroke="#B9AE9A" stroke-width="4" ${ct>=0?`data-ct="${ct+(own?OWN.indexOf(id)*.18:.9+(r*2+c)*.06)}" data-c1="${own?C.grn:C.bldL}" data-s1="${own?C.grnD:C.bld}"`:''}/>
   <text x="${xx+cw/2}" y="${yy+ch/2+14}" text-anchor="middle" font-size="38" font-weight="800" fill="#8C8270" ${ct>=0?`data-ct="${ct+(own?OWN.indexOf(id)*.18:.9+(r*2+c)*.06)}" data-c1="${own?'#fff':C.bldD}"`:''}>${id}</text></g>`}
 return s};
const PLOT=(price,o={})=>`<polygon points="190,1180 890,1180 820,1090 260,1090" fill="#8FC46A"/><polygon points="190,1180 890,1180 870,1160 210,1160" fill="#6FA94F"/>
 ${[230,330,430,530,630,730,830].map(x=>`<rect x="${x}" y="1060" width="10" height="${o.fence===0?0:60}" fill="#8A6B4F"/>`).join('')}${o.fence===0?'':'<rect x="226" y="1072" width="618" height="8" fill="#8A6B4F"/>'}
 <g ${o.signT?`data-pop="${o.signT}"`:''}><rect x="530" y="920" width="12" height="170" fill="#6B4F35"/><rect x="420" y="830" width="240" height="140" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="6"/>
 <text x="540" y="890" text-anchor="middle" font-size="44" font-weight="800" fill="${C.ink}">प्लॉट</text><text x="540" y="948" text-anchor="middle" font-size="44" font-weight="900" fill="${C.red}">${price}</text>
 ${o.cross?`<g data-pop="${o.cross}"><path d="M430 840 L650 960 M650 840 L430 960" stroke="${C.red}" stroke-width="14" stroke-linecap="round"/></g>`:''}</g>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const q=(ph,af=-1)=>{try{return Q(ph,af)}catch(e){console.error(e.message);return Math.max(af,0)}};
const END=90.6;window.END=END;BOKEH_ON=()=>0;
const hud=()=>document.getElementById('hud');
const soft=(dy=36)=>(t,lt,o)=>({dy:(1-E.out(clamp(lt/(o.din||.4))))*dy});
// generic per-frame animation inside a scene svg
const G=(t,o)=>{const el=o.el;
 if(!o.g){o.g={pop:[...el.querySelectorAll('[data-pop]')],ct:[...el.querySelectorAll('[data-ct]')],gy:[...el.querySelectorAll('[data-gy]')],
   walk:[...el.querySelectorAll('[data-walk]')],car:[...el.querySelectorAll('.car')],cl:el.querySelector('.cl'),city:el.querySelector('.city'),dash:[...el.querySelectorAll('.dash')],sh:[...el.querySelectorAll('[data-shake]')]};
  for(const e of [...o.g.pop,...o.g.gy]){e.style.transformBox='fill-box';e.style.transformOrigin=e.dataset.gy?'50% 100%':'50% 50%'}}
 const g=o.g;
 for(const e of g.pop){const p=clamp((t-+e.dataset.pop)/.38);e.style.opacity=p>0?1:0;e.style.transform=`scale(${p>0?E.back2(p):0})`}
 for(const e of g.ct){const on=t>=+e.dataset.ct;e.setAttribute('fill',on?e.dataset.c1:(e.dataset.c0||e.getAttribute('data-c0')||e.getAttribute('fill')));
   if(!e.dataset.c0)e.dataset.c0=e.getAttribute('fill');if(e.dataset.s1){if(!e.dataset.s0)e.dataset.s0=e.getAttribute('stroke');e.setAttribute('stroke',on?e.dataset.s1:e.dataset.s0)}}
 for(const e of g.gy){const p=E.out(clamp((t-+e.dataset.gy)/.7));e.style.transform=`scaleY(${p})`}
 for(const e of g.walk){const [a,b,dx]=e.dataset.walk.split(',').map(Number);const p=E.inout(clamp((t-a)/(b-a)));e.style.transform=`translateX(${p*dx}px) translateY(${Math.abs(Math.sin(p*Math.PI*6))*-10*(p>0&&p<1)}px)`}
 for(const e of g.car){const sp=+e.dataset.sp,off=+e.dataset.off;const x=((t*sp+off)%1500)-200;e.setAttribute('x',x.toFixed(1))}
 if(g.cl)g.cl.style.transform=`translateX(${(t*10)%200-40}px)`;
 if(g.city)g.city.style.transform=`translateX(${-((t-o.t0)*16)}px)`;
 for(const e of g.sh){const a=+e.dataset.shake;if(t>a&&t<a+.6){const k=Math.exp(-(t-a)*6)*10;e.style.transform=`translate(${Math.sin(t*90)*k}px,0)`}}
};
// full-frame scene: bg = OUT | PAPER | WOOD markup, inner svg, items with data-t fade-rise, data-pop pop, data-ct colour switch, data-gy grow
const SCN=(t0,t1,bg,inner,o={})=>A(Object.assign({t0:L(t0),t1:t1+.05,x:540,y:960,w:1080,cls:'noshadow',z:10,enter:'fade',din:.22,exit:'fade',dout:.18,float:0,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920">${bg}${inner}</svg>`,draw:(t,lt,oo)=>{REVL(t,oo);G(t,oo)},sfx:'whoosh_deep',sfxv:.14},o));
const REVL=(t,o)=>{if(!o.rv)o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.4));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*24}px)`}};
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'pop',din:.38,exit:'fade',dout:.2,float:0,z:40,sfx:'pop_ui',sfxv:.2},o));
// caption: one item per scene, text swaps on cues
const CAP=(t0,t1,list)=>A({t0:L(t0),t1,x:540,y:1610,w:1060,cls:'chipw noshadow',z:60,enter:'up',din:.3,exit:'fade',dout:.15,float:0,
  html:`<span class="cap">${list[0][1]}</span>`,texts:list.map(([tt,h])=>[L(tt),`<span class="cap">${h}</span>`])});
const TAG=(t0,t1,x,y,txt,bg,fg='#fff',o={})=>X(t0,t1,x,y,o.w||900,`<span class="tg" style="background:${bg};color:${fg};${o.st||''}">${txt}</span>`,o);
const BUB=(t0,t1,x,y,txt,side='l',o={})=>X(t0,t1,x,y,o.w||800,`<span class="bb ${side}">${txt}</span>`,Object.assign({sfx:'pop_bubbles',sfxv:.18},o));
const EX=(t0,t1,x,y)=>TAG(t0,t1,x,y,'उदाहरण','#fff',C.sl,{w:300,st:`border:3px solid ${C.th};font-size:32px;padding:8px 18px 4px`,sfx:null});

// ---------- cue times ----------
const tRup=q('एक रुपया'),tTyach=q('त्याच प्लॉटवर'),tPach=q('पाच flats तुमच्या'),tPaise=q('पैसे न घेता'),tTot=q('आणि builder हा'),tSamja=q('समजा'),tVad=q('वडिलोपार्जित'),
 tYeto=q('येतो'),tRokh=q('दोन कोटी रोख'),tPr=q('तुम्ही एकच'),tKiti=q('इथे किती'),tBara=q('बारा',tKiti),tEk=q('एक flat किती'),t75=q('पंच्याहत्तर लाख'),
 tMh=q('म्हणजे बारा'),t9=q('नऊ कोटींचा'),tMal=q('आणि जमीन मालकाला'),tF2=q('फक्त दोन कोटी'),tMaga=q('इथेच मागा'),tJDA=q('JDA',tMaga),tJam=q('जमीन तुमची'),tPaisa=q('पैसा आणि'),
 tBld=q('बिल्डिंग झाली'),tBP=q('बारा पैकी'),tSat=q('सात builder'),tWhy=q('पण builder तयार'),tKar=q('कारण'),tAadhi=q('दोन कोटी आधी'),
 tRisk=q('पण builder दोन'),tGayab=q('गायब'),tGela=q('प्लॉटही गेला'),tFl=q('आणि flats ही'),tKarar=q('म्हणून करारात'),tC1=q('एक कोणते'),tNum=q('नंबरसकट'),tC2=q('दोन ठरलेल्या'),
 tBhada=q('दर महिन्याला'),tC3=q('तीन POA'),tGahan=q('जमीन गहाण'),tC4=q('चार पूर्ण'),tReg=q('registered',tC4),tTeen=q('तीन वर्षांनी'),tVikla=q('प्लॉट विकला'),
 tAata=q('आता पाच'),tPavne=q('पावणे चार'),tEkat=q('एकात स्वतः'),tBhy=q('दोन भाड्याने'),tTax=q('आणि tax'),tNahi=q('दिवशी नाही'),tInd=q('तुम्ही individual'),
 tJreg=q('JDA registered'),tCC=q('completion certificate'),tVar=q('त्या वर्षी'),tE1=q('Builder ने जमीन'),tTv=q('तुम्ही जमीन विकली'),tFarak=q('फरक फक्त'),tYa=q('या जमिनीवर'),
 tF=q('अशाच माहितीसाठी'),tFol=q('फॉलो करा');

// ---------- HUD: logo plate + section chip ----------
A({parent:hud(),t0:-.5,t1:L(tF),x:170,y:250,w:200,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:3px solid ${C.th};border-radius:22px;padding:12px 16px;box-shadow:0 8px 20px rgba(39,39,42,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
{const pc=tx=>`<div style="display:inline-block;background:${C.nv};color:#fff;border-radius:999px;padding:16px 36px 10px;font:900 40px/1.2 P;white-space:nowrap">${tx}</div>`;
 A({parent:hud(),t0:-.5,t1:L(tF),x:860,y:250,w:380,cls:'chipw noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:pc('JDA'),
  texts:[[0,pc('JDA')],[L(tSamja),pc('गोष्ट')],[L(tMh),pc('हिशोब')],[L(tMaga),pc('JDA')],[L(tRisk),pc('धोका')],[L(tKarar),pc('4 अटी')],[L(tTeen),pc('हिशोब')],[L(tTax),pc('tax')],[L(tE1),pc('JDA')]]});}

// ================= 1 · HOOK 0 - tTot : plot ₹2 कोटी → tower, 5 green flats, ₹0 =================
SCN(0,tTyach,OUT({mid:PLOT('₹2 कोटी')}),`${P_('owner',150)}<g data-t="${L(tRup)}"><g data-walk="${L(tRup)},${L(tRup)+1},-110">${P_('builder',1040)}</g></g>`,{sfx:null});
SCN(tTyach,tTot,OUT(),`${TOWER(540,L(tPach),{rise:L(tTyach)})}${P_('owner',150)}${P_('builder',930)}`,{din:.15});
TAG(tPach,tTot,540,420,'तुमच्या नावावर 5 flats',C.grn,'#fff',{sfx:'chime_rise',sfxv:.25});
TAG(tPaise,tTot,200,860,'₹0 घेतले','#fff',C.red,{w:360,st:`border:4px solid ${C.red}`});
EX(tTyach,tTot,900,1020);
CAP(0,tTot,[[0,'<span class="r">₹2 कोटींचा</span> प्लॉट'],[tRup,'एक रुपया <span class="r">नाही</span>'],[tTyach,'त्याच प्लॉटवर'],[tPach,'<span class="g">5 flats</span> तुमच्या नावावर'],[tPaise,'पैसे न घेता?']]);

// ================= 2 · builder: तोट्याचा सौदा? tTot - tSamja =================
SCN(tTot,tSamja,OUT(),`${P_('builder',540,1200,3.2)}<g data-pop="${L(tTot)+.3}"><text x="720" y="760" font-size="200" font-weight="900" fill="${C.red}">?</text></g>`);
TAG(tTot+.4,tSamja,540,560,'तोट्याचा सौदा?','#fff',C.red,{st:`border:4px solid ${C.red};font-size:56px`});
CAP(tTot,tSamja,[[tTot,'builder <span class="k">असं</span> का करेल?']]);

// ================= 3 · old plot + builder's cash offer tSamja - tPr =================
SCN(tSamja,tPr,OUT({mid:PLOT('जुना',{signT:L(tVad)})}),`${P_('owner',190)}<g data-t="${L(tYeto)}"><g data-walk="${L(tYeto)},${L(tYeto)+1.1},-200">${P_('builder',1090)}</g></g>`);
TAG(tVad,tPr,540,560,'वडिलोपार्जित प्लॉट','#fff',C.ink,{st:`border:4px solid ${C.th}`});
BUB(tRokh,tPr,690,700,'₹2 कोटी रोख, आजच!','r');
CAP(tSamja,tPr,[[tSamja,'समजा, <span class="o">तुमचा</span> प्लॉट'],[tYeto,'builder येतो'],[tRokh,'<span class="k">₹2 कोटी</span> रोख, आजच']]);

// ================= 4 · one question tPr - tMh =================
SCN(tPr,tMh,OUT({mid:PLOT('₹2 कोटी',{fence:0})}),`${P_('owner',220)}${P_('builder',870)}`);
BUB(tKiti,tEk-.05,380,700,'इथे किती flats?','l');
BUB(tBara,tEk-.05,720,560,'12!','r',{w:300});
BUB(tEk,tMh,380,700,'एक flat किती ला?','l');
BUB(t75,tMh,730,560,'₹75 लाख','r',{w:400});
EX(tKiti,tMh,540,1040);
CAP(tPr,tMh,[[tPr,'<span class="b">एकच</span> प्रश्न विचारा'],[tKiti,'किती flats?'],[tBara,'<span class="k">12</span> flats'],[tEk,'एक flat किती?'],[t75,'<span class="k">₹75 लाख</span>']]);

// ================= 5 · maths: 12 × 75 L = ₹9 कोटी vs ₹2 कोटी (paper) tMh - tMaga =================
SCN(tMh,tMaga,PAPER(),`<g data-t="${L(tMh)}"><rect x="110" y="400" width="860" height="150" rx="26" fill="#fff" stroke="${C.th}" stroke-width="5"/>
 <text x="540" y="500" text-anchor="middle" font-size="66" font-weight="800" fill="${C.ink}">12 flats × ₹75 लाख</text></g>
 <rect x="200" y="760" width="260" height="560" rx="18" fill="${C.bld}" data-gy="${L(t9)}"/><g data-t="${L(t9)}"><text x="330" y="730" text-anchor="middle" font-size="78" font-weight="900" fill="${C.bld}">₹9 कोटी</text></g>
 <g data-t="${L(t9)+.3}"><text x="330" y="1390" text-anchor="middle" font-size="40" font-weight="800" fill="${C.ink}">builder चा माल</text></g>
 <rect x="620" y="1196" width="260" height="124" rx="18" fill="${C.own}" data-gy="${L(tMal)}"/><g data-t="${L(tMal)}"><text x="750" y="1166" text-anchor="middle" font-size="78" font-weight="900" fill="${C.own}">₹2 कोटी</text>
 <text x="750" y="1390" text-anchor="middle" font-size="40" font-weight="800" fill="${C.ink}">जमीन मालकाला</text></g>
 <rect x="150" y="1320" width="780" height="8" rx="4" fill="${C.ink}"/>`,{sfx:'paper_rustle',sfxv:.3});
EX(tMh,tMaga,880,620);
CAP(tMh,tMaga,[[tMh,'12 flats = <span class="k">₹9 कोटी</span>'],[tMal,'जमीन मालकाला'],[tF2,'फक्त <span class="r">₹2 कोटी</span>']]);

// ================= 6 · JDA reveal (paper) tMaga - tBld =================
SCN(tMaga,tBld,PAPER(),`<g data-pop="${L(tJDA)}"><text x="540" y="620" text-anchor="middle" font-size="190" font-weight="900" fill="${C.nv}">JDA</text></g>
 <g data-t="${L(tJDA)+.35}"><text x="540" y="710" text-anchor="middle" font-size="44" font-weight="700" fill="${C.sl}">Joint Development Agreement</text></g>
 <g data-pop="${L(tJam)}"><rect x="100" y="830" width="400" height="420" rx="28" fill="#fff" stroke="${C.own}" stroke-width="8"/>
  <polygon points="150,1100 450,1100 410,1020 190,1020" fill="#8FC46A"/>${P_('owner',300,1100,1.5)}<text x="300" y="1200" text-anchor="middle" font-size="54" font-weight="900" fill="${C.own}">जमीन</text></g>
 <g data-pop="${L(tPaisa)}"><rect x="580" y="830" width="400" height="420" rx="28" fill="#fff" stroke="${C.bld}" stroke-width="8"/>
  ${P_('builder',780,1100,1.5)}<text x="780" y="1200" text-anchor="middle" font-size="46" font-weight="900" fill="${C.bld}">पैसा + बांधकाम</text></g>
 <g data-pop="${L(tPaisa)-.2}"><text x="540" y="1060" text-anchor="middle" font-size="90" font-weight="900" fill="${C.ink}">+</text></g>`,{sfx:'impact_bass',sfxv:.3});
CAP(tMaga,tBld,[[tMaga,'इथेच मागा, <span class="b">JDA</span>'],[tJam,'जमीन <span class="o">तुमची</span>'],[tPaisa,'पैसा, बांधकाम <span class="k">builder चं</span>']]);

// ================= 7 · split 5 : 7 (outdoor tower) tBld - tWhy =================
SCN(tBld,tWhy,OUT(),`${TOWER(540,L(tBP))}${P_('owner',150)}${P_('builder',930)}`);
TAG(tBP+.2,tWhy,250,600,'5 तुमचे',C.grn,'#fff',{w:300,sfx:'chime_rise',sfxv:.22});
TAG(tSat,tWhy,830,600,'7 builder चे',C.bld,'#fff',{w:380});
EX(tBld,tWhy,900,1020);
CAP(tBld,tWhy,[[tBld,'बिल्डिंग झाली की वाटून'],[tBP,'12 पैकी <span class="g">5 तुमचे</span>'],[tSat,'<span class="k">7 builder चे</span>']]);

// ================= 8 · why builder agrees tWhy - tRisk =================
SCN(tWhy,tRisk,OUT({mid:PLOT('₹2 कोटी',{cross:L(tAadhi)+.4,fence:0})}),`${P_('builder',870,1200,2.6)}<g data-pop="${L(tWhy)+.2}"><text x="930" y="760" font-size="130" font-weight="900" fill="${C.red}">?</text></g>`);
TAG(tAadhi+.6,tRisk,420,600,'आधी द्यावे लागत नाहीत ✓',C.grn,'#fff',{w:900});
CAP(tWhy,tRisk,[[tWhy,'builder तयार का?'],[tKar,'जमिनीसाठी'],[tAadhi,'<span class="k">₹2 कोटी</span> आधी नाहीत']]);

// ================= 9 · risk: 2 floors, builder gone tRisk - tKarar =================
SCN(tRisk,tKarar,OUT({trees:0}),`<g transform="translate(340 0)">
  <rect x="0" y="980" width="400" height="200" fill="#D6D0C4" stroke="#9AA3AD" stroke-width="6"/><rect x="0" y="780" width="400" height="200" fill="#E9E4DA" stroke="#9AA3AD" stroke-width="6"/>
  <g stroke="#9AA3AD" stroke-width="10"><line x1="20" y1="780" x2="20" y2="560"/><line x1="200" y1="780" x2="200" y2="560"/><line x1="380" y1="780" x2="380" y2="560"/><line x1="0" y1="660" x2="400" y2="660" stroke-dasharray="20 16"/></g>
  <g data-pop="${L(tGela)}"><rect x="126" y="880" width="148" height="116" rx="12" fill="#fff" stroke="${C.red}" stroke-width="8"/><path d="M168 880 v-28 a32 32 0 0 1 64 0 v28" stroke="${C.red}" stroke-width="10" fill="none"/></g></g>
 <g stroke="${C.yl}" stroke-width="14" stroke-linecap="round"><line x1="880" y1="1180" x2="880" y2="520"/><line x1="700" y1="530" x2="1040" y2="530"/><line x1="760" y1="530" x2="760" y2="620" stroke-width="4"/></g>
 ${P_('owner',190)}<g data-walk="${L(tGayab)},${L(tGayab)+1.2},420">${P_('builder',880)}</g>`);
TAG(tRisk+.3,tKarar,540,500,'2 मजले… आणि गायब!','#fff',C.red,{st:`border:4px solid ${C.red}`});
CAP(tRisk,tKarar,[[tRisk,'builder <span class="r">गायब</span> झाला तर?'],[tGela,'<span class="r">प्लॉटही गेला</span>'],[tFl,'आणि flats ही']]);

// ================= 10 · 4 conditions on the agreement (wood) tKarar - tTeen =================
{const rows=[[tC1,'1. कोणते 5 flats, नंबरसकट'],[tC2,'2. उशीर = दरमहा भाडं'],[tC3,'3. POA फक्त बांधकामापुरता'],[tC4,'4. करार registered']];
 const nx=[tC2,tC3,tC4,tTeen];
 SCN(tKarar,tTeen,WOOD(),`<g data-t="${L(tKarar)}"><rect x="70" y="380" width="940" height="1080" rx="22" fill="#fff" stroke="${C.th}" stroke-width="5"/>
  <text x="540" y="480" text-anchor="middle" font-size="58" font-weight="900" fill="${C.nv}">JDA करार</text><rect x="130" y="512" width="820" height="5" fill="#EFE9DD"/></g>
  ${rows.map(([tt,tx],i)=>`<rect x="100" y="${545+i*115}" width="880" height="96" rx="16" fill="#FFF3B0" opacity="0" data-hl="${L(tt)},${L(nx[i])}"/><g data-t="${L(tt)}"><text x="130" y="${610+i*115}" font-size="48" font-weight="800" fill="${C.ink}">${tx}</text></g>`).join('')}
  <rect x="130" y="1030" width="820" height="4" fill="#EFE9DD"/>
  <g data-win="${L(tNum)},${L(tC2)}"><g data-pop="${L(tNum)}">${['101','102','201','202','301'].map((n,i)=>`<rect x="${125+i*170}" y="1180" width="150" height="100" rx="14" fill="${C.grn}"/><text x="${200+i*170}" y="1248" text-anchor="middle" font-size="46" font-weight="800" fill="#fff">${n}</text>`).join('')}
   <text x="540" y="1360" text-anchor="middle" font-size="44" font-weight="800" fill="${C.grn}">हे 5 flats तुमचे</text></g></g>
  <g data-win="${L(tBhada)},${L(tC3)}"><g data-pop="${L(tBhada)}"><rect x="170" y="1110" width="230" height="230" rx="20" fill="#fff" stroke="${C.red}" stroke-width="7"/><rect x="170" y="1110" width="230" height="62" rx="14" fill="${C.red}"/>
   <text x="285" y="1290" text-anchor="middle" font-size="96" font-weight="900" fill="${C.ink}">+1</text><text x="680" y="1220" text-anchor="middle" font-size="60" font-weight="900" fill="${C.grn}">₹ दरमहा</text><text x="680" y="1300" text-anchor="middle" font-size="60" font-weight="900" fill="${C.grn}">भाडं</text></g></g>
  <g data-win="${L(tC3)},${L(tC4)}"><g data-pop="${L(tC3)}"><rect x="140" y="1120" width="360" height="100" rx="50" fill="#E8F6EC" stroke="${C.grn}" stroke-width="5"/><text x="320" y="1186" text-anchor="middle" font-size="44" font-weight="800" fill="${C.grn}">बांधकाम ✓</text></g>
   <g data-pop="${L(tGahan)}"><rect x="560" y="1120" width="380" height="100" rx="50" fill="#FEE2E2" stroke="${C.red}" stroke-width="5"/><text x="750" y="1186" text-anchor="middle" font-size="44" font-weight="800" fill="${C.red}">गहाण ✗ विक्री ✗</text>
   <text x="540" y="1330" text-anchor="middle" font-size="44" font-weight="800" fill="${C.ink}">POA ची मर्यादा लिहून</text></g></g>
  <g data-pop="${L(tReg)}" data-shake="${L(tReg)}"><g transform="translate(540 1240) rotate(-8)"><rect x="-300" y="-80" width="600" height="160" rx="18" fill="rgba(255,255,255,.9)" stroke="${C.grn}" stroke-width="12"/><text x="0" y="30" text-anchor="middle" font-size="86" font-weight="900" fill="${C.grn}">REGISTERED</text></g></g>`,
  {sfx:'paper_rustle',sfxv:.3});
 HOOKS.push(t=>{document.querySelectorAll('[data-hl]').forEach(e=>{const [a,b]=e.dataset.hl.split(',').map(Number);e.setAttribute('opacity',t>=a&&t<b?1:0)});
  document.querySelectorAll('[data-win]').forEach(e=>{const [a,b]=e.dataset.win.split(',').map(Number);e.style.display=t<b-.05?'':'none'})});
 sfx(L(tReg)+.05,'impact_bass',.35);
 CAP(tKarar,tTeen,[[tKarar,'करारात <span class="b">4 अटी</span>'],[tC1,'flats <span class="b">नंबरसकट</span>'],[tC2,'उशीर = <span class="g">दरमहा भाडं</span>'],[tC3,'POA फक्त <span class="b">बांधकामापुरता</span>'],[tGahan,'जमीन गहाण <span class="r">नाही</span>'],[tC4,'करार <span class="g">registered</span>']]);
}

// ================= 11 · payoff: ₹2 कोटी vs ₹3.75 कोटी (paper) tTeen - tEkat =================
SCN(tTeen,tEkat,PAPER(),`<g data-t="${L(tTeen)}"><text x="540" y="470" text-anchor="middle" font-size="64" font-weight="900" fill="${C.ink}">3 वर्षांनी, हिशोब</text></g>
 <rect x="170" y="1060" width="280" height="260" rx="18" fill="#9AA3AD" data-gy="${L(tVikla)}"/><g data-t="${L(tVikla)}"><text x="310" y="1030" text-anchor="middle" font-size="74" font-weight="900" fill="${C.sl}">₹2 कोटी</text>
 <text x="310" y="1390" text-anchor="middle" font-size="38" font-weight="800" fill="${C.ink}">प्लॉट विकला असता</text></g>
 <rect x="630" y="836" width="280" height="484" rx="18" fill="${C.grn}" data-gy="${L(tPavne)}"/>
 ${[0,1,2,3,4].map(i=>`<g data-pop="${L(tAata)+i*.15}"><rect x="${650+(i%2)*130}" y="${1220-Math.floor(i/2)*100}" width="110" height="80" rx="10" fill="#fff" opacity=".95"/><text x="${705+(i%2)*130}" y="${1272-Math.floor(i/2)*100}" text-anchor="middle" font-size="30" font-weight="800" fill="${C.grnD}">75 L</text></g>`).join('')}
 <g data-t="${L(tPavne)}"><text x="770" y="800" text-anchor="middle" font-size="74" font-weight="900" fill="${C.grn}">₹3.75 कोटी</text></g>
 <g data-t="${L(tAata)}"><text x="770" y="1390" text-anchor="middle" font-size="38" font-weight="800" fill="${C.ink}">5 flats × ₹75 लाख</text></g>
 <rect x="130" y="1320" width="820" height="8" rx="4" fill="${C.ink}"/>`,{sfx:'paper_rustle',sfxv:.3});
TAG(tPavne+.6,tEkat,540,620,'+ ₹1.75 कोटी',C.grn,'#fff',{w:500,sfx:'chime_rise',sfxv:.3});
EX(tTeen,tEkat,880,560);
CAP(tTeen,tEkat,[[tTeen,'3 वर्षांनी'],[tVikla,'विकलं असतं तर <span class="r">₹2 कोटी</span>'],[tAata,'आता <span class="g">5 flats</span>'],[tPavne,'<span class="g">₹3.75 कोटींची</span> मालमत्ता']]);

// ================= 12 · live in one, rent two (cut-away flats) tEkat - tTax =================
{const R=(x,y,c,lab,ex='')=>`<rect x="${x}" y="${y}" width="420" height="300" rx="16" fill="${c}" stroke="${C.th}" stroke-width="6"/><rect x="${x}" y="${y+250}" width="420" height="50" fill="#D9C7A3"/>
  <rect x="${x+40}" y="${y+40}" width="110" height="80" rx="8" fill="#CFE8F7" stroke="#fff" stroke-width="6"/>${ex}<text x="${x+210}" y="${y+290}" text-anchor="middle" font-size="40" font-weight="800" fill="${C.ink}">${lab}</text>`;
 SCN(tEkat,tTax,OUT({trees:0}),`<rect x="80" y="420" width="920" height="780" rx="20" fill="#EDE6DA" stroke="${C.th}" stroke-width="6"/>
  <g data-pop="${L(tEkat)}">${R(110,460,'#FFF6E0','स्वतः राहा',P_('owner',330,700,1.3))}</g>
  <g data-pop="${L(tBhy)}">${R(550,460,'#E8F6EC','भाड्याने ₹',P_('owner',760,700,1.3).replace('owner','builder'))}</g>
  <g data-pop="${L(tBhy)+.25}">${R(110,840,'#E8F6EC','भाड्याने ₹',P_('owner',330,1080,1.3))}</g>
  <g data-pop="${L(tBhy)+.45}">${R(550,840,'#F3F4F6','तुमचा flat')}</g>`);
 CAP(tEkat,tTax,[[tEkat,'एकात <span class="o">स्वतः राहा</span>'],[tBhy,'दोन <span class="g">भाड्याने</span>']]);
}

// ================= 13 · tax (paper) tTax - tE1 =================
SCN(tTax,tE1,PAPER(),`<g data-t="${L(tTax)}"><rect x="140" y="420" width="360" height="380" rx="22" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="140" y="420" width="360" height="90" rx="18" fill="${C.red}"/>
  <text x="320" y="485" text-anchor="middle" font-size="44" font-weight="800" fill="#fff">सहीचा दिवस</text><text x="320" y="700" text-anchor="middle" font-size="150" font-weight="900" fill="${C.ink}">1</text></g>
 <g data-pop="${L(tNahi)}"><path d="M160 440 L480 780 M480 440 L160 780" stroke="${C.red}" stroke-width="18" stroke-linecap="round"/></g>
 <g data-t="${L(tInd)}"><rect x="560" y="440" width="400" height="110" rx="20" fill="#fff" stroke="${C.grn}" stroke-width="5"/><text x="760" y="512" text-anchor="middle" font-size="44" font-weight="800" fill="${C.ink}">individual ✓</text></g>
 <g data-t="${L(tJreg)}"><rect x="560" y="590" width="400" height="110" rx="20" fill="#fff" stroke="${C.grn}" stroke-width="5"/><text x="760" y="662" text-anchor="middle" font-size="44" font-weight="800" fill="${C.ink}">JDA registered ✓</text></g>
 <g data-pop="${L(tCC)}"><rect x="200" y="880" width="680" height="440" rx="22" fill="#fff" stroke="${C.th}" stroke-width="6"/>
  <text x="540" y="990" text-anchor="middle" font-size="54" font-weight="900" fill="${C.nv}">Completion</text><text x="540" y="1060" text-anchor="middle" font-size="54" font-weight="900" fill="${C.nv}">Certificate</text>
  <circle cx="540" cy="1190" r="70" fill="${C.yl}"/><path d="M505 1190 l25 25 45 -50" stroke="${C.ink}" stroke-width="14" fill="none" stroke-linecap="round"/></g>`,{sfx:'paper_rustle',sfxv:.25});
TAG(tVar,tE1,540,1400,'या वर्षी capital gains tax',C.nv,'#fff',{w:900});
CAP(tTax,tE1,[[tTax,'आणि <span class="b">tax</span>?'],[tNahi,'सहीच्या दिवशी <span class="r">नाही</span>'],[tInd,'individual + <span class="g">registered</span>'],[tCC,'<span class="b">completion certificate</span> च्या वर्षी']]);

// ================= 14 · close: one question tE1 - tF =================
SCN(tE1,tF,OUT({mid:PLOT('?',{fence:0})}),`${P_('builder',200)}${P_('owner',880)}`);
TAG(tE1+.2,tFarak,300,640,'जमीन विकत घेतली ✗','#fff',C.bld,{w:520,st:`border:4px solid ${C.bld};font-size:38px`});
TAG(tTv,tFarak,780,640,'जमीन विकली ✗','#fff',C.own,{w:440,st:`border:4px solid ${C.own};font-size:38px`});
TAG(tFarak,tF,540,560,'एक प्रश्न',C.red,'#fff',{w:400,st:'font-size:60px'});
BUB(tYa,tF,640,760,'या जमिनीवर किती flats?','r',{w:900});
CAP(tE1,tF,[[tE1,'builder ने जमीन <span class="k">घेतली नाही</span>'],[tTv,'तुम्ही जमीन <span class="o">विकली नाही</span>'],[tFarak,'फरक <span class="r">एका प्रश्नाचा</span>']]);

// ================= Outro: logo + Follow =================
SCN(tF,END+1,PAPER(),'',{sfx:null});
A({t0:L(tF),t1:END+1,x:540,y:820,w:460,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.18)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(tF+.2,END+1,540,1110,900,`<div style="font:800 50px/1.45 P;color:${C.ink}">अशाच माहितीसाठी</div>`,{enter:'up',sfx:null});
FOLLOW_FLIP(L(tFol)-.4,END+1,tFol+.4,{y:1260,w:620,fs:38,col:C.nv});
X(tF+.4,END+1,540,1500,900,`<div style="font:600 26px/1.5 P;color:${C.sl}">उदाहरणातील आकडे काल्पनिक · tax: Income-tax Act 2025 s.67(14) (पूर्वी 45(5A)) · कायदेशीर सल्ला नाही</div>`,{enter:'fade',sfx:null});
}
