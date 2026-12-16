"""Navi Mumbai node map posters (Instagram carousel 4:5) from real OpenStreetMap data.

usage:  python make_posters.py --fetch           (download all of Navi Mumbai once -> cache/nm.pkl)
        python make_posters.py --all             (every slide in CAROUSEL order)
        python make_posters.py --node kharghar [--theme navy]
        python make_posters.py --sheet           (contact sheet of out/carousel)
OSM data is cached in ./cache (gitignored). Map data © OpenStreetMap contributors (ODbL).
"""
import argparse, math, os, pickle
from pathlib import Path

import numpy as np
import osmnx as ox
import geopandas as gpd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from shapely.geometry import box, Point
from shapely.ops import linemerge, split, unary_union
from PIL import Image, ImageDraw, ImageFont
import uharfbuzz as hb
import freetype

HERE = Path(__file__).resolve().parent
OUT = HERE / "out"
CACHE = HERE / "cache"
FONTS = HERE.parents[1] / "Reels" / "brand" / "fonts"
MUKTA = HERE / "fonts" / "Mukta-SemiBold.ttf"
ox.settings.use_cache = True
ox.settings.cache_folder = str(CACHE)
ox.settings.log_console = False
ox.settings.requests_timeout = 900
ox.settings.overpass_rate_limit = False
CRS = "EPSG:32643"  # UTM 43N
BBOX = (72.915, 18.925, 73.175, 19.205)  # left, bottom, right, top: all of Navi Mumbai

W, H = 1080, 1350  # base size; @2x = 2160x2700

# ---------------------------------------------------------------- themes
THEMES = {
    "navy":        dict(bg="#0E1B33", water="#22406A", minor="#7F93B5", major="#E9E1CC", text="#F1EAD8", accent="#C9A45C"),
    "tealwhite":   dict(bg="#F4F6F3", water="#9CCBC6", minor="#8FA7A3", major="#1F5753", text="#163F3C", accent="#2F7F78"),
    "peachsea":    dict(bg="#F7E6D7", water="#8DBBC9", minor="#C79D84", major="#6B3E2E", text="#5A3326", accent="#D9825B"),
    "creamblue":   dict(bg="#F3ECDD", water="#AFC6DD", minor="#A9A089", major="#2C4A73", text="#223A5E", accent="#4D74A8"),
    "brownorange": dict(bg="#2B1E17", water="#4A3628", minor="#8A6A55", major="#F0A35E", text="#F4D9B8", accent="#E58A3C"),
    "sage":        dict(bg="#DDE4D3", water="#A8BFB4", minor="#8C9A80", major="#33432F", text="#2C3A28", accent="#6E8B5E"),
    "sepia":       dict(bg="#EADBC2", water="#C9B595", minor="#A88E6C", major="#4F3A25", text="#43301E", accent="#8C6A44"),
    "tealgold":    dict(bg="#0F2E2E", water="#21524F", minor="#5E8A84", major="#E3C27A", text="#EED9A6", accent="#D4AF5F"),
}

# ---------------------------------------------------------------- slides
# lat/lon = map centre (also printed), half = half-width of the map in metres
NODES = {
    "navimumbai": dict(name="NAVI MUMBAI", mr="नवी मुंबई", lat=19.0560, lon=73.0400, half=10800, sub="MAHARASHTRA · INDIA"),
    "airoli":     dict(name="AIROLI",      mr="ऐरोली",     lat=19.1560, lon=72.9990, half=1900),
    "ghansoli":   dict(name="GHANSOLI",    mr="घणसोली",    lat=19.1200, lon=73.0030, half=1700),
    "vashi":      dict(name="VASHI",       mr="वाशी",       lat=19.0760, lon=72.9990, half=1900),
    "sanpada":    dict(name="SANPADA",     mr="सानपाडा",    lat=19.0640, lon=73.0110, half=1400),
    "nerul":      dict(name="NERUL",       mr="नेरूळ",      lat=19.0340, lon=73.0160, half=2000),
    "seawoods":   dict(name="SEAWOODS",    mr="सीवूड्स",    lat=19.0140, lon=73.0140, half=1700),
    "cbdbelapur": dict(name="CBD BELAPUR", mr="सीबीडी बेलापूर", lat=19.0160, lon=73.0390, half=1800),
    "kharghar":   dict(name="KHARGHAR",    mr="खारघर",     lat=19.0390, lon=73.0720, half=2400),
    "kamothe":    dict(name="KAMOTHE",     mr="कामोठे",     lat=19.0170, lon=73.0960, half=1500),
    "kalamboli":  dict(name="KALAMBOLI",   mr="कळंबोली",    lat=19.0300, lon=73.1060, half=1600),
    "panvel":     dict(name="PANVEL",      mr="पनवेल",      lat=18.9900, lon=73.1170, half=2000),
    "ulwe":       dict(name="ULWE",        mr="उलवे",       lat=18.9700, lon=73.0260, half=2000),
}
# carousel order (north -> south down the Thane-Belapur side, then Kharghar -> Panvel, Ulwe) with theme
CAROUSEL = [
    ("navimumbai", "navy"), ("airoli", "tealwhite"), ("ghansoli", "sepia"), ("vashi", "tealgold"),
    ("sanpada", "peachsea"), ("nerul", "creamblue"), ("seawoods", "navy"), ("cbdbelapur", "sage"),
    ("kharghar", "brownorange"), ("kamothe", "tealwhite"), ("kalamboli", "peachsea"),
    ("panvel", "tealgold"), ("ulwe", "creamblue"), ("cta", "navy"),
]

ROAD_W = {  # linewidth in points at 1080 px
    "motorway": 2.4, "trunk": 2.2, "primary": 1.8, "secondary": 1.35, "tertiary": 1.0,
    "motorway_link": 1.2, "trunk_link": 1.1, "primary_link": 1.0, "secondary_link": 0.9, "tertiary_link": 0.8,
    "residential": 0.55, "unclassified": 0.55, "living_street": 0.45, "service": 0.3, "road": 0.45,
}
MAJOR = {"motorway", "trunk", "primary", "secondary", "motorway_link", "trunk_link", "primary_link"}
ROAD_TAGS = list(ROAD_W)


def hw_class(v):
    if isinstance(v, list):
        v = v[0]
    return v if isinstance(v, str) else "other"


# ---------------------------------------------------------------- data
def keep(g, cols):
    if not len(g):
        return g
    g = g[g.geometry.type.isin(["LineString", "MultiLineString", "Polygon", "MultiPolygon"])]
    return g[[c for c in cols if c in g.columns] + ["geometry"]].to_crs(CRS).reset_index(drop=True)




def sea_polygon(coast, region):
    """Sea inside `region`: split it by the natural=coastline lines and keep every piece except the one
    holding the region's east edge (inland Navi Mumbai / Panvel). unary_union loses way direction,
    so OSM's water-on-the-right rule is not used."""
    if not len(coast):
        return None
    lines = unary_union([g.intersection(region) for g in coast.geometry])
    pieces = split(region, lines)
    x1, y0, x2, y1 = region.bounds
    land = Point(x2 - 50, (y0 + y1) / 2)
    sea = [p for p in pieces.geoms if not p.buffer(60).contains(land)]
    return unary_union(sea) if sea else None


def load_data():
    pk = CACHE / "nm.pkl"
    if pk.exists():
        return pickle.load(open(pk, "rb"))
    CACHE.mkdir(exist_ok=True)
    print("fetching roads ..."); roads = ox.features_from_bbox(BBOX, {"highway": ROAD_TAGS, "railway": ["rail"]})
    print("fetching water ..."); water = ox.features_from_bbox(BBOX, {
        "natural": ["water", "bay", "coastline", "wetland"], "waterway": ["riverbank", "river", "canal", "stream"],
        "landuse": ["reservoir", "basin"]})
    roads = keep(roads, ["highway", "railway"])
    water = keep(water, ["natural", "waterway", "water", "wetland"])
    region = gpd.GeoSeries([box(*BBOX)], crs="EPSG:4326").to_crs(CRS).iloc[0]
    coast = water[(water.get("natural") == "coastline") & water.geometry.type.isin(["LineString", "MultiLineString"])]
    # Thane Creek is mapped as natural=water polygons here and the coastline ways do not close
    # across it, so the coastline split gave wrong "sea" (whole map flooded): not used.
    sea = None
    data = dict(roads=roads, water=water, sea=sea)
    pickle.dump(data, open(pk, "wb"))
    print("cached", len(roads), "road ways,", len(water), "water features, sea:", sea is not None)
    return data


def frame_for(node):
    c = gpd.GeoSeries([Point(node["lon"], node["lat"])], crs="EPSG:4326").to_crs(CRS).iloc[0]
    hw = node["half"]; hh = hw * H / W
    # map centre sits a little above the poster centre (text block at the bottom)
    return box(c.x - hw, c.y - hh * 1.10, c.x + hw, c.y + hh * 0.90)


# ---------------------------------------------------------------- drawing
def draw_map(node, th, scale, data):
    frame = frame_for(node)
    clip = frame.buffer(node["half"] * 0.1)
    k = float(np.clip((2000 / node["half"]) ** 0.55, 0.32, 1.15))  # thinner lines on wide maps
    fig = plt.figure(figsize=(W / 100, H / 100), dpi=100 * scale)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_facecolor(th["bg"]); fig.patch.set_facecolor(th["bg"])
    minx, miny, maxx, maxy = frame.bounds
    ax.set_xlim(minx, maxx); ax.set_ylim(miny, maxy); ax.set_aspect("equal"); ax.axis("off")

    sea = data["sea"]
    if sea is not None:
        s = sea.intersection(clip)
        if not s.is_empty:
            gpd.GeoSeries([s]).plot(ax=ax, color=th["water"], linewidth=0, zorder=1)
    water = data["water"]; water = water[water.intersects(clip)]
    poly = water[water.geometry.type.isin(["Polygon", "MultiPolygon"])]
    nat = poly["natural"] if "natural" in poly.columns else None
    if nat is not None:
        wet = poly[nat == "wetland"]
        if len(wet):  # mangroves / mudflats: lighter water tone
            wet.plot(ax=ax, color=th["water"], alpha=0.45, linewidth=0, zorder=1)
        poly = poly[nat != "wetland"]
    if len(poly):
        poly.plot(ax=ax, color=th["water"], linewidth=0, zorder=2)
    if "waterway" in water.columns:
        wl = water[water["waterway"].isin(["river", "canal", "stream"]) &
                   water.geometry.type.isin(["LineString", "MultiLineString"])]
        if len(wl):
            wl.plot(ax=ax, color=th["water"], linewidth=1.4 * k, zorder=2)

    roads = data["roads"]; roads = roads[roads.intersects(clip)]
    if "railway" in roads.columns:
        rail = roads[roads["railway"] == "rail"]
        if len(rail):
            rail.plot(ax=ax, color=th["minor"], linewidth=1.1 * k, linestyle=(0, (3, 2)), zorder=4)
    lines = roads[roads["highway"].notna()].copy()
    lines["cls"] = lines["highway"].map(hw_class)
    if node["half"] > 5000:
        lines = lines[lines["cls"] != "service"]
    minor = lines[~lines["cls"].isin(MAJOR)]
    for cls, g in minor.groupby("cls"):
        g.plot(ax=ax, color=th["minor"], linewidth=ROAD_W.get(cls, 0.3) * k, zorder=5, capstyle="round")
    major = lines[lines["cls"].isin(MAJOR)]
    for cls, g in sorted(major.groupby("cls"), key=lambda t: ROAD_W.get(t[0], 1)):
        g.plot(ax=ax, color=th["major"], linewidth=ROAD_W.get(cls, 1.2) * max(k, 0.55), zorder=6, capstyle="round")

    fig.canvas.draw()
    img = Image.frombuffer("RGBA", fig.canvas.get_width_height(), fig.canvas.buffer_rgba()).convert("RGB")
    plt.close(fig)
    return img


def hex2rgb(h):
    h = h.lstrip("#"); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def spaced(draw, cx, y, text, font, fill, track):
    """Latin text centred at cx with letter spacing."""
    widths = [draw.textlength(ch, font=font) for ch in text]
    total = sum(widths) + track * (len(text) - 1)
    x = cx - total / 2
    for ch, w in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += w + track
    return total


_hb = {}
def shaped(img, cx, y, text, px, fill, font_path=MUKTA):
    """Devanagari text (HarfBuzz shaping + FreeType glyphs), centred at cx, top at y."""
    if font_path not in _hb:
        blob = hb.Blob.from_file_path(str(font_path))
        _hb[font_path] = (hb.Font(hb.Face(blob)), freetype.Face(str(font_path)))
    font, ft = _hb[font_path]
    upem = font.face.upem
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(font, buf, {})
    ft.set_pixel_sizes(0, px)
    sc = px / upem
    total = sum(p.x_advance for p in buf.glyph_positions) * sc
    asc = ft.size.ascender / 64
    mask = Image.new("L", (int(total + px), int(px * 1.8)), 0)
    x = px / 2
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        ft.load_glyph(info.codepoint, freetype.FT_LOAD_RENDER | freetype.FT_LOAD_TARGET_NORMAL)
        g = ft.glyph; bm = g.bitmap
        if bm.width and bm.rows:
            gl = Image.frombytes("L", (bm.width, bm.rows), bytes(bm.buffer)) if bm.pitch == bm.width else \
                Image.frombytes("L", (bm.width, bm.rows), bytes(bytearray(b for r in range(bm.rows) for b in bm.buffer[r * bm.pitch:r * bm.pitch + bm.width])))
            gx = int(round(x + pos.x_offset * sc + g.bitmap_left))
            gy = int(round(asc - pos.y_offset * sc - g.bitmap_top))
            region = mask.crop((gx, gy, gx + bm.width, gy + bm.rows))
            mask.paste(Image.fromarray(np.maximum(np.asarray(region), np.asarray(gl))), (gx, gy))
        x += pos.x_advance * sc
    bb = mask.getbbox()
    mask = mask.crop((int(px / 2), 0, int(px / 2 + total), mask.height))
    col = Image.new("RGB", mask.size, fill)
    img.paste(col, (int(cx - total / 2), int(y)), mask)
    return total


def fade(img, th, start=0.62, span=0.16):
    w, h = img.size
    bg = np.array(hex2rgb(th["bg"]), dtype=np.float32)
    a = np.asarray(img).astype(np.float32)
    ys = np.arange(h) / h
    m = np.maximum(np.clip((ys - start) / span, 0, 1) ** 1.4, np.clip((0.05 - ys) / 0.05, 0, 1) * 0.5)[:, None, None]
    return Image.fromarray((a * (1 - m) + bg * m).astype(np.uint8))


def fonts(s):
    f = lambda n, z: ImageFont.truetype(str(FONTS / n), int(z * s))
    return dict(name=f("Poppins-SemiBold.ttf", 84), sub=f("Poppins-Medium.ttf", 22),
                co=f("Poppins-Regular.ttf", 19), cr=f("Poppins-Regular.ttf", 11))


def credit(d, w, h, s, th, F):
    cr = "© OpenStreetMap contributors"
    d.text((w - int(28 * s) - d.textlength(cr, font=F["cr"]), h - int(30 * s)), cr, font=F["cr"], fill=th["minor"])


def finish(img, node, th, s):
    img = fade(img, th)
    w, h = img.size
    d = ImageDraw.Draw(img); F = fonts(s)
    cx = w / 2
    name = node["name"]
    fn = F["name"] if len(name) <= 9 else ImageFont.truetype(str(FONTS / "Poppins-SemiBold.ttf"), int(72 * s))
    y = int(1050 * s)
    tw = spaced(d, cx, y, name, fn, th["text"], int(24 * s))
    ry = y + int(128 * s)
    rw = max(tw * 0.5, 260 * s)
    d.line([(cx - rw / 2, ry), (cx + rw / 2, ry)], fill=th["accent"], width=max(1, int(2 * s)))
    spaced(d, cx, ry + int(20 * s), node.get("sub", "NAVI MUMBAI · MAHARASHTRA"), F["sub"], th["text"], int(8 * s))
    lat, lon = node["lat"], node["lon"]
    co = f"{abs(lat):.4f}° N  /  {abs(lon):.4f}° E"
    spaced(d, cx, ry + int(62 * s), co, F["co"], th["accent"], int(3 * s))
    credit(d, w, h, s, th, F)
    return img


def cta(th, s, data):
    """Last slide: faint whole-city map + question in Marathi."""
    node = NODES["navimumbai"]
    base = draw_map(node, th, s, data)
    bg = Image.new("RGB", base.size, th["bg"])
    img = Image.blend(bg, base, 0.22)
    w, h = img.size
    d = ImageDraw.Draw(img); F = fonts(s)
    cx = w / 2
    spaced(d, cx, int(470 * s), "WHICH NODE", F["name"], th["text"], int(20 * s))
    spaced(d, cx, int(575 * s), "IS YOURS?", F["name"], th["text"], int(20 * s))
    spaced(d, cx, int(712 * s), "COMMENT BELOW", F["sub"], th["accent"], int(8 * s))
    ry = int(790 * s)
    d.line([(cx - 150 * s, ry), (cx + 150 * s, ry)], fill=th["accent"], width=max(1, int(2 * s)))
    spaced(d, cx, ry + int(34 * s), "SRS DWELL", ImageFont.truetype(str(FONTS / "Poppins-SemiBold.ttf"), int(40 * s)),
           th["text"], int(14 * s))
    spaced(d, cx, ry + int(100 * s), "@srsdwell", F["sub"], th["accent"], int(3 * s))
    credit(d, w, h, s, th, F)
    return img


def save(img, path, limit=1.5e6):
    for q in (92, 88, 84, 80, 76, 72):
        img.save(path, "JPEG", quality=q, optimize=True, progressive=True, subsampling=0)
        if os.path.getsize(path) < limit:
            return q
    return q


def render(key, theme, data, idx=None):
    th = THEMES[theme]
    big = cta(th, 2, data) if key == "cta" else finish(draw_map(NODES[key], th, 2, data), NODES[key], th, 2)
    stem = f"{idx:02d}_{key}" if idx is not None else f"{key}_{theme}"
    d1, d2 = OUT / "carousel", OUT / "carousel_2x"
    d1.mkdir(parents=True, exist_ok=True); d2.mkdir(parents=True, exist_ok=True)
    save(big, d2 / f"{stem}.jpg", limit=6e6)
    q = save(big.resize((W, H), Image.LANCZOS), d1 / f"{stem}.jpg")
    print(f"{stem} [{theme}]: {os.path.getsize(d1 / f'{stem}.jpg') / 1e6:.2f} MB q{q}", flush=True)


def sheet():
    files = sorted((OUT / "carousel").glob("*.jpg"))
    cols, tw = 5, 324
    th_ = int(tw * H / W)
    rows = math.ceil(len(files) / cols)
    sh = Image.new("RGB", (cols * (tw + 12) + 12, rows * (th_ + 12) + 12), "#FFFFFF")
    for i, f in enumerate(files):
        im = Image.open(f).resize((tw, th_), Image.LANCZOS)
        sh.paste(im, (12 + (i % cols) * (tw + 12), 12 + (i // cols) * (th_ + 12)))
    sh.save(OUT / "contact_sheet.jpg", quality=86)
    print("sheet", sh.size)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--fetch", action="store_true"); ap.add_argument("--all", action="store_true")
    ap.add_argument("--sheet", action="store_true")
    ap.add_argument("--node"); ap.add_argument("--theme")
    a = ap.parse_args()
    OUT.mkdir(exist_ok=True)
    data = load_data() if (a.fetch or a.all or a.node) else None
    if a.all:
        for i, (k, t) in enumerate(CAROUSEL, 1):
            render(k, t, data, i)
        sheet()
    elif a.node:
        idx = next((i for i, (k, _) in enumerate(CAROUSEL, 1) if k == a.node), None)
        render(a.node, a.theme or dict(CAROUSEL)[a.node], data, idx)
    if a.sheet:
        sheet()
