"""Submarine reel, version 2 "Vihir": everything is our own model. Metres, fronts face -Y."""
import bpy, bmesh, math, random
import numpy as np
from mathutils import Vector as V, noise
from studio import *
from studio.core import col, link, P
rnd = random.Random(4)
EARTH = [(0, -.28, '#66893a'), (-.28, -.75, '#6b3a20'), (-.75, -2.1, '#94503a'), (-2.1, -3.7, '#b08458'), (-3.7, -5.3, '#86705f'), (-5.3, -8.2, '#5c5560')]
RW = 1.45

_cut = cut
def cut(o, c, **k):
    """Cut for good, so that the hole travels with the object."""
    bpy.context.view_layer.update(); _cut(o, c, **k); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); m = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); o.modifiers.clear(); o.data = m; bpy.data.objects.remove(c); return o
def nofit(o, shadow=False): o['nofit'] = 1; o.visible_shadow = shadow; return o
def ramp(name, stops, z0, z1, solid=True, power=1.):
    """Colour (and alpha) by world height: water, sky cards. stops = (0..1, colour, alpha)."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes.new, nt.links.new; nt.nodes.remove(nt.nodes['Principled BSDF']); g = N('ShaderNodeNewGeometry'); s = N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'], s.inputs[0])
    k = N('ShaderNodeMapRange'); k.inputs['From Min'].default_value = z0; k.inputs['From Max'].default_value = z1; L(s.outputs[2], k.inputs[0]); r = N('ShaderNodeValToRGB'); L(k.outputs[0], r.inputs[0]); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for x, (p, c, a) in zip(e, stops): x.position = p; x.color = (*col(c), a)
    em = N('ShaderNodeEmission'); em.inputs[1].default_value = power; L(r.outputs[0], em.inputs[0]); out = nt.nodes['Material Output']
    if solid: L(em.outputs[0], out.inputs[0]); return m
    t = N('ShaderNodeBsdfTransparent'); x = N('ShaderNodeMixShader'); L(r.outputs[1], x.inputs[0]); L(t.outputs[0], x.inputs[1]); L(em.outputs[0], x.inputs[2]); L(x.outputs[0], out.inputs[0]); m.surface_render_method = 'BLENDED'; m['alpha'] = 1; return m
def quad(pts, mat, name='q'): return nofit(mesh(pts, [tuple(range(len(pts)))], mat, name, smooth=False))
def sky(x, low, top, z0=-9, z1=9, y=11, w=19.5): return quad([(x-w, y, -30), (x+w, y, -30), (x+w, y, 34), (x-w, y, 34)], ramp('sky', [(0, low, 1), (1, top, 1)], z0, z1, power=1.5), 'sky')
def edge(c='#dff6ff', a=.10, e=.8): return M('glow', c, emit=e, alpha=a, edge=True)
def bubbles(c, spread, n, r0=.015, r1=.05, seed=1):
    q = random.Random(seed); b = ball(1, edge('#f2ffff', .22, 1.1), seg=14); out = []
    for i in range(n): r = q.uniform(r0, r1); out.append(copy(b, [c[k]+q.uniform(-spread[k], spread[k]) for k in range(3)], scale=r)); nofit(out[-1])
    bpy.data.objects.remove(b); return out
def rope(a, b, sag=.04, r=.016, m=None): a, b = V(a), V(b); return tube([a.lerp(b, u)-V((0, 0, sag*4*u*(1-u))) for u in (0, .25, .5, .75, 1)], r, m or M('cloth', '#d9bf8c'), 'rope')
def curved(s, size, r, z, mat, ang=0, name='sign'):
    """Letters painted round a drum."""
    o = meshed(text(s, size, mat, depth=.05, bev=0, name=name)); bpy.context.view_layer.update(); mw = o.matrix_world.copy(); b = bmesh.new(); b.from_mesh(o.data); w = max(abs(v.co.x) for v in b.verts)
    for i in range(int(-w/.015), int(w/.015)+1): bmesh.ops.bisect_plane(b, geom=b.verts[:]+b.edges[:]+b.faces[:], plane_co=(i*.015, 0, 0), plane_no=(1, 0, 0))      # small pieces, so long strokes follow the curve
    b.to_mesh(o.data); b.free()
    for v in o.data.vertices: p = mw @ v.co; a = p.x/r; d = r+.004-p.y*.3; v.co = V((math.sin(a)*d, -math.cos(a)*d, p.z+z))
    o.matrix_world.identity(); o.rotation_euler.z = math.radians(ang); return o

# ---------------------------------------------------------------- goat (Sangamneri: white, long hanging ears)
def goat(loc=(0, 0, 0), yaw=0, nod=0, turn=0, tilt=0, mouth=0, lid=0, scale=1., legs=(0, 0, 0, 0), sit=False):
    W, BR, BK = M('clay', '#f3e9d8', sss=.15), M('clay', '#7a4526'), M('black', '#120d0b')
    body = fuse([ball((.155, .27, .17), W, (0, .02, .52)), ball((.14, .15, .165), W, (0, -.17, .54)), ball((.145, .15, .165), W, (0, .20, .53)), tube([(0, -.22, .60), (0, -.31, .72), (0, -.35, .82)], [.10, .082, .072], W)], W, soft=9, voxel=.014, name='goat_body')
    L = []
    for i, (x, y) in enumerate(((.085, -.19), (-.085, -.19), (.085, .21), (-.085, .21))):
        l = group([tube([(x, y, .47), (x, y+(.01 if i < 2 else .03), .27), (x, y, .06)], [.055, .034, .028], W), cyl(.036, .07, M('black', '#2b211d'), (x, y-.006, .035), r2=.028)], (x, y, .47), 'leg'); l.rotation_euler.x = math.radians(legs[i]); L.append(l)
    tail = tube([(0, .33, .62), (0, .40, .70), (0, .41, .77)], [.035, .03, .012], BR); H = (0, -.35, .84); hx = lambda x, y, z: (x, H[1]+y, H[2]+z)
    skull = fuse([ball((.092, .105, .095), W, hx(0, -.03, .04)), ball((.062, .10, .058), W, hx(0, -.13, -.005)), ball((.052, .045, .045), W, hx(0, -.205, -.012))], W, soft=8, voxel=.009, name='goat_head')
    parts = [skull, ball((.034, .018, .022), M('clay', '#e59a92'), hx(0, -.243, .006)), tube([hx(0, -.13, -.055), hx(0, -.13, -.11), hx(0, -.115, -.17)], [.03, .022, .004], BR), ball((.040, .055+.01*mouth, .012+.028*mouth), M('clay', '#8f3038'), hx(0, -.175, -.048-.02*mouth))]
    for s in (1, -1):
        parts += [tube([hx(s*.075, .0, .075), hx(s*.135, .0, .05), hx(s*.165, -.01, -.03), hx(s*.165, -.02, -.12)], [.022, .040, .044, .018], BR), tube([hx(s*.036, .0, .11), hx(s*.05, .035, .19), hx(s*.075, .10, .235), hx(s*.095, .165, .225)], [.024, .019, .013, .004], M('bark', '#6d5a48'))]
        parts += [ball(.036, M('gloss', '#f5c34a'), hx(s*.066, -.088, .062)), ball((.022, .014, .010), BK, hx(s*.078, -.119, .064), (0, 0, s*28)), ball(.0058, M('glow', '#ffffff', emit=2), hx(s*.074, -.131, .073))]
        parts.append(at(cut(ball(.041, W, seg=32), box((.2, .2, .2), loc=(0, 0, -.1+.026-.03*lid), bev=0)), hx(s*.066, -.086, .062), (-8, 0, s*4)))
    head = group(parts, H, 'goat_headgrp'); head.rotation_mode = 'ZXY'; head.rotation_euler = [math.radians(a) for a in (nod, tilt, turn)]
    red = M('cloth', '#d3222a'); coll = [ring(.092, .018, red, (0, -.30, .715), (38, 0, 0)), lathe([(.036, 0), (.030, .015), (.022, .045), (.001, .055)], M('brass'), (0, -.415, .60))]
    g = group([body, tail, head]+L+coll, (0, 0, 0), 'goat'); g.location = loc; g.rotation_euler.z = math.radians(yaw); g.scale = (scale,)*3; return g

# ---------------------------------------------------------------- the drum and its parts (origin = bottom centre)
DR, DH = .37, .86
def drum(half=False, crush=0, name=True):
    b = M('plastic', '#1747d1', rough=.38, wear=.08); r = DR; pr = [(.001, 0), (r-.03, 0), (r, .03), (r, .25), (r+.022, .27), (r+.022, .30), (r, .32), (r, .56), (r+.022, .58), (r+.022, .61), (r, .63), (r, DH-.03), (r+.012, DH), (r-.02, DH), (r-.03, DH-.03), (r-.03, .04), (.001, .04)]
    o = lathe(pr, b, name='drum', seg=96); rim = ring(r+.004, .024, M('plastic', '#ffc21a'), (0, 0, DH)); parts = [o, rim]
    if half: [cut(q, box((2, 1, 3), loc=(0, -.5-.02, .5), bev=0)) for q in parts]
    if crush:
        def f(p, n):
            a = np.arctan2(p[:, 1], p[:, 0]); z = p[:, 2]/DH; w = np.sin(np.clip(z, 0, 1)*math.pi)**.7; return -crush*w*(.10+.075*np.sin(3*a+5*z)+.05*np.sin(5*a-9*z)+.035*np.sin(17*z+2*a))
        bpy.context.view_layer.objects.active = o; md = o.modifiers.new('s', 'SUBSURF'); md.levels = md.render_levels = 2; o2 = meshed(o); o = o2 or o; k = np.zeros((len(o.data.vertices), 3)); co = np.array([v.co for v in o.data.vertices]); d = f(co, None); rr = np.hypot(co[:, 0], co[:, 1])+1e-6
        for v, dd, q in zip(o.data.vertices, d, rr): v.co.x += v.co.x/q*dd*min(1, q/.2); v.co.y += v.co.y/q*dd*min(1, q/.2)
        parts[0] = o
    if name and not half and not crush: parts.append(curved('गण्या 1', .15, DR+.002, .445, M('white', '#fff6df')))
    return parts
def jar_dome(): return [nofit(lathe([(DR-.01, DH), (DR+.01, DH+.10), (DR+.015, DH+.40), (DR-.02, DH+.58), (.24, DH+.72), (.10, DH+.78), (.001, DH+.79)], edge('#eafcff', .10, .9), name='dome')), cyl(.10, .05, M('plastic', '#d3222a'), (0, 0, DH+.80))]
def jars(fill=.7):
    out = []
    for s in (1, -1):
        x = s*.60; p = [(.001, 0), (.15, 0), (.17, .03), (.17, .40), (.13, .48), (.05, .53), (.05, .60)]
        out += [lathe(p, edge('#e8fbff', .16, .9), (x, 0, .10), name='jar'), cyl(.055, .05, M('plastic', '#ffffff'), (x, 0, .71)), rope((s*(DR), 0, .62), (x-s*.05, 0, .60), .0, .02), rope((s*DR, 0, .28), (x-s*.17, 0, .28), .0, .02)]+[ring(.172, .012, M('cloth', '#d9bf8c'), (x, 0, z)) for z in (.24, .44)]
        if fill > .02: h = .42*fill; out.append(lathe([(.001, .01), (.145, .01), (.160, .035), (.160, h), (.001, h)], M('glow', '#1fa8ff', emit=.85), (x, 0, .10), name='jarwater'))
    return out
def querns():
    out = []; st = M('stone', '#6f6a70')
    for s in (1, -1):
        x = s*.72; out += [cyl(.29, .13, st, (x, -.02, .30), (90, 0, 0), bev=.03), cyl(.27, .12, M('stone', '#857f83'), (x, -.16, .30), (90, 0, 0), bev=.03), cyl(.05, .30, M('black', '#1b1718'), (x, -.12, .30), (90, 0, 0)), cyl(.022, .16, 'wood', (x+s*.17, -.28, .36), (90, 0, 0)), rope((s*DR, -.02, DH-.10), (x, -.10, .585), .0, .022), rope((x, -.24, .585), (x, .06, .585), 0, .022)]
    return out
def pump(z=0): c = M('gloss', '#e8262c'); s = M('steel'); return [cyl(.032, .42, c, (0, 0, .21+z)), cyl(.011, .30, s, (0, 0, .52+z)), cyl(.018, .26, 'wood', (0, 0, .67+z), (0, 90, 0)), box((.20, .07, .025), 'dark_steel', (0, 0, .01+z))]
def hose(s, a): return tube([V(a), V(a)+V((s*.12, -.10, .10)), V((s*.45, -.12, DH+.12)), V((s*.60, 0, .76))], .013, M('rubber'), 'hose')
def fan():
    """Table fan, faces +X, origin at its hub."""
    g = M('gloss', '#19a56f'); wire = M('steel'); bl = []
    for i in range(4): a = i*90; p = plate([(.03, -.02), (.10, -.085), (.24, -.075), (.27, .02), (.20, .085), (.06, .05)], .012, M('gloss', '#ffd23a'), rot=(0, 0, a), name='blade'); bl.append(p)
    parts = bl+[cyl(.045, .10, g, (0, 0, .02)), cyl(.085, .20, g, (0, 0, -.16), bev=.03)]+[ring(r, .008, wire, (0, 0, z)) for r, z in ((.30, 0), (.31, -.05), (.22, .055), (.12, .075))]+[tube([(math.cos(a)*.08, math.sin(a)*.08, .08), (math.cos(a)*.22, math.sin(a)*.22, .055), (math.cos(a)*.31, math.sin(a)*.31, -.03), (math.cos(a)*.2, math.sin(a)*.2, -.09)], .005, wire) for a in [k*math.tau/14 for k in range(14)]]
    q = group(parts, name='fan'); q.rotation_euler = (0, math.radians(90), 0); return q
def bat(): w = M('wood', '#e0b878', vary=(.15, .05)); return group([plate([(-.055, 0), (.055, 0), (.06, .42), (.03, .50), (-.03, .50), (-.06, .42)], .04, w, name='bat'), cyl(.018, .26, M('cloth', '#c4242c'), (0, .62, 0), (90, 0, 0))], name='batg')

# ---------------------------------------------------------------- water elephant: "pressure" as a weight
def elephant():
    m = M('glow', '#58c8ff', emit=.95, alpha=.42, edge=True); P_ = [ball((.62, .85, .60), m, (0, .15, 1.15)), ball((.44, .42, .45), m, (0, -.82, 1.45)), tube([(0, -1.12, 1.40), (0, -1.36, 1.15), (0, -1.42, .80), (0, -1.56, .58), (0, -1.76, .62)], [.19, .15, .12, .095, .075], m)]+[tube([(x, y, .95), (x, y, .5), (x*1.02, y, .03)], [.24, .20, .22], m) for x in (.33, -.33) for y in (-.40, .68)]
    b = fuse(P_, m, soft=8, voxel=.035, name='elephant'); ear = [ball((.40, .05, .44), m, (s*.60, -.70, 1.45), (0, 0, s*-28)) for s in (1, -1)]; eye = [ball(.05, M('glow', '#ffffff', emit=1.2), (s*.30, -1.11, 1.55)) for s in (1, -1)]+[ball(.028, M('black'), (s*.31, -1.15, 1.55)) for s in (1, -1)]
    tk = [tube([(s*.17, -1.12, 1.22), (s*.22, -1.34, 1.08), (s*.23, -1.52, 1.12)], [.045, .036, .010], M('glow', '#f2fbff', emit=1)) for s in (1, -1)]; return group([b]+ear+eye+tk, name='eleph')

# ---------------------------------------------------------------- well cut like a cake
def stones(z0, z1, r0, r1, n=11, h=.22, full=False, name='lining'):
    VV, FF, CC = [], [], []; a1 = math.tau if full else math.pi; rows = int(round((z1-z0)/h)); h = (z1-z0)/rows; n = n*2 if full else n
    for j in range(rows):
        off = .5*(j % 2)
        for i in range(-1, n+1):
            a, b = (i+off)/n*a1, (i+1+off)/n*a1
            if not full: a, b = max(a, 0), min(b, a1)
            elif i in (-1, n): continue
            if b-a < .03: continue
            g = .012; ri = r0+rnd.uniform(-.02, .03); k = len(VV); c = rnd.choice(('#8c7f74', '#a08f7e', '#776d68', '#b09a82', '#91786a')); s = rnd.uniform(.85, 1.1); cc = [x*s for x in col(c)]
            for z in (z0+j*h+g, z0+(j+1)*h-g):
                for r, t in ((ri, a+g/r0), (ri, b-g/r0), (r1, b-g/r0), (r1, a+g/r0)): VV.append((r*math.cos(t), r*math.sin(t), z)); CC.append(cc)
            FF += [(k+3, k+2, k+1, k), (k+4, k+5, k+6, k+7), (k, k+1, k+5, k+4), (k+1, k+2, k+6, k+5), (k+2, k+3, k+7, k+6), (k+3, k, k+4, k+7)]
    o = mesh(VV, FF, M('stone', vcol=True, vary=None, bump=(.05, .5)), name, smooth=False); at_ = o.data.color_attributes.new('paint', 'FLOAT_COLOR', 'POINT'); at_.data.foreach_set('color', np.c_[np.array(CC), np.ones(len(CC))].astype('f').ravel()); bevel(o, .018, 2); return o
def well(depth=7.2, water=-1.35, W=3.0, D=4.6):
    P_ = []
    for a, b, c in EARTH:
        q = box((2*W, D, a-b), M('soil', c, vary=(.22, .5)), (0, D/2, (a+b)/2), bev=.02, name='earth'); cut(q, cyl(RW+.18, 30, loc=(0, 0, 15-depth), bev=0)); P_.append(q)
        if a < -.3:
            for _ in range(9): x = rnd.choice((-1, 1))*rnd.uniform(RW+.4, W-.2); P_.append(at(rock(rnd.uniform(.10, .30), M('stone', '#b59a80' if a > -3 else '#8d8794'), rnd.randrange(99)), (x, .03, rnd.uniform(b+.1, a-.1))))
    P_ += [cyl(RW+.2, .3, M('mud', '#4d4038'), (0, 0, -depth-.14), bev=0)]; cut(P_[-1], box((9, 4, 3), loc=(0, -2, -depth), bev=0))
    P_ += [stones(-depth, .0, RW, RW+.22), stones(.0, .44, RW-.02, RW+.30, h=.22, name='parapet')]
    wd = M('wood', '#6d4526'); P_ += [tube([(s*(RW+.14), .55, 0), (s*(RW+.10), .55, 2.35)], [.075, .06], wd) for s in (1, -1)]+[cyl(.055, 3.5, wd, (0, .55, 2.3), (0, 90, 0)), ring(.20, .035, M('dark_steel'), (0, .55, 2.02), (0, 90, 0)), cyl(.03, .1, 'steel', (0, .55, 2.02), (0, 90, 0))]
    hs = house(2.5, 1.9, 1.65, wall='plaster', roof='#b8452a', loc=(-1.55, 3.3, 0)); tr = tree('round', 4.6, None, (1.75, 3.5, 0), 4200); P_ += [hs, tr, grass(5.8, 130, .13, keep=lambda x, y: math.hypot(x, y) > RW+.42 and 0.03 < y < D-.1, center=(0, D/2))]
    P_ += [cyl(.24, .5, M('clay', '#c4552d'), (2.35, 1.1, .25), r2=.30, bev=.03), bush(.42, loc=(2.35, 1.1, .62))]
    g = group([q for q in P_ if q], name='well'); return g
def wellwater(x, z=-1.35, depth=7.2, dark=.62):
    top = ramp('wtop', [(0, '#1ba39a', .0), (1, '#8af0de', .55)], z-1, z, False); a = [math.pi*i/40 for i in range(41)]; o = quad([(x+RW*math.cos(t), RW*math.sin(t), z) for t in a], top, 'wtop')
    f = ramp('wfront', [(0, '#04303c', dark), (.55, '#0a7f86', dark*.46), (1, '#25c8b6', .12)], -depth, z, False); quad([(x-RW, .0, -depth), (x+RW, .0, -depth), (x+RW, .0, z), (x-RW, .0, z)], f, 'wfront'); line = tube([(x-RW, -.004, z), (x+RW, -.004, z)], .016, M('glow', '#d8fff4', emit=1.1)); nofit(line)
    for i, (dx, w, s) in enumerate(((-.7, .16, .5), (-.1, .28, .3), (.6, .13, .55))): quad([(x+dx-w, .9, z), (x+dx+w, .9, z), (x+dx+w*2+s, .7, z-4.2), (x+dx-w*2+s, .7, z-4.2)], ramp('ray', [(0, '#c8fff0', 0), (1, '#d8fff4', .15)], z-4.2, z, False), 'ray')

# ---------------------------------------------------------------- sea cut like jelly
def seaslab(x, W, depth, D=5., cols=('#0a1c4a', '#0d5c94', '#35c4d8'), front=.34, z=0., amp=.12, bed='#c9a06b', reef=True):
    n = 60; k = 24; VV = [(x-W+2*W*i/n, D*j/k, z+amp*(math.sin(i*.42+j*.5)+.6*math.sin(i*.9-j*.7))) for j in range(k+1) for i in range(n+1)]; FF = [(j*(n+1)+i, j*(n+1)+i+1, (j+1)*(n+1)+i+1, (j+1)*(n+1)+i) for j in range(k) for i in range(n)]
    mesh(VV, FF, M('ice', '#6fe0e4', rough=.2, sss=0, bump=(.6, .25), emit=.22), 'seatop')['nofit'] = 1; lip = [(p[0], p[1]-.01, p[2]) for p in VV[:n+1]]; nofit(tube(lip, .022*W/3.5, M('glow', '#e6ffff', emit=1.15)))
    b = ramp('seaback', [(0, cols[0], 1), (.6, cols[1], 1), (1, cols[2], 1)], z-depth, z); quad([(x-W, D, z-depth), (x+W, D, z-depth), (x+W, D, z+.05), (x-W, D, z+.05)], b, 'seaback')
    f = ramp('seafront', [(0, cols[0], front*1.5), (.6, cols[1], front), (1, cols[2], front*.55)], z-depth, z, False); nofit(mesh([(a[0], 0, z-depth) for a in lip]+lip, [(i, i+1, n+1+i+1, n+1+i) for i in range(n)], f, 'seafront'))
    for s in (-1, 1): quad([(x+s*W, 0, z-depth), (x+s*W, D, z-depth), (x+s*W, D, z), (x+s*W, 0, z+0)], b, 'seaside')
    G = [(x-W+2*W*i/40, D*j/12, z-depth+.35+.22*noise.noise((x+i*.23, j*.3, 0))*2+.03*D*j/12) for j in range(13) for i in range(41)]; GF = [(j*41+i, j*41+i+1, (j+1)*41+i+1, (j+1)*41+i) for j in range(12) for i in range(40)]; m0 = len(G); G += [(G[i][0], 0, z-depth-.55) for i in range(41)]; GF += [(m0+i, m0+i+1, i+1, i) for i in range(40)]; mesh(G, GF, M('sand', bed), 'bed')['nofit'] = 1
def fish(c='#ff7a2f', band='#fff3dc'):
    b = loft([(-.26, .012, .02, 0, 2), (-.20, .05, .075, 0, 2), (-.06, .078, .135, 0, 2), (.08, .062, .115, 0, 2), (.20, .022, .04, 0, 2), (.24, .010, .030, 0, 2)], M('gloss', c, rough=.35), 32, 'fish'); f = M('gloss', band, rough=.4)
    tl = plate([(0, 0), (.13, .12), (.10, 0), (.13, -.12)], .012, f, (0, .22, 0), (90, 0, 90)); dr = plate([(-.12, 0), (-.02, .12), (.12, .06), (.12, 0)], .012, f, (0, 0, .10), (90, 0, 90)); fl = [plate([(0, 0), (.10, .03), (.08, -.06)], .01, f, (s*.065, -.04, -.03), (60, 0, 0 if s > 0 else 180)) for s in (1, -1)]
    ey = [ball(.030, M('white'), (s*.042, -.175, .035)) for s in (1, -1)]+[ball(.017, M('black'), (s*.060, -.188, .037)) for s in (1, -1)]; return group([b, tl, dr]+fl+ey, name='fish')
def weed(h=1., c='#e0457b', seed=0):
    q = random.Random(seed); m = M('clay', c); return group([tube([(x := q.uniform(-.2, .2), y := q.uniform(-.15, .15), 0), (x*1.5+q.uniform(-.1, .1), y, h*.4), (x*2.2+q.uniform(-.15, .15), y, h*q.uniform(.7, 1))], [.05, .04, .022], m) for _ in range(9)], name='weed')

# ---------------------------------------------------------------- submarines
def bigsub(L=13.):
    k = L/13; bk, rd = M('paint', '#2a3440', rough=.45), M('paint', '#a3262a'); S_ = [(-6.5, .05, .05, 0, 2), (-6.3, .45, .45, 0, 2), (-5.6, .85, .85, 0, 2), (-4.4, 1.05, 1.05, 0, 2), (2.6, 1.05, 1.05, 0, 2), (4.8, .70, .72, .05, 2), (6.1, .25, .27, .1, 2), (6.5, .06, .06, .1, 2)]
    h = loft(S_, bk, name='hull'); h.data.materials.append(rd); [setattr(p, 'material_index', 1) for p in h.data.polygons if p.center.z < -.30]
    t = loft([(-.95, .04, .7, 0, 2), (-.8, .26, .75, 0, 2.4), (0, .36, .78, 0, 2.6), (.9, .22, .74, 0, 2.2), (1.15, .03, .7, 0, 2)], bk, loc=(0, -1.6, 1.5), name='sail'); y = M('gloss', '#ffc21a')
    P_ = [h, t, box((2.2, .55, .06), bk, (0, -1.9, 1.75), bev=.02), cyl(.05, 1.1, 'steel', (0, -1.4, 2.6)), cyl(.035, .8, 'steel', (0, -1.1, 2.5)), box((2.6, .7, .07), bk, (0, 5.3, .1), bev=.02), box((.07, .8, 2.5), bk, (0, 5.4, .1), bev=.02)]+[plate([(.05, -.08), (.62, -.2), (.70, .1), (.05, .1)], .05, 'brass', (0, 6.5, .1), (90, a, 0)) for a in range(0, 360, 60)]+[box((.10, .5, .30), y, (s*1.02, y_, .55), bev=.03) for s in (1, -1) for y_ in ()]
    g = group(P_, name='bigsub'); g.scale = (k,)*3; return g
def trucksub():
    """Nose to -X, window towards -Y. Painted like an Indian truck."""
    og, gr, ye, rd, cr = M('gloss', '#ff6a13', rough=.3), M('gloss', '#0f8f4d', rough=.3), M('gloss', '#ffd023', rough=.3), M('gloss', '#d11f3a', rough=.3), M('cream', '#3fb6b0', emit=.12)
    S_ = [(-2.5, .04, .04, 0, 2), (-2.42, .35, .35, 0, 2), (-2.1, .72, .72, 0, 2), (-1.5, .98, .98, 0, 2), (-.8, 1.08, 1.08, 0, 2), (.6, 1.08, 1.08, 0, 2), (1.5, .85, .85, 0, 2), (2.2, .45, .45, 0, 2), (2.5, .16, .16, 0, 2)]; h = loft(S_, og, 72, 'hull'); h.data.materials.append(gr); [setattr(p, 'material_index', 1) for p in h.data.polygons if p.center.z < -.42]
    h.rotation_euler.z = math.radians(-90); bpy.context.view_layer.update(); win = [(-.55, .70), (1.02, .40)]; prt = []
    for wx, r in win: cut(h, cyl(r, 1.35, cr, (wx, -.75, .12), (90, 0, 0), bev=0))
    for wx, r in win:
        prt.append(lathe([(.001, .90), (r-.004, .90), (r-.004, .0), (r+.01, .0), (r+.01, .92), (.001, .92)], cr, (wx, -.99, .12), (-90, 0, 0), name='cabin'))
        prt += [ring(r+.02, .065, ye, (wx, -1.0 if r > .5 else -.985, .12), (90, 0, 0)), nofit(at(lathe([(r, 0), (r*.92, .10), (r*.6, .22), (.001, .28)], edge('#eafcff', .07, .8), name='pane'), (wx, -1.0, .12), (90, 0, 0)))]+[ball(.028, M('brass'), (wx+math.cos(a)*(r+.02), -1.06, .12+math.sin(a)*(r+.02))) for a in [k*math.tau/14 for k in range(14)]]
    for z0, m, w in ((-.42, ye, .05),): prt += [tube([(x, -math.sqrt(max(0, q*q-.42**2))-.012, z0) for x, q in ((-1.9, .84), (-1.5, .98), (-.8, 1.08), (0, 1.08), (.6, 1.08), (1.5, .85), (1.8, .70))], w, m)]
    tw = loft([(-.75, .03, .42, 0, 2.5), (-.62, .30, .44, 0, 3), (.5, .32, .44, 0, 3), (.8, .05, .42, 0, 2.5)], rd, loc=(.15, 0, 1.35), rot=(0, 0, -90), name='tower'); prt += [tw, box((1.7, .8, .07), ye, (.17, 0, 1.80), bev=.03), tube([(.45, 0, 1.8), (.45, 0, 2.55), (.42, 0, 2.66), (.22, 0, 2.68)], .055, gr), cyl(.075, .06, M('screen'), (.18, 0, 2.68), (0, 90, 0))]
    prt += [text('गण्या', .30, ye, (.16, -.40, 1.40), depth=.1, name='nameplate')]
    prt += [rope((-.62, -.3, 1.80), (-.62, -.32, 1.36), 0, .008, M('black')), fuse([ball((.055, .055, .07), loc=(-.62, -.32, 1.44)), ball(.02, loc=(-.62, -.32, 1.36))], M('gloss', '#f7e02a'), voxel=.008)]+[tube([(-.62+dx, -.32, 1.38), (-.62+dx*2.4, -.33, 1.30), (-.62+dx*3.2, -.34, 1.18)], [.012, .017, .004], M('gloss', '#1f9a3a')) for dx in (-.03, -.01, .012, .032)]
    for i in range(15): x = -.66+i*.118; prt.append(ball(.05, M('clay', '#ffae1a' if i % 2 else '#ff5a1f'), (x, -.42, 1.73-.09*math.sin(math.pi*((i % 5)/4)))))
    ex = -1.78; prt += [ball((.10, .22, .17), M('white'), (ex-.02, -.72, .28), (0, 0, 40)), ball((.06, .11, .095), M('black'), (ex-.10, -.83, .27), (0, 0, 40)), ball(.025, M('glow', emit=3, color='#ffffff'), (ex-.13, -.91, .33))]
    hub = [ball((.20, .16, .16), ye, (2.55, 0, 0))]+[plate([(.05, -.09), (.62, -.20), (.70, .06), (.05, .09)], .04, M('brass'), (2.58, 0, 0), (a, 0, 90) if 0 else (90+0, a, 90), name='pb') for a in range(0, 360, 72)]; fins = [plate([(0, 0), (.75, .25), (.75, .75), (-.05, .30)], .06, rd, (1.75, 0, .35), (90, 0, 0)), plate([(0, 0), (.75, -.25), (.75, -.75), (-.05, -.30)], .06, rd, (1.75, 0, -.35), (90, 0, 0))]
    lamp_ = [cyl(.13, .16, ye, (-1.45, -.45, 1.0), (0, 90, 0)), cyl(.11, .02, M('glow', '#fff3c0', emit=3), (-1.54, -.45, 1.0), (0, 90, 0))]; return group([h]+prt+hub+fins+lamp_, name='trucksub')
