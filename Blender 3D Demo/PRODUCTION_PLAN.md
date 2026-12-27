# Production plan: "Tuljabhavanichi Lek" (45 s, 9:16, 24 fps, 1080 frames)

Status: DRAFT, waiting for the user's approval (27 Dec 2026). Nothing in stages 1 to 12 is built yet.
Rule from the user: follow the real studio flow. Characters first, then sets and props, then scene assembly, then camera and animation. Everything is built and rendered in Blender. Show the plan / design first, build only after a yes.
Rule for Claude: no stage starts before the gate of the stage before it is approved. No rig, colour or animation on a sculpt that is not approved (this is what went wrong with Ambika v1).

## Stages and gates

| # | Stage | Output | Gate (user says yes) |
|---|---|---|---|
| **A. Pre-production** | | | |
| 1 | Story and shot list | 14 shots with seconds, one action each | story |
| 2 | Character design | design sheet per character: front, 3/4, side, back, face, 6 expressions, colour palette, height line-up, silhouette test | **G1 characters** |
| 3 | Set, prop and colour design | concept per set, prop sheet, colour script (one colour thumbnail per shot) | **G2 sets and props** |
| 4 | Storyboard and animatic | 14 frames cut to the music, 45 s | **G3 timing** |
| **B. Assets** | | | |
| 5 | Character sculpt | grey model beside its design, turntable, silhouette | **G4 sculpt** |
| 6 | Topology, hair, cloth, materials | clean mesh, hair strands, simulated folds, skin / eye / cloth shaders, neutral studio light | **G5 finished look** |
| 7 | Rig and tests | body rig, face shapes, braid and sash bones; test: 6 expressions, walk, run, arm raise | G6 motion test |
| 8 | Sets and props model | sets with textures, props, own library .blend files | G7 set stills |
| **C. Shots** | | | |
| 9 | Scene assembly and layout | characters + sets linked per shot, camera and lens, plain blocking; replaces the animatic | **G8 camera** |
| 10 | Animation | blocking poses > timing > polish; then face, then braid / sash / cloth | G9 blocking, G10 polish |
| 11 | Effects and lighting | gold light, chains, dust, sparks, goddess shadow; light per the colour script | G11 one lit frame per shot |
| **D. Finish** | | | |
| 12 | Render, colour, sound, title | EEVEE 540p check, notes, 1080p final, colour, music and sound effects | final |

Story, storyboard and animatic come before heavy modelling so that only what the camera sees is built. Simple box versions of the sets are used at stage 9 if a set is not finished.

## Shot list (draft)

| # | s | Set | Action | Camera |
|---|---|---|---|---|
| 1 | 2.5 | Fair, dusk | Bike rushes past, thief pulls Aaji's mangalsutra | low, fast pan |
| 2 | 2 | Fair | Aaji falls back among the flowers | push in |
| 3 | 3 | Fair | Ambika turns, eyes turn gold | close-up, slow push |
| 4 | 2.5 | Lane, night | Two thieves ride off laughing | tracking, front |
| 5 | 3 | Lane | Headlight finds Ambika standing in the way | from behind the rider |
| 6 | 2.5 | Lane | They swerve; she already sits on the wall | side tracking |
| 7 | 3 | Lane | Thief sweats; she glides beside him | profile close-up |
| 8 | 2.5 | Wada yard | Bike skids to a stop | wide, low |
| 9 | 3 | Wada | Door opens, gold light, her silhouette | low hero angle |
| 10 | 5 | Wada | Thieves back off, gold chains rise from the floor | slow orbit |
| 11 | 6 | Wada | She raises her hand, goddess shadow grows on the wall | pull back and up |
| 12 | 2.5 | Wada | Thieves bound, looking up in awe | high, close |
| 13 | 4.5 | Fair, night | Mangalsutra returned, Aaji's hand on her head | slow push |
| 14 | 3 | Title | 3D gold title (title.py is ready) | slow push |

The goddess appears only as a shadow of light, treated with respect. The fight is replaced by chains and shadow: safer and stronger than scripted hand-to-hand action.

## Asset list
- **Characters (4):** Ambika (hero, full detail), Aaji (hero, close-ups), Thief 1 (hero, close-up in shot 7), Thief 2 (secondary). Background fair people: 4 simple bodies, blurred.
- **Sets (3):** fair with black stone temple; stone lane; wada yard and hall. Shot 13 reuses the fair with night light.
- **Hero props:** mangalsutra, motorcycle, gold chains, flower baskets with marigold and jasmine, stool.
- **Set props:** lamp tower, oil lamps, garlands, paper lanterns, flags, stall, wooden doors, steps, pots.
- **Effects:** eye glow, gold light trails, dust, sparks, petals, goddess shadow.

## Design rules (checked at every gate)
1. Silhouette: readable as a black shape. 2. Shape language: Ambika = soft circle face + firm diagonals; Aaji = round, small, bent; thieves = long thin triangle and heavy block. 3. Proportions measured from the design sheet, not guessed. 4. Detail goes to eyes and face first. 5. One main colour per character: turmeric yellow, indigo, purple, dull olive. 6. Pose: weight on one leg, line of action, no symmetry. 7. Light: soft key, cool fill, warm rim.

## Open decisions
- Base sculpt source, needed at stage 5 only: Tripo from our design sheet (free plan = public, non-commercial test; Pro $20 a month) or MPFB fitted by script.
- Account that will post it. Voice: none except one Marathi line at the end (proposal).

## Working rule
One stage per session (tokens). Each session reads HANDOVER.md and this file, does one stage, shows it, stops at the gate.
Folder: `design/` (sheets, boards), `assets/characters|props|sets/`, `shots/s01...s14/`, `out/`.
