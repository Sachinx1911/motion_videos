# Submarine reel: hand-over (29 Dec 2026, night, Mac)
User, 29 Dec 2026: (1) the first storyboard (Windows PC) followed the reference too closely, make our own unique one with free things only; (2) the second one (`v2_vihir/`) was the right idea but looked like a cartoon: make it realistic, with the same things as the ghat truck video.
**Status: realistic storyboard `v3_real/storyboard_v3.jpg` approved by the user on 29 Dec 2026 ("OK, pudhe ja"). Next: the moving version, see below.**

## The idea ("Vihir")
A village well cut open, so earth and water are seen. Ganya is a young man of about 25 in a checked cotton shirt (v2: school boy; changed on purpose: no realistic child in danger). His partner is a goat. His submarine is a blue plastic drum "गण्या 1" with things from home: grinding stones (weight), water jars (tanks), cycle pump (pressure), table fan (propeller), cricket bats (fins). Pressure = elephants made of water: the drum is crushed, the thick steel ball is not. The real submarine is painted like an Indian truck. End: Ganya sweats at the window, fish and a board "नको!".
Script lines are the same as in the first storyboard (taken from the old `sheet.py`; the full prompt file is only on the Windows PC).

## How it is made (same method as the ghat reel)
Cycles on the graphics chip (Metal), real metres, Poly Haven photo textures and models (CC0), photo sky + sun, AgX. New here: people from MPFB 2.0.18 (free, extensions.blender.org) with MakeHuman CC0 skin and eyes; hair, brows, moustache, goat coat and grass are single strands; shirt and trousers are our own cut and fall by cloth physics; water with a light net on the walls and fog by depth.

## Files in `v3_real/`
- `story.py` one function a shot; `run.sh 4 7 15` renders these into `stills/` (`DRAFT=1 PC=30 SPP=20 ./run.sh 4` = quick look into `out/`). Build 5 to 25 s and 3 to 20 s a picture. Pictures queue on a lock and also wait for Blender jobs of other sessions.
- `real.py` materials, water, camera, model loader. `sets.py` well, village, house. `props.py` drum, dome, stones, jars, sea, fish, grass, hull paint. `human.py` Ganya: `human(face={...})`, `reach aim leg turn fingers`, `settle` (cloth). `animal.py` the goat. `sheet.py` makes the sheet. `t_*.py` single tests.
- `lib/` (900 MB, not in git). To get it again: `python3 getassets.py` (Poly Haven), `python3 getmh.py <patterns>` (MakeHuman, slow server), `blender -b -P lighttree.py` (lighter tree), MPFB zip unpacked to `lib/mpfb_x`. Blender must run with `BLENDER_USER_RESOURCES=$PWD/lib/bl` (run.sh does it), so the user's own Blender is not touched.

## Next step: the moving version (nothing of it is built yet)
Order: one test shot first (6: stones, drum sinks), then the others, then a small preview of the whole film for the user, then the final render only after telling him the measured time.
1. `story.py` makes one still per run. Add a mode that builds a shot once and renders its frames in the same Blender process (build is 5 to 40 s). Shot times are in `sheet.py` (list T, 57 s in all); they change when the voice comes.
2. Easy movement: the `craft` group, camera, jars' water level, pump, fan, bubbles, drops, fish, boat, big submarine: plain keyframes.
3. Ganya has a real rig (`human.py`: `reach aim turn fingers`). `settle()` bakes the cloth to one pose and then REMOVES the cloth and armature modifiers from the clothes: for movement keep them and use a cached simulation. Face is baked into the mesh from `face={...}`: blinking and talking need two shapes to blend. Hair hangs on the head bone and follows it.
4. The goat has NO rig: pose is an argument of `goat()`, body is one fused mesh, fur is laid on it once. Needs bones for neck, head, jaw, ears, legs, and fur that follows the skin.
5. Water: surface shape and light net are fixed; give both a time value. Jet in shot 10 is one frozen shape: rebuild it per frame or use changing noise.
6. Time: the stills took 20 to 38 s each at 810x1440, 64 samples; the quick looks 2 to 7 s at 324x576, 20 samples. Per-frame time in a running film is NOT measured. 57 s is 1368 frames at 24 a second, so measure 10 frames before promising anything.
Known faults to fix on the way: shot 11 tyre and goat cut into each other, shot 14 submarine looks a little like a toy (offer: older, more rust).

## Open decisions (user)
1 storyboard: OK given 29 Dec 2026, 2 voice (repo uses ElevenLabs "Bunty", he gives `vo.mp3`), 3 reword the script or not (it is someone else's; advice: yes, before the voice).
Older versions stay as they were, not used: `v2_vihir/` and `board.py`, `hero.py`, `kit.py`, `storyboard.jpg`.
