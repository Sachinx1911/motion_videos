import pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.goto(pathlib.Path('site/index.html').resolve().as_uri());g.wait_for_function('window.READY===true',timeout=8000)
    print(g.evaluate('''async()=>{const o={};for(const t0 of [1,13,25,35,41,50,57,63]){let n=0,s=performance.now();while(performance.now()-s<900){seek(t0+n/30);n++;await new Promise(r=>requestAnimationFrame(r))}o[t0]=Math.round(n/.9)}return o}'''));b.close()
