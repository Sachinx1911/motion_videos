"""Brakes fail in the ghat: 14 shots. A finished example, read it before writing your own scene file.
s..(): set the place up.  p..(t): put truck, camera and cars where they are at second t.  f..(t): smoke, dust, stones"""
from engine import *; from road import *

def s01(): base(26)
def p01(t): s=22+17*t; road(s,17,t,rough=1.6); e=ez(t/SEC['01']); cam(R(s-lerp(16,9.6,e),lerp(1.3,.5,e),lerp(1.25,1.75,e)),R(s+8,lerp(-2.4,-3.3,e),2.05),27,11,12); shake(.006,t)
def f01(t): tyre_smoke(lambda q:22+17*q,t,.62,34)
def s02():
    base(26); show(T,False); g,pb=pedal(None); q=R(60,0,300); g.location=q; temp(g); X.update(g=g,pb=pb,q=q); temp(area(q+Vector((-.7,-.35,.9)),q,26,'#ffd9ab',.5)); temp(area(q+Vector((.7,.3,.7)),q,7,'#9cc4e8',.4))
def p02(t):
    e=t/SEC['02']; c2=ez(e); pr=0
    for a,b,c_ in((.04,.17,.27),(.34,.46,.56),(.63,.74,9)): pr=max(pr,ease((e-a)/(b-a))*(1-ease((e-c_)/.09)))
    a=-.17*(1-pr); P=Vector((0,.40,.62)); X['pb'].rotation_euler=(a,0,0); X['pb'].location=P-Euler((a,0,0)).to_matrix()@P; q=X['q']; cam(q+Vector((lerp(-.66,-.47,c2),lerp(-.56,-.38,c2),lerp(.44,.36,c2))),q+Vector((.02,lerp(.18,.14,c2),lerp(.23,.17,c2))),32,4); shake(.004+.012*pr*(1-pr),t)
def s03(): base(176,inside=True)
def p03(t):
    e=t/SEC['03']; s=96+11.1*t+.5*2.22*t*t; v=11.1+2.22*t; road(s,v,t,rough=1+1.6*e); k=curv(s+8); St.rotation_euler=(0,0,max(-.6,min(.6,-k*42))+.05*nz(t*3.1,8)*(1+e)); Hg.rotation_euler=(.10*nz(t*2.4,4)*(1+2*e),.16*nz(t*2.1,9)*(1+2*e),0); ND.rotation_euler=(0,lerp(-1.1,.9,e),0); c3=ez(e); cam(loc(.50,lerp(3.93,4.20,c3),lerp(2.26,2.20,c3)),loc(.40,6.0,lerp(1.55,1.72,c3)),lerp(19,20.5,c3),11,2.2); shake(.004+.007*e,t)
def s04():
    base(60); l=bpy.data.lights.new('h','POINT'); l.energy=0; l.color=lin('#ff5a1c')[:3]; l.shadow_soft_size=.08; o=link(bpy.data.objects.new('h',l),T); o.location=(1.30,-.05,WR); temp(o); X.update(l=l)
def p04(t): s=50+15*t; road(s,15,t); e=ez(t/SEC['04']); cam(loc(lerp(4.3,2.4,e),lerp(-2.7,-.95,e),lerp(.95,.74,e)),loc(1.1,.12,.66),36,3.2); shake(.004,t)
def f04(t):
    e=ease(t/SEC['04']*1.3); HOLE.default_value=lerp(.3,4.5,e); X['l'].energy=.35*e
    SMK.run(t,44,1.1,lambda k,a,r:(loc(1.12+r.normal(0,.07)+.12*a,.12-2.0*a+r.normal(0,.06),.55+r.uniform(0,.35)+.75*a),.13+.52*a,(.45+.9*e)*r.uniform(.6,1)))
def s05(): base(196); mkcars([(214.5,-1.75,'#e9e6df',11.5),(225.5,-1.7,'#b3261e',11.7),(237,-1.8,'#2f5f9a',11.9),(249,-1.7,'#8d9196',12.1),(238,1.8,'#d9b23a',-11),(268,1.75,'#e9e6df',-11)])
def p05(t): s=176+17*t; road(s,17,t); movecars(t); e=ez(t/SEC['05']); cam(R(s-lerp(38,17,e),lerp(16,7.5,e),lerp(25,11,e)),R(s+lerp(20,13,e),-1.2,0),lerp(30,33,e),11)
def f05(t): tyre_smoke(lambda q:176+17*q,t,.4,16)
def sign():
    g=empty(None,(5002.9,-3,0)); pl=paint('#1c5fa8',.35,0,.3,.15); wh=paint('#f1efe8',.4,0,.2,.1); ps=paint('#a9adad',.4,.8,.1,.3); [box(g,(.09,.09,3.2),(x,0,1.6),ps,.01) for x in(-.75,.75)]; box(g,(2.1,.05,1.25),(0,-.06,2.75),pl,.03); box(g,(2.02,.012,1.17),(0,-.09,2.75),wh,.02); box(g,(1.94,.014,1.09),(0,-.097,2.75),pl,.02)
    for tx,z_,sz in(('EMERGENCY',2.93,.29),('ESCAPE RAMP',2.62,.25),('< LEFT',2.29,.27)): cu=bpy.data.curves.new('tx','FONT'); cu.body=tx; cu.size=sz; cu.align_x='CENTER'; cu.extrude=.004; cu.materials.append(wh); o=link(bpy.data.objects.new('tx',cu),g); o.location=(0,-.112,z_); o.rotation_euler=(pi/2,0,0)
    return g
def s06(): base(0,True,wide=True); ruts(-40,5000); temp(sign())
def p06(t):
    y=-72+66/SEC['06']*t; X6=lambda q:lerp(5002.4,4999.0,ease((q+62)/52)); x=X6(y); h=math.atan2(X6(y+1)-X6(y-1),2); T.location=(x,y,0); T.rotation_euler=(0,0,-h); spin(y,-h*.5); B.rotation_euler=(.006*nz(t*5),h*.35+.006*nz(t*4,2),0); B.location=(0,0,.01*nz(t*8,3)); bpy.context.view_layer.update(); T6=t; go=ez((T6-.95)/1.35,0); bk=ez((T6-3.55)/1.25,0)          # behind the truck -> fly to the ramp -> pull back with the truck
    A6=(Vector((5005.6,y-15,5.2)),Vector((5000.6,y+16,1.2)),27); Z6=(Vector((5002.6,-17.0,4.9)),Vector((4999.7,9.5,1.4)),34); C6=(Vector((5006.6,y-17.5,8.2)),Vector((4999.6,y+15,1.3)),29)
    mx=lambda p,q,e:tuple(a.lerp(b,e) if hasattr(a,'lerp') else lerp(a,b,e) for a,b in zip(p,q)); v6=mx(mx(A6,Z6,go),C6,bk); cam(v6[0],v6[1],v6[2],11,14); mark('ramp',(4998.2,7,1.0)); shake(.003,t)
SL7=.46
def s07(): base(0,True)
def tau7(t): return -.35+SL7*t
def p07(t): u=tau7(t); inbed(ybed(u),.35 if u>0 else 0,t); e=ez(t/SEC['07'],0); y=ybed(u)+WB; cam((lerp(5005.4,5004.4,e),y+lerp(8.2,7.2,e),max(y,0)*.1+lerp(1.15,1.75,e)),(5000.1,y-1.0,max(y-1,0)*.1+1.55),lerp(29,31,e),8); shake(.003+(.010 if u>0 else 0),t)
def f07(t): u=tau7(t); ruts(ybed(u),5000); spray(u,ybed,vbed); bed_dust(u,.7,60,1.0)
def tau8(t): return 1.45+.20*t
def p08(t): u=tau8(t); y=ybed(u); inbed(y,.35,t); yf=y+WB; z=yf*.1; e=ez(t/SEC['08']); cam((5004.9,yf+lerp(1.3,.55,e),z+lerp(.95,.50,e)),(5001.0,yf+.40,z+lerp(.15,-.04,e)),lerp(24,34,e),6); shake(.003,t)
def f08(t): u=tau8(t); ruts(ybed(u),5000); spray(u,ybed,vbed,amount=.8); bed_dust(u,.35,40,1.0)
def s09():
    q=R(60,0,300); base(26); show(T,False); g=empty(None,q); wd=M('#5b4632',.6,coat=.1).photo('old_planks_02',.9,'#6b4a34',.002,.7,con=1.3,rot=pi/2).done(); box(g,(12,12,.05),(0,0,-.025),wd,0); r=np.random.default_rng(2); ms=[M(c,.45,coat=.10).photo('rock_face_03',.12,c,.0003,.4,rnd=True,con=1.1).done() for c in('#b39a80','#968e85','#cdb99c','#9c6a50','#bbae9d','#7d7a74')]; mg=[M(c,.88).photo('rock_face_03',.10,c,.0008,.8,rnd=True,con=1.4).done() for c in('#7d7f82','#6b6d72','#8c8b8f')]; L=[]
    for sd,fn,mm in((-1,sharp_stone,mg),(1,smooth_pebble,ms)):
        for ly,cnt in((0,30),(1,17),(2,8)):
            for i in range(cnt): a=i*2.4+ly; e=.040*math.sqrt(i)*(1-.10*ly); p=Vector((sd*.20+math.cos(a)*e*.80,math.sin(a)*e*1.05,.026+.038*ly)); o=fn(g,p,r.uniform(.025,.033),mm[r.integers(0,len(mm))],int(r.integers(0,9999))); L.append((o,p.copy(),sd,ly,o.rotation_euler.copy(),r.uniform(.7,1.2)))
    W=[]
    for sd in(-1,1): k=wheel(g,(sd*.20,0,.5),1); k.scale=(.24,.24,.24); W.append((k,sd))
    temp(g); X.update(q=q,S=L,W=W); temp(area(q+Vector((-.9,-.5,1.0)),q,15,'#ffd9ab',.5)); temp(area(q+Vector((.9,.7,.9)),q,8,'#9cc4e8',.5)); G.sun.hide_render=True; R0=Vector((0,0,0))
def p09(t):
    e=t/SEC['09']; q=X['q']; dn=ease((e-.18)/.22); ps=ease((e-.40)/.34); 
    for k,sd in X['W']: k.location=(sd*.20,0,lerp(.50,.246,dn)-(.012 if sd<0 else .078)*ps); k.rotation_euler=(-.9*dn-.5*ps,0,0)
    for o,p,sd,ly,r0,j in X['S']:
        c_=Vector((sd*.20,0,0)); d=p-c_; dd=Vector((d.x,d.y*.5,0)); am=(.065 if sd>0 else .006)*ps*j*max(0,1-abs(d.y)/.22)*(1+.5*ly); n=dd.normalized() if dd.length>1e-4 else Vector((1,0,0)); drop=(.036*ly*ps*max(0,1-abs(d.y)/.2) if sd>0 else .003*ps); o.location=p+n*am-Vector((0,0,drop)); o.rotation_euler=(r0.x+am*9*j,r0.y+am*7,r0.z)
    c9=.35*e+.65*ez(e,0); cam(q+Vector((lerp(-.10,.06,c9),lerp(-.74,-.52,c9),lerp(1.18,.88,c9))),q+Vector((0,.03,.075)),25,6.3)
Y10=16.0
def y10(u): T0=1.35; a=3.4; r=max(0,T0-u); return Y10-.5*a*r*r
def p10(t): u=t*.55; y=y10(u); r=max(0,1.35-u); a=max(0,u-1.35); inbed(y,.35 if r>0 else -.30*math.exp(-a*3.2)*math.cos(a*9.4)*-1,t,rough=min(1,r)); e=ez(t/SEC['10']); cam((5003.2,y+lerp(1.1,.45,e),y*.1+lerp(.48,.35,e)),(5001.1,y+lerp(.25,.05,e),y*.1+lerp(.10,.02,e)),lerp(33,38,e),3.2); shake(.004*min(1,r),t)
def f10(t): u=t*.55; ruts(y10(u),5000); spray(u,y10,lambda q:3.4*max(0,1.35-q)*1.8,amount=.7); r=max(0,1.35-u); DST.run(u,30,1.0,lambda k,a,g:((5000+g.normal(0,1),y10(u-a)+g.uniform(-.8,.6),1.6+.5*a),.3+.7*a,.35*min(1,max(0,1.35-(u-a)))))
def s11(): base(0,True,wide=True)
def tau11(t): return min(TS,t/SEC['11']/.90*TS)
def p11(t): u=tau11(t); inbed(ybed(u),.35 if u<TS else 0,t,4998.1,rough=1 if u<TS else 0); e=ez(t/SEC['11'],0); y=ybed(u); cam((5002.4,lerp(6,24,e),lerp(46,64,e)),(5002.2,lerp(18,44,e),1),30,16)
def f11(t): u=tau11(t); ruts(ybed(u),4998.1); bed_dust(u,.55,34,1.6,4998.1)
def s12(): base(0,True,wide=True); ruts(40,4998.6)
def p12(t): a=t+.12; inbed(40,0,t,4998.6,rough=0); B.rotation_euler=(.030*math.exp(-a*1.5)*math.cos(a*9.4),0,0); e=ez(t/SEC['12']); cam((lerp(5002.0,5002.9,e),lerp(52.2,54,e),lerp(5.3,7.0,e)),(4998.6,42,lerp(6.2,6.0,e)),28,8)
def f12(t): DST.run(t+1.2,16,4.0,lambda k,a,r:((4998.6+r.normal(0,3.0)+.5*a,40+r.uniform(-9,7),4.3+r.uniform(0,2.0)-.22*a),1.0+.42*a,.42*math.exp(-t*.55)*r.uniform(.5,1)))
def s13(): base(118); mkcars([(182,1.8,'#e9e6df',-9)])
def p13(t): s=92+9*t; road(s,9,t,rough=.6); movecars(t); e=ez(t/SEC['13']); cam(R(lerp(58,74,e),lerp(24,15,e),lerp(6.5,11,e)),R(lerp(122,140,e),-3,5),30,11)
def s14(): base(230)
def p14(t): s=218+11*t; road(s,11,t,rough=.7); e=ez(t/SEC['14'],0); q=212+6.5*t; cam(R(q,lerp(1.4,1.9,e),lerp(2.3,6.0,e)),R(q+60,lerp(1.5,2,e),lerp(12,15,e)),24,11); shake(.003,t)

SLOW={'07','08','10'}                       # slow motion shots: shorter shutter
for n in SEC: g=globals(); shot(n,g['p'+n],g.get('s'+n) or (lambda:base(0,True)),g.get('f'+n),shutter=.22 if n in SLOW else .5)
apart('02',lambda:X['pb'],lambda:[o for o in X['g'].children if o.name.startswith('wall')][0],'pedal and wall')
for i in range(6): apart('05',lambda:T,lambda i=i:CARS[i][0],f'truck and car {i+1}')
