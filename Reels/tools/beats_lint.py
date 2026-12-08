# Lint a reel's beats.md (template: research/BEAT_TABLE_TEMPLATE.md). Idea from cinematic-skill make_beats.py, rewritten.
# Usage (from reel folder): python ../tools/beats_lint.py [beats.md]
# Checks: one hero per line, 4-18 words, cue word is in the line (and in site/cues.js if it exists),
# typed text is not the whole spoken line, one sfx per beat, camera not identical two beats in a row.
import sys, io, re, os, json
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
f = sys.argv[1] if len(sys.argv) > 1 else 'beats.md'
rows = []
for ln in open(f, encoding='utf-8'):
    c = [x.strip() for x in ln.strip().strip('|').split('|')]
    if len(c) >= 7 and re.fullmatch(r'\d+', c[0]): rows.append(c[:7])
SW = None
if os.path.exists('site/cues.js'):
    SW = json.loads(re.search(r'const SW=(\[.*?\]);', open('site/cues.js', encoding='utf-8').read(), re.S).group(1))
clean = lambda w: re.sub(r'[^ऀ-ॿA-Za-z0-9]', '', w)
bad = 0; prev_cam = None
def warn(n, m):
    global bad; bad += 1; print(f'beat {n}: {m}')
for n, line, cue, hero, typed, cam, sfx in rows:
    words = [w for w in map(clean, line.split()) if w]
    if line in ('...', ''): continue
    if not (4 <= len(words) <= 18): warn(n, f'{len(words)} words (keep 4-18)')
    if not hero or hero == '-': warn(n, 'no hero')
    elif re.search(r'\s(\+|and|आणि)\s|,', hero): warn(n, f'two heroes? "{hero}" - split the line')
    cw = [w for w in map(clean, cue.split()) if w]
    if not cw: warn(n, 'no cue word')
    elif not all(w in words for w in cw): warn(n, f'cue "{cue}" is not in the line')
    elif SW is not None and not any(SW[i:i+len(cw)] == cw for i in range(len(SW))): warn(n, f'cue "{cue}" not found in site/cues.js (Q() will throw)')
    tw = [w for w in map(clean, re.sub(r'\(.*?\)', '', typed).split()) if w]
    if tw and len(tw) >= 5 and len(set(tw) & set(words)) >= 0.8 * len(words): warn(n, 'typed = whole spoken line (no subtitles: type only the key word)')
    if len([s for s in re.split(r'[+,/ ]+', sfx) if s and s != '-']) > 1: warn(n, f'more than one sound "{sfx}"')
    if cam and cam == prev_cam and cam not in ('-', 'hold'): warn(n, 'same camera as previous beat (the screen must keep moving)')
    prev_cam = cam
print(f'{len(rows)} beats, ' + ('OK' if not bad else f'{bad} warnings'))
