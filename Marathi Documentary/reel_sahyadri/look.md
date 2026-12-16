# Sahyadri - look options (16 Dec 2026, PROPOSED, waiting for the user's choice)

Engine: explainer-video skill (user, 16 Dec 2026: "Sahyadri video explainer-video ne banav"), installed at `~/.cache/doorlessai/explainer-video` (EXPLAINER_ROOT). Project HTML lives in `explainer/` and imports `/core/runtime/*` from EXPLAINER_ROOT. Not the SRS Dwell engine, not board.js.

- Test page: `explainer/look_test.html` (3 stills: t 0-1 A, 1-2 B, 2-3 C). Fonts copied to `explainer/fonts/` (Mukta ExtraBold/SemiBold, Tiro Devanagari Marathi): Devanagari conjuncts render correctly in the stage's canvas text (`st.drawText`, family param).
- `storyboard.jpg`: per option our real Sahyadri test frame + 2 engine demo frames as style reference.
- Palette (ours, not a channel's; no purple): basalt #2B2E2F/#43484A, monsoon green #3F7D4E/#6FA35C, laterite #B5562F, saffron #E8912B, sea teal #2F7C8C, paper #F3EAD8, desh #DCC59A.

## Acts (≈14.6 min)
1. जन्म: lava, Deccan Traps, broken west edge (0:00-2:00)
2. भूगोल: map, Kalsubai, Konkan Kada, rain + rain shadow, rivers east (2:00-4:30)
3. प्राचीन वाटा: Naneghat, Satavahana, caves, dynasties (4:30-6:30)
4. किल्ले आणि स्वराज्य: Torna, Pratapgad, Sinhagad, Raigad (6:30-9:30)
5. मुघल, पेशवे, ब्रिटिश: Aurangzeb sieges, Bhor Ghat rail (9:30-11:30)
6. जिवंत सह्याद्री: forests, Kaas, UNESCO, threats, ending (11:30-14:40)

## Options
- A Illustrated relief atlas (base: geo-puzzle-diagram + battle-map-tactics): one living map, zooms to passes, forts, rivers, routes. Best for acts 2, 3, 5.
- B Cut-section diorama (base: geo-puzzle-diagram block + heritage-architecture-walk): lava layers, rain-shadow block, fort cross-section with tanks and gates, Kaas block. Best for acts 1, 2, 4, 6.
- C Painted dusk chronicle (base: epichistory-3d-campaign + spotlight-map-flyover): painted ridges and forts, bhagwa, silhouettes only (no faces of Shivaji Maharaj or other real people), mist. Best for acts 4, 5, 6.
- Recommended: mix by act (B for 1, A+B for 2, A for 3, C+A for 4-5, B+C for 6), one palette and font set so it reads as one film.

## Open
- Caption in B needs a dark band behind white text on paper backgrounds.
- Maps: real geometry from OSM before render (coast, crest, forts, Naneghat, rivers). Test frame coords are approximate.
- After the choice: full storyboard, one frame per act, in the chosen look.
