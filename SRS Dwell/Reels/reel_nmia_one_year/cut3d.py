# Cut elements out of the old Blender frames (site/a/bg/f_####.jpg, grey studio) for the 2D build.
# Object = ISNet mask minus the grey studio bg connected to the box border (no baked shadow).
# Usage (reel folder): python cut3d.py            (all of LIST)   |   python cut3d.py name ...
import numpy as np, cv2, os, sys
from PIL import Image
from scipy import ndimage
LIST={ # name: (frame, x0,y0,x1,y1, mode)  mode 1 = ISNet mask, 2 = ISNet + colour key (grey concrete parts)
 'airport':   (3240, 0,0,1080,1920, 1),
 'airport_tl':(60,   0,0,1080,1920, 1),
 'plane_side':(390,  0,1150,1080,1800, 1),
 'gates':     (450,  0,300,1080,1150, 1),
 'calendar':  (540,  0,500,1080,1330, 1),
 'board':     (825,  0,0,1080,1920, 1),
 'map':       (1310, 0,0,1080,1920, 1),
 'towers':    (2320, 0,0,1080,1920, 2),
 'tower_one': (2100, 160,550,1080,1290, 2),
 'plane_up':  (1740, 560,640,1080,875, 1),
 'house':     (2460, 0,380,470,800, 1),
 'coins_plane':(2640,600,400,1080,820, 1),
 'scanner':   (2910, 0,800,1080,1450, 1),
 'stopwatch': (3000, 250,450,850,1010, 1),
 'atc':       (3000, 740,850,1080,1380, 2),
 'car_side':  (3120, 480,1200,1080,1540, 1),
}
S=None
def isnet(im):
    global S
    import onnxruntime as ort
    if S is None: S=ort.InferenceSession(os.path.expanduser('~/.u2net/isnet.onnx'),providers=['CPUExecutionProvider'])
    h,w=im.shape[:2]
    x=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)/255.0-0.5
    o=S.run(None,{S.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0]
    o=(o-o.min())/(o.max()-o.min()+1e-8)
    return cv2.resize(o,(w,h),interpolation=cv2.INTER_LINEAR)
def cut(name):
    f,x0,y0,x1,y1,ks=LIST[name]
    im=cv2.cvtColor(cv2.imread('site/a/bg/f_%04d.jpg'%f),cv2.COLOR_BGR2RGB).astype(np.float32)[y0:y1,x0:x1]
    h,w=im.shape[:2]
    edge=np.concatenate([im[:4].reshape(-1,3),im[-4:].reshape(-1,3),im[:,:4].reshape(-1,3),im[:,-4:].reshape(-1,3)])
    ref=np.median(edge,0); L=im.mean(2); refL=ref.mean()
    d=np.abs(im-ref).max(2); sat=im.max(2)-im.min(2); tint=im[...,2]-im[...,0]
    bgc=d<10
    lab,_=ndimage.label(bgc); bord=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]))
    bg=np.isin(lab,bord[bord>0])
    # soft shadows: same bluish tint as the studio, a bit darker, connected to bg
    sh=(sat<14)&(tint>1)&(tint<14)&(L<refL)&(L>refL-70)
    lab2,_=ndimage.label(sh|bg); keep=np.unique(lab2[bg]); bgx=np.isin(lab2,keep[keep>0])
    m=isnet(im.astype(np.uint8))
    fg=(m>0.5)&~bg
    if ks==2: fg|=~bgx
    fg=ndimage.binary_opening(fg,iterations=1)
    lab3,k3=ndimage.label(fg)
    if k3>1:
        s=ndimage.sum(fg,lab3,range(1,k3+1)); fg=np.isin(lab3,[i+1 for i,v in enumerate(s) if v>s.max()*0.004])
    fg=ndimage.binary_fill_holes(fg)
    a=np.clip(cv2.GaussianBlur(fg.astype(np.float32),(0,0),1.0)*1.5-0.25,0,1)
    alpha=a   # no baked floor shadow (it was noisy); scenes.js adds a soft CSS drop-shadow
    rgb=np.where(a[...,None]>0.02,im,0)
    rgba=np.dstack([rgb,alpha*255]).astype(np.uint8)
    ys,xs=np.where(alpha>0.03);p=6
    yy0,yy1,xx0,xx1=max(0,ys.min()-p),min(h,ys.max()+p),max(0,xs.min()-p),min(w,xs.max()+p)
    o=Image.fromarray(rgba[yy0:yy1,xx0:xx1]); os.makedirs('site/a/cut',exist_ok=True)
    o.save('site/a/cut/%s.png'%name); print(name,o.size,'edges',[yy0==0,yy1==h,xx0==0,xx1==w])
if __name__=='__main__':
    for n in (sys.argv[1:] or LIST): cut(n)
