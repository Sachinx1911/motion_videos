# OSM coastline -> flat map PNG for reel_nm_share (2160x2498 = 2x of the 1080x1249 map space)
# projection (1x): x=(lon-72.78)/0.40*1080 ; y=(19.30-lat)*2839.1
import json, numpy as np
from PIL import Image, ImageDraw
S=2; Wd,Hd=1080*S,1249*S
X=lambda lo:(lo-72.78)/0.40*1080*S; Y=lambda la:(19.30-la)*2839.1*S
d=json.load(open('raw/coast.json',encoding='utf-8'))
m=Image.new('L',(Wd,Hd),0); dr=ImageDraw.Draw(m)
for e in d['elements']:
    g=e.get('geometry') or []
    pts=[(X(p['lon']),Y(p['lat'])) for p in g]
    if len(pts)>1: dr.line(pts,fill=255,width=11)
cr=json.load(open('raw/creek.json',encoding='utf-8'))
for e in cr['elements']:
    tg=e.get('tags',{})
    if tg.get('water') not in ('river','creek') and 'Creek' not in tg.get('name',''): continue
    ws=[e.get('geometry') or []] if e['type']=='way' else [mm.get('geometry') or [] for mm in e.get('members',[])]
    for g in ws:
        pts=[(X(q['lon']),Y(q['lat'])) for q in g]
        if len(pts)>1: dr.line(pts,fill=255,width=11)
sea=m.copy()
for lo,la in [(72.79,19.0),(72.95,18.98),(72.90,18.90)]:
    x,y=int(X(lo)),int(Y(la))
    if 0<=x<Wd and 0<=y<Hd and sea.getpixel((x,y))==0: ImageDraw.floodfill(sea,(x,y),128)
a=np.array(sea); seam=(a==128)|(a==255)  # thin upper creek = its outline strokes
print('sea fraction',seam.mean().round(3))
# colours
img=np.zeros((Hd,Wd,3),np.uint8); img[:]=(0xF6,0xF3,0xEC); img[seam]=(0xDD,0xEF,0xFA)
coast=np.zeros_like(seam)
# Navi Mumbai tint (CIDCO nodes, rough outline Airoli..Panvel..Ulwe/Dronagiri), only on land
nm=[(72.99,19.17),(73.03,19.17),(73.035,19.10),(73.06,19.05),(73.13,19.02),(73.15,18.97),(73.08,18.91),(72.98,18.92)]
pm=Image.new('L',(Wd,Hd),0); ImageDraw.Draw(pm).polygon([(X(lo),Y(la)) for lo,la in nm],fill=255)
from PIL import ImageFilter
w=np.array(pm.filter(ImageFilter.GaussianBlur(28)),np.float32)/255*(~seam)
for c,v in enumerate((0xD5,0xEF,0xE4)): img[...,c]=(img[...,c]*(1-w)+v*w).astype(np.uint8)
Image.fromarray(img).save('site/a/map.png',optimize=True)
Image.fromarray(img).resize((540,624)).save('raw/map_check.png')
