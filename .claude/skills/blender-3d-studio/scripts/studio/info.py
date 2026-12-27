"""Explaining: labels that always stay readable and inside the safe picture, titles, arrows, highlights, counters."""
import bpy, math
from mathutils import Vector, Quaternion, Matrix
from .core import sound, P, F, LATE, link, col, fast_curve, show, keyp, key, tree, flat
from .mats import M
from .shape import text, mesh, plate, tube, box, lathe, _mat
from . import camera
ITEMS, WARN = [], []
def _rounded(w, h, r, mat):
    pts = []
    for cx, cy, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)): pts += [(cx+r*math.cos(math.radians(a0+a)), cy+r*math.sin(math.radians(a0+a)), 0) for a in range(0, 91, 15)]
    return mesh(pts, [tuple(range(len(pts)))], mat, 'panel', False)
def label(s, target=None, t0=0, t1=None, dx=.0, dy=.12, size=.034, color='#ffffff', panel='#0d1b26', line=True, x=None, y=None, pop=True):
    """Words that point at a thing. target: object or point. dx, dy: how far from it, as a part of the picture. size: letter height as a part of picture height. Without a target give x, y (0..1) for a title."""
    o = text(s, 1., M('glow', color, emit=2.2), depth=.02, bev=0); o['nofit'] = 1; p = None
    if panel: p = _rounded(o['w']+.75, o['h']+.55, .28, M('glow', panel, emit=.9)); p['nofit'] = 1
    else: p = o.copy(); p.data = o.data.copy(); link(p); p.data.transform(Matrix.Translation((.045, -.055, 0))); p.data.materials.clear(); p.data.materials.append(M('glow', '#0a0f14', emit=.6)); p['nofit'] = 1        # a dark edge keeps bare words readable on a bright sky
    l = mesh([(-.5, 0, 0), (.5, 0, 0), (.5, 1, 0), (-.5, 1, 0)], [(0, 1, 2, 3)], M('glow', color, emit=1.1), 'line', False) if line and target is not None else None; d = lathe([(1, 0), (1, .05)], M('glow', color, emit=1.3), seg=24) if l else None
    for q in (l, d): (q.__setitem__('nofit', 1) if q else None)
    ITEMS.append(dict(o=o, p=p, l=l, d=d, target=target, t0=t0, t1=t1 or P.end, dx=dx, dy=dy, size=size*(P.w/P.h*1.0 if P.h > P.w else 1)*(1.35 if P.h > P.w else 1), x=x, y=y, s=s, pop=pop)); (sound('tik', t0, .5) if pop and t0 > .3 and size < .06 else None); return o
def title(s, t0=0, t1=None, y=.80, size=.06, color='#ffffff', panel=None): return label(s, None, t0, t1, size=size, color=color, panel=panel, line=False, x=.5, y=y)
def _safe(x, y, w, h):
    """Keep inside: 9:16 leaves the caption zone and the buttons on the right free."""
    lo, hi = (.25, .90) if P.h > P.w else (.16, .94); y = min(max(y, lo+h/2), hi-h/2); r = .79 if P.h > P.w and y-h/2 < .54 else .95; return min(max(x, .05+w/2), r-w/2), y
def _bake():
    sc = P.sc
    for it in ITEMS:
        f0, f1 = F(it['t0']), min(F(it['t1']), sc.frame_end+1); fr = [f for f in range(f0, f1) if f in P.cam]; tg = it['target']; mv = isinstance(tg, bpy.types.Object); K = {k: ([], [], []) for k in 'opld'}; o = it['o']; W, H = o['w'], o['h']; out = 0
        if not fr: WARN.append('label outside the shots: '+it['s']); continue
        smooth = None
        for f in fr:
            pos, q, lens = P.cam[f]; half = 18/lens; hx, hy = (half*P.w/P.h, half) if P.h > P.w else (half, half*P.h/P.w); k = min(1, (f-f0+1)/6) if it['pop'] else 1; k = 1+.7*(k-1)**3+1.7*(k-1)**2*.0 if k < 1 else 1
            if tg is not None:
                if mv: sc.frame_set(f)
                w = sum((tg.matrix_world @ Vector(c) for c in tg.bound_box), Vector())/8 if mv and tg.type != 'EMPTY' else tg.matrix_world.translation.copy() if mv else Vector(tg); sx, sy, z = camera.on_screen(w, f)
                if not (0 < sx < 1 and 0 < sy < 1 and z > 0): out += 1
                lx, ly = sx+it['dx'], sy+it['dy']
            else: w = None; lx, ly, z = it['x'], it['y'], 1e9
            foc = bpy.data.cameras['Cam'].animation_data.action; z = min(z, _focus(f))*.90; u = it['size']*2*hy*z; m = .95*2*hx*z*(.78 if P.h > P.w and ly < .54 else .92); u = min(u, m/(W+.75)); w_, h_ = (W+.75)*u/(2*hx*z), (H+.55)*u/(2*hy*z); lx, ly = _safe(lx, ly, w_, h_); smooth = (lx, ly) if smooth is None else (smooth[0]*.7+lx*.3, smooth[1]*.7+ly*.3); lx, ly = smooth
            def world(x, y, zz): return pos+q @ Vector(((x-.5)*2*hx*zz, (y-.5)*2*hy*zz, -zz))
            c = world(lx, ly, z); [K['o'][i].append(v) for i, v in enumerate((c, q, (u*k,)*3))]
            if it['p']: [K['p'][i].append(v) for i, v in enumerate((world(lx, ly, z*1.004), q, (u*k,)*3))]
            if it['l']:
                e = 1 if ly >= sy else -1; a, b = world(lx, ly-e*h_/2, z*1.002), world(sx, sy, z*1.002); v = (b-a)*(k if k < 1 else 1); y = v.normalized() if v.length > 1e-6 else Vector((0, 1, 0)); n = q @ Vector((0, 0, 1)); x = y.cross(n).normalized(); rq = Matrix((x, y, x.cross(y))).transposed().to_quaternion(); [K['l'][i].append(vv) for i, vv in enumerate((a, rq, (u*.07, max(1e-5, v.length), 1)))]; [K['d'][i].append(vv) for i, vv in enumerate((b, q, (u*.17*k,)*3))]
        for n, (T, Q, S) in K.items():
            ob = it[n]
            if not ob or not T: continue
            ob.rotation_mode = 'QUATERNION'; prev = None
            for i, qq in enumerate(Q): qq = qq.copy(); (qq.negate() if prev and qq.dot(prev) < 0 else None); Q[i] = prev = qq
            for i in range(3): fast_curve(ob, 'location', i, fr, [v[i] for v in T], P.hold); fast_curve(ob, 'scale', i, fr, [v[i] for v in S], P.hold)
            for i in range(4): fast_curve(ob, 'rotation_quaternion', i, fr, [v[i] for v in Q], P.hold)
            for f, v in ((1, f0 > 1), (f0, False), (f1, f1 <= sc.frame_end)): ob.hide_render = v; ob.keyframe_insert('hide_render', frame=f)
            ob.visible_shadow = False
        if out > len(fr)*.3: WARN.append(f'label "{it["s"]}" points at something outside the picture for {out} of {len(fr)} frames')
def _focus(f):
    from .core import curves
    c = next(c for c in curves(bpy.data.cameras['Cam'].animation_data.action) if c.data_path == 'dof.focus_distance'); return c.evaluate(f)
def arrow(a, b, r=.02, mat=None, t=None, dur=.6, bow=0.):
    """3D arrow from a to b, may grow at time t. bow bends it upwards."""
    a, b = Vector(a), Vector(b); m = _mat(mat or M('glow', '#ffcf3f', emit=1.6)); d = (b-a).length; c = (a+b)/2+Vector((0, 0, bow*d)); e = b+(c-b).normalized()*r*4; q = tube([a, c, e] if bow else [a, a.lerp(e, .5), e], r, m, 'arrow', to_mesh=False); h = lathe([(r*2.6, 0), (.0001, r*6)], m, seg=24); h.location = e; h.rotation_mode = 'QUATERNION'; h.rotation_quaternion = (b-c).to_track_quat('Z', 'Y')
    if t is not None: from .motion import draw_on; draw_on(q, t, t+dur); show(h, t+dur*.95)
    return [q, h]
def dots(pts, n=30, r=.03, mat=None, t0=None, t1=None):
    """Dotted path; the dots appear one after another between t0 and t1."""
    from .motion import smooth_path
    l = smooth_path(pts); m = _mat(mat or M('glow', '#ffcf3f', emit=1.6)); out = []; s = lathe([(.001, -r), (r*.7, -r*.7), (r, 0), (r*.7, r*.7), (.001, r)], m, seg=12); s.hide_render = True; s['nofit'] = 1
    for i in range(n):
        o = s.copy(); o.hide_render = False; link(o); o.location = l[int(i/(n-1)*(len(l)-1))]; out.append(o)
        if t0 is not None: show(o, t0+(t1-t0)*i/n)
    return out
def highlight(o, t0, t1, color='#ffcf3f', grow=.012, emit=1.2, alpha=.30):
    """A glowing skin over one part while it is being explained."""
    for x in tree(o):
        if x.type != 'MESH' or x.hide_render: continue
        s = x.copy(); s.data = x.data.copy(); link(s); s.animation_data_clear(); s.parent = x; s.matrix_parent_inverse = Matrix(); s.location = (0, 0, 0); s.rotation_mode = 'XYZ'; s.rotation_euler = (0, 0, 0); s.scale = (1, 1, 1); s['nofit'] = 1; s.data.materials.clear(); s.data.materials.append(M('holo', color, emit=emit, alpha=alpha)); d = s.modifiers.new('grow', 'DISPLACE'); d.strength = grow*max(x.dimensions); d.mid_level = 0; s.visible_shadow = False; show(s, t0, t1)
def counter(a, b, t0, t1, unit='', x=.5, y=.75, size=.07, steps=20, color='#ffffff', fmt='{:,.0f}'):
    """A number that runs from a to b and stays."""
    u = 0
    for i in range(steps+1): v = a+(b-a)*(1-(1-i/steps)**2); label(fmt.format(v)+unit, None, t0+(t1-t0)*i/steps, t0+(t1-t0)*(i+1)/steps if i < steps else P.end, size=size, color=color, panel=None, line=False, x=x, y=y, pop=i == steps)
