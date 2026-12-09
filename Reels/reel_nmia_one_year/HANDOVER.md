# HANDOVER: reel_nmia_one_year ("Navi Mumbai airport ला 1 वर्ष: दर किती वाढले? घ्यावं की थांबावं?") — 8 Dec 2026
Post window 22-25 Dec 2026 (commercial flights started 25 Dec 2025). Target 1:50-2:00.

## Done
- Research + fact table with dated sources: `script.md` "## Facts" (ANAROCK via Business Today 22 Aug 2026; InvestoXpert via Business Today 6 Jan 2026; NMIA via IANS 25 Nov 2026). Unverified numbers deliberately left out (listed under the table).
- Script: draft 2, trimmed by the user's rule to fit 1876 ElevenLabs characters (1857). User voiced it (Bunty) = approved.
- Voice: `vo_orig.mp3` 118.6 s → `vo_t.wav` 109.9 s (trim.py, no atempo). All numbers checked spoken right (Whisper wrote Ulwe as 17,500; clip re-checked in words = "चौदा हजार पाचशे").
- Cues: `cue_words.json` (tools/cues.py on GPU; cues.py now adds the nvidia pip dll dirs on Windows), `site/cues.js` (make_cues_js.py; alt hooks moved to "## Alt hooks" so they are not read as voice).
- Site skeleton: `site/` = engine.js, fx.js, lib.js, cta.js, index.html, fonts + logo copied from reel_flat_keys. **`site/scenes.js` NOT written yet.**
- OSM check done (`look.md` bottom): runway 08/26 east-west, Terminal 1 north of the runway, Ulwe ~4 km WSW, Panvel ~6 km E, Kharghar ~7 km N.
- Look proposed: "Terminal daylight" (`look.md`, line added to research/looks_log.md as proposed).
- Storyboard: `storyboard.md` + image `out/storyboard.jpg` (14 scenes, from `sb/sb.html`).

## User decisions
- "documentary style नको" (no case board, no sepia, no paper/cork boards).
- 9 Dec 2026 (Mac): the "Terminal daylight" 2D look was never approved. The user sent a reference (glossy red bus on a light grey seamless studio, clean toy-like 3D) and said: use such elements, build it in Blender, let's try. Then sent ~30 reference images (now in `refs/`, named by object). So the look is now **"Studio toy 3D"**: Blender 5.2 (`/opt/homebrew/bin/blender`, EEVEE, ~2.5 s per 1080x1920 frame on the M4), light grey seamless studio, palette red #E8473F / white / charcoal / dark glass, cream only for the terminal roof, small green trees, soft sun shadows.
- Marathi text is NOT made in Blender (no Devanagari shaping): Blender renders the 3D shots, the usual engine (`site/`) puts the words, numbers, logo and CTA on top at cue - 0.12 s. Latin 3D titles (Poppins) are fine in Blender.
- The user has NOT yet said OK to the Blender look or to any storyboard. Do not build the full reel before that.

## Blender work so far (9 Dec 2026, nothing final)
- `blender/kit.py` = materials + box/cyl/ball/prism helpers + `studio(cam, target, lens)` (floor, world whose camera colour hides the horizon, sun, 9:16 camera, EEVEE). Scripts start with `exec(open(kit.py).read())`. Run: `blender -b -P blender/<set>.py -- /abs/out.png`.
- `blender/airport.py` → `out/blender_airport.png`: runway with real markings, parallel taxiway, Terminal 1 (round head house + pier + jet bridges), 4 parked planes, ATC tower, A320-like plane taking off, 3D title "Navi Mumbai International Airport". Second arg `anim` renders a 90-frame take-off (not rendered yet with this set).
- `blender/security.py` → `out/blender_security.png`: x-ray scanner + belt, 3 suitcases, walk-through gate, boarding pass (for the "3 checks" beat).
- `blender/towers.py` → `out/blender_towers.png`: finished flat towers with balconies, under-construction frames, tower crane, trees (for "Panvel 42,330+ homes, 91% under construction" and the node price cards).
- `blender/scene_test.py` + `out/blender_test_takeoff.mp4`: first rough test, superseded.
- Known to fix: terminal roof should be the real golden wavy roof with arches and the ATC tower the real brick-coloured block (refs sent in chat only, see nmia_aerial_mint.webp for the roof); right wing cut by the frame in airport still; boarding pass and gate cut by the frame in the security still; towers still slightly cut right.
- Voice: `vo_t.wav` was missing on the Mac; re-made with `tools/trim.py` (109.94 s, no atempo). `vo.mp3` here is still the untrimmed original (118.6 s).

- Refs added later on 9 Dec (in `refs/`, not in git: stock images): crane_side / construction_* (lattice mast + jib, yellow in the refs; the towers.py crane is a plain red box mast, redo it as a lattice), flip_board_dark / flip_board_orange (departure board: dark panel, yellow header, flap cells), calendar_green / calendar_blue (desk calendar with rings, big 3D date).
- Third batch of refs (9 Dec, `refs/`): calendar_red_* (red header + rings: matches the palette, use this one), car_* (sedan / hatchback, clay white one fits the look), stopwatch_red / stopwatch_silver, tag_* (price tag with ring; red one fits), map_pin_* (red pin on a white 3D block map / road tile: use for Ulwe, Panvel, Kharghar), logo_igr.png (IGR Maharashtra logo for check 1; logo_igr_dark is the same on black).
- 9 Dec, later: user said "ST bus nako" (the two ST bus photos were dropped) and asked for the storyboard first, then the build. Made `blender/models.py` (all model functions), `blender/sb.py` (one still per scene: `blender -b -P blender/sb.py -- /abs/out/sb3d/S01.png 1`), `sb/make_sb3d.py` → `out/storyboard_3d.html` + `out/storyboard_3d.jpg` (14 scenes, 3D still + the words on screen + voice line + what moves). Sent to the user; WAITING for notes / "बनव".
- Known flaws in the storyboard stills to fix in the build: S1/S14 airport set cut at the left edge and the 3D title too close to the chips; S8 map tile cut at the edges; S11 house and plane cut at the top; S12 scanner set too small and labels overlap; two-line headlines need line-height 1.45; scene 12/13 split time (97.0 s) is a guess, take it from cues.js.

## Next step (exact)
1. Ask / wait for the user's word on the Blender look (stills above).
2. Build the remaining sets in the same kit: split-flap departure board (40,00,000+ / 45), 3D index bars 100 → 176 / 164 with "+76%", node map (Ulwe / Panvel / Kharghar pins + boarding-pass price cards), price line that takes off before the Dec 2025 marker, two roads (home vs investment), car + stopwatch, calendar "25 DEC 2025".
3. One contact sheet of the 14 scenes (stills from Blender + text mock-up) → `out/storyboard.jpg`, send, wait for notes.
4. After "बनव": render each shot as a PNG sequence → mp4 clips in `site/a/`, write `site/scenes.js` (video layers + text on cues, Q('phrase')), SFX + `tools/audio.py` with END≈110.5, final render, thumbnail (question + +76% + pill "Panvel · 2021 → 2026"), check caption + `## YouTube` block in script.md, Studio-ready, `tools/all_videos.py`, looks_log line, content-list row (artifact 5761d679-8257-4b13-9c22-19151a5ec2dc, collection `topics`, group "CIDCO / Navi Mumbai").
