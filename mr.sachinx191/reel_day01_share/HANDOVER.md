# HANDOVER: mr.sachinx191 day 01 "शेअर म्हणजे नक्की काय?" (25 Dec 2026)

## Done
- Script OK (draft 1, unchanged) and storyboard OK, both by the user on 25 Dec 2026. 135 words, fact table vs SEBI booklets in script.md. CTA: comment "मालक". The last question ("विकत मिळतो कुठे?") leads into day 2.
- Voice: vo.mp3 (Bunty, 62.9 s) → vo_t.wav 54.4 s → cue_words.json → site/cues.js. Never sped up. Word starts next to a pause were moved to the real sound start (table at the top of scenes.js, measured in vo_t). पन्नास / चाळीस were confirmed by a second Whisper pass on those clips.
- `site/paper.js` = ep04 art kit + day 01 drawings (SQ, CHOC, WBAR, FACT, PRT, COINS, POST, PLATE, JAR, SHELF, HOLE, TRAY, WST, TW1, TW2). `site/scenes.js` = page engine + 23 pages, END 58.5. `w(i,'word')` = cue of word number i, and it logs an error if the script word changes.
- Changed after the storyboard: F1-F4 are one page (bar → factory → one square → hand); the two gain cards show "?" until their word is spoken; the day 2 card stays up while the comment box comes in; the three end card lines are marked one by one.
- Sound: `make_audio.py` → music.wav + sfx/ (same instruments as ep04, new key and chords, darker 40.3-47.9 s; new snap and coin sounds). audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_day01_share.mp4`: Studio render 25 Dec 2026, 1080x1920, 30 fps, 58.5 s, 26.8 MB, -13.9 LUFS, peak -0.3 dBFS. No black or frozen stretch, voice in sync (0 samples off at 6, 30 and 46 s), safe area checked every 0.3 s.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 58.5.
- Thumbnail `out/mr.sachinx191_day01_share_thumbnail.jpg`, cover `out/cover_day01_share_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Next
- The user watches the video once with sound and gives notes or OK. Two words worth one listen: 0:21 "तुम्ही", 0:53 "आणि".
- Not posted, not pushed: only on the user's word. Caption + YouTube text are in script.md.
