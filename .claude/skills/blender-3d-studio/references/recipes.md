# Recipes by kind of film

Pick one, or mix two. Times are for 30 s in 9:16; stretch for long films.

## Explainer: how does it work (radar, missile, bridge, dam, vaccine, internet)
Shape: surprising question (0 to 2 s) → the thing in its real place → what goes in → the hidden step, slowly, with 1 to 3 labels → the result, a number → why it matters.
Look: real place in `golden` or `noon`, the invisible thing (waves, current, force) as glowing `waves arrow dots beam tube` in ONE colour, the return or the danger in a second one. `counter` for the number.
Copy: `examples/radar_missile`. Trap: real distances do not fit in a picture; shrink them and say nothing false in words ("not to scale" when it matters).

## Machine, inside view (engine, pump, watch, lock, turbine)
Shape: closed machine → `cutaway` or `explode` → each part by itself with `highlight` + label → all together at full speed.
Look: `studio_dark` or `studio_white`, `rig3`. Outer parts dull and darker, moving parts bright metal, one accent.
Movement by formula with `drive`, so that parts really fit. Slow it down: one turn in 2 s. Copy: `examples/engine`, `more/product`. Trap: only the housing is cut, never the moving parts.

## Defence, aircraft, ships
Public general knowledge only. Map or wide view → machine → what it does → result. `follow=True` for flying things, `trail flame`. Hits far away, no people hurt in close view. Shapes from real proportions. No working details, no methods.

## Character story, 3D cartoon
Shape: who and what he wants (4 s) → something in the way (6 s) → tries, fails funny or sad (8 s) → a new idea or help (6 s) → the end shows a change (6 s). Two or three people are enough; each has another height, body and colour, so they are known by the shadow alone.
Tools: `person` (`examples/cartoon/faces.py` shows 8 types), `walk act feel do talk place`. Face first: `feel` 0.2 s before the body moves; eyes (`do(lookx=)`) before the head. A thought is a pause of 0.4 s with `think`.
Shots: wide → two people → face → what he sees → face. Trap: standing idle; give everyone a small task.

## Film scene, trailer
21:9 or 16:9, 4 to 7 s a shot, few words. `golden`, `storm`, `night`, sun behind, strong haze, `fstop=2`, slow `slide` and `push`, `bed('epic')`. Things near the lens. Copy: `examples/movie`. Trap: too many wide shots; every third one is a face or a detail.

## History, forts, battles
`overcast` or `golden`, `land mountains rock`, buildings from `box lathe cut`. Many people: 3 to 6 real ones in front, simple copies behind (`copy(...)` of a light figure). Dates and places checked, clothes of the time. Map first: `plate` as land, `tube` as path with `draw_on`, `label` for places.

## Product, advertisement
`studio_white` or one strong colour, 3 shots: silhouette in rim light → detail at lens 85 → whole with its name. `orbit`, slow. `explode` when the inside sells. Copy: `more/product`.

## Building, city, real estate
`city building road house room street_light`, own plan from `plate` outlines (true metres), `slide_in` or `drop` with `stagger` floor by floor. Day `noon`, sale `golden`, life `evening` with windows lit. Copy: `more/city_night`. Prices, areas, permissions only from the user's papers.

## Science, body, cell
Soft `fuse` shapes, `clay` or `skin`-like material with `sss`, `tech` or a plain colour ground, shallow `fstop`. One process, 3 steps. Say what is simplified.

## Space
`mood('space')`, `planet`, `rock`, `spin`, `travel`. One sun, hard shadow, no haze, no sound effects outside except low `epic`. Copy: `more/space`.

## Nature, animals, seasons
`beach sea land mountains tree grass bush clouds weather scatter`. Life in the picture: something always moves (leaves, birds, water). Animals: `references/artist.md` 6.7.

## Data, money, comparison
Real objects instead of bars: stacks of coins, towers, water levels, growing with `key(scale=)` and `counter`. Same scale for both sides, start at zero. At most 5 values.

## Physics, satisfying loops
`solid fall cloth touch wind`, bright plain materials, static camera. Same first and last picture for a loop. Copy: `more/physics_room`.

## Not possible or weak (say so early)
Photoreal human faces and hair, big water splashes, thick real smoke, hands doing fine work, copying a real person. Offer the stylised way.
