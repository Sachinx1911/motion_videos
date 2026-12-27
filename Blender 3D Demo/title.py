# 3D gold title card. blender -b --factory-startup -P title.py -- <outdir> <first> <last> [percent]
import bpy, sys, os, math, random
a = sys.argv[sys.argv.index('--')+1:]
out, f0, f1 = a[0], int(a[1]), int(a[2]); pct = int(a[3]) if len(a) > 3 else 100
here = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; random.seed(4)
def mat(n, c, rough=.3, metal=0, emit=0):
    m = bpy.data.materials.new(n); m.use_nodes = True
    b = next(k for k in m.node_tree.nodes if k.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = emit
    return m
gold = mat('gold', (1, .62, .18), .22, 1); tgold = mat('tgold', (1, .47, .05), .28, .85, .22); glow = mat('glow', (1, .5, .1), .4, 0, 2.2)
floor = mat('floor', (.02, .025, .05), .25); back = mat('back', (.012, .016, .045), .9)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next((n for n in w.node_tree.nodes if n.type == 'BACKGROUND'), None)
if bg: bg.inputs[0].default_value = (.05, .045, .08, 1); bg.inputs[1].default_value = .6
def add(o, m=None):
    sc.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o
def text(s, size, z, font, y=0):
    c = bpy.data.curves.new(s, 'FONT'); c.body = s; c.font = bpy.data.fonts.load(os.path.join(here, 'fonts', font))
    c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = .09; c.bevel_depth = .015; c.bevel_resolution = 3
    o = add(bpy.data.objects.new(s, c), tgold); o.location = (0, y, z); o.rotation_euler = (math.pi/2, 0, 0); return o
t1 = text('तुळजाभवानीची', 1.32, 2.75, 'Mukta-ExtraBold.ttf'); t2 = text('लेक', 2.3, 1.05, 'Mukta-ExtraBold.ttf')
bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.data.materials.append(floor)
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 9, 0), rotation=(math.pi/2, 0, 0)); bpy.context.object.data.materials.append(back)
# trident behind the title, built from curves
def tube(pts, r, m):
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 4; c.use_fill_caps = True
    s = c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u = True; s.order_u = 3
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    return add(bpy.data.objects.new('t', c), m)
tri = [tube([(0, 1.6, 3.75), (0, 1.6, 5), (0, 1.6, 7.6)], .07, gold)]
for sx in (-1, 1): tri.append(tube([(0, 1.6, 5.3), (.55*sx, 1.6, 5.35), (.95*sx, 1.6, 5.9), (.75*sx, 1.6, 6.6), (.95*sx, 1.6, 7.2)], .06, gold))
for x, z in ((0, 7.75), (-.95, 7.35), (.95, 7.35)):
    bpy.ops.mesh.primitive_cone_add(radius1=.17, depth=.6, location=(x, 1.6, z)); o = bpy.context.object; o.scale.y = .4; o.data.materials.append(gold)
rings = []
for i, r in enumerate((1.55, 1.75, 2.3)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=.018 if i else .035, major_segments=160, location=(0, 2.4, 6.1), rotation=(math.pi/2, 0, 0))
    o = bpy.context.object; o.data.materials.append(glow); rings.append(o)
for k in range(32):
    q = k*math.tau/32; r = 2.02
    bpy.ops.mesh.primitive_cone_add(radius1=.05, depth=.34, vertices=12, location=(r*math.sin(q), 2.4, 6.1+r*math.cos(q)), rotation=(0, q, 0)); bpy.context.object.data.materials.append(glow)
# sparks rising
sm = bpy.data.meshes.new('s')
bpy.ops.mesh.primitive_ico_sphere_add(radius=.022, subdivisions=1); src = bpy.context.object; src.data.materials.append(glow); src.location.z = -5
sparks = []
for i in range(170):
    o = add(bpy.data.objects.new('sp', src.data)); sparks.append((o, random.uniform(-3.5, 3.5), random.uniform(-2.5, 3), random.uniform(0, 9), random.uniform(.25, .9), random.uniform(0, 6)))
def light(kind, loc, e, col, size=2, tgt=(0, 0, 2.6)):
    l = bpy.data.lights.new('l', kind); l.energy = e; l.color = col
    if kind == 'AREA': l.size = size
    o = add(bpy.data.objects.new('l', l)); o.location = loc
    from mathutils import Vector
    o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
light('AREA', (-4, -6, 7), 900, (1, .8, .55), 3); light('AREA', (5, -4, 3), 380, (.45, .6, 1), 3)
light('AREA', (0, -9, 5), 520, (1, .85, .6), 5, (0, 0, 2)); rim = light('AREA', (0, 5, 8), 900, (1, .5, .15), 4); sweep = light('AREA', (-6, -3, 3), 900, (1, .93, .8), .6)
cd = bpy.data.cameras.new('c'); cd.lens = 42; cam = add(bpy.data.objects.new('c', cd)); sc.camera = cam
r = sc.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, pct
sc.view_settings.view_transform = 'Standard'; r.fps = 24; r.image_settings.file_format = 'PNG'; sc.eevee.taa_render_samples = 32; sc.eevee.use_raytracing = True
def ease(x): x = max(0, min(1, x)); return 1-(1-x)**3
for f in range(f0, f1+1):
    t = f/24; e = ease(t/1.3)
    cam.location = (math.sin(t*.35)*.5, -13.5+2*(1-e)*-1+t*.18, 3.7); cam.rotation_euler = (math.radians(89.5), 0, math.sin(t*.35)*.035)
    t1.rotation_euler.x = math.pi/2+(1-ease(t/.9))*1.5; t1.location.y = -(1-ease(t/.9))*3
    k = ease((t-.35)/.7); t2.scale = (max(k, .001),)*3; t2.location.y = -(1-k)*4
    for i, o in enumerate(rings): o.scale = (ease((t-.2*i)/1.0),)*3
    sweep.location.x = -6+t*4.2
    for o, x, y, z, v, p in sparks: o.location = (x+.2*math.sin(t*1.5+p), y, (z+v*t) % 9)
    r.filepath = os.path.join(out, f't{f:04d}.png'); bpy.ops.render.render(write_still=True)
