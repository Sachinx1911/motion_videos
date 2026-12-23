"""Build out/SRS_Dwell_30_Shabd.pdf (A4, 2 pages) + page images. Run: python3 pdf/build.py"""
import html, pathlib, asyncio
from playwright.async_api import async_playwright
R = pathlib.Path(__file__).resolve().parent.parent
B, G, K = ('#2B59C3', 'बुकिंगआधी'), ('#1F9D55', 'पैसे'), ('#B7791F', 'चावी')
P1 = [(B, [
 ('महारेरा नंबर', 'MahaRERA Registration No.', 'प्रोजेक्ट नोंदलेला आहे, याचा पुरावा.| महारेराच्या साइटवर स्वतः तपासा.'),
 ('कार्पेट एरिया', 'Carpet Area', 'भिंतींच्या आतली, तुम्ही खरी वापरता ती जागा.'),
 ('सुपर बिल्ट-अप', 'Super Built-up Area', 'त्यात जिना, लिफ्ट, लॉबीचा वाटा. किंमत कार्पेटवर विचारा.'),
 ('CC', 'Commencement Certificate', 'बांधकाम सुरू करायची परवानगी.')]),
 (G, [
 ('ॲग्रीमेंट फॉर सेल', 'Agreement for Sale', 'विक्रीचा करार. तो रजिस्टर्ड झाल्याशिवाय बिल्डर 10% पेक्षा जास्त पैसे घेऊ शकत नाही.'),
 ('स्टॅम्प ड्युटी', 'Stamp Duty', 'कराराच्या किमतीवर सरकारचा कर.'),
 ('रेडी रेकनर', 'Ready Reckoner', 'सरकारी दर. करार कमी दाखवला, तरी ड्युटी याच दरावर.'),
 ('TDS', 'Tax Deducted at Source', '₹50 लाख किंवा जास्तच्या घरावर 1% टॅक्स.| तो कापायचा खरेदीदारानेच.')]),
 (K, [
 ('इंडेक्स II', 'Index II', 'नोंदणीचा एका पानाचा सारांश. मालकीचा पुरावा नाही.'),
 ('OC', 'Occupancy Certificate', 'इमारत राहायला योग्य, याचा दाखला.| OC शिवाय चावी घेऊ नका.'),
 ('पझेशन लेटर', 'Possession Letter', 'ताबा दिल्याचं पत्र.'),
 ('कन्व्हेयन्स', 'Conveyance', 'जमीन आणि इमारत सोसायटीच्या नावावर.| बिल्डरने केलं नाही, तर डीम्ड कन्व्हेयन्स.')])]
P2 = [(B, [
 ('बिल्ट-अप एरिया', 'Built-up Area', 'विक्रीच्या भाषेत: कार्पेट + बाहेरच्या भिंती + बाल्कनी.| किंमत कार्पेटवरच विचारा.'),
 ('सातबारा', '7/12 Extract', 'जमिनीची सरकारी नोंद: नाव, क्षेत्र, बोजा. मालकीचा अंतिम पुरावा नाही.'),
 ('प्रॉपर्टी कार्ड', 'Property Card', 'शहरात, सिटी सर्व्हे भागातल्या जमिनीची तशीच सरकारी नोंद.'),
 ('टायटल सर्च', 'Title Search', 'जमिनीचे साधारण 30 वर्षांचे व्यवहार, कर्ज आणि वाद वकिलाकडून तपासणं.'),
 ('IOD', 'Intimation of Disapproval', 'मुंबईत CC आधी मिळणारी अटींची यादी. बांधकामाला CC लागतोच.'),
 ('FSI', 'Floor Space Index', 'प्लॉटवर किती बांधता येतं, ते प्रमाण.| 1,000 चौ. फूट प्लॉटवर FSI 2 असेल, तर 2,000 चौ. फूट बांधकाम.'),
 ('TDR', 'Transferable Development Rights', 'रस्ता किंवा आरक्षणासाठी जमीन दिल्यावर मिळणारा बांधकामाचा हक्क. तो विकता येतो.')]),
 (G, [
 ('अलॉटमेंट लेटर', 'Allotment Letter', '10% पर्यंतच्या बुकिंगवर फ्लॅट ठरल्याचं पत्र.| 15 दिवसांत रद्द केलं, तर कपात नाही.'),
 ('फ्लोअर राइज', 'Floor Rise', 'वरच्या मजल्यासाठी बिल्डर लावतो तो जास्तीचा दर.| बुकिंगआधी लेखी घ्या.'),
 ('PLC', 'Preferential Location Charge', 'गार्डन, रोड किंवा कॉर्नरच्या फ्लॅटसाठी जास्तीचा चार्ज.'),
 ('रजिस्ट्रेशन फी', 'Registration Fee', 'करार नोंदवायची सरकारी फी: 1%, जास्तीत जास्त ₹30,000.| स्टॅम्प ड्युटी वेगळी.'),
 ('लोन सँक्शन लेटर', 'Loan Sanction Letter', 'बँकेची अटींसह मंजुरी.| पैसे मिळतात प्रॉपर्टीची लीगल आणि टेक्निकल तपासणी झाल्यावर.')]),
 (K, [
 ('सेल डीड', 'Sale Deed', 'मालकी तुमच्या नावावर करणारा रजिस्टर्ड दस्त.| ॲग्रीमेंट फॉर सेल त्याच्या आधी होतं.'),
 ('पार्ट OC', 'Part Occupancy Certificate', 'इमारतीच्या तयार भागापुरता OC.| तुमचा मजला त्यात आहे का, ते तपासा.'),
 ('डिफेक्ट लायबिलिटी', 'Defect Liability', 'ताब्यानंतर 5 वर्षांत दोष कळवला, तर बिल्डरने 30 दिवसांत मोफत दुरुस्त करायचा.'),
 ('मेंटेनन्स कॉर्पस', 'Maintenance Corpus', 'ताब्याच्या वेळी देखभालीसाठी घेतलेली आगाऊ रक्कम.| कन्व्हेयन्सनंतर उरलेली सोसायटीला.'),
 ('शेअर सर्टिफिकेट', 'Share Certificate', 'तुम्ही सोसायटीचे सभासद आहात, याचा पुरावा. फ्लॅट विकताना लागतं.'),
 ('NOC', 'No Objection Certificate', '"आमची हरकत नाही" असं पत्र.| सोसायटी, बँक किंवा सरकारी खात्याकडून.')])]

def rows(groups, n):
    out = ''
    for (col, name), items in groups:
        out += f'<section style="--c:{col};flex:{len(items)}"><div class="tab"><b>{name}</b></div><div class="rows">'
        for t, en, m in items:
            out += f'<div class="r"><i>{n}</i><div class="t"><b>{t}</b><s>{en}</s></div><p>{html.escape(m).replace('| ','<br>')}</p></div>'
            n += 1
        out += '</div></section>'
    return out

FOOT = '<footer><span>माहितीसाठी, कायदेशीर सल्ला नाही</span><span class="en">@srsdwell</span><span>{}/2</span></footer>'
CSS = '''
@font-face{font-family:Mk;src:url(../site/a/Mukta-SemiBold.ttf);font-weight:600}
@font-face{font-family:Mk;src:url(../site/a/Mukta-ExtraBold.ttf);font-weight:800}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Mk,sans-serif;font-weight:600;color:#14213D;-webkit-print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:9mm 9mm 7mm;background:#F6F5F1;display:flex;flex-direction:column;gap:3mm;break-after:page;overflow:hidden}
.pg:last-child{break-after:auto}
header{display:flex;align-items:center;gap:6mm}header img{height:25mm}
.p2 header img{height:15mm}
h1{font-weight:800;font-size:31pt;line-height:1.3}.p2 h1{font-size:20pt}
h1 em{font-style:normal;display:inline-block;line-height:1.12;padding:.06em 2.5mm 0;background:#FFD43B;border-radius:2mm}
header p{margin-top:1.5mm}.p2 header p{margin-top:.8mm}
header p{font-size:13.5pt;line-height:1.4}.p2 header p{font-size:12pt}
section{display:flex;border:.35mm solid #A8977F;border-radius:3.5mm;overflow:hidden;background:#fff;min-height:0}
.tab{width:11mm;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}
.tab b{writing-mode:vertical-rl;transform:rotate(180deg);font-weight:800;font-size:15pt;line-height:1.3;white-space:nowrap}
.rows{flex:1;display:flex;flex-direction:column}
.r{flex:1;display:flex;align-items:center;gap:3.5mm;padding:0 4mm 0 3.5mm;min-height:0}
.r+.r{border-top:.25mm solid #E4DED0}
.r i{font-style:normal;font-weight:800;font-size:13.5pt;line-height:9mm;width:9mm;height:9mm;border-radius:50%;background:var(--c);color:#fff;text-align:center;flex:none}
.t{width:50mm;flex:none}.t b{display:block;font-weight:800;font-size:16pt;line-height:1.3;color:var(--c)}
.t s{display:block;text-decoration:none;font-size:8.5pt;line-height:1.2;color:#5B6478}
.r p{font-size:13pt;line-height:1.3;flex:1;text-wrap:balance}
.p2{padding:6mm 9mm 5mm;gap:2.4mm}.p2 .r{gap:3mm}.p2 .t{width:47mm}
.p1 .t b{font-size:18.5pt}.p1 .t s{font-size:9.5pt}.p1 .r p{font-size:15pt;line-height:1.4}
.src{font-size:8.5pt;line-height:1.4;color:#5B6478}
footer{display:flex;justify-content:space-between;font-size:11pt;line-height:1.3;border-top:.35mm solid #A8977F;padding-top:1.5mm}
'''
PAGE = f'''<!doctype html><html lang="mr"><meta charset="utf-8"><title>घर घेताना 30 शब्द | SRS Dwell</title><style>{CSS}</style><body>
<div class="pg p1"><header><img src="../site/a/logo_gold.png"><div><h1>घर घेताना <em>30 शब्द</em></h1><p>सही करण्याआधी अर्थ माहित करून घ्या. Reel मधले 12 इथे, आणखी 18 पुढच्या पानावर.</p></div></header>
{rows(P1, 1)}{FOOT.format(1)}</div>
<div class="pg p2"><header><img src="../site/a/logo_gold.png"><div><h1>आणखी <em>18 शब्द</em></h1><p>बिल्डर, बँक आणि एजंट हे शब्द वापरतात. अर्थ इथे पाहा.</p></div></header>
{rows(P2, 13)}<div class="src">आधार: RERA कायदा 2016, महारेराचे नमुना अलॉटमेंट लेटर आणि करार, UDCPR, महाराष्ट्र जमीन महसूल संहिता, सोसायटीचे मॉडेल बायलॉज. बिल्ट-अप, फ्लोअर राइज, PLC हे बाजारातले शब्द आहेत. माहिती 23 डिसेंबर 2026 पर्यंत. व्यवहाराआधी वकिलाकडून कागद तपासून घ्या.</div>{FOOT.format(2)}</div></body></html>'''

CHECK = '''()=>{const o=[];document.querySelectorAll('.pg,.tab').forEach(e=>{
 if(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)o.push(['over',e.className||e.tagName,e.textContent.slice(0,25)])});
 document.querySelectorAll('.r').forEach(r=>{const a=r.getBoundingClientRect();r.querySelectorAll('p,.t').forEach(e=>{const b=e.getBoundingClientRect();
 if(b.top<a.top+2||b.bottom>a.bottom-2||b.right>a.right-8)o.push(['tall',r.textContent.slice(0,25),(b.height-a.height).toFixed(1)])})});
 return {terms:document.querySelectorAll('.r').length,fonts:[...document.fonts].map(f=>f.weight+f.status),bad:o}}'''

async def main():
    (R/'pdf/index.html').write_text(PAGE, encoding='utf-8')
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome')
        pg = await b.new_page(viewport={'width': 794, 'height': 1123}, device_scale_factor=1.6)
        await pg.goto((R/'pdf/index.html').as_uri()); await pg.evaluate('document.fonts.ready')
        await pg.emulate_media(media='print')
        print(await pg.evaluate(CHECK))
        await pg.pdf(path=R/'out/SRS_Dwell_30_Shabd.pdf', prefer_css_page_size=True, print_background=True)
        await b.close()
asyncio.run(main())
