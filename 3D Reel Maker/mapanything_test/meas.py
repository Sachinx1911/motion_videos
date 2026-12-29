# true points on the truck side and road, found in each picture, distance between them in the raw 3D of the program
import numpy as np,json,sys; S,npz=sys.argv[1:]; X=np.load(S+'/'+npz); T=json.load(open(S+'/truth.json')); n=len(X['cam']); H,W=X['mask'].shape[1:]; f=30/36*W; TT=np.array(T['T'])
P={'side back low':(1.27,-2.2,1.35),'side front low':(1.27,4.3,1.35),'side back top':(1.27,-2.2,2.55),'side mid':(1.27,1,2.0)}
pr=[('side back low','side front low'),('side back low','side back top'),('side back low','side mid')]
for i in range(n):
    M=np.linalg.inv(np.array(T['cam'][i])); G={}
    for k,p in P.items():
        q=M@TT@np.r_[p,1]; u,v=W/2+f*q[0]/-q[2],H/2-f*q[1]/-q[2]; a,b=int(round(v)),int(round(u))
        if 3<a<H-3 and 3<b<W-3: s=X['pts'][i,a-2:a+3,b-2:b+3].reshape(-1,3); G[k]=(np.median(s,0),-q[2],np.median(X['depth'][i,a-2:a+3,b-2:b+3]))
    print(i,[f"{np.linalg.norm(G[a][0]-G[b][0]):.2f} (true {np.linalg.norm(np.subtract(P[a],P[b])):.2f})" for a,b in pr if a in G and b in G],'depth',[f'{g[2]:.1f} (true {g[1]:.1f})' for g in list(G.values())[:1]])
