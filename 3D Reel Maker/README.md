# 3D Reel Maker (copied 29 Dec 2026 from the Windows laptop)
Work copy of `D:\website projects\Motion Video\3d-reel-maker` so it can be continued on another computer. The laptop folder is outside git: after working here, copy changes back (or keep working only here).
- `ghat-sample/` brake-fail escape ramp reel (Blender). Read its HANDOVER.md first. Draft 2 done, final not rendered.
- `3d-reel-skill/` the way we make these reels as an installable skill for other people (source folder + `3d-realistic-reel.zip`, `HOW_TO_INSTALL.md` in Marathi). After a change in the source make the zip again.
- `lift-arsa/` lift mirror reel, Chrome (Three.js) version. `lift-blender/` same reel, Blender version.
- `referance/NOTES.md` what the 4 reference reels do.

Not in git (this repo is public): reference reels, Brand Kit, Growth kit, handbook, the 3d-reel-maker SKILL.md, picture frames.

To render `ghat-sample` elsewhere:
1. Textures: `mkdir ghat-sample/src/ph`, then `python getph.py sheet.jpg` inside `ghat-sample/src` (Poly Haven, CC0, about 144 MB).
2. `src/bl.sh` has the Windows Blender path; on a Mac use `/Applications/Blender.app/Contents/MacOS/Blender`.
3. `lift-arsa/src/music.py` has Windows paths to the sound effects folder. `ghat-sample/src/tex.py` needs Windows fonts; its pictures are already in `src/tex`.
4. The draft frames are not here, so a new render starts from the first frame.
