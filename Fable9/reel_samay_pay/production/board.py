"""Storyboard page: production/storyboard.html. It is rebuilt from shots.json and whatever images and clips exist.
  production/refs/<NAME>.png      chosen character sheets / location plates (RAVI.png, L2.png ...)
  production/frames/<SHOT>.png    storyboard keyframe for a shot (first frame)
  production/clips/<SHOT>.mp4     animated clip -> 8 numbered frames are pulled out for review (S07-1 ... S07-8)
Corrections can name a panel ("S07") or a frame ("S07-5").  Run: python production/board.py"""
import json, os, glob, subprocess, html
HERE = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(HERE, "shots.json"), encoding="utf-8"))
E = html.escape

def thumbs(sid):
    clip = os.path.join(HERE, "clips", sid + ".mp4")
    if not os.path.exists(clip): return []
    out = os.path.join(HERE, "thumbs"); os.makedirs(out, exist_ok=True)
    first = os.path.join(out, f"{sid}-1.jpg")
    if not os.path.exists(first) or os.path.getmtime(first) < os.path.getmtime(clip):
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", clip],
                                   capture_output=True, text=True).stdout or 4)
        for i in range(8):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{dur*(i+.5)/8:.2f}", "-i", clip, "-frames:v", "1",
                            "-vf", "scale=480:-2", os.path.join(out, f"{sid}-{i+1}.jpg")])
    return [f"thumbs/{sid}-{i+1}.jpg" for i in range(8)]

def img(rel, alt):
    p = os.path.join(HERE, rel)
    return f'<img src="{rel}?v={int(os.path.getmtime(p))}">' if os.path.exists(p) else f'<div class="ph">{E(alt)}</div>'

refs = "".join(f'<figure>{img("refs/"+k+".png", k)}<figcaption>{k}</figcaption></figure>'
               for k in list(d["chars"]) + list(d["locs"]))
cards = []
for n, s in enumerate(d["shots"], 1):
    th = thumbs(s["id"])
    strip = "".join(f'<figure>{img(t, "")}<figcaption>{s["id"]}-{i+1}</figcaption></figure>' for i, t in enumerate(th))
    status = "clip ready" if th else ("keyframe ready" if os.path.exists(os.path.join(HERE, "frames", s["id"] + ".png")) else "pending")
    cards.append(f'''<section class="card" id="{s["id"]}">
 <div class="num">#{n:02d} · {s["id"]}<span class="st {status.split()[0]}">{status}</span></div>
 <div class="row"><div class="key">{img("frames/"+s["id"]+".png", s["image"][:220]+"…")}</div>
 <div class="meta"><h3>{E(s["beat"])}</h3>
  <p class="vo">🎙 {E(s.get("vo",""))}</p>
  <p><b>वेळ:</b> {s["t"]:.1f}s, {s["d"]}s (clip {s["clip"]}s) · <b>Location:</b> {s["loc"]} · <b>कोण:</b> {E(", ".join(s["chars"]))}</p>
  <p><b>Camera:</b> {E(s["cam"])}</p>
  <p><b>Start:</b> {E(s["start"])}</p><p><b>End:</b> {E(s["end"])}</p>
  <p><b>Action:</b> {E(s["video"])}</p>
  <p><b>Refs:</b> {E(", ".join(s["refs"]))}</p>{f'<p class="note">टीप: {E(s["note"])}</p>' if s.get("note") else ""}
 </div></div>{f'<div class="strip">{strip}</div>' if strip else ""}</section>''')

page = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>समय Pay — Storyboard</title><style>
body{{background:#14161a;color:#e8e6e1;font:15px/1.45 'Segoe UI','Nirmala UI',sans-serif;margin:0;padding:24px 32px}}
h1{{margin:0 0 4px}} .sub{{color:#9aa;margin-bottom:20px}}
.refs{{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:28px}} .refs figure{{width:170px}}
figure{{margin:0}} figure img,.ph{{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:6px;background:#23262d}}
figcaption{{font-size:12px;color:#aab;text-align:center;margin-top:3px}}
.ph{{display:flex;align-items:center;padding:10px;box-sizing:border-box;font-size:11px;color:#778;overflow:hidden}}
.card{{background:#1c1f25;border-radius:10px;padding:16px;margin-bottom:18px}}
.num{{font-weight:700;font-size:18px;color:#f3b54a;margin-bottom:8px}}
.st{{font-size:12px;margin-left:12px;padding:2px 8px;border-radius:10px;background:#333;color:#bbb}}
.st.clip{{background:#1f6f3a;color:#fff}} .st.keyframe{{background:#6b5a1d;color:#fff}}
.row{{display:flex;gap:18px}} .key{{flex:0 0 46%}} .key img,.key .ph{{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}}
.meta h3{{margin:0 0 6px}} .meta p{{margin:3px 0;font-size:13.5px}} .vo{{color:#9fd3ff;font-size:15px!important}}
.note{{color:#ffcf8a}} .strip{{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-top:12px}}
</style></head><body><h1>समय Pay · Ep 1 · Storyboard</h1>
<div class="sub">{len(d["shots"])} shots. बदल सांगताना panel नंबर (उदा. <b>S07</b>) किंवा frame नंबर (उदा. <b>S07-5</b>) सांगा.</div>
<h2>Characters & Locations</h2><div class="refs">{refs}</div>{"".join(cards)}</body></html>'''
open(os.path.join(HERE, "storyboard.html"), "w", encoding="utf-8").write(page)
print("storyboard.html:", len(d["shots"]), "shots")
