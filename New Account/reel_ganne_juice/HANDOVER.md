# reel_ganne_juice - HANDOVER (11 Dec 2026, script + layout storyboard done, nothing built)

Video 3 of the new account (YouTube channel "Mr. Sachin Thombare"): "Ek glass ganne ka juice Rs 20, toh juice wala kitna kamata hai?". 16:9, 1920x1080, Hindi/Hinglish, 4-5 min, one file for YouTube + Instagram. Format from `../references/ANALYSIS.md`; build method in `../reel_chai_tapri/HANDOVER.md` and `../reel_auto_rickshaw/HANDOVER.md`.

## Done
- Fact check (city Hyderabad, why: `script.md`). Opened and read by me: Hans India 23 May 2026 (Rs 20-40 a glass, 150-250 glasses, profit Rs 1,500-4,000) and ChiniMandi 20 May 2026 (juice cane Rs 1,500/quintal). FRP Rs 365 (2026-27) from news reports of the PIB release. Everything else came as search summaries from a research agent and is marked so.
- Split per glass: ganna 6 + barf 1 + nimbu-masala 1 + glass 1 + machine 1.50 + helper 2 + jagah 1 + nuksaan 0.50 + juice wala 6 = 20. Day: 250 glasses, 5,000 sales, 1,500 owner. Month 1,50,000 -> 45,000. Season 120 days = 1,80,000 -> 15,000 a month over the year. Bad day 100 glasses = 75. Break-even 92.1 glasses. Off-season 80 glasses = -115 with helper, +385 alone.
- `script.md` (fact table, open points, beats, hooks, caption, YouTube text, `## ElevenLabs` block), `vo_text.txt` (705 words, about 4 min 45 s), `look.md`, `out/storyboard_layout.html` + `.jpg` (16 frames).
- Device: horizontal cane stalk with 20 poriyan along the bottom, cut from the left by each stop, counter at the right.

## User decisions
- 11 Dec: asked for the script while the storyboard was being made ("script de mag"); script shown in chat. No approval yet of the fact table, the storyboard or the look.

## Open points (details in script.md)
1. Season = 4 months is an assumption (only source: Pune 2016). The "dedh lakh nahin, pandrah hazaar" line depends on it.
2. Ice, helper, place and loss rows are street estimates (4.50 of the 20 rupees). Off-season 80 glasses is from a blog.
3. Glass size (200 ml of juice) is not in any source.
4. Re-check on recording day: Hyderabad petrol price, the Hans India and ChiniMandi pages, the FSSAI blue-ice notice.
5. "Paintalis hazaar" is spoken for two things (machine price, monthly income); "painsath" in 365 is the one sound-alike risk. Listen to both after recording.

## Next step
User approves the fact table + storyboard and records `vo_text.txt` in ElevenLabs as `vo.mp3` (same voice as the auto video: "Prashant"). Then in a NEW session: copy `site/` and `tools/` from `../reel_auto_rickshaw/` (not from SRS Dwell), rewrite the number table in `tools/make_cues.py`, build `site/scenes.js` (STALK() + CUT() device), `tools/qc.py cues`, render, thumbnail. No git push unless the user says so. Never edit `SRS Dwell/` or the other `reel_*` folders.
