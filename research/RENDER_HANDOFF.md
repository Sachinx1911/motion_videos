# Render hand-off: what files to deliver so the reel can be rendered on our machine

You make the video in **your own style**: design, colours, animation and layout are your choice. This file only says **which files to deliver and the technical rules** so our renderer can turn your page into an MP4 without changes.

## How our renderer works (so you know why the rules exist)
A headless Chrome (Playwright) opens `site/index.html` at 1080x1920, waits until `window.READY === true`, then for every frame (30 fps) calls `seek(t)` and takes a screenshot. ffmpeg joins the frames, and the voice (plus optional sound effects) is mixed in. Nothing plays in real time: **the page must draw the exact frame for any time `t` when `seek(t)` is called.**

## Folder to deliver (zip it)
```
reel_[slug]/
  vo.mp3            # REQUIRED  final voice, exactly the audio your animation is timed to
  script.md         # REQUIRED  the exact spoken text (for captions/checks), plus a "## YouTube" section if you have title/description/tags
  site/
    index.html      # REQUIRED  the whole video page (can load other .js/.css files from site/)
    *.js / *.css    # optional  any extra files your page uses
    a/              # optional  images, fonts, logo — every asset the page needs, local
  thumb.jpg         # optional  thumbnail 1080x1920 (or site/thumb.html that we screenshot)
  notes.md          # optional  anything we must know (video length, fonts used, known issues)
```

## Technical rules for site/index.html (must follow)
1. **Size:** page/root is exactly 1080 x 1920 px, no scrollbars, body margin 0.
2. **`function seek(t)`** (global): sets everything on screen to its state at `t` seconds (t from 0 to the end). Must work in any order (seek(40) then seek(3)) and give the same frame every time. 
3. **No real-time animation:** no CSS `animation`/`transition`, no `requestAnimationFrame` loops, no `setTimeout`/`setInterval` for visuals, no `<video>`/GIF playback, no `Date.now()`. Compute everything from `t`. Randomness only with a fixed seed.
4. **`window.READY = true`** only after all fonts and images are loaded (e.g. `await document.fonts.ready` and image `decode()`).
5. **`window.END`** = total video length in seconds (voice length + ~2 s for the end card).
6. **`window.SFX`** = array of sound effects `[{t: 1.25, type: 'pop', vol: 0.6}, ...]`, or `[]` if none. Allowed types: pop, whoosh, swoosh, thud, stamp, paper, clock, ding, reveal, alert, click, coin, coins, chime, sparkle, ticks, riser, impact, boom, pen, scratch, buzz, cheer.
7. **All files local** with relative paths (`a/font.ttf`, `a/logo.png`). No internet: no CDN fonts, no remote images, no external scripts.
8. **Timing = the delivered vo.mp3 as it is.** Time your scenes to that exact file (we will not cut pauses or change speed). If you change the voice, re-time.
9. Keep important text/objects between y = 200 and y = 1650 (phone UI covers the top and bottom edges).

## Self-test before you deliver
Open `site/index.html` in Chrome at 1080x1920 (DevTools device size), then in the console:
```js
window.READY          // true
window.END            // e.g. 67.9
seek(5); seek(30); seek(1)   // each shows the correct frame instantly, no errors
JSON.stringify(window.SFX)   // valid array
```

## Summary to send with the zip (5 lines)
Topic · length (END) · fonts used · number of SFX · anything unusual.

---
### For the Claude on our render machine (not for the other Claude)
On receipt: unzip into the repo as `reel_[slug]/`. Do **not** run trim.py (it cuts pauses and would desync the timing): instead make `vo_t.f32` and `vo_t.wav` straight from `vo.mp3` without trimming (ffmpeg → mono 44.1 kHz f32le). Then open the preview, check READY/END/seek in the console, look at a contact sheet (`python ../tools/render.py shots ...` + `sheet.py`), and render through Studio (`GET /api/<reel>/timeline?end=<END>` → `POST /api/<reel>/render {end, clips}`). Check the MP4 (length, 1080x1920, LUFS) and report.
