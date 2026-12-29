"""Finds pictures where something goes pure black (a fault of long runs, fins of the fish). python3 black.py [folder in out/] [shots]"""
import sys, glob, numpy as np; from PIL import Image
F = sys.argv[1] if len(sys.argv) > 1 else 'pv'
for s in (sys.argv[2:] or ['11', '14', '15']):
    fs = sorted(glob.glob(f'out/{F}/{s}/*.jpg')); c = []
    for f in fs: a = np.asarray(Image.open(f).convert('RGB').resize((388, 690), Image.BOX), 'i4'); c.append(int((a.max(2) < 12).sum()))
    if not c: continue
    c = np.array(c); base = np.percentile(c, 20); bad = [(int(fs[i][-8:-4]), int(c[i])) for i in np.where(c > base+4)[0]]; print(F, s, len(c), 'usual', int(base), 'black in', len(bad), bad[:60])
