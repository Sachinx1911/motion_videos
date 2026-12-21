"""sb/storyboard_src.html -> out/storyboard_layout.html (self-contained: fonts base64). Run in the reel folder."""
import base64, re
b64 = lambda p, mt: f"data:{mt};base64," + base64.b64encode(open(p, 'rb').read()).decode()
h = open('sb/storyboard_src.html', encoding='utf-8').read()
h = re.sub(r'url\(\.\./site/a/([^)]+\.ttf)\)', lambda m: f"url({b64('site/a/' + m.group(1), 'font/ttf')})", h)
open('out/storyboard_layout.html', 'w', encoding='utf-8').write(h)
print(len(h) // 1024, 'KB')
