"""Series covers. Run in brand/series_cover:  python3 make.py 9 [8 7 ...]  -> DAY_09.jpg (1080x1920)"""
import os, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=['--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 1080, 'height': 1920}); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    for d in sys.argv[1:]:
        pg.goto('file://' + os.path.abspath('cover.html') + '?day=' + d); pg.wait_for_timeout(500)
        if err: sys.exit('page error: ' + err[0])
        pg.wait_for_function('window.READY===true', timeout=8000); pg.screenshot(path=f'DAY_{int(d):02d}.jpg', type='jpeg', quality=92)
    b.close()
