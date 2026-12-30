"""Real-scale toolkit (metres, z up). All materials carry distance haze."""
import bpy, bmesh, math, random, os, sys, numpy as np
from mathutils import Vector, Matrix, Euler
pi=math.pi; HERE=os.path.dirname(os.path.abspath(__file__)); SUN=Vector((.62,-.60,.50)).normalized()
def lin(h): c=[int(h.lstrip('#')[i:i+2],16)/255 for i in(0,2,4)]; return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in c)+(1,)
_p=np.random.default_rng(7).random(65536)
def _h(ix,iy): return _p[(ix*374761+iy*668265+(ix*iy)*31)&65535]
def noise(x,y):
    x,y=np.broadcast_arrays(np.asarray(x,'f8'),np.asarray(y,'f8')); ix,iy=np.floor(x).astype('i8'),np.floor(y).astype('i8'); u,v=x-ix,y-iy; u=u*u*u*(u*(u*6-15)+10); v=v*v*v*(v*(v*6-15)+10)
    return ((_h(ix,iy)*(1-u)+_h(ix+1,iy)*u)*(1-v)+(_h(ix,iy+1)*(1-u)+_h(ix+1,iy+1)*u)*v)*2-1
def fbm(x,y,o=5,g=.5): return sum(noise(np.asarray(x)*2**k+17*k,np.asarray(y)*2**k-9*k)*g**k for k in range(o))
PH=os.environ.get('R3D_PH') or os.path.join(os.environ.get('R3D_HOME') or os.path.join(os.path.expanduser('~'),'.3d-reel'),'ph')
def pick():
    """best render device here: OPTIX, CUDA, HIP, ONEAPI, METAL or CPU. R3D_DEVICE=CPU (or another) forces one"""
    p=bpy.context.preferences.addons['cycles'].preferences; want=os.environ.get('R3D_DEVICE')
    for t in([want] if want else ['OPTIX','CUDA','HIP','ONEAPI','METAL']):
        try: p.compute_device_type=t; p.refresh_devices()
        except Exception: continue
        if any(d.type==t for d in p.devices):
            for d in p.devices: d.use=d.type==t
            return t
    return 'CPU'
def scene(spp=64,w=720,h=1280):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; r.resolution_x,r.resolution_y=w,h; r.fps=30
    dev=pick()
    c=sc.cycles; c.device='CPU' if dev=='CPU' else 'GPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPTIX' if dev=='OPTIX' else 'OPENIMAGEDENOISE'; c.denoising_use_gpu=dev!='CPU'; c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.max_bounces=5; c.diffuse_bounces=2; c.glossy_bounces=3; c.transmission_bounces=3; c.transparent_max_bounces=96; c.sample_clamp_indirect=4; c.caustics_reflective=c.caustics_refractive=False
    r.use_persistent_data=True; r.use_motion_blur=True; r.motion_blur_shutter=.5; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.22; r.image_settings.file_format='PNG'; return sc
CUR=[None]; _mc={}
def _mean(f):
    if f not in _mc: im=bpy.data.images.load(f,check_existing=True); a=np.empty(len(im.pixels),'f4'); im.pixels.foreach_get(a); a=a.reshape(-1,4)[::97,:3]; a=np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); _mc[f]=float((a@np.array([.2126,.7152,.0722])).mean())
    return _mc[f]
def coll(n): c=bpy.data.collections.new(n); bpy.context.scene.collection.children.link(c); CUR[0]=c; return c
def link(o,par=None): CUR[0].objects.link(o); o.parent=par; return o
def empty(par=None,at=(0,0,0)): o=link(bpy.data.objects.new('e',None),par); o.location=at; return o
def _haze():
    g=bpy.data.node_groups.new('HAZE','ShaderNodeTree'); g.interface.new_socket('S',in_out='INPUT',socket_type='NodeSocketShader'); g.interface.new_socket('S',in_out='OUTPUT',socket_type='NodeSocketShader'); n=g.nodes; L=g.links
    i,o=n.new('NodeGroupInput'),n.new('NodeGroupOutput'); cd=n.new('ShaderNodeCameraData'); m=n.new('ShaderNodeMath'); m.name='see'; m.operation='DIVIDE'; m.inputs[1].default_value=-1150; L.new(cd.outputs['View Distance'],m.inputs[0]); e=n.new('ShaderNodeMath'); e.operation='EXPONENT'; L.new(m.outputs[0],e.inputs[0]); s=n.new('ShaderNodeMath'); s.operation='SUBTRACT'; s.inputs[0].default_value=1; L.new(e.outputs[0],s.inputs[1])
    lp=n.new('ShaderNodeLightPath'); k=n.new('ShaderNodeMath'); k.operation='MULTIPLY'; L.new(s.outputs[0],k.inputs[0]); L.new(lp.outputs['Is Camera Ray'],k.inputs[1])
    ge=n.new('ShaderNodeNewGeometry'); sp=n.new('ShaderNodeSeparateXYZ'); L.new(ge.outputs['Position'],sp.inputs[0]); mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-150; mr.inputs[2].default_value=220; L.new(sp.outputs[2],mr.inputs[0]); mx=n.new('ShaderNodeMix'); mx.name='col'; mx.data_type='RGBA'; L.new(mr.outputs[0],mx.inputs[0]); mx.inputs[6].default_value=lin('#e6cfae'); mx.inputs[7].default_value=lin('#a9c0cf')
    em=n.new('ShaderNodeEmission'); em.name='light'; em.inputs[1].default_value=.72; L.new(mx.outputs[2],em.inputs[0]); ms=n.new('ShaderNodeMixShader'); L.new(k.outputs[0],ms.inputs[0]); L.new(i.outputs[0],ms.inputs[1]); L.new(em.outputs[0],ms.inputs[2]); L.new(ms.outputs[0],o.inputs[0]); return g
def haze(see=1150,low='#e6cfae',high='#a9c0cf',light=.72):
    """the thin haze that lies in every material: warm evening at first. Call it for another hour or place, any time: noon haze(1800,'#d5dde2','#a9c0cf'), cold morning haze(700,'#cfd9e2','#b4c4d4'), night haze(900,'#0c1220','#141d33',.5), inside or in space haze(1e6). Dense fog: lib/fog.py"""
    g=bpy.data.node_groups.get('HAZE') or _haze(); n=g.nodes
    if 'see' not in n: print('haze(): this film uses Fog, change it there'); return
    n['see'].inputs[1].default_value=-see; n['col'].inputs[6].default_value=lin(low); n['col'].inputs[7].default_value=lin(high); n['light'].inputs[1].default_value=light
class M:
    """small shader builder: col() mixes colours by noise, bump(), then done()"""
    def __init__(s,color=None,rough=.6,metal=0,spec=.4,coat=0,img=None,emit=0,sss=0,world=False,uv=False):
        s.m=bpy.data.materials.new('m'); s.m.use_nodes=True; s.t=s.m.node_tree; s.t.nodes.clear(); s.o=s.n('ShaderNodeOutputMaterial'); s.b=s.n('ShaderNodeBsdfPrincipled'); I=s.b.inputs; I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Specular IOR Level'].default_value=spec; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.12; s.emit=emit
        if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.02,.008,.004); I['Subsurface Scale'].default_value=.5
        tc=s.n('ShaderNodeTexCoord'); s.tc=tc
        if world: s.v=s.n('ShaderNodeNewGeometry').outputs['Position']
        else: s.v=tc.outputs['UV' if uv else 'Object']
        if img: x=s.n('ShaderNodeTexImage'); x.image=bpy.data.images.load(os.path.join(HERE,'tex',img),check_existing=True); s.l(tc.outputs['UV'],x.inputs[0]); s.c=x.outputs[0]
        else: q=s.n('ShaderNodeRGB'); q.outputs[0].default_value=lin(color); s.c=q.outputs[0]
        s.nr=None
    def n(s,t,**k):
        x=s.t.nodes.new(t)
        for a,v in k.items(): setattr(x,a,v)
        return x
    def l(s,a,b): s.t.links.new(a,b)
    def tex(s,scale,det=5,rough=.6,stretch=None,kind='noise',feature='F1'):
        x=s.n('ShaderNodeTexNoise') if kind=='noise' else s.n('ShaderNodeTexVoronoi',feature=feature); x.inputs['Scale'].default_value=scale
        if kind=='noise': x.inputs['Detail'].default_value=det; x.inputs['Roughness'].default_value=rough
        if stretch: mp=s.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; s.l(s.v,mp.inputs[0]); s.l(mp.outputs[0],x.inputs['Vector'])
        else: s.l(s.v,x.inputs['Vector'])
        return x
    def ramp(s,sock,a,b): r=s.n('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=a; r.inputs[2].default_value=b; s.l(sock,r.inputs[0]); return r.outputs[0]
    def mixc(s,fac,col,mode='MIX',amt=1):
        x=s.n('ShaderNodeMix',data_type='RGBA',blend_type=mode)
        if amt!=1: q=s.n('ShaderNodeMath',operation='MULTIPLY'); q.inputs[1].default_value=amt; s.l(fac,q.inputs[0]); fac=q.outputs[0]
        s.l(fac,x.inputs[0]); s.l(s.c,x.inputs[6])
        if isinstance(col,str): x.inputs[7].default_value=lin(col)
        else: s.l(col,x.inputs[7])
        s.c=x.outputs[2]; return s
    def col(s,color,scale,a,b,amt=1,**k): return s.mixc(s.ramp(s.tex(scale,**k).outputs[0],a,b),color,amt=amt)
    def photo(s,name,size,tint=None,bump=.006,st=.7,fac=None,amt=1,rnd=False,con=1.0,rot=0):
        '''real photo texture (polyhaven, CC0) in metres. tint = keep only light and dark of the photo and give it this colour'''
        f=os.path.join(PH,name+'_c.jpg')
        if not os.path.exists(f): print('NO TEXTURE',name,'(run getph.py '+name+')',flush=True); return s.col(tint,3,.2,.3) if tint and fac is None else s
        mp=s.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/size,)*3; mp.inputs['Rotation'].default_value=(0,0,rot); s.l(s.v,mp.inputs[0])
        if rnd: oi=s.n('ShaderNodeObjectInfo'); q=s.n('ShaderNodeCombineXYZ'); k=s.n('ShaderNodeMath',operation='MULTIPLY'); k.inputs[1].default_value=13.7; s.l(oi.outputs['Random'],k.inputs[0]); [s.l(k.outputs[0],q.inputs[i]) for i in(0,1,2)]; s.l(q.outputs[0],mp.inputs['Location'])
        x=s.n('ShaderNodeTexImage'); x.image=bpy.data.images.load(f,check_existing=True); x.projection='BOX'; x.projection_blend=.25; s.l(mp.outputs[0],x.inputs[0]); bw=s.n('ShaderNodeRGBToBW'); s.l(x.outputs[0],bw.inputs[0]); c=x.outputs[0]
        if tint:
            me=_mean(f); g=s.n('ShaderNodeMath',operation='DIVIDE'); g.inputs[1].default_value=me; s.l(bw.outputs[0],g.inputs[0]); p=s.n('ShaderNodeMath',operation='POWER'); p.inputs[1].default_value=con; s.l(g.outputs[0],p.inputs[0]); v=s.n('ShaderNodeVectorMath',operation='SCALE'); v.inputs[0].default_value=lin(tint)[:3]; s.l(p.outputs[0],v.inputs['Scale']); c=v.outputs[0]
        if bump: b=s.n('ShaderNodeBump'); b.inputs['Strength'].default_value=st; b.inputs['Distance'].default_value=bump/max(.05,_mean(f)); s.l(bw.outputs[0],b.inputs['Height']); (s.l(s.nr,b.inputs['Normal']) if s.nr else None); s.nr=b.outputs[0]
        if fac is None and amt==1: s.c=c; return s
        if fac is None: q=s.n('ShaderNodeValue'); q.outputs[0].default_value=1; fac=q.outputs[0]
        return s.mixc(fac,c,amt=amt)
    def bump(s,scale,dist,st=.5,**k):
        t=s.tex(scale,**k); b=s.n('ShaderNodeBump'); b.inputs['Strength'].default_value=st; b.inputs['Distance'].default_value=dist; s.l(t.outputs[0],b.inputs['Height'])
        if s.nr: s.l(s.nr,b.inputs['Normal'])
        s.nr=b.outputs[0]; return s
    def done(s,alpha=None):
        s.l(s.c,s.b.inputs['Base Color'])
        if s.emit: s.l(s.c,s.b.inputs['Emission Color']); s.b.inputs['Emission Strength'].default_value=s.emit
        if s.nr: s.l(s.nr,s.b.inputs['Normal'])
        g=bpy.data.node_groups.get('HAZE') or _haze(); h=s.n('ShaderNodeGroup'); h.node_tree=g; s.l(s.b.outputs[0],h.inputs[0]); s.l(h.outputs[0],s.o.inputs[0])
        if not s.emit: s.m.cycles.emission_sampling='NONE'       # the haze is light only for the camera: without this line every triangle of the film counts as a lamp (much slower)
        return s.m
_c={}
def paint(c,rough=.42,metal=0,coat=.25,dirt=.5,emit=0):
    k=(c,rough,metal,coat,dirt,emit)
    if k not in _c:
        m=M(c,rough,metal,coat=coat,emit=emit)
        if dirt: m.photo('green_metal_rust',1.1,c,.0006,.4,rnd=True,con=1.25); m.col('#6d5a45',3.2,.48,.72,dirt).col('#3a332c',22,.60,.70,dirt*.6).bump(60,.0015,.25)
        _c[k]=m.done()
    return _c[k]
def mesh(V,F,m,par=None,smooth=False,uv=None,name='o'):
    d=bpy.data.meshes.new(name); d.from_pydata([tuple(v) for v in V],[],F); d.materials.append(m)
    if uv is not None: u=d.uv_layers.new(); u.data.foreach_set('uv',np.asarray([uv[i] for f in F for i in f],'f4').ravel())
    if smooth: d.polygons.foreach_set('use_smooth',[True]*len(d.polygons))
    d.update(); return link(bpy.data.objects.new(name,d),par)
def big(V,Fq,m,smooth=True,uv=None,name='big',par=None):
    """fast mesh from numpy: V (n,3), Fq (k,3|4)"""
    d=bpy.data.meshes.new(name); V=np.asarray(V,'f4'); Fq=np.asarray(Fq,'i4'); k,c=Fq.shape; d.vertices.add(len(V)); d.vertices.foreach_set('co',V.ravel()); d.loops.add(k*c); d.loops.foreach_set('vertex_index',Fq.ravel()); d.polygons.add(k); d.polygons.foreach_set('loop_start',np.arange(0,k*c,c)); 
    if uv is not None: u=d.uv_layers.new(); u.data.foreach_set('uv',np.asarray(uv,'f4')[Fq.ravel()].ravel())
    d.update(calc_edges=True); d.polygons.foreach_set('use_smooth',np.full(k,smooth)); d.materials.append(m); return link(bpy.data.objects.new(name,d),par)
def box(par,size,at,m,bev=.012,rot=None,uvbox=False):
    x,y,z=[a/2 for a in size]; V=[(sx*x,sy*y,sz*z) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]; F=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]; o=mesh(V,F,m,par); o.location=at
    if rot: o.rotation_euler=rot
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=min(bev,min(size)*.45); b.segments=3; o.data.polygons.foreach_set('use_smooth',[True]*6); b.harden_normals=True
    return o
def lathe(par,prof,m,at=(0,0,0),seg=48,axis='X',smooth=True):
    """prof: (radius, along)"""
    V=[];F=[];n=len(prof)
    for i in range(seg):
        a=2*pi*i/seg
        for r,h in prof: V.append((h,r*math.cos(a),r*math.sin(a)) if axis=='X' else (r*math.cos(a),r*math.sin(a),h) if axis=='Z' else (r*math.cos(a),h,r*math.sin(a)))
    for i in range(seg):
        for j in range(n-1): F.append((i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1))
    o=mesh(V,F,m,par,smooth); o.location=at
    if smooth: e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=.6
    return o
def tube(par,pts,r,m,seg=12,close=False):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3; c.use_fill_caps=True; s=c.splines.new('NURBS' if len(pts)>3 else 'POLY'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    s.use_endpoint_u=True; s.use_cyclic_u=close; s.order_u=3; c.materials.append(m); return link(bpy.data.objects.new('t',c),par)
ICO={}
def ico(n=1):
    if n not in ICO: b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=n,radius=1); b.verts.ensure_lookup_table(); ICO[n]=(np.array([v.co[:] for v in b.verts]),np.array([[v.index for v in f.verts] for f in b.faces])); b.free()
    return ICO[n]
def stones(P,R,m,seed=1,flat=.7,name='stones',par=None,round_=0):
    """many separate angular stones in one mesh"""
    r=np.random.default_rng(seed); v,f=ico(max(1,round_)); n=len(P); nv=len(v); wv=r.normal(0,1,(n,3)); k=np.exp(r.normal(0,.20,(n,nv,1))) if not round_ else 1+.10*np.sin(1.7*np.einsum('nk,vk->nv',wv,v)+wv[:,:1]*3)[...,None]; s=r.uniform(.65,1.2,(n,1,3)); s[...,2]*=flat; a=r.uniform(0,2*pi,(n,3)); W=v[None]*k*s*np.asarray(R)[:,None,None]
    ca,sa=np.cos(a[:,2]),np.sin(a[:,2]); cb,sb=np.cos(a[:,0]*.15),np.sin(a[:,0]*.15); X=W[...,0]*ca[:,None]-W[...,1]*sa[:,None]; Y=W[...,0]*sa[:,None]+W[...,1]*ca[:,None]; Z=W[...,2]*cb[:,None]+X*sb[:,None]
    V=np.stack([X,Y,Z],-1)+np.asarray(P)[:,None]; return big(V.reshape(-1,3),(f[None]+np.arange(n)[:,None,None]*nv).reshape(-1,3),m,bool(round_),name=name,par=par)
def key(o,f,loc=True,rot=True,sc=False):
    if loc:o.keyframe_insert('location',frame=f)
    if rot:o.keyframe_insert('rotation_euler',frame=f)
    if sc:o.keyframe_insert('scale',frame=f)
