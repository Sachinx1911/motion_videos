"""raw_video/<NAME>.mp4 (Flow/Veo clips) -> site/a/v/<NAME>/0001.jpg ... at 24 fps, 1920x1080, Veo watermark removed.
usage: python tools/vframes.py A01 B02 ...   (no args = every clip in raw_video/ that has no frames yet)"""
import os, sys, glob, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
names = sys.argv[1:] or [os.path.basename(f)[:-4] for f in glob.glob(os.path.join(ROOT, 'raw_video', '*.mp4'))
                         if not os.path.isdir(os.path.join(ROOT, 'site', 'a', 'v', os.path.basename(f)[:-4]))]
for n in names:
    out = os.path.join(ROOT, 'site', 'a', 'v', n); os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(out, '*.jpg')): os.remove(f)
    # scale first, then cover the "Veo" mark (x1835-1905 y1025-1065) and the Gemini/Omni sparkle (centre ~1740,900) at 1080p
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(ROOT, 'raw_video', n + '.mp4'),
                    '-vf', 'fps=24,scale=1920:1080:flags=lanczos,delogo=x=1828:y=1018:w=86:h=54,delogo=x=1692:y=852:w=96:h=96', '-q:v', '3',
                    os.path.join(out, '%04d.jpg')], check=True)
    print(n, len(glob.glob(os.path.join(out, '*.jpg'))), 'frames')
