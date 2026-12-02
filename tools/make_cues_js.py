"""Script words -> voice times: site/cues.js (SW = script words, WT = start time of each word, Q() lookup).
Run inside the reel folder after cue_words.json exists:  python ../tools/make_cues_js.py
Script words come from the "## ElevenLabs" block of script.md (audio tags removed). Whisper words are
aligned to them with a global alignment on a fuzzy Devanagari similarity, so Whisper's spelling mistakes
(मंतो / म्हणतो, 2007 / दोन हजार सात) do not matter. Unmatched script words get times interpolated
between their matched neighbours. Prints a check list of phrase starts.
"""
import json, re, sys, io, difflib, unicodedata
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

md = open('script.md', encoding='utf-8').read()
block = md.split('## ElevenLabs', 1)[1].split('\n## ', 1)[0]
block = block.split('\n', 1)[1]
block = re.sub(r'\[[^\]]*\]', ' ', block)
clean = lambda w: re.sub(r'[^ऀ-ॿA-Za-z0-9]', '', w)
SW = [clean(w) for w in block.split() if clean(w)]

CW = json.load(open('cue_words.json', encoding='utf-8'))
NUM = {'2007': 'दोनहजारसात', '2025': 'दोनहजारपंचवीस', '2026': 'दोनहजारसव्वीस'}


def key(w):
    w = NUM.get(clean(w), clean(w))
    w = unicodedata.normalize('NFC', w)
    w = re.sub('[़ँंः्]', '', w)          # nukta, chandrabindu, anusvara, visarga, virama
    w = re.sub('[ा-ौॢॣ]', 'a', w)              # every vowel sign -> one mark
    return w.replace('ळ', 'ल').replace('ण', 'न').replace('ष', 'श').replace('ढ', 'ड').replace('ॅ', 'a').replace('ॉ', 'a')


def sim(a, b):
    return difflib.SequenceMatcher(None, key(a), key(b)).ratio()


n, m = len(SW), len(CW)
G = -0.35
S = [[0.0] * (m + 1) for _ in range(n + 1)]
B = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1): S[i][0] = i * G; B[i][0] = 1
for j in range(1, m + 1): S[0][j] = j * G; B[0][j] = 2
for i in range(1, n + 1):
    for j in range(1, m + 1):
        d = S[i - 1][j - 1] + (sim(SW[i - 1], CW[j - 1]['w']) * 2 - 0.8)
        u, l = S[i - 1][j] + G, S[i][j - 1] + G
        S[i][j], B[i][j] = max((d, 0), (u, 1), (l, 2))
T = [None] * n
i, j = n, m
while i > 0 and j > 0:
    b = B[i][j]
    if b == 0:
        if sim(SW[i - 1], CW[j - 1]['w']) > 0.34: T[i - 1] = CW[j - 1]['s']
        i, j = i - 1, j - 1
    elif b == 1: i -= 1
    else: j -= 1
# a Whisper word that holds two script words (असनाही = असं नाही): keep order, interpolate holes
known = [k for k in range(n) if T[k] is not None]
for k in range(n):
    if T[k] is None:
        a = max([q for q in known if q < k], default=None); b = min([q for q in known if q > k], default=None)
        if a is None: T[k] = T[b] - 0.3 * (b - k)
        elif b is None: T[k] = T[a] + 0.3 * (k - a)
        else: T[k] = T[a] + (T[b] - T[a]) * (k - a) / (b - a)
for k in range(1, n):                                                # strictly increasing
    if T[k] <= T[k - 1]: T[k] = T[k - 1] + 0.02
T = [round(t, 3) for t in T]
miss = n - len(known)
js = ('// script-word timings: SW = script words (script.md ElevenLabs block), WT = voice start of each word. Made by tools/make_cues_js.py\n'
      f'const SW={json.dumps(SW, ensure_ascii=False)};\nconst WT={json.dumps(T)};\n'
      "// time of the k-th occurrence of a phrase (script words), optionally only after time `after`\n"
      "function Q(ph,after=-1){const p=ph.split(/\\s+/).map(w=>w.replace(/[^\\u0900-\\u097FA-Za-z0-9]/g,'')).filter(Boolean);for(let i=0;i<=SW.length-p.length;i++){if(WT[i]<after)continue;if(p.every((w,k)=>SW[i+k]===w))return WT[i]}throw new Error('cue not found: '+ph)}\n")
open('site/cues.js', 'w', encoding='utf-8').write(js)
print(f'{n} script words, {m} voice words, {miss} interpolated')
line = []
for k in range(n):
    if k == 0 or block and T[k] - T[k - 1] > 0.6 or k % 12 == 0: line.append(f'\n{T[k]:6.2f} ')
    line.append(SW[k] + ('' if T[k] is not None else '?') + ' ')
print(''.join(line))
