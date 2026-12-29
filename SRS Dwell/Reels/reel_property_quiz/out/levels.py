# level of each part in the mix (dB, same gain): run after audio.py with the env copies
import numpy as np,json,os,subprocess
def mix(**e):
    subprocess.run(['python3','../tools/audio.py'],env={**os.environ,'END':'84.5',**e},stdout=subprocess.DEVNULL);return np.fromfile('out/mix.f32','f4').reshape(-1,2)[:,0].astype(float)
full=mix();nofx=mix(FXG='0');nomu=mix(BED='0');mix()
db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1);sr=44100
M=json.load(open('out/marks.json'));fx=full-nofx;mu=full-nomu
sp=np.abs(nofx)>.02;print('voice',db(nofx[sp]),'music',db(mu),'fx all',db(fx))
for a in M['a']:
    i=int(a*sr);j=i+int(.45*sr);w=i-int(1.2*sr);print(f'{a:6.2f} tudung {db(fx[i:j])} voice there {db(nofx[i:j])} ticks peak {round(20*np.log10(np.abs(fx[w:i-900]).max()+1e-9),1)}')
