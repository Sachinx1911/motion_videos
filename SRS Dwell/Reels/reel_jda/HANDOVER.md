# HANDOVER reel_jda (16 Dec 2026)
Read this first. Then `look.md` (Recipe v2), `script.md` (Beats table), `reference_notes.md` (reference timing table).

## Done
- Reference study: `reference_notes.md`, `raw/reference_transcript.txt`, `out/ref_sheet.jpg` (ignored), `raw/reference.mp4` (19 MB, not committed).
- Script v2 approved (user said "jashi ahe tashi kar" → reference story flow, our words, Navi Mumbai numbers: ₹2 Cr plot, 12 flats × ₹75 L = ₹9 Cr, owner 5 / builder 7, 4 conditions, ₹3.75 Cr, tax in completion-certificate year).
- Voice: `vo_orig.mp3` (ElevenLabs Gautam, 108.9 s) → pause trim (`../tools/trim.py`) → atempo 1.09 → `vo.mp3` / `vo_t.wav` 89.8 s. `cue_words.json` from `../tools/cues.py` (GPU); stretch 66.7-73.2 s re-transcribed by hand (Whisper looped ",000"). Words checked: all numbers + JDA/POA right.
- Look: user wants the animation like the reference ("jase ahe tase, thoda changes"). `look.md` Recipe v2 + `storyboard.jpg` (4 frames from `sb/storyboard.html`: SVG owner / builder / city / cars / tower defs reusable).

## Open
- Listen check for user at 0:02 "एक रुपया घेऊ नका" (Whisper heard "रहो"); re-voice that line only if it sounds wrong.
- Storyboard v2 shown to user; build scenes in reference style unless user says otherwise.
- Add palette #12 "Sky Brick" row to `research/COLOR_COMBOS.md` and a line to `research/looks_log.md` when the build starts.

## Next step
1. Copy engine files from `../reel_metro_under_river/site/` (engine.js, lib.js, fx.js, cta.js, index.html, a/) into `reel_jda/site/`; theme.json; `python ../tools/make_cues_js.py` (check usage first) for cues.js.
2. Write `site/scenes.js` on voice cues following script.md Beats (~20 scenes, ~4 s each like the reference). Reuse SVG defs from `sb/storyboard.html`. Cue times: grep `cue_words.json` (hook 0-9 s, offer 9.4-25 s, JDA 25.3-34 s, why builder 34.4-39 s, risk 39.5-46 s, 4 conditions 46-60.8 s, payoff 60.8-71.6 s, tax 71.7-79.5 s, close 80-89.8 s).
3. One contact sheet (`../tools/sheet.py`), fix, render GPU=1, thumbnail, YouTube text (youtube.txt ready, update if needed).

## Files
script.md, youtube.txt, reference_notes.md, look.md, storyboard.jpg, sb/, cue_words.json, vo.mp3, vo_orig.mp3 (untracked), vo_t.wav (ignored).

## Update 16 Dec 2026 (same session, user: "ithech banav")
- Built `site/scenes.js` (14 scenes + outro, reference-style street story), thumbnail `site/thumb.html` → `out/SRS_Dwell_JDA_thumbnail.jpg`.
- Final render: `out/SRS_Dwell_JDA.mp4` 1080x1920, 90.0 s, -14.8 LUFS (GPU=1, `out/run.sh`; audio.py needs `vo_t.f32`, made from vo_t.wav in run.sh).
- Waiting for: user watch + review notes. Palette #12 Sky Brick + looks_log line added.
- 16 Dec 2026: user watched the final video with sound: "ठीक आहे". Reel done; not posted (posting only on user's word).
