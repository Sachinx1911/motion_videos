"""Free CC0 assets from polyhaven.com into lib/ (models 1k-2k, textures 2k, sky 2k). Run again = only what is missing."""
import os; os.path.exists("/etc/ssl/cert.pem") and os.environ.setdefault("SSL_CERT_FILE", "/etc/ssl/cert.pem")      # python.org Python on a Mac has no certificates of its own
import json, urllib.request, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
L = pathlib.Path(__file__).resolve().parent/'lib'; U = {'User-Agent': 'blender-asset-fetch/1.0'}
MODELS = {k: '1k' for k in 'barrel_03 tire_pump standing_chalkboard_01 old_tyre wooden_stool_01 carved_wooden_elephant plastic_bottle_gallon stone_01 rock_07 boulder_01 rock_moss_set_01 shrub_01 shrub_03 fern_02 planter_pot_clay brass_pot_01 wooden_bucket_01 jacaranda_tree grass_bermuda_01 potted_plant_04 namaqualand_boulder_05 lifebuoy wooden_ladder'.split()}
TEX = 'mossy_stone_wall old_stone_wall red_laterite_soil_stones brown_mud_02 excavated_soil_wall rocks_ground_02 clay_roof_tiles_02 damaged_plaster painted_metal_shutter blue_metal_plate metal_plate_02 coast_sand_02 aerial_sand leafy_grass forest_ground_04 cotton_jersey denim_fabric_03 rusty_painted_metal green_metal_rust rock_face_03 wood_peeling_paint_weathered plastered_wall_04'.split()
SKY = {'kloofendal_48d_partly_cloudy_puresky': '2k'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=U), timeout=90).read()
def save(url, f):
    assert url.startswith('https://dl.polyhaven.org/'), url
    assert L in f.resolve().parents, f
    if not f.exists(): f.parent.mkdir(parents=True, exist_ok=True); f.write_bytes(get(url))
    return f.stat().st_size
def one(a):
    kind, n = a
    try:
        j = json.loads(get(f'https://api.polyhaven.com/files/{n}'))
        if kind == 'm': g = j['gltf'][MODELS[n]]['gltf']; b = save(g['url'], L/'models'/n/f'{n}.gltf')+sum(save(v['url'], L/'models'/n/p) for p, v in g['include'].items())
        elif kind == 't': b = sum(save(j[k]['2k']['jpg']['url'], L/'tex'/f'{n}_{s}.jpg') for k, s in (('Diffuse', 'c'), ('nor_gl', 'n'), ('Rough', 'r')) if k in j)
        else: b = save(j['hdri'][SKY[n]]['hdr']['url'], L/'sky'/f'{n}.hdr')
        return n, round(b/1e6, 1)
    except Exception as e: return n, 'FAILED '+repr(e)[:120]
with ThreadPoolExecutor(8) as e: r = list(e.map(one, [('m', n) for n in MODELS]+[('t', n) for n in TEX]+[('s', n) for n in SKY]))
print(*(f'{a}:{b}' for a, b in r)); print('MB', sum(b for _, b in r if not isinstance(b, str)))
