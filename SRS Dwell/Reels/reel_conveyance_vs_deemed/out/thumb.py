# final thumbnail = idea 4 of site/thumb_options.html (user, 2 Jan 2027: "4 number final")
import pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':4320,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.goto(pathlib.Path('site/thumb_options.html').resolve().as_uri());g.wait_for_function('window.READY===true',timeout=8000);g.wait_for_timeout(300)
    g.screenshot(path='out/SRS_Dwell_Conveyance_vs_Deemed_thumbnail.jpg',type='jpeg',quality=93,clip={'x':3240,'y':0,'width':1080,'height':1920});b.close()
