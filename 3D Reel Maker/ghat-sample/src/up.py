def ed(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:80]); s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
ed('kit.py',[("    def bump(s,scale,dist,st=.5,**k):","""    def photo(s,name,size,tint=None,bump=.006,st=.7,fac=None,amt=1,rnd=False,con=1.0,rot=0):
        '''real photo texture (polyhaven, CC0) in metres. tint = keep only light and dark of the photo and give it this colour'''
        f=os.path.join(HERE,'ph',name+'_c.jpg'); mp=s.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/size,)*3; mp.inputs['Rotation'].default_value=(0,0,rot); s.l(s.v,mp.inputs[0])
        if rnd: oi=s.n('ShaderNodeObjectInfo'); q=s.n('ShaderNodeCombineXYZ'); k=s.n('ShaderNodeMath',operation='MULTIPLY'); k.inputs[1].default_value=13.7; s.l(oi.outputs['Random'],k.inputs[0]); [s.l(k.outputs[0],q.inputs[i]) for i in(0,1,2)]; s.l(q.outputs[0],mp.inputs['Location'])
        x=s.n('ShaderNodeTexImage'); x.image=bpy.data.images.load(f,check_existing=True); x.projection='BOX'; x.projection_blend=.25; s.l(mp.outputs[0],x.inputs[0]); bw=s.n('ShaderNodeRGBToBW'); s.l(x.outputs[0],bw.inputs[0]); c=x.outputs[0]
        if tint:
            me=_mean(f); g=s.n('ShaderNodeMath',operation='DIVIDE'); g.inputs[1].default_value=me; s.l(bw.outputs[0],g.inputs[0]); p=s.n('ShaderNodeMath',operation='POWER'); p.inputs[1].default_value=con; s.l(g.outputs[0],p.inputs[0]); v=s.n('ShaderNodeVectorMath',operation='SCALE'); v.inputs[0].default_value=lin(tint)[:3]; s.l(p.outputs[0],v.inputs['Scale']); c=v.outputs[0]
        if bump: b=s.n('ShaderNodeBump'); b.inputs['Strength'].default_value=st; b.inputs['Distance'].default_value=bump/max(.05,_mean(f)); s.l(bw.outputs[0],b.inputs['Height']); (s.l(s.nr,b.inputs['Normal']) if s.nr else None); s.nr=b.outputs[0]
        if fac is None and amt==1: s.c=c; return s
        if fac is None: q=s.n('ShaderNodeValue'); q.outputs[0].default_value=1; fac=q.outputs[0]
        return s.mixc(fac,c,amt=amt)
    def bump(s,scale,dist,st=.5,**k):"""),
("CUR=[None]\n","""CUR=[None]; _mc={}
def _mean(f):
    if f not in _mc: im=bpy.data.images.load(f,check_existing=True); a=np.empty(len(im.pixels),'f4'); im.pixels.foreach_get(a); a=a.reshape(-1,4)[::97,:3]; a=np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); _mc[f]=float((a@np.array([.2126,.7152,.0722])).mean())
    return _mc[f]
"""),
("m.col('#6d5a45',3.2,.48,.72,dirt).col","m.photo('green_metal_rust',1.1,c,.0006,.4,rnd=True,con=1.25); m.col('#6d5a45',3.2,.48,.72,dirt).col")])
s=open('ghat.py',encoding='utf8').read(); a=s.index('def ground_mat():'); b=s.index('def asphalt():')
s=s[:a]+'''def ground_mat():
    m=M('#6f7a3c',.95,world=True).photo('aerial_grass_rock',5.5,'#7d8a38',.03,.6,con=1.1).col('#4f6a2e',.5,.42,.62,.75).col('#94864a',.12,.45,.62,.7); m.photo('forest_ground_04',2.6,'#8a6a48',.015,.5,fac=m.ramp(m.tex(.8).outputs[0],.56,.68),amt=.8)
    g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Normal'],sp.inputs[0]); m.photo('cliff_side',7,'#a8593f',.05,.5,fac=m.ramp(sp.outputs[2],.70,.46),con=1.1); return m.done()
def cliff_mat():
    m=M('#a8593f',.9,world=True).photo('cliff_side',6.5,'#b86249',.07,.8,con=1.25); m.photo('rock_face_03',3.2,'#a2634d',.03,.7,fac=m.ramp(m.tex(.28).outputs[0],.42,.60),con=1.35).col('#6f4334',.5,.52,.72,.65,stretch=(1,1,.25)).col('#d59a74',.33,.58,.74,.45)
    g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Normal'],sp.inputs[0]); n=m.tex(.9); a=m.n('ShaderNodeMath',operation='MULTIPLY'); m.l(m.ramp(sp.outputs[2],.35,.75),a.inputs[0]); m.l(m.ramp(n.outputs[0],.38,.55),a.inputs[1]); return m.mixc(a.outputs[0],'#6c7f35',amt=.9).done()
def cliff():
    """cut rock face with real ledges and blocks: l(s,t), t = height"""
    s=np.arange(S0,S1_,.2); hw=8.5+4*noise(s/27,3.3); e=np.linspace(0,1,64); S,E=np.meshgrid(s,e,indexing='ij'); t=E*(hw[:,None]+1.0); a=S/2.7+.55*noise(S/3.1,t/2.2); b=t/1.75+.40*noise(S/4.3+9,t/3)+.6*_h(np.floor(a).astype('i8'),0*a.astype('i8')); c=_h(np.floor(a).astype('i8'),np.floor(b).astype('i8')); a2=S/.85+.3*noise(S,t); b2=t/.60+.3*noise(S+5,t); c2=_h(np.floor(a2).astype('i8')+77,np.floor(b2).astype('i8'))
    d=fbm(S/10,t/7,3)*1.0+(c-.5)*1.5+(c2-.5)*.34+fbm(S/.8,t/.5,3)*.10; l=np.minimum(-5.55-.27*t+d*sm(t/1.2+.25)-1.6*sm((E-.90)/.10),-4.80); x,y,z=F(S,l); z=z+t-.45-.9*sm((E-.93)/.07); n,k=S.shape; i=np.arange((n-1)*(k-1)); r,q=i//(k-1),i%(k-1); o=big(np.stack([x,y,z],-1).reshape(-1,3),np.stack([r*k+q,(r+1)*k+q,(r+1)*k+q+1,r*k+q+1],1),cliff_mat(),True); m=o.modifiers.new('e','EDGE_SPLIT'); m.split_angle=.9; return S,t,l
'''+s[b:]
open('ghat.py','w',encoding='utf8').write(s)
ed('ghat.py',[("hw*sm((d-.6)/3.4)","hw*sm((d-1.5)/2.2)"),("+np.abs(fbm(s/3.1,l/2.4,4))*1.1*sm((d-.5)/1.2)*(1-sm((d-5)/4)*.7)","+np.abs(fbm(s/3.1,l/2.4,4))*.6*sm((d-4)/1.2)"),
("m=M('#43454a',.86,uv=True).col('#36383d',.22,.4,.62)","m=M('#43454a',.86,uv=True).photo('asphalt_04',3.1,'#56565a',.004,.6,con=1.5).col('#36383d',.22,.4,.62,.7)"),
("w,k=M('#d9d2c0',.85).col(","w,k=M('#d9d2c0',.85).photo('concrete_wall_008',1.6,'#d6cfbe',.004,.7,rnd=True,con=1.6).col("),("M('#232324',.85).col(","M('#232324',.85).photo('concrete_wall_008',1.6,'#2a2a2b',.004,.7,rnd=True,con=1.6).col("),
("con=M('#a49c8c',.9).col(","con=M('#a49c8c',.9,world=True).photo('concrete_wall_008',2.2,'#a49c8c',.004,.7,con=1.5).col("),
("TR=M('#5a4636',.9).col('#33281f',6,.45,.65,.7).bump(18,.02,.7).done()","TR=M('#5a4636',.9).photo('bark_brown_02',.9,'#6a5442',.02,.8,con=1.2).done()"),
("int(520*dens)","int(950*dens)"),("int(420*dens)","int(850*dens)"),("int(130*dens)","int(420*dens)"),
("        gm=M('#8c9440',.8,world=True).col('#b7a45a',.8,.4,.65).col('#55702c',2.3,.5,.7,.8).done(); n=int(15000*dens)","""        cs,ct,cl=cliff()
        for _ in range(int(260*dens)):                                   # plants on the ledges
            i=r.integers(300,cs.shape[0]-1); j=r.integers(6,58) if r.random()<.65 else r.integers(0,4); x,y,z=F(cs[i,j],cl[i,j]); o=link(bpy.data.objects.new('t',T[r.integers(4,6)].data)); q=r.uniform(.28,.62); o.location=(x,y,float(z+ct[i,j])-.75*q-.3); o.rotation_euler=(r.uniform(-.3,.3),r.uniform(-.3,.3),r.uniform(0,6.3)); o.scale=(q*1.1,q*1.1,q)
        gm=M('#8c9440',.8,world=True).col('#b7a45a',.8,.4,.65).col('#55702c',2.3,.5,.7,.8).done(); n=int(15000*dens)"""),
("soil=M('#7a4a30',.95).col('#5c3521',1.4,.45,.62)","soil=M('#7a4a30',.95,world=True).photo('excavated_soil_wall',3.2,'#8a5636',.02,.9,con=1.6).col('#5c3521',1.4,.45,.62,.5)"),
("m=M('#5d7348',.95,world=True).col('#7d7a4c',.006,.4,.6)","m=M('#5d7348',.95,world=True).photo('aerial_grass_rock',70,'#61774a',1.2,.6,con=1.2).col('#7d7a4c',.006,.4,.6,.6)")])
g=open('ghat.py',encoding='utf8').read(); g=g.replace("peb=M('#a08c78',.75)","peb=M('#a08c78',.75,world=True).photo('rock_face_03',.35,'#a89480',.002,.5,con=1.3)").replace("col('#7d746c',1.1,.45,.6).col('#c5b196',2.3,.52,.62,.8).col('#8a5a44',3.1,.6,.68,.8).bump(25,.004,.4)","col('#7d746c',6.1,.45,.6,.7).col('#c9b79e',9.3,.52,.62,.7).col('#8a5a44',11.1,.6,.68,.7)"); open('ghat.py','w',encoding='utf8').write(g)
# truck
ed('truck.py',[("ty=M('#1d1c1c',.88).col(","ty=M('#1d1c1c',.88).photo('rubber_tiles',.7,'#2a2927',.001,.4,con=1.2).col("),
("    for i in range(10): a=2*pi*i/10; lathe(g,[(.0,s*.05)","    for i in range(9): a=2*pi*(i+.5)/9; h=lathe(g,[(0,s*.004),(.030,s*.004)],paint('#0b0a0a',.9,0,0,0),(s*.018,.236*math.cos(a),.236*math.sin(a)),14)\n    for i in range(10): a=2*pi*i/10; lathe(g,[(.0,s*.05)"),
("o=paint('#e06a1a',.34,0,.5,.45); dk","o=paint('#d9651f',.4,0,.35,.5); wd=M('#8a4a30',.85).photo('old_planks_02',1.3,'#94482c',.004,.8,rnd=True,con=1.4).col('#4c2f22',2.5,.5,.7,.6).done(); wt=M('#2f7c80',.8).photo('wood_peeling_paint_weathered',1.1,'#2f7f86',.004,.8,rnd=True,con=1.3).done(); dk"),
("tarp=M('#7b7350',.85).col('#5a5540',2,.4,.65).bump(6,.03,.6).bump(90,.002,.3).done()","tarp=M('#6a6b45',.92).photo('denim_fabric',1.15,'#6b6d47',.0015,.6,con=1.3).col('#4b4a33',1.6,.42,.66,.7).col('#97896a',.9,.56,.75,.5).bump(5,.05,.7).bump(16,.012,.5).done()"),
("yel if i%2 else o,.008)","wt if i%4==2 else wd,.008)"),("(sd*1.24,cy,z),o,.008)","(sd*1.24,cy,z),wd,.008)"),("(x,y0-.06,1.95),o,.01)","(x,y0-.06,1.95),wd,.01)"),("(0,y0-.06,z),o,.01)","(0,y0-.06,z),wd,.01)"),("(0,y1+.02,1.95),o,.01)","(0,y1+.02,1.95),wd,.01)"),
("z=2.66+(.80-sag)*math.sin(a)**.62;","z=2.66+(.86-sag+.16*float(fbm(j*.16,i*.22,2)))*math.sin(a)**.55;"),("else 2.52+.03*float(noise(j*1.3,i))","else 2.46+.07*float(noise(j*.9,i))"),
("mesh([V[i] for i in range(n+1)]+[(0,y0-.02,2.60)],[(i+1,i,n+1) for i in range(n)],tarp,B);","""KK=9; VV=[]
    for k in range(KK+1):                                                  # rear of the tarp: full, folded, hanging a little over the board
        e=k/KK
        for i in range(n+1): p=V[i]; VV.append((p[0]*(1-e),y0-.05-.20*math.sin(min(1,e*1.6)*pi/2)-.05*float(fbm(i*.33,e*3,3)),p[2]*(1-e)+(2.42+.05*float(noise(i*.8,1)))*e))
    mesh(VV,[(k*(n+1)+i+1,k*(n+1)+i,(k+1)*(n+1)+i,(k+1)*(n+1)+i+1) for k in range(KK) for i in range(n)],tarp,B,True)
    mesh([(-1.24+2.48*i/40,y0-.12-.03*float(noise(i*.6,k)),2.72-.34*k/3-(.07*float(noise(i*.45,7)) if k==3 else 0)) for k in range(4) for i in range(41)],[(k*41+i,k*41+i+1,(k+1)*41+i+1,(k+1)*41+i) for k in range(3) for i in range(40)],tarp,B,True);"""),
("    # rear end\n","""    for j0 in range(1,mm-9,8):
        for dr in(1,-1): tube(B,[(V[(j0+(t_ if dr>0 else 8-t_))*(n+1)+int(t_/8*n)][0]*1.01,V[(j0+(t_ if dr>0 else 8-t_))*(n+1)+int(t_/8*n)][1],V[(j0+(t_ if dr>0 else 8-t_))*(n+1)+int(t_/8*n)][2]+.02) for t_ in range(9)],.008,rope)
    for x0,x1 in((-1.1,.25),(-.25,1.1),(1.1,-.25),(.25,-1.1)): tube(B,[(x0,y0-.17,2.42),((x0+x1)/2,y0-.29,2.80),(x1,y0-.16,3.22 if abs(x1)<.6 else 3.0)],.008,rope)
    # rear end
"""),
("dash=M('#4a4c50',.6).col('#5b5146',3,.5,.75,.4).bump(150,.0008,.5).done()","dash=M('#3f7f80',.55,coat=.15).photo('green_metal_rust',.9,'#3f7f80',.0008,.5,rnd=True,con=1.5).col('#7a4a30',4,.58,.68,.85).col('#2c5a5c',1.3,.5,.7,.5).done(); lt=M('#c9bda2',.8).photo('denim_fabric',.8,'#b9ab8c',.0008,.5,con=1.2).done()"),
("trim=paint('#e06a1a',.4,0,.3,.3); mt","trim=dash; mt"),
("    hood=box(","""    box(I,(2.3,1.9,.04),(0,4.80,2.80),lt,.01); box(I,(.62,.03,.20),(.52,5.34,2.60),lt,.03,(.5,0,0)); [box(I,(.07,.10,1.0),(x,4.12,2.30),dash,.02) for x in(-1.13,1.13)]; [box(I,(.08,1.6,.05),(x,4.85,1.81),blk,.015) for x in(-1.13,1.13)]; tube(I,[(1.10,4.62,1.62),(1.05,4.66,1.62),(1.05,4.82,1.62),(1.10,4.86,1.62)],.011,mt); box(I,(.02,1.1,.55),(1.115,4.85,1.42),lt,.01)
    pt=M('#7d7a66',.92).photo('denim_fabric',.5,'#8a836c',.001,.6,con=1.2).bump(9,.012,.6).done(); [tube(I,[(x*1.0,3.95,1.36),(x,4.35,1.42),(x*.97,4.72,1.44),(x*.95,4.86,1.30),(x*.95,4.92,1.10)],.082,pt) for x in(.36,.68)]
    hood=box("""),
("cl=M('#8a8f86',.9).col('#6f7369',5,.4,.7).bump(35,.006,.6).bump(500,.0006,.5).done()","cl=M('#cfc5ae',.92).photo('denim_fabric',.45,'#cbbfa4',.0008,.6,con=1.15).bump(11,.012,.8,stretch=(1,1,3)).done()"),
("skin=M('#9a6040',.5,sss=.25).col('#7d4a30',28,.45,.7,.6)","skin=M('#a86a48',.48,sss=.25).col('#8a5438',28,.45,.7,.6)")])
ed('extras.py',[("fl=M('#33363a',.7,0).col('#74604a',2.2,.42,.68,.8).bump(60,.003,.6).done()","fl=M('#2f7678',.6).photo('green_metal_rust',.8,'#3a7a7a',.001,.6,con=1.5).col('#8a5230',5,.55,.66,.9).col('#6d5a45',2.2,.48,.68,.6).done(); mat=M('#242321',.85).photo('rubber_tiles',.6,'#2c2a28',.001,.5).col('#8a5f42',3.4,.48,.66,.75).done()"),
("[box(g,(1.2,.012,.006),(0,-.5+i*.05,.018),fl,.002) for i in range(18)]","box(g,(.86,.92,.012),(0,-.08,.022),mat,.006); [box(g,(.80,.011,.007),(0,-.50+i*.026,.031),mat,.002) for i in range(33)]"),
("le=M('#5a3320',.55,coat=.2).col('#2f1a10',7,.45,.7,.8).col('#8a5c3c',30,.62,.7,.6).bump(90,.0015,.6).done()","le=M('#7a4527',.55,coat=.12).photo('brown_leather',.16,'#84492a',.0008,.7,con=1.2).col('#4a2716',9,.48,.7,.7).col('#b27a50',16,.60,.72,.5).bump(24,.004,.6).done(); st_=paint('#d8c39a',.8,0,0,.2)"),
("cl=M('#4c5148',.9).col('#3a3e38',4,.4,.7).bump(28,.008,.6).bump(420,.0006,.5).done()","cl=M('#5d614a',.92).photo('denim_fabric',.4,'#666a4e',.0008,.6,con=1.2).bump(9,.016,.8).done()"),
("[tube(f,[(-.030,.03+.022*i,.074-.007*i),(0,.034+.022*i,.092-.0075*i),(.030,.03+.022*i,.074-.007*i)],.0032,so) for i in range(4)]","[tube(f,[(-.036,-.045+.026*i,.108-.013*i),(-.012,-.040+.026*i,.127-.0155*i),(.012,-.034+.026*i,.127-.0155*i),(.036,-.028+.026*i,.108-.013*i)],.0030,st_) for i in range(5)]; tube(f,[(.05*math.cos(a)*(1+.10*math.sin(a)),math.sin(a)*.160-.005,.024) for a in np.linspace(0,2*pi,30)],.0016,st_); tube(f,[(.049*math.cos(a),.035+.045*math.sin(a)*1.0,.030+.045*math.sin(a)) for a in np.linspace(0,pi,14)],.0014,st_)")])
