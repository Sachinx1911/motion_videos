"""5 second test of the second version: she gives her flame. blender -b --factory-startup -P shot5.py -- out5 build"""
import bpy, sys, os, math, json
from mathutils import Vector, Euler
SK = r'C:\Users\Sachin Laptop\.claude\skills\blender-story-shorts'; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(SK, 'scripts'), HERE]
import kit
argv = sys.argv[sys.argv.index('--')+1:]; END = 5.0; kit.setup(end_t=END, out_dir=os.path.join(HERE, argv[0]), mode='build')
from kit import *   # noqa
import diya as D, fx, village
from fx import to, mood, hop
from diya import col, clay, inst
load_library(os.path.join(SK, 'assets', 'animations', 'UAL1_Standard.glb')); cream = col('f6e7c8')
A_ = dict(name='Chimni', base=col('f7a55c'), cloth=col('1c8f86'), paint=cream, eye=1.22, scarf=col('f2b21b')); B_ = dict(name='Ajoba', base=col('e0a872'), cloth=col('e9dcc0'), paint=col('b3261e'), fat=1.08, scarf=col('c8421f'), brow=(.8, .78, .74), mustache=1)
CL = ['Idle_Loop', 'Spell_Simple_Idle_Loop']; D.add(A_, .80, CL); D.add(B_, 1.16, CL)
D.LEAN = lambda t: .16+.12*math.sin(t*3.1)+.07*math.sin(t*7.3)
N, TL, r = village.build(); sd = D.small_diya(); fm = D.flame_mesh(); fx.wet_plaza('plaza', .52); fx.fog(.0085, 4.5)
fx.well((-3.0, 2.9, 0)); fx.vrindavan((2.7, 2.7, 0)); fx.cart((4.9, .9, 0), .7); fx.pots((-2.2, 3.9, 0)); fx.pots((3.8, 3.4, 0), 2); fx.bunting((-3.6, 2.2, 2.75), (3.9, 2.6, 2.85)); fx.bunting((-5.0, 4.6, 3.0), (4.8, 5.0, 3.1), .7, 22)
# wind in the grass and the near trees
g = bpy.data.objects['grassall']; fx.weight(g.data, lambda c: max(0, min(1, c.z/.22))**1.5 if c.x**2+c.y**2 < 140 else 0); fx.wind(g, .10, 2.6, .9)
for me in {o.data for o in bpy.data.objects if o.name.startswith('t.') or o.name == 't'}: fx.weight(me, lambda c: max(0, (c.z-.9)/1.6)**1.2)
for i, o in enumerate(o for o in list(bpy.data.objects) if (o.name.startswith('t.') or o.name == 't') and o.location.length < 11): fx.wind(o, .13, 1.9, 1.3, i*1.3)
# ---- acting
TS, TG, TB = 1.35, 1.80, 2.95; C, J = Vector((-.44, -1.25, .012)), Vector((.42, -1.02, .012))                 # spark leaves, grandfather lights, her flame comes back
pose('Chimni', 0, C, 42); pose('Ajoba', 0, J, -36); act('Chimni', 'Idle_Loop', 0); act('Chimni', 'Spell_Simple_Idle_Loop', .75, blend=.45); act('Chimni', 'Idle_Loop', 2.0, blend=.35); act('Ajoba', 'Idle_Loop', 0, offset=.8)
[fx.controls(n) for n in ('Chimni', 'Ajoba')]
mood('Chimni', 0, 'sad', .01); to('Chimni', 0, .01, nod=-14, turn=16, gx=.5, gz=.6); mood('Chimni', .55, 'happy', .3); to('Chimni', .70, .35, lean=-4, nod=-16, turn=2, gz=.5); to('Chimni', TS-.02, .25, nod=-6, lean=3); to('Chimni', TG+.02, .30, lean=-3, nod=-10, turn=4)
mood('Chimni', 2.08, 'fear', .18); to('Chimni', 2.08, .28, nod=-17, turn=-24, gx=0, gz=1.0, shake=1); mood('Chimni', TB+.03, 'wow', .12); to('Chimni', TB, .2, shake=0, turn=-28, nod=-10, gz=.5); mood('Chimni', 3.42, 'laugh', .22); to('Chimni', 3.42, .3, nod=-4, turn=-32, gz=0, gx=0, tilt=6); hop('Chimni', 3.62, .15); hop('Chimni', 4.16, .11); to('Chimni', 3.5, .2, armL=75, armR=75, foreL=25, foreR=25); to('Chimni', 4.55, .35, armL=20, armR=20, foreL=0, foreR=0, tilt=-5)
mood('Ajoba', 0, 'sad', .01); to('Ajoba', 0, .01, nod=20, turn=0, gz=-.5); to('Ajoba', .40, .45, nod=11, turn=-14, gx=-.6, gz=-.5); mood('Ajoba', TS+.15, 'wow', .2); to('Ajoba', TS+.05, .3, nod=-14, gz=1, gx=0); mood('Ajoba', TG+.35, 'laugh', .25); to('Ajoba', TG+.30, .35, nod=2, turn=18, gz=0, lean=-4); hop('Ajoba', TG+.18, .05, .30); to('Ajoba', 2.45, .3, turn=-10, nod=12, gx=-.5, gz=-.4); mood('Ajoba', 2.35, 'wow', .2); mood('Ajoba', 3.2, 'laugh', .25); to('Ajoba', 3.3, .4, turn=12, nod=4, gx=0, gz=0, armL=45, armR=45, foreL=55, foreR=55); [to('Ajoba', 3.5+.32*i, .15, sway=(5, -5)[i % 2], tilt=(6, -6)[i % 2]) for i in range(5)]
[fx.bake(n, END) for n in ('Chimni', 'Ajoba')]; fx.scarf_tail('Chimni', col('f2b21b')); fx.scarf_tail('Ajoba', col('c8421f'), .34)
D.flame('Chimni', [(0, .62), (TS-.15, .22), (2.2, .27), (TB, 1.38)], END, energy=15); D.flame('Ajoba', [(0, 0), (TG, 1.12)], END, energy=13)
hc = lambda p, h: Vector(p)+Vector((0, 0, h)); D.spark('sp', hc(C, .93)+Vector((.10, .02, 0)), hc(J, 1.24), TS, TG, .20); fx.sparks(hc(J, 1.27), TG, 34); fx.sparks(hc(C, .98), TB+.05, 60, 1.25)
for i in range(40):                                                        # sparks trailing behind the flying flame
    u = i/40; p = hc(C, .93).lerp(hc(J, 1.24), fx.S1(u, 0, 1))+Vector((0, 0, .8*fx.S1(u, 0, 1)*(1-fx.S1(u, 0, 1)))); t = TS+u*(TG-TS); B = D.MB(); B.ell((0, 0, 0), (.008,)*3, D.glow('spark', None, 0), seg=6, n=4); o = B.obj('tr'); kit.key(o, 1, loc=p, scale=.001, interp='CONSTANT'); kit.key(o, F(t), loc=p, scale=1, interp='LINEAR'); kit.key(o, F(t)+R_ if (R_ := r.randint(8, 16)) else 0, loc=p+Vector((r.uniform(-.06, .06), r.uniform(-.06, .06), -r.uniform(.05, .22))), scale=.001, interp='CONSTANT')
fx.fireflies((0, 1.5, .2), 16, 2.6, END)
# ---- the village answers: ring of lamps, windows, tower
def later(p, t, s):
    o = inst('fl', fm, p, r.random()*6, .0001); kit.key(o, 1, scale=.0001, interp='CONSTANT'); kit.key(o, F(t), scale=.0001, interp='EASEOUT'); kit.key(o, F(t)+5, scale=s*1.4, interp='EASE'); f = F(t)+9
    while f < F(END)+2: kit.key(o, f, scale=(s*r.uniform(.9, 1.08),)*2+(s*r.uniform(.82, 1.18),), interp='LINEAR'); f += 4
for i in range(26): a = math.tau*i/26; p = (math.cos(a)*4.9, math.sin(a)*4.9, .012); inst('d', sd, p, a+math.pi/2); later((p[0], p[1], .05), TB+.25+.05*(abs(i-19) if i > 6 else 13)+r.random()*.1, .75)
for k, row in enumerate(TL):
    for p in row: inst('d', sd, p-Vector((0, 0, .01)), 0, .75); later(p+Vector((0, 0, .03)), TB+.35+.10*k+r.random()*.06, .80 if len(row) > 1 else 1.7)
for k, z in enumerate((1.6, 3.6, 5.6)): o = point_light((0, 5.1, z), 0, (1, .5, .18), 'tl'); [(setattr(o.data, 'energy', e), o.data.keyframe_insert('energy', frame=f)) for f, e in ((1, 0), (F(TB+.4+.3*k), 0), (F(TB+.8+.3*k), 90))]
wn = D.WIN.node_tree.nodes['Emission'].inputs[1]; [key_socket(wn, F(t), v) for t, v in ((0, .0), (TB+.35, 0), (TB+.8, 2.4))]
# ---- light and camera
N['bg'].default_value = .62; N['moon'].energy = 1.0; N['ball'].location = (-13, 60, 27)
fd = bpy.data.lights.new('Fill', 'AREA'); fd.size = 1.6; fd.color = (1, .84, .68); fo = bpy.data.objects.new('Fill', fd); sc.collection.objects.link(fo); fo.parent = kit.cam; fo.location = (.5, .7, 0); [(setattr(fd, 'energy', e), fd.keyframe_insert('energy', frame=F(t))) for t, e in ((0, 11), (TG, 13), (TB, 13), (TB+.4, 18))]
rm = bpy.data.lights.new('Rim', 'SUN'); rm.energy = 1.6; rm.color = (.50, .68, 1); ro = bpy.data.objects.new('Rim', rm); sc.collection.objects.link(ro); ro.rotation_euler = Vector((3.5, 7, 4.5)).to_track_quat('Z', 'Y').to_euler()
shot(0, 2.05, (.12, -3.95, .66), (-.02, -3.40, .72), (0, -1.1, .80), (.02, -1.1, .88), lens=36, fstop=3.5); shot(2.05, TB+.02, (-.26, -2.85, .80), (-.33, -2.55, .82), (-.42, -1.25, .82), (-.43, -1.25, .85), lens=36, fstop=2.4); shot(TB+.02, END, (-.14, -3.35, .60), (.16, -4.55, .85), (-.10, -1.1, .82), (0, .1, 1.28), lens=34, fstop=4.5)
e = sc.eevee; e.use_raytracing = True; e.volumetric_tile_size = '8'; e.volumetric_samples = 48; e.volumetric_end = 45; e.use_volumetric_shadows = False; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .45; sc.render.motion_blur_position = 'START'
json.dump(dict(T=[0, END], bolts=[], out=[], lit=[TG, TB], tower=TB+.35, TS=TS, TG=TG, TB=TB), open(os.path.join(HERE, 'times5.json'), 'w'))
finish('shot5', exposure=.35, look='AgX - Medium High Contrast')
