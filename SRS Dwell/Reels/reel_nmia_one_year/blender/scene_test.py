# Look test for reel_nmia_one_year: clean "studio toy" 3D (ref: red bus on light grey studio).
# Run: blender -b -P blender/scene_test.py -- out/blender_test.png [frame]
import bpy, sys, math
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = argv[0] if argv else 'out/blender_test.png'

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
D = bpy.data


def mat(name, rgb, rough=0.35, metal=0.0, alpha=1.0, coat=0.0):
    m = D.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*rgb, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    for k, v in (('Coat Weight', coat), ('Alpha', alpha)):
        if k in b.inputs:
            b.inputs[k].default_value = v
    return m


def hexc(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


RED = mat('red', hexc('#E8473F'), 0.28, coat=0.6)
WHITE = mat('white', hexc('#F4F4F2'), 0.35, coat=0.3)
DARK = mat('dark', hexc('#3A3D42'), 0.5)
GLASS = mat('glass', hexc('#1E2A33'), 0.08, metal=0.6)
FLOOR = mat('floor', hexc('#DADBDD'), 0.9)
LINE = mat('line', hexc('#FFFFFF'), 0.6)


def finish(o, m, smooth=False, bevel=0.0, parent=None):
    o.data.materials.append(m)
    if smooth:
        o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons))
    if bevel:
        md = o.modifiers.new('bev', 'BEVEL')
        md.width = bevel
        md.segments = 3
    if parent:
        o.parent = parent
    return o


def box(name, size, loc, m, bevel=0.04, parent=None, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return finish(o, m, bevel=bevel, parent=parent)


def cyl(name, r, depth, loc, m, rot=(0, 0, 0), parent=None, verts=48, r2=None):
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, vertices=verts, location=loc, rotation=rot)
    else:
        bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=depth, vertices=verts, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    finish(o, m, smooth=True, parent=parent)
    md = o.modifiers.new('es', 'EDGE_SPLIT')
    md.split_angle = math.radians(50)
    return o


def ball(name, scale, loc, m, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=48, ring_count=24, location=loc)
    o = bpy.context.object
    o.name = name
    o.scale = scale
    return finish(o, m, smooth=True, parent=parent)


def prism(name, pts, thick, m, loc=(0, 0, 0), rot=(0, 0, 0), parent=None, bevel=0.02):
    """flat polygon in XY, extruded in Z by thick (centred)"""
    n = len(pts)
    vs = [(x, y, -thick / 2) for x, y in pts] + [(x, y, thick / 2) for x, y in pts]
    fs = [tuple(reversed(range(n))), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    me = D.meshes.new(name)
    me.from_pydata(vs, [], fs)
    o = D.objects.new(name, me)
    S.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = rot
    return finish(o, m, bevel=bevel, parent=parent)


def empty(name, loc=(0, 0, 0)):
    e = D.objects.new(name, None)
    S.collection.objects.link(e)
    e.location = loc
    return e


# ---------- plane (nose towards +X, length ~6) ----------
def make_plane():
    P = empty('plane')
    H = math.pi / 2
    cyl('fus', 0.55, 4.2, (0, 0, 0), RED, rot=(0, H, 0), parent=P)
    ball('nose', (1.1, 0.55, 0.55), (2.1, 0, 0), RED, parent=P)
    cyl('tailcone', 0.55, 1.8, (-3.0, 0, 0.12), RED, rot=(0, -H - 0.13, 0), parent=P, r2=0.14)
    ball('cockpit', (0.42, 0.40, 0.22), (2.45, 0, 0.26), GLASS, parent=P)
    # white belly stripe + windows
    box('stripe', (4.3, 1.115, 0.07), (0, 0, -0.05), WHITE, bevel=0, parent=P)
    for i in range(11):
        box('win', (0.17, 1.125, 0.17), (-1.75 + i * 0.35, 0, 0.17), GLASS, bevel=0.03, parent=P)
    wing = [(0.9, 0), (-0.1, 3.6), (-0.75, 3.6), (-0.75, 0)]
    prism('wingL', wing, 0.09, WHITE, loc=(0.2, 0.35, -0.2), rot=(0.07, 0, 0), parent=P)
    prism('wingR', [(x, -y) for x, y in reversed(wing)], 0.09, WHITE, loc=(0.2, -0.35, -0.2), rot=(-0.07, 0, 0), parent=P)
    st = [(0.45, 0), (-0.05, 1.35), (-0.4, 1.35), (-0.4, 0)]
    prism('stabL', st, 0.07, WHITE, loc=(-3.05, 0.15, 0.2), parent=P)
    prism('stabR', [(x, -y) for x, y in reversed(st)], 0.07, WHITE, loc=(-3.05, -0.15, 0.2), parent=P)
    fin = [(0.75, 0), (-0.25, 1.35), (-0.7, 1.35), (-0.45, 0)]
    prism('fin', fin, 0.09, RED, loc=(-3.0, 0.045, 0.4), rot=(H, 0, 0), parent=P)
    for s in (1, -1):
        cyl('eng', 0.26, 0.95, (0.55, s * 1.45, -0.52), DARK, rot=(0, H, 0), parent=P)
        cyl('engin', 0.2, 0.97, (0.56, s * 1.45, -0.52), WHITE, rot=(0, H, 0), parent=P)
        box('pylon', (0.5, 0.07, 0.25), (0.45, s * 1.45, -0.32), WHITE, bevel=0.01, parent=P)
    return P


# ---------- airport ----------
def make_runway():
    R = empty('runway')
    box('tarmac', (60, 3.4, 0.12), (0, 0, 0.06), DARK, bevel=0.03, parent=R)
    for i in range(-14, 15):
        box('dash', (1.1, 0.14, 0.02), (i * 2.0, 0, 0.125), LINE, bevel=0, parent=R)
    for sx in (-1, 1):
        box('edge', (60, 0.08, 0.02), (0, sx * 1.5, 0.125), LINE, bevel=0, parent=R)
    return R


def make_terminal(loc):
    T = empty('terminal', loc)
    box('body', (11, 2.6, 1.5), (0, 0, 0.75), WHITE, bevel=0.08, parent=T)
    box('glass', (10.4, 0.1, 0.8), (0, -1.3, 0.85), GLASS, bevel=0.02, parent=T)
    for i in range(-6, 7):
        box('mull', (0.06, 0.14, 0.8), (i * 0.8, -1.3, 0.85), WHITE, bevel=0, parent=T)
    box('roof', (11.6, 3.2, 0.22), (0, 0, 1.62), RED, bevel=0.08, parent=T)
    box('roofunit', (3.0, 1.2, 0.25), (-2.5, 0.2, 1.85), WHITE, bevel=0.06, parent=T)
    for i in (-3.5, 0, 3.5):  # jet bridges
        box('bridge', (0.5, 2.2, 0.45), (i, -2.3, 0.9), WHITE, bevel=0.05, parent=T)
        cyl('leg', 0.1, 0.8, (i, -3.2, 0.4), DARK, parent=T, verts=16)
    return T


def make_tower(loc):
    T = empty('tower', loc)
    cyl('shaft', 0.42, 4.6, (0, 0, 2.3), WHITE, parent=T, r2=0.32)
    cyl('cab', 0.62, 0.7, (0, 0, 4.9), GLASS, parent=T, r2=0.85)
    cyl('cap', 0.9, 0.16, (0, 0, 5.33), RED, parent=T)
    cyl('mast', 0.03, 0.9, (0, 0, 5.85), DARK, parent=T, verts=8)
    return T


def make_flat(loc, floors=6, w=1.6, d=1.4, m=WHITE):
    F = empty('flat', loc)
    h = floors * 0.42
    box('b', (w, d, h), (0, 0, h / 2), m, bevel=0.05, parent=F)
    box('cap', (w + 0.12, d + 0.12, 0.1), (0, 0, h + 0.05), RED if m is WHITE else WHITE, bevel=0.03, parent=F)
    for f in range(floors):
        for c in (-1, 0, 1):
            box('w', (w * 0.2, 0.04, 0.2), (c * w * 0.3, -d / 2, 0.26 + f * 0.42), GLASS, bevel=0.01, parent=F)
    return F


plane = make_plane()
plane.location = (1.5, 0, 2.6)
plane.rotation_euler = (0, math.radians(-11), 0)
make_runway()
make_terminal((-1.0, 6.2, 0))
make_tower((-7.4, 4.2, 0))
for i, (x, fl, mm) in enumerate([(1.6, 4, WHITE), (4.2, 7, RED), (6.8, 5, WHITE)]):
    make_flat((x, -4.6 + (i % 2) * 0.4, 0), fl, m=mm)

# studio floor (seamless)
bpy.ops.mesh.primitive_plane_add(size=600, location=(0, 0, 0))
finish(bpy.context.object, FLOOR)

# ---------- light + world ----------
W = D.worlds.new('w')
S.world = W
W.use_nodes = True
nt = W.node_tree
bg = nt.nodes['Background']
bg.inputs[0].default_value = (*hexc('#E6E7E9'), 1)
bg.inputs[1].default_value = 0.45
bg2 = nt.nodes.new('ShaderNodeBackground')  # what the camera sees: same tone as the lit floor
bg2.inputs[0].default_value = (*hexc(argv[2] if len(argv) > 2 else '#E9E9EB'), 1)
lp = nt.nodes.new('ShaderNodeLightPath')
mx = nt.nodes.new('ShaderNodeMixShader')
nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0])
nt.links.new(bg.outputs[0], mx.inputs[1])
nt.links.new(bg2.outputs[0], mx.inputs[2])
nt.links.new(mx.outputs[0], nt.nodes['World Output'].inputs['Surface'])


def area(name, loc, size, power, target=(0, 0, 0)):
    l = D.lights.new(name, 'AREA')
    l.size = size
    l.energy = power
    o = D.objects.new(name, l)
    S.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


sun = D.objects.new('sun', D.lights.new('sun', 'SUN'))
S.collection.objects.link(sun)
sun.data.energy = 3.4
sun.data.angle = math.radians(7)
sun.rotation_euler = (math.radians(38), math.radians(-12), math.radians(35))
area('rim', (-6, 14, 9), 12, 350, (0, 0, 2))

# ---------- camera (9:16) ----------
cam = D.objects.new('cam', D.cameras.new('cam'))
S.collection.objects.link(cam)
S.camera = cam
cam.data.lens = 34
cam.location = (13.0, -10.5, 8.2)
tgt = Vector((0.6, 1.2, 2.3))
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()

S.render.resolution_x, S.render.resolution_y = 1080, 1920
S.render.filepath = OUT
S.render.image_settings.file_format = 'PNG'
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        S.render.engine = eng
        break
    except TypeError:
        pass
print('ENGINE', S.render.engine)
for k, v in (('taa_render_samples', 64), ('use_raytracing', True), ('use_shadows', True)):
    try:
        setattr(S.eevee, k, v)
    except Exception as e:
        print('skip', k, e)
try:
    S.view_settings.view_transform = 'Standard'
except Exception as e:
    print('skip view', e)
if len(argv) > 1 and argv[1] == 'anim':
    S.render.fps = 30
    S.frame_start, S.frame_end = 1, 75
    for f, x, z, pit in ((1, -9.0, 0.95, 0), (30, -3.5, 0.95, 0), (42, -1.2, 1.15, -7), (75, 4.0, 3.4, -13)):
        plane.location = (x, 0, z)
        plane.rotation_euler = (0, math.radians(pit), 0)
        plane.keyframe_insert('location', frame=f)
        plane.keyframe_insert('rotation_euler', frame=f)
    c0 = cam.location.copy()
    cam.keyframe_insert('location', frame=1)
    cam.location = c0 + (tgt - c0) * 0.07
    cam.keyframe_insert('location', frame=75)
    S.render.filepath = OUT
    bpy.ops.render.render(animation=True)
else:
    bpy.ops.render.render(write_still=True)
