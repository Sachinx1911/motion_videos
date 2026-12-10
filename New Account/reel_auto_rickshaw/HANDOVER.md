# reel_auto_rickshaw - HANDOVER (11 Dec 2026, after the first full render)

Video 2 of the new account (YouTube channel "Asli Tasveer" (user, 11 Dec: not "Mr. Sachin Thombare")): "Auto ka meter roz Rs 1,800, toh auto wala kitna kamata hai?". 16:9, 1920x1080, 30 fps, 278.4 s, Hindi/Hinglish, one file for YouTube + Instagram. Format from `../references/ANALYSIS.md`; build method copied from `../reel_chai_tapri/` (its HANDOVER.md explains the tools).

## Done
- Fact table, script, hooks, caption, YouTube text: `script.md` (city Delhi; split CNG 575 + kist 300 + kaagaz 25 + garage 100 + auto wala 800 = 1,800; renter 825).
- Voice: `vo.mp3`, sent by the user on 11 Dec (ElevenLabs "Prashant - Warm, Clear Hindi Explainer", 277.0 s), used as recorded. Whisper heard every number as written in the script (75, 24, 1800, 45,000, 165, 825, "200 se bhi kam" ...).
- Cues: `tools/big_words.py` -> `cue_words_big.json`; `tools/make_cues.py` (number table and split-number groups rewritten for this script; `cue_words.json` is an empty list because there were no holes) -> `site/cues.js`, 688 words, 1 interpolated. Phrase table `cues.log`.
- Site: `site/` (engine.js, fx.js, index.html, fonts copied from the chai reel), `site/scenes.js` = all 16 beats, art drawn in code. Device: `METER()` + `CUT()` (fare meter counts 1,800 -> 1,225 -> 925 -> 900 -> 800 with a paper tab per stop; second meter on the bad day 900 -> 187).
- Cue check: `python3 tools/qc.py cues` -> `out/cue_table.txt`, 249 elements, 0 off.
- Render: `python3 tools/render_full.py` (about 25 min) -> `out/auto_rickshaw_1920x1080.mp4` (25 MB, -14 LUFS). Thumbnail `python3 tools/thumb.py` -> `out/thumbnail_1280x720.jpg`. YouTube text + chapters + caption: `out/youtube.txt`.
- Studio: `python3 "SRS Dwell/Reels/tools/studio.py" --port 4548 --root "New Account" --size 1920x1080` from the repo root.

## User decisions
- Sent the voice without comments on the fact table or storyboard; taken as approval of the script as written. No explicit word yet on: rent Rs 400/day and garage Rs 2,500/month (weak rows), the permit black-market line (kept out), the look.

## Open points
1. Fixed in render 2 (11 Dec): channel name on watermark + end card = "Asli Tasveer"; the meter now moves left just before "Ab jo bacha" (rv-.4, .55 s) and no longer crosses the text.
2. First frame has the auto and "1 auto · 1 din" but no number; the first number (Rs 75) lands at about 3 s.
3. Differences from the storyboard: at the reveal the meter goes left and the bottom tabs stay; "after the loan" scene has no meter (800 -> 1,100 count and a falling Kist tab instead).
4. User review notes on the render: none yet. Bed music = shared tool's bed at 0.05.

## Next step
Show the render, collect notes, fix in `site/scenes.js`, `tools/qc.py cues` + a sheet, render again. No git push unless the user says so. Never edit `SRS Dwell/` or `../reel_chai_tapri/`.
