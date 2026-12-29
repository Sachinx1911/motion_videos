"""Small working scene: replace it with the real one. Metres, seconds, z up. Look in example/ghat/scene.py for a finished film."""
from engine import *
sun=outdoor('evening'); ground=box(None,(300,300,.1),(0,0,-.05),M('#7a6a52',.95,world=True).photo('excavated_soil_wall',4,'#8a7355',.02,.6).done(),0)
r=np.random.default_rng(1); stones(np.concatenate([r.uniform(-9,9,(700,2)),np.zeros((700,1))],1),r.uniform(.02,.09,700),M('#a08c78',.7).col('#7d746c',1.1,.45,.6).done(),round_=1)
RAD=.5; ball=lathe(None,[(RAD*math.sin(a),-RAD*math.cos(a)) for a in np.linspace(.001,pi-.001,40)],paint('#c4401f',.35,0,.6,.3),(0,0,RAD))
def p01(t): ball.location=(0,0,RAD+fall(t,1.6,.45)); e=ez(t/SEC['01']); cam((lerp(3.2,2.0,e),lerp(-6,-4,e),1.0),(0,0,.9),30,4); shake(.003,t)
def p02(t): x=-3+2*t; ball.location=(x,0,RAD); ball.rotation_euler=(0,x/RAD,0); cam((lerp(-1,1,ez(t/SEC['02'])),-5.5,1.1),(x*.7,0,.6),32,4)
def p03(t): x=3+brake(t,2,1.2); ball.location=(x,0,RAD); ball.rotation_euler=(0,x/RAD,0); e=ez(t/SEC['03']); cam((x-1.5,lerp(-4,-7,e),lerp(2.5,7,e)),(x,0,.3),30,8); mark('ball',(x,0,2*RAD))
shot('01',p01); shot('02',p02); shot('03',p03)
