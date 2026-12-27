# Ambika, fitted to the approved sheet (images/ambika_ref). Saves ambika_c.blend.  blender -b -P character_c.py
# Body, clothes helpers and rig come from the MPFB add-on; the look (proportions, face, clothes, hair) is made here.
import bpy, bmesh, gzip, os, math, random
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.preferences.addon_enable(module='bl_ext.blender_org.mpfb')
from bl_ext.blender_org.mpfb.services.humanservice import HumanService
from bl_ext.blender_org.mpfb.services.targetservice import TargetService
from bl_ext.blender_org.mpfb.services.locationservice import LocationService
TARGETS = os.path.join(LocationService.get_mpfb_data('targets'))
random.seed(7)
sc = bpy.context.scene

# ---------------------------------------------------------------- base body
macro = TargetService.get_default_macro_info_dict()
macro.update(gender=0.0, age=0.5, muscle=0.45, weight=0.42, proportions=0.75, height=0.5, cupsize=0.35, firmness=0.6)
macro['race'] = {'asian': 0.45, 'caucasian': 0.45, 'african': 0.1}
human = HumanService.create_human(macro_detail_dict=macro)
TargetService.bake_targets(human)
for m in list(human.modifiers): human.modifiers.remove(m)
me = human.data
co = np.empty(len(me.vertices)*3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
names = {g.index: g.name for g in human.vertex_groups}; grp = {}
for v in me.vertices:
    for g in v.groups:
        if g.weight > .3: grp.setdefault(names[g.group], []).append(v.index)
grp = {k: np.array(v) for k, v in grp.items()}

def target(path, both=True):
    """Offsets of one MakeHuman target file, in Blender axes."""
    d = np.zeros_like(co)
    with gzip.open(os.path.join(TARGETS, path+'.target.gz'), 'rt') as f:
        for line in f:
            p = line.split()
            if len(p) == 4 and not line.startswith('#'):
                x, y, z = map(float, p[1:]); d[int(p[0])] = (x*.1, -z*.1, y*.1)
    return d
FACE = {'head/head-oval': .35, 'head/head-invertedtriangular': .2, 'chin/chin-width-decr': .2, 'chin/chin-height-decr': .35, 'chin/chin-bones-decr': .5,
        'nose/nose-scale-horiz-incr': .25, 'nose/nose-scale-vert-decr': .4, 'nose/nose-width3-incr': .25, 'nose/nose-point-up': .3, 'nose/nose-hump-decr': .5, 'nose/nose-scale-depth-decr': .25,
        'mouth/mouth-scale-vert-decr': .45, 'mouth/mouth-lowerlip-height-decr': .35, 'mouth/mouth-scale-horiz-decr': .15, 'mouth/mouth-angles-up': .3, 'mouth/mouth-cupidsbow-incr': .4,
        'torso/measure-waist-circ-decr': .6, 'torso/measure-shoulder-dist-incr': .15, 'neck/measure-neck-circ-decr': .35}
for s_ in 'lr': FACE.update({f'eyes/{s_}-eye-height1-incr': .55, f'eyes/{s_}-eye-height2-incr': .75, f'eyes/{s_}-eye-height3-incr': .5, f'eyes/{s_}-eye-trans-out': .45, f'eyes/{s_}-eye-bag-decr': .6, f'eyes/{s_}-eye-corner2-up': .3, f'cheek/{s_}-cheek-volume-incr': .45})
for k, w in FACE.items(): co += target(k)*w

# ---------------------------------------------------------------- stylised proportions
def smooth(x, a, b): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
eyeL0 = co[grp['helper-l-eye']].mean(0); eyeR0 = co[grp['helper-r-eye']].mean(0)
chin_z = co[grp['lips']][:, 2].min()-.035
PIV = np.array([0, -.02, chin_z-.03]); HEAD = 1.52
def warp(p):
    p = p.copy()
    w = smooth(p[:, 2], chin_z-.045, chin_z+.012)*(np.abs(p[:, 0]) < .2)
    # rounder, wider upper head, softer jaw
    s = 1+(HEAD-1)*w; q = PIV+(p-PIV)*s[:, None]; q[:, 0] *= 1+.07*w*smooth(p[:, 2], chin_z+.005, chin_z+.05)*(1-.8*smooth(p[:, 2], chin_z+.07, chin_z+.11))
    for c0 in (eyeL0, eyeR0):
        c = PIV+(c0-PIV)*HEAD; c[0] *= 1.05
        d = np.linalg.norm((q-c)*np.array([1, .8, 1.1]), axis=1); k = np.exp(-(d/.052)**2.6)*w
        q += (q-c)*(.64*k)[:, None]*np.array([1, .75, .95]); q[:, 1] += .006*k
    ze = PIV[2]+(eyeL0[2]-PIV[2])*HEAD+.045; hi = np.maximum(0, q[:, 2]-ze)*w; q[:, 2] += .03*hi      # lower forehead
    # slimmer neck
    n = smooth(p[:, 2], chin_z-.10, chin_z-.05)*(1-smooth(p[:, 2], chin_z-.01, chin_z+.03))*(np.abs(p[:, 0]) < .075)
    q[:, 0] *= 1-.10*n
    return q
base0 = co.copy(); co = warp(co)
EYE = {}
for s in 'lr':
    v = co[grp[f'helper-{s}-eye']]; EYE[s] = (Vector((v.max(0)+v.min(0))/2), float((v.max(0)-v.min(0))[[0, 2]].mean()/2))
me.vertices.foreach_set('co', co.ravel()); me.update()
rest = me.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); rest.data.foreach_set('vector', co.ravel())
# lips and blush masks used by the skin shader
mask = np.zeros(len(co)); mask[grp['lips']] = 1
a = me.attributes.new('lips', 'FLOAT', 'POINT'); a.data.foreach_set('value', mask)
rig = HumanService.add_builtin_rig(human, 'default'); rig.name = 'AmbikaRig'

# ---------------------------------------------------------------- materials
def new_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    return m, nt, next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
def setp(b, **k):
    for n, v in k.items():
        n = {'base': 'Base Color', 'rough': 'Roughness', 'metal': 'Metallic', 'sss': 'Subsurface Weight', 'sheen': 'Sheen Weight', 'emit': 'Emission Strength', 'ecol': 'Emission Color', 'coat': 'Coat Weight', 'spec': 'Specular IOR Level'}[n]
        b.inputs[n].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v
class N:
    """Small helper to wire math nodes."""
    def __init__(s, nt): s.nt = nt
    def node(s, t, **k):
        n = s.nt.nodes.new(t)
        for a_, v in k.items(): setattr(n, a_, v)
        return n
    def link(s, a_, b_): s.nt.links.new(a_, b_)
    def math(s, op, x, y=0., clamp=False):
        n = s.node('ShaderNodeMath', operation=op, use_clamp=clamp)
        for i, v in enumerate((x, y)):
            if hasattr(v, 'is_output'): s.link(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n.outputs[0]
    def mix(s, f, a_, b_):
        n = s.node('ShaderNodeMix', data_type='RGBA'); ins = [n.inputs[0], n.inputs[6], n.inputs[7]]
        for i, v in zip(ins, (f, a_, b_)):
            if hasattr(v, 'is_output'): s.link(v, i)
            else: i.default_value = (*v, 1) if isinstance(v, tuple) else v
        return n.outputs[2]
    def rest(s):
        n = s.node('ShaderNodeAttribute', attribute_name='rest'); x = s.node('ShaderNodeSeparateXYZ'); s.link(n.outputs['Vector'], x.inputs[0]); return n.outputs['Vector'], x.outputs
    def noise(s, vec, scale, detail=3, stretch=None):
        if stretch:
            m = s.node('ShaderNodeMapping'); s.link(vec, m.inputs[0]); m.inputs['Scale'].default_value = stretch; vec = m.outputs[0]
        n = s.node('ShaderNodeTexNoise'); s.link(vec, n.inputs['Vector']); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; return n.outputs[0]
    def bump(s, h, b, strength=.3, dist=.002):
        n = s.node('ShaderNodeBump'); n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist; s.link(h, n.inputs['Height']); s.link(n.outputs[0], b.inputs['Normal'])
    def near(s, vec, c, r):
        n = s.node('ShaderNodeVectorMath', operation='DISTANCE'); s.link(vec, n.inputs[0]); n.inputs[1].default_value = c
        return s.math('SUBTRACT', 1., s.math('DIVIDE', n.outputs['Value'], r), True)

SKIN = (.50, .205, .098)
skin, nt, b = new_mat('skin'); n = N(nt); vec, xyz = n.rest()
cheek = [EYE[s][0]+Vector((.012*(1 if s == 'l' else -1), -.01, -.052)) for s in 'lr']
blush = n.math('MAXIMUM', n.near(vec, cheek[0], .05), n.near(vec, cheek[1], .05))
c = n.mix(n.math('MULTIPLY', blush, .5), SKIN, (.60, .15, .085))
at = n.node('ShaderNodeAttribute', attribute_name='lips'); c = n.mix(n.math('MULTIPLY', at.outputs['Fac'], .7), c, (.47, .125, .095)); n.link(c, b.inputs['Base Color'])
setp(b, rough=.46, sss=.3, spec=.4); b.inputs['Subsurface Radius'].default_value = (.02, .008, .004)

def cloth(name, col, border=None, test=None, weave=900, sheen=.25, rough=.8):
    m, nt, b = new_mat(name); n = N(nt); vec, xyz = n.rest()
    tone = n.noise(vec, 9); c = n.mix(n.math('MULTIPLY', tone, .35), col, tuple(x*.62 for x in col))
    if border: c = border(n, xyz, vec, c)
    n.link(c, b.inputs['Base Color']); setp(b, rough=rough, sheen=sheen, spec=.25)
    h = n.math('ADD', n.math('MULTIPLY', n.noise(vec, weave, 1), .25), n.noise(vec, 22, 2)); n.bump(h, b, .35, .004); return m
HEM = .355; CUFF = .425
def kurta_border(n, xyz, vec, c):
    """maroon hem and cuffs with a gold diamond row"""
    x, y, z = xyz[0], xyz[1], xyz[2]; ax = n.math('ABSOLUTE', x)
    def band(v, lo, hi): return n.math('MULTIPLY', n.math('GREATER_THAN', v, lo), n.math('LESS_THAN', v, hi))
    ang = n.math('ARCTAN2', y, x); hem = n.math('MAXIMUM', n.math('MULTIPLY', band(z, -1, HEM), n.math('LESS_THAN', ax, .32)), n.math('MULTIPLY', n.math('GREATER_THAN', ax, CUFF-.036), n.math('GREATER_THAN', z, .7)))
    tri = n.math('PINGPONG', n.math('MULTIPLY', ang, 9.), .5); lim = n.math('ABSOLUTE', n.math('DIVIDE', n.math('SUBTRACT', z, HEM-.032), .034))
    dia = n.math('LESS_THAN', n.math('ADD', n.math('MULTIPLY', tri, 2.), lim), .62)
    lines = n.math('MAXIMUM', band(z, HEM-.006, HEM-.001), band(z, HEM-.066, HEM-.061))
    c = n.mix(hem, c, (.16, .018, .022)); return n.mix(n.math('MULTIPLY', hem, n.math('MAXIMUM', dia, lines)), c, (.75, .38, .07))
yellow = cloth('kurta', (.78, .33, .025), kurta_border)
maroon = cloth('maroon', (.16, .018, .022)); trouser = cloth('trouser', (.012, .075, .04))
silk = cloth('silk', (.008, .13, .062), sheen=.5, rough=.38)
gold, _, b = new_mat('gold'); setp(b, base=(.95, .58, .16), metal=1., rough=.24)
pearl, _, b = new_mat('pearl'); setp(b, base=(.9, .84, .74), rough=.18, coat=.6)
red, _, b = new_mat('red'); setp(b, base=(.5, .006, .012), rough=.45)
leather, _, b = new_mat('leather'); setp(b, base=(.14, .055, .025), rough=.55)
petal, nt, b = new_mat('petal'); setp(b, base=(.95, .27, .008), rough=.6, sss=.1)
hairm, nt, b = new_mat('hair'); n = N(nt); vec, xyz = n.rest(); strands = n.noise(vec, 60, 4, (6, 1.2, 1.2))
n.link(n.mix(strands, (.006, .004, .004), (.032, .018, .013)), b.inputs['Base Color']); setp(b, rough=.6, spec=.3); n.bump(strands, b, .4, .003)
braidm, nt, b = new_mat('braid'); n = N(nt); hv = n.node('ShaderNodeAttribute', attribute_name='huv').outputs['Vector']; st_ = n.noise(hv, 11, 5, (1.6, 1.6, .22)); n.link(n.mix(n.math('SUBTRACT', n.math('MULTIPLY', st_, 2.), .5, True), (.005, .0035, .003), (.050, .027, .017)), b.inputs['Base Color']); setp(b, rough=.36, spec=.55); n.bump(st_, b, .9, .004)
dark, _, b = new_mat('brow'); setp(b, base=(.012, .007, .006), rough=.7)

eyem, nt, b = new_mat('eye'); n = N(nt); tc = n.node('ShaderNodeTexCoord'); sx = n.node('ShaderNodeSeparateXYZ'); n.link(tc.outputs['Object'], sx.inputs[0])
r_ = n.math('SQRT', n.math('ADD', n.math('POWER', sx.outputs[0], 2.), n.math('POWER', sx.outputs[2], 2.)))   # 1 = eyeball radius
def soft(v, e, w=.02): return n.math('SUBTRACT', 1., n.math('DIVIDE', n.math('SUBTRACT', v, e-w), 2*w), True)
iris = soft(r_, .57); pupil = soft(r_, .25, .015); ring = n.math('SUBTRACT', 1., soft(r_, .50, .05))
cv = n.node('ShaderNodeCombineXYZ'); n.link(n.math('MULTIPLY', n.math('ARCTAN2', sx.outputs[2], sx.outputs[0]), 9.), cv.inputs[0]); n.link(n.math('MULTIPLY', r_, 1.6), cv.inputs[1]); fib = n.noise(cv.outputs[0], 2.2, 3)
g = nt.nodes.new('ShaderNodeValue'); g.name = g.label = 'GLOW'; g.outputs[0].default_value = 0
fall = n.math('DIVIDE', r_, .62, True); ic = n.mix(fall, (.50, .20, .045), (.20, .065, .018)); ic = n.mix(n.math('MULTIPLY', n.math('SUBTRACT', fib, .35, True), 1.6), ic, (.75, .36, .09)); ic = n.mix(n.math('MULTIPLY', n.math('ADD', sx.outputs[2], .15, True), .9), ic, (.07, .022, .008)); ic = n.mix(g.outputs[0], ic, (.9, .36, .02))
ic = n.mix(ring, ic, (.03, .012, .008)); ic = n.mix(pupil, ic, (.004, .003, .003)); n.link(n.mix(iris, n.mix(n.math('MULTIPLY', n.math('SUBTRACT', sx.outputs[2], .15, True), .8), (.86, .83, .80), (.42, .34, .31)), ic), b.inputs['Base Color'])
setp(b, rough=.10, coat=1., ecol=(1., .30, .002)); n.link(n.math('MULTIPLY', n.math('MULTIPLY', n.math('SUBTRACT', iris, pupil), g.outputs[0]), .62), b.inputs['Emission Strength'])

# ---------------------------------------------------------------- pieces cut from the body mesh (weights stay)
def piece(name, keep, mat, puff=0., thick=0., sub=1, smooth_it=0):
    o = human.copy(); o.data = human.data.copy(); o.name = name; sc.collection.objects.link(o)
    bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
    drop = [v for v in bm.verts if not keep[v.index]]; bmesh.ops.delete(bm, geom=drop, context='VERTS')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    for _ in range(smooth_it): bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    bm.normal_update()
    if puff:
        for v in bm.verts: v.co += v.normal*(puff(v.co) if callable(puff) else puff)
    bm.to_mesh(o.data); bm.free(); o.data.materials.clear(); o.data.materials.append(mat)
    for p in o.data.polygons: p.material_index = 0; p.use_smooth = True
    for m_ in list(o.modifiers): o.modifiers.remove(m_)      # the rig import already added one
    arm = o.modifiers.new('arm', 'ARMATURE'); arm.object = rig; o.parent = rig
    if thick: s = o.modifiers.new('thick', 'SOLIDIFY'); s.thickness = thick; s.offset = 1
    if sub: s = o.modifiers.new('sub', 'SUBSURF'); s.levels = 1; s.render_levels = sub
    return o
isin = lambda k: np.isin(np.arange(len(co)), grp[k])
x, y, z = co.T; ax = np.abs(x)
body_g, tights, skirt = isin('body'), isin('helper-tights'), isin('helper-skirt')
wrist_x = CUFF
neck = np.array([0, co[tights & (ax < .05), 1].mean()+.0]); top = z[tights].max()
nk = body_g & (np.abs(z-top+.02) < .015) & (ax < .08); ny = (y[nk].min()+y[nk].max())/2
collar = np.hypot(x/1.12, y-ny)          # distance from the neck axis
waist = z[skirt].max()
# skin: head, neck, forearm ends, feet only; everything under the clothes is removed
skin_keep = body_g & ((z > top-.19) & (ax < .13) | (ax > wrist_x-.10) & (z > .5) | (z < .16))
body = piece('Skin', skin_keep, skin, sub=2)
kurta_keep = tights & ((z > waist-.10) & (ax < .22) | (ax > .14) & (z > .6)) & ~((collar < .076) & (z > top-.10)) & ~((ax < .10) & (z > top-.072)) & ~((ax > wrist_x) & (z < 1.25))
from mathutils import noise as mn
def refine(o, lv=2, cut=None, disp=None, thick=.003):
    '''subdivide for real, cut clean edges, push folds along the normals'''
    o.modifiers.remove(o.modifiers['arm']); m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = lv
    dg_ = bpy.context.evaluated_depsgraph_get(); new = bpy.data.meshes.new_from_object(o.evaluated_get(dg_), preserve_all_data_layers=True, depsgraph=dg_); o.modifiers.clear(); o.data = new
    bm = bmesh.new(); bm.from_mesh(new)
    if cut: bmesh.ops.delete(bm, geom=[v for v in bm.verts if cut(v.co)], context='VERTS')
    for _ in range(12):
        mv = {}
        for v in bm.verts:
            if v.is_boundary:
                nb = [e.other_vert(v).co for e in v.link_edges if e.is_boundary]
                if len(nb) == 2: mv[v] = v.co*.5+(nb[0]+nb[1])*.25
        for v, c_ in mv.items(): v.co = c_
    bm.normal_update()
    if disp:
        off = [(v, v.normal*disp(v.co)) for v in bm.verts]
        for v, d_ in off: v.co += d_
    bm.to_mesh(new); bm.free(); [setattr(p, 'use_smooth', True) for p in new.polygons]
    a_ = o.modifiers.new('arm', 'ARMATURE'); a_.object = rig; m = o.modifiers.new('thick', 'SOLIDIFY'); m.thickness = thick; m.offset = 1; m = o.modifiers.new('sub', 'SUBSURF'); m.levels = m.render_levels = 1; return o
def S1(v, a_, b_): t = max(0., min(1., (v-a_)/(b_-a_))); return t*t*(3-2*t)
def ridge(u): return (.5+.5*math.sin(u))**1.6
def nz(c, k, seed=0.): return mn.noise(Vector((c.x*k+seed, c.y*k, c.z*k)))
YC = float(co[tights & (np.abs(z-waist) < .03) & (ax < .2), 1].mean())
def top_folds(c):
    a_ = abs(c.x); th = math.atan2(c.x, YC-c.y); f = 0
    if a_ > .17:                                            # sleeve: rings that bunch at the elbow and cuff
        k = .35+.65*math.exp(-((a_-.29)/.05)**2)+.4*S1(a_, .36, .42); f = .0065*k*ridge((a_*150+nz(c, 14)*5+math.atan2(c.y, c.z-1.1)*1.5))*S1(a_, .17, .23)
    else:
        w_ = 1-S1(c.z, waist-.02, waist+.17); f = .0075*w_*ridge(th*13+nz(c, 9)*3.5)                        # gathers above the sash
        arm = math.exp(-(((a_-.14)/.05)**2+((c.z-(top-.14))/.05)**2)); f += .005*arm*ridge((c.z+a_)*120+nz(c, 12)*3)  # pull at the armpit
    return f+.0022*nz(c, 16, 3.)
def top_cut(c): 
    q = math.hypot(c.x/1.30, c.y-ny+.006); return (q < .092 and c.z > top-.17) or (abs(c.x) < .017*S1(c.z, top-.205, top-.135) and c.y < YC-.02 and c.z > top-.205) or abs(c.x) > CUFF
kurta_keep = tights & ((z > waist-.10) & (ax < .22) | (ax > .14) & (z > .6)) & ~((collar < .050) & (z > top-.10)) & ~((ax > wrist_x+.03) & (z < 1.25))
kurta = refine(piece('KurtaTop', kurta_keep, yellow, puff=lambda c: .008+.003*S1(abs(c.x), .18, .30), smooth_it=5, sub=0), 2, top_cut, top_folds)
def skirt_folds(c):
    d_ = S1(waist-c.z, .02, .55); th = math.atan2(c.x, YC-c.y); return .004+.020*d_*ridge(th*7+nz(c, 3)*3.2+1)+.006*(1-d_)*ridge(th*17+nz(c, 8)*3)+.003*nz(c, 11)
def slit(c):
    d_ = waist-.20-c.z; return c.z < HEM-.07 or (d_ > 0 and abs(c.y-YC-.01) < .004+.055*d_ and abs(c.x) > .05)
skirt_o = refine(piece('KurtaSkirt', skirt & (z > HEM-.13), yellow, puff=.014, smooth_it=3, sub=0), 2, slit, skirt_folds)
def trouser_folds(c):
    k = math.exp(-((c.z-.13)/.07)**2)+.35*math.exp(-((c.z-.47)/.07)**2); return .010*k*ridge(c.z*165+nz(c, 13)*5+c.x*20)+.004*ridge(math.atan2(c.x-math.copysign(.09, c.x), c.y)*4+nz(c, 5)*2)*S1(c.z, .1, .3)
trous = refine(piece('Trousers', tights & (z < waist-.12) & (z > .085) & (ax < .3), trouser, puff=lambda c: .008+.014*S1(c.z, .10, .22)*(1-S1(c.z, .45, .75)), smooth_it=3, sub=0), 2, None, trouser_folds)
# sash: one wide cloth, low on her right hip, tied high on her left front
def bvh_of(*obs):
    V_ = []; F_ = []; dg_ = bpy.context.evaluated_depsgraph_get()
    for o in obs:
        e = o.evaluated_get(dg_); m = e.to_mesh(); n0 = len(V_); V_ += [e.matrix_world @ v.co for v in m.vertices]; F_ += [tuple(n0+i for i in p.vertices) for p in m.polygons]; e.to_mesh_clear()
    return BVHTree.FromPolygons(V_, F_)
wrapb = bvh_of(kurta, skirt_o); THK = .50; vs_sash = []; fs_sash = []; NA, NW = 160, 30; Rad = np.zeros((NA, NW+1)); Zs = np.zeros((NA, NW+1))
for i in range(NA):
    th = math.tau*i/NA; away = .5-.5*math.cos(th-THK); mid = waist-.015-.075*away*(.75-.25*math.sin(th)); wd = .070+.085*away
    for j in range(NW+1):
        zz = mid+wd*(.5-j/NW); d_ = Vector((math.sin(th), -math.cos(th), 0)); h = wrapb.ray_cast(Vector((0, YC, zz))+d_*.235, -d_, .235)[0]; Rad[i, j] = .6 if h is None else (h-Vector((0, YC, zz))).length; Zs[i, j] = zz
Rad[Rad > .5] = np.median(Rad)
for _ in range(5): Rad = np.maximum(Rad, (np.roll(Rad, 1, 0)+np.roll(Rad, -1, 0))/2)
Rad[:, 1:-1] = (Rad[:, :-2]+Rad[:, 1:-1]+Rad[:, 2:])/3
for i in range(NA):
    th = math.tau*i/NA
    for j in range(NW+1):
        u = j/NW; c = Vector((math.sin(th), -math.cos(th), u)); f = .011*ridge(u*math.tau*4.2+1.1*math.sin(th*2)+2.2*mn.noise(c*1.6))+.003*ridge(u*math.tau*9+3*mn.noise(c*2.3)); R_ = Rad[i, j]+.007+f*math.sin(math.pi*min(1, max(0, .08+u*.84)))**.5
        vs_sash.append(Vector((R_*math.sin(th), YC-R_*math.cos(th), Zs[i, j])))
        if j: a0 = i*(NW+1)+j; b1 = ((i+1) % NA)*(NW+1)+j; fs_sash.append((a0-1, a0, b1, b1-1))
for s in 'lr': piece('Lash_'+s, isin(f'helper-{s}-eyelashes-2'), dark, sub=0)
teeth, _, b = new_mat('teeth'); setp(b, base=(.8, .76, .7), rough=.3)
piece('Teeth', isin('helper-upper-teeth') | isin('helper-lower-teeth'), teeth)

# expression shape keys on the skin
kept = np.nonzero(skin_keep)[0]
faces_ok = [v for v in kept]
EXP = {'blink': [('expression/units/caucasian/eye-left-closure', 1), ('expression/units/caucasian/eye-right-closure', 1)],
       'smile': [('expression/units/caucasian/mouth-corner-puller', .9), ('expression/units/caucasian/mouth-compression', .5)],
       'angry': [('expression/units/caucasian/eyebrows-left-down', .9), ('expression/units/caucasian/eyebrows-right-down', .9), ('expression/units/caucasian/mouth-compression', .4)],
       'wide': [('expression/units/caucasian/eye-left-opened-up', 1), ('expression/units/caucasian/eye-right-opened-up', 1)]}
for target_o in ('Skin', 'Lash_l', 'Lash_r'):
    o = bpy.data.objects[target_o]; n_ = len(o.data.vertices); r0 = np.empty(n_*3); o.data.attributes['rest'].data.foreach_get('vector', r0); r0 = r0.reshape(-1, 3)
    from mathutils.kdtree import KDTree
    kd = KDTree(len(co)); [kd.insert(c_, i) for i, c_ in enumerate(co)]; kd.balance(); idx = np.array([kd.find(p)[1] for p in r0])
    o.shape_key_add(name='Basis')
    for k, parts in EXP.items():
        dd = sum(target(p)*w for p, w in parts); moved = warp(base0+dd)-co
        kb = o.shape_key_add(name=k, from_mix=False); kb.data.foreach_set('co', (r0+moved[idx]).ravel()); kb.value = .12 if k == 'smile' else 0

# ---------------------------------------------------------------- eyes
def bone_parent(o, bone):
    bpy.context.view_layer.update(); mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = bone
    bpy.context.view_layer.update(); o.matrix_world = mw
for s in 'lr':
    c, r = EYE[s]; bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1, location=c); o = bpy.context.object; o.name = 'Eye_'+s; o.scale = (r*.985,)*3
    o.data.materials.append(eyem); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; bone_parent(o, 'eye.'+s.upper())

# ---------------------------------------------------------------- face details laid on the skin by ray cast
dg = bpy.context.evaluated_depsgraph_get(); bvh = BVHTree.FromObject(body, dg)
def on_face(px, pz, lift=0.):
    h, nrm, *_ = bvh.ray_cast(Vector((px, -1, pz)), Vector((0, 1, 0))); return (h+nrm*lift, nrm) if h else (Vector((px, -.16, pz)), Vector((0, -1, 0)))
def add_mesh(name, verts, faces, mat, bone='head', smooth_=True, sub=0):
    m = bpy.data.meshes.new(name); m.from_pydata([tuple(v) for v in verts], [], faces); o = bpy.data.objects.new(name, m); sc.collection.objects.link(o); m.materials.append(mat)
    at = m.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); at.data.foreach_set('vector', np.array([tuple(v) for v in verts], dtype=float).ravel())
    if smooth_: [setattr(p, 'use_smooth', True) for p in m.polygons]
    if sub: s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = sub
    if bone: bone_parent(o, bone)
    return o
sash = add_mesh('Sash', vs_sash, fs_sash, silk, bone='spine05', sub=1); m_ = sash.modifiers.new('t', 'SOLIDIFY'); m_.thickness = .003; m_.offset = 1
def lock(V_, F_, pts, nrms, wid, flat=.45, seg=8):
    """one tapered lock: flat side on the surface"""
    n_ = len(pts); n0 = len(V_)
    for i, p in enumerate(pts):
        d = (pts[min(i+1, n_-1)]-pts[max(i-1, 0)]).normalized(); side = d.cross(nrms[i]).normalized(); up = side.cross(d)
        for k in range(seg): a_ = math.tau*k/seg; V_.append(p+side*math.cos(a_)*wid[i]+up*math.sin(a_)*wid[i]*flat)
        if i: F_.extend((n0+(i-1)*seg+k, n0+(i-1)*seg+(k+1) % seg, n0+i*seg+(k+1) % seg, n0+i*seg+k) for k in range(seg))
def brow_z(c, r, t): return c.z+r*(1.30+.24*math.sin(min(1, t*1.1)*math.pi*.62)-.30*max(0, t-.6)/.4)
for s, sg in (('l', 1), ('r', -1)):          # brows: thick inside, thin tail
    c, r = EYE[s]; vs = []; fs = []; K = 18
    for i in range(K+1):
        t = i/K; px = abs(c.x)-r*.86+t*r*2.05; pz = brow_z(c, r, t); w = r*.20*(1-.80*t**1.8)*(1-.35*max(0, .12-t)/.12)
        for q, lift in ((-1, .0006), (-.45, .0032), (.45, .0032), (1, .0006)): vs.append(on_face(px*sg, pz+q*w, lift)[0])
        if i: b0 = (i-1)*4; fs += [(b0+j, b0+j+1, b0+j+5, b0+j+4) if sg > 0 else (b0+j, b0+j+4, b0+j+5, b0+j+1) for j in range(3)]
    add_mesh('Brow_'+s, vs, fs, dark, sub=1)
for s, sg in (('l', 1), ('r', -1)):
    c, r = EYE[s]; V_ = []; F_ = []
    for i in range(46):
        t = (i/45)**.95*.93; px = abs(c.x)-r*.90+t*r*2.05; w = r*.21*(1-.80*t**1.8); q0 = random.uniform(-1, .5); L = r*random.uniform(.34, .5); lean = .75-1.0*t; pts = []; ns = []
        for k in range(6): u = k/5; p, n_ = on_face((px+L*u*(1-.35*lean))*sg, brow_z(c, r, t)+q0*w+L*u*lean*.55*(1-.5*u), .003); pts.append(p); ns.append(n_)
        lock(V_, F_, pts, ns, [r*.030*(1-(k/5)**2*.9) for k in range(6)], .8, 6)
    add_mesh('BrowHair_'+s, V_, F_, dark)
ez = (EYE['l'][0].z+EYE['r'][0].z)/2; er = EYE['l'][1]
vs = []; fs = []; K = 24; bz = ez+er*1.85          # crescent bindi, open side up
for i in range(K+1):
    a_ = math.radians(163+214*i/K); w = math.sin(math.pi*i/K); R = er*.30
    for rr in (R, R-er*.15*w): vs.append(on_face(rr*math.cos(a_), bz+rr*math.sin(a_), .0009)[0])
    if i: k_ = i*2; fs.append((k_-2, k_, k_+1, k_-1))
o = add_mesh('Bindi', vs, fs, red); m_ = o.modifiers.new('t', 'SOLIDIFY'); m_.thickness = .0009; m_.offset = 0
# nath on her left nostril
nose_z = co[body_g & (z > chin_z) & (ax < .01)]; tip = nose_z[np.argmin(nose_z[:, 1])]
np_ = on_face(tip[0]+er*.40, tip[2]-er*.02, 0)[0]
def ball(loc, r, mat, bone='head', name='Ball'):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=r, location=loc); o = bpy.context.object; o.name = name; o.data.materials.append(mat); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; bone_parent(o, bone); return o
R = er*.34; nc = np_+Vector((R*.45, -.003, -R*.70))
bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=er*.032, location=nc, rotation=(math.pi/2, 0, math.radians(18)), major_segments=40); o = bpy.context.object; o.name = 'Nath'; o.data.materials.append(gold); [setattr(p, 'use_smooth', True) for p in o.data.polygons]; bone_parent(o, 'head')
for i in range(7):
    a_ = math.radians(-150+i*38); ball(nc+Vector((R*math.cos(a_)*math.cos(.31), R*math.cos(a_)*math.sin(.31), R*math.sin(a_))), er*(.10 if i != 3 else .13), pearl if i != 3 else red, name='NathPearl')

# ---------------------------------------------------------------- hair
hc = co[body_g & (z > ez)]; top_z = hc[:, 2].max(); back_y = hc[:, 1].max(); half = ez
hairline = lambda px, py: None
front = co[body_g & (ax < .02) & (z > ez)][:, 1].min()
cy = (front+back_y)/2; depth = (back_y-front)/2
def hair_line(px, py):
    t = np.clip((py-front)/(back_y-front), 0, 1); px = np.abs(px)
    return ez+er*3.30-er*.85*smooth(px, .02, .075)*(1-smooth(t, .3, .5))-er*3.0*smooth(t, .16, .50)-er*3.0*smooth(t, .5, .85)
HK = body_g & (z > hair_line(x, y)-.034) & (ax < .2) & ~isin('ears') & (z > chin_z-.01)
def hair_puff(c):
    k = float(smooth(np.array(c.z-hair_line(np.array(c.x), np.array(c.y))), 0, .045)); part = math.exp(-(c.x/.005)**2)*(1 if c.y < cy+.03 else 0)
    up = max(0, min(1, (c.z-ez)/.09)); d_ = c.z-float(hair_line(np.array(c.x), np.array(c.y))); return -.006*(1-float(smooth(np.array(d_), -.012, .010)))+.0025*float(smooth(np.array(d_), -.004, .012))+k*(.013+.014*up-.017*part)
cap = piece('HairCap', HK, hairm, puff=hair_puff, thick=.0015, sub=2, smooth_it=0)
HC = Vector((0, cy, ez+er*.3)); capb = bvh_of(cap); skb = bvh_of(body); G_ = Vector((.030, back_y-.002, ez-er*1.2))
def scalp(d_, lift):
    d_ = d_.normalized(); hs = [h for h in (b_.ray_cast(HC+d_*.4, -d_, .4)[0] for b_ in (capb, skb)) if h]; R_ = max((h-HC).length for h in hs) if hs else .12; return HC+d_*(R_+lift)
def az(phi, el): p_, e_ = math.radians(phi), math.radians(el); return Vector((math.sin(p_)*math.cos(e_), -math.cos(p_)*math.cos(e_), math.sin(e_)))
gdir = (G_-HC).normalized(); hl_el = math.degrees(math.atan2(float(hair_line(np.array(0.), np.array(front)))-HC.z, cy-front))
NG, NP = 46, 30; guides = {}; gdirs = {}
def catmull(ctrl, u):
    a_ = min(len(ctrl)-2, int(u)); f_ = u-a_; p0, p1, p2, p3 = [ctrl[max(0, min(len(ctrl)-1, a_+q))] for q in (-1, 0, 1, 2)]
    return (.5*((2*p1)+(p2-p0)*f_+(2*p0-5*p1+4*p2-p3)*f_*f_+(3*p1-p0-3*p2+p3)*f_**3)).normalized()
for sg in (1, -1):
    G = np.zeros((NG, NP, 3)); D_ = np.zeros((NG, NP, 3))
    for i in range(NG):
        t = i/(NG-1); b_ = math.radians(hl_el+1+(133-hl_el)*t); st = Vector((.010*sg, -math.cos(b_), math.sin(b_))); md = az(72+64*t, 12+34*t); md.x *= sg
        ctrl = [st, (st*.5+md*.5+Vector((0, -.03*(1-t), .05*(1-t)))).normalized(), md.normalized(), (md.normalized()*.55+gdir*.6).normalized(), gdir]
        ds = [catmull(ctrl, k/(NP-1)*4) for k in range(NP)]; pts = [scalp(d_, .002+.010*math.sin(math.pi*min(1, k/(NP-1)*1.25))*(.45+.55*t)) for k, d_ in enumerate(ds)]
        for _ in range(4): pts = [pts[0]]+[(pts[k-1]+pts[k]*2+pts[k+1])/4 for k in range(1, NP-1)]+[pts[-1]]
        G[i] = [tuple(p) for p in pts]; D_[i] = [tuple(d_) for d_ in ds]
    guides[sg] = G; gdirs[sg] = D_
rng = np.random.default_rng(5); allp = []; allr = []; kk = np.linspace(0, 1, NP)
for sg in (1, -1):
    G, D_ = guides[sg], gdirs[sg]; M_ = 5200; t = np.concatenate([rng.random(M_-500)**1.05, rng.random(500)*.03]); u = t*(NG-1.001); g0 = u.astype(int); f_ = (u-g0)[:, None, None]
    P_ = G[g0]*(1-f_)+G[g0+1]*f_; Nn = D_[g0]
    LK = 17; ph = t*LK; cl = np.floor(ph); w = ph-cl                                                # soft locks: strands gather to the middle of their lock
    mid = np.clip((cl+.5)/LK, 0, 1)*(NG-1.001); m0 = mid.astype(int); mf = (mid-m0)[:, None, None]; C_ = G[m0]*(1-mf)+G[m0+1]*mf
    pull = (.30*np.sin(np.pi*np.clip(kk*1.1, 0, 1)))[None, :, None]; P_ = P_*(1-pull)+C_*pull
    bump = .0042*np.sin(np.pi*w)[:, None]*np.sin(np.pi*np.clip(kk+.08, 0, 1))[None]; wav = .0016*np.sin(kk[None]*rng.uniform(3, 8, (M_, 1))+rng.uniform(0, 6, (M_, 1)))*np.sin(np.pi*kk)[None]
    lay = rng.random((M_, 1))*.0022; fly = (rng.random((M_, 1)) < .035)*rng.uniform(.002, .008, (M_, 1))*np.sin(np.pi*kk)[None]
    P_ = P_+Nn*(bump+wav+lay+fly)[..., None]; P_ += rng.normal(0, .0008, (M_, 1, 3)); allp.append(P_); allr.append(np.where(fly.max(1) > 0, .00022, .00055)[:, None]*(1-.55*kk[None]**3))
    for x_, y_, L, out_ in ((.93, .30, .130, .012), (.97, .38, .100, .018), (.88, .22, .075, .005)):      # loose wisps by the cheek
        p0 = scalp(Vector((sg*x_, -.75+y_*.6, .55)), .004); jaw = skb.ray_cast(Vector((sg*.4, p0.y, p0.z-L*.6)), Vector((-sg, 0, 0)))[0]; xj = max(abs(jaw.x) if jaw else abs(p0.x), abs(p0.x)*.96); n_ = 26
        Q = np.array([(sg*(abs(p0.x)+(xj+.005-abs(p0.x))*S1(k, 0, .5)+out_*math.sin(k*math.pi*1.15)), p0.y-.014*math.sin(k*2.6)+.006*k, p0.z-L*k) for k in kk]); J = rng.normal(0, .0022, (n_, 1, 3))*(1-.5*kk[None, :, None]); allp.append(Q[None]+J); allr.append(np.full((n_, 1), .00038)*(1-.7*kk[None]))
def strands(name, P_, R_, mat, bone):
    c_ = bpy.data.hair_curves.new(name); c_.add_curves([P_.shape[1]]*P_.shape[0]); c_.attributes['position'].data.foreach_set('vector', P_.astype(np.float32).ravel())
    ra = c_.attributes.get('radius') or c_.attributes.new('radius', 'FLOAT', 'POINT'); ra.data.foreach_set('value', R_.astype(np.float32).ravel())
    c_.materials.append(mat); o = bpy.data.objects.new(name, c_); sc.collection.objects.link(o); bone_parent(o, bone); return o
strandm, nt, b = new_mat('strand'); n = N(nt); hi_ = n.node('ShaderNodeHairInfo'); n.link(n.mix(hi_.outputs['Random'], (.007, .0045, .004), (.040, .021, .013)), b.inputs['Base Color']); setp(b, rough=.38, spec=.55)
strands('HairStrands', np.concatenate(allp), np.concatenate(allr), strandm, 'head')
def tube(name, pts, radii, mat, bones, flat=1., seg=12, groove=0.):
    """skinned tube along pts; bones = [(name, t0, t1)] weights along its length"""
    vs = []; fs = []; prev = Vector((1, 0, 0)); n_ = len(pts); tt = []
    for i, p in enumerate(pts):
        d = (pts[min(i+1, n_-1)]-pts[max(i-1, 0)]).normalized(); u = (prev-d*prev.dot(d)).normalized(); prev = u; v = d.cross(u)
        for k in range(seg): a_ = math.tau*k/seg; rg = radii[i]*(1+groove*math.sin(a_*9+i*.22)); vs.append(p+u*math.cos(a_)*rg+v*math.sin(a_)*rg*flat); tt.append(i/(n_-1))
        if i: fs += [((i-1)*seg+k, (i-1)*seg+(k+1) % seg, i*seg+(k+1) % seg, i*seg+k) for k in range(seg)]
    fs += [tuple(range(seg))[::-1], tuple(range((n_-1)*seg, n_*seg))]
    o = add_mesh(name, vs, fs, mat, bone=None); o.parent = rig; hu = o.data.attributes.new('huv', 'FLOAT_VECTOR', 'POINT'); hu.data.foreach_set('vector', np.array([(math.cos(math.tau*k/seg)*1.0, math.sin(math.tau*k/seg)*1.0, i/(n_-1)*(4 if n_ > 50 else .5)+len(name)*3) for i in range(n_) for k in range(seg)], dtype=float).ravel())
    for bn, t0, t1 in bones: o.vertex_groups.new(name=bn)
    for i, t in enumerate(tt):
        w = [max(0, 1-abs((t-(a0+b0)/2)/max(1e-6, (b0-a0)))) for _, a0, b0 in bones]; S_ = sum(w) or 1
        for (bn, *_), ww in zip(bones, w):
            if ww: o.vertex_groups[bn].add([i], ww/S_, 'REPLACE')
    m = o.modifiers.new('arm', 'ARMATURE'); m.object = rig; return o
def spline(ctrl, n_):
    c = [Vector(p) for p in ctrl]; c = [c[0]*2-c[1]]+c+[c[-1]*2-c[-2]]; out = []; segs = len(c)-3
    for i in range(n_):
        t = i/(n_-1)*segs; k = min(int(t), segs-1); t -= k; p0, p1, p2, p3 = c[k:k+4]
        out.append(.5*((2*p1)+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    return out
sh = top                                     # shoulder height
# chest surface so the braid lies on the kurta
kb = BVHTree.FromObject(kurta, bpy.context.evaluated_depsgraph_get())
def chest(px, pz, lift):
    h = kb.ray_cast(Vector((px, -1, pz)), Vector((0, 1, 0)))[0]; return Vector((px, (h.y if h else -.12)-lift, pz))
path = spline([(.030, back_y-.005, ez-er*1.2), (.075, cy+.055, chin_z-.005), (.100, .000, sh-.018), (.106, -.052, sh-.040), chest(.104, sh-.10, .014), chest(.100, sh-.17, .018), chest(.092, sh-.25, .020), chest(.082, sh-.34, .030)], 130)
bones = [('head', -.12, .16), ('neck01', .12, .30), ('spine01', .26, .55), ('spine02', .5, .8), ('spine03', .75, 1.1)]
W = .027; prev = Vector((1, 0, 0)); frames = []
for i, p in enumerate(path):
    d = (path[min(i+1, 129)]-path[max(i-1, 0)]).normalized(); side = d.cross(Vector((0, -1, .15))).normalized(); frames.append((side, d.cross(side)))
for s in range(3):
    pts = []; rad = []
    for i, p in enumerate(path):
        t = i/129; ph = t*math.tau*4.6+s*math.tau/3; k = 1-.38*t; sd, up = frames[i]
        pts.append(p+sd*math.sin(ph)*W*.62*k+up*math.sin(2*ph)*W*.36*k); rad.append(W*.66*k*(.55 if i < 2 else 1))
    tube(f'Braid{s}', pts, rad, braidm, bones, flat=.8, seg=54, groove=.075)
end = path[-1]; tube('BraidTie', [end+Vector((0, 0, .008)), end, end-Vector((0, 0, .010))], [.0135, .0145, .0125], red, [('spine03', -1, 2)])
tail = [end+Vector((.002*math.sin(i), -.001*i, -.009*i)) for i in range(8)]; tube('BraidTail', tail, [.013, .017, .020, .020, .018, .014, .008, .001], braidm, [('spine03', -1, 2)], seg=54, groove=.10)
# marigold above her left ear
ear = co[grp['ears']]; el = ear[ear[:, 0] > 0]; fc = Vector((el[:, 0].max()-.012, el[:, 1].min()-.004, el[:, 2].max()-.004)); vs = []; fs = []; nrm = Vector((.75, -.62, .22)).normalized(); u = nrm.orthogonal().normalized(); v = nrm.cross(u)
for layer in range(6):
    n_ = 22-layer*2; rr = .040*(1-layer*.150); h = .003+layer*.0052
    for k in range(n_):
        a_ = math.tau*(k+layer*.5)/n_; dirr = u*math.cos(a_)+v*math.sin(a_); sidev = nrm.cross(dirr); w = rr*.23*random.uniform(.85, 1.15); L = rr*random.uniform(.9, 1.08); i0 = len(vs)
        vs += [fc+nrm*h-sidev*w*.45, fc+nrm*h+sidev*w*.45, fc+dirr*L*.75+nrm*(h+.004+.002*random.random())+sidev*w, fc+dirr*L*.75+nrm*(h+.004)-sidev*w, fc+dirr*L+nrm*(h+.001*random.uniform(-1, 3))]
        fs += [(i0, i0+1, i0+2, i0+3), (i0+3, i0+2, i0+4)]
o = add_mesh('Marigold', vs, fs, petal); m_ = o.modifiers.new('t', 'SOLIDIFY'); m_.thickness = .0012

# ---------------------------------------------------------------- sash knot and tails, sandals, bangles
sb = BVHTree.FromObject(sash, bpy.context.evaluated_depsgraph_get())
def front_of(px, pz): h = sb.ray_cast(Vector((px, -1, pz)), Vector((0, 1, 0)))[0]; return Vector((px, h.y if h else -.13, pz))
kn = front_of(.072, waist-.02)+Vector((0, -.012, 0))
o = ball(kn, .031, silk, 'spine05', 'Knot'); o.scale = (1.15, .75, .95)
for q in o.data.vertices: q.co *= 1+.11*math.sin(math.atan2(q.co.x, q.co.z)*7+q.co.y*40)
at = o.data.attributes.new('rest', 'FLOAT_VECTOR', 'POINT'); at.data.foreach_set('vector', np.array([tuple(q.co+kn) for q in o.data.vertices]).ravel())
sk = BVHTree.FromObject(skirt_o, bpy.context.evaluated_depsgraph_get())
def tailcloth(name, dx, L, w0, w1):
    vs = []; fs = []; A = 40; Bn = 40
    for i in range(Bn+1):
        t = i/Bn; pz = kn.z-.01-t*L; w = w0+(w1-w0)*t**.6
        for j in range(A+1):
            q = j/A-.5; px = kn.x+dx*t+q*w; h = sk.ray_cast(Vector((px, -1, pz)), Vector((0, 1, 0)))[0]; yy = (h.y if h else kn.y+.02)-.014-.008*math.sin(q*25+dx*40+1.6*math.sin(t*3))*(.45+t)
            vs.append(Vector((px, min(yy, kn.y+.035) if t < .1 else yy, pz-.012*abs(q)*t)))
        if i: fs += [((i-1)*(A+1)+j, (i-1)*(A+1)+j+1, i*(A+1)+j+1, i*(A+1)+j) for j in range(A)]
    o = add_mesh(name, vs, fs, silk, bone=None, sub=1); o.parent = rig
    for bn in ('spine05', 'upperleg01.L'): o.vertex_groups.new(name=bn)
    for i in range(len(vs)): t = (i//(A+1))/Bn; o.vertex_groups['spine05'].add([i], 1-.55*t, 'REPLACE'); o.vertex_groups['upperleg01.L'].add([i], .55*t, 'REPLACE')
    m = o.modifiers.new('arm', 'ARMATURE'); m.object = rig; m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .002
tailcloth('SashTail1', .030, .33, .030, .125); tailcloth('SashTail2', -.026, .25, .028, .100)
feet = co[body_g & (z < .10)]
for s, sg in (('L', 1), ('R', -1)):
    f = feet[feet[:, 0]*sg > 0]; mn, mx = f.min(0), f.max(0); vs = []; fs = []; K = 40; ctr = (mn+mx)/2; P = f[:, :2]
    # sole outline = convex hull of the foot, pushed out a little
    from mathutils.geometry import convex_hull_2d
    H = [P[i] for i in convex_hull_2d([Vector(p) for p in P])]; H = [Vector(h)+(Vector(h)-Vector(ctr[:2])).normalized()*.006 for h in H]; n_ = len(H)
    floor_z = mn[2]
    vs = [Vector((h.x, h.y, zz)) for zz in (floor_z-.012, floor_z+.002) for h in H]; fs = [tuple(range(n_))[::-1], tuple(range(n_, 2*n_))]+[(i, (i+1) % n_, n_+(i+1) % n_, n_+i) for i in range(n_)]
    o = add_mesh('Sole_'+s, vs, fs, leather, 'foot.'+s, smooth_=False); m_ = o.modifiers.new('b', 'BEVEL'); m_.width = .003; m_.segments = 2
    fb = BVHTree.FromObject(body, bpy.context.evaluated_depsgraph_get()); Ln = mx[1]-mn[1]
    for frac, wdt in ((.34, .017), (.44, .012)):          # two straps over the instep
        pts = []; yy = mn[1]+Ln*frac
        for i in range(17):
            px = mn[0]-.004+(mx[0]-mn[0]+.008)*i/16; h = fb.ray_cast(Vector((px, yy, .3)), Vector((0, 0, -1)))[0]; zz = (h.z if h and h.z < .13 else floor_z)+.003; pts.append(Vector((px, yy, max(zz, floor_z))))
        tube(f'Strap_{s}{frac}', pts, [wdt*.5]*17, leather, [('foot.'+s, -1, 2)], flat=.28 if True else 1)
sc['notes'] = 'Ambika, built by character.py'
human.hide_render = human.hide_viewport = True; bpy.data.objects.remove(human, do_unlink=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE, 'ambika_c.blend'))
print('P saved', len(bpy.data.objects), 'eye', EYE, 'waist', waist, 'top', top, 'height', top_z)
