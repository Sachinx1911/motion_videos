"""Run once: takes the right hand and fore arm of the MakeHuman body (base mesh, targets, weights: CC0) out of the MPFB add-on -> hand.npz (metres). blender -b --factory-startup -P export.py"""
import bpy,addon_utils,numpy as np,os,sys
N='bl_ext.blender_org.mpfb'; addon_utils.enable(N,default_set=True); import importlib
HS=importlib.import_module(N+'.services.humanservice').HumanService; TS=importlib.import_module(N+'.services.targetservice').TargetService
d=TS.get_default_macro_info_dict(); d.update(gender=1.,age=.5,muscle=.55,weight=.45,height=.5,proportions=.6); d['race']=dict(asian=.55,caucasian=.15,african=.30)
o=HS.create_human(macro_detail_dict=d,mask_helpers=False); o.shape_key_add(name='MIX',from_mix=True); n=len(o.data.vertices); co=np.empty(n*3); o.data.shape_keys.key_blocks['MIX'].data.foreach_get('co',co); o.shape_key_clear(); o.data.vertices.foreach_set('co',co); o.data.update()
rig=HS.add_builtin_rig(o,'default'); P=co.reshape(-1,3); nm={g.index:g.name for g in o.vertex_groups}; B={b.name:b for b in rig.data.bones}
print('HAND bones',[b for b in B if b.endswith('.R') and any(k in b for k in('finger','meta','wrist','lowerarm'))]); K=[b for b in B if b.endswith('.R') and any(k in b for k in('finger','meta','wrist','lowerarm'))]
W=np.zeros((n,len(K))); T=np.zeros(n); body=np.zeros(n,bool)
for v in o.data.vertices:
    for g in v.groups:
        k=nm[g.group]
        if k=='body': body[v.index]=True
        if k in B: T[v.index]+=g.weight
        if k in K: W[v.index,K.index(k)]=g.weight
sel=body&(W.sum(1)>.5*np.maximum(T,1e-6))&(T>0); uvl=o.data.uv_layers.active.data; F=[];U=[]
for p in o.data.polygons:
    if all(sel[i] for i in p.vertices): F.append(list(p.vertices)); U.append([tuple(uvl[l].uv) for l in p.loop_indices])
assert all(len(f)==4 for f in F); F=np.array(F); U=np.array(U); u,inv=np.unique(F,return_inverse=True); W=W[u]; W/=W.sum(1,keepdims=True)
np.savez_compressed(os.path.join(os.path.dirname(os.path.abspath(__file__)),'hand.npz'),V=P[u],F=inv.reshape(-1,4),UV=U,W=W,names=np.array(K),head=np.array([B[k].head_local[:] for k in K]),tail=np.array([B[k].tail_local[:] for k in K]),M=np.array([[list(r) for r in B[k].matrix_local] for k in K]),parent=np.array([K.index(B[k].parent.name) if B[k].parent and B[k].parent.name in K else -1 for k in K]))
print('HAND verts',len(u),'faces',len(F),'uv',U.reshape(-1,2).min(0),U.reshape(-1,2).max(0)); 
for k in K: print('HAND',k,np.round(B[k].head_local[:],4),'len',round(B[k].length*1000,1),'mm')
