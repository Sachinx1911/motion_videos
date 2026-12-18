# SRS Dwell - a NEW look for every reel (2 Dec 2026)
User's rule: the five looks (Index II v3b, दोन lanes, Ivory, Documentary, Gold) are **references, not templates**.
Never build a reel as "the Documentary one" or "the Gold one". For every reel, design a fresh look by mixing
elements from all of them (and new ones), chosen for that topic. Each reel must feel like SRS Dwell, but never like a copy of an older reel.

## 1. What stays the same (brand) vs what changes (every reel)
| Always the same (so it is "our" video) | Changes in every reel (so it is unique) |
|---|---|
| Logo top-left, safe area, 1080x1920, voice + word sync | Background world (paper, blueprint, city night, parchment, glass, chalkboard, map, 3D room...) |
| Poppins font, white/ink text, gold pill = fact, red pill = problem | Accent colour pair (within navy/gold/coral family, or one new pair per reel) |
| Structure: hook, 3-4 sections, verdict, CTA comment box, outro logo + Follow | Shape language (rounded cards / torn paper / stamped tags / neon lines / sketch) |
| Fact-checked numbers, sources in outro | Section transition (never the same as the last 3 reels) |
| Sound set (pop, swoosh, impact) | Hero objects and how they animate (see section 3) |
|  | Ambient motion layer (see section 2) |

## 2. The screen is never empty, something always moves
Think of 5 layers. Every second of the reel has layers 1, 2 and 3 alive; 4 and 5 come on their words.
1. **Background** - never static: slow push / pan / parallax (2-3 depth planes), or a living texture (paper fibres, blueprint grid drawing itself, city lights twinkling).
2. **Ambient layer** (low contrast, 20-35% opacity, behind the content) - floating particles, dust in light, moving clouds, drifting grid lines, small icons orbiting slowly, ticking numbers, map routes drawing, light sweep. It fills empty corners so the frame never looks bare.
3. **Hero** (centre) - the object the voice is talking about. It keeps doing something small after it lands: breathe (scale 1.00-1.03), glint, a highlight ring, a part lighting up, a needle twitching.
4. **Labels / text** - key word or number on its spoken word; a typing line or underline that draws itself under the text.
5. **HUD** - progress bar, section chip, small counters at the edges.

Rules:
- No dead air: if nothing new lands for 2 s, layer 3 must do a visible micro-action (highlight, zoom-in on a detail, pointer, pulse).
- Fill the frame with *composition*, not clutter: hero in the centre, supporting elements in the upper and lower thirds, ambient in the corners. Main reading items still max 3 at once (VIDEO_RULES §4); ambient + HUD do not count.
- Use the full height: top third (title / context), middle (hero), lower third (detail card, typing text, mini chart). No big flat empty band.
- Every focus change is guided: highlight ring, spotlight darken (rest 15% darker), arrow that draws, or camera zoom into the part being spoken.

## 3. Element library - pick different ones each reel
Never reuse the same object drawing + same animation as the last 3 reels on that topic (check `research/looks_log.md`).

### Home / flat / building
- Styles: line-art that draws itself · isometric 3D block · blueprint (white lines on blue) · flat-colour illustration · paper cut-out · photo cut-out · glass/hologram wireframe · clay/3D render · chalk sketch · map pin with tiny house.
- Types: chawl, old society building (redevelopment), new tower with crane, bungalow/row house, 1BHK floor plan, terrace flat, CIDCO lottery block, under-construction skeleton, township skyline.
- Animations: floors stack one by one · building rises from ground with dust · X-ray / cut-section shows inside rooms · floor plan unfolds from roof · windows light up one by one (= families) · one flat highlighted in the tower · crane lifts the price tag · keys hand over · door opens to reveal the number · walls measure themselves (carpet vs built-up) · old building crumbles and new one grows (redev) · sun moves across, shadows turn (time/delay) · "SOLD" / "PENDING" stamp hits a flat.

### Money / loan / tax
- Styles: notes stack, coin column, bank passbook, EMI calendar, receipt that prints, ATM screen, meter/gauge, piggy bank, UPI screen, cheque being written.
- Animations: stack grows / shrinks with the number · money flows along a pipe from buyer to builder/bank · receipt prints line by line · % slider · meter needle swings · calendar pages flip with EMI ticks · bars race.

### Law / documents / government
- Styles: agreement with clause highlighted, stamp paper, rubber stamp, file with tabs, court hammer, rule book (UDCPR / RERA) opening to a section, notice board, newspaper clipping, signature line.
- Animations: highlighter marks the clause on its word · page flips to section number · stamp slams · magnify-free zoom into a line (no magnifier prop) · checklist ticks itself · red tape wraps a file (delay).

### Time / delay / process
- Clock hands spinning, calendar tear-off, timeline road with milestones, hourglass, progress bar stuck at 90%, step-by-step path with footprints, train of stages.

### People
- Buyer / family / builder / bank officer / society committee as: photo cut-out, flat illustration, simple silhouette, emoji-style avatar, chat bubbles between them. Show reactions (shock, relief) with small motion (head tilt, bubble pop).

### Data
- Bar race, donut that fills, line chart that draws, comparison scale (two pans), stacked tiles, heat map of areas, map of Navi Mumbai / Mumbai with pins dropping, number counter, versus split screen.

### Transitions (rotate, never repeat the last 3)
Gold bars · blinds · ring wipe · light sweep · paper tear · page turn · blueprint unroll · zoom-through-window · door opens · map zoom · ink splash · grid flip · shutter · camera whip-pan blur.

## 4. Per-reel "look recipe" (step 4 of the workflow)
Before writing scenes, Claude writes `look.md` in the reel folder (5-8 lines) and shows it to the user:
- World / background: ...
- Accent pair + shape language: ... (colours: take the next unused combination from research/COLOR_COMBOS.md that fits the topic, mark it used there; never purple/lavender)
- Hero objects per section (style + animation): ...
- Ambient layer: ...
- Transition: ...
- What is new vs the last 3 reels: ...
Then adds one line to `research/looks_log.md`. Helpers from the theme folders (doc.js, gold.js, lib.js) may be reused, but restyled, and new drawings are added to the shared library rather than copied per reel.

## 5. Documentary board look - DO NOT USE (user, 8 Dec 2026: "hi style nako ahe aplyala ithun pudhe"; only the RERA reel keeps it) (engine/board.js, added 8 Dec 2026; idea from cinematic-skill, notes in research/CINEMATIC_SKILL_NOTES.md)
Good for document-heavy topics (DA, PAAA, GR, Index II, agreements, a case with many papers). Still a NEW look per reel: change the surface (cork / linen / slate / blueprint or a new `tex`), paper colours, pin/tape, stamp colours.
- One board, clusters per section (about one paper's width apart), ONE continuous camera (`SHOT`), no cuts. Travel along a `BSTRING` (this leads to that) or whip (auto swoosh).
- One hero per line: spotlight on it (`rad`, `dim`), the rest dims. Land the camera about 0.3 s AFTER the hero appears. Hero zoom 1.25-1.35 on 9:16.
- Hits land on the word with `Q('शब्द')`: `BSTAMP` (shake + impact), `BMARK` highlight/ring, `BCOUNT`, `BLABEL`.
- Papers are recreations: grey rows + one real line + `नमुना` tag. Never fake body text, never a real person's document.
- End on a pull-back that reads as one composed board + one big label/number (screen-fixed title pill above it).
- Keep the surface low-contrast and grain off (file size). Plan it first in `beats.md` (research/BEAT_TABLE_TEMPLATE.md, `tools/beats_lint.py`).
- Demo: reel_board_demo/out/Board look demo.mp4 (9 s). Not used in a real reel yet: check looks_log before using it.
