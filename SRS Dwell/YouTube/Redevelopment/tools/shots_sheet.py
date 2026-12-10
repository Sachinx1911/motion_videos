"""Check frames of a chapter as one contact sheet.  python3 YouTube/Redevelopment/tools/shots_sheet.py 2 3,9,16.5,...   -> v1/reel_ch02/out/sheet.jpg
Prints PAGEERR / CONSOLE lines from the page (e.g. "cue not found: ...")."""
import sys, os, glob, subprocess, shutil
from PIL import Image, ImageDraw
RD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); d = os.path.join(RD, 'v1', f'reel_ch{int(sys.argv[1]):02d}'); sh = os.path.join(d, 'out', 'sh')
shutil.rmtree(sh, ignore_errors=True); os.makedirs(sh)
r = subprocess.run([sys.executable, os.path.normpath(os.path.join(RD, '..', '..', 'Reels', 'tools', 'render.py')), 'shots', sys.argv[2], 'x', 'out/sh'], cwd=d, env=dict(os.environ, VIEW='1920x1080'), capture_output=True, text=True)
print((r.stdout + r.stderr).strip()[-1500:] or 'no page errors')
fs = sorted(glob.glob(os.path.join(sh, '*.jpg'))); cols = 4; w, h = 480, 270; rows = (len(fs) + cols - 1) // cols
im = Image.new('RGB', (cols * w, rows * h), 'black'); dr = ImageDraw.Draw(im)
for i, f in enumerate(fs):
    im.paste(Image.open(f).resize((w, h)), ((i % cols) * w, (i // cols) * h)); dr.text(((i % cols) * w + 6, (i // cols) * h + h - 16), os.path.basename(f)[2:-4], fill='yellow')
im.save(os.path.join(d, 'out', 'sheet.jpg'), quality=85); print(len(fs), 'frames ->', os.path.join(d, 'out', 'sheet.jpg'))
