"""Everything with letters is drawn by Chrome: words on the video, storyboard sheet, cover."""
import json,base64,pathlib,html,re
from playwright.sync_api import sync_playwright
K=pathlib.Path(__file__).resolve().parent.parent; FONT=(K/'lib/font/Mukta-ExtraBold.ttf').as_uri(); FACE=f'@font-face{{font-family:M;src:url({FONT});font-weight:800}}'
def chrome(pw):
    for a in(dict(channel='chrome'),dict(channel='msedge'),{}):
        try: return pw.chromium.launch(headless=True,**a)
        except Exception as e: err=e
    raise SystemExit('Google Chrome was not found: install it from https://www.google.com/chrome/')
JS=r"""
const x=c.getContext('2d'),E=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)},Y='#ffd23c';
function txt(s,X,y,z,a){if(a<=.004)return;x.save();x.globalAlpha=a;x.font='800 '+z+'px M';x.textAlign='left';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=z*.3;x.shadowOffsetY=z*.05;
 let P=s.split(/(\[[^\]]*\])/).filter(q=>q),W=P.map(q=>x.measureText(q.replace(/[\[\]]/g,'')).width),t=W.reduce((a,b)=>a+b,0),f=Math.min(1,960/t);x.translate(X,y);x.scale(f,f);let k=-t/2;P.forEach((q,i)=>{x.fillStyle=q[0]=='['?Y:'#fff';x.fillText(q.replace(/[\[\]]/g,''),k,0);k+=W[i]});x.restore()}
function arrow(x1,y1,x2,y2,w,a){if(a<=.004)return;x.save();x.globalAlpha=a;x.strokeStyle=x.fillStyle=Y;x.lineWidth=w;x.lineCap='round';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;let h=Math.atan2(y2-y1,x2-x1),q=w*2.2;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2-Math.cos(h)*q,y2-Math.sin(h)*q);x.stroke();x.translate(x2,y2);x.rotate(h);x.beginPath();x.moveTo(0,0);x.lineTo(-q*1.3,-q*.8);x.lineTo(-q*1.3,q*.8);x.fill();x.restore()}
function plan(s,t,mk){let d=s.secs,L=[],r=(v,k)=>Math.round(v*k)/k,I=[...(s.caption?[{text:s.caption}]:[]),...(s.text||[])];
 for(const i of I){let to=i.to??d,a=r(E((t-(i.from||0))/.25)*E((to-t)/.18)*(i.alpha??1),50);if(a<=0)continue;
  if(i.count){let e=Math.min(1,t/d/(i.until||1));if(i.curve=='stop')e=1-(1-e)*(1-e);let v=i.count[0]+(i.count[1]-i.count[0])*e,n=i.digits?v.toFixed(i.digits):Math.round(v).toLocaleString('en-IN');L.push(['t',i.plain?n+(i.unit||''):'['+n+']'+(i.unit||''),i.x||540,i.y||1400,i.size||150,a])}
  else if(i.arrow){let k=r(10*Math.sin(t*6),1),z=i.size||64;if(typeof i.arrow=='string'){let p=mk&&mk[i.arrow];if(!p)continue;L.push(['a',p[0],p[1]-330+k,p[0],p[1]-75+k,24,a]);if(i.label)L.push(['t',i.label,p[0],p[1]-365+k,z,a])}
   else{let q=i.arrow;L.push(['a',...q,20,a]);if(i.label)L.push(['t',i.label,(q[0]+q[2])/2,Math.min(q[1],q[3])-50,z,a])}}
  else L.push(['t',i.text,i.x||540,i.y||1430,i.size||([...i.text].length>26?60:68),a])}
 return JSON.stringify(L)}
function draw(p){x.clearRect(0,0,1080,1920);for(const q of JSON.parse(p))q[0]=='t'?txt(...q.slice(1)):arrow(...q.slice(1));return c.toDataURL('image/png')}
"""
def words(S,step,marks,d):
    """transparent pictures with the words. Returns one file for every video picture; the same words are drawn only once"""
    d.mkdir(parents=True,exist_ok=True); [q.unlink() for q in d.glob('*.png')]; h=d/'_text.html'; h.write_text(f'<!doctype html><meta charset=utf-8><style>{FACE}</style><canvas id=c width=1080 height=1920></canvas><script>{JS}</script>','utf-8'); seen={}; R=[]
    with sync_playwright() as pw:
        b=chrome(pw); g=b.new_page(); g.goto(h.as_uri()); g.evaluate("document.fonts.load('800 90px M','कA')")
        for s in S:
            mk=marks.get(s['id'],{}); n=int(round(s['secs']*30)); near=sorted(int(i) for i in mk)
            P=g.evaluate('([s,m,T])=>T.map(i=>plan(s,i/30,m[i]))',[{k:v for k,v in s.items() if k in('secs','caption','text')},{str(i):mk[str(min(near,key=lambda j:abs(j-i)))] for i in range(0,n,step)} if near else {},list(range(0,n,step))])
            for p in P:
                if p not in seen: seen[p]=d/f'{len(seen):05d}.png'; seen[p].write_bytes(base64.b64decode(g.evaluate('p=>draw(p)',p).split(',')[1]))
                R.append(seen[p])
        b.close()
    return R
def shoot(page,f,w,h=100,full=True):
    t=f.with_suffix('.html'); t.write_text(page,'utf-8')
    with sync_playwright() as pw: b=chrome(pw); g=b.new_page(viewport=dict(width=w,height=h)); g.goto(t.as_uri()); g.evaluate('document.fonts.ready'); g.screenshot(path=str(f),type='jpeg',quality=90,full_page=full); b.close()
    t.unlink()
def board(prj,s):
    e=html.escape; t=0; C=[]; o=prj/'out'
    for i,x in enumerate(s['shots'],1):
        p=o/'board'/f"{x['id']}.jpg"; cap=re.sub(r'\[([^\]]*)\]',r'<b>\1</b>',e(x.get('caption') or next((f"[{q['count'][0]} → {q['count'][1]}]{q.get('unit','')}" if 'count' in q else q['text'] for q in x.get('text',[]) if ('text' in q and q.get('size',60)>=46) or 'count' in q),'')))
        C.append(f"<div class=c><div class=p>{f'<img src={chr(34)}{p.as_uri()}{chr(34)}>' if p.exists() else ''}<i>{x['id']}</i><u>{cap}</u></div><h3>{e(x.get('view',''))}</h3><p>{e(x.get('action',''))}</p><q>{e(x.get('voice',''))}</q><s>{int(t//60)}:{t%60:04.1f} · {x['secs']:.1f} s</s></div>"); t+=x['secs']
    shoot(f"<!doctype html><meta charset=utf-8><style>{FACE}*{{box-sizing:border-box;margin:0}}body{{font:19px/1.4 -apple-system,'Segoe UI','Nirmala UI','Kohinoor Devanagari',sans-serif;background:#f4f1ea;color:#1c1c1e;padding:36px;width:1640px}}h1{{font:800 44px M;margin-bottom:24px}}.g{{display:grid;grid-template-columns:repeat(5,1fr);gap:26px 20px}}.p{{position:relative;aspect-ratio:9/16;background:#ccc;border-radius:12px;overflow:hidden}}img{{width:100%;height:100%;object-fit:cover}}i{{position:absolute;left:10px;top:10px;background:#1c1c1e;color:#fff;font:800 24px M;padding:1px 12px;border-radius:8px}}u{{position:absolute;left:8px;right:8px;bottom:23%;text-align:center;text-decoration:none;color:#fff;font:800 20px/1.25 M;text-shadow:0 1px 6px #000}}u b{{color:#ffd23c}}h3{{font-size:19px;line-height:1.3;margin-top:10px}}p{{color:#555;font-size:17px}}q{{display:block;margin-top:6px;font-size:18px;quotes:none}}s{{text-decoration:none;color:#96600a;font-size:16px}}</style><h1>{e(s.get('title',''))} · {len(C)} shots · {t:.0f} s</h1><div class=g>{''.join(C)}</div>",o/'storyboard.jpg',1640)
    print(o/'storyboard.jpg')
def cover(img,text,f):
    t=re.sub(r'\[([^\]]*)\]',r'<b>\1</b>',html.escape(text)).replace('|','<br>')
    shoot(f"<!doctype html><meta charset=utf-8><style>{FACE}body{{margin:0;width:1080px;height:1920px;background:url('{img.resolve().as_uri()}') center/cover}}div{{position:absolute;left:60px;right:60px;top:430px;text-align:center;font:800 128px/1.18 M;color:#fff;text-shadow:0 4px 26px #000,0 2px 6px #000}}b{{color:#ffd23c}}</style><div>{t}</div>",f,1080,1920,False); print(f)
CSS="*{box-sizing:border-box;margin:0}body{font:17px/1.35 -apple-system,'Segoe UI','Nirmala UI','Kohinoor Devanagari',sans-serif;background:#f4f1ea;color:#1c1c1e;padding:28px}img{display:block;width:100%;border-radius:8px}b{display:block;margin-top:6px}small{color:#666}"
def sheet(d,names,f,cols):
    """numbered pictures d/00.jpg ... with a name and a line under each"""
    C=''.join(f"<div><img src='{(d/f'{i:02d}.jpg').as_uri()}'><b>{i+1}. {html.escape(a)}</b><small>{html.escape(b)}</small></div>" for i,(a,b) in enumerate(names))
    shoot(f"<!doctype html><meta charset=utf-8><style>{CSS}.g{{display:grid;grid-template-columns:repeat({cols},1fr);gap:20px 14px}}</style><div class=g>{C}</div>",f,cols*216+60); print(f)
def camera(d,s,f):
    """begin, middle, end of every shot with thirds, the zone of the words and buttons, the frame of the main thing, and what the checker says"""
    R=json.loads((d/'camera.json').read_text('utf-8')); V={x['id']:x for x in s['shots']}; C=[]
    for r in R:
        P=''
        for k in range(3):
            p=d/f"{r['id']}_{k}.jpg"; b=r.get('box',[None]*3)[k] if len(r.get('box',[]))==3 else None; q=''
            if b: l,t=max(0,b[0]),max(0,b[2]); q=f"<i style='left:{l*100}%;top:{t*100}%;width:{(min(1,b[1])-l)*100}%;height:{(min(1,b[3])-t)*100}%'></i>"
            if p.exists(): P+=f"<div class=p><img src='{p.as_uri()}'><s></s><u></u>{q}</div>"
        N=r['notes']; C.append(f"<div class=c><div class=r>{P}</div><b>{r['id']} · {html.escape(V[r['id']].get('view',''))}</b><small>lens {r['lens'][0]} → {r['lens'][1]} mm · way {r['metres']} m · picture speed {max(r['speed'] or [0])}"+(f" · fills {r['fills'][0]} → {r['fills'][1]}" if 'fills' in r else '')+f"</small>{''.join(f'<p>{html.escape(n)}</p>' for n in N) or '<p class=ok>ok</p>'}</div>")
    shoot(f"<!doctype html><meta charset=utf-8><style>{CSS}.g{{display:grid;grid-template-columns:repeat(3,1fr);gap:26px 24px}}.r{{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}}.p{{position:relative;overflow:hidden;border-radius:8px}}s{{position:absolute;inset:0;background:linear-gradient(90deg,transparent 33.2%,#fff8 33.2% 33.6%,transparent 33.6% 66.4%,#fff8 66.4% 66.8%,transparent 66.8%),linear-gradient(transparent 33.2%,#fff8 33.2% 33.5%,transparent 33.5% 66.5%,#fff8 66.5% 66.8%,transparent 66.8%)}}u{{position:absolute;left:0;right:0;top:70%;bottom:0;background:#0003;border-top:1px dashed #fff}}i{{position:absolute;border:2px solid #ffd23c}}p{{margin-top:4px;color:#a32a12}}.ok{{color:#2c7a3f}}</style><div class=g>{''.join(C)}</div>",f,1500); print(f)
