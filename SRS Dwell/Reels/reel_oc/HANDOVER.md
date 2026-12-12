# HANDOVER: reel_oc (OC, CC series part 3) — 12 Dec 2026

## Done
- Script: Marathi, 7 beats, hook "पंचाण्णव लाख … खरेदीदाराची बँक म्हणाली, लोन नाही … OC". Fact table 15 rows, caption, ## YouTube in script.md + youtube.txt. User fix: सिडको / मोफा in Devanagari in the ElevenLabs block (rule added to WORKFLOW_SIMPLE.md). Approved by voicing it.
- Voice: Prashant. raw/vo_a.mp3 (full take, 11:32) + raw/vo_b.mp3 (11:36 re-take of V1 and the V3 answer) spliced → vo_orig.wav 107.2 s → atempo 1.16 → vo.mp3 92.4 s → trim.py → vo_t.wav 86.1 s (≈2.44 w/s). cue_words.json (cuda; 10 duplicate words at 6.8 s removed), site/cues.js; all phrases aligned.
- Look "Key tag" approved ("ok look final"): look.md, storyboard/storyboard.jpg, looks_log + COLOR_COMBOS #10 marked used.
- Scenes: site/scenes.js (engine copy from reel_cc_layout; all times via Q()). DOOR() transition at 3 cuts (मग OC नसेल, मग बिल्डर, म्हणून ताबा); hook OC reveal held to CC +0.2 s (no door there). END 87.0.
- Render: out/SRS_Dwell_oc.mp4 (87.0 s, 1080x1920, -14.8 LUFS). out/run.sh = sfx → audio.py (END=87) → p1 0-44 + p2 44-87 GPU=1 → concat + mix → libx264 2-pass 2400k. Part-OC pills moved down and p1 re-rendered.
- Thumbnail: out/SRS_Dwell_OC_thumbnail.jpg (site/thumb.html).

## Open
- User has not watched the final yet; review notes may come.
- Tracker doc topics/r048 to mark done (claude-artifacts slug 5761d679-8257-4b13-9c22-19151a5ec2dc).
- Publish only on the user's word.
- Facts from secondary sources (Act PDFs block automated fetch); BMC water/tax penalty figures kept out of the voice on purpose.
