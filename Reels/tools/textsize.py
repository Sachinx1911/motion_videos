# Phone readability check: lists visible on-screen text smaller than MIN screen px (default 32 px on 1080x1920,
# about 3% of the frame width; idea from cinematic-skill's "3% of frame height" rule, adapted to 9:16).
# Counts camera zoom / scale / board zoom, because it measures the rendered size, not the CSS size.
# Usage (from reel folder): python ../tools/textsize.py 2.6,4.6,6.5   [MIN=32]   -> check the HOLD times of each hero, not mid-whip.
import asyncio, sys, os, pathlib
from playwright.async_api import async_playwright
JS = """([t,min])=>{seek(t);const out=[];
 for(const o of ITEMS){if(o.el.style.display==='none'||+o.el.style.opacity<.5||o.z>=600||o.noTextCheck)continue;
  for(const e of o.el.querySelectorAll('*')){if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
   const r=e.getBoundingClientRect();if(r.bottom<0||r.top>1920||r.right<0||r.left>1080||!e.offsetHeight)continue;
   const px=parseFloat(getComputedStyle(e).fontSize)*(r.height/e.offsetHeight);
   if(px<min)out.push(e.textContent.trim().slice(0,30)+' = '+Math.round(px)+'px')}}
 return out}"""
async def main(times, mn):
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(pathlib.Path(os.environ.get('PAGE','site/index.html')).resolve().as_uri())
        await pg.wait_for_function('window.READY===true', timeout=60000)
        bad = 0
        for t in times:
            r = await pg.evaluate(JS, [t, mn])
            for x in r: print(f'{t:6.2f}s  small: {x}'); bad += 1
        print('OK, no small text' if not bad else f'{bad} small texts (min {mn}px)')
        await br.close()
asyncio.run(main([float(x) for x in sys.argv[1].split(',')], float(sys.argv[2]) if len(sys.argv) > 2 else 32))
