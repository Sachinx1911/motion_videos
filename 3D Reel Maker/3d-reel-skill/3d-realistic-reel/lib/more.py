"""Things for other kinds of films: sea, rain, waving cloth, breaking things, fire and smoke clouds, real hills, real streets, ready models, sky photos.
All follow the rule of the engine: call .at(t) in pose(t); same t = same picture. No add-on is needed.   from more import *"""
from engine import *
import engine
# ---- water
class Sea:
    """waves around a place. size = metres shown, wind m/s (4 calm, 10 fresh, 20 storm), wave = height in metres of the big waves"""
    def __init__(s,size=120,wind=9,wave=1.2,colour='#0d3540',foam=True,seed=1,res=14):
        me=bpy.data.meshes.new('sea'); s.o=link(bpy.data.objects.new('sea',me)); m=s.m=s.o.modifiers.new('w','OCEAN'); m.geometry_mode='GENERATE'; m.repeat_x=m.repeat_y=3; m.spatial_size=max(10,int(size/3)); m.resolution=m.viewport_resolution=res; m.wind_velocity=wind; m.wave_scale=wave; m.wave_scale_min=.01; m.choppiness=1.1; m.random_seed=seed; m.size=1
        w=M(colour,.06,0,.5).bump(3,.01,.4); n=w.n
        if foam:
            m.use_foam=True; m.foam_layer_name='foam'; m.foam_coverage=-.15
            a=n('ShaderNodeAttribute'); a.attribute_name='foam'; r=n('ShaderNodeMapRange'); r.inputs[1].default_value=.05; r.inputs[2].default_value=.6; w.l(a.outputs['Fac'],r.inputs[0]); x=n('ShaderNodeMix'); x.data_type='RGBA'; w.l(r.outputs[0],x.inputs[0]); w.l(w.c,x.inputs[6]); x.inputs[7].default_value=lin('#e9f0ee'); w.c=x.outputs[2]
        me.materials.append(w.done()); s.o['fx']=1
    def at(s,t): s.m.time=t*.9+3
class Rain:
    """falling streaks around a place (put it where the camera is). n = how much"""
    def __init__(s,at=(0,0,0),area=14,height=9,n=2600,speed=9.,slant=.08,seed=4):
        r=np.random.default_rng(seed); V=[];F=[]; m=M('#cfdbe2',.15,0,.5,emit=.10).done(); s.h,s.v,s.p,s.k=height,speed,Vector(at),slant
        for x,y,z,l,a in zip(r.uniform(-area/2,area/2,n),r.uniform(-area/2,area/2,n),r.uniform(0,height,n),r.uniform(.12,.30,n),r.uniform(0,pi,n)):
            b=len(V); dx,dy=math.cos(a)*.0022,math.sin(a)*.0022; V+=[(x-dx,y-dy,z),(x+dx,y+dy,z),(x+dx+slant*l,y+dy,z+l),(x-dx+slant*l,y-dy,z+l)]; F.append((b,b+1,b+2,b+3))
        s.a=mesh(V,F,m); s.b=link(bpy.data.objects.new('rain',s.a.data))
        for o in(s.a,s.b): o['fx']=1; o.visible_shadow=False
    def at(s,t):
        q=(s.v*t)%s.h
        for o,z in((s.a,-q),(s.b,s.h-q)): o.location=s.p+Vector((z*s.k,0,z))
# ---- cloth that waves by formula: flag, banner, curtain, sail
class Flag:
    """w x h metres, fixed along its left edge at x=0 (pole) or, hang=True, along the top (curtain). cols = colours of stripes from top, or one material"""
    def __init__(s,par=None,at=(0,0,0),w=1.8,h=1.2,cols=('#e08a1e',),wind=1.,hang=False,nx=70,ny=46):
        s.w,s.h,s.wind,s.hang=w,h,wind,hang; u,v=np.meshgrid(np.linspace(0,1,nx),np.linspace(0,1,ny)); s.u,s.v=u.ravel(),v.ravel(); i=np.arange((ny-1)*nx).reshape(ny-1,nx)[:,:-1].ravel()
        s.o=mesh([(a*w,0,-b*h) for a,b in zip(s.u,s.v)],[tuple(map(int,(k,k+1,k+nx+1,k+nx))) for k in i],None if not isinstance(cols,(tuple,list)) else M(cols[0],.8).bump(400,.0004,.3).done(),par,True); s.o.location=at
        if isinstance(cols,(tuple,list)):
            [s.o.data.materials.append(M(c,.8).bump(400,.0004,.3).done()) for c in cols[1:]]; s.o.data.polygons.foreach_set('material_index',[min(len(cols)-1,int((k//nx)/(ny-1)*len(cols))) for k in i])
        else: s.o.data.materials.clear(); s.o.data.materials.append(cols)
        q=s.o.modifiers.new('t','SOLIDIFY'); q.thickness=.002
    def at(s,t):
        f=s.v if s.hang else s.u; k=s.wind; y=f**.8*k*s.h*(.17*np.sin(9*s.u-6.5*t*k+1.8*s.v)+.06*np.sin(19*s.u-11*t*k+5*s.v+1)+.03*np.sin(6*s.v+4*s.u-5*t*k)); x=s.u*s.w*(1-.05*k*(0 if s.hang else 1)); z=-s.v*s.h-(0 if s.hang else (.10/k)*s.u**2*s.h)+.02*s.h*f*np.sin(5*s.u-7*t*k)
        s.o.data.vertices.foreach_set('co',np.stack([x,y,z],1).astype('f4').ravel()); s.o.data.update()
# ---- breaking
class Shatter:
    """breaks a closed mesh object into n pieces (wall, glass, pot, stone). hit = place of the blow (world), power m/s, way = direction of the blow (else through the thinnest side, away from +). The whole thing is seen until t0"""
    def __init__(s,o,n=60,hit=None,power=4.,t0=0.,floor=0.,seed=1,inside=None,spread=.35,way=None):
        bpy.context.view_layer.update(); r=np.random.default_rng(seed); dg=bpy.context.evaluated_depsgraph_get(); src=bmesh.new(); src.from_mesh(o.evaluated_get(dg).to_mesh()); src.transform(o.matrix_world); co=np.array([v.co for v in src.verts]); a,b=co.min(0),co.max(0); hit=np.array(hit if hit is not None else (a+b)/2,'f8')
        way=np.array(way if way is not None else -np.eye(3)[int(np.argmin(b-a))],'f8'); way/=np.linalg.norm(way); q=int(n*spread); P=np.concatenate([r.uniform(a,b,(n-q,3)),np.clip(hit+r.normal(0,.16,(q,3))*(b-a).max(),a,b)]); s.whole,s.t0,s.floor=o,t0,floor; s.p=[]; mats=list(o.data.materials)+([inside] if inside else [])
        for i,c in enumerate(P):
            bm=src.copy()
            for j in np.argsort(((P-c)**2).sum(1))[1:26]:
                d=P[j]-c; g=bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=Vector((P[j]+c)/2),plane_no=Vector(d),clear_outer=True); e=[x for x in g['geom_cut'] if isinstance(x,bmesh.types.BMEdge)]
                if e:
                    for f in bmesh.ops.holes_fill(bm,edges=e)['faces']: f.material_index=len(mats)-1; f.smooth=False
                if not bm.verts: break
            if len(bm.verts)>3:
                m=np.array([v.co for v in bm.verts]).mean(0); bm.transform(Matrix.Translation(-Vector(m))); d=bpy.data.meshes.new('piece'); bm.to_mesh(d); [d.materials.append(x) for x in mats]; k=link(bpy.data.objects.new('piece',d)); w=m-hit; L=np.linalg.norm(w)+1e-6; fo=.10+.90*math.exp(-(L/((b-a).max()*.30))**1.5); v=power*fo*r.uniform(.55,1.25)*(way+.38*w/L)+r.normal(0,.12,3); v[2]+=power*fo*r.uniform(-.05,.25); s.p.append((k,m,v,r.uniform(-7,7,3)*min(1.5,power/4),float(np.abs(np.array([q.co for q in d.vertices])).max(0).min())))
            bm.free()
        src.free()
    def at(s,t):
        a=t-s.t0; show(s.whole,a<0)
        for o,m,v,w,h in s.p:
            show(o,a>=0); T=max(a,0); z0=s.floor+h; D=max(0,m[2]-z0); tl=(v[2]+math.sqrt(max(0,v[2]**2+2*9.81*D)))/9.81        # flight, one small bounce, slide, rest
            if T<tl: z=m[2]+v[2]*T-4.905*T*T; go=T
            else: u=T-tl; vb=.22*math.sqrt(max(0,v[2]**2+2*9.81*D)); z=z0+max(0,vb*u-4.905*u*u); go=tl+.35*(1-math.exp(-u/.35))
            o.location=(m[0]+v[0]*go,m[1]+v[1]*go,z); o.rotation_euler=tuple(w*min(go,tl+.25))
# ---- true smoke and fire: Blender's own gas solver, calculated once, kept as files
def bake_gas(folder,secs=4.,kind='fire',size=(3,3,5),source=.45,res=72,seed=1):
    """kind: fire smoke blast. Calculated once (res 48 to try, 72 to 128 final; time grows with res^3), then the files are used again. Returns the folder of pictures (.vdb)"""
    d=os.path.join(folder,'data'); n=int(secs*FPS)
    if os.path.isdir(d) and len([f for f in os.listdir(d) if f.endswith('.vdb')])>=n: return d
    os.makedirs(folder,exist_ok=True); json.dump(size,open(os.path.join(folder,'size.json'),'w')); s=bpy.context.scene; old=(s.frame_start,s.frame_end,s.frame_current); s.frame_start,s.frame_end=1,n
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,size[2]/2)); D=bpy.context.object; D.scale=size; bpy.ops.object.transform_apply(location=False,rotation=False); bpy.ops.mesh.primitive_uv_sphere_add(radius=source,location=(0,0,source*.35)); E=bpy.context.object; E.scale=(1,1,.35)
    q=D.modifiers.new('f','FLUID'); q.fluid_type='DOMAIN'; g=q.domain_settings; g.domain_type='GAS'; g.resolution_max=res; g.cache_type='ALL'; g.cache_directory=folder; g.cache_data_format='OPENVDB'; g.cache_frame_start,g.cache_frame_end=1,n; g.use_adaptive_domain=False; g.use_noise=False; g.vorticity=.25; g.alpha=.4; g.beta=1.2; g.use_dissolve_smoke=True; g.dissolve_speed=70 if kind!='smoke' else 130; g.burning_rate=.38; g.flame_vorticity=.7; g.flame_smoke=.5; g.time_scale=1.
    q=E.modifiers.new('f','FLUID'); q.fluid_type='FLOW'; f=q.flow_settings; f.flow_type='SMOKE' if kind=='smoke' else 'BOTH'; f.flow_behavior='INFLOW'; f.fuel_amount=1.9 if kind=='fire' else 2.4; f.temperature=1.5; f.density=1; f.use_initial_velocity=True; f.velocity_coord=(0,0,.6 if kind!='blast' else 3); t=bpy.data.textures.new('n','CLOUDS'); t.noise_scale=.35; f.use_texture=True; f.noise_texture=t; f.texture_map_type='AUTO'
    if kind=='blast': f.use_inflow=True; f.keyframe_insert('use_inflow',frame=1); f.use_inflow=False; f.keyframe_insert('use_inflow',frame=8)
    for o in bpy.context.selected_objects: o.select_set(False)
    D.select_set(True); bpy.context.view_layer.objects.active=D; bpy.ops.fluid.bake_all(); [bpy.data.objects.remove(o) for o in(D,E)]; s.frame_start,s.frame_end=old[:2]; s.frame_set(old[2]); return d
class Gas:
    """shows baked fire or smoke, standing in the middle of at. .at(t) = that moment; size makes it bigger; glow = watts of the warm flickering light on things around (0 for smoke)"""
    def __init__(s,d,par=None,at=(0,0,0),size=1.,dens=5.,fire=4.,colour='#2b2826',glow=250.):
        s.f=sorted(os.path.join(d,x) for x in os.listdir(d) if x.endswith('.vdb')); s.par,s.loc,s.size=par,at,size; m=s.m=bpy.data.materials.new('gas'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=nt.nodes.new; o=n('ShaderNodeOutputMaterial'); p=n('ShaderNodeVolumePrincipled'); p.inputs['Color'].default_value=lin(colour); p.inputs['Density'].default_value=dens/size; p.inputs['Anisotropy'].default_value=.3
        a=n('ShaderNodeAttribute'); a.attribute_name='flame'; r=n('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=.02; e[0].color=(0,0,0,1); e[1].position=1; e[1].color=(1,.72,.30,1)
        for x,c in((.12,(.55,.05,.005,1)),(.4,(1,.24,.03,1))): e.new(x).color=c
        k=n('ShaderNodeMath'); k.operation='MULTIPLY'; k.inputs[1].default_value=fire/size; nt.links.new(a.outputs['Fac'],r.inputs[0]); nt.links.new(a.outputs['Fac'],k.inputs[0]); nt.links.new(r.outputs[0],p.inputs['Emission Color']); nt.links.new(k.outputs[0],p.inputs['Emission Strength']); nt.links.new(p.outputs[0],o.inputs['Volume'])
        v=bpy.data.volumes.new('gas'); v.materials.append(m); s.v=v; s.o=link(bpy.data.objects.new('gas',v),par); b=json.load(open(os.path.join(os.path.dirname(d),'size.json'))); s.o.location=(at[0]-b[0]/2*size,at[1]-b[1]/2*size,at[2]); s.o.scale=(size,)*3; s.o['fx']=1; s.w=glow*size*size; s.l=None
        if glow: l=bpy.data.lights.new('glow','POINT'); l.color=lin('#ff8a3a')[:3]; l.shadow_soft_size=.35*size; s.l=link(bpy.data.objects.new('glow',l),par); s.l.location=(at[0],at[1],at[2]+.9*size); s.l['fx']=1; s.l.visible_camera=False
    def at(s,t):
        s.v.filepath=s.f[min(len(s.f)-1,max(0,int(t*FPS)))]
        if s.l: s.l.data.energy=s.w*(1+.25*nz(t*9,3)+.12*nz(t*21,8))*min(1,t*2)
# ---- real places
def hills(hgt,lat,lon,km=10,m=None,up=1.,step=1):
    """real ground from an SRTM file (N18E073.hgt, 30 or 90 m a point). Centre = (0,0), x east, y north, metres; height 0 = the centre. up=1.3 makes hills a little higher (say so in the video)"""
    n=int(round(math.sqrt(os.path.getsize(hgt)/2))); f=os.path.basename(hgt); la=int(f[1:3])*(1 if f[0] in 'Nn' else -1); lo=int(f[4:7])*(1 if f[3] in 'Ee' else -1); A=np.fromfile(hgt,'>i2').reshape(n,n).astype('f8'); A[A<-1000]=np.nan; A=np.where(np.isnan(A),np.nanmean(A),A)
    r=(la+1-lat)*(n-1); c=(lon-lo)*(n-1); py=111320/(n-1); px=py*math.cos(math.radians(lat)); hr,hc=int(km*500/py),int(km*500/px); r0,r1,c0,c1=[int(round(q)) for q in(r-hr,r+hr,c-hc,c+hc)]; assert r0>=0 and c0>=0 and r1<n and c1<n,'the place is too near the edge of this file: smaller km, or the neighbour file'
    R,C=np.arange(r0,r1+1,step),np.arange(c0,c1+1,step); Z=(A[np.ix_(R,C)]-A[int(round(r)),int(round(c))])*up; X,Y=np.meshgrid((C-c)*px,(r-R)*py); w=len(C); i=(np.arange((len(R)-1)*w).reshape(-1,w)[:,:-1]).ravel(); o=big(np.stack([X.ravel(),Y.ravel(),Z.ravel()],1),np.stack([i,i+w,i+w+1,i+1],1),m or M('#6d7a45',.95).col('#8a7452',.004,.45,.6).col('#4c5a34',.012,.5,.62).done()); return o
def streets(osm,lat,lon,wall=None,roof=None,floor=3.1,seed=1):
    """real buildings from an OpenStreetMap export (.json of Overpass, 'out geom'). Heights from the map, else floors, else a guess. Centre = (0,0). Credit on screen: (c) OpenStreetMap"""
    r=np.random.default_rng(seed); wall=wall or [M(c,.85).col('#8d857a',.4,.5,.7,.5).done() for c in('#c9bda8','#b8a68c','#d6cfc2','#a9988a')]; roof=roof or M('#8f8a83',.9).done(); kx=111320*math.cos(math.radians(lat)); g=empty(); n=0
    for e in json.load(open(osm,encoding='utf-8'))['elements']:
        T=e.get('tags',{})
        if 'building' not in T or 'geometry' not in e: continue
        P=[((q['lon']-lon)*kx,(q['lat']-lat)*111320) for q in e['geometry']]; P=P[:-1] if P[0]==P[-1] else P; k=len(P)
        if k<3: continue
        num=lambda s:float(''.join(c for c in str(s) if c in '0123456789.') or 0)
        h=num(T.get('height',0)) or num(T.get('building:levels',0))*floor or r.integers(1,5)*floor
        if sum(P[i][0]*P[(i+1)%k][1]-P[(i+1)%k][0]*P[i][1] for i in range(k))<0: P=P[::-1]
        o=mesh([(x,y,0) for x,y in P]+[(x,y,h) for x,y in P],[(i,(i+1)%k,k+(i+1)%k,k+i) for i in range(k)]+[tuple(range(k,2*k))],wall[int(r.integers(len(wall)))],g); o.data.materials.append(roof); o.data.polygons[-1].material_index=1; n+=1
    print(n,'buildings'); return g
# ---- ready things from files
def model(path,length=None,par=None,at=(0,0,0),turn=0):
    """a ready model (.glb .gltf .fbx .obj .blend) standing on the ground at a place. length = its longest side in metres. Write its licence in STATUS.md"""
    old=set(bpy.data.objects); x=os.path.splitext(path)[1].lower()
    if x=='.blend':
        with bpy.data.libraries.load(path) as (a,b): b.objects=a.objects
        [CUR[0].objects.link(o) for o in b.objects if o and not o.users_collection]
    elif x in('.glb','.gltf'): bpy.ops.import_scene.gltf(filepath=path)
    elif x=='.fbx': bpy.ops.import_scene.fbx(filepath=path)
    else: bpy.ops.wm.obj_import(filepath=path)
    new=[o for o in bpy.data.objects if o not in old]; bpy.context.view_layer.update(); B=np.array([o.matrix_world@Vector(c) for o in new if o.type=='MESH' for c in o.bound_box]); a,b=B.min(0),B.max(0); k=length/(b-a).max() if length else 1; g=empty(par,at); i=empty(g); i.scale=(k,)*3; i.location=(-(a[0]+b[0])/2*k,-(a[1]+b[1])/2*k,-a[2]*k); g.rotation_euler=(0,0,turn)
    for o in new:
        if o.parent is None: o.parent=i
    return g
def skyphoto(path,strength=1.,turn=0):
    """light and sky from a 360 degree photo (.hdr .exr, for example Poly Haven)"""
    w=bpy.data.worlds.new('photo'); engine.sc.world=w; w.use_nodes=True; nt=w.node_tree; b=nt.nodes['Background']; b.inputs[1].default_value=strength; e=nt.nodes.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(path); m=nt.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value=(0,0,turn); c=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(c.outputs['Generated'],m.inputs[0]); nt.links.new(m.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],b.inputs[0]); return w
