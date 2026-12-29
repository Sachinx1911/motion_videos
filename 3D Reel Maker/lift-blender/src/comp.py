"""Text layer + render frames + voice + music -> mp4.  python comp.py <framedir> <out.mp4> <width> [crf]   (frames 00000.png, 00002.png ... on twos)"""
import sys, os, base64, pathlib, subprocess, glob
from playwright.sync_api import sync_playwright
H = pathlib.Path(__file__).resolve().parent; A = H.parent.parent/'lift-arsa'/'src'; fr, out, w = sys.argv[1], sys.argv[2], int(sys.argv[3]); crf = sys.argv[4] if len(sys.argv) > 4 else '20'; tx = H.parent/'_text'; tx.mkdir(exist_ok=True)
if len(list(tx.glob('*.png'))) < 668 or os.path.getmtime(H/'text.html') > os.path.getmtime(tx/'00000.png'):
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', headless=True); g = b.new_page(); g.goto((H/'text.html').as_uri()); g.evaluate("document.fonts.load('800 90px Mukta','क')")
        for f in range(0, 1336, 2): (tx/f'{f:05d}.png').write_bytes(base64.b64decode(g.evaluate(f'draw({f}/30)').split(',')[1]))
        b.close()
fs = [f'{f:05d}.png' for f in range(0, 1335, 2)]; miss = [f for f in fs if not os.path.exists(os.path.join(fr, f))]; assert not miss, ('missing', len(miss), miss[:5])
def lst(d, n): p = tx/n; p.write_text(''.join(f"file '{pathlib.Path(d).resolve().as_posix()}/{f}'\nduration 0.0666666667\n" for f in fs)); return str(p)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-r', '15', '-f', 'concat', '-safe', '0', '-i', lst(fr, 'a.txt'), '-r', '15', '-f', 'concat', '-safe', '0', '-i', lst(tx, 'b.txt'), '-i', str(A/'music.mp3'), '-i', str(A/'vo_mix.mp3'), '-filter_complex', f"[0:v]setpts=N/15/TB,scale={w}:-2:flags=lanczos[a];[1:v]setpts=N/15/TB,scale={w}:-2[b];[a][b]overlay=format=rgb,fps=30,format=yuv420p[v];[2:a]volume=.3[m];[3:a]apad[o];[m][o]amix=2:duration=first:normalize=0,alimiter=limit=.84[s]", '-map', '[v]', '-map', '[s]', '-t', '44.5', '-c:v', 'libx264', '-crf', crf, '-preset', 'slow', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], check=True); print(out, os.path.getsize(out)//1024, 'KB')
