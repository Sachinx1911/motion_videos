# Dark street map of Navi Mumbai (OpenFreeMap "fiord" style, labels off) -> site/a/MAP_navi.jpg + map/places.json (pixel coords)
import json, pathlib
from playwright.sync_api import sync_playwright
P={'Vashi':(72.9988,19.0632),'Nerul':(73.0182,19.0336),'Airoli':(72.9994,19.1585),'Ulwe':(73.0125,18.9711),'Dronagiri':(72.9647,18.8813),
   'Taloja':(73.0922,19.0755),'Morbe':(73.2622,18.9109),'Kharghar':(73.0735,19.0525)}
nm=json.load(open('map/nm.json'))[0]['geojson']['coordinates'][0]
B=[[72.90,18.84],[73.30,19.21]]
html=f'''<!doctype html><html><head><meta charset="utf-8"><link href="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css" rel="stylesheet">
<script src="https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"></script><style>html,body,#m{{margin:0;width:1500px;height:1500px}}</style></head><body><div id="m"></div><script>
const map=new maplibregl.Map({{container:'m',style:'https://tiles.openfreemap.org/styles/fiord',bounds:{json.dumps(B)},fitBoundsOptions:{{padding:0}},interactive:false,attributionControl:false,preserveDrawingBuffer:true}});
map.on('load',()=>{{for(const l of map.getStyle().layers){{if(l.type==='symbol')map.setLayoutProperty(l.id,'visibility','none')}}}});
map.once('idle',()=>{{setTimeout(()=>{{window.PTS=Object.fromEntries(Object.entries({json.dumps(P)}).map(([k,v])=>{{const p=map.project(v);return [k,[p.x*2,p.y*2]]}}));
window.NM={json.dumps(nm)}.map(v=>{{const p=map.project(v);return [Math.round(p.x*2),Math.round(p.y*2)]}});window.DONE=1}},1500)}});
</script></body></html>'''
pathlib.Path('map/map.html').write_text(html)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1500,'height':1500},device_scale_factor=2)
    pg.on('console',lambda m:print('CONSOLE',m.text))
    pg.goto(pathlib.Path('map/map.html').resolve().as_uri());pg.wait_for_function('window.DONE===1',timeout=120000)
    pg.screenshot(path='site/a/MAP_navi.jpg',type='jpeg',quality=90)
    json.dump({'pts':pg.evaluate('PTS'),'nm':pg.evaluate('NM'),'size':[3000,3000],'bounds':B},open('map/places.json','w'))
    b.close()
print('ok')
