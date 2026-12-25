# HANDOVER: mr.sachinx191 ep06 "Trend कसा ओळखायचा?" (25 Dec 2026)

- State: script draft 1 written and fact-checked (`script.md`), waiting for the user's OK and voice. The voice file for this script counts as the OK.
- Look idea: one mountain trail (price line = trek, flags on tops, tents at bottoms). First drawings at the end of `site/paper.js`: RIDGE, FLAG, CAMP, UP6 (100 / 120 / 110 / 130 / 115 / 140).
- Studio-ready shell: `site/` from ep05 (paper.js, page engine), stub `cues.js`, one title page in `scenes.js`. `site/data.js` is still the ep05 one-minute data, only because the shared kit in paper.js reads MIN1.
- Next: voice in -> pause trim -> Whisper cues -> storyboard (`../reel_ep05_timeframe/sb/mk.py`, `frames.js`) -> user OK -> animation.
- Whisper puts words that follow a pause too early: correct the starts from the silence gaps in `vo_t.f32`, as in the block at the end of ep05's `site/cues.js`.
