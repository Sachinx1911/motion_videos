# HANDOVER: mr.sachinx191 ep05 "1 मिनिट की 1 दिवस?" (25 Dec 2026)

- State: script OK by the user (25 Dec 2026), fact-checked (`script.md`). Waiting for the voice (`vo.mp3`, Bunty).
- Open question to the user: put the answer of the Day 4 quiz (लाल) in the caption? (optional line is ready in script.md)
- `mk_data.py` -> `site/data.js`: 375 example one-minute candles that add up to the ep04 day candle (100 / 120 / 90 / 110), last 10 minutes 115 to 110, all red. Use it for the "candle opens" page.
- Studio-ready shell: `site/` from ep04 (paper.js, page engine), stub `cues.js`, one title page in `scenes.js`.
- Next: voice in -> pause trim -> Whisper cues -> storyboard (`../reel_ep04_candle/sb/mk.py`, `frames.js`) -> user OK -> animation.
- Whisper puts words that follow a pause up to 0.3 s early: correct the word starts from the silence gaps in `vo_t.f32` (table at the top of ep04's `site/scenes.js`).
