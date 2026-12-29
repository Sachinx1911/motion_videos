"""Handmade-miniature toolkit: clay, wool, cloth, wood, brass and puppets, all by code.
Positions are written as (x, y up, z towards the lobby); P() turns them into Blender's axes."""
import bpy, bmesh, math, random, os
from mathutils import Vector, Matrix, Euler, Quaternion
from mathutils.bvhtree import BVHTree
pi = math.pi; HERE = os.path.dirname(os.path.abspath(__file__))
P = lambda x, y, z: Vector((x, -z, y))
C = Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0)))          # my axes -> Blender axes
def Rj(rx, ry, rz): return (C @ (Matrix.Rotation(rx, 3, 'X') @ Matrix.Rotation(ry, 3, 'Y') @ Matrix.Rotation(rz, 3, 'Z')) @ C.transposed())
def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
# ---------- scene ----------
def new_scene(samples=64, w=1080, h=1920, pct=100):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = w, h, pct
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.refresh_devices()
    for d in p.devices: d.use = d.type == 'OPTIX'
    c = sc.cycles; c.device = 'GPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
    c.use_denoising = True; c.denoiser = 'OPTIX'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.max_bounces = 6; c.diffuse_bounces = 3; c.glossy_bounces = 5; c.transmission_bounces = 4; c.sample_clamp_indirect = 4; c.caustics_reflective = c.caustics_refractive = False; c.blur_glossy = .5
    r.use_persistent_data = True; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
    r.image_settings.file_format = 'PNG'; r.film_transparent = False
    return sc
def coll(name):
    c = bpy.data.collections.new(name); bpy.context.scene.collection.children.link(c); return c
CUR = [None]
def link(o, parent=None):
    (CUR[0] or bpy.context.scene.collection).objects.link(o)
    if parent: o.parent = parent
    return o
def empty(name='e', parent=None, at=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); link(o, parent); o.location = P(*at); return o
# ---------- materials ----------
MATS = {}
def mat(color, rough=.5, metal=0, sss=0, coat=0, sheen=0, bumps=(), var=.08, vscale=6, emit=0, img=None, imgscale=1, wear=None, spec=.5, alpha=1):
    key = repr((color, rough, metal, sss, coat, sheen, tuple(bumps), var, vscale, emit, img, imgscale, wear, spec, alpha))
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new('m%d' % len(MATS)); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); L = nt.links
    def n(t, **k):
        x = nt.nodes.new(t)
        for a, v in k.items():
            if a[0] == '_': x.inputs[a[1:].replace('_', ' ')].default_value = v
            else: setattr(x, a, v)
        return x
    out = n('ShaderNodeOutputMaterial'); b = n('ShaderNodeBsdfPrincipled'); L.new(b.outputs[0], out.inputs[0]); tc = n('ShaderNodeTexCoord'); co = tc.outputs['Object']
    I = b.inputs; I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = (.05, .022, .012); I['Subsurface Scale'].default_value = .6
    I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .15; I['Sheen Weight'].default_value = sheen; I['Sheen Roughness'].default_value = .4; I['Specular IOR Level'].default_value = spec
    if img:
        t = n('ShaderNodeTexImage', image=bpy.data.images.load(img, check_existing=True)); L.new(tc.outputs['UV'], t.inputs[0]); base = t.outputs[0]
    else:
        q = n('ShaderNodeRGB'); q.outputs[0].default_value = lin(color); base = q.outputs[0]
    if wear:                                   # second colour showing through in patches
        ns = n('ShaderNodeTexNoise', _Scale=wear[1], _Detail=8, _Roughness=.65); L.new(co, ns.inputs['Vector']); rp = n('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = wear[2]; rp.color_ramp.elements[1].position = wear[2]+.06; L.new(ns.outputs[0], rp.inputs[0])
        mx = n('ShaderNodeMix', data_type='RGBA'); L.new(rp.outputs[0], mx.inputs[0]); L.new(base, mx.inputs[6]); mx.inputs[7].default_value = lin(wear[0]); base = mx.outputs[2]
    if var:
        ns = n('ShaderNodeTexNoise', _Scale=vscale, _Detail=5); L.new(co, ns.inputs['Vector']); mr = n('ShaderNodeMapRange'); mr.inputs[1].default_value = .3; mr.inputs[2].default_value = .7; mr.inputs[3].default_value = 1-var*1.6; mr.inputs[4].default_value = 1+var; L.new(ns.outputs[0], mr.inputs[0])
        hs = n('ShaderNodeHueSaturation'); L.new(base, hs.inputs['Color']); L.new(mr.outputs[0], hs.inputs['Value']); base = hs.outputs[0]
        ra = n('ShaderNodeMapRange'); ra.inputs[1].default_value = .3; ra.inputs[2].default_value = .7; ra.inputs[3].default_value = rough*.82; ra.inputs[4].default_value = min(1, rough*1.2); L.new(ns.outputs[0], ra.inputs[0]); L.new(ra.outputs[0], I['Roughness'])
    L.new(base, I['Base Color'])
    if emit: L.new(base, I['Emission Color']); I['Emission Strength'].default_value = emit
    if alpha < 1: I['Alpha'].default_value = alpha
    prev = None
    for kind, scale, st in bumps:
        if kind == 'noise': t = n('ShaderNodeTexNoise', _Scale=scale, _Detail=6, _Roughness=.6); L.new(co, t.inputs['Vector']); h = t.outputs[0]; dist = .5/scale
        elif kind == 'finger':                 # finger prints pressed in clay
            t = n('ShaderNodeTexWave', wave_type='RINGS', rings_direction='SPHERICAL', _Scale=scale, _Distortion=5, _Detail=1); t.inputs['Detail Scale'].default_value = .25; L.new(co, t.inputs['Vector'])
            a = n('ShaderNodeTexNoise', _Scale=7, _Detail=1); L.new(co, a.inputs['Vector']); mr = n('ShaderNodeMapRange'); mr.inputs[1].default_value = .52; mr.inputs[2].default_value = .62; L.new(a.outputs[0], mr.inputs[0]); mu = n('ShaderNodeMath', operation='MULTIPLY'); L.new(t.outputs[1], mu.inputs[0]); L.new(mr.outputs[0], mu.inputs[1]); h = mu.outputs[0]; dist = .12/scale
        elif kind in ('weave', 'yarn', 'knit'):
            src = tc.outputs['UV'] if kind == 'yarn' else co; mp = n('ShaderNodeMapping'); L.new(src, mp.inputs[0])
            if kind == 'yarn': mp.inputs['Scale'].default_value = (scale, 2.2, 1); w = n('ShaderNodeTexWave', bands_direction='DIAGONAL', _Scale=.45, _Distortion=.6); L.new(mp.outputs[0], w.inputs['Vector']); h = w.outputs[1]; dist = .006
            else:
                hs2 = []
                for d in ('X', 'Z'): w = n('ShaderNodeTexWave', bands_direction=d, _Scale=scale, _Distortion=.5); L.new(mp.outputs[0], w.inputs['Vector']); hs2.append(w.outputs[1])
                mu = n('ShaderNodeMath', operation='ADD'); L.new(hs2[0], mu.inputs[0]); L.new(hs2[1], mu.inputs[1]); h = mu.outputs[0]; dist = .1/scale
        elif kind == 'grain':
            mp = n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale, scale, scale*.06); L.new(co, mp.inputs[0]); t = n('ShaderNodeTexNoise', _Scale=1, _Detail=8, _Roughness=.7); L.new(mp.outputs[0], t.inputs['Vector']); h = t.outputs[0]; dist = .004
        elif kind == 'brush':
            mp = n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale, scale, scale*.01); L.new(co, mp.inputs[0]); t = n('ShaderNodeTexNoise', _Scale=1, _Detail=3); L.new(mp.outputs[0], t.inputs['Vector']); h = t.outputs[0]; dist = .001
        elif kind == 'flute': w = n('ShaderNodeTexWave', bands_direction='X', _Scale=scale); L.new(co, w.inputs['Vector']); h = w.outputs[1]; dist = .012
        bp = n('ShaderNodeBump', _Strength=st, _Distance=dist); L.new(h, bp.inputs['Height'])
        if prev: L.new(prev, bp.inputs['Normal'])
        prev = bp.outputs[0]
    if prev: L.new(prev, I['Normal'])
    MATS[key] = m; return m
def woodm(c1, c2, rough=.38, scale=9, axis='z', coat=.25):
    key = ('wood', c1, c2, rough, scale, axis)
    if key in MATS: return MATS[key]
    m = bpy.data.materials.new('wood'); m.use_nodes = True; nt = m.node_tree; L = nt.links; b = nt.nodes['Principled BSDF']; n = nt.nodes.new
    tc = n('ShaderNodeTexCoord'); oi = n('ShaderNodeObjectInfo'); mp = n('ShaderNodeMapping'); s = {'z': (scale, scale, scale*.07), 'x': (scale*.07, scale, scale), 'y': (scale, scale*.07, scale)}[axis]; mp.inputs['Scale'].default_value = s
    ad = n('ShaderNodeVectorMath'); L.new(tc.outputs['Object'], ad.inputs[0]); mv = n('ShaderNodeMath'); mv.operation = 'MULTIPLY'; mv.inputs[1].default_value = 31; L.new(oi.outputs['Random'], mv.inputs[0]); L.new(mv.outputs[0], ad.inputs[1]); L.new(ad.outputs[0], mp.inputs[0])
    t = n('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 1; t.inputs['Detail'].default_value = 10; t.inputs['Roughness'].default_value = .62; t.inputs['Distortion'].default_value = 1.1; L.new(mp.outputs[0], t.inputs['Vector'])
    r = n('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = .36; e[0].color = lin(c2); e[1].position = .66; e[1].color = lin(c1); L.new(t.outputs[0], r.inputs[0])
    t2 = n('ShaderNodeTexNoise'); mp2 = n('ShaderNodeMapping'); mp2.inputs['Scale'].default_value = tuple(v*14 for v in s); L.new(ad.outputs[0], mp2.inputs[0]); L.new(mp2.outputs[0], t2.inputs['Vector']); t2.inputs['Scale'].default_value = 1
    mx = n('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .45; L.new(r.outputs[0], mx.inputs[6]); L.new(t2.outputs[0], mx.inputs[7]); hs = n('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value = 1.35; L.new(mx.outputs[2], hs.inputs['Color']); L.new(hs.outputs[0], b.inputs['Base Color'])
    bp = n('ShaderNodeBump'); bp.inputs['Strength'].default_value = .25; bp.inputs['Distance'].default_value = .003; L.new(t2.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .2
    MATS[key] = m; return m
clay = lambda c, rough=.5, **k: mat(c, rough, sss=.12, bumps=(('noise', 14, .25), ('finger', 45, .35)), var=.05, **k)
cloth = lambda c, s=58, **k: mat(c, .85, sheen=.35, bumps=(('noise', 9, .4), ('weave', s, .4)), var=.07, **k)
yarn = lambda c: mat(c, .75, sheen=.3, bumps=(('yarn', 26, .9),), var=.12, vscale=20)
brass = lambda: mat('#d9a24a', .24, 1, bumps=(('noise', 5, .06),), var=.12, vscale=9, wear=('#a8702c', 7, .60))
paint = lambda c, r=.45, w='#c9b28a': mat(c, r, coat=.15, bumps=(('noise', 22, .18),), var=.06, wear=(w, 9, .72))
# ---------- meshes ----------
def mesh(name, v, f, m=None, parent=None, smooth=True, uv=None):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(a) for a in v], [], f)
    if uv: l = me.uv_layers.new(); [setattr(l.data[i], 'uv', uv[me.loops[i].vertex_index]) for i in range(len(me.loops))]
    if smooth: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o = bpy.data.objects.new(name, me); link(o, parent)
    if m: me.materials.append(m)
    return o
def box(parent, w, h, d, m, x, y, z, r=.012, seg=3, ry=0, rz=0, rx=0):
    a, b, c = w/2, d/2, h/2; v = [(i*a, j*b, k*c) for k in (-1, 1) for j in (-1, 1) for i in (-1, 1)]
    o = mesh('box', v, [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)], m, parent, False); o.location = P(x, y, z)
    if rx or ry or rz: o.rotation_euler = Rj(rx, ry, rz).to_euler()
    if r: q = o.modifiers.new('b', 'BEVEL'); q.width = min(r, a*.98, b*.98, c*.98); q.segments = seg; o.data.polygons.foreach_set('use_smooth', [True]*6)
    return o
def lathe(parent, prof, m, at=(0, 0, 0), seg=48, sz=1, wob=None, uvs=1, cap=True):
    v = []; f = []; uv = []; n = len(prof)
    for i, (r, y) in enumerate(prof):
        for j in range(seg):
            a = 2*pi*j/seg; k = r*(1+(wob(a, y) if wob else 0)); v.append(P(k*math.sin(a), y, k*math.cos(a)*sz)); uv.append((j/seg*uvs, i/(n-1)))
    f = [(i*seg+j, i*seg+(j+1) % seg, (i+1)*seg+(j+1) % seg, (i+1)*seg+j) for i in range(n-1) for j in range(seg)]
    if cap: f += [tuple(range(seg))[::-1], tuple((n-1)*seg+j for j in range(seg))]
    o = mesh('lathe', v, f, m, parent, uv=uv); o.location = P(*at); return o
def cyl(parent, r, h, m, x, y, z, rx=0, rz=0, ry=0, r2=None, seg=40, bev=.006):
    r2 = r if r2 is None else r2; bev = min(bev, h*.3, r*.5, max(r2, .001)*.5); o = lathe(parent, [(max(r-bev, .0005), -h/2), (r, -h/2+bev), (r2, h/2-bev), (max(r2-bev, .0005), h/2)], m, (x, y, z), seg); o.rotation_euler = Rj(rx, ry, rz).to_euler(); return o
def ball(parent, r, m, x, y, z, s=(1, 1, 1), seg=32):
    pr = [(r*math.sin(pi*i/18)+1e-5, -r*math.cos(pi*i/18)) for i in range(19)]; o = lathe(parent, pr, m, (x, y, z), seg); o.scale = (s[0], s[2], s[1]); return o
def torus(parent, R, r, m, x, y, z, rx=0, ry=0, rz=0, seg=64, arc=1):
    k = 12; v = [((R+r*math.cos(b))*math.cos(a), (R+r*math.cos(b))*math.sin(a), r*math.sin(b)) for a in (2*pi*arc*i/seg for i in range(seg+(arc < 1))) for b in (2*pi*j/k for j in range(k))]; N = len(v)//k
    f = [(i*k+j, ((i+1) % N)*k+j, ((i+1) % N)*k+(j+1) % k, i*k+(j+1) % k) for i in range(N if arc == 1 else N-1) for j in range(k)]
    o = mesh('torus', v, f, m, parent); o.location = P(x, y, z); o.rotation_euler = Rj(rx, ry, rz).to_euler(); return o   # lies flat, axis up
def tube(parent, pts, r, m, radii=None, res=6, kind='NURBS', name='tube'):
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6 if r > .03 else 3; c.resolution_u = res; c.use_fill_caps = True; add_spline(c, pts, radii, kind)
    if m: c.materials.append(m)
    o = bpy.data.objects.new(name, c); link(o, parent); return o
def add_spline(c, pts, radii=None, kind='NURBS'):
    s = c.splines.new(kind); s.points.add(len(pts)-1); s.use_endpoint_u = True; s.order_u = min(4, len(pts)); s.use_smooth = True
    for i, p in enumerate(pts): q = P(*p); s.points[i].co = (q.x, q.y, q.z, 1); s.points[i].radius = radii[i] if radii else 1
def apply_mods(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); old = o.data; o.modifiers.clear(); o.data = me; bpy.data.meshes.remove(old); return o
def _sph(nu=20, nv=12):
    v = [(0, -1, 0)]+[(math.sin(pi*i/nv)*math.sin(2*pi*j/nu), -math.cos(pi*i/nv), math.sin(pi*i/nv)*math.cos(2*pi*j/nu)) for i in range(1, nv) for j in range(nu)]+[(0, 1, 0)]; e = len(v)-1
    f = [(0, 1+(j+1) % nu, 1+j) for j in range(nu)]+[(1+i*nu+j, 1+i*nu+(j+1) % nu, 1+(i+1)*nu+(j+1) % nu, 1+(i+1)*nu+j) for i in range(nv-2) for j in range(nu)]+[(e, 1+(nv-2)*nu+j, 1+(nv-2)*nu+(j+1) % nu) for j in range(nu)]
    return v, f
SPH = _sph()
def blob(parts, m, parent=None, voxel=.006, smooth=8, name='blob'):
    """One soft clay shape from many balls: (x,y,z,rx,ry,rz) or ('cap', p0, p1, r0, r1)"""
    V, F = [], []
    def add(x, y, z, a, b, c):
        k = len(V); V.extend((x+a*u, -(z+c*w), y+b*v) for u, v, w in SPH[0]); F.extend(tuple(i+k for i in f) for f in SPH[1])
    for p in parts:
        if p[0] == 'cap':
            _, a, b, r0, r1 = p; a = Vector(a); b = Vector(b); k = max(3, int((b-a).length/min(r0, r1)*3))
            for i in range(k+1): q = a.lerp(b, i/k); r = r0+(r1-r0)*i/k; add(q.x, q.y, q.z, r, r, r)
        else: add(*p)
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); o = bpy.data.objects.new(name, me); link(o)
    r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; r.use_smooth_shade = True; s = o.modifiers.new('s', 'SMOOTH'); s.iterations = smooth; s.factor = .5; bpy.context.view_layer.update(); apply_mods(o); o.data.materials.append(m)
    if parent: o.parent = parent
    return o
def ribbon(parent, pts, width, m, up=None, thick=.006, waves=5, amp=.012):
    pts = [P(*p) for p in pts]; c = bpy.data.curves.new('t', 'CURVE'); n = 70; v = []; uv = []; k = 13
    def cr(t):
        t = t*(len(pts)-1); i = min(int(t), len(pts)-2); u = t-i; g = lambda j: pts[max(0, min(len(pts)-1, j))]; a, b, cc, d = g(i-1), g(i), g(i+1), g(i+2); return .5*((2*b)+(cc-a)*u+(2*a-5*b+4*cc-d)*u*u+(3*b-a-3*cc+d)*u**3)
    for i in range(n+1):
        t = i/n; p = cr(t); d = (cr(min(1, t+.01))-cr(max(0, t-.01))).normalized(); o = Vector((p.x*1.0, p.y*1.0, 0)); o = o.normalized() if o.length > .02 else Vector((0, -1, 0)); s = d.cross(o).normalized(); o2 = s.cross(d).normalized()
        for j in range(k): w = (j/(k-1)-.5); v.append(p+s*w*width+o2*(amp*math.sin(w*waves*2*pi+t*3))); uv.append((t, j/(k-1)))
    bpy.data.curves.remove(c); f = [(i*k+j, i*k+j+1, (i+1)*k+j+1, (i+1)*k+j) for i in range(n) for j in range(k-1)]
    o = mesh('ribbon', v, f, m, parent, uv=uv); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = thick; q = o.modifiers.new('u', 'SUBSURF'); q.levels = q.render_levels = 1; return o
def smooth_prof(p, n=36):
    out = []
    for i in range(n+1):
        t = i/n*(len(p)-1); k = min(int(t), len(p)-2); u = t-k; g = lambda j: p[max(0, min(len(p)-1, j))]
        out.append(tuple(max(.0005 if c == 0 else -9, .5*((2*g(k)[c])+(g(k+1)[c]-g(k-1)[c])*u+(2*g(k-1)[c]-5*g(k)[c]+4*g(k+1)[c]-g(k+2)[c])*u*u+(3*g(k)[c]-g(k-1)[c]-3*g(k+1)[c]+g(k+2)[c])*u**3)) for c in (0, 1)))
    return out
def area(col, energy, size, at, to, sy=None, vis=False):
    l = bpy.data.lights.new('a', 'AREA'); l.color = lin(col)[:3]; l.energy = energy; l.size = size
    if sy: l.shape = 'RECTANGLE'; l.size_y = sy
    o = bpy.data.objects.new('area', l); link(o); o.location = P(*at); o.rotation_euler = (P(*to)-P(*at)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = vis; o.visible_glossy = vis; return o
def text3(parent, s, size, depth, m, x, y, z, font='Mukta-ExtraBold.ttf', rx=0, ry=0):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.extrude = depth; c.bevel_depth = depth*.3; c.align_x = c.align_y = 'CENTER'; c.font = bpy.data.fonts.load(os.path.join(HERE, font), check_existing=True); c.materials.append(m); o = bpy.data.objects.new('t', c); link(o, parent); o.location = P(x, y, z); o.rotation_euler = (Rj(rx, ry, 0) @ Matrix.Rotation(pi/2, 3, 'X')).to_euler(); return o
# ---------- eye ----------
def eye_mat():
    if 'eye' in MATS: return MATS['eye']
    m = bpy.data.materials.new('eye'); m.use_nodes = True; nt = m.node_tree; L = nt.links; b = nt.nodes['Principled BSDF']; n = nt.nodes.new
    tc = n('ShaderNodeTexCoord'); nv = n('ShaderNodeVectorMath'); nv.operation = 'NORMALIZE'; L.new(tc.outputs['Object'], nv.inputs[0]); sp = n('ShaderNodeSeparateXYZ'); L.new(nv.outputs[0], sp.inputs[0]); mu = n('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = -1; L.new(sp.outputs[1], mu.inputs[0])
    r = n('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = 0; e[0].color = lin('#fbf6ec'); e[1].position = 1; e[1].color = lin('#0a0605')
    for p, c in ((.775, '#fbf6ec'), (.79, '#2a1408'), (.84, '#5d3114'), (.925, '#8f5626'), (.937, '#0a0605')): q = e.new(p); q.color = lin(c)
    L.new(mu.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .12; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .03; MATS['eye'] = m; return m
# ---------- puppet ----------
HEAD = (.186, .196, .182)
def on_head(d, k=1.0): d = Vector(d).normalized(); return Vector((d.x*HEAD[0], d.y*HEAD[1], d.z*HEAD[2]))*k
class Puppet:
    HIP = .74
    def __init__(s, name, o):
        s.o = o; s.c = coll(name); CUR[0] = s.c; rnd = random.Random(name); s.root = empty(name); s.hips = empty('hips', s.root, (0, s.HIP, 0)); s.tor = empty('torso', s.hips)
        sk = clay(o['skin'], .48); sh = o['shirtm']; pa = o['pantm']; s.sk = sk; fat = o.get('fat', 0)
        pr = smooth_prof([(.03, -.03), (.12, -.025), (.15+fat*.6, 0), (.148+fat, .10), (.15+fat*.6, .20), (.163, .30), (.142, .37), (.085, .415), (.055, .425), (.02, .425)])
        s.body = lathe(s.tor, pr, sh, seg=56, sz=.80, wob=lambda a, y: .012*math.sin(3*a+y*20)*max(0, .3-y)*3)
        bv = BVHTree.FromPolygons([v.co for v in s.body.data.vertices], [p.vertices for p in s.body.data.polygons])
        def chest(x, y, off=.004): h = bv.ray_cast(P(x, y, 1), P(0, 0, -1)); return (x, y, -h[0].y+off) if h[0] else (x, y, .12)
        cyl(s.tor, .055, .12, sk, 0, .44, 0)
        if o.get('kurta'):
            s.skirt = lathe(s.hips, smooth_prof([(.146, .06), (.158, -.06), (.185, -.2), (.215, -.36), (.222, -.40), (.205, -.40)], 24), sh, seg=120, sz=.86, wob=lambda a, y: .055*math.sin(11*a)*max(0, .06-y)*2.2, cap=False); s.skirt.modifiers.new('s', 'SOLIDIFY').thickness = .008
            torus(s.hips, .216, .008, brass(), 0, -.385, 0).scale = (1, .86, 1)
            gold = cloth(o['dup'], 40); ribbon(s.tor, [(-.18, -.16, .135), (-.165, .02, .155), (-.12, .19, .175), (-.03, .325, .165), (.07, .412, .075), (.115, .405, -.055), (.13, .24, -.165), (.12, .02, -.165), (.115, -.16, -.175)], .085, gold)
            for i in range(9): a = -1.2+i*.3; ball(s.tor, .008, brass(), *chest(.085*math.sin(a), .375-.085*math.cos(a), .009))
        else:
            s.skirt = None; tr = cloth(o['trim'], 40)
            for i in range(9): pass
            pl = [chest(0, -.02+i*.05, .004) for i in range(8)]; tube(s.tor, pl, .009, tr).scale = (1.6, 1, 1)
            for i in range(4): ball(s.tor, .009, clay('#fff4df'), *chest(0, .03+i*.085, .013), s=(1, 1, .5))
            for sd in (-1, 1):
                q = [(sd*.012, .355, .115), (sd*.045, .385, .10), (sd*.078, .418, .045), (sd*.07, .432, -.03), (sd*.0, .436, -.066)]; tube(s.tor, q, .014, tr, [1.5, 1.35, 1.1, 1, 1])
            bl = torus(s.hips, .148+fat*.6, .017, mat('#4a2c1c', .5, bumps=(('noise', 40, .3),)), 0, -.028, 0); bl.scale = (1, .82, 1.1); box(s.hips, .05, .036, .014, brass(), 0, -.028, .127+fat*.5, .006)
            if o.get('pocket'): x, y, z = chest(.075, .24, .004); box(s.tor, .062, .066, .008, sh, x, y, z, .004, ry=.4)
        # legs, arms: bendable tubes, updated by pose()
        s.legs = [tube(s.hips, [(0, 0, 0)]*4, .072, pa, res=10, name='leg') for _ in (0, 1)]; s.shoes = []
        if not o.get('kurta'): lathe(s.hips, smooth_prof([(.03, -.115), (.11, -.10), (.148+fat*.5, -.06), (.152+fat*.6, -.015)], 14), pa, seg=48, sz=.82)
        for i in (0, 1):
            e = empty('foot', s.hips); so = clay(o.get('shoe', '#6e3f26'), .35); f = blob([(0, -.012, .0, .046, .046, .05), (0, -.03, .055, .05, .036, .066), (0, -.03, .02, .045, .03, .07)], so, e, .007, 5); ball(e, 1, clay('#f2e6cf'), 0, -.058, .032, (.052, .013, .094)); s.shoes.append(e)
        long = o.get('long'); s.long = long; s.arms = []; s.sleeve = []; s.hands = []
        for i, sd in enumerate((-1, 1)):
            s.arms.append(tube(s.tor, [(0, 0, 0)]*4, .036, sk if not long else sh, res=10, name='arm')); s.sleeve.append(tube(s.tor, [(0, 0, 0)]*4, .054, sh, res=12, name='sleeve')); h = empty('hand', s.tor); s.hands.append(h)
            R = blob([(0, -.03, 0, .024, .04, .037)]+[('cap', (0, -.055, .028-.019*k), (-sd*.012, -.092+abs(k-1.3)*.007, .031-.021*k), .0125, .011) for k in range(4)]+[('cap', (0, -.02, .03), (-sd*.012, -.052, .058), .014, .012)], sk, h, .0045, 4)
            O = blob([(0, -.032, 0, .021, .042, .040)]+[('cap', (0, -.06, .028-.019*k), (0, -.122+abs(k-1.4)*.012, .040-.027*k), .0125, .0105) for k in range(4)]+[('cap', (0, -.02, .03), (0, -.05, .072), .014, .012)], sk, h, .0045, 4); h['r'] = R.name; h['o'] = O.name
        if long and not o.get('kurta'): pass
        if o.get('bag'):
            q = empty('bag', s.hands[1], (0, -.2, 0)); le = mat('#8a4a24', .4, coat=.3, bumps=(('noise', 60, .4),)); box(q, .075, .19, .27, le, 0, 0, 0, .03, 5); torus(q, .05, .009, le, 0, .10, 0, rz=0, rx=pi/2, ry=pi/2); [box(q, .082, .03, .03, brass(), 0, .03, z, .006) for z in (-.07, .07)]; s.bag = q
        s._head(o, rnd); s.pose(); CUR[0] = None
    def _head(s, o, rnd):
        sk = s.sk; H = s.head = empty('head', s.tor, (0, .605, 0))
        s.skull = blob([(0, .012, 0, *HEAD), (0, -.075, .03, .135, .115, .135), (-.082, -.062, .088, .078, .07, .072), (.082, -.062, .088, .078, .07, .072), (0, -.13, .085, .062, .05, .06), (0, -.022, .188, .031, .029, .036), (-.017, -.03, .178, .02, .017, .022), (.017, -.03, .178, .02, .017, .022), (-.186, -.012, -.005, .022, .046, .034), (.186, -.012, -.005, .022, .046, .034), (0, .062, .13, .11, .03, .05)], sk, H, .0062, 7, 'head')
        me = s.skull.data; bv = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices for p in me.polygons])
        def face(x, y, off=0): h = bv.ray_cast(P(x, y, 1), P(0, 0, -1)); return (x, y, -h[0].y+off)
        s.face = face
        # cheeks blush
        s.eyes = []; s.lids = []; s.low = []
        for sd in (-1, 1):
            x, y = .068*sd, .022; z = face(x, y)[2]-.026; e = ball(H, .0425, eye_mat(), x, y, z, seg=40); s.eyes.append(e); d = Vector((-.30, .36, 1)).normalized()*.0425; ball(H, .0068, mat('#ffffff', .4, emit=3, var=0), x+d.x, y+d.y, z+d.z, (1, 1, .5), 14)
            def shell(r, a0, a1):
                n1, n2 = 18, 40; v = []; f = []
                for i in range(n1+1):
                    a = a0+(a1-a0)*i/n1
                    for j in range(n2+1): b = -pi*.5+pi*j/n2; v.append(P(r*math.sin(b), r*math.cos(b)*math.sin(a), r*math.cos(b)*math.cos(a)))
                f = [(i*(n2+1)+j, i*(n2+1)+j+1, (i+1)*(n2+1)+j+1, (i+1)*(n2+1)+j) for i in range(n1) for j in range(n2)]; q = mesh('lid', v, f, sk, H); q.location = P(x, y, z); k = q.modifiers.new('s', 'SOLIDIFY'); k.thickness = .005; k.offset = 1; return q
            s.lids.append(shell(.0435, .0, 2.0)); s.low.append(shell(.0435, -1.9, .0))
        hm = yarn(o['hair']); bm = yarn(o.get('brow', o['hair'])); s.brows = []
        for sd in (-1, 1):
            pts = [face(sd*(.030+.022*k), .092+.010*math.sin(k/3*pi)-(.004*k), .006) for k in range(4)]; s.brows.append(tube(H, pts, .0115, bm, [.8, 1.15, 1, .45]))
        dark = clay('#5a1f1a', .4)
        def mouth(f, r=.0062, w=.042):
            pts = [face(w*k/5, -.088+f(k/5), .0015) for k in range(-5, 6)]; return tube(H, pts, r, dark, [.35, .8, 1, 1, 1, 1, 1, 1, 1, .8, .35])
        s.mouths = {'smile': mouth(lambda u: .020*u*u-.006), 'sad': mouth(lambda u: -.017*u*u+.004, w=.034), 'flat': mouth(lambda u: .004*u, w=.030)}
        x, y, z = face(0, -.092); om = empty('open', H, (x, y, z)); ball(om, .024, dark, 0, 0, -.004, (1, 1.15, .45)); ball(om, .015, clay('#e2726a'), 0, -.013, .002, (1.1, .6, .4)); s.mouths['open'] = om
        x, y, z = face(0, -.090); gr = empty('grin', H, (x, y, z)); pts = []
        n = 22; v = []; f = []
        for i in range(n+1):
            a = -1+2*i/n; top = .010*a*a-.002; bot = -.030*(1-a*a)**.6+.010*a*a-.002
            for k in range(6): yy = top+(bot-top)*k/5; q = face(a*.052, -.082+yy, .002); v.append(P(q[0], q[1], q[2])); 
        f = [(i*6+k, i*6+k+1, (i+1)*6+k+1, (i+1)*6+k) for i in range(n) for k in range(5)]; g1 = mesh('grin', v, f, dark, H); g1.modifiers.new('s', 'SOLIDIFY').thickness = .003
        tv = [P(*face(a*.044, -.082+.010*a*a-.004-dy*(1-a*a)**.4, .0045)) for a in (-1+2*i/14 for i in range(15)) for dy in (0, .0095)]; g2 = mesh('teeth', tv, [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(14)], clay('#fffaf0', .25), H); g2.modifiers.new('s', 'SOLIDIFY').thickness = .004; bpy.data.objects.remove(gr); s.grin = (g1, g2)
        # wool hair
        c = bpy.data.curves.new('hair', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .0105; c.bevel_resolution = 2; c.resolution_u = 5; c.use_fill_caps = True; c.materials.append(hm); ho = bpy.data.objects.new('hair', c); link(ho, H); st = o['style']
        def arc(a, b, n=6, lift=(1.05, 1.10, 1.05), jit=.02):
            a = Vector(a).normalized(); b = Vector(b).normalized(); out = []
            for i in range(n+1): t = i/n; d = a.slerp(b, t); k = lift[0]*(1-t)**2+2*lift[1]*t*(1-t)+lift[2]*t*t; q = on_head(d, k); out.append((q.x+rnd.uniform(-1, 1)*jit*.18, q.y+.012+rnd.uniform(-1, 1)*jit*.18, q.z))
            return out
        D = lambda az, el: (math.sin(az)*math.cos(el), math.sin(el), math.cos(az)*math.cos(el))
        tp = lambda n: [.75]+[1]*(n-1)+[.45]
        # scalp under the wool
        capm = clay(o['hair'], .8); v = []; f = []; na, ne = 48, 16
        def line(az): a = abs((az+pi) % (2*pi)-pi); base = .62 if a < .9 else .62-(a-.9)*1.1 if a < 1.35 else .12-(a-1.35)*.55; return max(base, -.62)
        for i in range(na):
            az = 2*pi*i/na; e0 = line(az)
            for j in range(ne+1): q = on_head(D(az, e0+(pi/2-e0)*j/ne), 1.035); v.append(P(q.x, q.y+.012, q.z))
        f = [(i*(ne+1)+j, ((i+1) % na)*(ne+1)+j, ((i+1) % na)*(ne+1)+j+1, i*(ne+1)+j+1) for i in range(na) for j in range(ne)]; q = mesh('scalp', v, f, capm, H); q.modifiers.new('s', 'SOLIDIFY').thickness = .01
        if st == 'old': bpy.data.objects.remove(q)
        if st == 'man':
            for i in range(210):
                az = rnd.uniform(-pi, pi); e0 = line(az); el = e0+rnd.random()**1.2*(1.45-e0)*.98; front = max(0, math.cos(az)); L = rnd.uniform(.45, .7)
                if el > .75: tgt = D(az*.6+.9, max(.7, el-.25)) if front > .2 else D(az+.5, el-.35)
                else: tgt = D(az+.25*(1 if az > 0 else -1)*(1 if abs(az) < 2.6 else 0), max(e0-.12, el-L*.6))
                k = 1.06+.05*front*(el > .6); add_spline(c, arc(D(az, el), tgt, 5, (k-.01, k+.07+.05*front*(el > .7), k-.02)), tp(5))
            for i in range(16): a = -.75+i*.1; add_spline(c, arc(D(a, .72), D(a+.75, 1.0), 6, (1.06, 1.38+.08*math.sin(i), 1.14), .05), [1.2, 1.7, 1.9, 1.7, 1.4, 1.1, .5])
        elif st == 'bun':
            for sd in (-1, 1):
                for i in range(46): az0 = sd*(.04 if i < 14 else .04+(i-14)*.048); el0 = 1.5-i*.066 if i < 14 else line(az0)-.02; add_spline(c, arc(D(az0, el0), D(sd*2.8, .42-.012*i), 9, (1.045, 1.115, 1.05), .008), [.9]+[1.15]*8+[.8])
            for k in range(7):
                R = .072-.010*k; y0 = .075; pts = [(R*math.cos(a+k), y0+R*math.sin(a+k)*1.0, -.205-.012*k-.006*math.sin(3*a)) for a in (i*.45 for i in range(15))]; add_spline(c, pts, [1.5]*15)
            for i in range(16): a = i*2*pi/16; ball(H, .017, clay('#fff8ea', .7), .088*math.cos(a), .075+.088*math.sin(a), -.205, (1, 1, .8), 14)
            x, y, z = face(0, .078, .002); ball(H, .0105, clay('#c0201c', .4), x, y, z, (1, 1, .4)); [ball(H, .014, brass(), sd*.196, -.066, .012) for sd in (-1, 1)]; [ball(H, .009, clay('#c0392b'), sd*.196, -.09, .012) for sd in (-1, 1)]
        elif st == 'bob':
            for sd in (-1, 1):
                for lay in (0, 1):
                    for i in range(34):
                        u = i/33; az1 = sd*(.78+u*2.36); el0 = 1.42-.0*u; q = arc(D(sd*.12+(.0 if u < .5 else 0), 1.45-.25*(1-u)*(u < .25)), D(az1, -.05), 6, (1.05+.02*lay, 1.13+.03*lay, 1.13+.03*lay), .012); x, y, z = q[-1]; L = .10+.03*rnd.random()-.02*lay
                        q += [(x*1.02, y-L*.6, z*1.02), (x*.93, y-L, z*.95+.006)]; add_spline(c, q, [.9]+[1.15]*6+[1.1, .5])
                for i in range(15): u = i/14; add_spline(c, arc(D(.10, 1.32-.05*u), D(sd*(.06+.80*u)+(.1 if sd > 0 else .04), .60-.22*u*u), 7, (1.06, 1.165, 1.10), .008), [.9]+[1.15]*6+[.7])
            [ball(H, .013, brass(), sd*.192, -.07, .014) for sd in (-1, 1)]; hb = [on_head(D(sd*pi/2*(1-abs(k)/8)+0, .0), 1.2) for sd in (1,) for k in range(1)]
            band = [on_head(D(pi/2 if a > 0 else -pi/2, pi/2-abs(a)), 1.135) for a in (-1.25+i*2.5/20 for i in range(21))]; tube(H, [(q.x, q.y+.012, q.z+.025) for q in band], .013, clay('#f2b83a', .4))
        elif st == 'old':
            for i in range(150):
                az = rnd.uniform(.95, 2*pi-.95); e0 = line(az); el = e0+rnd.random()*(.95-e0); add_spline(c, arc(D(az, el), D(az+rnd.uniform(-.1, .25), max(e0-.1, el-.4)), 4, (1.05, 1.12, 1.05)), [.8, 1, 1, .9, .4])
            for i in range(120): az = rnd.uniform(1.0, 2*pi-1.0); add_spline(c, arc(D(az, .45), D(az+.1, -.1), 5, (1.02, 1.13, 1.05)), [.6, 1.1, 1.2, 1, .9, .4])
            m2 = yarn('#f4efe4')
            for sd in (-1, 1):
                for i in range(9): a = i/8; q = [face(sd*(.004+.004*i), -.050-.004*a, .006), face(sd*(.022+.02*a), -.056-.006*a, .012), face(sd*(.04+.028*a), -.064+.004*a, .007)]; tube(H, q, .0085, m2, [1, 1.2, .4])
                torus(H, .052, .0048, mat('#2b2320', .3), sd*.066, .02, face(sd*.066, .02)[2]+.034, rx=pi/2+.08); tube(H, [(sd*.118, .025, face(sd*.066, .02)[2]+.032), (sd*.175, .03, .10), (sd*.198, .02, -.01)], .0045, mat('#2b2320', .3))
            tube(H, [(-.016, .028, face(0, .02)[2]+.030), (0, .034, face(0, .02)[2]+.034), (.016, .028, face(0, .02)[2]+.030)], .0045, mat('#2b2320', .3))
    # ----- acting -----
    def _setcurve(s, o, pts, radii):
        q = o.data.splines[0]
        for i, p in enumerate(pts): b = P(*p); q.points[i].co = (b.x, b.y, b.z, 1); q.points[i].radius = radii[i]
    def at(s, x, z, ry=0, y=0): s.root.location = P(x, y, z); s.root.rotation_euler = Rj(0, ry, 0).to_euler(); s.show(True)
    def show(s, v): s.c.hide_render = s.c.hide_viewport = not v
    def pose(s, q=None):
        q = q or {}; A = [q.get('L', (0, -.09, -.18)), q.get('R', (0, .09, -.18))]; lg = q.get('leg', ((0, 0), (0, 0)))
        s.tor.rotation_euler = Rj(q.get('lean', 0), q.get('twist', 0), q.get('roll', 0)).to_euler(); s.tor.scale = (1, 1, 1+q.get('br', 0))
        X = lambda a: Matrix.Rotation(a, 3, 'X'); Z = lambda a: Matrix.Rotation(a, 3, 'Z')
        for i, sd in enumerate((-1, 1)):
            v = tuple(A[i])+(0,)*(4-len(A[i])); p0 = Vector((sd*.158, .345, 0)); M1 = X(v[0]) @ Z(v[1]+sd*.06); el = p0+M1 @ Vector((0, -.215, 0)); M2 = M1 @ X(v[2]) @ Z(v[3]); wr = el+M2 @ Vector((0, -.19, 0)); a = p0.lerp(el, .72); b = el.lerp(wr, .28)
            ins = p0-Vector((sd*.085, .012, 0)); s._setcurve(s.arms[i], [ins, a, b, wr], [.9, 1.15, 1.08, .95] if not s.long else [1.1, 1.4, 1.32, 1.24]); e2 = p0.lerp(el, .93)+(wr-el)*.03
            s._setcurve(s.sleeve[i], [ins, p0+Vector((sd*.012, .010, 0)), p0.lerp(el, .42), p0.lerp(el, .72) if not s.long else p0.lerp(el, .66)], [.8, 1.0, 1.0, 1.05] if not s.long else [.8, 1.0, .97, .86])
            h = s.hands[i]; h.location = P(*wr); T = q.get('palm', (0, 0))[i]; h.rotation_euler = (C @ (M2 @ Matrix.Rotation(T, 3, 'Y')) @ C.transposed()).to_euler(); op = q.get('fin', (0, 0))[i]
            for k, on in ((h['r'], not op), (h['o'], op)): bpy.data.objects[k].hide_render = bpy.data.objects[k].hide_viewport = not on
            v = tuple(lg[i])+(0,)*(3-len(lg[i])); p0 = Vector((sd*.073, -.03, 0)); M1 = X(v[0]) @ Z(sd*.02); kn = p0+M1 @ Vector((0, -.31, 0)); M2 = M1 @ X(v[1]); an = kn+M2 @ Vector((0, -.315, 0)); s._setcurve(s.legs[i], [p0+Vector((0, .03, 0)), p0.lerp(kn, .85), kn.lerp(an, .15), an], [1.16, 1.05, .98, .86])
            f = s.shoes[i]; f.location = P(*(an+M2 @ Vector((0, -.02, 0)))); f.rotation_euler = (C @ (M2 @ X(v[2])) @ C.transposed()).to_euler()
        s.head.rotation_euler = Rj(*q.get('head', (0, 0, 0))).to_euler(); sad = q.get('sad'); g = q.get('gaze', (0, 0)); bl = q.get('blink', 0); md = q.get('mouth', 'sad' if sad else 'smile'); md = 'open' if q.get('o') else md
        for i, sd in enumerate((-1, 1)):
            s.eyes[i].rotation_euler = Rj(-g[1], g[0], 0).to_euler(); up = (.70 if not sad else .52)+q.get('wide', 0)*.35; up = up*(1-bl)+(-.45)*bl; s.lids[i].rotation_euler = Rj(-up, 0, 0 if not sad else sd*-.22).to_euler(); s.low[i].rotation_euler = Rj(.78-.25*(md == 'grin'), 0, 0).to_euler()
            s.brows[i].location = P(0, q.get('brow', 0)*1.0-.004*bl, 0)
            r = Matrix.Rotation(sd*(.0 if not sad else -.22), 4, 'Y'); c = P(sd*.068, .09, .16); s.brows[i].matrix_basis = Matrix.Translation(P(0, q.get('brow', 0), 0)+c) @ r @ Matrix.Translation(-c)
        for k, o in s.mouths.items():
            for x in [o]+list(o.children): x.hide_render = x.hide_viewport = k != md
        for x in s.grin: x.hide_render = x.hide_viewport = md != 'grin'
        if s.skirt: s.skirt.hide_render = bool(q.get('sit'))
def cast():
    k = {}
    k['ravi'] = Puppet('ravi', dict(skin='#bd8259', hair='#2a1a14', style='man', shirtm=cloth('#e8a02c'), pantm=cloth('#2f5570', 74), trim='#fff0d2', shoe='#8a4a28', pocket=1))
    k['mina'] = Puppet('mina', dict(skin='#c79468', hair='#20140f', style='bun', shirtm=cloth('#c9394a', 66), pantm=cloth('#f4e4c4', 74), dup='#f3bd3e', kurta=1, long=1, shoe='#b5722f'))
    k['kaka'] = Puppet('kaka', dict(skin='#ab7650', hair='#ece5d8', style='old', shirtm=cloth('#e4e8df', 52), pantm=cloth('#7a6a58', 74), trim='#8fb0b8', long=1, bag=1, fat=.028, shoe='#4a2f22'))
    k['asha'] = Puppet('asha', dict(skin='#b98058', hair='#3a2018', style='bob', shirtm=cloth('#1f9a88'), pantm=cloth('#3f4c78', 74), trim='#ffe2a0', long=1, shoe='#f0e6d6'))
    return k
