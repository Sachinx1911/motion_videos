"""Cartoon: people test. 16:9, 8 s."""
from studio import *
project(8, '16:9'); mood('noon', az=-50)
land('grass', 160, hills=2.5, wave=35, flat_r=9)
person('Asha', 1.12, 'child', top='#f2b21b', bottom='#1d8f86', hair='braid', wear='dress', trim='#c0282d', loc=(-1.5, 0, 0), yaw=20)
person('Ravi', 1.74, 'adult', top='#2f6fbd', bottom='#3b4660', beard='mustache', loc=(-.5, .3, 0), yaw=5)
person('Aaji', 1.55, 'old', skin='#b87a50', top='#7a1f3d', bottom='#7a1f3d', wear='saree', trim='#e0a63a', hair='bun', loc=(.5, .3, 0), yaw=-5)
person('Bot', 1.3, 'teen', top='#e8eef2', bottom='#d35400', wear='robot', loc=(1.5, 0, 0), yaw=-20)
feel('Asha', 0, 'happy'); do('Asha', .6, .4, turn=25, nod=-12, lookx=.4); feel('Asha', 2, 'wow'); feel('Asha', 4, 'laugh'); do('Asha', 4, .3, outL=95, outR=95)
talk('Ravi', .5, 3.5); feel('Ravi', 0, 'calm'); act('Ravi', 'Idle_Talking_Loop', .3); feel('Ravi', 4.2, 'happy'); feel('Aaji', 0, 'think'); feel('Aaji', 3, 'happy'); do('Aaji', 1, .5, turn=20)
act('Bot', 'Dance_Loop', 3.8)
W = [q.arm for q in __import__('studio.people', fromlist=['WHO']).WHO.values()]; hero = [x for a in W for x in a.children]
shot(0, 3.8, hero, az=0, el=6, move='push', amount=.4, fill=.95); shot(3.8, 6, list(W[0].children)+list(W[1].children), az=-22, el=4, fill=.92, lens=60); shot(6, 8, hero, az=-14, el=5, fill=.95, lens=60, move='pull', amount=.3)
finish()
