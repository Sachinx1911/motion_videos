"""What can this Blender do from a script without a window? blender -b --factory-startup -P probe.py"""
import bpy, sys
ONLY = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []; S = bpy.context.scene; r = {}
def t(name, fn):
    if ONLY and name not in ONLY: return
    print('@@ start', name, flush=True)
    try: v = fn(); r[name] = 'ok '+str(v if v is not None else '')
    except Exception as e: r[name] = 'FAIL '+str(e).strip().replace('\n', ' ')[:170]
    print('@@', name, r[name], flush=True)
def ob(): bpy.ops.object.select_all(action='DESELECT'); bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16); return bpy.context.object
t('engines', lambda: [i.identifier for i in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items_static_ui] if hasattr(bpy.types.RenderSettings.bl_rna.properties['engine'], 'enum_items_static_ui') else [e for e in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT', 'CYCLES', 'BLENDER_WORKBENCH') if not setattr(S.render, 'engine', e)])
def cyc():
    S.render.engine = 'CYCLES'; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.refresh_devices(); return [(d.name, d.type) for d in p.devices]
t('cycles_metal', cyc)
t('edit_mode', lambda: (ob(), bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.object.mode_set(mode='OBJECT'))[2])
def uv(): o = ob(); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(); a = bpy.ops.uv.unwrap(method='MINIMUM_STRETCH'); bpy.ops.object.mode_set(mode='OBJECT'); return a
t('uv_unwrap', uv)
def multires(): o = ob(); m = o.modifiers.new('m', 'MULTIRES'); [bpy.ops.object.multires_subdivide(modifier='m', mode='CATMULL_CLARK') for _ in range(3)]; return m.total_levels
t('multires', multires)
t('voxel_remesh', lambda: (ob(), setattr(bpy.context.object.data, 'remesh_voxel_size', .08), bpy.ops.object.voxel_remesh())[2])
t('quadriflow', lambda: (ob(), bpy.ops.object.quadriflow_remesh(target_faces=800))[1])
def sculpt(): o = ob(); bpy.ops.object.mode_set(mode='SCULPT'); a = bpy.ops.sculpt.mesh_filter(type='INFLATE', strength=.3); bpy.ops.object.mode_set(mode='OBJECT'); return a
t('sculpt_filter', sculpt)
def stroke():
    ob(); bpy.ops.object.mode_set(mode='SCULPT')
    try: return bpy.ops.sculpt.brush_stroke(stroke=[dict(name='', location=(0, 0, 1), mouse=(0, 0), mouse_event=(0, 0), pressure=1, size=50, pen_flip=False, x_tilt=0, y_tilt=0, time=0, is_start=True)])
    finally: bpy.ops.object.mode_set(mode='OBJECT')
t('sculpt_brush', stroke)
def rig():
    o = ob(); bpy.ops.object.armature_add(); a = bpy.context.object; o.select_set(True); bpy.context.view_layer.objects.active = a; bpy.ops.object.parent_set(type='ARMATURE_AUTO'); return len(o.vertex_groups)
t('auto_weights', rig)
import addon_utils
t('rigify', lambda: (addon_utils.enable('rigify') is not None, bpy.ops.object.armature_basic_human_metarig_add(), bpy.ops.pose.rigify_generate())[2])
t('mpfb', lambda: [m.__name__ for m in addon_utils.modules() if 'mpfb' in m.__name__])
def comp():
    g = bpy.data.node_groups.new('c', 'CompositorNodeTree'); S.compositing_node_group = g; ok = []
    for n in ('Glare', 'LensDist', 'ColorBalance', 'EllipseMask', 'Blur', 'DefocusX', 'Denoise', 'Vignette', 'Kuwahara', 'RLayers', 'HueCorrect', 'CurveRGB', 'Tonemap', 'Exposure', 'BrightContrast'):
        try: g.nodes.new('CompositorNode'+n); ok.append(n)
        except Exception: pass
    return ok
t('compositor', comp)
def gn():
    g = bpy.data.node_groups.new('g', 'GeometryNodeTree'); ok = []
    for n in dir(bpy.types):
        if n.startswith('GeometryNode') and any(k in n for k in ('SDF', 'Physics', 'Cloth', 'Hair', 'Simulation', 'Bevel', 'DistributePoints', 'VolumeToMesh', 'MeshToVolume', 'XPBD', 'SampleSound', 'BoneInfo')):
            try: g.nodes.new(n); ok.append(n[12:])
            except Exception: pass
    return ok
t('geonodes', gn)
def bake():
    o = ob(); m = bpy.data.materials.new('m'); m.use_nodes = True; o.data.materials.append(m); im = bpy.data.images.new('i', 128, 128); n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; m.node_tree.nodes.active = n; S.render.engine = 'CYCLES'; S.cycles.samples = 4; bpy.ops.object.bake(type='AO'); return max(im.pixels[:400])
t('texture_bake', bake)
t('essentials', lambda: __import__('os').listdir(bpy.utils.system_resource('DATAFILES')+'/assets'))
t('eevee_props', lambda: [p for p in S.eevee.bl_rna.properties.keys() if 'ray' in p or 'gi' in p or 'shadow' in p][:30])
t('usd_alembic', lambda: (hasattr(bpy.ops.wm, 'usd_export'), hasattr(bpy.ops.wm, 'alembic_export')))
t('gpencil', lambda: [n for n in dir(bpy.types) if 'LineArt' in n][:3])
