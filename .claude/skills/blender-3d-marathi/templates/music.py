# Sound for scene.py. Run: make.py music music.py
import sound as S
S.start(3.0); put, pluck = S.put, S.pluck
put(S.wind(3.0), 0, .25); put(S.pad([50, 57, 62, 66], 3.0), 0, .30)
for i, n in enumerate((3, 4, 5, 4, 3, 2, 3, 5, 6, 5, 7, 8)): put(pluck(S.BHOOP[n]), .2+.2*i, .23, .3*(-1)**i)
for i in range(4): put(S.drum(), .2+.6*i, .4)
put(S.whoosh(.6), .5, .6); put(S.lamp_on(81), 2.1, .7)          # her spin, her hop
S.save('music.wav')
