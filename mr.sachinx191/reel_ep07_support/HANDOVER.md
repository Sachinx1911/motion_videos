# HANDOVER: mr.sachinx191 ep07 "Support आणि Resistance" (फरशी आणि छत) (25 Dec 2026)

## Done
- Script OK, voice in, storyboard OK (user, 25 Dec 2026). 155 words, fact table vs the NSE Technical Analysis Module (p. 46-52) and StockCharts in script.md.
- User decisions: technical words are the main words, फरशी / छत once each; no talking price character, no two-people story; the ending sends people to day 1 of the series.
- Voice: vo.mp3 (Bunty, 76.7 s) -> vo_t.wav 65.15 s -> cue_words.json -> site/cues.js. Never sped up. Keep the correction block at the end of `site/cues.js` if make_cues_js.py is run again.
- Look: a house cut open. Support = green floor slab held up by buyers, resistance = red roof slab with sellers on it, the price = a gold ball drawing an ink line; the red slab turns green in the role reversal. Drawings at the end of `site/paper.js` (SLAB, BALL, PL, WALLS, BUYS, SELS, THINK, HLP trail, DBOX, COV).
- `site/scenes.js` = page engine + 18 pages, END 68.2; `w(i)` = start of script word i minus 0.12 s. Each page keeps its own `const T`: live functions run later, so never use a shared changing variable in them.
- `site/a/cov1-6.jpg` = the real covers of days 1-6; index.html preloads them before READY.
- Sound: `make_audio.py` -> music.wav (D major, 110 bpm, small ball bounces, darker 40.3-46.1 and 48.7-54.0 s) + sfx/ (new: bounce, crack). audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_ep07_support.mp4`: Studio render 25 Dec 2026, 1080x1920, 30 fps, 68.2 s, 27.1 MB, -14.0 LUFS, peak -0.4 dBFS. Studio QC 10/10, no black or frozen stretch, voice in sync (0 ms off at 0, 12, 25, 45, 60 s), safe area + stillness checked every 0.1 s (only page slides and slabs sliding in cross the right side).
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 68.2.
- Thumbnail `out/mr.sachinx191_ep07_support_thumbnail.jpg`, cover `out/cover_ep07_support_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Open
- Video APPROVED by the user (25 Dec 2026), no notes. Not posted: only on the user's word, and only after days 1-6 are on the page (the voice says so). Caption + YouTube text are in script.md. The quiz answer (resistance) is never shown.

## Next
- Day 8 "फक्त Price वाचा" = a new session, Paper Market, start from this reel's paper.js and scenes.js.
