import mlx_whisper, json, numpy as np, subprocess
sr=16000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','vo_t.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
T=len(x)/sr; words=[]; step=15; L=20; t=0
while t<T:
    seg=x[int(t*sr):int(min(T,t+L)*sr)]
    r=mlx_whisper.transcribe(seg,path_or_hf_repo='mlx-community/whisper-large-v3-turbo',language='mr',word_timestamps=True)
    lo = 0 if t==0 else 2.5; hi = L-2.5 if t+L<T else 1e9
    for s in r['segments']:
        for w in s.get('words',[]):
            if lo<=w['start']<hi: words.append({'w':w['word'].strip(),'s':round(w['start']+t,2),'e':round(w['end']+t,2)})
    t+=step
json.dump(words,open('cue_words.json','w'),ensure_ascii=False,indent=0)
print(' '.join(f"{w['s']:.1f}:{w['w']}" for w in words))
