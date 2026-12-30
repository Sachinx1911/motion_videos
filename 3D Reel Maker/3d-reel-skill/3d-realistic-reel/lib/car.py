"""A small modern Indian-size car, real metres (4.0 x 1.75 x 1.53), right-hand drive. Origin on the ground in the middle, front = +y.
c=Car('#a3201b'); c.o.location=...; c.roll(metres,steer); c.b.rotation_euler=(pitch,lean,0); c.lamps(low=1,high=0,fog=0,tail=1,brake=0,hazard=0)
c=Car(...,inside=True) has the driver's place too: c.inside(True) shows it. Window edges, seams, lamps and wheel arches are drawn by distance, so they stay sharp close up."""
from fog import *; from fog import _N
from hands import Hand
WR_=.315; YF,YR=1.27,-1.25; TR_=.765
_sd=lambda P,a,b,h,k,r=0:np.hypot(np.maximum(np.abs(P[0]-a)-h+r,0),np.maximum(np.abs(P[1]-b)-k+r,0))+np.minimum(np.maximum(np.abs(P[0]-a)-h+r,np.abs(P[1]-b)-k+r),0)-r     # rounded box, minus = inside
def _poly(x,y,Q):
    d=np.full(x.shape,1e9); s=np.ones(x.shape); n=len(Q)
    for i in range(n):
        (ax,ay),(bx,by)=Q[i],Q[i-1]; ex,ey=bx-ax,by-ay; wx,wy=x-ax,y-ay; k=np.clip((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1); d=np.minimum(d,(wx-ex*k)**2+(wy-ey*k)**2); c1=y>=ay; c2=y<by; c3=ex*wy>ey*wx; s=np.where((c1&c2&c3)|(~c1&~c2&~c3),-s,s)
    return s*np.sqrt(d)
def body_shape(ny=330,nt=132):
    """grid of points of one half section, mirrored. Gives V, faces, and distances for the drawing"""
    s=np.linspace(-1,1,ny); s=np.sign(s)*np.abs(s)**.85; A=np.abs(s); e0=.80; u=np.clip((A-e0)/(1-e0),0,1)*pi/2; nn=4.2; sh=np.maximum(np.cos(u),0)**(2/nn); y=np.sign(s)*np.where(A<e0,A/e0*1.74,1.74+.26*np.sin(u)**(2/2.6))
    I=lambda k:np.interp(y,*zip(*k)); top=I([(-2,.93),(-1.93,1.0),(-1.86,1.13),(-1.72,1.36),(-1.62,1.42),(-1.45,1.455),(-1.1,1.49),(-.6,1.515),(-.2,1.515),(.12,1.485),(.24,1.455),(.60,1.24),(.97,1.022),(1.10,.985),(1.4,.945),(1.7,.885),(1.9,.82),(2,.78)]); k=np.ones(9)/9; top=np.convolve(np.pad(top,4,'edge'),k,'valid'); belt=I([(-2,.93),(-1.6,.985),(-.9,.975),(.3,.95),(1.0,.93),(1.5,.875),(1.9,.79),(2,.75)]); belt=np.minimum(belt,top-.012); bot=I([(-2,.30),(-1.7,.24),(-1.2,.20),(1.2,.19),(1.7,.21),(2,.27)]); w=I([(-2,.80),(-1.5,.855),(-1,.873),(.9,.873),(1.4,.862),(1.75,.835),(2,.80)])
    t=np.linspace(0,1,nt); X=np.zeros((ny,nt)); Z=np.zeros((ny,nt)); PS=np.zeros((ny,nt)); a,b,c=.18,.52,1.
    for i in range(ny):
        zm=.60; f=t/a; k0=t<a; X[i,k0]=w[i]*.86*f[k0]; Z[i,k0]=bot[i]
        k1=(t>=a)&(t<b); q=(t[k1]-a)/(b-a); z=bot[i]+(belt[i]-bot[i])*q; x=w[i]*np.where(z<zm,1-.14*np.clip((zm-z)/(zm-bot[i]),0,1)**2.6,1-.035*np.clip((z-zm)/max(.05,belt[i]-zm),0,1)**2); X[i,k1]=x; Z[i,k1]=z
        k2=t>=b; psi=(t[k2]-b)/(c-b)*pi/2; h=top[i]-belt[i]; m=4.4; xb=w[i]*.965-.012; zz=np.sin(psi)**(2/m)*h; X[i,k2]=xb*np.cos(psi)**(2/m)*(1-.32*zz/.55); Z[i,k2]=belt[i]+zz; PS[i,k2]=np.degrees(psi); X[i,-1]=0
    zc=np.where(y>0,.56,.62)[:,None]; X*=sh[:,None]; Z=zc+(Z-zc)*sh[:,None]; Y=np.repeat(y[:,None],nt,1)
    fr=sm((Y-1.15)/.6); rr=sm((-Y-1.2)/.6); Y=Y-fr*(.20*(np.abs(X)/.87)**2.4+.20*np.maximum(Z-.55,0)+.10*np.maximum(.45-Z,0))+rr*(.12*(np.abs(X)/.87)**2.6+.16*np.maximum(Z-.75,0)*(Z<1.05)+.05*(Z>=1.05))
    dA=np.minimum(np.hypot(Y-YF,Z-WR_),np.hypot(Y-YR,Z-WR_)); side=sm((np.abs(X)-.6)/.15)*(Z<.95); X+=side*(.022*np.exp(-((dA-.36)/.085)**2)-.020*np.exp(-((Z-.44)/.10)**2)*(np.abs(Y)<.85)*sm((.85-np.abs(Y))/.15)+.007*np.exp(-((Z-.80)/.022)**2)); 
    X=np.concatenate([X,-X[:,::-1][:,1:]],1); Y=np.concatenate([Y,Y[:,::-1][:,1:]],1); Z=np.concatenate([Z,Z[:,::-1][:,1:]],1); PS=np.concatenate([PS,PS[:,::-1][:,1:]],1); n,k=X.shape; i=np.arange((n-1)*(k-1)); r,q=i//(k-1),i%(k-1); F=np.stack([r*k+q,r*k+q+1,(r+1)*k+q+1,(r+1)*k+q],1)
    return X,Y,Z,PS,F
_B=[None]
def _bodydata():
    if _B[0] is None:
        X,Y,Z,PS,F=body_shape(); ax=np.abs(X); cap=9.
        dA=np.minimum(np.hypot(Y-YF,Z-WR_),np.hypot(Y-YR,Z-WR_))-.362; arch=np.where((ax>.45)&(Z<.95),dA,cap)
        side=_poly(Y,Z,[(-1.62,1.075),(-1.40,1.035),(.74,1.005),(.60,1.115),(.13,1.392),(-.25,1.425),(-1.0,1.412),(-1.40,1.345)]); side=np.maximum(side,(PS-45)*.009); pill=np.minimum(np.abs(Y+.30)-.035,np.abs(Y+1.10+.25*(Z-1.0))-.025)
        ws=np.maximum(np.maximum(.275-Y,Y-.955),(50-PS)*.010); ws=np.maximum(ws,.3*(Z<.9)); rw=np.maximum(np.maximum(-1.80-Y,Y+1.655),(50-PS)*.010); rw=np.maximum(rw,ax-.60); glass=np.minimum(np.minimum(np.maximum(side,.02-pill),ws),rw)
        blk=np.minimum(np.minimum(np.maximum(side-.018,-9),ws-.012),rw-.012)                     # black edge round the glass, and the posts
        fr=Y>1.45; rr=Y<-1.45; low=np.where(fr,Z-.335,np.where(rr,Z-.40,Z-.265)); sill=low; trim=np.minimum(np.minimum(sill,arch-.040),blk)
        gr=np.where(fr,np.minimum(_sd((X,Z),0,.50,.46,.075,.03),_sd((X,Z),0,.715,.50,.022,.015)),cap); fl=np.where(fr,_sd((ax,Z),.655,.42,.085,.055,.02),cap); trim=np.minimum(trim,np.minimum(gr,fl))
        sk=Z+.10*(ax-.6); lens=np.where(fr,_sd((ax,sk),.655,.715,.165,.062,.035),cap); drl=np.where(fr,_sd((ax,sk),.655,.665,.145,.007,.004),cap)
        tail=np.where(rr,np.minimum(_sd((ax,Z),.665,.905,.165,.050,.03),_sd((ax,Z),.30,.905,.34,.014,.01)),cap); blink=np.where(rr,_sd((ax,Z),.665,.835,.135,.013,.008),np.where(fr,_sd((ax,sk),.655,.755,.135,.010,.006),cap))
        L=[-1.13,-.30,.80]; k=np.searchsorted(L,Y.ravel()).reshape(Y.shape); lo=np.array([-9]+L)[k]; hi=np.array(L+[9])[k]; doors=np.minimum(Y-lo,hi-Y)*np.where(k%2,-1,1); gate=(ax>.6)&(Z>.30)&(PS<4)&(arch>.02); doors=np.where(gate,doors,np.where(k%2,-1,1)*.5)
        hood=np.where((Y>.80)&(PS>1),np.where(True,(PS-17)*.006,0),.5); hood=np.where(Y>1.88,.5,hood); bump_=np.where((Y>1.55)|(Y<-1.55),np.where(Y>0,Z-.62+.0*ax,Z-.74),.5); hatch=np.where((Y<-1.5)&(Z>.70),ax-.80+.25*np.maximum(Z-1.0,0),.5)
        _B[0]=(np.stack([X,Y,Z],-1).reshape(-1,3),F,dict(arch=arch,glass=glass,trim=trim,lens=lens,drl=drl,tail=tail,blink=blink,doors=doors,hood=hood,bumper=bump_,hatch=hatch,grill=gr),PS)
    return _B[0]
def skin_x(y,z):
    """how far out the side of the body is at y, z"""
    V,_,_,PS=_bodydata(); k=(V[:,0]>.4)&(PS.ravel()<60); W=V[k]; d=(W[:,1]-y)**2+(W[:,2]-z)**2; i=np.argsort(d)[:4]; return float(np.average(W[i,0],weights=1/(d[i]+1e-6)))
def skin_y(x,z,front=True):
    """where the nose (or the tail) is at x, z"""
    V=_bodydata()[0]; W=V[(V[:,0]>.05)&((V[:,1]>1.2) if front else (V[:,1]<-1.2))]; d=(W[:,0]-x)**2+(W[:,2]-z)**2; i=np.argsort(d)[:4]; return float(np.average(W[i,1],weights=1/(d[i]+1e-6)))
def _attr(o,D):
    for n,a in D.items(): x=o.data.attributes.new('d_'+n,'FLOAT','POINT'); x.data.foreach_set('value',np.asarray(a,'f4').ravel())
def bodypaint(col,wet=True):
    m=M(col,.28,.0,coat=.9); base=m.c; N=_N(m.t); at_=lambda n:(lambda x:x.outputs['Fac'])(N.new('ShaderNodeAttribute',attribute_name='d_'+n)); inn=lambda n,e=.0012:N.step(at_(n),e,-e); line=lambda n,w=.0026:N.step(N.m('ABSOLUTE',at_(n)),w,w*.45)
    m.col('#000000',900,.62,.75,.10); g=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); N.l(g.outputs['Object'],sp.inputs[0]); ds=N.m('MULTIPLY',N.step(sp.outputs[2],.62,.22),N.step(m.tex(3.5).outputs[0],.30,.62)); m.mixc(ds,'#6f6452',amt=.65)
    tr,gl,ln,dr,ta,bl,gi=[inn(n) for n in('trim','glass','lens','drl','tail','blink','grill')]; seam=N.m('MAXIMUM',N.m('MAXIMUM',line('doors'),line('hood')),N.m('MAXIMUM',line('bumper'),line('hatch'))); seam=N.m('MULTIPLY',seam,N.m('SUBTRACT',1,gl))
    slat=N.step(N.m('SINE',N.m('MULTIPLY',sp.outputs[2],260)),-.2,.3); m.mixc(seam,'#050505').mixc(tr,'#121315').mixc(N.m('MULTIPLY',gi,slat),'#2d2f33').mixc(gl,'#05080a').mixc(ln,'#1a1d20').mixc(dr,'#e9f1f6').mixc(ta,'#7a0a08').mixc(bl,'#a85a10')
    r=N.m('ADD',.30,N.m('MULTIPLY',ds,.45)); mixv=lambda a,f,v:N.m('ADD',N.m('MULTIPLY',a,N.m('SUBTRACT',1,f)),N.m('MULTIPLY',f,v)); r=mixv(mixv(mixv(r,tr,.55),gl,.03),N.m('MAXIMUM',ln,ta),.08); coat=mixv(mixv(N.m('SUBTRACT',.9,N.m('MULTIPLY',ds,.8)),tr,.05),gl,1)
    v={k:N.val(0.) for k in('tail','blink','drl')}; e=N.new('ShaderNodeVectorMath',operation='ADD'); parts=[]
    for f,k,c in((ta,'tail','#ff1c10'),(bl,'blink','#ff8a10'),(dr,'drl','#eef4ff')): x=N.new('ShaderNodeVectorMath',operation='SCALE'); x.inputs[0].default_value=lin(c)[:3]; N.l(N.m('MULTIPLY',f,v[k]),x.inputs['Scale']); parts.append(x.outputs[0])
    N.l(parts[0],e.inputs[0]); N.l(parts[1],e.inputs[1]); e2=N.new('ShaderNodeVectorMath',operation='ADD'); N.l(e.outputs[0],e2.inputs[0]); N.l(parts[2],e2.inputs[1]); I=m.b.inputs
    if wet:                                                                                   # drops standing on the paint
        vo=m.tex(95,kind='voronoi'); dp=N.m('MULTIPLY',N.step(vo.outputs[0],.42,.12),N.step(m.tex(30).outputs[0],.48,.58)); b=N.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.55; b.inputs['Distance'].default_value=.003; N.l(dp,b.inputs['Height']); m.nr=b.outputs[0]
    N.l(r,I['Roughness']); N.l(coat,I['Coat Weight']); N.l(e2.outputs[0],I['Emission Color']); I['Emission Strength'].default_value=1; I['Coat Roughness'].default_value=.05; N.l(N.step(at_('arch'),-.0012,.0012),I['Alpha']); x=m.done(); x.cycles.emission_sampling='NONE'; v['colour']=base; return x,v
def carwheel(par,at,side):
    g=empty(par,at); s=side; ty=M('#19191a',.80).col('#4c463c',7,.45,.72,.5).bump(55,.003,.35).done(); al=paint('#b4b8bc',.28,.9,.3,.35); dk=paint('#191a1c',.5,.2,.1,.5); st=paint('#8f9294',.30,.9,.1,.4); w=.098; R=WR_
    pr=[(.205,-w*.86),(.215,-w*.98),(.245,-w*1.04),(.285,-w*1.02),(.303,-w*.90),(R-.003,-w*.78)]
    for c in(-.055,-.019,.019,.055): pr+=[(R,c-.009),(R-.0075,c-.006),(R-.0075,c+.006),(R,c+.009)]
    pr+=[(R-.003,w*.78),(.303,w*.90),(.285,w*1.02),(.245,w*1.04),(.215,w*.98),(.205,w*.86)]; lathe(g,pr,ty,seg=110)
    n=68; V=[];F=[]                                                                           # cross cuts of the tread
    for i in range(n):
        for sd in(-1,1): a=2*pi*(i+(.5 if sd>0 else 0))/n; b=len(V); V+=[(x,r*math.cos(a+da+abs(x)*.6),r*math.sin(a+da+abs(x)*.6)) for x in(sd*.066,sd*.090) for da in(-.030,.030) for r in(R-.010,R+.0022-(.006 if abs(x)>.08 else 0))]; F+=[(b,b+1,b+3,b+2),(b+4,b+6,b+7,b+5),(b,b+4,b+5,b+1),(b+2,b+3,b+7,b+6),(b+1,b+5,b+7,b+3)]
    mesh(V,F,ty,g); lathe(g,[(.206,-s*.080),(.200,-s*.06),(.186,s*.02),(.192,s*.070),(.207,s*.090),(.212,s*.094),(.214,s*.086)],al,seg=80); lathe(g,[(0,-s*.055),(.198,-s*.055)],dk,seg=40)
    lathe(g,[(.06,s*.004),(.138,s*.004),(.138,-s*.018),(.06,-s*.018)],st,seg=60)              # brake disc
    for k in range(5):                                                                        # five double spokes
        for d in(-.13,.13):
            a=2*pi*k/5+d; V=[];q=[(.040,.030,.062,.040),(.10,.017,.060,.036),(.16,.013,.066,.040),(.203,.018,.074,.044)]
            for r,h,x1,x0 in q: a1=a+(-d*.25 if r<.06 else 0); c,z=math.cos(a1),math.sin(a1); V+=[(s*x1,r*c-h*.62*z,r*z+h*.62*c),(s*x1,r*c+h*.62*z,r*z-h*.62*c),(s*x0,r*c+h*z,r*z-h*c),(s*x0,r*c-h*z,r*z+h*c)]
            F=[(i*4+j,i*4+(j+1)%4,i*4+4+(j+1)%4,i*4+4+j) for i in range(3) for j in range(4)]+[(0,1,2,3),(15,14,13,12)]; o=mesh(V,F,al,g,True); b=o.modifiers.new('b','BEVEL'); b.width=.004; b.segments=3; b.harden_normals=True
    lathe(g,[(0,s*.074),(.030,s*.072),(.034,s*.064),(.056,s*.060),(.060,s*.036)],al,seg=40)
    for k in range(5): a=2*pi*(k+.5)/5; lathe(g,[(0,s*.066),(.008,s*.066),(.009,s*.050)],dk,(0,.046*math.cos(a),.046*math.sin(a)),8)
    return g
_PM={}
class Car:
    def __init__(s,col='#a3201b',at=(0,0,0),par=None,inside=False,plate='00 XX 0000'):
        V,F,D,PS=_bodydata(); s.col=col; s.o=empty(par,at); s.o.name='car'; s.b=empty(s.o); s.out=empty(s.b); m,s.v=bodypaint(col); s.body=big(V,F,m,True,name='carbody',par=s.out); _attr(s.body,D); blk=paint('#121315',.55,0,.1,.2); s.w={}
        s.calip=paint('#5a5d60',.45,.6,.1,.4)
        for n,y in(('f',YF),('r',YR)):
            for sd in(-1,1): s.w[n+('r' if sd>0 else 'l')]=carwheel(s.o,(sd*TR_,y,WR_),sd); q=lathe(s.out,[(0,-.17),(.352,-.17),(.352,.09),(.340,.09),(.340,-.16),(0,-.16)] if sd>0 else [(0,.17),(.352,.17),(.352,-.09),(.340,-.09),(.340,.16),(0,.16)],blk,(sd*.735,y,WR_+.055),40); box(s.o,(.05,.05,.12),(sd*(TR_-.012),y-.125,WR_+.03),s.calip,.012)
        box(s.out,(1.2,3.2,.05),(0,0,.23),blk,0); pl=paint('#e9e7df',.4,0,.2,.25); tx=paint('#17171a',.5,0,0,0)
        for y,z,r in((skin_y(.1,.425)+.008,.425,0),(skin_y(.1,.66,False)-.008,.66,pi)):
            q=empty(s.out,(0,y,z)); q.rotation_euler=(0,0,r); box(q,(.50,.012,.115),(0,.004,0),pl,.004); cu=bpy.data.curves.new('tx','FONT'); cu.body=plate; cu.size=.088; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.materials.append(tx); t=link(bpy.data.objects.new('plate',cu),q); t.location=(0,.0115,0); t.rotation_euler=(pi/2,0,pi)
        gl=M('#0a0d10',.04,0,.7,coat=1).done(); mp=paint(col,.3,0,.9,.1)
        for sd in(-1,1):
            q=empty(s.out,(sd*.985,.66,1.045)); o=lathe(q,[(0,-1),(.5,-.93),(.86,-.62),(1,0),(.86,.62),(.5,.93),(0,1)],mp,seg=28); o.scale=(.105,.062,.070); o=lathe(q,[(0,0),(.9,0)],gl,(0,-.052,0),24,'Y'); o.scale=(.095,1,.058); box(s.out,(.10,.05,.03),(sd*.90,.68,1.0),blk,.012)
            for y in(-.20,-1.03): x=skin_x(y,.865); box(s.out,(.022,.155,.024),(sd*(x+.012),y,.865),mp,.010)
        for x,l in((-.10,.62),(-.62,.46)): tube(s.out,[(x,.975,1.035),(x+l*.5,.955,1.052),(x+l,.945,1.046)],.0075,blk)                                      # wipers
        lathe(s.out,[(0,.10),(.004,.10),(.008,0),(.012,0)],blk,(0,-1.35,1.485),10,'Z')
        # lamps: glass eye, real light, glow, beam
        s.eye={}; s.sp={}; s.gl={}; s.bm={}; s.pos={}
        for sd in(-1,1):
            for n,x,y,z,r in(('hi',.590,None,.722,.036),('lo',.715,None,.712,.038),('fog',.655,None,.42,.034)):
                y=skin_y(x,z)-.004
                e=bpy.data.materials.new('eye'); e.use_nodes=True; b=e.node_tree.nodes['Principled BSDF'].inputs; b['Base Color'].default_value=(.55,.6,.65,1); b['Roughness'].default_value=.12; b['Metallic'].default_value=.6; b['Emission Color'].default_value=lin('#fff1d8' if n!='fog' else '#ffe2ae'); b['Emission Strength'].default_value=0; e.cycles.emission_sampling='NONE'; k=n+('r' if sd>0 else 'l'); s.eye[k]=b['Emission Strength']; p=(sd*x,y,z); s.pos[k]=Vector(p); lathe(s.out,[(0,.018),(r*.6,.014),(r*.92,.003),(r,-.02)],e,p,28,'Y'); lathe(s.out,[(r,-.02),(r*1.12,.008),(r*1.22,.006),(r*1.25,-.03)],s.calip,p,28,'Y')
                w,h,pt,bl=dict(hi=(34,34,.6,.9),lo=(78,78,11,.75),fog=(118,118,16,.8))[n]; l=bpy.data.lights.new('lamp','SPOT'); l.energy=0; l.color=lin('#fff0d6' if n!='fog' else '#ffe4b4')[:3]; l.spot_size=math.radians(w); l.spot_blend=bl; l.shadow_soft_size=.05; o=link(bpy.data.objects.new('lamp',l),s.b); o.location=(p[0],p[1]+.06,p[2]); o.rotation_euler=(pi/2-math.radians(pt),0,0); s.sp[k]=l
                s.gl[k]=Glow(s.b,(p[0],p[1]+.02,p[2]),'#fff0d8' if n!='fog' else '#ffe0a8',dict(hi=2.6,lo=1.5,fog=1.0)[n],0,round=.10,sharp=dict(hi=5,lo=2.5,fog=2)[n]); s.bm[k]=Beam(s.b,(p[0],p[1]+.03,p[2]),'#fff2dc' if n!='fog' else '#ffe6b8',**dict(hi=dict(length=34,wide=9,high=5,down=0),lo=dict(length=22,wide=20,high=8,down=1.2,cut=True),fog=dict(length=11,wide=36,high=8,down=3,cut=True))[n])
            k='r' if sd>0 else 'l'; s.gl['t'+k]=Glow(s.b,(sd*.665,skin_y(.665,.905,False),.905),'#ff2414',1.3,0,(0,-1,0),.05,1.2); s.gl['br'+k]=Glow(s.b,(sd*.665,skin_y(.665,.835,False),.835),'#ff8a14',1.7,0,(0,-1,0),.10,.8); s.gl['bf'+k]=Glow(s.b,(sd*.655,skin_y(.655,.755),.755),'#ff8a14',1.4,0,(0,1,0),.10,.8)
            for n,y,c in(('br',-2.05,'#ff7a10'),('t',-2.05,'#ff1c10')): l=bpy.data.lights.new('b','POINT'); l.energy=0; l.color=lin(c)[:3]; l.shadow_soft_size=.08; o=link(bpy.data.objects.new('b',l),s.b); o.location=(sd*.68,y,.86); s.sp[n+k]=l
        s.I=None; s.lamps(tail=0)
        if inside: s._inside(col,m,V,F,PS); s.inside(False)
        RESET.append(s.reset)
    def tint(s,col): s.v['colour'].default_value=lin(col)                                    # other body colour for this shot
    def reset(s): s.tint(s.col); s.o.location=(0,-900,0); s.o.rotation_euler=(0,0,0); s.b.rotation_euler=(0,0,0); s.b.location=(0,0,0); s.roll(0); s.lamps(tail=0); show(s.o,False)
    def on(s): show(s.o,True); s.inside(False)                                               # call in setup: only cars of this shot are there
    def roll(s,d,steer=0): [setattr(o,'rotation_euler',(-d/WR_,0,steer if k[0]=='f' else 0)) for k,o in s.w.items()]
    def lamps(s,low=0.,high=0.,fog=0.,tail=1.,brake=0.,hazard=0.,beams=1.,light=1.):
        s.v['tail'].default_value=.7*tail+5*brake; s.v['blink'].default_value=9*hazard; s.v['drl'].default_value=2.5*max(low,high)
        for k in('l','r'):
            for n,a in(('lo',low),('hi',high),('fog',fog)): s.eye[n+k].default_value=a*dict(lo=22,hi=60,fog=16)[n]; s.sp[n+k].energy=a*light*dict(lo=900,hi=2600,fog=420)[n]; s.gl[n+k].k=a*dict(lo=1.2,hi=3.2,fog=.8)[n]; s.bm[n+k].k=a*beams*dict(lo=.55,hi=1.1,fog=.35)[n]
            s.gl['t'+k].k=.35*tail+1.1*brake; s.gl['br'+k].k=1.7*hazard; s.gl['bf'+k].k=1.3*hazard; s.sp['br'+k].energy=26*hazard; s.sp['t'+k].energy=2.0*tail+14*brake
    def inside(s,v=True):
        s.isin=v
        if s.I: show(s.I,v); show(s.out,not v); [show(o,not v) for o in s.w.values()]; s.gz=v
    # ---------------- the driver's place
    def _inside(s,col,m,V,F,PS):
        I=s.I=empty(s.b); soft=M('#1b1c1f',.62).bump(260,.0007,.45).col('#26282b',3,.4,.7,.6).done(); pl=M('#131416',.38).bump(300,.0003,.3).done(); gr=M('#7d8084',.32,.9).done(); cl=M('#5d5a55',.95).bump(420,.0006,.4).col('#666259',5,.4,.6,.5).done(); sat=M('#3a3d41',.35,.5).done()
        k=(V[F].mean(1)[:,1]>.93)&(PS.ravel()[F].mean(1)>1); hf=F[k]; u,inv=np.unique(hf,return_inverse=True); o=big(V[u],inv.reshape(-1,4),m,True,name='bonnet',par=I); D=_bodydata()[2]; _attr(o,{a:b.ravel()[u] for a,b in D.items()})
        # dashboard: one long shape, side section (y,z)
        sec=[(.96,1.005),(.88,1.012),(.74,1.008),(.64,.995),(.585,.965),(.57,.92),(.585,.86),(.60,.78),(.56,.72),(.56,.60),(.80,.58)]; n=60; P=[]; Fq=[]
        for i in range(n+1):
            x=-.80+1.6*i/n; b=.07*(abs(x)/.8)**2.2; hu=.045*math.exp(-((x-.36)/.19)**4)
            for j,(y,z) in enumerate(sec): P.append((x,y-b*(j>1)-(.03*math.exp(-((x-.36)/.2)**4) if 2<j<6 else 0),z+(hu if 1<j<5 else hu*.4 if j==1 else 0)))
        q=len(sec); Fq=[(i*q+j,(i+1)*q+j,(i+1)*q+j+1,i*q+j+1) for i in range(n) for j in range(q-1)]; o=mesh(P,Fq,soft,I,True); b=o.modifiers.new('s','SUBSURF'); b.levels=b.render_levels=2
        box(I,(1.02,.012,.030),(-.24,.520,.895),sat,.005); [box(I,(.13,.03,.06),(x,.545,.93),pl,.012) for x in(-.62,-.12,.115)]; [box(I,(.115,.006,.004),(x,.528,.912+k*.012),gr,.001) for x in(-.62,-.12,.115) for k in range(4)]
        scr=M('#05070a',.10,coat=1).done(); box(I,(.215,.016,.125),(0,.555,1.055),scr,.010,(-.12,0,0)); box(I,(.12,.03,.04),(0,.585,.99),pl,.01)
        # instruments behind the wheel
        q=empty(I,(.36,.552,.965)); q.rotation_euler=(-.25,0,0); s.dash=q; box(q,(.33,.02,.125),(0,.012,0),pl,.02); wt=paint('#f4f4ee',.5,0,0,0,1.6); rd=paint('#ff3b1e',.5,0,0,0,2.6); fc=paint('#07080a',.5,0,.1,0); s.need=[]
        for x in(-.088,.088):
            lathe(q,[(0,0),(.056,0)],fc,(x,-.0005,0),48,'Y'); lathe(q,[(.056,.004),(.060,-.006),(.063,.004)],gr,(x,0,0),48,'Y')
            for j in range(13): a=math.radians(-125+250*j/12); L=.010 if j%2==0 else .006; box(q,(.0016,.001,L),(x+(.050-L/2)*math.sin(a),-.002,(.050-L/2)*math.cos(a)),wt,0,(0,a,0))
            nd=empty(q,(x,-.004,0)); box(nd,(.0026,.0012,.046),(0,0,.018),rd,0); lathe(nd,[(0,-.003),(.007,-.003),(.007,.002)],pl,seg=16,axis='Y'); s.need.append(nd)
        for j,v in enumerate(range(0,181,40)):
            a=math.radians(-125+250*v/180); cu=bpy.data.curves.new('n','FONT'); cu.body=str(v); cu.size=.0125; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.materials.append(wt); t=link(bpy.data.objects.new('n',cu),q); t.location=(-.088+.034*math.sin(a),-.003,.034*math.cos(a)); t.rotation_euler=(pi/2,0,0)
        s.hb=paint('#2a6cff',.5,0,0,0,0.0001); bb=M('#2a7bff',.4,emit=1).done(); s.hbv=bb.node_tree.nodes['Principled BSDF'].inputs['Emission Strength']; s.hbv.default_value=0; lathe(q,[(0,-.003),(.006,-.003)],bb,(0,0,.034),16,'Y')
        # steering wheel with hands, column, stalks
        W=empty(I,(.36,.36,.905)); W.rotation_euler=(math.radians(66),0,0); S=s.steer=empty(W); S.scale=(.86,)*3; le=M('#16171a',.5,coat=.05).bump(240,.0006,.4).done(); lathe(S,[(.235+.0186*math.cos(a),.0186*math.sin(a)) for a in np.linspace(0,2*pi,21)],le,seg=96,axis='Z')
        o=lathe(S,[(0,.020),(.045,.018),(.072,.006),(.078,-.012),(.070,-.05)],pl,seg=44,axis='Z'); o.scale=(1,.86,1)
        for a in(math.radians(188),math.radians(-8)): o=box(S,(.17,.046,.016),(.150*math.cos(a),.150*math.sin(a),-.004),pl,.007,(0,0,a)); box(S,(.075,.022,.006),(.128*math.cos(a),.128*math.sin(a),.006),sat,.003,(0,0,a))
        for x in(-.022,.022): box(S,(.020,.16,.012),(x,-.150,-.008),sat,.005)
        q=empty(S); q.scale=(1/.86,)*3; s.hl=Hand(q,'grip',left=True).o; s.hr=Hand(q,'grip').o
        co_=lathe(I,[(0,-.09),(.045,-.09),(.05,.06),(0,.06)],pl,(.36,.47,.885),24,'Y')
        s.K=empty(I,(.565,.452,.945)); s.K.rotation_euler=(0,-.22,.12); st=empty(s.K); s.stalk=st; tube(st,[(-.17,.012,-.004),(-.10,.006,-.002),(-.02,0,0)],.0068,pl); lathe(st,[(0,-.030),(.0105,-.030),(.0125,-.026),(.0125,.022),(.0105,.030),(0,.031)],pl,seg=26); lathe(st,[(.0129,-.006),(.0129,-.003)],wt,seg=26); lathe(st,[(.0129,.006),(.0129,.009)],wt,seg=26)
        tube(I,[(.19,.462,.94),(.13,.455,.955),(.08,.45,.965)],.0075,pl); s.hs=Hand(st,'pinch').o
        # posts, roof, mirror, doors, seats' tops are behind the camera
        pp=cl
        for sd in(-1,1): tube(I,[(sd*.755,.93,1.00),(sd*.70,.60,1.21),(sd*.61,.20,1.415),(sd*.585,-.1,1.455)],.036,pp); box(I,(.07,1.5,.42),(sd*.80,-.10,.80),soft,.03); box(I,(.05,1.5,.012),(sd*.795,-.10,1.012),pl,.006); box(I,(.045,.05,.45),(sd*.735,-.32,1.22),pp,.015,(0,-sd*.38,0))
        box(I,(1.28,1.5,.03),(0,-.52,1.475),cl,.01); box(I,(1.18,.05,.035),(0,.215,1.452),cl,.012)
        for x in(-.33,.33): box(I,(.40,.15,.018),(x,.14,1.440),cl,.008,(.05,0,0))
        q=empty(I,(0,.30,1.335)); box(q,(.235,.03,.065),(0,0,0),pl,.014); box(q,(.215,.004,.050),(0,-.0165,0),M('#9aa4ab',.03,1).done(),.006); tube(q,[(0,.0,.03),(0,.06,.075)],.008,pl)
        for sd in(-1,1): q=empty(I,(sd*.985,.66,1.045)); o=lathe(q,[(0,-1),(.5,-.93),(.86,-.62),(1,0),(.86,.62),(.5,.93),(0,1)],paint(col,.3,0,.9,.1),seg=28); o.scale=(.105,.062,.070); o=lathe(q,[(0,0),(.9,0)],M('#7f8a92',.03,1).done(),(0,-.052,0),24,'Y'); o.scale=(.095,1,.058)
        for x,l in((-.10,.62),(-.62,.46)): tube(I,[(x,.975,1.035),(x+l*.5,.955,1.052),(x+l,.945,1.046)],.0075,pl)
        # drops on the windscreen
        r=np.random.default_rng(5); n=230; a=r.uniform(-.62,.62,n); u=r.uniform(0,1,n); P=np.stack([a,.95-.69*u,1.035+.42*u],1); gls=bpy.data.materials.new('drop'); gls.use_nodes=True; b=gls.node_tree.nodes['Principled BSDF'].inputs; b['Base Color'].default_value=(.75,.8,.85,1); b['Roughness'].default_value=.05; b['Alpha'].default_value=.22; s.drops=stones(P,r.lognormal(-6.45,.45,n),gls,4,.8,'drops',I,2); s.drops.visible_shadow=False
        l=bpy.data.lights.new('in','AREA'); l.energy=7; l.size=.9; l.color=lin('#cfdcea')[:3]; o=link(bpy.data.objects.new('in',l),I); o.location=(-.1,-.75,1.36); o.rotation_euler=(math.radians(62),0,0); s.inl=l; l.energy=16
    def speed(s,kmh): a=lambda v:math.radians(-125+250*v/180); s.need[0].rotation_euler=(0,a(kmh),0); s.need[1].rotation_euler=(0,math.radians(-125+250*(.12+kmh/260)),0)
    def driver(s): return s.b.matrix_world@Vector((.36,-.13,1.245))
