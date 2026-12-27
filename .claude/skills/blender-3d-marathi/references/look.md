# Look: light, camera, materials, sets

- **People**: clay with a little shine, big glossy eyes with two round lights in each. Colours by person, one strong colour each.
- **Night**: `D.night()` or `village.build()` gives `N` with `bg` (sky strength .6 to 1), `moon` (energy 1 to 1.5), `stars`, `ball` (moon object, move it into the picture). Always add a warm Fill light on the camera (energy about 15 to 30), otherwise faces go dark.
- **Day**: `day(elevation, heading)` for nature scenes.
- **Fog** `fx.fog(.0085, 4.5)`. .03 made everything grey.
- **Reflections**: `sc.eevee.use_raytracing = True`; wet ground `fx.wet_plaza('plaza', .5)`.
- **Flame**: yellow heart, orange rim, blue foot. Keep emission near 1; brighter turns pale.
- **Colour**: view AgX Medium High Contrast, exposure .35 at night, 0 in daylight.
- **Wind**: `fx.weight(mesh, fn)` then `fx.wind(obj, amount, speed, size)` for grass, trees, flags.
- **Motion blur**: shutter .3, position START. .45 smeared faces during hops.

## Camera (9:16)
- `shot(t0, t1, from, to, look_from, look_to, lens, fstop)`, hard cut at t0. Lens 30 to 34 for groups, 36 to 46 for two, 46 to 58 close.
- Child's eye height (.6 to .9 m), slow push in. People should fill at least half the height; do not leave the upper half as empty sky.
- To show a small flame, put the camera slightly above the bowl; from below the rim hides it.
- fstop 2.2 to 3.5 for close shots, 5 to 9 for wide ones.

## Building things
`B = D.MB()`, then `B.ell` (ball), `B.lathe` (anything round: pots, towers), `B.tube` (along points), `B.grid` (sheets), `D.box(B, centre, size, material)`, `o = B.obj('name')`. Use few objects: thousands of grass blades in ONE mesh, trees and lamps as copies with `D.inst`.

## Captions
`caps.json`: `[start, end, "text with one [yellow] word | second line"]`. Mukta ExtraBold, 78 px, white with a dark edge, centre y 1560 of 1920. One idea at a time, one key word in yellow, gone before the cut.
