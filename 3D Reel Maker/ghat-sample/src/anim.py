"""All 14 shots, moving. anim.py out pct spp step [shot[:t]] ...   physics: real units, slow motion only in shots 7, 8 and 10"""
import sys,os,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from board import *; from extras import *
step=int(A[3]); sel=[a.split(':') for a in A[4:]]; FPS=30; DT=1/60
DUR=dict(zip(['%02d'%i for i in range(1,15)],[3.5,3,5,5,4.5,4.5,4,5.5,5.5,3.5,5,3.5,5,5])); p=os.path.join(HERE,'durations.json')
LEN=json.load(open(p)) if os.path.exists(p) else dict(DUR); DUR.update(LEN)      # 01-05 were drawn before the voice: same motion, new length
bpy.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'; sc.render.use_motion_blur=True; sc.render.motion_blur_shutter=.5
peb=PEB(); ND=[o for o in bpy.data.objects if o.name.startswith('needle')][0]; HOLE=bpy.data.materials['HOLE'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
nz=lambda x,s=0:float(noise(x,s+.37)); ease=lambda x:float(sm(np.float64(x))); ez=lambda x,h=.06:(lambda u:4*u**3 if u<.5 else 1-(2-2*u)**3/2)(min(1,max(0,(x-h)/(1-2*h)))); lerp=lambda a,b,e:a+(b-a)*e
class Pool:
    """smoke or dust: every puff keeps its own slot, so its shape stays the same while it grows and drifts"""
    def __init__(s,m,n): s.o=[puff((0,0,-900),1,m,(0,0,0)) for _ in range(n)]; s.n=n; s.off()
    def off(s): [setattr(o,'hide_render',True) for o in s.o]
    def run(s,t,rate,life,f):
        s.off(); k1=int(math.floor(t*rate)); 
        for k in range(k1-int(rate*life),k1+1):
            a=t-k/rate
            if 0<=a<life:
                q=f(k,a,np.random.default_rng(k+5000))
                if q is None: continue
                pos,r,al=q; o=s.o[k%s.n]; o.hide_render=False; o.location=pos; o.scale=(r,)*3; o.color=(1,1,1,al*min(1,a/life*14)*(1-a/life)); d=co.location-Vector(pos); o.rotation_euler=(d.to_track_quat('Z','Y')@Euler((0,0,k*1.7+a*.25)).to_quaternion()).to_euler()
                if d.length<r*1.1: o.hide_render=True
coll('FX'); SMK=Pool(dustm('#dcd9d4',.62),150); DST=Pool(dustm('#d2bfa2',.85),150)
# thrown stones: fixed slots, true ballistic flight
NS=1100; _r=np.random.default_rng(3); SP=stones(np.zeros((NS,3)),_r.uniform(.022,.050,NS),peb,4,.8,round_=1); sb=np.empty(len(SP.data.vertices)*3,'f4'); SP.data.vertices.foreach_get('co',sb); sb=sb.reshape(-1,3); snv=len(sb)//NS; sph,slf,sw,ssd=_r.random(NS),_r.uniform(.55,1.0,NS),(_r.random(NS)<.72)*1,_r.choice([-1,1],NS)
def spray(tau,yf,vf,on=True,xt=5000,amount=1):
    SP.hide_render=not on
    if not on: return
    cy=np.floor((tau-sph*slf)/slf); te=cy*slf+sph*slf; a=tau-te; k=(cy*7.13+np.arange(NS)*3.31); h=lambda j:np.modf(np.abs(np.sin(k*12.9898+j*78.233))*43758.5453)[0]
    Y=np.array([yf(x) for x in te])+sw*WB; v=np.array([vf(x) for x in te]); live=(Y>.1)&(np.arange(NS)<NS*amount*np.clip(v/12,0,1))
    x0=xt+ssd*(1.02+(h(1)-.5)*.3); vx=ssd*(h(2)*2.4+.2); vy=v*(.05+.75*h(3)); vz=(1.6+4.4*h(4)**1.3)*np.clip(v/12,.25,1.2); z0=Y*.1-.02; x=x0+vx*a; y=Y+.15+vy*a; z=z0+vz*a-4.905*a*a; live&=z>y*.1-.05
    P=np.where(live[:,None],np.stack([x,y,z],1),np.array([5000,0,-60.])); SP.data.vertices.foreach_set('co',(sb+np.repeat(P,snv,0)).astype('f4').ravel()); SP.data.update()
SINF=.44; sink=lambda y:SINF*(1-np.exp(-np.maximum(y,0)/9))
tb={}
for nm,o,P in(('t',BD.top,BD.tP),('f',BD.face,BD.fP)): a=np.empty(len(o.data.vertices)*3,'f4'); o.data.vertices.foreach_get('co',a); tb[nm]=(o,a.reshape(-1,3),P,len(a)//3//len(P))
def ruts(y,xt):
    """wheels press a channel, push up small side banks and a bow of stones in front"""
    yf=y+WB
    for nm,(o,V,P,nv) in tb.items():
        d=np.abs(np.abs(P[:,0]-(xt-5000))-1.02); past=sm((yf+.25-P[:,1])/.5); g=past*sink(P[:,1])/SINF; dz=-.24*g*(1-sm((d-.17)/.14))+.09*g*sm((d-.2)/.12)*(1-sm((d-.42)/.25))
        for q in(yf,y): e=P[:,1]-q; dz+=.16*float(sink(q))/SINF*np.exp(-((e-.52)/.20)**2)*(1-sm((d-.2)/.2))
        if nm=='f': dz=np.maximum(dz,0)*np.clip(1+P[:,2]/.55,0,1)
        W=V.copy(); W[:,2]+=np.repeat(dz,nv); o.data.vertices.foreach_set('co',W.astype('f4').ravel()); o.data.update()
WH=[(k,o) for k,o in w.items() if k!='cab']
def spin(d,steer=0):
    for k,o in WH: o.rotation_euler=(-d/WR,0,steer if k[0]=='f' else 0)
def road(s,v,t,l=-1.75,rough=1):
    G.pose(T,s,l); k=curv(s+2); spin(s,-math.atan(WB*k)); B.rotation_euler=(.006*nz(t*5,1)*rough,min(.05,v*v*abs(k)/9.81*.10)*(1 if k>0 else -1)*-1+.005*nz(t*4,2)*rough,0); B.location=(0,0,.010*nz(t*8,3)*rough); bpy.context.view_layer.update()
def inbed(y,acc,t,x=5000,rough=1):
    zf=max(y+WB,0)*.1-float(sink(y+WB)); zr=max(y,0)*.1-float(sink(y)); T.location=(x,y,zr); T.rotation_euler=(math.atan2(zf-zr,WB),0,0); spin(y); B.rotation_euler=(-.05*acc+.012*nz(t*9,1)*rough,.010*nz(t*8,2)*rough,0); B.location=(0,0,.018*nz(t*11,3)*rough); bpy.context.view_layer.update()
def shake(a,t): co.rotation_euler=(co.rotation_euler.to_quaternion()@Euler((a*nz(t*7,5),a*nz(t*6,6),a*.6*nz(t*5,7))).to_quaternion()).to_euler()
def area(q,p,e,c_,s_,L):
    l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=s_; l.color=lin(c_)[:3]; o=link(bpy.data.objects.new('a',l)); o.location=q+Vector(p); o.rotation_euler=(q-o.location).to_track_quat('-Z','Y').to_euler(); L.append(o)
# braking in the bed: v0 80 km/h, a = (.25+.10) g ; y = rear axle, front wheels touch the gravel at y=-WB
V0=80/3.6; ACC=.35*9.81; TS=V0/ACC
def ybed(tau): return -WB+(V0*tau if tau<0 else V0*min(tau,TS)-.5*ACC*min(tau,TS)**2)
def vbed(tau): return V0 if tau<0 else max(0,V0-ACC*tau)
CARS=[]; X={}
def mkcars(L):
    for s,l,col,v in L: g=car(col); CARS.append((g,s,l,v))
def movecars(t):
    for g,s,l,v in CARS: q=s+v*t; x,y,z=F(q,l,.03); g.location=(x,y,z); g.rotation_euler=(-math.atan(GR)*(1 if v>0 else -1),0,-head(q)+(0 if v>0 else pi))
def tyre_smoke(s_of,t,al=.5,rate=22):
    def f(k,a,r): sd=(-1,1)[k%2]; s=s_of(t-a)-.6+2.2*a; return R(s,-1.75+sd*1.1+r.normal(0,.10+.10*a),.32+.55*a+r.uniform(0,.12)),.26+.62*a,al*r.uniform(.6,1)
    SMK.run(t,rate,1.5,f)
def bed_dust(tau,al=.6,rate=26,life=1.5,xt=5000):
    def f(k,a,r):
        te=tau-a; y=ybed(te)+WB*(k%2); v=vbed(te)
        if y<0 or v<.5: return None
        sd=(-1,1)[(k//2)%2]; return (xt+sd*(1.05+r.uniform(0,.3)+1.5*a),y-.25+v*.62*a/(1+a*1.1),y*.1+.25+1.0*a+r.uniform(0,.25)+v*.05*a),.42+1.0*a,1.5*al*min(1,v/9)*r.uniform(.5,1)
    DST.run(tau,rate,life,f)
# ---- shots: setup / pose(t) / fx(t)
def s01(): base(26)
def p01(t): s=22+17*t; road(s,17,t,rough=1.6); e=ez(t/DUR['01']); cam(R(s-lerp(16,9.6,e),lerp(1.3,.5,e),lerp(1.25,1.75,e)),R(s+8,lerp(-2.4,-3.3,e),2.05),27,11,12); shake(.006,t)
def f01(t): tyre_smoke(lambda q:22+17*q,t,.62,34)
def s02():
    base(26); show(T,False); g,pb=pedal(None); q=R(60,0,300); g.location=q; X.update(g=g,pb=pb,q=q,L=[g]); area(q,(-.7,-.35,.9),26,'#ffd9ab',.5,X['L']); area(q,(.7,.3,.7),7,'#9cc4e8',.4,X['L'])
def p02(t):
    e=t/DUR['02']; c2=ez(e); pr=0
    for a,b,c_ in((.04,.17,.27),(.34,.46,.56),(.63,.74,9)): pr=max(pr,ease((e-a)/(b-a))*(1-ease((e-c_)/.09)))
    a=-.17*(1-pr); P=Vector((0,.40,.62)); X['pb'].rotation_euler=(a,0,0); X['pb'].location=P-Euler((a,0,0)).to_matrix()@P; q=X['q']; cam(q+Vector((lerp(-.66,-.47,c2),lerp(-.56,-.38,c2),lerp(.44,.36,c2))),q+Vector((.02,lerp(.18,.14,c2),lerp(.23,.17,c2))),32,4); shake(.004+.012*pr*(1-pr),t)
def s03(): base(176,inside=True); [setattr(o,'hide_render',True) for o in ()]
def p03(t):
    e=t/DUR['03']; s=96+11.1*t+.5*2.22*t*t; v=11.1+2.22*t; road(s,v,t,rough=1+1.6*e); k=curv(s+8); St.rotation_euler=(0,0,max(-.6,min(.6,-k*42))+.05*nz(t*3.1,8)*(1+e)); Hg.rotation_euler=(.10*nz(t*2.4,4)*(1+2*e),.16*nz(t*2.1,9)*(1+2*e),0); ND.rotation_euler=(0,lerp(-1.1,.9,e),0); c3=ez(e); cam(loc(.50,lerp(3.93,4.20,c3),lerp(2.26,2.20,c3)),loc(.40,6.0,lerp(1.55,1.72,c3)),lerp(19,20.5,c3),11,2.2); shake(.004+.007*e,t)
def s04():
    base(60); l=bpy.data.lights.new('h','POINT'); l.energy=0; l.color=lin('#ff5a1c')[:3]; l.shadow_soft_size=.08; o=link(bpy.data.objects.new('h',l),T); o.location=(1.30,-.05,WR); X.update(L=[o],l=l)
def p04(t): s=50+15*t; road(s,15,t); e=ez(t/DUR['04']); cam(loc(lerp(4.3,2.4,e),lerp(-2.7,-.95,e),lerp(.95,.74,e)),loc(1.1,.12,.66),36,3.2); shake(.004,t)
def f04(t):
    e=ease(t/DUR['04']*1.3); HOLE.default_value=lerp(.3,4.5,e); X['l'].energy=.35*e
    SMK.run(t,44,1.1,lambda k,a,r:(loc(1.12+r.normal(0,.07)+.12*a,.12-2.0*a+r.normal(0,.06),.55+r.uniform(0,.35)+.75*a),.13+.52*a,(.45+.9*e)*r.uniform(.6,1)))
def s05(): base(196); mkcars([(214.5,-1.75,'#e9e6df',11.5),(225.5,-1.7,'#b3261e',11.7),(237,-1.8,'#2f5f9a',11.9),(249,-1.7,'#8d9196',12.1),(238,1.8,'#d9b23a',-11),(268,1.75,'#e9e6df',-11)])
def p05(t): s=176+17*t; road(s,17,t); movecars(t); e=ez(t/DUR['05']); cam(R(s-lerp(38,17,e),lerp(16,7.5,e),lerp(25,11,e)),R(s+lerp(20,13,e),-1.2,0),lerp(30,33,e),11)
def f05(t): tyre_smoke(lambda q:176+17*q,t,.4,16)
def sign():
    g=empty(None,(5002.9,-3,0)); pl=paint('#1c5fa8',.35,0,.3,.15); wh=paint('#f1efe8',.4,0,.2,.1); ps=paint('#a9adad',.4,.8,.1,.3); [box(g,(.09,.09,3.2),(x,0,1.6),ps,.01) for x in(-.75,.75)]; box(g,(2.1,.05,1.25),(0,-.06,2.75),pl,.03); box(g,(2.02,.012,1.17),(0,-.09,2.75),wh,.02); box(g,(1.94,.014,1.09),(0,-.097,2.75),pl,.02)
    for tx,z_,sz in(('EMERGENCY',2.93,.29),('ESCAPE RAMP',2.62,.25),('< LEFT',2.29,.27)): cu=bpy.data.curves.new('tx','FONT'); cu.body=tx; cu.size=sz; cu.align_x='CENTER'; cu.extrude=.004; cu.materials.append(wh); o=link(bpy.data.objects.new('tx',cu),g); o.location=(0,-.112,z_); o.rotation_euler=(pi/2,0,0)
    return g
def s06(): base(0,True,wide=True); ruts(-40,5000); X.update(L=[sign()])
def p06(t):
    y=-72+66/DUR['06']*t; X6=lambda q:lerp(5002.4,4999.0,ease((q+62)/52)); x=X6(y); h=math.atan2(X6(y+1)-X6(y-1),2); T.location=(x,y,0); T.rotation_euler=(0,0,-h); spin(y,-h*.5); B.rotation_euler=(.006*nz(t*5),h*.35+.006*nz(t*4,2),0); B.location=(0,0,.01*nz(t*8,3)); bpy.context.view_layer.update(); T6=t; go=ez((T6-.95)/1.35,0); bk=ez((T6-3.55)/1.25,0)          # behind the truck -> fly to the ramp -> pull back with the truck
    A6=(Vector((5005.6,y-15,5.2)),Vector((5000.6,y+16,1.2)),27); Z6=(Vector((5002.6,-17.0,4.9)),Vector((4999.7,9.5,1.4)),34); C6=(Vector((5006.6,y-17.5,8.2)),Vector((4999.6,y+15,1.3)),29)
    mx=lambda p,q,e:tuple(a.lerp(b,e) if hasattr(a,'lerp') else lerp(a,b,e) for a,b in zip(p,q)); v6=mx(mx(A6,Z6,go),C6,bk); cam(v6[0],v6[1],v6[2],11,14); shake(.003,t)
SL7=.46
def s07(): base(0,True)
def tau7(t): return -.35+SL7*t
def p07(t): u=tau7(t); inbed(ybed(u),.35 if u>0 else 0,t); e=ez(t/DUR['07'],0); y=ybed(u)+WB; cam((lerp(5005.4,5004.4,e),y+lerp(8.2,7.2,e),max(y,0)*.1+lerp(1.15,1.75,e)),(5000.1,y-1.0,max(y-1,0)*.1+1.55),lerp(29,31,e),8); shake(.003+(.010 if u>0 else 0),t)
def f07(t): u=tau7(t); ruts(ybed(u),5000); spray(u,ybed,vbed); bed_dust(u,.7,60,1.0)
def tau8(t): return 1.45+.20*t
def p08(t): u=tau8(t); y=ybed(u); inbed(y,.35,t); yf=y+WB; z=yf*.1; e=ez(t/DUR['08']); cam((5004.9,yf+lerp(1.3,.55,e),z+lerp(.95,.50,e)),(5001.0,yf+.40,z+lerp(.15,-.04,e)),lerp(24,34,e),6); shake(.003,t)
def f08(t): u=tau8(t); ruts(ybed(u),5000); spray(u,ybed,vbed,amount=.8); bed_dust(u,.35,40,1.0)
def s09():
    q=R(60,0,300); base(26); show(T,False); g=empty(None,q); wd=M('#5b4632',.6,coat=.1).photo('old_planks_02',.9,'#6b4a34',.002,.7,con=1.3,rot=pi/2).done(); box(g,(12,12,.05),(0,0,-.025),wd,0); r=np.random.default_rng(2); ms=[M(c,.45,coat=.10).photo('rock_face_03',.12,c,.0003,.4,rnd=True,con=1.1).done() for c in('#b39a80','#968e85','#cdb99c','#9c6a50','#bbae9d','#7d7a74')]; mg=[M(c,.88).photo('rock_face_03',.10,c,.0008,.8,rnd=True,con=1.4).done() for c in('#7d7f82','#6b6d72','#8c8b8f')]; L=[]
    for sd,fn,mm in((-1,sharp_stone,mg),(1,smooth_pebble,ms)):
        for ly,cnt in((0,30),(1,17),(2,8)):
            for i in range(cnt): a=i*2.4+ly; e=.040*math.sqrt(i)*(1-.10*ly); p=Vector((sd*.20+math.cos(a)*e*.80,math.sin(a)*e*1.05,.026+.038*ly)); o=fn(g,p,r.uniform(.025,.033),mm[r.integers(0,len(mm))],int(r.integers(0,9999))); L.append((o,p.copy(),sd,ly,o.rotation_euler.copy(),r.uniform(.7,1.2)))
    W=[]
    for sd in(-1,1): k=wheel(g,(sd*.20,0,.5),1); k.scale=(.24,.24,.24); W.append((k,sd))
    X.update(q=q,L=[g],S=L,W=W); area(q,(-.9,-.5,1.0),15,'#ffd9ab',.5,X['L']); area(q,(.9,.7,.9),8,'#9cc4e8',.5,X['L']); G.sun.hide_render=True; R0=Vector((0,0,0))
def p09(t):
    e=t/DUR['09']; q=X['q']; dn=ease((e-.18)/.22); ps=ease((e-.40)/.34); 
    for k,sd in X['W']: k.location=(sd*.20,0,lerp(.50,.246,dn)-(.012 if sd<0 else .078)*ps); k.rotation_euler=(-.9*dn-.5*ps,0,0)
    for o,p,sd,ly,r0,j in X['S']:
        c_=Vector((sd*.20,0,0)); d=p-c_; dd=Vector((d.x,d.y*.5,0)); am=(.065 if sd>0 else .006)*ps*j*max(0,1-abs(d.y)/.22)*(1+.5*ly); n=dd.normalized() if dd.length>1e-4 else Vector((1,0,0)); drop=(.036*ly*ps*max(0,1-abs(d.y)/.2) if sd>0 else .003*ps); o.location=p+n*am-Vector((0,0,drop)); o.rotation_euler=(r0.x+am*9*j,r0.y+am*7,r0.z)
    c9=.35*e+.65*ez(e,0); cam(q+Vector((lerp(-.10,.06,c9),lerp(-.74,-.52,c9),lerp(1.18,.88,c9))),q+Vector((0,.03,.075)),25,6.3)
Y10=16.0
def y10(u): T0=1.35; a=3.4; r=max(0,T0-u); return Y10-.5*a*r*r
def p10(t): u=t*.55; y=y10(u); r=max(0,1.35-u); a=max(0,u-1.35); inbed(y,.35 if r>0 else -.30*math.exp(-a*3.2)*math.cos(a*9.4)*-1,t,rough=min(1,r)); e=ez(t/DUR['10']); cam((5003.2,y+lerp(1.1,.45,e),y*.1+lerp(.48,.35,e)),(5001.1,y+lerp(.25,.05,e),y*.1+lerp(.10,.02,e)),lerp(33,38,e),3.2); shake(.004*min(1,r),t)
def f10(t): u=t*.55; ruts(y10(u),5000); spray(u,y10,lambda q:3.4*max(0,1.35-q)*1.8,amount=.7); r=max(0,1.35-u); DST.run(u,30,1.0,lambda k,a,g:((5000+g.normal(0,1),y10(u-a)+g.uniform(-.8,.6),1.6+.5*a),.3+.7*a,.35*min(1,max(0,1.35-(u-a)))))
def s11(): base(0,True,wide=True)
def tau11(t): return min(TS,t/DUR['11']/.90*TS)
def p11(t): u=tau11(t); inbed(ybed(u),.35 if u<TS else 0,t,4998.1,rough=1 if u<TS else 0); e=ez(t/DUR['11'],0); y=ybed(u); cam((5002.4,lerp(6,24,e),lerp(46,64,e)),(5002.2,lerp(18,44,e),1),30,16)
def f11(t): u=tau11(t); ruts(ybed(u),4998.1); bed_dust(u,.55,34,1.6,4998.1)
def s12(): base(0,True,wide=True); ruts(40,4998.6)
def p12(t): a=t+.12; inbed(40,0,t,4998.6,rough=0); B.rotation_euler=(.030*math.exp(-a*1.5)*math.cos(a*9.4),0,0); e=ez(t/DUR['12']); cam((lerp(5002.0,5002.9,e),lerp(52.2,54,e),lerp(5.3,7.0,e)),(4998.6,42,lerp(6.2,6.0,e)),28,8)
def f12(t): DST.run(t+1.2,16,4.0,lambda k,a,r:((4998.6+r.normal(0,3.0)+.5*a,40+r.uniform(-9,7),4.3+r.uniform(0,2.0)-.22*a),1.0+.42*a,.42*math.exp(-t*.55)*r.uniform(.5,1)))
def s13(): base(118); mkcars([(182,1.8,'#e9e6df',-9)])
def p13(t): s=92+9*t; road(s,9,t,rough=.6); movecars(t); e=ez(t/DUR['13']); cam(R(lerp(58,74,e),lerp(24,15,e),lerp(6.5,11,e)),R(lerp(122,140,e),-3,5),30,11)
def s14(): base(230)
def p14(t): s=218+11*t; road(s,11,t,rough=.7); e=ez(t/DUR['14'],0); q=212+6.5*t; cam(R(q,lerp(1.4,1.9,e),lerp(2.3,6.0,e)),R(q+60,lerp(1.5,2,e),lerp(12,15,e)),24,11); shake(.003,t)
CHECK=os.environ.get('CHECK')
def boxes(o):                                              # world-space triangles of an object and its children, for the overlap test
    from mathutils.bvhtree import BVHTree
    dg=bpy.context.evaluated_depsgraph_get(); V=[];P=[]
    for q in kids(o):
        if q.type not in('MESH','CURVE'): continue
        e=q.evaluated_get(dg); m=e.to_mesh(); b=len(V); V+=[e.matrix_world@v.co for v in m.vertices]; P+=[tuple(b+i for i in p.vertices) for p in m.polygons]; e.to_mesh_clear()
    return BVHTree.FromPolygons(V,P),V
def check(n,N):
    from bpy_extras.object_utils import world_to_camera_view as w2c
    g['s'+n](); bad=[];mn=9e9; W=None; rp={}
    for i in range(0,N,2):
        g['p'+n](i/FPS); bpy.context.view_layer.update()
        if n=='02':
            W=W or [o for o in X['g'].children if o.name.startswith('wall')][0]; a,V=boxes(X['pb']); b,_=boxes(W); 
            if a.overlap(b): bad.append(i)
            mn=min(mn,min(b.find_nearest(v)[3] for v in V[::23]))
        elif CARS:
            tm=T.matrix_world.inverted()
            for c_ in CARS:
                P=[tm@(c_[0].matrix_world@Vector((x,y,0))) for x in(-.86,.86) for y in(-1.98,1.96)]; dx=max(0,min(abs(p.x) for p in P)-1.30); y0,y1=min(p.y for p in P),max(p.y for p in P); dy=max(0,y0-5.95,-2.75-y1); d=math.hypot(dx,dy); mn=min(mn,d)
                if d<=0: bad.append(i)
        elif n=='06': b,_=boxes(T); mn=min(mn,b.find_nearest(co.matrix_world.translation)[3]); q=w2c(sc,co,Vector((4998.2,7,1.0))); rp[i]=[round(q.x*1080),round((1-q.y)*1920)]
    if rp: json.dump(rp,open(os.path.join(HERE,'ramp.json'),'w')); print('ramp on screen',list(rp.items())[::9])
    print('CHECK',n,'frames with overlap:',bad,'smallest gap m:',round(mn,3),flush=True); X.clear(); CARS.clear()
none=lambda *a:None; g=globals()
def run(n,times):
    sc.render.motion_blur_shutter=.22 if n in('07','08','10') else .5; X.clear(); HOLE.default_value=0; SMK.off(); DST.off(); SP.hide_render=True; G.sun.hide_render=False; St.rotation_euler=(0,0,0); g.get('s'+n,lambda:base(0,True))(); pose,fx=g['p'+n],g.get('f'+n,none); mov=[T,B,co,St,Hg,ND]+[o for _,o in WH]+[c_[0] for c_ in CARS]+([X['pb']] if 'pb' in X else [])+[k[0] for k in X.get('W',[])]+[k[0] for k in X.get('S',[])]
    os.makedirs(f'{out}/{n}',exist_ok=True); t0=time.time(); k=0
    for i in times:
        fp=f'{out}/{n}/{i:04d}.jpg'
        if os.path.exists(fp): continue
        t=i/FPS; 
        for o in mov: o.animation_data_clear()
        pose(t); fx(t); pose(t-DT); a=[(o.location.copy(),o.rotation_euler.copy()) for o in mov]; pose(t+DT)
        for o,(l,r) in zip(mov,a):
            l2=o.location.copy(); r2=o.rotation_euler.copy(); r2.make_compatible(r); o.location=l; o.rotation_euler=r; key(o,9.5); o.location=l2; o.rotation_euler=r2; key(o,10.5)
        sc.frame_set(10); sc.render.filepath=fp; bpy.ops.render.render(write_still=True); k+=1
    for o in mov: o.animation_data_clear()
    for o in X.get('L',[])+[c_[0] for c_ in CARS]:
        for q in kids(o): bpy.data.objects.remove(q)
    CARS.clear(); show(T,True); print(n,k,'frames',round((time.time()-t0)/max(1,k),2),'s each',flush=True)
im=sc.render.image_settings; im.file_format='JPEG'; im.quality=95
if CHECK: check(sel[0][0],int(round(LEN[sel[0][0]]*FPS))); sel=None
for a in([] if CHECK else sel or [[n] for n in DUR]): n=a[0]; N=int(round(LEN[n]*FPS)); run(n,[int(float(q)*N) for q in a[1:]] if len(a)>1 else range(0,N,step))
