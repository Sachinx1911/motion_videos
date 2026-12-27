import bpy, sys
S=bpy.context.scene; a,b=map(int,sys.argv[-2:]); S.frame_start,S.frame_end=a,b; S.render.use_persistent_data=True; S.render.filepath='//clip/f_'; bpy.ops.render.render(animation=True)
