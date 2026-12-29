"""Model sheet, one part a second."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parts import *
project(6, '9:16'); mood('noon', az=-35, haze=0)
X = lambda i: i*40.
for i in range(6): sky(X(i), '#ffe9ae', '#f7a823')
g = goat((-.45, 0, 0), 25, turn=10); person('Ganya', 1.25, 'child', top='#fbf4e4', bottom='#c81f2d', hair='short', skin='#a9683f', trim='#1747d1', loc=(.45, 0, 0), yaw=-10); feel('Ganya', 0, 'happy', .01); act('Ganya', 'Idle_Loop', 0)
group(drum()+jar_dome()+jars(.6), name='c1').location = (X(1), 0, 0)
q = querns()+drum(crush=.9); group(q, name='c2').location = (X(2), 0, 0); f = fan(); f.location = (X(2)+.2, -.4, 1.3); b = bat(); b.location = (X(2)-.7, -.3, 1.0); b.rotation_euler = (math.radians(90), 0, 0); pp = group(pump(), name='pp'); pp.location = (X(2)+.75, -.2, 1.0)
e = elephant(); e.location = (X(3), 0, 0); e.rotation_euler.z = math.radians(50); fi = fish(); fi.location = (X(3)-.6, -2, .4); fi.scale = (3,)*3; fi.rotation_euler.z = math.radians(-60)
t = trucksub(); t.location = (X(4), 0, 0); s = bigsub(); s.location = (X(5), 0, 0); s.rotation_euler.z = math.radians(-70)
W = lambda i, l, **k: shot(i, i+1, l, move='static', **k)
W(0, tree(g)+list(__import__('studio.people', fromlist=['x']).WHO['Ganya'].arm.children) if 0 else (X(0), 0, .65), az=0, el=5, dist=5.2); W(1, (X(1), 0, .8), az=15, el=10, dist=5.5); W(2, (X(2), 0, .8), az=15, el=10, dist=6); W(3, (X(3), 0, 1.1), az=0, el=6, dist=10); W(4, (X(4), 0, .7), az=-12, el=6, dist=17); W(5, (X(5), 0, .7), az=0, el=6, dist=38)
finish()
