# HANDOVER — reel_redev_paaa (PAAA म्हणजे काय?, series 2/4)
Updated 5 Dec 2026.

## Done
- Step 2 Script: `script.md` (162 voice words). Stamp duty left out (Bombay HC 2023 said Rs 100, later changes not confirmed). "Don't vacate" framed as caution, not law. User approved by making the voice.
- Step 3 Voice: Rohit - Warm Indian Narrator → `vo_orig.mp3` (73.7 s). atempo 1.055 → `vo.mp3`, trim.py → `vo_t.wav` 65.55 s = 2.47 words/s. Whisper skipped 48.6-62.7 s; re-transcribed that piece alone (scratch) and merged into `cue_words.json` (167 words). `site/cues.js` made (make_cues_js.py, 19 interpolated). The word-count line was moved from the ElevenLabs block to Notes.
- Step 4 Look APPROVED 5 Dec 2026 ("Theek, banav"): `look.md` "Majhi khidki" (dusk lavender city, cut-section dollhouse tower, amber flat #ffb347 + plum #5b3b8c, zoom-through-window + door opens), `theme.json`, line in research/looks_log.md. `pipeline.json` script_ok.

- Step 6 Animation DONE: `site/` (engine/fx/lib/cta + fonts/logo copied from reel_redev_da, new index.html CSS "Majhi khidki"), `site/scenes.js` sections S0-S10 on Q() cues (END = last word + 2.6 s ≈ 67.9 s); WIN (zoom-through-window) at S3,S5,S8, DOOR at S7. Contact sheet checked (out/sheet.jpg); fixes: tower zoom 1.6, loop-1 cards, form label width. Shots: `python ../tools/render.py shots t1,t2 0 out/sh`. Preview: http://localhost:4546/r/reel_redev_paaa/site/index.html

## Next step (old)
- On look OK: step 6 animation. Copy site/ setup (engine/fx/lib/cta, fonts, logo, index.html shell) from reel_redev_da/site by grep/ls, not cat; new CSS + scenes.js on Q() cues (cue times in look.md scene list). Contact sheet → Studio preview → user notes → render (on "render kar") → thumbnail (English) → YouTube title/description/tags in script.md "## YouTube" → commit. No push.

- Step 8 Render 5 Dec 2026 (user "Render kar", no review notes): `out/SRS_Dwell_redev_paaa.mp4` 67.7 s, 1080x1920, -14.8 LUFS, 26.6 MB (Studio render API: GET /api/reel_redev_paaa/timeline?end=67.74 → POST /api/reel_redev_paaa/render {end,clips}). Thumbnail `out/SRS_Dwell_PAAA_thumbnail.jpg` from `site/thumb.html` (English); v2 5 Dec 2026: user said no lavender/purple, now navy + gold + one red pill. Caption + "## YouTube" (title, description, tags) in script.md.

## Now
- QC: user approved the render 5 Dec 2026 ("Barobar aahe, commit kar"); pipeline.json watched=true. Committed. Next: push only on "Push kar".

## Rules for this reel
- Work only in reel_redev_paaa/. Do not touch reel_redev_da/. No numbers for rent/carpet/dates (values on screen as "उदा."). End card "माहितीसाठी, कायदेशीर सल्ला नाही".
