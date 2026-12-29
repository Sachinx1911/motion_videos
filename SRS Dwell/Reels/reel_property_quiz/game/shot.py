import asyncio,pathlib
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await b.new_page(viewport={'width':1760,'height':1000})
        pg.on('pageerror',lambda e:print('ERR',e));await pg.goto(pathlib.Path('game/board.html').resolve().as_uri());await pg.wait_for_function('window.READY===true');await pg.wait_for_timeout(400)
        await pg.screenshot(path='out/storyboard_game.jpg',type='jpeg',quality=88,full_page=True);await b.close()
asyncio.run(main())
