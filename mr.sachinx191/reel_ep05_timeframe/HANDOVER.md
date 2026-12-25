# HANDOVER: mr.sachinx191 ep05 "1 मिनिट की 1 दिवस?" (25 Dec 2026)

## Done
- Script OK and storyboard OK (user, 25 Dec 2026). 135 words, fact table vs the NSE Technical Analysis Module, the SEBI circular of 15 Oct 2026 (trading 9:15 to 15:30 = 375 minutes) and Zerodha Varsity.
- Voice: vo.mp3 (Bunty, 67.2 s) -> vo_t.wav 59.9 s -> cue_words.json -> site/cues.js. Never sped up. 63 word starts next to a pause were moved to the real sound start: block at the end of `site/cues.js`, keep it if make_cues_js.py is run again.
- `mk_data.py` -> `site/data.js`: 375 example one-minute candles that add up to the ep04 day candle (100 / 120 / 90 / 110), last 10 minutes 115 to 110, all red.
- `site/paper.js` = ep04 kit + ep05 drawings (MINI, AGG, ALL, BUB, SHA / SHB sheets, DIAL, JAR, OPENC, TOWN / MAPC, WHO); `site/data.js` loads before it. `site/scenes.js` = page engine + 19 pages, END 64; `w(i)` = start of script word i minus 0.12 s.
- Sound: `make_audio.py` -> music.wav + sfx/ (same instruments as ep04, F major, a quiet clock tick on the beat, darker 45.4-52.8 s). audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_ep05_timeframe.mp4`: Studio render 25 Dec 2026, 1080x1920, 30 fps, 64.0 s, 26.9 MB, -13.9 LUFS, peak -0.2 dBFS. Studio QC 10/10, no black or frozen stretch, voice in sync (0 samples off), safe area checked every 0.25 s.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 64.
- Thumbnail `out/mr.sachinx191_ep05_timeframe_thumbnail.jpg`, cover `out/cover_ep05_timeframe_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Open
- The user watches the video once with sound and gives notes or an OK. Not posted: only on the user's word. Caption + YouTube text are in script.md.
- Question still open: put the answer of the Day 4 quiz (लाल) in the caption? The optional line is ready in script.md; it is not in the caption now.

## Next
- Day 6 "Trend कसा ओळखायचा?" = new session, Paper Market, start from this reel's paper.js and scenes.js. For day 13 (timings) use the SEBI / NSE files named in this script.md: many web pages still show the old 3:15 pm close.
