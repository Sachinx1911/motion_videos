# Think first: from ANY topic to the right tools
Read this for every film, before the description (B4) and again before the storyboard (B5). The tools here were made during films about a truck, fog, water and snow. **They are not for those films.** A tool belongs to what a thing DOES (is thrown, mirrors, swings, is covered), never to one topic.

## 1. Ask the topic eight questions (write the answers in STATUS.md, "Thinking")
1. What does the viewer ask himself after the first line? That question is the film.
2. What can nobody see in real life here (inside, force, heat, air, water below, time, money)? Showing it is why this must be 3D.
3. What moves, how heavy is it, what does it push, throw, press or leave behind?
4. What is the ground, the weather, the hour? What lies on things that stood there for years?
5. What hangs loose, and what mirrors, lets light through, or steams?
6. Which one second is the strongest? What is quiet just before it?
7. What would I hear with closed eyes?
8. What is the last picture, and how is it different from the first?
A question without an answer = a part of the film that will look empty.

## 2. What it does -> what to use
"Seen" = looked at as a picture. Everything after it, and every row without "seen", is an idea: make one small picture first.

| In this topic something ... | Tool | Where it was seen, and where else it fits |
|---|---|---|
| rolls or walks over soft ground | `Tracks` + `Kick` | snow, mud, sand seen. Tractor in a field, bicycle (`w=.05`), beach, building site |
| throws small pieces | `Kick`, cloud: `Pool` | snow, mud, sand seen. Gravel, sawdust, grain, cement, chips from a tool |
| was left alone for years, or weather lies on it | `cover` | snow, moss on a wall, dust on a box seen. Ash after a fire, dust on old papers, wet leaves |
| was heaped up beside something | `banks` | snow, earth seen. Pipe trench, road work, sand, grain |
| was under water, or gets damp | `wet` | posts, stones seen. Flood line on a house, damp wall, boat, well |
| mirrors | `Lake`, `Ice`, floor with roughness .05 to .1 | lake, frozen lake seen. Flooded street, rice field, tank, dam |
| is thin with light behind it | `through`, `snow(glow)`, material `sss` | grass, snow edge seen. Leaves, curtain, paper lamp |
| is air you can see, or hides what is far | dense: `Fog`; low: `Mist`; a cloud: `Pool`; thin: `haze` | road fog, sea seen. Dust storm, smoke in a hall, dirty river, factory |
| is a lamp in the dark, or light that points | `Glow`, `Beam` + a real lamp | car, torch in the sea, candle seen. Lighthouse, projector, welding, sun through a roof hole |
| is held, pulled, pressed, switched by a hand | `Hand` + `close` | steering wheel, switch, rope, wooden bar, valve seen. Tool, key, phone, gate, tap |
| is round and small, many of it | `drops` | beads seen. Bubbles, dew, medicine, berries, ball bearings |
| burns, blows | `Gas`, `Pool`, then `cover` with ash | fire safety, kiln, engine |
| breaks | `Shatter` + `Pool` | wall, glass, stone, ice sheet |
| is heavy and moves once | `act` | box lid seen. Lever, gate, crane hook, stamp on a paper, switch |
| hangs or is loose | `trail`, `Spring`, `Flag` | checked by numbers only. Cable, lamp, keys, mirror, rope, load on a truck |
| is hidden inside | `Opened`, cut cover, `Fly` through a hole | machine, wall with pipes, ground in layers, battery |
| goes in a line, queues, flows | `Path`, `Queue` | traffic, rail, river, assembly line, parcels, money as coins |
| happens too fast or too slowly | `tempo`; same camera, before and after | impact, drop, spark; building going up, plant, rust |
| has a size nobody can feel | one known thing beside it, `count`, `hills`, `streets` | dam, ship, plot of land, depth |
| is people | `Person` far, hands, feet, shadow | never a talking face |
| compares two things | both in one picture, same light, same size | old and new, right and wrong, two materials |

And always, whatever the topic: contact (nothing floats), three materials with different shine (`look.md`), one bright place, one loose part, a sound for each touch, `"split"` or a `tone` that fits the hour.

## 3. Choose for each shot
Write one line a shot in story.json: `"tools":"Tracks, Kick mud, act lever, hush"`. `reel.py judge` names shots without it.
- One main tool, at most two helpers. Say what the viewer UNDERSTANDS or FEELS by it. No answer = leave it out. A film that shows every tool explains nothing.
- The strongest tool goes to the strongest second, not to the first idea.
- Look at the last film's STATUS.md: at least two choices must be different this time (light, main camera move, passage, main tool), or all films look the same.
- The hardest tool is tested first, one small picture (`one`), before the storyboard is promised.

## 4. When nothing in the list fits
1. Say in one plain sentence what the thing does ("small light pieces rise and stick to a surface"). Look in table 2 for the nearest sentence, not the nearest word.
2. Change its colour, size, `drag`, roughness, speed. Make one picture. Most things end here.
3. Still not: write a new tool in the scene file with free numbers for size, colour, speed, place. No name of the film in it. Same t = same picture.
4. Try it on a SECOND, quite different topic. Tyre marks made for snow stayed bluish in sand: only the second topic showed it.
5. Good? Then it moves into `lib/`, one line of help, one row in table 2, a before and after picture. So the next film begins richer than this one.

## 5. Three topics, thought through
**"Why does a new house wall become damp?"** Question 2: water that climbs inside the wall, so cut the wall open. `wet` at three heights in three shots (its `level` stands still within a shot), `Opened` for plaster and brick, whitish salt by `cover(amount=1.05)` on the lowest bricks. Strongest second: the paint comes off, `hush` before, `Shatter` small, `paper` sound. Last picture: same wall, dry, evening light.
**"How does a farm tractor not sink in mud?"** Hero: the wheel. `Tracks` narrow tyre against wide tyre side by side, `Kick` mud with `drag=1.5`, `banks` at the edge, low camera beside the wheel, `rumble` and `splash`. The number: weight on one palm of ground, by `count`.
**"What happens to a gold ring at the jeweller?"** Inside, no weather. `studio()` with one warm lamp, `Gas` small flame, material that glows with heat, `Kick` as sparks, `act` hammer with `clang`, `trail` on the tongs' chain, `Lake` very small for the water it goes into, `Mist` as steam. Last picture: the ring as mirror.
These are plans, not finished films. None of the three is about snow or a ghat road. Think like this for the next one.

## 6. After the film
In STATUS.md: which tool explained best, which was not needed, what was missing. What is true for every film goes to `lessons.md` or table 2 here, with the user's yes. What was true only for this film stays in its folder.
