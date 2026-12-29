"""Finds the bone angles with which a real hand (hand.npz) holds the steering wheel (the lamp switch: pinch.py): finger pads touch, nothing goes in, joints stay within human limits. python3 solve.py -> grips.json"""
import numpy as np,json,os,sys
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
H=os.path.dirname(os.path.abspath(__file__)); D=np.load(H+'/hand.npz'); V,F,W,HD,TL,PA=[D[k] for k in('V','F','W','head','tail','parent')]; K=[str(x)[:-2] for x in D['names']]; ix={k:i for i,k in enumerate(K)}; nB=len(K); un=lambda a:a/np.linalg.norm(a,axis=-1,keepdims=True)
fn=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]]); N=np.zeros_like(V); [np.add.at(N,F[:,j],fn) for j in range(4)]; N=un(N)
MC={i:HD[ix[f'finger{i}-1']] for i in(2,3,4,5)}; wr=HD[ix['wrist']]; DIR=un(np.mean(list(MC.values()),0)-wr); LAT=MC[2]-MC[5]; LAT=un(LAT-DIR*(LAT@DIR)); PN=np.cross(LAT,DIR); tip=np.mean([TL[ix[f'finger{i}-3']]-HD[ix[f'finger{i}-1']] for i in(2,3,4,5)],0); PN*=np.sign(PN@tip)     # out of the palm
FX={}                                                                                          # bending axis of every finger
for i in(2,3,4,5): d=un(TL[ix[f'finger{i}-3']]-HD[ix[f'finger{i}-1']]); a=un(HD[ix[f'finger{i}-2']]-HD[ix[f'finger{i}-1']]); b=un(TL[ix[f'finger{i}-3']]-HD[ix[f'finger{i}-3']]); c=np.cross(a,b); c=c if np.linalg.norm(c)>.15 else np.cross(d,PN); c=un(un(c)+un(np.cross(d,PN))); FX[i]=c
a=un(HD[ix['finger1-2']]-HD[ix['finger1-1']]); td=un(TL[ix['finger1-3']]-HD[ix['finger1-2']]); FX[1]=un(np.cross(td,un(DIR*-.1+PN*.55-LAT*.9)))                             # thumb bends across the palm
rv=lambda ax,deg:Ro.from_rotvec(np.asarray(ax)*np.radians(deg)).as_matrix()
order=[]; seen=set()
def _ord(i):
    if i in seen: return
    if PA[i]>=0: _ord(PA[i])
    seen.add(i); order.append(i)
[_ord(i) for i in range(nB)]
# numbers: 0-2 turn, 3-5 place, 6-7 wrist, 8-9 cup of the palm (ring, little), 10-25 four fingers (spread, three joints), 26-28 thumb root, 29-30 thumb joints
def bones(p):
    L=[np.eye(3)]*nB
    L[ix['wrist']]=Ro.from_rotvec(p[0:3]).as_matrix(); L[ix['metacarpal3']]=rv(np.cross(DIR,PN),p[8]*.6); L[ix['metacarpal4']]=rv(np.cross(DIR,PN),p[8])
    for k,i in enumerate((2,3,4,5)): q=p[10+4*k:14+4*k]; L[ix[f'finger{i}-1']]=rv(PN,q[0])@rv(FX[i],q[1]); L[ix[f'finger{i}-2']]=rv(FX[i],q[2]); L[ix[f'finger{i}-3']]=rv(FX[i],q[3])
    L[ix['finger1-1']]=Ro.from_rotvec(np.radians(p[26:29])).as_matrix(); L[ix['finger1-2']]=rv(FX[1],p[29]); L[ix['finger1-3']]=rv(FX[1],p[30])
    R=np.zeros((nB,3,3)); T=np.zeros((nB,3))                                                    # x -> R x + T, in the space of the target
    w=ix['wrist']
    for b in order:
        pa=PA[b]
        if b==w: R[b]=L[b]; T[b]=p[3:6]-R[b]@HD[b]
        elif K[b].startswith('lower'): continue
        else: R[b]=R[pa]@L[b]; T[b]=R[pa]@HD[b]+T[pa]-R[b]@HD[b]
    f=Ro.from_rotvec(np.radians(p[6])*un(np.cross(DIR,PN))+np.radians(p[7])*PN).as_matrix()      # the fore arm bends against the hand
    for k in('lowerarm02','lowerarm01'): b=ix[k]; R[b]=R[w]@f; T[b]=p[3:6]-R[b]@wr
    return R,T
def skin(p): R,T=bones(p); X=np.einsum('bij,vj->bvi',R,V)+T[:,None]; return np.einsum('vb,bvi->vi',W,X),R,T
pal=N@PN; tw=un(np.cross(FX[1],td)); tw*=np.sign(tw@(PN*.55-LAT*.9)); pad={}
for i in(2,3,4,5):
    for j in(1,2,3): b=ix[f'finger{i}-{j}']; o=np.cross(FX[i],un(TL[b]-HD[b])); pad[i,j]=np.where((W[:,b]>.55)&(N@o>.55))[0]
for j in(2,3): b=ix[f'finger1-{j}']; pad[1,j]=np.where((W[:,b]>.6)&(N@tw>.5))[0]
hm=sum(W[:,ix[k]] for k in K if k.startswith('meta') or k=='wrist'); pad['palm']=np.where((hm>.7)&(pal>.6)&((V-wr)@DIR>.045))[0]; handv=np.where((V-wr)@DIR>-.01)[0]

RR,rr=.235*.86,.0160
def rim(x): return np.hypot(np.hypot(x[...,0],x[...,1])-RR,x[...,2])-rr
near=lambda d,n=6:np.sort(d)[:n].mean()
LIM=[(-14,14),(-5,88),(0,100),(0,62)]
def limits(p):
    r=[]
    for k in range(4):
        for j,(a,b) in enumerate(LIM): q=p[10+4*k+j]; r.append((max(0,q-b)+max(0,a-q))*.12)
        r.append((p[13+4*k]-.55*p[12+4*k])*.006); r.append(p[10+4*k]*.012)
    for k in range(3): r+=[(p[11+4*k]-p[15+4*k])*.004,(p[12+4*k]-p[16+4*k])*.004]                  # neighbours bend alike
    r+=[max(0,abs(p[6])-32)*.05,max(0,abs(p[7])-16)*.05,p[6]*.004,p[7]*.006,(max(0,p[8]-14)+max(0,-p[8]))*.15,p[9]*.01,*(p[26:29]*.004),(max(0,abs(p[29])-38))*.05,(max(0,p[30]-55)+max(0,-12-p[30]))*.05,p[29]*.004,p[30]*.003]; return r
SEG=[(2,3),(3,4),(4,5)]
def apart(R,T):
    P=lambda b,x:R[ix[b]]@x+T[ix[b]]; J={i:[P(f'finger{i}-{j}',.5*(HD[ix[f'finger{i}-{j}']]+TL[ix[f'finger{i}-{j}']])) for j in(1,2,3)]+[P(f'finger{i}-3',TL[ix[f'finger{i}-3']])] for i in(1,2,3,4,5)}; r=[]
    for a,b in SEG: r+=[max(0,(.0172 if b<5 else .0158)-np.linalg.norm(x-y))*90 for x,y in zip(J[a],J[b])]+[max(0,np.linalg.norm(x-y)-.0225)*40 for x,y in zip(J[a][1:],J[b][1:])]
    return r+[max(0,.021-np.linalg.norm(x-y))*90 for x in J[1][1:] for y in J[2]+J[3]]
def pen(x,sdf,lim=.0012): d=sdf(x[handv]); q=np.minimum(d+lim,0); return q[np.argsort(q)[:60]]*160
def c0(i,x,c,Tn): m=x[pad[i,3]].mean(0); h=np.array([m[0],m[1],0]); return un(h)*RR            # middle of the rim next to this finger
def grip(ang,elbow):
    a=np.radians(ang); E=np.array([np.cos(a),np.sin(a),0]); Tn=np.array([-np.sin(a),np.cos(a),0]); Z=np.array([0,0,1.]); c=E*RR
    def cost(p):
        x,R,T=skin(p); r=limits(p)+apart(R,T)+list(pen(x,rim)); w=ix['wrist']
        for i in(2,3,4,5): r+=[(near(rim(x[pad[i,j]]),5)+.0003)*k for j,k in((1,45),(2,110),(3,130))]
        for i in(2,3,4,5):                                                                     # each joint lies on its own side of the rim: behind it, inside it, back in front
            for j,ph,k in((1,-92,26),(2,-160,30),(3,148,30)): q=np.radians(ph); r+=list((x[pad[i,j]].mean(0)-c0(i,x,c,Tn)-(E*np.cos(q)+Z*np.sin(q))*(rr+.002))@np.stack([E,Z],1)*k)
        q=np.radians(68); r+=list((x[pad[1,3]].mean(0)-c0(1,x,c,Tn)-(E*np.cos(q)+Z*np.sin(q))*(rr+.002))@np.stack([E,Z],1)*30)
        r+=[(near(rim(x[pad[1,3]]),6)+.0003)*150,(near(rim(x[pad[1,2]]),6)-.001)*40,(near(rim(x[pad['palm']]),10)+.0003)*130]
        tdr=R[ix['finger1-3']]@un(TL[ix['finger1-3']]-HD[ix['finger1-3']]); r+=[max(0,.80-tdr@Tn)*4]; tp=R[ix['finger1-3']]@TL[ix['finger1-3']]+T[ix['finger1-3']]; r+=[max(0,.003-tp[2])*120]                       # thumb lies along the rim on the driver's side
        la=R[w]@LAT; r+=[(1-la@Tn)*2.2]; mc=np.mean([R[ix[f'finger{i}-1']]@HD[ix[f'finger{i}-1']]+T[ix[f'finger{i}-1']] for i in(2,3,4,5)],0); r+=[(mc-c)@Tn*30]
        fa=un(R[ix['lowerarm02']]@(HD[ix['lowerarm01']]-wr)); wp=p[3:6]; r+=list((fa-un(elbow-wp))*2.2); return np.array(r)
    best=None
    for up,b in((.052,(0,50,58,42)),(.060,(0,62,62,45)),(.045,(0,40,50,35))):                      # wrist nearer the driver, knuckles behind the rim, palm on its outside
        w0,k0=c+E*.040+Z*up,c+E*.024-Z*.026; f=un(k0-w0); pn=un(-E-f*(-E@f)); B=np.stack([f,pn,np.cross(f,pn)],1); A=np.stack([DIR,PN,np.cross(DIR,PN)],1); R0=B@A.T; p=np.zeros(31); m=np.mean(list(MC.values()),0); p[:3]=Ro.from_matrix(R0).as_rotvec(); p[3:6]=k0-R0@(m-wr); p[10:26]=np.tile(b,4); tilt=up
        if R0.dot(LAT)@Tn<0: print('thumb points down?')
        s=least_squares(cost,p,method='trf',max_nfev=45,x_scale=np.r_[np.full(3,.3),np.full(3,.02),np.full(25,20.)]); print(ang,tilt,round(s.cost,3),flush=True)
        if best is None or s.cost<best.cost: best=s
    return best.x
if __name__=='__main__':
    from concurrent.futures import ThreadPoolExecutor
    def mat(loc,eul): m=np.eye(4); m[:3,:3]=Ro.from_euler('xyz',eul).as_matrix(); m[:3,3]=loc; return m
    WM=mat((.36,.36,.905),(np.radians(66),0,0)); KM=mat((.565,.452,.945),(0,-.22,.12)); inW=lambda q:(np.linalg.inv(WM)@np.r_[q,1])[:3]; inK=lambda q:(np.linalg.inv(KM)@np.r_[q,1])[:3]; EL=np.array([.70,.00,.80]); out={}
    out=json.load(open(H+'/grips.json')) if os.path.exists(H+'/grips.json') else {}
    p=grip(30,inW(EL)); x,R,T=skin(p); d=rim(x[handv]); CS=lambda q:(round((np.hypot(q[0],q[1])-RR)*1e3),round(q[2]*1e3)); [print(i,[CS(R[ix[f'finger{i}-{j}']]@HD[ix[f'finger{i}-{j}']]+T[ix[f'finger{i}-{j}']]) for j in(1,2,3)],CS(R[ix[f'finger{i}-3']]@TL[ix[f'finger{i}-3']]+T[ix[f'finger{i}-3']])) for i in(1,2,3,4,5)]; print('grip: deepest',round(d.min()*1000,2),'mm; pads mm',{str(k):round(near(rim(x[v]),5)*1000,1) for k,v in pad.items()}); out['grip']=dict(p=p.tolist(),R=R.tolist(),T=T.tolist())
    json.dump(out,open(H+'/grips.json','w'))
