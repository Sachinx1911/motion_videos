"""Hand-painted looking pattern pictures (PIL)."""
from PIL import Image, ImageDraw, ImageFilter
import math, random, os, numpy as np
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex'); os.makedirs(O, exist_ok=True); pi = math.pi
def age(im, amt=10, seed=1, blot=14):
    r = np.random.default_rng(seed); a = np.asarray(im.convert('RGB')).astype(float); h, w = a.shape[:2]
    n = np.asarray(Image.fromarray((r.random((h//48+2, w//48+2))*255).astype('u1')).resize((w, h), 3)).astype(float)/255-.5; a += n[..., None]*blot*2+r.normal(0, amt*.35, (h, w, 1)); return Image.fromarray(a.clip(0, 255).astype('u1'))
def tile():
    S = 2048; im = Image.new('RGB', (S, S), '#f0e2c4'); d = ImageDraw.Draw(im); c = S//2; te, ru, mu, dk = '#1f7a74', '#c4512f', '#e3a532', '#5a2f22'
    for x in (0, S):
        for y in (0, S):
            for r, col in ((820, te), (700, '#f0e2c4'), (640, mu), (520, te), (300, '#f0e2c4'), (200, ru)): d.ellipse((x-r, y-r, x+r, y+r), fill=col)
            for k in range(16): a = 2*pi*k/16; X, Y = x+410*math.cos(a), y+410*math.sin(a); d.ellipse((X-52, Y-52, X+52, Y+52), fill='#f0e2c4')
    def star(R, r, n, col, rot=0): d.polygon([(c+(R if i % 2 == 0 else r)*math.cos(pi*i/n+rot), c+(R if i % 2 == 0 else r)*math.sin(pi*i/n+rot)) for i in range(2*n)], fill=col)
    star(620, 260, 4, ru, pi/4*0); star(430, 230, 4, mu, pi/4); star(300, 150, 8, '#f0e2c4'); d.ellipse((c-105, c-105, c+105, c+105), fill=te); d.ellipse((c-45, c-45, c+45, c+45), fill=mu)
    d.rectangle((0, 0, S-1, S-1), outline='#8b7a60', width=16); age(im, 9).resize((1024, 1024), 1).save(O+'/tile.png')
    im = Image.new('RGB', (1024, 1024), '#efe0c2'); d = ImageDraw.Draw(im)
    for i in range(4):
        for j in range(4):
            if (i+j) % 2: d.rectangle((i*256, j*256, i*256+255, j*256+255), fill='#9c3f2b')
            d.rectangle((i*256, j*256, i*256+255, j*256+255), outline='#6b5844', width=5); q = 34; d.polygon([(i*256, j*256-q), (i*256+q, j*256), (i*256, j*256+q), (i*256-q, j*256)], fill='#1d5f5b')
    age(im).save(O+'/check.png')
def warli():
    W, H = 4096, 512; im = Image.new('RGB', (W, H), '#a5472c'); d = ImageDraw.Draw(im); w = '#fbf1dc'; r = random.Random(4)
    def man(x, y, s, la, ra, leg):
        d.polygon([(x-34*s, y-62*s), (x+34*s, y-62*s), (x, y)], fill=w); d.polygon([(x-26*s, y+52*s), (x+26*s, y+52*s), (x, y)], fill=w); d.ellipse((x-17*s, y-108*s, x+17*s, y-74*s), fill=w); L = int(9*s)
        for sx, a in ((-1, la), (1, ra)): ex, ey = x+sx*34*s+sx*38*s, y-62*s-a*30*s; d.line([(x+sx*32*s, y-60*s), (ex, ey), (ex+sx*30*s, ey-a*36*s)], fill=w, width=L, joint='curve')
        for sx in (-1, 1): d.line([(x+sx*14*s, y+50*s), (x+sx*(26+leg*10)*s, y+92*s), (x+sx*(14+leg*22)*s, y+132*s), (x+sx*(34+leg*22)*s, y+134*s)], fill=w, width=L, joint='curve')
    for i in range(24):
        x = 85+i*W/24
        if i % 8 == 3:
            d.line([(x, 440), (x, 170)], fill=w, width=10)
            for k in range(9): yy = 175+k*24; q = 28+k*7; d.line([(x-q, yy-26), (x, yy), (x+q, yy-26)], fill=w, width=6)
        elif i % 8 == 7: d.ellipse((x-62, 180, x+62, 304), outline=w, width=9); d.ellipse((x-30, 212, x+30, 272), fill=w); [d.line([(x+72*math.cos(a), 242+72*math.sin(a)), (x+98*math.cos(a), 242+98*math.sin(a))], fill=w, width=7) for a in (k*pi/9 for k in range(18))]
        else: man(x, 292, 1.05, r.choice((-.3, .8)), r.choice((-.3, .8)), r.random())
    for y0, s in ((18, 1), (H-18, -1)):
        d.line([(0, y0), (W, y0)], fill=w, width=8); [d.polygon([(k*32, y0+s*10), (k*32+32, y0+s*10), (k*32+16, y0+s*40)], fill=w) for k in range(W//32)]
    age(im.filter(ImageFilter.GaussianBlur(1)), 8, 3).save(O+'/warli.png')
def sky():
    W, H = 2048, 2048; a = np.zeros((H, W, 3)); st = [(0, (72, 148, 178)), (.45, (158, 205, 205)), (.75, (250, 214, 160)), (1, (244, 164, 112))]
    for i in range(H):
        t = i/H
        for (p, c), (q, e) in zip(st, st[1:]):
            if p <= t <= q: u = (t-p)/(q-p); a[i] = [c[k]+(e[k]-c[k])*u for k in range(3)]
    im = Image.fromarray(a.astype('u1')); d = ImageDraw.Draw(im, 'RGBA'); r = random.Random(3)
    for i in range(1500): x, y, l = r.random()*W, r.random()*H, 60+r.random()*260; d.line([(x, y), (x+l, y+r.uniform(-8, 8))], fill=(255, 255, 255, 14) if r.random() > .5 else (40, 90, 110, 12), width=int(6+r.random()*16))
    im.save(O+'/sky.png')
    for i in range(26):
        x = i*84+r.random()*20; h = 260+r.random()*520; c = r.choice([(92, 122, 128), (120, 132, 128), (150, 128, 112), (78, 108, 120)]); d.rectangle((x, H-h, x+78, H), fill=c+(255,))
        for yy in range(int(H-h)+24, H-20, 44):
            for xx in range(3): d.rectangle((x+10+xx*22, yy, x+22+xx*22, yy+20), fill=(255, 226, 160, 255) if r.random() < .45 else (60, 84, 94, 255))
    age(im, 6, 5, 8).save(O+'/skyline.png')
def papers():
    P = [('#f1c56f', '#d98a3a', 0), ('#9fc9bd', '#2b7f78', 1), ('#ef9f7f', '#fbe3c6', 2), ('#cfe0e2', '#5c8ea6', 3), ('#f3e2bd', '#c4553a', 1), ('#b9cf9a', '#f8f0d4', 0)]
    for k, (bg, fg, t) in enumerate(P):
        im = Image.new('RGB', (512, 512), bg); d = ImageDraw.Draw(im)
        for i in range(8):
            for j in range(8):
                x, y = i*64+32*(j % 2)+16, j*64+32
                if t == 0: d.ellipse((x-11, y-11, x+11, y+11), fill=fg)
                if t == 1: [d.ellipse((x+14*math.cos(a)-7, y+14*math.sin(a)-7, x+14*math.cos(a)+7, y+14*math.sin(a)+7), fill=fg) for a in (q*2*pi/5 for q in range(5))]
                if t == 2 and j == 0: d.rectangle((i*64, 0, i*64+22, 512), fill=fg)
                if t == 3: d.polygon([(x, y-24), (x+13, y), (x, y+24), (x-13, y)], fill=fg)
        age(im, 8, k).save(O+f'/paper{k}.png')
tile(); warli(); sky(); papers()
