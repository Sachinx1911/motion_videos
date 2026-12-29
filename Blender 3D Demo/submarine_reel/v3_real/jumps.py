"""Finds jumps: difference between following pictures of each shot. python3 jumps.py [folder]. A picture far above its neighbours is named."""
import sys, glob, numpy as np; from PIL import Image
for d in sorted(glob.glob(f"out/{sys.argv[1] if len(sys.argv) > 1 else 'pv'}/*")):
    A = [np.asarray(Image.open(f).convert('L').resize((108, 192)), 'f4') for f in sorted(glob.glob(d+'/*.jpg'))]
    if len(A) < 6: continue
    D = np.array([abs(a-b).mean() for a, b in zip(A, A[1:])]); m = np.array([np.median(D[max(0, i-4):i+5]) for i in range(len(D))]); print(d[-2:], len(A), 'mean', D.mean().round(2), 'jumps', [(int(i)+2, round(float(D[i]), 1), round(float(m[i]), 1)) for i in np.where((D > 2.2*m) & (D > 1.2))[0]], 'still', int((D < .03).sum()))
