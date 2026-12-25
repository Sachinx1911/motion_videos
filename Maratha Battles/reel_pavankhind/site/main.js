const {clamp, ss, cx, hw} = SIM, W = 1080, H = 1920, CY = 945, C = document.getElementById('c').getContext('2d'), $ = i => document.getElementById(i);
let sd = 77; const rr = () => ((sd = (sd*48271) % 2147483647)/2147483647);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// ---------- pictures (Flow stills, terrain relief) ----------
const IMG = {}, load = (k, src) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = () => r(); i.src = 'a/' + src; });
// ---------- ground: photo textures laid on the exact path of the simulation, 20 px per metre ----------
const GX = -66, GY = -190, GWm = 132, GHm = 290, PPM = 20; let ground, forestTile, forestM = 46;
const mirror = (im, z) => { const c = mk(z*2, z*2), k = c.getContext('2d'); for (const [a, b] of [[0,0],[1,0],[0,1],[1,1]]) { k.setTransform(a ? -1 : 1, 0, 0, b ? -1 : 1, a ? z*2 : 0, b ? z*2 : 0); k.drawImage(im, 0, 0, z, z); } return c; };
function buildGround() {
  const mud = mirror(IMG.mud, 25*PPM); forestTile = mirror(IMG.forest, forestM*PPM);
  ground = mk(GWm*PPM, GHm*PPM); const g = ground.getContext('2d'); g.scale(PPM, PPM); g.translate(-GX, -GY);
  const tile = (k, c, m) => { for (let x = Math.floor(GX/m)*m; x < GX+GWm; x += m) for (let y = Math.floor(GY/m)*m; y < GY+GHm; y += m) k.drawImage(c, x, y, m, m); };
  tile(g, mud, 50); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#a89a86'; g.fillRect(GX, GY, GWm, GHm); g.globalCompositeOperation = 'saturation'; g.globalAlpha = .38; g.fillStyle = '#808080'; g.fillRect(GX, GY, GWm, GHm); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  // worn, wetter middle of the path
  for (let y = GY; y < GY+GHm; y += 1.3) { const w = hw(y), x = cx(y) + (rr()-.5)*w*.9, q = g.createRadialGradient(x, y, 0, x, y, w*.8); q.addColorStop(0, '#2a130822'); q.addColorStop(1, '#2a130800'); g.fillStyle = q; g.fillRect(x-w, y-w, w*2, w*2); }
  // rocks along both edges
  for (let y = GY; y < GY+GHm; y += .8) for (const s of [-1, 1]) { const x = cx(y) + s*(hw(y) + 1 + rr()*1.6), z = 1.1 + rr()*rr()*3, im = IMG['rock' + (rr()*12|0)]; if (!im) continue; g.save(); g.translate(x+.25, y+.35); g.fillStyle = '#0007'; g.beginPath(); g.ellipse(0, 0, z*.5, z*.42, 0, 0, 7); g.fill(); g.translate(-.25, -.35); g.rotate(rr()*6.3); g.drawImage(im, -z/2, -z/2, z, z); g.restore(); }
  // forest: edge made of round crowns, soft shadow falls on the path
  const f = mk(ground.width, ground.height), k = f.getContext('2d'); k.scale(PPM, PPM); k.translate(-GX, -GY); k.fillStyle = '#000'; k.beginPath();
  for (let y = GY-3; y < GY+GHm+3; y += .9) for (const s of [-1, 1]) { const r = 1.5 + rr()*2.2, x = cx(y) + s*(hw(y) + 2.6 + r + rr()*1.2); k.moveTo(x+r, y); k.arc(x, y, r, 0, 7); k.rect(s < 0 ? GX-2 : x, y-1, s < 0 ? x-GX+2 : GX+GWm-x+2, 2); } k.fill();
  k.globalCompositeOperation = 'source-in'; const ft = mk(ground.width, ground.height), q = ft.getContext('2d'); q.scale(PPM, PPM); q.translate(-GX, -GY); tile(q, forestTile, forestM*2); k.setTransform(1,0,0,1,0,0); k.drawImage(ft, 0, 0);
  g.setTransform(1,0,0,1,0,0); g.shadowColor = '#000c'; g.shadowBlur = 1.6*PPM; g.shadowOffsetX = .7*PPM; g.shadowOffsetY = 1.1*PPM; g.drawImage(f, 0, 0); g.shadowColor = 'transparent';
}
// ---------- sprites, facing up, unit = metre; 4 sizes so small men do not shimmer ----------
const SZ = [128, 64, 32, 16], EXT = {0: 2, 1: 2, 2: 3.3, 3: 2};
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
const spr = {}, levels = (ty, paint) => SZ.map(z => { const c = mk(z, z), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; paint(k, z); return c; });
let shadowM, shadowH; const FG = [.42, .455];
function buildSprites() {
  const sil = (rx, ry) => { const c = mk(64, 64), k = c.getContext('2d'); k.filter = 'blur(3px)'; k.fillStyle = '#000'; k.beginPath(); k.ellipse(32, 32, rx, ry, 0, 0, 7); k.fill(); return c; }; shadowM = sil(12, 10); shadowH = sil(8, 22);
  const vec = (ty, v, dead) => levels(ty, (k, z) => { k.scale(z/EXT[ty], z/EXT[ty]); k.translate(EXT[ty]/2, EXT[ty]/2); if (dead) k.filter = ty === 2 ? 'brightness(.62) saturate(.7)' : 'brightness(.52) saturate(.75) sepia(.35)'; if (ty === 2) horse(k, v, dead, 0); else man(k, ty === 3 ? F_T[v] : M_T[v], ty === 3 ? F_B[v] : M_B[v], ty === 3, dead, 0); });
  const photo = (ty, im, flt) => levels(ty, (k, z) => { let c = im, s = im.width; while (s/2 > z*1.3) { const n = mk(s/2, s/2), q = n.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, s/2, s/2); c = n; s /= 2; } if (flt) k.filter = flt; k.drawImage(c, 0, 0, z, z); });
  for (const [ty, p, n] of [[0,'m',8],[2,'h',4],[3,'e',8]]) { const L = []; for (let i = 0; i < n; i++) if (IMG[p+i]) { const S4 = photo(ty, IMG[p+i]); if (ty === 0 && i % 2 === 0) S4.forEach((c, q) => { if (q < 1) return; const k = c.getContext('2d'), z = c.width; k.globalAlpha = [0,.35,.85,1][q]; k.fillStyle = '#ff8a1c'; k.beginPath(); k.arc(z*.509, z*.547, z*[0,.075,.105,.14][q], 0, 7); k.fill(); }); L.push(S4); } spr[ty+'_l'] = L.length ? L : [0,1,2,3].map(v => vec(ty, v, false)); const D = []; for (let i = 0; i < 4; i++) if (IMG['f'+p+i]) D.push(photo(ty, IMG['f'+p+i], 'brightness(.74) saturate(.8)')); spr[ty+'_d'] = D.length ? D : [0,1,2,3].map(v => vec(ty, v, true)); }
  spr['1_l'] = spr['0_l']; spr['1_d'] = spr['0_d'];
}
// ---------- timeline ----------
// Voice times are real seconds. WARP maps real time to the simulation's own clock (sim.js, CAM, KMK, map keys use that clock).
const DUR = 59.5, WARP = [[0,0],[7.1,4.75],[14.35,10.55],[15.3,11.4],[16.9,12],[22.4,18],[39.4,37],[41.9,39.5],[47.3,42.35],[48,43],[51.5,46.47],[54.6,50],[59.5,55]];
const warp = r => { if (r <= 0) return 0; for (let i = 1; i < WARP.length; i++) if (r <= WARP[i][0]) { const a = WARP[i-1], b = WARP[i]; return a[1] + (b[1]-a[1])*(r-a[0])/(b[0]-a[0]); } return 55; };
// [real start, number, title, line under it]
const PH = [[0,1,'300 विरुद्ध 3,000','आधी 0 काय होणार?'],[7.1,2,'रात्रभर पाठलाग','पन्हाळा ते विशाळगड, भर पावसात'],[14.6,3,'निम्मे पुढे, निम्मे इथेच','सुमारे 600 मावळे, दोन वाटा'],[22.4,4,'पहिला हल्ला','वाट अरुंद, घोडदळ अडलं'],[28.7,5,'दुसरा हल्ला','ओली चढण, वर मावळे'],[34,6,'तिसरा हल्ला','रांग वाकते, तुटत नाही'],[39.9,7,'आणि मग...','विशाळगडाच्या दिशेनं'],[42.4,7,'विशाळगडावर तोफ','आधार: 91 कलमी बखर'],[48,8,'रांग तुटते','मागून नवं पायदळ आलं'],[52,8,'रांग तुटते','बाजीप्रभू पडले'],[54.5,9,'आधी 0 झालं ते अंतर','शिवाजी महाराज विशाळगडावर सुखरूप']];
const CAM = [[0,-13,72],[3.9,-30,104],[4.9,-20,300],[10.4,-10,260],[11.4,31,90],[13.6,34,84],[15.4,16,58],[18,-14,50],[21,-5,32],[25,-4,34],[28,-1,27],[31,-2,30],[36,5.5,21],[37.2,5.5,23],[38,0,230],[42.3,0,200],[43.2,-2,38],[47,4,30],[50,6,40],[55,-10,92]];
const KMK = [[11.5,13],[18,11],[25,7],[31,4],[37,.8],[39.3,0]], BOOM = [42.4, 43.1, 45.35], GUN = [1, .8, .55];   // BOOM in real seconds
const key = (K, t, j) => { if (t <= K[0][0]) return K[0][j]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i-1], b = K[i]; return a[j] + (b[j]-a[j])*(K === KMK ? (t-a[0])/(b[0]-a[0]) : ss(a[0], b[0], t)); } return K[K.length-1][j]; };
const keyLog = (K, t, j) => { if (t <= K[0][0]) return K[0][j]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i-1], b = K[i]; return a[j]*Math.pow(b[j]/a[j], ss(a[0], b[0], t)); } return K[K.length-1][j]; };
const fmt = n => n.toLocaleString('en-IN'), rain = Array.from({length: 260}, () => [rr(), rr(), .5+rr()*.5]);
const win = (a, b, c, d, t) => ss(a, b, t)*(1 - ss(c, d, t));

function drawPass(t, ts) {
  const {f, k} = SIM.state(ts), N = SIM.N, o = f*N, px = SIM.PX, py = SIM.PY, pa = SIM.PA;
  const cy = key(CAM, t, 1), vw = keyLog(CAM, t, 2), S = W/vw, ox = cx(cy)*.8, X = x => W/2 + (x-ox)*S, Y = y => CY + (y-cy)*S;
  C.setTransform(1,0,0,1,0,0); C.imageSmoothingQuality = 'high'; const M = forestM*2;
  if (vw > 125) for (let x = Math.floor((ox-vw/2)/M)*M; x < ox+vw/2; x += M) for (let y = Math.floor((cy-vw)/M)*M; y < cy+vw; y += M) C.drawImage(forestTile, X(x), Y(y), M*S+1, M*S+1);
  C.drawImage(ground, X(GX), Y(GY), GWm*S, GHm*S);
  const tags = {};
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) {
    const dead = SIM.death[i] <= ts; if (dead === (pass === 1)) continue;
    let x = px[o+i] + (px[o+N+i]-px[o+i])*k, y = py[o+i] + (py[o+N+i]-py[o+i])*k; const sx = X(x), sy = Y(y); if (sx < -90 || sx > W+90 || sy < 300 || sy > 1640) continue;
    const ty = SIM.type[i], a0 = pa[o+i]; let a = a0 + (pa[o+N+i]-a0)*k, st = 0; const v = Math.hypot(px[o+N+i]-px[o+i], py[o+N+i]-py[o+i])*10;
    if (dead) { st = 2; a = a0 + (i*2.4 % 6.28 - 3.14)*ss(0, .35, ts-SIM.death[i]); }
    else { if (v > .7) { st = ((ts*(ty === 2 ? 5 : 6) + i*.37) | 0) & 1; a += Math.sin(ts*12 + i*2)*.05; }
      const near = Math.abs(SIM.front(x, ts) - y); if (ty !== 1 && near < 2.6 && ts > 18.6 && (ts < 37.4 || ts > 43.5)) { const q = Math.sin(ts*9 + i*1.7); a += q*.28; y += (ty === 0 ? -1 : 1)*Math.max(0, q)*.22; } else a += Math.sin(ts*1.6 + i)*.06; }
    let al = dead ? .9 : 1; if (ty === 0 && !dead) al = 1 - ss(1, 4.5, Math.abs(x-cx(y)) - hw(y)); if (al <= 0) continue; if (i === SIM.BAJI) tags.b = [sx, Y(y), dead]; if (i === SIM.MASUD) tags.m = [sx, Y(y)];
    const size = EXT[ty]*S*(ty === 2 ? (dead ? .85 : 1.06) : dead ? .95 : 1.16), lv = size > 64 ? 0 : size > 32 ? 1 : size > 16 ? 2 : 3, set = spr[ty+'_'+(st === 2 ? 'd' : 'l')], im = set[i === SIM.BAJI && st !== 2 ? 0 : ty < 2 && set.length === 4 && st !== 2 ? [0,2,1,0,2,3,2,0][i*7 % 8] : i % set.length][lv], c = Math.cos(a), s = Math.sin(a);
    if (st !== 2 && size > 14) { C.globalAlpha = al*.42; C.setTransform(c, s, -s, c, X(x)+.24*S, Y(y)+.3*S); const sh = ty === 2 ? shadowH : shadowM; C.drawImage(sh, -size/2, -size/2, size, size); }
    C.globalAlpha = al; C.setTransform(c, s, -s, c, X(x), Y(y)); C.drawImage(im, -size/2, -size/2, size, size);
  }
  if (tags.m && ts > 23.4) { const z = EXT[2]*S*1.2; C.setTransform(-1,0,0,-1,tags.m[0],tags.m[1]); C.globalAlpha = 1; C.drawImage(spr['2_l'][2 % spr['2_l'].length][0], -z/2, -z/2, z, z); }
  C.setTransform(1,0,0,1,0,0); C.globalAlpha = 1;
  { const y = 58 + 7.5*Math.max(0, ts-12.8), sx = X(cx(y)), sy = Y(y); if (t >= 10.4 && t < 20 && sy < H+80) { tags.p = [sx, sy]; C.save(); C.translate(sx, sy); C.scale(S, S); C.fillStyle = '#0006'; C.fillRect(-.6, -1, 1.7, 2.6); C.strokeStyle = '#7a4a22'; C.lineWidth = .14; C.beginPath(); C.moveTo(0, -2.6); C.lineTo(0, 2.6); C.stroke(); C.fillStyle = '#8f2a1d'; C.fillRect(-.75, -1.2, 1.5, 2.4); C.fillStyle = '#b5402c'; C.fillRect(-.1, -1.2, .2, 2.4); C.strokeStyle = '#d9a945'; C.lineWidth = .1; C.strokeRect(-.75, -1.2, 1.5, 2.4); C.restore(); } }
  // dust and breath at the contact line
  const hot = ts > 19.5 ? win(20, 22, 37, 38, ts) + win(43.5, 45, 50, 52, ts) : 0; if (hot > .02) for (let i = 0; i < 9; i++) { const u = (i+.5)/9*2-1, y = SIM.front(cx(0)+u*6, ts), x = cx(y) + u*6, r = (2.2 + Math.sin(ts*1.3+i*2)*.7)*S, q = C.createRadialGradient(X(x), Y(y)-.6*S, 0, X(x), Y(y)-.6*S, r); q.addColorStop(0, `rgba(196,170,140,${.13*hot})`); q.addColorStop(1, 'rgba(196,170,140,0)'); C.fillStyle = q; C.fillRect(X(x)-r, Y(y)-r-.6*S, 2*r, 2*r); }
  return tags;
}
// ---------- relief map, east up. Points are pixels of relief_night.jpg ----------
const RT = {panhala: [2133,736], masai: [2095,1084], karpe: [1914,1691], pate: [1535,2050], pandhar: [1712,2250], pass: [1643,2468], gaja: [1581,2596], vishal: [1541,2863]};
const ROUTE = [RT.panhala, RT.masai, [2040,1400], [1943,1708], [1840,2050], RT.pandhar, RT.pass], ROUTE2 = [RT.pass, RT.gaja, [1572,2740], RT.vishal];
const spline = P => { const o = []; for (let i = 0; i < P.length-1; i++) { const a = P[Math.max(0,i-1)], b = P[i], c = P[i+1], d = P[Math.min(P.length-1,i+2)]; for (let q = 0; q < 24; q++) { const u = q/24, f = j => .5*(2*b[j] + (c[j]-a[j])*u + (2*a[j]-5*b[j]+4*c[j]-d[j])*u*u + (3*b[j]-a[j]-3*c[j]+d[j])*u*u*u); o.push([f(0), f(1)]); } } o.push(P[P.length-1]); return o; };
const R1 = spline(ROUTE), R2 = spline(ROUTE2), on = (R, u) => { u = clamp(u, 0, 1)*(R.length-1); const i = Math.min(R.length-2, u|0), q = u-i; return [R[i][0]+(R[i+1][0]-R[i][0])*q, R[i][1]+(R[i+1][1]-R[i][1])*q]; };
const glow = (x, y, r, col, a) => { const q = C.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col + Math.round(clamp(a,0,1)*255).toString(16).padStart(2,'0')); q.addColorStop(1, col + '00'); C.fillStyle = q; C.fillRect(x-r, y-r, r*2, r*2); };
const label = (s, x, y, side) => { C.font = '800 44px Mk'; const w = C.measureText(s).width; C.fillStyle = '#0d141ad9'; const L = side < 0 ? x-w-46 : x+22; C.fillRect(L, y-32, w+26, 62); C.fillStyle = '#fff'; C.fillText(s, L+13, y+14); };
function drawMapNight(t) {
  const z = .315*Math.pow(9, 1 - win(4.5, 6, 9.6, 10.8, t)), hold = win(4.5, 6, 9.6, 10.8, t), ax = W/2 + (331-W/2 + 0)*0, px = W/2 + ((RT.pass[0]-1837)*.315)*hold, py = CY + (1145 - CY)*hold;   // the pass stays under the lens while zooming
  const X = x => px + (x-RT.pass[0])*z, Y = y => py + (y-RT.pass[1])*z; C.setTransform(1,0,0,1,0,0); C.fillStyle = '#0a141e'; C.fillRect(0, 0, W, H); C.drawImage(IMG.night, X(0), Y(0), 3700*z, 3800*z);
  const u = ss(5.4, 9.9, t)*.5 + clamp((t-5.4)/4.5, 0, 1)*.5, lag = .20 - .155*ss(6.4, 9.8, t), e = Math.max(0, u-lag);
  C.setLineDash([3, 11]); C.lineCap = 'round'; C.lineWidth = 6; C.strokeStyle = '#ffffff70'; C.beginPath(); R2.forEach((p, i) => C[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); C.stroke(); C.setLineDash([]);
  C.lineWidth = 7; C.strokeStyle = '#ffb648'; C.beginPath(); for (let i = 0; i <= 80; i++) { const p = on(R1, u*i/80); C[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); } C.stroke();
  C.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 34; i++) { const a = i/34*6.283, x = X(RT.panhala[0] + Math.cos(a)*(120+18*Math.sin(i*5))), y = Y(RT.panhala[1] + Math.sin(a)*(82+14*Math.cos(i*3))); glow(x, y, 11, '#ff7a2a', (.55 + .3*Math.sin(t*7+i*2))*hold); }
  if (t > 6.2) for (let i = 0; i < 60; i++) { const v = e - i*.0034; if (v < 0) continue; const p = on(R1, v), x = X(p[0]) + Math.sin(i*7.3)*10, y = Y(p[1]) + Math.cos(i*4.1)*9; C.globalCompositeOperation = 'source-over'; glow(x, y, 13, '#d8380a', .55 + .2*Math.sin(t*9+i*1.9)); C.fillStyle = '#ff9a3c'; C.beginPath(); C.arc(x, y, 2.6, 0, 7); C.fill(); C.globalCompositeOperation = 'lighter'; }
  { const p = on(R1, u); glow(X(p[0]), Y(p[1]), 34, '#ffd27a', .7); } C.globalCompositeOperation = 'source-over';
  { const p = on(R1, u); C.fillStyle = '#fff'; C.beginPath(); C.arc(X(p[0]), Y(p[1]), 9, 0, 7); C.fill(); }
  C.globalAlpha = win(5.2, 5.8, 9.5, 9.9, t); for (const [q, s, d] of [[RT.panhala, 'पन्हाळा', 1], [RT.vishal, 'विशाळगड', 1]]) { const x = X(q[0]), y = Y(q[1]); C.strokeStyle = '#ffe04a'; C.lineWidth = 5; C.beginPath(); C.arc(x, y, 13, 0, 7); C.stroke(); label(s, x + (s === 'पन्हाळा' ? 34 : 4), y, d); }
  C.font = '600 34px Mk'; C.fillStyle = '#0d141ab0'; C.fillRect(72, 1206, 330, 112); C.fillStyle = '#fff'; C.beginPath(); C.arc(100, 1236, 9, 0, 7); C.fill(); C.fillText('शिवाजी महाराज', 124, 1248); C.fillStyle = '#ff7a2a'; C.beginPath(); C.arc(100, 1288, 9, 0, 7); C.fill(); C.fillText('पाठलाग', 124, 1300); C.globalAlpha = 1;
}
function drawMapDay(t) {
  const u = ss(37.9, 39.5, t), p = on(R2, u), z = .8*Math.pow(1.9, ss(38.9, 39.7, t)), X = x => W/2 + (x-p[0])*z, Y = y => CY + (y-p[1])*z;
  C.drawImage(IMG.day, X(0), Y(0), 3700*z, 3800*z); C.lineCap = 'round'; C.lineWidth = 9; C.strokeStyle = '#ffb648'; C.setLineDash([2, 16]); C.beginPath(); R2.forEach((q, i) => C[i ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1]))); C.stroke(); C.setLineDash([]);
  C.fillStyle = '#fff'; C.beginPath(); C.arc(W/2, CY, 13, 0, 7); C.fill(); C.strokeStyle = '#ff9a1f'; C.lineWidth = 6; C.stroke();
}
function drawFort(t, rt) {
  const z = 1500*(1 + .03*(rt-41.4)), ox = W/2, oy = CY; C.drawImage(IMG.fort, ox-z/2, oy-z/2, z, z);
  for (let i = 0; i < 3; i++) { const q = rt - BOOM[i]; if (q < 0 || q > 3) continue; const x = ox + (FG[0]-.5)*z + (i-1)*34, y = oy + (FG[1]-.5)*z + (i%2)*10; for (let j = 0; j < 7; j++) { const r = 16 + (30 + j*9)*Math.pow(q, .55)*1.7, dx = 20*j*Math.pow(q, .5) - q*16, dy = -26*Math.pow(q, .6)*(j%3) - j*6; const a = .34*GUN[i]*(1 - ss(.3, 2.6, q)); const G = C.createRadialGradient(x+dx, y+dy, 0, x+dx, y+dy, r); G.addColorStop(0, `rgba(236,234,226,${a})`); G.addColorStop(1, 'rgba(236,234,226,0)'); C.fillStyle = G; C.fillRect(x+dx-r, y+dy-r, 2*r, 2*r); }
    if (q < .22) { C.globalCompositeOperation = 'lighter'; glow(x, y, 180*(1-q*2.4), '#ff9a30', GUN[i]*(1-q*4.4)); glow(x, y, 42, '#ffe0a0', GUN[i]*(1-q*4.4)); C.fillStyle = `rgba(255,220,160,${.10*GUN[i]*(1-q*4.5)})`; C.fillRect(0, 0, W, H); C.globalCompositeOperation = 'source-over'; } }
  C.globalAlpha = win(39.8, 40.2, 41.8, 42.2, t); C.fillStyle = '#ffe04a'; label('विशाळगड', 60, 1246, 1); C.font = '600 28px Mk'; C.fillStyle = '#fff'; C.fillText('कल्पनाचित्र', 96, 1312); C.globalAlpha = 1;
}
// cloud picture: 5 octaves of smooth noise, so a cloud join is never a flat colour
let cloud; function buildCloud() { cloud = mk(512, 512); const c = cloud.getContext('2d'); c.fillStyle = '#808080'; c.fillRect(0, 0, 512, 512); c.imageSmoothingQuality = 'high';
  for (let o = 0, n = 4; o < 5; o++, n *= 2) { const q = mk(n, n), k = q.getContext('2d'), d = k.createImageData(n, n); for (let i = 0; i < n*n; i++) { const v = rr()*255; d.data.set([v, v, v, 255], i*4); } k.putImageData(d, 0, 0); c.globalAlpha = [.6,.42,.3,.2,.13][o]; c.filter = `blur(${Math.round(200/n)}px)`; c.drawImage(q, -40, -40, 592, 592); } c.filter = 'none'; c.globalAlpha = 1; }
const fog = (a, c, t) => { if (a <= .003) return; C.globalAlpha = Math.min(1, a); C.fillStyle = c; C.fillRect(0, 0, W, H); C.globalCompositeOperation = 'hard-light'; C.globalAlpha = Math.min(1, a)*.55; const z = 1900 + 260*a; C.drawImage(cloud, W/2 - z/2 + 120*Math.sin(t*.5), CY - z/2 - 50*a, z, z); C.globalCompositeOperation = 'source-over'; C.globalAlpha = 1; };
function tag(p, name, col, a, dx) { if (!p || a <= 0) return; const [x, y] = p; C.globalAlpha = a; C.strokeStyle = col; C.lineWidth = 4; C.beginPath(); C.arc(x, y, 26, 0, 7); C.moveTo(x-18, y+18); C.lineTo(x-80, y+dx); C.lineTo(x-110, y+dx); C.stroke(); C.font = '600 36px Mk'; const w = C.measureText(name).width, L = Math.max(30, x-130-w); C.fillStyle = '#12140fe6'; C.fillRect(L-14, y+dx-30, w+34, 60); C.fillStyle = col; C.fillRect(L-14, y+dx-30, 6, 60); C.fillText(name, L+4, y+dx+12); C.globalAlpha = 1; }

window.DUR = DUR;
window.seek = rt => {
  const t = warp(rt);
  const ts = t < 4.95 ? 17.2 + .6*Math.min(t, 4)/4 : Math.max(11, t), {f} = SIM.state(ts); C.setTransform(1,0,0,1,0,0); C.globalAlpha = 1; let tags = {};
  const night = t >= 4.75 && t < 10.55, day = t >= 37.9 && t < 39.5, fort = t >= 39.5 && t < 42.35;
  if (night) drawMapNight(t); else if (day) drawMapDay(t); else if (fort) drawFort(t, rt); else tags = drawPass(t, ts);
  // dawn: blue light leaves the pass
  const blue = t < 10.4 ? 0 : 1 - ss(11, 17, t); if (blue > 0 && !night) { C.globalCompositeOperation = 'multiply'; C.globalAlpha = blue*.5; C.fillStyle = '#5d7fa6'; C.fillRect(0, 0, W, H); C.globalCompositeOperation = 'source-over'; C.globalAlpha = 1; }
  fog(win(4.3, 4.75, 4.8, 5.5, t), '#22323d', rt); fog(win(10.1, 10.5, 10.6, 11.2, t), '#3a4e5c', rt); fog(win(37.45, 37.9, 37.95, 38.4, t), '#8d9b97', rt); fog(win(39.15, 39.5, 39.55, 39.95, t), '#8d9b97', rt); fog(win(41.95, 42.35, 42.4, 43, t), '#8d9b97', rt);
  C.strokeStyle = '#dfe8ee'; C.lineWidth = 2; for (const [a, b, z] of rain) { const y = ((b + rt*1.9*z) % 1)*(H+200) - 100, x = a*(W+200) - 100 - (y*.08); C.globalAlpha = .10 + .14*z; C.beginPath(); C.moveTo(x, y); C.lineTo(x-7*z, y+64*z); C.stroke(); } C.globalAlpha = 1;
  if (!night) for (let i = 0; i < 4; i++) { const x = ((i*.31 + rt*.012) % 1.4 - .2)*W, y = 620 + i*230, q = C.createRadialGradient(x, y, 0, x, y, 420), m = Math.round(34 + 40*ss(50, 55, t)).toString(16).padStart(2, '0'); q.addColorStop(0, '#d5dfdc' + m); q.addColorStop(1, '#d5dfdc00'); C.fillStyle = q; C.fillRect(0, 0, W, H); }
  let q = C.createLinearGradient(0, 0, 0, 620); q.addColorStop(0, '#12140f'); q.addColorStop(.78, '#12140ff5'); q.addColorStop(1, '#12140f00'); C.fillStyle = q; C.fillRect(0, 0, W, 620); q = C.createLinearGradient(0, 1310, 0, H); q.addColorStop(0, '#12140f00'); q.addColorStop(.22, '#12140ff0'); q.addColorStop(1, '#12140f'); C.fillStyle = q; C.fillRect(0, 1310, W, 610);
  tag(tags.b, 'बाजीप्रभू देशपांडे', '#ffd84a', win(15, 15.4, 51.5, 52.6, rt)*(1 - win(37.3, 37.6, 42.7, 43.2, t)), 84); if (tags.p && tags.p[1] < 1290) tag(tags.p, 'शिवाजी महाराज', '#ffb648', win(16, 16.35, 18.6, 19, rt), 40); tag(tags.m, 'सिद्दी मसूद', '#c3d4e6', win(25.4, 26, 31.4, 32, t), 70);
  // corner brackets + compass (east is up)
  C.strokeStyle = '#ffffffb0'; C.lineWidth = 3; for (const [x, y, a, b] of [[44,570,1,1],[1036,570,-1,1],[44,1350,1,-1],[1036,1350,-1,-1]]) { C.beginPath(); C.moveTo(x+a*44, y); C.lineTo(x, y); C.lineTo(x, y+b*44); C.stroke(); }
  C.font = '600 27px Mk'; C.fillStyle = '#fff'; C.textAlign = 'center'; C.fillText('पूर्व', 975, 622); C.beginPath(); C.moveTo(975, 634); C.lineTo(964, 660); C.lineTo(986, 660); C.fill(); C.textAlign = 'left';
  const m = SIM.CM[f], e = SIM.CF[f], km = key(KMK, t, 1), p = PH.filter(q => q[0] <= rt).length-1; $('m').textContent = fmt(m); $('f').textContent = fmt(e); $('mb').style.width = m/3+'%'; $('fb').style.width = e/30+'%';
  $('k').textContent = km > .05 ? '~' + (km >= 1 ? Math.ceil(km) : km.toFixed(1)) + ' किमी' : '0 किमी'; $('ph').textContent = `0${PH[p][1]} / 09`; $('ti').textContent = PH[p][2]; $('su').textContent = PH[p][3]; $('bar').style.width = rt/DUR*100+'%';
  // counters answer the voice: 300, 3,000, then all three on the question
  const hit = (...a) => 1 + a.reduce((v, x) => v + .13*win(x-.08, x+.1, x+.3, x+.7, rt), 0); $('m').style.transform = `scale(${hit(1.2, 5.5)})`; $('f').style.transform = `scale(${hit(2.95, 5.85)})`; $('k').style.transform = `scale(${hit(6.2, 41.7)})`;
  $('cnt').style.opacity = 1 - .7*win(4.4, 5, 10.4, 11, t); $('nt').style.opacity = win(4.8, 5.3, 10, 10.5, t); $('fl').style.opacity = ss(39.3, 39.7, t); $('k').style.fontSize = 46 + 14*win(38.6, 39.3, 41.8, 42.6, t) + 14*ss(50, 50.6, t) + 'px';
  $('rec').textContent = 'REC 00:' + String(rt|0).padStart(2, '0') + ':' + String((rt%1)*30|0).padStart(2, '0'); return [m, e];
};
window.SFX = [];
Promise.all([load('forest','forest.jpg'), load('mud','mud.jpg'), load('fort','fort.jpg'), load('night','relief_night.jpg'), load('day','relief_day.jpg'), ...Array.from({length: 12}, (_, i) => load('rock'+i, `rock_${i}.png`)), ...Array.from({length: 4}, (_, i) => load('m'+i, `m_${i}.png`)), ...Array.from({length: 5}, (_, i) => load('e'+i, `e_${i}.png`)), ...Array.from({length: 4}, (_, i) => load('h'+i, `h_${i}.png`)), ...Array.from({length: 4}, (_, i) => load('fm'+i, `fm_${i}.png`)), ...Array.from({length: 3}, (_, i) => load('fe'+i, `fe_${i}.png`)), ...Array.from({length: 4}, (_, i) => load('fh'+i, `fh_${i}.png`)), document.fonts.load('600 36px Mk', 'बा'), document.fonts.load('800 36px Mk', 'बा')]).then(() => { buildGround(); buildSprites(); buildCloud(); seek(0); window.READY = true; });
