# a new building stands in the photos: camera and ground only from MapAnything + one known length (6.5 m on the truck side)
import sys,os,json; sys.dont_write_bytecode=True; L='/Users/sachinthombare/Web Projects/Motion Videos/3D Reel Maker/3d-reel-skill/3d-realistic-reel/lib'; sys.path.insert(0,L); H=os.path.expanduser('~/mapanything-test'); O=H+'/truck'
import engine; engine.start(O,'t',1036,784,40,False); from engine import *; import engine as E; sc=E.sc; r=sc.render; r.threads_mode='FIXED'; r.threads=4
X=np.load(O+'/'+sys.argv[-1]); T=json.load(open(O+'/truth.json')); hh,ww=X['mask'].shape[1:]
def pix(i,p): q=np.linalg.inv(np.array(T['cam'][i]))@np.array(T['T'])@np.r_[p,1]; return int(round(ww/2+30/36*ww*q[0]/-q[2])),int(round(hh/2-30/36*ww*q[1]/-q[2]))      # stands for a click of the user on the photo
at=lambda i,p:np.median(X['pts'][i,pix(i,p)[1]-2:pix(i,p)[1]+3,pix(i,p)[0]-2:pix(i,p)[0]+3].reshape(-1,3),0)
A,B=at(1,(1.27,-2.2,1.35)),at(1,(1.27,4.3,1.35)); k=6.5/np.linalg.norm(B-A); g=X['pts'][1][200:245,330:500][X['mask'][1][200:245,330:500]]; best=None; rn=np.random.default_rng(1)
for _ in range(300):
    p=g[rn.choice(len(g),3,False)]; nn=np.cross(p[1]-p[0],p[2]-p[0]); l=np.linalg.norm(nn)
    if l<1e-6: continue
    nn/=l; c=(np.abs((g-p[0])@nn)<.05/k).sum()
    if best is None or c>best[0]: best=(c,nn,p[0])
_,z,p0=best; z=z if (X['cam'][1][:3,3]-p0)@z>0 else -z; y=B-A; y-=z*(y@z); y/=np.linalg.norm(y); x=np.cross(y,z); org=B+y*(float(os.environ.get('AHEAD',7))/k)-x*(1.6/k); org=org-z*((org-p0)@z); R=np.stack([x,y,z]); print('SCALE',round(k,3),'road points on plane',best[0],'of',len(g),flush=True)
W=lambda v:(k*(np.asarray(v)-org)@R.T)
F=np.diag([1,-1,-1]); CAM=[]
for P in X['cam']: Z=np.eye(4); Z[:3,:3]=R@P[:3,:3]@F; Z[:3,3]=W(P[:3,3]); CAM.append(Z)
V=[];Q=[];o=0
for p,m,d in zip(X['pts'],X['mask'],X['depth']):
    I=np.arange(hh*ww).reshape(hh,ww); e=np.zeros((hh,ww),bool); dx=np.abs(np.diff(d,axis=1))/d[:,1:]>.04; dy=np.abs(np.diff(d,axis=0))/d[1:]>.04; e[:,1:]|=dx; e[:,:-1]|=dx; e[1:]|=dy; e[:-1]|=dy; m=m&~e; Q.append(np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1)[m[:-1,:-1]&m[1:,:-1]&m[1:,1:]&m[:-1,1:]]+o); V.append(p.reshape(-1,3)); o+=hh*ww
rec=big(W(np.vstack(V)),np.vstack(Q)[:,::-1],engine.M('#6a6560',.9).done(),False); rec.is_shadow_catcher=True
so=outdoor('evening'); Gt=np.array(T['cam'])[1][:3,:3]; RR=Matrix((CAM[1][:3,:3]@Gt.T).tolist()); so.rotation_euler=(RR.to_4x4()@so.rotation_euler.to_matrix().to_4x4()).to_euler()
# the building: ticket office, 3 x 5 x 3 m
from extras import *; g=empty(); wall=engine.M('#d8c79e',.85,world=True).col('#b39c70',1.3,.45,.7,.6).col('#7c6a50',6,.6,.8,.5).bump(25,.004,.4).done(); trim=paint('#1f5f6b',.4,0,.2,.5); tin=paint('#8c3b2a',.45,.0,.2,.7); dark=engine.M('#12171b',.08,0,.6).done(); con=engine.M('#8f8b84',.9).col('#6e6a63',3,.4,.7,.6).bump(20,.004,.4).done()
box(g,(3.3,5.4,.35),(0,0,.10),con,.02); box(g,(3,5,2.75),(0,0,1.62),wall,.02); rf=box(g,(3.9,5.9,.07),(0,0,3.12),tin,.01,(0,.10,0)); [box(g,(.035,5.9,.03),(-1.8+.24*i,0,3.17-(-1.8+.24*i)*.10),tin,.006) for i in range(16)]
for yy in(-1.35,1.45): box(g,(.08,1.35,1.15),(1.5,yy,1.85),trim,.01); box(g,(.05,1.2,1.0),(1.535,yy,1.85),dark,0); [box(g,(.03,.03,1.0),(1.57,yy+d,1.85),trim,.004) for d in(-.3,0,.3)]; box(g,(.42,1.5,.06),(1.66,yy,1.24),con,.01)
box(g,(1.0,.08,2.1),(.1,-2.5,1.30),trim,.01); box(g,(.86,.05,1.95),(.1,-2.54,1.29),paint('#2b7380',.4),.01); box(g,(.06,3.6,.5),(1.60,0,2.80),paint('#e9e2cf',.5),.01); [box(g,(.3,1.2,.18),(.1,-3.1-.3*i,.16-.08*i),con,.01) for i in range(1)]
r.film_transparent=True; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; co=E.co; co.data.dof.use_dof=False; co.data.sensor_fit='HORIZONTAL'; co.data.lens=30
for i in ([int(q) for q in os.environ['ONLY'].split(',')] if os.environ.get('ONLY') else range(4)): co.matrix_world=Matrix(CAM[i].tolist()); r.filepath=os.path.expanduser('~/mapanything-test')+f'/f/ins_{i}.png'; bpy.ops.render.render(write_still=True); print('INS',i,flush=True)
