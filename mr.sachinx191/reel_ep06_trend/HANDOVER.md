# HANDOVER: mr.sachinx191 ep06 "Trend कसा ओळखायचा?" (25 Dec 2026)

## Done
- Script OK and storyboard OK (user, 25 Dec 2026). 140 words, fact table vs the NSE Technical Analysis Module (p. 75, 84, 117, 128-132), StockCharts and Varsity.
- Voice: vo.mp3 (Bunty, 65.6 s) -> vo_t.wav 57.2 s -> cue_words.json -> site/cues.js. Never sped up. Whisper looped at 42-49 s (that part was transcribed again on its own); word starts next to a pause were moved to the real sound start: block at the end of `site/cues.js`, keep it if make_cues_js.py is run again.
- Look: one mountain trail. `site/paper.js` = ep05 kit + ep06 drawings (TRAIL with a leg count, CUT / ENDP, HIKER, FLAG, CAMP, RANGE, PLATE, BIGM, DROW, BOOK, FOG, ROOM). `site/scenes.js` = page engine + 14 pages, END 61.2; `w(i)` = start of script word i minus 0.12 s. The hook mountain, the Dow page and the answer page all use the same BIGM. `site/data.js` is the ep05 data, only because the kit reads MIN1.
- Sound: `make_audio.py` -> music.wav (G major, 104 bpm, soft footsteps on the beat, darker 23.2-28.4 and 42.2-48.6 s) + sfx/ from ep05. audio.json bed 1.0, gain 1.4.

## Render
- `out/mr.sachinx191_ep06_trend.mp4`: Studio render 25 Dec 2026, 1080x1920, 30 fps, 61.2 s, 26.9 MB, -14.1 LUFS, peak -0.3 dBFS. Studio QC 10/10, no black or frozen stretch, voice in sync (0 ms off at 0, 25 and 45 s), safe area checked every 0.2 s.
- Re-render: Studio (`sachinx191-studio-mac`, :4549) > Render, end 61.2.
- Thumbnail `out/mr.sachinx191_ep06_trend_thumbnail.jpg`, cover `out/cover_ep06_trend_1080x1920.jpg` (source `site/thumb.html?v=thumb|cover`).

## Open
- Video APPROVED by the user (25 Dec 2026), no notes. Not posted: only on the user's word. Caption + YouTube text are in script.md. The quiz answer (LH) is never shown.

## Next
- Day 7 "फरशी आणि छत" (support, resistance, trendline, role reversal) = new session, Paper Market, start from this reel's paper.js and scenes.js; the end card shows a room with a floor and a roof (ROOM).
