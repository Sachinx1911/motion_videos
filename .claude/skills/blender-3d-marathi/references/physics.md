# Physics: what works, tested on 27 Dec 2026 (2.5 s, RTX 3050)

| Type | Working out | Result | Use |
|---|---|---|---|
| Cloth | 7.5 s | very good | skirt, dhoti, scarf, flags |
| Falling, hitting | 0.4 s | very good | pots, fruit, boxes, stones |
| Soft, bouncy | 1.4 s | good as cloth with air inside; SOFT_BODY collapsed | sweets, balloons |
| Fire, smoke | 12 s | good | camp fire, stove |
| Water | 42 s at resolution 64 | weak, tiny splash | not yet; puddles are a material (`fx.wet_plaza`) |

Try one: `make.py physics fire`. The code is `examples/physics_tests.py`.

## Clothes
- Start people at t = -1 (`pose` and `act`): the cloth needs time to settle before the first picture.
- `O.simulate()` after `finish()`, then `bpy.ops.wm.save_mainfile()`: the result is stored in the file.
- Every cloth touches only its own wearer (collection `<name>_solid`). Without this, 2 people took over 2 minutes.
- A hidden stiff petticoat keeps a skirt from falling in between the legs. Its surface must point outwards, otherwise it sucks the cloth in and the legs show. The code checks this.
- Skirts: bend about 2, stiff 20, mass .15. Softer cloth clings like trousers.
- A scarf end that hangs over the belt pokes into the skirt: end it above the belt.
- Clothes do not touch each other. For a story of several shots simulate all of it once; a person who jumps to another place at a cut gives the cloth a violent pull, so check the first .5 s after each cut (not tested yet).

## Falling things
```python
P.floor(ground_object); P.land_on(ground_object)
P.fall(pot)                      # from the start
P.fall(ball, .45, mass=9)        # follows its keys until .45 s, then flies on by itself
P.bouncy(sweet)                  # update the view layer first so that its size is known
```
Mass matters: a light ball bounces off a pyramid, 9 kg knocks it over. See `examples/falling_pots`.

## The lamp flame stays a mesh
Real fire is blurred, slow and hard to make bigger or smaller at a given moment. `D.flame(n, [(t, level), ...], END)` is quick and reads well.
