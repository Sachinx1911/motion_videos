"""One picture per production stage, same bird, same camera. blender -b shot.blend -P panels.py -- 1 2 3 ..."""
import bpy, sys, math, os, time
from mathutils import Vector
H=os.path.dirname(os.path.abspath(__file__)); os.makedirs(H+'/panels',exist_ok=True); S=bpy.context.scene; O=bpy.data.objects; CO=bpy.data.collections; W=[int(a) for a in sys.argv[sys.argv.index('--')+1:]]
r=S.render; r.resolution_x,r.resolution_y=600,720; S.eevee.taa_render_samples=24
low=O['bird_low']; hi=O['bird_high']; rig=O['rig']; parts=list(CO['parts'].objects); cloth=list(CO['cloth'].objects)
nm=lambda n,c,ro=.7,e=0:(lambda m:(setattr(m,'use_nodes',True),m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].__setattr__('default_value',(*c,1)),m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].__setattr__('default_value',ro),m.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].__setattr__('default_value',(*c,1)),m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].__setattr__('default_value',e),m)[-1])(bpy.data.materials.new(n))
clay=nm('clay',(.55,.40,.32)); dark=nm('dark',(.02,.02,.025)); blue=nm('b',(.05,.35,.95),.5,.6)
sky=S.world; gw=bpy.data.worlds.new('grey'); gw.use_nodes=True; gw.node_tree.nodes['Background'].inputs[0].default_value=(.20,.22,.25,1); gw.node_tree.nodes['Background'].inputs[1].default_value=1
cd=bpy.data.cameras.new('pc'); cd.lens=104; pc=O.new('pc',cd); S.collection.objects.link(pc); pc.location=(1.9,-4.0,1.15); pc.rotation_euler=(Vector((0,.06,.63))-pc.location).to_track_quat('-Z','Y').to_euler(); final=S.camera; grade=S.compositing_node_group
def vis(lo=1,hg=0,bl=0,pa=1,cl=0,se=0,li=1):
    low.hide_render=not lo; CO['2_sculpt'].hide_render=not hg; CO['1_blockout'].hide_render=not bl; CO['parts'].hide_render=not pa; CO['cloth'].hide_render=not cl; CO['set'].hide_render=not se; CO['lights'].hide_render=not li
def setm(o,m): o.data.materials.clear(); o.data.materials.append(m)
skin=bpy.data.materials['bird_skin']; keep={o.name:[m for m in o.data.materials] for o in parts}
def studio(): S.world=gw; S.camera=pc; S.compositing_node_group=None; S.frame_set(1); S.view_settings.exposure=0; [setattr(l.data,'energy',e) for l,e in zip([O['key'],O['fill'],O['rim']],(130,45,130))]
def shot(n): r.filepath=f'{H}/panels/p{n:02d}.jpg'; t=time.time(); bpy.ops.render.render(write_still=True); print(f'@@ panel {n} {time.time()-t:.1f}s',flush=True)
def restore(): setm(low,skin); [(o.data.materials.clear(),[o.data.materials.append(m) for m in keep[o.name]]) for o in parts]
EN={n:O[n].data.energy for n in ('key','fill','rim')}
for n in [w for w in W if w<20]:
    studio(); restore(); vis()
    if n==1: vis(lo=0,bl=1,pa=0); [setm(o,clay) for o in CO['1_blockout'].objects]
    if n==2: vis(lo=0,hg=1,pa=0); setm(hi,clay)
    if n==3:
        vis(pa=0); setm(low,clay); w=low.copy(); w.data=low.data.copy(); S.collection.objects.link(w); [w.modifiers.remove(m) for m in list(w.modifiers) if m.type!='ARMATURE']; setm(w,dark); q=w.modifiers.new('w','WIREFRAME'); q.thickness=.0055; q.use_replace=True; q.offset=1
    if n==4:
        m=bpy.data.materials.new('chk'); m.use_nodes=True; t=m.node_tree; i=bpy.data.images.new('grid',1024,1024); i.generated_type='COLOR_GRID'; x=t.nodes.new('ShaderNodeTexImage'); x.image=i; t.links.new(x.outputs[0],t.nodes['Principled BSDF'].inputs['Base Color']); setm(low,m); vis(pa=0)
    if n==5:
        m=bpy.data.materials.new('flat'); m.use_nodes=True; t=m.node_tree; x=t.nodes.new('ShaderNodeTexImage'); x.image=bpy.data.images['bird_color']; e=t.nodes.new('ShaderNodeEmission'); t.links.new(x.outputs[0],e.inputs[0]); t.links.new(e.outputs[0],t.nodes['Material Output'].inputs[0]); setm(low,m); vis(pa=0)
    if n==7:
        gl=nm('ghost',(.6,.65,.7)); gl.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.22; setm(low,gl); vis(pa=0)
        for b in rig.pose.bones:
            a,z=rig.matrix_world@b.head,rig.matrix_world@b.tail; L=(z-a).length
            if b.name=='root': continue
            bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=.1*L+.012,radius2=.006,depth=L*.86,location=a.lerp(z,.57)); c=bpy.context.object; c.rotation_mode='QUATERNION'; c.rotation_quaternion=(z-a).to_track_quat('Z','Y'); c.data.materials.append(blue); bpy.ops.mesh.primitive_uv_sphere_add(radius=.028,location=a); bpy.context.object.data.materials.append(blue)
    if n==8: pc.location=(1.9,-4.9,1.3); pc.rotation_euler=(Vector((0,.06,.80))-pc.location).to_track_quat('-Z','Y').to_euler(); S.frame_set(54)
    if n==9: vis(cl=1); S.frame_set(80)
    if n>=10:
        vis(cl=1,se=1); S.world=sky; S.camera=final; r.resolution_x,r.resolution_y=600,720; final.data.lens=62*1.45; S.frame_set(5); S.view_settings.exposure=-.12; [setattr(O[k].data,'energy',v) for k,v in EN.items()]
        final.data.shift_y=.02
        if n==10: [setattr(O[k].data,'energy',v) for k,v in dict(key=0,fill=0,rim=0).items()]; sky.node_tree.nodes['Background'].inputs[1].default_value=.75
        if n==12: S.compositing_node_group=grade
    shot(n); [bpy.data.objects.remove(o) for o in list(O) if o.name.startswith(('Cone','Sphere','bird_low.'))]
if 99 in W:                                                    # engine timing, same frame, final size
    r.resolution_x,r.resolution_y=1080,1920; r.use_persistent_data=True; final.data.lens=62
    for e in ('BLENDER_EEVEE','CYCLES'):
        r.engine=e; S.compositing_node_group=grade
        if e=='CYCLES': p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='METAL'; p.refresh_devices(); [setattr(d,'use',d.type=='METAL') for d in p.devices]; S.cycles.device='GPU'; S.cycles.samples=64; S.cycles.use_denoising=True
        else: S.eevee.taa_render_samples=32
        for k in (40,41): S.frame_set(k); r.filepath=f'{H}/panels/eng_{e[:3]}.jpg'; t=time.time(); bpy.ops.render.render(write_still=True); print(f'@@ {e} frame {k}: {time.time()-t:.1f}s',flush=True)
