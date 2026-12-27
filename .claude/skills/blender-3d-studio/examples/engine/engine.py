"""Machine cut open: one cylinder of a petrol engine, four strokes. 9:16, 8 s, words in three languages."""
from studio import *
project(8, '9:16'); mood('studio_dark'); studio(M('concrete', '#4a5260', rough=.5), 12)
R_, L_, TURN = .32, 1.05, 2.0; base = .64; cz = lambda a: R_*math.cos(a)+math.sqrt(L_*L_-(R_*math.sin(a))**2); ang = lambda t: math.tau*t/TURN                  # crank angle; two turns = four strokes
block = [cut(cyl(.62, 1.35, M('paint', '#8f1f1f'), (0, 0, base+1.38), bev=.02), cyl(.43, 3, loc=(0, 0, base+1.38), bev=0)), cut(lathe([(.95, -.62), (1.0, -.5), (1.0, .55), (.7, .72), (.62, .74)], M('paint', '#5a616b'), (0, 0, base)), lathe([(.80, -.55), (.88, -.42), (.88, .5), (.43, .7), (.43, 1)], loc=(0, 0, base), name='in')), cut(box((1.3, 1.3, .55), M('paint', '#5a616b'), (0, 0, base+2.33)), ball((.43, .43, .22), loc=(0, 0, base+2.06)))]+[cyl(.74, .045, M('paint', '#8f1f1f'), (0, 0, base+z), bev=.01) for z in (.95, 1.1, 1.25, 1.4, 1.55, 1.7, 1.85)]
for f in block[3:]: cut(f, block[0].copy() if False else cyl(.6, .2, loc=f.location, bev=0))
cutaway(block, side=(1, -1), size=6)
steel = M('steel'); piston = group([lathe([(.30, -.22), (.415, -.2), (.415, .20), (.39, .22), (.001, .22)], M('brushed'))]+[ring(.415, .012, 'dark_steel', (0, 0, z)) for z in (.05, .11, .17)]+[cyl(.07, .7, 'dark_steel', rot=(0, 90, 0))], name='piston'); drive(piston, lambda t: dict(loc=(0, 0, base+cz(ang(t)))))
crank = group([cyl(.13, 1.0, steel, (x, 0, 0), (0, 90, 0)) for x in (-.72, .72)]+[box((.11, .26, .74), steel, (x, 0, -.02), bev=.04) for x in (-.18, .18)]+[cyl(.10, .4, steel, (0, 0, R_), (0, 90, 0))]+[box((.13, .62, .30), steel, (x, 0, -.38), bev=.05) for x in (-.18, .18)], name='crank'); crank.location.z = base; drive(crank, lambda t: dict(rot=(math.degrees(ang(t)), 0, 0)))
rod = group([box((.10, .13, L_-.2), M('brass'), (0, 0, L_/2), bev=.03), ring(.13, .045, M('brass'), rot=(0, 90, 0)), ring(.10, .035, M('brass'), (0, 0, L_), (0, 90, 0))], name='rod')
drive(rod, lambda t: dict(loc=(0, -R_*math.sin(ang(t)), base+R_*math.cos(ang(t))), rot=(-math.degrees(math.asin(R_*math.sin(ang(t))/L_)), 0, 0)))
val = []
for s, open_at in ((-1, 0), (1, 1.5)):                                      # intake opens in stroke 1, exhaust in stroke 4 (stroke = half a turn)
    v = group([lathe([(.16, 0), (.15, .03), (.03, .12), (.028, .95), (.05, .96), (.05, 1.02)], steel), lathe([(.11, .72), (.11, .9)], M('gold'))], name='valve'); v.rotation_euler.y = 0; x = s*.20
    def lift(t, x=x, first=0 if open_at == 0 else 3): k = (ang(t)/math.pi-first) % 4; return dict(loc=(x, .02, base+2.06-(.16*math.sin(math.pi*k) if k < 1 else 0)))
    drive(v, lift); val.append(v)
box((.05, .05, .3), M('white'), (0, .02, base+2.35)); fire = 2.0; [explosion((0, 0, base+1.72), t, .16, smoke=False) for t in (fire, fire+4)]; sound('engine', 0, .8, 8)
allp = block+[piston, crank, rod]; rig3(allp, az=28, key=-40, ratio=2.2, power=1.5); area((1.2, -3.2, 2.6), (0, 0, 1.6), 90, .8)
shot(0, 4, allp, az=38, el=10, move='orbit_left', amount=.6, lens=60, fill=.86); shot(4, 6.0, val, az=40, el=2, move='push', amount=.4, lens=70, fill=.62); shot(6.0, 8, allp, az=20, el=16, move='pull', lens=50, fill=.95, amount=.5)
highlight(piston, .5, 1.8); label(T('पिस्टन', 'पिस्टन', 'Piston'), piston, .5, 1.8, dx=-.2, dy=-.02); highlight(crank, 2.2, 3.8); label(T('क्रँकशाफ्ट', 'क्रैंकशाफ्ट', 'Crankshaft'), crank, 2.2, 3.8, dx=.14, dy=-.12); label(T('व्हॉल्व्ह', 'वॉल्व', 'Valve'), val[0], 4.3, 5.9, dx=-.14, dy=.12)
title(T('इंजिन आतून कसं चालतं?', 'इंजन अंदर से कैसे चलता है?', 'How an engine works inside'), .1, 3.8, y=.875, size=.034)
finish()
