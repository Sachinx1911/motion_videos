# Movement, passages between shots, first seconds
`from motion import *` in scene.py (also brings everything of `engine`). All tools: made once in the world part or `setup`, used in `pose(t)`.

## Tools
| Want | Use |
|---|---|
| Slow motion in the middle of a shot | `c=tempo([(0,1),(1,1),(1.3,.15),(2.2,.15),(2.6,1)])`, then `r=c(t)` and everything by r; `shutter=.22` |
| Loose thing swings after a brake or bump | `s=Spring(lambda t:-6 if 1<t<2 else 0, 4, hz=1.3)`, `body.rotation_euler.x=s.at(t)` |
| Any road, river, rail, drone or aeroplane way | `p=Path([(0,0,0),(0,80,0),(40,150,5)],lean=1,v=15)`, `o.location,o.rotation_euler=p.at(v*t)`; second lane `side=3.5`; `p.ribbon(7,material)` draws the road; camera: `cam(p.at(d-12,z=4)[0],p.at(d)[0])` |
| Traffic that keeps distance, brakes, starts at a signal | `q=Queue(8,12,14,lead=lambda t:14 if t<3 else 0)`, place vehicle i by `q.at(i,t)[0]` on a `Path`; `q.min` = smallest gap |
| Machine opens and shows its parts | `x=Opened([(cover,(0,0,.6)),(fan,(0,.4,0)),...])`, `x.at(ease((t-1)/3))` |
| People at a distance: walk, run, stand | `a=Person(at=(2,0,0),turn=pi/2,shirt='#4f6a80',head='turban',long=True)`, `a.walk(t,1.3)` and move `a.o` 1.3*t metres to its front; feet do not slide on a straight way. At most a fifth of the picture height, no close view; other `seed` = other step and look |
| Falling, braking, flicker | `fall brake nz` in `engine.py` |

## How long things take (seconds)
Look somewhere .3 · take a thing .5 to .8 · step .5 · blink .15 · door 1.2 · car from 60 to 0 hard: 2.4, truck 4 or more · a heavy thing starts slowly and stops with a small return · small things quick, big things slow (twice as long: 1.4 times slower).
Order of a clear action: small move the other way, the action, a rest of .3 to .5 s so the eye understands. Not everything at once: the main thing first, others .1 to .3 s later. Nothing in nature stops all its parts in the same picture.
Turning things: add up the angle by formula, never let the program guess between two pictures of a quick wheel.

## Words need time
.8 s + .4 s for each word before it goes. A number that runs: .5 s of rest on the last value. Never a new caption in the same moment as the main action.

## From one shot to the next (choose for a reason, 2 or 3 kinds in a film)
- hard cut on the strongest moment of a movement; the next shot goes on with the same direction
- same shape in the same place (wheel to clock, headlight to sun)
- something passes close before the camera (truck, pillar, smoke)
- go in: camera enters the thing, next shot is inside
- sound first: the next sound begins .3 s before the picture
No turning, zooming, flying passages without a reason. Same direction of travel through the whole film, or show the turn.

## First two seconds
- Picture 1 already shows the danger, the odd thing or the big number, large and moving. No title, no logo, no empty road first.
- The viewer must ask one question at once. Answer it late. Before one question is answered the next one opens.
- One strongest picture of the film in the middle, and a quiet, clear end picture that fits the first (it plays again).
- Ask for one thing only at the end: comment, or follow, not both.

## Before the film goes to final
Read the strongest 3 pictures at full size, then 3 neighbours of one quick shot (`rough` or `first`): flicker, jumping smoke and missing things are seen only in neighbours. `reel.py check` names places where one single picture is different: look at each.
