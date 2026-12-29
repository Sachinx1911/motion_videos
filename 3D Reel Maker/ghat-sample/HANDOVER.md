# Ghat brake-fail reel (escape ramp): state on 29 Dec 2026
- Draft: `draft/draft.mp4` (61.4 s, frames drawn at 540x960, 15 per second, 20 samples). Voice: `draft/vo.mp3` (Bunty, 59.6 s). Shot lengths: `src/durations.json`.
- Build: `src/anim.py` (14 shots, real physics) -> frames; `src/comp.py vo.mp3` -> text (Chrome), sound (code), join. `src/bl.sh` runs Blender. Give absolute output paths (a relative path went to C:\storyboard).
- Render: `bash bl.sh anim.py <abs>/frames <percent> <samples> <step> [shot]`; step 1 = 30 pictures a second. comp.py STEP must match. Finished pictures are skipped, so use a new folder for the final.
- Before the final: in anim.py let DUR take every shot length from durations.json (01-05 still use the old lengths for motion).
- Known faults: hands in shot 3 not real enough; shot 9 table edge showed sky (table enlarged in code, not rendered yet); no logo card (which logo is not decided).
- Facts: 24 s and 70 m are our own calculation (16 t, 6.5 % slope, .25 g gravel + 10 % climb). No confirmed Indian ramp found: do not name a ghat.
- Textures: `src/ph/` from polyhaven.com (CC0). Old version of code: `src_v1_backup/`. Old frames: `draft/old/`.

## Draft 2 (29 Dec 2026, evening)
- Fixed after the user's review: hanging pedals, truck never touches a car, push in to the ramp + pull back in shot 6, ease in/out on all cameras. Draft 1 is in `draft/old/`.
- `CHECK=1 bash bl.sh anim.py <out> 50 8 2 02|05|06|13` measures overlaps on every frame drawn (step 2) and rewrites `ramp.json` (arrow position in shot 6; for step 1 it needs every frame).
- Shot 9 stood still for a moment at its start; camera fixed in code, not rendered yet.
- DUR now takes all lengths from durations.json.
