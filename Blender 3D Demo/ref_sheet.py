# One labelled sheet from images/ambika_ref -> out/ambika_reference_sheet.jpg ; guide lines show if heights match
import os
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(H, 'images', 'ambika_ref'); f = ImageFont.truetype(os.path.join(H, 'fonts', 'Mukta-ExtraBold.ttf'), 40)
TOP = [('front', 'समोरून'), ('left', 'डावी बाजू'), ('right', 'उजवी बाजू'), ('back', 'मागून')]; LOW = [('top', 'वरून'), ('face_front', 'चेहरा समोरून'), ('face_34', 'चेहरा 3/4'), ('face_side', 'चेहरा बाजूने'), ('hair', 'केस व वेणी')]
W = 2900; im = Image.new('RGB', (W, 2330), (236, 236, 234)); d = ImageDraw.Draw(im)
def row(items, y, h, crop, lines=()):
    w = (W-20*(len(items)+1))//len(items)
    for i, (n, t) in enumerate(items):
        x = 20+i*(w+20); p = os.path.join(R, n+'.png'); d.text((x, y), t, font=f, fill=(30, 30, 40)); box = (x, y+62, x+w, y+62+h)
        if not os.path.exists(p): d.rectangle(box, outline=(150, 150, 150), width=3); continue
        q = Image.open(p).convert('RGB'); a, b = q.size; q = q.crop((0, int(b*crop[0]), a, int(b*crop[1]))); k = max(w/q.width, h/q.height); q = q.resize((round(q.width*k), round(q.height*k))); q = q.crop(((q.width-w)//2, (q.height-h)//2, (q.width-w)//2+w, (q.height-h)//2+h)); im.paste(q, box[:2])
row(TOP, 10, 1230, (.03, .99)); row(LOW, 1320, 920, (0, 1)); im.save(os.path.join(H, 'out', 'ambika_reference_sheet.jpg'), quality=92); print(im.size)
