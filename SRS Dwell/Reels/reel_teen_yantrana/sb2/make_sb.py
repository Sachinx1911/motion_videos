# Builds sb2/storyboard.html for "किल्लीमागच्या तीन यंत्रणा" (Index II v3b: navy + gold, one buyer: प्रिया).
import json, os
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__)))
head = open('../../reel_index2/sb2/storyboard.html', encoding='utf-8').read().split('<body>')[0]
head = head.split('.card{background:rgba(250,247,242')[0] + (
    '.card{background:rgba(21,38,74,.86)!important;color:#fff!important;border:1.5px solid rgba(232,207,159,.55)}'
    '.card .k{color:#e8cf9f!important;letter-spacing:0}.pill{background:linear-gradient(180deg,#e8cf9f,#c9a66f)!important;color:#1b2a45!important}'
    '.f::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,38,74,.55) 0%,rgba(21,38,74,0) 24%,rgba(21,38,74,0) 74%,rgba(21,38,74,.7) 100%);z-index:5;pointer-events:none}'
    '.cut{position:absolute;z-index:18;border:2px dashed #e8cf9f;border-radius:12px;background:rgba(232,207,159,.16);display:flex;align-items:flex-start;justify-content:center;padding-top:6px;text-align:center;font:700 13px/1.3 P;color:#fff;white-space:nowrap}'
    '.link{position:absolute;z-index:21;width:136px;height:76px;border:6px solid #c9a66f;border-radius:40px;display:flex;align-items:center;justify-content:center;font:800 15px/1.1 P;color:#fff;text-align:center;background:rgba(21,38,74,.6)}'
    '.link.on{border-color:#e8cf9f;box-shadow:0 0 22px rgba(232,207,159,.7)}'
    '.tick{font:700 17px/1.9 P;color:#fff}.tick b{color:#e8cf9f;margin-right:8px}'
    '</style></head>')
SRC = '* CIDCO चा अधिकृत video नाही · RERA कायदा 2016 · माहिती दि. 30 नोव्हें 2026 · कायदेशीर सल्ला नाही'
LABELS = {"1": "P1 किल्ली हातात", "2": "P2 जमिनीचा plot, aerial", "3": "P3 architect desk, plan",
          "4": "P4 बांधकाम सुरू", "5": "P5 sample flat, प्रिया phone", "6": "P6 पूर्ण इमारत, संध्याकाळ",
          "7": "P7 files corridor · गडद", "8": "P8 कुलपात किल्ली"}

for n in LABELS:  # grey stand-ins until the real photos arrive (R{n}.jpg)
    if not os.path.exists(f'S{n}.jpg'):
        Image.new('RGB', (540, 960), (120, 116, 110)).save(f'S{n}.jpg', quality=70)


def F(n, body, cap):
    return (f'<div class="cell"><div class="f"><img class="bg" src="S{n}.jpg"><div class="unsafe top"></div><div class="unsafe bot"></div>'
            f'<div class="logo"><img src="logo_gold.png"></div>{body}</div><div class="cap">{cap}</div></div>\n')


def CUT(name, x, y, w, h):
    return f'<div class="cut" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px">✂ {name}</div>'


def T(y, html, size=34):
    return f'<div class="t" style="top:{y}px;font-size:{size}px">{html}</div>'


def P(x, y, txt, size=16):
    return f'<div class="pill" style="left:{x}px;top:{y}px;font-size:{size}px;white-space:nowrap">{txt}</div>'


def CHAIN(y, labels, on=()):
    return ''.join(f'<div class="link{" on" if i in on else ""}" style="left:{40 + i * 158}px;top:{y}px">{t}</div>' for i, t in enumerate(labels))


DARK = '<div style="position:absolute;inset:0;background:rgba(10,18,36,.55);z-index:6"></div>'
frames = [
 F(1, T(200, 'किल्ली मिळाली.<br><span style="color:#e8cf9f">पण मागे कोण?</span>', 36)
      + CUT('O7 keys', 190, 330, 160, 160) + P(150, 560, 'फक्त बिल्डर ↔ तुम्ही?', 18),
   '<div class="h">S1 · Hook <span class="tm">0–9 s</span></div>"तुम्ही फ्लॅट बुक करता… किल्ली हातात येते… फक्त बिल्डर आणि तुमच्यामधला व्यवहार?"<br><i>Frame 1 (voice आधी): मोठी ओळ + zoom-punch · P1 close → wide (2 crops) · "किल्ली" वर O7 keys pop · "बिल्डर" / "तुमच्या" वर pill दोन बाजूंनी</i>'),
 F(7, DARK + P(150, 200, '3 सरकारी यंत्रणा', 20) + CUT('O1 chain (3 links)', 30, 330, 480, 150)
      + CHAIN(366, ['?', '?', '?']),
   '<div class="h">S2 · Twist <span class="tm">9–16 s</span></div>"पण ॲक्च्युअली… पडद्यामागे तीन सरकारी यंत्रणा… चेनसारख्या"<br><i>P7 गडद corridor, slow push-in · "पडद्यामागे" वर cut · "तीन" वर O1 chain येते, links वर ? ? ? एकेक · "चेन" वर links जोडल्याचा clink</i>'),
 F(2, '<svg class="ln"><polygon points="170,420 380,400 400,560 185,585" fill="rgba(255,138,42,.15)" stroke="#ff8a2a" stroke-width="4"/></svg>'
      + P(60, 200, '1 · जमीन', 20) + P(120, 640, 'मालकी कोणाची?', 15) + P(280, 690, 'कोणतं बांधकाम?', 15)
      + CUT('O2 प्रिया', 400, 560, 110, 230) + P(60, 760, 'सिडको', 18),
   '<div class="h">S3 · जमीन <span class="tm">16–31 s</span></div>"चला, ही चेन समजून घेऊया… सगळ्यात आधी येते जमीन… मालकीची… कोणतं बांधकाम… सिडकोची मोठी भूमिका"<br><i>P2 aerial, drone push-down · "जमीन" वर orange outline स्वतः काढली जाते (accent फक्त plot ला) · 2 chips शब्दावर · O2 प्रिया उजवीकडे (S3-S6 राहते) · "सिडको" pill</i>'),
 F(3, P(60, 200, '2 · आराखडा + परवानगी', 20) + CUT('O4 blueprint', 60, 300, 160, 210)
      + '<div class="stamp" style="left:260px;top:360px">मंजूर</div>'
      + '<div class="card" style="left:40px;right:40px;top:600px"><div class="k">CC · कमेन्समेंट सर्टिफिकेट</div><div style="font:800 22px/1.3 P">बांधकाम सुरू करण्याची परवानगी</div></div>',
   '<div class="h">S4 · आराखडा + CC <span class="tm">31–42 s</span></div>"आर्किटेक्टकडून आराखडा… मंजूर आराखडा आणि कमेन्समेंट सर्टिफिकेट… बांधकाम सुरू करण्याची परवानगी"<br><i>P3 desk top-down → "बांधकाम" वर P4 site (match-cut: plan रेषा → खरी पायाभरणी) · "मंजूर" वर stamp + shake · CC card शेवटी</i>'),
 F(5, P(60, 200, '3 · विक्रीआधी: महारेरा', 20) + CUT('O5 phone', 150, 290, 240, 420)
      + '<div style="position:absolute;left:175px;top:330px;width:190px;z-index:22;font:700 13px/2.2 P;color:#1b2a45">'
        '<div style="font:800 14px P;color:#c9a66f">MahaRERA · प्रोजेक्ट शोध</div>'
        '<div>✓ नोंदणी क्रमांक</div><div>✓ बिल्डरची माहिती</div><div>✓ पूर्ण होण्याची तारीख</div></div>'
      + CUT('O3 प्रिया', 400, 560, 110, 230),
   '<div class="h">S5 · महारेरा <span class="tm">42–55 s</span></div>"फ्लॅट विकायला सुरुवात करण्याआधी… महारेरा… रेरा नोंदणी… नोंदणी, बिल्डरची माहिती, पूर्ण होण्याची तारीख"<br><i>P5 sample flat · O5 phone मोठा, screen वर mock search (खरे screen recording मिळाले तर तेच) · 3 ओळी शब्दावर tick · chain चा link 3 कोपऱ्यात उजळतो</i>'),
 F(6, P(60, 200, '4 · इमारत पूर्ण', 20) + CUT('O6 certificate', 150, 290, 240, 320)
      + '<div class="t" style="top:410px;font-size:44px;color:#1b2a45;text-shadow:none">OC</div>'
      + '<div class="card" style="left:40px;right:40px;top:650px"><div style="font:800 22px/1.3 P">OC नंतरच ताबा</div></div>',
   '<div class="h">S6 · OC <span class="tm">55–62 s</span></div>"इमारत पूर्ण झाली… ऑक्युपन्सी सर्टिफिकेट, म्हणजेच ओसी… त्यानंतरच ताबा"<br><i>P6 dusk tower, tilt-up · O6 certificate flip-in, "OC" gold · "त्यानंतरच" वर card + punch</i>'),
 F(7, DARK + T(330, 'बस संपलं?', 44) + T(430, '<span style="color:#e8cf9f">नाही.</span>', 40) + CUT('O3 प्रिया', 215, 520, 110, 230),
   '<div class="h">S7 · Pattern interrupt <span class="tm">62–68 s</span></div>"आता वाटेल… किल्ली मिळाली, बस संपलं. पण ॲक्च्युअली…"<br><i>P7 गडद, blur-behind (3 key reveals पैकी 1) · "बस संपलं?" एकच ओळ · "ॲक्च्युअली" वर "नाही." + hit</i>'),
 F(7, DARK + CHAIN(260, ['1', '2', '3'], on=(0, 1, 2))
      + '<div class="card" style="left:40px;right:40px;top:400px"><div class="k">1 · सिडको / नियोजन प्राधिकरण</div><div style="font:700 17px/1.4 P">जमिनीचा विकास + परवानग्या</div></div>'
      + '<div class="card" style="left:40px;right:40px;top:500px"><div class="k">2 · महानगरपालिका</div><div style="font:700 17px/1.4 P">हद्दीत बांधकाम + वापर परवानगी</div></div>'
      + '<div class="card" style="left:40px;right:40px;top:600px"><div class="k">3 · महारेरा</div><div style="font:700 17px/1.4 P">ग्राहकांचे अधिकार + बिल्डरच्या जबाबदाऱ्या</div></div>',
   '<div class="h">S8 · Recap <span class="tm">68–84 s</span></div>"पहिला, सिडको… दुसरा, महानगरपालिका… तिसरा, महारेरा"<br><i>O1 chain वर, link एकेक उजळतो · video मध्ये एका वेळी एकच card (आधीचा छोटा होऊन वर जातो) - इथे तिन्ही फक्त layout दाखवायला</i>'),
 F(2, DARK + P(120, 220, 'फ्लॅट घेण्याआधी 4 कागद', 20)
      + '<div class="card" style="left:70px;right:70px;top:300px;padding:16px 22px">'
      + ''.join(f'<div class="tick"><b>✓</b>{x}</div>' for x in ['RERA नोंदणी', 'मंजूर आराखडा', 'CC', 'OC']) + '</div>'
      + P(130, 560, 'Save करा 📌', 16),
   '<div class="h">S9 · Checklist <span class="tm">84–93 s</span></div>"किंमत आणि लोकेशन बघू नका… रेरा नोंदणी, मंजूर आराखडा, सीसी, आणि ओसी… चार कागद"<br><i>P2 वेगळा crop, navy tint · प्रत्येक शब्दावर tick + tick sound · "चार" वर punch</i>'),
 F(8, T(220, 'तुम्ही काय<br><span style="color:#e8cf9f">तपासलं होतं?</span>', 30)
      + '<div class="card" style="left:40px;right:40px;top:640px;padding:10px 14px;background:#fff!important;color:#1b2a45!important"><div style="font:600 12px P;color:#999">Add a comment…</div><div style="font:700 15px P">RERA आणि OC दोन्ही|</div></div>',
   '<div class="h">S10 · CTA <span class="tm">93–101 s</span></div>"यातलं काय तपासलं होतं? कमेंटमध्ये लिहा… पेजला फॉलो करा!"<br><i>P8 key in lock · standard comment box (engine/cta.js): उत्तर type होते → Post "लिहा" वर → ❤ · Follow flip</i>'),
]
outro = ('<div class="cell"><div class="f" style="background:radial-gradient(ellipse 90% 60% at 50% 38%,#2a3d63 0%,#1b2a45 60%,#15264a 100%)"><div class="unsafe top"></div><div class="unsafe bot"></div>'
         '<div style="position:absolute;left:0;right:0;top:300px;text-align:center;font:800 30px P;color:#fff">अशाच <span style="color:#e8cf9f">माहितीसाठी</span></div>'
         '<div style="position:absolute;left:150px;top:370px;width:240px;height:166px;background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.3)"><img src="logo_gold.png" style="width:200px"></div>'
         '<div class="pill" style="left:150px;top:620px;font-size:17px">Follow → Following ✓</div>'
         '<div style="position:absolute;top:720px;left:40px;right:40px;text-align:center;font:500 11px/1.5 P;color:#e8cf9f">' + SRC + '</div></div>'
         '<div class="cap"><div class="h">S11 · Outro <span class="tm">101–104 s</span></div>logo sting · footer/source फक्त इथे</div></div>\n')
body = ('<h1>SRS Dwell · किल्लीमागच्या तीन यंत्रणा · Storyboard</h1>\n'
        '<div class="sub">placeholder &nbsp; Look: Index II v3b (navy + gold, golden-hour photos) · एक माणूस: प्रिया · chain = तीन यंत्रणा · '
        '✂ = cut-out (green screen) · orange फक्त जमिनीच्या plot ला · voice ≈ 233 शब्द, trim नंतर ≈ 90-100 s · 1600 खाली काही नाही (comment box 1730 पर्यंत)</div>\n<div class="grid">\n'
        + ''.join(frames) + outro
        + '</div><script>\nfunction fit(){document.querySelectorAll(".cell").forEach(c=>{const f=c.querySelector(".f");f.style.zoom=c.clientWidth/540})}\n'
          'addEventListener("resize",fit);addEventListener("load",fit);fit();\n</script></body></html>')
open('storyboard.html', 'w', encoding='utf-8').write(head + body)
json.dump(LABELS, open('labels.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('written')
