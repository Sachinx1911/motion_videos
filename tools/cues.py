"""Word timings for the trimmed voice: vo_t.wav -> cue_words.json [{w, s, e}] (Whisper large-v3-turbo, Marathi).
Short 8 s windows every 6 s (keep the middle 6 s of each) and no carry-over between windows: long windows lost whole
15-18 s stretches on the booking-cancel voice (2 Dec 2026). Any remaining hole > 1.2 s of spoken audio is transcribed again
on its own (mr, then hi).
"""
import mlx_whisper, json, numpy as np, subprocess
sr = 16000
MODEL = 'mlx-community/whisper-large-v3-turbo'
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'vo_t.wav', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
T = len(x) / sr


def tr(a, b, lang='mr'):
    seg = x[int(max(0, a) * sr):int(min(T, b) * sr)]
    if len(seg) < sr * .3: return []
    r = mlx_whisper.transcribe(seg, path_or_hf_repo=MODEL, language=lang, word_timestamps=True, condition_on_previous_text=False, temperature=0)
    return [{'w': w['word'].strip(), 's': round(w['start'] + max(0, a), 2), 'e': round(w['end'] + max(0, a), 2)} for s in r['segments'] for w in s.get('words', []) if w['word'].strip()]


L, step, words, t = 8.0, 6.0, [], 0.0
while t < T:
    lo = t if t == 0 else t + 1; hi = t + L - 1 if t + L < T else 1e9
    words += [w for w in tr(t, t + L) if lo <= w['s'] < hi]
    t += step
words.sort(key=lambda w: w['s'])


def loud(a, b):
    s = x[int(a * sr):int(b * sr)]
    return len(s) and float(np.sqrt(np.mean(s ** 2))) > .01


# re-do holes where the voice is speaking but no word was found
edges = [0.0] + [w['e'] for w in words]; starts = [w['s'] for w in words] + [T]
for a, b in zip(edges, starts):
    if b - a > 1.2 and loud(a, b):
        got = [w for w in tr(a - .3, b + .3) if a - .05 <= w['s'] < b] or [w for w in tr(a - .3, b + .3, 'hi') if a - .05 <= w['s'] < b]
        words += got
words.sort(key=lambda w: w['s'])
json.dump(words, open('cue_words.json', 'w'), ensure_ascii=False, indent=0)
print(' '.join(f"{w['s']:.1f}:{w['w']}" for w in words))
