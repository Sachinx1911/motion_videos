"""Silent-film sound for समय Pay Ep 1: synthesized score + SFX, cued from site/timeline.js. Out: out/mix.wav"""
import json, re, os, wave, subprocess, numpy as np
from scipy.signal import butter, sosfilt
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SFXDIR = os.path.join(ROOT, '..', '..', 'motion_videos', 'SRS Dwell', 'Reels', 'sfx')
SR = 44100; RNG = np.random.default_rng(9)
tl = json.loads(re.search(r'window\.TL=(\{.*\});', open(os.path.join(ROOT, 'site', 'timeline.js'), encoding='utf-8').read(), re.S).group(1))
t = 0; ST = {}
for i, s in enumerate(tl['shots']): ST.setdefault(s['id'], t); ST[f"#{i}"] = t; t += s['d']
DUR = t; N = int((DUR + 1) * SR)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def noise(d): return RNG.standard_normal(int(d * SR))
def tt(d): return np.arange(int(d * SR)) / SR
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def wav(name):
    w = wave.open(os.path.join(SFXDIR, name + '.wav'), 'rb'); n = w.getnframes(); ch = w.getnchannels(); sr = w.getframerate()
    x = np.frombuffer(w.readframes(n), '<i2').astype(float) / 32768; w.close()
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    if sr != SR: x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
    return x
mus = np.zeros(N); fx = np.zeros(N); amb = np.zeros(N)
def add(buf, at, x, g=1.0):
    i = int(at * SR); j = min(N, i + len(x))
    if i < N: buf[i:j] += g * x[:j - i]
# ---------- instruments ----------
def piano(m, d=2.5, v=1.0):
    x = tt(d); f = mtof(m)
    y = sum(a * np.sin(2 * np.pi * f * k * x) * np.exp(-x * (1.2 + k * .9)) for k, a in [(1, 1), (2, .35), (3, .12), (4, .05)])
    return v * .22 * y * np.minimum(1, x / .005)
def pad(ms, d, v=1.0, att=1.5):
    x = tt(d); env = np.minimum(1, x / att) * np.minimum(1, (d - x) / att).clip(0)
    y = sum(np.sin(2 * np.pi * mtof(m) * x) + .5 * np.sin(2 * np.pi * mtof(m) * 1.003 * x) + .25 * np.sin(2 * np.pi * mtof(m + 12) * x) for m in ms)
    return v * .05 * lp(y, 1800) * env
def heart(): x = tt(.5); b = lambda: np.sin(2 * np.pi * 50 * x) * np.exp(-x * 18); y = b(); z = np.zeros(len(x)); o = int(.18 * SR); z[o:] = .7 * b()[:len(x) - o]; return .9 * (y + z)
def tick(): x = tt(.05); return .5 * hp(noise(.05), 2500) * np.exp(-x / .006)
def knock(): x = tt(.25); return .9 * lp(noise(.25), 400) * np.exp(-x / .03) + .5 * np.sin(2 * np.pi * 110 * x) * np.exp(-x / .05)
def click(): x = tt(.08); return .6 * hp(noise(.08), 1500) * np.exp(-x / .01) + .4 * np.sin(2 * np.pi * 1200 * x) * np.exp(-x / .015)
def ding(): x = tt(1.2); return .4 * (np.sin(2 * np.pi * 1568 * x) * np.exp(-x / .4) + .5 * np.sin(2 * np.pi * 2352 * x) * np.exp(-x / .3))
def beep(): x = tt(.15); return .3 * np.sin(2 * np.pi * 2000 * x) * (x < .12)
def glitch(): d = .35; x = tt(d); return .4 * np.sign(np.sin(2 * np.pi * 90 * x)) * hp(noise(d), 800) * (RNG.random(len(x)) > .5) * np.exp(-x / .15)
def buzz(): x = tt(.6); return .35 * np.sin(2 * np.pi * 160 * x) * (np.sin(2 * np.pi * 9 * x) > 0)
def shutter(): d = 1.6; x = tt(d); r = (np.sin(2 * np.pi * 22 * x) > .6).astype(float); return .5 * bp(noise(d), 600, 4000) * (r * .8 + .2) * np.exp(-x / .9)
def rain(d): return .25 * lp(hp(noise(d), 400), 6000)
def street(d): return .06 * lp(noise(d), 900)
def riser(d): x = tt(d); return .25 * bp(noise(d), 400, 6000) * (x / d) ** 2
# ---------- score ----------
A = 57  # A3
prog = [[A, A + 3, A + 7], [A - 4, A, A + 3], [A - 9, A - 5, A - 2], [A - 2, A + 2, A + 5]]  # Am F C G
def arp(t0, t1, bpm=72, v=.8, oct=12):
    beat = 60 / bpm; k = 0; t = t0
    while t < t1 - .2:
        ch = prog[(k // 8) % 4]; m = ch[[0, 1, 2, 1][k % 4]] + oct
        add(mus, t, piano(m, 2.2, v * (1 if k % 4 == 0 else .7)))
        if k % 8 == 0: add(mus, t, pad(ch, min(8 * beat + 1.5, t1 - t + 1.5), .9))
        k += 1; t += beat / 2
arp(0, ST['ui_install'] + 5, 72, .8)                       # act 1-2: soft, curious
arp(ST['s07'], ST['blink'], 80, .55)                       # tapri
add(mus, ST['blink'], pad([A - 12, A - 11], 20, 1.2, 2))    # after first blink: uneasy drone
arp(ST['s15'], ST['s17'] + 2, 84, .45, 0)                  # rent: low pulse
i2 = [k for k, s in enumerate(tl['shots']) if s['id'] == 'blink'][1]; b2 = ST[f'#{i2}']
add(mus, b2 + .4, pad([A - 12, A - 9], 11, 1.0, 1))
add(amb, b2 + .35, rain(ST['s23'] - b2 - .35), 1.0)        # rain: wake-up to auto
for k in range(int((ST['s24'] - ST['s21']) / .5)): add(fx, ST['s21'] + k * .5, heart(), .8)  # running: 120 bpm heart
arp(ST['s21'], ST['s24'], 120, .4, -12)
for m, dt in [(A + 12, 0), (A + 15, 1.2), (A + 19, 2.4), (A + 17, 3.4)]: add(mus, ST['s24'] + dt, piano(m, 3, .9))  # maa: tender
add(mus, ST['s24'], pad(prog[1], 8.5, 1))
add(mus, ST['ui_confirm'], pad([A - 12, A - 11, A - 5], 15, 1.3, 2))
for k in range(int((ST['s30'] - ST['s28']) / .75)): add(fx, ST['s28'] + k * .75, heart(), .9)
add(fx, ST['ui_transfer'] + .2, riser(3.8), 1.0)
for m in [A + 24, A + 27]: add(mus, ST['ui_maa'] + .6, pad([m], 6.4, .5, 1))
add(fx, ST['s30'], wav('impact_bass'), 1.2)
for m, dt in [(A, 0), (A + 7, .6), (A + 12, 1.2)]: add(mus, ST['end'] + .4 + dt, piano(m, 4, .8))
# ---------- sfx ----------
E = lambda k, dt=0: ST[k] + dt
add(amb, E('s01'), .05 * lp(noise(4.5), 500))
add(fx, E('ui_sms', .4), ding()); add(fx, E('s04', .3), buzz(), .6)
add(fx, E('ui_install', .1), wav('pop_ui')); add(fx, E('ui_install', 1.6), wav('chime_magic'))
add(amb, E('s07'), street(ST['blink'] - ST['s07']))
add(fx, E('s08', 1.2), beep()); add(fx, E('ui_pay', 1.0), click()); add(fx, E('ui_pay', 2.1), click())
add(fx, E('ui_pay', 2.6), wav('chime_rise')); add(fx, E('ui_pay', 4.1), wav('pop_ui'))
add(fx, E('blink'), wav('whoosh_deep'), 1.2)
for k in range(int((ST['ui_clock'] - ST['s10']) / 1.0)): add(fx, E('s10', .3 + k), tick())
add(fx, E('s11', .2), shutter())
add(fx, E('ui_clock', 1.4), glitch())
for k in range(3): add(fx, E('ui_balance', 4.2 + k), tick(), .8)
add(fx, E('ui_balance', 3.4), wav('pop_ui'), .6)
for dt in [.3, .55, 1.3, 1.55]: add(fx, E('s15', dt), knock())
add(fx, E('ui_rent', .1), ding()); add(fx, E('ui_rent', 1.8), wav('pop_ui'))
add(fx, E('s17', .4), click()); add(fx, b2, wav('whoosh_deep'), 1.2)
add(fx, E('ui_missed', .3), buzz()); add(fx, E('ui_missed', 1.9), buzz())
for dt in [0, .3, .6]: add(fx, E('ui_msg', dt), wav('pop_ui'), .6)
add(fx, E('ui_msg', 1.15), wav('impact_bass'), .9)
add(fx, E('ui_bank', .1), ding()); add(fx, E('ui_bank', 1.5), wav('impact_bass'), .7)
add(fx, E('ui_confirm'), glitch()); add(fx, E('ui_confirm', 4.3), wav('impact_bass'), .8)
add(fx, E('ui_maa', .6), wav('whoosh_deep'), .8)
add(fx, E('end', .3), wav('impact_bass'), .6)
# ---------- mix ----------
vo = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'voice.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
vo = np.frombuffer(vo, np.float32).astype(float); vo = np.concatenate([vo, np.zeros(max(0, N - len(vo)))])[:N]
vo /= np.percentile(np.abs(vo), 99.9) / .7
env = np.convolve(np.abs(vo), np.ones(4410) / 4410, 'same'); duck = 1 - .5 * np.clip(env * 10, 0, 1)
mix = vo + (mus * .45 + fx * .35 + amb * .4) * duck
g = np.ones(N); i = int(ST['s30'] * SR) + int(1.2 * SR); j = int(ST['end'] * SR)   # silence after the hit
g[i:j] = np.linspace(1, .05, j - i); mix *= g
mix /= np.percentile(np.abs(mix), 99.9) / .7
th = .85; a = np.abs(mix); o = a > th; mix[o] = np.sign(mix[o]) * (th + (1 - th) * np.tanh((a[o] - th) / (1 - th)))
fade = np.ones(N); f = int(1.5 * SR); fade[-f:] = np.linspace(1, 0, f); mix *= fade
mix = mix[:int(DUR * SR)]
os.makedirs(os.path.join(ROOT, 'out'), exist_ok=True)
raw = os.path.join(ROOT, 'out', 'mix.f32'); np.stack([mix, mix], 1).astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '44100', os.path.join(ROOT, 'out', 'mix.wav')])
os.remove(raw); print('ok', round(DUR, 2))
