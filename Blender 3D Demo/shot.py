# One film still brought to life: camera push with shake, 3D sparks in depth, light flicker.
# blender -b --factory-startup -P shot.py -- <image> <outdir> <frames> <kind> <x0> <y0> <z0> <x1> <y1> <z1> [percent]
# x/y = centre of view as a part of the picture (-0.5..0.5), z = zoom (1 = full picture)
import bpy, sys, os, math, random
a = sys.argv[sys.argv.index('--')+1:]
img, out, n, kind = a[0], a[1], int(a[2]), a[3]; x0, y0, z0, x1, y1, z1 = map(float, a[4:10]); pct = int(a[10]) if len(a) > 10 else 100
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; random.seed(img)
col = {'fire': (1, .45, .08), 'dust': (1, .75, .45), 'cold': (.7, .8, 1)}[kind]
def emit(name, tex=None, strength=1, c=(1, 1, 1)):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*c, 1); e.inputs[1].default_value = strength
    nt.links.new(e.outputs[0], o.inputs[0])
    if tex: t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(tex); t.extension = 'EXTEND'; nt.links.new(t.outputs[0], e.inputs[0])
    return m, e
H = 16; W = 9
bpy.ops.mesh.primitive_plane_add(size=1, rotation=(math.pi/2, 0, 0)); p = bpy.context.object; p.scale = (W, H, 1); pm, pe = emit('p', img); p.data.materials.append(pm)
sm, se = emit('s', None, 3 if kind == 'fire' else 1.1, col)
bpy.ops.mesh.primitive_ico_sphere_add(radius=.03, subdivisions=2); src = bpy.context.object; src.data.materials.append(sm); src.location = (0, 50, 0)
sp = []
for i in range({'fire': 120, 'dust': 70, 'cold': 60}[kind]):
    o = bpy.data.objects.new('s', src.data); sc.collection.objects.link(o); y = -random.uniform(.5, 15); k = random.uniform(.35, 1.0)*(1 if y > -9 else .6); o.scale = (k,)*3
    sp.append((o, random.uniform(-5, 5), y, random.uniform(-9, 9), random.uniform(.5, 1.8), random.uniform(0, 6)))
D = 20; cd = bpy.data.cameras.new('c'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.lens = 24*D/H
cd.dof.use_dof = True; cd.dof.focus_distance = D; cd.dof.aperture_fstop = .35
cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
r = sc.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, pct; r.fps = 24
sc.view_settings.view_transform = 'Standard'; r.image_settings.file_format = 'PNG'; sc.eevee.taa_render_samples = 24; r.use_motion_blur = kind != 'cold'
os.makedirs(out, exist_ok=True)
for f in range(n):
    t = f/24; u = f/max(1, n-1); u = u*u*(3-2*u)*.5+u*.5
    z = z0+(z1-z0)*u; s = .012*(2.2 if kind == 'dust' else 1)
    hx = s*(math.sin(t*7.1)+.6*math.sin(t*13.7)); hz = s*(math.cos(t*6.3)+.6*math.sin(t*11.9))
    lim = .5-.5/z
    cx = max(-lim, min(lim, x0+(x1-x0)*u))*W+hx*(z > 1.02); cz = max(-lim, min(lim, y0+(y1-y0)*u))*H+hz*(z > 1.02)
    cam.location = (cx, -D/z, cz); cam.rotation_euler = (math.pi/2, 0, 0); cd.dof.focus_distance = D/z
    pe.inputs[1].default_value = 1+(.05*math.sin(t*9)+.03*math.sin(t*23) if kind == 'fire' else 0)
    for o, x, y, zz, v, ph in sp: o.location = (x+.35*math.sin(t*1.7+ph)+(t*1.5 if kind == 'dust' else 0), y, (zz+v*t+9) % 18-9)
    r.filepath = os.path.join(out, f'{f:04d}.png'); bpy.ops.render.render(write_still=True)
