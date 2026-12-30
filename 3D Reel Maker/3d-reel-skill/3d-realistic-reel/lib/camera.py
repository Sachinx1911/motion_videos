"""The camera department: where it stands, what it frames, how it starts, moves, zooms, focuses, shakes and lands. Guide: references/camera.md.   from camera import *   (brings motion and engine too)
The idea: a View is one camera place, described like a cameraman does (what, how big, from which side, how high, which lens). Every move gives a new View, so moves can be added one after the other:
    def p03(t): e=glide(t,SEC['03']); view(truck,'whole',side=35,up=8,mm=35).orbit(40*e).push(1-.3*e).put(); hand(t,'steady')
Rule of the engine stays: same t = same picture. Angles in degrees, metres, seconds. Front of a thing = its +y."""
from motion import *
import engine as _E, random as _rnd
_box={}; _last=[None]; _HERO={}; _E.RESET.append(_box.clear)
_W=lambda:36*_E.sc.render.resolution_x/_E.sc.render.resolution_y if _E.sc.render.resolution_x<_E.sc.render.resolution_y else 36*_E.sc.render.resolution_x/_E.sc.render.resolution_y      # width of the film in mm, height is always 36
_cl=lambda x,a=0.,b=1.:min(b,max(a,x))
# =================== 1. TIME: how a move starts and lands
_q=lambda x:x*x*x*(x*(x*6-15)+10); _Q=lambda x:x**4*(2.5+x*(x-3))                                # soft step, and the way it covers
def glide(t,secs,start=.25,land=.40,hold=0.,wait=0.):
    """0 -> 1 like a heavy camera on rails: gathers speed, rolls evenly, lands long. start / land = share of the time for it. start=0: already rolling on the first picture; land=0: still rolling at the cut. wait / hold = seconds of rest before / after"""
    T=max(1e-6,secs-wait-hold); x=_cl((t-wait)/T); a,b=start,land
    if a+b>1: a,b=a/(a+b),b/(a+b)
    v=1/(1-(a+b)/2); s=0.
    s=a*_Q(x/a) if a and x<a else a/2+min(x,1-b)-a
    if b and x>1-b: s=a/2+(1-a-b)+b*(.5-_Q((1-x)/b))
    return _cl(s*v)
CURVES=dict(linear=lambda x:x, soft=lambda x:x*x*(3-2*x), smooth=_q, sine=lambda x:.5-.5*math.cos(pi*x), into=lambda x:x**3, out=lambda x:1-(1-x)**3, strong=lambda x:16*x**5 if x<.5 else 1-(2-2*x)**5/2, snap=lambda x:1-2**(-10*x)*(1-x), rush=lambda x:2**(10*x-10)*x, settle=lambda x:1-(1+7*x)*math.exp(-7*x)*(1-x), over=lambda x:1+2.0*(x-1)**3+1.0*(x-1)**2, bounce=lambda x:1-abs(math.cos(x*pi*2.5))*(1-x)**2, step=lambda x:float(x>=1))
def curve(x,kind='smooth'):
    """ease by name: linear soft smooth sine (even both ends) | into rush (slow start, fast end) | out snap settle (fast start, soft end) | strong (hard in the middle) | over (goes a little too far and comes back) | bounce | step"""
    x=_cl(x); return float(CURVES[kind](x)) if 0<x<1 else float(x)
def at(t,start,secs,kind='smooth'): return curve((t-start)/max(secs,1e-6),kind)                    # 0 -> 1 beginning at second `start`: put it on the word of the voice
def there_back(t,start,up,stay,down,kind='smooth'): return at(t,start,up,kind)*(1-at(t,start+up+stay,down,kind))      # 0 -> 1 -> 0
def beats(t,times,secs=.35,kind='snap'): return sum(at(t,a,secs,kind) for a in times)              # 0, 1, 2 ... one step at every time: zoom in stages on the beat
def _mix(a,b,e):
    if isinstance(a,View): return blend(a,b,e)
    if hasattr(a,'lerp'): return a.lerp(b,e)
    return tuple(_mix(x,y,e) for x,y in zip(a,b)) if hasattr(a,'__len__') else a+(b-a)*e
def track(t,keys):
    """key pictures. keys: [(second, value), (second, value, curve to get there), ...]; value = number, tuple, Vector or View. It rests on a value when two keys have the same one"""
    k=keys[0]
    if t<=k[0]: return k[1]
    for a,b in zip(keys,keys[1:]):
        if t<b[0]: return _mix(a[1],b[1],at(t,a[0],b[0]-a[0],b[2] if len(b)>2 else 'smooth'))
    return keys[-1][1]
def late(f,t,secs=.25):
    """f(time)->Vector or number, seen by a camera with weight: follows softly, steady speed without delay, brakes and bends a little late. Before the start it goes on with the first speed"""
    w=2/max(secs,1e-3); h=1/120; g=lambda s:f(s) if s>=0 else f(0)+(f(h)-f(0))*(s/h); n=36; T=[(i+.5)*8/w/n for i in range(n)]; K=[w*w*x*math.exp(-w*x) for x in T]; k=sum(K); m=sum(a*b for a,b in zip(K,T))/k; R=None
    for x,c in zip(T,K): v=(g(t-x)+(g(t-x+h)-g(t-x-h))*(m/(2*h)))*(c/k); R=v if R is None else R+v
    return R
# =================== 2. THE VIEW: what, how big, from where
SIZES=dict(place=.12,far=.30,whole=.80,full=.95,half=1.8,close=3.2,big=5.5,detail=10.)            # share of the picture the thing fills; 1 = touches the edge, more = only a part of it
SIDES={'front':0,'front right':40,'right':90,'back right':140,'back':180,'back left':-140,'left':-90,'front left':-40}
UPS=dict(ground=-12,low=2,eye=8,high=28,drone=48,steep=68,top=89.7)
SPOTS=dict(centre=(.5,.45),middle=(.5,.5),left=(.34,.45),right=(.66,.45),up=(.5,.34),low=(.5,.60),leftup=(.34,.36),rightup=(.66,.36))
def _n(v,d): return d[v] if isinstance(v,str) else v
def _frame(o): m=o.matrix_world; y=m.to_3x3()@Vector((0,1,0)); return m.translation.copy(),math.atan2(-y.x,y.y)
def spot(at_,w=1.,l=1.,h=1.,turn=0.): return dict(c=Vector(at_)+Vector((0,0,h/2)),h=Vector((w/2,l/2,h/2)),y=turn)      # a place without an object: standing at at_, w wide, l long, h high
def _measure(o):
    if isinstance(o,dict): return o['c'],o['h'],o['y']
    if isinstance(o,(list,tuple)) and o and isinstance(o[0],(int,float)): return Vector(o),Vector((.5,.5,.5)),0.
    if isinstance(o,(list,tuple)):                                                                 # several things in one picture
        P=[];
        for x in o: c,h,y=_measure(x); P+=[c+Vector((a*(abs(h.x*math.cos(y))+abs(h.y*math.sin(y))),b*(abs(h.y*math.cos(y))+abs(h.x*math.sin(y))),d*h.z)) for a in(-1,1) for b in(-1,1) for d in(-1,1)]
        P=np.array(P); a,b=P.min(0),P.max(0); return Vector((a+b)/2),Vector((b-a)/2),_measure(o[0])[2]
    if hasattr(o,'to_track_quat'): return Vector(o),Vector((.5,.5,.5)),0.
    o=getattr(o,'o',o); bpy.context.view_layer.update(); loc,y=_frame(o)
    if o.name not in _box:
        dg=bpy.context.evaluated_depsgraph_get(); I=(Matrix.Translation(loc)@Matrix.Rotation(y,4,'Z')).inverted(); P=np.array([I@(q.matrix_world@Vector(c)) for q in kids(o) if q.type in('MESH','CURVE','FONT') and not q.hide_render and 'fx' not in q for c in q.evaluated_get(dg).bound_box])
        if not len(P): raise ValueError(f'{o.name} has nothing to look at (all parts hidden?)')
        a,b=P.min(0),P.max(0); _box[o.name]=(Vector((a+b)/2),Vector((b-a)/2))
    c,h=_box[o.name]; return loc+Matrix.Rotation(y,3,'Z')@c,h.copy(),y
class View:
    """q aim point, r distance, az side (0 = from +y, 90 = from +x), el height angle, mm lens, f aperture, foc sharp point (None = the aim), u v where the aim stands in the picture (0 0 = left top), roll"""
    def __init__(s,q,r,az,el,mm=35.,f=8.,foc=None,u=.5,v=.5,roll=0.): s.q,s.r,s.az,s.el,s.mm,s.f,s.foc,s.u,s.v,s.roll=Vector(q),float(r),float(az),float(el),float(mm),f,foc,u,v,roll
    def new(s,**k): d=dict(s.__dict__); d.update(k); return View(**d)
    @property
    def dir(s): a,e=math.radians(s.az),math.radians(s.el); return Vector((math.cos(e)*math.sin(a),math.cos(e)*math.cos(a),math.sin(e)))
    @property
    def p(s): return s.q+s.dir*s.r
    @property
    def side(s): a=math.radians(s.az); return Vector((-math.cos(a),math.sin(a),0))                   # to the right of the camera
    def _pq(s,p,q): d=p-q; r=max(1e-4,d.length); h=math.hypot(d.x,d.y); az=math.degrees(math.atan2(d.x,d.y)) if h>1e-6 else s.az; return s.new(q=q,r=r,az=s.az+(az-s.az+180)%360-180,el=math.degrees(math.asin(_cl(d.z/r,-1,1))))
    # ---- moves. e = how far (0..1), or put it into the number yourself
    def push(s,k,e=1.): return s.new(r=s.r*k**e)                                                   # real step closer (k .6 = 60 % of the distance) or back (k 2)
    def orbit(s,deg,e=1.): return s.new(az=s.az-deg*e)                                             # round the thing, + = camera goes to its right
    def arc_up(s,deg,e=1.): return s.new(el=_cl(s.el+deg*e,-89.7,89.7))                            # over the thing, same distance
    def crane(s,m,e=1.,aim=.35): return s._pq(s.p+Vector((0,0,m*e)),s.q+Vector((0,0,m*e*aim)))      # up / down on an arm, still looking at the thing
    def lift(s,m,e=1.): return s.new(q=s.q+Vector((0,0,m*e)))                                      # straight up / down like a lift, same direction
    def truck(s,m,e=1.): return s.new(q=s.q+s.side*(m*e))                                          # sideways, same direction: near things rush past
    def ahead(s,m,e=1.): d=s.dir; d.z=0; return s.new(q=s.q-d.normalized()*(m*e))                  # forward over the ground, same height (through a door, down a street)
    def pan(s,deg,e=1.): p=s.p; n=s.new(az=s.az+deg*e); return n.new(q=p-n.dir*n.r)                # stands and turns, + = right
    def tilt(s,deg,e=1.): p=s.p; n=s.new(el=_cl(s.el-deg*e,-89.7,89.7)); return n.new(q=p-n.dir*n.r)      # stands and nods, + = up
    def look(s,q,e=1.): p=s.p; b=s._pq(p,Vector(q)); n=s.new(az=lerp(s.az,b.az,e),el=lerp(s.el,b.el,e),r=s.r*(b.r/s.r)**e); return n.new(q=p-n.dir*n.r)      # stands and turns to another point
    def zoom(s,mm,e=1.): return s.new(mm=s.mm*(mm/s.mm)**e)                                        # lens only: flat, like watching from outside
    def vertigo(s,k,e=1.): return s.new(r=s.r*k**e,mm=s.mm*k**e)                                   # thing keeps its size, the world behind it stretches (k .5) or closes in (k 2)
    def tip(s,deg,e=1.): return s.new(roll=s.roll+deg*e)                                           # horizon leans, + = clockwise
    def place(s,u,v=None,e=1.): u,v=SPOTS[u] if isinstance(u,str) else (u,s.v if v is None else v); return s.new(u=lerp(s.u,u,e),v=lerp(s.v,v,e))      # where the thing stands in the picture
    def shift(s,x=0,y=0,z=0): return s.new(q=s.q+Vector((x,y,z)))
    def sharp(s,a,b=None,e=0.):
        """focus on a (thing, point or metres), or from a to b with e: rack focus. Use f 1.4 to 2.8, else nothing is seen"""
        g=lambda x:float(x) if isinstance(x,(int,float)) else s.depth(_measure(x)[0]); return s.new(foc=1/lerp(1/g(a),1/g(a if b is None else b),e))
    def soft(s,f,e=1.): return s.new(f=s.f*(f/s.f)**e)                                             # aperture: small number = blurred background
    def lag(s,f,t,secs=.25,aim=.5): d=late(f,t,secs)-f(t); n=s._pq(s.p+d,s.q+d*aim); return n       # camera with weight behind a moving thing. f(time) = place of the thing
    # ---- into the picture
    def look_angles(s):
        W=_W(); ax,ay=(s.u-.5)*W/s.mm,(.5-s.v)*36/s.mm; ax*=soft01((89.8-abs(s.el))/14); el=-math.radians(s.el); c=math.sqrt(1+ax*ax+ay*ay); R=math.sqrt(1+ay*ay); pt=math.asin(_cl(c*math.sin(el)/R,-1,1))-math.atan(ay); return pi-math.radians(s.az)+math.atan2(ax,max(1e-6,math.cos(pt)-ay*math.sin(pt))),pt
    def matrix(s): y,x=s.look_angles(); return Matrix.LocRotScale(s.p,Euler((pi/2+x,0,y)).to_quaternion()@Euler((0,0,-math.radians(s.roll))).to_quaternion(),None)
    def depth(s,x): return max(.01,-(s.matrix().inverted()@Vector(x)).z)
    def where(s,x): v=s.matrix().inverted()@Vector(x); z=-v.z; return (.5+v.x/z*s.mm/_W(),.5-v.y/z*s.mm/36) if z>1e-4 else None      # place of a point in the picture, 0..1
    def put(s):
        c=_E.co; m=s.matrix(); c.location=m.translation; c.rotation_euler=m.to_euler(); c.data.lens=s.mm; c.data.dof.aperture_fstop=s.f; c.data.dof.focus_distance=s.depth(s.q) if s.foc is None else s.foc if isinstance(s.foc,(int,float)) else s.depth(s.foc); return s
soft01=lambda x:(lambda y:y*y*(3-2*y))(_cl(x))
def view(thing,size='whole',side='front right',up='eye',mm=35,at=(0,0,0),place='centre',f=8.,foc=None,roll=0.,floor=True):
    """a picture of a thing. size: a word of SIZES or the share of the picture it fills; side: word of SIDES or degrees seen from the thing (90 = its right); up: word of UPS or degrees; at: which part of it, -1..1 to its right, front, top ((0,1,.5) = front, upper part); place: word of SPOTS or (u,v)
    thing: object, Person, [several], spot(...), or a point. The distance is worked out, so the lens can be changed without losing the size"""
    c,h,y=_measure(thing); _last[0]=thing; k=_n(size,SIZES); az=_n(side,SIDES)-math.degrees(y); el=_n(up,UPS); rz=Matrix.Rotation(y,3,'Z'); q=c+rz@Vector((h.x*at[0],h.y*at[1],h.z*at[2])); V=View(q,1,az,el,mm,f,foc); C=[c+rz@Vector((a*h.x,b*h.y,d*h.z)) for a in(-1,1) for b in(-1,1) for d in(-1,1)]; W=_W()
    I=V.new(q=(0,0,0)).matrix().to_3x3().transposed(); L=[I@(x-q) for x in C]
    def fill(r): return max(max(abs(l.x)*mm/W,abs(l.y)*mm/36)*2/(r-l.z) if r-l.z>1e-3 else 1e9 for l in L)
    a,b=1e-3,1e5; k1=min(k,1.)
    for _ in range(70):
        m=math.sqrt(a*b); a,b=(m,b) if fill(m)>k1 else (a,m)
    r=b
    if k>1:                                                                                        # nearer than whole: measure from the skin of the thing, not from its middle
        d=rz.transposed()@V.dir; sk=min([(h[i]*(1 if d[i]>0 else -1)-h[i]*at[i])/d[i] for i in range(3) if abs(d[i])>1e-6]); r=max(0,sk)+(b-max(0,sk))/k
    V=V.new(r=r,roll=roll); z0=c.z-h.z+.10*min(1,h.length)
    if floor and V.p.z<z0: V=V.new(el=math.degrees(math.asin(_cl((z0-q.z)/r,-1,1))))                # not under the ground it stands on
    u,v=_n(place,SPOTS); return V.new(u=u,v=v if W<36 or place!='centre' else .5)
def free(p,q,mm=35,f=8.,foc=None,place=(.5,.5),roll=0.): p,q=Vector(p),Vector(q); u,v=_n(place,SPOTS); return View(q,1,0,0,mm,f,foc,u,v,roll)._pq(p,q)      # camera at p, looks at q
def over(a,b,mm=45,side=1,back=1.1,f=3.2,size=.5):
    """over the shoulder of a at b (persons or things). side 1 = over the right shoulder. Keep all cameras of one talk on the same side of the line a-b"""
    ca,ha,_=_measure(a); cb,hb,_=_measure(b); d=cb-ca; d.z=0; d.normalize(); r=Vector((d.y,-d.x,0)); _last[0]=b; p=ca-d*back*max(.6,ha.z)+r*side*(ha.x*.9+.12); p.z=ca.z+ha.z*.86; return free(p,cb+Vector((0,0,hb.z*.6)),mm,f,place=(.5+.12*side*(1 if size else 0),.42))
def eyes(o,look_at,height=1.55,mm=26,ahead=.12,f=8.): c,h,y=_measure(o); return free(Vector((c.x-math.sin(y)*ahead,c.y+math.cos(y)*ahead,c.z-h.z+height)),look_at,mm,f)      # what a person sees; hide the person, add hand(t,'walk')
def blend(A,B,e,way='round'):
    """from one View to another. round: on an arc about the thing (the usual way), line: straight, stand: camera stays, only turns"""
    if way=='line': n=A._pq(A.p.lerp(B.p,e),A.q.lerp(B.q,e))
    elif way=='stand': n=A.look(B.q,e)
    else: n=A.new(q=A.q.lerp(B.q,e),r=A.r*(B.r/A.r)**e,az=A.az+((B.az-A.az+180)%360-180)*e,el=lerp(A.el,B.el,e))
    fa,fb=[None if x.foc is None else x.foc if isinstance(x.foc,(int,float)) else x.depth(x.foc) for x in(A,B)]; fo=None if fa is None and fb is None else 1/lerp(1/(fa or A.depth(A.q)),1/(fb or B.depth(B.q)),e)
    return n.new(mm=A.mm*(B.mm/A.mm)**e,f=A.f*(B.f/A.f)**e,u=lerp(A.u,B.u,e),v=lerp(A.v,B.v,e),roll=lerp(A.roll,B.roll,e),foc=fo)
class Fly:
    """one flight through several Views without stopping: drone, FPV, through a door, round the thing and up. e=glide(...) -> .at(e).put(). Even speed along the way; bank 0..1 leans into the bends (1 = up to 30 degrees)"""
    def __init__(s,views,bank=0.):
        P=[Vector(v.p) for v in views]; s.V=views; s.bank=bank; n=len(P)
        if n<2 or min((b-a).length for a,b in zip(P,P[1:]))<1e-3: raise ValueError('Fly: two places are the same. For turning on one spot use pan or look')
        P=[P[0]*2-P[1]]+P+[P[-1]*2-P[-2]]; Q=[v.q for v in views]; Q=[Q[0]*2-Q[1]]+Q+[Q[-1]*2-Q[-2]]; k=[0.]
        for a,b in zip(P,P[1:]): k.append(k[-1]+math.sqrt((b-a).length))
        def cr(X,i,u):      # centripetal: no loops, no kinks
            t=lerp(k[i+1],k[i+2],u); L=lambda a,b,ta,tb:a*((tb-t)/(tb-ta))+b*((t-ta)/(tb-ta)); a,b,c,d=X[i:i+4]; ta,tb,tc,td=k[i:i+4]; x=L(a,b,ta,tb); y=L(b,c,tb,tc); z=L(c,d,tc,td); return L(L(x,y,ta,tc),L(y,z,tb,td),tb,tc)
        s.f=lambda X,g:(lambda i:cr(X,i,g-i))(min(n-2,max(0,int(g)))); s.P,s.Q=P,Q; G=np.linspace(0,n-1,(n-1)*240+1); X=np.array([s.f(P,g) for g in G]); D=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(X,axis=0),axis=1))]); s.G,s.D,s.len=G,D,float(D[-1]); h=np.unwrap(np.arctan2(*np.gradient(X[:,:2],axis=0).T[::1])); c=np.gradient(h,np.maximum(D,np.arange(len(D))*1e-9)); w=121; s.c=np.convolve(np.pad(c,w//2,'edge'),np.ones(w)/w,'valid')
    def at(s,e):
        d=_cl(e)*s.len; g=float(np.interp(d,s.D,s.G)); i=min(len(s.V)-2,int(g)); u=g-i; V=s.V; m=lambda a:(lambda y:float(np.interp(g,range(len(y)),y)) if len(y)<3 else _herm(y,i,u))([getattr(v,a) for v in V]); q=s.f(s.Q,g); n=V[0]._pq(s.f(s.P,g),q); return n.new(mm=m('mm'),f=m('f'),u=m('u'),v=m('v'),foc=None,roll=m('roll')+s.bank*30*math.tanh(float(np.interp(d,s.D,s.c))*s.len/4))
def _herm(y,i,u):      # soft through the points, never beyond them
    s=[b-a for a,b in zip(y,y[1:])]; g=lambda j:0. if j in(0,len(y)-1) or s[j-1]*s[j]<=0 else 2*s[j-1]*s[j]/(s[j-1]+s[j]); a,b=g(i),g(i+1); return y[i]*(1+2*u)*(1-u)**2+a*u*(1-u)**2+y[i+1]*u*u*(3-2*u)+b*u*u*(u-1)
# =================== 3. LAYERS: on top of the finished place, after put()
_HAND=dict(  # (lowest hz, highest hz, up-down, left-right, lean in degrees at 30 mm, sideways, height in mm)
 tripod=[(.4,1.1,.018,.022,0,0,0)], steady=[(.5,1.,.10,.13,.04,4,3),(1.5,3.2,.045,.05,.015,0,0)], news=[(.5,1.2,.28,.40,.14,10,8),(1.5,3.8,.13,.17,.05,1,1)],
 walk=[(1.75,1.95,.18,.03,.05,0,16),(.87,.98,.04,.26,.22,13,0),(1.5,3.5,.09,.10,.02,0,0)], run=[(2.6,2.9,.55,.10,.15,0,34),(1.3,1.45,.12,.60,.55,26,0),(2.5,5.,.25,.25,.06,2,2)],
 car=[(1.1,1.7,.10,.05,.10,2,9),(4.,8.,.07,.05,.04,0,1.6)], rough=[(1.2,2.2,.38,.18,.40,8,26),(4.,9.,.24,.17,.13,2,5)], drone=[(.12,.35,.10,.16,.10,40,30),(.9,1.6,.02,.02,.02,0,0)], boat=[(.12,.18,.9,.2,1.5,60,90),(.3,.5,.2,.1,.3,10,15)], engine=[(6.,10.,.05,.035,.03,0,.8)])
_wv={}
def _waves(kind,seed):
    if (kind,seed) not in _wv:
        r=_rnd.Random(f'{kind}{seed}'); _wv[kind,seed]=[(ch,a*math.sqrt(2/5),2*pi*r.uniform(lo,hi),r.uniform(0,2*pi)) for lo,hi,*A in _HAND[kind] for ch,a in enumerate(A) if a for _ in range(5)]
    return _wv[kind,seed]
def _nudge(x,y,z,right=0.,up=0.,mv=None):      # degrees: up, right, lean; metres
    c=_E.co; q=c.rotation_euler.to_quaternion(); c.location+=q@Vector((right,up,0)); c.rotation_euler=(q@Euler((math.radians(x),-math.radians(y),-math.radians(z))).to_quaternion()).to_euler()
def hand(t,kind='steady',k=1.,seed=1):
    """somebody holds it. tripod (hardly alive) steady news walk run car rough drone boat engine. k = strength, 0 = none. A long lens gets less of it by itself"""
    v=[0.]*5
    for ch,a,w,o in _waves(kind,seed): v[ch]+=a*math.sin(w*t+o)
    s=k*min(1.6,30/_E.co.data.lens); near=min(1.,_E.co.data.dof.focus_distance/2.5); _nudge(v[0]*s,v[1]*s,v[2]*k,v[3]*k*near/1000,v[4]*k*near/1000)
def hit(t,when,k=1.,hz=8.,fade=.28):
    """a blow at second `when`: crash, explosion, door. The camera jumps and rings out. k .4 small, 1 clear, 2 violent"""
    a=t-when
    if a>=0: g=k*math.exp(-a/fade)*min(1,a*60); w=2*pi*hz*a; s=min(1.6,30/_E.co.data.lens); _nudge(1.1*g*s*math.sin(w),.6*g*s*math.sin(w*.83+.6),.8*g*math.sin(w*.61+1.1),.01*g*math.sin(w*.9),.022*g*math.sin(w*1.1))
def rumble(t,strength): hand(t,'engine',strength*4); hand(t,'rough',strength*.7,3)                 # strength 0..1 may change during the shot: something heavy comes nearer
def whip_out(t,secs,deg=55,last=.20,up=0.): e=at(t,secs-last,last,'into'); _nudge(up*e,deg*e,0)     # the end of a shot flies away sideways ...
def whip_in(t,deg=55,first=.24,up=0.): e=1-at(t,0,first,'out'); _nudge(-up*e,-deg*e,0)             # ... the next one arrives in the same direction (same deg)
def mount(o,p,q,mm=22,f=8.,foc=None,calm=0.):
    """camera screwed to a moving thing: bonnet, wheel, tool, inside. p and q in metres of that thing (its own x right, y front, z up). calm 0..1 takes the lean out"""
    o=getattr(o,'o',o); bpy.context.view_layer.update(); m=o.matrix_world; P,Q=m@Vector(p),m@Vector(q); d=(Q-P).normalized(); u=(m.to_3x3()@Vector((0,0,1))).lerp(Vector((0,0,1)),calm); x=d.cross(u).normalized(); y=x.cross(d); c=_E.co; c.location=P; c.rotation_euler=Matrix((x,y,-d)).transposed().to_euler(); c.data.lens=mm; c.data.dof.aperture_fstop=f; c.data.dof.focus_distance=foc or (Q-P).length; _last[0]=None
def level(): c=_E.co; m=c.rotation_euler.to_matrix(); d=-m.col[2]; c.rotation_euler=Euler((pi/2+math.asin(_cl(d.z,-1,1)),0,math.atan2(-d.x,d.y)))      # horizon straight again
def lens(blades=0,ratio=1.,turn=0.): d=_E.co.data.dof; d.aperture_blades,d.aperture_ratio,d.aperture_rotation=blades,ratio,turn      # shape of blurred lights: 6 = six corners, ratio 1.8 = tall ovals of cinema lenses
# =================== 4. FROM WORDS: the camera of a shot written in story.json, changed without touching scene.py
_MOVES=('push','orbit','arc_up','crane','lift','truck','ahead','pan','tilt','zoom','vertigo','tip')
def film(id_,thing,t,lag=None):
    """reads "camera" of this shot in story.json, e.g. {"size":"whole","side":"back right","up":"low","mm":28,"move":"orbit 40, push .7","start":0,"land":.4,"hold":.3,"hand":"car"}. "to":{...} = a second View to arrive at. lag=(place(time), seconds) for a moving thing"""
    s=SPEC[id_]; K=('size','side','up','mm','at','place','f','roll'); a={k:s[k] for k in K if k in s}; A=view(thing,**a); S=SEC[id_]; e=glide(t,S,s.get('start',.25),s.get('land',.4),s.get('hold',0),s.get('wait',0)) if 'curve' not in s else at(t,s.get('wait',0),S-s.get('wait',0)-s.get('hold',0),s['curve'])
    if 'to' in s: A=blend(A,view(thing,**{**a,**s['to']}),e,s.get('way','round'))
    for m in [x.split() for x in s.get('move','').split(',') if x.strip()]:
        if m[0] not in _MOVES: raise ValueError(f'shot {id_}: no camera move called {m[0]}. There are: {" ".join(_MOVES)}')
        A=getattr(A,m[0])(float(m[1]),e)
    if lag: A=A.lag(lag[0],t,lag[1])
    A.put(); h=s.get('hand')
    if h: hand(t,*(h if isinstance(h,list) else [h]))
    if 'hit' in s: hit(t,*(s['hit'] if isinstance(s['hit'],list) else [s['hit']]))
    if 'whip_out' in s: whip_out(t,S,s['whip_out'])
    if 'whip_in' in s: whip_in(t,s['whip_in'])
    return A
SPEC={}
try: SPEC={x['id']:x.get('camera',{}) for x in json.load(open(os.path.join(_E.PRJ,'story.json'),encoding='utf-8'))['shots']}
except Exception as e: print('no camera words in story.json:',e)
def hero(id_,thing): _HERO[id_]=thing                                                              # only needed when the shot was not made with view(): what `reel.py camera` watches
# =================== 5. THE CHECKER: finds faults without drawing the film.  reel.py camera / angles
def _cast(dg,p,d,far=1e4):
    p=p.copy(); left=far
    for _ in range(12):
        ok,x,n,_i,o,_m=_E.sc.ray_cast(dg,p,d,distance=left)
        if not ok: return None
        o=getattr(o,'original',o)
        if not(o.hide_render or 'fx' in o): return x,n,o
        left-=(x-p).length+1e-3; p=x+d*1e-3
        if left<=0: return None
def _hero(th,n,i,hv,W,c,m,dg):
    if th is None: return
    try: q,h,y=_measure(th)
    except Exception: return
    rz=Matrix.Rotation(y,3,'Z'); C=[(m.transposed()@(q+rz@Vector((a*h.x,b*h.y,e*h.z))-c.location)) for a in(-1,1) for b in(-1,1) for e in(-1,1)]; C=[(.5+v.x/-v.z*c.data.lens/W,.5-v.y/-v.z*c.data.lens/36) for v in C if v.z<-.02]
    if not C: hv.append((i,None)); return
    x0,x1,y0,y1=min(a for a,_ in C),max(a for a,_ in C),min(b for _,b in C),max(b for _,b in C); vis=0; own=getattr(th,'o',th); own=set(kids(own)) if hasattr(own,'children_recursive') else None; T=0
    if own:
        for a in(-.7,0,.7):
            for b in(-.7,0,.7):
                for e in(-.6,.1,.7):
                    X=q+rz@Vector((a*h.x,b*h.y,e*h.z)); w=X-c.location; T+=1; k=_cast(dg,c.location,w.normalized(),w.length+h.length); vis+=k is None or k[2] in own or (k[0]-c.location).length>w.length
    d=rz.transposed()@(c.location-q); hv.append((i,(x0,x1,y0,y1),vis/T if T else 1,math.degrees(math.atan2(d.x,d.y)),max(x1-x0,y1-y0),q.copy()))
def survey(ids,out):
    """one shot after the other: jumps, sudden stops, speed of the picture, things in front, camera inside something, hero lost, horizon, and how one shot fits the next"""
    R=[]; W=_W(); prev=None
    for n in ids:
        pose,fx=_E._begin(n); N=max(4,int(round(SEC[n]*FPS))); P=[];D=[];MM=[];RL=[];FO=[]; hv=[]; notes=[]; info=dict(id=n); probes=sorted({0,N//4,N//2,3*N//4,N-1}); flow=[]; near=1e9; inside=0; block=0
        for i in range(N):
            _last[0]=None; pose(i/FPS); c=_E.co; m=c.rotation_euler.to_matrix(); P.append(c.location.copy()); D.append(m.copy()); MM.append(c.data.lens); FO.append(max(.05,c.data.dof.focus_distance)); x=m.col[0]; RL.append(math.degrees(math.asin(_cl(-x.z,-1,1))) if abs(m.col[2].z)<.97 else 0.); th=_HERO.get(n,_last[0])
            if i in probes:
                here=(c.location.copy(),m.copy(),c.data.lens)
                bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); g=[]
                for a in(-.35,-.12,.12,.35):
                    for b in(-.4,-.2,0,.2,.4):
                        d=(m@Vector((a*W/c.data.lens,b*36/c.data.lens,-1))).normalized(); q=_cast(dg,c.location,d); g.append((q[2],q[2].matrix_world.inverted()@q[0]) if q else (None,c.location+d*3000)); block+=bool(q and (q[0]-c.location).length<.22*FO[-1])
                H=[_cast(dg,c.location,Vector(d).normalized(),30) for d in((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1),(1,1,.3),(-1,1,.3),(1,-1,-.3),(-1,-1,-.3))]; near=min([near]+[(h[0]-c.location).length for h in H if h]); inside+=sum(bool(h and h[1].dot(h[0]-c.location)>0) for h in H)>=8
                _hero(th,n,i,hv,W,c,m,dg)
                if i<N-1 and not any(i/FPS<c<=(i+1)/FPS+1e-6 for c in _E.CUTS.get(n,())):                                                                          # how far every seen place moves on the picture until the next one; things that drive along stand still
                    pr=lambda X,h:(lambda v:(.5+v.x/-v.z*h[2]/W,.5-v.y/-v.z*h[2]/W) if v.z<-1e-3 else None)(h[1].transposed()@(X-h[0])); A=[pr(o.matrix_world@x if o else x,here) for o,x in g]; pose((i+1)/FPS); bpy.context.view_layer.update(); there=(c.location.copy(),c.rotation_euler.to_matrix(),c.data.lens); B=[pr(o.matrix_world@x if o else x,there) for o,x in g]; f=[math.dist(a,b)*FPS for a,b in zip(A,B) if a and b]; flow.append(float(np.median(f)) if f else 0.)
        _E._end(); wv=[math.acos(_cl(D[i].col[2].dot(D[i+1].col[2]),-1,1))*FPS for i in range(N-1)]; g=[w*MM[i]/W+(P[i+1]-P[i]).length*FPS/FO[i]*MM[i]/W+abs(math.log(MM[i+1]/MM[i]))*FPS*.5 for i,w in enumerate(wv)]; dg_=[abs(b-a) for a,b in zip(g,g[1:])]
        J=[i for i,v in enumerate(dg_) if v>.10 and v>5*np.median(dg_[max(0,i-6):i+7])+.02]; J=[i for i in J if not any(abs((i+1)/FPS-c)<=.1 for c in _E.CUTS.get(n,()))]; jump=[f'{(i+1)/FPS:.2f}' for k,i in enumerate(J) if not k or i-J[k-1]>3]
        if jump: notes.append('camera jumps, starts or stops suddenly at second '+', '.join(jump[:5]))
        fl=max(flow or [0]); info.update(metres=round(sum((b-a).length for a,b in zip(P,P[1:])),1),lens=[round(MM[0]),round(MM[-1])],speed=[round(v,2) for v in flow],start=round(g[0],2),end=round(g[-1],2),nearest=round(near,2))
        if fl>.9: notes.append(f'background rushes ({fl:.1f} picture widths a second): fine for a chase or a whip, nothing can be read')
        if inside: notes.append('camera is inside a thing or under the ground')
        elif near<.10: notes.append(f'something is only {near*100:.0f} cm from the camera')
        if block>.45*len(probes)*20: notes.append('something close stands in front of most of the picture')
        if max(map(abs,RL))>2.5 and abs(RL[0]-RL[-1])<1 and np.std(RL)<.8: notes.append(f'horizon leans {np.mean(RL):.0f} degrees the whole time: on purpose?')
        if max(g)<.004: notes.append('camera does not move at all: on purpose? hand(t,"tripod") keeps it alive')
        if hv:
            L=[h for h in hv if h[1]]
            if len(L)<len(hv): notes.append('the main thing is behind the camera at some time')
            out_=[f'{h[0]/FPS:.1f}' for h in L if h[1][1]<.02 or h[1][0]>.98 or h[1][3]<.02 or h[1][2]>.98]; hid=[f'{h[0]/FPS:.1f}' for h in L if h[2]<.35]
            if out_: notes.append('main thing is outside the picture at second '+', '.join(out_))
            if hid: notes.append('main thing is mostly hidden behind something at second '+', '.join(hid))
            if L:
                a,z=L[0],L[-1]; info.update(fills=[round(a[4],2),round(z[4],2)],seen_from=[round(a[3]),round(z[3])],box=[[round(q,3) for q in h[1]] for h in(a,L[len(L)//2],z)])
                if W<36 and z[1][2]>.70 and z[4]<.6: notes.append('main thing stands low, where the words and buttons are')
                name=getattr(getattr(th,'o',th),'name',str(th)); mv=None
                if len(L)>1: v=(z[5]-a[5]); mv=v.dot(D[-1].col[0])/max(1e-6,v.length) if v.length>.3 else None; m0=v.dot(D[0].col[0])/max(1e-6,v.length) if v.length>.3 else None
                if prev and prev[0]==name:
                    da=abs((a[3]-prev[1]+180)%360-180); k=max(a[4],1e-3)/max(prev[2],1e-3)
                    if da<25 and 1/1.45<k<1.45: notes.append(f'almost the same picture as the end of the shot before ({da:.0f} degrees, same size): the cut looks like a fault. Turn 30 degrees or more, or change the size clearly')
                    if len(L)>1 and mv is not None and prev[3] is not None and m0*prev[3]<-.12 and min(abs(m0),abs(prev[3]))>.3: notes.append('it now moves to the other side of the picture than before: crossed the line. Show the turn, or put a picture from front or behind between')
                prev=(name,z[3],z[4],mv if len(L)>1 else None)
        else: prev=None
        info['notes']=notes; R.append(info); print('CAMERA',n,f"{info['metres']} m, lens {info['lens'][0]}-{info['lens'][1]}, picture speed {max(flow or [0]):.2f}"+(f", fills {info['fills'][0]} -> {info['fills'][1]}" if 'fills' in info else ''),'|',' / '.join(notes) or 'ok',flush=True)
    os.makedirs(out,exist_ok=True); json.dump(R,open(os.path.join(out,'camera.json'),'w')); return R
ANGLES=[('front, eye','full',0,'eye',35),('front right','full','front right','eye',35),('side','full','right','eye',35),('back right','full','back right','eye',35),('behind','full','back','eye',35),('low, danger','whole','front right','ground',22),('high','whole','front left','high',35),('drone','far','back left','drone',30),('straight down','whole',180,'top',35),('close','close','front right','eye',50),('detail','big',30,'eye',85),('long lens','whole',12,'low',135),('leaning','whole','front left','low',24),('small in its place','place','front right','eye',28)]
def angles(thing,n,t,out):
    """the same moment from 14 sides, to choose from"""
    os.makedirs(out,exist_ok=True); pose,fx=_E._begin(n); L=[]
    for k,(nm,sz,sd,up,mm) in enumerate(ANGLES):
        pose(t); fx(t); view(thing,sz,sd,up,mm,f=4 if mm>=50 else 8,roll=9 if nm=='leaning' else 0).put(); f=os.path.join(out,f'{k:02d}.jpg'); _E._pic(f,270,480,16) if _W()<36 else _E._pic(f,480,270,16); L.append([nm,f'size {sz}, side {sd}, up {up}, {mm} mm']); print('ANGLE',k+1,nm,flush=True)
    json.dump(L,open(os.path.join(out,'names.json'),'w'))
def stills(ids,out):
    """beginning, middle and end of every shot, small, for the sheet"""
    for n in ids:
        pose,fx=_E._begin(n)
        for k,u in enumerate((0,.5,1)): t=max(0,(int(round(SEC[n]*FPS))-1)*u)/FPS; pose(t); fx(t); _E._pic(os.path.join(out,f'{n}_{k}.jpg'),*((216,384) if _W()<36 else (384,216)),10)
        _E._end()
