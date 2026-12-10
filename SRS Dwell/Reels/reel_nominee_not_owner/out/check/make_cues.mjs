// Node port of tools/make_cues_js.py (python needed approval in the autopilot session). Run in the reel folder.
import fs from 'fs';
const md = fs.readFileSync('script.md', 'utf8');
let block = md.split('## ElevenLabs')[1].split('\n## ')[0];
block = block.slice(block.indexOf('\n') + 1).replace(/\[[^\]]*\]/g, ' ');
const clean = w => w.replace(/[^ऀ-ॿA-Za-z0-9]/g, '');
const SW = block.split(/\s+/).map(clean).filter(Boolean);
const CW = JSON.parse(fs.readFileSync('cue_words.json', 'utf8'));
const key = w => clean(w).normalize('NFC').replace(/[़ँंः्]/g, '').replace(/[ा-ौॢॣ]/g, 'a')
  .replace(/ळ/g, 'ल').replace(/ण/g, 'न').replace(/ष/g, 'श').replace(/ढ/g, 'ड').replace(/ॅ/g, 'a').replace(/ॉ/g, 'a');
function matches(a, b) { // Ratcliff-Obershelp matched chars
  if (!a.length || !b.length) return 0;
  let best = 0, ai = 0, bj = 0;
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) { let k = 0; while (i + k < a.length && j + k < b.length && a[i + k] === b[j + k]) k++; if (k > best) { best = k; ai = i; bj = j } }
  if (!best) return 0;
  return best + matches(a.slice(0, ai), b.slice(0, bj)) + matches(a.slice(ai + best), b.slice(bj + best));
}
const sim = (x, y) => { const a = [...key(x)], b = [...key(y)]; return a.length + b.length ? 2 * matches(a, b) / (a.length + b.length) : 0 };
const n = SW.length, m = CW.length, G = -0.35;
const S = [...Array(n + 1)].map(() => new Float64Array(m + 1)), B = [...Array(n + 1)].map(() => new Int8Array(m + 1));
for (let i = 1; i <= n; i++) { S[i][0] = i * G; B[i][0] = 1 }
for (let j = 1; j <= m; j++) { S[0][j] = j * G; B[0][j] = 2 }
for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
  const d = S[i - 1][j - 1] + (sim(SW[i - 1], CW[j - 1].w) * 2 - .8), u = S[i - 1][j] + G, l = S[i][j - 1] + G;
  if (d >= u && d >= l) { S[i][j] = d; B[i][j] = 0 } else if (u >= l) { S[i][j] = u; B[i][j] = 1 } else { S[i][j] = l; B[i][j] = 2 }
}
const T = Array(n).fill(null); let i = n, j = m;
while (i > 0 && j > 0) { const b = B[i][j]; if (b === 0) { if (sim(SW[i - 1], CW[j - 1].w) > .34) T[i - 1] = CW[j - 1].s; i--; j-- } else if (b === 1) i--; else j-- }
const known = T.map((t, k) => t === null ? -1 : k).filter(k => k >= 0);
const raw = T.slice();
for (let k = 0; k < n; k++) if (T[k] === null) {
  const a = known.filter(q => q < k).pop(), b = known.find(q => q > k);
  if (a === undefined) T[k] = raw[b] - .3 * (b - k); else if (b === undefined) T[k] = raw[a] + .3 * (k - a); else T[k] = raw[a] + (raw[b] - raw[a]) * (k - a) / (b - a);
}
for (let k = 1; k < n; k++) if (T[k] <= T[k - 1]) T[k] = T[k - 1] + .02;
const TT = T.map(t => Math.round(t * 1000) / 1000);
const js = '// script-word timings: SW = script words (script.md ElevenLabs block), WT = voice start of each word. Made by tools/make_cues_js.py (node port)\n'
  + `const SW=${JSON.stringify(SW)};\nconst WT=${JSON.stringify(TT)};\n`
  + "// time of the k-th occurrence of a phrase (script words), optionally only after time `after`\n"
  + "function Q(ph,after=-1){const p=ph.split(/\\s+/).map(w=>w.replace(/[^\\u0900-\\u097FA-Za-z0-9]/g,'')).filter(Boolean);for(let i=0;i<=SW.length-p.length;i++){if(WT[i]<after)continue;if(p.every((w,k)=>SW[i+k]===w))return WT[i]}throw new Error('cue not found: '+ph)}\n";
fs.writeFileSync('site/cues.js', js);
console.log(`${n} script words, ${m} voice words, ${n - known.length} interpolated; last voice word ends ${CW[m - 1].e}`);
let line = '';
for (let k = 0; k < n; k++) { if (k === 0 || TT[k] - TT[k - 1] > .6 || k % 12 === 0) line += `\n${TT[k].toFixed(2).padStart(6)} `; line += SW[k] + (raw[k] === null ? '?' : '') + ' ' }
console.log(line);
