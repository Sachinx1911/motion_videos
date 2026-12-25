# Builds out/mix.wav: the voice (cut only at its own pauses, never sped up) + a fully synthesized battle sound.
# No samples from the references or the web: every sound below is made here with numpy, so it is ours.
# Run from the reel folder: python3 research/make_audio.py
import numpy as np, subprocess, wave
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR = 44100; DUR = 59.5; N = int(SR*DUR); R = np.random.default_rng(1660)

# ---- cue sheet, real seconds (same numbers as PH / WARP / BOOM in site/main.js) ----
VOICE = [  # (from, to, starts at) in vo.mp3 seconds, cuts sit in the silent gaps
    (0.00, 7.20, 0.12), (7.50, 14.50, 7.22), (14.65, 21.05, 14.76),
    (21.18, 22.00, 39.76), (22.04, 23.85, 43.59), (23.95, 25.40, 45.70),
    (25.48, 26.92, 51.92), (27.02, 29.80, 54.27)]
BOOM = [(42.4, 1.0), (43.1, .75), (45.35, .5)]
ATTACK = [(22.4, 28.7, 118), (28.7, 34.0, 128), (34.0, 39.4, 140)]   # dhol-tasha, faster each time
FALL = 51.5

sos = lambda lo, hi, o=2: butter(o, [lo, hi], 'band', fs=SR, output='sos')
bp = lambda x, lo, hi, o=2: sosfilt(sos(lo, hi, o), x)
lp = lambda x, f, o=2: sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
hp = lambda x, f, o=2: sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
T = lambda d: np.arange(int(d*SR))/SR
noise = lambda d: R.standard_normal(int(d*SR))
tt = np.arange(N)/SR
def curve(*pts): return np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])
def bus(): return np.zeros((N, 2))
def put(b, t, x, g=1., pan=0.):
    i = int(t*SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, N-i)]; a = (pan+1)*np.pi/4
    b[i:i+len(x), 0] += x*g*np.cos(a); b[i:i+len(x), 1] += x*g*np.sin(a)
def norm(x): return x/(np.abs(x).max()+1e-9)
def room(b, d, wet, lo=200, hi=5000):   # valley echo: decaying noise tail
    out = b.copy()
    for c in (0, 1):
        n = int(d*SR); ir = R.standard_normal(n)*np.exp(-np.arange(n)/SR/(d/5)); ir = bp(ir, lo, hi); ir /= np.sqrt((ir**2).sum())
        out[:, c] += wet*fftconvolve(b[:, c], ir)[:N]
    return out

# ---- rain and far thunder ----
rain = bus()
for c in (0, 1):
    x = R.standard_normal(N); rain[:, c] = .55*bp(x, 900, 7000, 1) + .5*lp(R.standard_normal(N), 380) + .12*hp(x, 7000)
for _ in range(2600):
    f = R.uniform(1500, 5200); t = T(.02); put(rain, R.uniform(0, DUR-.1), np.sin(2*np.pi*f*t)*np.exp(-t/.004), R.uniform(.1, .7), R.uniform(-1, 1))
rain *= (curve((0,1),(7,1),(7.4,1.25),(14,1.25),(15,.85),(22,.7),(39.2,.6),(39.7,1.15),(48,.9),(54,1.05),(57.5,1),(59.5,.0)))[:, None]
thunder = bus()
for t0, g, p in [(7.35, 1, -.3), (11.6, .55, .5), (48.2, .5, .2)]:
    d = 3.6; t = T(d); x = lp(noise(d), 130, 3)*(np.exp(-t/1.1)*(1 - np.exp(-t/.07)))*(1 + .6*np.interp(t, np.linspace(0, d, 26), R.uniform(-1, 1, 26))); put(thunder, t0, norm(x), g, p)

# ---- drums ----
def dhol(acc=1.):    # bass skin: falling pitch + stick
    t = T(.55); f = 62 + 60*np.exp(-t/.028); x = np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.17) + .35*np.sin(2*np.pi*np.cumsum(f*1.59)/SR)*np.exp(-t/.07)
    return np.tanh(1.5*(x + .5*bp(noise(.55), 300, 1800)*np.exp(-t/.012)))*acc
def tilli():         # thin side of the dhol
    t = T(.16); return (.7*np.sin(2*np.pi*318*t) + .4*np.sin(2*np.pi*507*t))*np.exp(-t/.035) + .7*bp(noise(.16), 1200, 5200)*np.exp(-t/.012)
def tasha():         # tight metal kettle drum
    t = T(.12); return .55*np.sin(2*np.pi*760*t)*np.exp(-t/.02) + .35*np.sin(2*np.pi*1230*t)*np.exp(-t/.014) + bp(noise(.12), 1800, 8500)*np.exp(-t/.022)
drums = bus()
#        1 e & a 2 e & a 3 e & a 4 e & a
DHOL  = "X..x..X...X.x..."
TILLI = "..x...x...x...xx"
TASHA = "X.xxX.xxX.xxXxxx"
def groove(a, b, bpm, layers, g0=1., g1=1.):
    st = 60/bpm/4; k = 0; t = a
    while t < b - .02:
        g = g0 + (g1-g0)*(t-a)/(b-a); s = k % 16
        for pl in range(layers):
            j = R.normal(0, .006) if pl else 0; p = [0, -.5, .5, -.8, .8][pl]
            if DHOL[s] != '.': put(drums, t+j, dhol(), g*(1 if DHOL[s] == 'X' else .6)*(1 if pl == 0 else .42), p*.6)
            if TILLI[s] != '.': put(drums, t+j, tilli(), .26*g*(1 if pl == 0 else .55), p)
            if pl < 3 and TASHA[s] != '.': put(drums, t+j, tasha(), .20*g*(1 if TASHA[s] == 'X' else .6)*R.uniform(.8, 1.1), [.35, -.6, .75][pl])
        k += 1; t += st
def roll(a, b, g):   # tasha roll, growing
    t = a
    while t < b: put(drums, t, tasha(), g*(.15 + .85*(t-a)/(b-a))*R.uniform(.8, 1.1), R.uniform(-.5, .5)); t += .047
for t in np.arange(16.9, 20.8, .984): put(drums, t, dhol(), .34)          # slow heartbeat under the promise
roll(20.9, 22.35, .3)
for q, (a, b, bpm) in enumerate(ATTACK): groove(a, b - (.55 if q < 2 else 0), bpm, 2+q, .82+.06*q, .95+.05*q); (q < 2 and roll(b-.55, b, .34))
drums *= (tt < 39.4 + .25)[:, None]                                         # full stop
put(drums, 39.4, dhol(), 1.25)
for t, g in [(48.0, .8), (49.2, .8), (50.4, .85)]: put(drums, t, dhol(), g)
drums = room(drums, 1.0, .22)
low = bus(); t = T(3); put(low, FALL, np.sin(2*np.pi*np.cumsum(41+26*np.exp(-t/.05))/SR)*np.exp(-t/.75), 1); put(low, FALL, lp(noise(1.5), 220)*np.exp(-T(1.5)/.2), 2.0)

# ---- horses, steel, shouting ----
batt = bus()
for _ in range(1500):   # hooves: first assault, and some before it as they start to move
    u = R.beta(1.6, 1.8); t0 = 21.4 + 6.6*u; d = .07; t = T(d); put(batt, t0, bp(noise(d), 130, R.uniform(500, 900))*np.exp(-t/.016), R.uniform(.15, .75), R.uniform(-1, 1))
def steel():
    d = R.uniform(.25, .6); t = T(d); f0 = R.uniform(1500, 3100); x = sum(np.sin(2*np.pi*f0*m*t + R.uniform(0, 6))*np.exp(-t/(d/4/m**.6))/m for m in (1, 1.47, 2.09, 2.76)); return x + .8*hp(noise(d), 3500)*np.exp(-t/.006)
for a, b, n, g in [(23.6, 28.4, 50, .8), (29.3, 33.8, 60, .9), (34.5, 39.4, 90, 1), (48.6, 53.2, 55, .7)]:
    for t0 in R.uniform(a, b, n): put(batt, t0, steel(), g*R.uniform(.05, .22), R.uniform(-.9, .9))
def shout(d, vowel):   # one man: buzzing voice through two vowel resonances
    t = T(d); f0 = R.uniform(120, 215); f = f0*(1 + .22*np.sin(np.pi*np.minimum(1, t/d*1.15)) + .012*np.cumsum(R.standard_normal(len(t)))/np.sqrt(SR)*3)
    ph = np.cumsum(f)/SR; x = 2*(ph % 1) - 1 + .25*R.standard_normal(len(t)); F = {'a': (760, 1250), 'o': (480, 900), 'e': (520, 1850)}[vowel]
    y = bp(x, F[0]*.86, F[0]*1.14, 1) + .6*bp(x, F[1]*.9, F[1]*1.1, 1) + .18*bp(x, 2400, 3100, 1); return y*np.sin(np.pi*np.minimum(1, t/d))**.55
crowd = bus()
def yell(a, b, n, g):
    for t0 in R.uniform(a, b, n): d = R.uniform(.45, 1.3); put(crowd, t0, shout(d, R.choice(list('aaoe'))), g*R.uniform(.3, 1), R.uniform(-1, 1))
yell(21.6, 28.6, 110, .75); yell(22.3, 23.3, 50, .9); yell(28.7, 33.9, 100, .75); yell(28.7, 29.6, 45, .9); yell(34, 38.9, 140, .85); yell(34, 35, 60, 1); yell(48.2, 52.4, 70, .6)
crowd = room(lp(crowd.T, 3600).T, 1.6, .9, 250, 3000)
crowd *= curve((0,1),(39.2,1),(39.9,.0),(47.5,0),(48.2,1),(51.5,.9),(53.8,0),(59.5,0))[:, None]
batt = room(batt, .8, .25)*curve((0,1),(39.35,1),(39.7,0),(48,0),(48.4,1),(51.6,.8),(53.6,0),(59.5,0))[:, None]

# ---- guns from the fort, rolling through the valley ----
gun = bus()
for t0, g in BOOM:
    d = 3.; t = T(d); x = 1.2*np.sin(2*np.pi*np.cumsum(36+70*np.exp(-t/.05))/SR)*np.exp(-t/.42) + 1.4*lp(noise(d), 700)*np.exp(-t/.09) + .5*bp(noise(d), 600, 3500)*np.exp(-t/.03) + 1.1*lp(noise(d), 160)*np.exp(-t/.7)
    put(gun, t0, np.tanh(1.6*x), g)
    for e, q, p in [(.42, .22, -.7), (.8, .13, .7), (1.35, .08, -.4)]: put(gun, t0+e, lp(np.tanh(x), 420), g*q*1.6, p)
gun = room(gun, 3.2, .5, 60, 900)

# ---- tutari (curved horn): one call for the arrival, soft drone under it ----
def horn(notes, g=1.):
    d = notes[-1][0]; t = T(d); f = np.interp(t, [n[0] for n in notes], [n[1] for n in notes]); f = f*(1 + .006*np.sin(2*np.pi*5.2*t)*np.minimum(1, t/.8)); ph = 2*np.pi*np.cumsum(f)/SR
    e = np.minimum(1, t/.09)*np.minimum(1, (d-t)/.35); x = sum(np.sin(k*ph)*np.exp(-k*(.42 - .24*e))/k**.35 for k in range(1, 12)); return norm(bp(x, 180, 4200, 1)*e)*g
tut = bus(); G, C5, D5, G5 = 293.7, 392., 440., 587.3
call = [(0, G*.94), (.08, G), (.45, G), (.53, D5), (.85, D5), (.95, G5*.98), (1.05, G5), (1.95, G5), (2.3, G5*.96)]
put(tut, 57.0, horn(call), .8, -.25); put(tut, 57.02, horn([(a, b*1.004) for a, b in call]), .55, .35); tut = room(tut, 2.6, .55, 250, 4000)
pad = bus(); t = T(6.4); put(pad, 53.1, lp(sum(np.sin(2*np.pi*f*t + p)*a for f, a, p in [(73.4, 1, 0), (110.2, .7, 1), (146.8, .5, 2), (220.6, .22, 3)]), 700)*np.minimum(1, t/2.2)*np.minimum(1, (6.4-t)/1.2), 1)
wind = bus()
for a, d, g in [(6.55, 1.5, 1), (13.85, 1.4, .9), (40.0, 1.5, .8), (41.3, 1.1, .7), (46.8, 1.2, .8)]:
    t = T(d); put(wind, a, bp(noise(d), 220, 1300, 1)*np.sin(np.pi*t/d)**2, g)
hit = bus(); t = T(1.2); put(hit, 0, np.sin(2*np.pi*np.cumsum(48+50*np.exp(-t/.04))/SR)*np.exp(-t/.35), 1)

# ---- voice ----
raw = subprocess.run(['ffmpeg','-v','error','-i','vo.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'], capture_output=True, check=True).stdout
vo = np.frombuffer(raw, '<f4').astype(float); voice = np.zeros(N)
for a, b, at in VOICE:
    x = vo[int(a*SR):int(b*SR)].copy(); n = int(.012*SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); i = int(at*SR); voice[i:i+len(x)] += x
voice = hp(voice, 75); voice += .16*bp(voice, 2600, 6000, 1)
env = np.sqrt(np.maximum(0, lp(voice**2, 6, 1))); duck = 1/(1 + 3.2*np.clip(env/.07, 0, 1)); rms = np.sqrt((voice[np.abs(voice) > .02]**2).mean()); voice *= .17/rms

def level(b, r):   # loudness of a bus where it is actually playing
    m = np.abs(b).max(1); e = np.sqrt((b[m > m.max()*.03]**2).mean()); return b*(r/e)
bed = level(rain, .028) + level(thunder, .06) + level(drums, .125) + level(batt, .034) + level(crowd, .05) + level(wind, .03) + level(pad, .035) + level(tut, .075)
fx = level(gun, .13) + level(low, .13) + level(hit, .10)
d3 = duck[:, None]; mix = bed*(.25 + .75*d3) + fx*(.55 + .45*d3) + voice[:, None]
mix = np.tanh(mix*1.05)/1.05; mix *= .9/np.abs(mix).max()
w = wave.open('out/mix.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
np.save('/tmp/pk_v/stems.npy', np.stack([voice, (bed*(.25+.75*d3) + fx*(.55+.45*d3)).mean(1)]).astype('f4'))
for n_, a, b in [('hook',.1,6.9),('map',7.3,14),('split',14.9,20.8),('assault1',22.4,28.7),('assault2',28.7,34),('assault3',34,39.4),('quiet',39.8,42.3),('guns',42.4,47),('break',48,51.4),('end',54.5,59)]:
    s = slice(int(a*SR), int(b*SR)); db = lambda x: 20*np.log10(np.sqrt((x**2).mean())+1e-9); print(f'{n_:9} mix {db(mix[s]):6.1f} dB')
