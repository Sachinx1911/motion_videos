"""Air that you can see: fog, smoke in a hall, dust storm, murky water, by formula. No volume, so no noise and hardly any extra time. Glow round lamps and light beams (they work without fog too).
FOG=Fog(see=50,colour='#8c98a6',up='#b9c2ca')     must be made BEFORE any material: it takes the place of the thin haze that every material has, and of the sky
          see = metres until nearly nothing is seen. colour = low down, up = above, light = brightness of the fog itself
          fog  see 50 '#8c98a6' '#b9c2ca' | dust storm 40 '#a97a4a' '#c9a270' | smoke in a room 8 '#4a4744' '#6b6661' light .15 near .3 | sea 18 '#0b4450' '#4fa9ae' near .3 | dirty river 4 '#4b4a2c' '#8a8450' | night fog 60 light .03
In pose:  FOG.set(see=50,light=.3,hi=0,lo=0,t=t)  may change during a shot (fog comes, clears). hi / lo = the wide / the low flat beam of an own lamp, seen from BESIDE that lamp (driver, diver, miner) 0..1. t lets the wisps move
          FOG.at(thing,(x,y,z))                   where that lamp is; it shines along +y of the thing
Lamps:    Glow(parent,(x,y,z),'#fff0d0',size=1.2,front=(0,1,0))   soft light round a lamp. .k = strength, 0 = off. round=1: looks the same from all sides (street lamp, candle, spark)
          Beam(parent,(x,y,z),length=18,wide=20,high=9)           the light cone from outside, along +y of the parent: torch, projector, lighthouse, headlamp, sun through a hole. .k = strength, 0 = off
          big glow over a road or floor: .size=5, .fwd=.85 (the card stands at 85 % of the way to the camera, so the floor does not cut it)
The engine turns every glow to the camera and dims it by the fog between."""
from engine import *
import engine
def _add(mat):
    """emission without shadow: light added to what is behind"""
    mat.use_nodes=True; t=mat.node_tree; t.nodes.clear(); n=t.nodes.new; o=n('ShaderNodeOutputMaterial'); a=n('ShaderNodeAddShader'); e=n('ShaderNodeEmission'); r=n('ShaderNodeBsdfTransparent'); t.links.new(r.outputs[0],a.inputs[0]); t.links.new(e.outputs[0],a.inputs[1]); t.links.new(a.outputs[0],o.inputs[0]); mat.cycles.emission_sampling='NONE'; return t,e
class _N:
    """short way to write sums as nodes"""
    def __init__(s,t): s.t=t
    def m(s,op,a,b=None,c=None,clamp=False):
        x=s.t.nodes.new('ShaderNodeMath'); x.operation=op; x.use_clamp=clamp
        for i,v in enumerate((a,b,c)):
            if v is None: continue
            if isinstance(v,(int,float)): x.inputs[i].default_value=v
            else: s.t.links.new(v,x.inputs[i])
        return x.outputs[0]
    def new(s,k,**p):
        x=s.t.nodes.new(k); [setattr(x,a,b) for a,b in p.items()]; return x
    def l(s,a,b): s.t.links.new(a,b)
    def val(s,v): x=s.new('ShaderNodeValue'); x.outputs[0].default_value=v; return x.outputs[0]
    def step(s,x,a,b): r=s.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs[1].default_value=a; r.inputs[2].default_value=b; s.l(x,r.inputs[0]); return r.outputs[0]
    def exp(s,x): return s.m('EXPONENT',x)
    def sq(s,x): return s.m('MULTIPLY',x,x)
FOGS=[]; GLOWS=[]
class _Light: gm=None
def _alive(o):
    try: o.name; return True
    except ReferenceError: return False
L_=_Light()
def _lights():
    """the two materials of glow and beam, made once"""
    if L_.gm: return L_
    s=L_
    s.gm=bpy.data.materials.new('glow'); t,e=_add(s.gm); N=_N(t); tc=N.new('ShaderNodeTexCoord'); ln=N.new('ShaderNodeVectorMath',operation='LENGTH'); N.l(tc.outputs['Object'],ln.inputs[0]); r=ln.outputs['Value']; oi=N.new('ShaderNodeObjectInfo'); fo=N.m('MULTIPLY',N.m('ADD',N.m('ADD',N.m('MULTIPLY',6,N.exp(N.m('MULTIPLY',-1,N.sq(N.m('DIVIDE',r,.055))))),N.exp(N.m('DIVIDE',r,-.10))),N.m('MULTIPLY',.16,N.exp(N.m('DIVIDE',r,-.30)))),N.step(r,1,.45)); N.l(oi.outputs['Color'],e.inputs[0]); N.l(N.m('MULTIPLY',fo,oi.outputs['Alpha']),e.inputs[1])
    s.bm=bpy.data.materials.new('beam'); t,e=_add(s.bm); N=_N(t); s.v2=N.val(3/9000); lw=N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; tc=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); N.l(tc.outputs['UV'],sp.inputs[0]); y=sp.outputs[1]; oi=N.new('ShaderNodeObjectInfo'); cd=N.new('ShaderNodeCameraData'); fc=N.m('POWER',N.m('SUBTRACT',1,lw.outputs['Facing']),2.4); al=N.m('MULTIPLY',N.m('DIVIDE',1,N.m('ADD',.25,N.m('MULTIPLY',y,9))),N.step(y,1,.25)); T=N.exp(N.m('MULTIPLY',N.m('MULTIPLY',cd.outputs['View Distance'],-.6),s.v2)); N.l(oi.outputs['Color'],e.inputs[0]); N.l(N.m('MULTIPLY',N.m('MULTIPLY',fc,al),N.m('MULTIPLY',T,oi.outputs['Alpha'])),e.inputs[1])
    return s
class Fog:
    def __init__(s,see=50,colour='#8c98a6',up='#b9c2ca',light=.30,near=2.4,beam='#fff6e6'):
        if bpy.data.node_groups.get('HAZE'): print('FOG: some material was made before the fog, it will stay clear',flush=True); bpy.data.node_groups['HAZE'].name='HAZE_old'
        _lights(); s.o=empty(None,(0,0,.7)); s.base=dict(see=see,light=light,hi=0,lo=0); g=bpy.data.node_groups.new('HAZE','ShaderNodeTree'); [g.interface.new_socket('S',in_out=q,socket_type='NodeSocketShader') for q in('INPUT','OUTPUT')]; N=_N(g); I,O=N.new('NodeGroupInput'),N.new('NodeGroupOutput')
        s.v=dict(sig=N.val(3/see),light=N.val(light),hi=N.val(0),lo=N.val(0),t=N.val(0)); V=s.v; cd=N.new('ShaderNodeCameraData'); lp=N.new('ShaderNodeLightPath'); ge=N.new('ShaderNodeNewGeometry')
        d=N.m('MAXIMUM',N.m('SUBTRACT',cd.outputs['View Distance'],near),0); f=N.m('SUBTRACT',1,N.exp(N.m('MULTIPLY',N.m('MULTIPLY',d,-1),N.m('ADD',V['sig'],N.m('MULTIPLY',V['hi'],.16)))))
        # direction from the lamps of the own car
        tc=N.new('ShaderNodeTexCoord',object=s.o); nv=N.new('ShaderNodeVectorMath',operation='NORMALIZE'); N.l(tc.outputs['Object'],nv.inputs[0]); q=N.new('ShaderNodeSeparateXYZ'); N.l(nv.outputs[0],q.inputs[0]); x,y,z=q.outputs
        ahead=N.step(y,-.1,.35); hi=N.m('MULTIPLY',N.m('ADD',.20,N.m('MULTIPLY',.95,N.exp(N.m('MULTIPLY',-1,N.m('ADD',N.sq(N.m('DIVIDE',x,.42)),N.sq(N.m('DIVIDE',N.m('SUBTRACT',z,.03),.30))))))),ahead); lo=N.m('MULTIPLY',N.m('MULTIPLY',N.exp(N.m('MULTIPLY',-1,N.sq(N.m('DIVIDE',x,.55)))),N.step(z,.05,-.09)),ahead)
        bm=N.m('ADD',N.m('MULTIPLY',N.m('MULTIPLY',hi,V['hi']),1.9),N.m('MULTIPLY',N.m('MULTIPLY',lo,V['lo']),.55))
        # the fog's own light: a little brighter above, with slow wisps
        iv=N.new('ShaderNodeSeparateXYZ'); N.l(ge.outputs['Incoming'],iv.inputs[0]); upz=N.m('MULTIPLY',iv.outputs[2],-1); ns=N.new('ShaderNodeTexNoise',noise_dimensions='4D'); ns.inputs['Scale'].default_value=2.2; ns.inputs['Detail'].default_value=3; mp=N.new('ShaderNodeVectorMath',operation='MULTIPLY'); mp.inputs[1].default_value=(1,1,2.6); N.l(ge.outputs['Incoming'],mp.inputs[0]); N.l(mp.outputs[0],ns.inputs['Vector']); N.l(V['t'],ns.inputs['W']); w=N.m('ADD',.80,N.m('MULTIPLY',ns.outputs[0],.40))
        mx=N.new('ShaderNodeMix',data_type='RGBA'); N.l(N.step(upz,-.25,.55),mx.inputs[0]); mx.inputs[6].default_value=lin(colour); mx.inputs[7].default_value=lin(up); a=N.new('ShaderNodeVectorMath',operation='SCALE'); N.l(mx.outputs[2],a.inputs[0]); N.l(N.m('MULTIPLY',N.m('MULTIPLY',V['light'],w),2),a.inputs['Scale']); b=N.new('ShaderNodeVectorMath',operation='SCALE'); b.inputs[0].default_value=lin(beam)[:3]; N.l(N.m('MULTIPLY',bm,w),b.inputs['Scale']); c=N.new('ShaderNodeVectorMath',operation='ADD'); N.l(a.outputs[0],c.inputs[0]); N.l(b.outputs[0],c.inputs[1])
        em=N.new('ShaderNodeEmission'); N.l(c.outputs[0],em.inputs[0]); ms=N.new('ShaderNodeMixShader'); N.l(N.m('MULTIPLY',f,lp.outputs['Is Camera Ray']),ms.inputs[0]); N.l(I.outputs[0],ms.inputs[1]); N.l(em.outputs[0],ms.inputs[2]); N.l(ms.outputs[0],O.inputs[0])
        # light from all sides, and a far shell that only the camera sees, so the sky is fog too
        W=bpy.data.worlds.new('fog'); engine.sc.world=W; W.use_nodes=True; n=W.node_tree; bg=n.nodes['Background']; tw=n.nodes.new('ShaderNodeTexCoord'); sw=n.nodes.new('ShaderNodeSeparateXYZ'); rp=n.nodes.new('ShaderNodeValToRGB'); n.links.new(tw.outputs['Generated'],sw.inputs[0]); n.links.new(sw.outputs[2],rp.inputs[0]); n.links.new(rp.outputs[0],bg.inputs[0]); rp.color_ramp.elements[0].color=lin(colour); rp.color_ramp.elements[1].color=lin(up); s.bg=bg.inputs[1]
        v,F=ico(4); s.dome=big(v*1500,F,M('#101010',1).done(),True,name='sky_of_fog'); [setattr(s.dome,k,False) for k in('visible_diffuse','visible_glossy','visible_transmission','visible_shadow')]
        FOGS.append(s); RESET.append(s.reset); s.reset()
    def reset(s): s.at(None); s.set(**s.base)
    def set(s,see=None,light=None,hi=None,lo=None,t=None,world=None):
        c=s.now=dict(getattr(s,'now',s.base)); c.update({k:v for k,v in dict(see=see,light=light,hi=hi,lo=lo).items() if v is not None}); s.v['sig'].default_value=L_.v2.default_value=3/c['see']; [setattr(s.v[k],'default_value',c[k]) for k in('light','hi','lo')]
        if t is not None: s.v['t'].default_value=t*.12
        s.bg.default_value=world if world is not None else c['light']*2.6
    def at(s,o,p=(0,1.7,.72)):
        if o is None: s.o.parent=None; s.o.location=(0,0,-500)
        else: s.o.parent=getattr(o,'o',o); s.o.location=p
    def face(s): glows()
def glows():
    """turns every glow to the camera. The engine calls it after fx(t), you need it only when you draw without the engine"""
    GLOWS[:]=[g for g in GLOWS if _alive(g.obj)]
    if not GLOWS: return
    bpy.context.view_layer.update(); C=engine.co.matrix_world.translation.copy(); see=FOGS[-1].now['see'] if FOGS else 9000.
    for g in GLOWS:
        o=g.obj; k=g.k; par=o.parent; m=par.matrix_world if par else Matrix(); p=m@g.p; d=C-p; r=d.length; f=(m.to_3x3()@g.front).normalized().dot(d.normalized()); h=min(1,max(0,(f-.2)/.4)); pull=g.pull+h*h*(3-2*h)*max(0,(g.fwd*r if g.fwd else min(.5*r,3.))-g.pull); k*=(max(0,f)**g.sharp)*(1-g.round)+g.round if g.round<1 else 1; k*=math.exp(-1.15*r/see)*min(1,r/1.5); o.hide_render=k<.002 or r<.3 or g.off
        if o.hide_render: continue
        o.color=(*g.col[:3],k); q=(d.normalized()).to_track_quat('Z','Y'); o.location=g.p+m.to_3x3().inverted()@(d.normalized()*pull); o.scale=(g.size*(1-pull/max(r,.01)),)*3   # stands well in front of the lamp, so car and road do not cut it
        o.rotation_euler=(m.to_quaternion().inverted()@q).to_euler()
class Glow:
    """a lamp in fog: small burning middle, wide soft light round it. front = where the lamp looks, round = part of it that is seen from everywhere"""
    def __init__(s,par,p,colour='#fff0d8',size=1.2,k=1.,front=(0,1,0),round=.25,sharp=2.,pull=.12):
        s.p=Vector(p); s.k=k; s.front=Vector(front); s.round=round; s.sharp=sharp; s.pull=pull; s.col=lin(colour); s.off=False; s.size=size; s.fwd=0; o=s.obj=mesh([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)],[(0,1,2,3)],_lights().gm,par); o.scale=(size,)*3; o['fx']=1; [setattr(o,a,False) for a in('visible_shadow','visible_diffuse','visible_glossy','visible_transmission')]; GLOWS.append(s)
class Beam:
    """the light cone of a lamp, seen from outside. wide / high = half angles in degrees, cut = flat upper edge like a low beam"""
    def __init__(s,par,p,colour='#fff2dc',length=18,wide=20,high=9,down=2.,cut=False,k=0.,r0=.07):
        V=[];U=[];F_=[]; n,S=24,40; a,b=math.tan(math.radians(wide)),math.tan(math.radians(high))
        for i in range(n):
            y=length*(i/(n-1))**2
            for j in range(S+1): q=2*pi*j/S; sn=math.sin(q); V.append((math.cos(q)*(r0+a*y),y,(sn*(r0+b*y) if sn<0 or not cut else sn*(r0+b*y*.30))-math.tan(math.radians(down))*y)); U.append((j/S,y/length))
        F_=[(i*(S+1)+j,i*(S+1)+j+1,(i+1)*(S+1)+j+1,(i+1)*(S+1)+j) for i in range(n-1) for j in range(S)]; o=s.o=mesh(V,F_,_lights().bm,par,True,uv=U); o.location=p; o['fx']=1; s.col=lin(colour); [setattr(o,a_,False) for a_ in('visible_shadow','visible_diffuse','visible_glossy','visible_transmission')]; s.k=k
    k=property(lambda s:s._k,lambda s,v:(setattr(s,'_k',v),setattr(s.o,'color',(*s.col[:3],v)),setattr(s.o,'hide_render',v<=.001))[0])
