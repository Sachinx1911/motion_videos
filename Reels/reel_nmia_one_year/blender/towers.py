# Housing set for the "Panvel: 42,330+ new homes, 91% under construction" beat and the node price cards:
# finished flat towers (refs/flat_*.webp) + an under-construction frame with a tower crane + trees.
# Run: blender -b -P blender/towers.py -- /abs/out.png
import bpy, sys, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'kit.py')).read())
H = math.pi / 2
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


flat_tower((-3.3, 1.6, 0), floors=13)
flat_tower((1.0, 4.6, 0), floors=16, accent=DARK)
frame_tower((1.6, -1.4, 0), floors=9)
crane((4.3, 0.6, 0), h=7.6, jib=4.6, rz=math.radians(205))
frame_tower((-2.6, -4.6, 0), floors=5)
studio((15.5, -17.5, 13.0), (0.0, 0.2, 3.6), lens=52)
bpy.ops.render.render(write_still=True)
