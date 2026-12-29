# storyboard page (self-contained) + one picture of it
import asyncio,pathlib,base64
from playwright.async_api import async_playwright
b64=lambda p:base64.b64encode(pathlib.Path(p).read_bytes()).decode()
# shot, time, question no, line 1, line 2, colour, caption, what happens, options (A, B, right, state: 0 timer running, 1 answered)
F=[('hook','0-5 सेकंद','','घर घेताना कोणी तुम्हाला','फसवू शकतं का?','r','घर घेताना कोणी तुम्हाला','तुमचं घर डळमळत्या टॉवरवर उभं आहे. त्यात 10 ठोकळे कमी आहेत. एक निसटतो आणि घर झुकतं.',None),
('q1','5-10 सेकंद','1','स्टॅम्प ड्युटी','कोणाला जाते?','t','बिल्डरला की सरकारला?','प्रश्न आणि A / B पर्याय लगेच दिसतात. पिवळी वेळ-पट्टी संपत जाते, घड्याळाची टिक-टिक. प्रेक्षक उत्तर निवडतो.',('बिल्डर','सरकार','B',0)),
('q1b','10-11 सेकंद','1','स्टॅम्प ड्युटी','कोणाला जाते?','t','सरकारला.','बरोबर पर्याय हिरवा, मोठी टिक आणि "टुडुंग" आवाज. त्याच क्षणी ठोकळा टॉवरमध्ये बसतो.',('बिल्डर','सरकार','B',1)),
('q2','11-17 सेकंद','2','फक्त महिलेच्या नावावर घर,','ड्युटी किती कमी?','t','एक टक्का.','घराची किल्ली आणि मालकिणीची पाटी. टिक, आवाज, ठोकळा.',('1%','3%','A',1)),
('q3','17-23 सेकंद','3','भिंतींच्या आतली, खरी','वापरायची जागा कोणती?','t','कार्पेट.','घराचा नकाशा उघडतो, भिंतींच्या आतली जागा रंगते.',('कार्पेट','बिल्ट-अप','A',1)),
('q6','34-40 सेकंद','6','रजिस्टर्ड कराराआधी बिल्डर','किती पैसे घेऊ शकतो?','t','दहा टक्के.','नोटांचे 10 गठ्ठे. फक्त 1 गठ्ठा पुढे सरकतो.',('20%','10%','B',1)),
('turn','40-45 सेकंद','','हे सोपे होते.','आता अवघड 4','r','इथे चुकलात, तर पैसे','दिवसाची संध्याकाळ. खालचे 4 ठोकळे कमी, टॉवर जास्त हलतो. संगीत बदलतं.',None),
('q7','45-52 सेकंद','7','ताबा उशिरा मिळाला, तर','दर महिन्याला काय?','r','बिल्डरने दर महिन्याला','अवघड प्रश्नाला वेळ-पट्टी लाल. कॅलेंडरची पानं उलटतात, नाणी वाढतात.',('व्याज','काहीच नाही','A',0)),
('q8','52-59 सेकंद','8','बांधकामातला दोष बिल्डरने','किती वर्षं मोफत दुरुस्त?','r','पाच वर्षं.','भिंतीला तडा जातो. बरोबर उत्तर येताच तडा भरतो.',('1 वर्ष','5 वर्षं','B',1)),
('q10','67-72 सेकंद','10','ओपन पार्किंग बिल्डर','विकू शकतो का?','r','ती सगळ्यांची सामायिक जागा','सगळ्यात खालचा, पायाचा ठोकळा. "विक्री" वर फुली पडते.',('हो','नाही','B',1)),
('full','72-75 सेकंद','','10 पैकी किती बरोबर?','फक्त आकडा कमेंट करा','r','फक्त आकडा कमेंट करा.','10 ठोकळे बसले: घर पक्कं, खिडक्यांत दिवे. 10 उत्तरं एका चित्रात, save करण्यासारखं.',None),
('fall','75-84 सेकंद','','7 पेक्षा कमी आले,','तर सेव्ह करून ठेवा','r','तर सही करण्याआधी','ठोकळे कमी असतील तर घर कोसळतं. मग उलटं फिरून पुन्हा उभं राहतं, आणि Follow.',None)]
TK='<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="29" fill="#fff"/><path d="M15 31 L26 42 L46 19" stroke="#11915B" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def opts(o,c):
    if not o:return ''
    a,b_,ok,st=o;row=lambda l,t:f'<div class="o {("ok" if l==ok else "no") if st else ""}"><b>{l}</b><span>{t}</span>{TK if st and l==ok else ""}</div>'
    return f'<div class="os">{"" if st else f"<div class=bar><i class={c}></i></div>"}{row("A",a)}{row("B",b_)}</div>'
card=lambda i,f:f'''<div class="c"><div class="f"><img src="data:image/jpeg;base64,{f[-1]}"><div class="lg"><img src="data:image/png;base64,{LOGO}"></div>{f'<div class="chip {f[5]}">प्रश्न <b>{f[2]}</b>/10</div>' if f[2] else ''}<div class="q"><span>{f[3]}</span><em class="{f[5]}" style="font-size:{7.0 if len(f[4])>20 else 9}cqw">{f[4]}</em></div>{opts(f[8],f[5])}<div class="cap">{f[6]}</div></div><h3><i>{i}</i>{f[1]}</h3><p>{f[7]}</p></div>'''
LOGO=b64('site/a/logo_gold.png')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();import subprocess
        fs=[]
        for f in F:
            subprocess.run(['ffmpeg','-v','error','-y','-i',f'three/out/{f[0]}.png','-q:v','3',f'three/out/{f[0]}.jpg'],check=True);fs.append(f+(b64(f'three/out/{f[0]}.jpg'),))
        css=f'''@font-face{{font-family:M;font-weight:600;src:url(data:font/ttf;base64,{b64('site/a/Mukta-SemiBold.ttf')})}}@font-face{{font-family:M;font-weight:800;src:url(data:font/ttf;base64,{b64('site/a/Mukta-ExtraBold.ttf')})}}
body{{margin:0;background:#F6F1E7;font-family:M;color:#14213D;padding:44px 30px}}h1{{font-size:56px;line-height:1.2;margin:0 0 6px;text-align:center}}.sub{{font-weight:600;font-size:32px;line-height:1.4;text-align:center;margin:0 auto 34px;max-width:1500px;color:#4A5568}}.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:36px 30px;max-width:1700px;margin:auto}}@media(max-width:900px){{.g{{grid-template-columns:1fr}}}}.c{{max-width:540px;width:100%;margin:0 auto;align-self:start}}
.f{{position:relative;width:100%;aspect-ratio:9/16;border-radius:24px;overflow:hidden;container-type:inline-size;box-shadow:0 12px 34px #0003}}.f>img{{width:100%;height:100%;display:block}}.f>*{{--u:calc(100cqw/540)}}.lg{{position:absolute;left:5.5%;top:4.4%;width:18%;background:#fff;border-radius:10px;padding:1.2% 1%;box-sizing:border-box}}.lg img{{width:100%;display:block}}
.chip{{position:absolute;right:5.5%;top:5.4%;border-radius:99px;color:#fff;font-weight:800;font-size:4.3cqw;line-height:1;padding:2.2cqw 3.6cqw 1.5cqw}}.chip.t{{background:#0A7F78}}.chip.r{{background:#C81E30}}.chip b{{font-size:5.2cqw}}.q{{position:absolute;left:5.5%;right:5.5%;top:13%;background:#fff;border-radius:22px;text-align:center;padding:1.6cqw 1cqw .8cqw;box-shadow:0 8px 22px #0003;font-weight:800;line-height:1.16}}.q span{{display:block;font-size:6.3cqw}}.q em{{display:block;font-style:normal}}em.t{{color:#0A7F78}}em.r{{color:#C81E30}}.os{{position:absolute;left:5.5%;width:74%;top:61.2%;container-type:inline-size}}.o{{position:relative;display:flex;align-items:center;gap:4cqw;background:#fff;border-radius:3.6cqw;margin-top:2.2cqw;padding:1.5cqw 3cqw;box-shadow:0 1.2cqw 0 #C9CFDA,0 10px 22px #0003;font-weight:800;font-size:9.4cqw;line-height:1.42}}.o b{{background:#14213D;color:#fff;border-radius:50%;width:11.4cqw;height:11.4cqw;display:flex;align-items:center;justify-content:center;font-size:7.6cqw;line-height:1;padding-top:.8cqw;box-sizing:border-box;flex:none}}.o span{{padding-top:.8cqw}}.o svg{{position:absolute;right:2.6cqw;top:50%;width:12cqw;transform:translateY(-50%)}}.ok{{background:#11915B;color:#fff;box-shadow:0 1.2cqw 0 #0A6B41,0 0 0 1.4cqw #11915B44,0 10px 26px #0005}}.ok b{{background:#fff;color:#11915B}}.no{{opacity:.62;color:#7B8494}}.no b{{background:#9AA3B2}}.bar{{height:3.4cqw;border-radius:9cqw;background:#fffc;overflow:hidden;box-shadow:0 4px 12px #0003}}.bar i{{display:block;height:100%;width:46%;border-radius:9cqw;background:#FFC21A}}.bar i.r{{background:#E0243A;width:64%}}
.cap{{position:absolute;left:5.5%;width:74%;bottom:13.1%;background:#fff;border-radius:14px;text-align:center;font-weight:800;font-size:4.9cqw;padding:1.9cqw 0 1.2cqw;line-height:1.3;box-shadow:0 6px 16px #0003}}
h3{{font-size:32px;margin:16px 0 2px;display:flex;align-items:center;gap:14px}}h3 i{{font-style:normal;background:#14213D;color:#fff;border-radius:50%;width:48px;height:48px;display:inline-flex;align-items:center;justify-content:center;line-height:1;padding-top:4px;box-sizing:border-box}}p{{font-weight:600;font-size:29px;line-height:1.38;margin:0}}'''
        html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Property quiz storyboard</title><style>'+css+'</style><h1>घराची परीक्षा: 10 प्रश्न, 10 ठोकळे</h1><div class="sub">प्रश्न, A / B पर्याय, वेळ-पट्टी, हिरवी टिक + "टुडुंग". प्रत्येक बरोबर उत्तर घराखाली एक ठोकळा बसवतं.</div><div class="g">'+''.join(card(i+1,f) for i,f in enumerate(fs))+'</div>'
        pathlib.Path('storyboard_3d.html').write_text(html,encoding='utf-8')
        pg=await b.new_page(viewport={'width':1760,'height':1000});await pg.goto(pathlib.Path('storyboard_3d.html').resolve().as_uri());await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(300);await pg.screenshot(path='out/storyboard_3d.jpg',type='jpeg',quality=86,full_page=True)
        await b.close()
asyncio.run(main())
