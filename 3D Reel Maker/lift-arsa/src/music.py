import sys,subprocess,os,numpy as np
sys.path.insert(0,'D:/website projects/Motion Video/motion_videos/.claude/skills/blender-3d-marathi/scripts')
import sound as S
D=44.5; S.start(D); put=S.put
B=.5  # 120 bpm
ch=[(50,57,62,66),(47,54,62,66),(43,55,59,62),(45,57,61,64)]
mel=[0,2,4,5,4,2,3,1]
t=0;b=0
while t<D-.6:
    c=ch[int(t//4)%4]; dark=28.3<=t<30.7
    if b%8==0: put(S.pad(c,min(4.3,D-t)),t,.34)
    if not dark:
        if b%2==0: put(S.drum(),t,.34)
        put(S.tik(),t+B/2,.12,.3)
        n=S.BHOOP[(mel[b%8]+(b//8)%3)%9]
        if b%4!=3: put(S.pluck(n,1.1),t,.30,.35*(-1)**b)
        put(S.pluck(c[1+b%3]+12,.8,.5),t+B/2,.13,-.3*(-1)**b)
    elif b%4==0: put(S.pluck(c[0],1.8),t,.3)
    t+=B;b+=1
SFX='D:/website projects/Motion Video/Sound Effects/'
TL=[[0, 1.25, 1.35], [1.25, 2.3, 1.3], [2.3, 4.05, 1.2], [4.05, 5.2, 1.15], [5.2, 7.4, 1.0], [7.4, 8.55, 1.4], [8.55, 11.1, 0.85], [11.1, 12.9, 1.05], [12.9, 14.6, 1.3], [14.6, 16.2, 1.25], [16.2, 18.9, 0.78], [18.9, 20.25, 1.4], [20.25, 22.0, 1.3], [22.0, 24.2, 0.95], [24.2, 25.5, 1.2], [25.5, 28.35, 0.8], [28.35, 29.5, 1.5], [29.5, 30.8, 1.7], [30.8, 34.0, 0.84], [34.0, 35.65, 1.35], [35.65, 38.9, 0.92], [38.9, 44.5, 0.8]]
OLD=[0, 1.75, 3.2, 5.3, 7, 9.3, 11.5, 13.6, 15.5, 18, 20, 22.1, 24.5, 26.9, 29, 31.2, 33.5, 36, 38.5, 41.2, 43.5, 46.5, 51]
def new(o):
    i=max(k for k in range(22) if OLD[k]<=o+1e-6); return TL[i][0]+(o-OLD[i])/TL[i][2]
def fx(name,at,g,mx=2.5):
    at=new(at)
    r=subprocess.run(['ffmpeg','-v','error','-i',SFX+name+'.mp3','-ac','1','-ar','48000','-t',str(mx),'-f','f32le','-'],capture_output=True)
    x=np.frombuffer(r.stdout,'f4').astype(float); assert len(x),name
    x=x/np.abs(x).max(); i=np.argmax(np.abs(x)>.04); x=x[i:]; x[-2000:]*=np.linspace(1,0,min(2000,len(x)))
    put(x,at,g)
for n,a,g in [('Service Bell Ping',.15,.5),('Soft Air Whoosh',.4,.35),('Wrong Answer Buzzer',5.35,.25),('Cinematic Bass Whoosh',6.9,.4),
 ('Soft Bubble Pop',11.6,.4),('Spinning Wheel Clicks',13.6,.3),('Cash Register Cha Ching',18.1,.4),('Soft Air Whoosh',20.3,.4),('Snappy Wood Tap',21.75,.7),
 ('Magic Sparkle Chime',22.2,.4),('Spinning Wheel Clicks',27.1,.15),('Magical Sparkle Chime',31.2,.4),('Deep Bass Boom',33.5,.4),('Service Bell Ping',36.3,.4),
 ('Wrong Answer Buzzer',39.9,.22),('Two-Tone Magic Ding',41.7,.35),('Success Chime Ding',45.4,.4),('Soft Bubble Pop',46.7,.4),('Service Bell Ping',49.3,.35)]: fx(n,a,g)
S.save('music.wav')
subprocess.run(['ffmpeg','-v','error','-y','-i','music.wav','-b:a','160k','music.mp3'],check=True)
