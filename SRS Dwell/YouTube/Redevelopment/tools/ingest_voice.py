"""Chapter voice in -> Studio project ready.  python3 YouTube/Redevelopment/tools/ingest_voice.py "<file.mp3>" [chapter number]
Finds which chapter of V1_SCRIPT.md the mp3 is (or takes the number), makes v1/reel_chNN/ (script.md, 16:9 site from engine16/),
trims pauses (Reels/tools/trim.py, never speeds up), word timings (cues.py), repairs stretches where the turbo model
hallucinated (repeated word / very long token) with whisper large-v3, builds site/cues.js, prints loudness and a number check list.
"""
import sys, os, re, json, shutil, subprocess, difflib, glob
HERE = os.path.dirname(os.path.abspath(__file__)); RD = os.path.dirname(HERE); TOOLS = os.path.normpath(os.path.join(RD, '..', '..', 'Reels', 'tools'))
FONTS = os.path.normpath(os.path.join(RD, '..', '..', 'Reels', 'reel_redev_tender', 'site', 'a'))
src = sys.argv[1]; force = int(sys.argv[2]) if len(sys.argv) > 2 else None
md = open(os.path.join(RD, 'V1_SCRIPT.md'), encoding='utf-8').read()
CH = {int(m.group(1)): (m.group(2).strip(), m.group(3)) for m in re.finditer(r'### Ch (\d+) · ([^\n]*)\n```\n(.*?)```', md, re.S)}
dev = lambda s: re.sub(r'[^ऀ-ॿ]', '', s)
run = lambda cmd, cwd: subprocess.run(cmd, cwd=cwd, check=True, capture_output=True, text=True).stdout

tmp = os.path.join(RD, 'v1', '_in'); shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
shutil.copy(src, os.path.join(tmp, 'vo.mp3'))
print(run([sys.executable, os.path.join(TOOLS, 'trim.py')], tmp).strip(), '(raw s, trimmed s)')
run([sys.executable, os.path.join(TOOLS, 'cues.py')], tmp)
W = json.load(open(os.path.join(tmp, 'cue_words.json'), encoding='utf-8'))

# repair hallucinated stretches
bad = [i for i, w in enumerate(W) if len(w['w']) > 22 or (i > 1 and w['w'] == W[i - 1]['w'] == W[i - 2]['w'])]
if bad:
    import numpy as np, mlx_whisper
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(tmp, 'vo_t.wav'), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    spans = []
    for i in bad:
        a, b = W[max(0, i - 3)]['s'] - .3, W[min(len(W) - 1, i + 1)]['e'] + .8
        if spans and a <= spans[-1][1] + 1: spans[-1][1] = max(spans[-1][1], b)
        else: spans.append([max(0, a), b])
    rep3 = lambda L: any(L[i]['w'] == L[i - 1]['w'] == L[i - 2]['w'] for i in range(2, len(L))) or any(len(w['w']) > 22 for w in L)
    def big(t, e, lang):
        r = mlx_whisper.transcribe(x[int(t * 16000):int(e * 16000)], path_or_hf_repo='mlx-community/whisper-large-v3-mlx', language=lang, temperature=0, condition_on_previous_text=False, word_timestamps=True)
        return [{'w': w['word'].strip(), 's': round(w['start'] + t, 2), 'e': round(w['end'] + t, 2)} for s in r['segments'] for w in s['words'] if w['word'].strip()]
    for a, b in spans:
        new = []; t = a
        while t < b:
            e = min(b, t + 7); got = None
            for back, lang in [(3, 'mr'), (1.5, 'mr'), (4.5, 'mr'), (3, 'hi'), (0, 'mr')]:  # start earlier (model needs a clean sentence start); first clean pass wins
                g = [w for w in big(max(0, t - back), e + .4, lang) if t <= w['s'] < e]
                if g and not rep3(g): got = g; break
            new += [w for w in (got or []) if not new or w['s'] > new[-1]['s'] + .05]; t = e
        W = [w for w in W if not (a <= w['s'] < b)] + new; print(f'repaired {a:.1f}-{b:.1f} s:', ' '.join(w['w'] for w in new) or 'FAILED - check by ear')
    W.sort(key=lambda w: w['s']); json.dump(W, open(os.path.join(tmp, 'cue_words.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)

heard = dev(''.join(w['w'] for w in W))
pre = lambda txt: {dev(w)[:3] for w in txt.split() if len(dev(w)) >= 3}
hp = pre(' '.join(w['w'] for w in W))
CP = {n: pre(re.sub(r'\[[^\]]*\]', '', b)) for n, (_, b) in CH.items()}
score = {n: len(c & hp) / max(1, len(c | hp)) for n, c in CP.items()}
n = force if force is not None else max(score, key=score.get)
print('chapter', n, CH[n][0], '| match', round(score[n], 2), '| next best', sorted(score.values())[-2].__round__(2))
d = os.path.join(RD, 'v1', f'reel_ch{n:02d}')
if os.path.exists(os.path.join(d, 'vo.mp3')): shutil.move(os.path.join(d, 'vo.mp3'), os.path.join(d, 'vo_prev.mp3'))
os.makedirs(os.path.join(d, 'site', 'a'), exist_ok=True); os.makedirs(os.path.join(d, 'out'), exist_ok=True)
for f in os.listdir(tmp): shutil.move(os.path.join(tmp, f), os.path.join(d, f))
os.rmdir(tmp)
open(os.path.join(d, 'script.md'), 'w', encoding='utf-8').write(f"# Video 1 · Ch {n} · {CH[n][0]}\nGenerated from ../../V1_SCRIPT.md (the source of truth; edit there). Fact-check table: V1_SCRIPT.md section 1.\nVoice file: {os.path.basename(src)} · pauses trimmed, no speed-up.\n\n## ElevenLabs\n{CH[n][1]}")
for f in ('engine.js', 'fx.js', 'index.html'):
    if not os.path.exists(os.path.join(d, 'site', f)): shutil.copy(os.path.join(RD, 'engine16', f), os.path.join(d, 'site', f))
for f in glob.glob(os.path.join(FONTS, '*.ttf')) + [os.path.join(FONTS, 'logo_light.png')]:
    if not os.path.exists(os.path.join(d, 'site', 'a', os.path.basename(f))): shutil.copy(f, os.path.join(d, 'site', 'a'))
sc = os.path.join(d, 'site', 'scenes.js')
if not os.path.exists(sc): open(sc, 'w', encoding='utf-8').write(f"// Ch {n} - PLACEHOLDER until the look is chosen and the chapter is animated.\nfunction buildScenes(){{\n  A({{t0:0,t1:9999,x:W/2,y:H/2,w:1600,enter:'fade',din:.01,float:0,html:`<div style=\"font:800 90px/1.2 P;text-align:center\">Ch {n} · {CH[n][0].split('·')[0].strip()}</div>`}});\n}}\n")
run([sys.executable, os.path.join(TOOLS, 'make_cues_js.py')], d)
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', 'vo_t.wav', '-af', 'ebur128', '-f', 'null', '-'], cwd=d, capture_output=True, text=True).stderr
print('loudness', re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1], 'LUFS | script words', len(re.sub(r'\[[^\]]*\]', '', CH[n][1]).split()), '| heard words', len(W))
# number check: every script sentence with a number word, next to what Whisper heard in the same stretch
NUM = 'एक|दोन|तीन|चार|पाच|सहा|सात|आठ|नऊ|दहा|अकरा|चौदा|पंधरा|वीस|तीस|पस्तीस|एकावन्न|सहासष्ट|सदुसष्ट|पंचाहत्तर|शंभर|तीनशे|हजार|पंचमांश|तृतीयांश|टक्के|एकोणीस|तेवीस|पंचवीस|सव्वीस|महिन|वर्ष|दिवस'
exec(open(os.path.join(d, 'site', 'cues.js'), encoding='utf-8').read().split('\n')[1].replace('const SW=', 'SW=').rstrip(';')); exec(open(os.path.join(d, 'site', 'cues.js'), encoding='utf-8').read().split('\n')[2].replace('const WT=', 'WT=').rstrip(';'))
sents = re.split(r'(?<=[.?!])\s+', re.sub(r'\[[^\]]*\]', ' ', CH[n][1])); k = 0
print('--- number check (script | heard) ---')
for s in sents:
    ws = [w for w in (re.sub(r'[^ऀ-ॿA-Za-z0-9]', '', q) for q in s.split()) if w]
    if not ws: continue
    a = WT[k]; b = WT[min(k + len(ws), len(WT) - 1)]; k += len(ws)
    if re.search(NUM, s): print(f'{a:6.1f} {s.strip()}\n       > ' + ' '.join(w['w'] for w in W if a - .15 <= w['s'] < b - .05))
