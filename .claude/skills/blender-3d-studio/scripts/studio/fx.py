"""Effects: engine flame, smoke trail, explosion, waves, beams, sparks, and real physics for falling things and cloth."""
import bpy, math
from mathutils import Vector, Matrix, Quaternion, noise
from .core import sound, P, F, R, LATE, link, key, keyp, show, group, copy, flat, empty, fast_curve, col
from .mats import M
from .shape import mesh, ball, lathe, ring, rock, box, _mat
def _puffs(mat):
    k = 'puffs_'+mat.name; l = [o for o in bpy.data.objects if o.get('puff') == k]
    if not l:
        for s in range(4):
            o = rock(2., mat, s*5, 'puff', .30); o['puff'] = k; o.hide_render = True; o['nofit'] = 1; l.append(o)
            for v in o.data.vertices: v.co.z /= .72
    return l
def puff(loc, t, size, life=1., mat='smoke', grow=.35, move=(0, 0, .3), fade=.45):
    """One ball of smoke: grows quickly, drifts, melts away."""
    o = R.choice(_puffs(_mat(mat))).copy(); del o['puff']; o.hide_render = False; link(o); a = [R.random()*6.28 for _ in range(3)]; o.rotation_euler = a; l = Vector(loc); q = Vector(move); g = min(grow, life*.6); f = [F(t+life*x) for x in (0, .12, .3, .6, .8, 1)]
    if len(set(f)) == 6: S = [.05, .55, .85, 1.05, 1.0, .01] if fade else [.05, .55, .85, 1, 1.08, 1.12]; [fast_curve(o, 'scale', k, [1]+f, [.001]+[size*s for s in S]) for k in range(3)]; [fast_curve(o, 'location', k, f, [l[k]+q[k]*life*(1-math.exp(-2*x))/2*2 for x in (0, .12, .3, .6, .8, 1)]) for k in range(3)]
    show(o, t, t+life if fade else None); return o
def flame(parent=None, loc=(0, 0, 0), rot=(0, 0, 0), r=.1, length=.8, t0=0, t1=None, colors=('#fff3c9', '#ffb02e', '#ff5a14'), light=True):
    """Jet flame that points down its own -Z and flickers. Give it to a rocket, burner, dragon."""
    t1 = t1 or P.end; g = empty((0, 0, 0), 'flame')
    for k, (c, e, a, w) in enumerate(zip(colors, (7, 4, 2.2), (.95, .5, .28), (.45, .75, 1))):
        q = lathe([(r*w*.55, 0), (r*w*.95, -length*.12*w), (r*w*.72, -length*.45*w), (r*w*.3, -length*.8*w), (.001, -length*w)], M('beam', c, emit=e, alpha=a), seg=24, name='jet'); q.parent = g; q['nofit'] = 1; fr = list(range(F(t0), F(t1)+1, 2)); [fast_curve(q, 'scale', i, fr, [1+(.10 if i < 2 else .22)*noise.noise((f*.7, i, k*9)) for f in fr]) for i in range(3)]
    if light: d = bpy.data.lights.new('jet', 'POINT'); d.energy = 900*r*length*10; d.color = col('#ffa347'); d.shadow_soft_size = r; l = link(bpy.data.objects.new('jet', d)); l.parent = g; l.location = (0, 0, -length*.4); show(l, t0 or None, t1 if t1 < P.end else None)
    g.location = loc; g.rotation_euler = [math.radians(a) for a in rot]
    if parent: g.parent = parent
    show(g, t0 or None, t1 if t1 < P.end else None); return g
def trail(o, t0, t1, every=.05, size=.3, life=2., mat='smoke', offset=(0, 0, 0), spread=.25, rise=.15, fade=True):
    """Smoke left behind by a moving thing (missile, car dust, magic). Works after the thing has its travel."""
    def run():
        t = t0; sc = P.sc
        while t < t1: sc.frame_set(F(t)); p = o.matrix_world @ Vector(offset); puff(p+Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1)))*size*spread, t, size*R.uniform(.7, 1.25), life*R.uniform(.8, 1.2), mat, move=(R.gauss(0, .2)*size, R.gauss(0, .2)*size, rise*size*3), fade=fade); t += every
    LATE.append(run); sound('rocket', t0, .8, min(t1, P.end)-t0)
def explosion(loc, t, size=1., smoke=True):
    """Flash, fire balls, dark smoke, sparks, shock ring."""
    sound('boom', t, min(1.2, .5+size*.3)); l = Vector(loc); fire = [M('lava', c, emit=e, bump=(.35, .5)) for c, e in (('#ffd27a', 6), ('#ff8a2b', 4), ('#e8431a', 2.4))]
    for i in range(16): d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(.2, .8))).normalized(); puff(l+d*size*.18*R.random(), t+R.random()*.05, size*R.uniform(.28, .52), R.uniform(.35, .6), fire[i % 3], move=d*size*2.2)
    for i in range(18 if smoke else 0): d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(.5, .8))).normalized(); puff(l+d*size*.3, t+.10+R.random()*.15, size*R.uniform(.4, .75), R.uniform(1.1, 2.), 'dark_smoke', move=d*size*.9+Vector((0, 0, size*.5)))
    sparks(l, t, 34, size*5.5, size*.022, .7); q = ring(1, .02, M('beam', '#ffe2b0', emit=3, alpha=.5)); q['nofit'] = 1; q.location = l; key(q, t, scale=.01, ease='out'); key(q, t+.4, scale=size*2.4, ease='hold'); show(q, t, t+.4)
    d = bpy.data.lights.new('blast', 'POINT'); d.color = col('#ffb45e'); o = link(bpy.data.objects.new('blast', d)); o.location = l; keyp(d, 'energy', 0, 0., 'hold'); keyp(d, 'energy', t, 9000*size*size, 'out'); keyp(d, 'energy', t+.6, 0., 'hold')
def sparks(loc, t, n=30, speed=3., size=.012, life=.6, color='#ffb347', gravity=9.8, up=.3):
    me = ball(size, M('glow', color, emit=9), seg=8); me.hide_render = True; me['nofit'] = 1
    for i in range(n):
        d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(up, 1))).normalized()*speed*R.uniform(.35, 1); L = life*R.uniform(.5, 1.2); o = me.copy(); o.hide_render = False; link(o); fr = list(range(F(t), F(t+L)+1, 2)); u = [(f-fr[0])/P.fps for f in fr]
        for k in range(3): fast_curve(o, 'location', k, fr, [loc[k]+d[k]*(1-math.exp(-2.4*x))/2.4-(gravity*.5*x*x if k == 2 else 0) for x in u]); fast_curve(o, 'scale', k, fr, [max(.01, 1-x/L) for x in u])
        show(o, t, t+L)
def waves(loc, t0, t1, reach=5., every=.45, speed=5., color='#39ffb0', aim=None, arc=360, width=.02, emit=2.5):
    """Rings that run outwards: radar, radio, sound, water, quake. aim=(x, y, z) sends only a slice (arc degrees) towards a point, standing upright to it."""
    l = Vector(loc); out = []; seg = max(8, int(arc/5)); a0 = math.radians(arc)/2; v, f = [], []; w = width
    for i in range(seg+1): a = -a0+2*a0*i/seg; v += [(math.sin(a)*(1-w), math.cos(a)*(1-w), 0), (math.sin(a), math.cos(a), 0), (math.sin(a), math.cos(a), w*.6), (math.sin(a)*(1-w), math.cos(a)*(1-w), w*.6)]
    for i in range(seg): f += [(i*4+k, i*4+(k+1) % 4, i*4+4+(k+1) % 4, i*4+4+k) for k in range(4)]
    m = mesh(v, f, M('glow', color, emit=emit), 'wave'); m.hide_render = True; m['nofit'] = 1; q = (Vector(aim)-l).to_track_quat('Y', 'Z') if aim else Quaternion(); t = t0
    while t < t1:
        if t < t0+every*1.5: sound('ping', t, .6)
        o = m.copy(); o.hide_render = False; link(o); o.location = l; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q; d = reach/speed; key(o, t, scale=.02, ease='linear'); key(o, t+d, scale=reach, ease='hold'); show(o, t, t+d); out.append(o); t += every
    return out
def beam(loc, aim, length=6., angle=8, color='#39ffb0', alpha=.13, emit=1.):
    """See-through cone: radar, torch, stage light, laser (angle .2)."""
    r = math.tan(math.radians(angle))*length; m = M('beam', color, alpha=alpha, emit=emit).copy(); nt = m.node_tree; x = next(n for n in nt.nodes if n.type == 'MIX_SHADER'); tc, sp, mr, lw, k = (nt.nodes.new('ShaderNode'+n) for n in ('TexCoord', 'SeparateXYZ', 'MapRange', 'LayerWeight', 'Math')); nt.links.new(tc.outputs['Object'], sp.inputs[0]); nt.links.new(sp.outputs[2], mr.inputs[0]); mr.interpolation_type = 'SMOOTHERSTEP'; mr.inputs['From Max'].default_value = length; mr.inputs['To Min'].default_value = alpha; mr.inputs['To Max'].default_value = 0; lw.inputs[0].default_value = .5; inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1; nt.links.new(lw.outputs['Facing'], inv.inputs[1]); k.operation = 'MULTIPLY'; nt.links.new(mr.outputs[0], k.inputs[0]); nt.links.new(inv.outputs[0], k.inputs[1]); nt.links.new(k.outputs[0], x.inputs[0]); o = lathe([(.001, 0), (r, length)], m, seg=48, name='beam'); o['nofit'] = 1; o.location = loc; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(aim)-Vector(loc)).to_track_quat('Z', 'Y'); return o
# ------------------------------------------------------------------ real physics
def _rb(o, kind, shape, mass, bounce, friction):
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.rigidbody.object_add(type=kind); q = o.rigid_body; q.collision_shape = shape; q.mass = mass; q.restitution = bounce; q.friction = friction; q.use_margin = True; q.collision_margin = .002; w = P.sc.rigidbody_world; w.substeps_per_frame = 20; w.point_cache.frame_start = 1; w.point_cache.frame_end = F(P.end)+2; return q
def solid(o): """Ground, table, wall: others land on it."""; _rb(o, 'PASSIVE', 'MESH', 1, .2, .8); return o
def fall(o, t=0., mass=1., bounce=.25, shape='CONVEX_HULL'):
    """Still, or following its keys, until t; then gravity takes over."""
    q = _rb(o, 'ACTIVE', shape, mass, bounce, .6)
    if t > 0: q.kinematic = True; q.keyframe_insert('kinematic', frame=max(1, F(t)-1)); q.kinematic = False; q.keyframe_insert('kinematic', frame=F(t))
    LATE.append(_simulate); return o
def touch(o, gap=.01):
    """Cloth and soft things lie on this."""
    if not any(m.type == 'COLLISION' for m in o.modifiers): o.modifiers.new('col', 'COLLISION'); o.collision.thickness_outer = gap; o.collision.cloth_friction = 12
    return o
def cloth(o, pin=None, stiff=15, bend=.5, mass=.3, air=1., pressure=None):
    """Flag, curtain, table cloth. pin(x, y, z) -> True for points that are held (own coordinates). The mesh needs enough points (a grid)."""
    if pin: g = o.vertex_groups.new(name='pin'); g.add([v.index for v in o.data.vertices if pin(*v.co)], 1, 'ADD')
    m = o.modifiers.new('cloth', 'CLOTH'); s = m.settings; s.quality = 8; s.mass = mass; s.tension_stiffness = s.compression_stiffness = stiff; s.shear_stiffness = stiff*.4; s.bending_stiffness = bend; s.air_damping = air; m.collision_settings.distance_min = .008; m.point_cache.frame_start, m.point_cache.frame_end = 1, F(P.end)+1
    if pin: s.vertex_group_mass = 'pin'
    if pressure: s.use_pressure = True; s.uniform_pressure_force = pressure
    LATE.append(_simulate); return o
def wind(loc=(0, -5, 1), rot=(-90, 0, 0), power=300, gusts=2.): bpy.ops.object.effector_add(type='WIND', location=loc, rotation=[math.radians(a) for a in rot]); o = bpy.context.object; o.field.strength = power; o.field.noise = gusts; o.field.flow = .5; return o
def _simulate():
    if P.sc.get('simmed'): return
    P.sc['simmed'] = 1; P.sc.frame_set(1); LATE.append(lambda: (bpy.ops.ptcache.free_bake_all(), bpy.ops.ptcache.bake_all(bake=True)))
