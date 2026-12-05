# Render hand-off: what files to deliver so the reel can be rendered on our machine

You make the video in **your own style**: design, colours, animation and layout are your choice. You get **only the script, no voice**. Build the video from the script, with timing estimated from the text. We record the voice later and re-time your page to it on our machine, so **you do not need any audio and must not make or ask for one.**

## How our renderer works (so you know why the rules exist)
A headless Chrome (Playwright) opens `site/index.html` at 1080x1920, waits until `window.READY === true`, then for every frame (30 fps) calls `seek(t)` and takes a screenshot. ffmpeg joins the frames, and the voice (plus optional sound effects) is mixed in. Nothing plays in real time: **the page must draw the exact frame for any time `t` when `seek(t)` is called.**

## Folder to deliver (zip it)
```
reel_[slug]/
  script.md         # REQUIRED  the exact spoken text you built the video for (unchanged from what you got), plus "## YouTube" (title/description/tags) if you have it
  site/
    index.html      # REQUIRED  the whole video page (can load other .js/.css files from site/)
    timing.js       # REQUIRED  ALL timing lives here (see "Timing" below)
    *.js / *.css    # optional  any extra files your page uses
    a/              # optional  images, fonts, logo: every asset the page needs, local
  thumb.jpg         # optional  thumbnail 1080x1920 (or site/thumb.html that we screenshot)
  notes.md          # optional  anything we must know (fonts used, known issues)
```
No vo.mp3, no audio files.

## Timing (most important: we replace it with the real voice)
- Estimate speech at **2.5 words per second** from the script, plus ~0.3 s at each full stop.
- Put every speech-linked time in `site/timing.js` as phrases from the script, in spoken order:
```js
// site/timing.js: phrase = first 2-4 words of a sentence/beat, exactly as written in script.md
window.CUES = [
  ['DA sign झाला', 0.0],
  ['आता builder बदलता', 2.4],
  ['पहिली पायरी notice', 9.8],
  // ... one entry per beat/sentence, 15-40 entries
];
window.END = 68.0;   // last spoken word + ~2.5 s for the end card
```
- In the page, get times **only** through a lookup, never hard-coded seconds for speech:
```js
const T = p => { const c = CUES.find(c => c[0] === p); if (!c) throw new Error('cue ' + p); return c[1]; };
// e.g. item appears at T('पहिली पायरी notice'), leaves at T('दुसरी पायरी') - 0.2
```
- Offsets from a cue (`T(x) + 0.4`) are fine. Every scene, text, sound effect and `END` must follow from `CUES`, so when we change the numbers in timing.js the whole video moves with the voice.

## Technical rules for site/index.html (must follow)
1. **Size:** page/root is exactly 1080 x 1920 px, no scrollbars, body margin 0.
2. **`function seek(t)`** (global): sets everything on screen to its state at `t` seconds. Must work in any order (seek(40) then seek(3)) and give the same frame every time.
3. **No real-time animation:** no CSS `animation`/`transition`, no `requestAnimationFrame` loops, no `setTimeout`/`setInterval` for visuals, no `<video>`/GIF playback, no `Date.now()`. Compute everything from `t`. Randomness only with a fixed seed.
4. **`window.READY = true`** only after all fonts and images are loaded (e.g. `await document.fonts.ready` and image `decode()`).
5. **`window.END`** from timing.js.
6. **`window.SFX`** = array of sound effects built from cues, e.g. `[{t: T('पहिली पायरी notice'), type: 'stamp', vol: 0.6}]`, or `[]`. Allowed types: pop, whoosh, swoosh, thud, stamp, paper, clock, ding, reveal, alert, click, coin, coins, chime, sparkle, ticks, riser, impact, boom, pen, scratch, buzz, cheer.
7. **All files local** with relative paths (`a/font.ttf`, `a/logo.png`). No internet: no CDN fonts, no remote images, no external scripts.
8. Keep important text/objects between y = 200 and y = 1650 (phone UI covers the top and bottom edges).

## Self-test before you deliver
Open `site/index.html` in Chrome at 1080x1920 (DevTools device size), then in the console:
```js
window.READY                 // true
window.END                   // e.g. 68
seek(5); seek(30); seek(1)   // each shows the correct frame instantly, no errors
JSON.stringify(window.SFX)   // valid array
CUES.length                  // every beat of the script has a cue
```
Also change one number in timing.js, reload, and check that the matching scene moves.

## Summary to send with the zip (5 lines)
Topic · number of cues · END · fonts used · anything unusual.

---
### For the Claude on our render machine (not for the other Claude)
On receipt: unzip into the repo as `reel_[slug]/`. The user then gives the real voice:
1. Save it as `vo_orig.mp3` → `vo.mp3` (atempo if slower than ~2.5 words/s), run `trim.py` and `whisper_win.py` as usual (WORKFLOW_SIMPLE.md).
2. Rewrite `site/timing.js`: for each `CUES` phrase put its real start time from cue_words.json (same matching as `tools/make_cues_js.py`), set `END` = last word + 2.5 s. Keep the phrases unchanged.
3. Open the preview, check READY/END/seek and that no `cue` error is thrown; contact sheet (`python ../tools/render.py shots ...` + `sheet.py`) to check scenes match the voice.
4. Render through Studio (`GET /api/<reel>/timeline?end=<END>` → `POST /api/<reel>/render {end, clips}`). Check the MP4 (length, 1080x1920, LUFS) and report.
