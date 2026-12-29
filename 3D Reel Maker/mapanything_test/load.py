# builds the model without filling memory twice: parameters empty first, then read from the file, big transformer parts in half precision
import os,sys,json,torch; from unittest.mock import MagicMock; sys.modules.setdefault('rerun',MagicMock())
from mapanything.models import MapAnything; import mapanything.models.external.dinov2.hub.backbones as BB; from safetensors import safe_open
def load(H,dev,half=torch.bfloat16):
    torch.hub.load=lambda repo,name,**k: getattr(BB,name)(pretrained=False)
    old=torch.nn.Module.register_parameter
    def reg(s,n,p):
        old(s,n,p)
        if p is not None: s._parameters[n]=torch.nn.Parameter(s._parameters[n].to('meta'),requires_grad=False)
    torch.nn.Module.register_parameter=reg
    try: m=MapAnything(**json.load(open(H+'/config.json')))
    finally: torch.nn.Module.register_parameter=old
    f=safe_open(H+'/model.safetensors','pt'); K=set(f.keys()); miss=[n for n,p in m.named_parameters() if n not in K]; print('missing',len(miss),miss[:12],'buffers made by code',[n for n,_ in m.named_buffers() if n not in K][:6],flush=True); big=('encoder.','info_sharing.')
    for n,p in list(m.named_parameters(remove_duplicate=False))+list(m.named_buffers(remove_duplicate=False)):
        if n not in K: continue
        t=f.get_tensor(n); t=(t.to(half) if n.startswith(big) and 'blocks' in n and p.dim()==2 and isinstance(p,torch.nn.Parameter) else t.clone()).to(dev); q=m
        *a,l=n.split('.')
        for x in a: q=getattr(q,x)
        (q._parameters if l in q._parameters else q._buffers)[l]=torch.nn.Parameter(t,requires_grad=False) if l in q._parameters else t
    print('still empty',[n for n,p in m.named_parameters() if p.is_meta][:12],flush=True)
    return m.to(dev).eval()
if __name__=='__main__':
    import time; t=time.time(); m=load(os.path.expanduser('~/mapanything-test/model'),'cpu'); print('ok',round(time.time()-t,1),{n:round(sum(p.numel() for p in c.parameters())/1e6) for n,c in m.named_children()},[n for n,p in m.named_parameters() if p.is_meta][:4]); import resource; print('max GB',resource.getrusage(resource.RUSAGE_SELF).ru_maxrss/1e9)
