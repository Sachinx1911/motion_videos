# HANDOVER: mr.sachinx191 ep02 "शेअर बाजार चालतो कसा?" (23 Dec 2026)

## Done
- `script.md` APPROVED. Comment keyword "Market". Fact table: SEBI snapshot Nov 2026 = 246.5 mn demat accounts; BSE 1875; T+1 since 27 Jan 2023.
- Voice: vo.mp3 (Bunty, 62.9 s) → vo_t.wav 55.2 s → cue_words.json → site/cues.js. User checked the words. Never sped up.
- THEME (user's pick): "Paper Market" = cream graph paper, ink drawings, highlighter on the key word. Not the ep01 ocean (he found it too dark and blue). Rejected: Sunset Glass, Warli, Mini City 3D, Pop Comic, Metro Map, Soft Clay. No Flow images: everything is drawn in code.
- Storyboard v2 approved ("OK, animate"): `sb/storyboard_paper_src.html` → `python3 sb/build_paper.py` → `out/storyboard_paper.html` + `.jpg`. `out/storyboard_layout.*` (ocean) is obsolete.
- `site/paper.js` = art kit (BOY = buyer, SELLER, CERT, BLDG, EXCH, SAFE, SHIELD, SCALE, LENS, CNDL, CARDP). `site/scenes.js` = small page engine + 18 paper pages: PAGE(t0, 'left'|'up') new page slides over; ADD(markup | fn(t), start, 'draw'|'pop'|'drop'|'rise'|'stamp'|'fade'|'fromL'|'fromR'|'none', {k: keyframes, out, live}); HEAD(out, lines of [word, time, highlight k|gk|rk]). All times come from c('phrase') = cue - 0.12 s. In live functions copy T to a const (T is shared). END = 59.2.
- Sound: `make_audio.py` → music.wav (kalimba + pizzicato, darker in the question parts, lift on the end card) + sfx/ (pencil, marker, page, slash, swish, step, thock, tick, chime_up; sub from ep01). audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_ep02_market.mp4`: Studio render 23 Dec 2026, 1080x1920, 30 fps, 59.2 s, 27 MB, -13.9 LUFS, peak -0.4 dBFS. QC: 1 fps sheet, no black frames, no page errors, resting art keeps the safe area (figures and slips pass through it only while entering). Not done: the user has not watched it yet (music / sfx balance by ear).
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 59.2.
- Thumbnail `out/mr.sachinx191_ep02_market_thumbnail.jpg`, cover `out/cover_ep02_market_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Next
- User watches the video and gives notes. Caption + YouTube text are in script.md. Post and push only on his word.
- Ask before Day 3: keep Paper Market for the rest of the series, or a new look? Day 3 = new session.
