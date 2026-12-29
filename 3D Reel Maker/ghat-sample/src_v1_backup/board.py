import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ghat import *; import time
A=sys.argv[sys.argv.index('--')+1:]; out,pct,spp=A[0],int(A[1]),int(A[2]); os.makedirs(out,exist_ok=True); t0=time.time(); sc=scene(spp,720,1280); sc.render.resolution_percentage=pct; sc.render.use_motion_blur=False
G=Ghat(sc); BD=Bed(); coll('TR'); T,B,w=truck(); I,St,Hg=interior(B); print('build',round(time.time()-t0,1),'s',sum(len(o.data.polygons) for o in bpy.data.objects if o.type=='MESH')//1000,'k faces')
c=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',c)); sc.camera=co; c.sensor_fit='VERTICAL'; c.sensor_height=36; c.clip_start=.03; c.clip_end=9000; c.dof.use_dof=True
kids=lambda o:[o]+list(o.children_recursive)
def show(o,v):
    for q in kids(o): q.hide_render=not v
def cam(p,q,mm,f=8,foc=None): p,q=Vector(p),Vector(q); co.location=p; co.rotation_euler=(q-p).to_track_quat('-Z','Y').to_euler(); c.lens=mm; c.dof.aperture_fstop=f; c.dof.focus_distance=foc or (q-p).length
R=lambda s,l,z:Vector([float(a) for a in F(s,l,z)]); loc=lambda x,y,z:T.matrix_world@Vector((x,y,z))
def base(s,bed=False,inside=False,wide=False):
    BD.c.hide_render=not bed; show(BD.right,wide); G.c.hide_render=False; show(I,inside); show(w['cab'],not inside); B.rotation_euler=(0,0,0); B.location=(0,0,0)
    if not bed: G.pose(T,s)
    bpy.context.view_layer.update()
def bed(y,sink,wide=False):
    base(0,True,wide=wide); T.location=(5000,y,max(y,0)*.10-sink); T.rotation_euler=(math.atan(.10)*(1 if y>-1 else .4),0,0); B.rotation_euler=(.012*-1,0,0); bpy.context.view_layer.update()
