"""inside Blender: which cards does Blender see, and how fast are they? Prints one line GPUTEST {json}"""
import sys,os,json,time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode=True
import engine; from kit import *
tmp=sys.argv[-1]; os.makedirs(tmp,exist_ok=True); json.dump({'shots':[{'id':'01','secs':1}]},open(os.path.join(tmp,'story.json'),'w')); p=None
engine.start(tmp,'test',1080,1920,32,False); p=bpy.context.preferences.addons['cycles'].preferences; dev=pick(); seen=[dict(name=d.name,type=d.type) for d in p.devices]
engine.outdoor(); m=M('#a08c78',.7).col('#7d746c',1.1,.45,.6).bump(25,.004,.4).done(); r=np.random.default_rng(1); P=np.concatenate([r.uniform(-4,4,(9000,2)),r.uniform(0,.15,(9000,1))],1); stones(P,r.uniform(.05,.12,9000),m,round_=2); box(None,(40,40,.1),(0,0,-.05),m,0); lathe(None,[(0,-.2),(.5,-.2),(.6,0),(.5,.2),(0,.2)],M('#b3261e',.25,coat=1).done(),(0,0,.7)); engine.cam((3,-6,2.2),(0,0,.5),35,5)
T=[]
for i in range(3): t=time.time(); engine.sc.render.filepath=os.path.join(tmp,'gputest.jpg'); bpy.ops.render.render(write_still=True); T.append(round(time.time()-t,1))
print('GPUTEST '+json.dumps(dict(backend=dev,devices=seen,first=T[0],secs=min(T[1:]),blender=bpy.app.version_string)))
