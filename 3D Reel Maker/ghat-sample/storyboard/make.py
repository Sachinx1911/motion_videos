"""storyboard pages (PNG) + silent moving preview (MP4) from shots/*.png.  python -X utf8 make.py"""
import subprocess,pathlib,sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).parent; font=(H/'../../lift-blender/src/Mukta-ExtraBold.ttf').resolve().as_uri()
# id, seconds, voice, on-screen text ([]=yellow), what moves, camera, sound, zoom direction
S=[
('01',3.5,'घाटात उतरताना ट्रकचे ब्रेक अचानक फेल झाले, तर?','ब्रेक [फेल] झाले तर?','ट्रक वेगात उतरतोय, चाकांतून धूर','ट्रकच्या मागे धावतो','इंजिन, टायरचा आवाज',1),
('02',3,'पाय पूर्ण दाबलाय, पण ट्रक थांबतच नाही.','','पाय पेडल 3 वेळा दाबतो, पेडल खाली जातं','पेडलच्या जवळ','पेडलची धडधड',1),
('03',5,'उतारावर वेग स्वतःच वाढतो. 40 वरून 80, फक्त 24 सेकंदांत.','[40 → 80] किमी/तास','वेगाचा आकडा वाढतो, हार हलतो, हात स्टेअरिंग सांभाळतात','चालकाच्या डोळ्यांतून','वारा वाढत जातो',1),
('04',5,'कारण सतत दाबून ब्रेक इतके तापतात, की त्यांची पकडच सुटते.','ब्रेक [तापले]','चाक फिरतंय, आतला ड्रम लाल होतो, धूर','चाकाच्या बाजूने जवळ जातो','चरचर आवाज',1),
('05',4.5,'पुढे वळण आहे, आणि समोर गाड्या. आता ट्रक थांबवायचा कसा?','','गाड्या पुढे जातायत, ट्रक जवळ येतोय','वरून ड्रोन, पुढे सरकतो','हॉर्न, मग 1 क्षण शांतता',1),
('06',4.5,'उत्तर आहे रस्त्याच्या बाजूला. हा दगडगोट्यांचा रस्ता, एस्केप रॅम्प.','[एस्केप रॅम्प]','ट्रक डाव्या बाजूच्या रॅम्पकडे वळतो','मागून, पाटीकडे जातो','संगीत बदलतं',1),
('07',4,'चालक ट्रक मुद्दाम या दगडांत घालतो.','','ट्रक दगडांत घुसतो, दगड आणि धूळ उडते','समोरून, जमिनीजवळ','दगडांचा मोठा खडखडाट',1),
('08',5.5,'खाली साधारण 1 मीटर खोल सुटे दगड. चाकं आत रुततात, आणि वेग खेचला जातो.','खोली सुमारे [1 मीटर]','जमीन कापून दाखवली; चाक हळूहळू रुततं, मागे ओढणारा बाण','कापलेल्या बाजूला, ट्रकसोबत','दगड घासल्याचा आवाज',-1),
('09',5.5,'पण दगड टोकदार नाही, गोल हवेत. गोल दगड सहज सरकतात, म्हणून चाक जास्त रुततं.','टोकदार ✕   [गोल ✓]','दोन्ही ढिगांवर चाक दाबतं; गोल दगड बाजूला सरकतात','वरून, डावीकडून उजवीकडे','दगडांची टकटक',1),
('10',3.5,'जितकं चाक रुतेल, तितका ट्रक लवकर थांबेल.','','चाक दगड ढकलत थांबतं, शेवटचे दगड पडतात','चाकाच्या अगदी जवळ','खडखडाट कमी होतो',1),
('11',5,'80 च्या वेगातला ट्रक, साधारण 70 मीटरमध्ये थांबतो.','80 → 0,  सुमारे [70 मीटर]','दगडांत मागे चाकांचे चर; मीटरची पट्टी वाढत जाते','सरळ वरून','टिक टिक, मग थांबा',-1),
('12',3.5,'ना धडक, ना दरी. चालक सुखरूप.','','ट्रक थोडा पुढे मागे हलून स्थिर, धूळ खाली बसते','समोरून, हळू वर जातो','पक्षी, हलका वारा',1),
('13',5,'म्हणून घाट उतरताना लहान गिअर लावा. ब्रेकवर भार कमी पडतो.','[लहान गिअर]','ट्रक हळू आणि नीट उतरतोय','दरीच्या बाजूने रुंद दृश्य','शांत इंजिन',-1),
('14',5,'असा रॅम्प तुम्ही कुठल्या घाटात पाहिलाय का? कमेंट करा.','कुठल्या [घाटात] पाहिला?','ट्रक पुढे निघून जातो, मग लोगो कार्ड','ट्रकच्या बाजूने, वर जातो','हॉर्न, संगीत संपतं',1)]
hl=lambda t:t.replace('[','<b>').replace(']','</b>')
CSS=f"<style>@font-face{{font-family:M;src:url({font})}}*{{margin:0;box-sizing:border-box}}body{{font-family:'Nirmala UI','Mukta',sans-serif;color:#18222e}}"
def pages(g):
    t=0; T=[]
    for s in S: T.append(t); t+=s[1]
    for p in range(3):
        cards=''
        for i in range(p*5,min(p*5+5,14)):
            n,d,vo,tx,mv,cm,sd,_=S[i]; cards+=f'<div class=c><div class=im><img src="shots/{n}.png"><i>{int(n)}</i>'+(f'<em>{hl(tx)}</em>' if tx else '')+f'</div><p class=t>{T[i]:g} ते {T[i]+d:g} सेकंद</p><p class=v>“{vo}”</p><p><s>हालचाल</s>{mv}</p><p><s>कॅमेरा</s>{cm}</p><p><s>आवाज</s>{sd}</p></div>'
        if p==2: cards+=f'<div class="c n"><h2>लक्षात घ्या</h2><p>एकूण {t:g} सेकंद, 14 शॉट.</p><p>ही झटपट काढलेली चित्रं आहेत. अंतिम व्हिडिओत प्रकाश, धूळ आणि पोत अजून बारीक होतील.</p><p>24 सेकंद आणि 70 मीटर हे आपलं गणित आहे: 16 टनांचा ट्रक, 6.5% उतार, रॅम्पचा 10% चढ.</p><p>जागा कल्पनाचित्र आहे, खरा घाट नाही.</p></div>'
        g.set_viewport_size({'width':2000,'height':1240}); h=CSS+"body{background:#fff;padding:34px 30px}h1{font-size:38px;margin-bottom:20px}.r{display:flex;gap:22px}.c{width:370px}.im{position:relative;height:658px}.im img{width:370px;height:658px;border-radius:14px}.im i{position:absolute;left:12px;top:12px;background:#ffd23c;font:800 28px M;width:46px;height:46px;border-radius:50%;text-align:center;line-height:48px}.im em{position:absolute;left:0;right:0;bottom:135px;text-align:center;color:#fff;font:800 27px M;text-shadow:0 2px 8px #000}.im b,.im em b{color:#ffd23c}p{font-size:21px;line-height:1.38;margin-top:9px}.t{color:#1c5fa8;font-weight:700}.v{font-size:23px;font-weight:700}s{text-decoration:none;color:#b3480f;font-weight:700;margin-right:9px}.n{background:#eef4fa;border-radius:14px;padding:26px;height:658px}.n p{font-size:24px;margin-top:20px}</style>"+f"<h1>घाटात ब्रेक फेल झाला तर? : storyboard {p+1}/3</h1><div class=r>{cards}</div>"
        (H/'_p.html').write_text(h,encoding='utf8'); g.goto((H/'_p.html').as_uri()); g.evaluate('document.fonts.ready'); g.screenshot(path=str(H/f'storyboard_{p+1}.png')); print('overflow',g.evaluate('document.documentElement.scrollHeight'))
def texts(g):
    g.set_viewport_size({'width':720,'height':1280}); (H/'_t').mkdir(exist_ok=True)
    for n,d,vo,tx,*_ in S:
        h=CSS+"body{background:transparent;width:720px;height:1280px;position:relative;text-align:center;color:#fff}b{color:#ffd23c}.k{position:absolute;left:50px;right:130px;bottom:420px;font:800 50px M;text-shadow:0 3px 14px #000}.v{position:absolute;left:50px;right:130px;bottom:250px;font:800 32px/1.35 M;text-shadow:0 2px 9px #000,0 0 4px #000}.w{position:absolute;top:158px;left:0;right:0;font:800 22px M;opacity:.85;text-shadow:0 1px 6px #000}</style>"+f"<div class=w>storyboard, अंतिम नाही  |  शॉट {int(n)}</div><div class=k>{hl(tx)}</div><div class=v>{vo}</div>"
        (H/'_t/t.html').write_text(h,encoding='utf8'); g.goto((H/'_t/t.html').as_uri()); g.evaluate('document.fonts.ready'); g.screenshot(path=str(H/f'_t/{n}.png'),omit_background=True)
def clip(s):
    n,d,z=s[0],s[1],s[7]; N=int(d*30); e=f"1+.10*on/{N}" if z>0 else f"1.10-.10*on/{N}"
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'shots/{n}.png','-i',f'_t/{n}.png','-filter_complex',f"[0]scale=2160:3840,zoompan=z='{e}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={N}:s=720x1280:fps=30[a];[a][1]overlay=0:0,format=yuv420p",'-frames:v',str(N),'-c:v','libx264','-crf','19','-preset','veryfast',f'_t/{n}.mp4'],cwd=H,check=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True); g=b.new_page(); pages(g); texts(g); b.close()
with ThreadPoolExecutor(3) as ex: list(ex.map(clip,S))
(H/'_t/l.txt').write_text(''.join(f"file '{s[0]}.mp4'\n" for s in S)); subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i','_t/l.txt','-c','copy','-movflags','+faststart','preview.mp4'],cwd=H,check=True); print('total',sum(s[1] for s in S))
