# Synth score for the demo: drone, dhol hits, bell, wind. python sound.py out.wav cut0,cut1,... total
import numpy as np, sys, wave
from numpy import pi
sr = 48000; cuts = [float(x) for x in sys.argv[2].split(',')]; T = float(sys.argv[3]); N = int(T*sr); t = np.arange(N)/sr; rng = np.random.default_rng(3)
TI, BL = cuts[-1], cuts[-2]; DV = cuts[-4] if len(cuts) > 7 else cuts[-3]  # title, blessing, goddess
mix = np.zeros((N, 2))
def put(x, at, g=1, pan=0):
    i = int(at*sr)
    if i >= N: return
    x = x[:N-i]; mix[i:i+len(x), 0] += x*g*(1-pan*.5); mix[i:i+len(x), 1] += x*g*(1+pan*.5)
def lp(x, a):
    k = np.exp(-np.arange(int(5/a))*a); k /= k.sum(); m = len(x)+len(k); return np.fft.irfft(np.fft.rfft(x, m)*np.fft.rfft(k, m), m)[:len(x)]
def dhol(big=1):
    d = np.arange(int(.9*sr))/sr; f = 52+75*np.exp(-d*26)
    return (np.sin(2*pi*np.cumsum(f)/sr)*np.exp(-d*5.5)+.25*lp(rng.normal(size=len(d)), .12)*np.exp(-d*32))*big
def tick():
    d = np.arange(int(.16*sr))/sr; return np.sin(2*pi*(330+240*np.exp(-d*60))*d)*np.exp(-d*30)*.5
def bell(f, L=3.5):
    d = np.arange(int(L*sr))/sr; return sum(a*np.sin(2*pi*f*m*d)*np.exp(-d*k) for m, a, k in ((1, .5, 1.1), (2.01, .35, 1.7), (2.76, .3, 2.4), (5.4, .15, 5)))
def whoosh(L=.7):
    n = int(L*sr); x = rng.normal(size=n); e = np.sin(np.linspace(0, pi, n))**2; return (lp(x, .05)-lp(x, .008))*e*2.5
drone = np.zeros(N)
for f, g in ((73.42, .5), (110, .3), (146.83, .25), (220, .1)): drone += g*np.sin(2*pi*f*t+.6*np.sin(2*pi*.13*t+f))
sw = np.interp(t, [0, 1, DV, BL, TI, T-1, T], [.3, .6, 1, .55, .9, .7, 0]); d = drone*sw*.16; mix += np.stack([d, d], 1)
for c in cuts[1:]: put(whoosh(), c-.45, .55, rng.uniform(-.6, .6)); put(dhol(), c, .8)
b = 60/112/2; x = cuts[1]; k = 0
while x < BL-.1:
    if k % 8 in (0, 3, 6): put(dhol(), x, .5)
    elif k % 2 == 0 or x > cuts[3]: put(tick(), x, .28, .4*(-1)**k)
    x += b; k += 1
n = np.arange(int(1.2*sr))/sr; eng = np.sign(np.sin(2*pi*np.cumsum(70+45*n)/sr))*np.hanning(len(n)); put(lp(eng, .05), .1, .3, -.3)
put(bell(587.33), cuts[1], .3); put(bell(440), DV, .4); put(bell(587.33), TI+.05, .5); put(bell(880), TI+.45, .28)
for i, f in enumerate((293.66, 349.23, 440, 392, 440)): 
    q = np.arange(int(.9*sr))/sr; put(np.sin(2*pi*f*q+3*np.sin(2*pi*5.2*q)*.12)*np.hanning(len(q)), BL+.15+i*.48, .14)
mix = np.tanh(mix*1.1); mix *= .89/np.abs(mix).max(); mix[-int(.4*sr):] *= np.linspace(1, 0, int(.4*sr))[:, None]
w = wave.open(sys.argv[1], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
