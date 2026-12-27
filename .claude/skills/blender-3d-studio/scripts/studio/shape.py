"""Shapes: boxes to engines to clay. Every maker returns an object; put it with .location or group()."""
import bpy, bmesh, hashlib, math, os, subprocess, numpy as np
from mathutils import Vector, Matrix, noise
from .core import P, R, ROOT, HERE, link, flat, tree
from .mats import M
from . import mats
def _mat(m): return M(m) if isinstance(m, str) else m
def mesh(verts, faces, mat='clay', name='m', smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in verts], [], faces); [me.materials.append(_mat(m)) for m in flat(mat)]; me.polygons.foreach_set('use_smooth', [smooth]*len(me.polygons)); me.update(); return link(bpy.data.objects.new(name, me))
def _bm(fn, mat, name, smooth=True):
    b = bmesh.new(); fn(b); bmesh.ops.recalc_face_normals(b, faces=b.faces); me = bpy.data.meshes.new(name); b.to_mesh(me); b.free(); [me.materials.append(_mat(m)) for m in flat(mat)]; me.polygons.foreach_set('use_smooth', [smooth]*len(me.polygons)); return link(bpy.data.objects.new(name, me))
def bevel(o, w=.01, seg=3, angle=35):
    """No real edge is perfectly sharp: a small round edge catches light and looks real."""
    m = o.modifiers.new('bevel', 'BEVEL'); m.width = w; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = math.radians(angle); m.harden_normals = True; return o
def at(o, loc=(0, 0, 0), rot=(0, 0, 0)): o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; return o
def box(size=(1, 1, 1), mat='plastic', loc=(0, 0, 0), rot=(0, 0, 0), bev=None, name='box'):
    o = _bm(lambda b: (bmesh.ops.create_cube(b, size=1), bmesh.ops.scale(b, verts=b.verts, vec=size)), mat, name); bev = min(size)*.06 if bev is None else bev; return at(bevel(o, bev) if bev else o, loc, rot)
def ball(r=.5, mat='clay', loc=(0, 0, 0), rot=(0, 0, 0), seg=40, name='ball'):
    r = (r,)*3 if isinstance(r, (int, float)) else r; return at(_bm(lambda b: (bmesh.ops.create_uvsphere(b, u_segments=seg, v_segments=seg//2, radius=1), bmesh.ops.scale(b, verts=b.verts, vec=r)), mat, name), loc, rot)
def lathe(profile, mat='plastic', loc=(0, 0, 0), rot=(0, 0, 0), seg=64, name='lathe', smooth_angle=40):
    """Anything round: list of (radius, height) from bottom to top. Rockets, pots, lamps, wheels, bottles, towers."""
    v, f = [], []; n = len(profile)
    for r, z in profile: v += [(max(r, 1e-5)*math.cos(math.tau*i/seg), max(r, 1e-5)*math.sin(math.tau*i/seg), z) for i in range(seg)]
    for k in range(n-1): f += [(k*seg+i, k*seg+(i+1) % seg, (k+1)*seg+(i+1) % seg, (k+1)*seg+i) for i in range(seg)]
    if profile[0][0] > 1e-3: f.append(tuple(reversed(range(seg))))
    if profile[-1][0] > 1e-3: f.append(tuple(range((n-1)*seg, n*seg)))
    o = mesh(v, f, mat, name); b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=2e-5); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free(); o.data.set_sharp_from_angle(angle=math.radians(smooth_angle)); return at(o, loc, rot)
def cyl(r=.5, h=1, mat='plastic', loc=(0, 0, 0), rot=(0, 0, 0), r2=None, bev=None, name='cyl'):
    b = min(r, h)*.08 if bev is None else bev; q = r if r2 is None else r2; return lathe([(r-b, -h/2), (r-b*.3, -h/2+b*.3), (r, -h/2+b), (q, h/2-b), (max(0, q-b*.3), h/2-b*.3), (max(0, q-b), h/2)] if b else [(r, -h/2), (q, h/2)], mat, loc, rot, name=name)
def ring(r=.5, w=.05, mat='plastic', loc=(0, 0, 0), rot=(0, 0, 0), name='ring'):
    a = [(r+w*math.cos(math.tau*k/16), w*math.sin(math.tau*k/16)) for k in range(17)]; v, f = [], []; s = 72
    for x, z in a[:-1]: v += [(x*math.cos(math.tau*i/s), x*math.sin(math.tau*i/s), z) for i in range(s)]
    for k in range(16): f += [(k*s+i, k*s+(i+1) % s, ((k+1) % 16)*s+(i+1) % s, ((k+1) % 16)*s+i) for i in range(s)]
    return at(mesh(v, f, mat, name), loc, rot)
def tube(pts, r=.03, mat='plastic', name='tube', res=10, to_mesh=True):
    """A pipe, cable, branch or limb through points. r may be a list, one per point. to_mesh=False keeps a curve that motion.draw_on() can grow."""
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 5; cu.resolution_u = res; cu.use_fill_caps = True; s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1); rr = r if isinstance(r, (list, tuple)) else [r]*len(pts)
    for p, q, w in zip(s.bezier_points, pts, rr): p.co = q; p.radius = w; p.handle_left_type = p.handle_right_type = 'AUTO'
    cu.materials.append(_mat(mat)); o = link(bpy.data.objects.new(name, cu)); return meshed(o) if to_mesh else o
def meshed(o):
    """Turn a curve or an object with modifiers into a plain mesh."""
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); q = bpy.data.objects.new(o.name, me); link(q); q.matrix_world = o.matrix_world.copy(); q.parent = o.parent; bpy.data.objects.remove(o); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); return q
def plate(outline, t=.02, mat='plastic', loc=(0, 0, 0), rot=(0, 0, 0), bev=None, name='plate'):
    """A flat shape cut from a sheet: fins, wings, signs, arrows. outline = (x, y) points, t = thickness."""
    n = len(outline); o = _bm(lambda b: b.faces.new([b.verts.new((x, y, 0)) for x, y in outline]), mat, name); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = t; m.offset = 0; return at(bevel(o, t*.25 if bev is None else bev, 2), loc, rot)
def loft(sections, mat='paint', seg=48, name='loft', loc=(0, 0, 0), rot=(0, 0, 0)):
    """A skin over cross sections: aircraft, boats, cars, bottles, fish. section = (y, half width, half height, centre z, squareness 2 round .. 6 boxy)."""
    v, f = [], []
    for y, a, h, z, q in sections:
        for i in range(seg): t = math.tau*i/seg; c, s = math.cos(t), math.sin(t); v.append((math.copysign(abs(c)**(2/q), c)*max(a, 1e-4), y, z+math.copysign(abs(s)**(2/q), s)*max(h, 1e-4)))
    for k in range(len(sections)-1): f += [(k*seg+i, k*seg+(i+1) % seg, (k+1)*seg+(i+1) % seg, (k+1)*seg+i) for i in range(seg)]
    f += [tuple(range(seg)), tuple(range((len(sections)-1)*seg, len(sections)*seg))]; o = mesh(v, f, mat, name); b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(o.data); b.free(); m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 1; return at(o, loc, rot)
def gear(r=.5, teeth=16, t=.12, hole=.12, mat='steel', loc=(0, 0, 0), rot=(0, 0, 0), name='gear'):
    o = []; h = math.tau/teeth
    for i in range(teeth):
        for a, q in ((-.27, .88), (-.16, 1.06), (.16, 1.06), (.27, .88)): o.append(((i+a)*h, r*q))
    n = len(o); v = [(q*math.cos(a), q*math.sin(a), z) for z in (-t/2, t/2) for a, q in o]+[(hole*math.cos(a), hole*math.sin(a), z) for z in (-t/2, t/2) for a, q in o]; f = []
    for i in range(n): j = (i+1) % n; f += [(i, j, n+j, n+i), (3*n+i, 3*n+j, 2*n+j, 2*n+i), (n+i, n+j, 3*n+j, 3*n+i), (2*n+i, 2*n+j, j, i)]
    return at(bevel(mesh(v, f, mat, name, smooth=True), t*.06, 2, 30), loc, rot)
def around(o, n, r=None, axis='Z', name='ring_of'):
    """n copies of o in a circle round its parent centre: bolts, blades, fins, petals, chairs."""
    out = []
    for i in range(n): c = o if i == 0 else o.copy(); (None if i == 0 else link(c)); c.matrix_world = Matrix.Rotation(math.tau*i/n, 4, axis) @ (Matrix.Translation((r, 0, 0)) if r else Matrix()) @ (o['m0'] if False else _m0(o)); out.append(c)
    return out
def _m0(o):
    if 'm0' not in o: o['m0'] = [x for q in (Matrix.LocRotScale(o.location, o.rotation_euler, o.scale)) for x in q]
    m = o['m0']; return Matrix([m[i:i+4] for i in range(0, 16, 4)])
def cut(o, cutter, op='DIFFERENCE', keep=False):
    """Cut, join (UNION) or keep the common part (INTERSECT)."""
    m = o.modifiers.new('cut', 'BOOLEAN'); m.object = cutter; m.operation = op; m.solver = 'EXACT'; cutter.hide_render = not keep; cutter['nofit'] = 1; return o
def cutaway(objs, side=(1, -1), size=50, z=None):
    """Open a machine: remove the quarter on the given side so that the inside is seen. Give inside parts to other objects and leave them whole."""
    c = box((size, size, size*2), M('plastic'), (side[0]*size/2, side[1]*size/2, 0), bev=0, name='cutter')
    if z is not None: c.location.z = z
    for o in flat(objs): cut(o, c)
    return c
# ------------------------------------------------------------------ clay: soft joining, detail, light mesh, pictures
def fuse(parts, mat='clay', soft=10, voxel=None, name='fused', keep=False):
    """Melt closed shapes into one soft body, like clay. soft = how rounded the joints are."""
    parts = flat(parts); bpy.context.view_layer.update(); c = bounds_size(parts); voxel = voxel or max(c)/95; g = bpy.data.node_groups.new('fuse', 'GeometryNodeTree'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry'); N = g.nodes.new; L = g.links.new; prev = None
    for o in parts:
        i = N('GeometryNodeObjectInfo'); i.transform_space = 'ORIGINAL' if False else 'RELATIVE'; i.inputs['Object'].default_value = o; m = N('GeometryNodeMeshToSDFGrid'); m.inputs['Voxel Size'].default_value = voxel; m.inputs['Band Width'].default_value = 6; L(i.outputs['Geometry'], m.inputs['Mesh'])
        if prev: b = N('GeometryNodeSDFGridBoolean'); b.operation = 'UNION'; ins = [s for s in b.inputs if s.enabled]; L(prev, ins[0]); L(m.outputs[0], ins[-1]); prev = b.outputs[0]
        else: prev = m.outputs[0]
    if soft: q = N('GeometryNodeSDFGridFillet'); q.inputs['Iterations'].default_value = int(soft); L(prev, q.inputs[0]); w = N('GeometryNodeSDFGridMean'); w.inputs['Width'].default_value = 1; w.inputs['Iterations'].default_value = 3; L(q.outputs[0], w.inputs[0]); prev = w.outputs[0]
    e = N('GeometryNodeGridToMesh'); e.inputs['Threshold'].default_value = 0; L(prev, e.inputs[0]); out = N('NodeGroupOutput'); L(e.outputs[0], out.inputs[0]); h = link(bpy.data.objects.new(name, bpy.data.meshes.new(name))); h.modifiers.new('f', 'NODES').node_group = g; dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(h.evaluated_get(dg)); h.modifiers.clear(); h.data = me
    b = bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b, verts=b.verts, dist=voxel*1e-3); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free(); me.materials.clear(); me.materials.append(_mat(mat)); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    if not keep: [bpy.data.objects.remove(o) for o in parts]
    if not len(me.polygons): raise RuntimeError('fuse gave nothing: voxel too large or shapes not closed')
    return h
def bounds_size(objs):
    from .core import bounds
    p = bounds(objs); return [max(v[i] for v in p)-min(v[i] for v in p) for i in range(3)]
def detail(o, fn):
    """Sculpt by rule: fn(points, normals) returns how far each point moves along its normal (numpy arrays)."""
    me = o.data; n = len(me.vertices); p = np.empty(n*3, 'f'); me.vertices.foreach_get('co', p); q = np.empty(n*3, 'f'); me.vertices.foreach_get('normal', q); p, q = p.reshape(-1, 3), q.reshape(-1, 3); h = np.asarray(fn(p, q)); me.vertices.foreach_set('co', (p+q*h[:, None]).ravel()); me.update(); return h
def paint(o, fn, name='paint'):
    """Colour by rule: fn(points, normals) returns (n, 3) linear colours. Use M('painted') or any material made with vcol=True."""
    me = o.data; n = len(me.vertices); p = np.empty(n*3, 'f'); me.vertices.foreach_get('co', p); q = np.empty(n*3, 'f'); me.vertices.foreach_get('normal', q); c = np.clip(np.asarray(fn(p.reshape(-1, 3), q.reshape(-1, 3))), 0, 1); a = me.color_attributes.get(name) or me.color_attributes.new(name, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[c, np.ones(n)].astype('f').ravel()); return o
def light_mesh(o, faces=3000):
    """Retopology: an even four-sided mesh that bends well. The heavy one is cleaned first, otherwise Blender refuses quietly."""
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True); o.data.remesh_voxel_size = max(o.dimensions)/75; bpy.ops.object.voxel_remesh(); n = len(o.data.polygons); r = bpy.ops.object.quadriflow_remesh(target_faces=faces, seed=1)
    if len(o.data.polygons) > faces*2.5: raise RuntimeError(f'retopology refused: {n} -> {len(o.data.polygons)}')
    o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); return o
def rock(size=1., mat='stone', seed=0, name='rock', rough=.35):
    o = _bm(lambda b: bmesh.ops.create_icosphere(b, subdivisions=4, radius=size/2), mat, name)
    for v in o.data.vertices: d = v.co.normalized(); v.co *= 1+rough*noise.noise(d*1.3+Vector((seed, 0, 0)))+rough*.4*noise.noise(d*3.7+Vector((0, seed, 0)))+rough*.12*noise.noise(d*11); v.co.z *= .72
    return o
# ------------------------------------------------------------------ letters in any script
def _trace(a, th=.5, tol=.35):
    """Outlines of a grey picture (marching squares), as closed point lists."""
    h, w = a.shape; b = a > th; seg = {}; c = b[:-1, :-1]*1+b[:-1, 1:]*2+b[1:, 1:]*4+b[1:, :-1]*8
    T = {1: ('ld',), 2: ('dr',), 3: ('lr',), 4: ('ru',), 5: ('lu', 'rd'), 6: ('du',), 7: ('lu',), 8: ('ul',), 9: ('ud',), 10: ('dl', 'ur'), 11: ('ur',), 12: ('rl',), 13: ('rd',), 14: ('dl',)}
    def pt(y, x, e): i = lambda p, q: 0 if p == q else (th-p)/(q-p); return {'d': (x+i(a[y, x], a[y, x+1]), y), 'u': (x+i(a[y+1, x], a[y+1, x+1]), y+1), 'l': (x, y+i(a[y, x], a[y+1, x])), 'r': (x+1, y+i(a[y, x+1], a[y+1, x+1]))}[e]
    for y, x in zip(*np.nonzero((c > 0) & (c < 15))):
        for s in T[int(c[y, x])]: p, q = (tuple(round(float(k), 4) for k in pt(y, x, e)) for e in s); seg.setdefault(p, []).append(q); seg.setdefault(q, []).append(p)
    loops = []
    while seg:
        p0 = next(iter(seg)); l = [p0]; p = p0
        while seg.get(p):
            q = seg[p].pop(); seg[q].remove(p)
            if not seg[p]: del seg[p]
            if q in seg and not seg[q]: del seg[q]
            if q == p0: break
            l.append(q); p = q
        if p in seg and not seg[p]: del seg[p]
        if len(l) > 6: loops.append(np.array(l))
    def rdp(l):
        if len(l) < 3: return l
        d = l[-1]-l[0]; n = np.hypot(*d) or 1; k = np.abs(d[0]*(l[:, 1]-l[0, 1])-d[1]*(l[:, 0]-l[0, 0]))/n; i = int(k.argmax()); return np.vstack([rdp(l[:i+1])[:-1], rdp(l[i:])]) if k[i] > tol else l[[0, -1]]
    out = []
    for l in loops: s = (np.roll(l, 1, 0)+2*l+np.roll(l, -1, 0))/4; m = len(s)//2; out.append(np.vstack([rdp(s[:m+1])[:-1], rdp(np.vstack([s[m:], s[:1]]))[:-1]]))
    return out
def text(s, size=.3, mat='paper', loc=(0, 0, 0), rot=(90, 0, 0), depth=.12, bev=.02, font=None, name='text'):
    """Real 3D letters, right in Marathi, Hindi and English. size = height of a line in metres, depth and bev as a part of size. Stands up facing the camera."""
    font = font or os.path.join(ROOT, 'fonts', 'Mukta-ExtraBold.ttf'); d = os.path.join(P.out, 'text'); os.makedirs(d, exist_ok=True); f = os.path.join(d, hashlib.md5((s+font).encode()).hexdigest()[:12]+'.png')
    if not os.path.exists(f):
        env = {k: v for k, v in os.environ.items() if not k.startswith('PYTHON')}; q = subprocess.run([os.environ.get('PY', 'python3'), os.path.join(HERE, '..', '_text.py'), f, font, s], capture_output=True, text=True, env={**env, 'PYTHONIOENCODING': 'utf-8'})
        if not os.path.exists(f): raise RuntimeError('letters need Python with playwright and Chrome: '+q.stderr[-400:])
    im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; w, h = im.size; a = np.empty(w*h*4, 'f'); im.pixels.foreach_get(a); a = 1-a.reshape(h, w, 4)[:, :, 0]; bpy.data.images.remove(im); L = _trace(a)
    p = np.vstack(L); lo, hi = p.min(0), p.max(0); lines = s.count('\n')+1; k = size/150; c = (lo+hi)/2; cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = size*depth/2; cu.bevel_depth = size*bev; cu.bevel_resolution = 2
    for l in L: sp = cu.splines.new('POLY'); sp.points.add(len(l)-1); sp.use_cyclic_u = True; sp.points.foreach_set('co', np.c_[(l-c)*k, np.zeros(len(l)), np.ones(len(l))].astype('f').ravel())
    cu.materials.append(_mat(mat)); o = link(bpy.data.objects.new(name, cu)); o['w'] = float((hi-lo)[0]*k); o['h'] = float((hi-lo)[1]*k); return at(o, loc, rot)
