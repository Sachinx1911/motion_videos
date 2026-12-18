"""Final 16:9 render of समय Pay Ep 1, in 10 s chunks (RAM is tight), resumable.

  python tools/final_render.py                      # whole film -> out/samay_pay_ep1_v2_1920x1080.mp4 + out/v2_contact.jpg
  python tools/final_render.py --from 30 --to 60    # only these chunks (final is assembled only for the full range)
  python tools/final_render.py --force              # re-render chunks even if they already exist
  --parts DIR  --out FILE  --contact FILE  --chunk S   (test runs: --parts out/parts_test --out out/parts_test/t.mp4 ...)

Steps: audio_mix.py -> out/mix.wav (+ out/mix.m4a for Studio); render.py clip per chunk (skips valid existing parts);
concat (ffmpeg concat demuxer, -c:v copy) + mux mix.wav; contact sheet (1 frame / 4 s)."""
import argparse, math, os, re, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
RENDER = os.path.normpath(os.path.join(ROOT, '..', '..', 'motion_videos', 'SRS Dwell', 'Reels', 'tools', 'render.py'))
FPS = 30


def end_time():
    s = open(os.path.join(ROOT, 'site', 'scenes.js'), encoding='utf-8').read()
    return float(re.search(r'window\.END\s*=\s*([\d.]+)', s).group(1))


def duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'format=duration',
                        '-of', 'csv=p=0', path], capture_output=True, text=True)
    try: return float(r.stdout.strip())
    except ValueError: return None


def valid(path, want):
    if not os.path.exists(path) or os.path.getsize(path) < 1000: return False
    d = duration(path)
    return d is not None and abs(d - want) <= 2.0 / FPS


def run(cmd, **kw):
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, encoding='utf-8', errors='replace', **kw)
    if r.returncode:
        print((r.stdout + r.stderr)[-2000:]); sys.exit(f'FAILED: {cmd[:3]}')
    return r


def part_name(a): return f'part_{a:g}.mp4'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--from', dest='a', type=float, default=0.0)
    ap.add_argument('--to', dest='b', type=float, default=None)
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--chunk', type=float, default=10.0)
    ap.add_argument('--parts', default='out/parts')
    ap.add_argument('--out', default=None)
    ap.add_argument('--contact', default='out/v2_contact.jpg')
    o = ap.parse_args()
    END = end_time(); b = min(o.b if o.b is not None else END, END); a = max(0.0, o.a)
    parts = os.path.join(ROOT, o.parts); os.makedirs(parts, exist_ok=True)
    print(f'END {END}  range {a:g}-{b:g}  chunks of {o.chunk:g}s -> {o.parts}')

    # 1. audio: rebuild mix.wav from the current timeline, refresh mix.m4a for Studio
    T = time.time(); r = run([sys.executable, 'tools/audio_mix.py'])
    run(['ffmpeg', '-v', 'error', '-y', '-i', 'out/mix.wav', '-c:a', 'aac', '-b:a', '192k', 'out/mix.m4a'])
    print(f'audio  {r.stdout.strip()}  mix.wav {duration(os.path.join(ROOT, "out/mix.wav")):.2f}s + mix.m4a  ({time.time() - T:.0f}s)')

    # 2. chunks (all chunk starts are multiples of --chunk from 0, so resumes line up)
    starts = [k * o.chunk for k in range(math.ceil(END / o.chunk - 1e-9))]
    todo = [(s, min(s + o.chunk, END)) for s in starts if s < b - 1e-9 and min(s + o.chunk, END) > a + 1e-9]
    env = dict(os.environ, ENCODER='nvenc', VIEW='1920x1080', PAGE='site/index.html')
    for s, e in todo:
        f = os.path.join(parts, part_name(s))
        if not o.force and valid(f, e - s): print(f'skip   {s:6.1f}-{e:6.1f}  {part_name(s)} ok'); continue
        tmp = os.path.join(parts, f'tmp_{s:g}.mp4'); T = time.time()
        r = subprocess.run([sys.executable, RENDER, 'clip', f'{s:g}', f'{e:g}', tmp], cwd=ROOT, env=env,
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
        errs = [l for l in (r.stdout + r.stderr).splitlines() if 'PAGEERR' in l]
        if r.returncode or not valid(tmp, e - s):
            print((r.stdout + r.stderr)[-1500:]); sys.exit(f'FAILED chunk {s:g}-{e:g} (rerun to resume)')
        os.replace(tmp, f)
        print(f'render {s:6.1f}-{e:6.1f}  {part_name(s)}  {time.time() - T:.0f}s' + (f'  ({len(errs)} PAGEERR)' if errs else ''))

    # 3. concat + mux (only for the full film, unless --out is given)
    full = a <= 1e-9 and b >= END - 1e-9
    if not full and not o.out: print('partial range: final not assembled (use --out to assemble anyway)'); return
    out = os.path.join(ROOT, o.out or 'out/samay_pay_ep1_v2_1920x1080.mp4')
    lst = os.path.join(parts, 'concat.txt')
    with open(lst, 'w', encoding='utf-8') as fh:
        for s, e in todo: fh.write(f"file '{os.path.join(parts, part_name(s)).replace(os.sep, '/')}'\n")
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-i', 'out/mix.wav',
         '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out])
    print(f'final  {os.path.relpath(out, ROOT)}  {duration(out):.2f}s  {os.path.getsize(out) / 1e6:.1f} MB')

    # 4. contact sheet: one frame every 4 s, 6 per row, small
    n = max(1, math.ceil(duration(out) / 4)); rows = math.ceil(n / 6)
    contact = os.path.join(ROOT, o.contact)
    run(['ffmpeg', '-v', 'error', '-y', '-i', out, '-vf', f'fps=1/4,scale=320:-2,tile=6x{rows}:padding=4:color=black',
         '-frames:v', '1', '-q:v', '4', contact])
    print(f'sheet  {os.path.relpath(contact, ROOT)}  ({n} frames)')


if __name__ == '__main__':
    main()
