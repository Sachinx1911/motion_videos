import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from real import *; import bmesh
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{LIB}/models/jacaranda_tree/jacaranda_tree.gltf')
for o in [o for o in bpy.data.objects if o.type == 'MESH']:
    n = len(o.data.polygons); bpy.context.view_layer.objects.active = o; isl = o.modifiers.new('d', 'DECIMATE')
    if 'lea' in (o.name+o.data.materials[0].name).lower():
        o.modifiers.clear(); b = bmesh.new(); b.from_mesh(o.data); b.verts.ensure_lookup_table(); seen = set(); kill = []; q = random.Random(1); k = 0
        for v in b.verts:
            if v.index in seen: continue
            st = [v]; c = []; seen.add(v.index)
            while st:
                a = st.pop(); c.append(a)
                for e in a.link_edges:
                    w = e.other_vert(a)
                    if w.index not in seen: seen.add(w.index); st.append(w)
            k += 1
            if q.random() < .62: kill += c
            else:
                m = sum((x.co for x in c), V())/len(c)
                for x in c: x.co = m+(x.co-m)*1.45
        bmesh.ops.delete(b, geom=kill, context='VERTS'); b.to_mesh(o.data); b.free(); print('islands', k)
    else: isl.ratio = .25; bpy.ops.object.modifier_apply(modifier='d')
    print(o.name, n, '->', len(o.data.polygons), [m.name for m in o.data.materials])
d = f'{LIB}/models/jacaranda_light'; os.makedirs(d, exist_ok=True); bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=f'{d}/jacaranda_light.gltf', export_format='GLTF_SEPARATE', use_selection=True); print('DONE')
