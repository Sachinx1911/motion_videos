"""free CC0 photo textures from polyhaven.com (colour, normal, roughness, 2k jpg). About 144 MB. Skips what is already there.
python getph.py            the standard set
python getph.py name ...   more textures by their name on polyhaven.com/textures"""
import json,ssl,urllib.request,pathlib,sys,os
from concurrent.futures import ThreadPoolExecutor
O=pathlib.Path(os.environ.get('R3D_PH') or pathlib.Path(os.environ.get('R3D_HOME') or pathlib.Path.home()/'.3d-reel')/'ph'); O.mkdir(parents=True,exist_ok=True)
N=sys.argv[1:] or 'rock_face_03 rock_face cliff_side worn_asphalt asphalt_04 distressed_painted_planks old_planks_02 wood_peeling_paint_weathered green_metal_rust rusty_painted_metal denim_fabric brown_leather concrete_wall_008 aerial_grass_rock dry_river_pebbles excavated_soil_wall bark_brown_02 forest_ground_04 rubber_tiles'.split()
C=ssl.create_default_context()
if not C.get_ca_certs() and os.path.exists('/etc/ssl/cert.pem'): C.load_verify_locations('/etc/ssl/cert.pem')      # python.org Python on a Mac comes without certificates
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'blender-texture-fetch/1.0'}),timeout=90,context=C).read()
def one(n):
    try:
        if all((O/f'{n}_{s}.jpg').exists() for s in 'cnr'): return n,'already here'
        j=json.loads(get(f'https://api.polyhaven.com/files/{n}')); r=0
        for k,s in(('Diffuse','c'),('nor_gl','n'),('Rough','r')):
            if k not in j: continue
            f=O/f'{n}_{s}.jpg'; u=j[k]['2k']['jpg']['url']; assert u.startswith('https://dl.polyhaven.org/'),u
            if not f.exists(): t=f.with_suffix('.part'); t.write_bytes(get(u)); t.replace(f); r+=f.stat().st_size
        return n,f'{r/1e6:.1f} MB'
    except Exception as e: return n,f'FAILED: {e}'
with ThreadPoolExecutor(6) as e: R=list(e.map(one,N))
for x in R: print(*x)
print(O); sys.exit(any('FAILED' in x[1] for x in R))
