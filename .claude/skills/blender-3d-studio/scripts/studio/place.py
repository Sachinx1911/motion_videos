"""Places: studio floor, land, mountains, sea, trees, city, room, clouds, rain."""
import bpy, bmesh, math, numpy as np
from mathutils import Vector, Matrix, noise
from .core import sound, P, R, F, link, flat, group, copy, empty, key, fast_curve
from .mats import M
from .shape import mesh, box, ball, lathe, cyl, tube, rock, fuse, _mat
def _far(o): o['nofit'] = 1; return o
def studio(mat='white', size=20):
    """Endless floor that bends up into the wall, for products and machines."""
    n = 24; s = size; prof = [(-s, 0)]+[(s*.55+s*.2*math.sin(a), s*.2*(1-math.cos(a))) for a in [math.pi/2*i/n for i in range(n+1)]]+[(s*.75, s)]; v = [(x, y, z) for x in (-s*1.5, s*1.5) for y, z in prof]; k = len(prof); return _far(mesh(v, [(i, i+1, k+i+1, k+i) for i in range(k-1)], mat, 'studio'))
def grid(size, n, h, mat, name='land', center=(0, 0)):
    c = np.linspace(-.5, .5, n+1)*size; v = [(x+center[0], y+center[1], h(x+center[0], y+center[1])) for x in c for y in c]; return _far(mesh(v, [(i*(n+1)+j, (i+1)*(n+1)+j, (i+1)*(n+1)+j+1, i*(n+1)+j+1) for i in range(n) for j in range(n)], mat, name))
def _fbm(x, y, s, o=5): return sum(noise.noise(Vector((x/s*2**i, y/s*2**i, i*7.7)))/1.9**i for i in range(o))
def land(mat='field', size=300, hills=4., wave=60, flat_r=12, n=170):
    """Soft ground, flat round the middle where the action is."""
    def h(x, y): d = max(0, min(1, (math.hypot(x, y)-flat_r)/(flat_r*2+5))); return (d*d*(3-2*d))*hills*(.35+_fbm(x, y, wave))
    o = grid(size, n, h, mat); o['hf'] = 1; P.height = h; return o
def mountains(height=40, near=90, far=260, mat='rockface', snow=None, n=190, az=(-180, 180), seed=0):
    """A ring of ridges round the scene, from near to far metres."""
    va, f = [], []; na, nr = n*2, n//3
    for i in range(na+1):
        a = math.radians(az[0]+(az[1]-az[0])*i/na)
        for j in range(nr+1):
            r = near+(far-near)*j/nr; x, y = math.sin(a)*r, math.cos(a)*r; k = j/nr; m = math.sin(math.pi*min(1, k*1.05))**.8 if k < .95 else .3; t = 0; w = 1
            for q in range(6): t += w*(1-abs(noise.noise(Vector((x/height*.55*2**q+seed, y/height*.55*2**q, q*3.3)))*2))**2; w *= .48
            va.append((x, y, m*height*t*.62-height*.05))
    f = [(i*(nr+1)+j, i*(nr+1)+j+1, (i+1)*(nr+1)+j+1, (i+1)*(nr+1)+j) for i in range(na) for j in range(nr)]; o = _far(mesh(va, f, mat, 'mountains'))
    if snow is not None:
        o.data.materials.append(M('snow', bump=(height*.1, .3))); height = max(v[2] for v in va)
        for p in o.data.polygons: p.material_index = int(p.center.z > snow*height+height*.12*noise.noise(p.center/height*6) and p.normal.z > .45)
    return o
def sea(size=2000, mat='sea', z=0): return _far(mesh([(-size, -size, z), (size, -size, z), (size, size, z), (-size, size, z)], [(0, 1, 2, 3)], mat, 'sea'))
def beach(shore=8., slope=.05, sea_z=-.35, size=260, mat='sand', wave=3.):
    """Sand in front, sea behind: the water line is `shore` metres away from the middle, with foam. Returns the function that gives the water line."""
    sound('sea', 0, .5, P.end); line = lambda x: shore+wave*math.sin(x/17)+wave*.4*math.sin(x/6.3+1)
    def h(x, y): d = line(x)-y; return max(-6, min(.0, sea_z+d*slope))+.05*_fbm(x, y, 5, 3)*min(1, max(0, d/3))+max(0, -y-14)*.03
    grid(size, 230, h, mat); P.height = h; sea(3000, 'sea', sea_z); xs = np.linspace(-size/2, size/2, 500)
    for k, (off, w) in enumerate(((.1, .22), (1.5, .12), (3.4, .16))):       # foam comes and goes
        v = []; [v.extend([(x, line(x)+off+w*(1.2+math.sin(x*1.7+k)+.7*math.sin(x*4.1)), 0), (x, line(x)+off-w*(1.2+math.sin(x*2.3+k*2)), 0)]) for x in xs]; o = _far(mesh(v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(len(xs)-1)], M('white', '#fff6ea', rough=.9), 'foam', False)); fast_curve(o, 'location', 1, range(1, F(P.end)+1), [.35*math.sin(f/P.fps*1.1+k*2) for f in range(1, F(P.end)+1)]); o.location.z = sea_z+.02+.004*k
    return line
def boat(length=5., color='#1f6f8b', loc=(0, 0, 0), rot=(0, 0, 0), band='#f2e6cf'):
    """Open wooden boat, bow towards -Y; z = 0 is the bottom, so put it on the ground, or .05 of its length under the water line."""
    L = length; st = [(-.52, .012, .30, .40), (-.44, .075, .20, .30), (-.30, .135, .15, .225), (-.08, .165, .135, .19), (.15, .16, .135, .19), (.36, .125, .15, .21), (.47, .075, .17, .24)]; n = 14; v = []
    for y, a, d, r in st: v += [(math.copysign(abs(math.cos(math.pi*i/n))**.75, math.cos(math.pi*i/n))*a*L, y*L+(0 if y > -.4 else -.05*L*(1-math.sin(math.pi*i/n))), (r-.055-d*math.sin(math.pi*i/n)**.8)*L) for i in range(n+1)]
    def skin(m, nm, k=lambda i: True): return [(j*(n+1)+i, (j+1)*(n+1)+i, (j+1)*(n+1)+i+1, j*(n+1)+i+1) for j in range(len(st)-1) for i in range(n) if k(i)]
    h = mesh(v, skin(0, 0)+[tuple((len(st)-1)*(n+1)+i for i in range(n+1))], M('paint', color), 'hull'); h.data.materials.append(_mat(M('paint', band)))
    for p in h.data.polygons: p.material_index = int(len(p.vertices) == 4 and (p.index % n in (0, n-1)))
    s = h.modifiers.new('thick', 'SOLIDIFY'); s.thickness = .012*L; s.offset = 0; q = h.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1
    seats = [box((w*2*L, .05*L, .010*L), 'wood', (0, y*L, .095*L)) for y, w in ((-.28, .118), (0, .148), (.27, .13))]; g = group([h]+seats, name='boat'); g.location = loc; g.rotation_euler = [math.radians(a) for a in rot]; return g
# ---- plants
def _leafy(name, centers, r, count, leaf, mat):
    b = bmesh.new()
    for i in range(count):
        c = R.choice(centers); d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(.25, 1))).normalized(); p = Vector(c[:3])+d*c[3]*r*R.uniform(.72, 1.05); n = (d+Vector((R.gauss(0, .5), R.gauss(0, .5), R.gauss(.3, .4)))).normalized(); t = n.orthogonal().normalized(); t = Matrix.Rotation(R.random()*6.28, 3, n) @ t; s = n.cross(t); q = leaf*R.uniform(.7, 1.3); vs = [b.verts.new(p+t*x*q+s*y*q+n*z*q) for x, y, z in ((-1, 0, 0), (0, -.42, .12), (1, 0, -.1), (0, .42, .12))]; b.faces.new(vs)
    me = bpy.data.meshes.new(name); b.to_mesh(me); b.free(); me.materials.append(_mat(mat)); return link(bpy.data.objects.new(name, me))
def tree(kind='round', height=5., mat=None, loc=(0, 0, 0), leaves=5200):
    """round (mango, banyan), pine, palm, bare. Origin at the root."""
    h = height; bark = M('bark')
    if kind == 'palm':
        pts = [(0, 0, 0), (h*.03, 0, h*.35), (h*.1, 0, h*.7), (h*.14, 0, h*.94)]; parts = [tube(pts, [h*.028, h*.022, h*.018, h*.016], bark)]; b = bmesh.new(); top = Vector(pts[-1])
        for i in range(13):
            a = i*2.4; d = Vector((math.cos(a), math.sin(a), 0)); up = R.uniform(.25, .75); L = h*.36
            for k in range(26):
                u = k/26; p = top+d*L*u+Vector((0, 0, L*(up*u-1.05*u*u))); s = d.cross(Vector((0, 0, 1)))
                for q in (-1, 1): e = p+s*q*L*.26*math.sin(math.pi*(.12+.85*u))+d*L*.10-Vector((0, 0, L*.10)); b.faces.new([b.verts.new(p), b.verts.new(p+d*L*.035), b.verts.new(e)])
        me = bpy.data.meshes.new('fronds'); b.to_mesh(me); b.free(); me.materials.append(_mat(mat or M('leaf', '#4b8a35'))); parts.append(link(bpy.data.objects.new('fronds', me)))
    elif kind == 'pine':
        parts = [lathe([(h*.028, 0), (h*.012, h*.75), (.001, h*.98)], bark, seg=12)]; b = bmesh.new(); n = int(leaves*.6)
        for i in range(n):
            u = R.random()**.75; z = h*(.16+.84*u); r = h*.21*(1-u)*(.55+.45*((u*11) % 1))+h*.008; a = R.random()*6.283; d = Vector((math.cos(a), math.sin(a), -.32)); p = Vector((0, 0, z))+d*r*R.uniform(.45, 1); s = Vector((-math.sin(a), math.cos(a), 0)); q = h*.028; b.faces.new([b.verts.new(p-s*q*.45), b.verts.new(p+s*q*.45), b.verts.new(p+d*q*2.1)])
        me = bpy.data.meshes.new('needles'); b.to_mesh(me); b.free(); me.materials.append(_mat(mat or M('leaf', '#2f5a34'))); parts.append(link(bpy.data.objects.new('needles', me)))
    else:
        parts = [tube([(0, 0, 0), (h*.02, 0, h*.22), (-h*.01, h*.02, h*.5)], [h*.05, h*.034, h*.02], bark)]; ends = []
        for i in range(7): a = i*2.4+R.random(); e = Vector((math.cos(a)*h*R.uniform(.16, .30), math.sin(a)*h*R.uniform(.16, .30), h*R.uniform(.52, .84))); parts.append(tube([(0, 0, h*R.uniform(.24, .45)), e*.55+Vector((0, 0, h*.16)), e], [h*.022, h*.013, h*.005], bark)); ends.append((*e, h*R.uniform(.15, .21)))
        if kind != 'bare': parts.append(_leafy('leaves', ends+[(0, 0, h*.76, h*.23)], 1, leaves, h*.026, mat or M('leaf')))
    bpy.ops.object.select_all(action='DESELECT'); [p.select_set(True) for p in parts]; bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); o = parts[0]; o.name = 'tree'; o.location = loc; return o
def bush(size=.8, mat=None, loc=(0, 0, 0)): o = _leafy('bush', [(0, 0, size*.35, size*.45), (size*.3, 0, size*.25, size*.3), (-size*.25, size*.1, size*.28, size*.32)], 1, 1500, size*.07, mat or M('leaf')); o.location = loc; return o
def grass(area=6., density=260, height=.16, mat='grass', keep=lambda x, y: True, center=(0, 0)):
    b = bmesh.new(); hf = getattr(P, 'height', None) or (lambda x, y: 0)
    for i in range(int(area*area*density)):
        x, y = center[0]+R.uniform(-.5, .5)*area, center[1]+R.uniform(-.5, .5)*area
        if not keep(x, y): continue
        z = hf(x, y); a = R.random()*6.28; h = height*R.uniform(.5, 1.2); w = height*.045; d = Vector((math.cos(a), math.sin(a), 0)); s = Vector((-d.y, d.x, 0))*w; p = Vector((x, y, z)); l = d*h*R.uniform(.1, .5); v = [b.verts.new(q) for q in (p-s, p+s, p+s*.7+l*.35+Vector((0, 0, h*.6)), p-s*.7+l*.35+Vector((0, 0, h*.6)), p+l+Vector((0, 0, h)))]; b.faces.new(v[:4]); b.faces.new((v[3], v[2], v[4]))
    me = bpy.data.meshes.new('grass'); b.to_mesh(me); b.free(); me.materials.append(_mat(mat)); return _far(link(bpy.data.objects.new('grass', me)))
def scatter(objs, count, area=(60, 60), keep_out=8., center=(0, 0), scale=(.75, 1.3), sink=0., spacing=0.):
    """Many copies on the land: trees, rocks, houses, people. The first objects become the masters and are hidden."""
    objs = flat(objs); hf = getattr(P, 'height', None) or (lambda x, y: 0); out = []; tries = 0
    while len(out) < count and tries < count*30:
        tries += 1; x, y = center[0]+R.uniform(-.5, .5)*area[0], center[1]+R.uniform(-.5, .5)*area[1]
        if math.hypot(x, y) < keep_out or (spacing and any(math.hypot(x-o.location.x, y-o.location.y) < spacing for o in out)): continue
        out.append(_far(copy(R.choice(objs), (x, y, hf(x, y)-sink), (0, 0, R.random()*360), R.uniform(*scale))))
    for o in objs: o.hide_render = True
    return out
# ---- built places
def building(w=12, d=12, h=30, mat=None, loc=(0, 0, 0), lit=.25, floor_h=3.2):
    """Tower block with window rows; lit = part of the windows with light on (night)."""
    v, f, mi = [], [], []; wall = mat or M('concrete'); nf = max(1, int(h/floor_h))
    for ax, (W, D) in enumerate(((w, d), (d, w), (w, d), (d, w))):
        a = ax*math.pi/2; X, N = Vector((math.cos(a), math.sin(a), 0)), Vector((math.sin(a), -math.cos(a), 0)); nw = max(2, int(W/2.4))
        for i in range(nf):
            for j in range(nw): c = X*((j+.5)/nw-.5)*W+N*(D/2+.03)+Vector((0, 0, (i+.55)*h/nf)); p, q = W/nw*.27, h/nf*.24; k = len(v); v += [c-X*p-Vector((0, 0, q)), c+X*p-Vector((0, 0, q)), c+X*p+Vector((0, 0, q)), c-X*p+Vector((0, 0, q))]; f.append((k, k+1, k+2, k+3)); mi.append(R.choice((1, 1, 2, 2, 2, 3)) if R.random() < lit else 0)
    o = mesh(v, f, [M('screen', '#1c2b36', rough=.1), M('glow', '#ffbe70', emit=1.5), M('glow', '#f29a4a', emit=.55), M('glow', '#bcd8ff', emit=.8)], 'windows', False); o.data.polygons.foreach_set('material_index', mi); b = box((w, d, h), wall, (0, 0, h/2), bev=.08); t = box((w*.4, d*.4, 2.2), wall, (w*.1, 0, h+1), bev=.05); b.parent = t.parent = o; o.location = loc; return o
def city(rows=8, cols=8, block=26, height=(12, 60), keep=0., lit=.25, mats=('#b9ad9b', '#9aa3ab', '#c7b8a2', '#8d8f98'), center=(0, 0), far=0):
    """Blocks with streets between them. A street runs through the middle along Y, another along X, so the camera (at az 0) looks down a street. keep = metres free round the middle. far = more rows of plain towers behind."""
    kinds = [building(R.uniform(12, 17), R.uniform(12, 17), R.uniform(*height), M('concrete', c), lit=lit) for c in mats for _ in (0, 1)]; out = []
    for i in range(rows):
        for j in range(cols+far):
            x, y = (i-(rows-1)/2)*block, (j-(cols-1)/2)*block
            if math.hypot(x, y) < keep: continue
            out.append(_far(copy(R.choice(kinds), (center[0]+x, center[1]+y, 0), (0, 0, R.choice((0, 90, 180, 270))), (1, 1, R.uniform(.7, 1.35)))))
    for k in kinds:
        for q in [k]+list(k.children_recursive): q.hide_render = True
    return out
def street_light(loc=(0, 0, 0), rot=0, h=6., power=1800, color='#ffb466'):
    """Lamp post with its light; the arm points to -X, rot turns it."""
    p = [cyl(.07, h, 'dark_steel', (0, 0, h/2)), box((1.5, .10, .07), 'dark_steel', (-.7, 0, h)), box((.5, .2, .06), M('glow', '#ffe0b0', emit=8), (-1.3, 0, h-.05))]; from .light import lamp
    l = lamp((-1.3, 0, h-.25), power, color, .12); g = group(p+[l], (0, 0, 0), 'street_light'); g.location = loc; g.rotation_euler.z = math.radians(rot); return g
def road(length=200, width=8, mat='asphalt', loc=(0, 0, .02), rot=0):
    r = box((width, length, .04), mat, bev=0, name='road'); m = M('white', rough=.8); p = [box((.16, 3, .012), m, (0, y, .028), bev=0) for y in np.arange(-length/2, length/2, 7)]+[box((.14, length, .012), m, (s*(width/2-.35), 0, .028), bev=0) for s in (-1, 1)]; g = group([r]+p, (0, 0, 0), 'road'); g.location = loc; g.rotation_euler.z = math.radians(rot); [_far(x) for x in g.children]; return g
def house(w=5., d=4., h=2.6, wall='plaster', roof='#a8502f', loc=(0, 0, 0), rot=0, light=False):
    """Small village or town house with tiled roof, door, windows."""
    W = M(wall); T = M('brick', roof, vary=(.35, .25)); wd = M('wood'); g = M('glow', '#ffc46b', emit=2.2) if light else M('screen', '#22313a'); p = [box((w, d, h), W, (0, 0, h/2), bev=.03), box((w*1.02, d*1.02, .25), M('stone'), (0, 0, .125), bev=.03)]; r = 1.1; o = .45
    p.append(mesh([(x, y, z) for x in (-w/2, w/2) for y, z in ((-d/2, h), (0, h+r), (d/2, h))], [(0, 1, 2), (3, 5, 4)], W, 'gable', False))
    for s in (-1, 1): a = math.degrees(math.atan2(r, d/2)); L = math.hypot(d/2, r)+o; q = box((w+.7, L, .10), T, (0, s*(d/4+o*.42), h+r/2-o*.18), (s*-a, 0, 0), bev=.02); p.append(q); p += [tube([(x, 0, 0), (x, 0, .001)], .01, T) for x in ()]
    p += [box((.9, .08, 1.9), wd, (-w*.18, -d/2-.02, 1.02), bev=.015), box((1.02, .05, 2.02), M('wood', '#5d3b20'), (-w*.18, -d/2, 1.05), bev=.01)]
    for x in (w*.22,): p += [box((.95, .06, .95), g, (x, -d/2-.01, 1.45), bev=.01), box((1.1, .05, .08), wd, (x, -d/2-.05, .95), bev=.01), box((.05, .08, .95), wd, (x, -d/2-.03, 1.45), bev=.005), box((.95, .08, .05), wd, (x, -d/2-.03, 1.45), bev=.005)]
    q = group(p, (0, 0, 0), 'house'); q.location = loc; q.rotation_euler.z = math.radians(rot); return q
def room(w=6., d=5., h=3., wall='#d9c7ad', floor='wood', window=True):
    """Room open towards the camera."""
    W = M('plaster', wall); t = .12; p = [box((w, d, t), floor, (0, 0, -t/2), bev=0), box((w, t, h), W, (0, d/2, h/2), bev=0), box((t, d, h), W, (-w/2, 0, h/2), bev=0), box((t, d, h), W, (w/2, 0, h/2), bev=0), box((w, .03, .12), M('white'), (0, d/2-.07, .06), bev=.005)]
    if window: p += [box((1.5, .04, 1.3), M('glow', '#cfe8ff', emit=2.2), (w*.2, d/2-.07, 1.7), bev=0), box((1.7, .09, .08), M('white'), (w*.2, d/2-.09, 1.02)), box((.06, .07, 1.3), M('white'), (w*.2, d/2-.09, 1.7)), box((1.5, .07, .06), M('white'), (w*.2, d/2-.09, 1.7))]
    from .light import area
    if window: area((w*.2, d/2-.35, 1.7), (w*.05, -d*.3, .3), 26*w, 1.4, '#cfe3ff', 'window')
    area((-w*.1, -d*.15, h-.12), (0, 0, 0), 7*w*d/4, min(w, d)*.6, '#ffdcae', 'ceiling'); area((-w*.25, -d*.9, h*.9), (0, 0, .7), 6*w*d/4, 2.2, '#ffe6c8', 'front'); [_far(x) for x in p]; return p
def clouds(n=14, area=400, height=60, size=22, far=60):
    kinds = [fuse([ball(size*R.uniform(.22, .42), 'cloud', (R.uniform(-.6, .6)*size, R.uniform(-.3, .3)*size, R.uniform(0, .22)*size)) for _ in range(8)], 'cloud', 8, size/42) for _ in range(3)]; out = []
    for i in range(n):
        a = R.random()*6.28; r = R.uniform(far, area/2); c = _far(copy(kinds[i % 3], (math.cos(a)*r, math.sin(a)*r, height*R.uniform(.8, 1.4)), (0, 0, R.random()*360), R.uniform(.6, 1.6))); c.scale.z *= .6; key(c, 0, loc=c.location, ease='linear'); key(c, P.end, loc=c.location+Vector((P.end*.6, 0, 0)), ease='linear'); out.append(c)
    for k in kinds: k.hide_render = True
    return out
def planet(r=1., sea='#1b4d7a', land='#6b7f45', name='planet', cloudy=True):
    """Earth-like ball: seas, green and dry land, ice, clouds, thin air."""
    from .shape import paint
    from .core import col
    S, G, D, I = (Vector(col(c)) for c in (sea, land, '#a98a5a', '#eef4fb')); fb = lambda c, f, s, o=6: sum(noise.noise(c*f*2**i+Vector((s, 1, 5)))/2**i for i in range(o)); st = lambda x, a, b: max(0, min(1, (x-a)/(b-a)))
    def c_(p, *_):
        c = Vector(p).normalized(); n = fb(c, 1.7, 3); l = st(n, .07, .10); dry = st(fb(c, 2.5, 9, 4)+.5-abs(c.z)*1.4, .1, .5); q = S.lerp(G.lerp(D, dry)*(.8+.5*st(n, .1, .6)), l); q = q.lerp(I, st(abs(c.z)+.10*fb(c, 4, 2, 3), .84, .90)); return tuple(q)
    o = ball(r, M('painted', rough=.45, sss=0), seg=260, name=name); paint(o, lambda p, q: np.array([c_(x) for x in p])); a = ball(r*1.02, M('holo', '#7fc4ff', emit=.9, alpha=.10), seg=64, name='air'); a.parent = o
    if cloudy:
        m = M('white', '#ffffff', rough=1).copy(); m.surface_render_method = 'BLENDED'; n = m.node_tree.nodes.new('ShaderNodeAttribute'); n.attribute_name = 'paint'; m.node_tree.links.new(n.outputs['Fac'], m.node_tree.nodes['Principled BSDF'].inputs['Alpha']); m['alpha'] = 1
        w = ball(r*1.008, m, seg=240, name='cloud_skin'); paint(w, lambda p, q: np.array([(st(fb(Vector((x[0], x[1], x[2]*1.9))/r, 2.1, 20, 7), .10, .55)*.92,)*3 for x in p])); w.parent = o
    return o
def weather(kind='rain', area=10., height=7., density=9, speed=None, center=(0, 0), slant=.06):
    """rain, snow, dust, petals, ash. One mesh long enough for the whole video, so there are no jumps."""
    (sound('rain' if kind == 'rain' else 'wind', 0, .5, P.end) if kind in ('rain', 'snow', 'dust', 'ash') else None); sp, wd, ln, m = dict(rain=(9., .004, .16, M('glow', '#b9d2ff', emit=.55)), snow=(.9, .016, .016, M('white', emit=.3)), dust=(.12, .006, .006, M('glow', '#ffe3b0', emit=.8)), petals=(.8, .035, .05, M('leaf', '#f29a2e')), ash=(-.4, .008, .008, M('glow', '#ff8a3c', emit=3)))[kind]; sp = speed or sp; run = abs(sp)*P.end; H = height+run; b = bmesh.new(); n = int(area*area*H*density*(1 if kind == 'rain' else .5))
    for i in range(min(n, 90000)):
        p = Vector((center[0]+R.uniform(-.5, .5)*area, center[1]+R.uniform(-.5, .5)*area, R.uniform(0, H))); a = R.random()*6.28; s = Vector((math.cos(a), math.sin(a), 0 if kind == 'rain' else R.uniform(-.6, .6)))*wd; u = Vector((slant*ln, 0, ln)); b.faces.new([b.verts.new(q) for q in (p-s, p+s, p+s*.4+u, p-s*.4+u)])
    me = bpy.data.meshes.new(kind); b.to_mesh(me); b.free(); me.materials.append(m); o = _far(link(bpy.data.objects.new(kind, me))); z0, z1 = (0, -run) if sp > 0 else (-run, 0); key(o, 0, loc=(0, 0, z0), ease='linear'); key(o, P.end, loc=(slant*z1*.5, 0, z1), ease='linear'); return o
