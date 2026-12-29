"""Storyboard sheet with Marathi lines. python3 sheet.py -> storyboard_v3.jpg (Chrome draws the letters)."""
import os, pathlib, subprocess, sys; from playwright.sync_api import sync_playwright
H = pathlib.Path(__file__).resolve().parent; FONT = (H/'../../fonts/Mukta-ExtraBold.ttf').resolve().as_uri()
# the sheet keeps the words and times the user approved on 29 Dec; the film follows times.py
T = [('0-2', 'लोखंडाचा [खिळा] बुडतो...', ''), ('2-6', 'मग हजारो टनांची [पाणबुडी]|परत वर कशी येते?', ''), ('6-9', 'गण्याने ठरवलं,|[आपणच बनवू!]', ''), ('9-11', 'बसला पिंपात,|आणि मारली [उडी!]', ''), ('11-15', 'पण पिंप [बुडेच ना!]|आत भरली होती हवा', 'आत हवा'),
     ('15-20', 'बांधले मोठे [दगड]...|थेट तळाला!', ''), ('20-24', 'पण आता [वर] कसं यायचं?', ''), ('24-30', 'पाणी आत घेतलं,|की पिंप [खाली]', 'पाणी आत'), ('30-34', 'दाबाची [हवा] सोडली,|की पाणी बाहेर!', 'दाबाची हवा'), ('34-36', 'पिंप हलकं...|आणि गण्या [वर!]', ''),
     ('36-40', 'पुढे जायला [पंखा],|वळायला पाती', 'पंखा आणि पाती'), ('40-44', 'खोल पाण्याचा [दाब]...|पिंप चेपलं!', 'पाण्याचा दाब'), ('44-46', 'म्हणून गोल, जाड [पोलाद]', 'गोल जाड पोलाद'), ('46-50', 'गण्याचं पिंप झालं|[खरी पाणबुडी!]', ''), ('50-57', 'गरम होतंय...|[खिडकी उघडू का?]', '')]
LY = {10: 672, 11: 672, 12: 668}                                       # labels that must not cover the goat or the elephants
for q in sorted((H/'stills').glob('*.png')): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(q), '-q:v', '2', str(q.with_suffix('.jpg'))], check=True)      # small copies for git
fmt = lambda s: s.replace('[', '<b>').replace(']', '</b>').replace('|', '<br>')
cell = ''.join(f'<div class=c><img src="{(H/f"stills/{i+1:02d}.jpg").as_uri()}"><i>{i+1} | {t} से</i>{f"<u style='top:{LY.get(i, 78)}px'>{l}</u>" if l else ""}<p><span>{fmt(s)}</span></p></div>' for i, (t, s, l) in enumerate(T))
html = f'''<meta charset=utf-8><style>@font-face{{font-family:K;src:url("{FONT}")}}*{{margin:0;box-sizing:border-box}}body{{width:2220px;padding:10px;background:#2b1710;display:grid;grid-template-columns:repeat(5,1fr);gap:10px;font-family:K;color:#fff4dc}}
.c{{position:relative;background:#43231a}}.c img{{display:block;width:100%}}i{{position:absolute;left:12px;top:10px;font:26px K;background:#2b1710cc;padding:2px 12px;border-radius:9px}}u{{position:absolute;left:50%;top:78px;transform:translateX(-50%);text-decoration:none;font-size:31px;background:#fff4dc;color:#a3271c;padding:3px 18px;border-radius:10px;white-space:nowrap}}
p{{height:122px;display:grid;place-items:center;text-align:center;font-size:36px;line-height:1.28}}b{{color:#ffc93c;font-weight:400}}</style>{cell}'''
(H/'out/sheet.html').write_text(html, encoding='utf-8')
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome'); g = b.new_page(viewport=dict(width=2220, height=1200)); g.goto((H/'out/sheet.html').as_uri()); g.evaluate('document.fonts.ready'); g.screenshot(path=str(H/'storyboard_v3.jpg'), full_page=True, type='jpeg', quality=90); b.close()
