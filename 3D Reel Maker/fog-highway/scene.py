"""Small working scene: replace it with the real one. Metres, seconds, z up. Look in example/ghat/scene.py for a finished film."""
from camera import *
sun=outdoor('evening'); ground=box(None,(300,300,.1),(0,0,-.05),M('#7a6a52',.95,world=True).photo('excavated_soil_wall',4,'#8a7355',.02,.6).done(),0)
r=np.random.default_rng(1); stones(np.concatenate([r.uniform(-9,9,(700,2)),np.zeros((700,1))],1),r.uniform(.02,.09,700),M('#a08c78',.7).col('#7d746c',1.1,.45,.6).done(),round_=1)
RAD=.5; ball=lathe(None,[(RAD*math.sin(a),-RAD*math.cos(a)) for a in np.linspace(.001,pi-.001,40)],paint('#c4401f',.35,0,.6,.3),(0,0,RAD))
def p01(t): ball.location=(0,0,RAD+fall(t,1.6,.45)); view(spot((0,0,0),1,1,2),'whole',28,'low',30,f=4).push(.7,glide(t,SEC['01'],start=0)).put(); hand(t)
def roll(x): ball.location=(x,0,RAD); ball.rotation_euler=(0,x/RAD,0)
def p02(t): roll(-3+2*t); view(spot((-3+2*t,0,0),1,1,1),.42,180,'low',32,place='left',f=4).lag(lambda s:Vector((-3+2*s,0,0)),t,.3).put()          # from the side, room in front of the ball
def p03(t): x=3+brake(t,2,1.2); roll(x); film('03',spot((x,0,0),1,1,1),t); mark('ball',(x,0,2*RAD))                                                   # this camera is written in story.json
shot('01',p01); shot('02',p02); shot('03',p03)
