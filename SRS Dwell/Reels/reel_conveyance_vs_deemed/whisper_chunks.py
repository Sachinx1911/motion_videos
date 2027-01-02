import os,sys,sysconfig,glob,json,subprocess,numpy as np
for d in glob.glob(os.path.join(sysconfig.get_paths()['purelib'],'nvidia','*','bin'))+glob.glob(os.path.join(os.environ.get('APPDATA',''),'Python','*','site-packages','nvidia','*','bin')):
    os.environ['PATH']=d+os.pathsep+os.environ['PATH']; os.add_dll_directory(d)
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cuda',compute_type='float16')
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','vo_t.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
sr=16000; D=len(a)/sr
# cut at the quietest 50 ms near every 11 s
cuts=[0]; 
while D-cuts[-1]>14:
    lo=cuts[-1]+8; c=np.arange(lo,lo+5,0.01); e=[np.abs(a[int(t*sr):int((t+.06)*sr)]).mean() for t in c]; cuts.append(float(c[int(np.argmin(e))])+.03)
cuts.append(D); W=[];L=[]
for s,e in zip(cuts,cuts[1:]):
    for g in m.transcribe(a[int(s*sr):int(e*sr)],language='mr',word_timestamps=True,beam_size=5,condition_on_previous_text=False)[0]:
        L.append(f'[{g.start+s:6.2f}-{g.end+s:6.2f}] {g.text.strip()}')
        W+=[{'w':w.word.strip(),'s':round(w.start+s,2),'e':round(w.end+s,2)} for w in g.words or []]
json.dump(W,open('cue_words.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
open('transcript.txt','w',encoding='utf-8').write('\n'.join(L)); print('\n'.join(L)); print(len(W),'words',[round(c,2) for c in cuts])
