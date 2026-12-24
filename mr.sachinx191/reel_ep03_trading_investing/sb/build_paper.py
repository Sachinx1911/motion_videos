"""sb/storyboard_paper_src.html + site/paper.js -> out/storyboard_paper.html (self-contained) + out/storyboard_paper.jpg (sheet)
+ safe-area check (no ink art or text right of x 860 between y 880 and 1700). Run in the reel folder."""
import base64, re, os, sys
from playwright.sync_api import sync_playwright
b64 = lambda p: 'data:font/ttf;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
s = open('sb/storyboard_paper_src.html', encoding='utf-8').read()
s = re.sub(r'url\(\.\./site/a/([^)]+\.ttf)\)', lambda m: f"url({b64('site/a/' + m.group(1))})", s)
s = s.replace('<script src="paper.js"></script>', '<script>\n' + open('site/paper.js', encoding='utf-8').read() + '</script>')
open('out/storyboard_paper.html', 'w', encoding='utf-8').write(s)
CHK = """()=>{const o=[];document.querySelectorAll('.stage').forEach((st,i)=>{const R=st.getBoundingClientRect(),k=R.width/1080;
st.querySelectorAll('svg>g *,.hl').forEach(e=>{if(['g','defs'].includes(e.tagName)||e.closest('.x'))return;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;const x1=(r.right-R.left)/k,y0=(r.top-R.top)/k,y1=(r.bottom-R.top)/k,x0=(r.left-R.left)/k;
if(x1>866&&y1>880&&y0<1700)o.push('F'+(i+1)+' '+e.tagName+' '+(e.textContent||'').slice(0,14)+' x1='+Math.round(x1)+' y='+Math.round(y0)+'-'+Math.round(y1));
if(e.tagName!='rect'&&(x0<40||x1>1045)&&e.tagName!='DIV')o.push('F'+(i+1)+' edge '+e.tagName+' '+Math.round(x0)+'-'+Math.round(x1))})});return o}"""
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1500, 'height': 900}); pg.on('pageerror', lambda e: print('ERR', e))
    pg.goto('file://' + os.path.abspath('out/storyboard_paper.html')); pg.wait_for_timeout(1500)
    vo = re.sub(r'\[.*?\]', '', open('script.md', encoding='utf-8').read().split('```')[1]).split()
    print('script words match:', pg.evaluate('VO').split() == vo, len(vo))
    r = pg.evaluate(CHK); print('safe area:', 'OK' if not r else '\n' + '\n'.join(r[:40]))
    pg.locator('#grid').screenshot(path='out/storyboard_paper.jpg', type='jpeg', quality=78)
    for q in sys.argv[1:]: pg.locator('.cell').nth(int(q) - 1).screenshot(path=f'/tmp/ep03_f{q}.jpg', type='jpeg')
    b.close()
