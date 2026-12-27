#!/usr/bin/env python3
"""One command for every step, the same on Mac (python3) and Windows (python).

  make.py check                                   are Blender, ffmpeg and Chrome letters there?
  make.py tools  [word]                           every tool with its arguments and a line of help (search by word)
  make.py new    folder [name]                    a fresh project from the template
  make.py build  scene.py [--lang mr|hi|en]        -> out/<scene>.blend and out/shots.json, prints CHECK lines (other languages than mr go to out_hi, out_en)
  make.py look   out/scene.blend [t t ...]        -> out/look.jpg; without times: start, middle and end of every shot
  make.py render out/scene.blend [--preview] [--first N --last N] [--fresh]
  make.py music  music.py                         -> music.wav
  make.py sound  out/shots.json [--voice vo.mp3] [--bed tech|tense|playful|warm|epic|calm|none]   -> sound.wav next to it: music, effects of the scene, voice on top
  make.py finish video.mp4 [--caps caps.json] [--audio music.wav] [--preview] [--lang hi]      run it in the project folder
  make.py test   video.mp4                        frames, length, black or frozen pictures, loudness, sheet of the cuts

caps.json: [[start, end, "text with one [yellow] word | second line"], ...]
"""
import argparse, glob, html, json, os, pathlib, platform, re, shutil, subprocess, sys, time
sys.stdout.reconfigure(encoding='utf-8'); D = os.path.dirname(os.path.abspath(__file__)); FONT = os.path.join(D, '..', 'fonts', 'Mukta-ExtraBold.ttf')
def blender():
    c = [os.environ.get('BLENDER'), shutil.which('blender'), '/Applications/Blender.app/Contents/MacOS/Blender', os.path.expanduser('~/Applications/Blender.app/Contents/MacOS/Blender')]+sorted(glob.glob(r'C:\Program Files\Blender Foundation\Blender *\blender.exe'), reverse=True); b = next((p for p in c if p and os.path.isfile(p)), None)
    return b or sys.exit('Blender not found. Install it from blender.org, or set BLENDER to the program file.')
def ff(): return os.environ.get('FFMPEG') or shutil.which('ffmpeg') or sys.exit('ffmpeg not found (Mac: brew install ffmpeg).')
def run(*a, **k): return subprocess.run([str(x) for x in a], check=True, **k)
def encoder():
    for e in (['h264_nvenc', '-preset', 'p7', '-rc', 'vbr', '-cq', '20', '-b:v', '0'], ['h264_videotoolbox', '-b:v', '16M'], ['libx264', '-crf', '18', '-preset', 'medium']):
        if subprocess.run([ff(), '-v', 'error', '-f', 'lavfi', '-i', 'color=s=320x320:d=0.2', '-pix_fmt', 'yuv420p', '-c:v', *e, '-f', 'null', '-'], capture_output=True).returncode == 0: return e
    sys.exit('ffmpeg has no H.264 encoder.')
def bl(args, log, made):
    t = time.time(); os.makedirs(os.path.dirname(log), exist_ok=True)
    with open(log, 'w', encoding='utf-8', errors='replace') as f: rc = subprocess.run([blender(), '-b', *map(str, args)], stdout=f, stderr=subprocess.STDOUT, env={**os.environ, 'PY': sys.executable}).returncode
    x = open(log, encoding='utf-8', errors='replace').read(); [print(l) for l in x.splitlines() if l.startswith(('CHECK', 'BUILD DONE', 'NOTE'))]
    if 'Traceback' in x or rc or not made(): i = x.find('Traceback'); print(x[i:i+2500] if i >= 0 else x[-1500:]); sys.exit(f'FAILED, see {log}')
    print(f'ok, {time.time()-t:.0f} s')
def page(caps, d, w, h):
    """Caption pictures, see-through, drawn by Chrome: right in every script and needs no special ffmpeg."""
    from playwright.sync_api import sync_playwright
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d); tall = h > w; s = w*.047 if tall else h*.052; out = []
    css = f"@font-face{{font-family:M;src:url('{pathlib.Path(FONT).resolve().as_uri()}')}}*{{margin:0}}body{{width:{w}px;height:{h}px}}p{{position:absolute;left:0;width:{w}px;top:{h*(.8125 if tall else .90):.0f}px;transform:translateY(-50%);text-align:center;white-space:pre;font:{s:.0f}px/1.45 M;color:#fff;-webkit-text-stroke:{s*.22:.0f}px #0a0f14;paint-order:stroke fill}}b{{font-weight:inherit;color:#ffc42f}}"
    with sync_playwright() as pw:
        try: b = pw.chromium.launch()
        except Exception: b = pw.chromium.launch(channel='chrome')
        g = b.new_page(viewport={'width': w, 'height': h})
        for i, (a, z, x) in enumerate(caps):
            x = html.escape(x).replace('[', '<b>').replace(']', '</b>'); x = re.sub(r'\s*\|\s*', '<br>', x); q = os.path.join(d, 'c.html'); open(q, 'w', encoding='utf-8').write(f'<meta charset="utf-8"><style>{css}</style><p>{x}</p>'); g.goto(pathlib.Path(q).as_uri()); g.evaluate("document.fonts.load('40px M').then(()=>1)"); f = os.path.join(d, f'c{i:02d}.png'); g.screenshot(path=f, omit_background=True); r = g.evaluate("(()=>{const r=document.createRange();r.selectNodeContents(document.querySelector('p'));const b=r.getBoundingClientRect();return [b.left,b.right]})()"); out.append((a, z, f))
            if r[0] < w*.04 or r[1] > w*.96: print('CHECK caption too wide:', x)
        b.close()
    return out
def sheet(fs, out, cols=6, w=300):
    n = len(fs); c = min(cols, n); inp = [x for f in fs for x in ('-i', f)]; W, H = map(int, subprocess.run([shutil.which('ffprobe') or 'ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0:s=x', fs[0]], capture_output=True, text=True).stdout.strip().split('x')); w = 300 if H > W else 480; h = int(w*H/W)//2*2; g = ''.join(f'[{i}]scale={w}:{h}[a{i}];' for i in range(n)); run(ff(), '-v', 'error', '-y', *inp, '-filter_complex', g+(''.join(f'[a{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{i%c*w}_{i//c*h}' for i in range(n))+':fill=black' if n > 1 else '[a0]null'), '-frames:v', 1, out); print(out)
def folder(l): return 'out' if l == 'mr' else 'out_'+l
def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = p.add_subparsers(dest='c', required=True); s.add_parser('check'); q = s.add_parser('new'); q.add_argument('dir'); q.add_argument('name', nargs='?', default='scene'); q = s.add_parser('build'); q.add_argument('scene'); q.add_argument('--lang', default='mr'); q = s.add_parser('look'); q.add_argument('blend'); q.add_argument('times', nargs='*'); q.add_argument('--full', action='store_true')
    q = s.add_parser('render'); q.add_argument('blend'); q.add_argument('--preview', action='store_true'); q.add_argument('--fresh', action='store_true'); q.add_argument('--first', type=int, default=0); q.add_argument('--last', type=int, default=0); q.add_argument('--samples', type=int, default=0); q = s.add_parser('music'); q.add_argument('file'); q = s.add_parser('tools'); q.add_argument('word', nargs='?', default=''); q = s.add_parser('sound'); q.add_argument('shots'); q.add_argument('--voice'); q.add_argument('--bed'); q = s.add_parser('finish'); q.add_argument('mp4'); q.add_argument('--caps'); q.add_argument('--audio'); q.add_argument('--preview', action='store_true'); q.add_argument('--lang', default='mr'); q = s.add_parser('test'); q.add_argument('mp4'); a = p.parse_args()
    if a.c == 'check':
        print('system ', platform.system(), platform.machine()); print('blender', subprocess.run([blender(), '--version'], capture_output=True, text=True).stdout.split('\n')[0], blender()); print('encoder', encoder()[0])
        try: page([[0, 1, 'क्षेपणास्त्र']], os.path.join(os.path.dirname(D), '_t'), 1080, 1920); print('letters ok'); shutil.rmtree(os.path.join(os.path.dirname(D), '_t'))
        except Exception as e: print('letters NOT POSSIBLE:', str(e).splitlines()[0], '| needs: pip install playwright, and Chrome')
        return
    if a.c == 'tools':
        import ast
        for f in sorted(glob.glob(os.path.join(D, 'studio', '*.py'))):
            t = ast.parse(open(f, encoding='utf-8').read()); L = [f'{n.name}({ast.unparse(n.args)})   {" ".join((ast.get_docstring(n) or "").split())}' for n in t.body if isinstance(n, ast.FunctionDef) and n.name[0] != '_']; m = os.path.basename(f)[:-3]; L = [l for l in L if a.word.lower() in (m+' '+l).lower()]; (print(f'\n[{m}]'), [print(' ', l) for l in L]) if L else None
        return
    if a.c == 'new':
        os.makedirs(a.dir, exist_ok=True); t = os.path.join(D, '..', 'templates')
        for f in os.listdir(t):
            o = os.path.join(a.dir, a.name+'.py' if f == 'scene.py' else f); (print('kept', o) if os.path.exists(o) else (shutil.copy(os.path.join(t, f), o), print(o)))
        return
    if a.c == 'build':
        sc = os.path.abspath(a.scene); out = os.path.join(os.path.dirname(sc), folder(a.lang)); os.environ['LANG3D'] = a.lang; os.environ['PYTHONPATH'] = D; t0 = time.time(); boot = f"import sys,runpy;sys.path[:0]=[{D!r},{os.path.dirname(sc)!r}];sys.dont_write_bytecode=True;runpy.run_path({sc!r},run_name='__main__')"; os.environ['SCENE'] = os.path.splitext(os.path.basename(sc))[0]
        bl(['--factory-startup', '--python-exit-code', 3, '--python-expr', boot, '--', out], os.path.join(out, 'build.log'), lambda: any(os.path.getmtime(f) >= t0-1 for f in glob.glob(os.path.join(out, '*.blend')))); return
    if a.c in ('look', 'render'): b = os.path.abspath(a.blend); o = os.path.dirname(b)
    if a.c == 'look':
        t = a.times; j = json.load(open(os.path.join(o, 'shots.json')))
        if not t: k = (.04, .5, .96) if len(j['shots']) < 7 else (.1, .85); t = [round(s['t0']+(s['t1']-s['t0'])*x, 2) for s in j['shots'] for x in k]
        d = os.path.join(o, 'look'); shutil.rmtree(d, ignore_errors=True); bl([b, '-P', os.path.join(D, '_stills.py'), '--', d, '100' if a.full else '45', *t], d+'.log', lambda: glob.glob(d+'/s_*')); print('times', *t); sheet(sorted(glob.glob(d+'/s_*')), os.path.join(o, 'look.jpg')); return
    if a.c == 'render':
        d = os.path.join(o, 'preview' if a.preview else 'final'); (shutil.rmtree(d, ignore_errors=True) if a.fresh else None); bl([b, '-P', os.path.join(D, '_render.py'), '--', a.first, a.last, d, '50' if a.preview else '100', a.samples or (12 if a.preview else 32)], d+'.log', lambda: glob.glob(d+'/f_*.jpg')); fs = glob.glob(d+'/f_*.jpg'); e = [f for f in fs if os.path.getsize(f) == 0]; [os.remove(f) for f in e]; print(len(fs)-len(e), 'frames', f'({len(e)} empty ones removed, render again)' if e else ''); return
    if a.c == 'music': sys.exit(subprocess.run([sys.executable, os.path.basename(a.file)], cwd=os.path.dirname(os.path.abspath(a.file)), env={**os.environ, 'PYTHONPATH': D, 'PYTHONIOENCODING': 'utf-8'}).returncode)
    if a.c == 'sound':
        import numpy as np; sys.path.insert(0, D); import sound as S; v = np.frombuffer(subprocess.run([ff(), '-v', 'error', '-i', a.voice, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32) if a.voice else None; j = json.load(open(a.shots)); (print(f'CHECK voice is {len(v)/48000:.1f} s, video {j["end"]} s') if v is not None and len(v)/48000 > j['end'] else None); S.auto(j, v, a.bed, os.path.join(os.path.dirname(os.path.abspath(a.shots)), 'sound.wav')); return
    if a.c == 'test':
        x = subprocess.run([ff(), '-hide_banner', '-i', a.mp4, '-vf', 'blackdetect=d=0.1:pix_th=0.03,freezedetect=n=0.0005:d=1.2', '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; n = re.findall(r'frame=\s*(\d+)', x); print('frames', n[-1] if n else '?', ' length', re.search(r'Duration: ([\d:.]+)', x)[1]); [print('CHECK', l.split('] ')[-1]) for l in x.splitlines() if 'black_start' in l or 'freeze_start' in l]; m = re.search(r'"input_i" : "([-\d.inf]+)"', x); print('loudness', m[1]+' LUFS' if m else 'no sound'); return
    w = os.path.dirname(os.path.abspath(a.mp4)); O = folder(a.lang); d = O+'/preview' if a.preview else O+'/final'; fs = sorted(glob.glob(os.path.join(w, d, 'f_*.jpg'))); fs or sys.exit('no frames in '+d); j = json.load(open(os.path.join(w, O, 'shots.json'))); W, H = {'9:16': (1080, 1920), '16:9': (1920, 1080), '1:1': (1080, 1080), '4:5': (1080, 1350), '21:9': (2560, 1080)}[j['aspect']]; n0 = int(os.path.basename(fs[0])[2:-4]); T = len(fs)/j['fps']
    miss = int(os.path.basename(fs[-1])[2:-4])-n0+1-len(fs); (sys.exit(f'{miss} frames missing, render again') if miss else None); (print(f'CHECK only {len(fs)} frames of {round(j["end"]*j["fps"])}') if len(fs) != round(j['end']*j['fps']) else None)
    pics = page(json.load(open(a.caps, encoding='utf-8')), os.path.join(w, O, 'caps'), W, H) if a.caps else []; inp = ['-framerate', j['fps'], '-start_number', n0, '-i', d+'/f_%04d.jpg']+(['-i', os.path.abspath(a.audio)] if a.audio else []); k = 2 if a.audio else 1; g = f'[0:v]scale={W}:{H}:flags=lanczos[v0]'
    for i, (x, y, f) in enumerate(pics): n = y-x; inp += ['-loop', 1, '-framerate', j['fps'], '-t', f'{n:.3f}', '-i', f]; g += f';[{k+i}:v]format=rgba,fade=in:d=0.1:alpha=1,fade=out:st={max(0, n-.08):.3f}:d=0.08:alpha=1,setpts=PTS+{x}/TB[c{i}];[v{i}][c{i}]overlay=eof_action=pass[v{i+1}]'
    run(ff(), '-v', 'error', '-y', *inp, '-filter_complex', g+f';[v{len(pics)}]format=yuv420p[v]', '-map', '[v]', *(['-map', '1:a', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'aac', '-b:a', '192k'] if a.audio else []), '-c:v', *encoder(), '-movflags', '+faststart', '-t', f'{T:.4f}', os.path.abspath(a.mp4), cwd=w); print(a.mp4, os.path.getsize(a.mp4)//1024, 'KB')
main()
