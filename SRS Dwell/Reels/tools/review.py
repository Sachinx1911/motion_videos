"""Reel Review: play a reel live from its site/ code (no render), stop on a frame, circle the problem, write a note.
Idea from github.com/maxeffortyt/dailies (Remotion); this one is for our own HTML engine (seek(t)).

  python3 tools/review.py <reel_dir> [--port 4546]      open http://localhost:4546 in a browser
  python3 tools/review.py notes <reel_dir>              list notes + write annotated frames to <reel>/.review/shots/
  python3 tools/review.py fix <reel_dir> <id> "reply"   mark a note fixed (or: open <id>)

Notes live in <reel_dir>/.review/notes.json  {id, t, x, y, w, h (1080x1920 px), text, status, reply}.
Keys in the window: Space play/pause · ←/→ one frame · Shift+←/→ ten frames · N new note (drag a circle, type, Enter).
"""
import json, os, sys, time, mimetypes, pathlib
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, unquote

UI = r'''<!doctype html><html><head><meta charset="utf-8"><title>Reel Review</title><style>
*{box-sizing:border-box}body{margin:0;background:#12151c;color:#e9edf5;font:14px/1.45 -apple-system,Segoe UI,sans-serif;height:100vh;display:flex;overflow:hidden}
#left{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;padding:12px}
#stageWrap{position:relative;background:#000;border-radius:10px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.6)}
iframe{position:absolute;left:0;top:0;width:1080px;height:1920px;border:0;transform-origin:0 0;pointer-events:none}
#ov{position:absolute;inset:0;cursor:default}#ov.draw{cursor:crosshair}
.el{position:absolute;border:4px solid #ff3b30;border-radius:50%;box-shadow:0 0 0 2px rgba(0,0,0,.5);pointer-events:none}
.el.fixed{border-color:#2ecc71}.el b{position:absolute;left:-6px;top:-26px;background:#ff3b30;color:#fff;border-radius:10px;padding:0 7px;font-size:12px}.el.fixed b{background:#2ecc71}
#bar{width:100%;max-width:900px;margin-top:10px;display:flex;align-items:center;gap:10px}
#bar input[type=range]{flex:1}button{background:#2a3142;color:#fff;border:0;border-radius:8px;padding:8px 14px;font-size:14px;cursor:pointer}button:hover{background:#39425a}
#tm{font-variant-numeric:tabular-nums;min-width:150px;text-align:right}
#right{width:340px;background:#191d27;border-left:1px solid #2a3142;display:flex;flex-direction:column}
#right h2{margin:0;padding:14px 16px;font-size:16px;border-bottom:1px solid #2a3142}#right small{color:#8b93a7;font-weight:400}
#list{flex:1;overflow:auto;padding:10px}
.n{background:#222838;border-radius:10px;padding:10px 12px;margin-bottom:10px;cursor:pointer;border-left:4px solid #ff3b30}.n.fixed{border-left-color:#2ecc71;opacity:.85}
.n .h{display:flex;justify-content:space-between;color:#8b93a7;font-size:12px}.n .r{color:#7fe3a7;font-size:13px;margin-top:4px}.n a{color:#ff7b72;font-size:12px}
#help{padding:10px 16px;color:#8b93a7;font-size:12px;border-top:1px solid #2a3142}
#noteBox{position:absolute;display:none;z-index:9;background:#191d27;border:1px solid #39425a;border-radius:10px;padding:8px;width:300px}
#noteBox textarea{width:100%;height:70px;background:#12151c;color:#fff;border:1px solid #39425a;border-radius:6px;padding:6px;font:14px -apple-system,sans-serif}
#copy{margin:10px}
</style></head><body>
<div id="left"><div id="stageWrap"><iframe id="fr" src="/site/index.html"></iframe><div id="ov"></div>
 <div id="noteBox"><textarea id="nt" placeholder="काय चुकलंय ते लिहा, Enter = save, Esc = cancel"></textarea></div></div>
 <div id="bar"><button id="pp">▶︎</button><input id="sc" type="range" min="0" max="1" step="0.0333" value="0"><span id="tm">0.00 s</span><button id="nb">＋ Note (N)</button></div></div>
<div id="right"><h2>Notes <small id="cnt"></small></h2><div id="list"></div><button id="copy">Claude साठी message copy करा</button>
 <div id="help">Space: play/pause · ←/→: 1 frame · Shift+←/→: 10 frames · N: note (गोल ओढा, लिहा, Enter)</div></div>
<audio id="au" src="/audio" preload="auto"></audio>
<script>
const fr=document.getElementById('fr'),wrap=document.getElementById('stageWrap'),ov=document.getElementById('ov'),sc=document.getElementById('sc'),tm=document.getElementById('tm'),au=document.getElementById('au');
let S=1,END=60,t=0,playing=false,notes=[],drawing=false,start=null,cur=null,hasAudio=true,t0=0,p0=0;
au.addEventListener('error',()=>hasAudio=false);
function fit(){const h=innerHeight-90,w=document.getElementById('left').clientWidth-24;S=Math.min(h/1920,w/1080);wrap.style.width=1080*S+'px';wrap.style.height=1920*S+'px';fr.style.transform='scale('+S+')';draw()}
addEventListener('resize',fit);
function seek(v){t=Math.max(0,Math.min(END,v));try{fr.contentWindow.seek(t)}catch(e){}sc.value=t;tm.textContent=t.toFixed(2)+' s · f'+Math.round(t*30);draw()}
function ready(){const w=fr.contentWindow;if(w&&w.READY){END=w.END||60;sc.max=END;fit();seek(t);load()}else setTimeout(ready,200)}
fr.addEventListener('load',ready);
function play(on){playing=on;document.getElementById('pp').textContent=on?'❚❚':'▶︎';if(on){if(t>=END-.05)t=0;t0=performance.now();p0=t;if(hasAudio){au.currentTime=t;au.play().catch(()=>hasAudio=false)}loop()}else au.pause()}
function loop(){if(!playing)return;const v=(hasAudio&&!au.paused)?au.currentTime:p0+(performance.now()-t0)/1000;if(v>=END){seek(END);play(false);return}seek(v);requestAnimationFrame(loop)}
document.getElementById('pp').onclick=()=>play(!playing);
sc.oninput=()=>{play(false);seek(+sc.value)};
function draw(){ov.querySelectorAll('.el').forEach(e=>e.remove());const show=notes.filter(n=>Math.abs(n.t-t)<0.06);if(cur)show.push(cur);
 for(const n of show){const e=document.createElement('div');e.className='el'+(n.status==='fixed'?' fixed':'');e.style.left=n.x*S+'px';e.style.top=n.y*S+'px';e.style.width=n.w*S+'px';e.style.height=n.h*S+'px';if(n.id)e.innerHTML='<b>'+n.id+'</b>';ov.appendChild(e)}}
function list(){const L=document.getElementById('list');L.innerHTML='';document.getElementById('cnt').textContent=notes.filter(n=>n.status!=='fixed').length+' open / '+notes.length;
 for(const n of notes){const d=document.createElement('div');d.className='n'+(n.status==='fixed'?' fixed':'');d.innerHTML='<div class="h"><span>#'+n.id+' · '+n.t.toFixed(2)+' s</span><a data-id="'+n.id+'">delete</a></div><div>'+n.text.replace(/</g,'&lt;')+'</div>'+(n.reply?'<div class="r">✓ '+n.reply.replace(/</g,'&lt;')+'</div>':'');
  d.onclick=e=>{if(e.target.dataset.id){fetch('/api/notes?id='+e.target.dataset.id,{method:'DELETE'}).then(load);return}play(false);seek(n.t)};L.appendChild(d)}draw()}
function load(){fetch('/api/notes').then(r=>r.json()).then(j=>{notes=j;list()})}
setInterval(()=>{if(!drawing&&!cur)load()},4000);
function noteMode(on){drawing=on;ov.classList.toggle('draw',on);if(on)play(false)}
document.getElementById('nb').onclick=()=>noteMode(true);
ov.onmousedown=e=>{if(!drawing)return;const r=ov.getBoundingClientRect();start={x:(e.clientX-r.left)/S,y:(e.clientY-r.top)/S};cur={t,x:start.x,y:start.y,w:1,h:1}};
ov.onmousemove=e=>{if(!start)return;const r=ov.getBoundingClientRect(),x=(e.clientX-r.left)/S,y=(e.clientY-r.top)/S;cur={t,x:Math.min(x,start.x),y:Math.min(y,start.y),w:Math.abs(x-start.x),h:Math.abs(y-start.y)};draw()};
ov.onmouseup=e=>{if(!start)return;start=null;noteMode(false);if(cur.w<20||cur.h<20){cur={t,x:Math.max(0,cur.x-90),y:Math.max(0,cur.y-90),w:180,h:180}}draw();const b=document.getElementById('noteBox');b.style.display='block';b.style.left=Math.min(cur.x*S,1080*S-310)+'px';b.style.top=Math.min((cur.y+cur.h)*S+8,1920*S-100)+'px';const n=document.getElementById('nt');n.value='';n.focus()};
document.getElementById('nt').onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){cur=null;document.getElementById('noteBox').style.display='none';draw()}
 if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();const text=e.target.value.trim();if(!text)return;const body=Object.assign({},cur,{text,t:+cur.t.toFixed(3),x:Math.round(cur.x),y:Math.round(cur.y),w:Math.round(cur.w),h:Math.round(cur.h)});cur=null;document.getElementById('noteBox').style.display='none';fetch('/api/notes',{method:'POST',body:JSON.stringify(body)}).then(load)}};
addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA')return;if(e.code==='Space'){e.preventDefault();play(!playing)}
 if(e.key==='ArrowRight'){play(false);seek(t+(e.shiftKey?10:1)/30)}if(e.key==='ArrowLeft'){play(false);seek(t-(e.shiftKey?10:1)/30)}if(e.key==='n'||e.key==='N')noteMode(true)});
document.getElementById('copy').onclick=()=>{const o=notes.filter(n=>n.status!=='fixed');navigator.clipboard.writeText('Review notes ('+o.length+') in __REEL__/.review/notes.json - run: python3 tools/review.py notes __REEL__ and fix them:\n'+o.map(n=>'#'+n.id+' @'+n.t.toFixed(2)+'s: '+n.text).join('\n'));document.getElementById('copy').textContent='Copied ✓';setTimeout(()=>document.getElementById('copy').textContent='Claude साठी message copy करा',1500)};
</script></body></html>'''


def npath(reel): return os.path.join(reel, '.review', 'notes.json')


def load(reel):
    p = npath(reel)
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else []


def save(reel, notes):
    os.makedirs(os.path.dirname(npath(reel)), exist_ok=True)
    gi = os.path.join(reel, '.review', '.gitignore')
    if not os.path.exists(gi): open(gi, 'w').write('*\n')
    json.dump(notes, open(npath(reel), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def serve(reel, port):
    reel = os.path.abspath(reel)

    class H(BaseHTTPRequestHandler):
        def log_message(self, *a): pass

        def send(self, code, body, ct='application/json'):
            if isinstance(body, str): body = body.encode('utf-8')
            self.send_response(code); self.send_header('Content-Type', ct); self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(body)

        def file(self, path):
            if not os.path.isfile(path): return self.send(404, 'not found', 'text/plain')
            data = open(path, 'rb').read(); ct = mimetypes.guess_type(path)[0] or 'application/octet-stream'
            rng = self.headers.get('Range')
            if rng and rng.startswith('bytes='):
                a, b = rng[6:].split('-'); a = int(a or 0); b = int(b) if b else len(data) - 1
                part = data[a:b + 1]; self.send_response(206); self.send_header('Content-Type', ct)
                self.send_header('Content-Range', f'bytes {a}-{b}/{len(data)}'); self.send_header('Accept-Ranges', 'bytes')
                self.send_header('Content-Length', str(len(part))); self.end_headers(); self.wfile.write(part); return
            self.send_response(200); self.send_header('Content-Type', ct); self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Content-Length', str(len(data))); self.send_header('Cache-Control', 'no-store'); self.end_headers(); self.wfile.write(data)

        def do_GET(self):
            u = urlparse(self.path); p = unquote(u.path)
            if p == '/': return self.send(200, UI.replace('__REEL__', os.path.basename(reel)), 'text/html; charset=utf-8')
            if p == '/api/notes': return self.send(200, json.dumps(load(reel), ensure_ascii=False))
            if p == '/audio':
                for f in ('out/mix.m4a', 'vo_t.wav', 'vo.mp3'):
                    if os.path.exists(os.path.join(reel, f)): return self.file(os.path.join(reel, f))
                return self.send(404, 'no audio', 'text/plain')
            if p.startswith('/site/'):
                full = os.path.normpath(os.path.join(reel, p.lstrip('/')))
                if not full.startswith(reel): return self.send(403, 'no', 'text/plain')
                return self.file(full)
            self.send(404, 'not found', 'text/plain')

        def do_POST(self):
            n = json.loads(self.rfile.read(int(self.headers.get('Content-Length', 0))))
            notes = load(reel); n['id'] = max([x['id'] for x in notes], default=0) + 1; n['status'] = 'open'; n['reply'] = ''
            n['made'] = time.strftime('%Y-%m-%d %H:%M'); notes.append(n); save(reel, notes); self.send(200, json.dumps(n, ensure_ascii=False))

        def do_DELETE(self):
            i = int(urlparse(self.path).query.split('=')[1]); save(reel, [x for x in load(reel) if x['id'] != i]); self.send(200, '{}')

    print(f'Reel Review: {os.path.basename(reel)} -> http://localhost:{port}', flush=True)
    ThreadingHTTPServer(('127.0.0.1', port), H).serve_forever()


def shots(reel):
    notes = load(reel)
    if not notes: print('no notes'); return
    from playwright.sync_api import sync_playwright
    from PIL import Image, ImageDraw
    out = os.path.join(reel, '.review', 'shots'); os.makedirs(out, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--allow-file-access-from-files', '--disable-web-security'])
        VW, VH = (int(v) for v in os.environ.get('VIEW', '1080x1920').split('x'))
        pg = b.new_page(viewport={'width': VW, 'height': VH})
        pg.goto(pathlib.Path(reel, 'site', 'index.html').resolve().as_uri()); pg.wait_for_function('window.READY===true', timeout=60000)
        for n in notes:
            f = os.path.join(out, f"note_{n['id']}.jpg")
            pg.evaluate(f"seek({n['t']})"); pg.wait_for_timeout(150); pg.screenshot(path=f, type='jpeg', quality=85)
            im = Image.open(f); d = ImageDraw.Draw(im); col = (46, 204, 113) if n['status'] == 'fixed' else (255, 59, 48)
            for k in range(6):
                if n.get('w'): (d.rectangle if n.get('el') else d.ellipse)((n['x'] - k, n['y'] - k, n['x'] + n['w'] + k, n['y'] + n['h'] + k), outline=col)
            im.save(f, quality=85)
            el = n.get('el') or {}
            print(f"#{n['id']} [{n['status']}]{' [नेहमीसाठी नियम]' if n.get('rule') else ''} t={n['t']}s box=({n.get('x')},{n.get('y')},{n.get('w')}x{n.get('h')})" + (f" ELEMENT {el.get('desc')} t0={el.get('sig', {}).get('t0')} scenes.js:~{el.get('line')}" if el else '') + f" :: {n['text']}" + (f"  -> {n['reply']}" if n.get('reply') else '') + f"  [{f}]")
        b.close()


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit()
    if a[0] == 'notes': shots(a[1])
    elif a[0] in ('fix', 'open'):
        notes = load(a[1])
        for n in notes:
            if n['id'] == int(a[2]): n['status'] = 'fixed' if a[0] == 'fix' else 'open'; n['reply'] = a[3] if len(a) > 3 else ''
        save(a[1], notes); print('ok')
    else:
        port = int(a[a.index('--port') + 1]) if '--port' in a else 4546
        serve(a[0], port)
