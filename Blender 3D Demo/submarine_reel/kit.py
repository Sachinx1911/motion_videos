"""Submarine reel: mesh builder, sea-aware materials, sets and props, all by code. Metres, sea level z=0, north (+Y) = island."""
import bpy, math, random
import numpy as np
from mathutils import Vector, Matrix, Euler, noise
R = random.Random(5); TAU = math.tau
def sc(): return bpy.context.scene
def link(o): sc().collection.objects.link(o); return o
def empty(name, loc=(0, 0, 0), parent=None):
    o = link(bpy.data.objects.new(name, None)); o.location = loc; o.parent = parent; return o

# ---------------------------------------------------------------- mesh builder
class MB:
    def __init__(s): s.v, s.f, s.m, s.mats = [], [], [], []
    def mi(s, mat):
        if mat not in s.mats: s.mats.append(mat)
        return s.mats.index(mat)
    def add(s, v, f, mat, M=None):
        n = len(s.v); s.v += [tuple(M @ Vector(p)) if M else tuple(p) for p in v]; s.f += [tuple(i+n for i in q) for q in f]; s.m += [s.mi(mat)]*len(f)
    def ring(s, rows, mat, M=None, closed=True, caps=False):
        """rows = list of rings with the same count"""
        n = len(rows[0]); v = [p for r in rows for p in r]; f = []
        for i in range(len(rows)-1):
            for j in range(n if closed else n-1): f.append((i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j))
        if caps: f += [tuple(range(n))[::-1], tuple(range((len(rows)-1)*n, len(rows)*n))]
        s.add(v, f, mat, M)
    def lathe(s, prof, mat, n=48, M=None, fn=None):
        rows = [[(r*math.cos(a), r*math.sin(a), z) for a in (TAU*j/n for j in range(n))] for r, z in prof]
        if fn: rows = [[fn(*p) for p in r] for r in rows]
        s.ring(rows, mat, M)
    def ell(s, c, r, mat, n=24, k=14, M=None):
        r = (r,)*3 if isinstance(r, (int, float)) else r; T = Matrix.Translation(c) @ (M or Matrix()) @ Matrix.Diagonal((*r, 1))
        s.lathe([(max(math.sin(math.pi*i/k), 1e-4), -math.cos(math.pi*i/k)) for i in range(k+1)], mat, n, T)
    def tube(s, pts, rad, mat, n=8, caps=True):
        pts = [Vector(p) for p in pts]; rad = [rad]*len(pts) if isinstance(rad, (int, float)) else rad; rows = []; up = None
        for i, p in enumerate(pts):
            d = (pts[min(i+1, len(pts)-1)]-pts[max(i-1, 0)]).normalized()
            if up is None: up = d.orthogonal().normalized()
            up = (up-d*up.dot(d)).normalized(); w = d.cross(up); rows.append([p+(up*math.cos(TAU*j/n)+w*math.sin(TAU*j/n))*rad[i] for j in range(n)])
        s.ring(rows, mat, None, True, caps)
    def box(s, c, sz, mat, M=None):
        x, y, z = (q/2 for q in sz); v = [(i*x, j*y, k*z) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]
        s.add(v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat, Matrix.Translation(c) @ (M or Matrix()))
    def obj(s, name, parent=None, smooth=True, bevel=0, angle=40):
        me = bpy.data.meshes.new(name); me.from_pydata(s.v, [], s.f); [me.materials.append(m) for m in s.mats]; me.polygons.foreach_set('material_index', s.m); me.update()
        if smooth: me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(angle))
        o = link(bpy.data.objects.new(name, me)); o.parent = parent
        if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2; b.limit_method = 'ANGLE'
        return o
def inst(o, loc, rot=(0, 0, 0), s=1, parent=None):
    c = link(bpy.data.objects.new(o.name+'_i', o.data)); c.location = loc; c.rotation_euler = rot; c.scale = (s,)*3 if isinstance(s, (int, float)) else s; c.parent = parent; return c

# ---------------------------------------------------------------- materials
class N:
    """tiny node helper"""
    def __init__(s, t): s.t = t
    def n(s, k, **kw):
        o = s.t.nodes.new(k)
        for a, b in kw.items(): setattr(o, a, b)
        return o
    def set(s, sock, v):
        if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, sock)
        elif v is not None: sock.default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and len(sock.default_value) == 4 else v
    def math(s, op, a, b=None, c=None, clamp=False):
        o = s.n('ShaderNodeMath', operation=op, use_clamp=clamp)
        for i, x in enumerate((a, b, c)):
            if x is not None: s.set(o.inputs[i], x)
        return o.outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        o = s.n('ShaderNodeMix', data_type='RGBA', blend_type=mode, clamp_factor=True); s.set(o.inputs[0], f); s.set(o.inputs[6], a); s.set(o.inputs[7], b); return o.outputs[2]
    def ramp(s, f, stops):
        o = s.n('ShaderNodeValToRGB'); e = o.color_ramp.elements
        while len(e) < len(stops): e.new(.5)
        for q, (p, c) in zip(e, stops): q.position = p; q.color = (*c, 1) if len(c) == 3 else c
        s.set(o.inputs[0], f); return o.outputs[0]
    def noise(s, scale, detail=4, vec=None, rough=.5, dist=0):
        o = s.n('ShaderNodeTexNoise'); o.inputs['Scale'].default_value = scale; o.inputs['Detail'].default_value = detail; o.inputs['Roughness'].default_value = rough; o.inputs['Distortion'].default_value = dist
        if vec: s.set(o.inputs['Vector'], vec)
        return o.outputs[0]
    def scale(s, v, k):
        o = s.n('ShaderNodeVectorMath', operation='MULTIPLY'); s.set(o.inputs[0], v); o.inputs[1].default_value = k if isinstance(k, tuple) else (k,)*3; return o.outputs[0]
FOG = .048
def sea_group():
    """Wraps a shader: blue haze over the wet part of the view ray, moving light net on upward faces."""
    if 'SEA' in bpy.data.node_groups: return bpy.data.node_groups['SEA']
    g = bpy.data.node_groups.new('SEA', 'ShaderNodeTree'); g.interface.new_socket('Shader', in_out='INPUT', socket_type='NodeSocketShader'); g.interface.new_socket('Light', in_out='INPUT', socket_type='NodeSocketFloat').default_value = 1; g.interface.new_socket('Shader', in_out='OUTPUT', socket_type='NodeSocketShader')
    h = N(g); gi, go = h.n('NodeGroupInput'), h.n('NodeGroupOutput'); geo = h.n('ShaderNodeNewGeometry'); cd = h.n('ShaderNodeCameraData'); sp, si, sn = (h.n('ShaderNodeSeparateXYZ') for _ in range(3))
    h.set(sp.inputs[0], geo.outputs['Position']); h.set(si.inputs[0], geo.outputs['Incoming']); h.set(sn.inputs[0], geo.outputs['Normal']); D = cd.outputs['View Distance']; zp = sp.outputs[2]
    zc = h.math('MULTIPLY_ADD', si.outputs[2], D, zp); lo, hi = h.math('MINIMUM', zc, zp), h.math('MAXIMUM', zc, zp); wet = h.math('DIVIDE', h.math('MULTIPLY', lo, -1), h.math('MAXIMUM', h.math('SUBTRACT', hi, lo), .001), clamp=True)
    wet = h.math('MULTIPLY', wet, h.math('LESS_THAN', lo, 0)); fac = h.math('SUBTRACT', 1, h.math('EXPONENT', h.math('MULTIPLY', h.math('MULTIPLY', wet, D), -FOG)))
    dep = h.math('DIVIDE', h.math('MULTIPLY', lo, -1), 26., clamp=True); col = h.ramp(dep, [(0, (.030, .52, .62)), (.25, (.012, .40, .56)), (.6, (.005, .16, .38)), (1, (.002, .055, .19))])
    v1 = h.n('ShaderNodeTexVoronoi', feature='SMOOTH_F1', voronoi_dimensions='2D'); v1.inputs['Scale'].default_value = 1.25; w = h.n('ShaderNodeTexNoise'); w.inputs['Scale'].default_value = .9; ph = h.n('ShaderNodeVectorMath', operation='ADD', name='caustic_phase')
    h.set(ph.inputs[0], geo.outputs['Position']); h.set(w.inputs['Vector'], ph.outputs[0]); a = h.n('ShaderNodeVectorMath', operation='ADD'); h.set(a.inputs[0], ph.outputs[0]); h.set(a.inputs[1], h.scale(w.outputs[1], .9)); h.set(v1.inputs['Vector'], a.outputs[0])
    net = h.math('MULTIPLY', h.math('POWER', v1.outputs[0], 3.0), 3.2); under = h.math('MULTIPLY', h.math('LESS_THAN', zp, -.15), h.math('MAXIMUM', sn.outputs[2], 0)); fade = h.math('EXPONENT', h.math('MULTIPLY', zp, .07))
    em = h.n('ShaderNodeEmission'); em.inputs[0].default_value = (.75, 1, .95, 1); h.set(em.inputs[1], h.math('MULTIPLY', h.math('MULTIPLY', h.math('MULTIPLY', net, under), fade), gi.outputs[1])); ad = h.n('ShaderNodeAddShader'); h.set(ad.inputs[0], gi.outputs[0]); h.set(ad.inputs[1], em.outputs[0])
    fe = h.n('ShaderNodeEmission'); h.set(fe.inputs[0], col); mx = h.n('ShaderNodeMixShader'); h.set(mx.inputs[0], fac); h.set(mx.inputs[1], ad.outputs[0]); h.set(mx.inputs[2], fe.outputs[0]); h.set(go.inputs[0], mx.outputs[0]); return g
def material(name, build, sea=1., blend=False):
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); h = N(t); out = h.n('ShaderNodeOutputMaterial'); s = build(h)
    if sea is not None: g = h.n('ShaderNodeGroup'); g.node_tree = sea_group(); h.set(g.inputs[0], s); g.inputs[1].default_value = sea; s = g.outputs[0]
    h.set(out.inputs[0], s)
    if blend: m.surface_render_method = 'BLENDED'; m.use_transparency_overlap = False
    return m
def pbr(h, col, rough=.5, metal=0, bump=None, bstr=.3, sss=0, coat=0, em=0, bdist=.02):
    p = h.n('ShaderNodeBsdfPrincipled'); h.set(p.inputs['Base Color'], col); h.set(p.inputs['Roughness'], rough); h.set(p.inputs['Metallic'], metal); p.inputs['Coat Weight'].default_value = coat
    if sss: p.inputs['Subsurface Weight'].default_value = sss; p.inputs['Subsurface Radius'].default_value = (.012, .005, .003); p.inputs['Subsurface Scale'].default_value = 1
    if em: h.set(p.inputs['Emission Color'], col); p.inputs['Emission Strength'].default_value = em
    if bump: b = h.n('ShaderNodeBump'); b.inputs['Strength'].default_value = bstr; b.inputs['Distance'].default_value = bdist; h.set(b.inputs['Height'], bump); h.set(p.inputs['Normal'], b.outputs[0])
    return p.outputs[0]
def flat(name, col, rough=.5, metal=0, coat=0, em=0, sea=.35): return material(name, lambda h: pbr(h, col, rough, metal, coat=coat, em=em), sea)
def ob(h): return h.n('ShaderNodeTexCoord').outputs['Object']
def mottled(name, a, b, scale=8, rough=.6, bstr=.4, metal=0, sea=.35, bdist=.02):
    def f(h): n = h.noise(scale, 6, ob(h), .6); return pbr(h, h.ramp(n, [(.35, a), (.68, b)]), rough, metal, n, bstr, bdist=bdist)
    return material(name, f, sea)
def wood(name='wood', a=(.55, .27, .07), b=(.78, .45, .15)):
    def f(h):
        c = h.scale(ob(h), (3, .5, 3)); n = h.noise(6, 6, c, .6, 1.2); return pbr(h, h.ramp(n, [(.3, a), (.7, b)]), .65, 0, n, .5)
    return material(name, f, .35)
def drum():
    def f(h):
        n, m = h.noise(3.2, 8, ob(h), .7), h.noise(22, 6, ob(h), .7); c = h.ramp(n, [(.3, (.60, .13, .015)), (.6, (.85, .24, .025))]); scr = h.math('GREATER_THAN', h.math('MULTIPLY', n, m), .355); return pbr(h, h.mix(scr, c, (.17, .055, .02)), h.mix(scr, (.34,)*3, (.85,)*3), .25, m, .12, coat=.2)
    return material('drum', f, .35)
def clear(name, tint, base=.06, rim=.75, em=0., pw=2.2, spec=.8):
    """Clear glass/bubble: see-through in the middle, bright at the edge."""
    def f(h):
        lw = h.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; fr = h.math('MULTIPLY_ADD', h.math('POWER', lw.outputs[1], pw), rim, base, True); t = h.n('ShaderNodeBsdfTransparent'); p = h.n('ShaderNodeBsdfPrincipled'); h.set(p.inputs['Base Color'], tint); p.inputs['Roughness'].default_value = .04; h.set(p.inputs['Emission Color'], tint); p.inputs['Emission Strength'].default_value = em
        g = h.n('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .05; mx = h.n('ShaderNodeMixShader'); h.set(mx.inputs[0], fr); h.set(mx.inputs[1], t.outputs[0]); h.set(mx.inputs[2], p.outputs[0]); a = h.n('ShaderNodeMixShader'); a.inputs[0].default_value = .06*spec; h.set(a.inputs[1], mx.outputs[0]); h.set(a.inputs[2], g.outputs[0]); return a.outputs[0]
    return material(name, f, None, True)

# ---------------------------------------------------------------- world, sun, water, ground
def world():
    w = bpy.data.worlds.new('Sky'); sc().world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear(); h = N(t); g = h.n('ShaderNodeTexCoord').outputs['Generated']; s = h.n('ShaderNodeSeparateXYZ'); h.set(s.inputs[0], g); z = s.outputs[2]
    sky = h.ramp(z, [(0, (.42, .70, .95)), (.12, (.17, .47, .88)), (.45, (.035, .20, .66)), (1, (.012, .09, .42))]); k = h.math('ADD', h.math('MAXIMUM', z, 0), .16); c = h.n('ShaderNodeCombineXYZ'); h.set(c.inputs[0], h.math('DIVIDE', s.outputs[0], k)); h.set(c.inputs[1], h.math('DIVIDE', s.outputs[1], k)); c.inputs[2].default_value = 2.4
    n = h.noise(1.05, 9, c.outputs[0], .54, .25); n2 = h.noise(1.05, 5, h.n('ShaderNodeVectorMath', operation='ADD').outputs[0], .54, .25); ad = t.nodes[-2] if False else [q for q in t.nodes if q.bl_idname == 'ShaderNodeVectorMath'][-1]; h.set(ad.inputs[0], c.outputs[0]); ad.inputs[1].default_value = (.10, .10, .05)
    d = h.math('MULTIPLY_ADD', h.math('SUBTRACT', n, n2), 5, .72, True); cloud = h.mix(d, (.62, .74, .90), (1, 1, 1)); m = h.math('MULTIPLY', h.math('SMOOTH_MIN', h.math('MULTIPLY', h.math('SUBTRACT', n, .53), 9), 1, .2), h.math('MULTIPLY', z, 9, clamp=True), clamp=True)
    b = h.n('ShaderNodeBackground'); h.set(b.inputs[0], h.mix(m, sky, cloud)); b.inputs[1].default_value = 1.35; o = h.n('ShaderNodeOutputWorld'); h.set(o.inputs[0], b.outputs[0])
def sun(el=52, az=-38, e=4.2):
    l = bpy.data.lights.new('Sun', 'SUN'); l.energy = e; l.angle = .02; l.color = (1, .95, .86); o = link(bpy.data.objects.new('Sun', l)); o.rotation_euler = (math.radians(90-el), 0, math.radians(az)); return o
def hgt(x, y):
    """Ground height: sea floor -6, beach near y=13, green hills behind, deep trench south of y=-28, reef flat in the west."""
    s = min(max((y-3.5)/12, 0), 1); s = s*s*(3-2*s); z = -6+7.1*s
    if y > 14: z += 11*math.exp(-((x+12)/17)**2-((y-40)/13)**2)+8*math.exp(-((x-22)/16)**2-((y-44)/14)**2)+3.0*(1-math.exp(-(y-14)/9))
    d = min(max((-y-24)/16, 0), 1); z -= 17*d*d*(3-2*d); a = Vector((x*.09, y*.09, 0)); z += .55*noise.noise(a)*(1 if y < 12 else .5)+.12*noise.noise(a*4); return z
def ground():
    nx, ny = 300, 300; xs = [140*(abs(u)**1.7)*(1 if u > 0 else -1) for u in np.linspace(-1, 1, nx)]; ys = [-10+130*(abs(u)**1.6)*(1 if u > 0 else -1) for u in np.linspace(-1, 1, ny)]
    def f(h):
        g = h.n('ShaderNodeNewGeometry'); s = h.n('ShaderNodeSeparateXYZ'); h.set(s.inputs[0], g.outputs['Position']); z = h.math('ADD', s.outputs[2], h.math('MULTIPLY', h.math('SUBTRACT', h.noise(.8, 4, g.outputs['Position']), .5), 1.6)); w = h.n('ShaderNodeTexWave', wave_profile='SIN'); w.inputs['Scale'].default_value = .55; w.inputs['Distortion'].default_value = 5; w.inputs['Detail'].default_value = 2; w.inputs['Detail Scale'].default_value = .7; h.set(w.inputs['Vector'], g.outputs['Position'])
        n = h.noise(.5, 5, g.outputs['Position']); sand = h.ramp(n, [(.3, (.50, .40, .24)), (.7, (.68, .57, .38))]); gr = h.ramp(h.noise(1.6, 6, g.outputs['Position'], .65), [(.3, (.045, .20, .012)), (.7, (.17, .44, .03))]); f = h.math('MULTIPLY', h.math('SUBTRACT', z, 1.75), 2.2, clamp=True); return pbr(h, h.mix(f, sand, gr), .95, 0, h.math('ADD', w.outputs[1], h.noise(9, 4, g.outputs['Position'])), .35, bdist=.05)
    B = MB(); B.ring([[(x, y, hgt(x, y)) for x in xs] for y in ys], material('ground', f, 1.), closed=False); return B.obj('Ground', angle=180)
def water(amp=.13):
    n = 260; xs = [150*(abs(u)**2.1)*(1 if u > 0 else -1) for u in np.linspace(-1, 1, n)]
    def f(h):
        geo = h.n('ShaderNodeNewGeometry'); P = geo.outputs['Position']; n = h.noise(1.1, 5, P, .55, .4); b = h.n('ShaderNodeBump'); b.inputs['Strength'].default_value = .55; b.inputs['Distance'].default_value = .16; h.set(b.inputs['Height'], n)
        lw = h.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; h.set(lw.inputs[1], b.outputs[0]); fc = lw.outputs[1]; cd = h.n('ShaderNodeCameraData'); far = h.math('DIVIDE', cd.outputs['View Distance'], 42, clamp=True); al = h.math('MAXIMUM', h.ramp(fc, [(.25, (.10,)*3), (.72, (.34,)*3), (.93, (.80,)*3)]), h.math('POWER', far, .7))
        c = h.mix(far, (.02, .34, .46), (.006, .10, .34)); p = h.n('ShaderNodeBsdfPrincipled'); h.set(p.inputs['Base Color'], c); p.inputs['Roughness'].default_value = .07; p.inputs['IOR'].default_value = 1.33; h.set(p.inputs['Normal'], b.outputs[0]); t = h.n('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = (.80, .97, .98, 1); top = h.n('ShaderNodeMixShader'); h.set(top.inputs[0], al); h.set(top.inputs[1], t.outputs[0]); h.set(top.inputs[2], p.outputs[0])
        e = h.n('ShaderNodeEmission'); wv = h.noise(.55, 6, h.scale(P, (1, 2.2, 1)), .6, .8); h.set(e.inputs[0], h.ramp(wv, [(.32, (.010, .34, .50)), (.52, (.05, .56, .66)), (.72, (.50, .92, .94))])); e.inputs[1].default_value = 1.; t2 = h.n('ShaderNodeBsdfTransparent'); un = h.n('ShaderNodeMixShader'); un.inputs[0].default_value = .86; h.set(un.inputs[1], t2.outputs[0]); h.set(un.inputs[2], e.outputs[0])
        g = h.n('ShaderNodeGroup'); g.node_tree = sea_group(); g.inputs[1].default_value = 0; h.set(g.inputs[0], un.outputs[0]); m = h.n('ShaderNodeMixShader'); h.set(m.inputs[0], geo.outputs['Backfacing']); h.set(m.inputs[1], top.outputs[0]); h.set(m.inputs[2], g.outputs[0]); return m.outputs[0]
    def wz(x, y): return amp*(noise.noise(Vector((x*.35, y*.5, 0)))+.5*noise.noise(Vector((x*.9, y*1.2, 3))))
    B = MB(); B.ring([[(x, y-5, wz(x, y-5)) for x in xs] for y in xs], material('water', f, None, True), closed=False); o = B.obj('Water', angle=180); o.visible_shadow = False; return o
def rays(c=(0, 2, 0), n=9, w=9, depth=9, k=.16):
    """Soft light shafts, on vertical cards that fade at the edges."""
    def f(h):
        uv = h.n('ShaderNodeTexCoord').outputs['Generated']; s = h.n('ShaderNodeSeparateXYZ'); h.set(s.inputs[0], uv); ed = h.math('MULTIPLY', h.math('SINE', h.math('MULTIPLY', s.outputs[0], math.pi)), h.math('POWER', s.outputs[2], 1.3)); e = h.n('ShaderNodeEmission'); e.inputs[0].default_value = (.75, 1, .97, 1); t = h.n('ShaderNodeBsdfTransparent'); m = h.n('ShaderNodeMixShader'); h.set(m.inputs[0], h.math('MULTIPLY', h.math('POWER', h.math('MAXIMUM', ed, 0), 1.6), k)); h.set(m.inputs[1], t.outputs[0]); h.set(m.inputs[2], e.outputs[0]); return m.outputs[0]
    mt = material('rays', f, None, True); out = []
    for i in range(n):
        B = MB(); x = c[0]+(i/(n-1)-.5)*w*2+R.uniform(-.6, .6); y = c[1]+R.uniform(-2, 4); a, b = R.uniform(.25, .5), R.uniform(.7, 1.4); dx = 2.2; B.add([(x-a, y, -.05), (x+a, y, -.05), (x+dx+b, y, -depth), (x+dx-b, y, -depth)], [(0, 1, 2, 3)], mt); o = B.obj('Ray'); o.visible_shadow = False; out.append(o)
    return out

# ---------------------------------------------------------------- island things
def palm_mesh():
    tr = mottled('trunk', (.30, .17, .08), (.55, .36, .19), 6); lf = mottled('leaf', (.03, .20, .015), (.16, .46, .04), 3, .5); nut = flat('nut', (.42, .22, .05)); B = MB(); H = 5.2; pts = [(1.1*(t**2), 0, H*t) for t in np.linspace(0, 1, 16)]; B.tube(pts, [.17-.085*t+.012*(i % 2) for i, t in enumerate(np.linspace(0, 1, 16))], tr, 8); top = Vector(pts[-1])
    for i in range(13):
        a = TAU*i/13+R.uniform(-.2, .2); up = R.uniform(.1, 1.); L = R.uniform(2.0, 2.6); d = Vector((math.cos(a), math.sin(a), 0)); sd = Vector((-d.y, d.x, 0)); q = [top+d*L*t*(1-.12*t)+Vector((0, 0, up*t*1.3-1.9*t*t)) for t in np.linspace(0, 1, 14)]; B.tube(q, [.03*(1-.8*t) for t in np.linspace(0, 1, 14)], lf, 4)
        for j in range(1, 14):
            p = q[j]; t = j/13; w = .62*math.sin(math.pi*min(t*.85+.12, 1))+.1; fw = (q[j]-q[j-1]).normalized()
            for s in (-1, 1):
                for o in (0, .5): b = p-fw*.17*o; tip = b+sd*s*w+fw*.28+Vector((0, 0, -.30*w)); B.add([b-fw*.045, b+fw*.045, tip+fw*.01, tip-fw*.01], [(0, 1, 2, 3)], lf)
    for i in range(5): a = TAU*i/5; B.ell(top+Vector((.15*math.cos(a), .15*math.sin(a), -.14)), .11, nut, 10, 6)
    return B.obj('Palm')
def island(n=70):
    p = palm_mesh(); p.location = (9, 17.5, hgt(9, 17.5)-.1); k = 0
    while k < n:
        x, y = R.uniform(-42, 42), R.uniform(17, 46)
        if hgt(x, y) < 1.3: continue
        inst(p, (x, y, hgt(x, y)-.1), (R.uniform(-.06, .06), R.uniform(-.06, .06), R.uniform(0, TAU)), R.uniform(.8, 1.35)); k += 1
PX, PZ = 3.4, 1.05      # pier centre line and deck height; it runs from y=1 to y=17
def pier():
    w, w2, rp = wood(), wood('wood2', (.42, .20, .06), (.62, .34, .11)), mottled('rope', (.62, .50, .32), (.88, .78, .58), 40); e = empty('Pier'); B = MB(); y = 1.
    while y < 17: B.box((PX+R.uniform(-.02, .02), y, PZ-.04), (2.3, .27, .08), w if R.random() < .6 else w2, Euler((0, 0, R.uniform(-.012, .012))).to_matrix().to_4x4()); y += .295
    for s in (-1, 1): B.box((PX+s*.85, 9, PZ-.17), (.14, 16.2, .18), w2)
    ys = [1.0+3.1*i for i in range(6)]
    for y in ys:
        for s in (-1, 1): x = PX+s*1.12; g = hgt(x, y)-.4; B.tube([(x, y, g), (x, y, PZ+.95)], .115, w, 14)
    for s in (-1, 1):
        for a, b in zip(ys, ys[1:]): B.tube([(PX+s*1.12, a+(b-a)*t, PZ+.80-.95*t*(1-t)) for t in np.linspace(0, 1, 12)], .022, rp, 6)
    B.obj('PierMesh', e, bevel=.012); return e
def nail():
    m = mottled('rust', (.16, .06, .025), (.42, .20, .09), 30, .7, .7, .5); B = MB(); B.lathe([(0.0005, -.62), (.012, -.58), (.032, -.50), (.034, .38), (.036, .40)], m, 16); B.lathe([(.0005, .47), (.075, .465), (.09, .445), (.09, .415), (.075, .40), (.03, .395)], m, 24); return B.obj('Nail')
def star(size=.5, col=(1, .72, .18)):
    def f(h): e = h.n('ShaderNodeEmission'); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = 2.6; return e.outputs[0]
    m = material('star', f, None); B = MB(); v = [(0, -.01, 0)]
    for i in range(16): a = TAU*i/16; r = size*(1 if i % 4 == 0 else .42 if i % 2 == 0 else .10); v.append((r*math.sin(a), 0, r*math.cos(a)))
    B.add(v, [(0, 1+i, 1+(i+1) % 16) for i in range(16)], m); o = B.obj('Star', smooth=False); o.visible_shadow = False; return o
def rock(name='Rock', r=.45, seed=1):
    m = mottled('stone', (.045, .055, .065), (.20, .22, .24), 7, .85, .8, bdist=.05); B = MB(); s = Vector((seed*3.1, 0, 0))
    def f(x, y, z): p = Vector((x, y, z)); q = p*(1+.55*noise.noise(p*1.1/r*.6+s)+.16*noise.noise(p*3/r*.6+s)); return (q.x, q.y*.9, max(q.z*1.1, -.8*r))
    B.lathe([(max(r*math.sin(math.pi*i/20), 1e-4), -r*math.cos(math.pi*i/20)) for i in range(21)], m, 32, None, f); return B.obj(name, angle=35)
def coral_set():
    """Five coral shapes, returned as meshes to copy."""
    out = []
    def branch(name, a, b, seed, spread, n0=5, dep=4, r=.045):
        rr = random.Random(seed); m = mottled(name, a, b, 14, .6, .5, sea=.5); B = MB()
        def go(p, d, r, k):
            L = rr.uniform(.16, .26)*(1 if k < dep else .8); q = [p]; e = d
            for i in range(3): e = (e+Vector((rr.uniform(-.22, .22), rr.uniform(-.22, .22), .10))).normalized(); q.append(q[-1]+e*L/3)
            B.tube(q, [r, r*.92, r*.85, r*.78], m, 7); B.ell(q[-1], r*.80, m, 7, 4)
            if k < dep:
                for _ in range(rr.choice((2, 2, 3))): go(q[-1], (e+Vector((rr.uniform(-spread, spread), rr.uniform(-spread, spread), rr.uniform(0, .35)))).normalized(), r*.78, k+1)
        for i in range(n0): a_ = TAU*i/n0+rr.random(); go(Vector((0, 0, -.05)), Vector((math.cos(a_)*.75, math.sin(a_)*.75, .75)).normalized(), r, 0)
        out.append(B.obj(name))
    branch('c_red', (.62, .02, .03), (.95, .12, .06), 1, .8); branch('c_pink', (.65, .04, .25), (.95, .25, .42), 2, .9, 6, 4, .038); branch('c_orange', (.85, .20, .02), (1, .50, .08), 3, .6, 6, 3, .055)
    for name, a, b, sd in (('c_blue', (.03, .10, .55), (.10, .42, .90), 4), ('c_yellow', (.75, .42, .02), (.98, .75, .12), 6)):
        rr = random.Random(sd); m = mottled(name, a, b, 10, .6, .5, sea=.5); B = MB()
        for i in range(9): x, y = rr.uniform(-.28, .28), rr.uniform(-.28, .28); H = rr.uniform(.35, .95); r = rr.uniform(.06, .10); tx = x*.5; B.lathe([(r*.7, -.1), (r*.85, H*.5), (r*1.15, H), (r*1.05, H+.03), (r*.72, H), (r*.6, H*.6)], m, 14, Matrix.Translation((x, y, 0)) @ Euler((-y*.7, x*.7, 0)).to_matrix().to_4x4())
        out.append(B.obj(name))
    for o in out: o.location = (0, -300, 0); o.hide_render = True
    return out
def reef(cs, c, n, rad, smin=.7, smax=1.6, keep=None, seed=3):
    rr = random.Random(seed); k = 0
    while k < n:
        x, y = c[0]+rr.uniform(-rad, rad), c[1]+rr.uniform(-rad, rad)
        if keep and keep(x, y): continue
        o = inst(rr.choice(cs), (x, y, hgt(x, y)-.03), (0, 0, rr.uniform(0, TAU)), rr.uniform(smin, smax)); k += 1

# ---------------------------------------------------------------- animals
def fish(kind='gold'):
    def f(h):
        s = h.n('ShaderNodeSeparateXYZ'); h.set(s.inputs[0], ob(h)); x = s.outputs[0]
        if kind == 'clown': c = h.ramp(h.math('MULTIPLY_ADD', x, 1.0, .5), [(0, (.95, .22, .01)), (.30, (.95, .22, .01)), (.31, (.95, .95, .95)), (.40, (.95, .95, .95)), (.41, (.95, .22, .01)), (.60, (.95, .22, .01)), (.61, (.95, .95, .95)), (.70, (.95, .95, .95)), (.71, (.95, .22, .01))]); t = c.node.color_ramp; t.interpolation = 'CONSTANT'
        else: c = h.ramp(h.math('MULTIPLY_ADD', s.outputs[2], 2.2, .5), [(.1, (.98, .72, .30)), (.6, (.90, .42, .03)), (.95, (.40, .16, .01))])
        return pbr(h, c, .35, 0, h.noise(50, 2, ob(h)), .1)
    m = material('fish_'+kind, f, .3); w, bl = flat('white', (.9, .9, .9), .2), flat('black', (.006, .006, .008), .12); B = MB(); rows = []; n = 18
    for i in range(15): t = i/14; r = (math.sin(math.pi*t**.72)**.8)*.17+.012; x = -.38+.72*t; rows.append([(x, r*.45*math.cos(a), r*1.05*math.sin(a)) for a in (TAU*j/n for j in range(n))])
    B.ring(rows, m, None, True, True)     # nose at -X
    def fin(pts): B.add([(x, .004, z) for x, z in pts]+[(x, -.004, z) for x, z in pts], [tuple(range(len(pts))), tuple(range(2*len(pts)-1, len(pts)-1, -1))], m)
    fin([(.30, .02), (.55, .20), (.50, .0), (.55, -.20), (.30, -.02)]); fin([(-.12, .15), (-.02, .29), (.18, .22), (.22, .09)]); fin([(.02, -.15), (.10, -.25), (.20, -.08)])
    for s in (-1, 1): B.ell((-.26, s*.058, .035), (.034, .018, .034), w, 12, 8); B.ell((-.268, s*.070, .037), (.021, .012, .021), bl, 10, 6); B.add([(-.10, s*.075, -.02), (.03, s*.15, -.07), (.05, s*.13, .0)], [(0, 1, 2)], m)
    return B.obj('Fish_'+kind)
def turtle():
    sk = mottled('t_skin', (.10, .16, .05), (.42, .48, .22), 22, .6, .4); sh = mottled('t_shell', (.16, .08, .02), (.48, .28, .09), 9, .45, .6); bl = flat('black', (.006, .006, .008), .12); B = MB(); B.ell((0, 0, 0), (.62, .50, .22), sh, 32, 16); B.ell((0, 0, -.07), (.55, .45, .16), sk, 24, 12); B.ell((-.74, 0, .02), (.19, .125, .12), sk, 20, 12); B.tube([(-.45, 0, 0), (-.68, 0, .02)], .09, sk, 12)
    for s in (-1, 1):
        B.ell((-.83, s*.085, .055), .024, bl, 10, 6); B.ell((-.46, s*.72, .02), (.17, .46, .035), sk, 16, 8, Euler((s*.35, 0, s*.65)).to_matrix().to_4x4()); B.ell((.55, s*.36, -.03), (.24, .10, .03), sk, 12, 8, Euler((0, 0, s*.6)).to_matrix().to_4x4())
    return B.obj('Turtle')
def gull():
    w, g, bl, y = flat('g_white', (.88, .90, .92), .7), flat('g_grey', (.36, .42, .50), .7), flat('black', (.006, .006, .008), .12), flat('g_beak', (.95, .50, .03), .4); B = MB(); B.ell((0, 0, 0), (.30, .10, .10), w); B.ell((-.30, 0, .06), (.09, .075, .075), w); B.lathe([(.028, 0), (.001, .12)], y, 10, Matrix.Translation((-.37, 0, .05)) @ Euler((0, -math.pi/2, 0)).to_matrix().to_4x4()); B.box((.33, 0, .0), (.22, .12, .015), w)
    for s in (-1, 1):
        B.ell((-.345, s*.055, .085), .012, bl, 8, 5); rows = []
        for t in np.linspace(0, 1, 9): yy = s*(.05+.95*t); z = .06+.34*math.sin(t*2.0); c = .22*(1-.75*t**2); x0 = -.10+.16*t*t; rows.append([(x0-c*.5, yy, z), (x0, yy, z+.018), (x0+c*.5, yy, z), (x0, yy, z-.006)])
        B.ring(rows[:7], w if False else g); B.ring(rows[6:], bl)
    return B.obj('Gull')

# ---------------------------------------------------------------- submarines
def black_sub():
    """About 30 m: long round nose at +X."""
    m = mottled('hull', (.010, .012, .016), (.035, .040, .048), 1.2, .32, .1, .3); rd = mottled('hullred', (.22, .02, .015), (.40, .04, .025), 2, .5); w = flat('white', (.9, .9, .9), .2); B = MB(); rows = []; n = 40
    for i in range(41): t = i/40; r = 1.75*min(1, math.sqrt(max(1-(max(.80, t)-.80)**2/.04, 0)))*min(1, .06+.94*math.sin(min(t/.34, 1)*math.pi/2)); rows.append([(-14+28*t, max(r, .02)*math.cos(a), max(r, .02)*math.sin(a)) for a in (TAU*j/n for j in range(n))])
    B.ring(rows, m); B.m = [B.mi(rd) if B.v[f[0]][2] < -.75 and B.v[f[2]][2] < -.6 else q for f, q in zip(B.f, B.m)]
    def slab(c, L, W, H, mt, taper=.8, M=None): B.ring([[(L/2*k*(abs(math.cos(a))**.6)*(1 if math.cos(a) > 0 else -1), W/2*k*math.sin(a), z) for a in (TAU*j/20 for j in range(20))] for k, z in ((1, 0), (.97, H*.6), (taper, H*.97), (taper*.9, H))], mt, Matrix.Translation(c) @ (M or Matrix()), True, True)
    slab((3.5, 0, 1.55), 4.2, 1.1, 2.3, m, .88); slab((3.6, 0, 2.6), 1.4, 5.0, .16, m)
    for x, h in ((3.0, 1.5), (3.6, 2.0), (4.2, 1.1)): B.tube([(x, 0, 3.7), (x, 0, 3.7+h)], .07, m, 10)
    for q in range(4): slab((-12.4, 0, 0), 1.9, .22, 3.1, m, .7, Euler((q*math.pi/2, 0, 0)).to_matrix().to_4x4())
    for i in range(7): B.box((-6.5+i*1.05, 0, 1.68), (.62, 1.3, .06), flat('hatch', (.05, .055, .065), .5))
    B.tube([(12.2, -1.18, .55), (9, -1.60, .6), (6, -1.66, .6)], .035, w, 6); return B.obj('BlackSub')
def yellow_sub():
    """Cute one-man submarine, front glass ball towards -Y; returns the empty. Seat floor at z=-.55."""
    y, g, k, st = flat('y_paint', (.98, .56, .015), .25, 0, .6), flat('y_grey', (.10, .13, .17), .35, .5), flat('black', (.006, .006, .008), .12), flat('steel', (.55, .60, .66), .22, .9); lg = flat('lamp', (1, .92, .70), .3, em=3); e = empty('YellowSub'); B = MB(); Rx = Euler((math.pi/2, 0, 0)).to_matrix().to_4x4()
    # shell: ball open in front (the opening faces -Y)
    a0 = math.radians(50); prof = [(1.18*math.sin(a), 1.18*math.cos(a)) for a in np.linspace(a0, math.pi-.001, 30)]; B.lathe(prof, y, 64, Rx); B.lathe([(1.06*math.sin(a), 1.06*math.cos(a)) for a in np.linspace(math.pi-.001, a0, 24)], flat('y_in', (.02, .10, .26), .6), 48, Rx)
    c, r = 1.18*math.cos(a0), 1.18*math.sin(a0); B.lathe([(r+.09*math.cos(a), c+.09*math.sin(a)) for a in np.linspace(0, TAU, 14)], y, 64, Rx); B.lathe([(r-.035+.05*math.cos(a), c+.05+.05*math.sin(a)) for a in np.linspace(0, TAU, 10)], g, 64, Rx)
    for i in range(20): a = TAU*i/20; B.ell(((r+.02)*math.cos(a), -(c+.085), (r+.02)*math.sin(a)), .022, st, 8, 5)
    B.lathe([(.36, 1.02), (.36, 1.28), (.30, 1.36), (.001, 1.37)], g, 32); B.lathe([(.39, 1.20), (.42, 1.23), (.39, 1.26)], y, 32); B.box((0, .15, 1.14), (.34, 1.7, .22), y)
    for s in (-1, 1):
        M = Matrix.Translation((s*1.42, .1, -.38)); B.lathe([(.30, -.42), (.36, -.30), (.38, .1), (.33, .42), (.27, .42), (.28, .0), (.27, -.40), (.30, -.42)], y, 40, M @ Rx); B.ell((s*1.42, .1, -.38), (.09, .30, .09), g, 16, 10); B.tube([(s*1.0, .1, -.32), (s*1.2, .1, -.36)], .11, g, 14)
        for q in range(5): B.box((0, 0, .16), (.10, .03, .22), g, M @ Euler((0, q*TAU/5, 0)).to_matrix().to_4x4() @ Matrix.Translation((0, -.1, 0)))
        B.tube([(s*.62, -.45, -1.16), (s*.62, .75, -1.16)], .085, g, 14); B.tube([(s*.62, .1, -1.16), (s*.52, .1, -.92)], .06, g, 10)
        B.tube([(s*.66, -.55, 1.0), (s*.66, -.82, 1.02)], .12, g, 20); B.ell((s*.66, -.83, 1.02), (.10, .03, .10), lg, 16, 8)
    B.box((0, 1.35, .35), (.07, .55, .75), y)
    B.box((0, .25, -.62), (.80, .62, .12), g); B.box((0, .60, -.18), (.72, .12, .95), g)
    B.obj('YSubMesh', e, bevel=.008); G = MB(); G.lathe([(max(1.16*math.sin(a), .0005), 1.16*math.cos(a)) for a in np.linspace(.0, a0, 14)], clear('dome', (.80, .97, 1), .03, .55), 64, Rx); gl = G.obj('YSubGlass', e); gl.visible_shadow = False; return e

# ---------------------------------------------------------------- barrel and its parts
BR, BH = .44, 1.12
def barrel(crush=0., parent=None):
    m = drum(); ins = flat('drum_in', (.16, .05, .015), .7, .2); rub = flat('rubber', (.012, .013, .016), .45); lab = mottled('paper', (.72, .42, .16), (.88, .60, .28), 12, .8)
    def f(x, y, z):
        if not crush: return (x, y, z)
        a = math.atan2(y, x); t = z/BH; w = math.sin(math.pi*min(max(t, 0), 1))**.8; k = 1-crush*w*(.24+.22*math.sin(3*a+5*t)+.14*noise.noise(Vector((x*5, y*5, z*4)))*2); return (x*k+crush*.07*w*math.sin(4*t), y*k, z*(1-.12*crush)+crush*.035*math.sin(2*a)*t)
    p = [(.001, .02), (BR-.03, .02), (BR-.02, 0), (BR+.012, .0), (BR+.012, .03), (BR, .045)]
    for z0, z1 in ((.05, .36), (.40, .72), (.76, BH-.05)):
        p += [(BR, z) for z in np.linspace(z0, z1, 7)]
        if z1 < .8: p += [(BR+.022, z1+.012), (BR+.022, z1+.028)]
    p += [(BR, BH-.03)]; B = MB(); B.lathe(p, m, 96, None, f); ri = BR-.012-.20*(crush > 0); B.lathe([(BR, BH-.03), (BR-.012, BH-.03), (ri, .8), (ri, .3), (BR-.02, .04), (.001, .04)], ins, 64, None, f); B.lathe([(BR+.03*math.cos(a), BH-.01+.036*math.sin(a)) for a in np.linspace(0, TAU, 13)], rub, 64, None, f)
    L = [[f((BR+.006)*math.cos(a), (BR+.006)*math.sin(a), z) for a in np.linspace(-1.42, -.82, 9)] for z in np.linspace(.82, 1.02, 5)]; B.ring(L, lab, closed=False); return B.obj('Barrel', parent, angle=30)
def dome(parent):
    B = MB(); r = BR+.05; B.lathe([(r, 0), (r, .22)]+[(max(r*math.cos(a), .0005), .22+r*1.12*math.sin(a)) for a in np.linspace(.05, math.pi/2, 18)], clear('dome', (.80, .97, 1), .03, .55), 64); o = B.obj('Dome', parent); o.location.z = BH; o.visible_shadow = False; return o
def stones(parent):
    rp = mottled('rope', (.62, .50, .32), (.88, .78, .58), 40)
    for s in (-1, 1):
        o = rock('Stone', .33, 2+s); o.parent = parent; o.location = (s*.82, -.05, .30); B = MB(); c = Vector((s*.82, -.05, .30))
        for a in (0, math.pi/2): B.tube([c+Vector((.375*math.cos(q)*math.cos(a), .36*math.cos(q)*math.sin(a), .40*math.sin(q))) for q in np.linspace(-.6, math.pi+.6, 24)], .02, rp, 7)
        B.tube([c+Vector((0, 0, .39)), (s*(BR+.06), 0, BH-.08), (s*(BR+.01), 0, BH-.02)], .02, rp, 7); B.obj('Rope', parent)
def tanks(parent, fill=.6):
    y, w = flat('t_yel', (.96, .50, .02), .35, 0, .3), flat('t_water', (.03, .30, .92), .25, em=.25); st = flat('steel', (.55, .60, .66), .22, .9)
    for s in (-1, 1):
        c = Matrix.Translation((s*.80, -.02, .18)); B = MB(); r = .20
        for z0, k in ((0, -1), (.80, 1)): B.lathe([(r+.025, z0-.05), (r+.03, z0), (r+.025, z0+.05), (.10, z0+k*.10), (.001, z0+k*.11)] if k > 0 else [(.001, z0-.11), (.10, z0-.10), (r+.025, z0-.05), (r+.03, z0), (r+.025, z0+.05)], y, 36, c)
        B.tube([(s*.42, 0, .42), (s*.62, 0, .42)], .03, st, 10); B.tube([(s*.42, 0, .78), (s*.62, 0, .78)], .03, st, 10); B.obj('TankCaps', parent)
        if fill > 0: W = MB(); W.lathe([(.001, .03), (r-.015, .03), (r-.015, .03+.74*fill), (.001, .035+.74*fill)], w, 32, c); W.obj('TankWater', parent)
        G = MB(); G.lathe([(r, .02), (r, .78)], clear('tankglass', (.85, .97, 1), .10, .6), 40, c); g = G.obj('TankGlass', parent); g.visible_shadow = False
def bottle(parent):
    b, st, k = flat('gasblue', (.02, .16, .62), .3, .1, .5), flat('steel', (.55, .60, .66), .22, .9), flat('rubber', (.012, .013, .016), .45); B = MB(); M = Matrix.Translation((.10, -.60, .30)); B.lathe([(.001, 0), (.10, 0), (.115, .02), (.12, .06), (.12, .34), (.10, .41), (.055, .455), (.03, .47), (.03, .50)], b, 36, M); B.lathe([(.075, .43), (.078, .54), (.070, .54), (.068, .43)], b, 28, M); B.tube([(.10, -.60, .79), (.10, -.60, .86)], .022, st, 10); B.box((.10, -.60, .86), (.09, .03, .025), st); B.lathe([(.123, .14), (.127, .15), (.123, .17)], k, 36, M)
    for s in (-1, 1): B.tube([(.10, -.60, .83), (.10+s*.22, -.62, .92), (s*.55, -.40, 1.02), (s*.78, -.12, 1.10)], .014, k, 8)
    return B.obj('Bottle', parent)
def fan(parent, a=0.):
    y, st = flat('t_yel', (.96, .50, .02), .35, 0, .3), flat('steel', (.55, .60, .66), .22, .9); e = empty('Fan', (0, BR+.02, .55), parent); B = MB(); B.tube([(0, 0, 0), (0, .24, 0)], .05, st, 14); h = empty('FanHub', (0, .27, 0), e); B.obj('FanAxle', e); B = MB(); B.ell((0, 0, 0), (.075, .11, .075), y, 18, 10)
    for q in range(4):
        M = Euler((0, q*TAU/4, 0)).to_matrix().to_4x4(); rows = []
        for t in np.linspace(0, 1, 8): w = .05+.11*math.sin(math.pi*(t*.8+.12)); an = .9-.45*t; rows.append([(w*math.cos(an)*u, w*math.sin(an)*u, .06+.31*t) for u in (-1, -.3, .4, 1)])
        B.ring(rows, y, M, False)
    o = B.obj('FanBlades', h); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .014; h.rotation_euler.y = a; return h
def fins(parent, a=.35):
    y = flat('t_yel', (.96, .50, .02), .35, 0, .3); st = flat('steel', (.55, .60, .66), .22, .9); out = []
    for s in (-1, 1): e = empty('Fin', (s*.36, BR-.06, .52), parent); B = MB(); B.box((0, .30, 0), (.035, .34, .46), y); B.tube([(0, .0, .0), (0, .15, 0)], .025, st, 8); B.obj('FinMesh', e, bevel=.01); e.rotation_euler.z = a; out.append(e)
    return out
def ball(gap=.5):
    """Two thick steel half balls that close along X."""
    def f(h): n = h.noise(5, 5, ob(h), .6); return pbr(h, h.ramp(n, [(.3, (.42, .49, .56)), (.7, (.62, .69, .76))]), .36, .55, n, .06)
    st, y, rv = material('ballsteel', f, .3), flat('t_yel', (.96, .50, .02), .35, 0, .3), flat('steel', (.55, .60, .66), .22, .9); e = empty('Ball'); r = 1.25
    for s in (-1, 1):
        B = MB(); M = Euler((0, s*math.pi/2, 0)).to_matrix().to_4x4(); B.lathe([(max(r*math.cos(a), .0005), r*math.sin(a)) for a in np.linspace(0, math.pi/2, 24)], st, 72, M); B.lathe([(max((r-.13)*math.cos(a), .0005), (r-.13)*math.sin(a)) for a in np.linspace(math.pi/2, 0, 20)], st, 72, M); B.lathe([(r-.13, 0), (r, 0)], rv, 72, M); B.lathe([(r+.005, 0), (r+.045, 0), (r+.045, .13), (r+.005, .13)], y, 72, M)
        for i in range(24): a = TAU*i/24; B.ell((s*.065, (r+.045)*math.cos(a), (r+.045)*math.sin(a)), .028, rv, 10, 6)
        o = B.obj('Half', e, angle=50); o.location.x = s*gap
    return e

# ---------------------------------------------------------------- arrows, bubbles, splash
ACOL = {'green': (.04, .75, .08), 'blue': (.03, .30, .95), 'red': (.90, .02, .015)}
def arrow(loc, d, L=.8, col='green', s=1.):
    m = flat('arrow_'+col, ACOL[col], .35, 0, .3, em=.35, sea=0); B = MB(); h = .30*s; B.lathe([(.0005, 0), (.062*s, 0), (.062*s, L-h), (.155*s, L-h), (.0005, L)], m, 28); o = B.obj('Arrow_'+col, angle=30); o.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler(); o.location = Vector(loc)-Vector(d).normalized()*L; o.visible_shadow = False; return o
def bubbles(c, spread, n, r0=.015, r1=.07, seed=1, name='Bubbles'):
    rr = random.Random(seed); m = clear('bubble', (.85, 1, 1), .05, .85, .25, 2.6); B = MB()
    for _ in range(n): B.ell([c[i]+rr.gauss(0, spread[i]) for i in range(3)], r0+(r1-r0)*rr.random()**2.4, m, 16, 10)
    o = B.obj(name); o.visible_shadow = False; return o
def splash(c, r=.8, h=1.5, n=260, seed=2, lean=.55):
    """Rising crown with fingers, foam ring and stretched glassy drops."""
    rr = random.Random(seed); m = clear('splash', (.80, .95, 1), .26, .85, .22, 1.2, 1.6); d = clear('drop', (.88, .98, 1), .22, .95, .35, 1.2, 2.2); B = MB(); k = 120; rows = []; fing = [rr.uniform(.35, 1) for _ in range(26)]
    for t in np.linspace(0, 1, 16):
        row = []
        for j in range(k): a = TAU*j/k; q = a/TAU*26; i = int(q) % 26; u = q-int(q); hh = h*(.30+.70*(fing[i]*math.sin(math.pi*u)**1.6))*(.8+.4*noise.noise(Vector((math.cos(a)*2, math.sin(a)*2, seed)))); rad = r*(1+lean*t**1.5)+.06*noise.noise(Vector((a*4, t*4, seed))); row.append((c[0]+rad*math.cos(a), c[1]+rad*math.sin(a), c[2]-.05+hh*t))
        rows.append(row)
    B.ring(rows, m)
    for _ in range(n):
        a = rr.uniform(0, TAU); q = rr.random(); rad = r*(1+lean)*(.75+.9*q); z = h*rr.uniform(.35, 1.5)*(1-.35*q); v = Vector((math.cos(a)*.7, math.sin(a)*.7, 1.1-1.3*q)).normalized(); s = rr.uniform(.012, .045)*(.6+.4*r); B.ell((c[0]+rad*math.cos(a), c[1]+rad*math.sin(a), c[2]+z), (s*.75, s*.75, s*rr.uniform(1.5, 3.2)), d, 10, 7, v.to_track_quat('Z', 'Y').to_matrix().to_4x4())
    o = B.obj('Splash', angle=180); o.visible_shadow = False; F_ = MB(); fm = material('foam', lambda h: foam(h), None, True); rows = [[(c[0]+q*math.cos(TAU*j/96), c[1]+q*math.sin(TAU*j/96), c[2]+.10+.03*noise.noise(Vector((q*3, j*.3, 0)))) for j in range(96)] for q in np.linspace(r*.6, r*2.6, 14)]; F_.ring(rows, fm); f = F_.obj('Foam', angle=180); f.visible_shadow = False; a = f.data.color_attributes.new('fade', 'FLOAT_COLOR', 'POINT')
    for i in range(14):
        for j in range(96): v = math.sin(math.pi*min(1, (i+.6)/13))**.8; a.data[i*96+j].color = (v, v, v, 1)
    return o
def foam(h):
    n = h.noise(5, 8, h.n('ShaderNodeNewGeometry').outputs['Position'], .7, .6); at = h.n('ShaderNodeVertexColor', layer_name='fade'); f = h.math('MULTIPLY', h.math('SUBTRACT', h.math('MULTIPLY', n, h.math('ADD', at.outputs[0], .25)), .42), 6, clamp=True); t = h.n('ShaderNodeBsdfTransparent'); m = h.n('ShaderNodeMixShader'); h.set(m.inputs[0], f); h.set(m.inputs[1], t.outputs[0]); h.set(m.inputs[2], pbr(h, (.92, .97, 1), .8, em=.15)); return m.outputs[0]
