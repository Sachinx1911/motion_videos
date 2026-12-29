# Submarine reel: hand-over (29 Dec 2026, evening, Mac)
User, 29 Dec 2026: the first storyboard (Windows PC) followed the reference too closely. He asked for our own unique storyboard for the same script, with free things only.
**Status: new storyboard `v2_vihir/storyboard_v2.jpg` made, waiting for his OK. No video render before that (hard rule).**

## The idea ("Vihir")
A village well cut open like a cake, so earth and water are seen. Ganya is a school boy, his partner is a white goat (Sangamneri). His submarine is a blue house drum "गण्या 1" with things from home: grinding stones (weight), 20 litre water jars (tanks), cycle pump (pressure), table fan (propeller), cricket bats (fins). Water pressure = blue water elephants standing on it: the drum is crushed, the thick steel ball is not. The real submarine is painted like an Indian truck. End: goat and fish, board "नको!".
Script lines are the same as in the first storyboard (taken from the old `sheet.py`; the full prompt file is only on the Windows PC).

## Files in `v2_vihir/`
- `parts.py` all models, own code, on top of the skill `blender-3d-studio`. `story.py` 15 pictures, one a second, sets 40 m apart. `sheet.py` makes the sheet from `stills/`. `test.py` model sheet.
- `SK=.claude/skills/blender-3d-studio/scripts/make.py`; `ONLY="7 11" python3 $SK build story.py` builds just these pictures (about 10 s, all 15 about 25 s); `python3 $SK look out/story.blend 6.5 10.5` renders them (picture n is at n-0.5 s; all 15 about 35 s); copy `out/look/s_NN.jpg` to `stills/`, then `python3 sheet.py`.
- Nothing downloaded, nothing paid, MPFB not needed. Runs on the Mac with Blender 5.2.2. `out/` is not in git.

## For the moving version
Elephants need softer joints (ear and body overlap shows), shot 5 needs clearer yellow air inside the drum, Ganya does not tilt with the drum yet (shots 4, 6, 10), people hold nothing really (shot 15 handle is only near his hand), water column in shot 10 is one smooth piece. Video time per frame not measured.

## Open decisions (user)
1 storyboard OK, 2 voice (repo uses ElevenLabs "Bunty", he gives `vo.mp3`), 3 reword the script or not (it is someone else's; advice: yes, before the voice).
The old version (`board.py`, `hero.py`, `kit.py`, `storyboard.jpg`) stays as it was, not used.
