"""Times of the film. Everything here follows the voice vo.mp3 (30 Dec 2026, 61.9 s). Change the times here, film.py and join.py follow.
CUT  = start and end of every shot, seconds.   LABEL = red word on the picture.
WARP = inside a shot: (second of the shot, moment of the movement as written in film.py). So an action lands on its word.
CAPS = spoken words on the picture: (from, text) up to the next one; [..] yellow, | new line."""
FPS = 24
S_ = [0, 2.75, 6.70, 10.15, 13.05, 18.15, 23.45, 26.75, 32.85, 35.95, 39.05, 42.60, 48.30, 52.20, 55.65, 62.30]
CUT = list(zip(S_, S_[1:]))
PLAN = [2, 4, 3, 2, 4, 5, 4, 6, 4, 2, 4, 4, 4, 4, 7]                          # lengths for which the movement is written
LABEL = {5: 'आत हवा', 8: 'पाणी आत', 9: 'दाबाची हवा', 11: 'पंखा आणि पाती'}                # 12 and 13: the words below say it, a label would cover the man
WARP = {1: [(.40, .12), (1.70, 1.12), (2.25, 1.55)],                          # nail hits the water, reaches the bottom on "budto"
        4: [(.80, .12), (2.10, 1.24)],                                        # the jump lands on "udi"
        6: [(.70, .50), (4.45, 4.50)],                                        # on the ground on "talala"
        10: [(1.05, .12), (1.65, .62), (2.35, 1.25)],                         # shoots up on "susat"
        12: [(1.10, .62), (2.60, 1.42), (4.55, 2.20)],                        # third elephant crushes the drum on "chepalach"
        15: [(.50, 1.00), (1.90, 2.70), (2.30, 3.30), (3.40, 4.40), (4.00, 4.80), (5.00, 5.60)]}      # wipes on "garam", points on "khidki ughadu ka"
CAPS = [(0, 'छोटासा [खिळा]|पाण्यात टाकला,'), (1.50, 'की लगेच [बुडतो.]'), (2.85, 'मग हजारो टनांची|[पाणबुडी]'), (4.68, 'खाली जाऊन परत|[वर कशी येते?]'), (6.80, 'हे शोधायला|आमच्या गण्यानं'), (8.46, '[घरीच] पाणबुडी|बनवली!'),
        (10.25, 'पिंपात बसला,'), (11.20, 'आणि मारली|[विहिरीत उडी!]'), (13.22, 'पण पिंप [बुडेचना.]'), (14.60, 'कारण आत होती [हवा,]'), (16.33, 'म्हणून ते|[तरंगतच] राहिलं.'), (18.35, 'मग गण्यानं बांधले|जड [दगड.]'), (20.42, 'वजन वाढलं, आणि|पिंप [थेट तळाला!]'),
        (23.66, 'आता खरा [प्रश्न.]'), (25.08, 'परत [वर] कसं यायचं?'), (26.95, 'गण्यानं लावल्या|दोन [टाक्या.]'), (28.95, 'टाकीत [पाणी] घेतलं,'), (30.12, 'की वजन वाढतं,|आणि पिंप [खाली] जातं.'), (33.06, 'पंपानं [हवा] सोडली,'), (34.38, 'की तेच पाणी|[बाहेर] जातं.'),
        (36.12, 'वजन [घटलं,]'), (37.05, 'आणि गण्या|[सुसाट वर!]'), (39.28, 'पुढे जायला|मागे [पंखा,]'), (40.90, 'आणि वळायला|बाजूला [पाती.]'), (42.75, 'पण जितकं [खोल] जाल,'), (44.42, 'तितका पाण्याचा|[दाब] वाढतो.'), (46.38, 'बघा, पिंप|[चेपलंच!]'),
        (48.38, 'म्हणून खरी पाणबुडी असते|जाड [पोलादाची,]'), (51.25, 'आणि [गोल.]'), (52.32, 'आणि अशी तयार झाली,'), (53.62, 'गण्याची|[खरी पाणबुडी!]'), (55.79, 'पण आत फार [गरम]|होतंय हो!'), (57.82, 'जरा [खिडकी]|उघडू का?'), (59.61, 'उघडली तर|[काय होईल?]'), (60.90, '[कमेंटमध्ये] सांगा!')]
def warp(n, s):
    """Moment of the movement for second s of shot n (smooth, never goes back)."""
    d = CUT[n-1][1]-CUT[n-1][0]; P = [(0., 0.)]+WARP.get(n, [])+[(d, float(PLAN[n-1]))]; s = min(max(s, 0.), d); X, Y = zip(*P); m = len(P)
    if m == 2: return s*Y[1]/d
    h = [X[i+1]-X[i] for i in range(m-1)]; k = [(Y[i+1]-Y[i])/h[i] for i in range(m-1)]; g = [k[0]]+[0 if k[i-1]*k[i] <= 0 else 3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/k[i-1]+(h[i]+2*h[i-1])/k[i]) for i in range(1, m-1)]+[k[-1]]
    i = next(j for j in range(m-1) if s <= X[j+1]); u = (s-X[i])/h[i]; return (1+2*u)*(1-u)**2*Y[i]+u*(1-u)**2*h[i]*g[i]+u*u*(3-2*u)*Y[i+1]+u*u*(u-1)*h[i]*g[i+1]
