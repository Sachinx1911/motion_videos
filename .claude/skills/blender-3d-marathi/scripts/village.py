"""The village set, shared by all videos. build() returns the light nodes and the tower lamp places."""
import bpy, math, random
import numpy as np
from mathutils import Vector, Euler
from mathutils.bvhtree import BVHTree
import engine as kit, diya as D
from engine import ground
from diya import col, clay, inst
def build(seed=11, wet=False):
    r = random.Random(seed); sc = bpy.context.scene
    N = D.night(); gm = clay('ground', col('4f6b34'), rough=.95, noise=.3, bump=.5, scale=1.4); ground(gm, size=170, flat_spots=[(0, 0, 13)], bumps=.8)
    B = D.MB(); B.lathe([(.01, .012), (5.6, .012), (5.9, -.02)], clay('plaza', col('8a5532'), rough=.95, noise=.32, bump=.5, scale=2.2), seg=64); B.obj('plaza')
    B = D.MB(); pal = [col(c) for c in ('f7f0e0', 'e63946', 'ffb703', '1d9a8a', 'f28482')]                              # rangoli
    for k, (R0, n, a, b) in enumerate(((.30, 8, .20, .085), (.72, 16, .19, .075), (1.12, 24, .17, .070), (1.50, 32, .15, .060))):
        for i in range(n): q = math.tau*(i+.5*(k % 2))/n; B.ell((math.cos(q)*R0, math.sin(q)*R0, .020), (a, b, .008), clay('rang%d' % ((k+i % 2*2) % 5), pal[(k+i % 2*2) % 5], rough=.9, bump=0), rot=Euler((0, 0, q)), seg=14, n=6)
    B.obj('rangoli')
    TL = D.tower((0, 6.4, 0))
    for x, y, z, c, s in ((-5.6, 4.6, 40, 'd8b48a', 1.1), (5.7, 4.4, -42, 'c9ced0', 1.12), (-7.2, -.4, 74, 'd99a72', 1), (7.2, -.6, -76, 'd8b48a', 1.02), (-3.9, 9.6, 14, 'c9ced0', 1.15), (4.2, 9.8, -16, 'd99a72', 1.15), (-10.5, 7.5, 50, 'd99a72', 1.15), (10.6, 7.6, -52, 'c9ced0', 1.1)): D.house((x, y, 0), math.radians(z), col(c), s=s)
    trees = [D.tree_mesh('A', col('3f7d2c'), 1), D.tree_mesh('B', col('5d8f2f'), 2), D.tree_mesh('C', col('2c6a3c'), 3)]
    go = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: max(o.dimensions[:2])*(gm.name in o.data.materials)); bpy.context.view_layer.update(); gb = BVHTree.FromPolygons([go.matrix_world@v.co for v in go.data.vertices], [tuple(p.vertices) for p in go.data.polygons])
    gz = lambda x, y: (lambda h: h.z if h else 0)(gb.ray_cast(Vector((x, y, 60)), Vector((0, 0, -1)))[0])
    spots = [(-3.1, 7.4, 1.45), (3.0, 7.7, 1.35), (-8.4, 2.4, 1.5), (8.5, 2.2, 1.55), (-7.8, -3.6, 1.35), (7.9, -4.0, 1.4)]
    while len(spots) < 62:
        a, q = r.random()*math.tau, r.uniform(12.5, 44); x, y = math.cos(a)*q, math.sin(a)*q
        if all((x-u)**2+(y-v)**2 > 7 for u, v, _ in spots) and not (y < -5 and abs(x) < 7): spots.append((x, y, r.uniform(1.4, 2.6)))
    for i, (x, y, s) in enumerate(spots): inst('t', trees[i % 3], (x, y, gz(x, y)-.05), r.random()*6, (s, s, s*r.uniform(.9, 1.15)))
    gr = [D.grass_mesh(i, col('5f8c33')) for i in range(4)]; gp = []
    for i in range(2600):
        a, q = r.random()*math.tau, 5.75+(r.random()**1.7)*13; gp.append((math.cos(a)*q, math.sin(a)*q))
    ga = []                                                                       # all grass in one mesh: fast to build and to draw
    for g in gr: v = np.empty(len(g.vertices)*3, np.float32); g.vertices.foreach_get('co', v); ga.append((v.reshape(-1, 3), [tuple(p.vertices) for p in g.polygons]))
    GV, GF, nv = [], [], 0
    for i, (x, y) in enumerate(gp): v, f = ga[i % 4]; a, k = r.random()*6, r.uniform(.8, 1.6); c, q = math.cos(a)*k, math.sin(a)*k; GV.append(np.stack([v[:, 0]*c-v[:, 1]*q+x, v[:, 0]*q+v[:, 1]*c+y, v[:, 2]*k+(0 if x*x+y*y < 140 else gz(x, y))], 1)); GF += [tuple(e+nv for e in p) for p in f]; nv += len(v)
    gme = bpy.data.meshes.new('grassall'); gme.from_pydata(np.concatenate(GV).tolist(), [], GF); gme.materials.append(gr[0].materials[0]); inst('grassall', gme, (0, 0, 0))
    B = D.MB(); hm = clay('hill', col('1f3a3a'), rough=1, noise=.2, bump=0, scale=.2)
    for i in range(11): a = math.radians(20+14*i); B.ell((math.cos(a)*76, math.sin(a)*76, -3), (r.uniform(14, 24), 13, r.uniform(9, 21)), hm, seg=28, n=16)
    B.obj('hills');
    return N, TL, r
