# Reference breakdown: "The story of 300" = Thermopylae, 480 BC (64.9 s, 1080x1920, 30 fps)
Studied 25 Dec 2026. `an/sheet.jpg` (36 frames, ~1.8 s apart), `an/detail.jpg` (0.1 / 7 / 60 s). Same maker's method as `../ref_best_work/ANALYSIS.md`; read that first. Data only, never copy art or music.

## 1. In one line
300 red cloaks hold a narrow strip between a cliff and the sea against 14,600, over three days, until the counter reads 0.

## 2. Story (14 phases)
| Time | Beat |
|---|---|
| 0-5 | THE THREE HUNDRED: "One road south. Three hundred in the way." Starts CLOSE on the red block, then pulls out and the huge army fills the top |
| 6-9 | SHIELDS LOCK: first clash, dust line |
| 9-12 | THE FEINT: Spartans step back, enemy follows |
| 13-16 | ABOUT TURN: they turn and strike |
| 17-21 | THE WATCH: night 1, blue image, hundreds of orange torches, counters stand still |
| 22-30 | THE IMMORTALS, STILL STANDING: day 2 |
| 31-41 | THE HIDDEN PATH: night 2. A line of torches crawls over the mountain, camera leaves the pass to follow it |
| 42-47 | BEHIND THE LINE: dawn, the column comes out at the back |
| 48-53 | ONE LAST CHARGE, CUT OFF |
| 54-62 | THE LAST CIRCLE, THE SKY DARKENS: ring of red, arrows from both sides, 128 to 50 |
| 63-65 | THERMOPYLAE: 0 / 13,985. "The pass fell. The story survived." |

## 3. What it adds to the Cannae method
- One hero gets a name and a yellow tag (LEONIDAS) from start to end.
- One full sentence under each phase title. This is the emotional voice of the film.
- Day / night change is the main visual refresh: straw #9B7E5D by day, blue with orange torches by night. It is a colour grade on the same ground, not a new map.
- Reveal by camera: the threat (torches on the ridge) is seen by the viewer before the heroes know. Best moment of the film.
- More camera HUD: compass strip, height scale (AGL), HFOV, OPT zoom, 10 M scale bar, crosshair. Zoom runs 1.3x to ~5x.
- The label `LEGEND / SIMULATED FORCE COUNTS` tells the viewer honestly that the counts are not history.

## 4. Picture and camera
- One unbroken shot, no cuts (0 found at threshold 0.25). Slow zoom in and out plus one long pan over the ridge.
- Ground is a still image: rocks and surf turn soft at 4x zoom (see `an/detail.jpg`). The soldiers stay sharper, so they are a separate layer (guess: sprites in code).
- Close up there are only a few hundred men on screen, so this is much lighter to build than Cannae.
- Red against dark grey: you never lose the heroes, even at 50 men.

## 5. Sound (measured)
- No speech. -14.1 LUFS, LRA 6.5: the widest dynamics of the three.
- Fight noise from ~6 s; night is quiet (-22 to -24 dB, 13-22 s); drop at ~28 s; dip to -19 dB at 52-53 s, then the loud ending from 54 s; strongest noise burst ~60-62 s, where the arrows fall.
- Same recording as the other two; from 28.5 s it is aligned to the second with `ref_rohan` (r 0.94).

## 6. Use for us
Best model for a Maratha last-stand story: small force, narrow pass, one named hero, a hidden danger, a last line of text that turns defeat into meaning. Build recipe: see `../ref_best_work/ANALYSIS.md` section 10. Extra work here: night grade + torches, arrows, a second high-resolution ground tile for close shots.
