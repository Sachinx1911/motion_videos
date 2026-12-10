# Builds sb2/storyboard.html for "Building चं टेरेस कोणाचं?" (Index II v3b: navy + gold, photos + cut-outs).
# Times = trimmed voice (vo_t.wav, 86.2 s) from cue_words.json.
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
head = open('../../reel_index2/sb2/storyboard.html', encoding='utf-8').read().split('<body>')[0]
head = head.split('.card{background:rgba(250,247,242')[0] + (
    '.card{background:rgba(21,38,74,.86)!important;color:#fff!important;border:1.5px solid rgba(232,207,159,.55)}'
    '.card .k{color:#e8cf9f!important;letter-spacing:0}.pill{background:linear-gradient(180deg,#e8cf9f,#c9a66f)!important;color:#1b2a45!important}'
    '.f::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,38,74,.6) 0%,rgba(21,38,74,0) 26%,rgba(21,38,74,0) 72%,rgba(21,38,74,.75) 100%);z-index:5;pointer-events:none}'
    '.co{position:absolute;z-index:18;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}'
    '.tick{font:700 17px/1.9 P;color:#fff;white-space:nowrap}.tick b{color:#e8cf9f;margin-right:8px}'
    '.lane{position:absolute;top:0;bottom:0;width:270px;overflow:hidden;z-index:6}.lane img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
    '</style></head>')
SRC = '* UDCPR 2020 (9.10.2, व्याख्या 25) · RERA कायदा 2016 (2(k), 2(n)) · माहिती दि. 1 डिसें 2026 · कायदेशीर सल्ला नाही'
LABELS = {"1": "P01 वरचं टेरेस offer", "2": "P02 society building", "3": "P03 छत drone", "4": "P04 टेरेसचं दार उघडं",
          "5": "P05 दार कुलूपबंद · गडद", "6": "P06 जिना", "7": "P07 open parking", "8": "P08 टेरेसवर सण · गडद",
          "9": "P09 मधल्या मजल्याचं टेरेस", "10": "P10 living → टेरेस", "11": "P11 मंजूर नकाशा", "12": "P12 agreement वाचणारे", "13": "B4 lift"}


def F(n, body, cap):
    return (f'<div class="cell"><div class="f"><img class="bg" src="S{n}.jpg"><div class="unsafe top"></div><div class="unsafe bot"></div>'
            f'<div class="logo"><img src="logo_gold.png"></div>{body}</div><div class="cap">{cap}</div></div>\n')


def IMG(name, x, y, w):
    return f'<img class="co" src="{name}.png" style="left:{x}px;top:{y}px;width:{w}px">'


def T(y, html, size=34):
    return f'<div class="t" style="top:{y}px;font-size:{size}px;white-space:nowrap">{html}</div>'


def P(x, y, txt, size=16):
    return f'<div class="pill" style="left:{x}px;top:{y}px;font-size:{size}px;white-space:nowrap">{txt}</div>'


def CARD(y, k, txt, size=20):
    return f'<div class="card" style="left:40px;right:40px;top:{y}px"><div class="k">{k}</div><div style="font:800 {size}px/1.3 P;white-space:nowrap">{txt}</div></div>'


G = '<span style="color:#e8cf9f">'
DARK = '<div style="position:absolute;inset:0;background:rgba(10,18,36,.55);z-index:6"></div>'
OR = lambda pts: f'<svg class="ln"><polygon points="{pts}" fill="rgba(255,138,42,.18)" stroke="#ff8a2a" stroke-width="4" stroke-linejoin="round"/></svg>'
frames = [
 F(1, T(190, f'वरचं टेरेस {G}तुमचं?</span>', 40) + IMG('O60_salesman_offer', 20, 330, 190)
      + P(250, 420, 'सगळ्यात वरचा flat', 17) + P(250, 480, '+ वरचं टेरेस 🎁', 17) + P(250, 540, 'फक्त थोडे जास्त ₹', 17),
   '<div class="h">S1 · Hook <span class="tm">0–7.0 s</span></div>"बिल्डर म्हणतो, सगळ्यात वरचा फ्लॅट घ्या, आणि वरचं टेरेस तुमचं. फक्त थोडे जास्त पैसे…"<br><i>Frame 1 (voice आधी): "वरचं टेरेस तुमचं?" + zoom-punch · P01 golden terrace, slow push-in · O60 salesman डावीकडून slide · 3 pills शब्दावर एकेक (flat / टेरेस / पैसे)</i>'),
 F(2, IMG('O62_white_building_model', 140, 250, 260) + OR('159,304 282,258 377,308 275,350')
      + T(600, 'एका flat ला', 30) + T(645, f'{G}विकताच येत नाही</span>', 38),
   '<div class="h">S2 · Twist <span class="tm">7.0–12.1 s</span></div>"पण ॲक्च्युअली, बिल्डिंगचं सगळ्यात वरचं टेरेस, एका फ्लॅटला विकताच येत नाही."<br><i>P02 building, tilt-up to roof → O62 white model pop · "वरचं टेरेस" वर छतावर orange outline स्वतः काढली जाते · "विकताच येत नाही" वर punch + hit</i>'),
 F(2, P(140, 200, 'एका building चं उदाहरण', 18) + IMG('O62_white_building_model', 150, 290, 240)
      + P(70, 600, 'वरचं टेरेस कोणाचं?', 16) + P(290, 600, 'नियम काय?', 16),
   '<div class="h">S3 · Promise <span class="tm">12.1–16.2 s</span></div>"चला, एका बिल्डिंगच्या उदाहरणातून, हे नक्की का, ते समजून घेऊया."<br><i>P02 वेगळा crop (wide), blur · model मध्यभागी हळू फिरतो · 2 प्रश्न pills = open loop</i>'),
 F(3, DARK + IMG('O15_book_closed', 60, 250, 170)
      + '<div class="card" style="left:250px;top:270px;width:250px"><div class="k">मुंबई सोडून महाराष्ट्र</div><div style="font:800 26px/1.2 P">UDCPR</div><div style="font:600 14px P;color:#e8cf9f">नियम 9.10.2</div></div>'
      + T(560, 'बांधकामाचे नियम', 28) + T(600, f'{G}एका पुस्तकात</span>', 32),
   '<div class="h">S4 · नियम पुस्तक <span class="tm">16.2–22.5 s</span></div>"मुंबई सोडून उर्वरित महाराष्ट्रात, बांधकामाचे नियम एका पुस्तकात आहेत. यूडीसीपीआर. त्यातला एक नियम सांगतो…"<br><i>P03 drone गडद, मागे · O15 book drop + bounce · "यूडीसीपीआर" वर card, "9.10.2" typing · "एक नियम" वर book उघडतो (page flip sound)</i>'),
 F(3, '<svg class="ln"><rect x="100" y="250" width="340" height="420" fill="rgba(255,138,42,.12)" stroke="#ff8a2a" stroke-width="4"/>'
      '<path d="M270 250 V670 M100 460 H440" stroke="#fff" stroke-width="4" stroke-dasharray="12 10" opacity=".85"/></svg>'
      + P(150, 690, 'भाग करता येत नाहीत', 18),
   '<div class="h">S5 · भाग नाहीत <span class="tm">22.5–25.7 s</span></div>"सगळ्यात वरच्या टेरेसचे भाग करता येत नाहीत."<br><i>P03 छत drone top-down, clear · आधी पूर्ण छतावर orange outline · "भाग" वर पांढऱ्या dashed रेषा छताचे 4 तुकडे करतात → "येत नाहीत" वर रेषा विरून जातात (cross नाही) · एकच मोठं टेरेस परत</i>'),
 F(4, P(130, 200, 'जायचा रस्ता', 20) + T(250, f'सगळ्यांसाठी {G}कॉमन</span>', 36)
      + '<div class="card" style="left:120px;right:120px;top:600px;text-align:center"><div style="font:800 20px/1.3 P;white-space:nowrap">🚪 दार सगळ्यांसाठी उघडं</div></div>',
   '<div class="h">S6 · Common access <span class="tm">25.7–29.1 s</span></div>"आणि तिथे जायचा रस्ता, सगळ्यांसाठी कॉमन असायला हवा."<br><i>P04 उघडं दार, camera दारातून आत push (light bloom) · "कॉमन" वर punch</i>'),
 F(6, P(60, 200, 'RERA · कॉमन एरिया', 20) + IMG('logo_maharera', 380, 180, 110)
      + '<div class="card" style="left:70px;right:70px;top:300px;padding:16px 22px">'
      + ''.join(f'<div class="tick"><b>✓</b>{x}</div>' for x in ['जिना', 'लिफ्ट', 'ओपन पार्किंग', f'{G}टेरेससुद्धा</span>']) + '</div>',
   '<div class="h">S7 · RERA list <span class="tm">29.1–36.1 s</span></div>"मग येतो रेरा कायदा. त्यात कॉमन एरियाच्या यादीत, जिना, लिफ्ट, आणि ओपन पार्किंगसोबत, टेरेससुद्धा आहे."<br><i>Background शब्दावर बदलतो: P06 जिना → B4 lift → P07 parking → P03 छत (प्रत्येकी 1-1.5 s, whoosh) · list मध्ये tick त्याच वेळी · "टेरेससुद्धा" gold + punch</i>'),
 F(8, T(560, 'टेरेस =', 30) + T(605, f'{G}संपूर्ण सोसायटीचं</span>', 38),
   '<div class="h">S8 · सोसायटीचं <span class="tm">36.1–38.8 s</span></div>"म्हणजे ते टेरेस, संपूर्ण सोसायटीचं."<br><i>P08 सण, warm lights, slow pull-back (पूर्ण टेरेस दिसतं) · text खाली, लोक मोकळे राहतात</i>'),
 F(10, DARK + IMG('O61_woman_confused', 170, 220, 200) + P(110, 640, 'मग flat ला टेरेस नाहीच?', 18),
   '<div class="h">S9 · Loop <span class="tm">38.8–41.8 s</span></div>"आता वाटेल, मग कोणत्याच फ्लॅटला टेरेस मिळत नाही?"<br><i>P10 blur + गडद · O61 स्त्री pop (wobble) · प्रश्न pill typing · "?" वर हलका tick</i>'),
 F(9, P(60, 200, 'पण ॲक्च्युअली · ट्विस्ट', 18) + OR('85,505 330,470 335,560 90,600')
      + '<div class="card" style="left:40px;right:40px;top:640px"><div class="k">मधल्या मजल्याचं टेरेस</div><div style="font:800 20px/1.3 P;white-space:nowrap">एका flat ला जोडता येतं ✓</div></div>',
   '<div class="h">S10 · Twist 2 <span class="tm">41.8–47.8 s</span></div>"पण ॲक्च्युअली, इथे एक ट्विस्ट आहे. मधल्या मजल्यांवरचं टेरेस, एखाद्या फ्लॅटला जोडून देता येतं."<br><i>"ट्विस्ट" वर whip-pan → P09 setback building · "मधल्या मजल्यांवरचं" वर orange outline त्या टेरेसवर · O63 model 2nd crop (zoom in on its middle terrace) · "जोडून" वर card</i>'),
 F(10, IMG('O64_flat_plan_3d', 110, 200, 320) + T(560, 'Exclusive Open Terrace', 26)
      + '<div class="card" style="left:70px;right:70px;top:620px;text-align:center"><div style="font:800 20px/1.3 P;white-space:nowrap">Carpet area मध्ये <span style="color:#ff8a2a">मोजलं जात नाही</span></div></div>',
   '<div class="h">S11 · Carpet बाहेर <span class="tm">47.8–53.4 s</span></div>"त्याला म्हणतात, एक्स्क्लुझिव्ह ओपन टेरेस. आणि ते कार्पेट एरियामध्ये मोजलं जात नाही."<br><i>P10 living → टेरेस (doorway push) → O64 3D plan pop · "कार्पेट एरिया" वर rooms भोवती gold रेषा, टेरेस बाहेर राहते (O04 tape हलका) · "मोजलं जात नाही" punch</i>'),
 F(3, DARK + '<div class="card" style="left:40px;right:40px;top:200px"><div class="k">1 · सगळ्यात वरचं टेरेस</div><div style="font:700 17px/1.4 P;white-space:nowrap">सगळ्या सोसायटीचं · भाग नाहीत · कुलूप एकाचं नाही</div></div>'
      + '<div class="card" style="left:40px;right:40px;top:310px"><div class="k">2 · मधल्या मजल्याचं टेरेस</div><div style="font:700 17px/1.4 P;white-space:nowrap">एका flat ला जोडता येतं</div></div>'
      + '<div class="card" style="left:40px;right:40px;top:420px"><div class="k">3 · असं टेरेस</div><div style="font:700 17px/1.4 P;white-space:nowrap">Carpet area मध्ये नाही → agreement तपासा</div></div>'
      + IMG('O01_padlock', 90, 560, 90) + IMG('O63_white_setback_model', 215, 545, 120) + IMG('O05_agreement', 360, 555, 100),
   '<div class="h">S12 · Recap <span class="tm">53.4–70.6 s</span></div>"म्हणजे थोडक्यात, पहिला… दुसरा… आणि तिसरा… ॲग्रीमेंटमध्ये वेगळं लिहिलंय का, ते तपासा."<br><i>Video मध्ये एका वेळी एकच card मोठा, आधीचा छोटा होऊन वर जातो · 1: P03 छत + O01 padlock ("कुलूप एकाचं नाही" वर padlock उघडून खाली पडतो) · 2: P09 + O63 · 3: O64 + O05 agreement (P12 जोडपं 2nd crop) - इथे तिन्ही layout साठी एकत्र</i>'),
 F(11, P(110, 200, 'जास्त पैसे भरण्याआधी', 18) + T(250, f'{G}मंजूर नकाशा</span> बघा', 34)
      + '<div class="card" style="left:70px;right:70px;top:540px;padding:16px 22px">'
      + ''.join(f'<div class="tick"><b>✓</b>{x}</div>' for x in ['टेरेस कोणत्या मजल्यावर?', 'कोणाचं दाखवलंय?']) + '</div>',
   '<div class="h">S13 · Insight <span class="tm">70.6–77.6 s</span></div>"म्हणून टेरेससाठी जास्त पैसे भरण्याआधी, मंजूर नकाशात बघा. ते टेरेस कोणत्या मजल्यावर आहे, आणि कोणाचं दाखवलंय."<br><i>P11 plan desk top-down, pen वरच्या मजल्याकडे · "मजल्यावर" / "कोणाचं" वर tick + tick sound · Save करा 📌 pill शेवटी</i>'),
 F(4, '<div class="lane" style="left:0"><img src="R4.jpg"></div><div class="lane" style="left:270px"><img src="R5.jpg"></div>'
      + '<div style="position:absolute;left:269px;top:110px;bottom:190px;width:2px;background:#e8cf9f;z-index:7"></div>'
      + P(70, 200, 'उघडं 🚪', 18) + P(330, 200, 'कुलूपबंद 🔒', 18)
      + '<div class="card" style="left:40px;right:40px;top:640px;padding:10px 14px;background:#fff!important;color:#1b2a45!important"><div style="font:600 12px P;color:#999">Add a comment…</div><div style="font:700 15px P">आमचं कुलूपबंद 🔒|</div></div>',
   '<div class="h">S14 · CTA <span class="tm">77.6–86.2 s</span></div>"तुमच्या बिल्डिंगचं टेरेस सगळ्यांसाठी उघडं असतं, की कुलूपबंद? कमेंटमध्ये लिहा… पेजला फॉलो करा!"<br><i>Split: P04 उघडं | P05 कुलूपबंद, "उघडं" / "कुलूपबंद" शब्दावर बाजू उजळते · standard comment box (engine/cta.js): उत्तर type → Post "लिहा" वर → ❤ · Follow flip</i>'),
]
outro = ('<div class="cell"><div class="f" style="background:radial-gradient(ellipse 90% 60% at 50% 38%,#2a3d63 0%,#1b2a45 60%,#15264a 100%)"><div class="unsafe top"></div><div class="unsafe bot"></div>'
         '<div style="position:absolute;left:0;right:0;top:300px;text-align:center;font:800 30px P;color:#fff">अशाच <span style="color:#e8cf9f">माहितीसाठी</span></div>'
         '<div style="position:absolute;left:150px;top:370px;width:240px;height:166px;background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.3)"><img src="logo_gold.png" style="width:200px"></div>'
         '<div class="pill" style="left:150px;top:620px;font-size:17px">Follow → Following ✓</div>'
         '<div style="position:absolute;top:700px;left:30px;right:30px;text-align:center;font:500 10.5px/1.5 P;color:#e8cf9f">' + SRC + '</div></div>'
         '<div class="cap"><div class="h">S15 · Outro <span class="tm">86.2–89 s</span></div>logo sting · footer/source फक्त इथे</div></div>\n')
body = ('<h1>SRS Dwell · Building चं टेरेस कोणाचं? · Storyboard</h1>\n'
        '<div class="sub">placeholder &nbsp; Look: Index II v3b (navy + gold, photos + cut-outs) · कोणी एक नायक नाही, एक building · '
        'orange फक्त चर्चेतल्या टेरेसच्या outline ला · voice 86.2 s (trim नंतर, speed बदल नाही) · दर 2-4 s visual बदल · 1600 खाली काही नाही (comment box 1730 पर्यंत)</div>\n<div class="grid">\n'
        + ''.join(frames) + outro
        + '</div><script>\nfunction fit(){document.querySelectorAll(".cell").forEach(c=>{const f=c.querySelector(".f");f.style.zoom=c.clientWidth/540})}\n'
          'addEventListener("resize",fit);addEventListener("load",fit);fit();\n</script></body></html>')
open('storyboard.html', 'w', encoding='utf-8').write(head + body)
json.dump(LABELS, open('labels.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('written')
