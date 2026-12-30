"""One command for everything. python reel.py <command> ...
setup     doctor                    what computer is this, what is missing
          textures [names]          download the photo textures
          gpu                       does Blender see the card, how fast is it
project   new FOLDER                empty project: story.json, scene.py, STATUS.md
          example FOLDER            copy of the finished truck reel, to look at or to try
          voice FOLDER vo.mp3       set the length of every shot from the voice
storyboard board FOLDER [--shots 03,05]     one real picture a shot + sheet out/storyboard.jpg
          one FOLDER 03:0.5 [--full] [--clay]   a single picture: shot 03, half way. clay = plain grey, to judge shape and light
          turn FOLDER NAME          one thing of scene.py alone, from six sides: out/turn_NAME.jpg
          lamps FOLDER 03:0.5       the same picture once with every lamp alone: which lamp makes that spot
          angles FOLDER NAME [03:0.5]   one thing from 14 camera places, to choose from: out/angles_NAME.jpg
          camera FOLDER [--shots ..]    looks for camera faults in every shot and cut, without drawing the film: out/camera.jpg
          touch FOLDER              things that must not run into each other
video     rough FOLDER [--shots ..] small quick video with voice, words and sound: out/rough.mp4
          time FOLDER               how long will the final take here (draws a few final pictures, they are kept)
          first FOLDER [10]         the first 10 seconds in final quality: out/first.mp4
          final FOLDER [--shots ..] everything, 1080x1920, 30 pictures a second: out/final.mp4. After a stop: same command again, it continues
          redo FOLDER 03,05         forget the pictures of these shots (after a change)
          join FOLDER rough|final   only words, sound, effects, passages and joining again
          check FOLDER [file]       length, size, loudness, black or frozen parts, sheet of pictures
          judge FOLDER [file]       light, sound and pace: dark, flat, burnt, silent hits, dead seconds, shots that look alike
          cover FOLDER 01:0.5 "TEXT [yellow]"    cover picture 1080x1920"""
import sys,os,re,json,pathlib,subprocess,shutil,time
H=pathlib.Path(__file__).resolve().parent; K=H.parent; sys.path.insert(0,str(H)); sys.dont_write_bytecode=True
import doctor
FPS=30; Q=dict(board=(540,960,24,False,1),rough=(540,960,14,True,2),final=(1080,1920,32,True,1))      # width, height, samples, blur, every n-th picture
MJ=doctor.HOME/'machine.json'
def machine():
    if not MJ.exists(): doctor.look()
    return json.loads(MJ.read_text('utf-8'))
def opt(a,d=None): return sys.argv[sys.argv.index(a)+1] if a in sys.argv else d
def die(m): print(m); sys.exit(1)
def story(p):
    f=p/'story.json'; f.exists() or die(f'{f} not found'); s=json.loads(f.read_text('utf-8')); ids=[x['id'] for x in s['shots']]; len(ids)==len(set(ids)) or die('two shots have the same id'); return s
def nfr(s): return int(round(float(s['secs'])*FPS))
def blender(script,args,log=None):
    m=machine(); b=m.get('blender') or doctor.look().get('blender') or die('Blender not found. Run: reel.py doctor'); e=dict(os.environ,PYTHONUNBUFFERED='1',PYTHONIOENCODING='utf-8',PYTHONDONTWRITEBYTECODE='1')
    v=m.get('vram_gb') or (3 if m.get('os')=='mac' and 0<(m.get('ram_gb') or 0)<=8 else None)
    if v and v<3.5 and 'R3D_TEXLIMIT' not in e: e['R3D_TEXLIMIT']='1024'
    if v and v<2.5: e['R3D_TEXLIMIT']='512'
    if sys.platform=='win32':
        import ctypes; ctypes.windll.kernel32.SetThreadExecutionState(0x80000001)      # do not sleep while drawing
    p=subprocess.Popen((['caffeinate','-i'] if sys.platform=='darwin' else [])+[b,'-b','--factory-startup','--python-exit-code','3','-P',str(K/'lib'/script),'--']+[str(a) for a in args],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf-8',errors='ignore',env=e); L=[]
    for l in p.stdout:
        l=l.rstrip(); L.append(l)
        if l and not any(q in l for q in('Fra:','Saved:','| Time','Blender quit','Deprecat','use_nodes','HIPEW')) and not l.startswith(('Time:','Blender ','  ')) or 'Error' in l: print(l,flush=True)
    if p.wait(): print('\n'.join(L[-25:])); die('Blender stopped with an error (above)')
    return L
def render(prj,mode,jobs,out,q=None,times=None,clay=False):
    w,h,s,b,_=q or Q[mode]; out.mkdir(parents=True,exist_ok=True); s=int(opt('--spp',s)); blender('run.py',[prj,mode,json.dumps(dict(w=w,h=h,spp=s,blur=b,out=str(out),jobs=jobs,times=str(times) if times else None,clay=clay))])
def pickshots(s):
    o=opt('--shots'); return [x for x in s['shots'] if not o or x['id'] in o.split(',')]
def stamp(prj,out):      # the final pictures belong to one version of scene.py
    f=out/'version.txt'; import hashlib; v=hashlib.md5((prj/'scene.py').read_bytes()+json.dumps([x.get('camera') for x in story(prj)['shots'] if x.get('camera')]).encode()).hexdigest()[:10]
    if f.exists() and f.read_text()!=v: print('NOTE: scene.py or a camera in story.json was changed after some of these pictures were made. Shots that changed: reel.py redo FOLDER 03,05')
    out.mkdir(parents=True,exist_ok=True); f.write_text(v)
def main():
    if len(sys.argv)<2 or sys.argv[1] in('-h','--help','help'): print(__doc__); return
    c=sys.argv[1]
    if c=='doctor': sys.exit(subprocess.call([sys.executable,str(H/'doctor.py')]+sys.argv[2:]))
    if c=='textures': sys.exit(subprocess.call([sys.executable,str(H/'getph.py')]+sys.argv[2:]))
    if c=='gpu':
        d=doctor.look(); print('The first start can take 2 to 10 minutes: Blender prepares itself for this card. Only once.',flush=True); L=blender('gputest.py',[doctor.HOME/'gputest']); r=json.loads([l for l in L if l.startswith('GPUTEST ')][-1][8:]); d['gpu_test']=r; d['backend']=r['backend']; MJ.write_text(json.dumps(d,ensure_ascii=False,indent=1),'utf-8')
        print(f"\nBlender {r['blender']} draws with {r['backend']}: "+', '.join(x['name'] for x in r['devices'] if x['type']==r['backend'])+f"\ntest picture 1080x1920: {r['secs']} s"+('\nSLOW: the processor is drawing, no card was found. See references/gpu.md' if r['backend']=='CPU' else '')); return
    len(sys.argv)>2 or die(__doc__); prj=pathlib.Path(sys.argv[2]).expanduser().resolve(); out=prj/'out'
    if c in('new','example'):
        prj.exists() and any(prj.iterdir()) and die(f'{prj} is not empty'); shutil.copytree(K/('template' if c=='new' else 'example/ghat'),prj,dirs_exist_ok=True)
        if not (prj/'STATUS.md').exists(): shutil.copy(K/'template'/'STATUS.md',prj)
        print('made',prj); return
    s=story(prj); S=s['shots']
    if c=='voice':
        import voice; voice.fit(prj,pathlib.Path(sys.argv[3]).expanduser().resolve()); return
    if c=='touch': blender('run.py',[prj,'touch',json.dumps(dict(w=540,h=960,spp=1,blur=False))]); return
    if c=='board':
        import web; J=[(x['id'],[int(nfr(x)*float(x.get('still',.5)))],x['id']+'.jpg') for x in pickshots(s)]; render(prj,'board',J,out/'board'); web.board(prj,s); return
    if c in('angles','camera'):
        import web; d=out/('_look_'+c); shutil.rmtree(d,ignore_errors=True)
        if c=='angles':
            a=sys.argv[3]; n,k=(sys.argv[4] if len(sys.argv)>4 else S[0]['id']+':0.5').split(':'); x=[y for y in S if y['id']==n] or die('no shot '+n); blender('run.py',[prj,c,json.dumps(dict(w=540,h=960,spp=16,blur=False,out=str(d),name=a,shot=n,at=nfr(x[0])*float(k)/FPS))]); web.sheet(d,json.loads((d/'names.json').read_text('utf-8')),out/f"angles_{re.sub(r'[^A-Za-z0-9]+','_',a)}.jpg",7)
        else: blender('run.py',[prj,c,json.dumps(dict(w=540,h=960,spp=10,blur=False,out=str(d),shots=[x['id'] for x in pickshots(s)],pictures='--fast' not in sys.argv))]); web.camera(d,s,out/'camera.jpg')
        return
    if c in('turn','lamps'):
        d=out/('_look_'+c); shutil.rmtree(d,ignore_errors=True); a=sys.argv[3]; o=dict(w=480,h=480,spp=20,blur=False,out=str(d))
        if c=='turn': o['name']=a
        else: n,k=a.split(':'); x=[y for y in S if y['id']==n] or die('no shot '+n); o.update(shot=n,at=nfr(x[0])*float(k)/FPS)
        blender('run.py',[prj,c,json.dumps(o)]); k=len(list(d.glob('*.jpg'))); f=out/f"{c}_{re.sub(r'[^A-Za-z0-9.]+','_',a)}.jpg"; subprocess.run(['ffmpeg','-v','error','-y','-i',str(d/'%02d.jpg'),'-vf',f'scale=360:-1,tile=6x{-(-k//6)}:padding=6:color=white','-frames:v','1','-q:v','3',str(f)],check=True); print(f); return
    if c=='one':
        n,a=sys.argv[3].split(':'); x=[y for y in S if y['id']==n] or die('no shot '+n); q=Q['final'] if '--full' in sys.argv else Q['board']; render(prj,'board',[(n,[min(nfr(x[0])-1,int(nfr(x[0])*float(a)))],f'{n}_{a}.jpg')],out/'one',(*q[:3],'--clay' not in sys.argv,1),clay='--clay' in sys.argv); print(out/'one'/f'{n}_{a}.jpg'); return
    if c=='time':
        P=S[::max(1,len(S)//5)][:5]; f=out/'time.json'; stamp(prj,out/'final'); todo=[]
        for x in P:
            i=[k for k in range(nfr(x)//2,nfr(x)) if not (out/'final'/x['id']/f'{k:04d}.jpg').exists()][:2]; todo.append((x['id'],i))
        render(prj,'final',[(a,b,None) for a,b in todo if b],out/'final',times=f); T=json.loads(f.read_text()); T or die('all pictures are already there'); a=sum(T.values())/len(T); N=sum(nfr(x) for x in S); have=len(list((out/'final').glob('*/????.jpg'))); left=(N-have)*a
        print('seconds a picture:',{k:round(v,1) for k,v in T.items()},f'\nmiddle {a:.1f} s, {N-have} of {N} pictures left: about {left/3600:.1f} hours ({left/60:.0f} minutes)'); return
    if c in('rough','final','first'):
        m='rough' if c=='rough' else 'final'; st=Q[m][4]; J=[]; t=0; lim=float(sys.argv[3]) if c=='first' and len(sys.argv)>3 and sys.argv[3][0].isdigit() else 10 if c=='first' else 1e9
        import fx
        for x in (S if c=='first' else pickshots(s)):
            n=nfr(x) if t+nfr(x)/FPS<=lim else int((lim-t)*FPS); t+=nfr(x)/FPS
            if n>0: J.append((x['id'],list(range(0,n+(fx.tail(x,x is S[-1]) if n==nfr(x) else 0),st)),None))
        if m=='final': stamp(prj,out/m)
        render(prj,m,J,out/m); import join; join.make(prj,s,m,st,None if c!='first' else lim,name=c); return
    if c=='redo':
        for n in sys.argv[3].split(','):
            for m in('rough','final'):
                d=out/m/n
                if d.exists(): shutil.rmtree(d); print('cleared',m,n)
        return
    if c=='join': import join; m=sys.argv[3]; join.make(prj,s,m,Q[m][4],None,name=m); return
    if c=='check': import join; f=pathlib.Path(sys.argv[3]).expanduser() if len(sys.argv)>3 else out/'final.mp4'; f=next((x for x in(f,prj/f,out/f) if x.exists()),None) or die(f'{f} not found'); join.check(f,out,[sum(float(y['secs']) for y in S[:i]) for i in range(1,len(S))]); return
    if c=='judge': import judge; F=[pathlib.Path(sys.argv[3]).expanduser()] if len(sys.argv)>3 else [out/'final.mp4',out/'rough.mp4']; f=next((y for x in F for y in(x,prj/x,out/x) if y.exists()),None); f or print('no video yet: only the plan is read'); judge.judge(f,S,s.get('music')!='none'); return
    if c=='cover':
        n,a=sys.argv[3].split(':'); x=[y for y in S if y['id']==n][0]; i=int(nfr(x)*float(a)); f=out/'one'/f'{n}_cover.jpg'; render(prj,'board',[(n,[i],f.name)],out/'one',(1080,1920,48,False,1)); import web; web.cover(f,sys.argv[4],out/'cover.jpg'); return
    die('unknown command '+c)
if __name__=='__main__':
    for x in(sys.stdout,sys.stderr):
        try: x.reconfigure(encoding='utf-8')
        except Exception: pass
    main()
