# the reconstruction seen from the same new cameras
import bpy,sys,json,os,numpy as np; from mathutils import Matrix; H=os.path.expanduser('~/mapanything-test'); X=np.load(H+'/truck/'+sys.argv[-1]); T=json.load(open(H+'/truck/truth.json')); n=len(X['cam'])
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
F=np.diag([1,-1,-1,1.]); G=np.array(T['cam'])[:n]@F; P=X['cam']; a,b=G[:,:3,3],P[:,:3,3]; ma,mb=a.mean(0),b.mean(0); U,D,V_=np.linalg.svd((a-ma).T@(b-mb)); s=np.eye(3); s[2,2]=np.sign(np.linalg.det(U@V_)); R=U@s@V_; k=(D*np.diag(s)).sum()/((b-mb)**2).sum()
V=[];Q=[];C=[];o=0
for p,m,c,d in zip(X['pts'],X['mask'],X['img'],X['depth']):
    h,w=m.shape; I=np.arange(h*w).reshape(h,w); e=np.zeros((h,w),bool); dx=np.abs(np.diff(d,axis=1))/d[:,1:]>.04; dy=np.abs(np.diff(d,axis=0))/d[1:]>.04; e[:,1:]|=dx; e[:,:-1]|=dx; e[1:]|=dy; e[:-1]|=dy; m=m&~e
    q=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1)[m[:-1,:-1]&m[1:,:-1]&m[1:,1:]&m[:-1,1:]]; Q.append(q+o); V.append(p.reshape(-1,3)); C.append(c.reshape(-1,3)); o+=h*w
V=(k*(R@(np.vstack(V)-mb).T).T+ma).astype('f4');Q=np.vstack(Q).astype('i4');C=np.vstack(C).clip(0,1); C=np.where(C<=.04045,C/12.92,((C+.055)/1.055)**2.4)
me=bpy.data.meshes.new('r'); me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); me.loops.add(Q.size); me.loops.foreach_set('vertex_index',Q[:,::-1].ravel()); me.polygons.add(len(Q)); me.polygons.foreach_set('loop_start',np.arange(0,Q.size,4)); me.update(calc_edges=True); t=me.color_attributes.new('c','FLOAT_COLOR','POINT'); t.data.foreach_set('color',np.c_[C,np.ones(len(C))].astype('f4').ravel()); ob=bpy.data.objects.new('r',me); sc.collection.objects.link(ob)
m=bpy.data.materials.new('m'); m.use_nodes=True; N=m.node_tree; N.nodes.clear(); t=N.nodes.new('ShaderNodeVertexColor'); t.layer_name='c'; e=N.nodes.new('ShaderNodeEmission'); u=N.nodes.new('ShaderNodeOutputMaterial'); N.links.new(t.outputs[0],e.inputs[0]); N.links.new(e.outputs[0],u.inputs[0]); me.materials.append(m)
r=sc.render; r.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=12; r.resolution_x,r.resolution_y=720,1280; sc.view_settings.view_transform='Standard'; r.threads_mode='FIXED'; r.threads=3; w=bpy.data.worlds.new('w'); w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.8,.8,1); sc.world=w
c=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',c); sc.collection.objects.link(co); sc.camera=co; c.sensor_fit='VERTICAL'; c.sensor_height=36; r.image_settings.file_format='JPEG'
for i,(M,mm) in enumerate(json.load(open(H+'/f/cams.json'))): co.matrix_world=Matrix(M); c.lens=mm; r.filepath=H+f'/f/rec_{i}.jpg'; bpy.ops.render.render(write_still=True)
print('F2DONE')
