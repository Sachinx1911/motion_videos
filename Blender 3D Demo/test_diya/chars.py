"""Character check: new clothes with physics. blender -b --factory-startup -P chars.py -- outc build"""
import bpy, sys, os, math, time
from mathutils import Vector
SK = r'C:\Users\Sachin Laptop\.claude\skills\blender-story-shorts'; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.join(SK, 'scripts'), HERE]
import kit
argv = sys.argv[sys.argv.index('--')+1:]; END = 4.4; kit.setup(end_t=END, out_dir=os.path.join(HERE, argv[0]), mode='build')
from kit import *   # noqa
import diya as D, fx, outfit as O
from fx import to, mood, hop
from diya import col, clay
load_library(os.path.join(SK, 'assets', 'animations', 'UAL1_Standard.glb')); cream = col('f6e7c8')
D.add(dict(name='Chimni', base=col('f7a55c'), cloth=col('1c8f86'), paint=cream, eye=1.22), .84, ['Idle_Loop']); D.add(dict(name='Ajoba', base=col('e0a872'), cloth=col('f3ead8'), paint=col('b3261e'), fat=1.08, brow=(.8, .78, .74), mustache=1), 1.20, ['Idle_Loop'])
O.dress_chimni(); O.dress_ajoba(); C, J = (-.43, -.25, 0), (.42, 0, 0)
for n, p in (('Chimni', C), ('Ajoba', J)): pose(n, -1, p, 0); act(n, 'Idle_Loop', -1, offset=.4*len(n) % 1); fx.controls(n); mood(n, -1, 'happy', .01); to(n, -1, .01, turn=0)
to('Chimni', .5, .3, turn=22, nod=-10, gx=.4, gz=.4); to('Ajoba', .5, .3, turn=-18, nod=10, gx=-.5, gz=-.4)
pose('Chimni', .95, C, 0, interp='EASE'); pose('Chimni', 2.25, C, 360); to('Chimni', .85, .35, outL=58, outR=58, turn=0, nod=-4, gx=0, gz=0); mood('Chimni', 1.0, 'laugh', .3); to('Chimni', 2.3, .4, outL=8, outR=8); hop('Chimni', 2.75, .12)
mood('Ajoba', 1.3, 'laugh', .3); [to('Ajoba', 1.4+.3*i, .2, sway=(4, -4)[i % 2], tilt=(5, -5)[i % 2]) for i in range(4)]; to('Ajoba', 2.6, .3, sway=0, tilt=0, turn=0, nod=0, gx=0, gz=0); pose('Ajoba', 2.7, J, 0, interp='EASE'); pose('Ajoba', 4.1, J, 360); to('Ajoba', 2.7, .4, outL=40, outR=40); to('Ajoba', 3.9, .3, outL=5, outR=5)
[fx.bake(n, END) for n in ('Chimni', 'Ajoba')]; D.flame('Chimni', [(0, 1.)], END, energy=5); D.flame('Ajoba', [(0, 1.05)], END, energy=5)
# plain evening stage
B = D.MB(); B.lathe([(.01, 0), (1.9, 0), (2.0, -.02), (2.04, -.10)], clay('stage', col('8f5a3c'), rough=.8, noise=.18, bump=.3, scale=3), seg=80); B.obj('stage')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.045, .085, .17, 1); bg.inputs[1].default_value = 1.
N_, L_ = w.node_tree.nodes.new, w.node_tree.links.new; tc = N_('ShaderNodeTexCoord'); sx = N_('ShaderNodeSeparateXYZ'); cr = N_('ShaderNodeValToRGB'); L_(tc.outputs['Window'], sx.inputs[0]); L_(sx.outputs[1], cr.inputs[0]); L_(cr.outputs[0], bg.inputs[0]); cr.color_ramp.elements[0].position = .30; cr.color_ramp.elements[0].color = (.10, .13, .22, 1); cr.color_ramp.elements[1].position = .85; cr.color_ramp.elements[1].color = (.012, .025, .075, 1)
for loc, e, s, c in (((-2.4, -3.4, 3.2), 190, 1.8, (1, .90, .76)), ((2.8, -2.6, 1.8), 60, 2.2, (.75, .85, 1)), ((1.2, 2.8, 2.8), 170, 1.2, (1, .78, .5)), ((-2.2, 2.4, 2.4), 110, 1.2, (.6, .75, 1))):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'DISK'; l.energy = e; l.size = s; l.color = c; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector((0, 0, .7))-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
shot(0, END, (.10, -3.75, .95), (-.08, -3.55, .90), (0, 0, .86), (0, 0, .86), lens=58, fstop=8)
sc.eevee.use_raytracing = True; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .3; sc.render.motion_blur_position = 'START'
finish('chars', exposure=.15, look='AgX - Medium High Contrast'); t = time.time(); O.simulate(); print('P cloth', round(time.time()-t, 1), 's'); bpy.ops.wm.save_mainfile()
