# night relief map, EAST UP: Panhala top, Vishalgad bottom. Real elevation (AWS Terrarium tiles z12), hillshade.
import glob,math,json,sys,numpy as np
from PIL import Image
T={}
for f in glob.glob('dem12/*.png'):
    _,x,y=f[6:-4].split('_'); a=np.asarray(Image.open(f).convert('RGB')).astype(float); T[int(x),int(y)]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
x0=min(k[0] for k in T);y0=min(k[1] for k in T);x1=max(k[0] for k in T);y1=max(k[1] for k in T)
D=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
for (x,y),a in T.items(): D[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a
n=2**12*256; mpp=40075016/n*math.cos(math.radians(16.86)); print(D.shape,'m/px',mpp,D.min(),D.max())
D=np.rot90(D,1)      # counter-clockwise: east goes to the top, north to the left
H,W=D.shape
def px(lat,lon):
    X=(lon+180)/360*n-x0*256; Y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n-y0*256
    return Y, H-X      # after rot90 ccw: new col = old row, new row = width - old col
im=Image.fromarray(D.astype('float32')).resize((W*2,H*2),Image.BICUBIC); D2=np.asarray(im)
gy,gx=np.gradient(D2,mpp/2)
def shade(dx,dy,z): 
    l=np.sqrt(gx**2*4+gy**2*4+1); return np.clip((-gx*2*dx-gy*2*dy+z)/l/math.sqrt(dx*dx+dy*dy+z*z),0,1)
s=.75*shade(-.7,-.7,.8)+.25*shade(.8,-.2,.9)
h=np.clip((D2-60)/950,0,1)
lo=np.array([10,20,30.]);mid=np.array([44,74,86.]);hi=np.array([150,176,178.])
c=np.where(h[...,None]<.6,lo+(mid-lo)*(h[...,None]/.6),mid+(hi-mid)*((h[...,None]-.6)/.4))
rgb=c*(.35+1.15*s[...,None]); Image.fromarray(np.clip(rgb,0,255).astype('uint8')).save('relief.png')
P={'panhala':(16.8090,74.1090),'masai':(16.8153,74.0493),'karpe':(16.845,73.945),'patewadi':(16.9073,73.8834),'pandharpani':(16.8781,73.8491),'pass':(16.8895,73.8116),'gajapur':(16.8996,73.7897),'vishalgad':(16.9063,73.7438),'camp':(16.80,74.16)}
print(W*2,H*2,'px per km',2000/mpp); print({k:[round(v*2) for v in px(*p)] for k,p in P.items()})
