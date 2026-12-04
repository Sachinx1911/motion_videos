"""OpenStreetMap -> styled night map (SVG + PNG) for news reels, plus a projection the scenes can use.
usage: python tools/osm_nightmap.py <osm.json> <out_dir> [routes.json]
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


def build(osm, out, routes=None):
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
    build(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
