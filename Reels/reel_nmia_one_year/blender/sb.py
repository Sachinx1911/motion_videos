# Storyboard stills, one per scene, in the "studio toy" look.
# Run: blender -b -P blender/sb.py -- /abs/out/sb3d/S01.png 1      (scene number 1..14)
import bpy, sys, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'kit.py')).read())
exec(open(os.path.join(HERE, 'models.py')).read())
N = int(argv[1])
FONT = os.path.join(HERE, '..', 'site', 'a', 'Poppins-ExtraBold.ttf')
GOLD = mat('gold', hexc('#F2B632'), 0.3, metal=0.5)


def T(body, loc, size, m, ext=0.05, rot=(H, 0, 0)):
    return text3d(body, loc, size, m, FONT, ext, rot)


def front(D=16, h=6, tz=2.5, lens=50, x=0):
    return studio((x, -D, h), (0, 0, tz), lens)


def airport_set(hero=(6.0, 3.0, 5.0, -12), title=True):
    RX = 6.0
    make_runway(RX, -6, 80)
    pill('taxiP', 1.6, 42, 1.5, 76, TAXI)
    box('tline', (0.06, 74, 0.02), (1.6, 42, 0.115), YEL, bevel=0)
    for y in (6, 20, 34, 48):
        box('conn', (2.6, 1.4, 0.1), (3.0, y, 0.058), TAXI, bevel=0.02)
        pill('isle', 3.07, y + 7, 1.0, 11.0, ISLE, z=0.07, h=0.13)
    box('apron', (11.5, 40, 0.08), (-5.2, 26, 0.04), APRON, bevel=0.03)
    PX = -6.2
    make_terminal(PX, 9, 33)
    make_tower((-12.0, 36, 0))
    for y in (13.0, 17.8, 22.6, 27.4):
        p = make_plane()
        p.scale = (0.52, 0.52, 0.52)
        p.location = (PX + 4.6, y, 0.6)
        p.rotation_euler = (0, 0, math.pi)
    if title:
        text3d('Navi Mumbai', (-2.0, 0.4, 0.05), 1.75, RED, FONT, 0.16, (math.radians(58), 0, 0))
        text3d('International Airport', (-2.0, -1.6, 0.05), 0.95, DARK, FONT, 0.12, (math.radians(58), 0, 0))
    if hero:
        p = make_plane()
        p.location = hero[:3]
        p.rotation_euler = (0, math.radians(hero[3]), -H)
        return p


def pin(loc, s=1.0):
    P = empty('pin', loc)
    ball('head', (0.42, 0.42, 0.42), (0, 0, 1.25), RED, parent=P)
    cyl('tip', 0.36, 0.95, (0, 0, 0.5), RED, rot=(math.pi, 0, 0), parent=P, r2=0.0)
    ball('dot', (0.17, 0.17, 0.17), (0, -0.32, 1.3), WHITE, parent=P)
    cyl('ring', 0.5, 0.02, (0, 0, 0.02), RED, parent=P)
    P.scale = (s, s, s)
    return P


def house(loc, s=1.0):
    P = empty('house', loc)
    box('b', (1.8, 1.5, 1.2), (0, 0, 0.6), WHITE, bevel=0.05, parent=P)
    prism('roof', [(-1.1, 0), (1.1, 0), (0, 0.85)], 1.7, RED, loc=(0, 0, 1.2), rot=(H, 0, 0), parent=P, bevel=0.03)
    box('door', (0.4, 0.05, 0.75), (-0.35, -0.76, 0.38), RED, bevel=0.02, parent=P)
    box('win', (0.45, 0.05, 0.4), (0.4, -0.76, 0.7), GLASS, bevel=0.02, parent=P)
    P.scale = (s, s, s)
    return P


def coins(loc, n=6):
    for i in range(n):
        cyl('coin', 0.42, 0.1, (loc[0], loc[1], loc[2] + 0.06 + i * 0.115), GOLD, verts=40)


def car(loc, rz=0.0, m=None):
    m = m or WHITE
    P = empty('car', loc)
    box('body', (2.6, 1.15, 0.5), (0, 0, 0.5), m, bevel=0.14, parent=P)
    box('cabin', (1.45, 1.0, 0.45), (-0.15, 0, 0.92), m, bevel=0.16, parent=P)
    box('glass', (1.3, 1.03, 0.28), (-0.15, 0, 0.93), GLASS, bevel=0.06, parent=P)
    box('wsh', (1.5, 0.86, 0.3), (-0.15, 0, 0.93), GLASS, bevel=0.06, parent=P)
    for x in (-0.85, 0.85):
        for y in (-0.56, 0.56):
            cyl('wh', 0.27, 0.2, (x, y, 0.27), DARK, rot=(H, 0, 0), parent=P, verts=28)
    box('lamp', (0.05, 0.9, 0.1), (1.3, 0, 0.55), GOLD, bevel=0.02, parent=P)
    P.rotation_euler = (0, 0, rz)
    return P


def stopwatch(loc, s=1.0):
    P = empty('sw', loc)
    cyl('rim', 1.0, 0.3, (0, 0, 0), RED, rot=(H, 0, 0), parent=P, verts=64)
    cyl('face', 0.85, 0.32, (0, 0, 0), WHITE, rot=(H, 0, 0), parent=P, verts=64)
    for k in range(12):
        a = k * math.pi / 6
        box('tick', (0.05, 0.02, 0.16), (0.7 * math.sin(a), -0.17, 0.7 * math.cos(a)), DARK, bevel=0, parent=P, rot=(0, a, 0))
    box('hand', (0.06, 0.03, 0.6), (0.21, -0.18, 0.21), RED, bevel=0.01, parent=P, rot=(0, math.radians(45), 0))
    cyl('hub', 0.08, 0.05, (0, -0.18, 0), RED, rot=(H, 0, 0), parent=P, verts=20)
    cyl('crown', 0.16, 0.3, (0, 0, 1.12), RED, parent=P, verts=24)
    P.scale = (s, s, s)
    return P


def flap_row(txt, x0, z, size=0.5, col=None, y=-0.1):
    col = col or YEL
    w = size * 0.78
    for i, ch in enumerate(txt):
        x = x0 + i * (w + 0.04)
        box('cell', (w, 0.06, size * 1.25), (x, y, z), DARK, bevel=0.02)
        box('split', (w, 0.07, 0.012), (x, y, z), BELT, bevel=0)
        if ch != ' ':
            T(ch, (x, y - 0.04, z - size * 0.36), size, col, 0.01)


# ------------------------------------------------------------------ scenes
if N == 1:  # hook: airport, plane takes off
    airport_set()
    studio((4.6, -30.0, 13.5), (0.5, 11.0, 4.6), 44)
elif N == 2:  # the question: plane straight at the camera
    make_runway(0, -30, 70, w=5.2)
    p = make_plane()
    p.location = (0, 0, 3.4)
    p.rotation_euler = (0, math.radians(-7), -H)
    studio((0.0, -21.0, 4.6), (0, 0, 5.4), 40)
elif N == 3:  # three gate signs
    for i, x in enumerate((-2.15, 0, 2.15)):
        cyl('post', 0.05, 2.2, (x, 0, 5.3), DARK, verts=12)
        box('board', (1.85, 0.16, 1.5), (x, 0, 3.5), DARK, bevel=0.06)
        box('head', (1.85, 0.18, 0.36), (x, 0, 4.07), YEL, bevel=0.03)
        T('GATE', (x, -0.1, 3.97), 0.24, DARK, 0.01)
        T(str(i + 1), (x, -0.1, 2.95), 1.05, YEL, 0.03)
    p = make_plane()
    p.scale = (0.5, 0.5, 0.5)
    p.location = (0.4, -1.5, 0.55)
    p.rotation_euler = (0, 0, math.radians(20))
    front(D=17, h=4.2, tz=3.6, lens=50)
elif N == 4:  # 25 DEC 2025 + first landing
    a = math.radians(-14)
    P = empty('cal', (0, 1.2, 0))
    box('back', (3.6, 0.5, 4.3), (0, 0.5, 2.15), WHITE, bevel=0.05, parent=P, rot=(math.radians(12), 0, 0))
    box('page', (3.5, 0.12, 4.2), (0, 0, 2.2), WHITE, bevel=0.04, parent=P, rot=(a, 0, 0))
    box('head', (3.5, 0.14, 1.0), (0, -0.4, 3.75), RED, bevel=0.04, parent=P, rot=(a, 0, 0))
    for x in (-1.1, -0.37, 0.37, 1.1):
        cyl('ring', 0.16, 0.07, (x, -0.42, 4.3), METAL, rot=(0, H, 0), parent=P, verts=24)
    T('DEC 2025', (0, 0.62, 3.5), 0.5, WHITE, 0.02, (H + a, 0, 0))
    T('25', (0, 0.9, 1.25), 2.2, RED, 0.08, (H + a, 0, 0))
    make_runway(0, -9, -1.2, w=3.0)
    bpy.context.view_layer.update()
    p = make_plane()
    p.scale = (0.5, 0.5, 0.5)
    p.location = (0.0, -3.6, 0.63)
    p.rotation_euler = (0, 0, math.radians(90))
    front(D=18, h=7.5, tz=2.6, lens=50)
elif N == 5:  # departure board
    box('frame', (6.4, 0.2, 6.6), (0, 0.05, 4.3), WHITE, bevel=0.08)
    box('panel', (6.1, 0.2, 6.3), (0, 0, 4.3), BELT, bevel=0.03)
    box('hd', (6.1, 0.22, 0.8), (0, 0, 7.02), YEL, bevel=0.02)
    T('DEPARTURES', (0, -0.13, 6.84), 0.44, DARK, 0.01)
    flap_row('4000000+', -2.62, 5.75, 0.72)
    flap_row('45', -2.62, 4.35, 0.72)
    flap_row('ABU DHABI', -2.62, 3.2, 0.46, WHITE)
    flap_row('JEDDAH 15 DEC', -2.62, 2.45, 0.46, WHITE)
    for x in (-2.2, 2.2):
        cyl('leg', 0.07, 1.1, (x, 0, 0.55), DARK, verts=12)
    front(D=20, h=5.2, tz=4.6, lens=50)
elif N in (6, 7):  # index bars 2021 = 100 -> 176 / 164
    box('plate', (6.6, 3.0, 0.16), (0, 0, 0.08), WHITE, bevel=0.05)
    k = 0.024
    for x, v, m, name in ((-1.55, 176, RED, 'Panvel'), (1.55, 164, DARK, 'Navi Mumbai')):
        box('b100', (0.9, 0.9, 100 * k), (x - 0.62, 0, 0.16 + 50 * k), CONC, bevel=0.04)
        T('100', (x - 0.62, -0.5, 0.16 + 100 * k + 0.12), 0.34, DARK, 0.02)
        vv = v if N == 7 else 100
        box('b', (1.1, 1.1, vv * k), (x + 0.55, 0, 0.16 + vv * k / 2), m, bevel=0.05)
        if N == 7:
            T(str(v), (x + 0.55, -0.6, 0.16 + v * k + 0.14), 0.6, m, 0.03)
        T(name, (x, -1.75, 0.2), 0.36 if len(name) < 8 else 0.3, DARK, 0.02, (math.radians(50), 0, 0))
        T('2021', (x - 0.62, -1.2, 0.2), 0.2, CONC, 0.01, (math.radians(50), 0, 0))
        T('2026', (x + 0.55, -1.2, 0.2), 0.2, CONC, 0.01, (math.radians(50), 0, 0))
    front(D=19, h=7.0, tz=3.3, lens=50)
elif N == 8:  # node map: Ulwe / Panvel / Kharghar around the airport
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
    box('rw', (2.6, 0.42, 0.05), (0.1, -0.9, 0.27), DARK, bevel=0.01)       # runway 08/26 runs east-west
    for i in range(5):
        box('d', (0.22, 0.04, 0.01), (-0.9 + i * 0.5, -0.9, 0.3), LINE, bevel=0)
    box('t1', (0.9, 0.35, 0.22), (-0.35, -0.35, 0.36), CREAM, bevel=0.05)      # Terminal 1 north of the runway
    p = make_plane(gear=False)
    p.scale = (0.2, 0.2, 0.2)
    p.location = (0.3, -0.9, 0.75)
    p.rotation_euler = (0, math.radians(-10), 0)
    pin((-2.5, -1.7, 0.25), 1.0)   # Ulwe: west-south-west
    pin((3.0, -0.6, 0.25), 1.0)    # Panvel: east
    pin((0.9, 3.5, 0.25), 1.0)     # Kharghar: north
    studio((0, -11.5, 16.5), (0, 0.6, 0.3), 50)
elif N == 9:  # price line climbs before the airport opens, then flat
    box('plate', (7.0, 2.2, 0.16), (0, 0, 0.08), WHITE, bevel=0.05)
    pts = [(-2.9, 0.7), (-1.8, 1.25), (-0.7, 2.1), (0.4, 3.2), (1.5, 4.3), (2.0, 4.55), (2.9, 4.7)]
    poly = pts + [(x, z - 0.24) for x, z in reversed(pts)]
    prism('line', poly, 0.5, RED, rot=(H, 0, 0), bevel=0.02)
    for i, (x, z) in enumerate(pts[:5] + pts[6:]):
        cyl('stem', 0.02, z - 0.3, (x, 0, (z - 0.3) / 2 + 0.16), CONC, verts=8)
        T(str(2021 + i), (x, -0.85, 0.2), 0.24, DARK, 0.01, (math.radians(50), 0, 0))
    box('pole', (0.07, 0.07, 6.3), (2.0, 0.5, 3.3), DARK, bevel=0)
    box('flag', (1.9, 0.08, 0.55), (1.15, 0.5, 6.2), DARK, bevel=0.04)
    T('DEC 2025', (1.15, 0.44, 6.07), 0.27, YEL, 0.01)
    p = make_plane(gear=False)
    p.scale = (0.33, 0.33, 0.33)
    p.location = (0.55, -0.1, 3.95)
    p.rotation_euler = (0, math.radians(-44), 0)
    front(D=20, h=6.5, tz=4.0, lens=50)
elif N == 10:  # Panvel supply: 42,330+ homes, 91% under construction
    flat_tower((-3.4, 3.4, 0), floors=14)
    frame_tower((0.2, 3.0, 0), floors=11)
    frame_tower((3.8, 2.6, 0), floors=8)
    frame_tower((-2.2, -1.2, 0), floors=6)
    frame_tower((1.6, -1.6, 0), floors=9)
    crane((5.6, -0.6, 0), h=8.6, jib=4.8, rz=math.radians(160))
    crane((-5.2, 0.2, 0), h=6.4, jib=3.6, rz=math.radians(20))
    studio((13.0, -24.0, 15.0), (0.2, 0.6, 5.2), 50)
elif N == 11:  # two roads: a home to live in / only an investment
    for s in (-1, 1):
        box('road', (1.3, 7.2, 0.06), (s * 1.75, 2.0, 0.03), DARK, bevel=0.01, rot=(0, 0, -s * math.radians(26)))
        for i in range(6):
            box('dash', (0.1, 0.5, 0.02), (s * (0.45 + i * 0.5), -0.7 + i * 1.03, 0.07), LINE, bevel=0, rot=(0, 0, -s * math.radians(26)))
    box('stem', (1.3, 4.0, 0.06), (0, -3.0, 0.03), DARK, bevel=0.01)
    house((-3.3, 6.0, 0), 1.25)
    tree((-4.9, 5.0, 0), 1.3)
    p = make_plane()
    p.scale = (0.42, 0.42, 0.42)
    p.location = (3.2, 6.4, 0.5)
    p.rotation_euler = (0, 0, math.radians(200))
    coins((2.2, 4.9, 0), 7)
    coins((3.2, 4.6, 0), 4)
    car((0, -3.2, 0.06), rz=H, m=RED)
    studio((0, -14.0, 15.0), (0, 1.6, 0.4), 50)
elif N == 12:  # the 3 checks: three bags through the scanner
    scanner()
    suitcase((-3.25, 0, 1.05), RED, rz=H, s=0.8)
    suitcase((2.2, 0, 1.05), WHITE, rz=H, s=0.8)
    suitcase((3.55, 0, 1.05), DARK, rz=H, s=0.8)
    front(D=21, h=6.0, tz=3.3, lens=44)
elif N == 13:  # check 3 detail: drive it yourself, time it
    box('road', (30, 2.6, 0.06), (0, 0, 0.03), DARK, bevel=0.01)
    for i in range(-7, 8):
        box('dash', (0.9, 0.1, 0.02), (i * 1.8, 0, 0.07), LINE, bevel=0)
    car((-0.6, -0.5, 0.06), m=RED)
    stopwatch((0.0, 1.2, 4.3), 1.25)
    make_tower((2.4, 3.4, 0)).scale = (0.5, 0.5, 0.5)
    front(D=17, h=5.0, tz=3.2, lens=50)
elif N == 14:  # end: airport again, wide
    airport_set(hero=(6.0, 14.0, 8.5, -10), title=False)
    studio((8.5, -26.0, 10.0), (0.5, 12.0, 6.0), 40)
S.render.resolution_percentage = 50
bpy.ops.render.render(write_still=True)
