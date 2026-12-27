# HANDOVER: mr.sachinx191 ep09 "दुसरी Candle कोणाची?" (27 Dec 2026)

## Done
- Script OK, voice in, storyboard OK (user, 27 Dec 2026). 162 words, fact table vs the NSE Technical Analysis Module (p. 26-39), StockCharts and Zerodha Varsity in script.md. The line "ही हरामी. शिवी नाही, जपानी शब्द आहे." was approved with the script.
- Voice: vo.mp3 (Bunty, 81.9 s) -> vo_t.wav 70.9 s -> cue_words.json -> site/cues.js. Never sped up. Whisper ran on 9 s pieces cut at pauses. Keep the correction block at the end of `site/cues.js` if make_cues_js.py is run again.
- Look: the cover test. One red candle (110 -> 100) stays; the second candle is green tracing paper that slides over it, a paper tape measure shows how much is covered: harami 102-104, piercing 98-106 (middle line 105), engulfing 98-112. Drawings at the end of `site/paper.js` (CV, KD, TRAC, TAPEM, PRED, TRIO, PR, PCARD, FISH, NEEDLE, STOPS, SEESAW, POWER, STAR9, HILL, MOON).
- `site/scenes.js` = page engine (same as ep08) + 36 pages, END 73.9; `w(i)` = start of script word i minus 0.12 s. `KG` = a candle that grows from its open, `SLOTL` = the empty dashed place, `FISHP` = the two fish pages. FALL8 has 7 candles, not 8.
- Quiz: only numbers and two empty places. Its answer (piercing) is never shown on screen or in the caption.
- Sound: `make_audio.py` = same music, level and price counter as ep08 (approved by the user), END 73.9; 14 price moves, 114 sounds in all; the SOUND PLAN block at the end of `site/scenes.js` picks the rest (page turns at least 1.9 s apart).
- Order when the sound changes: `render.py sfx 0 0 out/sfx.json`, then `make_audio.py`, then Studio render or audio.py (END=73.9 FXG=0.24 DUCK=0.4).

## Render
- `out/mr.sachinx191_ep09_second_candle.mp4`: 73.9 s, 1080x1920, 30 fps, -13.8 LUFS, 27 MB (27 Dec 2026). Studio QC 10/10, no black or frozen part, voice offset 0 ms.
- A clip render was cut off once when the Mac slept; run long renders with `caffeinate -i`.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 73.9; `site/clips.json` = 15 short clips.
- Thumbnail `out/mr.sachinx191_ep09_second_candle_thumbnail.jpg`, cover `out/cover_ep09_second_candle_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Open
- Video APPROVED by the user (27 Dec 2026). Not posted: only on the user's word, and only after days 1-8 are on the page (the voice says "पहिल्या दिवसापासून बघा"). Caption + YouTube text are in script.md.
- Series cover: the user chose option 1 (27 Dec 2026). Covers for days 1-9 are ready: `../brand/series_cover/DAY_01.jpg` ... `DAY_09.jpg`, profile view `PROFILE_PREVIEW.jpg`. The user uploads them. Day 10 onward: add the day to `DAYS` in cover.html, run make.py (two-digit numbers checked). The "start from Day 1" pages inside the rendered videos still show the old covers.

## Next
- Day 10 "खरा की खोटा Breakout?" = a new session, Paper Market, start from this reel's paper.js and scenes.js. The end card and the follow page already announce it (a price line crossing a red dashed resistance line, "?").
