# Ambika test clip: breathes, blinks, looks round, turns once, eyes light up.
# blender -b ambika.blend -P turntable.py -- <outdir> <percent> <first> <last>
import bpy, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import pose
from mathutils import Vector
a = sys.argv[sys.argv.index('--')+1:]; out, pct, f0, f1 = a[0], int(a[1]), int(a[2]), int(a[3]); sc = bpy.context.scene; rig = bpy.data.objects['AmbikaRig']
def light(loc, e, col, size, tgt=(0, 0, 1.2)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.color = col; l.size = size; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return l
key = light((-1.6, -2.4, 2.6), 85, (1, .92, .82), 1.2); light((2.2, -1.8, 1.6), 24, (.6, .75, 1), 2); light((1.4, 2.0, 2.6), 110, (1, .72, .42), 1); light((-1.8, 1.6, 2.0), 60, (.45, .62, 1), 1)
light((0, 2.5, .4), 80, (.45, .55, 1), 2, (0, 7, 2.2)); gl = light((0, -1.0, 1.1), 0, (1, .6, .15), .6, (0, 0, 1.5))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.055, .075, .14, 1); bg.inputs[1].default_value = .7
def plain(col, rough):
    m = bpy.data.materials.new('p'); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; return m
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -.015)); bpy.context.object.data.materials.append(plain((.05, .06, .10), .35))
bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 7, 0), rotation=(math.pi/2, 0, 0)); bpy.context.object.data.materials.append(plain((.09, .12, .22), .9))
cd = bpy.data.cameras.new('c'); cd.sensor_fit = 'VERTICAL'; cd.lens = 50; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
r = sc.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, pct; r.fps = 24; sc.eevee.taa_render_samples = 24; sc.eevee.use_raytracing = True; r.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
def sm(x, a_, b_): t = max(0, min(1, (x-a_)/(b_-a_))); return t*t*(3-2*t)
for f in range(f0, f1+1):
    t = f/24; br = math.sin(t*2.4); spin = 360*sm(t, 1.0, 3.9); push = sm(t, 3.9, 5.2); g = sm(t, 4.6, 5.3)
    rig.rotation_euler = (0, 0, 0); pose.stand(rig, breath=br*1.2)
    look = 13*sm(t, .1, .45)-13*sm(t, .8, 1.15)
    pose.turn(rig, 'neck02', 'Z', look*.5); pose.turn(rig, 'head', 'Z', look*.7); pose.turn(rig, 'head', 'X', 5*sm(t, 3.9, 4.4)-6*sm(t, 4.6, 5.0))
    for s, k in (('L', 1), ('R', -1)): pose.turn(rig, 'upperarm01.'+s, 'X', math.sin(t*2.2+k)*2+(-9 if 1 < t < 3.9 else 0)*math.sin(math.pi*sm(t, 1, 3.9)))
    rig.rotation_euler.z = math.radians(spin)
    bl = max([max(0, 1-abs(t-c)/.10) for c in (.62, 1.9, 4.0, 4.45)]); pose.face('blink', bl); pose.face('smile', .3+.35*sm(t, .2, .7)*(1-sm(t, 4.2, 4.6))-.25*g); pose.face('angry', .35*g); pose.face('wide', .15*g)
    pose.glow(g); gl.energy = 3.5*g; key.energy = 85*(1-.45*g)
    dist = 4.3-2.8*push; h = .90+.60*push; cam.location = (math.sin(t*.5)*.04, -dist, h); cam.rotation_euler = (math.pi/2, 0, 0)
    r.filepath = os.path.join(out, f'{f:04d}.png'); bpy.ops.render.render(write_still=True)
