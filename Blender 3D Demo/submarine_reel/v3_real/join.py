"""Joins the shots to one film with the spoken lines on it. python3 join.py [folder in out/] [name.mp4] [width]
Every shot is cut or held to its time in times.py; vo.mp3 is laid under it when it is there."""
import pathlib, subprocess, sys; from playwright.sync_api import sync_playwright; from times import T, CUT, FPS
H = pathlib.Path(__file__).resolve().parent; SRC = H/'out'/(sys.argv[1] if len(sys.argv) > 1 else 'pv'); OUT = H/'out'/(sys.argv[2] if len(sys.argv) > 2 else 'film_preview.mp4'); W = int(sys.argv[3]) if len(sys.argv) > 3 else 540; HH = W*16//9
FONT = (H/'../../fonts/Mukta-ExtraBold.ttf').resolve().as_uri(); CAP = H/'out/cap'; CAP.mkdir(exist_ok=True); LY = {5: 250, 11: 1330, 12: 1330, 13: 1330}; fmt = lambda s: s.replace('[', '<b>').replace(']', '</b>').replace('|', '<br>')
with sync_playwright() as p:                                              # letters are drawn at 1080x1920; right of x = 860 stays free for the buttons of the app
    b = p.chromium.launch(channel='chrome'); g = b.new_page(viewport=dict(width=1080, height=1920))
    for i, (t, s, l) in enumerate(T):
        n = i+1; f = CAP/'c.html'; f.write_text(f'''<meta charset=utf-8><style>@font-face{{font-family:K;src:url("{FONT}")}}*{{margin:0}}body{{font-family:K;width:1080px;height:1920px;position:relative;background:transparent}}p{{position:absolute;left:180px;width:720px;top:1610px;transform:translateY(-50%);text-align:center;font-size:66px;line-height:1.2;color:#fff;-webkit-text-stroke:12px #14100c;paint-order:stroke fill;filter:drop-shadow(0 4px 10px #000a)}}b{{color:#ffc93c;font-weight:400}}u{{position:absolute;left:540px;top:{LY.get(n, 250)}px;transform:translateX(-50%);text-decoration:none;font-size:58px;background:#fff4dc;color:#a3271c;padding:4px 34px;border-radius:18px;white-space:nowrap}}</style>{f"<u>{l}</u>" if l else ""}<p>{fmt(s)}</p>''', encoding='utf-8'); g.goto(f.as_uri()); g.evaluate('document.fonts.ready'); g.screenshot(path=str(CAP/f'{n:02d}.png'), omit_background=True)
    b.close()
parts = []
for i, (a, b_) in enumerate(CUT):
    n = i+1; d = SRC/f'{n:02d}'; k = round((b_-a)*FPS); have = len(list(d.glob('*.jpg')))
    if not have: print('no pictures for shot', n); continue
    if have < k: print('shot', n, 'has', have, 'of', k)
    o = CAP/f'{n:02d}.mp4'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-pattern_type', 'glob', '-i', str(d/'*.jpg'), '-loop', '1', '-i', str(CAP/f'{n:02d}.png'), '-filter_complex', f'[0]scale={W}:{HH}:flags=lanczos,tpad=stop_mode=clone:stop=-1[v];[1]scale={W}:{HH}[c];[v][c]overlay=shortest=0,setsar=1', '-frames:v', str(k), '-r', str(FPS), '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', str(o)], check=True); parts.append(o)
(CAP/'l.txt').write_text(''.join(f"file '{q}'\n" for q in parts)); vo = H/'vo.mp3'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(CAP/'l.txt')]+(['-i', str(vo), '-c:a', 'aac', '-b:a', '192k'] if vo.exists() else [])+['-c:v', 'copy', str(OUT)], check=True); print('FILM', OUT, len(parts), 'shots')
