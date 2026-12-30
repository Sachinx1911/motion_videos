"""Fog on the highway: high beam or low beam. A straight road along +y, driving on the left (own lane x=-1.85), lay-by at y 300..360. Metres, seconds, z up."""
from camera import *
from fog import *; FOG=Fog(see=50,light=.24)                                                  # before every material
from car import *; from fog import _N
import fog,ghat; from ghat import tree_mesh,leafm,grass
from truck import truck
LN=-1.85; Y0,Y1=-160,470; rn=np.random.default_rng(4)
# =========== the place
coll('PLACE')
def strip(x0,x1,z,m,y0=Y0,y1=Y1,dy=2.): y=np.arange(y0,y1+.01,dy); a=lambda x:np.broadcast_to(np.asarray(x,'f8'),y.shape); V=np.stack([np.stack([a(x0),y,a(z)],1),np.stack([a(x1),y,a(z)],1)],1).reshape(-1,3); i=np.arange(len(y)-1)*2; return big(V,np.stack([i,i+1,i+3,i+2],1),m,False)
def wetroad():
    m=M('#2b2d31',.5,world=True,spec=.5).photo('asphalt_04',3.1,'#33353a',.003,.55,con=1.4).col('#202226',.22,.4,.62,.7).col('#3b3d42',.9,.52,.72,.5); N=_N(m.t); sp=N.new('ShaderNodeSeparateXYZ'); N.l(m.v,sp.inputs[0])
    for c in(-2.65,-1.05,1.05,2.65): m.mixc(N.step(N.m('ABSOLUTE',N.m('SUBTRACT',sp.outputs[0],c)),.42,.05),'#24262a',amt=.5)
    pud=N.step(m.tex(.55,stretch=(1,.45,1)).outputs[0],.50,.66); m.mixc(pud,'#17191c',amt=.6); N.l(N.m('SUBTRACT',.52,N.m('MULTIPLY',pud,.36)),m.b.inputs['Roughness']); return m.done()
def soil(): m=M('#55603a',.95,world=True).photo('aerial_grass_rock',5.5,'#5c683a',.03,.6,con=1.1).col('#3f5230',.5,.42,.62,.7); return m.photo('forest_ground_04',2.6,'#5e4c38',.015,.5,fac=m.ramp(m.tex(.8).outputs[0],.54,.66),amt=.8).done()
asp,gnd=wetroad(),soil(); wm=M('#d8d6cc',.55,world=True).col('#77756e',3,.56,.72,.75).done()
strip(-5.3,5.0,0,asp); strip(-400,-5.3,-.05,gnd); strip(5.0,400,-.05,gnd)
for x in(-3.72,3.72): strip(x-.075,x+.075,.006,wm)
V=[];F=[]
for k,y in enumerate(np.arange(Y0,Y1-3,9)): V+=[(-.075,y,.006),(.075,y,.006),(.075,y+3,.006),(-.075,y+3,.006)]; F.append((4*k,4*k+1,4*k+2,4*k+3))
big(V,F,wm,False)
big([(-5.35,298,-.004),(-5.35,362,-.004),(-10.2,350,-.004),(-10.2,310,-.004)],[(0,1,2,3)],asp,False)                                                     # lay-by
gal=paint('#9ea3a5',.42,.75,.1,.45); re_=paint('#d8331c',.3,0,.5,.05,.35); yel=paint('#eeb32a',.45,0,.2,.35); blk=paint('#17181a',.6,0,.1,.3); con=M('#8d8a82',.9,world=True).photo('concrete_wall_008',2.2,'#8f8b83',.004,.7,con=1.5).col('#565349',1.2,.45,.7,.7).done()
def rail(P,step=2.0):
    """steel crash barrier along the points (x,y)"""
    P=np.array(P,'f8'); d=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(P,axis=0).T))]); s=np.arange(0,d[-1],.5); x,y=np.interp(s,d,P[:,0]),np.interp(s,d,P[:,1]); dx,dy=np.gradient(x),np.gradient(y); l=np.hypot(dx,dy); nx,ny=dy/l,-dx/l; pr=[(.0,.44),(.035,.47),(.035,.52),(-.03,.575),(-.03,.595),(.035,.65),(.035,.70),(.0,.73)]; V=np.stack([np.stack([x+nx*a,y+ny*a,0*x+z],1) for a,z in pr],1).reshape(-1,3); n,k=len(s),len(pr); i=np.arange((n-1)*(k-1)); r,q=i//(k-1),i%(k-1); o=big(V,np.stack([r*k+q,r*k+q+1,(r+1)*k+q+1,(r+1)*k+q],1),gal,True); o.modifiers.new('s','SOLIDIFY').thickness=.006
    for j,a in enumerate(np.arange(0,d[-1],step)):
        px,py=np.interp(a,d,P[:,0]),np.interp(a,d,P[:,1]); n_=(np.interp(a,s,nx),np.interp(a,s,ny)); q=empty(None,(px-n_[0]*.12,py-n_[1]*.12,0)); q.rotation_euler=(0,0,math.atan2(n_[1],n_[0])); box(q,(.10,.09,.78),(0,0,.39),gal,.008); box(q,(.10,.05,.16),(.07,0,.585),gal,.006)
        if j%4==0: box(q,(.012,.10,.075),(.160,0,.585),re_,.004)
rail([(-6.1,-60),(-6.1,296),(-7.0,302),(-11.0,312),(-11.0,350),(-7.0,360),(-6.1,366),(-6.1,430)]); strip(4.9,5.25,.18,con); strip(4.9,4.901,.09,con)
[box(None,(.36,2.2,.20),(5.07,y,.09),yel if i%2 else blk,.02) for i,y in enumerate(np.arange(-60,430,2.2))]
# trees, bushes, poles, grass
ghat.TR=M('#4a3c32',.95).photo('bark_brown_02',.9,'#51443a',.02,.8,con=1.2).done(); ghat.LEAF=[leafm('#4f6a35','#66773a','#39552c'),leafm('#6a7038','#7c7640','#4c5a2c'),leafm('#3f6238','#50713c','#2d4a2a')]; T=[tree_mesh(i,[7.5,8.5,6.2,9.5,3.4,2.4][i],[0,2,1,0,1,0][i]) for i in range(6)]; [setattr(t,'location',(0,0,-900)) for t in T]
def plant(x,y,k,s): o=link(bpy.data.objects.new('t',T[k].data)); o.location=(x,y,-.15); o.rotation_euler=(rn.uniform(-.08,.08),rn.uniform(-.08,.08),rn.uniform(0,6.3)); o.scale=(s*rn.uniform(.9,1.15),)*2+(s,)
for y in np.arange(-150,460,11.): plant(-rn.uniform(13.5,17),y+rn.uniform(-3,3),rn.integers(0,4),rn.uniform(.8,1.2)); plant(rn.uniform(10,13),y+rn.uniform(-3,3),rn.integers(0,4),rn.uniform(.8,1.15))
for _ in range(330): plant(rn.choice([-1,1])*rn.uniform(19,75),rn.uniform(-150,460),rn.integers(0,6),rn.uniform(.7,1.3))
for _ in range(170):
    x,y=-rn.uniform(8,12),rn.uniform(-100,440)
    if not 294<y<368: plant(x,y,rn.integers(4,6),rn.uniform(.25,.55))
for y in np.arange(-90,460,3.4): plant(rn.uniform(6.1,6.7),y,rn.integers(4,6),rn.uniform(.28,.42))
for y in np.arange(-130,460,42.):
    q=empty(None,(-9.0 if not 294<y<368 else -13.5,y,0)); lathe(q,[(.13,0),(.085,8.2),(0,8.2)],con,seg=12,axis='Z'); box(q,(1.5,.09,.09),(0,0,7.8),gal,.01)
gm=M('#59683a',.85,world=True).col('#7d7a4a',.8,.4,.65).col('#38502a',2.3,.5,.7,.8).done(); n=9000; x=-rn.uniform(5.4,9.5,n); y=np.where(rn.random(n)<.65,rn.uniform(-15,130,n),rn.uniform(285,385,n)); k=~((y>296)&(y<364)&(x>-11.2)); x=np.where(k,x,-rn.uniform(11.3,15,n)); grass(np.stack([x,y,np.full(n,-.06)],1),gm)
sb=paint('#1f5fae',.4,0,.2,.15); wh=paint('#eef0ee',.4,0,.2,.1); q=empty(None,(-6.7,292,0)); lathe(q,[(.035,0),(.035,2.7)],gal,seg=12,axis='Z'); box(q,(.75,.03,.9),(0,-.05,2.45),sb,.03); cu=bpy.data.curves.new('p','FONT'); cu.body='P'; cu.size=.75; cu.align_x='CENTER'; cu.align_y='CENTER'; cu.materials.append(wh); o=link(bpy.data.objects.new('p',cu),q); o.location=(0,-.07,2.45); o.rotation_euler=(pi/2,0,0)
# =========== the actors
coll('ACTORS'); C=Car('#a3201b',inside=True); C2=Car('#c3c8cd'); TK,TB,TW=truck(); TK.name='lorry'; [setattr(q.inputs['Emission Strength'],'default_value',q.inputs['Emission Strength'].default_value*.10) for m in {m for o in kids(TK) if o.type=='MESH' for m in o.data.materials} for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED']; P1=Person(at=(-11.7,340.6,0),turn=-1.35,shirt='#e0b050',legs='#2f343c',seed=1); P2=Person(at=(-11.9,342.0,0),turn=-1.9,shirt='#dfe4e6',head='cap',top='#7c2f2a',legs='#3b3f36',seed=2,h=1.60)
def off(): show(TK,False); show(P1.o,False); show(P2.o,False); [show(o,False) for o in SHOT]; [setattr(x[2],'off',True) for x in RAY]; C.gl['hir'].off=False; C.speed(0); C.hbv.default_value=0; C.stalk.rotation_euler=(0,0,0); C.steer.rotation_euler=(0,0,0)
SHOT=[]; RESET.append(lambda:[C2.gl['hi'+k].__dict__.update(size=2.6,fwd=0) for k in 'lr']); coll('FX'); MIST=Pool('#c9d2da',.42,90)
# the way it needs to stop, painted on the road
bar=lambda c,k:M(c,.6,emit=k).done(); L1=box(None,(1.5,1,.012),(0,0,0),bar('#f2f5f2',.75),0); L2=box(None,(1.5,1,.012),(0,0,0),bar('#ff5a1c',.85),0); E1=box(None,(3.3,.9,.014),(LN,52,.02),bar('#f2f5f2',.9),0); E2=box(None,(3.3,.9,.014),(LN,122,.02),bar('#ff5a1c',1.),0)
vm=M('#cfd6dc',1,emit=.32).done(); N=_N(vm.node_tree); b=[x for x in vm.node_tree.nodes if x.type=='BSDF_PRINCIPLED'][0]; VA=N.val(0); tx=vm.node_tree.nodes.new('ShaderNodeTexNoise'); tx.inputs['Scale'].default_value=.07; tx.inputs['Detail'].default_value=5; ge=vm.node_tree.nodes.new('ShaderNodeNewGeometry'); N.l(ge.outputs['Position'],tx.inputs['Vector']); sy=N.new('ShaderNodeSeparateXYZ'); N.l(ge.outputs['Position'],sy.inputs[0]); va=(N.m('MULTIPLY',N.m('MULTIPLY',N.m('MULTIPLY',VA,N.m('MAXIMUM',N.step(N.m('ABSOLUTE',N.m('SUBTRACT',sy.outputs[0],LN+.75)),.70,.95),N.step(sy.outputs[1],116.5,117.5))),N.step(sy.outputs[1],50,60)),N.m('ADD',.55,N.m('MULTIPLY',tx.outputs[0],.5))),None)[0]; ou=[x for x in vm.node_tree.nodes if x.type=='OUTPUT_MATERIAL'][0]; sf=ou.inputs[0].links[0].from_socket; mx=N.new('ShaderNodeMixShader'); N.l(va,mx.inputs[0]); N.l(N.new('ShaderNodeBsdfTransparent').outputs[0],mx.inputs[1]); N.l(sf,mx.inputs[2]); N.l(mx.outputs[0],ou.inputs[0])      # see-through OUTSIDE the haze: else the unseen veil shows its own fog and a straight edge
VEIL=mesh([(-60,48,11.5),(60,48,11.5),(60,180,11.5),(-60,180,11.5)],[(0,1,2,3)],vm); VEIL.visible_shadow=False
SHOT+=[L1,L2,E1,E2,VEIL]
# drops in the beam (far bigger than real) and the light that comes back
gls=bpy.data.materials.new('water'); t_,e_=fog._add(gls); N=_N(t_); lw=N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; g_=N.new('ShaderNodeNewGeometry'); dt=N.new('ShaderNodeVectorMath',operation='DOT_PRODUCT'); dt.inputs[1].default_value=Vector((-.45,-.62,.64)).normalized(); N.l(g_.outputs['Normal'],dt.inputs[0]); d2=N.new('ShaderNodeVectorMath',operation='DOT_PRODUCT'); d2.inputs[1].default_value=Vector((.35,-.55,-.75)).normalized(); N.l(g_.outputs['Normal'],d2.inputs[0]); fr_=N.m('SUBTRACT',1,g_.outputs['Backfacing']); N.l(N.m('MULTIPLY',fr_,N.m('ADD',N.m('ADD',N.m('MULTIPLY',N.m('POWER',lw.outputs['Facing'],2.2),.55),N.m('MULTIPLY',N.step(dt.outputs['Value'],.955,.985),3.5)),N.m('ADD',.03,N.m('MULTIPLY',N.step(d2.outputs['Value'],.55,.98),.35)))),e_.inputs[1]); e_.inputs[0].default_value=lin('#dfeaf5')
r=np.random.default_rng(8)
DR=[]; H0=Vector((LN+C.pos['hir'].x,C.pos['hir'].y,C.pos['hir'].z))                           # the lamp, car standing at y 0
for i in range(300):
    y=.25+4.4*r.random()**1.1; a=r.uniform(0,2*pi); q=(.035+.40*r.random()**.6)*(.55+.45*y); DR.append((H0+Vector((math.cos(a)*q*.75,y,math.sin(a)*q*1.1)),r.uniform(.006,.015)))
v_,f_=ico(3); DROPS=big((v_[None]*np.array([a for _,a in DR])[:,None,None]*np.array([1,1,1.04])+np.array([p[:] for p,_ in DR])[:,None]).reshape(-1,3),(f_[None]+np.arange(len(DR))[:,None,None]*len(v_)).reshape(-1,3),gls,name='fogdrops'); DROPS.visible_shadow=False; SHOT.append(DROPS)
HER=[p for p,_ in DR if .9<p.y-H0.y<3.6][:46]; go_m=bar('#fff3dc',5); bk_m=bar('#ffb52e',5); RAY=[(box(None,(.0035,.16,.0035),(0,0,-50),go_m,0),box(None,(.0032,1,.0032),(0,0,-50),bk_m,0),Glow(None,p,'#ffd98a',.16,0,round=1,pull=.01),p,r.random()) for p in HER]; SHOT+=[o for a,b_,g,_,_ in RAY for o in(a,b_)]
[setattr(o,'visible_shadow',False) for a,b_,*_ in RAY for o in(a,b_)]
# =========== helpers
K=1/3.6
def base(car=True): off(); (C.on() if car else None)
def seat(p,q,mm,f=8.,foc=None): bpy.context.view_layer.update(); m=C.b.matrix_world; return free(m@Vector(p),m@Vector(q),mm,f,m@Vector(foc) if foc else None)     # a camera inside the car
def drive(c,y,v,t,x=LN,turn=0.,pitch=0.,rough=1.): c.o.location=(x,y,0); c.o.rotation_euler=(0,0,turn); c.roll(y,0); c.b.rotation_euler=(pitch+.004*nz(t*5,1)*rough,.004*nz(t*4,2)*rough,0); c.b.location=(0,0,.006*nz(t*8,3)*rough); bpy.context.view_layer.update()
def face(t): FOG.face()
def mist(t,car,rate=26,k=.5):                                                                 # water thrown up behind the wheels; car(time)->(x,y,speed)
    def f(i,a,r): x,y,v=car(t-a); return (x+(-1,1)[i%2]*(.75+r.uniform(-.1,.1)+.25*a),y-1.5+v*.35*a+r.uniform(-.2,.2),.16+.35*a+r.uniform(0,.1)),.16+.55*a,k*min(1,v/12)*r.uniform(.5,1)
    MIST.run(t,rate,1.2,f)
EYE=((.36,-.13,1.285),(.24,4,1.045))
# =========== the shots
def in_(): base(); C.inside(True); FOG.at(C); show(C.hr,False)
def p01(t,on=.62):                                                                            # high beam goes on: the road is gone
    v=62*K; drive(C,v*t,v,t); C.steer.rotation_euler=(0,0,.05*nz(t*1.3,8)); h=at(t,on,.16,'out'); C.stalk.rotation_euler=(.55*at(t,on-.12,.16),0,0); C.lamps(low=1,high=h,beams=0); C.hbv.default_value=4*h; C.speed(62); FOG.set(see=62,light=.22,hi=h,lo=1.4,t=t); e=glide(t,SEC['01'],start=0); A=seat((.36,-.17,1.285),(.27,4,1.02),22,11); A.push(1-.045*e).put(); hero('01',C.o); hand(t,'car',.7)
def s02(): base(); C.o.location=(LN,0,0); show(DROPS); C.lamps(high=1,beams=.5,tail=0); C.gl['hir'].off=True; [setattr(x[2],'off',False) for x in RAY]
FLY2=Fly([free(H0+Vector((.0,.03,.0)),H0+Vector((0,1.2,.0)),35,2.4),free(H0+Vector((.05,.42,.02)),H0+Vector((.0,1.5,.0)),42,2.2),free(H0+Vector((.02,.78,.03)),H0+Vector((-.01,1.9,.0)),50,2.)])
def p02(t):
    FOG.set(see=30,light=.10+.05*at(t,2.6,2.2),t=t*.3); e=glide(t,SEC['02'],start=.12,land=.5); V2=FLY2.at(e); V2.put(); hand(t,'drone',.10); hero('02',spot(H0+Vector((0,1.5,-.1)),.3,.3,.3)); eye=V2.p
    for a,b_,g,p,u in RAY:                                                                    # out to the drop, a flash, and back to our eyes
        t0=1.25+1.5*u; q=(t-t0)/.42; w=(t-t0-.42)/.85; n=0
        while w>1.15: n+=1; w-=1.75; q=(t-t0-n*1.4875)/.42
        s=Vector((lerp(H0.x,p.x,.5),H0.y,lerp(H0.z,p.z,.5))); show(a,0<q<1); show(b_,0<w<1); g.k=1.5*math.exp(-((t-t0-n*1.4875-.44)/.13)**2)+.35*(0<w<1)*(1-w)
        if 0<q<1: a.location=s.lerp(p,q); a.rotation_euler=(p-s).to_track_quat('Y','Z').to_euler()
        if 0<w<1: d=eye+Vector(((p.x-H0.x)*.42,.10,(p.z-H0.z)*.42)); d=p.lerp(d,.72); u0,u1=max(0,1.6*w-.6),min(1,1.6*w); b_.location=p.lerp(d,(u0+u1)/2); b_.scale=(1,max(.01,(u1-u0)*(d-p).length),1); b_.rotation_euler=(d-p).to_track_quat('Y','Z').to_euler()
TY=60.
def lorry(y): show(TK); TK.location=(LN,y,0)
def s03(): base(False); lorry(TY)
def p03(t): e=glide(t,SEC['03'],start=0,land=.5); FOG.set(see=lerp(115,58,e),light=.21,t=t); blend(view(TK,.24,205,46,30),view(TK,.92,197,3,30,at=(0,-.6,-.1),place=(.52,.47)),e).put(); hand(t,'drone',.6)
def s04(): base(); lorry(54.7); C.o.location=(LN,0,0); [show(o) for o in(L1,L2,E1,E2,VEIL)]; C.lamps(low=1,beams=.6)
UP=lambda:free((LN+8.5,58,140),(LN+8.5,58.01,0),36,11,place=(.5,.5))
def p04(t):
    S=SEC['04']; e=at(t,.35,2.5,'smooth'); FOG.set(see=lerp(80,4200,e**1.5),light=lerp(.24,.42,e),t=t); a=max(.02,120*min(1,t/S/.47)); g=min(a,50); L1.scale=(1,g,1); L1.location=(LN,2+g/2,.02); h=max(.01,a-50); L2.scale=(1,h,1); L2.location=(LN,52+h/2,.02); L2.hide_render=a<=50; E1.hide_render=a<50; E2.hide_render=a<119.9; VA.default_value=.93*at(t,4.55,.7); A=view(C,.80,-128,9,30,place=(.5,.52)); B_=View((LN+9,60,0),139,-180,89.6,36,11); blend(A,B_,e).put(); mark('end',(LN,122,0)); mark('seen',(LN,52,0)); hero('04',C)
c5=tempo([(0,1),(.30,1),(.62,.17),(3,.17)]); T5=1.42; R5=c5(T5); GAP=.95; Y5=TY-2.75-GAP-2.0; V5,A5=12.,6.5
def y5(r): q=max(0,R5-r); return Y5-V5*q-.5*A5*q*q
def s05(): base(); lorry(TY); C.lamps(low=1,brake=1,beams=.5); [show(o,False) for o in C.bm['fogl'].o.children]
def p05(t): r=min(c5(t),R5); FOG.set(see=46,light=.22,t=r); y=y5(r); drive(C,y,V5,r*3,pitch=-.028,rough=1.5); C.roll(1.3,-.03); e=min(1,t/T5); W5=Vector((LN,y,0)); free(W5+Vector((-2.05,-1.0,.42)),W5+Vector((-.50,3.9,.88)),25,8,W5+Vector((-.8,1.27,.4))).vertigo(.72,curve(e,'soft')).put(); rumble(r*2,.35*(t<T5)); hero('05',C)
def f05(t):
    r=min(c5(t),R5); MIST.run(r+3,70,.7,lambda i,a,q:((LN+(-1,1)[i%2]*(.80+.5*a+q.uniform(-.08,.08)),y5(r-a)+(1.1 if i%4<2 else -1.4)-.25*a*2,.05+.55*a+q.uniform(0,.08)),.10+.55*a,.75*q.uniform(.5,1))); FOG.face()
def p06(t):                                                                                   # high beam off, low beam, fog lamps: the road comes back
    v=48*K; drive(C,130+v*t,v,t); C.steer.rotation_euler=(0,0,.04*nz(t*1.2,8)); h=1-at(t,.78,.22,'out'); lo=at(t,2.05,.35,'out'); fo=at(t,2.95,.35,'out'); C.stalk.rotation_euler=(.55*(1-at(t,.62,.16))-.35*at(t,1.95,.16),0,0); C.lamps(low=max(lo,.0),high=h,fog=fo,beams=0); C.hbv.default_value=4*h; C.speed(lerp(50,42,e:=t/SEC['06'])); FOG.set(see=lerp(34,66,at(t,.8,2.2)),light=.20,hi=h,lo=.25+.45*lo+.15*fo,t=t); k=at(t,.95,1.25); A=seat((.50,-.055,1.165),(.545,.45,.975),32,2.6); B_=seat((.36,-.17,1.285),(.27,4,1.02),22,11); blend(A,B_,k,'line').put(); hero('06',C.o); hand(t,'car',.55)
def y7(t): return 60+10.4*t
def s07(): base()
def p07(t): e=glide(t,SEC['07'],start=0,land=0); drive(C,y7(t),10.4,t); C.lamps(low=1,fog=1,beams=.8); FOG.set(see=62,light=.23,t=t); view(C,.50,196,4,26,place=(.5,.50)).orbit(28*e).push(.77,e).lag(lambda s:Vector((LN,y7(s),0)),t,.3).put(); hand(t,'steady',.8); whip_out(t,SEC['07'],40)
Q8=Queue(2,6,9.5,lead=lambda t:9.5 if t<1 else 7.6,gap=6.)
BL=[.55+.74*i for i in range(-2,8)]; blinkon=lambda t:max(there_back(t,a,.05,.32,.08,'soft') for a in BL)
def s08(): in_(); show(C.hr,True); show(C.hs,False); C2.on(); C.tint('#33506e'); C2.tint('#a3201b')
def p08(t): a,v=Q8.at(0,t); b,w=Q8.at(1,t); drive(C2,120+a,v,t+3); drive(C,125.5+b,w,t); C.steer.rotation_euler=(0,0,.05*nz(t*1.3,4)); C.lamps(low=1,beams=0); C2.lamps(low=1,beams=.4,hazard=1.5*blinkon(t),tail=2.2); C.speed(w/K); FOG.set(see=52,light=.22,lo=.35,t=t); seat((.36,-.17,1.285),(.20,8,.97),24,11).zoom(24*1.24**beats(t,[BL[3],BL[4],BL[5]],.4)).put(); hero('08',C2); hand(t,'car',.55); whip_in(t,40)
W9=Path([(LN,262,0),(LN,284,0),(LN,300,0),(-4.4,314,0),(-7.4,326,0),(-7.75,336,0),(-7.75,350,0)]); D9=W9.len-10.5; T9=3.35; A9=4.2
def d9(t): q=max(0,T9-t); return D9-.5*A9*q*q if q<1.6 else D9-.5*A9*1.6**2-A9*1.6*(q-1.6)
def s09(): base(); C2.on(); C2.o.location=(-8.0,346.5,0); C2.lamps(hazard=0,tail=.5); show(P1.o); show(P2.o)
def p09(t): d=d9(t); l,o=W9.at(d); C.o.location=l; C.o.rotation_euler=o; q=max(0,T9-t); C.roll(d,0); C.b.rotation_euler=(-.018*min(1,q)*(q>0)+.02*math.exp(-3*max(0,t-T9))*math.sin(8*max(0,t-T9)),0,0); hz=there_back((t-T9-.25)%.74,.02,.05,.32,.08,'soft') if t>T9+.25 else 0; C.lamps(low=1,fog=1,brake=float(.05<q<1.6),hazard=hz,beams=.12); C2.lamps(hazard=there_back(t%.74,.02,.05,.32,.08,'soft'),tail=.6); P1.stand(t); P2.stand(t+4); FOG.set(see=100,light=.25,t=t); e=glide(t,SEC['09'],start=0,land=.5); view(spot((-8.0,339.0,0),6.5,10,1.8),1.12,192,7,28,place=(.5,.52)).orbit(66*e).crane(4.2*e).put(); hand(t,'drone',.5); hero('09',C)
def s10(): base(); C2.on(); C.o.location=(LN,150,0); C2.o.location=(-LN,150,0)
def p10(t): FOG.set(see=46,light=.17,t=t); C.lamps(low=1,fog=1,beams=0,light=.16); C2.lamps(high=1,beams=0,light=.10); [C2.gl['hi'+k].__dict__.update(size=5.2,fwd=.86) for k in 'lr']; e=glide(t,SEC['10'],start=0,land=.5); view([C,C2],lerp(.86,1.0,e),0,5,45,place=(.5,.47)).put(); hand(t,'steady',.5)
def p11(t): p01(t-SEC['11'])
shot('01',p01,in_,face); shot('02',p02,s02,face,shutter=.3); shot('03',p03,s03,face); shot('04',p04,s04,face); shot('05',p05,s05,f05,shutter=.3); shot('06',p06,in_,face)
shot('07',p07,s07,lambda t:(mist(t,lambda s:(LN,y7(s),10.4)),face(t))); shot('08',p08,s08,lambda t:(mist(t,lambda s:(LN,120+Q8.at(0,s)[0],8.),20,.4),face(t))); shot('09',p09,s09,face); shot('10',p10,s10,face)
if '11' in SEC: shot('11',p11,in_,face)
apart('05',lambda:C.o,lambda:TK,'car and truck'); apart('09',lambda:C.o,lambda:C2.o,'the two cars in the lay-by')
