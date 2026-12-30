"""Light, sound and pace of a film, measured (the camera has its own check: reel.py camera). Reads story.json and a finished video.
It finds faults that can be counted. It has no taste: look and listen yourself afterwards."""
import subprocess,numpy as np
LOUD={'thud','boom','knock','clunk','clang','splash','glass','rumble','rocks'}; W,H,R=90,160,5
def sheet(S,music=True):
    """what the plan itself already shows"""
    out=[]
    for x in S:
        q=x.get('sound',[]); n=x['id']; T=sorted(float(e.get('at',0)) for e in q if 'secs' not in e or e['secs']<1.5)
        if not q: out.append(f'{n}: no sound at all. What is seen moving should be heard, or say why it is silent')
        if any(sum(a<=t<a+.6 for t in T)>=4 for a,b in zip(T,T[1:])): out.append(f'{n}: 4 or more sounds within .6 s: noise. Keep the strongest two')
        c=x.get('camera') if isinstance(x.get('camera'),dict) else {}
        if 'hit' in c:
            t=c['hit'][0] if isinstance(c['hit'],list) else c['hit']
            if not any(e['kind'] in LOUD and abs(float(e.get('at',0))-t)<.12 for e in q): out.append(f'{n}: the camera is hit at {t} s, but nothing heavy is heard then (thud, boom, clang ... at the same "at")')
        for e in x.get('effects',[]):
            if e.get('kind')=='freeze' and x.get('text'):
                a=float(e.get('at',0)); b=min(float(x['secs']),a+float(e.get('secs',99))); late=[w for w in x['text'] if ('text' in w or 'count' in w) and a<=float(w.get('from',0))]
                if late and b-max(float(w.get('from',0)) for w in late)<1.2: out.append(f'{n}: words or a number appear on the frozen picture and have less than 1.2 s to be read. Freeze earlier or give the shot more time')
            if e.get('kind') in('flash','punch','shake') and not any(abs(float(k.get('at',0))-float(e.get('at',0)))<.15 for k in q): out.append(f"{n}: effect {e['kind']} at {e.get('at',0)} s without a sound")
    no=[x['id'] for x in S if not x.get('tools')]
    if no: out.append(f"film: {'no shot says' if len(no)==len(S) else ', '.join(no)+' do not say'} which tools it uses and why (\"tools\" in story.json, references/choose.md)")
    if len(S)>4 and not any('hush' in x for x in S) and music: out.append('film: the music never rests. A short "hush" just before the strongest moment makes it bigger')
    return out
def spans(bad,t,least):
    """[(from,to)] where bad stays true for at least `least` seconds"""
    out=[];a=None
    for i,b in enumerate(list(bad)+[False]):
        if b and a is None: a=i
        if not b and a is not None: (out.append((t[a],t[i-1]+1/R)) if (i-a)/R>=least else None); a=None
    return out
def picture(f,S):
    raw=subprocess.run(['ffmpeg','-v','error','-i',str(f),'-vf',f'fps={R},scale={W}:{H}:flags=area,format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout; A=np.frombuffer(raw,'u1').reshape(-1,H,W).astype('f4')/255; t=np.arange(len(A))/R; out=[]
    B=np.concatenate([A[:,:int(H*.66)],A[:,int(H*.86):]],1); full=lambda L:', '.join(f'{a:.1f}-{b:.1f}' for a,b in L[:6]); flat=B.reshape(len(B),-1); hi=np.percentile(flat,99,1); lo=np.percentile(flat,5,1); mid=np.median(flat,1)      # rows with the caption are left out
    for name,bad,least,say in(('dark',hi<.42,.6,'too dark for a phone outside. More main light, not more light everywhere'),('burnt',(flat>.985).mean(1)>.04,.6,'more than 4 % pure white. Less lamp or exposure'),('flat',hi-lo<.30,1.,'grey, no bright and no dark place. One brighter spot on the main thing, the rest half as bright'),('milky',(lo>.34)&(mid>.45),1.,'nothing dark in the picture: less haze, deeper shade')):
        L=spans(bad,t,least)
        if L: out.append(f'{name} at second {full(L)}: {say}')
    d=np.concatenate([[1],np.abs(np.diff(B,axis=0)).mean((1,2))]); L=spans(d<.0035,t,1.6)
    if L: out.append(f'nothing happens at second {full(L)}: shorten, or let something move, a light change or the camera go')
    C=np.cumsum([0]+[float(x['secs']) for x in S])
    if abs(C[-1]-t[-1])<2.5:
        P=[]
        for a,b,x in zip(C[:-1],C[1:],S): q=A[min(len(A)-1,int((a+b)/2*R))][:int(H*.66)]; P.append((x['id'],float(q.mean()),(q-q.mean())/max(q.std(),1e-3)))
        for(a,_,p),(b,_,q) in zip(P,P[1:]):
            if float((p*q).mean())>.90: out.append(f'{a} and {b} look nearly the same in small. Other size, side or light')
        m=[v for _,v,_ in P]
        if len(P)>5 and max(m)-min(m)<.10: out.append('every shot is equally bright. One darker or one much lighter shot gives the film a turn')
    else: out.append('(the video does not have the length of story.json: shots were not compared)')
    return out
def judge(f,S,music=True):
    a,b=sheet(S,music),picture(f,S) if f else []
    for x in a: print('sound ',x)
    for x in b: print('light ',x)
    print(f'{len(a)+len(b)} places to look at.' if a or b else 'Nothing found.','This only counts. Now watch once with sound and once without: is it clear both times?'); return a+b
