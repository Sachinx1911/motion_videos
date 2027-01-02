"""sb/frames.js + ep03 storyboard shell + site/paper.js + site/cues.js -> out/storyboard_paper.html (self-contained). Run in the reel folder."""
import base64,re
b64=lambda p:'data:font/ttf;base64,'+base64.b64encode(open(p,'rb').read()).decode()
r=lambda p:open(p,encoding='utf-8').read()
css=re.search(r'<style>.*?</style>',r('../reel_ep03_trading_investing/sb/storyboard_paper_src.html'),re.S).group(0)
css=re.sub(r'url\(\.\./site/a/([^)]+\.ttf)\)',lambda m:f"url({b64('site/a/'+m.group(1))})",css)
h=f'''<!doctype html><html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Storyboard · खरा की खोटा Breakout? (@mr.sachinx191 ep10)</title>
{css}</head><body><div class="wrap"><h1>Storyboard: खरा की खोटा Breakout? (Day 10, Paper Market)</h1>
<div class="sub">@mr.sachinx191 · 2 Jan 2027 · वेळा तुमच्या voice वरून · voice 61.4 s + end card 3 s · सगळी चित्रं code मध्ये, Flow image नाही</div>
<label><input type="checkbox" onchange="document.body.classList.toggle('showsafe',this.checked)"> safe area दाखवा (x 860+, y 880-1700)</label>
<div class="grid" id="grid"></div></div>
<script>\nconst lerp=(a,b,q)=>a+(b-a)*q,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));\n{r('site/data.js')}\n{r('site/paper.js')}\n{r('site/cues.js')}</script><script>\n{r('sb/frames.js')}</script></body></html>'''
cov='const CVD='+repr(['data:image/jpeg;base64,'+base64.b64encode(open(f'site/a/cov{i}.jpg','rb').read()).decode() for i in range(1,10)])+';'
h=h.replace('href="a/cov${i}.jpg"','href="${CVD[i-1]}"').replace('const lerp=',cov+'\nconst lerp=',1)
open('out/storyboard_paper.html','w',encoding='utf-8').write(h)
# checks: words, safe area (nothing right of x 860 in y 880-1700), sheet; args = frame numbers to save in /tmp
import os,sys
from playwright.sync_api import sync_playwright
CHK = """()=>{const o=[];document.querySelectorAll('.stage').forEach((st,i)=>{const R=st.getBoundingClientRect(),k=R.width/1080;
st.querySelectorAll('svg>g *,.hl').forEach(e=>{if(['g','defs'].includes(e.tagName)||e.closest('.x'))return;const r=e.getBoundingClientRect();if(!r.width&&!r.height)return;const x1=(r.right-R.left)/k,y0=(r.top-R.top)/k,y1=(r.bottom-R.top)/k,x0=(r.left-R.left)/k;
if(x1>866&&y1>880&&y0<1700)o.push('F'+(i+1)+' '+e.tagName+' '+(e.textContent||'').slice(0,14)+' x1='+Math.round(x1)+' y='+Math.round(y0)+'-'+Math.round(y1));
if(e.tagName!='rect'&&(x0<40||x1>1045)&&e.tagName!='DIV')o.push('F'+(i+1)+' edge '+e.tagName+' '+Math.round(x0)+'-'+Math.round(x1))})});return o}"""
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome');pg=b.new_page(viewport={'width':1500,'height':900});pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto(__import__('pathlib').Path('out/storyboard_paper.html').resolve().as_uri());pg.wait_for_timeout(1500)
    vo=re.sub(r'\[.*?\]','',r('script.md').split('```')[1]).split()
    print('script words match:',pg.evaluate('VO').split()==vo and pg.evaluate('VOK'),len(vo));q=pg.evaluate(CHK);print('safe area:','OK' if not q else '\n'+'\n'.join(q[:40]))
    pg.locator('#grid').screenshot(path='out/storyboard_paper.jpg',type='jpeg',quality=78)
    if sys.argv[1:]:
        ids=[int(a) for a in sys.argv[1:]];pg.evaluate("ids=>{document.querySelectorAll('.cell').forEach((c,i)=>{if(!ids.includes(i+1))c.remove()});const g=document.getElementById('grid');g.style.gridTemplateColumns='repeat(4,1fr)';fit()}",ids);pg.locator('#grid').screenshot(path='out/_zoom.jpg',type='jpeg',quality=80)
    b.close()
