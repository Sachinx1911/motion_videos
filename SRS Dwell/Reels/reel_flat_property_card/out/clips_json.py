import json,pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto(pathlib.Path('site/index.html').resolve().as_uri());g.wait_for_function('window.READY===true',timeout=8000)
    c=g.evaluate('CLIPS');json.dump(c,open('site/clips.json','w'));print(c);b.close()
