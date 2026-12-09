# Security-check set for the "3 checks" beat: x-ray scanner + belt + 3 suitcases + walk-through gate + boarding pass.
# Built from refs/scanner.png, security_gate.png, suitcase_*.png, boarding_pass.png.
# Run: blender -b -P blender/security.py -- /abs/out.png
import bpy, sys, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'kit.py')).read())
H = math.pi / 2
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


scanner()
suitcase((-3.0, 0, 1.05), RED, rz=H, s=0.78)
suitcase((2.6, 0, 1.05), WHITE, rz=H, s=0.78)
suitcase((4.9, -1.7, 0), DARK, rz=0.6)
gate((2.6, 3.9, 0))
boarding_pass((0.6, -4.4, 0.95), (math.radians(-20), math.radians(6), math.radians(40)))
studio((10.5, -12.5, 9.5), (0.9, -0.3, 1.3), lens=50)
bpy.ops.render.render(write_still=True)
