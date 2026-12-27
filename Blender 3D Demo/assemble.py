# python assemble.py <frames dir> <title dir> <out.mp4> shot1 shot2 ...   (24 fps, 1080x1920)
import subprocess, sys, os, glob
F, TT, out, shots = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
here = os.path.dirname(os.path.abspath(__file__)); inp = []; fc = []; cuts = []; t = 0
seq = [(f'{F}/{s}/%04d.png', len(glob.glob(f'{F}/{s}/*.png'))) for s in shots]+[(f'{TT}/t%04d.png', len(glob.glob(f'{TT}/*.png')))]
for i, (p, n) in enumerate(seq):
    inp += ['-framerate', '24', '-i', p]; d = n/24; cuts.append(round(t, 3)); t += d; last = i == len(seq)-1
    # white-gold flash on each cut, fade out at the end
    fx = 'fade=in:0:10:color=black' if i == 0 else 'fade=in:0:14:color=black' if last else 'fade=in:0:4:color=0xFFE2A0'
    if last: fx += f',fade=out:{n-14}:14'
    if i == len(seq)-2: fx += f',fade=out:{n-10}:10'
    vg = '' if last else ',vignette=PI/9,eq=gamma=1.12:saturation=1.05'
    fc.append(f'[{i}]scale=1080:1920:out_color_matrix=bt709:out_range=tv,setsar=1{vg},{fx},format=yuv420p[v{i}]')
fc.append(''.join(f'[v{i}]' for i in range(len(seq)))+f'concat=n={len(seq)}:v=1[v]')
wav = os.path.join(here, 'out', 'score.wav')
subprocess.run([sys.executable, os.path.join(here, 'sound.py'), wav, ','.join(map(str, cuts)), str(t)], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-i', wav, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', f'{len(seq)}:a', '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', '48000', '-c:v', 'h264_nvenc', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-preset', 'p7', '-rc', 'vbr', '-cq', '18', '-b:v', '0', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
print('cuts', cuts, 'total', round(t, 2))
