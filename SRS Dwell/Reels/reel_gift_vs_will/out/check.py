import asyncio,pathlib,sys
A0,B0=float(sys.argv[1]),float(sys.argv[2])
from playwright.async_api import async_playwright
JS='''(t)=>{seek(t);const o=[];const op=e=>{let v=1;while(e&&e.id!=='root'){const s=getComputedStyle(e);if(s.display==='none')return 0;v*=+s.opacity;e=e.parentElement}return v};
for(const e of document.querySelectorAll('#stage text,#hud .capline,#stage .inner span')){if(op(e)<.18)continue;const b=e.getBoundingClientRect();if(b.width<3||!e.textContent.trim())continue;o.push([e.textContent.slice(0,30),b.left,b.top+b.height*.18,b.right,b.bottom-b.height*.2])}return o}'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('ERR',e));await pg.goto(pathlib.Path('site/index.html').resolve().as_uri());await pg.wait_for_function('window.READY===true')
    sc=await pg.evaluate('SCN.map(s=>s.t)');seen={};t=A0
    while t<B0:
      if not any(-.02<=t-x<=.5 for x in sc[1:]):
        o=await pg.evaluate(JS,t)
        for n,l,to,r,bt in o:
          if l<36 or r>1044 or (r>862 and bt>880 and to<1700 and t<64.8): seen.setdefault(('EDGE',n),[t,round(l),round(r),round(to)])
        for i in range(len(o)):
          for j in range(i+1,len(o)):
            A,B=o[i],o[j];w=min(A[3],B[3])-max(A[1],B[1]);h=min(A[4],B[4])-max(A[2],B[2])
            if w>6 and h>6 and A[0] not in B[0] and B[0] not in A[0]: seen.setdefault(('OVER',A[0],B[0]),[t,round(w),round(h)])
      t=round(t+.1,2)
    for k,v in sorted(seen.items(),key=lambda x:x[1][0]):print(k,v)
    print('end');await b.close()
asyncio.run(main())
