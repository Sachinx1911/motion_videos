import asyncio, sys, subprocess, json, os, pathlib
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import encoder  # CPU / GPU encoder choice (ENCODER env)
async def main(mode, a, b, out, fps=30, step=None):
    async with async_playwright() as p:
        GPU=['--enable-gpu','--ignore-gpu-blocklist','--use-angle='+('d3d11' if sys.platform=='win32' else 'metal' if sys.platform=='darwin' else 'gl'),'--enable-gpu-rasterization','--enable-zero-copy'] if os.environ.get('GPU')=='1' else []  # Windows + NVIDIA: GPU=1 python render.py ...
        br=await p.chromium.launch(args=['--allow-file-access-from-files','--disable-web-security','--force-color-profile=srgb','--font-render-hinting=none']+GPU)
        VW,VH=(int(v) for v in os.environ.get('VIEW','1080x1920').split('x'))  # long 16:9 videos: VIEW=1920x1080
        pg=await br.new_page(viewport={'width':VW,'height':VH})
        pg.on('console', lambda m: print('CONSOLE',m.text))
        pg.on('pageerror', lambda e: print('PAGEERR',e))
        await pg.goto(pathlib.Path(os.environ.get('PAGE','site/index.html')).resolve().as_uri())
        await pg.wait_for_function('window.READY===true',timeout=60000)
        await pg.evaluate('seek(0.5)'); await pg.wait_for_timeout(1500); await pg.screenshot(type='jpeg')
        if mode=='sfx':
            s=await pg.evaluate('JSON.stringify(SFX)'); open(out,'w',encoding='utf-8').write(s); await br.close(); return
        if mode=='shots':
            for t in [float(x) for x in a.split(',')]:
                await pg.evaluate(f'seek({t})'); await pg.screenshot(path=f'{out}/s_{t:07.2f}.jpg',type='jpeg',quality=80)
            await br.close(); return
        a=float(a); b=float(b)
        n0=round(a*fps); n1=round(b*fps)
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-',*encoder.clip_args(),out],stdin=subprocess.PIPE)
        import time; T=time.time()
        for n in range(n0,n1):
            await pg.evaluate(f'seek({n/fps})')
            img=await pg.screenshot(type='jpeg',quality=93)
            ff.stdin.write(img)
            if n%150==0: print(n, f'{time.time()-T:.1f}s', flush=True)
        ff.stdin.close(); ff.wait(); await br.close()
asyncio.run(main(*sys.argv[1:]))
