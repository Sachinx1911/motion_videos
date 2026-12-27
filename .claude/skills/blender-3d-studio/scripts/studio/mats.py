"""Materials. M('steel'), M('paint', '#c0392b'), M('glow', '#00e5ff', emit=4). No picture files: everything is made from noise, so it works at any size."""
import bpy
from .core import col
# color, rough, metal, coat, sss (light goes in), emit, alpha, trans (glass), bump = (size of the grain in metres, strength), vary = (how much the colour changes, size), stretch = grain direction, wear = rough patches
PRE = dict(
 clay=dict(color='#d9a066', rough=.58, sss=.12, bump=(.05, .05)), skin=dict(color='#c98a5e', rough=.52, sss=.18), plastic=dict(color='#d8d8d8', rough=.32, coat=.3), rubber=dict(color='#1b1b1d', rough=.85, bump=(.01, .15)),
 paint=dict(color='#5d6b55', rough=.42, coat=.15, vary=(.12, .6), wear=.12), gloss=dict(color='#c0392b', rough=.18, coat=1), steel=dict(color='#b9bdc2', rough=.28, metal=1, wear=.12), dark_steel=dict(color='#4a4e55', rough=.38, metal=1, wear=.15), brushed=dict(color='#c4c7cb', rough=.33, metal=1, bump=(.004, .08), stretch=(1, 40, 1)),
 gold=dict(color='#e8b04a', rough=.22, metal=1, wear=.08), copper=dict(color='#c8734a', rough=.28, metal=1, wear=.1), brass=dict(color='#c9a14e', rough=.3, metal=1, wear=.1), rust=dict(color='#7a3d1d', rough=.9, vary=(.5, .08), bump=(.02, .5)),
 glass=dict(color='#eaf6ff', rough=.03, trans=1), screen=dict(color='#07131c', rough=.12, coat=1), water=dict(color='#0f4c5c', rough=.06, bump=(.6, .22), moving=.35), sea=dict(color='#0a2f45', rough=.09, bump=(3.5, .35), moving=.25), ice=dict(color='#cfe9f5', rough=.15, sss=.4, bump=(.3, .2)),
 wood=dict(color='#8a5a33', rough=.6, vary=(.45, .05), stretch=(1, 14, 14), bump=(.02, .15)), bark=dict(color='#5a4130', rough=.9, vary=(.5, .06), stretch=(9, 9, 1.2), bump=(.05, .9)), stone=dict(color='#8b867d', rough=.88, vary=(.35, .35), bump=(.12, .6)), concrete=dict(color='#a7a49d', rough=.85, vary=(.18, .9), bump=(.03, .15)), plaster=dict(color='#e9dfcf', rough=.88, vary=(.08, .7), bump=(.04, .08)), brick=dict(color='#a4492f', rough=.88, vary=(.3, .15), bump=(.03, .4)), asphalt=dict(color='#3a3a3c', rough=.9, vary=(.15, .5), bump=(.012, .5)),
 soil=dict(color='#7a4a2e', rough=.95, vary=(.35, .8), bump=(.06, .5)), mud=dict(color='#5b3a26', rough=.35, vary=(.3, .7), bump=(.25, .4), wear=.4), sand=dict(color='#d8b683', rough=.95, vary=(.12, 1.4), bump=(.25, .25)), snow=dict(color='#eef4fb', rough=.7, sss=.25, bump=(.3, .15)), grass=dict(color='#5d8a35', rough=.75, vary=(.4, .5), sss=.1), field=dict(color='#6b8f3c', rough=.95, vary=(.4, 6), bump=(.4, .3)), leaf=dict(color='#3f7d2c', rough=.45, sss=.2, vary=(.3, .3)), rockface=dict(color='#77695c', rough=.95, vary=(.45, 25), bump=(9, .9)),
 cloth=dict(color='#b03a48', rough=.9, bump=(.004, .15)), leather=dict(color='#5a3321', rough=.5, bump=(.012, .25), coat=.1), hair=dict(color='#17110e', rough=.42, bump=(.012, .3), stretch=(1, 1, .08)), paper=dict(color='#f7f1e3', rough=.8), cream=dict(color='#f6e7c8', rough=.7), black=dict(color='#111214', rough=.5), white=dict(color='#f2f2f0', rough=.5), eye=dict(color='#0c0a09', rough=.05, coat=1),
 smoke=dict(color='#dcd9d4', rough=1, sss=.35, bump=(.35, .5)), dark_smoke=dict(color='#3b3835', rough=1, sss=.1, bump=(.35, .6)), cloud=dict(color='#ffffff', rough=1, sss=.6, emit=.12), lava=dict(color='#ff4a12', rough=.8, emit=3, vary=(.9, .4)), glow=dict(color='#ffb347', emit=4, flat=True), holo=dict(color='#39d5ff', emit=1.6, alpha=.22, flat=True, edge=True), beam=dict(color='#39ffb0', emit=1.0, alpha=.13, flat=True), painted=dict(color='#ffffff', rough=.6, sss=.1, vcol=True))
CACHE = {}
def M(kind='clay', color=None, **over):
    """A material by name. Change anything: M('steel', rough=.5), M('cloth', '#1d7a6f')."""
    k = (kind, str(color), str(sorted(over.items())))
    if k in CACHE:
        try: CACHE[k].name; return CACHE[k]
        except ReferenceError: CACHE.clear()
    d = dict(PRE[kind]); d.update(over); d['color'] = color or d['color']; CACHE[k] = m = _make(kind, **d); return m
def _make(name, color, rough=.5, metal=0, coat=0, sss=0, emit=0, alpha=1, trans=0, bump=None, vary=None, stretch=None, wear=0, flat=False, edge=False, vcol=False, moving=0, scale=1.):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes.new, nt.links.new; c = (*col(color), 1); b = nt.nodes['Principled BSDF']; out = nt.nodes['Material Output']; m.diffuse_color = c
    if flat:                                                               # light only: beams, holograms, signs
        nt.nodes.remove(b); e = N('ShaderNodeEmission'); e.inputs[0].default_value = c; e.inputs[1].default_value = emit
        if alpha < 1:
            m.surface_render_method = 'BLENDED'; t = N('ShaderNodeBsdfTransparent'); x = N('ShaderNodeMixShader'); x.inputs[0].default_value = alpha; L(t.outputs[0], x.inputs[1]); L(e.outputs[0], x.inputs[2]); L(x.outputs[0], out.inputs[0]); m['alpha'] = 1
            if edge: w = N('ShaderNodeLayerWeight'); w.inputs[0].default_value = .35; r = N('ShaderNodeMapRange'); r.inputs['To Min'].default_value = alpha*.35; r.inputs['To Max'].default_value = min(1, alpha*3.5); L(w.outputs['Facing'], r.inputs[0]); L(r.outputs[0], x.inputs[0])
        else: L(e.outputs[0], out.inputs[0])
        return m
    I = b.inputs; I['Base Color'].default_value = c; I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .12; I['Subsurface Weight'].default_value = sss; I['Subsurface Scale'].default_value = .05*scale; I['Transmission Weight'].default_value = trans; I['Alpha'].default_value = alpha
    if emit: I['Emission Color'].default_value = c; I['Emission Strength'].default_value = emit
    if trans: m.use_raytrace_refraction = True; I['IOR'].default_value = 1.33 if name == 'water' else 1.45
    if alpha < 1: m.surface_render_method = 'DITHERED'
    src = None
    if vcol: a = N('ShaderNodeAttribute'); a.attribute_name = 'paint'; src = a.outputs['Color']; L(src, I['Base Color'])
    if not (bump or vary or wear): return m
    tc = N('ShaderNodeTexCoord'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch or (1, 1, 1); L(tc.outputs['Object'], mp.inputs[0])
    def noise(size, det=5):
        n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1/(size*scale); n.inputs['Detail'].default_value = det; L(mp.outputs[0], n.inputs['Vector']); return n
    if vary:
        n = noise(vary[1]); r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .3; r.inputs['From Max'].default_value = .7; r.inputs['To Min'].default_value = 1-vary[0]; r.inputs['To Max'].default_value = 1+vary[0]*.55; L(n.outputs[0], r.inputs[0]); x = N('ShaderNodeVectorMath'); x.operation = 'SCALE'; x.inputs[0].default_value = c[:3]; L(r.outputs[0], x.inputs['Scale']); (L(src, x.inputs[0]) if src else None); L(x.outputs[0], I['Base Color']); (L(x.outputs[0], I['Emission Color']) if emit else None)
    if wear: n = noise(.35, 7); r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .35; r.inputs['From Max'].default_value = .65; r.inputs['To Min'].default_value = max(.03, rough-wear); r.inputs['To Max'].default_value = min(1, rough+wear); L(n.outputs[0], r.inputs[0]); L(r.outputs[0], I['Roughness'])
    if bump:
        n = noise(bump[0], 6); q = N('ShaderNodeBump'); q.inputs['Strength'].default_value = bump[1]; q.inputs['Distance'].default_value = bump[0]*.35*scale; L(n.outputs[0], q.inputs['Height']); L(q.outputs[0], I['Normal'])
        if moving: n.noise_dimensions = '4D'; f = n.inputs['W'].driver_add('default_value').driver; f.type = 'SCRIPTED'; f.expression = f'frame/30*{moving}'
    return m
