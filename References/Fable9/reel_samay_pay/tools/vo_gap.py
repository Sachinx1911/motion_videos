import os, glob, site, subprocess, sys
for sp in site.getsitepackages()+[site.getusersitepackages()]:
    for d in glob.glob(os.path.join(sp,'nvidia','*','bin')): os.add_dll_directory(d); os.environ['PATH']=d+';'+os.environ['PATH']
import numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cuda',compute_type='float16')
a0=float(sys.argv[1]);a1=float(sys.argv[2])
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a0),'-to',str(a1),'-i','voice.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
segs,_=m.transcribe(a,language='hi',word_timestamps=True,vad_filter=False)
print(' '.join(f'{a0+w.start:.1f}:{w.word.strip()}' for s in segs for w in s.words))
