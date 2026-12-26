"""ep08 sound: music.wav (calm felt piano + pad, G major, 80 bpm, 25 dB under the voice, darker in the 'will it surely rise' part and in the quiz)
and the small paper sounds in sfx/. All synthesised here. Which sound plays where: the SOUND PLAN block at the end of site/scenes.js.
Run in the reel folder, then tools/audio.py mixes."""
import numpy as np, wave
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; END = 73.5; N = int(END * SR); R = np.random.default_rng(8)
f_ = lambda x, f, t: sosfilt(butter(2, f, t, fs=SR, output='sos'), x)
def save(path, x, peak=.9):
    x = x / (np.abs(x).max() + 1e-9) * peak; w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
# Version 2 (user, 26 Dec 2026: "background music and sound effects do not feel right, music volume too high"):
# calm felt piano + warm pad, no drum, no brush, no bright kalimba; one steady level, no rise in the pauses.
mus = np.zeros(N)
def put(t0, x, g):
    j = int(t0 * SR)
    if j < N: mus[j:j + len(x)] += g * x[:N - j]
def kal(m, d=1.4):                              # only for the small chime below
    t = np.arange(int(d * SR)) / SR; f = m2f(m)
    return (np.sin(2*np.pi*f*t) * np.exp(-t/.42) + .2*np.sin(4*np.pi*f*t) * np.exp(-t/.15)) * np.minimum(1, t/.006)
def felt(m, d=3.2):
    t = np.arange(int(d * SR)) / SR; f = m2f(m); x = 0
    for k, a, dc in [(1, 1, 1.3), (2, .38, .7), (3, .14, .4), (4, .05, .22)]:
        x = x + a * (np.sin(2*np.pi*f*k*t) + np.sin(2*np.pi*f*k*1.0012*t + .4)) * np.exp(-t/dc)
    return x * np.minimum(1, t/.012) * np.minimum(1, (d - t)/.3) * .5
def pad(ns, d):
    t = np.arange(int((d + .8) * SR)) / SR; e = np.minimum(1, t/.9) * np.minimum(1, np.maximum(0, d + .8 - t)/.8)
    return sum(np.sin(2*np.pi*m2f(n)*t) + .6*np.sin(2*np.pi*m2f(n)*1.003*t + i) for i, n in enumerate(ns)) * e / len(ns)
beat = 60 / 80; bar = 4 * beat; T_END = 70.53
BR = [(43, [55, 59, 62, 66]), (40, [55, 59, 64, 66]), (48, [55, 60, 64, 67]), (38, [54, 57, 62, 64])]   # Gmaj7 Em9 C Dadd9
DK = [(40, [55, 59, 64, 66]), (48, [55, 60, 64, 71]), (45, [55, 60, 64, 67]), (47, [54, 57, 62, 66])]   # Em9 Cmaj7 Am7 Bm7
dark = lambda t: 43.8 <= t < 49.4 or 55.0 <= t < 62.2
b = 0
while b * bar < T_END - .5:
    t0 = b * bar; root, ch = (DK if dark(t0) else BR)[b % 4]; L = min(bar, T_END - t0)
    put(t0, pad(ch[:3], L), .2); put(t0, felt(root), .34)
    for k, n in ((0, 1), (1, 2), (2, 3), (3, 2)) if b % 2 == 0 else ((0, 2), (1.5, 3), (2.5, 1)):
        if t0 + k * beat < T_END - .3: put(t0 + k * beat, felt(ch[n]), .2 * R.uniform(.8, 1))
    b += 1
for dt, ns in [(0, [48, 55, 60, 64]), (1.0, [43, 55, 59, 62, 67])]:   # end card: C, home on G
    for j, n in enumerate(ns): put(T_END + dt + j * .05, felt(n), .26)
ir = R.standard_normal(int(1.3 * SR)) * np.exp(-np.arange(int(1.3 * SR)) / SR / .32); ir[:int(.02 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum())
mus = f_(mus + .3 * f_(fftconvolve(mus, ir)[:N], 1600, 'low'), 2000, 'low')      # small soft room; nothing bright near the voice
mus = f_(mus, 55, 'high'); fade = int(1.1 * SR); mus[-fade:] *= np.linspace(1, 0, fade) ** 1.5; mus[:int(.25*SR)] *= np.linspace(0, 1, int(.25*SR))
vo = np.fromfile('vo_t.f32', np.float32).astype(float); vr = np.sqrt((vo[np.abs(vo) > .02] ** 2).mean()); v = np.zeros(N); v[:min(N, len(vo))] = vo[:N]
rms = np.sqrt(np.convolve(mus ** 2, np.ones(3 * SR) / (3 * SR), 'same')); e = int(T_END * SR)
mus /= np.maximum(rms, .3 * rms.max())                                             # even out loud and quiet bars
UNDER, ENDC = -25, -17                                                             # dB against the voice: under the talk, on the end card
lev = np.full(N, 10 ** (UNDER / 20)); up = int(.5 * SR); lev[e:e + up] = np.geomspace(lev[0], 10 ** (ENDC / 20), up); lev[e + up:] = 10 ** (ENDC / 20)
duck = 1 - .4 * np.clip(np.convolve(np.abs(v), np.ones(2205) / 2205, 'same') * 12, 0, 1)   # what audio.py (Studio: DUCK 0.4) will do to the bed ...
mus *= vr * lev / duck                                                             # ... taken out here, so the music does not jump up in every pause
w = wave.open('music.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mus, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
# ---- paper sounds ----
nz = lambda d: R.standard_normal(int(d * SR)); tt = lambda d: np.arange(int(d * SR)) / SR
def scrib(d, rate, lo, hi):
    t = tt(d); am = np.abs(np.sin(np.pi * rate * t + 1.3 * np.sin(5 * t))) ** 1.5; return f_(nz(d), [lo, hi], 'band') * (.25 + am) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .5
save('sfx/pencil.wav', scrib(.62, 7, 1200, 4200), .5)
save('sfx/marker.wav', scrib(.34, 3, 500, 2200), .5)
t = tt(.3); save('sfx/slash.wav', f_(nz(.3), [700, 5000], 'band') * np.exp(-((t - .07) / .06) ** 2), .8)
t = tt(.5); fl = f_(nz(.5), [500, 6500], 'band'); save('sfx/page.wav', fl * (np.exp(-((t - .16) / .1) ** 2) + .5 * np.exp(-((t - .36) / .035) ** 2)) * (.7 + .3 * np.sin(2*np.pi*38*t)), .6)
t = tt(.34); save('sfx/swish.wav', f_(nz(.34), [900, 5200], 'band') * np.sin(np.pi * t / .34) ** 2, .5)
t = tt(.12); save('sfx/step.wav', np.sin(2*np.pi*(120*np.exp(-t*30)+70)*t) * np.exp(-t/.03) + .3 * f_(nz(.12), 1800, 'low') * np.exp(-t/.012), .6)
t = tt(.2); save('sfx/thock.wav', np.sin(2*np.pi*(260*np.exp(-t*22)+150)*t) * np.exp(-t/.045) + .3 * f_(nz(.2), 3000, 'low') * np.exp(-t/.008), .75)
t = tt(.05); save('sfx/tick.wav', f_(nz(.05), 2500, 'high') * np.exp(-t/.004) + .6 * np.sin(2*np.pi*1500*t) * np.exp(-t/.008), .55)
x = np.zeros(int(1.4 * SR))
for i, n in enumerate([67, 71, 74, 79]): k = kal(n, 1.0); j = int(i * .07 * SR); x[j:j + len(k)] += k
save('sfx/chime_up.wav', x, .6)
x = np.zeros(int(.62 * SR)); t = tt(.62)          # hemp rope under load: a slow stick-slip creak that climbs a little
ph = np.cumsum(26 + 30 * t / .62 + 6 * np.sin(2*np.pi*3.1*t)) / SR; pul = (np.sin(2*np.pi*ph) > .82).astype(float) * R.uniform(.6, 1, len(t))
x = f_(pul * nz(.62)[:len(t)] + .6 * np.diff(pul, prepend=0), [380, 2300], 'band'); save('sfx/creak.wav', x * np.sin(np.pi * t / .62) ** .6, .5)
x = np.zeros(int(.2 * SR))                       # scissors: two thin metal edges closing
for dt, g, d in [(0, .5, .03), (.07, 1, .018)]:
    j = int(dt * SR); u = tt(.12); x[j:j + len(u)] += g * (f_(nz(.12), [3200, 9500], 'band') * np.exp(-u/d) + .25 * np.sin(2*np.pi*4100*u) * np.exp(-u/.02))
save('sfx/snip.wav', x, .5)
t = tt(.7); save('sfx/flutter.wav', f_(nz(.7), [500, 3200], 'band') * (np.sin(2*np.pi*23*t) > 0) * np.sin(np.pi * t / .7) ** 1.5, .35)   # dragonfly wings

# ---- price sound: one wav for each price move, made from its px name (scenes.js) ----
# STYLE count = a counter, one wooden tick for every rupee on the flag, notes go down / up the G major scale, a low drop or a bright ring at the end;
#       power = a machine that powers down / up; fall = air rushing past something that drops, with a landing. The first glide (flute) was rejected by the user.
import json, glob, os
STYLE = os.environ.get('PXSTYLE', 'count')
SC = [0, 2, 3, 5, 7, 9, 10]                       # steps of G major counted from D
deg = lambda r: 587.33 * 2 ** ((12 * ((r - 100) // 7) + SC[(r - 100) % 7]) / 12)      # 100 = D5, 110 = G6, 90 = A3
def eased(u, ez): return 1 - (1 - u) ** 3 if ez == 'o' else u if ez[:1] == 'l' else np.where(u < .5, 4 * u ** 3, 1 - (2 - 2 * u) ** 3 / 2)
def tickn(f, ring):                               # wood tick with a short clear note
    t = np.arange(int((.16 + ring) * SR)) / SR
    return (np.sin(2*np.pi*f*t) * np.exp(-t / (.045 + ring * .3)) + .35 * np.sin(2*np.pi*f*3.93*t) * np.exp(-t/.014) + .5 * f_(R.standard_normal(len(t)), [1400, 5200], 'band') * np.exp(-t/.005)) * np.minimum(1, t/.0015) * np.minimum(1, (t[-1] - t)/.02)
for f in glob.glob('sfx/px_*.wav'): os.remove(f)
for name in sorted({e['type'] for e in json.load(open('out/sfx.json')) if e['type'].startswith('px_')}):   # run tools/render.py sfx 0 0 out/sfx.json first
    q = name.split('_')[1:]; ez = q.pop() if not q[-1].isdigit() else ''; q = [int(x) for x in q]; vals, ms = q[::2], q[1::2]
    n = int((sum(ms) / 1000 + .8) * SR); t = np.arange(n) / SR; x = np.zeros(n + SR); p = np.full(n, float(vals[-1])); sp = np.zeros(n); a = 0
    for i, d in enumerate(ms):
        b = a + d / 1000; k = (t >= a) & (t < b); u = (t[k] - a) / (b - a); p[k] = vals[i] + (vals[i + 1] - vals[i]) * eased(u, ez); sp[k] = np.sin(np.pi * u) ** .6; a = b
    down = vals[-1] < vals[0]
    if STYLE == 'count':
        r = np.round(p).astype(int); hits = [(j, r[j]) for j in np.flatnonzero(np.diff(r)) + 1]
        for h, (j, v) in enumerate(hits):
            last = h == len(hits) - 1; y = tickn(deg(int(v)), .35 if last else 0) * (1.15 if last else .8); x[j:j + len(y)] += y
        if down and len(ms) == 1:                  # the drop at the bottom
            j = hits[-1][0]; u = np.arange(int(.42 * SR)) / SR; f = 90 + 150 * np.exp(-u * 9); y = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-u/.13) * np.minimum(1, u/.004); x[j:j + len(y)] += .8 * y
        elif not down:
            j = hits[-1][0] + int(.05 * SR); y = kal(int(round(69 + 12 * np.log2(deg(vals[-1]) / 440))) + 7, .6); x[j:j + len(y)] += .45 * y * np.linspace(1, 0, len(y))
        x = x[:n]
    else:
        sp = np.convolve(sp, np.ones(1323) / 1323, 'same')
        if STYLE == 'power':
            f = 330 * 2 ** ((p - 100) / 8); ph = np.cumsum(f) / SR
            y = sum(np.sin(2*np.pi*k*ph) / k for k in range(1, 7)); wob = .7 + .3 * np.sin(2*np.pi*np.cumsum(9 * 2 ** ((p - 100) / 8)) / SR); x = f_(y, 2600, 'low') * wob * sp
        else:
            x = np.zeros(n); W = R.standard_normal(n); S_ = 1024; w_ = np.hanning(2 * S_)
            for j in range(0, n - 2 * S_, S_):
                c = 1100 * 2 ** ((p[j + S_] - 100) / 5); x[j:j + 2*S_] += f_(W[j:j + 2*S_], [c * .7, min(9000, c * 1.5)], 'band') * w_
            x = x / x.std() * .3 * sp ** 1.3
            x += .35 * sp * np.sin(2*np.pi*np.cumsum(240 * 2 ** ((p - 100) / 7)) / SR)
    save('sfx/' + name + '.wav', x * np.minimum(1, (t[-1] - t) / .05), .85 if STYLE == 'count' else .55)
