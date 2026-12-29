import sys,os,time,glob,json; H=os.path.expanduser('~/mapanything-test'); os.environ.setdefault('TORCH_HOME',H+'/torch'); os.environ['HF_HOME']=H+'/hf'; os.environ['PYTORCH_ENABLE_MPS_FALLBACK']='1'
from unittest.mock import MagicMock; sys.modules['rerun']=MagicMock(); sys.modules['rerun.blueprint']=MagicMock()
import torch,numpy as np; from mapanything.models import MapAnything; from mapanything.utils.device import get_device; from mapanything.utils.image import load_images
sys.path.insert(0,H); from load import load
S=sys.argv[1]; dev=os.environ.get('DEV') or str(get_device()); n=int(sys.argv[2]) if len(sys.argv)>2 else 99; t=time.time(); m=load(H+'/model',dev); print('LOAD',dev,round(time.time()-t,1),flush=True)
V=load_images(sorted(glob.glob(S+'/img/*.jpg'))[:n]); mm=float(os.environ.get('MM',0)); tag='mm' if mm else ''
if mm:
    for v in V: h,w=v['img'].shape[-2:]; v['intrinsics']=torch.tensor([[[mm/36*w,0,w/2],[0,mm/36*w,h/2],[0,0,1.]]])
print('VIEWS',len(V),V[0]['img'].shape,flush=True); t=time.time(); P=m.infer(V,memory_efficient_inference=True,minibatch_size=1,use_amp=True,amp_dtype='bf16',apply_mask=True,mask_edges=True); print('INFER',round(time.time()-t,1),'s',flush=True)
if dev=='mps': print('GPU MEM GB',round(torch.mps.driver_allocated_memory()/1e9,1))
g=lambda k:np.stack([p[k][0].float().cpu().numpy() for p in P]); X=dict(pts=g('pts3d'),mask=g('mask')[...,0]>0,cam=g('camera_poses'),K=g('intrinsics'),img=g('img_no_norm'),conf=g('conf'),depth=g('depth_z')[...,0]); np.savez(S+f'/pred{len(P)}{tag}.npz',**X)
import trimesh; VV=[];FF=[];CC=[];b=0
for p,k,c in zip(X['pts'],X['mask'],X['img']):
    h,w=k.shape; I=np.arange(h*w).reshape(h,w); q=np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:]],-1)[k[:-1,:-1]&k[1:,:-1]&k[1:,1:]&k[:-1,1:]]; FF.append(np.vstack([q[:,[0,1,2]],q[:,[0,2,3]]])+b); VV.append(p.reshape(-1,3)); CC.append((c.reshape(-1,3).clip(0,1)*255).astype('u1')); b+=h*w
trimesh.Trimesh(np.vstack(VV),np.vstack(FF),vertex_colors=np.vstack(CC),process=False).export(S+f'/scene{len(P)}{tag}.glb'); print('SAVED',os.path.getsize(S+f'/scene{len(P)}{tag}.glb')/1e6,'MB')
