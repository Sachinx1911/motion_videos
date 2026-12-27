# Marathi captions (.ass, Mukta). [word] is shown in gold. python caps.py
import json, re
T = json.load(open('times.json'))['T']; C = ["दिव्यांच्या गावात प्रत्येकाच्या|डोक्यावर एक [ज्योत] असते.", "ज्याची ज्योत मोठी,|त्याचा [मान मोठा].", "[चिमणीची] ज्योत मात्र|सगळ्यात छोटी.", "सगळे तिला [हसायचे].", "एका रात्री [वादळ] आलं.|सगळ्या ज्योती विझल्या.", "उरली फक्त एक...|[चिमणीची].", "अंधारात ती आजोबांजवळ गेली.", "तिने आपली ज्योत [वाटली].|एकातून दुसरी पेटली.", "सारं गाव [उजळलं]!", "ज्योत वाटली की कमी होत नाही,|[वाढते]."]
ts = lambda t: '%d:%02d:%05.2f' % (t//3600, t % 3600//60, t % 60)
h = "[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: C,Mukta ExtraBold,78,&H00FFFFFF,&H00FFFFFF,&H00140A05,&H90000000,0,0,0,0,100,100,0,0,1,6,3,5,60,60,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
for i, c in enumerate(C):
    c = re.sub(r'\[(.+?)\]', r'{\\c&H2FC4FF&}\1{\\c&HFFFFFF&}', c).replace('|', r'\N'); h += f"Dialogue: 0,{ts(T[i]+.12)},{ts(T[i+1]-.08)},C,,0,0,0,,{{\\pos(540,1520)\\fad(120,100)\\fscx88\\fscy88\\t(0,160,\\fscx100\\fscy100)}}{c}\n"
open('caps.ass', 'w', encoding='utf-8').write(h); print('captions', len(C))
