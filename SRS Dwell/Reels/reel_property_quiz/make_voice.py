"""vo.mp3 -> vo_t.f32/.wav: pauses trimmed, guess beat before every answer, short rest after it (speed never changed). Also site/cues.js: script words with their real times."""
import numpy as np, subprocess, json, re, difflib, unicodedata, bisect
sr=44100;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','vo.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32)
w=441;n=len(x)//w;db=20*np.log10(np.sqrt((x[:n*w].reshape(n,w)**2).mean(1))+1e-9);R=[];i=0
while i<n:
    if db[i]<-38:
        j=i
        while j<n and db[j]<-38:j+=1
        if j-i>=14:R.append([i/100,j/100])
        i=j
    else:i+=1
ANS=[10.58,16.53,22.98,28.06,33.57,39.68,53.15,59.66,64.84,71.87]      # raw second where each answer starts
REST=[11.18,17.08,23.46,28.41,33.96,40.31,53.68,60.19,68.32,74.26]     # raw second where each answer (with its reason) ends
near=lambda v,L:min(abs(v-a) for a in L)<.03
out=[];mp=[];cur=0.;T=0.   # mp: (raw start, raw end, new start)
def put(a,b):
    global T
    s=x[int(a*sr):int(b*sr)].copy();f=int(.004*sr);s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f);out.append(s);mp.append((a,b,T));T+=len(s)/sr
def hush(d):
    global T
    s=np.zeros(int(d*sr),np.float32);out.append(s);T+=len(s)/sr
for a,b in R:
    g=.74 if near(b,ANS) else .46 if near(a,REST) else .22
    if a>84.3:put(cur,a+.12);cur=None;break
    if b-a<=g and g==.22:continue
    k=min(.07,(b-a)/2);put(cur,a+k);hush(max(.02,g-2*k));cur=b-k
v=np.concatenate(out);v.astype(np.float32).tofile('vo_t.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','vo_t.f32','-c:a','pcm_s16le','vo_t.wav'],check=True)
def new(t):
    for a,b,c in mp:
        if t<=b:return c+max(0,t-a)
    return T
# ---- script words on whisper's times, then snapped to the end of the pause in front
FIX={'10':'दहा','1.':'एक','2.':'दोन','पाथ्स,':'पाच','साथ,':'सात','साथ':'सात','नउ':'नऊ','OC':'ओसी','GST':'जीएसटी'}
W=[(FIX.get(q['word'].strip(),q['word'].strip()),q['start'],q['end']) for s in json.load(open('out/vo_raw_words.json'))['segments'] for q in s['words']]
S=re.sub(r'\[\w+\]','',re.search(r'## ElevenLabs.*?```\n(.*?)```',open('script.md',encoding='utf-8').read(),re.S)[1]).split()
V=str.maketrans({'ी':'ि','ू':'ु','ळ':'ल','ण':'न','ष':'श','ै':'े','ौ':'ो'});k=lambda t:re.sub(r'[^\u0905-\u0939\u093e-\u094c]','',unicodedata.normalize('NFC',{'OC.':'ओसी','OC':'ओसी','GST':'जीएसटी'}.get(t,t)).translate(V))
ca=[(c,i) for i,q in enumerate(S) for c in k(q)];cr=[(c,a+(b-a)*j/max(1,len(k(t)))) for t,a,b in W for j,c in enumerate(k(t))];m={}
for a,b,z in difflib.SequenceMatcher(None,[c for c,_ in ca],[c for c,_ in cr],autojunk=False).get_matching_blocks():
    for d in range(z):m[a+d]=b+d
ks=sorted(m)
def at(ci):
    p=bisect.bisect_right(ks,ci)-1
    if p<0:return cr[0][1]
    a=ks[p]
    if a==ci or p+1>=len(ks):return cr[m[a]][1]
    z=ks[p+1];return cr[m[a]][1]+(cr[m[z]][1]-cr[m[a]][1])*(ci-a)/(z-a)
first={}
for j,(_,i) in enumerate(ca):first.setdefault(i,j)
raw=[]
for i in range(len(S)):
    t=at(first[i])
    for a,b in R:
        if a-(.07 if S[i]=='का?' else .09)<=t<b:t=b
    raw.append(t)
for i in range(1,len(raw)):raw[i]=max(raw[i],raw[i-1]+.05)
WT=[round(new(t),2) for t in raw];SW=[re.sub(r'[^\u0900-\u097FA-Za-z0-9-]','',q) for q in S]
open('site/cues.js','w',encoding='utf-8').write('// made by make_voice.py: SW = script words, WT = second each word starts in vo_t.wav\nconst SW='+json.dumps(SW,ensure_ascii=False)+',WT='+json.dumps(WT)+f',VOLEN={T:.2f};\n'+"function Q(ph,after=-1){const p=ph.split(/\\s+/).map(w=>w.replace(/[^\\u0900-\\u097FA-Za-z0-9-]/g,'')).filter(Boolean);for(let i=0;i<=SW.length-p.length;i++){if(WT[i]<after)continue;if(p.every((w,k)=>SW[i+k]===w))return WT[i]}throw new Error('cue not found: '+ph)}\n")
print(round(T,2),len(S));print(' '.join(f'{q}[{t}]' for q,t in zip(S,WT)))
