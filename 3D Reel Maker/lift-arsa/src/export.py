"""Presses the real buttons in reel.html: Load VO, Preview, Export MP4 -> ../reel.mp4"""
import pathlib,time
from playwright.sync_api import sync_playwright
h=pathlib.Path(__file__).parent
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=d3d11','--enable-gpu','--autoplay-policy=no-user-gesture-required'])
    def page():
        g=b.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.on('console',lambda m:m.type=='error' and print(m.text[:300]))
        g.goto((h.parent/'reel.html').resolve().as_uri());g.wait_for_function('window.ready',timeout=60000);return g
    g=page();print('buttons',g.locator('button').count())
    print('same frame twice:',g.evaluate("()=>{const c=document.getElementById('c'),f=t=>{renderAt(t);return c.toDataURL('image/png')};const a=[4.1,12.3,19,37,45].map(f);[50,8,26,39.9].forEach(f);return [4.1,12.3,19,37,45].map(f).every((x,i)=>x===a[i])}"))
    g.set_input_files('#f',str(h/'vo_mix.mp3'));g.wait_for_timeout(1200);print('VO:',g.inner_text('#m'))
    g.evaluate("()=>{window.n=0;const r=window.renderAt;(function k(){window.n++;requestAnimationFrame(k)})()}")
    g.click('#p');g.wait_for_timeout(1500);n=g.evaluate('n');g.wait_for_timeout(3000);print('preview fps',round((g.evaluate('n')-n)/3,1),g.inner_text('#p'));g.click('#p');g.close()
    g=page();t=time.time()
    with g.expect_download(timeout=400000) as d: g.click('#e')
    d.value.save_as(h.parent/'reel.mp4');print('export s',round(time.time()-t),g.inner_text('#m'));b.close()
