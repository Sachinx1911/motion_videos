"""Used by make.py: blender -b x.blend -P _render.py -- first last frames_dir percent samples"""
import bpy, sys, os
a, b, d, pc, sm = sys.argv[sys.argv.index('--')+1:]; sc = bpy.context.scene; r = sc.render
if int(a): sc.frame_start = int(a)
if int(b): sc.frame_end = int(b)
r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, int(pc); sc.eevee.taa_render_samples = int(sm); os.makedirs(d, exist_ok=True); r.filepath = os.path.join(d, 'f_'); r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 95
r.use_overwrite = False; r.use_placeholder = True; r.use_persistent_data = True; bpy.ops.render.render(animation=True)
