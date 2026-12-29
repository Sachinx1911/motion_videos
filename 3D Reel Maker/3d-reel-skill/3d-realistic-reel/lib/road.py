"""A ghat road, an Indian goods truck, cars and a gravel escape bed, ready to use. Building it takes some seconds, so import it only when the film has a road.
from engine import *; from road import *
R(s,l,z)        place on the road: s metres along (0..300), l metres right of the middle (left lane -1.75), z up
base(s)         truck standing at s. inside=True: seen from the driver's seat. bed=True: gravel bed world (x around 5000)
road(s,v,t)     truck driving at s metres with v m/s: wheels turn, body leans and shakes
inbed(y,a,t)    truck in the gravel, rear axle y metres into the bed, braking a (in g)
loc(x,y,z)      place measured from the truck (x right, y forward, z up)
St Hg ND        steering wheel (with hands), hanging lemon, speed needle: turn them in pose
mkcars movecars other cars.  tyre_smoke, bed_dust, spray, ruts: call them in fx"""
from engine import *; from extras import *; import engine
sc=engine.sc; co=engine.co
G=Ghat(sc); BD=Bed(); coll('TR'); T,B,w=truck(); I,St,Hg=interior(B); peb=PEB(); ND=[o for o in bpy.data.objects if o.name.startswith('needle')][0]; HOLE=bpy.data.materials['HOLE'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']
R=lambda s,l,z:Vector([float(a) for a in F(s,l,z)]); loc=lambda x,y,z:T.matrix_world@Vector((x,y,z))
def base(s,bed=False,inside=False,wide=False):
    BD.c.hide_render=not bed; show(BD.right,wide); G.c.hide_render=False; show(I,inside); show(w['cab'],not inside); B.rotation_euler=(0,0,0); B.location=(0,0,0)
    if not bed: G.pose(T,s)
    bpy.context.view_layer.update()
coll('FX'); SMK=Pool('#dcd9d4',.62); DST=Pool('#d2bfa2',.85)
# thrown stones: fixed slots, true ballistic flight
NS=1100; _r=np.random.default_rng(3); SP=stones(np.zeros((NS,3)),_r.uniform(.022,.050,NS),peb,4,.8,round_=1); sb=np.empty(len(SP.data.vertices)*3,'f4'); SP.data.vertices.foreach_get('co',sb); sb=sb.reshape(-1,3); snv=len(sb)//NS; sph,slf,sw,ssd=_r.random(NS),_r.uniform(.55,1.0,NS),(_r.random(NS)<.72)*1,_r.choice([-1,1],NS)
SP['fx']=1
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
# braking in the bed: v0 80 km/h, a = (.25+.10) g ; y = rear axle, front wheels touch the gravel at y=-WB
V0=80/3.6; ACC=.35*9.81; TS=V0/ACC
def ybed(tau): return -WB+(V0*tau if tau<0 else V0*min(tau,TS)-.5*ACC*min(tau,TS)**2)
def vbed(tau): return V0 if tau<0 else max(0,V0-ACC*tau)
CARS=[]; X={}      # X: keep things of this shot here
def mkcars(L):
    for s,l,col,v in L: g=temp(car(col)); CARS.append((g,s,l,v))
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
def _reset(): HOLE.default_value=0; SP.hide_render=True; G.sun.hide_render=False; St.rotation_euler=(0,0,0); CARS.clear(); X.clear(); show(T,True)
RESET.append(_reset)
