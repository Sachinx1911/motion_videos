import bpy, sys
S=bpy.context.scene; S.render.resolution_percentage=60; S.eevee.taa_render_samples=16
for f in sys.argv[sys.argv.index('--')+1:]: S.frame_set(int(f)); S.render.filepath=f'/tmp/st_{int(f):03d}.jpg'; bpy.ops.render.render(write_still=True)
