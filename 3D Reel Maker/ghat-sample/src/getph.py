"""free CC0 textures from polyhaven.com: 2k jpg colour, normal, roughness"""
import json,urllib.request,pathlib,sys
from concurrent.futures import ThreadPoolExecutor
O=pathlib.Path(__file__).parent/'ph'; U={'User-Agent':'blender-texture-fetch/1.0'}
N='rock_face_03 rock_face cliff_side worn_asphalt asphalt_04 distressed_painted_planks old_planks_02 wood_peeling_paint_weathered green_metal_rust rusty_painted_metal denim_fabric brown_leather concrete_wall_008 aerial_grass_rock dry_river_pebbles excavated_soil_wall bark_brown_02 forest_ground_04 rubber_tiles'.split()
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=U),timeout=60).read()
def one(n):
    j=json.loads(get(f'https://api.polyhaven.com/files/{n}')); r=[]
    for k,s in(('Diffuse','c'),('nor_gl','n'),('Rough','r')):
        if k not in j: r.append('no '+k); continue
        f=O/f'{n}_{s}.jpg'; v=j[k]['2k']['jpg']
        assert v['url'].startswith('https://dl.polyhaven.org/'),v['url']
        if not f.exists(): f.write_bytes(get(v['url']))
        r.append(f'{f.stat().st_size/1e6:.1f}')
    return n,r
with ThreadPoolExecutor(6) as e:
    for x in e.map(one,N): print(*x)
from PIL import Image,ImageDraw
s=Image.new('RGB',(1750,780)); d=ImageDraw.Draw(s)
for i,n in enumerate(N): s.paste(Image.open(O/f'{n}_c.jpg').convert('RGB').resize((250,250)),(i%7*250,i//7*260)); d.text((i%7*250+6,i//7*260+6),n,fill='yellow',stroke_width=2,stroke_fill='black')
s.save(sys.argv[1])
