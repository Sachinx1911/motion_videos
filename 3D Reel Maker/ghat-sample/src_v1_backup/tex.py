"""Painted truck panels (PIL)."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, numpy as np, os
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex'); F=lambda s:ImageFont.truetype('C:/Windows/Fonts/impact.ttf',s)
def dirt(im,seed,low=.55):
    r=np.random.default_rng(seed);a=np.asarray(im.convert('RGB')).astype('f4');h,w=a.shape[:2];n=sum(np.asarray(Image.fromarray((r.random((max(2,h//k),max(2,w//k)))*255).astype('u1')).resize((w,h),3)).astype('f4')/255*g for k,g in((160,.5),(50,.3),(12,.2)))
    st=np.asarray(Image.fromarray((r.random((6,w//10))*255).astype('u1')).resize((w,h),3)).astype('f4')/255
    y=np.linspace(0,1,h)[:,None];m=np.clip((n-.52)*3+(y**2)*.55+(st-.6)*.5,0,1)*low;d=np.array([112,92,70],'f4');a=a*(1-m[...,None])+d*m[...,None];sc=(r.random((h//2,w//2))>.9985);sc=np.asarray(Image.fromarray((sc*255).astype('u1')).resize((w,h),0).filter(ImageFilter.MaxFilter(3)))>0;a[sc]=a[sc]*.4+60
    return Image.fromarray(a.clip(0,255).astype('u1'))
def flower(d,x,y,r,c1,c2):
    for k in range(8):a=k*math.pi/4;X,Y=x+r*.6*math.cos(a),y+r*.6*math.sin(a);d.ellipse((X-r*.4,Y-r*.4,X+r*.4,Y+r*.4),fill=c1)
    d.ellipse((x-r*.35,y-r*.35,x+r*.35,y+r*.35),fill=c2)
def border(d,w,h,b,c1,c2):
    for x in range(0,w,b):
        for y in(0,h-b):d.polygon([(x,y+b),(x+b//2,y),(x+b,y+b)],fill=c1 if(x//b)%2 else c2)
W,H=1600,1000;im=Image.new('RGB',(W,H),'#1f5fa8');d=ImageDraw.Draw(im);d.rectangle((0,0,W,70),fill='#f0b41e');d.rectangle((0,H-70,W,H),fill='#f0b41e');border(d,W,H,70,'#c9281e','#1d7a4a')
for x0,x1 in((60,W//2-20),(W//2+20,W-60)):d.rectangle((x0,110,x1,H-110),fill='#d8431f');d.rectangle((x0+22,132,x1-22,H-132),outline='#f7cf4a',width=12)
d.rectangle((120,360,W-120,640),fill='#f4c22b');d.rectangle((136,376,W-136,624),outline='#8e1a14',width=8);f=F(190);t='HORN OK PLEASE';w=d.textlength(t,font=f);k=ImageFont.truetype('C:/Windows/Fonts/impact.ttf',int(190*1240/w));w=d.textlength(t,font=k);b=d.textbbox((0,0),t,font=k)
d.text((W/2-w/2+5,500-(b[1]+b[3])/2+6),t,font=k,fill='#f8e7b4');d.text((W/2-w/2,500-(b[1]+b[3])/2),t,font=k,fill='#8e1a14')
for x in(270,W-270):flower(d,x,245,86,'#f7e9c8','#f0b41e');flower(d,x,755,86,'#f7e9c8','#1d7a4a')
for x in(W/2-190,W/2+190):flower(d,x,245,52,'#f0b41e','#f7e9c8')
f=F(74);[d.text((x-d.textlength(t,font=f)/2,712),t,font=f,fill='#f8e7b4')for t,x in(('USE DIPPER',540),('AT NIGHT',1060))];dirt(im,2).save(O+'/tail.png')
W,H=3200,800;im=Image.new('RGB',(W,H),'#d8431f');d=ImageDraw.Draw(im);d.rectangle((0,0,W,90),fill='#f0b41e');d.rectangle((0,H-90,W,H),fill='#1f5fa8');border(d,W,H,60,'#1d7a4a','#c9281e')
for i in range(8):x=i*400;d.rectangle((x+34,140,x+366,H-140),fill=('#1f5fa8','#1d7a4a')[i%2]);d.rectangle((x+50,156,x+350,H-156),outline='#f7cf4a',width=9);flower(d,x+200,H//2,92,'#f7e9c8',('#c9281e','#f0b41e')[i%2])
dirt(im,5).save(O+'/side.png')
