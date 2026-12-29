"""cue_words.json (Whisper times, misspelled words) -> script words with those times. Input: script.md voice block + cue_words_raw.json."""
import json, re, difflib, unicodedata
s = open('script.md', encoding='utf-8').read()
b = re.search(r'## ElevenLabs.*?```\n(.*?)```', s, re.S)[1]
A = re.sub(r'\[\w+\]', '', b).split()
R = json.load(open('cue_words_raw.json', encoding='utf-8'))
R = [w for i, w in enumerate(R) if not (i and w['w'] == R[i-1]['w'] == 'मनाला')]  # said once (checked with large-v3)
V = str.maketrans({'ी': 'ि', 'ू': 'ु', 'ळ': 'ल', 'ण': 'न', 'ष': 'श', 'ै': 'े', 'ौ': 'ो'})
def k(t):  # rough sound key: letters only
    return re.sub(r'[^\u0905-\u0939\u093e-\u094c]', '', unicodedata.normalize('NFC', t).translate(V))
ca = [(c, i) for i, w in enumerate(A) for c in k(w)]
cr = [(c, w['s'] + (w['e'] - w['s']) * j / max(1, len(k(w['w']))), w['e']) for w in R for j, c in enumerate(k(w['w']))]
m = {}
for x, y, n in difflib.SequenceMatcher(None, [c for c, _ in ca], [c[0] for c in cr], autojunk=False).get_matching_blocks():
    for d in range(n): m[x + d] = y + d
import bisect
ks = sorted(m)
def t(ci):  # time of script letter ci, straight line between matched letters
    p = bisect.bisect_right(ks, ci) - 1
    if p < 0: return cr[0][1]
    a = ks[p]
    if a == ci or p + 1 >= len(ks): return cr[m[a]][1]
    z = ks[p + 1]; ta, tz = cr[m[a]][1], cr[m[z]][1]
    return ta + (tz - ta) * (ci - a) / (z - a)
first = {}
for n, (_, i) in enumerate(ca): first.setdefault(i, n)
S = [round(t(first[i]), 2) for i in range(len(A))]
end = R[-1]['e']
out = [{'w': w, 's': S[i], 'e': S[i+1] if i + 1 < len(A) else end} for i, w in enumerate(A)]
assert all(o['e'] >= o['s'] for o in out)
json.dump(out, open('cue_words.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out), 'words', ' '.join(f"{o['w']}[{o['s']}]" for o in out), '| shortest:', sorted(out, key=lambda o: o['e']-o['s'])[:6])
