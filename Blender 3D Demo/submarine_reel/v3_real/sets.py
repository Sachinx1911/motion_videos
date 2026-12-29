"""Places: village well cut open, sea. Realistic surfaces, everything in metres."""
from real import *
RW, WL = 1.45, -1.35
fbm = lambda x, y, s: sum(CO.noise.noise((x*s*2**k, y*s*2**k, k*7.3))*.5**k for k in range(4))
def grid(x0, x1, y0, y1, nx, ny, f, mat, name='grid', plane='xy'):
    X = [x0+(x1-x0)*i/nx for i in range(nx+1)]; Y = [y0+(y1-y0)*j/ny for j in range(ny+1)]; VV = [(x, y, f(x, y)) if plane == 'xy' else (x, f(x, y), y) for y in Y for x in X]; n = nx+1; F = [(j*n+i, j*n+i+1, (j+1)*n+i+1, (j+1)*n+i) for j in range(ny) for i in range(nx)]
    me = bpy.data.meshes.new(name); me.from_pydata(VV, [], F); me.materials.append(mat); me.shade_smooth(); return link(bpy.data.objects.new(name, me))
def section_mat():
    """The cut earth: dark top soil, red laterite, murum, grey basalt. Borders are uneven."""
    m = Mat('section'); ps = m.n('ShaderNodeNewGeometry').outputs['Position']; sp = m.n('ShaderNodeSeparateXYZ'); m.l(ps, sp.inputs[0]); z = m.math('ADD', sp.outputs[2], m.math('MULTIPLY', m.math('SUBTRACT', m.noise(1.6, 6, .6, ps), .5), .85)); T = [('brown_mud_02', 1.3, None), ('red_laterite_soil_stones', 1.9, None), ('excavated_soil_wall', 2.2, '#a9794c'), ('rock_face_03', 2.6, '#6c6a70')]; c = b = None
    for (n, s, t), h in zip(T, (None, -.42, -2.5, -4.6)):
        q = m.img(n, s, vec=ps); g = m.math('DIVIDE', m.bw(q), mean(n))
        if t: v = m.n('ShaderNodeVectorMath', operation='SCALE'); v.inputs[0].default_value = lin(t)[:3]; m.l(m.math('POWER', g, 1.15), v.inputs['Scale']); q = v.outputs[0]
        if c is None: c, b = q, g; continue
        f = m.step(z, h+.12, h-.12); c = m.mix(f, c, q); b = m.math('ADD', m.math('MULTIPLY', b, m.math('SUBTRACT', 1, f)), m.math('MULTIPLY', g, f))
    return m.done(m.pbr(c, .92, 0, m.bump(b, .05, .9)))
def lining_mat(moss=.55):
    m = Mat('lining'); ge = m.n('ShaderNodeNewGeometry'); r = ge.outputs['Random Per Island']; ps = ge.outputs['Position']; sp = m.n('ShaderNodeSeparateXYZ'); m.l(ps, sp.inputs[0]); q = m.img('rock_face_03', .9, vec=ps); g = m.math('DIVIDE', m.bw(q), mean('rock_face_03')); v = m.n('ShaderNodeVectorMath', operation='SCALE'); m.put(v.inputs[0], m.mix(r, lin('#8d8377'), lin('#5f5a55'))); m.l(m.math('POWER', g, 1.2), v.inputs['Scale']); c = v.outputs[0]
    mo = m.math('MULTIPLY', m.step(m.noise(.45, 6, .7, ps), .44, .66), moss); mo = m.math('MULTIPLY', mo, m.step(sp.outputs[2], .7, -.9)); c = m.mix(mo, c, m.mix(m.noise(.03, 4, .7, ps), lin('#2f4a1c'), lin('#6d8237'))); wet = m.step(sp.outputs[2], WL+.55, WL+.05); c = m.mix(m.math('MULTIPLY', wet, .45), c, (.03, .035, .03, 1)); return m.done(m.pbr(c, m.math('SUBTRACT', .88, m.math('MULTIPLY', wet, .5)), 0, m.bump(m.math('ADD', g, m.math('MULTIPLY', m.noise(.02, 5, .7, ps), .5)), .022, .8)))
def stones(z0, z1, r0, r1, n=11, h=.24, full=False, seed=4):
    PT.rnd.seed(seed); o = PT.stones(z0, z1, r0, r1, n, h, full); o.data.materials.clear(); o.data.materials.append(LM[0]); d = o.data
    for v in d.vertices: v.co += V((CO.noise.noise(v.co*2.1), CO.noise.noise(v.co*2.1+V((9, 0, 0))), CO.noise.noise(v.co*2.1+V((0, 9, 0)))))*.022
    o.modifiers[-1].width = .03; o.modifiers[-1].segments = 3; return o
LM = [None]
def leaves_scatter(objs, pts, smin, smax, seed=1):
    q = random.Random(seed)
    for x, y, z in pts:
        s = q.choice(objs); c = s.copy(); link(c); c.hide_render = False; c.location = (x, y, z); c.rotation_euler = (q.uniform(-.12, .12), q.uniform(-.12, .12), q.uniform(0, 6.28)); k = q.uniform(smin, smax); c.scale = (k,)*3
def masters(name, pick=None):
    g = model(name, (0, -500, 0)); out = []
    for c in list(g.children):
        if pick and pick not in c.name: continue
        me = c.data.copy(); mw = c.matrix_world.to_3x3().to_4x4(); me.transform(mw); lo = [min(v.co[i] for v in me.vertices) for i in range(3)]; hi = [max(v.co[i] for v in me.vertices) for i in range(3)]; me.transform(CO.Matrix.Translation((-(lo[0]+hi[0])/2, -(lo[1]+hi[1])/2, -lo[2]))); o = link(bpy.data.objects.new(name+'_m', me)); o.hide_render = True; out.append(o)
    for c in list(g.children): bpy.data.objects.remove(c)
    return out
ground = lambda x, y: .05*fbm(x, y, .35)+(max(0, y-14)*.045+.9*fbm(x, y, .05) if y > 14 else 0)-(.05 if y < .02 else 0)
def village(near=5., dense=1., treeat=((3.4, 6.2, 5.6, 40), (-7.5, 13, 7.5, 160), (9, 17, 8, 250), (-15, 26, 9, 20), (2.5, 30, 9, 90), (17, 33, 10, 300)), house=True):
    gm = Mat('field'); ps = gm.n('ShaderNodeNewGeometry').outputs['Position']; a = gm.img('leafy_grass', 2.2, vec=ps); b = gm.img('brown_mud_02', 2.6, vec=ps); f = gm.step(gm.noise(2.4, 5, .6, ps), .50, .66); c = gm.mix(f, gm.mix(1, a, (.80, .95, .60, 1), 'MULTIPLY'), gm.mix(1, b, (1.5, 1.15, .85, 1), 'MULTIPLY')); gm = gm.done(gm.pbr(c, .95, 0, gm.bump(gm.bw(c), .06, .8)))
    g = grid(-60, 60, 0, 130, 240, 260, ground, gm, 'field'); V_ = g.data.vertices
    import bmesh; bm = bmesh.new(); bm.from_mesh(g.data); [bm.verts.remove(v) for v in list(bm.verts) if math.hypot(v.co.x, v.co.y) < RW+.02]; bm.to_mesh(g.data); bm.free()
    q = random.Random(3); pts = []
    for _ in range(0):
        x, y = q.uniform(-near, near), q.uniform(.03, near*1.5)**1.0
        if math.hypot(x, y) > RW+.42 and fbm(x, y, .8) > -.12: pts.append((x, y, ground(x, y)-.01))
    leaves_scatter(masters('shrub_03'), [(x, y, ground(x, y)-.02) for x, y in [(q.uniform(-14, 14), q.uniform(9, 24)) for _ in range(60)] if math.hypot(x, y) > 3.2], .9, 2.0, 5)
    for x, y, h, r in treeat: tr = model('jacaranda_light', (x, y, ground(x, y)-.05), r, height=h); on(lambda t, o=tr, k=x: (setattr(o.rotation_euler, 'x', .006*math.sin(1.3*t+k)+.003*math.sin(3.1*t)), setattr(o.rotation_euler, 'y', .006*math.sin(1.05*t+2*k))))
    [grid(-320, 320, y, y+90, 260, 24, lambda X, Y, y=y, h=h, s=s: h*(.45+.9*fbm(X, s, .011)+.10*fbm(X, s+Y*.02, .05))*math.sin(math.pi*min(1, (Y-y)/90*.5+.02))**.7, hazy(c), 'hill') for y, h, s, c in ((150, 24, 3, '#4c5f3c'), (240, 44, 8, '#6a7f86'), (340, 58, 15, '#8ba0ae'))]
    if house: cottage((-2.6, 5.4, 0), 8)
def hazy(c):
    m = Mat('hill'); n = m.n('ShaderNodeNewGeometry').outputs['Position']; t = m.noise(5.5, 8, .78, n); return m.done(m.pbr(m.mix(m.step(t, .36, .64), tuple(x*.70 for x in lin(c)[:3])+(1,), m.mix(m.noise(28, 4, .6, n), lin(c), tuple(min(1, x*1.25) for x in lin(c)[:3])+(1,))), 1., 0, m.bump(t, .8, .6), spec=0, emit_s=.12))
def cottage(at, rot=0):
    """Village house: lime plaster, wooden door, real rows of clay tiles."""
    w, d, h = 3.6, 3.0, 2.1; pl = photo('damaged_plaster', 2.4, '#d9c39a', .006, con=.8); wd = photo('wood_peeling_paint_weathered', 2.2, '#7a5a3a', .003); dk = photo('wood_peeling_paint_weathered', .9, '#5b4029', .003); P_ = [SH.box((w, d, h), pl, (0, 0, h/2), bev=.03), SH.box((w+.12, d+.12, .35), photo('rock_face_03', 1.2, '#6a625c', .02), (0, 0, .17), bev=.03)]
    P_ += [SH.box((.85, .07, 1.65), dk, (.75, -d/2-.01, .95), bev=.02), SH.box((.74, .06, 1.52), wd, (.75, -d/2-.04, .93), bev=.01), SH.box((.95, .07, .80), dk, (-.85, -d/2-.01, 1.25), bev=.02)]+[SH.box((.40, .05, .68), wd, (-.85+s*.215, -d/2-.045, 1.25), bev=.01) for s in (1, -1)]
    tm = photo('clay_roof_tiles_02', 1.3, '#b0573a', .006, rnd=True); t = SH.mesh([(.085*math.cos(a)*(1-.12*v), v*.36, .055*math.sin(a)+.012*(1-v)) for v in (0, 1) for a in [math.pi*k/8 for k in range(9)]], [(k, k+1, k+10, k+9) for k in range(8)], tm, 'tile'); s_ = t.modifiers.new('s', 'SOLIDIFY'); s_.thickness = .012; me = SH.meshed(t); q = random.Random(2)
    for sd in (0, 1):
        for r in range(8):
            for c in range(25): o = me.copy(); link(o); u = r*.27; a = math.radians(27); y = -d/2-.38+u*math.cos(a); z = h-.06+u*math.sin(a); o.location = (-w/2-.25+c*.17+q.uniform(-.006, .006), y if not sd else -y, z+.03+q.uniform(-.004, .006)); o.rotation_euler = (a+q.uniform(-.02, .02), 0, 0) if not sd else (a, 0, math.pi); P_.append(o)
    bpy.data.objects.remove(me); [P_.append(SH.at(SH.box((w+.5, 2.12, .05), dk, bev=.01), (0, s*(d/2+.36-.95), h+.42), (-s*27, 0, 0))) for s in (1, -1)]; P_.append(SH.cyl(.09, w+.55, tm, (0, 0, h+.93), (0, 90, 0))); P_ += [SH.mesh([(s*w/2, -d/2, h-.02), (s*w/2, d/2, h-.02), (s*w/2, 0, h+.80)], [(0, 1, 2)], pl) for s in (1, -1)]
    g = group(P_, name='house'); g.location = at; g.rotation_euler.z = math.radians(rot); return g
def wellframe():
    wd = photo('wood_peeling_paint_weathered', 3.0, '#6b4a30', .004); ir = solid('#3c3a39', .5, 1, 0, .6); [SH.tube([(s*(RW+.16), .62, -.05), (s*(RW+.14), .60, 1.2), (s*(RW+.10), .62, 2.45)], [.075, .066, .058], wd) for s in (1, -1)]; SH.tube([(-1.75, .62, 2.38), (0, .62, 2.35), (1.75, .62, 2.40)], .06, wd); SH.ring(.17, .028, ir, (0, .62, 2.05), (0, 90, 0)); SH.cyl(.02, .12, ir, (0, .62, 2.05), (0, 90, 0)); [SH.tube([(0, .62+s*.02, 2.33), (0, .62+s*.03, 2.05)], .008, ir) for s in (1, -1)]
def well(depth=7.4, wide=9., net=1., front=True):
    """Well cut in half at y = 0; earth fills the picture left and right."""
    LM[0] = lining_mat(); sm = section_mat(); r = RW+.24
    for a, b in ((-wide, -r), (r, wide)): grid(a, b, -depth-6, 0, 150, 190, lambda x, z: .045*fbm(x, z, 1.3)+.02*fbm(x, z, 5), sm, 'cutface', 'xz')
    grid(-r, r, -depth-6, -depth-.02, 60, 60, lambda x, z: .04*fbm(x, z, 1.3), sm, 'cutface', 'xz'); stones(-depth, -.02, RW, RW+.26); SH.mesh([((RW+rr)*math.cos(math.pi*i/60), (RW+rr)*math.sin(math.pi*i/60)+.004, z) for z, rr in ((-depth, .11), (-.03, .11), (.44, .16)) for i in range(61)], [(k*61+i, k*61+i+1, k*61+i+62, k*61+i+61) for k in range(2) for i in range(60)], photo('brown_mud_02', .8, '#2e2a26', .02), 'mortar'); [SH.mesh([(s*(RW+.015), .035, -depth), (s*(RW+.40), .035, -depth), (s*(RW+.40), .035, -.03), (s*(RW+.015), .035, -.03)], [(0, 1, 2, 3)], photo('brown_mud_02', .8, '#2e2a26', .02), 'mortar') for s in (1, -1)]; p = stones(-.02, .48, RW-.03, RW+.34, h=.25, seed=9)
    grid(-RW-.2, RW+.2, 0, RW+.3, 60, 30, lambda x, y: -depth+.07*fbm(x, y, 1.5), photo('brown_mud_02', 1.4, '#4a3d2f', .02), 'floor'); q = random.Random(8); [model('rock_07', (q.uniform(-1.2, 1.2), q.uniform(.25, .7), -depth+.0), q.uniform(0, 360), q.uniform(.5, 1.1)) for _ in range(7)]; wellframe()
    [model('rock_moss_set_01', (s*(RW+.65+k*.7), .25+k*.4, -.03), 40*k*s, .22+.05*k) for s in (1, -1) for k in (0, 1)] if False else None
    n = 56; k = 26; pts, F, ix = [], [], {}
    for j in range(k+1):
        for i in range(n+1):
            x, y = -RW-.08+(2*RW+.16)*i/n, (RW+.08)*j/k
            ix[i, j] = len(pts); pts.append((x, y, WL+.006*math.sin(x*9+y*5)+.005*math.sin(x*4-y*11)))
    F = [(ix[i, j], ix[i+1, j], ix[i+1, j+1], ix[i, j+1]) for j in range(k) for i in range(n)]; flow(surface((pts, F), 'wellwater', net=net, netsize=.42), ripple, 0); fc = face(-RW-.02, RW+.02, -depth, WL, lambda x: WL+(0 if FILM else .006*math.sin(x*9)+.005*math.sin(x*4))); flow(fc, ripple, 1, lambda z: z > WL-.1, WL); flow(bpy.data.objects[fc['lip']], ripple, 1, None, WL)
WAVE = dict(a=1., rings=[])                                               # height of the well's ripples; rings: (x, y, start, height) thrown up by a splash
def ripple(x, y, t):
    """Height of the well water at time t."""
    a = WAVE['a'](t) if callable(WAVE['a']) else WAVE['a']; z = a*(.006*np.sin(x*9+y*5+2.6*t)+.005*np.sin(x*4-y*11-2.1*t)+.004*np.sin(-x*13+y*3+3.4*t))
    for cx, cy, t0, h in WAVE['rings']:
        if t > t0: r = np.hypot(x-cx, y-cy); s = t-t0; z = z+h*np.exp(-1.3*s)*np.sin(9*r-11*s)*np.exp(-((r-1.1*s)/.75)**2)
    return z
def flow(o, fn, keep=1., pick=None, base=None):
    """The water skin moves: z = its own shape * keep + fn(x, y, t). pick(z): only these points. base: middle height of the shape."""
    if not FILM: return o
    me = o.data; X = np.empty(len(me.vertices)*3, 'f4'); me.vertices.foreach_get('co', X); X = X.reshape(-1, 3); k = np.ones(len(X), bool) if pick is None else pick(X[:, 2]); b = np.median(X[k, 2]) if base is None else base; Z = b+(X[k, 2]-b)*keep
    def f(t): Y = X.copy(); Y[k, 2] = Z+fn(X[k, 0], X[k, 1], t); me.vertices.foreach_set('co', Y.ravel()); me.update()
    on(f, False); return o
def rise(obs, lo, hi, v=1., drift=(0, 0, 0), wob=.010):
    """Bubbles go up, wobble, end at hi and start again at lo."""
    P0 = np.array([o.location for o in obs]); R = np.array([o.scale[0] for o in obs]); sq = np.array([o.scale[2]/o.scale[0] for o in obs]); vel = v*np.minimum(.42, .10+9*R); ph = np.arange(len(obs))*2.4; H = hi-lo; D_ = np.array(drift)
    def f(t):
        z = (P0[:, 2]-lo+vel*t) % H; w = .5+.5*np.sin(ph); X = P0+D_*t; X = X+np.c_[np.sin(3.1*t*(1+.4*w)+ph)*wob, np.cos(2.7*t+ph)*wob, 0*ph]; X[:, 2] = lo+z; e = np.clip(z/.12, 0, 1)*np.clip((H-z)/.04, 0, 1)*R
        for o, p, s, q in zip(obs, X, e, sq): o.location = p; o.scale = (s, s, s*q*(1+.08*math.sin(9*t+p[0]*50)))
    on(f); return obs
def face(x0, x1, z0, z1, top, n=80, tint='#e2f4f0', y=0):
    """The cut face of the water: clear, with a small bright lip."""
    VV = [(x0+(x1-x0)*i/n, y, z) for z in (0, 1) for i in range(n+1)]; VV = [(x, yy, z0 if z == 0 else top(x)) for x, yy, z in VV]; o = SH.mesh(VV, [(i, i+1, n+2+i, n+1+i) for i in range(n)], glass(tint, 1.12, .0, 0, .004), 'waterface'); o.visible_shadow = False; l = SH.tube([(x0+(x1-x0)*i/n, y-.004, top(x0+(x1-x0)*i/n)-.004) for i in range(n+1)], .0075, solidwater('#eafaf6', .001), 'lip'); l.visible_shadow = False; o['lip'] = l.name; return o
def rays(xs, z1, z0, y=.9, w=.16, drift=.6, p=.10):
    """Soft shafts of sunlight in the water, fading at the sides and downwards."""
    m = Mat('ray'); f = m.n('ShaderNodeAttribute', attribute_name='fade').outputs['Fac']; e = m.n('ShaderNodeEmission'); e.inputs[0].default_value = lin('#d9fff2'); m.l(m.math('MULTIPLY', m.math('MULTIPLY', f, m.math('ADD', .45, m.math('MULTIPLY', 1.1, m.noise(.45, 2, .5, flow=.5)))) if FILM else f, p), e.inputs[1]); t = m.n('ShaderNodeBsdfTransparent'); q = m.n('ShaderNodeAddShader'); m.l(e.outputs[0], q.inputs[0]); m.l(t.outputs[0], q.inputs[1]); m = m.done(q.outputs[0], True); nx, nz = 12, 12
    for i, x in enumerate(xs):
        ww = w*(1+.6*(i % 3)); VV, A = [], []
        for k in range(nz+1):
            v = k/nz
            for j in range(nx+1): u = j/nx; VV.append((x+drift*v+ww*(1+.8*v)*(2*u-1), y-.25*v, z1+(z0-z1)*v)); A.append(math.sin(math.pi*u)**2*(1-v)**1.4*min(1, v*6+.3))
        o = SH.mesh(VV, [(k*(nx+1)+j, k*(nx+1)+j+1, (k+1)*(nx+1)+j+1, (k+1)*(nx+1)+j) for k in range(nz) for j in range(nx)], m, 'ray'); a = o.data.attributes.new('fade', 'FLOAT', 'POINT'); a.data.foreach_set('value', A); o.visible_shadow = False; o.visible_diffuse = False; o.visible_glossy = False
def bubbles(c, spread, n, r0=.008, r1=.03, seed=1, top=None, lo=None, v=1., move=True, wob=.010):
    q = random.Random(seed); b = SH.ball(1, bubble_mat(), seg=20); me = b.data; bpy.data.objects.remove(b); out = []
    for i in range(n): o = link(bpy.data.objects.new('bub', me)); r = r0+(r1-r0)*q.random()**2.2; o.location = [c[k]+q.gauss(0, spread[k]*.5) for k in range(3)]; o.scale = (r, r, r*(.75 if r > .02 else 1)); o.visible_shadow = False; out.append(o)
    if FILM and move: rise(out, lo if lo is not None else c[2]-spread[2], top if top is not None else c[2]+spread[2], v, wob=wob)
    return out
def bubble_mat(): m = Mat('bubble'); lw = m.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; t = m.n('ShaderNodeBsdfTransparent'); g = m.n('ShaderNodeEmission'); g.inputs[0].default_value = lin('#d3f3ee'); g.inputs[1].default_value = .75; x = m.n('ShaderNodeMixShader'); m.l(m.math('ADD', .03, m.math('POWER', lw.outputs['Facing'], 3.), clamp=True), x.inputs[0]); m.l(t.outputs[0], x.inputs[1]); m.l(g.outputs[0], x.inputs[2]); return m.done(x.outputs[0], True)
