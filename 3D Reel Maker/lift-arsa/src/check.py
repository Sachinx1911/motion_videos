"""check.py outdir [t1 t2 ...]: stills (start, middle, end of every shot when no times) in contact sheets."""
import sys,base64,io,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
h=pathlib.Path(__file__).parent;o=pathlib.Path(sys.argv[1]);o.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu']);g=b.new_page()
    g.on('console',lambda m:m.type in('error','warning') and print(m.type,m.text[:300]));g.on('pageerror',lambda e:print('ERR',str(e)[:500]))
    g.goto((h.parent/'reel.html').resolve().as_uri());g.wait_for_function('window.ready',timeout=60000)
    ts=[float(x) for x in sys.argv[2:]] or [t for s,e in g.evaluate('SHOTS') for t in (s+.35,(s+e)/2,e-.1)]
    im=[]
    for t in ts:
        d=g.evaluate("t=>{renderAt(t);return document.getElementById('c').toDataURL('image/jpeg',.92)}",t)
        x=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])))
        if len(ts)<=4: x.save(o/f'f_{t:.2f}.jpg')
        x=x.resize((324,576));ImageDraw.Draw(x).text((6,6),f'{t:.2f}',fill='white',stroke_width=2,stroke_fill='black');im.append(x)
    n=12
    for k in range(0,len(im),n):
        c=im[k:k+n];s=Image.new('RGB',(324*6,576*((len(c)+5)//6)))
        for j,x in enumerate(c): s.paste(x,(j%6*324,j//6*576))
        s.save(o/f'sheet_{k//n}.jpg',quality=88)
    print(len(im),'stills');b.close()
