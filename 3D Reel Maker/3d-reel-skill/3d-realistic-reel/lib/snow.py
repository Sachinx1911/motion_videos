"""Snow, ice, mud, sand: cover (snow, dust, moss, ash lying on top of things), snow (deep soft snow), banks (heaps a plough leaves beside a road), Tracks (tyre marks that grow behind a vehicle), Ice (frozen lake), Kick (grains thrown by wheels or feet, slowed by the air).
Same t = same picture. No add-on, no texture files.   from snow import *"""
from nature import *
from nature import _math,_sheet
from motion import Path
def cover(m,colour='#eef3f9',amount=.6,rough=.9,size=.5,bump=.02):
    """on a material builder BEFORE done(): something lies on every face that looks up, with a broken edge. amount 0..1. snow '#eef3f9', dust '#b79a72', moss '#5d7436', ash '#77757a', wet leaves '#7a4a22'. size = metres of the patches
    cover(M('#7a2f22',.4),amount=.7).done()"""
    g=m.n('ShaderNodeNewGeometry'); sp=m.n('ShaderNodeSeparateXYZ'); m.l(g.outputs['Normal'],sp.inputs[0]); x=m.n('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=1/size; x.inputs['Detail'].default_value=6; m.l(g.outputs['Position'],x.inputs['Vector'])
    f=m.ramp(_math(m,'ADD',sp.outputs[2],_math(m,'MULTIPLY',_math(m,'SUBTRACT',x.outputs[0],.5),1.5)),1.12-amount,1.30-amount); m.mixc(f,colour)
    for k,v in(('Roughness',rough),('Metallic',0.),('Coat Weight',0.)):
        i=m.b.inputs[k]; r=m.n('ShaderNodeMapRange'); r.inputs[3].default_value=i.default_value; r.inputs[4].default_value=v; m.l(f,r.inputs[0]); m.l(r.outputs[0],i)
    b=m.n('ShaderNodeBump'); b.inputs['Strength'].default_value=.8; b.inputs['Distance'].default_value=bump; m.l(f,b.inputs['Height']); (m.l(m.nr,b.inputs['Normal']) if m.nr else None); m.nr=b.outputs[0]; return m
def snow(glow=.6,colour='#eaf0f8',shade='#c3d2e6'):
    """deep snow: bluish in the hollows, fine grain that low light catches, sun shines through thin edges in warm pink (glow 0..1). Builder: end with .done()"""
    m=M(colour,.88,spec=.35,world=True).col(shade,.35,.46,.66,.75).col('#f7f9fc',2.2,.52,.70,.6).bump(1.6,.05,.55).bump(14,.006,.45).bump(160,.0009,.5); I=m.b.inputs; I['Subsurface Weight'].default_value=glow; I['Subsurface Radius'].default_value=(1.,.42,.34); I['Subsurface Scale'].default_value=.10; return m
def banks(path,off,m,height=.8,width=1.6,a=0,b=None,seed=1):
    """lumpy heap along a Path, `off` metres to its right (minus = left): ploughed snow, earth beside a new road, sand"""
    b=path.len if b is None else b; S=np.arange(a,b,.16); U=np.linspace(-1,1,25); X=np.array([[*path.at(s)[0]] for s in S]); y=np.interp(S,path.d,path.yaw); r=np.stack([np.cos(y),np.sin(y)],1); s_,u_=np.meshgrid(S,U,indexing='ij')
    w=width*(1+.22*fbm(s_*.35+seed*9,s_*0+seed,3)); h=height*np.clip(1-u_**2,0,1)**.8*np.maximum(.25,.9+.5*fbm(s_*.55+seed*5,u_*.9+seed,4))+.07*fbm(s_*2.6,u_*3+seed,3)*(1-u_**4); o=off+u_*w/2; V=np.stack([X[:,None,0]+r[:,None,0]*o,X[:,None,1]+r[:,None,1]*o,X[:,None,2]+h-.05],-1).reshape(-1,3)
    n=len(U); i=np.arange((len(S)-1)*(n-1)); p,q=i//(n-1),i%(n-1); return big(V,np.stack([p*n+q,p*n+q+1,(p+1)*n+q+1,(p+1)*n+q],1),m,name='bank')
class Tracks:
    """tyre marks pressed into snow, mud, sand, wet earth: two strips along a Path that are there only behind the vehicle. .at(d) = metres along the path where the REAR wheels are. track = metres between the wheels, w = tyre width, colour = the ground a little darker, rough = .55 snow, .35 wet mud, .9 dry sand"""
    def __init__(s,path,track=1.5,w=.24,side=0.,colour='#bccbdd',pitch=.085,deep=.02,z=.012,rough=.55):
        s.v=[]; s.o=[]; C=[int(colour[i:i+2],16)/255 for i in(1,3,5)]; light='#'+''.join('%02x'%round(255*(c+(1-c)*(.45 if C[2]==max(C) else .15))) for c in C); q0=2 if C[2]==max(C) else .4; low=[.82*(c/max(C))**q0 for c in C]      # pressed parts: a darker tone of the ground's own colour
        for k in(-1,1):
            S=np.arange(0,path.len,.12); X=np.array([[*path.at(x)[0]] for x in S]); y=np.interp(S,path.d,path.yaw); r=np.stack([np.cos(y),np.sin(y)],1); P=((-.72,0,.0),(-.5,.022,1.),(-.40,.004,.0),(.40,.004,.0),(.5,.022,1.),(.72,0,.0)); n=len(P); o=side+k*track/2+np.array([p[0] for p in P])*w; V=np.stack([X[:,None,0]+r[:,None,0]*o,X[:,None,1]+r[:,None,1]*o,X[:,None,2]+z+np.array([p[1] for p in P])[None]],-1).reshape(-1,3); i=np.arange((len(S)-1)*(n-1)); p,q=i//(n-1),i%(n-1)
            UV=np.stack([np.tile([p_[0] for p_ in P],len(S)),np.repeat(S,n)],1); m=M(colour,rough,spec=.4,uv=True).col(light,9,.45,.65,.5); sp=m.n('ShaderNodeSeparateXYZ'); m.l(m.v,sp.inputs[0]); a=_math(m,'ABSOLUTE',sp.outputs[0],0); wave=_math(m,'SINE',_math(m,'MULTIPLY',_math(m,'ADD',sp.outputs[1],_math(m,'MULTIPLY',a,.16)),2*pi/pitch),0); lug=m.ramp(wave,-.15,.45); inn=m.ramp(a,.42,.36); rib=m.ramp(a,.03,.055); h=_math(m,'MULTIPLY',_math(m,'MULTIPLY',lug,inn),rib)
            c=m.n('ShaderNodeRGB'); c.outputs[0].default_value=(*low,1); m.mixc(_math(m,'MULTIPLY',_math(m,'SUBTRACT',1.,h),inn),c.outputs[0],'MULTIPLY'); b=m.n('ShaderNodeBump'); b.inputs['Strength'].default_value=1; b.inputs['Distance'].default_value=deep; m.l(h,b.inputs['Height']); m.nr=b.outputs[0]
            v=m.n('ShaderNodeValue'); s.v.append(v); fade=m.ramp(_math(m,'SUBTRACT',v.outputs[0],sp.outputs[1]),0.,.25); edge=m.ramp(a,.72,.60); m.l(_math(m,'MULTIPLY',fade,edge),m.b.inputs['Alpha']); q_=big(V,np.stack([p*n+q,p*n+q+1,(p+1)*n+q+1,(p+1)*n+q],1),m.done(),uv=UV,name='track'); q_['fx']=1; q_.visible_shadow=False; s.o.append(q_)
        s.at(path.len+1)
    def at(s,d): [setattr(v.outputs[0],'default_value',float(d)) for v in s.v]
def Ice(size=120,at=(0,0,0),cracks=.8,snow_=.45,colour='#12303a'):
    """frozen lake: a dull mirror, white cracks, thin drifts of snow. cracks and snow_ 0..1. camera low = mirror"""
    m=M(colour,.09,spec=.5,world=True).col('#2b5663',.10,.40,.70,.7).bump(.7,.004,.4); w=m.n('ShaderNodeTexNoise'); w.inputs['Scale'].default_value=.55; w.inputs['Detail'].default_value=3; m.l(m.v,w.inputs['Vector']); mx=m.n('ShaderNodeVectorMath',operation='MULTIPLY_ADD'); mx.inputs[1].default_value=(1.6,1.6,0); m.l(w.outputs['Color'],mx.inputs[0]); m.l(m.v,mx.inputs[2])
    for sc_,th,k in((.16,.020,1.),(.55,.012,.6)):
        v=m.n('ShaderNodeTexVoronoi',feature='DISTANCE_TO_EDGE'); v.inputs['Scale'].default_value=sc_; m.l(mx.outputs[0],v.inputs['Vector']); m.mixc(m.ramp(v.outputs[0],th*sc_*3,0),'#dcebf2',amt=k*cracks)
    x=m.tex(.22,det=7,rough=.62,stretch=(1,.4,1)); f=m.ramp(x.outputs[0],.80-.5*snow_,.90-.5*snow_); m.mixc(f,'#e9eff7'); r=m.n('ShaderNodeMapRange'); r.inputs[3].default_value=.09; r.inputs[4].default_value=.9; m.l(f,r.inputs[0]); m.l(r.outputs[0],m.b.inputs['Roughness']); b=m.n('ShaderNodeBump'); b.inputs['Strength'].default_value=.6; b.inputs['Distance'].default_value=.03; m.l(f,b.inputs['Height']); m.l(m.nr,b.inputs['Normal']); m.nr=b.outputs[0]; return _sheet(size,at,m.done(),'ice')
class Kick:
    """grains thrown by wheels, feet, a plough, a falling thing. Make it once, then in fx(t): K.at(t,emit). emit(time,number)->(point on the ground, speed Vector m/s) or None when nothing is thrown at that time; number tells the grains apart (number%2 = left or right wheel).
    Every grain keeps its own way through the air, and the air slows it: drag stone .2, sand 1.5, snow 4, dust 8, so it hangs and then sinks. For the cloud between the grains add a Pool"""
    def __init__(s,m,n=2500,life=.9,size=(.004,.016),up=2.6,spread=.8,drag=4.,carry=.55,seed=1):
        r=np.random.default_rng(seed); s.n,s.life,s.up,s.sp,s.k,s.c=n,life,up,spread,drag,carry; s.o=stones(np.zeros((n,3)),np.exp(r.uniform(math.log(size[0]),math.log(size[1]),n)),m,seed,.9,name='kick',round_=0); s.o['fx']=1; v=np.empty(len(s.o.data.vertices)*3,'f4'); s.o.data.vertices.foreach_get('co',v); s.b=v.reshape(-1,3); s.nv=len(s.b)//n; s.ph=r.random(n); s.off(); RESET.append(s.off)
    def off(s): s.o.hide_render=True
    def at(s,t,emit):
        s.o.hide_render=False; i=np.arange(s.n); cy=np.floor(t/s.life-s.ph); te=(cy+s.ph)*s.life; a=t-te; q=cy*7.13+i*3.31; h=lambda j:np.modf(np.abs(np.sin(q*12.9898+j*78.233))*43758.5453)[0]; E=[emit(float(x),int(j)) for x,j in zip(te,i)]; ok=np.array([e is not None for e in E])
        P=np.array([tuple(e[0]) if e else (0,0,-900) for e in E],'f8'); V=np.array([tuple(e[1]) if e else (0,0,0) for e in E],'f8'); f=(1-np.exp(-s.k*a))/s.k; c=s.c*(.1+.9*h(1)); g=lambda j:(h(j)+h(j+1)+h(j+2)-1.5)*2
        X=P[:,0]+(V[:,0]*c+g(2)*s.sp)*f; Y=P[:,1]+(V[:,1]*c+g(5)*s.sp)*f; up=s.up*(.25+1.3*h(8)**1.5); Z=P[:,2]+up*f-9.81/s.k*(a-f); ok&=Z>P[:,2]-.01; W=np.where(ok[:,None],np.stack([X,Y,Z],1),np.array([0,0,-900.])); s.o.data.vertices.foreach_set('co',(s.b+np.repeat(W,s.nv,0)).astype('f4').ravel()); s.o.data.update(); return int(ok.sum())
