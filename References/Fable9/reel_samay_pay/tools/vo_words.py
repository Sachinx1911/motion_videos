import os, glob, site, json, subprocess, sys
for sp in site.getsitepackages()+[site.getusersitepackages()]:
    for d in glob.glob(os.path.join(sp,'nvidia','*','bin')): os.add_dll_directory(d); os.environ['PATH']=d+';'+os.environ['PATH']
import numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cuda',compute_type='float16')
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','voice.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
segs,_=m.transcribe(a,language='hi',word_timestamps=True,beam_size=5,initial_prompt=open('vo_script.md',encoding='utf-8').read().split('```')[1][:600])
W=[]
for s in segs:
    for w in s.words: W.append([round(w.start,2),round(w.end,2),w.word.strip()])
json.dump(W,open('out/vo_words.json','w',encoding='utf-8'),ensure_ascii=False)
print(' '.join(f'{w[0]:.1f}:{w[2]}' for w in W))
