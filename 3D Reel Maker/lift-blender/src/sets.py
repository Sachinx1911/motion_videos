from craft import *
T = lambda n: os.path.join(HERE, 'tex', n)
CW, CD, CH = .72, 1.55, 2.4; MW, MH, MY = 1.12, 1.7, 1.25
def pic(parent, w, h, img, x, y, z, rx=0, ry=0, rep=(1, 1), rough=.5, emit=0, coat=0, bumps=()):
    """picture on a board that faces +z"""
    v = [P(-w/2, -h/2, 0), P(w/2, -h/2, 0), P(w/2, h/2, 0), P(-w/2, h/2, 0)]; o = mesh('pic', v, [(0, 1, 2, 3)], mat('#fff', rough, img=T(img), emit=emit, coat=coat, var=0 if emit else .05, bumps=bumps), parent, False, uv=[(0, 0), (rep[0], 0), (rep[0], rep[1]), (0, rep[1])]); o.location = P(x, y, z); o.rotation_euler = Rj(rx, ry, 0).to_euler(); return o
def flutes(parent, x0, x1, y0, y1, z, m, r=.026):
    n = int((x1-x0)/(r*2.15)); o = cyl(parent, r, y1-y0, m, x0+r*1.05, (y0+y1)/2, z, seg=14); q = o.modifiers.new('a', 'ARRAY'); q.count = n; q.use_relative_offset = False; q.use_constant_offset = True; q.constant_offset_displace = ((x1-x0-r*2.1)/(n-1), 0, 0); return o
def plant(parent, x, z, s=1, y=0, seed=1):
    g = empty('plant', parent, (x, y, z)); g.scale = (s,)*3; r = random.Random(seed); pot = mat('#b9583a', .8, bumps=(('noise', 30, .5),)); lathe(g, smooth_prof([(.02, 0), (.12, 0), (.17, .13), (.165, .24), (.15, .28), (.185, .30), (.185, .325), (.15, .325), (.14, .27), (.02, .27)], 40), pot)
    for k in range(18): a = 2*pi*k/18; ball(g, .010, clay('#fbf1dc'), .172*math.sin(a), .19, .172*math.cos(a), seg=10)
    leaf = [mat(c, .55, sss=.05, bumps=(('noise', 30, .4),), var=.14) for c in ('#3f8a45', '#2c6b3c', '#5da04e')]
    for i in range(24):
        yaw = i*2.4; pit = .12+r.random()*.85; L = .42+r.random()*.38; v = []; n = 14
        for k in range(n+1):
            u = k/n; w = .075*math.sin(pi*min(1, u*1.02))**.8*(1.2-u*.4)*(L/.5); bend = pit+u*u*.9
            rr = L*u*math.sin(pit+u*.55); hh = L*u*math.cos(pit+u*.6)
            for j in (-1, 0, 1): xx = j*w; v.append((xx*math.cos(yaw)+rr*math.sin(yaw), .27+hh-abs(j)*w*.35, -xx*math.sin(yaw)+rr*math.cos(yaw)))
        f = [(q*3+j, q*3+j+1, q*3+j+4, q*3+j+3) for q in range(n) for j in (0, 1)]; o = mesh('leaf', [P(*a) for a in v], f, leaf[i % 3], g); o.modifiers.new('s', 'SOLIDIFY').thickness = .004
    return g
class Lift:
    def __init__(s):
        s.c = coll('LIFT'); CUR[0] = s.c; R = s.root = empty('lift'); G = lambda n: empty(n, R); s.cabL, s.cabR, s.cabT, s.facR, s.lobR, s.lobT, s.far = [G(n) for n in ('cabL', 'cabR', 'cabT', 'facR', 'lobR', 'lobT', 'far')]
        teak = woodm('#a8632f', '#5e2f14'); teakx = woodm('#a8632f', '#5e2f14', axis='x'); teaky = woodm('#a8632f', '#5e2f14', axis='y'); dkw = woodm('#6d3a1d', '#3a1c0c'); br = brass(); cream = paint('#f3dfba', .6, '#dcc08e'); peach = mat('#efbf8d', .75, bumps=(('noise', 16, .35), ('noise', 90, .2)), var=.07, wear=('#e2a873', 5, .70)); green = mat('#1c6a5c', .28, coat=.5, bumps=(('noise', 18, .15),), var=.10); s.br = br
        # cabin
        fl = pic(R, CW*2, CD, 'check.png', 0, 0, -CD/2, rx=-pi/2, rep=(1.4, 1.5), rough=.35, coat=.2); box(R, CW*2, .06, CD, dkw, 0, -.033, -CD/2, .002)
        panel = paint('#ead9b4', .5, '#cfae76'); box(R, CW*2+.1, CH, .06, panel, 0, CH/2, -CD-.03, .003)
        for g, sd in ((s.cabL, -1), (s.cabR, 1)):
            box(g, .06, CH, CD, panel, sd*(CW+.03), CH/2, -CD/2, .003); box(g, .02, .88, CD-.04, teaky, sd*(CW-.008), .46, -CD/2, .004)
            for k in range(3): z = -.27-k*.5; [box(g, .016, .60 if vert else .03, .03 if vert else .40, dkw, sd*(CW-.024), .47+(0 if vert else o), z+(o if vert else 0), .005) for vert, o in ((1, -.2), (1, .2), (0, -.29), (0, .29))]
            box(g, .03, .03, CD-.03, br, sd*(CW-.016), .915, -CD/2, .008); cyl(g, .019, CD-.35, br, sd*(CW-.075), 1.02, -CD/2, rx=pi/2)
            for z in (-.3, -1.25): cyl(g, .012, .07, br, sd*(CW-.04), 1.02, z, rz=pi/2); ball(g, .027, br, sd*(CW-.075), 1.02, z)
            for z in (-.03, -CD+.02): box(g, .03, CH, .035, br, sd*(CW-.012), CH/2, z, .008)
            for y in (1.98, 2.06): box(g, .014, .018, CD-.05, br, sd*(CW-.006), y, -CD/2, .004)
        box(s.cabR, .02, .58, .2, br, CW-.012, 1.42, -.32, .008)
        for i in range(8): c = cyl(s.cabR, .026, .018, mat('#fff3d6', .4, emit=2.5 if i == 5 else .0, var=0), CW-.028, 1.24+(i//2)*.092, -.275-(i % 2)*.09, rz=pi/2)
        box(s.cabT, CW*2, .05, CD, teak, 0, CH+.02, -CD/2, .003); lamp = mat('#ffe6b8', .5, emit=2.6, var=0); s.lamp = lamp
        for r_, m_, y in ((.50, br, -.012), (.44, dkw, -.02), (.40, lamp, -.032)): cyl(s.cabT, r_, .03, m_, 0, CH+y, -CD/2, seg=8 if m_ is not lamp else 8, ry=pi/8)
        # facade
        def fac(g, x0, x1, y0, y1, m=peach): box(g, x1-x0, y1-y0, .3, m, (x0+x1)/2, (y0+y1)/2, .15, .003)
        fac(R, -3.6, -.5, 0, 3.1); fac(s.facR, .5, 3.6, 0, 3.1); fac(s.lobT, -.5, .5, 2.12, 3.1)
        for g, sd in ((R, -1), (s.facR, 1)):
            for w, d, m, off in ((.10, .10, teak, .05), (.035, .13, br, .115), (.09, .07, dkw, .175), (.02, .09, br, .23)): box(g, w, 2.12+off+w/2, d, m, sd*(.5+off), (2.12+off+w/2)/2, .3+d/2-.01, .008)
            x0, x1 = sorted((sd*.76, sd*3.6)); flutes(g, x0, x1, .10, 1.0, .305, green); box(g, 2.84, .10, .06, dkw, sd*2.18, .05, .32, .01); box(g, 2.84, .045, .07, teakx, sd*2.18, 1.02, .325, .012); box(g, 2.84, .014, .08, br, sd*2.18, 1.052, .325, .004)
        for w, d, m, off in ((.10, .10, teakx, .05), (.035, .13, br, .115), (.09, .07, dkw, .175), (.02, .09, br, .23)): box(s.lobT, 1+2*off+w, w, d, m, 0, 2.12+off, .3+d/2-.01, .008)
        pic(s.lobT, 7.2, .42, 'warli.png', 0, 2.90, .312, rep=(1.7, 1), rough=.8); box(s.lobT, 7.2, .02, .03, br, 0, 2.68, .315, .005)
        # floor dial
        dl = s.dial = empty('dial', s.lobT, (0, 2.40, .34)); en = clay('#fff6df', .3)
        half = lambda r_, z, m: mesh('half', [P(0, 0, z)]+[P(r_*math.cos(pi*i/40), r_*math.sin(pi*i/40), z) for i in range(41)], [(0, i, i+1) for i in range(1, 41)], m, dl, False).modifiers.new('s', 'SOLIDIFY')
        half(.255, .012, br).thickness = .03; half(.225, .022, en).thickness = .014; box(dl, .54, .035, .05, br, 0, -.012, .01, .008)
        for i in range(9): a = pi-pi*(i+.5)/9; text3(dl, str(i+1), .062, .003, mat('#3a1c0c', .5), .175*math.cos(a), .175*math.sin(a)+.004, .032)
        s.hand = empty('hand', dl, (0, 0, .045)); box(s.hand, .016, .155, .008, mat('#b8321f', .4), 0, .07, 0, .004); ball(s.hand, .022, br, 0, 0, .004)
        # doors
        s.doors = []; dm = mat('#e2b765', .42, .85, bumps=(('brush', 90, .4), ('noise', 6, .05)), var=.08)
        for sd in (-1, 1):
            g = empty('door', R); box(g, .5, 2.12, .04, dm, 0, 1.06, .13, .004); ix = -sd*.25
            for r_ in (.10, .17, .24, .31, .38, .45): tube(g, [(ix+sd*r_*math.cos(a), 1.30+r_*math.sin(a), .152) for a in (-pi/2+pi*k/16 for k in range(17))], .008, br)
            for k in range(5): a = -pi/2+pi*(k+.5)/5; box(g, .012, .30, .012, br, ix+sd*.29*math.cos(a), 1.30+.29*math.sin(a), .152, .004, rz=sd*(a-pi/2) if sd > 0 else -(a-pi/2))
            for k in range(6): h = .62-k*.07; box(g, .014, h, .012, br, ix+sd*(.05+k*.075), .10+h/2, .152, .004); h2 = .22-k*.02; box(g, .014, h2, .012, br, ix+sd*(.05+k*.075), 2.06-h2/2, .152, .004)
            box(g, .012, 2.1, .05, dkw, -sd*.246, 1.06, .13, .002); s.doors.append(g)
        box(R, 1.0, .014, .34, br, 0, .003, .14, .004)
        box(s.facR, .13, .22, .02, br, .92, 1.27, .31, .01); cyl(s.facR, .032, .03, mat('#ffb347', .4, emit=3, var=0), .92, 1.27, .325, rx=pi/2)
        # lobby
        pic(R, 7.2, 6.2, 'tile.png', 0, 0, 3.1, rx=-pi/2, rep=(14, 12), rough=.22, coat=.35, bumps=(('noise', 7, .12),)); s.ext = pic(R, 9*7.2/14, 3.1, 'tile.png', -3.6+12.5*7.2/14, -.002, -1.55, rx=-pi/2, rep=(9, 6), rough=.22, coat=.35)
        for g, sd in ((R, -1), (s.lobR, 1)): box(g, .1, 3.1, 6.2, cream, sd*3.6, 1.55, 3.1, .003); box(g, .12, .95, 6.2, green, sd*3.58, .48, 3.1, .01); box(g, .14, .05, 6.2, teaky, sd*3.57, .98, 3.1, .01)
        box(s.far, 7.2, 3.1, .1, cream, 0, 1.55, 6.25, .003); box(s.far, 7.2, .50, .06, green, 0, .25, 6.19, .01)
        for x in (-2.15, 0, 2.15):
            pic(s.far, 1.7, 2.1, 'skyline.png', x, 1.65, 6.17, ry=pi, emit=.75, rep=(.8, 1)); [box(s.far, .05, 2.2, .07, teak, x+d, 1.65, 6.13, .01) for d in (-.86, -.3, .3, .86)]; [box(s.far, 1.78, .05, .07, teakx, x, y, 6.13, .01) for y in (.58, 2.1, 2.72)]
        box(s.lobT, 7.2, .1, 6.2, cream, 0, 3.17, 3.1, .003)
        for z in (1.9, 4.4):
            for r_, m_, y in ((.42, br, 3.09), (.36, lamp, 3.05), (.20, br, 3.02), (.16, lamp, 2.99)): cyl(s.lobT, r_, .05, m_, 0, y, z, bev=.015)
        rug = mat('#b23a2c', .95, sheen=.5, bumps=(('weave', 40, .8),)); rug2 = mat('#e9c98a', .95, sheen=.5, bumps=(('weave', 40, .8),)); box(R, 1.5, .02, 2.0, rug, 0, .008, 1.78, .008); box(R, 1.30, .022, 1.80, rug2, 0, .009, 1.78, .006); box(R, 1.16, .024, 1.66, rug, 0, .010, 1.78, .006)
        for sd in (-1, 1): f = cyl(R, .007, .06, rug2, -.735, .012, 1.78+sd*1.02, rx=pi/2, seg=8); q = f.modifiers.new('a', 'ARRAY'); q.count = 50; q.use_relative_offset = False; q.use_constant_offset = True; q.constant_offset_displace = (.03, 0, 0)
        plant(R, -1.22, .78, 1.05, seed=2); plant(s.facR, 1.62, .78, .95, seed=5); plant(R, -2.9, 5.5, 1.5, seed=7); plant(s.lobR, 2.9, 5.5, 1.4, seed=8)
        # clock
        k = s.clock = empty('clock', s.facR, (1.45, 1.95, .31)); cyl(k, .25, .06, teak, 0, 0, .03, rx=pi/2, seg=8, ry=pi/8, bev=.012); cyl(k, .225, .06, br, 0, 0, .04, rx=pi/2, bev=.012); cyl(k, .20, .02, en, 0, 0, .064, rx=pi/2, seg=64); ink = mat('#2b1a12', .4)
        for i in range(12): a = i*pi/6; text3(k, str(i or 12), .046, .002, ink, .163*math.sin(a), .163*math.cos(a), .077)
        for i in range(60): a = i*pi/30; box(k, .003, .010 if i % 5 else .0, .003, ink, .190*math.sin(a), .190*math.cos(a), .075, 0, rz=-a) if i % 5 else None
        s.hH = empty('hh', k, (0, 0, .082)); box(s.hH, .016, .105, .005, ink, 0, .042, 0, .003); s.hM = empty('hm', k, (0, 0, .09)); box(s.hM, .010, .155, .005, ink, 0, .062, 0, .003); ball(k, .014, br, 0, 0, .092)
        # mirror
        m = s.mir = empty('mirror', R, (0, MY, -CD+.02)); g = bpy.data.materials.new('mirror'); g.use_nodes = True; b = g.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (.93, .95, .94, 1); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = 0; s.glass = mesh('glass', [P(-MW/2, -MH/2, .012), P(MW/2, -MH/2, .012), P(MW/2, MH/2, .012), P(-MW/2, MH/2, .012)], [(0, 1, 2, 3)], g, m, False); box(m, MW, MH, .012, dkw, 0, 0, 0, .002)
        for sd in (-1, 1): box(m, .045, MH+.09, .035, br, sd*(MW/2+.02), 0, .008, .012); box(m, MW, .045, .035, br, 0, sd*(MH/2+.02), .008, .012); box(m, .02, MH, .03, teak, sd*(MW/2-.006), 0, .016, .006); box(m, MW, .02, .03, teakx, 0, sd*(MH/2-.006), .016, .006)
        for sx in (-1, 1):
            for sy in (-1, 1): [cyl(m, q, .02, br, sx*(MW/2+.012), sy*(MH/2+.012), .022+.006*i, rx=pi/2, bev=.006) for i, q in enumerate((.055, .036, .018))]
        s.wheelchair(); s.props(); s.lights(); CUR[0] = None
    def wheelchair(s):
        w = s.wc = empty('wc', s.root); fm = mat('#2f78b8', .3, coat=.6, var=.05); cu = mat('#7a3a24', .5, coat=.2, bumps=(('noise', 50, .5),)); ru = mat('#262322', .8, bumps=(('noise', 40, .4),)); st = mat('#cfd3d2', .25, 1); s.wheels = []; s.cast = []
        for sd in (-1, 1):
            h = empty('hub', w, (sd*.27, .29, -.05)); s.wheels.append(h); torus(h, .265, .022, ru, 0, 0, 0, rz=pi/2); torus(h, .243, .010, st, 0, 0, 0, rz=pi/2); torus(h, .225, .009, brass(), sd*.042, 0, 0, rz=pi/2)
            for i in range(12): cyl(h, .0035, .48, st, 0, 0, 0, rx=i*pi/12, seg=8)
            cyl(h, .032, .07, fm, 0, 0, 0, rz=pi/2)
            for pts, r in (([(sd*.22, .98, -.29), (sd*.22, .9, -.24), (sd*.22, .5, -.2), (sd*.22, .29, -.12)], .014), ([(sd*.22, .46, -.2), (sd*.22, .46, .05), (sd*.22, .45, .18), (sd*.2, .36, .27), (sd*.17, .14, .36)], .014), ([(sd*.22, .29, -.1), (sd*.22, .2, .12), (sd*.22, .2, .26)], .012), ([(sd*.235, .67, .05), (sd*.235, .6, .08), (sd*.23, .46, .08)], .011)): tube(w, pts, r, fm)
            cyl(w, .019, .11, ru, sd*.22, .975, -.33, rx=pi/2); box(w, .05, .032, .25, cu, sd*.235, .68, -.05, .014)
            c = empty('caster', w, (sd*.22, .075, .26)); s.cast.append(c); cyl(c, .07, .035, ru, 0, 0, 0, rz=pi/2, bev=.012); cyl(c, .04, .04, st, 0, 0, 0, rz=pi/2); box(w, .05, .05, .03, fm, sd*.22, .175, .26, .01); box(w, .13, .016, .15, fm, sd*.085, .105, .39, .006)
        box(w, .42, .06, .42, cu, 0, .47, -.01, .025, 5); box(w, .42, .38, .04, cu, 0, .72, -.235, .018, 5)
    def wcput(s, x, z, ry, roll, who):
        s.vis(s.wc, True); s.wc.location = P(x, 0, z); s.wc.rotation_euler = Rj(0, ry, 0).to_euler()
        for h in s.wheels: h.rotation_euler = Rj(roll/.265, 0, 0).to_euler()
        for h in s.cast: h.rotation_euler = Rj(roll/.07, 0, 0).to_euler()
        who.at(x-.09*math.sin(ry), z-.09*math.cos(ry), ry, -.175)
    def props(s):
        g = s.bag = empty('suitcase', s.root); o = mat('#d8622c', .45, coat=.3, bumps=(('noise', 60, .4),)); d = mat('#7a3218', .5, bumps=(('noise', 60, .4),)); box(g, .38, .5, .2, o, 0, .31, 0, .045, 5)
        for x in (-.11, .11): box(g, .035, .51, .21, d, x, .31, 0, .01); box(g, .04, .035, .012, brass(), x, .38, .105, .004)
        for x in (-.14, .14):
            for z in (-.06, .06): ball(g, .03, mat('#262322', .8), x, .03, z)
        tube(g, [(-.08, .55, -.05), (-.08, .72, -.05), (-.07, .79, -.05), (.07, .79, -.05), (.08, .72, -.05), (.08, .55, -.05)], .011, brass()); s.bag2 = g
        red = mat('#e8261a', .7, sheen=.3, emit=.55, bumps=(('yarn', 90, .8),), var=0); s.ring = empty('ring', s.root, (0, .03, -CD/2)); n = 90; v = torus(s.ring, .86, .017, red, 0, 0, 0, seg=120)
        s.hits = []
        for sd in (-1, 1):
            e = empty('hit', s.root, (sd*(CW-.10), .30, -CD/2)); s.hits.append(e); [box(e, .026, .15, .026, mat('#ffcf3a', .6, emit=1.2, var=0), -sd*.10*math.cos(a), .06, .15*math.sin(a), .008, rz=sd*.9*math.cos(a), rx=.9*math.sin(a)) for a in (-1.0, 0, 1.0)]
        gr = mat('#2fd06e', .3, emit=1.1, coat=.5, var=0); s.beads = [ball(s.root, .024, gr, 0, 0, 0, seg=16) for _ in range(30)]
        sm = bpy.data.materials.new('shine'); sm.use_nodes = True; s.shine = None
    def lights(s):
        s.key = area('#ffe9cd', 260, 1.5, (2.5, 2.9, 4.2), (-.2, .7, .3)); s.fill = area('#cfe8ff', 130, 2.6, (-2.6, 2.4, 4.8), (0, 1, .5)); s.cab = area('#ffeccf', 30, .7, (0, 2.32, -.78), (0, 0, -.78)); s.cabf = area('#fff3e2', 9, .8, (0, 1.9, -.05), (0, 1.1, -1.5)); s.front = area('#fff4e4', 9, .8, (0, 1.75, -1.46), (0, 1.25, 0))
        l = bpy.data.lights.new('spot', 'SPOT'); l.color = lin('#ffd89c')[:3]; l.spot_size = .75; l.spot_blend = .5; l.shadow_soft_size = .12; s.spot = bpy.data.objects.new('spot', l); link(s.spot); s.base = dict(key=260, fill=130, cab=30, cabf=9, front=9)
    def vis(s, o, v):
        for x in [o]+list(o.children_recursive):
            if x.type != 'EMPTY': x.hide_render = not v
    def door(s, o):
        for g, sd in zip(s.doors, (-1, 1)): g.location = P(sd*(.25+.5*o), 0, 0)
    def dim(s, k, world):
        for n, e in s.base.items(): getattr(s, n).data.energy = e*k
        world.node_tree.nodes['Background'].inputs[1].default_value = .45*k+.02; s.lamp.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 2.6*k
    def reset(s, world):
        for g in (s.cabL, s.cabR, s.cabT, s.facR, s.lobR, s.lobT, s.far, s.mir): s.vis(g, True)
        for g in [s.wc, s.bag, s.ring, s.ext]+s.hits+s.beads: s.vis(g, False)
        s.mir.location = P(0, MY, -CD+.02); s.mir.rotation_euler = (0, 0, 0); s.mir.scale = (1, 1, 1); s.bag.location = P(.6, 0, 1.55); s.bag.rotation_euler = Rj(0, .3, 0).to_euler(); s.door(1); s.dialset(5); s.time(-1.2, -5.2); s.spot.data.energy = 0; s.dim(1, world)
    def dialset(s, f): s.hand.rotation_euler = Rj(0, 0, pi/2-pi*(f-.5)/9).to_euler()
    def time(s, m, h): s.hM.rotation_euler = Rj(0, 0, m).to_euler(); s.hH.rotation_euler = Rj(0, 0, h).to_euler()
    def aim(s, p, q, e): s.spot.location = P(*p); s.spot.rotation_euler = (P(*q)-P(*p)).to_track_quat('-Z', 'Y').to_euler(); s.spot.data.energy = e
    def sight(s, e, b, u, t):
        mz = -CD+.04; d1 = e.z-mz; d2 = b.z-mz; k = d1/(d1+d2); m = Vector((e.x+(b.x-e.x)*k, e.y+(b.y-e.y)*k, mz)); l1 = (m-e).length; l2 = (b-m).length; n = len(s.beads)
        for i, o in enumerate(s.beads):
            q = ((i+(t*3) % 1)/n)*(l1+l2); on = q < u*(l1+l2) and q > .16; o.hide_render = not on; p = e.lerp(m, q/l1) if q < l1 else m.lerp(b, (q-l1)/l2); o.location = P(*p)
# ================= city of painted wood, felt and cotton =================
class City:
    X = 200
    def __init__(s):
        s.c = coll('CITY'); CUR[0] = s.c; R = s.root = empty('city', None, (s.X, 0, 0)); br = brass(); r = random.Random(21); s.tw = []
        felt = lambda c: mat(c, .95, sheen=.6, bumps=(('noise', 5, .5), ('noise', 40, .5)), var=.12, vscale=3)
        box(R, 160, .2, 160, felt('#c9a878'), 0, -.1, 0, 0); box(R, 160, .08, 5.4, felt('#4d4a4c'), 0, .02, 1.2, .03); [box(R, 160, .16, 1.9, mat('#eadbbd', .8, bumps=(('noise', 6, .4),)), 0, .04, z, .06) for z in (-2.7, 5.1)]
        th = mat('#fff6e2', .8, bumps=(('yarn', 60, .8),)); d = box(R, 1.1, .07, .15, th, -40, .07, 1.2, .03); q = d.modifiers.new('a', 'ARRAY'); q.count = 45; q.use_relative_offset = False; q.use_constant_offset = True; q.constant_offset_displace = (2, 0, 0)
        cols = ['#f2b38a', '#8fc7b5', '#f5d68a', '#e98a72', '#f6e6c8', '#8db9cf', '#d9a0a0']; pm = [mat(c, .7, bumps=(('noise', 2.2, .3), ('noise', 14, .25)), var=.07, vscale=1.2, wear=('#fff3dc', 1.6, .74)) for c in cols]; trim = mat('#fff3da', .65, bumps=(('noise', 8, .3),)); lit = mat('#ffcf7a', .5, emit=1.7, var=0); unl = mat('#3d6474', .18, coat=.6, var=.15); tank = mat('#2a2a2c', .5)
        def tower(x, z, w, d, h, m, t0, steps=1):
            g = empty('b', R, (x, 0, z)); s.tw.append((g, h+5, t0)); y0 = 0; hs = [h] if steps == 1 else [h*.55, h*.27, h*.18]
            for k, hh in enumerate(hs):
                ww, dd = w*(1-.22*k), d*(1-.22*k); box(g, ww, hh, dd, m, 0, y0+hh/2, 0, .28, 5); fl = max(1, int(hh/1.5)); V = []; F = []; M_ = []
                for f in range(fl):
                    yy = y0+(f+.5)*hh/fl; box(g, ww+.22, .09, dd+.22, trim, 0, yy+hh/fl*.44, 0, .2, 3) if f % 2 == 0 else None
                    for face, ln, off in ((0, ww, dd/2), (1, dd, ww/2), (2, dd, ww/2)):
                        n = max(2, int((ln-.5)/.85))
                        for i in range(n):
                            u = (i-(n-1)/2)*(ln-.6)/n; a, b = .26, .36; c = len(V); e = off+.02
                            for p, q in ((-a, -b), (a, -b), (a, b), (-a, b)): V.append(P(u+p, yy+q, e) if face == 0 else P(e, yy+q, -(u+p)) if face == 1 else P(-e, yy+q, u+p))
                            F.append((c, c+1, c+2, c+3)); M_.append(0 if r.random() < .42 else 1)
                o = mesh('win', V, F, lit, g, False); o.data.materials.append(unl); o.data.polygons.foreach_set('material_index', M_); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .06; q.offset = 1; box(g, ww+.35, .28, dd+.35, trim, 0, y0+hh, 0, .12, 4); y0 += hh
            if steps > 1:
                for k in (-1, 0, 1): box(g, .22, h*.55+.6, .3, trim, k*w*.28, h*.275, d/2+.08, .08)
                lathe(g, [(.5, 0), (.42, .5), (.2, .9), (.08, 1.8), (.02, 3.4)], br, (0, y0, 0), 24)
            elif r.random() < .75: cyl(g, .5, .8, tank, w*.18, y0+.7, 0, bev=.12); cyl(g, .3, .2, tank, w*.18, y0+1.15, 0, bev=.06); [cyl(g, .04, .4, tank, w*.18+a, y0+.25, b, seg=8) for a in (-.3, .3) for b in (-.3, .3)]
            else: cyl(g, .03, 2, tank, -w*.2, y0+1, 0, seg=8); [box(g, .9-.2*i, .04, .04, tank, -w*.2, y0+1.2+.3*i, 0, .01) for i in range(3)]
        tower(0, -6, 5.2, 5, 25, pm[4], .15, 3)
        for i in range(7):
            for j in range(4):
                if i == 3 and j == 0: continue
                x = (i-3)*6.3+(-.6 if i < 3 else .6 if i > 3 else 0); tower(x+r.random()*.6, -6-j*7, 4.1+r.random(), 4+r.random(), 6+r.random()*9+j*2.4, pm[(i*3+j*2+int(r.random()*2)) % 7], .1+abs(i-3)*.09+j*.07+r.random()*.15)
        # cotton clouds on threads, painted sky
        cot = mat('#fffaf0', 1, sss=.3, sheen=.6, bumps=(('noise', 2.5, .9), ('noise', 9, .7)), var=.02)
        for i, (x, y, z, k) in enumerate(((-7, 27, -10, 1), (8.5, 24, -14, 1.3), (3, 33, -20, 1.6), (-13, 19, -16, 1.3), (14, 15.5, -8, .9))):
            c = blob([(q*1.3*k+r.random()*.5, r.random()*.7*k+(.7 if q in (0, 1) else 0), r.random()*.6, 1.3*k, .95*k, .9*k) for q in range(-2, 3)], cot, R, .16, 3, 'cloud'); dsp = c.modifiers.new('d', 'DISPLACE'); t = bpy.data.textures.new('c%d' % i, 'CLOUDS'); t.noise_scale = .5; dsp.texture = t; dsp.strength = .55; c.location = P(x, y, z); [cyl(R, .025, 160, th, x+a*k, y+80.5, z, seg=6) for a in (-1.4, 1.4)]
        W = 90; s.sky = pic(R, 260, 170, 'sky.png', 0, 72, -48, emit=1.0)
        [box(R, 1.5, .9, .8, felt(('#5e9450', '#82ad4e', '#3f7f58')[i % 3]), (i-14)*1.75, .4, 7.4+(i % 3)*.35, .35, 5) for i in range(28)]; box(R, 160, .1, 14, felt('#8fb35a'), 0, 0, 13.4, .03); [ball(R, .09, felt(('#e8492f', '#f5c23a', '#fff3da')[i % 3]), r.uniform(-13, 13), .1, r.uniform(8.8, 19), seg=10) for i in range(150)]
        # felt trees, little taxis
        for i in range(34):
            f = i % 2; x = (i-17)*1.9+r.random(); z = 5.3 if f else -2.7
            if f and abs(x) < 4: continue
            g = empty('t', R, (x, 0, z)); g.scale = (.8+r.random()*.5,)*3; cyl(g, .07, 1.1, woodm('#a8632f', '#5e2f14'), 0, .55, 0, seg=10); m = felt(r.choice(['#5e9450', '#82ad4e', '#e09a3c', '#3f7f58']))
            [ball(g, q, m, a, b, c, seg=20) for q, a, b, c in ((.62, 0, 1.5, 0), (.46, .34, 1.25, .1), (.44, -.32, 1.3, -.08))]
        s.cars = []
        for i in range(8):
            g = empty('car', R); k = mat('#1f1d1f', .25, coat=.8, var=.03); y = mat('#f2b21f', .25, coat=.8, var=.03); s.cars.append(g); box(g, 2.0, .48, .92, k, 0, .48, 0, .17, 5); box(g, 1.12, .44, .82, mat('#5d8794', .1, coat=1), -.06, .86, 0, .13, 5); box(g, 1.0, .13, .86, y, -.06, 1.07, 0, .06, 4); box(g, .26, .10, .3, mat('#fff3d0', .4, emit=.8, var=0), -.06, 1.18, 0, .03)
            for x in (-.62, .62):
                for z in (-.44, .44): cyl(g, .21, .14, mat('#262322', .8), x, .22, z, rx=pi/2, bev=.03); cyl(g, .11, .16, mat('#cfd3d2', .25, 1), x, .22, z, rx=pi/2)
            [ball(g, .08, mat('#fff0c0', .3, emit=2, var=0), .99, .5, z, seg=12) for z in (-.28, .28)]; box(g, .06, .07, .9, mat('#cfd3d2', .25, 1), 1.0, .3, 0, .02)
        sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 3.4; sun.angle = .05; sun.color = lin('#ffdcae')[:3]; so = bpy.data.objects.new('sun', sun); link(so); so.rotation_euler = (P(0, 0, 0)-P(-20, 19, 22)).to_track_quat('-Z', 'Y').to_euler(); s.sun = so; CUR[0] = None
    def set(s, t):
        for g, h, t0 in s.tw:
            u = max(0, min(1, (t-t0)/1.1)); c = 1.7; u = 1+(c+1)*(u-1)**3+c*(u-1)**2; g.location = P(g.location.x, -(h+2)*(1-u), -g.location.y)
        for i, c in enumerate(s.cars): d = 1 if i % 2 else -1; c.location = P(((i*7.3+d*t*6+100) % 50+50) % 50-25, .06, 1.2+d*1.35); c.rotation_euler = Rj(0, 0 if d > 0 else pi, 0).to_euler()
# ================= dolls' house with the lift shaft =================
class Shaft:
    X = -200; FH = 2.7; NF = 6
    def __init__(s):
        s.c = coll('SHAFT'); CUR[0] = s.c; R = s.root = empty('shaft', None, (s.X, 0, 0)); ply = woodm('#e2b67c', '#b98247', .5, 7, 'x', .1); plz = woodm('#e2b67c', '#b98247', .5, 7, 'z', .1); br = brass(); FH, NF = s.FH, s.NF; dk = woodm('#6d3a1d', '#3a1c0c'); st = mat('#cfd3d2', .3, 1); lamp = mat('#ffe6b8', .5, emit=3, var=0)
        for f in range(NF):
            y = f*FH
            for sd in (-1, 1):
                box(R, 3.1, .16, 2.4, ply, sd*2.55, y-.08, 0, .015); pic(R, 3, FH-.16, 'paper%d.png' % ((f+(3 if sd > 0 else 0)) % 6), sd*2.55, y+(FH-.16)/2, -1.14, rep=(2, 1.75), rough=.85); box(R, 3, .22, .05, dk, sd*2.55, y+.11, -1.11, .01); box(R, .14, FH, 2.4, plz, sd*4.12, y+FH/2-.08, 0, .015)
                cyl(R, .015, .35, br, sd*2.55, y+FH-.34, 0, seg=8); lathe(R, [(.03, .12), (.06, .10), (.20, -.06), (.19, -.06), (.05, .08)], mat('#1c6a5c', .3, coat=.5), (sd*2.55, y+FH-.62, 0), 24); ball(R, .06, lamp, sd*2.55, y+FH-.68, 0, seg=14)
                l = bpy.data.lights.new('l', 'POINT'); l.energy = 16; l.color = lin('#ffd9a0')[:3]; l.shadow_soft_size = .1; lo = bpy.data.objects.new('l', l); link(lo, R); lo.location = P(sd*2.55, y+FH-.85, .1)
                if (f+(1 if sd > 0 else 0)) % 2: plant(R, sd*3.45, -.45, .95, y, f+3)
                else:
                    box(R, 1, .06, .55, dk, sd*3.15, y+.74, -.5, .02); [cyl(R, .025, .72, dk, sd*3.15+a, y+.36, -.5+b, seg=10) for a in (-.42, .42) for b in (-.2, .2)]; lathe(R, smooth_prof([(.02, 0), (.09, .02), (.11, .1), (.05, .18), (.07, .24), (.05, .24), (.02, .1)], 20), br, (sd*3.15, y+.77, -.5), 28)
                box(R, .74, .54, .04, br, sd*2.9, y+1.62, -1.10, .02); pic(R, .64, .44, ('skyline.png', 'warli.png')[(f+(sd > 0)) % 2], sd*2.9, y+1.62, -1.075, rep=(.5, .5) if (f+(sd > 0)) % 2 == 0 else (.17, 1))
            box(R, 2.1, FH, .1, mat('#b9a890', .9, bumps=(('noise', 6, .6),), var=.10), 0, y+FH/2-.08, -1.2, .003); [box(R, .06, FH, .09, st, sd*.94, y+FH/2, -.72, .004) for sd in (-1, 1)]
        T0 = s.TOP = NF*FH; box(R, 8.5, .2, 2.6, ply, 0, T0-.02, 0, .03); box(R, 8.5, .3, 2.6, ply, 0, -.25, 0, .03); box(R, 80, .1, 80, mat('#8fb8a8', .95, bumps=(('noise', 3, .4),)), 0, -.45, 0, 0); pic(R, 90, 50, 'sky.png', 0, 14, -16, emit=.55)
        m = s.mot = empty('motor', R, (0, T0+.08, 0)); gr = mat('#1f7a74', .35, coat=.5, bumps=(('noise', 10, .2),), wear=('#8b5a34', 8, .70)); box(m, 2.5, .12, 1.6, dk, 0, .06, 0, .03); [box(m, .3, .95, .14, gr, 0, .55, z, .05) for z in (-.45, .45)]; w = s.wh = empty('wheel', m, (0, 1.0, 0)); re = mat('#d6492b', .35, coat=.5, bumps=(('noise', 10, .2),), wear=('#8b5a34', 8, .70))
        torus(w, .60, .085, re, 0, 0, 0, rx=pi/2); torus(w, .60, .03, br, 0, 0, .1, rx=pi/2); torus(w, .60, .03, br, 0, 0, -.1, rx=pi/2); cyl(w, .14, .5, br, 0, 0, 0, rx=pi/2); [box(w, .09, .5, .10, re, .32*math.sin(a), .32*math.cos(a), 0, .02, rz=-a) for a in (k*pi/3 for k in range(6))]
        cyl(m, .3, .8, gr, -1.0, .42, -.1, rz=pi/2, bev=.06); [torus(m, .30, .02, br, -1.0+x, .42, -.1, rz=pi/2) for x in (-.25, 0, .25)]
        c = s.car = empty('car', R); box(c, 1.6, .08, 1.5, br, 0, .04, 0, .02); box(c, 1.6, 2.15, .05, dk, 0, 1.1, -.72, .01); [box(c, .05, 2.15, 1.5, br, sd*.78, 1.1, 0, .01) for sd in (-1, 1)]; box(c, 1.74, .14, 1.58, br, 0, 2.22, 0, .04); cyl(c, .35, .03, lamp, 0, 2.13, 0, seg=8); l = bpy.data.lights.new('l', 'POINT'); l.energy = 28; l.color = lin('#ffdca6')[:3]; l.shadow_soft_size = .2; lo = bpy.data.objects.new('l', l); link(lo, c); lo.location = P(0, 1.9, .25)
        rope = mat('#8a6a48', .8, bumps=(('noise', 60, .6),)); s.ropes = [cyl(R, .024, 1, rope, x, 0, z, seg=10, bev=.001) for x, z in ((-.05, 0), (.05, 0), (.6, -1.0))]; s.cw = box(R, .5, 1.3, .2, re, .6, 0, -1.0, .03)
        # coins
        go = mat('#f0b92f', .28, 1, bumps=(('noise', 14, .15),), var=.08); s.coins = []; rn = random.Random(6); prof = [(.001, -.037), (.25, -.037), (.262, -.028), (.262, .028), (.25, .037), (.215, .037), (.21, .029), (.001, .029)]
        proto = lathe(R, prof, go, (0, -20, 0), 48, cap=False); tx = text3(R, '₹', .30, .006, go, 0, -20, 0, rx=-pi/2)
        for x, z, n in ((-1.0, .95, 9), (-.42, 1.2, 14), (.2, 1.05, 19), (.8, 1.25, 12), (1.35, .95, 16)):
            for i in range(n):
                e = empty('coin', R); a = bpy.data.objects.new('c', proto.data); link(a, e); b = bpy.data.objects.new('t', tx.data); link(b, e); b.location = P(0, .032, 0); b.rotation_euler = tx.rotation_euler; k = len(s.coins); s.coins.append((e, x+(rn.random()-.5)*.05, T0+.12+i*.075, z+(rn.random()-.5)*.05, .15+[-1.0, -.42, .2, .8, 1.35].index(x)*.12+i*.085, (rn.random()-.5)*.7))
        box(R, 3.7, .1, 1.2, ply, .15, T0+.04, 1.35, .02)
        sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 2.2; sun.angle = .12; sun.color = lin('#ffe6c4')[:3]; so = bpy.data.objects.new('sun', sun); link(so); so.rotation_euler = (P(0, 0, 0)-P(6, 9, 14)).to_track_quat('-Z', 'Y').to_euler(); CUR[0] = None
    def set(s, t, y, K, coins=None):
        s.car.location = P(0, y, 0); T0 = s.TOP; l = T0+1.0-(y+2.25)
        for o in s.ropes[:2]: o.scale.z = l; o.location = P(P(0, 0, 0).x+o.location.x, y+2.25+l/2, 0)
        cy = T0-1.2-y*.9; s.cw.location = P(.6, cy, -1.0); s.ropes[2].scale.z = T0+.5-cy; s.ropes[2].location = P(.6, (T0+.5+cy)/2, -1.0); s.wh.rotation_euler = Rj(0, 0, y*2).to_euler()
        for e, x, yy, z, t0, rot in s.coins:
            u = 0 if coins is None else max(0, min(1, (coins*1.25-t0)/.22)); e.location = P(x, yy+(1-u*u)*1.6, z); e.rotation_euler = Rj(0, rot, 0).to_euler()
            for c in e.children: c.hide_render = u <= 0
        b = lambda k=0: .006*math.sin(t*2.6+k); K['ravi'].at(s.X, .1, 0, y+.08); K['ravi'].pose(dict(sad=1, head=(-.12, .25*math.sin(t*1.5), 0), gaze=(.3*math.sin(t*1.5), .1), L=(-.9, .1, -1.7), br=b()))
        for i, n in enumerate(('mina', 'kaka', 'asha')): p = K[n]; p.at(s.X+(-1.75, 1.75, -1.8)[i], .35, (1.0, -1.0, 1.0)[i], (2, 3, 4)[i]*s.FH); p.pose(dict(sad=1, head=(0, .2*math.sin(t*2+i), 0), br=b(i), L=(-.3, -.12, -.9), leg=((0, 0), (0, 0, -.25*max(0, math.sin(t*9+i))))))
