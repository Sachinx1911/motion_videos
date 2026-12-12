# House-look recolour of site/a/map.png (OSM geometry unchanged): clear blue sea, warm land, navy tint for Navi Mumbai, coast line.
# Run from the reel folder after raw/build_map.py.  -> site/a/map_card.png
import numpy as np
from PIL import Image, ImageFilter
a=np.array(Image.open('site/a/map.png').convert('RGB')).astype(np.float32)
sea=(np.abs(a-np.array([0xDD,0xEF,0xFA])).sum(2)<6)
w=np.clip((0xF6-a[...,0])/(0xF6-0xD5),0,1)*(~sea)
out=np.zeros_like(a); out[:]=(0xF7,0xF3,0xEA)
for c,v in enumerate((0xB9,0xC8,0xF4)): out[...,c]=out[...,c]*(1-w*.9)+v*w*.9
out[sea]=(0xB7,0xDB,0xF6)
m=Image.fromarray((sea*255).astype(np.uint8))
edge=np.array(m.filter(ImageFilter.MaxFilter(7)),np.int16)-np.array(m.filter(ImageFilter.MinFilter(7)),np.int16)
e=np.array(Image.fromarray((edge>0).astype(np.uint8)*255).filter(ImageFilter.GaussianBlur(1.2)),np.float32)/255
for c,v in enumerate((0x6F,0xA8,0xD6)): out[...,c]=out[...,c]*(1-e)+v*e
Image.fromarray(out.astype(np.uint8)).save('site/a/map_card.png',optimize=True)
