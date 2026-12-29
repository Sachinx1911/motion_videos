# lift-arsa (29 Dec 2026): first 3D test reel with the 3d-reel-maker skill, Chrome way
- reel.mp4 = v2 with voice (44.5 s, 30 fps, -14 LUFS). reel_v1_no_voice.mp4 = first test (51 s). Waiting for the user's notes.
- Voice: vo.mp3 (Kalyani, 42.6 s, speed not changed), embedded in reel.html; Load VO replaces it.
- Voice timing: TL table in src/reel.js (start, end, speed of each of 22 shots); the same table is in src/music.py. Times in script.md are the v1 times.
- Change loop: edit src/reel.js, `python src/build.py`, `python -X utf8 src/check.py outdir [times]`, `python -X utf8 src/export.py` (about 25 s).
- Weak: toy-like people with little acting, the empty lift shot (24.2-25.5) is plain.
- User decision: try the Chrome way first, then decide how to work in Blender. Not in git.
