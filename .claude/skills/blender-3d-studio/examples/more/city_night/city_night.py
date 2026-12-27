"""Night, rain, city, road, car lights. 9:16, 4 s."""
from studio import *
project(4, '9:16'); mood('night'); grade(bloom=.4); land('asphalt', 500, hills=0); city(8, 8, 26, (14, 55), lit=.4, far=5); road(300, 9); weather('rain', 14, 9)
[box((3.2, 300, .16), 'concrete', (s*6.2, 0, .08), bev=0).__setitem__('nofit', 1) for s in (-1, 1)]; [street_light((s*5.2, y, .1), 0 if s > 0 else 180) for y in range(-22, 60, 16) for s in (-1, 1)]
def car(c):
    p = [loft([(-2.1, .70, .22, .62, 4), (-1.9, .82, .30, .62, 4), (0, .86, .34, .64, 4), (1.8, .84, .32, .66, 4), (2.1, .74, .24, .68, 4)], M('gloss', c)), loft([(-1.0, .60, .05, .98, 4), (-.4, .66, .26, 1.14, 4), (.8, .66, .28, 1.16, 4), (1.6, .60, .06, 1.0, 4)], M('screen'))]+[cyl(.33, .22, 'rubber', (s*.80, y, .33), (0, 90, 0)) for s in (-1, 1) for y in (-1.3, 1.3)]+[ball(.11, M('glow', '#fff1c9', emit=14), (s*.55, -2.10, .66)) for s in (-1, 1)]+[box((.3, .05, .1), M('glow', '#ff2a1a', emit=6), (s*.55, 2.12, .72)) for s in (-1, 1)]
    g = group(p, name='car'); b = beam((0, 0, 0), (0, -5, -.35), 7, 14, '#ffe9b8', .05); b.parent = g; b.location = (0, -2.1, .66); return g
travel(car('#c0392b'), [(-2.1, 22, .02), (-2.1, 8, .02), (-2.1, -5, .02)], 0, 4); travel(car('#d9dde2'), [(2.1, -8, .02), (2.1, 14, .02), (2.1, 34, .02)], 0, 4); sound('engine', 0, .4, 4)
person('Neha', 1.62, 'adult', top='#d98a1f', bottom='#22314a', hair='long'); walk('Neha', 0, (5.6, -5, .16), (5.6, 4, .16)); title(T('रात्रीचं शहर', 'रात का शहर', 'City at night'), .3, 4, y=.86, size=.05)
shot(0, 4, (.8, 0, 2.6), az=6, el=5, dist=14, lens=30, move='push', amount=.4); finish()
