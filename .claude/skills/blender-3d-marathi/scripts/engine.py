"""Our own small animation engine for Blender 5: time, keys, clips on people, camera, ground, rain, sparks, saving.
Seconds everywhere; F(t) gives the frame. People face -Y (towards the camera) at yaw 0. Metres."""
import bpy, math, os, random
import numpy as np
from mathutils import Vector, Matrix, Quaternion, Euler, noise
ASSETS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); CLIP_FILE = os.path.join(ASSETS, 'UAL1_Standard.glb')
FPS, END, OUT = 30, 10., ''; sc = cam = focus = None; R = random.Random(7)
ARM, BODY, HEIGHT, ACTS = {}, {}, {}, {}; KEYS = {}; SRC = None; SRC_ACTIONS = {}; SAMPLES = {}; CUTS = []
SIZES = {'9:16': (1080, 1920), '16:9': (1920, 1080), '1:1': (1080, 1080), '4:5': (1080, 1350)}
MODES = {'LINEAR': ('LINEAR', 'AUTO'), 'CONSTANT': ('CONSTANT', 'AUTO'), 'EASE': ('SINE', 'EASE_IN_OUT'), 'EASEIN': ('SINE', 'EASE_IN'), 'EASEOUT': ('SINE', 'EASE_OUT')}
def F(t): return int(round(t*FPS))+1
def link(o): sc.collection.objects.link(o); return o
def setup(end_t, out_dir, mode='build', aspect='9:16', fps=30):
    """Empty file, camera and render settings."""
    global sc, cam, focus, FPS, END, OUT
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; FPS, END, OUT = fps, end_t, os.path.abspath(out_dir); os.makedirs(OUT, exist_ok=True); r = sc.render; r.fps = fps; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y = SIZES[aspect]; sc.frame_start, sc.frame_end = 1, F(end_t)-1
    cd = bpy.data.cameras.new('Cam'); cd.sensor_fit = 'HORIZONTAL'; cd.clip_end = 600; cam = link(bpy.data.objects.new('Cam', cd)); sc.camera = cam; focus = link(bpy.data.objects.new('Focus', None)); c = cam.constraints.new('TRACK_TO'); c.target = focus; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'; cd.dof.use_dof = True; cd.dof.focus_object = focus
# ------------------------------------------------------------------ keys
def key(o, f, loc=None, rot=None, scale=None, interp='LINEAR'):
    """Key an object at frame f. interp = how it moves from this key to the next one."""
    if loc is not None: o.location = loc; o.keyframe_insert('location', frame=f)
    if rot is not None: o.rotation_euler = rot; o.keyframe_insert('rotation_euler', frame=f)
    if scale is not None: o.scale = (scale,)*3 if isinstance(scale, (int, float)) else scale; o.keyframe_insert('scale', frame=f)
    KEYS.setdefault(o.name, {})[f] = interp
def key_socket(s, f, v): s.default_value = v; s.keyframe_insert('default_value', frame=f)
def curves(act): return [c for l in act.layers for st in l.strips for b in st.channelbags for c in b.fcurves]
def _interpolation():
    for n, ks in KEYS.items():
        o = bpy.data.objects.get(n)
        if not (o and o.animation_data and o.animation_data.action): continue
        for c in curves(o.animation_data.action):
            if c.data_path not in ('location', 'rotation_euler', 'scale'): continue
            for p in c.keyframe_points:
                m = ks.get(int(round(p.co.x)))
                if m: p.interpolation, p.easing = MODES[m]
# ------------------------------------------------------------------ skeleton and clips
PLAIN = {'pelvis': 'pelvis', 'spine_01': 'spine1', 'spine_02': 'spine2', 'spine_03': 'spine3', 'neck_01': 'neck', 'Head': 'head'}
for _s in 'lr': PLAIN.update({f'{b}_{_s}': f'{b}_{_s}' for b in ('clavicle', 'upperarm', 'lowerarm', 'hand', 'thigh', 'calf', 'foot')})
def bone_map(arm): return {c: b for b, c in PLAIN.items() if b in arm.data.bones}
def bone(arm, c): return bone_map(arm)[c]
def load_library(path=CLIP_FILE):
    """Bring in the CC0 clip skeleton. Its clips are read only when a person uses them."""
    global SRC
    old, oa = set(bpy.data.objects), set(bpy.data.actions); bpy.ops.import_scene.gltf(filepath=path); new = [o for o in bpy.data.objects if o not in old]; SRC = next(o for o in new if o.type == 'ARMATURE')
    for a in bpy.data.actions:
        if a not in oa: SRC_ACTIONS[a.name] = a; a.use_fake_user = True
    for o in new:
        if o is not SRC: bpy.data.objects.remove(o)
    for t in list(SRC.animation_data.nla_tracks) if SRC.animation_data else []: SRC.animation_data.nla_tracks.remove(t)
    SRC.hide_render = True; SRC.hide_viewport = False; SRC.location = (0, 0, -300); return SRC_ACTIONS
def samples(clip):
    """Clip as numbers: bone rotations per frame (own axes), hip travel per frame, ground speed for walking."""
    if clip in SAMPLES: return SAMPLES[clip]
    if clip not in SRC_ACTIONS: raise KeyError(f'no clip {clip}; have {sorted(SRC_ACTIONS)}')
    a = SRC_ACTIONS[clip]; ad = SRC.animation_data or SRC.animation_data_create(); ad.action = a; ad.action_slot = a.slots[0]; f0, f1 = (int(round(x)) for x in a.frame_range); names = list(bone_map(SRC).values()); rest = {b: SRC.data.bones[b].matrix_local.to_quaternion() for b in names}; hip = SRC.data.bones['pelvis'].matrix_local.translation; Q, L, feet = [], [], []
    par = {b: next((p.name for p in SRC.data.bones[b].parent_recursive if p.name in rest), None) for b in names}
    for f in range(f0, f1+1):
        sc.frame_set(f); P = SRC.pose.bones; d = {b: P[b].matrix.to_quaternion() @ rest[b].inverted() for b in names}; Q.append([tuple(rest[b].inverted() @ ((d[par[b]].inverted() if par[b] else Quaternion()) @ d[b]) @ rest[b]) for b in names]); L.append(tuple(rest['pelvis'].inverted() @ (P['pelvis'].matrix.translation-hip))); feet.append([tuple(P['foot_'+s].matrix.translation) for s in 'lr'])
    Q, feet = np.array(Q), np.array(feet); v = np.linalg.norm(np.diff(feet[:, :, :2], axis=0), axis=2)*FPS; low = np.argmin(feet[1:, :, 2], axis=1); SAMPLES[clip] = s = dict(names=names, q=Q, l=np.array(L), n=len(Q)-1, speed=float(np.median(v[np.arange(len(low)), low])) if len(low) else 0); return s
def add_person(name, arm, body, height):
    """Register a person whose skeleton is a re-proportioned copy of the clip skeleton."""
    ARM[name], BODY[name], HEIGHT[name], ACTS[name] = arm, body, height, []; arm.name = name+'_arm'; arm.scale = (height/max(v.co.z for v in body.data.vertices),)*3; arm.location = (0, 0, -300)
    for b in arm.pose.bones: b.rotation_mode = 'QUATERNION'
    return arm
def act(name, clip, t0, t1=None, blend=.18, offset=0., scale=1.):
    """Play a clip from t0 until the next act(). *_Loop clips repeat, others hold their last picture. scale > 1 is slower."""
    ACTS[name].append((t0, clip, blend, offset, scale, t1))
def _bake_people():
    for n, acts in ACTS.items():
        if not acts: continue
        acts = sorted(acts, key=lambda a: a[0]); arm = ARM[n]; k = arm.data.bones['pelvis'].head_local.z/SRC.data.bones['pelvis'].head_local.z; f0, f1 = min(1, F(acts[0][0])), F(END)+3; fr = np.arange(f0, f1+1); T = (fr-1)/FPS; Q = Lo = None
        for i, (t0, clip, bl, off, sl, t1) in enumerate(acts):
            s = samples(clip); u = (np.minimum(T, t1 if t1 else 1e9)-t0)/sl*FPS+off*FPS; m = max(1, s['n']); u = u % m if clip.endswith('_Loop') else np.clip(u, 0, m); a = np.floor(u).astype(int); b = np.minimum(a+1, s['n']); w = (u-a)[:, None, None]; qa, qb = s['q'][a], s['q'][b]; qb = np.where((qa*qb).sum(-1, keepdims=True) < 0, -qb, qb); q = qa*(1-w)+qb*w; l = s['l'][a]*(1-w[:, 0])+s['l'][b]*w[:, 0]
            if Q is None: Q, Lo = q, l
            else: w = np.clip((T-t0)/max(1e-3, bl), 0, 1)*(T >= t0-1e-6); w = (w*w*(3-2*w))[:, None, None]; q = np.where((Q*q).sum(-1, keepdims=True) < 0, -q, q); Q = Q*(1-w)+q*w; Lo = Lo*(1-w[:, 0])+l*w[:, 0]
            Q = Q/np.linalg.norm(Q, axis=-1, keepdims=True)
        for i in range(1, len(Q)): Q[i] *= np.where((Q[i]*Q[i-1]).sum(-1, keepdims=True) < 0, -1, 1)
        names = samples(acts[0][1])['names']; ad = arm.animation_data or arm.animation_data_create(); old = ad.action or bpy.data.actions.new(n); ad.action = old
        if not old.slots: old.slots.new('OBJECT', arm.name)
        ad.action_slot = ad.action_slot or old.slots[0]; ly = old.layers[0] if old.layers else old.layers.new('a'); st = ly.strips[0] if ly.strips else ly.strips.new(type='KEYFRAME'); bag = st.channelbag(ad.action_slot, ensure=True)
        def curve(path, ix, val):
            c = bag.fcurves.new(path, index=ix); c.keyframe_points.add(len(fr)); xy = np.empty(len(fr)*2, np.float32); xy[0::2], xy[1::2] = fr, val; c.keyframe_points.foreach_set('co', xy); c.keyframe_points.foreach_set('interpolation', np.full(len(fr), 1, np.int32)); c.update()
        for j, b in enumerate(names): [curve(f'pose.bones["{b}"].rotation_quaternion', x, Q[:, j, x]) for x in range(4)]
        for x in range(3): curve('pose.bones["pelvis"].location', x, Lo[:, x]*k)
# ------------------------------------------------------------------ where people are
def pose(name, t, loc, yaw_deg=0., interp='CONSTANT'): key(ARM[name], F(t), loc=loc, rot=(0, 0, math.radians(yaw_deg)), interp=interp)
def away(name, t): key(ARM[name], F(t), loc=(0, 0, -300), rot=(0, 0, 0), interp='CONSTANT')
def face(a, b): return math.degrees(math.atan2(b[0]-a[0], a[1]-b[1]))
def walk_to(name, clip, t0, a, b, then='Idle_Loop', speed_scale=1.):
    """Walk a -> b so that the feet do not slide. Returns the time of arrival."""
    arm = ARM[name]; k = arm.data.bones['pelvis'].head_local.z/SRC.data.bones['pelvis'].head_local.z; v = max(.05, samples(clip)['speed']*k*arm.scale.x*speed_scale); t1 = t0+(Vector(b)-Vector(a)).length/v; y = face(a, b); pose(name, t0, a, y, 'LINEAR'); pose(name, t1, b, y); act(name, clip, t0, scale=1/speed_scale); act(name, then, t1, blend=.25); return t1
def shot(t0, t1, c0, c1, l0, l1, lens=35, fstop=2.8):
    """One camera shot with a hard cut at t0: camera c0 -> c1 while it looks at l0 -> l1. lens: 24 wide, 35 middle, 50 close."""
    a, b = F(t0), max(F(t0)+1, F(t1)-1)
    for o, p, q in ((cam, c0, c1), (focus, l0, l1)): key(o, a, loc=p, interp='EASE'); key(o, b, loc=q, interp='CONSTANT')
    for f in (a, b): cam.data.lens = lens; cam.data.keyframe_insert('lens', frame=f); cam.data.dof.aperture_fstop = fstop; cam.data.dof.keyframe_insert('aperture_fstop', frame=f)
# ------------------------------------------------------------------ set and effects
def ground(material, size=170, flat_spots=((0, 0, 13),), bumps=.8, n=150):
    """Big ground, flat around each (x, y, radius), soft hills further away."""
    V = []
    for i in range(n+1):
        for j in range(n+1): x, y = (i/n-.5)*size, (j/n-.5)*size; d = min([math.hypot(x-a, y-b)-q for a, b, q in flat_spots] or [99]); w = max(0, min(1, d/12)); V.append((x, y, bumps*w*w*(3-2*w)*(1.6*noise.noise(Vector((x*.045, y*.045, 3)))+.5*noise.noise(Vector((x*.13, y*.13, 8)))+.4)))
    me = bpy.data.meshes.new('ground'); me.from_pydata(V, [], [(i*(n+1)+j, (i+1)*(n+1)+j, (i+1)*(n+1)+j+1, i*(n+1)+j+1) for i in range(n) for j in range(n)]); me.materials.append(material); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); return link(bpy.data.objects.new('ground', me))
def point_light(loc, energy=60, color=(1, .7, .4), name='Lamp'): d = bpy.data.lights.new(name, 'POINT'); d.energy = energy; d.color = color; o = link(bpy.data.objects.new(name, d)); o.location = loc; return o
def day(elevation=35, heading=-40, strength=.9, sun=4., top=(.10, .30, .75), horizon=(.62, .78, .95), color=(1, .93, .80)):
    """Daylight for nature scenes: blue sky and a warm sun."""
    w = bpy.data.worlds.new('day'); sc.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new; tc, sx, cr, bg, o = (N(x) for x in ('ShaderNodeTexCoord', 'ShaderNodeSeparateXYZ', 'ShaderNodeValToRGB', 'ShaderNodeBackground', 'ShaderNodeOutputWorld')); L(tc.outputs['Generated'], sx.inputs[0]); L(sx.outputs[2], cr.inputs[0]); L(cr.outputs[0], bg.inputs[0]); L(bg.outputs[0], o.inputs[0]); e = cr.color_ramp.elements; e[0].color = (*horizon, 1); e[1].position = .6; e[1].color = (*top, 1); bg.inputs[1].default_value = strength
    d = bpy.data.lights.new('Sun', 'SUN'); d.energy = sun; d.color = color; d.angle = .02; s = link(bpy.data.objects.new('Sun', d)); a, b = math.radians(elevation), math.radians(heading); s.rotation_euler = Vector((math.sin(b)*math.cos(a), -math.cos(b)*math.cos(a), math.sin(a))).to_track_quat('Z', 'Y').to_euler(); return dict(bg=bg.inputs[1], sun=d)
def _emit(name, color, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e, o = nt.nodes.new('ShaderNodeEmission'), nt.nodes.new('ShaderNodeOutputMaterial'); e.inputs[0].default_value = (*color, 1); e.inputs[1].default_value = strength; nt.links.new(e.outputs[0], o.inputs[0]); return m
def _ball(name, r, m): import bmesh; b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=1, radius=r); me = bpy.data.meshes.new(name); b.to_mesh(me); b.free(); me.materials.append(m); return me
def burst(name, loc, t, count=40, size=.012, speed_=1.3, color=(1, .55, .15), life=22, gravity=.4, radius=.05, glow=10, **_):
    """Sparks thrown out in all directions that slow down, fall and shrink."""
    me = _ball(name, size, _emit(name, color, glow)); c = Vector(loc)
    for i in range(count):
        d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(.3, 1))).normalized(); p = c+d*radius*R.random(); v = d*speed_*R.uniform(.4, 1.1); L = int(life*R.uniform(.6, 1.1)); o = link(bpy.data.objects.new(name, me)); key(o, 1, loc=p, scale=.001, interp='CONSTANT')
        for f in range(0, L+1, 4): q = f/FPS; key(o, F(t)+f, loc=p+v*(1-math.exp(-2.2*q))/2.2+Vector((0, 0, -4.9*gravity*q*q)), scale=max(.001, 1-f/L), interp='LINEAR')
        key(o, F(t)+L+3, scale=.001, interp='CONSTANT')
def falling(name, center, size, height=9, density=11, flake=.010, color=(.55, .70, 1), glow=.5, start=None, gravity=.55, life=45):
    """Rain, snow or petals over a square. density = drops per square metre in the air."""
    s = size/2; me = bpy.data.meshes.new(name); me.from_pydata([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0)], [], [(0, 1, 2, 3)]); em = link(bpy.data.objects.new(name, me)); em.location = (*center, height); em.show_instancer_for_render = False; fl = link(bpy.data.objects.new(name+'_flake', _ball(name+'_flake', flake, _emit(name, color, glow)))); fl.location = (0, 0, -500); em.modifiers.new(name, 'PARTICLE_SYSTEM'); p = em.particle_systems[0].settings; f0 = F(start if start is not None else -10); p.frame_start = f0; p.frame_end = F(END); p.count = min(60000, int(density*size*size*max(1, (F(END)-f0)/life))); p.lifetime = life; p.normal_factor = 0; p.factor_random = .1; p.effector_weights.gravity = gravity; p.brownian_factor = .3; p.physics_type = 'NEWTON'; p.render_type = 'OBJECT'; p.instance_object = fl; p.particle_size = 1; p.use_rotations = False; return em
# ------------------------------------------------------------------ save
def bloom(strength=.35, threshold=1.1, size=.45):
    g = bpy.data.node_groups.new('Bloom', 'CompositorNodeTree'); g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); rl, gl, o = g.nodes.new('CompositorNodeRLayers'), g.nodes.new('CompositorNodeGlare'), g.nodes.new('NodeGroupOutput'); gl.inputs['Type'].default_value = 'Bloom'; gl.inputs['Threshold'].default_value = threshold; gl.inputs['Strength'].default_value = strength; gl.inputs['Size'].default_value = size; g.links.new(rl.outputs['Image'], gl.inputs['Image']); g.links.new(gl.outputs['Image'], o.inputs[0]); sc.compositing_node_group = g
def finish(name='story', exposure=.35, look='AgX - Medium High Contrast', glow=True):
    """Write all motion, set the look and save out/<name>.blend. Run outfit.simulate() after this if there are clothes."""
    _bake_people(); _interpolation(); glow and bloom(); v = sc.view_settings; v.view_transform = 'AgX'; v.look = look; v.exposure = exposure; sc.frame_set(1); p = os.path.join(OUT, name+'.blend'); bpy.ops.wm.save_as_mainfile(filepath=p); print('BUILD DONE', p)
