# Score and sounds made by code: plucked tune, wind, rain, thunder, lamp pops, glowing finale. python music.py
import numpy as np, json, wave
sr = 48000; J = json.load(open('times.json')); T = J['T']; D = T[-1]; N = int(D*sr); L = np.zeros((N, 2)); rng = np.random.default_rng(2); pi = np.pi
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
B = .4; pent = [62, 64, 66, 69, 71, 74, 76, 78, 81]                                         # Bhoop scale on D
def groove(t0, t1, mel, g=1, lead=False):
    i = 0; t = t0
    while t < t1-.05:
        m = mel[i % len(mel)]
        if m is not None: put(pluck(pent[m], 1.4), t, .23*g, .3*np.sin(i)); lead and i % 2 == 0 and put(flute(pent[m]+12 if pent[m] < 72 else pent[m], B*1.0), t, .13*g)
        if i % 4 == 0: put(drum(), t, .42*g); put(pluck(38 if i % 8 == 0 else 45, 1.2, .5), t, .30*g)
        if i % 2 == 1: put(tik(), t, .22*g, .5)
        if i % 8 in (3, 6): put(drum(.6), t, .3*g)
        i += 1; t += B/2
groove(0, T[3]-.2, [3, None, 4, 5, 4, 3, 2, None, 1, 2, 3, None, 2, 1, 0, None]); put(pad([50, 57, 62, 66], T[3]+.6), 0, .28)
put(pad([47, 54, 59, 62], T[4]-T[3]+.6), T[3], .34); [put(flute(m, d), T[3]+.25+a, .20) for a, m, d in ((0, 71, .7), (.7, 69, .5), (1.2, 66, 1.3))]
a, b = T[4]-.3, T[7]+.3; n = int((b-a)*sr); w = rng.normal(size=n); tt = np.arange(n)/sr; wind = (lp(w, 480)-lp(w, 130))*(.55+.45*np.sin(2*pi*.31*tt+1)); rain = w-lp(w, 2600); sh = np.interp(tt, [0, .8, T[5]-a, T[6]-a, n/sr], [0, 1, .8, .45, 0]); put(wind*sh, a, 1.0); put(rain*sh, a, .030)
for k, q in enumerate(J['bolts']):
    x = rng.normal(size=int(2.6*sr)); t = np.arange(len(x))/sr; put(lp(x, 170)*np.exp(-t*1.5)*(1+.6*np.sin(2*pi*3.1*t)), q+.06, 2.4*(1, .8, .5)[k], (-.4, .5, 0)[k]); put(lp(x, 2500)*np.exp(-t*20), q+.06, .22)
put(pad([38, 45, 50, 53], T[6]-T[4]+.5, 1.2), T[4]+.2, .40)
def out(): t = np.arange(int(.35*sr))/sr; return lp(rng.normal(size=len(t)), 1500)*np.exp(-t*14)
def on(m): t = np.arange(int(.5*sr))/sr; return env(lp(rng.normal(size=len(t)), 1300)*np.exp(-t*9)*np.clip(t*30, 0, 1), .005, .05)*.9+np.pad(pluck(m, .45)*.5, (0, max(0, len(t)-int(.45*sr))))[:len(t)]
[put(out(), q, .55, (-.6, 0, -.4, .6, .3)[i]) for i, q in enumerate(J['out'])]
for i, m in enumerate((62, 66, 69, 71, 69, 74)): put(pluck(m, 2.2), T[5]+.5+i*.62, .22)                                   # one small tune is left
put(pad([50, 57, 62, 64], T[7]-T[6]+1), T[6], .34); [put(flute(m, d), T[6]+q, .20) for q, m, d in ((.2, 66, .8), (1., 69, .6), (1.6, 71, 1.3))]
[put(on(m), q, .62) for q, m in zip(J['lit'], (74, 76, 78, 81, 86))]; [put(pluck(m, 2.), J['lit'][0]+.07*i, .16) for i, m in enumerate((74, 78, 81, 86))]
rs = np.arange(int(1.4*sr))/sr; put(env(lp(rng.normal(size=len(rs)), 3000)*(rs/1.4)**2, .01, .06), T[8]-1.4, .22)
groove(T[8], T[9], [5, 4, 5, 7, 8, 7, 5, 4, 3, 5, 7, 8, 7, 5, 4, 5], 1.15, True); put(pad([50, 57, 62, 66, 69, 74], T[9]-T[8]+1, .15), T[8], .42); [put(pluck(pent[i % 9]+12, 1.2), J['tower']+.17*i, .16, .5*(-1)**i) for i in range(10)]; put(drum(1.5), T[8], .7)
put(pad([50, 57, 62, 66, 69], D-T[9], .5), T[9], .40); [put(flute(m, d), T[9]+q, .20) for q, m, d in ((.1, 69, .7), (.8, 71, .5), (1.3, 74, 2.))]; [put(pluck(m, 2.4), T[9]+q, .22) for q, m in ((0, 50), (.1, 62), (1.3, 74), (1.4, 78), (1.5, 81))]
ck = np.zeros(N); t = np.arange(N)/sr; ck = np.sin(2*pi*4300*t)*(np.sin(2*pi*26*t) > .2)*(np.sin(2*pi*.9*t) > .3)*np.interp(t, [0, T[4]-.3, T[4], T[9], T[9]+.5, D], [1, 1, 0, 0, .8, .8])*.010; L += ck[:, None]
ir = rng.normal(size=(int(1.3*sr), 2))*np.exp(-np.arange(int(1.3*sr))/sr*4.2)[:, None]; m = N+len(ir); wet = np.fft.irfft(np.fft.rfft(L, m, 0)*np.fft.rfft(ir, m, 0), m, 0)[:N]; L += wet*.16*np.abs(L).max()/np.abs(wet).max()
L *= np.interp(t, [0, .02, D-.7, D], [0, 1, 1, 0])[:, None]; L = np.tanh(L/np.abs(L).max()*1.9)*.86
f = wave.open('music.wav', 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((L*32767).astype('<i2').tobytes()); print('music', D)
