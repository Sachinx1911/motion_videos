"""Windows runner: renders the 13 shots on the NVIDIA GPU (EEVEE), 2 at a time.
Blender 5.3 on this laptop sometimes stays alive after 'Blender quit', so each process is killed once its log says so.
usage (reel folder): python blender/run_win.py [shot ...]"""
import subprocess, sys, time, os, pathlib
B = r'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
R = pathlib.Path(__file__).resolve().parent.parent
OUT = str(R / 'site' / 'a' / 'bg' / 'f_')
shots = sys.argv[1:] or '1 2 3 4 5 6 8 9 10 11 12 13 14'.split()
os.makedirs(R / 'out' / 'bl', exist_ok=True)
run, todo = {}, list(shots)
while todo or run:
    while todo and len(run) < 2:
        s = todo.pop(0); log = R / 'out' / 'bl' / f'shot_{s}.log'
        run[s] = (subprocess.Popen([B, '-b', '-P', str(R / 'blender' / 'shots.py'), '--', OUT, s], stdout=open(log, 'w'), stderr=subprocess.STDOUT), log, time.time())
        print('start', s, flush=True)
    time.sleep(5)
    for s, (p, log, t0) in list(run.items()):
        txt = open(log, errors='ignore').read()
        if p.poll() is not None or 'Blender quit' in txt:
            time.sleep(1); p.kill(); del run[s]
            print('done', s, f'{time.time()-t0:.0f}s', 'ERR' if 'Error' in txt else '', flush=True)
print('ALL DONE', len(list((R / 'site' / 'a' / 'bg').glob('f_*.jpg'))), 'frames')
