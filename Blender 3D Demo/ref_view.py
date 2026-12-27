# Renders the character with the same framing and soft light as images/ambika_ref.
# blender -b ambika_c.blend -P ref_view.py -- <outdir> <percent> front left back face_front face_34 ...
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import pose
from mathutils import Vector
a = sys.argv[sys.argv.index('--')+1:]; out, pct, views = a[0], int(a[1]), a[2:]; sc = bpy.context.scene; rig = bpy.data.objects['AmbikaRig']
V = {'front': (0, 7.0, .84, 1.93), 'left': (90, 7.0, .84, 1.93), 'right': (-90, 7.0, .84, 1.93), 'back': (180, 7.0, .84, 1.93), 'face_front': (0, 4.0, 1.465, .565), 'face_34': (40, 4.0, 1.465, .565), 'face_side': (90, 4.0, 1.465, .565), 'hair': (150, 4.0, 1.42, .60)}   # angle, distance, height, frame height in m
piv = bpy.data.objects.new('piv', None); sc.collection.objects.link(piv)
def light(loc, e, col, size, tgt=(0, 0, 1.2)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.color = col; l.size = size; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.parent = piv
light((-1.5, -2.6, 2.7), 62, (1, .96, .90), 1.5); light((2.3, -2.0, 1.5), 22, (.92, .95, 1), 2.2); light((1.3, 1.9, 2.5), 60, (1, .93, .82), 1.0); light((-1.6, 1.7, 2.2), 40, (.9, .95, 1), 1.0)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.60, .60, .59, 1); bg.inputs[1].default_value = .85
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -.013)); m = bpy.data.materials.new('floor'); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (.62, .62, .61, 1); b.inputs['Roughness'].default_value = .9; bpy.context.object.data.materials.append(m)
cd = bpy.data.cameras.new('c'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
r = sc.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, pct; sc.eevee.taa_render_samples = 48; sc.eevee.use_raytracing = True; r.image_settings.file_format = 'PNG'
try: r.hair_type = 'STRIP'
except Exception: pass
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
pose.reset(rig)
for v in views:
    ang, dist, h, H = V[v]; q = math.radians(ang); cd.lens = 24*dist/H; cam.location = (dist*math.sin(q), -dist*math.cos(q), h); cam.rotation_euler = (math.pi/2, 0, q); piv.rotation_euler.z = q
    r.filepath = os.path.join(out, v+'.png'); bpy.ops.render.render(write_still=True)
