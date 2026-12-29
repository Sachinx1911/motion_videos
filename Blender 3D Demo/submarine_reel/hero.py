"""Our own hero: MPFB base human (CC0) + clothes, hair and moustache by code. Faces -Y. All parts follow one rig."""
import bpy, math, random, os, glob
import numpy as np, addon_utils
from mathutils import Vector, Matrix, Quaternion, Euler, noise, kdtree
import kit as K
MX = 'mixamorig:'   # rig 'mixamo_unity': the plain 'mixamo' file has broken palm weights
FACE = {'smile': ('mouth-corner-puller', 1), 'open': ('mouth-open', 1), 'frown': ('mouth-depression', 1), 'pucker': ('mouth-pursing', 1), 'up': ('mouth-elevation', 1), 'wide': ('mouth-retraction', 1), 'part': ('mouth-parling', 1)}
for _s in ('left', 'right'):
    q = _s[0]; FACE.update({'browup_'+q: (f'eyebrows-{_s}-up', 1), 'browin_'+q: (f'eyebrows-{_s}-inner-up', 1), 'browdn_'+q: (f'eyebrows-{_s}-down', 1), 'blink_'+q: (f'eye-{_s}-closure', 1), 'eyewide_'+q: (f'eye-{_s}-opened-up', 1), 'squint_'+q: (f'eye-{_s}-slit', 1)})
LOOKS = {'A': dict(shirt='stripe', pants=(.42, .30, .15), scarf=(.72, .02, .02), cap=None), 'B': dict(shirt='white', pants=(.07, .10, .20), scarf=(.95, .32, .02), cap='topi')}
class Hero: pass
def make(look='A', name='Hero'):
    """Returns H with rig, skin, face(name=value), aim, reach, look, fingers."""
    addon_utils.enable('bl_ext.blender_org.mpfb')
    from bl_ext.blender_org.mpfb.services.humanservice import HumanService as HS
    from bl_ext.blender_org.mpfb.services.targetservice import TargetService as TS
    from bl_ext.blender_org.mpfb.services.locationservice import LocationService as LS
    lk = LOOKS[look]; d = TS.get_default_macro_info_dict(); d.update(gender=1., age=.52, muscle=.55, weight=.56, height=.52, proportions=.75); d['race'] = dict(asian=.25, caucasian=.55, african=.20); o = HS.create_human(macro_detail_dict=d, mask_helpers=False); root = LS.get_mpfb_data('targets')
    def tgt(pat, w):
        f = glob.glob(os.path.join(root, pat+'.target.gz'))
        if not f: print('NO TARGET', pat); return
        TS.load_target(o, f[0], weight=w)
    for p, w in (('eyes/r-eye-scale-incr', 1.0), ('eyes/l-eye-scale-incr', 1.0), ('nose/nose-volume-incr', .35), ('head/head-oval', .35), ('chin/chin-width-incr', .3), ('mouth/mouth-scale-horiz-incr', .25)): tgt(p, w)
    me = o.data; o.shape_key_add(name='MIX', from_mix=True); co = np.empty(len(me.vertices)*3); me.shape_keys.key_blocks['MIX'].data.foreach_get('co', co); o.shape_key_clear(); me.vertices.foreach_set('co', co); me.update(); co = co.reshape(-1, 3)
    keys = {}
    for k, (f, w) in FACE.items(): kb = TS.load_target(o, os.path.join(root, 'expression/units/caucasian', f+'.target.gz'), weight=0, name=k); keys[k] = None
    kbs = me.shape_keys.key_blocks; base = np.empty(len(me.vertices)*3); kbs[0].data.foreach_get('co', base); base = base.reshape(-1, 3)
    for k in keys: a = np.empty(len(me.vertices)*3); kbs[k].data.foreach_get('co', a); keys[k] = a.reshape(-1, 3)-base
    rig = HS.add_builtin_rig(o, 'mixamo_unity'); rig.name = name; bones = [b.name for b in rig.data.bones]
    gi = {g.name: g.index for g in o.vertex_groups}; nm = {i: n for n, i in gi.items()}; grp = [{nm[g.group]: g.weight for g in v.groups} for v in me.vertices]; bw = [{n: w for n, w in g.items() if n in bones} for g in grp]; has = lambda n: np.array([n in g for g in grp]); P = base; polys = [tuple(p.vertices) for p in me.polygons]
    nor = np.empty(len(me.vertices)*3); me.vertices.foreach_get('normal', nor); nor = nor.reshape(-1, 3); parts = []
    def build(nm_, V, src, F, mats, midx=None, sub=1, solid=0, disp=None):
        """New mesh whose vertices copy bone weights and face movement from base vertices src."""
        m = bpy.data.meshes.new(nm_); m.from_pydata([tuple(v) for v in V], [], F); [m.materials.append(x) for x in mats]
        if midx is not None: m.polygons.foreach_set('material_index', midx)
        m.shade_smooth(); m.update(); q = K.link(bpy.data.objects.new(nm_, m)); acc = {}
        for i, s in enumerate(src):
            for b, w in bw[s].items(): acc.setdefault(b, []).append((i, w))
        for b, l in acc.items():
            g = q.vertex_groups.new(name=b)
            for i, w in l: g.add([i], w, 'REPLACE')
        s = np.array(src); dl = {k: v[s] for k, v in keys.items() if np.abs(v[s]).max() > 1e-5}
        if dl:
            q.shape_key_add(name='Basis'); V = np.array([tuple(v) for v in V])
            for k, v in dl.items(): kb = q.shape_key_add(name=k); kb.data.foreach_set('co', (V+v).ravel())
        q.parent = rig; a = q.modifiers.new('arm', 'ARMATURE'); a.object = rig
        if solid: x = q.modifiers.new('sol', 'SOLIDIFY'); x.thickness = solid; x.offset = 1
        if sub: x = q.modifiers.new('sub', 'SUBSURF'); x.levels = 1; x.render_levels = sub
        parts.append(q); return q
    def pick(sel, V=None):
        """faces whose vertices are all selected -> compact arrays"""
        f = [p for p in polys if all(sel[i] for i in p)]; used = sorted({i for p in f for i in p}); ix = {v: i for i, v in enumerate(used)}; return used, [tuple(ix[i] for i in p) for p in f], f
    J = {b: rig.data.bones[MX+b].head_local.copy() for b in ('LeftArm', 'LeftForeArm', 'LeftHand', 'LeftFoot', 'LeftLeg', 'Neck', 'Head', 'Hips')}; arm_d = (J['LeftForeArm']-J['LeftArm']); L = arm_d.length; ad = np.array(arm_d.normalized()); sh = np.array(J['LeftArm']); X = P*np.array([1, 1, 1.]); Xa = X.copy(); Xa[:, 0] = np.abs(Xa[:, 0]); along = (Xa-sh) @ ad; armw = np.array([sum(w for b, w in g.items() if any(s in b for s in ('Arm', 'Hand'))) for g in bw]); neck, waist, ank, knee = J['Neck'].z, J['Hips'].z+.045, J['LeftFoot'].z, J['LeftLeg'].z
    body, tights = has('body'), has('helper-tights'); sleeve = L*.62
    # ---- skin
    def skin(h):
        c = h.ramp(h.noise(9, 5, K.ob(h), .6), [(.3, (.34, .15, .072)), (.7, (.46, .222, .115))]); at = h.n('ShaderNodeVertexColor', layer_name='tint'); c = h.mix(h.math('MULTIPLY', h.n('ShaderNodeSeparateColor').outputs[0], 1), c, (.50, .12, .075)); s = [x for x in h.t.nodes if x.bl_idname == 'ShaderNodeSeparateColor'][-1]; h.set(s.inputs[0], at.outputs[0]); return K.pbr(h, c, .56, 0, h.noise(160, 3, K.ob(h)), .12, sss=.12, bdist=.002)
    ms = K.material('skin', skin, .3); mt, ml, mg, mn = K.flat('teeth', (.86, .84, .78), .2), K.flat('lash', (.008, .006, .006), .5), K.flat('tongue', (.55, .10, .09), .4), K.flat('nailskin', (.62, .36, .26), .3)
    hide = body & ((P[:, 2] < neck-.055) & ((armw < .5) | (along < sleeve-.03))) ; sel = body & ~hide; LOW = P[:, 2] < P[has('helper-l-eye')].mean(0)[2]; extra = has('helper-upper-teeth') | has('helper-lower-teeth') | has('helper-tongue') | has('helper-l-eyelashes-1') | has('helper-l-eyelashes-2') | has('helper-r-eyelashes-1') | has('helper-r-eyelashes-2'); extra &= ~(LOW & (P[:, 2] > P[has('helper-l-eye')].mean(0)[2]-.03)); u, f, of = pick(sel | extra); T, TO, NA = has('helper-upper-teeth') | has('helper-lower-teeth'), has('helper-tongue'), has('fingernails'); EL = extra & ~T & ~TO
    mi = [1 if T[p[0]] else 2 if EL[p[0]] else 3 if TO[p[0]] else 4 if all(NA[i] for i in p) else 0 for p in of]; H = Hero(); H.skin = build('Skin', P[u], u, f, [ms, mt, ml, mg, mn], mi, 1); lips, hz = has('lips'), J['Head'].z; ca = H.skin.data.color_attributes.new('tint', 'FLOAT_COLOR', 'POINT'); eyeL = P[has('helper-l-eye')].mean(0); eyeR = P[has('helper-r-eye')].mean(0)
    chk = [np.array([s*.052, eyeL[1]+.0, eyeL[2]-.045]) for s in (-1, 1)]; nose = np.array([0, P[body & (P[:, 2] > hz)][:, 1].min(), eyeL[2]-.035])
    for i, v in enumerate(u): t = .75 if lips[v] else max(max(math.exp(-(np.linalg.norm(P[v]-c)/.026)**2)*.38 for c in chk), math.exp(-(np.linalg.norm(P[v]-nose)/.02)**2)*.35); ca.data[i].color = (t, t, t, 1)
    # ---- clothes from the helper layer
    def shirt(h):
        s = h.n('ShaderNodeVertexColor', layer_name='st'); n = h.n('ShaderNodeSeparateColor'); h.set(n.inputs[0], s.outputs[0]); w = h.math('GREATER_THAN', h.math('SINE', h.math('MULTIPLY', n.outputs[0], 2*math.pi*13)), .1); c = h.mix(w, (.84, .86, .88), (.012, .035, .16)) if lk['shirt'] == 'stripe' else (.86, .86, .84); wv = h.noise(420, 2, K.ob(h)); return K.pbr(h, c, .85, 0, h.math('ADD', h.math('MULTIPLY', wv, .25), h.noise(11, 5, K.ob(h), .6, .8)), .45, bdist=.012)
    def cloth(nm_, sel, mat, puff, sub=2, solid=.004, attr=None, hem=None):
        u, f, _ = pick(sel); V = [P[i]+nor[i]*puff(i) for i in u]; ec = {}
        for p in f:
            for a, b in zip(p, p[1:]+p[:1]): ec[(min(a, b), max(a, b))] = ec.get((min(a, b), max(a, b)), 0)+1
        for k in {i for e, n in ec.items() if n == 1 for i in e}:
            i = u[k]
            if armw[i] > .5: V[k] = V[k]+np.array([math.copysign(ad[0], P[i][0]), ad[1], ad[2]])*(sleeve-along[i])
            elif hem and abs(P[i][2]-hem) < .06: V[k] = np.array([V[k][0], V[k][1], hem])
        q = build(nm_, V, u, f, [mat], None, sub, solid)
        if attr: a = q.data.color_attributes.new('st', 'FLOAT_COLOR', 'POINT'); [setattr(a.data[k], 'color', (attr(i),)*3+(1,)) for k, i in enumerate(u)]
        return q
    def fold(i, k): p = Vector(P[i]); return k*(.6*noise.noise(p*9)+.4*noise.noise(p*21))
    ts = tights & (P[:, 2] > waist-.10) & (P[:, 2] < neck+.02) & ((armw < .5) | (along < sleeve)); tp = tights & (P[:, 2] < waist+.03) & (armw < .5) & (P[:, 2] > ank+.06)
    H.shirt = cloth('Shirt', ts, K.material('shirt_'+look, shirt, .3), lambda i: .006+.014*max(0, 1-abs(P[i][2]-waist)/.2)+fold(i, .008)+(.012*max(0, min(1, along[i]/sleeve)) if armw[i] > .5 else 0), attr=lambda i: P[i][2]-.6, hem=waist-.10)
    H.pants = cloth('Pants', tp, K.material('denim_'+look, lambda h: K.pbr(h, h.mix(h.noise(6, 6, K.ob(h), .6), tuple(x*.75 for x in lk['pants']), tuple(min(1, x*1.25) for x in lk['pants'])), .9, 0, h.noise(300, 2, K.ob(h)), .3, bdist=.004), .3), lambda i: .008+.026*max(0, min(1, (waist-.18-P[i][2])/.35))+fold(i, .014), hem=ank+.06)
    fz = P[body & (P[:, 2] < .05)]; y0, y1 = fz[:, 1].min()-.012, fz[:, 1].max()+.014; fx = np.abs(fz[:, 0]).mean(); H.shoe = []; wsh, sol, sock = K.flat('shoe', (.82, .82, .80), .5), K.flat('sole', (.60, .10, .06), .6), K.flat('sock', (.10, .12, .20), .9)
    for sd, nm2 in ((1, 'Left'), (-1, 'Right')):
        B = K.MB(); rows = []
        for t in np.linspace(0, 1, 18):
            y = y1+(y0-y1)*t; e = max(math.sin(math.pi*min(max(t, .0), 1))**.42, .05); w = (.036+.014*math.sin(math.pi*max(0, t-.25)))*e+.002; ht = (.100-.050*max(0, min(1, (t-.30)/.45)))*max(e, .3); xc = fx+.012*t; rows.append([(sd*(xc+w*math.copysign(abs(math.cos(a))**.75, math.cos(a))), y, .012+(ht if math.sin(a) > 0 else .012)*math.copysign(abs(math.sin(a))**.8, math.sin(a))) for a in (K.TAU*j/20 for j in range(20))])
        B.ring(rows, wsh, None, True, True); B.ring([[(sd*(fx+.012*(y1-p[1])/(y1-y0))+(p[0]-sd*(fx+.012*(y1-p[1])/(y1-y0)))*1.07, p[1], z) for p in [r_[j] for r_ in rows for j in (0,)]+[r_[10] for r_ in rows][::-1]] for z in (-.002, .018)], sol, None, True, True)
        B.tube([(sd*fx, J['LeftFoot'].y+.004, .07), (sd*fx, J['LeftFoot'].y, ank+.10)], .040, sock, 18); q = B.obj('Shoe'); g = q.vertex_groups.new(name=MX+nm2+'Foot'); g.add(range(len(q.data.vertices)), 1, 'REPLACE'); q.parent = rig; x = q.modifiers.new('arm', 'ARMATURE'); x.object = rig; parts.append(q)
    # belt line and scarf
    def band(nm_, c, rx, ry, r, mat, b, tilt=0, wob=0, n=48):
        B = K.MB(); B.tube([(c[0]+rx*math.cos(a), c[1]+ry*math.sin(a), c[2]+tilt*math.sin(a)+wob*math.sin(5*a)) for a in np.linspace(0, K.TAU, n)], [r*(1+.18*math.sin(7*a)) for a in np.linspace(0, K.TAU, n)], mat, 12); q = B.obj(nm_, None); return q
    def follow(q, b): g = q.vertex_groups.new(name=MX+b); g.add(range(len(q.data.vertices)), 1, 'REPLACE'); q.parent = rig; a = q.modifiers.new('arm', 'ARMATURE'); a.object = rig; parts.append(q); return q
    sm = K.material('scarf_'+look, lambda h: K.pbr(h, h.mix(h.math('GREATER_THAN', h.math('SINE', h.math('MULTIPLY', h.n('ShaderNodeSeparateXYZ').outputs[0], 1)), 2), lk['scarf'], (1, 1, 1)), .9, 0, h.noise(60, 4, K.ob(h)), .5, bdist=.006), .3); nk = np.array(J['Neck']); ch = P[body & (np.abs(P[:, 0]) < .02) & (np.abs(P[:, 2]-(nk[2]-.055)) < .02)][:, 1].min()
    follow(band('Scarf1', (0, nk[1]-.010, nk[2]+.004), .083, .088, .021, sm, 'Neck', .026, .003), 'Neck'); follow(band('Scarf2', (0, nk[1]-.012, nk[2]-.020), .097, .100, .020, sm, 'Neck', .030, .004), 'Spine2')
    B = K.MB(); B.ell((.0, nk[1]-.118, nk[2]-.050), (.030, .024, .026), sm, 14, 10)
    for s, ln in ((-1, .17), (1, .14)): rows = [[(s*(.012+.055*t)+w*(.016+.030*t), ch-.028+.010*math.sin(3*t+w)-.006*(1-t)-.012*math.sin(t*2), nk[2]-.055-ln*t) for w in (-1, -.5, 0, .5, 1)] for t in np.linspace(0, 1, 10)]; B.ring(rows, sm, None, False)
    q = follow(B.obj('ScarfEnds'), 'Spine2'); x = q.modifiers.new('s', 'SOLIDIFY'); x.thickness = .006
    # ---- strands: hair, brows, moustache
    kd = kdtree.KDTree(int(body.sum())); [kd.insert(P[i], int(i)) for i in np.where(body)[0]]; kd.balance(); hm = K.material('hair', lambda h: K.pbr(h, h.mix(h.noise(40, 2, K.ob(h)), (.006, .0045, .004), (.026, .017, .012)), .55), .3); rr = random.Random(4)
    def strands(nm_, roots):
        """roots = (point, list of offsets from it, thickness)"""
        V, F, S = [], [], []
        for p, off, th in roots:
            s = kd.find(p)[1]; n0 = len(V); k = len(off); fw = (off[-1]-off[0]).normalized(); a = fw.orthogonal().normalized(); b = fw.cross(a)
            for i, q in enumerate(off):
                r = th*(1-(i/(k-1))**2*.88)
                for j in range(4): V.append(p+q+(a*math.cos(j*math.pi/2)+b*math.sin(j*math.pi/2))*r); S.append(s)
            for i in range(k-1):
                for j in range(4): F.append((n0+i*4+j, n0+i*4+(j+1) % 4, n0+i*4+4+(j+1) % 4, n0+i*4+4+j))
        return build(nm_, V, S, F, [hm], None, 0)
    ct = Vector((0, J['Head'].y+.0, eyeL[2]+.035)); top = P[body][:, 2].max(); ey = eyeL[2]; roots = []; scalp = []
    hv = [p for p in polys if all(body[i] for i in p) and P[p[0]][2] > ey-.05]
    def hairy(c):   # hairline: high on the forehead, down to the neck behind, sideburns before the ear
        y = (c.y-ct.y); lim = ey+.062 if y < -.055 else ey+.062-(y+.055)*1.55; return c.z > max(lim, ey-.062) and not (abs(c.x) > .072 and abs(y-.0) < .028 and c.z < ey+.012)
    for p in hv:
        q = [Vector(P[i]) for i in p]; c = sum(q, Vector())/len(q)
        if not hairy(c): continue
        ar = ((q[1]-q[0]).cross(q[2]-q[0])).length; scalp.append(p)
        for _ in range(max(2, int(ar*7.5e4))):
            a, b = rr.random(), rr.random(); r0 = q[0].lerp(q[1], a).lerp(q[-1].lerp(q[2], a), b); n = Vector(nor[p[0]]).normalized(); front = max(0, min(1, (-(r0.y-ct.y))/.09)); hi = max(0, min(1, (r0.z-ey-.03)/.06)); ln = (.011+.026*hi+.018*front*hi)*rr.uniform(.8, 1.2); g = Vector((.55*math.tanh((r0.x+.03)/.035), .75-.9*front*hi, .15*hi-.75*(1-hi))); g = (g-n*g.dot(n)).normalized(); g = (g+Vector((rr.gauss(0, .22), rr.gauss(0, .22), rr.gauss(0, .12)))).normalized(); lift = .30+.75*front*hi
            roots.append((r0-n*.001, [Vector()]+[n*(ln*lift*math.sin(t*2.2)*.72)+g*(ln*t) for t in (.2, .4, .6, .8, 1)], .0014+.0011*hi))
    us = sorted({i for p in scalp for i in p}); ix = {v: i for i, v in enumerate(us)}; build('HairCap', [P[i]+nor[i]*.0045 for i in us], us, [tuple(ix[i] for i in p) for p in scalp], [hm], None, 1)
    if not lk['cap']: strands('Hair', roots)
    else: strands('Hair', [r for r in roots if r[0].z < ey+.045])
    fr = lambda x, z: min((P[i] for i in np.where(body & (np.abs(P[:, 0]-x) < .008) & (np.abs(P[:, 2]-z) < .008) & (P[:, 1] < ct.y))[0]), key=lambda p: p[1], default=None)
    def surf(x, z):
        c, n = kd.find(Vector((x, -.2, z)))[1], 0; pt = kd.find_n(Vector((x, eyeL[1]-.03, z)), 5); w = [1/(d+1e-4) for _, _, d in pt]; return sum((Vector(a)*k for (a, _, _), k in zip(pt, w)), Vector())/sum(w)
    br = []
    for s in (-1, 1):
        for _ in range(330):
            t = rr.random(); x = s*(.0135+.040*t); z = ey+.0275+.0085*math.sin(math.pi*min(t*1.25, 1)*.62)-.008*max(0, t-.6)*2.5+rr.uniform(-1, 1)*.0036*(1-.65*t); p = surf(x, z); dr = Vector((s*.9, .10+.5*t, .35-.6*t)).normalized(); br.append((p, [Vector((0, .002, 0)), dr*.005+Vector((0, -.0020, 0)), dr*.011+Vector((0, -.0012, 0))], .00095))
    strands('Brows', br); lp = P[lips]; lz = lp[:, 2].max(); lw = np.abs(lp[:, 0]).max(); ms_ = []
    for s in (-1, 1):
        for _ in range(620):
            t = rr.random()**.85; x = s*(.0015+(lw+.004)*t); z = lz+.0085-.0125*t**1.7+rr.uniform(-1, 1)*.0050*(1-.45*t); p = surf(x, z); dr = Vector((s*(.55+.5*t), .20*t, -.62+.35*t)).normalized(); up = Vector((s*.004, 0, .010))*max(0, t-.55)*1.6; ms_.append((p, [Vector((0, .002, 0)), dr*.007+Vector((0, -.0038, 0)), dr*.0135+up+Vector((0, -.0030+.002*t, 0))], .00125))
    strands('Moustache', ms_)
    if lk['cap']:
        B = K.MB(); wm = K.flat('topi', (.86, .86, .83), .85); rows = [[(r*.080*math.cos(a), J['Head'].y+.0+r*.105*math.sin(a), z+.012*math.cos(a*2)) for a in (K.TAU*j/48 for j in range(48))] for r, z in ((1.02, ey+.055), (1.05, ey+.085), (1.0, ey+.122), (.75, ey+.140), (.05, ey+.128))]; B.ring(rows, wm); follow(B.obj('Topi'), 'Head')
    B = K.MB(); mz = P[lips][:, 2].mean(); my = P[lips][:, 1].min(); B.ell((0, my+.052, mz-.006), (.034, .034, .034), K.flat('mouthbag', (.09, .012, .012), .8), 20, 12); follow(B.obj('MouthBag'), 'Head')
    # ---- eyes
    H.eyes = []
    def eye(h):
        s = h.n('ShaderNodeSeparateXYZ'); h.set(s.inputs[0], K.ob(h)); r = h.math('SQRT', h.math('ADD', h.math('POWER', s.outputs[0], 2), h.math('POWER', s.outputs[2], 2))); f = h.math('LESS_THAN', s.outputs[1], 0); c = h.ramp(r, [(0, (.002, .002, .002)), (.215, (.002, .002, .002)), (.24, (.16, .060, .018)), (.44, (.085, .030, .010)), (.50, (.012, .006, .004)), (.535, (.80, .77, .73)), (1, (.72, .62, .58))]); return K.pbr(h, h.mix(f, (.8, .77, .73), c), .06, coat=1)
    em = K.material('eye', eye, .2); rad = float(np.ptp(P[has('helper-l-eye')][:, 2]))/2
    for c in (eyeL, eyeR):
        B = K.MB(); B.ell((0, 0, 0), 1, em, 32, 20); q = B.obj('Eye'); q.scale = (rad*.985,)*3; e = K.empty('EyeH'); e.parent = rig; e.parent_type = 'BONE'; e.parent_bone = MX+'Head'; bpy.context.view_layer.update(); e.matrix_world = rig.matrix_world @ Matrix.Translation(Vector(c)); q.parent = e; H.eyes.append(q)
    bpy.data.objects.remove(o); H.rig, H.parts, H.J, H.height = rig, parts, J, float(top); rig.data.bones[MX+'Head'].inherit_scale = 'FULL'
    for b in rig.pose.bones: b.rotation_mode = 'QUATERNION'
    return finish(H)
def finish(H):
    pb = lambda b: H.rig.pose.bones[MX+b]; up = lambda: bpy.context.view_layer.update()
    def face(**k):
        for q in H.parts:
            if q.data.shape_keys:
                for kb in q.data.shape_keys.key_blocks[1:]:
                    b, *s = kb.name.split('_'); kb.value = k.get(kb.name, k.get(b, 0))
    def aim(b, d, roll=None):
        """point a bone along d (rig space); roll = direction its X axis should favour"""
        up(); p = pb(b); m = p.matrix.copy(); y = m.to_3x3().col[1].normalized(); q = y.rotation_difference(Vector(d).normalized()); r = (q.to_matrix() @ m.to_3x3().normalized())
        if roll is not None: yy = r.col[1].normalized(); x = Vector(roll); x = (x-yy*x.dot(yy)).normalized(); z = x.cross(yy); r = Matrix((x, yy, z)).transposed()
        s = m.to_scale(); p.matrix = Matrix.Translation(m.translation) @ r.to_4x4() @ Matrix.Diagonal((*s, 1)); up()
    def turn(b, x=0, y=0, z=0):
        """rotate a bone in rig axes (degrees), on top of what it has"""
        up(); p = pb(b); m = p.matrix.copy(); t = m.translation.copy(); p.matrix = Matrix.Translation(t) @ Euler([math.radians(a) for a in (x, y, z)]).to_matrix().to_4x4() @ Matrix.Translation(-t) @ m; up()
    def roll(b, v):
        """turn a bone about itself so its inner-elbow side faces v (keeps wrists free of candy-wrap twists)"""
        up(); p = pb(b); M = p.matrix.copy(); R3 = M.to_3x3().normalized(); y = R3.col[1]; n = R3 @ (H.rig.data.bones[MX+b].matrix_local.to_3x3().inverted() @ Vector((0, -1, 0))); q = Vector(v); q = q-y*q.dot(y); n = n-y*n.dot(y)
        if q.length < 1e-3: return
        q.normalize(); n.normalize(); t = M.translation.copy(); p.matrix = Matrix.Translation(t) @ Matrix.Rotation(math.atan2(n.cross(q).dot(y), n.dot(q)), 4, y) @ Matrix.Translation(-t) @ M; up()
    def reach(side, target, pole=(0, .3, -1)):
        """two-bone reach: wrist to target (rig space), elbow towards pole"""
        up(); a, f = pb(side+'Arm'), pb(side+'ForeArm'); A = a.head.copy(); l1, l2 = a.length, f.length; T = Vector(target)-A; d = min(T.length, (l1+l2)*.998); t = T.normalized(); po = Vector(pole); po = (po-t*po.dot(t)).normalized(); c = (l1*l1+d*d-l2*l2)/(2*l1*d); c = max(-1, min(1, c)); E = A+t*l1*c+po*l1*math.sqrt(1-c*c); aim(side+'Arm', E-A); roll(side+'Arm', A+t*d-E); aim(side+'ForeArm', A+t*d-E); roll(side+'ForeArm', A-E)
    def fingers(side, curl=20, only=None, thumb=15):
        for n in ('Index', 'Middle', 'Ring', 'Pinky'):
            c = (only or {}).get(n, curl)
            for i in (1, 2, 3): pb(f'{side}Hand{n}{i}').rotation_quaternion = Euler((math.radians(c*(1 if i < 3 else .7)), 0, 0)).to_quaternion()
        for i in (2, 3): pb(f'{side}HandThumb{i}').rotation_quaternion = Euler((math.radians(thumb*.5), 0, math.radians(thumb*(1 if side == 'Left' else -1)))).to_quaternion()
    PN = {}
    for sd in ('Left', 'Right'):
        b = lambda n: H.rig.data.bones[MX+sd+'Hand'+n].head_local; i, p, m, w = b('Index1'), b('Pinky1'), b('Middle1'), b(''); n = (i-p).cross(m-w).normalized(); n = n if sd == 'Left' else -n; PN[sd] = H.rig.data.bones[MX+sd+'Hand'].matrix_local.to_3x3().inverted() @ (n*(1 if n.z < 0 else -1) if abs(n.z) > .3 else n)
    def hand(side, d, palm=None):
        """fingers point along d, palm faces palm; the forearm takes over half of the twist"""
        aim(side+'Hand', d)
        if palm is None: return
        for part, k in (('ForeArm', .55), ('Hand', 1)):
            up(); h = pb(side+'Hand'); m = h.matrix.to_3x3().normalized(); y = m.col[1]; n = m @ PN[side]; q = Vector(palm); q = (q-y*q.dot(y)).normalized(); n = (n-y*n.dot(y)).normalized(); a = math.atan2(n.cross(q).dot(y), n.dot(q))*k; p = pb(side+part); M = p.matrix.copy(); t = M.translation.copy(); ax = M.to_3x3().normalized().col[1] if part == 'ForeArm' else y; p.matrix = Matrix.Translation(t) @ Matrix.Rotation(a, 4, ax) @ Matrix.Translation(-t) @ M; up()
            if part == 'ForeArm': aim('%sHand' % side, d)
    def look(x=0, z=0):
        for e in H.eyes: e.rotation_euler = (math.radians(z), 0, math.radians(x))
    def reset():
        for b in H.rig.pose.bones: b.matrix_basis = Matrix()
        pb('Head').scale = (1.14,)*3; face(); look()
        for s in ('Left', 'Right'): fingers(s)
        up()
    H.palm = 1; H.pb, H.face, H.aim, H.turn, H.reach, H.fingers, H.hand, H.look, H.reset = pb, face, aim, turn, reach, fingers, hand, look, reset; reset(); return H
