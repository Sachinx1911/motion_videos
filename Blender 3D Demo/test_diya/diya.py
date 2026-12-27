"""Everything in the test scene, made by code: lamp people, faces, flames, houses, trees, lamp tower."""
import bpy, math, random, kit, rig
import numpy as np
from mathutils import Vector, Matrix, Euler
R = random.Random(4); TAU = math.tau
def S1(x, a, b): t = max(0, min(1, (x-a)/(b-a))); return t*t*(3-2*t)
def col(h): return tuple(((int(h[i:i+2], 16)/255+.055)/1.055)**2.4 for i in (0, 2, 4))
_M = {}
def clay(name, base, rough=.55, noise=.12, bump=.15, scale=9, band=None, sss=.05, coat=0, rep=18, dot=.0135):
    """Painted clay. band=(colour, [heights]) paints rings of dots and lines at those rest heights."""
    if name in _M: return _M[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; L = nt.links.new
    def N(t, **k):
        n = nt.nodes.new(t); [setattr(n, a, v) for a, v in k.items()]; return n
    def M(op, a, c=0, d=None):
        n = N('ShaderNodeMath', operation=op)
        for i, v in enumerate((a, c, d)):
            if v is None: continue
            if hasattr(v, 'links'): L(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n.outputs[0]
    def mix(f, a, c):
        n = N('ShaderNodeMix', data_type='RGBA')
        for i, v in ((0, f), (6, a), (7, c)):
            if hasattr(v, 'links'): L(v, n.inputs[i])
            else: n.inputs[i].default_value = v if i == 0 else (*v, 1)
        return n.outputs[2]
    at = N('ShaderNodeAttribute', attribute_name='rest'); co = at.outputs['Vector'] if band else N('ShaderNodeTexCoord').outputs['Object']
    nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = scale; nz.inputs['Detail'].default_value = 5; L(co, nz.inputs['Vector'])
    c = mix(nz.outputs[0], tuple(x*(1-noise*2) for x in base), tuple(min(1, x*(1+noise*2)) for x in base))
    if band:
        sx = N('ShaderNodeSeparateXYZ'); L(co, sx.inputs[0]); x, y, z = sx.outputs; ang = M('MULTIPLY', M('ARCTAN2', y, x), rep/TAU); r = M('SQRT', M('ADD', M('MULTIPLY', x, x), M('MULTIPLY', y, y)))
        fr = M('MULTIPLY', M('SUBTRACT', M('FRACT', ang), .5), M('MULTIPLY', r, TAU/rep)); f = 0.
        for h in band[1]:
            dz = M('SUBTRACT', z, h); d = M('SQRT', M('ADD', M('MULTIPLY', fr, fr), M('MULTIPLY', dz, dz)))
            f = M('MAXIMUM', f, M('LESS_THAN', d, dot))
            for o in (.032, -.032): f = M('MAXIMUM', f, M('LESS_THAN', M('ABSOLUTE', M('SUBTRACT', dz, o)), .0055))
        c = mix(f, c, band[0])
    L(c, b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Coat Weight'].default_value = coat
    if bump:
        bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .02; L(nz.outputs[0], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
    _M[name] = m; return m
def glow(name, c, s, core=None):
    if name in _M: return _M[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); e.inputs[0].default_value = (*c, 1); e.inputs[1].default_value = s
    if core:
        lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = (*core, 1); mx.inputs[7].default_value = (*c, 1); nt.links.new(lw.outputs[1], mx.inputs[0]); nt.links.new(mx.outputs[2], e.inputs[0])
    _M[name] = m; return m
class MB:
    def __init__(s): s.v, s.f, s.m, s.w, s.mats = [], [], [], [], []
    def add(s, vs, fs, mat, w):
        if mat not in s.mats: s.mats.append(mat)
        k = len(s.v); s.v += [tuple(v) for v in vs]; s.f += [tuple(i+k for i in f) for f in fs]; s.m += [s.mats.index(mat)]*len(fs); s.w += (w if isinstance(w, list) else [w]*len(vs))
    def grid(s, rings, mat, w, cap=True):
        n = len(rings[0]); vs = [p for r in rings for p in r]; fs = [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for i in range(len(rings)-1) for j in range(n)]
        if cap: fs += [tuple(range(n))[::-1], tuple((len(rings)-1)*n+j for j in range(n))]
        s.add(vs, fs, mat, [q for q in w for _ in range(n)] if isinstance(w, list) else w)
    def lathe(s, prof, mat, w=None, c=(0, 0, 0), sq=(1, 1), seg=40, lip=0):
        s.grid([[Vector((c[0]+r*math.cos(a)*sq[0], c[1]+r*math.sin(a)*sq[1]*(1+lip*max(0, -math.sin(a))**6), c[2]+z)) for a in (TAU*j/seg for j in range(seg))] for r, z in prof], mat, w)
    def ell(s, c, r, mat, w=None, rot=None, seg=24, n=14):
        M_ = rot.to_matrix() if rot else Matrix.Identity(3); c = Vector(c)
        s.grid([[c+M_@Vector((r[0]*math.sin(t)*math.cos(a), r[1]*math.sin(t)*math.sin(a), -r[2]*math.cos(t))) for a in (TAU*j/seg for j in range(seg))] for t in (max(.02, min(math.pi-.02, math.pi*i/n)) for i in range(n+1))], mat, w)
    def tube(s, pts, rad, mat, w, seg=18):
        rings = []; pts = [Vector(p) for p in pts]
        for i, p in enumerate(pts):
            d = (pts[min(i+1, len(pts)-1)]-pts[max(i-1, 0)]).normalized(); u = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized(); v = d.cross(u); r = rad[i] if hasattr(rad, '__len__') else rad
            rings.append([p+u*r*math.cos(TAU*j/seg)+v*r*math.sin(TAU*j/seg) for j in range(seg)])
        s.grid(rings, mat, w)
    def obj(s, name, smooth=True, arm=None):
        me = bpy.data.meshes.new(name); me.from_pydata(s.v, [], s.f); [me.materials.append(m) for m in s.mats]; me.polygons.foreach_set('material_index', s.m); me.polygons.foreach_set('use_smooth', [smooth]*len(me.polygons)); me.validate()
        a = me.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.array([v.co for v in me.vertices]).ravel()); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
        if arm:
            for i, w in enumerate(s.w):
                for b, q in w.items():
                    if q > .001: (o.vertex_groups.get(b) or o.vertex_groups.new(name=b)).add([i], q, 'REPLACE')
            o.modifiers.new('arm', 'ARMATURE').object = arm; o.parent = arm
        return o
# ------------------------------------------------------------------ a lamp person on the library skeleton
HEAD_Z, HEAD_R = 1.09, .30
def build(spec):
    """Library skeleton with short legs and arms, and a clay body around it. Returns [armature, body]."""
    src = kit.CLIPS['Idle_Loop'][1]; sc = bpy.context.scene; arm = bpy.data.objects.new('Rig', src.data.copy()); sc.collection.objects.link(arm); bm = rig.bone_map(arm); inv = {n: c for c, n in bm.items()}
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = arm; arm.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); eb = arm.data.edit_bones
    order = sorted(bm.values(), key=lambda n: len(eb[n].parent_recursive)); old = {n: (eb[n].head.copy(), eb[n].tail.copy()) for n in order}; par = {n: next((p.name for p in eb[n].parent_recursive if p.name in inv), None) for n in order}
    for b in eb: b.use_connect = False
    F = spec.get('fat', 1); LEG, SP, ARM_ = .56, .62, .66; new = {}
    for n in order:
        c = inv[n]; h, t = old[n]; p = par[n]
        if p is None: q = Vector((0, 0, .104+(h.z-.104)*LEG))
        else:
            d = h-old[p][0]; k = LEG if c[:4] in ('calf', 'foot') else (ARM_ if c[:5] in ('lower', 'hand_') else (SP if c[:2] in ('sp', 'ne', 'he') else 1)); d = d*k
            if c.startswith('thigh'): d = Vector((d.x*1.15, 0, -.02))
            if c.startswith('upperarm'): sg = 1 if c.endswith('l') else -1; d = Vector((sg*(.205*F)-new[p][0].x, 0-new[p][0].y, d.z))
            if c.startswith('foot'): d.y *= .4
            q = new[p][0]+d
        new[n] = (q, t-h)
    for n in order: eb[n].head = new[n][0]; eb[n].tail = new[n][0]+new[n][1]
    for b in list(eb):
        if b.name not in inv: eb.remove(b)
    bpy.ops.object.mode_set(mode='OBJECT'); J = {c: arm.data.bones[n].head_local.copy() for c, n in bm.items()}; W = lambda c, q=1.: {bm[c]: q}
    def two(a, b, t): return {bm[a]: 1-t, bm[b]: t}
    base, dark, paint = spec['base'], tuple(x*.62 for x in spec['base']), spec['paint']; nm = spec['name']; B = MB()
    skin = clay(nm+'_clay', base, coat=.25); limb = clay(nm+'_limb', dark, coat=.15); zb = J['pelvis'].z-.10; zt = J['neck'].z+.03; H = zt-zb
    pot = clay(nm+'_pot', spec['cloth'], band=(paint, [zb+H*.30, zb+H*.62]), coat=.2)
    prof = [(.05, 0), (.13, .015), (.185, .07), (.215, .16), (.222, .25), (.212, .34), (.185, .43), (.145, .52), (.105, .60), (.085, .66)]; sp = ['pelvis', 'spine1', 'spine2', 'spine3', 'neck']; zs = [J[c].z for c in sp]
    prof = [(r*F, z/.66*H) for r, z in prof]; prof = [(float(np.interp(u, np.linspace(0, 1, len(prof)), [p[0] for p in prof])), u*H) for u in np.linspace(0, 1, 24)]; ws = []
    for r, z in prof:
        z += zb; i = max(0, min(3, sum(z > q for q in zs)-1)); ws.append(two(sp[i], sp[i+1], S1(z, zs[i], zs[i+1])))
    B.lathe([(r, z+zb) for r, z in prof], pot, ws, sq=(1, .92))
    for s in 'lr':
        sg = 1 if s == 'l' else -1
        def limbtube(cs, rad, mat, endw):
            P, Wt, Rr = [], [], []
            for i in range(len(cs)-1):
                a, b = J[cs[i]], J[cs[i+1]]
                for k in range(9 if i == len(cs)-2 else 8):
                    t = k/8; P.append(a.lerp(b, t)); Rr.append(rad[i]+(rad[i+1]-rad[i])*t); near = cs[i-1] if t < .5 and i > 0 else (cs[i+1] if t >= .5 else cs[i]); q = .5*(1-S1(min(t, 1-t), 0, .3)); q = q if not (i == 0 and t < .5) else 0; Wt.append({bm[cs[i]]: 1-q, bm[near]: q} if near != cs[i] else W(cs[i]))
            B.tube(P, Rr, mat, Wt)
        limbtube(['upperarm_'+s, 'lowerarm_'+s, 'hand_'+s], [.056, .046, .040], limb, None); limbtube(['thigh_'+s, 'calf_'+s, 'foot_'+s], [.078, .062, .050], limb, None)
        h = J['hand_'+s]; B.ell(h+Vector((sg*.050, 0, 0)), (.070, .046, .056), skin, W('hand_'+s)); B.ell(h+Vector((sg*.030, -.050, .012)), (.026, .040, .024), skin, W('hand_'+s), Euler((0, 0, -sg*.5))); B.ell(J['upperarm_'+s], (.066, .062, .066), pot, two('upperarm_'+s, 'clavicle_'+s, .5))
        f = J['foot_'+s]; B.ell((f.x*1.05, f.y-.060, .052), (.068, .125, .054), skin, W('foot_'+s))
    c = Vector((0, -.015, HEAD_Z)); r = HEAD_R; hw = W('head')
    B.ell(c, (r*1.05, r*.94, r*.93), skin, hw, seg=48, n=28)
    for sg in (1, -1): B.tube([c+Vector((sg*(r*.98+.055*math.sin(a)), .02, .02+.065*math.cos(a))) for a in np.linspace(0, math.pi, 12)], .020, skin, hw, 12)   # pot handles as ears
    zt = HEAD_Z+r*.80; bowl = clay(nm+'_bowl', spec.get('bowl', col('b5532a')), band=(paint, [zt+.075]), coat=.2)
    B.lathe([(.09, 0), (.13, .015), (.185, .055), (.215, .100), (.218, .112), (.205, .112), (.165, .075), (.05, .06)], bowl, hw, (0, -.015, zt), lip=.30); B.lathe([(.02, .083), (.178, .083)], glow('oil', col('6b3405'), .35), hw, (0, -.015, zt), lip=.2)
    B.tube([(0, -.015, zt+.07), (0, -.017, zt+.15)], .013, clay('wick', col('3a2a20'), bump=0), hw, 10)
    if spec.get('scarf'): B.grid([[Vector(((.125+.035*math.cos(b))*math.cos(a), (.125+.035*math.cos(b))*math.sin(a)*.95-.005, J['neck'].z-.005+.030*math.sin(b)-.02*max(0, -math.sin(a)))) for a in (TAU*j/36 for j in range(36))] for b in (TAU*i/12 for i in range(13))], clay(nm+'_scarf', spec['scarf'], bump=.3), W('spine3'), cap=False)
    o = B.obj(nm+'_body', arm=arm); return [arm, o]
FACE = {}
def bone_child(o, arm, bone, p, rot=None):
    """Attach o to a bone at rest position p (armature space), whatever the current pose is."""
    b = arm.data.bones[bone]; M_ = b.matrix_local @ Matrix.Translation((0, b.length, 0)); o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = bone; o.matrix_parent_inverse = M_.inverted() @ Matrix.Identity(4); o.location = p; o.rotation_euler = rot or (0, 0, 0)
def surf(x, z, out=0): r = HEAD_R; y = -r*.94*math.sqrt(max(.01, 1-(x/(r*1.05))**2-(z/(r*.93))**2)); return Vector((x, -.015+y-out, HEAD_Z+z))
_RT, _RT0 = {}, rig.retarget
def _retarget(src, tgt, action, scene, name):
    """All lamp people share one skeleton, so each clip is baked once and copied."""
    c = name.split('|')[1]
    if c not in _RT: _RT[c] = _RT0(src, tgt, action, scene, name); return _RT[c]
    tgt.animation_data or tgt.animation_data_create(); a = _RT[c].copy(); a.name = name; a.use_fake_user = True
    for b in tgt.pose.bones: b.rotation_mode = 'QUATERNION'
    return a
rig.retarget = _retarget
def add(spec, height, clips):
    n = spec['name']; old = kit.import_any; kit.import_any = lambda p: build(spec); arm = kit.add_character(n, 'x', height, clips); kit.import_any = old; hb = rig.bone(arm, 'head')
    blk = clay('eye', (.008, .006, .006), rough=.08, bump=0, noise=0, coat=1); wht = glow('eyewhite', (1, .97, .92), 1.1); pink = clay(n+'_cheek', tuple(min(1, a*.5+b*.5) for a, b in zip(spec['base'], col('ff6a5a'))), bump=0); mth = clay('mouth', col('4a0f10'), bump=0); f = {}
    def part(k, fn, p, rot=None): B = MB(); fn(B); o = B.obj(f'{n}_{k}'); bone_child(o, arm, hb, p, rot); f[k] = o; return o
    es = spec.get('eye', 1)
    for s, sg in (('L', 1), ('R', -1)):
        p = surf(sg*.115, .015, -.012); ry = Euler((0, 0, sg*.36))
        part('eye'+s, lambda B: (B.ell((0, 0, 0), (.043*es, .026, .060*es), blk), B.ell((-.014, -.0225, .022*es), (.0135*es, .008, .0165*es), wht, seg=12, n=8), B.ell((.014, -.0235, -.022*es), (.006*es, .005, .0075*es), wht, seg=10, n=6)), p, ry)
        part('cheek'+s, lambda B: B.ell((0, 0, 0), (.040, .010, .026), pink), surf(sg*.180, -.075, -.004), Euler((0, 0, sg*.72)))
        part('brow'+s, lambda B: B.tube([(x, -.012*(1-(x/.04)**2), .010*(1-(x/.045)**2)) for x in np.linspace(-.042, .042, 9)], [.004, .008, .010, .011, .011, .011, .010, .008, .004], clay(n+'_brow', spec.get('brow', (.03, .015, .01)), bump=0), None, 10), surf(sg*.115, .115, .002), ry)
    arc = lambda k, w: [(x, 0, k*(x/w)**2) for x in np.linspace(-w, w, 13)]; rr = [.003]+[.0075]*11+[.003]; mp = surf(0, -.085, 0)
    part('smile', lambda B: B.tube(arc(.022, .046), rr, mth, None, 10), mp); part('sad', lambda B: B.tube(arc(-.018, .036), rr, mth, None, 10), mp); part('oh', lambda B: B.ell((0, 0, 0), (.026, .012, .034), mth), mp)
    part('laugh', lambda B: B.grid([[Vector((.058*math.cos(a)*u, -.004-.006*(1-u), (.046*math.sin(a) if math.sin(a) < 0 else .007*math.sin(a))*u)) for a in (TAU*j/28 for j in range(28))] for u in (1, .6, .05)], mth, None), mp)
    if spec.get('mustache'):
        part('must', lambda B: [B.tube([(sg*.095*t, -.012-.010*math.sin(math.pi*t), -.030*math.sin(math.pi*t*.8)+.034*t*t) for t in np.linspace(0, 1, 12)], [.020*(1-t**2)+.003 for t in np.linspace(0, 1, 12)], clay('white', (.82, .80, .76), bump=.1), None, 12) for sg in (1, -1)], surf(0, -.045, .004))
    for o in f.values(): o['base'] = tuple(o.location); o['rz'] = o.rotation_euler.z
    FACE[n] = f; w = bpy.data.objects.new(n+'_wick', None); bpy.context.scene.collection.objects.link(w); bone_child(w, arm, hb, Vector((0, -.017, HEAD_Z+HEAD_R*.80+.105))); f['wick'] = w; return arm
MOOD = {'happy': ('smile', 0, 0, 1), 'laugh': ('laugh', .014, .10, .72), 'sad': ('sad', .010, .42, .92), 'fear': ('oh', .026, .34, 1.12), 'wow': ('oh', .030, .05, 1.15)}
def mood(n, t, m):
    mo, up, tilt, es = MOOD[m]; f = FACE[n]; F0 = kit.F(t); FACE.setdefault('_e', {}).setdefault(n, []).append((t, es))
    for k in ('smile', 'sad', 'oh', 'laugh'): kit.key(f[k], F0, scale=1 if k == mo else .001, interp='CONSTANT')
    for s, sg in (('L', 1), ('R', -1)):
        o = f['brow'+s]; L_ = list(o['base']); L_[2] += up; kit.key(o, F0, loc=L_, rot=(0, sg*tilt, o['rz']), interp='CONSTANT')
def blinks(n, end):
    ev = sorted(FACE['_e'][n]); t = R.uniform(.5, 2); bl = []
    while t < end: bl.append(t); t += R.uniform(1.6, 3.6)
    at = lambda q: [e for a, e in ev if a <= q+1e-3][-1] if ev[0][0] <= q+1e-3 else 1
    for s in 'LR':
        o = FACE[n]['eye'+s]
        for t, e in ev: kit.key(o, kit.F(t), scale=(1, 1, e), interp='CONSTANT')
        for t in bl:
            if any(abs(t-a) < .3 for a, _ in ev): continue
            for d, k in ((0, .5), (1, .06), (3, .5), (4, 1)): kit.key(o, kit.F(t)+d, scale=(1, 1, at(t)*k), interp='CONSTANT')
# ------------------------------------------------------------------ flames
def flame_material():
    m = bpy.data.materials.new('flame'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    def ramp(src, pts):
        c = N('ShaderNodeValToRGB'); L(src, c.inputs[0]); e = c.color_ramp.elements
        while len(e) < len(pts): e.new(.5)
        for q, (p, v) in zip(e, pts): q.position = p; q.color = (*v, 1)
        return c.outputs[0]
    lw = N('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; tc = N('ShaderNodeTexCoord'); sx = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sx.inputs[0]); mr = N('ShaderNodeMapRange'); mr.inputs[2].default_value = .245; L(sx.outputs[2], mr.inputs[0])
    body = ramp(lw.outputs['Facing'], ((0, (1.25, .74, .10)), (.30, (1.15, .48, .02)), (.60, (1.0, .20, .0)), (1, (.8, .05, 0)))); tip = N('ShaderNodeMix'); tip.data_type = 'RGBA'; tf = ramp(mr.outputs[0], ((.45, (0, 0, 0)), (1, (.8, .8, .8)))); L(tf, tip.inputs[0]); L(body, tip.inputs[6]); tip.inputs[7].default_value = (1.0, .16, .0, 1)
    ba = N('ShaderNodeMix'); ba.data_type = 'RGBA'; bf = ramp(mr.outputs[0], ((.02, (.85, .85, .85)), (.20, (0, 0, 0)))); L(bf, ba.inputs[0]); L(tip.outputs[2], ba.inputs[6]); ba.inputs[7].default_value = (.10, .22, 1.0, 1)
    e = N('ShaderNodeEmission'); L(ba.outputs[2], e.inputs[0]); o = N('ShaderNodeOutputMaterial'); L(e.outputs[0], o.inputs[0]); return m
def flame_mesh():
    if 'flame' in bpy.data.meshes: return bpy.data.meshes['flame']
    B = MB(); B.lathe([(.004, 0), (.040, .020), (.058, .055), (.060, .085), (.048, .130), (.030, .175), (.013, .215), (.002, .245)], flame_material(), seg=24); o = B.obj('flame'); me = o.data; me.name = 'flame'; bpy.data.objects.remove(o); return me
LEAN = lambda t: 0.   # sideways lean of all flames in the wind
def flame(n, plan, end, size=1., energy=14):
    """Flickering flame on n's wick. plan = [(t, level), ...]; level 0 is out."""
    o = bpy.data.objects.new(n+'_flame', flame_mesh()); bpy.context.scene.collection.objects.link(o); w = FACE[n]['wick']; c = o.constraints.new('COPY_LOCATION'); c.target = w; ld = bpy.data.lights.new(n+'_fl', 'POINT'); ld.color = (1, .50, .17); ld.shadow_soft_size = .06; lo = bpy.data.objects.new(n+'_fl', ld); bpy.context.scene.collection.objects.link(lo); c = lo.constraints.new('COPY_LOCATION'); c.target = w; c.use_offset = True; lo.location = (0, -.10, .22*size)
    ts = [p[0] for p in plan]; ls = [p[1] for p in plan]; f = 1; H = kit.HEIGHT[n]
    while f <= kit.F(end):
        t = (f-1)/kit.FPS; i = max(0, sum(a <= t+1e-4 for a in ts)-1); lv = ls[i]; a = (ls[i-1]+(lv-ls[i-1])*S1(t, ts[i], ts[i]+.28)) if i else lv; a = a*(1+.35*max(0, 1-abs(t-ts[i]-.3)/.3) if i and lv > ls[i-1] else 1); k = a*size*H*1.15
        kit.key(o, f, rot=(R.uniform(-.08, .08), LEAN(t)+R.uniform(-.09, .09), 0), scale=(max(1e-4, k*R.uniform(.92, 1.06)),)*2+(max(1e-4, k*R.uniform(.88, 1.16)),), interp='LINEAR'); ld.energy = energy*a*size*R.uniform(.88, 1.1); ld.keyframe_insert('energy', frame=f); f += 2
    return o
def spark(name, a, b, t0, t1, up=.5):
    """A drop of light that flies from a to b."""
    B = MB(); B.ell((0, 0, 0), (.035,)*3, glow('spark', (1, .45, .08), 14), seg=12, n=8); o = B.obj(name); a, b = Vector(a), Vector(b); ld = bpy.data.lights.new(name, 'POINT'); ld.color = (1, .5, .17); ld.energy = 6; lo = bpy.data.objects.new(name+'L', ld); bpy.context.scene.collection.objects.link(lo); lo.parent = o; ld['step'] = True; n = max(4, int((t1-t0)*kit.FPS))
    kit.key(o, 1, loc=a, scale=.001, interp='CONSTANT')
    for i in range(n+1): u = i/n; e = S1(u, 0, 1); kit.key(o, kit.F(t0)+i, loc=a.lerp(b, e)+Vector((0, 0, up*4*e*(1-e))), scale=1+.3*math.sin(i*1.7), interp='LINEAR')
    kit.key(o, kit.F(t0)+n+1, loc=b, scale=.001, interp='CONSTANT'); ld.energy = 0; ld.keyframe_insert('energy', frame=1); ld.energy = 6; ld.keyframe_insert('energy', frame=kit.F(t0)); ld.energy = 0; ld.keyframe_insert('energy', frame=kit.F(t0)+n+1)   # shrink, never jump away: a jump leaves a streak in motion blur
# ------------------------------------------------------------------ set
def inst(name, me, loc, rz=0, s=1): o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler.z = rz; o.scale = (s,)*3 if not hasattr(s, '__len__') else s; return o
def box(B, c, s, mat, b=.04):
    """Box with soft bevelled edges."""
    x, y, z = (q/2 for q in s); b = min(b, x*.9, y*.9, z*.9); rings = []
    for dz, k in ((-z, b), (-z+b*.3, b*.3), (-z+b, 0), (z-b, 0), (z-b*.3, b*.3), (z, b)):
        X, Y = x-k, y-k; ch = b*.6; rings.append([Vector((c[0]+px, c[1]+py, c[2]+dz)) for px, py in ((X-ch, -Y), (X, -Y+ch), (X, Y-ch), (X-ch, Y), (-X+ch, Y), (-X, Y-ch), (-X, -Y+ch), (-X+ch, -Y))])
    B.grid(rings, mat, None)
WIN = None
def house(loc, rz, wall, roofc=col('8f3b22'), s=1, w=2.6, d=2.2, h=1.7):
    """Village house: mud wall, painted base, tiled roof, door, glowing windows, marigold string."""
    global WIN; WIN = WIN or glow('window', (1, .50, .13), 2.2); k = 'w%.2f%.2f' % wall[:2]; B = MB(); W_ = clay(k, wall, rough=.9, bump=.35, scale=4); base = clay('plinth', col('7a3f28'), rough=.9, bump=.3); wood = clay('wood', col('4a2614'), rough=.7, bump=.4, scale=14); rf = clay('roof', roofc, rough=.8, noise=.2, bump=.2, scale=6)
    box(B, (0, 0, h/2+.05), (w, d, h), W_, .09); box(B, (0, 0, .13), (w+.16, d+.16, .30), base, .06); y = -d/2-.012
    box(B, (0, y-.01, .78), (.66, .08, 1.12), wood, .03); box(B, (-.13, y-.05, .76), (.23, .03, .92), clay('door', col('1f5d5a'), rough=.6), .02); box(B, (.13, y-.05, .76), (.23, .03, .92), clay('door', None), .02)
    for sx in (-1, 1): box(B, (sx*.86, y-.01, 1.05), (.46, .07, .52), wood, .03); box(B, (sx*.86, y-.045, 1.05), (.34, .02, .40), WIN, .01); box(B, (sx*.86, y-.06, 1.05), (.035, .03, .40), wood, .01); box(B, (sx*.86, y-.06, 1.05), (.34, .03, .035), wood, .01)
    ov, rh = .32, .95                                                       # gable roof made of tile rows
    for sy in (-1, 1):
        for i in range(8):
            u0, u1 = i/8, (i+1)/8+.03; ya, za = sy*(d/2+ov)*(1-u0), h+.02+rh*u0; yb, zb = sy*(d/2+ov)*(1-u1), h+.02+rh*u1; n_ = 13
            for j in range(n_):
                x = (j-(n_-1)/2)*(w+.5)/n_; B.tube([(x, ya, za+.05), (x, (ya+yb)/2, (za+zb)/2+.035), (x, yb, zb+.01)], [.125, .115, .10], rf, None, 8)
    for sx in (-1, 1): B.add([(sx*w/2*.97, -d/2, h), (sx*w/2*.97, d/2, h), (sx*w/2*.97, 0, h+rh)], [(0, 1, 2) if sx > 0 else (0, 2, 1)], W_, None)
    B.tube([(x, 0, h+rh+.07) for x in np.linspace(-w/2-.3, w/2+.3, 9)], .10, rf, None, 10)
    for i in range(17): x = -.44+.88*i/16; B.ell((x, y-.10, 1.50-.13*(1-(x/.44)**2)*1), (.042,)*3, clay('mari%d' % (i % 2), col('ff9a00' if i % 2 else 'e84a00'), bump=.5, scale=40), seg=10, n=6)
    o = B.obj('house'); o.location = loc; o.rotation_euler.z = rz; o.scale = (s,)*3; return o
def tree_mesh(k, leafc, seed):
    r = random.Random(seed); B = MB(); bark = clay('bark', col('5a3a26'), rough=.95, bump=.8, scale=12); P = [Vector((.10*math.sin(z*1.4+seed), .08*math.cos(z*1.7+seed), z)) for z in np.linspace(-.1, 1.75, 12)]; B.tube(P, [.24, .19, .16, .145, .135, .13, .125, .12, .11, .10, .08, .05], bark, None, 14); tips = []
    for i in range(6): a = TAU*i/6+r.random(); p0 = P[7+i % 4]; p1 = p0+Vector((math.cos(a)*.62, math.sin(a)*.62, .50+r.random()*.35)); B.tube([p0, p0.lerp(p1, .5)-Vector((0, 0, .05)), p1], [.07, .05, .025], bark, None, 8); tips.append(p1)
    tips += [P[-1]+Vector((0, 0, .45)), P[-1]+Vector((.25, -.2, .15)), P[-1]+Vector((-.3, .15, .2))]; V, Fc = [], []            # thousands of small leaves in round clumps
    for p in tips:
        R_ = r.uniform(.48, .66)
        for _ in range(520):
            d = Vector((r.gauss(0, 1), r.gauss(0, 1), r.gauss(0, 1))).normalized(); c = p+Vector((d.x, d.y, d.z*.82))*R_*r.uniform(.72, 1.03); n = (d+Vector((r.gauss(0, .45), r.gauss(0, .45), r.gauss(0, .45)+.2))).normalized(); u = n.orthogonal().normalized(); u = (u*math.cos(q := r.random()*TAU)+n.cross(u)*math.sin(q)); v = n.cross(u); L = r.uniform(.055, .095); i = len(V); V += [c-u*L, c-v*L*.42+n*.012, c+u*L, c+v*L*.42+n*.012]; Fc += [(i, i+1, i+2), (i, i+2, i+3)]
        B.ell(p, (R_*.80, R_*.80, R_*.66), clay('leafcore'+k, tuple(x*.35 for x in leafc), bump=0), seg=14, n=9)
    B.add(V, Fc, clay('leaf'+k, leafc, rough=.6, noise=.3, bump=0, scale=3, sss=.0), None); o = B.obj('tree'+k); me = o.data; bpy.data.objects.remove(o); return me
def grass_mesh(seed, c):
    r = random.Random(seed); V, Fc = [], []; B = MB()
    for _ in range(46):
        a, q = r.random()*TAU, r.random()**.5*.20; p = Vector((math.cos(a)*q, math.sin(a)*q, 0)); h = r.uniform(.07, .20); l = Vector((math.cos(a+r.gauss(0, .6)), math.sin(a+r.gauss(0, .6)), 0))*h*.5; b = r.random()*TAU; s = Vector((math.cos(b), math.sin(b), 0))*.009; i = len(V); V += [p-s, p+s, p+s*.7+l*.35+Vector((0, 0, h*.6)), p-s*.7+l*.35+Vector((0, 0, h*.6)), p+l+Vector((0, 0, h))]; Fc += [(i, i+1, i+2, i+3), (i+3, i+2, i+4)]
    B.add(V, Fc, clay('grass', c, rough=.7, noise=.25, bump=0, scale=2), None); o = B.obj('grass'); me = o.data; bpy.data.objects.remove(o); return me
def small_diya():
    B = MB(); B.lathe([(.05, 0), (.08, .012), (.115, .050), (.118, .058), (.105, .058), (.03, .035)], clay('smalldiya', col('b5532a'), coat=.2), seg=24, lip=.35); o = B.obj('sd'); me = o.data; bpy.data.objects.remove(o); return me
def tower(loc, rows=9):
    """Deepmala, the stone lamp tower of Maharashtra. Returns the lamp places, row by row."""
    st = clay('stone', col('6d625a'), rough=.95, noise=.2, bump=.7, scale=5); B = MB(); B.lathe([(1.15, 0), (1.15, .25), (1.0, .28), (1.0, .50), (.84, .53), (.84, .75), (.66, .78)], st, seg=8); H = 5.2; prof = []; pl = []
    for i in range(60): u = i/59; prof.append((.60-.33*u+.035*math.sin(u*rows*TAU)**2, .76+H*u))
    B.lathe(prof, st, seg=28); z = .76+H; B.lathe([(.27, z), (.42, z+.05), (.42, z+.14), (.26, z+.20), (.30, z+.32), (.18, z+.50), (.03, z+.66)], st, seg=24)
    for i in range(rows):
        u = (i+.6)/rows*.96; r = .60-.33*u; z = .76+H*u; row = []
        for j in range(8): a = TAU*(j+.5*(i % 2))/8; p = Vector((math.cos(a)*(r+.13), math.sin(a)*(r+.13), z)); box(B, (p.x*.9, p.y*.9, z-.045), (.17, .17, .07), st, .02); row.append(Vector(loc)+p)
        pl.append(row)
    pl.append([Vector(loc)+Vector((0, 0, .76+H+.62))]); o = B.obj('tower'); o.location = loc; return pl
def night(moon=(-26, 60, 34)):
    w = bpy.data.worlds.new('night'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); sx = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Generated'], sx.inputs[0]); cr = N('ShaderNodeValToRGB'); L(sx.outputs[2], cr.inputs[0]); e = cr.color_ramp.elements; e[0].position = 0; e[0].color = (.075, .105, .20, 1); e[1].position = .55; e[1].color = (.006, .014, .055, 1); m = e.new(.16); m.color = (.030, .060, .165, 1)
    vo = N('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 75; L(tc.outputs['Generated'], vo.inputs['Vector']); lt = N('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = .055; L(vo.outputs['Distance'], lt.inputs[0]); mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; sk = N('ShaderNodeMath'); sk.operation = 'MULTIPLY'; sk.inputs[1].default_value = 1; L(lt.outputs[0], sk.inputs[0]); L(sk.outputs[0], mx.inputs[0]); L(cr.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (.9, .95, 1.2, 1); bg = N('ShaderNodeBackground'); bg.inputs[1].default_value = 1.; o = N('ShaderNodeOutputWorld'); L(mx.outputs[2], bg.inputs[0]); L(bg.outputs[0], o.inputs[0])
    sd = bpy.data.lights.new('Moon', 'SUN'); sd.energy = 1.5; sd.color = (.50, .66, 1); sd.angle = .03; so = bpy.data.objects.new('Moon', sd); bpy.context.scene.collection.objects.link(so); so.rotation_euler = Vector((-6, -5, 8)).to_track_quat('Z', 'Y').to_euler()
    B = MB(); B.ell((0, 0, 0), (2.7,)*3, glow('moon', (1, .86, .62), 1.15), seg=32, n=20); [B.ell((x, -2.62*math.sqrt(1-(x*x+z*z)/7.3), z), (q, .06, q), glow('crater', (1, .74, .48), .80), seg=18, n=8) for x, z, q in ((-.7, .7, .5), (.6, -.4, .65), (.9, 1.1, .3), (-.9, -.9, .35), (-.1, 1.6, .22))]; mo = B.obj('moon'); mo.location = moon; return dict(stars=sk.inputs[1], bg=bg.inputs[1], moon=sd, ball=mo)
