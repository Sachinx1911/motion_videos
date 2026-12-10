"""Render one chapter to out/V1_chNN.mp4 (1920x1080, 30 fps, voice + sfx mix).  python3 YouTube/Redevelopment/tools/render_chapter.py 0 [1 2 ...]
Same steps as Studio's Render button (sfx list -> audio mix -> frames in 4 parallel parts -> join -> encode), runnable without Studio.
END comes from `const END=` in the chapter's site/scenes.js."""
import sys, os, re, subprocess, json
from concurrent.futures import ThreadPoolExecutor
RD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TOOLS = os.path.normpath(os.path.join(RD, '..', '..', 'Reels', 'tools')); PY = sys.executable
ENV = dict(os.environ, VIEW='1920x1080')
def run(cmd, cwd, env=None):
    r = subprocess.run(cmd, cwd=cwd, env=dict(ENV, **(env or {})), capture_output=True, text=True)
    if r.returncode: raise RuntimeError((r.stderr or r.stdout)[-800:])
    return r.stdout + r.stderr
for n in [int(a) for a in sys.argv[1:]]:
    d = os.path.join(RD, 'v1', f'reel_ch{n:02d}'); end = float(re.search(r'const END=([\d.]+)', open(os.path.join(d, 'site', 'scenes.js'), encoding='utf-8').read()).group(1))
    os.makedirs(os.path.join(d, 'out', 'clips'), exist_ok=True)
    o = run([PY, os.path.join(TOOLS, 'render.py'), 'sfx', '0', '0', 'out/sfx.json'], d)
    if 'PAGEERR' in o: raise RuntimeError(o[-500:])
    run([PY, os.path.join(TOOLS, 'audio.py')], d, {'END': str(end), 'FXG': '0.24', 'DUCK': '0.4'})
    P = 4; cuts = [round(end * i / P * 30) / 30 for i in range(P + 1)]
    def one(i):
        o = run([PY, os.path.join(TOOLS, 'render.py'), 'video', str(cuts[i]), str(cuts[i + 1]), f'out/clips/p_{i}.mp4'], d)
        if 'PAGEERR' in o: raise RuntimeError(o[-500:])
    with ThreadPoolExecutor(P) as ex: list(ex.map(one, range(P)))
    open(os.path.join(d, 'out', 'clips', 'plist.txt'), 'w').write(''.join(f"file p_{i}.mp4\n" for i in range(P)))
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', 'plist.txt', '-c', 'copy', '../full.mp4'], os.path.join(d, 'out', 'clips'))
    name = f'V1_ch{n:02d}.mp4'
    run(['ffmpeg', '-v', 'error', '-y', '-i', 'full.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-color_range', 'tv',
         '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', name], os.path.join(d, 'out'))
    r = subprocess.run(['ffmpeg', '-i', name, '-af', 'ebur128', '-f', 'null', '-'], cwd=os.path.join(d, 'out'), capture_output=True, text=True).stderr
    wh = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0', name], cwd=os.path.join(d, 'out'), capture_output=True, text=True).stdout.split()
    print(name, wh, re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1], 'LUFS', round(os.path.getsize(os.path.join(d, 'out', name)) / 1e6, 1), 'MB', flush=True)
