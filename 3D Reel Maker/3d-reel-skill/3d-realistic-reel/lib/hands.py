"""A real human hand with bones (MakeHuman body, weights and skin, CC0): palm, five fingers with three joints, thumb, fore arm in a sleeve. Right hand, or left=True.
h=Hand(parent,'bar',r=.016)       holds a straight handle, rail, rope, stick, tool, lever. The bar lies along x through 0,0,0 of the parent (thumb towards +x, for the left hand -x), the arm comes from -y and a little from above
h=Hand(parent,'grip',r=.202)      holds a ring: steering wheel, valve, bucket rim. The ring lies flat in x y round 0,0,0, r = its radius (.202 or .235 are ready); the hand sits at angle 30 (42 for .235): turn the parent for another place
h=Hand(parent,'pinch')            thumb and two fingers hold a short rod of 25 mm along x: switch, key, pen, knob, coin
h=Hand(parent,'open')             also relaxed, point, fist: holds nothing. Wrist at 0,0,0, fingers towards +y, palm down
h.close(e)                        in pose(t): 0 = fingers stretched beside the thing, 1 = closed round it (bar, grip, pinch). h.to('point',e) goes from this hand to another free one
h.bend('finger2-1',10)            one joint further, in degrees, after close(). finger1 = thumb, 2 = index ... 5 = little; -1 -2 -3 = joints
Hand(...,skin='#8a6048',cloth='#3d5570',sleeve=True)      cloth None = bare arm. Something of another thickness: lib/handrig/grips.py makes a new grip in a minute"""
from engine import *
_D=os.path.join(os.path.dirname(os.path.realpath(__file__)),'handrig')
UVBOX=(720/2048,1-2030/2048,1140/2048,1-1630/2048); _hm={}
def _skin(col,cl):
    if (col,cl) not in _hm:
        m=M(col,.50,sss=.12,uv=True); x=m.n('ShaderNodeTexImage',extension='EXTEND'); x.image=bpy.data.images.load(os.path.join(_D,'skin.jpg'),check_existing=True); m.l(m.v,x.inputs[0]); m.c=x.outputs[0]; ml=m.n('ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY'); ml.inputs[0].default_value=1; ml.inputs[7].default_value=tuple(a*b for a,b in zip(lin(col),(1.654,2.444,3.10,1))); m.l(m.c,ml.inputs[6]); m.c=ml.outputs[2]; m.v=m.tc.outputs['Object']; bw=m.n('ShaderNodeRGBToBW'); m.l(x.outputs[0],bw.inputs[0]); b=m.n('ShaderNodeBump'); b.inputs['Strength'].default_value=.55; b.inputs['Distance'].default_value=.0018; m.l(bw.outputs[0],b.inputs['Height']); m.nr=b.outputs[0]; sk=m.bump(420,.0005,.35).bump(70,.0010,.25).done(); ct=M(cl,.92).photo('denim_fabric',.45,cl,.0008,.6,con=1.15).bump(26,.004,.5).done()
        _hm[col,cl]=(sk,ct)
    return _hm[col,cl]
class Hand:
    def __init__(s,par,pose='bar',left=False,sleeve=True,r=None,skin='#8a6048',cloth='#3d5570'):
        if 'G' not in _hm: _hm['G']=json.load(open(os.path.join(_D,'grips.json')))
        if pose=='bar': pose=min(('bar10','bar16','bar22'),key=lambda k:abs(int(k[3:])/1000-(r or .016)))
        if pose=='grip' and r and r>.2185: pose='grip24'
        if pose not in _hm['G']: raise ValueError(f"no hand called {pose}: "+' '.join(_hm['G']))
        s.name=pose; D=np.load(os.path.join(_D,'hand.npz')); G=_hm['G'][pose]['shut']; mi=np.diag([-1.,1,1]) if left else np.eye(3); V,F=D['V']@mi,D['F'][:,::-1] if left else D['F']; UV=(D['UV'][:,::-1] if left else D['UV']); names=[str(n)[:-2] for n in D['names']]; HD,TL=D['head']@mi,D['tail']@mi; R=[mi@np.array(r)@mi for r in G['R']]; T=[mi@np.array(t) for t in G['T']]; W=D['W']; s.left=left; skin,cloth=_skin(skin,cloth or '#3d5570'); sleeve=sleeve and cloth is not None; s.o=empty(par)
        a=bpy.data.armatures.new('handbones'); s.rig=r=link(bpy.data.objects.new('handrig',a),s.o); bpy.context.view_layer.objects.active=r; bpy.ops.object.mode_set(mode='EDIT')
        for i,n in enumerate(names):
            b=a.edit_bones.new(n); b.head,b.tail=HD[i],TL[i]
        for i,n in enumerate(names):
            if D['parent'][i]>=0: a.edit_bones[n].parent=a.edit_bones[names[D['parent'][i]]]
        for n in('lowerarm01','lowerarm02'): a.edit_bones[n].parent=None
        a.edit_bones['wrist'].parent=None; bpy.ops.object.mode_set(mode='OBJECT'); r.hide_render=True; r['fx']=1
        order=[]; add=lambda i:(add(D['parent'][i]) if D['parent'][i]>=0 and D['parent'][i] not in order else None,order.append(i) if i not in order else None); [add(i) for i in range(len(names))]
        s._o=order; s._n=names; s._mi=mi; s.sets={}; s._put(s._basis(pose,'shut'))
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
        if sleeve:                                                                             # no skin under the sleeve, it would come through the cloth
            w=HD[names.index('wrist')]; e=HD[names.index('lowerarm01')]; k=((V-w)@((e-w)/np.linalg.norm(e-w)))[F].min(1)<.068; F=F[k]; UV=UV[k]
        u0,v0,u1,v1=UVBOX; uv=np.stack([(UV[...,0]-u0)/(u1-u0),(UV[...,1]-v0)/(v1-v0)],-1); s.skin=skinned(V,F,W,skin,'hand',uv)
        # sleeve: round the fore arm, with a turned cuff and folds
        w=HD[names.index('wrist')]; e=HD[names.index('lowerarm01')]; d=(e-w)/np.linalg.norm(e-w); x=np.cross(d,[0,0,1]); x/=np.linalg.norm(x); y=np.cross(d,x); n=56; rg=[(.040,.0325),(.038,.0375),(.041,.0400),(.055,.0412),(.076,.0416),(.080,.0400),(.082,.0385)]+[(.086+.007*k,.0385+.0125*min(1,k/26)) for k in range(46)]; q=rg[-1][1]; rg+=[(rg[-1][0]+q*.8*math.sin(k*pi/16),q*math.cos(k*pi/16)+.0004) for k in range(1,9)]; X=[]
        for j,(l,q) in enumerate(rg):
            k=min(1,max(0,(l-.08)/.03)); c=2*pi*np.arange(n)/n; f=k*(.0040*noise(l*46+3.2*np.cos(c),np.sin(c)*1.6+l*14)+.0024*noise(l*120+2*np.cos(c)+7,np.sin(c)*2.4)); X.append(w+d*l+np.outer(np.cos(c)*(q+f)*1.05,x)+np.outer(np.sin(c)*(q+f)*.95,y))
        X=np.concatenate(X); m_=len(rg); i=np.arange((m_-1)*n); r_,c_=i//n,i%n; Fq=np.stack([r_*n+c_,r_*n+(c_+1)%n,(r_+1)*n+(c_+1)%n,(r_+1)*n+c_],1); Ws=np.zeros((len(X),len(names))); Ws[:,names.index('lowerarm02')]=1; s.sleeve=skinned(X,Fq,Ws,cloth,'sleeve',None,1) if sleeve else None
    def _basis(s,pose,which):
        """the turn of every bone against its parent for a stored hand"""
        if (pose,which) not in s.sets:
            G=_hm['G'][pose].get(which) or _hm['G'][pose]['shut']; mi=s._mi; a=s.rig.data.bones; A={}; B={}
            for i in s._o:
                R=mi@np.array(G['R'][i])@mi; T=mi@np.array(G['T'][i]); n=s._n[i]; A[n]=Matrix([list(R[k])+[T[k]] for k in range(3)]+[[0,0,0,1]])@a[n].matrix_local; p=a[n].parent
                B[n]=(a[n].matrix_local.inverted()@A[n] if p is None else (p.matrix_local.inverted()@a[n].matrix_local).inverted()@A[p.name].inverted()@A[n])
            s.sets[pose,which]=B
        return s.sets[pose,which]
    def _put(s,B,C=None,e=0.):
        for n,m in B.items():
            l,q=m.to_translation(),m.to_quaternion()
            if C: l=l.lerp(C[n].to_translation(),e); q=q.slerp(C[n].to_quaternion(),e)
            b=s.rig.pose.bones[n]; b.rotation_mode='QUATERNION'; b.location=l; b.rotation_quaternion=q
    def close(s,e): s._put(s._basis(s.name,'open'),s._basis(s.name,'shut'),min(1,max(0,e)))
    def to(s,other,e): s._put(s._basis(s.name,'shut'),s._basis(other,'shut'),min(1,max(0,e)))
    def bend(s,bone,deg): b=s.rig.pose.bones[bone]; b.rotation_mode='QUATERNION'; b.rotation_quaternion=b.rotation_quaternion@Euler((math.radians(deg),0,0)).to_quaternion()
