"""Script words (vo_text.txt) -> voice times: site/cues.js (SW, WT, Q()).  python3 tools/make_cues.py   (run in the reel folder)
Hindi copy of SRS Dwell/Reels/tools/make_cues_js.py: reads vo_text.txt, strips the danda, and builds the voice word list from
cue_words_big.json (whisper large-v3, tools/big_words.py) with the holes at window edges filled from cue_words.json (turbo).
Digits that Whisper wrote (400, 2840, ',000') are expanded to the spoken Hindi words, time split over the token.
Writes cue_words_fixed.json (the merged list) and prints every phrase start."""
import json, re, difflib, unicodedata
txt = open('vo_text.txt', encoding='utf-8').read().replace('।', ' ')
clean = lambda w: re.sub(r'[^ऀ-ॣ०-ॿA-Za-z0-9]', '', w)
SW = [clean(w) for w in txt.split() if clean(w)]
BIG = [w for w in json.load(open('cue_words_big.json', encoding='utf-8')) if w['e'] - w['s'] < 1.5]; TUR = json.load(open('cue_words.json', encoding='utf-8'))
CW = []; prev = 0.0
for w in BIG + [{'w': '', 's': 1e9, 'e': 1e9}]:
    if w['s'] - prev > 1.2: CW += [u for u in TUR if prev + .05 <= u['s'] < w['s'] - .1]     # hole: take turbo words
    if w['w']: CW.append(w); prev = w['e']
NUM = {'75': 'पचहत्तर', '24': 'चौबीस', '1800': 'अठारह सौ', '25': 'पच्चीस', '45': 'पैंतालीस', '000': 'हज़ार', '30': 'तीस', '11': 'ग्यारह', '165': 'एक सौ पैंसठ', '90': 'नब्बे', '600': 'छह सौ', '2': 'दो', '80': 'अस्सी', '55': 'पचपन',
       '7': 'सात', '12': 'बारह', '800': 'आठ सौ', '20': 'बीस', '300': 'तीन सौ', '100': 'सौ', '400': 'चार सौ', '825': 'आठ सौ पच्चीस', '900': 'नौ सौ', '200': 'दो सौ', '5': 'पाँच', '1': 'एक'}
# number groups Whisper splits: "1 .5" = डेढ़, "5 .5" = साढ़े पाँच, "2 ,80 ,000" = दो लाख अस्सी हज़ार, "2 ,25 ,000" = सवा दो लाख
for i in range(1, len(CW)):
    a, b = CW[i - 1]['w'], CW[i]['w']
    if b == '.5' and a == '1': CW[i - 1]['w'] = 'डेढ़'; CW[i]['w'] = ''
    elif b == '.5' and a == '5': CW[i - 1]['w'] = 'साढ़े'; CW[i]['w'] = 'पाँच'
    elif b == ',80' and a == '2': CW[i - 1]['w'] = 'दो'; CW[i]['w'] = 'लाख अस्सी'
    elif b == ',25' and a == '2': CW[i - 1]['w'] = 'सवा'; CW[i]['w'] = 'दो लाख'; CW[i + 1]['w'] = ''
for w in CW: w['w'] = {'CNG': 'सीएनजी', 'CNG,': 'सीएनजी', 'Pump.': 'पंप', 'Pump': 'पंप', '11।': '11'}.get(w['w'], w['w'])
CW = [w for w in CW if w['w']]
SPL = []
for w in CW:
    parts = w['w'].split() if re.search('[ऀ-ॿ] [ऀ-ॿ]', w['w']) else [w['w']]; n = len(parts)
    for i, p in enumerate(parts): SPL.append({'w': p, 's': round(w['s'] + (w['e'] - w['s']) * i / n, 2), 'e': round(w['s'] + (w['e'] - w['s']) * (i + 1) / n, 2)})
CW = SPL
X = []
for w in CW:
    d = re.sub(r'\D', '', w['w'])
    if d in NUM and not re.search('[ऀ-ॿ]', w['w']):
        parts = NUM[d].split(); n = len(parts)
        for i, p in enumerate(parts): X.append({'w': p, 's': round(w['s'] + (w['e'] - w['s']) * i / n, 2), 'e': round(w['s'] + (w['e'] - w['s']) * (i + 1) / n, 2)})
    else: X.append(w)
CW = X; json.dump(CW, open('cue_words_fixed.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
def key(w):
    w = unicodedata.normalize('NFC', clean(w)); w = re.sub('[़ँंः्]', '', w); w = re.sub('[ा-ौॢॣ]', 'a', w)
    return w.replace('ण', 'न').replace('ष', 'श').replace('ढ', 'ड').replace('ध', 'द').replace('ॅ', 'a').replace('ॉ', 'a')
sim = lambda a, b: difflib.SequenceMatcher(None, key(a), key(b)).ratio()
n, m = len(SW), len(CW); G = -0.35
S = [[0.0] * (m + 1) for _ in range(n + 1)]; B = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1): S[i][0] = i * G; B[i][0] = 1
for j in range(1, m + 1): S[0][j] = j * G; B[0][j] = 2
for i in range(1, n + 1):
    for j in range(1, m + 1):
        S[i][j], B[i][j] = max((S[i - 1][j - 1] + sim(SW[i - 1], CW[j - 1]['w']) * 2 - 0.8, 0), (S[i - 1][j] + G, 1), (S[i][j - 1] + G, 2))
T = [None] * n; i, j = n, m
while i > 0 and j > 0:
    b = B[i][j]
    if b == 0:
        if sim(SW[i - 1], CW[j - 1]['w']) > 0.34: T[i - 1] = CW[j - 1]['s']
        i, j = i - 1, j - 1
    elif b == 1: i -= 1
    else: j -= 1
known = [k for k in range(n) if T[k] is not None]; miss = [k for k in range(n) if T[k] is None]
for k in miss:
    a = max([q for q in known if q < k], default=None); b = min([q for q in known if q > k], default=None)
    T[k] = T[b] - 0.3 * (b - k) if a is None else T[a] + 0.3 * (k - a) if b is None else T[a] + (T[b] - T[a]) * (k - a) / (b - a)
for k in range(1, n):
    if T[k] <= T[k - 1]: T[k] = T[k - 1] + 0.02
T = [round(t, 3) for t in T]
open('site/cues.js', 'w', encoding='utf-8').write('// script-word timings: SW = script words (vo_text.txt), WT = voice start of each word. Made by tools/make_cues.py\n'
    f'const SW={json.dumps(SW, ensure_ascii=False)};\nconst WT={json.dumps(T)};\n'
    "function Q(ph,after=-1){const p=ph.split(/\\s+/).map(w=>w.replace(/[^\\u0900-\\u0963\\u0966-\\u097FA-Za-z0-9]/g,'')).filter(Boolean);for(let i=0;i<=SW.length-p.length;i++){if(WT[i]<after)continue;if(p.every((w,k)=>SW[i+k]===w))return WT[i]}throw new Error('cue not found: '+ph)}\n")
print(n, 'script words,', m, 'voice words,', len(miss), 'interpolated:', ' '.join(f'{SW[k]}@{T[k]}' for k in miss))
k = 0
for chunk in re.split(r'(?<=[,.?।])\s+', open('vo_text.txt', encoding='utf-8').read()):
    ws = [w for w in (clean(q.replace('।', '')) for q in chunk.split()) if w]
    if ws: print(f'{T[k]:7.2f}  {chunk.strip()}'); k += len(ws)
