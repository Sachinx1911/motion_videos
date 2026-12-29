"""Storyboard sheet: 15 pictures with time, Marathi line and red labels."""
import subprocess
T = [('01','0-2 से','लोखंडाचा [खिळा] बुडतो...',0),('02','2-6 से','मग हजारो टनांची [पाणबुडी]|परत वर कशी येते?',0),('03','6-9 से','गण्याने ठरवलं,|[आपणच बनवू!]',0),('04','9-11 से','बसला पिंपात,|आणि मारली [उडी!]',0),('05','11-15 से','पण पिंप [बुडेच ना!]|आत भरली होती हवा','आत हवा'),
('06','15-20 से','बांधले मोठे [दगड]...|थेट तळाला!',0),('07','20-24 से','पण आता [वर] कसं यायचं?',0),('08','24-30 से','पाणी आत घेतलं,|की पिंप [खाली]','पाणी आत'),('09','30-34 से','दाबाची [हवा] सोडली,|की पाणी बाहेर!','दाबाची हवा'),('10','34-36 से','पिंप हलकं...|आणि गण्या [वर!]',0),
('11','36-40 से','पुढे जायला [पंखा],|वळायला पाती','पंखा आणि पाती'),('12','40-44 से','खोल पाण्याचा [दाब]...|पिंप चेपलं!','पाण्याचा दाब'),('13','44-46 से','म्हणून गोल, जाड [पोलाद]','गोल जाड पोलाद'),('14','46-50 से','गण्याचं पिंप झालं|[खरी पाणबुडी!]',0),('15','50-57 से','गरम होतंय...|[खिडकी उघडू का?]',0)]
W, HH, B = 432, 768, 112; ev = []; Y = r'{\c&H00D7FF&}'; Z = r'{\c&HFFFFFF&}'
for i, (n, t, x, lab) in enumerate(T):
    X, y = (i % 5)*W, (i//5)*(HH+B); ev.append(('Cap', X+W//2, y+HH+B//2, 5, x.replace('[', Y).replace(']', Z).replace('|', r'\N'))); ev.append(('Num', X+12, y+10, 7, f'{int(n)}  |  {t}'))
    if lab: ev.append(('Lab', X+W//2, y+118, 5, lab))
open('out/sheet.ass', 'w', encoding='utf-8').write(f'''[Script Info]
PlayResX: {W*5}
PlayResY: {(HH+B)*3}
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Cap,Mukta ExtraBold,38,&HFFFFFF,&H0,&H201008,&H0,0,0,0,0,100,100,0,0,1,2,0,5,0,0,0,1
Style: Num,Mukta ExtraBold,28,&HFFFFFF,&H0,&H201008,&H0,0,0,0,0,100,100,0,0,1,2.5,0,7,0,0,0,1
Style: Lab,Mukta ExtraBold,32,&HFFFFFF,&H0,&H2214C8,&H0,0,0,0,0,100,100,0,0,3,8,0,5,0,0,0,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
'''+''.join(f'Dialogue: 0,0:00:00.00,0:00:09.00,{s},,0,0,0,,{{\\pos({x},{y})\\an{a}}}{t}\n' for s, x, y, a, t in ev))
inp = sum((['-i', f'out/board/{t[0]}_A.png'] for t in T), []); f = ''.join(f'[{i}]scale={W}:{HH},eq=contrast=1.12:saturation=1.4,pad={W}:{HH+B}:0:0:0x101a2c[p{i}];' for i in range(15)); f += ''.join(f'[p{i}]' for i in range(15))+'xstack=inputs=15:layout='+'|'.join(f'{(i%5)*W}_{(i//5)*(HH+B)}' for i in range(15))+',subtitles=out/sheet.ass'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', f, '-frames:v', '1', '-q:v', '2', 'storyboard.jpg'], check=True)
