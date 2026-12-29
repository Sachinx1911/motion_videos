import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from board import *; from extras import *
sel=A[3:]; peb=PEB(); DU=dustm(); SM=dustm('#d9d6d2',.7); tmp=[]
def go(n):
    t=time.time(); sc.render.filepath=f'{out}/{n}.png'; bpy.ops.render.render(write_still=True); print(n,round(time.time()-t,1),'s')
    for o in tmp:
        for q in kids(o): bpy.data.objects.remove(q)
    tmp.clear()
def cars(P):
    for s,l,col,fw in P: g=car(col); x,y,z=F(s,l,.03); g.location=(x,y,z); g.rotation_euler=(-math.atan(GR)*(1 if fw else -1),0,-head(s)+(0 if fw else pi)); tmp.append(g)
def puffs(L,m,rs=1):
    r=np.random.default_rng(int(rs))
    for p,rad,a in L: tmp.append(puff(p,rad,m,co.location+Vector(r.normal(0,.3,3)),a))
def wheelsmoke(s,n=16):
    r=np.random.default_rng(4); puffs([(R(s-.8-i*.42,-1.75+sd*1.1+r.normal(0,.12+.02*i),.35+.055*i+r.uniform(0,.15)),.35+.075*i,.55*(1-i/n)) for i in range(n) for sd in(-1,1)],SM)
want=lambda n:not sel or n in sel; ND=[o for o in bpy.data.objects if o.name.startswith('needle')][0]
if want('01'): base(26); cam(R(14.2,.9,1.35),R(36,-.95,2.2),27,11,11); wheelsmoke(26); go('01')
if want('02'):
    base(26); show(T,False); g,f=pedal(None); g.location=R(60,0,300); tmp.append(g); q=g.location; l=bpy.data.lights.new('a','AREA'); l.energy=22; l.size=.5; l.color=lin('#ffd9ab')[:3]; lo=link(bpy.data.objects.new('a',l)); lo.location=q+Vector((-.7,-.35,.9)); lo.rotation_euler=(q-lo.location).to_track_quat('-Z','Y').to_euler(); tmp.append(lo); l2=bpy.data.lights.new('b','AREA'); l2.energy=5; l2.size=.4; l2.color=lin('#9cc4e8')[:3]; lp=link(bpy.data.objects.new('b',l2)); lp.location=q+Vector((.7,.3,.7)); lp.rotation_euler=(q-lp.location).to_track_quat('-Z','Y').to_euler(); tmp.append(lp); cam(q+Vector((-.52,-.42,.34)),q+Vector((.02,.13,.17)),33,3.5); go('02'); show(T,True)
if want('03'): base(176,inside=True); ND.rotation_euler=(0,.95,0); St.rotation_euler=(0,0,.35); cam(loc(.50,3.98,2.24),loc(.44,6.0,1.58),20,11,2.2); go('03'); St.rotation_euler=(0,0,0)
if want('04'):
    base(60); hm=hot(None); d=lathe(T,[(.05,.10),(.205,.10),(.215,.06),(.215,-.10),(.05,-.10)],hm,(1.05,0,WR),64); tmp.append(d); l=bpy.data.lights.new('h','POINT'); l.energy=2.2; l.color=lin('#ff5a1c')[:3]; l.shadow_soft_size=.1; lo=link(bpy.data.objects.new('h',l),T); lo.location=(1.42,-.05,WR); tmp.append(lo); cam(loc(2.75,-1.5,.72),loc(1.1,.10,.62),40,2.8); r=np.random.default_rng(8); puffs([(loc(1.2+r.normal(0,.1),-.15-.12*i+r.normal(0,.08),.75+.10*i),.22+.06*i,.8*(1-i/11)) for i in range(11)],SM); go('04')
if want('05'): base(196); cars([(222,-1.75,'#e9e6df',1),(233,-1.7,'#b3261e',1),(244,-1.8,'#2f5f9a',1),(256,-1.7,'#8d9196',1),(214,1.8,'#d9b23a',0),(246,1.75,'#e9e6df',0)]); cam(R(163,16,27),R(224,-1.5,0),31,11); go('05')
if want('06'):
    bed(-15,0,True); T.location.x=4999.3; T.location.y=-13; g=empty(None,(5002.9,-3,0)); pl=paint('#1c5fa8',.35,0,.3,.15); wh=paint('#f1efe8',.4,0,.2,.1); ps=paint('#a9adad',.4,.8,.1,.3); [box(g,(.09,.09,3.2),(x,0,1.6),ps,.01) for x in(-.75,.75)]; box(g,(2.1,.05,1.25),(0,-.06,2.75),pl,.03); box(g,(2.02,.012,1.17),(0,-.09,2.75),wh,.02); box(g,(1.94,.014,1.09),(0,-.097,2.75),pl,.02); [ (lambda cu,z_,sz:(setattr(cu,'body',tx),setattr(cu,'size',sz),setattr(cu,'align_x','CENTER'),setattr(cu,'extrude',.004),cu.materials.append(wh),[setattr(ob,'location',(0,-.112,z_)) or setattr(ob,'rotation_euler',(pi/2,0,0)) for ob in [link(bpy.data.objects.new('tx',cu),g)]]))(bpy.data.curves.new('tx','FONT'),z_,sz) for tx,z_,sz in(('EMERGENCY',2.93,.29),('ESCAPE RAMP',2.62,.25),('< LEFT',2.29,.27))]; tmp.append(g); wd=M('#c4523c',.8,world=True).done(); cam((5003.6,-28,3.4),(5001.4,2,1.6),27,11,14); go('06')
def em(yw,v):
    def f(te,w):
        y=(yw+WB if w else yw)+v*(te); return ((5000+random.choice((-1,1))*random.uniform(.9,1.3),y+.1,y*.1-.02),v,y*.1) if y>0 else None
    return f
def dust(y,n=26,k=1,back=.55):
    r=np.random.default_rng(6); puffs([((5000+r.normal(0,1.1),y-back*i*.9+r.normal(0,.3),max(0,y-back*i)*.1+.25+.05*i+r.uniform(0,.3)),.45+.075*i,.75*k*(1-i/n)) for i in range(n)],DU)
if want('07'): bed(3.2,.13); tmp.append(spray(0,em(3.2,17),peb,2,1500)); cam((5005.2,14.6,1.75),(4999.9,5.6,1.75),30,8); dust(7.0,22,.8); go('07')
if want('08'): bed(9,.40); tmp.append(spray(0,em(9,13),peb,3,1300)); cam((5004.6,14.2,1.75),(5001.0,14.05,1.30),29,5.6); r=np.random.default_rng(1); dust(12.8,14,.45); go('08')
if want('09'):
    q=R(60,0,300); base(26); show(T,False); g=empty(None,q); tmp.append(g); wd=M('#5b4632',.7).col('#3a2a1c',3,.42,.62,.8,stretch=(9,.6,1)).bump(12,.006,.5,stretch=(9,.6,1)).done(); box(g,(3,3,.05),(0,0,-.025),wd,0); r=np.random.default_rng(2); cs=['#a58a72','#8c8178','#c9b397','#96664c','#b7a896','#74716f']; ms=[M(c,.42,coat=.12).col('#5f5148',9,.5,.7,.5).col('#e6d7bf',26,.62,.70,.5).bump(60,.0008,.4).done() for c in cs]; mg=[M(c,.85).col('#4a4a4c',7,.45,.66,.6).bump(50,.003,.6).done() for c in('#77787a','#66686b','#87868a')]
    for sd,fn,mm in((-1,sharp_stone,mg),(1,smooth_pebble,ms)):
        for ly,cnt in((0,26),(1,13),(2,5)):
            for i in range(cnt): a=i*2.4+ly; e=.048*math.sqrt(i)*(1-.12*ly); fn(g,(sd*.225+math.cos(a)*e*.86,math.sin(a)*e,.026+.037*ly),r.uniform(.026,.036),mm[r.integers(0,len(mm))],int(r.integers(0,9999)))
    for p,e,c_,s_ in(((-.9,-.5,1.0),11,'#ffd9ab',.5),((.9,.7,.9),6,'#9cc4e8',.5)): l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=s_; l.color=lin(c_)[:3]; lo=link(bpy.data.objects.new('a',l)); lo.location=q+Vector(p); lo.rotation_euler=(q-lo.location).to_track_quat('-Z','Y').to_euler(); tmp.append(lo)
    G.sun.hide_render=True; cam(q+Vector((0,-.62,1.12)),q+Vector((0,.0,.03)),40,5.6); go('09'); G.sun.hide_render=False; show(T,True)
if want('10'): bed(16,.55); cam((5003.0,16.35,1.95),(5001.1,16.0,1.62),38,2.8); tmp.append(spray(0,em(16,6),peb,5,500)); go('10')
if want('11'): bed(67,.60,True); T.location.x=4998.1; dust(67,20,.45); cam((5003.0,18,66),(5002.6,41,2),30,16); go('11')
if want('12'): bed(40,.62,True); T.location.x=4998.6; r=np.random.default_rng(3); puffs([((5000+r.normal(0,3.5),40+r.uniform(-9,6),4.6+r.uniform(0,2.2)),r.uniform(1.4,2.6),.30) for _ in range(16)],DU); cam((5002.4,53.5,5.9),(4998.5,42,6.3),28,8); go('12')
if want('13'): base(118); cars([(150,1.8,'#e9e6df',0)]); cam(R(66,19,9),R(140,-3,5),30,11); go('13')
if want('hand'): base(176,inside=True); cam(loc(.50,4.25,2.12),loc(.36,4.88,1.80),30,8); go('hand')
if want('14'): base(230); cam(R(224.5,1.6,2.5),R(290,2,14),24,11); go('14')
