"""Light and air. mood('golden') sets sky, sun, exposure and far haze; rig3(...) lights one hero like a studio."""
import bpy, math
from mathutils import Vector
from .core import P, R, col, link, bounds, flat
from .mats import M
# sky: low, middle, top colour; bg strength; sun: height, colour, power, softness; exposure; haze colour strength
MOODS = dict(
 noon=dict(sky=('#cfe6f8', '#62aaea', '#1f63c4'), bg=1.0, see=1.5, sun=(48, '#fff1d8', 5.0, .01), ex=.25, haze=.6), golden=dict(sky=('#ffc98a', '#f3bda0', '#4f8fd8'), bg=.8, see=2.3, sun=(18, '#ffd6a6', 4.2, .02), ex=.3, haze=.7), evening=dict(sky=('#ff8a4a', '#b0609c', '#22336f'), bg=.8, see=1.6, sun=(7, '#ff8a4a', 4.2, .03), ex=.45, haze=.75),
 night=dict(sky=('#33497c', '#16244c', '#080e24'), bg=1.5, see=.7, sun=(48, '#a9c4ff', 2.4, .01), ex=1.0, haze=.6, stars=1), overcast=dict(sky=('#d9dde0', '#c2c9cf', '#a3adb6'), bg=1.15, sun=(60, '#ffffff', 1.4, .5), ex=.25, haze=.8), storm=dict(sky=('#59636c', '#3c444d', '#23282f'), bg=.9, sun=(40, '#b9c8d8', 1.0, .3), ex=.6, haze=.85),
 studio_white=dict(sky=('#f4f4f2', '#f4f4f2', '#ffffff'), bg=.62, sun=None, ex=0, haze=0), studio_dark=dict(sky=('#59616e', '#3a404a', '#20242b'), bg=.8, sun=None, ex=.3, haze=0), tech=dict(sky=('#0b2238', '#081425', '#04070f'), bg=.8, sun=None, ex=.15, haze=.35), space=dict(sky=('#03050b', '#03050b', '#03050b'), bg=14, see=.05, sun=(25, '#fff6ea', 5.5, .004), ex=0, haze=0, stars=1.4), warm_room=dict(sky=('#5b4636', '#3f3027', '#2b211c'), bg=.8, sun=None, ex=.15, haze=0))
def mood(kind='noon', az=-45, height=None, sun=None, bg=None, exposure=None, haze=None):
    """az: where the sun stands, 0 = behind the camera, -90 = left, 180 = behind the subject."""
    P.mood_bed = dict(noon='playful', golden='warm', evening='warm', night='tense', overcast='calm', storm='tense', studio_white='playful', tech='tech', space='epic', warm_room='warm').get(kind, 'tech'); d = MOODS[kind]; w = bpy.data.worlds.new(kind); P.sc.world = w; w.use_nodes = True; nt = w.node_tree; N, L = nt.nodes.new, nt.links.new; b = nt.nodes['Background']; tc = N('ShaderNodeTexCoord'); s = N('ShaderNodeSeparateXYZ'); r = N('ShaderNodeValToRGB'); L(tc.outputs['Generated'], s.inputs[0]); L(s.outputs[2], r.inputs[0]); L(r.outputs[0], b.inputs[0]); e = r.color_ramp.elements; r.color_ramp.interpolation = 'EASE'; e[0].position = 0; e[1].position = .75; m = e.new(.18)
    for x, c in zip((e[0], e[1], e[2]), d['sky']): x.color = (*col(c), 1)
    b.inputs[1].default_value = d['bg'] if bg is None else bg; P.exposure = d['ex'] if exposure is None else exposure
    if d.get('stars'):
        v = N('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 130; sm = 1/(d['bg']*d.get('see', 1)); L(tc.outputs['Generated'], v.inputs['Vector']); q = N('ShaderNodeMapRange'); q.inputs['From Min'].default_value = .075; q.inputs['From Max'].default_value = .02; q.inputs['To Max'].default_value = 1; L(v.outputs['Distance'], q.inputs[0]); n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 60; L(tc.outputs['Generated'], n.inputs['Vector']); k = N('ShaderNodeMath'); k.operation = 'MULTIPLY'; L(q.outputs[0], k.inputs[0]); g = N('ShaderNodeMapRange'); g.inputs['From Min'].default_value = .5; g.inputs['From Max'].default_value = .7; g.inputs['To Max'].default_value = 3*d['stars']*sm; L(n.outputs[0], g.inputs[0]); L(g.outputs[0], k.inputs[1])
        a = N('ShaderNodeVectorMath'); a.operation = 'ADD'; L(r.outputs[0], a.inputs[0]); L(k.outputs[0], a.inputs[1]); L(a.outputs[0], b.inputs[0])
    st = b.inputs[1].default_value; see = d.get('see', 1)                 # the sky you look at may be brighter than the light it gives
    if see != 1: lp = N('ShaderNodeLightPath'); mr = N('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = st; mr.inputs['To Max'].default_value = st*see; L(lp.outputs['Is Camera Ray'], mr.inputs[0]); L(mr.outputs[0], b.inputs[1])
    h = d['haze'] if haze is None else haze; P.haze = (col(d['sky'][0]), h, st*see) if h else None
    if d['sun']: el, c, pw, an = d['sun']; q = bpy.data.lights.new('Sun', 'SUN'); q.energy = pw if sun is None else sun; q.color = col(c); q.angle = an; o = link(bpy.data.objects.new('Sun', q)); a, z = math.radians(el if height is None else height), math.radians(az); o.rotation_euler = Vector((math.sin(z)*math.cos(a), -math.cos(z)*math.cos(a), math.sin(a))).to_track_quat('Z', 'Y').to_euler(); return o
def area(loc, aim, power, size=1., color='#ffffff', name='area'):
    d = bpy.data.lights.new(name, 'AREA'); d.energy = power; d.size = size; d.color = col(color); o = link(bpy.data.objects.new(name, d)); o.location = loc; o.rotation_euler = (Vector(aim)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def lamp(loc, power=60, color='#ffb466', size=.05): d = bpy.data.lights.new('lamp', 'POINT'); d.energy = power; d.color = col(color); d.shadow_soft_size = size; o = link(bpy.data.objects.new('lamp', d)); o.location = loc; return o
def rig3(target, az=0, key=-40, ratio=4, warm='#ffe2bd', cool='#bcd4ff', rim=1., power=1.):
    """Key, fill and rim light sized to the subject. az = camera side; key = angle of the main light from the camera. ratio key:fill 2 happy, 4 normal, 8 drama."""
    p = bounds(target); c = sum(p, Vector())/len(p); s = max((q-c).length for q in p)*2; A = lambda a, h, k: c+Vector((math.sin(math.radians(a))*math.cos(math.radians(h)), -math.cos(math.radians(a))*math.cos(math.radians(h)), math.sin(math.radians(h))))*s*k; e = 26*s*s*power
    return [area(A(az+key, 38, 1.7), c, e, s*.6, warm, 'key'), area(A(az-key*1.2, 12, 1.9), c, e/ratio*1.5, s*1.5, cool, 'fill'), area(A(az+180-key*.8, 42, 1.6), c, e*1.1*rim, s*.4, '#ffffff', 'rim')]
def grade(bloom=.25, warm=0., contrast=None, vignette=.3, saturation=1.18): P.grade.update(bloom=bloom, warm=warm, vignette=vignette, saturation=saturation); P.look = contrast or P.look
def _finish():
    """Picture finish: haze by distance in the colour of the horizon, bloom, warm or cool, dark corners."""
    sc = P.sc; v = sc.view_settings; v.view_transform = 'AgX'; v.look = P.look; v.exposure = P.exposure; r = sc.render; r.use_motion_blur = True; r.motion_blur_shutter = .3; r.motion_blur_position = 'START'; e = sc.eevee; e.use_raytracing = True; e.taa_render_samples = 32
    g = dict(bloom=.25, warm=0., vignette=.3, saturation=1.18); g.update(P.grade); t = bpy.data.node_groups.new('grade', 'CompositorNodeTree'); t.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor'); sc.compositing_node_group = t; N, L = t.nodes.new, t.links.new; rl = N('CompositorNodeRLayers'); x = rl.outputs['Image']; far = getattr(P, 'far', None)
    def mix(a, b, f, how='MIX'):
        m = N('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = how; s = [i for i in m.inputs if i.type == 'RGBA']; L(a, s[0]); (L(b, s[1]) if hasattr(b, 'links') else setattr(s[1], 'default_value', b)); (L(f, m.inputs[0]) if hasattr(f, 'links') else setattr(m.inputs[0], 'default_value', f)); return [o for o in m.outputs if o.type == 'RGBA'][0]
    if P.haze and far:
        sc.view_layers[0].use_pass_mist = True; ms = sc.world.mist_settings; ms.start, ms.depth, ms.falloff = far[0], far[1], 'LINEAR'; c, h, bg = P.haze; k = N('ShaderNodeMath'); k.operation = 'MULTIPLY'; L(rl.outputs['Mist'], k.inputs[0]); k.inputs[1].default_value = h; inv = N('ShaderNodeMath'); inv.operation = 'LESS_THAN'; inv.inputs[1].default_value = .9995; L(rl.outputs['Mist'], inv.inputs[0]); q = N('ShaderNodeMath'); q.operation = 'MULTIPLY'; L(k.outputs[0], q.inputs[0]); L(inv.outputs[0], q.inputs[1]); x = mix(x, (*[i*bg for i in c], 1), q.outputs[0])
    if g['bloom']: b = N('CompositorNodeGlare'); b.inputs['Type'].default_value = 'Bloom'; b.inputs['Threshold'].default_value = 1.3; b.inputs['Strength'].default_value = g['bloom']; b.inputs['Size'].default_value = .55; L(x, b.inputs['Image']); x = b.outputs['Image']
    if g['warm']: w = g['warm']; x = mix(x, (1+.12*w, 1+.02*w, 1-.12*w, 1), 1., 'MULTIPLY')
    if g['saturation'] != 1: s = N('CompositorNodeHueSat'); s.inputs['Saturation'].default_value = g['saturation']; L(x, s.inputs['Image']); x = s.outputs[0]
    if g['vignette']: el = N('CompositorNodeEllipseMask'); el.inputs['Size'].default_value = (.95, .95); bl = N('CompositorNodeBlur'); z = P.w*.24; bl.inputs['Size'].default_value = (z, z); L(el.outputs[0], bl.inputs['Image']); x = mix(x, bl.outputs[0], g['vignette'], 'MULTIPLY')
    L(x, N('NodeGroupOutput').inputs[0])
