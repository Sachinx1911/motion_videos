"""Copy the shared 16:9 engine files (engine16/) and logo into every chapter's site/.  python3 YouTube/Redevelopment/tools/sync_engine.py"""
import os, glob, shutil
RD = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); LOGO = os.path.normpath(os.path.join(RD, '..', '..', 'Reels', 'brand', 'srs_dwell_logo_white.png'))
for d in sorted(glob.glob(os.path.join(RD, 'v1', 'reel_ch*', 'site'))):
    for f in ('engine.js', 'fx.js', 'lib16.js', 'index.html'): shutil.copy(os.path.join(RD, 'engine16', f), os.path.join(d, f))
    shutil.copy(LOGO, os.path.join(d, 'a', 'logo_white.png')); print('synced', os.path.relpath(d, RD))
