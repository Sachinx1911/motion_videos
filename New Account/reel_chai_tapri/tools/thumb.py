"""site/thumb.html -> out/thumbnail_1280x720.jpg   (python3 tools/thumb.py, run in the reel folder)"""
import asyncio, pathlib
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files', '--force-color-profile=srgb']); pg = await br.new_page(viewport={'width': 1280, 'height': 720})
        pg.on('pageerror', lambda e: print('PAGEERR', e))
        await pg.goto(pathlib.Path('site/thumb.html').resolve().as_uri()); await pg.wait_for_function('window.READY===true', timeout=20000)
        await pg.screenshot(path='out/thumbnail_1280x720.jpg', type='jpeg', quality=92); await br.close(); print('out/thumbnail_1280x720.jpg')
asyncio.run(main())
