"""Movement by real rules: time that slows down, things that swing after a push, any road or flight path, traffic that brakes by itself, a machine that opens, a walking figure for the distance.
Everything is worked out before the first picture, so the rule stays: same t = same picture.   from motion import *"""
from engine import *
def tempo(keys,start=0.):
    """slow motion inside a shot. keys: [(second of the shot, speed)], 1 = real life, .15 = slow; between two keys the speed changes softly. Gives clock(t) = real seconds: use it for EVERYTHING in the shot (body, smoke, stones), and shutter=.22"""
    T=np.linspace(-1,keys[-1][0]+60,60*240); k=np.array(keys,'f8'); i=np.clip(np.searchsorted(k[:,0],T,'right')-1,0,len(k)-1); j=np.minimum(i+1,len(k)-1); u=np.clip((T-k[i,0])/np.maximum(k[j,0]-k[i,0],1e-9),0,1); u=u*u*(3-2*u); v=k[i,1]+(k[j,1]-k[i,1])*u
    C=np.concatenate([[0],np.cumsum((v[1:]+v[:-1])/2*np.diff(T))]); C+=start-np.interp(0,T,C); return lambda t:float(np.interp(t,T,C))
class Spring:
    """something loose that follows late and swings out: mirror, aerial, hanging lamp, load, belly of a truck. push(t) = the shove at that moment (m/s2), hz = swings a second (aerial 4, truck body 1.3, lamp .8), damp .05 long, .3 short. .at(t) = how far (metres, or use as angle)"""
    def __init__(s,push,secs,hz=1.5,damp=.12,limit=9e9):
        n=int((secs+1)*480); d=1/480; y=v=0.; w=2*pi*hz; s.y=np.zeros(n)
        for i in range(n):
            v+=d*(push(i*d)-w*w*y-2*damp*w*v); y+=d*v
            if abs(y)>limit: y=math.copysign(limit,y); v*=-.2
            s.y[i]=y
    def at(s,t): return float(np.interp(t*480,np.arange(len(s.y)),s.y))
class Path:
    """a road, rail, river or flight way through points (x,y,z). .at(d) = place and turn (rotation_euler) d metres from the start, for a thing whose front is +y; lean = how much it leans in bends (road car -.2 leans out, aeroplane or motorcycle 1 leans in)"""
    def __init__(s,pts,lean=0.,v=15.,closed=False,soft=6.):
        P=np.array(pts,'f8'); P=np.vstack([P[-1],P,P[0],P[1]]) if closed else np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); u=np.linspace(0,1,80,endpoint=False)[:,None]; Q=[]
        for a,b,c,d in zip(P[:-3],P[1:-2],P[2:-1],P[3:]): Q.append(.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3))
        Q=np.vstack(Q+[P[-2][None]]); D=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]); s.len=float(D[-1]); n=max(8,int(s.len/.25)); s.d=np.linspace(0,s.len,n); s.p=np.stack([np.interp(s.d,D,Q[:,i]) for i in range(3)],1); g=np.gradient(s.p,s.d,axis=0)
        s.yaw=np.unwrap(np.arctan2(-g[:,0],g[:,1])); s.up=np.arctan2(g[:,2],np.hypot(g[:,0],g[:,1])); c=np.gradient(s.yaw,s.d); k=max(1,int(soft/(s.d[1]*2))); c=np.convolve(np.pad(c,k,'edge'),np.ones(2*k+1)/(2*k+1),'valid'); s.bend=c; s.roll=-lean*np.arctan(v*v*c/9.81)
    def at(s,d,side=0.,z=0.):
        f=lambda a:float(np.interp(d,s.d,a)); y=f(s.yaw); return Vector((f(s.p[:,0])+math.cos(y)*side,f(s.p[:,1])+math.sin(y)*side,f(s.p[:,2])+z)),Euler((f(s.up),f(s.roll),y),'YXZ').to_matrix().to_euler()
    def ribbon(s,w,m,z=0.,name='road'):
        """a flat strip along the way: road, river, rail bed"""
        a=np.stack([np.cos(s.yaw),np.sin(s.yaw),0*s.yaw],1)*w/2; V=np.stack([s.p-a,s.p+a],1).reshape(-1,3)+[0,0,z]; i=np.arange(len(s.p)-1)*2; return big(V,np.stack([i,i+1,i+3,i+2],1),m,True,np.stack([np.tile([0,1],len(s.p))*w,np.repeat(s.d,2)],1),name)
class Queue:
    """vehicles one behind the other that keep their distance and brake like drivers do. n vehicles, v = wanted speed m/s, lead(t) = speed the FIRST one is allowed at that time (a brake, a signal). .at(i,t) = (metres along the road, speed); the first is number 0 and starts at 0, the others behind it"""
    def __init__(s,n,secs,v=14.,lead=None,length=4.5,gap=2.,wait=1.2,acc=1.6,soft=2.5,hard=8.,seed=1):
        r=np.random.default_rng(seed); L=np.broadcast_to(np.array(length,'f8'),(n,)).copy(); w=v*r.uniform(.92,1.08,n); w[0]=v; u=np.full(n,min(v,lead(0) if lead else v),'f8'); g0=gap+u*wait; x=-np.concatenate([[0],np.cumsum((L[:-1]+L[1:])/2+g0[1:]*r.uniform(1.1,1.5,n-1))]); K=int((secs+1)*60); s.x=np.zeros((K,n)); s.v=np.zeros((K,n)); s.min=1e9
        for k in range(K):
            s.x[k],s.v[k]=x,u
            for _ in range(4):
                room=np.maximum(.1,x[:-1]-x[1:]-(L[:-1]+L[1:])/2); s.min=min(s.min,float(room.min()) if n>1 else 1e9); want=gap+np.maximum(0,u[1:]*wait+u[1:]*(u[1:]-u[:-1])/(2*math.sqrt(acc*soft))); a=np.empty(n); a[1:]=acc*(1-(u[1:]/w[1:])**4-(want/room)**2); a[0]=max(-hard,min(acc,((lead(k/60) if lead else v)-u[0])*3)); a=np.clip(a,-hard,acc); u=np.maximum(0,u+a/240); x=x+u/240
    def at(s,i,t): k=min(max(t*60,0),len(s.x)-1); f=np.arange(len(s.x)); return float(np.interp(k,f,s.x[:,i])),float(np.interp(k,f,s.v[:,i]))
class Opened:
    """a machine that comes apart so that each part is seen. parts: [(object, (x,y,z) metres it moves out)], outside first. .at(e): 0 closed, 1 open; the parts go one after the other, softly, and come back the same way"""
    def __init__(s,parts,overlap=.6): s.p=[(o,o.location.copy(),Vector(w)) for o,w in parts]; s.k=overlap
    def at(s,e):
        n=len(s.p); w=1/(1+(n-1)*(1-s.k)); [setattr(o,'location',l+d*ease((e-i*w*(1-s.k))/w)) for i,(o,l,d) in enumerate(s.p)]
# ---- a person for the distance (up to about a fifth of the picture height). No face, simple hands: never close
def _two(a,b,l1,l2,front):      # knee or elbow place between a and b
    d=b-a; q=min(d.length,(l1+l2)*.9995); d.normalize(); x=(l1*l1-l2*l2+q*q)/(2*q); f=(front-d*front.dot(d)).normalized(); return a+d*x+f*math.sqrt(max(0,l1*l1-x*x)),a+d*q
def _limb(par,r1,r2,m,bulge=1.):  # unit-long limb from z 0 to 1
    V=[];F=[]; S=14; prof=[(r1*.55,-.06),(r1*.9,-.03),(r1,.02),(lerp(r1,r2,.35)*bulge,.35),(lerp(r1,r2,.7),.7),(r2,.97),(r2*.85,1.03),(r2*.4,1.06)]
    for r,z in prof: V+=[(r*math.cos(2*pi*i/S),r*math.sin(2*pi*i/S),z) for i in range(S)]
    for k in range(len(prof)-1): F+=[(k*S+i,k*S+(i+1)%S,(k+1)*S+(i+1)%S,(k+1)*S+i) for i in range(S)]
    F+=[tuple(range(S))[::-1],tuple(range(len(V)-S,len(V)))]; return mesh(V,F,m,par,True)
def _loft(par,rings,m,S=22):     # rings: (z, half width, half depth, y)
    V=[];F=[]
    for z,a,b,y in rings: V+=[(a*math.copysign(abs(math.cos(q))**.85,math.cos(q)),y+b*math.sin(q),z) for q in np.arange(S)*2*pi/S]
    for k in range(len(rings)-1): F+=[(k*S+i,k*S+(i+1)%S,(k+1)*S+(i+1)%S,(k+1)*S+i) for i in range(S)]
    F+=[tuple(range(S))[::-1],tuple(range(len(V)-S,len(V)))]; return mesh(V,F,m,par,True)
class Person:
    """h metres tall, front = +y, .o = the root on the ground. head: hair cap turban helmet. long = kurta to the knee.
    .walk(t,v): legs and arms for v m/s (1.3 walk, .8 tired); put the root yourself v*t metres further: p.o.location=...  .run(t,v) from 2.5 m/s, .stand(t) breathes and looks around"""
    def __init__(s,par=None,at=(0,0,0),turn=0,h=1.68,shirt='#c9c4b8',legs='#3b4048',skin='#7a553f',head='hair',top='#d8842a',long=False,seed=0):
        s.o=o=empty(par,at); o.rotation_euler=(0,0,turn); k=s.k=h/1.68; s.seed=seed; C=lambda c:M(c,.85).col('#2a2622',7,.55,.8,.25).bump(60,.004,.35).done(); a,b,c=C(shirt),C(legs),M(skin,.55,sss=.08).done(); s.L=(.43*k,.42*k); s.A=(.29*k,.25*k); s.b=empty(o)
        R=[(-.02,.155,.115,0),(.10,.150,.105,0),(.24,.150,.105,.005),(.38,.172,.118,.005),(.455,.176,.112,0),(.505,.145,.095,-.005),(.545,.085,.07,-.005),(.56,.05,.05,0)]
        if long: R=[(-.44,.215,.235,.01),(-.25,.198,.185,.01),(-.10,.188,.150,.005),(.02,.176,.128,0),(.12,.160,.112,0)]+R[2:]
        s.cl=_loft(s.b,[tuple(q*k for q in x) for x in R],a); s.cv=np.array([v.co for v in s.cl.data.vertices]) if long else None; _limb(s.b,.055*k,.05*k,c).matrix_local=Matrix.Translation((0,0,.53*k))@Matrix.Diagonal((1,1,.12*k,1)); s.hd=empty(s.b,(0,0,.60*k))
        _loft(s.hd,[tuple(q*k for q in x) for x in((-.005,.030,.035,.02),(.03,.058,.072,.015),(.08,.070,.090,.005),(.14,.076,.098,0),(.19,.066,.086,-.004),(.225,.036,.048,-.006))],c); [setattr(_limb(s.hd,.010*k,.008*k,c),'matrix_local',Matrix.Translation((x*.076*k,-.005*k,.085*k))@Matrix.Diagonal((1,1.6,.05*k,1))) for x in(-1,1)]
        t=M({'hair':'#15110e','cap':top,'turban':top,'helmet':top}[head],.9 if head!='helmet' else .25,coat=.6 if head=='helmet' else 0).bump(50 if head!='helmet' else 5,.006 if head!='helmet' else 0,.4).done()
        G=dict(hair=((.11,.078,.070,-.040),(.15,.083,.098,-.010),(.20,.074,.092,-.006),(.24,.042,.055,-.008)),cap=((.135,.082,.106,0),(.18,.080,.103,0),(.225,.070,.090,0),(.24,.03,.04,0)),turban=((.115,.088,.108,-.004),(.14,.112,.132,-.004),(.18,.120,.140,-.004),(.22,.105,.122,-.004),(.25,.06,.07,-.004)),helmet=((.05,.092,.098,-.028),(.10,.108,.125,-.012),(.17,.112,.132,0),(.225,.088,.105,0),(.255,.04,.05,0)))[head]; _loft(s.hd,[tuple(q*k for q in x) for x in G],t)
        s.p={}
        for x in(-1,1): s.p[x]=dict(th=_limb(o,(.070 if long else .088)*k,.060*k,b,1.0),sh=_limb(o,.063*k,.046*k,b,1.12),ft=_loft(empty(o),[tuple(q*k for q in r) for r in((-.075,.040,.118,.055),(-.045,.043,.122,.055),(-.02,.040,.085,.025),(.02,.036,.045,0))],M('#2b211b',.6).done()),ua=_limb(o,.047*k,.041*k,a,1.0),fa=_limb(o,.040*k,.030*k,c if seed%2 else a,1.0),hn=_limb(o,.034*k,.022*k,c,1.1))
        s.stand(0)
    def _put(s,o,a,b,front=Vector((0,1,0))):
        z=b-a; l=z.length; z=z/l; x=front.cross(z).normalized(); y=z.cross(x); o.matrix_local=Matrix(((x.x,y.x,z.x*l,a.x),(x.y,y.y,z.y*l,a.y),(x.z,y.z,z.z*l,a.z),(0,0,0,1)))
    def _pose(s,hip,yaw,roll,lean,foot,arm,look=0.):
        """foot[side]=(y,z,pitch) of the ankle, arm[side]=(shoulder angle, elbow angle)"""
        k=s.k; B=Matrix.Translation(hip)@Euler((-lean,-roll*.5,-yaw*.8)).to_matrix().to_4x4(); s.b.matrix_local=B; s.hd.rotation_euler=(lean*.7,0,yaw*.8+look); f=Vector((0,1,0)); H=Euler((0,roll,yaw)).to_matrix(); Y=[]
        for x in(-1,1):
            p=s.p[x]; y,z,pt=foot[x]; a=hip+H@Vector((x*.085*k,0,-.02*k)); an=Vector((x*.075*k,y,z)); kn,an=_two(a,an,*s.L,f); Y+=[kn.y,kn.y+(an.y-kn.y)*.15]; s._put(p['th'],a,kn); s._put(p['sh'],kn,an); p['ft'].matrix_local=Matrix.Translation(an)@Euler((pt,0,-x*.10)).to_matrix().to_4x4()
            sh=B@Vector((x*.180*k,0,.468*k)); q,e=arm[x]; el=sh+Vector((x*.05,math.sin(q),-math.cos(q))).normalized()*s.A[0]; ha=el+Vector((-x*.05,math.sin(q+e),-math.cos(q+e))).normalized()*s.A[1]; s._put(p['ua'],sh,el); s._put(p['fa'],el,ha); s._put(p['hn'],ha,ha+(ha-el).normalized()*.13*k)
        if s.cv is not None:      # the kurta goes with the knees
            V=s.cv.copy(); w=np.clip(-V[:,2]/(.40*k),0,1)**.8; y=V[:,1]; hi=max(1,(max(Y)+.15*k)/(.245*k)); lo=max(1,(-min(Y)+.085*k)/(.225*k)); V[:,1]=y*(1+w*(np.where(y>0,hi,lo)-1)); s.cl.data.vertices.foreach_set('co',V.astype('f4').ravel()); s.cl.data.update()
    def _gait(s,t,v,duty,step,lift,strike,off,bob,arm,elbow,lean):
        k=s.k; T=2*step/v; S=2*step; foot={}; W=s.seed*.37; h0=.075*k; ball=.172*k
        for x in(-1,1):
            p=(t/T+W+(.5 if x>0 else 0))%1; mid=v*T*duty/2; g=lambda q:mid-v*T*q       # where the flat foot is, seen from the body
            if p<duty: q=p/duty; pt=strike*(1-ease(q/.18))-off*ease((q-.62)/.38)**1.5; y=g(p); y0=y
            else: q=(p-duty)/(1-duty); y0=lerp(g(duty),mid,ease(q)); pt=lerp(-off,strike,ease(q/.75))
            if pt<0: y=y0+ball*(1-math.cos(pt))+h0*math.sin(-pt); z=h0*math.cos(pt)+ball*math.sin(-pt)
            else: r=.065*k; y=y0-h0*math.sin(pt)*.6; z=h0*math.cos(pt)+r*math.sin(pt)
            if p>=duty: z+=lift*k*math.sin(pi*q)**1.2
            foot[x]=(y,z,pt)
        a=2*pi*(t/T+W); L=sum(s.L); m=.5+.5*math.cos(2*a+(-2*pi*(duty-.5) if duty>.5 else -2*pi*duty)); top=L+h0
        z=top*(.985 if duty>.5 else .95)-bob*k*m
        for x in(-1,1):
            p=(t/T+W+(.5 if x>0 else 0))%1
            if p<duty: y,q,_=foot[x]; z=min(z,q+math.sqrt(max(.1,(L*.997)**2-y*y))+.02*k)
        sw=math.sin(a+pi*(.5-duty)); s._pose(Vector((-.02*k*sw,0,z)),.09*math.cos(a),.04*sw,lean,foot,{x:(arm*math.cos(a+(pi if x>0 else 0))*-1+(-.05 if duty>.5 else -.1),elbow+.25*arm*math.cos(a+(0 if x>0 else pi))) for x in(-1,1)},.05*nz(t*.5,s.seed))
    def walk(s,t,v=1.3): s._gait(t,v,.62,.70*s.k*math.sqrt(v/1.3),.05,.30,.75,.035,.40,.30,.05)
    def run(s,t,v=3.6): s._gait(t,v,.36,1.15*s.k*math.sqrt(v/3.6),.20,.10,.85,.06,.75,1.45,.20)
    def stand(s,t):
        k=s.k; w=nz(t*.25,s.seed+3); h=.075*k; s._pose(Vector((.03*k*w,0,(sum(s.L)*.992+h+.02*k)+.002*math.sin(t*1.6))),.05*w,-.05*w,.02,{x:(.03*x*k,h,0) for x in(-1,1)},{x:(.04+.03*nz(t*.4,s.seed+x),.18) for x in(-1,1)},.5*nz(t*.3,s.seed+9))
# ---- weight: go back a little, move, land, and what hangs on it comes to rest later
def act(t,start,secs,pull=.10,land='soft',wind=.34):
    """one clear action, 0 -> 1. First it goes back a little (pull = share of the way, 0 = none), then it moves. It touches down exactly at start+secs: put the sound there ("at" in story.json).
    land: soft (door, hand, lid) · heavy (gathers speed, stops hard, small return after) · light (quick start, drifts to rest: paper, leaf, cloth) · drop (full speed at the end, stays)"""
    u=(t-start)/secs; w=wind if pull else 0.
    if u<=0: return 0.
    if u<w: return -pull*ease(u/w)
    if u>=1: return 1-.035*math.exp(-(t-start-secs)/.09)*abs(math.sin((t-start-secs)*19)) if land=='heavy' else 1.
    x=(u-w)/(1-w); return lerp(-pull,1,dict(soft=lambda:x*x*x*(x*(x*6-15)+10),heavy=lambda:x**2.4,light=lambda:1-(1-1.12*x*x/(x+.12))**2.6 if x<1 else 1.,drop=lambda:x*x)[land]())
def trail(f,hz=1.5,damp=.2,k=1.):
    """what hangs loosely on a moving thing: cable, tag, mirror, ear, tail, water in a glass. f(time) = the movement of the thing (metres or angle). Gives g(t) to ADD to the loose part: 0 at rest, stays behind while the thing moves, swings past, comes to rest. hz: heavy .8, light 2.5. damp: .1 long, .4 short"""
    w=2*pi*hz; d=w*math.sqrt(1-damp*damp); T=min(4.,5/(damp*w)); x=(np.arange(140)+.5)/140*T; h=np.exp(-damp*w*x)*np.sin(d*x); h/=h.sum()
    return lambda t:k*(float(sum(a*f(t-b) for a,b in zip(h,x)))-f(t))
