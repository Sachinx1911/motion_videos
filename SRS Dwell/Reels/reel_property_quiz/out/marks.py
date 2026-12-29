import asyncio,pathlib,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto(pathlib.Path('site/index.html').resolve().as_uri());await pg.wait_for_function('window.READY===true')
        json.dump(await pg.evaluate('MARKS'),open('out/marks.json','w'));json.dump(await pg.evaluate('SFX'),open('out/sfx.json','w'));print(await pg.evaluate('JSON.stringify([MARKS,SFX.length,END])'));await b.close()
asyncio.run(main())
