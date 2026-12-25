# HANDOVER: mr.sachinx191 ep07 "Support आणि Resistance" (फरशी आणि छत) (25 Dec 2026)

- State: script OK, voice in, storyboard made (`out/storyboard_paper.html`, 41 frames on the voice times), waiting for the user's storyboard OK. Then animation.
- User decisions (25 Dec 2026): technical words are the main words, फरशी / छत once each; no talking price character, no two-people story; the ending sends people to day 1 of the series.
- Voice: vo.mp3 (Bunty, 76.7 s) -> vo_t.wav 65.1 s -> cue_words.json -> site/cues.js (155 words). Never sped up. Keep the block at the end of `site/cues.js` if make_cues_js.py is run again.
- Look: a house cut open. Support = green floor slab with the word on it, held up by buyers; resistance = red roof slab pressed down by sellers; the price = a gold ball drawing an ink line. The red slab turns green in the role reversal. Drawings at the end of `site/paper.js` (SLAB, BALL, PL, WALLS, BUYS, SELS, THINK, HLP trail, DBOX day boxes, COV covers). Frame layouts in `sb/frames.js`; rebuild with `sb/mk.py <frame numbers to zoom>`.
- `site/a/cov1-6.jpg` = the real covers of days 1-6 (460 px wide). They are svg <image>: preload them in index.html init before the render.
- `site/scenes.js` = page engine + one title page (END 68.2). Next: 14-16 pages from the storyboard, pattern in `../reel_ep06_trend/site/scenes.js`; then make_audio.py (from ep06), Studio render, QC, thumbnail, cover.
- Days 1-6 must be on the page before this reel is posted (the voice says so).
