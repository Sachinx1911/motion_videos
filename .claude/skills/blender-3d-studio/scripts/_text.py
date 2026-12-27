"""Letters as a picture, drawn by Chrome because Blender breaks Marathi joined letters. python _text.py out.png font.ttf text"""
import html, pathlib, sys
from playwright.sync_api import sync_playwright
out, font, text = sys.argv[1:4]
with sync_playwright() as p:
    try: b = p.chromium.launch()
    except Exception: b = p.chromium.launch(channel='chrome')
    g = b.new_page(viewport={'width': 6000, 'height': 1400}); h = pathlib.Path(out).with_suffix('.html')
    h.write_text(f'<meta charset="utf-8"><style>@font-face{{font-family:F;src:url("{pathlib.Path(font).resolve().as_uri()}")}}body{{margin:0;background:#fff}}p{{margin:0;display:inline-block;padding:40px;font:150px/215px F;white-space:pre;text-align:center;color:#000}}</style><p>{html.escape(text)}</p>', encoding='utf-8')
    g.goto(h.as_uri()); g.evaluate("document.fonts.load('150px F')"); g.evaluate('document.fonts.ready.then(()=>1)'); g.locator('p').screenshot(path=out); b.close(); h.unlink()
