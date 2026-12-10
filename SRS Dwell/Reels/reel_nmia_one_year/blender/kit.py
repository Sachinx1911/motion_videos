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



def studio(cam_loc, tgt, lens=44, sun_rot=(40, 8, -38), sun=2.7, bgcol='#D8DADF'):
    """seamless grey studio: floor, world (camera sees floor tone), soft sun, 9:16 camera, EEVEE"""
    FLOOR.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*hexc('#D2D4D8'), 1)
    bpy.ops.mesh.primitive_plane_add(size=900, location=(0, 0, 0))
    finish(bpy.context.object, FLOOR)
    W = D.worlds.new('w')
    S.world = W
    W.use_nodes = True
    nt = W.node_tree
    bg = nt.nodes['Background']
    bg.inputs[0].default_value = (*hexc('#E6E7E9'), 1)
    bg.inputs[1].default_value = 0.5
    bg2 = nt.nodes.new('ShaderNodeBackground')
    bg2.inputs[0].default_value = (*hexc(bgcol), 1)
    lp = nt.nodes.new('ShaderNodeLightPath')
    mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0])
    nt.links.new(bg.outputs[0], mx.inputs[1])
    nt.links.new(bg2.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], nt.nodes['World Output'].inputs['Surface'])
    so = D.objects.new('sun', D.lights.new('sun', 'SUN'))
    S.collection.objects.link(so)
    so.data.energy = sun
    so.data.angle = math.radians(9)
    so.rotation_euler = tuple(math.radians(a) for a in sun_rot)
    cam = D.objects.new('cam', D.cameras.new('cam'))
    S.collection.objects.link(cam)
    S.camera = cam
    cam.data.lens = lens
    cam.location = cam_loc
    cam.rotation_euler = (Vector(tgt) - Vector(cam_loc)).to_track_quat('-Z', 'Y').to_euler()
    S.render.resolution_x, S.render.resolution_y = 1080, 1920
    S.render.image_settings.file_format = 'PNG'
    S.render.engine = 'BLENDER_EEVEE'
    for k, v in (('taa_render_samples', 64), ('use_raytracing', True), ('use_shadows', True)):
        try:
            setattr(S.eevee, k, v)
        except Exception as e:
            print('skip', k, e)
    S.view_settings.view_transform = 'Standard'
    S.render.filepath = OUT
    return cam
