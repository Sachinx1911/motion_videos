"""day 01 Paper Market sound: music.wav (kalimba + pizzicato bass + soft brush, darker in the "no guarantee" part, lift on the end card)
and the paper sounds in sfx/. All synthesised here. Run in the reel folder, then tools/audio.py mixes."""
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 44100; END = 58.5; N = int(END * SR); R = np.random.default_rng(1)
f_ = lambda x, f, t: sosfilt(butter(2, f, t, fs=SR, output='sos'), x)
def save(path, x, peak=.9):
    x = x / (np.abs(x).max() + 1e-9) * peak; w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
m2f = lambda m: 440 * 2 ** ((m - 69) / 12)
mus = np.zeros(N)
def put(t0, x, g):
    j = int(t0 * SR)
    if j < N: mus[j:j + len(x)] += g * x[:N - j]
def kal(m, d=1.4):
    t = np.arange(int(d * SR)) / SR; f = m2f(m)
    return (np.sin(2*np.pi*f*t) * np.exp(-t/.42) + .35*np.sin(2*np.pi*f*2.76*t) * np.exp(-t/.06) + .18*np.sin(2*np.pi*f*5.4*t) * np.exp(-t/.025)) * np.minimum(1, t/.003)
def pizz(m):
    t = np.arange(int(.6 * SR)) / SR; f = m2f(m)
    return (np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t) + .15*np.sin(6*np.pi*f*t)) * np.exp(-t/.17) * np.minimum(1, t/.004)
def brush():
    t = np.arange(int(.12 * SR)) / SR; return f_(R.standard_normal(len(t)), [3500, 9000], 'band') * np.exp(-t/.03) * np.minimum(1, t/.008)
beat = 60 / 100; bar = 4 * beat
BR = [(38, [57, 62, 66, 69]), (43, [59, 62, 67, 71]), (47, [54, 59, 62, 66]), (45, [57, 61, 64, 69])]   # D G Bm A
DK = [(47, [54, 59, 62, 66]), (43, [55, 59, 62, 67]), (40, [55, 59, 64, 67]), (42, [54, 57, 61, 66])]   # Bm G Em F#m
dark = lambda t: 40.3 <= t < 47.9
b = 0; T_END = 54.5
while b * bar < T_END:
    t0 = b * bar; root, ch = (DK if dark(t0) else BR)[b % 4]
    for k, n in enumerate([0, 1, 2, 3, 1, 2, 3, 2]):
        if k in (1, 6) and b % 2: continue
        tt = t0 + k * beat / 2
        if tt < T_END: put(tt, kal(ch[n] + (0 if dark(tt) else 12)), .16 * R.uniform(.75, 1))
    for k in (0, 1.5, 2, 3.5):
        if t0 + k * beat < T_END: put(t0 + k * beat, pizz(root + (7 if k == 3.5 else 0)), .34 if k in (0, 2) else .2)
    if not dark(t0) and t0 > 3.4:
        for k in range(8):
            if t0 + k * beat / 2 < T_END: put(t0 + k * beat / 2, brush(), .09 if k % 2 else .04)
    b += 1
for i, (dt, ns) in enumerate([(0, [38, 57, 62, 66]), (1.2, [43, 59, 62, 67]), (2.4, [38, 62, 66, 69, 74])]):   # end card: G lift, home on D
    for j, n in enumerate(ns): put(T_END + dt + j * .06, kal(n + (12 if j else 0), 2.4), .3)
    put(T_END + dt, pizz(ns[0]), .5)
d = int(.31 * SR); wet = np.zeros(N); wet[d:] = mus[:-d] * .28; wet[2*d:] += mus[:-2*d] * .12
mus = f_(mus + f_(wet, 3500, 'low'), 9500, 'low')
fade = int(.7 * SR); mus[-fade:] *= np.linspace(1, 0, fade)
vo = np.fromfile('vo_t.f32', np.float32); vr = np.sqrt((vo[np.abs(vo) > .02] ** 2).mean())
body = np.sqrt((mus[:int(T_END * SR)] ** 2).mean()); mus *= vr * .17 / body          # about -15 dB under the voice, audio.py ducks it further
e = int(T_END * SR); lift = np.ones(N); lift[e:] = 1.6; mus *= lift
w = wave.open('music.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mus, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
print('voice rms %.3f bed %.4f end %.4f peak %.2f' % (vr, np.sqrt((mus[:e] ** 2).mean()), np.sqrt((mus[e:] ** 2).mean()), np.abs(mus).max()))
# ---- paper sounds ----
nz = lambda d: R.standard_normal(int(d * SR)); tt = lambda d: np.arange(int(d * SR)) / SR
def scrib(d, rate, lo, hi):
    t = tt(d); am = np.abs(np.sin(np.pi * rate * t + 1.3 * np.sin(5 * t))) ** 1.5; return f_(nz(d), [lo, hi], 'band') * (.25 + am) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .5
save('sfx/pencil.wav', scrib(.62, 9, 2200, 7500), .55)
save('sfx/marker.wav', scrib(.34, 3, 900, 3800), .5)
t = tt(.3); save('sfx/slash.wav', f_(nz(.3), [700, 5000], 'band') * np.exp(-((t - .07) / .06) ** 2), .8)
t = tt(.5); fl = f_(nz(.5), [500, 6500], 'band'); save('sfx/page.wav', fl * (np.exp(-((t - .16) / .1) ** 2) + .5 * np.exp(-((t - .36) / .035) ** 2)) * (.7 + .3 * np.sin(2*np.pi*38*t)), .6)
t = tt(.34); save('sfx/swish.wav', f_(nz(.34), [900, 5200], 'band') * np.sin(np.pi * t / .34) ** 2, .5)
t = tt(.12); save('sfx/step.wav', np.sin(2*np.pi*(120*np.exp(-t*30)+70)*t) * np.exp(-t/.03) + .3 * f_(nz(.12), 1800, 'low') * np.exp(-t/.012), .6)
t = tt(.2); save('sfx/thock.wav', np.sin(2*np.pi*(260*np.exp(-t*22)+150)*t) * np.exp(-t/.045) + .3 * f_(nz(.2), 3000, 'low') * np.exp(-t/.008), .75)
t = tt(.05); save('sfx/tick.wav', f_(nz(.05), 2500, 'high') * np.exp(-t/.004) + .6 * np.sin(2*np.pi*1500*t) * np.exp(-t/.008), .55)
x = np.zeros(int(1.4 * SR))
for i, n in enumerate([72, 76, 79, 84]): k = kal(n, 1.0); j = int(i * .07 * SR); x[j:j + len(k)] += k
save('sfx/chime_up.wav', x, .6)

t = tt(.16); save('sfx/snap.wav', f_(nz(.16), [1800, 7000], 'band') * (np.exp(-t/.006) + .5 * np.exp(-np.abs(t - .022)/.004)) + .7 * np.sin(2*np.pi*(420*np.exp(-t*30)+190)*t) * np.exp(-t/.028), .7)   # a chocolate square breaks off
t = tt(.5); save('sfx/coin.wav', (np.sin(2*np.pi*2349*t) + .6*np.sin(2*np.pi*3520*t) + .3*np.sin(2*np.pi*5274*t)) * np.exp(-t/.09) * np.minimum(1, t/.002) + .25 * f_(nz(.5), 4000, 'high') * np.exp(-t/.004), .45)
