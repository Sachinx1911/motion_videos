"""Effects on finished pictures, written in story.json, no new 3D pictures needed: change them and run `reel.py join`.
whole film  "look":{"grain":.3,"vignette":.3,"glow":.3,"split":.5,"fringe":.2,"barrel":.1,"tone":"warm","bars":2.0}        a shot may have its own "look" on top
one shot    "effects":[{"kind":"punch","at":1.2,"k":1.15}, {"kind":"flash","at":2}]
to the next "into":{"kind":"dissolve","secs":.4}      written in the shot that ENDS
Guide: references/camera.md"""
import hashlib,math,os,pathlib,shutil
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image,ImageFilter
pi=math.pi; FPS=30; TWO=('dissolve','wipe','slide','zoom','iris','blur','leak')             # these need pictures of the old shot after its end: they are drawn too
ONE=('black','white','flash','whip','glitch')
KINDS=('punch','pulse','zoom','flash','dark','blur','rush','split','shake','edges','grey','tint','leak','glitch','freeze','ghost')
TONES=dict(none=None,warm=((1.05,1.0,.92),1.02,1.0),cold=((.93,1.0,1.08),.94,1.03),teal=((1.03,1.0,.97),1.08,1.06),old=((1.08,1.0,.82),.62,.94),grey=((1,1,1),0.,1.08),night=((.72,.88,1.18),.70,.92),cctv=((.92,1.06,.94),.35,1.12),soft=((1.01,1.,.99),.92,.90),strong=((1,1,1),1.12,1.14))
cl=lambda x,a=0.,b=1.:min(b,max(a,x)); so=lambda x:(lambda y:y*y*(3-2*y))(cl(x))
def tail(shot,last=False):      # how many pictures more this shot needs after its end
    i=shot.get('into') or {}; return 0 if last or i.get('kind') not in TWO else 2*int(round(cl(float(i.get('secs',.4)),.1,1.2)*FPS/2))
def pulse(t,q,up=.12,stay=0.,down=.3): a=t-float(q.get('at',0)); u,s,d=float(q.get('up',up)),float(q.get('stay',stay)),float(q.get('down',down)); return 0. if a<0 or a>u+s+d else so(a/u) if a<u and u>0 else 1. if a<=u+s else 1-so((a-u-s)/d)
# ---- on one picture: float array height x width x 3, 0..1
def _im(a): return Image.fromarray((np.clip(a,0,1)*255+.5).astype('u1'))
def _ar(i): return np.asarray(i,'f4')/255
def lin(a): return np.square(np.clip(a,0,None))
def zoom(a,k,x=.5,y=.5,turn=0.,dx=0.,dy=0.):
    h,w=a.shape[:2]; c,s=math.cos(math.radians(turn))/k,math.sin(math.radians(turn))/k; X,Y=x*w,y*h; return _ar(_im(a).transform((w,h),Image.AFFINE,(c,s,X-c*(X+dx*w)-s*(Y+dy*h),-s,c,Y+s*(X+dx*w)-c*(Y+dy*h)),Image.BICUBIC))
def soft(a,r):
    if r<.3: return a
    h,w=a.shape[:2]; d=max(1,int(r/3)); i=_im(a); i=i.resize((max(2,w//d),max(2,h//d)),Image.BOX) if d>1 else i; return _ar(i.filter(ImageFilter.GaussianBlur(r/d)).resize((w,h),Image.BICUBIC))
def streak(a,n,axis=1):      # smear in one direction, bright places stay bright
    n=int(n)
    if n<2: return a
    b=lin(a); p=[(0,0)]*3; p[axis]=(n//2+1,n-n//2); c=np.cumsum(np.pad(b,p,'reflect' if n<a.shape[axis] else 'edge'),axis,dtype='f8'); L=a.shape[axis]; t=lambda i:np.take(c,np.arange(i,i+L),axis); return np.sqrt(np.clip((t(n)-t(0))/n,0,1)).astype('f4')
def rays(a,k,x=.5,y=.5): return np.sqrt(sum(lin(zoom(a,1+k*i/9,x,y)) for i in range(10))/10)
def split(a,px):      # red goes right, blue goes left
    n=int(round(px)); i=np.arange(a.shape[1]); m=a.shape[1]-1; return np.stack([a[:,np.clip(i-n,0,m),0],a[...,1],a[:,np.clip(i+n,0,m),2]],-1)
def grid(a): h,w=a.shape[:2]; y,x=np.mgrid[0:h,0:w].astype('f4'); return (x/w-.5)*2,(y/h-.5)*2
def grey(a,k): return a+(a@np.array([.2126,.7152,.0722],'f4')[:,None]-a)*k
def glitch(a,k,seed):
    r=np.random.default_rng(seed); b=split(a,k*a.shape[1]*.012*r.uniform(-1,1)); h=a.shape[0]
    for _ in range(int(3+9*k)): y=int(r.uniform(0,h*.97)); z=int(r.uniform(.004,.045)*h); b[y:y+z]=np.roll(b[y:y+z],int(r.normal(0,.06*k)*a.shape[1]),1)
    return b
def leak(a,k,t,colour=(1.,.52,.18)): x,y=grid(a); c=-1.6+3.2*t; g=np.exp(-((x-c+.35*y)**2)/.45)*k; return 1-(1-a)*(1-np.clip(g[...,None]*np.array(colour,'f4'),0,1))
def colour(c): c=c.lstrip('#'); return np.array([int(c[i:i+2],16)/255 for i in(0,2,4)],'f4')
def effect(a,q,t,D,no,back):
    k=q['kind']; w=a.shape[1]; x,y=q.get('x',.5),q.get('y',.5)
    if k=='punch': e=1-2**(-10*cl((t-q.get('at',0))/q.get('up',.22))) if t>=q.get('at',0) else 0.; e*=1-so((t-q.get('at',0)-q.get('up',.22)-q['stay'])/.3) if 'stay' in q else 1; return zoom(a,1+(q.get('k',1.12)-1)*e,x,y) if e else a
    if k=='pulse': e=sum(pulse(t,dict(q,at=b),.06,0,.24) for b in(q['at'] if isinstance(q.get('at'),list) else [q.get('at',0)])); return zoom(a,1+(q.get('k',1.06)-1)*cl(e),x,y) if e else a
    if k=='zoom': e=so((t-q.get('at',0))/q.get('secs',D)); z=q.get('from',1.)+(q.get('to',1.1)-q.get('from',1.))*e; return zoom(a,max(1,z),x,y)
    if k=='shake': e=pulse(t,q,.02,0,.45)*q.get('k',1.); return zoom(a,1+.03*e,.5,.5,.8*e*math.sin(t*47),.011*e*math.sin(t*61),.008*e*math.sin(t*53+1)) if e else a
    e=pulse(t,q,*dict(flash=(.03,.02,.35),dark=(.15,.1,.25),blur=(.25,.1,.4),rush=(.12,.1,.25),split=(.02,.04,.3),edges=(.5,9,.3),grey=(.4,9,.3),tint=(.08,.05,.4),leak=(.4,.2,.5),glitch=(.02,.18,.05),ghost=(.2,.6,.4)).get(k,(.1,.1,.3)))*q.get('k',1.)
    if e<=.002: return a
    if k=='flash': return a+(1-a)*e*.92
    if k=='dark': return a*(1-e)
    if k=='blur': return soft(a,e*w*.022)
    if k=='rush': return rays(a,.16*e,x,y)
    if k=='split': return split(a,e*w*.014)
    if k=='edges': X,Y=grid(a); return a*(1-e*.85*np.clip((np.sqrt(X*X*.8+Y*Y*.8)-.45)/.75,0,1)**1.4)[...,None]
    if k=='grey': return grey(a,cl(e))
    if k=='tint': return a*(1-.45*e)+a*colour(q.get('colour','#ff2a1a'))*e*.75+colour(q.get('colour','#ff2a1a'))*.12*e
    if k=='leak': return leak(a,.8*e,cl((t-q.get('at',0))/1.1))
    if k=='glitch': return glitch(a,cl(e),no)
    if k=='ghost' and back: return a*(1-.55*cl(e))+sum(_ar(Image.open(p).convert('RGB')) for p in back)/len(back)*.55*cl(e)
    return a
def look(a,L,no):
    h,w=a.shape[:2]
    if L.get('barrel'):      # wide-lens bend, picture stays full
        k=float(L['barrel'])*.18; X,Y=grid(a); r=X*X*(w/h)**2+Y*Y; r1=1+(w/h)**2; f=(1+k*r)/(1+k*r1); sx,sy=(X*f*.5+.5)*(w-1),(Y*f*.5+.5)*(h-1); x0,y0=np.clip(sx.astype('i4'),0,w-2),np.clip(sy.astype('i4'),0,h-2); u,v=(sx-x0)[...,None],(sy-y0)[...,None]; a=(a[y0,x0]*(1-u)+a[y0,x0+1]*u)*(1-v)+(a[y0+1,x0]*(1-u)+a[y0+1,x0+1]*u)*v
    T=TONES.get(L.get('tone','none'))
    if T: g,s,c=T; a=grey(a,1-s)*np.array(g,'f4'); a=np.clip(a,0,1); a=a+(a*a*(3-2*a)-a)*(c-1)*3.
    if L.get('split'): k=float(L['split']); m=np.clip(a.mean(2,keepdims=True),0,1); a=a*(1+k*(m*m*np.array([.10,.02,-.12],'f4')+(1-m)**2*np.array([-.16,-.02,.22],'f4')))      # sunlight warmer, shade bluer
    if L.get('glow'): b=np.clip(a-.62,0,1)*1.9; a=1-(1-np.clip(a,0,1))*(1-np.clip(soft(b,w*.022)*.75+soft(b,w*.07)*.45,0,1)*float(L['glow']))
    if L.get('fringe'): k=float(L['fringe'])*.006; a=np.stack([zoom(a,1+k)[...,0],a[...,1],zoom(a,1+k*.5)[...,2]],-1)
    if L.get('vignette'): X,Y=grid(a); a=a*(1-float(L['vignette'])*.75*np.clip((X*X+Y*Y)*.5,0,1)**1.35)[...,None]
    if L.get('lines'): a=a*(1-.16*float(L['lines'])*(np.arange(h)//max(1,h//640)%2))[:,None,None]
    if L.get('grain'):
        r=np.random.default_rng(no+7); s=max(1,w//720); n=r.normal(0,1,(h//s+1,w//s+1)).astype('f4'); n=np.repeat(np.repeat(n,s,0),s,1)[:h,:w]; m=a.mean(2); a=a+(n*float(L['grain'])*.055*(.35+1.3*np.sqrt(np.clip(m*(1-m),0,.25))))[...,None]
    if L.get('bars'): b=int(max(0,(h-w/float(L['bars']))/2)); a=a.copy(); a[:b]=0; a[h-b:]=0
    return a
def passage(a,b,q,e):      # a old picture, b new picture (or None), e 0..1
    k=q['kind']; h,w=a.shape[:2]; d=q.get('way','left'); s=so(e); X,Y=grid(a)
    if k=='dissolve': return np.sqrt(lin(a)*(1-s)+lin(b)*s)
    if k=='blur': r=math.sin(pi*e)*w*.03; return soft(a,r)*(1-s)+soft(b,r)*s
    if k=='wipe': p=dict(left=-X,right=X,up=-Y,down=Y)[d]; m=np.clip((s*2.3-1.15-p)/.15*.5+.5,0,1)[...,None]; return a*(1-m)+b*m
    if k=='iris': r=np.hypot((X-(q.get('x',.5)*2-1))*w/h,Y-(q.get('y',.5)*2-1)); m=np.clip((s*2.5-r)/.02,0,1)[...,None]; return a*(1-m)+b*m
    if k=='slide':
        ax=1 if d in('left','right') else 0; n=a.shape[ax]; o=int(round(n*s)); L=[a,b] if d in('left','up') else [b,a]; c=np.concatenate(L,ax); c=np.take(c,np.arange(o,o+n) if d in('left','up') else np.arange(n-o,2*n-o),ax); return streak(c,math.sin(pi*e)*n*.06,ax)
    if k=='zoom': x,y=q.get('x',.5),q.get('y',.45); A=rays(zoom(a,1+1.6*s*s,x,y),.22*math.sin(pi*e),x,y); B=rays(zoom(b,1.35-.35*s),.12*math.sin(pi*e)); m=so((e-.35)/.3); return A*(1-m)+B*m
    if k=='leak': return leak(np.sqrt(lin(a)*(1-s)+lin(b)*s),1.15*math.sin(pi*e),e)
    return b
def draw(j):
    src,ops,out=j; a=_ar(Image.open(src).convert('RGB'))
    for o in ops:
        if o[0]=='fx': a=effect(a,*o[1:])
        elif o[0]=='pass': a=passage(_ar(Image.open(o[1]).convert('RGB')),a,o[2],o[3])
        elif o[0]=='near':      # before (-) and after (+) a cut, k 0..1 strongest at the cut
            q,k,s,no=o[1:]; g=q['kind']; w=q.get('way','left'); ax=1 if w in('left','right') else 0; sg=1 if w in('right','down') else -1
            if g=='black': a=a*(1-k)
            elif g=='white': a=a+(1-a)*k
            elif g=='flash': a=a+(1-a)*k*(.9 if s>0 else .4)
            elif g=='glitch': a=glitch(a,k,no)
            else: a=streak(np.roll(a,int(-sg*s*k*k*.45*a.shape[ax]),ax),k*a.shape[ax]*.30,ax)      # whip: old picture leaves, new one arrives, the same way
        elif o[0]=='look': a=look(a,*o[1:])
    t=pathlib.Path(str(out)+'.part'); _im(a).save(t,'JPEG',quality=95,subsampling=2,dpi=(72,72)); os.replace(t,out); return 1
def apply(prj,s,S,mode,step,F):
    """F = list of the pictures of the whole film (every step-th). Gives the list with effects"""
    G=s.get('look') or {}; FR=prj/'out'/mode; d=prj/'out'/'_fx'/mode; J=[]; R=list(F); n0=0; use=set(); todo=set(); st=lambda p:(str(p),p.stat().st_mtime_ns)
    for i,x in enumerate(S):
        N=int(round(x['secs']*FPS)); L={**G,**(x.get('look') or {})}; L={k:v for k,v in L.items() if v and v!='none'}; E=x.get('effects') or []; A=S[i-1] if i else {}; pin=(A.get('into') or {}); pout=(x.get('into') or {}) if i<len(S)-1 else {}
        for q in E:
            if q.get('kind') not in KINDS: raise SystemExit(f"shot {x['id']}: no effect called {q.get('kind')}. There are: {' '.join(KINDS)}")
        if pout and pout.get('kind') not in TWO+ONE+('cut',): raise SystemExit(f"shot {x['id']}: no passage called {pout.get('kind')}. There are: cut {' '.join(TWO+ONE)}")
        for c,j in enumerate(range(0,N,step)):
            k=n0+c
            if k>=len(F): break
            t=j/FPS; src=F[k]; ops=[]
            for q in E:
                if q['kind']=='freeze' and q.get('at',0)<=t<q.get('at',0)+q.get('secs',99): src=F[min(len(F)-1,n0+int(q.get('at',0)*FPS)//step)]
            for q in E:
                if q['kind']!='freeze': ops.append(('fx',q,round(t,4),x['secs'],k,[F[k-b] for b in(1,2,3) if c-b>=0] if q['kind']=='ghost' else None))
            if pin.get('kind') in TWO:
                T=tail(A)
                if j<T:
                    e=int(round(A['secs']*FPS)); old=FR/A['id']/f"{min(-(-(e+j)//step),(e+T-1)//step)*step:04d}.jpg"      # rough draws every 2nd picture: a shot of odd length must take the next drawn one
                    if not old.exists(): raise SystemExit(f"the passage {A['id']} to {x['id']} needs pictures after the end of shot {A['id']}: run reel.py {mode} again, it draws only what is missing")
                    ops.insert(0,('pass',old,pin,(j+step/2)/T))
            for q,s_,dist in((pin,1,j+step/2),(pout,-1,N-j-step/2)):
                if q.get('kind') in ONE:
                    h=max(1,float(q.get('secs',.4 if q['kind']!='whip' else .3))*FPS/2)
                    if q['kind']=='flash' and s_<0: h=max(1,h*.3)
                    if dist<h: ops.append(('near',q,round((1-dist/h)**(1 if q['kind']!='flash' else 1.6),4),s_,k))
            if L: ops.append(('look',L,k))
            if not ops: R[k]=src; continue                                                     # untouched, or simply the frozen picture
            key=hashlib.md5(repr([st(src)]+[(o[0],st(o[1]),o[2:]) if o[0]=='pass' else o for o in ops]).encode()).hexdigest()[:20]; out=d/f'{key}.jpg'; use.add(out.name); R[k]=out
            if not out.exists() and out.name not in todo: todo.add(out.name); J.append((src,ops,out))      # two equal pictures are drawn once
        n0+=len(range(0,N,step))
    if not use: shutil.rmtree(d,ignore_errors=True); return R
    d.mkdir(parents=True,exist_ok=True); [p.unlink() for p in d.iterdir() if p.name not in use]
    if J:
        print(f'effects on {len(J)} pictures',flush=True)
        with ProcessPoolExecutor(max(1,min(8,(os.cpu_count() or 4)//2))) as P: list(P.map(draw,J,chunksize=4))
    return R
