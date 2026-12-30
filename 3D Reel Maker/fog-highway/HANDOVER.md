**Film finished 30 Dec 2026 (final, cover, `post.md`). Left: the user's notes, if any.**

Read `STATUS.md` here, then `../3d-reel-skill/3d-realistic-reel/SKILL.md` and its `references/camera.md`. Continue at the step named in STATUS.md.
User rules: Marathi replies, "सर"; no final render, no spending, no git push without a yes; never speed the voice up; one GPU job at a time on this Mac (look with `pgrep -fl MacOS/Blender` first, other sessions render too), else `R3D_DEVICE=CPU`; textures: `R3D_PH="<repo>/3D Reel Maker/ghat-sample/src/ph"`.
After this film: write what the skill lacked into the skill, rebuild its ZIP, then the skill is final (Windows is still untested).

## On another computer (office laptop, Windows)
Not in git, so do this once there (repo root = the `motion_videos` folder; `S` = `3D Reel Maker/3d-reel-skill/3d-realistic-reel/scripts`; quote the paths, they have spaces):
1. `git pull`
2. Blender 5.3 installed, laptop on the charger.
3. `python "S/reel.py" doctor`, then `python "S/reel.py" gpu` (finds Blender and the card; the first time takes minutes).
4. `python "S/reel.py" textures` (free textures, about 144 MB, go to `~/.3d-reel/ph`; do not set `R3D_PH`).
5. `python "S/reel.py" one "3D Reel Maker/fog-highway" 06:0.5` : one picture; compare it with shot 06 in `out/storyboard.jpg` before anything longer.
6. `... time "3D Reel Maker/fog-highway"` : real hours of the final on that laptop. Then go on with B6 in STATUS.md (`rough`, show, OK).
`out/words.json` is in git: `voice` need not run again. The skill was never run on Windows: write every fault into STATUS.md.
Finished pictures are kept in `out/final`; a stopped render goes on where it was. They are not in git: finish the final on one computer.
