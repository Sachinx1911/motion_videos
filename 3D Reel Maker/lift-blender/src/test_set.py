import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets import *
out = sys.argv[-1]; sc = new_scene(40, 1080, 1920, 60); K = cast(); L = Lift()
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#f3e3c8'); L.reset(w)
for p in K.values(): p.show(False)
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); link(co); sc.camera = co; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36; cam.dof.use_dof = True
def shoot(n, p, q, mm, f=.7):
    co.location = P(*p); co.rotation_euler = (P(*q)-P(*p)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = mm; cam.dof.focus_distance = (P(*q)-P(*p)).length; cam.dof.aperture_fstop = f; t = time.time(); sc.render.filepath = out+'/'+n; bpy.ops.render.render(write_still=True); print(n, round(time.time()-t, 1), 's')
K['ravi'].at(-.27, 1.0, pi); L.door(.8); shoot('1.png', (.55, 1.5, 3.6), (-.02, 1.2, .4), 32)
L.door(1); K['ravi'].at(-.08, -.66, pi); K['ravi'].pose(dict(R=(-2.05, .1, -1.95))); shoot('2.png', (.45, 1.6, .16), (-.02, 1.3, -1.6), 40, 1.4)
K['ravi'].show(False); L.wcput(-.14, -.78, pi, 0, K['asha']); K['asha'].pose(dict(sit=1, leg=((-1.5, 1.4, .1), (-1.5, 1.4, .1)), L=(-.4, -.2, -.9), R=(-.4, .2, -.9))); L.vis(L.bag, True); L.bag.location = P(.42, 0, 1.35); shoot('3.png', (.38, 1.68, -.03), (.1, 1.1, -1.6), 28, 1.4)
L.door(0); K['asha'].show(False); L.vis(L.wc, False); shoot('4.png', (.2, 1.5, 4.8), (.2, 1.6, 0), 30)
