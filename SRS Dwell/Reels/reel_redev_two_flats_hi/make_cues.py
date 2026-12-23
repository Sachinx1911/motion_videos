"""Script-word timings for scenes.js: site/cues.js = const SW=[script words], WT=[start time of each word].
Before the voice exists: estimated (2.3 words/s + small pauses at . , ?). After the voice: aligned to cue_words.json (Whisper)
by character similarity, unmatched words interpolated. scenes.js only uses Q('phrase'), so re-running this re-times the whole reel.
usage: python3 make_cues.py
"""
import json, os, re, difflib
D = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(D, 'script.md'), encoding='utf-8').read()
block = s.split('## ElevenLabs (paste as is, with audio tags)')[1].split('\n## ')[0]
raw = re.sub(r'\[[^\]]+\]', ' ', block).split()
norm = lambda w: re.sub(r'[।॥]', '', re.sub(r'[^ऀ-ॿA-Za-z0-9]', '', w))  # Hindi danda is inside the Devanagari block
SW = [norm(w) for w in raw if norm(w)]
ends = [bool(re.search(r'[.?!]$', w)) for w in raw if norm(w)]
commas = [w.endswith(',') for w in raw if norm(w)]
cw = os.path.join(D, 'cue_words.json')
if os.path.exists(cw):
    WW = json.load(open(cw, encoding='utf-8'))
    # Whisper writes some words in Latin / digits: map them back to the script's Devanagari so they align exactly
    TR = {'TDS': 'टीडीएस', 'RO': 'आरओ', 'UV': 'यूवी', 'UF': 'यूएफ', 'BIS': 'बीआईएस', 'EMI': 'ईएमआई', '15': 'पंद्रह', '500': 'पाँचसौ'}
    WW = [dict(x, w=TR.get(norm(x['w']), x['w'])) for x in WW]
    a = ''.join(SW); b = ''.join(norm(x['w']) for x in WW)
    # character index -> word index on both sides, then match characters
    ai = [i for i, w in enumerate(SW) for _ in w]; bi = [j for j, x in enumerate(WW) for _ in norm(x['w'])]
    first = {}
    for m in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(m.size):
            i, j = ai[m.a + k], bi[m.b + k]
            if i not in first: first[i] = WW[j]['s']
    WT = [first.get(i) for i in range(len(SW))]
    known = [i for i, v in enumerate(WT) if v is not None]
    for i in range(len(WT)):  # fill gaps linearly, keep monotonic
        if WT[i] is None:
            p = max([k for k in known if k < i], default=None); n = min([k for k in known if k > i], default=None)
            WT[i] = WT[p] + (WT[n] - WT[p]) * (i - p) / (n - p) if p is not None and n is not None else (WT[p] + .35 * (i - p) if p is not None else 0)
    for i in range(1, len(WT)):
        WT[i] = max(WT[i], WT[i - 1] + .05)
    src = 'cue_words.json'
else:
    WT, t = [], 0.0
    for w, e, c in zip(SW, ends, commas):
        WT.append(round(t, 2)); t += 1 / 2.3 + (.25 if e else .1 if c else 0)
    src = 'estimate 2.3 w/s'
open(os.path.join(D, 'site', 'cues.js'), 'w', encoding='utf-8').write(
    f'// script-word timings ({src}) - made by make_cues.py\nconst SW={json.dumps(SW, ensure_ascii=False)};\nconst WT={json.dumps([round(x, 3) for x in WT])};\n'
    "// time of the k-th occurrence of a phrase (script words), optionally only after time `after`\n"
    "function Q(ph,after=-1){const p=ph.split(/\\s+/).map(w=>w.replace(/[^\\u0900-\\u097FA-Za-z0-9]/g,'').replace(/[\\u0964\\u0965]/g,'')).filter(Boolean);"
    "for(let i=0;i<=SW.length-p.length;i++){if(WT[i]<after)continue;if(p.every((w,k)=>SW[i+k]===w))return WT[i]}throw new Error('cue not found: '+ph)}\n")
print(len(SW), 'words ·', src, '· last word at', round(WT[-1], 1), 's')
