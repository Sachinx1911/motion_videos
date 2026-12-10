"""Which H.264 encoder ffmpeg uses for clips and the final video.

ENCODER env var (set by the SRS autopilot dashboard "Render" setting, or by hand):
  unset / libx264 = CPU (default, same as always)
  nvenc = NVIDIA GPU, amf = AMD GPU, qsv = Intel GPU, videotoolbox = Mac hardware encoder
  auto  = first GPU encoder that really works on this machine, else CPU
GPU=1 also turns on GPU rasterisation in the headless Chromium that draws the frames (render.py)."""
import functools, os, subprocess, sys

GPU_ORDER = ['nvenc', 'amf', 'qsv'] if sys.platform == 'win32' else ['videotoolbox'] if sys.platform == 'darwin' else ['nvenc', 'qsv']
CODEC = {'libx264': 'libx264', 'nvenc': 'h264_nvenc', 'amf': 'h264_amf', 'qsv': 'h264_qsv', 'videotoolbox': 'h264_videotoolbox'}


@functools.lru_cache(None)
def works(name):
    """listed in ffmpeg AND a tiny test encode succeeds (nvenc is compiled into most builds even without an NVIDIA card)"""
    if name == 'libx264': return True
    try:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'lavfi', '-i', 'color=s=320x240:d=0.2', '-c:v', CODEC[name], '-f', 'null', '-'],
                           capture_output=True, timeout=30)
        return r.returncode == 0
    except Exception: return False


def available(): return [n for n in ['libx264'] + GPU_ORDER if works(n)]


def pick():
    e = (os.environ.get('ENCODER') or 'libx264').lower()
    if e == 'auto': return next((n for n in GPU_ORDER if works(n)), 'libx264')
    return e if e in CODEC and works(e) else 'libx264'


def clip_args(e=None):
    """near-lossless intermediate clips (they get re-encoded at the end)"""
    e = e or pick()
    return {'libx264': ['-c:v', 'libx264', '-preset', 'medium', '-crf', '17'],
            'nvenc': ['-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', '17', '-b:v', '0'],
            'amf': ['-c:v', 'h264_amf', '-quality', 'quality', '-rc', 'cqp', '-qp_i', '17', '-qp_p', '17'],
            'qsv': ['-c:v', 'h264_qsv', '-preset', 'slow', '-global_quality', '17'],
            'videotoolbox': ['-c:v', 'h264_videotoolbox', '-b:v', '30M']}[e] + ['-pix_fmt', 'yuv420p']


def final_args(br, e=None):
    """one-pass GPU encode at the target bitrate (libx264 keeps its 2-pass path in studio.py)"""
    e = e or pick(); k = int(br.rstrip('k')); mx, buf = f'{int(k * 1.5)}k', f'{k * 2}k'
    return {'nvenc': ['-c:v', 'h264_nvenc', '-preset', 'p7', '-tune', 'hq', '-rc', 'vbr', '-multipass', 'fullres', '-b:v', br, '-maxrate', mx, '-bufsize', buf],
            'amf': ['-c:v', 'h264_amf', '-quality', 'quality', '-rc', 'vbr_peak', '-b:v', br, '-maxrate', mx, '-bufsize', buf],
            'qsv': ['-c:v', 'h264_qsv', '-preset', 'veryslow', '-b:v', br, '-maxrate', mx, '-bufsize', buf],
            'videotoolbox': ['-c:v', 'h264_videotoolbox', '-b:v', br, '-maxrate', mx, '-bufsize', buf]}[e]


if __name__ == '__main__':
    print('available:', available(), '| picked:', pick())
