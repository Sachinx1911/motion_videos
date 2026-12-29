"""Submarine reel, moving version. A shot is built once, then its pictures are made in the same Blender run.
blender -b -P film.py -- 6      (film.sh does it)   PC = size in % of 1080x1920, SPP = samples, OUT = folder, FR = 1-10 or 1,30,60 (only these), BLUR = 0 off"""
import os, sys; os.environ['FILM'] = '1'; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from story import *; from times import CUT, FPS, warp; import times; from human import K, wob, blinks; from animal import idle
A_, B_ = CUT[N-1]; DUR = B_-A_
PLAN = times.PLAN[N-1]                                                     # length for which the movement below is written; times.WARP lays it on the voice
REAL = [0.]                                                                 # second of the shot as heard (not stretched)
def loud():
    """How loud the voice is, 0 to 1, 48 values a second: opens the mouth."""
    p = os.path.join(HERE, 'vo.mp3')
    if not os.path.exists(p): return lambda s: 0.
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', '12000', '-f', 'f32le', '-'], capture_output=True).stdout, 'f4'); a = a[:len(a)//250*250].reshape(-1, 250); e = np.sqrt((a**2).mean(1)); e = np.convolve(e, [.25, .5, .25], 'same'); e = np.clip(e/np.percentile(e, 92), 0, 1)
    return lambda s: float(np.interp((A_+s)*48, np.arange(len(e)), e))
def put(o, loc=None, rot=None, scale=None):
    """Move a thing: loc(t) in metres, rot(t) in degrees, scale(t)."""
    def f(t):
        if loc: o.location = loc(t)
        if rot: o.rotation_euler = [math.radians(a) for a in rot(t)]
        if scale: s = scale(t); o.scale = s if isinstance(s, tuple) else (s,)*3
    on(f); return o
def inside(x, y, z, r=.275): d = math.hypot(x, y+.05); k = min(1, r/max(d, 1e-6)); return (x*k, (y+.05)*k-.05, z)
_arms = arms
def arms(h, L, R, poleL=None, poleR=None, curl=18, cr=None):
    if N in (6, 7, 8, 9, 11): L, R, poleL, poleR = inside(*L), inside(*R), poleL or (.40, .35, -1), poleR or (-.40, .35, -1)
    _arms(h, L, R, poleL or (1, .1, -.7), poleR or (-1, .1, -.7), curl, cr)
def shoot(fn, soaked=None):
    """Camera that moves: fn(t) gives the arguments of S()."""
    S(**fn(0)); o = bpy.context.scene.camera; d = o.data
    def f(t):
        k = fn(t); a, e = math.radians(k.get('az', 0)), math.radians(k.get('el', 5)); q = k.get('dist', 8); lk = V(k['look']); o.location = lk+V((q*math.sin(a)*math.cos(e), -q*math.cos(a)*math.cos(e), q*math.sin(e))); dr = (V(lk)-o.location).to_track_quat('-Z', 'Y') @ Euler((0, 0, math.radians(k.get('roll', 0)))).to_quaternion(); o.rotation_euler = dr.to_euler(); d.lens = k.get('lens', 50); d.dof.focus_distance = (V(k.get('focus') or lk)-o.location).length
        for s in CAMY: s.default_value = o.location.y
    on(f)
def man(face, pose, drop=.27, back=.05, hidelegs=True, tag=None):
    """Ganya in the drum, alive: face(t), pose(h, t). Returns his rig."""
    h = HU.human(face=face(0))
    def p(h, t): [(HU.leg(h, n, (s*.12, .05, drop+.09), (s*.55, -1, .1)), HU.aim(h, n+'Foot', (s*.25, -1, -.42))) for n, s in (('Left', 1), ('Right', -1))]; HU.turn(h, 'Spine1', wob(t, 5, 3, .4), wob(t, 6, 3, .35), wob(t, 7, 3, .4)); pose(h, t)
    HU.act(h, p, PLAN, face, pants=not hidelegs, tag=tag or N, key=[p, pose, arms, inside]); h.rig.location = (0, back, .05-drop); h.pants.hide_render = hidelegs; globals()['WHO'] = h; return h.rig
def stream(n, src, vel, jit, life, r0, r1, seed=1, acc=(0, 0, 0), drag=0., when=(-99, 99), top=None, mat=None, stretch=0., wobble=0., burst=None):
    """Bubbles or drops that are born at src(t), fly with vel, slow down (drag), are pulled by acc, and start again."""
    q = np.random.default_rng(seed); b = SH.ball(1, mat or bubble_mat(), seg=12); me = b.data; bpy.data.objects.remove(b); obs = [link(bpy.data.objects.new('p', me)) for _ in range(n)]; [setattr(o, 'visible_shadow', False) for o in obs]; ph = q.random(n); J1, J2 = q.normal(0, .5, (n, 3))*np.array(jit[0]), q.normal(0, .5, (n, 3))*np.array(jit[1]); R = r0+(r1-r0)*q.random(n)**2.4; vel, acc = np.array(vel, float), np.array(acc, float); up = np.minimum(1.3, .6+R*18)
    def f(t):
        age = (t/life+ph) % 1*life; born = t-age
        if burst: born = burst[0]+ph*burst[1]; age = np.clip(t-born, 0, life)
        S0 = np.array([src(x) for x in born]); v = vel+J2; k = (1-np.exp(-drag*age))/drag if drag else age; X = S0+J1+v*k[:, None]+(acc[None]*(age*up)[:, None] if drag else acc[None]*(.5*age**2)[:, None]); live = ((born > when[0]) & (born < when[1])) if not burst else (t > born) & (t < born+life)
        if wobble: X[:, 0] += wobble*np.sin(9*t+ph*40)*np.minimum(1, age*3); X[:, 1] += wobble*np.cos(8*t+ph*70)*np.minimum(1, age*3)
        if top is not None: live &= X[:, 2] < top-R
        e = np.where(live, R*np.clip(age/.08, 0, 1)*np.clip((life-age)/.12, 0, 1), 0)
        for o, x, s in zip(obs, X, e): o.location = x; o.scale = (s, s, s*(1+stretch)); o.hide_render = bool(s < 1e-5)
    on(f); return obs
ease = lambda t, a, b: float(HU.sm(t, a, b))

def f6():
    zc = lambda t: K(t, (0, -2.35), (.5, -2.55), (4.5, -7.30), (4.7, -7.27), (4.95, -7.31), (6, -7.31))
    face = lambda t: dict(open=K(t, (0, .2), (.5, .9), (1.3, .5), (1.8, .95), (2.8, .7), (3.4, .35), (4.1, .9)), browup=K(t, (0, .4), (.6, 1.)), browin=.9, eyewide=1-blinks(t, (1.1, 2.6, 3.9)), blink=blinks(t, (1.1, 2.6, 3.9)), lookx=K(t, (0, 0), (.8, .8), (1.5, .8), (1.9, -.8), (2.6, -.8), (3., 0)), looky=K(t, (0, .4), (1, .8), (2.6, .7), (3.1, -.6)))
    def pose(h, t):
        w = K(t, (0, 0.), (.6, 1.), (2.9, .8), (3.4, .25), (5, .5)); a = math.sin(t*7.4)*w; b = math.sin(t*7.4+1.4)*w
        arms(h, (.32+.02*wob(t, 1), -.20+.03*b, 1.47+.085*a), (-.32+.02*wob(t, 2), -.20-.03*a, 1.47+.085*b), curl=12+6*a); head(h, K(t, (0, 6), (.8, 16), (2.6, 14), (3.2, -16), (5, -12)), K(t, (0, 0), (.8, 24), (1.5, 22), (1.9, -24), (2.6, -22), (3.1, 0))+wob(t, 3, 4), wob(t, 4, 4))
    m = man(face, pose); wellset(); SH.box((3.4, .03, .5), photo('brown_mud_02', 1.4, '#4a3d2f', .02), (0, .05, -7.62)); c = craft((0, .74, -2.4), (0, -7, 0), [querns(), dome()], m); put(c, lambda t: (.05*math.sin(1.1*t), .74, zc(t)), lambda t: (2*math.sin(1.7*t+1)*K(t, (4.2, 1.), (4.6, .1)), -7*math.cos(1.25*t)*math.exp(-.12*t)*K(t, (4.2, 1.), (4.6, .15)), 5*math.sin(.7*t)))
    goat((.62, 1.66, .44), -14, nod=40, neck=34, n=60000)
    bubbles((0, .7, -3.4), (.9, .3, 2.), 40, .005, .018, 6, top=WL, lo=-7.); stream(230, lambda t: (.0, .72, zc(t)+1.45), (0, 0, .15), ((.62, .3, .3), (.25, .15, .1)), 2.6, .006, .034, 7, acc=(0, 0, .42), drag=2., top=WL, wobble=.02); rays((-.7, -.1, .6), WL, -7.2); stream(120, lambda t: (.0, .72, -7.36), (.9, .5, .02), ((1.3, .5, .25), (.6, .3, .2)), 2.5, .004, .016, 8, acc=(0, 0, -.02), drag=2.5, when=(4.45, 4.75), mat=solid('#8a7355', .9, 0, 0, 0)); a = area((0, -3.2, -2.55), (0, .7, -2.75), 80, 1., '#f2fff8'); put(a, lambda t: (0, -3.2, zc(t)+1.3))
    WAVE['a'] = lambda t: 1+3*math.exp(-t); shoot(lambda t: dict(look=(0, .6, K(t, (0, -1.75), (1., -1.95), (4.7, -4.78), (6, -4.82))), el=3, dist=K(t, (0, 9.0), (5, 7.6)))); soak(WL, 0., **WELL)

def cur(t, *k):
    """Even way through keys: keeps its speed at the keys (falling, sinking, travelling)."""
    T_ = [x[0] for x in k]; t = min(max(t, T_[0]), T_[-1]); i = min(max(0, sum(t >= x for x in T_)-1), len(k)-2); d = [(k[j+1][1]-k[j][1])/(T_[j+1]-T_[j]) for j in range(len(k)-1)]; m = [d[0]]+[(d[j-1]+d[j])/2 if d[j-1]*d[j] > 0 else 0 for j in range(1, len(d))]+[d[-1]]; m = [math.copysign(min(abs(x), 3*min(abs(d[max(0, j-1)]), abs(d[min(j, len(d)-1)]))), x) for j, x in enumerate(m)]; h = T_[i+1]-T_[i]; u = (t-T_[i])/h; return (2*u**3-3*u*u+1)*k[i][1]+(u**3-2*u*u+u)*h*m[i]+(3*u*u-2*u**3)*k[i+1][1]+(u**3-u*u)*h*m[i+1]
hit = lambda t, t0, f=5., d=5.: math.exp(-d*(t-t0))*math.sin(f*math.tau*(t-t0)) if t > t0 else 0.                # swings out after a knock
pulse = lambda t, a, b, r=.15: ease(t, a, a+r)*(1-ease(t, b-r, b))
def person(face, pose, loc, yaw=0, scale=1., pants=True, tag=None):
    h = HU.human(face=face(0))
    def p(h, t): HU.turn(h, 'Spine1', wob(t, 5, 3, .4), wob(t, 6, 3, .35), wob(t, 7, 3, .4)); pose(h, t)
    HU.act(h, p, PLAN, face, pants=pants, tag=tag or N, key=[p, pose, arms, inside]); h.rig.location = loc; h.rig.rotation_euler.z = math.radians(yaw); h.rig.scale = (scale,)*3; return h
def nemo(loc, rot, s, kind, v=.16, path=None, f=2.6):
    """A fish that swims: a wave runs through the body, it goes on at v metres a second (or along path(t) -> place, turn)."""
    g = fish(loc, rot, s, kind); fw = V((math.sin(math.radians(rot[2])), -math.cos(math.radians(rot[2])), 0)); M_ = []
    for c in g.children:
        if c.location.length < 1e-6 and c.type == 'MESH': X = np.array([p.co for p in c.data.vertices]); M_.append((c.data, X, np.clip((X[:, 1]+.12)/.35, 0, 1.4)**1.6))
    ph = loc[0]*9
    def fn(t):
        w = math.tau*f*t+ph; g.location = V(loc)+fw*v*t+V((0, 0, .02*math.sin(1.7*t+ph))); rz = rot[2]+3*math.sin(w+1.6)
        if path: p_, rz2 = path(t); g.location = p_; rz = rz2+3*math.sin(w+1.6)
        g.rotation_euler = (math.radians(rot[0]), math.radians(rot[1]), math.radians(rz))
        for me, X, u in M_: Y = X.copy(); Y[:, 0] += .055*u*np.sin(w-9*X[:, 1]); me.vertices.foreach_set('co', Y.astype('f4').ravel()); me.update()
    on(fn, False); return g
drops = lambda: solidwater('#eafaff', .0)
G9 = (0, 0, -9.8)

def melt(tubes, mat, loc=(0, 0, 0), speed=3.4, voxel=.03):
    """Thrown up water: tubes(t) gives [(points, radii)...] or None; they melt into one body whose skin keeps running."""
    tx = bpy.data.textures.new('n', 'CLOUDS'); tx.noise_scale = .16; tx.noise_depth = 3; em = empty((0, 0, 0), 'jetflow'); on(lambda t: setattr(em, 'location', (0, 0, speed*t)), False); o = link(bpy.data.objects.new('jet', bpy.data.meshes.new('jet'))); d = o.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = 1; d = o.modifiers.new('d', 'DISPLACE'); d.texture = tx; d.strength = .20*voxel/.03; d.texture_coords = 'OBJECT'; d.texture_coords_object = em; o.location = loc; o.visible_shadow = False
    def f(t):
        C_ = tubes(t); o.hide_render = not C_
        if C_: n = SH.fuse([SH.tube(p, r, mat) for p, r in C_], mat, soft=4, voxel=voxel, name='jetm'); old = o.data; o.data = n.data; bpy.data.objects.remove(n); bpy.data.meshes.remove(old)
    on(f, False); return o
foam = lambda: watery('#dff2f2', .55)
def f1():
    sky(rot=120); village(treeat=((-3.5, 9, 6, 40), (4, 14, 7, 90))); st = photo('rock_face_03', .9, '#857a6e', .01); PT.box((1.6, .5, .16), st, (0, 0, -.08), bev=.02); gl = [(.028, 0), (.0335, .002), (.0395, .128), (.0405, .130), (.0385, .130), (.0330, .010), (.001, .009)]; gm = Mat('realglass'); b = gm.n('ShaderNodeBsdfGlass'); b.inputs['IOR'].default_value = 1.46; b.inputs['Roughness'].default_value = 0; b.inputs['Color'].default_value = (.96, .99, .98, 1); gm = gm.done(b.outputs[0], True)
    g = SH.lathe([(.001, 0)]+gl, gm, (0, 0, .0005), seg=128, name='tumbler'); g.visible_shadow = False; w = SH.lathe([(.001, .0105), (.0328, .0105), (.0372, .102)]+[(.0368-.0355*i/22, .1015) for i in range(23)], solidwater('#e9fafa', .0003, .02), (0, 0, .0005), seg=128); w.visible_shadow = False
    flow(w, lambda x, y, t: 0*x if t < .16 else (lambda r: .0034*math.exp(-2.6*(t-.16))*np.sin(330*r-34*(t-.16))*np.exp(-20*r)+.0006*math.exp(-1.2*(t-.16))*np.sin(150*x+21*t))(np.hypot(x-.01, y)), 1, lambda z: z > .1005)
    ru = photo('rusty_painted_metal', .05, '#7a4a30', .0006, rough=.75, con=.9); n = group([SH.cyl(.0024, .050, ru, (0, 0, .030)), SH.cyl(.0002, .010, ru, (0, 0, .0), r2=.0024), SH.cyl(.0062, .0022, ru, (0, 0, .056))], name='nail')
    lz = lambda t: cur(t, (0, .150), (.07, .122), (.16, .088), (.35, .067), (.75, .040), (1.12, .0172), (1.2, .019), (1.36, .020), (2, .020)); lx = lambda t: K(t, (0, .009), (.5, .012), (1.12, -.004), (1.42, .004))
    put(n, lambda t: (lx(t), 0, lz(t)), lambda t: (7, K(t, (0, -10), (.55, 13), (1.1, -7), (1.42, 21), (1.55, 18.5), (1.7, 20)), 0)); stream(46, lambda t: (lx(t)+.01, -.003, lz(t)+.045), (0, 0, .02), ((.010, .008, .03), (.03, .02, .02)), .75, .0005, .0021, 3, acc=(0, 0, .11), drag=2., top=.1008, when=(.14, 1.15), wobble=.001); stream(26, lambda t: (.01, 0, .104), (0, 0, .52), ((.008, .008, 0), (.36, .30, .5)), .30, .0006, .0021, 4, acc=G9, mat=drops(), burst=(.09, .05)); bubbles((.004, .0, .045), (.045, .03, .05), 22, .0004, .0011, 5, top=.1008, lo=.012, wob=.0008)
    SH.box((8, 4, .1), photo('brown_mud_02', 1.6), (0, 2.2, -.062)); goat((.0, .88, -.632), 0, nod=13, neck=8, n=160000, act=lambda t: dict(idle(t, 1, .35), nod=K(t, (0, -7), (.12, -7), (.5, 0), (1.15, 5), (1.6, 3))+wob(t, 1, 1), turn=wob(t, 2, 3), tilt=K(t, (1.2, 0), (1.7, 9)), earl=34*pulse(t, .15, .55)+wob(t, 3, 5), earr=30*pulse(t, .18, .62)+wob(t, 4, 5), blink=blinks(t, (.24, 1.5)))); shoot(lambda t: dict(look=(0, 0, .105), el=5, dist=K(t, (0, .485), (2, .45)), lens=50, f=20, focus=(0, -.02, .06)))
def f2():
    sky(rot=60); s_ = sea(0, 13, .22, L=34, near='#4aa9b6', deep='#0a4258', wide=34, netsize=1.6, floor=False); s = PT.bigsub(13); s.location = (1.9, 6.2, -2.9); s.rotation_euler = (math.radians(-17), 0, math.radians(-50)); hm = hullmat()
    for o in s.children_recursive:
        if o.type == 'MESH' and o.name.startswith(('hull', 'sail', 'box')): o.data.materials.clear(); o.data.materials.append(hm); [setattr(p, 'material_index', 0) for p in o.data.polygons]
    bpy.context.view_layer.update(); blades = [o for o in s.children if abs(o.location.y-6.5) < .01 and abs(o.rotation_euler.x-math.pi/2) < .01]; a0 = [o.rotation_euler.y for o in blades]; on(lambda t: [setattr(o.rotation_euler, 'y', a+5*t) for o, a in zip(blades, a0)])
    d = s.matrix_world.to_3x3() @ V((0, -1, 0)); w = lambda t: cur(t, (0, -3.9), (2, -1.0), (4, 1.7)); put(s, lambda t: V((1.9, 6.2, -2.9))+d*w(t), lambda t: (-17+1.2*math.sin(.9*t), 1.5*math.sin(1.1*t), -50)); tip = s.matrix_world @ V((0, -1.5, 2.2)); prop_ = s.matrix_world @ V((0, 6.6, .1))
    b = fishboat((-1.9, 4.2, .02), (4, 8, 66)); put(b, lambda t: (-1.9-.10*t, 4.2, .03+.09*math.sin(1.6*t)+.20*ease(t, 2.2, 3.4)*math.sin(2.4*t)), lambda t: (4+4*math.sin(1.35*t)+7*ease(t, 2.4, 3.4)*math.sin(2.6*t), 6+5*math.sin(1.9*t+1), 66+5*math.sin(.5*t)))
    bubbles((1, 4.0, -4.0), (7, 1.5, 3.2), 260, .012, .05, 3, top=-.15, lo=-8.5, v=1.6); stream(260, lambda t: prop_+d*w(t), -d*1.6, ((.7, .7, .7), (.8, .8, .8)), 2.2, .012, .06, 4, acc=(0, 0, .6), drag=1., top=-.1); stream(700, lambda t: V((*(tip+d*w(t))[:2], .05)), tuple(d*1.1+V((0, 0, 1.9))), ((1.2, .8, .1), (1.6, 1.2, 1.7)), .95, .008, .045, 5, acc=G9, mat=foam(), when=(1.7, 9)); rays((-4, -1, 2.5), -.3, -11, 9, .5, 1.5, .03); shoot(lambda t: dict(look=(K(t, (0, .1), (4, -.2)), 3, K(t, (0, -3.0), (4, -2.0))), el=2.5, dist=K(t, (0, 19.2), (4, 17.6)), f=11)); soak(**s_)
def f3():
    y = 5.2
    def pose(h, t): tap = .035*max(0, math.sin(t*13))*pulse(t, 2.05, 2.85); arms(h, K(t, (0, (.36, -.10, 1.02)), (1.8, (.36, -.10, 1.02)), (2.05, (.37, -.10, 1.05)), (3, (.37, -.10, 1.05)))[:2]+(K(t, (1.8, 1.02), (2.05, 1.06))+tap,), K(t, (0, (-.44, -.34, 1.05)), (.45, (-.42, -.36, 1.20)), (.8, (-.40, -.36, 1.02)), (1.15, (-.44, -.30, 1.30)), (1.5, (-.38, -.24, 1.70)), (2.1, (-.38, -.24, 1.72)), (2.6, (-.42, -.30, 1.24))), poleR=(-.7, .5, -.8), curl=30, cr=K(t, (.9, 8), (1.3, 40), (2.1, 40), (2.6, 8))); HU.aim(h, 'LeftUpLeg', (.10, -.03, -1)); HU.aim(h, 'RightUpLeg', (-.10, .02, -1)); HU.fingers(h, 'Right', K(t, (.9, 8), (1.3, 62), (2.1, 62), (2.6, 8)), Index=4); head(h, 4+6*pulse(t, .1, 1.)+5*hit(t, 1.3, 2, 2.5), K(t, (0, -30), (.9, -30), (1.3, 4), (2.1, 4), (2.5, -24), (3, -20))+wob(t, 1, 3), wob(t, 2, 4))
    face = lambda t: dict(smile=K(t, (0, .4), (1.2, 1.)), open=.12+.16*max(0, math.sin(t*11))*pulse(t, .1, 1.0)+.35*pulse(t, 1.2, 2.2), browup=K(t, (0, .2), (1.2, .9), (2.4, .5)), squint=.25, blink=blinks(t, (.95, 2.4)), lookx=K(t, (0, -.6), (.9, -.6), (1.25, 0), (2.2, 0), (2.5, -.5)))
    person(face, pose, (.42, y, 0), -10); sky(rot=120); village(treeat=((4.6, 13, 6.4, 40), (-7, 18, 7, 160)), house=False); cottage((-1.3, 10.4, 0), 10); lawn(-2.6, 2.6, 2.6, 9.6, 110000, clear=((0, y, .55),)); craft((1.0, y+.55, 0), (0, 0, -30), [], None); model('standing_chalkboard_01', (-.28, y-.05, 0), 6, height=1.22); chalk((-.28, y-.05, 0), 6)
    goat((-.98, y-.62, 0), 66, nod=-10, neck=2, turn=6, mouth=.6, n=120000, act=lambda t: dict(idle(t, 2, .3), nod=K(t, (0, 4), (1.2, 2), (1.6, -8), (2.2, -8), (2.6, 2)), turn=K(t, (0, 0), (1.1, -4), (2.3, -4), (2.7, 6)), jaw=-8+15*pulse(t, 1.45, 2.15, .2)+3*math.sin(9*t))); shoot(lambda t: dict(look=(-.02, y, K(t, (0, .92), (3, .98))), az=K(t, (0, -2), (3, 5)), el=4, dist=K(t, (0, 5.9), (3, 5.3)), f=5.6))
def f4():
    T1 = 1.24; sink = lambda t: cur(t, (T1, -1.62), (1.42, -2.30), (1.72, -1.72), (2.1, -1.84), (2.5, -1.8)); zc = lambda t: (.49 if t < .12 else 1.32-.83*((.5-t)/.38)**2) if t < .5 else (1.32-5.37*(t-.5)**2 if t < T1 else sink(t))
    def pose(h, t): u = ease(t, .0, .35); a, b = math.sin(17*t), math.sin(17*t+2); arms(h, (.40+.10*u+.03*a, -.16+.10*a*u, 1.30+.48*u+.06*b), (-.40-.10*u+.03*b, -.10+.10*b*u, 1.28+.48*u+.06*a), (1, .3, .1), (-1, .3, .1), 8); head(h, K(t, (0, 6), (.4, -10), (.9, 22), (1.2, 26), (1.5, -12)), 10*math.sin(6*t), 8*math.sin(5*t))
    face = lambda t: dict(open=K(t, (0, .4), (.35, .9), (1.2, 1.), (1.4, .1), (1.7, .7)), browup=.9, browin=.9, eyewide=1-ease(t, 1.25, 1.35), blink=pulse(t, 1.27, 1.75, .06), smile=K(t, (0, .7), (.6, 0)))
    m = man(face, pose, drop=.18); wellset(frame=False); c = craft((0, .4, 1), (6, 27, 0), [], m); put(c, lambda t: (cur(t, (0, 1.24), (.12, 1.20), (.5, .60), (1., .05), (1.3, -.05), (2.5, .0)), .42, zc(t)), lambda t: (6*math.sin(2.2*t+.5), K(t, (0, -7), (.12, -10), (.55, 27), (1.2, 6), (1.45, -9), (1.8, 6), (2.2, 0)), 14*t))
    goat((-1.50, .50, .47), 88, nod=30, neck=34, legs=(-26, -10, 24, 14), n=80000, act=lambda t: dict(idle(t, 3, .2), nod=K(t, (0, -34), (.5, -40), (1.2, 4), (1.45, -14), (2, 0)), neck=K(t, (0, -20), (.5, -26), (1.15, 4), (1.4, -22), (2, -6)), earl=40*pulse(t, 1.2, 1.8), earr=40*pulse(t, 1.22, 1.8), blink=pulse(t, 1.28, 1.6, .08)))
    WAVE['rings'] = [(0, .42, T1, .17), (0, .42, T1+.42, .10)]; stream(640, lambda t: (.0, .42, WL), (0, 0, 3.5), ((.75, .45, .1), (2.1, 1.1, 2.6)), 1.0, .003, .021, 11, acc=G9, mat=foam(), burst=(T1-.02, .16), stretch=.5); stream(260, lambda t: (0, .42, WL-.35), (0, 0, -1.5), ((.8, .5, .3), (1.2, .6, 1.)), 1.1, .010, .05, 12, acc=(0, 0, .8), drag=3, burst=(T1, .2), top=WL-.02, wobble=.02)
    shoot(lambda t: dict(look=(K(t, (0, .16), (.45, .16), (1.1, -.26)), .4, cur(t, (0, .95), (.5, .92), (1.15, .25), (1.6, -.15), (2.4, -.2))+.03*hit(t, T1, 7, 6)), el=5, dist=7.3)); soak(WL, 0., **WELL)
    q4 = random.Random(8); an4 = [(k*math.tau/11+q4.uniform(-.2, .2), q4.uniform(.7, 1.2)) for k in range(11)]
    def crown(t):
        s = t-T1
        if not 0 < s < .62: return None
        g = 1-math.exp(-7*s); up_ = 2.5*s-4.9*s*s; return [([(.34*math.cos(a), .42+.30*math.sin(a), WL-.10), ((.38+.16*g)*math.cos(a), .42+(.33+.12*g)*math.sin(a), WL+.5*up_*k), ((.42+.34*g)*math.cos(a), .42+(.36+.24*g)*math.sin(a), WL+up_*k)], [.10*(1-s*.6), .06*(1-s), .014]) for a, k in an4]
    melt(crown, foam(), speed=2., voxel=.022)
def f5():
    push = lambda t: -.17*(pulse(t, .55, 1.0, .2)+pulse(t, 1.35, 1.8, .2)+1.2*pulse(t, 2.1, 2.6, .2)); zc = lambda t: WL-.50+.025*math.sin(2.1*t)+push(t)+.06*(hit(t, 1.0, 1.5, 3)+hit(t, 1.8, 1.5, 3)+hit(t, 2.6, 1.5, 2.5))
    def pose(h, t):
        d = push(t)/.17; e = ease(t, 2.75, 3.15); R = RIM(); arms(h, tuple(a*(1-e)+b*e for a, b in zip((.36, -.02, R+.02), (.44, -.30, R+.34))), tuple(a*(1-e)+b*e for a, b in zip((-.36, -.02, R+.02), (-.44, -.30, R+.34))), curl=30-18*e); HU.turn(h, 'Spine', -9*d, 0, 0); head(h, K(t, (0, 24), (2.5, 26), (2.9, -8), (4, -12))-7*d, K(t, (0, 6), (.5, 14), (1.2, -10), (2.6, 0), (3, 14))+wob(t, 1, 4), K(t, (2.8, 0), (3.2, 10)))
    face = lambda t: dict(browup=.7, browin=K(t, (0, .4), (2.8, 1)), pucker=.45*(1-ease(t, 2.7, 2.95)), eyewide=.4, squint=.8*pulse(t, .55, 2.6), open=.1+.35*pulse(t, 2.8, 3.8), frown=.5*ease(t, 2.8, 3.1), blink=blinks(t, (.45, 1.9, 2.75, 3.6)), looky=K(t, (0, .7), (2.7, .7), (2.95, -.7)), lookx=K(t, (2.7, 0), (3, .5)))
    m = man(face, pose, hidelegs=False); wellset(); c = craft((0, .40, WL-.50), (0, 4, 0), [], m, half=True); put(c, lambda t: (.03*math.sin(1.3*t), .40, zc(t)), lambda t: (0, 4*math.sin(1.7*t+.6)+3*hit(t, 1., 1.2, 2), 0)); goat((.80, 1.62, .46), -22, nod=36, neck=30, n=80000, act=lambda t: dict(idle(t, 4), nod=K(t, (0, -8), (.7, 4), (2.7, 4), (3.1, -10)), tilt=K(t, (2.7, 0), (3.1, 14)))); bubbles((0, .3, WL-1.05), (.9, .2, .6), 40, .004, .014, 5, top=WL-.02, lo=WL-2.6); stream(150, lambda t: (0, .3, zc(t)-.02), (0, 0, -.35), ((.6, .3, .02), (.5, .2, .3)), 1.2, .004, .018, 6, acc=(0, 0, .5), drag=3, top=WL-.03, when=(.5, 2.7))
    WAVE['rings'] = [(0, .4, a, .05) for a in (.6, 1.05, 1.45, 1.85, 2.2, 2.65)]; WAVE['a'] = 1.6; shoot(lambda t: dict(look=(.04, .4, -.72+.03*t), el=7, dist=K(t, (0, 6.), (4, 5.4)))); soak(WL, 0., **WELL)
def f7():
    def pose(h, t): e = pulse(t, 2.2, 3.7, .35); R = RIM(); mx = lambda a, b: tuple(p*(1-e)+q*e for p, q in zip(a, b)); arms(h, mx((.33, -.14, R+.05+.01*math.sin(2*t)), (.235, -.22, R+.24)), mx((-.33, -.14, R+.05), (-.235, -.22, R+.24)), curl=40-30*e); head(h, K(t, (0, -4), (.5, -16), (1.7, -15), (2.2, 8), (3.6, 8), (4, -8)), K(t, (0, 0), (2.1, 0), (2.4, 14), (2.7, -14), (3., 12), (3.3, -10), (3.6, 0))+wob(t, 1, 3), wob(t, 2, 4))
    face = lambda t: dict(browin=1., browup=.3, frown=.8, open=.2+.25*max(0, math.sin(8*t))*pulse(t, 2.3, 3.5), eyewide=.5, blink=blinks(t, (.4, 1.8, 3.5)), looky=K(t, (0, -.3), (.5, -.9), (1.7, -.9), (2.2, .6)))
    m = man(face, pose); sky(rot=120); LM[0] = lining_mat(.4); o = PT.stones(-7.4, .45, RW, RW+.26, 11, .24, True); o.data.materials.clear(); o.data.materials.append(LM[0]); SH.lathe([(RW+.12, -7.4), (RW+.12, .4)], photo('brown_mud_02', .8, '#2e2a26', .02), seg=64); n = 48; pts = [(0, 0, WL)]+[((RW+.05)*k/24*math.cos(a), (RW+.05)*k/24*math.sin(a), WL) for k in range(1, 25) for a in [math.tau*i/n for i in range(n)]]; F = [(0, 1+i, 1+(i+1) % n) for i in range(n)]+[(1+k*n+i, 1+(k+1)*n+i, 1+(k+1)*n+(i+1) % n, 1+k*n+(i+1) % n) for k in range(23) for i in range(n)]; flow(surface((pts, F), net=1., netsize=.4), ripple, 1, None, WL)
    c = craft((0, .30, -6.95), (0, 0, 0), [querns(), dome()], m); put(c, lambda t: (.015*math.sin(1.1*t), .30, -6.95+.02*math.sin(1.6*t)), lambda t: (1.2*math.sin(1.2*t), 1.5*math.sin(.9*t), 0)); goat((.05, 1.75, .42), 0, nod=40, neck=46, n=90000, scale=2.1, act=lambda t: dict(idle(t, 5), turn=16*math.sin(1.2*t), tilt=8*math.sin(.9*t))); bubbles((.5, .2, -4.3), (.8, .6, 1.8), 60, .006, .034, 7, top=WL-.05, lo=-6.3); stream(60, lambda t: (.30, .35, -5.9), (0, 0, .2), ((.06, .06, .05), (.15, .15, .1)), 3., .005, .022, 8, acc=(0, 0, .4), drag=2., wobble=.015); area((-.5, -1.15, -6.2), (0, .2, -5.5), 26, .4, '#e9fff8'); area((0, 0, -1.6), (0, .3, -7), 90, 1.6, '#c9fff0'); shoot(lambda t: dict(look=(0, .30, -5.22), el=-39, dist=K(t, (0, 1.63), (4, 1.50)), roll=1.5*math.sin(.5*t), lens=17, f=8)); soak(WL, None, near='#58c2b4', deep='#0a3f48', L=7.5, depth=6.)
def level(c, fn):
    """Water in the jars goes up and down: fn(t) 0..1 of the built height."""
    [put(o, None, None, lambda t: (1, 1, max(.03, fn(t)))) for o in c.children if o.name.startswith('jarwater')]
def f8():
    zc = lambda t: K(t, (0, -2.75), (.9, -2.80), (5.2, -3.62), (6, -3.68))
    def pose(h, t): p = .05*math.sin(9*t)*pulse(t, 3.1, 4.5); arms(h, K(t, (0, (.30, -.20, 1.42)), (.4, (.33, -.22, 1.50)), (1.4, (.33, -.22, 1.50)), (1.9, (.26, -.24, 1.34)), (4.6, (.26, -.24, 1.34)), (5.1, (.29, -.22, 1.56)), (6, (.29, -.22, 1.56))), (lambda q: (q[0], q[1], q[2]+p))(K(t, (0, (-.24, -.26, 1.36)), (1.5, (-.24, -.26, 1.38)), (1.9, (-.33, -.22, 1.50)), (2.8, (-.33, -.22, 1.50)), (3.1, (-.22, -.33, 1.40)), (4.5, (-.22, -.33, 1.36)), (5., (-.28, -.24, 1.52)), (6, (-.28, -.24, 1.54)))), curl=K(t, (0, 14), (4.6, 10)), cr=K(t, (0, 28), (2.8, 10), (3.1, 45), (4.5, 45), (5, 10))); head(h, K(t, (0, 8), (.5, 14), (2.8, 14), (3.1, 6), (6, 2))+3*math.sin(9*t)*pulse(t, 3.1, 4.5), K(t, (0, 10), (.5, 34), (1.4, 32), (1.9, -34), (2.8, -32), (3.2, 0))+wob(t, 1, 3), wob(t, 2, 5))
    face = lambda t: dict(smile=K(t, (0, .5), (3, .6), (5, 1.)), open=.08+.3*max(0, math.sin(9*t))*pulse(t, 3.1, 4.5)+.2*ease(t, 4.8, 5.2), browup=K(t, (0, .7), (3, .3), (5, .7)), eyewide=.5*pulse(t, .3, 2.9), blink=blinks(t, (.35, 1.65, 3., 4.6, 5.6)), lookx=K(t, (0, .2), (.4, .7), (1.4, .7), (1.8, -.7), (2.8, -.7), (3.1, 0)), looky=K(t, (0, .4), (2.8, .5), (3.1, 0)))
    m = man(face, pose); wellset(tree=()); c = craft((0, .72, -3), (0, 0, 0), [jars(.92), dome()], m); put(c, lambda t: (.02*math.sin(.9*t), .72, zc(t)), lambda t: (0, 1.6*math.sin(1.1*t), 2*math.sin(.6*t))); level(c, lambda t: .05+.95*ease(t, .3, 5.2)**.8)
    [stream(90, lambda t, s=s: (s*.60, .72, zc(t)+.76), (0, 0, .25), ((.03, .03, .02), (.12, .12, .1)), 2.6, .005, .020, 8+s, acc=(0, 0, .42), drag=2., top=WL, when=(.4, 5.2), wobble=.012) for s in (1, -1)]; rays((-.7, .5), WL, -6); a = area((0, -3., -1.6), (0, .7, -2.1), 70, 1., '#f2fff8'); put(a, lambda t: (0, -3, zc(t)+1.4)); shoot(lambda t: dict(look=(0, .6, K(t, (0, -2.35), (.8, -2.38), (5.6, -2.92), (6, -2.94))), el=4, dist=K(t, (0, 4.9), (6, 4.5)))); soak(WL, 0., **WELL)
def f9():
    zc = lambda t: K(t, (0, -3.55), (.8, -3.56), (4.3, -2.72)); st = lambda t: .5-.5*math.cos(math.tau*1.25*max(0, t-.15)); T_ = .11
    def pose(h, t): s = st(t); arms(h, (.10, -.30, RIM()+.18+T_*s), (-.10, -.30, RIM()+.18+T_*s), (.7, .5, -.9), (-.7, .5, -.9), curl=62); HU.turn(h, 'Spine', 7*(1-s), 0, 0); arms(h, (.10, -.30, RIM()+.18+T_*s), (-.10, -.30, RIM()+.18+T_*s), (.7, .5, -.9), (-.7, .5, -.9), curl=62); head(h, 4+8*(1-s), K(t, (0, 0), (1.4, 0), (1.8, 26), (2.5, 26), (2.9, 0)), 4*math.sin(3.9*t))
    face = lambda t: dict(smile=.5+.5*ease(t, 2.6, 3.2), open=.25+.45*st(t), squint=.8*(1-st(t))+.2, browdn=.4*(1-ease(t, 2.6, 3)), browup=.6*ease(t, 2.6, 3), blink=blinks(t, (1.5, 2.7)), lookx=K(t, (1.4, 0), (1.7, .6), (2.5, .6), (2.8, 0)))
    m = man(face, pose); wellset(tree=()); pm = model('tire_pump', (0, -.24, DH-.30), 0, height=.50); rb = solid('#17171a', .6); c = craft((0, .72, -3), (0, 0, 0), [jars(.92), dome(), [SH.tube([(s*.05, -.22, DH-.10), (s*.20, -.32, DH+.02), (s*.42, -.20, DH+.06), (s*.60, -.02, DH-.06), (s*.60, 0, .70)], .013, rb) for s in (1, -1)]], m); pm.parent = c; put(c, lambda t: (.02*math.sin(.9*t), .72, zc(t)+.012*math.sin(math.tau*1.25*t)), lambda t: (0, 2.*math.sin(1.3*t), 1.5*math.sin(.7*t)))
    bpy.context.view_layer.update(); po = pm.children[0]; po.data = po.data.copy(); X = np.array([v.co for v in po.data.vertices]); mw = np.array(po.matrix_local if po.parent else po.matrix_world); L = np.array([pm.matrix_world.inverted() @ po.matrix_world @ v.co for v in po.data.vertices]); up = (np.array((pm.matrix_world.inverted() @ po.matrix_world).to_3x3().inverted() @ V((0, 0, 1)))); hz = L[:, 2]*pm.scale[0] > .476
    rod = SH.cyl(.007, 1., M('steel'), (0, 0, .5)); rod.data.transform(CO.Matrix.Translation((0, 0, .5))); rod.location = (0, -.225, DH-.30+.46); rod.parent = c
    def lift(t): Y = X.copy(); Y[hz] += up*(T_*st(t)/pm.scale[0]); po.data.vertices.foreach_set('co', Y.astype('f4').ravel()); po.data.update(); rod.scale = (1, 1, .03+T_*st(t))
    on(lift, False); level(c, lambda t: 1-.93*ease(t, .4, 3.9)); [stream(230, lambda t, s=s: (s*.60+.02*math.sin(.9*t), .72, zc(t)+.10), (0, 0, -1.9), ((.14, .12, .04), (.55, .45, .8)), 1.5, .006, .046, 9+s, acc=(0, 0, .75), drag=4., top=WL, when=(.3, 3.95), wobble=.02) for s in (1, -1)]
    rays((-.7, .5), WL, -6); a = area((0, -3., -1.6), (0, .7, -2.1), 70, 1., '#f2fff8'); put(a, lambda t: (0, -3, zc(t)+1.4)); shoot(lambda t: dict(look=(0, .6, K(t, (0, -2.86), (.8, -2.86), (4.3, -2.18))), el=4, dist=K(t, (0, 4.5), (4, 4.8)))); soak(WL, 0., **WELL)
def f10():
    zc = lambda t: cur(t, (0, -2.75), (.16, -2.2), (.34, -1.2), (.62, .35), (.95, 1.08), (1.25, 1.22), (1.6, 1.02), (2, .55)); T0_ = .20
    def pose(h, t): u = ease(t, .25, .62); w = math.sin(10*t)*ease(t, .7, 1.); arms(h, (.34+.16*u+.05*w, -.20+.15*u, 1.40+.44*u), (-.34-.16*u+.05*w, -.20+.15*u, 1.40+.44*u-.03*w), (1, .3, .1), (-1, .3, .1), 10); head(h, K(t, (0, 14), (.6, -14), (1.4, -8), (2, 10)), 9*math.sin(5*t), 6*math.sin(4*t))
    face = lambda t: dict(smile=1., open=K(t, (0, .1), (.5, .7), (1.2, .5), (1.8, .75)), browup=.6, squint=.25*(1-ease(t, 1.4, 1.8)), eyewide=.5*ease(t, 1.4, 1.8), blink=pulse(t, .12, .42, .05))
    m = man(face, pose, drop=.18); wellset(frame=False); c = craft((.05, .55, 1.05), (0, -9, 0), [jars(0)], m); put(c, lambda t: (.05, .55, zc(t)), lambda t: (3*math.sin(3*t), K(t, (0, 2), (.6, -5), (1.3, -12), (2, -4)), 10*t-8)); wt = watery('#d4eef0', .42); q = random.Random(5); an = [(k*math.tau/13+q.uniform(-.2, .2), q.random(), q.random()) for k in range(13)]
    def jet(t):
        if t < T0_+.03: return None
        g = ease(t, T0_, .75); f = ease(t, 1.45, 2.3); top = max(WL+.12, zc(t)+.10-.55*f); h = top-WL; C_ = [([(0, 0, WL-.12), (.04, 0, WL+h*.33), (-.02, 0, WL+h*.66), (.03, 0, top)], [.70-.05*f, .54-.12*f, .43-.12*f, .36-.12*f])]
        for a, r1, r2 in an: s = .30+.70*g; dn = -.55*f-.9*f*f; C_.append(([(.28*math.cos(a), .24*math.sin(a), top-.45*min(1, h)), ((.28+.27*s)*math.cos(a), (.24+.21*s)*math.sin(a), top+(-.10+.28*r1)*s+dn*.5), ((.30+.50*s+.2*f)*math.cos(a), (.25+.36*s+.15*f)*math.sin(a), top+(-.22+.38*r2)*s+dn)], [.12, .07*(1-.4*f), .016]))
        return C_
    melt(jet, wt, (.02, .55, 0))
    WAVE['rings'] = [(.05, .55, T0_+.05, .20), (.05, .55, 1.5, .10)]; WAVE['a'] = 2.5
    stream(620, lambda t: (.05, .5, max(WL, zc(t)-.05)), (0, 0, 1.7), ((1.0, .7, .3), (2.2, 1.4, 2.0)), 1.05, .004, .024, 10, acc=(0, 0, -8), mat=foam(), when=(T0_, 1.6), stretch=.35); stream(420, lambda t: (0, .5, WL), (0, 0, 3.), ((1.4, .7, .1), (2., 1.2, 2.)), 1.1, .004, .03, 11, acc=G9, mat=foam(), burst=(T0_, .5), stretch=.4); stream(260, lambda t: (.05, .5, WL-.3), (0, 0, -.8), ((1.2, .7, .5), (1., .6, 1.)), 1.3, .008, .045, 12, acc=(0, 0, .8), drag=3, top=WL-.02, wobble=.02)
    hop = lambda t: max(0, math.sin(math.pi*(t-.42)/.36)) if .42 < t < .78 else 0; g = goat((-1.60, .62, .46), 66, nod=-16, neck=-14, turn=12, mouth=.9, legs=(-10, 12, 6, -4), n=90000, act=lambda t: dict(idle(t, 6, .3), nod=K(t, (0, 20), (.3, 14), (.6, -4), (1.3, -6), (2, 8)), neck=K(t, (0, 16), (.4, 0), (2, 6)), jaw=-14*(1-ease(t, .45, .6)), legs=(12*hop(t), -16*hop(t), -14*hop(t), 12*hop(t)), earl=30*pulse(t, .4, 1.), earr=30*pulse(t, .4, 1.))); put(g, lambda t: (-1.52-.10*ease(t, .42, .78), .62, .46+.13*hop(t)))
    shoot(lambda t: dict(look=(-.05, .5, K(t, (0, .35), (.25, .4), (1., 1.0), (2, .9))), el=2, dist=K(t, (0, 6.9), (2, 7.3)))); soak(WL, 0., **WELL)
def f11():
    z = -2.75; X = lambda t: cur(t, (0, .62), (.4, .54), (4, -.40)); hv = lambda t: .05*math.sin(1.5*t)
    def pose(h, t): arms(h, K(t, (0, (.33, -.22, 1.44)), (1.4, (.33, -.22, 1.46)), (1.8, (.32, -.24, 1.30)), (2.6, (.32, -.24, 1.42)), (4, (.32, -.24, 1.38))), (lambda q: (q[0]+.03*math.sin(8*t), q[1], q[2]+.03*math.sin(8*t+1)))(K(t, (0, (-.24, -.34, 1.60)), (1.6, (-.24, -.34, 1.60)), (2.1, (-.30, -.28, 1.40)), (3, (-.26, -.33, 1.58)))), curl=30, cr=8); head(h, wob(t, 1, 5), K(t, (0, -40), (1.2, -42), (1.7, 30), (2.5, 34), (3., -30))+wob(t, 3, 4), 5*math.sin(2*t))
    face = lambda t: dict(smile=1., open=.35+.25*math.sin(5*t), browup=.5, squint=.25, blink=blinks(t, (1.45, 2.8)), lookx=K(t, (0, -.4), (1.3, -.4), (1.7, .5), (2.6, .5), (3, -.4)))
    m = man(face, pose); sky(rot=60); s_ = sea(0, 6.2, .07, L=15, wide=14, under=True); fn = PT.fan(); bl = [o for o in fn.children if o.name.startswith('blade')]; a0 = [o.rotation_euler.z for o in bl]; on(lambda t: [setattr(o.rotation_euler, 'z', a+math.tau*2.7*t+.9*t*t) for o, a in zip(bl, a0)]); fn.location = (.86, 0, .42); fn.rotation_euler = (0, math.radians(90), math.radians(-30)); fn.scale = (1.25,)*3; bs = []; wl = photo('wood_peeling_paint_weathered', 1.4, '#c9a26a', .001, rough=.5)
    for a, yy in ((62, -.40), (118, -.40)):
        b = PT.bat(); b.location = ((.20 if a > 90 else -.26), yy-.03, .40); b.rotation_euler = (math.radians(35), 0, math.radians(90-a)); b.scale = (1.3,)*3; bs.append(b); [c.data.materials.__setitem__(0, wl) for c in b.children if c.name.startswith('bat')]; put(b, None, lambda t, a=a: (35+16*math.sin(3.1*t)*(1 if a > 90 else -1), 0, 90-a+9*math.sin(3.1*t+1)))
    c = craft((.02, 1.3, z), (0, -5, 0), [fn, SH.cyl(.03, .5, solid('#8d9297', .3, 1), (.58, 0, .42), (0, 90, 0)), bs, dome()], m); put(c, lambda t: (X(t), 1.3, z+hv(t)), lambda t: (0, -5+3*math.sin(1.2*t), -10*math.sin(.9*t)))
    stream(460, lambda t: (X(t)+1.0, 1.2, z+.42+hv(t)), (1.5, -.4, 0), ((.12, .3, .4), (.45, .45, .5)), 1.9, .006, .034, 11, acc=(0, 0, .30), drag=2., wobble=.015)
    DX = -.64; bob = lambda t: .035*math.sin(1.9*t)+.02*math.sin(3.1*t+1); ty = model('old_tyre', (0, 0, 0), 0); k_ = 1.50/max(ty['size']); ty.scale = (k_,)*3; ty.rotation_euler = (0, 0, 0); bpy.context.view_layer.update(); tc = ty.children[0]; bb = [ty.matrix_world.inverted() @ tc.matrix_world @ V(x) for x in tc.bound_box]; mid = sum(bb, V())/8; ty.rotation_euler = (math.radians(90), 0, 0); raft = empty((0, 0, 0), 'raft'); ty.parent = raft; ty.location = -(Euler((math.radians(90), 0, 0)).to_matrix() @ (mid*k_)); put(raft, lambda t: (X(t)+DX+.10*math.sin(.8*t), 1.25, -.09+bob(t)), lambda t: (4*math.sin(1.7*t), 3+4*math.sin(1.4*t+.7), 6*math.sin(.6*t)))
    g = goat((0, 0, 0), 0, nod=30, neck=26, turn=10, n=90000, act=lambda t: dict(idle(t, 7), nod=6*math.sin(1.1*t), legs=tuple(13*math.sin(5*t+p) for p in (0, 3.1, 1.6, 4.7)))); g.parent = raft; g.location = (0, .05, -.14); g.rotation_euler.z = math.radians(-62)
    a_, b_ = V((X(0)+DX+.02, 1.25, -.16)), V((X(0), 1.3, z+1.66)); rp = hemp(a_, b_, .02, .010); R0 = np.array([v.co for v in rp.data.vertices]); u_ = np.clip((R0-np.array(a_)) @ np.array(b_-a_)/(b_-a_).length_squared, 0, 1)[:, None]
    def tow(t): A = V((X(t)+DX+.10*math.sin(.8*t)+.02, 1.25, -.16+bob(t))); B = V((X(t), 1.3, z+hv(t)+1.66)); rp.data.vertices.foreach_set('co', (R0+np.array(A-a_)*(1-u_)+np.array(B-b_)*u_).astype('f4').ravel()); rp.data.update()
    on(tow, False); [nemo(*a) for a in (((-1.9, 2.5, z+.35), (0, 0, 82), .9, 0, .40), ((-1.5, 1.0, z-.55), (0, 0, 82), .7, 1, .34), ((1.35, .9, z-.75), (0, 0, 96), .8, 0, .22), ((-.4, 2.2, z+1.6), (0, 0, 80), .9, 2, .42), ((-.85, 2.5, z+1.8), (0, 0, 84), .8, 2, .42))]; rays((-2, -.6, 1), -.2, -6, 2.6, .3, 1., .05); a = area((-.8, -3.4, z+1.6), (0, 1.3, z+1), 60, 1., '#eefcff'); put(a, lambda t: (X(t)-.8, -3.4, z+1.6)); shoot(lambda t: dict(look=(.1, 1.1, K(t, (0, -1.66), (4, -1.72))), el=3, dist=7.5)); soak(**s_)
HITS = (.62, 1.42, 2.2)
def f12():
    z = -6.6; T_ = HITS; kn = lambda t: sum(hit(t, a, 2.6, 5) for a in T_); zc = lambda t: z-.07*sum(ease(t, a, a+.25) for a in T_)-.03*kn(t); cr = lambda t: .05+sum(k*ease(t, a, a+.16) for k, a in zip((.34, .36, .42), T_))+.07*kn(t)
    def pose(h, t): u = ease(t, .4, .75); a = .02*math.sin(23*t)*u; arms(h, (.30-.03*u, -.18+.08*u, 1.42+.20*u-.05*kn(t)+a), (-.30+.03*u, -.18+.08*u, 1.42+.20*u-.05*kn(t)-a), curl=16-10*u); head(h, K(t, (0, -4), (.5, -14), (.8, 12), (1.2, -8), (1.6, 14), (2., -6), (2.4, 16), (4, 10)), K(t, (0, 0), (2.6, 0), (2.9, 18), (3.3, -18), (3.8, 6)), 5*kn(t))
    face = lambda t: dict(open=K(t, (0, .1), (.7, .6), (1.4, .5), (2.3, .9)), browin=1., browup=.4, eyewide=1-blinks(t, (.64, 1.44, 2.22, 3.1)), blink=blinks(t, (.64, 1.44, 2.22, 3.1)), frown=.6*ease(t, .6, .9), looky=K(t, (0, -.6), (.55, -.9), (.8, .2), (1.3, -.8), (1.6, .2), (2.1, -.8), (2.5, .4)))
    m = man(face, pose, drop=.33, hidelegs=True); s_ = deepset(); c = craft((0, 1.3, z), (0, 3, 0), [dome()], m, crush=1e-9); put(c, lambda t: (0, 1.3, zc(t)), lambda t: (0, 3*math.sin(1.1*t)+3*kn(t), 0)); dm = next(o for o in c.children if o.type == 'MESH' and len(o.data.vertices) > 9000 and o.name.startswith(('drum', 'mesh', 'Mesh'))) if any(o.name.startswith('drum') for o in c.children) else max((o for o in c.children if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); X_ = np.array([v.co for v in dm.data.vertices]); an, zz, rr = np.arctan2(X_[:, 1], X_[:, 0]), X_[:, 2]/DH, np.hypot(X_[:, 0], X_[:, 1])+1e-6; w = np.sin(np.clip(zz, 0, 1)*math.pi)**.7; D_ = -w*(.10+.075*np.sin(3*an+5*zz)+.05*np.sin(5*an-9*zz)+.035*np.sin(17*zz+2*an))*np.minimum(1, rr/.2)
    def crushed(t): Y = X_.copy(); d = D_*cr(t); Y[:, 0] += X_[:, 0]/rr*d; Y[:, 1] += X_[:, 1]/rr*d; dm.data.vertices.foreach_set('co', Y.astype('f4').ravel()); dm.data.update()
    on(crushed, False); w = watery(); B_ = ((.02, 1.66, 0, 28, 1.05), (.0, 2.66, 4, -32, .92), (.05, 3.54, -4, 24, .78))
    for i, (a, b, c_, r, h) in enumerate(B_):
        e = elephant((a, 1.35, z+b), (0, c_, r), h, w); s0 = e.scale[0]; t0 = T_[i]
        put(e, lambda t, a=a, b=b, t0=t0, i=i: (a+.012*math.sin(1.3*t+i), 1.35, z+b+(zc(t)-z)+(3.6*(1-min(1, max(0, (t-t0+.75)/.75))**1.6))+.05*sum(max(0, hit(t, q, 2.6, 5)) for q in T_[i+1:])*(1+i*.3)), lambda t, c_=c_, r=r, i=i, t0=t0: (3*math.sin(1.1*t+i), c_+2.5*math.sin(1.4*t+2*i)+7*(1-ease(t, t0-.7, t0)), r), lambda t, s0=s0, t0=t0, i=i: (lambda k: (s0*(1+.10*k), s0*(1+.10*k), s0*(1-.17*k)))(max(-.6, hit(t+.04, t0, 2.3, 4)+.6*sum(hit(t, q, 2.3, 4) for q in T_[i+1:]))))
        stream(70, lambda t, a=a, b=b: (a, 1.3, z+b+.04), (0, 0, .2), ((.7, .4, .05), (1.1, .5, .3)), 1.3, .006, .03, 20+i, acc=(0, 0, .5), drag=2.5, burst=(t0, .1), wobble=.02)
    bubbles((0, 1., z+1.2), (2.2, .4, 1.6), 80, .006, .03, 12, top=z+6, lo=z-3); drift((0, 0, z+2), 260); area((-1.6, -3.6, z+3.4), (0, 1.3, z+1.4), 260, 1.6, '#e6f4ff'); area((.5, -.6, z+1.5), (0, 1.3, z+1.25), 26, .5, '#ffe6c8'); shoot(lambda t: dict(look=(.02*kn(t), 1.2, K(t, (0, z+1.75), (2.4, z+2.05))+.03*kn(t)), el=1, dist=K(t, (0, 6.9), (2.4, 7.4), (4, 7.2)))); soak(**s_)
def drift(c, n):
    """Tiny grains that hang in deep water and slowly drift."""
    a = set(bpy.data.objects); snow(c, n); obs = [o for o in bpy.data.objects if o not in a]; P0 = np.array([o.location for o in obs]); ph = np.arange(len(obs))*1.7
    def f(t): X = P0+np.array([.05, 0, -.03])*t; X[:, 0] += .03*np.sin(.7*t+ph); X[:, 2] += .03*np.cos(.6*t+ph); [setattr(o, 'location', x) for o, x in zip(obs, X)]
    on(f)
def f13():
    z = -6.0; T_ = (.55, 1.25, 2.05, 3.25); kn = lambda t: sum(hit(t, a, 3, 7) for a in T_); zc = lambda t: z-.018*kn(t)+.012*math.sin(1.4*t)
    def pose(h, t): kk = .045*max(0, math.sin(15*t))*pulse(t, .1, 1.); arms(h, (.30, -.24, 1.06), K(t, (0, (-.34+kk, -.30, 1.32)), (.95, (-.34+kk, -.30, 1.32)), (1.25, (-.27, -.38, 1.44)), (2, (-.27, -.38, 1.46))), curl=30, cr=K(t, (0, 60), (.95, 60), (1.25, 62))); HU.fingers(h, 'Right', 62, Thumb=K(t, (.9, 40), (1.2, -20))); head(h, K(t, (0, 2), (.9, -8), (1.3, 0)), K(t, (0, -26), (.7, -22), (1.05, 0))+wob(t, 1, 3), 5+3*math.sin(3*t))
    face = lambda t: dict(smile=1., open=.2+.25*pulse(t, .9, 1.9), squint=.35, browup=.3+.4*pulse(t, .9, 1.7), blink=blinks(t, (.85, 1.7)), lookx=K(t, (0, -.5), (.8, -.3), (1.05, 0)))
    m = man(face, pose, drop=.42, hidelegs=False); s_ = deepset(); g = group(steelball()+[m], name='ball'); m.location = (0, .12, -1.36); put(g, lambda t: (0, 1.5, zc(t)), lambda t: (0, 1.2*math.sin(1.2*t), 0)); w = watery(); up = lambda t, i: sum(.17*max(0, math.sin(math.pi*(t-a+.40+.0*i)/.40)) if a-.40 < t < a else 0 for a in T_)*(1+.45*i)
    for i, (a, b, c_, r, hh) in enumerate(((.02, .97, 0, 28, 1.10), (.0, 2.02, 4, -32, .95), (.05, 2.92, -4, 24, .80))): e = elephant((a, 1.5, z+b), (0, c_, r), hh, w); s0 = e.scale[0]; put(e, lambda t, a=a, b=b, i=i: (a, 1.5, z+b+up(t, i)+zc(t)-z), lambda t, c_=c_, r=r, i=i: (2*math.sin(1.7*t+i), c_+3*math.sin(2.2*t+2*i), r), lambda t, s0=s0: (lambda k: (s0*(1+.09*k), s0*(1+.09*k), s0*(1-.15*k)))(max(-.5, kn(t))))
    bubbles((0, 1., z+.4), (2.6, .4, 2.2), 60, .006, .03, 12, top=z+5, lo=z-3); drift((0, 0, z+2), 260); [stream(60, lambda t: (0, 1.4, z+1.), (0, 0, .15), ((1., .4, .05), (1.2, .5, .2)), 1.1, .005, .024, 30+i, acc=(0, 0, .5), drag=2.5, burst=(a, .08), wobble=.02) for i, a in enumerate(T_)]; area((0, .95, z+.45), (0, 1.55, z+.1), 34, .3, '#ffdcae'); area((-1.6, -3.6, z+3.), (0, 1.3, z+.6), 190, 1.6, '#eef6ff'); shoot(lambda t: dict(look=(0, 1.2, z+1.05+.02*kn(t)), el=1, dist=K(t, (0, 7.5), (4, 6.6)))); soak(**s_)
def f14():
    z = -2.9; X = lambda t: cur(t, (0, 2.6), (1, 1.55), (2.5, .35), (4, -.45)); bob = lambda t: .05*math.sin(1.3*t)
    def pose(h, t): w = math.sin(9*t); arms(h, K(t, (0, (.30, -.20, 1.10)), (2.6, (.30, -.20, 1.10)), (3, (.34, -.28, 1.30))), (-.42+.07*w, -.24, 1.66), curl=30, cr=6); HU.aim(h, 'LeftUpLeg', (.10, -.03, -1)); HU.aim(h, 'RightUpLeg', (-.10, .02, -1)); head(h, wob(t, 1, 5), 4+K(t, (0, -14), (2, 6), (4, 12)), 6*math.sin(2.1*t))
    face = lambda t: dict(smile=1., open=.45+.12*math.sin(6*t), browup=.5, squint=.25, blink=blinks(t, (.9, 2.4, 3.6)))
    h = person(face, pose, (-.62, -.38, -.80), 4, .85); sky(rot=60); s_ = sea(0, 8.5, .09, L=22, wide=16, under=True); s_['near'] = '#45a9b8'; ts = PT.trucksub(); [o.data.materials.__setitem__(i, truckpaint(o.data.materials[i], True)) for o in ts.children if o.type == 'MESH' for i in range(len(o.data.materials)) if o.name.startswith(('hull', 'tower', 'plate', 'box'))]
    [bpy.data.objects.remove(c) for c in list(ts.children) if c.name.startswith('ball') and c.location.x < -1.7]; aged(ts); g = goat((0, 0, 0), 0, nod=0, n=70000, mouth=.4, act=lambda t: dict(idle(t, 8), jaw=10*pulse(t, 1.6, 2.4)+3*math.sin(9*t))); G = empty((0, 0, 0), 'ship'); ts.parent = G; h.rig.parent = G; g.parent = G; g.location = (1.03, -.44, -.62); g.rotation_euler.z = math.radians(8); g.scale = (.92,)*3; ls = [area((-.5, -.85, .72), (-.62, -.35, 0), 11, .3, '#ffdcae'), area((1.05, -.85, .45), (1.02, -.4, .1), 9, .2, '#ffdcae')]; [setattr(a, 'parent', G) for a in ls]
    bl = [o for o in ts.children if o.name.startswith('pb')]; hub = empty((2.58, 0, 0), 'hub'); bpy.context.view_layer.update()
    for o in bl: mw = o.matrix_world.copy(); o.parent = hub; o.matrix_parent_inverse = hub.matrix_world.inverted(); o.matrix_world = mw
    hub.parent = ts; put(hub, None, lambda t: (360*1.3*t, 0, 0)); put(G, lambda t: (X(t)-.10, 2.3, z+bob(t)), lambda t: (1.5*math.sin(1.1*t), 1.6*math.sin(.9*t+.5), -9+3*math.sin(.6*t))); stream(300, lambda t: (X(t)+2.6, 2.0, z+bob(t)), (1.5, -.2, 0), ((.2, .6, .7), (.6, .6, .6)), 2., .008, .045, 14, acc=(0, 0, .35), drag=1.2, wobble=.02); bubbles((0, 1.5, z), (4, .5, 2.5), 60, .006, .03, 15, top=-.1, lo=-7)
    [nemo((a, .9, z+b), (0, 0, r), s, kd, v) for a, b, r, s, kd, v in ((-1.9, 1.8, -75, 1.2, 0, -.10), (-1.55, 2.15, -80, .9, 0, -.12), (1.95, -2.0, 85, 1.1, 1, .30), (.9, 2.0, 70, 1.1, 1, .28), (-1.2, -2.2, 80, 1.0, 2, .22))]; rays((-3, -1, 1, 2.6), -.2, -8, 3.4, .4, 1.2, .05); area((-2, -4.5, z+2.5), (0, 1.6, z), 260, 2., '#fff6e6'); shoot(lambda t: dict(look=(K(t, (0, .35), (4, 0)), 1.6, z+K(t, (0, .2), (4, .38))), el=3, dist=K(t, (0, 11.2), (4, 10.4)))); soak(**s_)
def aged(ts):
    """The painted submarine has been at sea for years: dull rings, rivets, dents, a patch, old tyres as fenders."""
    dull = {}
    for o in list(ts.children):
        if o.type != 'MESH' or not o.data.materials or o.data.materials[0] is None: continue
        c = o.data.materials[0].get('col')
        if c and o.name.startswith(('ring', 'tube', 'cyl', 'ball', 'pb', 'nameplate')): dull.setdefault(c, solid({'#ffd023': '#b08a2c', '#0f8f4d': '#2c5f43', '#d11f3a': '#7f2a28', '#f7e02a': '#b9a53a'}.get(c, c), .55, .25 if c == '#ffd023' else 0, 0, .95, .004)); o.data.materials[0] = dull[c]
    h = next(o for o in ts.children if o.name.startswith('hull')); tx = bpy.data.textures.new('dent', 'CLOUDS'); tx.noise_scale = .55; d = h.modifiers.new('dent', 'DISPLACE'); d.texture = tx; d.strength = .07; d.mid_level = .5; iron = photo('rusty_painted_metal', .35, '#6e4028', .003, rough=.8, con=.8); S_ = [(-2.1, .72), (-1.5, .98), (-.8, 1.08), (.6, 1.08), (1.5, .85), (2.2, .45)]; rad = lambda x: float(np.interp(x, [a for a, b in S_], [b for a, b in S_]))
    for x in (-1.72, .36, 1.62):                                            # welded frames with rivets
        r = rad(x)+.012; st = SH.tube([(x, -r*math.cos(a), r*math.sin(a)) for a in np.linspace(-1.2, 1.3, 26)], .016, iron); st.parent = ts
        for a in np.linspace(-1.1, 1.2, 15):
            for dx in (-.05, .05): q = rad(x+dx)+.004; b = SH.ball(.014, iron, (x+dx, -q*math.cos(a), q*math.sin(a)), seg=10); b.parent = ts
    for x, z_ in ((-1.62, -.30), (.27, -.52), (1.72, -.22)):
        k = .50; t = model('old_tyre', (0, 0, 0), 0); t.scale = (k/max(t['size']),)*3; r = rad(x); t.parent = ts; t.location = (x, -math.sqrt(max(.01, r*r-z_*z_))-.10, z_-k/2); a0 = V((x, -math.sqrt(max(.01, r*r-.35**2))-.03, .42)); q = hemp(tuple(a0), (x, t.location.y, z_+k/2-.03), .0, .012); q.parent = ts
def f15():
    z = -4.; R = .56
    def pose(h, t):
        e = pulse(t, 1.1, 2.7, .4); w = .045*math.sin(7*t)*e; HU.reach(h, 'Left', K(t, (0, (.38, -.34, 1.50)), (3.0, (.38, -.34, 1.50)), (3.4, (.24, -.52, 1.54)), (4.4, (.24, -.54, 1.54)), (4.9, (.38, -.34, 1.50))), (1, .1, -.8)); HU.fingers(h, 'Left', K(t, (0, 60), (3.0, 60), (3.4, 12), (4.4, 12), (4.9, 60)), Index=K(t, (3.0, 60), (3.4, 2), (4.4, 2), (4.9, 60)))
        HU.reach(h, 'Right', K(t, (0, (-.25, -.17, 1.02)), (.9, (-.25, -.17, 1.02)), (1.4, (-.115+w, h.eye[1]-.055, h.eye[2]-.035)), (2.4, (-.115+w, h.eye[1]-.055, h.eye[2]-.035)), (2.9, (-.25, -.17, 1.02))), (-.35, -.55, -.8)); HU.fingers(h, 'Right', 14); head(h, K(t, (0, 4), (1.2, 10), (2.6, 4), (3.2, -2), (5, 0), (5.4, 8), (7, 10))+wob(t, 1, 3), K(t, (0, 14), (1, 8), (2.8, 10), (3.3, 0), (4.5, -4), (5., 10), (5.6, 4), (6.2, -12), (7, -10))+wob(t, 2, 3), K(t, (0, 3), (3.3, -8), (4.6, -8), (5.2, 4))+wob(t, 3, 3))
    VO = loud()
    face = lambda t: dict(pucker=.35*(1-pulse(t, 3.1, 4.6)), browin=.9, browup=K(t, (0, .4), (3.2, .9), (4.8, .9), (5.4, .3)), blink=max(.22, blinks(t, (.7, 2.75, 3.3, 5.0, 6.2)), .9*pulse(t, 1.5, 2.4, .2)), open=.10+.75*VO(REAL[0]), smile=.5*pulse(t, 3.2, 4.7)+.3*ease(t, 6.2, 6.8), frown=.5*pulse(t, 5.2, 6.4), lookx=K(t, (0, .2), (3.2, 0), (4.7, 0), (5.2, .1), (6, -.5)), looky=K(t, (0, 0), (4.8, 0), (5.2, .7), (6, .3)))
    h = person(face, pose, (.12, .44, z-1.50), 0, pants=True); sky(rot=60, power=.8); s_ = sea(-9, 15, .10, cut=False, floor=False, L=16., near='#3a9fb0', deep='#063246', netsize=.7); cabin(z, R); sweat(h); area((.25, .55, z+.62), (.05, .42, z), 15, .25, '#ffce94'); area((-.35, .30, z+.42), (-.05, .55, z), 7, .2, '#ffe0b8'); area((-.6, 1.2, z+.5), (.2, 1.7, z), 26, .3, '#ffd9a8'); area((-1., -2.6, z+1.2), (0, 0, z), 60, 1.2, '#e6f8ff')
    bpy.context.view_layer.update(); hb = h.rig.pose.bones[h.mx+'Head']; HM_ = h.rig.matrix_world @ hb.matrix; W_ = [(o, HM_.inverted() @ o.matrix_world) for o in bpy.data.objects if o.name.startswith('ball') and o.data.materials and o.data.materials[0] and o.data.materials[0].name.startswith('bodywater') and o.dimensions.length < .02]; print('SWEAT', len(W_))
    on(lambda t: [setattr(o, 'matrix_world', (h.rig.matrix_world @ hb.matrix) @ m) for o, m in W_], False); fall = [(o, V((q, .28, z+.02)), t0) for o, q, t0 in ()]
    goat((-.35, .92, z-.88), 12, nod=2, turn=8, mouth=.25, n=120000, act=lambda t: dict(idle(t, 9, .4), turn=K(t, (0, -4), (.8, -4), (1.3, -16), (2.6, -16), (3.4, 16), (4.7, 16), (5.2, -6))+wob(t, 1, 3), jaw=5+5*math.sin(5.5*t), nod=K(t, (0, 4), (3, 4), (3.4, -4), (5.4, 6)), blink=max(.25, blinks(t, (1.3, 3.8, 5.6)))))
    sh = lambda t, a: 15*math.sin(13*t)*pulse(t, a, a+1.3, .2); way = lambda p, r, t0, off: (lambda t: (V(p)+V(off)*(1-ease(t, t0, t0+1.3))+V((0, .0, .012*math.sin(2.2*t+p[0]*9))), r+sh(t, 5.0)))
    [nemo((a, -.42, z+b), (0, 0, r), s, kd, 0, way((a, -.42, z+b), r, t0, off)) for a, b, r, s, kd, t0, off in ((-.41, -.76, 62, .80, 0, 3.0, (-.9, 0, -.3)), (.42, -.82, -58, .84, 0, 3.15, (.9, 0, -.3)), (-.40, .82, 66, .72, 1, .1, (-.5, 0, .1)), (.40, .87, -62, .74, 2, .8, (.6, 0, .1)))]
    wd = photo('wood_peeling_paint_weathered', .9, '#c9a878', .002); nb = group([PT.box((.46, .022, .20), wd, bev=.006), PT.text('नको!', .125, photo('wood_peeling_paint_weathered', .4, '#8f1a18', .001), (0, -.0125, 0), depth=.02, bev=0)], name='board'); put(nb, lambda t: (0, -.44, z-.74-.65*(1-ease(t, 3.9, 4.8))+.012*math.sin(2.4*t)), lambda t: (0, -4+5*math.sin(2*t)*.4+7*math.sin(13*t)*pulse(t, 5., 6.3, .2), 0)); bubbles((0, -.35, z+.2), (1.3, .2, 1.2), 44, .004, .022, 15, top=z+1.4, lo=z-1.4); shoot(lambda t: dict(look=(0, 0, z+K(t, (0, .03), (3, .0), (7, -.02))), el=0, dist=K(t, (0, 2.95), (2.6, 2.85), (4.4, 3.35), (7, 3.25)), f=6.3, focus=(0, .1, z))); soak(**s_)

def step(t, whole=True):
    try: [f(t) for f, sub in ANIM if sub or whole]
    except Exception: import traceback; traceback.print_exc(); sys.stdout.flush(); os._exit(1)          # a broken movement must not give still pictures
def main():
    globals()[f'f{N}'](); [setattr(m.cycles, 'emission_sampling', 'NONE') for m in bpy.data.materials]; sc = bpy.context.scene; r = sc.render; r.use_persistent_data = True; r.use_motion_blur = os.environ.get('BLUR', '1') == '1'; r.motion_blur_shutter = .45; sc.frame_step = 1; nf = round(B_*FPS)-round(A_*FPS); last = [None]
    def go(s, dg=None):
        x = s.frame_current+s.frame_subframe
        if x == last[0]: return
        whole = abs(x-round(x)) < 1e-6; last[0] = x; REAL[0] = (x-1)/FPS; t = warp(N, REAL[0]); step(t, whole)
        for k, v in CLOCK: k.default_value = 20+t*v
    bpy.app.handlers.frame_change_pre.clear(); bpy.app.handlers.frame_change_pre.append(go); fr = os.environ.get('FR', f'1-{nf}'); fr = range(int(fr.split('-')[0]), min(nf, int(fr.split('-')[1]))+1) if '-' in fr else [int(x) for x in fr.split(',')]; out = os.path.join(HERE, 'out', os.environ.get('OUT', 'pv'), f'{N:02d}'); os.makedirs(out, exist_ok=True); r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 96; print('BUILD', N, round(time.time()-T0, 1), 'frames', nf, flush=True); os.environ.get('DRY') or wait_gpu(); t0 = time.time(); TT = []
    if os.environ.get('DRY'): [step(PLAN*i/12) for i in range(13)]; print('DRY OK', N, len(ANIM), flush=True); return        # only try every movement once
    if os.environ.get('BENCH'):                                             # where does the time of one picture go
        c = sc.cycles; f = 40
        for nm, pc, spp, bl in (('first', 30, 1, 1),) if os.environ['BENCH'] == '2' else (('first', 30, 20, 1), ('preview', 30, 20, 1), ('preview no blur', 30, 20, 0), ('1 sample', 30, 1, 1), ('810 32', 75, 32, 1), ('810 64', 75, 64, 1), ('1080 64', 100, 64, 1)):
            r.resolution_percentage = pc; c.samples = spp; r.use_motion_blur = bool(bl); f += 1; t = time.time(); sc.frame_set(f); a = time.time()-t; r.filepath = os.path.join(out, 'bench.jpg'); bpy.ops.render.render(write_still=True); print('BENCH', nm, 'set', round(a, 2), 'all', round(time.time()-t, 2), flush=True)
        fr = []
    if os.environ.get('BENCH') == '2':
        r.resolution_percentage = 30; c.samples = 1; full = list(ANIM); ck = list(CLOCK)
        for nm, an, cl, dn in (('all', full, ck, 1), ('all', full, ck, 1), ('no clock', full, [], 1), ('no clock', full, [], 1), ('no heavy', [x for x in full if x[1]], [], 1), ('nothing moves', [], [], 1), ('nothing moves', [], [], 1), ('no denoise', [], [], 0), ('clock only', [], ck, 0), ('clock only', [], ck, 0)):
            ANIM[:] = an; CLOCK[:] = cl; c.use_denoising = bool(dn); f += 1; t = time.time(); sc.frame_set(f); bpy.ops.render.render(write_still=True); print('BENCH', nm, round(time.time()-t, 2), flush=True)
    for f in fr:
        p = os.path.join(out, f'{f:04d}.jpg')
        if os.path.exists(p) and not os.environ.get('AGAIN'): continue
        t = time.time(); sc.frame_set(f); r.filepath = p; bpy.ops.render.render(write_still=True); TT.append(time.time()-t)
        if len(TT) in (1, 2, 3) or len(TT) % 12 == 0: print('FRAME', N, f, 'took', round(TT[-1], 2), 'mean', round(sum(TT[1:])/max(1, len(TT)-1), 2), flush=True)
    real.LOCK.close(); print('DONE', N, len(TT), 'frames', round(time.time()-t0, 1), 's; first', round(TT[0], 1) if TT else 0, 'then', round(sum(TT[1:])/max(1, len(TT)-1), 2), 'each', flush=True)
if __name__ == '__main__': main()
