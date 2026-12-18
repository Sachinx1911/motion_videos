# Sahyadri - look (16 Dec 2026): CHOSEN by the user "सर्व ठीक, रंगवलेला सह्याद्री मिश्रण घे" = C painted Sahyadri as main + A tilted painted relief map + B only for 2 geology beats. Full storyboard next.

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

## Check against looks already made (16 Dec 2026, user: "apn konte konte styles kele ahet te check kar")
Sources: `SRS Dwell/Reels/research/looks_log.md` (37 rows), every `look.md` in the repo, `New Account/` (Asli Tasveer), `SRS Dwell/look/` (YouTube).
- Maps done before: Navi water (dark street map + HUD), NM race (night-blue news map), Mangrove map (flat 2D OSM, white) = REJECTED by the user after the final video, Gift deed route map. -> Option A must not be a flat 2D map: relief, tilt, painted terrain.
- Cut-section done before: Metro under river (13 Dec, white page + dot grid), PAAA dollhouse section, Feasibility iso foam model. -> Option B is the closest to a repeat; use it only where it explains (lava layers, rain shadow), painted not white-page.
- Dusk/evening done before: Gift deed (evening city parallax), PAAA (dusk lavender city). Painted mountain landscape with forts = new. -> Option C is the freshest.
- Asli Tasveer: "Kagaz cut-out" cream paper (3 videos) -> no paper cut-out (TED-Ed style) here.
- YouTube (SRS Dwell): navy + gold.
- Banned everywhere: documentary case board (board.js), split-curtain transition, purple/lavender, dark maroon bg.
- Updated recommendation: C as the main look (painted Sahyadri), A as a tilted painted relief map for geography and routes, B only for the 2 geology beats.

## Engine notes (Windows)
- `node core/render/readcheck.mjs ...` does nothing on Windows (its `import.meta.url === file://argv[1]` check fails); call `runReadcheck()` via `node --input-type=module -e` and map `python3` -> `python` (WindowsApps python3 has no numpy) with `syncBuiltinESMExports`. look_test.html readcheck 16:9: passed, no issues.

## Storyboard v1 (16 Dec 2026) - APPROVED by the user after comparing 3D / AI / D / E ("ha asa karuya")
`storyboard.jpg` = 6 frames from `explainer/storyboard.html` (t = 0.5 ... 5.5, one per act), readcheck 16:9 passed.
1 जन्म: night-red sky, stacked basalt layers, glowing fresh flow (B). 2 भूगोल: tilted painted relief map with horizon, clouds on the west face, rivers east (A; coords approximate, OSM check before render). 3 नाणेघाट: dawn pass between two cliffs, cave with inscription, stone steps, caravan silhouettes (C). 4 रायगड: dusk, fort on cliff, bhagwa, mist (C). 5 औरंगजेब: night fort, Mughal camp fires below (C). 6 कास: monsoon ridges, waterfall, flower carpet (C).
Faces: none (silhouettes only).
