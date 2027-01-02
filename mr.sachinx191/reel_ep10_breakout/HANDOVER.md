# HANDOVER: mr.sachinx191 ep10 "खरा की खोटा Breakout?" (2 Jan 2027)

## Done
- Script OK, voice in, storyboard OK, final render asked for by the user (2 Jan 2027). 152 words, fact table and the "kept out" list (retest, stop-loss, volume profile, 1.5-2x rule) in script.md.
- Voice: vo.mp3 (Bunty) -> vo_t.wav 61.43 s -> cue_words.json -> site/cues.js. Never sped up.
- Look: a folded paper strip under the price chart opens and shows the volume bars. Drawings at the end of `site/paper.js` (PRICE, STRIP, FLAP, VBARS, AVG, BUND, COUNT, ROOF, ORB). Do not name a const `BARS`: `site/lib.js` has one.
- `site/scenes.js` = page engine (same as ep09) + 27 pages, END 64.4; `w(i)` = start of script word i minus 0.12 s.
- Quiz answer is never shown on screen or in the caption.
- Sound: `make_audio.py` (fftconvolve instead of np.convolve: same numbers, 6 s instead of minutes), 97 sounds.
- Order when the sound changes: `render.py sfx 0 0 out/sfx.json`, then `make_audio.py` (needs the `sfx/` folder), then the render or audio.py (END=64.4 FXG=0.24 DUCK=0.4).

## Render
- `out/mr.sachinx191_ep10_breakout.mp4`: 64.4 s, 1080x1920, 30 fps, -13.9 LUFS, 24.6 MB (2 Jan 2027). Studio QC 10/10, no black or frozen part, voice offset 0 ms.
- Re-render: Studio (`sachinx191-studio-windows`, :4549) > Render, end 64.4. On Windows `GPU=1 ENCODER=nvenc` makes it a few minutes.
- Cover = thumbnail: `../brand/series_cover/DAY_10.jpg`. On Windows make.py first needs copies of a reel's `site/a`, `site/data.js` and `site/paper.js` inside `brand/series_cover/` (they are not in git there); remove them afterwards.

## Open
- The user has not yet seen the final video and the cover. Not posted, not pushed: only on the user's word, and only after days 1-9 are on the page (the voice says "पहिल्या दिवसापासून बघा").

## Next
- Day 11 (moving average) = a new session, start from this reel's paper.js and scenes.js.
