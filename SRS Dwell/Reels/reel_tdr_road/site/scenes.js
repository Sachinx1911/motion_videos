// TDR: जागा रस्त्याला, हक्क तुमच्या नावावर (16 Dec 2026). Same look as reel_jda ("Street story", reference style, look.md Recipe v2).
// Outdoor = sky + city + street + cars; maths = beige paper; agreement = wood desk. Palette #12 Sky Brick. Elements on spoken word - 0.12 s.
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
// plot with a front strip (the part that goes to the road). ct = time the strip turns into road. sign text optional
const PLOT2=(o={})=>`<polygon points="150,1180 930,1180 850,960 230,960" fill="#8FC46A"/>
 <g ${o.ct!=null?`data-ct="${o.ct}" data-c1="${C.road}" data-s1="#fff"`:''} fill="${o.red?'#FCA5A5':'#B7DB8F'}" stroke="${o.red?C.red:'#fff'}"><polygon points="150,1180 930,1180 905,1105 175,1105" stroke-width="6" stroke-dasharray="22 14"/></g>
 <g ${o.ct!=null?`data-ct="${o.ct}" data-c1="#fff"`:''} fill="${C.ink}"><text x="540" y="1160" text-anchor="middle" font-size="44" font-weight="900">1,000 sq ft</text></g>
 ${o.sign?`<g ${o.signT?`data-pop="${o.signT}"`:''}><rect x="534" y="860" width="12" height="130" fill="#6B4F35"/><rect x="400" y="760" width="280" height="120" rx="12" fill="#fff" stroke="${C.ink}" stroke-width="6"/>
 <text x="540" y="836" text-anchor="middle" font-size="44" font-weight="900" fill="${C.ink}">${o.sign}</text></g>`:''}
 ${o.redT?`<g data-t="${o.redT}"><polygon points="150,1180 930,1180 905,1105 175,1105" fill="${C.red}" opacity=".45"/></g>`:''}
 ${o.line?`<g data-pop="${o.line}"><line x1="150" y1="1100" x2="930" y2="1100" stroke="${C.red}" stroke-width="10" stroke-dasharray="30 18"/></g>`:''}`;
// municipal corporation building, base on y (default footpath), centre x, scale s
const CORP=(x,y=1200,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-200" y="-330" width="400" height="330" fill="#F4EFE6" stroke="#B9AE9A" stroke-width="6"/>
 <polygon points="-230,-330 230,-330 0,-450" fill="#E9D3B0" stroke="#B9AE9A" stroke-width="6"/><rect x="-230" y="-340" width="460" height="22" fill="#C9BFAE"/>
 ${[-150,-75,0,75,150].map(cx=>`<rect x="${cx-16}" y="-300" width="32" height="230" fill="#fff" stroke="#D6CCBB" stroke-width="3"/>`).join('')}
 <rect x="-50" y="-110" width="100" height="110" rx="6" fill="#8A6B4F"/><rect x="-170" y="-70" width="340" height="14" fill="#D6CCBB"/>
 <rect x="-130" y="-420" width="260" height="0"/><text x="0" y="-360" text-anchor="middle" font-size="40" font-weight="900" fill="${C.nv}">महापालिका</text></g>`;
// DRC card: centre x,y, scale s
const DRC=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-190" y="-125" width="380" height="250" rx="18" fill="#fff" stroke="${C.nv}" stroke-width="7"/>
 <rect x="-190" y="-125" width="380" height="70" rx="14" fill="${C.nv}"/><text x="0" y="-74" text-anchor="middle" font-size="46" font-weight="900" fill="#fff">DRC</text>
 <text x="0" y="0" text-anchor="middle" font-size="44" font-weight="900" fill="${C.grn}">2,000 sq ft</text>
 <text x="0" y="62" text-anchor="middle" font-size="32" font-weight="800" fill="${C.ink}">${o.name||'मालक: तुम्ही'}</text>
 <circle cx="140" cy="80" r="30" fill="none" stroke="${C.red}" stroke-width="5"/></g>`;
// builder's tower: base floors + extra TDR floors popping on top at ex
const BT=(x,ex)=>{const w=300,h=88,y0=1190;let s='';for(let i=0;i<6;i++)s+=`<rect x="${x-w/2}" y="${y0-(i+1)*h}" width="${w}" height="${h-8}" rx="8" fill="#FBF8F2" stroke="#B9AE9A" stroke-width="4"/>${[0,1,2].map(k=>`<rect x="${x-w/2+30+k*90}" y="${y0-(i+1)*h+18}" width="56" height="44" fill="#CFE8F7"/>`).join('')}`;
 for(let i=6;i<9;i++)s+=`<g data-pop="${(ex+(i-6)*.25).toFixed(2)}"><rect x="${x-w/2}" y="${y0-(i+1)*h}" width="${w}" height="${h-8}" rx="8" fill="${C.bldL}" stroke="${C.bld}" stroke-width="5"/><text x="${x}" y="${y0-(i+1)*h+56}" text-anchor="middle" font-size="40" font-weight="900" fill="${C.bldD}">TDR</text></g>`;
 return s};

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const q=(ph,af=-1)=>{try{return Q(ph,af)}catch(e){console.error(e.message);return Math.max(af,0)}};
const END=79.4;window.END=END;BOKEH_ON=()=>0;
const hud=()=>document.getElementById('hud');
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
const tMahaP=q('महापालिकेला फुकट'),tFuk=q('फुकट दिली'),tRup=q('एक रुपया'),tTari=q('तरी कमावले'),t60=q('साठ लाख'),tPaise=q('पैसे न घेता'),tMaha=q('महापालिका परतफेड'),
 tSamja=q('समजा'),tPan=q('पनवेलजवळ'),tRasta=q('रस्ता रुंद'),tTuk=q('तुकडा जाणार'),tRokh=q('महापालिकेकडे रोख'),tPr=q('तुम्ही एकच'),tMag=q('मग बदल्यात'),
 tUtt=q('उत्तर'),tTDR=q('TDR',tUtt),tBandh=q('बांधकामाचा हक्क'),tKag=q('कागदावर'),tJd=q('जागा दिली हजार'),tHm=q('हक्क मिळतो'),tDup=q('साधारण दुप्पट'),
 t2k=q('दोन हजार स्क्वेअर',tDup),tNav=q('तुमच्या नावावर',tDup),tHa=q('हा हक्क'),tKon=q('कोण घेतो'),tDus=q('दुसऱ्या भागातला'),tMaj=q('जास्त मजले'),tLag=q('TDR लागतो'),
 tRisk=q('पण जागा गेली'),tKagad=q('कागद मिळालाच'),tRh=q('रस्ताही गेला'),tHk=q('आणि हक्कही'),tMhn=q('म्हणून तीन'),tC1=q('एक जागा',tMhn),tKarj=q('कर्ज किंवा'),
 tC2=q('दोन DRC'),tCert=q('हक्काचं certificate'),tC3=q('तीन विकताना'),tReg=q('registered',tC3),tNond=q('महापालिकेची नोंद'),tAata=q('आता हिशोब'),tBhav=q('जमिनीचा भाव'),
 t30=q('तीस लाखांची'),t2kT=q('दोन हजार स्क्वेअर फूट TDR'),t60b=q('साठ लाख',t30),tFak=q('फक्त TDR'),tTax=q('tax लागू'),tCA=q('CA ला'),tE1=q('महापालिकेने पैसे'),
 tTv=q('तुम्ही जागा विकली'),tFarak=q('फरक फक्त'),tRas2=q('रस्त्याला गेलेल्या'),tF=q('अशाच माहितीसाठी'),tFol=q('फॉलो करा');

// ---------- HUD: logo plate + section chip ----------
A({parent:hud(),t0:-.5,t1:L(tF),x:170,y:250,w:200,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:3px solid ${C.th};border-radius:22px;padding:12px 16px;box-shadow:0 8px 20px rgba(39,39,42,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
{const pc=tx=>`<div style="display:inline-block;background:${C.nv};color:#fff;border-radius:999px;padding:16px 36px 10px;font:900 40px/1.2 P;white-space:nowrap">${tx}</div>`;
 A({parent:hud(),t0:-.5,t1:L(tF),x:860,y:250,w:380,cls:'chipw noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:pc('TDR'),
  texts:[[0,pc('TDR')],[L(tSamja),pc('गोष्ट')],[L(tUtt),pc('TDR')],[L(tRisk),pc('धोका')],[L(tMhn),pc('3 गोष्टी')],[L(tAata),pc('हिशोब')],[L(tFak),pc('tax')],[L(tE1),pc('TDR')]]});}

// ================= 1 · HOOK: strip of the plot goes to the road, ₹0, ₹60 लाख =================
SCN(0,tPaise,OUT({mid:PLOT2({ct:L(tFuk),sign:'प्लॉट'})}),`${P_('owner',110)}`,{sfx:null});
TAG(tRup,tPaise,250,560,'₹0 घेतले','#fff',C.red,{w:360,st:`border:4px solid ${C.red}`});
TAG(t60,tPaise,700,600,'₹60 लाख',C.grn,'#fff',{w:500,st:'font-size:76px',sfx:'chime_rise',sfxv:.28});
EX(0,tPaise,900,700);
CAP(0,tPaise,[[0,'<span class="o">1,000 sq ft</span> जागा'],[tMahaP,'महापालिकेला <span class="r">फुकट</span>'],[tRup,'एक रुपया <span class="r">नाही</span>'],[tTari,'तरी कमावले…'],[t60,'<span class="g">₹60 लाख</span>']]);

// ================= 2 · loop 1: how does the corporation pay back? =================
SCN(tPaise,tSamja,OUT({tx1:-200}),`${CORP(700,1200,1.15)}${P_('owner',190,1200,2.8)}<g data-pop="${L(tPaise)+.3}"><text x="290" y="760" font-size="170" font-weight="900" fill="${C.red}">?</text></g>`);
TAG(tMaha,tSamja,700,430,'परतफेड कशी?','#fff',C.red,{w:600,st:`border:4px solid ${C.red};font-size:56px`});
CAP(tPaise,tSamja,[[tPaise,'पैसे न घेता <span class="g">₹60 लाख</span>?'],[tMaha,'महापालिका <span class="b">परतफेड</span> कशी?']]);

// ================= 3 · setup: plot near Panvel, road widening, strip goes =================
SCN(tSamja,tPr,OUT({mid:PLOT2({sign:'पनवेलजवळ',signT:L(tPan),line:L(tRasta),redT:L(tTuk)})}),`${P_('owner',110)}`);
TAG(tRasta,tPr,540,520,'रस्ता रुंदीकरण','#fff',C.ink,{w:560,st:`border:4px solid ${C.yl}`});
TAG(tTuk,tPr,830,960,'हा तुकडा जाणार','#fff',C.red,{w:440,st:`border:4px solid ${C.red};font-size:38px`});
TAG(tRokh,tPr,300,680,'रोख पैसे ✗',C.red,'#fff',{w:400});
EX(tSamja,tPr,900,700);
CAP(tSamja,tPr,[[tSamja,'समजा, <span class="o">पनवेलजवळ</span> प्लॉट'],[tRasta,'रस्ता <span class="b">रुंद</span> होणार'],[tTuk,'<span class="r">1,000 sq ft</span> जाणार'],[tRokh,'रोख पैसे <span class="r">नाहीत</span>']]);

// ================= 4 · one question =================
SCN(tPr,tUtt,OUT({tx1:-200}),`${P_('owner',230,1200,3)}${CORP(780,1200,.95)}`);
BUB(tMag,tUtt,420,640,'मग बदल्यात काय?','l',{w:700});
CAP(tPr,tUtt,[[tPr,'<span class="b">एकच</span> प्रश्न विचारा'],[tMag,'मग <span class="b">बदल्यात</span> काय?']]);

// ================= 5a · TDR reveal (paper) =================
SCN(tUtt,tJd,PAPER(),`<g data-pop="${L(tTDR)}"><text x="540" y="640" text-anchor="middle" font-size="200" font-weight="900" fill="${C.nv}">TDR</text></g>
 <g data-t="${L(tTDR)+.35}"><text x="540" y="730" text-anchor="middle" font-size="42" font-weight="700" fill="${C.sl}">Transferable Development Rights</text></g>
 <g data-pop="${L(tBandh)}"><rect x="130" y="860" width="820" height="150" rx="28" fill="#fff" stroke="${C.bld}" stroke-width="7"/>
  <text x="540" y="960" text-anchor="middle" font-size="62" font-weight="900" fill="${C.bld}">बांधकामाचा हक्क</text></g>
 <g data-pop="${L(tKag)}"><g transform="translate(540 1240) rotate(-4)"><rect x="-150" y="-170" width="300" height="340" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="6"/>
  ${[0,1,2,3,4].map(i=>`<rect x="-110" y="${-120+i*52}" width="${i==4?120:220}" height="14" rx="7" fill="#D6CCBB"/>`).join('')}<text x="0" y="150" text-anchor="middle" font-size="40" font-weight="900" fill="${C.nv}">कागदावर</text></g></g>`,{sfx:'impact_bass',sfxv:.3});
CAP(tUtt,tJd,[[tUtt,'उत्तर, <span class="b">TDR</span>'],[tBandh,'<span class="k">बांधकामाचा</span> हक्क'],[tKag,'<span class="b">कागदावर</span>']]);

// ================= 5b · maths 1,000 × 2 = 2,000 sq ft (paper) =================
SCN(tJd,tHa,PAPER(),`<g data-pop="${L(tJd)}"><rect x="110" y="480" width="360" height="300" rx="24" fill="#B7DB8F" stroke="#fff" stroke-width="6" stroke-dasharray="22 14"/>
  <text x="290" y="640" text-anchor="middle" font-size="58" font-weight="900" fill="${C.ink}">1,000</text><text x="290" y="700" text-anchor="middle" font-size="38" font-weight="800" fill="${C.ink}">sq ft दिली</text></g>
 <g data-pop="${L(tDup)}"><text x="590" y="670" text-anchor="middle" font-size="96" font-weight="900" fill="${C.bld}">× 2</text></g>
 <g data-pop="${L(t2k)}">${DRC(540,1050,1.5)}</g>
 <g data-t="${L(tNav)}"><text x="540" y="1340" text-anchor="middle" font-size="54" font-weight="900" fill="${C.grn}">तुमच्या नावावर ✓</text></g>
 <g data-pop="${L(tHm)}"><text x="870" y="610" text-anchor="middle" font-size="44" font-weight="900" fill="${C.nv}">हक्क</text><text x="870" y="670" text-anchor="middle" font-size="44" font-weight="900" fill="${C.nv}">मिळतो</text></g>`,{sfx:'paper_rustle',sfxv:.3});
TAG(tDup,tHa,540,420,'साधारण दुप्पट (UDCPR)',C.nv,'#fff',{w:700,st:'font-size:40px'});
EX(tJd,tHa,900,1440);
CAP(tJd,tHa,[[tJd,'जागा दिली <span class="o">1,000</span>'],[tDup,'हक्क <span class="b">साधारण दुप्पट</span>'],[t2k,'<span class="g">2,000 sq ft</span>'],[tNav,'<span class="g">तुमच्या नावावर</span>']]);

// ================= 6 · who buys: builder elsewhere needs extra floors =================
SCN(tHa,tRisk,OUT({tx1:-200,tx2:1300}),`${P_('owner',140,1200,2.3)}<g data-pop="${L(tHa)+.2}">${DRC(220,640,.62)}</g>
 ${BT(720,L(tMaj))}<g data-t="${L(tDus)}">${P_('builder',990,1200,2.3)}</g>`);
TAG(tLag,tRisk,720,330,'TDR लागतो',C.bld,'#fff',{w:440});
CAP(tHa,tRisk,[[tHa,'हा हक्क <span class="b">विकत कोण</span> घेतो?'],[tDus,'दुसऱ्या भागातला <span class="k">builder</span>'],[tMaj,'<span class="k">जास्त मजले</span> हवेत'],[tLag,'त्यासाठी <span class="k">TDR</span> लागतो']]);

// ================= 7 · loop 2 risk: land gone, paper never came =================
SCN(tRisk,tMhn,OUT({mid:PLOT2({ct:0}),trees:0}),`${P_('owner',150,1200,2.6)}<g data-pop="${L(tRisk)+.3}"><text x="250" y="780" font-size="150" font-weight="900" fill="${C.red}">?</text></g>
 <g data-pop="${L(tKagad)}">${DRC(760,700,.85)}<path d="M600 590 L920 810 M920 590 L600 810" stroke="${C.red}" stroke-width="16" stroke-linecap="round"/></g>`);
TAG(tRh,tMhn,420,420,'रस्ताही गेला, हक्कही!','#fff',C.red,{w:800,st:`border:4px solid ${C.red}`});
CAP(tRisk,tMhn,[[tRisk,'जागा <span class="r">गेली</span>'],[tKagad,'कागद <span class="r">मिळालाच नाही</span> तर?'],[tRh,'<span class="r">रस्ताही गेला</span>'],[tHk,'आणि <span class="r">हक्कही</span>']]);

// ================= 8 · 3 conditions (wood desk) =================
{const rows=[[tC1,'1. जागा registered करारानेच'],[tC2,'2. DRC तुमच्या नावावर'],[tC3,'3. विक्री registered + नोंद']];
 const nx=[tC2,tC3,tAata];
 SCN(tMhn,tAata,WOOD(),`<g data-t="${L(tMhn)}"><rect x="70" y="380" width="940" height="1080" rx="22" fill="#fff" stroke="${C.th}" stroke-width="5"/>
  <text x="540" y="480" text-anchor="middle" font-size="58" font-weight="900" fill="${C.nv}">TDR: 3 गोष्टी</text><rect x="130" y="512" width="820" height="5" fill="#EFE9DD"/></g>
  ${rows.map(([tt,tx],i)=>`<rect x="100" y="${545+i*115}" width="880" height="96" rx="16" fill="#FFF3B0" opacity="0" data-hl="${L(tt)},${L(nx[i])}"/><g data-t="${L(tt)}"><text x="130" y="${610+i*115}" font-size="50" font-weight="800" fill="${C.ink}">${tx}</text></g>`).join('')}
  <rect x="130" y="920" width="820" height="4" fill="#EFE9DD"/>
  <g data-win="${L(tC1)},${L(tC2)}"><g data-pop="${L(tKarj)}"><rect x="130" y="1050" width="380" height="110" rx="55" fill="#FEE2E2" stroke="${C.red}" stroke-width="5"/><text x="320" y="1122" text-anchor="middle" font-size="48" font-weight="800" fill="${C.red}">कर्ज ✗</text>
   <rect x="570" y="1050" width="380" height="110" rx="55" fill="#FEE2E2" stroke="${C.red}" stroke-width="5"/><text x="760" y="1122" text-anchor="middle" font-size="48" font-weight="800" fill="${C.red}">वाद ✗</text>
   <text x="540" y="1270" text-anchor="middle" font-size="44" font-weight="800" fill="${C.ink}">जमीन स्वच्छ, मगच हस्तांतरण</text></g></g>
  <g data-win="${L(tC2)},${L(tC3)}"><g data-pop="${L(tC2)+.1}">${DRC(540,1170,1.2,{name:'हक्काचं certificate'})}</g></g>
  <g data-pop="${L(tReg)}" data-shake="${L(tReg)}"><g transform="translate(400 1110) rotate(-8)"><rect x="-260" y="-70" width="520" height="140" rx="18" fill="rgba(255,255,255,.9)" stroke="${C.grn}" stroke-width="11"/><text x="0" y="28" text-anchor="middle" font-size="76" font-weight="900" fill="${C.grn}">REGISTERED</text></g></g>
  <g data-pop="${L(tNond)}" data-shake="${L(tNond)}"><circle cx="790" cy="1290" r="130" fill="rgba(255,255,255,.9)" stroke="${C.nv}" stroke-width="10"/><circle cx="790" cy="1290" r="108" fill="none" stroke="${C.nv}" stroke-width="4"/>
   <text x="790" y="1278" text-anchor="middle" font-size="38" font-weight="900" fill="${C.nv}">महापालिका</text><text x="790" y="1330" text-anchor="middle" font-size="40" font-weight="900" fill="${C.nv}">नोंद ✓</text></g>`,
  {sfx:'paper_rustle',sfxv:.3});
 HOOKS.push(t=>{document.querySelectorAll('[data-hl]').forEach(e=>{const [a,b]=e.dataset.hl.split(',').map(Number);e.setAttribute('opacity',t>=a&&t<b?1:0)});
  document.querySelectorAll('[data-win]').forEach(e=>{const [a,b]=e.dataset.win.split(',').map(Number);e.style.display=t<b-.05?'':'none'})});
 sfx(L(tReg)+.05,'impact_bass',.35);sfx(L(tNond)+.05,'impact_bass',.3);
 CAP(tMhn,tAata,[[tMhn,'<span class="b">3 गोष्टी</span> पक्क्या करा'],[tC1,'जागा <span class="g">registered</span> करारानेच'],[tKarj,'कर्ज, वाद <span class="r">नको</span>'],[tC2,'<span class="b">DRC</span> = हक्काचं certificate'],[tCert,'<span class="g">तुमच्या नावावर</span> हातात'],[tC3,'विक्री करार <span class="g">registered</span>'],[tNond,'DRC वर <span class="b">महापालिकेची नोंद</span>']]);
}

// ================= 9 · payoff ₹30 लाख vs ₹60 लाख (paper) =================
SCN(tAata,tFak,PAPER(),`<g data-t="${L(tAata)}"><text x="540" y="470" text-anchor="middle" font-size="64" font-weight="900" fill="${C.ink}">आता हिशोब</text></g>
 <g data-t="${L(tBhav)}"><rect x="250" y="530" width="580" height="90" rx="45" fill="#fff" stroke="${C.th}" stroke-width="4"/><text x="540" y="590" text-anchor="middle" font-size="44" font-weight="800" fill="${C.ink}">भाव ₹3,000 / sq ft</text></g>
 <rect x="170" y="1050" width="280" height="270" rx="18" fill="#9AA3AD" data-gy="${L(t30)}"/><g data-t="${L(t30)}"><text x="310" y="1020" text-anchor="middle" font-size="74" font-weight="900" fill="${C.sl}">₹30 लाख</text>
 <text x="310" y="1385" text-anchor="middle" font-size="36" font-weight="800" fill="${C.ink}">जमीन 1,000 sq ft</text></g>
 <rect x="630" y="780" width="280" height="540" rx="18" fill="${C.grn}" data-gy="${L(t60b)}"/><g data-t="${L(t60b)}"><text x="770" y="750" text-anchor="middle" font-size="74" font-weight="900" fill="${C.grn}">₹60 लाख</text></g>
 <g data-t="${L(t2kT)}"><text x="770" y="1385" text-anchor="middle" font-size="36" font-weight="800" fill="${C.ink}">TDR 2,000 sq ft</text></g>
 <rect x="130" y="1320" width="820" height="8" rx="4" fill="${C.ink}"/>`,{sfx:'paper_rustle',sfxv:.3});
TAG(t60b+.5,tFak,540,880,'दुप्पट',C.grn,'#fff',{w:260,sfx:'chime_rise',sfxv:.3});
EX(tAata,tFak,880,1470);
CAP(tAata,tFak,[[tAata,'आता <span class="b">हिशोब</span>'],[tBhav,'भाव <span class="b">₹3,000</span> / sq ft'],[t30,'जमीन = <span class="r">₹30 लाख</span>'],[t2kT,'TDR 2,000 sq ft'],[t60b,'= <span class="g">₹60 लाख</span>']]);

// ================= 10 · tax line (paper) =================
SCN(tFak,tE1,PAPER(),`<g data-t="${L(tFak)}">${DRC(300,700,1)}</g>
 <g data-t="${L(tFak)+.3}"><path d="M520 700 H640" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><path d="M620 670 L660 700 L620 730" stroke="${C.ink}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <circle cx="800" cy="700" r="110" fill="${C.yl}"/><text x="800" y="735" text-anchor="middle" font-size="110" font-weight="900" fill="${C.ink}">₹</text></g>
 <g data-pop="${L(tTax)}"><rect x="290" y="930" width="500" height="150" rx="28" fill="#fff" stroke="${C.red}" stroke-width="7"/><text x="540" y="1030" text-anchor="middle" font-size="70" font-weight="900" fill="${C.red}">tax?</text></g>
 <g data-pop="${L(tCA)}"><rect x="290" y="1140" width="500" height="150" rx="75" fill="${C.nv}"/><text x="540" y="1238" text-anchor="middle" font-size="60" font-weight="900" fill="#fff">आधी CA ला</text></g>`,{sfx:'paper_rustle',sfxv:.25});
CAP(tFak,tE1,[[tFak,'TDR <span class="b">विकला</span> की'],[tTax,'<span class="r">tax</span> लागू शकतो'],[tCA,'<span class="b">CA</span> ला आधी विचारा']]);

// ================= 11 · close: one paper, is the DRC with you? =================
SCN(tE1,tF,OUT({tx1:-200,tx2:1300}),`${CORP(290,1200,.9)}${P_('owner',840,1200,2.6)}<g data-pop="${L(tRas2)}">${DRC(840,500,.7)}</g>`);
TAG(tE1+.2,tFarak,290,640,'पैसे दिले ✗','#fff',C.nv,{w:400,st:`border:4px solid ${C.nv};font-size:40px`});
TAG(tTv,tFarak,800,640,'जागा विकली ✗','#fff',C.own,{w:440,st:`border:4px solid ${C.own};font-size:40px`});
TAG(tFarak,tRas2,540,520,'एका कागदाचा फरक',C.red,'#fff',{w:700,st:'font-size:54px'});
BUB(tRas2+.5,tF,420,720,'DRC तुमच्याकडे आहे का?','l',{w:720});
CAP(tE1,tF,[[tE1,'महापालिकेने पैसे <span class="b">दिले नाहीत</span>'],[tTv,'तुम्ही जागा <span class="o">विकली नाही</span>'],[tFarak,'फरक <span class="r">एका कागदाचा</span>'],[tRas2,'<span class="b">DRC</span> तुमच्याकडे आहे का?']]);

// ================= Outro: logo + Follow =================
SCN(tF,END+1,PAPER(),'',{sfx:null});
A({t0:L(tF),t1:END+1,x:540,y:820,w:460,cls:'noshadow',z:50,enter:'zoom',din:.4,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.18)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(tF+.2,END+1,540,1110,900,`<div style="font:800 50px/1.45 P;color:${C.ink}">अशाच माहितीसाठी</div>`,{enter:'up',sfx:null});
FOLLOW_FLIP(L(tFol)-.4,END+1,tFol+.4,{y:1260,w:620,fs:38,col:C.nv});
X(tF+.4,END+1,540,1500,900,`<div style="font:600 26px/1.5 P;color:${C.sl}">उदाहरणातील आकडे काल्पनिक · TDR: UDCPR 2020 (दिलेल्या जागेच्या 2 पट; गर्दीच्या भागात 3 पट) · TDR चा दर बाजारावर · कायदेशीर / कर सल्ला नाही</div>`,{enter:'fade',sfx:null});
}
