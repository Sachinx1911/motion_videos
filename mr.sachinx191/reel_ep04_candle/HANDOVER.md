# HANDOVER: mr.sachinx191 ep04 "एक Candle काय सांगते?" (25 Dec 2026)

## Done
- Script OK (the user recorded it as written) and storyboard OK (user, 25 Dec 2026: "Storyboard OK"). 132 words, fact table vs the NSE Technical Analysis Module. Quiz CTA: Open 100, Close 90, हिरवी की लाल? The answer (लाल) is never shown in the video or caption: reply to comments / day 5 can give it.
- Voice: vo.mp3 (Bunty, 60.4 s) → vo_t.wav 52.1 s → cue_words.json → site/cues.js. Never sped up. 53 word starts next to a pause were moved to the real sound start (table at the top of scenes.js, measured in vo_t).
- `site/paper.js` = ep03 art kit + ep04 drawings (WAX, CN, YV, DAY1, PTAG, LVL, PENC, POT, SUN, TICKG). `site/scenes.js` = page engine + 16 pages, END 56.2.
- Changed after the storyboard: headings use the spoken words on their cue ("4 भाव" comes in on the word, "दिवसात भाव / किती वर? / किती खाली?", "मेणबत्तीच्या / वातीसारख्या", "उद्या भाव / वाढणार?" stays up while the नाही stamp lands).
- Sound: `make_audio.py` → music.wav + sfx/ (same instruments as ep03, new key and chords, darker 34.4-42.4 s). audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_ep04_candle.mp4`: Studio render 25 Dec 2026, 1080x1920, 30 fps, 56.2 s, 26.9 MB, -14.0 LUFS, peak -0.3 dBFS. Studio QC 10/10, no black or frozen stretch, voice in sync (0 samples off), safe area checked every 0.3 s.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 56.2.
- Thumbnail `out/mr.sachinx191_ep04_candle_thumbnail.jpg`, cover `out/cover_ep04_candle_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Next
- Video accepted: the user gave no notes and asked to push and make the next video (25 Dec 2026). Not posted: only on the user's word. Caption + YouTube text are in script.md.
- Day 5 "1 मिनिट की 1 दिवस?" = new session, Paper Market, start from this reel's paper.js and scenes.js.
