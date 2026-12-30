# Camera: framing, angles, easing, moves, zoom, focus, shake, effects, passages, check
`from camera import *` in scene.py (brings `motion` and `engine` too; after `from road import *`). Code: `lib/camera.py`, picture effects: `scripts/fx.py`.

Contents: 1 Plan · 2 Framing · 3 Angles and lens · 4 Ease · 5 Moves · 6 Zoom · 7 Focus · 8 Follow, fly, mounted, eyes · 9 Hand, shock · 10 Camera in story.json · 11 Effects · 12 Passages · 13 What the user says · 14 Recipes · 15 Check and repair

## 1. Plan before code
For each shot answer in one line: **what must the viewer see at the end of it?** That is the last picture. Build it first (`one FOLDER 03:1`), then go away from it to find the first picture.
1. Main thing, its size at the end, from which side, how high.
2. Why does the camera move? Goes with something · shows something new · comes nearer to what matters · shows how big the place is. No reason = stand still (`hand(t,'tripod')`).
3. One main move a shot. A second one may help it, less than half as strong. Three = a flight, needs its own reason.
4. How does it start and end: at rest, or already rolling at the cut?
Whole film: change size AND side at every cut (30 degrees or more, or clearly nearer/farther). Mix wide, middle, close, inside, above. Two still shots after three moving ones feel strong. Keep whip, crash zoom, vertigo, roll for ONE place each: the strongest moment.

## 2. Framing: `view(thing, size, side, up, mm, at=, place=)`
The distance is worked out, so a new lens keeps the size. `thing` = object, `Person`, `[a,b]` (both in the picture), `spot((x,y,z),w,l,h)` (an empty place), or a point.

| size | fills | for |
|---|---|---|
| `place` .12 | tiny | where are we, alone, danger from above |
| `far` .30 | third | thing and its surroundings |
| `whole` .80 | nearly all | the normal picture |
| `full` .95 | edge to edge | power |
| `half` 1.8 | upper or front half | person to the waist, front of a truck |
| `close` 3.2 | a part | face, wheel, hand |
| `big` 5.5, `detail` 10 | small part | bolt, eye, spark |

Any number works (`.6`). For half and nearer say which part: `at=(right,front,top)` each -1..1, face = `(0,1,.85)`, front wheel = `(1,.7,-.8)`.

`place` = where it stands in the picture: `centre left right up low leftup rightup` or `(u,v)` from the left top. Rules:
- 9:16: main thing at 35 to 55 % of the height. Words are at y 1430, buttons right and below: nothing important below 70 %.
- Room in front of anything that moves or looks: driving to the right = `place='left'`.
- Centre = calm, power, symmetry. Third = story, movement. Empty side = room for a number.
- Head: a little air above, never cut at neck, knees or ankles.
- Depth: something soft and near at one edge, the main thing, something behind. A picture with only one distance looks flat.
- Over the shoulder `over(a,b,side=1)`; all cameras of one talk or chase on ONE side of the line.

## 3. Angles and lens
`side`: `front`, `front right` (40), `right`, `back right`, `back`, `back left`, `left`, `front left`, or degrees (90 = its right).
`up`: `ground` (from below) `low` `eye` `high` `drone` `steep` `top`, or degrees. `roll=8` or `.tip(8)`: leaning horizon, only for danger.

| Angle | Says |
|---|---|
| from below | big, strong, dangerous |
| eye height | honest, we are there |
| from above | small, helpless, explains the way |
| straight down | distance, plan, pattern |
| three quarter (`front right`) | best for shape: two sides are seen |
| pure side | speed, comparison, how it works |
| from behind | we go along, what is ahead? |

`reel.py angles FOLDER truck 03:0.5` draws the same moment from 14 sides with names: show it when the user wants to choose, or when you are not sure.

Lens `mm`: 14-20 very wide (fast, inside, near thing huge) · 24-28 wide (vehicle, place) · 35 normal · 50 calm, person · 85 close, noble · 135 far things look near and stacked. Wide and near = energy, long and far = watching. People and products not under 40 when close. Buildings: `up` near 0 and `lift`, not `tilt`, so that walls stay upright. `lens(6)` six-cornered blurred lights, `lens(0,1.8)` tall ovals of cinema lenses.

## 4. Ease: how it starts and lands
**`e=glide(t,secs,start=.25,land=.40,hold=0,wait=0)`** for nearly every move: gathers, rolls evenly, lands long. The landing is longer than the start: that is the weight.

| Want | Write |
|---|---|
| normal shot that lands | `glide(t,S)` |
| already moving on picture 1 (reels: mostly this) | `glide(t,S,start=0)` |
| still moving at the cut (next shot goes on the same way) | `glide(t,S,land=0)` |
| lands and lets us read | `glide(t,S,hold=.5)` |
| even, for loops and long drives | `glide(t,S,0,0)` |
| begins on a word of the voice | `at(t,1.8,.7,'smooth')` = 0 to 1 from second 1.8 |
| goes in, stays, comes back | `there_back(t,1,.4,1.2,.5)` |
| steps on the beat | `beats(t,[.8,1.6,2.4])` = 0,1,2,3 |
| key pictures | `track(t,[(0,A),(1.2,B,'smooth'),(2,B),(2.6,C,'snap')])`, values = Views or numbers |

`curve(x,name)`, also as third word of `at` and `track`:
- even both ends: `soft` `sine` `smooth` (best) `strong` (hard in the middle)
- slow start, quick end: `into` `rush` (falls in, end of a whip)
- quick start, soft end: `out` `settle` `snap` (reacts to something: a look, a hit, a pop)
- `over` goes 4 % too far and comes back (things and words, camera only when it reacts) · `bounce` things only · `linear` · `step`

Not everything with the same curve and at the same moment: first the camera, .1 to .3 s later the thing, then the focus. Each has its own e.

## 5. Moves. Add them one after the other, e = how far
```python
def p03(t):
    e=glide(t,SEC['03'],start=0); f=at(t,1.5,.8)
    view(truck,'whole','front right','low',28).orbit(35*e).push(1-.35*e).crane(1.2*f).put(); hand(t,'steady')
```
| Move | Write | What the viewer feels | Usual amount |
|---|---|---|---|
| push in | `.push(.65,e)` | this matters | 15 to 40 % nearer in 2.5 to 5 s |
| pull out | `.push(1.8,e)` | alone, the whole truth, the end | end picture must show something new |
| orbit, half circle | `.orbit(35,e)` | real, solid, important | 10 to 15 degrees a second; 30 at most |
| over the thing | `.arc_up(40,e)` | from the thing to the plan | |
| crane | `.crane(4,e)` | arrival, how big, farewell | aim goes up a third of the way (`aim=.35`) |
| lift | `.lift(1.5,e)` | clears a wall, shows storeys | same direction, walls upright |
| truck, sideways | `.truck(2,e)` | depth, passing by | needs something near to rush past |
| ahead | `.ahead(6,e)` | we walk in | walking 1.3 m/s, car 10 |
| pan / tilt | `.pan(30,e)` `.tilt(20,e)` | looks round, up a tower | one picture width in 3 s or more |
| look at another thing | `.look(point,e)` | cause and result | then hold .4 s |
| roll | `.tip(12,e)` | it goes wrong | 5 to 15 degrees |
| from one View to another | `blend(A,B,e)` | anything | `'round'` on an arc, `'line'` straight, `'stand'` only turns |

`+` is always to the camera's right / up / clockwise. Near things behind the main thing make an orbit look rich; empty ground makes it look like a turning table. An orbit with a little `crane` or `push` looks filmed, a pure circle looks like a machine.
Passing in front: a pillar, tree or pipe .3 to 1 m before the lens for a moment gives depth and may hide a cut.

## 6. Zoom
Push = we go there (near and far things move against each other). Zoom = only the lens (flat, like watching secretly). For "come nearer" use push; zoom only for a reason:

| Zoom | Write |
|---|---|
| slow, tension | `.zoom(60,glide(t,S,start=0))` from 35 |
| crash zoom, shock | `.zoom(90,at(t,1.0,.22,'snap'))` + `hit(t,1.0,.3)` |
| in three steps on the beat | `.push(.75**beats(t,[.8,1.5,2.2]))` or `.zoom(35*1.35**beats(...))` |
| out: where are we? | `.zoom(24,at(t,.8,1.6))` from 85 |
| push and zoom together, strong | `.push(.6,e).zoom(45,e)` |
| **vertigo** (world stretches, thing stays) | `.vertigo(.5,e)`; closes in: `.vertigo(2,e)`. 1.5 to 3 s, thing in the middle, long rows behind it, once a film |
| through a hole, window, eye | `Fly([...])` through it, next shot begins inside; or passage `zoom` |
| only on the finished picture (cheap, softer: up to 1.2) | effects `punch` `pulse` `zoom`, part 11 |

## 7. Focus
`f=` 1.4 to 2.8 blurred background, 4 to 5.6 close things, 8 to 11 wide. Focus is on the aim by itself, or `foc=point`.
- Rack focus: `.sharp(near_thing,far_thing,at(t,1.2,.8))` with f 1.8 and mm 50 or more. Each end stays sharp at least .4 s. Both must lie nearly behind one another.
- Wake up, dizzy: `.sharp(.4,thing,at(t,.3,1.2,'out'))`, or effect `blur`.
- Big things (truck, house) with a strongly blurred background look like toys: f 8 or more.

## 8. Follow, fly, mounted, eyes
| Want | Write |
|---|---|
| goes with a moving thing | put the thing first, then `view(truck,...)`: it turns and drives along |
| camera with weight behind it | `.lag(lambda s: place_of_truck(s), t, .3)`: brakes and bends arrive late. `place_of_truck(time)` gives a Vector. .2 sporty, .4 heavy, .8 drone |
| leading it (from the front, going backwards) | `view(truck,'whole','front','low')` |
| stands, the thing passes | `free((4,20,1),(0,0,1),28).look(truck_place,1)`, or fixed `free` and let it cross |
| overtakes, falls behind | `.ahead(...)` or `side` from 140 to 40 with `blend` |
| drone, FPV, through a door | `F=Fly([A,B,C,D],bank=.5)` once in setup, `F.at(glide(t,S)).put()`; even speed, no loops |
| screwed to it: bonnet, wheel, inside, tool | `mount(truck,(1.4,3,.9),(0,-2,.6),20)` in metres of the thing; `calm=.7` keeps the horizon |
| what a person sees | `eyes(person,look_at)` + `hand(t,'walk')`, hide the person, hands at the lower edge if they do something |
Drone: say height, way, angle. High and slow explains, 1 to 3 m over the ground is speed. FPV leans in bends, never rolls over.

## 9. Hand and shock, always after `put()`
`hand(t,kind,k)`: `tripod` (still, but alive) · `steady` · `news` (nervous) · `walk` · `run` · `car` · `rough` (bad road) · `drone` · `boat` · `engine`. k .5 weaker, 1.5 stronger. A long lens gets less by itself. Most shots: `steady` with k .5 to 1. None on product tables, plans, straight-down pictures.
`hit(t,when,k)`: a blow: crash, door, explosion (sound in the same picture). `rumble(t,strength)`: something heavy comes, strength may grow.
`whip_out(t,S,55)` at the end of a shot and `whip_in(t,55)` at the start of the next: same number, same direction.
Slow motion, speed change, freeze inside a shot: `tempo` (`motion.md`), speed 0 = frozen world while the camera goes on: `c=tempo([(0,1),(1,1),(1.1,.02),(2.2,.02),(2.4,1)])`, things by `c(t)`, camera by `t`.

## 10. The same without code: "camera" in story.json
`def p05(t): drive(t); film('05',truck,t)` in scene.py, then everything else in words; a wish of the user is changed in a second:
```json
{"id":"05","secs":4,"camera":{"size":"whole","side":"back right","up":"low","mm":28,"place":"left",
  "move":"orbit 40, push .7","start":0,"land":0.4,"hold":0.3,"hand":["car",0.8],"hit":[1.4,0.6]}}
```
`move`: push orbit arc_up crane lift truck ahead pan tilt zoom vertigo tip, several with commas. `"to":{"side":"front","size":"half"}` = goes there (`"way":"line"`). `"curve":"snap"` instead of start/land. Also `at f roll wait whip_in whip_out`. After a change: `redo FOLDER 05`.

## 11. Effects on the finished picture (no new 3D pictures: change, then `reel.py join FOLDER rough`)
Whole film, `"look"` beside `"shots"`; a shot may have its own on top. Start with this, not more:
```json
"look":{"grain":0.25,"vignette":0.3,"glow":0.2,"tone":"warm"}
```
`grain vignette glow fringe barrel lines` 0 to 1 · `split` .3 to .6 = sunlight warmer, shade bluer (morning, evening, snow; not with `tone` cold, night or grey) · `bars` 2.0 = cinema bars (not over words) · `tone`: `warm cold teal old grey night cctv soft strong`. Old memory = `old`+grain .6 · security camera = `cctv`+lines .8+grain .5+high still view · dream = `soft`+glow .6.

One shot, `"effects":[...]`, `at` = second in the shot, `k` = strength, `up stay down` = seconds:

| kind | for |
|---|---|
| `punch` k 1.12 | jumps nearer and stays (`stay`: comes back); on a strong word |
| `pulse` at [1,1.5,2] k 1.05 | beats |
| `zoom` from 1 to 1.1 | a still picture lives |
| `flash` | lightning, photo, spark |
| `rush` | speed, shock |
| `split` · `shake` · `glitch` | blow, broken machine, bad signal |
| `blur` · `ghost` | dizzy, waking up |
| `edges` · `dark` · `grey` · `tint` colour | fear, blackout, hopeless, alarm |
| `leak` | sun, memory |
| `freeze` at, secs | picture stands (best up to the end of the shot) |

One effect a moment, three kinds a film. An effect without a reason in the story or a sound makes it cheap. Never over a number people must read.

## 12. From shot to shot: `"into":{"kind":"whip","secs":.3,"way":"left"}` in the shot that ENDS
No `into` = hard cut: right for 8 of 10 cuts.

| kind | for |
|---|---|
| `dissolve` .4 to .8 | time goes by, two pictures of the same shape |
| `black` / `white` | end of a part / memory, explosion |
| `flash` | shock, photo |
| `whip` + way | quick change of place; better with `whip_out/whip_in` in 3D too |
| `zoom` | into something, next is inside. x, y = where |
| `slide` `wipe` + way | comparison, before and after |
| `iris` x, y | old film, looking through a hole |
| `blur` `leak` | dream, soft change |
| `glitch` | screen, security camera, fault |

In 3D without effects: cut on the strongest moment of a movement, the same shape in the same place, something passes before the lens, go into the dark or into a hole. Both shots move the same way at about the same speed on the picture (`camera` prints it).

## 13. What the user says, what you change
| User | Do |
|---|---|
| "अजून जवळ" / "और पास" / closer | size one step nearer (or `.push(.7)`) |
| "लांबून", "पूर्ण दिसू दे" | `whole` / `far` |
| "वरून" / "ड्रोन" | `up` high, drone, top |
| "खालून", "मोठा वाटू दे" | `up` low / ground, mm 22 to 28 |
| "बाजूने", "मागून", "समोरून" | `side` |
| "गोल फिरव" | `orbit` 40 to 90 |
| "झूम कर" | mostly they mean `push`; a sudden one = crash zoom |
| "हळू", "स्मूथ" | less way in the same time, `glide` land .5, `hand` k .3 |
| "भारी", "फिल्मी" | lower camera, wider lens, something near at the edge, orbit + push, long landing, glow .2 |
| "खरं वाटू दे" | eye height, `hand steady`, f 8, small lag, no effects |
| "थरार" | `car`/`rough`, 22 mm, near the ground, shorter shots, one `hit` |
| "काहीतरी वेगळं" | show `reel.py angles`, let them choose |

## 14. Recipes
- **Vehicle**: low behind 24 mm + lag .3 · wheel `close` `at=(1,.7,-.8)` 35 mm · mounted on the side · from inside 20 mm · straight down with the road · front, low, 85 mm: it comes and does not arrive · passes the standing camera.
- **Machine, how it works**: whole three quarter 50 mm · `Opened` with slow orbit · pure side for the working · detail 85 mm f 4 with rack focus from cause to result · back to the whole.
- **Building, place**: `far` + crane up · `ahead` through the gate at eye height · `lift` along the storeys · drone orbit 20 degrees · straight down for the plan · last picture = the first.
- **Person** (never very near): from behind walking + `lag` · `over` the shoulder · hands `close` · place `place` from above when alone.
- **Product, small thing**: `studio()`, 85 mm, orbit 25 + push .85, hold 1 s · detail · lands on the best side.
- **Danger builds up**: far and still → half with slow push → close, `hand` grows → 1 vertigo or crash zoom → quiet wide picture.
- **Number, comparison**: camera still or slow push, both things in one picture `view([a,b],'whole','front')`, same light.
- **First 2 seconds**: start=0, near, low or strange angle, something comes towards us.

## 15. Check: `reel.py camera FOLDER` (after the board, before `rough`; `--fast` = only words)
Looks at every shot and every cut without drawing the film and writes `out/camera.jpg`: first, middle, last picture with thirds, the zone of the words (dashed) and the frame of the main thing. It sees the main thing by itself when the shot uses `view()` or `film()`; else write `hero('03',truck)`.

| It says | Repair |
|---|---|
| jumps, starts or stops suddenly | `glide` instead of `if t<`; same formula before and after; no `linear` with rest |
| background rushes | less way, more time, wider lens, main thing nearer. Above .9 picture widths a second nothing can be read; up to .3 is calm. Chases and whips may |
| inside a thing, few cm away | larger size, other side, wider lens; inside a vehicle use `mount` |
| something stands in front | other `side`, higher, or hide it in this shot |
| main thing outside, hidden, too low | `view` or `look` instead of fixed points, `place` |
| almost the same picture as before | 30 degrees, or two sizes |
| crossed the line | same side, or a picture from front or behind between |
| horizon leans | `level()`, or on purpose |
| does not move at all | on purpose? `hand(t,'tripod')` |
| small jumps all the time | `view()` was given a `side` or `size` that changes every frame: it measures the thing anew each time. Keep `view()` fixed and move with `.orbit()` `.push()` |
On a whole film it takes minutes: after a change look only at the changed shot and its neighbours, `--shots 04,05,06`.
It does not judge taste: look at the sheet yourself, then watch `rough` once only for the camera: does the eye always know where to look?

Speeds: pan over a sharp background, one picture width in about 6 s is perfectly smooth, 3 s is usual in reels, quicker trembles. Slow swinging (one swing in 2 to 5 s) makes people sick: only `boat`, short.
