"""Whisper large-v3 word timings for the whole voice, in 25 s windows that start on a pause (clean sentence starts).
/Library/Frameworks/Python.framework/Versions/3.13/bin/python3 tools/big_words.py  -> cue_words_big.json"""
import json, subprocess, numpy as np, mlx_whisper
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'vo_t.wav', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
SR = 16000; dur = len(x) / SR
rms = np.sqrt(np.convolve(x.astype(np.float64) ** 2, np.ones(1600) / 1600, 'same'))
def pause_near(t):  # quietest point within +-3 s
    a, b = int(max(0, t - 3) * SR), int(min(dur, t + 3) * SR); return (a + int(np.argmin(rms[a:b]))) / SR
cuts = [0.0]
while cuts[-1] + 25 < dur: cuts.append(pause_near(cuts[-1] + 22))
cuts.append(dur); W = []
for a, b in zip(cuts, cuts[1:]):
    r = mlx_whisper.transcribe(x[int(a * SR):int(b * SR)], path_or_hf_repo='mlx-community/whisper-large-v3-mlx', language='hi', temperature=0, condition_on_previous_text=False, word_timestamps=True)
    g = [{'w': w['word'].strip(), 's': round(w['start'] + a, 2), 'e': round(w['end'] + a, 2)} for s in r['segments'] for w in s['words'] if w['word'].strip()]
    print(f'{a:6.1f}-{b:6.1f}', ' '.join(w['w'] for w in g), flush=True); W += g
json.dump(W, open('cue_words_big.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
