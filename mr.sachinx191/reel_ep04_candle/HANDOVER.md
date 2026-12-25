# HANDOVER: mr.sachinx191 ep04 "एक Candle काय सांगते?" (25 Dec 2026)

## Done
- `script.md`: 132 words, fact table vs the NSE Technical Analysis Module. Script counted as OK because the user recorded it as written (25 Dec 2026). Quiz CTA: Open 100, Close 90, हिरवी की लाल? The answer (लाल) is never shown in the video or caption.
- Voice: vo.mp3 (Bunty, 60.4 s) → vo_t.wav 52.1 s → cue_words.json → site/cues.js. Never sped up.
- Storyboard: 29 frames on the real voice times, `out/storyboard_paper.html` + `.jpg`. Source `sb/frames.js`, build + checks `sb/mk.py` (Python 3.13, has Playwright; optional frame numbers save a zoom sheet to /tmp/ep04_zoom.jpg). Words match, safe area OK. WAITING for the user's OK.
- `site/paper.js` = ep03 art kit + ep04 drawings (WAX, CN, YV, DAY1, PTAG, LVL, PENC, POT, SUN, TICKG). `site/scenes.js` = ep03 page engine + one title page only.

## Next
1. User OK on the storyboard.
2. Scenes in `site/scenes.js` on voice cues (copy the frame art from `sb/frames.js`; F1 → F2 = wax candle turns into the chart candle; F8 to F12 = one page, path and candle grow together). Check word onsets by loudness as in ep03.
3. Sound (`make_audio.py` from ep03), render END about 56 s, QC, thumbnail + 1080x1920 cover, README status.
