# look.md - Pavankhind (25 Dec 2026, APPROVED by the user)

One unbroken drone view, top of screen = east. Real terrain for the map, generated pictures for the ground, code for every man.

| Part | How | File |
|---|---|---|
| Forest, wet red mud, rocks | Flow stills, 0 credits, laid on the exact path of the simulation | `site/a/forest.jpg`, `mud.jpg`, `rock_*.png` |
| Mavlas (saffron / off-white turban, sword, shield) | Flow sheet cut by `research/cut_sprites.py` | `m_*.png`, fallen `fm_*.png` |
| Foot soldiers and horsemen of Siddi Johar's army (steel, blue-grey) | same | `e_*.png`, `h_*.png`, fallen `fe_*`, `fh_*` |
| Night map and day map | real elevation (AWS Terrarium tiles), hillshade, rotated east up: Panhala top, Vishalgad bottom, `research/relief.py` | `relief_night.jpg`, `relief_day.jpg` |
| Fort | Flow still, NOT the real Vishalgad: screen says `कल्पनाचित्र` | `fort.jpg` |

- Colours: mud #6b4030, monsoon greens, saffron #ff9a1f for Mavlas, steel blue #8fa3b8 for the army, yellow #ffe04a for the km counter and names, HUD black #12140f.
- Type: Mukta 600 / 800; Menlo only for REC time (macOS font; bundle one before rendering on Windows).
- Light: night blue on the map, blue dawn 10.5-17 s, grey monsoon day after. Rain all through. No blood.
- Joins: the shot passes through cloud at 4.8, 10.5, 37.9, 39.5 and 42.3 s, so there is no visible cut.
- Guns: 3 flashes at 42.4, 43.1, 45.35 s (`BOOM` in main.js, real seconds), each one softer. Cloud joins use a noise picture, not a flat colour.
- Km counter grows and gets a small saffron flag when it reaches 0.
- Route on the map: Panhala, Masai plateau, Ambewadi, Sukamacha Dhangarwada, Pandharpani, pass. Pandharpani and forts from OSM; a drawn approximation, no pin on the pass.
- Raw Flow pictures: `raw/` (local, not in git). Flow project "Pavankhind look".
