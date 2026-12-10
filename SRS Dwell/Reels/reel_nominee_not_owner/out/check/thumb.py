# Render site/thumb.html to out/SRS_Dwell_Nominee_Not_Owner_thumbnail.jpg (same settings as tools/make_thumbs.py). Run from the reel folder.
import pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=['--allow-file-access-from-files'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto(pathlib.Path('site/thumb.html').resolve().as_uri()); pg.wait_for_timeout(800)
    print('too wide:', pg.evaluate("[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>1050||e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!='visible').map(e=>e.tagName+'.'+e.className).slice(0,8)"))
    pg.screenshot(path='out/SRS_Dwell_Nominee_Not_Owner_thumbnail.jpg', type='jpeg', quality=90)
    b.close()
