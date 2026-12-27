"""चिमणीची ज्योत. blender -b --factory-startup -P story.py -- out build|preview|final"""
import bpy, sys, os, math, random, json
from mathutils import Vector
SK = r'C:\Users\Sachin Laptop\.claude\skills\blender-story-shorts'; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(SK, 'scripts'), HERE]
import kit
argv = sys.argv[sys.argv.index('--')+1:]; OUT, MODE = argv[:2]
T = [0, 3.2, 6.0, 8.6, 11.6, 14.2, 17.2, 20.2, 23.4, 27.0, 30.6]; END = T[-1]
kit.setup(end_t=END, out_dir=os.path.join(HERE, OUT), mode=MODE)
from kit import *   # noqa
import diya as D, numpy as np
from mathutils.bvhtree import BVHTree
from diya import col, clay, inst
load_library(os.path.join(SK, 'assets', 'animations', 'UAL1_Standard.glb')); r = random.Random(11)
CL = ['Idle_Loop', 'Idle_Talking_Loop', 'Walk_Loop', 'Dance_Loop', 'Crouch_Idle_Loop', 'Hit_Chest', 'Interact', 'Spell_Simple_Idle_Loop']; cream = col('f6e7c8')
CAST = [(dict(name='Chimni', base=col('f7a55c'), cloth=col('1c8f86'), paint=cream, eye=1.22, scarf=col('f2b21b')), .80), (dict(name='Ajoba', base=col('d9a06c'), cloth=col('e9dcc0'), paint=col('b3261e'), fat=1.08, scarf=col('c8421f'), brow=(.8, .78, .74), mustache=1), 1.22), (dict(name='Nila', base=col('6fa8dc'), cloth=col('1f4e9c'), paint=cream), 1.20), (dict(name='Hirva', base=col('8fc46a'), cloth=col('2f7a35'), paint=col('ffd95a'), fat=1.18), 1.30), (dict(name='Piva', base=col('f3c850'), cloth=col('d9781c'), paint=cream, scarf=col('c22a3a')), 1.08), (dict(name='Lal', base=col('ec7f6a'), cloth=col('b3261e'), paint=col('ffd95a')), 1.15)]
for s, h in CAST: D.add(s, h, CL)
ALL = [s['name'] for s, _ in CAST]; BIG = ALL[1:]
# ---- set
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
B.obj('hills'); sd = D.small_diya(); fm = D.flame_mesh()
# ---- lamps that light in the finale: small diyas in a ring, then the tower from the bottom up
def later(p, t, s):
    o = inst('fl', fm, p, r.random()*6, .0001); kit.key(o, 1, scale=.0001, interp='CONSTANT'); kit.key(o, F(t), scale=.0001, interp='EASEOUT'); kit.key(o, F(t)+6, scale=s*1.4, interp='EASE'); f = F(t)+11
    while f < F(END): kit.key(o, f, scale=(s*r.uniform(.9, 1.08),)*2+(s*r.uniform(.82, 1.18),), interp='LINEAR'); f += 5
T8, T9 = T[7], T[8]
for i in range(26): a = math.tau*i/26; p = (math.cos(a)*4.9, math.sin(a)*4.9, .012); inst('d', sd, p, a+math.pi/2); later((p[0], p[1], .05), T8+1.5+.055*(i if i < 14 else 26-i)+r.random()*.1, .62)
for k, row in enumerate(TL):
    for p in row: inst('d', sd, p-Vector((0, 0, .01)), 0, .75); later(p+Vector((0, 0, .03)), T9+.25+.17*k+r.random()*.08, .72 if len(row) > 1 else 1.7)
for k, z in enumerate((1.6, 3.6, 5.6)):
    for sx in (-1, 1): o = point_light((sx*1.5, 5.2, z), 0, (1, .5, .18), 'tl'); ld = o.data; [(setattr(ld, 'energy', e), ld.keyframe_insert('energy', frame=f)) for f, e in ((1, 0), (F(T9+.4+.5*k), 0), (F(T9+.9+.5*k), 75))]
# ---- storm: windows out, moon hidden, rain, lightning
wn = D.WIN.node_tree.nodes['Emission'].inputs[1]
for t, v in ((0, 2.2), (T[4]+.9, 2.2), (T[4]+1.05, .3), (T[4]+1.2, 1.4), (T[4]+1.3, .0), (T8+1.9, 0), (T8+2.4, 2.6)): key_socket(wn, F(t), v)
for t, a, b in ((0, 1., 1.5), (T[4]-.2, 1., 1.5), (T[4]+.6, .42, .50), (T8, .42, .50), (T8+2.4, 1.05, 1.4)): key_socket(N['bg'], F(t), a); N['moon'].energy = b; N['moon'].keyframe_insert('energy', frame=F(t))
for t, v in ((0, 1), (T[4]+.1, 1), (T[4]+.7, 0), (T8+1.35, 0), (T8+2.4, 1)): key_socket(N['stars'], F(t), v)
hide = Vector((0, 0, -500)); mh = N['ball'].location.copy(); [kit.key(N['ball'], F(t), loc=l, interp='CONSTANT') for t, l in ((0, mh), (T[4], hide), (T8+1.35, mh))]
ls = bpy.data.lights.new('Bolt', 'SUN'); ls.color = (.72, .82, 1); lo = bpy.data.objects.new('Bolt', ls); sc.collection.objects.link(lo); lo.rotation_euler = (math.radians(38), 0, math.radians(-40)); BOLT = [T[4]+.35, T[4]+1.5, T[5]+.9]; ks = [(0, 0)]
for b in BOLT: ks += [(b-.03, 0), (b, 7), (b+.08, 1), (b+.13, 5), (b+.35, 0)]
for t, e in ks: ls.energy = e; ls.keyframe_insert('energy', frame=F(t))
em = falling('Rain', (0, 0), 15, height=9, density=11, flake=.010, color=(.55, .70, 1), glow=.5, start=T[4]-.6, gravity=.55, life=45); em.particle_systems[0].settings.frame_end = F(T8-1.0); em.location.x = 1.5
fl_ = bpy.data.objects['Rain_flake']; [setattr(v.co, 'z', v.co.z*16) for v in fl_.data.vertices]; em.particle_systems[0].settings.brownian_factor = 0
# ---- positions
P = {'Chimni': Vector((0, -2.1, .012)), 'Ajoba': Vector((.95, -.55, .012)), 'Nila': Vector((-1.75, -.2, .012)), 'Hirva': Vector((2.15, .55, .012)), 'Piva': Vector((-.75, 1.15, .012)), 'Lal': Vector((-2.6, 1.0, .012))}
top = lambda n, p, k=1.13: Vector(p)+Vector((0, 0, HEIGHT[n]*k)); CAMF = Vector((0, -9, 0)); C = P['Chimni']
def allp(t, ns, clip, look=None, md='happy'):
    for i, n in enumerate(ns): pose(n, t, P[n], face(P[n], look if look is not None else CAMF)); act(n, clip, t, offset=.37*i % .9); mood(n, t, md)
mood = D.mood
# 1 the village at night
allp(0, BIG, 'Idle_Loop', C); pose('Chimni', 0, P['Chimni'], 0); act('Chimni', 'Idle_Loop', 0); mood('Chimni', 0, 'happy'); act('Nila', 'Idle_Talking_Loop', 0); act('Hirva', 'Dance_Loop', 0); act('Lal', 'Idle_Talking_Loop', 0, offset=1)
walk_to('Piva', 'Walk_Loop', 0, (-3.6, 2.6, .012), P['Piva']); 
shot(T[0], T[1], (2.4, -12.0, 4.6), (.5, -7.4, 2.1), (0, 2, 2.6), (0, .6, 1.25), lens=33, fstop=8)
# 2 the big ones show off
allp(T[1], BIG, 'Dance_Loop'); [mood(n, T[1], 'laugh') for n in ('Nila', 'Hirva', 'Lal')]
for n, p in dict(Nila=(-.78, -.55, .012), Hirva=(.62, -.65, .012), Piva=(.02, .55, .012), Lal=(-1.35, .75, .012), Ajoba=(1.42, .10, .012)).items(): pose(n, T[1], p, face(p, CAMF)*.6)
shot(T[1], T[2], (-1.5, -4.9, .95), (-.1, -4.5, 1.05), (-.15, 0, .88), (.05, 0, .90), lens=31, fstop=4.5); away('Chimni', T[1])
# 3 little one in front, others behind
Q = {'Nila': (-.72, -.95, .012), 'Hirva': (.80, -.80, .012), 'Lal': (0, .15, .012)}
pose('Chimni', T[2], C, 0); act('Chimni', 'Idle_Loop', T[2]); mood('Chimni', T[2], 'happy')
for n, p in Q.items(): pose(n, T[2], p, face(p, C)); act(n, 'Idle_Talking_Loop', T[2], offset=.5*len(n)); mood(n, T[2], 'laugh')
away('Ajoba', T[2]); away('Piva', T[2]); shot(T[2], T[3], (.8, -4.9, .72), (.28, -4.05, .68), (0, -1.6, .78), (0, -1.8, .72), lens=33, fstop=3.2)
# 4 close up: she is sad
mood('Chimni', T[3]+.5, 'sad'); act('Chimni', 'Idle_Loop', T[3], offset=.5); shot(T[3], T[4], (-.45, -3.55, .62), (-.28, -3.12, .60), (0, -2.1, .64), (0, -2.1, .62), lens=40, fstop=2.2)
# 5 storm
allp(T[4], BIG, 'Idle_Loop', None, 'wow'); pose('Chimni', T[4], C, 0); act('Chimni', 'Idle_Loop', T[4]); act('Chimni', 'Hit_Chest', T[4]+.35, blend=.1); act('Chimni', 'Idle_Loop', T[4]+.7, blend=.3); mood('Chimni', T[4], 'fear'); OUTT = {}
for i, n in enumerate(('Lal', 'Piva', 'Nila', 'Hirva', 'Ajoba')): OUTT[n] = T[4]+.75+.27*i; act(n, 'Hit_Chest', OUTT[n]-.15, blend=.08); act(n, 'Crouch_Idle_Loop', OUTT[n]+.22, blend=.3, offset=.3*i); mood(n, OUTT[n], 'fear')
shot(T[4], T[5], (1.1, -6.6, 1.7), (.45, -5.7, 1.35), (0, .2, 1.15), (-.1, 0, .82), lens=30, fstop=6)
# 6 only one flame is left
[away(n, T[5]) for n in BIG]; pose('Chimni', T[5], C, 12); act('Chimni', 'Idle_Loop', T[5], offset=.6); mood('Chimni', T[5]+1.5, 'sad'); shot(T[5], T[6], (.7, -4.5, .55), (.36, -3.35, .58), (0, -2.1, .66), (0, -2.1, .62), lens=36, fstop=2.6)
# 7 she walks to grandfather in the dark
A7 = Vector((.62, -.60, .012)); S7 = Vector((-.95, -1.75, .012)); E7 = Vector((-.12, -.98, .012)); pose('Ajoba', T[6], A7, face(A7, E7)); act('Ajoba', 'Crouch_Idle_Loop', T[6]); mood('Ajoba', T[6], 'sad'); mood('Chimni', T[6], 'happy'); ta = walk_to('Chimni', 'Walk_Loop', T[6], S7, E7, speed_scale=.95); print('P walk ends', round(ta-T[6], 2))
shot(T[6], T[7], (.45, -4.3, .85), (.35, -3.5, .85), (-.25, -1.1, .66), (.24, -.8, .74), lens=33, fstop=3.5); act('Ajoba', 'Idle_Loop', T[6]+2.0, blend=.5); mood('Ajoba', T[6]+2.0, 'wow')
# 8 she gives her flame, then it spreads
TG = T8+.55; act('Chimni', 'Spell_Simple_Idle_Loop', T8, blend=.3); pose('Chimni', T8, E7, face(E7, A7)); pose('Ajoba', T8, A7, face(A7, E7)); act('Ajoba', 'Idle_Loop', T8); D.spark('sp0', top('Chimni', E7), top('Ajoba', A7, 1.05), TG-.45, TG, .22); burst('b0', top('Ajoba', A7, 1.1), TG, 45, .010, 1.3, (1, .55, .15), life=22, gravity=.4, radius=.05, glow=10); mood('Ajoba', TG, 'laugh')
shot(T8, T8+1.35, (.80, -3.45, .92), (.62, -3.15, .98), (.24, -.8, .88), (.27, -.8, .96), lens=34, fstop=3.2)
U = T8+1.35; LIT = {'Ajoba': TG}; seq = ['Nila', 'Piva', 'Lal', 'Hirva']; prev = ('Ajoba', P['Ajoba'])
allp(U, BIG, 'Idle_Loop', C, 'wow'); pose('Chimni', U, C, 180+12); act('Chimni', 'Idle_Loop', U); mood('Ajoba', U, 'laugh')
for i, n in enumerate(seq): t = U+.42+.36*i; LIT[n] = t; D.spark('sp%d' % (i+1), top(*prev), top(n, P[n], 1.05), t-.36, t, .5); burst('b%d' % (i+1), top(n, P[n], 1.1), t, 40, .010, 1.3, (1, .55, .15), life=22, gravity=.4, radius=.05, glow=10); mood(n, t, 'laugh'); prev = (n, P[n]); act(n, 'Dance_Loop', t+.25, offset=.15*i, blend=.25)
shot(U, T9, (-.5, -6.2, 1.5), (.15, -7.2, 2.1), (-.2, .2, .95), (0, .8, 1.2), lens=31, fstop=6)
# 9 the whole village glows, tower lights from the bottom up
allp(T9, BIG, 'Dance_Loop', None, 'laugh'); pose('Chimni', T9, C, 0); act('Chimni', 'Dance_Loop', T9); mood('Chimni', T9, 'laugh'); burst('b9', (0, 6.4, 7.2), T9+2.0, 130, .028, 3.2, (1, .62, .2), life=48, gravity=.35, radius=.2, glow=9)
shot(T9, T[9], (1.2, -7.4, 1.4), (-.7, -10.6, 3.6), (0, 2.5, 1.9), (0, 3.4, 3.0), lens=30, fstop=9)
# 10 the moral, on her face
[pose(n, T[9], P[n], face(P[n], C)) for n in BIG]; act('Chimni', 'Idle_Loop', T[9]); mood('Chimni', T[9], 'happy'); pose('Chimni', T[9], C, 0); shot(T[9], END, (.50, -3.75, .62), (.20, -3.20, .66), (0, -2.1, .74), (0, -2.1, .72), lens=36, fstop=2.2)
# ---- soft light that travels with the camera, so faces always read; plus a cool rim from behind
fd = bpy.data.lights.new('CamFill', 'AREA'); fd.size = 1.6; fd.color = (1, .86, .70); fd['step'] = True; fo = bpy.data.objects.new('CamFill', fd); sc.collection.objects.link(fo); fo.parent = kit.cam; fo.location = (.9, .8, 0)
for t, d, k in ((0, 9, 1.6), (T[1], 4.6, 2.6), (T[2], 2.6, 3.4), (T[3], 1.2, 4.2), (T[4], 5.8, 2.0), (OUTT['Nila'], 5.8, .9), (T[5], 1.7, 2.2), (T[6], 3, 1.5), (T[7], 2.7, 2.2), (U, 6.6, 1.5), (T9, 9, 1.8), (T[9], 1.4, 4.0)): fd.energy = k*d*d; fd.keyframe_insert('energy', frame=F(t))
rm = bpy.data.lights.new('Rim', 'SUN'); rm.energy = 1.1; rm.color = (.55, .70, 1); ro = bpy.data.objects.new('Rim', rm); sc.collection.objects.link(ro); ro.rotation_euler = Vector((3, 7, 5)).to_track_quat('Z', 'Y').to_euler()
# ---- flames
D.flame('Chimni', [(0, .62), (T[4]+.6, .42), (T[5]+1.3, .60), (TG, .85), (T9, 1.25)], END, energy=16)
for n in BIG: D.flame(n, [(0, 1.15), (OUTT[n], 0), (LIT[n], 1.15)], END)
for n in ALL: D.blinks(n, END)
json.dump(dict(T=T, bolts=BOLT, out=sorted(OUTT.values()), lit=sorted(LIT.values()), tower=T9+.25), open(os.path.join(HERE, 'times.json'), 'w'))
finish('story', exposure=.35, look='AgX - Medium High Contrast')
