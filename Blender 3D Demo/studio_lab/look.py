"""quick look: blender -b bird.blend -P look.py -- out.jpg"""
import bpy, sys, math
from mathutils import Vector
S=bpy.context.scene; [setattr(bpy.data.collections[n],'hide_render',True) for n in ('1_blockout','2_sculpt')]
S.render.engine='BLENDER_EEVEE'; S.eevee.taa_render_samples=16; S.eevee.use_raytracing=True; S.render.resolution_x=S.render.resolution_y=640; S.render.image_settings.file_format='JPEG'
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.42,.5,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6
def L(p,e,s): d=bpy.data.lights.new('l','AREA'); d.energy=e; d.size=s; o=bpy.data.objects.new('l',d); S.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector((0,0,.7))-Vector(p)).to_track_quat('-Z','Y').to_euler()
L((-2,-2.5,3),150,1.5); L((2.5,1.5,2.5),120,1)
cd=bpy.data.cameras.new('c'); cd.lens=60; c=bpy.data.objects.new('c',cd); S.collection.objects.link(c); S.camera=c
for i,a in enumerate((20,90,200)):
    a=math.radians(a); c.location=(math.sin(a)*3.6,-math.cos(a)*3.6,1.05); c.rotation_euler=(Vector((0,.05,.62))-c.location).to_track_quat('-Z','Y').to_euler(); S.render.filepath=f'/tmp/lk_{i}.jpg'; bpy.ops.render.render(write_still=True)
