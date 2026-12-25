# HANDOVER: mr.sachinx191 ep07 "फरशी आणि छत" (25 Dec 2026)

- State: script draft 6 (`script.md`) = the text of draft 3, chosen by the user, with a new series ending (start from day 1). Waiting for the voice; the voice file counts as the OK. User decisions (25 Dec 2026): technical words are the main words; no talking price character (draft 4), no two-people story (draft 5).
- Look idea: a house cut open. The price is a ball between a floor (support) and a roof (resistance); the roof of the lower storey is the floor of the upper one (role reversal). फरशी / छत once each as words. Drawings at the end of `site/paper.js`: SLAB (with a broken `hole`), HOUSE, WINDOW, BALL.
- Studio-ready shell: `site/` from ep06 (paper.js, page engine), stub `cues.js`, one title page in `scenes.js`. `site/data.js` is still the ep05 data, only because the kit reads MIN1.
- Next: voice in (check the content, other sessions use the same voice) -> pause trim -> Whisper cues -> storyboard (`../reel_ep06_trend/sb/mk.py`, `sb/frames.js`) -> user OK -> animation.
- Whisper puts words that follow a pause too early: correct the starts from the silence gaps in `vo_t.f32`, as in the block at the end of ep06's `site/cues.js`.
- Days 1-6 must be on the page before this reel is posted (the voice says so).
