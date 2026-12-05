# HANDOVER — reel_redev_da (DA म्हणजे काय?, series 1/4)
Updated 5 Dec 2026.

## Done
- Step 2 Script: `script.md` draft 1 (186 voice words → ~74 s), ElevenLabs block, Beats, fact table (79A directions 4 July 2019: 51% of total members in SGM, DA + PAAA registered, BG 20% of project value, 2 yr / 3 yr exceptional), caption.

- Step 3 Voice: Rohit - Warm Indian Narrator (ElevenLabs) → `vo_orig.mp3` (84.7 s). atempo 1.055 → `vo.mp3`, trim.py → `vo_t.wav` 75.1 s = 2.48 words/s. Studio `pipeline.json` script_ok.

- Voice check: cue_words.json (195 words) — 51, दोन वर्ष / तीन, 20 टक्के, सात all spoken right.
- Step 4 Look PROPOSED: `look.md` "Site sakal" (sunrise construction site, orange #ff7a1a + teal #0e7c7b, crane swing transition), `theme.json`, line in research/looks_log.md. Waiting for user OK, then step 6 animation (site/scenes.js on cues; copy site/ setup pattern from reel_repo_rate by grep, not cat).

- Look APPROVED 5 Dec 2026 ("Theek, banav").
- Step 6 Animation DONE: `site/` (engine/fx/lib/cta + fonts/logo copied from reel_repo_rate, new index.html CSS "Site sakal"), `site/cues.js` (make_cues_js.py; the "(186 words...)" line moved out of the ElevenLabs block into Notes so it is not read as words), `site/scenes.js` (sections S0-S9 on Q() cues, END 77.3 s; crane-swing transitions at S3,S4,S5,S7, blueprint roll at S6). Contact sheet checked (out/sheet.jpg). Preview: http://localhost:4546/r/reel_redev_da/site/index.html

- Step 8 Render 5 Dec 2026 (user "Render kar", no review notes given): `out/SRS_Dwell_redev_da.mp4` 77.3 s, 1080x1920, -14.8 LUFS (Studio render API). Thumbnail `out/SRS_Dwell_DA_thumbnail.jpg` from `site/thumb.html` (English, like repo rate). Caption in script.md.

- QC: user approved the render 5 Dec 2026 ("Barobar aahe"); pipeline.json watched=true. Committed 17f409d.

## Next
- Push only on "Push kar". Optional: YouTube title/description/tags. (done) QC: user watches once with sound ("✓ मी बघितला"); any notes → fix + re-render. Optional YouTube title/description (see reel_repo_rate/script.md "## YouTube"). Push only on "Push kar".
- (old) Step 7: user reviews in Studio (N → click → note); fix notes in scenes.js. Then step 8 render (user "render kar"), thumbnail, caption (in script.md), commit. Push only on "Push kar".

## Waiting on user (old)
- Script APPROVED by user 5 Dec 2026 ("ok barobar ahe"). Now: ElevenLabs voice (Bunty) → `vo.mp3` dropped in Studio.

## Next step
- After vo.mp3: check numbers spoken right (एक्कावन्न टक्के, वीस टक्के, दोन/तीन वर्ष), word timings, then step 4 look (new look, LOOK_REMIX.md, log in research/looks_log.md).

## Rules for this reel
- DA only; PAAA just a tease to part 2. No numbers for rent/corpus/extra area. "माहितीसाठी, कायदेशीर सल्ला नाही" on screen at end.
- Parts 2-4 (t0512b/c/d) each get their own session.
