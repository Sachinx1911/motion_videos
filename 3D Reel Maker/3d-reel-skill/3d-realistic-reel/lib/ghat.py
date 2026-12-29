"""The ghat: road, hill, valley, trees, far Sahyadri ridges, sky, sun, and the gravel escape bed with a cut section. Real metres."""
from truck import *; from kit import _h
GR=.065; S0,S1_=-70.,330.; DS=.5
_s=np.arange(S0-20,S1_+20,DS); bump=lambda s,a,b,w=16:np.clip((s-a)/w,0,1)**2*(3-2*np.clip((s-a)/w,0,1))*(1-np.clip((s-b)/w,0,1)**2*(3-2*np.clip((s-b)/w,0,1)))
_k=bump(_s,34,112)/125-bump(_s,176,300)/95; _h2=np.cumsum(_k)*DS; _x=np.cumsum(np.sin(_h2))*DS; _y=np.cumsum(np.cos(_h2))*DS
def F(s,l=0,z=0): h=np.interp(s,_s,_h2); return np.interp(s,_s,_x)+np.cos(h)*l,np.interp(s,_s,_y)-np.sin(h)*l,-GR*np.asarray(s,'f8')+z
head=lambda s:float(np.interp(s,_s,_h2)); curv=lambda s:float(np.interp(s,_s,_k)); sm=lambda x:np.clip(x,0,1)**2*(3-2*np.clip(x,0,1))
def H(s,l):
    s,l=np.broadcast_arrays(np.asarray(s,'f8'),np.asarray(l,'f8')); d=-l-4.7; hw=8.5+4*noise(s/27,3.3); lf=-.35*sm((d+.7)/.5)*(d<.9)+hw*sm((d-1.5)/2.2)+np.maximum(d-3.2,0)*.62+fbm(s/14,l/14,4)*2.6*sm((d-1)/3)+np.abs(fbm(s/3.1,l/2.4,4))*.6*sm((d-4)/1.2)
    e=l-5.4; rt=-np.maximum(e,0)*(.95+.25*noise(s/30,9.1))+np.maximum(e-34,0)*.45+fbm(s/12,l/12,4)*2.6*sm((e-1)/6)
    return np.where(l<-4,lf,np.where(l>5,rt,0.))-.03
def strip(ls,ds,hf,m,uvm=False,a=S0,b=S1_):
    s=np.arange(a,b+.01,ds); ls=np.asarray(ls); Sg,Lg=np.meshgrid(s,ls,indexing='ij'); x,y,z=F(Sg,Lg); z=z+hf(Sg,Lg); n,k=Sg.shape; i=np.arange((n-1)*(k-1)); r,c=i//(k-1),i%(k-1); q=np.stack([r*k+c,r*k+c+1,(r+1)*k+c+1,(r+1)*k+c],1); return big(np.stack([x,y,z],-1).reshape(-1,3),q,m,True,uv=np.stack([Lg,Sg],-1).reshape(-1,2))
def ground_mat():
    m=M('#6f7a3c',.95,world=True).photo('aerial_grass_rock',5.5,'#7d8a38',.03,.6,con=1.1).col('#4f6a2e',.5,.42,.62,.75).col('#94864a',.12,.45,.62,.7); m.photo('forest_ground_04',2.6,'#8a6a48',.015,.5,fac=m.ramp(m.tex(.8).outputs[0],.56,.68),amt=.8)
    g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Normal'],sp.inputs[0]); m.photo('cliff_side',7,'#a8593f',.05,.5,fac=m.ramp(sp.outputs[2],.70,.46),con=1.1); return m.done()
def cliff_mat():
    m=M('#a8593f',.9,world=True).photo('cliff_side',6.5,'#b86249',.07,.8,con=1.25); m.photo('rock_face_03',3.2,'#a2634d',.03,.7,fac=m.ramp(m.tex(.28).outputs[0],.42,.60),con=1.35).col('#6f4334',.5,.52,.72,.65,stretch=(1,1,.25)).col('#d59a74',.33,.58,.74,.45)
    g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Normal'],sp.inputs[0]); n=m.tex(.9); a=m.n('ShaderNodeMath',operation='MULTIPLY'); m.l(m.ramp(sp.outputs[2],.35,.75),a.inputs[0]); m.l(m.ramp(n.outputs[0],.38,.55),a.inputs[1]); return m.mixc(a.outputs[0],'#6c7f35',amt=.9).done()
def cliff():
    """cut rock face with real ledges and blocks: l(s,t), t = height"""
    s=np.arange(S0,S1_,.2); hw=8.5+4*noise(s/27,3.3); e=np.linspace(0,1,64); S,E=np.meshgrid(s,e,indexing='ij'); t=E*(hw[:,None]+1.0); a=S/2.7+.55*noise(S/3.1,t/2.2); b=t/1.75+.40*noise(S/4.3+9,t/3)+.6*_h(np.floor(a).astype('i8'),0*a.astype('i8')); c=_h(np.floor(a).astype('i8'),np.floor(b).astype('i8')); a2=S/.85+.3*noise(S,t); b2=t/.60+.3*noise(S+5,t); c2=_h(np.floor(a2).astype('i8')+77,np.floor(b2).astype('i8'))
    d=fbm(S/10,t/7,3)*1.0+(c-.5)*1.5+(c2-.5)*.34+fbm(S/.8,t/.5,3)*.10; l=np.minimum(-5.55-.27*t+d*sm(t/1.2+.25)-1.6*sm((E-.90)/.10),-4.80); x,y,z=F(S,l); z=z+t-.45-.9*sm((E-.93)/.07); n,k=S.shape; i=np.arange((n-1)*(k-1)); r,q=i//(k-1),i%(k-1); o=big(np.stack([x,y,z],-1).reshape(-1,3),np.stack([r*k+q,(r+1)*k+q,(r+1)*k+q+1,r*k+q+1],1),cliff_mat(),True); m=o.modifiers.new('e','EDGE_SPLIT'); m.split_angle=.9; return S,t,l
def asphalt():
    m=M('#43454a',.86,uv=True).photo('asphalt_04',3.1,'#56565a',.004,.6,con=1.5).col('#36383d',.22,.4,.62,.7).col('#55565a',.9,.52,.72,.6).col('#2b2c30',.35,.60,.63,.5,stretch=(1,.12,1)); sp=m.n('ShaderNodeSeparateXYZ'); m.l(m.v,sp.inputs[0])
    for c in(-2.85,-.95,.95,2.85): a=m.n('ShaderNodeMath',operation='SUBTRACT'); a.inputs[1].default_value=c; m.l(sp.outputs[0],a.inputs[0]); b=m.n('ShaderNodeMath',operation='ABSOLUTE'); m.l(a.outputs[0],b.inputs[0]); m.mixc(m.ramp(b.outputs[0],.45,.05),'#5f6063',amt=.45)
    v=m.tex(.21,kind='voronoi',feature='DISTANCE_TO_EDGE',stretch=(1,.55,1)); m.mixc(m.ramp(v.outputs[0],.006,.001),'#26262a',amt=.45); return m.bump(120,.004,.55).bump(26,.006,.35).done()
def rowbox(P,size,mats,bev=.02):
    for i,(s,l,dz) in enumerate(P):
        x,y,z=F(s,l); o=box(None,size,(x,y,z+dz),mats[i%len(mats)],bev); o.rotation_euler=(-math.atan(GR),0,-head(s))
def tree_mesh(seed,h=6.5,kind=0):
    r=np.random.default_rng(seed); rr=random.Random(seed); V=[];Fc=[];mi=[]
    def limb(p,q,a,b,n=7):
        b0=len(V); d=(q-p).normalized(); u=d.orthogonal().normalized(); w=d.cross(u)
        for e,rad in((0,a),(.5,(a+b)/2),(1,b)):
            c=p.lerp(q,e)+(u*rr.uniform(-1,1)+w*rr.uniform(-1,1))*(a*.8 if e==.5 else 0)
            for i in range(n): t=2*pi*i/n; V.append(c+(u*math.cos(t)+w*math.sin(t))*rad)
        for k in range(2):
            for i in range(n): Fc.append((b0+k*n+i,b0+k*n+(i+1)%n,b0+(k+1)*n+(i+1)%n,b0+(k+1)*n+i)); mi.append(0)
    top=Vector((rr.uniform(-.4,.4),rr.uniform(-.4,.4),h*.5)); limb(Vector((0,0,-.6)),top,.20*h/6.5,.12*h/6.5); cl=[]
    for i in range(9):
        a=2.4*i; e=rr.uniform(.25,1); c=top+Vector((math.cos(a)*h*.30*e,math.sin(a)*h*.30*e,h*(.10+.32*rr.random()*(1.25-e)))); cl.append((c,h*rr.uniform(.13,.20))); limb(top.lerp(Vector((0,0,h*.32)),rr.random()*.7),c,.07*h/6.5,.025*h/6.5,5)
    N=[None]*len(V); lv=len(V); LV=[];LN=[]
    for c,R in cl:
        n=430; d=r.normal(0,1,(n,3)); d/=np.linalg.norm(d,axis=1)[:,None]; d[:,2]=d[:,2]*.75+.12; p=np.array(c)+d*R*r.uniform(.62,1.12,(n,1))*np.array([1.25,1.25,.85]); t=np.cross(d,r.normal(0,1,(n,3))); t/=np.linalg.norm(t,axis=1)[:,None]; b=np.cross(d,t); t2=t*.5+d*.45*r.normal(0,1,(n,1)); L=r.uniform(.10,.19,(n,1))*h/6.5; W_=L*.52
        nn=d*.8+(p-np.array(top))/h*.9; nn/=np.linalg.norm(nn,axis=1)[:,None]; sg=np.sign((np.cross(b,t2)*nn).sum(1))[:,None]; sg[sg==0]=1; b=b*-sg; LV.append(np.stack([p-t2*L,p+b*W_,p+t2*L*1.1,p-b*W_],1)); LN.append(np.repeat(nn[:,None],4,1))
    LV=np.concatenate(LV).reshape(-1,3); LN=np.concatenate(LN).reshape(-1,3); A=np.concatenate([np.array([v[:] for v in V]),LV]); q=np.arange(len(LV)).reshape(-1,4)+lv; Q=np.concatenate([np.array(Fc),q]); o=big(A,Q,TR,True,name='tree'); o.data.materials.append(LEAF[kind]); o.data.polygons.foreach_set('material_index',np.concatenate([np.zeros(len(Fc)),np.ones(len(q))]).astype('i4'))
    b=np.zeros((lv,3),'f4'); o.data.normals_split_custom_set_from_vertices(np.concatenate([b,LN]).tolist()); return o
def leafm(c1,c2,c3):
    m=M(c1,.6,spec=.25).col(c2,.9,.4,.6).col(c3,5,.5,.7,.6); oi=m.n('ShaderNodeObjectInfo'); hs=m.n('ShaderNodeHueSaturation'); a=m.n('ShaderNodeMapRange'); a.inputs[3].default_value=.72; a.inputs[4].default_value=1.25; m.l(oi.outputs['Random'],a.inputs[0]); m.l(a.outputs[0],hs.inputs['Value']); b=m.n('ShaderNodeMapRange'); b.inputs[3].default_value=.475; b.inputs[4].default_value=.515; m.l(oi.outputs['Random'],b.inputs[0]); m.l(b.outputs[0],hs.inputs['Hue']); m.l(m.c,hs.inputs['Color']); m.c=hs.outputs[0]; I=m.b.inputs; m.emit=.10; I['Subsurface Weight'].default_value=.25; I['Subsurface Radius'].default_value=(.1,.2,.03); return m.done()
def grass(P,m,seed=2,h=.32,n=9):
    r=np.random.default_rng(seed); k=len(P)*n; b=np.repeat(np.asarray(P),n,0)+np.concatenate([r.normal(0,.10,(k,2)),np.zeros((k,1))],1); a=r.uniform(0,2*pi,k); L=h*r.uniform(.5,1.4,k); t=np.stack([np.cos(a),np.sin(a),0*a],1); lean=np.stack([-np.sin(a),np.cos(a),0*a],1)*r.uniform(-.5,.5,(k,1)); up=np.array([0,0,1.]); w=.011*h/.32
    V=np.stack([b-t*w,b+t*w,b+t*w*.6+(up*.6+lean*.3)*L[:,None],b+(up+lean)*L[:,None]],1); return big(V.reshape(-1,3),np.arange(k*4).reshape(-1,4),m,False)
def sky(sc):
    W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; nt=W.node_tree; nt.nodes.clear(); n=nt.nodes.new; L=nt.links.new; o=n('ShaderNodeOutputWorld'); bg=n('ShaderNodeBackground'); L(bg.outputs[0],o.inputs[0]); tc=n('ShaderNodeTexCoord'); sp=n('ShaderNodeSeparateXYZ'); L(tc.outputs['Generated'],sp.inputs[0]); cr=n('ShaderNodeValToRGB'); e=cr.color_ramp.elements; e[0].position=.0; e[0].color=lin('#f1d6ae'); e[1].position=.62; e[1].color=lin('#2f5f94')
    for p,c in((.06,'#e9d5b8'),(.16,'#b4c9d3'),(.33,'#6f9dbf')): q=e.new(p); q.color=lin(c)
    L(sp.outputs[2],cr.inputs[0]); a=n('ShaderNodeMath'); a.operation='ADD'; a.inputs[1].default_value=.16; L(sp.outputs[2],a.inputs[0]); cx=n('ShaderNodeCombineXYZ')
    for i in(0,1): d=n('ShaderNodeMath'); d.operation='DIVIDE'; L(sp.outputs[i],d.inputs[0]); L(a.outputs[0],d.inputs[1]); L(d.outputs[0],cx.inputs[i])
    ns=n('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=1.15; ns.inputs['Detail'].default_value=7; ns.inputs['Roughness'].default_value=.55; L(cx.outputs[0],ns.inputs['Vector']); r=n('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=.50; r.inputs[2].default_value=.66; L(ns.outputs[0],r.inputs[0]); lo=n('ShaderNodeMapRange'); lo.inputs[1].default_value=.01; lo.inputs[2].default_value=.10; L(sp.outputs[2],lo.inputs[0]); mu=n('ShaderNodeMath'); mu.operation='MULTIPLY'; L(r.outputs[0],mu.inputs[0]); L(lo.outputs[0],mu.inputs[1])
    n2=n('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=2.6; n2.inputs['Detail'].default_value=5; L(cx.outputs[0],n2.inputs['Vector']); cc=n('ShaderNodeValToRGB'); cc.color_ramp.elements[0].position=.38; cc.color_ramp.elements[0].color=lin('#b7a9a4'); cc.color_ramp.elements[1].position=.60; cc.color_ramp.elements[1].color=lin('#fff0d8'); L(n2.outputs[0],cc.inputs[0]); mx=n('ShaderNodeMix'); mx.data_type='RGBA'; L(mu.outputs[0],mx.inputs[0]); L(cr.outputs[0],mx.inputs[6]); L(cc.outputs[0],mx.inputs[7]); L(mx.outputs[2],bg.inputs[0]); bg.inputs[1].default_value=.85
    l=bpy.data.lights.new('sun','SUN'); l.energy=4.6; l.angle=.012; l.color=lin('#ffd2a0')[:3]; so=link(bpy.data.objects.new('sun',l)); so.rotation_euler=(-SUN).to_track_quat('-Z','Y').to_euler(); return so
def far():
    m=M('#5d7348',.95,world=True).photo('aerial_grass_rock',70,'#61774a',1.2,.6,con=1.2).col('#7d7a4c',.006,.4,.6,.6).col('#3f5a35',.03,.45,.65,.8); g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Normal'],sp.inputs[0]); m.mixc(m.ramp(sp.outputs[2],.80,.45),'#75604f',amt=.85); m=m.bump(.05,6,.6).bump(.4,1,.5).done(); r=np.random.default_rng(5)
    for D,hh,sd in((380,120,1),(720,230,2),(1250,390,3),(2100,560,4),(3300,760,5)):
        a=np.linspace(-1.9,1.9,520); d=np.linspace(-1,1,60); A,E=np.meshgrid(a,d,indexing='ij'); base=np.clip(.45+.55*fbm(A*3.1+sd*7,E*0+sd,4),.05,1.25); pk=np.minimum(base,.62+.14*noise(A*9,sd))+.12*sm((noise(A*7+sd*3,1.7)-.35)/.12); prof=np.exp(-(np.abs(E)*1.75)**1.5); z=hh*pk*prof; z=z*.62+.38*np.round(z/(hh*.17)+.25*fbm(A*30,E*4,3))*(hh*.17)*.96+fbm(A*60,E*9,4)*hh*.035; R=D*(1+.32*E)+D*.10*noise(A*2,sd+4); x=np.sin(A)*R+60; y=np.cos(A)*R+60; n,k=A.shape; i=np.arange((n-1)*(k-1)); rr,c=i//(k-1),i%(k-1); big(np.stack([x,y,z-150],-1).reshape(-1,3),np.stack([rr*k+c,(rr+1)*k+c,(rr+1)*k+c+1,rr*k+c+1],1),m,True)
    s=np.linspace(-1,1,120); X,Y=np.meshgrid(s*4000,s*4000,indexing='ij'); n=120; i=np.arange((n-1)**2); rr,c=i//(n-1),i%(n-1); big(np.stack([X,Y,-152+fbm(X/300,Y/300,4)*14],-1).reshape(-1,3),np.stack([rr*n+c,(rr+1)*n+c,(rr+1)*n+c+1,rr*n+c+1],1),m,True)
class Ghat:
    def __init__(s,sc,dens=1.):
        global TR,LEAF
        s.c=coll('GHAT'); s.sun=sky(sc); far(); g=ground_mat(); TR=M('#5a4636',.9).photo('bark_brown_02',.9,'#6a5442',.02,.8,con=1.2).done(); LEAF=[leafm('#6d9a3a','#8fae42','#4a7330'),leafm('#99a842','#b8ac4c','#6e8634'),leafm('#548a43','#6a9d48','#3c6632')]
        strip([-62,-52,-44,-37,-31,-26,-22,-19,-17,-15.4,-14,-12.8,-11.8,-11,-10.3,-9.7,-9.2,-8.7,-8.3,-7.9,-7.5,-7.1,-6.7,-6.3,-5.9,-5.5,-5.1,-4.7,-4.3,-3.9,-3.4],.6,H,g); strip([3.4,4.2,5,5.4,6,6.8,8,9.5,11,13,15.5,18.5,22,26,31,37,44,52,62,75,90],1.2,H,g)
        strip(np.linspace(-3.9,3.9,40),1,lambda a,l:.0-.012*np.abs(l)*0+.03-.03*sm((np.abs(l)-3.6)/.3),asphalt()); wm=M('#dcd8cb',.7,uv=True).col('#6a6863',3,.56,.70,.8).col('#8d8a83',22,.55,.7,.6).done()
        for l in(-3.42,3.42): strip([l-.06,l+.06],1,lambda a,b:.034+0*a,wm)
        for a in np.arange(S0,S1_-4,9): strip([-.06,.06],1.5,lambda a,b:.034+0*a,wm,a=a,b=a+3)
        # white and black parapet blocks on the valley side, drain wall on the hill side
        w,k=M('#d9d2c0',.85).photo('concrete_wall_008',1.6,'#d6cfbe',.004,.7,rnd=True,con=1.6).col('#8f8469',3,.5,.7,.7).bump(30,.006,.5).done(),M('#232324',.85).photo('concrete_wall_008',1.6,'#2a2a2b',.004,.7,rnd=True,con=1.6).col('#5e564a',3,.52,.7,.6).bump(30,.006,.5).done(); rowbox([(a,4.75,.38) for a in np.arange(-40,320,2.3)],(.42,1.55,.86),[w,k],.05); con=M('#a49c8c',.9,world=True).photo('concrete_wall_008',2.2,'#a49c8c',.004,.7,con=1.5).col('#6d6656',1.2,.45,.7,.8).bump(20,.01,.5).done(); strip([-4.62,-4.60,-4.40,-4.38],1,lambda a,l:np.where((l>-4.61)&(l<-4.39),.24,-.2),con)
        ye,bk,re=paint('#f2b920',.4,0,.2,.2),paint('#17171a',.5,0,.1,.2),paint('#c4231b',.4,0,.2,.2); gal=paint('#a9adad',.4,.8,.1,.3)
        for a in range(186,300,9):                                     # chevrons on the outside of the sharp bend
            x,y,z=F(a,5.55); q=empty(None,(x,y,z)); q.rotation_euler=(0,0,-head(a)); box(q,(.07,.07,1.9),(0,0,.95),gal,.008); box(q,(.62,.03,.76),(0,-.05,1.72),ye,.01)
            for d in(-1,1): box(q,(.09,.012,.42),(0,-.072,1.72+d*.135),bk,.0,(0,d*.80,0))
        r=np.random.default_rng(3); T=[tree_mesh(i,[6.5,7.5,5.2,8.5,3.4,2.6][i],[0,2,1,0,1,0][i]) for i in range(6)]
        for t in T: t.location=(0,0,-900)
        def put(sa,la,k,sc_):
            x,y,z=F(sa,la); o=link(bpy.data.objects.new('t',T[k].data)); o.location=(x,y,float(z+H(sa,la))-.1); o.rotation_euler=(r.uniform(-.08,.08),r.uniform(-.08,.08),r.uniform(0,6.3)); o.scale=(sc_*r.uniform(.9,1.15),)*2+(sc_,)
        for _ in range(int(950*dens)): put(r.uniform(S0,S1_),-r.uniform(9.5,60),r.integers(0,6),r.uniform(.7,1.35))
        for _ in range(int(850*dens)):
            sa,la=r.uniform(S0,S1_),r.uniform(12,80); put(sa,la,r.integers(0,6),r.uniform(.7,1.2))
        for _ in range(int(420*dens)): put(r.uniform(S0,S1_),r.choice([-r.uniform(8.8,10.5),r.uniform(6.5,9)]),r.integers(4,6),r.uniform(.4,.7))
        cs,ct,cl=cliff()
        for _ in range(int(260*dens)):                                   # plants on the ledges
            i=r.integers(300,cs.shape[0]-1); j=r.integers(6,58) if r.random()<.65 else r.integers(0,4); x,y,z=F(cs[i,j],cl[i,j]); o=link(bpy.data.objects.new('t',T[r.integers(4,6)].data)); q=r.uniform(.28,.62); o.location=(x,y,float(z+ct[i,j])-.75*q-.3); o.rotation_euler=(r.uniform(-.3,.3),r.uniform(-.3,.3),r.uniform(0,6.3)); o.scale=(q*1.1,q*1.1,q)
        gm=M('#8c9440',.8,world=True).col('#b7a45a',.8,.4,.65).col('#55702c',2.3,.5,.7,.8).done(); n=int(15000*dens); sa=r.uniform(-20,300,n); la=np.where(r.random(n)<.45,-r.uniform(4.75,12,n),r.uniform(5.1,11,n)); x,y,z=F(sa,la); grass(np.stack([x,y,z+H(sa,la)-.02],1),gm)
        n=int(2600*dens); sa=r.uniform(-20,300,n); la=-4.75-np.abs(r.normal(0,.5,n)); x,y,z=F(sa,la); stones(np.stack([x,y,z+H(sa,la)],1),r.lognormal(-2.9,.6,n),M('#7b675a',.92,world=True).col('#a1684a',2,.45,.65).bump(20,.01,.6).done())
    def pose(s,T,sv,l=-1.75,dz=.03,pitch=0,roll=0):
        x,y,z=F(sv,l); T.location=(x,y,z+dz); T.rotation_euler=Euler((-math.atan(GR)+0,0,-head(sv))).to_quaternion().to_euler()
class Bed:
    """gravel escape bed seen in section. Bed runs along +y, climbs 10 %, section face at x = 1.26, 0.9 m deep"""
    X=0; GX=.10; LEN=90
    def __init__(s):
        s.c=coll('BED'); R=s.root=empty(None,(5000,0,0)); r=np.random.default_rng(9); Z=lambda y:np.maximum(y,0)*s.GX
        peb=M('#a08c78',.75,world=True).photo('rock_face_03',.35,'#a89480',.002,.5,con=1.3).col('#7d746c',6.1,.45,.6,.7).col('#c9b79e',9.3,.52,.62,.7).col('#8a5a44',11.1,.6,.68,.7).done(); n=38000; y=r.uniform(-1,s.LEN,n); x=-np.abs(r.uniform(-1.28,5.2,n))*0+r.uniform(-5.2,1.26,n); P=np.stack([x,y,Z(y)+r.normal(-.02,.022,n)],1); s.tP=P.copy(); s.top=stones(P,r.uniform(.03,.062,n),peb,3,.75,par=R,round_=1)
        n=52000; y=r.uniform(-.1,54,n); z=r.uniform(-.92,.0,n); s.fP=np.stack([1.245+0*y,y,z],1); s.face=stones(np.stack([1.245+r.uniform(-.02,.02,n),y,Z(y)+z],1),r.uniform(.028,.054,n),peb,4,.8,par=R,round_=1); dark=M('#4b4037',.95).bump(18,.02,.5).done()
        box(R,(6.5,s.LEN+2,1.0),(-2.03,s.LEN/2,s.GX*s.LEN/2-.70),dark,0).rotation_euler=(math.atan(s.GX),0,0); s.kids=[]
        soil=M('#7a4a30',.95,world=True).photo('excavated_soil_wall',3.2,'#8a5636',.02,.9,con=1.6).col('#5c3521',1.4,.45,.62,.5).col('#a06a45',4,.55,.68,.6).col('#3f2a1f',9,.6,.7,.6).bump(6,.05,.7).done(); b=box(R,(6.6,s.LEN+4,14),(-2.05,s.LEN/2-1,s.GX*(s.LEN/2-1)-7.95),soil,0); box(R,(6.62,125,14),(-2.05,-62.9,-7.75),soil,0); b.rotation_euler=(math.atan(s.GX),0,0)
        rd=box(R,(7.0,125,.30),(-1.9,-63,-.15),asphalt(),0); lay=M('#8a8378',.9).bump(14,.03,.8).done(); box(R,(7,125,.5),(-1.9,-63,-.55),lay,0)
        g=ground_mat(); X,Y=np.meshgrid(np.linspace(-5.4,-60,40),np.linspace(-125,130,190),indexing='ij'); d=-X-5.4; Zz=np.maximum(Y,0)*s.GX+d*.10+sm((d-2)/10)*5+fbm(X/9,Y/9,4)*1.6*sm(d/5); k=190; i=np.arange(39*189); a,c=i//189,i%189; big(np.stack([X,Y,Zz],-1).reshape(-1,3),np.stack([a*k+c,a*k+c+1,(a+1)*k+c+1,(a+1)*k+c],1),g,True,par=R)
        gm=M('#8c9440',.8,world=True).col('#b7a45a',.8,.4,.65).col('#55702c',2.3,.5,.7,.8).done(); n=5000; x=-5.3-np.abs(r.normal(0,5,n)); y=r.uniform(-40,70,n); d=-x-5.4; o=grass(np.stack([x,y,np.maximum(y,0)*s.GX+d*.10+sm((d-2)/10)*5-.05],1),gm); o.parent=R
        for i in range(130): x,y=-r.uniform(9,55),r.uniform(-120,125); d=-x-5.4; o=link(bpy.data.objects.new('t',[q for q in bpy.data.objects if q.name.startswith('tree')][i%6].data),R); o.location=(x,y,max(y,0)*s.GX+d*.10+5*float(sm((d-2)/10))-.4); o.rotation_euler=(0,0,r.uniform(0,6)); k=r.uniform(.7,1.2); o.scale=(k,k,k)
        # right side for the wide views: main road falling away beside the bed (hidden in section views)
        s.right=empty(R); q=s.right; X,Y=np.meshgrid(np.concatenate([[1.30,1.8,2.6,3.6,4.6],np.linspace(12.2,75,34)]),np.linspace(-125,150,150),indexing='ij'); zr=lambda y:-GR*np.maximum(y+6,0)*sm((y+6)/14); up_=np.maximum(Y,0)*s.GX; e=sm((X-1.3)/3.4); Zz=np.where(X<5,up_*(1-e)+zr(Y)*e-.02,zr(Y)-np.maximum(X-14,0)*.8+fbm(X/9,Y/9,4)*1.8*sm((X-13)/6)); Zz[(X>1.35)&(X<5)]+=(fbm(X/1.1,Y/1.1,3)*.10*sm((Y+2)/4))[(X>1.35)&(X<5)]
        k=150; nn=len(X); i=np.arange((nn-1)*149); a,c=i//149,i%149; keep=a!=4; a,c=a[keep],c[keep]; big(np.stack([X,Y,Zz],-1).reshape(-1,3),np.stack([a*k+c,(a+1)*k+c,(a+1)*k+c+1,a*k+c+1],1),g,True,par=q)
        def rs(x0,x1,y0,y1,m,dz): ys=np.linspace(y0,y1,max(2,int((y1-y0)/1.5))); xs=np.linspace(x0,x1,8 if x1-x0>1 else 2); A,B_=np.meshgrid(xs,ys,indexing='ij'); kk=len(ys); ii=np.arange((len(xs)-1)*(kk-1)); aa,cc=ii//(kk-1),ii%(kk-1); big(np.stack([A,B_,zr(B_)+dz],-1).reshape(-1,3),np.stack([aa*kk+cc,(aa+1)*kk+cc,(aa+1)*kk+cc+1,aa*kk+cc+1],1),m,True,uv=np.stack([A-8.5,B_],-1).reshape(-1,2),par=q)
        asp=asphalt(); wm=M('#dcd8cb',.7,uv=True).col('#6a6863',3,.56,.70,.8).done(); rs(4.55,12.3,-125,150,asp,.012); rs(1.25,4.6,-125,-.2,asp,.012)
        for x in(4.95,12.0): rs(x-.07,x+.07,-6 if x<6 else -125,150,wm,.02)
        [rs(8.42,8.56,y,y+3,wm,.02) for y in range(-124,140,9)]; [rs(-1.9+j*.0-.06,-1.9+.06,y,y+3,wm,.01) for j in(0,) for y in range(-124,-14,9)]
        w,kk_=paint('#e4decd',.8,0,0,.5),paint('#232324',.8,0,0,.4); [setattr(box(q,(.42,1.55,.86),(12.9,y,float(zr(np.float64(y)))+.4),(w,kk_)[j%2],.05),'rotation_euler',(-math.atan(GR) if y>2 else 0,0,0)) for j,y in enumerate(np.arange(-120,120,2.4))]
        tr=[o.data for o in bpy.data.objects if o.name.startswith('tree')]; r2=np.random.default_rng(12)
        for i in range(60): x,y=r2.uniform(17,60),r2.uniform(-60,130); o=link(bpy.data.objects.new('t',tr[i%6]),q); o.location=(x,y,float(zr(np.float64(y)))-(x-14)*.8-.5); o.rotation_euler=(0,0,r2.uniform(0,6))
        for i in range(18): o=box(R,(.10,.10,1.0),(-5.25,i*5,i*5*s.GX+.45),paint('#c4231b',.5,0,0,.3) if i%2 else paint('#e9e4d6',.5,0,0,.3),.01)
