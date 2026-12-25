# HANDOVER: mr.sachinx191 ep05 "1 मिनिट की 1 दिवस?" (25 Dec 2026)

- State: script OK, voice in (59.9 s after the trim, + 4 s end card = about 64 s), storyboard built, waiting for the user's OK (25 Dec 2026).
- `out/storyboard_paper.html` (33 frames on voice times), built and checked by `sb/mk.py` + `sb/frames.js` (words match the script, safe area OK).
- `site/paper.js` = ep04 kit + ep05 drawings (MINI, AGG, ALL, BUB, SHA / SHB sheets, DIAL, JAR, OPENC, TOWN / MAPC, WHO). `site/data.js` loads before it.
- `site/cues.js`: corrected word starts at the end of the file; keep that block if make_cues_js.py is run again.
- Next: after the OK write `site/scenes.js` (engine is there, only a title page now), sound (`../reel_ep04_candle/make_audio.py`), render, QC, thumbnail + cover.
- Open question to the user: put the answer of the Day 4 quiz (लाल) in the caption? (optional line is ready in script.md)
- `mk_data.py` -> `site/data.js`: 375 example one-minute candles that add up to the ep04 day candle (100 / 120 / 90 / 110), last 10 minutes 115 to 110, all red. Use it for the "candle opens" page.
