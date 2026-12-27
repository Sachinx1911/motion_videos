"""Music and sounds made by code (numpy only, no Blender, no downloads). See templates/music.py.
start(seconds) first, then put(sound, at_second, gain, pan), then save('music.wav').
auto(...) is what make.py sound uses: a bed, the effects noted by the scene, and the voice on top."""
import numpy as np, wave
sr = 48000; D = N = 0; L = None; rng = np.random.default_rng(2); pi = np.pi; BHOOP = [62, 64, 66, 69, 71, 74, 76, 78, 81]
def start(seconds):
    global D, N, L
    D = seconds; N = int(D*sr); L = np.zeros((N, 2))
def put(x, at, g=1, pan=0):
    i = max(0, int(at*sr)); x = x[:max(0, N-i)]; L[i:i+len(x), 0] += x*g*(1-pan*.5); L[i:i+len(x), 1] += x*g*(1+pan*.5)
def lp(x, fc):
    f = np.fft.rfft(x); w = np.fft.rfftfreq(len(x), 1/sr); return np.fft.irfft(f/(1+(w/fc)**4)**.5, len(x))
def env(x, a, r): n = len(x); return x*np.clip(np.arange(n)/(a*sr), 0, 1)*np.clip((n-np.arange(n))/(r*sr), 0, 1)
hz = lambda m: 440*2**((m-69)/12)
def pluck(m, d=1.6, b=1.):
    t = np.arange(int(d*sr))/sr; f = hz(m); return env(sum(a*np.sin(2*pi*f*k*t*(1+.0004*k*k))*np.exp(-t*(2.2+1.5*k)) for k, a in ((1, .6), (2, .35*b), (3, .22*b), (4, .12*b), (6, .06*b))), .002, .05)
def flute(m, d):
    t = np.arange(int(d*sr))/sr; v = 1+.004*np.sin(2*pi*5.2*t)*np.clip(t*2, 0, 1); p = 2*pi*np.cumsum(hz(m)*v)/sr; return env(.5*np.sin(p)+.12*np.sin(2*p)+.04*np.sin(3*p)+.03*lp(rng.normal(size=len(t)), 3000), .07, .12)
def pad(ms, d, a=.8): t = np.arange(int(d*sr))/sr; return env(sum(np.sin(2*pi*hz(m)*t*k+k)*.12/abs(k)**1.5 for m in ms for k in (.998, 1.003, 2.001)), a, min(1.4, d*.4))
def drum(g=1): t = np.arange(int(.35*sr))/sr; return g*(np.sin(2*pi*np.cumsum(95+90*np.exp(-t*40))/sr)*np.exp(-t*13)+.15*lp(rng.normal(size=len(t)), 2500)*np.exp(-t*60))
def tik(): t = np.arange(int(.08*sr))/sr; return np.sin(2*pi*820*t)*np.exp(-t*70)*.4
def wind(d): t = np.arange(int(d*sr))/sr; x = rng.normal(size=len(t)); return env((lp(x, 480)-lp(x, 130))*(.55+.45*np.sin(2*pi*.31*t+1)), .8, .8)
def rain(d): x = rng.normal(size=int(d*sr)); return env((x-lp(x, 2600))*.25, .8, 1.)
def whoosh(d=.45): t = np.arange(int(d*sr))/sr; return env(np.sin(2*pi*np.cumsum(700+900*np.sin(pi*t/d))/sr)*.18+lp(rng.normal(size=len(t)), 5000)*.10, .05, .1)
def lamp_on(m=78): t = np.arange(int(.6*sr))/sr; return env(lp(rng.normal(size=len(t)), 1300)*np.exp(-t*8)*np.clip(t*30, 0, 1), .005, .05)*.9+pluck(m, .6)*.5
def heartbeat(t0, t1, g=.5):
    t = t0
    while t < t1: put(drum(.6), t, g); put(drum(.6), t+.17, g*.8); t += .75
N_ = lambda d: rng.normal(size=int(d*sr)); T_ = lambda d: np.arange(int(d*sr))/sr
def boom(d=2.4): t = T_(d); return np.tanh((lp(N_(d), 900)*np.exp(-t*5)*2.5+lp(N_(d), 120)*np.exp(-t*1.8)*9+np.sin(2*pi*np.cumsum(38+70*np.exp(-t*9))/sr)*np.exp(-t*2.6)*1.2)*1.3)*.9
def thud(): t = T_(.4); return np.sin(2*pi*np.cumsum(55+110*np.exp(-t*35))/sr)*np.exp(-t*14)*.8+lp(N_(.4), 900)*np.exp(-t*40)*.5
def pop(): t = T_(.14); return np.sin(2*pi*np.cumsum(380+900*t/.14)/sr)*np.exp(-t*26)*.5
def ping(): t = T_(1.1); return (np.sin(2*pi*1180*t)+.3*np.sin(2*pi*2360*t))*np.exp(-t*4.5)*np.clip(t*200, 0, 1)*.25
def rocket(d): return env(lp(N_(d), 700)*1.3+lp(N_(d), 110)*4, .25, .8)*.35
def sea(d): t = T_(d); return env(lp(N_(d), 1400)*(.35+.65*np.sin(pi*((t/5.5+.2) % 1))**2), .8, .8)*.7
def engine(d, rpm=1400): t = T_(d); p = (t*rpm/120) % 1; return env(np.tanh((np.exp(-p*9)*np.sin(2*pi*95*p/3)*2+lp(N_(d), 400)*np.exp(-p*6))*1.2), .15, .25)*.5
def steps(d, every=.5): x = np.zeros(int(d*sr)+sr); [x.__setitem__(slice(i, i+int(.12*sr)), x[i:i+int(.12*sr)]+lp(N_(.12), 1500)*np.exp(-T_(.12)*45)*.5) for i in (int(k*every*sr) for k in range(int(d/every)))]; return x[:int(d*sr)]
def birds(d):
    x = np.zeros(int(d*sr)); t = T_(.12)
    for a in np.arange(.2, d-.6, .85): [x.__setitem__(slice(i, i+len(t)), x[i:i+len(t)]+np.sin(2*pi*np.cumsum(3000+900*np.sin(pi*t/.12)+rng.uniform(-300, 300))/sr)*np.sin(pi*t/.12)*.12) for i in (int((a+rng.uniform(0, .3)+k*.15)*sr) for k in range(rng.integers(2, 4)))]
    return x
def riser(d=1.5): t = T_(d); return lp(N_(d), 3500)*(t/d)**2.5*.6+np.sin(2*pi*np.cumsum(180+700*(t/d)**2)/sr)*(t/d)**2*.12
EFFECTS = dict(boom=boom, thud=thud, pop=pop, ping=ping, tik=tik, whoosh=whoosh, riser=riser, drum=drum, spark=lamp_on, rocket=rocket, sea=sea, wind=wind, rain=rain, engine=engine, steps=steps, birds=birds)
LONG = ('rocket', 'sea', 'wind', 'rain', 'engine', 'steps', 'birds')
# chords, seconds a beat, notes, drum pattern
BEDS = dict(tech=([[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [45, 57, 60, 64]], .25, (0, 2, 1, 3, 2, 1), .5), tense=([[38, 50, 53, 57], [38, 50, 53, 58], [36, 48, 51, 55], [38, 50, 53, 57]], .5, (0, 1), 1.), playful=([[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]], .25, (0, 2, 3, 2, 1, 3), .5), warm=([[50, 57, 62, 66], [47, 59, 62, 66], [43, 55, 59, 62], [45, 57, 61, 64]], .4, (0, 1, 2, 3, 2, 1), 0), epic=([[38, 50, 57, 62], [46, 50, 53, 58], [41, 53, 57, 60], [36, 48, 55, 60]], .33, (0, 2, 1, 2), 1.32), calm=([[48, 55, 60, 64], [45, 52, 57, 60]], .8, (0, 2, 1, 3), 0))
def bed(kind, seconds):
    """Quiet music under a voice; the last chord rests."""
    ch, b, no, dr = BEDS[kind]; bar = max(2.4, b*8)
    for i in range(int(np.ceil(seconds/bar))):
        c = ch[i % len(ch)]; put(pad(c, bar+.8, .5), i*bar, .5)
        for k in range(int(round(bar/b))): (put(pluck(c[no[k % len(no)] % len(c)]+(12 if kind != 'tense' else 0), 1.1), i*bar+k*b, .16, .35*(-1)**k) if i*bar+k*b < seconds-1.2 else None)
        for k in range(int(round(bar/dr)) if dr else 0): (put(drum(), i*bar+k*dr, .28) if i*bar+k*dr < seconds-.8 else None)
def auto(info, voice=None, kind=None, path='sound.wav'):
    """Bed + effects of the scene + voice. The voice is always clearly on top; at most about one short effect a second."""
    global L
    d = info['end']; start(d); kind = kind or info.get('bed') or 'warm'
    if kind != 'none': bed(kind, d)
    music = L/max(1e-9, np.sqrt((L**2).mean()))*(.010 if voice is not None else .07) if kind != 'none' else L; L = np.zeros((N, 2)); last = -9
    for s in info.get('sounds', []):
        f = EFFECTS.get(s['name'])
        if not f: print('CHECK unknown sound', s['name']); continue
        g = s['gain']*(.32 if voice is not None else 1)
        if s['name'] in LONG: put(f(max(.3, min(s['dur'] or 2, d-s['t']))), s['t'], g*.30)
        elif s['t']-last >= .7 or s['name'] == 'boom': put(f(), s['t'], g*.55); last = s['t']
    x = L+music
    if voice is not None: v = np.zeros(N); m = min(N, len(voice)); v[:m] = voice[:m]; x = x+(v/max(1e-9, np.sqrt((v[np.abs(v) > .01]**2).mean() if (np.abs(v) > .01).any() else 1))*.16)[:, None]
    t = np.arange(N)/sr; x = np.tanh(x*np.interp(t, [0, .03, D-.35, D], [0, 1, 1, 0])[:, None]*1.1)*.9; f = wave.open(path, 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((x*32767).astype('<i2').tobytes()); f.close(); print(path, D, 's, bed', kind+',', len(info.get('sounds', [])), 'effects noted')
def save(path='music.wav'):
    global L
    n = int(1.2*sr); ir = rng.normal(size=(n, 2))*np.exp(-np.arange(n)/sr*4.5)[:, None]; m = N+n; w = np.fft.irfft(np.fft.rfft(L, m, 0)*np.fft.rfft(ir, m, 0), m, 0)[:N]; L += w*.16*np.abs(L).max()/max(1e-9, np.abs(w).max()); t = np.arange(N)/sr; L *= np.interp(t, [0, .03, D-.35, D], [0, 1, 1, 0])[:, None]; L = np.tanh(L/max(1e-9, np.abs(L).max())*1.8)*.86
    f = wave.open(path, 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((L*32767).astype('<i2').tobytes()); f.close(); print(path, D, 's')
