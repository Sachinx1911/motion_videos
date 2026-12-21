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
2. Storyboard DONE + APPROVED by the user (21 Dec, "Storyboard OK", with images); out/storyboard_layout.html + storyboard_images.html (+ .jpg), src sb/storyboard_src.html, build with the Framework python3 (`/Library/Frameworks/Python.framework/Versions/3.13/bin/python3 sb/build.py`; /usr/bin/python3 has no numpy).
3. Images DONE (21 Dec): image_prompts.md; Flow stills (0 credits) in raw/ (not in git), cleaned (wm_remove) and in site/a/: IMG1_bg_ocean_split.jpg (waterline at y ≈ 770), IMG5_bg_trench_a.jpg (b = spare), IMG6_bg_underwater_rays.jpg (add a dark top gradient for headline contrast), IMG2_boy_boat.png + IMG4_boy_dive.png (keygreen cut-outs). Flow aspect dropdown: set it with /tmp-style CDP script (see flow-mcp memory) before flow_generate; agent mode fails on 9:16.
4. scenes.js: underwater world per look.md (no hard cuts, camera travel down, water wipes, chart cards drawn in SVG, 100-icon 93% grid, "20" from candles, day timeline, depth-line rings, topic cards, "1 दिवस. 1 CONCEPT.", disclaimer pill, cta.js comment box "READY" + Follow flip with @mr.sachinx191). Safe area rule (nothing right of x 860, y 880-1700). Headline font: heavy Devanagari + English caps.
5. Sound: ambient underwater music bed, whoosh on every change, splash at the dive, sub-hits on key beats (look.md Sound); -14 LUFS target like the reference.
6. Render, QC, thumbnail + vertical cover, caption/YouTube already in script.md.

## Open items
- No brand assets yet in `../brand/` (handle chip text only: @mr.sachinx191).
- Nothing pushed (push only on the user's word).
