// Crowd simulation, baked once at page load with a fixed seed, so seek(t) is a pure function of time.
// Units: metres. y grows downwards = west (Vishalgad). Enemy comes from the top = east.
const SIM = (() => {
  const T0 = 11, T1 = 55, DT = 1/20, EVERY = 2, FPS = 10;
  const NM = 300, NR = 300, NC = 2000, NI = 1000, N = NM + NR + NC + NI;
  const FILES = 11, BAJI = 38, MASUD = NM + NR + 24*3 + 14;
  let s = 16600713; const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = clamp((v-a)/(b-a), 0, 1); return v*v*(3-2*v); };
  const cx = y => 5*Math.sin((y+20)/38) * ss(-140, -20, y) ;            // centre line of the path
  const hw = y => 6.4 + 38*(1 - ss(-78, -14, y)) + 2.5*ss(30, 70, y);    // half width: mouth to neck
  // counters: script.md beat table (start and end values), eased inside each phase
  const KM_ = [[18,300],[25,262],[31,187],[37,104],[43,104],[50,41],[55,41]], KF = [[18,3000],[25,2870],[31,2690],[37,2540],[43,2540],[50,2480],[55,2480]];
  const at = (K, t) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) return K[i-1][1] + (K[i][1]-K[i-1][1])*(t-K[i-1][0])/(K[i][0]-K[i-1][0]); return K[K.length-1][1]; };
  // front line of the Mavlas
  const bend = t => 3.6*ss(31.5, 35.5, t)*(1 - ss(37, 39.5, t)) + 5*ss(43, 46, t);
  const base = t => 1.5*ss(19, 25, t) + 2*ss(26, 31, t) + 1.5*ss(32, 37, t);
  const front = (x, t) => { const b = base(t), u = clamp((x - cx(b))/6.4, -1, 1); return b + bend(t)*(1 - u*u); };
  const type = new Uint8Array(N), variant = new Uint8Array(N), R = new Float32Array(N), lane = new Float32Array(N), hx = new Float32Array(N), hy = new Float32Array(N), death = new Float32Array(N).fill(1e9), spd = new Float32Array(N), jx = new Float32Array(N), jy = new Float32Array(N), lane2 = new Float32Array(N), X0 = new Float32Array(N), Y0 = new Float32Array(N);
  const X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N), A = new Float32Array(N);
  let i = 0;
  for (let k = 0; k < NM; k++, i++) { type[i] = 0; R[i] = .5; const f = k % FILES, r = (k/FILES)|0; lane[i] = (f - 5)/5; X[i] = cx(18) + lane[i]*5.6; Y[i] = 6 + r*1.35; }
  for (let k = 0; k < NR; k++, i++) { type[i] = 1; R[i] = .5; const f = k % 9, r = (k/9)|0; lane[i] = (f - 4)/4; Y[i] = 46 + r*1.35; X[i] = cx(Y[i]) + lane[i]*4.6; }
  for (let k = 0; k < NC; k++, i++) { type[i] = 2; R[i] = 1.0; const c = 24, f = k % c, r = (k/c)|0; hy[i] = -25 - r*2.35; const w = hw(hy[i]) - 1.5; lane[i] = -1 + 1.36*f/(c-1); hx[i] = cx(hy[i]) + lane[i]*w; }
  for (let k = 0; k < NI; k++, i++) { type[i] = 3; R[i] = .5; const c = 20, f = k % c, r = (k/c)|0; hy[i] = -23 - r*1.45; const w = hw(hy[i]) - 1; lane[i] = .44 + .56*f/(c-1); hx[i] = cx(hy[i]) + lane[i]*w; }
  for (i = 0; i < N; i++) { variant[i] = rnd()*4|0; spd[i] = .85 + .3*rnd(); jx[i] = (rnd()+rnd()-1)*.75; jy[i] = (rnd()+rnd()-1)*.85; lane2[i] = rnd()*2-1; if (type[i] > 1) { hx[i] += (rnd()-.5)*.6; hy[i] += (rnd()-.5)*.6; X[i] = hx[i]; Y[i] = hy[i] - 46; A[i] = Math.PI; } else { X[i] += jx[i]; Y[i] += jy[i]; A[i] = type[i] ? Math.PI : 0; } lane[i] = clamp(lane[i] + (rnd()-.5)*.1, -1, 1); }
  const NF = Math.round((T1-T0)*FPS)+1, PX = new Float32Array(N*NF), PY = new Float32Array(N*NF), PA = new Float32Array(N*NF), CM = new Uint16Array(NF), CF = new Uint16Array(NF);
  const CS = 2.2, GW = 60, GH = 170, head = new Int32Array(GW*GH), next = new Int32Array(N);
  const cell = (x, y) => clamp((x+66)/CS|0, 0, GW-1) + GW*clamp((y+260)/CS|0, 0, GH-1);
  let aliveM = NM, aliveF = NC+NI;
  const files = Array.from({length: FILES}, (_, f) => { const a = []; for (let k = f; k < NM; k += FILES) a.push(k); return a; });
  const LINE_BREAK = 45.6;
  function step(t) {
    // targets
    for (let f = 0; f < FILES; f++) { const F = files[f]; for (let r = 0; r < F.length; r++) { const k = F[r]; let tx, ty;
        if (t > LINE_BREAK + 1 && k !== BAJI) { const side = X[k] > cx(Y[k]) ? 1 : -1; tx = X[k] + side*5; ty = Y[k] + 1 + spd[k]*3 + jy[k]*4; }
        else { ty = 1.1 + r*1.2; tx = cx(8) + (f-5)/5*5.7; ty += front(tx, t); tx = cx(ty) + (f-5)/5*5.5 + jx[k]; ty += Math.max(-.2, jy[k]) + (k === BAJI ? .4 : 0); }
        const dx = tx - X[k], dy = ty - Y[k], d = Math.hypot(dx, dy) + 1e-6, v = Math.min(d*2.2, 3.4);
        VX[k] += (dx/d*v - VX[k])*.25; VY[k] += (dy/d*v - VY[k])*.25; } }
    const run = ss(12, 13.5, t);
    for (let k = NM; k < NM+NR; k++) { const v = 7.5*run*spd[k]; const ty = Y[k]+5; VX[k] += ((cx(ty) + lane[k]*4.6 - X[k])*1.2 - VX[k])*.2; VY[k] += (v - VY[k])*.2; }
    const shift = -46*(1 - ss(11, 18, t));
    for (let k = NM+NR; k < N; k++) { if (death[k] <= t) continue; const cav = type[k] === 2;
      let go; if (cav) go = t > 18 && t < 23.4; else go = (t > 23.2 && t < 31 && hy[k] > -64) || (t > 31 && t < 37.2) || t > 42.6;
      let vx, vy; const hold = !go;
      if (hold) { const quiet = t > 37 ? 5 : 0; const lead = k === MASUD && t > 23.4, dx = (lead ? cx(-11) - 3 : hx[k]) - X[k], dy = (lead ? -11 : hy[k] + shift + quiet) - Y[k], d = Math.hypot(dx, dy)+1e-6, v = Math.min(d*1.4, cav ? 7.5 : 5); 
        // leave the neck along the path first
        if (Y[k] > -26 && dy < -4) { const ty = Y[k]-6; vx = (cx(ty) + lane[k]*hw(ty) - X[k])*1.2; vy = -(cav ? 7 : 5); } else { vx = dx/d*v; vy = dy/d*v; } }
      else { const V = (cav ? 7.5 : t > 43 ? 7 : 6.4)*spd[k], ty = Y[k]+6, q = ss(-34, -12, ty), tx = cx(ty) + (lane[k]*(1-q) + lane2[k]*q)*(hw(ty)-1); const dx = tx - X[k], d = Math.hypot(dx, 6); vx = dx/d*V*1.3; vy = 6/d*V; if (t > LINE_BREAK && Y[k] > 5) vy *= .55; }
      VX[k] += (vx - VX[k])*.18; VY[k] += (vy - VY[k])*.18; }
    X0.set(X); Y0.set(Y);
    for (let k = 0; k < N; k++) if (death[k] > t) { X[k] += VX[k]*DT; Y[k] += VY[k]*DT; }
    // contacts; horsemen turning back let the foot soldiers through
    const ghost = t > 22.8 && t < 41;
    for (let it = 0; it < 3; it++) {
      head.fill(-1); for (let k = 0; k < N; k++) if (death[k] > t) { const c = cell(X[k], Y[k]); next[k] = head[c]; head[c] = k; }
      for (let k = 0; k < N; k++) { if (death[k] <= t) continue; const gx = clamp((X[k]+66)/CS|0, 0, GW-1), gy = clamp((Y[k]+260)/CS|0, 0, GH-1);
        for (let yy = Math.max(0, gy-1); yy <= Math.min(GH-1, gy+1); yy++) for (let xx = Math.max(0, gx-1); xx <= Math.min(GW-1, gx+1); xx++)
          for (let j = head[xx+GW*yy]; j >= 0; j = next[j]) { if (j <= k) continue; let dx = X[j]-X[k], dy = Y[j]-Y[k]; let m = R[j]+R[k]; if (ghost && type[j] !== type[k] && type[k] > 1) m *= .5; const d2 = dx*dx+dy*dy; if (d2 >= m*m) continue; const d = Math.sqrt(d2)+1e-5, p = (m-d)*.5/d*.8, wk = R[j]/m*2, wj = R[k]/m*2; X[k] -= dx*p*wk; Y[k] -= dy*p*wk; X[j] += dx*p*wj; Y[j] += dy*p*wj; } }
      for (let k = 0; k < N; k++) { if (death[k] <= t) continue; const fleeing = type[k] === 0 && t > LINE_BREAK+1; if (!fleeing) { const w = hw(Y[k]) - R[k]*.6, c = cx(Y[k]); X[k] = clamp(X[k], c-w, c+w); }
        if (type[k] > 1 && t < LINE_BREAK) { const lim = front(X[k], t) - (type[k] === 2 ? 1.1 : .15); if (Y[k] > lim) Y[k] = lim; } }
    }
    // nobody moves faster than a real horse or man, even when squeezed
    for (let k = 0; k < N; k++) if (death[k] > t) { const dx = X[k]-X0[k], dy = Y[k]-Y0[k], d = Math.hypot(dx, dy), m = (type[k] === 2 ? 9 : type[k] === 1 ? 10 : 7.5)*DT; if (d > m) { X[k] = X0[k] + dx*m/d; Y[k] = Y0[k] + dy*m/d; } }
    // falls: only men at the contact line can fall; the counter is the number still standing
    const wantM = Math.round(at(KM_, t)), wantF = Math.round(at(KF, t));
    // a Mavla can fall only while an enemy stands within reach of his file; the counter waits during a lull
    let touch = 0; const reach = new Uint8Array(FILES); for (let k = NM+NR; k < N; k++) if (death[k] > 1e8 && Y[k] > -9 && front(X[k], t) - Y[k] < (type[k] === 2 ? 3.4 : 2.3)) { const f = clamp(Math.round((X[k]-cx(Y[k]))/5.7*5 + 5), 0, FILES-1); if (!reach[f]) { reach[f] = 1; touch++; } }
    let quota = t < 43 ? 1 : 2;
    while (aliveM > wantM && touch && quota-- > 0) { let b = -1; for (let f = 0; f < FILES; f++) if (reach[f] && files[f].length > 1) if (b < 0 || files[f].length > files[b].length || (files[f].length === files[b].length && rnd() < .5)) b = f;
      if (b < 0) break;
      const F = files[b]; let r = rnd() < .75 ? 0 : 1; if (F[r] === BAJI) r = 1 - r; if (F[r] === undefined || F[r] === BAJI) break; const k = F.splice(r, 1)[0]; death[k] = t + DT/2; aliveM--; }
    if (t > 46.4 && death[BAJI] > 1e8) { for (const F of files) { const q = F.indexOf(BAJI); if (q >= 0) F.splice(q, 1); } death[BAJI] = t + DT/2; aliveM--; }
    if (aliveF > wantF) { const near = []; for (let k = NM+NR; k < N; k++) if (k !== MASUD && death[k] > 1e8 && Math.abs(front(X[k], t) - Y[k]) < (type[k] === 2 ? 2.4 : 1.7)) near.push(k);
      let guard = 0; while (aliveF > wantF && near.length && guard++ < 5) { const k = near.splice(rnd()*near.length|0, 1)[0]; death[k] = t + DT/2; aliveF--; } }
  }
  const n = Math.round((T1-T0)/DT);
  for (let q = 0; q < 80; q++) step(T0);  // settle overlaps before the first recorded frame
  for (let q = 0; q <= n; q++) { const t = T0 + q*DT;
    if (q % EVERY === 0) { const f = q/EVERY; for (let k = 0; k < N; k++) { PX[f*N+k] = X[k]; PY[f*N+k] = Y[k];
        if (death[k] > t) { const v = Math.hypot(VX[k], VY[k]); let ta = type[k] > 1 ? Math.PI : 0; if (type[k] === 1 || (v > 2.4 && !(type[k] === 0 && t < LINE_BREAK))) ta = Math.atan2(VX[k], -VY[k]); let d = ta - A[k]; d = Math.atan2(Math.sin(d), Math.cos(d)); A[k] += d*.3; } PA[f*N+k] = A[k]; }
      CM[f] = aliveM; CF[f] = aliveF; }
    step(t); }
  const state = t => { const u = clamp((t-T0)*FPS, 0, NF-1.001), f = u|0; return {f, k: u-f}; };
  return {N, NM, NR, NC, NI, BAJI, MASUD, type, variant, death, PX, PY, PA, CM, CF, cx, hw, front, state, T0, T1, clamp, ss, NF};
})();
