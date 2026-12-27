"""Studio lab, part 1: one small sparrow through the asset stages, each done the way a studio does it.
blender -b --factory-startup -P asset.py   -> bird.blend + tex/ """
import bpy, bmesh, math, os, time, numpy as np
from mathutils import Vector, Matrix, Euler
H = os.path.dirname(os.path.abspath(__file__)); os.makedirs(H+'/tex', exist_ok=True); T0 = time.time()
def log(s): print(f'@@ {time.time()-T0:6.1f} s  {s}', flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; C = bpy.context
def coll(n): c = bpy.data.collections.new(n); S.collection.children.link(c); return c
CO = {n: coll(n) for n in ('1_blockout', '2_sculpt', '3_low', 'parts', 'rig')}
def put(o, c): [x.objects.unlink(o) for x in o.users_collection]; CO[c].objects.link(o); return o
def ball(n, loc, r, rot=(0, 0, 0), c='1_blockout', seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, location=loc, rotation=[math.radians(a) for a in rot]); o = C.object; o.name = n; o.scale = r; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); bpy.ops.object.shade_smooth(); return put(o, c)
def mat(n, col, rough=.5, sss=0, coat=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Scale'].default_value = .06; b.inputs['Coat Weight'].default_value = coat; return m
def tube(n, pts, rad, c='parts', bev=4):
    cu = bpy.data.curves.new(n, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = bev; cu.use_fill_caps = True; s = cu.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u = True; s.order_u = 3
    for p, q, r in zip(s.points, pts, rad if isinstance(rad, (list, tuple)) else [rad]*len(pts)): p.co = (*q, 1); p.radius = r
    o = bpy.data.objects.new(n, cu); CO[c].objects.link(o); C.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.convert(target='MESH'); return C.object
# ---- 1 blockout: only big simple shapes, proportions decided here
B = [ball('body', (0, .03, .56), (.35, .40, .35), (-14, 0, 0)), ball('head', (0, -.17, .98), (.285, .275, .265)), ball('chest', (0, -.16, .60), (.27, .26, .29)), ball('tail', (0, .56, .60), (.12, .30, .035), (24, 0, 0)), ball('cheekL', (.15, -.33, .90), (.085,)*3), ball('cheekR', (-.15, -.33, .90), (.085,)*3)]; log('1 blockout')
# ---- 2 sculpt: join the shapes with soft creases (SDF grids), then push feathers in or out
g = bpy.data.node_groups.new('fuse', 'GeometryNodeTree'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry'); out = g.nodes.new('NodeGroupOutput'); L = g.links.new; prev = None
for o in B:
    i = g.nodes.new('GeometryNodeObjectInfo'); i.transform_space = 'RELATIVE'; i.inputs['Object'].default_value = o; m = g.nodes.new('GeometryNodeMeshToSDFGrid'); m.inputs['Voxel Size'].default_value = .011; m.inputs['Band Width'].default_value = 6; L(i.outputs['Geometry'], m.inputs['Mesh'])
    if prev: b = g.nodes.new('GeometryNodeSDFGridBoolean'); b.operation = 'UNION'; ins = [s for s in b.inputs if s.enabled]; L(prev, ins[0] if len(ins) > 1 else ins[0]); L(m.outputs[0], ins[-1]); prev = b.outputs[0]
    else: prev = m.outputs[0]
f = g.nodes.new('GeometryNodeSDFGridFillet'); f.inputs['Iterations'].default_value = 14; L(prev, f.inputs[0]); me = g.nodes.new('GeometryNodeSDFGridMean'); me.inputs['Width'].default_value = 2; me.inputs['Iterations'].default_value = 3; L(f.outputs[0], me.inputs[0])
gm = g.nodes.new('GeometryNodeGridToMesh'); gm.inputs['Threshold'].default_value = 0; L(me.outputs[0], gm.inputs[0]); L(gm.outputs[0], out.inputs[0])
hi = bpy.data.objects.new('bird_high', bpy.data.meshes.new('bird_high')); CO['2_sculpt'].objects.link(hi); md = hi.modifiers.new('fuse', 'NODES'); md.node_group = g
dg = C.evaluated_depsgraph_get(); base = bpy.data.meshes.new_from_object(hi.evaluated_get(dg)); hi.modifiers.clear(); hi.data = base; bm = bmesh.new(); bm.from_mesh(base); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(base); bm.free(); base.shade_smooth()
log(f'2 fused shape {len(base.vertices)} points, size {[round(x, 2) for x in hi.dimensions]}')
lowsrc = base.copy()                                                      # smooth copy, the source for the light mesh
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
def feathers(p, size):
    """overlapping rows like roof tiles: 0 at the root, 1 at the raised tip, and a dark line where the next one starts"""
    ang = np.arctan2(p[:, 0], -(p[:, 1]-.02)); u = ang*.34/size; v = -(p[:, 2]-.35*(p[:, 1]))/size; h = np.zeros(len(p)); done = np.zeros(len(p), bool)
    for k in (-1, 0, 1):
        row = np.floor(v)+k; off = .5*(row % 2); c = np.round(u-off)+off; d = np.hypot((u-c)*1.05, (v-row)*.62); hit = (~done) & (d < .74); h[hit] = np.clip(1-(.74-d[hit])/.74, 0, 1)**1.6; done |= hit
    return h
def shape(me, amount):
    n = len(me.vertices); p = np.empty(n*3, 'f'); me.vertices.foreach_get('co', p); p = p.reshape(-1, 3); N = np.empty(n*3, 'f'); me.vertices.foreach_get('normal', N); N = N.reshape(-1, 3)
    back = sm(-.22, .12, p[:, 1])*sm(.28, .5, p[:, 2]); head = sm(.78, .9, p[:, 2]); side = np.clip(back+.25*(1-head), 0, 1); h = np.where(p[:, 2] > .80, feathers(p, .062), feathers(p, .098)); h2 = h*side*(1-.45*head)
    rng = np.random.default_rng(3); q = p+N*((h2*amount)[:, None]); me.vertices.foreach_set('co', q.ravel()); me.update(); return p, h2
p, h = shape(base, .017); log('2 feathers pushed in')
# paint: colour by place, darker at the feather edges, like hand painting on the high mesh
def mix(a, b, t): return a*(1-t[:, None])+np.array(b)*t[:, None]
c = np.tile(np.array((.80, .60, .38)), (len(p), 1)); up = sm(-.12, .14, p[:, 1]+.35*(p[:, 2]-.55))*sm(.33, .55, p[:, 2]); c = mix(c, (.30, .115, .035), up); crown = sm(1.03, 1.12, p[:, 2]+.16*(p[:, 1]+.17)); c = mix(c, (.36, .13, .04), crown*sm(.75, .9, p[:, 2])); hb = sm(-.20, -.02, p[:, 1])*sm(.80, .92, p[:, 2]); c = mix(c, (.30, .115, .035), hb)
ch = np.exp(-(((np.abs(p[:, 0])-.19)/.075)**2+((p[:, 2]-.885)/.06)**2))*(p[:, 1] < -.2); c = mix(c, (.95, .26, .15), .8*ch); tail = sm(.42, .56, p[:, 1]); c = mix(c, (.14, .055, .025), tail*.8); c = c*(1-np.clip(.55*h*up+.16*h, 0, .7))[:, None]
a = base.color_attributes.new('paint', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f').ravel())
mp = bpy.data.materials.new('paint_src'); mp.use_nodes = True; nt = mp.node_tree; nt.nodes.clear(); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'paint'; em = nt.nodes.new('ShaderNodeEmission'); ou = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(at.outputs['Color'], em.inputs[0]); nt.links.new(em.outputs[0], ou.inputs[0]); base.materials.clear(); base.materials.append(mp); log('5a painted')
# ---- 3 retopology: a light, even, four-sided mesh that bends well
low = bpy.data.objects.new('bird_low', lowsrc); CO['3_low'].objects.link(low); bpy.ops.object.select_all(action='DESELECT'); low.select_set(True); C.view_layer.objects.active = low
low.data.remesh_voxel_size = .02; bpy.ops.object.voxel_remesh(); r = bpy.ops.object.quadriflow_remesh(target_faces=2600, use_mesh_symmetry=False, use_preserve_sharp=False, seed=1); assert 'FINISHED' in r and len(low.data.polygons) < 6000, 'retopology refused the mesh'; quads = sum(len(q.vertices) == 4 for q in low.data.polygons); low.data.shade_smooth(); log(f'3 retopo {len(hi.data.polygons)} -> {len(low.data.polygons)} faces, {quads} quads')
# ---- 4 UV: cut the skin and lay it flat. Seams: under the belly line and behind the neck
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(72), island_margin=.012); bpy.ops.object.mode_set(mode='OBJECT'); log('4 uv')
# ---- 5 baking: detail of the heavy mesh goes into pictures for the light one
S.render.engine = 'CYCLES'; pr = C.preferences.addons['cycles'].preferences
for k in ('METAL', 'OPTIX', 'CUDA'):
    try: pr.compute_device_type = k; pr.refresh_devices(); [setattr(d, 'use', True) for d in pr.devices]; S.cycles.device = 'GPU'; break
    except TypeError: pass
S.cycles.samples = 24; ms = mat('bird_skin', (1, 1, 1), .62, .12); nt = ms.node_tree; bs = nt.nodes['Principled BSDF']; low.data.materials.clear(); low.data.materials.append(ms); IM = {}
for k, col in (('color', True), ('normal', False), ('ao', False)):
    im = bpy.data.images.new('bird_'+k, 2048, 2048, float_buffer=False); im.colorspace_settings.name = 'sRGB' if col else 'Non-Color'; n = nt.nodes.new('ShaderNodeTexImage'); n.image = im; n.name = k; IM[k] = n
CO['1_blockout'].hide_render = True                                       # old stages left in the scene cast shadows into the bake
sk = low.modifiers.new('shrink', 'DISPLACE'); sk.strength = -.02; sk.mid_level = 0          # pull the light mesh under the heavy one while baking, otherwise it darkens the AO picture
bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); low.select_set(True); C.view_layer.objects.active = low; bk = S.render.bake; bk.margin = 12
for k, ty in (('color', 'EMIT'), ('normal', 'NORMAL'), ('ao', 'AO')):
    nt.nodes.active = IM[k]; bpy.ops.object.bake(type=ty, use_selected_to_active=True, cage_extrusion=.075, max_ray_distance=.14, margin=12); IM[k].image.filepath_raw = f'{H}/tex/{k}.png'; IM[k].image.file_format = 'PNG'; IM[k].image.save(); log('5b baked '+k)
low.modifiers.remove(sk)
# ---- 6 shading
nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 1.0; nt.links.new(IM['normal'].outputs[0], nm.inputs['Color']); nt.links.new(nm.outputs[0], bs.inputs['Normal']); mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .3; rg = [s for s in mx.inputs if s.type == 'RGBA']; nt.links.new(IM['color'].outputs[0], rg[0]); nt.links.new(IM['ao'].outputs[0], rg[1]); nt.links.new([s for s in mx.outputs if s.type == 'RGBA'][0], bs.inputs['Base Color'])
eye = mat('eye', (.012, .008, .006), .06, 0, 1); shine = mat('shine', (1, 1, 1), .3); shine.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1, 1, 1, 1); shine.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.2; horn = mat('horn', (.95, .42, .07), .35, .15, .2); leg = mat('leg', (.75, .30, .12), .5, .1); wing_m = mat('wing', (.26, .095, .03), .6); wing_e = mat('wing_edge', (.80, .58, .36), .6); lid = mat('lid', (.30, .115, .035), .6)
P = {}
for s, n in ((1, 'L'), (-1, 'R')):
    e = ball('eye'+n, (s*.135, -.395, 1.015), (.056, .040, .066), c='parts'); e.data.materials.append(eye); P['eye'+n] = e
    for q, (dx, dz, r) in enumerate(((.018*s-.008, .026, .017), (-.012, -.022, .008))): k = ball(f'shine{q}{n}', (s*.135+dx, -.434, 1.015+dz), (r, r*.5, r), c='parts', seg=16); k.data.materials.append(shine); P[f'shine{q}{n}'] = k
# beak: two short curved cones
for n, z, r, dz in (('beak_up', .945, .062, -.012), ('beak_dn', .925, .046, .004)): o = tube(n, [(0, -.40, z), (0, -.47, z), (0, -.545, z+dz), (0, -.585, z+dz*2)], [r, r*.86, r*.42, .004], bev=8); o.data.materials.append(horn); o.data.shade_smooth(); P[n] = o
# wing: long feathers, each a flat leaf shape, laid over one another
def wing(s, n):
    bm = bmesh.new(); 
    def leaf(p0, d, ln, w, tilt, mi):
        d = Vector(d).normalized(); up = Vector((s, 0, 0)); sd = d.cross(up).normalized(); rows = 9; vs = []
        for i in range(rows):
            t = i/(rows-1); ww = w*math.sin(math.pi*min(.97, .16+.80*t**.8))**.6; r = []
            for j in (-1, -.5, 0, .5, 1): r.append(bm.verts.new(Vector(p0)+d*ln*t+sd*ww*j+up*(tilt*t+.016*(1-j*j)-.03*t*t)))
            vs.append(r)
        for i in range(rows-1):
            for j in range(4): f = bm.faces.new((vs[i][j], vs[i+1][j], vs[i+1][j+1], vs[i][j+1])); f.smooth = True; f.material_index = mi if i < rows-3 or mi else 0
    for i in range(6): leaf((s*(.330+.003*i), -.02+.035*i, .60+.03*i), (-s*.30, 1, -.42+.10*i), .50-.03*i, .056, .012, 0)
    for i in range(5): leaf((s*(.345+.002*i), -.07+.045*i, .66+.018*i), (-s*.22, .85, -.50+.09*i), .25, .052, .010, 1 if i % 2 else 0)
    for i in range(4): leaf((s*(.350), -.10+.05*i, .73-.002*i), (-s*.12, .8, -.6+.05*i), .15, .05, .012, 0)
    me = bpy.data.meshes.new('wing'+n); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('wing'+n, me); CO['parts'].objects.link(o); [me.materials.append(m) for m in (wing_m, wing_e)]; q = o.modifiers.new('thick', 'SOLIDIFY'); q.thickness = .008; o.modifiers.new('soft', 'SUBSURF').render_levels = 1; o['pivot'] = (s*.34, -.06, .74); return o
for s, n in ((1, 'L'), (-1, 'R')): P['wing'+n] = wing(s, n)
for s, n in ((1, 'L'), (-1, 'R')):
    hip, foot = Vector((s*.13, .02, .30)), Vector((s*.14, -.04, .03)); parts = [tube('leg'+n, [hip, hip.lerp(foot, .55)+Vector((0, .03, 0)), foot], [.032, .022, .02])]+[tube('toe', [foot, foot+Vector((math.sin(a)*.07, -math.cos(a)*.07, .012)), foot+Vector((math.sin(a)*.13, -math.cos(a)*.13, -.018))], [.02, .017, .007]) for a in (-.5, 0, .5, math.pi)]
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in parts]; C.view_layer.objects.active = parts[0]; bpy.ops.object.join(); parts[0].data.materials.clear(); parts[0].data.materials.append(leg); parts[0].data.shade_smooth(); P['leg'+n] = parts[0]
log('6 shading and hard parts')
# ---- 7 rig: bones, automatic weights, hard parts fixed to one bone
ad = bpy.data.armatures.new('rig'); rig = bpy.data.objects.new('rig', ad); CO['rig'].objects.link(rig); C.view_layer.objects.active = rig; bpy.ops.object.select_all(action='DESELECT'); rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT')
for n, a, b, pa, df in (('root', (0, 0, 0), (0, .3, 0), None, 0), ('body', (0, .10, .33), (0, -.04, .74), 'root', 1), ('head', (0, -.08, .80), (0, -.18, 1.22), 'body', 1), ('tail', (0, .33, .52), (0, .84, .74), 'body', 1), ('wingL', (.34, -.06, .74), (.36, .44, .54), 'body', 0), ('wingR', (-.34, -.06, .74), (-.36, .44, .54), 'body', 0), ('legL', (.13, .02, .30), (.14, -.04, .03), 'root', 0), ('legR', (-.13, .02, .30), (-.14, -.04, .03), 'root', 0), ('eyes', (0, -.36, 1.015), (0, -.36, 1.115), 'head', 0), ('jaw', (0, -.38, .925), (0, -.58, .925), 'head', 0)):
    e = ad.edit_bones.new(n); e.head, e.tail = a, b; e.use_deform = bool(df); e.parent = ad.edit_bones.get(pa) if pa else None
bpy.ops.object.mode_set(mode='OBJECT'); low.select_set(True); C.view_layer.objects.active = rig; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
un = sum(1 for v in low.data.vertices if sum(x.weight for x in v.groups) < .5)
def hang(o, b):
    w = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = b; C.view_layer.update(); o.matrix_world = w
for k, o in P.items(): hang(o, 'eyes' if k.startswith(('eye', 'shine')) else 'jaw' if k == 'beak_dn' else 'head' if k == 'beak_up' else k)
log(f'7 rig, {un} points without weight')
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=H+'/bird.blend'); log('saved')
