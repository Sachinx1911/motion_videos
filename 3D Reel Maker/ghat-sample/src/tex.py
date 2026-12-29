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
def wood(im,rot=False):
    p=Image.open(os.path.join(os.path.dirname(O),'ph','old_planks_02_c.jpg')).convert('L'); p=p.rotate(90) if rot else p; w,h=im.size; n=1024; t=Image.new('L',(w,h)); [t.paste(p.resize((n,n)),(x,y)) for x in range(0,w,n) for y in range(0,h,n)]; k=np.asarray(t).astype('f4'); k=(k/k.mean())**1.35; a=np.asarray(im.convert('RGB')).astype('f4'); q=np.asarray(Image.open(os.path.join(os.path.dirname(O),'ph','wood_peeling_paint_weathered_c.jpg')).convert('RGB').resize((1024,1024))).astype('f4'); q=np.tile(q,(h//1024+1,w//1024+1,1))[:h,:w]; m=np.clip((q[...,0]-q[...,2]-30)/40,0,1)[...,None]*.55; a=a*(1-m)+np.array([96,66,48])*m
    return Image.fromarray((a*k[...,None]).clip(0,255).astype('u1'))
W,H=1600,1000;im=Image.new('RGB',(W,H),'#93422a');d=ImageDraw.Draw(im);d.rectangle((0,H-80,W,H),fill='#2f7c80');border(d,W,H,46,'#d9a03a','#2f7c80')
for i,c in enumerate(('#2f7f86','#28559a','#3a8a58')):
    x=70+i*495;d.rectangle((x,190,x+470,420),fill=c);d.rectangle((x+16,206,x+454,404),outline='#e8c26a',width=8);d.ellipse((x+115,222,x+355,388),outline='#e8dcb8',width=9);flower(d,x+235,305,62,'#f1e3bf','#c9482e');[flower(d,x+q,305,30,'#e8c26a','#93422a') for q in(62,408)]
d.rectangle((60,470,W-60,760),outline='#e0b458',width=9);f0=ImageFont.truetype('C:/Windows/Fonts/ROCKB.TTF' if os.path.exists('C:/Windows/Fonts/ROCKB.TTF') else 'C:/Windows/Fonts/georgiab.ttf',150)
t='HORN O.K. PLEASE';sz=int(150*1330/d.textlength(t,font=f0));k=ImageFont.truetype(f0.path,sz);w=d.textlength(t,font=k);b=d.textbbox((0,0),t,font=k);y=615-(b[1]+b[3])/2;d.text((W/2-w/2+6,y+7),t,font=k,fill='#3b160e');d.text((W/2-w/2,y),t,font=k,fill='#f0dfb4')
f=F(66);[d.text((x-d.textlength(t,font=f)/2,800),t,font=f,fill='#f0dfb4')for t,x in(('USE DIPPER',430),('AT NIGHT',1170))];[flower(d,x,838,46,'#f1e3bf','#c9482e')for x in(130,800,1470)];wood(dirt(im,2,.4)).save(O+'/tail.png')
W,H=3200,800;im=Image.new('RGB',(W,H),'#93422a');d=ImageDraw.Draw(im);d.rectangle((0,H-90,W,H),fill='#28559a');border(d,W,H,56,'#d9a03a','#3a8a58')
for i in range(8):x=i*400;c=('#28559a','#a8432a','#2f7f86','#3a8a58')[i%4];d.rectangle((x+34,150,x+366,H-150),fill=c);d.rectangle((x+50,166,x+350,H-166),outline='#e8c26a',width=8);flower(d,x+200,H//2,88,'#f1e3bf',('#c9482e','#e0a030')[i%2]);[flower(d,x+200,y,34,'#e8c26a','#93422a') for y in(H//2-150,H//2+150)]
wood(dirt(im,5,.45)).save(O+'/side.png')
