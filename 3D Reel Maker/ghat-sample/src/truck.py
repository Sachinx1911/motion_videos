"""Indian goods truck, real metres. Origin on the ground under the rear axle; +y is forward."""
from kit import *
WR=.50; WB=4.9
def holem():
    m=bpy.data.materials.get('HOLE')
    if not m: m=bpy.data.materials.new('HOLE'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.004,.003,.003,1); b.inputs['Roughness'].default_value=.9; b.inputs['Emission Color'].default_value=lin('#ff4a14'); b.inputs['Emission Strength'].default_value=0
    return m
def wheel(par,at,side):
    g=empty(par,at); ty=M('#1d1c1c',.88).photo('rubber_tiles',.7,'#2a2927',.001,.4,con=1.2).col('#5d5040',9,.45,.7,.55).bump(40,.004,.4).done(); rim=paint('#c8342a',.5,0,.1,.8); st=paint('#8b8d8c',.45,.7,.1,.7); w=.135; s=side
    lathe(g,[(.29,-w*.9),(.33,-w),(.44,-w*1.02),(.485,-w*.86),(WR,-w*.7),(WR,w*.7),(.485,w*.86),(.44,w*1.02),(.33,w),(.29,w*.9),(.29,-w*.9)],ty,seg=64)
    lathe(g,[(.262,s*.034),(.284,s*.050)],holem(),seg=48)
    n=44; V=[];F=[]                                            # tread lugs
    for i in range(n):
        for sd in(-1,1):
            a=2*pi*(i+(.5 if sd>0 else 0))/n; b=len(V)
            for x in(sd*.022,sd*.118):
                for da in(-.045,.045):
                    for r in(WR-.01,WR+.012): V.append((x,r*math.cos(a+da+(abs(x)-.022)*.5),r*math.sin(a+da+(abs(x)-.022)*.5)))
            F+=[(b,b+1,b+3,b+2),(b+4,b+6,b+7,b+5),(b,b+4,b+5,b+1),(b+2,b+3,b+7,b+6),(b+1,b+5,b+7,b+3)]
    mesh(V,F,ty,g)
    lathe(g,[(.30,s*.10),(.315,s*.13),(.30,s*.125),(.27,s*.03),(.20,s*.0),(.17,s*.02),(.13,s*.05),(.12,s*.13),(.09,s*.16),(.0,s*.165)],rim,seg=48)
    for i in range(9): a=2*pi*(i+.5)/9; h=lathe(g,[(0,s*.004),(.030,s*.004)],holem(),(s*.018,.236*math.cos(a),.236*math.sin(a)),14)
    for i in range(10): a=2*pi*i/10; lathe(g,[(.0,s*.05),(.016,s*.05),(.016,s*.01)],st,(0,.165*math.cos(a),.165*math.sin(a)),8)
    return g
def truck():
    T=empty(); B=empty(T); w={}; o=paint('#d9651f',.4,0,.35,.5); wd=M('#8a4a30',.85).photo('old_planks_02',1.3,'#94482c',.004,.8,rnd=True,con=1.4).col('#4c2f22',2.5,.5,.7,.6).done(); wt=M('#2f7c80',.8).photo('wood_peeling_paint_weathered',1.1,'#2f7f86',.004,.8,rnd=True,con=1.3).done(); dk=paint('#26262a',.6,.2,0,.6); ch=paint('#b9bcbc',.25,.9,.3,.45); blk=paint('#121214',.5,0,.1,.3); red=paint('#c4231b',.25,0,.6,.15,.9); amb=paint('#f09a1c',.25,0,.6,.1,.5); yel=paint('#eeb32a',.45,0,.2,.45); wh=paint('#eee9dc',.45,0,.2,.45); gl=M('#0e1a20',.06,0,.6,coat=1).done(); hl=paint('#fff1cf',.2,0,.8,0,2.5); tail=M(None,.42,coat=.3,img='tail.png').bump(30,.002,.3).done(); side=M(None,.45,coat=.25,img='side.png').bump(30,.002,.3).done(); tarp=M('#6a6b45',.92).photo('denim_fabric',1.15,'#6b6d47',.0015,.6,con=1.3).col('#4b4a33',1.6,.42,.66,.7).col('#97896a',.9,.56,.75,.5).bump(5,.05,.7).bump(16,.012,.5).done()
    for sd in(-1,1):
        w['f%d'%sd]=wheel(T,(sd*1.02,WB,WR),sd); w['r%d'%sd]=wheel(T,(sd*1.08,0,WR),sd); w['q%d'%sd]=wheel(T,(sd*.76,0,WR),-sd)
        box(B,(.09,8.4,.24),(sd*.42,1.9,.88),dk,.01); box(B,(.60,.018,.62),(sd*.93,-.95,.62),blk,.006); box(B,(.5,.02,.08),(sd*.93,-.962,.55),yel,.004)
    lathe(T,[(0,-1),(.085,-1),(.085,-.2),(.20,-.12),(.24,0),(.20,.12),(.085,.2),(.085,1),(0,1)],dk,(0,0,WR),24); lathe(T,[(.06,-.9),(.06,.9)],dk,(0,WB,WR),16)
    # goods body: floor, posts, painted boards, tarp
    y0,y1=-2.55,3.75; L=y1-y0; cy=(y0+y1)/2; box(B,(2.5,L,.13),(0,cy,1.10),dk,.01)
    for sd in(-1,1):
        x=sd*1.215; P=[(x,sd*-1*0+a,b) for a,b in((y0,1.17),(y1,1.17),(y1,2.72),(y0,2.72))]; mesh(P,[(0,1,2,3)],side,B,uv=[(0,0),(1,0),(1,1),(0,1)]).modifiers.new('s','SOLIDIFY').thickness=.04
        for i in range(9): box(B,(.07,.075,1.62),(sd*1.25,y0+.04+i*(L-.08)/8,1.95),wt if i%4==2 else wd,.008)
        for z in(1.19,1.95,2.74): box(B,(.055,L,.07),(sd*1.24,cy,z),wd,.008)
        for i in range(5): box(B,(.02,.12,.05),(sd*1.285,y0+.5+i*1.32,1.10),amb,.004)
    mesh([(-1.22,y0-.02,1.17),(1.22,y0-.02,1.17),(1.22,y0-.02,2.72),(-1.22,y0-.02,2.72)],[(0,1,2,3)],tail,B,uv=[(0,0),(1,0),(1,1),(0,1)]).modifiers.new('s','SOLIDIFY').thickness=.03
    for x in(-1.2,1.2): box(B,(.07,.06,1.62),(x,y0-.06,1.95),wd,.01)
    for z in(1.19,2.74): box(B,(2.5,.06,.08),(0,y0-.06,z),wd,.01)
    for x in(-.75,.75): box(B,(.05,.05,.30),(x,y0-.10,1.25),ch,.008); box(B,(.16,.03,.05),(x,y0-.105,1.36),ch,.008)
    n,mm=26,40; V=[];F=[]
    for j in range(mm+1):
        for i in range(n+1):
            u=i/n; a=pi*u; y=y0-.03+(L+.06)*j/mm; sag=.05*abs(math.sin(j/mm*pi*5))+.03*float(noise(j*.7,i*.5)); z=2.66+(.86-sag+.16*float(fbm(j*.16,i*.22,2)))*math.sin(a)**.55; X=-1.27*math.cos(a)*(1 if abs(math.cos(a))<.995 else 1); V.append((X,y,z if 0<i<n else 2.46+.07*float(noise(j*.9,i))))
    F=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(mm) for i in range(n)]; mesh(V,F,tarp,B,True); KK=9; VV=[]
    for k in range(KK+1):                                                  # rear of the tarp: full, folded, hanging a little over the board
        e=k/KK
        for i in range(n+1): p=V[i]; VV.append((p[0]*(1-e),y0-.05-.20*math.sin(min(1,e*1.6)*pi/2)-.05*float(fbm(i*.33,e*3,3)),p[2]*(1-e)+(2.42+.05*float(noise(i*.8,1)))*e))
    mesh(VV,[(k*(n+1)+i+1,k*(n+1)+i,(k+1)*(n+1)+i,(k+1)*(n+1)+i+1) for k in range(KK) for i in range(n)],tarp,B,True)
    mesh([(-1.24+2.48*i/40,y0-.12-.03*float(noise(i*.6,k)),2.72-.34*k/3-(.07*float(noise(i*.45,7)) if k==3 else 0)) for k in range(4) for i in range(41)],[(k*41+i,k*41+i+1,(k+1)*41+i+1,(k+1)*41+i) for k in range(3) for i in range(40)],tarp,B,True); mesh([V[mm*(n+1)+i] for i in range(n+1)]+[(0,y1+.02,2.60)],[(i,i+1,n+1) for i in range(n)],tarp,B); box(B,(2.46,.05,1.6),(0,y1+.02,1.95),wd,.01); rope=paint('#d8c79a',.8,0,0,.3)
    for j in range(4,mm,7): tube(B,[(V[j*(n+1)+i][0]*1.008,V[j*(n+1)+i][1],V[j*(n+1)+i][2]+.012) for i in range(n+1)],.011,rope)
    for j0 in range(1,mm-9,8):
        for dr in(1,-1): tube(B,[(V[(j0+(t_ if dr>0 else 8-t_))*(n+1)+int(t_/8*n)][0]*1.01,V[(j0+(t_ if dr>0 else 8-t_))*(n+1)+int(t_/8*n)][1],V[(j0+(t_ if dr>0 else 8-t_))*(n+1)+int(t_/8*n)][2]+.02) for t_ in range(9)],.008,rope)
    for x0,x1 in((-1.1,.25),(-.25,1.1),(1.1,-.25),(.25,-1.1)): tube(B,[(x0,y0-.17,2.42),((x0+x1)/2,y0-.29,2.80),(x1,y0-.16,3.22 if abs(x1)<.6 else 3.0)],.008,rope)
    # rear end
    box(B,(2.4,.10,.13),(0,y0-.02,.62),ch,.015)
    for i in range(12): box(B,(.19,.012,.09),(-1.045+i*.19,y0-.078,.62),red if i%2 else wh,.002)
    for sd in(-1,1): box(B,(.36,.06,.15),(sd*.95,y0-.05,.88),blk,.015); box(B,(.15,.03,.11),(sd*1.03,y0-.085,.88),red,.012); box(B,(.09,.03,.11),(sd*.89,y0-.085,.88),amb,.012); box(B,(.05,.03,.11),(sd*.80,y0-.085,.88),wh,.01)
    box(B,(.52,.02,.13),(0,y0-.06,.88),yel,.006)
    # cab
    C=empty(B); w['cab']=C; V=[(-1.17,3.95,.72),(1.17,3.95,.72),(1.17,5.72,.72),(-1.17,5.72,.72),(-1.17,3.95,1.75),(1.17,3.95,1.75),(1.17,5.78,1.75),(-1.17,5.78,1.75),(-1.08,3.98,2.78),(1.08,3.98,2.78),(1.08,5.46,2.78),(-1.08,5.46,2.78)]
    c=mesh(V,[(0,3,2,1),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,9,8),(5,6,10,9),(6,7,11,10),(7,4,8,11),(8,9,10,11)],o,C); q=c.modifiers.new('b','BEVEL'); q.width=.07; q.segments=4; q.harden_normals=True; c.data.polygons.foreach_set('use_smooth',[True]*10)
    def lerp(a,b,t): return tuple(a[i]+(b[i]-a[i])*t for i in range(3))
    def pane(q,m,out,a=.07,b=.12): p=[lerp(lerp(q[0],q[1],u),lerp(q[3],q[2],u),v) for u,v in((a,b),(1-a,b),(1-a,1-b),(a,1-b))]; mesh([(x+out[0],y+out[1],z+out[2]) for x,y,z in p],[(0,1,2,3)],m,C)
    pane([V[7],V[6],V[10],V[11]],gl,(0,.012,.004)); pane([V[6],V[5],V[9],V[10]],gl,(.012,0,0),.14); pane([V[4],V[7],V[11],V[8]],gl,(-.012,0,0),.14)
    box(C,(1.7,.05,.52),(0,5.76,1.28),blk,.03); [box(C,(1.6,.03,.035),(0,5.79,1.08+i*.09),ch,.008) for i in range(5)]; box(C,(2.42,.16,.24),(0,5.80,.66),yel,.03); box(C,(2.2,.30,.05),(0,5.62,2.80),yel,.02,(.25,0,0))
    for sd in(-1,1):
        lathe(C,[(0,.05),(.10,.045),(.115,0),(.13,-.02)],hl,(sd*.92,5.78,1.05),24,'Y'); box(C,(.14,.05,.08),(sd*.92,5.80,1.24),amb,.015); box(C,(.05,.05,.40),(sd*1.38,5.55,2.15),blk,.03,(0,0,sd*.2)); tube(C,[(sd*1.1,5.5,2.5),(sd*1.36,5.56,2.42),(sd*1.38,5.55,2.2)],.014,blk); box(C,(.10,1.1,.06),(sd*1.17,4.9,1.10),blk,.02)
        V2=[];F2=[]
        for i in range(17):
            a=pi*i/16
            for r in(.58,.64):
                for x in(sd*.86,sd*1.19): V2.append((x,WB-r*math.cos(a),WR+r*math.sin(a)*.92))
        for i in range(16): b=i*4; F2+=[(b+2,b+3,b+7,b+6),(b+1,b+5,b+7,b+3),(b,b+1,b+3,b+2)]
        mesh(V2,F2,blk,C)
    box(B,(.5,1.1,.42),(1.0,2.35,.72),ch,.09); box(B,(.42,.62,.40),(-1.0,2.2,.74),dk,.04); return T,B,w
SP=None
def fist(par,wheel_m,ang,mir,skin,cloth):
    """hand closed around the rim. s = along the rim (+ = thumb side), e = across it, outwards, n = off it, towards the driver. Sizes from a real 19 cm hand"""
    R,t,TI,BE=.235,.017,math.radians(20),math.tan(math.radians(25)); sg=1 if math.cos(ang)<0 else -1; Z=Vector((0,0,1)); S=[]      # sg: the rim angle falls towards the thumb on the left hand
    def P(s,e,n):
        a=ang-sg*(s+BE*e)/R; r=Vector((math.cos(a),math.sin(a),0)); return r*(R+e*math.cos(TI)+n*math.sin(TI))+Z*(n*math.cos(TI)-e*math.sin(TI))
    def ch(pts,d=.0022):
        for (p,a),(q,b) in zip(pts,pts[1:]):
            k=max(1,int((q-p).length/d)); S.extend((p.lerp(q,i/k),a+(b-a)*i/k) for i in range(k))
        S.append(pts[-1])
    def curve(pts,m=6):      # round the joints a little
        p=[pts[0]]+pts+[pts[-1]]; o=[]
        for i in range(1,len(p)-2):
            for k in range(m): u=k/m; f=lambda a,b,c,d:a*(-.5*u+u*u-.5*u**3)+b*(1-2.5*u*u+1.5*u**3)+c*(.5*u+2*u*u-1.5*u**3)+d*(-.5*u*u+.5*u**3); g=lambda j:Vector((*p[j][0],p[j][1])); q=f(g(i-1),g(i),g(i+1),g(i+2)); o.append((q.x,q.y,q.z,q.w))
        q=pts[-1]; o.append((*q[0],q[1])); return [(P(*q[:3]),q[3]) for q in o]
    W=(-.004,-.064,.044)
    for i,(s,de,dn,ln,rad) in enumerate(((-.0345,-.007,-.003,.86,.0083),(-.0120,-.001,0,.97,.0092),(.0110,.003,.0015,1.0,.0097),(.0345,.000,0,.96,.0095))):      # little .. index
        K=(s,.021+de,.034+dn); w=(W[0]+(i-1.5)*.0085,W[1],W[2]-.002*abs(i-1.5))
        ch(curve([(K,rad*1.22),((s,.0315+de*.5,.016),rad*1.02),((s,.0315+de*.3,-.008),rad*1.10),((s,.022,-.0225),rad*.96),((s,.009,-.0282),rad*1.0),((s,-.006*ln,-.0275),rad*.94),((s,-.0165*ln,-.0215*ln),rad*.80)]))
        ch(curve([(w,.0135),((s*.62+w[0]*.38,-.030,.0405),.0118),(K,rad*1.22)]))                                   # bone to the knuckle
        ch([(P(s*.55+w[0]*.45,-.046,.031),.0150),(P(s*.8,-.018,.0325),.0135),(P(s,.006,.0300),.0110)])          # palm
    for a,b in zip((-.0345,-.0120,.0110),(-.0120,.0110,.0345)): ch([(P((a+b)/2,.010,.033),.0102),(P((a+b)/2,.024,.020),.0072)])      # skin between the knuckles
    T=[((W[0]+.012,-.054,.036),.0165),((.024,-.044,.0325),.0168),((.041,-.033,.0270),.0138),((.056,-.0285,.0135),.0112),((.067,-.0270,-.0010),.0116),((.076,-.0215,-.0135),.0102),((.081,-.0125,-.0225),.0082)]
    ch(curve(T)); ch([(P(.022,-.030,.033),.0140),(P(.034,-.012,.031),.0105),(P(.038,.004,.030),.0095)])          # thumb, and the web to the index finger
    wr=P(*W); el=wr+Vector((-sg*.12,-.44,.50)); f=(el-wr).normalized(); lat=(P(.02,*W[1:])-P(-.02,*W[1:])).normalized()
    for x in(-.0125,-.004,.004,.0125): ch([(P(W[0]+x*1.2,-.058,.042),.0165),(wr+lat*x+f*.018,.0175),(wr+lat*x*1.1+f*.075,.0200)])
    b=bmesh.new()
    for p,rad in S: bmesh.ops.create_icosphere(b,subdivisions=2,radius=rad,matrix=Matrix.Translation(p))
    d=bpy.data.meshes.new('h'); b.to_mesh(d); b.free(); d.materials.append(skin); o=link(bpy.data.objects.new('hand',d),par); m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.0016; m.use_smooth_shade=True; m=o.modifiers.new('s','SMOOTH'); m.factor=.5; m.iterations=7
    nail=paint('#d9a588',.3,0,.4,0); a,c=P(*T[-3][0]),P(*T[-1][0]); ax=(c-a).normalized(); mid=P(.0765,-.0205,-.0145); no=(P(.0765,-.034,-.0165)-mid); no=(no-ax*no.dot(ax)).normalized()
    n=lathe(par,[(0,.0014),(.0040,.0009),(.0058,-.0006)],nail,mid+no*.0092,16,'Z'); x=ax.cross(no); n.rotation_euler=Matrix((x,ax,no)).transposed().to_euler(); n.scale=(1,1.35,1)
    [setattr(q.data,'bevel_resolution',10) for q in(tube(par,[wr+f*.050,wr+f*.10,wr+f*.22,el],.040,cloth),tube(par,[wr+f*.045,wr+f*.060,wr+f*.077],.0432,cloth))]; return o
def flower(par,m,at,seed):
    r=random.Random(seed); V=[];F=[]
    for k in range(70):
        d=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized(); a=d.orthogonal().normalized(); c=d.cross(a); b=len(V); e=r.uniform(.022,.029); V+=[d*.010+a*.004,d*.010-a*.004,d*e-a*.0075+c*.002,d*(e+.002)+c*.004,d*e+a*.0075+c*.002]; F.append((b,b+1,b+2,b+3,b+4))
    o=mesh(V,F,m,par); o.location=at; return o
def interior(par):
    """driver's place, right-hand drive"""
    I=empty(par); dash=M('#5d9490',.55,coat=.15).photo('green_metal_rust',.9,'#5d9490',.0008,.5,rnd=True,con=1.5).col('#7a4a30',4,.58,.68,.85).col('#3f7472',1.3,.5,.7,.5).done(); lt=M('#c9bda2',.8).photo('denim_fabric',.8,'#b9ab8c',.0008,.5,con=1.2).done(); blk=M('#1d1e21',.42).bump(120,.0006,.4).done(); trim=dash; mt=paint('#9a9d9e',.3,.9,.2,.3); gd=paint('#f7a51f',.7,0,0,0,.35); gr=paint('#4c9a3e',.7,0,0,0,.20); rd=paint('#e8501f',.6,0,0,0,.30)
    box(I,(2.2,.55,.34),(0,5.42,1.42),dash,.07); box(I,(2.2,.30,.05),(0,5.50,1.62),blk,.02,(.18,0,0)); box(I,(2.3,.08,.16),(0,5.62,2.72),dash,.03)
    for x in(-1.08,1.08): box(I,(.11,.10,1.25),(x,5.63,2.18),dash,.03,(.30,0,0))
    box(I,(.030,.03,1.1),(0.0,5.67,2.15),blk,.01,(.30,0,0)) if 0 else None
    box(I,(2.3,2.3,.05),(0,4.70,1.05),dash,.0); box(I,(2.3,.05,1.0),(0,5.70,1.25),dash,0); [box(I,(.06,1.6,1.05),(x,4.85,1.27),trim,.02) for x in(-1.15,1.15)]; box(I,(.05,.05,.62),(.12,4.75,1.22),mt,.01,(.15,.1,0)); lathe(I,[(0,.04),(.03,.03),(.036,0),(.03,-.03),(0,-.04)],rd,(.09,4.70,1.55),20,'Z'); f3=M('#e8e2d2',.4,emit=.5).done(); [box(I,(.004,.002,.014),(.58+.062*math.sin(a),5.137,1.55+.062*math.cos(a)),f3,0,(0,a,0)) for a in np.linspace(-2.3,2.3,13)]; nd=empty(I,(.58,5.134,1.55)); box(nd,(.005,.002,.062),(0,0,.026),rd,0); nd.name='needle'; nd.rotation_euler=(0,1.3,0)
    box(I,(2.3,1.9,.04),(0,4.80,2.80),lt,.01); box(I,(.62,.03,.16),(.52,5.40,2.72),lt,.03,(1.0,0,0)); [box(I,(.07,.10,1.0),(x,4.12,2.30),dash,.02) for x in(-1.13,1.13)]; [box(I,(.08,1.6,.05),(x,4.85,1.81),blk,.015) for x in(-1.13,1.13)]; tube(I,[(1.10,4.62,1.62),(1.05,4.66,1.62),(1.05,4.82,1.62),(1.10,4.86,1.62)],.011,mt); box(I,(.02,1.1,.55),(1.115,4.85,1.42),lt,.01)
    pt=M('#7d7a66',.92).photo('denim_fabric',.5,'#8a836c',.001,.6,con=1.2).bump(9,.012,.6).done(); [tube(I,[(x*1.0,3.95,1.36),(x,4.35,1.42),(x*.97,4.72,1.44),(x*.95,4.86,1.30),(x*.95,4.92,1.10)],.082,pt) for x in(.36,.68)]
    hood=box(I,(.44,.18,.17),(.58,5.24,1.54),blk,.05)
    lathe(I,[(0,-.012),(.082,-.012),(.09,0),(.082,.004)],mt,(.58,5.145,1.55),40,'Y'); face=paint('#101418',.4,0,.2,0); lathe(I,[(0,0),(.078,0)],face,(.58,5.140,1.55),40,'Y')
    W=empty(I,(.52,4.80,1.70)); W.rotation_euler=(math.radians(56),0,0); S=empty(W)
    lathe(S,[(.235+.017*math.cos(a),.017*math.sin(a)) for a in np.linspace(0,2*pi,17)],blk,seg=80,axis='Z'); lathe(S,[(0,.012),(.05,.012),(.068,-.005),(.07,-.04)],blk,seg=40,axis='Z')
    for a in(math.radians(200),math.radians(-20),math.radians(270)): tube(S,[(.05*math.cos(a),.05*math.sin(a),-.01),(.15*math.cos(a),.15*math.sin(a),-.018),(.232*math.cos(a),.232*math.sin(a),0)],.0135,mt)
    skin=M('#86604a',.50,sss=.10).col('#6b4633',28,.45,.7,.6).bump(220,.0008,.5).bump(45,.0015,.35).done(); cl=M('#cfc5ae',.92).photo('denim_fabric',.45,'#cbbfa4',.0008,.6,con=1.15).bump(11,.012,.8,stretch=(1,1,3)).done()
    fist(S,None,math.radians(138),-1,skin,cl); fist(S,None,math.radians(42),1,skin,cl)
    # marigold garland and lemon-chilli
    for i in range(41): u=i/40; x=-.98+1.96*u; z=2.60-.20*(1-(2*u-1)**2)-.02*math.sin(u*40); flower(I,gd if i%5 else rd,(x,5.50,z),i)
    H=empty(I,(-.10,5.46,2.40)); lathe(H,[(0,.035),(.022,.02),(.027,0),(.022,-.02),(0,-.035)],paint('#e8cf3a',.4,0,.4,0),(0,0,-.10),14,'Z'); [tube(H,[(0,0,-.05-.03*i),(.02*(-1)**i,0,-.07-.03*i),(.055*(-1)**i,.01,-.10-.03*i)],.007,gr) for i in range(1,5)]; tube(H,[(0,0,.05),(0,0,-.1),(0,0,-.2)],.002,blk)
    l=bpy.data.lights.new('in','AREA'); l.energy=62; l.size=1.0; l.color=lin('#ffe9d0')[:3]; lo=link(bpy.data.objects.new('in',l),I); lo.location=(.1,3.6,2.55); lo.rotation_euler=(math.radians(68),0,0); return I,S,H
