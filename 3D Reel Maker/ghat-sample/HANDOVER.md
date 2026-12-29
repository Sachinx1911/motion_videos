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

## Next steps (stopped by the user on 29 Dec 2026, to continue the next day)
1. Shot 3 hands: rebuilt on 29 Dec 2026 on the Mac (`fist` in `src/truck.py`, hands at 138 and 42 degrees, fingers around the rim, bent thumb, browner skin, round sleeves). Picture: `final_samples/shot03_hands_v2.jpg`. The user said OK on 29 Dec 2026. Quick look at the hands only: `bash bl.sh test_hands.py /tmp/x 50 16 shot left side`.
2. Back of the truck: the iron hinge covers the "U" of "USE DIPPER" (`src/tex.py`, last line: move the words up or to the side).
3. The user has seen draft 2 and the samples in `final_samples/`; the final render has NOT been approved yet.
4. Final: `bash bl.sh anim.py <abs>/final_frames 150 32 1 01 ... 14` (150 = 1080x1920; 32 samples looked nearly the same as 64). Measured 13 to 16 s a picture, 1842 pictures, about 6 to 8 hours: run at night, no other render at the same time. comp.py needs STEP=1 and the new frames folder; run `CHECK=1 ... 06` with step 1 so `ramp.json` has every frame.
5. Ask which logo goes at the end (none now). With the final give the Insta caption and YouTube title, description, tags.
6. Textures `src/ph/` (144 MB) and frames are not in git: `python getph.py` downloads the textures again.

## On the Mac (29 Dec 2026)
- Blender 5.3.1 is at `/Applications/Blender 5.3.app` (5.2.2 stays for the other videos). `bl.sh` and `kit.py` pick Mac or Windows by themselves (Metal + OpenImageDenoise / OptiX).
- Textures are downloaded (`src/ph/`, ignored by git). With python.org Python: `SSL_CERT_FILE=/etc/ssl/cert.pem python3 getph.py sheet.jpg`.
- Measured (M4, 150 %, 32 samples): shot 3 about 30 s a picture. The first render after a Blender install takes some minutes more. The other shots are not measured.
- Disk was 99 % full (about 8 GB free): make room before the final.
- Shot 9 checked on 29 Dec 2026 with the new skill engine: no sky at the table edge any more. In the skill's copy of this reel the last caption sits lower (y 1570), so it no longer covers the truck; `src/comp.py` here still has 1430.
