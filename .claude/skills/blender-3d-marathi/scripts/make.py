#!/usr/bin/env python3
"""One command for every step, the same on Mac and Windows (use python3 on Mac, python on Windows).

  make.py check                                    is Blender, and ffmpeg there?
  make.py build  scene.py                          -> out/<name>.blend (cloth is worked out here)
  make.py stills out/scene.blend 0.3 1.2 2.5       -> out/stills/sheet.jpg
  make.py render out/scene.blend [--preview] [--first N --last N] [--fresh]
  make.py music  music.py                          -> music.wav
  make.py physics cloth|rigid|soft|water|fire       -> out_physics/<kind>.mp4, a 2.5 s test of one physics type
  make.py finish scene.mp4 [--caps caps.json] [--audio music.wav] [--preview]

caps.json: [[start, end, "text with one [yellow] word | second line"], ...]
"""
import argparse, glob, json, os, platform, shutil, subprocess, sys, time
sys.stdout.reconfigure(encoding='utf-8'); D = os.path.dirname(os.path.abspath(__file__))
def blender():
    c = [os.environ.get('BLENDER'), shutil.which('blender'), '/Applications/Blender.app/Contents/MacOS/Blender', os.path.expanduser('~/Applications/Blender.app/Contents/MacOS/Blender')]+sorted(glob.glob(r'C:\Program Files\Blender Foundation\Blender *\blender.exe'), reverse=True)
    b = next((p for p in c if p and os.path.isfile(p)), None)
    if not b: sys.exit('Blender not found. Install it from blender.org, or set BLENDER to the program file.')
    return b
def ff():
    f = os.environ.get('FFMPEG') or shutil.which('ffmpeg')
    if not f: sys.exit('ffmpeg not found (Mac: brew install ffmpeg).')
    return f
def has_subs(): return ' subtitles ' in subprocess.run([ff(), '-hide_banner', '-filters'], capture_output=True, text=True).stdout
def encoder():
    for e in (['h264_nvenc', '-preset', 'p7', '-rc', 'vbr', '-cq', '20', '-b:v', '0'], ['h264_videotoolbox', '-b:v', '16M'], ['libx264', '-crf', '18', '-preset', 'medium']):
        if subprocess.run([ff(), '-v', 'error', '-f', 'lavfi', '-i', 'color=s=320x320:d=0.2', '-pix_fmt', 'yuv420p', '-c:v', *e, '-f', 'null', '-'], capture_output=True).returncode == 0: return e
    sys.exit('ffmpeg has no H.264 encoder.')
def run_blender(args, log, ok):
    t = time.time(); os.makedirs(os.path.dirname(log) or '.', exist_ok=True)
    with open(log, 'w', encoding='utf-8', errors='replace') as f: rc = subprocess.run([blender(), '-b', *args], stdout=f, stderr=subprocess.STDOUT).returncode
    txt = open(log, encoding='utf-8', errors='replace').read(); bad = 'Traceback' in txt or rc
    if bad or not ok(): print(txt[-1800:]); sys.exit(f'FAILED, see {log}')
    print(f'ok, {time.time()-t:.0f} s')
def newest(b, t0): return lambda: any(os.path.getmtime(p) >= t0-1 for p in glob.glob(b))
def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = p.add_subparsers(dest='c', required=True); s.add_parser('check')
    q = s.add_parser('build'); q.add_argument('scene'); q = s.add_parser('stills'); q.add_argument('blend'); q.add_argument('times', nargs='+')
    q = s.add_parser('render'); q.add_argument('blend'); q.add_argument('--preview', action='store_true'); q.add_argument('--fresh', action='store_true'); q.add_argument('--first', type=int, default=0); q.add_argument('--last', type=int, default=0); q.add_argument('--samples', type=int, default=0)
    q = s.add_parser('music'); q.add_argument('file'); q = s.add_parser('physics'); q.add_argument('kind', choices=['cloth', 'rigid', 'soft', 'water', 'fire'])
    q = s.add_parser('finish'); q.add_argument('mp4'); q.add_argument('--caps'); q.add_argument('--audio'); q.add_argument('--preview', action='store_true'); a = p.parse_args()
    if a.c == 'check':
        print('system ', platform.system(), platform.machine()); print('blender', subprocess.run([blender(), '--version'], capture_output=True, text=True).stdout.split('\n')[0], blender()); print('encoder', encoder()[0]); print('captions', 'ok' if has_subs() else 'NOT POSSIBLE: this ffmpeg has no "subtitles" filter (libass); install an ffmpeg build that has it'); return
    if a.c == 'build':
        sc = os.path.abspath(a.scene); out = os.path.join(os.path.dirname(sc), 'out'); os.environ['M3D'] = D; t0 = time.time(); run_blender(['--factory-startup', '-P', sc, '--', 'out', 'build'], os.path.join(out, 'build.log'), newest(os.path.join(out, '*.blend'), t0)); return
    if a.c == 'stills':
        b = os.path.abspath(a.blend); d = os.path.join(os.path.dirname(b), 'stills'); shutil.rmtree(d, ignore_errors=True); run_blender([b, '-P', os.path.join(D, '_stills.py'), '--', d, *a.times], os.path.join(os.path.dirname(b), 'stills.log'), lambda: glob.glob(os.path.join(d, 's_*')))
        fs = sorted(glob.glob(os.path.join(d, 's_*'))); n = len(fs); c = min(6, n); r = -(-n//c); inp = [x for f in fs for x in ('-i', f)]; lay = '|'.join(f'{i%c*360}_{i//c*640}' for i in range(n)); g = ''.join(f'[{i}]scale=360:640[a{i}];' for i in range(n)); sh = os.path.join(d, 'sheet.jpg')
        subprocess.run([ff(), '-v', 'error', '-y', *inp, '-filter_complex', g+(''.join(f'[a{i}]' for i in range(n))+f'xstack=inputs={n}:layout={lay}:fill=black' if n > 1 else '[a0]null'), '-frames:v', '1', sh], check=True); print(sh); return
    if a.c == 'render':
        b = os.path.abspath(a.blend); d = os.path.join(os.path.dirname(b), 'preview' if a.preview else 'final')
        if a.fresh: shutil.rmtree(d, ignore_errors=True)
        run_blender([b, '-P', os.path.join(D, '_render.py'), '--', str(a.first), str(a.last), d, '50' if a.preview else '100', str(a.samples or (12 if a.preview else 32))], d+'.log', lambda: glob.glob(os.path.join(d, 'f_*.jpg')))
        fs = glob.glob(os.path.join(d, 'f_*.jpg')); print(len(fs), 'frames,', sum(os.path.getsize(f) == 0 for f in fs), 'empty (delete the empty ones and render again)'); return
    if a.c == 'music': sys.exit(subprocess.run([sys.executable, os.path.basename(a.file)], cwd=os.path.dirname(os.path.abspath(a.file)), env={**os.environ, 'PYTHONPATH': D, 'PYTHONIOENCODING': 'utf-8'}).returncode)
    if a.c == 'physics':
        o = os.path.abspath('out_physics'); f = os.path.join(o, a.kind); sp = os.path.join(D, '..', 'examples', 'physics_tests.py')
        for w in (['sim', 'render'] if a.kind in ('water', 'fire') else ['render']): run_blender(['--factory-startup', '-P', sp, '--', a.kind, o, w], os.path.join(o, a.kind+'.log'), lambda: os.path.isdir(f))
        subprocess.run([ff(), '-v', 'error', '-y', '-framerate', '30', '-start_number', '1', '-i', os.path.join(f, 'f_%04d.jpg'), '-pix_fmt', 'yuv420p', '-c:v', *encoder(), f+'.mp4'], check=True); print(f+'.mp4'); return
    w = os.path.dirname(os.path.abspath(a.mp4)); d = 'out/preview' if a.preview else 'out/final'; fs = sorted(glob.glob(os.path.join(w, d, 'f_*.jpg')))
    if not fs: sys.exit('no frames in '+d)
    vf = ['scale=1080:1920:flags=lanczos'] if a.preview else []
    if a.caps:
        if not has_subs(): sys.exit('this ffmpeg has no "subtitles" filter (libass), captions cannot be drawn')
        os.makedirs(os.path.join(w, 'fonts'), exist_ok=True); [shutil.copy(f, os.path.join(w, 'fonts')) for f in glob.glob(os.path.join(D, '..', 'fonts', '*.ttf'))]; ts = lambda t: f'{int(t//3600)}:{int(t//60)%60:02d}:{t%60:05.2f}'
        h = '[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: C,Mukta ExtraBold,78,&H00FFFFFF,&H00FFFFFF,&H00140A05,&H90000000,0,0,0,0,100,100,0,0,1,6,3,5,60,60,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
        for t0, t1, x in json.load(open(a.caps, encoding='utf-8')): x = x.replace('[', r'{\c&H2FC4FF&}').replace(']', r'{\c&HFFFFFF&}').replace(' | ', r'\N').replace('|', r'\N'); h += f'Dialogue: 0,{ts(t0)},{ts(t1)},C,,0,0,0,,{{\\pos(540,1560)\\fad(100,80)\\fscx88\\fscy88\\t(0,150,\\fscx100\\fscy100)}}{x}\n'
        open(os.path.join(w, 'out', 'caps.ass'), 'w', encoding='utf-8').write(h); vf.append('subtitles=out/caps.ass:fontsdir=fonts')
    au = ['-i', os.path.abspath(a.audio)] if a.audio else []; af = ['-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'aac', '-b:a', '192k'] if a.audio else []
    subprocess.run([ff(), '-v', 'error', '-y', '-framerate', '30', '-start_number', os.path.basename(fs[0])[2:-4].lstrip('0') or '0', '-i', d+'/f_%04d.jpg', *au, '-vf', ','.join(vf+['format=yuv420p']), *af, '-c:v', *encoder(), '-movflags', '+faststart', '-t', str(len(fs)/30), os.path.abspath(a.mp4)], cwd=w, check=True); print(a.mp4, os.path.getsize(a.mp4)//1024, 'KB')
main()
