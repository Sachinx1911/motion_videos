"""quick look at the hands on the wheel (cab only, no ghat). test_hands.py out pct spp [view ...]"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from truck import *; import time
A=sys.argv[sys.argv.index('--')+1:]; out=A[0]; os.makedirs(out,exist_ok=True); sc=scene(int(A[2]),720,1280); sc.render.resolution_percentage=int(A[1]); sc.render.use_motion_blur=False; coll('A'); I,S,H=interior(None)
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; b=W.node_tree.nodes['Background'].inputs; b[0].default_value=lin('#a9c4d8'); b[1].default_value=.8
l=bpy.data.lights.new('s','SUN'); l.energy=4.2; l.angle=.01; l.color=lin('#ffd9a8')[:3]; so=link(bpy.data.objects.new('s',l)); so.rotation_euler=(-SUN).to_track_quat('-Z','Y').to_euler()
c=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',c)); sc.camera=co; c.sensor_fit='VERTICAL'; c.sensor_height=36; c.clip_start=.02
V={'shot':((.50,4.20,2.20),(.40,6.0,1.72),20.5),'left':((.50,4.20,2.20),(.35,4.90,1.84),75),'right':((.50,4.20,2.20),(.69,4.90,1.84),75),'side':((.05,4.55,2.05),(.35,4.90,1.84),60)}
for n in A[3:] or V:
    p,q,mm=V[n]; co.location=p; co.rotation_euler=(Vector(q)-Vector(p)).to_track_quat('-Z','Y').to_euler(); c.lens=mm; sc.render.filepath=f'{out}/{n}.png'; t=time.time(); bpy.ops.render.render(write_still=True); print(n,round(time.time()-t,1),'s',flush=True)
