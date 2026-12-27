"""One line: what this video says, for whom. Format and length are fixed here for the whole video."""
from studio import *
project(6, '9:16')                                    # seconds, '9:16' '16:9' '1:1' '4:5' '21:9'
# ---- 1 light, place
mood('golden', az=-50); land('grass', 200, hills=3); scatter([tree('round', 6), tree('round', 4.5), bush(1.2)], 70, (120, 120), keep_out=10); clouds(12)
# ---- 2 heroes (real sizes in metres, front towards -Y)
person('Mira', 1.15, 'child', top='#f2b21b', bottom='#1d8f86', hair='braid', wear='dress')
# ---- 3 movement (seconds)
arrive = walk('Mira', 0, (-1.2, .8, 0), (0, 0, 0), yaw_end=0); feel('Mira', arrive+.3, 'wow'); do('Mira', arrive+.3, .3, outL=95, outR=95)
# ---- 4 words on the picture: always T(marathi, hindi, english)
title(T('सुरुवात', 'शुरुआत', 'The beginning'), .4, 2.6)
# ---- 5 camera: one line for each shot, no gaps
from studio.people import WHO
shot(0, 3, WHO['Mira'].arm, az=20, el=6, move='push', lens=40, fill=.55, follow=True)
shot(3, 6, WHO['Mira'].arm, az=-15, el=3, move='orbit', lens=70, fill=.8)
finish()
