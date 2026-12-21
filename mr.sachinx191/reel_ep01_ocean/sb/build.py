"""sb/storyboard_src.html -> out/storyboard_layout.html (stand-ins) + out/storyboard_images.html (real Flow images).
Self-contained: fonts + images base64 (images from sb/img/, small copies of site/a/). Run in the reel folder."""
import base64, re, os
b64 = lambda p, mt: f"data:{mt};base64," + base64.b64encode(open(p, 'rb').read()).decode()
src = open('sb/storyboard_src.html', encoding='utf-8').read()
src = re.sub(r'url\(\.\./site/a/([^)]+\.ttf)\)', lambda m: f"url({b64('site/a/' + m.group(1), 'font/ttf')})", src)
open('out/storyboard_layout.html', 'w', encoding='utf-8').write(src)
h = src.replace('<script>\nconst C=', '<script>const REAL=true;</script>\n<script>\nconst C=', 1)
h = h.replace("layout v1 (no images yet)", "images v1 (Flow images, 0 credits)")
imgs = {f: b64('sb/img/' + f, 'image/png' if f.endswith('png') else 'image/jpeg') for f in os.listdir('sb/img')}
h = h.replace("const A='../site/a/';", "const IMGS=" + repr(imgs).replace("'", '"') + ";const A='';")
h = re.sub(r'\$\{A\}\$\{src\}', '${IMGS[src]}', h)
open('out/storyboard_images.html', 'w', encoding='utf-8').write(h)
print('layout', len(src) // 1024, 'KB · images', len(h) // 1024, 'KB')
