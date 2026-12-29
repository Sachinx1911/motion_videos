"""Lift reel in Blender. blender -b -P reel.py -- <mode> <outdir> [...]
stills  out pct samples t1 t2 ...   |  frames out pct samples step first last (render every step-th of 30 fps frames, skip existing)"""
import sys, os, time, warnings; warnings.filterwarnings('ignore'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sets import *
A = sys.argv[sys.argv.index('--')+1:]; mode, out, pct, spp = A[0], A[1], int(A[2]), int(A[3]); os.makedirs(out, exist_ok=True); tb = time.time()
sc = new_scene(spp, 1080, 1920, pct); K = cast(); L = Lift(); CI = City(); SH = Shaft(); W = bpy.data.worlds.new('w'); sc.world = W; W.use_nodes = True; nt = W.node_tree; bg = nt.nodes['Background']; BG = bg.inputs; b2 = nt.nodes.new('ShaderNodeBackground'); mx = nt.nodes.new('ShaderNodeMixShader'); lpn = nt.nodes.new('ShaderNodeLightPath'); nt.links.new(lpn.outputs['Is Camera Ray'], mx.inputs[0]); nt.links.new(bg.outputs[0], mx.inputs[1]); nt.links.new(b2.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], [n for n in nt.nodes if n.type == 'OUTPUT_WORLD'][0].inputs[0]); sc.view_settings.use_white_balance = True; sc.view_settings.white_balance_temperature = 5500; sc.view_settings.exposure = .1
cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36; cam.dof.use_dof = True; cam.clip_start = .03; cam.clip_end = 400
r, m, k, a = K['ravi'], K['mina'], K['kaka'], K['asha']; S = math.sin; cl = lambda x: max(0, min(1, x)); lp = lambda p, q, u: p+(q-p)*u; mix = lambda p, q, u: [lp(x, y, u) for x, y in zip(p, q)]; N = lambda t, p, q: cl((t-p)/(q-p))
def ez(x): x = cl(x); return 4*x**3 if x < .5 else 1-(-2*x+2)**3/2
def bk(x): x = cl(x); return 1+2.7*(x-1)**3+1.7*(x-1)**2
def view(mm, p, q, f=2.0, foc=None, off=0):
    p = Vector((p[0]+off, p[1], p[2])); q = Vector((q[0]+off, q[1], q[2])); co.location = P(*p); co.rotation_euler = (P(*q)-P(*p)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = mm; cam.dof.focus_distance = foc if foc else (q-p).length; cam.dof.aperture_fstop = f
br = lambda t, i=0: .006*S(t*2.6+i)
def bl(t, i=0): x = (t+i*.83) % 2.3; return max(0, 1-abs(x-1.9)/.09)
def tap(t, i): return ((0, 0), (0, 0, -.30*max(0, S(t*11+i))))
def sit(t, push=0, **q): d = dict(sit=1, leg=((-1.5, 1.42, .1), (-1.5, 1.42, .1)), L=(-.38-.5*push, -.22, -.75+.3*push), R=(-.38-.5*push, .22, -.75+.3*push), br=br(t), blink=bl(t, 1)); d.update(q); return d
def s1a(t): L.door(ez(N(t, .1, 1.1))); r.at(-.30, 1.0, pi); r.pose(dict(br=br(t), blink=bl(t))); view(lp(29, 33, ez(t/1.75)), mix((.62, 1.45, 4.2), (.42, 1.42, 2.9), ez(t/1.75)), (-.02, 1.28, -.6), 2.5, lp(3.4, 2.2, ez(t/1.75)))
def s1b(t): r.at(-.20, -.62, pi); u = bk(N(t, .1, .5)); r.pose(dict(brow=.016*u, wide=u, o=t > .12, head=(0, 0, .08*u), br=br(t), L=(-.4*u, -.3, -1.5*u), R=(-.4*u, .3, -1.5*u), fin=(1, 1))); view(lp(33, 38, ez(t/1.5)), (.40, 1.50, .32), (-.05, 1.22, -1.6), 2.2, 2.75)
def s2a(t): r.at(-.10, -.66, pi); s = S(t*8); r.pose(dict(R=(-2.1+.12*s, .16, -1.75-.18*s), head=(.05, .16*S(t*2), .09), gaze=(.15, 0), br=br(t), mouth='smile', blink=bl(t, .4), fin=(0, 1))); view(lp(36, 45, ez(t/2.1)), mix((.46, 1.56, .2), (.38, 1.52, .12), ez(t/2.1)), (-.04, 1.26, -1.6), 2.2, 2.6)
def s2b(t): L.vis(L.mir, False); L.front.data.energy = 4; r.at(0, -.30, pi); e = 1-N(t, 1.1, 1.5); r.pose(dict(fin=(0, 1), palm=(0, -pi/2), head=(0, .42*S(t*9)*e, 0), mouth='grin', brow=.008, br=br(t), R=(-1.25, .10, -1.85, .22*S(t*14)*e))); view(lp(29, 33, ez(t/1.7)), (.06, 1.42, -1.50), (-.05, 1.36, -.3), 3)
def s3a(t): CI.set(t*.95); CI.sky.location = P(0, 72, -48); CI.sky.rotation_euler = (0, 0, 0); view(29, mix((-4, 3.2, 22), (6, 13, 29), ez(t/2.6)), mix((0, 11, -6), (0, 12.5, -8), ez(t/2.6)), .07, None, CI.X)
def s3b(t): CI.set(t+2.3); CI.sky.location = P(0, 47, -50); CI.sky.rotation_euler = Rj(.66, 0, 0).to_euler(); view(20, mix((1.6, 1.0, 9.0), (-1.4, 1.3, 7.2), ez(t/2.4)), (0, 15.2, -6), .12, 13, CI.X)
def s4a(t):
    L.door(0); L.dialset(lp(8.6, 7.6, ez(t/2.2))); m.at(-.62, .95, 2.55); m.pose(dict(sad=1, head=(-.06, .55, 0), gaze=(.3, .1), L=(-.62, .30, -1.55), R=(-.62, -.30, -1.55), leg=tap(t, 0), br=br(t), blink=bl(t)))
    r.at(.05, 1.35, 1.95); r.pose(dict(sad=1, head=(-.12, .35+.12*S(t*2), .05), gaze=(.2, .1), R=(-.95, .1, -1.5+.15*S(t*13)), leg=tap(t, 2), br=br(t, 1), blink=bl(t, .7))); k.at(.70, .95, 3.95); k.pose(dict(sad=1, head=(-.12, -.5, 0), L=(-.1, -.3, -1.7), leg=tap(t, 4), br=br(t, 2), blink=bl(t, .3)))
    view(31, mix((-1.7, 1.25, 4.0), (-.9, 1.32, 4.1), ez(t/2.2)), mix((0, 1.22, .7), (.05, 1.26, .7), ez(t/2.2)), 2.5, 3.0)
def s4b(t): L.door(0); q = ez(t/1.9)*pi*5; L.time(-1.2-q, -5.2-q/12); view(lp(46, 56, ez(t/1.9)), (1.10, 1.80, 2.15), (1.44, 2.02, .3), 1.6)
def s5a(t): SH.set(t, 4.3+t*.42, K); view(34, mix((3.4, 5.4, 11.5), (2.0, 7.0, 11), ez(t/2.6)), mix((0, 5.9, 0), (0, 6.9, 0), ez(t/2.6)), .5, None, SH.X)
def s5b(t): SH.set(t, 8.2+t*.2, K, t); T0 = SH.TOP; view(36, mix((1.6, T0+2.9, 6.0), (.6, T0+2.6, 5.0), ez(t/2.1)), mix((.1, T0+1.0, .8), (.12, T0+1.15, .8), ez(t/2.1)), .9, None, SH.X)
def s6a(t): u = ez(N(t, .1, 1.7)); L.mir.location = P(lp(-.35, 0, u), lp(1.5, MY, u), lp(1.5, -CD+.02, u)); L.mir.rotation_euler = Rj(0, lp(-.9, 0, u), lp(.12, 0, u)).to_euler(); L.mir.scale = (lp(.82, 1, u),)*3; view(30, mix((.35, 1.42, 3.9), (.12, 1.4, 2.6), ez(t/2.1)), (0, 1.32, -1.2), 2.5, lp(3.2, 3.8, u))
def s6b(t): r.at(lp(-1.5, -.02, ez(N(t, -.2, 1.5))), .95, lp(pi/2, pi, ez(N(t, .8, 1.5)))); w = 1-N(t, 1.3, 1.6); r.pose(dict(leg=((-.45*S(t*9)*w, max(0, .7*math.cos(t*9))*w), (.45*S(t*9)*w, max(0, -.7*math.cos(t*9))*w)), L=(.4*S(t*9)*w, -.09, -.3), R=(-.4*S(t*9)*w, .09, -.3), mouth='grin', br=br(t))); view(33, mix((-.30, 1.55, .50), (.40, 1.42, .40), ez(t/2.4)), (0, 1.25, -1.55), 2.5, 3.6)
def s7a(t):
    s = S(t*8); m.at(-.42, -.5, pi); m.pose(dict(R=(-2.1+.1*s, .16, -1.75), fin=(0, 1), head=(0, .15, -.10), br=br(t))); k.at(0, -.98, pi); k.pose(dict(L=(-1.25, .05, -1.8+.1*s), head=(0, .1*S(t*2), 0), br=br(t, 1))); r.at(.44, -.5, pi); r.pose(dict(L=(-2.1+.1*s, -.16, -1.75), fin=(1, 0), head=(.05, -.15, .12), br=br(t, 2), mouth='grin'))
    view(27, mix((-.25, 1.85, 1.6), (.25, 1.8, 1.35), ez(t/2.4)), (0, 1.22, -1.5), 3, 3.6)
def s7b(t): L.vis(L.mir, False); L.front.data.energy = 4; m.at(-.37, -.20, pi); m.pose(dict(head=(0, -.12, .14*S(t*3)), gaze=(-.1, 0), br=br(t), blink=bl(t, .2))); r.at(.37, -.20, pi); r.pose(dict(head=(0, .15, -.14*S(t*3)), mouth='grin', br=br(t, 1), blink=bl(t, .9))); k.at(0, -.46, pi); k.pose(dict(brow=.012, head=(-.04, 0, .05*S(t*2)), br=br(t, 2), mouth='smile', blink=bl(t, .5), wide=.5)); view(lp(25, 29, ez(t/2.1)), (0, 1.48, -1.51), (0, 1.34, -.3), 3.5, 1.05)
def s8a(t): L.vis(L.mir, False); a.at(.0, -.95, 0); a.show(False); view(25, mix((.35, 1.5, 1.7), (.25, 1.48, 1.3), ez(t/2.4)), (0, 1.2, -1.55), 3)
def s8b(t): u = ez(N(t, 0, .6)); L.mir.scale = (1, 1, max(.01, u)); L.mir.location = P(0, MY+MH/2*(1-u), -CD+.02); view(25, mix((.25, 1.48, 1.3), (-.2, 1.42, 1.1), ez(t/2.3)), (0, 1.2, -1.55), 3.5, 3.4)
def s9a(t): z = lp(3.6, 2.75, ez(t/2.6)); L.dim(.10, W); L.wcput(0, z, pi, -(3.6-z), a); a.pose(sit(t, .5+.5*S(t*3), gaze=(-.2, 0))); L.aim((1.4, 2.9, z+.9), (0, .4, z), 210); view(40, mix((1.6, .42, z+.75), (1.5, .8, z+.35), ez(t/2.5)), mix((.05, .36, z), (0, .80, z-.05), ez(t/2.5)), 1.2, 1.6)
def s9b(t): u = ez(N(t, .2, 1.5)); L.dim(lp(.10, 1, u), W); L.door(ez(N(t, .3, 1.2))); z = lp(2.75, 1.35, ez(N(t, .4, 2.4))); L.wcput(0, z, pi, 3.6-z, a); a.pose(sit(t, .5+.5*S(t*5)*N(t, .4, .7))); L.aim((1.4, 2.9, z+.9), (0, .5, z), lp(210, 0, u)); view(30, mix((1.0, 1.5, 5.0), (.75, 1.55, 4.1), ez(t/2.5)), mix((0, .95, 2.4), (0, 1.15, 0), ez(t/2.5)), 2.5, lp(2.6, 2.9, ez(t/2.5)))
def s10a(t):
    L.vis(L.cabT, False); L.vis(L.lobT, False); w = .42*S(N(t, .5, 2.7)*pi*3) if t > .5 else 0; L.wcput(0, -.80, pi+w, w*.3, a); a.pose(sit(t, .5, sad=1, head=(-.25, w*.9, 0))); u = max(.01, bk(N(t, .3, .8))); L.vis(L.ring, u > .02); L.ring.scale = (u,)*3; h = abs(S((t-1)*6)) if t > 1 else 0
    for e in L.hits: L.vis(e, t > 1); e.scale = (.6+.7*h,)*3
    view(30, mix((0, 5.0, .75), (0, 4.5, .45), ez(t/2.7)), (0, .2, -.62), 1.2, 4.0)
def s10b(t): L.wcput(-.14, -.78, pi, 0, a); g = ez(N(t, .5, 1.1)); a.pose(sit(t, 0, brow=.010, head=(-.02, .10-.22*g, 0), gaze=(.35*g, -.05), wide=.4)); L.vis(L.bag, True); L.bag.location = P(.42, 0, 1.35); view(lp(23, 29, ez(t/2.3)), mix((.42, 1.66, .02), (.37, 1.64, -.05), ez(t/2.3)), mix((.02, 1.06, -1.6), (.12, 1.06, -1.6), ez(t/2.3)), 3, 2.35)
def s10c(t):
    for g in (L.cabR, L.facR, L.lobR, L.lobT, L.cabT): L.vis(g, False)
    L.vis(L.ext, True)
    L.vis(L.bag, True); L.bag.location = P(.62, 0, 1.6); q = ez(N(t, .7, 2.8)); z = lp(-.78, .72, q); L.wcput(lp(0, -.42, ez(N(t, 1.5, 2.8))), z, pi-.18*S(N(t, 1.5, 2.9)*pi), -(z+.78), a); a.pose(sit(t, .5+.5*S(t*5)*N(t, .6, .9), gaze=(0, 0))); L.sight(Vector((L.wc.location.x+.03, 1.20, z-.25)), Vector((.62, .45, 1.6)), N(t, .05, .6), t)
    view(30, mix((4.4, 2.7, -.25), (4.0, 2.5, .5), ez(t/3)), mix((-.1, .92, -.05), (-.05, .90, .25), ez(t/3)), 1.8)
def s11(t):
    L.door(1-ez(N(t, 2.9, 3.9))); w = .45*S(t*9); L.wcput(0, -.62, 0, 0, a); a.pose(sit(t, 0, R=(-2.6, .32, -.35, w), fin=(0, 1), palm=(0, pi/2), mouth='grin', head=(0, 0, .06*S(t*3)))); a.root.location = P(0, -.175, -.71); r.at(-.46, -1.12); r.pose(dict(L=(-2.6, -.10, -.35, -w), fin=(1, 0), palm=(-pi/2, 0), mouth='grin', br=br(t), head=(0, .1, .05), blink=bl(t))); m.at(.46, -1.12); m.pose(dict(head=(0, -.1, .08*S(t*3)), br=br(t, 2), blink=bl(t, .6))); k.at(0, -1.28); k.pose(dict(br=br(t, 1), brow=.01, blink=bl(t, .3)))
    view(31, mix((.1, 1.35, 2.7), (0, 1.42, 4.4), ez(t/4)), (0, 1.30, -.4), 2.8, lp(3.3, 5.0, ez(t/4)))
F = [s1a, s1b, s2a, s2b, s3a, s3b, s4a, s4b, s5a, s5b, s6a, s6b, s7a, s7b, s8a, s8b, s9a, s9b, s10a, s10b, s10c, s11]
TL = [(0,1.25,1.35),(1.25,2.3,1.3),(2.3,4.05,1.2),(4.05,5.2,1.15),(5.2,7.4,1.0),(7.4,8.55,1.4),(8.55,11.1,.85),(11.1,12.9,1.05),(12.9,14.6,1.3),(14.6,16.2,1.25),(16.2,18.9,.78),(18.9,20.25,1.4),(20.25,22.0,1.3),(22.0,24.2,.95),(24.2,25.5,1.2),(25.5,28.35,.8),(28.35,29.5,1.5),(29.5,30.8,1.7),(30.8,34.0,.84),(34.0,35.65,1.35),(35.65,38.9,.92),(38.9,44.5,.8)]
def state(T_):
    i = next((j for j, q in enumerate(TL) if q[0] <= T_+1e-6 < q[1]), 21); f = F[i]; L.reset(W); [p.show(False) for p in K.values()]; CI.c.hide_render = f not in (s3a, s3b); SH.c.hide_render = f not in (s5a, s5b); L.c.hide_render = f in (s3a, s3b, s5a, s5b)
    BG[0].default_value = lin('#f3e6d0' if not L.c.hide_render else '#a9cfe0'); 
    b2.inputs[0].default_value = lin('#4894b2' if f in (s3a, s3b) else '#1f7a74'); b2.inputs[1].default_value = 1 if L.c.hide_render else .55
    if L.c.hide_render: BG[1].default_value = .55 if f in (s3a, s3b) else .45
    f((T_-TL[i][0])*TL[i][2])
def shoot(path): sc.render.filepath = path; bpy.ops.render.render(write_still=True)
print('build', round(time.time()-tb, 1), 's')
if mode == 'stills':
    for x in A[4:]: t = time.time(); state(float(x)); shoot(f'{out}/{float(x):05.2f}.png'); print(x, round(time.time()-t, 1), 's')
elif mode == 'frames':
    step, f0, f1 = map(int, A[4:7]); t = time.time(); n = 0
    for f in range(f0, f1, step):
        p = f'{out}/{f:05d}.png'
        if os.path.exists(p) and os.path.getsize(p) > 1000: continue
        state(f/30); shoot(p); n += 1
        if n % 40 == 0: print(f, n, 'done', round((time.time()-t)/n, 2), 's/frame')
    print('finished', n, round(time.time()-t))
