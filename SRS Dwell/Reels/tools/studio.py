"""SRS Reel Studio - local studio for our HTML reel engine (everything runs on this Mac, no tokens).

  python3 tools/studio.py [--port 4546]        then open http://localhost:4546

What it does: pick a reel, watch it LIVE from site/ code (auto-reloads when the code changes), timeline with clips /
sound effects / voice, circle a frame + note for Claude, render clip by clip with live progress (only chosen clips are
re-rendered), delivery tab (final video, thumbnail, caption), themes -> new reel from a theme.
Notes: <reel>/.review/notes.json (same file tools/review.py uses). Clips: <reel>/site/clips.json or auto from cue_words.json.
"""
import json, os, re, sys, io, time, glob, shutil, threading, subprocess, mimetypes, wave as wavemod
mimetypes.add_type('text/javascript', '.js'); mimetypes.add_type('text/javascript', '.mjs')  # Windows registry may say text/plain; module scripts need JS
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, unquote, parse_qs
from concurrent.futures import ThreadPoolExecutor

BASE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))  # Reels/: tools, engine, sfx, themes, research
# --root <dir>: folder that holds the reel_* project folders (default Reels/). --size WxH: canvas (default 1080x1920).
# Long 16:9 videos: python3 Reels/tools/studio.py --port 4547 --root YouTube/Redevelopment/v1 --size 1920x1080 (one reel_chNN folder per chapter)
ROOT = os.path.abspath(sys.argv[sys.argv.index('--root') + 1]) if '--root' in sys.argv else BASE
CW, CH = (int(v) for v in (sys.argv[sys.argv.index('--size') + 1] if '--size' in sys.argv else '1080x1920').split('x'))
LONG = CW > CH  # landscape long video: no reel length limit, no Instagram caption check, not copied into "All videos & thumbnails"
os.environ['VIEW'] = f'{CW}x{CH}'  # render.py / review.py read the canvas size from here
TOOLS = os.path.join(BASE, 'tools')
PY = sys.executable
STATUS, WAVE = {}, {}

THEMES = [  # only the looks the user actually uses (rejected: light app UI, navy cards without photos)
    {'id': 'index2', 'name': 'Index II v3b', 'sub': 'Main look · navy + gold, photos, cut-outs', 'use': 'Most reels', 'sw': 'linear-gradient(160deg,#22417f,#0a1530)', 'dir': 'reel_rent_vs_buy/site', 'index': 'index.html'},
    {'id': 'duel', 'name': 'Two lanes', 'sub': 'Comparison · A vs B, no photos', 'use': 'Comparing two options', 'sw': 'linear-gradient(90deg,#2a1611 50%,#0c241f 50%)', 'dir': 'reel_rent_vs_buy/site', 'index': 'index_duel.html'},
    {'id': 'documentary', 'name': 'Documentary', 'sub': 'Paper colours, thin line drawings, one big number · no photos', 'use': 'News, statistics, explaining data', 'sw': 'linear-gradient(90deg,#0B1424 33%,#ECEADF 33% 66%,#CDB48C 66%)', 'dir': 'reel_theme_documentary/site', 'index': 'index.html'},
    {'id': 'gold', 'name': 'Gold', 'sub': 'One paper background, glossy gold objects, black pills, green/red badges · no photos', 'use': 'Money, rates, investing, "buy now or wait"', 'sw': 'linear-gradient(160deg,#F4F1E6,#E9C75E)', 'dir': 'reel_theme_gold/site', 'index': 'index.html'},
    {'id': 'ivory', 'name': 'Ivory', 'sub': 'Light look · ivory + gold cards', 'use': 'Explaining a law / case', 'sw': 'linear-gradient(160deg,#f6f1e7,#d9cfbd)', 'dir': 'reel_stalled_redev/site', 'index': 'index.html'},
]


def rdir(reel):
    p = os.path.normpath(os.path.join(ROOT, reel))
    if not p.startswith(ROOT) or not re.fullmatch(r'[A-Za-z0-9_\-]+', reel): raise ValueError('bad reel')
    return p


def title(name):
    """display name with proper case, same rule as the All videos folder: reel_cidco_bid_error -> CIDCO Bid Error"""
    try:
        sys.path.insert(0, TOOLS); from all_videos import nice
        return nice(name.replace('reel_', '')).replace('_', ' ')
    except Exception:
        return ' '.join(w[:1].upper() + w[1:] for w in name.replace('reel_', '').split('_'))


def series(d):
    """(order, title) of one reel. pipeline.json "order" / "title" win; else a topic with "Day 7/20" gives order 7 and "Day 7: Name"; other reels: (None, normal title)"""
    n = os.path.basename(d); j = pj_load(d); o = j.get('order'); t = j.get('title')
    if o is None:
        m = re.search(r'\bDay (\d+)/\d+', j.get('topic') or ''); o = int(m.group(1)) if m else None
        if m and not t: t = f"Day {o}: " + title(re.sub(r'^reel_(ep|day)\d+_', 'reel_', n))
    return o, t or title(n)


def seq(r): return (0, -r['mtime']) if r.get('order') is None else (1, -r['order'])  # a day series goes by day number, latest day on top; everything else newest first


def reels():
    out = []
    for d in sorted(glob.glob(os.path.join(ROOT, 'reel_*'))):
        if os.path.basename(d).startswith('reel_theme_'): continue  # look templates (Gold, Documentary), not reels
        if not os.path.isfile(os.path.join(d, 'site', 'index.html')) or not os.path.isfile(os.path.join(d, 'site', 'scenes.js')): continue
        n = os.path.basename(d); v = final_video(d); th = glob.glob(os.path.join(d, 'out', '*thumbnail*.jpg')); m = os.path.getmtime(os.path.join(d, 'site', 'scenes.js'))
        o, tt = series(d)
        out.append({'name': n, 'title': tt, 'order': o, 'mtime': m, 'date': time.strftime('%d %b %Y', time.localtime(m)), 'script': os.path.exists(os.path.join(d, 'script.md')),
                    'voice': os.path.exists(os.path.join(d, 'vo.mp3')), 'video': bool(v), 'thumb': bool(th), 'thumbFile': os.path.basename(max(th, key=os.path.getmtime)) if th else None})
    return sorted(out, key=seq)


def final_video(d):
    # final = SRS_*.mp4 or a YouTube-title name; skip work files (full, p1.., parts, previews)
    work = re.compile(r'^(full|p\d+|part\d*|c_\d+|preview.*|test.*|tmp.*)\.mp4$', re.I)
    fs = [f for f in glob.glob(os.path.join(d, 'out', '*.mp4')) if not work.match(os.path.basename(f))]
    return os.path.basename(max(fs, key=os.path.getmtime)) if fs else None


def site_mtime(d):
    fs = glob.glob(os.path.join(d, 'site', '*.js')) + glob.glob(os.path.join(d, 'site', '*.html')) + glob.glob(os.path.join(d, 'site', 'a', '*')) + [os.path.join(d, 'site', 'a')]
    return max((os.path.getmtime(f) for f in fs if '_studio_mock' not in f), default=0)


def wave(d, n=600):
    src = next((os.path.join(d, f) for f in ('vo_t.wav', 'vo.mp3') if os.path.exists(os.path.join(d, f))), None)
    if not src: return []
    key = (src, os.path.getmtime(src))
    if WAVE.get(d, (None,))[0] != key:
        import numpy as np
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
        seg = max(1, len(x) // n); WAVE[d] = (key, [round(float(np.abs(x[i * seg:(i + 1) * seg]).max()), 2) for i in range(n)], len(x) / 8000)
    return WAVE[d][1]


def clips(d, end):
    p = os.path.join(d, 'site', 'clips.json')
    if os.path.exists(p):
        c = json.load(open(p, encoding='utf-8'))
    else:
        c = []; cw = os.path.join(d, 'cue_words.json')
        if os.path.exists(cw):
            w = json.load(open(cw, encoding='utf-8')); start = 0.0; words = []
            for i, x in enumerate(w):
                words.append(x['w']); nxt = w[i + 1]['s'] if i + 1 < len(w) else end
                brk = re.search(r'[।.?!]$', x['w']) or nxt - x.get('e', x['s']) > 0.3
                if brk and nxt - start >= 2.0 and i + 1 < len(w):
                    c.append([round(start, 2), round(nxt - 0.1, 2), ' '.join(words[:4])]); start = round(nxt - 0.1, 2); words = []
            c.append([round(start, 2), end, ' '.join(words[:4]) or 'End'])
        else:
            k = 0.0
            while k < end: c.append([k, min(end, k + 6), f'{k:.0f}-{min(end, k + 6):.0f} s']); k += 6
    c = [x for x in c if x[0] < end]
    if c: c[-1][1] = end
    return c


def npath(d): return os.path.join(d, '.review', 'notes.json')


def notes_load(d):
    return json.load(open(npath(d), encoding='utf-8')) if os.path.exists(npath(d)) else []


def notes_save(d, n):
    os.makedirs(os.path.dirname(npath(d)), exist_ok=True)
    gi = os.path.join(d, '.review', '.gitignore')
    if not os.path.exists(gi): open(gi, 'w').write('*\n')
    json.dump(n, open(npath(d), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


# ---------- before / after frame of every note ----------
SHOTLOCK = threading.Lock(); BA_BUSY = set()


def ba_dir(d): return os.path.join(d, '.review', 'ba')


def ba_shot(d, nid, t, kind):
    key = (d, nid, kind)
    if key in BA_BUSY: return
    BA_BUSY.add(key)

    def work():
        out = ba_dir(d); tmp = os.path.join(out, f'tmp_{nid}_{kind}')
        try:
            with SHOTLOCK:
                os.makedirs(tmp, exist_ok=True)
                run([PY, os.path.join(TOOLS, 'render.py'), 'shots', f'{float(t):.3f}', 'x', tmp], d)
                fs = glob.glob(os.path.join(tmp, '*.jpg'))
                if fs: shutil.move(fs[0], os.path.join(out, f'{nid}_{kind}.jpg'))
        except Exception as e:
            print('ba_shot', e, flush=True)
        finally:
            shutil.rmtree(tmp, ignore_errors=True); BA_BUSY.discard(key)
    threading.Thread(target=work, daemon=True).start()


def notes_view(d):
    n = notes_load(d)
    for x in n:
        b = os.path.exists(os.path.join(ba_dir(d), f"{x['id']}_before.jpg")); a = os.path.exists(os.path.join(ba_dir(d), f"{x['id']}_after.jpg"))
        if x.get('status') == 'fixed' and b and not a: ba_shot(d, x['id'], x['t'], 'after')
        x['ba'] = {'before': b, 'after': a}
    return n


# ---------- instant tweaks (move / resize / hide one element) kept in site/tweaks.json + a managed block at the end of scenes.js ----------
TW_A, TW_B = '/*STUDIO-TWEAKS-BEGIN', '/*STUDIO-TWEAKS-END*/'


def tweaks_write(d, tw):
    json.dump(tw, open(os.path.join(d, 'site', 'tweaks.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    p = os.path.join(d, 'site', 'scenes.js'); src = open(p, encoding='utf-8').read()
    if TW_A in src: src = src[:src.index(TW_A)].rstrip() + '\n'
    live = [t for t in tw if t.get('dx') or t.get('dy') or t.get('hide') or abs(t.get('s', 1) - 1) > 1e-6]
    if live:
        src += ("\n" + TW_A + " (Reel Studio makes this block from site/tweaks.json - do not edit by hand; Claude folds these into the code above)*/\n"
                ";(function(){const T=" + json.dumps(live, ensure_ascii=False) + ";const B=buildScenes;buildScenes=function(){B.apply(this,arguments);"
                "const tx=o=>(o.html||'').replace(/<[^>]*>/g,'').replace(/\\s+/g,' ').trim().slice(0,24);"
                "for(const k of T){const g=k.sig,o=ITEMS.find(o=>!o._tw&&Math.abs(o.t0-g.t0)<.011&&Math.abs(o.x-g.x)<1&&Math.abs(o.y-g.y)<1&&(g.img?o.img===g.img:tx(o)===g.txt));if(!o)continue;"
                "o._tw=1;o._ox=o.x;o._oy=o.y;o.x+=k.dx||0;o.y+=k.dy||0;if(o.moves)o.moves.forEach(m=>{if(m.x!==undefined)m.x+=k.dx||0;if(m.y!==undefined)m.y+=k.dy||0});"
                "if(k.s&&k.s!==1){const f=o.fn;o.fn=(t,lt,oo)=>{const z=(f&&f(t,lt,oo))||{};z.s=(z.s||1)*k.s;return z}}if(k.hide)o.t1=o.t0-1}}})();\n" + TW_B + "\n")
    open(p, 'w', encoding='utf-8').write(src)


def tweak(d, b):
    p = os.path.join(d, 'site', 'tweaks.json'); tw = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else []
    g = b['sig']; key = lambda t: (round(t['sig']['t0'], 2), t['sig'].get('img'), t['sig'].get('txt'), round(t['sig']['x']), round(t['sig']['y']))
    cur = next((t for t in tw if key(t) == key({'sig': g})), None)
    if b.get('reset'):
        tw = [t for t in tw if t is not cur]
    else:
        if not cur: cur = {'sig': g, 'desc': b.get('desc', ''), 'dx': 0, 'dy': 0, 's': 1, 'hide': False}; tw.append(cur)
        cur['dx'] += b.get('dx', 0); cur['dy'] += b.get('dy', 0); cur['s'] = round(max(.3, min(3, cur['s'] * b.get('s', 1))), 4)
        if 'hide' in b: cur['hide'] = bool(b['hide'])
    tweaks_write(d, tw); return tw


# ---------- pipeline: topic -> script -> voice -> look -> images -> scenes -> render -> delivery ----------
JOBS = {}
TOPICS = os.path.join(BASE, 'research', 'topics.json')


def pj_load(d):
    p = os.path.join(d, 'pipeline.json'); return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}


def pj_save(d, j): json.dump(j, open(os.path.join(d, 'pipeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def topics_load(): return json.load(open(TOPICS, encoding='utf-8')) if os.path.exists(TOPICS) else []


def image_prompts(d):
    p = os.path.join(d, 'image_prompts.md'); out = []
    if not os.path.exists(p): return None
    sec = ''
    for ln in open(p, encoding='utf-8').read().split('\n'):
        if ln.startswith('## '): sec = ln[3:].strip(); continue
        m = re.match(r'^[-*\s]*`?([A-Za-z][A-Za-z0-9]*_[A-Za-z0-9_]+)`?\s*(\([^)]*\))?\s*:\s*(.{30,})$', ln)
        if not m: continue
        i = m.group(1); have = sorted(glob.glob(os.path.join(d, 'site', 'a', i + '.*'))) or sorted(glob.glob(os.path.join(d, 'raw', i + '.*'))) or sorted(glob.glob(os.path.join(d, 'site', 'a', i + '_[a-d].*')))  # _a, _b = variants of one prompt
        out.append({'id': i, 'size': (m.group(2) or '').strip('()'), 'sec': sec, 'prompt': m.group(3).strip(), 'have': bool(have),
                    'img': ('/r/%s/%s/%s' % (os.path.basename(d), 'site/a' if '/site/a/' in have[0] else 'raw', os.path.basename(have[0]))) if have else None})
    return out


QC_CACHE = {}


def qc_checks(d, probe=True):
    """automatic quality gate for the final video: every item must be green before publishing"""
    v = final_video(d); out = []; sp = os.path.join(d, 'script.md'); txt = open(sp, encoding='utf-8').read() if os.path.exists(sp) else ''
    cap = caption(d); tags = re.findall(r'#\S+', cap); th = glob.glob(os.path.join(d, 'out', '*thumbnail*.jpg'))
    opn = [n for n in notes_load(d) if n.get('status') != 'fixed']; sc = os.path.join(d, 'site', 'scenes.js')
    out.append({'name': 'Fact-check table', 'ok': bool(re.search(r'fact-?check', txt, re.I)), 'info': 'in script.md' if txt else 'no script.md'})
    out.append({'name': 'ElevenLabs block', 'ok': '## ElevenLabs' in txt, 'info': ''})
    if v and not probe and QC_CACHE.get(d, (None,))[0] != (os.path.join(d, 'out', v), os.path.getmtime(os.path.join(d, 'out', v))):
        out.append({'name': 'Final video', 'ok': True, 'info': v})  # board view: skip the slow ffmpeg probe
    elif v:
        f = os.path.join(d, 'out', v); key = (f, os.path.getmtime(f))
        if QC_CACHE.get(d, (None,))[0] != key:
            dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0)
            r = subprocess.run(['ffmpeg', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
            m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); wh = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().strip(',')
            QC_CACHE[d] = (key, dur, float(m[-1]) if m else None, wh)
        _, dur, lufs, wh = QC_CACHE[d]
        out.append({'name': f'Video {CW}x{CH}', 'ok': wh == f'{CW},{CH}', 'info': wh.replace(',', 'x')})
        out.append({'name': 'Length' if LONG else 'Length 30-90 s', 'ok': LONG or 30 <= dur <= 90, 'info': f'{dur:.1f} s'})
        out.append({'name': 'Loudness -17 to -13 LUFS', 'ok': lufs is not None and -17 <= lufs <= -13, 'info': f'{lufs} LUFS'})
        out.append({'name': 'Video newer than code (fresh)', 'ok': os.path.getmtime(f) >= os.path.getmtime(sc) - 2, 'info': ''})
    else:
        out.append({'name': 'Final video', 'ok': False, 'info': 'not rendered yet'})
    out.append({'name': 'Open notes 0', 'ok': not opn, 'info': f'{len(opn)} open'})
    out.append({'name': 'Thumbnail', 'ok': bool(th), 'info': os.path.basename(th[0]) if th else 'none'})
    yt = youtube(d); out.append({'name': 'YouTube title + description + tags', 'ok': all(yt.values()), 'info': f"title {len(yt['title'])} chars" if yt['title'] else 'no ## YouTube in script.md'})
    if not LONG: out.append({'name': 'Caption + 5 hashtags', 'ok': bool(cap) and len(tags) == 5, 'info': f'{len(tags)} hashtags' if cap else 'no caption'})
    return out


def pipeline(d, probe=True):
    reel = os.path.basename(d); pj = pj_load(d); ex = lambda *a: os.path.exists(os.path.join(d, *a)); nm = reel.replace('reel_', '')
    sc = os.path.join(d, 'site', 'scenes.js'); code = open(sc, encoding='utf-8').read() if os.path.exists(sc) else ''
    theme = (json.load(open(os.path.join(d, 'theme.json')))['theme'] if ex('theme.json') else None)
    pr = image_prompts(d); v = final_video(d); notes = [n for n in notes_load(d) if n.get('status') != 'fixed']
    dur = WAVE[d][2] if d in WAVE and len(WAVE[d]) > 2 else None
    th = glob.glob(os.path.join(d, 'out', '*thumbnail*.jpg')); job = JOBS.get(reel)
    built = bool(code) and 'Claude writes the scenes here' not in code
    qc = qc_checks(d, probe) if built else [{'name': 'Final video', 'ok': False, 'info': 'not yet'}]
    fresh = bool(v) and os.path.getmtime(os.path.join(d, 'out', v)) >= os.path.getmtime(sc) - 2
    need = [x for x in (pr or []) if not x['have']]
    st = [
        {'id': 'topic', 'name': 'Topic', 'who': 'Chat with Claude', 'done': bool(pj.get('topic')) or ex('script.md'), 'info': pj.get('topic') or ('set by the script' if ex('script.md') else 'no topic picked yet'),
         'ask': 'mala viral topics de (5-6), pratyek sathi hook ani ka chalel te sang; topics research/topics.json madhe tak mhanje Studio madhe distil'},
        {'id': 'script', 'name': 'Script', 'who': 'Claude → your approval', 'done': ex('script.md') and bool(pj.get('script_ok') or ex('vo.mp3')), 'has': ex('script.md'),
         'info': ('script.md ready · ' + ('approved ✓' if (pj.get('script_ok') or ex('vo.mp3')) else 'waiting for your approval')) if ex('script.md') else 'no script yet',
         'ask': f"{nm}: ya topic var script de — Promise → Value 1 → Loop 1 → Value 2 → Loop 2 → Value 3 → CTA, fact table sobat, alt hooks ani caption sobat" + (f" (topic: {pj.get('topic')})" if pj.get('topic') else '')},
        {'id': 'voice', 'name': 'Voice', 'who': 'You (ElevenLabs)' if not ex('vo.mp3') else 'Claude (pause trim + timings)', 'done': ex('vo.mp3') and ex('cue_words.json'), 'has': ex('vo.mp3'), 'job': job,   # the pause trim (vo_t.*) is only a cache: Render runs trim.py itself when it is missing
         'info': ('vo.mp3 ✓ · ' + ('pauses cut ✓ · ' if (ex('vo_t.wav') or v) else 'pauses cut at render · ') + ('word timings ✓' if ex('cue_words.json') else 'word timings pending')) if ex('vo.mp3') else 'Export the mp3 from ElevenLabs and drop it here',
         'ask': f"{nm}: voice file takli ahe (vo.mp3) — cue words tapas ani pudhe ja"},
        {'id': 'look', 'name': 'Look', 'who': 'Chat with Claude', 'done': bool(theme) or built, 'info': next((t['name'] for t in THEMES if t['id'] == theme), 'set' if built else 'no look picked'), 'ask': ''},
        {'id': 'images', 'name': 'Images', 'who': 'Claude prompts → you add images', 'done': (pr is not None and not need) or (pr is None and (theme in ('documentary', 'gold') or built)), 'prompts': pr,
         'info': (f"{len(pr) - len(need)} / {len(pr)} images in" if pr is not None else ('this look needs no images' if theme in ('documentary', 'gold') else 'no image prompts yet')),
         'ask': f"{nm}: image prompts de — pratyek prompt vegla, copy button sobat, image_prompts.md madhe tak" if pr is None else f"{nm}: images taklya ahet (raw/) — watermark/cut-out karun site/a madhe ghe"},
        {'id': 'scenes', 'name': 'Animation', 'who': 'Claude', 'done': built and not notes, 'info': ('scenes ready · ' + (f'{len(notes)} notes open' if notes else 'no notes')) if built else 'scenes not written yet',
         'ask': f"{nm}: video banav (scenes lihi) — voice cue nusar, safe zone madhe" if not built else f"{nm}: Studio notes fix kar"},
        {'id': 'render', 'name': 'Render', 'who': 'You (Render button)', 'done': fresh, 'info': (v + (' · fresh' if fresh else ' · code changed since, render again')) if v else 'not rendered yet', 'ask': ''},
        {'id': 'delivery', 'name': 'Thumbnail + caption', 'who': 'Claude', 'done': bool(v) and bool(th) and bool(caption(d)) and all(youtube(d).values()), 'info': ('thumbnail ' + ('✓' if th else '✗') + ' · caption ' + ('✓' if caption(d) else '✗') + ' · YouTube ' + ('✓' if all(youtube(d).values()) else '✗')),
         'ask': f"{nm}: thumbnail ani caption de"},
        {'id': 'qc', 'name': 'QC check', 'who': 'Automatic', 'checks': qc, 'done': all(c['ok'] for c in qc),
         'info': f"{sum(c['ok'] for c in qc)} / {len(qc)} checks pass" ,
         'ask': f"{nm}: QC madhe lal aslele mudde fix kar: " + ', '.join(c['name'] for c in qc if not c['ok'])},
        {'id': 'publish', 'name': 'Publish', 'who': 'You (only when you say)', 'done': bool(posted_on(d, pj)), 'info': ('posted ✓ ' + str(posted_on(d, pj))) if posted_on(d, pj) else 'git push and Instagram, only after your yes',
         'ask': f"{nm}: git push kar"},
    ]
    seen = False
    for x in st:
        x['state'] = 'done' if x['done'] else ('wait' if seen else 'now')
        if not x['done']: seen = True
    return {'stages': st, 'topic': pj.get('topic'), 'job': job}


def voice_job(d):
    """after a voice upload: trim pauses (never speed up), then word timings with Whisper"""
    reel = os.path.basename(d); JOBS[reel] = {'state': 'run', 'step': 'cutting pauses', 't0': time.time()}
    try:
        for f in ('vo_t.f32', 'vo_t.wav', 'cue_words.json'):
            fp = os.path.join(d, f)
            if os.path.exists(fp): os.replace(fp, fp + '.prev')
        out = run([PY, os.path.join(TOOLS, 'trim.py')], d); JOBS[reel]['step'] = 'finding word timings (Whisper)'
        try:
            run([PY, os.path.join(TOOLS, 'cues.py')], d); JOBS[reel] = {'state': 'done', 'step': 'voice ready', 'msg': out.strip()[-80:]}
        except Exception as e:
            JOBS[reel] = {'state': 'done', 'step': 'pauses cut; Claude will do the word timings', 'msg': str(e)[-200:]}
        WAVE.pop(d, None)
    except Exception as e:
        JOBS[reel] = {'state': 'error', 'step': 'error', 'msg': str(e)[-300:]}


def upload(d, kind, name, data):
    stamp = time.strftime('%m%d_%H%M%S')
    if kind == 'voice':
        if not name.lower().endswith(('.mp3', '.wav', '.m4a')): raise ValueError('drop an mp3 / wav / m4a file')
        dst = os.path.join(d, 'vo.mp3')
        if os.path.exists(dst): os.replace(dst, os.path.join(d, f'vo_prev_{stamp}.mp3'))
        if name.lower().endswith('.mp3'): open(dst, 'wb').write(data)
        else:
            tmp = os.path.join(d, 'vo_upload' + os.path.splitext(name)[1]); open(tmp, 'wb').write(data)
            run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-c:a', 'libmp3lame', '-b:a', '192k', dst], d); os.remove(tmp)
        threading.Thread(target=voice_job, args=(d,), daemon=True).start(); return {'ok': 1, 'file': 'vo.mp3'}
    if kind == 'image':
        i = re.sub(r'[^A-Za-z0-9_]', '', name.rsplit('.', 1)[0]); ext = name.rsplit('.', 1)[-1].lower()
        if ext not in ('jpg', 'jpeg', 'png', 'webp') or not i: raise ValueError('drop a jpg / png / webp image')
        os.makedirs(os.path.join(d, 'raw'), exist_ok=True)
        for old in glob.glob(os.path.join(d, 'raw', i + '.*')): os.replace(old, os.path.join(d, 'raw', f'{i}_prev_{stamp}' + os.path.splitext(old)[1]))
        open(os.path.join(d, 'raw', f'{i}.{ext}'), 'wb').write(data); return {'ok': 1, 'file': f'raw/{i}.{ext}'}
    raise ValueError('bad kind')


def caption(d):
    """'## Short caption' in script.md; older reels keep it in caption.md instead"""
    p = os.path.join(d, 'script.md')
    m = re.search(r'## Short caption\s*\n(.*?)(?:\n## |\n---|\Z)', open(p, encoding='utf-8').read(), re.S) if os.path.exists(p) else None
    if m: return m.group(1).strip()
    c = os.path.join(d, 'caption.md')
    if not os.path.exists(c): return ''
    t = open(c, encoding='utf-8').read().strip()
    return re.sub(r'^# [^\n]*\n+', '', t).strip()  # drop a '# Caption - ...' heading line


def youtube(d):
    """'## YouTube' in script.md with '### Title' / '### Description' / '### Tags' -> dict (empty strings if missing)"""
    out = {'title': '', 'description': '', 'tags': ''}
    m = None
    for f in ('script.md', 'youtube.md'):  # youtube.md = reels that have no script.md
        p = os.path.join(d, f)
        if os.path.exists(p): m = re.search(r'## YouTube\s*\n(.*?)(?:\n## |\Z)', open(p, encoding='utf-8').read(), re.S)
        if m: break
    if not m: return out
    for k in out:
        n = re.search(r'### ' + k + r'\s*\n(.*?)(?:\n### |\Z)', m.group(1), re.S | re.I)
        if n: out[k] = n.group(1).strip()
    return out


def run(cmd, cwd, env=None):
    r = subprocess.run(cmd, cwd=cwd, env=dict(os.environ, **(env or {})), capture_output=True, text=True)
    if r.returncode: raise RuntimeError((r.stderr or r.stdout)[-600:])
    return r.stdout + r.stderr


# ---------- "Send to Claude": the Studio hands the open notes straight to Claude Code (headless `claude -p`) ----------
CLAUDE = {}
CLAUDE_TOOLS = ['Read', 'Edit', 'Write', 'Glob', 'Grep', 'Bash(python3 tools/review.py:*)', 'Bash(python3 tools/render.py:*)']


def claude_bin():
    return shutil.which('claude') or next((f for f in (os.path.expanduser('~/.local/bin/claude'), '/opt/homebrew/bin/claude', '/usr/local/bin/claude') if os.path.exists(f)), None)


def claude_run(reel, msg):
    d = rdir(reel); st = CLAUDE[reel] = {'state': 'running', 't0': time.time(), 'step': 'Claude is starting…', 'reply': '', 'tools': 0}
    exe = claude_bin()
    if not exe:
        st.update(state='error', reply='claude CLI not found. Install Claude Code in Terminal.'); return
    prompt = (msg + "\n\n---\nSent straight from Reel Studio (the user pressed 'Send to Claude'). Fix every open note: first look at the frames with "
              f"python3 tools/review.py notes {reel}, then change the code in {reel}/site/, and for every note run "
              f"python3 tools/review.py fix {reel} <id> \"short English reply\". Do not render, do not git commit or push. "
              "Then add one short line per general lesson (what the user did not like and what to do instead) to research/REEL_NOTES_LESSONS.md under today\'s date, so the next reels avoid it. End with a 2-3 line English summary for the user (plain bullets, no bold).")
    env = {k: v for k, v in os.environ.items() if not k.startswith('CLAUDE') and k != 'ANTHROPIC_BASE_URL'}
    env['PATH'] = env.get('PATH', '/usr/bin:/bin') + ':' + os.path.expanduser('~/.local/bin') + ':/opt/homebrew/bin'
    os.makedirs(os.path.join(d, '.review'), exist_ok=True); log = open(os.path.join(d, '.review', 'claude_log.jsonl'), 'a', encoding='utf-8')
    try:
        pr = st['proc'] = subprocess.Popen([exe, '-p', prompt, '--output-format', 'stream-json', '--verbose', '--permission-mode', 'acceptEdits', '--allowedTools', *CLAUDE_TOOLS],
                                           cwd=ROOT, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        for line in pr.stdout:
            log.write(line)
            try: ev = json.loads(line)
            except ValueError: st['step'] = line.strip()[:160] or st['step']; continue
            if ev.get('type') == 'assistant':
                for c in ev.get('message', {}).get('content', []):
                    if c.get('type') == 'text' and c.get('text', '').strip(): st['step'] = c['text'].strip().splitlines()[0][:160]
                    if c.get('type') == 'tool_use':
                        st['tools'] += 1; i = c.get('input', {})
                        st['step'] = c.get('name', '') + ' · ' + os.path.basename(str(i.get('file_path') or i.get('command') or i.get('pattern') or ''))[:120]
            if ev.get('type') == 'result':
                st['reply'] = ev.get('result') or ''; st['state'] = 'error' if ev.get('is_error') else 'done'
        pr.wait()
        if st['state'] == 'running': st.update(state='error' if pr.returncode else 'done', reply=st['reply'] or st['step'])
        if st['state'] == 'error' and any(k in st['reply'] for k in ('Not logged in', '/login', 'authenticate', 'OAuth')):
            st.update(state='error', reply='The Claude CLI login has expired. Run claude once in Terminal, type /login, then send again.')
    except Exception as e:
        st.update(state='error', reply=str(e)[-300:])
    finally:
        log.close(); st.pop('proc', None); st['took'] = round(time.time() - st['t0'])


def claude_view(reel):
    st = CLAUDE.get(reel, {'state': 'idle'}); return {k: v for k, v in st.items() if k != 'proc'}


def render(reel, end, cl, only):
    d = rdir(reel); st = STATUS[reel] = {'state': 'running', 'step': 'audio', 't0': time.time(), 'msg': '', 'clips': [{'state': 'wait', 'frac': 0} for _ in cl]}
    try:
        out = os.path.join(d, 'out'); cdir = os.path.join(out, 'clips'); os.makedirs(cdir, exist_ok=True)
        if not os.path.exists(os.path.join(d, 'vo_t.f32')) and os.path.exists(os.path.join(d, 'vo.mp3')): run([PY, os.path.join(TOOLS, 'trim.py')], d)
        novoice = not os.path.exists(os.path.join(d, 'vo_t.f32'))
        run([PY, os.path.join(TOOLS, 'render.py'), 'sfx', '0', '0', 'out/sfx.json'], d)
        if novoice:  # no voice yet: silent track so the render still works
            run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-t', str(end), '-c:a', 'aac', '-b:a', '128k', 'out/mix.m4a'], d)
        else:
            run([PY, os.path.join(TOOLS, 'audio.py')], d, {'END': str(end), 'FXG': '0.24', 'DUCK': '0.4'})
        st['step'] = 'video'
        mp = os.path.join(cdir, 'meta.json'); meta = json.load(open(mp)) if os.path.exists(mp) else {}
        todo = []
        for i, c in enumerate(cl):
            f = os.path.join(cdir, f'c_{i:02d}.mp4')
            if (only is None or i in only) or not os.path.exists(f) or meta.get(str(i)) != [c[0], c[1]]: todo.append(i)
            else: st['clips'][i] = {'state': 'done', 'frac': 1, 'kept': True}

        def one(i):
            a, b = cl[i][0], cl[i][1]; st['clips'][i] = {'state': 'run', 'frac': 0}
            p = subprocess.Popen([PY, os.path.join(TOOLS, 'render.py'), 'video', str(a), str(b), f'out/clips/c_{i:02d}.mp4'], cwd=d, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
            for line in p.stdout:
                m = re.match(r'(\d+) ', line)
                if m: st['clips'][i]['frac'] = max(0, min(.99, (int(m.group(1)) - a * 30) / max(1, (b - a) * 30)))
                if 'PAGEERR' in line: st['msg'] = line.strip()[:200]
            if p.wait(): raise RuntimeError(f'clip {i} failed')
            st['clips'][i] = {'state': 'done', 'frac': 1}; meta[str(i)] = [a, b]

        with ThreadPoolExecutor(3) as ex: list(ex.map(one, todo))
        json.dump(meta, open(mp, 'w'))
        st['step'] = 'join'
        open(os.path.join(cdir, 'list.txt'), 'w').write(''.join(f"file c_{i:02d}.mp4\n" for i in range(len(cl))))
        run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', 'list.txt', '-c', 'copy', '../full.mp4'], cdir)
        st['step'] = 'encode'
        name = final_video(d) or (f"mr.sachinx191_{reel.replace('reel_', '')}.mp4" if 'mr.sachinx191' in ROOT else f"SRS_Dwell_{reel.replace('reel_', '')}.mp4")  # no SRS branding on the trading page
        br = '10000k' if LONG else f"{int(min(4500, max(1800, 26 * 8192 / end - 128)))}k"
        vf = ['-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-color_range', 'tv']
        sys.path.insert(0, TOOLS); import encoder; enc = encoder.pick(); st['encoder'] = enc  # ENCODER env: libx264 (CPU, default) or a GPU encoder
        if enc == 'libx264':
            run(['ffmpeg', '-v', 'error', '-y', '-i', 'full.mp4', '-c:v', 'libx264', '-preset', 'slow', '-b:v', br, '-pass', '1', *vf, '-an', '-f', 'mp4', os.devnull], out)
            vargs = ['-c:v', 'libx264', '-preset', 'slow', '-b:v', br, '-pass', '2']
        else: vargs = encoder.final_args(br, enc)
        run(['ffmpeg', '-v', 'error', '-y', '-i', 'full.mp4', '-i', 'mix.m4a', '-map', '0:v', '-map', '1:a', *vargs, *vf,
             '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', name], out)
        st['step'] = 'check'
        r = subprocess.run(['ffmpeg', '-i', name, '-af', 'ebur128', '-f', 'null', '-'], cwd=out, capture_output=True, text=True).stderr
        m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r)
        st.update(state='done', step='done', file=name, size=round(os.path.getsize(os.path.join(out, name)) / 1e6, 1), lufs=float(m[-1]) if m else None,
                  took=round(time.time() - st['t0']), rendered=len(todo))
        try: LONG or run([PY, os.path.join(TOOLS, 'all_videos.py'), reel], ROOT)  # copy into "All videos & thumbnails"
        except Exception: pass
    except Exception as e:
        st.update(state='error', msg=str(e)[-500:])



PHASE = {'topic': 'idea', 'script': 'idea', 'voice': 'make', 'look': 'make', 'images': 'make', 'scenes': 'build', 'render': 'finish', 'delivery': 'finish', 'qc': 'finish', 'publish': 'ready'}


def posted_on(d, pj):
    """date the reel went live: the Studio 'Mark as posted' flag, else the Gallery's YouTube 'Mark posted' (research/youtube_posted.json, key = reel name without reel_)"""
    if pj.get('posted'): return pj['posted']
    k = os.path.basename(d)[5:].lower()
    return next((v for kk, v in yt_load().items() if kk.lower() == k), None)


def board():
    """every Studio reel with its current stage: the Home page and its 'Needs you' list"""
    out = []
    for r in reels():
        d = rdir(r['name'])
        try: pp = pipeline(d, probe=False)
        except Exception as e: out.append(dict(r, stage=None, phase='idea', err=str(e)[:120])); continue
        st = pp['stages']; now = next((x for x in st if x['state'] == 'now'), None); pj = pj_load(d)
        opn = len([n for n in notes_load(d) if n.get('status') != 'fixed'])
        test = r['name'] in ('reel_new_reel', 'reel_studio_test') or r['name'].startswith('reel_theme_')  # Studio's own template / test reels
        out.append(dict(r, test=test, topic=pp.get('topic'), done=sum(x['state'] == 'done' for x in st), total=len(st), notes=opn, posted=posted_on(d, pj),
                        stage=now and {'id': now['id'], 'name': now['name'], 'who': now['who'], 'info': now['info']},
                        phase='posted' if (posted_on(d, pj) or not now) else PHASE.get(now['id'], 'build'),
                        you=bool(now) and not posted_on(d, pj) and now['who'].startswith('You')))
    return out


ALLV = os.path.join(BASE, 'All videos & thumbnails')
YTP = os.path.join(BASE, 'research', 'youtube_posted.json')  # {"<Topic>": "YYYY-MM-DD"} = video already posted on YouTube (Gallery toggle)


def yt_load():
    try: return json.load(open(YTP, encoding='utf-8'))
    except (OSError, ValueError): return {}


def yt_mark(key, on):
    y = yt_load()
    if on: y[key] = time.strftime('%Y-%m-%d')
    else: y.pop(key, None)
    json.dump(dict(sorted(y.items())), open(YTP, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); return y


def all_videos():
    """every finished video from the "All videos & thumbnails" folder (all 33, even when a reel's out/ copy is gone), newest first;
    matched back to its Studio reel when there is one, for caption + YouTube text"""
    vd, td = os.path.join(ALLV, 'Videos'), os.path.join(ALLV, 'Thumbnails')
    reel_by_key = {title(os.path.basename(d)).replace(' ', '_'): d for d in glob.glob(os.path.join(ROOT, 'video_creation', 'reels', 'reel_*')) + glob.glob(os.path.join(ROOT, 'reel_*'))}
    out = []; yt = yt_load()
    for f in sorted(glob.glob(os.path.join(vd, '*.mp4'))):
        b = os.path.basename(f); m = re.match(r'^(\d+)_(.+)_(\d{4}-\d{2}-\d{2})\.mp4$', b)
        if not m: continue
        key = m.group(2); th = os.path.join(td, b[:-4] + '.jpg'); d = reel_by_key.get(key)
        out.append({'file': b, 'n': int(m.group(1)), 'key': key, 'yt': yt.get(key), 'title': key.replace('_', ' '), 'date': time.strftime('%d %b %Y', time.strptime(m.group(3), '%Y-%m-%d')),
                    'thumb': os.path.basename(th) if os.path.exists(th) else None, 'size': round(os.path.getsize(f) / 1e6, 1),
                    'reel': os.path.basename(d) if d and os.path.dirname(d) == ROOT and os.path.isfile(os.path.join(d, 'site', 'scenes.js')) else None,
                    'caption': caption(d) if d else '', 'youtube': youtube(d) if d else {'title': '', 'description': '', 'tags': ''}})
    return sorted(out, key=lambda r: -r['n'])


def gallery():
    """every reel that has a final video (newest first)"""
    out = []
    for d in glob.glob(os.path.join(ROOT, 'reel_*')):
        v = final_video(d)
        if not v or os.path.basename(d) == 'reel_studio_test': continue
        th = glob.glob(os.path.join(d, 'out', '*thumbnail*.jpg')); f = os.path.join(d, 'out', v)
        o, tt = series(d)
        out.append({'name': os.path.basename(d), 'title': tt, 'order': o, 'video': v, 'thumb': os.path.basename(max(th, key=os.path.getmtime)) if th else None, 'size': round(os.path.getsize(f) / 1e6, 1),
                    'mtime': os.path.getmtime(f), 'date': time.strftime('%d %b %Y', time.localtime(os.path.getmtime(f))), 'caption': caption(d), 'youtube': youtube(d),
                    'studio': os.path.isfile(os.path.join(d, 'site', 'index.html')) and os.path.isfile(os.path.join(d, 'site', 'scenes.js'))})
    return sorted(out, key=seq)


SFXLIB = {}
SFX_MR = {'chime_rise': 'rising digital chime', 'paper_rustle': 'crisp paper rustle', 'pop_ui': 'crisp UI pop', 'whoosh_deep': 'deep cinematic whoosh', 'typing': 'fast keyboard typing',
          'impact_bass': 'punchy bass impact', 'pop_bubbles': 'rapid bubble pops', 'laser_zap': 'sci-fi laser zap', 'chime_magic': 'sparkly magic chime', 'water_drop': 'water drop splash',
          'whoosh': 'air whoosh', 'swoosh': 'soft whoosh', 'rewind': 'rewind', 'impact': 'heavy hit', 'boom': 'boom', 'thud': 'thud', 'stamp': 'stamp', 'pop': 'pop', 'coin': 'coin',
          'coins': 'coins', 'paper': 'paper', 'ticks': 'counting ticks', 'buzz': 'wrong buzz', 'alert': 'alert', 'ding': 'correct ding', 'chime': 'chime', 'question': 'question', 'reveal': 'reveal',
          'scratch': 'scratch', 'riser': 'riser', 'heart': 'heartbeat', 'clock': 'clock', 'pen': 'pen', 'click': 'click', 'cheer': 'cheer', 'chisel': 'chisel', 'brush': 'brush',
          'tutari': 'tutari horn', 'dhol': 'dhol drum', 'bell': 'bell', 'rumble': 'rumble', 'sparkle': 'sparkle', 'wind': 'wind', 'rain': 'rain', 'thunder': 'thunder'}


def sfx_ns():
    if 'ns' not in SFXLIB:  # only the synth part of tools/audio.py (everything before the mix section)
        src = open(os.path.join(TOOLS, 'audio.py'), encoding='utf-8').read().split('\nimport os; END=')[0]
        ns = {'__file__': os.path.join(TOOLS, 'audio.py')}; exec(compile(src, 'audio_synth', 'exec'), ns); SFXLIB['ns'] = ns; SFXLIB['wav'] = {}
        recorded = sorted(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(BASE, 'sfx', '*.wav')))  # sfx/ library (recorded sounds)
        SFXLIB['names'] = recorded + [n for n in re.findall(r"if name=='(\w+)'", src) if n not in recorded]; SFXLIB['recorded'] = set(recorded)
    return SFXLIB


def sfx_wav(name):
    import numpy as np
    L = sfx_ns()
    if name not in L['names']: return None
    if name not in L['wav']:
        x = np.asarray(L['ns']['S'](name), dtype=np.float64); x = x / max(1e-6, float(np.abs(x).max())) * .8
        b = io.BytesIO(); w = wavemod.open(b, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(L['ns']['SR']); w.writeframes((x * 32767).astype('<i2').tobytes()); w.close()
        L['wav'][name] = (b.getvalue(), round(len(x) / L['ns']['SR'], 2))
    return L['wav'][name]


def sfx_env(name, n=48):
    """peak envelope (0..1) of one synthesized sound, for drawing it as a small waveform on the timeline"""
    import numpy as np
    L = sfx_ns(); L.setdefault('env', {})
    if name not in L['env']:
        x = np.abs(np.asarray(L['ns']['S'](name), dtype=np.float64)); k = max(1, len(x) // n)
        e = np.array([x[i * k:(i + 1) * k].max() if len(x[i * k:(i + 1) * k]) else 0 for i in range(n)]); m = float(e.max()) or 1
        L['env'][name] = [round(float(v) / m, 3) for v in e]
    return L['env'][name]


def sfx_list():
    L = sfx_ns(); return [{'name': n, 'mr': SFX_MR.get(n, ''), 'dur': sfx_wav(n)[1], 'env': sfx_env(n), 'rec': n in L['recorded']} for n in L['names']]


# ---------- sound effect edits from the timeline: move / remove, kept as a managed block at the end of scenes.js ----------
SX_A, SX_B = '/*STUDIO-SFX-BEGIN', '/*STUDIO-SFX-END*/'
REMIX = {}


def sfx_edits_write(d, ed):
    json.dump(ed, open(os.path.join(d, 'site', 'sfx_edits.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    p = os.path.join(d, 'site', 'scenes.js'); src = open(p, encoding='utf-8').read()
    if SX_A in src: src = (src[:src.index(SX_A)].rstrip() + '\n' + src[src.index(SX_B) + len(SX_B):].lstrip('\n')).rstrip() + '\n'
    if ed:
        src += ("\n" + SX_A + " (Reel Studio makes this block from site/sfx_edits.json: effects moved or removed on the timeline - do not edit by hand; Claude folds these into the code above)*/\n"
                ";(function(){const E=" + json.dumps(ed, ensure_ascii=False) + ";const B=buildScenes;buildScenes=function(){B.apply(this,arguments);"
                "for(const k of E){const i=SFX.findIndex(s=>!s._sx&&s.type===k.type&&Math.abs(s.t-k.t0)<.002);if(i<0)continue;"
                "if(k.del){SFX.splice(i,1);continue}SFX[i]._sx=1;SFX[i]._t0=k.t0;SFX[i].t=k.t}}})();\n" + SX_B + "\n")
    open(p, 'w', encoding='utf-8').write(src)


def sfx_edit(reel, b):
    d = rdir(reel); p = os.path.join(d, 'site', 'sfx_edits.json'); ed = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else []
    t0 = round(float(b['t0']), 3); ed = [e for e in ed if not (e['type'] == b['type'] and abs(e['t0'] - t0) < .002)]
    if not b.get('reset'):
        e = {'type': b['type'], 't0': t0}
        if b.get('del'): e['del'] = True
        else: e['t'] = round(max(0.0, float(b['t'])), 3)
        if e.get('del') or abs(e['t'] - t0) >= .005: ed.append(e)
    sfx_edits_write(d, ed)
    if os.path.exists(os.path.join(d, 'vo_t.f32')) and REMIX.get(reel, {}).get('state') != 'running':
        threading.Thread(target=remix, args=(reel, float(b.get('end') or 60)), daemon=True).start()
    return {'edits': ed, 'remix': os.path.exists(os.path.join(d, 'vo_t.f32'))}


def remix(reel, end):
    """rebuild only the audio (effects + voice) so the change can be heard in Review; the video clips stay as they are"""
    d = rdir(reel); st = REMIX[reel] = {'state': 'running', 't0': time.time()}
    try:
        run([PY, os.path.join(TOOLS, 'render.py'), 'sfx', '0', '0', 'out/sfx.json'], d)
        run([PY, os.path.join(TOOLS, 'audio.py')], d, {'END': str(end), 'FXG': '0.24', 'DUCK': '0.4'})
        st.update(state='done', took=round(time.time() - st['t0'], 1))
    except Exception as e:
        st.update(state='error', msg=str(e)[-300:])


def new_reel(name, theme):
    name = 'reel_' + re.sub(r'[^a-z0-9_]', '', name.lower().replace(' ', '_').replace('reel_', ''))
    d = os.path.join(ROOT, name); th = next(t for t in THEMES if t['id'] == theme); src = os.path.join(BASE, th['dir'])
    if os.path.exists(d): raise ValueError('a reel with this name already exists')
    if not os.path.exists(os.path.join(src, th['index'])): raise ValueError('theme files not found')
    os.makedirs(os.path.join(d, 'site', 'a')); os.makedirs(os.path.join(d, 'out')); os.makedirs(os.path.join(d, 'raw'))
    shutil.copy(os.path.join(src, th['index']), os.path.join(d, 'site', 'index.html'))
    for f in ('engine.js', 'fx.js', 'lib.js', 'cta.js', 'cues.js', 'doc.js', 'gold.js'):
        if os.path.exists(os.path.join(src, f)): shutil.copy(os.path.join(src, f), os.path.join(d, 'site', f))
    if not os.path.exists(os.path.join(d, 'site', 'cues.js')): open(os.path.join(d, 'site', 'cues.js'), 'w').close()
    for f in glob.glob(os.path.join(src, 'a', '*.ttf')) + glob.glob(os.path.join(src, 'a', 'logo_*.png')): shutil.copy(f, os.path.join(d, 'site', 'a'))
    open(os.path.join(d, 'site', 'scenes.js'), 'w', encoding='utf-8').write(
        "const CURSOR='';\n// new reel from theme: %s. Claude writes the scenes here.\nfunction buildScenes(){\nconst END=10;window.END=END;\n"
        "A({t0:0,t1:END+1,x:540,y:900,w:900,cls:'chipw',html:`<div style=\"font:900 80px/1.2 P,sans-serif;color:#C8323C\">New reel<br><span style=\"font-size:44px;opacity:.7\">%s · theme: %s</span></div>`,enter:'zoom',din:.4,float:0,z:50});\n}\n" % (th['id'], name, th['name']))
    open(os.path.join(d, 'theme.json'), 'w').write(json.dumps({'theme': theme}))
    return name


class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def send(self, code, body, ct='application/json; charset=utf-8'):
        if not isinstance(body, (bytes, str)): body = json.dumps(body, ensure_ascii=False)
        if isinstance(body, str): body = body.encode('utf-8')
        self.send_response(code); self.send_header('Content-Type', ct); self.send_header('Content-Length', str(len(body))); self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(body)

    def file(self, path):
        if not os.path.isfile(path): return self.send(404, 'not found', 'text/plain')
        size = os.path.getsize(path); ct = mimetypes.guess_type(path)[0] or 'application/octet-stream'; rng = self.headers.get('Range'); a, b = 0, size - 1; code = 200
        if rng and rng.startswith('bytes='):
            x, y = rng[6:].split('-'); a = int(x or 0); b = int(y) if y else size - 1; code = 206
        self.send_response(code); self.send_header('Content-Type', ct); self.send_header('Accept-Ranges', 'bytes'); self.send_header('Cache-Control', 'no-store')
        if code == 206: self.send_header('Content-Range', f'bytes {a}-{b}/{size}')
        self.send_header('Content-Length', str(b - a + 1)); self.end_headers()
        with open(path, 'rb') as f:
            f.seek(a); left = b - a + 1
            while left > 0:
                chunk = f.read(min(1 << 16, left))
                if not chunk: break
                try: self.wfile.write(chunk)
                except Exception: return
                left -= len(chunk)

    def body(self):
        n = int(self.headers.get('Content-Length', 0)); return json.loads(self.rfile.read(n) or b'{}')

    def do_GET(self):
        try:
            u = urlparse(self.path); p = unquote(u.path); q = parse_qs(u.query); seg = [s for s in p.split('/') if s]
            if p == '/':  # the UI reads the canvas size from window.CANVAS (default 1080x1920)
                return self.send(200, open(os.path.join(TOOLS, 'studio', 'ui.html'), encoding='utf-8').read().replace('<head>', f'<head><script>window.CANVAS=[{CW},{CH}]</script>', 1), 'text/html; charset=utf-8')
            if p == '/api/reels': return self.send(200, reels())
            if p == '/api/topics': return self.send(200, topics_load())
            if p == '/api/gallery': return self.send(200, gallery())
            if p == '/api/board': return self.send(200, board())
            if p == '/api/sfx': return self.send(200, sfx_list())
            if seg[0] == 'sfx':
                w = sfx_wav(seg[1].replace('.wav', ''))
                return self.send(200, w[0], 'audio/wav') if w else self.send(404, 'no', 'text/plain')
            if seg and seg[0] == 'theme': return self.file(os.path.join(TOOLS, 'studio', 'themes', os.path.basename(seg[1])))
            if p == '/api/themes': return self.send(200, [dict(t, ok=os.path.exists(os.path.join(BASE, t['dir'], t['index']))) for t in THEMES])
            if seg[0] == 'all' and len(seg) == 3 and seg[1] in ('Videos', 'Thumbnails'):
                return self.file(os.path.join(ALLV, seg[1], os.path.basename(seg[2])))
            if p == '/api/all_videos': return self.send(200, all_videos())
            if seg and seg[0] in ('core', 'node_modules'):  # engine reels (explainer-video pages import /core/runtime/*.js and three)
                er = os.path.normpath(os.environ.get('EXPLAINER_ROOT') or os.path.join(os.path.expanduser('~'), '.cache', 'doorlessai', 'explainer-video'))
                full = os.path.normpath(os.path.join(er, *seg))
                if not full.startswith(er): return self.send(403, 'no', 'text/plain')
                return self.file(full)
            if seg[0] == 'r':
                d = rdir(seg[1])
                if seg[2] == 'audio':
                    for f in ('out/mix.m4a', 'vo_t.wav', 'vo.mp3'):
                        if os.path.exists(os.path.join(d, f)): return self.file(os.path.join(d, f))
                    return self.send(404, 'no audio', 'text/plain')
                full = os.path.normpath(os.path.join(d, *seg[2:]))
                if not full.startswith(d) or seg[2] not in ('site', 'out'): return self.send(403, 'no', 'text/plain')
                return self.file(full)
            if seg[0] == 'api':
                d = rdir(seg[1]); k = seg[2]
                if k == 'timeline':
                    end = float(q.get('end', ['60'])[0]); return self.send(200, {'clips': clips(d, end), 'wave': wave(d)})
                if k == 'mtime': mx = os.path.join(d, 'out', 'mix.m4a'); return self.send(200, {'m': site_mtime(d), 'a': os.path.getmtime(mx) if os.path.exists(mx) else 0})
                if k == 'pipeline': return self.send(200, pipeline(d))
                if k == 'notes': return self.send(200, notes_view(d))
                if k == 'ba': return self.file(os.path.join(ba_dir(d), os.path.basename(seg[3])))
                if k == 'remix': return self.send(200, REMIX.get(seg[1], {'state': 'idle'}))
                if k == 'tweaks':
                    tp = os.path.join(d, 'site', 'tweaks.json'); return self.send(200, json.load(open(tp, encoding='utf-8')) if os.path.exists(tp) else [])
                if k == 'render': return self.send(200, STATUS.get(seg[1], {'state': 'idle'}))
                if k == 'claude': return self.send(200, claude_view(seg[1]))
                if k == 'info':
                    th = glob.glob(os.path.join(d, 'out', '*thumbnail*.jpg')); sp = os.path.join(d, 'script.md'); sc = os.path.join(d, 'site', 'scenes.js')
                    assets = sorted(os.path.basename(f) for f in glob.glob(os.path.join(d, 'site', 'a', '*')) if f.lower().endswith(('.jpg', '.png')))
                    return self.send(200, {'video': final_video(d), 'thumb': os.path.basename(max(th, key=os.path.getmtime)) if th else None, 'caption': caption(d), 'youtube': youtube(d),
                                           'script': open(sp, encoding='utf-8').read() if os.path.exists(sp) else '', 'code': open(sc, encoding='utf-8').read(), 'assets': assets,
                                           'theme': (json.load(open(os.path.join(d, 'theme.json')))['theme'] if os.path.exists(os.path.join(d, 'theme.json')) else None)})
            self.send(404, 'not found', 'text/plain')
        except Exception as e:
            self.send(500, {'error': str(e)})

    def do_POST(self):
        try:
            u = urlparse(self.path); seg = [s for s in unquote(u.path).split('/') if s]
            if len(seg) > 2 and seg[2] == 'upload':  # raw file body
                q = parse_qs(u.query); n = int(self.headers.get('Content-Length', 0))
                if n > 80 * 1024 * 1024: return self.send(413, {'error': 'file is too large'})
                return self.send(200, upload(rdir(seg[1]), q['kind'][0], q['name'][0], self.rfile.read(n)))
            b = self.body()
            if seg[1] == 'yt_posted': return self.send(200, yt_mark(b['key'], bool(b.get('on'))))
            if seg[1] == 'reveal_all':  # show a file of the All videos folder in Finder
                f = os.path.join(ALLV, 'Videos' if b.get('file', '').endswith('.mp4') else 'Thumbnails', os.path.basename(b.get('file', '')))
                if not os.path.isfile(f): return self.send(404, {'error': 'file not found'})
                subprocess.run(['open', '-R', f] if sys.platform == 'darwin' else ['explorer', '/select,', f]); return self.send(200, {'path': f})
            if seg[1] == 'new_reel':
                nm = new_reel(b['name'], b['theme'])
                if b.get('topic'):
                    pj_save(rdir(nm), {'topic': b['topic'], 'topic_id': b.get('topic_id')}); tp = topics_load()
                    for t in tp:
                        if t.get('id') == b.get('topic_id'): t['status'] = 'picked'; t['reel'] = nm
                    if tp: json.dump(tp, open(TOPICS, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
                return self.send(200, {'name': nm})
            if seg[1] == 'topic_status':
                tp = topics_load()
                for t in tp:
                    if t.get('id') == b.get('id'): t['status'] = b.get('status', 'new')
                json.dump(tp, open(TOPICS, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); return self.send(200, tp)
            d = rdir(seg[1])
            if seg[2] == 'claude':
                if CLAUDE.get(seg[1], {}).get('state') == 'running': return self.send(409, {'error': 'Claude is already working'})
                if not (b.get('msg') or '').strip(): return self.send(400, {'error': 'message is empty'})
                threading.Thread(target=claude_run, args=(seg[1], b['msg']), daemon=True).start(); return self.send(200, {'ok': 1})
            if seg[2] == 'claude_stop':
                pr = CLAUDE.get(seg[1], {}).get('proc')
                if pr: pr.terminate()
                return self.send(200, {'ok': 1})
            if seg[2] == 'notes':
                n = notes_load(d); b['id'] = max([x['id'] for x in n], default=0) + 1; b['status'] = 'open'; b['reply'] = ''; b['made'] = time.strftime('%Y-%m-%d %H:%M')
                n.append(b); notes_save(d, n); ba_shot(d, b['id'], b['t'], 'before'); return self.send(200, b)
            if seg[2] == 'tweak': return self.send(200, tweak(d, b))
            if seg[2] == 'sfx_edit': return self.send(200, sfx_edit(seg[1], b))
            if seg[2] == 'pipeline':
                j = pj_load(d); j.update({k: b[k] for k in ('script_ok', 'topic', 'watched', 'posted') if k in b}); pj_save(d, j); return self.send(200, pipeline(d))
            if seg[2] in ('approve', 'reopen'):
                n = notes_load(d)
                for x in n:
                    if x['id'] == int(b['id']):
                        if seg[2] == 'approve': x['ok'] = True
                        else:
                            x['status'] = 'open'; x['ok'] = False; x['text'] += '\n↩ Reopened: ' + (b.get('reason') or 'still not right'); x['reply'] = ''
                            af = os.path.join(ba_dir(d), f"{x['id']}_after.jpg")
                            if os.path.exists(af): os.remove(af)
                notes_save(d, n); return self.send(200, {'ok': 1})
            if seg[2] == 'reveal':  # show the file in Finder
                f = os.path.normpath(os.path.join(d, 'out', os.path.basename(b.get('file', ''))))
                if not os.path.isfile(f): return self.send(404, {'error': 'file not found'})
                subprocess.run(['open', '-R', f] if sys.platform == 'darwin' else ['explorer', '/select,', f]); return self.send(200, {'path': f})
            if seg[2] == 'render':
                if STATUS.get(seg[1], {}).get('state') == 'running': return self.send(409, {'error': 'a render is already running'})
                threading.Thread(target=render, args=(seg[1], float(b['end']), b['clips'], b.get('only')), daemon=True).start(); return self.send(200, {'ok': 1})
            self.send(404, 'not found', 'text/plain')
        except Exception as e:
            self.send(500, {'error': str(e)})

    def do_DELETE(self):
        seg = [s for s in unquote(urlparse(self.path).path).split('/') if s]; d = rdir(seg[1]); i = int(parse_qs(urlparse(self.path).query)['id'][0])
        notes_save(d, [x for x in notes_load(d) if x['id'] != i]); self.send(200, {})


if __name__ == '__main__':
    port = int(sys.argv[sys.argv.index('--port') + 1]) if '--port' in sys.argv else 4546
    print(f'SRS Reel Studio -> http://localhost:{port}  ({CW}x{CH}, {ROOT})', flush=True)
    ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()
