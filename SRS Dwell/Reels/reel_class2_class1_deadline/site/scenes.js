// वर्ग 2 → वर्ग 1, 31 डिसेंबर (18 Dec 2026). Look A "Street story" (same family as reel_jda / reel_tdr_road, user pick). Shared drawings copied from reel_tdr_road.
// Outdoor = sky + city + street + cars + one society (40 windows); maths / documents = beige paper. Elements on spoken word - 0.12 s.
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

// ---------- this reel's drawings ----------
// society building: 5 cols x 8 floors = 40 flats; lit = time windows turn yellow (staggered); lock = time padlock pops on the door
const SOC=(o={})=>{const x0=330,w=420,fh=62,y0=1180,n=8;let s=`<g><rect x="${x0-14}" y="${y0-n*fh-40}" width="${w+28}" height="26" rx="6" fill="#9A4A1E"/><rect x="${x0}" y="${y0-n*fh-16}" width="${w}" height="${n*fh+16}" fill="#F2C48D" stroke="#9A4A1E" stroke-width="5"/>`;
 let k=0;for(let r=0;r<n;r++)for(let c=0;c<5;c++){const lt=o.lit!=null?` data-ct="${(o.lit+k*.025).toFixed(3)}" data-c1="${C.yl}"`:'';
  s+=`<rect${lt} x="${x0+22+c*78}" y="${y0-n*fh+r*fh-4}" width="54" height="38" rx="4" fill="#6BA3D6"/>`;k++}
 s+=`<rect x="${x0+w/2-42}" y="${y0-70}" width="84" height="70" fill="#9A4A1E"/><rect x="${x0+w/2-120}" y="${y0-110}" width="240" height="34" rx="6" fill="#fff" stroke="#9A4A1E" stroke-width="3"/><text x="${x0+w/2}" y="${y0-85}" text-anchor="middle" font-size="22" font-weight="800" fill="#9A4A1E">सहकारी गृहनिर्माण संस्था</text>`;
 if(o.lock!=null)s+=`<g data-pop="${o.lock}"><rect x="${x0+w/2-34}" y="${y0-58}" width="68" height="54" rx="10" fill="${C.ink}"/><path d="M${x0+w/2-20} ${y0-58} v-18 a20 20 0 0 1 40 0 v18" fill="none" stroke="${C.ink}" stroke-width="10"/><circle cx="${x0+w/2}" cy="${y0-34}" r="8" fill="#fff"/></g>`;
 return s+'</g>'};
// signpost on the left: post only (the board is a TAG item so its text can change)
const POST=(x=210)=>`<rect x="${x-7}" y="960" width="14" height="230" fill="#6B4F35"/>`;
// tear-off calendar "31 DEC"
const CAL=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-110" y="-120" width="220" height="240" rx="16" fill="#fff" stroke="${C.ink}" stroke-width="6"/><rect x="-110" y="-120" width="220" height="70" rx="16" fill="${C.red}"/><rect x="-110" y="-70" width="220" height="20" fill="${C.red}"/>
 <circle cx="-55" cy="-120" r="12" fill="${C.ink}"/><circle cx="55" cy="-120" r="12" fill="${C.ink}"/><text x="0" y="-70" text-anchor="middle" font-size="40" font-weight="900" fill="#fff">DEC</text>
 <text x="0" y="80" text-anchor="middle" font-size="130" font-weight="900" fill="${C.ink}">31</text>${o.yr?`<text x="0" y="112" text-anchor="middle" font-size="28" font-weight="800" fill="${C.sl}">2026</text>`:''}
 ${o.ring!=null?`<g data-pop="${o.ring}"><ellipse cx="0" cy="38" rx="100" ry="82" fill="none" stroke="${C.red}" stroke-width="8" transform="rotate(-8)"/></g>`:''}</g>`;
// clock
const CLK=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="110" fill="#fff" stroke="${C.red}" stroke-width="10"/>${[...Array(12)].map((_,i)=>`<rect x="-4" y="-96" width="8" height="18" fill="${C.ink}" transform="rotate(${i*30})"/>`).join('')}<line x1="0" y1="0" x2="0" y2="-66" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="0" x2="50" y2="28" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/></g>`;
// beige paper card
const PCARD=(x,y,w,h,r=0,inner='')=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="#FFFDF3" stroke="#C9B48A" stroke-width="5"/>${inner}</g>`;

function buildScenes(){
const L=t=>Math.max(0,t-.12);
const q=(ph,af=-1)=>{try{return Q(ph,af)}catch(e){console.error(e.message);return Math.max(af,0)}};
const hud=()=>document.getElementById('hud');
const G=(t,o)=>{const el=o.el;
 if(!o.g){o.g={pop:[...el.querySelectorAll('[data-pop]')],ct:[...el.querySelectorAll('[data-ct]')],gy:[...el.querySelectorAll('[data-gy]')],
   car:[...el.querySelectorAll('.car')],cl:el.querySelector('.cl'),city:el.querySelector('.city')};
  for(const e of [...o.g.pop,...o.g.gy]){e.style.transformBox='fill-box';e.style.transformOrigin=e.dataset.gy?'50% 100%':'50% 50%'}}
 const g=o.g;
 for(const e of g.pop){const p=clamp((t-+e.dataset.pop)/.45);e.style.opacity=p>0?Math.min(1,p*2.5):0;e.style.transform=`scale(${p>0?lerp(.6,1,E.out(p)):0})`}
 for(const e of g.ct){if(!e.dataset.c0)e.dataset.c0=e.getAttribute('fill');e.setAttribute('fill',t>=+e.dataset.ct?e.dataset.c1:e.dataset.c0)}
 for(const e of g.gy){const p=E.out(clamp((t-+e.dataset.gy)/.8));e.style.transform=`scaleY(${p})`}
 for(const e of g.car){const sp=+e.dataset.sp,off=+e.dataset.off;e.setAttribute('x',(((t*sp+off)%1500)-200).toFixed(1))}
 if(g.cl)g.cl.style.transform=`translateX(${(t*10)%200-40}px)`;
 if(g.city)g.city.style.transform=`translateX(${-((t-o.t0)*12)}px)`;
};
const SCN=(t0,t1,bg,inner,o={})=>A(Object.assign({t0:L(t0),t1:t1+.05,x:540,y:960,w:1080,cls:'noshadow',z:10,enter:'fade',din:.3,exit:'fade',dout:.25,float:0,
  html:`<svg viewBox="0 0 1080 1920" width="1080" height="1920">${bg}${inner}</svg>`,draw:(t,lt,oo)=>{REVL(t,oo);G(t,oo)},sfx:'whoosh_deep',sfxv:.1},o));
const REVL=(t,o)=>{if(!o.rv)o.rv=[...o.el.querySelectorAll('[data-t]')].map(e=>[e,+e.dataset.t]);
  for(const [e,dt] of o.rv){const p=E.out(clamp((t-dt)/.6));e.style.opacity=p;e.style.transform=`translateY(${(1-p)*24}px)`}};
// gentle entrances only (lesson 2 Dec: "decent thev"): fade-rise 0.45-0.6 s
const X=(t0,t1,x,y,w,html,o={})=>A(Object.assign({t0:L(t0),t1,x,y,w,cls:'chipw noshadow',html,enter:'up',din:.5,exit:'fade',dout:.2,float:0,z:40,sfx:'pop_ui',sfxv:.16},o));
const CAP=(t0,t1,list)=>A({t0:L(t0),t1,x:540,y:1640,w:1060,cls:'chipw noshadow',z:60,enter:'up',din:.4,exit:'fade',dout:.15,float:0,
  html:`<span class="cap">${list[0][1]}</span>`,texts:list.map(([tt,h])=>[L(tt),`<span class="cap">${h}</span>`])});
const TAG=(t0,t1,x,y,txt,bg,fg='#fff',o={})=>X(t0,t1,x,y,o.w||900,`<span class="tg" style="background:${bg};color:${fg};${o.st||''}">${txt}</span>`,o);
const BOARD=(t0,t1,txt,bg,o={})=>TAG(t0,t1,210,900,txt,bg,'#fff',Object.assign({w:300,st:'font-size:36px;padding:12px 22px 6px;border-radius:10px'},o));
const EX=(t0,t1,x,y)=>TAG(t0,t1,x,y,'उदाहरण','#fff',C.sl,{w:300,st:`border:3px solid ${C.th};font-size:32px;padding:8px 18px 4px`,sfx:null});

// ---------- cue times (script words, make_cues_js.py) ----------
const tEk31=q('एकतीस डिसेंबर ही'),tChuk=q('तारीख चुकली'),tFlat=q('प्रत्येक flat'),tSade=q('साडेबारा लाख'),tKuth=q('कुठले पैसे'),
 tAnek=q('अनेक जुन्या'),tSark=q('सरकारी जमिनीवर'),tSat=q('सातबारा किंवा'),tLih=q('लिहिलेलं असतं'),tBhog=q('भोगवटादार'),tV2=q('वर्ग दोन म्हणजे'),
 tJam=q('जमीन पूर्ण'),tVik=q('विकायला'),tPun=q('पुनर्विकासाला'),tParv=q('परवानगी लागते'),
 tV1=q('वर्ग एक केला'),tMal=q('पूर्ण मालकी'),tAdhi=q('अधिमूल्य भरावं'),tKhel=q('खेळ आहे'),tTar=q('तारखेचा'),
 tE2=q('एकतीस डिसेंबर दोन',tTar),tArj=q('अर्ज केला तर',tE2),tSadh=q('साधारण society'),tRR=q('ready reckoner'),tDaha=q('दहा टक्के'),tNantar=q('त्यानंतर'),tSath=q('साठ टक्के'),tSaha=q('सहा पट'),
 tSamja=q('समजा'),tKim=q('सरकारी किंमत'),tDahaK=q('दहा कोटी'),tAaj=q('आज भरा'),tEkK=q('एक कोटी'),tNan2=q('नंतर सहा'),tSahaK=q('सहा कोटी'),tChal=q('चाळीस flats'),
 tAdich=q('अडीच लाख'),tPan=q('पंधरा लाख'),tPanArj=q('पण अर्ज'),tSampl=q('काम संपलं'),tNahi=q('नाही रकमेची'),
 tRak=q('रकमेची नोटीस'),tMud=q('दिलेल्या मुदतीत'),tNahitar=q('नाहीतर जमीन'),tV2b=q('वर्ग दोन आणि',tNahitar),tCid=q('सिडकोची'),tNiyam=q('हा नियम'),
 tTum=q('तुमच्या society चा'),tPahi=q('पाहिलाय'),tVid=q('हा video'),tSec=q('secretary'),tPath=q('ला पाठवा',tSec);
const tF=tPath+1.0, END=tF+3.2; window.END=END; BOKEH_ON=()=>0;

// ---------- HUD: logo plate + section chip ----------
A({parent:hud(),t0:-.5,t1:L(tF),x:170,y:250,w:200,cls:'noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,
  html:`<div style="background:#fff;border:3px solid ${C.th};border-radius:22px;padding:12px 16px;box-shadow:0 8px 20px rgba(39,39,42,.12)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
{const pc=tx=>`<div style="display:inline-block;background:${C.nv};color:#fff;border-radius:999px;padding:16px 36px 10px;font:900 40px/1.2 P;white-space:nowrap">${tx}</div>`;
 A({parent:hud(),t0:-.5,t1:L(tF),x:850,y:250,w:400,cls:'chipw noshadow',z:600,enter:'fade',din:.01,float:0,exit:'fade',dout:.3,html:pc('वर्ग 2 → वर्ग 1'),
  texts:[[0,pc('वर्ग 2 → वर्ग 1')],[L(tAnek),pc('सरकारी जमीन')],[L(tV1),pc('पूर्ण मालकी')],[L(tE2),pc('अधिमूल्य')],[L(tSamja),pc('हिशोब')],[L(tPanArj),pc('लक्षात ठेवा')],[L(tTum),pc('तुमचा सातबारा')]]});}

// ================= 1 · HOOK: 31 DEC, +₹12.5 लाख per flat =================
SCN(0,tAnek,OUT({mid:SOC()}),`<g data-pop="${L(tEk31)}">${CAL(855,690,.85,{ring:L(tEk31)+.5})}</g>`,{sfx:null});
TAG(tSade,tAnek,540,470,'+₹12.5 लाख',C.red,'#fff',{w:620,st:'font-size:84px',sfx:'swoosh',sfxv:.3});
TAG(tFlat,tAnek,540,600,'प्रत्येक flat मागे','#fff',C.ink,{w:520,st:`border:4px solid ${C.red};font-size:42px`});
EX(0,tAnek,170,420);
CAP(0,tAnek,[[0,'<span class="r">31 डिसेंबर</span>'],[tChuk,'ही तारीख <span class="r">चुकली</span> तर'],[tSade,'प्रत्येक flat ला <span class="r">+₹12.5 लाख</span>'],[tKuth,'कुठले पैसे?']]);

// ================= 2a · old societies on government land =================
SCN(tAnek,tSat,OUT({mid:SOC()+POST()}),'');
BOARD(tSark,tSat,'सरकारी जमीन',C.nv);
CAP(tAnek,tSat,[[tAnek,'अनेक <span class="k">जुन्या</span> society'],[tSark,'<span class="b">सरकारी</span> जमिनीवर']]);

// ================= 2b · 7/12 paper, highlighter on भोगवटादार वर्ग-2 =================
SCN(tSat,tJam,PAPER(),`<g data-t="${L(tSat)}">${PCARD(540,900,620,900,-1.5,`
  <text x="0" y="-360" text-anchor="middle" font-size="46" font-weight="900" fill="${C.ink}">गाव नमुना सात (७/१२)</text><line x1="-290" y1="-320" x2="290" y2="-320" stroke="#C9B48A" stroke-width="4"/>
  ${[0,1,2].map(i=>`<text x="-280" y="${-250+i*80}" font-size="34" font-weight="700" fill="${C.sl}">${['गट क्र.','क्षेत्र','धारक'][i]}</text><text x="-20" y="${-250+i*80}" font-size="34" font-weight="700" fill="${C.sl}">${['१२३/अ','0.45 हे.','… सहकारी गृह. संस्था'][i]}</text><line x1="-290" y1="${-225+i*80}" x2="290" y2="${-225+i*80}" stroke="#E8DCC0" stroke-width="3"/>`).join('')}
  <rect x="-300" y="10" width="600" height="110" rx="10" fill="#FFFDF3" data-ct="${L(tBhog)}" data-c1="#FDE68A"/>
  <text x="0" y="86" text-anchor="middle" font-size="56" font-weight="900" fill="${C.nv}">भोगवटादार वर्ग-2</text>
  ${[0,1,2].map(i=>`<rect x="-280" y="${190+i*60}" width="${[480,360,420][i]}" height="18" rx="9" fill="#E8DCC0"/>`).join('')}
  <text x="180" y="400" text-anchor="middle" font-size="64" font-weight="900" fill="#C9B48A" opacity=".45" transform="rotate(-14 180 380)">नमुना</text>`)}</g>`,{sfx:'paper_rustle',sfxv:.25});
TAG(tLih,tJam,540,1450,'सातबारा / प्रॉपर्टी कार्ड','#fff',C.ink,{w:640,st:`border:4px solid ${C.th};font-size:40px`,sfx:null});
CAP(tSat,tJam,[[tSat,'<span class="b">सातबारा</span> / प्रॉपर्टी कार्ड'],[tBhog,'<span class="b">भोगवटादार वर्ग-2</span>']]);

// ================= 3 · not fully yours: lock, sale / redevelopment need permission =================
SCN(tJam,tV1,OUT({mid:SOC({lock:L(tJam)+.2})}),'');
TAG(tVik,tV1,280,470,'विक्री ✗','#fff',C.red,{w:360,st:`border:4px solid ${C.red};font-size:48px`});
TAG(tPun,tV1,740,470,'पुनर्विकास ✗','#fff',C.red,{w:420,st:`border:4px solid ${C.red};font-size:48px`});
TAG(tParv,tV1,540,600,'सरकारी परवानगी',C.nv,'#fff',{w:560,st:'font-size:46px'});
CAP(tJam,tV1,[[tJam,'जमीन <span class="r">पूर्ण तुमची नाही</span>'],[tVik,'<span class="r">विकायला</span>'],[tPun,'<span class="r">पुनर्विकासाला</span>'],[tParv,'सरकारची <span class="b">परवानगी</span>']]);

// ================= 4 · loop 1: Class 1 = full ownership, premium, the date =================
SCN(tV1,tE2,OUT({mid:SOC()+POST()}),'');
BOARD(tV1,tV1+.4,'वर्ग-2',C.nv,{din:.2,sfx:null});
BOARD(tV1+.35,tE2,'वर्ग-1 ✓',C.grn);
TAG(tMal,tE2,600,470,'पूर्ण मालकी',C.grn,'#fff',{w:480,st:'font-size:56px'});
TAG(tAdhi,tE2,600,590,'अधिमूल्य ₹','#FDE68A','#7A5600',{w:420,st:'font-size:46px'});
TAG(tTar,tE2,760,700,'तारखेचा?','#fff',C.red,{w:300,st:`border:4px solid ${C.red};font-size:42px`});
CAP(tV1,tE2,[[tV1,'<span class="g">वर्ग-1</span> केला की'],[tMal,'<span class="g">पूर्ण मालकी</span>'],[tAdhi,'पण <span class="k">अधिमूल्य</span> भरावं लागतं'],[tKhel,'खेळ आहे, <span class="r">तारखेचा</span>']]);

// ================= 5 · 10% before 31 Dec 2026 vs 60% after = 6x (paper) =================
SCN(tE2,tSamja+.5,PAPER(),`<g data-pop="${L(tE2)}">${CAL(540,560,.8,{yr:1})}</g>
 <line x1="520" y1="700" x2="520" y2="1440" stroke="#C9B48A" stroke-width="6" stroke-dasharray="20 14"/>
 <g data-t="${L(tArj)}"><text x="290" y="760" text-anchor="middle" font-size="46" font-weight="900" fill="${C.grn}">अर्ज आधी</text></g>
 <g data-t="${L(tNantar)}"><text x="750" y="760" text-anchor="middle" font-size="46" font-weight="900" fill="${C.red}">नंतर</text></g>
 <rect data-gy="${L(tDaha)}" x="200" y="1310" width="180" height="130" rx="8" fill="${C.grn}"/>
 <g data-pop="${L(tDaha)+.3}"><text x="290" y="1280" text-anchor="middle" font-size="96" font-weight="900" fill="${C.grn}">10%</text></g>
 <rect data-gy="${L(tSath)}" x="660" y="880" width="180" height="560" rx="8" fill="${C.red}"/>
 <g data-pop="${L(tSath)+.4}"><text x="750" y="860" text-anchor="middle" font-size="96" font-weight="900" fill="${C.red}">60%</text></g>
 <line x1="120" y1="1440" x2="960" y2="1440" stroke="${C.ink}" stroke-width="8"/>
 <g data-pop="${L(tSaha)}"><rect x="400" y="1010" width="240" height="140" rx="16" fill="#fff" stroke="${C.ink}" stroke-width="6"/><text x="520" y="1110" text-anchor="middle" font-size="90" font-weight="900" fill="${C.ink}">×6</text></g>`,{sfx:'paper_rustle',sfxv:.25});
TAG(tSadh,tSamja+.5,540,1510,'साधारण society · ready reckoner च्या','#fff',C.sl,{w:900,st:`border:3px solid ${C.th};font-size:34px`,sfx:null,z:45});
CAP(tE2,tSamja+.5,[[tE2,'<span class="r">31 डिसेंबर 2026</span> पर्यंत अर्ज'],[tDaha,'फक्त <span class="g">10%</span>'],[tNantar,'त्यानंतर <span class="r">60%</span>'],[tSaha,'म्हणजे <span class="r">सहा पट</span>']]);

// ================= 6 · example: ₹10 cr land, 40 flats =================
SCN(tSamja+.5,tPanArj,OUT({mid:SOC({lit:L(tChal)})}),'');
TAG(tDahaK,tPanArj,540,430,'जमिनीची सरकारी किंमत ₹10 कोटी','#fff',C.ink,{w:900,st:`border:4px solid ${C.th};font-size:40px`});
X(tAaj,tPanArj,270,560,300,`<div style="background:#FFFDF3;border:5px solid ${C.grn};border-radius:18px;padding:18px 10px 8px;font:900 46px/1.3 P;color:${C.grn}">आज<br>₹1 कोटी</div>`);
X(tNan2,tPanArj,800,560,300,`<div style="background:#FFFDF3;border:5px solid ${C.red};border-radius:18px;padding:18px 10px 8px;font:900 46px/1.3 P;color:${C.red}">नंतर<br>₹6 कोटी</div>`);
TAG(tChal,tPanArj,540,1380,'40 flats','#fff',C.ink,{w:300,st:`border:4px solid ${C.ink};font-size:40px`,z:45});
X(tAdich,tPanArj,300,1500,360,`<div style="background:#FFFDF3;border:5px solid ${C.grn};border-radius:18px;padding:14px 10px 6px;font:900 44px/1.3 P;color:${C.grn}">₹2.5 लाख<span style="font-size:30px;color:${C.sl}"> / flat</span></div>`,{z:45});
X(tPan,tPanArj,665,1500,360,`<div style="background:#FFFDF3;border:5px solid ${C.red};border-radius:18px;padding:14px 10px 6px;font:900 44px/1.3 P;color:${C.red}">₹15 लाख<span style="font-size:30px;color:${C.sl}"> / flat</span></div>`,{z:45});
EX(tSamja+.5,tPanArj,860,340);
CAP(tSamja+.5,tPanArj,[[tSamja+.5,'समजा…'],[tDahaK,'जमीन <span class="b">₹10 कोटी</span>'],[tEkK,'आज <span class="g">₹1 कोटी</span>'],[tSahaK,'नंतर <span class="r">₹6 कोटी</span>'],[tAdich,'<span class="g">₹2.5 लाख</span> की…'],[tPan,'<span class="g">₹2.5 लाख</span> की <span class="r">₹15 लाख</span>?']]);

// ================= 7 · loop 2: applied = done? no =================
SCN(tPanArj,tRak,OUT({}),`${P_('owner',360,1200,3)}
 <g data-pop="${L(tPanArj)+.2}">${PCARD(700,860,300,380,5,`<text x="0" y="-120" text-anchor="middle" font-size="46" font-weight="900" fill="${C.ink}">अर्ज</text>${[0,1,2].map(i=>`<rect x="-110" y="${-70+i*44}" width="${[220,170,200][i]}" height="14" rx="7" fill="#E8DCC0"/>`).join('')}
  <circle cx="0" cy="110" r="58" fill="#DCFCE7" stroke="${C.grn}" stroke-width="7"/><path d="M-28 110 l20 20 l38 -40" stroke="${C.grn}" stroke-width="12" fill="none" stroke-linecap="round"/>`)}</g>
 <g data-pop="${L(tNahi)}"><text x="250" y="650" font-size="170" font-weight="900" fill="${C.red}">?</text></g>`);
TAG(tNahi,tRak,540,470,'नाही!',C.red,'#fff',{w:300,st:'font-size:64px'});
CAP(tPanArj,tRak,[[tPanArj,'अर्ज केला, म्हणजे…'],[tSampl,'काम <span class="g">संपलं</span>?'],[tNahi,'<span class="r">नाही</span>']]);

// ================= 8 · pay in time or back to Class 2; CIDCO lease land is different =================
SCN(tRak,tTum,OUT({mid:POST()}),`<g data-pop="${L(tRak)}">${PCARD(480,820,420,440,-3,`<text x="0" y="-150" text-anchor="middle" font-size="48" font-weight="900" fill="${C.ink}">नोटीस</text>${[0,1].map(i=>`<rect x="-160" y="${-100+i*44}" width="${[320,240][i]}" height="14" rx="7" fill="#E8DCC0"/>`).join('')}
  <text x="0" y="40" text-anchor="middle" font-size="52" font-weight="900" fill="${C.nv}">₹ अधिमूल्य</text><text x="0" y="130" text-anchor="middle" font-size="44" font-weight="900" fill="${C.red}">मुदतीत भरा</text>`)}</g>
 <g data-pop="${L(tMud)}">${CLK(850,760,.9)}</g>`);
BOARD(tNahitar,tTum,'परत वर्ग-2',C.red,{w:320});
TAG(tCid,tTum,540,1080,'सिडको lease जमीन ≠ हा नियम','#E0F2FE','#0369A1',{w:640,st:'border:4px solid #0369A1;font-size:36px',z:45});
CAP(tRak,tTum,[[tRak,'<span class="b">रकमेची नोटीस</span> आली की'],[tMud,'<span class="g">मुदतीत</span> पैसे भरा'],[tNahitar,'नाहीतर <span class="r">परत वर्ग-2</span>'],[tCid,'<span class="b">सिडको</span> lease जमीन वेगळी'],[tNiyam,'हा नियम <span class="r">लागू नाही</span>']]);

// ================= 9 · CTA: your 7/12? send to the secretary =================
SCN(tTum,tF,OUT({mid:SOC()}),'');
COMMENT_BOX(L(tTum),tF,tTum+.6,tPahi+.6,'आमचा सातबारा: वर्ग __',{y:520,w:760});
TAG(tVid,tF,540,780,'➤ secretary ला पाठवा',C.grn,'#fff',{w:620,st:'font-size:46px'});
CAP(tTum,tF,[[tTum,'तुमचा <span class="b">सातबारा</span> पाहिलाय?'],[tVid,'आजच <span class="g">secretary</span> ला पाठवा']]);

// ================= Outro: logo + Follow (no voice) =================
SCN(tF,END+1,PAPER(),'',{sfx:null});
A({t0:L(tF),t1:END+1,x:540,y:820,w:460,cls:'noshadow',z:50,enter:'zoom',din:.5,float:0,
  html:`<div style="background:#FBF6EA;border-radius:30px;padding:40px 46px;box-shadow:0 24px 50px rgba(0,0,0,.18)"><img src="a/logo_gold.png" style="width:100%;display:block"></div>`});
X(tF+.2,END+1,540,1110,900,`<div style="font:800 50px/1.45 P;color:${C.ink}">अशाच माहितीसाठी</div>`,{sfx:null});
FOLLOW_FLIP(tF+.6,END+1,tF+1.6,{y:1260,w:620,fs:38,col:C.nv});
X(tF+.4,END+1,540,1500,940,`<div style="font:600 26px/1.5 P;color:${C.sl}">उदाहरणातील आकडे काल्पनिक · स्रोत: महाराष्ट्र जमीन महसूल (वर्ग-2 → वर्ग-1 रूपांतरण) सुधारणा नियम 2026, राजपत्र 30.04.2026 · मुंबईतील शासकीय जमिनीवरील संस्थांसाठी 5% निर्णय (नोव्हें 2026): तुमचा दर तपासा · माहिती दि. 18.12.2026 · कायदेशीर सल्ला नाही</div>`,{enter:'fade',sfx:null});
}
