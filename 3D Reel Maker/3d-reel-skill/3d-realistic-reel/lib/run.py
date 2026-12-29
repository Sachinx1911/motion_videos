"""inside Blender: run.py <project> <mode> <json options>. Started by scripts/reel.py"""
import sys,os,json,runpy; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H); sys.dont_write_bytecode=True
A=sys.argv[sys.argv.index('--')+1:]; prj,mode,o=A[0],A[1],json.loads(A[2]); import engine
engine.start(prj,mode,o['w'],o['h'],o['spp'],o['blur']); sys.path.insert(0,prj); t=__import__('time').time(); G=runpy.run_path(os.path.join(prj,'scene.py')); print('scene built',round(__import__('time').time()-t,1),'s |',engine.bpy.context.preferences.addons['cycles'].preferences.compute_device_type if engine.sc.cycles.device=='GPU' else 'CPU',flush=True)
if mode=='camera':
    import camera; camera.survey(o['shots'],o['out']); (camera.stills(o['shots'],o['out']) if o['pictures'] else None); sys.exit(0)
if mode in('turn','lamps','angles'):
    if mode=='lamps': engine.lamps(o['shot'],o['at'],o['out']); sys.exit(0)
    x=G.get(o['name']) or engine.bpy.data.objects.get(o['name'])
    for k in('o','a','root'): x=getattr(x,k) if not hasattr(x,'matrix_world') and hasattr(x,k) else x
    if not hasattr(x,'matrix_world'): print('no thing called',o['name'],'in scene.py. Things there:',', '.join(k for k,v in G.items() if hasattr(v,'matrix_world') or hasattr(v,'o'))); sys.exit(3)
    if mode=='angles': import camera; camera.angles(x,o['shot'],o['at'],o['out']); sys.exit(0)
    engine.turn(x,o['out']); sys.exit(0)
if o.get('clay'): engine.clay()
if mode=='touch': sys.exit(0 if engine.touch() else 3)
T=engine.go([tuple(j) for j in o['jobs']],o['out'])
if o.get('times'): json.dump(T,open(o['times'],'w'))
