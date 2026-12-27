# How a senior artist decides

## 1. Look at the subject, not at the software
Ask in this order: What must be understood or felt? Which one picture shows it? What is the smallest scene that gives this picture? Everything else is left out. An empty, clear picture beats a full one.

## 2. Light = feeling
| Feeling, subject | mood | extra |
|---|---|---|
| Happy, cartoon, farm, how-to | `noon` | saturated plain colours, clouds |
| Beautiful, heroic, nostalgic, film | `golden`, sun `az=150..165` low (behind the hero) for silhouettes, `az=-60` for shape | long shadows, dust |
| End, farewell, love | `evening` | warm lamps, windows on |
| Secret, danger, city | `night` | few warm lights in blue, rain, bloom .4 |
| Serious, documentary, history | `overcast` | low saturation .95 |
| War, sea, fear | `storm` | rain, wind, camera `hand=.4` |
| Product, medicine, clean how-to | `studio_white` | `studio()` floor, `rig3` |
| Machine, gadget, premium | `studio_dark` | `rig3(ratio=2.5..4)` + one front area light |
| Radar, computers, data | `tech` | glow lines, holo material |
| Space | `space` | one hard sun |
| Home, talk, puppet play | `warm_room` | `room()` |

`rig3` ratio: 2 friendly, 4 normal, 8 drama. The rim light is what separates a dark hero from a dark background: never leave it out in dark scenes. The face is always the brightest calm area.

## 3. Colour
One dominant (60), one second (30), one accent (10) that only the hero or the important part has. Warm subject on cool background or the other way round. Write the five hex colours at the top of the scene file. A new film gets a new palette.

## 4. Camera
| Want | shot |
|---|---|
| Where are we | wide: lens 24 to 35, `fstop=8`, `move='crane_down'` or `slide` |
| What is it | `lens=50, fill=.7, az=25..40, el=8`, `orbit` |
| This part matters | `look=part, lens=70..85, fill=.6`, `push`, `fstop=2.8` |
| What does this person feel | face: lens 85, `fill=.8`, eye height (`el=0..4`) |
| Power / weakness | `el=-8` from below / `el=30` from above |
| Speed | `follow=True`, lens 35, low, near the ground, foreground passing |
| Shock | static, then `dive`, or `hand=.8` |
| Wonder | `reveal` or `pull` |
Change the size OR the angle by at least 30 degrees at every cut. Keep the direction of movement over cuts (left to right stays left to right). One camera move a shot, slow. Rest 0.5 s before the cut. Three layers: something near, the hero, something far.

## 5. Movement
- Anticipation (small move back), action, follow-through, settle. `ease='back'` for playful, `'smooth'` for machines, `'out'` for heavy things that stop, `'linear'` only for engines and planets.
- Heavy things start slowly and shake a little when they land; light things float.
- Nothing starts at the same time: offset by 2 to 6 frames (`stagger`).
- A machine moves by its real formula: `drive(o, lambda t: dict(loc=..., rot=...))`.
- A still hold needs life: breathing, blinking (automatic), drifting dust, `drift`.
- Things people hold are the hardest: let them push, point, look, carry on the head or shoulder, or show the hand and the object in different shots.

## 6. Modelling a new thing
1. Real length, width, height in metres. Three pictures in mind or found: front, side, three-quarter.
2. Say it in basic shapes: turned things `lathe`; long bodies (aircraft, boat, car, fish, bottle) `loft`; flat shapes (fin, wing, leaf, map) `plate`; pipes, cables, branches, roads `tube`; boxes `box`; soft one-piece things (animals, toys, clouds, bodies) `fuse` of balls and tubes, `soft=6..15`; repeated parts `around`; holes and sections `cut`, `cutaway`.
3. Silhouette first: make it all one colour in the first look. If it is not recognised in black, no texture will save it.
4. Then second-size forms (panels, rims, ribs), then a few small ones (bolts, lines) only where the camera is close.
5. Every hard edge has a bevel: it catches the light. `box` and `cyl` do it by themselves.
6. `group([...], name=)` with the origin at the point it turns round.
7. Animals: `fuse` body, legs as tubes, `ball` eyes with a small white highlight; move with `jump squash travel drift`, legs with `drive`.
Sculpting by brush does not exist here; `fuse`, `detail(o, fn)` and `paint(o, fn)` replace it (rules on points: wrinkles, scales, dirt in the hollows, spots).

## 7. Materials
`M(name, colour, **changes)`; list: `make.py tools`, or `PRE` in `studio/mats.py`. Two or three materials for each object, different roughness, not only different colour. Real things are never one flat value: use `vary`, `wear`, `bump`. Metal needs something to reflect: a light area or a sky. Glass needs a dark edge or a coloured background.

## 8. Words on the picture
Few: names of parts, one number, one title of 2 to 5 words. A label lives at least 1.2 s, 2 at the same time at most. Voice text goes to captions, not to labels. Marathi and Hindi words are longer than English: build the longest language first. A name is written the way the people of that language write it, not translated letter by letter.

## 9. Sound
Voice first, then effects that belong to the picture, music last and low. `make.py sound` does this. Add a sound by hand with `sound('whoosh', 2.4, .5)`, music with `bed('epic')`. About one effect a second at most.

## 10. When is it good
Look at the sheet at thumbnail size: is the subject clear in half a second? Mute: is the story clear? At full size: hands, faces, things standing on the ground, letters. Would you stop scrolling? If one answer is no, fix that first, do not add details.
