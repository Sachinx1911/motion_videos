"""Second version extras: smooth acting (face, eyes, head, body), wind, cloth, fog, wet ground, village props."""
import bpy, math, random
import numpy as np
from mathutils import Vector, Euler, Matrix
import engine as kit, diya as D
from diya import col, clay, glow, MB, S1, TAU, inst
R = random.Random(9); TR = {}; CTRL = {}
# ------------------------------------------------------------------ acting: every channel is a soft curve over time
CH = dict(smile=1., sad=0., oh=0., laugh=0., browup=0., browtilt=0., eye=1., gx=0., gz=0., nod=0., turn=0., tilt=0., lean=0., sway=0., twist=0., armL=0., armR=0., foreL=0., foreR=0., outL=0., outR=0., jump=0., squash=0., shake=0.)
def to(n, t, dur=.22, **kw):
    """Move channels of n to new values, starting at t, over dur seconds. Angles are in degrees."""
    for k, v in kw.items(): assert k in CH, k; TR.setdefault(n, {}).setdefault(k, []).append((t, v, dur))
MOODS = dict(happy=dict(smile=1, sad=0, oh=0, laugh=0, browup=.004, browtilt=0, eye=1), laugh=dict(smile=0, sad=0, oh=0, laugh=1, browup=.018, browtilt=4, eye=.62), sad=dict(smile=0, sad=1, oh=0, laugh=0, browup=.008, browtilt=22, eye=.86), fear=dict(smile=0, sad=.25, oh=.6, laugh=0, browup=.026, browtilt=20, eye=1.14), wow=dict(smile=0, sad=0, oh=1, laugh=0, browup=.036, browtilt=2, eye=1.20))
def mood(n, t, m, dur=.20): to(n, t, dur, **MOODS[m])
def hop(n, t, h=.12, d=.42):
    """Anticipate, jump, land soft."""
    to(n, t-.14, .13, squash=-.10); to(n, t, .07, squash=.09); TR.setdefault(n, {}).setdefault('_hop', []).append((t, h, d)); to(n, t+d-.03, .06, squash=-.09); to(n, t+d+.06, .16, squash=0)
def val(n, k, t):
    v = CH[k]
    for a, b, d in sorted(TR.get(n, {}).get(k, [])):
        if t >= a: v = v+(b-v)*S1(t, a, a+max(d, 1e-3))
    return v
def mouth(n):
    """One mouth whose shape blends between smile, sad, oh and laugh."""
    arm = kit.ARM[n]; hb = kit.bone(arm, 'head'); zc = -.088; mp = D.surf(0, zc); NX, NZ = 21, 6; us = np.linspace(-1, 1, NX)
    def shape(kind, part):
        V = []
        for i in range(NZ):
            q = i/(NZ-1)
            for u in us:
                e = math.sqrt(max(0, 1-u*u)); th = .0072*(.35+.65*e)
                if kind == 'smile': w, mid, up, lo = .050, .024*u*u-.010, th, th
                elif kind == 'sad': w, mid, up, lo = .038, -.020*u*u+.006, th, th
                elif kind == 'oh': w, mid, up, lo = .024, 0, .030*e+.001, .034*e+.001
                else: w, mid, up, lo = .062, .012*u*u, .006*e+.002, .060*e+.002
                if part == 'tongue': top = mid-lo+(lo+up)*(.42 if kind == 'laugh' else .25 if kind == 'oh' else .02)*e; lowz = mid-lo*(.94 if kind in ('laugh', 'oh') else .5); w *= .80; z = lowz+(max(lowz, top)-lowz)*q; out = .0065
                else: z = mid-lo+(up+lo)*q; out = .004
                V.append(tuple(D.surf(w*u, zc+z, out)-mp))
        return V
    obs = []
    for part, m in (('mouth', clay('mouth2', col('3d0b10'), bump=0, rough=.4)), ('tongue', clay('tongue', col('e0605a'), bump=0, rough=.4))):
        B = MB(); F_ = [(i*NX+j, i*NX+j+1, (i+1)*NX+j+1, (i+1)*NX+j) for i in range(NZ-1) for j in range(NX-1)]; B.add(shape('smile', part), F_, m, None); o = B.obj(f'{n}_{part}2'); D.bone_child(o, arm, hb, mp); o.shape_key_add(name='Basis')
        for k in ('sad', 'oh', 'laugh'):
            s = o.shape_key_add(name=k); [setattr(s.data[i], 'co', Vector(p)) for i, p in enumerate(shape(k, part))]
        obs.append(o)
    for k in ('smile', 'sad', 'oh', 'laugh'): D.FACE[n][k].hide_render = True
    return obs
def controls(n):
    """Extra rotation on top of the clip for head, chest and arms (in body space)."""
    arm = kit.ARM[n]; C = {}
    for c in ('head', 'spine2', 'upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r'):
        e = bpy.data.objects.new(f'{n}_c_{c}', None); bpy.context.scene.collection.objects.link(e); k = arm.pose.bones[kit.bone(arm, c)].constraints.new('COPY_ROTATION'); k.target = e; k.mix_mode = 'BEFORE'; k.owner_space = 'POSE'; k.target_space = 'WORLD'; C[c] = e
    CTRL[n] = C
def bake(n, end, blink=True):
    """Write all acting curves as keys, with blinks and small natural movement."""
    f = D.FACE[n]; C = CTRL[n]; arm = kit.ARM[n]; ms = mouth(n); t, bl = R.uniform(.3, .9), []
    while t < end: bl.append(t); t += R.uniform(1.4, 3.0)
    ph = R.uniform(0, 6); rad = math.radians; key = kit.key
    for fr in range(1, kit.F(end)+2):
        t = (fr-1)/kit.FPS; g = lambda k: val(n, k, t); sh = g('shake')*math.sin(t*62+ph)
        for m in ms:
            for k in ('sad', 'oh', 'laugh'): b = m.data.shape_keys.key_blocks[k]; b.value = min(1, max(0, g(k))); b.keyframe_insert('value', frame=fr)
        b = min([1]+[max(.05, abs(t-q)/.07) if abs(t-q) < .07 else 1 for q in bl]) if blink else 1; ey = g('eye')*b
        for s, sg in (('L', 1), ('R', -1)):
            o = f['eye'+s]; B_ = o['base']; key(o, fr, loc=(B_[0]+g('gx')*.022, B_[1]-abs(g('gx'))*.002, B_[2]+g('gz')*.020), scale=(1+(1-ey)*.10, 1, ey), interp='LINEAR'); o = f['brow'+s]; B_ = o['base']; key(o, fr, loc=(B_[0], B_[1], B_[2]+g('browup')), rot=(0, sg*rad(g('browtilt')), o['rz']), interp='LINEAR')
        idle = math.sin(t*1.7+ph)*1.4; key(C['head'], fr, rot=(rad(g('nod')+idle*.6), rad(g('tilt')+sh*1.5), rad(g('turn')+math.sin(t*1.1+ph)*1.6)), interp='LINEAR'); key(C['spine2'], fr, rot=(rad(g('lean')), rad(g('sway')+sh), rad(g('twist'))), interp='LINEAR')
        for s, sg in (('l', 1), ('r', -1)): key(C['upperarm_'+s], fr, rot=(rad(-g('arm'+s.upper())), rad(-sg*g('out'+s.upper())), 0), interp='LINEAR'); key(C['lowerarm_'+s], fr, rot=(rad(-g('fore'+s.upper())), 0, 0), interp='LINEAR')
        z = g('jump')
        for a, h, d in TR.get(n, {}).get('_hop', []):
            if a <= t <= a+d: u = (t-a)/d; z += h*4*u*(1-u)
        q = g('squash')+.008*math.sin(t*2.6+ph); arm.delta_location = (0, 0, z); arm.keyframe_insert('delta_location', frame=fr); arm.delta_scale = (1-q*.55, 1-q*.55, 1+q); arm.keyframe_insert('delta_scale', frame=fr)
# ------------------------------------------------------------------ wind
def weight(me, fn): a = me.attributes.get('w') or me.attributes.new('w', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.array([fn(v.co) for v in me.vertices], np.float32))
def wind(o, amp, freq, space, phase=0.):
    """Moves points by their weight 'w', in gusts."""
    g = bpy.data.node_groups.new('wind', 'GeometryNodeTree'); g.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry'); N = g.nodes.new; L = g.links.new
    def M(op, a, b=0.):
        n = N('ShaderNodeMath'); n.operation = op
        for i, v in enumerate((a, b)): L(v, n.inputs[i]) if hasattr(v, 'links') else setattr(n.inputs[i], 'default_value', v)
        return n.outputs[0]
    i_, o_ = N('NodeGroupInput'), N('NodeGroupOutput'); sp = N('GeometryNodeSetPosition'); at = N('GeometryNodeInputNamedAttribute'); at.data_type = 'FLOAT'; at.inputs['Name'].default_value = 'w'; ps = N('ShaderNodeSeparateXYZ'); L(N('GeometryNodeInputPosition').outputs[0], ps.inputs[0]); tm = N('GeometryNodeInputSceneTime').outputs['Seconds']
    ph = M('ADD', M('ADD', M('MULTIPLY', tm, freq), phase), M('ADD', M('MULTIPLY', ps.outputs[0], -space), M('MULTIPLY', ps.outputs[1], space*.6))); a = M('SINE', ph); b = M('SINE', M('MULTIPLY', ph, 2.31)); w = at.outputs[0]
    cb = N('ShaderNodeCombineXYZ')
    for k, (p, q, c) in enumerate(((.55, .25, .45), (.35, .45, .10), (-.10, .12, -.12))): L(M('MULTIPLY', M('MULTIPLY', w, amp), M('ADD', M('ADD', M('MULTIPLY', a, p), M('MULTIPLY', b, q)), c)), cb.inputs[k])
    L(i_.outputs[0], sp.inputs[0]); L(cb.outputs[0], sp.inputs['Offset']); L(sp.outputs[0], o_.inputs[0]); m = o.modifiers.new('wind', 'NODES'); m.node_group = g
# ------------------------------------------------------------------ air and ground
def fog(density=.030, top=5.0, size=60):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 8, top/2)); o = bpy.context.object; o.name = 'fog'; o.scale = (size, size, top); m = bpy.data.materials.new('fog'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new; v = N('ShaderNodeVolumePrincipled'); v.inputs['Color'].default_value = (.80, .86, 1, 1); v.inputs['Anisotropy'].default_value = .35; g = N('ShaderNodeNewGeometry'); sx = N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'], sx.inputs[0]); mr = N('ShaderNodeMapRange'); mr.inputs[1].default_value = 0; mr.inputs[2].default_value = top; mr.inputs[3].default_value = density; mr.inputs[4].default_value = 0; L(sx.outputs[2], mr.inputs[0]); L(mr.outputs[0], v.inputs['Density']); O = N('ShaderNodeOutputMaterial'); L(v.outputs[0], O.inputs['Volume']); o.data.materials.append(m); return o
def wet_plaza(name='plaza', amount=.5):
    """Puddles: dark, smooth and mirror like, between patches of damp soil."""
    m = bpy.data.materials[name]; nt = m.node_tree; b = nt.nodes['Principled BSDF']; N = nt.nodes.new; L = nt.links.new; tc = N('ShaderNodeTexCoord'); nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 1.25; nz.inputs['Detail'].default_value = 3; L(tc.outputs['Object'], nz.inputs['Vector']); r = N('ShaderNodeMapRange'); r.inputs[1].default_value = amount+.01; r.inputs[2].default_value = amount+.055; L(nz.outputs[0], r.inputs[0]); w = r.outputs[0]
    old = b.inputs['Base Color'].links[0].from_socket; mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mu = N('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs[0].default_value = 1; L(old, mu.inputs[6]); mu.inputs[7].default_value = (.16, .15, .16, 1); L(w, mx.inputs[0]); L(old, mx.inputs[6]); L(mu.outputs[2], mx.inputs[7]); L(mx.outputs[2], b.inputs['Base Color'])
    rr = N('ShaderNodeMapRange'); rr.inputs[3].default_value = .62; rr.inputs[4].default_value = .035; L(w, rr.inputs[0]); L(rr.outputs[0], b.inputs['Roughness']); bp = b.inputs['Normal'].links[0].from_node; iv = N('ShaderNodeMapRange'); iv.inputs[3].default_value = .5; iv.inputs[4].default_value = .0; L(w, iv.inputs[0]); L(iv.outputs[0], bp.inputs['Strength'])
# ------------------------------------------------------------------ props
def well(loc):
    st = clay('stone', None); wd = clay('wood', None); B = MB(); D.MB.lathe(B, [(.62, 0), (.66, .05), (.66, .62), (.70, .66), (.70, .74), (.50, .74), (.48, .30), (.05, .28)], st, seg=36)
    for i in range(3):
        for j in range(14): a = TAU*(j+.5*(i % 2))/14; B.ell((math.cos(a)*.655, math.sin(a)*.655, .12+.2*i), (.05, .15, .09), st, rot=Euler((0, 0, a)), seg=10, n=6)
    for sx in (-1, 1): D.box(B, (sx*.66, 0, 1.0), (.10, .10, 2.0), wd, .02)
    B.tube([(-.82, 0, 1.92), (.82, 0, 1.92)], .055, wd, None, 12); B.tube([(-.10, 0, 1.92), (.10, 0, 1.92)], .12, wd, None, 16); B.tube([(.02, -.10, 1.90), (.03, -.10, 1.15)], .012, clay('rope', col('c9a878'), bump=0), None, 8); B.lathe([(.08, 0), (.13, .05), (.15, .16), (.11, .24), (.13, .27)], clay('brass', col('c8922e'), rough=.3, bump=.05), None, (.03, -.10, .88), seg=20); o = B.obj('well'); o.location = loc; return o
def vrindavan(loc):
    wh = clay('lime', col('e8dcc4'), rough=.8, bump=.2); rd = clay('geru', col('9c3b22'), rough=.8, bump=.2); B = MB()
    for z, s, h, m in ((.10, 1.05, .20, rd), (.27, .84, .16, wh), (.66, .56, .64, rd), (1.02, .74, .10, wh)): D.box(B, (0, 0, z), (s, s, h), m, .03)
    B.lathe([(.30, 1.06), (.34, 1.20), (.36, 1.24), (.28, 1.24), (.05, 1.20)], wh, seg=24); D.box(B, (0, -.275, .64), (.20, .05, .26), clay('niche', col('2a1510'), bump=0), .02)
    for i in range(7): B.ell((-.21+.07*i, -.283, .86), (.02, .01, .02), wh, seg=8, n=5)
    lf = clay('tulsi', col('4c8a3a'), bump=0); r = random.Random(3)
    for i in range(11): a = TAU*i/11; h = r.uniform(.35, .72); q = r.uniform(.06, .24); p1 = Vector((math.cos(a)*q, math.sin(a)*q, 1.22+h)); B.tube([(0, 0, 1.2), p1], .008, lf, None, 6); [B.ell(Vector((0, 0, 1.2)).lerp(p1, u)+Vector((r.uniform(-.05, .05), r.uniform(-.05, .05), 0)), (.045, .026, .010), lf, rot=Euler((r.uniform(-.6, .6), r.uniform(-.6, .6), r.random()*6)), seg=8, n=5) for u in np.linspace(.35, 1.05, 9)]
    o = B.obj('vrindavan'); o.location = loc; return o
def cart(loc, rz):
    wd = clay('wood', None); B = MB(); D.box(B, (0, 0, .78), (1.05, 1.9, .08), wd, .02)
    for sx in (-1, 1):
        for y in np.linspace(-.85, .85, 5): D.box(B, (sx*.50, y, .98), (.05, .05, .36), wd, .01)
        D.box(B, (sx*.50, 0, 1.16), (.05, 1.85, .05), wd, .01); B.tube([(sx*.34, -.9, .74), (sx*.10, -2.5, .42)], .045, wd, None, 10); x = sx*.66; B.tube([(x, .48*math.cos(a), .50+.48*math.sin(a)) for a in np.linspace(0, TAU, 33)], .045, wd, None, 10); B.ell((x, 0, .50), (.09, .10, .10), wd, seg=14, n=8)
        for k in range(8): a = TAU*k/8; B.tube([(x, .06*math.cos(a), .5+.06*math.sin(a)), (x, .46*math.cos(a), .5+.46*math.sin(a))], .022, wd, None, 8)
    hay = clay('hay', col('c99a3c'), rough=.9, noise=.3, bump=.9, scale=26); [B.ell((R.uniform(-.25, .25), R.uniform(-.65, .65), R.uniform(.95, 1.25)), (.36, .42, .24), hay, seg=16, n=10) for _ in range(9)]; o = B.obj('cart'); o.location = loc; o.rotation_euler.z = rz; return o
def pots(loc, k=3):
    B = MB(); pr = [(.05, 0), (.16, .03), (.215, .13), (.20, .23), (.12, .30), (.10, .33), (.135, .37), (.12, .37), (.06, .30)]; z = 0
    for i in range(k): s = 1-.2*i; B.lathe([(a*s, b*s) for a, b in pr], clay('pot%d' % (i % 2), col(('a8492a', '7d3420')[i % 2]), coat=.15), None, (0, 0, z), seg=26); z += .335*s
    B.lathe([(a*.8, b*.8) for a, b in pr], clay('pot1', None), None, (.42, -.05, 0), seg=26); o = B.obj('pots'); o.location = loc; return o
def bunting(a, b, sag=.55, n=16):
    """Cloth flags on a rope between two poles; they flutter in the wind."""
    a, b = Vector(a), Vector(b); C_ = ('e63946', 'ffb703', '1d9a8a', 'f7f0e0', 'f2711c', '2f7a35'); B = MB(); wd = clay('wood', None); P = lambda u: a.lerp(b, u)-Vector((0, 0, sag*4*u*(1-u))); B.tube([P(u) for u in np.linspace(0, 1, 40)], .010, clay('rope', None), None, 6); W_ = {}
    for q in (a, b): B.tube([(q.x, q.y, -.1), (q.x, q.y, q.z+.12)], .05, wd, None, 10)
    for i in range(n):
        u0, u1 = (i+.10)/n, (i+.90)/n; NX, NZ = 6, 8; k0 = len(B.v); V = []
        for z in range(NZ+1):
            for x in range(NX+1): p = P(u0+(u1-u0)*x/NX); v = z/NZ; V.append((p.lerp(P((u0+u1)/2), v*.96)-Vector((0, 0, .34*v))))
        B.add(V, [(z*(NX+1)+x, z*(NX+1)+x+1, (z+1)*(NX+1)+x+1, (z+1)*(NX+1)+x) for z in range(NZ) for x in range(NX)], clay('flag%d' % (i % 6), col(C_[i % 6]), rough=.8, bump=.05), None); W_.update({k0+j: (j//(NX+1))/NZ for j in range(len(V))})
    o = B.obj('bunting'); at = o.data.attributes.new('w', 'FLOAT', 'POINT'); at.data.foreach_set('value', np.array([W_.get(i, 0)**1.3 for i in range(len(o.data.vertices))], np.float32)); wind(o, .17, 7.5, 3.2); return o
def scarf_tail(n, color, length=.42):
    """Loose end of the scarf, tied at the back of the neck, moving in the wind."""
    arm = kit.ARM[n]; b = kit.bone(arm, 'spine3'); nz = arm.data.bones[kit.bone(arm, 'neck')].head_local.z
    for k, (sx, L_) in enumerate(((.10, length), (.02, length*.8))):
        NX, NZ = 5, 14; V = [((x/NX-.5)*(.085+.05*z/NZ), .11+.16*z/NZ+.03*math.sin(z*.5), -L_*(z/NZ)*.85) for z in range(NZ+1) for x in range(NX+1)]; B = MB(); B.add(V, [(z*(NX+1)+x, z*(NX+1)+x+1, (z+1)*(NX+1)+x+1, (z+1)*(NX+1)+x) for z in range(NZ) for x in range(NX)], clay(n+'_scarf', color, bump=.3), None); o = B.obj(f'{n}_tail{k}'); at = o.data.attributes.new('w', 'FLOAT', 'POINT'); at.data.foreach_set('value', np.repeat((np.arange(NZ+1)/NZ)**1.4, NX+1).astype(np.float32)); D.bone_child(o, arm, b, Vector((sx, .02, nz-.02)), (0, 0, .35 if k else .9)); wind(o, .16, 6.5+k, 9, k*2.)
def sparks(loc, t, n, power=1.):
    """Small embers that spray up, slow down, drift with the wind and fade."""
    m = glow('ember', (1, .34, .03), 7); B = MB(); B.ell((0, 0, 0), (.0085,)*3, m, seg=6, n=4); o0 = B.obj('ember'); me = o0.data; bpy.data.objects.remove(o0)
    for _ in range(n):
        o = inst('ember', me, loc); a = R.random()*TAU; v = Vector((math.cos(a)*R.uniform(.15, .65), math.sin(a)*R.uniform(.15, .65), R.uniform(.5, 1.7)))*power; L_ = R.randint(16, 34); f0 = kit.F(t); s0 = R.uniform(.6, 1.35); kit.key(o, 1, loc=loc, scale=.001, interp='CONSTANT')
        for i in range(0, L_+1, 2): q = i/30; d = (1-math.exp(-3*q))/3; kit.key(o, f0+i, loc=Vector(loc)+v*d+Vector((.35*q*q, .1*q*q, -.55*q*q)), scale=max(.001, s0*(1-(i/L_)**2)), interp='LINEAR' if i < L_-1 else 'CONSTANT')
def fireflies(c, n, rad, end):
    m = glow('firefly', (.85, 1, .25), 9)
    for i in range(n):
        B = MB(); B.ell((0, 0, 0), (.011,)*3, m, seg=8, n=6); o = B.obj('ff'); p = Vector(c)+Vector((R.uniform(-1, 1)*rad, R.uniform(-.4, 1)*rad, R.uniform(.2, 1.5))); a, b, q = R.uniform(.5, 1.3), R.uniform(.6, 1.5), R.uniform(0, 6)
        for f in range(1, kit.F(end)+4, 3): t = f/30; kit.key(o, f, loc=p+Vector((math.sin(t*a+q)*.35, math.cos(t*b+q)*.3, math.sin(t*1.7+q)*.16)), scale=max(.05, math.sin(t*2.6+q*3))**.6, interp='LINEAR')
