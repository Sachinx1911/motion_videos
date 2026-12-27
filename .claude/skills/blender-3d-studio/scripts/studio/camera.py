"""The camera frames things by itself. shot(t0, t1, look=hero, az=30, el=10, move='push') works for a watch and for a mountain, in 9:16 and 16:9."""
import bpy, math
from mathutils import Vector, Matrix, Quaternion, noise
from .core import P, F, R, link, flat, bounds, fast_curve
SHOTS, WARN = [], []
MOVES = {'static': {}, 'push': dict(dist=.80), 'pull': dict(dist=1.28), 'orbit': dict(az=32), 'orbit_left': dict(az=-32), 'crane_up': dict(el=16), 'crane_down': dict(el=-14), 'slide': dict(side=.22), 'slide_left': dict(side=-.22), 'reveal': dict(dist=1.5, el=10), 'dive': dict(dist=.45, el=-12)}
def shot(t0, t1, look, az=25, el=8, move='push', amount=1., lens=50, fill=.72, dist=None, up=0., side=0., fstop=4., follow=False, ease='soft', hand=0., roll=0., focus=None, to=None):
    """One shot, hard cut at t0. look: object, list, or point. az: camera round the subject in degrees (0 = front, 90 = its left side), el: height angle.
    fill: part of the safe picture the subject takes. dist (metres) replaces the automatic framing. up / side: aim shift in subject sizes. follow: the camera travels with the object.
    lens 24 wide, 35 place, 50 normal, 85 face. fstop small = blurred background. hand: hand-held shake .3 light, 1 strong. to=dict(az=, el=, dist=, lens=) for a free end position."""
    SHOTS.append(dict(t0=t0, t1=t1, look=look, az=az, el=el, move=move, amount=amount, lens=lens, fill=fill, dist=dist, up=up, side=side, fstop=fstop, follow=follow, ease=ease, hand=hand, roll=roll, focus=focus, to=to))
def _dir(az, el): a, e = math.radians(az), math.radians(max(-89, min(89, el))); return Vector((math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)))
def _pts(look): return [Vector(look)] if not isinstance(look, bpy.types.Object) and isinstance(look[0], (int, float)) else bounds(look)
def _rot(d): return (-d).to_track_quat('-Z', 'Y')
def fit(pts, az, el, lens, fill=.72):
    """Distance at which all points fit in the picture (captions zone kept free in tall pictures)."""
    long = 18/lens; tx, ty = (long*P.w/P.h, long) if P.h > P.w else (long, long*P.h/P.w); ty *= .78 if P.h > P.w else .88; c = (Vector([min(p[i] for p in pts) for i in range(3)])+Vector([max(p[i] for p in pts) for i in range(3)]))/2; d = _dir(az, el); m = _rot(d).inverted().to_matrix(); best = .01
    for p in pts: q = m @ (p-c); best = max(best, abs(q.x)/(tx*fill)+q.z, abs(q.y)/(ty*fill)+q.z)
    return c, best
S1 = {'soft': lambda u: u*u*(3-2*u), 'linear': lambda u: u, 'in': lambda u: u*u, 'out': lambda u: 1-(1-u)**2, 'smooth': lambda u: u*u*u*(u*(6*u-15)+10)}
def _grown(s, f0, f1):
    """A thing that opens, grows or jumps during the shot stays in the picture; a thing that travels away does not count."""
    a = _pts(s['look']); span = lambda p: (Vector([max(q[i] for q in p) for i in range(3)])-Vector([min(q[i] for q in p) for i in range(3)])).length
    if len(a) < 2: return a
    o = next(x for x in flat(s['look']) if isinstance(x, bpy.types.Object))
    while o.parent: o = o.parent
    P.sc.frame_set(f1); q = o.matrix_world.translation.copy(); P.sc.frame_set(f0)
    if (q-o.matrix_world.translation).length > .2*span(a): return a
    b = list(a)
    for u in (.35, .7, 1): P.sc.frame_set(int(f0+(f1-f0)*u)); b += _pts(s['look'])
    P.sc.frame_set(f0); return b if span(b) < 2.6*span(a) else a
def _titled(s):
    """Words at the top during this shot: the subject gets smaller and moves down to leave them room."""
    from . import info; return s['dist'] is None and any(i['target'] is None and i['y'] > .7 and min(i['t1'], s['t1'])-max(i['t0'], s['t0']) > .3 for i in info.ITEMS)
def _bake():
    sc = P.sc
    if not SHOTS: WARN.append('no shot() in the scene'); return []
    cd = bpy.data.cameras.new('Cam'); cam = link(bpy.data.objects.new('Cam', cd)); sc.camera = cam; cam.rotation_mode = 'QUATERNION'; cd.dof.use_dof = True; fr, T, Q, LE, FD, FS = [], [], [], [], [], []; out = []; near, farr = 1e9, 0; last = None
    for i, s in enumerate(sorted(SHOTS, key=lambda s: s['t0'])):
        f0, f1 = F(s['t0']), min(F(s['t1'])-1, sc.frame_end); sc.frame_set(f0); pts = _pts(s['look']) if s['follow'] else _grown(s, f0, f1); c0, d0 = fit(pts, s['az'], s['el'], s['lens'], s['fill']*(.84 if (ttl := _titled(s)) else 1)); d0 = s['dist'] or d0; size = max((p-c0).length for p in pts) or d0*.2; a = s['amount']; mv = {k: (1+(v-1)*a if k == 'dist' else v*a) for k, v in MOVES[s['move']].items()}; e = s['to'] or {}; az1 = e.get('az', s['az']+mv.get('az', 0)); el1 = e.get('el', s['el']+mv.get('el', 0)); d1 = e.get('dist', d0*mv.get('dist', 1)); l1 = e.get('lens', s['lens']); ob = s['look'] if isinstance(s['look'], bpy.types.Object) else flat(s['look'])[0] if isinstance(flat(s['look'])[0], bpy.types.Object) else None; base = ob.matrix_world.translation.copy() if ob else None
        if s['move'] == 'reveal': d0, d1 = d0*.55, d0
        for f in range(f0, f1+1):
            u = S1[s['ease']]((f-f0)/max(1, f1-f0)); az, el, d = s['az']+(az1-s['az'])*u, s['el']+(el1-s['el'])*u, d0*(d1/d0)**u; v = _dir(az, el); q = _rot(v); c = c0
            if s['follow'] and ob: sc.frame_set(f); c = c0+ob.matrix_world.translation-base
            aim = c+q @ Vector((s['side']*size+mv.get('side', 0)*size*(u-.5)*2, s['up']*size+d*18/s['lens']*((-.05 if P.h > P.w else 0)+(.075*(1 if P.h > P.w else P.h/P.w) if ttl else 0)), 0)); pos = aim+v*d
            if s['hand']: t = f/P.fps; h = s['hand']; q = q @ Quaternion((1, .006*h*noise.noise((t*1.1, i, 0)), .006*h*noise.noise((t*.9, i, 9)), .004*h*noise.noise((t*.7, i, 5))))
            if s['roll']: q = q @ Quaternion((0, 0, 1), math.radians(s['roll']))
            if last and q.dot(last) < 0: q.negate()
            last = q.copy(); fo = s['focus'].matrix_world.translation if isinstance(s['focus'], bpy.types.Object) else Vector(s['focus']) if s['focus'] else None; fd = (fo-pos).length if fo else max(d*.2, d-size*.45)
            fr.append(f); T.append(pos); Q.append(q.copy()); LE.append(s['lens']+(l1-s['lens'])*u); FD.append(fd); FS.append(s['fstop']); near, farr = min(near, d-size), max(farr, d+size)
        out.append(dict(t0=s['t0'], t1=s['t1'], frames=[f0, f1], az=s['az'], lens=s['lens'], dist=round(d0, 2)))
    H = P.hold = {o['frames'][1] for o in out}
    for k in range(3): fast_curve(cam, 'location', k, fr, [p[k] for p in T], H)
    for k in range(4): fast_curve(cam, 'rotation_quaternion', k, fr, [q[k] for q in Q], H)
    fast_curve(cd, 'lens', 0, fr, LE, H); fast_curve(cd, 'dof.focus_distance', 0, fr, FD, H); fast_curve(cd, 'dof.aperture_fstop', 0, fr, FS, H)
    cd.clip_start = max(.005, near*.05); cd.clip_end = max(farr*400, 2000); P.far = getattr(P, 'far', None) or (farr*1.5, farr*42); P.cam = {f: (p, q, l) for f, p, q, l in zip(fr, T, Q, LE)}; ss = [(o['t0'], o['t1']) for o in out]; _clear(out)
    for (a, b), (c, d) in zip(ss, ss[1:]):
        if abs(b-c) > .02: WARN.append(f'gap or overlap between shots at {b} s and {c} s')
    if ss[-1][1] < P.end-.02: WARN.append(f'no camera after {ss[-1][1]} s')
    return out
def _clear(out):
    """Warn when something stands between the camera and what it looks at, or the camera is inside a thing or under the ground."""
    sc = P.sc; hidden = [o for o in sc.objects if o.hide_render and not o.hide_viewport]
    for o, s in zip(out, sorted(SHOTS, key=lambda s: s['t0'])):
        n = 0; who = {}
        for u in (.1, .5, .9):
            f = int(o['frames'][0]+(o['frames'][1]-o['frames'][0])*u); sc.frame_set(f); hid = {x for x in sc.objects if x.hide_render or x.get('nofit') and x.type == 'MESH' and any(m and m.get('alpha') for m in x.data.materials)}; mine = {q for x in flat(s['look']) if isinstance(x, bpy.types.Object) for q in [x]+list(x.children_recursive)}; pos, q, l = P.cam[f]; dg = bpy.context.evaluated_depsgraph_get(); far_ = max(.1, o['dist']*(1 if mine else .75)); hits = {}
            for dx, dy in ((0, 0), (.25, 0), (-.25, 0), (0, .2), (0, -.2)):
                k = 18/l; d = q @ Vector((dx*2*k*P.w/max(P.w, P.h), dy*2*k*P.h/max(P.w, P.h), -1)).normalized(); a, t = pos.copy(), 0
                for _ in range(6):
                    ok, p, nn, _i, ob, _m = sc.ray_cast(dg, a, d, distance=max(.01, far_*.8-t))
                    if not ok or ob in mine: break
                    if ob not in hid: hits[ob.name] = hits.get(ob.name, 0)+1; break
                    a = p+d*.01; t = (a-pos).length
            for k_, v in hits.items():
                if v >= 3: who[k_] = who.get(k_, 0)+1
        from .people import WHO as folk
        for nm, p in folk.items():
            bad = 0
            for u in (.1, .5, .9):
                f = int(o['frames'][0]+(o['frames'][1]-o['frames'][0])*u); sc.frame_set(f); m = p.arm.matrix_world; b = m.translation; x, y, z = on_screen(b+Vector((0, 0, p.height*.5)), f); hx, hy, hz = on_screen(b+Vector((0, 0, p.height*.97)), f); bad += z > 0 and .06 < x < .94 and .0 < y < 1 and hy > 1.01
            if bad > 1: WARN.append(f'shot {o["t0"]}-{o["t1"]} s: the head of {nm} is cut off by the picture edge')
        for k_, v in who.items(): WARN.append(f'shot {o["t0"]}-{o["t1"]} s: "{k_}" stands in front of the camera (or the camera is inside it)')
def on_screen(p, f):
    """Where a point is in the picture: x, y from 0 to 1 (0,0 = bottom left) and distance."""
    pos, q, l = P.cam[f]; v = q.inverted() @ (Vector(p)-pos); z = -v.z; k = l/18/max(1e-6, z); s = max(P.w, P.h); return .5+v.x*k*s/P.w/2, .5+v.y*k*s/P.h/2, z
