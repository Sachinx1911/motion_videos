"""Test: the goat's joints. FILM=1 blender -b -P t_goatrig.py -> out/gr_*.jpg"""
import sys, os; os.environ['FILM'] = '1'; sys.path.insert(0, '.')
from sets import *; from animal import goat, idle; from real import ANIM
sc = scene(24, 26); sky(rot=120); t0 = time.time()
Q = [dict(blink=b) for b in (0, .35, .7, 1)]
goat(turn=0, nod=2, mouth=.4, act=lambda t: Q[int(t)]); grid(-3, 3, -2, 3, 4, 4, lambda x, y: 0, photo('brown_mud_02', 1.6), 'fl'); print('BUILD', round(time.time()-t0, 1)); wait_gpu(); sc.render.use_persistent_data = True; sc.render.image_settings.file_format = 'JPEG'
for v, (a, b, l) in enumerate((((.02, -1.75, .95), (0, -.45, .88), 200), ((-.75, -1.75, .95), (0, -.45, .87), 200))):
    cam(a, b, l, 16)
    for i in range(4): [f(i) for f, s in ANIM]; sc.render.filepath = os.path.abspath(f'out/bl_{v}{i}.jpg'); t = time.time(); bpy.ops.render.render(write_still=True); print('SHOT', round(time.time()-t, 1), flush=True)
