# Other kinds of films: what each needs, and what to be careful of
How to think about a topic that has no row here: `choose.md`.
Read the row of the film you make, not the whole page. `more` = `lib/more.py`, `motion` = `lib/motion.py` (tested tools, no add-on). OWN = model it in the scene file.

| Film | Shape that works | Things and tools | Careful |
|---|---|---|---|
| Vehicle, accident, road safety | danger, why, solution, question | `road ghat truck extras`, other roads: `Path Queue Spring` | no real accident, no real people |
| Machine, how it works | closed thing, cut open, each part, all running | `studio()`, `lathe box tube`, `Opened` (parts come out), move by the real formula | cut only the cover, never the moving part; slow it down |
| Building, home, real estate | place from above, floor by floor, inside, evening lights | OWN from the plan in metres, `streets`, `hills`, `skyphoto` | areas, prices, permissions only from papers; walls exactly upright in the picture |
| City, metro, bridge, dam | real place, what is hidden, number | `streets hills`, OWN, `Path Queue` traffic, `Sea` for flat water | say "not to scale" when it is not |
| Rain, flood, cyclone, sea, ship | calm, change, force, how to stay safe | `Sea Rain`, `outdoor('cloudy')`, splashes as `Pool` | big splashes and water filling a room are hard: cut away before them |
| Fire, gas, blast, safety | small cause, how it grows, what to do | `bake_gas Gas Shatter Pool` | no instructions that help to make something dangerous; no hurt people |
| Earthquake, falling wall, glass, helmet test | whole, hit, slow motion, comparison | `Shatter`, `fall`, `shake`, `shutter=.22` | pieces fly by formula: they do not push each other |
| Fort, history, battle | map or drone, the men's view, the turn, today | `hills`, OWN walls, `Flag`, `Pool` dust, `Person` far figures | dates, dress, weapons of that time; respectful; checked by 2 sources |
| Product, advertisement | outline in rim light, detail, whole with name | `studio()`, lens 85, one accent colour | only the owner's own logo |
| Body, cell, medicine | one process, 3 steps | OWN round shapes, `sss`, `studio()` | say what is simplified; no medical advice |
| Space, science | one sun, one idea, size comparison | OWN balls, hard light, dark `studio(back='#000000')` | no sound in space, true order of sizes |
| Lake, river bank, ghat steps, farm at dawn, monsoon green | quiet wide picture, one thing moves, the reason, wide again | `nature`: `Lake Mist wet through`, `ghat` trees and grass, `hills` | `realism.md` ten steps; a flood or rough sea is `Sea` |
| Snow, ice, mountain road; also desert, mud, dusty track | wide and quiet, the vehicle comes, low beside the wheel, the danger, wide again | `snow`: `snow cover banks Tracks Ice Kick`, `hills`, look `split` .5 | low sun from the side or behind: from the front snow is a white wall |
| Farming, nature, animals | season, problem, method, result | `ghat` trees and grass, `hills`, ready plants | animals only far, from behind, or as an outline |
| Money, data | things instead of bars: coins, towers, water level | `count` in story.json, boxes that grow | start at zero, same scale both sides, 5 values at most |
| Story with people | see "People" | hands, feet, back, shadow, far figure (`Person`) | faces and talk look false: say so before the storyboard |

## Before you say yes to a topic
1. Which 3 shots are the hardest? Make those first as single pictures (`one`). If one fails after 3 tries, change the shot, not the time.
2. Never made such a thing before? Tell the user "this is new, I test it first".
3. New tool that other films can use: put it in `lib/more.py` with one line of help.

## Tools in `lib/more.py`
Seen as pictures and good: sea, rain, flag, breaking wall, fire. Only checked by numbers so far: `hills`, `streets`, `model`. In `lib/motion.py` seen as pictures and good: `Path Queue Opened Person`; checked by numbers: `tempo Spring`. Not tried yet: `skyphoto`, `bake_gas` kinds smoke and blast. Test those first with `one`.
All: make in the world part or in `setup`, call `.at(t)` in the pose.
- `Sea(size,wind,wave)`: ocean with foam. Float a ship: put it at the height of the wave by eye, slow `nz` for roll.
- `Rain(at)`: streaks round the camera place. Rain needs a light from behind, a wet floor (roughness .1) and dark sky.
- `Flag(par,at,w,h,cols)`: flag; `hang=True` curtain. More wind = `wind=1.5`.
- `Shatter(o,n,hit,power,t0)`: `o` must be one closed mesh. 40 pieces far, 120 close. Add dust with `Pool` at the same moment: without dust it looks like paper.
- `bake_gas(folder,secs,kind)` then `Gas(folder)`: real fire and smoke. Try with res 48, final 96 or more. Pictures with it are slower: measure. Far or short smoke: `Pool` is enough and quick.
- `hills(file,lat,lon,km)`: real ground. File: 1 degree of land, about 13 MB, `https://s3.amazonaws.com/elevation-tiles-prod/skadi/N18/N18E073.hgt.gz` (unpack it). 30 m a point: good for drone views from 300 m up, too rough for close ground. Credit the data source (terrain tiles, docs/attribution.md of tilezen/joerd).
- `streets(file,lat,lon)`: real houses of a place as plain blocks. File from overpass-turbo.eu: `[out:json];way["building"](south,west,north,east);out geom;` Small villages are often empty on the map: look first. Credit on the screen: © OpenStreetMap contributors.
- `model(file,length)`: a ready model, put on the ground in the right size. `skyphoto(file)`: light from a 360 photo.

## Tools in `lib/nature.py` (calm water and green)
`from nature import *`. Seen as pictures: lake, mirror, moving ripples and mist are good; `through` is strong on grass, weak on trees with thick leaves; `wet` is quiet, use `dark=.3` near the camera. Not tried yet: `falls`.
- `Lake(size,at,ripple,falls=(x,y,metres))`: still water. The ground must go below the water height and come up at the shore. `.at(t)` in the pose.
- `wet(M(...),level,height).done()`: dark wet edge, on the ground, stones, posts, a boat, a wall after a flood.
- `through(material,k)`: on a finished leaf, grass or petal material; only seen with the sun behind the plants.
- `Mist(size,at,height,k)`: low mist. Seen best with the camera low and something dark behind it.

## Tools in `lib/snow.py` (snow, ice, mud, sand)
`from snow import *` (brings `nature` with it). Seen as pictures (`snow_tools_test.jpg`, before and after): all good on snow; also seen on mud and sand (tracks, grains, earth banks), moss on a wall and dust on wood (`reuse_test.jpg`). Ash and wet leaves: not seen yet.
- `cover(M(...),colour,amount).done()`: snow, dust, moss, ash, wet leaves on every face that looks up; `amount` 1.0 and more = patches on upright walls too (moss). On the car, trees, roofs, stones too: one clean thing in a snow picture looks pasted in.
- `snow().done()`: deep snow. Thin edges glow warm pink with the sun behind them.
- `banks(path,off,m,height,width)`: ploughed heap beside a road, `off` minus = left.
- `TR=Tracks(path,track,w)`, `TR.at(metres)` in the pose: tyre marks with tread, only behind the vehicle. Metres = where the REAR wheels are. Mud `colour='#4b3522',rough=.4,deep=.035`, sand `'#b98c56',rough=.92`: always a little darker than the ground.
- `Ice(size,at,cracks,snow_)`: frozen lake. The ground must go below it. Camera low = mirror.
- `K=Kick(m,n)`, in `fx(t)`: `K.at(t,emit)`: grains thrown by a wheel or foot. `drag`: stone .2, sand 1.5, snow 4, dust 8. Fine cloud between the grains: `Pool`.

## Order for a film with an opened machine
Real thing, thin lines show what is inside, cover opens, parts come out one by one with name, one part works slowly, all go back, it runs at full speed. Grey for what is not explained now, colour for the part you talk about.

## Ready models, only when making it takes too long
Poly Haven (CC0: about 520 models, 1000 sky photos; furniture, tools, rocks, plants, a fort kit, a flats front, a cannon, a small ship). It has NO people, animals or moving vehicles. Other sites: every file has its own licence: CC0 or CC-BY only, write name, maker, link in STATUS.md, credit CC-BY in the description. Trees there are heavy (80 to 210 MB each): one near the camera, our own trees behind. Ask before every download, with size.

## Add-ons
None is needed for all of the above. Only with the user's yes, only from extensions.blender.org, one at a time, tested before the storyboard:
- **MPFB** (46 MB): real human bodies with bones. Works without opening Blender. Skin, clothes, hair and eyes are a separate pack (MakeHuman system assets, 281 MB, CC0). Good for a dressed figure at middle distance, standing, sitting, driving. Never show a body before it is dressed.
- **Molecular Nodes** (122 MB): proteins, viruses, medicine. **Sapling** (41 MB): one special tree. **FishSim** (17 MB): fish.
- Already inside Blender: Rigify (bones), hair tools, cloth, fluids. Not needed: scatter, camera shake, terrain, cell fracture, bool, Poly Haven browsers: our own code does it.
- `reel.py` starts Blender with factory settings: an add-on is off until the scene file switches it on (`addon_utils.enable`).

## People and animals, honest limits
- Middle distance walk, 30 pictures a second: one full walk (2 steps) about 30 pictures, brisk 24, run 18 to 20. Body lowest just after the foot lands, highest as the other leg passes. Arms go against the legs. The standing foot must not slide: move by step length, not by eye. A grown person is 7.5 heads high.
- A hit: slow back-swing, very quick blow (2 to 4 pictures), long follow-through.
- Four-legged animals: the "knee" of the front leg is the wrist, the backward bend of the hind leg is the heel. Horse: long legs, long neck. Wrong joints are seen at once, so keep animals small in the picture.
- `Person` in `lib/motion.py` walks, runs and stands by these rules, up to a fifth of the picture height. Nearer than that: MPFB, or hands and backs only.
- Crowd: 5 to 8 different figures in front, simple copies behind, every copy with another start time, height and turn.
