# Same as view.py, but in grey clay, to judge the shape only.  blender -b X.blend -P clay.py -- <outdir> <percent> view1 ...
import bpy, sys, math, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import pose
from mathutils import Vector
a = sys.argv[sys.argv.index('--')+1:]; out, pct, views = a[0], int(a[1]), a[2:]; sc = bpy.context.scene
V = {'front': (0, 1.0, 4.5, .86), 'q': (35, 1.0, 4.5, .86), 'side': (90, 1.0, 4.5, .86), 'back': (180, 1.0, 4.5, .86), 'face': (0, 1.0, 1.05, 1.53), 'faceq': (32, 1.0, 1.05, 1.53), 'faces': (90, 1, 1.0, 1.55), 'bust': (18, 1, 1.7, 1.35)}
def light(loc, e, col, size, tgt=(0, 0, 1.2)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.color = col; l.size = size; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
piv = bpy.data.objects.new('piv', None); sc.collection.objects.link(piv)
for o in (light((-1.6, -2.4, 2.6), 75, (1, .93, .85), 1.4), light((2.2, -1.8, 1.6), 24, (.8, .88, 1), 2), light((1.4, 2.0, 2.6), 70, (1, .85, .65), 1), light((-1.8, 1.6, 2.0), 35, (.75, .85, 1), 1)): o.parent = piv
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.32, .30, .29, 1); bg.inputs[1].default_value = .55
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -.015)); m = bpy.data.materials.new('floor'); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (.24, .22, .21, 1); b.inputs['Roughness'].default_value = .8; bpy.context.object.data.materials.append(m)
cd = bpy.data.cameras.new('c'); cd.sensor_fit = 'VERTICAL'; cd.lens = 50; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
r = sc.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, pct; sc.eevee.taa_render_samples = 32; sc.eevee.use_raytracing = True; r.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
GREY = {'hair': .10, 'brow': .06, 'lash': .06, 'silk': .30, 'petal': .38, 'trouser': .30, 'leather': .20, 'red': .15, 'gold': .4}
for m in bpy.data.materials:
    if m.name in ('eye', 'floor'): continue
    m.use_nodes = True; b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if not b: continue
    for l in list(b.inputs['Base Color'].links): m.node_tree.links.remove(l)
    g = GREY.get(m.name, .50); b.inputs['Base Color'].default_value = (g, g*.97, g*.94, 1); b.inputs['Metallic'].default_value = 0; b.inputs['Roughness'].default_value = .55; b.inputs['Sheen Weight'].default_value = 0
pose.stand(bpy.data.objects['AmbikaRig'])
for v in views:
    ang, _, dist, h = V[v]; q = math.radians(ang); cam.location = (dist*math.sin(q), -dist*math.cos(q), h+.02); cam.rotation_euler = (math.pi/2, 0, q); piv.rotation_euler.z = q
    if dist < 2: cd.lens = 50
    r.filepath = os.path.join(out, v+'.png'); bpy.ops.render.render(write_still=True)
