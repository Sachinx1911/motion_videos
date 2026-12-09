# NMIA hero set in the "studio toy" look, built from the user's refs (refs/): runway 08 with real markings,
# Terminal 1 (round lotus-roof head house + long pier with jet bridges), apron, taxiways, airliner, 3D title.
# Run: blender -b -P blender/airport.py -- /abs/out.png            (still)
#      blender -b -P blender/airport.py -- /abs/frames/f_ anim     (take-off clip)
import bpy, sys, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'kit.py')).read())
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


# ---------------- layout (camera looks along +Y, like refs/nmia_runway_aerial.png) ----------------
RX = 6.0
make_runway(RX, -6, 80)
pill('taxiP', 1.6, 42, 1.5, 76, TAXI)            # parallel taxiway
box('tline', (0.06, 74, 0.02), (1.6, 42, 0.115), YEL, bevel=0)
for y in (6, 20, 34, 48):                          # connectors runway <-> taxiway
    box('conn', (2.6, 1.4, 0.1), (3.0, y, 0.058), TAXI, bevel=0.02)
    pill('isle', 3.07, y + 7, 1.0, 11.0, ISLE, z=0.07, h=0.13)   # islands between
box('apron', (11.5, 40, 0.08), (-5.2, 26, 0.04), APRON, bevel=0.03)
PX = -6.2
make_terminal(PX, 9, 33)
make_tower((-12.0, 36, 0))
for i, y in enumerate((13.0, 17.8, 22.6, 27.4)):  # parked planes at the gates, nose to the pier
    p = make_plane()
    p.scale = (0.52, 0.52, 0.52)
    p.location = (PX + 4.6, y, 0.6)
    p.rotation_euler = (0, 0, math.pi)
FONT = os.path.join(HERE, '..', 'site', 'a', 'Poppins-ExtraBold.ttf')
t1 = text3d('Navi Mumbai', (-2.0, 0.4, 0.05), 1.75, RED, FONT, 0.16)
t2 = text3d('International Airport', (-2.0, -1.6, 0.05), 0.95, DARK, FONT, 0.12)

plane = make_plane()
plane.location = (RX, 3.0, 5.0)
plane.rotation_euler = (0, math.radians(-12), -H)

bpy.ops.mesh.primitive_plane_add(size=900, location=(0, 0, 0))
finish(bpy.context.object, FLOOR)

# ---------------- light / world / camera ----------------
W = D.worlds.new('w')
S.world = W
W.use_nodes = True
bg = W.node_tree.nodes['Background']
bg.inputs[0].default_value = (*hexc('#E6E7E9'), 1)
bg.inputs[1].default_value = 0.5
nt = W.node_tree
bg2 = nt.nodes.new('ShaderNodeBackground')  # camera sees the lit-floor tone -> no horizon line
bg2.inputs[0].default_value = (*hexc('#D8DADF'), 1)
lp = nt.nodes.new('ShaderNodeLightPath')
mx = nt.nodes.new('ShaderNodeMixShader')
nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0])
nt.links.new(bg.outputs[0], mx.inputs[1])
nt.links.new(bg2.outputs[0], mx.inputs[2])
nt.links.new(mx.outputs[0], nt.nodes['World Output'].inputs['Surface'])
sun = D.objects.new('sun', D.lights.new('sun', 'SUN'))
S.collection.objects.link(sun)
sun.data.energy = 2.7
sun.data.angle = math.radians(9)
sun.rotation_euler = (math.radians(40), math.radians(8), math.radians(-38))

cam = D.objects.new('cam', D.cameras.new('cam'))
S.collection.objects.link(cam)
S.camera = cam
cam.data.lens = 44
cam.location = (4.6, -30.0, 13.5)
tgt = Vector((0.5, 11.0, 2.6))
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()

S.render.resolution_x, S.render.resolution_y = 1080, 1920
S.render.image_settings.file_format = 'PNG'
S.render.engine = 'BLENDER_EEVEE'
for k, v in (('taa_render_samples', 64), ('use_raytracing', True), ('use_shadows', True)):
    try:
        setattr(S.eevee, k, v)
    except Exception as e:
        print('skip', k, e)
S.view_settings.view_transform = 'Standard'
S.render.filepath = OUT
if len(argv) > 1 and argv[1] == 'anim':
    S.render.fps = 30
    S.frame_start, S.frame_end = 1, 90
    for f, y, z, pit in ((1, 44.0, 1.08, 0), (40, 26.0, 1.08, 0), (52, 21.5, 1.4, -8), (90, 6.0, 5.2, -13)):
        plane.location = (RX, y, z)
        plane.rotation_euler = (0, math.radians(pit), -H)
        plane.keyframe_insert('location', frame=f)
        plane.keyframe_insert('rotation_euler', frame=f)
    c0 = cam.location.copy()
    cam.keyframe_insert('location', frame=1)
    cam.location = c0 + (tgt - c0) * 0.06
    cam.keyframe_insert('location', frame=90)
    bpy.ops.render.render(animation=True)
else:
    bpy.ops.render.render(write_still=True)
