"""Keep one folder with every reel's final video + thumbnail: "All videos & thumbnails/".

usage: python3 tools/all_videos.py            # every reel (missing local videos are taken from git HEAD)
       python3 tools/all_videos.py reel_x     # one reel (Studio runs this after each render)
Two sub-folders, same name for both files: Videos/NN_<Topic>_<date>.mp4 and Thumbnails/NN_<Topic>_<date>.jpg.
NN = order from the oldest reel (01) to the newest, so Finder's name sort shows old -> new.
Local files are hard-linked (no extra disk space); a re-render replaces the old entry of that reel.
"""
import os, re, sys, glob, time, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = os.path.join(ROOT, 'All videos & thumbnails')
VID, THU = os.path.join(DST, 'Videos'), os.path.join(DST, 'Thumbnails')
SKIP = {'reel_studio_test', 'reel_new_reel'}


ACR = {'cidco': 'CIDCO', 'nm': 'NM', 'udcpr': 'UDCPR', 'tdr': 'TDR', 'hi': 'HI', 'emi': 'EMI', 'uc': 'UC', 'rera': 'RERA', 'jda': 'JDA', 'oc': 'OC', 'cc': 'CC', 'vs': 'vs', 'or': 'or', '300sqft': 'Flat_200_to_300_Sqft', 'index2': 'Index_II'}


def nice(topic):
    """file name with proper case: teen_yantrana -> Teen_Yantrana, cidco_bid_error -> CIDCO_Bid_Error"""
    return '_'.join(ACR.get(w, w[:1].upper() + w[1:]) for w in topic.split('_'))


def pick(names):
    """best final among versions: *FINAL*, else highest _vN, else the plain one"""
    def key(n):
        v = re.search(r'_v(\d+)\.', n)
        return ('FINAL' in n.upper(), int(v.group(1)) if v else 0)
    return max(names, key=key) if names else None


def git_files(reel):
    r = subprocess.run(['git', 'ls-tree', '-r', '--name-only', 'HEAD', f'{reel}/out/'], cwd=ROOT, capture_output=True, text=True).stdout.split()
    return [f for f in r if os.path.dirname(f) == f'{reel}/out']


def git_date(path):
    return subprocess.run(['git', 'log', '-1', '--format=%cs', '--', path], cwd=ROOT, capture_output=True, text=True).stdout.strip() or time.strftime('%Y-%m-%d')


def git_time(path):
    return int(subprocess.run(['git', 'log', '-1', '--format=%ct', '--', path], cwd=ROOT, capture_output=True, text=True).stdout.strip() or time.time())


def place(src_local, git_path, dst):
    if os.path.exists(dst): os.remove(dst)
    if src_local:
        try: os.link(src_local, dst)
        except OSError:
            import shutil; shutil.copy2(src_local, dst)
    else:
        with open(dst, 'wb') as f: f.write(subprocess.run(['git', 'show', f'HEAD:{git_path}'], cwd=ROOT, capture_output=True).stdout)
        t = git_time(git_path); os.utime(dst, (t, t))  # keeps the real reel date for the old -> new order


def sync_reel(reel, use_git=True):
    """reel = folder name under ROOT (reel_x) or a path relative to ROOT (video_creation/reels/reel_x)"""
    name = os.path.basename(reel.rstrip('/'))
    if name in SKIP or name.startswith('reel_theme_'): return None
    d = os.path.join(ROOT, reel); out = os.path.join(d, 'out')
    loc_v = [os.path.basename(f) for f in glob.glob(os.path.join(out, 'SRS_*.mp4'))]
    loc_t = [os.path.basename(f) for f in glob.glob(os.path.join(out, '*thumbnail*.jpg'))] or [os.path.basename(f) for f in glob.glob(os.path.join(out, 'cover*_1080x1920.jpg'))]
    gv = gt = None
    if use_git:
        gf = git_files(reel)
        gv = pick([os.path.basename(f) for f in gf if re.match(r'SRS_.*\.mp4$', os.path.basename(f))])
        gt = pick([os.path.basename(f) for f in gf if 'thumbnail' in f and f.endswith('.jpg')])
    v = max(loc_v, key=lambda n: os.path.getmtime(os.path.join(out, n))) if loc_v else gv
    t = max(loc_t, key=lambda n: os.path.getmtime(os.path.join(out, n))) if loc_t else gt
    if not v: return None
    lv = os.path.join(out, v) if v in loc_v else None
    date = time.strftime('%Y-%m-%d', time.localtime(os.path.getmtime(lv))) if lv else git_date(f'{reel}/out/{v}')
    topic = nice(name.replace('reel_', ''))
    for fd in (VID, THU):
        os.makedirs(fd, exist_ok=True)
        for f in os.listdir(fd):  # older entry of this reel (other date)
            if re.fullmatch(r'(\d{2,3}_)?' + re.escape(topic) + r'_\d{4}-\d\d-\d\d\.(mp4|jpg)', f, re.I) or re.fullmatch(r'\d{4}-\d\d-\d\d_' + re.escape(topic) + r'\.(mp4|jpg)', f): os.remove(os.path.join(fd, f))
    for f in os.listdir(DST):  # files from the old flat layout
        if re.fullmatch(r'\d{4}-\d\d-\d\d_' + re.escape(topic) + r'(\.mp4|_thumbnail\.jpg)', f): os.remove(os.path.join(DST, f))
    place(lv, f'{reel}/out/{v}', os.path.join(VID, f'{topic}_{date}.mp4'))
    if t: place(os.path.join(out, t) if t in loc_t else None, f'{reel}/out/{t}', os.path.join(THU, f'{topic}_{date}.jpg'))
    return f'{topic}_{date}' + ('' if lv else '  (git मधून)') + ('' if t else '  · thumbnail नाही')


def renumber():
    """01_ = oldest video ... NN_ = newest (video file time); the thumbnail gets the same number"""
    if not os.path.isdir(VID): return
    base = lambda f: re.sub(r'^\d{2,3}_', '', f)
    vids = sorted((f for f in os.listdir(VID) if f.endswith('.mp4')), key=lambda f: (os.path.getmtime(os.path.join(VID, f)), base(f)))
    w = max(2, len(str(len(vids))))
    for i, f in enumerate(vids, 1):
        b = os.path.splitext(base(f))[0]; new = f'{i:0{w}d}_{b}'
        if f != new + '.mp4': os.rename(os.path.join(VID, f), os.path.join(VID, new + '.mp4'))
        for g in os.listdir(THU) if os.path.isdir(THU) else []:
            if g.endswith('.jpg') and os.path.splitext(base(g))[0] == b and g != new + '.jpg': os.rename(os.path.join(THU, g), os.path.join(THU, new + '.jpg'))


if __name__ == '__main__':
    reels = sys.argv[1:] or sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, 'reel_*')) + glob.glob(os.path.join(ROOT, 'video_creation', 'reels', 'reel_*')) if os.path.isdir(p))
    for r in reels:
        s = sync_reel(r)
        if s: print(s)
    renumber()
