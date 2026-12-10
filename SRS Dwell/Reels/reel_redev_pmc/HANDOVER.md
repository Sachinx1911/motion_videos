# HANDOVER: reel_redev_pmc (redev series #4, PMC / architect कशाला?) — 7 Dec 2026
## Done
- Script FINAL (`script.md` "## ElevenLabs"): detailed 1:30-2:00 version, own wording; points merged from draft 1 + a reference reel (`research/clone_transcripts/videos (5).txt`, another brand: points only, no phrasing). Hook picked by the user: "तुमच्या society चा PMC, खरंच तुमचा आहे का? कारण हा एक माणूस चुकला, तर पूर्ण redevelopment चुकते." (hooks close to the reference were rejected: "builder पेक्षा …", "कोणाच्या बाजूने", "चार प्रश्न पुरेसे").
- Facts: min 3 quotations + general body chooses = 2026 GR via Legal500 + dhubgroup (GR PDF itself not found online). Fee paid by builder = practice ("बऱ्याचदा"), not a GR rule.
- Voice: Rohit, `vo_orig.mp3` 115.7 s → `vo_t.wav` 111.9 s (no atempo, ~2.4 w/s). `cue_words.json` via tools/cues.py on GPU (CUDA dll dirs added with os.add_dll_directory), `site/cues.js` via make_cues_js.py.
- Look: tried Terracotta Sand, then DA sky world; user chose the **DA vs PAAA look** (white + dot grid, champagne chrome, navy society/PMC, grey builder). `look.md`, `theme.json`, looks_log, COLOR_COMBOS updated.
- Animation `site/scenes.js` (engine copied from reel_redev_tender). Sections: hook · promise · 1 नेमणूक · 2 काम · 3 परीक्षा (4 questions) · 4 Fee · सावधान · CTA. END = 114.24.
- `tools/render.py`: new opt-in `GPU=1` (Chromium on the RTX 3050, about 2x faster, same pixels).
- Thumbnail `out/SRS_Dwell_PMC_thumbnail.jpg` (site/thumb.html, navy + gold + red pill). Caption in script.md "## Short caption"; `youtube.txt`.
## Render commands
`render.py sfx 0 0 out/sfx.json` → `END=114.24 audio.py` → 4 parts `GPU=1 render.py video a b out/pN.mp4` → concat `out/full.mp4` → 2-pass x264 → `out/SRS_Dwell_redev_pmc.mp4`.
## Render (7 Dec 2026)
- RENDERED `out/SRS_Dwell_redev_pmc.mp4`: 114.23 s, 1080x1920, -14.9 LUFS, 28.8 MB (2-pass x264 1850k). GPU parts took about 2.3 min each (4 in parallel). QC sheet `out/qc.jpg` checked.
## Open
- Duration 1:54 is over the 90 s QC rule on purpose (user asked for 1:30-2:00).
- User watches once with sound; notes → fix scenes.js → re-render with the same commands (fresh session: "HANDOVER.md vachun pudhe chalu kar"). After posting: TOPICS_TRACKER.xlsx Status = "✅ झाला".
