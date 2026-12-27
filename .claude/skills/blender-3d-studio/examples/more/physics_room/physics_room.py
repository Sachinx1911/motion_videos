"""Room, real falling things, table cloth. 4:5, 4 s."""
from studio import *
project(4, '4:5'); mood('warm_room'); room(6, 5, 3); solid(box((1.8, 1.0, .06), 'wood', (0, 0, .78))); [box((.07, .07, .75), 'wood', (x*.8, y*.42, .375)) for x in (-1, 1) for y in (-1, 1)]; solid(box((6, 5, .1), M('wood'), (0, 0, -.05), bev=0))
for i, c in enumerate(('#e0672f', '#1f8f86', '#f0c24b', '#c0392b', '#3b6fbd', '#7a4fa0', '#4c9a4a', '#e8e6df')): fall(ball(.11, M('gloss', c), (-.5+.15*i, .05*(i % 3), 1.7+.28*i)), t=.2+.1*i, bounce=.6) if i % 2 else fall(box((.2, .2, .2), M('plastic', c), (-.5+.15*i, .05*(i % 3), 1.7+.28*i), (20*i, 30*i, 0)), t=.2+.1*i)
s = place_y = grid(1.1, 40, lambda x, y: 0, M('cloth', '#b03a48'), 'cloth', (1.9, 0)); s['nofit'] = 0; s.location.z = 1.5; touch(ball(.35, 'clay', (1.9, 0, .6))); cloth(s); [sound('thud', .8+.35*i, .5) for i in range(4)]

shot(0, 4, (.75, 0, .85), az=8, el=12, dist=5.6, lens=38, move='push', amount=.4); finish()
