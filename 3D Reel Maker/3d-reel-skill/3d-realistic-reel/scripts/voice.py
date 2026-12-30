"""Shot lengths from the voice. Each shot's "voice" text in story.json is one paragraph; the pauses in the recording show where a paragraph ends."""
import difflib,json,os,pathlib,re,subprocess,shutil,sys
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(f)],capture_output=True,text=True,check=True).stdout)
def pauses(f,db=-34,least=.16):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',str(f),'-af',f'silencedetect=noise={db}dB:d={least}','-f','null','-'],capture_output=True,text=True,encoding='utf-8',errors='ignore').stderr
    a=[float(x) for x in re.findall(r'silence_start: (-?[\d.]+)',o)]; b=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]; return [(max(0,x),y) for x,y in zip(a,b)]
_D=dict(zip('कखगघचछजझटठडढणतथदधनपफबभमयरलवशषसळंङञ','kkggccjjttddnttddnpfbbmyrlvssslnnn'))
def bones(t):
    """only the consonants, in Latin letters: 'दगड', 'dagad' and 'daqad' become almost the same"""
    t=''.join(_D.get(c,c) for c in t.lower()); return re.sub(r'[^bcdfgjklmnprstvy]','',t.replace('w','v').replace('q','k').replace('z','j').replace('x','ks'))
def model():
    """the best speech model that is already on this computer (small models hear Marathi and Hindi badly). Nothing yet: 'small' is fetched once, 480 MB. R3D_WHISPER=name forces one"""
    if os.environ.get('R3D_WHISPER'): return os.environ['R3D_WHISPER']
    hub=pathlib.Path(os.environ.get('HF_HUB_CACHE') or pathlib.Path(os.environ.get('HF_HOME') or pathlib.Path.home()/'.cache'/'huggingface')/'hub')
    for want in('large-v3-turbo','large-v3','medium','small'):
        for d in hub.glob('models--*faster-whisper-'+want):
            if list(d.glob('snapshots/*/model.bin')): return d.name[8:].replace('--','/')
    return 'small'
def words(f,lang,hint,P,D):
    """every word with its time. The recording goes in pieces of about 20 s, cut in pauses: in one long piece the model once left out 14 seconds"""
    try: from faster_whisper import WhisperModel
    except ImportError: print('faster-whisper is not installed: no word times, pauses only'); return []
    import numpy as np
    n=model(); print('listening with',n,'...',flush=True); A=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').astype('f4')/32768
    X=[0.]
    while D-X[-1]>24:
        c=[p for p in P if X[-1]+10<p[1]<X[-1]+22]; X.append(max(c,key=lambda p:p[1]-p[0])[1]-.08 if c else X[-1]+20)
    m=WhisperModel(n,device='cpu',compute_type='int8',cpu_threads=max(2,(os.cpu_count() or 4)//2)); L={'marathi':'mr','hindi':'hi','english':'en'}.get(lang.lower()); out=[]
    for a,b in zip(X,X[1:]+[D]): out+=[[round(w.start+a,2),round(w.end+a,2),w.word.strip()] for s in m.transcribe(A[int(a*16000):int(b*16000)],language=L,word_timestamps=True,initial_prompt=hint,condition_on_previous_text=False)[0] for w in s.words]
    return out
def alike(text,W,a,b):
    """0..1: do the words heard between a and b fit this text"""
    return difflib.SequenceMatcher(None,bones(text),bones(''.join(w[2] for w in W if a-.25<=(w[0]+w[1])/2<b-.25)),autojunk=False).ratio()
def fit(prj,vo):
    f=prj/'story.json'; s=json.loads(f.read_text('utf-8')); S=[x for x in s['shots'] if x.get('voice')]; (prj/'out').mkdir(exist_ok=True)
    if vo!=prj/'vo.mp3': shutil.copy(vo,prj/'vo.mp3')
    vo=prj/'vo.mp3'; D=dur(vo); P=[p for p in pauses(vo) if p[0]>.2 and p[1]<D-.1]; L=[len(re.sub(r'\s','',x['voice'])) for x in S]; n=len(S)
    W=words(vo,s.get('language',''),' '.join(x['voice'] for x in S)[:180],P,D) if '--nowords' not in sys.argv else []
    # choose n-1 pauses, in order: every part as long as its text says, and long pauses are better
    want=[D*sum(L[:i+1])/sum(L) for i in range(n-1)]; m=len(P); INF=1e9
    if m>=n-1 and n>1:
        X=[p[1] for p in P]; r=D/sum(L); bonus=lambda j:1.1*min(1.,P[j][1]-P[j][0]); memo={}
        def seg(i,a,b):                                   # how wrong is this length for this text, and do the heard words fit it
            c=abs(b-a-L[i]*r)/(.6+.12*L[i]*r)
            if not W or c>4: return c+(3 if W else 0)
            if (i,a,b) not in memo: memo[i,a,b]=6*(1-alike(S[i]['voice'],W,a,b))
            return .4*c+memo[i,a,b]
        # how wrong is this length for this text
        A=[[seg(0,0,X[j])-bonus(j) for j in range(m)]]; B=[[-1]*m]
        for i in range(1,n-1):
            a=[INF]*m; b=[-1]*m
            for j in range(i,m):
                k=min(range(i-1,j),key=lambda k:A[-1][k]+seg(i,X[k],X[j])); a[j]=A[-1][k]+seg(i,X[k],X[j])-bonus(j); b[j]=k
            A.append(a); B.append(b)
        j=min(range(m),key=lambda j:A[-1][j]+seg(n-1,X[j],D)); C=[]
        for i in range(n-2,-1,-1): C.append(P[j][1]-.12); j=B[i][j]
        C=C[::-1]
    else: C=want; print('few pauses found: lengths come from the text only, check them by ear')
    C=[0]+C+[D+1.2]
    for x,a,b in zip(S,C,C[1:]): x['secs']=round(round((b-a)*30)/30,4)
    s['voice_file']='vo.mp3'; dump(f,s); (prj/'out'/'words.json').write_text(json.dumps(W,ensure_ascii=False),'utf-8')
    bad=[]
    for x,a,b in zip(S,C,C[1:]):
        print(f"{x['id']}  {a:6.2f} - {b:6.2f}  {x['secs']:.2f} s  {x['voice'][:60]}"+('' if .9<=x['secs']<=8 else '   <- CHECK this length'))
        if W: print('       heard:',' '.join(w[2] for w in W if a-.15<=(w[0]+w[1])/2<b-.15))
        if W and (q:=alike(x['voice'],W,a,b))<.6: bad.append(x['id']); print(f'       ^ CHECK {x["id"]}: only {q*100:.0f} % of the text was heard here. Border wrong, words changed in the recording, or badly heard: listen to this place')
    print(f'voice {D:.1f} s, video {sum(x["secs"] for x in s["shots"]):.1f} s. Compare "heard" with the text; wrong border: change "secs" of the two shots by the same amount.'+(f' Listen to: {", ".join(bad)}' if bad else ''))
def dump(f,s):
    h={k:v for k,v in s.items() if k!='shots'}; f.write_text('{\n '+',\n '.join(f'{json.dumps(k)}:{json.dumps(v,ensure_ascii=False)}' for k,v in h.items())+',\n "shots":[\n  '+',\n  '.join(json.dumps(x,ensure_ascii=False) for x in s['shots'])+'\n ]\n}\n','utf-8')
