import wave,numpy as np
from faster_whisper import WhisperModel
w=wave.open('vo16.wav'); a=np.frombuffer(w.readframes(w.getnframes()),'i2').astype('f4')/32768
m=WhisperModel('base',device='cpu',compute_type='int8',cpu_threads=6)
for s in m.transcribe(a,language='mr',word_timestamps=True,beam_size=1)[0]: print(f'{s.start:.2f}-{s.end:.2f}',' '.join(f'{x.word.strip()}@{x.start:.2f}' for x in s.words))
