"""MakeHuman system assets (CC0): fetch single files out of the big official zip. The server often hangs, so: short tries, small pieces. getmh.py pattern ..."""
import os; os.path.exists('/etc/ssl/cert.pem') and os.environ.setdefault('SSL_CERT_FILE', '/etc/ssl/cert.pem')
import re, struct, sys, time, zlib, pathlib, urllib.request
U = 'https://files2.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip'; SIZE = 280737770; D = pathlib.Path(__file__).resolve().parent/'lib'/'mh'; IDX = D.parent/'zip'/'mh_index.bin'
def piece(a, e):
    for k in range(60):
        try:
            d = urllib.request.urlopen(urllib.request.Request(U, headers={'User-Agent': 'blender-asset-fetch/1.0', 'Range': f'bytes={a}-{e-1}'}), timeout=7).read()
            if len(d) == e-a: return d
        except Exception: pass
        time.sleep(1)
    raise SystemExit(f'server does not answer at {a}')
def get(a, e): return b''.join(piece(x, min(e, x+500000)) for x in range(a, e, 500000))
if not IDX.exists(): IDX.write_bytes(get(SIZE-60000, SIZE))
b = IDX.read_bytes(); e = b.rfind(b'PK\5\6'); p = struct.unpack('<I', b[e+16:e+20])[0]-(SIZE-len(b)); L = []
while b[p:p+4] == b'PK\1\2': c, = struct.unpack('<H', b[p+10:p+12]); cs, us, nl, xl, cl = struct.unpack('<IIHHH', b[p+20:p+34]); o, = struct.unpack('<I', b[p+42:p+46]); L.append((b[p+46:p+46+nl].decode(), us, cs, c, o)); p += 46+nl+xl+cl
for pat in sys.argv[1:]:
    for n, us, cs, c, o in L:
        f = (D/n).resolve()
        if n.endswith('/') or not re.search(pat, n) or f.exists() and f.stat().st_size == us: continue
        assert D in f.parents; h = get(o, min(SIZE, o+30+len(n)+200+cs)); nl, xl = struct.unpack('<HH', h[26:30]); r = h[30+nl+xl:30+nl+xl+cs]; r = zlib.decompress(r, -15) if c == 8 else r; assert len(r) == us; f.parent.mkdir(parents=True, exist_ok=True); f.write_bytes(r); print('got', n, us//1000, 'KB', flush=True)
print('ALL DONE')
