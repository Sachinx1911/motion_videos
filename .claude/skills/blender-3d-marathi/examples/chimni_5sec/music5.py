# Sound for the 5 second test. python music5.py
src = open('music.py', encoding='utf-8').read().split('B = .4;')[0].replace("times.json", "times5.json"); exec(src)
TS, TG, TB = J['TS'], J['TG'], J['TB']
def onn(m, g=1): t = np.arange(int(.6*sr))/sr; return g*(env(lp(rng.normal(size=len(t)), 1300)*np.exp(-t*8)*np.clip(t*30, 0, 1), .005, .05)*.9+pluck(m, .6)*.5)
x = rng.normal(size=N); t = np.arange(N)/sr; put((lp(x, 420)-lp(x, 120))*(.5+.4*np.sin(2*pi*.5*t+1)), 0, .30)                    # soft wind
put(pad([50, 57, 62, 64], 2.4), 0, .30); [put(pluck(m, 2.), a, .22) for a, m in ((.05, 62), (.45, 66), (.85, 69), (1.2, 71))]
s = np.arange(int((TG-TS)*sr))/sr; put(env(np.sin(2*pi*np.cumsum(700+900*np.sin(pi*s/(TG-TS)))/sr)*.18+lp(rng.normal(size=len(s)), 5000)*.10, .05, .1), TS, .8)           # the flying flame
put(onn(78), TG, .75); [put(pluck(m, 1.2), TG+.05*i, .16) for i, m in enumerate((74, 78, 81))]
put(pad([47, 54, 59], TB-TG+.1, .3), TG+.35, .34); [put(drum(.6), a, .5) for a in (2.25, 2.42, 2.65, 2.82)]                            # heartbeat while her flame is small
u = np.arange(int(.55*sr))/sr; put(env(lp(rng.normal(size=len(u)), 3500)*(u/.55)**2, .01, .02), TB-.5, .35); put(onn(86, 1.3), TB, 1.); put(drum(1.6), TB, .8); put(pad([50, 57, 62, 66, 69, 74], END_-TB if (END_ := D) else 1, .1), TB, .50)
for i, m in enumerate((74, 78, 81, 86, 83, 81, 86, 90)): put(pluck(m, 1.5), TB+.12+.2*i, .20, .4*(-1)**i); i % 2 == 0 and put(drum(.8), TB+.12+.2*i, .45)
[put(flute(m, d), TB+a, .18) for a, m, d in ((.1, 74, .45), (.55, 78, .35), (.9, 81, 1.1))]; [put(pluck(74+[0, 2, 4, 7, 9, 12, 14, 16, 19, 21][i], 1.), J['tower']+.10*i, .13) for i in range(10)]
ir = rng.normal(size=(int(1.2*sr), 2))*np.exp(-np.arange(int(1.2*sr))/sr*4.5)[:, None]; m = N+len(ir); w = np.fft.irfft(np.fft.rfft(L, m, 0)*np.fft.rfft(ir, m, 0), m, 0)[:N]; L += w*.16*np.abs(L).max()/np.abs(w).max(); L *= np.interp(t, [0, .03, D-.35, D], [0, 1, 1, 0])[:, None]; L = np.tanh(L/np.abs(L).max()*1.8)*.86
f = wave.open('music5.wav', 'wb'); f.setnchannels(2); f.setsampwidth(2); f.setframerate(sr); f.writeframes((L*32767).astype('<i2').tobytes()); print('music', D)
