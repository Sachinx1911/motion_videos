"""Film look: a fishing village at first light. 21:9, 9 s, no words."""
from studio import *
project(9, '21:9'); mood('golden', az=158, height=11); grade(bloom=.35, warm=.25)
line = beach(shore=9, slope=.045); mountains(70, 500, 1000, az=(-62, -14), mat=M('rockface', '#4f5a6b')); clouds(10, 1500, 150, 80, 700)
for c, l, r in (('#a8502f', (-10.5, 5.5, 0), 62), ('#9a4a35', (-14, .5, 0), 70), ('#b05b34', (12.5, 3.5, 0), -50)): house(5, 4, 2.6, roof=c, loc=l, rot=r, light=True)
for h, l in ((7.5, (-6.6, 6.2, -.1)), (9, (-8.2, 3.2, 0)), (8, (9.2, 6.4, -.1)), (9.5, (10.8, 5.4, 0))): tree('palm', h, loc=l)
from studio.core import P
for c, x, y, r in (('#1f6f8b', 1.9, 4.6, (0, 6, 60)), ('#b8432f', 5.8, 5.8, (0, -5, 40))): boat(4.6, c, (x, y, P.height(x, y)-.04), r)
b = boat(5, '#d9a441', (-6, 34, -.6)); drive(b, lambda t: dict(loc=(-6+t*.5, 34, -.62+.05*math.sin(t*1.7)), rot=(2*math.sin(t*1.3), 3*math.sin(t*1.7), 84)))
person('Bhau', 1.72, 'adult', top='#e8e2d2', bottom='#3f5a7a', hat='topi', beard='mustache', wear='kurta'); walk('Bhau', 0, (-4.6, 1.2, 0), (3.4, 2.4, 0), then='Idle_Loop')
person('Chhoti', 1.1, 'child', top='#e0672f', bottom='#f0c24b', wear='dress', hair='braid'); walk('Chhoti', .2, (-6.4, .9, 0), (2.6, 1.6, 0), 'Jog_Fwd_Loop', speed=.62); feel('Chhoti', 0, 'happy')
from studio.people import WHO
shot(0, 4.5, (0, 4, 2.1), az=-8, el=4, dist=17, move='slide', lens=30, amount=.5, fstop=8); shot(4.5, 9, [q for n in ('Bhau', 'Chhoti') for q in WHO[n].arm.children], az=-24, el=3, follow=True, move='push', amount=.6, lens=60, fill=.62, fstop=2.5)
finish()
