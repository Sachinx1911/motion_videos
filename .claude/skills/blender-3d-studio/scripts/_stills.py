"""Used by make.py look: blender -b x.blend -P _stills.py -- dir percent t1 t2 ..."""
import bpy, sys, os
d, pc, *ts = sys.argv[sys.argv.index('--')+1:]; sc = bpy.context.scene; r = sc.render; os.makedirs(d, exist_ok=True); r.resolution_percentage = int(pc); r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 92; sc.eevee.taa_render_samples = 24 if pc == '100' else 14; r.use_persistent_data = True
for i, t in enumerate(ts): sc.frame_set(min(sc.frame_end, int(round(float(t)*r.fps))+1)); r.filepath = os.path.join(d, f's_{i:02d}.jpg'); bpy.ops.render.render(write_still=True)
