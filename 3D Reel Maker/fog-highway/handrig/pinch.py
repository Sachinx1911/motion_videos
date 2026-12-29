"""The right hand on the end of the lamp switch: thumb on the driver's side, index and middle finger behind it. Fifteen starts, the best one is written to grips.json. python3 handrig/pinch.py"""
import sys,json; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import solve as S, numpy as np
from solve import *
from concurrent.futures import ProcessPoolExecutor
def mat(loc,eul): m=np.eye(4); m[:3,:3]=Ro.from_euler('xyz',eul).as_matrix(); m[:3,3]=loc; return m
WM=mat((.36,.36,.905),(np.radians(66),0,0)); KM=mat((.565,.452,.945),(0,-.22,.12)); inK=lambda q:(np.linalg.inv(KM)@np.r_[q,1])[:3]
Mi=np.linalg.inv(np.linalg.inv(KM)@WM); EL=inK(np.array([.74,.02,.78]))
def rod(x): a=np.hypot(x[...,1],x[...,2]); return np.where(np.abs(x[...,0])<.031,a-.0125,np.hypot(np.maximum(a-.0125,0),np.abs(x[...,0])-.031))
def arm(x): return np.where(x[...,0]<-.02,np.hypot(x[...,1],x[...,2])-.0075,1)
allk=lambda x:np.minimum(np.minimum(rod(x),arm(x)),rim(x@Mi[:3,:3].T+Mi[:3,3])-.004)
def parts(p):
    x,R,T=skin(p); m=lambda k:x[pad[k]].mean(0)
    # pads: index and middle on the far side (+y), thumb on the driver's side (-y), little curl in the other two
    a,b,c=m((2,3)),m((3,3)),m((1,3)); t=[]
    for q,tx,y,k in((a,-.008,.0145,110),(b,.012,.0145,90),(c,.002,-.0145,110)): t+=[(q[0]-tx)*40,(q[1]-y)*k,q[2]*50]
    n=[(near(rod(x[pad[i,3]]),5)+.0003)*150 for i in(1,2,3)]
    w=ix['wrist']; fa=un(R[ix['lowerarm02']]@(HD[ix['lowerarm01']]-wr)); e=list((fa-un(EL-p[3:6]))*1.2)
    s=[(p[19]-50)*.008,(p[23]-55)*.008,(p[20]-55)*.006,(p[24]-58)*.006]
    return dict(lim=limits(p),ap=apart(R,T),pen=list(pen(x,allk,.001)),t=t,n=n,e=e,s=s)
cost=lambda p:np.array(sum(parts(p).values(),[]))
def go(k):
    d,q,o=k; f=un(np.array(d,float)); q=np.array(q,float); q=un(q-f*(q@f)); B=np.stack([f,q,np.cross(f,q)],1); A=np.stack([DIR,PN,np.cross(DIR,PN)],1); R0=B@A.T
    p=np.zeros(31); p[:3]=Ro.from_matrix(R0).as_rotvec(); p[3:6]=-R0@(np.mean([MC[2],MC[3]],0)+DIR*.045+PN*.035-wr); p[10:26]=o
    s=least_squares(cost,p,max_nfev=45,x_scale=np.r_[np.full(3,.3),np.full(3,.02),np.full(25,20.)]); return s.cost,s.x
if __name__=='__main__':
    o=np.r_[np.tile([0,45,35,15],2),np.tile([0,52,60,32],2)]; st=[(d,q,o) for d in((-.9,.35,.2),(-.7,.6,.3),(-.45,.75,.5),(-.8,.1,.6),(-.3,.5,.8)) for q in((-.2,-.8,.3),(-.2,-.5,-.8),(-.3,-.9,-.4))]
    with ProcessPoolExecutor(5) as ex: res=sorted(ex.map(go,st),key=lambda r:r[0])
    print([round(r[0],2) for r in res]); p=res[0][1]; print({k:round(float(np.sum(np.square(v)))/2,2) for k,v in parts(p).items()},p.round(1).tolist())
    x,R,T=skin(p); print('deepest mm',allk(x[handv]).min()*1e3,[ (k,(x[pad[k]].mean(0)*1e3).round()) for k in((1,3),(2,3),(3,3))],'wrist',p[3:6].round(3),'hand dir',(R[ix['wrist']]@DIR).round(2),'palm',(R[ix['wrist']]@PN).round(2))
    G=json.load(open(H+'/grips.json')); G['pinch']=dict(p=p.tolist(),R=R.tolist(),T=T.tolist()); json.dump(G,open(H+'/grips.json','w'))
