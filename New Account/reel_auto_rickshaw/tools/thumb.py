"""site/thumb.html -> out/thumbnail_1280x720.jpg (YouTube)   |   python3 tools/thumb.py insta: site/thumb_insta.html -> out/thumbnail_insta_1080x1920.jpg (Instagram cover)"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright
INSTA = 'insta' in sys.argv; SRC, W, H, OUT = ('site/thumb_insta.html', 1080, 1920, 'out/thumbnail_insta_1080x1920.jpg') if INSTA else ('site/thumb.html', 1280, 720, 'out/thumbnail_1280x720.jpg')
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files', '--force-color-profile=srgb']); pg = await br.new_page(viewport={'width': W, 'height': H})
        pg.on('pageerror', lambda e: print('PAGEERR', e))
        await pg.goto(pathlib.Path(SRC).resolve().as_uri()); await pg.wait_for_function('window.READY===true', timeout=20000)
        await pg.screenshot(path=OUT, type='jpeg', quality=92); await br.close(); print(OUT)
asyncio.run(main())
