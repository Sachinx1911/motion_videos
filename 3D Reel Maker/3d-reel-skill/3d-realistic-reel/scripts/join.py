"""pictures + words + sound + voice -> video. And the final check."""
import json,subprocess,re,os,pathlib
import web,sound,fx
def ff(a): subprocess.run(['ffmpeg','-v','error','-y']+[str(x) for x in a],check=True)
def make(prj,s,mode,step,lim,name):
    out=prj/'out'; FR=out/mode; W=out/'words'; F=[]; S=[]; t=0
    for x in s['shots']:
        if lim is not None and t>=lim: break
        n=int(round(x['secs']*30)); fr=[FR/x['id']/f'{i:04d}.jpg' for i in range(0,n,step)]
        if lim is not None: fr=fr[:max(0,int((lim-t)*30/step))]
        F+=fr; t+=n/30; S.append(x)
    miss=[p for p in F if not p.exists()]
    if miss: raise SystemExit(f'{len(miss)} pictures are missing, first: {miss[0]}\nRun reel.py {mode} again: it draws only what is missing')
    F=fx.apply(prj,s,S,mode,step,F); mk=FR/'marks.json'; T=web.words(S,step,json.loads(mk.read_text()) if mk.exists() else {},W)[:len(F)]; sec=len(F)*step/30; sound.make(s,out/'sound.wav',S)
    for nm,L in(('_a.txt',F),('_b.txt',T)): (out/nm).write_text(''.join("file '"+p.as_posix().replace("'","'\\''")+"'\n" for p in L),'utf-8')
    r=30//step; vo=prj/s.get('voice_file','vo.mp3'); v=vo.exists(); f=out/f'{name}.mp4'; q=('17','medium') if mode=='final' else ('22','veryfast')
    au='[2:a]volume=.32[m];[3:a]acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,apad[v0];[m][v0]amix=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[s]' if v else '[2:a]loudnorm=I=-16:TP=-1.5[s]'
    ff(['-reinit_filter','0','-r',r,'-f','concat','-safe','0','-i',out/'_a.txt','-reinit_filter','0','-r',r,'-f','concat','-safe','0','-i',out/'_b.txt','-i',out/'sound.wav']+(['-i',vo] if v else [])+['-filter_complex',f'[0:v]setpts=N/{r}/TB,scale=1080:1920:flags=lanczos{",unsharp=5:5:.5" if mode!="final" else ""},format=rgb24[p];[1:v]setpts=N/{r}/TB,format=rgba[q];[p][q]overlay=format=rgb,fps=30,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v];{au}','-map','[v]','-map','[s]','-t',f'{sec:.3f}','-c:v','libx264','-crf',q[0],'-preset',q[1],'-maxrate','16M','-bufsize','32M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',f])
    g=float(subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',str(f)],capture_output=True,text=True,check=True).stdout.split(',')[0])
    if abs(g-sec)>.2: raise SystemExit(f'FAULT: the picture track is {g:.1f} s, the film should be {sec:.1f} s. ffmpeg stopped at a picture that is different from the others (size, kind)')
    print(f,f'{f.stat().st_size/1e6:.1f} MB, {sec:.1f} s','' if v else '(no vo.mp3 yet: only sound effects and music)')
def jumps(f,cuts=()):
    """finds single pictures that do not belong: a flash, a thing that jumps or is missing for one picture. The picture is judged in 16 x 9 fields, so small places are found too. cuts = seconds where a new shot starts"""
    import numpy as np; b=subprocess.run(['ffmpeg','-v','error','-i',str(f),'-vf','scale=72:128:flags=area','-f','rawvideo','-pix_fmt','gray','-'],capture_output=True,check=True).stdout; A=np.frombuffer(b,'u1').reshape(-1,128,72).astype('f4'); dif=lambda x,y:np.abs(x-y).reshape(-1,16,8,9,8).mean((2,4)).reshape(-1,144); d=dif(A[1:],A[:-1]); m=d.mean(1); k=30
    if min(np.median(m[::2]),np.median(m[1::2]))<.25*max(np.median(m[::2]),np.median(m[1::2])): A=A[::2]; d=dif(A[1:],A[:-1]); k=15      # a rough video shows every picture twice
    n=len(A); C=[c*k for c in cuts]; bad=[]
    for i in range(2,n-2):
        if any(abs(i-c)<=2.5 for c in C): continue
        gone=dif(A[i+1:i+2],A[i-1:i])[0]; one=np.minimum(d[i-1],d[i]); near=np.median(np.concatenate([d[max(0,i-7):i-1],d[i+1:i+7]]),0)
        if ((one>9)&(one>2.2*gone)&(one>3*near)).sum()>=2: bad.append(f'{i/k:.2f}')
    return bad
def holes(f,cuts=()):
    """parts that turn pure black for some pictures and come back (a fault of long renders: thin fins, leaves, cloth). Returns [(from,to)] in seconds"""
    import numpy as np; b=subprocess.run(['ffmpeg','-v','error','-i',str(f),'-vf','fps=15,scale=180:320:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout; A=np.frombuffer(b,'u1').reshape(-1,320,180,3); c=(A.max(3)<10).sum((1,2)).astype(int); E=sorted({0,len(A)}|{min(len(A),int(round(x*15))) for x in cuts}); out=[]
    for a,z in zip(E,E[1:]):
        q=c[a:z]
        if z-a<6 or (base:=np.percentile(q,20))>60: continue                                      # a dark shot has black places anyway
        on=q>base+9; i=0
        while i<len(q):
            if on[i]:
                j=i
                while j<len(q) and on[j]: j+=1
                if i>0 and j<len(q) and j-i<=12 and q[i]-q[i-1]>7 and q[j-1]-q[j]>7: out.append((round((a+i)/15,2),round((a+j)/15,2)))      # comes and goes suddenly
                i=j
            i+=1
    return out
def check(f,out,cuts=()):
    p=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(f)],capture_output=True,text=True,check=True).stdout); v=[s for s in p['streams'] if s['codec_type']=='video'][0]; a=[s for s in p['streams'] if s['codec_type']=='audio']; D=float(p['format']['duration'])
    e=subprocess.run(['ffmpeg','-hide_banner','-i',str(f),'-vf','blackdetect=d=0.1:pix_th=0.06,freezedetect=n=-60dB:d=0.6','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True,encoding='utf-8',errors='ignore').stderr
    L=re.findall(r'I:\s+(-?[\d.]+) LUFS',e); pk=re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e); B=re.findall(r'black_start:([\d.]+)',e); Z=re.findall(r'freeze_start: ([\d.]+)',e); ok=lambda c:'ok   ' if c else 'CHECK'
    print(ok((v['width'],v['height'])==(1080,1920)),'size',v['width'],'x',v['height']); print(ok(v['r_frame_rate']=='30/1'),'pictures a second',v['r_frame_rate']); print(ok(15<=D<=90),f'length {D:.1f} s'); V=float(v.get('duration',D)); print(ok(abs(V-D)<.3),f'picture and sound equally long ({V:.1f} and {D:.1f} s)'); print(ok(bool(a)),'sound track'); print(ok(L and -17<=float(L[-1])<=-12),'loudness',L[-1] if L else '?','LUFS, peak',pk[-1] if pk else '?'); print(ok(not B),'black parts',B or 'none'); print(ok(not Z),'pictures that stand still at',Z or 'none')
    J=jumps(f,cuts); print('look ' if J else 'ok   ','something is different for one picture at second',(', '.join(J[:15]) or 'none'),'(often only a white road line or a quick foot: look at these places, a flash or a missing thing is a fault)' if J else '')
    H=holes(f,cuts); print('look ' if H else 'ok   ','a place turns black for a moment at second',', '.join(f'{a}-{b}' for a,b in H[:10]) or 'none',"(flash or passage on purpose? else: 'redo' the shot; again there: give the thin thing a thickness, modifier SOLIDIFY)" if H else '')
    ff(['-i',f,'-vf',f'fps={28/D:.4f},scale=200:-1,tile=7x4','-frames:v','1','-q:v','3',out/'sheet.jpg']); print('sheet of 28 pictures:',out/'sheet.jpg')
