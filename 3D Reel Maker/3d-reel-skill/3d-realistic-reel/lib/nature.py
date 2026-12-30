"""Calm water and green: Lake (still water that mirrors), wet (dark wet edge on shore, stones, posts), Mist (thin mist lying on water or a field), through (sun shines through leaves, grass, petals).
All follow the rule of the engine: call .at(t) in pose(t); same t = same picture. No add-on, no texture files.   from nature import *
Storm, waves, ship: use Sea in more.py. Fog that fills the whole air is another thing: Mist only lies low."""
from engine import *
def _val(m,v): x=m.n('ShaderNodeValue'); x.outputs[0].default_value=v; return x.outputs[0]
def _math(m,op,a,b):
    x=m.n('ShaderNodeMath',operation=op)
    for i,v in enumerate((a,b)):
        if isinstance(v,(int,float)): x.inputs[i].default_value=v
        else: m.l(v,x.inputs[i])
    return x.outputs[0]
def _sheet(size,at,m,name):
    x,y=(size,size) if isinstance(size,(int,float)) else size; o=mesh([(-x/2,-y/2,0),(x/2,-y/2,0),(x/2,y/2,0),(-x/2,y/2,0)],[(0,1,2,3)],m,name=name); o.location=at; return o
class Lake:
    """still water: a mirror at flat angles, dark bed when seen from above. size = metres (or (x,y)), ripple = 0 glass, 1 light wind, 2 strong; falls=(x,y,metres): stronger ripples round a waterfall, a boat, a hand"""
    def __init__(s,size=200,at=(0,0,0),ripple=1.,colour='#0a1c1d',falls=None):
        m=M(colour,.025,0,.5,world=True); m.b.inputs['IOR'].default_value=1.333; pos=m.v; s.w=[]; h=None
        for scale,amt,speed,move in((.55,.030,.22,(.10,.05)),(2.3,.0085,.55,(-.12,.16)),(9.,.0016,1.1,(.25,-.1))):
            mp=m.n('ShaderNodeMapping'); m.l(pos,mp.inputs[0]); mp.inputs['Scale'].default_value=(1,.55,1); x=m.n('ShaderNodeTexNoise',noise_dimensions='4D'); x.inputs['Scale'].default_value=scale; x.inputs['Detail'].default_value=2; m.l(mp.outputs[0],x.inputs['Vector']); s.w.append((mp,x,speed,move))
            y=_math(m,'MULTIPLY',x.outputs[0],amt*ripple); h=y if h is None else _math(m,'ADD',h,y)
        if falls:
            d=m.n('ShaderNodeVectorMath',operation='DISTANCE'); m.l(pos,d.inputs[0]); d.inputs[1].default_value=(falls[0],falls[1],at[2]); r=m.n('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[2].default_value=falls[2]; r.inputs[3].default_value=4.5; r.inputs[4].default_value=1; m.l(d.outputs['Value'],r.inputs[0]); h=_math(m,'MULTIPLY',h,r.outputs[0])
        b=m.n('ShaderNodeBump'); b.inputs['Strength'].default_value=1; b.inputs['Distance'].default_value=1; m.l(h,b.inputs['Height']); m.nr=b.outputs[0]; s.o=_sheet(size,at,m.done(),'lake'); s.o['fx']=1
    def at(s,t):
        for mp,x,speed,(a,b) in s.w: x.inputs['W'].default_value=3+t*speed; mp.inputs['Location'].default_value=(a*t,b*t,0)
def wet(m,level=0.,height=.25,dark=.42,rough=.16):
    """on a material builder BEFORE done(): below level+height the thing is dark and shining, with an uneven edge.   M('#8a7a66',.9).bump(..) -> wet(that,level=0).done()"""
    g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Position'],sp.inputs[0]); x=m.n('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=1.7/max(.05,height); m.l(g.outputs['Position'],x.inputs['Vector'])
    z=_math(m,'ADD',sp.outputs[2],_math(m,'MULTIPLY',x.outputs[0],-height*.9)); f=m.ramp(z,level+height*.62,level+height*.1); d=m.n('ShaderNodeRGB'); d.outputs[0].default_value=(dark,dark,dark*1.04,1); m.mixc(f,d.outputs[0],'MULTIPLY')
    i=m.b.inputs['Roughness']; r=m.n('ShaderNodeMapRange'); r.inputs[3].default_value=i.default_value; r.inputs[4].default_value=rough; m.l(f,r.inputs[0]); m.l(r.outputs[0],i); return m
def through(mat,k=.45,tint=(1.35,1.25,.42)):
    """on a FINISHED leaf, grass or petal material: light from behind shines through, a little yellower. Only seen when the sun is behind the plant. petals: tint=(1.3,1,1)"""
    t=mat.node_tree; b=next(n for n in t.nodes if n.type=='BSDF_PRINCIPLED'); L=[l for l in t.links if l.from_node==b]; to=[l.to_socket for l in L]; T=t.nodes.new('ShaderNodeBsdfTranslucent'); X=t.nodes.new('ShaderNodeMixShader'); X.inputs[0].default_value=k; c=b.inputs['Base Color']
    q=t.nodes.new('ShaderNodeVectorMath'); q.operation='MULTIPLY'; q.inputs[1].default_value=tint
    if c.is_linked: t.links.new(c.links[0].from_socket,q.inputs[0])
    else: q.inputs[0].default_value=c.default_value[:3]
    t.links.new(q.outputs[0],T.inputs[0]); t.links.new(b.outputs[0],X.inputs[1]); t.links.new(T.outputs[0],X.inputs[2])
    for s in to: t.links.new(X.outputs[0],s)
    return mat
def drops(P,R,m,sag=.25,seed=1,name='drops',par=None):
    """round drops, beads, pearls, balls: P places, R radii, sag 0 = ball, .25 = drop hanging or lying a little flat. Water: M('#ffffff',.03,spec=.6) with transmission or a clear bright dot; juice, oil, paint: any colour with rough .1"""
    v,f=ico(3); n=len(P); r=np.random.default_rng(seed); k=np.stack([np.ones(n),np.ones(n),1-sag*r.uniform(.5,1,n)],1)*np.asarray(R,'f8')[:,None]; V=v[None]*k[:,None]+np.asarray(P,'f8')[:,None]
    return big(V.reshape(-1,3),(f[None]+np.arange(n)[:,None,None]*len(v)).reshape(-1,3),m,True,name=name,par=par)
class Mist:
    """thin mist lying on water or a field: a stack of soft sheets, quick to render. height = metres, k = .2 a breath, .5 clear mist, 1 thick. Keep it away from the camera (near=metres that stay clear)"""
    def __init__(s,size=200,at=(0,0,0),height=1.6,k=.5,colour='#f3dcc0',near=12.,n=9,seed=1):
        s.w=[]; s.o=[]
        for i in range(n):
            e=(i+.5)/n; m=bpy.data.materials.new('mist'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); N=t.nodes.new; l=t.links.new
            g=N('ShaderNodeNewGeometry'); mp=N('ShaderNodeMapping'); l(g.outputs['Position'],mp.inputs[0]); mp.inputs['Location'].default_value=(seed*7.3+i*.35,seed*3.1,0); x=N('ShaderNodeTexNoise'); x.noise_dimensions='4D'; x.inputs['Scale'].default_value=.085; x.inputs['Detail'].default_value=4; l(mp.outputs[0],x.inputs['Vector'])
            r=N('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=.40+.16*e; r.inputs[2].default_value=.70+.10*e; r.inputs[4].default_value=k*.30*(1-e)**.7; l(x.outputs[0],r.inputs[0])
            cd=N('ShaderNodeCameraData'); c=N('ShaderNodeMapRange'); c.interpolation_type='SMOOTHSTEP'; c.inputs[1].default_value=near; c.inputs[2].default_value=near*2.5; l(cd.outputs['View Distance'],c.inputs[0]); a=N('ShaderNodeMath'); a.operation='MULTIPLY'; l(r.outputs[0],a.inputs[0]); l(c.outputs[0],a.inputs[1])
            em=N('ShaderNodeEmission'); em.inputs[0].default_value=lin(colour); em.inputs[1].default_value=.62; tr=N('ShaderNodeBsdfTransparent'); mx=N('ShaderNodeMixShader'); o=N('ShaderNodeOutputMaterial'); l(a.outputs[0],mx.inputs[0]); l(tr.outputs[0],mx.inputs[1]); l(em.outputs[0],mx.inputs[2]); l(mx.outputs[0],o.inputs[0])
            q=_sheet(size,(at[0],at[1],at[2]+height*(.05+e)),m,'mist'); q['fx']=1; q.visible_shadow=q.visible_diffuse=q.visible_glossy=False; s.o.append(q); s.w.append((mp,x,i))
    def at(s,t,wind=(.35,.12)):
        for mp,x,i in s.w: x.inputs['W'].default_value=2+t*.05; mp.inputs['Location'].default_value[2]=0; mp.inputs['Location'].default_value[0]=7.3+i*.35-wind[0]*t*(1+i*.06); mp.inputs['Location'].default_value[1]=3.1-wind[1]*t
