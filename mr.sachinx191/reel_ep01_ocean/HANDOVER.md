# HANDOVER: mr.sachinx191 ep01 "ट्रेडिंग म्हणजे समुद्र" (21 Dec 2026)

Page: Instagram @mr.sachinx191, Marathi trading education, 20-day series. Read first: `../README.md` (rules: education only, drawn charts, SEBI), `../look.md` (reference look), `script.md`.

## Done
- script.md APPROVED; comment keyword "Ready"; fact table vs SEBI PR 22/2024.
- Voice: vo.mp3 (Bunty, 58.0 s) → pause trim `vo_t.wav` 52.3 s (never sped up) → `cue_words.json` (mlx-whisper turbo, mr) → `site/cues.js`. Whisper missed the English topic words; their start times are fixed at the top of `site/scenes.js` (WT fix list).
- Storyboard approved (out/storyboard_*.html). Images in site/a/ (IMG1, IMG2, IMG4, IMG5_a, IMG6).
- `site/scenes.js`: all 28 storyboard frames. Surface world (IMG1 + boat + drawn ₹500 notes, one camera group: sink / back up / dive), boy dive across the cut into the trench (depth meter -10 → -64 m, red glow on "धोका"), SEBI card (border draws, header types, 100-person grid, 93 turn red, grid shrinks, ₹2,00,000 counter, source pill), water-surface wipe up into IMG6, "खोली." + example chart + list 01-03 + checklist, "20" from candles + day timeline, depth line with 6 rings + 6 topic cards, "1 दिवस. 1 CONCEPT." chart, disclaimer pill, cta.js comment box types READY + big gold READY + @mr.sachinx191 + Follow flip, end card with water reflection + disclaimer/source. END = 56.5 s. Every element at cue-0.12 s (helper `cue()`), no hard cuts, safe area kept (cards 100-850 px, timeline above y 880).
- Sound: `make_audio.py` → `music.wav` (synth underwater ambient: pads dark in the trench / bright in the learning zone, ocean rumble, plinks with echo, heartbeat in the danger part, soft pulse later, riser + swell on the end card) and `sfx/splash.wav`, `sfx/sub.wav`. 81 sfx cues in scenes.js (whoosh on every change, splash at the dive + wipe, sub-hits on संधी / धोका / 93 / खोली / CONTROL / 20 / RISK / READY / end). `audio.json` {"bed": 1.0, "gain_db": 1.4} → mix -13.8 LUFS (end card music -15.6).
- Shared tools changed (small, backward compatible): `tools/audio.py` loads a reel's own `music.wav` and `sfx/<name>.wav` and `audio.json` gain_db; `tools/studio.py` names the final `mr.sachinx191_<reel>.mp4` when Studio runs with `--root mr.sachinx191`.
- Thumbnail `out/mr.sachinx191_ep01_ocean_thumbnail.jpg` (hook "100 पैकी 93 तोट्यात!", trench + diving boy) and Instagram cover `out/cover_ep01_ocean_1080x1920.jpg` (series template: title + boat + DAY 01/20 + 1 दिवस. 1 CONCEPT. + handle). Source: `site/thumb.html?v=thumb|cover`.

## Render
- Final: `out/mr.sachinx191_ep01_ocean.mp4` (Studio render 21 Dec 2026, 6 clips, 2-pass x264): 1080x1920, 30 fps, 56.5 s, 26.7 MB, -13.9 LUFS, peak -0.25 dBFS.
- QC (1 fps sheet): all 28 storyboard beats present in order; ffmpeg scene detect (0.4) finds no hard cut; safe area kept by layout (all cards / list / comment box end at x <= 850 in y 880-1700). Not done: the user has not watched it yet (sound balance by ear: music bed, whoosh density).
- Re-render: Studio (launch.json `sachinx191-studio-mac`, http://localhost:4549) > Render, end 56.5. Audio pieces: `python3 make_audio.py` then Studio re-mixes.

## Open items / next
- User watches the final video and gives notes (Studio http://localhost:4549 > Review).
- Caption + YouTube text are in script.md. Post only after the user's OK; push only on the user's word.
- Next episode = new session (one reel per session).
