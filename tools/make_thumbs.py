"""Thumbnails for reels that have none, in the approved look (reel_flat_price_why/site/thumb.html):
dimmed photo + navy gradient, gold kicker + line, big white title, up to two stat cards, white logo.

usage: python3 tools/make_thumbs.py research/thumb_data.json [reel ...]
data item: {"reel": "reel_x", "title": ["..",".."], "stats": [{"value","label"}], "bg": ["photo.jpg", ...]}
writes <reel>/out/SRS_Dwell_<Topic>_thumbnail.jpg (photo taken from site/a, or from git HEAD if deleted locally)
"""
import json, os, sys, shutil, subprocess, html
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from all_videos import nice

A = os.path.join(ROOT, 'reel_flat_price_why', 'site', 'a')
CSS = """@font-face{font-family:P;font-weight:600;src:url(Poppins-SemiBold.ttf)}@font-face{font-family:P;font-weight:800;src:url(Poppins-ExtraBold.ttf)}
*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:P;background:radial-gradient(ellipse 80% 55% at 50% 38%,#1b3a78 0%,#12234a 55%,#0b1424 100%)}
.bg{position:absolute;inset:0;background-position:center 55%;background-size:cover;filter:brightness(.7) saturate(.9)}
.tint{position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,23,41,.95) 0%,rgba(13,23,41,.55) 34%,rgba(13,23,41,.15) 55%,rgba(13,23,41,.85) 82%,rgba(13,23,41,.98) 100%)}
.kick{position:absolute;left:0;right:0;top:330px;text-align:center;font:600 38px/1 P;letter-spacing:6px;color:#e8cf9f}
.line{position:absolute;left:50%;top:392px;width:120px;height:4px;margin-left:-60px;background:linear-gradient(90deg,#f2dfb6,#c9a66f)}
h1{position:absolute;left:60px;right:60px;top:440px;text-align:center;color:#fff;font:800 FSpx/1.15 P;text-shadow:0 10px 30px rgba(0,0,0,.6);white-space:nowrap}
.stats{position:absolute;left:90px;right:90px;top:1230px;display:flex;gap:24px}
.s{flex:1;background:rgba(13,23,41,.72);border:2px solid rgba(232,207,159,.55);border-radius:28px;padding:26px 10px 22px;text-align:center}
.s b{display:block;font:800 VSpx/1.1 P;color:#fff;white-space:nowrap}.s span{display:block;margin-top:12px;font:600 30px/1.2 P;color:#e8cf9f}
.logo{position:absolute;left:50%;top:1560px;width:200px;margin-left:-100px;opacity:.95}"""


def get_bg(reel, names, tmp):
    for n in names or []:
        loc = os.path.join(ROOT, reel, 'site', 'a', n)
        dst = os.path.join(tmp, 'bg' + os.path.splitext(n)[1])
        if os.path.isfile(loc): shutil.copy(loc, dst); return os.path.basename(dst)
        r = subprocess.run(['git', 'show', f'HEAD:{reel}/site/a/{n}'], cwd=ROOT, capture_output=True)
        if r.returncode == 0 and r.stdout: open(dst, 'wb').write(r.stdout); return os.path.basename(dst)
    return None


def page(it, bg):
    t = it['title']; longest = max(len(x) for x in t)
    fs = 124 if len(t) <= 2 and longest <= 10 else (112 if longest <= 11 else max(80, int(112 * 11 / longest)))
    st = it.get('stats') or []; vl = max([len(s['value']) for s in st] or [1]); vs = 76 if vl <= 6 else max(44, int(76 * 6 / vl) if len(st) == 2 else int(76 * 12 / max(vl, 12)))
    kick = 'REAL ESTATE · जानकारी' if it['reel'].endswith('_hi') else 'REAL ESTATE · माहिती'
    css = CSS.replace('FS', str(fs)).replace('VS', str(vs))
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>'
            + (f'<div class="bg" style="background-image:url({bg})"></div><div class="tint"></div>' if bg else '')
            + f'<div class="kick">{kick}</div><div class="line"></div><h1>{"<br>".join(html.escape(x) for x in t)}</h1>'
            + (f'<div class="stats">{"".join(f"<div class=s><b>{html.escape(s["value"])}</b><span>{html.escape(s["label"])}</span></div>" for s in st[:2])}</div>' if st else '')
            + '<img class="logo" src="logo_white.png"></body></html>')


def main():
    data = json.load(open(sys.argv[1], encoding='utf-8')); only = set(sys.argv[2:])
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--allow-file-access-from-files'])
        for it in data:
            reel = it['reel']
            if only and reel not in only and os.path.basename(reel) not in only: continue
            tmp = os.path.join('/tmp', 'thumbs', os.path.basename(reel)); shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
            for f in ('Poppins-SemiBold.ttf', 'Poppins-ExtraBold.ttf', 'logo_white.png'): shutil.copy(os.path.join(A, f), tmp)
            bg = get_bg(reel, it.get('bg'), tmp)
            open(os.path.join(tmp, 'thumb.html'), 'w', encoding='utf-8').write(page(it, bg))
            topic = nice(os.path.basename(reel).replace('reel_', ''))
            out = os.path.join(ROOT, reel, 'out'); os.makedirs(out, exist_ok=True)
            dst = os.path.join(out, f'SRS_Dwell_{topic}_thumbnail.jpg')
            pg = b.new_page(viewport={'width': 1080, 'height': 1920}); pg.goto('file://' + os.path.join(tmp, 'thumb.html')); pg.wait_for_timeout(400)
            over = pg.evaluate("[...document.querySelectorAll('h1,.s b')].some(e=>e.scrollWidth>e.clientWidth+2||e.getBoundingClientRect().right>1050)")
            pg.screenshot(path=dst, type='jpeg', quality=90); pg.close()
            print(f'{os.path.basename(dst)}  bg={"yes" if bg else "no"}' + ('  ⚠ text too wide' if over else ''))
        b.close()


if __name__ == '__main__':
    main()
