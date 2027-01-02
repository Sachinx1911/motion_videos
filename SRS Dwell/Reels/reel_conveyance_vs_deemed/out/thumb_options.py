import pathlib
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':4320,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.goto(pathlib.Path('site/thumb_options.html').resolve().as_uri());g.wait_for_function('window.READY===true',timeout=8000);g.wait_for_timeout(300)
    g.screenshot(path='out/_o.png');b.close()
from PIL import Image,ImageDraw,ImageFont
i=Image.open('out/_o.png').convert('RGB').resize((1920,853));o=Image.new('RGB',(1980,930),'#8a8f99');d=ImageDraw.Draw(o);f=ImageFont.truetype('site/a/Poppins-Black.ttf',46)
for k in range(4):
    o.paste(i.crop((k*480,0,k*480+480,853)),(k*495+8,68));d.text((k*495+230,2),str(k+1),font=f,fill='#fff')
o.save('out/thumb_options.jpg',quality=90);pathlib.Path('out/_o.png').unlink()
