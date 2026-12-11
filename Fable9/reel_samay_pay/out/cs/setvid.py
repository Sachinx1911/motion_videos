# usage: setvid.py SHOT VID VOFF   (vn = jpg count)
import sys, re, glob, os
sh, vid, voff = sys.argv[1], sys.argv[2], sys.argv[3]
vn = len(glob.glob(f'site/a/v/{vid}/*.jpg')); p = 'site/timeline.js'; s = open(p, encoding='utf-8').read()
pat = re.compile(r'\{"id": "%s", "img": "(\w+)",( "vid": "\w+", "voff": [\d.]+, "vn": \d+,)?' % re.escape(sh))
assert len(pat.findall(s)) == 1, sh
s = pat.sub(lambda m: '{"id": "%s", "img": "%s", "vid": "%s", "voff": %s, "vn": %d,' % (sh, m.group(1), vid, voff, vn), s)
open(p, 'w', encoding='utf-8').write(s); print(sh, vid, voff, vn)
