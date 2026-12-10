import asyncio, pathlib
from playwright.async_api import async_playwright
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--enable-gpu-rasterization','--use-angle=d3d11','--allow-file-access-from-files']); pg=await b.new_page(viewport={'width':2200,"height":1000})
        await pg.goto(pathlib.Path('sb.html').resolve().as_uri()); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='storyboard.jpg',full_page=True,quality=85,type='jpeg'); await b.close()
asyncio.run(go())
