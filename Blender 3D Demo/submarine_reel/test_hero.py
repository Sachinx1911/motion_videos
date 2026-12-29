import bpy, sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
t0 = time.time(); bpy.ops.wm.read_factory_settings(use_empty=True)
import kit as K, hero as HR; from mathutils import Vector
K.world(); K.sun(50, -35, 3.6); s = bpy.context.scene; r = s.render; r.engine = 'BLENDER_EEVEE'; s.eevee.taa_render_samples = 16; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Punchy'
H = HR.make(sys.argv[-1]); print('BUILD', time.time()-t0); H.palm = 1
H.reach('Left', (.30, -.25, 1.10)); H.hand('Left', (.0, -.2, 1), (0, -1, 0)); H.fingers('Left', 5); H.reach('Right', (-.10, -.20, 1.36)); H.hand('Right', (.5, -.1, .8), (.2, 1, .1)); H.fingers('Right', 45)
cd = bpy.data.cameras.new('c'); c = K.link(bpy.data.objects.new('c', cd)); s.camera = c
def shot(n, loc, look, lens, w, h): c.location = loc; c.rotation_euler = (Vector(look)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens; r.resolution_x, r.resolution_y = w, h; r.filepath = os.path.abspath(f'out/hero_{sys.argv[-1]}_{n}.png'); bpy.ops.render.render(write_still=True)
shot('full', (.6, -4.2, 1.2), (0, 0, .9), 50, 540, 960); H.face(smile=.7, browup=.6); shot('smile', (.25, -.95, 1.58), (0, -.05, 1.56), 52, 540, 640); H.face(open=.9, eyewide=1, browup=1); H.look(12, 0); shot('shock', (-.35, -.95, 1.6), (0, -.05, 1.55), 52, 540, 640); print('ALL', time.time()-t0)
