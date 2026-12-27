# blender -b out5/shot5.blend -P render5.py -- first last
import bpy, sys, os
a = sys.argv[sys.argv.index('--')+1:]; sc = bpy.context.scene; r = sc.render; sc.frame_start, sc.frame_end = int(a[0]), int(a[1]); r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, 100; sc.eevee.taa_render_samples = 32
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out5', 'final'); os.makedirs(d, exist_ok=True); r.filepath = os.path.join(d, 'f_'); r.use_overwrite = False; r.use_placeholder = True; r.use_persistent_data = True
bpy.ops.render.render(animation=True)
