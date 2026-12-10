# prints the hold times (cue + 0.55 s) of all beats, read from the page
import asyncio, pathlib
from playwright.async_api import async_playwright
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files']); pg=await b.new_page()
        await pg.goto(pathlib.Path('site/index.html').resolve().as_uri()); await pg.wait_for_function('window.READY===true',timeout=60000)
        print(','.join(str(x) for x in await pg.evaluate('HOLDS'))+','+str(round(await pg.evaluate('END')-0.3,2))); await b.close()
asyncio.run(go())
