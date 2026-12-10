// Chai tapri: "Ek cup chai Rs 10" (new account, 16:9). Look: Kagaz cut-out (look.md). Storyboard: out/storyboard_layout.html
// Rules: every element starts at its spoken word minus LEAD (q()); numbers count for their phrase; nothing loops or floats.
const END=253.4, LEAD=.12;window.END=END;   // Studio reads window.END for the timeline length
const C={bg:'#F3E7D3',paper:'#FFFAF0',tan:'#E4D2B4',brown:'#4A2C1A',chai:'#B5713A',foam:'#D39A62',terra:'#C8552F',steel:'#8D99A6',steelD:'#687581',flame:'#F08A24',green:'#4F9A5B',red:'#D62828',ink:'#3A2416',mu:'#7B604B',blue:'#4F7FA6'};
const LOG=[];let UID=0,PAR=null;const CHANNEL='Mr. Sachin Thombare';
const q=(ph,after)=>Q(ph,after)-LEAD;
const RU=`<svg viewBox="0 0 62 100" style="display:inline-block;height:.79em;width:.47em;margin-right:.07em;overflow:visible"><path d="M2 8H60M2 34H60M2 8H20Q46 8 46 34Q46 60 18 60H6L42 99" fill="none" stroke="currentColor" stroke-width="14"/></svg>`;
const R=s=>RU+s, IN=n=>n.toLocaleString('en-IN');

// ---------- helpers ----------
function SCENE(t0,t1){const el=document.createElement('div');el.className='scn';stage().appendChild(el);PAR=el;
  HOOKS.push(t=>{if(t<t0-.01||t>t1){el.style.display='none';return}el.style.display='block';const pi=clamp((t-t0)/.5),po=clamp((t-(t1-.45))/.45);
    el.style.opacity=1-po;el.style.transform=`translateX(${(1-E.out(pi))*70-120*E.inout(po)}px)`});
  if(t0>1)sfx(t0,'paper_rustle',.35);return el}
const ev=d=>(t,lt)=>E.out(clamp(lt/d));
const VAR={rise:(t,lt)=>({dy:(1-E.out(clamp(lt/.4)))*26}),L:(t,lt)=>({dx:-(1-E.out(clamp(lt/.4)))*36}),R:(t,lt)=>({dx:(1-E.out(clamp(lt/.4)))*36}),lay:(t,lt)=>({s:1.07-.07*E.out(clamp(lt/.4))}),none:()=>null};
function S(t0,x,y,w,html,o={}){LOG.push([+t0.toFixed(2),o.name||html.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,44)||'art',o.seq?1:0]);
  return A(Object.assign({parent:PAR,t0,t1:9999,x,y,w,html,enter:'fade',din:.36,exit:'fade',dout:.3,float:0,fn:VAR[o.v||'rise']},o))}
const tx=(html,o={})=>{const {size=48,weight=600,align='left',color=C.ink,imp=0,lh=1.15}=o;return `<div ${imp?'class="n"':''} style="font-size:${size}px;${imp?'':`font-weight:${weight};line-height:${lh};`}text-align:${align};color:${color};white-space:nowrap">${html}</div>`};
const tpos=(x,o)=>{const w=o.w||900,a=o.align||'left';return a==='left'?x+w/2:a==='right'?x-w/2:x};
function T(t0,x,y,html,o={}){return S(t0,tpos(x,o),y,o.w||900,tx(html,o),o)}
// number that counts from..to while its phrase is spoken (t0..t1c)
function NUM(t0,t1c,x,y,from,to,f,o={}){o=Object.assign({imp:1,size:90},o);return S(t0,tpos(x,o),y,o.w||900,tx(f(from),o),Object.assign({count:{t0,t1:Math.max(t1c,t0+.3),from,to,fmt:v=>tx(f(v),o)},name:'count '+f(to).replace(/<svg[\s\S]*?<\/svg>/g,'Rs ')},o))}
function TAG(t0,x,y,html,o={}){const {size=36,bg=C.paper,col=C.ink,imp=0}=o;o.w=o.w||760;
  return S(t0,x,y,o.w,`<div style="text-align:center"><span class="pp ${imp?'n':''}" style="display:inline-block;${imp?'':'font-weight:600;line-height:1.12;'}font-size:${size}px;background:${bg};color:${col};padding:${size*.42}px ${size*.7}px;border-radius:8px;white-space:nowrap">${html}</span></div>`,o)}
function HEAD(n,name,tTab,tTitle){TAG(tTab,206,92,`Padaav ${n}`,{size:30,bg:C.brown,col:'#F8E9CF',w:260,v:'L'});T(tTitle,96,196,name,{imp:1,size:112,color:C.terra,v:'L'})}
function MINUS(tSub,tAmt,sub,amt,red,ax=430){T(tSub,96,812,sub,{size:44,weight:600,color:C.mu,w:330});T(tAmt,ax,808,`− ${R(amt)}`,{imp:1,size:128,color:red?C.red:C.terra,w:600,v:'lay',sfx:'pop_ui',sfxv:.3})}

// ---------- paper art ----------
const CUPP='M12 16L88 16L77 114Q76 120 70 120L30 120Q24 120 23 114Z';
function cupSVG(w,o={}){const id='cc'+(++UID);return `<svg viewBox="0 0 100 124" width="${w}" height="${w*1.24}" class="${o.sh||'pps'}"><defs><clipPath id="${id}"><path d="${CUPP}"/></clipPath></defs><path d="${CUPP}" fill="${o.col||'#FFFDF6'}"/><g clip-path="url(#${id})">${o.fill!==undefined?`<rect class="cf" x="0" y="${120-104*o.fill}" width="100" height="124" fill="${o.fc||C.chai}"/>`:`<rect x="0" y="28" width="100" height="20" fill="${C.chai}"/>`}</g><rect x="6" y="8" width="88" height="12" rx="6" fill="#EADBC0"/></svg>`}
const KET=`<path d="M70 92Q140 -6 210 92" fill="none" stroke="${C.steelD}" stroke-width="13" stroke-linecap="round"/><polygon points="222,128 292,70 300,84 240,160" fill="${C.steelD}"/><ellipse cx="142" cy="140" rx="104" ry="76" fill="${C.steel}"/><path d="M62 112Q142 62 222 112" fill="none" stroke="#B9C3CC" stroke-width="10" opacity=".75" stroke-linecap="round"/><rect x="92" y="62" width="100" height="22" rx="11" fill="${C.steelD}"/><circle cx="142" cy="54" r="12" fill="${C.ink}"/><rect x="70" y="206" width="144" height="14" rx="5" fill="${C.steelD}"/>`;
const FLM=`<path d="M50 4C70 34 92 52 86 84A36 36 0 0 1 14 84C8 56 34 44 50 4Z" fill="${C.flame}"/><path d="M50 50C62 66 70 76 66 92A17 17 0 0 1 34 92C30 78 42 68 50 50Z" fill="#FFD166"/>`;
const STM=`<path d="M30 110C8 80 52 62 30 32C22 18 30 8 34 2" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".9"/><path d="M78 116C58 90 96 70 78 44C72 34 76 26 80 20" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".8"/>`;
const kettle=w=>`<svg viewBox="0 0 300 230" width="${w}" height="${w*.767}" class="pp">${KET}</svg>`;
const flame=w=>`<svg viewBox="0 0 100 100" width="${w}" height="${w}" class="pps">${FLM}</svg>`;
function cart(w,o={}){let sc='';for(let i=0;i<8;i++)sc+=`<circle cx="${52.5+i*65}" cy="104" r="32.5" fill="${i%2?C.paper:C.flame}"/>`;
  return `<svg viewBox="0 0 560 540" width="${w}" height="${w*.964}"><g class="pp">${sc}<rect x="20" y="52" width="520" height="54" rx="8" fill="${C.brown}"/><text x="280" y="93" text-anchor="middle" font-family="Impact" font-size="38" fill="#F8E9CF" letter-spacing="3">CHAI</text>
  <rect x="68" y="104" width="16" height="216" fill="${C.brown}"/><rect x="476" y="104" width="16" height="216" fill="${C.brown}"/></g>
  ${o.shut?`<g class="pps"><rect x="84" y="136" width="392" height="182" fill="${C.steel}"/>${[0,1,2,3,4,5].map(i=>`<rect x="84" y="${150+i*28}" width="392" height="6" fill="${C.steelD}"/>`).join('')}</g>`:
  `<g class="fl" transform="translate(236,262) scale(.52)">${FLM}</g><rect x="196" y="258" width="14" height="60" fill="${C.steelD}"/><rect x="316" y="258" width="14" height="60" fill="${C.steelD}"/><g class="pps" transform="translate(175,126) scale(.62)">${KET}</g>`}
  <g class="pp"><rect x="36" y="316" width="488" height="30" rx="6" fill="${C.brown}"/><rect x="60" y="346" width="440" height="130" rx="12" fill="${C.terra}"/><rect x="60" y="392" width="440" height="14" fill="#AF4826"/>
  <circle cx="150" cy="486" r="44" fill="${C.ink}"/><circle cx="150" cy="486" r="13" fill="${C.tan}"/><circle cx="410" cy="486" r="44" fill="${C.ink}"/><circle cx="410" cy="486" r="13" fill="${C.tan}"/></g></svg>`}
function bld(w,h,col,o={}){let s='';const cols=Math.floor((w-30)/50),rows=Math.floor((h-40)/64);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)s+=`<rect x="${(w-cols*50+16)/2+c*50}" y="${30+r*64}" width="34" height="40" rx="3" fill="${o.win||'#FBEFD8'}" opacity="${o.shut&&r===rows-1?0:1}"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="pp"><rect width="${w}" height="${h}" rx="6" fill="${col}"/>${s}${o.shut?`<rect x="${w/2-80}" y="${h-120}" width="160" height="120" fill="${C.steel}"/>${[0,1,2,3].map(i=>`<rect x="${w/2-80}" y="${h-108+i*28}" width="160" height="6" fill="${C.steelD}"/>`).join('')}`:''}</svg>`}
const pouch=w=>`<svg viewBox="0 0 100 120" width="${w}" height="${w*1.2}" class="pps"><rect x="6" y="6" width="88" height="108" rx="10" fill="#FFFDF8"/><rect x="6" y="6" width="88" height="11" rx="5" fill="#E6DCC8"/><rect x="6" y="46" width="88" height="32" fill="#5B8FB9"/><path d="M50 52C58 62 60 66 56 71A7 7 0 0 1 44 71C40 66 42 62 50 52Z" fill="#fff"/></svg>`;
const packet=(k=1)=>`<svg viewBox="0 0 200 270" width="${210*k}" height="${283*k}" class="pp"><polygon points="24,34 176,34 190,56 10,56" fill="#5E3A24"/><rect x="10" y="54" width="180" height="206" rx="10" fill="${C.brown}"/><path d="M100 76C124 88 126 104 100 112C74 104 76 88 100 76Z" fill="${C.flame}"/><rect x="34" y="128" width="132" height="100" rx="6" fill="${C.paper}"/><text x="100" y="168" text-anchor="middle" font-family="P" font-weight="700" font-size="30" fill="${C.ink}">Patti</text><text x="100" y="212" text-anchor="middle" font-family="Impact" font-size="38" fill="${C.terra}">800 g</text></svg>`;
const sack=(k=1)=>`<svg viewBox="0 0 200 270" width="${220*k}" height="${297*k}" class="pp"><rect x="70" y="26" width="60" height="26" rx="9" fill="${C.tan}"/><path d="M28 62Q100 34 172 62L188 244Q188 260 172 260L28 260Q12 260 12 244Z" fill="#FFFDF6"/><rect x="62" y="48" width="76" height="12" rx="6" fill="${C.chai}"/><text x="100" y="158" text-anchor="middle" font-family="P" font-weight="700" font-size="30" fill="${C.ink}">Cheeni</text><text x="100" y="206" text-anchor="middle" font-family="Impact" font-size="38" fill="${C.terra}">3.25 kg</text></svg>`;
const ginger=(k=1)=>`<svg viewBox="0 0 230 160" width="${230*k}" height="${160*k}" class="pp"><ellipse cx="52" cy="58" rx="32" ry="23" fill="#CF9A52"/><ellipse cx="172" cy="108" rx="38" ry="26" fill="#CF9A52"/><ellipse cx="146" cy="64" rx="46" ry="31" fill="#D9A55B"/><ellipse cx="84" cy="94" rx="64" ry="40" fill="#D9A55B"/><path d="M50 84Q84 70 118 88M124 52Q146 46 168 58" fill="none" stroke="#B98440" stroke-width="5" stroke-linecap="round"/></svg>`;
const pods=(k=1)=>`<svg viewBox="0 0 200 150" width="${190*k}" height="${142*k}" class="pp"><ellipse cx="60" cy="60" rx="46" ry="20" fill="#BDB67E" transform="rotate(-28 60 60)"/><ellipse cx="134" cy="74" rx="46" ry="20" fill="#ADA76C" transform="rotate(20 134 74)"/><ellipse cx="90" cy="112" rx="44" ry="19" fill="#C7C08C" transform="rotate(-6 90 112)"/><path d="M26 76L94 44M96 62L172 88M50 112L130 112" stroke="#8D8752" stroke-width="3" fill="none"/></svg>`;
const cyl=()=>`<svg viewBox="0 0 220 400" width="214" height="390" class="pp"><rect x="70" y="12" width="80" height="56" rx="12" fill="none" stroke="${C.steelD}" stroke-width="13"/><rect x="98" y="40" width="24" height="34" fill="${C.ink}"/><rect x="20" y="72" width="180" height="300" rx="46" fill="${C.blue}"/><rect x="20" y="170" width="180" height="16" fill="#3E6788"/><rect x="42" y="366" width="136" height="24" rx="7" fill="#3E6788"/><rect x="46" y="214" width="128" height="76" rx="6" fill="${C.paper}"/><text x="110" y="268" text-anchor="middle" font-family="Impact" font-size="46" fill="${C.ink}">19 kg</text></svg>`;
const bin=()=>`<svg viewBox="0 0 160 200" width="190" height="238" class="pp"><path d="M20 44L140 44L128 190Q127 196 121 196L39 196Q33 196 32 190Z" fill="${C.steel}"/><path d="M56 62L62 180M80 62L80 180M104 62L98 180" stroke="${C.steelD}" stroke-width="6" stroke-linecap="round"/><rect x="6" y="22" width="148" height="20" rx="9" fill="${C.steelD}"/></svg>`;
const GLS=(x,y,s=1,f=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0L44 0L38 60L6 60Z" fill="#F8F0E0"/>${f?`<path d="M2 18L42 18L38 60L6 60Z" fill="${C.chai}"/>`:''}</g>`;
const helper=()=>`<svg viewBox="0 0 330 400" width="300" height="364" class="pp"><rect x="64" y="262" width="32" height="124" rx="13" fill="${C.ink}"/><rect x="108" y="262" width="32" height="124" rx="13" fill="${C.ink}"/><rect x="52" y="112" width="100" height="170" rx="32" fill="${C.terra}"/><circle cx="102" cy="62" r="42" fill="#C98F62"/><path d="M60 58A42 42 0 0 1 144 58Q120 34 60 58Z" fill="${C.ink}"/>
  <path d="M132 150L236 186" stroke="#C98F62" stroke-width="24" stroke-linecap="round"/><path d="M236 180L206 292M236 180L300 292" stroke="${C.steelD}" stroke-width="6" fill="none"/><circle cx="236" cy="182" r="14" fill="#C98F62"/>
  ${GLS(196,244,.8)}${GLS(236,244,.8)}${GLS(274,244,.8)}<rect x="186" y="290" width="134" height="12" rx="5" fill="${C.steelD}"/>${GLS(190,300,1)}${GLS(232,300,1)}${GLS(274,300,1)}<rect x="180" y="360" width="146" height="14" rx="6" fill="${C.steelD}"/></svg>`;
const door=()=>`<svg viewBox="0 0 200 380" width="190" height="361" class="pp"><rect x="0" y="40" width="200" height="340" rx="6" fill="${C.brown}"/><rect x="18" y="58" width="164" height="322" fill="#A8683B"/><rect x="38" y="80" width="124" height="110" rx="4" fill="#BFD9E6"/><circle cx="160" cy="240" r="9" fill="${C.tan}"/><rect x="34" y="0" width="132" height="44" rx="6" fill="${C.paper}"/><text x="100" y="32" text-anchor="middle" font-family="Impact" font-size="28" fill="${C.ink}" letter-spacing="2">OFFICE</text></svg>`;
const tub=()=>`<svg viewBox="0 0 280 220" width="280" height="220" class="pp">${GLS(60,38,1.5,0)}${GLS(122,20,1.5,0)}${GLS(180,44,1.5,0)}<path d="M10 110L270 110L246 204Q244 212 236 212L44 212Q36 212 34 204Z" fill="${C.steel}"/><rect x="2" y="98" width="276" height="20" rx="9" fill="${C.steelD}"/><circle cx="96" cy="92" r="13" fill="#fff"/><circle cx="118" cy="80" r="9" fill="#fff"/><circle cx="196" cy="90" r="11" fill="#fff"/></svg>`;
const coins=()=>`<svg viewBox="0 0 280 220" width="270" height="212" class="pp"><g transform="rotate(-10 110 80)"><rect x="20" y="36" width="190" height="96" rx="8" fill="#E8CB8E"/><circle cx="115" cy="84" r="28" fill="#D7B56E"/><rect x="34" y="50" width="24" height="12" fill="#D7B56E"/><rect x="172" y="106" width="24" height="12" fill="#D7B56E"/></g>${[0,1,2,3,4].map(i=>`<ellipse cx="206" cy="${196-i*22}" rx="56" ry="17" fill="#C98A1E"/><ellipse cx="206" cy="${188-i*22}" rx="56" ry="17" fill="#F2B54A"/>`).join('')}</svg>`;
const spill=()=>`<svg viewBox="0 0 300 220" width="300" height="220" class="pp"><path d="M40 180Q60 140 150 150Q250 140 270 178Q260 206 150 204Q50 208 40 180Z" fill="${C.chai}"/><g transform="translate(70,176) rotate(-100) scale(1.15)"><path d="${CUPP}" fill="#FFFDF6"/><rect x="6" y="8" width="88" height="12" rx="6" fill="#EADBC0"/></g></svg>`;
const khata=()=>`<svg viewBox="0 0 220 250" width="220" height="250" class="pp"><rect x="6" y="6" width="208" height="238" rx="10" fill="${C.brown}"/><rect x="24" y="22" width="172" height="206" rx="4" fill="${C.paper}"/><text x="110" y="64" text-anchor="middle" font-family="P" font-weight="700" font-size="28" fill="${C.terra}">Udhaar</text>${[0,1,2,3].map(i=>`<rect x="40" y="${92+i*34}" width="${[90,70,100,60][i]}" height="8" rx="4" fill="${C.tan}"/><rect x="150" y="${92+i*34}" width="30" height="8" rx="4" fill="${C.terra}"/>`).join('')}</svg>`;
const PIN=(x,y,col)=>`<g transform="translate(${x},${y})" class="pps"><path d="M0 0C-22 -30 -32 -46 -32 -62A32 32 0 1 1 32 -62C32 -46 22 -30 0 0Z" fill="${col}"/><circle cx="0" cy="-62" r="12" fill="${C.paper}"/></g>`;
const tile=(icon,lab)=>`<div class="pp" style="width:250px;height:250px;border-radius:18px;background:${C.paper};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px"><svg viewBox="0 0 120 120" width="120" height="120">${icon}</svg><div class="n" style="font-size:44px;color:${C.ink};letter-spacing:1px">${lab}</div></div>`;
function dashTo(el,L,p){const v=L*p,n=Math.floor(v/36),rem=v-n*36;el.setAttribute('stroke-dasharray','22 14 '.repeat(n)+`${Math.min(22,rem)} ${L+50}`)}

// ---------- the Rs 10 glass (running total) ----------
const GSEG=[],GY=v=>616-v*56,G={in1:0,out1:0,mv0:0,mv1:1,green:1e9,rc:1e9,in2:1e9,out2:1e9},BANDS=[];
function GLASS(){
  const el=document.createElement('div');el.style.cssText='position:absolute;width:380px;height:810px;z-index:60;margin:-405px 0 0 -190px';
  let ticks='';for(let v=0;v<=10;v++){const y=GY(v),xr=272+38*(630-y)/600;ticks+=`<line x1="${xr}" y1="${y}" x2="${xr+(v%5?12:24)}" y2="${y}" stroke="${C.mu}" stroke-width="3" opacity=".65"/>`;if(v%5===0)ticks+=`<text x="${xr+32}" y="${y+7}" font-family="P" font-weight="600" font-size="20" fill="${C.mu}">${v}</text>`}
  el.innerHTML=`<div id="gcnt" class="n" style="height:96px;font-size:84px;text-align:center;white-space:nowrap;margin-right:40px"></div>
  <svg viewBox="0 0 380 660" width="380" height="660"><defs><clipPath id="gclip"><path d="M54 44L286 44L250 616L90 616Z"/></clipPath></defs>
  <g class="pp"><path d="M40 30L300 30L262 618Q261 632 247 632L93 632Q79 632 78 618Z" fill="#D9C7A6"/></g><path d="M54 44L286 44L250 616L90 616Z" fill="#EADCC3"/>
  <g clip-path="url(#gclip)"><rect id="gchai" x="0" width="380" fill="${C.chai}"/><rect id="ggreen" x="0" width="380" fill="${C.green}"/><rect id="gfoam" x="0" width="380" height="9" fill="${C.foam}"/><g id="gbands">${BANDS.map(b=>`<rect x="0" width="380" fill="${b.col}"/>`).join('')}</g><polygon points="70,44 98,44 120,616 106,616" fill="#fff" opacity=".2"/></g>${ticks}</svg>
  <div id="glab" style="font:600 26px/1.2 P;color:${C.mu};text-align:center;margin:4px 40px 0 0"></div>`;
  stage().appendChild(el);const $=id=>el.querySelector('#'+id),cnt=$('gcnt'),lab=$('glab'),chai=$('gchai'),gr=$('ggreen'),foam=$('gfoam'),bg=$('gbands'),br=[...bg.children];let lastC='',lastL='';
  HOOKS.push(t=>{
    const bad=t>=G.in2,a=bad?G.in2:G.in1,b=bad?G.out2:G.out1;if(t<a||t>b){el.style.display='none';return}el.style.display='block';
    const pi=E.out(clamp((t-a)/.45)),po=clamp((b-t)/.4),mv=E.inout(clamp((t-G.mv0)/(G.mv1-G.mv0)));
    el.style.left=(bad?1640:lerp(1640,470,mv))-(1-po)*120+'px';el.style.top=560+(1-pi)*30+'px';el.style.opacity=Math.min(clamp((t-a)/.45),po);
    let lv=10;for(const s of GSEG)if(t>=s[0])lv=lerp(s[2],s[3],E.inout(clamp((t-s[0])/(s[1]-s[0]))));
    const rc=t>=G.rc&&!bad,g=bad?1:clamp((t-G.green)/.6);let val=lv,col=g>.5?C.green:C.ink,L=bad?'bura din · har cup pe':g>.5?'chai wale ka':'glass mein bacha';
    if(rc){chai.style.display=gr.style.display=foam.style.display='none';bg.style.display='block';let sum=0;
      BANDS.forEach((bd,k)=>{const p=E.inout(clamp((t-bd.t0)/(bd.t1-bd.t0))),own=k===BANDS.length-1,h=(bd.hi-bd.lo)*(own?1:p);
        br[k].setAttribute('y',GY(bd.lo+h));br[k].setAttribute('height',h*56);br[k].style.opacity=own?lerp(lerp(1,.3,clamp((t-G.rc)/.5)),1,p):1;sum+=Math.round(bd.amt*100)*p});
      val=Math.round(sum)/100;col=C.ink;L='kul'}
    else{bg.style.display='none';chai.style.display=gr.style.display='block';const y=GY(lv),h=Math.max(0,616-y);chai.setAttribute('y',y);chai.setAttribute('height',h);gr.setAttribute('y',y);gr.setAttribute('height',h);gr.style.opacity=g;
      foam.style.display=g<.5&&lv>.05?'block':'none';foam.setAttribute('y',y)}
    const h=`<span style="color:${col}">${R(val.toFixed(2))}</span>`;if(h!==lastC){cnt.innerHTML=h;lastC=h}if(L!==lastL){lab.textContent=L;lastL=L}});
}
// one cost stop: the glass level drops over the spoken amount and a small labelled cup fills in the bottom row
let ROWN=0;const ROWEND=143.95;
function DRAIN(t0,t1,from,to,label,amt){const i=ROWN++,cx=130+i*158,cy=950,keep=PAR;PAR=null;GSEG.push([t0,t1,from,to]);sfx(t0,'water_drop',.5);
  S(t0,cx,cy,70,cupSVG(70,{fill:0}),{t1:ROWEND,z:40,name:'row cup '+label,draw:(t,lt,o)=>{o.el.querySelector('.cf').setAttribute('y',120-88*E.inout(clamp((t-t0)/(t1-t0))))}});
  T(t0,cx,1012,label,{size:22,align:'center',w:150,color:C.mu,t1:ROWEND,z:40});T(t0,cx,1044,R(amt),{imp:1,size:32,align:'center',w:150,color:label==='Nuksaan'?C.red:C.terra,t1:ROWEND,z:40});
  A({t0,t1:t1+.05,x:W/2,y:H/2,w:W,z:70,enter:'fade',din:.01,exit:'fade',dout:.05,float:0,html:`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${[0,1,2].map(()=>`<circle r="10" fill="${C.chai}"/>`).join('')}</svg>`,
    draw:(t,lt,o)=>{const p=clamp((t-t0)/(t1-t0)),sx=1512,ex=cx,ey=cy-52,cs=[...o.el.querySelectorAll('circle')];cs.forEach((c,j)=>{const u=clamp(p*1.5-j*.25),sy=251+GY(lerp(from,to,E.inout(clamp(p-j*.1))))+20,mx=(sx+ex)/2,my=Math.min(sy,ey)-150,a=1-u;
      c.setAttribute('cx',a*a*sx+2*a*u*mx+u*u*ex);c.setAttribute('cy',a*a*sy+2*a*u*my+u*u*ey);c.style.opacity=u<=0||u>=1?0:1})}});
  PAR=keep}

function buildScenes(){
  // channel name (user, 11 Dec 2026): small watermark top-right for the whole video + on the end card
  PAR=null;A({t0:.4,t1:END+2,x:1920-56-190,y:44,w:380,z:80,enter:'fade',din:.5,exit:'fade',float:0,html:`<div style="font:600 24px/1 P;text-align:right;color:${C.mu};opacity:.8;white-space:nowrap">${CHANNEL}</div>`});
  // ===== 1. Hook: 1 cup Rs 10 -> 400 cups -> 4,000/day -> 1,20,000/month =====
  SCENE(-1,9.1);
  S(-.5,250,290,190,cupSVG(190,{sh:'pp'}),{name:'hook cup',v:'lay'});
  T(q('दस रुपये'),400,280,R('10'),{imp:1,size:220,v:'L',sfx:'pop_ui',sfxv:.35});
  const g0=q('दिन में चार सौ कप'),g1=q('यानी रोज़ चार');
  NUM(g0,g1-.2,400,440,1,400,v=>`× ${v} cup`,{imp:0,size:62,weight:700,w:420,color:C.brown});
  {let u='';for(let i=0;i<400;i++)u+=`<use href="#mc" x="${(i%40)*43}" y="${Math.floor(i/40)*43}"/>`;
   S(g0,960,745,1720,`<svg viewBox="0 0 1720 430" width="1720" height="430" class="pps"><defs><g id="mc" transform="scale(1.25)"><path d="M2 3L24 3L21 30L5 30Z" fill="#FFFDF6"/><rect x="2.6" y="8" width="20.8" height="6" fill="${C.chai}"/></g></defs>${u}</svg>`,{name:'400 cup grid',v:'none',din:.01,sfx:'pop_bubbles',sfxv:.3,
     draw:(t,lt,o)=>{const n=Math.round(400*clamp((t-g0)/(g1-.2-g0)));if(n!==o.gn){[...o.el.querySelectorAll('use')].forEach((e,i)=>e.style.opacity=i<n?1:0);o.gn=n}}})}
  NUM(q('रोज़ चार हज़ार'),q('महीने का एक लाख')-.25,830,440,400,4000,v=>`= ₹${IN(v)} / din`,{imp:0,size:62,weight:700,w:520,color:C.terra,sfx:'pop_ui',sfxv:.3});
  {const b0=q('महीने का एक लाख');S(b0,1500,270,620,`<div class="pp" style="height:250px;border-radius:14px;background:${C.brown}"></div>`,{name:'board',v:'lay',rot:1.5});
   NUM(q('एक लाख बीस'),8.45,1500,245,4000,120000,v=>R(IN(v)),{size:128,color:C.flame,align:'center',w:620,z:12,rot:1.5,sfx:'chime_rise',sfxv:.3});T(b0,1500,345,'mahine ka',{size:40,weight:600,color:'#F8E9CF',align:'center',w:620,z:12,rot:1.5})}

  // ===== 2. Doubt + promise =====
  SCENE(8.9,29.55);
  S(q('तो चाय वाला महीने'),430,600,560,cart(560),{name:'cart',v:'L'});
  TAG(q('सवा लाख कमा'),430,250,'MAHINE KE SAVA LAKH?',{size:52,imp:1,bg:C.brown,col:C.flame,t1:19.9});
  {const a=q('या ये पैसा'),b=q('दूध वाले के पास')-.2;S(a,760,560,220,`<div class="pp n" style="height:104px;border-radius:8px;background:#E8CB8E;color:${C.brown};font-size:60px;display:flex;align-items:center;justify-content:center">${R('10')}</div>`,{name:'Rs 10 note leaves',v:'none',t1:19.9,moves:[{t:a,dur:b-a,x:1010,ease:'inout'}],rot:-6});
   T(q('कहीं और'),880,440,'Kahin aur?',{size:46,weight:700,color:C.terra,w:400,t1:19.9})}
  TAG(q('दूध वाले के पास'),1420,330,'Doodh wale ke paas?',{size:44,rot:-3,v:'R',t1:19.9,sfx:'pop_ui',sfxv:.3});
  TAG(q('गैस वाले के पास'),1500,500,'Gas wale ke paas?',{size:44,rot:2,v:'R',t1:19.9,sfx:'pop_ui',sfxv:.3});
  TAG(q('या जगह के मालिक'),1440,670,'Jagah ke malik ki jeb mein?',{size:44,rot:-1.5,v:'R',t1:19.9,sfx:'pop_ui',sfxv:.3});
  {const a=q('आज दस रुपये'),b=q('और आखिर में')-.15,x0=820,x1=1700,y=560;
   T(q('दस रुपये के एक कप',19),800,290,`${R('10')} ke 1 cup ka`,{imp:1,size:120,color:C.ink,w:1000});T(q('पूरा हिसाब खोलते'),800,420,'POORA HISAAB',{imp:1,size:120,color:C.terra,w:1000,v:'L'});
   S(a,W/2,H/2,W,`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line x1="${x0}" y1="${y+70}" x2="${x1}" y2="${y+70}" stroke="${C.brown}" stroke-width="7" stroke-linecap="round"/>${[0,1,2,3,4,5,6].map(i=>`<circle class="pps" cx="${x0+60+i*128}" cy="${y+70}" r="17" fill="${C.terra}"/>`).join('')}</svg>`,{name:'path with 7 stops',v:'none',din:.01,z:8,
     draw:(t,lt,o)=>{const p=clamp((t-a)/(b-a)),L=x1-x0;dashTo(o.el.querySelector('line'),L,p);[...o.el.querySelectorAll('circle')].forEach((c,i)=>c.style.opacity=clamp((p*L-(60+i*128))/20))}});
   S(a,x0,y,90,cupSVG(90),{name:'cup walks the path',v:'none',z:12,moves:[{t:a,dur:b-a,x:x1,ease:'lin'}]});
   const c=q('और आखिर में');S(c,1310,800,900,`<div class="pp" style="height:170px;border-radius:14px;background:${C.brown}"></div>`,{name:'board',v:'lay',rot:-1});
   T(c,1310,768,'Aakhir mein: <span style="color:'+C.flame+'">wo sach</span>',{imp:1,size:74,color:'#F8E9CF',align:'center',z:12,rot:-1});T(q('जो चाय वाले के बारे'),1310,840,'jo chai wale ke baare mein aapki soch badal dega',{size:31,weight:600,color:'#F8E9CF',align:'center',z:12,rot:-1})}

  // ===== 3. Honesty line =====
  SCENE(29.37,38.9);
  T(q('एक बात पहले'),96,170,'EK BAAT PEHLE',{imp:1,size:112,color:C.terra,v:'L'});
  const strip=(t0,y,rot,h=170)=>S(t0,870,y,1560,`<div class="pp" style="height:${h}px;border-radius:12px;background:${C.paper}"></div>`,{name:'paper strip',v:'lay',rot,z:5});
  {const a=q('रेट हर शहर');strip(a,390,-.6);T(a,150,390,'Rate',{imp:1,size:84,color:C.ink,w:240});
   T(q('हर शहर और'),380,390,'har sheher',{size:52,weight:700,w:400});S(q('हर शहर और'),740,384,70,`<svg viewBox="-40 -100 80 104" width="70" height="91">${PIN(0,0,C.terra)}</svg>`,{name:'pin'});
   T(q('हर टपरी के'),850,390,'har tapri',{size:52,weight:700,w:300});S(q('हर टपरी के'),1150,390,110,cart(110),{name:'mini cart'});
   TAG(q('अलग हैं'),1430,390,'ALAG',{imp:1,size:64,bg:C.terra,col:'#fff',rot:3,w:300,sfx:'pop_ui',sfxv:.3})}
  {const a=q('दूध और गैस के भाव');strip(a,600,.5);S(a,200,600,84,pouch(84),{name:'pouch'});T(a,280,600,'Doodh',{size:52,weight:700,w:220});
   S(q('गैस के भाव'),560,600,58,`<svg viewBox="0 0 220 400" width="58" height="105">${cyl().replace(/<svg[^>]*>|<\/svg>/g,'')}</svg>`,{name:'cylinder'});T(q('गैस के भाव'),620,600,'Gas ke bhaav',{size:52,weight:700,w:420});
   TAG(q('कंपनी के हैं'),1330,600,'COMPANY KE',{imp:1,size:64,bg:C.brown,col:'#F8E9CF',rot:-2,w:500,sfx:'pop_ui',sfxv:.3})}
  {const a=q('बाकी हिसाब');strip(a,810,-.4);T(a,150,810,'Baaki hisaab',{size:52,weight:700,w:500});
   TAG(q('एक अंदाज़ा है'),1250,810,'≈ EK ANDAZA',{imp:1,size:64,bg:C.flame,col:C.brown,rot:2,w:560,sfx:'pop_ui',sfxv:.3})}

  // ===== 4. Padaav 1: Tapri (sky runs 5 am -> 9 pm with the voice) =====
  {const s0=38.71,s1=51.95,dawn=q('सुबह पाँच बजे'),nite=q('रात नौ बजे'),day2=q('छोटा कप');PAR=null;
   const mix=(a,b,p)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return `rgb(${x.map((v,i)=>Math.round(lerp(v,y[i],p))).join(',')})`};
   A({t0:s0,t1:s1,x:W/2,y:H/2,w:W,z:1,enter:'fade',din:.5,exit:'fade',dout:.45,float:0,html:`<div class="sky" style="height:${H}px"></div>`,
     draw:(t,lt,o)=>{let c='#CFE3E8';if(t>=dawn)c=mix('#F7C59A','#BFDDE8',clamp((t-dawn-.4)/(nite-dawn-.6)));if(t>=dawn&&t<dawn+.4)c=mix('#CFE3E8','#F7C59A',(t-dawn)/.4);if(t>=nite)c=mix('#BFDDE8','#34416A',E.inout(clamp((t-nite)/1.1)));if(t>=day2)c=mix('#34416A','#CFE3E8',E.inout(clamp((t-day2)/.7)));o.el.querySelector('.sky').style.background=c}});
   // sun rises over "subah ... jalta hai", moon over "raat ... bujhta hai"
   A({t0:dawn,t1:nite+.5,x:0,y:0,w:120,z:2,enter:'fade',din:.3,exit:'fade',dout:.5,float:0,html:`<div style="width:120px;height:120px;border-radius:50%;background:#FFD166"></div>`,fn:t=>{const p=E.inout(clamp((t-dawn)/(nite-dawn)));return {dx:200+p*900,dy:520-Math.sin(p*Math.PI*.6)*400}}});
   A({t0:nite,t1:day2+.5,x:0,y:0,w:100,z:2,enter:'fade',din:.4,exit:'fade',dout:.5,float:0,html:`<div style="width:100px;height:100px;border-radius:50%;background:#F8F0E0"></div>`,fn:t=>{const p=E.out(clamp((t-nite)/(day2-nite)));return {dx:1180,dy:330-p*150}}});
   SCENE(s0,51.8);
   S(s0,W/2,930,W,`<div style="height:300px;background:#D9C3A0"></div>`,{name:'ground',v:'none',z:3});
   const B=q('दिल्ली का एक');[[200,300,'#E2B98A',0],[870,420,'#E8C79B',.25],[1090,330,'#D8A77C',.55],[1300,460,'#EBD3AE',.85]].forEach(([x,h,c,d])=>S(B+d,x,780-h/2,200,bld(200,h,c),{name:'building',seq:d?1:0,z:4,v:'rise'}));
   TAG(q('पहला पड़ाव'),206,92,'Padaav 1',{size:30,bg:C.brown,col:'#F8E9CF',w:260,v:'L'});T(q('टपरी',38),96,196,'TAPRI',{imp:1,size:112,color:C.terra,v:'L'});
   const fl0=q('चूल्हा जलता'),fl1=q('बुझता है');
   S(q('टपरी',38),600,640,540,cart(540),{name:'cart',v:'lay',z:6,draw:(t,lt,o)=>{const f=clamp((t-fl0)/.3)*(1-clamp((t-fl1)/.4));o.el.querySelector('.fl').style.opacity=f}});
   TAG(B,1090,150,'Dilli · office wala ilaka',{size:36,w:560});
   TAG(dawn,430,330,'Subah 5 baje',{size:40,bg:C.flame,col:C.brown,w:360,v:'L'});TAG(nite,430,330,'Raat 9 baje',{size:40,bg:C.brown,col:'#F8E9CF',w:360,v:'R',z:11});
   S(day2,1010,720,96,cupSVG(96),{name:'small cup',z:7});T(day2,1080,700,'Chhota cup',{size:40,weight:700,w:300,z:7});T(q('दस रुपये',48),1080,762,R('10'),{imp:1,size:72,w:300,z:7});
   const c4=q('चार सौ कप',49.5);T(q('अच्छे दिन में'),96,960,'Achhe din mein',{size:44,weight:700,w:380,z:7});NUM(c4,51.0,470,958,1,400,v=>`≈ ${v} CUP`,{size:76,color:C.terra,w:400,z:7});
   G.in1=q('दस रुपये',48);}

  // ===== 5. Padaav 2: Doodh =====
  SCENE(51.64,71.3);HEAD(2,'DOODH',q('दूसरा पड़ाव'),q('दूध',52.5));
  T(q('चार सौ कप के लिए'),100,300,'400 cup ke liye',{size:42,weight:600,color:C.mu,w:420});
  {const a=q('अठारह लीटर'),b=q('दिल्ली में टोंड')-.25;for(let i=0;i<18;i++)S(a+(b-a)*i/18,150+(i%9)*112,385+Math.floor(i/9)*122,96,pouch(96),{name:'pouch '+(i+1),seq:i?1:0,v:'lay',din:.2});
   NUM(a,b,1250,400,1,18,v=>`${v} L`,{size:120,align:'center',w:300,color:C.ink});T(a,1250,480,'doodh',{size:36,color:C.mu,align:'center',w:300})}
  T(q('दिल्ली में टोंड'),100,628,'Dilli · toned doodh · aaj',{size:40,color:C.mu,w:560});TAG(q('बासठ रुपये लीटर'),860,628,`${R('62')} / litre`,{imp:1,size:60,bg:C.paper,col:C.ink,w:420,rot:-2,sfx:'pop_ui',sfxv:.3});
  T(q('अठारह गुणा'),100,712,'18 L',{imp:1,size:76,w:160});T(q('गुणा बासठ'),250,712,`× ${R('62')}`,{imp:1,size:76,w:240});
  NUM(q('ग्यारह सौ सोलह'),q('यानी हर कप में')-.2,480,712,62,1116,v=>`= ${R(IN(v))} / din`,{size:76,color:C.terra,w:600});
  MINUS(q('यानी हर कप में'),q('दो रुपये अस्सी',64),'Har cup mein','2.80');
  DRAIN(q('दो रुपये अस्सी',64),q('दस में से सबसे')-.15,10,7.2,'Doodh','2.80');
  TAG(q('सबसे बड़ा हिस्सा'),1290,235,'Sabse bada hissa →',{size:36,bg:C.brown,col:'#F8E9CF',w:420,v:'L'});

  // ===== 6. Padaav 3: Patti, cheeni =====
  SCENE(71.15,84.95);HEAD(3,'PATTI · CHEENI',q('तीसरा पड़ाव'),q('पत्ती और चीनी'));
  S(q('आठ सौ ग्राम'),250,460,273,packet(1.3),{name:'Patti 800 g',v:'lay'});S(q('सवा तीन किलो'),590,452,286,sack(1.3),{name:'Cheeni 3.25 kg',v:'lay'});
  S(q('अदरक और'),930,470,322,ginger(1.4),{name:'ginger',v:'lay'});T(q('अदरक और'),930,620,'Adrak',{size:40,weight:700,align:'center',w:300});
  S(q('इलायची'),1250,474,247,pods(1.3),{name:'elaichi',v:'lay'});T(q('इलायची'),1250,620,'Elaichi',{size:40,weight:700,align:'center',w:300});
  T(q('रोज़ के लगभग चार सौ अस्सी'),100,712,'Roz ke',{size:44,weight:700,color:C.mu,w:200});NUM(q('चार सौ अस्सी'),q('हर कप पे एक रुपया बीस')-.2,270,712,1,480,v=>`≈ ${R(IN(v))}`,{size:76,color:C.terra,w:500});
  MINUS(q('हर कप पे एक रुपया बीस'),q('एक रुपया बीस',82),'Har cup pe','1.20');DRAIN(q('एक रुपया बीस',82),q('चौथा पड़ाव')-.15,7.2,6,'Patti, cheeni','1.20');

  // ===== 7. Padaav 4: Gas =====
  SCENE(84.79,98.95);HEAD(4,'GAS',q('चौथा पड़ाव'),q('गैस',85.5));
  S(q('उन्नीस किलो'),230,470,214,cyl(),{name:'cylinder 19 kg',v:'lay'});TAG(q('कमर्शियल सिलेंडर'),560,300,'Commercial cylinder',{size:36,w:500,v:'L'});
  T(q('दिल्ली में अट्ठाईस'),420,420,'Dilli mein',{size:40,color:C.mu,w:260});NUM(q('अट्ठाईस सौ चालीस'),q('दिन भर चूल्हा')-.2,420,500,19,2840,v=>R(IN(v)),{size:110,w:420,sfx:'pop_ui',sfxv:.3});
  {const a=q('दिन भर चूल्हा'),d0=q('आठ दिन चलता'),d1=q('रोज़ के साढ़े')-.2;S(a,1010,340,210,kettle(210),{name:'kettle',v:'lay',z:11});S(a,1000,440,70,flame(70),{name:'flame',z:10});
   for(let i=0;i<8;i++)S(d0+(d1-d0)*i/8,820+(i%4)*104,560+Math.floor(i/4)*0+0,92,`<div class="pps" style="height:96px;border-radius:8px;background:${C.paper};overflow:hidden"><div style="height:22px;background:${C.terra}"></div><div class="n" style="font-size:50px;text-align:center;padding-top:10px;color:${C.ink}">${i+1}</div></div>`,{name:'day '+(i+1),seq:i?1:0,v:'lay',din:.2,x:860+(i%4)*104,y:i<4?540:646});
   T(d0,1180,330,'≈ 8 din',{imp:1,size:76,w:240});T(d0,1180,394,'chalta hai',{size:32,color:C.mu,w:240})}
  T(q('रोज़ के साढ़े'),100,712,'Roz ke',{size:44,weight:700,color:C.mu,w:200});NUM(q('साढ़े तीन सौ'),q('हर कप पे नब्बे')-.2,270,712,1,350,v=>`≈ ${R(IN(v))}`,{size:76,color:C.terra,w:500});
  MINUS(q('हर कप पे नब्बे'),q('नब्बे पैसे',97),'Har cup pe','0.90');DRAIN(q('नब्बे पैसे',97),q('पाँचवाँ पड़ाव')-.15,6,5.1,'Gas','0.90');

  // ===== 8. Padaav 5: Cup =====
  SCENE(98.81,109.9);HEAD(5,'CUP',q('पाँचवाँ पड़ाव'),q('कप',99.9));
  {const a=q('काग़ज़ का एक कप');S(a,230,470,150,`<div style="position:relative;height:330px">${[0,1,2,3,4,5].map(i=>`<div style="position:absolute;left:0;top:${i*30}px">${cupSVG(150)}</div>`).join('')}</div>`,{name:'cup stack',v:'lay'});T(a,350,330,'Kaagaz ka ek cup',{size:42,weight:700,w:420});
   const f0=q('जो आप पीकर'),f1=q('वो भी हिसाब')-.15;S(a,500,490,140,cupSVG(140,{sh:'pp'}),{name:'one cup (later thrown)',v:'lay',z:14,t1:f1+.2,dout:.2,moves:[{t:f0,dur:f1-f0,x:1300,ease:'inout'},{t:f0,dur:f1-f0,r:150,ease:'inout'},{t:f0+(f1-f0)*.75,dur:(f1-f0)*.25,s:.6}],fn:(t,lt)=>{const p=clamp((t-f0)/(f1-f0));return {dy:(1-E.out(clamp(lt/.4)))*26-Math.sin(p*Math.PI)*190+p*20}}});
   TAG(q('पचास पैसे का'),500,640,`≈ ${R('0.50')}`,{imp:1,size:60,w:300,rot:-2,sfx:'pop_ui',sfxv:.3});
   T(q('चार सौ कप',103),690,420,'400 cup',{imp:1,size:90,w:320});NUM(q('दो सौ रुपये रोज़'),f0-.2,690,530,1,200,v=>`= ${R(v)} / din`,{size:90,color:C.terra,w:520});
   S(f0,1300,530,190,bin(),{name:'bin',v:'lay',z:15});T(q('फेंक देते'),1300,690,'Peekar phenk diya',{size:38,weight:700,align:'center',w:420})}
  MINUS(q('वो भी हिसाब'),q('हिसाब में है',108),'Wo bhi hisaab mein','0.50',0,560);DRAIN(q('हिसाब में है',108),q('छठा पड़ाव')-.15,5.1,4.6,'Cup','0.50');

  // ===== 9. Padaav 6: Helper =====
  SCENE(109.75,121.85);HEAD(6,'HELPER',q('छठा पड़ाव'),q('हेल्पर',110.5));
  {const a=q('चाय पहुँचाना'),b=q('गिलास धोना')-.1;S(a,520,430,190,door(),{name:'office door',v:'rise',z:8});S(a,190,446,300,helper(),{name:'helper walks to the door',v:'none',z:10,moves:[{t:a,dur:b-a,x:350,ease:'inout'}]});T(a,350,650,'Chai pahunchana',{size:38,weight:700,align:'center',w:440});
   S(q('गिलास धोना'),850,480,280,tub(),{name:'glasses in a tub',v:'lay'});T(q('गिलास धोना'),850,650,'Gilaas dhona',{size:38,weight:700,align:'center',w:400});
   S(q('पैसे गिनना'),1210,484,270,coins(),{name:'notes + coins',v:'lay'});T(q('पैसे गिनना'),1210,650,'Paise ginna',{size:38,weight:700,align:'center',w:400})}
  NUM(q('बारह हज़ार रुपये'),q('खाना अलग')-.15,100,722,400,12000,v=>`≈ ${R(IN(v))} / mahina`,{size:70,w:560});TAG(q('खाना अलग'),770,722,'+ khana alag',{size:32,w:300,rot:-2});
  NUM(q('चार सौ रुपये रोज़'),q('हर कप पे एक रुपया',119)-.2,950,722,1,400,v=>`= ${R(v)} / din`,{size:70,color:C.terra,w:420});
  MINUS(q('हर कप पे एक रुपया',119),q('एक रुपया',120),'Har cup pe','1.00');DRAIN(q('एक रुपया',120),q('सातवाँ पड़ाव')-.15,4.6,3.6,'Helper','1.00');

  // ===== 10a. Padaav 7: Jagah =====
  SCENE(121.68,132.9);HEAD(7,'JAGAH',q('सातवाँ पड़ाव'),q('जगह',122.5));
  {const a=q('टपरी जहाँ खड़ी'),b=q('वो जगह मुफ़्त')-.1;S(a,380,676,640,`<div class="pps" style="height:60px;border-radius:6px;background:#D9C3A0"></div>`,{name:'footpath',v:'none',z:4});S(a,380,506,300,cart(300),{name:'cart on its spot',v:'lay',z:6});
   S(a,380,516,420,`<svg viewBox="0 0 420 400" width="420" height="400"><rect x="8" y="8" width="404" height="384" rx="10" fill="none" stroke="${C.terra}" stroke-width="8"/></svg>`,{name:'dashed outline of the spot',v:'none',din:.01,z:7,draw:(t,lt,o)=>dashTo(o.el.querySelector('rect'),1560,clamp((t-a)/(b-a)))});
   TAG(q('मुफ़्त नहीं है'),720,300,'Muft nahin',{imp:1,size:50,bg:C.terra,col:'#fff',w:360,rot:-3,z:12,sfx:'pop_ui',sfxv:.3});
   TAG(q('किराया और'),900,410,'Kiraya',{size:46,w:300,rot:-2,v:'R'});TAG(q('ऊपर का खर्चा'),1090,510,'+ upar ka kharcha',{size:46,w:520,rot:1.5,v:'R'});
   NUM(q('नौ हज़ार महीना'),q('हर कप पे पचहत्तर')-.2,740,640,300,9000,v=>`≈ ${R(IN(v))} / mahina`,{size:86,w:640,sfx:'pop_ui',sfxv:.3})}
  MINUS(q('हर कप पे पचहत्तर'),q('पचहत्तर पैसे',130),'Har cup pe','0.75');DRAIN(q('पचहत्तर पैसे',130),q('और एक खर्चा')-.15,3.6,2.85,'Jagah','0.75');
  // ===== 10b. the cost nobody writes down =====
  SCENE(132.7,143.95);
  T(q('और एक खर्चा'),96,150,'AUR EK KHARCHA',{imp:1,size:96,color:C.red,v:'L'});T(q('जो किसी हिसाब'),96,250,'jo kisi hisaab mein nahin likha jaata',{size:44,weight:700,color:C.mu,w:1000});
  S(q('जो चाय गिर गई'),280,470,300,spill(),{name:'spilled cup',v:'lay'});T(q('गिर गई'),280,620,'Gir gayi',{size:40,weight:700,align:'center',w:400});
  S(q('जो उधार गई'),700,450,220,khata(),{name:'udhaar notebook',v:'lay'});T(q('उधार गई'),700,620,'Udhaar gayi',{size:40,weight:700,align:'center',w:400});
  S(q('जो मुफ़्त पिलानी'),1100,460,150,cupSVG(150,{sh:'pp'}),{name:'free cup',v:'lay'});TAG(q('मुफ़्त पिलानी'),1190,380,R('0'),{imp:1,size:50,bg:C.red,col:'#fff',w:200,rot:8,z:12});T(q('मुफ़्त पिलानी'),1100,620,'Muft pilani padi',{size:40,weight:700,align:'center',w:400});
  T(q('दिन के लगभग बीस'),100,722,'Din ke',{size:44,weight:700,color:C.mu,w:200});NUM(q('बीस कप',140),q('हर कप पे पचास',141)-.2,260,722,1,20,v=>`≈ ${v} cup`,{size:76,color:C.red,w:400});
  MINUS(q('हर कप पे पचास',141),q('पचास पैसे',142),'Har cup pe','0.50',1);DRAIN(q('पचास पैसे',142),q('अब जो बचा')-.15,2.85,2.35,'Nuksaan','0.50');

  // ===== 11. REVEAL: what the owner keeps =====
  G.mv0=q('अब जो बचा');G.mv1=q('वो चाय वाले का')+.5;G.green=q('वो चाय वाले का');
  SCENE(143.72,156.45);
  T(G.mv0,820,170,'Ab jo bacha,',{size:54,weight:700,color:C.mu,w:420});T(G.green,1190,170,'wo chai wale ka',{size:54,weight:700,color:C.green,w:600,v:'L'});
  T(q('दस रुपये में से'),820,300,`${R('10')} mein se sirf`,{imp:1,size:100,w:800});
  T(q('दो रुपये पैंतीस',146),820,480,R('2.35'),{imp:1,size:250,color:C.green,w:800,v:'lay',sfx:'chime_rise',sfxv:.45});
  T(q('चार सौ कप पे'),820,668,'400 cup pe roz ke',{size:46,weight:700,color:C.mu,w:480});NUM(q('नौ सौ चालीस',149),q('महीने के सवा लाख नहीं')-.2,1290,664,2,940,v=>R(v),{size:96,color:C.green,w:400});
  {const a=q('महीने के सवा लाख नहीं'),n=q('नहीं',152.5),b=q('लगभग अट्ठाईस');S(a,1290,860,980,`<div class="pp" style="height:190px;border-radius:14px;background:${C.brown}"></div>`,{name:'board',v:'lay'});
   T(a,850,822,'Mahine ke',{size:34,color:'#F8E9CF',w:300,z:12});T(a,850,880,'SAVA LAKH',{imp:1,size:84,color:'#C9A98A',w:420,z:12});
   S(n,1010,884,400,`<svg viewBox="0 0 400 20" width="400" height="20"><line x1="4" y1="14" x2="396" y2="6" stroke="${C.red}" stroke-width="10" stroke-linecap="round"/></svg>`,{name:'strike (nahin)',v:'none',din:.01,z:13,draw:(t,lt,o)=>{const l=o.el.querySelector('line');l.style.strokeDasharray=400;l.style.strokeDashoffset=400*(1-E.out(clamp(lt/.45)))}});
   T(b,1320,822,'lagbhag',{size:34,color:'#F8E9CF',w:300,z:12});NUM(q('अट्ठाईस हज़ार',154),155.5,1320,880,940,28000,v=>R(IN(v)),{size:104,color:C.flame,w:440,z:12,sfx:'pop_ui',sfxv:.4})}

  // ===== 12. Recap: the glass refills band by band to exactly 10.00 =====
  G.rc=q('तो एक कप चाय',156);
  SCENE(156.26,180.05);
  S(G.rc,850,150,80,cupSVG(80),{name:'cup'});T(G.rc,910,150,'1 cup chai',{size:54,weight:700,w:330});T(q('दस रुपये',157),1240,150,`= ${R('10')}`,{imp:1,size:84,w:260});
  T(q('अब देखिए किसका'),1530,150,'Kiska kitna?',{size:50,weight:700,color:C.terra,w:400,v:'L'});
  {const rows=[['Doodh','दूध','दो रुपये अस्सी','2.80','#FFFDF6',C.ink],['Patti, cheeni','पत्ती और चीनी','एक रुपया बीस','1.20',C.brown,C.brown],['Gas','गैस','नब्बे पैसे','0.90',C.flame,'#C96A0E'],['Cup','कप','पचास पैसे','0.50','#D9B48A','#9A7446'],['Helper','हेल्पर','एक रुपया','1.00',C.steel,C.steelD],['Jagah','जगह','पचहत्तर पैसे','0.75',C.terra,C.terra],['Nuksaan','नुकसान','पचास पैसे','0.50',C.red,C.red],['Chai wala','और चाय वाला','दो रुपये पैंतीस','2.35',C.green,C.green]];
   let lo=10,after=160.5;const kul=q('कुल दस रुपये');
   rows.forEach(([lab,ph,aph,amt,col,tc],i)=>{const y=262+i*72,tl=q(ph,after),ta=q(aph,tl),own=i===7;after=ta+.3;
     const next=i<7?q(rows[i+1][1],after):kul;const hi=own?2.35:lo,l2=own?0:lo-(+amt);BANDS.push({lo:l2,hi,col,amt:+amt,t0:ta,t1:next-.2});if(!own)lo=l2;
     S(tl,838,y,34,`<div class="pps" style="height:34px;border-radius:6px;background:${col}"></div>`,{name:'swatch '+lab,v:'L'});T(tl,880,y,lab,{size:44,weight:own?800:600,color:tc===C.ink?C.ink:tc,w:480,v:'L'});
     T(ta,1560,y,R(amt),{imp:1,size:58,align:'right',color:tc===C.ink?C.ink:tc,w:300,sfx:'pop_ui',sfxv:.25})});
   S(kul,1195,848,740,`<div style="height:6px;border-radius:3px;background:${C.ink}"></div>`,{name:'rule',v:'none'});T(kul,838,912,'KUL',{imp:1,size:76,w:200});T(q('दस रुपये',177),1560,912,R('10.00'),{imp:1,size:84,align:'right',w:400});
   TAG(q('हिसाब पूरा'),1735,800,'HISAAB POORA',{imp:1,size:46,bg:C.brown,col:C.flame,w:400,rot:-5,v:'lay',sfx:'chime_magic',sfxv:.45})}
  G.out1=180.15;GLASS();

  // ===== 13. Ab wo sach =====
  SCENE(179.86,196.3);
  T(q('अब वो सच'),96,150,'AB WO SACH',{imp:1,size:112,color:C.terra,v:'L'});
  {const base=800,px=120,blk=(t0,t1,x,amt,col,lab,tc,ins)=>{S(t0,x,base-amt*px/2,230,`<div class="pp bk" style="height:${amt*px}px;background:${col};border-radius:8px 8px 0 0;transform-origin:50% 100%"></div>`,{name:'block '+lab,v:'none',din:.01,draw:(t,lt,o)=>{o.el.querySelector('.bk').style.transform=`scaleY(${E.inout(clamp((t-t0)/(t1-t0)))})`}});
     T(t0,x,base+44,lab,{size:42,weight:700,align:'center',w:300});NUM(t0,t1,x,ins?base-amt*px+70:base-amt*px-56,0,amt*100,v=>R((v/100).toFixed(2)),{size:84,align:'center',w:300,color:ins?'#fff':tc,z:14})};
   const a=q('हर कप में दूध का'),b=q('चाय वाले के अपने'),c=q('बड़ा है',185);
   S(a,450,base+2,760,`<div style="height:8px;border-radius:4px;background:${C.brown}"></div>`,{name:'base line',v:'none',z:12});
   blk(a,b-.15,300,2.8,'#FFFDF6','Doodh',C.ink);blk(b,c-.1,600,2.35,C.green,'Chai wala',C.green,1);
   S(c,450,base-2.8*px,640,`<svg viewBox="0 0 640 10" width="640" height="10"><line x1="4" y1="5" x2="636" y2="5" stroke="${C.terra}" stroke-width="6" stroke-dasharray="18 14"/></svg>`,{name:'level line',v:'none',z:13});TAG(c,450,270,'Doodh ka hissa BADA',{imp:1,size:48,bg:C.terra,col:'#fff',w:560,rot:-2,sfx:'pop_ui',sfxv:.3});
   const h0=q('सोलह घंटे खड़ा'),h1=q('नौ सौ चालीस को')-.2;for(let i=0;i<16;i++)S(h0+(h1-h0)*i/16,960+i*52,330,44,`<div class="pps" style="height:84px;border-radius:6px;background:${C.flame}"></div>`,{name:'hour '+(i+1),seq:i?1:0,v:'lay',din:.15});
   S(q('और चाय वाला',185),1350,330,860,`<div class="pp" style="height:116px;border-radius:12px;background:${C.brown}"></div>`,{name:'hour strip board',v:'lay',z:5});T(h0,940,440,'16 ghante khada',{size:46,weight:700,w:600});
   T(q('नौ सौ चालीस को'),940,560,R('940'),{imp:1,size:96,w:300});T(q('सोलह से भाग',189),1210,560,'÷ 16',{imp:1,size:96,w:300,color:C.mu});
   T(q('एक घंटे के'),940,690,'ek ghante ke lagbhag',{size:44,weight:700,color:C.mu,w:600});NUM(q('उनसठ'),q('बिना छुट्टी')-.15,940,840,1,59,v=>R(v),{size:240,color:C.terra,w:440,sfx:'chime_rise',sfxv:.35});
   TAG(q('बिना छुट्टी'),1590,790,'Bina chhutti',{size:40,w:440,rot:-2,v:'R'});TAG(q('बिना बीमारी'),1590,900,'Bina beemari ki chhutti',{size:40,w:560,rot:1.5,v:'R'})}

  // ===== 14. Bura din =====
  {const s0=196.1,s1=210.55;PAR=null;const rn=rnd(11),dr=[...Array(70)].map(()=>[rn()*2100-100,rn()*1300,60+rn()*70,.35+rn()*.4]),r0=q('बारिश');
   A({t0:s0,t1:s1,x:W/2,y:H/2,w:W,z:1,enter:'fade',din:.5,exit:'fade',dout:.45,float:0,html:`<div style="height:${H}px;background:#A9BAC6;overflow:hidden"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${dr.map(d=>`<line stroke="#E4EDF2" stroke-width="5" stroke-linecap="round" opacity="${d[3]}"/>`).join('')}</svg></div>`,
     draw:(t,lt,o)=>{const k=clamp((t-r0)/.5);o.el.querySelector('svg').style.opacity=k;[...o.el.querySelectorAll('line')].forEach((l,i)=>{const d=dr[i],y=((d[1]+(t-r0)*520)%1300)-150,x=d[0]-y*.16;l.setAttribute('x1',x);l.setAttribute('y1',y);l.setAttribute('x2',x-d[2]*.16);l.setAttribute('y2',y+d[2])})}});
   SCENE(s0,210.4);const m=q('उस दिन जेब');
   T(q('और बुरा दिन'),96,150,'BURA DIN',{imp:1,size:112,color:C.ink,v:'L'});S(q('और बुरा दिन'),W/2,960,W,`<div style="height:240px;background:#8FA0AC"></div>`,{name:'wet ground',v:'none',z:3});
   S(q('और बुरा दिन'),400,650,520,cart(520,{shut:1}),{name:'cart, shutter down',v:'lay',z:6});TAG(r0,400,290,'Baarish',{size:44,w:300,rot:-2});
   S(q('ऑफ़िस बंद'),1020,560,300,bld(300,440,'#C9B79C',{shut:1,win:'#8FA0AC'}),{name:'office, shut',v:'rise',z:5,t1:m+.1});TAG(q('ऑफ़िस बंद'),1020,290,'Office band',{size:44,w:360,rot:2,t1:m+.1});
   NUM(q('सिर्फ़ दो सौ कप'),q('हेल्पर और जगह का')-.2,1520,300,400,200,v=>`SIRF ${v} CUP`,{size:90,align:'center',w:600,color:C.red,t1:m+.1});
   TAG(q('हेल्पर और जगह का'),1420,480,'Helper',{size:44,w:300,rot:-2,v:'R',t1:m+.1});TAG(q('जगह का खर्चा',200),1660,480,'Jagah',{size:44,w:300,rot:2,v:'R',t1:m+.1});
   TAG(q('खर्चा फिर भी'),1540,620,'kharcha phir bhi POORA',{imp:1,size:50,bg:C.brown,col:'#F8E9CF',w:640,rot:-1,t1:m+.1});
   T(m,760,330,'Us din jeb mein sirf',{size:50,weight:700,w:700});NUM(q('एक सौ बीस',203),q('रोज़ के पहले')-.2,760,520,940,120,v=>R(v),{size:260,color:C.red,w:640,sfx:'pop_ui',sfxv:.4});
   const a=q('रोज़ के पहले'),k=q('एक सौ सत्तर'),b=q('लेकिन वही चाय')-.3;S(a,1070,760,640,`<div class="pp" style="height:56px;border-radius:8px;background:${C.paper};overflow:hidden"><div class="fb" style="height:56px;width:0;background:${C.brown}"></div></div>`,{name:'bar: first 170 of 400 cups',v:'none',z:8,draw:(t,lt,o)=>{o.el.querySelector('.fb').style.width=640*170/400*E.inout(clamp((t-k)/(b-k)))+'px'}});
   T(a,750,690,'Roz ke pehle',{size:40,weight:700,w:400});NUM(k,b,750,850,1,170,v=>`${v} CUP <span style="font:700 38px P;color:${C.ink}">= sirf kharcha</span>`,{size:76,color:C.brown,w:700});
   G.in2=m;G.out2=210.4;GSEG.push([m,q('रोज़ के पहले')-.2,2.35,.6])}

  // ===== 15. The real game: place =====
  SCENE(210.24,224.4);
  S(q('लेकिन वही चाय'),140,160,90,cupSVG(90),{name:'cup'});T(q('वही चाय'),210,160,'Wahi chai,',{size:60,weight:700,w:400});T(q('वही पत्ती'),560,160,'wahi patti',{size:60,weight:700,w:400});
  T(q('बस जगह बदल'),96,290,'BAS JAGAH BADAL DO',{imp:1,size:104,color:C.terra,v:'L',w:1000});
  {const a=q('बस जगह बदल'),b=q('दिन के आठ सौ')-.2,mx=110,my=390;
   S(a,mx+450,my+250,900,`<svg viewBox="0 0 900 500" width="900" height="500"><g class="pp"><rect width="900" height="500" rx="16" fill="#E6D6BA"/></g><g fill="#DCC9A8"><rect x="40" y="40" width="200" height="150" rx="8"/><rect x="300" y="60" width="220" height="120" rx="8"/><rect x="60" y="380" width="260" height="90" rx="8"/><rect x="420" y="400" width="200" height="70" rx="8"/><rect x="700" y="330" width="160" height="130" rx="8"/></g>
     <path d="M0 300L280 270L520 350L900 240" fill="none" stroke="${C.paper}" stroke-width="30"/><path d="M270 0L290 270L260 500M640 0L600 330L660 500" fill="none" stroke="${C.paper}" stroke-width="22"/>
     <path d="M560 40L900 90" stroke="${C.ink}" stroke-width="8" stroke-dasharray="26 12"/><rect x="640" y="20" width="220" height="64" rx="8" fill="${C.steelD}"/>
     <path class="rt" d="M170 262Q420 60 730 150" fill="none" stroke="${C.terra}" stroke-width="8" stroke-linecap="round"/>${PIN(170,268,C.steelD)}<g class="sp">${PIN(740,158,C.terra)}</g></svg>`,{name:'map: office lane -> station',v:'lay',draw:(t,lt,o)=>{const p=E.inout(clamp((t-a-.3)/(b-a-.3)));dashTo(o.el.querySelector('.rt'),700,p);o.el.querySelector('.sp').style.opacity=clamp((p-.9)*10)}});
   TAG(a,mx+200,my+340,'Office gali · 400 cup',{size:32,w:440,z:12});TAG(q('स्टेशन के बाहर'),mx+700,my+210,'Station ke bahar',{size:36,bg:C.terra,col:'#fff',w:400,z:12});
   NUM(q('आठ सौ कप'),q('एक हेल्पर और')-.2,mx+650,my+310,400,800,v=>`${v} CUP / DIN`,{size:76,align:'center',w:460,z:12,sfx:'pop_ui',sfxv:.3})}
  TAG(q('एक हेल्पर और'),1470,330,'+ 1 helper aur rakh lo',{size:40,w:560,rot:-2,v:'R'});
  T(q('तब भी महीने'),1470,470,'tab bhi mahine ke lagbhag',{size:44,weight:700,color:C.mu,align:'center',w:700});NUM(q('पैंसठ हज़ार'),q('चाय का असली')-.2,1470,610,28000,65000,v=>R(IN(v)),{size:190,color:C.green,align:'center',w:700,sfx:'chime_rise',sfxv:.35});
  {const a=q('चाय का असली');S(a,1470,850,700,`<div class="pp" style="height:230px;border-radius:14px;background:${C.brown}"></div>`,{name:'board',v:'lay',rot:-1});T(a,1470,800,'Asli khel swaad nahin,',{size:46,weight:700,color:'#F8E9CF',align:'center',w:700,z:12,rot:-1});
   T(q('जगह है',223),1470,888,'JAGAH HAI',{imp:1,size:110,color:C.flame,align:'center',w:700,z:12,rot:-1,v:'lay',sfx:'pop_ui',sfxv:.4})}

  // ===== 16. Three tips =====
  SCENE(224.25,242.4);
  T(q('तो टपरी खोलने'),96,130,'Tapri kholne ka soch rahe ho?',{size:52,weight:700,color:C.mu,w:1000});T(q('तो तीन बातें'),96,240,'3 BAATEIN',{imp:1,size:112,color:C.terra,v:'L'});S(q('तो टपरी खोलने'),1460,580,540,cart(540),{name:'tapri',v:'lay',t1:q('आपके शहर')+.1});
  [['पहले जगह देखो','Pehle jagah dekho,','फिर चूल्हा','phir chulha khareedo'],['एक दिन खड़े','Ek din khade hokar gino:','वहाँ से कितने','kitne log guzarte hain'],['और दो सौ कप से','200 cup se kam ka bharosa?','तो हेल्पर मत','Helper mat rakho']].forEach(([p1,l1,p2,l2],i)=>{const y=430+i*190,a=q(p1,226),rot=[-.6,.5,-.4][i];
    S(a,560,y,930,`<div class="pp" style="height:156px;border-radius:12px;background:${C.paper}"></div>`,{name:'tip strip '+(i+1),v:['L','lay','L'][i],rot,z:5,sfx:'paper_rustle',sfxv:.3});
    S(a,170,y,96,`<div class="n" style="width:96px;height:96px;border-radius:50%;background:${C.terra};color:#fff;font-size:60px;display:flex;align-items:center;justify-content:center">${i+1}</div>`,{name:'tip number '+(i+1),rot});
    T(a,250,y-32,l1,{size:42,weight:700,w:760,rot});T(q(p2,a),250,y+30,l2,{size:42,weight:700,color:C.terra,w:760,rot})});

  // ===== 17. Comment question + CTA (account name pending: no watermark, no name on the end card) =====
  SCENE(237.81,END+2);
  {const a=q('आपके शहर');S(a,1460,440,720,`<div class="pp" style="height:480px;border-radius:18px;background:${C.brown}"></div>`,{name:'question board',v:'lay'});
   T(a,1460,290,'Aapke sheher mein',{size:50,weight:700,color:'#F8E9CF',align:'center',w:720,z:12});T(q('एक कप चाय',238),1460,410,'1 CUP CHAI',{imp:1,size:130,color:C.flame,align:'center',w:720,z:12});
   T(q('कितने की है'),1460,550,'KITNE KI?',{imp:1,size:130,color:C.flame,align:'center',w:720,z:12,sfx:'pop_ui',sfxv:.35});
   TAG(q('कमेंट में'),1460,770,'Comment mein zaroor likhna ↓',{size:42,w:720,rot:-1.5})}
  SCENE(242.23,END+2);
  {const th='<path d="M14 54h22v52H14zM44 104V58l22-42q16 0 13 18l-4 20h28q14 0 11 13l-8 34q-3 11-14 11z" fill="'+C.terra+'"/>',pl='<path d="M8 58L112 12L86 110L58 76Z" fill="'+C.steelD+'"/><path d="M58 76L112 12L50 66Z" fill="'+C.steel+'"/>',fo='<circle cx="60" cy="60" r="52" fill="'+C.flame+'"/><path d="M60 30V90M30 60H90" stroke="#fff" stroke-width="16" stroke-linecap="round"/>';
   T(q('वीडियो अच्छी'),96,170,'Video achhi lagi?',{size:56,weight:700,color:C.mu,w:800});
   S(q('लाइक करो'),250,480,250,tile(th,'LIKE'),{name:'Like tile',v:'lay',rot:-2,sfx:'pop_ui',sfxv:.35});
   S(q('दोस्त को भेजो'),560,480,250,tile(pl,'BHEJO'),{name:'Share tile',v:'lay',rot:1.5,sfx:'pop_ui',sfxv:.35});
   T(q('जो नौकरी छोड़कर'),96,720,'us dost ko, jo naukri chhodkar',{size:40,weight:600,w:900});T(q('चाय की टपरी खोलने'),96,780,'chai ki tapri kholne ki baat karta hai',{size:40,weight:600,color:C.terra,w:900});
   S(q('फ़ॉलो करना'),870,480,250,tile(fo,'FOLLOW'),{name:'Follow tile',v:'lay',rot:-1,sfx:'chime_magic',sfxv:.35});
   T(q('ऐसे ही हिसाब'),96,900,'aise hi hisaab ke liye',{size:44,weight:700,color:C.mu,w:900});
   TAG(q('फ़ॉलो करना'),1460,900,CHANNEL,{imp:1,size:54,bg:C.terra,col:'#fff',w:720,rot:1.5,v:'lay'})}
}
