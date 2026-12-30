# Building the scene (scene.py)

## What works in this look
Very good: vehicles, machines, roads, hills, stones, water surfaces, buildings, wheels, tools, hands and feet doing one thing, smoke, dust, cut-open views, comparisons on a table.
Avoid: faces, talking people, running people, animals close up. A person = hands on a wheel, a foot on a pedal, a figure far away or from behind in shadow.
Everything is made by code from boxes, turned shapes, tubes and numpy meshes. Hero things (close to the camera) get time, far things stay simple.

## Files
- `lib/kit.py`: `scene box lathe tube mesh big stones empty link` and materials. `M('#colour',rough).photo('texture',metres,'#tint').col('#second',scale,a,b).bump(scale,depth).done()`, `paint('#colour')` = painted metal with dirt.
- `lib/camera.py`: everything about the camera, guide `camera.md`.
- `lib/engine.py` (read its top lines): `cam shake ease ez part lerp nz brake fall mix3 outdoor studio area Pool mark apart temp show shot`.
- `lib/road.py`: ghat road, truck, cars, gravel bed, smoke, flying stones. `lib/ghat.py` trees, cliff, far hills, grass, sky. `lib/truck.py` truck, cab. `lib/hands.py` real hands. `lib/car.py` modern car, also from inside. `lib/fog.py` `Fog Glow Beam`. `lib/extras.py` car, pedal and shoe, stones.
- `lib/more.py`: `Sea Rain Flag Shatter bake_gas Gas hills streets model skyphoto` (how: `references/films.md`). `lib/nature.py`: `Lake Mist wet through drops` (calm water, mist, wet edge, light through leaves, round drops). `lib/snow.py`: `snow cover banks Tracks Ice Kick` (snow, ice, tyre marks, thrown grains; mud, sand). `lib/motion.py`: `tempo Spring Path Queue Opened Person` (how: `references/motion.md`).
- `example/ghat/scene.py`: 14 finished shots. Read two or three before writing your own. Do not read all library files whole: search the function you need.

## Rules of a scene file
1. World first, then `def p01(t)` for each shot, then `shot('01',p01,setup=s01,fx=f01)`.
2. **pose(t) is a pure function of t**: same t, same picture. Never add to the last frame. Speed changes by formula: `s=v0*t+.5*a*t*t`, `brake(t,v0,a)`, `fall(t,h)`.
3. Real metres and seconds: 60 km/h = 16.7 m/s. Wheels turn by distance / radius. Bodies lean when braking and in bends.
4. The engine makes motion blur by itself. Slow motion: slower t in pose and `shutter=.22`.
5. Things used in one shot: make them in `setup`, wrap in `temp(...)`, they are removed afterwards.
6. Two things that must not touch: `apart('05',A,B,'truck and car')`, then `reel.py touch`.
7. Two or three views under one sentence: `shot('04',p04,cuts=(1.4,))` and `if t<1.4:` in the pose. No blur across the cut, no false alarm. A `cuts` shot has no `Fly` through it.
8. Arrow or word that follows a thing: `mark('ramp',(x,y,z))` in pose, `{"arrow":"ramp","label":"..."}` in story.json.

## Order of work for a hero thing
Real sizes from the web (length, width, wheel diameter) → big shapes → edges with bevel → 2 or 3 materials, each with a photo texture and dirt → small things that prove it is real (bolts, mirrors, number plate, scratches) → `reel.py turn` (six sides, grey) → one close picture at full size → repair.
Work from a drawing or photos of the real thing: front, side, top. Mirror only what is really equal left and right. Small parts sit ON the surface and are turned with it. After a change of size measure the neighbours again.
Hands: never build one from tubes, `Hand` in `lib/hands.py` is a real one with bones (`films.md`).

## Light and camera
Low warm sun from the side + cool shadow (`outdoor('evening')`) flatters everything. Table shots: `studio()`. Haze gives depth, it is built in.
Camera: `references/camera.md`. Short form: low = big and fast, drone = explains the place, straight down = distance; one main move a shot, `glide` for start and landing, `hand` for life.

## story.json, one shot
`{"id":"03","secs":5.3,"voice":"...","view":"Inside the cab","action":"Needle climbs","caption":"पाय दाबलाय, [थांबत नाही]","still":0.5,`
`"text":[{"text":"किमी/तास","x":540,"y":1475,"size":54,"from":0.4,"to":3},{"count":[40,80],"until":0.92,"curve":"stop","unit":" मीटर","y":1400,"size":190},{"arrow":[800,820,330,820],"label":"..."}],`
`"sound":[{"kind":"engine","hz":[46,82],"gain":0.16},{"kind":"whoosh","at":1.0}]}`
`still` = which moment is drawn for the storyboard. Sounds and music: first lines of `scripts/sound.py`. Few effects, music clearly under the voice.
