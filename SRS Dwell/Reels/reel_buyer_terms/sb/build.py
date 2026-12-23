"""sb/storyboard_src.html -> out/storyboard.html (self-contained: art.js inlined, fonts + logos base64). Run in the reel folder."""
import base64, re
b64 = lambda p, mt: f"data:{mt};base64," + base64.b64encode(open(p, 'rb').read()).decode()
h = open('sb/storyboard_src.html', encoding='utf-8').read()
h = h.replace('<script src="../site/art.js"></script>', '<script>' + open('site/art.js', encoding='utf-8').read() + '</script>')
h = re.sub(r'url\(\.\./site/a/([^)]+\.ttf)\)', lambda m: f"url({b64('site/a/' + m.group(1), 'font/ttf')})", h)
h = h.replace("'../site/a/logo_gold.png'", "'" + b64('site/a/logo_gold.png', 'image/png') + "'")
h = h.replace("'../site/a/logo_maharera.png'", "'" + b64('site/a/logo_maharera.png', 'image/png') + "'")
open('out/storyboard.html', 'w', encoding='utf-8').write(h)
print(len(h) // 1024, 'KB')
