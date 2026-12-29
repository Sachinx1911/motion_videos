"""Joins the shots to one film with the spoken words on it. python3 join.py [folder in out/] [name.mp4] [width]
Cuts, words and labels come from times.py; vo.mp3 is laid under it. A folder made for other lengths is stretched (good enough for a preview)."""
import pathlib, subprocess, sys; from playwright.sync_api import sync_playwright; from times import CUT, FPS, CAPS, LABEL, PLAN, warp
H = pathlib.Path(__file__).resolve().parent; SRC = H/'out'/(sys.argv[1] if len(sys.argv) > 1 else 'pv'); OUT = H/'out'/(sys.argv[2] if len(sys.argv) > 2 else 'film_preview.mp4'); W = int(sys.argv[3]) if len(sys.argv) > 3 else 540; HH = W*16//9
FONT = (H/'../../fonts/Mukta-ExtraBold.ttf').resolve().as_uri(); CAP = H/'out/cap'; CAP.mkdir(exist_ok=True); LY = {5: 250, 11: 1330, 12: 1330, 13: 1330}; fmt = lambda s: s.replace('[', '<b>').replace(']', '</b>').replace('|', '<br>'); END = CUT[-1][1]; KN = round(END*FPS)
with sync_playwright() as p:                                              # letters are drawn at 1080x1920; right of x = 860 stays free for the buttons of the app
    b = p.chromium.launch(channel='chrome'); g = b.new_page(viewport=dict(width=1080, height=1920))
    def pic(name, inner, top=250): f = CAP/'c.html'; f.write_text(f'''<meta charset=utf-8><style>@font-face{{font-family:K;src:url("{FONT}")}}*{{margin:0}}body{{font-family:K;width:1080px;height:1920px;position:relative;background:transparent}}p{{position:absolute;left:180px;width:720px;top:1610px;transform:translateY(-50%);text-align:center;font-size:66px;line-height:1.2;color:#fff;-webkit-text-stroke:12px #14100c;paint-order:stroke fill;filter:drop-shadow(0 4px 10px #000a)}}b{{color:#ffc93c;font-weight:400}}u{{position:absolute;left:540px;top:{top}px;transform:translateX(-50%);text-decoration:none;font-size:58px;background:#fff4dc;color:#a3271c;padding:4px 34px;border-radius:18px;white-space:nowrap}}</style>{inner}''', encoding='utf-8'); g.goto(f.as_uri()); g.evaluate('document.fonts.ready'); g.screenshot(path=str(CAP/name), omit_background=True)
    for i, (t, s) in enumerate(CAPS): pic(f'w{i:02d}.png', f'<p>{fmt(s)}</p>')
    for n, l in LABEL.items(): pic(f'l{n:02d}.png', f'<u>{l}</u>', LY.get(n, 250))
    pic('none.png', ''); b.close()
def track(name, items):
    """One picture list with times: [(from second, file)]."""
    F = [round(t*FPS) for t, _ in items]+[KN]; (CAP/name).write_text(''.join(f"file '{CAP/f}'\nduration {(F[i+1]-F[i])/FPS:.6f}\n" for i, (_, f) in enumerate(items))+f"file '{CAP/items[-1][1]}'\n"); return ['-f', 'concat', '-safe', '0', '-i', str(CAP/name)]
L = []
for n, (a, e) in enumerate(CUT, 1):
    fs = sorted((SRC/f'{n:02d}').glob('*.jpg')); k = round(e*FPS)-round(a*FPS)
    if not fs: sys.exit(f'no pictures for shot {n}')
    if len(fs) != k: print('shot', n, 'has', len(fs), 'of', k, 'pictures: stretched')
    L += [fs[i] if len(fs) == k else fs[min(len(fs)-1, round(warp(n, i/FPS)/PLAN[n-1]*len(fs)))] for i in range(k)]
seq = CAP/'seq'; subprocess.run(['rm', '-rf', str(seq)]); seq.mkdir(); [(seq/f'{i:05d}.jpg').symlink_to(f) for i, f in enumerate(L)]
lab = [(0, 'none.png')]
for n in sorted(LABEL): lab += [(CUT[n-1][0], f'l{n:02d}.png'), (CUT[n-1][1], 'none.png')]
lab = [q for i, q in enumerate(lab) if i+1 == len(lab) or lab[i+1][0] > q[0]]; vo = H/'vo.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', str(seq/'%05d.jpg'), *track('w.txt', [(t, f'w{i:02d}.png') for i, (t, _) in enumerate(CAPS)]), *track('l.txt', lab), *(['-i', str(vo)] if vo.exists() else []), '-filter_complex', f'[0]scale={W}:{HH}:flags=lanczos[v];[1]fps={FPS},scale={W}:{HH}[c];[2]fps={FPS},scale={W}:{HH}[d];[v][c]overlay[x];[x][d]overlay,setsar=1,format=yuv420p[o]', '-map', '[o]', *(['-map', '3:a', '-c:a', 'aac', '-b:a', '192k'] if vo.exists() else []), '-frames:v', str(len(L)), '-c:v', 'libx264', '-crf', '17', '-movflags', '+faststart', str(OUT)], check=True); print('FILM', OUT, len(L)/FPS, 's')
