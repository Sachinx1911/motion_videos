"""Project, time, keys, saving. Everything is in seconds and metres. People and machines face -Y (towards the camera at az 0)."""
import bpy, json, math, os, random, sys
from mathutils import Vector, Matrix, Quaternion, Euler, noise
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SIZES = {'9:16': (1080, 1920), '16:9': (1920, 1080), '1:1': (1080, 1080), '4:5': (1080, 1350), '21:9': (2560, 1080)}
EASE = {'linear': ('LINEAR', 'AUTO'), 'hold': ('CONSTANT', 'AUTO'), 'smooth': ('CUBIC', 'EASE_IN_OUT'), 'soft': ('SINE', 'EASE_IN_OUT'), 'in': ('CUBIC', 'EASE_IN'), 'out': ('CUBIC', 'EASE_OUT'),
        'back': ('BACK', 'EASE_OUT'), 'bounce': ('BOUNCE', 'EASE_OUT'), 'elastic': ('ELASTIC', 'EASE_OUT'), 'expo': ('EXPO', 'EASE_OUT')}
R = random.Random(7); KEYS = {}; LATE = []; SOUNDS = []                                   # LATE: work done inside finish(), after people have moved
class P: lang = os.environ.get('LANG3D', 'mr'); fps = 30; end = 5.; out = ''; aspect = '9:16'; w = 1080; h = 1920; sc = None; haze = None; grade = {}; exposure = 0.; look = 'AgX - Medium High Contrast'; mood_bed = 'warm'; hold = ()
def project(seconds, aspect='9:16', fps=30, out=None, seed=7):
    """Empty file. Shape, length and frame rate are decided here once for the whole video."""
    bpy.ops.wm.read_factory_settings(use_empty=True); P.sc = sc = bpy.context.scene; P.fps, P.end, P.aspect = fps, seconds, aspect; P.w, P.h = SIZES[aspect]; R.seed(seed)
    P.out = os.path.abspath(out or (sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else 'out')); os.makedirs(P.out, exist_ok=True)
    r = sc.render; r.fps = fps; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y = P.w, P.h; sc.frame_start, sc.frame_end = 1, int(round(seconds*fps)); return sc
def sound(name, t, gain=1., dur=None):
    """Note a sound for make.py sound. Tools add their own (explosion, trail, waves, pop, drop, walk, rain, sea). Names: scripts/sound.py EFFECTS."""
    SOUNDS.append(dict(name=name, t=round(max(0, t), 3), gain=gain, dur=dur))
def bed(kind): """Background music: tech tense playful warm epic calm none."""; P.bed = kind
def T(mr=None, hi=None, en=None, **more):
    """The same words in every language: T('रडार', 'रडार', 'Radar'). make.py build scene.py --lang en picks one; a missing one falls back."""
    d = dict(mr=mr, hi=hi, en=en, **more); return d.get(P.lang) or mr or hi or en
def F(t): return int(round(t*P.fps))+1
def col(c):
    """'#d35400' or an (r, g, b) of 0..1 screen colours -> the linear colours Blender works with."""
    if isinstance(c, str): c = c.lstrip('#'); c = [int(c[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c[:3])
def link(o): P.sc.collection.objects.link(o); return o
def empty(loc=(0, 0, 0), name='grp'): o = link(bpy.data.objects.new(name, None)); o.location = loc; return o
def group(parts, loc=(0, 0, 0), name='grp'):
    """One handle for many parts: move, turn or show the handle and all parts follow."""
    g = empty(loc, name); bpy.context.view_layer.update()
    for o in flat(parts):
        if o.parent is None: o.parent = g; o.matrix_parent_inverse = g.matrix_world.inverted()
    return g
def flat(x): return [q for y in x for q in flat(y)] if isinstance(x, (list, tuple)) else [x]
def tree(o): return [q for x in flat(o) for q in [x]+list(x.children_recursive)]
def copy(o, loc=None, rot=None, scale=None):
    """Light copy that shares its mesh, with all its children."""
    m = {}
    for x in tree(o): c = x.copy(); P.sc.collection.objects.link(c); m[x] = c
    for x, c in m.items():
        if x.parent in m: c.parent = m[x.parent]; c.matrix_parent_inverse = x.matrix_parent_inverse.copy()
    c = m[o]
    if loc is not None: c.location = loc
    if rot is not None: c.rotation_euler = [math.radians(a) for a in rot]
    if scale is not None: c.scale = (scale,)*3 if isinstance(scale, (int, float)) else scale
    return c
# ------------------------------------------------------------------ keys
def keyp(owner, prop, t, value, ease='smooth', index=-1):
    """Key any property. ease = how it leaves this key towards the next one."""
    if index >= 0: getattr(owner, prop)[index] = value
    else: setattr(owner, prop, value)
    f = F(t); owner.keyframe_insert(prop, frame=f, index=index); q = owner.id_data; pa = owner.path_from_id(prop) if owner is not q else prop; KEYS.setdefault((q, pa), {})[f] = ease
def key(o, t, loc=None, rot=None, scale=None, ease='smooth'):
    """rot in degrees."""
    if loc is not None: keyp(o, 'location', t, loc, ease)
    if rot is not None: keyp(o, 'rotation_euler', t, [math.radians(a) for a in rot], ease)
    if scale is not None: keyp(o, 'scale', t, (scale,)*3 if isinstance(scale, (int, float)) else scale, ease)
def show(o, t0=None, t1=None):
    """Visible only from t0 to t1 (None = from the start / to the end)."""
    for x in tree(o):
        if t0: keyp(x, 'hide_render', 0, True, 'hold'); keyp(x, 'hide_render', t0, False, 'hold')
        if t1: (None if t0 else keyp(x, 'hide_render', 0, False, 'hold')); keyp(x, 'hide_render', t1, True, 'hold')
def curves(act): return [c for l in act.layers for st in l.strips for b in st.channelbags for c in b.fcurves]
def _ease():
    by = {}
    for (q, pa), ks in KEYS.items(): by.setdefault(q, {})[pa] = ks
    for q, paths in by.items():
        if not (q.animation_data and q.animation_data.action): continue
        for c in curves(q.animation_data.action):
            ks = paths.get(c.data_path)
            for k in c.keyframe_points if ks else []:
                m = ks.get(int(round(k.co.x)))
                if m: k.interpolation, k.easing = EASE[m]; k.period = 10
def fast_curve(o, path, index, frames, values, hold=()):
    """Write many keys at once. hold: frames that jump to the next one (cuts), so motion blur does not smear them."""
    ad = o.animation_data or o.animation_data_create()
    if not ad.action: ad.action = bpy.data.actions.new(o.name)
    a = ad.action
    if not ad.action_slot: ad.action_slot = a.slots[0] if a.slots else a.slots.new(o.id_type, o.name)
    ly = a.layers[0] if a.layers else a.layers.new('a'); st = ly.strips[0] if ly.strips else ly.strips.new(type='KEYFRAME'); bag = st.channelbag(ad.action_slot, ensure=True); c = bag.fcurves.find(path, index=index)
    if c: bag.fcurves.remove(c)
    c = bag.fcurves.new(path, index=index); c.keyframe_points.add(len(frames)); c.keyframe_points.foreach_set('co', [x for p in zip(map(float, frames), map(float, values)) for x in p]); c.keyframe_points.foreach_set('interpolation', [0 if f in hold else 1 for f in frames]); c.update(); return c
def bounds(objs, dg=None):
    """World corners of objects as they are now, with modifiers."""
    dg = dg or bpy.context.evaluated_depsgraph_get(); out = []
    for o in tree(objs):
        if o.type in ('MESH', 'CURVE', 'FONT') and not o.get('nofit'): e = o.evaluated_get(dg); out += [e.matrix_world @ Vector(c) for c in e.bound_box]
    return out or [x.matrix_world.translation.copy() for x in flat(objs)]
def finish(name=None):
    """People, camera, labels, picture finish, save. Writes out/<name>.blend and out/shots.json for make.py."""
    from . import camera, people, info, light
    name = name or os.environ.get('SCENE', 'scene'); sc = P.sc
    people._bake(); _ease(); [fn() for fn in LATE]; cuts = camera._bake(); info._bake(); light._finish(); sc.frame_set(1); warn = []
    for o in sc.objects:
        if o.type == 'MESH' and not o.hide_render and o.data.polygons and not [m for m in o.data.materials if m]: warn.append('no material: '+o.name)
    n = sum(len(o.data.polygons) for o in sc.objects if o.type == 'MESH')
    if not any(o.type == 'LIGHT' for o in sc.objects): warn.append('no light in the scene')
    warn += camera.WARN+info.WARN; json.dump(dict(end=P.end, fps=P.fps, aspect=P.aspect, shots=cuts, faces=n, bed=getattr(P, 'bed', None) or P.mood_bed, sounds=sorted(SOUNDS, key=lambda s: s['t']), warnings=warn), open(os.path.join(P.out, 'shots.json'), 'w'), indent=1)
    p = os.path.join(P.out, name+'.blend'); bpy.ops.wm.save_as_mainfile(filepath=p); print(f'BUILD DONE {p}  faces {n:,}  shots {len(cuts)}'); [print('CHECK', w) for w in warn]
