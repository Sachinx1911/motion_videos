"""Clay pots stand in a pyramid, a ball knocks them over, two soft sweets bounce. make.py build pots.py"""
import bpy, sys, os, math
sys.path.insert(0, os.environ['M3D']); HERE = os.path.dirname(os.path.abspath(__file__))
import engine as kit; kit.setup(2.5, os.path.join(HERE, 'out'))
from engine import *   # noqa
import diya as D, physics as P
from diya import col, clay
day(); g = ground(clay('soil', col('9a6a3c'), rough=.95, noise=.3, bump=.4, scale=1.5)); P.floor(g); P.land_on(g)
PROF = [(.02, 0), (.16, .02), (.23, .13), (.21, .24), (.12, .31), (.15, .37), (.13, .37), (.10, .31), (.02, .30)]
for r, xs in enumerate(((-.5, 0, .5), (-.25, .25), (0,))):
    for x in xs: B = D.MB(); B.lathe(PROF, clay('pot%d' % r, col(('b5532a', 'd9902f', '1d8a80')[r])), seg=28); o = B.obj('pot'); o.location = (x, 0, .004+.374*r); P.fall(o)
B = D.MB(); B.ell((0, 0, 0), (.22,)*3, clay('ball', col('efe3c8'))); b = B.obj('ball'); key(b, 1, loc=(-.7, -3.4, 1.)); key(b, F(.45), loc=(-.2, -.9, .7)); P.fall(b, .45, mass=9, shape='SPHERE')
for x, z, c in ((-1.0, 1.4, 'f2b21b'), (1.05, 1.9, 'e63946')): B = D.MB(); B.ell((0, 0, 0), (.2,)*3, clay('s'+c, col(c)), seg=28, n=18); o = B.obj('sweet'); o.location = (x, -.3, z); bpy.context.view_layer.update(); P.bouncy(o)
shot(0, END, (.3, -5.4, 1.3), (0, -5.0, 1.2), (0, 0, .6), (0, 0, .5), lens=42, fstop=8)
finish('pots', exposure=0.); P.bake()
