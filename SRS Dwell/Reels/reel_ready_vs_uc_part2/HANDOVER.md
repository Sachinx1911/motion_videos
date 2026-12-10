# HANDOVER - reel_ready_vs_uc_part2 (8 Dec 2026)
Part 2 of the Ready vs UC GST reel ("45 लाखांची रेषा": GST 1% vs 5%). Part 1 = video_creation/reels/reel_ready_vs_uc.

## Done
- Part 1 numbers (Instagram via Metricool, YouTube Studio screenshots from the user): research/INSTAGRAM_INSIGHTS.md, last section. Viral on YouTube Shorts (98% Shorts feed, 66.7% stayed, 0:53 avg of 1:37), not on Instagram.
- script.md: approved script (user gave the voice), fact table from primary CBIC text, alt hooks, caption, YouTube text.
- Voice: vo.mp3 (122 s) -> vo_t.wav 111 s (pauses trimmed, no speed-up). User confirmed numbers by ear ("akde barobar") and length ("lambi thev").
- cue_words.json: Whisper repeated words at 77.2 s and 92.1 s; removed (original kept as cue_words_raw.json). site/cues.js made with tools/make_cues_js.py.
- look.md approved ("Billing counter", Emerald Mustard #1). looks_log + COLOR_COMBOS updated.
- site/scenes.js v1 written, checked on two contact sheets (out/sheet_a.jpg, out/sheet_b.jpg). out/mix.m4a built (audio.json bed 0.07). END = 113.1 s.

## User decisions
- Angle 1 (45 लाखांची रेषा); keep full length (about 113 s; Studio QC "Length 30-90 s" will stay red, user accepted the length); look OK.
- No push, no Metricool scheduling without his word.

## Open / next step
1. User reviews in Studio (http://localhost:4546 -> Ready vs UC Part2 -> Review) and sends notes. Fix notes; add general ones to research/REEL_NOTES_LESSONS.md.
2. "render kar" -> final out/SRS_*.mp4 (Studio Render button or its render job).
3. Thumbnail (template reel_flat_price_why/site/thumb.html, grid-safe) -> out/*thumbnail*.jpg; run tools/all_videos.py sync.
4. QC tab green (except length), user watches once; update this file.
5. Optional: user sends Part 1's YouTube retention graph (ready about 10 Dec); use it if a clear drop point shows.

## Fact caveat
"No change in 2026" to the 1% / 5% rates and the Rs 45 lakh cap rests on secondary sources (no amending notification found). Caption and outro carry "8 Dec 2026 पर्यंत".

## Files touched
reel_ready_vs_uc_part2/* · research/INSTAGRAM_INSIGHTS.md · research/looks_log.md · research/COLOR_COMBOS.md

## Update 9 Dec 2026 (after render)
- User asked: white background like the Feasibility video -> scenes.js now on white page + 66 px grid fading at edges; text ink, emerald only on dark pills / icons. look.md still describes the emerald version (colours and objects are the same).
- Final render: out/SRS_Dwell_ready_vs_uc_part2.mp4 (1080x1920, 113.1 s, -15.2 LUFS). Thumbnail: out/SRS_Dwell_GST_45_Lakh_Line_thumbnail.jpg (site/thumb.html). Synced to "All videos & thumbnails" as Ready_vs_UC_Part2_2026-12-09.
- Studio QC: 9 of 10 pass; only "Length 30-90 s" fails (113.1 s, user chose to keep the length).
- Studio's Render button uses confirm(); the Browser pane cancels it, so set window.confirm=()=>true in the page first.
- Left: user watches once with sound ("✓ मी बघितला") and sends notes if any; publish / push only on his word.
