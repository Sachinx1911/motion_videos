# HANDOVER: mr.sachinx191 ep01 "ट्रेडिंग म्हणजे समुद्र" (21 Dec 2026)

Page: Instagram @mr.sachinx191, Marathi trading education, 20-day series. Read first: `../README.md` (rules: education only, drawn charts, SEBI), `../look.md` (the reference look to copy: theme, timeline, colours, animation, sound), `script.md`.

## Done
- Reference studied: `../references/ref_trading.mp4` (51.4 s), sheets in `../references/an/`, transcript `../references/transcript_ref.md`.
- Series plan: `../research/SERIES_PLAN.md` (draft, user picked Day 1 = this trailer).
- script.md APPROVED; comment keyword "Ready" (user); fact table vs SEBI PR 22/2024 (read on sebi.gov.in).
- vo.mp3 = ElevenLabs Bunty (raw 58.0 s, 18 pauses 0.3-0.6 s → ~52-53 s after trim). User listened: OK. Never speed up.
- Studio-ready: site/ from theme index2 (engine only; SRS logos removed, do not add SRS branding), theme.json, pipeline.json (script_ok). Studio: launch.json `sachinx191-studio-mac` → http://localhost:4549, shows "Ep01 Ocean" 3/10.

## Next steps (in order)
1. Voice stage: pause trim + word timings (Studio / tools as for other reels; mlx-whisper, language mr; Whisper mishears पण/फक्त, those are fine).
2. Storyboard layout v1 DONE (21 Dec): out/storyboard_layout.html + .jpg (28 frames, src sb/storyboard_src.html, build: python3 sb/build.py in the reel folder). Waiting for user OK; then images → storyboard_images.html.
3. Image prompts (`image_prompts.md`, `ID_name (size): prompt`): 3D cartoon boy in a small boat, ocean cut-away, ₹500 notes (not ₹2000), dive, dark trench; bg 9:16, cut-outs 3:4, no text in images. Generate with flow-mcp flow_agent_images (0 credits). Flow video = credits, ask first.
4. scenes.js: underwater world per look.md (no hard cuts, camera travel down, water wipes, chart cards drawn in SVG, 100-icon 93% grid, "20" from candles, day timeline, depth-line rings, topic cards, "1 दिवस. 1 CONCEPT.", disclaimer pill, cta.js comment box "READY" + Follow flip with @mr.sachinx191). Safe area rule (nothing right of x 860, y 880-1700). Headline font: heavy Devanagari + English caps.
5. Sound: ambient underwater music bed, whoosh on every change, splash at the dive, sub-hits on key beats (look.md Sound); -14 LUFS target like the reference.
6. Render, QC, thumbnail + vertical cover, caption/YouTube already in script.md.

## Open items
- No brand assets yet in `../brand/` (handle chip text only: @mr.sachinx191).
- Nothing pushed (push only on the user's word).
