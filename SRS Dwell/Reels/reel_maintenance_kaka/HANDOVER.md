# HANDOVER: reel_maintenance_kaka (21 Dec 2026)

## Done
- Reference studied: References/ref_maintenance_insta/ANALYSIS.md; look.md = Part A (reference breakdown) + Part B (our version).
- User decisions: copy the reference's style AND story (our own words), characters YES (this reel only overrides the old no-character rule).
- script.md APPROVED 21 Dec (161 words). Facts: MCS Act 154B-1(11), 154B-29 (+ (3)), Rule 106C-14 (Y-6, ₹100), Bombay HC Minal Shinde 17 Nov 2025 (notice + hearing). Water-cut line kept careful ("not the route the law gives").
- Voice: vo.mp3 (ElevenLabs Bunty, 70.4 s raw → 62.1 s after pause trim, never sped up). cue_words.json + site/cues.js (make_cues_js.py). Whisper check: 154 (large-v3), एकोणतीस, वाय सहा, शंभर, बारा OK.
- Animation: site/scenes.js, all SVG (no images): SET_SVG (sky, 2-storey cutaway, road, roof sign with logo_gold + "B विंग"), KAKA(expr, arm) and TAI(expr) characters, props, caption card in #hud (word-by-word, keyword colours), step badges, "संदर्भ" pills, camera push-ins via HOOKS (CK keyframes), COMMENT_BOX "हो", end card (plum, ivory logo card, Follow/Save/Share, Follow click flip). END 68.6. Fonts: Mukta (site/a). index.html: sky bg, grain/grid/vignette hidden.
- audio.json {"bed": 0.08}. SFX: pop_ui, paper_rustle, chime_magic, coins, stamp (soft), swoosh, ticks, click.
- out/storyboard.html (24 real frames, self-contained) + out/sheet.jpg.

## Next step
User OK on storyboard → render (Studio Render or `python ../tools/render.py`), check -14 LUFS, safe area (index_safe), thumbnail (1080x1920 cover from the set: angry kaka + "मेंटेनन्स भरणार नाही!"), YouTube text is in script.md.

## Open
- pipeline.json: look not marked approved yet (user saw storyboard only).
- reel_leak_upper_flat is parked (its own HANDOVER).
