# Storyboard (3D "studio toy" look): Blender stills from out/sb3d + the words that will be on screen.
# Makes out/storyboard_3d.html (self-contained) and out/storyboard_3d.jpg.  Run from the reel folder.
import base64, io, asyncio
from PIL import Image
def b64(n):
    im = Image.open(f'out/sb3d/S{n:02d}.png').convert('RGB'); buf = io.BytesIO(); im.save(buf, 'JPEG', quality=86)
    return base64.b64encode(buf.getvalue()).decode()
# overlay: (text, class, top %, left % or None=centre)
SC = [
 (1, '0.0-4.6', 'Navi Mumbai airport सुरू होऊन एक वर्ष झालं… Ulwe, Panvel, Kharghar', 'विमान runway वरून take-off घेतं, camera हळू पुढे. "1 वर्ष" आणि तीन नावं बोलताच येतात.',
  [('Airport ला', 'h', 7, None), ('1 वर्ष', 'h red xl', 12, None), ('Ulwe', 'chip', 86, 8), ('Panvel', 'chip', 86, 38), ('Kharghar', 'chip', 86, 68)]),
 (2, '4.6-9.9', 'दर किती वाढले? आणि आता घ्यावं, की थांबावं?', 'विमान थेट camera कडे येतं. प्रश्न वर; दोन पर्याय खाली, शब्द बोलताच.',
  [('दर किती वाढले?', 'h', 8, None), ('घ्यावं', 'pill green', 84, 12), ('की', 'small', 85.5, None), ('थांबावं', 'pill redp', 84, 60)]),
 (3, '10.3-15.2', 'आज airport, दर, आणि घेण्याआधीचे तीन checks', 'तीन gate boards वरून एकामागून एक खाली येतात.',
  [('Airport', 'lab', 59, 9), ('दर', 'lab', 59, 45), ('3 checks', 'lab', 59, 70), ('सगळं आकड्यांसह', 'h sm', 8, None)]),
 (4, '15.3-20.5', '25 डिसेंबर 2025 ला पहिलं commercial विमान उतरलं', 'Calendar चं पान उलटून 25 येतं; विमान runway वर उतरतं.',
  [('पहिलं commercial विमान', 'h sm', 7, None), ('उतरलं', 'h red', 12, None)]),
 (5, '20.5-28.2', '11 महिन्यांत 40 लाखांहून जास्त प्रवासी · 45 शहरांना flights · Abu Dhabi, 15 डिसेंबरपासून Jeddah', 'Board ची अक्षरं फिरून आकडे येतात, ओळ-ओळ बोलताच.',
  [('11 महिन्यांत', 'h sm', 6, None), ('प्रवासी', 'tag', 41, 62), ('शहरांना flights', 'tag', 52, 30)]),
 (6, '28.2-35.8', 'ANAROCK च्या अहवालानुसार, 2021 चा दर 100 धरला…', 'दोन्ही bars 100 वर उभे राहतात.',
  [('घरांचे दर किती वाढले?', 'h sm', 7, None), ('2021 = 100', 'pill', 16, None), ('ANAROCK', 'src', 88, None)]),
 (7, '35.8-43.6', 'Panvel 176 वर, पूर्ण Navi Mumbai 164 वर. पाच वर्षांत Panvel मध्ये जवळपास 76% वाढ', 'लाल bar 176 पर्यंत, काळा 164 पर्यंत वाढतो; मग +76% मोठा.',
  [('5 वर्षांत', 'h sm', 6, None), ('+76%', 'h red xl', 11, None), ('ANAROCK', 'src', 88, None)]),
 (8, '43.6-53.9', '2025 मध्ये सरासरी: Ulwe 14,500 · Panvel 12,900 · Kharghar 17,750 रुपये प्रति चौरस फूट', 'नाव बोलताच त्या जागी pin पडतो आणि दराचा tag येतो. Airport मध्यभागी.',
  [('सरासरी दर · 2025', 'h sm', 7, None), ('Kharghar ₹17,750', 'ptag', 19, 30), ('Panvel ₹12,900', 'ptag', 43, 52), ('Ulwe ₹14,500', 'ptag', 66, 5), ('प्रति चौरस फूट', 'src', 90, None)]),
 (9, '53.9-65.3', 'ही वाढ बहुतेक airport उघडण्याआधीच झाली. 2024 ते 25, वाढ फक्त 4% च्या आसपास', 'दराची लाल रेषा विमानासारखी वर चढते; DEC 2025 च्या खांबानंतर सपाट.',
  [('वाढ airport उघडण्याआधीच', 'h sm', 7, None), ('फक्त ~4%', 'pill redp', 30, 58), ('दरात आधीच मोजली गेलीय', 'tag', 88, None)]),
 (10, '65.3-77.6', 'Panvel मध्ये 42,000 हून जास्त नवी घरं. त्यातली 91% अजून बांधकामातच', 'इमारती एकामागून एक उभ्या राहतात, cranes फिरतात.',
  [('Panvel · 2021 पासून', 'h sm', 6, None), ('42,000+ नवी घरं', 'h red', 11, None), ('91% बांधकामात', 'pill', 84, None), ('पर्याय भरपूर, घाई नको', 'tag', 91, None)]),
 (11, '77.6-88.5', 'राहायला घर हवंय आणि बजेट बसतंय… पण फक्त airport च्या नावावर पैसा लावणार असाल, तर तीन गोष्टी तपासा', 'गाडी फाट्यावर थांबते; आधी डावा रस्ता उजळतो, मग उजवा.',
  [('घ्यावं की थांबावं?', 'h sm', 6, None), ('राहायला घर', 'pill green', 30, 6), ('फक्त गुंतवणूक', 'pill', 30, 55), ('आधी 3 गोष्टी तपासा', 'tag', 90, None)]),
 (12, '88.5-97.0', 'एक. IGR वर प्रत्यक्ष नोंदवलेले व्यवहार बघा. दोन. MahaRERA वर ताबा देण्याची तारीख आणि बांधकाम किती झालंय', 'Bags belt वरून scanner मधून जातात; प्रत्येक bag वर आकडा आणि नाव.',
  [('3 गोष्टी तपासा', 'h sm', 7, None), ('1 · IGR', 'ptag', 55, 4), ('नोंदवलेले व्यवहार', 'src l', 61, 4), ('2 · MahaRERA', 'ptag', 55, 55), ('ताबा तारीख + बांधकाम', 'src l', 61, 52)]),
 (13, '97.0-104.6', 'तीन. Airport दहा मिनिटांवर? स्वतः गाडी चालवून वेळ मोजा. · हे आकडे माहितीसाठी, गुंतवणुकीचा सल्ला नाही', 'गाडी रस्त्यावरून जाते, stopwatch चा काटा फिरतो.',
  [('3 · Airport 10 मिनिटांवर?', 'h sm', 7, None), ('स्वतः वेळ मोजा', 'pill', 14, None), ('आकडे माहितीसाठी · गुंतवणुकीचा सल्ला नाही', 'src', 90, None)]),
 (14, '104.6-109.9', 'तुमचा node कोणता, comment मध्ये लिहा. SRS Dwell ला फॉलो करा', 'नेहमीचा शेवट: comment box मध्ये "Ulwe" type होतं, logo card + Follow.',
  [('तुमचा node कोणता?', 'h sm', 7, None), ('💬  Ulwe ✈️', 'cbox', 16, None), ('SRS Dwell · Follow', 'pill redp', 88, None)]),
]
cards = ''
for n, t, vo, mo, ov in SC:
    o = ''.join(f'<div class="o {c}" style="top:{tp}%;' + ('left:0;right:0;text-align:center' if lf is None else f'left:{lf}%') + f'"><span>{tx}</span></div>' for tx, c, tp, lf in ov)
    cards += f'<div class="card"><div class="fr"><img src="data:image/jpeg;base64,{b64(n)}">{o}<div class="logo">SRS Dwell</div></div><div class="cap"><b>{n} · {t} s</b><p class="vo">🎙 {vo}</p><p class="mo">▶ {mo}</p></div></div>'
html = '''<!doctype html><html lang="mr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NMIA 1 वर्ष · Storyboard (3D)</title><style>
*{box-sizing:border-box;margin:0}body{font-family:"Poppins","Kohinoor Devanagari","Noto Sans Devanagari",sans-serif;background:#F1F2F4;color:#1F2937;padding:22px}
h1{font-size:22px}.sub{font-size:13px;color:#555;margin:4px 0 18px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
.card{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px #0001}
.fr{position:relative;aspect-ratio:9/16;container-type:inline-size;overflow:hidden}.fr img{width:100%;height:100%;object-fit:cover;display:block}
.o{position:absolute;font-weight:800;line-height:1.45;font-size:6.2cqw}.o span{display:inline-block}
.h span{font-size:9.5cqw}.h.sm span{font-size:7.2cqw}.h.xl span{font-size:19cqw;line-height:1.2}.red span{color:#E8473F}
.chip span,.pill span,.ptag span,.tag span,.cbox span,.lab span{background:#fff;border-radius:99px;padding:1.2cqw 4cqw;box-shadow:0 1px 6px #0002;font-size:5.6cqw}
.pill.green span{background:#16A34A;color:#fff}.pill.redp span{background:#E8473F;color:#fff}.ptag span{background:#1F2937;color:#fff;border-radius:2.5cqw;font-size:5cqw}
.tag span{font-size:5cqw;font-weight:600}.lab span{background:none;box-shadow:none;font-size:6cqw;padding:0}.small span{font-size:5cqw;color:#555}
.src span{font-size:3.8cqw;font-weight:600;color:#555}.src.l span{font-size:4cqw}.cbox span{border-radius:3cqw;font-weight:600;padding:2.2cqw 6cqw}
.logo{position:absolute;top:2.5%;left:4%;font-size:3.2cqw;font-weight:700;background:#fff;border-radius:99px;padding:.8cqw 2.5cqw;box-shadow:0 1px 4px #0002}
.cap{padding:10px 12px 12px;font-size:12.5px;line-height:1.5}.cap b{color:#E8473F}.vo{margin-top:4px}.mo{margin-top:4px;color:#555}
</style><h1>Navi Mumbai airport ला 1 वर्ष · Storyboard (3D studio look)</h1>
<p class="sub">109.9 s · 14 scenes · 3D वस्तू Blender मध्ये, मराठी शब्द वरून (बोललेल्या शब्दावरच येणार). रंग: लाल / पांढरा / काळा-राखाडी, हलका राखाडी studio.</p>
<div class="grid">''' + cards + '</div></html>'
open('out/storyboard_3d.html', 'w').write(html)
async def shot():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1980, 'height': 1200}, device_scale_factor=1)
        import os; await pg.goto('file://' + os.path.abspath('out/storyboard_3d.html')); await pg.wait_for_timeout(600)
        await pg.screenshot(path='out/storyboard_3d.jpg', full_page=True, type='jpeg', quality=88); await b.close()
asyncio.run(shot())
