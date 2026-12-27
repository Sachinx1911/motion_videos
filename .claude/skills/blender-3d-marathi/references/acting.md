# People and acting

## A new person
```python
D.add(dict(name='Nila', base=col('5aa0dc'), cloth=col('2b4a8c'), paint=col('f6e7c8'), fat=1.0, eye=1.0,
           brow=(.03,.015,.01), mustache=0, scarf=col('f2b21b')), 1.05)      # last number: height in metres
```
`base` skin, `cloth` upper body, `paint` pattern lines, `fat` .9 to 1.15, `eye` 1.2 for children. Child .80 to .85, adult 1.05 to 1.2. All share one skeleton, so movement is worked out once.

Clothes: `O.dress_chimni('Nila')` or `O.dress_ajoba('Nila')`, or your own mix. Do not use `scarf` together with an outfit.
```python
O.solid(n)                                               # first: cloth rests on the body
O.hair(n, 50, 74, 118, dark)                             # hairline angles: forehead, side, back
O.skirt(n, col('b81d2c'), col('f4b728'), r1=.43)         # r1 hem width, z1 hem height
O.drape(n, [(point, side), ...], width, colour, border, (from, to))   # held between from and to (0..1), rest hangs free
O.dot / O.earrings / O.rings / O.braid / O.flowers
```
`dress_chimni` and `dress_ajoba` at the end of `outfit.py` show good numbers. Sizes are in skeleton units (about 1.4 high), not metres.

## Movement
- `act(n, clip, t, blend=.3, offset=.5)`. Clips ending in `_Loop` repeat, others hold the last picture. Give people different `offset`, otherwise they move like one machine.
- `pose(n, t, (x,y,z), yaw, interp='EASE')`, yaw 0 = towards the camera; `face(a, b)` gives the yaw; `walk_to` returns the arrival time; `away(n, t)` takes someone out of a shot.
- Good clips: Idle_Loop, Idle_Talking_Loop, Walk_Loop, Jog_Fwd_Loop, Sprint_Loop, Dance_Loop, Crouch_Idle_Loop, Hit_Chest, Interact, PickUp_Table, Spell_Simple_Idle_Loop (reaching out), Push_Loop, Sitting_Idle_Loop, Sitting_Talking_Loop, Fixing_Kneeling, Jump_Start/Loop/Land, Roll, Death01 (falls down).
- Tried by us: Idle, Idle_Talking, Walk, Dance, Crouch_Idle, Hit_Chest, Interact, Spell_Simple_Idle. Check the others with stills.

## Faces and small movement (this is what makes them alive)
```python
fx.controls(n)                                   # once, before any to()/mood()
mood(n, t, 'happy' | 'laugh' | 'sad' | 'fear' | 'wow', dur)
to(n, t, dur, nod=-10, turn=20, gx=.5, gz=.5)    # head up, head to one side, eyes
hop(n, t, height); fx.bake(n, END)               # bake once, at the end
```
Channels in degrees: nod turn tilt (head), lean sway twist (chest), armL/R (forward), outL/R (sideways), foreL/R (elbow). Eyes gx gz from -1 to 1. shake 0 to 1 for fear.

- Eyes move first, the head about .1 s later, the body last.
- Something happens → .15 s → face changes. Never everyone at the same moment.
- Joy: arms with `out`, not `arm` + `fore`, which put the fists in front of the face.
- An emotional moment needs about 2 s; .9 s was too short to read.
- Blinks are automatic; pass `blink=False` for a fear or wonder close-up.
