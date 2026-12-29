"""Things for single shots: cars, hot brake, pedal, stones close-up, dust, spray, signs."""
from ghat import *
def car(col,par=None):
    g=empty(par); p=paint(col,.22,0,1,.15); gl=M('#0c1418',.05,0,.6,coat=1).done(); bk=paint('#17171a',.6,0,0,.3); rd=paint('#d4221a',.25,0,.6,0,1.2); wh=paint('#fff0d0',.2,0,.6,0,1.5); rim=paint('#a9adad',.3,.9,.2,.3)
    def loft(sec,m):                                   # sections along y: (y, half width bottom, half width top, z bottom, z top)
        V=[];F_=[]
        for y,a,b,z0,z1 in sec: V+=[(-a,y,z0),(-a*1.0,y,(z0+z1)/2),(-b,y,z1),(b,y,z1),(a*1.0,y,(z0+z1)/2),(a,y,z0)]
        n=len(sec)
        for i in range(n-1):
            for j in range(6): F_.append((i*6+j,i*6+(j+1)%6,(i+1)*6+(j+1)%6,(i+1)*6+j))
        F_+=[tuple(range(6)),tuple(range((n-1)*6,n*6))[::-1]]; o=mesh(V,F_,m,g,True); q=o.modifiers.new('b','BEVEL'); q.width=.045; q.segments=3; q.angle_limit=.4; q.harden_normals=True; return o
    loft([(-1.95,.74,.70,.32,.80),(-1.85,.82,.78,.24,.92),(-.9,.84,.80,.20,.95),(.9,.84,.80,.20,.93),(1.6,.82,.74,.22,.80),(1.92,.72,.62,.30,.62)],p); loft([(-1.72,.72,.66,.88,.96),(-1.25,.74,.58,.90,1.42),(.1,.75,.58,.90,1.47),(1.05,.72,.64,.88,.95)],gl); loft([(-1.22,.585,.57,1.41,1.45),(.08,.585,.57,1.455,1.495)],p)
    for x in(-.76,.76):
        for y in(-1.22,1.25): lathe(g,[(0,-.09),(.27,-.09),(.30,-.07),(.30,.07),(.27,.09),(0,.09)],bk,(x,y,.30),28); lathe(g,[(0,.0),(.19,.0),(.20,-.03)],rim,(x*1.125,y,.30),20)
    for x in(-.6,.6): box(g,(.26,.05,.12),(x,-1.93,.70),rd,.02); box(g,(.28,.05,.12),(x,1.80,.62),wh,.02)
    box(g,(.42,.02,.10),(0,-1.965,.52),paint('#eeeadc',.4,0,.2,.1),.004); return g
def dustm(c='#cbb79c',dens=.55):
    m=bpy.data.materials.new('dust'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=nt.nodes.new; L=nt.links.new; o=n('ShaderNodeOutputMaterial'); tc=n('ShaderNodeTexCoord'); mp=n('ShaderNodeVectorMath'); mp.operation='LENGTH'; L(tc.outputs['Object'],mp.inputs[0]); r=n('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=1; r.inputs[2].default_value=.05; L(mp.outputs['Value'],r.inputs[0]); oi=n('ShaderNodeObjectInfo'); ad=n('ShaderNodeVectorMath'); ad.operation='ADD'; L(tc.outputs['Object'],ad.inputs[0]); L(oi.outputs['Random'],ad.inputs[1]); sc=n('ShaderNodeVectorMath'); sc.operation='SCALE'; sc.inputs['Scale'].default_value=1; L(ad.outputs[0],sc.inputs[0]); ns=n('ShaderNodeTexNoise'); ns.noise_dimensions='4D'; ns.inputs['Scale'].default_value=1.7; ns.inputs['Detail'].default_value=6; L(tc.outputs['Object'],ns.inputs['Vector']); w=n('ShaderNodeMath'); w.operation='MULTIPLY'; w.inputs[1].default_value=50; L(oi.outputs['Random'],w.inputs[0]); L(w.outputs[0],ns.inputs['W']); r2=n('ShaderNodeMapRange'); r2.inputs[1].default_value=.35; r2.inputs[2].default_value=.72; L(ns.outputs[0],r2.inputs[0]); a=n('ShaderNodeMath'); a.operation='MULTIPLY'; L(r.outputs[0],a.inputs[0]); L(r2.outputs[0],a.inputs[1]); b=n('ShaderNodeMath'); b.operation='MULTIPLY'; L(a.outputs[0],b.inputs[0]); b.inputs[1].default_value=dens; al=n('ShaderNodeMath'); al.operation='MULTIPLY'; L(b.outputs[0],al.inputs[0]); L(oi.outputs['Alpha'],al.inputs[1])
    d=n('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=lin(c); e=n('ShaderNodeEmission'); e.inputs[0].default_value=lin(c); e.inputs[1].default_value=.28; ad=n('ShaderNodeAddShader'); L(d.outputs[0],ad.inputs[0]); L(e.outputs[0],ad.inputs[1]); t=n('ShaderNodeBsdfTransparent'); mx=n('ShaderNodeMixShader'); L(al.outputs[0],mx.inputs[0]); L(t.outputs[0],mx.inputs[1]); L(ad.outputs[0],mx.inputs[2]); L(mx.outputs[0],o.inputs[0]); return m
def puff(at,r,m,camp,a=1,par=None):
    o=mesh([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)],[(0,1,2,3)],m,par); o.location=at; o.scale=(r,r,r); o.color=(1,1,1,a); o.rotation_euler=(Vector(camp)-Vector(at)).to_track_quat('Z','Y').to_euler(); o.visible_shadow=False; o.visible_diffuse=False; return o
def spray(t,emit,m,seed=1,n=900):
    """stones thrown by wheels: emit(te)->(point, forward speed) ; true ballistic flight, z floor from bed slope"""
    r=np.random.default_rng(seed); P=[]
    for i in range(n):
        te=t-r.uniform(0,.75); q=emit(te,r.integers(0,2)); 
        if q is None: continue
        p,v,z0=q; a=t-te; vx=r.normal(0,.9)+(.6 if p[0]>5000 else -.6); vy=v*r.uniform(.05,.75); vz=abs(r.normal(2.4,1.3)); x,y,z=p[0]+vx*a,p[1]+vy*a,p[2]+vz*a-4.905*a*a
        if z>z0+(y-p[1])*.1-.02: P.append((x,y,z))
    return stones(P,r.uniform(.020,.045,len(P)),m,seed,.8,round_=1) if P else None
PEB=lambda:M('#a08c78',.7).col('#7d746c',1.1,.45,.6).col('#c5b196',2.3,.52,.62,.8).col('#8a5a44',3.1,.6,.68,.8).bump(25,.004,.4).done()
def smooth_pebble(par,at,r,m,seed):
    rn=np.random.default_rng(seed); b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=4,radius=1); k=rn.normal(0,1,(3,3)); s=rn.uniform(.75,1.15,3)*np.array([1.1,1,.72])
    for v in b.verts: c=np.array(v.co); f=1+.07*np.sin(k[0]@c*1.6+seed)+.06*np.sin(k[1]@c*1.9); v.co=Vector(c*s*f*r)
    d=bpy.data.meshes.new('p'); b.to_mesh(d); b.free(); d.materials.append(m); d.polygons.foreach_set('use_smooth',[True]*len(d.polygons)); o=link(bpy.data.objects.new('p',d),par); o.location=at; o.rotation_euler=tuple(rn.uniform(0,6,3)*np.array([.12,.12,1])); return o
def sharp_stone(par,at,r,m,seed):
    rn=np.random.default_rng(seed); b=bmesh.new(); pts=rn.normal(0,1,(15,3)); pts/=np.linalg.norm(pts,axis=1)[:,None]; [b.verts.new(Vector(p*np.array([1.1,1,.8])*r*rn.uniform(.85,1.12))) for p in pts]; g=bmesh.ops.convex_hull(b,input=b.verts); d=bpy.data.meshes.new('s'); b.to_mesh(d); b.free(); d.materials.append(m); o=link(bpy.data.objects.new('s',d),par); o.location=at; o.rotation_euler=tuple(rn.uniform(0,6,3)); q=o.modifiers.new('b','BEVEL'); q.width=r*.035; q.segments=2; return o
def pedal(par):
    """driver's foot on the brake"""
    g=empty(par); mt=paint('#8d9091',.35,.9,.1,.7); ru=M('#1a1a1b',.8).col('#6a5a46',8,.45,.7,.6).bump(90,.002,.5).done(); fl=M('#2f7678',.6).photo('green_metal_rust',.8,'#5d9490',.001,.6,con=1.5).col('#8a5230',5,.55,.66,.9).col('#6d5a45',2.2,.48,.68,.6).done(); mat=M('#242321',.85).photo('rubber_tiles',.6,'#2c2a28',.001,.5).col('#8a5f42',3.4,.48,.66,.75).done(); box(g,(1.2,1.2,.03),(0,0,0),fl,0); WL=box(g,(2.4,.03,2.6),(0,.80,1.1),fl,0,(-.30,0,0)); WL.name='wall'; lathe(g,[(0,-.30),(.011,-.30),(.011,.30),(0,.30)],mt,(.015,.40,.62),16); [box(g,(.022,.36,.07),(x,.56,.62),mt,.006) for x in(-.27,.30)]; box(g,(.03,2.4,2.6),(.62,0,1.2),M('#8a4018',.5,coat=.2).col('#4b382a',4,.45,.7,.8).done(),0); box(g,(1.2,2.4,.03),(0,-1.2,0),fl,0)
    box(g,(.86,.92,.012),(0,-.08,.022),mat,.006); [box(g,(.80,.011,.007),(0,-.50+i*.026,.031),mat,.002) for i in range(33)]
    pb=empty(g); pb.name='brake'
    for x,k in((-.17,0),(.02,.075),(.20,0)):
        G0=g; g=pb if x==.02 else G0; a=.72; box(g,(.095 if x<.1 else .062,.022,.115 if x<.1 else .17),(x,.20+k,.16-k*.75),mt,.008,(-a,0,0)); [box(g,(.082 if x<.1 else .05,.008,.012),(x,.186+k+j*.0135,.162-k*.75+.012+j*.0155),ru,.003,(-a,0,0)) for j in(-2,-1,0,1,2)]; tube(g,[(x,.40,.62),(x,.425,.50),(x,.425,.32),(x,.37+k*.3,.19),(x,.222+k,.156-k*.75)],.010,mt); lathe(g,[(0,-.022),(.026,-.022),(.026,.022),(0,.022)],mt,(x,.40,.62),20); g=G0
    sk=M('#8f5a3b',.5,sss=.25).col('#74452c',20,.45,.7,.6).bump(160,.001,.5).done(); le=M('#7a4527',.55,coat=.12).photo('brown_leather',.16,'#84492a',.0008,.7,con=1.2).col('#4a2716',9,.48,.7,.7).col('#b27a50',16,.60,.72,.5).bump(24,.004,.6).done(); st_=paint('#d8c39a',.8,0,0,.2); so=M('#1c1715',.85).done(); cl=M('#5d614a',.92).photo('denim_fabric',.4,'#666a4e',.0008,.6,con=1.2).bump(9,.016,.8).done()
    b=bmesh.new(); ny,na=46,25; G_=[]                                    # upper lofted over the sole outline: heel, ankle, instep, broad toe
    for i in range(ny):
        a=-pi/2+pi*(.02+.96*i/(ny-1)); y=math.sin(a)*.164-.005; hw=math.cos(a)**.8*(.0485+.0085*math.sin(a))-.001; h=float(np.interp(y,[-.17,-.155,-.12,-.085,-.05,0,.05,.09,.125,.150,.162],[.05,.115,.160,.165,.146,.116,.092,.080,.075,.058,.026]))
        G_.append([b.verts.new((hw*(1 if math.cos(q)>0 else -1)*abs(math.cos(q))**.62*(1-.10*math.sin(q)**2),y,.012+(h-.012)*math.sin(q)**.72)) for q in np.linspace(0,pi,na)])
    for i in range(ny-1):
        for k in range(na-1): b.faces.new((G_[i][k],G_[i+1][k],G_[i+1][k+1],G_[i][k+1]))
        b.faces.new((G_[i][na-1],G_[i+1][na-1],G_[i+1][0],G_[i][0]))
    b.faces.new(G_[0]); b.faces.new(G_[-1][::-1]); bmesh.ops.recalc_face_normals(b,faces=b.faces)
    d=bpy.data.meshes.new('shoe'); b.to_mesh(d); b.free(); d.materials.append(le); f=empty(pb,(.02,.175,.125)); f.rotation_euler=(.62,0,0); o=link(bpy.data.objects.new('shoe',d),f); q=o.modifiers.new('r','REMESH'); q.mode='VOXEL'; q.voxel_size=.004; q.use_smooth_shade=True; q=o.modifiers.new('s','SMOOTH'); q.iterations=5; q.factor=.5
    V=[]; n=40
    for z in(.0,.018):
        for i in range(n): a=2*pi*i/n; y=math.sin(a)*.165; V.append((math.cos(a)*(.050+.008*math.sin(a)),y*1.02-.005,z-.004))
    mesh(V,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],so,f); ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get()) if bpy.context.view_layer.update() is None else None
    def on(x,y,up=.0035): h,p,n,_=ev.ray_cast(Vector((x,y,.5)),Vector((0,0,-1))); return (p+n*up) if h else Vector((x,y,.06))
    rows=[(-.070+.021*i) for i in range(6)]
    for i,y in enumerate(rows):
        [lathe(f,[(.0,.0012),(.0042,.0012),(.0052,-.001)],paint('#b99a5a',.3,.9,.2,.2),on(x,y,.0012),12,'Z') for x in(-.021,.021)]
        tube(f,[on(-.021+.042*k/6,y,.0045) for k in range(7)],.0026,st_)
        if i<5: [tube(f,[on(sg*(-.021+.042*k/6),y+(rows[i+1]-y)*k/6,.0062) for k in range(7)],.0026,st_) for sg in(-1,1)]
    [tube(f,[on(0,-.072,.007),on(sg*.016,-.066,.020),on(sg*.030,-.056,.012),on(sg*.020,-.064,.006),on(0,-.072,.007)],.0026,st_) for sg in(-1,1)]; [tube(f,[on(0,-.072,.007),on(sg*.014,-.050,.007),on(sg*.028,-.030,.006),on(sg*.036,-.022,.005)],.0024,st_) for sg in(-1,1)]
    for off in(0,.005): tube(f,[on(.040*math.cos(q),.060-.018*math.sin(q)+off,.0006) for q in np.linspace(0,pi,15)],.0009,st_)
    for sg in(-1,1): tube(f,[on(sg*(.029+.004*math.sin(k)),-.080+.012*k,.0006) for k in range(11)],.0009,st_)
    tube(f,[(.0535*math.cos(q)*(1+.10*math.sin(q)),math.sin(q)*.163-.005,.020) for q in np.linspace(0,2*pi,40)],.0022,st_)
    tube(f,[(0,-.118,.150),(0,-.15,.30),(.01,-.25,.62),(.02,-.34,.9)],.066,cl); return g,pb
def hot(g,k=1):
    """brake drum glowing behind the wheel"""
    m=bpy.data.materials.new('hot'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=lin('#2a1512'); b.inputs['Emission Color'].default_value=lin('#ff4a12'); b.inputs['Emission Strength'].default_value=2.2*k; return m
