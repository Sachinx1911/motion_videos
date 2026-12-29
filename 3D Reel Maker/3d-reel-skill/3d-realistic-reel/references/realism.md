# Why a picture looks like a toy, and the repair
Read before the storyboard, and again when the user says "not real", "looks like a game", "plastic".

## Find the reason first (2 minutes, no guessing)
1. `reel.py turn FOLDER NAME`: the thing alone, six sides, in colour and grey. Wrong in grey = shape. Right in grey, wrong in colour = material.
2. `reel.py one FOLDER 03:0.5 --clay`: the shot in grey. Flat in grey = light or camera, not colour.
3. `reel.py lamps FOLDER 03:0.5`: which lamp makes the flat face, the burnt spot, the second shadow.
4. Look at the picture once as small as on a phone (is the thing clear in one second?) and once at full size.
Change ONE thing, look again. Three tries on the same fault without success: change the shot, not the number.

## The usual faults, most frequent first
| Seen | Reason | Repair |
|---|---|---|
| Toy, table model | no real sizes, camera too high, everything sharp or too much blur | camera at eye height or lower, a known thing beside it (person, door, vehicle), aperture 8 to 11 for big things |
| Plastic | one colour, one shine everywhere | two more colours by noise, shine that changes (roughness by `photo`), dirt below and in corners |
| Things float | no contact | dark line where things touch: sink 5 to 20 mm into the ground, dust or grass at the foot, wheels pressed 10 mm |
| Computer-new | edges like knives, all copies equal, all lines straight | bevel on every edge that catches light, turn each copy 1 to 5 degrees, one crooked, one missing, one repaired |
| Flat | light comes from the camera | main light from the side or behind, one side of the thing in shadow |
| Empty, a stage | only the hero is there | 3 to 7 ordinary things of that place near it: wire, stone, bucket, poster, tyre mark |
| Everything equally clear | no air | haze in the distance (built in), one bright place, the rest quieter |
| Two shadows, washed out | sun lamp and a sun in the sky picture | only one sun |
| Dark hole on glossy things | nothing to reflect | give it a bright wall or a wide soft lamp to mirror |
| Shimmer between two layers | faces at the same place | at least 1 mm apart near the camera, 20 mm at 100 m |
| Glass looks grey or empty | no thickness, nothing behind | thin box, not a sheet; edge greenish; something seen through it and something mirrored |

## What makes each kind of thing real
- **Vehicle**: suspension moves (body lags the wheels), tyres press, wheels turn by distance, glass shows the sky, dust starts at the wheel, driver as a dark shape. Never slides without turning wheels.
- **Water**: reflection of the sky at a flat angle, dark when seen from above, foam only where it breaks, wet edge on the shore. A splash is many small sharp drops for a short time, not a white cloud.
- **Fire and smoke**: fire lights its surroundings and flickers; smoke turns slowly when big and quickly when small; it is dark before a bright sky.
- **Plants**: no two equal, light shines through leaves, the tip moves more than the stem, wind comes in gusts and passes from one to the next.
- **Cloth**: folds start where it is held; the free corner is late.
- **Metal machine**: small gap between moving parts, oil where they rub, bolts with a reason, one label.
- **City at night**: different colours of lamps, a third of the windows dark, wet ground doubles the lights.
- **People**: weight on one leg, never two arms alike, nobody looks at the camera, clothes of the place and season. Far away or from behind.

- **Snow and ice**: snow is never pure white: blue in the shade, warm in the sun, soft pink at thin edges. It lies on everything that looks up. A wheel leaves tread and throws grains that slow down in the air.

## How rough is it (the second number of `M`)
Wet ground, clear ice .05 to .1 · car paint, glazed tile .25 to .35 · old ice, polished wood .2 to .4 · plastic .4 to .5 · worn metal .35 to .6 · painted wall, concrete .8 · loose snow, cloth, dry earth .9 · tyre .95. Two materials side by side with the same number look like plastic: keep .3 between them. A big surface needs patches of another number (`Ice` does it: smooth ice, rough snow on it).

## Which part makes it real: switch one off
The picture looks false and you do not know why: make the same frame again with ONE thing off or on, side by side: small bumps, different roughness, sky photo, soft edge of the shade (sun size), contact darkness, mirror, light through thin things, grains, mist, blur, colour look. Soft shade, contact darkness, true mirrors and movement blur are always there in this renderer; the others are your work. The same comparison is also a film: "same scene, one thing added each time" (one switch every 3 to 4 seconds, camera still, name of the thing on the screen).

## Outdoor picture: ten steps, in this order
One step, one picture, look, then the next. Do not add plants to a hill that is still smooth.
| # | Step | With what | It is right when |
|---|---|---|---|
| 1 | Ground with real form | `hills`, `cliff`, `fbm` mesh, points denser near the camera; a wall or cliff is its own mesh | ridges and gullies, no smooth bump |
| 2 | Material by slope and height | `ground_mat`, `cliff_mat` do it; own ground: normal z = steep is rock, flat is soil and grass, 3 sizes of noise | no sharp border, no single green |
| 3 | Leaves as leaves | `tree_mesh`, `grass`; never cones or balls | the edge against the sky is ragged |
| 4 | Many copies | the same mesh data again, each turned, sized, tinted; 3 or 4 different ones | no two neighbours alike |
| 5 | Shade | one low sun; shade cool, not black | big things throw a shadow on small ones |
| 6 | Light through leaves | sun behind the plants, `through(leaf_material)` | grass glows at the edge of the shade |
| 7 | Water is a mirror | `Lake`: camera low = mirror, from above = dark bed | the far shore stands in the water |
| 8 | Water moves | `Lake.at(t)`, `falls=` stronger near a waterfall or boat | the mirror is broken, not blurred |
| 9 | Air | haze is built in; `Mist` low over water; near things stay clear and dark | far hills paler, front not milky |
| 10 | Small lights | window or lamp `emit` 4 to 9 + a real `area`; `"look":{"glow":.2}` | only the lamps glow, not the sky |
Last check: nothing floats, no tree in the water or on a steep wall, stones and posts at the waterline are `wet`.
| The user says | Do |
|---|---|
| "looks like a game" | finer noise in material and bump, more ridges |
| "grey, milky" | less mist near the camera, darker shade, `tone` strong |
| "water looks like plastic" | camera lower, `ripple` .5 to .8, darker `colour`, something on the far shore to mirror |
| "trees look false" | one tree alone with `turn`, smaller and more leaves |

## Lamps
A glowing surface (screen, bulb, hot iron) shows itself but gives noisy light. Glow 2 to 4 in the material, and a real `area` lamp in front of it for the light it throws. Lamps behind the scene must not be seen by the camera.
