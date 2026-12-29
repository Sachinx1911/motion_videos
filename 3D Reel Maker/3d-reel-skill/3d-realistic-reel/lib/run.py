"""inside Blender: run.py <project> <mode> <json options>. Started by scripts/reel.py"""
import sys,os,json,runpy; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); sys.dont_write_bytecode=True
A=sys.argv[sys.argv.index('--')+1:]; prj,mode,o=A[0],A[1],json.loads(A[2]); import engine
engine.start(prj,mode,o['w'],o['h'],o['spp'],o['blur']); sys.path.insert(0,prj); t=__import__('time').time(); runpy.run_path(os.path.join(prj,'scene.py')); print('scene built',round(__import__('time').time()-t,1),'s |',engine.bpy.context.preferences.addons['cycles'].preferences.compute_device_type if engine.sc.cycles.device=='GPU' else 'CPU',flush=True)
if mode=='touch': sys.exit(0 if engine.touch() else 3)
T=engine.go([tuple(j) for j in o['jobs']],o['out'])
if o.get('times'): json.dump(T,open(o['times'],'w'))
