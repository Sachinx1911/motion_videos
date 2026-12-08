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
- Everything heavy on GPU (Whisper cuda, render GPU=1; check nvidia-smi).
- Look + storyboard NOT approved: the user will send a reference video for the style. Next: watch it, then make a NEW storyboard image in that style, wait for the user's notes, only then build.

## Next step (exact)
1. `git pull`. Get the user's reference video; study style (colours, transitions, text entry, pace, map treatment).
2. Redo `look.md` + `sb/sb.html` → `out/storyboard.jpg` in that style (render via playwright with GPU flags), send image, wait for notes.
3. After "बनव": write `site/scenes.js` on cues (Q('phrase')), QC contact sheet (tools/sheet.py, overlap.py), `GPU=1 render.py`, audio.py with END≈110.5, encode, thumbnail (question + +76% + pill "Panvel · 2021 → 2026"), youtube.txt, update looks_log line, content-list row (artifact 5761d679-8257-4b13-9c22-19151a5ec2dc, collection `topics`, group "CIDCO / Navi Mumbai").
