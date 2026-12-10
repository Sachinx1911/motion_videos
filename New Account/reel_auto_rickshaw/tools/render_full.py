"""Full render: sfx list -> audio mix (shared audio.py) -> frames in 4 parallel parts (shared render.py, VIEW=1920x1080) -> join -> encode at -14 LUFS.
python3 tools/render_full.py   (run in the reel folder; about 25 min)  -> out/auto_rickshaw_1920x1080.mp4"""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
TOOLS = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'SRS Dwell', 'Reels', 'tools')); PY = sys.executable
ENV = dict(os.environ, VIEW='1920x1080'); NAME = 'auto_rickshaw_1920x1080.mp4'
def run(cmd, cwd='.', env=None):
    r = subprocess.run(cmd, cwd=cwd, env=dict(ENV, **(env or {})), capture_output=True, text=True)
    if r.returncode or 'PAGEERR' in r.stdout: raise RuntimeError((r.stderr or r.stdout)[-800:])
    return r.stdout + r.stderr
end = float(re.search(r'const END=([\d.]+)', open('site/scenes.js', encoding='utf-8').read()).group(1)); os.makedirs('out/clips', exist_ok=True)
run(['ffmpeg', '-v', 'error', '-y', '-i', 'vo.mp3', '-ac', '1', '-ar', '44100', '-f', 'f32le', 'vo_t.f32'])     # voice as recorded: no trim, no speed change
run([PY, os.path.join(TOOLS, 'render.py'), 'sfx', '0', '0', 'out/sfx.json'])
run([PY, os.path.join(TOOLS, 'audio.py')], env={'END': str(end), 'FXG': '0.22', 'DUCK': '0.4'}); print('audio ok', flush=True)
if '--audio' not in sys.argv:
    P = 4; cuts = [round(end * i / P * 30) / 30 for i in range(P + 1)]
    with ThreadPoolExecutor(P) as ex: list(ex.map(lambda i: run([PY, os.path.join(TOOLS, 'render.py'), 'video', str(cuts[i]), str(cuts[i + 1]), f'out/clips/p_{i}.mp4']), range(P)))
    open('out/clips/plist.txt', 'w').write(''.join(f"file p_{i}.mp4\n" for i in range(P)))
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', 'plist.txt', '-c', 'copy', '../full.mp4'], 'out/clips'); print('frames ok', flush=True)
lufs = lambda f: float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], cwd='out', capture_output=True, text=True).stderr)[-1])
g = -14 - lufs('mix.m4a')
run(['ffmpeg', '-v', 'error', '-y', '-i', 'full.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-color_range', 'tv', '-r', '30',
     '-af', f'volume={g:.2f}dB,alimiter=limit=0.89:level=disabled', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', NAME], 'out')
print(NAME, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0', NAME], cwd='out', capture_output=True, text=True).stdout.split(), lufs(NAME), 'LUFS', round(os.path.getsize('out/' + NAME) / 1e6, 1), 'MB')
