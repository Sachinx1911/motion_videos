import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from truck import *; import time
out=sys.argv[-1]; sc=scene(40,1000,700); coll('A'); T,B,w=truck(); box(None,(60,60,.1),(0,0,-.05),M('#3b3d41',.85,world=True).bump(60,.004,.5).done(),0)
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=lin('#a9c4d8'); W.node_tree.nodes['Background'].inputs[1].default_value=.8
l=bpy.data.lights.new('s','SUN'); l.energy=4.2; l.angle=.01; l.color=lin('#ffd9a8')[:3]; so=link(bpy.data.objects.new('s',l)); so.rotation_euler=(-SUN).to_track_quat('-Z','Y').to_euler()
c=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',c)); sc.camera=co
def shot(n,p,q,mm,pr=False): co.location=p; co.rotation_euler=(Vector(q)-Vector(p)).to_track_quat('-Z','Y').to_euler(); c.lens=mm; sc.render.filepath=out+'/'+n; t=time.time(); bpy.ops.render.render(write_still=True); print(n,round(time.time()-t,1))
shot('1.png',(5.5,-9,2.3),(0,1.2,1.6),38); shot('2.png',(-6,13,2.2),(0,2.5,1.6),40)
for o in w['cab'].children_recursive: o.hide_render=True
I,S,H=interior(B); sc.render.resolution_x,sc.render.resolution_y=540,960; c.sensor_fit='VERTICAL'; c.clip_start=.02; shot('3.png',(.50,4.22,2.12),(.42,6.2,1.88),20)
