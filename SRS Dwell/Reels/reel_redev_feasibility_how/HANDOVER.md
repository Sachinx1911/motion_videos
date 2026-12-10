# HANDOVER — Feasibility कसा काढायचा? (redev #5b) · 7 Dec 2026
## Done
- Script FINAL (approved 7 Dec) in `script.md` (+ copy `../scripts/22_Feasibility_Report_Kasa_Kadhaycha.md`); facts `research.md`; plan `plan.md`; storyboard `storyboard.md` (approved).
- Voice Bunty `vo_orig.mp3` 165.4 s → `vo_t.wav` 148.8 s; cues `cue_words.json` → `site/cues.js`.
- Look `look.md` (white fading grid, pinned हिशोब sheet, tear-off); looks_log line added.
- Final `out/SRS_Dwell_Feasibility_Tumhich_Kadha.mp4`: 151.2 s, 1080x1920, -15.5 LUFS, 38 MB. QC sheet `out/qc.jpg` checked. Also in "All videos & thumbnails" (Redev_Feasibility_How_2026-12-07).
- Thumbnail `out/SRS_Dwell_Feasibility_Kasa_Kadhaycha_thumbnail.jpg` (`site/thumb.html`). Caption in script.md "## Short caption"; YouTube in script.md "## YouTube" + `youtube.txt`.
- Commands: `render.py sfx 0 0 out/sfx.json` → `END=151.22 audio.py` → 4 parts `GPU=1 render.py video a b out/pN.mp4` (0/37.8/75.6/113.4/151.22) → concat `out/full.mp4` → 2-pass x264 1850k + mix.m4a.
## Open
- User to confirm 0:35 voice says "चारशे" (Whisper heard "4") and watch once with sound.
- After posting: mark topic done on content-list page (artifact 5761d679-8257-4b13-9c22-19151a5ec2dc, collection `topics`) if a doc exists; TOPICS_TRACKER status.
- Private feasibility workbooks the user shared (NAS) were reference only: never commit or show any of their details.
