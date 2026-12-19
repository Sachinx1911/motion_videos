# Storyboard (layout) for reel_mithi_hand_tunnel. No photos in this look, so the frames are the drawing plan.
# Run from SRS Dwell/Reels:  python3 reel_mithi_hand_tunnel/sb/build.py  ->  out/storyboard_layout.html (self-contained)
import base64, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def b64(f): return base64.b64encode(open(os.path.join(R, 'site', 'a', f), 'rb').read()).decode()
ROCK, SHOT, STEEL, AQUA, RED, GREEN, NAVY, INK, CHAMP = '#3A3F47', '#C9C4BA', '#2F6FB7', '#39B8D8', '#DC2626', '#16A34A', '#1E3A8A', '#27272A', '#A8977F'
STEPS = ['छत्री', 'छोटा घास', 'फवारा', 'नजर']

def T(x, y, s, size=24, fill=INK, w=800, anchor='middle'):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}">{s}</text>'
def pill(cx, y, s, bg=NAVY, fg='#fff', size=22, padx=18, h=40):
    w = int(len(s) * size * 0.62) + 2 * padx
    return f'<rect x="{cx-w/2}" y="{y}" width="{w}" height="{h}" rx="{h/2}" fill="{bg}"/>' + T(cx, y + h * 0.69, s, size, fg)
def card(x, y, w, h): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="18" fill="#fff" stroke="{CHAMP}" stroke-width="2"/>'
def badge(cx, cy, ok, r=20):
    c = GREEN if ok else RED; m = '✓' if ok else '✗'
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"/>' + T(cx, cy + r * 0.4, m, int(r * 1.2), '#fff', 900)
def shoe(cx, yb, w, h, fill, stroke='none', sw=0, extra=''):
    r = w / 2
    return f'<path d="M{cx-r},{yb} V{yb-h+r} A{r},{r} 0 0 1 {cx+r},{yb-h+r} V{yb} Z" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'
def river(x0, x1, y0=180, h=50):
    return (f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{h}" fill="{AQUA}"/>'
            f'<path d="M{x0},{y0+18} q20,-12 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="3" opacity=".7" clip-path="inset(0)"/>'
            + T(x0 + 14, y0 + 40, 'मिठी नदी', 18, '#fff', 800, 'start'))
def base(sec):
    return (f'<rect width="540" height="960" fill="#fff"/><rect width="540" height="960" fill="url(#dots)"/>'
            f'<rect x="28" y="104" width="128" height="40" rx="10" fill="#fff" stroke="{CHAMP}" stroke-width="2"/>' + T(92, 131, 'SRS Dwell', 19, NAVY, 900)
            + pill(410, 104, sec, '#EEF2FF', NAVY, 18, 14)
            + '<line x1="0" y1="96" x2="540" y2="96" stroke="#bbb" stroke-dasharray="6 6"/><line x1="0" y1="790" x2="540" y2="790" stroke="#bbb" stroke-dasharray="6 6"/>'
            + T(534, 90, 'safe zone', 13, '#999', 500, 'end') + T(534, 808, 'safe zone', 13, '#999', 500, 'end'))
def rail(active, done):
    o = ''
    for i, s in enumerate(STEPS):
        y = 240 + i * 108
        if i < done: bg, st, fg, da = '#ECFDF3', GREEN, GREEN, ''
        elif i == active: bg, st, fg, da = STEEL, STEEL, '#fff', ''
        else: bg, st, fg, da = '#fff', '#B8BCC4', '#B8BCC4', 'stroke-dasharray="6 5"'
        o += f'<rect x="24" y="{y}" width="112" height="92" rx="16" fill="{bg}" stroke="{st}" stroke-width="2.5" {da}/>'
        o += T(80, y + 40, '✓' if i < done else str(i + 1), 30, fg, 900)
        if i < done or i == active: o += T(80, y + 74, s, 19, fg, 800)
    return o
CX, YB, W, H = 330, 610, 220, 240          # face on the stage (40 px = 1 m)
def stage(face_fill='#15181D', lining=False, strip=None):
    o = river(150, 516) + f'<rect x="150" y="230" width="366" height="410" fill="{ROCK}"/>'
    for (x, y) in [(190, 280), (470, 300), (200, 520), (480, 470), (250, 330), (440, 580), (180, 400)]:
        o += f'<path d="M{x},{y} l14,8 l-6,12" fill="none" stroke="#565C66" stroke-width="3"/>'
    if lining: o += shoe(CX, YB, W + 28, H + 14, SHOT)
    o += shoe(CX, YB, W, H, face_fill)
    if strip is not None:                    # side view: how far the face has moved
        o += f'<rect x="150" y="662" width="366" height="76" rx="8" fill="{ROCK}"/><rect x="150" y="682" width="{strip}" height="36" fill="{SHOT}"/><rect x="150" y="688" width="{strip-4}" height="24" fill="#15181D"/>'
        for k in range(1, 9): o += f'<line x1="{150+k*40}" y1="738" x2="{150+k*40}" y2="748" stroke="{INK}" stroke-width="2"/>'
        o += T(516, 768, 'बाजूने: एक खूण = 1.6 m', 15, '#666', 600, 'end')
    return o
def drops(pts, stopped=False):
    o = ''
    for (x, y) in pts:
        o += f'<path d="M{x},{y} q-9,14 0,20 q9,-6 0,-20Z" fill="{AQUA}"/>'
        if stopped: o += f'<line x1="{x-11}" y1="{y+26}" x2="{x+11}" y2="{y+26}" stroke="{GREEN}" stroke-width="4"/>'
    return o
def pipes():
    import math
    o = ''; cy = YB - H + W / 2
    for a in range(200, 341, 14):
        x = CX + (W / 2 + 26) * math.cos(math.radians(a)); y = cy + (W / 2 + 26) * math.sin(math.radians(a))
        o += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="8" fill="{STEEL}" stroke="#fff" stroke-width="2"/><circle cx="{x:.0f}" cy="{y:.0f}" r="15" fill="{SHOT}" opacity=".45"/>'
    return o

F = []  # (beat, time, voice, note, svg)
F.append(('1 · Hook', '0-5.8 s', 'मिठी नदीखाली, एकशे त्रेपन्न मीटरचा एक बोगदा, TBM मशीनशिवाय खोदला. मग खोदला कसा?',
 'Frame 1 पासून "153 m" दिसतो. TBM icon "TBM" शब्दावर येतो, "शिवाय" वर ✗. "?" शेवटच्या शब्दावर.',
 base('Metro 3') + T(270, 222, '153 m', 78, NAVY, 900) + river(40, 500, 240, 46) + f'<rect x="40" y="286" width="460" height="400" fill="{ROCK}"/>'
 + shoe(270, 660, 200, 220, '#15181D') + f'<circle cx="420" cy="440" r="44" fill="none" stroke="{SHOT}" stroke-width="7"/><path d="M420,396 V484 M376,440 H464" stroke="{SHOT}" stroke-width="5"/>'
 + badge(456, 400, False, 22) + pill(420, 500, 'TBM नाही', RED, '#fff', 19, 12, 36) + f'<circle cx="120" cy="440" r="40" fill="#fff"/>' + T(120, 462, '?', 60, NAVY, 900)
 + pill(270, 706, 'मग खोदला कसा?', NAVY, '#fff', 26, 22, 50)))

F.append(('2 · Twist', '5.8-16.1 s', 'तुम्हाला वाटेल, मेट्रोचा बोगदा म्हणजे TBM. BKC ते धारावी, दोन बोगदे तसेच झाले. पण ॲक्च्युअली, तिथे तिसरा बोगदाही आहे. आणि त्याची पद्धत, पूर्ण उलटी.',
 'आकृती वरून (प्रमाणात नाही, डावं / उजवं असा दावा नाही). दोन राखाडी बोगदे "दोन" वर, निळा तिसरा "तिसरा" वर वाढतो. Open loop: "पूर्ण उलटी".',
 base('Metro 3') + pill(270, 176, 'बोगदा = TBM ?', '#fff', INK, 26, 20, 48).replace('fill="#fff"/>', f'fill="#fff" stroke="{CHAMP}" stroke-width="2"/>', 1)
 + f'<rect x="250" y="262" width="86" height="400" fill="{AQUA}" opacity=".85"/>' + T(293, 290, 'मिठी नदी', 17, '#fff', 800)
 + f'<rect x="150" y="372" width="290" height="30" rx="15" fill="#9AA1AB"/><rect x="150" y="436" width="290" height="30" rx="15" fill="#9AA1AB"/>' + T(390, 394, 'TBM', 17, '#fff', 800) + T(390, 458, 'TBM', 17, '#fff', 800)
 + f'<rect x="150" y="520" width="170" height="34" rx="17" fill="{STEEL}"/>' + T(235, 544, 'तिसरा', 18, '#fff', 800)
 + f'<rect x="36" y="340" width="114" height="250" rx="14" fill="{NAVY}"/>' + T(93, 474, 'BKC', 30, '#fff', 900)
 + f'<rect x="440" y="350" width="74" height="140" rx="14" fill="{NAVY}"/>' + T(477, 428, 'धारावी', 19, '#fff', 800)
 + pill(235, 574, '153 m', '#fff', STEEL, 20, 12, 36) + pill(270, 690, 'पद्धत: पूर्ण उलटी', STEEL, '#fff', 26, 22, 50)))

def train(x, y, c): return f'<rect x="{x}" y="{y}" width="230" height="54" rx="14" fill="{c}"/>' + ''.join(f'<rect x="{x+18+k*52}" y="{y+12}" width="38" height="22" rx="4" fill="#fff" opacity=".9"/>' for k in range(4))
F.append(('3 · कशासाठी', '16.1-20.6 s', 'हा बोगदा, जादा गाडी उभी ठेवायला. आणि बिघडलेली गाडी, बाजूला काढायला.',
 'दोन cards, एकामागून एक. वरचं "जादा गाडी" वर, खालचं "बिघडलेली" वर. गाडी बाजूच्या रुळावर सरकते.',
 base('तिसरा बोगदा') + T(270, 200, 'हा बोगदा कशासाठी?', 30, NAVY, 900)
 + card(40, 240, 460, 200) + f'<line x1="70" y1="390" x2="470" y2="390" stroke="{INK}" stroke-width="5"/>' + train(155, 330, GREEN) + T(270, 296, 'जादा गाडी उभी', 28, GREEN, 900)
 + card(40, 470, 460, 200) + f'<line x1="70" y1="620" x2="470" y2="620" stroke="{INK}" stroke-width="5"/>' + train(120, 560, '#8B919B') + f'<path d="M410,606 l28,-48 l28,48Z" fill="{RED}"/>' + T(438, 600, '!', 26, '#fff', 900) + T(270, 526, 'बिघडलेली गाडी बाजूला', 28, RED, 900)))

F.append(('4 · TBM का नाही', '20.6-30.6 s', 'मग इथे TBM का नाही? ते मशीन, फक्त गोल बोगदा खोदतं. हा बोगदा, घोड्याच्या नालेसारखा. साडेपाच मीटर रुंद, सहा मीटर उंच. आणि लांबीला लहान.',
 'डावीकडे गोल, उजवीकडे नाल. "साडेपाच" वर आडवी पट्टी, "सहा" वर उभी पट्टी. शेवटी दोन पट्ट्या: लांब राखाडी (TBM चे बोगदे), छोटी निळी (153 m).',
 base('TBM का नाही?') + T(270, 200, 'इथे TBM का नाही?', 30, NAVY, 900)
 + f'<circle cx="140" cy="400" r="84" fill="#15181D" stroke="#9AA1AB" stroke-width="12"/>' + badge(214, 322, False) + T(140, 530, 'TBM = गोल', 22, INK, 800)
 + shoe(375, 484, 154, 168, '#15181D', STEEL, 10) + badge(458, 322, True)
 + f'<line x1="298" y1="512" x2="452" y2="512" stroke="{NAVY}" stroke-width="4"/><line x1="298" y1="502" x2="298" y2="522" stroke="{NAVY}" stroke-width="4"/><line x1="452" y1="502" x2="452" y2="522" stroke="{NAVY}" stroke-width="4"/>' + T(375, 546, '5.5 m', 24, NAVY, 900)
 + f'<line x1="484" y1="316" x2="484" y2="484" stroke="{NAVY}" stroke-width="4"/><line x1="474" y1="316" x2="494" y2="316" stroke="{NAVY}" stroke-width="4"/><line x1="474" y1="484" x2="494" y2="484" stroke="{NAVY}" stroke-width="4"/>' + T(484, 300, '6 m', 24, NAVY, 900)
 + card(40, 590, 460, 150) + f'<rect x="64" y="616" width="412" height="26" rx="13" fill="#9AA1AB"/>' + T(76, 636, 'TBM चे बोगदे · 1.5 km', 16, '#fff', 800, 'start')
 + f'<rect x="64" y="664" width="42" height="26" rx="13" fill="{STEEL}"/>' + T(118, 684, 'हा · 153 m', 18, STEEL, 900, 'start') + T(476, 726, 'लांबीला लहान', 20, INK, 800, 'end')))

F.append(('5 · चार पायऱ्या', '30.6-32.1 s', 'म्हणून इथे, चार पायऱ्या.',
 'डावीकडे 4 रिकाम्या जागा (1-2-3-4) एकेक करून येतात. मुख्य चित्र: बोगद्याचा समोरचा चेहरा, वर नदी. हाच stage पुढच्या 6 frames मध्ये राहतो.',
 base('4 पायऱ्या') + rail(-1, 0) + stage(strip=40) + T(330, 520, '4', 110, '#fff', 900) + T(330, 572, 'पायऱ्या', 30, '#fff', 800)))

F.append(('6 · नंबर एक: छत्री', '32.1-41.8 s', 'नंबर एक, छत्री. खोदण्याआधीच, छताच्या वर, स्टीलच्या पाईपांची छत्री. आणि खडकाच्या भेगांमध्ये, घट्ट होणारं मिश्रण. म्हणजे पाण्याची वाट, आधीच बंद.',
 'निळे पाईप कमानीभोवती एकेक करून येतात ("पाईपांची छत्री"). "मिश्रण" वर प्रत्येक पाईपभोवती राखाडी थर पसरतो. "वाट बंद" वर थेंब थांबतात, हिरवी रेघ.',
 base('1 · छत्री') + rail(0, 0) + stage(face_fill=ROCK, strip=40) + shoe(CX, YB, W, H, 'none', '#fff', 3, 'stroke-dasharray="8 7"') + pipes()
 + drops([(250, 244), (330, 240), (410, 244)], True) + T(330, 520, 'अजून खोदलं नाही', 20, '#fff', 700) + pill(330, 560, 'पाण्याची वाट बंद', GREEN, '#fff', 20, 14, 40)))

F.append(('7 · नंबर दोन: छोटा घास', '41.8-49.9 s', 'नंबर दोन, छोटा घास. मोठं मशीन नाही, हातानेही नाही. छोटी खोदणारी यंत्रं. एका वेळी, फक्त एक पूर्णांक सहा मीटर.',
 'तीन chips एका ओळीत, प्रत्येक आपल्या शब्दावर: मोठं मशीन ✗, हात ✗, छोटं यंत्र ✓. "एक पूर्णांक सहा" वर खालच्या पट्टीत बोगदा एक खूण पुढे सरकतो.',
 base('2 · छोटा घास') + rail(1, 1) + stage(strip=80) + pipes()
 + f'<rect x="262" y="540" width="90" height="34" rx="8" fill="#F2B90F"/><rect x="286" y="512" width="40" height="30" rx="6" fill="#F2B90F"/><path d="M350,548 l40,-34 l18,22" fill="none" stroke="#F2B90F" stroke-width="9"/><rect x="258" y="574" width="98" height="16" rx="8" fill="{INK}"/>'
 + card(150, 250, 366, 96) + ''.join(T(x, 290, s, 17, INK, 800) + badge(x, 320, ok, 15) for x, s, ok in [(212, 'मोठं मशीन', False), (330, 'हात', False), (452, 'छोटं यंत्र', True)])
 + f'<line x1="190" y1="652" x2="230" y2="652" stroke="{RED}" stroke-width="4"/>' + pill(300, 630, '1.6 m', '#fff', RED, 20, 10, 30)))

F.append(('8 · पण थांबा', '49.9-53.3 s', 'पण थांबा. खोदलेला भाग उघडा राहिला, तर वरची नदी?',
 'उघडा खडक (अस्तर नाही). वरून थेंब जमा होतात, लाल बाण खाली. प्रेक्षकाच्या मनातली भीती; उत्तर पुढच्या frame मध्ये.',
 base('पण थांबा') + rail(-1, 2) + stage(strip=80) + drops([(270, 300), (330, 320), (390, 300), (300, 350), (360, 350)])
 + f'<path d="M330,250 V290 M318,278 L330,292 L342,278" fill="none" stroke="{RED}" stroke-width="6"/>' + T(330, 530, '?', 100, RED, 900) + pill(330, 560, 'उघडा भाग', RED, '#fff', 20, 14, 40)))

mesh = ''.join(f'<line x1="{CX-W/2+k*22}" y1="{YB-H+40}" x2="{CX-W/2+k*22}" y2="{YB}" stroke="#8B919B" stroke-width="1.5"/>' for k in range(1, 10)) + ''.join(f'<line x1="{CX-W/2}" y1="{YB-k*24}" x2="{CX+W/2}" y2="{YB-k*24}" stroke="#8B919B" stroke-width="1.5"/>' for k in range(1, 9))
bolts = ''.join(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{STEEL}" stroke-width="6"/><circle cx="{x1}" cy="{y1}" r="6" fill="#fff" stroke="{STEEL}" stroke-width="3"/>' for x1, y1, x2, y2 in [(214, 520, 168, 520), (446, 520, 492, 520), (240, 410, 204, 378), (420, 410, 456, 378), (330, 368, 330, 322)])
F.append(('9 · नंबर तीन: फवारा', '53.3-60.7 s', 'नंबर तीन, फवारा. खोदलं, की लगेच भिंतीवर काँक्रीट फवारलं. वर जाळी, स्टीलची कमान, आणि खडकात बोल्ट.',
 'फवाऱ्याची कमान भिंतीवर फिरते, राखाडी अस्तर तयार होतं. मग तीन गोष्टी आपल्या शब्दावर: जाळी, निळी कमान, 5 बोल्ट. प्रत्येकाला एक छोटं label.',
 base('3 · फवारा') + rail(2, 2) + stage(lining=True, strip=80) + f'<clipPath id="fc"><path d="M{CX-W/2},{YB} V{YB-H+W/2} A{W/2},{W/2} 0 0 1 {CX+W/2},{YB-H+W/2} V{YB} Z"/></clipPath><g clip-path="url(#fc)" opacity=".8">{mesh}</g>'
 + shoe(CX, YB, W - 14, H - 8, 'none', STEEL, 6) + bolts
 + card(150, 250, 366, 56) + ''.join(T(x, 286, s, 18, c, 800) for x, s, c in [(206, 'काँक्रीट', '#6B665C'), (290, 'जाळी', '#6B7280'), (372, 'कमान', STEEL), (458, 'बोल्ट', STEEL)])))

F.append(('10 · नंबर चार: नजर', '60.7-66.2 s', 'नंबर चार, नजर. आत बसवलेली यंत्रं, भिंत किती हलते, ते सतत मोजत होती.',
 'अस्तरावर 5 हिरवे sensor ठिपके लुकलुकतात. खाली छोटं card: सपाट, स्थिर रेघ काढली जाते ("सतत मोजत होती").',
 base('4 · नजर') + rail(3, 3) + stage(lining=True, strip=120)
 + ''.join(f'<circle cx="{x}" cy="{y}" r="11" fill="{GREEN}" stroke="#fff" stroke-width="3"/><circle cx="{x}" cy="{y}" r="19" fill="none" stroke="{GREEN}" stroke-width="2" opacity=".6"/>' for x, y in [(222, 560), (438, 560), (238, 420), (422, 420), (330, 376)])
 + card(240, 470, 180, 110) + f'<path d="M256,536 h30 l8,-5 l8,7 l8,-4 h84" fill="none" stroke="{GREEN}" stroke-width="4"/><line x1="256" y1="562" x2="404" y2="562" stroke="#ccc" stroke-width="2"/>' + T(330, 500, 'हालचाल: स्थिर', 16, INK, 800)))

arrows = ''.join(f'<path d="M{x1},{y1} L{x2},{y2}" stroke="#fff" stroke-width="6" marker-end="url(#ah)"/>' for x1, y1, x2, y2 in [(170, 540, 200, 540), (490, 540, 460, 540), (190, 350, 222, 384), (470, 350, 438, 384), (330, 290, 330, 340)])
F.append(('11 · Recap', '66.2-71.7 s', 'छत्री, छोटा घास, फवारा, नजर. खडकालाच आधार बनवून, हा बोगदा झाला.',
 'चार जागा आपापल्या शब्दावर हिरव्या. "खडकालाच आधार" वर खडकातून कमानीकडे पांढरे बाण. बोगदा पूर्ण, रूळ दिसतो.',
 base('तिसरा बोगदा') + rail(-1, 4) + stage(lining=True, strip=366) + pipes() + arrows
 + f'<rect x="250" y="592" width="160" height="10" fill="#8B919B"/><line x1="290" y1="592" x2="304" y2="520" stroke="#8B919B" stroke-width="5"/><line x1="370" y1="592" x2="356" y2="520" stroke="#8B919B" stroke-width="5"/>'
 + pill(330, 440, 'खडकालाच आधार', '#fff', NAVY, 21, 14, 42)))

F.append(('12 · CTA', '71.7-80 s', 'नदीखाली, असं काम तुम्ही केलं असतं? हो, की नाही? कमेंटमध्ये लिहा. आणि अशा गोष्टींसाठी, आत्ताच फॉलो करा!',
 'Standard engine/cta.js: comment box (हो / नाही) + Follow flip. मागे हलका बोगद्याचा चेहरा.',
 base('तुम्ही सांगा') + shoe(270, 700, 300, 330, '#EEF0F3') + card(50, 250, 440, 250) + T(270, 310, 'नदीखाली असं काम', 28, NAVY, 900) + T(270, 350, 'तुम्ही केलं असतं?', 28, NAVY, 900)
 + pill(180, 392, 'हो', GREEN, '#fff', 30, 40, 62) + pill(360, 392, 'नाही', RED, '#fff', 30, 36, 62) + T(270, 484, 'कमेंटमध्ये लिहा', 19, '#666', 700)
 + pill(270, 560, 'Follow  @srsdwell', NAVY, '#fff', 26, 26, 64)))

cells = ''
for b, t, v, n, s in F:
    cells += f'<div class="c"><div class="h"><b>{b}</b><span>{t}</span></div><svg viewBox="0 0 540 960">{s}</svg><p class="v">🎙 {v}</p><p class="n">{n}</p></div>'
html = f'''<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Storyboard · नदीखालचा तिसरा बोगदा</title><style>
@font-face{{font-family:P;font-weight:800;src:url(data:font/ttf;base64,{b64('Poppins-Bold.ttf')})}}@font-face{{font-family:P;font-weight:900;src:url(data:font/ttf;base64,{b64('Poppins-Black.ttf')})}}@font-face{{font-family:P;font-weight:500;src:url(data:font/ttf;base64,{b64('Poppins-Medium.ttf')})}}
*{{box-sizing:border-box}}html,body{{margin:0;overflow-x:hidden}}body{{font-family:P,'Kohinoor Devanagari','Noto Sans Devanagari',sans-serif;background:#F4F2EE;color:{INK};padding:18px}}
h1{{font-size:22px;margin:0 0 4px}}.sub{{font-size:14px;font-weight:500;color:#555;margin:0 0 6px;line-height:1.5}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px;margin-top:14px}}
.c{{background:#fff;border:1px solid #DDD6C8;border-radius:14px;padding:10px;min-width:0}}.h{{display:flex;justify-content:space-between;gap:8px;font-size:14px;margin-bottom:8px}}.h span{{color:#777;font-weight:500;white-space:nowrap}}
svg{{display:block;width:100%;height:auto;border-radius:10px;border:1px solid #E5E0D6}}svg text{{font-family:P,'Kohinoor Devanagari','Noto Sans Devanagari',sans-serif}}
.v{{font-size:13.5px;font-weight:500;line-height:1.5;margin:10px 0 6px}}.n{{font-size:12.5px;font-weight:500;line-height:1.5;color:#666;margin:0;border-top:1px dashed #DDD6C8;padding-top:6px}}
.k{{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}}.k i{{font-style:normal;font-size:12.5px;font-weight:500;display:flex;align-items:center;gap:6px}}.k u{{width:14px;height:14px;border-radius:4px;display:inline-block}}
</style></head><body>
<h1>Storyboard (layout) · नदीखालचा तिसरा बोगदा: TBM नाही, मग कसा खोदला?</h1>
<p class="sub">15 Dec 2026 · 12 frames · Look "Work-face" (प्रस्तावित) · फोटो नाहीत, सगळं code ने काढलेलं · वेळा voice वरून (78.5 s, pauses कापलेले); प्रत्येक गोष्ट तिच्या शब्दावर येईल</p>
<div class="k"><i><u style="background:{ROCK}"></u>खडक</i><i><u style="background:{SHOT}"></u>फवारलेलं काँक्रीट</i><i><u style="background:{STEEL}"></u>स्टील: पाईप, कमान, बोल्ट</i><i><u style="background:{AQUA}"></u>पाणी</i><i><u style="background:{RED}"></u>नाही / धोका</i><i><u style="background:{GREEN}"></u>बंद / स्थिर</i></div>
<svg width="0" height="0" style="position:absolute"><defs><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#E3E1DC"/></pattern><marker id="ah" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6Z" fill="#fff"/></marker></defs></svg>
<div class="g">{cells}</div></body></html>'''
out = os.path.join(R, 'out', 'storyboard_layout.html'); open(out, 'w', encoding='utf-8').write(html); print(out, len(html) // 1024, 'KB')
