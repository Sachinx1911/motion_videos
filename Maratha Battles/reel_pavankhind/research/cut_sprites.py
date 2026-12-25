# Cut magenta-screen sheets from Flow into square sprites. usage: cut_sprites.py sheet.png outdir prefix count scale_m [rot]
import sys, numpy as np
from PIL import Image
from collections import deque
p,out,pre,n=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]); flip=len(sys.argv)>5 and sys.argv[5]=='180'
im=Image.open(p).convert('RGB'); a=np.asarray(im).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
bg=np.median(np.concatenate([a[:20].reshape(-1,3),a[-20:].reshape(-1,3)]),0); mg=np.minimum(r,b)-g              # how magenta
ref=min(bg[0],bg[2])-bg[1]; al=np.clip(1-(mg-ref*.12)/(ref*.5),0,1)
# remove magenta spill
lim=g+np.maximum(0,(1-al))*0+18; m=np.minimum(r,b)>lim; ex=np.minimum(r,b)-lim; r2=np.where(m,r-ex,r); b2=np.where(m,b-ex,b); rgba=np.dstack([r2,g,b2,al*255]).clip(0,255).astype('uint8')
s=8; sm=np.asarray(Image.fromarray((al*255).astype('uint8')).resize((im.width//s,im.height//s),Image.BOX))>40; seen=np.zeros_like(sm); boxes=[]
for y,x in zip(*np.where(sm)):
    if seen[y,x]: continue
    q=deque([(y,x)]); seen[y,x]=1; pts=[]
    while q:
        i,j=q.popleft(); pts.append((i,j))
        for di in(-1,0,1):
            for dj in(-1,0,1):
                u,v=i+di,j+dj
                if 0<=u<sm.shape[0] and 0<=v<sm.shape[1] and sm[u,v] and not seen[u,v]: seen[u,v]=1; q.append((u,v))
    P=np.array(pts); boxes.append((len(pts),P[:,0].min()*s,P[:,1].min()*s,(P[:,0].max()+1)*s,(P[:,1].max()+1)*s))
boxes=sorted(boxes,reverse=True)[:n]; boxes.sort(key=lambda b:(round((b[1]+b[3])/2/(im.height/ (4 if n==12 else 2)) -.5),b[2])); S=max(max(b[3]-b[1],b[4]-b[2]) for b in boxes); print(len(boxes),'largest side',S,[ (b[4]-b[2],b[3]-b[1]) for b in boxes])
if pre=='rock_': S=None
R=Image.fromarray(rgba)
for i,(c,y0,x0,y1,x1) in enumerate(boxes):
    k=S or max(y1-y0,x1-x0); k=int(k*1.04); cy,cx=(y0+y1)//2,(x0+x1)//2; t=Image.new('RGBA',(k,k)); t.paste(R.crop((x0,y0,x1,y1)),(k//2-(cx-x0),k//2-(cy-y0)))
    if flip: t=t.rotate(180)
    t.resize((192,192) if pre=='rock_' else (256,256),Image.LANCZOS).save(f'{out}/{pre}{i}.png')
