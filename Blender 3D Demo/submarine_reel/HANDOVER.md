# Submarine reel: hand-over (29 Dec 2026, night, Mac)
User, 29 Dec 2026: (1) the first storyboard (Windows PC) followed the reference too closely, make our own unique one with free things only; (2) the second one (`v2_vihir/`) was the right idea but looked like a cartoon: make it realistic, with the same things as the ghat truck video.
**Status, 30 Dec 2026, 01:32: STOPPED by the user for the night ("rahilele udya banvu"). His voice is in (`v3_real/vo.mp3`, 61.9 s, own new words in `script.md`), all times, captions and actions follow it (`times.py`). He has seen the first 48 s with voice (`out/film_voice_part1.mp4`), no notes yet. The long final render waits for his yes.**

## Do this next (in `v3_real/`)
1. Pictures in `out/pv/` for the NEW times: 11 and 14 complete; 15 and 13 missing (15 was built and stood in the queue, no picture yet). Then smoother ones for 1, 4, 10, 12 (theirs are old and stretched):
   `printf '%s\n' 15 13 | PC=36 SPP=24 OUT=pv xargs -n 1 -P 2 ./film.sh; python3 black.py pv; python3 join.py pv film_voice.mp4 540` = whole film with voice, 15 to 25 minutes.
   `printf '%s\n' 10 12 4 1 | PC=36 SPP=24 OUT=pvn xargs -n 1 -P 2 ./film.sh`, move the 4 folders from `out/pvn` over those in `out/pv`, join again, `python3 jumps.py`, `./cuts.sh pv`, look at strips. 20 to 30 minutes.
2. Check in shot 15 that the mouth follows the voice (`loud()`), and in 13 the fourth elephant that lands on "gol". Neither has been seen yet.
3. Show him the whole film, take notes.
4. Measure the final: `printf '%s\n' {1..15} | OUT=fin PC=75 SPP=64 FR=20,21,22 xargs -n 1 -P 2 ./film.sh`, the "each" numbers times the pictures of each shot. Tell him, wait for his yes, then the same without FR.
5. Sound effects and quiet music (not made).

## The idea ("Vihir")
A village well cut open, so earth and water are seen. Ganya is a young man of about 25 in a checked cotton shirt (v2: school boy; changed on purpose: no realistic child in danger). His partner is a goat. His submarine is a blue plastic drum "गण्या 1" with things from home: grinding stones (weight), water jars (tanks), cycle pump (pressure), table fan (propeller), cricket bats (fins). Pressure = elephants made of water: the drum is crushed, the thick steel ball is not. The real submarine is painted like an Indian truck. End: Ganya sweats at the window, fish and a board "नको!".
The words are our own since 30 Dec (`script.md`); the storyboard sheet still shows the old ones. The reference video is only on the Windows PC.

## How it is made (same method as the ghat reel)
Cycles on the graphics chip (Metal), real metres, Poly Haven photo textures and models (CC0), photo sky + sun, AgX. New here: people from MPFB 2.0.18 (free, extensions.blender.org) with MakeHuman CC0 skin and eyes; hair, brows, moustache, goat coat and grass are single strands; shirt and trousers are our own cut and fall by cloth physics; water with a light net on the walls and fog by depth.

## Files in `v3_real/`
- `story.py` one function a shot; `run.sh 4 7 15` renders these into `stills/` (`DRAFT=1 PC=30 SPP=20 ./run.sh 4` = quick look into `out/`). Build 5 to 25 s and 3 to 20 s a picture. Pictures queue on a lock and also wait for Blender jobs of other sessions.
- `real.py` materials, water, camera, model loader. `sets.py` well, village, house. `props.py` drum, dome, stones, jars, sea, fish, grass, hull paint. `human.py` Ganya: `human(face={...})`, `reach aim leg turn fingers`, `settle` (cloth). `animal.py` the goat. `sheet.py` makes the sheet. `t_*.py` single tests.
- `film.py`, `times.py`, `film.sh`, `check.sh`, `join.py` = the moving version, see below.
- `lib/` (900 MB, not in git). To get it again: `python3 getassets.py` (Poly Haven), `python3 getmh.py <patterns>` (MakeHuman, slow server), `blender -b -P lighttree.py` (lighter tree), MPFB zip unpacked to `lib/mpfb_x`. Blender must run with `BLENDER_USER_RESOURCES=$PWD/lib/bl` (run.sh does it), so the user's own Blender is not touched.

## The moving version (29 Dec 2026): built, whole-film preview made
**Watch: `v3_real/out/film_preview.mp4`** (old: 57 s, no sound, old words, black fins in 14 and 15; the new one is `film_voice.mp4`; `out/` is not in git: `./film.sh` + `join.py` make it again).
- `film.py`: functions `f1`..`f15`, one a shot. A shot is built once, then all its pictures come from the same Blender process. `./film.sh 6 7` renders shots; settings come before it: `PC=75 SPP=64 OUT=final ./film.sh 6` (PC = % of 1080x1920, SPP = samples, OUT = folder in `out/`, `FR=1-10` or `FR=1,40` only these, `AGAIN=1` also those that exist, `BLUR=0`, `DRY=1` only tries every movement, `BENCH=1` where the time goes). Pictures that exist are skipped, so a stopped render goes on where it was.
- `times.py`: shot times, spoken lines, labels. **Change the times here when the voice comes**: the movement in `film.py` is written for the lengths in `PLAN` and stretches to the new ones. Then `python3 join.py final film.mp4 1080` (lays `vo.mp3` under it if it is there).
- `./check.sh 3 9` = 6 small pictures of a shot in about 15 s, as a strip in `out/s03.jpg`. Do this after every change.
- Movement is Python, no keyframes: `on(f)` in `real.py` keeps functions f(t) that run before every frame, also between frames for motion blur (`sub=False`: only on whole frames, for heavy meshes). `Mat.clock()` = time inside a material (light net, ripples, light shafts).
- Ganya (`human.py`): `act(h, pose, dur, face)`: pose(h, t) sets the bones, cloth physics runs once and is kept in `out/cache/` (key = text of the pose function, so a changed pose is worked out again, 15 to 50 s a shot). `setface`: blink, open, smile, brows, lookx, looky ... blend while it runs.
- Goat (`animal.py`): `goat(..., act=lambda t: dict(idle(t), nod=.., neck=.., jaw=.., earl=.., legs=(..), tail=.., blink=..))`; skin, every hair, horns, eyes and bell follow. `t_goatrig.py` tests it.
- Water: `ripple` + `WAVE` (well, splash rings), `swell` (sea), `stream` (bubbles, drops: fly, slow down, rise), `melt` (thrown water that is built anew for every picture: shot 10 jet, shot 4 splash).

### What cost time or went wrong, do not repeat
- The fog of `soak()` is an emission: Cycles took all 2 million triangles as lamps. `emission_sampling = NONE` on all materials: preview picture 5.5 s to 1.5 s, 1080p from 50 s to 29 s, same look.
- `garment()` gives the points of the shirt in another order in every run: cached cloth is matched by the place on the cut cloth (`RS`), otherwise collar and hem are in shreds.
- An area lamp near the water surface draws a white line on the horizon: the far wall is a plain glow now.
- Queue: `wait_gpu` must not wait for our own `film.py` runs (they waited for each other).
Fixed as asked: shot 11 goat stands on a big tyre and they no longer cut into each other; shot 14 submarine is old: rust, weed, rivets, dents, dull brass, tyres as fenders.

Found in the whole preview: fins of the fish went black for some pictures in a long run (never when the picture was rendered alone). A new material did not help; the fins now have a thickness modifier (test on the same 58 pictures: 8 black without, 0 with). `black.py` finds such pictures: run it after every long render. Shot 15: elbow went through the goat's nose -> elbow forward, goat further back, it looks away during the wipe. So always look at strips of the WHOLE run, not only at single pictures. `cuts.sh` puts the pictures on both sides of every cut side by side, `jumps.py` finds jumps.
Never more than two Blender jobs of ours at a time (5 at once = everything three times slower).

### Measured time
Only shot 6 was measured, with nothing else running: 810x1440 with 64 samples 19 s a picture, with 32 samples 13.9 s; 1080x1920 with 64 samples 29.1 s. The film is now 1495 pictures: from shot 6 alone about 8 h, 6 h and 12 h. NOT measured over all shots. Other sessions using Blender make it 2 to 3 times slower.

## Open decisions (user)
1 storyboard: OK given 29 Dec 2026, 2 voice: given 30 Dec, 3 script: reworded, `script.md`.
Older versions stay as they were, not used: `v2_vihir/` and `board.py`, `hero.py`, `kit.py`, `storyboard.jpg`.
