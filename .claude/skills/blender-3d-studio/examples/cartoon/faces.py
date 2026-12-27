"""Face sheet: every age, hair and feeling close up. 16:9."""
from studio import *
project(4, '16:9'); mood('studio_white'); studio(M('plaster', '#cdbfa8'))
from studio.people import WHO
L = [('Asha', 1.1, dict(age='child', top='#f2b21b', bottom='#1d8f86', hair='braid', wear='dress', trim='#c0282d')), ('Ravi', 1.72, dict(top='#2f6fbd', beard='mustache')), ('Aaji', 1.55, dict(age='old', skin='#b87a50', bottom='#8c1f45', top='#5a1430', wear='saree', trim='#e0a63a', hair='bun')), ('Baba', 1.68, dict(age='old', top='#f2ece0', bottom='#f2ece0', wear='kurta', beard='full', hat='turban', trim='#d3541f')), ('Meera', 1.62, dict(skin='#d9a57c', top='#c2477a', wear='kurta', bottom='#f0e4d0', hair='long')), ('Eng', 1.75, dict(age='hero', wear='suit', top='#27324a', bottom='#27324a', hat='helmet')), ('Kiran', 1.4, dict(age='teen', hair='curly', top='#3c9a5f', look='real')), ('Bot', 1.4, dict(age='teen', wear='robot', top='#e8eef2', bottom='#d35400'))]
for i, (n, h, k) in enumerate(L): person(n, h, loc=((i-3.5)*.95, 0, 0), yaw=(3.5-i)*-4, **k)
for n, f in zip(WHO, ('laugh', 'happy', 'calm', 'happy', 'sly', 'think', 'wow', 'happy')): feel(n, 0, f, .01)
A = [WHO[n].arm.children for n in WHO]; rig3([x for a in A for x in a], ratio=2.5)
shot(0, 1, [x for a in A for x in a], fill=1.0, az=0, el=3, move='static'); H = lambda i, j: [q for a in list(A)[i:j] for q in a if q.name.endswith(('_face', '_hair')) or 'screen' in q.name]
shot(1, 2, H(0, 1), az=0, el=2, fill=.62, lens=85, move='static'); shot(2, 3, H(1, 4), az=0, el=2, fill=.95, lens=85, move='static'); shot(3, 4, H(4, 8), az=0, el=2, fill=.95, lens=85, move='static')
finish()
