# Final 3D shots. Frame numbers are GLOBAL reel frames (30 fps), so every shot writes f_####.jpg straight into
# site/a/bg/ and the page shows frame round(t*30).  Cue times below = voice word times from site/cues.js.
# Run: blender -b -P blender/shots.py -- /abs/site/a/bg/f_ <shot 1..13> [still_time]
import bpy, sys, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'kit.py')).read())
exec(open(os.path.join(HERE, 'models.py')).read())
N = int(argv[1])
FPS = 30
F = lambda t: round(t * FPS)
L = 0.12  # every action starts this much before its spoken word
SHOT = {1: (0, 4.6), 2: (4.6, 10.2), 3: (10.2, 15.25), 4: (15.25, 20.0), 5: (20.0, 28.05), 6: (28.05, 43.5), 8: (43.5, 53.8),
        9: (53.8, 66.9), 10: (66.9, 77.6), 11: (77.6, 88.4), 12: (88.4, 97.6), 13: (97.6, 104.55), 14: (104.55, 110.6)}
T0, T1 = SHOT[N]


def K(o, t, loc=None, rot=None, sc=None):
    f = F(t)
    if loc is not None:
        o.location = loc
        o.keyframe_insert('location', frame=f)
    if rot is not None:
        o.rotation_euler = rot
        o.keyframe_insert('rotation_euler', frame=f)
    if sc is not None:
        o.scale = (sc, sc, sc) if isinstance(sc, (int, float)) else sc
        o.keyframe_insert('scale', frame=f)


def pop(o, t, d=0.4, s=1.0):
    K(o, t - L, sc=0.001)
    K(o, t - L + d, sc=s)


def push(cam, tgt, k=0.06, t0=None, t1=None):
    c0 = cam.location.copy()
    K(cam, T0 if t0 is None else t0, loc=c0)
    K(cam, T1 if t1 is None else t1, loc=c0 + (Vector(tgt) - c0) * k)


def linear(o):
    if o.animation_data and o.animation_data.action:
        try:
            for fc in o.animation_data.action.fcurves:
                for kp in fc.keyframe_points:
                    kp.interpolation = 'LINEAR'
        except Exception as e:
            print('linear skip', e)


def group(name, loc, objs):
    g = empty(name, loc)
    for o in objs:
        o.parent = g
        o.location = Vector(o.location) - Vector(loc)
    return g


if N == 1:  # airport: take-off while "airport ... एक वर्ष झालं"
    p = airport_set(hero=(6.0, 44.0, 1.08, 0))
    for t, y, z, pit in ((0, 46, 1.08, 0), (1.9, 25, 1.08, 0), (2.5, 20, 1.5, -8), (4.7, 1.0, 6.4, -13)):
        K(p, t, loc=(6.0, y, z), rot=(0, math.radians(pit), -H))
    tg = (-0.6, 11.0, 4.6)
    push(studio((4.2, -31.0, 13.5), tg, 38), tg, 0.07)
elif N == 2:  # plane comes straight at the camera under the question
    make_runway(0, -30, 90, w=5.2)
    p = make_plane()
    K(p, T0, loc=(0, 62, 10.5), rot=(0, math.radians(-4), -H))
    K(p, 9.6, loc=(0, 3, 3.6), rot=(0, math.radians(-8), -H))
    K(p, T1, loc=(0, 0.5, 3.3), rot=(0, math.radians(-8), -H))
    studio((0.0, -21.0, 4.6), (0, 0, 5.4), 40)
elif N == 3:  # three gate boards drop on "airport", "दर", "तीन checks"
    for i, (x, tc) in enumerate(((-2.15, 10.86), (0, 11.44), (2.15, 12.92))):
        g = empty('gate', (x, 0, 0))
        cyl('post', 0.05, 2.2, (0, 0, 5.3), DARK, verts=12, parent=g)
        box('board', (1.85, 0.16, 1.5), (0, 0, 3.5), DARK, bevel=0.06, parent=g)
        box('head', (1.85, 0.18, 0.36), (0, 0, 4.07), YEL, bevel=0.03, parent=g)
        T('GATE', (0, -0.1, 3.97), 0.24, DARK, 0.01).parent = g
        T(str(i + 1), (0, -0.1, 2.95), 1.05, YEL, 0.03).parent = g
        K(g, tc - L, loc=(x, 0, 7.5))
        K(g, tc - L + 0.45, loc=(x, 0, 0))
    p = make_plane()
    p.scale = (0.5, 0.5, 0.5)
    K(p, T0, loc=(-3.4, -1.5, 0.55), rot=(0, 0, math.radians(8)))
    K(p, T1, loc=(1.6, -1.5, 0.55), rot=(0, 0, math.radians(8)))
    linear(p)
    push(front(D=17, h=4.2, tz=3.6, lens=50), (0, 0, 3.6), 0.05)
elif N == 4:  # calendar 25 DEC 2025, first commercial landing
    a = math.radians(-14)
    P = empty('cal', (0, 1.2, 0))
    box('back', (3.6, 0.5, 4.3), (0, 0.5, 2.15), WHITE, bevel=0.05, parent=P, rot=(math.radians(12), 0, 0))
    box('page', (3.5, 0.12, 4.2), (0, 0, 2.2), WHITE, bevel=0.04, parent=P, rot=(a, 0, 0))
    box('head', (3.5, 0.14, 1.0), (0, -0.4, 3.75), RED, bevel=0.04, parent=P, rot=(a, 0, 0))
    for x in (-1.1, -0.37, 0.37, 1.1):
        cyl('ring', 0.16, 0.07, (x, -0.42, 4.3), METAL, rot=(0, H, 0), parent=P, verts=24)
    m = T('DEC 2025', (0, 0.62, 3.5), 0.5, WHITE, 0.02, (H + a, 0, 0))
    d = T('25', (0, 0.9, 1.25), 2.2, RED, 0.08, (H + a, 0, 0))
    pop(d, 15.68, 0.4)
    pop(m, 16.70, 0.35)
    make_runway(0, -9, -1.2, w=3.0)
    p = make_plane()
    p.scale = (0.36, 0.36, 0.36)
    K(p, 18.3, loc=(0, -13.5, 3.4), rot=(0, math.radians(4), H))
    K(p, 19.72 - L, loc=(0, -7.2, 0.5), rot=(0, math.radians(-3), H))
    K(p, T1 + 0.3, loc=(0, -4.2, 0.5), rot=(0, 0, H))
    push(front(D=18, h=7.5, tz=2.6, lens=50), (0, 0, 2.6), 0.06)
elif N == 5:  # departure board: rows flip in on their words
    box('frame', (6.4, 0.2, 6.6), (0, 0.05, 4.3), WHITE, bevel=0.08)
    box('panel', (6.1, 0.2, 6.3), (0, 0, 4.3), BELT, bevel=0.03)
    box('hd', (6.1, 0.22, 0.8), (0, 0, 7.02), YEL, bevel=0.02)
    T('DEPARTURES', (0, -0.13, 6.84), 0.44, DARK, 0.01)
    for x in (-2.2, 2.2):
        cyl('leg', 0.07, 1.1, (x, 0, 0.55), DARK, verts=12)

    def row(txt, z, size, col, tc, dur):
        w = size * 0.78
        n = len(txt)
        for i, ch in enumerate(txt):
            x = -2.62 + i * (w + 0.04)
            box('cell', (w, 0.06, size * 1.25), (x, -0.1, z), DARK, bevel=0.02)
            box('split', (w, 0.07, 0.012), (x, -0.1, z), BELT, bevel=0)
            if ch != ' ':
                o = T(ch, (x, -0.14, z - size * 0.36), size, col, 0.01)
                tt = tc - L + dur * i / max(1, n - 1)
                K(o, tt, sc=(1, 0.001, 1))
                K(o, tt + 0.16, sc=(1, 1, 1))
    row('4000000+', 5.75, 0.72, YEL, 20.96, 1.4)     # चाळीस लाखांहून जास्त
    row('45', 4.35, 0.72, YEL, 24.02, 0.15)           # पंचेचाळीस
    row('ABU DHABI', 3.2, 0.46, WHITE, 25.07, 0.6)
    row('JEDDAH 15 DEC', 2.45, 0.46, WHITE, 26.61, 1.0)  # पंधरा डिसेंबरपासून Jeddah
    push(front(D=20, h=5.2, tz=4.6, lens=50), (0, 0, 4.6), 0.07)
elif N == 6:  # index: 2021 = 100, then Panvel 176 and Navi Mumbai 164
    box('plate', (6.6, 3.0, 0.16), (0, 0, 0.08), WHITE, bevel=0.05)
    k = 0.024
    for x, v, m, name, tc, te in ((-1.55, 176, RED, 'Panvel', 36.46, 37.3), (1.55, 164, DARK, 'Navi Mumbai', 38.86, 39.75)):
        g = empty('g100', (x - 0.62, 0, 0.16))
        box('b100', (0.9, 0.9, 100 * k), (0, 0, 50 * k), CONC, bevel=0.04, parent=g)
        K(g, 33.06 - L, sc=(1, 1, 0.001))
        K(g, 33.06 - L + 0.45, sc=(1, 1, 1))
        t100 = T('100', (x - 0.62, -0.5, 0.16 + 100 * k + 0.12), 0.34, DARK, 0.02)
        pop(t100, 33.2, 0.3)
        gb = empty('gbar', (x + 0.55, 0, 0.16))
        box('b', (1.1, 1.1, 1.0), (0, 0, 0.5), m, bevel=0.05, parent=gb)
        K(gb, 33.06 - L, sc=(1, 1, 0.001))
        K(gb, 33.06 - L + 0.45, sc=(1, 1, 100 * k))
        K(gb, tc - L, sc=(1, 1, 100 * k))
        K(gb, te, sc=(1, 1, v * k))
        tv = T(str(v), (x + 0.55, -0.6, 0.16 + v * k + 0.14), 0.6, m, 0.03)
        pop(tv, te - 0.25 + L, 0.3)
        T(name, (x, -1.75, 0.2), 0.36 if len(name) < 8 else 0.3, DARK, 0.02, (math.radians(50), 0, 0))
        T('2021', (x - 0.62, -1.2, 0.2), 0.2, CONC, 0.01, (math.radians(50), 0, 0))
        T('2026', (x + 0.55, -1.2, 0.2), 0.2, CONC, 0.01, (math.radians(50), 0, 0))
    cam = front(D=19, h=7.0, tz=3.3, lens=50)
    c0 = cam.location.copy()
    K(cam, T0, loc=c0 + Vector((0, -2.5, 0.6)))
    K(cam, 33.0, loc=c0)
    K(cam, 39.9, loc=c0)
    K(cam, T1, loc=c0 + Vector((-0.5, 1.6, 0.1)))
elif N == 8:  # node map: pins drop on Ulwe / Panvel / Kharghar
    box('tile', (7.6, 9.6, 0.25), (0, 0, 0.12), WHITE, bevel=0.1)
    for x, y, w, l in ((0, 0.9, 7.2, 0.22), (-1.6, 0, 0.22, 9.2), (2.3, 0, 0.22, 9.2), (0, -2.6, 7.2, 0.22), (0, 3.4, 7.2, 0.18)):
        box('road', (w, l, 0.03), (x, y, 0.26), APRON, bevel=0)
    import random
    random.seed(4)
    for i in range(46):
        x, y = random.uniform(-3.5, 3.5), random.uniform(-4.4, 4.4)
        if abs(x) < 1.5 and abs(y + 0.9) < 1.0:
            continue
        h = random.uniform(0.15, 0.6)
        box('blk', (random.uniform(0.3, 0.6), random.uniform(0.3, 0.6), h), (x, y, 0.25 + h / 2), ISLE, bevel=0.02)
    box('rw', (2.6, 0.42, 0.05), (0.1, -0.9, 0.27), DARK, bevel=0.01)
    for i in range(5):
        box('d', (0.22, 0.04, 0.01), (-0.9 + i * 0.5, -0.9, 0.3), LINE, bevel=0)
    box('t1', (0.9, 0.35, 0.22), (-0.35, -0.35, 0.36), CREAM, bevel=0.05)
    p = make_plane(gear=False)
    p.scale = (0.2, 0.2, 0.2)
    K(p, T0, loc=(-0.9, -0.9, 0.45), rot=(0, 0, 0))
    K(p, T1, loc=(1.6, -0.9, 1.7), rot=(0, math.radians(-12), 0))
    for (x, y), tc in (((-2.5, -1.7), 46.27), ((3.0, -0.6), 48.39), ((0.9, 3.5), 50.33)):
        g = pin((x, y, 0.25), 1.0)
        K(g, tc - L, loc=(x, y, 7.0), sc=0.001)
        K(g, tc - L + 0.1, loc=(x, y, 5.0), sc=1.0)
        K(g, tc - L + 0.4, loc=(x, y, 0.25), sc=1.0)
    tg = (0, 0.3, 0.3)
    push(studio((0, -13.5, 19.5), tg, 44), tg, 0.06)
elif N == 9:  # price line climbs before the airport opens, then goes flat
    box('plate', (7.0, 2.2, 0.16), (0, 0, 0.08), WHITE, bevel=0.05)
    pts = [(-2.9, 0.7), (-1.8, 1.25), (-0.7, 2.1), (0.4, 3.2), (1.5, 4.3), (2.0, 4.55), (2.9, 4.7)]

    def at(u):  # point at fraction u (0..1) of the x range
        x = -2.9 + 5.8 * u
        for (x0, z0), (x1, z1) in zip(pts, pts[1:]):
            if x <= x1 + 1e-6:
                return x, z0 + (z1 - z0) * (x - x0) / (x1 - x0)
        return pts[-1]
    NS = 58
    usplit = (2.0 + 2.9) / 5.8  # DEC 2025 pole
    p = make_plane(gear=False)
    p.scale = (0.3, 0.3, 0.3)
    K(p, T0, loc=(-2.9, -0.1, 1.5), rot=(0, math.radians(-30), 0), sc=0.001)
    for i in range(NS):
        u0, u1 = i / NS, (i + 1) / NS
        (xa, za), (xb, zb) = at(u0), at(u1 + 0.002)
        cx, cz = (xa + xb) / 2, (za + zb) / 2
        poly = [(xa - cx, za - cz + 0.12), (xb - cx, zb - cz + 0.12), (xb - cx, zb - cz - 0.12), (xa - cx, za - cz - 0.12)]
        o = prism('seg', poly, 0.5, RED, loc=(cx, 0, cz), rot=(H, 0, 0), bevel=0)
        if u1 <= usplit:   # the climb: "ही वाढ बहुतेक airport उघडण्याआधीच झाली" 55.82 -> 57.9
            tt = 55.82 - L + (57.9 - 55.82) * (u0 / usplit)
        else:              # the flat part: "वाढ फक्त चार टक्क्यांच्या आसपास" 61.76 -> 63.5
            tt = 61.76 - L + (63.5 - 61.76) * ((u0 - usplit) / (1 - usplit))
        K(o, tt, sc=0.001)
        K(o, tt + 0.12, sc=1.0)
        ang = -math.atan2(zb - za, xb - xa)
        K(p, tt + 0.12, loc=(xb + 0.1, -0.1, zb + 0.75), rot=(0, ang, 0), sc=0.3)
    for i, (x, z) in enumerate(pts[:5] + pts[6:]):
        cyl('stem', 0.02, z - 0.3, (x, 0, (z - 0.3) / 2 + 0.16), CONC, verts=8)
        T(str(2021 + i), (x, -0.85, 0.2), 0.24, DARK, 0.01, (math.radians(50), 0, 0))
    g = empty('pole', (2.0, 0.5, 0.16))
    box('pole', (0.07, 0.07, 6.2), (0, 0, 3.1), DARK, bevel=0, parent=g)
    box('flag', (1.9, 0.08, 0.55), (-0.85, 0, 6.05), DARK, bevel=0.04, parent=g)
    T('DEC 2025', (-0.85, -0.06, 5.92), 0.27, YEL, 0.01).parent = g
    K(g, 56.80 - L, sc=(1, 1, 0.001))
    K(g, 56.80 - L + 0.45, sc=(1, 1, 1))
    push(front(D=20, h=6.5, tz=4.0, lens=50), (0, 0, 4.0), 0.06)
elif N == 10:  # Panvel supply: towers rise, cranes turn
    a = flat_tower((-3.4, 3.4, 0), floors=14)
    pop(a, 68.92, 0.5)
    for (x, y, fl), tc in (((0.2, 3.0, 11), 70.27), ((3.8, 2.6, 8), 70.86), ((-2.2, -1.2, 6), 71.58), ((1.6, -1.6, 9), 71.84)):
        g = frame_tower((x, y, 0), floors=fl)
        K(g, tc - L, sc=(1, 1, 0.001))
        K(g, tc - L + 0.6, sc=(1, 1, 1))
    for (x, y, h, j, r0, r1) in ((5.6, -0.6, 8.6, 4.8, 150, 215), (-5.2, 0.2, 6.4, 3.6, 40, -20)):
        c = crane((x, y, 0), h=h, jib=j, rz=math.radians(r0))
        top = [ch for ch in c.children if ch.name.startswith('top')][0]
        K(top, T0, rot=(0, 0, math.radians(r0)))
        K(top, T1, rot=(0, 0, math.radians(r1)))
        K(c, 72.68 - L - 0.5, sc=(1, 1, 0.001))
        K(c, 72.68 - L, sc=(1, 1, 1))
    tg = (0.0, 0.6, 5.6)
    push(studio((13.0, -24.0, 15.0), tg, 42), tg, 0.08)
elif N == 11:  # two roads: a home to live in / only an investment
    for s in (-1, 1):
        box('road', (1.3, 7.2, 0.06), (s * 1.75, 2.0, 0.03), DARK, bevel=0.01, rot=(0, 0, -s * math.radians(26)))
        for i in range(6):
            box('dash', (0.1, 0.5, 0.02), (s * (0.45 + i * 0.5), -0.7 + i * 1.03, 0.07), LINE, bevel=0, rot=(0, 0, -s * math.radians(26)))
    box('stem', (1.3, 4.6, 0.06), (0, -3.3, 0.03), DARK, bevel=0.01)
    hs = house((-3.0, 4.9, 0), 1.2)
    pop(hs, 79.48, 0.45, 1.2)
    tr = tree((-4.4, 3.9, 0), 1.3)
    pop(tr, 79.8, 0.4, 1.3)
    p = make_plane()
    p.location = (2.9, 5.3, 0.5)
    p.rotation_euler = (0, 0, math.radians(200))
    pop(p, 85.15, 0.45, 0.42)
    for i, (x, y, n) in enumerate(((2.0, 3.9, 7), (3.0, 3.6, 4))):
        g = empty('coins', (x, y, 0))
        for j in range(n):
            cyl('coin', 0.42, 0.1, (0, 0, 0.06 + j * 0.115), GOLD, verts=40, parent=g)
        K(g, 86.12 - L + i * 0.15, sc=(1, 1, 0.001))
        K(g, 86.12 - L + i * 0.15 + 0.4, sc=(1, 1, 1))
    c = car((0, -6.5, 0.06), rz=H, m=RED)
    K(c, T0, loc=(0, -6.6, 0.06))
    K(c, 79.1, loc=(0, -2.2, 0.06))
    tg = (0, 0.4, 0.4)
    push(studio((0, -15.5, 17.0), tg, 44), tg, 0.05)
elif N == 12:  # checks 1 and 2: bags ride through the scanner
    scanner()
    for m, ta, tb in ((RED, 88.48, 92.7), (WHITE, 92.98, 97.5)):
        b = suitcase((-3.9, 0, 1.05), m, rz=H, s=0.8)
        K(b, ta - L - 0.01, loc=(-3.9, 0, 1.05), sc=0.001)
        K(b, ta - L + 0.3, loc=(-3.7, 0, 1.05), sc=0.8)
        K(b, tb - 0.3, loc=(3.6, 0, 1.05), sc=0.8)
        K(b, tb, loc=(3.9, 0, 1.05), sc=0.001)
        linear(b)
    push(front(D=17, h=5.2, tz=2.9, lens=40), (0, 0, 2.9), 0.06)
elif N == 13:  # check 3: drive it yourself and time it
    box('road', (30, 2.6, 0.06), (0, 0, 0.03), DARK, bevel=0.01)
    for i in range(-7, 8):
        box('dash', (0.9, 0.1, 0.02), (i * 1.8, 0, 0.07), LINE, bevel=0)
    c = car((-6, -0.5, 0.06), m=RED)
    K(c, T0, loc=(-6.0, -0.5, 0.06))
    K(c, 100.30, loc=(-2.4, -0.5, 0.06))
    K(c, T1, loc=(1.4, -0.5, 0.06))
    linear(c)
    P = empty('sw', (0.0, 1.2, 4.3))
    cyl('rim', 1.0, 0.3, (0, 0, 0), RED, rot=(H, 0, 0), parent=P, verts=64)
    cyl('face', 0.85, 0.32, (0, 0, 0), WHITE, rot=(H, 0, 0), parent=P, verts=64)
    for k in range(12):
        an = k * math.pi / 6
        box('tick', (0.05, 0.02, 0.16), (0.7 * math.sin(an), -0.17, 0.7 * math.cos(an)), DARK, bevel=0, parent=P, rot=(0, an, 0))
    piv = empty('piv', (0, -0.18, 0))
    piv.parent = P
    box('hand', (0.06, 0.03, 0.62), (0, 0, 0.27), RED, bevel=0.01, parent=piv)
    cyl('hub', 0.08, 0.05, (0, -0.18, 0), RED, rot=(H, 0, 0), parent=P, verts=20)
    cyl('crown', 0.16, 0.3, (0, 0, 1.12), RED, parent=P, verts=24)
    pop(P, 99.54, 0.4, 1.25)
    K(piv, 100.94 - L, rot=(0, 0, 0))
    K(piv, T1, rot=(0, math.radians(300), 0))
    linear(piv)
    tw = make_tower((2.4, 3.4, 0))
    tw.scale = (0.5, 0.5, 0.5)
    push(front(D=17, h=5.0, tz=3.2, lens=50), (0, 0, 3.2), 0.05)
elif N == 14:  # end: airport wide, a flight passes over
    p = airport_set(hero=(6.0, 40.0, 9.0, -6), title=False)
    K(p, T0, loc=(6.0, 46.0, 9.5), rot=(0, math.radians(-6), -H))
    K(p, T1, loc=(6.0, 10.0, 8.0), rot=(0, math.radians(-6), -H))
    linear(p)
    tg = (-0.6, 12.0, 6.0)
    push(studio((7.0, -27.0, 10.0), tg, 38), tg, 0.05)

S.render.fps = FPS
S.render.image_settings.file_format = 'JPEG'
S.render.image_settings.quality = 92
try:
    S.eevee.taa_render_samples = 20
except Exception as e:
    print('skip samples', e)
S.render.filepath = OUT
if os.environ.get('NO_RENDER'):  # open the shot in the Blender window to look at it (no render)
    S.frame_start, S.frame_end = F(T0), F(T1) - 1
    S.frame_set(F(T0))
    if os.environ.get('SAVE_BLEND'):  # SAVE_BLEND=<path.blend>: keep the built shot as a .blend file to open later
        bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVE_BLEND'])
elif len(argv) > 2:      # one still at a given time, half size, for checking
    S.frame_set(F(float(argv[2])))
    S.render.resolution_percentage = 50
    S.render.filepath = OUT + f'check_{N:02d}_'
    bpy.ops.render.render(write_still=True)
else:
    S.frame_start, S.frame_end = F(T0), F(T1) - 1
    bpy.ops.render.render(animation=True)
