import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from board import *
def go(n): t=time.time(); sc.render.filepath=f'{out}/{n}.png'; bpy.ops.render.render(write_still=True); print(n,round(time.time()-t,1),'s')
base(30); cam(R(19.5,.6,1.9),R(36,-.6,1.7),28); go('1')
base(168,inside=True); cam(loc(.50,4.13,2.16),loc(.44,6.2,1.62),18,11,3); go('2')
bed(9,.34); cam((5007.2,9.5,1.6),(5000,11.2,1.25),30); go('3')
base(214); cam(R(150,30,34),R(214,-2,0),30); go('4')
