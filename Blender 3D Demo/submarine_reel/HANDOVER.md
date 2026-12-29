# Submarine reel: hand-over (29 Dec 2026)
Prompt: `Downloads/Submarine Reel - Prompt.txt`. User, 29 Dec 2026: do NOT copy the reference same to same; use it only as a guide, use the free props we already have, do not lose time on exact models.
**Status: storyboard sent, waiting for the user's OK. No video render before that (hard rule).**

## Files
- `kit.py` mesh builder, underwater haze and light net (node group SEA), sky, sea, island, pier, coral, animals, submarines, barrel + parts, arrows, bubbles, splash. All our own code.
- `hero.py` hero: MPFB base human + clothes, hair, moustache by code. `H.reach / hand / fingers / face / look / turn`. Use rig `mixamo_unity`; the plain `mixamo` weight file has empty palms.
- `board.py` 15 shots, one function each: `bash run.sh board.py A 50 [03 07 ...]`. `sheet.py` makes `storyboard.jpg`. `test_hero.py` makes the face pictures.
- Look B (white shirt, topi) exists in `hero.py` LOOKS, not rendered yet.

## Measured
15 stills at 50% size, 16 samples: about 1 s each including pose; world build 3.5 s. Video time per frame not measured yet.

## To fix in the moving version
Shot 1 nail star hides the head; shot 4 splash must come after the fall; shot 11 fins hide the propeller, turn the barrel more; shot 15 camera closer to the face; crown splash too spiky and drops too white; hero slightly dark under the dome; label lines to objects not drawn yet.

## Open decisions (user)
1 storyboard OK, 2 name and look of the hero, 3 voice: repo uses ElevenLabs "Bunty", user records it as `vo.mp3` (no Marathi voice is installed here). Khand font is not installed; Mukta ExtraBold used instead.
Before posting: script is someone else's, ask once whether to reword it.
No downloads were made. Free Sketchfab models were looked at (CC BY) but are not needed now.
