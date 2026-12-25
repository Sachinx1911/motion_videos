# HANDOVER: mr.sachinx191 ep03 "ट्रेडिंग की इन्व्हेस्टिंग?" (25 Dec 2026)

## Done
- `script.md` + storyboard APPROVED (user, 25 Dec 2026). 126 words, fact table vs SEBI, comment keyword "फरक". Look: Paper Market for the whole series.
- Voice: vo.mp3 (Bunty, 62.0 s) → vo_t.wav 53.9 s → cue_words.json → site/cues.js. Never sped up. Four word onsets corrected by loudness at the top of scenes.js (वेळ 11.12, लाँग 21.2, आणि 38.17, फरक 51.68).
- `site/paper.js` = ep02 art kit + ep03 drawings (TRD, INV, CLOCK, CAL, CHEST, TAG, FLOORS, RUIN, TORN, STAMP, SCALE2, QN, TICK). `site/scenes.js` = ep02 page engine + 21 pages on voice cues, END 57.9.
- Changed after the storyboard: INTRADAY bar red → blue and LONG TERM bar green → teal, so the colours do not call one side better.
- Sound: `make_audio.py` → music.wav + sfx/ (same instruments as ep02, darker 21.9-24.5 and 30.0-41.7 s). audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_ep03_trading_investing.mp4`: Studio render 25 Dec 2026, 1080x1920, 30 fps, 57.9 s, 26.9 MB, -13.9 LUFS, peak -0.4 dBFS. Studio QC 10/10, no black frames, safe area checked at 0.72 s steps, heading words checked against the cues. Only still stretch: the end card, last 2.2 s.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 57.9.
- Thumbnail `out/mr.sachinx191_ep03_trading_investing_thumbnail.jpg`, cover `out/cover_ep03_trading_investing_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Next
- Video APPROVED (user, 25 Dec 2026: "Video OK"). Not posted, not pushed: only on his word. Caption + YouTube text are in script.md.
- Day 4 "एक Candle काय सांगते?" = new session, Paper Market, start from this reel's paper.js and scenes.js engine.
