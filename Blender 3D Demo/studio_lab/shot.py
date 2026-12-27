"""Studio lab, part 2: rig acting, cloth, set, light, camera, grade. blender -b bird.blend -P shot.py -> shot.blend"""
import bpy, bmesh, math, os, random, time
from mathutils import Vector, Quaternion, Euler
H = os.path.dirname(os.path.abspath(__file__)); T0 = time.time(); S = bpy.context.scene; C = bpy.context; END = 96; S.frame_start, S.frame_end = 1, END; S.render.fps = 30
def log(s): print(f'@@ {time.time()-T0:6.1f} s  {s}', flush=True)
rig = bpy.data.objects['rig']; low = bpy.data.objects['bird_low']; O = bpy.data.objects
def coll(n): c = bpy.data.collections.new(n); S.collection.children.link(c); return c
SET, LIT, CLO = coll('set'), coll('lights'), coll('cloth')
def mat(n, col, rough=.6, emit=0, sss=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit; b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Scale'].default_value = .05; return m
# ---- 8 animation. rot in world axes: nod (x), tilt (y), turn (z) in degrees
PB = rig.pose.bones; [setattr(b, 'rotation_mode', 'QUATERNION') for b in PB]
def key(b, f, rot=None, up=None, sq=None):
    p = PB[b]; R = p.bone.matrix_local.to_quaternion()
    if rot: p.rotation_quaternion = R.inverted() @ Euler([math.radians(a) for a in rot]).to_quaternion() @ R; p.keyframe_insert('rotation_quaternion', frame=f)
    if up is not None: p.location = R.inverted() @ Vector((0, 0, up)); p.keyframe_insert('location', frame=f)
    if sq is not None: p.scale = (1/math.sqrt(sq), sq, 1/math.sqrt(sq)); p.keyframe_insert('scale', frame=f)     # squash and stretch keeps the volume
# main action: rest, look, look, crouch (anticipation), hop, land, settle
for f, r in ((1, (0, 0, 0)), (12, (0, 0, 0)), (16, (3, 10, 38)), (27, (3, 10, 38)), (31, (-4, -8, -28)), (40, (-4, -8, -28)), (46, (12, 0, 0)), (51, (-14, 0, 0)), (58, (-6, 0, 4)), (62, (14, 0, 4)), (67, (-4, 0, 6)), (72, (0, 0, 8)), (76, (-2, 20, 12)), (90, (-2, 20, 12)), (96, (0, 8, 6))): key('head', f, r)
for f, r, q in ((1, (0, 0, 0), 1), (7, (0, 0, 0), 1.025), (14, (0, 0, 0), 1), (16, (0, 0, 8), 1), (27, (0, 0, 8), 1.02), (32, (0, 0, -7), 1), (39, (0, 0, -7), 1), (46, (16, 0, 0), .80), (50, (-12, 0, 0), 1.16), (56, (-2, 0, 0), 1.04), (60, (4, 0, 0), 1.06), (63, (12, 0, 2), .80), (68, (-3, 0, 3), 1.07), (73, (1, 0, 3), .985), (78, (0, 0, 3), 1), (87, (0, 0, 3), 1.025), (96, (0, 0, 2), 1)): key('body', f, r, sq=q)
for f, z in ((1, 0), (47, 0), (54, .33), (55, .335), (61, 0), (96, 0)): key('root', f, up=z)
for f, r in ((1, 0), (16, 0), (20, -7), (26, 0), (46, 0), (49, -14), (53, 22), (59, -16), (65, 20), (70, -10), (76, 5), (82, 0), (87, -5), (92, 2), (96, 0)): key('tail', f, (r, 0, 0))                    # late and swinging: overlap
for f, a in ((1, 0), (44, 0), (48, 14), (50, 80), (53, 5), (55, 74), (58, 12), (60, 58), (64, 4), (68, 16), (73, 0), (96, 0)): key('wingL', f, (0, -a, a*.55)); key('wingR', f, (0, a, -a*.55))
for f, a in ((1, 0), (47, 0), (52, 34), (58, 10), (60, -8), (62, 0), (96, 0)): key('legL', f, (-a, 0, 0)); key('legR', f, (-a*1.15, 0, 0))
for f, a in ((1, 0), (77, 0), (79, 22), (82, 2), (84, 24), (88, 0), (96, 0)): key('jaw', f, (a, 0, 0))
for f, s in ((1, 1), (22, 1), (24, .06), (26, 1), (60, 1), (62, .3), (66, 1), (72, 1), (74, .06), (76, 1), (96, 1)): PB['eyes'].scale = (1, s, 1); PB['eyes'].keyframe_insert('scale', frame=f)                 # blink on the head turn
def curves(a): return [c for l in a.layers for s in l.strips for b in s.channelbags for c in b.fcurves]
for c in curves(rig.animation_data.action):
    for k in c.keyframe_points: k.interpolation = 'BEZIER'; k.handle_left_type = k.handle_right_type = 'AUTO_CLAMPED'
log('8 animation, %d curves' % len(curves(rig.animation_data.action)))
# ---- 9 simulation: a small red scarf. The ring follows the body, the ends are real cloth
S.frame_set(1); red = mat('scarf', (.62, .025, .03), .8); redy = mat('scarf_y', (.95, .52, .08), .8)
bpy.ops.mesh.primitive_torus_add(major_radius=.235, minor_radius=.045, major_segments=48, minor_segments=14, location=(0, -.085, .775), rotation=(math.radians(16), 0, 0)); ring = C.object; bpy.ops.object.shade_smooth(); ring.data.materials.append(red); [c.objects.unlink(ring) for c in ring.users_collection]; CLO.objects.link(ring)
C.view_layer.update(); w = ring.matrix_world.copy(); ring.parent = rig; ring.parent_type = 'BONE'; ring.parent_bone = 'body'; C.view_layer.update(); ring.matrix_world = w
low.modifiers.new('col', 'COLLISION'); low.collision.thickness_outer = .012; low.collision.cloth_friction = 12
for n, x0, ln in (('endA', .10, .36), ('endB', .17, .26)):
    nx, ny = 6, 22; W = .115; vs = []; fs = []; base = Vector((x0, -.345+.05*(x0 > .15), .745)); out = Vector((.42, -1, 0)).normalized(); sd = Vector((0, 0, 1)).cross(out).normalized()
    for j in range(ny+1):
        for i in range(nx+1): vs.append(base+sd*((i/nx-.5)*W*(1+.35*j/ny))+out*(.02+.10*math.sin(min(1, j/ny*2)*math.pi/2))+Vector((0, 0, -ln*j/ny)))
    for j in range(ny):
        for i in range(nx): a = j*(nx+1)+i; fs.append((a, a+1, a+nx+2, a+nx+1))
    me = bpy.data.meshes.new(n); me.from_pydata(vs, [], fs); me.shade_smooth(); me.materials.append(red); me.materials.append(redy)
    for p in me.polygons: p.material_index = int(p.index//nx in (ny-2, ny-4))
    o = O.new(n, me); CLO.objects.link(o); g = o.vertex_groups.new(name='body'); g.add(range(len(vs)), 1, 'ADD'); g = o.vertex_groups.new(name='pin'); g.add(range((nx+1)*2), 1, 'ADD')
    m = o.modifiers.new('rig', 'ARMATURE'); m.object = rig; m = o.modifiers.new('cloth', 'CLOTH'); s = m.settings; s.quality = 8; s.mass = .35; s.vertex_group_mass = 'pin'; s.tension_stiffness = s.compression_stiffness = 12; s.bending_stiffness = .6; s.air_damping = 2; m.collision_settings.distance_min = .008; m.collision_settings.collision_quality = 4; m.point_cache.frame_start, m.point_cache.frame_end = 1, END
    q = o.modifiers.new('thick', 'SOLIDIFY'); q.thickness = .012; q.offset = 0; q = o.modifiers.new('soft', 'SUBSURF'); q.levels = 0; q.render_levels = 1
q = low.modifiers.new('soft', 'SUBSURF'); q.levels = 0; q.render_levels = 1
bpy.ops.ptcache.bake_all(bake=True); log('9 cloth baked')
# ---- 11 set: a mango branch with leaves placed by geometry nodes
random.seed(4); bark = mat('bark', (.13, .062, .032), .85); nt = bark.node_tree; bs = nt.nodes['Principled BSDF']; tx = nt.nodes.new('ShaderNodeTexNoise'); mp = nt.nodes.new('ShaderNodeMapping'); tc = nt.nodes.new('ShaderNodeTexCoord'); mp.inputs['Scale'].default_value = (2.2, 16, 16); tx.inputs['Detail'].default_value = 7; nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], tx.inputs['Vector']); cr = nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = .35; cr.color_ramp.elements[0].color = (.035, .015, .008, 1); cr.color_ramp.elements[1].position = .68; cr.color_ramp.elements[1].color = (.25, .13, .07, 1); nt.links.new(tx.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], bs.inputs['Base Color']); bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .8; bp.inputs['Distance'].default_value = .03; nt.links.new(tx.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], bs.inputs['Normal'])
def branch(n, pts, rad):
    cu = bpy.data.curves.new(n, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = 6; cu.resolution_u = 16; s = cu.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u = True; s.order_u = 4
    for p, q, r in zip(s.points, pts, rad): p.co = (*q, 1); p.radius = r
    o = O.new(n, cu); SET.objects.link(o); C.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.convert(target='MESH'); o = C.object; o.data.materials.append(bark); o.data.shade_smooth(); return o
branch('main', [(-3.2, .5, -.55), (-1.8, .15, -.22), (-.7, -.02, -.135), (0, -.03, -.13), (.8, -.02, -.14), (1.9, .2, .1), (3.2, .5, .5)], [.24, .19, .135, .125, .125, .10, .06])
tw = [branch('tw1', [(-1.1, .05, -.10), (-1.35, .1, .35), (-1.2, .3, .95), (-1.35, .4, 1.6)], [.05, .04, .025, .01]), branch('tw2', [(1.2, 0, -.08), (1.35, .1, .35), (1.15, .35, .9), (1.35, .4, 1.45)], [.045, .035, .02, .008]), branch('tw3', [(-.9, 0, -.2), (-1.0, -.25, -.55), (-.7, -.4, -.95)], [.04, .025, .01]), branch('tw4', [(.75, 0, -.2), (.85, -.2, -.6), (.6, -.35, -1.0)], [.04, .025, .01])]
bm = bmesh.new(); rows = []
for i in range(11): t = i/10; wd = .062*math.sin(math.pi*min(1, .02+t*.98))**.75; rows.append([bm.verts.new((x*wd, t*.36, -.10*t*t-.018*(1-abs(x))+.008*math.sin(t*14)*abs(x))) for x in (-1, -.5, 0, .5, 1)])
[bm.faces.new((rows[i][j], rows[i][j+1], rows[i+1][j+1], rows[i+1][j])) for i in range(10) for j in range(4)]; me = bpy.data.meshes.new('leaf'); bm.to_mesh(me); bm.free(); me.shade_smooth(); lf = O.new('leaf', me); SET.objects.link(lf); lf.hide_render = True; lm = mat('leaf', (.045, .17, .025), .38, sss=.25); me.materials.append(lm); lm.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value = 0
g = bpy.data.node_groups.new('leaves', 'GeometryNodeTree'); g.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry'); N = lambda t: g.nodes.new(t); K = g.links.new; gi, go = N('NodeGroupInput'), N('NodeGroupOutput'); d = N('GeometryNodeDistributePointsOnFaces'); d.inputs['Density'].default_value = 105; oi = N('GeometryNodeObjectInfo'); oi.inputs['Object'].default_value = lf; oi.inputs['As Instance'].default_value = True; ip = N('GeometryNodeInstanceOnPoints'); rv = N('FunctionNodeRandomValue'); rv.data_type = 'FLOAT_VECTOR'; rv.inputs['Min'].default_value = (-.9, -.5, 0); rv.inputs['Max'].default_value = (.2, .5, 6.28); sc = N('FunctionNodeRandomValue'); sc.data_type = 'FLOAT'; [setattr(s, 'default_value', v) for s, v in zip([s for s in sc.inputs if s.type == 'VALUE' and s.enabled], (.65, 1.15))]; jn = N('GeometryNodeJoinGeometry'); st = N('GeometryNodeInputSceneTime'); ns = N('ShaderNodeTexNoise'); ns.noise_dimensions = '4D'; ns.inputs['Scale'].default_value = .8; vm = N('ShaderNodeVectorMath'); vm.operation = 'SCALE'; vm.inputs['Scale'].default_value = .55; va = N('ShaderNodeVectorMath'); va.operation = 'ADD'
K(st.outputs['Seconds'], ns.inputs['W']); K(ns.outputs['Color'], vm.inputs[0]); K(rv.outputs[0], va.inputs[0]); K(vm.outputs[0], va.inputs[1]); K(gi.outputs[0], d.inputs[0]); K(d.outputs['Points'], ip.inputs['Points']); K(oi.outputs['Geometry'], ip.inputs['Instance']); K(va.outputs[0], ip.inputs['Rotation']); K([s for s in sc.outputs if s.enabled][0], ip.inputs['Scale']); K(gi.outputs[0], jn.inputs[0]); K(ip.outputs[0], jn.inputs[0]); K(jn.outputs[0], go.inputs[0])
for o in tw: o.modifiers.new('leaves', 'NODES').node_group = g
for i in range(80):                                                       # far lights and foliage, only soft circles after the lens blur
    gr = i % 3; o = O.new('far', bpy.data.meshes['shine0L'] if 'shine0L' in bpy.data.meshes else O['shine0L'].data); SET.objects.link(o); y = random.uniform(6, 13); o.location = (random.uniform(-5, 5), y, random.uniform(-3.5, 4.6)); s = random.uniform(.10, .55) if gr else random.uniform(.05, .10); o.scale = [s/.017]*3; o.scale.y *= 2; m = mat('far', random.choice([(.22, .42, .08), (.42, .52, .10), (.12, .30, .10), (.60, .55, .16)]) if gr else (1, .62, .22), .9, .25 if gr else 5); o.data = o.data.copy(); o.data.materials.clear(); o.data.materials.append(m)
wd = bpy.data.worlds.new('sky'); S.world = wd; wd.use_nodes = True; nt = wd.node_tree; bg = nt.nodes['Background']; tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); cr = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs['Z'], cr.inputs[0]); e = cr.color_ramp.elements; e[0].position = 0; e[0].color = (1, .74, .40, 1); e[1].position = .42; e[1].color = (.16, .40, .72, 1); q = e.new(.12); q.color = (.62, .74, .72, 1); nt.links.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .75; log('11 set')
# ---- 10 light: key, fill, rim. Warm against cool
def area(n, p, col, e, size, aim=(0, 0, .7)): d = bpy.data.lights.new(n, 'AREA'); d.energy = e; d.size = size; d.color = col; o = O.new(n, d); LIT.objects.link(o); o.location = p; o.rotation_euler = (Vector(aim)-Vector(p)).to_track_quat('-Z', 'Y').to_euler(); return o
area('key', (-2.3, -2.4, 2.6), (1, .80, .56), 230, 1.1); area('fill', (2.8, -2.6, 1.0), (.55, .70, 1), 48, 3); area('rim', (1.7, 2.3, 2.5), (1, .62, .28), 330, .8); log('10 lights')
# ---- camera
cd = bpy.data.cameras.new('cam'); cam = O.new('cam', cd); S.collection.objects.link(cam); S.camera = cam; cd.lens = 62; cd.dof.use_dof = True; cd.dof.focus_distance = 1; cd.dof.aperture_fstop = .75; fo = O.new('focus', None); S.collection.objects.link(fo); fo.location = (0, -.38, .9); cd.dof.focus_object = fo
for f, p in ((1, (1.15, -4.75, 1.08)), (END, (.75, -4.25, .98))): cam.location = p; cam.rotation_euler = (Vector((0, 0, .72))-Vector(p)).to_track_quat('-Z', 'Y').to_euler(); cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_euler', frame=f)
# ---- 12 grade in the compositor: bloom, warm lights and cool shadows, dark corners
ct = bpy.data.node_groups.new('grade', 'CompositorNodeTree'); ct.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); S.compositing_node_group = ct; N = lambda t: ct.nodes.new(t); K = ct.links.new; rl, gl, cb, el, bl, mx, go = N('CompositorNodeRLayers'), N('CompositorNodeGlare'), N('CompositorNodeColorBalance'), N('CompositorNodeEllipseMask'), N('CompositorNodeBlur'), N('ShaderNodeMix'), N('NodeGroupOutput')
gl.inputs['Type'].default_value = 'Bloom'; gl.inputs['Threshold'].default_value = 1.4; gl.inputs['Strength'].default_value = .22; gl.inputs['Size'].default_value = .6
rg = lambda n, k: [s for s in n.inputs if s.name == k and s.type == 'RGBA'][0]
rg(cb, 'Lift').default_value = (.965, .97, 1.0, 1); rg(cb, 'Gain').default_value = (1.10, 1.045, .97, 1); el.inputs['Size'].default_value = (.95, .95); el.inputs['Position'].default_value = (.5, .5); bl.inputs['Size'].default_value = (170, 170); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .38; ab = [s for s in mx.inputs if s.type == 'RGBA']
K(rl.outputs['Image'], gl.inputs['Image']); K(gl.outputs['Image'], cb.inputs['Image']); K(cb.outputs[0], ab[0]); K(el.outputs[0], bl.inputs['Image']); K(bl.outputs[0], ab[1]); K([s for s in mx.outputs if s.type == 'RGBA'][0], go.inputs[0])
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - High Contrast'; S.view_settings.exposure = -.12; r = S.render; r.engine = 'BLENDER_EEVEE'; S.eevee.use_raytracing = True; S.eevee.taa_render_samples = 32; r.resolution_x, r.resolution_y = 720, 1280; r.use_motion_blur = True; r.motion_blur_shutter = .3; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 94
for n in ('1_blockout', '2_sculpt'): bpy.data.collections[n].hide_render = True
bpy.ops.wm.save_as_mainfile(filepath=H+'/shot.blend'); log('saved')
