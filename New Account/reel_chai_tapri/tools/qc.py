"""QC without many single frames: contact sheet(s) + cue table.  python3 tools/qc.py sheet <name> t1,t2,...   |   python3 tools/qc.py cues
sheet: 4 frames per row at 640x360 -> out/chk_<name>.jpg (gitignored).  cues: every element's start vs the nearest spoken word -> out/cue_table.txt"""
import asyncio, sys, io, json, pathlib
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files', '--force-color-profile=srgb', '--font-render-hinting=none'])
        pg = await br.new_page(viewport={'width': 1920, 'height': 1080})
        pg.on('pageerror', lambda e: print('PAGEERR', e)); pg.on('console', lambda m: print('CONSOLE', m.text))
        await pg.goto(pathlib.Path('site/index.html').resolve().as_uri()); await pg.wait_for_function('window.READY===true', timeout=20000)
        if sys.argv[1] == 'cues':
            L = json.loads(await pg.evaluate('JSON.stringify(LOG)')); WT = json.loads(await pg.evaluate('JSON.stringify(WT)')); SW = json.loads(await pg.evaluate('JSON.stringify(SW)'))
            out = ['element start | spoken word start | lead (target 0.12) | word | element']; bad = 0
            for t, name, seq in sorted(L):
                k = min(range(len(WT)), key=lambda i: abs(WT[i] - (t + .12))); d = WT[k] - t; flag = '' if seq or abs(d - .12) <= .031 or t < 0 else '  <-- CHECK'; bad += bool(flag)
                out.append(f'{t:7.2f} | {WT[k]:7.2f} | {d:5.2f}{" (in-phrase sequence)" if seq else ""} | {SW[k]} | {name}{flag}')
            open('out/cue_table.txt', 'w', encoding='utf-8').write('\n'.join(out) + '\n'); print(len(L), 'elements,', bad, 'to check'); [print(l) for l in out if 'CHECK' in l]
        else:
            ts = [float(x) for x in sys.argv[3].split(',')]; cols = 4; S = (640, 360); im = Image.new('RGB', (cols * S[0], ((len(ts) + cols - 1) // cols) * (S[1] + 22)), 'black'); d = ImageDraw.Draw(im)
            for i, t in enumerate(ts):
                await pg.evaluate(f'seek({t})'); f = Image.open(io.BytesIO(await pg.screenshot(type='jpeg', quality=85))).resize(S, Image.LANCZOS)
                x, y = (i % cols) * S[0], (i // cols) * (S[1] + 22); im.paste(f, (x, y + 22)); d.text((x + 5, y + 5), f'{t:.2f}', fill='yellow')
            im.save(f'out/chk_{sys.argv[2]}.jpg', quality=82); print(f'out/chk_{sys.argv[2]}.jpg')
        await br.close()
asyncio.run(main())
