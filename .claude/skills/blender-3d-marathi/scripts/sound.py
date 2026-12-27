"""Music and sounds made by code (numpy only, no Blender, no downloads). See templates/music.py.
start(seconds) first, then put(sound, at_second, gain, pan), then save('music.wav')."""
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
def save(path='music.wav'):
    global L
    n = int(1.2*sr); ir = rng.normal(size=(n, 2))*np.exp(-np.arange(n)/sr*4.5)[:, None]; m = N+n; w = np.fft.irfft(np.fft.rfft(L, m, 0)*np.fft.rfft(ir, m, 0), m, 0)[:N]; L += w*.16*np.abs(L).max()/max(1e-9, np.abs(w).max()); t = np.arange(N)/sr; L *= np.interp(t, [0, .03, D-.35, D], [0, 1, 1, 0])[:, None]; L = np.tanh(L/max(1e-9, np.abs(L).max())*1.8)*.86
    f = wave.open(path, 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((L*32767).astype('<i2').tobytes()); f.close(); print(path, D, 's')
