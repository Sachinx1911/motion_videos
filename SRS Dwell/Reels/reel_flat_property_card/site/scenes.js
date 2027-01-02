// reel_flat_property_card: "खिडकी = कार्ड". One SVG: sky / city / world (building + soil, moved by the camera) / overlay. Art: art.js, people: people.js. Cues: cues.js (voice start - 0.12 s).
BOKEH_ON=t=>0;camAt=()=>({x:0,y:0,r:0,s:1}); // this reel moves its own camera (cam below)
function buildScenes(){
const VOEND=62.45,END=65.3;window.END=END;
const LEAD=.12,q=(ph,after=0)=>Q(ph,after-.01)-LEAD;
const fa=(t,a,d=.35)=>E.out(clamp((t-a)/d)),io=(t,a,d=.6)=>E.inout(clamp((t-a)/d)),bk=(t,a,d=.45)=>t<a?0:E.back(clamp((t-a)/d));
const win=(t,a,b,din=.3,dout=.25)=>Math.min(clamp((t-a)/din),clamp((b-t)/dout));
const g=(o,tr,h)=>o<=.004?'':`<g opacity="${o.toFixed(3)}" transform="${tr}">${h}</g>`;
const pop=(t,a,x,y,h,d=.45,rot=0)=>{const p=bk(t,a,d);return p<=0?'':`<g opacity="${clamp((t-a)/.15).toFixed(3)}" transform="translate(${x} ${y}) rotate(${rot}) scale(${Math.max(.01,p).toFixed(4)})">${h}</g>`};
const HU=o=>A(Object.assign({parent:document.getElementById('hud'),float:0,cls:'noshadow',exit:'fade',dout:.3},o));
const blink=(t,k=0)=>((t+k+1.2)%3.3)<.11?1:0;
const talk=(t,a,b)=>t>=a&&t<b?Math.abs(Math.sin((t-a)*15))*(.6+.4*Math.sin((t-a)*6.3)):0;

// ---------- cues ----------
const H1=q('जमिनीच्या सरकारी'),H2=q('तुमचं नाव आहे'),H3=q('बहुतेक'),H4=q('नाही',4),N1=q('सोसायटी बिल्डर'),N2=q('बिल्डर'),N3=q('जमीनमालक');
const C0=q('हे बदलू'),C1=q('सरकारने'),C2=q('मसुदा'),C3=q('प्रस्ताव'),C4=q('प्रत्येक'),C5=q('स्वतःचं');
const L0=q('पण इमारतीचा'),L1=q('एक कागद'),L2=q('मिळणार नाही'),L3=q('कोणता');
const K0=q('आधी बघू'),K1=q('तुमचं नाव फ्लॅट'),K2=q('फ्लॅट नंबर'),K3=q('मजला'),K4=q('मंजूर कार्पेट'),K5=q('फ्लॅटवर बोजा'),K6=q('सोसायटीची थकबाकी'),K7=q('आदेश आल्यावरच');
const O0=q('नवीन फ्लॅट'),O1=q('पहिला करार'),O2=q('प्रॉपर्टी कार्ड दाखवणं'),O3=q('बंधनकारक'),O4=q('जोखीम'),O5=q('तुम्हाला आधी');
const P0=q('आता तो'),P1=q('इमारतीचा अंतिम'),P2=q('मंजूर नकाशा',40),P3=q('तो नसेल'),P4=q('आणि बांधकाम'),P5=q('नोंद होणार');
const D0=q('लक्षात ठेवा'),D1=q('अंतिम नाहीत'),D2=q('फी ठरलेली'),D3=q('त्यामुळे'),D4=q('पैसे'),D5=q('देऊ नका');
const T0=q('आज एकच'),T1=q('सोसायटीला विचारा'),T2=q('आपला मंजूर'),T3=q('हा व्हिडिओ'),T4=q('पाठवा'),T5=q('आणि पुढच्या'),T6=q('आमच्या पेजला'),T7=q('फॉलो');

// ---------- static layers ----------
const svgNS=`<svg id="sv" viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0">${DEFS}${DEF2}
<defs><linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1C33"/><stop offset=".75" stop-color="#0E1C33" stop-opacity=".75"/><stop offset="1" stop-color="#0E1C33" stop-opacity="0"/></linearGradient><clipPath id="cw"><rect x="-88" y="-58" width="176" height="116" rx="4"/></clipPath></defs>
<g id="L_sky">${SKY(1920,0)}</g><g id="L_tw"></g><g id="L_cl" opacity=".10">${[[150,610,1.5],[760,540,1.1],[1290,660,1.6]].map(c=>CLOUD(...c)).join('')}</g>
<g id="L_world"><g id="L_city"><g transform="translate(0 0)">${SKY(1160,1).replace(/<rect width="1080"[^>]*\/>/,'').replace(/<circle[^>]*\/>/g,'')}</g></g><g id="L_lit"></g>
 ${TREE(70,1162,1.15)}${TREE(985,1162,1.3)}${G(142,1160,.92,BLD(()=>''))}<g id="L_cells" transform="translate(142 1160) scale(.92)"></g>${SOIL(1160)}<rect x="-700" y="1160" width="702" height="900" fill="${K.soil}"/><rect x="1078" y="1160" width="700" height="900" fill="${K.soil}"/><g id="L_land"></g></g>
<rect id="L_dim" width="1080" height="1920" fill="#0B1628"/><g id="L_ov"></g><rect id="L_scr" width="1080" height="540" fill="url(#scr)" opacity=".8"/><g id="L_tt"></g></svg>`;
const host=document.createElement('div');host.style.cssText='position:absolute;inset:0;overflow:hidden';host.innerHTML=svgNS;stage().appendChild(host);
const el={};['tw','cl','world','city','lit','cells','land','dim','ov','scr','tt'].forEach(k=>el[k]=document.getElementById('L_'+k));
const last={},set=(k,h)=>{if(last[k]!==h){last[k]=h;el[k].innerHTML=h}};

// ---------- camera: anchor point stays, s = zoom. Roof line anchor (485,505), window anchor (459,827) ----------
const WX=459,WY=827;
function cam(t){
  if(t<C0){const s=lerp(1.3,1,io(t,H1-.15,.95))+.012*clamp((t-H1-.8)/5);return [485,505,s]}
  if(t<K0){return [485,505,1.012+.012*io(t,C4-.1,1.6)-.012*io(t,L0,.8)]}
  if(t<P0)return [WX,WY,1.012+5*Math.pow(clamp((t-K0)/.75),2.2)];
  return [485,505,1+.02*clamp((t-P0)/8)];
}
// ---------- windows of the building ----------
const CX=[130,345,560],CY=[-512,-362,-212],ORD=[4,1,3,5,7,0,2,6,8];
function cells(t){
  let h='';
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
    const i=r*3+c,me=i===4,k=ORD.indexOf(i),lit=me?1:fa(t,C4+.05+k*.1,.3),fl=C5+.05+k*.11;
    let inside=DARK(),glow='';
    if(t<P0){
      const room=me?LIT(`<g clip-path="url(#cw)">${G(-26,212,.42,SON2({mood:t>H4&&t<C0?-1:t>C0?1:0,look:t>H1&&t<H3?.6:0,blink:blink(t)}))}</g>`):LIT();
      if(lit>0)inside=DARK()+g(lit,'',room);
      const f=clamp((t-fl)/.42);
      if(f>0){const sx=Math.max(.02,Math.abs(Math.cos(Math.PI*f)));inside=`<rect x="-88" y="-58" width="176" height="116" rx="4" fill="url(#room)"/>`+(f<.5?`<g transform="scale(${sx} 1)">${room}</g>`:`<g transform="scale(${sx} 1)">${MINI(168,108,me)}</g>`)}
      const off=fa(t,L2+k*.05,.35)*(1-fa(t,K0-.1,.25));if(off>0)inside+=g(off,'',DARK()+`<path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="${K.red}" stroke-width="11" stroke-linecap="round"/>`);
      if(me)glow=`<ellipse rx="210" ry="160" fill="url(#glow)" opacity="${(.75+.25*Math.sin(t*2.2)).toFixed(3)}"/>`;
    }
    const ring=me&&t<P0?`<rect x="-100" y="-68" width="200" height="138" rx="8" fill="none" stroke="${K.amb}" stroke-width="9"/>`:'';
    h+=`<g transform="translate(${CX[c]} ${CY[r]})">${glow}${inside}${ring}</g>`;
  }
  return h}
// ---------- land record in the soil ----------
function land(t){
  if(t>=K0)return '';
  const p=fa(t,H1+.1,.7),x=60,y=1204+(1-p)*130,w=790;if(p<=0)return '';
  const old=1-fa(t,C4,.3),nw=fa(t,C4+.15,.35);
  const nm=[['सोसायटी',N1],['बिल्डर',N2],['जमीनमालक',N3]],xs=[280,490,688],ws=[186,186,186];
  let b=`<g filter="url(#sh2)"><rect x="${x}" y="${y}" width="${w}" height="290" rx="14" fill="${K.cream}"/></g><path d="M${x} ${y+74} v-60 a14 14 0 0 1 14 -14 h${w-28} a14 14 0 0 1 14 14 v60z" fill="${K.soilD}"/>${T(x+30,y+52,42,'जमिनीची सरकारी नोंद','#fff','start')}${T(x+w-30,y+50,32,'नमुना','#F0D9BE','end',600)}`;
  b+=g(old,'',`${T(x+30,y+140,42,'नाव',K.mute,'start',600)}${nm.map((n,i)=>{const a=fa(t,n[1],.3);return `<rect x="${xs[i]-ws[i]/2}" y="${y+94}" width="${ws[i]}" height="68" rx="12" fill="#EFE6D3"/>`+(a>0?g(a,`translate(0 ${(1-a)*16})`,`<rect x="${xs[i]-ws[i]/2}" y="${y+94}" width="${ws[i]}" height="68" rx="12" fill="#E6D6B8"/>`+T(xs[i],y+141,i===2?36:42,n[0])):'')}).join('')}<path d="M${x+28} ${y+182} h${w-56}" stroke="#D9CFBB" stroke-width="3"/>`
   +g(fa(t,H2,.3),'',T(x+30,y+248,46,'तुमचं नाव',K.ink,'start'))+(t<H4?g(fa(t,H2+.2,.3),'',T(x+w-60,y+252,64,'?',K.ambD,'end')):''));
  if(t>=H4&&old>0)b+=g(old,'',pop(t,H4,x+w-112,y+232,`<rect x="-82" y="-36" width="164" height="72" rx="36" fill="${K.red}"/>${T(0,17,50,'नाही','#fff')}`));
  b+=g(nw,'',`${T(x+30,y+146,46,'जमीन',K.mute,'start',600)}${T(x+w-30,y+147,48,'मुख्य नोंद इथेच',K.ink,'end')}<path d="M${x+28} ${y+182} h${w-56}" stroke="#D9CFBB" stroke-width="3"/>${T(x+30,y+246,46,'प्रत्येक फ्लॅट',K.mute,'start',600)}`)+(t>C5?g(fa(t,C5,.3)*(1-fa(t,L2,.25)),'',T(x+w-30,y+247,48,'स्वतःचं कार्ड',K.green,'end')):'')+(t>L2?g(fa(t,L2,.3),'',T(x+w-30,y+247,48,'कार्ड नाही',K.red,'end')):'');
  return g(clamp(p*2),'',b)}
// ---------- draft paper (c = centre) ----------
const SHEET=(rows)=>`<g filter="url(#sh2)"><rect x="-320" y="-310" width="640" height="620" rx="12" fill="${K.cream}"/></g><rect x="-320" y="-310" width="640" height="14" rx="7" fill="${K.soil}"/>${T(0,-226,34,'महसूल विभाग, महाराष्ट्र शासन',K.mute,'middle',600)}${T(0,-164,46,'सदनिकांचे अधिकार अभिलेख')}${T(0,-106,42,'नियम, 2026')}${LINES(-270,-66,[540,510,530,380],'#DDD4C1',28)}${rows||LINES(-270,70,[520,540,470,530,330],'#DDD4C1',40)}`;
// ---------- big card: Form D-2 fields ----------
const ROWS=[['नाव','अमोल पाटील',K1,K2],['फ्लॅट नंबर','202',K2,K3],['मजला','2',K3,K4],['मंजूर कार्पेट एरिया','45.20 चौ. मी.',K4,K5],['बोजा','असेल तर इथे',K5+.4,K6],['सोसायटी थकबाकी','आदेशानंतरच',K6,O0]];
function card(t){
  const x=60,y=540,w=790,rh=112;
  return `<g filter="url(#sh2)"><rect x="${x}" y="${y}" width="${w}" height="822" rx="26" fill="${K.cream}"/></g><path d="M${x} ${y+124} v-98 a26 26 0 0 1 26 -26 h${w-52} a26 26 0 0 1 26 26 v98z" fill="${K.green}"/>${T(x+40,y+82,58,'प्रॉपर्टी कार्ड','#fff','start')}<rect x="${x+w-196}" y="${y+34}" width="156" height="58" rx="29" fill="${K.amb}"/>${T(x+w-118,y+75,36,'नमुना')}`
  +ROWS.map((r,i)=>{const yy=y+136+i*rh,a=fa(t,r[2],.3),hl=a*(1-fa(t,r[3],.3)),red=i===5;
    return (i?`<path d="M${x+40} ${yy} h${w-80}" stroke="#E3DAC7" stroke-width="3"/>`:'')+(a<1?g(1-a,'',`<rect x="${x+40}" y="${yy+46}" width="${180+(i*53)%120}" height="20" rx="10" fill="#EAE2D0"/><rect x="${x+w-220}" y="${yy+46}" width="180" height="20" rx="10" fill="#EAE2D0"/>`):'')
     +g(hl,'',`<rect x="${x+14}" y="${yy+6}" width="${w-28}" height="100" rx="14" fill="${red?'#FBDADA':'#FFE9A8'}"/>`)
     +g(a,`translate(${(1-a)*-30} 0)`,T(x+40,yy+73,44,r[0],hl>.5?K.ink:K.mute,'start',600))
     +g(red?fa(t,K7-.35,.3):a,`translate(${(1-a)*40} 0)`,T(x+w-40,yy+74,red?48:52,r[1],red?K.red:K.ink,'end'))}).join('')}
// ---------- registration office ----------
const BOOKS=`<rect x="70" y="560" width="250" height="330" rx="10" fill="#22405F"/>${[0,1,2].map(i=>[0,1,2,3,4,5].map(j=>`<rect x="${88+j*36}" y="${580+i*104}" width="28" height="78" rx="3" fill="${['#D9A941','#8FB3D9','#E6D3A3','#7FB59A','#C8553D','#F7F1E6'][(i*2+j)%6]}" opacity=".85"/>`).join('')+`<rect x="70" y="${660+i*104}" width="250" height="10" fill="#14304C"/>`).join('')}`;
const OFFICE=`<rect width="1080" height="1920" fill="#1B3557"/><rect width="1080" height="1180" fill="url(#sky)" opacity=".55"/><ellipse cx="540" cy="620" rx="620" ry="420" fill="url(#glow)" opacity=".22"/>${BOOKS}<g transform="translate(905 690)"><rect x="-75" y="-130" width="150" height="210" rx="8" fill="#22405F"/><rect x="-62" y="-117" width="124" height="184" rx="4" fill="#0E1C33"/><path d="M-62 67 V10 h28 v-40 h30 v60 h26 v-84 h40 v121z" fill="${K.amb}" opacity=".35"/></g><rect y="1180" width="1080" height="740" fill="#10233B"/>`;
const DESK=`<g filter="url(#sh2)"><rect x="40" y="1110" width="1000" height="36" rx="10" fill="#D08A50"/></g><rect x="70" y="1146" width="940" height="360" fill="url(#desk)"/><rect x="250" y="1190" width="580" height="110" rx="14" fill="#F7F1E6"/>${T(540,1262,54,'नोंदणी कार्यालय')}<rect x="120" y="1340" width="840" height="120" rx="10" fill="#14213D" opacity=".10"/>`;
function office(t){
  const give=io(t,O2,.6),buyer=SON2({mood:t<O4?1:t<O5+.5?0:1,look:1,blink:blink(t,1),R:[112,-330,lerp(112,150,give),lerp(-236,-300,give)],L:[-92,-310,-88,-222]});
  const off=PERSON({top:'#F7F1E6',topD:'#DDD2BE',bot:'#2E3A55',hair:'#3A332E',glasses:1,mou:1,col:'#1F4F86',look:-1,blink:blink(t,2),talk:talk(t,O4,O0+7.9),L:[-112,-330,lerp(-112,-150,give),lerp(-236,-300,give)]});
  const ag=fa(t,O1,.45),agr=`<g filter="url(#sh)"><rect x="-120" y="-150" width="240" height="300" rx="8" fill="${K.cream}"/></g><rect x="-120" y="-150" width="240" height="62" rx="8" fill="#1F4F86"/>${T(0,-106,38,'पहिला करार','#fff')}${LINES(-92,-58,[184,170,180,120],'#D5CDBB',26)}${T(-92,112,26,'सही',K.mute,'start',600)}<path d="M-30 112 h118" stroke="${K.mute}" stroke-width="3"/>`;
  const sl=io(t,O2-.15,.5);
  return OFFICE+G(290,1330,1.04,buyer)+G(770,1330,1.04,off)+DESK+g(ag,`translate(${lerp(530,370,sl)} ${1000+(1-ag)*120}) rotate(${lerp(0,-5,sl)}) scale(.78)`,agr)
   +(t>O2?pop(t,O2,610,1018,MINI(210,136,1)+(t>O3?`<rect x="-112" y="-75" width="224" height="150" rx="14" fill="none" stroke="${K.amb}" stroke-width="${8+2*Math.sin(t*5)}"/>`:''),.5):'')
   +(t>O3?pop(t,O3+.15,610,1018,`<g transform="translate(112 -76)">${TICK(0,0,32)}</g>`):'')
   +(t>O4?pop(t,O4,735,700,`<g transform="translate(-735 -700)">${SAY(440,496,420,150,t>=O5?['जोखीम आधी','समजून घ्या']:['जोखीम…'],t>=O5?46:58,K.ink,735,700,K.amb)}</g>`,.35):'')}
// ---------- plan ----------
function plan(t){
  const op=io(t,P1,.7),gh=fa(t,P3,.4),h=520*op;let o='';
  if(t<P1)return pop(t,P0+.25,455,850,`<rect x="-200" y="-240" width="400" height="480" rx="14" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="26 18" opacity=".8"/>${T(0,80,260,'?',K.amb)}`);
  o+=g(1-gh*.999,'translate(455 850) scale(1.14)',`<clipPath id="pl"><rect x="-340" y="-290" width="680" height="${(600*op).toFixed(1)}"/></clipPath><g clip-path="url(#pl)">${PLAN()}</g>${op<1?`<rect x="-322" y="${-270+h-6}" width="644" height="26" rx="13" fill="#BFE0FF"/>`:''}`);
  if(t<P3+.4)o+=g(1-gh,'',pop(t,P2,630,1066,RSTAMP('मंजूर',K.green),.35));
  if(gh>0)o+=g(gh,'',`<rect x="102" y="554" width="706" height="592" rx="10" fill="#0E1C33" opacity=".35"/><rect x="102" y="554" width="706" height="592" rx="10" fill="none" stroke="#BFE0FF" stroke-width="6" stroke-dasharray="26 18"/>${T(455,830,70,'नकाशा नाही','#fff')}`+(t>P4+.2?g(fa(t,P4+.2,.3),'',T(455,930,54,'नियमितही केलेलं नाही','#BFE0FF')):''));
  if(t>P5-.15)o+=pop(t,P5-.1,455,1350,`<g filter="url(#sh2)"><rect x="-395" y="-90" width="790" height="170" rx="22" fill="${K.cream}"/></g>${CROSS(-300,-5,48)}${T(-220,20,72,'तर नोंद होणार नाही',K.red,'start')}`);
  else o+=g(fa(t,P2+.3,.3)*(1-fa(t,P5-.4,.2)),'',`<g filter="url(#sh)"><rect x="60" y="1262" width="790" height="190" rx="22" fill="#14304C"/></g>${T(455,1342,40,'नकाशाची प्रत नसेल, तर','#fff','middle',600)}${T(455,1404,40,'प्राधिकरण प्रमाणित करू शकतं','#BFE0FF','middle',600)}`);
  return o}
// ---------- still a draft ----------
function draft(t){
  const r1=fa(t,D1-.05,.3),r2=fa(t,D2,.3),inn=bk(t,D0-.05,.55);
  const rows=LINES(-270,58,[500],'#DDD4C1',30)+g(r1,'',T(-270,150,46,'अंतिम नियम',K.mute,'start',600)+T(270,150,48,'अजून नाही',K.red,'end'))+`<path d="M-270 182 h540" stroke="#E3DAC7" stroke-width="3"/>`+g(r2,'',T(-270,250,46,'फी',K.mute,'start',600)+T(270,250,48,'ठरलेली नाही',K.ink,'end'));
  let o=g(clamp((t-D0+.05)/.15),`translate(440 ${lerp(1400,870,inn)}) rotate(-3)`,SHEET(rows))+pop(t,D0+.75,545,838,RSTAMP('मसुदा',K.red,290,-10),.3);
  const m=bk(t,D3+.2,.45);
  if(t>D3+.2)o+=g(clamp((t-D3-.2)/.15),`translate(0 ${(1-m)*160})`,`<g filter="url(#sh2)"><rect x="60" y="1262" width="790" height="220" rx="22" fill="#fff"/></g>${G(205,1384,.95,NOTES())}`+T(370,t<D5?1388:1352,50,t<D4?'या कार्डसाठी':'कार्डसाठी पैसे मागितले?',K.ink,'start').replace(/font-size="50"/,t<D4?'font-size="56"':'font-size="42"')+(t>=D5?T(370,1430,66,'देऊ नका!',K.red,'start'):''))+(t>=D5?pop(t,D5,302,1322,CROSS(0,0,40)):'');
  return o}
// ---------- society group on a phone ----------
const PLAY=`<rect x="-150" y="-130" width="300" height="260" rx="18" fill="url(#sky)"/><g transform="translate(-92 126) scale(.25)">${BLD(()=>`<rect x="-88" y="-58" width="176" height="116" rx="4" fill="url(#room)"/>`)}</g><circle r="44" fill="#fff" opacity=".94"/><path d="M-14 -22 L24 0 L-14 22z" fill="${K.ink}"/>`;
const bub=(x,y,w,h,f,inner)=>`<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="${f}"/></g>`+inner;
function phone(t){
  const inn=bk(t,T0+.1,.6),y0=lerp(1500,0,inn),up=-272*io(t,T3-.05,.5),m=t>T6?1:0;
  const msg='आपला मंजूर नकाशा कुठे आहे?',n=clamp((t-T2)/1.5);
  const chat=(t>T1+.1?g(fa(t,T1+.1,.3),'',`<rect x="305" y="686" width="300" height="52" rx="26" fill="#D8D1C2"/>${T(455,723,32,'आज',K.mute,'middle',600)}`):'')
   +(t>T2?g(fa(t,T2,.25),'',bub(250,766,550,172,'#D6F2DF',`${T(286,836,46,msg.slice(0,Math.round(n*17)),K.ink,'start')}${T(286,896,46,n>17/27?msg.slice(17,Math.round(n*27)).trim():'',K.ink,'start')}`)):'')
   +(t>T2+1.75?pop(t,T2+1.75,290,1030,`<g transform="translate(-290 -1030)">${bub(110,962,440,150,'#fff',T(142,1012,32,'सचिव',K.green,'start')+T(142,1076,44,'शोधून पाठवतो','#14213D','start'))}</g>`,.35):'')
   +(t>T3+.45?pop(t,T3+.45,640,1292,`<rect x="-164" y="-144" width="328" height="${t>T4?338:288}" rx="26" fill="#D6F2DF"/>${PLAY}`+(t>T4?T(-130,176,34,'पाठवला',K.green,'start')+TICK(118,164,20):''),.45):'');
  let o=g(1,`translate(0 ${y0.toFixed(1)})`,`<g filter="url(#sh2)"><rect x="60" y="540" width="790" height="836" rx="54" fill="#0B1322"/></g><clipPath id="ph"><rect x="78" y="558" width="754" height="800" rx="40"/></clipPath><g clip-path="url(#ph)"><rect x="78" y="558" width="754" height="800" fill="#EFE8DA"/><g transform="translate(0 ${up.toFixed(1)})">${chat}</g><rect x="78" y="558" width="754" height="112" fill="${K.green}"/><circle cx="142" cy="614" r="36" fill="#fff"/><path d="M120 632 v-24 l22 -18 l22 18 v24z" fill="${K.green}"/>${T(196,632,48,'आपली सोसायटी','#fff','start')}<circle cx="752" cy="614" r="6" fill="#fff"/><circle cx="776" cy="614" r="6" fill="#fff"/><circle cx="800" cy="614" r="6" fill="#fff"/></g>`);
  if(t>T5+.3){const ck=t>=T7+.25,pr=t>T7+.1&&t<T7+.32?.93:1;o+=pop(t,T5+.3,455,1456,`<g transform="scale(${pr})"><g filter="url(#sh2)"><rect x="-350" y="-54" width="700" height="108" rx="54" fill="${ck?'#fff':K.amb}"/></g>${T(0,19,54,ck?'Following ✓':'पेजला फॉलो करा')}</g>`)
    +(t>T6?g(fa(t,T6,.3),`translate(${lerp(900,690,io(t,T6,.5))} ${lerp(1560,1462,io(t,T6,.5))})`,`<path d="M0 0 L0 62 L16 48 L28 74 L42 67 L30 42 L52 40z" fill="#fff" stroke="${K.ink}" stroke-width="5" stroke-linejoin="round"/>`):'')}
  return o}
// ---------- end card ----------
const endc=t=>{const p=bk(t,VOEND+.05,.5);return g(fa(t,VOEND,.25),'',`<rect width="1080" height="1920" fill="url(#sky)"/><ellipse cx="540" cy="800" rx="700" ry="560" fill="url(#glow)" opacity=".4"/>${SKY(1920,1).replace(/<rect width="1080"[^>]*\/>/,'')}`)+g(clamp(p*2),`translate(540 780) scale(${(.85+.15*p).toFixed(4)})`,`<g filter="url(#sh2)"><rect x="-400" y="-215" width="800" height="430" rx="40" fill="#fff"/></g><image href="a/logo_gold.png" x="-200" y="-138" width="400" height="276"/>`)
 +g(fa(t,VOEND+.35,.4),'',T(540,1130,64,'नियम अंतिम झाले, की','#fff')+T(540,1214,72,'अपडेट इथेच मिळेल',K.amb))+g(fa(t,VOEND+.6,.4),'',T(540,1340,36,'माहिती 2 जाने 2027 पर्यंत · कायदेशीर सल्ला नाही','#DCE6F2','middle',600)+T(540,1392,36,'स्रोत: महसूल विभाग मसुदा अधिसूचना, 26 नोव्हें 2026','#DCE6F2','middle',600))};
// ---------- titles: [from, to, line 1, its time, line 2, its time, colour, size] ----------
const TL=[[-1,H1,'','','फ्लॅट तुमचा',-1],[H1,H3-.05,'जमिनीच्या सरकारी नोंदीत',H1,'तुमचं नाव आहे का?',H2],[H3-.05,C0,'बहुतेक वेळा',H3,'तुमचं नाव नाही',H4,'#FF7A6E'],
 [C0,C1,'पण आता',C0,'हे बदलू शकतं',C0+.15],[C1,C3,'सरकारने काढला',C1,'नियमांचा मसुदा',C2-.4],[C3,L0,'प्रत्येक फ्लॅटला स्वतःचं',C3+.3,'प्रॉपर्टी कार्ड',C5+.45],[L0,L3,'इमारतीचा एक कागद नसेल',L0,'तर कार्ड नाही',L2-.3,'#FF7A6E'],[L3,K0,'तो एक कागद',L3,'कोणता?',L3+.1],
 [K0+.35,O0,'कार्डवर',K0+.4,'काय असेल?',K0+.55],[O0,O1,'तुमच्यासाठी',O0,'नवीन फ्लॅट घेताय?',O0+.1],[O1,P0,'पहिला करार नोंदवताना',O1,'कार्ड बंधनकारक',O3],
 [P0,D0,'तो एक कागद',P0,'अंतिम मंजूर नकाशा',P1+.6,,86],[D0,D3,'लक्षात ठेवा',D0,'नियम अजून अंतिम नाहीत',D0+.6,,80],[D3,T0,'आत्ताच कोणी',D3,'पैसे मागितले, तर?',D4,,86],
 [T0,T3,'आज एकच काम',T0,'सोसायटीला विचारा',T1],[T3,T5,'हा व्हिडिओ',T3,'ग्रुपवर पाठवा',T3+.9],[T5,VOEND,'पुढच्या अपडेटसाठी',T5+.2,'फॉलो करा',T6]];
function titles(t){return TL.map(([a,b,l1,t1,l2,t2,c,s])=>{if(t<a||t>b)return '';const o=clamp((b-t)/.14),A=t1===''?0:fa(t,t1,.28),B=fa(t,t2,.3);return g(o*A,`translate(0 ${((1-A)*18).toFixed(1)})`,T(540,338,60,l1,'#fff'))+g(o*B,`translate(0 ${((1-B)*26).toFixed(1)})`,T(540,448,s||92,l2,c||K.amb))}).join('')}

// ---------- draw ----------
const LW=[...Array(26)].map((_,i)=>({x:10+rn(i+300)*1050,y:900+rn(i+340)*210,p:rn(i+380)*6.28,s:.5+rn(i+390)}));
HOOKS.push(t=>{
  const [ax,ay,s]=cam(t),inCard=t>=K0&&t<O0+.3,inOff=t>=O0-.02&&t<P0+.25,inD=t>=D0-.1;
  el.world.setAttribute('transform',`translate(${ax} ${ay}) scale(${s.toFixed(4)}) translate(${-ax} ${-ay})`);
  el.world.setAttribute('opacity',t>=K0+.45&&t<P0?'0':inD?'.28':'1');
  el.cl.setAttribute('transform',`translate(${(-t*7).toFixed(1)} 0)`);
  set('tw',[...Array(14)].map((_,i)=>`<circle cx="${rn(i+500)*1080}" cy="${40+rn(i+520)*560}" r="${2.4+rn(i)*1.6}" fill="#fff" opacity="${(.35+.45*Math.sin(t*1.3+i*1.9)).toFixed(2)}"/>`).join(''));
  set('lit',LW.map(w=>w.x>150&&w.x<880?'':`<rect x="${w.x}" y="${w.y}" width="13" height="17" fill="${K.amb}" opacity="${(.3+.4*Math.max(0,Math.sin(t*w.s+w.p))).toFixed(2)}"/>`).join(''));
  if(t<K0+.5||(t>=P0-.1))set('cells',cells(t));
  set('land',land(t));
  const dm=Math.max(.5*win(t,C1-.05,C3+.55,.3,.4),.42*win(t,L1-.1,K0,.4,.2),t>=K0?.35*clamp((t-K0)/.5):0,t>=P0?.55:0);
  el.dim.setAttribute('opacity',(t>=D0-.1?.3:dm).toFixed(3));
  let h='';
  if(t>=C1-.05&&t<C3+.6){const p=bk(t,C1-.02,.55),ex=io(t,C3+.1,.45);h+=`<g transform="translate(455 ${(lerp(1900,860,p)-ex*1500).toFixed(1)}) rotate(-2)">${SHEET()}${t>C2?pop(t,C2,120,90,RSTAMP('मसुदा',K.red,310),.3):''}</g>`}
  if(t>=L1-.05&&t<K0+.1)h+=g(clamp((K0+.1-t)/.15),'',pop(t,L1,455,850,`<g filter="url(#sh2)"><rect x="-170" y="-215" width="340" height="430" rx="14" fill="#14304C"/></g><rect x="-146" y="-191" width="292" height="382" rx="10" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="22 16" opacity=".8"/>`+(t<L3?T(0,-40,46,'इमारतीचा','#fff')+T(0,40,64,'एक कागद',K.amb):T(0,80+6*Math.sin(t*5),250,'?',K.amb))));
  if(inCard&&t>=K0+.15){const p=io(t,K0+.15,.65),x=io(t,O0-.1,.3),sc=lerp(.2,1,p)*(1-.5*x);h+=g(clamp((t-K0-.15)/.25)*(1-x),`translate(${lerp(WX,455,p)} ${lerp(WY,951,p)}) scale(${sc.toFixed(4)}) translate(-455 -951)`,`<ellipse cx="455" cy="951" rx="620" ry="640" fill="url(#glow)" opacity="${(.34+.06*Math.sin(t*1.8)).toFixed(3)}"/>`+card(t))}
  if(inOff)h+=g(Math.min(clamp((t-O0+.02)/.28),clamp((P0+.25-t)/.25)),'',office(Math.min(t,P0)));
  if(t>=P0+.1&&t<D0+.2)h+=g(clamp((D0+.15-t)/.25),'',plan(t));
  if(t>=D0-.05&&t<T0+.25)h+=g(clamp((T0+.2-t)/.25),'',draft(t));
  if(t>=T0&&t<VOEND+.3)h+=phone(t);
  if(t>=VOEND)h+=endc(t);
  {const z=t>=VOEND?1:1+.006*(1-Math.cos(t*.5));el.ov.setAttribute('transform',`translate(455 900) scale(${z.toFixed(4)}) translate(-455 -900)`)}
  set('ov',h);
  el.scr.setAttribute('opacity',t>=VOEND?0:t<H1?.55:.8);
  set('tt',t<VOEND?titles(t):'');
});

// ---------- sound cues ----------
const S_=(t,n,v)=>sfx(t,n,v);
S_(.02,'impact_bass',.3);S_(H1-.1,'whoosh_deep',.28);S_(H4+.03,'thud',.4);[N1,N2,N3].forEach(x=>S_(x+.03,'pop_ui',.28));
S_(C0,'chime_rise',.22);S_(C1,'paper_rustle',.4);S_(C2+.1,'stamp',.5);S_(C3+.1,'whoosh_deep',.22);ORD.forEach((_,k)=>S_(C5+.12+k*.11,'pop_bubbles',.14));S_(C5+1.15,'chime_magic',.22);
S_(L1,'pop_ui',.35);S_(L2+.05,'impact_bass',.35);S_(L3+.05,'pop_ui',.35);S_(K0,'whoosh_deep',.32);
[K1,K2,K3,K4,K5+.4,K6].forEach(x=>S_(x+.04,'pop_ui',.3));S_(K7-.3,'thud',.3);
S_(O1,'paper_rustle',.35);S_(O2+.05,'pop_ui',.35);S_(O3+.2,'ding',.25);S_(O4+.03,'pop_bubbles',.35);
S_(P0+.25,'pop_ui',.3);S_(P1,'paper_rustle',.45);S_(P2+.1,'stamp',.55);S_(P3+.05,'whoosh_deep',.2);S_(P5,'impact_bass',.35);
S_(D0,'paper_rustle',.35);S_(D0+.82,'stamp',.45);S_(D1,'pop_ui',.28);S_(D2,'pop_ui',.28);S_(D3+.25,'pop_bubbles',.3);S_(D5+.04,'impact_bass',.38);
S_(T0+.1,'whoosh_deep',.28);S_(T2,'typing',.28);S_(T2+1.78,'pop_ui',.35);S_(T3+.48,'pop_ui',.35);S_(T4+.05,'pop_bubbles',.35);S_(T5+.33,'pop_ui',.3);S_(T7+.15,'click',.6);S_(VOEND+.1,'chime_magic',.3);

window.SCN=[0,H1,C0,C1,C3,L0,K0,O0,O1,P0,P1,D0,D3,T0,T3,T5,VOEND].map(t=>({t}));
window.CLIPS=[[0,C0,'Hook: name in the land record'],[C0,C3,'Draft rules'],[C3,L0,'Every window a card'],[L0,K0,'One paper (loop)'],[K0,O0,'What the card shows'],[O0,P0,'New flat: registration'],[P0,D0,'Approved plan'],[D0,T0,'Still a draft, do not pay'],[T0,VOEND,'CTA society group'],[VOEND,END,'End card']].map(c=>[+c[0].toFixed(2),+c[1].toFixed(2),c[2]]);

// ---------- logo + "प्रस्तावित" chip ----------
const F=(w,s)=>`font-family:M,P,sans-serif;font-weight:${w};font-size:${s}px`;
HU({t0:-1,t1:VOEND+.1,x:158,y:150,w:196,z:40,enter:'fade',din:.01,html:`<div style="height:132px;background:#fff;border-radius:18px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(5,11,22,.35)"><img src="a/logo_gold.png" style="height:114px"></div>`});
HU({t0:-1,t1:VOEND+.1,x:903,y:145,w:234,z:40,enter:'fade',din:.01,html:`<div style="height:66px;border-radius:33px;background:${K.amb};color:${K.ink};text-align:center;line-height:68px;${F(800,38)}">प्रस्तावित</div>`});
// ---------- captions: every script word in order ----------
{const LN=['फ्लॅट तुमचा.','पण जमिनीच्या सरकारी नोंदीत','तुमचं नाव आहे का?','बहुतेक वेळा !नाही.','तिथे सोसायटी, बिल्डर','किंवा जमीनमालक असतो.','हे बदलू शकतं.','सरकारने नियमांचा','मसुदा काढलाय.','प्रस्ताव असा, की','प्रत्येक फ्लॅटला','स्वतःचं प्रॉपर्टी कार्ड!','पण इमारतीचा','एक कागद नसेल,','तर हे कार्ड !मिळणार !नाही.','कोणता? सांगतो.',
 'आधी बघू, कार्डवर काय असेल.','तुमचं नाव, फ्लॅट नंबर,','मजला आणि','मंजूर कार्पेट एरिया.','फ्लॅटवर बोजा असेल,','तर तोही.','सोसायटीची थकबाकी मात्र','अधिकाऱ्याचा आदेश','आल्यावरच.','नवीन फ्लॅट घेताय?','पहिला करार नोंदवताना','प्रॉपर्टी कार्ड दाखवणं','बंधनकारक असेल.','आणि त्यातली जोखीम,','नोंदणी अधिकारी','तुम्हाला आधी सांगेल.',
 'आता तो कागद.','इमारतीचा अंतिम','मंजूर नकाशा.','तो नसेल,','आणि बांधकाम नियमितही','केलेलं नसेल,','तर नोंद होणार !नाही.','लक्षात ठेवा,','हे नियम अजून','अंतिम !नाहीत.','फी ठरलेली नाही.','त्यामुळे आत्ताच कोणी','या कार्डसाठी पैसे मागितले,','तर !देऊ !नका.','आज एकच काम करा.','सोसायटीला विचारा,','आपला मंजूर नकाशा','कुठे आहे?','हा व्हिडिओ','सोसायटीच्या ग्रुपवर पाठवा,','आणि पुढच्या अपडेटसाठी','आमच्या पेजला','फॉलो करा!'];
 let i=0;const L=LN.map(tx=>{const ws=tx.split(' ').map(w=>{const red=w[0]==='!',o={tx:red?w.slice(1):w,red,t:WT[i]-LEAD};if(o.tx.replace(/[^\u0900-\u097F]/g,'')!==SW[i])throw new Error('caption word '+o.tx+' vs '+SW[i]);i++;return o});return {ws,t0:ws[0].t,fs:tx.length>25?50:58}});
 if(i!==SW.length)throw new Error('caption words '+i+' vs script '+SW.length);
 HU({t0:-1,t1:VOEND,x:455,y:1607,w:790,z:50,enter:'fade',din:.01,dout:.2,html:'<i></i>',draw:(t,lt,o)=>{let l=L[0];for(const x of L)if(t>=x.t0)l=x;
  const h=l.ws.map(w=>`<span style="color:${t>=w.t?(w.red?K.red:K.ink):'#9BA5B3'}">${w.tx}</span>`).join(' ');
  if(h!==o.lc){o.lc=h;o.inner.innerHTML=`<div class="capline" style="text-align:center;white-space:nowrap;${F(800,l.fs)};line-height:128px;height:124px;background:#fff;border-radius:26px;box-shadow:0 8px 22px rgba(5,11,22,.35)">${h}</div>`}}})}
}
