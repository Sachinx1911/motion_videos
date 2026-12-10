# reel_ganne_juice - HANDOVER (11 Dec 2026, after the first full render)

Video 3 of the new account (YouTube channel name on screen "Asli Tasveer", user 11 Dec): "Ek glass ganne ka juice Rs 20, toh juice wala kitna kamata hai?". 16:9, 1920x1080, 30 fps, 278 s, Hindi/Hinglish, one file for YouTube + Instagram. Format from `../references/ANALYSIS.md`; build method copied from `../reel_auto_rickshaw/` (tools explained in `../reel_chai_tapri/HANDOVER.md`).

## Done
- Fact table, script, hooks, caption, YouTube text: `script.md` (city Hyderabad; per glass: ganna 6 + barf 1 + nimbu-masala 1 + glass 1 + machine 1.50 + helper 2 + jagah 1 + nuksaan 0.50 + juice wala 6 = 20; season 1,80,000 -> 15,000 a month).
- Voice: `vo.mp3`, sent by the user on 11 Dec (ElevenLabs "Prashant", 275.5 s), used as recorded. Whisper heard every number as written (365, 1500, 45,000 twice, 1,80,000, 15,000, 75, 90, 80).
- Cues: `tools/big_words.py` -> `cue_words_big.json`. Whisper left a hole at 120.7-130.2 s (machine price sentence); that stretch was transcribed again on its own and saved as `cue_words.json` (the hole filler). `tools/make_cues.py` (number table rewritten for this script) -> `site/cues.js`, 705 words, 1 interpolated. Phrase table `cues.log`.
- Site: `site/` (engine.js, fx.js, index.html, fonts copied from the auto reel), `site/scenes.js` = 17 beats, art drawn in code. Device: `STALK()` + `CUT()` (cane stalk with 20 poriyan along the bottom from 0:50 to the end of the recap; each stop colours its pieces from the left and the counter rolls 20.00 -> 14.00 -> 13.00 -> 12.00 -> 11.00 -> 9.50 -> 7.50 -> 6.50 -> 6.00; pieces lift one by one in the recap).
- Cue check: `python3 tools/qc.py cues` -> `out/cue_table.txt`, 251 elements, 0 off.
- Render: `python3 tools/render_full.py` (about 25 min) -> `out/ganne_juice_1920x1080.mp4`. Thumbnail `python3 tools/thumb.py` -> `out/thumbnail_1280x720.jpg`. YouTube text + chapters + caption: `out/youtube.txt`.
- Studio: `python3 "SRS Dwell/Reels/tools/studio.py" --port 4548 --root "New Account" --size 1920x1080` from the repo root.

## User decisions
- 11 Dec: asked for the script, then sent the voice without comments on the fact table or storyboard; taken as approval of the script as written. No explicit word on the weak rows (season = 4 months, ice, helper, place, loss) or on the look.

## Open points
1. Differences from the storyboard: the stalk ends with the recap (the later scenes use the full frame); the "akela +385" card in the off-season scene was dropped because the voice does not say it; the month tiles first all show 45K, then only Mar-Jun stay green.
2. Month names Mar-Jun on screen are an assumption (the voice says only "chaar mahine").
3. Weak figures and the recording-day re-checks are listed in `script.md` (open points 1-7).
4. User review notes on the render: none yet. Bed music = shared tool's bed at 0.05.

## Next step
Show the render, collect notes, fix in `site/scenes.js`, `tools/qc.py cues` + a sheet, render again. No git push unless the user says so. Never edit `SRS Dwell/` or the other `reel_*` folders.
