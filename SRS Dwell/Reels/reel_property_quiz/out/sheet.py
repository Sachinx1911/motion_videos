import asyncio,pathlib,sys,io
from PIL import Image
from playwright.async_api import async_playwright
TS=[float(x) for x in sys.argv[2].split(',')];C=int(sys.argv[3]) if len(sys.argv)>3 else 6;W=int(sys.argv[4]) if len(sys.argv)>4 else 330
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await b.new_page(viewport={'width':1080,'height':1920})
        pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print('LOG',m.text));await pg.goto(pathlib.Path('site/index.html').resolve().as_uri());await pg.wait_for_function('window.READY===true',timeout=20000)
        H=W*16//9;S=Image.new('RGB',(C*W,-(-len(TS)//C)*H))
        for i,t in enumerate(TS):
            await pg.evaluate(f'seek({t})');S.paste(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=88))).resize((W,H)),(i%C*W,i//C*H))
        S.save(sys.argv[1],quality=86);await b.close()
asyncio.run(main())
