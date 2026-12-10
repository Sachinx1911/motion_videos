# >>> 2D BUILD STATE (9 Dec 2026, Windows) <<<
- Cut-outs: `cut3d.py` keys 15 elements out of `site/a/bg/f_*.jpg` (ISNet mask + grey-studio key, mode 2 adds the colour key for grey concrete) → `site/a/cut/*.png` (in git). Used: airport, house, coins_plane, gates, calendar, plane_up, board, map, towers, tower_one, scanner, stopwatch, car_side.
- `site/scenes.js` = new 2D build (light grey studio + spotlight, title y 450 / hero ~1000 / caption ~1525, runway progress bar with plane, FLY = white panel + plane sweep at 10.2/28.05/53.8/77.6/104.55, SHOVE slide-blur at the other cuts). Bars and price line are drawn in code. Old 3D: `site/scenes_3d.js` + `site/index_3d.html`. index.html has no 3D frame layer now.
- Contact sheet `out/sheet2d.jpg` approved by the user ("ok render kar", 9 Dec 2026).
- FINAL 2D RENDER DONE (9 Dec 2026): new `out/sfx.json` + `out/mix.m4a` (same voice, END=110.5), 4 parts GPU=1 ENCODER=nvenc in parallel (~83 s each) → concat → x264 2-pass 2100k + mix → **`out/SRS_nmia_one_year.mp4`** 110.5 s, 1080x1920, -15.4 LUFS (replaces the rejected 3D video; all_videos.py copied it as `36_Nmia_One_Year_2026-12-09.mp4`). Thumbnail redone in the 2D look (`site/thumb.html`: airport cut-out). looks_log line = "2D engine + Blender cut-outs".
- Open: user watches with sound → notes → re-render only the changed part. Post 22-25 Dec, then content-list row → done.

# >>> NEXT: REBUILD IN OUR REGULAR 2D STYLE (user, 9 Dec 2026 evening) <<<
User did NOT like the full-Blender 3D video ("3D तेवढं प्रॉपर नाही वाटत"). Make it like our regular reels (clear, easy to understand: big objects centre, pills, counters, text on the spoken word, slot grid, progress bar, big transitions; e.g. reel_flat_keys / reel_redev_pmc engine style, light bg), and use ONLY the Blender-made elements as cut-outs (aeroplane etc., shown properly). Whole video in Blender was not needed.
(DONE 9 Dec: both files now hold the 2D build.)
Plan (exact) — UPDATED by the user, 9 Dec 2026 late: NO more Blender work now ("ब्लेंडरमध्ये आपला खूप वेळ जातो"; the user will say later when to use Blender). Build the reel in our regular 2D style NOW with what already exists:
- Reuse existing Blender output only where it is a small element: crop/cut out from `site/a/bg/f_*.jpg` frames or `out/blender_*.png` (e.g. the red-white A320 plane, terminal + runway set, calendar, flip board, towers + crane, car, stopwatch, scanner + suitcases). Grey studio bg → key out with `tools/keycut.py` / `tools/isnet.py` (check usage first) into `site/a/cut/*.png`.
- Anything missing or that looks poor: put it in an image list for the user (memory image-list-format: category-wise prompts + cut-out PNG list); the user makes it in ~2 min (Flow) and drops it in. Do not model it.
- Then: new `site/scenes.js` in the regular engine (old one → scenes_3d.js; index.html without the 3D bg-frame layer), 14 beats as storyboard.md (2D plan), text on cue, QC sheet → send to the user → notes → GPU=1 render → replace the rejected 3D video + thumbnail.
Look name for looks_log: "2D engine + Blender cut-outs" (replace the "Studio toy 3D" line, say 3D version rejected).

# HANDOVER: reel_nmia_one_year ("Navi Mumbai airport ला 1 वर्ष: दर किती वाढले? घ्यावं की थांबावं?") — 8 Dec 2026
Post window 22-25 Dec 2026 (commercial flights started 25 Dec 2025). Target 1:50-2:00.

# STATUS 9 Dec 2026 afternoon (Windows): FINAL RENDER DONE
- Blender 5.3.1 installed on Windows. All 13 shots rendered on the RTX 3050 with `python blender/run_win.py` (EEVEE, 2 at a time, kills Blender when it hangs after "Blender quit") → `site/a/bg/f_0000..3317.jpg` (all 3318, not in git), ~2 h.
- `.blend` per shot: `blender/scenes/shot_XX.blend` (not in git; make with `NO_RENDER=1 SAVE_BLEND=<abs path> blender -b -P blender/shots.py -- x <shot>`). Blender GUI stays black while a render uses the GPU: pause renders first.
- Contact sheet checked; fixed: "ANAROCK च्या अहवालानुसार" moved to y 1660 (it covered the bar labels).
- Video: 4 parts `GPU=1 ENCODER=nvenc render.py video` (108 s) → concat → x264 2100k + `out/mix.m4a` → **`out/SRS_nmia_one_year.mp4`** 110.5 s, 1080x1920, -15.4 LUFS. Copied by all_videos.py as `All videos & thumbnails/Videos/36_Nmia_One_Year_2026-12-09.mp4`.
- Thumbnail `out/SRS_Dwell_nmia_one_year_thumbnail.jpg` (site/thumb.html: question, red +76%, pill "Panvel · 2021 → 2026", 3D airport f_3240). `youtube.txt` written from script.md. looks_log line updated ("Studio toy 3D"). Content list row `topics/r_nmia_one_year` (status script, note "video ready, post 22-25 Dec").
- User rule (9 Dec): for 3D reels give all scenes in Blender for notes BEFORE the full render (memory blender-scenes-first).
## Open
- User watches once with sound; notes → fix → re-render only changed shots/parts.
- After posting (22-25 Dec): set the content-list row status to "done".
- Still from the look: golden wavy terminal roof, brick ATC tower, lattice crane (not done).

## Done (8-9 Dec)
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

## BUILD STATE (9 Dec 2026, evening; user said "ok banav video", then "push kar, office madhe pudhe")
- Storyboard `out/storyboard_3d.jpg` approved ("ok banav video").
- `blender/shots.py` = the 13 animated 3D shots (scene 6 and 7 are one shot). Frame numbers are GLOBAL reel frames at 30 fps (frame = round(t*30)), written as `site/a/bg/f_####.jpg` (0000..3317). Every action starts at its word time - 0.12 s (times typed in from site/cues.js). EEVEE, 20 samples.
  Render one shot: `blender -b -P blender/shots.py -- <ABS path>/site/a/bg/f_ <shot>` with shot = 1 2 3 4 5 6 8 9 10 11 12 13 14. One check still: add a time, e.g. `... f_ 9 60.0`.
- `site/a/bg/` is NOT in git (3,318 JPGs, .gitignore). On the Mac the render was running when this was written (about 10% done, ~2 h for all, 3 shots in parallel). **On another machine render all 13 shots again first** (Windows: use the full path to blender.exe; `linear()` in shots.py does nothing on Blender 5, harmless).
- `site/scenes.js` = words only, on top of the 3D frames (EL / HD / PL / TAG / BADGE / LOGOROW helpers, Q('phrase') cues, LEAD 0.12). `site/index.html`: `seek(t)` now returns a promise (waits for the 3D frame to decode), tools/render.py awaits it. Page loads without errors (82 items).
- Audio done: `out/sfx.json` (render.py sfx), `audio.json` {"bed": 0.07}, `END=110.5 python ../tools/audio.py` → `out/mix.m4a` 110.5 s, -15.4 LUFS. Needs `vo_t.f32` / `vo_t.wav` (gitignored): on a new machine run `python ../tools/trim.py` in the reel folder first (gives 109.94 s, same as the cues).
- NOT checked yet: positions of the words against the moving 3D (tags on the map pins in scene 8, labels under the gate boards in scene 3, the two white labels on the flip board in scene 5, pills beside the roads in scene 11). Do one contact sheet before the final render.

## Next step (exact)
1. Make sure `site/a/bg/` has f_0000..f_3317 (render missing shots, see above).
2. Contact sheet: `python ../tools/render.py shots 2.6,8.5,13.4,19.8,23,27.6,34,39.9,43,47,51.5,57,63.5,66,72,76.5,82,87.8,91.5,96,99,103,106.5,109.8 0 out/sh` then `python ../tools/sheet.py 6`; fix word positions in scenes.js.
3. Final: `python ../tools/render.py clip 0 110.5 out/v.mp4` (check render.py for the exact mode name), mux with `out/mix.m4a` → `out/SRS_nmia_one_year.mp4` (1080x1920).
4. Thumbnail (template reel_flat_price_why/site/thumb.html: question + "+76%" + pill "Panvel · 2021 → 2026", a Blender still of the airport as the picture), check `## Short caption` (5 hashtags) and `## YouTube` in script.md, pipeline.json, open Reel Studio (launch config "reel-studio", port 4546) on Pipeline, `python ../tools/all_videos.py`, looks_log line ("Studio toy 3D"), lessons line, content-list row (artifact 5761d679-8257-4b13-9c22-19151a5ec2dc, collection `topics`, group "CIDCO / Navi Mumbai").
5. Still open from the look: real golden wavy terminal roof and brick ATC tower (refs were only in chat), lattice crane.

## Older notes (before the build)

1. Ask / wait for the user's word on the Blender look (stills above).
2. Build the remaining sets in the same kit: split-flap departure board (40,00,000+ / 45), 3D index bars 100 → 176 / 164 with "+76%", node map (Ulwe / Panvel / Kharghar pins + boarding-pass price cards), price line that takes off before the Dec 2025 marker, two roads (home vs investment), car + stopwatch, calendar "25 DEC 2025".
3. One contact sheet of the 14 scenes (stills from Blender + text mock-up) → `out/storyboard.jpg`, send, wait for notes.
4. After "बनव": render each shot as a PNG sequence → mp4 clips in `site/a/`, write `site/scenes.js` (video layers + text on cues, Q('phrase')), SFX + `tools/audio.py` with END≈110.5, final render, thumbnail (question + +76% + pill "Panvel · 2021 → 2026"), check caption + `## YouTube` block in script.md, Studio-ready, `tools/all_videos.py`, looks_log line, content-list row (artifact 5761d679-8257-4b13-9c22-19151a5ec2dc, collection `topics`, group "CIDCO / Navi Mumbai").
