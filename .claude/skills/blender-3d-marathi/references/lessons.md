# What went wrong, and what to do instead

## Direction
- **Images turned into 3D (AI face to mesh, reference sheets)**: hole in the face, blank eyes, hours of waiting. The user stopped it. Make people by code.
- **Too real or a cheap doll look** both failed. Simple clay people with strong faces worked: "एकदम छान झाले आहे".
- **Long planning before something to see** loses him. Show a 5 s piece early.

## Blender 5.3 traps
| What happened | Do this |
|---|---|
| Streak across the picture | With motion blur never move an object away in one frame; shrink it to .001 where it is |
| Ghost of the next shot at cuts | `motion_blur_position = 'START'` |
| Build took over 100 s | `ray_cast` on an object recalculates the scene each time: use BVHTree; merge grass into one mesh |
| Sparks looked like straight lines | `fx.sparks` (slow down, fall, shrink), not a particle burst |
| Rain drops like white knives | Drops in front of the lens: density 5, small flakes, keep them 1.5 m from the camera |
| Clothes looked like a swimsuit | Found only at full size. Always look at one full-size frame |
| Old picture taken for the new one | Delete the old sheet before building; `make.py` stops on errors |
| Flame pale | Emission too high, see look.md |
| `action.fcurves` missing | Blender 5 keeps curves in layers: `engine.curves(action)` |
| Too long estimate or too short | Render 10 frames, multiply, then tell him |

## Checking
Frames per shot, every cut (3 frames before and after), every jump and contact, one full-size frame per shot, number of frames, empty files, sound level. A stopped render can leave an empty last frame: delete it and render again.

## Mac and Windows
- Windows: `PYTHONIOENCODING=utf-8`, `python`. Mac: `python3`, Blender in /Applications.
- ffmpeg is called from the project folder with relative paths, because `C:` breaks the subtitles filter.
- Encoder is chosen by itself: NVIDIA, Apple, or the plain one.
- Keep files under 100 MB for GitHub; .blend with baked clothes is about 60 MB for 4.4 s.

## Still to improve (next work)
1. Clothes for the other four people (Nila, Hirva, Piva, Lal), then version 2 of the 30 s story with `village.py`, `fx.py`, `outfit.py`.
2. Smoother flame outline and less shine on the forehead.
3. Rangoli flat like powder instead of thick petals; mud with real texture and no white rim on puddles.
4. The "flame almost dies" moment 2 s long, camera slightly above the bowl.
5. Better water. Hands that hold things. Voice-over: none here, the user may record his own; then cut the shots to his voice.
