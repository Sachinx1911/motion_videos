# HANDOVER — RERA: 2016 आधी vs नंतर — REMAKE in our style (8 Dec 2026)

## User decisions
- "documentary style nako" → remake same script + same voice in our style, storyboard first.
- Storyboard v1 (teal slider) rejected: "redevelopment madhe kiti jast area (Feasibility) chi style use kar" → v2. v3 (tracing table variant) rejected: "agodar cha chan toch kar ani video banav" → built v2. Files: `storyboard/` (sb.html, storyboard.jpg, storyboard.md; old_slider/, old_v3_tracing/, old_v2_mat/ copy).
- Windows: render with GPU=1 (checked nvidia-smi).

## Done
- New `site/` = Feasibility engine (engine/fx/lib/cta/index copied from reel_redev_feasibility) + new `site/scenes.js` (code-drawn iso model, 12 sections, cues from the same `site/cues.js`). `look.md` rewritten, looks_log line added.
- Old documentary board build kept: `site_board/`, render + thumb in `out/old_board_version/`.
- QC: overlap.py (only intended coin / stamp overlaps), textsize.py (only sources line small), contact sheets `out/sheet.jpg` (dev frames) and `out/qc.jpg` (final).
- Audio `out/mix.m4a` -15.5 LUFS (`render.py sfx` → `END=130.66 audio.py`). Render GPU=1 4 parts p1-p4 (0/32.665/65.33/97.995/130.66) → `out/full.mp4` → 2-pass 1850k.
- Final: `out/RERA आधी आणि नंतर - Flat खरेदीचे 6 नियम बदलले.mp4` (130.66 s, 33.6 MB) + `- thumbnail.jpg` (site/thumb.html: question + big 6 + one pill). Both copied to `All videos & thumbnails/` (replaced the board version).
- YouTube text unchanged (script.md ## YouTube, youtube.txt), captions.srt unchanged (same voice).

## Next
- Wait for the user's notes after watching; fix in site/scenes.js, re-render same commands (fresh session: "HANDOVER.md vachun pudhe chalu kar").
