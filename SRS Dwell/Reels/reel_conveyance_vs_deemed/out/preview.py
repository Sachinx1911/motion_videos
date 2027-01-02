import sys,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':3360,'height':5880})
    g.on('pageerror',lambda e:print('ERR',e));g.goto(pathlib.Path('site/look_preview.html').resolve().as_uri());g.evaluate('document.fonts.ready');g.wait_for_timeout(500)
    g.screenshot(path='out/look_preview.png',full_page=True);b.close()
i=Image.open('out/look_preview.png').convert('RGB');i.resize((1680,i.height*1680//i.width)).save('out/look_preview.jpg',quality=90)
