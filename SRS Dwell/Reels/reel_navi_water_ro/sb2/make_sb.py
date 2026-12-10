# Storyboard for the Navi Mumbai water reel (reference look) made from the real scenes: one rendered frame per beat + caption.
# usage (from the reel folder): python3 sb2/make_sb.py  -> out/storyboard.html (self-contained) + out/storyboard.jpg
import base64, io, os, subprocess, sys
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
B = [  # time, title, voice, what moves
 (0.8, '1 · Hook · clouds', 'अगर आप नवी मुंबई में रहते हैं…', 'Aerial dive through clouds over the Mumbai coast, "महाराष्ट्र · NAVI MUMBAI" wide caps (reference opening). Air whoosh.'),
 (2.3, '1 · Hook · the city', '…आपके घर का पानी…', 'Real dark street map. NMMC boundary draws itself in teal glow + fill. HUD: LAT/LON + compass. Blue pin drops on "घर", caption "आपके घर का / पानी" types on.'),
 (5.6, '1 · Hook · a few km away', '…कुछ किलोमीटर दूर वाले के पानी से, बिल्कुल अलग…', 'Orange pin at Ulwe, a glowing route draws Vashi → Ulwe. Caption "कुछ km दूर वाले से / अलग?" (orange brackets).'),
 (10.6, '2 · NMMC areas', 'वाशी, नेरुल या ऐरोली में… नगर निगम…', 'Camera glides north. Blue glow circles VASHI / NERUL / AIROLI on their names, dotted pipelines flow in from "मोरबे धरण". Caption "ज़्यादातर / नगर निगम".'),
 (14.2, '3 · CIDCO nodes', 'लेकिन उलवे, द्रोणागिरी या तलोजा में…', 'Camera glides south. Orange circles ULWE / DRONAGIRI / TALOJA. Caption "CIDCO इलाके".'),
 (18.6, '3 · the source mix', '…सिडको के पानी, बोरवेल और टैंकर के मिक्स पर…', 'Zoom into Ulwe, map dims. Glass building icon; "पानी का सोर्स" dropdown ticks CIDCO पानी ✓ / बोरवेल ✓ / टैंकर ✓, each with its icon and a glowing pipe into the building. Caption "तीनों का / मिक्स".'),
 (22.0, '3 · TDS changes', 'और सोर्स बदलते ही, पानी का टीडीएस भी बदल सकता है।', 'Starry dark. Glass of water, the TDS meter dips in on "टीडीएस"; water tint changes blue → yellow → brown as each source icon lights. Caption "सोर्स के साथ बदलता / TDS".'),
 (29.0, '4 · CIDCO cut', 'इस नवंबर से सिडको ने पंद्रह प्रतिशत पानी कटौती की है…', 'Back on the map. CIDCO notice card, 0 → 15% counts up on "पंद्रह". Caption "इस नवंबर से / 15% कटौती".'),
 (31.0, '4 · alternate days', '…उलवे, द्रोणागिरी में पानी एक दिन छोड़कर…', 'Week strip सोम…रवि: water drops on alternate days. Caption "उलवे · द्रोणागिरी / एक दिन छोड़कर".'),
 (32.8, '5 · summer', 'गर्मियों में टैंकर बढ़ सकते हैं…', 'Flat illustration: orange sky, sun, building, tanker hose to the roof tank; a second tanker drives in on "बढ़". Caption "गर्मियों में / ज़्यादा टैंकर".'),
 (34.6, '5 · monsoon', '…और मानसून में…', 'Same scene turns grey, sun fades, rain falls. Caption "मानसून में / बारिश".'),
 (36.4, '5 · colour and taste', '…पानी का रंग और स्वाद बदल सकता है।', 'Photo: a man tastes cloudy water and makes a face. Caption "बदल सकता है / रंग और स्वाद".'),
 (40.6, '6 · same RO for every water', 'लेकिन ज़्यादातर घरों में, आरओ हर पानी पर एक जैसा चलता है।', 'Starry dark. A plain RO unit (no brand) → the cutaway on "एक जैसा". Caption "पानी कोई भी हो / तरीका वही".'),
 (46.4, '6 · 1 L : 2-3 L', 'एक आम आरओ, एक लीटर… दो से तीन लीटर पानी बर्बाद…', 'Comparison card: पीने का glass fills to 1 L, बर्बाद glass fills to 2-3 L with counters. Caption "1 लीटर पीने के लिए / 2-3 लीटर बर्बाद".'),
 (50.5, '7 · the question', 'तो पानी हर जगह अलग है, फिर साफ़ करने का तरीका एक जैसा क्यों?', 'Three glasses (blue, yellow, brown) → arrows → the same ↻ under each. Big caps "तरीका एक जैसा क्यों?" (reference "SAME WAY EVERY TIME?").'),
 (57.3, '8 · Value 1 · TDS check', 'पहला, अपने पानी का टीडीएस चेक कीजिए। बीआईएस… पाँच सौ तक…', 'TDS CHECK panel: gauge needle + LOW/MEDIUM/HIGH bars fill, "BIS: 500 mg/L तक ठीक" lands on "पाँच सौ". Meter dips into a glass. Yellow caption "पहला / TDS चेक करें".'),
 (65.6, '9 · Value 2 · which purifier', 'दूसरा, टीडीएस कम है… यूवी या यूएफ… पाँच सौ से ऊपर, तब आरओ।', 'Yellow dial ring; mode list: "TDS कम → UV / UF" turns yellow AUTO ✓ on "यूवी", then "TDS 500+ → RO". "मिनरल्स भी बचे रहते हैं". Yellow caption "दूसरा / सही तरीका चुनें".'),
 (76.8, '10 · Value 3 · before booking', 'तीसरा… बुकिंग से पहले पूछिए, पानी सिडको का है या नगर निगम का? … टैंकर पर कितना खर्च…', 'Back on the map at Ulwe, pin drops, map dims. Checklist card "फ़्लैट बुकिंग से पहले पूछें": each question lights on its words, ✓ on "निगम" / "खर्च".'),
 (81.6, '11 · Insight', 'क्योंकि फ़्लैट का असली खर्च, सिर्फ़ ईएमआई नहीं, हर महीने का पानी भी है।', 'Starry dark. "असली खर्च · हर महीना" card: EMI bar fills, then + पानी/टैंकर bar, 12 month dots light. Yellow caption "फ़्लैट का असली खर्च / EMI + पानी".'),
 (85.2, '12 · CTA', 'आपकी सोसाइटी में पानी कहाँ से आता है? कमेंट में बताइए।', 'Photo: water pouring into a glass. Question card + CIDCO / NMMC / टैंकर chips; standard comment box types "उलवे · टैंकर 😓", Post on "बताइए".'),
 (90.4, '13 · Outro', '…हमारे पेज को फ़ॉलो कीजिए!', 'Logo card, Follow → Following ✓ on "फ़ॉलो", sources footer (CIDCO notice, BIS IS 10500, OSM map credit).'),
]
os.makedirs('out/sb', exist_ok=True)
for f in os.listdir('out/sb'): os.remove(os.path.join('out/sb', f))
subprocess.run([sys.executable, os.path.join('..', 'tools', 'render.py'), 'shots', ','.join(str(b[0]) for b in B), 'x', 'out/sb'], check=True, capture_output=True)
cells = []
for t, title, voice, move in B:
    im = Image.open(f'out/sb/s_{t:07.2f}.jpg').convert('RGB').resize((540, 960), Image.LANCZOS); buf = io.BytesIO(); im.save(buf, 'JPEG', quality=80)
    cells.append(f'<div class="cell"><img src="data:image/jpeg;base64,{base64.b64encode(buf.getvalue()).decode()}"><div class="cap"><div class="h">{title} <span class="tm">{t:.1f} s</span></div>"{voice}"<br><i>{move}</i></div></div>')
html = ('<!doctype html><html><head><meta charset="utf-8"><title>Storyboard · Navi Mumbai water</title><style>*{box-sizing:border-box;margin:0;padding:0}html,body{overflow-x:hidden}'
        'body{background:#f4f2ee;font:500 14px/1.5 -apple-system,"Noto Sans Devanagari",sans-serif;color:#17191c;padding:24px 3vw}h1{font:800 26px/1.2 -apple-system,sans-serif}'
        '.sub{color:#6b6f76;margin:6px 0 20px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:24px 20px}.cell{min-width:0;display:flex;flex-direction:column;gap:10px}'
        '.cell img{width:100%;aspect-ratio:9/16;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.12);display:block}.cap{font-size:12.5px;color:#3a3d42}.cap .h{font:800 14px/1.3 -apple-system,sans-serif;color:#17191c}'
        '.tm{color:#ff8a2a}.cap i{font-style:normal;color:#6b6f76}</style></head><body>'
        '<h1>SRS Dwell · नवी मुंबई में पानी हर जगह एक जैसा नहीं (Hindi) · Storyboard</h1>'
        '<div class="sub">Look = your reference reel (dark real map + HUD, glow pins, dotted pipelines, typed white caption boxes with corner brackets, dark-glass cards, starry icon scenes, flat summer/monsoon) · no brand / product · frames from the real video code, timed to your voice (89.0 s + 2 s outro) · sound: soft music bed, typing ticks on every caption, air whoosh on camera moves, pops on ticks, water on glasses</div><div class="grid">' + ''.join(cells) + '</div></body></html>')
open('out/storyboard.html', 'w', encoding='utf-8').write(html)
# contact image too
ims = [Image.open(f'out/sb/s_{b[0]:07.2f}.jpg').resize((270, 480)) for b in B]; W = 7
sheet = Image.new('RGB', (W * 280, ((len(ims) + W - 1) // W) * 490), '#f4f2ee')
for i, im in enumerate(ims): sheet.paste(im, ((i % W) * 280 + 5, (i // W) * 490 + 5))
sheet.save('out/storyboard.jpg', quality=85)
print('out/storyboard.html', len(B), 'frames')
