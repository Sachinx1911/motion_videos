"""Green-screen phone clips -> keyed frames + per-frame screen quad, for the UI compositing in site/index.html.
usage: python tools/gkey.py B01 [B02 ...]          (reads raw_video/<NAME>.mp4)
       python tools/gkey.py B01 --sheet out.jpg    (also writes a contact sheet with the fitted quads drawn)
writes site/a/g/<NAME>/0001.webp ... (24 fps, 1920x1080, green screen made transparent, edges despilled)
       site/a/g/<NAME>/quad.json  {"n":frames,"fps":24,"w":1920,"h":1080,"q":[[x0,y0,x1,y1,x2,y2,x3,y3],...]}
       site/a/g/<NAME>/quad.js    same data as window.GQ[NAME] (index.html loads this; works from file://)
       corners in order top-left, top-right, bottom-right, bottom-left of the phone screen (portrait), smoothed over time.
Frames are streamed from ffmpeg one at a time (low RAM)."""
import os, sys, json, glob, subprocess
import numpy as np, cv2

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1920, 1080


def greenness(f):
    b, g, r = [f[..., i].astype(np.int16) for i in range(3)]
    return g - np.maximum(r, b)


def screen_mask(d, thr):
    m = (d > thr).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    if n < 2: return None
    big = st[1:, cv2.CC_STAT_AREA].max()
    if big < 4000: return None
    keep = [i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] > 0.12 * big]   # thumb may split the screen in two
    return np.isin(lab, keep).astype(np.uint8)


def line_fit(pts):
    vx, vy, x0, y0 = cv2.fitLine(pts.astype(np.float32), cv2.DIST_HUBER, 0, .01, .01).ravel()
    return np.array([vx, vy]), np.array([x0, y0])


def inter(l1, l2):
    (d1, p1), (d2, p2) = l1, l2
    A = np.array([d1, -d2]).T
    if abs(np.linalg.det(A)) < 1e-6: return None
    s = np.linalg.solve(A, p2 - p1)
    return p1 + s[0] * d1


def fit_quad_lines(mask):
    """4 screen corners from the straight parts of the green outline: the thumb edge is curved, the screen edges are
    straight. Collect straight runs of the contour, merge collinear runs into lines, keep the 4 best-supported
    distinct lines, intersect neighbours. A corner hidden under the thumb is recovered from the two visible edges.
    Returns None when fewer than 4 good lines are found."""
    cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    segs = []
    for c in cs:
        c = c.reshape(-1, 2)
        if len(c) < 60: continue
        ap = cv2.approxPolyDP(c.reshape(-1, 1, 2), 3.0, True).reshape(-1, 2)
        idx = [int(np.argmin(np.abs(c - p).sum(1))) for p in ap]
        for k in range(len(idx)):
            i0, i1 = idx[k], idx[(k + 1) % len(idx)]
            run = c[i0:i1 + 1] if i1 >= i0 else np.vstack([c[i0:], c[:i1 + 1]])
            L = np.linalg.norm(c[i1] - c[i0])
            if L > 40: segs.append((L, run))
    segs.sort(key=lambda s: -s[0])
    lines = []   # [support, dir, point, pts]
    for L, run in segs:
        d, p = line_fit(run)
        for ln in lines:
            if abs(d @ ln[1]) > np.cos(np.radians(4)) and abs(ln[1][0] * (p - ln[2])[1] - ln[1][1] * (p - ln[2])[0]) < 8:
                ln[0] += L; ln[3] = np.vstack([ln[3], run]); ln[1], ln[2] = line_fit(ln[3]); break
        else:
            lines.append([L, d, p, run])
    lines.sort(key=lambda l: -l[0])
    lines = [l for l in lines if l[0] > 70][:4]
    if len(lines) < 4: return None
    c0 = cv2.findNonZero(mask).reshape(-1, 2).mean(0)
    mids = [l[3].mean(0) for l in lines]
    lines = [lines[i] for i in np.argsort([np.arctan2(m[1] - c0[1], m[0] - c0[0]) for m in mids])]
    q = []
    for i in range(4):
        p = inter((lines[i - 1][1], lines[i - 1][2]), (lines[i][1], lines[i][2]))
        if p is None: return None
        q.append(p)
    q = np.array(q)
    if not cv2.isContourConvex(q.astype(np.float32).reshape(-1, 1, 2)): return None
    qa = abs(cv2.contourArea(q.astype(np.float32))); fill = mask.sum() / max(qa, 1)
    if not (.45 < fill < 1.08) or np.any(q < -300) or np.any(q[:, 0] > W + 300) or np.any(q[:, 1] > H + 300): return None
    return q


def fit_quad(mask):
    """4 screen corners from the green mask. Hull -> 4-gon, then refit each side with a line through the hull
    points near it, so a corner hidden under the thumb is recovered from the two visible edges."""
    cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    pts = np.vstack(cs).reshape(-1, 2)
    hull = cv2.convexHull(pts).reshape(-1, 2)
    peri = cv2.arcLength(hull.reshape(-1, 1, 2), True)
    q = None
    for e in np.linspace(.01, .12, 23):
        a = cv2.approxPolyDP(hull.reshape(-1, 1, 2), e * peri, True).reshape(-1, 2)
        if len(a) == 4: q = a.astype(float); break
        if len(a) < 4: break
    if q is None:
        q = cv2.boxPoints(cv2.minAreaRect(pts.astype(np.float32))).astype(float)
    # refine sides: contour points (dense) within a band of each side's segment
    lines = []
    for i in range(4):
        a, b = q[i], q[(i + 1) % 4]
        ab = b - a; L = np.linalg.norm(ab) + 1e-6; u = ab / L; nrm = np.array([-u[1], u[0]])
        rel = pts - a; along = rel @ u; off = np.abs(rel @ nrm)
        sel = pts[(along > .12 * L) & (along < .88 * L) & (off < max(4, .02 * L))]
        lines.append(line_fit(sel) if len(sel) > 20 else (u, a))
    out = []
    for i in range(4):
        p = inter(lines[i - 1], lines[i])
        out.append(p if p is not None and np.linalg.norm(p - q[i]) < 400 else q[i])
    return np.array(out)


def order(q, prev=None):
    """clockwise; start so that q0->q1 is the top short edge (or best match to the previous frame)."""
    c = q.mean(0); ang = np.arctan2(q[:, 1] - c[1], q[:, 0] - c[0]); q = q[np.argsort(ang)]   # clockwise in image coords
    rots = [np.roll(q, -k, 0) for k in range(4)]
    if prev is not None:
        return min(rots, key=lambda r: np.abs(r - prev).sum())
    def score(r):
        top = np.linalg.norm(r[1] - r[0]); side = np.linalg.norm(r[3] - r[0])
        return (top > side) * 1e5 + (r[0, 1] + r[1, 1])        # short edge on top, and the upper one
    return min(rots, key=score)


def smooth(Q, ok):
    """fill failed frames by interpolation, reject jumps, then gaussian smoothing over time."""
    Q = Q.copy(); n = len(Q); idx = np.arange(n)
    good = ok.copy()
    # outlier rejection against a median of neighbours
    for k in range(n):
        lo, hi = max(0, k - 3), min(n, k + 4)
        nb = [j for j in range(lo, hi) if j != k and good[j]]
        if good[k] and len(nb) >= 2 and np.abs(Q[k] - np.median(Q[nb], 0)).max() > 40: good[k] = False
    if good.sum() < max(3, .25 * n): good = np.ones(n, bool)   # line fit mostly failed: trust the hull fits
    for c in range(8): Q[:, c] = np.interp(idx, idx[good], Q[good, c])
    s = 1.6; r = np.arange(-5, 6); kern = np.exp(-r * r / (2 * s * s)); kern /= kern.sum()
    P = np.pad(Q, ((5, 5), (0, 0)), mode='edge')
    return np.stack([np.convolve(P[:, c], kern, 'valid') for c in range(8)], 1)


def key_frame(f, d, region, lo, hi):
    """alpha 0 on green inside the screen region, soft edge, despill near the screen."""
    a = 1 - np.clip((d.astype(np.float32) - lo) / (hi - lo), 0, 1)
    a = np.where(region > 0, a, 1)
    a = cv2.GaussianBlur(a, (3, 3), 0)
    out = f.copy()
    near = region > 0
    g = out[..., 1].astype(np.int16); mrb = np.maximum(out[..., 0], out[..., 2]).astype(np.int16)
    out[..., 1] = np.where(near & (g > mrb), mrb + (g - mrb) // 4, g).astype(np.uint8)   # despill
    return np.dstack([out, (a * 255 + .5).astype(np.uint8)])


def frames(path):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-vf',
                          f'fps=24,scale={W}:{H}:flags=lanczos,delogo=x=1828:y=1018:w=86:h=54',
                          '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE, bufsize=W * H * 3)
    try:
        while True:
            b = p.stdout.read(W * H * 3)
            if len(b) < W * H * 3: break
            yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    finally:
        p.kill(); p.wait()


def run(name, sheet=None):
    src = os.path.join(ROOT, 'raw_video', name + '.mp4')
    out = os.path.join(ROOT, 'site', 'a', 'g', name); os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(out, '*.webp')): os.remove(f)
    # pass 0: green level of the screen (first frames)
    lv = []
    for i, f in enumerate(frames(src)):
        d = greenness(f); v = d[d > 60]
        if v.size > 4000: lv.append(np.percentile(v, 50))
        if i >= 12: break
    G = float(np.median(lv)) if lv else 150.
    lo, hi = .18 * G, .55 * G; thr = .45 * G
    Q, ok, stats, thumbs = [], [], [], []
    prev = None; n = 0
    for f in frames(src):
        n += 1; d = greenness(f); m = screen_mask(d, thr)
        if m is not None:
            q = fit_quad_lines(m); good = q is not None
            if not good: q = fit_quad(m)                       # hull fallback; frame is re-filled from neighbours
            q = order(q, prev); prev = q; Q.append(q.ravel()); ok.append(good)
            hull = cv2.convexHull(cv2.findNonZero(m))
            region = np.zeros((H, W), np.uint8); cv2.fillPoly(region, [hull], 1)
            qa = abs(cv2.contourArea(q.astype(np.float32))); stats.append((m.sum() / max(qa, 1), qa))
        else:
            Q.append(np.zeros(8)); ok.append(False); region = np.zeros((H, W), np.uint8); stats.append((0, 0))
        region = cv2.dilate(region, np.ones((15, 15), np.uint8))
        cv2.imwrite(os.path.join(out, f'{n:04d}.webp'), key_frame(f, d, region, lo, hi), [cv2.IMWRITE_WEBP_QUALITY, 90])
        if sheet and n % 12 == 1: thumbs.append((n, f.copy()))
    Q = smooth(np.array(Q, float), np.array(ok))
    data = json.dumps({'n': n, 'fps': 24, 'w': W, 'h': H, 'q': [[round(v, 1) for v in r] for r in Q]}, separators=(',', ':'))
    open(os.path.join(out, 'quad.json'), 'w').write(data)
    open(os.path.join(out, 'quad.js'), 'w').write(f'(window.GQ=window.GQ||{{}})[{json.dumps(name)}]={data};\n')  # loadable from file://
    fill = np.array([s[0] for s in stats]); area = np.array([s[1] for s in stats])
    rep = dict(name=name, frames=n, green_level=round(G), found=int(np.sum(ok)), fill_med=round(float(np.median(fill)), 2),
               fill_min=round(float(fill.min()), 2), area_med=int(np.median(area)), area_range=[int(area.min()), int(area.max())])
    print(json.dumps(rep))
    if sheet:
        tiles = []
        for k, f in thumbs:
            q = Q[k - 1].reshape(4, 2).astype(np.int32); f = f.copy()
            cv2.polylines(f, [q], True, (0, 0, 255), 4); cv2.circle(f, tuple(q[0]), 14, (255, 0, 0), -1)
            cv2.putText(f, str(k), (30, 80), cv2.FONT_HERSHEY_SIMPLEX, 2.5, (255, 255, 255), 6)
            tiles.append(cv2.resize(f, (480, 270)))
        while len(tiles) % 4: tiles.append(np.zeros_like(tiles[0]))
        cv2.imwrite(sheet, np.vstack([np.hstack(tiles[i:i + 4]) for i in range(0, len(tiles), 4)]))
    return rep


if __name__ == '__main__':
    a = sys.argv[1:]; sheet = None
    if '--sheet' in a: i = a.index('--sheet'); sheet = a[i + 1]; del a[i:i + 2]
    for nm in a: run(nm, sheet if len(a) == 1 else (sheet and sheet.replace('.jpg', f'_{nm}.jpg')))
