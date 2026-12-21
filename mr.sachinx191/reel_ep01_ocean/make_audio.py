"""ep01 sound pieces (look.md Sound): music.wav = cinematic ambient underwater bed (whole reel, swell on the end card),
sfx/splash.wav (dive + water wipe), sfx/sub.wav (low sub-hit on key beats). All synthesized here, no downloads.
tools/audio.py picks up a reel's own music.wav and sfx/<name>.wav. Levels are set against the trimmed voice:
bed about -18 dB under the voice before ducking, about -6 dB on the end card (reference: music alone ~ -14 LUFS).
Run in the reel folder after the voice trim (needs vo_t.f32):  python3 make_audio.py
"""
import numpy as np, wave, os
from scipy.signal import butter, sosfilt
SR = 44100; END = 56.5; N = int(END * SR); R = np.random.default_rng(19)
T_DARK, T_LEARN, T_END = 5.4, 22.2, 52.25   # trench starts, water wipe into the bright zone, end card
t = np.arange(N) / SR
lp = lambda x, f: sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
hp = lambda x, f: sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
def ramp(pts):  # piecewise-linear envelope over the whole reel
    xs, ys = zip(*pts); return np.interp(t, xs, ys)
def save(path, x, peak=.9):
    x = x / (np.abs(x).max() + 1e-9) * peak if peak else x
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()

# ---- pad: Dm(add9) Bbmaj7 F C(add9), 4 s each, slow crossfades; dark and bright filter versions mixed by section ----
prog = [[50, 57, 62, 64, 65], [46, 53, 57, 62, 65], [41, 53, 57, 60, 64], [48, 55, 60, 62, 67]]
BAR = 4.0; pad = np.zeros(N); sub = np.zeros(N)
for b in range(int(END / BAR) + 2):
    i0 = int((b * BAR - .8) * SR); L = int((BAR + 1.6) * SR)
    a, z = max(0, i0), min(N, i0 + L)
    if a >= z: continue
    seg = (np.arange(a, z) - i0) / SR
    env = np.minimum(1, seg / 1.2) * np.minimum(1, (BAR + 1.6 - seg) / 1.2)
    ch = prog[b % 4]
    for n in ch:
        for det in (-.004, .004):
            ph = 2 * np.pi * mtof(n) * (1 + det) * seg + R.uniform(0, 6)
            pad[a:z] += env * (2 * ((ph / (2 * np.pi)) % 1) - 1) * .12
    sub[a:z] += env * np.sin(2 * np.pi * mtof(ch[0] - 12) * seg) * .5
dark, bright = lp(lp(pad, 480), 480), lp(pad, 2200)
mixb = ramp([(0, 1), (T_DARK - .5, 1), (T_DARK + .8, 0), (T_LEARN, 0), (T_LEARN + 1.2, .75), (T_END, .8), (T_END + 1, 1), (END, 1)])
pad = dark * (1 - mixb) + bright * mixb
pad *= 1 + .18 * np.sin(2 * np.pi * t / 7.3)          # slow swell, like moving water
# ---- ocean rumble: brown noise, low-passed, slow surges ----
br = np.cumsum(R.standard_normal(N)); br = hp(br, 20); br = lp(br, 320); br /= np.abs(br).max()
ocean = br * (.55 + .45 * np.sin(2 * np.pi * t / 5.1 + 1)) * ramp([(0, .5), (T_DARK, .9), (T_LEARN, .9), (T_LEARN + 1, .55), (END, .6)])
# ---- sparkle plinks (D minor pentatonic, high, with echo) on the surface and in the bright zone ----
pl = np.zeros(N); notes = [74, 77, 79, 81, 84, 86, 89]; tt = .4
while tt < END - 1:
    if tt < T_DARK or tt > T_LEARN + .6:
        j = int(tt * SR); d = np.arange(min(int(2.5 * SR), N - j)) / SR; f = mtof(notes[R.integers(len(notes))])
        pl[j:j + len(d)] += (np.sin(2 * np.pi * f * d) + .3 * np.sin(2 * np.pi * 2.01 * f * d)) * np.exp(-d / .5) * R.uniform(.5, 1)
    tt += R.uniform(.9, 1.9)
ec = pl.copy(); D = int(.33 * SR)
for k in range(1, 5): ec[D * k:] += pl[:-D * k] * .38 ** k
pl = lp(ec, 6000)
# ---- heartbeat in the dark part (danger), soft pulse in the learning part ----
pulse = np.zeros(N)
def thump(t0, g, f0=70):
    j = int(t0 * SR); d = np.arange(min(int(.45 * SR), N - j)) / SR
    pulse[j:j + len(d)] += g * np.sin(2 * np.pi * np.cumsum(f0 * np.exp(-d * 9) + 38) / SR) * np.exp(-d / .14)
b = 8.4
while b < T_LEARN - .3: thump(b, 1); thump(b + .28, .6); b += 1.05
b = T_LEARN + 2.6
while b < T_END - .4: thump(b, .42, 60); b += 60 / 88
# ---- riser into the end card ----
n2 = int(1.6 * SR); j = int((T_END - 1.6) * SR); ris = np.zeros(N)
x = R.standard_normal(n2); seg = 2048; y = np.zeros(n2)
for i in range(0, n2, seg):
    p = i / n2; f = 300 * (5000 / 300) ** p; y[i:i + seg] = bp(x[i:i + seg], f * .7, min(18000, f * 1.4))
ris[j:j + n2] = y * np.linspace(0, 1, n2) ** 2
# ---- mix + section levels ----
mus = pad * 1.0 + sub * .9 + ocean * .35 + pl * .1 + pulse * .55 + ris * .25
mus = lp(mus, 9000)
level = ramp([(0, 0), (.25, .9), (T_DARK, .9), (T_DARK + 1, .8), (T_LEARN, .8), (T_LEARN + .8, 1), (T_END - .3, 1), (T_END + .6, 6.5), (END - 1.1, 6.5), (END, 0)])
mus *= level
# level against the trimmed voice
vo = np.fromfile('vo_t.f32', np.float32).astype(np.float64)
vr = np.sqrt((vo[np.abs(vo) > .02] ** 2).mean())
body = mus[int(T_LEARN * SR):int(T_END * SR)]; mr = np.sqrt((body ** 2).mean())
mus *= (vr * 10 ** (-18 / 20)) / mr
print('voice rms %.4f  bed rms %.4f  end rms %.4f  peak %.3f' % (vr, np.sqrt((mus[int(T_LEARN*SR):int(T_END*SR)]**2).mean()), np.sqrt((mus[int((T_END+1)*SR):int((END-1.2)*SR)]**2).mean()), np.abs(mus).max()))
save('music.wav', mus, peak=None)

# ---- SFX ----
os.makedirs('sfx', exist_ok=True)
n = int(1.3 * SR); d = np.arange(n) / SR
crash = hp(R.standard_normal(n), 900) * np.exp(-d / .16) * np.minimum(1, d / .004)
body = lp(R.standard_normal(n), 900) * np.exp(-d / .3) * .8
thud = np.sin(2 * np.pi * np.cumsum(110 * np.exp(-d * 12) + 45) / SR) * np.exp(-d / .18) * .9
bub = np.zeros(n)
for k in range(26):
    j = int(R.uniform(.05, 1.0) * SR); m = int(.05 * SR); q = np.arange(m) / SR; f0 = R.uniform(350, 900)
    seg = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 3 * q / .05)) / SR) * np.exp(-q / .015) * R.uniform(.2, .5)
    bub[j:j + m] += seg[:max(0, min(m, n - j))]
save('sfx/splash.wav', crash + body + thud + bub)
n = int(1.6 * SR); d = np.arange(n) / SR
s = np.sin(2 * np.pi * np.cumsum(92 * np.exp(-d * 7) + 40) / SR) * np.exp(-d / .55)
s = np.tanh(2.2 * s) + .25 * lp(R.standard_normal(n), 400) * np.exp(-d / .12)
save('sfx/sub.wav', s, .95)
print('music.wav, sfx/splash.wav, sfx/sub.wav')
