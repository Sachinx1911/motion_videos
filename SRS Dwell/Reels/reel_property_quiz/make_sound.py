"""Own sounds of this reel: sfx/tk.wav (clock tick), sfx/tudung.wav (right answer), music.wav (quiet quiz bed that follows the questions). All made in code."""
import numpy as np, wave, json
from scipy.signal import butter, sosfilt
SR=44100;END=84.5;r=np.random.default_rng(3)
def save(f,x,pk):
    x=x/np.abs(x).max()*pk;w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
t=np.arange(int(.09*SR))/SR
save('sfx/tk.wav',np.sin(2*np.pi*1900*t)*np.exp(-t/.007)+.5*np.sin(2*np.pi*950*t)*np.exp(-t/.012),.9)
n=int(1.35*SR);t=np.arange(n)/SR;x=np.zeros(n)
def bell(f,at,dec,v):
    k=t-at;m=k>=0;e=np.where(m,np.minimum(1,np.maximum(k,0)/.003)*np.exp(-np.maximum(k,0)/dec),0)
    return v*e*(np.sin(2*np.pi*f*k)+.35*np.sin(2*np.pi*2*f*k)*np.exp(-np.maximum(k,0)/.12)+.18*np.sin(2*np.pi*3.01*f*k)*np.exp(-np.maximum(k,0)/.06))
x=bell(783.99,0,.16,.8)+bell(1174.66,.12,.36,1)+bell(587.33,.12,.3,.35)+np.where(t<.4,.7*np.sin(2*np.pi*(150+60*np.exp(-t*30))*t)*np.exp(-t/.05),0)
x*=np.minimum(1,(1.35-t)/.15);save('sfx/tudung.wav',x,.95)
# ---- music: soft marimba notes on eighths + round bass; minor and lower in the hard part, bright at the end
C=json.load(open('out/marks.json'));N=int(END*SR);mu=np.zeros(N);e8=.3
f=lambda m:440*2**((m-69)/12)
def note(at,m,v,dec,h=.25):
    i=int(at*SR)
    if i>=N:return
    k=np.arange(min(int(dec*5*SR),N-i))/SR;mu[i:i+len(k)]+=v*np.minimum(1,k/.004)*np.exp(-k/dec)*(np.sin(2*np.pi*f(m)*k)+h*np.sin(2*np.pi*4*f(m)*k)*np.exp(-k/.03))
EASY=[(48,[60,64,67]),(45,[57,60,64]),(41,[57,60,65]),(43,[59,62,67])];HARD=[(45,[57,60,64]),(41,[57,60,65]),(38,[57,62,65]),(40,[56,59,64])]
pat=[0,None,1,2,None,1,2,None];i=0
while i*e8<END-1.5:
    at=i*e8;hard=C['T1']<=at<C['F0'];pr=HARD if hard else EASY;root,ch=pr[(i//8)%4];p=pat[i%8]
    if p is not None:note(at,ch[p]+(0 if hard else 12),.26,.17)
    if i%4==0:note(at,root-(12 if hard else 0),.42,.32,0)
    if at>=C['F0'] and i%2==1:note(at,ch[(i//2)%3]+24,.1,.2)
    i+=1
g=np.ones(N);tt=np.arange(N)/SR
for a,b in C['wait']:   # quiet while the clock ticks, back with the answer
    g*=1-.75*np.clip((tt-a)/.15,0,1)*np.clip((b-tt)/.05+1,0,1)
g*=np.clip((END-.2-tt)/1.6,0,1);save('music.wav',lp(mu,5000)*g,.8);print('ok')
