"""People: MPFB body (Blender's own extension site) + MakeHuman skin and eyes (CC0); clothes, hair, brows and moustache are our own. All in lib/, the user's Blender is not touched."""
import bpy, bmesh, os, sys, math, glob, shutil, random
import numpy as np
from mathutils import Vector as V, Matrix, Quaternion, noise
import addon_utils
from real import LIB, HERE, Mat, lin, link, photo, mean, FILM, on
R_ = os.path.join(LIB, 'bl'); E_ = os.path.join(R_, 'extensions', 'user_default', 'mpfb'); MH = os.path.join(LIB, 'mh')
def boot():
    if not os.path.exists(E_): os.makedirs(os.path.dirname(E_), exist_ok=True); shutil.copytree(os.path.join(LIB, 'mpfb_x'), E_)
    addon_utils.enable('bl_ext.user_default.mpfb', default_set=True)
    from bl_ext.user_default.mpfb.services.humanservice import HumanService as HS
    from bl_ext.user_default.mpfb.services.targetservice import TargetService as TS
    from bl_ext.user_default.mpfb.services.locationservice import LocationService as LS
    return HS, TS, LS
EX = dict(smile='mouth-corner-puller', open='mouth-open', frown='mouth-depression', pucker='mouth-pursing', wide='mouth-retraction', part='mouth-parling', elev='mouth-elevation')
for s in ('left', 'right'): EX.update({'browup_'+s[0]: f'eyebrows-{s}-up', 'browin_'+s[0]: f'eyebrows-{s}-inner-up', 'browdn_'+s[0]: f'eyebrows-{s}-down', 'blink_'+s[0]: f'eye-{s}-closure', 'eyewide_'+s[0]: f'eye-{s}-opened-up', 'squint_'+s[0]: f'eye-{s}-slit'})
sm = lambda x, a, b: (lambda t: t*t*(3-2*t))(np.clip((np.asarray(x, float)-a)/(b-a), 0, 1))

def skin_mat(tone=.55, tint=(1.0, .86, .74)):
    m = Mat('skin'); uv = m.n('ShaderNodeTexCoord').outputs['UV']
    def im(p): x = m.n('ShaderNodeTexImage'); x.image = bpy.data.images.load(p, check_existing=True); m.l(uv, x.inputs[0]); return x.outputs[0]
    a = im(f'{MH}/skins/young_african_male/young_darkskinned_male_diffuse.png'); b = im(f'{MH}/skins/young_asian_male/young_lightskinned_male_diffuse3.png'); c = m.mix(tone, b, a); c = m.mix(1, c, (*tint, 1), 'MULTIPLY'); g = m.bw(c); po = m.math('ADD', m.math('MULTIPLY', g, 1.2), m.math('MULTIPLY', m.noise(.0016, 3, .6), .10)); ro = m.math('ADD', .40, m.math('MULTIPLY', m.noise(.02, 4), .22)); return m.done(m.pbr(c, ro, 0, m.bump(po, .004, .35), 0, .22, .45))
def eye_mat():
    m = Mat('eye'); uv = m.n('ShaderNodeTexCoord').outputs['UV']; x = m.n('ShaderNodeTexImage'); x.image = bpy.data.images.load(f'{MH}/eyes/materials/brown_eye.png', check_existing=True); m.l(uv, x.inputs[0]); b = m.n('ShaderNodeBsdfPrincipled'); m.l(m.mix(1, x.outputs[0], (.98, .72, .50, 1), 'MULTIPLY'), b.inputs['Base Color']); b.inputs['Roughness'].default_value = .12; b.inputs['Coat Weight'].default_value = .0; b.inputs['Specular IOR Level'].default_value = .15; b.inputs['Subsurface Weight'].default_value = .08; b.inputs['Subsurface Scale'].default_value = .004
    t = m.n('ShaderNodeBsdfTransparent'); gl = m.n('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .01; f = m.n('ShaderNodeFresnel'); f.inputs[0].default_value = 1.22; q = m.n('ShaderNodeMixShader'); m.l(f.outputs[0], q.inputs[0]); m.l(t.outputs[0], q.inputs[1]); m.l(gl.outputs[0], q.inputs[2]); y = m.n('ShaderNodeMixShader'); m.l(x.outputs[1], y.inputs[0]); m.l(q.outputs[0], y.inputs[1]); m.l(b.outputs[0], y.inputs[2]); return m.done(y.outputs[0])
def hair_mat(c='#0d0907', rough=.32): m = Mat('hair'); h = m.n('ShaderNodeBsdfHairPrincipled', parametrization='COLOR'); h.inputs['Color'].default_value = lin(c); h.inputs['Roughness'].default_value = rough; h.inputs['Random Roughness'].default_value = .2; return m.done(h.outputs[0])
def fabric(c, kind='plain', size=.16, c2='#f2ead8'):
    """Woven cotton in metres; check / stripe follow the body."""
    m = Mat('fabric'); q = m.img('cotton_jersey' if kind != 'denim' else 'denim_fabric_03', size); g = m.math('DIVIDE', m.bw(q), mean('cotton_jersey' if kind != 'denim' else 'denim_fabric_03')); a = m.n('ShaderNodeAttribute', attribute_name='rest'); s = m.n('ShaderNodeSeparateXYZ'); m.l(a.outputs['Vector'], s.inputs[0]); base = lin(c)
    line = lambda ax, p, w: m.math('LESS_THAN', m.math('FRACT', m.math('DIVIDE', m.math('ADD', s.outputs[ax], 10), p)), w)
    if kind == 'check': base = m.mix(m.math('MULTIPLY', m.math('ADD', line(0, .022, .42), line(2, .022, .42)), .5), base, lin(c2)); base = m.mix(m.math('MULTIPLY', m.math('MAXIMUM', line(0, .022, .07), line(2, .022, .07)), .7), base, (.01, .012, .02, 1))
    if kind == 'stripe': base = m.mix(line(2, .05, .5), base, lin(c2))
    v = m.n('ShaderNodeVectorMath', operation='SCALE'); m.put(v.inputs[0], base[:3] if isinstance(base, tuple) else base); m.l(m.math('MULTIPLY', m.math('POWER', g, .8), m.math('ADD', .82, m.math('MULTIPLY', m.noise(.13, 5), .36))), v.inputs['Scale']); return m.done(m.pbr(v.outputs[0], .92, 0, m.bump(m.math('ADD', g, m.math('MULTIPLY', m.noise(.05, 4), .8)), .0018, .7), 0, 0, .25))

ROOT = {}                                                                 # where the last strands of each name grow: triangle, u, v
MOVES = ('blink', 'open', 'smile', 'browup', 'browin', 'browdn', 'squint', 'pucker', 'eyewide', 'frown') if FILM else ()
units = lambda k: [k] if k in EX else [k+'_l', k+'_r']
def strands(name, tri, w, n, seg, fn, mat, root=.00007, tip=.00002, seed=1):
    """n hairs on triangles (k,3,3) chosen by weight w. fn(points, normals, rng) -> (n, seg, 3) positions."""
    r = np.random.default_rng(seed); e1, e2 = tri[:, 1]-tri[:, 0], tri[:, 2]-tri[:, 0]; cr = np.cross(e1, e2); ar = np.linalg.norm(cr, axis=1)+1e-12; p = ar*w; p /= p.sum(); i = r.choice(len(tri), n, p=p); u, v = r.random(n), r.random(n); f = u+v > 1; u[f], v[f] = 1-u[f], 1-v[f]; ROOT[name] = (i, u, v); P0 = tri[i, 0]+e1[i]*u[:, None]+e2[i]*v[:, None]; N0 = cr[i]/ar[i][:, None]; X = fn(P0, N0, r, seg); c = bpy.data.hair_curves.new(name); c.add_curves([seg]*n); c.position_data.foreach_set('vector', X.astype('f4').ravel()); a = c.attributes.get('radius') or c.attributes.new('radius', 'FLOAT', 'POINT'); t = np.linspace(0, 1, seg)**1.6; a.data.foreach_set('value', np.tile(root*(1-t)+tip*t, n).astype('f4')); c.materials.append(mat); return link(bpy.data.objects.new(name, c))
unit = lambda a: a/(np.linalg.norm(a, axis=-1, keepdims=True)+1e-9)
class Human: pass
def human(age=.47, gender=1., muscle=.52, weight=.42, height=.52, race=(.25, .60, .15), tone=.55, face={}, shape={}, shirt=('#7d2620', 'check', .16, '#d6c3a0'), pants=('#4b4035', 'plain'), hair=1., moustache=1., scarf=None, name='Ganya', roll=.62):
    """An adult. face: smile open browup browin browdn eyewide blink frown ... 0..1 (both sides) or with _l _r."""
    HS, TS, LS = boot(); d = TS.get_default_macro_info_dict(); d.update(gender=gender, age=age, muscle=muscle, weight=weight, height=height, proportions=.75); d['race'] = dict(asian=race[0], caucasian=race[1], african=race[2]); o = HS.create_human(macro_detail_dict=d, mask_helpers=False); o.name = name; T = LS.get_mpfb_data('targets')
    for p, w in shape.items():
        f = glob.glob(os.path.join(T, p+'.target.gz')); TS.load_target(o, f[0], weight=w) if f else print('NO TARGET', p)
    for k, w in face.items():
        if k.startswith("look"): continue
        for q in ([k] if k in EX else [k+'_l', k+'_r']): TS.load_target(o, os.path.join(T, 'expression/units/caucasian', EX[q]+'.target.gz'), weight=w, name='x_'+q)
    D = {}
    for k in MOVES:                                                         # every face movement as a shift of all points, to be blended while the film runs
        for q in units(k):
            if 'x_'+q not in o.data.shape_keys.key_blocks: TS.load_target(o, os.path.join(T, 'expression/units/caucasian', EX[q]+'.target.gz'), weight=0, name='x_'+q)
            kb = o.data.shape_keys.key_blocks['x_'+q]; a, b = (np.empty(len(o.data.vertices)*3) for _ in 'ab'); kb.data.foreach_get('co', a); kb.relative_key.data.foreach_get('co', b); D[k] = D.get(k, 0)+(a-b).reshape(-1, 3)
    me = o.data; o.shape_key_add(name='MIX', from_mix=True); nV = len(me.vertices); co = np.empty(nV*3); me.shape_keys.key_blocks['MIX'].data.foreach_get('co', co); o.shape_key_clear(); me.vertices.foreach_set('co', co); me.update(); Pn = co.reshape(-1, 3)
    rig = HS.add_builtin_rig(o, 'mixamo_unity'); rig.name = name+'_rig'; h = Human(); h.rig, h.name, h.parts = rig, name, []; h.D, h.base, h.keyed, h.tufts = D, dict(face), [], []; MX = h.mx = next(b.name.split('LeftArm')[0] for b in rig.data.bones if b.name.endswith('LeftArm')); [setattr(b, 'rotation_mode', 'QUATERNION') for b in rig.pose.bones]; B = {b.name: b for b in rig.data.bones}
    names = {g.index: g.name for g in o.vertex_groups}; grp = [{names[g.group]: g.weight for g in v.groups} for v in me.vertices]; has = lambda n: np.array([n in g for g in grp]); body, tights = has('body'), has('helper-tights'); armw = np.array([sum(w for b, w in g.items() if b in B and any(s in b for s in ('Arm', 'Hand'))) for g in grp]); nor = np.empty(nV*3); me.vertices.foreach_get('normal', nor); nor = nor.reshape(-1, 3); J = lambda b: np.array(B[MX+b].head_local); neck, waist, ank = J('Neck')[2], J('Hips')[2]+.02, J('LeftFoot')[2]; sh, ad = J('LeftArm'), J('LeftForeArm')-J('LeftArm'); La = np.linalg.norm(ad); ad = ad/La; Xa = Pn.copy(); Xa[:, 0] = abs(Xa[:, 0]); along = (Xa-sh) @ ad; sleeve = La*roll*1.55; polys = [tuple(p.vertices) for p in me.polygons]; h.J = J; h.height = Pn[body][:, 2].max()
    def part(nm, sel, mats, off=0, puff=None, uv=False, sub=1, solid=0):
        f = [p for p in polys if all(sel[i] for i in p)]; used = sorted({i for p in f for i in p}); ix = {v: i for i, v in enumerate(used)}; VV = Pn[used]+nor[used]*((off+(puff[used] if puff is not None else 0))[:, None] if puff is not None else off); m = bpy.data.meshes.new(nm); m.from_pydata(VV.tolist(), [], [tuple(ix[i] for i in p) for p in f]); [m.materials.append(x) for x in mats]; m.shade_smooth(); q = link(bpy.data.objects.new(nm, m)); acc = {}
        for i, s in enumerate(used):
            for b, w in grp[s].items():
                if b in B: acc.setdefault(b, []).append((i, w))
        for b, l in acc.items():
            g = q.vertex_groups.new(name=b); [g.add([i], w, 'REPLACE') for i, w in l]
        if uv:
            src = me.uv_layers.active.data; look = {tuple(p.vertices): p.loop_start for p in me.polygons}; ul = m.uv_layers.new(); k = 0
            for p in f:
                for j in range(len(p)): ul.data[k].uv = src[look[p]+j].uv; k += 1
        a = m.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', VV.astype('f4').ravel()); q.parent = rig; x = q.modifiers.new('arm', 'ARMATURE'); x.object = rig; x.use_deform_preserve_volume = False
        if D and nm in ('Skin', 'Teeth', 'Tongue', 'Lashes'):
            q.shape_key_add(name='Basis'); h.keyed.append(q)
            for k, d in D.items():
                if abs(d[used]).max() > 1e-5: s_ = q.shape_key_add(name=k); s_.slider_min, s_.slider_max = -3, 3; s_.data.foreach_set('co', (VV+d[used]).ravel())
        if solid: y = q.modifiers.new('sol', 'SOLIDIFY'); y.thickness = solid; y.offset = -1
        if sub: z = q.modifiers.new('sub', 'SUBSURF'); z.levels = 1; z.render_levels = sub
        h.parts.append(q); return q
    # skin only where it is seen: head, neck, fore arms, hands, feet
    z = Pn[:, 2]; open_ = (z > neck-.075) & (armw < .5) | (armw > .5) & (along > sleeve-.05) | (z < ank+.10); h.skin = part('Skin', body & open_, [skin_mat(tone)], uv=True, sub=2)
    fold = np.array([noise.noise(V(p)*7)*.6+noise.noise(V(p)*17)*.4 for p in Pn])
    def garment(nm, sel, mats, cuts, ext, off):
        """Cloth cut with clean edges out of the tights helper; ext(bm, loops) adds collar, hems."""
        q = part(nm, sel, mats, off, np.zeros(nV), sub=0); q.modifiers.clear(); bm = bmesh.new(); bm.from_mesh(q.data); dl = bm.verts.layers.deform.verify(); gi = {g.index: g.name for g in q.vertex_groups}; arm = lambda v: sum(w for i, w in v[dl].items() if any(k in gi[i] for k in ('Arm', 'Hand'))) > .5
        for p, n, side in cuts:
            f = [x for x in bm.faces if side == 0 or all(arm(v) and v.co.x*side > 0 for v in x.verts)]; g = list({v for x in f for v in x.verts})+list({e for x in f for e in x.edges})+f; r = bmesh.ops.bisect_plane(bm, geom=g, plane_co=p, plane_no=n, clear_outer=False); n_ = V(n); dead = [x for x in bm.faces if (side == 0 or x.calc_center_median().x*side > 0 and all(arm(v) for v in x.verts)) and (x.calc_center_median()-V(p)).dot(n_) > 0]; bmesh.ops.delete(bm, geom=dead, context='FACES')
        def push(pick, steps):
            ed = [e for e in bm.edges if e.is_boundary and all(pick(v.co) for v in e.verts)]
            for fn in steps:
                r = bmesh.ops.extrude_edge_only(bm, edges=ed)['geom']; vs = [x for x in r if isinstance(x, bmesh.types.BMVert)]; ed = [x for x in r if isinstance(x, bmesh.types.BMEdge) and x.is_boundary and all(v in vs for v in x.verts)]; [setattr(v, 'co', V(fn(v.co))) for v in vs]
        ext(push); print(nm, 'z', round(min(v.co.z for v in bm.verts), 3), round(max(v.co.z for v in bm.verts), 3)); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(q.data); bm.free(); x = q.modifiers.new('sub', 'SUBSURF'); x.levels = 1; dg = bpy.context.evaluated_depsgraph_get(); q.data = bpy.data.meshes.new_from_object(q.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); q.modifiers.clear(); q.data.shade_smooth(); co_ = np.empty(len(q.data.vertices)*3, 'f4'); q.data.vertices.foreach_get('co', co_); q.data.attributes['rest'].data.foreach_set('vector', co_); x = q.modifiers.new('arm', 'ARMATURE'); x.object = rig; return q
    nc = np.array([0, J('Neck')[1], neck]); hem = waist-.07; ring_ = lambda v: V((v.x, v.y-nc[1], 0)).normalized()
    def shirt_ext(push):
        tip = lambda c: max(0, 1-abs(abs(c.x)-.018)/.030)*(c.y < nc[1]-.02); sg = lambda c: math.copysign(1, c.x); bk = lambda c: float(sm((c.y-nc[1]), -.055, .0)); rad = lambda c: math.hypot(c.x, c.y-nc[1])
        push(lambda c: c.z > neck-.12 and abs(c.x) < .13 and (abs(c.x) > .004 or c.y > nc[1]), [lambda c: c-ring_(c)*(.003+bk(c)*max(0, .55*(rad(c)-.070)))+V((0, 0, .015)), lambda c: c-ring_(c)*bk(c)*max(0, .85*(rad(c)-.068))+V((0, 0, .008)), lambda c: c+ring_(c)*(.006-.002*bk(c))+V((0, 0, .001)), lambda c: c+ring_(c)*(.007-.002*bk(c))+V((sg(c)*.006*tip(c), 0, -.015-.004*tip(c))), lambda c: c+ring_(c)*(.007-.002*bk(c))+V((sg(c)*.008*tip(c), 0, -.016-.014*tip(c)))])
        push(lambda c: c.z < hem+.02, [lambda c: V((c.x*1.03, c.y*1.03, c.z-.03)), lambda c: V((c.x*1.02, c.y*1.02, c.z-.03)), lambda c: V((c.x*1.01, c.y*1.01, c.z-.02))])
    mir = lambda v, s_: (v[0]*s_, v[1], v[2]); cut_ = sh+ad*sleeve; ts = tights & (z > hem-.24) & (z < neck+.08) & ((armw < .5) | (along < sleeve+.09))
    h.shirt = garment('Shirt', ts, [fabric(*shirt)], [(nc+np.array([0, 0, .000]), (0, -.62, 1), 0), ((0, 0, hem), (0, 0, -1), 0), (mir(cut_, 1), mir(ad, 1), 1), (mir(cut_, -1), mir(ad, -1), -1)], shirt_ext, .018)
    tp = tights & (z < waist+.09) & (armw < .5) & (z > ank-.06); h.pants = garment('Pants', tp, [fabric(*pants)], [((0, 0, waist+.03), (0, 0, 1), 0), ((0, 0, ank+.05), (0, 0, -1), 0)], lambda push: push(lambda c: c.z < ank+.07, [lambda c: c+V((0, 0, .004)), lambda c: c+V((0, 0, .02))]), .021)
    for q, f in ((h.shirt, lambda c: 1. if c.z > neck-.045 or c.z > neck-.12 and math.hypot(c.x, c.y-nc[1]) < .118 and c.y > -.2 else 0), (h.pants, lambda c: 1. if c.z > waist-.02 else 0)):
        g = q.vertex_groups.new(name='PIN'); [g.add([v.index], f(v.co), 'REPLACE') for v in q.data.vertices if f(v.co) > 0]
    h.col = part('Collide', body & (z > ank), [], .001, np.zeros(nV), sub=0); h.parts.remove(h.col); h.col.hide_render = True
    # eyes from MakeHuman, teeth and tongue from the body file
    e = HS.add_mhclo_asset(f'{MH}/eyes/high-poly/high-poly.mhclo', o, asset_type='Eyes', subdiv_levels=1, material_type='NONE'); h.eyes = e; e.data.materials.clear(); e.data.materials.append(eye_mat()); h.parts.append(e)
    if D:
        ec = np.empty(len(e.data.vertices)*3); e.data.vertices.foreach_get('co', ec); ec = ec.reshape(-1, 3); e.shape_key_add(name='Basis') if not e.data.shape_keys else None; h.keyed.append(e)
        for k, ax in (('lookx', 'Z'), ('looky', 'X')):                      # eyes turn round their own middle, 15 degrees at 1
            R3 = np.array(Matrix.Rotation(math.radians(15), 3, ax)); Y = ec.copy()
            for s in (1, -1): w = ec[:, 0]*s > 0; c_ = (ec[w].max(0)+ec[w].min(0))/2; Y[w] = (ec[w]-c_) @ R3.T+c_
            s_ = e.shape_key_add(name=k); s_.slider_min, s_.slider_max = -3, 3; s_.data.foreach_set('co', Y.ravel())
    tm = Mat('teeth'); tm = tm.done(tm.pbr((.78, .72, .62, 1), .25, 0, None, .3, .1)); gm = Mat('tongue'); gm = gm.done(gm.pbr((.36, .07, .06, 1), .4, 0, None, 0, .2)); part('Teeth', has('helper-upper-teeth') | has('helper-lower-teeth'), [tm]); part('Tongue', has('helper-tongue'), [gm])
    # hair of all kinds: real strands, fixed to the head bone
    hd = B[MX+'Head']; sc = has('scalp') & body; tri = np.array([(p[0], p[a], p[a+1]) for p in polys if all(body[i] for i in p) for a in range(1, len(p)-1)]); hz = J('Head')[2]; tri = tri[(z[tri] > hz-.06).all(1)]; TT = Pn[tri]; cen = TT.mean(1); el = Pn[has('helper-l-eye')].mean(0); C0 = np.array([0, Pn[sc][:, 1].mean(), el[2]+.035]); hm = hair_mat(); h.eye = el; ws = sc[tri].mean(1)
    def head(P, N, r, k):
        u = unit(P-C0); top = sm(u[:, 2], .25, .72)[:, None]; cl = np.array([noise.noise(V(p)*55) for p in P])[:, None]; comb = unit(top*np.array([.62, -.62, .30])+(1-top)*np.array([.0, .35, -1.])+cl*np.array([.5, .2, .4])+r.normal(0, .10, P.shape)); L = (.010+.030*top[:, 0]+.006*r.random(len(P)))*hair*(.8+.4*r.random(len(P))); X = np.empty((len(P), k, 3)); X[:, 0] = P-N*.001; rad = np.linalg.norm(P-C0, axis=1)
        for j in range(1, k):
            t = j/(k-1); dr = unit(N*(1-t)*1.1+comb*(.35+1.1*t)); q = X[:, j-1]+dr*(L/(k-1))[:, None]; v = q-C0; n_ = np.linalg.norm(v, axis=1); low = rad+.0015+L*.22*t; f = np.maximum(1, low/n_); X[:, j] = C0+v*f[:, None]
        return X
    H_ = []
    if hair: H_.append(strands('Hair', TT, ws**1.5+1e-9*(ws > 0), 42000, 7, head, hm, .000055, .000018, 3))
    side = np.sign(cen[:, 0]); bx = abs(cen[:, 0])-el[0]*1.02; bz0 = Pn[body & (abs(abs(Pn[:, 0])-el[0]) < .02) & (abs(Pn[:, 2]-el[2]-.024) < .008)]; lift = .0225+.006*(face.get('browup', 0)+face.get('browin', 0)*.5)-.003*face.get('browdn', 0); arc = el[2]+lift-.10*np.maximum(0, abs(bx+.004)-.006)-1.5*bx*bx; wb = np.exp(-((cen[:, 2]-arc)/.0029)**2)*(abs(bx) < .026)*(cen[:, 1] < el[1]+.01)
    def brow(P, N, r, k): s = np.sign(P[:, 0])[:, None]; dr = unit(np.c_[s[:, 0]*1., np.full(len(P), .15), .35-14*(abs(P[:, 0])-el[0]+.012)]+N*.35+r.normal(0, .12, P.shape)); t = np.linspace(0, 1, k)[None, :, None]; return (P-N*.0005)[:, None]+dr[:, None]*t*(.0065+.003*r.random((len(P), 1, 1)))
    H_.append(strands('Brows', TT, wb+1e-12, 1150, 4, brow, hm, .00006, .00002, 4))
    lips = has('Lips') if has('Lips').any() else has('lips'); lz = Pn[lips][:, 2].max() if lips.any() else el[2]-.062; ax = abs(cen[:, 0]); mline = lz+.0075-.16*ax-2.2*ax*ax+.006*face.get('smile', 0)*ax/.03; wm = np.exp(-((cen[:, 2]-mline)/.0040)**2)*(ax < .034)*(cen[:, 1] < el[1]-.0)
    def mou(P, N, r, k): s = np.sign(P[:, 0])[:, None]; a = np.clip(abs(P[:, 0])/.03, 0, 1); dr = unit(np.c_[s[:, 0]*(.35+.9*a), np.full(len(P), -.10), -1+.55*a]+N*.45+r.normal(0, .10, P.shape)); t = np.linspace(0, 1, k)[None, :, None]; return (P-N*.0005)[:, None]+dr[:, None]*t*(.0060+.004*a[:, None, None]+.003*r.random((len(P), 1, 1)))+np.array([0, 0, .0022])*(t**2)*a[:, None, None]
    if moustache: H_.append(strands('Moustache', TT, wm+1e-12, int(2600*moustache), 5, mou, hm, .00006, .00002, 5))
    for q, nm in zip(H_[-(1+bool(moustache)):], ('Brows', 'Moustache')):
        if D: i, u, v = ROOT[nm]; c = np.empty(len(q.data.points)*3, 'f4'); q.data.position_data.foreach_get('vector', c); f_ = lambda d: d[tri[i, 0]]*(1-u-v)[:, None]+d[tri[i, 1]]*u[:, None]+d[tri[i, 2]]*v[:, None]; h.tufts.append((q, c.reshape(len(i), -1, 3), {k: f_(d) for k, d in D.items()}))
    wl = np.zeros(len(TT)); lid = has('helper-l-eyelashes-1') | has('helper-r-eyelashes-1') | has('helper-l-eyelashes-2') | has('helper-r-eyelashes-2'); lt = [p for p in polys if all(lid[i] for i in p)]
    if lt: ltm = part('Lashes', lid, [solidhair()], sub=0)
    for q in H_: q.parent = rig; q.parent_type = 'BONE'; q.parent_bone = MX+'Head'; bpy.context.view_layer.update(); q.matrix_world = Matrix(); h.parts.append(q)
    o.hide_render = True; o.hide_viewport = True; h.body = o; h.scale = 1.; return h
def solidhair():
    """Eye lashes: thin dark lines on the lash strips."""
    m = Mat('lash'); a = m.n('ShaderNodeAttribute', attribute_name='rest'); s = m.n('ShaderNodeSeparateXYZ'); m.l(a.outputs['Vector'], s.inputs[0]); l = m.math('LESS_THAN', m.math('FRACT', m.math('MULTIPLY', m.math('ADD', s.outputs[0], 1), 900)), .30); d = m.n('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (.006, .005, .004, 1); t = m.n('ShaderNodeBsdfTransparent'); x = m.n('ShaderNodeMixShader'); m.l(l, x.inputs[0]); m.l(t.outputs[0], x.inputs[1]); m.l(d.outputs[0], x.inputs[2]); return m.done(x.outputs[0])
# ------------------------------------------------------------------ pose
def bone(h, n): return h.rig.pose.bones[h.mx+n]
def upd(): bpy.context.view_layer.update()
def put(h, n, m3, keep): m = m3.to_4x4(); m.translation = keep; bone(h, n).matrix = m; upd()
def aim(h, n, d, roll=None):
    """Point a bone along d (body space: x = his left, -y = forward, z = up). roll: where its own x side looks."""
    b = bone(h, n); upd(); m = b.matrix.to_3x3(); q = m.col[1].normalized().rotation_difference(V(d).normalized()); m = q.to_matrix() @ m
    if roll is not None: ax = V(d).normalized(); r = V(roll)-ax*V(roll).dot(ax); c = m.col[0]-ax*m.col[0].dot(ax); a = c.angle(r); m = Quaternion(ax, a if c.cross(r).dot(ax) > 0 else -a).to_matrix() @ m
    put(h, n, m, b.matrix.translation.copy())
def turn(h, n, pitch=0, yaw=0, roll=0): b = bone(h, n); upd(); put(h, n, Matrix.Rotation(math.radians(yaw), 3, 'Z') @ Matrix.Rotation(math.radians(pitch), 3, 'X') @ Matrix.Rotation(math.radians(roll), 3, 'Y') @ b.matrix.to_3x3(), b.matrix.translation.copy())
def reach(h, side, target, pole=(0, .3, -1)):
    """Hand to a point (body space), elbow towards pole."""
    upd(); a = bone(h, side+'Arm').matrix.translation.copy(); t = V(target); L1 = (bone(h, side+'ForeArm').matrix.translation-a).length; L2 = (bone(h, side+'Hand').matrix.translation-bone(h, side+'ForeArm').matrix.translation).length; d = min((t-a).length, (L1+L2)*.998); n = (t-a).normalized(); x = (L1*L1-L2*L2+d*d)/(2*d); p = V(pole)-n*V(pole).dot(n); e = a+n*x+p.normalized()*math.sqrt(max(0, L1*L1-x*x)); aim(h, side+'Arm', e-a); aim(h, side+'ForeArm', a+n*d-e)
def leg(h, side, target, pole=(0, -1, 0)):
    upd(); a = bone(h, side+'UpLeg').matrix.translation.copy(); t = V(target); L1 = (bone(h, side+'Leg').matrix.translation-a).length; L2 = (bone(h, side+'Foot').matrix.translation-bone(h, side+'Leg').matrix.translation).length; d = min((t-a).length, (L1+L2)*.998); n = (t-a).normalized(); x = (L1*L1-L2*L2+d*d)/(2*d); p = V(pole)-n*V(pole).dot(n); e = a+n*x+p.normalized()*math.sqrt(max(0, L1*L1-x*x)); aim(h, side+'UpLeg', e-a); aim(h, side+'Leg', a+n*d-e)
def fingers(h, side, curl=25, **one):
    for f in ('Index', 'Middle', 'Ring', 'Pinky', 'Thumb'):
        for i in (1, 2, 3):
            n = h.mx+f'{side}Hand{f}{i}'
            if n in h.rig.pose.bones: h.rig.pose.bones[n].rotation_quaternion = Quaternion((1, 0, 0), math.radians(one.get(f, curl)*(.5 if f == 'Thumb' else 1)))

def settle(h, frames=34, pants=True, gravity=1.):
    """Cloth physics: body moves from its rest pose into the pose set now, shirt and trousers fall into real folds. Call it before moving the figure. Then sews on the buttons."""
    sc = bpy.context.scene; upd(); P = {b.name: b.matrix_basis.copy() for b in h.rig.pose.bones}; sc.frame_start, sc.frame_end = 1, frames; sc.gravity = (0, 0, -9.8*gravity)
    for fr, k in ((1, 0), (int(frames*.6), 1)):
        for b in h.rig.pose.bones: b.matrix_basis = P[b.name] if k else Matrix(); b.keyframe_insert('rotation_quaternion', frame=fr); b.keyframe_insert('location', frame=fr)
    c = h.col.modifiers.new('col', 'COLLISION'); h.col.collision.thickness_outer = .004; h.col.collision.cloth_friction = 12; G_ = [h.shirt]+([h.pants] if pants else [])
    for q in G_:
        m = q.modifiers.new('cloth', 'CLOTH'); t = m.settings; t.quality = 6; t.mass = .22; t.tension_stiffness = t.compression_stiffness = 14; t.shear_stiffness = 6; t.bending_stiffness = .06; t.vertex_group_mass = 'PIN'; t.air_damping = 1.5; m.collision_settings.distance_min = .004; m.collision_settings.collision_quality = 3; m.point_cache.frame_end = frames
    hid = [o for o in bpy.data.objects if o not in G_+[h.col, h.rig] and not o.hide_viewport]; [setattr(o, 'hide_viewport', True) for o in hid]      # only the cloth and the body are worked out while it falls
    for f in range(1, frames+1): sc.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); new = [(q, bpy.data.meshes.new_from_object(q.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)) for q in G_]; h.rig.animation_data_clear(); [setattr(o, 'hide_viewport', False) for o in hid]
    for b in h.rig.pose.bones: b.matrix_basis = P[b.name]
    for q, me in new: print(q.name, 'after', round(min(v.co.z for v in me.vertices), 3)); q.modifiers.clear(); q.data = me
    pm = h.pants.data; nr = np.empty(len(pm.vertices)*3, 'f4'); pm.vertices.foreach_get('normal', nr); pc = np.empty(len(nr), 'f4'); pm.vertices.foreach_get('co', pc); rr = np.empty(len(nr), 'f4'); pm.attributes['rest'].data.foreach_get('vector', rr); w = sm(rr.reshape(-1, 3)[:, 2], h.J('Hips')[2]-.20, h.J('Hips')[2]-.10); pm.vertices.foreach_set('co', (pc.reshape(-1, 3)-nr.reshape(-1, 3)*w[:, None]*.020).ravel())      # trousers stay under the shirt
    for q in (h.shirt, h.pants): s = q.modifiers.new('sol', 'SOLIDIFY'); s.thickness = .0022; s.offset = 0; s = q.modifiers.new('sub', 'SUBSURF'); s.levels = s.render_levels = 1
    bpy.data.objects.remove(h.col); upd(); me = h.shirt.data; n = len(me.vertices); R = np.empty(n*3, 'f4'); me.attributes['rest'].data.foreach_get('vector', R); R = R.reshape(-1, 3); C = np.array([v.co for v in me.vertices]); N = np.array([v.normal for v in me.vertices]); top = h.J('Neck')[2]-.055; bt = Mat('button'); bt = bt.done(bt.pbr((.75, .70, .60, 1), .3, 0, None, 0, .5))
    for k in range(6):
        d = np.linalg.norm(R-np.array([0, 0, top-.085*k]), axis=1)+(R[:, 1] > h.J('Neck')[1]-.02)*9; i = int(np.argmin(np.hypot(R[:, 0], R[:, 2]-(top-.085*k))+(R[:, 1] > h.J('Neck')[1]-.02)*9)); bpy.ops.mesh.primitive_cylinder_add(radius=.0058, depth=.0032, vertices=20); o = bpy.context.object; o.data.materials.append(bt); o.parent = h.rig; o.location = C[i]+N[i]*.003; o.rotation_euler = V(N[i]).to_track_quat('Z', 'Y').to_euler(); h.parts.append(o)
    return h

# ------------------------------------------------------------------ movement
def K(t, *k):
    """Soft way through keys (time, value) ...; values are numbers or tuples."""
    if t <= k[0][0]: return k[0][1]
    for (a, x), (b, y) in zip(k, k[1:]):
        if t < b: u = (t-a)/(b-a); u = u*u*(3-2*u); return tuple(p+(q-p)*u for p, q in zip(x, y)) if isinstance(x, (tuple, list)) else x+(y-x)*u
    return k[-1][1]
def wob(t, seed=0, amp=1., f=.5):
    """Small living wander, never the same twice."""
    return amp*(noise.noise(V((t*f*2, seed*7.31, 1.7)))+.5*noise.noise(V((t*f*4.3, seed*3.77, 8.2))))
def blinks(t, times): return max([max(0., 1-abs(t-b)/.10) for b in times]+[0.])
def setface(h, w):
    """w: face values as in human(face=...), plus lookx (> 0: to his left) and looky (> 0: down)."""
    d = {k: w.get(k, 0)-h.base.get(k, 0) for k in h.D}; d.update({k: w.get(k, 0) for k in ('lookx', 'looky')})
    for q in h.keyed:
        for kb in q.data.shape_keys.key_blocks[1:]: kb.value = d.get(kb.name, 0)
    for q, X, D in h.tufts: q.data.position_data.foreach_set('vector', (X+sum(d[k]*D[k] for k in D)[:, None]).astype('f4').ravel()); q.data.update_tag()
def act(h, pose, dur, face=None, pants=True, pre=26, tag='x', fps=24, key=None):
    """Move him for dur seconds: pose(h, t) sets the bones, face(t) gives the face. The clothes are worked out once by cloth physics and kept in out/cache."""
    import hashlib; sc = bpy.context.scene; nf = int(math.ceil(dur*fps))+2; PB = list(h.rig.pose.bones); G_ = [h.shirt]+([h.pants] if pants else []); others = [o for o in bpy.data.objects if o not in G_+[h.col, h.rig] and not o.hide_viewport]; [setattr(o, 'hide_viewport', True) for o in others]; vis = [q for q in (h.shirt, h.pants, h.col)]; [setattr(o, 'hide_viewport', True) for o in vis]
    Q = np.empty((nf, len(PB), 4)); L = np.empty((nf, len(PB), 3))
    import inspect, time; T0 = time.time(); src = ''.join(inspect.getsource(p) for p in (key or [pose])); pk = os.path.join(HERE, 'out/cache', f'pose_{tag}_{hashlib.md5((src+str(nf)).encode()).hexdigest()[:10]}.npz'); os.makedirs(os.path.dirname(pk), exist_ok=True); old = np.load(pk) if os.path.exists(pk) else None
    if old: Q, L = old['q'], old['l']
    for f in range(0 if old else nf):
        for b in PB: b.matrix_basis = Matrix()
        pose(h, f/fps); upd()
        for i, b in enumerate(PB): Q[f, i] = b.rotation_quaternion; L[f, i] = b.location
        if f: s = np.sign((Q[f]*Q[f-1]).sum(1)); s[s == 0] = 1; Q[f] *= s[:, None]
    if not old: np.savez(pk, q=Q, l=L); print('POSES', nf, round(time.time()-T0, 1), 's')
    for o in vis: o.hide_viewport = o == h.pants and not pants
    def setp(q, l):
        for i, b in enumerate(PB): b.rotation_quaternion = q[i]; b.location = l[i]
    key = hashlib.md5(np.round(np.c_[Q.reshape(nf, -1), L.reshape(nf, -1)], 3).tobytes()+f'{pre}{len(h.shirt.data.vertices)}'.encode()).hexdigest()[:10]; os.makedirs(os.path.join(HERE, 'out/cache'), exist_ok=True); fn = os.path.join(HERE, 'out/cache', f'cloth2_{tag}_{key}.npz')
    def rest(q): a = np.empty(len(q.data.vertices)*3, 'f4'); q.data.vertices.foreach_get('co', a); return a.reshape(-1, 3)
    RS = {n: rest(q) for n, q in (('shirt', h.shirt), ('pants', h.pants))}
    if not os.path.exists(fn):
        import time; T0 = time.time(); h.col.modifiers.new('col', 'COLLISION'); h.col.collision.thickness_outer = .004; h.col.collision.cloth_friction = 12; sc.frame_start, sc.frame_end = 1, pre+nf; sc.gravity = (0, 0, -9.8); I = np.zeros((len(PB), 4)); I[:, 0] = 1
        for q in G_:
            m = q.modifiers.new('cloth', 'CLOTH'); t = m.settings; t.quality = 6; t.mass = .22; t.tension_stiffness = t.compression_stiffness = 14; t.shear_stiffness = 6; t.bending_stiffness = .06; t.vertex_group_mass = 'PIN'; t.air_damping = 1.5; m.collision_settings.distance_min = .004; m.collision_settings.collision_quality = 3; m.point_cache.frame_end = pre+nf
        rec = {q.name: [] for q in G_}
        for f in range(1, pre+nf+1):
            if f <= pre: u = min(1, (f-1)/(pre*.65)); u = u*u*(3-2*u); q0 = I*(1-u)+Q[0]*np.where((I*Q[0]).sum(1) < 0, -1, 1)[:, None]*u; setp(q0/np.linalg.norm(q0, axis=1)[:, None], L[0]*u)
            else: setp(Q[f-pre-1], L[f-pre-1])
            sc.frame_set(f); dg = bpy.context.evaluated_depsgraph_get()
            if f > pre:
                for q in G_: m = q.evaluated_get(dg).to_mesh(); c, n = np.empty(len(m.vertices)*3, 'f4'), np.empty(len(m.vertices)*3, 'f4'); m.vertices.foreach_get('co', c); m.vertices.foreach_get('normal', n); rec[q.name].append((c, n)); q.evaluated_get(dg).to_mesh_clear()
        np.savez(fn, shirtr=RS['shirt'], pantsr=RS['pants'], **{('shirt' if q == h.shirt else 'pants')+k: np.array([r[i] for r in rec[q.name]], 'f4') for q in G_ for i, k in enumerate('cn')}); print('CLOTH', nf, 'frames', round(time.time()-T0, 1), 's')
    Z = dict(np.load(fn))
    for n in ('shirt', 'pants'):                                            # the points of a garment come in another order in every run: match them by their place on the cut cloth
        if n+'c' not in Z: continue
        from mathutils.kdtree import KDTree
        kd = KDTree(len(Z[n+'r'])); [kd.insert(p, i) for i, p in enumerate(Z[n+'r'])]; kd.balance(); ix = [kd.find(p) for p in RS[n]]; far = max(x[2] for x in ix); ix = [x[1] for x in ix]
        if far > 5e-4 or len(set(ix)) != len(ix): print('CLOTH does not fit', n, far, len(ix)-len(set(ix)))
        for k in 'cn': Z[n+k] = Z[n+k].reshape(nf, -1, 3)[:, ix]
    SC, SN = Z['shirtc'].reshape(nf, -1, 3), Z['shirtn'].reshape(nf, -1, 3); PC = None
    if pants: rr = np.empty(len(h.pants.data.vertices)*3, 'f4'); h.pants.data.attributes['rest'].data.foreach_get('vector', rr); w = sm(rr.reshape(-1, 3)[:, 2], h.J('Hips')[2]-.20, h.J('Hips')[2]-.10); PC = Z['pantsc'].reshape(nf, -1, 3)-Z['pantsn'].reshape(nf, -1, 3)*w[None, :, None]*.020
    [setattr(o, 'hide_viewport', False) for o in others]; bpy.data.objects.remove(h.col)
    for q in (h.shirt, h.pants): q.modifiers.clear(); s = q.modifiers.new('sol', 'SOLIDIFY'); s.thickness = .0022; s.offset = 0; s = q.modifiers.new('sub', 'SUBSURF'); s.levels = s.render_levels = 1
    R = np.empty(len(h.shirt.data.vertices)*3, 'f4'); h.shirt.data.attributes['rest'].data.foreach_get('vector', R); R = R.reshape(-1, 3); top = h.J('Neck')[2]-.055; bt = Mat('button'); bt = bt.done(bt.pbr((.75, .70, .60, 1), .3, 0, None, 0, .5)); BT = []
    for k in range(6): i = int(np.argmin(np.hypot(R[:, 0], R[:, 2]-(top-.085*k))+(R[:, 1] > h.J('Neck')[1]-.02)*9)); bpy.ops.mesh.primitive_cylinder_add(radius=.0058, depth=.0032, vertices=20); o = bpy.context.object; o.data.materials.append(bt); o.parent = h.rig; o.rotation_mode = 'QUATERNION'; h.parts.append(o); BT.append((o, i))
    def play(t):
        x = min(max(t*fps, 0), nf-1.001); i = int(x); u = x-i; q = Q[i]*(1-u)+Q[i+1]*u; setp(q/np.linalg.norm(q, axis=1)[:, None], L[i]*(1-u)+L[i+1]*u); c = SC[i]*(1-u)+SC[i+1]*u; h.shirt.data.vertices.foreach_set('co', c.ravel()); h.shirt.data.update()
        if pants: h.pants.data.vertices.foreach_set('co', (PC[i]*(1-u)+PC[i+1]*u).ravel()); h.pants.data.update()
        for o, k in BT: n = V(SN[i][k]); o.location = V(c[k])+n*.003; o.rotation_quaternion = n.to_track_quat('Z', 'Y')
        if face: setface(h, face(t))
    h.play = play; on(play); play(0); upd(); return h
