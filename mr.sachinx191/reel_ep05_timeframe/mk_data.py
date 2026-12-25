"""Example day for ep05: 375 one-minute candles that add up to the ep04 day candle (Open 100, High 120, Low 90, Close 110).
Invented numbers, no real share. Writes site/data.js and checks every claim of the script. Run: python3 mk_data.py"""
import json, os, random
random.seed(5)
N = 375                                            # 9:15 to 15:30, continuous trading (SEBI circular 15 Oct 2026)
W = [(0, 100), (45, 92), (90, 101), (150, 108), (215, 118.6), (290, 111), (365, 115), (375, 110)]   # minute -> price
def base(m):
    for (a, p), (b, q) in zip(W, W[1:]):
        if a <= m <= b: return p + (q - p) * (m - a) / (b - a)
close = [round(min(119.4, max(90.6, base(m) + (0 if m in (0, 365, N) else random.uniform(-.9, .9) if m < 365 else random.uniform(-.25, .25)))), 2) for m in range(N + 1)]
D = []
for i in range(N):
    o, c = close[i], close[i + 1]
    D.append([o, round(max(o, c) + random.uniform(.05, .45), 2), round(min(o, c) - random.uniform(.05, .45), 2), c])
hi = max(range(N), key=lambda i: D[i][1]); lo = min(range(N), key=lambda i: D[i][2])
D[hi][1] = 120.0; D[lo][2] = 90.0
day = [D[0][0], max(d[1] for d in D), min(d[2] for d in D), D[-1][3]]
last = D[-10:]; red = sum(d[3] < d[0] for d in last)
assert day == [100, 120.0, 90.0, 110], day
assert all(d[2] <= min(d[0], d[3]) and d[1] >= max(d[0], d[3]) for d in D)
assert last[0][0] == 115 and last[-1][3] == 110 and red >= 8, (last[0][0], red)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'site', 'data.js'), 'w').write(
    '// made by mk_data.py: 375 example one-minute candles [open, high, low, close]\nconst MIN1=' + json.dumps(D, separators=(',', ':')) + ';\n')
print('day', day, '| candles', len(D), '| last 10 min', last[0][0], '->', last[-1][3], 'red', red, '| high at min', hi, 'low at min', lo)
