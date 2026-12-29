"""Storyboard stills. blender -b -P board.py -- LOOK percent shot shot ...   One world, one function per shot."""
import bpy, sys, os, time, math, random; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
bpy.ops.wm.read_factory_settings(use_empty=True)
import kit as K, hero as HR; from mathutils import Vector, Euler; from kit import hgt, inst
args = sys.argv[sys.argv.index('--')+1:]; LOOK, PC, want = args[0], int(args[1]), args[2:]; t0 = time.time(); V = Vector
s = bpy.context.scene; r = s.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, PC; s.eevee.taa_render_samples = 16; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Punchy'; s.view_settings.exposure = .25; r.image_settings.file_format = 'PNG'
K.world(); SUN = K.sun(50, -35, 4.0); K.ground(); W = K.water(); K.island(); K.pier(); cs = K.coral_set()
K.reef(cs, (0, -3), 46, 13, .7, 1.5, lambda x, y: math.hypot(x-.2, y+3) < 2.7 or (abs(x) < 2.2 and y < -3) or y > 4.5)
cd = bpy.data.cameras.new('Cam'); cd.sensor_fit = 'HORIZONTAL'; cd.clip_end = 700; C = K.link(bpy.data.objects.new('Cam', cd)); s.camera = C; fl = bpy.data.lights.new('Fill', 'AREA'); fl.energy = 0; fl.size = 3; fl.specular_factor = 0; FL = K.link(bpy.data.objects.new('Fill', fl)); FL.parent = C; FL.location = (1.2, 1.2, 0)
def cam(loc, look, lens=34, fill=0, roll=0): C.location = loc; C.rotation_euler = ((V(look)-V(loc)).to_track_quat('-Z', 'Y').to_matrix() @ Euler((0, 0, math.radians(roll))).to_matrix()).to_euler(); cd.lens = lens; fl.energy = fill
H = HR.make(LOOK); GF, CF, TU, GU = K.fish('gold'), K.fish('clown'), K.turtle(), K.gull(); proto = [GF, CF, TU, GU]
for o in proto: o.location = (0, -400, 0)
F0 = -6.0
def sit(root, z=.05): H.rig.parent = root; H.rig.location = (0, 0, z)
def rest_arms(): H.reach('Left', (.30, -.24, 1.20)); H.hand('Left', (-.5, -.8, -.1), (0, 0, -1)); H.fingers('Left', 28); H.reach('Right', (-.30, -.24, 1.20)); H.hand('Right', (.5, -.8, -.1), (0, 0, -1)); H.fingers('Right', 28)
def craft(loc, rot=(0, 0, 0), dome=False, stones=False, tank=None, bottle=False, fan=False, crush=0):
    b = K.empty('Craft', loc); b.rotation_euler = [math.radians(a) for a in rot]; K.barrel(crush, b)
    if dome: K.dome(b)
    if stones: K.stones(b)
    if tank is not None: K.tanks(b, tank)
    if bottle: K.bottle(b)
    if fan: K.fan(b, .4); K.fins(b, .30)
    sit(b); return b
def school(c, n, spread, yaw, kind=GF, sc=.8, seed=1):
    rr = random.Random(seed)
    for _ in range(n): inst(kind, [c[i]+rr.uniform(-spread[i], spread[i]) for i in range(3)], (0, rr.uniform(-.1, .1), yaw+rr.uniform(-.25, .25)), sc*rr.uniform(.8, 1.2))
def front(c, y, ks=((-1.25, 0), (1.35, 2), (.75, 4))):
    for x, k in ks: inst(cs[k], (c+x, y, hgt(c+x, y)-.05), (0, 0, x*3), .8)
S = {}
def shot(f): S[f.__name__[1:]] = f; return f
def nohero(): H.rig.location = (0, -350, 0)

@shot
def _01():   # nail
    nohero(); g = hgt(.2, -3); n = K.nail(); n.location = (.2, -3, g+.42); n.rotation_euler = (.10, .16, 0); st = K.star(.42); st.location = (.26, -3.25, g+.92); p = bpy.data.lights.new('p', 'POINT'); p.energy = 45; p.color = (1, .62, .18); K.link(bpy.data.objects.new('p', p)).location = (.3, -3.5, g+1.1)
    for i, (x, y, k) in enumerate(((-.95, -2.2, 0), (1.25, -1.9, 2), (-1.5, -3.1, 3), (1.35, -3.35, 1))): inst(cs[k], (x, y, hgt(x, y)-.04), (0, 0, i), 1.05)
    K.rays((0, 1, 0)); school((1.2, 0, g+2.4), 6, (1, .6, .4), .3, GF, .6); K.bubbles((.2, -3, g+1.7), (.14, .14, .4), 26, .01, .035); cam((.05, -5.6, g+.62), (.12, -3, g+.86), 34)
@shot
def _02():   # black submarine bursts out
    nohero(); b = K.black_sub(); b.location = (-1.5, -19, 2.6); b.rotation_euler = (0, math.radians(-42), math.radians(-14)); K.splash((-3.6, -19.6, 0), 3.1, 4.4, 900, 4, .75); rr = random.Random(3); d = bpy.data.materials['drop']; B = K.MB()
    for _ in range(420): t = rr.uniform(-.1, 1); x = -3+12.5*t*.74; z = 1.4+11*t*.66; B.ell((x+rr.gauss(0, .9), -20.8+rr.gauss(0, .6), z-abs(rr.gauss(0, 1.8))-1.2), (.05, .05, rr.uniform(.12, .34)), d, 8, 6)
    B.obj('Pour').visible_shadow = False; cam((2, -46, 3.4), (1.2, -19, 5.4), 35, roll=-3)
@shot
def _03():   # Ganya on the pier has an idea
    H.rig.location = (K.PX, 2.4, K.PZ); H.turn('Hips', 0, 0, -12); H.reach('Left', (.17, -.16, 1.12), (.6, .3, -1)); H.hand('Left', (-1, -.1, .1), (0, .6, -.8)); H.fingers('Left', 35); H.reach('Right', (-.40, -.26, 1.47), (-.8, .1, -1)); H.hand('Right', (-.05, -.1, 1), (.2, -1, 0)); H.fingers('Right', 88, {'Index': 0}, 50); H.turn('Head', -5, 6, -6); H.face(smile=.9, browup=.9, eyewide=.5); H.look(-10, 10)
    b = K.barrel(); b.location = (K.PX-.62, 3.5, K.PZ); b.rotation_euler.z = -.3; inst(GU, (1.3, 6, 3.6), (0, .1, -.6), 1.); cam((1.95, -1.35, 2.25), (K.PX-.22, 2.6, 2.02), 36, 200)
@shot
def _04():   # leaps off the pier in the barrel
    b = craft((1.35, -.9, 2.05), (10, -16, 8)); H.reach('Left', (.46, -.10, 1.86), (1, .2, 0)); H.hand('Left', (.35, -.1, 1), (0, -1, .1)); H.fingers('Left', 6); H.reach('Right', (-.46, -.10, 1.86), (-1, .2, 0)); H.hand('Right', (-.35, -.1, 1), (0, -1, .1)); H.fingers('Right', 6); H.face(open=.75, smile=.6, eyewide=1, browup=1); H.turn('Head', -6, 0, 0)
    cam((-.3, -6.1, 1.5), (1.35, -.6, 2.45), 34, 260); K.splash((1.35, -1.2, 0), .30, .35, 40, 5)
@shot
def _05():   # floats, will not sink
    craft((0, -4, -.62), (4, 5, 4)); H.turn('Spine1', 14, 0, 0); H.reach('Left', (.56, -.22, 1.12), (1, .4, .2)); H.hand('Left', (.4, -.8, -.6), (-.2, -.2, -1)); H.reach('Right', (-.56, -.22, 1.12), (-1, .4, .2)); H.hand('Right', (-.4, -.8, -.6), (.2, -.2, -1)); H.turn('Head', 14, 0, 0); H.face(frown=.9, browin=1, eyewide=.4); H.look(0, -14)
    for x, y in ((-.34, .1), (.0, -.28), (.34, .1)): K.arrow((x, -4+y, -.80-.25*abs(x)), (0, 0, 1), .85, 'green')
    inst(GU, (-1.25, -3.0, 1.9), (.1, .05, 2.6), .95); K.bubbles((0, -4, -.9), (.5, .4, .25), 30, .01, .04); cam((.15, -7.9, .62), (0, -4, -.02), 34, 160)
@shot
def _06():   # stones pull him down, puff of sand
    front(.2, -4.6); craft((.2, -3, hgt(.2, -3)+.18), (-5, 6, -6), dome=True, stones=True); rest_arms(); H.reach('Left', (.33, -.20, 1.42), (1, .1, -.6)); H.hand('Left', (.2, -.2, 1), (0, -1, 0)); H.fingers('Left', 10); H.face(open=.5, eyewide=1, browup=.8); H.look(0, -12); B = K.MB(); m = K.material('puff', lambda h: puff(h), .3, True); rr = random.Random(2)
    for _ in range(46): a = rr.uniform(0, K.TAU); q = rr.uniform(.8, 1.75); B.ell((.2+q*math.cos(a), -3+q*.8*math.sin(a), hgt(0, -3)+rr.uniform(.0, .30)), rr.uniform(.14, .36), m, 16, 10)
    B.obj('Puff').visible_shadow = False; K.bubbles((.2, -3, F0+2.7), (.35, .3, .8), 60, .015, .07); K.rays((0, 1.5, 0)); cam((.3, -6.9, F0+1.35), (.2, -3, F0+1.10), 34, 200)
def puff(h):
    lw = h.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; n = h.noise(4, 5, K.ob(h)); f = h.math('MULTIPLY', h.math('POWER', h.math('SUBTRACT', 1, lw.outputs[1]), 1.8), h.math('MULTIPLY', n, .75)); t = h.n('ShaderNodeBsdfTransparent'); m = h.n('ShaderNodeMixShader'); h.set(m.inputs[0], f); h.set(m.inputs[1], t.outputs[0]); h.set(m.inputs[2], K.pbr(h, (.92, .85, .70), 1)); return m.outputs[0]
@shot
def _07():   # stuck: holds his head
    craft((.2, -3, hgt(.2, -3)), dome=True, stones=True); hold(); inst(TU, (1.5, -.6, F0+2.7), (0, -.1, .25), .85); school((-1.5, -1.6, F0+1.9), 6, (.5, .6, .4), math.pi, GF, .72); K.bubbles((.2, -2.6, F0+2.6), (.5, .3, .5), 26); K.rays((0, 1.5, 0)); cam((-.2, -5.55, F0+1.72), (.18, -3, F0+1.38), 32, 130)
def hold(z=1.60):
    H.turn('Neck', 12, 0, 0); H.reach('Left', (.175, -.10, z), (1, -.25, -.35)); H.hand('Left', (-.35, .15, 1), (-1, .1, 0)); H.fingers('Left', 24); H.reach('Right', (-.175, -.10, z), (-1, -.25, -.35)); H.hand('Right', (.35, .15, 1), (1, .1, 0)); H.fingers('Right', 24); H.face(open=.45, frown=.6, browin=1, eyewide=.7); H.look(0, 6)
@shot
def _08():   # tanks fill, blue arrows, stones gone
    front(.2, -4.6); craft((.2, -3, F0+1.15), dome=True, tank=.66); rest_arms(); H.reach('Left', (.36, -.26, 1.30), (1, .1, -.4)); H.hand('Left', (.7, -.5, -.3), (0, -.3, -1)); H.fingers('Left', 60, {'Index': 2}); H.face(smile=.6, browup=.4); H.turn('Head', 10, 0, 16); H.look(16, -8)
    for q, x in enumerate((-1.45, -1.2, 1.6, 1.85)): K.arrow((x, -3.1+.2*(q % 2), F0+.75+.32*(q % 2)), (0, 0, -1), .85, 'blue')
    for x in (-.95, 1.35): k = K.rock('S', .33, int(x*3)); k.location = (x, -2.6, hgt(x, -2.6)+.22)
    K.bubbles((-.6, -3.05, F0+2.35), (.06, .06, .25), 24, .01, .03); K.bubbles((1.0, -3.05, F0+2.35), (.06, .06, .25), 24, .01, .03, 5); inst(TU, (-1.7, .4, F0+3.0), (0, -.1, 2.8), .7); K.rays((0, 1.5, 0)); cam((.3, -6.9, F0+1.75), (.22, -3, F0+1.72), 34, 200)
@shot
def _09():   # gas pushes the water out
    craft((.2, -3, F0+2.4), (0, -3, 0), dome=True, tank=.18, bottle=True); rest_arms(); H.reach('Right', (-.36, -.22, 1.62), (-1, .1, -.6)); H.hand('Right', (-.1, -.1, 1), (.1, -1, 0)); H.fingers('Right', 88, {}, -10); H.face(smile=1, browup=.8, open=.12); H.look(0, 12)
    for q, x in enumerate((-1.45, -1.2, 1.6, 1.85)): K.arrow((x, -3.1, F0+3.85+.32*(q % 2)), (0, 0, 1), .85, 'green')
    for x, sd in ((-.6, 1), (1., 2)): K.bubbles((x, -3, F0+1.85), (.09, .09, .32), 80, .015, .06, sd)
    K.rays((0, 1.5, 0)); cam((.35, -7.0, F0+2.5), (.22, -3, F0+3.0), 34, 200)
@shot
def _10():   # bursts out of the sea, fully visible
    craft((0, -4, .75), (8, 9, -8), dome=False, tank=.03, bottle=True); H.reach('Left', (.44, -.14, 1.88), (1, .2, 0)); H.hand('Left', (.2, -.1, 1), (-.2, -1, 0)); H.fingers('Left', 80); H.reach('Right', (-.44, -.14, 1.88), (-1, .2, 0)); H.hand('Right', (-.2, -.1, 1), (.2, -1, 0)); H.fingers('Right', 80); H.face(open=.7, smile=.9, browup=1, eyewide=.6); H.turn('Head', -8, 0, 0)
    K.splash((0, -4, 0), .95, 1.25, 330, 6, .65); inst(GU, (-1.9, -1, 3.2), (.1, .1, 2.8), .9); cam((-.6, -9.0, 1.0), (0, -4, 1.45), 34, 260)
@shot
def _11():   # propeller and fins
    front(.2, -4.6); b = craft((-.1, -3, F0+2.5), (8, 0, 128), dome=True, tank=.45, bottle=True, fan=True); rest_arms(); H.turn('Head', 0, 0, -30); H.face(smile=.9, browup=.3); K.bubbles((1.45, -4.1, F0+3.0), (.40, .35, .16), 110, .012, .05); school((-1.6, -1.2, F0+2.2), 5, (.5, .5, .5), .5, CF, .65); K.rays((0, 1.5, 0)); cam((.6, -6.5, F0+2.7), (.12, -3.1, F0+3.0), 34, 180)
@shot
def _12():   # deep water crushes the barrel
    z = hgt(0, -48)+2.6; b = craft((0, -48, z), (3, 3, 4), dome=True, crush=.95); H.rig.location.z = .02; hold(); H.face(open=1, eyewide=1, browin=1, frown=.3)
    for a in (0, 38, -38, 180, 142, 218):
        d = V((-math.cos(math.radians(a)), 0, -math.sin(math.radians(a)))); K.arrow(V((0, -48.35, z+.62))-d*.70, d, .95, 'red', 1.25)
    K.bubbles((0, -47.8, z+1.5), (.7, .4, .8), 80, .02, .08); SUN.data.energy = 1.6; cam((.3, -52.2, z+1.15), (0, -48, z+.92), 34, 420)
@shot
def _13():   # thick steel ball closes
    z = hgt(0, -48)+2.6; H.rig.parent = None; H.rig.location = (0, -48, z-.80); H.rig.rotation_euler = (0, 0, 0); sitpose(); H.turn('Head', 0, 0, 0); H.face(browup=.9, eyewide=.6, smile=.5); e = K.ball(.62); e.location = (0, -48, z+.15); e.rotation_euler.z = math.radians(-12); K.bubbles((0, -47.5, z+1), (1.2, .4, 1.1), 46, .02, .07); SUN.data.energy = 1.8; cam((.3, -53.0, z+.55), (0, -48, z+.15), 32, 500)
def sitpose():
    for sd, k in (('Left', 1), ('Right', -1)): H.aim(sd+'UpLeg', (k*.32, -1, .12)); H.aim(sd+'Leg', (-k*.10, -.25, -1)); H.aim(sd+'Foot', (0, -1, -.35)); H.reach(sd, (k*.25, -.34, .98), (k, .2, -.7)); H.hand(sd, (-k*.2, -1, -.1), (0, 0, -1)); H.fingers(sd, 22)
RX, RY = -32, -6
def subset(yaw):
    global Y; z = hgt(RX, RY)+1.35; Y = K.yellow_sub(); il = bpy.data.lights.new('in', 'POINT'); il.energy = 26; il.color = (1, .90, .74); io = K.link(bpy.data.objects.new('in', il)); io.parent = Y; io.location = (0, -.55, .62); Y.location = (RX, RY, z); Y.rotation_euler.z = math.radians(yaw); H.rig.parent = Y; H.rig.location = (0, .18, -1.02-.42); sitpose(); K.reef(cs, (RX, RY), 95, 9, .8, 1.9, lambda x, y: math.hypot(x-RX, y-RY) < 2.1 or (abs(x-RX) < 1.6 and y < RY), 8); K.rays((RX, RY+5, 0)); return z
@shot
def _14():   # bubble wipe: real submarine on the reef
    z = subset(28); H.reach('Right', (-.40, -.40, 1.42), (-1, .1, -.6)); H.hand('Right', (-.1, -.1, 1), (0, -1, 0)); H.fingers('Right', 6); H.face(smile=1, browup=.6); school((RX-1.6, RY+.8, z+1.5), 7, (.9, .8, .4), .3, GF, .7); school((RX+1.9, RY-.6, z-.4), 3, (.3, .4, .5), .2, CF, .7); K.bubbles((RX+1.6, RY-3, z+1.0), (.5, .4, 1.0), 60, .05, .32, 3); inst(TU, (RX+1.9, RY+3, z+2.2), (0, -.1, .3), .9); cam((RX-.2, RY-5.9, z+.25), (RX, RY, z+.12), 32, 220)
@shot
def _15():   # hot: may I open the window? the fish say no
    z = subset(0); H.reach('Left', (.36, -.50, 1.30), (1, .1, -.5)); H.hand('Left', (.1, -.5, 1), (0, -1, .1)); H.fingers('Left', 8); H.reach('Right', (-.30, -.24, 1.36), (-1, .1, -.8)); H.hand('Right', (.35, .0, 1), (.6, 1, 0)); H.fingers('Right', 15); H.face(open=.35, frown=.5, browin=1); H.look(14, 4); H.turn('Head', 4, 6, 6)
    for (x, y, dz, yw, k, sz) in ((-1.0, -1.9, .95, 2.6, GF, .85), (1.05, -1.9, .85, .5, GF, .85), (0.05, -1.9, 1.30, .9, CF, .9), (-1.15, -2.0, -.55, 2.4, CF, .85), (1.15, -2.0, -.65, .7, GF, .8)): inst(k, (RX+x, RY+y, z+dz), (0, 0, yw), sz)
    B = K.MB(); m = K.clear('sweat', (.7, .92, 1), .5, .6, .4); cam((RX+.1, RY-4.9, z+.22), (RX, RY, z+.12), 34, 160)
    for x, dz in ((-1.35, -2.1), (1.1, -2.2), (.2, -2.45)): k = inst(cs[0 if x < 0 else 2], (RX+x, RY-2.4, hgt(RX+x, RY-2.4)), (0, 0, x), .95)

print('BUILD', round(time.time()-t0, 1)); os.makedirs(f'{HERE}/out/board', exist_ok=True); base = set(bpy.data.objects)
for n in want or sorted(S):
    t1 = time.time(); H.rig.parent = None; H.rig.rotation_euler = (0, 0, 0); H.reset(); SUN.data.energy = 4.
    S[n](); r.filepath = f'{HERE}/out/board/{n}_{LOOK}.png'; bpy.ops.render.render(write_still=True); print('SHOT', n, round(time.time()-t1, 1), flush=True); H.rig.parent = None
    for o in [o for o in bpy.data.objects if o not in base]: bpy.data.objects.remove(o)
print('ALL', round(time.time()-t0, 1))
