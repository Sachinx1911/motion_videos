"""Cartoon and story people from a few words. person('Asha', height=1.1, age='child', top='#1d8f86') walks, talks, sits, shows feelings.
Movement: 43 free CC0 clips by Quaternius + our own layer for head, eyes, arms, mouth. Faces look towards -Y at yaw 0."""
import bpy, bmesh, math, os, wave, numpy as np
from mathutils import Vector, Quaternion, Matrix, Euler
from mathutils.bvhtree import BVHTree
from .core import sound, P, F, R, ROOT, KEYS, link, key, keyp, flat, fast_curve, col
from .mats import M
from . import shape
WARN = []; WHO = {}; SRC = None; CLIPS = {}; SAMP = {}
KEEP = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'Head']+[b+'_'+s for s in 'lr' for b in ('clavicle', 'upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot')]
HEAD = dict(child=(.255, .62), teen=(.225, .76), adult=(.205, .86), old=(.205, .80), hero=(.180, 1.0))   # head radius, leg length (skeleton units, about 1.75 high)
class Person: pass
def _load():
    global SRC
    if SRC and SRC.name in bpy.data.objects: return
    o0, a0 = set(bpy.data.objects), set(bpy.data.actions); bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'assets', 'UAL1_Standard.glb')); new = [o for o in bpy.data.objects if o not in o0]; SRC = next(o for o in new if o.type == 'ARMATURE'); CLIPS.clear(); SAMP.clear()
    for a in bpy.data.actions:
        if a not in a0: CLIPS[a.name] = a; a.use_fake_user = True
    [bpy.data.objects.remove(o) for o in new if o is not SRC]; [SRC.animation_data.nla_tracks.remove(t) for t in list(SRC.animation_data.nla_tracks)]; SRC.hide_render = True; SRC.location = (0, 0, -500)
def clips(): _load(); return sorted(CLIPS)
def _samples(c):
    if c in SAMP: return SAMP[c]
    if c not in CLIPS: raise KeyError(f'no movement "{c}"; there are {sorted(CLIPS)}')
    a = CLIPS[c]; SRC.animation_data.action = a; SRC.animation_data.action_slot = a.slots[0]; f0, f1 = (int(round(x)) for x in a.frame_range); B = SRC.data.bones; rest = {b: B[b].matrix_local.to_quaternion() for b in KEEP}; par = {b: next((p.name for p in B[b].parent_recursive if p.name in rest), None) for b in KEEP}; hip = B['pelvis'].matrix_local.translation; Q, L, feet = [], [], []
    for f in range(f0, f1+1):
        P.sc.frame_set(f); q = SRC.pose.bones; d = {b: q[b].matrix.to_quaternion() @ rest[b].inverted() for b in KEEP}; Q.append([tuple(rest[b].inverted() @ ((d[par[b]].inverted() if par[b] else Quaternion()) @ d[b]) @ rest[b]) for b in KEEP]); L.append(tuple(rest['pelvis'].inverted() @ (q['pelvis'].matrix.translation-hip))); feet.append([tuple(q['foot_'+s].matrix.translation) for s in 'lr'])
    feet = np.array(feet); v = np.linalg.norm(np.diff(feet[:, :, :2], axis=0), axis=2)*P.fps; low = np.argmin(feet[1:, :, 2], axis=1); SAMP[c] = s = dict(q=np.array(Q), l=np.array(L), n=len(Q)-1, speed=float(np.median(v[np.arange(len(low)), low])) if len(low) else 0); return s
# ------------------------------------------------------------------ building
def person(name, height=1.7, age='adult', skin='#bd8562', top='#2f7f9e', bottom='#3b4660', shoes='#4a3226', hair='short', hair_color='#17110e', wear='shirt', fat=1., eyes='#3a2216', beard=None, hat=None, trim=None, look='cute', loc=(0, 0, 0), yaw=0, clay=False):
    """age: child teen adult old hero. wear: shirt, kurta, dress, saree, coat, suit, robot. hair: short, bald, bun, long, braid, curly, topknot. beard: mustache, full. hat: cap, turban, helmet, topi, straw. look: cute (big shining eyes), real (white, iris, lids)."""
    _load(); hr, leg = HEAD[age]; p = Person(); p.name, p.age, p.hr = name, age, hr; p.cute = look == 'cute'; arm = bpy.data.objects.new(name+'_rig', SRC.data.copy()); link(arm); V = Vector; W = {'child': .80, 'teen': .92, 'adult': 1., 'old': 1., 'hero': 1.16}[age]*fat
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = arm; arm.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); eb = arm.data.edit_bones; [setattr(b, 'use_connect', False) for b in eb]; old = {n: (eb[n].head.copy(), eb[n].tail.copy()) for n in KEEP}; par = {n: next((q.name for q in eb[n].parent_recursive if q.name in KEEP), None) for n in KEEP}; new = {}; armk = {'child': .74, 'teen': .88}.get(age, .94); tor = {'child': .74, 'teen': .9}.get(age, .97)
    for n in sorted(KEEP, key=lambda n: len(eb[n].parent_recursive)):
        h, t = old[n]; q = par[n]
        if not q: new[n] = V((0, h.y, .104+(h.z-.104)*leg)); continue
        d = h-old[q][0]; k = leg if n[:4] in ('calf', 'foot') else armk if n[:5] in ('lower', 'hand_') else tor if n[:2] in ('sp', 'ne', 'He') else 1; d = d*k
        if n.startswith('thigh'): d = V((d.x*(1.05*W), 0, d.z))
        if n.startswith('upperarm'): d.x *= W*1.02
        if n.startswith('clav'): d.x *= W
        new[n] = new[q]+d
    for n in KEEP: v = old[n][1]-old[n][0]; eb[n].head = new[n]; eb[n].tail = new[n]+v
    [eb.remove(b) for b in list(eb) if b.name not in KEEP]; bpy.ops.object.mode_set(mode='OBJECT'); J = new; neck = J['neck_01']; hc = J['Head']+V((0, -.02, hr*.80)); top_z = hc.z+hr*1.08; p.hc = hc
    for b in arm.pose.bones: b.rotation_mode = 'QUATERNION'
    sk = M('clay' if clay else 'skin', skin); ct = M('cloth', top); cb = M('cloth', bottom); tr = M('cloth', trim) if trim else ct; sh = M('leather', shoes); hm = M('hair', hair_color); S = shape; G = []; rob = wear == 'robot'
    if rob: sk = ct = M('gloss', top); cb = tr = M('dark_steel'); sh = M('gloss', bottom)
    limb = lambda a, b, r0, r1, m: S.tube([a, a.lerp(b, .5), b], [r0, (r0+r1)/2*1.02, r1], m, res=6); vx = .0125
    def skinned(parts, m, nm, soft=7, faces=None, vox=vx):
        o = S.fuse(parts, m, soft, vox, name+'_'+nm); G.append(o); return o
    # torso as ellipses stacked from hip to neck
    pz, cz, nz = J['pelvis'].z, J['spine_03'].z, neck.z; bw, bd = .150*W, .105*fat*(1.12 if age == 'child' else 1); shx = abs(J['upperarm_l'].x); y0 = .01
    def torso(m, grow=0., z0=None, flare=0.): z0 = pz-.06 if z0 is None else z0; pr = [(z0, bw*1.04+flare, bd*1.12+flare), (pz+.02, bw*1.05, bd*1.15), ((pz+cz)/2, bw*.93, bd*1.06), (cz, bw*1.07, bd*1.10), (nz-.075, bw*.98, bd*.98), (nz-.02, bw*.45, bd*.60), (nz+.01, .052, .052)]; l = S.loft([(z, a+grow, b+grow, 0, 2.3) for z, a, b in pr], m, 40); l.data.transform(Matrix(((1, 0, 0, 0), (0, 0, -1, y0), (0, 1, 0, 0), (0, 0, 0, 1)))); return l
    sleeve = {'shirt': .55, 'dress': .5, 'saree': .45, 'kurta': 1.6, 'coat': 1.95, 'suit': 1.95, 'robot': 0}[wear]; ar = .046*fat*(1.05 if age == 'child' else 1); up = lambda s: (J['upperarm_'+s], J['lowerarm_'+s], J['hand_'+s])
    body = [torso(ct)]
    for s in 'lr':
        a, b, c = up(s); sg = 1 if s == 'l' else -1; body.append(S.ball(ar*1.12, ct, a+V((-sg*.030, 0, -.022))))
        if sleeve: e = a.lerp(b, min(1, sleeve)); body.append(limb(a, e, ar*1.24, ar*(1.30 if sleeve <= 1 else 1.2), ct))
        if sleeve > 1: body.append(limb(b, b.lerp(c, sleeve-1), ar*1.2, ar*1.28, ct)); body.append(S.ball(ar*1.2, ct, b))
    skinned(body, ct, 'top')
    if not rob:
        q = [S.tube([V((0, y0, nz-.05)), V((0, y0-.004, nz+.03)), hc+V((0, .02, -hr*.6))], [.056, .050, .056], sk, res=6)]; skinned(q, sk, 'neck', 3)
    for s in 'lr':
        a, b, c = up(s); sg = 1 if s == 'l' else -1; q = [limb(a, b, ar*1.1, ar*.95, sk), S.ball(ar*.96, sk, b), limb(b, c, ar*.95, ar*.72, sk)] if not rob else [limb(a, b, ar*.8, ar*.8, cb), limb(b, c, ar*1.2, ar*1.35, ct), S.ball(ar*1.15, cb, b)]
        hx = c+V((sg*.052, 0, -.004)); q += [S.ball((.050, .036, .026), sk, hx)]+[S.tube([hx+V((sg*.03, y, 0)), hx+V((sg*.072, y*1.25, -.004)), hx+V((sg*(.108-abs(y+.005)*.55), y*1.3, -.016))], [.0145, .0135, .0105], sk, res=5) for y in (-.027, -.009, .009, .026)]+[S.tube([hx+V((-sg*.012, -.025, -.002)), hx+V((sg*.022, -.058, -.010)), hx+V((sg*.050, -.070, -.014))], [.016, .0145, .0115], sk, res=5)]; skinned(q, sk, 'arm_'+s, 3, vox=.0085)
    lr = .070*fat*(1. if age != 'child' else 1.05); trousers = wear not in ('dress', 'saree')
    legs = []; hip = lambda: S.ball((bw*.88, bd*.95, .085), cb, (0, y0, pz-.045))
    for s in 'lr':
        a, b, c = J['thigh_'+s], J['calf_'+s], J['foot_'+s]; m = cb if trousers else sk; w = 1.16 if trousers else .82; q = [limb(a+V((0, 0, .02)), b, lr*1.18*w, lr*.86*w, m), S.ball(lr*.87*w, m, b), limb(b, c+V((0, 0, .02 if trousers else -.01)), lr*.86*w, lr*(.80 if trousers else .55)*w, m)]
        skinned(q+[hip()], cb, 'legs_'+s, 4) if trousers else skinned(q, sk, 'leg_'+s, 4); f = c; k = hr/.165*.9 if age == 'child' else 1; skinned([S.ball((.047*k, .068*k, .050), sh, (f.x, f.y-.01, .050)), S.ball((.050*k, .082*k, .040), sh, (f.x, f.y-.095*k, .040)), limb(f+V((0, 0, -.04)), f+V((0, 0, .025)), .044, .046, sh)], sh, 'shoe_'+s, 5, vox=.0095)
    # skirts and long clothes: a bell that follows hip and thighs
    if wear in ('dress', 'saree', 'kurta', 'coat'):
        z1 = {'dress': J['calf_l'].z*1.02, 'saree': J['foot_l'].z+.015, 'kurta': J['calf_l'].z*1.12, 'coat': J['calf_l'].z*1.15}[wear]; z0 = pz+.05; fl = {'dress': .12, 'saree': .055, 'kurta': .035, 'coat': .045}[wear]*W; n, m = 72, 16; v = []
        for i in range(m+1):
            u = i/m; z = z0+(z1-z0)*u; g = u**1.1
            for j in range(n): a = math.tau*j/n; fo = 1+(.055 if wear in ('dress', 'saree') else .02)*g*math.sin(a*(11 if wear == 'dress' else 14)); v.append((math.cos(a)*(bw*1.05+.012+fl*g)*fo, y0+math.sin(a)*(bd*1.12+.012+fl*g*.95)*fo, z))
        sk_m = [cb if wear in ('dress', 'saree') else ct, tr]; o = S.mesh(v, [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for i in range(m) for j in range(n)], sk_m, name+'_skirt'); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .010; q.offset = 0; G.append(o); o['skirt'] = 1
        for f in o.data.polygons: f.material_index = int(f.index//n in (m-1, m-3)) if trim else 0
        if wear in ('dress', 'saree'): G.append(S.at(S.ring(1, .09, tr, name=name+'_belt'), (0, y0, pz+.05))); G[-1].data.transform(Matrix.Diagonal((bw*1.07, bd*1.14, .16, 1))); 
        if wear == 'saree':                                                # end of the saree over the left shoulder
            sx = shx*.72; pts = [V((-bw*.98, y0-bd*.55, pz+.06)), V((-bw*.45, y0-bd*1.28, (pz+cz)/2)), V((sx*.55, y0-bd*1.24, cz+.02)), V((sx, y0-bd*.55, nz-.015)), V((sx*1.02, y0+bd*.35, nz-.02)), V((sx*.95, y0+bd*1.22, cz)), V((sx*.88, y0+bd*1.38, pz+.03)), V((sx*.86, y0+bd*1.45, pz-.20))]; from .motion import smooth_path; l = smooth_path(pts, 8); vs = []
            for i, a in enumerate(l): t = (l[min(i+1, len(l)-1)]-l[max(0, i-1)]).normalized(); out = V((a.x*.25, a.y-y0, 0)); out = (out-t*out.dot(t)).normalized() if abs(a.z-nz) > .05 else V((0, 0, 1)); w = t.cross(out).normalized(); vs += [a+w*(k-.5)*.15*W+out*(.004+.006*math.sin(k*18)) for k in [q/8 for q in range(9)]]
            o = S.mesh(vs, [(i*9+j, i*9+j+1, i*9+j+10, i*9+j+9) for i in range(len(l)-1) for j in range(8)], [cb, tr], name+'_pallu'); [setattr(f, 'material_index', int(f.index % 8 in (0, 7))) for f in o.data.polygons]; q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .008; G.append(o)
    if wear in ('suit', 'coat'):
        G.append(S.mesh([(-.045, y0-bd*1.14, cz+.09), (.045, y0-bd*1.14, cz+.09), (0, y0-bd*1.24, cz-.10)], [(0, 1, 2)], M('white'), name+'_shirt', False)); G.append(S.plate([(-.012, .085), (.012, .085), (.018, -.06), (0, -.085), (-.018, -.06)], .008, M('cloth', trim or '#a32020'), name=name+'_tie')); G[-1].data.transform(Matrix.Translation((0, y0-bd*1.24, cz+.005)) @ Matrix.Rotation(math.radians(86), 4, 'X'))
    if wear in ('shirt', 'kurta') and trim: G.append(S.at(S.ring(1, .16, tr, name=name+'_collar'), (0, y0-.004, nz-.012))); G[-1].data.transform(Matrix.Diagonal((.066, .064, .07, 1)))
    # head
    H = []; A = lambda o: (H.append(o), o)[1]
    if rob:
        A(S.box((hr*1.9, hr*1.7, hr*1.6), ct, hc, bev=hr*.35)); face = S.meshed(H.pop()); A(face); A(S.box((hr*1.5, hr*.1, hr*.95), M('screen'), hc+V((0, -hr*.86, 0)), bev=hr*.2)); A(S.tube([hc+V((0, 0, hr*.75)), hc+V((0, 0, hr*1.2))], hr*.05, cb)); A(S.ball(hr*.13, M('glow', '#ff5a3c', emit=2), hc+V((0, 0, hr*1.3))))
    else:
        q = [S.ball((hr*.93, hr*.95, hr*1.0), sk, hc+V((0, .01, hr*.05))), S.ball((hr*.74, hr*.72, hr*.62), sk, hc+V((0, -hr*.16, -hr*.42)))]+[S.ball(hr*.36, sk, hc+V((s*hr*.44, -hr*.52, -hr*.24))) for s in (-1, 1)]+[S.ball((hr*.10, hr*.17, hr*.25), sk, hc+V((s*hr*.95, hr*.06, -hr*.08)), (0, s*12, 0)) for s in (-1, 1)]+[S.ball((hr*.125, hr*.14, hr*.11), sk, hc+V((0, -hr*.95, -hr*.13))), S.ball((hr*.075, hr*.12, hr*.22), sk, hc+V((0, -hr*.87, hr*.05)))]; face = S.fuse(q, sk, 6, hr/22, name+'_face')
        if age == 'old': S.detail(face, lambda a, n: -hr*.012*np.maximum(0, np.sin((a[:, 2]-hc.z)/hr*52))*(np.abs(a[:, 2]-hc.z-hr*.62) < hr*.15)*(a[:, 1] < hc.y-hr*.4))
        A(face)
    vs = [v.co.copy() for v in face.data.vertices]; T = BVHTree.FromPolygons(vs, [tuple(f.vertices) for f in face.data.polygons]); front = lambda x, z, d=0.: (lambda h: V((x, h[0].y-d, z)) if h[0] else V((x, hc.y-hr*.85, z)))(T.ray_cast(V((x, hc.y-3, z)), V((0, 1, 0))))
    p.arm, p.J, p.eye, p.brow, p.lid = arm, J, [], [], []; cute = look == 'cute' and not rob; er = hr*((.20 if age == 'child' else .165) if cute else (.215 if age == 'child' else .185)); ez = hc.z+hr*.10; ex = hr*.37; glass = M('eye')
    for s in (1, -1):
        c = front(s*ex, ez, -er*(.10 if cute else .42)) if not rob else hc+V((s*hr*.36, -hr*.90, hr*.05)); e = bpy.data.objects.new(name+'_eye', None); link(e); e.location = c
        if rob: b = S.ball((er*.8, er*.25, er*.9), M('glow', '#7df3ff', emit=2.5)); kids = [b]
        elif cute: k = er; g = bpy.data.objects.new(name+'_look', None); link(g); kids = [g]; q = [S.ball((k, k*.55, k*1.22), glass), S.ball(k*.30, M('glow', '#ffffff', emit=1.2), (k*.26, -k*.46, k*.46), seg=14), S.ball(k*.13, M('glow', '#ffffff', emit=1.1), (-k*.30, -k*.50, -k*.40), seg=12)]; [setattr(x, 'parent', g) for x in q]; p.eye.append(g)
        else: k = er; kids = [S.ball((k, k*.62, k*1.12), M('gloss', '#fbfaf7', rough=.12))]; ir = S.ball((k*.56, k*.22, k*.62), M('gloss', eyes), (-s*k*.06, -k*.50, 0)); pu = S.ball((k*.36, k*.14, k*.41), glass, (-s*k*.06, -k*.655, 0)); w1 = S.ball(k*.13, M('glow', '#ffffff', emit=1.1), (k*.12, -k*.76, k*.20), seg=12); w2 = S.ball(k*.06, M('glow', '#ffffff', emit=1), (-k*.20, -k*.75, -k*.18), seg=10); g = bpy.data.objects.new(name+'_look', None); link(g); [setattr(x, 'parent', g) for x in (ir, pu, w1, w2)]; kids.append(g); p.eye.append(g)
        for x in kids: x.parent = e
        H.append(e)
        if not rob and not cute:                                            # lids: a skin shell that turns down over the eye
            l = S.ball((er*1.09, er*.75, er*1.20), sk, seg=28, name=name+'_lid'); b = bmesh.new(); b.from_mesh(l.data); bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < -er*.02], context='VERTS'); b.to_mesh(l.data); b.free(); l.location = c; l.rotation_euler.x = math.radians(38); p.lid.append(l); H.append(l)
        else: p.lid.append(e)
        bw_ = hr*.27; bz = ez+er*1.55; pts = [V((s*(ex-bw_*.75), 0, bz+hr*.055)), V((s*ex, 0, bz+hr*.075)), V((s*(ex+bw_*.85), 0, bz-hr*.075))]; c0 = front(pts[1].x, bz, .004); w = S.tube([front(q.x, q.z, hr*.03)-c0 for q in pts], [hr*.038, hr*.052, hr*.022], M('hair', '#e9e5dd' if age == 'old' else hair_color) if not rob else cb, name=name+'_brow'); w.location = c0; w['c'] = tuple(c0); p.brow.append(w); H.append(w)
    # mouth: one dark shape with lips, tongue and teeth, driven by numbers (open, wide, smile, round)
    p.mz = hc.z-hr*.47; p.face, p.front = face, front; _mouth(p, name, H, sk, rob)
    if not rob: _hair(p, name, hair, hm, H, hc, hr, age, beard, hat)
    if hat: _hat(hat, H, hc, hr, tr if trim else M('cloth', '#c0392b'), S)
    bpy.context.view_layer.update()
    for o in H:                                                            # head things hang on the head bone
        if o.parent is None: m = o.matrix_world.copy(); o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = 'Head'; bpy.context.view_layer.update(); o.matrix_world = m
    for o in G: _weights(o, arm, J, KEEP)
    k = height/top_z; p.k = k; arm.scale = (k, k, k); p.height = height; p.acts, p.do, p.places, p.talks = [], [], [], []; WHO[name] = p; p.parts = G+H; act(name, 'Idle_Loop', 0, offset=R.random()*2); place(name, 0, loc, yaw)
    for q in H+G: q['who'] = name
    return arm
def _weights(o, arm, J, bones):
    """Every point follows the nearest bones, softly mixed at the joints. Skirts follow hip and thighs."""
    me = o.data; n = len(me.vertices); p = np.empty(n*3, 'f'); me.vertices.foreach_get('co', p); p = p.reshape(-1, 3); nm = o.name.split('_', 1)[1] if '_' in o.name else o.name; E = {}
    chain = {'pelvis': 'spine_01', 'spine_01': 'spine_02', 'spine_02': 'spine_03', 'spine_03': 'neck_01', 'neck_01': 'Head'}; chain.update({a+'_'+s: b+'_'+s for s in 'lr' for a, b in (('clavicle', 'upperarm'), ('upperarm', 'lowerarm'), ('lowerarm', 'hand'), ('thigh', 'calf'), ('calf', 'foot'))}); use = list(bones)
    for s in 'lr':
        if nm.startswith('arm_'+s): use = [b+'_'+s for b in ('upperarm', 'lowerarm', 'hand')]
        if nm.startswith('leg_'+s): use = [b+'_'+s for b in ('thigh', 'calf', 'foot')]
        if nm.startswith('shoe_'+s): use = ['foot_'+s]
    if nm.startswith(('neck', 'collar')): use = ['spine_03', 'neck_01', 'Head'] if nm.startswith('neck') else ['spine_03', 'neck_01']
    if nm.startswith('legs'): use = ['pelvis']+[b+'_'+nm[5] for b in ('thigh', 'calf')]
    if nm.startswith('top'): use = ['pelvis', 'spine_01', 'spine_02', 'spine_03']+[b+'_'+s for s in 'lr' for b in ('upperarm', 'lowerarm')]
    if nm.startswith(('belt',)): use = ['pelvis']
    if nm.startswith(('shirt', 'tie')): use = ['spine_02', 'spine_03']
    if nm.startswith('pallu'): use = ['pelvis', 'spine_01', 'spine_02', 'spine_03']
    if nm.startswith('skirt'):
        t = np.clip((J['pelvis'].z-.02-p[:, 2])/.30, 0, .85); s = np.clip(p[:, 0]/.12, -1, 1)*.5+.5; E = {'pelvis': 1-t, 'thigh_l': t*s, 'thigh_r': t*(1-s)}
    else:
        D = []
        for b in use:
            a = np.array(J[b]); c = np.array(J[chain[b]]) if b in chain else a+np.array((0, -.12, 0) if b.startswith('foot') else (0, 0, .15) if b == 'Head' else ((.12 if b.endswith('l') else -.12), 0, 0)); d = c-a; u = np.clip(((p-a) @ d)/(d @ d), 0, 1); q = np.linalg.norm(p-(a+u[:, None]*d), axis=1)
            if b.startswith('thigh') and 'pelvis' in use: q = q+np.where(p[:, 2] > J['thigh_l'].z+.01, .06, 0)+np.where(p[:, 0]*(1 if b.endswith('l') else -1) < -.004, .2, 0)
            if b.startswith('calf') and 'pelvis' in use: q = q+np.where(p[:, 0]*(1 if b.endswith('l') else -1) < -.004, .2, 0)
            if b.startswith('upperarm') and nm.startswith('top'): q = q+np.clip((abs(J[b].x)-.02-np.abs(p[:, 0]))*2.2, 0, 1)+np.where(p[:, 0]*(1 if b.endswith('l') else -1) < 0, 9, 0)
            if b.startswith(('spine', 'pelvis')): q = q*.62
            D.append(q)
        D = np.array(D); w = 1/np.maximum(D, .004)**(5 if nm.startswith(('arm', 'leg', 'top')) else 4); w /= w.sum(0); E = dict(zip(use, w))
    for b, w in E.items():
        g = o.vertex_groups.new(name=b)
        for i in np.nonzero(w > .012)[0]: g.add([int(i)], float(w[i]), 'REPLACE')
    m = o.modifiers.new('rig', 'ARMATURE'); m.object = arm; m.use_deform_preserve_volume = True; o.parent = arm
    for i, q in enumerate(o.modifiers):
        if q.type == 'ARMATURE' and i: o.modifiers.move(i, 0); break
def _hair(p, name, kind, hm, H, hc, hr, age, beard, hat=None):
    S = shape; V = Vector; gm = M('hair', '#e9e5dd') if age == 'old' else hm
    def cap(front, side, back, th, wob=.0):
        n, m = 72, 16; v = []
        for i in range(m+1):
            for j in range(n):
                a = math.tau*j/n; c = math.cos(a); lim = front*(1+c)/2+back*(1-c)/2+(side-(front+back)/2)*math.sin(a)**2*1.0; part = (-16*math.exp(-((a-math.pi*2*(a > math.pi))/.34)**2) if kind not in ('short', 'curly') else 5*math.sin(a*5+1)*max(0, c)); e = math.radians(lim+part)*i/m; d = V((math.sin(a)*math.sin(e), -c*math.sin(e), math.cos(e))); k = 1+th*(1-.75*(i/m)**4)+wob*math.sin(a*13)*math.sin(i/m*3.1); v.append(hc+V((0, .010, hr*.05))+V((d.x*hr*.95, d.y*hr*.97, d.z*hr*1.02))*k)
        o = S.mesh(v, [(i*n+j, i*n+(j+1) % n, (i+1)*n+(j+1) % n, (i+1)*n+j) for i in range(m) for j in range(n)], gm, name+'_hair'); H.append(o); return o
    if hat and kind != 'bald': cap(58, 86, 112, .035)
    elif kind != 'bald': cap(*{'short': (52, 84, 112, .10, .012), 'curly': (52, 84, 112, .20, .03)}.get(kind, (50, 92, 124, .085, .010)))
    if kind == 'short' and not hat: [H.append(S.tube([hc+V((x*hr*.2, -hr*.42, hr*1.02)), hc+V((x*hr*.42+hr*.08, -hr*.80, hr*.88)), hc+V((x*hr*.60+hr*.12, -hr*.93, hr*.58))], [hr*.15, hr*.13, hr*.03], gm)) for x in (-1, -.4, .2, .8)]
    if kind == 'curly' and not hat: [H.append(S.ball(hr*R.uniform(.16, .25), gm, hc+V((math.sin(a)*math.sin(e)*hr*1.03, -math.cos(a)*math.sin(e)*hr*1.03+.01, math.cos(e)*hr*1.08)), seg=14)) for e, k in ((.15, 3), (.6, 8), (1.05, 12), (1.5, 12)) for a in [math.tau*(i+R.random()*.4)/k for i in range(k)] if not (math.cos(a) > .25 and e > .9)]
    if kind in ('bun', 'topknot') and not hat: z = (.35, .95) if kind == 'bun' else (1.08, .15); H.append(S.ball((hr*.42, hr*.36, hr*.40), gm, hc+V((0, hr*z[1], hr*z[0]))))
    if kind == 'long': H.append(S.fuse([S.ball((hr*.92, hr*.48, hr*.9), gm, hc+V((0, hr*.55, -hr*.1))), S.ball((hr*.80, hr*.36, hr*.95), gm, hc+V((0, hr*.72, -hr*1.0)))], gm, 6, hr/14, name+'_long'))
    if kind == 'braid': H += [S.ball((hr*.20*(1-.055*i), hr*.17*(1-.055*i), hr*.17), gm, hc+V((hr*.10*(-1)**i*.5, hr*(1.02+.06*math.sin(i*.6)), -hr*(.30+.235*i))), seg=18) for i in range(9)]+[S.ball(hr*.16, M('cloth', '#c0282d'), hc+V((0, hr*1.0, -hr*2.42)))]
    if beard: [H.append(S.tube([p.front(s*hr*.015, p.mz+hr*.165, hr*.05), p.front(s*hr*.20, p.mz+hr*.17, hr*.055), p.front(s*hr*.40, p.mz+hr*.10, hr*.03)], [hr*.055, hr*.070, hr*.012], gm)) for s in (-1, 1)]
    if beard == 'full': H.append(S.fuse([S.ball(hr*.24, gm, p.front(x*hr, p.mz-hr*(.27-.35*x*x), -hr*.02)) for x in (-.62, -.42, -.2, 0, .2, .42, .62)], gm, 6, hr/16, name+'_beard'))
def _hat(kind, H, hc, hr, m, S):
    V = Vector; c = hc+V((0, .012, hr*.05))
    if kind == 'turban': H += [S.at(S.ring(hr*(.98-.05*i), hr*.20, m), c+V((0, 0, hr*(.56+.17*i))), (8-6*i, (-9, 8, -5)[i], 0)) for i in range(3)]+[S.ball((hr*.78, hr*.78, hr*.48), m, c+V((0, 0, hr*.80)))]
    if kind == 'topi': H.append(S.lathe([(hr*1.0, 0), (hr*1.0, hr*.1), (hr*.93, hr*.52), (hr*.86, hr*.60), (.001, hr*.62)], M('cloth', '#f4f2ea'), c+V((0, 0, hr*.42)), (-6, 0, 0)))
    if kind in ('helmet', 'cap', 'straw'):
        r = hr*1.10; t = M('gloss', '#e8b21c') if kind == 'helmet' else M('cloth', '#d8b36a') if kind == 'straw' else m; H.append(S.lathe([(r, 0), (r*.98, r*.3), (r*.80, r*.66), (r*.45, r*.88), (.001, r*.94)], t, c+V((0, 0, hr*.28)), (-5, 0, 0)))
        if kind == 'straw': H.append(S.lathe([(r, 0), (r*1.9, -r*.12), (r*1.9, -r*.08), (r, r*.05)], t, c+V((0, 0, hr*.30)), (-5, 0, 0)))
        else: b = S.lathe([(r*.98, 0), (r*1.42, -r*.10), (r*1.42, -r*.05), (r*.98, r*.06)], t, c+V((0, 0, hr*.30)), (-5, 0, 0)); g = bmesh.new(); g.from_mesh(b.data); bmesh.ops.delete(g, geom=[v for v in g.verts if v.co.y > -r*.35], context='VERTS'); g.to_mesh(b.data); g.free(); H.append(b)
def _mouth(p, name, H, sk, rob):
    """Shape keys: open, wide, smile, round, sad. Drawn on the surface of the face."""
    hr = p.hr; S = shape; n = 28
    def outline(op, wi, sm, ro, q=1.):
        w = hr*(.27+.09*wi+.05*sm-.14*ro)*q; h = hr*(.012+.20*op+.07*ro)*q; out = []
        for j in range(n): a = math.tau*j/n; c, s = math.cos(a), math.sin(a); x = w*c; cor = abs(c)**2.2; out.append((x, p.mz+(h*s*(1.0 if s < 0 else .42))+hr*.13*sm*cor-hr*.03*sm))
        return out
    def ring(o, d, q=1.): return [p.front(x, z, d) if not rob else Vector((x, p.hc.y-hr*.93, z)) for x, z in outline(*o, q)]
    states = dict(open=(1, 0, 0, 0), wide=(0, 1, 0, 0), smile=(0, .2, 1, 0), round=(.35, 0, 0, 1), sad=(0, -.1, -1, 0)); base = (0, 0, .12, 0); mk = M('glow', '#7df3ff', emit=2) if rob else M('plastic', '#3a0d10', rough=.6, coat=0); lipm = M('skin', '#a8483f') if not rob else mk
    def build(fn, m, faces, nm):
        o = S.mesh(fn(base), faces, m, name+nm); o.shape_key_add(name='Basis')
        for k, v in states.items(): kb = o.shape_key_add(name=k); [setattr(d, 'co', c) for d, c in zip(kb.data, fn(v))]; kb.value = 0; kb.slider_min = -1; kb.slider_max = 1.5
        H.append(o); return o
    inner = build(lambda o: ring(o, hr*.012)+[sum(ring(o, hr*.010), Vector())/n], mk, [(j, (j+1) % n, n) for j in range(n)], '_mouth')
    def lips(o): a, b = ring(o, hr*.016), ring(o, hr*.016, 1.0); r = hr*.022; out = []; c = sum(a, Vector())/n; [out.extend([q+(q-c).normalized()*r*math.cos(t)+Vector((0, -r*math.sin(t), 0)) for t in (0, 1.05, 2.09, 3.14, 4.19, 5.24)]) for q in a]; return out
    lip = build(lips, lipm, [(j*6+k, j*6+(k+1) % 6, ((j+1) % n)*6+(k+1) % 6, ((j+1) % n)*6+k) for j in range(n) for k in range(6)], '_lips'); p.mouth = [inner, lip]
    if not rob:
        def teeth(o): r = ring(o, hr*.017, .86); up = [r[j] for j in range(0, n//2+1)]; h = min(.055*hr, (max(q.z for q in r)-min(q.z for q in r))*.30); return up+[q-Vector((0, 0, h)) for q in up]
        k = n//2+1; p.mouth.append(build(teeth, M('white'), [(j, j+1, k+j+1, k+j) for j in range(k-1)], '_teeth'))
        def tongue(o): r = ring(o, hr*.015, .80); lo = [r[j % n] for j in range(n//2, n+1)]; h = (max(q.z for q in r)-min(q.z for q in r))*.34; c = (r[0].x+r[n//2].x)/2; return lo+[Vector((q.x*.8, q.y, min(q.z+h*(1-(abs(q.x)/(abs(r[0].x)+1e-6))**2), max(q.z, p.mz)))) for q in lo]
        p.mouth.append(build(tongue, M('plastic', '#c4504f', rough=.4), [(j, j+1, k+j+1, k+j) for j in range(k-1)], '_tongue'))
# ------------------------------------------------------------------ directing
def act(n, clip, t, blend=.25, offset=0., speed=1.): """Play a movement from t until the next one. *_Loop repeats, others hold the last picture. clips() lists them."""; WHO[n].acts.append((t, clip, blend, offset, speed))
def place(n, t, loc, yaw=None, ease='hold'): p = WHO[n]; yaw = (p.places[-1][1] if p.places else 0) if yaw is None else yaw; p.places.append((t, yaw)); key(p.arm, t, loc=loc, rot=(0, 0, yaw), ease=ease)
def towards(a, b): return math.degrees(math.atan2(b[0]-a[0], a[1]-b[1]))
def walk(n, t, a, b, clip='Walk_Loop', then='Idle_Loop', speed=1., yaw_end=None):
    """Walk or run a -> b without sliding feet. Returns the time of arrival."""
    p = WHO[n]; v = max(.05, _samples(clip)['speed']*p.J['pelvis'].z/.917*p.k*speed); t1 = t+(Vector(b)-Vector(a)).length/v; y = towards(a, b); (place(n, 0, a, y) if len(p.places) == 1 and t > 0 else None); sound('steps', t, .5, t1-t); place(n, t, a, y, 'linear'); place(n, t1, b, y, 'soft'); act(n, clip, t, speed=speed); act(n, then, t1, blend=.3); (place(n, t1+.35, b, yaw_end) if yaw_end is not None else None); return t1
FEEL = dict(calm=dict(smile=.25, brow=0, lid=0), happy=dict(smile=.95, open=.12, brow=.35, lid=.10), laugh=dict(smile=1, open=.75, brow=.5, lid=.45), sad=dict(sad=.8, brow=.25, tilt=-1, lid=.30), angry=dict(sad=.55, brow=-.7, tilt=1, lid=.22), fear=dict(open=.35, round=.3, brow=.9, tilt=-.7, lid=-.45), wow=dict(round=.9, open=.5, brow=1, lid=-.5), think=dict(sad=.15, wide=-.4, brow=.35, tilt=.35, lid=.18), sly=dict(smile=.8, brow=-.25, tilt=.6, lid=.35))
def feel(n, t, mood, dur=.25): """Change of face: calm happy laugh sad angry fear wow think sly."""; WHO[n].do += [(t, dur, {k: FEEL[mood].get(k, 0) for k in ('smile', 'open', 'wide', 'round', 'sad', 'brow', 'tilt', 'lid')})]
def do(n, t, dur=.35, **c):
    """Our own movement on top of the clip, degrees. nod (down +), turn (to its left +), lean (sideways), bow, twist; armL armR (raise forward), outL outR (raise sideways), bendL bendR (elbow); lookx looky -1..1 (eyes)."""
    WHO[n].do.append((t, dur, c))
def talk(n, t0, t1, wav=None):
    """Mouth moves with speech. wav: the real voice (its loudness opens the mouth); without it a natural rhythm."""
    WHO[n].talks.append((t0, t1, wav))
def _talk(p, T):
    o = np.zeros(len(T)); r = np.zeros(len(T)); w = np.zeros(len(T)); g = np.random.default_rng(len(p.name))
    for t0, t1, wav in p.talks:
        if wav:
            f = wave.open(wav); sr = f.getframerate(); a = np.frombuffer(f.readframes(f.getnframes()), '<i2').reshape(-1, f.getnchannels()).mean(1)/32768; h = int(sr/P.fps); e = np.array([np.sqrt((a[i*h:(i+1)*h]**2).mean()) for i in range(len(a)//h)]); e = np.clip(e/(np.percentile(e, 92)+1e-6), 0, 1.1); i = ((T-t0)*P.fps).astype(int); k = (T >= t0) & (T < t1) & (i >= 0) & (i < len(e)); o[k] += e[i[k]]**.8*.75
        else:
            t = t0
            while t < t1: d = g.uniform(.11, .20); a = g.uniform(.25, .85)*(0 if g.random() < .08 else 1); o += a*np.exp(-((T-t-d/2)/(d*.38))**2); t += d
        k = (T >= t0) & (T < t1); ph = np.interp(T, np.arange(T[0], T[-1]+1, .19), g.random(len(np.arange(T[0], T[-1]+1, .19)))); r[k] = np.clip(ph[k]-.6, 0, 1)*1.9*np.clip(o[k]*2, 0, 1); w[k] = np.clip(.45-ph[k], 0, 1)*1.4
    return np.clip(o, 0, 1), r, w
def _bake():
    if not WHO: return
    sc = P.sc
    for n, p in WHO.items():
        fr = np.arange(1, F(P.end)+3); T = (fr-1)/P.fps; A = sorted(p.acts, key=lambda a: a[0]); hz = p.J['pelvis'].z/.917; Q = L = None
        if len(A) > 1 and A[0][0] == A[1][0]: A = A[1:]                        # the first real action replaces standing still
        for t0, c, bl, off, sp in A:
            s = _samples(c); m = max(1, s['n']); u = (T-t0)*sp*P.fps+off*P.fps; u = u % m if c.endswith('_Loop') else np.clip(u, 0, m); a = np.floor(u).astype(int); b = np.minimum(a+1, m); w = (u-a)[:, None, None]; qa, qb = s['q'][a], s['q'][b]; qb = np.where((qa*qb).sum(-1, keepdims=True) < 0, -qb, qb); q = qa*(1-w)+qb*w; l = s['l'][a]*(1-w[:, 0])+s['l'][b]*w[:, 0]
            if Q is None: Q, L = q, l
            else: w = np.clip((T-t0)/max(1e-3, bl), 0, 1); w = (w*w*(3-2*w))[:, None, None]; q = np.where((Q*q).sum(-1, keepdims=True) < 0, -q, q); Q = Q*(1-w)+q*w; L = L*(1-w[:, 0])+l*w[:, 0]
            Q = Q/np.linalg.norm(Q, axis=-1, keepdims=True)
        ch = {}
        for t0, d, c in sorted(p.do, key=lambda x: x[0]):
            for k, v in c.items(): x = ch.setdefault(k, np.zeros(len(T))); u = np.clip((T-t0)/max(1e-3, d), 0, 1); u = u*u*(3-2*u); ch[k] = np.where(T >= t0, x[max(0, np.searchsorted(T, t0)-1)]*(1-u)+v*u, x)
        z = np.zeros(len(T)); C = lambda k: ch.get(k, z); B = p.arm.data.bones; add = dict(Head=(C('nod')*.7, C('lean')*.5, C('turn')*.65), neck_01=(C('nod')*.3, C('lean')*.25, C('turn')*.35), spine_02=(C('bow')*.5, C('lean')*.35, C('twist')*.5), spine_01=(C('bow')*.5, C('lean')*.2, C('twist')*.5), upperarm_l=(-C('armL'), -C('outL'), z), upperarm_r=(-C('armR'), C('outR'), z), lowerarm_l=(-C('bendL'), z, z), lowerarm_r=(-C('bendR'), z, z))
        # these turns are applied in the space of the person, on top of the clip pose: needs the pose of the parents
        order = [b for b in KEEP]; rest = {b: B[b].matrix_local.to_quaternion() for b in KEEP}; par = {b: next((x.name for x in B[b].parent_recursive if x.name in rest), None) for b in KEEP}
        if any(np.any(v) for a in add.values() for v in a):
            for i in range(len(T)):
                W = {}
                for j, b in enumerate(order):
                    loc = rest[b] @ Quaternion(Q[i, j]) @ rest[b].inverted(); w0 = (W[par[b]] if par[b] else Quaternion()) @ loc; e = add.get(b)
                    if e is not None and (e[0][i] or e[1][i] or e[2][i]): w0 = Euler([math.radians(x[i]) for x in e]).to_quaternion() @ w0; Q[i, j] = tuple(rest[b].inverted() @ ((W[par[b]].inverted() if par[b] else Quaternion()) @ w0) @ rest[b])
                    W[b] = w0
        for i in range(1, len(Q)): Q[i] *= np.where((Q[i]*Q[i-1]).sum(-1, keepdims=True) < 0, -1, 1)
        for j, b in enumerate(KEEP): [fast_curve(p.arm, f'pose.bones["{b}"].rotation_quaternion', x, fr, Q[:, j, x]) for x in range(4)]
        [fast_curve(p.arm, 'pose.bones["pelvis"].location', x, fr, L[:, x]*hz) for x in range(3)]
        # face: blinks, lids, eyes, brows, mouth
        g = np.random.default_rng(sum(map(ord, n))); bl = np.zeros(len(T)); t = g.uniform(.6, 2.)
        while t < P.end: bl = np.maximum(bl, np.clip(1-np.abs((T-t)/.075)**2, 0, 1)); t += g.uniform(1.8, 4.2)
        rob = not p.eye or p.cute; lid = np.clip(C('lid')+bl*(1-C('lid')), -.5, 1)
        for e in p.lid:
            if rob: fast_curve(e, 'scale', 2, fr, np.clip(1-.55*np.clip(C('lid'), -.35, 1)-bl, .05, 1.3))
            else: r0 = e.rotation_euler.x; fast_curve(e, 'rotation_euler', 0, fr, r0-math.radians(30)*0+np.radians(-0)+(-np.radians(-1)*0)+(np.radians(74)*lid if True else 0))
        for e in p.eye: k = p.hr*(.05 if p.cute else .075); fast_curve(e, 'location', 0, fr, C('lookx')*k); fast_curve(e, 'location', 2, fr, C('looky')*k*.8)
        for s, b in zip((1, -1), p.brow): z0 = b.location.z; q0 = b.rotation_euler.copy(); fast_curve(b, 'delta_location', 1, fr, z*0); _brow(b, fr, C('brow')*p.hr*.13, -s*C('tilt')*.30)
        o, r, w = _talk(p, T) if p.talks else (z, z, z); damp = 1-.55*np.clip(o*1.4, 0, 1)*(1 if p.talks else 0)
        val = dict(open=C('open')*(damp if p.talks else 1)+o*.85, wide=C('wide')+w*.6, smile=C('smile')*damp, round=C('round')*damp+r*.6, sad=C('sad')*damp)
        for m in p.mouth: [fast_curve(m.data.shape_keys, f'key_blocks["{k}"].value', 0, fr, np.clip(v, -1, 1.4)) for k, v in val.items()]
def _brow(b, fr, dz, tilt):
    """Brows hang on a bone, so move them in their own mesh space."""
    m = b.matrix_basis.copy(); up = m.to_3x3() @ Vector((0, 0, 1)); l = b.location.copy(); [fast_curve(b, 'location', i, fr, [l[i]+up[i]*d for d in dz]) for i in range(3)]; b.rotation_mode = 'QUATERNION'; q = m.to_quaternion(); Q = [q @ Quaternion((0, 1, 0), t) for t in tilt]; [fast_curve(b, 'rotation_quaternion', i, fr, [x[i] for x in Q]) for i in range(4)]
