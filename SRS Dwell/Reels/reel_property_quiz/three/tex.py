# labels and prints for the 3D set, drawn by Chrome so Devanagari is right
import asyncio,pathlib
from playwright.async_api import async_playwright
F=pathlib.Path('site/a').resolve().as_uri()
CSS=f'''@font-face{{font-family:M;font-weight:800;src:url({F}/Mukta-ExtraBold.ttf)}}@font-face{{font-family:M;font-weight:600;src:url({F}/Mukta-SemiBold.ttf)}}@font-face{{font-family:P;font-weight:900;src:url({F}/Poppins-Black.ttf)}}
body{{margin:0;background:transparent}}#a{{display:flex;align-items:center;justify-content:center;font-family:P,M;font-weight:900;white-space:nowrap}}.m{{font-family:M;font-weight:800}}'''
L={}
for k,t in {'sarkar':'सरकार','builder':'बिल्डर','ek':'1% कमी','carpet':'कार्पेट','builtup':'बिल्ट-अप','oc':'OC','zero':'GST 0','das':'10%','vyaj':'व्याज','pach':'5 वर्षं','nahi':'नाही','ho':'हो'}.items():
    L['w_'+k]=(1500,310,f'<span class="m" style="font-size:250px;line-height:310px;color:#fff;padding-top:26px">{t}</span>')
L['w_qm']=(1500,310,'<span style="font-size:290px;color:#FFC21A">?</span>')
for n in range(1,11): L[f'n_{n}']=(500,310,f'<span style="font-size:230px;color:#fff">{n}</span>')
L['q']=(500,310,'<span style="font-size:260px;color:#fff">?</span>')
L['stamp']=(700,900,'''<div style="width:700px;height:900px;background:#F4F8EA;box-sizing:border-box;padding:34px;text-align:center"><div style="background:#BFDDB4;height:380px;border-radius:12px;border:6px solid #5F9C6B;box-sizing:border-box;color:#0E5F3C" class="m"><div style="font-size:120px;line-height:190px;padding-top:26px">स्टॅम्प</div><div style="font-size:120px;line-height:130px">ड्युटी</div></div>'''+''.join(f'<div style="height:16px;border-radius:8px;background:#B9C7B0;margin:44px {r}px 0 10px"></div>' for r in (20,60,30,220))+'</div>')
L['park']=(1200,900,'<div style="width:1200px;height:900px;background:#5E6773;position:relative">'+''.join(f'<div style="position:absolute;left:{x}px;top:60px;width:16px;height:640px;background:#fff"></div>' for x in (50,415,780,1134))+''.join(f'<div style="position:absolute;left:{x}px;top:90px;width:350px;text-align:center;font-size:190px;color:#fff">P</div>' for x in (66,431,796))+'</div>')
L['cal']=(800,620,'<div style="width:800px;height:620px;background:#fff"><div class="m" style="background:#D62839;color:#fff;font-size:120px;line-height:190px;height:170px;text-align:center">ताबा</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:22px;padding:34px">'+''.join(f'<div style="height:84px;border-radius:12px;background:{"#F3B8B8" if i<16 else "#E3E7EE"};color:#C92A2A;font-size:70px;line-height:88px;text-align:center">{"×" if i<16 else ""}</div>' for i in range(18))+'</div></div>')
L['oc_doc']=(700,900,'<div style="width:700px;height:900px;background:#FFFDF6;text-align:center;border:16px solid #0B7A75;box-sizing:border-box"><div style="font-size:230px;color:#0B7A75;padding-top:60px;line-height:300px">OC</div>'+''.join(f'<div style="height:16px;border-radius:8px;background:#C9D2DC;margin:44px {r}px 0 70px"></div>' for r in (70,110,190))+'</div>')
L['vikri']=(1000,640,'<div style="width:1000px;height:640px;background:#FFC21A;box-sizing:border-box;border:26px solid #14213D;position:relative;text-align:center;color:#14213D" class="m"><div style="font-size:300px;line-height:640px">विक्री</div><svg style="position:absolute;left:0;top:0" width="948" height="588"><path d="M90 70 L858 518 M858 70 L90 518" stroke="#D31527" stroke-width="58" stroke-linecap="round" opacity=".93"/></svg></div>')
L['naav']=(1000,620,'<div class="m" style="width:1000px;height:620px;background:#FFFDF6;box-sizing:border-box;border:26px solid #C99A3B;text-align:center;color:#14213D"><div style="font-size:150px;line-height:230px;padding-top:44px;color:#8A5B00">मालकीण</div><div style="font-size:210px;line-height:250px">अनिता</div></div>')
L['crack']=(1100,600,'<svg width="1100" height="600"><g fill="none" stroke="#4A3F38" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="15" d="M330 0 L372 84 L340 160 L432 236 L404 318 L520 382 L498 470 L590 600"/><path stroke-width="8" d="M432 236 L540 214 L604 262 L720 240 M404 318 L300 352 L262 430 L150 452 M520 382 L650 402 L700 470 L806 478 M340 160 L240 170 L190 128"/></g><path d="M404 318 L520 382 L470 424 L392 392z" fill="#B5673F"/></svg>')
L['note']=(600,280,'<div style="width:600px;height:280px;background:#8FBF9A;box-sizing:border-box;border:14px solid #5E9A6E;color:#2E6B45;font-size:190px;line-height:260px;text-align:center" class="m">₹</div>')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await b.new_page(viewport={'width':1600,'height':1000})
        pathlib.Path('three/t.html').write_text('<meta charset=utf-8><style>'+CSS+'</style><div id=a></div>')
        await pg.goto(pathlib.Path('three/t.html').resolve().as_uri())
        for k,(w,h,html) in L.items():
            await pg.evaluate('([w,h,x])=>{const a=document.getElementById("a");a.style.width=w+"px";a.style.height=h+"px";a.innerHTML=x}',[w,h,html]);await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(60)
            await pg.locator('#a').screenshot(path=f'three/tex/{k}.png',omit_background=True)
        await b.close()
asyncio.run(main())
