"""A village goat with real proportions and a coat of single hairs. Metres; it looks to -Y."""
from real import *
from mathutils import noise, Matrix
unit = lambda a: a/(np.linalg.norm(a, axis=-1, keepdims=True)+1e-9); sm = lambda x, a, b: (lambda t: t*t*(3-2*t))(np.clip((np.asarray(x, float)-a)/(b-a), 0, 1))
def coatmat(hair):
    m = Mat('coat'); a = m.n('ShaderNodeAttribute', attribute_name='coat', attribute_type='GEOMETRY')
    if hair: h = m.n('ShaderNodeBsdfHairPrincipled', parametrization='COLOR'); m.l(a.outputs['Color'], h.inputs['Color']); h.inputs['Roughness'].default_value = .42; h.inputs['Radial Roughness'].default_value = .5; return m.done(h.outputs[0])
    return m.done(m.pbr(m.mix(.25, a.outputs['Color'], lin('#b98a78')), .75, 0, m.bump(m.noise(.004, 4), .001, .5), 0, .05, .3))
def idle(t, seed=0, chew=1.):
    """A goat is never quite still: it chews, blinks, flicks an ear, looks about."""
    n = lambda k, f: noise.noise(V((t*f, seed*5.3+k, 2.2))); fl = lambda p, a: max(0, math.sin(min(1, max(0, ((t+a) % p)/.35))*math.pi)); return dict(nod=3*n(1, .7), turn=9*n(2, .45), tilt=4*n(3, .5), neck=3*n(4, .5), jaw=chew*(4+4*math.sin(t*9)), swing=chew*3*math.sin(t*9+1), earl=26*fl(2.3, .4+seed)+6*n(5, .8), earr=26*fl(3.1, 1.2+seed)+6*n(6, .8), tail=30*n(7, 1.5)+18*fl(1.9, .3)*math.sin(t*22), blink=fl(2.7, 1.+seed)**.5, breath=math.sin(t*3.3))
def goat(loc=(0, 0, 0), yaw=0, nod=0, turn=0, tilt=0, mouth=0., scale=1., legs=(0, 0, 0, 0), neck=0, n=110000, seed=2, collar=True, act=None):
    """nod > 0 looks down, turn > 0 looks to its left; legs = swing of front L R, hind L R in degrees; neck = neck lowered in degrees."""
    d_ = 'clay'; ro = lambda p, c, a: V(c)+Matrix.Rotation(math.radians(a), 3, 'X') @ (V(p)-V(c)); T = lambda p, r: SH.tube([tuple(x) for x in p], r, d_)
    NB = V((0, -.24, .60)); nk = [ro(p, NB, neck) for p in ((0, -.20, .56), (0, -.31, .68), (0, -.395, .80), (0, -.41, .84))]; H = nk[-1]+V((0, -.005, .015)); HR = (Matrix.Rotation(math.radians(turn), 3, 'Z') @ Matrix.Rotation(math.radians(nod+14), 3, 'X') @ Matrix.Rotation(math.radians(tilt), 3, 'Y')); h = lambda x, y, z: H+HR @ V((x, y, z))
    def B(r, p, rot=None): o = SH.ball(r, d_, tuple(p), seg=28); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (rot or Matrix.Identity(3)).to_quaternion(); return o
    P_ = [B((.135, .27, .165), (0, .06, .515)), B((.112, .15, .170), (0, -.17, .535)), B((.118, .15, .150), (0, .27, .560)), B((.150, .17, .130), (0, .10, .465)), T(nk, [.112, .084, .064, .056]), T([(0, -.16, .672), (0, .06, .668), (0, .30, .690), (0, .40, .640)], [.045, .042, .05, .04]), T([(0, .39, .67), (0, .455, .715), (0, .47, .765)], [.026, .024, .012])]
    hoof = []
    for i, (s, a) in enumerate(zip((1, -1, 1, -1), legs)):
        f = i < 2; J = [(s*.075, -.185, .56), (s*.083, -.18, .42), (s*.076, -.19, .315), (s*.073, -.187, .20), (s*.072, -.186, .10), (s*.072, -.205, .045)] if f else [(s*.075, .27, .57), (s*.088, .235, .43), (s*.082, .315, .315), (s*.078, .335, .275), (s*.076, .315, .12), (s*.076, .295, .045)]; R_ = [.075, .050, .032, .0235, .021, .024] if f else [.105, .070, .036, .029, .021, .024]; J = [ro(p, J[0], a) for p in J]; P_.append(T(J, R_)); ax = (J[-1]-J[-2]).normalized(); hoof += [(J[-1]+ax*.004+V((q*.012, -.003, 0)), ax) for q in (1, -1)]
    BODY_ = P_; P_ = []; ND = (nk[-2]-nk[-1]).normalized(); P_ += [B((.050, .052, .060), nk[-1]+ND*.02)]
    jw = Matrix.Rotation(math.radians(24*mouth), 3, 'X'); jp = lambda y, z: V((0, -.02, -.03))+jw @ V((0, y+.02, z+.03)); P_ += [B((.054, .075, .058), h(0, -.02, .012), HR), T([h(0, -.04, .008), h(0, -.115, -.012), h(0, -.170, -.026), h(0, -.196, -.031)], [.049, .037, .029, .026]), B((.027, .020, .021), h(0, -.200, -.032), HR), T([h(*jp(-.01, -.038)), h(*jp(-.10, -.052)), h(*jp(-.165, -.058)), h(*jp(-.180, -.056))], [.030, .021, .016, .013])]; EAR = [[], []]
    for s in (1, -1):
        P_ += [B((.014, .020, .010), h(s*.045, -.066, .040), HR)]                                             # brow bone
        E0 = [h(s*.050, .020, .028), h(s*.088, .024, .022), h(s*.112, .018, -.030), h(s*.118, .004, -.095), h(s*.114, -.008, -.135)]
        for k in range(4): a, b = E0[k], E0[k+1]; q = (b-a).normalized().to_track_quat('Z', 'Y').to_matrix(); EAR[s < 0].append(B(((.019, .024, .032), (.013, .036, .050), (.010, .036, .058), (.009, .024, .040))[k], (a+b)/2, q))
    body = SH.fuse(BODY_, d_, soft=6, voxel=.0085, name='goat'); hd_ = SH.fuse(P_, d_, soft=4, voxel=.0045, name='head'); ea_ = [SH.fuse(e, d_, soft=3, voxel=.0042, name='ear') for e in EAR]; bpy.context.view_layer.update()
    for k_, o in enumerate([body, hd_]+ea_): a_ = o.data.attributes.new('part', 'INT', 'POINT'); a_.data.foreach_set('value', np.full(len(o.data.vertices), k_, 'i4'))
    from mathutils.bvhtree import BVHTree
    bv = BVHTree.FromPolygons([hd_.matrix_world @ v.co for v in hd_.data.vertices], [tuple(p.vertices) for p in hd_.data.polygons]); hit = lambda o, d: bv.ray_cast(h(*o)+(HR @ V(d)).normalized()*.3, -(HR @ V(d)).normalized())[0]; EY = {s: hit((0, -.066, .022), (s, -.30, .10)) for s in (1, -1)}; EYL = [np.array(HR.transposed() @ (EY[s]-H)) for s in (1, -1)]; NO = hit((0, -.16, -.027), (0, -1, -.10))
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in [body, hd_]+ea_]; bpy.context.view_layer.objects.active = body; bpy.ops.object.join(); me = body.data; k = len(me.vertices); X = np.empty(k*3, 'f4'); me.vertices.foreach_get('co', X); X = X.reshape(-1, 3); mw = np.array(body.matrix_world); X = X @ mw[:3, :3].T+mw[:3, 3]; me.vertices.foreach_set('co', X.ravel()); body.matrix_world = Matrix(); me.update(); HM = np.array(HR); loc_ = lambda P: (P-np.array(H)) @ HM
    def coat(P):
        L = loc_(P); hd = (np.linalg.norm(L*np.array([.8, 1, 1]), axis=1) < .24) & (L[:, 1] < .06); f = np.array([noise.noise(V(p)*4.2+V((seed*3.1, 0, 0)))+.35*noise.noise(V(p)*11) for p in P]); br = sm(f, .10, .20)*(P[:, 2] > .30); ear = hd & (abs(L[:, 0]) > .058); blaze = np.exp(-(L[:, 0]/.017)**2)*(L[:, 2] > -.02); br = np.where(hd, np.where(ear, 1, 1-blaze*.95), br); br = np.maximum(br, sm(-P[:, 1], .20, .30)*(P[:, 2] > .55)*sm(f, -.12, .05)); W, B_ = np.array([.82, .74, .62]), np.array([.15, .052, .020]); return W*(1-br[:, None])+B_*br[:, None]
    a = me.attributes.new('coat', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[coat(X), np.ones(k)].astype('f4').ravel()); me.materials.clear(); me.materials.append(coatmat(0)); me.calc_loop_triangles(); t = np.empty(len(me.loop_triangles)*3, 'i4'); me.loop_triangles.foreach_get('vertices', t); tri = X[t.reshape(-1, 3)]; cen = tri.mean(1); L = loc_(cen); eye = np.minimum(*[np.linalg.norm(L-q, axis=1) for q in EYL]); inh = np.linalg.norm(L, axis=1) < .25; w = np.where(eye < .0125, 0, 1.)*np.where((L[:, 1] < -.208) & (abs(L[:, 0]) < .05), .0, 1)*np.where(inh, 4., 1.); w[(cen[:, 2] < .30)] *= 1.6
    from human import strands
    def lay(P, N, r, seg):
        L = loc_(P); hd = (np.linalg.norm(L, axis=1) < .25)[:, None]; ear = (hd[:, 0] & (abs(L[:, 0]) > .06))[:, None]; leg = sm(-P[:, 2], -.42, -.30)[:, None]; fl = np.array([0, 1., -.55]); fl = fl*(1-leg)+np.array([0, .15, -1.])*leg; fl = np.where(hd, HM @ np.array([0, 1., .15]), fl); fl = np.where(ear, HM @ np.array([0, -.1, -1.]), fl); d = fl-N*(fl*N).sum(1)[:, None]; cl = np.array([noise.noise_vector(V(p)*26) for p in P]); d = unit(unit(d)+cl*.42+r.normal(0, .12, P.shape)+N*np.where(hd, .16, .30)); bel = sm(-P[:, 2], -.47, -.38)[:, None]*(1-leg); ln = np.where(hd, .0085, .021*(1-leg)+.0085*leg+.016*bel)*(.65+.7*r.random((len(P), 1))); t = np.linspace(0, 1, seg)[None, :, None]; return (P-N*.001)[:, None]+(d*ln)[:, None]*t+np.array([0, 0, -.35])*(ln[:, None]*t*t*.5)
    fur = strands('fur', tri, w, n, 4, lay, coatmat(1), .00021, .00005, seed)
    def beard(P, N, r, seg): t = np.linspace(0, 1, seg)[None, :, None]; ln = (.055+.045*r.random((len(P), 1, 1))); dv = np.array([0, .12, -1.])+r.normal(0, .10, (len(P), 3)); return P[:, None]+N[:, None]*.012*t+unit(dv)[:, None]*ln*t
    cw = np.exp(-(np.linalg.norm(L-np.array(jp(-.13, -.075)), axis=1)/.016)**2); hairs = [fur, strands('beard', tri, cw+1e-12, 2600, 5, beard, coatmat(1), .00016, .00004, 9)]
    for q in hairs:
        c = q.data; pts = np.empty(len(c.points)*3, 'f4'); c.position_data.foreach_get('vector', pts); pts = pts.reshape(-1, 3); s_ = len(pts)//len(c.curves); a = c.attributes.new('coat', 'FLOAT_COLOR', 'CURVE'); a.data.foreach_set('color', np.c_[coat(pts[::s_]), np.ones(len(c.curves))].astype('f4').ravel())
    from human import ROOT; roots = [ROOT['fur'], ROOT['beard']]
    # eyes, nose, horns, hooves
    em = Mat('goateye'); u = em.n('ShaderNodeSeparateXYZ'); em.l(em.tc, u.inputs[0]); e_ = em.math('LESS_THAN', em.math('ADD', em.math('POWER', em.math('DIVIDE', u.outputs[1], .0072), 4), em.math('POWER', em.math('DIVIDE', u.outputs[2], .0030), 4)), 1); em = em.done(em.pbr(em.mix(e_, em.mix(em.noise(.003, 4), (.42, .20, .03, 1), (.70, .42, .10, 1)), (.004, .003, .003, 1)), .08, 0, None, 1.)); dk = solid('#2a2220', .45, 0, .2, .3); ns = solid('#4a302c', .35, 0, .5, .1); hn = photo('wood_peeling_paint_weathered', .25, '#4e4238', .002, rough=.55); O = [body]+hairs
    for s in (1, -1):
        ax = (HR @ V((s, -.30, .10))).normalized(); c = EY[s]-ax*.0075; e = SH.ball(.0145, em, tuple(c), seg=40); e.rotation_mode = 'QUATERNION'; e.rotation_quaternion = (HR @ Matrix.Rotation(math.radians(-17*s), 3, 'Z')).to_quaternion(); O.append(e); r_ = SH.ring(.0118, .0026, dk, tuple(EY[s]+ax*.0008)); r_.rotation_mode = 'QUATERNION'; r_.rotation_quaternion = (HR @ Matrix.Rotation(math.radians(-17*s), 3, 'Z') @ Matrix.Rotation(math.radians(90), 3, 'Y')).to_quaternion(); r_.scale = (.80, 1.12, 1); O.append(r_)
        lid = SH.ball((.0165, .0165, .0165), body.data.materials[0], tuple(c+HR @ V((0, .001, .0042))), seg=32); lid.rotation_mode = 'QUATERNION'; lid.rotation_quaternion = e.rotation_quaternion; bm_ = lid.data; import bmesh; q_ = bmesh.new(); q_.from_mesh(bm_); bmesh.ops.bisect_plane(q_, geom=q_.verts[:]+q_.edges[:]+q_.faces[:], plane_co=(0, 0, .0030), plane_no=(0, 0, -1), clear_outer=True); q_.to_mesh(bm_); q_.free(); a_ = bm_.attributes.new('coat', 'FLOAT_COLOR', 'POINT'); a_.data.foreach_set('color', np.tile((.10, .035, .015, 1), len(bm_.vertices)).astype('f4')); lid['bone'] = 'lid'; lid['s'] = s; O.append(lid); O.append(SH.ball((.0045, .0040, .0032), solid('#120a09', .5), tuple(NO+HR @ V((s*.0095, -.0015, .002))), seg=20))
        m = 26; hp = [(s*(.022+.030*u+.028*u*u), .012+.050*u+.125*u*u, .055+.165*u-.055*u*u) for u in [i/m for i in range(m+1)]]; O.append(SH.tube([tuple(h(*p)) for p in hp], [(.0185*(1-i/m)**.75+.0015)*(1+.09*(i % 2)) for i in range(m+1)], hn))
    O.append(SH.ball((.0180, .0070, .0115), ns, tuple(NO+HR @ V((0, .0035, 0))), seg=30)); O[-1].rotation_mode = 'QUATERNION'; O[-1].rotation_quaternion = HR.to_quaternion()
    if mouth > .15: O.append(SH.ball((.017, .055, .010), solid('#7d3030', .3, 0, .6, 0), tuple(h(*(jp(-.13, -.036)))), seg=24)); O[-1].rotation_mode = 'QUATERNION'; O[-1].rotation_quaternion = (HR @ jw).to_quaternion()
    if mouth > .15: O[-1]['bone'] = 'jaw'
    for k_, (p, ax) in enumerate(hoof): c = SH.cyl(.0165, .045, dk, tuple(p+V((0, 0, -.018))), r2=.0135); c['bone'] = 'leg'; c['s'] = k_//2; O.append(c)
    if collar: c = ro((0, -.335, .715), NB, neck); r_ = solid('#a3181c', .8, 0, 0, .4); o = SH.ring(.0765, .008, r_, tuple(c)); o.rotation_euler = (math.radians(35+neck), 0, 0); O.append(o); q = ro((0, -.402, .672), NB, neck); O.append(SH.lathe([(.001, .040), (.012, .038), (.018, .022), (.022, .004), (.026, 0), (.024, 0), (.001, .02)], solid('#b98a3a', .3, 1., 0, .3), tuple(q-V((0, 0, .045))))); O[-1]['bone'] = O[-2]['bone'] = 'collar'
    g = group(O, (0, 0, 0), 'goat')
    if FILM:
        pt = np.empty(k, 'i4'); me.attributes['part'].data.foreach_get('value', pt); tv = t_ = np.empty(len(me.loop_triangles)*3, 'i4'); me.loop_triangles.foreach_get('vertices', tv); tv = tv.reshape(-1, 3); nb, ht = np.array(NB), np.array(nk[-1]); ax_ = ht-nb; hinge = h(0, -.02, -.03); split = 9+12*mouth; er = [np.array(h(s*.050, .020, .028)) for s in (1, -1)]; HT = [V((s*.075, y_, z_)) for s, y_, z_ in ((1, -.185, .56), (-1, -.185, .56), (1, .27, .57), (-1, .27, .57))]
        def weights(P, pt):
            s = (P-nb) @ ax_/(ax_ @ ax_); L = loc_(P); an = np.degrees(np.arctan2(-(L[:, 2]+.03), -(L[:, 1]+.02))); b = pt == 0; W = dict(neck=np.where(b, sm(s, .05, .8), 1.), head=np.where(b, sm(s, .82, 1.15), 1.), jaw=(pt == 1)*sm(an, split-3, split+3)*sm(-L[:, 1], .03, .07), tail=b*sm(P[:, 1], .40, .46)*sm(P[:, 2], .60, .68), belly=b*sm(P[:, 2], .36, .45)*sm(P[:, 1], -.25, -.05)*(1-sm(P[:, 1], .2, .35)))
            for i in (0, 1): W['ear'+'lr'[i]] = (pt == 2+i)*sm(np.linalg.norm(P-er[i], axis=1), 0, .07)
            for i, (s_, fr) in enumerate(((1, 1), (-1, 1), (1, 0), (-1, 0))): W[f'leg{i}'] = b*(P[:, 0]*s_ > 0)*((P[:, 1] < .06) == bool(fr))*sm(-P[:, 2], -.52, -.36)
            return W
        RX = lambda a: Matrix.Rotation(math.radians(a), 3, 'X'); RY = lambda a: Matrix.Rotation(math.radians(a), 3, 'Y'); RZ = lambda a: Matrix.Rotation(math.radians(a), 3, 'Z'); inh = lambda R: HR @ R @ HR.transposed()
        def joints(q): G = q.get; lg = G('legs', (0, 0, 0, 0)); return [('jaw', hinge, inh(RZ(G('swing', 0)) @ RX(G('jaw', 0)))), ('earl', V(er[0]), inh(RY(-G('earl', 0)))), ('earr', V(er[1]), inh(RY(G('earr', 0)))), ('head', nk[-1], RZ(G('turn', 0)) @ RX(G('nod', 0)) @ RY(G('tilt', 0))), ('neck', NB, RX(G('neck', 0)) @ RZ(G('sway', 0))), ('tail', V((0, .39, .67)), RZ(G('tail', 0)) @ RX(G('tailup', 0)))]+[(f'leg{i}', HT[i], RX(lg[i])) for i in range(4)]
        def bend(P, W, Jn, br):
            P = P.copy(); P[:, 0] *= 1+.020*br*W['belly']
            for nm, c, R in Jn:
                w = W[nm]; j = w > 1e-4
                if j.any(): c = np.array(c); d = P[j]-c; P[j] += w[j][:, None]*(d @ np.array(R).T-d)
            return P
        WB = weights(X, pt); HS_ = []
        for q, (i, u_, v_) in zip(hairs, roots): c = np.empty(len(q.data.points)*3, 'f4'); q.data.position_data.foreach_get('vector', c); c = c.reshape(-1, 3); s_ = len(c)//len(i); w = weights(c[::s_], pt[tv[i, 0]]); HS_.append((q, c, {a: np.repeat(b, s_) for a, b in w.items()}))
        bpy.context.view_layer.update(); RG = [(o, o.matrix_basis.copy()) for o in O[1+len(hairs):]]; act = act or (lambda t: idle(t, seed))
        LID = {}
        for o, m0 in RG:
            if o.get('bone') == 'lid': C_ = np.array([v.co for v in o.data.vertices]); r_ = np.linalg.norm(C_, axis=1); LID[o.name] = (r_, np.arccos(np.clip(C_[:, 2]/r_, -1, 1)), np.arctan2(C_[:, 1], C_[:, 0]))
        def shut(o, b):
            """The lid is a cap over the eye: closing, its edge runs down all round."""
            r_, th, ph = LID[o.name]; th = th*(1+b*(math.radians(152)/th.max()-1)); o.data.vertices.foreach_set('co', np.c_[r_*np.sin(th)*np.cos(ph), r_*np.sin(th)*np.sin(ph), r_*np.cos(th)].astype('f4').ravel()); o.data.update()
        def at4(c, R): return Matrix.Translation(c) @ R.to_4x4() @ Matrix.Translation(-V(c))
        def play(t):
            q = act(t); Jn = joints(q); D_ = {a: at4(c, R) for a, c, R in Jn}; Y = bend(X, WB, Jn, q.get('breath', 0)); me.vertices.foreach_set('co', Y.astype('f4').ravel()); me.update(); hdm = D_['neck'] @ D_['head']
            for o_, c, w in HS_: o_.data.position_data.foreach_set('vector', bend(c, w, Jn, q.get('breath', 0)).astype('f4').ravel()); o_.data.update_tag()
            for o, m0 in RG:
                b = o.get('bone', 'head'); m = hdm @ m0
                if b == 'lid': shut(o, min(1, max(0, q.get('blink', 0))))
                if b == 'jaw': m = hdm @ D_['jaw'] @ m0
                if b == 'leg': m = D_[f"leg{o['s']}"] @ m0
                if b == 'collar': m = at4(NB, RX(.85*q.get("neck", 0)) @ RZ(.85*q.get('sway', 0))) @ m0
                o.matrix_basis = m
        on(play, False); g['goat'] = 1
    g.location = loc; g.rotation_euler.z = math.radians(yaw); g.scale = (scale,)*3; return g
