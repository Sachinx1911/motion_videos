import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
const W=1080,H=1920,PI=Math.PI;
export const DUR=44.5,FPS=30;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}, eo=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)}, lp=(a,b,u)=>a+(b-a)*u, R=(t,a,b)=>cl((t-a)/(b-a));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* renderer */
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
gl.setPixelRatio(1);gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.0;
const env=new T.PMREMGenerator(gl).fromScene(new RoomEnvironment(),.04).texture;
const mkScene=(bg,near,far,ei)=>{const s=new T.Scene();s.background=new T.Color(bg);s.fog=new T.Fog(bg,near,far);s.environment=env;s.environmentIntensity=ei;return s};
const cam=new T.PerspectiveCamera(50,W/H,.05,200);
const view=(mm,p,q)=>{cam.fov=2*Math.atan(18/mm)*180/PI;cam.position.set(...p);cam.lookAt(...q);cam.updateProjectionMatrix()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u));
/* textures */
function tex(w,h,f,rx=1,ry=1,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
const woodT=(rx,ry,base='#8a5630')=>tex(512,1024,(g,w,h)=>{const r=rng(5);g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<420;i++){const x=r()*w,a=r()*.16;g.strokeStyle=r()>.5?`rgba(50,24,8,${a})`:`rgba(255,200,140,${a*.7})`;g.lineWidth=.6+r()*3;g.beginPath();const p=r()*9;for(let y=0;y<=h;y+=32)g.lineTo(x+Math.sin(y*.006+p)*9+Math.sin(y*.019+p)*3,y);g.stroke()}},rx,ry);
const brushT=(rx,ry)=>tex(512,512,(g,w,h)=>{const r=rng(9);g.fillStyle='#8c8c8c';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){const v=90+r()*110|0;g.strokeStyle=`rgba(${v},${v},${v},.35)`;g.lineWidth=.5+r();const x=r()*w,y=r()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+60+r()*300);g.stroke()}},rx,ry,false);
const floorT=(rx,ry)=>tex(1024,1024,(g,w,h)=>{const r=rng(3);g.fillStyle='#e6dccb';g.fillRect(0,0,w,h);const c=['#c9b79b','#b98f68','#8d8f88','#f6f0e4','#6f7f7c'];for(let i=0;i<2600;i++){g.fillStyle=c[r()*5|0];g.globalAlpha=.35+r()*.5;g.beginPath();g.ellipse(r()*w,r()*h,1+r()*5,1+r()*3.5,r()*3,0,7);g.fill()}g.globalAlpha=1;g.strokeStyle='#a98a55';g.lineWidth=5;g.strokeRect(0,0,w,h)},rx,ry);
const glowT=tex(256,256,(g,w)=>{const a=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,w,w)});
/* materials */
const M=(color,roughness=.6,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
const steel=(rx=1,ry=1)=>M(0xc9ced2,.55,.95,{roughnessMap:brushT(rx,ry)}), brass=M(0xf0b850,.3,.8), dark=M(0x22272b,.5,.3), rubber=M(0x1b1c1f,.85), wood=(rx=1,ry=1)=>M(0xffffff,.42,0,{map:woodT(rx,ry)});
const lampM=M(0xffffff,1,0,{emissive:0xfff0d8,emissiveIntensity:2.2}), white=M(0xf4efe6,.8), teal=M(0x1f6f72,.75), gold=M(0xffc93a,.32,.6);
const add=(p,m,x=0,y=0,z=0)=>{m.position.set(x,y,z);p.add(m);return m};
const mesh=(g,m,c=true)=>{const o=new T.Mesh(g,m);o.castShadow=c;o.receiveShadow=true;return o};
const box=(p,w,h,d,m,x,y,z,r=.012,c=true)=>add(p,mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),m,c),x,y,z);
const cyl=(p,r1,r2,h,m,x,y,z,s=28)=>add(p,mesh(new T.CylinderGeometry(r1,r2,h,s),m),x,y,z);
const sph=(p,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=add(p,mesh(new T.SphereGeometry(r,32,24),m),x,y,z);o.scale.set(sx,sy,sz);return o};
const tube=(p,pts,r,m)=>add(p,mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)),false,'centripetal'),40,r,10),m));
const grp=(p,x=0,y=0,z=0)=>add(p,new T.Group(),x,y,z);
/* ---------- people ---------- */
function limb(p,r1,r2,l,m){cyl(p,r1,r2,l,m,0,-l/2,0,20);sph(p,r1,m,0,0,0);sph(p,r2,m,0,-l,0)}
function person(scene,o){
  const g=grp(scene),sk=M(o.skin,.55),sh=M(o.shirt,.8),pa=M(o.pants,.85),ha=M(o.hair,.7),so=M(o.shoes||0x2a2a2e,.5),bk=M(0x17110e,.15);
  const hips=grp(g,0,.80,0),tor=grp(hips);
  const pr=[[0,-.07],[.125,-.06],[.142,0],[.135,.10],[.145,.24],[.165,.36],[.15,.43],[.095,.475],[.05,.49],[0,.49]].map(a=>new T.Vector2(...a));
  const b=add(tor,mesh(new T.LatheGeometry(new T.SplineCurve(pr).getPoints(40),40),sh));b.scale.z=.74;
  cyl(tor,.05,.056,.1,sk,0,.50,0);
  if(o.kurta){const k=[[.142,.02],[.165,-.12],[.2,-.32],[.215,-.46],[.2,-.462]].map(a=>new T.Vector2(...a));g.kurta=add(hips,mesh(new T.LatheGeometry(new T.SplineCurve(k).getPoints(20),40),sh));sh.side=T.DoubleSide;g.kurta.scale.z=.8;
    const d=M(o.dup||0xf2c14e,.8);tube(tor,[[-.16,.02,.09],[-.12,.25,.125],[-.02,.41,.115],[.10,.455,.02],[.12,.36,-.10],[.11,.12,-.125]],.028,d)}
  else {box(tor,.012,.30,.01,M(o.shirt2||0xffffff,.8),0,.2,.112,.004);for(const s of[-1,1]){const c=box(tor,.075,.03,.03,M(o.shirt2||0xffffff,.8),.036*s,.462,.062,.01);c.rotation.z=-.5*s}
    const be=cyl(tor,.143,.143,.03,dark,0,.0,0,40);be.scale.z=.76;box(tor,.04,.028,.012,brass,0,0,.111,.004)}
  const head=grp(tor,0,.665,0);
  sph(head,.158,sk,0,0,0,.94,1.04,.95);
  for(const s of[-1,1]){sph(head,.034,sk,.148*s,-.015,0,.5,1,.8);const e=sph(head,.0205,bk,.056*s,.006,.139,.9,1.2,.45);sph(head,.006,M(0xffffff,.3,0,{emissive:0xffffff,emissiveIntensity:.6}),.056*s+.006,.016,.1495);
    const w=add(head,mesh(new T.CapsuleGeometry(.0065,.042,4,8),ha),.057*s,.058,.136);w.rotation.z=PI/2+.12*s;(g.brow=g.brow||[]).push(w)}
  sph(head,.02,sk,0,-.025,.152,1,.9,1);
  const mo=add(head,mesh(new T.TorusGeometry(.034,.006,8,20,PI*.8),M(0x7a2b24,.5)),0,-.05,.139);mo.rotation.z=PI+PI*.1;mo.rotation.x=.25;g.mouth=mo;
  const om=sph(head,.017,M(0x5a1a18,.5),0,-.075,.137,1,1.2,.5);g.omo=om;
  const cap=add(head,mesh(new T.SphereGeometry(.17,40,28,0,PI*2,0,1.62),ha),0,.012,-.012);cap.rotation.x=-.52;cap.scale.set(.97,1.03,.97);
  if(o.style=='man'){for(const[a,b2,c,r]of[[-.07,.142,.085,.05],[0,.158,.09,.055],[.07,.146,.08,.048],[.03,.175,.03,.06],[-.05,.17,.03,.055]])sph(head,r,ha,a,b2,c,1.15,.7,1)}
  if(o.style=='bun'){sph(head,.075,ha,0,.06,-.185);const t=add(head,mesh(new T.TorusGeometry(.062,.014,8,24),M(0xffffff,.8)),0,.055,-.165);for(const s of[-1,1]){sph(head,.055,ha,.105*s,.09,.075,.7,1.25,.8);sph(head,.012,brass,.153*s,-.055,.005)}sph(head,.008,M(0xc02020,.5),0,.052,.1535,1,1,.5)}
  if(o.style=='bob'){sph(head,.165,ha,0,-.02,-.045,1.02,1.12,.8);for(const s of[-1,1]){sph(head,.06,ha,.118*s,.05,.06,.65,1.6,.85);sph(head,.012,brass,.158*s,-.06,.03)}}
  if(o.style=='old'){for(const s of[-1,1]){const r=add(head,mesh(new T.TorusGeometry(.036,.005,8,24),dark),.056*s,.004,.156)}box(head,.03,.006,.006,dark,0,.008,.162,.002);sph(head,.045,ha,0,-.045,.142,1.05,.28,.45)}
  g.arm=[],g.leg=[];
  for(const s of[-1,1]){const a=grp(tor,.168*s,.405,0);limb(a,.058,.047,.22,sh);const e=grp(a,0,-.22,0);if(o.long)limb(e,.047,.041,.17,sh);else limb(e,.041,.036,.17,sk);const h=grp(e,0,-.19,0);sph(h,.044,sk,0,-.02,0,.75,1.15,1);sph(h,.017,sk,-.02*s,-.005,.036,.9,1.5,.9);if(s>0){g.finger=grp(h);for(let i=0;i<4;i++){const q=add(g.finger,mesh(new T.CapsuleGeometry(.0125,[.045,.058,.055,.045][i],4,10),sk),0,-.078,.033-i*.022);q.rotation.x=(i-1.5)*.13}}a.e=e;a.h=h;g.arm.push(a);
    const l=grp(hips,.074*s,-.02,0);limb(l,.082,.062,.34,pa);const k=grp(l,0,-.34,0);limb(k,.062,.05,.32,pa);const f=grp(k,0,-.355,0);box(f,.095,.075,.21,so,0,-.045,.035,.034);box(f,.1,.02,.215,white,0,-.075,.035,.009);l.k=k;l.f=f;g.leg.push(l)}
  if(o.bag){const q=grp(g.arm[1].h,0,-.17,0);box(q,.07,.2,.28,M(0x7a4526,.55),0,0,0,.03);const hd=add(q,mesh(new T.TorusGeometry(.05,.009,8,20,PI),M(0x5b3018,.5)),0,.1,0);hd.rotation.y=PI/2}
  g.head=head;g.tor=tor;g.hips=hips;
  g.pose=(q={})=>{const L=q.L||[0,-.09,-.18],Rr=q.R||[0,.09,-.18];[L,Rr].forEach((v,i)=>{g.arm[i].rotation.set(v[0],0,v[1]);g.arm[i].e.rotation.set(v[2],0,v[3]||0)});
    const lg=q.leg||[[0,0],[0,0]];lg.forEach((v,i)=>{g.leg[i].rotation.set(v[0],0,.02*(i?1:-1));g.leg[i].k.rotation.x=v[1];g.leg[i].f.rotation.x=v[2]||0});
    const h=q.head||[0,0,0];head.rotation.set(...h);tor.rotation.set(q.lean||0,q.twist||0,q.roll||0);tor.scale.y=1+(q.br||0);mo.visible=!q.o;om.visible=!!q.o;g.finger.visible=!!q.fin;g.arm[1].h.rotation.y=q.fin?-PI/2:0;mo.rotation.z=q.sad?PI*.1:PI+PI*.1;mo.position.y=q.sad?-.085:-.05;g.brow.forEach((w,i)=>{w.position.y=.058+(q.brow||0);w.rotation.z=PI/2+(i?1:-1)*(q.sad?-.3:.12)});if(g.kurta)g.kurta.visible=!q.sit};
  g.at=(x,z,ry=0,y=0)=>{g.position.set(x,y,z);g.rotation.y=ry;g.visible=true};
  return g}
const P1={skin:0xb97a4e,shirt:0xe9a23b,pants:0x2f4a63,hair:0x1c1411,style:'man',shirt2:0xfff3dc,shoes:0x8a4b2a},P2={skin:0xc58a5c,shirt:0xc8443f,pants:0xf0e2c8,hair:0x1a1210,style:'bun',kurta:1,dup:0xf5c84c,long:1,shoes:0xa8662f},P3={skin:0xa96f47,shirt:0xe8edf0,pants:0x5b6168,hair:0xdedad2,style:'old',shirt2:0x9db4c0,long:1,bag:1},P4={skin:0xb67b50,shirt:0x2f9c86,pants:0x34435c,hair:0x20130e,style:'bob',long:1,shirt2:0xf7e6b8,shoes:0xe9e4da};
const bob=(t,k=0)=>.006*Math.sin(t*2.6+k);
/* ---------- lift set ---------- */
const L=mkScene(0xd9d2c4,9,26,.45);const lift=grp(L);
const CW=.72,CD=1.55,CH=2.4;
const cabL=grp(lift),cabR=grp(lift),cabTop=grp(lift),facR=grp(lift),lobR=grp(lift),lobTop=grp(lift);
box(lift,CW*2,.06,CD,M(0x4a4f52,.5,.1,{map:floorT(1.2,1.2)}),0,-.03,-CD/2,.005);
const backW=box(lift,CW*2+.1,CH,.06,M(0xb9c0c2,.8,.35,{roughnessMap:brushT(2,2)}),0,CH/2,-CD-.03,.004,false);
for(const[g,s]of[[cabL,-1],[cabR,1]]){box(g,.06,CH,CD,M(0xb9c0c2,.8,.35,{roughnessMap:brushT(2,2)}),s*(CW+.03),CH/2,-CD/2,.004,false);box(g,.025,.82,CD-.08,wood(2,1),s*(CW-.012),.5,-CD/2,.008,false);box(g,.03,.02,CD-.06,brass,s*(CW-.014),.925,-CD/2,.004,false);
  const r=cyl(g,.018,.018,CD-.35,brass,s*(CW-.075),1.02,-CD/2);r.rotation.x=PI/2;for(const z of[-.4,-1.15]){const q=cyl(g,.01,.01,.07,brass,s*(CW-.04),1.02,z);q.rotation.z=PI/2}}
/* button panel on right wall */
{const p=box(cabR,.02,.62,.2,brass,CW-.012,1.42,-.3,.006,false);for(let i=0;i<8;i++){const b=cyl(cabR,.024,.024,.014,i==5?lampM:white,CW-.026,1.22+(i>>1)*.085,-.255-(i%2)*.09);b.rotation.z=PI/2}box(cabR,.012,.09,.14,dark,CW-.024,1.63,-.3,.004)}
box(cabTop,CW*2,.05,CD,white,0,CH+.02,-CD/2,.004,false);for(const x of[-.35,.35])box(cabTop,.34,.02,CD-.35,lampM,x,CH-.01,-CD/2,.008,false);
/* facade: opening |x|<.5, y<2.12 */
const tealW=M(0x23757a,.7);const fac=(p,x0,x1,y0,y1)=>box(p,x1-x0,y1-y0,.3,tealW,(x0+x1)/2,(y0+y1)/2,.15,.004,true);
fac(lift,-3.6,-.5,0,3.1);fac(facR,.5,3.6,0,3.1);fac(lobTop,-.5,.5,2.12,3.1);
for(const s of[-1,1])box(s<0?lift:facR,.09,2.2,.05,brass,s*.545,1.1,.31,.01);box(lobTop,1.18,.09,.05,brass,0,2.165,.31,.01);
for(const s of[-1,1]){const g=s<0?lift:facR;for(let i=0;i<5;i++)box(g,.42,.95,.03,wood(1,1),s*(.95+i*.52),.55,.305,.012);box(g,3,.03,.045,brass,s*2.1,1.07,.31,.008)}
box(facR,.12,.2,.02,steel(),.8,1.2,.31,.008);const callB=cyl(facR,.03,.03,.02,M(0xffffff,.4,0,{emissive:0xffa030,emissiveIntensity:2}),.8,1.2,.325);callB.rotation.x=PI/2;
/* floor indicator */
const indC=document.createElement('canvas');indC.width=256;indC.height=128;const indT=new T.CanvasTexture(indC);indT.colorSpace=T.SRGBColorSpace;let indV='';
const ind=box(lobTop,.42,.2,.03,dark,0,2.42,.315,.02);add(lobTop,new T.Mesh(new T.PlaneGeometry(.36,.16),new T.MeshBasicMaterial({map:indT,toneMapped:false})),0,2.42,.333);
const setInd=v=>{if(v===indV)return;indV=v;const g=indC.getContext('2d');g.fillStyle='#120a04';g.fillRect(0,0,256,128);g.fillStyle='#ff9a2a';g.font='800 104px Mukta';g.textAlign='center';g.textBaseline='middle';g.fillText(v,128,72);indT.needsUpdate=true};
/* doors */
const doorM=steel(1,2);const doors=[-1,1].map(s=>{const g=grp(lift);box(g,.5,2.12,.045,doorM,0,1.06,.13,.006);box(g,.012,2.1,.05,dark,-s*.244,1.06,.13,.002);return g});
const setDoor=o=>doors.forEach((g,i)=>{g.position.x=(i?1:-1)*(.25+.5*o);g.visible=o<.995});
/* lobby */
box(lift,7.2,.1,6.2,M(0xffffff,.32,0,{map:floorT(6,5)}),0,-.05,3.1,.004);box(lift,1.0,.012,.32,brass,0,.002,.13,.004);
const wallM=M(0xeadfca,.9);box(lift,.1,3.1,6.2,wallM,-3.6,1.55,3.1,.004,false);box(lobR,.1,3.1,6.2,wallM,3.6,1.55,3.1,.004,false);
const farW=grp(lift);box(farW,7.2,3.1,.1,wallM,0,1.55,6.2,.004,false);
const skyT=tex(512,512,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#8fc4dc');a.addColorStop(.7,'#fbe7c3');g.fillStyle=a;g.fillRect(0,0,w,h);const r=rng(8);for(let i=0;i<14;i++){g.fillStyle=`rgba(90,120,135,${.35+r()*.3})`;const x=i*38,hh=90+r()*190;g.fillRect(x,h-hh,34,hh)}});
for(const x of[-2,0,2]){add(farW,new T.Mesh(new T.PlaneGeometry(1.6,2.3),new T.MeshBasicMaterial({map:skyT,toneMapped:false,color:0xd8d8d8})),x,1.5,6.14).rotation.y=PI;for(const d of[-.82,0,.82])box(farW,.05,2.4,.06,dark,x+d,1.5,6.12,.008,false);for(const y of[.32,2.68])box(farW,1.7,.05,.06,dark,x,y,6.12,.008,false)}
box(lobTop,7.2,.1,6.2,white,0,3.15,3.1,.004,false);for(const x of[-1.8,0,1.8])box(lobTop,.3,.02,4.6,lampM,x,3.09,3.2,.008,false);
const rug=box(lift,1.5,.014,2.2,M(0xa8443a,.95),0,.007,1.75,.006);box(lift,1.3,.016,2.0,M(0xe2c38d,.95),0,.008,1.75,.006);
function plant(p,x,z,s=1){const g=grp(p,x,0,z);g.scale.setScalar(s);const pr=[[0,0],[.13,0],[.17,.3],[.185,.32],[.16,.32],[.15,.28],[0,.28]].map(a=>new T.Vector2(...a));add(g,mesh(new T.LatheGeometry(pr,36),M(0xd8cdbb,.7)));const r=rng(x*100|0),lm=[M(0x3f8a4a,.6,0,{side:2}),M(0x2f6f3e,.6,0,{side:2})];
  const lf=new T.Shape();lf.moveTo(0,0);lf.bezierCurveTo(.09,.12,.09,.32,0,.5);lf.bezierCurveTo(-.09,.32,-.09,.12,0,0);const lg=new T.ShapeGeometry(lf,12);const ps=lg.attributes.position;for(let i=0;i<ps.count;i++){const y=ps.getY(i);ps.setZ(i,y*y*.7-Math.abs(ps.getX(i))*.4)}lg.computeVertexNormals();
  for(let i=0;i<20;i++){const l=mesh(lg,lm[i%2]);l.rotation.order='YXZ';l.rotation.set(.15+r()*.75,i*2.4,0);l.scale.setScalar(.8+r()*.8);add(g,l,0,.27,0)}return g}
plant(lift,-1.15,.7,1.15);plant(facR,1.55,.7,1);plant(lift,-3,5.4,1.5);
/* wall clock */
const clockG=grp(facR,1.35,1.95,.31);{const f=cyl(clockG,.24,.24,.04,brass,0,0,.02,48);f.rotation.x=PI/2;const q=cyl(clockG,.21,.21,.045,M(0xfffaf0,.6),0,0,.021,48);q.rotation.x=PI/2;for(let i=0;i<12;i++){const a=i*PI/6,b=box(clockG,i%3?.01:.018,i%3?.026:.042,.008,dark,Math.sin(a)*.175,Math.cos(a)*.175,.046,.003);b.rotation.z=-a}}
const hand=(l,w,m,z)=>{const g=grp(clockG,0,0,z);box(g,w,l,.008,m,0,l/2-.02,0,.004);return g};const hH=hand(.12,.018,dark,.052),hM=hand(.175,.012,dark,.06);cyl(clockG,.014,.014,.03,brass,0,0,.055).rotation.x=PI/2;
/* mirror */
const MW=1.12,MH=1.7,MY=1.25;const mir=grp(lift,0,MY,-CD+.02);
const refl=new Reflector(new T.PlaneGeometry(MW,MH),{textureWidth:1080,textureHeight:1400,clipBias:.001,multisample:4,color:0xf4faf8,shader:{name:'M',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;void main(){vUv=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 color;uniform sampler2D tDiffuse;varying vec4 vUv;void main(){gl_FragColor=vec4(texture2DProj(tDiffuse,vUv).rgb*color,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}});add(mir,refl,0,0,.012);
const fr=grp(mir);for(const s of[-1,1]){box(fr,.035,MH+.07,.035,brass,s*(MW/2+.0175),0,.008,.01);box(fr,MW,.035,.035,brass,0,s*(MH/2+.0175),.008,.01)}
const mback=add(mir,mesh(new T.PlaneGeometry(MW,MH),dark),0,0,-.012);mback.rotation.y=PI;
const shineT=tex(256,64,(g,w,h)=>{const a=g.createLinearGradient(0,0,w,0);a.addColorStop(0,'rgba(255,255,255,0)');a.addColorStop(.5,'rgba(255,255,255,.85)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,w,h)});
const shine=add(mir,new T.Mesh(new T.PlaneGeometry(.34,MH),new T.MeshBasicMaterial({map:shineT,transparent:true,depthWrite:false,toneMapped:false})),0,0,.02);
/* lights */
const hemi=new T.HemisphereLight(0xfff6e6,0x8a7a66,.75);L.add(hemi);
const key=new T.DirectionalLight(0xffe2b8,2.1);key.position.set(2.6,5.2,6);key.target.position.set(0,.6,.6);L.add(key,key.target);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:16});key.shadow.radius=6;key.shadow.bias=-.0004;key.shadow.normalBias=.02;
const rim=new T.DirectionalLight(0xbfe6ff,.7);rim.position.set(-4,3,-2);L.add(rim);
const cabS=new T.SpotLight(0xfff0dc,14,6,1.05,.7,1.6);cabS.position.set(.1,2.36,-.62);cabS.target.position.set(0,0,-.85);L.add(cabS,cabS.target);cabS.castShadow=true;cabS.shadow.mapSize.set(1024,1024);cabS.shadow.radius=8;cabS.shadow.bias=-.0006;cabS.shadow.normalBias=.02;cabS.shadow.camera.near=.2;
const cabF=new T.PointLight(0xffe9cf,1.1,3.5,1.5);cabF.position.set(0,2.0,-.3);L.add(cabF);
const spot=new T.SpotLight(0xffe6bf,0,9,.42,.6,1.2);spot.position.set(1.2,3,3.6);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.bias=-.0006;spot.shadow.normalBias=.02;L.add(spot,spot.target);
/* people in lift scene */
const ravi=person(L,P1),mina=person(L,P2),kaka=person(L,P3),asha=person(L,P4);
/* wheelchair (faces +z) */
const wc=grp(L);const wheels=[],cast=[];{const fm=M(0x2d6fb0,.35,.6),cu=M(0x26282c,.8);
 for(const s of[-1,1]){const w=grp(wc,s*.27,.29,-.05);const a=grp(w);add(a,mesh(new T.TorusGeometry(.265,.022,14,56),rubber)).rotation.y=PI/2;add(a,mesh(new T.TorusGeometry(.243,.009,10,56),steel()),0,0,0).rotation.y=PI/2;add(a,mesh(new T.TorusGeometry(.225,.008,10,56),steel()),s*.04,0,0).rotation.y=PI/2;
  for(let i=0;i<14;i++){const p=cyl(a,.003,.003,.48,steel(),0,0,0,6);p.rotation.x=i*PI/14}const h=cyl(a,.03,.03,.07,fm,0,0,0);h.rotation.z=PI/2;wheels.push(a);
  tube(wc,[[s*.22,.98,-.29],[s*.22,.9,-.24],[s*.22,.5,-.2],[s*.22,.29,-.12]],.013,fm);const gr=cyl(wc,.018,.018,.1,rubber,s*.22,.975,-.33);gr.rotation.x=PI/2;
  tube(wc,[[s*.22,.46,-.2],[s*.22,.46,.18],[s*.2,.38,.27],[s*.17,.14,.36]],.013,fm);tube(wc,[[s*.22,.29,-.1],[s*.22,.2,.12],[s*.22,.2,.26]],.012,fm);
  box(wc,.045,.03,.24,cu,s*.235,.68,-.05,.012);tube(wc,[[s*.235,.67,.05],[s*.235,.6,.08],[s*.23,.46,.08]],.01,fm);
  const c=grp(wc,s*.22,.075,.26);const ca=grp(c);const cw=cyl(ca,.07,.07,.035,rubber,0,0,0);cw.rotation.z=PI/2;const cb=cyl(ca,.04,.04,.038,steel(),0,0,0);cb.rotation.z=PI/2;box(c,.05,.05,.03,fm,0,.1,0,.01);cast.push(ca);
  box(wc,.13,.014,.15,dark,s*.085,.105,.39,.005)}
 box(wc,.42,.05,.42,cu,0,.475,-.01,.02);box(wc,.42,.38,.035,cu,0,.72,-.235,.015)}
const wcPut=(x,z,ry,roll)=>{wc.visible=true;wc.position.set(x,0,z);wc.rotation.y=ry;wheels.forEach(w=>w.rotation.x=roll/.265);cast.forEach(w=>w.rotation.x=roll/.07);const s=Math.sin(ry),c=Math.cos(ry);asha.at(x-.09*s,z-.09*c,ry,-.245)};
const sit=(t,push=0,q={})=>({sit:1,leg:[[-1.5,1.32,.15],[-1.5,1.32,.15]],L:[-.35-.55*push,-.24,-.75+.35*push],R:[-.35-.55*push,.24,-.75+.35*push],br:bob(t),...q});
/* suitcase left in the lobby */
const bagG=grp(L);{const m=M(0xd9542f,.45);box(bagG,.38,.5,.2,m,0,.31,0,.045);for(const x of[-.1,0,.1])box(bagG,.018,.44,.215,M(0xb94322,.5),x,.31,0,.008);for(const x of[-.14,.14])for(const z of[-.06,.06])sph(bagG,.03,rubber,x,.03,z);tube(bagG,[[-.08,.55,-.05],[-.08,.78,-.05],[.08,.78,-.05],[.08,.55,-.05]],.01,steel())}
/* turning circle */
const ringM=new T.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.95,toneMapped:false,depthTest:false}),ring=grp(L,0,.02,-CD/2);add(ring,new T.Mesh(new T.TorusGeometry(.86,.018,10,90),ringM)).rotation.x=PI/2;
const diskM=new T.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.2,depthWrite:false});add(ring,new T.Mesh(new T.CircleGeometry(.86,64),diskM)).rotation.x=-PI/2;
const hit=[-1,1].map(s=>{const g=add(L,new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xff4030,transparent:true,depthTest:false,toneMapped:false})),s*CW,.3,-CD/2);return g});
box(lift,5,.06,CD+.05,M(0x9fb0ad,.9),.76+2.5,-.035,-CD/2,.004,false);
/* sight line */
const dotM=new T.MeshBasicMaterial({color:0x23e07a,toneMapped:false,depthTest:false,transparent:true}),dots=[...Array(34)].map(()=>{const d=new T.Mesh(new T.SphereGeometry(.03,14,12),dotM);d.renderOrder=9;L.add(d);return d});
const sight=(e,b,u,t)=>{const mz=-CD+.03,d1=e.z-mz,d2=b.z-mz,k=d1/(d1+d2),m=new T.Vector3(lp(e.x,b.x,k),lp(e.y,b.y,k),mz),l1=e.distanceTo(m),l2=b.distanceTo(m),tot=l1+l2;dots.forEach((d,i)=>{const s=((i+(t*3)%1)/dots.length)*tot;d.visible=s<u*tot&&s>.12;if(s<l1)d.position.lerpVectors(e,m,s/l1);else d.position.lerpVectors(m,b,(s-l1)/l2)})};
function liftReset(){for(const g of[cabL,cabR,cabTop,facR,lobR,lobTop,farW,mir,refl,mback])g.visible=true;for(const g of[ravi,mina,kaka,asha,wc,bagG,ring,shine,...hit,...dots])g.visible=false;
 mir.position.set(0,MY,-CD+.02);mir.rotation.set(0,0,0);mir.scale.set(1,1,1);bagG.position.set(.6,0,1.55);bagG.rotation.y=.3;setDoor(1);setInd('5');hH.rotation.z=-5.2;hM.rotation.z=-1.2;hemi.intensity=.75;key.intensity=2.1;rim.intensity=.7;cabS.intensity=14;cabF.intensity=1.1;spot.intensity=0;L.environmentIntensity=.45;L.background.set(0xd9d2c4);L.fog.color.set(0xd9d2c4);lampM.emissiveIntensity=2.2;[ravi,mina,kaka,asha].forEach(p=>p.pose())}
/* ---------- city ---------- */
const C=mkScene(0xf6b98a,30,120,.35);{C.add(new T.HemisphereLight(0xffd9b8,0x4a5570,1.1));const k=new T.DirectionalLight(0xffc588,3.2);k.position.set(-44,40,32);k.castShadow=true;k.shadow.mapSize.set(4096,4096);Object.assign(k.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:140});k.shadow.bias=-.0006;k.shadow.normalBias=.05;C.add(k);const r=new T.DirectionalLight(0x8fb8ff,1);r.position.set(20,12,-20);C.add(r)}
const winT=(seed,wall,on)=>{const f=e=>tex(256,512,(g,w,h)=>{const r=rng(seed);g.fillStyle=e?'#000':wall;g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<4;x++){const lit=r()<on;g.fillStyle=e?(lit?'#ffcf7a':'#000'):(lit?'#ffe2a6':'#35506a');g.fillRect(x*64+12,y*64+12,40,42);if(!e){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x*64+12,y*64+12,40,8);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x*64+30,y*64+12,3,42)}}});return M(0xffffff,.55,.1,{map:f(0),emissiveMap:f(1),emissive:0xffffff,emissiveIntensity:.9})};
const bm=[winT(1,'#d98f6a',.35),winT(2,'#e8d3b4',.3),winT(3,'#6d93a3',.4),winT(4,'#b9665a',.3)],roofM=M(0x6a6460,.9),towers=[];
{const r=rng(21);const mk=(x,z,w,d,h,m,t0)=>{const g=grp(C,x,0,z),bg=new T.BoxGeometry(w,h,d),uv=bg.attributes.uv,n=bg.attributes.normal;for(let i=0;i<uv.count;i++){const s=Math.abs(n.getX(i))>.5?d:w;if(Math.abs(n.getY(i))>.5)uv.setXY(i,.01,.01);else uv.setXY(i,uv.getX(i)*Math.max(1,Math.round(s/2.4)),uv.getY(i)*Math.max(1,Math.round(h/4.8)))}
  add(g,mesh(bg,m),0,h/2,0);box(g,w+.25,.3,d+.25,roofM,0,h+.1,0,.05);box(g,w*.4,.7,d*.4,roofM,w*.1,h+.5,0,.05);if(h>17)cyl(g,.04,.07,3,dark,0,h+2,0,8);towers.push({g,h,t0})};
 mk(0,-6,5,5,24,bm[2],.15);for(let i=0;i<9;i++)for(let j=0;j<7;j++){const x=(i-4)*6.4+(i<4?-1.2:i>4?1.2:0),z=-j*7-6;if(i==4&&j==0)continue;mk(x+r()*.8,z,4+r()*1,4+r(),6+r()*13+(j>2?6:0),bm[r()*4|0],.1+Math.abs(i-4)*.08+j*.07+r()*.2)}
 for(const s of[-1,1])for(let i=0;i<4;i++)mk(s*(9+i*6.2),8,4.4,4,4+r()*4,bm[r()*4|0],.3+i*.1)}
const roadT=tex(256,512,(g,w,h)=>{g.fillStyle='#4a4b50';g.fillRect(0,0,w,h);const r=rng(4);for(let i=0;i<3000;i++){g.fillStyle=`rgba(${r()>.5?255:0},${r()>.5?255:0},200,.05)`;g.fillRect(r()*w,r()*h,2,2)}g.fillStyle='#f3e9d2';g.fillRect(w/2-5,40,10,240)});
{const g0=add(C,mesh(new T.PlaneGeometry(300,300),M(0xa89a86,.95),false));g0.rotation.x=-PI/2;const a=add(C,mesh(new T.PlaneGeometry(6,200),M(0xffffff,.85,0,{map:(roadT.repeat.set(1,30),roadT)}),false),0,.02,1.2);a.rotation.set(-PI/2,0,PI/2)}
{const r=rng(31),tk=M(0x7a4d2e,.9),lv=[M(0x5b8f4e,.85),M(0x79a653,.85),M(0xd98a3a,.85)];const pv=box(C,200,.12,2.2,M(0xe3d5bd,.9),0,0,-2.9,.02),p2=box(C,200,.12,2.2,M(0xe3d5bd,.9),0,0,5.3,.02);for(let i=0;i<44;i++){const f=i%2,x=(i-22)*1.75+r(),z=f?5.4+(i%4>2?3+r()*3:0):-2.6;if(Math.abs(x)<3&&f)continue;const g=grp(C,x,0,z);g.scale.setScalar(.8+r()*.5);cyl(g,.07,.1,1,tk,0,.5,0,10);const m=lv[r()*3|0];sph(g,.62,m,0,1.45,0);sph(g,.45,m,.32,1.2,.1);sph(g,.42,m,-.3,1.25,-.1)}}
const cars=[...Array(8)].map((_,i)=>{const g=grp(C),m=M([0xd8452e,0xf2b632,0xf4efe6,0x2f7f86][i%4],.3,.3);box(g,2,.5,.95,m,0,.5,0,.16);box(g,1.1,.42,.85,M(0x27323c,.15,.4),-.08,.9,0,.14);box(g,.9,.06,.8,m,-.08,1.1,0,.03);for(const x of[-.62,.62])for(const z of[-.45,.45]){const w=cyl(g,.21,.21,.14,rubber,x,.22,z);w.rotation.x=PI/2}box(g,.04,.12,.7,lampM,1,.52,0,.02);return g});
const cityT=t=>{towers.forEach(b=>{const u=back(R(t,b.t0,b.t0+1.1));b.g.position.y=-(b.h+4)*(1-u)});cars.forEach((c,i)=>{const d=i%2?1:-1;c.position.set(((i*7.3+d*t*6+100)%50+50)%50-25,0,1.2+d*1.4);c.rotation.y=d>0?0:PI})};
/* ---------- shaft ---------- */
const S=mkScene(0xbfd6d6,16,50,.45);{S.add(new T.HemisphereLight(0xffffff,0x9a8a78,1));const k=new T.DirectionalLight(0xffe6c4,2.6);k.position.set(5,14,12);k.target.position.set(0,6,0);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-9,right:9,top:12,bottom:-9,near:1,far:40});k.shadow.radius=5;k.shadow.bias=-.0005;k.shadow.normalBias=.03;S.add(k,k.target)}
const FH=2.7,NF=6;const wc2=[0xe9b872,0x7fb7ae,0xe58f6f,0xf0ddb4,0x8fb3cf,0xd9a08a];
for(let f=0;f<NF;f++){const y=f*FH;for(const s of[-1,1]){box(S,3,.16,2.4,white,s*2.55,y-.08,0,.02);box(S,3,FH-.16,.12,M(wc2[(f+(s>0?3:0))%6],.85),s*2.55,y+(FH-.16)/2,-1.15,.01);box(S,.12,FH,2.4,white,s*4.05,y+FH/2-.08,0,.02);box(S,.05,.5,.3,lampM,s*2.55,y+FH-.32,0,.02).rotation.z=PI/2;
   if((f+(s>0?1:0))%2)plant(S,s*3.4,-.4,1).position.y=y;else{box(S,1,.07,.5,wood(),s*3.1,y+.72,-.5,.02);for(const a of[-.42,.42])box(S,.05,.7,.4,dark,s*3.1+a,y+.35,-.5,.01)}
   const p=box(S,.7,.5,.03,M(wc2[(f+2)%6],.7),s*3,y+1.65,-1.07,.01);box(S,.78,.58,.02,wood(),s*3,y+1.65,-1.085,.01)}
 box(S,2.1,FH,.1,M(0x8f979b,.9),0,y+FH/2-.08,-1.2,.004);for(const s of[-1,1])box(S,.06,FH,.08,steel(),s*.98,y+FH/2,-.7,.004)}
const TOP=NF*FH;box(S,8.3,.2,2.6,white,0,TOP-.02,0,.03);box(S,8.3,.3,2.6,white,0,-.25,0,.03);{const g0=add(S,mesh(new T.PlaneGeometry(80,80),M(0x9fbf9a,.95),false),0,-.4,0);g0.rotation.x=-PI/2}
const mot=grp(S,0,TOP+.08,0);box(mot,2.5,.12,1.6,dark,0,.06,0,.03);for(const z of[-.45,.45])box(mot,.3,.9,.14,M(0x3d7f86,.5,.3),0,.55,z,.04);const wh=grp(mot,0,1.0,0);{const a=cyl(wh,.62,.62,.34,M(0xd9542f,.4,.4),0,0,0,48);a.rotation.x=PI/2;for(const z of[-.18,.18])add(wh,mesh(new T.TorusGeometry(.62,.05,12,48),steel()),0,0,z);for(let i=0;i<5;i++){const q=box(wh,.13,.5,.38,brass,Math.sin(i*PI*.4)*.32,Math.cos(i*PI*.4)*.32,0,.03);q.rotation.z=-i*PI*.4}}
box(mot,.8,.5,.6,M(0x3d7f86,.45,.4),-1.0,.38,-.1,.09);
const car=grp(S);box(car,1.6,.08,1.5,steel(),0,.04,0,.02);box(car,1.6,2.15,.05,wood(2,1),0,1.1,-.72,.01);for(const s of[-1,1])box(car,.05,2.15,1.5,steel(),s*.78,1.1,0,.01);box(car,1.7,.12,1.55,brass,0,2.22,0,.03);box(car,1,.03,.8,lampM,0,2.15,0,.01);
const carL=new T.PointLight(0xffe2b0,3,4,1.4);carL.position.set(0,1.8,.3);car.add(carL);
const cb1=cyl(S,.02,.02,1,dark,-.05,0,0,8),cb2=cyl(S,.02,.02,1,dark,.05,0,0,8),cwt=box(S,.5,1.3,.2,M(0x6a4a3a,.7),.55,0,-1.0,.03),cb3=cyl(S,.02,.02,1,dark,.55,0,-1.0,8);
const sRavi=person(S,P1),sPeople=[person(S,P2),person(S,P3),person(S,P4)];
const coin=new T.CylinderGeometry(.26,.26,.075,40),coinT=tex(256,256,(g,w)=>{g.fillStyle='#f0b52e';g.fillRect(0,0,w,w);g.strokeStyle='#a86f12';g.lineWidth=12;g.beginPath();g.arc(w/2,w/2,104,0,7);g.stroke();g.fillStyle='#8a5608';g.font='800 150px Mukta';g.textAlign='center';g.textBaseline='middle';g.fillText('₹',w/2,w/2+12)}),coinF=M(0xffffff,.35,.45,{map:coinT}),coins=[];
{const r=rng(6);[[-1.0,.95,9],[-.42,1.2,14],[.2,1.05,19],[.8,1.25,12],[1.35,.95,16]].forEach(([x,z,n],c)=>{for(let i=0;i<n;i++){const m=mesh(coin,[gold,coinF,coinF]);S.add(m);coins.push({m,x:x+(r()-.5)*.05,z:z+(r()-.5)*.05,y:TOP+.12+i*.077,t0:.15+c*.12+i*.085,r:PI/2+(r()-.5)*.6})}});
 const big=mesh(new T.CylinderGeometry(.55,.55,.12,64),[gold,coinF,coinF]);S.add(big);coins.big=big}
box(S,3.6,.1,1.2,white,.15,TOP+.04,1.35,.02);
const shaftT=(t,y)=>{car.position.set(0,y,0);const top=TOP+1.0,l=top-(y+2.25);for(const c of[cb1,cb2]){c.scale.y=l;c.position.y=y+2.25+l/2}const cy=TOP-1.2-y*.9;cwt.position.y=cy;cb3.scale.y=TOP+.5-cy;cb3.position.y=(TOP+.5+cy)/2;wh.rotation.z=y*2;
 sRavi.at(0,.1,0,y+.08);sRavi.pose({head:[-.15,.25*Math.sin(t*1.5),0],sad:1,L:[-.9,.15,-1.7],R:[0,.09,-.18],br:bob(t)});sPeople.forEach((p,i)=>{p.at([-1.75,1.7,-1.8][i],.35,[1.2,-1.2,1.2][i],[2,3,4][i]*FH);p.pose({sad:1,head:[0,.2*Math.sin(t*2+i),0],br:bob(t,i),L:[-.3,-.12,-.9],leg:[[0,0],[-.12*Math.max(0,Math.sin(t*9+i)),0]]})})};
/* ---------- shots ---------- */
const ev=new T.Vector3(),bv=new T.Vector3();
const wave=t=>[-2.55,.35,-.35,.45*Math.sin(t*9)];
const walk=(a,k=1)=>({leg:[[-.45*Math.sin(a)*k,Math.max(0,.7*Math.cos(a))*k],[.45*Math.sin(a)*k,Math.max(0,-.7*Math.cos(a))*k]],L:[.4*Math.sin(a)*k,-.09,-.3],R:[-.4*Math.sin(a)*k,.09,-.3]});
const shots=[
/*1a*/[0,1.75,L,t=>{setDoor(ez(R(t,.15,1.15)));ravi.at(-.27,1.0,PI);ravi.pose({br:bob(t),R:[0,.09,-.18]});view(lp(30,34,ez(t/1.75)),mix([.62,1.5,4.3],[.42,1.45,2.7],ez(t/1.75)),[-.02,1.2,-1])}],
/*1b*/[1.75,3.2,L,t=>{setDoor(1);ravi.at(-.18,-.62,PI);const u=back(R(t,.1,.5));ravi.pose({brow:.022*u,o:t>.12,head:[0,.0,.10*u],br:bob(t),L:[-.4*u,-.3,-1.5*u],R:[-.4*u,.3,-1.5*u]});view(lp(34,40,ez(t/1.5)),[.42,1.52,.35],[-.03,1.3,-1.6])}],
/*2a*/[3.2,5.3,L,t=>{ravi.at(-.08,-.66,PI);const s=Math.sin(t*8);ravi.pose({R:[-2.05+.12*s,-.12,-1.95-.18*s],L:[-.1,-.1,-.3],head:[.06,.18*Math.sin(t*2),.09],br:bob(t)});view(lp(36,46,ez(t/2.1)),mix([.5,1.62,.2],[.4,1.56,.12],ez(t/2.1)),[-.02,1.36,-1.6])}],
/*2b*/[5.3,7,L,t=>{ravi.at(0,-.35,PI);mir.visible=false;ravi.pose({fin:1,head:[0,.42*Math.sin(t*9)*(1-R(t,1.1,1.5)),0],brow:.012,br:bob(t),R:[-1.35,-.02,-1.8,.16*Math.sin(t*14)*(1-R(t,1.1,1.5))]});cabS.position.z=-.9;view(lp(44,52,eo(t/1.7)),[.12,1.52,-1.52],[0,1.50,-.35]);cam.fov=lp(56,50,eo(t/1.7));cam.updateProjectionMatrix()}],
/*3a*/[7,9.3,C,t=>{cityT(t);view(28,mix([-5,2.2,24],[7,15,31],ez(t/2.6)),mix([0,8,-6],[0,9.5,-8],ez(t/2.6)))}],
/*3b*/[9.3,11.5,C,t=>{cityT(t+2.3);view(20,mix([1.6,1.0,8.5],[-1.4,1.3,6.6],ez(t/2.4)),[0,11.5,-6])}],
/*4a*/[11.5,13.6,L,t=>{setDoor(0);setInd(t<1.1?'9':'8');const tap=k=>[[0,0],[-.05,.0,-.32*Math.max(0,Math.sin(t*13+k))]];
  mina.at(-.62,1.0,PI*.86);mina.pose({sad:1,head:[-.1,.35,0],L:[-.55,.25,-1.6],R:[-.55,-.25,-1.6],leg:tap(0),br:bob(t)});ravi.at(.05,1.35,PI*.72);ravi.pose({sad:1,head:[-.18,.5+.1*Math.sin(t*2),.05],R:[-.95,.1,-1.5+.15*Math.sin(t*13)],leg:tap(2),br:bob(t,1)});kaka.at(.72,1.0,PI*1.22);kaka.pose({sad:1,head:[-.2,-.3,0],L:[-.1,-.35,-1.9],leg:tap(4),br:bob(t,2)});
  view(33,mix([-1.5,1.35,-0+4.0],[-.7,1.42,4.0],ez(t/2.2)),mix([-.1,1.32,.6],[.08,1.32,.6],ez(t/2.2)))}],
/*4b*/[13.6,15.5,L,t=>{setDoor(0);const a=ez(t/1.9)*PI*2*2.5;hM.rotation.z=-1.2-a;hH.rotation.z=-5.2-a/12;view(lp(46,56,ez(t/1.9)),[1.02,1.8,2.15],[1.34,2.02,.3])}],
/*5a*/[15.5,18,S,t=>{coins.forEach(c=>c.m.visible=false);coins.big.visible=false;shaftT(t,4.3+t*.42);view(34,mix([3.6,5.2,11.5],[2.2,7.2,11],ez(t/2.6)),mix([0,5.6,0],[0,6.7,0],ez(t/2.6)))}],
/*5b*/[18,20,S,t=>{shaftT(t,8.2+t*.2);coins.forEach(c=>{const u=R(t*1.25,c.t0,c.t0+.22);c.m.visible=u>0;c.m.position.set(c.x,c.y+(1-u*u)*1.6,c.z);c.m.rotation.y=c.r});coins.big.visible=false;view(36,mix([1.6,TOP+1.9,6.2],[.6,TOP+1.7,5.2],ez(t/2.1)),mix([.1,TOP+.85,.8],[.12,TOP+.95,.8],ez(t/2.1)))}],
/*6a*/[20,22.1,L,t=>{const u=ez(R(t,.1,1.7));mir.position.set(lp(-.35,0,u),lp(1.5,MY,u),lp(1.5,-CD+.02,u));mir.rotation.set(0,lp(-.9,0,u),lp(.12,0,u));mir.scale.setScalar(lp(.82,1,u));view(31,mix([.35,1.42,3.9],[.12,1.4,2.5],ez(t/2.1)),[0,1.25,-1.2])}],
/*6b*/[22.1,24.5,L,t=>{const u=R(t,.15,1.1);shine.visible=u>0&&u<1;shine.position.x=lp(-MW/2+.17,MW/2-.17,ez(u));view(30,mix([-.5,1.55,.9],[.42,1.35,.75],ez(t/2.4)),[0,1.27,-1.55])}],
/*7a*/[24.5,26.9,L,t=>{const s=Math.sin(t*8);mina.at(-.42,-.5,PI);mina.pose({R:[-2.0+.1*s,-.12,-2.0],head:[0,.15,-.12],br:bob(t)});kaka.at(.0,-1.0,PI);kaka.pose({L:[-1.2,.1,-1.9+.1*s],head:[0,.1*Math.sin(t*2),0],br:bob(t,1)});ravi.at(.44,-.5,PI);ravi.pose({L:[-2.05+.1*s,.12,-1.95],head:[.05,-.15,.12],br:bob(t,2)});
  view(27,mix([-.25,1.85,1.55],[.25,1.8,1.3],ez(t/2.4)),[0,1.3,-1.5])}],
/*7b*/[26.9,29,L,t=>{setInd(String(1+Math.min(8,Math.floor(t*4.6))));setDoor(1);mina.at(-.33,-.22,PI);mina.pose({R:[-2.0,-.12,-2.0+.12*Math.sin(t*9)],head:[0,-.12,.14*Math.sin(t*3)],br:bob(t)});ravi.at(.33,-.22,PI);ravi.pose({head:[0,.15,-.14*Math.sin(t*3)],L:[-.9,-.1,-1.9],R:[-.9,.1,-1.9],br:bob(t,1)});kaka.at(0,-.5,PI);kaka.pose({brow:.015,head:[-.05,0,0],br:bob(t,2)});mir.visible=false;view(26,[0,1.55,-1.52],[0,1.42,-.3]);cam.fov=lp(68,60,ez(t/2.1));cam.updateProjectionMatrix()}],
/*8a*/[29,31.2,L,t=>{mir.visible=false;lobTop.visible=true;view(26,mix([.35,1.5,1.7],[.25,1.48,1.25],ez(t/2.4)),[0,1.2,-1.55])}],
/*8b*/[31.2,33.5,L,t=>{const u=ez(R(t,.0,.6));mir.scale.set(1,Math.max(.01,u),1);mir.position.y=MY+MH/2*(1-u);shine.visible=t>.6&&t<1.5;shine.position.x=lp(-MW/2+.17,MW/2-.17,ez(R(t,.6,1.5)));view(26,mix([.25,1.48,1.25],[-.2,1.42,1.1],ez(t/2.3)),[0,1.2,-1.55])}],
/*9a*/[33.5,36,L,t=>{dim(.16);const z=lp(3.6,2.75,ez(t/2.6));wcPut(0,z,PI,-(3.6-z)*1);asha.pose(sit(t,.5+.5*Math.sin(t*3)));spot.target.position.set(0,.3,z);spot.intensity=46;view(42,mix([1.55,.42,z+.75],[1.45,.75,z+.55],ez(t/2.5)),mix([.05,.36,z],[.0,.72,z],ez(t/2.5)))}],
/*9b*/[36,38.5,L,t=>{const k=ez(R(t,.2,1.5));dim(lp(.16,1,k));setDoor(ez(R(t,.3,1.2)));const z=lp(2.75,1.35,ez(R(t,.4,2.4)));wcPut(0,z,PI,3.6-z);asha.pose(sit(t,.5+.5*Math.sin(t*5)*R(t,.4,.7)));spot.target.position.set(0,.5,z);spot.intensity=lp(46,0,k);view(30,mix([1.0,1.5,5.0],[.75,1.55,4.1],ez(t/2.5)),mix([0,.85,2.4],[0,1.05,0],ez(t/2.5)))}],
/*10a*/[38.5,41.2,L,t=>{cabTop.visible=false;lobTop.visible=false;const w=.42*Math.sin(R(t,.5,2.7)*PI*3)*(t>.5?1:0);wcPut(0,-.80,PI+w,w*.3);asha.pose(sit(t,.5,{sad:1,head:[.1,w*.9,0]}));const u=back(R(t,.3,.8));ring.visible=u>.01;ring.scale.setScalar(Math.max(.01,u));const f=t>1?.5+.5*Math.sin((t-1)*11):0;hit.forEach(h=>{h.visible=t>1;h.scale.setScalar(.35+.3*f);h.material.opacity=.5+.5*f});mir.visible=true;view(30,mix([.0,5.0,.55],[.0,4.5,.25],ez(t/2.7)),[0,.2,-.72])}],
/*10b*/[41.2,43.5,L,t=>{wcPut(-.14,-.78,PI,0);asha.pose(sit(t,0,{brow:.015,head:[-.02,.12-.22*ez(R(t,.5,1.1)),0]}));bagG.visible=true;bagG.position.set(.42,0,1.35);view(lp(22,30,ez(t/2.3)),mix([.42,1.72,.02],[.36,1.68,-.06],ez(t/2.3)),mix([.02,1.12,-1.6],[.12,1.12,-1.6],ez(t/2.3)))}],
/*10c*/[43.5,46.5,L,t=>{cabR.visible=facR.visible=lobR.visible=false;bagG.visible=true;bagG.position.set(.62,0,1.6);const m=ez(R(t,.7,2.8)),z=lp(-.78,.72,m);wcPut(lp(0,-.42,ez(R(t,1.5,2.8))),z,PI-.18*Math.sin(R(t,1.5,2.9)*PI),-(z+.78));asha.pose(sit(t,.5+.5*Math.sin(t*5)*R(t,.6,.9)));ev.set(wc.position.x+.03,1.23,z-.12);bv.set(.62,.4,1.6);sight(ev,bv,R(t,.05,.6),t);view(27,mix([5.3,1.75,-.35],[4.8,1.65,.45],ez(t/3)),mix([0,1.12,.0],[0,1.1,.32],ez(t/3)))}],
/*11*/[46.5,51,L,t=>{const d=1-ez(R(t,2.9,3.9));setDoor(d);const k=back(R(t,.1,.5));wcPut(0,-.62,0,0);asha.pose({...sit(t),R:wave(t),brow:.012,head:[0,0,.06*Math.sin(t*3)]});asha.position.z=-.71;ravi.at(-.45,-1.12);ravi.pose({L:[-2.55,-.35,-.35,-.45*Math.sin(t*9)],br:bob(t),head:[0,.1,.05]});mina.at(.45,-1.12);mina.pose({head:[0,-.1,.08*Math.sin(t*3)],br:bob(t,2),R:[-.5,-.1,-1.6],L:[-.5,.1,-1.6]});kaka.at(0,-1.3);kaka.visible=true;kaka.pose({br:bob(t,1)});view(32,mix([.1,1.35,2.6],[0,1.4,4.4],ez(t/4)),[0,1.27,-.4])}],
];
/* voice timing: [start, end, speed] of every shot */
const TL=[[0, 1.25, 1.35], [1.25, 2.3, 1.3], [2.3, 4.05, 1.2], [4.05, 5.2, 1.15], [5.2, 7.4, 1.0], [7.4, 8.55, 1.4], [8.55, 11.1, 0.85], [11.1, 12.9, 1.05], [12.9, 14.6, 1.3], [14.6, 16.2, 1.25], [16.2, 18.9, 0.78], [18.9, 20.25, 1.4], [20.25, 22.0, 1.3], [22.0, 24.2, 0.95], [24.2, 25.5, 1.2], [25.5, 28.35, 0.8], [28.35, 29.5, 1.5], [29.5, 30.8, 1.7], [30.8, 34.0, 0.84], [34.0, 35.65, 1.35], [35.65, 38.9, 0.92], [38.9, 44.5, 0.8]];TL.forEach(([a,b,v],i)=>{shots[i][0]=a;shots[i][1]=b;shots[i][4]=v});
function dim(k){hemi.intensity=.75*k;key.intensity=2.1*k;rim.intensity=.7*lp(1.2,1,k);cabS.intensity=14*lp(.0,1,k);cabF.intensity=1.1*k;L.environmentIntensity=.45*k;const c=new T.Color(0x0e1518).lerp(new T.Color(0xd9d2c4),k);L.background.copy(c);L.fog.color.copy(c);lampM.emissiveIntensity=2.2*k}
/* ---------- text ---------- */
const texts=[[0,2.2,['लिफ्टमध्ये','*आरसा का?*']],[2.35,3.98,['केस नीट','*करायला?*']],[4.1,5.12,['*नाही!*'],1.5],[5.3,8.45,['असं सांगतात...','*इमारती उंच* झाल्या']],[8.65,11.1,['लोकांची','*एकच तक्रार*']],[11.2,12.8,['लिफ्ट','*खूप हळू आहे!*']],[13.0,14.5,['वेग','*वाढवायचा?*']],[14.7,16.1,['खर्च','*खूप मोठा!*']],[16.4,18.35,['एक','*साधी युक्ती*']],[18.5,20.15,['लिफ्टमध्ये','*आरसा लावला!*']],[20.4,21.95,['लोक बघत राहिले','*स्वतःलाच*']],[22.05,24.1,['वेळ कधी गेला?','*कळलंच नाही!*']],[24.4,25.42,['दुसरं कारण:','*छोटी जागा*']],[25.55,28.25,['आरशामुळे वाटते','*दुप्पट मोठी!*']],[28.6,30.7,['सर्वात महत्त्वाचं','*कारण वेगळंच*']],[31.0,33.95,['व्हीलचेअर वळवायला','*जागाच नाही*']],[34.2,35.6,['आरशात','*मागचं दिसतं*']],[35.75,38.8,['म्हणून सुरक्षित','*मागे येता येतं*']],[39.05,44.5,['तुम्ही आरशात','*काय बघता?*']]];
const out=document.getElementById('c'),g=out.getContext('2d',{alpha:false}),hold=document.createElement('canvas');hold.width=W;hold.height=H;const hg=hold.getContext('2d',{alpha:false});
const vg=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');let a=q.createLinearGradient(0,0,0,760);a.addColorStop(0,'rgba(8,16,20,.5)');a.addColorStop(.62,'rgba(8,16,20,.34)');a.addColorStop(1,'rgba(8,16,20,0)');q.fillStyle=a;q.fillRect(0,0,W,760);a=q.createRadialGradient(W/2,H/2,H*.36,W/2,H/2,H*.68);a.addColorStop(0,'rgba(0,0,0,0)');a.addColorStop(1,'rgba(6,10,14,.42)');q.fillStyle=a;q.fillRect(0,0,W,H);return c})();
function drawText(t){for(const[s,e,ls,k=1]of texts){if(t<s||t>=e)continue;g.textBaseline='alphabetic';g.textAlign='left';ls.forEach((l,i)=>{const hl=l.includes('*'),parts=l.split('*'),sz=(hl?128:92)*k,u=back(R(t,s+i*.12,s+i*.12+.3)),a=R(t,s+i*.12,s+i*.12+.15)*(e>=DUR?1:1-R(t,e-.12,e));if(a<=0)return;
  let fs=sz;g.font=`800 ${fs}px Mukta`;let w=g.measureText(parts.join('')).width;if(w>900){fs*=900/w;g.font=`800 ${fs}px Mukta`;w=900}
  const y=(ls.length>1?(i?492:350):450);g.save();g.globalAlpha=a;g.translate(W/2,y-fs*.3);g.scale(lp(.7,1,u),lp(.7,1,u));let x=-w/2;parts.forEach((p,j)=>{if(!p)return;g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=22;g.shadowOffsetY=6;g.lineJoin='round';g.lineWidth=fs*.1;g.strokeStyle='rgba(12,20,24,.9)';g.strokeText(p,x,fs*.3);g.shadowColor='transparent';g.fillStyle=j%2?'#ffc93c':'#fff';g.fillText(p,x,fs*.3);x+=g.measureText(p).width});g.restore()})}
 if(t>41.75){const u=back(R(t,41.75,42.1));g.save();g.translate(W/2,1508);g.scale(u,u);g.fillStyle='#ffc93c';g.beginPath();g.roundRect(-250,-62,500,124,62);g.fill();g.fillStyle='#16262b';g.font='800 66px Mukta';g.textAlign='center';g.fillText('कमेंट करा',0,24);g.restore()}}
/* ---------- render ---------- */
const cut=new Set([5.2,8.55,12.9,16.2,28.35,38.9]),FADE=.26;
function draw3(i,t){const[s,e,sc,f,v]=shots[i];if(sc===L){liftReset();cabS.position.z=-.62}f((t-s)*v);if(sc===L&&sc.fog)sc.updateMatrixWorld();gl.render(sc,cam)}
export function renderAt(t){t=cl(t,0,DUR-1e-4);let i=shots.findIndex(s=>t>=s[0]&&t<s[1]);const s=shots[i],u=(t-s[0])/FADE;
 if(i&&cut.has(s[0])&&u<1){draw3(i-1,t);hg.drawImage(gl.domElement,0,0);draw3(i,t);const k=ez(u);g.drawImage(gl.domElement,0,0);g.save();g.globalAlpha=1-k;const z=1+.12*k;g.translate(W/2,H/2);g.scale(z,z);g.drawImage(hold,-W/2,-H/2);g.restore()}
 else{draw3(i,t);g.drawImage(gl.domElement,0,0)}
 g.drawImage(vg,0,0);drawText(t)}
window.renderAt=renderAt;window.SHOTS=shots.map(s=>[s[0],s[1]]);
