import sys,glob,os
from PIL import Image
d,o,n=sys.argv[1],sys.argv[2],int(sys.argv[3]);f=sorted(glob.glob(d+'/*.png'));r=-(-len(f)//n);w=int(sys.argv[4]) if len(sys.argv)>4 else 324;h=w*16//9
s=Image.new('RGB',(w*n,h*r))
for i,p in enumerate(f): s.paste(Image.open(p).convert('RGB').resize((w,h),1),(i%n*w,i//n*h))
s.save(o)
