# reel_property_quiz 3D set: "ठोकळ्यांचा टॉवर". The dream home stands on a tower with 10 blocks missing; every right answer puts one back.
# blender -b -P three/set.py -- shot1,shot2 [width]      -> three/out/<shot>.png
import bpy,math,random,sys,os
from mathutils import Vector,Matrix
HERE=os.path.dirname(os.path.abspath(__file__));A=sys.argv[sys.argv.index('--')+1:];SHOTS=A[0].split(',');RW=int(A[1]) if len(A)>1 else 720
W,L,H,GAP=1.0,3.0,.64,.012;N=12  # 12 layers: 1 = desk level ... 12 = under the house
rad=math.radians
def srgb(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)];return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);MATS.clear()
MATS={}
def mat(name,col,rough=.5,metal=0,emit=0,coat=0,bump=0,bscale=40,sss=0):
    if name in MATS:return MATS[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(col);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat
    if emit:b.inputs['Emission Color'].default_value=srgb(col);b.inputs['Emission Strength'].default_value=emit
    if bump:
        t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bscale;t.inputs['Detail'].default_value=6;c=n.new('ShaderNodeTexCoord');l.new(c.outputs['Object'],t.inputs['Vector'])
        u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.02;l.new(t.outputs['Fac'],u.inputs['Height']);l.new(u.outputs['Normal'],b.inputs['Normal'])
    MATS[name]=m;return m
def wood(name,c1,c2,rough=.5,scale=1.0,coat=.15,axis=0,paint=None):
    if name in MATS:return MATS[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord');oi=n.new('ShaderNodeObjectInfo');mp=n.new('ShaderNodeMapping');s=[9*scale]*3;s[axis]=.55*scale;mp.inputs['Scale'].default_value=s
    ad=n.new('ShaderNodeVectorMath');ad.operation='ADD';mu=n.new('ShaderNodeVectorMath');mu.operation='SCALE';mu.inputs['Scale'].default_value=57;co=n.new('ShaderNodeCombineXYZ')
    for k in 'XYZ':l.new(oi.outputs['Random'],co.inputs[k])
    l.new(co.outputs[0],mu.inputs[0]);l.new(tc.outputs['Object'],mp.inputs[0]);l.new(mp.outputs[0],ad.inputs[0]);l.new(mu.outputs[0],ad.inputs[1])
    no=n.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=1;no.inputs['Detail'].default_value=8;no.inputs['Roughness'].default_value=.62;no.inputs['Distortion'].default_value=.6;l.new(ad.outputs[0],no.inputs['Vector'])
    r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.68;r.color_ramp.elements[0].color=srgb(c1);r.color_ramp.elements[1].color=srgb(c2);l.new(no.outputs['Fac'],r.inputs[0])
    hs=n.new('ShaderNodeHueSaturation');mr=n.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=.86;mr.inputs['To Max'].default_value=1.12;l.new(oi.outputs['Random'],mr.inputs[0]);l.new(mr.outputs[0],hs.inputs['Value']);l.new(r.outputs[0],hs.inputs['Color'])
    l.new(hs.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rough;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.25
    u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=.16;u.inputs['Distance'].default_value=.02;l.new(no.outputs['Fac'],u.inputs['Height']);l.new(u.outputs[0],b.inputs['Normal']);MATS[name]=m;return m
def img(name,rough=.5,emit=0):
    k='i_'+name
    if k in MATS:return MATS[k]
    m=bpy.data.materials.new(k);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(f'{HERE}/tex/{name}.png');t.extension='CLIP'
    l.new(t.outputs[0],b.inputs['Base Color']);l.new(t.outputs[1],b.inputs['Alpha']);l.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=.42 if NIGHT else .12;b.inputs['Roughness'].default_value=rough
    m.surface_render_method='DITHERED';MATS[k]=m;return m
COL=lambda:bpy.context.scene.collection
def link(me,name,m,parent=None,loc=(0,0,0),rot=(0,0,0)):
    o=bpy.data.objects.new(name,me);COL().objects.link(o)
    if m:me.materials.append(m)
    o.location=loc;o.rotation_euler=rot;o.parent=parent;return o
def empty(loc=(0,0,0),rot=(0,0,0),parent=None):
    o=bpy.data.objects.new('e',None);COL().objects.link(o);o.location=loc;o.rotation_euler=rot;o.parent=parent;return o
import bmesh
def box(sx,sy,sz,m,loc=(0,0,0),rot=(0,0,0),parent=None,bev=.03,seg=3,name='box'):
    me=bpy.data.meshes.new(name);bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(sx,sy,sz),verts=bm.verts)
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,profile=.5,affect='EDGES')
    bm.to_mesh(me);bm.free();me.shade_smooth();o=link(me,name,m,parent,loc,rot)
    if bev:
        w=o.modifiers.new('wn','WEIGHTED_NORMAL');w.keep_sharp=False;w.weight=100
    return o
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),parent=None,bev=.01,v=48,r2=None):
    me=bpy.data.meshes.new('cyl');bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=v,radius1=r,radius2=r if r2 is None else r2,depth=h)
    if bev:bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>.6],offset=bev,segments=2,profile=.5,affect='EDGES')
    bm.to_mesh(me);bm.free();me.shade_smooth();o=link(me,'cyl',m,parent,loc,rot);o.modifiers.new('wn','WEIGHTED_NORMAL');return o
def ball(r,m,loc=(0,0,0),parent=None,s=(1,1,1),sub=4,noise=0,seed=0):
    me=bpy.data.meshes.new('ball');bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r)
    if noise:
        from mathutils import noise as nz
        for v in bm.verts:v.co*=1+noise*nz.noise(v.co*(2.2/r)+Vector((seed,)*3))+noise*.6*nz.noise(v.co*(6/r)+Vector((seed,)*3))
    bm.to_mesh(me);bm.free();me.shade_smooth();o=link(me,'ball',m,parent,loc);o.scale=s;return o
def quad(w,h,m,loc=(0,0,0),rot=(0,0,0),parent=None):
    me=bpy.data.meshes.new('q');me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)]);u=me.uv_layers.new()
    for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)]):u.data[i].uv=c
    return link(me,'q',m,parent,loc,rot)
def prism(pts,d,m,loc=(0,0,0),rot=(0,0,0),parent=None,bev=.015): # outline in XZ, depth along Y
    me=bpy.data.meshes.new('pr');bm=bmesh.new();a=[bm.verts.new((x,-d/2,z)) for x,z in pts];f=bm.faces.new(a);r=bmesh.ops.extrude_face_region(bm,geom=[f]);bmesh.ops.translate(bm,vec=(0,d,0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=2,profile=.5,affect='EDGES')
    bm.to_mesh(me);bm.free();me.shade_smooth();o=link(me,'pr',m,parent,loc,rot);o.modifiers.new('wn','WEIGHTED_NORMAL');return o
TEAL,RED,SUN='#0A7F78','#C81E30','#FFC21A'
# ---------------- blocks. Long face points to -Y of the block empty; q = question number
def maple():return wood('maple','#C9935A','#E8C08D',.48,1.0,.12)
def paintm(c):return mat('p'+c,c,.38,coat=.35,bump=.05,bscale=25)
def block(txt=None,num=None,col=None,parent=None,loc=(0,0,0),rot=(0,0,0)):
    e=empty(loc,rot,parent);box(L-.02,W-GAP*2,H-GAP,paintm(col) if col else maple(),parent=e,bev=.045)
    if txt:quad(2.62,2.62*310/1500,img('w_'+txt,.45),(0,-W/2+GAP-.004,0),(rad(90),0,0),e)
    if num:
        for s in (1,-1):quad(.86,.86*310/500,img(f'n_{num}' if num!='?' else 'q',.45),(s*(L/2-.006),0,0),(rad(90),0,rad(90*s)),e)
    return e
ANS={1:'sarkar',2:'ek',3:'carpet',4:'oc',5:'zero',6:'das',7:'vyaj',8:'pach',9:'nahi',10:'nahi'}
LAY=lambda q:12-q          # question 1 sits high (layer 11), question 10 at the bottom (layer 2)
colq=lambda q:TEAL if q<=6 else RED
def face(q):return 0 if LAY(q)%2==0 else 1   # 0: long side to the front (-Y), 1: long side to the right (+X)
def bend(z,lean,wob=0):                      # sideways shift and tilt of the tower at height z
    k=z/(N*H);return lean*k*k,lean*2*k/(N*H)
def tower(done,lean=0,skip=(),jit=.02,seed=3):
    R=random.Random(seed);out=[]
    for k in range(1,N+1):
        z=(k-.5)*H;dx,ta=bend(z,lean);e=empty((dx,0,z),(0,math.atan(ta),rad(90 if k%2 else 0)))
        q=12-k if 2<=k<=11 else None
        for i in (-1,0,1):
            j=(R.uniform(-jit,jit)*2,i*W+R.uniform(-jit,jit)*.4,0);rz=R.uniform(-.012,.012)
            if q and i==-1:
                if q in done:out.append(block(ANS[q],q,colq(q),e,(0,i*W,0)))
                continue
            out.append(block(parent=e,loc=j,rot=(0,0,rz)))
    dx,ta=bend(N*H,lean);home(empty((dx,0,N*H),(0,math.atan(ta),0)));return out
def slot(q,out=0,side=0,up=0):               # world place and turn of the block of question q, pulled out by `out`
    z=(LAY(q)-.5)*H+up
    return ((side,-W-out,z),(0,0,0)) if face(q)==0 else ((W+out,side,z),(0,0,rad(90)))
# ---------------- the dream home
def person(h,m,parent,loc,skirt=False,rz=0):
    e=empty(loc,(0,0,rz),parent);cyl(h*(.17 if skirt else .1),h*.5,m,(0,0,h*.25),parent=e,r2=h*.1,v=24);cyl(h*.13,h*.36,m,(0,0,h*.62),parent=e,r2=h*.09,v=24,bev=.02);ball(h*.105,m,(0,0,h*.92),e,sub=3)
    for s in (1,-1):cyl(h*.036,h*.38,m,(s*h*.16,0,h*.6),(0,rad(-s*12),0),e,v=12,bev=0)
    return e
NIGHT=False
def home(e):
    wall=mat('wall','#F6F1E6',.75,bump=.08,bscale=60);roof=mat('roof','#B4472E',.62,bump=.1);lawn=mat('lawn','#5E9440',.95,bump=.9,bscale=28);base=mat('base','#FBF8F1',.5);frame=mat('fr','#FFFFFF',.4);door=wood('door','#6B3F25','#8F5A35',.45,1.6)
    win=mat('winN','#FFC560',.3,emit=7) if NIGHT else mat('winD','#8FC4DE',.08,emit=.25,coat=1);trunk=mat('trunk','#6B4A33',.9);leaf=mat('leaf','#3F7D35',.85,bump=1,bscale=9);path=mat('path','#D9CDB8',.85,bump=.2)
    box(3.3,3.3,.16,base,(0,0,.08),parent=e,bev=.05);box(3.14,3.14,.07,lawn,(0,0,.185),parent=e,bev=.02)
    h=empty((-.15,.35,.21),parent=e);box(1.95,1.45,1.05,wall,(0,0,.525),parent=h,bev=.02);box(1.02,.7,.95,wall,(.42,-.86,.475),parent=h,bev=.02)
    prism([(-1.02,1.04),(1.02,1.04),(0,1.78)],1.42,wall,parent=h,rot=(0,0,0),bev=.01)
    def slope(w,d,x0,y0,zt,rise,along):
        ang=math.atan2(rise,w/2);ln=math.hypot(rise,w/2)+.2
        for s in (1,-1):
            c=(s*(ln/2-.0)*math.cos(ang),0,zt-(ln/2)*math.sin(ang)+.05)
            p=empty((x0,y0,0),(0,0,along),h);box(ln,d,.07,roof,c,(0,s*ang,0),p,bev=.02)
            for r in range(6):box(.03,d+.01,.035,roof,(s*(.12+r*ln/6.3)*math.cos(ang),0,zt-(.12+r*ln/6.3)*math.sin(ang)+.105),(0,s*ang,0),p,bev=.01,seg=1)
    slope(2.04,1.75,0,0,1.8,.74,0);prism([(-.55,.94),(.55,.94),(0,1.36)],.66,wall,(.42,-.86,0),parent=h,bev=.01);slope(1.1,.95,.42,-.84,1.38,.42,0)
    def window(x,y,z,w,hh,rz=0):
        q=empty((x,y,z),(0,0,rz),h);box(w+.1,.05,hh+.1,frame,parent=q,bev=.012);box(w,.03,hh,win,(0,-.022,0),parent=q,bev=0)
        box(.03,.03,hh,frame,(0,-.035,0),parent=q,bev=0);box(w,.03,.03,frame,(0,-.035,0),parent=q,bev=0);box(w+.18,.1,.04,frame,(0,-.03,-hh/2-.06),parent=q,bev=.01)
    window(-.5,-.725,.55,.5,.5);window(.42,-1.21,.52,.52,.48);window(0,-.71,1.33,.3,.3);window(.975,.1,.55,.6,.48,rad(90));window(.93,-.86,.52,.36,.44,rad(90))
    box(.36,.05,.72,door,(-.02,-.735,.36),parent=h,bev=.015);cyl(.025,.04,mat('gold','#E3A93A',.22,1),(.1,-.775,.36),(rad(90),0,0),h,v=16)
    box(.5,.35,.07,base,(-.02,-.9,.035),parent=h,bev=.015);box(.34,.85,.03,path,(-.17,-1.17,.225),parent=e,bev=.01)
    box(.24,.24,.55,roof,(-.55,.3,1.62),parent=h,bev=.02)
    for x,y,s,sd in ((1.15,-1.0,1,1),(-1.25,.2,1.15,4)):
        cyl(.05*s,.6*s,trunk,(x,y,.45*s),parent=e,r2=.035*s,v=12,bev=0)
        for i,(a,b,c,r) in enumerate(((0,0,.95,.36),(.18,.08,.8,.26),(-.17,-.1,.82,.27),(.02,-.12,1.18,.24))):ball(r*s,leaf,(x+a*s,y+b*s,c*s),e,sub=4,noise=.28,seed=sd+i)
    for i in range(9):ball(.13,leaf,(-1.42+i*.13,-1.42,.29),e,sub=3,noise=.3,seed=i)
    a,b,c=(mat('pw1','#2F5F9E',.55),mat('pw2','#D8547A',.55),mat('pw3','#F2B01E',.55))
    person(.62,a,e,(-.62,-1.02,.22));person(.57,b,e,(-.92,-1.02,.22),True);person(.36,c,e,(-.77,-1.16,.22))
# ---------------- props
def coins(n,loc,parent=None,r=.3,seed=1,rot=(0,0,0)):
    R=random.Random(seed);g=mat('coin','#E9AE3C',.24,1);e=empty(loc,rot,parent)
    for i in range(n):
        o=empty((R.uniform(-.03,.03),R.uniform(-.03,.03),.035+i*.071),(0,0,R.random()*6),e);cyl(r,.066,g,parent=o,bev=.012);cyl(r*.8,.07,g,parent=o,bev=.006)
    return e
def bundle(loc,rz=0,parent=None,on=True):
    e=empty(loc,(0,0,rz),parent);box(.86,.42,.2,mat('ntp','#CFE3CF' if on else '#B9BEC6',.8,bump=.6,bscale=70),(0,0,.1),parent=e,bev=.012);quad(.85,.41,img('note',.7),(0,0,.2015),parent=e);box(.16,.43,.206,mat('band','#FFC21A',.5),(0,0,.1),parent=e,bev=.006);return e
def paper(name,w,h,loc,rot,parent=None):
    e=empty(loc,rot,parent);box(w,.03,h,mat('pp','#FBF8EF',.75),parent=e,bev=.006);quad(w,h,img(name,.75),(0,-.017,0),(rad(90),0,0),e);return e
def plan(loc,rot,parent=None,s=1):
    e=empty(loc,rot,parent);e.scale=(s,)*3;w=mat('plw','#FFFFFF',.55);box(2.1,1.7,.07,mat('plb','#24365C',.5),(0,0,.035),parent=e,bev=.02);box(1.86,1.46,.02,mat('plf','#19B3A6',.5,emit=.25),(0,0,.08),parent=e,bev=0)
    def wl(x,y,a,b,h=.42):box(a,b,h,w,(x,y,.07+h/2),parent=e,bev=.008)
    wl(0,.77,1.98,.1);wl(-.5,-.77,.98,.1);wl(.75,-.77,.48,.1);wl(-.94,0,.1,1.6);wl(.94,0,.1,1.6);wl(-.1,.32,.06,.84);wl(-.62,-.1,.6,.06);wl(.62,-.05,.6,.06)
    so=mat('sofa','#F2B01E',.8);box(.5,.24,.16,so,(-.55,.55,.17),parent=e,bev=.04);box(.46,.56,.13,mat('bed','#E9EEF6',.8),(.5,.4,.16),parent=e,bev=.04);box(.4,.14,.06,so,(.5,.6,.24),parent=e,bev=.03);box(.36,.36,.1,wood('tb','#7A4A2B','#A56B40'),(-.5,-.45,.16),parent=e,bev=.02);return e
def car(loc,rz,c,parent=None,s=1):
    e=empty(loc,(0,0,rz),parent);e.scale=(s,)*3;p=mat('car'+c,c,.22,.0,coat=1);g=mat('glass','#1C2B38',.05,coat=1);k=mat('tyre','#17181A',.85);r=mat('rim','#C9CED6',.25,1)
    prism([(-.72,.12),(.72,.12),(.74,.3),(.66,.38),(.34,.42),(-.52,.44),(-.72,.36)],.62,p,parent=e,bev=.05);prism([(-.5,.42),(.36,.4),(.14,.64),(-.34,.66)],.52,g,parent=e,bev=.04);prism([(-.37,.62),(.15,.61),(.1,.68),(-.3,.69)],.5,p,parent=e,bev=.03)
    for x in (-.44,.44):
        for y in (-.29,.29):cyl(.14,.1,k,(x,y,.14),(rad(90),0,0),e,v=28,bev=.025);cyl(.08,.104,r,(x,y,.14),(rad(90),0,0),e,v=20)
    for y in (-.2,.2):box(.03,.13,.07,mat('hl','#FFF3C9',.2,emit=2),(.735,y,.29),parent=e,bev=.01)
    return e
def parking(loc,rz,parent=None):
    e=empty(loc,(0,0,rz),parent);box(3.6,2.7,.08,mat('asph','#5E6773',.9,bump=.4,bscale=90),(0,0,.04),parent=e,bev=.02);quad(3.58,2.68,img('park',.85),(0,0,.0815),parent=e);return e
def cal(loc,rz,parent=None):
    e=empty(loc,(0,0,rz),parent);t=rad(-16);p=empty((0,-.17,.52),(t,0,0),e);box(1.3,.03,1.0,mat('cw','#FFFFFF',.7),parent=p,bev=.01);quad(1.28,.99,img('cal',.7),(0,-.018,0),(rad(90),0,0),p);p2=empty((0,.17,.52),(-t,0,0),e);box(1.3,.03,1.0,mat('cb','#24365C',.6),parent=p2,bev=.01)
    for i in range(9):
        me=cyl(.045,.02,mat('rim','#C9CED6',.25,1),(-.52+i*.13,0,1.0),(0,rad(90),0),e,v=20,bev=0)
    return e
# ---------------- room, light, camera
def room(night):
    global NIGHT;sc=bpy.context.scene
    d=wood('desk','#5A3219','#8A5530',.34,.35,.4);box(60,40,1,d,(0,8,-.5),bev=.05)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=srgb('#5A6FA8' if night else '#EAD6B8');bg.inputs[1].default_value=.8 if night else .55
    wallm=mat('rw','#4A5F92' if night else '#EBD3B0',.95);box(90,.5,60,wallm,(0,30,20),bev=0)
    sky=mat('sky','#FF9A62' if night else '#CFE8FA',1,emit=1.1 if night else 2.3);R=random.Random(4)
    for x in (-13,3,19):
        box(13,.3,27,sky,(x,29.4,17),bev=0)
        for i in range(5):
            hh=R.uniform(5,14);box(2.2,.2,hh,mat('bld'+str(i%3),['#7C3F55','#8E4A58','#66384F'][i%3] if night else ['#A9CBDD','#97BDD2','#B9D6E4'][i%3],1,emit=.35 if night else .9),(x-5.2+i*2.6,29,3.5+hh/2),bev=0)
        box(.5,.6,27,mat('fr2','#FFFFFF' if not night else '#3B5078',.6),(x,28.9,17),bev=0)
    if night:
        for i in range(60):ball(.16,mat('bk'+str(i%3),['#FFC560','#FFE2A6','#FF8E5A'][i%3],1,emit=16),(R.uniform(-19,25),28,R.uniform(3.6,15)),sub=2)
    def area(loc,tgt,size,pw,col):
        l=bpy.data.lights.new('a','AREA');l.energy=pw;l.size=size;l.color=srgb(col)[:3];o=bpy.data.objects.new('a',l);COL().objects.link(o);o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if night:area((-9,-9,13),(0,0,5),4,3100,'#FFD0A0');area((11,-8,8),(0,0,4),8,1500,'#A9C0FF');area((5,12,14),(0,0,6),5,3200,'#FF9E6B');area((0,20,14),(0,30,12),12,2600,'#6E86C8')
    else:area((-10,-8,14),(0,0,5),3,4300,'#FFE3BC');area((12,-7,8),(0,0,4),9,650,'#CFE2FF');area((4,12,15),(0,0,6),5,2600,'#FFFFFF')
def cam(tgt,yaw,pitch,dist,lens=60,f=1.6,focus=None,roll=0,shift=0):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);COL().objects.link(o);t=Vector(tgt);y,p=rad(yaw),rad(pitch)
    o.location=t+Vector((math.sin(y)*math.cos(p),-math.cos(y)*math.cos(p),math.sin(p)))*dist;o.rotation_euler=((t-o.location).to_track_quat('-Z','Y').to_matrix()@Matrix.Rotation(rad(roll),3,'Z')).to_euler()
    c.lens=lens;c.sensor_fit='VERTICAL';c.sensor_height=36;c.shift_y=shift;c.dof.use_dof=True;c.dof.focus_distance=(Vector(focus or tgt)-o.location).length;c.dof.aperture_fstop=f*.1;bpy.context.scene.camera=o
def setup():
    s=bpy.context.scene;s.render.engine='BLENDER_EEVEE';s.render.resolution_x=RW;s.render.resolution_y=RW*16//9;s.eevee.taa_render_samples=64;s.eevee.use_raytracing=True;s.eevee.use_shadows=True
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.3 if NIGHT else -.05;s.view_settings.look='AgX - Medium High Contrast' if NIGHT else 'AgX - High Contrast';s.render.image_settings.file_format='PNG'
def collapse(frames=26):
    s=bpy.context.scene;bpy.ops.rigidbody.world_add();s.rigidbody_world.point_cache.frame_end=80;s.gravity=(0,0,-9.8*3.2);s.rigidbody_world.substeps_per_frame=20
    return frames
# ---------------- shots
def s_hook():
    room(False);tower((),lean=1.15);o=empty((-.2,-4.7,.3),(0,0,rad(-16)));block('sarkar',1,TEAL,o) if False else None
    b=block(None,'?',RED,None,(3.75,-1.3,.34),(0,0,rad(-38)));coins(5,(-1.9,-3.5,0));coins(2,(-2.6,-3.0,0),seed=3);cam((.35,0,5.3),24,5,26.5,50,2.2,(0,-1,6),roll=-2,shift=.035)
def key(loc,rot,parent=None):
    e=empty(loc,rot,parent);g=mat('brassk','#E3B04B',.25,1);bpy.ops.mesh.primitive_torus_add(major_radius=.26,minor_radius=.06,major_segments=48,minor_segments=16);o=bpy.context.object;o.data.materials.append(g);o.data.shade_smooth();o.parent=e;o.rotation_euler=(rad(90),0,0);o.location=(0,0,1.0)
    cyl(.055,.85,g,(0,0,.36),parent=e);box(.22,.07,.09,g,(.13,0,.06),parent=e,bev=.015);box(.17,.07,.08,g,(.1,0,.22),parent=e,bev=.015);return e
def q1(st):
    room(False);tower((),lean=.35);(p,r)=slot(1,1.35 if st==0 else .55);z=p[2]
    if st==0:block('qm','?',TEAL,None,p,r)
    else:block('sarkar',1,TEAL,None,p,r)
    k=2.45;paper('stamp',.95,1.22,(k+.1,.75,z+H/2+.6),(rad(-6),0,rad(90)));coins(6,(k,-.9,z+H/2),r=.27);cam((k-.8,.0,z+.55),76,7,13.2,58,1.5,(k+.4,0,z),shift=-.008)
def s_q1():q1(0)
def s_q1b():q1(1)
def s_q2():
    room(False);tower((1,),lean=.3);(p,r)=slot(2,1.1);block('ek',2,TEAL,None,p,r);z=p[2]+H/2
    key((-.75,p[1],z),(0,0,rad(12)));paper('naav',1.25,.78,(.55,p[1]+.05,z+.39),(rad(-8),0,rad(-4)));cam((0,p[1]+.6,p[2]+.55),-15,8,13.4,58,1.6,(0,p[1],p[2]),shift=-.01)
def s_q8():
    global NIGHT;NIGHT=True;room(True);tower((1,2,3,4,5,6,7),lean=-.2);(p,r)=slot(8,1.25);block('pach',8,RED,None,p,r);z=p[2]+H/2
    w=empty((0,p[1]+.1,z),(0,0,rad(-3)));box(2.3,.22,1.25,mat('plast','#EFE6D6',.9,bump=.35,bscale=30),(0,0,.625),parent=w,bev=.02);quad(2.2,1.2,img('crack',.95),(0,-.114,.625),(rad(90),0,0),w)
    cam((0,p[1]+.6,p[2]+.6),-15,8,12.6,57,1.6,(0,p[1],p[2]),shift=-.06)
def s_q3():
    room(False);tower((1,2),lean=.25);(p,r)=slot(3,.75);block('carpet',3,TEAL,None,p,r);plan((3.9,.3,p[2]-1.42),(rad(0),rad(48),0),s=.95);cam((2.0,0,p[2]-.4),72,14,14,55,2.2,(3,0,p[2]-.5),shift=-.05)
def s_q6():
    room(False);tower((1,2,3,4,5),lean=.12);(p,r)=slot(6,1.25);block('das',6,TEAL,None,p,r)
    for i in range(5):bundle((-1.12+i*.0,p[1],p[2]+H/2+i*.205),0) if i<1 else None
    e=empty((0,p[1],p[2]+H/2));bundle((1.0,-.05,0),.12,e);[bundle((-1.0+(R%2)*.9,0,(R//2)*.205),(R%3-1)*.05,e,False) for R in range(9)]
    cam((0,p[1]+.6,p[2]+.55),-16,9,12.8,58,1.6,(0,p[1],p[2]),shift=-.06)
def s_turn():
    global NIGHT;NIGHT=True;room(True);tower((1,2,3,4,5,6),lean=-.75)
    for i,n in enumerate((7,8,9,10)):block(None,n,RED,None,(-2.1+i*1.55,-4.6-(i%2)*.35,.33),(0,0,rad(-90+(i-1.5)*9)))
    cam((-.1,0,4.7),18,5,28,50,2.0,(0,-1.5,3),roll=1.5,shift=-.0)
def s_q7():
    global NIGHT;NIGHT=True;room(True);tower((1,2,3,4,5,6),lean=-.3);(p,r)=slot(7,1.35);block('vyaj',7,RED,None,p,r);z=p[2]+H/2
    cal((p[0],.62,z),rad(90));[coins(n,(p[0]+.05,y,z),r=.25,seed=n) for n,y in ((2,-1.2),(4,-.62),(6,-.06))]
    cam((p[0]-.4,0,p[2]+.6),70,9,13,57,1.6,(p[0],0,p[2]),shift=-.065)
def s_q10():
    global NIGHT;NIGHT=True;room(True);tower((1,2,3,4,5,6,7,8,9),lean=-.06);(p,r)=slot(10,.8);block('nahi',10,RED,None,p,r)
    parking((.1,-4.4,0),0);car((-1.0,-4.0,.08),rad(90),'#D9DEE6',s=1.15);car((.1,-4.0,.08),rad(90),'#1D6FB8',s=1.15);car((1.25,-4.1,.08),rad(90),'#F2B01E',s=1.15)
    paper('vikri',1.25,.8,(1.72,-3.05,1.15),(0,0,rad(-8)));cyl(.045,1.0,mat('rim','#C9CED6',.25,1),(1.72,-3.0,.42),bev=0);cam((.2,-2.4,1.2),-12,13,14.6,50,2.0,(0,p[1],p[2]),shift=-.115)
def s_full():
    global NIGHT;NIGHT=True;room(True);tower(range(1,11),0);coins(6,(-2.6,-2.6,0));coins(3,(-3.3,-2.1,0),seed=5);car((3.6,-.6,0),rad(215),'#1D6FB8',s=1.1);cam((0,0,4.9),38,4,26.5,50,2.2,(0,-1,5),shift=.035)
def s_fall():
    global NIGHT;NIGHT=True;room(True);R=random.Random(8);tower((1,2,3,4,5),lean=0,jit=.03)
    s=bpy.context.scene;bpy.context.view_layer.update();bpy.ops.rigidbody.world_add();s.rigidbody_world.substeps_per_frame=30;s.gravity=(0,0,-9.8*4)
    homeE=[o for o in s.objects if o.type=='EMPTY' and o.parent is None and abs(o.location.z-N*H)<.01][0]
    # one convex body for every block, one for the home; the drawn parts follow it
    bodies=[]
    def body(sz,mw,kids,mass):
        b=box(*sz,None,bev=0);b.matrix_world=mw;b.hide_render=True;bpy.context.view_layer.update();s.rigidbody_world.collection=s.rigidbody_world.collection or bpy.data.collections.new('rb');s.rigidbody_world.collection.objects.link(b)
        b.rigid_body.type='ACTIVE';b.rigid_body.mass=mass;b.rigid_body.friction=.55;b.rigid_body.collision_shape='BOX';b.rigid_body.collision_margin=.002;bodies.append((b,kids,mw.copy()));return b
    es=[o for o in s.objects if o.type=='EMPTY' and o.children and o.parent and o.parent.parent is None and o.parent!=homeE]
    for e in es:body((L-.03,W-.03,H-.005),e.matrix_world.copy(),e,1)
    body((3.2,3.2,.9),homeE.matrix_world@Matrix.Translation((0,0,.45)),homeE,3)
    g=box(60,60,1,None,(0,0,-.5),bev=0);g.hide_render=True;s.rigidbody_world.collection.objects.link(g);g.rigid_body.type='PASSIVE'
    k=box(3,.6,.6,None,(-3.6,-.2,5.2),bev=0);k.hide_render=True;s.rigidbody_world.collection.objects.link(k);k.rigid_body.type='PASSIVE';k.rigid_body.kinematic=True;k.keyframe_insert('location',frame=1);k.location.x=-1.2;k.keyframe_insert('location',frame=9)
    for f in range(1,31):s.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get();new=[(kids,b.evaluated_get(dg).matrix_world@m.inverted()@kids.matrix_world) for b,kids,m in bodies]
    for kids,mw in new:kids.parent=None;kids.matrix_world=mw
    coins(6,(-2.6,-2.6,0));cam((1.3,0,4.7),22,4,26,50,2.2,(0,-1,5),roll=-2,shift=.02)
for sh in SHOTS:
    reset();NIGHT=False;setup();globals()['s_'+sh]();setup();bpy.context.scene.render.filepath=f'{HERE}/out/{sh}.png'
    import time;t=time.time();bpy.ops.render.render(write_still=True);print('SHOT',sh,f'{time.time()-t:.1f}s',flush=True)
    if os.environ.get('TIMING'):
        t=time.time();[bpy.ops.render.render() for _ in range(4)];print('PER FRAME',f'{(time.time()-t)/4:.2f}s',flush=True)
