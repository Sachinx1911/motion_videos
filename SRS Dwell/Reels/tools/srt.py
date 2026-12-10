# Make an SRT caption file (sidecar for the YouTube upload, NOT burned into the reel: VIDEO_RULES "no subtitles").
# Idea from cinematic-skill's burn_captions.py SRT writer; rewritten for our cues.js (script words + voice times),
# so the captions use the SCRIPT spelling, not Whisper's broken Marathi spelling.
# Usage (from reel folder, after make_cues_js.py):  python ../tools/srt.py [out/captions.srt] [END_seconds]
# Groups: max 6 words or 2.6 s per caption, new caption after a pause > 0.45 s. YouTube: Subtitles -> Upload file -> With timing.
import json, re, sys, io
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
src = open('site/cues.js', encoding='utf-8').read()
SW = json.loads(re.search(r'const SW=(\[.*?\]);', src, re.S).group(1))
WT = json.loads(re.search(r'const WT=(\[.*?\]);', src, re.S).group(1))
out = sys.argv[1] if len(sys.argv) > 1 else 'out/captions.srt'
END = float(sys.argv[2]) if len(sys.argv) > 2 else WT[-1] + 0.8
groups, cur = [], []
for i, (w, t) in enumerate(zip(SW, WT)):
    if cur and (len(cur) >= 6 or t - WT[cur[0]] > 2.6 or t - WT[cur[-1]] > 0.45 + 0.35):
        groups.append(cur); cur = []
    cur.append(i)
if cur: groups.append(cur)
def ts(x):
    ms = int(round(x * 1000)); return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}'
lines = []
for k, g in enumerate(groups):
    a = WT[g[0]]; b = WT[groups[k+1][0]] - 0.05 if k + 1 < len(groups) else END
    b = min(b, WT[g[-1]] + 1.2)  # do not hold a caption over a long silence
    lines += [str(k + 1), f'{ts(a)} --> {ts(b)}', ' '.join(SW[i] for i in g), '']
open(out, 'w', encoding='utf-8').write('\n'.join(lines))
print(out, len(groups), 'captions')
