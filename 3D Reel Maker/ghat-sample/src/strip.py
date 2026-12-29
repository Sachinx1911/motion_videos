"""strip.py out.png shots... : 8 frames per shot, one row each"""
import sys,glob
from PIL import Image
R=sys.argv[2:]; s=Image.new('RGB',(8*240,len(R)*427))
for j,n in enumerate(R):
    f=sorted(glob.glob(f'../draft/frames/{n}/*.jpg'))
    for i in range(8): s.paste(Image.open(f[round(i*(len(f)-1)/7)]).resize((240,427)),(i*240,j*427))
s.save(sys.argv[1])
