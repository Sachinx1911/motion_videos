const {clamp, ss, cx, hw} = SIM, W = 1080, H = 1920, CY = 945, C = document.getElementById('c').getContext('2d'), $ = i => document.getElementById(i);
let sd = 77; const rr = () => ((sd = (sd*48271) % 2147483647)/2147483647);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// ---------- ground (placeholder painted in code, 16 px per metre) ----------
const GX = -62, GY = -215, GWm = 124, GHm = 330, PPM = 16, ground = mk(GWm*PPM, GHm*PPM), g = ground.getContext('2d');
(() => {
  g.fillStyle = '#46552f'; g.fillRect(0, 0, ground.width, ground.height); g.scale(PPM, PPM); g.translate(-GX, -GY);
  const path = (o) => { g.beginPath(); for (let y = GY; y <= GY+GHm; y += 2) g.lineTo(cx(y)-hw(y)-o + Math.sin(y*.7)*.5, y); for (let y = GY+GHm; y >= GY; y -= 2) g.lineTo(cx(y)+hw(y)+o + Math.sin(y*.9+2)*.5, y); g.closePath(); };
  path(2.2); g.fillStyle = '#3a3a22'; g.fill(); path(.9); g.fillStyle = '#6b4a30'; g.fill();
  g.save(); path(.9); g.clip();
  for (let i = 0; i < 9000; i++) { const x = GX + rr()*GWm, y = GY + rr()*GHm, r = .2 + rr()*rr()*2.6, neck = ss(-60, -20, y); g.globalAlpha = .10 + rr()*.16; g.fillStyle = rr() < .30 + .35*(1-neck) ? '#5c6a34' : rr() < .5 ? '#8a6240' : '#4a3120'; g.beginPath(); g.ellipse(x, y, r, r*(.35+rr()*.5), rr()*3, 0, 7); g.fill(); }
  g.globalAlpha = 1; for (let i = 0; i < 420; i++) { const y = GY + rr()*GHm, x = cx(y) + (rr()*2-1)*hw(y), r = .12 + rr()*.4; g.fillStyle = '#2b241b88'; g.beginPath(); g.ellipse(x+.1, y+.14, r, r*.8, 0, 0, 7); g.fill(); g.fillStyle = ['#7d7668','#6a6458','#8d8575'][rr()*3|0]; g.beginPath(); g.ellipse(x, y, r, r*.75, rr()*3, 0, 7); g.fill(); }
  g.globalAlpha = .30; for (let i = 0; i < 90; i++) { const y = -60 + rr()*150, x = cx(y) + (rr()*2-1)*hw(y)*.9; g.fillStyle = '#a9b2a8'; g.beginPath(); g.ellipse(x, y, .3+rr()*1.1, .15+rr()*.35, rr(), 0, 7); g.fill(); }
  g.restore(); g.globalAlpha = 1;
  // banks: rock edge, then monsoon forest
  for (let y = GY; y < GY+GHm; y += .55) for (const s of [-1, 1]) { const x = cx(y) + s*(hw(y) + .9 + rr()*1.5), r = .4 + rr()*.9; g.fillStyle = '#1c1a12aa'; g.beginPath(); g.ellipse(x+.3, y+.4, r*1.1, r, 0, 0, 7); g.fill(); g.fillStyle = ['#5d584a','#6d6757','#4d4a3c'][rr()*3|0]; g.beginPath(); for (let a = 0; a < 6; a++) { const q = r*(.7+rr()*.4); g.lineTo(x + Math.cos(a*1.05)*q, y + Math.sin(a*1.05)*q*.85); } g.fill(); g.fillStyle = '#8f8873aa'; g.beginPath(); g.ellipse(x-r*.25, y-r*.25, r*.45, r*.3, 0, 0, 7); g.fill(); }
  const tr = []; for (let i = 0; i < 9000; i++) { const x = GX + rr()*GWm, y = GY + rr()*GHm, o = Math.abs(x - cx(y)) - hw(y); if (o > 3.2) tr.push([x, y, 1.3 + rr()*2.1]); } tr.sort((a, b) => a[1]-b[1]);
  for (const [x, y, r] of tr) { g.fillStyle = '#0d140a66'; g.beginPath(); g.arc(x+.7, y+.9, r, 0, 7); g.fill(); const h = 78 + rr()*34, l = 15 + rr()*9; g.fillStyle = `hsl(${h} 38% ${l}%)`; for (let a = 0; a < 7; a++) { g.beginPath(); g.arc(x + Math.cos(a*.9)*r*.5, y + Math.sin(a*.9)*r*.5, r*.55, 0, 7); g.fill(); } g.fillStyle = `hsl(${h-6} 42% ${l+9}%)`; for (let a = 0; a < 9; a++) { const q = rr()*6.3, d = rr()*r*.6; g.beginPath(); g.arc(x - r*.18 + Math.cos(q)*d, y - r*.22 + Math.sin(q)*d, r*(.1+rr()*.16), 0, 7); g.fill(); } }
})();
// ---------- sprites, facing up, unit = metre; 4 sizes so small men do not shimmer ----------
const SZ = [128, 64, 32, 16], EXT = {0: 2.2, 1: 2.2, 2: 3.6, 3: 2.2};
const M_T = ['#f2e6cf','#e8842a','#f7f1e2','#d9651d'], M_B = ['#efe3cc','#d9c6a2','#e9d8b8','#c98a4b'], F_T = ['#2d3540','#3b3f45','#23303a','#454038'], F_B = ['#39454f','#2c3a35','#4a4d50','#33302e'], HO = ['#7a4c2c','#54392a','#9a6a40','#8b8378'];
function man(c, T, B, enemy, dead, step) {
  if (!dead) { c.fillStyle = '#0006'; c.beginPath(); c.ellipse(.2, .26, .42, .3, .3, 0, 7); c.fill(); }
  c.fillStyle = '#5b3a24'; if (dead) { c.fillRect(-.2, .1, .15, .75); c.fillRect(.06, .1, .15, .68); } else { c.fillRect(-.2, step ? -.32 : .05, .15, .3); c.fillRect(.06, step ? .05 : -.32, .15, .3); }
  c.fillStyle = B; c.beginPath(); c.ellipse(0, 0, .4, dead ? .42 : .24, 0, 0, 7); c.fill(); c.strokeStyle = '#0005'; c.lineWidth = .04; c.stroke();
  if (!dead) { c.strokeStyle = '#6b4428'; c.lineWidth = .13; c.beginPath(); c.moveTo(.32, 0); c.lineTo(.4, -.34); c.stroke();
    c.strokeStyle = enemy ? '#b9c0c4' : '#e6ebec'; c.lineWidth = .06; c.beginPath(); c.moveTo(.4, -.34); if (enemy) c.lineTo(.42, -1.02); else c.quadraticCurveTo(.5, -.7, .3, -.98); c.stroke(); }
  c.fillStyle = enemy ? '#1f262c' : '#3a2416'; c.beginPath(); c.arc(-.36, dead ? .3 : -.22, .25, 0, 7); c.fill(); c.strokeStyle = enemy ? '#7f8a90' : '#c8963c'; c.lineWidth = .05; c.stroke(); c.fillStyle = enemy ? '#8b969c' : '#e0b45a'; c.beginPath(); c.arc(-.36, dead ? .3 : -.22, .07, 0, 7); c.fill();
  c.fillStyle = T; const hy = dead ? -.42 : -.04; c.beginPath(); c.arc(0, hy, .2, 0, 7); c.fill(); c.strokeStyle = '#0006'; c.lineWidth = .035; c.stroke(); c.fillStyle = '#fff5'; c.beginPath(); c.arc(-.06, hy-.06, .08, 0, 7); c.fill();
}
function horse(c, v, dead, step) {
  if (!dead) { c.fillStyle = '#0006'; c.beginPath(); c.ellipse(.3, .3, .55, 1.15, 0, 0, 7); c.fill(); }
  c.fillStyle = HO[v]; const l = step ? .12 : -.12; for (const [x, y, q] of [[-.3,-.75,l],[.22,-.75,-l],[-.3,.65,-l],[.22,.65,l]]) c.fillRect(x + (dead ? (x < 0 ? -.3 : .3) : 0), y+q, .13, .4);
  c.beginPath(); c.ellipse(0, 0, .37, 1.02, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-.2, -.8); c.lineTo(-.13, -1.5); c.lineTo(.13, -1.5); c.lineTo(.2, -.8); c.fill(); c.strokeStyle = '#120c08'; c.lineWidth = .08; c.beginPath(); c.moveTo(0, -1.35); c.lineTo(0, -.6); c.moveTo(0, .95); c.lineTo(.05, 1.45); c.stroke();
  c.fillStyle = ['#5a2f2a','#2f4438','#38424d','#5b4a2c'][v]; c.fillRect(-.36, -.25, .72, .6); if (!dead) man(c, F_T[v], F_B[v], true, false, 0);
}
const spr = {}; for (const ty of [0, 1, 2, 3]) for (let v = 0; v < 4; v++) for (const st of [0, 1, 2]) { const L = []; for (const z of SZ) { const c = mk(z, z), k = c.getContext('2d'); k.scale(z/EXT[ty], z/EXT[ty]); k.translate(EXT[ty]/2, EXT[ty]/2); if (st === 2) k.filter = ty === 2 ? 'brightness(.95) saturate(.6)' : 'brightness(.66) saturate(.6)'; if (ty === 2) horse(k, v, st === 2, st); else man(k, ty === 3 ? F_T[v] : M_T[v], ty === 3 ? F_B[v] : M_B[v], ty === 3, st === 2, st); L.push(c); } spr[ty+'_'+v+'_'+st] = L; }
// ---------- timeline ----------
const PH = [[0,'300 विरुद्ध 3,000','आधी 0 काय होणार?'],[4,'रात्रभर पाठलाग','पन्हाळा ते विशाळगड, भर पावसात'],[11,'निम्मे पुढे, निम्मे इथेच','सुमारे 600 मावळे, दोन वाटा'],[18,'पहिला हल्ला','वाट अरुंद, घोडदळ अडलं'],[25,'दुसरा हल्ला','ओली चढण, वर मावळे'],[31,'तिसरा हल्ला','रांग वाकते, तुटत नाही'],[37,'विशाळगडावर तोफ','आधार: 91 कलमी बखर'],[43,'रांग तुटते','बाजीप्रभू पडले'],[50,'आधी 0 झालं ते अंतर','शिवाजी महाराज विशाळगडावर सुखरूप']];
const CAM = [[0,-13,72],[4,-30,104],[11,24,58],[14,20,54],[18,-14,50],[21,-5,32],[25,-4,34],[28,-1,27],[31,-3,30],[36,3,20],[38,2,28],[43,-2,38],[47,4,30],[50,6,40],[55,-10,92]];
const KMK = [[11.5,13],[18,11],[25,7],[31,4],[37,.4],[39,0]];
const key = (K, t, j) => { if (t <= K[0][0]) return K[0][j]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i-1], b = K[i]; return a[j] + (b[j]-a[j])*(K === KMK ? (t-a[0])/(b[0]-a[0]) : ss(a[0], b[0], t)); } return K[K.length-1][j]; };
const fmt = n => n.toLocaleString('en-IN'), rain = Array.from({length: 260}, () => [rr(), rr(), .5+rr()*.5]);
window.seek = t => {
  const ts = t < 11 ? 17.2 + .6*Math.min(t, 4)/4 : t, {f, k} = SIM.state(ts), N = SIM.N, o = f*N, px = SIM.PX, py = SIM.PY, pa = SIM.PA;
  const cy = key(CAM, t, 1), vw = key(CAM, t, 2), S = W/vw, ox = cx(cy)*.8, X = x => W/2 + (x-ox)*S, Y = y => CY + (y-cy)*S;
  C.setTransform(1,0,0,1,0,0); C.fillStyle = '#26301c'; C.fillRect(0, 0, W, H); C.imageSmoothingQuality = 'high'; C.drawImage(ground, X(GX), Y(GY), GWm*S, GHm*S);
  let baji = null;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) {
    const dead = SIM.death[i] <= ts; if (dead === (pass === 1)) continue;
    let x = px[o+i] + (px[o+N+i]-px[o+i])*k, y = py[o+i] + (py[o+N+i]-py[o+i])*k; const sx = X(x), sy = Y(y); if (sx < -90 || sx > W+90 || sy < -90 || sy > H+90) continue;
    const ty = SIM.type[i], a0 = pa[o+i]; let a = a0 + (pa[o+N+i]-a0)*k, st = 0; const v = Math.hypot(px[o+N+i]-px[o+i], py[o+N+i]-py[o+i])*10;
    if (dead) { st = 2; a = a0 + (i*2.4 % 6.28)*ss(0, .4, ts-SIM.death[i]); }
    else { if (v > .7) st = ((ts*(ty === 2 ? 5 : 6) + i*.37) | 0) & 1;
      const near = Math.abs(SIM.front(x, ts) - y); if (ty !== 1 && near < 2.6 && ts > 18.6 && (ts < 37.4 || ts > 43.5)) { const q = Math.sin(ts*9 + i*1.7); a += q*.28; y += (ty === 0 ? -1 : 1)*Math.max(0, q)*.22; } else a += Math.sin(ts*1.6 + i)*.06; }
    let al = dead ? (ty === 2 ? .62 : .8) : 1; if (ty === 0 && !dead) al = 1 - ss(1, 4.5, Math.abs(x-cx(y)) - hw(y)); if (al <= 0) continue; if (i === SIM.BAJI) baji = [sx, Y(y), dead];
    const size = EXT[ty]*S*(ty === 2 ? 1 : 1.12), lv = size > 64 ? 0 : size > 32 ? 1 : size > 16 ? 2 : 3, im = spr[ty+'_'+SIM.variant[i]+'_'+st][lv], c = Math.cos(a), s = Math.sin(a);
    C.globalAlpha = al; C.setTransform(c, s, -s, c, X(x), Y(y)); C.drawImage(im, -size/2, -size/2, size, size);
  }
  C.setTransform(1,0,0,1,0,0); C.globalAlpha = 1;
  // palanquin leaves with the first half
  { const y = 58 + 7.5*Math.max(0, ts-12.8) , sx = X(cx(y)), sy = Y(y); if (t >= 11 && sy < H+80) { C.save(); C.translate(sx, sy); C.scale(S, S); C.fillStyle = '#0006'; C.fillRect(-.6, -1, 1.7, 2.6); C.strokeStyle = '#7a4a22'; C.lineWidth = .14; C.beginPath(); C.moveTo(0, -2.6); C.lineTo(0, 2.6); C.stroke(); C.fillStyle = '#b3301f'; C.fillRect(-.75, -1.2, 1.5, 2.4); C.strokeStyle = '#e8b84a'; C.lineWidth = .12; C.strokeRect(-.75, -1.2, 1.5, 2.4); C.restore(); } }
  // rain, mist, grade
  C.strokeStyle = '#dfe8ee'; C.lineWidth = 2; for (const [a, b, z] of rain) { const y = ((b + t*1.9*z) % 1)*(H+200) - 100, x = a*(W+200) - 100 - (y*.08); C.globalAlpha = .10 + .14*z; C.beginPath(); C.moveTo(x, y); C.lineTo(x-7*z, y+64*z); C.stroke(); } C.globalAlpha = 1;
  for (let i = 0; i < 4; i++) { const x = ((i*.31 + t*.012) % 1.4 - .2)*W, y = 620 + i*230, q = C.createRadialGradient(x, y, 0, x, y, 420); q.addColorStop(0, '#d5dfdc2e'); q.addColorStop(1, '#d5dfdc00'); C.fillStyle = q; C.fillRect(0, 0, W, H); }
  let q = C.createLinearGradient(0, 0, 0, 640); q.addColorStop(0, '#12140f'); q.addColorStop(.74, '#12140ff2'); q.addColorStop(1, '#12140f00'); C.fillStyle = q; C.fillRect(0, 0, W, 640); q = C.createLinearGradient(0, 1300, 0, H); q.addColorStop(0, '#12140f00'); q.addColorStop(.26, '#12140fee'); q.addColorStop(1, '#12140f'); C.fillStyle = q; C.fillRect(0, 1300, W, 620);
  if (baji && t >= 13 && t < 47.5) { const [x, y, d] = baji; C.globalAlpha = d ? 1 - ss(46.4, 47.5, t) : ss(13, 13.6, t); C.strokeStyle = '#ffd84a'; C.lineWidth = 4; C.beginPath(); C.arc(x, y, 24, 0, 7); C.moveTo(x-17, y+17); C.lineTo(x-90, y+84); C.lineTo(x-120, y+84); C.stroke(); C.font = '600 36px Mk'; const w = C.measureText('बाजीप्रभू देशपांडे').width, L = Math.max(24, x-140-w); C.fillStyle = '#12140fe6'; C.fillRect(L-14, y+54, w+34, 60); C.fillStyle = '#ffd84a'; C.fillRect(L-14, y+54, 6, 60); C.fillText('बाजीप्रभू देशपांडे', L+4, y+96); C.globalAlpha = 1; }
  // HUD: both counters come from the same men that are drawn
  const m = SIM.CM[f], e = SIM.CF[f], km = key(KMK, t, 1), p = PH.filter(q => q[0] <= t).length-1; $('m').textContent = fmt(m); $('f').textContent = fmt(e); $('mb').style.width = m/3+'%'; $('fb').style.width = e/30+'%';
  $('k').textContent = km > .05 ? '~' + (km >= 1 ? Math.ceil(km) : km.toFixed(1)) + ' किमी' : '0 किमी'; $('ph').textContent = `0${p+1} / 09`; $('ti').textContent = PH[p][1]; $('su').textContent = PH[p][2];
  $('rec').textContent = 'REC 00:' + String(t|0).padStart(2, '0') + ':' + String((t%1)*30|0).padStart(2, '0');
  return [m, e];
};
window.SFX = []; document.fonts.load('600 36px Mk', 'बा').then(() => document.fonts.load('800 36px Mk', 'बा')).then(() => { seek(0); window.READY = true; });
