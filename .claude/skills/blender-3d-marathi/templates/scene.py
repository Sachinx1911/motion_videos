"""Starter scene: two villagers in cloth-physics clothes in the evening village. Copy to <project>/scene.py, then
make.py build scene.py ; make.py stills out/scene.blend .3 1.3 2.6 ; make.py render out/scene.blend --preview"""
import bpy, sys, os, math
from mathutils import Vector
sys.path.insert(0, os.environ['M3D'])                                        # set by make.py
import engine as kit
HERE = os.path.dirname(os.path.abspath(__file__)); END = 3.0                 # seconds
kit.setup(end_t=END, out_dir=os.path.join(HERE, 'out'), mode='build')
from engine import *   # noqa
import diya as D, fx, village, outfit as O
from fx import to, mood, hop
from diya import col
load_library()
# ---- people (name, skin, blouse/shirt, pattern colour; height in metres; clips used)
D.add(dict(name='Chimni', base=col('f7a55c'), cloth=col('1c8f86'), paint=col('f6e7c8'), eye=1.22), .84, ['Idle_Loop'])
D.add(dict(name='Ajoba', base=col('e0a872'), cloth=col('f3ead8'), paint=col('b3261e'), fat=1.08, brow=(.8, .78, .74), mustache=1), 1.20, ['Idle_Loop'])
O.dress_chimni('Chimni'); O.dress_ajoba('Ajoba')
# ---- place
N, TL, r = village.build(); fx.fog(.0085, 4.5); fx.well((-3.0, 2.9, 0)); fx.vrindavan((2.7, 2.7, 0)); fx.bunting((-3.6, 2.2, 2.75), (3.9, 2.6, 2.85))
D.LEAN = lambda t: .12*math.sin(t*3.1)                                       # flames lean in the wind
# ---- acting (yaw 0 = facing the camera)
C, J = Vector((-.44, -1.25, .012)), Vector((.42, -1.02, .012))
for n, p, yaw in (('Chimni', C, 12), ('Ajoba', J, -12)): pose(n, -1, p, yaw); act(n, 'Idle_Loop', -1); fx.controls(n); mood(n, -1, 'happy', .01)   # start at -1 so the cloth can settle
pose('Chimni', .5, C, 12, interp='EASE'); pose('Chimni', 1.7, C, 372); to('Chimni', .4, .35, outL=58, outR=58); mood('Chimni', .6, 'laugh', .3); to('Chimni', 1.8, .4, outL=8, outR=8); hop('Chimni', 2.1, .12)
to('Ajoba', .3, .4, turn=-14, nod=10, gx=-.5, gz=-.4); mood('Ajoba', 1.2, 'laugh', .3)
[fx.bake(n, END) for n in ('Chimni', 'Ajoba')]; D.flame('Chimni', [(0, 1.)], END, energy=12); D.flame('Ajoba', [(0, 1.05)], END, energy=12)
# ---- light and camera
N['bg'].default_value = .62; N['moon'].energy = 1.; N['ball'].location = (-13, 60, 27)
fd = bpy.data.lights.new('Fill', 'AREA'); fd.size = 1.6; fd.color = (1, .84, .68); fd.energy = 30; fo = bpy.data.objects.new('Fill', fd); sc.collection.objects.link(fo); fo.parent = kit.cam; fo.location = (.5, .7, 0)
shot(0, END, (.12, -4.2, .80), (-.02, -3.8, .84), (0, -1.1, .78), (0, -1.1, .80), lens=46, fstop=4)
e = sc.eevee; e.use_raytracing = True; e.volumetric_tile_size = '8'; e.volumetric_samples = 48; e.volumetric_end = 45; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .3; sc.render.motion_blur_position = 'START'
finish('scene', exposure=.35, look='AgX - Medium High Contrast'); O.simulate(); bpy.ops.wm.save_mainfile()        # cloth last, then save it in the file
