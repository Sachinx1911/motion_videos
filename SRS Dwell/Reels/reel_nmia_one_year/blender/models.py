# shared models, cut from airport.py / security.py / towers.py (exec after kit.py)

H = math.pi / 2
CREAM = mat('cream', hexc('#EFE6D2'), 0.45, coat=0.2)
APRON = mat('apron', hexc('#B9BCC2'), 0.8)
TAXI = mat('taxi', hexc('#4A4E55'), 0.6)
ISLE = mat('isle', hexc('#E4E5E8'), 0.85)
YEL = mat('yel', hexc('#F4C430'), 0.5)
FLOOR.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*hexc('#D2D4D8'), 1)


def make_plane(gear=True):
    """A320-like, nose +X, length ~7. White body, red tail + engine intakes (refs/plane_*.png)."""
    P = empty('plane')
    cyl('fus', 0.5, 4.6, (0, 0, 0), WHITE, rot=(0, H, 0), parent=P)
    ball('nose', (1.25, 0.5, 0.5), (2.3, 0, 0), WHITE, parent=P)
    cyl('tailcone', 0.5, 2.1, (-3.32, 0, 0.13), WHITE, rot=(0, -H - 0.125, 0), parent=P, r2=0.13)
    for s in (1, -1):  # cockpit windows
        box('ck', (0.34, 0.05, 0.13), (2.92, s * 0.27, 0.2), GLASS, bevel=0.02, parent=P, rot=(0.25 * s, 0.35, s * 0.62))
    box('ckf', (0.05, 0.3, 0.13), (3.12, 0, 0.2), GLASS, bevel=0.02, parent=P, rot=(0, 0.4, 0))
    for i in range(17):
        box('win', (0.1, 1.012, 0.11), (-2.0 + i * 0.25, 0, 0.14), GLASS, bevel=0.02, parent=P)
    for x in (2.35, -2.3):
        box('door', (0.26, 1.006, 0.5), (x, 0, 0.05), mat('door', hexc('#DADBDD'), 0.4), bevel=0.02, parent=P)
    wing = [(1.0, 0), (-0.55, 3.9), (-1.05, 3.9), (-0.95, 0)]
    prism('wingL', wing, 0.1, WHITE, loc=(0.35, 0.3, -0.22), rot=(0.09, 0, 0), parent=P)
    prism('wingR', [(x, -y) for x, y in reversed(wing)], 0.1, WHITE, loc=(0.35, -0.3, -0.22), rot=(-0.09, 0, 0), parent=P)
    wl = [(0.0, 0), (-0.25, 0.55), (-0.5, 0.55), (-0.5, 0)]
    for s in (1, -1):
        prism('winglet', wl, 0.06, RED, loc=(-0.2, s * 4.17, 0.13), rot=(H, 0, 0), parent=P)
    st = [(0.5, 0), (-0.15, 1.5), (-0.5, 1.5), (-0.45, 0)]
    prism('stabL', st, 0.07, WHITE, loc=(-3.6, 0.12, 0.25), parent=P)
    prism('stabR', [(x, -y) for x, y in reversed(st)], 0.07, WHITE, loc=(-3.6, -0.12, 0.25), parent=P)
    fin = [(0.95, 0), (-0.35, 1.55), (-0.85, 1.55), (-0.5, 0)]
    prism('fin', fin, 0.09, RED, loc=(-3.45, 0.045, 0.42), rot=(H, 0, 0), parent=P)
    for s in (1, -1):
        cyl('eng', 0.3, 1.0, (0.75, s * 1.55, -0.58), WHITE, rot=(0, H, 0), parent=P)
        cyl('lip', 0.26, 1.02, (0.76, s * 1.55, -0.58), RED, rot=(0, H, 0), parent=P)
        cyl('fan', 0.1, 1.06, (0.77, s * 1.55, -0.58), DARK, rot=(0, H, 0), parent=P)
        box('pylon', (0.55, 0.07, 0.22), (0.6, s * 1.55, -0.33), WHITE, bevel=0.01, parent=P)
    if gear:
        for x, y in ((2.3, 0), (-0.25, 0.75), (-0.25, -0.75)):
            cyl('leg', 0.04, 0.5, (x, y, -0.7), DARK, parent=P, verts=12)
            for dy in (0.09, -0.09):
                cyl('wheel', 0.15, 0.08, (x, y + dy, -0.93), DARK, rot=(H, 0, 0), parent=P, verts=24)
    return P


def make_runway(x0, y0, y1, w=4.4):
    """Runway along +Y with threshold bars, aiming points, touchdown zone bars, centre dashes (refs/nmia_runway_aerial.png)."""
    L = y1 - y0
    box('rw', (w, L, 0.1), (x0, (y0 + y1) / 2, 0.05), DARK, bevel=0.02)
    z = 0.105
    for s in (1, -1):
        box('edge', (0.09, L - 1, 0.02), (x0 + s * (w / 2 - 0.2), (y0 + y1) / 2, z), LINE, bevel=0)
        for i in range(6):  # threshold "piano keys"
            box('key', (0.2, 2.3, 0.02), (x0 + s * (0.3 + i * 0.3), y0 + 2.2, z), LINE, bevel=0)
        box('aim', (0.5, 2.6, 0.02), (x0 + s * 0.9, y0 + 16, z), LINE, bevel=0)
        for k, n in ((9, 3), (12.5, 3), (20.5, 2), (24, 2), (28, 1)):
            for i in range(n):
                box('tdz', (0.16, 1.3, 0.02), (x0 + s * (0.7 + i * 0.26), y0 + k, z), LINE, bevel=0)
    y = y0 + 5.5
    while y < y1 - 3:
        box('dash', (0.14, 1.6, 0.02), (x0, y, z), LINE, bevel=0)
        y += 3.2
    box('thr', (w - 0.5, 0.12, 0.02), (x0, y0 + 0.6, z), LINE, bevel=0)


def pill(name, cx, cy, w, l, m, z=0.06, h=0.1):
    """rounded 'island' / taxi strip: box with fully rounded ends"""
    o = box(name, (w, l, h), (cx, cy, z), m, bevel=0)
    md = o.modifiers.new('r', 'BEVEL')
    md.width = w * 0.45
    md.segments = 8
    md.limit_method = 'ANGLE'
    md.affect = 'VERTICES'
    return o


def make_terminal(px, y0, y1):
    """T1: pier along Y from y0..y1 at x=px, round head house at the far end (refs/nmia_terminal_aerial.png)."""
    T = empty('terminal')
    L = y1 - y0
    yc = (y0 + y1) / 2
    box('pier', (1.9, L, 0.9), (px, yc, 0.55), WHITE, bevel=0.06, parent=T)
    box('pglassR', (0.06, L - 0.6, 0.4), (px + 0.95, yc, 0.62), GLASS, bevel=0, parent=T)
    box('pglassL', (0.06, L - 0.6, 0.4), (px - 0.95, yc, 0.62), GLASS, bevel=0, parent=T)
    box('proof', (2.3, L + 0.3, 0.14), (px, yc, 1.06), CREAM, bevel=0.05, parent=T)
    tri = [(0.22, 0), (-0.22, 0.2), (-0.22, -0.2)]
    n = int(L / 2.4)
    for i in range(n):
        y = y0 + 1.6 + i * 2.4
        prism('sky', tri, 0.08, DARK, loc=(px, y, 1.15), rot=(0, 0, H), parent=T, bevel=0)
        for s in (1, -1):  # jet bridges both sides
            box('jb', (1.5, 0.34, 0.3), (px + s * 1.85, y, 0.62), WHITE, bevel=0.04, parent=T)
            box('jbh', (0.42, 0.5, 0.4), (px + s * 2.7, y, 0.6), CREAM, bevel=0.04, parent=T)
            cyl('jbl', 0.06, 0.5, (px + s * 2.6, y, 0.25), DARK, parent=T, verts=10)
    # head house: ellipse body + glass band + big cream lotus roof
    hx, hy, a, b = px - 1.2, y1 + 3.6, 5.2, 4.2
    o = cyl('head', 1, 1.5, (hx, hy, 0.85), WHITE, parent=T, verts=96)
    o.scale = (a * 0.9, b * 0.9, 1)
    o = cyl('hglass', 1, 0.7, (hx, hy, 0.95), GLASS, parent=T, verts=96)
    o.scale = (a * 0.905, b * 0.905, 1)
    o = cyl('hroofrim', 1, 0.16, (hx, hy, 1.66), CREAM, parent=T, verts=96)
    o.scale = (a, b, 1)
    ball('hdome', (a * 0.97, b * 0.97, 0.75), (hx, hy, 1.7), CREAM, parent=T)
    for ring, cnt in ((0.72, 12), (0.42, 7)):  # petal skylights
        for k in range(cnt):
            t = 2 * math.pi * k / cnt + ring
            x, y = ring * a * math.cos(t), ring * b * math.sin(t)
            zz = 1.7 + 0.75 * math.sqrt(max(0, 1 - ring * ring)) * 0.97
            prism('petal', [(0.38, 0), (-0.25, 0.26), (-0.25, -0.26)], 0.06, DARK, loc=(hx + x, hy + y, zz + 0.03),
                  rot=(0, 0, t), parent=T, bevel=0)
    return T


def make_tower(loc):
    T = empty('tower', loc)
    cyl('shaft', 0.42, 5.2, (0, 0, 2.6), WHITE, parent=T, r2=0.32)
    cyl('cab', 0.62, 0.7, (0, 0, 5.5), GLASS, parent=T, r2=0.85)
    cyl('cap', 0.9, 0.16, (0, 0, 5.93), RED, parent=T)
    cyl('mast', 0.03, 0.9, (0, 0, 6.45), DARK, parent=T, verts=8)
    return T


def text3d(body, loc, size, m, font, extrude=0.18, rot=(math.radians(58), 0, 0)):
    cu = D.curves.new(body, 'FONT')
    cu.body = body
    cu.font = D.fonts.load(font)
    cu.size = size
    cu.extrude = extrude
    cu.bevel_depth = 0.012
    cu.align_x = 'CENTER'
    o = D.objects.new(body, cu)
    S.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = rot
    o.data.materials.append(m)
    return o



METAL = mat('metal', hexc('#C6C9CF'), 0.35, metal=0.35)
BELT = mat('belt', hexc('#2B2E33'), 0.7)
GREEN = mat('green', hexc('#22C55E'), 0.3)
GREEN.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (*hexc('#22C55E'), 1)
GREEN.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 1.5


def suitcase(loc, m, rz=0.0, s=1.0):
    P = empty('bag', loc)
    box('shell', (1.0, 0.46, 1.4), (0, 0, 0.87), m, bevel=0.12, parent=P)
    for i in range(5):
        box('rib', (0.1, 0.5, 1.05), (-0.34 + i * 0.17, 0, 0.9), m, bevel=0.03, parent=P)
    box('zip', (1.02, 0.05, 1.42), (0, 0, 0.87), DARK, bevel=0.02, parent=P)
    for x in (-0.36, 0.36):
        box('foot', (0.26, 0.5, 0.14), (x, 0, 0.2), DARK, bevel=0.04, parent=P)
        for y in (-0.16, 0.16):
            cyl('wh', 0.075, 0.06, (x, y, 0.075), DARK, rot=(0, H, 0), parent=P, verts=20)
        cyl('rod', 0.022, 0.5, (x * 0.5, 0.05, 1.8), METAL, parent=P, verts=10)
    box('grip', (0.5, 0.09, 0.08), (0, 0.05, 2.07), DARK, bevel=0.03, parent=P)
    P.rotation_euler = (0, 0, rz)
    P.scale = (s, s, s)
    return P


def scanner():
    P = empty('scanner')
    # belt along X
    box('beltframe', (8.4, 1.5, 0.16), (0, 0, 0.92), METAL, bevel=0.03, parent=P)
    box('belt', (8.3, 1.25, 0.06), (0, 0, 1.02), BELT, bevel=0.01, parent=P)
    for i in range(27):
        box('slat', (0.03, 1.25, 0.065), (-4.0 + i * 0.31, 0, 1.021), DARK, bevel=0, parent=P)
    for x in (-3.9, -2.2, 2.2, 3.9):
        for y in (-0.62, 0.62):
            cyl('leg', 0.06, 0.86, (x, y, 0.43), DARK, parent=P, verts=12)
    # housing
    box('house', (2.6, 2.1, 2.0), (0, 0, 1.85), WHITE, bevel=0.16, parent=P)
    box('skirt', (2.5, 2.0, 0.85), (0, 0, 0.43), METAL, bevel=0.05, parent=P)
    box('tunnel', (2.66, 1.36, 1.02), (0, 0, 1.56), BELT, bevel=0.02, parent=P)
    for sx in (-1, 1):
        for i in range(7):  # lead curtain strips
            box('strip', (0.03, 0.17, 0.95), (sx * 1.335, -0.57 + i * 0.19, 1.58), DARK, bevel=0.005, parent=P)
    box('top', (1.7, 1.5, 0.5), (0.2, 0.1, 3.1), DARK, bevel=0.05, parent=P)
    box('stripe', (2.62, 2.12, 0.1), (0, 0, 2.5), RED, bevel=0.02, parent=P)
    cyl('lampG', 0.08, 0.05, (-1.31, -0.75, 2.25), GREEN, rot=(0, H, 0), parent=P, verts=20)
    cyl('lampR', 0.08, 0.05, (-1.31, 0.75, 2.25), RED, rot=(0, H, 0), parent=P, verts=20)
    # operator screen on the front side (-Y)
    box('arm', (0.08, 0.5, 0.08), (0.5, -1.25, 2.0), DARK, bevel=0.01, parent=P)
    box('mon', (1.0, 0.07, 0.66), (0.5, -1.5, 2.05), DARK, bevel=0.03, parent=P)
    box('scr', (0.9, 0.02, 0.56), (0.5, -1.54, 2.05), GLASS, bevel=0.01, parent=P)
    return P


def gate(loc):
    P = empty('gate', loc)
    for y in (-0.62, 0.62):
        box('post', (0.6, 0.2, 2.9), (0, y, 1.45), WHITE, bevel=0.05, parent=P)
        box('led', (0.05, 0.05, 1.6), (-0.31, y * 0.86, 1.5), GREEN, bevel=0.01, parent=P)
    box('beam', (0.7, 1.6, 0.34), (0, 0, 3.0), WHITE, bevel=0.06, parent=P)
    box('beamstripe', (0.72, 1.3, 0.08), (0, 0, 3.0), RED, bevel=0.01, parent=P)
    return P


def boarding_pass(loc, rot):
    P = empty('pass', loc)
    box('main', (2.3, 0.05, 1.15), (0, 0, 0), RED, bevel=0.015, parent=P)
    box('stub', (0.62, 0.05, 1.15), (1.5, 0, 0), WHITE, bevel=0.015, parent=P)
    for i in range(9):
        box('bar', (0.025 + 0.02 * (i % 3), 0.06, 0.8), (1.28 + i * 0.055, 0, 0), DARK, bevel=0, parent=P)
    for i in range(5):
        box('ln', (0.85 - 0.12 * (i % 2), 0.06, 0.05), (0.52 - 0.06 * (i % 2), 0, 0.32 - i * 0.16), WHITE, bevel=0, parent=P)
    # plane icon (top view) on the left
    ic = empty('icon', (-0.6, -0.03, 0))
    ic.parent = P
    box('f', (0.78, 0.03, 0.12), (0, 0, 0), WHITE, bevel=0.01, parent=ic)
    prism('w', [(0.12, 0), (-0.16, 0.36), (-0.3, 0.36), (-0.12, 0), (-0.3, -0.36), (-0.16, -0.36)], 0.03, WHITE,
          rot=(H, 0, 0), parent=ic, bevel=0)
    prism('t', [(-0.28, 0), (-0.4, 0.15), (-0.47, 0.15), (-0.38, 0), (-0.47, -0.15), (-0.4, -0.15)], 0.03, WHITE,
          rot=(H, 0, 0), parent=ic, bevel=0)
    ic.rotation_euler = (0, math.radians(-30), 0)
    P.rotation_euler = rot
    return P


CONC = mat('conc', hexc('#B4B7BD'), 0.8)
LEAF = mat('leaf', hexc('#5DAA5A'), 0.6)
TRUNK = mat('trunk', hexc('#7A5A45'), 0.8)
PAVE = mat('pave', hexc('#ECEDEF'), 0.8)
FH = 0.5  # floor height


def tree(loc, s=1.0):
    P = empty('tree', loc)
    cyl('tr', 0.06, 0.7, (0, 0, 0.35), TRUNK, parent=P, verts=10)
    bpy.ops.mesh.primitive_ico_sphere_add(radius=0.42, subdivisions=2, location=(0, 0, 0.95))
    finish(bpy.context.object, LEAF, parent=P)
    P.scale = (s, s, s)
    return P


def flat_tower(loc, floors=12, w=2.6, d=2.4, accent=RED):
    """white tower, accent colour band with balconies on the front (-Y) and side (+X) faces"""
    P = empty('tower', loc)
    h = floors * FH
    box('plot', (w + 2.4, d + 2.4, 0.1), (0, 0, 0.05), PAVE, bevel=0.03, parent=P)
    box('podium', (w + 0.1, d + 0.1, 0.7), (0, 0, 0.45), DARK, bevel=0.03, parent=P)
    box('pglass', (w * 0.7, 0.05, 0.42), (0, -d / 2 - 0.05, 0.42), GLASS, bevel=0.01, parent=P)
    z0 = 0.8
    box('body', (w, d, h), (0, 0, z0 + h / 2), WHITE, bevel=0.04, parent=P)
    box('bandF', (w * 0.36, 0.08, h), (w * 0.18, -d / 2, z0 + h / 2), accent, bevel=0.01, parent=P)
    box('bandS', (0.08, d * 0.36, h), (w / 2, -d * 0.18, z0 + h / 2), accent, bevel=0.01, parent=P)
    for f in range(floors):
        z = z0 + f * FH + 0.27
        for x in (-w * 0.33, -w * 0.1):  # front windows
            box('w', (w * 0.15, 0.05, 0.26), (x, -d / 2 - 0.01, z), GLASS, bevel=0.01, parent=P)
        box('wb', (w * 0.26, 0.05, 0.3), (w * 0.18, -d / 2 - 0.045, z), GLASS, bevel=0.01, parent=P)
        box('balF', (w * 0.4, 0.3, 0.05), (w * 0.18, -d / 2 - 0.15, z - 0.2), WHITE, bevel=0.01, parent=P)
        box('railF', (w * 0.4, 0.03, 0.16), (w * 0.18, -d / 2 - 0.29, z - 0.1), WHITE, bevel=0.005, parent=P)
        for y in (d * 0.12, d * 0.34):  # side windows
            box('w', (0.05, d * 0.15, 0.26), (w / 2 + 0.01, y, z), GLASS, bevel=0.01, parent=P)
        box('wbs', (0.05, d * 0.26, 0.3), (w / 2 + 0.045, -d * 0.18, z), GLASS, bevel=0.01, parent=P)
        box('balS', (0.3, d * 0.4, 0.05), (w / 2 + 0.15, -d * 0.18, z - 0.2), WHITE, bevel=0.01, parent=P)
    box('roof', (w + 0.2, d + 0.2, 0.12), (0, 0, z0 + h + 0.06), WHITE, bevel=0.03, parent=P)
    box('lift', (w * 0.4, d * 0.4, 0.45), (-w * 0.1, d * 0.1, z0 + h + 0.34), WHITE, bevel=0.04, parent=P)
    box('liftcap', (w * 0.46, d * 0.46, 0.06), (-w * 0.1, d * 0.1, z0 + h + 0.58), accent, bevel=0.02, parent=P)
    for x, y in ((w / 2 + 0.75, -d / 2 - 0.75), (-w / 2 - 0.7, -d / 2 - 0.75), (w / 2 + 0.75, d / 2 + 0.5)):
        tree((x, y, 0.1)).parent = P
    return P


def frame_tower(loc, floors=9, w=2.6, d=2.4):
    """under construction: slabs + columns, no walls"""
    P = empty('frame', loc)
    box('plot', (w + 2.4, d + 2.4, 0.1), (0, 0, 0.05), PAVE, bevel=0.03, parent=P)
    for f in range(floors + 1):
        box('slab', (w, d, 0.07), (0, 0, 0.14 + f * FH), CONC, bevel=0.01, parent=P)
    for x in (-w / 2 + 0.1, 0, w / 2 - 0.1):
        for y in (-d / 2 + 0.1, 0, d / 2 - 0.1):
            box('col', (0.12, 0.12, floors * FH), (x, y, 0.14 + floors * FH / 2), CONC, bevel=0, parent=P)
    for f in range(0, floors, 2):  # safety net bands
        box('net', (w + 0.06, 0.03, 0.16), (0, -d / 2 - 0.02, 0.42 + f * FH), RED, bevel=0, parent=P)
    return P


def crane(loc, h=9.0, jib=5.6, rz=0.0):
    P = empty('crane', loc)
    box('base', (0.9, 0.9, 0.2), (0, 0, 0.1), DARK, bevel=0.03, parent=P)
    box('mast', (0.26, 0.26, h), (0, 0, h / 2), RED, bevel=0.02, parent=P)
    for i in range(int(h / 0.6)):
        box('rung', (0.3, 0.3, 0.04), (0, 0, 0.5 + i * 0.6), WHITE, bevel=0, parent=P)
    T = empty('top', (0, 0, h))
    T.parent = P
    box('cab', (0.5, 0.42, 0.42), (0.1, -0.32, -0.1), WHITE, bevel=0.04, parent=T)
    box('cabg', (0.3, 0.03, 0.22), (0.12, -0.54, -0.06), GLASS, bevel=0.01, parent=T)
    box('jib', (jib, 0.2, 0.2), (jib / 2, 0, 0.2), RED, bevel=0.02, parent=T)
    box('cjib', (2.0, 0.2, 0.2), (-1.0, 0, 0.2), RED, bevel=0.02, parent=T)
    box('weight', (0.6, 0.5, 0.55), (-1.75, 0, -0.1), DARK, bevel=0.04, parent=T)
    box('peak', (0.16, 0.16, 1.1), (0, 0, 0.8), RED, bevel=0.02, parent=T)
    cyl('cable', 0.015, 2.6, (jib * 0.72, 0, -1.1), DARK, parent=T, verts=6)
    box('hook', (0.16, 0.16, 0.2), (jib * 0.72, 0, -2.45), DARK, bevel=0.03, parent=T)
    T.rotation_euler = (0, 0, rz)
    return P


# ---- helpers moved from sb.py ----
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


