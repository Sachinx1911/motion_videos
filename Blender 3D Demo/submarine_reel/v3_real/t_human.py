import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets import *; import human as HU
scene(48, 45); sky(rot=120); t = time.time()
h = HU.human(face=dict(smile=.55)); print('BUILD', round(time.time()-t, 1), 'H', round(h.height, 2), [(p.name, len(p.data.polygons)) for p in h.parts if p.type == 'MESH'], [b.name for b in h.rig.data.bones][:60])
HU.aim(h, 'LeftArm', (.35, -.05, -1)); HU.aim(h, 'LeftForeArm', (.12, -.35, -1)); HU.reach(h, 'Right', (-.16, -.34, 1.42), (-1, .1, -.8)); HU.fingers(h, 'Left', 22); HU.fingers(h, 'Right', 35, Index=4); HU.turn(h, 'Head', 0, 10, 0); t = time.time(); HU.settle(h); print('CLOTH', round(time.time()-t, 1))
H = h.height; grid(-3, 3, -2, 3, 4, 4, lambda x, y: 0, photo('brown_mud_02', 1.6), 'fl')
cam((.25, -1.35, H*.95), (0, 0, H*.92), 75, 5.6); render(os.path.abspath('out/h_face.png'))
