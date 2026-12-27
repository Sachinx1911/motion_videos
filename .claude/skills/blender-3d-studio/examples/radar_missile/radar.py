"""Explainer: how a radar sees a missile. 9:16, 12 s. General school knowledge only."""
from studio import *
project(12, '9:16'); mood('golden', az=-70); bed('tech'); land('field', 700, hills=7, wave=70, flat_r=30); mountains(70, 230, 520, snow=.62)
scatter([tree('round', 6), tree('round', 8), bush(1.6)], 90, (260, 260), keep_out=26, spacing=3)
# ---- radar: truck base, mast, dish
g = M('paint', '#6b7556'); d = M('dark_steel'); base = [box((4.2, 5.4, .5), g, (0, 0, .95)), box((3.6, 3.0, 1.5), g, (0, .9, 1.9)), box((1.5, .9, 1.0), d, (0, -1.6, 1.65)), cyl(.75, .5, d, (0, .6, 2.85))]
base += [cyl(.48, .34, 'rubber', (s*1.95, y, .48), (0, 90, 0)) for s in (-1, 1) for y in (-1.8, -.6, .6, 1.8)]+[cyl(.2, .37, 'steel', (s*1.95, y, .48), (0, 90, 0)) for s in (-1, 1) for y in (-1.8, -.6, .6, 1.8)]+[tube([(s*2, y, .9), (s*3.1, y*1.25, .5), (s*3.3, y*1.3, .05)], .09, d) for s in (-1, 1) for y in (-2.3, 2.3)]
dish = lathe([(.001, 0), (.7, .05), (1.4, .24), (2.0, .55), (2.4, .85), (2.46, .84), (2.05, .48), (1.4, .16), (.7, -.04), (.001, -.09)], M('paint', '#c9cdbf'), rot=(90, 0, 0), loc=(0, -.35, 1.9)); horn = [cyl(.13, .5, d, (0, -1.75, 1.9), (90, 0, 0), r2=.24)]+[tube([(2.0*math.cos(a), -.85, 1.9+2.0*math.sin(a)), (0, -1.7, 1.9)], .035, d) for a in (.5, 2.64, 4.71)]
ribs = [tube([(.4*math.cos(a), -.22, 1.9+.4*math.sin(a)), (1.3*math.cos(a), -.42, 1.9+1.3*math.sin(a)), (2.2*math.cos(a), -.98, 1.9+2.2*math.sin(a))], .04, d) for a in [i*math.tau/8 for i in range(8)]]
head = group([dish, cyl(.3, 1.7, d, (0, .1, 1.0)), box((1.0, .7, .9), g, (0, .35, 1.9))]+horn+ribs, (0, 0, 0), 'head'); head.location = (0, .6, 3.4)
radar = group(base+[head], name='radar'); waves_on = (4.0, 9.0)
key(head, 0, rot=(0, 0, 150)); key(head, 2.6, rot=(0, 0, 0), ease='soft'); key(head, 12, rot=(0, 0, 22), ease='hold')
# ---- missile
w, r = M('gloss', '#e8e6df'), M('gloss', '#c0392b'); body = [lathe([(.001, 3.0), (.10, 2.80), (.20, 2.45), (.27, 2.05), (.30, 1.7), (.30, 1.55)][::-1], r), lathe([(.30, -2.2), (.30, 1.55)], w), lathe([(.301, .55), (.301, .75)], r), lathe([(.16, -2.55), (.24, -2.38), (.29, -2.2)], d)]
fin = plate([(0, -.75), (.62, -.95), (.62, -.45), (0, .35)], .035, r); fin.rotation_euler = (math.radians(90), 0, 0); fin.location = (.28, 0, -1.55); body += around(fin, 4); sf = plate([(0, -.2), (.34, -.28), (.34, -.08), (0, .22)], .03, r); sf.rotation_euler = (math.radians(90), 0, 0); sf.location = (.28, 0, 1.0); body += around(sf, 4)
nose = group(body, name='missile_up'); nose.rotation_euler.x = math.radians(90); missile = empty(name='missile'); nose.parent = missile          # the nose now points to -Y
flame(nose, (0, 0, -2.5), r=.22, length=2.2); travel(missile, [(-60, -95, 26), (-28, -74, 38), (4, -62, 41), (40, -58, 36), (80, -62, 27)], 2.6, 12.6, bank=.4); trail(missile, 2.7, 12, every=.045, size=.75, life=2.6, offset=(0, 3.0, 0))
# ---- waves out, echo back
waves((0, 0, 4.9), 2.8, 6.2, reach=62, speed=40, every=.4, aim=(-20, -72, 39), arc=26, color='#25e0a5', width=.012); waves((-6, -66, 40), 6.4, 8.8, reach=60, speed=40, every=.4, aim=(0, 0, 4.9), arc=22, color='#ffb02e', width=.012)
# ---- camera and words
shot(0, 2.8, radar, az=35, el=6, move='orbit_left', lens=40, fill=.8); shot(2.8, 6.4, missile, az=62, el=-4, move='orbit', follow=True, lens=50, fill=.62)
shot(6.4, 9.0, radar, az=165, el=3, dist=24, move='push', lens=28, up=1.0); shot(9.0, 12, radar, az=-28, el=12, move='push', fill=.85)
label(T('रडार', 'रडार', 'Radar'), dish, .5, 2.7, dx=.16, dy=.16); label(T('क्षेपणास्त्र', 'मिसाइल', 'Missile'), missile, 3.1, 6.3, dx=.10, dy=-.17); label(T('परत येणारी लहर', 'लौटती हुई लहर', 'Returning wave'), (-4, -44, 28), 6.7, 8.9, dx=.27, dy=-.055, color='#ffd27a'); label(T('अंतर', 'दूरी', 'Distance'), None, 9.2, 12, x=.32, y=.83, line=False, size=.026); counter(140, 76, 9.3, 11.4, ' km', x=.32, y=.77, size=.05, steps=12)
finish()
