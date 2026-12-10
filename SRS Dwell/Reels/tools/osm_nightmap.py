"""OpenStreetMap -> styled night map (SVG + PNG) for news reels, plus a projection the scenes can use.
usage: python tools/osm_nightmap.py <osm.json> <out_dir> [routes.json] [--light] [--labels labels.json]
- --light: clean daytime style like a street map (white roads, blue sea, green mangroves); default = night style
- labels.json: [[text, lat, lon, size, rotate_deg], ...] area names drawn into the map
- osm.json: Overpass `out geom` result (highways, rail, water, parks)
- writes <out_dir>/map.svg, map.png (2160x3840, 9:16) and proj.json {lat0, lon0, mpp, W, H}
- with routes.json ({points:{name:[lat,lon]}, routes:{name:[[lat,lon],...]}}) also writes check.png with every route drawn
Map data © OpenStreetMap contributors (ODbL): the reel must show this credit.
"""
import json, math, sys, os, pathlib
W, H = 2160, 3840
LAT0, LON0 = 19.0262, 73.0135          # centre (Seawoods / Nerul West)
MPP = 1.75                             # metres per pixel at W=2160
K = math.cos(math.radians(LAT0))


def xy(lat, lon):
    x = (lon - LON0) * 111320 * K / MPP + W / 2
    y = -(lat - LAT0) * 110540 / MPP + H / 2
    return round(x, 1), round(y, 1)


ROAD = {'motorway': (34, '#8ea6e0'), 'trunk': (30, '#8ea6e0'), 'primary': (24, '#7d95d2'), 'secondary': (18, '#5d74ad'),
        'tertiary': (13, '#4a5f93'), 'unclassified': (8, '#334673'), 'residential': (7, '#2c3d66')}
for k in list(ROAD):
    ROAD[k + '_link'] = (max(6, ROAD[k][0] * .6), ROAD[k][1])


def path(geom):
    return 'M' + ' L'.join('%s %s' % xy(p['lat'], p['lon']) for p in geom)


LIGHT = dict(bg='#d9d3c8', sea='#7fb8db', lake='#86bfe2', lake_edge='#5f9fcb', wet='#adcfa5', park='#a3cc98', rail='#7d848e',
             casing='#b9b1a3', label='#4f535b',          # user 4 Dec 2026: everything but the roads a bit darker so roads stand out
             road={'motorway': (30, '#f7c25e'), 'trunk': (28, '#f7c25e'), 'primary': (24, '#fde39a'), 'secondary': (18, '#ffffff'),
                   'tertiary': (13, '#ffffff'), 'unclassified': (7, '#ffffff'), 'residential': (6, '#ffffff')})


def sea_polygon(els):
    # chain the OSM coastline ways (land on the left of their direction) and close the sea side off-canvas (west / south)
    co = {e['id']: [(p['lat'], p['lon']) for p in e['geometry']] for e in els if e['type'] == 'way' and e['tags'].get('natural') == 'coastline' and 'geometry' in e}
    if not co: return None
    start = max(co.values(), key=len); chain = list(start); left = {k: v for k, v in co.items() if v is not start}
    while True:
        nxt = next((k for k, v in left.items() if abs(v[0][0] - chain[-1][0]) < 1e-6 and abs(v[0][1] - chain[-1][1]) < 1e-6), None)
        if nxt is None: break
        chain += left.pop(nxt)[1:]
    end = chain[-1]; first = chain[0]
    ring = chain + [(end[0] - .03, end[1]), (end[0] - .03, first[1] - .05), (first[0] + .03, first[1] - .05), (first[0] + .03, first[1])]
    return 'M' + ' L'.join('%s %s' % xy(a, o) for a, o in ring) + ' Z'


def build(osm, out, routes=None, light=False, labels=None):
    els = json.load(open(osm, encoding='utf-8'))['elements']
    water, wet, parks, rail, roads = [], [], [], [], []
    for e in els:
        if e['type'] != 'way' or 'geometry' not in e: continue
        t = e['tags']; d = path(e['geometry'])
        if t.get('natural') in ('water',) or 'waterway' in t: water.append((d, 'waterway' in t))
        elif t.get('natural') == 'wetland': wet.append(d)
        elif t.get('natural') == 'coastline': water.append((d, True))
        elif t.get('leisure') in ('park', 'pitch'): parks.append(d)
        elif t.get('railway') == 'rail': rail.append(d)
        elif t.get('highway') in ROAD: roads.append((ROAD[t['highway']], d, t.get('highway')))
    order = ['residential', 'unclassified', 'tertiary_link', 'tertiary', 'secondary_link', 'secondary', 'primary_link', 'primary', 'trunk_link', 'trunk', 'motorway_link', 'motorway']
    roads.sort(key=lambda r: order.index(r[2]) if r[2] in order else 0)
    if light:
        T = LIGHT; fpath = pathlib.Path(__file__).resolve().parent.parent / 'reel_stamp_refund' / 'site' / 'a' / 'Poppins-SemiBold.ttf'
        s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><style>@font-face{{font-family:P;src:url({fpath.as_uri()})}}</style>',
             f'<rect width="{W}" height="{H}" fill="{T["bg"]}"/>']
        sp = sea_polygon(els)
        if sp: s.append(f'<path d="{sp}" fill="{T["sea"]}"/>')
        s += [f'<path d="{d}" fill="{T["wet"]}"/>' for d in wet]
        s += [f'<path d="{d}" fill="{T["park"]}"/>' for d in parks]
        for d, line in water:
            if not line: s.append(f'<path d="{d}" fill="{T["lake"]}" stroke="{T["lake_edge"]}" stroke-width="3"/>')
        ln = [(T['road'].get(h.replace('_link', ''), (6, '#fff')), d, h) for (_, d, h) in roads]
        for (w, c), d, h in ln:
            s.append(f'<path d="{d}" fill="none" stroke="{T["casing"]}" stroke-width="{w * (.6 if h.endswith("_link") else 1) + 5}" stroke-linecap="round" stroke-linejoin="round"/>')
        for (w, c), d, h in ln:
            s.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w * (.6 if h.endswith("_link") else 1)}" stroke-linecap="round" stroke-linejoin="round"/>')
        for d in rail:
            s.append(f'<path d="{d}" fill="none" stroke="{T["rail"]}" stroke-width="6"/><path d="{d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="18 18"/>')
        for txt, a, o, size, rot in (labels or []):
            x, y = xy(a, o)
            s.append(f'<text x="{x}" y="{y}" transform="rotate({rot} {x} {y})" text-anchor="middle" font-family="P" font-size="{size}" fill="{T["label"]}" stroke="#ffffff" stroke-width="10" paint-order="stroke" letter-spacing="4">{txt}</text>')
        s.append('</svg>')
        return finish(s, out, routes)
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
         '<defs><radialGradient id="bg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#14284f"/><stop offset="1" stop-color="#070f22"/></radialGradient></defs>',
         f'<rect width="{W}" height="{H}" fill="url(#bg)"/>']
    s += [f'<path d="{d}" fill="#0f3b3a" fill-opacity=".55" stroke="none"/>' for d in wet]
    s += [f'<path d="{d}" fill="#163a2c" fill-opacity=".55" stroke="none"/>' for d in parks]
    for d, line in water:
        s.append(f'<path d="{d}" fill="{"none" if line else "#123a6b"}" stroke="#2a6fb0" stroke-width="{6 if line else 3}" stroke-opacity=".7"/>')
    for (w, c), d, _ in roads:
        s.append(f'<path d="{d}" fill="none" stroke="#050b18" stroke-width="{w + 6}" stroke-linecap="round" stroke-linejoin="round"/>')
    for (w, c), d, _ in roads:
        s.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    for d in rail:
        s.append(f'<path d="{d}" fill="none" stroke="#9aa7c4" stroke-width="7" stroke-dasharray="26 18" stroke-opacity=".75"/>')
    s.append('</svg>')
    return finish(s, out, routes)


def finish(s, out, routes):
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, 'map.svg'), 'w', encoding='utf-8').write('\n'.join(s))
    json.dump({'lat0': LAT0, 'lon0': LON0, 'mpp': MPP, 'W': W, 'H': H, 'k': K}, open(os.path.join(out, 'proj.json'), 'w'))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': W, 'height': H})
        pg.goto(pathlib.Path(out, 'map.svg').resolve().as_uri()); pg.screenshot(path=os.path.join(out, 'map.png'))
        if routes:
            R = json.load(open(routes))
            col = {'closed': '#ff3b30', 'alt': '#22c55e', 'race': '#ffb020'}
            ov = ''
            for k, pts in R['routes'].items():
                c = col['race'] if k == 'race' else col['closed'] if 'closed' in k else col['alt']
                ov += f'<polyline points="{" ".join("%s,%s" % xy(a, o) for a, o in pts)}" fill="none" stroke="{c}" stroke-width="14" stroke-opacity=".85"/>'
                a, o = pts[len(pts) // 2]; x, y = xy(a, o); ov += f'<text x="{x}" y="{y}" fill="#fff" font-size="40" font-family="sans-serif">{k}</text>'
            for k, (a, o) in R['points'].items():
                x, y = xy(a, o); ov += f'<circle cx="{x}" cy="{y}" r="14" fill="#fff"/><text x="{x + 20}" y="{y - 14}" fill="#ffd27a" font-size="38" font-family="sans-serif">{k}</text>'
            hp = pathlib.Path(out, 'check.html')
            hp.write_text(f'<!doctype html><body style="margin:0"><div style="position:relative;width:{W}px;height:{H}px;background:url(map.png)"><svg viewBox="0 0 {W} {H}" width="{W}" height="{H}" style="position:absolute;inset:0">{ov}</svg></div></body>', encoding='utf-8')
            pg2 = b.new_page(viewport={'width': W, 'height': H}); pg2.goto(hp.resolve().as_uri()); pg2.wait_for_timeout(500); pg2.screenshot(path=os.path.join(out, 'check.png'))
        b.close()


if __name__ == '__main__':
    a = sys.argv[1:]; light = '--light' in a; lab = None
    if '--labels' in a: lab = json.load(open(a[a.index('--labels') + 1], encoding='utf-8')); a = a[:a.index('--labels')] + a[a.index('--labels') + 2:]
    a = [x for x in a if x != '--light']
    build(a[0], a[1], a[2] if len(a) > 2 else None, light, lab)
