"""Submarine reel v2 "Vihir": 15 storyboard pictures, one a second. Every picture has its own set, 40 m apart."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from parts import *
from studio.people import WHO
project(15, '9:16'); mood('noon', az=-32, haze=0); grade(bloom=.2, vignette=.18, saturation=1.1)
X = lambda n: (n-1)*40.; MANGO, CORAL, DEEP = ('#ffe070', '#ffb300'), ('#ffc08a', '#ee5a4a'), ('#7a4bb0', '#2a1a5e')
person('Ganya', 1.25, 'child', top='#fbf4e4', bottom='#c81f2d', hair='short', skin='#a9683f', trim='#1747d1'); place('Ganya', 0, (0, -200, 0), 0); UP = .27; Z0 = dict(nod=0, turn=0, lean=0, bow=0, twist=0, armL=0, armR=0, outL=0, outR=0, bendL=0, bendR=0, lookx=0, looky=0)
def G(n, loc, yaw=0, mood_='happy', clip='Idle_Loop', **k): t = n-1; place('Ganya', t, (X(n)+loc[0], loc[1], loc[2]), yaw); act('Ganya', clip, t, blend=.01); feel('Ganya', t, mood_, .01); do('Ganya', t, .01, **{**Z0, **k})
def craft(n, z, y=.72, dx=0, rot=(0, 0, 0), parts=(), **k):
    g = group(drum(**k)+list(flat(parts)), name='craft'); g.location = (X(n)+dx, y, z); g.rotation_euler = [math.radians(a) for a in rot]; return g
def park(o): o.location.y += 400; return True
def S(n, look, **k): shot(n-1, n, look if not isinstance(look, tuple) else (X(n)+look[0], look[1], look[2]), move='static', fstop=k.pop('fstop', 8), **k)
ONLY = [int(a) for a in os.environ.get('ONLY', '').split()]; on = lambda *n: not ONLY or bool(set(n) & set(ONLY))      # ONLY="7 15" builds just these pictures
if on(3, 4, 5, 6, 8, 9, 10): W0 = well(); W0.location = (0, 900, 0)
for n in (3, 4, 5, 6, 8, 9, 10):
    if on(n): copy(W0, (X(n), 0, 0)); wellwater(X(n))
FI = fish(); FI.location = (0, 900, 0); E = elephant(); E.location = (0, 900, 0); D_ = dict(front=.26, cols=('#050d30', '#0b2f6e', '#0f5f9c'), amp=0)
wd = [weed(1.3, c, i) for i, c in enumerate(('#e0457b', '#ff8a2a', '#8a4fd0'))]; [setattr(w, 'location', (0, 900, 0)) for w in wd]
for n in filter(on, range(1, 16)): sky(X(n), *(MANGO if n <= 10 else CORAL if n in (11, 14) else DEEP))
WL = -1.35

# 1 nail in a glass, goat stares through it
if on(1):
    x = X(1); box((6, 3, .3), M('stone', '#a08f7e'), (x, .6, -.15), bev=.05); gl = [(.40, 0), (.44, .02), (.52, 1.25), (.50, 1.25), (.425, .07), (.001, .07)]
    nofit(lathe([(.001, 0)]+gl, edge('#f0fdff', .07, 1.), (x, -.6, 0), name='tumbler')); nofit(lathe([(.001, .08), (.42, .08), (.485, 1.02), (.001, 1.02)], M('glow', '#4fd0dc', emit=.8, alpha=.11, edge=True), (x, -.6, 0))); nofit(ring(.485, .010, M('glow', '#e8ffff', emit=1.2), (x, -.6, 1.02)))
    group([cyl(.030, .50, M('rust', '#6b3a24', rough=.6), (0, 0, .30), bev=.004), cyl(.030, .10, M('rust', '#6b3a24', rough=.6), (0, 0, 0), r2=.030, bev=0), cyl(.001, .12, M('rust', '#6b3a24', rough=.6), (0, 0, -.01), r2=.030, bev=0), cyl(.085, .035, M('rust', '#7d452b', rough=.6), (0, 0, .56), bev=.008)], name='nail').location = (x+.04, -.6, .20); bpy.data.objects['nail'].rotation_euler = (0, math.radians(17), 0)
    bubbles((x+.13, -.6, .86), (.10, .08, .14), 26, .008, .026); goat((x+.02, 1.75, -1.02), 2, nod=12, turn=-3, scale=2.1); S(1, (0, -.4, .78), az=0, el=5, dist=4.0, lens=50, fstop=11, focus=(x, -.6, .5))
# 2 submarine comes up under a fishing boat
if on(2):
    x = X(2); seaslab(x, 7.2, 13, 6, amp=.16); s = bigsub(13); s.location = (x+.2, 2.6, -.75); s.rotation_euler = (math.radians(-9), 0, math.radians(-90)); bt = boat(3.6, '#1f9a6f', (x-3.1, 2.5, 1.50), (0, 12, 78)); person('Koli', 1.65, 'old', top='#ffffff', bottom='#d3222a', hat='topi', beard='mustache', skin='#8f5836', loc=(x-3.2, 2.5, 1.72), yaw=20); feel('Koli', 0, 'wow', .01); act('Koli', 'Idle_Loop', 0); do('Koli', 0, .01, outL=75, outR=75, bendL=40, bendR=40)
    for k in range(5): quad([(x-5.6+k*2.5, 1.0, -.1), (x-5.0+k*2.5, 1.0, -.1), (x-4.2+k*2.3, 1.0, -10), (x-5.8+k*2.3, 1.0, -10)], ramp('r', [(0, '#b8f6ff', 0), (1, '#dffcff', .22)], -9, 0, False))
    bubbles((x, 1.4, -3.2), (4.5, .6, 1.2), 60, .04, .16, 3); S(2, (0, 2, -2.1), az=0, el=5, dist=39, lens=50)
# 3 the plan on a slate, goat eats the corner
if on(3):
    g3 = craft(3, 0, -.45, .98, name=True); G(3, (.22, -.80, 0), 8, 'happy', outR=28, armR=95, bendR=70, turn=10, lookx=.3)
    box((4.6, 1.9, .3), M('soil', '#5f8f2e', vary=(.22, .5)), (X(3), -.95, -.15), bev=.05); sl = group([box((.86, .04, .62), M('black', '#20302c', rough=.8), bev=.01)]+[box(a, M('wood', '#b0713c'), b, bev=.01) for a, b in (((.94, .06, .06), (0, 0, .33)), ((.94, .06, .06), (0, 0, -.33)), ((.06, .06, .72), (-.45, 0, 0)), ((.06, .06, .72), (.45, 0, 0)))]+[tube(p, .009, M('glow', '#fffbe8', emit=1.1)) for p in ([(-.17, -.03, .02), (-.17, -.03, -.22), (.10, -.03, -.22), (.10, -.03, .02), (-.17, -.03, .02)], [(-.17, -.03, .02), (-.14, -.03, .15), (-.03, -.03, .20), (.07, -.03, .15), (.10, -.03, .02)], [(.10, -.03, -.10), (.22, -.03, -.10)], [(.22, -.03, -.20), (.22, -.03, 0)], [(-.3, -.03, -.05), (-.3, -.03, .15), (-.34, -.03, .09)], [(-.3, -.03, .15), (-.26, -.03, .09)])], name='slate'); sl.location = (X(3)-.50, -1.12, .55); sl.rotation_euler = (math.radians(-10), 0, math.radians(8))
    goat((X(3)-1.36, -.95, 0), 52, nod=24, turn=6, mouth=1); S(3, (-.10, -.7, .92), az=-4, el=7, dist=8.0, lens=50)
# 4 the goat helps with the jump
if on(4):
    craft(4, 1.35, .35, .30, (8, 24, 0)); G(4, (.30-.02, .35, 1.38+UP), 6, 'wow', outL=130, outR=130, bendL=15, bendR=15); 
    goat((X(4)-1.35, .28, .46), 90, nod=48, scale=1.05, legs=(-24, -14, 28, 20)); [nofit(at(tube([(0, 0, 0), (-.30-.1*(i % 2), 0, -.10)], .016, M('glow', '#fff6d8', emit=1.4)), (X(4)-.22+.05*i, .2, 1.30+.2*i))) for i in range(4)]; S(4, (0, .3, .85), az=8, el=4, dist=9.4, lens=50)
# 5 floats: the air inside, seen through the open half
if on(5):
    box((.50, .34, .05), 'wood', (X(5), .46, WL-.07)); [box((.05, .30, .20), 'wood', (X(5)+a, .46, WL-.19)) for a in (-.2, .2)]; c5 = craft(5, WL-.36, .30, 0, (0, 4, 0), half=True); nofit(quad([(X(5)-.33, .24, WL-.30), (X(5)+.33, .24, WL-.34), (X(5)+.33, .24, WL+.46), (X(5)-.33, .24, WL+.50)], M('glow', '#ffd84a', emit=1.1, alpha=.32), 'air')); G(5, (0, .42, WL-.30+UP), 0, 'think', outL=52, outR=52, bendL=8, bendR=8, bow=8, nod=14)
    goat((X(5)+1.02, 1.62, .44), -28, nod=38, turn=-12, scale=1.); [arrow((X(5)+a, .12, WL-1.25), (X(5)+a, .12, WL-.55), .035, M('glow', '#ffe14a', emit=1.3)) for a in (-.22, .22)]; S(5, (0, .3, -.92), az=0, el=7, dist=7.7, lens=50)
# 6 grinding stones: down like an arrow
if on(6):
    z = -4.5; craft(6, z, .72, 0, (0, -7, 0), [querns(), jar_dome()]); G(6, (0, .72, z+.02+UP), 0, 'wow', outL=30, outR=30, bendL=100, bendR=100); bubbles((X(6), .7, z+2.3), (.42, .2, .95), 90, .015, .075, 6); goat((X(6)+.55, 1.70, .44), -12, nod=55); [nofit(tube([(X(6)+a, .3, z+1.5), (X(6)+a, .3, z+1.5+l)], .014, M('glow', '#d8fff4', emit=1., alpha=.7))) for a, l in ((-.95, .9), (-.72, 1.4), (.78, 1.3), (1.02, .8))]; S(6, (0, .6, -2.75), az=0, el=3, dist=12.6, lens=50)
# 7 from the bottom, looking up at a coin of light
if on(7):
    x = X(7); o = stones(-7, .4, RW, RW+.25, full=True, n=11); o.location.x = x; dk = M('glow', '#0a6a70', emit=.35, alpha=.35); nofit(at(cyl(RW, .01, ramp('w7', [(0, '#7ff0de', .30), (1, '#7ff0de', .30)], -9, 9, False), bev=0), (x, 0, WL))); craft(7, -6.9, .30, 0, (0, 0, 0), [querns()]); G(7, (0, .30, -6.88+UP), 0, 'sad', nod=6, armL=0, outL=105, outR=105, bendL=125, bendR=125, looky=.9)
    goat((x+.1, 1.62, .42), 0, nod=62, scale=1.7); nofit(quad([(x-6, -6, 9), (x+6, -6, 9), (x+6, 8, 9), (x-6, 8, 9)], M('glow', '#ffc44a', emit=2.2))); lamp((x-.3, -.75, -5.3), 34, '#a8fff0', .3); lamp((x, 0, -2.6), 90, '#8ff5e2', .5); bubbles((x+.5, .2, -4.3), (.5, .5, 1.6), 40, .02, .07, 7)
    S(7, (0, .25, -5.35), az=0, el=-44, dist=1.45, lens=17, fstop=11)
# 8 water in: down; 9 cycle pump: water out
if on(8):
    z = -3.4; craft(8, z, .72, 0, (0, 0, 0), [jars(.95), jar_dome()]); G(8, (0, .72, z+.02+UP), 0, 'happy', outL=62, outR=24, bendL=30, bendR=90, lookx=.6, turn=14); [arrow((X(8)+a, .3, z+.55), (X(8)+a, .3, z-.25), .045, M('glow', '#36b4ff', emit=1.4)) for a in (-1.1, 1.1)]; [bubbles((X(8)+a, .7, z+.98), (.04, .04, .22), 14, .012, .03, 8) for a in (-.6, .6)]
    S(8, (0, .6, z+.62), az=0, el=5, dist=6.4, lens=50)
if on(9):
    z = -2.95; pm = group(pump(), name='pump'); craft(9, z, .72, 0, (0, 0, 0), [jars(.22), jar_dome(), hose(1, (.10, -.30, DH+.02)), hose(-1, (-.10, -.30, DH+.02))]); pm.location = (X(9), .72-.24, z+DH-.12); pm.scale = (.8,)*3; G(9, (0, .80, z+.02+UP), 0, 'laugh', armL=62, armR=62, bendL=62, bendR=62, bow=6)
    [bubbles((X(9)+a, .7, z-.22), (.10, .08, .26), 60, .015, .055, 9+i) for i, a in enumerate((-.6, .6))]; [arrow((X(9)+a, .3, z+.15), (X(9)+a, .3, z+.95), .045, M('glow', '#8dff5a', emit=1.4)) for a in (-1.1, 1.1)]; S(9, (0, .6, z+.62), az=0, el=5, dist=6.4, lens=50)
# 10 out of the well like a cork
if on(10):
    craft(10, 1.15, .55, .05, (0, -8, 0), [jars(0)]); G(10, (.05, .55, 1.18+UP), 0, 'laugh', outL=140, outR=140, bendL=10, bendR=10); wt = M('glow', '#7be4ee', emit=.95, alpha=.42, edge=True); q = random.Random(5)
    col_ = fuse([tube([(0, 0, WL), (.03, 0, -.2), (0, 0, .7), (.02, 0, 1.12)], [.62, .50, .42, .52], wt)]+[ball((.16, .13, .22), wt, (.50*math.cos(a), .4*math.sin(a), 1.12+q.uniform(-.1, .16))) for a in [k*math.tau/9 for k in range(9)]], wt, soft=5, voxel=.035); col_.location = (X(10)+.04, .55, 0); nofit(col_); bubbles((X(10), .3, 1.2), (1.3, .3, 1.0), 90, .02, .075, 10)
    goat((X(10)-1.75, .30, .42), 60, nod=-28, turn=20, mouth=1, legs=(-10, 12, 0, 0)); person('Aaji', 1.5, 'old', skin='#9a5f3a', bottom='#0f8f6d', top='#d11f5a', wear='saree', trim='#ffc21a', hair='bun', hair_color='#d8d4cc', loc=(X(10)+1.62, 2.05, 0), yaw=-22); feel('Aaji', 0, 'wow', .01); act('Aaji', 'Idle_Loop', 0); do('Aaji', 0, .01, outL=60, outR=60, bendL=110, bendR=110, nod=-12); S(10, (.1, .5, 1.35), az=0, el=2, dist=9.8, lens=50)
# 11 table fan and cricket bats: forward, in the sea now
if on(11):
    x = X(11); seaslab(x, 3.1, 7.6, 4.2, front=.24, amp=.07); z = -2.95; fn = fan(); fn.location = (.78, 0, .42); fn.rotation_euler = (0, math.radians(90), math.radians(-38)); fn.scale = (1.35,)*3; bs = []
    for a, y_ in ((68, -.40), (112, -.40)): b = bat(); b.location = ((.22 if a > 90 else -.30), y_-.05, .40); b.rotation_euler = (math.radians(35), math.radians(0), math.radians(90-a)); b.scale = (1.35,)*3; bs.append(b)
    c11 = craft(11, z, 1.4, -.25, (0, -4, 0), [fn, cyl(.03, .5, 'steel', (.52, 0, .42), (0, 90, 0)), bs, jar_dome()]); G(11, (-.25, 1.4, z+.03+UP), -52, 'laugh', armL=80, armR=70, bendL=20, bendR=30)
    [bubbles((x+.95+.22*i, 1.2, z+.42), (.14, .1, .07+.035*i), 26, .012, .04+.006*i, 11+i) for i in range(5)]; tb = group([ring(.44, .15, M('rubber', '#2f3036'))], name='tyre'); tb.location = (x-.75, 1.0, .10); goat((x-.75, 1.0, -.22), -62, nod=8, turn=-20, legs=(0, 0, 0, 0)); rope((x-.70, 1.0, .02), (x-.22, 1.4, z+1.7), .0, .016)
    copy(FI, (x-1.25, .7, z+.75), (0, 0, -70), 1.3); copy(FI, (x-1.05, .9, z-1.25), (0, 0, -80), 1.0); copy(FI, (x+1.15, 1.0, z-1.0), (0, 0, 95), 1.1); [copy(w, (x+a, .9, -7.35)) for w, a in zip(wd, (-2.1, 1.7, .4))]; S(11, (0, 1.0, -1.75), az=0, el=4, dist=10.6, lens=50)
# 12 the weight of deep water: elephants
if on(12):
    x = X(12); seaslab(x, 3.3, 9.5, 4.2, z=5.2, **D_); z = -2.6; craft(12, z, 1.3, 0, (0, 3, 0), [], crush=1.25); G(12, (0, 1.3, z-.12+UP), 0, 'fear', outL=125, outR=125, bendL=110, bendR=110, nod=6); copy(E, (x+.05, 1.55, z+1.18), (0, 0, 38), .95); e2 = copy(E, (x+.0, 1.6, z+2.95), (0, 4, -40), .82); e3 = copy(E, (x+.1, 1.55, z+4.45), (0, -4, 30), .66)
    nofit(at(group(jar_dome(), name='d12'), (x, 1.3, z-.03))); bubbles((x, 1., z+.9), (1.3, .3, .9), 26, .02, .07, 12); area((x-1.5, -4.5, .5), (x, 1.3, -1.6), 380, 2.5, '#cfe6ff'); S(12, (0, 1.2, .05), az=0, el=3, dist=11.2, lens=50)
# 13 the same elephants on a thick steel ball: nothing happens
if on(13):
    x = X(13); seaslab(x, 3.3, 9.5, 4.2, z=5.2, **D_); z = -1.95; st = M('brushed', '#cfd4da'); shell = lathe([(.001, -1.0)]+[(math.cos(a), math.sin(a)) for a in [math.radians(-88+176*i/40) for i in range(41)]]+[(.001, 1.0), (.001, .80)]+[(.80*math.cos(a), .80*math.sin(a)) for a in [math.radians(88-176*i/40) for i in range(41)]]+[(.001, -.80)], st, name='shell', seg=96)
    cut(shell, cyl(.80, 2, loc=(0, -1.35, 0), rot=(90, 0, 0), bev=0)); gd = M('gloss', '#ffc21a'); sb = group([shell, ring(.80, .05, gd, (0, -.60, 0), (90, 0, 0))]+[ball(.035, 'brass', (.80*math.cos(a), -.655, .80*math.sin(a))) for a in [k*math.tau/18 for k in range(18)]], name='ball'); sb.location = (x, 1.5, z); G(13, (0, 1.45, z-.62), 0, 'laugh', clip='Idle_Loop', armL=0, outL=30, outR=62, bendL=40, bendR=100)
    e1 = copy(E, (x+.05, 1.6, z+.94), (0, 0, 38), .95); copy(E, (x, 1.6, z+2.70), (0, 5, -40), .82); copy(E, (x+.1, 1.55, z+4.20), (0, -5, 30), .66); area((x-1.5, -4.5, .5), (x, 1.3, -1.6), 420, 2.5, '#e4f0ff'); lamp((x, .9, z+.45), 12, '#ffe0b0', .1); S(13, (0, 1.2, .05), az=0, el=3, dist=11.2, lens=50)
# 14 the real one, painted like a truck
if on(14):
    x = X(14); seaslab(x, 3.6, 8.4, 5.6, front=.12, z=3.0, amp=.08); z = -.6; ts = trucksub(); ts.location = (x-.12, 2.3, z); ts.rotation_euler.z = math.radians(-9); G(14, (-.79, 1.42, z-.62), 6, 'laugh', outR=60, bendR=100, outL=20, bendL=40); goat((x+.85, 1.35, z-.42), 8, nod=2, scale=.72)
    bubbles((x+2.75, 1.6, z), (.45, .3, .3), 70, .03, .10, 14); [copy(FI, (x+a, .8, z+b), (0, 0, r), s) for a, b, r, s in ((-2.7, 1.9, -75, 1.5), (-2.2, 2.2, -80, 1.1), (2.5, -2.2, 85, 1.4), (1.8, 2.4, -70, 1.2))]; [setattr(copy(w), 'location', (x+a, 1.0, -5.1)) for w, a in zip(wd+wd, (-2.8, 2.7, -1.6, 1.4, .3))]; S(14, (0, 1.6, -.4), az=0, el=4, dist=14.8, lens=50)
# 15 hot: shall I open the window?
if on(15):
    x = X(15); quad([(x-9, 6, -9), (x+9, 6, -9), (x+9, 6, 9), (x-9, 6, 9)], M('black')); og, ye, cr = M('plastic', '#f0621a', rough=.6, coat=0), M('gloss', '#ffd023', rough=.3), M('cream', '#2f9f9a', emit=.10); w = box((7, .25, 9), og, (x, .35, 0), bev=.05); cut(w, cyl(1.0, 3, loc=(x, .3, .1), rot=(90, 0, 0), bev=0)); nofit(ring(1.02, .10, ye, (x, .2, .1), (90, 0, 0))); [ball(.045, 'brass', (x+1.02*math.cos(a), .09, .1+1.02*math.sin(a))) for a in [k*math.tau/16 for k in range(16)]]; box((4.5, .1, 4.5), cr, (x, 2.0, 0)); box((.5, .5, .5), cr, (x, 60, 0))
    hd = group([box((.10, .08, .34), M('gloss', '#d11f3a'), (0, 0, -.10), bev=.03), cyl(.07, .12, 'steel', rot=(90, 0, 0))], name='handle'); hd.location = (x+.72, .55, .12); cyl(.028, .34, 'steel', (x+.90, .55, .12), (0, 90, 0)); hd.rotation_euler.y = math.radians(25); G(15, (.12, .95, -.90), 4, 'think', outL=74, armL=30, bendL=22, turn=6, lookx=.2); [ball((.016, .012, .026), M('glow', '#aef0ff', emit=1.2), (x+.12+a, .98-.33, b)) for a, b in ((-.17, .16), (.18, .20), (-.24, -.02), (.10, .27), (.25, .05))]
    goat((x-.46, 1.2, -.86), 22, nod=0, turn=0, mouth=.6, scale=1.02); nofit(at(lathe([(1.0, 0), (.92, .10), (.6, .22), (.001, .28)], edge('#eafcff', .05, .7)), (x, .18, .1), (90, 0, 0)))
    [copy(FI, (x+a, -.75, b), (0, 0, r), s) for a, b, r, s in ((-.70, -1.22, 55, 1.3), (.74, -1.30, -50, 1.4), (-.72, 1.38, 60, 1.05), (.70, 1.46, -55, 1.1))]; nb = group([box((.62, .035, .30), M('cream', '#fff0cc'), bev=.012), cyl(.014, .42, 'wood', (0, .01, -.30)), text('नको!', .17, M('gloss', '#c4142a'), (0, -.026, 0), depth=.06, bev=0)], name='board'); [setattr(k, 'visible_shadow', False) for k in nb.children]; nb.location = (x+.02, -.95, -1.12); nb.rotation_euler.y = math.radians(-5); [tube([(x-1.2, 1.85, b), (x+1.2, 1.85, b)], .06, M('copper')) for b in (.62, .82)]; [at(group([cyl(.17, .06, 'brass', rot=(90, 0, 0)), cyl(.14, .07, M('cream', '#fff6df'), (0, -.01, 0), (90, 0, 0)), box((.018, .02, .11), M('gloss', '#c4142a'), (.02, -.06, .03), (0, 30, 0), bev=0)], name='gauge'), (x+a, 1.80, b)) for a, b in ((-.62, .30), (.62, .42))]; lamp((x+.3, .75, .95), 30, '#ffd9a0', .15); lamp((x-.4, .5, -.4), 9, '#ffe9c8', .2); bubbles((x, -.5, 1.7), (1.3, .2, .6), 24, .02, .06, 15); S(15, (0, .2, 0), az=0, el=0, dist=5.9, lens=50)
finish()
