# HANDOVER: mr.sachinx191 ep06 "Trend कसा ओळखायचा?" (25 Dec 2026)

- State: script OK (user, 25 Dec 2026). Voice in: vo.mp3 (Bunty, 65.6 s) -> vo_t.wav 57.2 s -> cue_words.json -> site/cues.js. Storyboard ready (39 frames on the voice times), waiting for the user's OK.
- Storyboard: `sb/frames.js` + `sb/mk.py` -> `out/storyboard_paper.html` / `.jpg` (checks: words match the script, safe area).
- Look: one mountain trail. Art kit = end of `site/paper.js`: TRAIL(points, n legs) draws a partial trail, HIKER, FLAG, CAMP, RANGE, PLATE, BIGM (the big mountain; hook, Dow rows and the answer all use the same one), DROW, BOOK, FOG, MCARD, ROOM. `site/data.js` is the ep05 data, only because the shared kit reads MIN1.
- Cues: keep the correction block at the end of `site/cues.js` if make_cues_js.py is run again (Whisper looped at 42-49 s).
- `site/scenes.js` is still one title page. After the OK: pages on the cues (`w(i)` = start of script word i minus 0.12 s), sound (`../reel_ep05_timeframe/make_audio.py`), 3-4 real frames check, render, QC, thumbnail + 1080x1920 cover, README line.
