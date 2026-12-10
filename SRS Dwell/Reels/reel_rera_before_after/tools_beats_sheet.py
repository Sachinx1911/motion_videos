# Draws beats.md as one image (board map + camera path + beat table) -> out/beats_sheet.png
# Usage (from reel folder): python tools_beats_sheet.py
import re, os, html, asyncio
from playwright.async_api import async_playwright
rows = []
for ln in open('beats.md', encoding='utf-8'):
    c = [x.strip() for x in ln.strip().strip('|').split('|')]
    if len(c) >= 7 and re.fullmatch(r'\d+', c[0]): rows.append(c[:7])
import pathlib; F = pathlib.Path('../brand/fonts').resolve().as_uri()
CL = {'A': ('#b04a3a', '2016 आधी', 120, 90), 'B': ('#2a4f8a', 'कायदा 2016-17', 1000, 90),
      'C': ('#2f7a55', 'सहा बदल', 360, 330), 'D': ('#8a6a1f', 'आज: आकडे', 120, 590), 'E': ('#6a3f8a', 'तुम्ही काय कराल', 1000, 590)}
# map positions of the six C papers
CPOS = {f'C{i+1}': (320 + (i % 3) * 245, 345 + (i // 3) * 100) for i in range(6)}
def key(cam): return cam.split(':')[0].strip()
# board map: cluster boxes + numbered dots along the camera path
pts, last = [], {}
for n, line, cue, hero, typed, cam, sfx in rows:
    k = key(cam)
    if k == 'ALL': x, y = 640, 400
    elif k in CPOS: x, y = CPOS[k][0] + 75, CPOS[k][1] + 80
    elif k == 'C': x, y = 1110, 330
    else: x, y = CL[k][2] + 230, CL[k][3] + 95
    i = last.get(k, 0); last[k] = i + 1
    pts.append((n, x + (i % 4) * 36 - 54, y + (i // 4) * 34 - 20, k))
svg = []
for k, (col, name, x, y) in CL.items():
    w, h = (560, 210) if k == 'C' and False else (460, 190)
    if k == 'C': svg.append(f'<rect x="300" y="300" width="760" height="250" rx="22" fill="{col}18" stroke="{col}" stroke-width="3"/><text x="320" y="334" fill="{col}" font-size="26" font-weight="800">C · {name}</text>')
    else: svg.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="{col}18" stroke="{col}" stroke-width="3"/><text x="{x+20}" y="{y+36}" fill="{col}" font-size="26" font-weight="800">{k} · {name}</text>')
for k, (x, y) in CPOS.items():
    svg.append(f'<rect x="{x}" y="{y}" width="230" height="88" rx="12" fill="#fff" opacity=".7"/><text x="{x+12}" y="{y+28}" fill="#2f7a55" font-size="19" font-weight="600">{k[1]}. ' + ['नोंदणी', '70% खातं', 'carpet', '10% advance', 'उशीर + व्याज', '5 वर्षं दोष'][int(k[1]) - 1] + '</text>')
path = ' '.join(f'{"M" if i == 0 else "L"}{x},{y}' for i, (n, x, y, k) in enumerate(pts[:-2]))
svg.append(f'<path d="{path}" fill="none" stroke="#1d2433" stroke-width="2.5" stroke-dasharray="7 6" opacity=".55"/>')
for n, x, y, k in pts[:-2]:
    col = CL[k[0]][0]
    svg.append(f'<circle cx="{x}" cy="{y}" r="15" fill="{col}"/><text x="{x}" y="{y+6}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">{n}</text>')
svg.append('<rect x="20" y="20" width="1520" height="800" rx="30" fill="none" stroke="#1d2433" stroke-width="3" stroke-dasharray="14 10" opacity=".5"/><text x="1520" y="805" text-anchor="end" fill="#1d2433" font-size="22" font-weight="700" opacity=".7">40-41: camera pull back, पूर्ण board एका frame मध्ये</text>')
sfxcol = {'stamp': '#b04a3a', 'pop': '#2a4f8a', 'swoosh': '#6a3f8a', 'pen': '#2f7a55', 'paper': '#8a6a1f'}
tr = []
for n, line, cue, hero, typed, cam, sfx in rows:
    k = key(cam); col = CL[k[0]][0] if k != 'ALL' else '#1d2433'
    L = html.escape(line).replace(html.escape(cue), f'<b class="cue">{html.escape(cue)}</b>', 1)
    tr.append(f'<tr><td class="n" style="background:{col}">{n}</td><td class="l">{L}</td><td>{html.escape(hero)}</td><td class="t">{html.escape(typed)}</td><td>{html.escape(cam)}</td><td><span class="s" style="background:{sfxcol.get(sfx, "#555")}">{sfx}</span></td></tr>')
page = f'''<html><head><style>
@font-face{{font-family:P;src:url({F}/Poppins-Regular.ttf);font-weight:400}}
@font-face{{font-family:P;src:url({F}/Poppins-SemiBold.ttf);font-weight:600}}
@font-face{{font-family:P;src:url({F}/Poppins-ExtraBold.ttf);font-weight:800}}
body{{margin:0;background:#f4efe6;font-family:P;color:#1d2433;width:1600px;padding:30px 20px}}
h1{{font-size:44px;font-weight:800;margin:0 20px 4px}} p{{font-size:22px;margin:0 20px 16px;opacity:.75}}
table{{border-collapse:separate;border-spacing:0 6px;width:1560px;margin:10px 20px;font-size:21px}}
th{{text-align:left;font-size:18px;opacity:.6;padding:0 10px}} td{{background:#fff;padding:10px 12px;vertical-align:middle}}
td.n{{color:#fff;font-weight:800;text-align:center;border-radius:12px 0 0 12px;width:38px}} td:last-child{{border-radius:0 12px 12px 0}}
td.l{{width:560px}} .cue{{background:rgba(255,214,64,.75);padding:0 5px;border-radius:5px}} td.t{{font-weight:600;color:#2a4f8a}}
.s{{color:#fff;padding:3px 12px;border-radius:999px;font-size:17px;font-weight:600}}
</style></head><body><h1>RERA: 2016 आधी vs नंतर · beat table</h1>
<p>एक board, एक camera, cut नाही. ठिपके = camera कुठे जातो (beat क्रमांक). पिवळा शब्द = cue: त्याच क्षणी hit.</p>
<svg width="1560" height="840" style="font-family:P;margin:0 0 10px">{''.join(svg)}</svg>
<table><tr><th>#</th><th>ओळ (पिवळा = cue शब्द)</th><th>hero</th><th>screen वर लिहिलेलं</th><th>camera</th><th>आवाज</th></tr>{''.join(tr)}</table></body></html>'''
os.makedirs('out', exist_ok=True)
open('out/beats_sheet.html', 'w', encoding='utf-8').write(page)
async def go():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1640, 'height': 1000})
        await pg.goto('file:///' + os.path.abspath('out/beats_sheet.html').replace('\\', '/'))
        await pg.wait_for_timeout(500)
        await pg.screenshot(path='out/beats_sheet.png', full_page=True)
        await b.close()
asyncio.run(go())
print('out/beats_sheet.png')
