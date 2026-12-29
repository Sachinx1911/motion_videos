# shows the reconstruction in Blender from new places, beside the truth view
import bpy,sys,json,os,numpy as np,math; from mathutils import Vector,Matrix; S,npz,out=sys.argv[-3:]; X=np.load(S+'/'+npz); bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
F=np.diag([1,-1,-1,1.]); V=[];Q=[];C=[];b=0
for p,k,c in zip(X['pts'],X['mask'],X['img']):
    h,w=k.shape; I=np.arange(h*w).reshape(h,w); q=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1)[k[:-1,:-1]&k[1:,:-1]&k[1:,1:]&k[:-1,1:]]; Q.append(q+b); V.append(p.reshape(-1,3)); C.append(c.reshape(-1,3)); b+=h*w
V=np.vstack(V).astype('f4');Q=np.vstack(Q).astype('i4');C=np.vstack(C).clip(0,1); C=np.where(C<=.04045,C/12.92,((C+.055)/1.055)**2.4)
V=V*[1,-1,-1]; me=bpy.data.meshes.new('r'); me.vertices.add(len(V)); me.vertices.foreach_set('co',V.astype('f4').ravel()); me.loops.add(Q.size); me.loops.foreach_set('vertex_index',Q[:,::-1].ravel()); me.polygons.add(len(Q)); me.polygons.foreach_set('loop_start',np.arange(0,Q.size,4)); me.update(calc_edges=True); a=me.color_attributes.new('c','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[C,np.ones(len(C))].astype('f4').ravel())
o=bpy.data.objects.new('r',me); sc.collection.objects.link(o); m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree; n.nodes.clear(); t=n.nodes.new('ShaderNodeVertexColor'); t.layer_name='c'; e=n.nodes.new('ShaderNodeEmission'); u=n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(t.outputs[0],e.inputs[0]); n.links.new(e.outputs[0],u.inputs[0]); me.materials.append(m)
r=sc.render; r.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=8; r.resolution_x,r.resolution_y=640,480; sc.view_settings.view_transform='Standard'; r.threads_mode='FIXED'; r.threads=3; w=bpy.data.worlds.new('w'); w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.78,.82,1); sc.world=w
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); sc.collection.objects.link(co); sc.camera=co; c.lens=30; G=[Matrix((F@P@F).tolist()) for P in X['cam']]; D=float(np.median(X['depth'][X['mask']])); mid=G[len(G)//2]; tgt=mid@Vector((0,0,-D)); up=(mid.to_3x3()@Vector((0,1,0)))
def look(p,q): z=(p-q).normalized(); x=up.cross(z).normalized(); y=z.cross(x); co.matrix_world=Matrix(((x.x,y.x,z.x,p.x),(x.y,y.y,z.y,p.y),(x.z,y.z,z.z,p.z),(0,0,0,1)))
R=mid.to_3x3(); J=[('photo',None),('same way, higher',(0,.55,.1)),('side',(-.75,.15,-.35)),('drone',(0,1.15,-.45))]
for i,(nm,d) in enumerate(J):
    if d is None: co.matrix_world=mid
    else: look(mid.translation+R@(Vector(d)*D),tgt)
    r.filepath=f'{out}_{i}.jpg'; r.image_settings.file_format='JPEG'; bpy.ops.render.render(write_still=True)
print('VIEWDONE',len(Q),'faces')
