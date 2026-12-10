# HANDOVER: reel_flat_keys ("नवीन flat च्या 5 किल्ल्या") — 7 Dec 2026
## Done
- Script: the user voiced the keys script (`script.md` "## ElevenLabs"); file arrived as the "tax" voice, so it was moved here from reel_redev_tax (tax reel still waits for its own voice).
- Voice: Rohit, `vo_orig.mp3` 95.6 s → `vo_t.wav` 91.5 s (no atempo). `cue_words.json` via tools/cues.py on GPU (CUDA dll dirs added with os.add_dll_directory), `site/cues.js` via make_cues_js.py.
- Look: DA vs PAAA white look reused from reel_redev_pmc (`look.md`, `theme.json`). Engine files copied from reel_redev_pmc/site.
- Animation `site/scenes.js`: hook · promise · किल्ली 1 Allotment · 2 नोंदणीकृत करार (10%, RERA 13) · open loop · 3 OC · 4 Possession (5 years, RERA 14(3)) · 5 Record / conveyance (RERA 17) · recap · CTA (comment number + follow). END = 93.8.
- QC: two contact sheets `out/qc1.jpg`, `out/qc2.jpg` (50 frames); fixed the big key flying into the HUD (exit now pop) and the promise key overlapping the tower.
- RERA facts: s.13(1), s.14(3), s.17 match the Act (the web fetch could not open the Act text; checked from the known wording).
## Render (7 Dec 2026)
- `render.py sfx 0 0 out/sfx.json` → `END=93.8 audio.py` → 4 parts `GPU=1 render.py video` → concat `out/full.mp4` → 2-pass x264 1850k.
- RENDERED `out/SRS_Dwell_flat_keys.mp4`: 93.8 s, 1080x1920, -15.1 LUFS, 23.7 MB.
- Thumbnail `out/SRS_Dwell_flat_keys_thumbnail.jpg` (site/thumb.html: navy + gold, key ring with key 3 faded, red pill). Caption + YouTube in `script.md`; `youtube.txt`.
## Open
- 93.8 s is just over the 90 s QC rule.
- User watches once with sound; notes → fix scenes.js → re-render with the same commands (fresh session: "HANDOVER.md vachun pudhe chalu kar").
