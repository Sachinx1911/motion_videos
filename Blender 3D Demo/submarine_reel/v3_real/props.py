"""Everything of the story: drum craft, rider, sea, boats. Realistic versions of the v2 idea."""
from sets import *; import human as HU; from animal import goat
DR, DH = PT.DR, PT.DH; q_ = random.Random(4)
def S(look, az=0, el=5, dist=8, lens=50, f=9, focus=None, roll=0): a, e = math.radians(az), math.radians(el); cam((look[0]+dist*math.sin(a)*math.cos(e), look[1]-dist*math.cos(a)*math.cos(e), look[2]+dist*math.sin(e)), look, lens, f, roll, focus)
def drum(half=False, crush=0, name=True):
    P_ = PT.drum(half, crush, name and not half and not crush); bl = Mat('hdpe'); g = bl.img('green_metal_rust', .5); g = bl.math('DIVIDE', bl.bw(g), mean('green_metal_rust')); wear = bl.math('MULTIPLY', bl.step(bl.noise(.10, 7, .75), .52, .70), .55); c = bl.mix(wear, bl.mix(bl.noise(.4, 3), lin('#0f3f9c'), lin('#1c58bd')), lin('#6f8fc0')); c = bl.mix(bl.math('MULTIPLY', bl.step(bl.noise(.22, 6, .7), .55, .78), .5), c, lin('#8a7355')); bl = bl.done(bl.pbr(c, bl.math('ADD', .34, bl.math('MULTIPLY', wear, .5)), 0, bl.bump(bl.math('ADD', g, bl.math('MULTIPLY', bl.noise(.008, 5, .7), .7)), .0015, .5), .05, .06)); P_[0].data.materials.clear(); P_[0].data.materials.append(bl); st = solid('#b9b7b0', .35, 1, 0, .5); P_[1].data.materials.clear(); P_[1].data.materials.append(st)
    if len(P_) > 2: P_[2].data.materials.clear(); P_[2].data.materials.append(photo('wood_peeling_paint_weathered', .5, '#f1ead6', .0008, rough=.6))
    return P_
def dome():
    o = SH.lathe([(DR+.012, DH), (DR+.018, DH+.12), (DR+.02, DH+.42), (DR-.01, DH+.60), (.27, DH+.74), (.13, DH+.81), (.001, DH+.83)], glass('#ffffff', 1.16, 0, .05, .004, .97), name='dome'); o.visible_shadow = False; return [o, SH.ring(DR+.018, .014, solid('#1c1c1e', .7), (0, 0, DH+.02)), SH.ring(DR+.026, .007, solid('#b9b7b0', .35, 1, 0, .4), (0, 0, DH+.05))]
def hemp(a, b, sag=.03, r=.012): return PT.rope(a, b, sag, r, photo('cotton_jersey', .05, '#a88a58', .003))
def querns():
    """Two old grinding mills tied to the drum."""
    out = []; st = photo('rock_face_03', .55, '#6f6a66', .012, con=1.1); s2 = photo('rock_face_03', .4, '#8b847c', .010); wd = photo('wood_peeling_paint_weathered', .4, '#6b4a30')
    for s in (1, -1):
        x = s*.74
        for y, r, w, m in ((.02, .29, .13, st), (-.125, .275, .12, s2)):
            o = SH.lathe([(.045, -w/2), (r-.02, -w/2), (r, -w/2+.02), (r+.004, 0), (r, w/2-.02), (r-.02, w/2), (.045, w/2), (.045, -w/2)], m, (x, y, .32), (90, 0, 0), seg=72); s_ = o.modifiers.new('s', 'SUBSURF'); s_.subdivision_type = 'SIMPLE'; s_.levels = s_.render_levels = 2; t = bpy.data.textures.new('n', 'CLOUDS'); t.noise_scale = .09; d = o.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = .018; out.append(o)
        out += [SH.cyl(.020, .15, wd, (x+s*.17, -.24, .40), (90, 0, 0)), SH.ring(.05, .012, solid('#3c3a39', .5, 1), (x, -.19, .32), (90, 0, 0)), hemp((s*DR, -.02, DH-.10), (x, -.05, .615), .0, .017), hemp((s*DR, .02, DH-.13), (x, .03, .615), .0, .017), hemp((x, -.20, .61), (x, .10, .61), 0, .017), hemp((x, -.195, .60), (x, -.195, .34), 0, .014)]
    return out
def jars(fill=.7):
    out = []
    for s in (1, -1):
        x = s*.60; p = [(.001, 0), (.14, 0), (.165, .02), (.172, .05), (.168, .07), (.172, .12), (.168, .14), (.172, .19), (.168, .21), (.172, .26), (.168, .28), (.172, .33), (.172, .38), (.14, .46), (.06, .51), (.045, .53), (.045, .58)]; j = SH.lathe(p, glass('#dff1f6', 1.38, 0, .10, .01), (x, 0, .10), name='jar'); j.visible_shadow = False; out += [j, SH.cyl(.05, .05, solid('#d8d8d4', .5), (x, 0, .70)), hemp((s*DR, 0, .64), (x-s*.05, 0, .63), .0, .013), hemp((s*DR, 0, .28), (x-s*.17, 0, .28), .0, .013)]+[SH.ring(.176, .010, photo('cotton_jersey', .05, '#a88a58', .003), (x, 0, z)) for z in (.23, .43)]
        if fill > .02: h = .45*fill; w = SH.lathe([(.001, .008), (.135, .008), (.160, .03), (.162, h), (.001, h)], watery('#58b9dd', .16), (x, 0, .10), name='jarwater'); w.visible_shadow = False; out.append(w)
    return out
def paint(objs, m): [(o.data.materials.clear(), o.data.materials.append(m)) for o in objs]; return objs
def rider(face, pose, drop=.27, back=.05, hidelegs=True, **k):
    """Ganya, knees bent, for standing in the drum. Points in pose are in his own space; the rim is at z = RIM."""
    h = HU.human(face=face, **k); [(HU.leg(h, n, (s*.12, .05, drop+.09), (s*.55, -1, .1)), HU.aim(h, n+'Foot', (s*.25, -1, -.42))) for n, s in (('Left', 1), ('Right', -1))]; pose(h); HU.settle(h, pants=not hidelegs); h.rig.location = (0, back, .05-drop); h.back, h.drop = back, drop; h.pants.hide_render = hidelegs; return h.rig
RIM = lambda drop=.27: DH-.05+drop
def craft(loc, rot=(0, 0, 0), parts=(), man=None, half=False, crush=0, k=1.): g = group(drum(half, crush)+list(flat(parts))+([man] if man else []), name='craft'); g.location = loc; g.rotation_euler = [math.radians(a) for a in rot]; g.scale = (k,)*3; return g
def finish(n): render(os.path.join(HERE, 'stills' if not os.environ.get('DRAFT') else 'out', f'{n:02d}.png'))
# ------------------------------------------------------------------ sea
def swell(amp, seed=3):
    """Waves of many lengths that run each at its own true speed."""
    q = np.random.default_rng(seed); L = np.geomspace(7., .55, 16); a = q.normal(.5, .75, 16); k = 2*math.pi/L; kx, ky, w, ph, h = k*np.cos(a), k*np.sin(a), np.sqrt(9.8*k), q.uniform(0, 6.28, 16), amp*.17*(L/7)**.62
    def fn(x, y, t):
        z = np.zeros(len(x))
        for i in range(16): z += h[i]*np.sin(kx[i]*x+ky[i]*y-w[i]*t+ph[i])
        return z
    return fn
def sea(y0=0., depth=9., amp=.10, cut=True, near='#3a9fb0', deep='#052a3f', L=13., wide=26., net=.9, floor=True, netsize=.9, under=False):
    """Sea with a cut face at y0, sand, stones, and a far wall of blue. Call soak_sea() after the camera is set."""
    f = lambda x, y: amp*(fbm(x, y, .33)+.45*fbm(x+7, y, 1.1)); far = 60; nx, ny = 200, 200; VV = [(-wide+2*wide*i/nx, y0+far*(j/ny)**1.8, 0) for j in range(ny+1) for i in range(nx+1)]; VV = [(x, y, f(x, y)) for x, y, _ in VV]; sw = swell(amp); flow(surface((VV, [(j*(nx+1)+i, j*(nx+1)+i+1, (j+1)*(nx+1)+i+1, (j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]), 'sea', '#cdeef2', net, netsize, .09), sw, .55, None, 0)
    if cut: fc = face(-wide, wide, -depth-3, 0, lambda x: f(x, y0), 500, '#e4f4f6', y0); flow(fc, sw, .55, lambda z: z > -depth-2, 0); flow(bpy.data.objects[fc['lip']], sw, .55, None, 0)
    wall = Mat('far'); SH.mesh([(-90, y0+far, -40), (90, y0+far, -40), (90, y0+far, .02 if cut and not FILM else .55), (-90, y0+far, .02 if cut and not FILM else .55)], [(0, 1, 2, 3)], wall.done(wall.pbr((.02, .10, .14, 1), 1., spec=0) if not FILM else (lambda e: (setattr(e.inputs[0], 'default_value', (.02, .10, .14, 1)), setattr(e.inputs[1], 'default_value', .55), e.outputs[0])[2])(wall.n('ShaderNodeEmission'))), 'far'); cut and SH.mesh([(-400, y0+far, -.05), (400, y0+far, -.05), (400, y0+900, .0), (-400, y0+900, .0)], [(0, 1, 2, 3)], solid('#2d6478', .16, 0, 0, 0, .02), 'farsea')
    if floor:
        grid(-wide, wide, y0-(0 if cut else 14), y0+40, 130, 130, lambda x, y: -depth+.35*fbm(x, y, .16)+.03*math.sin(x*3.1+3*fbm(x, y, .3)+y*9), photo('coast_sand_02', 2.4, '#c7a878', .02), 'sand'); q = random.Random(6)
        for i in range(34): x, y = q.uniform(-9, 9), y0+q.uniform(.4, 16); model(q.choice(('rock_07', 'boulder_01', 'namaqualand_boulder_05', 'stone_01')), (x, y, -depth+.35*fbm(x, y, .16)-.05), q.uniform(0, 360), height=q.choice((.18, .3, .45, .9))*q.uniform(.7, 1.5))
        for i in range(26): x, y = q.uniform(-6, 6), y0+q.uniform(.5, 8); weed(x, y, -depth+.35*fbm(x, y, .16)-.03, q.uniform(.5, 1.5), i)
    if under: [m.__setitem__('dry', False) for m in bpy.data.materials if m.name.startswith('skin') and m.get('dry')]
    return dict(level=.6 if under else 0., y0=y0 if cut else None, near=near, deep=deep, L=L, depth=depth+1.)
def weed(x, y, z, h, seed):
    """Long flat sea grass, bending in the current."""
    q = random.Random(seed); m = photo('leafy_grass', .5, q.choice(('#4d6b22', '#6d5a1e', '#3f5f38', '#8a5a2a')), .002, rough=.45); VV, F = [], []
    for _ in range(16):
        a, b, w, hh, ph = q.uniform(-.22, .22), q.uniform(-.2, .2), q.uniform(.010, .024), h*q.uniform(.6, 1.1), q.uniform(0, 6); k = len(VV); n = 14; t_ = q.uniform(-.8, .8)
        for i in range(n+1): u = i/n; cx = x+a+.16*h*u*u+.05*math.sin(ph+u*6)*u; ww = w*(1-u**3)+.001; VV += [(cx-ww*math.cos(t_), y+b-ww*math.sin(t_), z+hh*u), (cx+ww*math.cos(t_), y+b+ww*math.sin(t_), z+hh*u)]
        F += [(k+2*i, k+2*i+1, k+2*i+3, k+2*i+2) for i in range(n)]
    o = SH.mesh(VV, F, m, 'weed')
    if FILM:
        X = np.array(VV); u = np.clip((X[:, 2]-z)/h, 0, 1.2)**2; me = o.data
        def sway(t): Y = X.copy(); Y[:, 0] += h*u*(.10*math.sin(.9*t+x*.8)+.05*np.sin(2.1*t+3*u+y)); Y[:, 1] += h*u*.05*math.sin(1.2*t+seed); me.vertices.foreach_set('co', Y.astype('f4').ravel()); me.update()
        on(sway, False)
    return o
def fish(loc, rot=(0, 0, 0), s=1., kind=0):
    """Small reef fish with scales. It swims to -Y."""
    c1, c2 = (('#e2711d', '#f3e7d2'), ('#d9b310', '#24324a'), ('#7f97a3', '#dfe6e4'))[kind]; m = Mat('fish'); sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.tc, sp.inputs[0]); mp = m.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .8); m.l(m.tc, mp.inputs[0]); v = m.n('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 75; m.l(mp.outputs[0], v.inputs['Vector']); y = m.math('ADD', sp.outputs[1], m.math('MULTIPLY', m.math('SUBTRACT', m.noise(.05, 3), .5), .03)); band = m.math('MAXIMUM', m.step(m.math('ABSOLUTE', m.math('ADD', y, .10)), .026, .018), m.step(m.math('ABSOLUTE', m.math('SUBTRACT', y, .04)), .026, .018)); c = m.mix(band if kind < 2 else 0, lin(c1), lin(c2)); c = m.mix(m.step(sp.outputs[2], .03, .12), m.mix(m.step(sp.outputs[2], -.03, -.12), c, (.75, .68, .58, 1)), m.mix(1, c, (.45, .42, .40, 1), 'MULTIPLY')); c = m.mix(m.math('MULTIPLY', v.outputs['Distance'], .7, clamp=True), c, (.03, .02, .02, 1)); m = m.done(m.pbr(c, .28, .15, m.bump(m.math('SUBTRACT', 1, v.outputs['Distance']), .002, .5), .3, .08))
    b = SH.loft([(-.245, .010, .016, -.004, 2), (-.215, .034, .046, -.002, 2), (-.15, .054, .085, 0, 2), (-.06, .062, .115, .004, 2), (.06, .050, .100, .004, 2), (.16, .026, .052, .002, 2), (.22, .011, .030, 0, 2), (.24, .006, .034, 0, 2)], m, 40, 'fish'); fm = Mat('fin'); st = m_ = fm.noise(.02, 4); d = fm.pbr(lin(c1), .4, 0, None, 0, .3); t = fm.n('ShaderNodeBsdfTransparent'); x = fm.n('ShaderNodeMixShader'); w = fm.n('ShaderNodeTexWave', bands_direction='Z'); w.inputs['Scale'].default_value = 30; fm.l(fm.tc, w.inputs['Vector']); fm.l(fm.math('ADD', .55, fm.math('MULTIPLY', w.outputs[1], .4)), x.inputs[0]); fm.l(t.outputs[0], x.inputs[1]); fm.l(d, x.inputs[2]); fm = fm.done(x.outputs[0])
    fin = lambda pts: SH.mesh([(xx, yy, zz) for xx, yy, zz in pts], [tuple(range(len(pts)))], fm, 'fin', False); P_ = [b, fin([(0, .225, .025), (.004, .29, .10), (.012, .355, .125), (.004, .315, .03), (0, .30, 0), (.004, .315, -.03), (.012, .355, -.12), (.004, .29, -.095), (0, .225, -.025)]), fin([(0, -.10, .105), (0, -.06, .165), (0, .04, .175), (0, .13, .125), (0, .16, .052), (0, .05, .095)]), fin([(0, .03, -.09), (0, .06, -.145), (0, .13, -.12), (0, .16, -.05)])]+[fin([(s*.055, -.10, -.01), (s*.115, -.045, .02), (s*.125, -.02, -.03), (s*.06, -.07, -.045)]) for s in (1, -1)]
    P_ += [SH.ball((.006, .0145, .0145), solid('#d9c98a', .1, .4, 1, 0), (s*.038, -.185, .020)) for s in (1, -1)]+[SH.ball((.0045, .0085, .0085), solid('#050505', .06, 0, 1, 0), (s*.0425, -.186, .020)) for s in (1, -1)]
    for o in P_:                                                            # a mesh that moves needs a modifier: without one Cycles lost its colour (pure black) for some pictures of a long run
        if o.name.startswith('fin'): q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .002; q.offset = 0
    g = group(P_, name='fish'); g.location = loc; g.rotation_euler = [math.radians(a) for a in rot]; g.scale = (s,)*3; return g
def watery(c='#9fe4f2', k=.35):
    """Water that keeps a shape: clear inside, bright on the edges, tiny bubbles on the skin."""
    m = Mat('watery'); no = m.bump(m.noise(.16, 4, .6), .03, .8); g = m.n('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value = lin('#d9f6fa'); g.inputs['Roughness'].default_value = .0; g.inputs['IOR'].default_value = 1.18; m.l(no, g.inputs['Normal']); lw = m.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; m.l(no, lw.inputs['Normal']); e = m.n('ShaderNodeEmission'); e.inputs[0].default_value = lin(c); m.l(m.math('ADD', m.math('MULTIPLY', m.math('POWER', lw.outputs['Facing'], 2.6), k*3), k*.16), e.inputs[1]); a = m.n('ShaderNodeAddShader'); m.l(g.outputs[0], a.inputs[0]); m.l(e.outputs[0], a.inputs[1]); lp = m.n('ShaderNodeLightPath'); t = m.n('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = lin('#cfeff5'); x = m.n('ShaderNodeMixShader'); m.l(lp.outputs['Is Shadow Ray'], x.inputs[0]); m.l(a.outputs[0], x.inputs[1]); m.l(t.outputs[0], x.inputs[2]); return m.done(x.outputs[0], True)
def elephant(loc, rot=(0, 0, 0), h=1., mat=None):
    g = model('carved_wooden_elephant', (0, 0, 0), 0, height=h); w = mat or watery()
    for c in g.children: c.data = c.data.copy(); c.data.materials.clear(); c.data.materials.append(w); s = c.modifiers.new('r', 'REMESH'); s.mode = 'VOXEL'; s.voxel_size = max(c.dimensions)/110/max(1e-6, max(c.matrix_world.to_scale())); s.use_smooth_shade = True; s = c.modifiers.new('s', 'SMOOTH'); s.iterations = 5
    g.location = loc; g.rotation_euler = [math.radians(a) for a in rot]; return g
def spray(c, spread, n, r0=.004, r1=.02, seed=1, up=0.):
    """Flying drops."""
    q = random.Random(seed); b = SH.ball(1, solidwater('#eafaff', .0), seg=16); me = b.data; bpy.data.objects.remove(b)
    for i in range(n): o = link(bpy.data.objects.new('drop', me)); r = r0+(r1-r0)*q.random()**3; o.location = [c[k]+q.gauss(0, spread[k]*.5) for k in range(3)]; o.scale = (r, r, r*q.uniform(1, 1.8)); o.visible_shadow = False
def steelball(y=0, R=1.02):
    """Thick steel ball, open to the front so one sees the wall."""
    st = photo('metal_plate_02', 1.6, '#8d959b', .004, rough=.38, metal=.9, con=.7); r = R-.17; a0 = math.asin(.80/R); a1 = math.asin(.70/r); pr = [(R*math.sin(a0+(math.pi-a0)*i/50), R*math.cos(a0+(math.pi-a0)*i/50)) for i in range(51)]; pr[-1] = (.001, -R); pi = [(r*math.sin(a1+(math.pi-a1)*i/50), r*math.cos(a1+(math.pi-a1)*i/50)) for i in range(51)]; pi[-1] = (.001, -r); sh = SH.lathe(pr+pi[::-1]+[pr[0]], st, (0, 0, 0), (90, 0, 0), seg=128, name='shell'); br = solid('#b98a3a', .3, 1, 0, .3); yy = -R*math.cos(a0)
    P_ = [sh, SH.ring(.76, .055, br, (0, yy+.03, 0), (90, 0, 0))]+[SH.cyl(.028, .035, solid('#6d6f70', .35, 1, 0, .4), (.76*math.cos(a), yy-.03, .76*math.sin(a)), (90, 0, 0)) for a in [k*math.tau/20 for k in range(20)]]; w = SH.lathe([(.74, 0), (.60, .13), (.35, .20), (.001, .225)], glass('#fbffff', 1.3, 0, .04, .0, .85), (0, yy+.02, 0), (90, 0, 0), name='pane'); w.visible_shadow = False; return P_+[w]

def lawn(x0, x1, y0, y1, n=60000, h=.07, seed=1, clear=()):
    """Real blades of grass in tufts, green and dry mixed; paths stay bare."""
    r = np.random.default_rng(seed); X = r.uniform(x0, x1, n*3); Y = r.uniform(y0, y1, n*3); k = np.array([CO.noise.noise((a*1.1, b*1.1, 3.))+.5*CO.noise.noise((a*4, b*4, 9.)) for a, b in zip(X, Y)]); ok = k > .02+.10*r.random(len(X))
    for cx, cy, cr in clear: ok &= np.hypot(X-cx, Y-cy) > cr
    X, Y, k = X[ok][:n], Y[ok][:n], k[ok][:n]; m = len(X); Z = np.array([ground(a, b) for a, b in zip(X, Y)])-.004; hh = h*(.45+1.1*r.random(m))*(.6+1.6*np.clip(k, 0, .6)); a = r.uniform(0, 6.28, m); ln = r.uniform(.1, .8, m); s = 5; t = np.linspace(0, 1, s); P = np.stack([X[:, None]+np.cos(a)[:, None]*(hh*ln)[:, None]*t**2, Y[:, None]+np.sin(a)[:, None]*(hh*ln)[:, None]*t**2, Z[:, None]+hh[:, None]*(t-.25*t**2*ln[:, None])], -1)
    c = bpy.data.hair_curves.new('lawn'); c.add_curves([s]*m); c.position_data.foreach_set('vector', P.astype('f4').ravel()); q = c.attributes.get('radius') or c.attributes.new('radius', 'FLOAT', 'POINT'); q.data.foreach_set('value', np.tile(.0016*(1-t**2)+.0002, m).astype('f4')); dry = np.clip(r.random(m)*1.3-.35-k*.5, 0, 1)[:, None]; col_ = np.array([.10, .19, .025])*(1-dry)+np.array([.42, .30, .11])*dry; col_ = col_*(.6+.7*r.random((m, 1))); q = c.attributes.new('coat', 'FLOAT_COLOR', 'CURVE'); q.data.foreach_set('color', np.c_[col_, np.ones(m)].astype('f4').ravel()); g = Mat('blade'); at_ = g.n('ShaderNodeAttribute', attribute_name='coat'); d = g.pbr(at_.outputs['Color'], .5, 0, None, 0, 0, .3); tl = g.n('ShaderNodeBsdfTranslucent'); g.l(at_.outputs['Color'], tl.inputs[0]); x = g.n('ShaderNodeMixShader'); x.inputs[0].default_value = .35; g.l(d, x.inputs[1]); g.l(tl.outputs[0], x.inputs[2]); c.materials.append(g.done(x.outputs[0])); return link(bpy.data.objects.new('lawn', c))
def hullmat(L=2.6):
    """Grey steel plates above, red anti-fouling paint below, rust running down."""
    m = Mat('hullm'); ps = m.tc; sp = m.n('ShaderNodeSeparateXYZ'); m.l(ps, sp.inputs[0]); q = m.img('metal_plate_02', L); g = m.math('DIVIDE', m.bw(q), mean('metal_plate_02')); f = m.step(m.math('ADD', sp.outputs[2], m.math('MULTIPLY', m.math('SUBTRACT', m.noise(.5, 5), .5), .05)), -.26, -.30); c = m.mix(f, lin('#3d4a54'), lin('#8c2f24')); c = m.mix(1, c, m.mix(m.math('MULTIPLY', g, .5, clamp=True), (.65, .65, .65, 1), (1.3, 1.3, 1.3, 1)), 'MULTIPLY'); mp = m.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .16); m.l(ps, mp.inputs[0]); r = m.math('MULTIPLY', m.step(m.noise(.35, 7, .75, mp.outputs[0]), .56, .72), .6); c = m.mix(r, c, lin('#6a3f28')); seam = lambda a, p: m.math('LESS_THAN', m.math('FRACT', m.math('DIVIDE', m.math('ADD', sp.outputs[a], 50), p)), .012); s = m.math('MAXIMUM', seam(1, 1.25), seam(2, .62)); c = m.mix(m.math('MULTIPLY', s, .6), c, (.02, .02, .025, 1)); return m.done(m.pbr(c, m.math('ADD', .42, m.math('MULTIPLY', r, .4)), .25, m.bump(m.math('SUBTRACT', m.math('MULTIPLY', g, .3), m.math('MULTIPLY', s, 1.)), .008, .6), .1))

def paintplate(c, L=1.7, plate=(.62, .5), axes=(0, 2), age=0.):
    """Hand-painted ship plates: seams, brush marks, chips, rust that runs down."""
    m = Mat('paintplate'); ps = m.tc; sp = m.n('ShaderNodeSeparateXYZ'); m.l(ps, sp.inputs[0]); q = m.img('painted_metal_shutter', L); g = m.math('DIVIDE', m.bw(q), mean('painted_metal_shutter')); b = m.noise(.7, 6, .7); cc = m.mix(1, lin(c), m.mix(b, (.55, .53, .52, 1), (1.15, 1.12, 1.08, 1)), 'MULTIPLY'); mp = m.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .14); m.l(ps, mp.inputs[0]); run = m.math('MULTIPLY', m.step(m.noise(.12, 7, .75, mp.outputs[0]), .57-.09*age, .72-.04*age), .6+.3*age); chip = m.step(m.math('ADD', m.noise(.09, 8, .8), m.math('MULTIPLY', m.math('SUBTRACT', m.noise(.8, 4), .5), .35*age)), .63-.05*age, .66-.05*age); seam = lambda a, p: m.math('LESS_THAN', m.math('FRACT', m.math('DIVIDE', m.math('ADD', sp.outputs[a], 50.13), p)), .010/p); s = m.math('MAXIMUM', seam(axes[0], plate[0]), seam(axes[1], plate[1])); cc = m.mix(run, cc, lin('#6a3a22')); cc = m.mix(chip, cc, m.mix(m.noise(.03, 4), lin('#4a2a1c'), lin('#7a6a5c'))); cc = m.mix(m.math('MULTIPLY', s, .7), cc, (.03, .02, .02, 1))
    if age: ws = m.n('ShaderNodeNewGeometry').outputs['Normal']; nz = m.n('ShaderNodeSeparateXYZ'); m.l(ws, nz.inputs[0]); al = m.math('MULTIPLY', m.step(m.math('ADD', m.noise(.16, 8, .75), m.math('MULTIPLY', m.math('ABSOLUTE', nz.outputs[2]), .22)), .56, .70), .75*age); cc = m.mix(al, cc, m.mix(m.noise(.04, 5), lin('#2c3a1e'), lin('#5d6a3a'))); cc = m.mix(.22*age, cc, (.16, .13, .10, 1)); chip = m.math('MAXIMUM', chip, m.math('MULTIPLY', al, .6))      # weed, dust and faded paint
    h = m.math('SUBTRACT', m.math('MULTIPLY', m.noise(.02, 5, .7), .25), m.math('ADD', m.math('MULTIPLY', s, 1.), m.math('MULTIPLY', chip, .5))); return m.done(m.pbr(cc, m.math('ADD', .36, m.math('MULTIPLY', m.math('MAXIMUM', chip, run), .45)), 0, m.bump(h, .006, .7), .15))
