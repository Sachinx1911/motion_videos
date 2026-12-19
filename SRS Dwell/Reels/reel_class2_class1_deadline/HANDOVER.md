# HANDOVER reel_class2_class1_deadline (18 Dec 2026)
Topic picked by user (card t1812a): "वर्ग 2 जमीन वर्ग 1 करायची शेवटची तारीख 31 डिसेंबर". Account: SRS Dwell. TIME-BOUND: post before 31 Dec 2026.

## Done
- Step 1 Topic: picked; folder created (raw/, site/a/, out/).
- Step 2 Script: draft 1 in script.md (150 words, fact table checked 18 Dec 2026). User sent the voice the same evening = script accepted.
- Step 3 Voice (18 Dec 2026): ElevenLabs Bunty v4 → vo_orig.mp3 = vo.mp3 (67.97 s); tools/trim.py → vo_t.wav 59.8 s (2.5 words/s, no speed-up).

## Leads to verify (not yet fact-checked)
- Concession deadline 31 Dec 2026: Maharashtra Land Revenue (Conversion of Occupancy Class-II and Leasehold lands into Occupancy Class-I lands) (Amendment) Rules, 2026, notified 30 Apr 2026 (teamleaseregtech.com update 7 May 2026); also punekarnews 20 Mar 2026.
- Premium: under the earlier order, residential land 15% of ready reckoner until the deadline, 60% after (thebridgechronicle, for the 2025 deadline). Check the 2026 rates and categories (housing societies, self-redevelopment).
- FPJ circular: pay the demand within 3 months or the plot reverts to Class 2; society must start redevelopment within 2 years of the benefit. Check date and wording.
- Check on the day of writing whether the deadline was extended again.
- Navi Mumbai angle: CIDCO land is leasehold under CIDCO (not revenue Class 2) - say clearly who this applies to, so Navi Mumbai viewers are not misled.

- Step 4 Look (18 Dec 2026): "सरकारी दफ्तर" rejected; user picked A "Street story" (JDA/TDR family) from 3 options (sb/look_options.jpg). look.md + storyboard 9 frames (sb/storyboard.html → storyboard.jpg); times estimated from word share of 59.8 s, re-time on cue_words. Reuse engine/helpers from reel_jda / reel_tdr_road site/ (grep, do not cat).

- Step 6 Animation (18 Dec 2026): cue_words.json from tools/align.py (energy alignment to script.txt; Whisper not available in Claude's sandbox) → site/cues.js (make_cues_js.py). site/ = engine/fx/lib/cta/index + fonts copied from reel_tdr_road; scenes.js new (SOC 40-window society, CAL, CLK, PCARD, BOARD signpost). 10 scenes + outro, END = 63.44.
- First render (Claude's sandbox, CPU, preset veryfast): out/SRS_Dwell_Varg2_Varg1.mp4, 1080x1920, 63.5 s, -15.2 LUFS (audio.py FXG=0.2 DUCK=0.4, audio.json bed 0.07, out/sfx.json).

## Open
- Numbers in the voice NOT checked by Whisper yet: user to watch once with sound (or run Studio Voice step) – एकतीस, दोन हजार सव्वीस, दहा/साठ/सहा, दहा/एक/सहा कोटी, चाळीस, अडीच, पंधरा, साडेबारा.
- CIDCO line: confirmed 18 Dec against reel_cidco_lease (CIDCO land = society lease from CIDCO; own leasehold → freehold scheme since Jul 2025; the revenue Class-2 rules do not cover it).
- Small: "उदाहरण" tag in scene 6 sits close to the ₹6 कोटी card.
- SAFE AREA (MASTER_PROMPT rule, not checked before the first render): between y 880-1700 nothing right of x 860 → scene 1 calendar (x 900, y ~700-940), scene 6 "नंतर ₹6 कोटी" card (x 890) and "₹15 लाख / flat" card (x 830, w 440, y 1510) cross it; key text should stay above y 1480 (caption at 1640 follows the newer JDA/TDR layout; ask the user which rule wins). FIXED 18 Dec (render v2): calendar, 7/12 card (620 wide), signpost x 210, ₹ cards, per-flat cards, सिडको pill moved inside x ≤ 860 / 110-970 (checked by a DOM bounding-box scan every 0.5 s); caption stays at ~y 1640 like reel_jda / reel_tdr_road.
- No research.md saved (sources are in script.md fact table + publish.md).
- Step 9 done 18 Dec: publish.md (Instagram caption, YouTube title/description/tags, Facebook, WhatsApp, pinned comment), site/thumb.html → out/*_thumbnail.jpg + *_cover_4x5.jpg. QC (Step 10) open. Posting only on the user's word; must post before 31 Dec 2026.

- Render v2 18 Dec: out/SRS_Dwell_Varg2_Varg1.mp4, 63.5 s, -15.2 LUFS (CPU render in Claude sandbox, veryfast).

## Status
POSTED by the user 18 Dec 2026 (pipeline.json "posted"). Reel done. Only follow-up: if the deadline is extended again, a pinned comment / story update.
