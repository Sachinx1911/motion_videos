import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from craft import *
out = sys.argv[-1]; t = time.time(); sc = new_scene(48, 1600, 1100); K = cast(); print('build', time.time()-t)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#cfd8d6'); w.node_tree.nodes['Background'].inputs[1].default_value = .35
box(None, 12, .1, 12, mat('#e6cfa8', .7), 0, -.05, 0); box(None, 12, 6, .1, mat('#2f8378', .7), 0, 3, -1.6)
area('#ffdcb0', 130, 1.6, (2, 3, 3), (0, 1, 0)); area('#bfe0ff', 40, 2, (-3, 2, 2), (0, 1, 0)); area('#ffffff', 60, 1, (0, 3, -1.2), (0, 1.2, 0))
K['ravi'].at(-.9, 0, .15); K['ravi'].pose(dict(R=(-1.35, .1, -1.75), fin=(0, 1), palm=(0, -pi/2), mouth='grin'))
K['mina'].at(-.3, 0, .05); K['mina'].pose(dict(head=(0, .1, .06)))
K['kaka'].at(.3, 0, -.05); K['kaka'].pose(dict(sad=1))
K['asha'].at(.9, 0, -.15); K['asha'].pose(dict(o=1, wide=1, brow=.015, L=(-.4, -.3, -1.5), R=(-.4, .3, -1.5)))
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); link(co); sc.camera = co
def shoot(n, p, q, mm):
    co.location = P(*p); co.rotation_euler = (P(*q)-P(*p)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = mm; t = time.time(); sc.render.filepath = out+'/'+n; bpy.ops.render.render(write_still=True); print(n, round(time.time()-t, 1), 's')
shoot('a.png', (0, 1.0, 4.6), (0, .85, 0), 60); shoot('b.png', (-.25, 1.45, 2.2), (-.45, 1.33, 0), 62); shoot('c.png', (.7, 1.45, 2.2), (.62, 1.33, 0), 62)
