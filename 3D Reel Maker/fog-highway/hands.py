"""A real human hand with bones (MakeHuman base mesh and weights, CC0): palm, five fingers with three joints, thumb, fore arm in a sleeve.
h=Hand(parent,'grip',left=True)     'grip' = round the steering wheel, 'pinch' = holds the end of the lamp switch. Angles were found by handrig/solve.py, so the pads touch and nothing goes in.
h.rig is an armature: h.bend('finger2-1',10) bends one joint further (degrees)."""
from engine import *
_D=os.path.join(os.path.dirname(os.path.realpath(__file__)),'handrig')
UVBOX=(720/2048,1-2030/2048,1140/2048,1-1630/2048); _hm={}
def _skin():
    if 'skin' not in _hm:
        m=M('#8a6048',.50,sss=.12,uv=True); x=m.n('ShaderNodeTexImage',extension='EXTEND'); x.image=bpy.data.images.load(os.path.join(_D,'skin.jpg'),check_existing=True); m.l(m.v,x.inputs[0]); m.c=x.outputs[0]; ml=m.n('ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY'); ml.inputs[0].default_value=1; ml.inputs[7].default_value=(.42,.285,.20,1); m.l(m.c,ml.inputs[6]); m.c=ml.outputs[2]; m.v=m.tc.outputs['Object']; bw=m.n('ShaderNodeRGBToBW'); m.l(x.outputs[0],bw.inputs[0]); b=m.n('ShaderNodeBump'); b.inputs['Strength'].default_value=.55; b.inputs['Distance'].default_value=.0018; m.l(bw.outputs[0],b.inputs['Height']); m.nr=b.outputs[0]; _hm['skin']=m.bump(420,.0005,.35).bump(70,.0010,.25).done(); _hm['cloth']=M('#38506b',.92).photo('denim_fabric',.45,'#3d5570',.0008,.6,con=1.15).bump(26,.004,.5).done()
    return _hm['skin'],_hm['cloth']
class Hand:
    def __init__(s,par,pose='grip',left=False,sleeve=True):
        D=np.load(os.path.join(_D,'hand.npz')); G=json.load(open(os.path.join(_D,'grips.json')))[pose]; mi=np.diag([-1.,1,1]) if left else np.eye(3); V,F=D['V']@mi,D['F'][:,::-1] if left else D['F']; UV=(D['UV'][:,::-1] if left else D['UV']); names=[str(n)[:-2] for n in D['names']]; HD,TL=D['head']@mi,D['tail']@mi; R=[mi@np.array(r)@mi for r in G['R']]; T=[mi@np.array(t) for t in G['T']]; W=D['W']; skin,cloth=_skin(); s.o=empty(par)
        a=bpy.data.armatures.new('handbones'); s.rig=r=link(bpy.data.objects.new('handrig',a),s.o); bpy.context.view_layer.objects.active=r; bpy.ops.object.mode_set(mode='EDIT')
        for i,n in enumerate(names):
            b=a.edit_bones.new(n); b.head,b.tail=HD[i],TL[i]
        for i,n in enumerate(names):
            if D['parent'][i]>=0: a.edit_bones[n].parent=a.edit_bones[names[D['parent'][i]]]
        for n in('lowerarm01','lowerarm02'): a.edit_bones[n].parent=None
        a.edit_bones['wrist'].parent=None; bpy.ops.object.mode_set(mode='OBJECT'); r.hide_render=True; r['fx']=1
        order=[]; add=lambda i:(add(D['parent'][i]) if D['parent'][i]>=0 and D['parent'][i] not in order else None,order.append(i) if i not in order else None); [add(i) for i in range(len(names))]
        for i in order: m=Matrix([list(R[i][k])+[T[i][k]] for k in range(3)]+[[0,0,0,1]]); r.pose.bones[names[i]].matrix=m@a.bones[names[i]].matrix_local; bpy.context.view_layer.update()
        def skinned(V,F,W,m,name,uv=None,lv=2):
            o=big(V,F,m,True,name=name,par=s.o)
            if uv is not None: u=o.data.uv_layers.new(); u.data.foreach_set('uv',np.asarray(uv,'f4').ravel())
            for i,n in enumerate(names):
                k=np.where(W[:,i]>1e-4)[0]
                if len(k):
                    g=o.vertex_groups.new(name=n); [g.add([int(j)],float(W[j,i]),'REPLACE') for j in k]
            q=o.modifiers.new('rig','ARMATURE'); q.object=r; q.use_deform_preserve_volume=False
            if lv: q=o.modifiers.new('s','SUBSURF'); q.levels=q.render_levels=lv
            return o
        u0,v0,u1,v1=UVBOX; uv=np.stack([(UV[...,0]-u0)/(u1-u0),(UV[...,1]-v0)/(v1-v0)],-1); s.skin=skinned(V,F,W,skin,'hand',uv)
        # sleeve: round the fore arm, with a turned cuff and folds
        w=HD[names.index('wrist')]; e=HD[names.index('lowerarm01')]; d=(e-w)/np.linalg.norm(e-w); x=np.cross(d,[0,0,1]); x/=np.linalg.norm(x); y=np.cross(d,x); n=56; rg=[(.040,.0325),(.038,.0375),(.041,.0400),(.055,.0412),(.076,.0416),(.080,.0400),(.082,.0385)]+[(.086+.007*k,.0385+.0125*min(1,k/26)) for k in range(46)]; X=[]
        for j,(l,q) in enumerate(rg):
            k=min(1,max(0,(l-.08)/.03)); c=2*pi*np.arange(n)/n; f=k*(.0040*noise(l*46+3.2*np.cos(c),np.sin(c)*1.6+l*14)+.0024*noise(l*120+2*np.cos(c)+7,np.sin(c)*2.4)); X.append(w+d*l+np.outer(np.cos(c)*(q+f)*1.05,x)+np.outer(np.sin(c)*(q+f)*.95,y))
        X=np.concatenate(X); m_=len(rg); i=np.arange((m_-1)*n); r_,c_=i//n,i%n; Fq=np.stack([r_*n+c_,r_*n+(c_+1)%n,(r_+1)*n+(c_+1)%n,(r_+1)*n+c_],1); Ws=np.zeros((len(X),len(names))); Ws[:,names.index('lowerarm02')]=1; s.sleeve=skinned(X,Fq,Ws,cloth,'sleeve',None,1)
    def bend(s,bone,deg): b=s.rig.pose.bones[bone]; b.rotation_mode='XYZ'; b.rotation_euler.x+=math.radians(deg)
