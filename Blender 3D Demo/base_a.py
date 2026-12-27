# Image to 3D base (TRELLIS): import, scale to 1.68 m, save ambika_a.blend, render views in colour and grey.
# blender -b --factory-startup -P base_a.py -- <outdir> <percent>
import bpy, os, sys, math
from mathutils import Vector
H = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[sys.argv.index('--')+1:]; out, pct = a[0], int(a[1])
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=os.path.join(H, 'assets', 'ambika_trellis.glb')); sc = bpy.context.scene
ms = [o for o in sc.objects if o.type == 'MESH']; bpy.context.view_layer.update()
pts = [o.matrix_world @ v.co for o in ms for v in o.data.vertices]; mn = Vector(min(p[i] for p in pts) for i in range(3)); mx = Vector(max(p[i] for p in pts) for i in range(3)); k = 1.68/(mx.z-mn.z)
print('P meshes', len(ms), 'verts', sum(len(o.data.vertices) for o in ms), 'faces', sum(len(o.data.polygons) for o in ms), 'size', [round(x, 3) for x in (mx-mn)*k], 'images', [(i.name, tuple(i.size)) for i in bpy.data.images])
from mathutils import Matrix
M = Matrix.Scale(k, 4) @ Matrix.Translation(-Vector(((mn.x+mx.x)/2, (mn.y+mx.y)/2, mn.z)))
for o in ms: mw = M @ o.matrix_world; o.parent = None; o.matrix_world = Matrix.Identity(4); o.data.transform(mw); o.name = 'AmbikaBase'; [setattr(p, 'use_smooth', True) for p in o.data.polygons]
for o in list(sc.objects):
    if o.type != 'MESH': bpy.data.objects.remove(o)
bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(H, 'ambika_a.blend'))
src = open(os.path.join(H, 'view.py')).read(); src = src[src.index('V = {'):].replace("pose.stand(bpy.data.objects['AmbikaRig'])", ''); views = ['front', 'side', 'back', 'face', 'faceq', 'faces']; base = out
def run(code, d):
    os.makedirs(d, exist_ok=True); g = dict(bpy=bpy, sys=sys, math=math, os=os, Vector=Vector, out=d, pct=pct, views=views, sc=sc); exec(code, g)
run(src, os.path.join(base, 'col'))
for o in ms:
    m = bpy.data.materials.new('clay'); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (.45, .44, .42, 1); b.inputs['Roughness'].default_value = .6; o.data.materials.clear(); o.data.materials.append(m)
i = src.index('for v in views:'); g = dict(bpy=bpy, math=math, os=os, V=eval(src[src.index('{'):src.index('}')+1]), views=views, sc=sc, cam=sc.camera, cd=sc.camera.data, piv=bpy.data.objects['piv'], r=sc.render, out=os.path.join(base, 'clay')); os.makedirs(g['out'], exist_ok=True); exec(src[i:], g)
