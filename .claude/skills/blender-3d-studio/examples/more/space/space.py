"""Planet, moon, satellite. 1:1, 4 s."""
from studio import *
project(4, '1:1'); mood('space', az=-60); p = planet(6.); spin(p, 6); m = rock(1.1, 'stone', 3); m.location = (-9, 14, 4); g = M('gold')
s = group([box((.5, .5, .8), g), cyl(.10, .3, 'steel', (0, 0, .55)), lathe([(.001, 0), (.25, .06), (.38, .18)], M('white'), (0, 0, .7))]+[box((1.5, .02, .5), M('screen', '#16336b'), (x, 0, 0)) for x in (-1.1, 1.1)]+[box((1.5, .025, .015), 'steel', (x, 0, z)) for x in (-1.1, 1.1) for z in (-.24, 0, .24)], name='sat'); s.rotation_euler.x = .4
travel(s, [(-4, -9, 2), (0, -9.4, 1.4), (4, -9, .6)], 0, 4, turn=False); label(T('उपग्रह', 'उपग्रह', 'Satellite'), s, .5, 3.8, dx=.14, dy=.14); shot(0, 4, s, az=-10, el=8, follow=True, lens=35, fill=.42, move='orbit', amount=.6, fstop=11); finish()
