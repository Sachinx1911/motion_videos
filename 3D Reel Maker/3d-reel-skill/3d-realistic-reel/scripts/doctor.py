"""What computer is this, and what is still missing? Only looks, installs nothing. Plain Python, no packages needed.
python doctor.py          list for people
python doctor.py --json   same as JSON. Also saved in ~/.3d-reel/machine.json"""
import sys,os,re,json,glob,shutil,platform,subprocess,importlib.util,pathlib
HOME=pathlib.Path(os.environ.get('R3D_HOME') or pathlib.Path.home()/'.3d-reel'); MIN_BLENDER=(5,0); GOOD_BLENDER='5.3'
OS={'Darwin':'mac','Windows':'windows'}.get(platform.system(),'linux')
def run(a,t=25):
    try: return subprocess.run(a,capture_output=True,text=True,encoding='utf-8',errors='ignore',timeout=t).stdout.strip()
    except Exception: return ''
def ps(c): return run(['powershell','-NoProfile','-Command',c],40)
def num(x):
    try: return float(x)
    except Exception: return None
def gpus():
    G=[]
    for l in run(['nvidia-smi','--query-gpu=name,memory.total,memory.free,driver_version','--format=csv,noheader,nounits']).splitlines():
        p=[q.strip() for q in l.split(',')]
        if len(p)==4 and num(p[1]): G.append(dict(name=p[0],maker='nvidia',vram_gb=round(float(p[1])/1024,1),free_gb=round((num(p[2]) or 0)/1024,1),driver=p[3]))
    if OS=='mac':
        o=run(['system_profiler','SPDisplaysDataType'],60); n=re.search(r'Chipset Model: (.+)',o); k=re.search(r'Total Number of Cores: (\d+)',o)
        if n: G.append(dict(name=n[1].strip(),maker='apple' if 'Apple' in n[1] else 'other',cores=int(k[1]) if k else None,vram_gb=None,driver='part of macOS'))
    elif OS=='windows':
        # AdapterRAM stops at 4 GB, the registry has the real size
        o=ps("Get-ItemProperty 'HKLM:\\SYSTEM\\ControlSet001\\Control\\Class\\{4d36e968-e325-11ce-bfc1-08002be10318}\\0*' -ErrorAction SilentlyContinue | ForEach-Object { \"$($_.DriverDesc)|$($_.'HardwareInformation.qwMemorySize')|$($_.DriverVersion)\" }")
        for l in o.splitlines():
            p=l.split('|')
            if len(p)<3 or not p[0] or any(p[0]==g['name'] or g['name'] in p[0] for g in G) or re.search('Basic|Remote|Virtual|Meta|Parsec',p[0]): continue
            m='nvidia' if 'NVIDIA' in p[0] else 'amd' if re.search('AMD|Radeon',p[0]) else 'intel' if 'Intel' in p[0] else 'other'; G.append(dict(name=p[0],maker=m,vram_gb=round(float(p[1])/2**30,1) if num(p[1]) else None,driver=p[2]))
    else:
        for l in run(['lspci']).splitlines():
            if re.search('VGA|3D controller',l) and not (G and 'NVIDIA' in l): G.append(dict(name=l.split(': ',1)[-1],maker='nvidia' if 'NVIDIA' in l else 'amd' if 'AMD' in l else 'intel' if 'Intel' in l else 'other',vram_gb=None,driver=None))
    return G
def judge(g):
    """(backend, verdict, advice). From the Blender 5.3 manual, page GPU Rendering"""
    n,m,v=g['name'],g['maker'],g.get('vram_gb')
    if m=='apple': return 'METAL','good','Apple Silicon: works, no driver to install.'
    if m=='nvidia':
        d=num((g.get('driver') or '0').split('.')[0]) or 0; b='OPTIX' if d>=575 else 'CUDA'; w='' if d>=575 else 'Driver is old: OptiX needs 575 or newer. Update the driver first. '
        if v and v<3.5: return b,'weak',w+'Little graphics memory: use smaller textures (reel.py does it by itself), final may fall back to system memory and be slow.'
        return b,'good',w or 'NVIDIA card: works.'
    if m=='amd':
        if re.search(r'RX\s*(5|6|7|9)\d{3}|W[67]\d{3}|[6-8]\d0M\b',n): return 'HIP','good','AMD RDNA card: driver 24.9.1 or newer needed.'
        if 'Graphics' in n and not re.search('Vega|R[3579] ',n): return 'HIP','check','Graphics built in to the AMD processor: works only if it is RDNA (Ryzen 6000 or newer). reel.py gpu will show it.'
        return 'CPU','weak','This AMD card is probably older than RX 5000, Blender 5.3 cannot render on it. Check the model on the web.'
    if m=='intel': return ('ONEAPI','good','Intel Arc: driver 101.5518 or newer needed.') if re.search(r'Arc.*\b[AB]\d{3}',n) else ('CPU','weak','Built-in Intel graphics: Blender renders on the processor, very slow.')
    return 'CPU','weak','No supported card found: Blender renders on the processor, very slow.'
def blenders():
    c=[os.environ.get('BLENDER'),shutil.which('blender')]+glob.glob('/Applications/Blender*.app/Contents/MacOS/Blender')+glob.glob(str(pathlib.Path.home()/'Applications/Blender*.app/Contents/MacOS/Blender'))
    for r in(os.environ.get('ProgramFiles'),os.environ.get('LOCALAPPDATA','')+'/Programs'): c+=glob.glob(f'{r}/Blender Foundation/Blender*/blender.exe') if r else []
    c+=glob.glob('/opt/blender*/blender')+glob.glob(str(pathlib.Path.home()/'blender*/blender'))+glob.glob('/snap/bin/blender'); R=[]
    for p in dict.fromkeys(x for x in c if x and os.path.exists(x)):
        v=re.search(r'Blender (\d+)\.(\d+)(?:\.(\d+))?',run([p,'--version'],60))
        if v: R.append((tuple(int(x or 0) for x in v.groups()),p))
    return sorted(R,reverse=True)
def ram():
    if OS=='mac': return round(int(run(['sysctl','-n','hw.memsize']) or 0)/2**30)
    if OS=='windows': return round(float(ps('(Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory') or 0)/2**30)
    try: return round(os.sysconf('SC_PAGE_SIZE')*os.sysconf('SC_PHYS_PAGES')/2**30)
    except Exception: return 0
def chrome(): return bool(shutil.which('google-chrome') or shutil.which('chrome') or any(os.path.exists(p) for p in ['/Applications/Google Chrome.app']+[f"{os.environ.get(k,'')}/Google/Chrome/Application/chrome.exe" for k in('ProgramFiles','ProgramFiles(x86)','LOCALAPPDATA')]))
def ph_dir(): return pathlib.Path(os.environ.get('R3D_PH') or HOME/'ph')
def look():
    G=gpus()
    for g in G: g['backend'],g['verdict'],g['advice']=judge(g)
    G.sort(key=lambda g:(g['verdict']!='good',-(g.get('vram_gb') or 0))); B=blenders(); cpu=run(['sysctl','-n','machdep.cpu.brand_string']) if OS=='mac' else ps('(Get-CimInstance Win32_Processor).Name') if OS=='windows' else platform.processor()
    ver=platform.mac_ver()[0] if OS=='mac' else platform.version(); inst={'mac':lambda b,w:b,'windows':lambda b,w:w,'linux':lambda b,w:None}[OS]
    have=lambda m:importlib.util.find_spec(m) is not None; pip=f'"{sys.executable}" -m pip install '; T=[]
    def item(name,ok,why,link,cmd,note='',need=True): T.append(dict(name=name,ok=bool(ok),why=why,link=link,cmd=cmd,note=note,need=need))
    item('Blender '+GOOD_BLENDER,B and B[0][0][:2]>=MIN_BLENDER,'makes the 3D pictures. Free. No plugin is needed','https://www.blender.org/download/',inst('brew install --cask blender','winget install --id BlenderFoundation.Blender -e'),'.'.join(map(str,B[0][0])) if B else '')
    item('Python 3.10+',sys.version_info>=(3,10),'runs our tools','https://www.python.org/downloads/',inst('brew install python','winget install --id Python.Python.3.13 -e'),platform.python_version()+('' if OS!='windows' else ' (tick "Add python.exe to PATH" while installing)'))
    item('ffmpeg',shutil.which('ffmpeg') and shutil.which('ffprobe'),'joins pictures, voice and sound into the video','https://ffmpeg.org/download.html',inst('brew install ffmpeg','winget install --id Gyan.FFmpeg -e'))
    item('Google Chrome',chrome(),'draws Marathi and Hindi letters correctly','https://www.google.com/chrome/',inst('brew install --cask google-chrome','winget install --id Google.Chrome -e'))
    for m,p,w in(('numpy','numpy','numbers and sound'),('PIL','pillow','pictures'),('playwright','playwright','drives Chrome')): item(f'Python package {p}',have(m),w,f'https://pypi.org/project/{p}/',pip+p)
    item('Python package faster-whisper',have('faster_whisper'),'finds when each word is spoken (optional)','https://pypi.org/project/faster-whisper/',pip+'faster-whisper',need=False)
    n=len(list(ph_dir().glob('*_c.jpg'))); item('Photo textures',n>=19,'real rock, road, wood, rust photos, 144 MB, free (CC0)','https://polyhaven.com/textures',f'"{sys.executable}" "{pathlib.Path(__file__).with_name("getph.py")}"',f'{n} of 19')
    if G and G[0]['maker']=='nvidia' and G[0]['backend']!='OPTIX': item('NVIDIA driver 575+',False,'lets Blender use the card fully','https://www.nvidia.com/en-us/drivers/',None,'now '+str(G[0]['driver']))
    free=shutil.disk_usage(pathlib.Path.home()).free/2**30; W=[]
    if OS=='mac' and platform.machine()!='arm64' and 'Apple' not in cpu: W.append('Intel Mac: Blender 5 does not run here (4.5 LTS was the last one). This skill cannot work on this Mac.')
    if OS=='mac' and num(ver.split('.')[0]) and float(ver.split('.')[0])<13: W.append('macOS 13 or newer is needed.')
    if free<15: W.append(f'Only {free:.0f} GB free on the disk: 15 GB or more is safer for a full reel.')
    R_=ram(); W+= [f'{R_} GB memory: 8 GB is the least, 16 GB or more is comfortable.'] if R_ and R_<15 else []
    if not G or G[0]['verdict']!='good': W.append('No good graphics card: storyboard and rough video are possible but slow, the final can take days. A rented online GPU is an option (costs money, the user decides).')
    d=dict(os=OS,os_version=ver,cpu=cpu,ram_gb=R_,disk_free_gb=round(free),gpus=G,backend=G[0]['backend'] if G else 'CPU',vram_gb=G[0].get('vram_gb') if G else None,blender=B[0][1] if B else None,blender_version='.'.join(map(str,B[0][0])) if B else None,python=sys.executable,items=T,warnings=W,ready=all(t['ok'] for t in T if t['need']))
    f=HOME/'machine.json'; HOME.mkdir(parents=True,exist_ok=True); old=json.loads(f.read_text('utf-8')) if f.exists() else {}
    if 'gpu_test' in old and old.get('gpus',[{}])[:1] and G and old['gpus'] and old['gpus'][0].get('name')==G[0]['name']: d['gpu_test']=old['gpu_test']
    f.write_text(json.dumps(d,ensure_ascii=False,indent=1),'utf-8'); return d
if __name__=='__main__':
    try: sys.stdout.reconfigure(encoding='utf-8')
    except Exception: pass
    d=look()
    if '--json' in sys.argv: print(json.dumps(d,ensure_ascii=False,indent=1)); sys.exit()
    print(f"COMPUTER  {d['os']} {d['os_version']} | {d['cpu']} | {d['ram_gb']} GB memory | {d['disk_free_gb']} GB disk free")
    for g in d['gpus']: print(f"GRAPHICS  {g['name']} | "+(f"{g['vram_gb']} GB | " if g.get('vram_gb') else f"{g['cores']} cores, shares the {d['ram_gb']} GB memory | " if g.get('cores') else '')+f"driver {g['driver']} | {g['backend']} | {g['verdict']}: {g['advice']}")
    for w in d['warnings']: print('WARNING  ',w)
    print()
    for t in d['items']:
        print(('OK       ' if t['ok'] else 'MISSING  ' if t['need'] else 'OPTIONAL ')+t['name']+(f" ({t['note']})" if t['note'] else ''))
        if not t['ok']: print(f"          why: {t['why']}\n          link: {t['link']}"+(f"\n          command: {t['cmd']}" if t['cmd'] else ''))
    print('\nREADY' if d['ready'] else '\nNOT READY: install what is MISSING, then run this again')
