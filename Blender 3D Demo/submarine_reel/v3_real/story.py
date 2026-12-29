"""Submarine reel v3, realistic: one picture per run.  blender -b -P story.py -- 6    (PC=30 SPP=24 DRAFT=1 for a quick look)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from props import *; import real
N = int(sys.argv[-1]); T0 = time.time(); scene(int(os.environ.get('SPP', 48)), int(os.environ.get('PC', 50))); LR = (('Left', 1), ('Right', -1))
def arms(h, L, R, poleL=(1, .1, -.7), poleR=(-1, .1, -.7), curl=18, cr=None): HU.reach(h, 'Left', L, poleL); HU.reach(h, 'Right', R, poleR); HU.fingers(h, 'Left', curl); HU.fingers(h, 'Right', cr or curl)
head = lambda h, p=0, y=0, r=0: HU.turn(h, 'Head', p, y, r)
TREE = ((3.2, 7.5, 6.2, 40),); WELL = dict(near='#63c4b6', deep='#0f4a52', L=9.5, depth=6.8); JOY = dict(smile=1., open=.5, browup=.5, squint=.25); SCARE = dict(open=.85, browup=.9, browin=.9, eyewide=1.)
def wellset(dense=.7, tree=TREE, net=1., frame=True):
    if not frame: globals()['wellframe'] = None; import sets; sets.wellframe = lambda: None
    sky(rot=120); well(net=net); village(dense=dense, treeat=tree)
def stand(face_, pose, loc, yaw=0): h = HU.human(face=face_); pose(h); HU.settle(h); h.rig.location = loc; h.rig.rotation_euler.z = math.radians(yaw); return h

def shot1():
    sky(rot=120); village(treeat=((-3.5, 9, 6, 40), (4, 14, 7, 90))); st = photo('rock_face_03', .9, '#857a6e', .01); PT.box((1.6, .5, .16), st, (0, 0, -.08), bev=.02); gl = [(.028, 0), (.0335, .002), (.0395, .128), (.0405, .130), (.0385, .130), (.0330, .010), (.001, .009)]; gm = Mat('realglass'); b = gm.n('ShaderNodeBsdfGlass'); b.inputs['IOR'].default_value = 1.46; b.inputs['Roughness'].default_value = 0; b.inputs['Color'].default_value = (.96, .99, .98, 1); gm = gm.done(b.outputs[0], True)
    g = SH.lathe([(.001, 0)]+gl, gm, (0, 0, .0005), seg=128, name='tumbler'); g.visible_shadow = False; w = SH.lathe([(.001, .0105), (.0328, .0105), (.0372, .102), (.0366, .1015), (.001, .1015)], solidwater('#e9fafa', .0003, .02), (0, 0, .0005), seg=128); w.visible_shadow = False; ru = photo('rusty_painted_metal', .05, '#7a4a30', .0006, rough=.75, con=.9)
    n = group([SH.cyl(.0024, .050, ru, (0, 0, .030)), SH.cyl(.0002, .010, ru, (0, 0, .0), r2=.0024), SH.cyl(.0062, .0022, ru, (0, 0, .056))], name='nail'); n.location = (.004, 0, .020); n.rotation_euler = (.12, math.radians(20), 0); bubbles((.012, -.005, .080), (.012, .012, .022), 34, .0006, .0022)
    SH.box((8, 4, .1), photo('brown_mud_02', 1.6), (0, 2.2, -.062)); goat((.0, .88, -.632), 0, nod=13, neck=8, n=160000); S((0, 0, .105), el=5, dist=.47, lens=50, f=20, focus=(0, -.02, .06))
def shot2():
    sky(rot=60); s_ = sea(0, 13, .22, L=34, near='#4aa9b6', deep='#0a4258', wide=34, netsize=1.6, floor=False); s = PT.bigsub(13); s.location = (1.9, 6.2, -2.9); s.rotation_euler = (math.radians(-17), 0, math.radians(-50)); hm = hullmat()
    for o in s.children_recursive:
        if o.type == 'MESH' and o.name.startswith(('hull', 'sail', 'box')): o.data.materials.clear(); o.data.materials.append(hm); [setattr(p, 'material_index', 0) for p in o.data.polygons]
    fishboat((-1.9, 4.2, .02), (4, 8, 66)); bubbles((1, 4.0, -4.0), (6, 1.5, 3.0), 320, .012, .06, 3); spray((2.2, 4.6, .5), (3.4, 1.4, .9), 500, .006, .035, 5); rays((-4, -1, 2.5), -.3, -11, 9, .5, 1.5, .03); S((0, 3, -2.6), el=2.5, dist=18.5, f=11); soak(**s_)
def fishboat(loc, rot=(0, 0, 0)):
    L = 4.2; n = 24; hull = lambda u: (.62*math.sin(math.pi*min(1, max(0, u))**.85)**.62+.01, .46+.42*abs(2*u-1)**2.6); VV, F = [], []; m = 14
    for i in range(n+1):
        u = i/n; w, h = hull(u); y = (u-.5)*L; zb = .30*abs(2*u-1)**3
        for j in range(m+1): a = -math.pi/2+math.pi*j/m; VV.append((w*math.sin(a)*(1 if abs(math.sin(a)) < .999 else 1.0), y, zb+(h-zb)*(1-math.cos(a)**.8)))
    F = [(i*(m+1)+j, i*(m+1)+j+1, (i+1)*(m+1)+j+1, (i+1)*(m+1)+j) for i in range(n) for j in range(m)]; o = SH.mesh(VV, F, photo('wood_peeling_paint_weathered', 3.4, '#2f8f86', .004), 'boat'); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .045; rl = photo('wood_peeling_paint_weathered', 1.2, '#c9553a', .003); P_ = [o]+[SH.tube([VV[i*(m+1)+(m if s > 0 else 0)] for i in range(n+1)], .035, rl) for s in (1, -1)]+[PT.box((1.05, .22, .04), photo('wood_peeling_paint_weathered', 1.0, '#8a6a48', .003), (0, y, .34), bev=.01) for y in (-.9, .1, 1.0)]+[SH.cyl(.03, 2.3, rl, (0, -.4, 1.2)), SH.ring(.16, .05, solid('#d8d2c2', .7), (.3, .5, .42)), SH.ball((.32, .34, .16), photo('cotton_jersey', .06, '#4f6f8f', .01), (0, 1.35, .34))]
    g = group(P_, name='fishboat'); g.location = loc; g.rotation_euler = [math.radians(a) for a in rot]; return g
def shot3():
    sky(rot=120); village(treeat=((4.6, 13, 6.4, 40), (-7, 18, 7, 160)), house=False); cottage((-1.3, 10.4, 0), 10); y = 5.2; lawn(-2.6, 2.6, 2.6, 9.6, 110000, clear=((0, y, .55),))
    def pose(h): arms(h, (.36, -.10, 1.02), (-.42, -.30, 1.22), poleR=(-.6, .6, -.8), curl=30, cr=6); HU.aim(h, 'LeftUpLeg', (.10, -.03, -1)); HU.aim(h, 'RightUpLeg', (-.10, .02, -1)); head(h, 4, -14)
    stand(dict(smile=1., open=.18, browup=.6, squint=.3), pose, (.42, y, 0), -10); craft((1.0, y+.55, 0), (0, 0, -30), [], None); model('standing_chalkboard_01', (-.28, y-.05, 0), 6, height=1.22); chalk((-.28, y-.05, 0), 6); goat((-.98, y-.62, 0), 66, nod=-10, neck=2, turn=6, mouth=.6, n=120000); S((-.02, y, .88), az=2, el=4, dist=5.7, f=5.6)
def chalk(at, rot):
    m = Mat('chalk'); d = m.n('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (.85, .83, .76, 1); t = m.n('ShaderNodeBsdfTransparent'); x = m.n('ShaderNodeMixShader'); m.l(m.step(m.noise(.006, 5, .8), .36, .52), x.inputs[0]); m.l(t.outputs[0], x.inputs[1]); m.l(d.outputs[0], x.inputs[2]); m = m.done(x.outputs[0]); r = .0052; C_ = [[(-.15, .02), (-.15, -.24), (.13, -.24), (.13, .02), (-.15, .02)], [(-.15, .02), (-.12, .15), (-.01, .20), (.10, .15), (.13, .02)], [(.13, -.12), (.24, -.12)], [(.24, -.21), (.24, -.03)], [(-.27, -.12), (-.27, .12), (-.31, .06)], [(-.27, .12), (-.23, .06)], [(-.045+.045*math.cos(a), .085+.045*math.sin(a)) for a in [k*.449 for k in range(15)]], [(-.24, -.31), (.22, -.30)]]; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); sc = bpy.context.scene; tr = CO.Matrix.Translation(at) @ CO.Matrix.Rotation(math.radians(rot), 4, 'Z'); fw = (tr.to_3x3() @ V((0, 1, 0))).normalized()
    def on(a, b): ok, lo, *_ = sc.ray_cast(dg, tr @ V((a, -.8, b+CH)), fw, distance=2); return tuple(lo-fw*.002) if ok else tuple(tr @ V((a, -.2, b+CH)))
    fine = lambda p: [(p[i][0]+(p[i+1][0]-p[i][0])*k/5, p[i][1]+(p[i+1][1]-p[i][1])*k/5) for i in range(len(p)-1) for k in range(5)]+[p[-1]]; [SH.tube([on(a, b) for a, b in fine(p)], r, m) for p in C_]
CH = .82
def shot4():
    wellset(frame=False)
    def pose(h): arms(h, (.46, -.16, 1.78), (-.48, -.10, 1.74), (1, .3, .1), (-1, .3, .1), 8); head(h, -4, 14)
    craft((-.12, .36, 1.05), (6, 27, 0), [], rider(SCARE, pose, drop=.18)); goat((-1.50, .50, .47), 88, nod=30, neck=34, legs=(-26, -10, 24, 14), n=80000); [SH.tube([(-.55-.05*i, .3, .95+.22*i), (-.95-.05*i, .3, .90+.22*i)], .004, emit('#fff6d8', .0)) for i in range(0)]; S((-.42, .4, .72), az=0, el=5, dist=7.1); soak(WL, 0., **WELL)
def shot5():
    wellset()
    def pose(h): arms(h, (.36, -.02, RIM()+.02), (-.36, -.02, RIM()+.02), curl=30); head(h, 22, 6)
    craft((0, .40, WL-.50), (0, 4, 0), [], rider(dict(browup=.7, browin=.4, pucker=.45, eyewide=.4), pose, hidelegs=False), half=True); goat((.80, 1.62, .46), -22, nod=36, neck=30, n=80000); bubbles((0, .3, WL-1.05), (.7, .2, .4), 60, .004, .016, 5); S((.04, .4, -.72), el=7, dist=5.9); soak(WL, 0., **WELL)
def shot6():
    wellset(); z = -3.85
    def pose(h): arms(h, (.31, -.20, 1.50), (-.31, -.20, 1.50), curl=12); head(h, -4)
    craft((0, .74, z), (0, -7, 0), [querns(), dome()], rider(SCARE, pose)); goat((.62, 1.66, .44), -14, nod=40, neck=34, n=60000); bubbles((0, .7, z+2.3), (.42, .2, .95), 160, .006, .035, 6); rays((-.7, -.1, .6), WL, -5.2); area((0, -3.2, z+1.3), (0, .7, z+1.1), 80, 1., '#f2fff8'); S((0, .6, -1.95), el=3, dist=9.4); soak(WL, 0., **WELL)
def shot7():
    sky(rot=120); LM[0] = lining_mat(.4); o = PT.stones(-7.4, .45, RW, RW+.26, 11, .24, True); o.data.materials.clear(); o.data.materials.append(LM[0]); SH.lathe([(RW+.12, -7.4), (RW+.12, .4)], photo('brown_mud_02', .8, '#2e2a26', .02), seg=64); n = 48; pts = [(0, 0, WL)]+[((RW+.05)*k/12*math.cos(a), (RW+.05)*k/12*math.sin(a), WL+.01*math.sin(9*k+3*a)) for k in range(1, 13) for a in [math.tau*i/n for i in range(n)]]; F = [(0, 1+i, 1+(i+1) % n) for i in range(n)]+[(1+k*n+i, 1+(k+1)*n+i, 1+(k+1)*n+(i+1) % n, 1+k*n+(i+1) % n) for k in range(11) for i in range(n)]; surface((pts, F), net=1., netsize=.4)
    def pose(h): arms(h, (.33, -.14, RIM()+.05), (-.33, -.14, RIM()+.05), curl=40); head(h, -3)
    craft((0, .30, -6.95), (0, 0, 0), [querns(), dome()], rider(dict(browin=1., frown=.8, open=.25, eyewide=.5), pose)); goat((.05, 1.75, .42), 0, nod=40, neck=46, n=90000, scale=2.1); bubbles((.5, .2, -4.3), (.6, .6, 1.8), 70, .008, .045, 7); area((-.5, -1.15, -6.2), (0, .2, -5.5), 26, .4, '#e9fff8'); area((0, 0, -1.6), (0, .3, -7), 90, 1.6, '#c9fff0'); S((0, .30, -5.22), el=-39, dist=1.55, lens=17, f=8); soak(WL, None, near='#58c2b4', deep='#0a3f48', L=7.5, depth=6.)
def shot8():
    wellset(tree=()); z = -3.3
    def pose(h): arms(h, (.56-.22, -.16, 1.40), (-.20, -.24, 1.62), curl=8, cr=28); head(h, 8, 26)
    craft((0, .72, z), (0, 0, 0), [jars(.92), dome()], rider(dict(smile=.8, open=.1, browup=.4), pose)); [bubbles((a, .7, z+1.1), (.05, .05, .5), 40, .005, .018, 8) for a in (-.6, .6)]; rays((-.7, .5), WL, -5.2); area((0, -3., z+1.4), (0, .7, z+.9), 70, 1., '#f2fff8'); S((0, .6, z+.72), el=4, dist=4.7); soak(WL, 0., **WELL)
def shot9():
    wellset(tree=()); z = -2.95; pm = model('tire_pump', (0, -.24, DH-.30), 0, height=.50)
    def pose(h): arms(h, (.10, -.30, RIM()+.19), (-.10, -.30, RIM()+.19), (1, .2, -.1), (-1, .2, -.1), curl=55); head(h, 6, 0, 4)
    rb = solid('#17171a', .6); c = craft((0, .72, z), (0, 0, 0), [jars(.18), dome(), [SH.tube([(s*.05, -.22, DH-.10), (s*.20, -.32, DH+.02), (s*.42, -.20, DH+.06), (s*.60, -.02, DH-.06), (s*.60, 0, .70)], .013, rb) for s in (1, -1)]], rider(dict(smile=.7, open=.6, squint=.7, browdn=.3), pose)); pm.parent = c; [bubbles((a, .7, z-.05), (.16, .12, .34), 130, .008, .05, 9+i) for i, a in enumerate((-.6, .6))]; rays((-.7, .5), WL, -5.2); area((0, -3., z+1.4), (0, .7, z+.9), 70, 1., '#f2fff8'); S((0, .6, z+.72), el=4, dist=4.7); soak(WL, 0., **WELL)
def shot10():
    wellset(frame=False)
    def pose(h): arms(h, (.50, -.05, 1.84), (-.50, -.05, 1.84), (1, .3, .1), (-1, .3, .1), 10); head(h, -12)
    craft((.05, .55, 1.05), (0, -9, 0), [jars(0)], rider(JOY, pose, drop=.18)); q = random.Random(5); wt = watery('#d4eef0', .42); C_ = [SH.tube([(0, 0, WL-.1), (.04, 0, -.5), (-.02, 0, .3), (.05, 0, 1.0)], [.66, .52, .42, .36], wt)]+[SH.tube([(.30*math.cos(a), .25*math.sin(a), .55), (.55*math.cos(a), .45*math.sin(a), 1.0+.25*q.random()), (.80*math.cos(a), .6*math.sin(a), .85+.35*q.random())], [.12, .07, .015], wt) for a in [k*math.tau/13+q.uniform(-.2, .2) for k in range(13)]]; o = SH.fuse(C_, wt, soft=4, voxel=.03, name='jet'); t = bpy.data.textures.new('n', 'CLOUDS'); t.noise_scale = .16; t.noise_depth = 3; d = o.modifiers.new('s', 'SUBSURF'); d.levels = d.render_levels = 1; d = o.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = .20; o.location = (.02, .55, 0); o.visible_shadow = False
    spray((0, .5, .9), (1.7, .9, 1.4), 1100, .004, .022, 10); spray((0, .5, -.6), (1.4, .8, .9), 500, .004, .03, 11); goat((-1.60, .62, .46), 66, nod=-16, neck=-14, turn=12, mouth=.9, legs=(-10, 12, 6, -4), n=90000); S((-.05, .5, 1.0), el=2, dist=7.2); soak(WL, 0., **WELL)
def shot11():
    sky(rot=60); s_ = sea(0, 6.2, .07, L=15, wide=14, under=True); z = -2.75; fn = PT.fan(); fn.location = (.86, 0, .42); fn.rotation_euler = (0, math.radians(90), math.radians(-30)); fn.scale = (1.25,)*3; bs = []; wl = photo('wood_peeling_paint_weathered', 1.4, '#c9a26a', .001, rough=.5)
    for a, yy in ((62, -.40), (118, -.40)):
        b = PT.bat(); b.location = ((.20 if a > 90 else -.26), yy-.03, .40); b.rotation_euler = (math.radians(35), 0, math.radians(90-a)); b.scale = (1.3,)*3; bs.append(b); [c.data.materials.__setitem__(0, wl) for c in b.children if c.name.startswith('bat')]
    def pose(h): arms(h, (.33, -.22, 1.44), (-.24, -.34, 1.60), curl=30, cr=8); head(h, 0, -46)
    craft((.02, 1.3, z), (0, -5, 0), [fn, SH.cyl(.03, .5, solid('#8d9297', .3, 1), (.58, 0, .42), (0, 90, 0)), bs, dome()], rider(JOY, pose)); [bubbles((1.15+.24*i, 1.2, z+.42), (.16, .12, .10+.05*i), 60, .005, .022+.004*i, 11+i) for i in range(5)]; ty = model('old_tyre', (-.62, 1.1, -.13), 0); k_ = 1.22/max(ty['size']); ty.scale = (k_,)*3; ty.rotation_euler = (math.radians(86), 0, math.radians(20)); ty.location = (-.66-.21, 1.1+.57, .0); print('TYRE', [round(x*k_, 2) for x in ty['size']]); goat((-.62, 1.1, -.50), -52, nod=6, turn=-16, n=90000); hemp((-.60, 1.1, -.05), (.0, 1.3, z+1.66), .02, .010)
    [fish(*a) for a in (((-1.25, .8, z+.95), (0, 0, -72), .8, 0), ((-1.02, 1.0, z-.55), (0, 0, -82), .7, 1), ((1.05, .9, z-.75), (0, 0, 96), .8, 0), ((1.3, 2.2, z+1.6), (0, 0, 80), .9, 2), ((.85, 2.5, z+1.8), (0, 0, 84), .8, 2))]; rays((-2, -.6, 1), -.2, -6, 2.6, .3, 1., .05); area((-.8, -3.4, z+1.6), (0, 1.3, z+1), 60, 1., '#eefcff'); S((.1, 1.1, -1.95), el=3, dist=7.4); soak(**s_)
def deepset(L=11.): sky(rot=60, power=.7, sun=3.4); s_ = sea(-9, 15, .10, cut=False, floor=False, L=L, near='#2f8ba6', deep='#083350', wide=75, netsize=1.1); s_['depth'] = 12.; s_['level'] = .6; [m.__setitem__('dry', False) for m in bpy.data.materials if m.name.startswith('skin') and m.get('dry')]; return s_
def shot12():
    s_ = deepset(); z = -6.6
    def pose(h): arms(h, (.27, -.10, 1.62), (-.27, -.10, 1.62), curl=6); head(h, 6)
    craft((0, 1.3, z), (0, 3, 0), [dome()], rider(dict(open=.5, browin=1., browup=.4, eyewide=1., frown=.6), pose, drop=.33, hidelegs=True), crush=1.15); w = watery(); [elephant((a, 1.35, z+b), (0, c, r), h, w) for a, b, c, r, h in ((.02, 1.66, 0, 28, 1.05), (.0, 2.66, 4, -32, .92), (.05, 3.54, -4, 24, .78))]; bubbles((0, 1., z+1.2), (1.6, .4, 1.4), 90, .006, .035, 12); snow((0, 0, z+2), 260); area((-1.6, -3.6, z+3.4), (0, 1.3, z+1.4), 260, 1.6, '#e6f4ff'); area((.5, -.6, z+1.5), (0, 1.3, z+1.25), 26, .5, '#ffe6c8'); S((0, 1.2, z+2.05), el=1, dist=7.4); soak(**s_)
def snow(c, n): q = random.Random(9); m = solid('#b9c9c4', .9, 0, 0, 0); b = SH.ball(1, m, seg=8); me = b.data; bpy.data.objects.remove(b); [(setattr(o := link(bpy.data.objects.new('sn', me)), 'location', (c[0]+q.uniform(-2.4, 2.4), c[1]+q.uniform(-2.5, 6), c[2]+q.uniform(-4, 4))), setattr(o, 'scale', (q.uniform(.0015, .005),)*3)) for _ in range(n)]
def shot13():
    s_ = deepset(); z = -6.0; h = rider(dict(smile=1., open=.35, squint=.35, browup=.3), lambda h: (arms(h, (.30, -.24, 1.06), (-.30, -.34, 1.34), curl=30, cr=24), head(h, 0, 0, 5)), drop=.42, hidelegs=False); g = group(steelball()+[h], name='ball'); h.location = (0, .12, -1.36); g.location = (0, 1.5, z); w = watery(); [elephant((a, 1.5, z+b), (0, c, r), hh, w) for a, b, c, r, hh in ((.02, .97, 0, 28, 1.10), (.0, 2.02, 4, -32, .95), (.05, 2.92, -4, 24, .80))]; bubbles((0, 1., z+.4), (2.2, .4, 1.8), 60, .006, .03, 12); snow((0, 0, z+2), 260); a = area((0, .95, z+.45), (0, 1.55, z+.1), 34, .3, '#ffdcae'); area((-1.6, -3.6, z+3.), (0, 1.3, z+.6), 190, 1.6, '#eef6ff'); S((0, 1.2, z+1.05), el=1, dist=7.4); soak(**s_)
def shot14():
    sky(rot=60); s_ = sea(0, 8.5, .09, L=22, wide=16, under=True); s_['near'] = '#45a9b8'; z = -2.9; k = 1.0; ts = PT.trucksub(); ts.location = (-.10, 2.3, z); ts.rotation_euler.z = math.radians(-9); [o.data.materials.__setitem__(i, truckpaint(o.data.materials[i])) for o in ts.children if o.type == 'MESH' for i in range(len(o.data.materials)) if o.name.startswith(('hull', 'tower', 'plate', 'box'))]
    h = stand(JOY, lambda h: (arms(h, (.30, -.20, 1.10), (-.42, -.24, 1.62), curl=30, cr=6), head(h, 0, 4)), (-.72, 1.92, z-.80), 4); h.rig.scale = (.85,)*3; [bpy.data.objects.remove(c) for c in list(ts.children) if c.name.startswith('ball') and c.location.x < -1.7]; goat((.93, 1.86, z-.62), 8, nod=0, scale=.92, n=70000); bubbles((2.75, 1.6, z), (.6, .4, .5), 160, .01, .06, 14)
    [fish((a, .9, z+b), (0, 0, r), s, kd) for a, b, r, s, kd in ((-1.75, 1.8, -75, 1.2, 0), (-1.45, 2.15, -80, .9, 0), (1.65, -2.0, 85, 1.1, 1), (1.4, 2.0, -70, 1.1, 1), (-1.6, -2.2, 80, 1.0, 2))]; rays((-3, -1, 1, 2.6), -.2, -8, 3.4, .4, 1.2, .05); area((-2, -4.5, z+2.5), (0, 1.6, z), 260, 2., '#fff6e6'); area((-.6, 1.45, z+.72), (-.72, 1.95, z), 11, .3, '#ffdcae'); area((.95, 1.45, z+.45), (.92, 1.9, z+.1), 9, .2, '#ffdcae'); S((0, 1.6, z+.35), el=3, dist=10.8); soak(**s_)
TP = {}
def truckpaint(m, old=False):
    k = m.get('col', '#d0c8b8'); c = lin(k)
    if k not in TP: TP[k] = paintplate({'#ff6a13': '#c95a1c', '#d11f3a': '#8f1f26', '#0f8f4d': '#1d6b43', '#ffd023': '#d3a21f'}.get(k, k), 1.4, **(dict(age=1.) if old else {}))
    return TP[k]
def cabin(z, R=.56):
    """Round window in the painted hull, the room behind it."""
    wall = paintplate('#c8561f', 1.2, (.9, .74), (0, 1)); hl = SH.lathe([(R, -.16), (R, .0), (R+.02, .01), (4, .01), (4, -.02), (R+.02, -.16)], wall, (0, 0, z), (90, 0, 0), seg=128, name='wall'); br = solid('#a87a34', .36, .55, .2, .5); SH.ring(R+.055, .052, br, (0, -.035, z), (90, 0, 0)); [SH.cyl(.024, .035, br, ((R+.055)*math.cos(a), -.10, z+(R+.055)*math.sin(a)), (90, 0, 0)) for a in [k*math.tau/16+.1 for k in range(16)]]; [SH.ball(.018, wall, (x_, .0, z+s*.93)) for s in (1, -1) for x_ in [-1.2+.12*k for k in range(21)]]
    p = SH.lathe([(R, 0), (R*.8, .055), (R*.45, .085), (.001, .095)], glass('#fbffff', 1.35, 0, .06, .0, .85), (0, -.02, z), (90, 0, 0)); p.visible_shadow = False; ins = photo('metal_plate_02', 1.1, '#8f9a8c', .004, rough=.5); PT.box((3, .05, 3), ins, (0, 1.75, z)); cu = solid('#b06a3f', .28, 1, 0, .4); [SH.tube([(-1.4, 1.62, z+b), (.35, 1.62, z+b), (.42, 1.62, z+b+.06), (.42, 1.62, z+1.2)], .032, cu) for b in (.22, .33)]
    for a, b in ((-.34, .02), (.30, -.12)): SH.cyl(.10, .05, br, (a, 1.58, z+b), (90, 0, 0)); SH.cyl(.085, .055, solid('#efe9d8', .4), (a, 1.575, z+b), (90, 0, 0)); PT.box((.008, .008, .065), solid('#8f1a1a', .4), (a+.012, 1.54, z+b+.02), (0, 35, 0), bev=0)
    SH.ring(.10, .014, solid('#b3282a', .35, 0, .3), (.46, .22, z+.02), (90, 0, 0)); [SH.tube([(.46, .22, z+.02), (.46+.10*math.cos(a), .22, z+.02+.10*math.sin(a))], .009, solid('#b3282a', .35, 0, .3)) for a in (.5, 2.6, 4.7)]; SH.cyl(.02, .16, br, (.46, .14, z+.02), (90, 0, 0))
def shot15():
    sky(rot=60, power=.8); s_ = sea(-9, 15, .10, cut=False, floor=False, L=16., near='#3a9fb0', deep='#063246', netsize=.7); z = -4.; cabin(z)
    h = stand(dict(pucker=.35, browin=.9, browup=.5, blink=.25, open=.25), lambda h: (HU.reach(h, 'Left', (.38, -.34, 1.50), (1, .1, -.8)), HU.aim(h, 'RightArm', (-.35, -.05, -1)), HU.fingers(h, 'Left', 60), head(h, 2, 14, 3)), (.12, .44, z-1.50), 0); sweat(h); goat((-.29, .74, z-.88), 12, nod=2, turn=8, mouth=.25, n=120000)
    a = area((.25, .55, z+.62), (.05, .42, z), 15, .25, '#ffce94'); area((-.35, .30, z+.42), (-.05, .55, z), 7, .2, '#ffe0b8'); area((-.6, 1.2, z+.5), (.2, 1.7, z), 26, .3, '#ffd9a8'); area((-1., -2.6, z+1.2), (0, 0, z), 60, 1.2, '#e6f8ff'); [fish((a, -.42, z+b), (0, 0, r), s, kd) for a, b, r, s, kd in ((-.41, -.76, 62, .80, 0), (.42, -.82, -58, .84, 0), (-.40, .82, 66, .72, 1), (.40, .87, -62, .74, 2))]
    wd = photo('wood_peeling_paint_weathered', .9, '#c9a878', .002); nb = group([PT.box((.46, .022, .20), wd, bev=.006), PT.text('नको!', .125, photo('wood_peeling_paint_weathered', .4, '#8f1a18', .001), (0, -.0125, 0), depth=.02, bev=0)], name='board'); nb.location = (.0, -.44, z-.74); nb.rotation_euler.y = math.radians(-4); bubbles((0, -.35, z+1.0), (.9, .2, .5), 50, .005, .025, 15); S((0, 0, z), el=0, dist=3.35, f=6.3, focus=(0, .1, z)); soak(**s_)
def sweat(h):
    """Drops on the forehead and cheeks."""
    e = h.eye; w = solidwater('#ffffff', 0); hb = h.skin; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); ev = hb.evaluated_get(dg); q = random.Random(3); bpy.context.view_layer.update(); hd = h.rig.matrix_world @ h.rig.pose.bones[h.mx+'Head'].matrix; rest = h.rig.data.bones[h.mx+'Head'].matrix_local; inv = ev.matrix_world.inverted()
    for _ in range(34):
        a, b = q.uniform(-.062, .062), q.choice((q.uniform(.035, .075), q.uniform(-.06, -.01))); p0 = hd @ rest.inverted() @ V((a, e[1]-.25, e[2]+b)); p1 = hd @ rest.inverted() @ V((a, e[1]+.1, e[2]+b)); o_ = inv @ p0; d_ = (inv @ p1-o_).normalized(); ok, lo, no, _i = ev.ray_cast(o_, d_, distance=.4)
        if ok: r = q.uniform(.0013, .0030); b_ = SH.ball((r, r*.7, r*1.4), w, tuple(ev.matrix_world @ lo), seg=16); b_.visible_shadow = False
import cProfile, pstats; PR = cProfile.Profile() if os.environ.get('PROF') and __name__ == '__main__' else None; PR and PR.enable()
if __name__ == '__main__': globals()[f'shot{N}'](); PR and (PR.disable(), pstats.Stats(PR).sort_stats('cumtime').print_stats(22)); print('BUILD', N, round(time.time()-T0, 1)); finish(N)
