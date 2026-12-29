import base64,pathlib
h=pathlib.Path(__file__).parent;b=lambda f:base64.b64encode((h/f).read_bytes()).decode()
s=(h/'page.html').read_text('utf8').replace('@@REEL@@',(h/'reel.js').read_text('utf8').replace('export ','')).replace('@@FONT@@',b('Mukta-ExtraBold.ttf')).replace('@@MUSIC@@',b('music.mp3')).replace('@@VOICE@@',b('vo_mix.mp3'))
(h.parent/'reel.html').write_text(s,'utf8');print(len(s)//1024,'KB')
