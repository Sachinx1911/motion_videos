# Direction sheet: movement, light, camera, sound, decided before any code
A film looks cheap when nobody decided: everything moves at one speed, everything is equally bright, nothing is heard. So after the script is final, write this sheet, then build. In B4 the user hears it told in words; keep the table in STATUS.md.

## One line for the film
Hero (the one thing we watch) · what is different about it at the end · the strongest second (about two thirds in) · 3 or 4 colours · the last picture, one that people would keep.

## One row for each shot
| Shot, seconds | Movement | Light | Camera | Sound |
|---|---|---|---|---|
| 06, 4.2 s | rest .5, goes back a little .4, moves, lands at 2.4, cable swings until 3.4 | lamp on the lever first, then on the gate | begins wide, close when it lands | creak from .5, music silent 1.9 to 2.4, clang at 2.4 |

Read each column alone from top to bottom. A column that says the same in every row = that part of the film is not directed yet.

## Movement
Code: `lib/motion.py`, times: `motion.md`.
- Big action: `act(t,start,secs,pull=.10,land='heavy')`. It goes back first, then moves, and touches down exactly at `start+secs`. Kinds: `soft heavy light drop`. No `pull` for vehicles that brake, for water, for falling things.
- What hangs on it: `g=trail(lambda t:act(t,1,1.2),hz=1.5)`, then `tag.rotation_euler.x=g(t)`: at rest 0, stays behind, swings past, comes to rest. At least one loose part in every shot with a big movement. `Spring` when you know the push, `trail` when you know the movement.
- Parts of one thing start .05 to .15 s apart. A move that is over in 3 pictures was not seen: door or lid about 1 s, a jump .5 s.

## Light
- One brightest place, on the thing we should look at; the rest about half as bright. When the story goes to another thing, the light goes there first, .2 to .4 s before the camera.
- The light itself changes once or twice in the film: a lamp goes on, a cloud passes, a door opens. Lamp strength by `at(t,...)` in the pose: `lamp.data.energy=60*at(t,1.2,.5)`.
- Glass, smoke, leaves, water: light from behind.

## Camera
`camera.md`. For this sheet only: why does it move, and it arrives just AFTER the action, not before it.

## Sound (story.json, each shot: "sound":[...])
- Every movement that is seen is heard, in the sound of its material. Touch: `knock` wood, `clunk` latch, `clang` metal, `glass`, `tap`, `thud` heavy and dull, `boom`. Move: `air whoosh paper slide creak`. Water: `drop splash water rain`. Electric: `spark hum click`. Feeling: `chime riser`. Machine and nature: `engine wind hiss horn rocks birds rumble`.
- The touch sits exactly on the second of landing. A whoosh sits with its loudest moment on the quickest moment: `{"kind":"whoosh","at":1.5,"on":"peak"}`. A riser ends on the moment: `{"kind":"riser","at":2.4,"on":"end"}`. Big things `"size":1.5`, small ones `.7`.
- Just before the strongest moment the music is silent: `"hush":[1.9,.5]` in that shot (from second, how long). Once, at most twice in a film.
- The strongest moment is the loudest. The voice is always clearly above all of it. About one sound a second at most; 4 within half a second is noise.

## Afterwards
`reel.py judge FOLDER` counts what can be counted: too dark, burnt, grey, milky, nothing happens, hits without sound, shots that look alike. Then your own eyes on the sheet of pictures:
1. Cover the words: can a stranger say what it is and what happened?
2. Before, during, after: are they three different pictures?
3. Name the three cheapest-looking things. Repair them. Look again. Two rounds at least.
