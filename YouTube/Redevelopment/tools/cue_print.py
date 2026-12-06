"""Phrase start times of a chapter (script split at , . ?).  python3 YouTube/Redevelopment/tools/cue_print.py 2"""
import sys, os, re, json
RD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); d = os.path.join(RD, 'v1', f'reel_ch{int(sys.argv[1]):02d}')
L = open(os.path.join(d, 'site', 'cues.js'), encoding='utf-8').read().split('\n')
SW = json.loads(L[1].replace('const SW=', '').rstrip(';')); WT = json.loads(L[2].replace('const WT=', '').rstrip(';'))
txt = re.sub(r'\[[^\]]*\]', ' ', open(os.path.join(d, 'script.md'), encoding='utf-8').read().split('## ElevenLabs')[1]); k = 0
for chunk in re.split(r'(?<=[,.?])\s+', txt):
    ws = [w for w in (re.sub(r'[^ऀ-ॿA-Za-z0-9]', '', q) for q in chunk.split()) if w]
    if ws: print(f'{WT[k]:7.2f}  {chunk.strip()}'); k += len(ws)
import wave; w = wave.open(os.path.join(d, 'vo_t.wav')); print(f'voice ends {w.getnframes() / w.getframerate():.2f} s  (last word starts {WT[-1]:.2f})')
