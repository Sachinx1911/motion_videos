# Storyboard for the booking-cancel reel (Documentary theme) made from the real scenes: one rendered frame per beat + caption.
# usage (from the reel folder): python3 sb2/make_sb.py  -> out/storyboard.html (self-contained) + out/storyboard.jpg
import base64, io, os, subprocess, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
B = [  # time, title, voice, what moves
 (0.9, 'S1 · Hook · frame 1', 'फ्लॅट बुक केला, सहा लाख भरले… लोन नाकारलं…', 'Navy. Headline changes on each phrase (बुक केला → ₹6 लाख भरले → लोन नाकारलं → बिल्डर म्हणतो…), zoom-punch. Booking paper + ₹60 लाखांचा house draw themselves.'),
 (6.9, 'S1 · Hook · builder says', 'बिल्डर म्हणतो, बुकिंग रद्द केली, तर सगळे पैसे गेले.', 'LOAN ✗ tag drops and swings. White quote card; "सगळे पैसे गेले" turns red, coins fade and sink.'),
 (12.5, 'S2 · Twist', 'पण ॲक्च्युअली, महारेराच्या नियमात, बिल्डर तुमचे सगळे पैसे कापूच शकत नाही.', 'White paper cut. Official MahaRERA logo pops on "महारेराच्या". "कापूच शकत नाही" in red + punch, coins come back.'),
 (16.9, 'S3 · Promise', 'चला, साठ लाखांच्या एका फ्लॅटच्या उदाहरणातून…', 'Ivory. House draws, ₹60 लाख counts up 0 → 60. "नक्की किती कापता येतं?" = open loop.'),
 (28.2, 'S4 · Value 1 · RERA 10%', 'रेरा कायद्यानुसार, ॲग्रीमेंट नोंदवण्याआधी… दहा टक्क्यांपेक्षा जास्त… म्हणजे इथे, जास्तीत जास्त सहा लाख.', 'Blue. RERA · कलम 13 label underlines itself, 10% counts up (big serif red), bars grow: ₹60 L gold vs ₹6 L green on "सहा लाख".'),
 (38.4, 'S5 · Allotment letter', 'बुकिंग झाली की बिल्डर अलॉटमेंट लेटर देतो… महारेराने… ठरलेला नमुना… किती कापायचं, याची मर्यादा.', 'White. Letter draws itself, MahaRERA logo, "ठरलेला नमुना", red "किती कापायचं", CLAUSE 9 tag drops on "मर्यादा".'),
 (40.8, 'S6 · Loop 1', 'आता वाटेल, म्हणजे दहा टक्के तर जाणारच?', 'Navy, one question only: "10% तर / जाणारच?" + coins.'),
 (45.4, 'S7 · Twist 2', 'पण ॲक्च्युअली, कपात तुम्ही किती दिवसांत रद्द करता, त्यावर ठरते.', 'Ivory. Calendar "दिवस ?" pops, "दिवसांवर ठरते" + punch.'),
 (66.7, 'S8 · Value 2 · the clause-9 table', 'पहिला… एक रुपयाही नाही. दुसरा… एक टक्का… साठ हजार. तिसरा… दीड टक्का… नव्वद हजार. आणि चौथा… दोन टक्के… एक लाख वीस हजार. सहा लाख नाही.', 'White. One row per ordinal word: days calendar first, % on its word, ₹ amount pops on its word (₹0 ✓ green, last row red). Then "₹1.2 लाख · ₹6 लाख नाही" + impact.'),
 (73.2, 'S9 · Refund', 'उरलेले पैसे, बिल्डरने पंचेचाळीस दिवसांत परत करायचे असतात. उशीर झाला, तर त्यावर व्याजही…', 'Blue. REFUND 45 calendar, ₹6 → ₹4.8 लाख counts down in green, "उशीर = व्याज" tag drops.'),
 (75.9, 'S10 · Loop 2', 'मग ॲग्रीमेंट नोंदवल्यानंतर पण हाच नियम?', 'Navy. Agreement paper + red REGISTERED stamp, "हाच नियम?".'),
 (89.4, 'S11 · Value 3 · what to do', 'नाही. नोंदणीनंतर, ॲग्रीमेंटमधल्या अटी लागू होतात… क्लॉज आधी वाचा… दोन टक्क्यांपेक्षा जास्त… महारेराकडे तक्रार करता येते.', 'White. "नाही" in red, then a 2-row checklist: each row on its words, green ✓ on "वाचा" and on "तक्रार". MahaRERA logo.'),
 (93.4, 'S12 · CTA', 'तुमची बुकिंग कधी रद्द झाली होती का? किती पैसे कापले? कमेंटमध्ये लिहा.', 'Ivory. Question swaps to "किती कापले?", standard comment box types "माझे 2 लाख कापले 😟", Post on "लिहा", ❤.'),
 (98.5, 'S13 · Outro', 'आणि अशाच रिअल इस्टेट माहितीसाठी, आत्ताच आमच्या पेजला फॉलो करा!', 'Same ivory paper. Logo card, Follow → Following ✓ on "फॉलो", sources footer only here.'),
]
os.makedirs('out/sb', exist_ok=True)
for f in os.listdir('out/sb'): os.remove(os.path.join('out/sb', f))
subprocess.run([sys.executable, os.path.join('..', 'tools', 'render.py'), 'shots', ','.join(str(b[0]) for b in B), 'x', 'out/sb'], check=True, capture_output=True)
cells = []
for t, title, voice, move in B:
    im = Image.open(f'out/sb/s_{t:07.2f}.jpg').convert('RGB').resize((540, 960), Image.LANCZOS); buf = io.BytesIO(); im.save(buf, 'JPEG', quality=80)
    cells.append(f'<div class="cell"><img src="data:image/jpeg;base64,{base64.b64encode(buf.getvalue()).decode()}"><div class="cap"><div class="h">{title} <span class="tm">{t:.1f} s</span></div>"{voice}"<br><i>{move}</i></div></div>')
html = ('<!doctype html><html><head><meta charset="utf-8"><title>Storyboard · Booking cancel</title><style>*{box-sizing:border-box;margin:0;padding:0}html,body{overflow-x:hidden}'
        'body{background:#f4f2ee;font:500 14px/1.5 -apple-system,"Noto Sans Devanagari",sans-serif;color:#17191c;padding:24px 3vw}h1{font:800 26px/1.2 -apple-system,sans-serif}'
        '.sub{color:#6b6f76;margin:6px 0 20px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:24px 20px}.cell{min-width:0;display:flex;flex-direction:column;gap:10px}'
        '.cell img{width:100%;aspect-ratio:9/16;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.12);display:block}.cap{font-size:12.5px;color:#3a3d42}.cap .h{font:800 14px/1.3 -apple-system,sans-serif;color:#17191c}'
        '.tm{color:#ff8a2a}.cap i{font-style:normal;color:#6b6f76}</style></head><body>'
        '<h1>SRS Dwell · Booking cancel केली तर बिल्डर किती कापू शकतो? · Storyboard</h1>'
        '<div class="sub">Documentary theme (नवीन paper रंग = नवीन मुद्दा · navy / white / ivory / blue · tan नाही) · हे frames खऱ्या video code मधून काढले आहेत, वेळा तुमच्या voice नुसार (97.4 s + 2 s outro) · '
        'प्रत्येक गोष्ट तिच्या शब्दावर येते · 1600 खाली काही नाही</div><div class="grid">' + ''.join(cells) + '</div></body></html>')
open('out/storyboard.html', 'w', encoding='utf-8').write(html)
# contact image too
ims = [Image.open(f'out/sb/s_{b[0]:07.2f}.jpg').resize((270, 480)) for b in B]; W = 7
sheet = Image.new('RGB', (W * 280, ((len(ims) + W - 1) // W) * 490), '#f4f2ee')
for i, im in enumerate(ims): sheet.paste(im, ((i % W) * 280 + 5, (i // W) * 490 + 5))
sheet.save('out/storyboard.jpg', quality=85)
print('out/storyboard.html', len(B), 'frames')
