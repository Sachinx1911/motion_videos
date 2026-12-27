"""Movement for things: travel, spin, appear, take apart, jump. Times in seconds, angles in degrees."""
import bpy, math
from mathutils import Vector, Matrix, Quaternion, noise
from .core import sound, P, F, R, key, keyp, flat, tree, fast_curve, show, bounds
from .camera import S1
def spin(o, speed=90, t0=0, t1=None, axis='Z', start=0):
    """Steady turning, speed in degrees a second."""
    i = 'XYZ'.index(axis); t1 = P.end+.2 if t1 is None else t1; keyp(o, 'rotation_euler', t0, math.radians(start), 'linear', i); keyp(o, 'rotation_euler', t1, math.radians(start+speed*(t1-t0)), 'linear', i)
def drive(o, fn, t0=0, t1=None):
    """Any exact movement: fn(t) returns dict(loc=(x, y, z), rot=(degrees), scale=number or (x, y, z)); for engines, planets, pendulums, formulas."""
    fr = list(range(F(t0), F(t1 or P.end)+2)); V = [fn((f-1)/P.fps) for f in fr]
    for k, path, c in (('loc', 'location', 1), ('rot', 'rotation_euler', math.pi/180), ('scale', 'scale', 1)):
        if k in V[0]: [fast_curve(o, path, i, fr, [(v[k][i] if isinstance(v[k], (tuple, list, Vector)) else v[k])*c for v in V]) for i in range(3)]
def smooth_path(pts, n=24):
    """Points -> a dense smooth line through them."""
    p = [Vector(q) for q in pts]; p = [2*p[0]-p[1]]+p+[2*p[-1]-p[-2]]; out = []
    for i in range(1, len(p)-2):
        for k in range(n): t = k/n; a, b, c, d = p[i-1:i+3]; out.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t))
    return out+[p[-2]]
def travel(o, pts, t0, t1, ease='linear', turn=True, bank=0., nose='-Y', wobble=0.):
    """Move along a smooth line at even speed, nose forward. bank leans into curves (aircraft .6, car .1). Returns a function t -> place."""
    l = smooth_path(pts); d = [0]
    for a, b in zip(l, l[1:]): d.append(d[-1]+(b-a).length)
    def at(u):
        s = max(0, min(1, u))*d[-1]; lo = 0; hi = len(d)-1
        while hi-lo > 1: m = (lo+hi)//2; lo, hi = (m, hi) if d[m] <= s else (lo, m)
        k = (s-d[lo])/max(1e-9, d[hi]-d[lo]); return l[lo].lerp(l[hi], k)
    f0, f1 = F(t0), F(t1); fr = list(range(f0, f1+1)); u = [S1[ease]((f-f0)/max(1, f1-f0)) for f in fr]; pos = [at(x) for x in u]; o.rotation_mode = 'QUATERNION'; q0 = None; Q = []
    for i, x in enumerate(u):
        a, b, c = at(x-.012), at(x+.012), at(x+.05); v = (b-a) if (b-a).length > 1e-7 else Vector((0, -1, 0)); q = v.to_track_quat(nose, 'Z')
        if bank: w = (c-b); s = v.normalized().cross(w.normalized()).z if w.length > 1e-7 else 0; q = Quaternion(v.normalized(), -s*bank*4) @ q
        if wobble: q = q @ Quaternion((0, 1, 0), wobble*.1*noise.noise((fr[i]*.05, 0, 0)))
        if q0 and q.dot(q0) < 0: q.negate()
        q0 = q.copy(); Q.append(q.copy())
    for k in range(3): fast_curve(o, 'location', k, fr, [p[k] for p in pos])
    if turn:
        for k in range(4): fast_curve(o, 'rotation_quaternion', k, fr, [q[k] for q in Q])
    return lambda t: at(S1[ease]((t-t0)/(t1-t0)))
def pop(o, t, dur=.45, frm=.001):
    sound('pop', t, .7)
    """Appear with a small spring."""
    s = tuple(o.scale); key(o, 0, scale=[x*frm for x in s], ease='hold'); key(o, t, scale=[x*frm for x in s], ease='back'); key(o, t+dur, scale=s, ease='hold'); show(o, t)
def vanish(o, t, dur=.25): s = tuple(o.scale); key(o, t, scale=s, ease='in'); key(o, t+dur, scale=[x*.001 for x in s], ease='hold'); show(o, None, t+dur)
def slide_in(o, t, frm=(0, 0, -1), dur=.7, ease='expo'): l = Vector(o.location); key(o, 0, loc=l+Vector(frm), ease='hold'); key(o, t, loc=l+Vector(frm), ease=ease); key(o, t+dur, loc=l, ease='hold')
def drop(o, t, height=2., dur=.55): sound('thud', t+dur*.4, .8); l = Vector(o.location); key(o, 0, loc=l+Vector((0, 0, height)), ease='hold'); key(o, t, loc=l+Vector((0, 0, height)), ease='bounce'); key(o, t+dur, loc=l, ease='hold'); show(o, t)
def stagger(objs, fn, t, gap=.08, **k): [fn(o, t+i*gap, **k) for i, o in enumerate(objs)]; return t+gap*len(objs)
def explode(parts, t0, t1, k=1.2, back=None, axis=None, center=None):
    """Take a machine apart (and put it back between back=(t2, t3)). Parts move away from the centre; with axis 'X' 'Y' 'Z' (of the machine itself) they line up along it, evenly, in their own order; k = how far, in machine sizes."""
    bpy.context.view_layer.update(); inv = {o: (o.parent.matrix_world.inverted() if o.parent else Matrix()) for o in parts}; pts = {o: [inv[o] @ p for p in bounds(o)] for o in parts}; c = {o: sum(v, Vector())/len(v) for o, v in pts.items()}; m = Vector(center) if center else sum(c.values(), Vector())/len(parts); size = max((p-m).length for v in pts.values() for p in v)*2; D = {}
    if axis: j = 'XYZ'.index(axis); od = sorted(parts, key=lambda o: c[o][j]); n = len(od)
    for i, o in enumerate(parts):
        if axis: d = Vector(); d[j] = (od.index(o)/max(1, n-1)-.5)*size*k
        else: d = (c[o]-m)*k
        l = Vector(o.location); s = .04*i; key(o, t0+s, loc=l, ease='smooth'); key(o, t1+s, loc=l+d, ease='smooth')
        if back: key(o, back[0]+s, loc=l+d, ease='smooth'); key(o, back[1]+s, loc=l, ease='hold')
def draw_on(curve, t0, t1, ease='smooth'): """A tube(..., to_mesh=False) grows from start to end."""; keyp(curve.data, 'bevel_factor_end', 0, 0., 'hold'); keyp(curve.data, 'bevel_factor_end', t0, 0., ease); keyp(curve.data, 'bevel_factor_end', t1, 1., 'hold')
def squash(o, t, k): key(o, t, scale=(1/math.sqrt(k), 1/math.sqrt(k), k), ease='soft')
def jump(o, t, height=.4, to=None, air=.45, weight=1.):
    """Crouch, stretch, fly, land soft, settle: the full cartoon jump for any thing standing on its own origin."""
    a = Vector(o.location); b = Vector(to) if to else a; w = weight; squash(o, t, 1); squash(o, t+.18, 1-.22*w); squash(o, t+.27, 1+.18*w); squash(o, t+.27+air*.5, 1+.03*w); squash(o, t+.27+air, 1+.08*w); squash(o, t+.34+air, 1-.24*w); squash(o, t+.50+air, 1+.08*w); squash(o, t+.66+air, 1)
    f0, f1 = F(t+.22), F(t+.27+air); fr = [1, f0-1]+list(range(f0, f1+1))
    pos = [a, a]+[a.lerp(b, u)+Vector((0, 0, 4*height*u*(1-u))) for u in [(f-f0)/(f1-f0) for f in range(f0, f1+1)]]
    for k in range(3): fast_curve(o, 'location', k, fr, [p[k] for p in pos])
    return t+.66+air
def drift(o, size=.05, speed=.5, t0=0, t1=None, seed=0):
    """Slow floating: balloons, satellites, boats, fireflies."""
    l = Vector(o.location); t1 = t1 or P.end; fr = list(range(F(t0), F(t1)+1, 3))
    for k in range(3): fast_curve(o, 'location', k, fr, [l[k]+size*noise.noise((f/P.fps*speed, k*7.3, seed*3.1)) for f in fr])
def shake(o, t0, t1, size=.01): [key(o, t0+i/P.fps, loc=Vector(o.get('l0', o.location))+Vector((R.gauss(0, size), R.gauss(0, size), R.gauss(0, size))), ease='linear') for i in range(int((t1-t0)*P.fps))]
