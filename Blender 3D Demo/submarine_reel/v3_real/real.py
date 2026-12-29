"""Realistic kit: Cycles, photo textures (Poly Haven, CC0), real sky, water with light net and depth. Metres, fronts face -Y."""
import bpy, os, sys, math, random, time, subprocess, glob
import numpy as np
from mathutils import Vector as V, Euler
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.path.join(HERE, 'lib'); sys.path[:0] = [HERE, os.path.join(HERE, '..', 'v2_vihir'), os.path.join(HERE, '../../../.claude/skills/blender-3d-studio/scripts')]
import studio.shape as SH, studio.core as CO, studio.mats as MA
from studio.core import col, link, P, group, copy, empty, flat
def lin(c): return (*col(c), 1)
FILM = bool(os.environ.get('FILM'))                                       # moving version: film.py sets it
ANIM, CLOCK, CAMY = [], [], []                                            # functions f(t) run before every frame | value nodes that carry the time | value nodes with the camera's y
def on(f, sub=True): FILM and ANIM.append((f, sub)); return f             # sub: also between two frames (for motion blur)
SUN = V((-.55, -.62, .78)).normalized()                                   # where the sun stands

def scene(spp=48, pc=45):
    CO.project(1); sc = bpy.context.scene; r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, pc; p = bpy.context.preferences.addons['cycles'].preferences; mac = sys.platform == 'darwin'; dev = 'METAL' if mac else 'OPTIX'; p.compute_device_type = dev; p.refresh_devices()
    for d in p.devices: d.use = d.type == dev
    c = sc.cycles; c.device = 'GPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE' if mac else 'OPTIX'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.max_bounces = 8; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 6; c.transparent_max_bounces = 48; c.sample_clamp_indirect = 4; c.caustics_reflective = c.caustics_refractive = False
    v = sc.view_settings; v.view_transform = 'AgX'; v.look = 'AgX - Medium High Contrast'; v.exposure = .1; r.image_settings.file_format = 'PNG'; return sc
def sky(rot=0, power=1., sun=4.4, tint=None, file='kloofendal_48d_partly_cloudy_puresky'):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; N, L = t.nodes.new, t.links.new; b = t.nodes['Background']; tc = N('ShaderNodeTexCoord'); m = N('ShaderNodeMapping'); m.inputs['Rotation'].default_value = (0, 0, math.radians(rot)); L(tc.outputs['Generated'], m.inputs[0]); e = N('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(f'{LIB}/sky/{file}.hdr'); L(m.outputs[0], e.inputs[0])
    k = N('ShaderNodeVectorMath'); k.operation = 'MINIMUM'; k.inputs[1].default_value = (3.5,)*3; L(e.outputs[0], k.inputs[0]); L(k.outputs[0], b.inputs[0]); b.inputs[1].default_value = power      # the sun of the photo is cut off: ours gives the shadows
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = sun; l.angle = .009; l.color = col('#ffe3bd'); o = link(bpy.data.objects.new('sun', l)); o.rotation_euler = (-SUN).to_track_quat('-Z', 'Y').to_euler(); return o
def cam(loc, look, lens=50, f=8, roll=0, focus=None):
    d = bpy.data.cameras.new('cam'); o = link(bpy.data.objects.new('cam', d)); bpy.context.scene.camera = o; o.location = loc; o.rotation_euler = ((V(look)-V(loc)).to_track_quat('-Z', 'Y') @ Euler((0, 0, math.radians(roll))).to_quaternion()).to_euler(); d.lens = lens; d.sensor_fit = 'VERTICAL'; d.sensor_height = 36; d.dof.use_dof = True; d.dof.aperture_fstop = f; d.dof.focus_distance = (V(focus or look)-V(loc)).length; d.clip_end = 5000; d.clip_start = .02; return o
def area(loc, aim, power, size=1., c='#ffffff'): d = bpy.data.lights.new('a', 'AREA'); d.energy = power; d.size = size; d.color = col(c); o = link(bpy.data.objects.new('a', d)); o.location = loc; o.rotation_euler = (V(aim)-V(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; o.visible_glossy = False; o.visible_transmission = False; return o

# ------------------------------------------------------------------ materials
class Mat:
    def __init__(s, name='m'): s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.out = s.n('ShaderNodeOutputMaterial'); s.tc = s.n('ShaderNodeTexCoord').outputs['Object']
    def n(s, t, **k):
        x = s.t.nodes.new(t); [setattr(x, a, v) for a, v in k.items()]; return x
    def l(s, a, b): s.t.links.new(a, b)
    def put(s, sock, v): s.l(v, sock) if isinstance(v, bpy.types.NodeSocket) else setattr(sock, 'default_value', v)
    def clock(s, speed=1.):
        x = s.n('ShaderNodeValue').outputs[0]; x.default_value = 0; CLOCK.append((x, speed)); return x
    def math(s, op, a, b=0., c=0., clamp=False):
        x = s.n('ShaderNodeMath', operation=op, use_clamp=clamp); [s.put(x.inputs[i], v) for i, v in enumerate((a, b, c))]; return x.outputs[0]
    def noise(s, size, det=5, rough=.55, vec=None, dist=0, flow=0.):
        x = s.n('ShaderNodeTexNoise')
        if FILM and flow: x.noise_dimensions = '4D'; s.l(s.clock(flow*size), x.inputs['W'])
        x.inputs['Scale'].default_value = 1/size; x.inputs['Detail'].default_value = det; x.inputs['Roughness'].default_value = rough; x.inputs['Distortion'].default_value = dist; s.l(vec or s.tc, x.inputs['Vector']); return x.outputs[0]
    def step(s, v, a, b, lo=0., hi=1.): r = s.n('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); [s.put(r.inputs[i], q) for i, q in enumerate((v, a, b, lo, hi))]; return r.outputs[0]
    def mix(s, f, a, b, how='MIX'): x = s.n('ShaderNodeMix', data_type='RGBA', blend_type=how); s.put(x.inputs[0], f); s.put(x.inputs[6], a); s.put(x.inputs[7], b); return x.outputs[2]
    def img(s, name, size, k='c', vec=None, rnd=False):
        mp = s.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1/size,)*3; s.l(vec or s.tc, mp.inputs[0])
        if rnd: q = s.n('ShaderNodeObjectInfo'); c = s.n('ShaderNodeCombineXYZ'); v = s.math('MULTIPLY', q.outputs['Random'], 17.3); [s.l(v, c.inputs[i]) for i in range(3)]; s.l(c.outputs[0], mp.inputs['Location'])
        x = s.n('ShaderNodeTexImage', projection='BOX', projection_blend=.25); x.image = bpy.data.images.load(f'{LIB}/tex/{name}_{k}.jpg', check_existing=True); (setattr(x.image.colorspace_settings, 'name', 'Non-Color') if k != 'c' else None); s.l(mp.outputs[0], x.inputs[0]); return x.outputs[0]
    def bw(s, c): x = s.n('ShaderNodeRGBToBW'); s.l(c, x.inputs[0]); return x.outputs[0]
    def bump(s, h, dist, st=.6, nor=None): b = s.n('ShaderNodeBump'); b.inputs['Strength'].default_value = st; b.inputs['Distance'].default_value = dist; s.l(h, b.inputs['Height']); (s.l(nor, b.inputs['Normal']) if nor else None); return b.outputs[0]
    def pbr(s, c, rough=.6, metal=0., nor=None, coat=0., sss=0., spec=.5, emit=None, emit_s=0.):
        b = s.n('ShaderNodeBsdfPrincipled'); I = b.inputs; s.put(I['Base Color'], c); s.put(I['Roughness'], rough); s.put(I['Metallic'], metal); I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .15; I['Specular IOR Level'].default_value = spec
        if nor: s.l(nor, I['Normal'])
        if sss: I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = (.012, .005, .003); I['Subsurface Scale'].default_value = 1
        if emit_s: s.put(I['Emission Color'], emit or c); I['Emission Strength'].default_value = emit_s
        return b.outputs[0]
    def up(s, g): x = s.n('ShaderNodeSeparateXYZ'); s.l(g.outputs['Incoming'], x.inputs[0]); return x.outputs[2]      # > 0: the eye looks down
    def done(s, sh, dry=False): s.l(sh, s.out.inputs[0]); s.m['dry'] = dry; return s.m
MEAN = {}
def mean(name):
    if name not in MEAN: im = bpy.data.images.load(f'{LIB}/tex/{name}_c.jpg', check_existing=True); a = np.empty(len(im.pixels), 'f4'); im.pixels.foreach_get(a); a = a.reshape(-1, 4)[::101, :3]; a = np.where(a <= .04045, a/12.92, ((a+.055)/1.055)**2.4); MEAN[name] = float((a @ np.array([.2126, .7152, .0722])).mean())
    return MEAN[name]
C = {}
def photo(name, size=1.5, tint=None, bump=.01, con=1., rough=None, metal=0., coat=0., dirt=0., dirtc='#6a4a32', sss=0., rnd=False, wet=0., disp=0):
    """A photographed surface. tint keeps only its light and dark and gives it another colour."""
    k = (name, size, tint, bump, con, rough, metal, coat, dirt, dirtc, sss, rnd, wet)
    if k in C: return C[k]
    m = Mat(name); c = m.img(name, size, rnd=rnd); g = m.bw(c)
    if tint: r = m.math('POWER', m.math('DIVIDE', g, mean(name)), con); v = m.n('ShaderNodeVectorMath', operation='SCALE'); v.inputs[0].default_value = lin(tint)[:3]; m.l(r, v.inputs['Scale']); c = v.outputs[0]
    ro = m.img(name, size, 'r', rnd=rnd) if os.path.exists(f'{LIB}/tex/{name}_r.jpg') else .7; ro = rough if rough is not None else ro; ro = m.math('MULTIPLY', ro, 1-wet)
    if dirt: f = m.math('MULTIPLY', m.step(m.noise(.35, 6, .65), .46, .72), dirt); c = m.mix(f, c, lin(dirtc)); ro = m.math('ADD', ro, m.math('MULTIPLY', f, .35), clamp=True)
    big = m.noise(size*2.3, 3); c = m.mix(1, c, m.mix(big, (.72, .72, .72, 1), (1.22, 1.20, 1.16, 1)), 'MULTIPLY')
    C[k] = m.done(m.pbr(c, ro, metal, m.bump(g, bump/max(.05, mean(name)), .7) if bump else None, coat, sss)); return C[k]
def solid(c, rough=.4, metal=0., coat=0., grime=.25, bump=.0006, scale=1.):
    """Painted, moulded or metal thing with scratches, dust and uneven shine."""
    k = ('solid', c, rough, metal, coat, grime, bump, scale)
    if k in C: return C[k]
    m = Mat('solid'); m.m['col'] = c; a = m.noise(.5*scale, 7, .7); b = m.noise(.05*scale, 5, .7); q = m.img('green_metal_rust', 1.4*scale); g = m.math('DIVIDE', m.bw(q), mean('green_metal_rust')); cc = m.mix(1, lin(c), m.mix(m.math('MULTIPLY', g, .5, clamp=True), (.86, .86, .86, 1), (1.12, 1.12, 1.12, 1)), 'MULTIPLY')
    d = m.math('MULTIPLY', m.math('MULTIPLY', m.step(a, .44, .74), m.step(b, .30, .7)), grime*1.7, clamp=True); cc = m.mix(d, cc, lin('#8a7355')); ro = m.math('ADD', rough, m.math('ADD', m.math('MULTIPLY', d, .5), m.math('MULTIPLY', m.math('SUBTRACT', b, .5), .25)), clamp=True); C[k] = m.done(m.pbr(cc, ro, metal, m.bump(m.noise(.03*scale, 6, .7), bump, .5), coat)); return C[k]
def glass(tint='#f2fbfb', ior=1.45, rough=.0, dirt=.06, ripple=0., rim=.45):
    """Thin glass or clear plastic: one looks through it, the edge and the sky show on it."""
    k = ('glass', tint, ior, rough, dirt, ripple, rim)
    if k in C: return C[k]
    m = Mat('glass'); no = m.bump(m.noise(.12, 3), ripple, .6) if ripple else None; fs = m.n('ShaderNodeLayerWeight'); fs.inputs[0].default_value = .5; f0 = ((ior-1)/(ior+1))**2; f = m.math('MINIMUM', .38, m.math('ADD', f0, m.math('MULTIPLY', 1-f0, m.math('POWER', fs.outputs['Facing'], 5.)))).node; tr = m.n('ShaderNodeBsdfTransparent'); lw = m.n('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .22; m.put(tr.inputs[0], m.mix(lw.outputs['Facing'], lin(tint), (*[x*rim for x in lin(tint)[:3]], 1))); gl = m.n('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = max(.015, rough)
    if no: m.l(no, fs.inputs[1]); m.l(no, gl.inputs['Normal'])
    x = m.n('ShaderNodeMixShader'); m.l(f.outputs[0], x.inputs[0]); m.l(tr.outputs[0], x.inputs[1]); m.l(gl.outputs[0], x.inputs[2]); sh = x.outputs[0]
    if dirt: d = m.n('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (.7, .68, .62, 1); y = m.n('ShaderNodeMixShader'); m.l(m.math('MULTIPLY', m.step(m.noise(.09, 7, .7), .45, .8), dirt), y.inputs[0]); m.l(sh, y.inputs[1]); m.l(d.outputs[0], y.inputs[2]); sh = y.outputs[0]
    C[k] = m.done(sh, True); return C[k]
def solidwater(tint='#bfeef2', ripple=.01, size=.12, deep=.0):
    """A body of water with real bending of light; light rays pass through."""
    k = ('sw', tint, ripple, size, deep)
    if k in C: return C[k]
    m = Mat('bodywater'); no = m.bump(m.noise(size, 4), ripple, .8); g = m.n('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value = lin(tint); g.inputs['Roughness'].default_value = 0; g.inputs['IOR'].default_value = 1.33; m.l(no, g.inputs['Normal']); t = m.n('ShaderNodeBsdfTransparent'); t.inputs[0].default_value = lin(tint); lp = m.n('ShaderNodeLightPath'); x = m.n('ShaderNodeMixShader'); m.l(m.math('MAXIMUM', lp.outputs['Is Shadow Ray'], lp.outputs['Is Diffuse Ray']), x.inputs[0]); m.l(g.outputs[0], x.inputs[1]); m.l(t.outputs[0], x.inputs[2]); C[k] = m.done(x.outputs[0], True); return C[k]
def emit(c, s=2.): m = Mat('emit'); e = m.n('ShaderNodeEmission'); e.inputs[0].default_value = lin(c); e.inputs[1].default_value = s; return m.done(e.outputs[0], True)

# ------------------------------------------------------------------ water
def surface(pts_grid, name='surface', tint='#cdeee9', net=1., netsize=.55, chop=.05):
    """Water skin. It mirrors the sky, and for sunlight it is a net of bright lines (caustics)."""
    m = Mat('skin'); ps = m.n('ShaderNodeNewGeometry').outputs['Position']; no = m.bump(m.noise(.7, 5, .55, ps, flow=.55), chop, .7); lp = m.n('ShaderNodeLightPath'); fs = m.n('ShaderNodeLayerWeight'); fs.inputs[0].default_value = .5; m.l(no, fs.inputs[1]); f = m.math('MINIMUM', .8, m.math('ADD', .02, m.math('MULTIPLY', .98, m.math('POWER', fs.outputs['Facing'], 5.)))).node; gl = m.n('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .03; m.l(no, gl.inputs['Normal']); t = m.n('ShaderNodeBsdfTransparent')
    w = m.n('ShaderNodeVectorMath', operation='ADD'); m.l(ps, w.inputs[0]); q = m.n('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 1.1/netsize; m.l(ps, q.inputs['Vector']); z = m.n('ShaderNodeVectorMath', operation='SCALE'); m.l(q.outputs['Color'], z.inputs[0]); z.inputs['Scale'].default_value = netsize*.9; m.l(z.outputs[0], w.inputs[1]); net_ = 0
    vals = []
    for sc_, rnd in ((1/netsize, 1.), (1.63/netsize, 1.)): v = m.n('ShaderNodeTexVoronoi', feature='DISTANCE_TO_EDGE'); v.inputs['Scale'].default_value = sc_; m.l(w.outputs[0], v.inputs['Vector']); FILM and (setattr(v, 'voronoi_dimensions', '4D'), m.l(m.clock(.42/sc_), v.inputs['W'])); vals.append(m.math('POWER', m.step(v.outputs[0], .0, .32, 1., .0), 2.4))
    k = m.math('ADD', .62, m.math('MULTIPLY', m.math('ADD', vals[0], vals[1]), 1.5*net)); c = m.n('ShaderNodeVectorMath', operation='SCALE'); c.inputs[0].default_value = lin(tint)[:3]; m.l(k, c.inputs['Scale']); m.put(t.inputs[0], m.mix(lp.outputs['Is Shadow Ray'], lin(tint), c.outputs[0]))
    x = m.n('ShaderNodeMixShader'); m.l(m.math('MULTIPLY', m.math('MULTIPLY', f.outputs[0], m.step(m.n('ShaderNodeCameraData').outputs['View Distance'], 26, 48, 1., .0)) if FILM else f.outputs[0], m.math('SUBTRACT', 1, lp.outputs['Is Shadow Ray'])), x.inputs[0]); m.l(t.outputs[0], x.inputs[1]); m.l(gl.outputs[0], x.inputs[2]); VV, FF = pts_grid; me = bpy.data.meshes.new(name); me.from_pydata([tuple(a) for a in VV], [], FF); me.materials.append(m.done(x.outputs[0], True)); me.shade_smooth(); return link(bpy.data.objects.new(name, me))
def soak(level, y0=None, near='#3f9c96', deep='#04222c', L=5., depth=6., night=0.):
    """Everything under the water line gets the colour of the water between it and the camera. y0 = the cut face of the water (None: the camera is in the water)."""
    cy = bpy.context.scene.camera.location.y
    for mt in list(bpy.data.materials):
        if not mt.use_nodes or mt.get('dry'): continue
        t = mt.node_tree; out = next((n for n in t.nodes if n.bl_idname == 'ShaderNodeOutputMaterial' and n.inputs[0].is_linked), None)
        if not out: continue
        s = Mat.__new__(Mat); s.m, s.t = mt, t; sh = out.inputs[0].links[0].from_socket; g = s.n('ShaderNodeNewGeometry'); sp = s.n('ShaderNodeSeparateXYZ'); s.l(g.outputs['Position'], sp.inputs[0]); cd = s.n('ShaderNodeCameraData'); cy_ = cy
        if FILM and y0 is not None: cy_ = s.n('ShaderNodeValue').outputs[0]; cy_.default_value = cy; CAMY.append(cy_)
        lp = s.n('ShaderNodeLightPath'); d = cd.outputs['View Distance']
        if y0 is not None: d = s.math('MULTIPLY', d, s.math('DIVIDE', s.math('SUBTRACT', sp.outputs[1], y0), s.math('SUBTRACT', sp.outputs[1], cy_), clamp=True)); d = s.math('MAXIMUM', d, 0)
        under = s.math('LESS_THAN', sp.outputs[2], level); fog = s.math('MULTIPLY', s.math('SUBTRACT', 1, s.math('EXPONENT', s.math('DIVIDE', d, -L))), s.math('MULTIPLY', under, lp.outputs['Is Camera Ray'])); z = s.step(sp.outputs[2], level-depth, level) if y0 is not None else s.math('SUBTRACT', 1, s.step(s.up(g), -.55, .50)); em = s.n('ShaderNodeEmission'); s.put(em.inputs[0], s.mix(z, lin(deep), lin(near))); x = s.n('ShaderNodeMixShader'); s.l(fog, x.inputs[0]); s.l(sh, x.inputs[1]); s.l(em.outputs[0], x.inputs[2]); s.l(x.outputs[0], out.inputs[0])

# ------------------------------------------------------------------ downloaded models
CACHE = {}
def model(name, loc=(0, 0, 0), rot=0, scale=1., pick=None, height=None):
    """Poly Haven model, standing on z = 0 at its middle. pick: only the parts whose name contains this."""
    if name not in CACHE:
        before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{LIB}/models/{name}/{name}.gltf'); new = [o for o in bpy.data.objects if o not in before]; CACHE[name] = [o for o in new if o.type == 'MESH']
        for o in CACHE[name]: bpy.context.view_layer.update(); mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw; o.hide_render = True; o.hide_viewport = False
        [bpy.data.objects.remove(o) for o in new if o.type != 'MESH']
    src = [o for o in CACHE[name] if not pick or pick in o.name]; bpy.context.view_layer.update(); pts = [o.matrix_world @ V(c) for o in src for c in o.bound_box]; lo = V([min(p[i] for p in pts) for i in range(3)]); hi = V([max(p[i] for p in pts) for i in range(3)]); mid = V(((lo.x+hi.x)/2, (lo.y+hi.y)/2, lo.z)); g = empty(mid, name); bpy.context.view_layer.update()
    for o in src: c = o.copy(); link(c); c.hide_render = False; c.parent = g; c.matrix_parent_inverse = g.matrix_world.inverted()
    k = height/(hi.z-lo.z) if height else scale; g.location = loc; g.rotation_euler.z = math.radians(rot); g.scale = (k,)*3; g['size'] = tuple((hi-lo)*k); return g
def cpujob(pid):
    """A job that renders on the processor (over 2.5 cores busy) leaves the graphics chip free."""
    r = subprocess.run(['ps', '-o', '%cpu=', '-p', pid], capture_output=True, text=True).stdout.strip(); return bool(r) and float(r) > 250
def wait_gpu():
    """One heavy picture job at a time on this Mac: our own runs queue on a lock file, then other sessions finish first."""
    import fcntl; global LOCK; LOCK = open('/tmp/v3_real_gpu.lock', 'w'); fcntl.flock(LOCK, fcntl.LOCK_EX); t = time.time()
    while time.time()-t < 1500:
        a = [l for l in subprocess.run(['pgrep', '-fl', 'Contents/MacOS/Blender'], capture_output=True, text=True).stdout.splitlines() if ' -b' in l and '/bin/zsh' not in l and 'caffeinate' not in l and 'story.py' not in l and 'film.py' not in l and ' t_' not in l and not cpujob(l.split()[0])]
        if not a: return
        time.sleep(1.5)
LOCK = None
def render(path): wait_gpu(); t = time.time(); bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True); print('SHOT', path, round(time.time()-t, 1), 's', flush=True); LOCK.close()

# ------------------------------------------------------------------ our own models get photographed surfaces
def M(kind='clay', color=None, **o):
    c = color or MA.PRE.get(kind, {}).get('color', '#888888')
    if kind == 'glow' and o.get('alpha', 1) < 1: return glass(dirt=.0)
    if kind == 'glow': return emit(c, o.get('emit', 2))
    if kind in ('stone', 'concrete'): return photo('rock_face_03', .7, '#7d7770' if kind == 'stone' else c, .008)
    if kind in ('wood', 'bark'): return photo('wood_peeling_paint_weathered', 1.1, color and c, .002, rough=.65)
    if kind in ('steel', 'dark_steel', 'brushed', 'iron'): return solid(c, .32, 1., 0, .25)
    if kind in ('brass', 'gold', 'copper'): return solid(c, .28, 1., 0, .2)
    if kind == 'rust': return photo('rusty_painted_metal', .35, '#6e4028', .003, rough=.8, con=.8)
    if kind == 'cloth': return photo('cotton_jersey', .25, c, .0015, rough=.9)
    if kind == 'rubber': return solid('#1c1c1e', .75, 0, 0, .4)
    if kind in ('gloss', 'paint'): return solid(c, .3, 0, .35, .3)
    if kind == 'plastic': return solid(c, .38, 0, .1, .35)
    if kind == 'screen': return solid(c, .1, 0, .6, .05)
    return solid(c, .6, 0, 0, .2)
_lathe = SH.lathe
def lathe(*a, **k):
    """Turned shape without the lids that the old tool puts on open ends."""
    import bmesh; o = _lathe(*a, **k); b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b, geom=[f for f in b.faces if len(f.verts) > 4], context='FACES_ONLY'); b.to_mesh(o.data); b.free(); return o
SH.lathe = lathe
SH.M = M; import parts as PT; PT.M = M; PT.lathe = lathe; PT.edge = lambda *a, **k: glass()
