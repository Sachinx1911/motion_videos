# Storyboard for the Virat pitch-report reel ("Night match" look) made from the real scenes: one rendered frame per beat + caption.
# usage (from the reel folder): python3 sb2/make_sb.py  -> out/storyboard.html (self-contained) + out/storyboard.jpg
import base64, io, os, subprocess, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
B = [  # time, title, voice, what moves
 (1.0, 'S1 · Hook · frame 1', 'मॅचआधी पिच तपासल्याशिवाय…', 'Night stadium. Real photo of Virat (left, "उदाहरण म्हणून" tag). Pitch square + centre strip glow amber on "पिच". Headline swaps on each phrase.'),
 (3.0, 'S1 · Hook · pitch check', 'विराट बॅटिंगला उतरत नाही.', 'Three round close-ups pop out of the pitch on their words, joined by drawn lines: भेगा ✓, गवत · दव ✓, हाताने तपास ✓.'),
 (4.6, 'S1 · Hook · your money', 'मग तुम्ही आयुष्याची सगळी कमाई…', 'Whip-pan to a lit tower. ₹ ₹ ₹ + "आयुष्याची सगळी कमाई" card, zoom-punch on "कमाई".'),
 (6.5, 'S1 · Hook · no pitch check', '…पिच न तपासता लावताय?', 'Pitch cracks circled in red one by one, red stamp "✗ पिच न तपासता".'),
 (10.5, 'S2 · Twist', 'पण ॲक्च्युअली, फ्लॅटचं पिच म्हणजे, सॅम्पल फ्लॅट नाही.', 'Glossy sample flat, "✨ सॅम्पल फ्लॅट" pill turns red "नाही ✗" on the word, cut to the faceless man walking away from it.'),
 (11.6, 'S2 · Twist · papers', 'ते असतं, कागदांमध्ये.', 'Three document cards (MahaRERA · Title · OC) fan out, amber pill "पिच = कागद 📄".'),
 (16.0, 'S3 · Promise', 'विराटने फ्लॅट घेताना, कोणत्या पाच गोष्टी…', 'Sales office. Faceless cricketer with bat + stumps. 5 ball badges spin in, LED "PITCH REPORT 0/5" scoreboard lands, then flies to the top as HUD.'),
 (24.9, 'S4 · Value 1 · MahaRERA', 'पहिली, महारेरा नोंदणी… नंबर टाका… पझेशनची तारीख… तक्रारी…', 'Ball 1 title. Man holds out his hand, bubble "नोंदणी नंबर द्या". MahaRERA card slides into his hand, rows on their words, scoreboard dot 1 lights on "दिसतात".'),
 (32.2, 'S5 · Value 2 · Title', 'दुसरी, जमिनीचा टायटल… कर्ज किंवा केस… वकिलाकडून तपासून घ्या.', 'Lawyer desk. Bubble "Title report द्या", land-plot map draws itself, card: बिल्डरचीच? · कर्ज? · केस?, ticks on "तपासून", dot 2.'),
 (35.6, 'S6 · Loop 1', 'आता वाटेल, बस, दोन कागद पुरे? नाही.', 'Dark grass. Man with arms crossed between two ✓ cards, red stamp "नाही! अजून 3".'),
 (41.2, 'S7 · Value 3 · Permissions', 'तिसरी, परवानग्या. मंजूर नकाशा… सर्टिफिकेट… ओसी.', 'Crane site, then ready tower. Bubble "Plan · CC · OC द्या", card rows Plan / CC / OC (OC highlighted).'),
 (46.6, 'S7 · No OC', 'ओसी नसेल, तर पाणी, वीज आणि लोनमध्ये अडचण…', 'Tower dims. "OC नसेल तर…" then 💧 पाणी, ⚡ वीज, 🏦 लोन tiles each with a red ✗ on its word, red "अडचण येऊ शकते!", dot 3.'),
 (52.9, 'S8 · Value 4 · Carpet area', 'चौथी, कार्पेट एरिया… रेरा कार्पेट एरिया… सुपर बिल्ट अप नाही.', 'Empty flat, the measuring tape glows. Floor plan: carpet (green) vs super built-up (red dashed). Agreement card rows, red "Super built-up नाही ✗", dot 4.'),
 (55.6, 'S9 · Loop 2', 'मग फ्लॅटची किंमत, एवढीच? नाही.', 'Amber price tag drops and swings, "एवढीच?", red "नाही!".'),
 (67.1, 'S10 · Value 5 · Hidden cost', 'पाचवी, लपलेला खर्च. स्टॅम्प ड्युटी, रजिस्ट्रेशन, … जीएसटी, पार्किंग, … खरी किंमत काढा.', 'Bubble "खरी किंमत सांगा". Receipt prints one + line per word (typing sound), "= खरी किंमत ↑" highlighted, GST footnote, dot 5.'),
 (75.6, 'S11 · Recap', 'म्हणजे पिच रिपोर्ट असा. एक… पाच…', 'Back to the stadium, pitch glows. Big LED PITCH REPORT board, each row lights with a green ✓ on its number.'),
 (79.0, 'S12 · Insight', 'विराट असो वा तुम्ही, पिच सगळ्यांसाठी एकच असतं.', 'Stadium, faceless cricketer with bat + stumps, pitch glows on "पिच", headline swap.'),
 (83.2, 'S13 · CTA', 'या पाचपैकी, तुम्ही कोणती गोष्ट तपासली नव्हती? कमेंटमध्ये नंबर लिहा.', 'Ivory question card, 5 ball badges bounce, standard comment box types "माझं 3 राहिलं 😅", Post on "लिहा", ❤.'),
 (89.0, 'S14 · Outro', '…आमच्या पेजला फॉलो करा!', 'Logo card, Follow → Following ✓ on "फॉलो", sources + "नाव फक्त उदाहरण" footer only here.'),
]
os.makedirs('out/sb', exist_ok=True)
for f in os.listdir('out/sb'): os.remove(os.path.join('out/sb', f))
subprocess.run([sys.executable, os.path.join('..', 'tools', 'render.py'), 'shots', ','.join(str(b[0]) for b in B), 'x', 'out/sb'], check=True, capture_output=True)
cells = []
for t, title, voice, move in B:
    im = Image.open(f'out/sb/s_{t:07.2f}.jpg').convert('RGB').resize((540, 960), Image.LANCZOS); buf = io.BytesIO(); im.save(buf, 'JPEG', quality=80)
    cells.append(f'<div class="cell"><img src="data:image/jpeg;base64,{base64.b64encode(buf.getvalue()).decode()}"><div class="cap"><div class="h">{title} <span class="tm">{t:.1f} s</span></div>"{voice}"<br><i>{move}</i></div></div>')
html = ('<!doctype html><html><head><meta charset="utf-8"><title>Storyboard · Virat pitch report</title><style>*{box-sizing:border-box;margin:0;padding:0}html,body{overflow-x:hidden}'
        'body{background:#f4f2ee;font:500 14px/1.5 -apple-system,"Noto Sans Devanagari",sans-serif;color:#17191c;padding:24px 3vw}h1{font:800 26px/1.2 -apple-system,sans-serif}'
        '.sub{color:#6b6f76;margin:6px 0 20px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:24px 20px}.cell{min-width:0;display:flex;flex-direction:column;gap:10px}'
        '.cell img{width:100%;aspect-ratio:9/16;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.12);display:block}.cap{font-size:12.5px;color:#3a3d42}.cap .h{font:800 14px/1.3 -apple-system,sans-serif;color:#17191c}'
        '.tm{color:#ff8a2a}.cap i{font-style:normal;color:#6b6f76}</style></head><body>'
        '<h1>SRS Dwell · विराट फ्लॅट घेताना काय तपासेल? (पिच रिपोर्ट) · Storyboard</h1>'
        '<div class="sub">Look "Night match": stadium + pitch glow, warm-night grade, no navy (your note) · drawn elements on every beat (ball badges, LED scoreboard, ivory cards, map, floor plan, receipt) · real photo only in the hook · frames from the real video code, timed to your voice (87.9 s + 2 s outro)</div><div class="grid">' + ''.join(cells) + '</div></body></html>')
open('out/storyboard.html', 'w', encoding='utf-8').write(html)
# contact image too
ims = [Image.open(f'out/sb/s_{b[0]:07.2f}.jpg').resize((270, 480)) for b in B]; W = 7
sheet = Image.new('RGB', (W * 280, ((len(ims) + W - 1) // W) * 490), '#f4f2ee')
for i, im in enumerate(ims): sheet.paste(im, ((i % W) * 280 + 5, (i // W) * 490 + 5))
sheet.save('out/storyboard.jpg', quality=85)
print('out/storyboard.html', len(B), 'frames')
