# DOM text-overlap check every STEP s: captions/HUD vs every other visible item (tight boxes), caption line count, off-frame text.
import asyncio, pathlib, sys
from playwright.async_api import async_playwright
JS="""(t)=>{seek(t);const box=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()};
 const vis=ITEMS.filter(o=>o.el.style.display!=='none'&&+o.el.style.opacity>.4&&o.z<600);const out=[];
 const tb=o=>{const f=o.el.querySelector('.inner')||o.el;const r=box(f);return [r.left,r.top,r.right,r.bottom]};
 const nm=o=>(o.el.innerText||'').replace(/\\s+/g,' ').trim().slice(0,24)||('#'+ITEMS.indexOf(o));
 for(const c of vis.filter(o=>o.cap||o.hud)){const A=tb(c);
  if(c.cap){const lh=parseFloat(getComputedStyle(c.el.querySelector('.cap')).fontSize)*1.25;if(c.el.querySelector('.cap').offsetHeight>lh*2.3)out.push('3+ LINES '+nm(c))}
  if(A[0]<20||A[2]>1060)out.push('OFF '+nm(c));
  for(const o of vis){if(o===c||o.cap&&c.cap||o.w>=1080)continue;const B=tb(o);const w=Math.min(A[2],B[2])-Math.max(A[0],B[0]),h=Math.min(A[3],B[3])-Math.max(A[1],B[1]);
   if(w>6&&h>6)out.push(nm(c)+' X '+nm(o))}}
 return out}"""
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(pathlib.Path('site/index.html').resolve().as_uri());await pg.wait_for_function('window.READY===true',timeout=60000)
        end=await pg.evaluate('END');t=0.0;seen={}
        while t<=end:
            for h in await pg.evaluate(JS,t):seen.setdefault(h,[t,t]);seen[h][1]=t
            t=round(t+float(sys.argv[1] if len(sys.argv)>1 else .5),2)
        for h,(a,b) in sorted(seen.items(),key=lambda x:x[1][0]):print(f'{a:5.1f}-{b:5.1f}  {h}')
        await br.close()
asyncio.run(main())
