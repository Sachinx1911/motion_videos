"""Join the rendered chapters into the final video + print YouTube chapter timestamps.  python3 YouTube/Redevelopment/tools/join.py
Needs v1/reel_chNN/out/V1_chNN.mp4 for every chapter 0-10 (tools/render_chapter.py). Output: out/SRS_Dwell_Redevelopment_V1.mp4 (1920x1080) and out/chapters.txt."""
import os, re, glob, subprocess
RD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); out = os.path.join(RD, 'out'); os.makedirs(out, exist_ok=True)
fs = [os.path.join(RD, 'v1', f'reel_ch{n:02d}', 'out', f'V1_ch{n:02d}.mp4') for n in range(11)]
miss = [os.path.basename(f) for f in fs if not os.path.exists(f)]
if miss: raise SystemExit('missing: ' + ', '.join(miss))
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
open(os.path.join(out, 'list.txt'), 'w').write(''.join(f"file '{f}'\n" for f in fs))
name = 'SRS_Dwell_Redevelopment_V1.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', name], cwd=out, check=True)
md = open(os.path.join(RD, 'V1_SCRIPT.md'), encoding='utf-8').read(); titles = dict((int(a), b.strip()) for a, b in re.findall(r'### Ch (\d+) · ([^·\n]*)', md))
t = 0; lines = []
for n, f in enumerate(fs): lines.append(f'{int(t // 60)}:{int(t % 60):02d} {titles.get(n, "")}'); t += dur(f)
open(os.path.join(out, 'chapters.txt'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
r = subprocess.run(['ffmpeg', '-i', name, '-af', 'ebur128', '-f', 'null', '-'], cwd=out, capture_output=True, text=True).stderr
wh = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', name], cwd=out, capture_output=True, text=True).stdout.strip()
print(name, wh, f'{dur(os.path.join(out, name)) / 60:.2f} min', re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1], 'LUFS', round(os.path.getsize(os.path.join(out, name)) / 1e6, 1), 'MB')
