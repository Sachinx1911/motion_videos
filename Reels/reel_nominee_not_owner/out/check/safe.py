# Safe-area check (WORKFLOW_MARATHI_REELS 7.1) on every visible item, step 0.1 s. Run from the reel folder.
import asyncio, pathlib
from playwright.async_api import async_playwright
JS = """(t)=>{seek(t);const out=[];
 for(const o of ITEMS){const el=o.el;if(el.style.display==='none')continue;if(+el.style.opacity<.2)continue;if(o.z>=700||o.w>=1000&&!el.innerText.trim())continue;
  const r=el.getBoundingClientRect();if(r.width<4||r.height<4)continue;
  const lbl=(el.innerText||'').replace(/\\s+/g,' ').trim().slice(0,30)||('#'+ITEMS.indexOf(o));
  const bad=[];
  if(r.left<110&&r.width<1000)bad.push('L'+Math.round(r.left));
  if(r.right>970&&r.width<1000)bad.push('R'+Math.round(r.right));
  if(r.right>860&&r.bottom>880&&r.top<1700&&r.width<1000)bad.push('R860@'+Math.round(r.right));
  if(r.bottom>1480&&lbl[0]!='#'&&r.width<1000)bad.push('B'+Math.round(r.bottom));
  if(r.top<240&&r.width<1000)bad.push('T'+Math.round(r.top));
  if(bad.length)out.push(lbl+' '+bad.join(','))}
 return out}"""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(pathlib.Path('site/index.html').resolve().as_uri())
        await pg.wait_for_function('window.READY===true', timeout=60000)
        seen = {}; t = 0.0
        while t <= 88.9:
            for s in await pg.evaluate(JS, t):
                k = s.split(' ')[0:-1]; k=' '.join(k)
                v = seen.setdefault(k, [t, t, s]); v[1] = t
            t = round(t + .1, 2)
        for k, (a, b, s) in sorted(seen.items(), key=lambda x: x[1][0]):
            print(f'{a:5.1f}-{b:5.1f}  {s}')
        await br.close()
asyncio.run(main())
