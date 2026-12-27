"""Used by make.py: blender -b x.blend -P _stills.py -- dir t1 t2 ..."""
import bpy, sys, os
d, *ts = sys.argv[sys.argv.index('--')+1:]; sc = bpy.context.scene; r = sc.render; os.makedirs(d, exist_ok=True); r.resolution_percentage = 50; r.image_settings.file_format = 'JPEG'; sc.eevee.taa_render_samples = 16
for i, t in enumerate(ts): sc.frame_set(int(round(float(t)*r.fps))+1); r.filepath = os.path.join(d, f's_{i:02d}.jpg'); bpy.ops.render.render(write_still=True)
