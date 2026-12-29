"""Sound effects and music made by code (no files, no rights). story.json: "sound":[{"kind":"engine","hz":[44,50],"gain":.2,"at":0,"secs":3}]
kinds: engine wind hiss horn whoosh thud boom rocks birds tick rain water rumble click
       touch: knock (wood) clunk (latch, lock) clang (metal) glass tap   move: air paper creak slide   water: drop splash   electric: spark hum   feeling: chime riser
"on":"peak" = the loudest moment sits on "at" (whoosh: on the quickest moment of the move), "on":"end" = it ends there (riser). "size":1.5 bigger and deeper, .7 smaller. A shot may have "hush":[1.2,0.5] = music silent from second 1.2 for .5 s, just before the big moment.
music: {"start":"tense","turn":"06","after":"warm"} or "tense" "warm" "calm" "none" """
import wave,numpy as np
SR=48000; pi2=2*np.pi
def band(n,lo,hi,seed=0): w=np.fft.rfft(np.random.default_rng(seed).normal(0,1,n)); f=np.fft.rfftfreq(n,1/SR); w*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4); y=np.fft.irfft(w,n); return y/max(1e-9,np.abs(y).std())/3
def fade(y,a=.06,b=.10): n=np.arange(len(y)); return y*np.minimum(1,n/(a*SR))*np.minimum(1,n[::-1]/(b*SR))
ax=lambda d:np.arange(max(2,int(d*SR)))/SR
def engine(d,hz=(45,50),**k): q=ax(d); ph=pi2*np.cumsum(hz[0]+(hz[1]-hz[0])*q/d)/SR; y=sum(np.sin(ph*j+j*j)/j**.8 for j in range(1,12)); return fade(np.tanh(y*.9)*(1+.35*np.sin(ph*.5))*.5+band(len(q),60,420,int(hz[0]))*.6)
def wind(d,rise=False,seed=3,**k): n=len(ax(d)); y=band(n,200,1200,seed); return fade(y*(np.linspace(.2,1,n)**1.5 if rise else 1+.4*np.sin(pi2*.3*ax(d))),.3,.3)
def hiss(d,seed=6,**k): n=len(ax(d)); return fade(band(n,3000,9000,seed)*np.linspace(.2,1,n),.5)
def horn(d,**k): q=ax(d); return fade(np.tanh(1.6*(np.sin(pi2*311*q)+np.sin(pi2*392*q)+.5*np.sin(pi2*622*q))),.02,.06)
def whoosh(d,seed=1,**k): q=ax(d); return band(len(q),250,2400,seed)*np.sin(np.pi*q/d)**2
def thud(d,**k): q=ax(d); return np.sin(pi2*(85-120*q)*q)*np.exp(-q*22)+.3*band(len(q),900,3000,5)*np.exp(-q*60)
def boom(d,**k): q=ax(d); return np.sin(pi2*(60-26*q)*q)*np.exp(-q*5)
def rumble(d,seed=8,**k): return fade(band(len(ax(d)),25,110,seed),.2,.4)
def tick(d,**k): q=ax(d); return np.sin(pi2*1500*q)*np.exp(-q*90)
def click(d,seed=2,**k): q=ax(d); return band(len(q),1500,6000,seed)*np.exp(-q*180)
def rain(d,seed=9,**k): return fade(band(len(ax(d)),900,9000,seed),.4,.4)
def water(d,seed=10,**k): q=ax(d); return fade(band(len(q),250,1800,seed)*(1+.5*band(len(q),.4,3,seed+1)),.4,.4)
def rocks(d,seed=1,**k):
    y=np.zeros(int((d+.1)*SR)); r=np.random.default_rng(seed); env=lambda e:min(1,e*12)*(1-.8*e)
    for a in np.arange(0,d,1/420):
        e=env(a/d); f=r.uniform(500,2600); q=ax(.018); i=int((a+r.uniform(0,.003))*SR)
        if r.random()<e+.05: y[i:i+len(q)]+=np.sin(pi2*f*q)*np.exp(-q*r.uniform(180,420))*e*r.uniform(.1,1)**2
    z=np.linspace(0,1,60); return fade(y*.8+band(len(y),50,320,seed)*np.interp(np.linspace(0,1,len(y)),z,[env(v) for v in z])*.8,.01)
def birds(d,seed=12,**k):
    y=np.zeros(len(ax(d))); r=np.random.default_rng(seed)
    for a in np.arange(.3,max(.4,d-.5),.75):
        f=r.uniform(2600,3900); q=ax(.09); z=np.sin(pi2*(f+900*np.sin(pi2*14*q))*q)*np.sin(np.pi*q/.09)
        for j in range(r.integers(2,4)): i=int((a+j*.12)*SR); m=min(len(z),len(y)-i); y[i:i+m]+=z[:m] if m>0 else 0
    return y
# ---- touches, movements, water, electric. All set to the same loudness here, GAIN says how loud each one is
def _ring(q,f,parts): return sum(a*np.sin(pi2*f*m*q+i)*np.exp(-q/c) for i,(m,c,a) in enumerate(parts) if f*m<18000)*np.minimum(1,q/.0008)
def _even(y): e=np.sqrt(np.convolve(y*y,np.ones(1200)/1200,'same').max()) if len(y)>1200 else np.sqrt((y*y).mean()); return y/max(1e-6,e)*.5
def _tick(q,lo,hi,c,seed): return band(len(q),lo,hi,seed)*np.exp(-q/c)
def knock(d,size=1,seed=21,**k): q=ax(d); return _even(_ring(q,215/size,((1,.05,1),(1.83,.03,.6),(3.4,.015,.35)))+.5*_tick(q,500,2500,.006,seed))
def tap(d,size=1,seed=22,**k): q=ax(d); return _even(_ring(q,640/size,((1,.02,1),(2.2,.010,.4)))+.5*_tick(q,900,4000,.003,seed))
def clunk(d,size=1,seed=23,**k): q=ax(d); y=.5*_tick(q,1200,6000,.004,seed); n=int(.028*SR); z=_ring(q,128/size,((1,.07,1),(2.31,.04,.6),(5.1,.02,.35),(9.3,.01,.2)))+.8*_tick(q,300,1800,.012,seed+1); y[n:]+=z[:-n]; return _even(y)
def clang(d,size=1,seed=24,**k): q=ax(d); return _even(_ring(q,310/size,((1,.55,.7),(2.76,.40,.8),(5.40,.25,.5),(8.93,.12,.35),(13.3,.06,.2)))+.4*_tick(q,2000,9000,.005,seed))
def glass(d,size=1,seed=25,**k): q=ax(d); return _even(_ring(q,1850/size,((1,.24,.8),(1.52,.17,.45),(2.61,.10,.3),(3.9,.05,.15)))+.3*_tick(q,5000,14000,.002,seed))
def chime(d,size=1,**k):
    q=ax(d); y=np.zeros(len(q))
    for i,(f,a) in enumerate(((523.3,.7),(784,.5),(1046.5,.35))): n=int(i*.045*SR); z=_ring(q,f/size,((1,.7,1),(2.76,.12,.12))); y[n:]+=a*z[:len(q)-n]
    return _even(y)
def air(d,seed=26,size=1,**k): q=ax(d); return _even(band(len(q),500/size,3200/size,seed)*np.sin(np.pi*np.minimum(1,q/d)**.8)**3)
def slide(d,seed=27,size=1,**k): q=ax(d); return _even(fade(band(len(q),700/size,3800/size,seed)*(.6+.4*np.abs(band(len(q),4,30,seed+1))),.08,.15))
def paper(d,seed=28,**k): q=ax(d); r=np.random.default_rng(seed); g=np.interp(q,np.linspace(0,d,int(d*90)+2),r.random(int(d*90)+2)**3); return _even(band(len(q),1800,11000,seed)*g*np.sin(np.pi*q/d))
def creak(d,seed=29,size=1,**k):
    q=ax(d); r=np.random.default_rng(seed); hz=(30+45*np.sin(np.pi*q/d)+5*np.sin(q*27))/size; n=np.floor(np.cumsum(hz)/SR); p=np.where(np.diff(n,prepend=0)>0,r.uniform(.5,1,len(q)),0.); m=ax(.05); h=_ring(m,390/size,((1,.012,1),(2.3,.008,.7),(4.1,.005,.4))); L=1<<int(np.ceil(np.log2(len(q)+len(h)))); return _even(np.fft.irfft(np.fft.rfft(p,L)*np.fft.rfft(h,L),L)[:len(q)]*np.sin(np.pi*q/d)**.6)
def drop(d,size=1,**k): q=ax(d); f=(560+950*np.minimum(1,q/.08)**1.5)/size; return _even(np.sin(pi2*np.cumsum(f)/SR)*np.minimum(1,q/.003)*np.exp(-q/.045))
def splash(d,seed=31,size=1,**k):
    q=ax(d); r=np.random.default_rng(seed); y=band(len(q),500/size,5000/size,seed)*np.minimum(1,q/.012)*np.exp(-q/.17); z=ax(.12)
    for a in r.uniform(.04,min(.7,d*.7),14): f=r.uniform(480,1500)/size; i=int(a*SR); w=np.sin(pi2*np.cumsum(f*(1+1.3*np.minimum(1,z/.06)))/SR)*np.exp(-z/.02)*r.uniform(.1,.3); m=min(len(w),len(y)-i); y[i:i+m]+=w[:m]
    return _even(y)
def spark(d,seed=32,**k): q=ax(d); r=np.random.default_rng(seed); p=np.where(r.random(len(q))<70/SR,r.uniform(.4,3,len(q)),0.); h=_tick(ax(.004),1500,9000,.0012,seed); return _even(fade(np.convolve(p,h,'same')+.10*np.sign(np.sin(pi2*100*q))*(p.cumsum()%1),.005,.1))
def hum(d,size=1,**k): q=ax(d); return _even(fade(sum(np.sin(pi2*100/size*j*q+j)/j**1.3 for j in(1,2,3,5,7)),.1,.15))
def riser(d,seed=33,**k):
    q=ax(d); u=q/d; y=np.zeros(len(q)); E=np.linspace(0,1,9)
    for i,(a,b) in enumerate(zip((200,320,510,820,1300,2100,3400),(420,680,1080,1700,2800,4500,7000))): y+=band(len(q),a,b,seed+i)*np.exp(-((u-(i+.5)/7)/.16)**2)
    return _even((y+.35*np.sin(pi2*np.cumsum(140*2**(1.2*u))/SR))*u**2.2*np.minimum(1,(1-u)*d/.02))
NEW=dict(knock=.30,tap=.16,clunk=.32,clang=.26,glass=.18,chime=.20,air=.12,slide=.13,paper=.13,creak=.14,drop=.18,splash=.32,spark=.16,hum=.06,riser=.20)
GAIN=dict(engine=.15,wind=.06,hiss=.07,horn=.10,whoosh=.16,thud=.5,boom=.7,rocks=.3,birds=.035,tick=.1,rain=.08,water=.09,rumble=.4,click=.2); SHORT=dict(horn=.5,whoosh=1.2,thud=.22,boom=.9,tick=.05,click=.03); GAIN.update(NEW); SHORT.update(knock=.35,tap=.2,clunk=.5,clang=1.6,glass=1.,chime=1.8,air=.35,slide=.6,paper=.4,creak=.9,drop=.4,splash=1.,spark=.8,riser=1.3)
def peak(y): n=960; return int(np.argmax(np.convolve(y*y,np.ones(n)/n,'same')))
def make(s,f,shots=None):
    S=shots or s['shots']; TOT=sum(x['secs'] for x in S); N=int(TOT*SR); L=np.zeros(N); T0={}; t=0
    def put(y,at,g=1): i=int(at*SR); m=min(len(y),N-i); L[i:i+m]+=y[:m]*g if m>0 else 0
    for x in S:
        T0[x['id']]=t
        for k,e in enumerate(x.get('sound',[])):
            kd=e['kind']; fn=globals().get(kd) if kd in GAIN else None
            if not fn: print('unknown sound',kd,'in shot',x['id']); continue
            at=e.get('at',0); d=e.get('secs') or SHORT.get(kd) or x['secs']-at; y=fn(max(.03,d),**{q:v for q,v in e.items() if q in('hz','rise','seed','size')}); at-=dict(peak=peak(y),end=len(y)).get(e.get('on'),0)/SR; c=max(0,-int((t+at)*SR)); put(y[c:],max(0,t+at),e.get('gain',GAIN[kd]))
        t+=x['secs']
    FX=L.copy(); m=s.get('music','calm'); m=dict(start=m,after=m) if isinstance(m,str) else m; turn=T0.get(m.get('turn'),TOT if m.get('turn') is None or m.get('turn') not in T0 else 0); cut=max(0,turn-.45) if turn<TOT else TOT
    def note(fq,d,a=.01,rel=.35): q=ax(d); return (np.sin(pi2*fq*q)+.35*np.sin(2*pi2*fq*q+.4)+.12*np.sin(3*pi2*fq*q))*np.minimum(1,q/a)*np.minimum(1,(d-q)/rel)
    def tense(a0,a1):
        for k,a in enumerate(np.arange(a0,a1-.2,.42)): put(note((55,55,65.4,58.3)[(k//8)%4]*(1 if k%2==0 else 2),.36,.008,.25),a,.20 if k%2==0 else .10); put(band(len(ax(.05)),5000,12000,k)*np.exp(-ax(.05)*80),a+.21,.05)
    def chords(a0,a1,run=True):
        ch=[(110,164.8,220,277.2),(98,146.8,196,246.9),(123.5,185,246.9,293.7),(110,164.8,220,329.6)]
        for k,a in enumerate(np.arange(a0,a1-.3,2.4)):
            for q in ch[k%4]: put(note(q,min(2.7,max(.5,a1-a)),.25,.8 if a1-a>1 else .2),a,.042)
            for j in range(8 if run else 0):
                if a+j*.3<a1-.4: put(note(ch[k%4][(0,2,1,3,2,1,3,2)[j]]*2,.45,.006,.4),a+j*.3,.045)
    M=dict(tense=tense,warm=chords,calm=lambda a,b:chords(a,b,False),none=lambda a,b:None); M.get(m.get('start'),M['calm'])(0,cut); (M.get(m.get('after'),M['calm'])(turn,TOT) if turn<TOT else None)
    if any('hush' in x for x in S):
        g=np.ones(N); T=np.arange(N)/SR
        for x in S:
            if 'hush' in x: a=T0[x['id']]+x['hush'][0]; b=a+x['hush'][1]; g*=np.clip(np.maximum((a-T)/.15,(T-b)/.35),0,1)
        L=FX+(L-FX)*g
    n=min(N,int(.5*SR)); L[-n:]*=np.linspace(1,0,n); y=np.tanh(L*1.1); y/=max(1e-6,np.abs(y).max())/.9
    with wave.open(str(f),'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32000).astype('i2').tobytes())
