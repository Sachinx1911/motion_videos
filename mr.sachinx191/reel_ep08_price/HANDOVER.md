# HANDOVER: mr.sachinx191 ep08 "फक्त Price वाचा" (26 Dec 2026)

## Done
- Script OK, voice in, storyboard OK (user, 25 Dec 2026). 155 words, fact table vs the NSE Technical Analysis Module (p. 21-22, 40-42, 46) and StockCharts in script.md.
- Voice: vo.mp3 (Bunty, 79.0 s) -> vo_t.wav 70.5 s -> cue_words.json -> site/cues.js. Never sped up. Whisper gets stuck on the whole file after 41 s: run it on 9 s pieces cut at pauses. Keep the correction block at the end of `site/cues.js` if make_cues_js.py is run again.
- Look: a tug of war. The rope hangs along the price ruler, BUYERS above, SELLERS below, the gold flag = price; the candle beside it behaves like a real live candle (red while the price falls, green at 102). Then the hammer is cut out of the paper and placed in the middle of a chart (pale) and at support (highlighted). Drawings at the end of `site/paper.js` (YR, ROPE, PFLAG, BTEAM, STEAM, SHP, SC8, FALL, ZONE8, LIGHT8, DFLY, STONE, HTOOL, DRAW8).
- `site/scenes.js` = page engine + 26 pages, END 73.5; `w(i)` = start of script word i minus 0.12 s; `LIVEM` = one live match page, `STK` = the hammer sticker (hl / pale / gl 0..1). Each page keeps its own `const T`.
- Engine changes worth keeping for ep09: `ADD(..., {nf:1})` puts small text outside the wobble filter (08 looked like 98), and an empty full-page rect in the filter group stops stickers from being cut at their edges.
- `site/a/cov1-7.jpg` = the real covers of days 1-7; index.html preloads them before READY.
- Sound v2 (user, 26 Dec 2026, on v1: music and effects do not feel right, music too loud): `make_audio.py` -> music.wav = calm felt piano + pad, G major, 80 bpm, steady 25 dB under the voice (v1 was about 18), no rise in the pauses, end card 17 dB under. To change the level: `UNDER` and `ENDC` in make_audio.py. It assumes Studio's DUCK 0.4.
- Price sound v4, style A `count` = CHOSEN BY THE USER (26 Dec 2026, "A thev"), use it for price moves in the next episodes too: a sound that falls when the price falls and rises when it rises. The first try, a flute glide (v3), was REJECTED ("does not match, make it unique, use the one that belongs to a falling price"). Now `px(t0, value, t1, value ..., ease)` in scenes.js + make_audio.py: STYLE `count` = a counter, one wooden tick for every rupee on the flag, notes go down / up, a low drop at the bottom, a bright ring at the top; ticks sit on the number changes. 10 moves (11.7, 14.1, 15.6, 19.2, 21.8, 27.9, 37.4, 45.0, 55.3, 57.0 s). 108 sounds in all; the SOUND PLAN block at the end of `site/scenes.js` picks the rest.
- Two other styles are ready: `PXSTYLE=fall` (A/B/C clip: B, air rushing past) and `PXSTYLE=power` (C, a machine powering down / up). The A/B/C compare clip was deleted after the choice. To change for good, set the default of STYLE in make_audio.py.
- Order when the sound changes: `render.py sfx 0 0 out/sfx.json`, then `make_audio.py` (it reads the px names and writes sfx/px_*.wav), then Studio render or audio.py (END=73.5 FXG=0.24 DUCK=0.4).

## Render
- `out/mr.sachinx191_ep08_price.mp4`: 73.5 s, 1080x1920, 30 fps, -13.7 LUFS, 27 MB (26 Dec 2026). Studio QC 10/10, no black or frozen part, voice offset 0 ms.
- Picture = the Studio render; sound v4 was put on it without rendering the picture again. A new Studio render makes the same sound by itself (sound order: see above).
- `site/clips.json` splits the render into 13 short clips; the first try with long clips broke when the Mac slept.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 73.5.
- Thumbnail `out/mr.sachinx191_ep08_price_thumbnail.jpg`, cover `out/cover_ep08_price_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Open
- Waiting for the user's OK on the video, the price sound is chosen (A). Not posted: only on the user's word, and only after days 1-7 are on the page (the voice says "पहिल्या दिवसापासून बघा"). Caption + YouTube text are in script.md. The quiz answer (gravestone) is never shown.

## Next
- Day 9 "दुसरी Candle कोणाची?" = a new session, Paper Market, start from this reel's paper.js and scenes.js. The end card and the follow page already announce it (hammer + an empty dashed second candle).
