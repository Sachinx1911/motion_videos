---
name: blender-3d-marathi
description: Our own way to make 3D animated story videos (Marathi, 9:16 or 16:9) completely by code in Blender - own animation engine, lamp-headed village people with clothes, hair and jewellery, soft face acting, cloth and falling-object physics, village and nature sets, rain, fire, coded music, Marathi captions, checking and rendering, on Mac and Windows. Use it whenever the user asks for a 3D or Blender video, scene, character or physics test, "3D video banav", "Blender madhe kar", or a next video like Chimni. Nothing is paid, nothing is downloaded, no images are needed.
---

# Blender 3D videos, made by code

Everything here came out of real work on 27 Dec 2026: a 30 s story, a 5 s quality test, physics tests and a clothes test. Reuse it; do not start from zero and do not go back to approaches that failed (`references/lessons.md`).

Reply to the user in Marathi (Devanagari), short, "सर", English digits, no em dash. Code and files in English.

## Start (once per computer)

Mac: `python3`. Windows: `python`. `SKILL` = this folder.

```
python3 SKILL/scripts/make.py check
```

Needs Blender 5.x (tested on 5.3.1, Windows, RTX 3050 4 GB; the code has Mac paths and the Mac video encoder but has not been run on a Mac yet), ffmpeg with the `subtitles` filter, Python with numpy (only for music). If something is missing, tell the user the official source and ask before installing.

## The flow

1. **Story first, in words.** One idea, 8 to 10 shots, 2.5 to 3.5 s each. Shape: who and what everyone has → something goes wrong → the smallest one gives what they have → it nearly costs them → everyone wins → one line. Use simple actions from `references/acting.md`; avoid hands holding things.
2. **Tell the user the plan** in a short list (shots, people, place, length) with an honest time. Do not wait for images; everything is code.
3. **Copy the templates** (`templates/scene.py`, `caps.json`, `music.py`) into a new project folder outside this skill and write the scene. For 5 s, one file; for a full story read `examples/chimni_30sec/story.py`.
4. **5 s test first** when the look is new, then the full video.
5. **Build**: `make.py build scene.py` (10 to 60 s; clothes take most of it).
6. **Look**: `make.py stills out/scene.blend 0.3 1.2 2.5 ...`, one time per shot plus every contact, jump and cut. Open the sheet AND one full-size frame: small pictures hide bare clothes, hands over faces, dark faces. Fix, build again. Expect 2 to 4 rounds.
7. **Show the user the pictures** and wait for "ठीक" before a render longer than about 3 minutes.
8. **Preview**: `make.py render out/scene.blend --preview`, then **final** without `--preview`, in the background. It continues where it stopped; `--fresh` starts over; `--first/--last` renders one part.
9. **Sound**: `make.py music music.py`. **Join**: `make.py finish video.mp4 --caps caps.json --audio music.wav`.
10. **Check the finished file**: a sheet of frames around every cut, frame count, no empty frames, sound level (mean about -16 dB). Say that you cannot hear the music. Then send it, say what is still weak, and after a *final* video give the Instagram caption and YouTube title, description, tags.

## What is in the box

| File | What it gives |
|---|---|
| `scripts/engine.py` | `setup, F, key, load_library, act, pose, walk_to, face, away, shot, ground, day, burst, falling, finish` |
| `scripts/diya.py` | materials `clay, glow`, mesh builder `MB`, people `add(...)`, `flame, spark, house, tree_mesh, tower, night` |
| `scripts/fx.py` | acting `to, mood, hop, controls, bake`; `wind, fog, wet_plaza, well, vrindavan, cart, pots, bunting, sparks, fireflies` |
| `scripts/outfit.py` | clothes with physics `skirt, drape`, `hair, braid, flowers, rings, dot, earrings`; ready `dress_chimni(n), dress_ajoba(n)`; `simulate()` |
| `scripts/physics.py` | `floor, fall, bouncy, land_on, bake` |
| `scripts/village.py` | `build()`: the whole evening village (houses, trees, grass, rangoli, lamp tower) |
| `scripts/sound.py` | plucked tune, flute, pad, drum, wind, rain, whoosh, lamp sound, heartbeat |
| `scripts/make.py` | every command, same on Mac and Windows |
| `assets/` | 43 free CC0 movement clips by Quaternius (licence inside) |

Read when needed: `references/acting.md` (people, movement, faces), `references/physics.md` (cloth, falling, water, fire), `references/look.md` (light, camera, materials, sets), `references/lessons.md` (**read before the first build**: what failed and why; also what to improve next).

Examples that build as they are: `examples/chimni_30sec` (full story, 10 shots, 6 people, storm), `examples/chimni_5sec` (best acting and light), `examples/clothes_test`, `examples/falling_pots`, `make.py physics cloth|rigid|soft|water|fire`. Build a copy, not the one in the skill folder.

## Order inside a scene file (it matters)

`setup` → `from engine import *` → `load_library` → people `D.add` → clothes `O.dress_*` → set → `pose/act` → `fx.controls` → `mood/to/hop` → `fx.bake` → flames → light → `shot` → `finish` → `O.simulate()` and save (or `physics.bake()` when there are no clothes).

## Real times (RTX 3050)

| Step | Time |
|---|---|
| Build without clothes | 10 to 17 s |
| Clothes for 2 people, 3 to 4.4 s | 30 to 60 s |
| Preview, 3 s | 34 s |
| Full size, simple stage | 1 s a frame |
| Full size, village with fog and reflections | 1.75 s a frame, so 30 s takes about 27 min |

On another computer measure 10 frames first, then give the user a time.

## Rules from the user

- Do as much as possible by code so changes are quick. Never make him wait for images.
- One video, one session. Write a HANDOVER.md in the project folder.
- Ask before downloading, installing or paying. Commit and push only when he says so. The repo is public.
- Heavy work on the GPU, one GPU job at a time.
- Gods and goddesses only respectfully. Own stories, own names, never a copy of a reference video.
- People properly dressed, faces never covered by hands, no empty half screens.
