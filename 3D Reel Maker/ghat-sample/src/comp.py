"""frames + text + sound -> draft.mp4.   python -X utf8 comp.py [voice.mp3]
text: small white, key word yellow, low on the screen (Chrome draws it, so Marathi joins correctly). sound: made here by code, follows what happens in each shot"""
import sys,os,json,pathlib,subprocess,base64,wave,numpy as np
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).resolve().parent; O=H.parent/'draft'; FR=O/'frames'; TX=O/'text'; TX.mkdir(parents=True,exist_ok=True)
ID=['%02d'%i for i in range(1,15)]; DUR=dict(zip(ID,[3.5,3,5,5,4.5,4.5,4,5.5,5.5,3.5,5,3.5,5,5])); p=H/'durations.json'
if p.exists(): DUR.update(json.load(open(p)))
FPS=30; STEP=2; T0={}; t=0
for n in ID: T0[n]=t; t+=DUR[n]
TOT=t; VO=sys.argv[1] if len(sys.argv)>1 else None
CAP={'01':'घाटात ट्रकचे ब्रेक [फेल] झाले तर?','02':'पाय दाबलाय, ट्रक [थांबत नाही]','04':'तापलेले ब्रेक [पकड सोडतात]','05':'आता थांबवायचा [कसा?]','06':'[एस्केप रॅम्प]','07':'चालक [मुद्दाम] दगडांत घालतो','08':'दगडांचा थर: सुमारे [1 मीटर]','10':'जास्त रुतेल, [लवकर थांबेल]','12':'ना धडक, ना दरी. [सुखरूप]','13':'उतारावर [लहान गिअर] लावा','14':'असा रॅम्प [कुठल्या घाटात] पाहिलात?'}
html=f"""<!doctype html><meta charset=utf-8><style>@font-face{{font-family:M;src:url({(H/'../../lift-blender/src/Mukta-ExtraBold.ttf').resolve().as_uri()});font-weight:800}}</style><canvas id=c width=1080 height=1920></canvas><script>
const x=c.getContext('2d'),DUR={json.dumps(DUR)},CAP={json.dumps(CAP,ensure_ascii=False)},RP={(H/'ramp.json').read_text()},E=v=>{{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}};
function txt(s,X,y,z,a,al='center'){{x.save();x.globalAlpha=a;x.font='800 '+z+'px M';x.textAlign='left';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=z*.3;x.shadowOffsetY=z*.05;let P=s.split(/(\\[[^\\]]*\\])/).filter(q=>q),W=P.map(q=>x.measureText(q.replace(/[\\[\\]]/g,'')).width),t=W.reduce((a,b)=>a+b,0),k=al=='center'?X-t/2:X;P.forEach((q,i)=>{{x.fillStyle=q[0]=='['?'#ffd23c':'#fff';x.fillText(q.replace(/[\\[\\]]/g,''),k,y);k+=W[i]}});x.restore()}}
function arrow(x1,y1,x2,y2,w,col,a){{x.save();x.globalAlpha=a;x.strokeStyle=x.fillStyle=col;x.lineWidth=w;x.lineCap='round';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;let h=Math.atan2(y2-y1,x2-x1),q=w*2.2;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2-Math.cos(h)*q,y2-Math.sin(h)*q);x.stroke();x.translate(x2,y2);x.rotate(h);x.beginPath();x.moveTo(0,0);x.lineTo(-q*1.3,-q*.8);x.lineTo(-q*1.3,q*.8);x.fill();x.restore()}}
function draw(n,t){{x.clearRect(0,0,1080,1920);let d=DUR[n],e=t/d,a=E((n=='06'?t-1.5:t)/.25)*E((d-t)/.18);if(CAP[n]&&(n!='06'||t>1.5))txt(CAP[n],540,1430,CAP[n].length>26?60:68,a);
if(n=='01')txt('कल्पनाचित्र',540,262,30,.75*a);
if(n=='03'){{let v=Math.round(40+40*Math.min(1,e/.92));txt('['+v+']',540,1400,190,a);txt('किमी/तास',540,1475,54,a)}}
if(n=='06'){{let p=RP[Math.round(t*30/2)*2],b=E((t-2.0)/.35)*a;if(p&&b>0){{let k=10*Math.sin((t-2)*6);arrow(p[0],p[1]-330+k,p[0],p[1]-75+k,24,'#ffd23c',b);txt('हा रॅम्प',p[0],p[1]-365+k,64,b)}}}}
if(n=='08'){{let b=E((t-1.2)/.5)*a;arrow(800,820,330,820,20,'#ffd23c',b);txt('दगड मागे ओढतात',540,770,48,b);}}
if(n=='09'){{let b=E((t-.4)/.3)*a;txt('टोकदार',300,1430,60,b);txt('[गोल]',780,1430,60,b);let g=E((t-d*.74)/.3)*a;txt('कमी रुतलं',300,1500,46,g);txt('[जास्त रुतलं]',780,1500,46,g)}}
if(n=='11'){{let TS=22.222/3.4335,u=Math.min(TS,t/d/.9*TS),m=22.222*u-.5*3.4335*u*u,v=(22.222-3.4335*u)*3.6;txt('['+Math.round(m)+'] मीटर',540,1390,130,a);txt(Math.max(0,Math.round(v))+' किमी/तास',540,1475,56,a);txt('आपलं गणित, अंदाजे',540,1528,32,.8*a)}}
return c.toDataURL('image/png')}}</script>"""
(O/'text.html').write_text(html,encoding='utf8')
def texts():
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='chrome',headless=True); g=b.new_page(); g.goto((O/'text.html').as_uri()); g.evaluate("document.fonts.load('800 90px M','क')")
        for n in ID:
            for i in range(0,int(round(DUR[n]*FPS)),STEP): (TX/f'{n}_{i:04d}.png').write_bytes(base64.b64decode(g.evaluate(f'draw("{n}",{i/FPS})').split(',')[1]))
        b.close()
SR=48000
def sound():
    N=int(TOT*SR); L=np.zeros(N); r=np.random.default_rng(1); tt=np.arange(N)/SR
    def band(n,lo,hi,seed=0):                                    # noise between two frequencies
        w=np.fft.rfft(np.random.default_rng(seed).normal(0,1,n)); f=np.fft.rfftfreq(n,1/SR); w*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4); y=np.fft.irfft(w,n); return y/np.abs(y).std()/3
    def put(y,at,g=1): i=int(at*SR); k=min(len(y),N-i); L[i:i+k]+=y[:k]*g if k>0 else 0
    def seg(d,fn): return fn(np.arange(int(d*SR))/SR)
    fade=lambda y,a=.06,b=.10:y*np.minimum(1,np.arange(len(y))/(a*SR))*np.minimum(1,np.arange(len(y))[::-1]/(b*SR))
    def engine(d,f0,f1): 
        q=np.arange(int(d*SR))/SR; f=f0+(f1-f0)*q/d; ph=2*np.pi*np.cumsum(f)/SR; y=sum(np.sin(ph*k+k*k)/k**.8 for k in range(1,12)); y=np.tanh(y*.9)*(1+.35*np.sin(ph*.5)); return fade(y*.5+band(len(q),60,420,int(f0))*.6)
    for n,f0,f1,g in(('01',44,50,.20),('02',50,54,.10),('03',46,82,.16),('04',52,56,.13),('05',56,60,.12),('06',58,56,.14),('07',54,40,.13),('13',34,34,.14),('14',38,50,.15)): put(engine(DUR[n],f0,f1),T0[n],g)
    put(fade(band(int(DUR['03']*SR),250,1500,3)*np.linspace(.2,1,int(DUR['03']*SR))**1.5),T0['03'],.16)      # wind
    for n in('05','12','13'): put(fade(band(int(DUR[n]*SR),200,900,8)),T0[n],.05)
    for a in(.15,.45,.73): put(seg(.22,lambda q:np.sin(2*np.pi*(85-120*q)*q)*np.exp(-q*22)+.3*band(len(q),900,3000,5)*np.exp(-q*60)),T0['02']+a*3,.5)
    put(fade(band(int(DUR['04']*SR),3000,9000,6)*np.linspace(.2,1,int(DUR['04']*SR)),.5),T0['04'],.07)          # brake hiss
    horn=lambda d:seg(d,lambda q:fade(np.tanh(1.6*(np.sin(2*np.pi*311*q)+np.sin(2*np.pi*392*q)+.5*np.sin(2*np.pi*622*q))),.02,.06)); put(horn(.35),T0['05']+.5,.10); put(horn(.7),T0['05']+1.0,.12); put(horn(.30),T0['14']+2.6,.06); put(horn(.45),T0['14']+3.0,.06)
    def rocks(d,env,seed):                                       # many small stone hits
        y=np.zeros(int((d+.1)*SR)); q=np.random.default_rng(seed)
        for a in np.arange(0,d,1/420):
            v=env(a/d)*q.uniform(.1,1)**2
            if q.random()<env(a/d)+.05: f=q.uniform(500,2600); k=np.arange(int(.018*SR))/SR; i=int((a+q.uniform(0,.003))*SR); y[i:i+len(k)]+=np.sin(2*np.pi*f*k)*np.exp(-k*q.uniform(180,420))*v
        b=band(len(y),50,320,seed)*np.interp(np.arange(len(y))/len(y),np.linspace(0,1,50),[env(z) for z in np.linspace(0,1,50)]); return fade(y*.8+b*.8,.01)
    put(rocks(DUR['07']-.35,lambda e:min(1,e*12)*(1-.35*e),1),T0['07']+.35,.42); put(rocks(DUR['08'],lambda e:.75-.35*e,2),T0['08'],.22); put(rocks(DUR['10'],lambda e:max(0,.8*(1-e/.72)),3),T0['10'],.36); put(rocks(DUR['11']*.9,lambda e:.7*(1-e)**.7,4),T0['11'],.20); put(rocks(DUR['09']*.38,lambda e:.35*np.sin(np.pi*min(1,e))**2,5),T0['09']+DUR['09']*.38,.35)
    put(seg(.9,lambda q:np.sin(2*np.pi*(60-26*q)*q)*np.exp(-q*5)),T0['07']+.35,.7)
    for k in range(9): put(seg(.05,lambda q:np.sin(2*np.pi*1500*q)*np.exp(-q*90)),T0['11']+DUR['11']*.9*(1-(1-k/9)**1.0),.10)
    r2=np.random.default_rng(12)
    for n in('12','13'):
        for a in np.arange(.4,DUR[n]-.4,.75): f=r2.uniform(2600,3900); [put(seg(.09,lambda q:np.sin(2*np.pi*(f+900*np.sin(2*np.pi*14*q))*q)*np.sin(np.pi*q/.09)),T0[n]+a+j*.12,.035) for j in range(r2.integers(2,4))]
    for a in(1.0,3.6): put(seg(1.2,lambda q:band(len(q),250,2400,int(a*10))*np.sin(np.pi*q/1.2)**2),T0['06']+a,.16)   # air whoosh with the ramp zoom
    # music: low pulse while the brakes are gone, warm open chords after the answer, silence for a moment before it
    def note(f,d,a=.01,rel=.35): return seg(d,lambda q:(np.sin(2*np.pi*f*q)+.35*np.sin(4*np.pi*f*q+.4)+.12*np.sin(6*np.pi*f*q))*np.minimum(1,q/a)*np.minimum(1,(d-q)/rel))
    m=T0['06']-.45; k=0
    for a in np.arange(0,m-.2,.42): put(note((55,55,65.4,58.3)[(k//8)%4]*(1 if k%2==0 else 2),.36,.008,.25),a,.20 if k%2==0 else .10); put(seg(.05,lambda q:band(len(q),5000,12000,k)*np.exp(-q*80)),a+.21,.05); k+=1
    ch=[(110,164.8,220,277.2),(98,146.8,196,246.9),(123.5,185,246.9,293.7),(110,164.8,220,329.6)]; k=0
    for a in np.arange(T0['06'],TOT-.3,2.4):
        for f in ch[k%4]: put(note(f,min(2.7,TOT-a),.25,.8),a,.042)
        for j in range(8):
            if a+j*.3<TOT-.4: put(note(ch[k%4][(0,2,1,3,2,1,3,2)[j]]*2,.45,.006,.4),a+j*.3,.045)
        k+=1
    L[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR)); y=np.tanh(L*1.1); y/=np.abs(y).max()/.9
    with wave.open(str(O/'sound.wav'),'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32000).astype('i2').tobytes())
def build():
    fs=[(FR/n/f'{i:04d}.jpg',TX/f'{n}_{i:04d}.png') for n in ID for i in range(0,int(round(DUR[n]*FPS)),STEP)]; miss=[str(a) for a,b in fs if not a.exists()]; assert not miss,('missing',len(miss),miss[:3])
    for k,nm in((0,'a.txt'),(1,'b.txt')): (O/nm).write_text(''.join(f"file '{f[k].as_posix()}'\n" for f in fs))
    R=str(FPS//STEP); a=['ffmpeg','-v','error','-y','-r',R,'-f','concat','-safe','0','-i',str(O/'a.txt'),'-r',R,'-f','concat','-safe','0','-i',str(O/'b.txt'),'-i',str(O/'sound.wav')]+(['-i',VO] if VO else [])
    au='[2:a]volume=.32[m];[3:a]acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,apad[v0];[m][v0]amix=2:duration=first:normalize=0,loudnorm=I=-13.2:TP=-1.2[s]' if VO else '[2:a]loudnorm=I=-16:TP=-1.5[s]'
    subprocess.run(a+['-filter_complex',f"[0:v]setpts=N/{R}/TB,scale=1080:1920:flags=lanczos,unsharp=5:5:.5[p];[1:v]setpts=N/{R}/TB[q];[p][q]overlay=format=rgb,fps=30,format=yuv420p[v];{au}",'-map','[v]','-map','[s]','-t',str(TOT),'-c:v','h264_nvenc','-cq','27','-maxrate','14M','-bufsize','28M','-preset','p6','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',str(O/'draft.mp4')],check=True); print(O/'draft.mp4',os.path.getsize(O/'draft.mp4')//1024,'KB',TOT,'s')
if __name__=='__main__':
    if os.environ.get('ONLY')!='build': texts(); sound()
    if os.environ.get('ONLY')!='prep': build()
