import asyncio,pathlib
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await b.new_page(viewport={'width':2220,'height':2590})
        pg.on('pageerror',lambda e:print('ERR',e));await pg.goto(pathlib.Path('site/look_preview.html').resolve().as_uri());await pg.wait_for_function('window.READY===true');await pg.wait_for_timeout(400)
        await pg.screenshot(path='out/look_preview.jpg',type='jpeg',quality=88);await b.close()
asyncio.run(main())
