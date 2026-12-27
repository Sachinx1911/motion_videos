"""Series covers. Run in brand/series_cover:  python3 make.py 9 [8 7 ...]  -> DAY_09.jpg (1080x1920). STYLE=b python3 make.py 9 -> options/DAY_09_option2.jpg (a-e = option 1-5)"""
import glob, os, shutil, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(args=['--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 1080, 'height': 1920}); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    S = os.environ.get('STYLE', ''); S and os.makedirs('options', exist_ok=True)
    for d, st in [(d, st) for d in sys.argv[1:] for st in (S or 'a')]:
        pg.goto('file://' + os.path.abspath('cover.html') + '?day=' + d + '&style=' + st); pg.wait_for_timeout(500)
        if err: sys.exit('page error: ' + err[0])
        pg.wait_for_function('window.READY===true', timeout=8000); pg.screenshot(path=f'options/DAY_{int(d):02d}_option{'abcde'.index(st)+1}.jpg' if S else f'DAY_{int(d):02d}.jpg', type='jpeg', quality=92)
    b.close()
if not S:  # put the cover into the reel: Studio shows out/*_thumbnail.jpg, so thumbnail and Instagram cover are the same picture
    for d in map(int, sys.argv[1:]):
        for r in glob.glob('../../reel_day01_*' if d == 1 else f'../../reel_ep{d:02d}_*'):  # reel_ep01_ocean is the trailer, not Day 1
            k = os.path.basename(r)[5:]
            for f in (f'mr.sachinx191_{k}_thumbnail.jpg', f'cover_{k}_1080x1920.jpg'): shutil.copyfile(f'DAY_{d:02d}.jpg', f'{r}/out/{f}'); print(d, f)
