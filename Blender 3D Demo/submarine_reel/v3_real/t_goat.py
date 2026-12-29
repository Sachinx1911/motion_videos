import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets import *; from animal import goat
scene(40, 45); sky(rot=120); t = time.time(); goat(turn=18, nod=2, legs=(-8, 10, 6, -8)); print('BUILD', round(time.time()-t, 1))
grid(-3, 3, -2, 3, 4, 4, lambda x, y: 0, photo('brown_mud_02', 1.6), 'fl')
cam((-2.3, -2.4, .8), (0, -.05, .55), 75, 8); render(os.path.abspath('out/g_full.png')); cam((-.55, -1.75, .95), (0, -.45, .82), 95, 8); render(os.path.abspath('out/g_face.png'))
