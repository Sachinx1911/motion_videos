"""The shot engine. A scene file says WHAT moves, this file does the rest: camera, motion blur, smoke, marks for arrows, overlap test, render, continue after a stop.
scene file:   from engine import *  ... build the world ...  shot('01', pose, setup=None, fx=None)
pose(t) puts everything where it is t seconds after the shot started (same t = same picture, never add up from the last frame)."""
import sys,os,json,time
from kit import *
from ghat import sm,sky
from extras import dustm,puff
FPS=30; DT=1/60; PRJ=MODE=None; sc=co=None; SEC={}; SHOTS={}; RESET=[]; CUTS={}; _tmp=[]; _mk={}; _guard=[]
def start(prj,mode,w,h,spp,blur):
    """called by run.py before the scene file"""
    global PRJ,MODE,sc,co,SEC
    PRJ,MODE=prj,mode; st=json.load(open(os.path.join(prj,'story.json'),encoding='utf-8')); SEC=STORY=dict((s['id'],float(s['secs'])) for s in st['shots']); sc=scene(spp,w,h); sc.render.use_motion_blur=blur; bpy.context.preferences.edit.keyframe_new_interpolation_type='LINEAR'
    coll('CAMERA'); c=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',c)); sc.camera=co; c.sensor_fit='VERTICAL'; c.sensor_height=36; c.clip_start=.03; c.clip_end=9000; c.dof.use_dof=True; coll('SCENE')
    im=sc.render.image_settings; im.file_format='JPEG'; im.quality=95
    lim=os.environ.get('R3D_TEXLIMIT')
    if lim:
        try: sc.render.use_simplify=True; sc.cycles.texture_limit_render=lim
        except Exception as e: print('no texture limit:',e)
# ---- small maths. ease: soft start and stop. ez: the same, slower at both ends, for cameras. nz: smooth random, same every time
lerp=lambda a,b,e:a+(b-a)*e
ease=lambda x:float(sm(np.float64(x)))
def ez(x,h=.06): u=min(1,max(0,(x-h)/(1-2*h))); return 4*u**3 if u<.5 else 1-(2-2*u)**3/2
nz=lambda x,s=0:float(noise(x,s+.37))
def part(t,a,b): return ease((t-a)/(b-a))                                   # 0 before a, 1 after b, soft between
def brake(t,v0,a): t=min(max(t,0),v0/a); return v0*t-.5*a*t*t               # metres rolled t seconds after braking from v0 (m/s) with a (m/s2)
def fall(t,h,bounce=.3,g=9.81):                                             # height of a thing dropped from h, with bounces
    T=math.sqrt(2*h/g)
    if t<T: return h-.5*g*t*t
    t-=T; v=g*T*bounce
    while v>.15:
        if t<2*v/g: return v*t-.5*g*t*t
        t-=2*v/g; v*=bounce
    return 0.
# ---- camera, the simple way (everything else about it: lib/camera.py). mm: 18-24 wide, 28-35 normal, 50-85 close. f: small number = blurred background. foc: focus distance, else the target
def cam(p,q,mm=30,f=8,foc=None): p,q=Vector(p),Vector(q); co.location=p; co.rotation_euler=(q-p).to_track_quat('-Z','Y').to_euler(); co.data.lens=mm; co.data.dof.aperture_fstop=f; co.data.dof.focus_distance=foc or (q-p).length
def shake(a,t): co.rotation_euler=(co.rotation_euler.to_quaternion()@Euler((a*nz(t*7,5),a*nz(t*6,6),a*.6*nz(t*5,7))).to_quaternion()).to_euler()      # a .003 calm, .006 car, .012 hard
def mix3(A,B,e): return tuple(Vector(a).lerp(Vector(b),e) if hasattr(a,'__len__') else lerp(a,b,e) for a,b in zip(A,B))      # between two camera places (p,q,mm)
# ---- things
kids=lambda o:[o]+list(o.children_recursive)
def show(o,v=True):
    for q in kids(o): q.hide_render=not v
def temp(o): _tmp.append(o); return o                                       # removed after this shot
def area(p,q,watt,colour='#ffd9ab',size=.5): l=bpy.data.lights.new('a','AREA'); l.energy=watt; l.size=size; l.color=lin(colour)[:3]; o=link(bpy.data.objects.new('a',l)); o.location=p; o.rotation_euler=(Vector(q)-Vector(p)).to_track_quat('-Z','Y').to_euler(); return o
def outdoor(mood='evening'):
    """sky with clouds, sun and haze. Returns the sun. moods: morning evening noon cloudy night"""
    e,c,k,turn=dict(morning=(3.6,'#ffe0b8',.9,2.2),evening=(4.6,'#ffd2a0',1,0),noon=(5.2,'#fff3e2',1.1,.6),cloudy=(.9,'#dfe6ec',.9,0),night=(.25,'#9db8ff',.05,1.2))[mood]; so=sky(sc); so.data.energy=e; so.data.color=lin(c)[:3]; so.data.angle=.25 if mood=='cloudy' else .012
    d=Vector((SUN.x,SUN.y,SUN.z if mood!='noon' else 1.6)); d.rotate(Euler((0,0,turn))); so.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
    for n in sc.world.node_tree.nodes:
        if n.type=='BACKGROUND': n.inputs[1].default_value*=k
    return so
def studio(floor='#2a2c30',back='#15171b',at=(0,0,0),size=1.0):
    """dark product table with three soft lights, for close-ups and comparisons. size = about how big the thing is, in metres"""
    W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; b=W.node_tree.nodes['Background'].inputs; b[0].default_value=lin(back); b[1].default_value=.6; k=size; a=Vector(at)
    g=empty(None,at); box(g,(40*k,40*k,.05),(0,0,-.025),M(floor,.55,coat=.15).bump(40/k,.002*k,.3).done(),0); [area(a+Vector(p)*k,a,w*k*k,c,s*k) for p,w,c,s in(((-1.8,-1.4,2.2),130,'#ffd9ab',1.),((2.,.6,1.4),60,'#9cc4e8',1.),((.2,2.4,1.8),90,'#ffffff',.8))]; return g
class Pool:
    """smoke, steam or dust. every puff keeps its slot, so its shape stays while it grows.  run(t, puffs a second, life, f): f(number, age, random)->(place, radius, strength) or None"""
    def __init__(s,colour='#dcd9d4',dens=.62,n=150):
        s.o=[puff((0,0,-900),1,(m if i else (m:=dustm(colour,dens))),(0,0,0)) for i in range(n)]; s.n=n; s.off(); RESET.append(s.off)
        for o in s.o: o['fx']=1
    def off(s): [setattr(o,'hide_render',True) for o in s.o]
    def run(s,t,rate,life,f):
        s.off(); k1=int(math.floor(t*rate))
        for k in range(k1-int(rate*life),k1+1):
            a=t-k/rate
            if 0<=a<life:
                q=f(k,a,np.random.default_rng(k+5000))
                if q is None: continue
                pos,r,al=q; o=s.o[k%s.n]; o.location=pos; o.scale=(r,)*3; o.color=(1,1,1,al*min(1,a/life*14)*(1-a/life)); d=co.location-Vector(pos); o.rotation_euler=(d.to_track_quat('Z','Y')@Euler((0,0,k*1.7+a*.25)).to_quaternion()).to_euler(); o.hide_render=d.length<r*1.1
def mark(name,place): _mk[name]=Vector(place)                               # call in pose or fx: an arrow or word in story.json can follow this place
def apart(shot_id,A,B,name=''): _guard.append((shot_id,A,B,name))           # A and B (objects, or functions that give one) must never touch: `reel.py touch`
def shot(id_,pose,setup=None,fx=None,shutter=.5,cuts=()):
    """cuts=(1.4,2.6): at these seconds pose(t) jumps to another camera or place on purpose (two or three views under one sentence). No blur across them, and the checks do not call them a fault"""
    assert id_ in SEC,f'{id_} is not in story.json'; SHOTS[id_]=(pose,setup,fx,shutter); CUTS[id_]=tuple(cuts)
# ---- render
def _begin(n):
    pose,setup,fx,sh=SHOTS[n]; sc.render.motion_blur_shutter=sh; [f() for f in RESET]; (setup() if setup else None); return pose,fx or (lambda t:None)
def _end():
    for o in _tmp:
        for q in kids(o): bpy.data.objects.remove(q)
    _tmp.clear()
def _snap(): return {o.name:(o.location.copy(),o.rotation_euler.copy(),o.scale.copy()) for o in bpy.data.objects if 'fx' not in o}
def frame(n,t,fp,pose,fx):
    from bpy_extras.object_utils import world_to_camera_view as w2c
    _mk.clear(); pose(t); fx(t); mk={}; mv=[]; a_,b_=t-DT,t+DT
    getattr(sys.modules.get('fog'),'glows',lambda:None)()
    for c in CUTS.get(n,()): a_,b_=(max(a_,c) if t>=c-1e-6 else a_),(min(b_,c-1e-4) if t<c-1e-6 else b_)      # never blur over a cut
    if _mk: bpy.context.view_layer.update(); mk={k:[round((q:=w2c(sc,co,p)).x*1080),round((1-q.y)*1920)] for k,p in _mk.items()}
    if sc.render.use_motion_blur:
        pose(a_); a=_snap(); m0=co.data.lens; pose(b_); b=_snap(); m1=co.data.lens; eq=lambda u,v:all(abs(x-y)<1e-7 for x,y in zip(u,v))
        for k in a:
            if k in b and not all(eq(u,v) for u,v in zip(a[k],b[k])):
                o=bpy.data.objects[k]; mv.append(o); r=b[k][1].copy(); r.make_compatible(a[k][1]); s=not eq(a[k][2],b[k][2])
                for (l,ro,sz),f in((a[k],9.5),((b[k][0],r,b[k][2]),10.5)): o.location=l; o.rotation_euler=ro; o.scale=sz; key(o,f,sc=s)
        if abs(m1-m0)>1e-4:                                                     # a quick zoom is blurred too
            for m,f in((m0,9.5),(m1,10.5)): co.data.lens=m; co.data.keyframe_insert('lens',frame=f)
    sc.frame_set(10); sc.render.filepath=fp; bpy.ops.render.render(write_still=True)
    for o in mv+[co.data]: o.animation_data_clear()
    return mk
def go(jobs,out):
    """jobs: [(shot, [frame numbers], name of the picture file or None)]"""
    todo=sum(len(f) for _,f,_ in jobs); done=0; t0=time.time(); T={}; mf=os.path.join(out,'marks.json'); MK=json.load(open(mf)) if os.path.exists(mf) else {}
    for n,fr,name in jobs:
        d=os.path.join(out,n) if name is None else out; os.makedirs(d,exist_ok=True); fr=[i for i in fr if name is not None or not os.path.exists(os.path.join(d,f'{i:04d}.jpg'))]; todo_n=len(fr)
        if n not in SHOTS: print('NO SHOT',n,'in scene.py',flush=True); continue
        if fr:
            pose,fx=_begin(n)
            for k,i in enumerate(fr):
                t1=time.time(); fp=os.path.join(d,name or f'{i:04d}.jpg'); tmp=os.path.join(d,'_part.jpg'); mk=frame(n,i/FPS,tmp,pose,fx); os.replace(tmp,fp); T[n]=time.time()-t1; done+=1
                if mk: MK.setdefault(n,{})[str(i)]=mk
                if k in(0,todo_n-1) or done%20==0: json.dump(MK,open(mf,'w')); print(f'{n} frame {i}  {T[n]:.1f} s a picture, {done} done, {(time.time()-t0)/60:.1f} min so far',flush=True)
            _end()
    json.dump(MK,open(mf,'w')); return T
def _tree(o):
    from mathutils.bvhtree import BVHTree
    dg=bpy.context.evaluated_depsgraph_get(); V=[];P=[]
    for q in kids(o):
        if q.type not in('MESH','CURVE') or q.hide_render or 'fx' in q: continue   # light cones and glows are not solid
        e=q.evaluated_get(dg); m=e.to_mesh(); b=len(V); V+=[e.matrix_world@v.co for v in m.vertices]; P+=[tuple(b+i for i in p.vertices) for p in m.polygons]; e.to_mesh_clear()
    return BVHTree.FromPolygons(V,P),V
def touch(step=4):
    ok=True
    for n,A,B,name in _guard:
        pose,fx=_begin(n); bad=[]; mn=1e9
        for i in range(0,int(round(SEC[n]*FPS)),step):
            pose(i/FPS); bpy.context.view_layer.update(); a,V=_tree(A() if callable(A) else A); b,_=_tree(B() if callable(B) else B)
            if a.overlap(b): bad.append(i)
            mn=min([mn]+[b.find_nearest(v)[3] for v in V[::max(1,len(V)//400)]])
        _end(); ok&=not bad; print('TOUCH',n,name,'touches at frames '+str(bad) if bad else 'never touches',f'smallest gap {mn:.3f} m',flush=True)
    return ok

# ---- pictures for checking, not for the film
def _pic(fp,w,h,spp): r=sc.render; r.resolution_x,r.resolution_y=w,h; sc.cycles.samples=spp; r.use_motion_blur=False; r.filepath=fp; bpy.ops.render.render(write_still=True)
def clay(): m=M('#a8a49c',.7).done(); m.cycles.emission_sampling='NONE'; bpy.context.view_layer.material_override=m; [setattr(o,'hide_render',True) for o in bpy.data.objects if 'fx' in o]
def lamps(n,t,out):
    """the same picture once with every lamp alone: shows which lamp makes a wrong spot, a flat face or a hard shadow"""
    os.makedirs(out,exist_ok=True); pose,fx=_begin(n); pose(t); fx(t); L=sorted([o for o in bpy.data.objects if o.type=='LIGHT' and not o.hide_render],key=lambda o:-o.data.energy*(1 if o.data.type!='SUN' else 1e4))[:10]; W=sc.world; off=bpy.data.worlds.new('off'); off.use_nodes=True; off.node_tree.nodes['Background'].inputs[1].default_value=0
    J=[('all',None),('sky',None)]+[(f'{o.data.type.lower()} {o.name}',o) for o in L]; R=[]
    for k,(nm,o) in enumerate(J):
        for q in L: q.hide_render=not(k==0 or q is o)
        sc.world=W if k<2 else off; f=os.path.join(out,f'{k:02d}.jpg'); _pic(f,360,640,24); R.append(f); print('LAMP',k+1,nm,flush=True)
    return R
def turn(o,out,both=True):
    """one thing alone from six sides, with its colours and in plain grey: wrong shapes are seen here, not in the film"""
    os.makedirs(out,exist_ok=True); K={q for q in kids(o) if 'fx' not in q}; [setattr(q,'hide_render',q not in K) for q in bpy.data.objects]; bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); B=np.array([q.matrix_world@Vector(c) for q in K if q.type in('MESH','CURVE') for c in q.evaluated_get(dg).bound_box]); a,b=B.min(0),B.max(0); c=Vector((a+b)/2); r=float(np.linalg.norm(b-a))/2; print('SIZE',o.name,'x y z in metres:',(b-a).round(3).tolist(),'lowest point z',round(float(a[2]),3),flush=True)
    w=bpy.data.worlds.new('w'); w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.42,.44,.48,1); w.node_tree.nodes['Background'].inputs[1].default_value=.9; sc.world=w; [area(c+Vector(p)*r,c,e*r*r,'#ffffff',1.6*r) for p,e in(((-3,3.2,3.2),260),((3.4,1,1.5),70),((0,-3.6,3),160))]; co.data.dof.use_dof=False; R=[]
    for g in((0,1) if both else (0,)):
        if g: clay()
        for k,d in enumerate(((0,1,.12),(1,0,.12),(0,-1,.12),(.75,.8,.45),(0,.02,1),(.6,.7,-.6))): d=Vector(d).normalized(); cam(c+d*r*5,c,85,22); f=os.path.join(out,f'{len(R):02d}.jpg'); _pic(f,480,480,20); R.append(f)
    return R
